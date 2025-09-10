import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import type { User } from "../types/index.ts";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";

const userSchema: Schema<User> = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    unique: [true, "Username is not available"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email already registered"]
  },
  password: {
    type: String,
    required: [true, "Password is required"]
  },
  otp: {
    type: String
  },
  otpExpiry: {
    type: Date
  },
  isVerified: {
    type: Boolean,
    default: false
  }
});

userSchema.pre("save", async function() {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  if (this.isModified("otp") && this.otp) {
    this.otp = await bcrypt.hash(this.otp, 6);
  }
});

userSchema.methods.isPasswordCorrect = async function(password: string): Promise<boolean> {
  return await bcrypt.compare(password, this.password);
}
userSchema.methods.isOtpCorrect = async function(otp: string): Promise<boolean> {
  return await bcrypt.compare(otp, this.otp);
}
userSchema.methods.generateAccessToken = function (this: User): string {
  return jwt.sign(
    {
      _id: this._id,
      username: this.username,
      email: this.email
    },
    process.env.ACCESS_TOKEN_SECRET as string,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY as string
    } as SignOptions
  );
}

const UserModel = mongoose.model<User>("User", userSchema);

export { UserModel };