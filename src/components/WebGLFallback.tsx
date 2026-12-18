"use client";

interface WebGLFallbackProps {
  subtle?: boolean;
}

export function WebGLFallback({ subtle = false }: WebGLFallbackProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`relative mr-[-10%] flex h-[560px] w-[560px] items-center justify-center md:mr-[4%] lg:h-[680px] lg:w-[680px] ${
          subtle ? "opacity-60" : "opacity-90"
        }`}
      >
        <div
          className="absolute inset-16 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 46% 44%, rgba(201,164,97,0.18), rgba(132,169,156,0.08) 46%, transparent 74%)",
          }}
        />
        <svg
          viewBox="0 0 600 600"
          className="relative h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="animate-orbit-slow origin-center">
            <ellipse
              cx="300"
              cy="300"
              rx="235"
              ry="118"
              transform="rotate(-24 300 300)"
              stroke="rgba(216, 199, 169, 0.36)"
              strokeWidth="1.35"
            />
            <circle cx="514" cy="205" r="5" fill="#84A99C" />
          </g>
          <g className="animate-orbit-reverse origin-center">
            <ellipse
              cx="300"
              cy="300"
              rx="192"
              ry="192"
              stroke="rgba(201, 164, 97, 0.25)"
              strokeWidth="1"
              strokeDasharray="10 8"
            />
            <circle cx="152" cy="176" r="4.5" fill="#C9A461" />
          </g>
          <ellipse
            cx="300"
            cy="300"
            rx="168"
            ry="82"
            transform="rotate(34 300 300)"
            stroke="rgba(132, 169, 156, 0.32)"
            strokeWidth="1.2"
          />
          <polygon
            points="300,196 392,254 392,346 300,404 208,346 208,254"
            fill="rgba(56, 52, 45, 0.42)"
            stroke="rgba(216, 199, 169, 0.52)"
            strokeWidth="1.4"
          />
          <polygon
            points="300,224 366,268 366,332 300,376 234,332 234,268"
            fill="rgba(201, 164, 97, 0.08)"
            stroke="rgba(201, 164, 97, 0.45)"
            strokeWidth="1"
          />
          <line x1="300" y1="196" x2="300" y2="404" stroke="rgba(216,199,169,0.18)" />
          <line x1="208" y1="254" x2="392" y2="346" stroke="rgba(216,199,169,0.18)" />
          <line x1="392" y1="254" x2="208" y2="346" stroke="rgba(216,199,169,0.18)" />
          <circle cx="300" cy="300" r="13" fill="#C9A461" />
          <circle cx="300" cy="300" r="28" stroke="rgba(242, 237, 228, 0.25)" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
