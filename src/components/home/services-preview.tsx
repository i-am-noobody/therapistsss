import { Button } from "../ui/Button";

const services = [
  {
    title: "Individual Therapy",
    duration: "60 Minutes",
    description:
      "Personalized support focused on emotional wellbeing and growth.",
  },
  {
    title: "Couples Counseling",
    duration: "90 Minutes",
    description:
      "Strengthen communication and deepen connection.",
  },
  {
    title: "Family Therapy",
    duration: "90 Minutes",
    description:
      "Navigate family dynamics and build healthier relationships.",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-secondary/20 py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="font-medium text-primary">
            SERVICES
          </span>

          <h2 className="mt-4 text-5xl font-bold">
            Therapy Services
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[2rem] bg-white p-10 shadow-sm"
            >
              <h3 className="text-2xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-4 text-primary">
                {service.duration}
              </p>

              <p className="mt-6 text-muted-foreground">
                {service.description}
              </p>

              <Button className="mt-8 w-full">
                Book Session
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}