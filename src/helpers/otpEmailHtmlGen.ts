import type { otpHtmlOptions } from "../types/index.ts";

const generateOtpEmailHtml = ({ username, otp }: otpHtmlOptions) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 30px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; text-align: center; background-color: #f9f9f9;">
        <h2 style="color: #2c3e50; margin-bottom: 16px;">Welcome to <span style="color: #4CAF50;">Task Management</span> 🎉</h2>
        <p style="font-size: 15px; color: #333; margin: 8px 0;">Hello <strong>${username}</strong>,</p>
        <p style="font-size: 14px; color: #555; margin: 8px 0;">Your OTP for verification is:</p>
        <h1 style="color: #4CAF50; font-size: 30px; margin: 16px 0; letter-spacing: 3px; background: #e8f5e9; display: inline-block; padding: 8px 16px; border-radius: 6px;">${otp}</h1>
        <p style="font-size: 14px; color: #555; margin: 10px 0;">It will expire in <strong>30 minutes</strong>.</p>
        <p style="font-size: 14px; color: #333; margin-top: 20px;">Thanks for joining <strong>Task Management</strong>!</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
        <p style="font-size: 12px; color: #888; margin: 0;">If you didn't request this email, you can ignore it.</p>
    </div>
  `
}

export { generateOtpEmailHtml }