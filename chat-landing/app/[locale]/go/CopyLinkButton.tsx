"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import posthog from "posthog-js";
import { Button } from "@/components/ui/button";

/**
 * Backup path for iOS in-app browsers: copying works inside the webview even
 * though opening the App Store doesn't. The user pastes the link into Safari,
 * where the normal `/go` → App Store flow works. It copies the full address, so
 * the language and the ad's tags are still there when they tap Download.
 */
export function CopyLinkButton() {
  const t = useTranslations("goPage.inApp");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    posthog.capture("go_inapp_copy_link", { platform: "ios", in_app: true });
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Older webviews: fall back to a hidden textarea + execCommand.
      const el = document.createElement("textarea");
      el.value = url;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mt-4 flex w-full flex-col items-center gap-2">
      <Button
        variant="outline"
        size="lg"
        className="h-12 w-full cursor-pointer text-base"
        onClick={handleCopy}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? t("copied") : t("copyLink")}
      </Button>
      <p className="text-xs leading-snug text-just_scorpion/80">
        {t("copyHint")}
      </p>
    </div>
  );
}
