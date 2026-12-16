import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BABY_OPEN } from "@/components/sea/sprites";
import { OgSprite } from "./OgSprite";

export const OG_SIZE = { width: 1200, height: 630 };

const pretendardBold = await readFile(join(process.cwd(), "src/app/fonts/Pretendard-Bold.otf"));

export function createOgImage({ name, role }: { name: string; role: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1B2733",
          color: "#FFFFFF",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 116, lineHeight: 1.25, letterSpacing: "-0.04em" }}>{name}</div>
          <div style={{ marginTop: 20, fontSize: 38, color: "#9FD4FF", letterSpacing: "-0.02em" }}>{role}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 30 }}>haepari.dev</div>
          <OgSprite rows={BABY_OPEN} pixel={9} />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Pretendard", data: pretendardBold, weight: 700, style: "normal" }] },
  );
}
