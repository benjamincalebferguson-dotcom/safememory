import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

function IconFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`icon-frame${className ? ` ${className}` : ""}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" className="trust-icon">
        {children}
      </svg>
    </span>
  );
}

export function OwnershipIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M12 20.5 20 10l8 10.5v9.5H12z" />
      <path d="M17 30v-6h6v6" />
    </IconFrame>
  );
}

export function ExportIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M20 9v15" />
      <path d="m14.5 18.5 5.5 5.5 5.5-5.5" />
      <path d="M10 28h20" />
    </IconFrame>
  );
}

export function PrivacyIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M20 9c5.2 0 9 2.4 9 2.4v7.2c0 6.7-4.4 10.3-9 12.4-4.6-2.1-9-5.7-9-12.4v-7.2S14.8 9 20 9Z" />
      <rect x="16.3" y="18.2" width="7.4" height="5.6" rx="1.3" />
      <path d="M17.8 18.2v-1.8a2.2 2.2 0 0 1 4.4 0v1.8" />
    </IconFrame>
  );
}

export function ContributionIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M13 23.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z" />
      <path d="M27 23.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z" />
      <path d="M16.5 27.5c1.3-1.9 3-3 3.5-3s2.2 1.1 3.5 3" />
    </IconFrame>
  );
}

export function ContinuityIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M20 11a9 9 0 1 1-8.5 6" />
      <path d="M11.5 10.5v6h6" />
      <path d="M20 15v6l4 2.5" />
    </IconFrame>
  );
}

export function LockInIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M15.5 18.5h9" />
      <path d="M15.5 22.5h9" />
      <rect x="11.5" y="11.5" width="17" height="17" rx="4" />
      <path d="m24.5 14.5 4 4-4 4" />
    </IconFrame>
  );
}

export function TransparencyIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <path d="M9.5 20s4.1-6.5 10.5-6.5S30.5 20 30.5 20s-4.1 6.5-10.5 6.5S9.5 20 9.5 20Z" />
      <path d="M20 23.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
    </IconFrame>
  );
}
