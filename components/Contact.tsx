"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import emailjs from "@emailjs/browser";
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

type ContactField = "name" | "email" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

function validateField(field: ContactField, value: string): string {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "This field is required.";
  }

  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
    return "Enter a valid email address.";
  }

  return "";
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<"success" | "error" | null>(null);
  const [statusMessage, setStatusMessage] = React.useState("");
  const [errors, setErrors] = React.useState<ContactErrors>({});
  const [hasSubmitted, setHasSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  React.useEffect(() => {
    if (status !== "success") return;

    const timeoutId = window.setTimeout(() => {
      setStatus(null);
      setStatusMessage("");
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const field = id as ContactField;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (hasSubmitted) {
      const error = validateField(field, value);
      setErrors((previous) => ({ ...previous, [field]: error }));
    }
    if (status) {
      setStatus(null);
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    setStatus(null);
    setStatusMessage("");
    const nextErrors: ContactErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!serviceId || !templateId || !publicKey || serviceId === "your_service_id") {
      console.error("EmailJS credentials are not set in .env.local");
      setIsSubmitting(false);
      setStatus("error");
      setStatusMessage("The message service is unavailable. Please email me directly.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          reply_to: formData.email.trim(),
          message: formData.message.trim(),
        },
        publicKey
      );

      setIsSubmitting(false);
      setStatus("success");
      setStatusMessage("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setIsSubmitting(false);
      setStatus("error");
      setStatusMessage("Your message couldn't be sent. Please try again or email me directly.");
    }
  };

  const contactInfo = [
    {
      icon: <Mail size={22} />,
      label: "Email",
      value: "lathamadakkannu@gmail.com",
      color: "bg-blue-500/10 text-blue-500 dark:text-blue-400",
      borderColor: "border-blue-500/20 dark:border-blue-500/30",
    },
    {
      icon: <Phone size={22} />,
      label: "Phone",
      value: "+91 91507 57443",
      color: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400",
      borderColor: "border-emerald-500/20 dark:border-emerald-500/30",
    },
    {
      icon: <MapPin size={22} />,
      label: "Location",
      value: "Tenkasi, Tamil Nadu",
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      borderColor: "border-amber-500/20 dark:border-amber-500/30",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's transform your ideas into exceptional digital reality."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Contact Info Details */}
          <div className="flex lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-full w-full overflow-hidden rounded-3xl border border-border/80 bg-white/80 p-6 shadow-xl shadow-slate-950/5 dark:bg-white/[0.03] sm:p-8"
            >
              <h3 className="text-2xl font-black mb-6 leading-tight text-gray-900 dark:text-white">
                Let&apos;s build <span className="text-primary italic">something extraordinary.</span>
              </h3>
              <p className="mb-8 text-base font-medium leading-relaxed text-gray-600 dark:text-muted-foreground/80">
                I&apos;m open to collaborations and new opportunities. Reach out and let&apos;s start a conversation.
              </p>

              <a
                href="https://www.linkedin.com/in/latha-m-95a954301"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-8 inline-flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary/10"
              >
                <FaLinkedin size={18} aria-hidden="true" />
                Connect with me on LinkedIn
              </a>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="group/item flex items-center gap-4"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${info.color} ${info.borderColor}`}>
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase  text-gray-500 dark:text-muted-foreground mb-1">{info.label}</h4>
                      <p className="text-sm font-black break-all text-gray-700 dark:text-white/80 group-hover/item:text-primary transition-colors">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            </motion.div>
          </div>

          {/* Right Side: Cinematic Glass Portal Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full overflow-hidden rounded-3xl border border-border/80 bg-white/90 p-6 shadow-xl shadow-slate-950/5 dark:bg-white/[0.04] sm:p-8 lg:col-span-7 lg:p-10"
          >
            {/* Form Glow Effect */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

            <form noValidate onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 dark:text-muted-foreground ml-3">Full Name</label>
                  <div className="relative group/input mt-1">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      maxLength={50}
                      autoComplete="name"
                      autoCapitalize="words"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`w-full rounded-[18px] border bg-white p-3 font-bold text-gray-900 transition-all duration-300 placeholder:text-gray-400 focus:outline-none focus:ring-0 dark:bg-white/5 dark:text-white dark:placeholder:text-muted-foreground/20 ${
                        errors.name
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-300 focus:border-primary dark:border-white/10"
                      }`}
                    />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-focus-within/input:w-1/2 transition-all duration-700 rounded-full" />
                  </div>
                  {errors.name && <p id="name-error" className="ml-3 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 dark:text-muted-foreground ml-3">Email Address</label>
                  <div className="relative group/input mt-1">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      maxLength={100}
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={`w-full rounded-[18px] border bg-white p-3 font-bold text-gray-900 transition-all duration-300 placeholder:text-gray-400 focus:outline-none focus:ring-0 dark:bg-white/5 dark:text-white dark:placeholder:text-muted-foreground/20 ${
                        errors.email
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-300 focus:border-primary dark:border-white/10"
                      }`}
                    />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-focus-within/input:w-1/2 transition-all duration-700 rounded-full" />
                  </div>
                  {errors.email && <p id="email-error" className="ml-3 text-sm text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 dark:text-muted-foreground ml-3">Your Message</label>
                <div className="relative group/input mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    maxLength={800}
                    placeholder="Describe your vision..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`w-full resize-none rounded-[18px] border bg-white p-3 font-bold text-gray-900 transition-all duration-300 placeholder:text-gray-400 focus:outline-none focus:ring-0 dark:bg-white/5 dark:text-white dark:placeholder:text-muted-foreground/20 ${
                      errors.message
                        ? "border-red-500 focus:border-red-500"
                        : "border-gray-300 focus:border-primary dark:border-white/10"
                    }`}
                  />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-focus-within/input:w-1/2 transition-all duration-700 rounded-full" />
                </div>
                {errors.message && <p id="message-error" className="ml-3 text-sm text-red-500">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                whileTap={{ scale: 0.99 }}
                className="group/btn relative flex min-h-14 w-full touch-manipulation cursor-pointer items-center justify-center gap-4 overflow-hidden rounded-2xl bg-primary px-6 py-4 text-base font-bold text-white transition-colors duration-200 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70 sm:text-lg"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                  {!isSubmitting && <Send size={22} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />}
                </span>
              </motion.button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm font-bold text-emerald-600 dark:text-emerald-400"
                  >
                    <CheckCircle2 size={18} />
                    <span>{statusMessage}</span>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    role="alert"
                    className="flex items-center gap-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm font-bold text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle size={18} />
                    <span>{statusMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}