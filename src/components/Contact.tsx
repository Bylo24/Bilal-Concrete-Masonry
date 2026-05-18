/**
 * SECTION: Contact — form with project type dropdown + contact details.
 */
import { useState } from "react";
import { Clock, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { site, contact } from "@/config/site";

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const projectType = String(formData.get("projectType") || "");
    const message = String(formData.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Project type: ${projectType}`,
      "",
      "Project details:",
      message || "No additional details provided.",
    ].join("\n");

    if (!site.contact.email) {
      window.location.href = site.contact.phoneHref;
      toast({
        title: "Opening phone",
        description: "Call Bilal Concrete & Masonry to discuss your project.",
      });
      setSubmitting(false);
      return;
    }

    const subject = encodeURIComponent(`Quote request: ${projectType || "Concrete project"}`);
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    toast({
      title: "Opening email",
      description: "Your message has been prepared in your email app.",
    });
    setSubmitting(false);
  };

  return (
    <section id="contact" className="section-spacing bg-secondary scroll-mt-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="text-[10px] sm:text-xs font-semibold uppercase text-muted-foreground mb-3 sm:mb-4 block font-sans">
              {contact.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1] mb-5 sm:mb-6 text-balance">
              {contact.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
              {contact.intro}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone size={18} className="text-primary mt-1 shrink-0" strokeWidth={1.5} />
                <a href={site.contact.phoneHref} className="text-sm text-foreground hover:text-primary transition-colors">
                  {site.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-primary mt-1 shrink-0" strokeWidth={1.5} />
                <a
                  href={site.contact.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {site.contact.address}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={18} className="text-primary mt-1 shrink-0" strokeWidth={1.5} />
                <div className="space-y-1 text-sm text-muted-foreground">
                  {site.contact.hours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 bg-background p-6 sm:p-8 md:p-10 rounded-sm border border-border shadow-[0_18px_45px_-35px_rgba(0,0,0,0.35)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field id="c-name" label="Name" name="name" required />
                <Field id="c-email" label="Email" name="email" type="email" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Field id="c-phone" label="Phone" name="phone" type="tel" required />
                <div>
                  <label htmlFor="c-type" className="block text-xs font-semibold text-foreground mb-2 font-sans uppercase">
                    Project type
                  </label>
                  <select
                    id="c-type"
                    name="projectType"
                    required
                    defaultValue=""
                    className="w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors duration-200"
                  >
                    <option value="" disabled>Select a project type</option>
                    {contact.projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-foreground mb-2 font-sans uppercase">
                  Message
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  className="w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center w-full sm:w-auto gap-3 bg-primary text-primary-foreground px-10 py-4 text-sm font-semibold font-sans uppercase rounded-sm transition-opacity duration-200 hover:opacity-90 disabled:opacity-50 mt-2"
              >
                <Send size={16} strokeWidth={2} />
                {submitting ? "Opening" : site.contact.email ? "Send message" : "Call about project"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  id,
  label,
  name,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) => (
  <div>
    <label htmlFor={id} className="block text-xs font-semibold text-foreground mb-2 font-sans uppercase">
      {label}
    </label>
    <input
      id={id}
      name={name}
      type={type}
      required={required}
      className="w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors duration-200"
    />
  </div>
);

export default Contact;
