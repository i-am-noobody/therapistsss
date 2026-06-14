export function BlogPreview() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold">
          Latest Insights
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((post) => (
            <div
              key={post}
              className="overflow-hidden rounded-3xl border"
            >
              <div className="h-56 bg-secondary" />

              <div className="p-6">
                <h3 className="font-semibold">
                  Understanding Anxiety in Daily Life
                </h3>

                <p className="mt-3 text-muted-foreground">
                  Practical strategies to manage stress
                  and improve wellbeing.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}