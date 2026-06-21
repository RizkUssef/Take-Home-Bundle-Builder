interface ChevronProps {
  direction?: "up" | "down";
  className?: string;
}

const Chevron = ({ direction = "down", className = "" }: ChevronProps) => {
  return (
    <svg
      className={className}
      width="12"
      height="8"
      viewBox="0 0 12 8"
      style={{
        transform: direction === "up" ? "rotate(180deg)" : "none",
        transition: "transform 0.2s ease",
      }}
      fill="none"
    >
      <path
        d="M1 1.5L6 6.5L11 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Chevron;
