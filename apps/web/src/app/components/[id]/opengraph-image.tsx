import { ImageResponse } from "next/og";
import { componentsRegistry } from "@shapecrate/components";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  const ids = componentsRegistry.map((component) => ({
    id: component.id,
  }));
  if (!ids.some((c) => c.id === "popup-button")) {
    ids.push({ id: "popup-button" });
  }
  return ids;
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resolvedId = id === "popup-button" ? "popover-button" : id;
  const item = componentsRegistry.find((c) => c.id === resolvedId || c.id === id);

  const title = item ? item.title : "UI Component";
  const category = item ? item.category.toUpperCase() : "COMPONENT";
  const description = item
    ? item.description
    : "Free, copy-paste UI building block made with plain HTML and CSS.";
  const tags = item ? item.tags : ["ui", "component"];

  // Visual preview element depending on component category or id
  const isButton = item?.category === "buttons";
  const isCard = item?.category === "cards";
  const isEffect = item?.category === "effects";
  const isBackground = item?.category === "backgrounds";
  const isDotMatrix = item?.id === "dot-matrix" || item?.id === "radial-dots";
  const isStripes = item?.id === "diagonal-stripes";
  const isGrid =
    item?.id === "soft-grid" ||
    item?.id === "spotlight-grid" ||
    item?.id === "cross-grid" ||
    item?.id === "isometric-grid";
  const isMeshOrGlow =
    item?.id === "mesh-aurora" ||
    item?.id === "horizon-glow" ||
    item?.id === "concentric-rings" ||
    item?.id === "checker-weave";
  const isSpotlight =
    item?.id === "radial-spotlight" ||
    isMeshOrGlow ||
    item?.id === "sunset-glow" ||
    item?.id === "prisma-conic" ||
    item?.id === "oceanic-mesh";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#111312",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(98, 93, 232, 0.28) 0%, transparent 48%), radial-gradient(circle at 15% 85%, rgba(199, 243, 107, 0.15) 0%, transparent 45%)",
          color: "#f5f7f4",
          padding: "50px 60px",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Header: Shapecrate branding + Category Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg
              width="36"
              height="36"
              viewBox="0 0 104.44 104.44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M78.69,104.44l-31.08-.19c-15.2-.09-26.89-12.26-26.91-27.95C8.2,72.06-.19,61.02,0,47.46l.25-17.25C-.18,13.96,12.55-.14,29.19,0l27.95.24c17.62.15,30.98,14.8,29.19,33.03,11.05,4.28,18.5,14.07,18.38,26.25l-.17,18.44c-.6,13.61-10.95,26.57-25.85,26.48ZM49.19,31.57l27.46.34c1.19-12.15-7.66-21.75-19.4-21.93l-26.85-.41c-11.28-.17-20.2,8.16-20.37,19.58l-.27,18.32c-.12,7.87,3.93,15.71,11.37,17.98-2.51-18.78,9.57-34.1,28.06-33.87Z"
                fill="#ffffff"
              />
            </svg>
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#f5f7f4",
              }}
            >
              shapecrate
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(145, 141, 244, 0.15)",
              border: "1px solid rgba(145, 141, 244, 0.4)",
              color: "#918df4",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            <span>{category}</span>
          </div>
        </div>

        {/* Center: 2-Column Split (Meta info on left, Visual preview canvas on right) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "50px",
            width: "100%",
          }}
        >
          {/* Left Column: Component Details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              flex: "1 1 540px",
              maxWidth: "580px",
            }}
          >
            <h1
              style={{
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {title}
            </h1>

            <p
              style={{
                fontSize: 22,
                color: "#b6bcb8",
                lineHeight: 1.45,
                margin: 0,
              }}
            >
              {description}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "4px",
              }}
            >
              {tags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "#202421",
                    border: "1px solid #303531",
                    fontSize: 15,
                    color: "#c7f36b",
                    fontWeight: 600,
                  }}
                >
                  #{tag}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Component Preview Canvas */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "440px",
              height: "280px",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backgroundColor: isBackground || isSpotlight ? "#fbfbfa" : "#1a1d1b",
              backgroundImage: isGrid
                ? "linear-gradient(to right, rgba(99, 102, 241, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.28) 1px, transparent 1px)"
                : isDotMatrix
                ? "radial-gradient(circle, rgba(98, 93, 232, 0.45) 1.5px, transparent 1.5px)"
                : isStripes
                ? "repeating-linear-gradient(-45deg, rgba(98, 93, 232, 0.22) 0px, rgba(98, 93, 232, 0.22) 1px, transparent 1px, transparent 12px)"
                : isSpotlight
                ? "radial-gradient(circle at 50% 50%, rgba(147, 130, 245, 0.75) 0%, rgba(167, 139, 250, 0.4) 30%, rgba(98, 93, 232, 0.15) 50%, transparent 70%)"
                : isButton
                ? "radial-gradient(circle at 50% 50%, rgba(98, 93, 232, 0.15) 0%, transparent 60%)"
                : "radial-gradient(circle at 15% 25%, rgba(52, 211, 153, 0.55) 0%, transparent 48%), radial-gradient(circle at 85% 25%, rgba(96, 165, 250, 0.55) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(167, 139, 250, 0.45) 0%, transparent 55%)",
              backgroundSize: isGrid
                ? "24px 24px"
                : isDotMatrix
                ? "20px 20px"
                : "auto",
              overflow: "hidden",
              position: "relative",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
          >
            {isButton ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  backgroundColor:
                    item?.id === "popover-button" || item?.id === "shimmer-button" || item?.id === "glow-button"
                      ? "#171918"
                      : "#625de8",
                  color: "#ffffff",
                  padding: "14px 28px",
                  borderRadius: "14px",
                  fontSize: "17px",
                  fontWeight: 600,
                  boxShadow:
                    item?.id === "glow-button"
                      ? "0 0 30px rgba(98, 93, 232, 0.65), 0 10px 25px rgba(0, 0, 0, 0.45)"
                      : item?.id === "popover-button" || item?.id === "shimmer-button"
                      ? "0 10px 25px rgba(0, 0, 0, 0.45)"
                      : "0 10px 25px rgba(98, 93, 232, 0.45)",
                  border:
                    item?.id === "shimmer-button" || item?.id === "glow-button"
                      ? "1px solid rgba(255, 255, 255, 0.2)"
                      : "none",
                }}
              >
                <span>
                  {item?.id === "popover-button"
                    ? "Deploy project"
                    : item?.id === "shimmer-button"
                    ? "Explore features"
                    : item?.id === "glow-button"
                    ? "Get started now"
                    : item?.id === "outline-button"
                    ? "Read documentation"
                    : item?.id === "tactile-button"
                    ? "Launch app"
                    : item?.id === "glass-button"
                    ? "Explore v2.0"
                    : item?.id === "split-button"
                    ? "Quick search"
                    : "Start building"}
                </span>
                <span style={{ fontSize: "18px" }}>→</span>
              </div>
            ) : isCard ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  width: "300px",
                  padding: "22px",
                  borderRadius: "18px",
                  backgroundColor: "#202421",
                  border: "1px solid rgba(145, 141, 244, 0.35)",
                  boxShadow: "0 14px 32px rgba(0, 0, 0, 0.4)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      backgroundColor: "rgba(98, 93, 232, 0.25)",
                      border: "1px solid rgba(145, 141, 244, 0.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#c7f36b",
                      fontSize: "16px",
                      fontWeight: 700,
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c7f36b"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(199, 243, 107, 0.16)",
                      color: "#c7f36b",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    CARD UI
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#b6bcb8",
                    lineHeight: 1.4,
                  }}
                >
                  Copy, paste, and customize with zero dependencies.
                </div>
              </div>
            ) : isEffect ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "20px 28px",
                  borderRadius: "18px",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(199, 243, 107, 0.4)",
                  color: "#f5f7f4",
                  fontSize: "20px",
                  fontWeight: 700,
                }}
              >
                {title}
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Footer: URL & copy action */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #303531",
            paddingTop: "22px",
            width: "100%",
          }}
        >
          <span style={{ fontSize: 16, color: "#818982" }}>
            shapecrate.vercel.app/components/{id}
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#f5f7f4",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            <span>Copy-paste HTML &amp; CSS</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
