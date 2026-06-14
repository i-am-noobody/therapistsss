"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/Button";
import { Award, ShieldCheck, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-12 lg:py-12">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 to-background" />

      <div className="container relative mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* LEFT CONTENT */}
          <div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Licensed Therapist • Online & In-Person Sessions
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight lg:text-6xl">
              Helping You Find
              <span className="block text-primary">
                Balance, Clarity &
              </span>
              Emotional Wellbeing
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Compassionate therapy for anxiety, stress,
              relationships, personal growth and life
              transitions. A safe and confidential space
              where healing begins.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full px-8"
              >
                <Link href="/booking">
                  Book Appointment
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                asChild
                className="rounded-full px-8"
              >
                <Link href="/about">
                  Meet Your Therapist
                </Link>
              </Button>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Users className="mb-3 h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">
                  500+
                </h3>
                <p className="text-sm text-muted-foreground">
                  Clients Helped
                </p>
              </div>

              <div>
                <Award className="mb-3 h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">
                  10+
                </h3>
                <p className="text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>

              <div>
                <ShieldCheck className="mb-3 h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">
                  100%
                </h3>
                <p className="text-sm text-muted-foreground">
                  Confidential
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            {/* Decoration */}
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[2rem] bg-primary/10" />

            <Image
              src="/therapist.jpg"
              alt="Therapist"
              width={300}
                height={650}
              priority
              className="
                relative
                h-[650px]
                w-full
                rounded-[2rem]
                object-cover
                shadow-2xl
              "
            />

            {/* Floating Card */}
            <div
              className="
                absolute
                bottom-8
                left-8
                rounded-3xl
                bg-white
                p-6
                shadow-xl
              "
            >
              <p className="font-semibold">
                Currently Accepting
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                New Clients
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}