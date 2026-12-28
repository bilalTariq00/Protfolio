import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const limits = { name: 100, email: 200, message: 5000 };

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const valid =
    body &&
    Object.entries(limits).every(([k, max]) => typeof body[k] === "string" && body[k].trim() && body[k].length <= max) &&
    /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(body.email);
  if (!valid) return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });

  const { name, email, message } = body;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // use true on port 465
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      subject: `New message from ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Mail error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
