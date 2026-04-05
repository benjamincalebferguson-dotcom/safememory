type BrandLogoProps = {
  variant?: "full" | "mark";
  className?: string;
};

export function BrandLogo({
  variant = "full",
  className,
}: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label={variant === "mark" ? "Safe Memory brand mark" : "Safe Memory logo"}
      className={`brand-logo brand-logo--${variant}${className ? ` ${className}` : ""}`}
    />
  );
}
