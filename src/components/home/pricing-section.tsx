import { Button } from "../ui/Button";

const pricing = [
  {
    title: "Individual Therapy",
    duration: "60 Minutes",
    price: "$120",
  },
  {
    title: "Couples Counseling",
    duration: "90 Minutes",
    price: "$180",
    featured: true,
  },
  {
    title: "Online Session",
    duration: "60 Minutes",
    price: "$110",
  },
];

export function PricingSection() {
  return (
    <section className="bg-secondary/20 py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="font-medium text-primary">
            PRICING
          </span>

          <h2 className="mt-4 text-5xl font-bold">
            Session Fees
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pricing.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-[2rem] border bg-white p-10 ${
                plan.featured
                  ? "border-primary shadow-xl"
                  : ""
              }`}
            >
              <h3 className="text-2xl font-semibold">
                {plan.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {plan.duration}
              </p>

              <p className="mt-8 text-5xl font-bold">
                {plan.price}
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