export function LabIllustration({
  kind,
}: {
  kind: "architecture" | "experimentation" | "automation";
}) {
  return (
    <div className="lab-illustration" aria-hidden="true">
      <svg
        viewBox="0 0 320 128"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "architecture" ? (
          <>
            <path
              d="M76 64h48m0 0V30h52m-52 34h52m-52 0v34h52m52-68h28v68h-28m28-34h28"
              opacity=".55"
            />
            <rect
              className="lab-art-node"
              x="28"
              y="44"
              width="48"
              height="40"
              rx="8"
            />
            <path d="M42 64h20m-7-7 7 7-7 7" />
            {[18, 52, 86].map((y) => (
              <g key={y}>
                <rect
                  className="lab-art-node"
                  x="176"
                  y={y}
                  width="52"
                  height="24"
                  rx="5"
                />
                <circle cx="188" cy={y + 12} r="2" fill="currentColor" />
                <path d="M198 0h18" transform={`translate(0 ${y + 12})`} />
              </g>
            ))}
            <rect
              className="lab-art-node"
              x="112"
              y="52"
              width="24"
              height="24"
              rx="12"
            />
            <circle cx="282" cy="64" r="12" className="lab-art-node" />
            <path d="m277 64 4 4 7-8" />
          </>
        ) : kind === "experimentation" ? (
          <>
            <path d="M48 104h224M48 24v80" opacity=".4" />
            <path
              d="M48 64h224M48 84h224M48 44h224"
              opacity=".15"
              strokeDasharray="4 5"
            />
            <rect
              className="lab-art-node"
              x="88"
              y="58"
              width="44"
              height="46"
              rx="5"
            />
            <rect
              className="lab-art-fill"
              x="188"
              y="34"
              width="44"
              height="70"
              rx="5"
            />
            <path d="M110 58V44m0 0-5 5m5-5 5 5" opacity=".6" />
            <path d="M110 112v0m100 0v0" />
            <circle cx="110" cy="30" r="11" className="lab-art-node" />
            <path d="m106 34 4-9 4 9m-6-3h4" />
            <circle cx="210" cy="20" r="11" className="lab-art-node" />
            <path d="M207 15h4a2.5 2.5 0 0 1 0 5h-4zm0 5h5a2.5 2.5 0 0 1 0 5h-5z" />
          </>
        ) : (
          <>
            <path d="M78 64h34m64 0h30m0 0V34h30m-30 30v30h30" opacity=".6" />
            <rect
              className="lab-art-node"
              x="30"
              y="44"
              width="48"
              height="40"
              rx="8"
            />
            <path d="M45 64h18m-9-9v18" />
            <path className="lab-art-node" d="M144 40l32 24-32 24-32-24z" />
            <path d="m139 64 4 4 8-9" />
            <rect
              className="lab-art-node"
              x="236"
              y="18"
              width="54"
              height="32"
              rx="7"
            />
            <rect
              className="lab-art-node"
              x="236"
              y="78"
              width="54"
              height="32"
              rx="7"
            />
            <path d="m255 34 5 5 10-11M255 94h16" />
            <path d="M144 88v20H54V84" opacity=".45" strokeDasharray="3 5" />
          </>
        )}
      </svg>
    </div>
  );
}
