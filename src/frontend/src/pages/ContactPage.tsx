import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!validateEmail(form.email))
      newErrors.email = "Please enter a valid email.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-border py-24 px-6 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-4 font-medium">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-none tracking-tight">
            Say hello.
          </h1>
        </motion.div>
      </section>

      {/* Form section */}
      <section className="max-w-2xl mx-auto px-6 py-20">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              data-ocid="contact.success.success_state"
              className="text-center py-16"
            >
              <CheckCircle2
                size={40}
                className="mx-auto mb-6 text-foreground"
                strokeWidth={1.5}
              />
              <h2 className="font-display text-3xl font-bold mb-4">
                Message received.
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
                Thank you for reaching out. We read every message and will be in
                touch within 2 business days.
              </p>
              <button
                type="button"
                className="mt-8 text-[11px] tracking-widest uppercase underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-7"
            >
              <div>
                <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-8 font-medium">
                  We'd love to hear from you — whether it's a question about
                  sizing, an order inquiry, or simply a note.
                </p>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-name"
                  className="text-[11px] tracking-widest uppercase text-muted-foreground"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  data-ocid="contact.name.input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="h-12 border-border focus:border-foreground focus:ring-0 rounded-none bg-transparent"
                />
                {errors.name && (
                  <p
                    data-ocid="contact.name.error_state"
                    className="text-xs text-destructive"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-email"
                  className="text-[11px] tracking-widest uppercase text-muted-foreground"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  data-ocid="contact.email.input"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="your@email.com"
                  autoComplete="email"
                  className="h-12 border-border focus:border-foreground focus:ring-0 rounded-none bg-transparent"
                />
                {errors.email && (
                  <p
                    data-ocid="contact.email.error_state"
                    className="text-xs text-destructive"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-message"
                  className="text-[11px] tracking-widest uppercase text-muted-foreground"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.message.textarea"
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="What would you like to say?"
                  rows={6}
                  className="border-border focus:border-foreground focus:ring-0 rounded-none bg-transparent resize-none"
                />
                {errors.message && (
                  <p
                    data-ocid="contact.message.error_state"
                    className="text-xs text-destructive"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full text-[11px] tracking-widest uppercase h-14 gap-2"
                data-ocid="contact.submit.primary_button"
                disabled={submitting}
              >
                {submitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={13} />
                    Send Message
                  </>
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
