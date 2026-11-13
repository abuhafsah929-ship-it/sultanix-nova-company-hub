import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { brandAssets, BrandEmblem, BrandLockup, BrandLogo } from "@/components/brand";

// SHA-256 values of the six recovered originals, without re-encoding or recolouring.
const originals = [
  {
    kind: "logo",
    tone: "light",
    filename: "sultanix-logo-light.png",
    width: 708,
    height: 622,
    bytes: 170042,
    sha256: "214af796c5d4e236db30a7467768a834d2ea9c4e277c5d24ded3ce7ad34175cc",
  },
  {
    kind: "logo",
    tone: "dark",
    filename: "sultanix-logo-dark.png",
    width: 708,
    height: 622,
    bytes: 65113,
    sha256: "0169491b709293133542ab4209ede543ec616f32a79e7242d1a262f08b4eb4ea",
  },
  {
    kind: "emblem",
    tone: "light",
    filename: "sultanix-emblem-light.png",
    width: 412,
    height: 411,
    bytes: 95267,
    sha256: "a60223985d85e020f5685a9cec07154acabc24eea498c3712f8cd6107e0aade6",
  },
  {
    kind: "emblem",
    tone: "dark",
    filename: "sultanix-emblem-dark.png",
    width: 412,
    height: 411,
    bytes: 36146,
    sha256: "20e804855f7f5188897564e9902b82725af6b3245388ad2cb7fd406f8b890748",
  },
  {
    kind: "wordmark",
    tone: "light",
    filename: "sultanix-wordmark-light.png",
    width: 700,
    height: 160,
    bytes: 71434,
    sha256: "ac529d1de609a7c28b8e055839b38dc1db9774bb53cad240d6d269cb891b22e4",
  },
  {
    kind: "wordmark",
    tone: "dark",
    filename: "sultanix-wordmark-dark.png",
    width: 700,
    height: 160,
    bytes: 26990,
    sha256: "985dee028f70f08f903bcb94400357d47b3df81c88bf82fe807d7d51548d8a36",
  },
] as const;

describe("Official SULTANIX asset delivery", () => {
  it.each(originals)("bundles the unmodified original $filename", (original) => {
    const file = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../assets/brand",
      original.filename,
    );
    const data = readFileSync(file);
    expect(data.toString("hex", 0, 8)).toBe("89504e470d0a1a0a");
    expect(data.readUInt32BE(16)).toBe(original.width);
    expect(data.readUInt32BE(20)).toBe(original.height);
    expect(data.length).toBe(original.bytes);
    expect(createHash("sha256").update(data).digest("hex")).toBe(original.sha256);
    expect(brandAssets[original.kind][original.tone]).toContain(original.filename);
    expect(brandAssets[original.kind][original.tone]).not.toContain("/__l5e/");
  });

  it.each(["light", "dark"] as const)(
    "keeps all shared brand components on the original %s artwork",
    (tone) => {
      const { container } = render(
        <>
          <BrandLogo tone={tone} />
          <BrandEmblem tone={tone} />
          <BrandLockup tone={tone} />
        </>,
      );
      expect(container.querySelector(".brand-logo-stacked")).toHaveAttribute(
        "src",
        brandAssets.logo[tone],
      );
      expect(container.querySelector(".brand-emblem")).toHaveAttribute(
        "src",
        brandAssets.emblem[tone],
      );
      expect(container.querySelector(".brand-lockup-emblem")).toHaveAttribute(
        "src",
        brandAssets.emblem[tone],
      );
      expect(container.querySelector(".brand-lockup-wordmark")).toHaveAttribute(
        "src",
        brandAssets.wordmark[tone],
      );
      expect(container.querySelector(".brand-logo-stacked")).toHaveAttribute(
        "alt",
        "SULTANIX TECHNOLOGIES LTD",
      );
      expect(container.querySelector(".brand-lockup-emblem")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.querySelectorAll("img")).toHaveLength(4);
    },
  );
});
