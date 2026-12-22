import { cn } from "../utils/cn";

type LogoProps = {
  className?: string;
  size?: number | string;
  /** Accessible label for the emblem. Use an empty string for purely decorative use. */
  label?: string;
};

export function Logo({ className, size, label = "Worldwide Soul Winners Outreach" }: LogoProps) {
  return (
    <img
      src="/logo.png"
      width={size}
      height={size}
      className={cn("block h-auto w-auto object-contain", className)}
      alt={label}
      draggable={false}
    />
  );
}

type BrandLockupProps = {
  className?: string;
  logoClassName?: string;
  invert?: boolean;
  subtitle?: string;
};

export function BrandLockup({
  className,
  logoClassName,
  invert = false,
  subtitle = "Outreach",
}: BrandLockupProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Logo className={cn("h-11 w-11 shrink-0", logoClassName)} label="" />
      <div className="min-w-0 leading-none">
        <p
          className={cn(
            "truncate text-[13px] font-extrabold tracking-[-0.02em] sm:text-sm",
            invert ? "text-white" : "text-ink",
          )}
        >
          Worldwide Soul Winners
        </p>
        <p
          className={cn(
            "mt-1 text-[9px] font-bold uppercase tracking-[0.32em]",
            invert ? "text-white/60" : "text-muted",
          )}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
