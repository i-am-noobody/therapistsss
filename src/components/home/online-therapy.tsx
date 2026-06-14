import { CheckCircle } from "lucide-react";

export function OnlineTherapySection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <img
              src="/online-therapy.jpg"
              alt="Online Therapy"
              className="rounded-[2rem]"
            />
          </div>

          <div>
            <span className="font-medium text-primary">
              ONLINE THERAPY
            </span>

            <h2 className="mt-4 text-5xl font-bold">
              Therapy Wherever You Are
            </h2>

            <p className="mt-6 text-lg text-muted-foreground">
              Secure video sessions allow you to access
              professional support from the comfort and
              privacy of your home.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Secure Video Sessions",
                "Flexible Scheduling",
                "Confidential Environment",
                "Accessible Anywhere",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-primary" />

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}