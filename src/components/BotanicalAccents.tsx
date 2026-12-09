interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  variant?: "gentle" | "deep";
  className?: string;
}

export function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
  variant = "gentle",
  className = "",
}: WaveDividerProps) {
  const d =
    variant === "deep"
      ? "M0,36 C240,110 540,-18 900,56 C1140,104 1320,30 1440,18 L1440,120 L0,120 Z"
      : "M0,68 C260,8 560,116 900,52 C1140,8 1310,48 1440,36 L1440,120 L0,120 Z";

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-14 sm:h-20 lg:h-24 ${flip ? "-scale-x-100" : ""}`}
      >
        <path d={d} fill={bottomColor} />
      </svg>
    </div>
  );
}

interface IndigoDottedRuleProps {
  color?: string;
  count?: number;
  className?: string;
}

export function IndigoDottedRule({
  color = "#234386",
  count = 14,
  className = "",
}: IndigoDottedRuleProps) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-2.5 ${className}`}>
      {Array.from({ length: count }, (_, idx) => (
        <span
          key={idx}
          className="h-1.5 w-1.5 rounded-full inline-block"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

interface HeroRightCurvedMediaProps {
  imageSrc: string;
  imageAlt: string;
}

export function HeroRightCurvedMedia({ imageSrc, imageAlt }: HeroRightCurvedMediaProps) {
  return (
    <div className="relative w-full h-[380px] sm:h-[500px] lg:h-full lg:min-h-[calc(100dvh-80px)] select-none">
      {/* SVG normalized clipPath matching the curved left edge */}
      <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id="palais-hero-wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.155 0 L 1 0 L 1 1 L 0.175 1 C 0.085 0.86, 0.045 0.72, 0.105 0.54 C 0.185 0.36, 0.085 0.18, 0.155 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Honey Gold sweeping organic ribbon hugging the left wave of the hero photo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <path
          d="M 11 0 C 4 18, 14 36, 6 54 C 0.5 72, 4 86, 13 100 L 20 100 C 11 86, 7.5 72, 13 54 C 21 36, 11 18, 18 0 Z"
          fill="#ffc400"
        />
      </svg>

      {/* Full-height curved hero photograph extending cleanly to the right viewport edge */}
      <img
        src={imageSrc}
        alt={imageAlt}
        draggable={false}
        style={{ clipPath: "url(#palais-hero-wave-clip)" }}
        className="relative z-10 w-full h-full object-cover object-center block"
      />
    </div>
  );
}

interface OrganicBlobProps {
  variant?: "mint" | "honey" | "sand" | "orange";
  className?: string;
}

export function OrganicBlob({ variant = "mint", className = "" }: OrganicBlobProps) {
  const fillMap = {
    mint: "#a2d3a6",
    honey: "#ffc400",
    sand: "#d2b68c",
    orange: "#ed7328",
  };

  const pathMap = {
    mint: "M35.4,-56.8C47.7,-49.4,60.7,-41.8,68.2,-30.1C75.7,-18.3,77.7,-2.4,73.1,11.6C68.6,25.7,57.5,37.8,45.2,48.1C32.9,58.5,19.4,67.1,4.4,67.5C-10.6,68,-27.2,60.3,-40.5,49.8C-53.8,39.4,-63.8,26.1,-68.7,10.6C-73.5,-4.9,-73.2,-22.7,-64.2,-36.4C-55.2,-50.1,-37.4,-59.6,-21.4,-64.4C-5.3,-69.2,9.1,-69.2,22.2,-63.9C27,-62,31.2,-59.5,35.4,-56.8Z",
    honey:
      "M44.2,-62.3C56.8,-54.8,66.2,-41.3,71.2,-26.4C76.2,-11.5,76.9,4.9,71.1,19.2C65.3,33.5,53.1,45.6,39.2,55.2C25.3,64.8,9.8,71.8,-6.1,72.9C-22,74.1,-38.3,69.4,-50.6,59.1C-62.9,48.8,-71.3,32.9,-73.8,16C-76.2,-0.8,-72.8,-18.6,-63.2,-32.8C-53.6,-47,-37.8,-57.5,-22,-63.4C-6.2,-69.2,9.7,-70.4,24.7,-67.1C31.7,-65.5,38.1,-64,44.2,-62.3Z",
    sand: "M48.5,-59.6C61.2,-51.2,69.2,-35.1,72.6,-18.1C76,-1.1,74.8,16.8,66.4,31.1C58,45.3,42.3,56,25.5,63.2C8.7,70.4,-9.3,74.1,-25.4,69.1C-41.5,64.1,-55.8,50.5,-63.8,34.2C-71.8,17.9,-73.6,-1.1,-67.8,-17.8C-62,-34.4,-48.6,-48.7,-33.8,-57C-19,-65.3,-2.8,-67.6,13.5,-66.5C29.8,-65.3,35.8,-68,48.5,-59.6Z",
    orange:
      "M39.9,-54.2C52.1,-45.8,62.9,-34.4,68.8,-20.4C74.7,-6.4,75.8,10.2,69.8,24.4C63.8,38.6,50.8,50.4,36.2,58.8C21.6,67.2,5.4,72.2,-10.7,71.4C-26.8,70.5,-42.8,63.9,-54.7,52.2C-66.6,40.6,-74.3,24,-75.6,6.7C-76.8,-10.6,-71.6,-28.5,-60.4,-41.6C-49.2,-54.7,-32,-63,-16.2,-64.4C-0.4,-65.8,13.9,-60.4,27.2,-57.5C31.8,-56.5,35.8,-55.4,39.9,-54.2Z",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="-100 -100 200 200"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d={pathMap[variant]} fill={fillMap[variant]} />
    </svg>
  );
}

interface BotanicalSprigProps {
  color?: string;
  variant?: "herb" | "branch" | "chopsticks";
  className?: string;
}

export function BotanicalSprig({
  color = "#234386",
  variant = "herb",
  className = "",
}: BotanicalSprigProps) {
  if (variant === "branch") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M28 205 C45 150, 74 95, 138 24"
          stroke={color}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M58 140 C30 132, 18 110, 26 92 C44 96, 58 114, 58 140 Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M78 112 C106 116, 128 102, 134 80 C110 80, 90 92, 78 112 Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M100 76 C74 66, 66 42, 76 24 C94 32, 104 52, 100 76 Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M124 44 C146 48, 162 36, 166 18 C148 16, 132 28, 124 44 Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === "chopsticks") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <path d="M22 145 L146 28" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
        <path d="M40 158 L162 56" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
        <path
          d="M44 74 C60 52, 86 48, 98 66 C80 84, 58 88, 44 74 Z"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <circle cx="122" cy="112" r="14" stroke={color} strokeWidth="1.25" />
        <circle cx="122" cy="112" r="5" stroke={color} strokeWidth="1.15" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 200"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M90 184 C90 126, 94 74, 114 24"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M92 142 C60 134, 42 110, 48 88 C68 94, 86 114, 92 142 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M94 114 C126 108, 146 86, 144 64 C122 68, 104 88, 94 114 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M98 80 C72 68, 62 46, 70 28 C88 36, 98 56, 98 80 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M114 24 C124 12, 138 10, 146 18 C140 30, 126 32, 114 24 Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}
