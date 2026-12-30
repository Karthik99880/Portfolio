import { ImageResponse } from "next/og";
import { projects, siteConfig } from "@/lib/content";

export const alt = `Project by ${siteConfig.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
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
          background: "#f5f9e8",
          color: "#181511",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "#716c60" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#1f7a3d" }} />
          <span>{project?.eyebrow ?? siteConfig.tagline}</span>
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{project?.name ?? siteConfig.name}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#716c60" }}>
          <span>{siteConfig.name}</span>
          <span>{siteConfig.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
