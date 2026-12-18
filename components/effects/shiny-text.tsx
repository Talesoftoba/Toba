import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** React Bits–style shimmering text. */
export function ShinyText({
  children,
  className,
  base = "#d9f477",
  shine = "#ffffff",
}: {
  children: ReactNode;
  className?: string;
  base?: string;
  shine?: string;
}) {
  return (
    <span
      className={cn("inline-block animate-shine bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: `linear-gradient(110deg, ${base} 38%, ${shine} 50%, ${base} 62%)`,
        backgroundSize: "220% 100%",
        WebkitBackgroundClip: "text",
      }}
    >
      {children}
    </span>
  );
}
