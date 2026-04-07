import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 36,
          background: "#C5710A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F7F5F0",
          fontSize: 110,
          fontWeight: 700,
          fontFamily: "system-ui",
        }}
      >
        O
      </div>
    ),
    { ...size }
  );
}
