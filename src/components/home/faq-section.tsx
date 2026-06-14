const faqs = [
  {
    question: "How long is a therapy session?",
    answer:
      "Most sessions last between 50 and 60 minutes.",
  },
  {
    question: "Do you offer online therapy?",
    answer:
      "Yes, secure online sessions are available.",
  },
  {
    question: "How often should I attend therapy?",
    answer:
      "Frequency depends on your goals and individual needs.",
  },
];

export function FAQSection() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container mx-auto max-w-4xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border p-6"
            >
              <h3 className="font-semibold">
                {faq.question}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}