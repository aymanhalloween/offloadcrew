import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "OffloadCrew \u2014 Back-Office Staffing for Contractors";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F7F5F0",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: "#9A5A06",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 24,
              fontFamily: "monospace",
            }}
          >
            BACK-OFFICE STAFFING FOR CONTRACTORS
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#1A1715",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 800,
            }}
          >
            Stop doing your own invoices at midnight.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              fontSize: 22,
              color: "#5C564D",
              maxWidth: 500,
              lineHeight: 1.5,
            }}
          >
            Dedicated back-office assistants for contractors. Permits, invoicing,
            scheduling — handled. Starting at $1,200/mo.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "#C5710A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F7F5F0",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              O
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: "#1A1715",
                letterSpacing: "-0.02em",
              }}
            >
              OffloadCrew
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
