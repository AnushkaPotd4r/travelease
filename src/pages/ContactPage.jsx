import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import {
  STORAGE_KEYS,
  isValidEmail,
  readStorage,
  writeStorage,
} from "../utils/storage";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    if (!value.trim()) {
      return `${name.charAt(0).toUpperCase() + name.slice(1)} is required.`;
    }
    if (name === "email" && !isValidEmail(value)) {
      return "Please enter a valid email address.";
    }
    if (name === "message" && value.trim().length < 10) {
      return "Please enter at least 10 characters in your message.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (name) => {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, form[name]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      subject: validateField("subject", form.subject),
      message: validateField("message", form.message),
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    const existing = readStorage(STORAGE_KEYS.INQUIRIES, []);
    writeStorage(STORAGE_KEYS.INQUIRIES, [
      { ...form, id: `INQ-${Date.now()}`, createdAt: new Date().toISOString() },
      ...existing,
    ]);

    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
          Get In Touch
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold text-navy-900 sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Have questions about a package, group discount, or custom itinerary? Send us a message and our travel desk will respond promptly.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Contact Details */}
        <aside className="space-y-5 rounded-2xl bg-navy-900 p-7 text-white shadow-md">
          <h2 className="text-xl font-bold">TravelEase Support Desk</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Reach our holiday specialists by phone, email, or visit our Pune office during business hours.
          </p>

          <ul className="space-y-5 pt-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Phone Support</p>
                <a href="tel:+919820451234" className="text-sky-300 hover:underline">
                  +91 98204 51234
                </a>
                <p className="text-xs text-slate-400">Toll-free demo helpline</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Email Address</p>
                <a
                  href="mailto:support@travelease-demo.in"
                  className="text-sky-300 hover:underline"
                >
                  support@travelease-demo.in
                </a>
                <p className="text-xs text-slate-400">Replies within 24 hours</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Head Office</p>
                <p className="text-slate-300">
                  402 Horizon Plaza, FC Road, Shivajinagar, Pune, Maharashtra 411004
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Working Hours</p>
                <p className="text-slate-300">Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
              </div>
            </li>
          </ul>
        </aside>

        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          {submitted && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <div>
                <p className="font-bold">Message sent successfully!</p>
                <p className="mt-0.5">
                  Thank you for contacting TravelEase. Our team has recorded your inquiry.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-semibold text-navy-900"
                >
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onBlur={() => handleBlur("name")}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-semibold text-navy-900"
                >
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Subject <span className="text-red-600">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                onBlur={() => handleBlur("subject")}
                placeholder="e.g. Custom Kashmir family itinerary"
                aria-invalid={Boolean(errors.subject)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                onBlur={() => handleBlur("message")}
                placeholder="Tell us your preferred dates, destination, and group size..."
                aria-invalid={Boolean(errors.message)}
                className="field-input w-full rounded-xl border border-slate-300 p-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3 text-base font-bold text-white shadow-sm transition hover:bg-orange-600"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
