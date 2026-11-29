import { NextResponse } from "next/server";
import { Resend } from "resend";

import { createHash } from "node:crypto";
import { readWaitlistEmail, WaitlistInputError } from "@/lib/waitlist-input";

import { EMAIL_UPDATES_ENABLED } from "@/lib/beta";

export async function POST(req: Request) {
  if (!EMAIL_UPDATES_ENABLED) return NextResponse.json({ error: "Email updates are currently paused. You can still play for free." }, { status: 503 });
  try {
    const email = await readWaitlistEmail(req);
    const key = process.env.RESEND_API_KEY;
    if (!key) return NextResponse.json({ error: "Waitlist temporarily unavailable" }, { status: 503 });
    const resend = new Resend(key);
    const contact = await resend.contacts.create({ email, unsubscribed: false });
    if (contact.error) {
      console.error("Waitlist contact request failed", contact.error.name);
      return NextResponse.json({ error: "Failed to save signup. Please retry." }, { status: 502 });
    }
    const delivery = await resend.emails.send({
      from: "BanterBox <hello@layoutory.in>", 
      to: email,
      subject: "Welcome to the BanterBox beta ✳",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed; background-color: #f4f4f5; padding: 60px 20px;">
            <tr>
              <td align="center">
                <table border="0" cellpadding="0" cellspacing="0" width="100%" max-width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e5e7eb; overflow: hidden; margin: 0 auto; text-align: left; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
                  
                  <tr>
                    <td style="padding: 40px 40px 20px;">
                      <span style="font-size: 22px; font-weight: 800; color: #18181b; letter-spacing: -0.5px;">
                        Banter<span style="color: #2563eb;">Box</span>
                      </span>
                    </td>
                  </tr>
                  
                  <tr>
                    <td style="padding: 0 40px 40px;">
                      <h2 style="margin: 0 0 20px; font-size: 20px; color: #18181b; font-weight: 700;">Welcome to BanterBox!</h2>
                      
                      <p style="margin: 0 0 16px; font-size: 16px; color: #52525b; line-height: 1.6;">Hey there,</p>
                      
                      <p style="margin: 0 0 16px; font-size: 16px; color: #52525b; line-height: 1.6;">You are on the list for optional BanterBox beta updates. Our free multiplayer games are now open.</p>
                      
                      <p style="margin: 0 0 32px; font-size: 16px; color: #52525b; line-height: 1.6;">Play now at <a href="https://banterbox.vercel.app/play">banterbox.vercel.app/play</a>. To stop receiving updates, reply to this email or contact hello@layoutory.in.</p>
                      
                      <p style="margin: 0 0 4px; font-size: 16px; color: #52525b; line-height: 1.6;">Cheers,</p>
                      <p style="margin: 0; font-size: 16px; color: #18181b; font-weight: 600;">The BanterBox Team</p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    }, { idempotencyKey: `banterbox-welcome-v1/${createHash("sha256").update(email).digest("hex")}` });
    // A saved contact is a valid signup even if the optional welcome email fails.
    if (delivery.error) console.error("Waitlist welcome delivery failed", delivery.error.name);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof WaitlistInputError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Waitlist request failed", error instanceof Error ? error.name : "UnknownError");
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}