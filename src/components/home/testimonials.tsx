const testimonials = [
  {
    name: "Anonymous Client",
    text: "Therapy helped me better understand myself and manage anxiety with confidence.",
  },
  {
    name: "Anonymous Client",
    text: "The sessions provided practical tools that improved my relationships and wellbeing.",
  },
  {
    name: "Anonymous Client",
    text: "I felt heard, supported and empowered throughout my journey.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary/20 py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold">
          Client Experiences
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white p-8"
            >
              <div className="mb-4 text-primary">
                ★★★★★
              </div>

              <p className="italic text-muted-foreground">
                "{item.text}"
              </p>

              <p className="mt-6 font-semibold">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}