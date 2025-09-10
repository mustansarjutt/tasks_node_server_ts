import nodemailer from "nodemailer";
import type { MailOptions } from "../types/index.ts";
import type SMTPTransport from "nodemailer/lib/smtp-transport/index.js";

const sendMail = async ({ to, subject, html }: MailOptions): Promise<boolean> => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST as string,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER as string,
        pass: process.env.SMTP_PASS as string
      }
    } as SMTPTransport.Options);

    const mailOptions = {
      from: `"Task Manager" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html
    };

    const result = await transporter.sendMail(mailOptions);
    if (result.accepted.length > 0) {
      return true;
    } else {
      return false;
    }
  } catch(err) {
    console.log("Error while sending email ", err);
    return false;
  }
}

export { sendMail };