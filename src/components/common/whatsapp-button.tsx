import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phoneNumber?: string | null;
  message: string;
  label?: string;
  fallbackHref?: string;
  variant?: "dark" | "light";
  className?: string;
}

export function WhatsAppButton({
  phoneNumber,
  message,
  label = "Chat on WhatsApp",
  fallbackHref = "/contact?channel=whatsapp#whatsapp",
  variant = "dark",
  className,
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(phoneNumber, message);

  const styles =
    variant === "light"
      ? "border border-[#d4d4d4] bg-white text-black hover:bg-[#f1f1f1]"
      : "border border-black bg-black text-white hover:bg-[#262626]";

  if (!url) {
    return (
      <Link
        href={fallbackHref}
        aria-label={label}
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-xs font-semibold transition-colors",
          styles,
          className
        )}
      >
        <MessageCircle className="h-4 w-4" />
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-xs font-semibold transition-colors",
        styles,
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      <span>{label}</span>
    </a>
  );
}
