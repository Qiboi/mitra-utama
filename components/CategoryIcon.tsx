type CategoryIconProps = {
  icon: string;
  className?: string;
};

/**
 * Ikon kategori bergaya line-art custom (bukan icon-pack generik),
 * digambar sesuai bentuk material/alat aslinya.
 */
export default function CategoryIcon({ icon, className = "w-8 h-8" }: CategoryIconProps) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 48 48",
  };

  switch (icon) {
    case "trowel":
      // Sekop/trowel + tumpukan bata
      return (
        <svg {...common}>
          <path d="M8 30 h14 v6 H8 z" />
          <path d="M8 22 h10 v6 H8 z" />
          <path d="M18 22 h10 v6 H18 z" />
          <path d="M30 10 L40 20 L30 30 L26 26 L32 20 L26 14 Z" />
          <path d="M40 20 L44 24" />
        </svg>
      );
    case "paint-can":
      return (
        <svg {...common}>
          <path d="M12 16 h20 l-2 20 a2 2 0 0 1-2 2 H16 a2 2 0 0 1-2-2 Z" />
          <path d="M12 16 c0-3 4-4 10-4 s10 1 10 4" />
          <path d="M10 16 h24" />
          <path d="M18 20 c2 3 -2 5 0 8" />
        </svg>
      );
    case "pipe":
      return (
        <svg {...common}>
          <path d="M6 18 h20 v8 H6 Z" />
          <ellipse cx="6" cy="22" rx="2.4" ry="4" />
          <path d="M26 22 h8 v14 h8" />
          <ellipse cx="42" cy="36" rx="4" ry="2.4" />
        </svg>
      );
    case "roof":
      return (
        <svg {...common}>
          <path d="M6 24 L24 8 L42 24" />
          <path d="M10 24 V38 H38 V24" />
          <path d="M14 24 V19" />
          <path d="M20 24 V16" />
          <path d="M28 24 V16" />
          <path d="M34 24 V19" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common}>
          <path d="M30 8 a8 8 0 1 0-9 12 L10 31 a3 3 0 0 0 4 4 L25 24 a8 8 0 0 0 5-16 Z" />
          <path d="M8 40 h10" />
          <path d="M8 36 h6" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M26 6 L12 26 h9 l-3 16 L36 20 h-9 Z" />
        </svg>
      );
    default:
      return <svg {...common} />;
  }
}
