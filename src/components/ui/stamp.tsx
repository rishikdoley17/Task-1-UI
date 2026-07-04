import { cn } from "../../lib/utils";

export function Stamp({
  children,
  tone = "stamp",
  className,
}: {
  children: React.ReactNode;
  tone?: "stamp" | "ledger";
  className?: string;
}) {
  const toneClasses =
    tone === "ledger"
      ? "border-ledger text-ledger"
      : "border-stamp text-stamp";

  return (
    <span
      className={cn(
        "inline-flex select-none items-center justify-center rounded-full border-2 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.18em]",
        "[transform:rotate(-4deg)]",
        toneClasses,
        className
      )}
    >
      {children}
    </span>
  );
}
