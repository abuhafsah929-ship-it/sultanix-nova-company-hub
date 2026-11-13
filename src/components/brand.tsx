import { useEffect, useState } from "react";
import logoLight from "@/assets/brand/sultanix-logo-light.png";
import logoDark from "@/assets/brand/sultanix-logo-dark.png";
import emblemLight from "@/assets/brand/sultanix-emblem-light.png";
import emblemDark from "@/assets/brand/sultanix-emblem-dark.png";
import wordmarkLight from "@/assets/brand/sultanix-wordmark-light.png";
import wordmarkDark from "@/assets/brand/sultanix-wordmark-dark.png";

/**
 * Official SULTANIX TECHNOLOGIES LTD logo, cut from the supplied artwork.
 * "light" = original colours for light backgrounds.
 * "dark"  = navy elements shown in white, gold kept, for navy backgrounds.
 */
export type BrandTone = "light" | "dark";

// Bundle the recovered originals so previews and production need no hosting-only asset gateway.
export const brandAssets = {
  logo: { light: logoLight, dark: logoDark },
  emblem: { light: emblemLight, dark: emblemDark },
  wordmark: { light: wordmarkLight, dark: wordmarkDark },
};

const LOGO_ALT = "SULTANIX TECHNOLOGIES LTD";

/** Full stacked logo: emblem above the wordmark, exactly as supplied. */
export function BrandLogo({
  tone = "light",
  className = "",
}: {
  tone?: BrandTone;
  className?: string;
}) {
  return (
    <img
      src={brandAssets.logo[tone]}
      alt={LOGO_ALT}
      width={708}
      height={622}
      className={`brand-logo-stacked ${className}`}
      decoding="async"
    />
  );
}

/** Emblem only (the circular S-X mark). */
export function BrandEmblem({
  tone = "light",
  className = "",
  decorative = false,
}: {
  tone?: BrandTone;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src={brandAssets.emblem[tone]}
      alt={decorative ? "" : `${LOGO_ALT} emblem`}
      aria-hidden={decorative || undefined}
      width={412}
      height={411}
      className={`brand-emblem ${className}`}
      decoding="async"
    />
  );
}

/** Horizontal lockup for tight spaces (header): original emblem beside the original wordmark. */
export function BrandLockup({ tone = "light" }: { tone?: BrandTone }) {
  return (
    <span className="brand-lockup-images">
      <img
        src={brandAssets.emblem[tone]}
        alt=""
        aria-hidden="true"
        width={412}
        height={411}
        className="brand-lockup-emblem"
      />
      <img
        src={brandAssets.wordmark[tone]}
        alt={LOGO_ALT}
        width={700}
        height={160}
        className="brand-lockup-wordmark"
      />
    </span>
  );
}

/** Branded first-load screen. Fades out once the page is ready; CSS also hides it as a fallback. */
export function BrandLoadingScreen() {
  const [state, setState] = useState<"visible" | "leaving" | "gone">("visible");

  useEffect(() => {
    const start = performance.now();
    let leaveTimer: number | undefined;
    let goneTimer: number | undefined;
    const finish = () => {
      const wait = Math.max(0, 850 - (performance.now() - start));
      leaveTimer = window.setTimeout(() => {
        setState("leaving");
        goneTimer = window.setTimeout(() => setState("gone"), 600);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div
      className={state === "leaving" ? "brand-loader brand-loader-leaving" : "brand-loader"}
      role="status"
      aria-live="polite"
    >
      <div className="brand-loader-inner">
        <img
          src={brandAssets.logo.dark}
          alt={LOGO_ALT}
          width={708}
          height={622}
          className="brand-loader-logo"
          fetchPriority="high"
        />
        <span className="brand-loader-bar" aria-hidden="true">
          <span />
        </span>
        <span className="sr-only">Loading SULTANIX TECHNOLOGIES LTD</span>
      </div>
    </div>
  );
}
