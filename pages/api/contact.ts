// pages/api/contact.ts
// Receives the enquiry form and emails it to you through Amazon SES.
// On Amplify Hosting, credentials come from the SSR compute role (no access keys needed).

import type { NextApiRequest, NextApiResponse } from "next";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

const ses = new SESv2Client({ region: process.env.SES_REGION });

const FROM = process.env.CONTACT_FROM_EMAIL!; // e.g. "Portfolio <contact@firstminster.dev>" (verified in SES)
const TO = process.env.CONTACT_TO_EMAIL!; // your inbox

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  try {
    const body = req.body ?? {};

    // Honeypot: real people never fill this hidden field; bots usually do.
    if (clean(body.company, 200)) {
      return res.status(200).json({ ok: true });
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 200);
    const subject =
      clean(body.subject, 150).replace(/[\r\n]+/g, " ") || "New enquiry";
    const message = clean(body.message, 5000);

    if (!name || !isEmail(email) || message.length < 10) {
      return res.status(400).json({
        ok: false,
        error: "Please fill in your name, a valid email and a message.",
      });
    }

    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: FROM,
        Destination: { ToAddresses: [TO] },
        ReplyToAddresses: [email], // hitting "Reply" in Gmail answers the visitor
        Content: {
          Simple: {
            Subject: { Data: `[Portfolio] ${subject}` },
            Body: {
              Text: {
                Data: `Name: ${name}\nEmail: ${email}\n\n${message}`,
              },
            },
          },
        },
      })
    );

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err); // shows up in CloudWatch Logs
    return res.status(500).json({
      ok: false,
      error: "Something went wrong. Please try again later.",
    });
  }
}
