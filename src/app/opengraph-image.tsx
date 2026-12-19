import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { pipSvg } from "./pip-svg";

export const alt = `${site.shortName}, AI Engineer building RAG and multi-agent systems`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const pip = `data:image/svg+xml;utf8,${encodeURIComponent(pipSvg)}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a1220", color: "#eaf1fb", padding: 72, position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 860 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a9b8cd" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#3ddba8" }} />
            {site.role} · {site.location}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, color: "#ff9a63", fontWeight: 700 }}>{site.name}</div>
            <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.08, marginTop: 14, letterSpacing: -1.5 }}>{hero.headline}</div>
          </div>
          <div style={{ display: "flex", gap: 44 }}>
            {hero.proof.slice(0, 3).map((p) => (
              <div key={p.label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 44, fontWeight: 700, color: "#86aaff" }}>{p.value}</div>
                <div style={{ fontSize: 20, color: "#8d9cb3", width: 230 }}>{p.label}</div>
              </div>
            ))}
          </div>
        </div>
        <img src={pip} width={220} height={260} alt="" style={{ position: "absolute", right: 80, top: 150 }} />
      </div>
    ),
    size,
  );
}
