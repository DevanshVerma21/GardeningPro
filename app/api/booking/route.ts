import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, date, message } = body;

    // Validate fields
    if (!name || !email || !phone || !service || !date) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const recipient = process.env.CONTACT_EMAIL || "info@gpaysagement.com";

    const subject = `📅 New Appointment Booking Request - ${name}`;
    
    // HTML Email template with styling matching the brand's luxury design system
    const emailHtml = `
      <div style="font-family: 'Playfair Display', Georgia, Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; border: 1px solid #d4e8d0; border-radius: 16px; background-color: #fafdf7; box-shadow: 0 4px 12px rgba(27, 94, 32, 0.05);">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 25px;">
          <h2 style="color: #1b5e20; font-family: 'Playfair Display', Georgia, serif; font-size: 24px; margin: 0 0 10px 0;">G. Paysagement</h2>
          <div style="height: 2px; width: 60px; background: linear-gradient(90deg, #c8a96e, #e8d5a8); margin: 0 auto;"></div>
          <h3 style="color: #1a2e1c; font-size: 18px; font-weight: normal; margin: 15px 0 0 0;">New Appointment Booking</h3>
        </div>

        <p style="font-size: 15px; color: #5d7a5f; line-height: 1.6; margin-bottom: 25px;">
          You have received a new consultation booking request from the website. Details are provided below:
        </p>
        
        <!-- Booking details table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
          <tr style="background-color: #f1f8e9;">
            <td style="padding: 12px; font-weight: bold; color: #1a2e1c; width: 35%; border-radius: 8px 0 0 8px;">Client Name:</td>
            <td style="padding: 12px; color: #1a2e1c; border-radius: 0 8px 8px 0;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px; font-weight: bold; color: #1a2e1c;">Email Address:</td>
            <td style="padding: 12px; color: #1a2e1c;">
              <a href="mailto:${email}" style="color: #1b5e20; text-decoration: none; font-weight: 500;">${email}</a>
            </td>
          </tr>
          <tr style="background-color: #f1f8e9;">
            <td style="padding: 12px; font-weight: bold; color: #1a2e1c; border-radius: 8px 0 0 8px;">Phone Number:</td>
            <td style="padding: 12px; color: #1a2e1c; border-radius: 0 8px 8px 0;">
              <a href="tel:${phone}" style="color: #1b5e20; text-decoration: none; font-weight: 500;">${phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px; font-weight: bold; color: #1a2e1c;">Requested Service:</td>
            <td style="padding: 12px; color: #1a2e1c; text-transform: capitalize;">${service}</td>
          </tr>
          <tr style="background-color: #f1f8e9;">
            <td style="padding: 12px; font-weight: bold; color: #1a2e1c; border-radius: 8px 0 0 8px;">Preferred Date:</td>
            <td style="padding: 12px; color: #1b5e20; font-weight: bold; border-radius: 0 8px 8px 0;">${date}</td>
          </tr>
        </table>
        
        <!-- Client Message -->
        ${
          message
            ? `
          <div style="margin-top: 25px; padding: 18px; border-left: 4px solid #c8a96e; background-color: #ffffff; border-radius: 8px; box-shadow: inset 0 1px 3px rgba(0,0,0,0.02);">
            <h4 style="margin: 0 0 8px 0; color: #1b5e20; font-size: 14px; font-weight: bold;">Client Message:</h4>
            <p style="margin: 0; color: #5d7a5f; line-height: 1.6; font-style: italic; font-size: 14px;">"${message}"</p>
          </div>
        `
            : ""
        }
        
        <!-- Footer -->
        <div style="margin-top: 40px; font-size: 11px; color: #8fbf91; text-align: center; border-top: 1px solid #d4e8d0; padding-top: 20px;">
          This message was automatically generated and sent from the G. Paysagement booking system.
        </div>
      </div>
    `;

    if (resend) {
      // Send the email via Resend
      try {
        const fromAddress = process.env.RESEND_FROM || "onboarding@resend.dev";
        const { data, error } = await resend.emails.send({
          from: `G. Paysagement <${fromAddress}>`,
          to: recipient,
          subject: subject,
          html: emailHtml,
        });

        if (error) {
          console.error("Resend API Error Response:", error);
          return NextResponse.json({ error: error.message || error }, { status: 500 });
        }

        return NextResponse.json({ success: true, id: data?.id });
      } catch (err: any) {
        console.error("Resend API Exception:", err);
        // Provide a bit more context in the response for easier debugging
        return NextResponse.json(
          { error: err?.message || "Resend API request failed", details: err },
          { status: 500 }
        );
      }
    } else {
      // Fallback for local development when RESEND_API_KEY is not set
      console.log("\n==================================================");
      console.log("📨 [MOCK EMAIL] Booking Notification Simulation");
      console.log(`To: ${recipient}`);
      console.log(`Subject: ${subject}`);
      console.log("--------------------------------------------------");
      console.log(`Client Name: ${name}`);
      console.log(`Client Email: ${email}`);
      console.log(`Client Phone: ${phone}`);
      console.log(`Requested Service: ${service}`);
      console.log(`Date: ${date}`);
      console.log(`Message: ${message || "(None)"}`);
      console.log("==================================================\n");

      return NextResponse.json({
        success: true,
        mocked: true,
        message: "Email simulated successfully (RESEND_API_KEY not configured)",
      });
    }
  } catch (error: any) {
    console.error("Booking API Exception:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit booking" },
      { status: 500 }
    );
  }
}
