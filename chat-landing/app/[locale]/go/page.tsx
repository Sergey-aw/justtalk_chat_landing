import Image from "next/image";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackedLink } from "@/components/TrackedLink";
import {
  isNewYearOfferLive,
  OFFER_PERCENT,
  OFFER_PRICE,
  REGULAR_PRICE,
} from "@/lib/new-year-offer";
import { GoTracker } from "./GoTracker";
import { CopyLinkButton } from "./CopyLinkButton";

const APP_STORE_URL = "https://apps.apple.com/app/id6760475574";
const WEB_APP_URL = "https://chat.justtalk.ai";
const APP_ICON = "/justtalk_icon_appstore-iOS-Default-1024x1024@1x.png";

type Platform = "ios" | "android" | "other";
type GoTranslations = Awaited<ReturnType<typeof getTranslations<"goPage">>>;

function detectPlatform(userAgent: string): Platform {
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/android/i.test(userAgent)) return "android";
  return "other";
}

// In-app browsers (TikTok, Instagram, Facebook, etc.) run inside a restricted
// WKWebView that refuses to hand `apps.apple.com` links off to the App Store
// — the tap fails with "Action can't be completed". iOS gives webviews no
// programmatic way out (custom schemes like x-safari are blocked), so for these
// the only working path is asking the user to open the page in the real browser.
function isInAppBrowser(userAgent: string): boolean {
  return /FBAN|FBAV|FB_IAB|Instagram|musical_ly|Bytedance|TikTok|Trill|Snapchat|Pinterest|LinkedInApp|MicroMessenger|Line\/|WhatsApp|GSA/i.test(
    userAgent,
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
    </svg>
  );
}

/** The ad's promise, first on every version of the page. */
function Pitch({ t }: { t: GoTranslations }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Image
          src={APP_ICON}
          alt=""
          width={48}
          height={48}
          priority
          className="rounded-xl shadow-lg"
        />
        <p className="text-lg font-semibold text-just_cod-gray">JustTalk</p>
      </div>
      <h1 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-[-0.5px] text-just_cod-gray">
        {t("headline")}
      </h1>
      <p className="mt-2 text-balance text-sm leading-normal text-just_scorpion">
        {t("subheadline")}
      </p>
    </>
  );
}

/**
 * The New Year offer, in the look of the app's price-tag banner. The web charges
 * these dollars everywhere. The App Store charges them in the US only, so
 * next to the App Store button they are marked as the US price.
 */
function Offer({ t, platform }: { t: GoTranslations; platform: Platform }) {
  if (!isNewYearOfferLive()) return null;

  return (
    <div className="relative mt-5 w-full overflow-hidden rounded-3xl bg-linear-to-r from-[#e4f1ff] from-35% to-[#8ac7fd] to-92% text-left text-[#03165a]">
      <div className="absolute -right-2 top-0">
        <Image
          src="/images/new-year-tag.webp"
          alt=""
          width={190}
          height={140}
          priority
        />
        <p className="absolute left-[50px] top-[41px] flex h-[76px] w-[84px] rotate-[12.5deg] flex-col items-center justify-center font-extrabold leading-none text-white">
          {t.rich("offer.tag", {
            percent: OFFER_PERCENT,
            big: (chunks) => <span className="text-[34px] tracking-[-1px]">{chunks}</span>,
            small: (chunks) => <span className="text-[20px]">{chunks}</span>,
          })}
        </p>
      </div>
      <div className="relative px-5 pb-4 pt-4">
        <p className="text-sm leading-snug">
          <span className="block font-semibold">{t("offer.name")}</span>
          {t("offer.ends")}
        </p>
        <p className="mt-2 w-36 text-2xl font-extrabold leading-tight tracking-[-0.5px]">
          {t("offer.plan")}
        </p>
        <p className="mt-2 flex items-end gap-2">
          <span className="text-5xl font-extrabold leading-none tracking-[-1px] text-[#006bf4]">
            {OFFER_PRICE}
          </span>
          <span className="flex flex-col pb-0.5 text-xs leading-tight text-[#505c80]">
            <s className="text-lg leading-tight">
              <span className="sr-only">{t("offer.insteadOf")} </span>
              {REGULAR_PRICE}
            </s>
            {platform !== "android" && t("offer.usPrice")}
          </span>
        </p>
      </div>
    </div>
  );
}

function DownloadLink({ t, platform }: { t: GoTranslations; platform: Platform }) {
  return (
    <TrackedLink
      href={APP_STORE_URL}
      eventName="go_redirect_clicked"
      eventProperties={{ platform, target: "app_store" }}
      className="w-full"
    >
      <Button size="lg" className="h-12 w-full cursor-pointer text-base">
        <AppleIcon />
        {t("download")}
      </Button>
    </TrackedLink>
  );
}

function WebAppLink({
  t,
  platform,
  variant,
}: {
  t: GoTranslations;
  platform: Platform;
  variant?: "outline";
}) {
  return (
    <TrackedLink
      href={WEB_APP_URL}
      eventName="go_redirect_clicked"
      eventProperties={{ platform, target: "web_app" }}
      className="w-full"
    >
      <Button
        variant={variant}
        size="lg"
        className="h-12 w-full cursor-pointer text-base"
      >
        {t("openWebApp")}
      </Button>
    </TrackedLink>
  );
}

export default async function Go() {
  const t = await getTranslations("goPage");
  const h = await headers();
  const userAgent = h.get("user-agent") ?? "";
  const platform = detectPlatform(userAgent);
  const inApp = isInAppBrowser(userAgent);

  // iOS inside an in-app browser: the App Store hand-off is blocked and there's
  // no programmatic escape, so pin the "open in your browser" instruction to the
  // top, large, and give a Copy-link action as backup.
  if (platform === "ios" && inApp) {
    return (
      <div className="flex min-h-screen flex-col bg-just_white">
        <GoTracker platform={platform} inApp={inApp} />

        <div className="w-full bg-just_cod-gray px-5 py-5 text-just_white">
          <div className="mx-auto flex max-w-md items-start gap-3">
            <ArrowUpRight className="mt-0.5 h-7 w-7 shrink-0" strokeWidth={2.5} />
            <p className="text-xl font-semibold leading-snug tracking-[-0.3px]">
              {t.rich("inApp.instruction", {
                b: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-6 py-4">
          <div className="flex w-full max-w-sm flex-col items-center text-center">
            <Pitch t={t} />
            <Offer t={t} platform={platform} />
            <p className="mt-4 text-sm leading-normal text-just_scorpion">
              {t("inApp.why", { app: appName(userAgent) ?? t("inApp.thisApp") })}
            </p>
            <CopyLinkButton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-just_white px-6 py-10">
      <GoTracker platform={platform} inApp={inApp} />
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <Pitch t={t} />
        <Offer t={t} platform={platform} />
        <div className="mt-5 flex w-full flex-col gap-3">
          {platform !== "android" && <DownloadLink t={t} platform={platform} />}
          {platform !== "ios" && (
            <WebAppLink
              t={t}
              platform={platform}
              variant={platform === "other" ? "outline" : undefined}
            />
          )}
        </div>
        <p className="mt-3 text-sm text-just_scorpion">{t("freeMinutes")}</p>
      </div>
    </div>
  );
}

// Name of the in-app browser for the instruction copy, when we know it.
function appName(userAgent: string): string | null {
  if (/musical_ly|Bytedance|TikTok|Trill/i.test(userAgent)) return "TikTok";
  if (/Instagram/i.test(userAgent)) return "Instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(userAgent)) return "Facebook";
  if (/Snapchat/i.test(userAgent)) return "Snapchat";
  return null;
}
