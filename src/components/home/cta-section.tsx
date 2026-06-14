import Link from "next/link";
import { Button } from "../ui/Button";

export function CTASection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="rounded-[2rem] bg-primary p-12 text-center text-white">
          <h2 className="text-4xl font-bold">
            Take the First Step Toward Healing
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Support is available. Book a confidential
            session and begin your journey toward
            greater clarity, resilience and wellbeing.
          </p>

          <Button
            asChild
            size="lg"
            className="mt-8 bg-white text-primary hover:bg-white/90"
          >
            <Link href="/booking">
              Book Your Session
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}