import { ViewTransition, type ReactNode } from "react";

function Frame({
  x,
  y,
  width,
  height,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height={height}
        rx="8"
        className="project-art-panel"
      />
      <path d={`M0 18H${width}`} className="project-art-faint" />
      <circle cx="10" cy="9" r="2" className="project-art-dot" />
      <circle cx="18" cy="9" r="2" className="project-art-dot" />
      <circle cx="26" cy="9" r="2" className="project-art-dot" />
      {children}
    </g>
  );
}

function Artwork({ slug }: { slug: string }) {
  switch (slug) {
    case "splitbase-client-experiments":
      return (
        <>
          <Frame x={28} y={20} width={190} height={112}>
            <path
              d="M16 40h72l-6-12H22zM16 40v8c0 8 18 8 18 0 0 8 18 8 18 0 0 8 18 8 18 0 0 8 18 8 18 0v-8M22 54v44h60V54"
              className="project-art-line"
            />
            <path d="M43 98V74h18v24" className="project-art-line" />
            <rect
              x="102"
              y="30"
              width="72"
              height="28"
              rx="4"
              className="project-art-soft"
            />
            <rect
              x="102"
              y="66"
              width="72"
              height="32"
              rx="4"
              className="project-art-soft"
            />
            <path d="M110 44h36M110 80h48" className="project-art-faint" />
          </Frame>
          <g transform="translate(204 62)">
            <rect
              width="88"
              height="66"
              rx="10"
              className="project-art-panel"
            />
            <path d="M18 18h10l8 28h28l7-20H31" className="project-art-line" />
            <circle cx="39" cy="54" r="3" className="project-art-dot" />
            <circle cx="62" cy="54" r="3" className="project-art-dot" />
          </g>
        </>
      );
    case "wubbleyou-experiments":
      return (
        <>
          <path
            d="M160 18v18M92 36h136M92 36v12M228 36v12"
            className="project-art-line"
          />
          <circle cx="160" cy="18" r="6" className="project-art-dot" />
          {[40, 176].map((x, index) => (
            <Frame key={x} x={x} y={48} width={104} height={84}>
              <circle cx="52" cy="43" r="15" className="project-art-soft" />
              <text
                x="52"
                y="48"
                textAnchor="middle"
                className="project-art-text"
              >
                {index === 0 ? "A" : "B"}
              </text>
              <rect
                x="18"
                y="65"
                width="68"
                height="10"
                rx="5"
                className={index === 0 ? "project-art-soft" : "project-art-dot"}
              />
            </Frame>
          ))}
        </>
      );
    case "apparel-erp":
      return (
        <>
          <Frame x={24} y={24} width={272} height={108}>
            <g transform="translate(14 30)">
              <path
                d="M8 18l28-14 28 14v34L36 66 8 52zM8 18l28 14 28-14M36 32v34"
                className="project-art-line"
              />
            </g>
            <g transform="translate(102 30)">
              <rect
                x="4"
                y="0"
                width="60"
                height="68"
                rx="4"
                className="project-art-soft"
              />
              <path
                d="M14 16h40M14 30h40M14 44h26M14 56h34"
                className="project-art-line"
              />
            </g>
            <g transform="translate(184 30)">
              <rect
                x="0"
                y="0"
                width="72"
                height="68"
                rx="4"
                className="project-art-soft"
              />
              <rect
                x="8"
                y="10"
                width="34"
                height="10"
                rx="2"
                className="project-art-dot"
              />
              <rect
                x="22"
                y="29"
                width="42"
                height="10"
                rx="2"
                className="project-art-line"
              />
              <rect
                x="8"
                y="48"
                width="46"
                height="10"
                rx="2"
                className="project-art-line"
              />
            </g>
          </Frame>
        </>
      );
    case "doctor-registration":
      return (
        <>
          <g transform="translate(78 14)">
            <rect
              width="112"
              height="120"
              rx="8"
              className="project-art-panel"
            />
            <rect
              x="36"
              y="-4"
              width="40"
              height="14"
              rx="4"
              className="project-art-soft"
            />
            <path
              d="M48 24h16v12h12v16H64v12H48V52H36V36h12z"
              className="project-art-line"
            />
            <path
              d="M20 82h72M20 96h72M20 108h44"
              className="project-art-faint"
            />
          </g>
          <circle cx="218" cy="92" r="30" className="project-art-panel" />
          <path d="M204 92l10 10 20-22" className="project-art-line" />
        </>
      );
    case "hr-access":
      return (
        <>
          <Frame x={36} y={22} width={150} height={110}>
            <circle cx="34" cy="43" r="11" className="project-art-line" />
            <path d="M16 70c2-16 34-16 36 0" className="project-art-line" />
            <path
              d="M66 38h64M66 52h48M66 66h56"
              className="project-art-faint"
            />
            <rect
              x="16"
              y="82"
              width="114"
              height="16"
              rx="3"
              className="project-art-soft"
            />
          </Frame>
          <g transform="translate(204 38)">
            <path
              d="M40 0l36 14v30c0 26-18 42-36 50C22 86 4 70 4 44V14z"
              className="project-art-panel"
            />
            <rect
              x="24"
              y="40"
              width="32"
              height="26"
              rx="4"
              className="project-art-line"
            />
            <path
              d="M30 40v-9a10 10 0 0 1 20 0v9"
              className="project-art-line"
            />
          </g>
        </>
      );
    case "compliance-exam":
      return (
        <>
          <Frame x={42} y={18} width={164} height={116}>
            {[34, 60, 86].map((y) => (
              <g key={y}>
                <rect
                  x="16"
                  y={y - 8}
                  width="16"
                  height="16"
                  rx="3"
                  className="project-art-soft"
                />
                <path d={`M20 ${y}l4 4 6-8`} className="project-art-line" />
                <path d={`M44 ${y}h98`} className="project-art-faint" />
              </g>
            ))}
          </Frame>
          <g transform="translate(226 30)">
            <rect
              width="54"
              height="100"
              rx="10"
              className="project-art-panel"
            />
            <path
              d="M14 24h26M14 38h26M14 52h18"
              className="project-art-faint"
            />
            <rect
              x="12"
              y="68"
              width="30"
              height="12"
              rx="6"
              className="project-art-soft"
            />
            <path d="M22 91h10" className="project-art-line" />
          </g>
        </>
      );
    case "sazoo":
      return (
        <>
          <ellipse
            cx="160"
            cy="108"
            rx="112"
            ry="22"
            className="project-art-faint"
          />
          <ellipse
            cx="160"
            cy="76"
            rx="124"
            ry="52"
            strokeDasharray="5 7"
            className="project-art-faint"
          />
          <path
            d="M78 48c18 4 30 2 42-8l22 30c18 12 48 14 70 22 16 6 22 14 20 24H72c-6-22-4-46 6-68z"
            className="project-art-panel"
          />
          <path
            d="M74 104h156M132 58l16-8M140 68l16-8M150 77l14-10"
            className="project-art-line"
          />
          <circle cx="282" cy="66" r="5" className="project-art-dot" />
        </>
      );
    default:
      return (
        <Frame x={56} y={20} width={208} height={112}>
          <path
            d="M24 42h160M24 62h128M24 82h144"
            className="project-art-line"
          />
        </Frame>
      );
  }
}

export function ProjectPreview({
  slug,
  size = "card",
  transition = false,
}: {
  slug: string;
  size?: "card" | "detail" | "compact";
  transition?: boolean;
}) {
  const content = (
    <div
      className={`project-art project-art-${size}`}
      aria-hidden="true"
      data-project-art={slug}
    >
      <svg
        viewBox="0 0 320 144"
        className="project-art-svg"
        fill="none"
        focusable="false"
      >
        <Artwork slug={slug} />
      </svg>
      <span className="project-art-label">Illustration</span>
    </div>
  );

  if (!transition) return content;
  return (
    <ViewTransition
      name={`project-art-${slug}`}
      share="project-morph"
      default="none"
    >
      {content}
    </ViewTransition>
  );
}
