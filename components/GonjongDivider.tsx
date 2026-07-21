type GonjongDividerProps = {
  flip?: boolean;
  className?: string;
  tone?: "krem" | "arang" | "abu";
};

/**
 * Garis lengkung ganda meruncing ke atas — siluet yang disederhanakan dari
 * atap gonjong Rumah Gadang. Dipakai sebagai pemisah antar-section.
 * `tone` menentukan warna isi lengkungan, disamakan dengan bg section berikutnya.
 */
export default function GonjongDivider({
  flip = false,
  className = "",
  tone = "krem",
}: GonjongDividerProps) {
  const fillMap = {
    krem: "var(--color-krem)",
    arang: "var(--color-arang)",
    abu: "var(--color-abu-card)",
  };
  const fill = fillMap[tone];

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="h-10 w-full sm:h-14"
      >
        <path
          d="M0,60 L0,30 C120,30 160,0 240,0 C300,0 320,20 360,20 C400,20 420,-2 480,0 C560,3 580,30 700,30 C800,30 830,4 900,2 C970,0 1000,26 1080,28 C1130,29 1160,20 1200,15 L1200,60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
