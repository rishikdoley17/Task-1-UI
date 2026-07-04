import { cn } from "../../lib/utils";

export function Alert({
  variant = "error",
  children,
  className,
}: {
  variant?: "error" | "success";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-sm border px-4 py-3 text-sm leading-relaxed",
        variant === "error"
          ? "border-stamp/40 bg-stamp-dim text-stamp"
          : "border-ledger/40 bg-ledger-dim text-ledger",
        className
      )}
    >
      {children}
    </div>
  );
}
