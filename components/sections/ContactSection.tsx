"use client";

import { type ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { contactFormSchema, type ContactFormValues } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TextReveal } from "@/components/ui/TextReveal";

interface ContactCardItem {
  id: "email" | "phone" | "linkedin" | "github" | "location";
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copyField?: "email" | "phone";
  renderIcon: () => ReactNode;
}

const contactCardItems: ContactCardItem[] = [
  {
    id: "email",
    label: "Email",
    value: profileData.email,
    href: `mailto:${profileData.email}`,
    copyField: "email",
    renderIcon: () => <Mail className="h-4 w-4" aria-hidden="true" />,
  },
  {
    id: "phone",
    label: "Phone",
    value: profileData.phone,
    href: `tel:${profileData.phone.replace(/\s+/g, "")}`,
    copyField: "phone",
    renderIcon: () => <Phone className="h-4 w-4" aria-hidden="true" />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: profileData.linkedinUrl
      .replace(/^https?:\/\/(www\.)?/, "")
      .replace(/\/$/, ""),
    href: profileData.linkedinUrl,
    external: true,
    renderIcon: () => <LinkedInIcon className="h-4 w-4" />,
  },
  {
    id: "github",
    label: "GitHub",
    value: profileData.githubUrl.replace(/^https?:\/\//, ""),
    href: profileData.githubUrl,
    external: true,
    renderIcon: () => <GitHubIcon className="h-4 w-4" />,
  },
  {
    id: "location",
    label: "Location",
    value: profileData.location,
    renderIcon: () => <MapPin className="h-4 w-4" aria-hidden="true" />,
  },
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [serverStatus, setServerStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const handleCopy = async (
    value: string,
    field: "email" | "phone"
  ): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const onSubmit = async (values: ContactFormValues): Promise<void> => {
    setServerStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setServerStatus({
          type: "error",
          message:
            payload.error ||
            "Unable to send message right now. Please try WhatsApp or email directly.",
        });
        return;
      }

      setServerStatus({
        type: "success",
        message:
          payload.message ||
          "Thanks for reaching out! Your message has been delivered.",
      });
      reset();
    } catch {
      setServerStatus({
        type: "error",
        message:
          "Network error while sending your message. Please email salihesham04@gmail.com directly.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            06 — Contact
          </p>
          <TextReveal
            text="Let’s build your next product together."
            className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Available immediately for full-time engineering roles, freelance
            builds, and AI/Web3 collaborations in Bahrain or remotely.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative space-y-3.5 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-75"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(139,92,246,0.18) 0%, rgba(99,102,241,0.08) 48%, transparent 72%)",
              }}
            />

            {contactCardItems.map((item) => (
              <SpotlightCard
                key={item.id}
                className="group/card rounded-2xl p-4 sm:px-5 sm:py-4"
                enableTilt={false}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/12 text-violet-400 transition-colors duration-300 group-hover/card:border-violet-400/55 group-hover/card:bg-violet-500/20 group-hover/card:text-cyan-300">
                    <span className="inline-flex transition-transform duration-500 ease-out motion-safe:group-hover/card:rotate-[360deg]">
                      {item.renderIcon()}
                    </span>
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                      {item.label}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          className="truncate text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-cyan-400"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                          {item.value}
                        </p>
                      )}

                      {item.copyField ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(item.value, item.copyField!)
                          }
                          aria-label={`Copy ${item.label.toLowerCase()}`}
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--muted)] transition hover:bg-violet-500/15 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          {copiedField === item.copyField ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}

            <MagneticButton className="w-full pt-1" cursorText="Chat">
              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-6 py-3.5 text-sm font-semibold text-emerald-400 shadow-[0_14px_34px_-12px_rgba(16,185,129,0.4)] transition hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </MagneticButton>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="p-7 sm:p-9" enableTilt={false}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...register("website")}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className={cn(
                        "w-full rounded-2xl border bg-[var(--background)]/75 px-4 py-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/55 transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                        errors.name
                          ? "border-rose-500/60"
                          : "border-[var(--border)]"
                      )}
                      {...register("name")}
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={cn(
                        "w-full rounded-2xl border bg-[var(--background)]/75 px-4 py-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/55 transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                        errors.email
                          ? "border-rose-500/60"
                          : "border-[var(--border)]"
                      )}
                      {...register("email")}
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Full-Stack Role / Project Inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={cn(
                      "w-full rounded-2xl border bg-[var(--background)]/75 px-4 py-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/55 transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                      errors.subject
                        ? "border-rose-500/60"
                        : "border-[var(--border)]"
                    )}
                    {...register("subject")}
                  />
                  {errors.subject ? (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Share a bit about the role, project scope, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className={cn(
                      "w-full resize-none rounded-2xl border bg-[var(--background)]/75 px-4 py-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/55 transition focus:border-indigo-400/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                      errors.message
                        ? "border-rose-500/60"
                        : "border-[var(--border)]"
                    )}
                    {...register("message")}
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                {serverStatus.type !== "idle" ? (
                  <div
                    role="status"
                    className={cn(
                      "flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed",
                      serverStatus.type === "success"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                    )}
                  >
                    {serverStatus.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{serverStatus.message}</span>
                  </div>
                ) : null}

                <MagneticButton className="w-full sm:w-auto" cursorText="Send">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-10px_rgba(99,102,241,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </MagneticButton>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
