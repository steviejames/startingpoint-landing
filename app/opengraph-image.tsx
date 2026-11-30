import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Starting Point: software, apps e pagamentos em Angola";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Imagem mostrada quando o site é partilhado no WhatsApp, LinkedIn, etc. */
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-symbol.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #050816 0%, #0a1026 55%, #13235f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 96, height: 96, borderRadius: 24, background: "#ffffff" }}>
            <img src={src} alt="" height={68} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 600 }}>Starting Point</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>Tecnologia que vende.</div>
          <div style={{ fontSize: 34, color: "#9db4ff" }}>Software, apps, pagamentos e infraestrutura em Angola</div>
        </div>
        <div style={{ fontSize: 28, color: "#8b95b8" }}>www.startingpoint.ao</div>
      </div>
    ),
    size
  );
}
