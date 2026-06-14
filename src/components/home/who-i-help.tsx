import {
  Brain,
  Heart,
  Users,
  Sparkles,
  Shield,
  Leaf,
} from "lucide-react";

const concerns = [
  {
    icon: Brain,
    title: "Anxiety & Overthinking",
    description:
      "Manage racing thoughts, excessive worry, and regain emotional balance.",
  },
  {
    icon: Heart,
    title: "Depression",
    description:
      "Navigate difficult emotions and rediscover purpose and motivation.",
  },
  {
    icon: Users,
    title: "Relationship Challenges",
    description:
      "Improve communication, connection and understanding.",
  },
  {
    icon: Sparkles,
    title: "Life Transitions",
    description:
      "Support during career changes, parenthood, grief and major life events.",
  },
  {
    icon: Shield,
    title: "Stress & Burnout",
    description:
      "Learn healthy coping strategies and prevent emotional exhaustion.",
  },
  {
    icon: Leaf,
    title: "Self-Esteem & Growth",
    description:
      "Build confidence, resilience and a healthier relationship with yourself.",
  },
];

export function WhoIHelpSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="font-medium text-primary">
            WHO I HELP
          </span>

          <h2 className="mt-4 text-5xl font-bold">
            Support For Life's Challenges
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Therapy tailored to your unique experiences,
            challenges and goals.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {concerns.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[2rem] border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Icon className="mb-6 h-10 w-10 text-primary" />

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-muted-foreground">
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