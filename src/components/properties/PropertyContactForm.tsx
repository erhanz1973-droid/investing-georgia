"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { whatsappUrl } from "@/lib/utils/format";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";

interface PropertyContactFormProps {
  propertyTitle?: string;
}

export function PropertyContactForm({ propertyTitle }: PropertyContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const waMessage = propertyTitle
    ? `Hello, I'm interested in "${propertyTitle}". Please send me more information.`
    : "Hello, I'm interested in investing in Georgia real estate.";

  if (submitted) {
    return (
      <div className="rounded-sm bg-emerald-50 p-8 text-center">
        <p className="font-display text-xl text-emerald-800">Thank you!</p>
        <p className="mt-2 text-sm text-emerald-600">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        setError("");
        const form = e.currentTarget;
        const data = new FormData(form);

        const payload = {
          fullName: String(data.get("fullName") || ""),
          email: String(data.get("email") || ""),
          phone: String(data.get("phone") || ""),
          country: String(data.get("country") || ""),
          budget: Number(data.get("budget") || 0) || undefined,
          message: String(data.get("message") || ""),
          propertyTitle,
        };

        try {
          const res = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            setError(body?.error || "Mesaj gonderilemedi. Lutfen tekrar deneyin.");
            return;
          }
          setSubmitted(true);
          form.reset();
        } catch {
          setError("Mesaj gonderilemedi. Lutfen tekrar deneyin.");
        } finally {
          setPending(false);
        }
      }}
    >
      <Input placeholder="Ad Soyad" required name="fullName" />
      <Input placeholder="E-posta" type="email" required name="email" />
      <Input placeholder="Telefon" type="tel" name="phone" />
      <Input placeholder="Ulke" name="country" />
      <Input placeholder="Butce (USD)" type="number" min="0" name="budget" />
      <Textarea
        placeholder={
          propertyTitle
            ? `${propertyTitle} projesiyle ilgileniyorum...`
            : "Yatirim hedefinizi kisaca yazin..."
        }
        name="message"
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="flex-1" disabled={pending}>
          <Send size={16} />
          {pending ? "Gonderiliyor..." : "Bilgi Al"}
        </Button>
        <Button
          variant="whatsapp"
          href={whatsappUrl(waMessage)}
          className="flex-1"
        >
          <MessageCircle size={16} />
          WhatsApp
        </Button>
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
      <p className="text-xs text-muted">
        Bilgileriniz gizli tutulur. Talebiniz e-posta ile ekibimize iletilir.
      </p>
    </form>
  );
}
