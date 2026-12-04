import { Row, RowLink, RowTop } from "@/components/row";
import { DATA } from "@/data/resume";

export const metadata = {
  title: "Resume",
  description: "Where Carson has worked and studied.",
};

export default function ResumePage() {
  return (
    <main className="flex flex-col gap-10">
      <section className="flex flex-col gap-2">
        <h1 className="font-medium">resume</h1>
        <p className="text-muted-foreground">Stalk me here.</p>
      </section>

      <section className="flex flex-col gap-1.5">
        <h2 className="mb-2 text-sm text-muted-foreground">education</h2>
        {DATA.education.map((school) => (
          <Row key={school.school}>
            <RowTop>
              <span className="font-medium">
                <RowLink href={school.href}>{school.school}</RowLink>{" "}
                <span className="text-muted-foreground">
                  · {school.degree}
                  {school.gpa ? ` · GPA ${school.gpa}` : ""}
                </span>
              </span>
              <span className="whitespace-nowrap text-sm text-muted-foreground">
                {school.dates}
              </span>
            </RowTop>
            {school.short ? (
              <span className="block text-muted-foreground">{school.short}</span>
            ) : null}
          </Row>
        ))}
      </section>

      <section className="flex flex-col gap-1.5">
        <h2 className="mb-2 text-sm text-muted-foreground">work</h2>
        {DATA.work.map((job) => (
          <Row key={`${job.company}-${job.title}`}>
            <RowTop>
              <span className="font-medium">
                <RowLink href={job.href}>{job.company}</RowLink>{" "}
                <span className="text-muted-foreground">· {job.title}</span>
              </span>
              <span className="whitespace-nowrap text-sm text-muted-foreground">
                {job.dates}
              </span>
            </RowTop>
            {job.short ? (
              <span className="block text-muted-foreground">{job.short}</span>
            ) : null}
          </Row>
        ))}
      </section>
    </main>
  );
}
