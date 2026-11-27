"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowUpRight, CheckCircle2, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo-data";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid work email"),
  phone: z.string().min(8, "Please enter a valid phone or WhatsApp number"),
  city: z.enum(["Noida", "Delhi", "Gurugram", "Greater Noida", "Pan-India / Global"]),
  service: z.string().min(2, "Please select a division"),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

type ContactFormValues = z.infer<typeof formSchema>;

const CITIES: ContactFormValues["city"][] = [
  "Noida",
  "Delhi",
  "Gurugram",
  "Greater Noida",
  "Pan-India / Global",
];

const SERVICES = [
  "Full-Service Creative, Marketing & Tech Retainer",
  "Social Media & Digital Marketing",
  "Performance Marketing (Meta & Google Ads)",
  "Website & Web Application Development",
  "Ad Films & Video Production",
  "Public Relations (PR)",
  "Branding & Creative Strategy",
  "Podcast Production",
  "Events & Experiential Marketing",
  "Careers / Talent",
];

export function Contact() {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      city: "Noida",
      service: "Full-Service Creative, Marketing & Tech Retainer",
    },
  });

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{ service?: string; message?: string; city?: ContactFormValues["city"] }>;
      if (customEvent.detail?.service) setValue("service", customEvent.detail.service);
      if (customEvent.detail?.message) setValue("message", customEvent.detail.message);
      if (customEvent.detail?.city) setValue("city", customEvent.detail.city);
      setSubmittedData(null);
    };
    window.addEventListener("qynt:prefill-contact", onPrefill);
    return () => window.removeEventListener("qynt:prefill-contact", onPrefill);
  }, [setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    setSubmittedData(data);
    reset();
  };

  return (
    <section id="contact" className="py-24 lg:py-28 bg-[#09090b]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Studio Info & Verified NAP */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
                Start a Project
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight leading-[1.06]">
                Bring your ambition. We&apos;ll build the system.
              </h2>
              <p className="text-base text-zinc-400 mt-5 leading-relaxed">
                Speak directly with our Noida studio desk for commercial shoots, monthly social retainers, Next.js platforms, or Delhi NCR local SEO campaigns.
              </p>

              <div className="mt-8 pt-6 border-t border-white/[0.08] space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#e61e32] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Noida Headquarters</p>
                    <p className="text-sm text-zinc-200 mt-0.5 leading-relaxed">
                      {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
                      {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">
                      5.0★ Google Verified · Open 24 Hours · Plus Code: {SITE_CONFIG.address.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#e61e32] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Direct Studio Line</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-sm font-semibold text-white hover:text-[#e61e32] transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#e61e32] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-zinc-500">New Business Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-sm font-semibold text-white hover:text-[#e61e32] transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#e61e32] font-medium transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#e61e32] font-medium transition-colors"
              >
                <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Validated Lead Capture Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-10">
            {submittedData ? (
              <div className="h-full flex flex-col justify-center py-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                  Brief received, {submittedData.name}.
                </h3>
                <p className="text-sm md:text-base text-zinc-400 mt-3 max-w-lg leading-relaxed">
                  Our {submittedData.city} team has logged your inquiry for{" "}
                  <span className="text-white font-medium">{submittedData.service}</span>. We will reach out at{" "}
                  <span className="text-white font-medium">{submittedData.email}</span> or{" "}
                  <span className="text-white font-medium tabular-nums">{submittedData.phone}</span> within 4 business hours.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="px-5 py-2.5 rounded-lg bg-white text-[#09090b] hover:bg-zinc-200 text-sm font-semibold transition-colors"
                  >
                    Send Another Brief
                  </button>
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Project Inquiry (${submittedData.city}) — ${submittedData.name}`)}&body=${encodeURIComponent(submittedData.message)}`}
                    className="px-5 py-2.5 rounded-lg border border-white/15 hover:border-white/30 text-zinc-200 text-sm font-medium transition-colors"
                  >
                    Also Open in Mail Client
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    Project Inquiry
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Share your city, timeline, and goals. Direct founder review within 4 hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      {...register("name")}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#ff4d5e] mt-1.5">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register("email")}
                      placeholder="aarav@company.com"
                      className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#ff4d5e] mt-1.5">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-300 mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#ff4d5e] mt-1.5">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-city" className="block text-xs font-medium text-zinc-300 mb-2">
                      Target City / Market
                    </label>
                    <select
                      id="contact-city"
                      {...register("city")}
                      className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white outline-none transition-colors"
                    >
                      {CITIES.map((city) => (
                        <option key={city} value={city} className="bg-[#09090b]">
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-medium text-zinc-300 mb-2">
                    Division / Scope
                  </label>
                  <select
                    id="contact-service"
                    {...register("service")}
                    className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white outline-none transition-colors"
                  >
                    {SERVICES.map((service) => (
                      <option key={service} value={service} className="bg-[#09090b]">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    {...register("message")}
                    placeholder="Share your campaign goals, video volume, target NCR regions, or launch deadline..."
                    className="w-full rounded-lg bg-[#09090b] border border-white/12 focus:border-[#e61e32] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#ff4d5e] mt-1.5">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                >
                  <span>{isSubmitting ? "Submitting Brief..." : "Submit Project Brief"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Clean Embedded Google Map */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#121216] overflow-hidden">
          <div className="px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-zinc-300">
              <span className="font-semibold text-white">QYNT Creatives Studio HQ</span>
              <span className="mx-2 text-zinc-600" aria-hidden="true">·</span>
              <span>Sector 77, Noida · Serving Delhi, Gurugram & Greater Noida</span>
            </div>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#e61e32] transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-full h-[380px] md:h-[420px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.72187689325!2d77.35085847549776!3d28.548078275710928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2278a3e975972491%3A0xcb4bb81ff581458a!2sQynt%20Creatives%20%7C%20Digital%20Marketing%20Agency%2C%20Events%20%26%20More!5e0!3m2!1sen!2sin!4v1786719363970!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="QYNT Creatives Noida Headquarters Google Map"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
