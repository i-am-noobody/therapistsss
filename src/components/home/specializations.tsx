import {
  Brain,
  Heart,
  Users,
  Sparkles,
} from "lucide-react";

const items = [
  {
    icon: Brain,
    title: "Anxiety & Stress",
    description:
      "Develop strategies to manage overwhelming thoughts and regain balance.",
  },
  {
    icon: Heart,
    title: "Depression Support",
    description:
      "Navigate difficult emotions with professional guidance and support.",
  },
  {
    icon: Users,
    title: "Couples Counseling",
    description:
      "Improve communication and strengthen relationships.",
  },
  {
    icon: Sparkles,
    title: "Personal Growth",
    description:
      "Build confidence, resilience, and emotional wellbeing.",
  },
];

export function Specializations() {
  return (
    <section className="bg-secondary/20 py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-bold">
          Areas of Practice
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Personalized support tailored to your unique needs and goals.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >
                <Icon className="mb-5 h-10 w-10 text-primary" />

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}