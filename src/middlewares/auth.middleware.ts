import jwt from "jsonwebtoken";
import { ApiError } from "../helpers/apiError.ts";
import { asyncHandler } from "../helpers/asyncHandler.ts";
import { UserModel } from "../models/user.model.ts";
import type { AuthPayload } from "../types/index.ts";

const authenticate = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.accessToken || req.header("Authorization")?.split(" ")[1];
  if (!token) {
    throw new ApiError(401, "Unauthorized request");
  }

  let decodedToken;
  try {
    decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string) as AuthPayload;
  } catch(err) {
    throw new ApiError(401, "Invalid or expired token");
  }

  const user = await UserModel.findById(decodedToken._id);
  if (!user) {
    throw new ApiError(403, "Forbidden: Invalid token");
  }

  req.user = user;
  next();
});

export { authenticate };