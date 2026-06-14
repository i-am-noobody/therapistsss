const steps = [
  {
    number: "01",
    title: "Book a Session",
    description:
      "Choose a convenient time through our online booking system.",
  },
  {
    number: "02",
    title: "Initial Consultation",
    description:
      "Discuss your goals, concerns and expectations.",
  },
  {
    number: "03",
    title: "Personalized Support",
    description:
      "Work together using evidence-based therapeutic approaches.",
  },
  {
    number: "04",
    title: "Growth & Progress",
    description:
      "Develop skills and confidence for lasting positive change.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold">
          How Therapy Works
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border p-8"
            >
              <span className="text-5xl font-bold text-primary/30">
                {step.number}
              </span>

              <h3 className="mt-4 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}