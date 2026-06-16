export function formatPrice(usd: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(usd);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function formatCity(city: string): string {
  return city.charAt(0).toUpperCase() + city.slice(1);
}

export function formatPropertyType(type: string): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function whatsappUrl(message: string, phone?: string): string {
  const number =
    phone ??
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
    "995555123456";
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
