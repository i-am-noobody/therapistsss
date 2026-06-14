import {
  ShieldCheck,
  GraduationCap,
  Video,
  Clock,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Confidential & Secure",
    description:
      "Your privacy and wellbeing are always protected.",
  },
  {
    icon: GraduationCap,
    title: "Licensed Professional",
    description:
      "Qualified and experienced therapeutic support.",
  },
  {
    icon: Video,
    title: "Online & In-Person",
    description:
      "Flexible sessions that fit your lifestyle.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Convenient appointment times available.",
  },
];

export function TrustBar() {
  return (
    <section className="border-y bg-card py-12 lg:py-16">
      <div className="container mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4"
              >
                <div className="rounded-2xl bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}