import {
  Users,
  Award,
  Calendar,
  Star,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Clients Supported",
  },
  {
    icon: Calendar,
    value: "10+",
    label: "Years Experience",
  },
  {
    icon: Award,
    value: "20+",
    label: "Professional Trainings",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Client Satisfaction",
  },
];

export function StatsSection() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container mx-auto px-6">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-3xl border bg-card p-8 text-center"
              >
                <Icon className="mx-auto mb-4 h-8 w-8 text-primary" />

                <h3 className="text-4xl font-bold">
                  {stat.value}
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}