import { siteConfig } from "@/config/site";
import { submitLeadAction } from "@/app/actions/leads";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

interface InquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  budget?: number;
  message?: string;
  propertyTitle?: string;
}

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as InquiryPayload;
    if (!payload.fullName || !payload.email) {
      return NextResponse.json(
        { error: "Ad soyad ve e-posta zorunludur." },
        { status: 400 },
      );
    }

    const lead = await submitLeadAction({
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      country: payload.country,
      budget: payload.budget,
      message: payload.message,
    });

    if (!lead.success) {
      return NextResponse.json(
        { error: lead.error || "Lead kaydedilemedi." },
        { status: 500 },
      );
    }

    const transporter = createTransporter();
    if (transporter) {
      const from = process.env.INQUIRY_FROM_EMAIL || "noreply@investinggeorgia.com";
      const to = siteConfig.inquiryEmail;
      await transporter.sendMail({
        from,
        to,
        subject: `Yeni Gayrimenkul Talebi: ${payload.fullName}`,
        html: `
          <h2>Yeni Lead</h2>
          <p><b>Ad Soyad:</b> ${payload.fullName}</p>
          <p><b>E-posta:</b> ${payload.email}</p>
          <p><b>Telefon:</b> ${payload.phone || "-"}</p>
          <p><b>Ulke:</b> ${payload.country || "-"}</p>
          <p><b>Butce:</b> ${payload.budget ? `$${payload.budget}` : "-"}</p>
          <p><b>Ilgilenilen Proje:</b> ${payload.propertyTitle || "-"}</p>
          <p><b>Mesaj:</b><br/>${(payload.message || "-").replace(/\n/g, "<br/>")}</p>
        `,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Sunucu hatasi. Lutfen tekrar deneyin." },
      { status: 500 },
    );
  }
}
