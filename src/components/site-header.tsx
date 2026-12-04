import Link from "next/link";

const NAV = [
  { href: "/resume", label: "resume" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
];

export function SiteHeader() {
  return (
    <header className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
      <Link href="/" className="font-medium">
        carsonlin.dev
      </Link>
      <nav className="flex gap-5 text-muted-foreground">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
