"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/utils/format";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";

interface ProjectInquiryFormProps {
  projectName: string;
  developerName: string;
  waContext?: string;
}

export function ProjectInquiryForm({
  projectName,
  developerName,
  waContext,
}: ProjectInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const waMessage =
    waContext ??
    `Merhaba, ${developerName} — ${projectName} projesiyle ilgileniyorum. Detayli bilgi alabilir miyim?`;

  if (submitted) {
    return (
      <div className="rounded-sm bg-emerald-50 p-8 text-center">
        <p className="font-display text-xl text-emerald-800">Tesekkurler!</p>
        <p className="mt-2 text-sm text-emerald-600">
          Danismanlarimiz 24 saat icinde sizinle iletisime gececek.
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
          fullName: String(data.get("fullName") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          country: String(data.get("country") ?? ""),
          budget: Number(data.get("budget") ?? 0) || undefined,
          message: String(data.get("message") ?? ""),
          propertyTitle: `${developerName} — ${projectName}`,
          inquiryContext: `Gelistirici: ${developerName}\nProje: ${projectName}`,
        };

        try {
          const res = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            setError((body as { error?: string })?.error ?? "Mesaj gonderilemedi.");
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
      <Input placeholder="Telefon (WhatsApp)" type="tel" name="phone" />
      <Input placeholder="Ulke" name="country" />
      <Input
        placeholder="Yatirim Butcesi (USD)"
        type="number"
        min="0"
        name="budget"
      />
      <Textarea
        placeholder={`${projectName} projesi hakkinda sorulariniz veya notlariniz...`}
        name="message"
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={pending} className="flex-1">
          <Send size={16} />
          {pending ? "Gonderiliyor..." : "Bilgi Al"}
        </Button>
        <Button variant="whatsapp" href={whatsappUrl(waMessage)} className="flex-1">
          <MessageCircle size={16} />
          WhatsApp
        </Button>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <p className="text-xs text-muted">
        Bilgileriniz gizli tutulur. Talebiniz ekibimize iletilir.
      </p>
    </form>
  );
}
