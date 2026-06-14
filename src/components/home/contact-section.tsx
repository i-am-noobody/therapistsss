import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="rounded-[2rem] bg-card p-12 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <span className="font-medium text-primary">
                CONTACT
              </span>

              <h2 className="mt-4 text-5xl font-bold">
                Get In Touch
              </h2>

              <p className="mt-6 text-muted-foreground">
                If you have questions or would like to
                schedule a consultation, feel free to
                reach out.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="text-primary" />
                <span>+977-XXXXXXXXXX</span>
              </div>

              <div className="flex gap-4">
                <Mail className="text-primary" />
                <span>hello@therapy.com</span>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-primary" />
                <span>Kathmandu, Nepal</span>
              </div>

              <div className="flex gap-4">
                <Clock className="text-primary" />
                <span>
                  Mon - Fri | 9:00 AM - 6:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}