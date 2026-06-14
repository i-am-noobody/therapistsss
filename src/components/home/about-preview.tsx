import { Award, HeartHandshake, Users } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Section */}
          <div className="relative">
            {/* Background Decoration */}
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[2rem] bg-secondary/40" />

            <img
              src="/therapist.jpg"
              alt="Therapist"
              className="
                relative
                h-[550px]
                w-full
                rounded-[2rem]
                object-cover
                shadow-2xl
              "
            />

            {/* Floating Card */}
            <div
              className="
                absolute
                bottom-6
                left-6
                rounded-2xl
                bg-white
                p-5
                shadow-xl
              "
            >
              <p className="text-3xl font-bold text-primary">
                3+
              </p>
              <p className="text-sm text-muted-foreground">
                Years of Experience
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="font-semibold uppercase tracking-wider text-primary">
              Meet Your Therapist
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Supporting Your Journey
              <br />
              Toward Healing & Growth
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Life can sometimes feel overwhelming,
              whether you're facing anxiety, stress,
              relationship challenges, grief, or major
              life transitions. My goal is to provide a
              safe, compassionate, and confidential
              space where you can explore your thoughts,
              emotions, and experiences without judgment.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Through evidence-based therapeutic
              approaches and personalized guidance,
              I help individuals, couples, and families
              develop resilience, strengthen emotional
              wellbeing, and build practical tools for
              lasting positive change.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border bg-card p-5">
                <Award className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">
                  Certified
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Licensed Professional
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-5">
                <Users className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">
                  40+
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Clients Supported
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-5">
                <HeartHandshake className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">
                  Personalized
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Therapy Approach
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}