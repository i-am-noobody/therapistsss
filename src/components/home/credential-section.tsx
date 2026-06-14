import {
  Award,
  BookOpen,
  BadgeCheck,
} from "lucide-react";

export function CredentialsSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-medium text-primary">
            PROFESSIONAL BACKGROUND
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Experience You Can Trust
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            A professional, compassionate approach
            grounded in evidence-based therapeutic
            practices and years of clinical experience.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-[2rem] border p-8">
            <Award className="mb-6 h-10 w-10 text-primary" />

            <h3 className="text-xl font-semibold">
              10+ Years Experience
            </h3>

            <p className="mt-4 text-muted-foreground">
              Supporting individuals, couples,
              and families through life's challenges.
            </p>
          </div>

          <div className="rounded-[2rem] border p-8">
            <BookOpen className="mb-6 h-10 w-10 text-primary" />

            <h3 className="text-xl font-semibold">
              Advanced Training
            </h3>

            <p className="mt-4 text-muted-foreground">
              Specialized training in CBT,
              mindfulness and evidence-based therapy.
            </p>
          </div>

          <div className="rounded-[2rem] border p-8">
            <BadgeCheck className="mb-6 h-10 w-10 text-primary" />

            <h3 className="text-xl font-semibold">
              Licensed Professional
            </h3>

            <p className="mt-4 text-muted-foreground">
              Ethical, confidential and client-centered
              therapeutic care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}