import { DATA } from "@/data/resume";
import Image from "next/image";
import Markdown from "react-markdown";

export default function Page() {
  return (
    <main className="flex flex-col gap-12">
      <section className="flex flex-wrap items-start gap-7">
        <div className="flex min-w-0 flex-[999_1_380px] flex-col gap-[18px]">
          <Markdown
            components={{
              p: ({ children }) => <p>{children}</p>,
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="border-b transition-colors hover:border-primary hover:text-primary"
                >
                  {children}
                </a>
              ),
            }}
          >
            {DATA.intro.join("\n\n")}
          </Markdown>
        </div>
        <Image
          src={DATA.avatarUrl}
          alt={`Illustrated portrait of ${DATA.name}`}
          width={104}
          height={104}
          className="size-[104px] rounded-sm border object-cover"
          priority
        />
      </section>
    </main>
  );
}
