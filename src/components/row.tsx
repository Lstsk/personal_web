import Link from "next/link";
import { cn } from "@/lib/utils";

const ROW = "block py-1.5";
const HOVER =
  "group-hover:underline group-hover:decoration-border group-hover:underline-offset-4";

export function Row({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) {
    return <div className={cn(ROW, className)}>{children}</div>;
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cn(ROW, "group", className)}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cn(ROW, "group", className)}>
      {children}
    </a>
  );
}

export function RowTop({ children }: { children: React.ReactNode }) {
  return (
    <span className={cn("flex justify-between gap-6", HOVER)}>{children}</span>
  );
}

// A link that sits inside a non-linked Row, e.g. the employer on a work entry.
export function RowLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
    </a>
  );
}
