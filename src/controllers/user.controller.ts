import { ApiError } from "../helpers/apiError.ts";
import { ApiResponse } from "../helpers/apiResponse.ts";
import { asyncHandler } from "../helpers/asyncHandler.ts";
import { sendMail } from "../helpers/mailSender.ts";
import { signUpSchema } from "../schemas/index.ts";
import { generateOtp } from "../helpers/generateOtp.ts";
import { generateOtpEmailHtml } from "../helpers/otpEmailHtmlGen.ts";
import { UserModel } from "../models/user.model.ts";
import type { CookieOptions } from "express";
import type { SignInRequest } from "../types/index.ts";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 6 * 60 * 60 * 1000
}

const signUp = asyncHandler(async (req, res) => {
  const data = req.body;
  const result = signUpSchema.safeParse(data);

  if (!result.success) {
    const errorMessage = JSON.parse(result.error?.message as string)
      .map((item: any) => item.message)
      .join(", ");
    throw new ApiError(400, errorMessage);
  }

  const { email, password, username } = result.data;

  const isExistByUsername = await UserModel.findOne({ username, isVerified: true });
  if (isExistByUsername) {
    throw new ApiError(400, "Username already taken");
  }

  const isExistByEmail = await UserModel.findOne({ email });
  const otp = generateOtp();

  if (isExistByEmail) {
    if (isExistByEmail.isVerified) {
      throw new ApiError(400, "User already registered with this email");
    } else {
      isExistByEmail.otp = otp;
      isExistByEmail.otpExpiry = new Date(Date.now() + 30 * 60 * 1000);
      isExistByEmail.password = password;

      await isExistByEmail.save();
    }
  } else {
    const otpExpiry = new Date(Date.now() + 30 * 60 * 1000);

    const user = new UserModel({
      username,
      email,
      password,
      otp,
      otpExpiry,
    });
    await user.save();
  }

  const html = generateOtpEmailHtml({
    username,
    otp,
  });

  const isSent = await sendMail({
    to: email,
    subject: "Verify your Email",
    html,
  });
  if (!isSent) {
    throw new ApiError(500, "Something went wrong");
  }

  return res
    .status(201)
    .json(
      new ApiResponse(201, { username, email }, "User created successfully. Check you mail box for OTP")
    );
});

const verifyEmail = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new ApiError(400, "Email and OTP are required");
  }

  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  if (user.isVerified) {
    throw new ApiError(400, "Email already verified");
  }

  if (new Date() > user.otpExpiry!) {
    throw new ApiError(400, "Your OTP has expired. Please sign up again to receive a new one");
  }

  const isOtpCorrect = await user.isOtpCorrect(otp);
  if (!isOtpCorrect) {
    throw new ApiError(400, "Incorrect OTP");
  }

  user.otp = null;
  user.otpExpiry = null;
  user.isVerified = true;
  await user.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, {}, "Email verified")
    );
});

const signIn = asyncHandler<SignInRequest>(async (req, res) => {
  const { emailOrUsername, password } = req.body;

  if (!emailOrUsername || !password) {
    throw new ApiError(400, "Either email or username is required, and password must be provided");
  }

  const user = await UserModel.findOne({
    $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
  });
  if (!user) {
    throw new ApiError(400, "Invalid credentials");
  }

  if (!user.isVerified) {
    throw new ApiError(400, "Please verify before login");
  }

  const isPwCorrect = await user.isPasswordCorrect(password);
  if (!isPwCorrect) {
    throw new ApiError(400, "Invalid credentials");
  }

  const accessToken = user.generateAccessToken();

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .json(
      new ApiResponse(200, { username: user.username, email: user.email }, "User signed in successfully")
    );
});

const signOut = asyncHandler(async (_req, res) => {
  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .json(
      new ApiResponse(200, {}, "user signed out successfully")
    );
});

export { signUp, verifyEmail, signIn, signOut };