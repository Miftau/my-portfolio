"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { PROFILE, SERVICES } from "@/data/portfolio";

interface ContactSectionProps {
  active: boolean;
}

export default function ContactSection({ active }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  // The browser validates the required fields before this runs.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const subject = encodeURIComponent(
      `Project enquiry from ${field("fullname")}`
    );
    const body = encodeURIComponent(
      `Name: ${field("fullname")}\nEmail: ${field("email")}\nLooking for: ${field("service")}\n\n${field("message")}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <article hidden={!active}>
      <header className="page-header">
        <h2>Tell me what you&apos;re working on</h2>
        <p>
          You don&apos;t need a finished brief. A few lines about the problem,
          who it&apos;s for and when you need it are plenty to begin with.
        </p>
      </header>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
        onChange={() => setSubmitted(false)}
      >
        <label>
          Your name
          <input type="text" name="fullname" autoComplete="name" required />
        </label>

        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>

        <label className="field-wide">
          What do you need?
          <select name="service" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            {SERVICES.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>

        <label className="field-wide">
          About your project
          <textarea
            name="message"
            rows={6}
            required
            placeholder="What are you trying to build or fix?"
          />
        </label>

        <div className="field-wide form-footer">
          <button className="button button-primary" type="submit">
            <Send size={17} aria-hidden="true" />
            Write the email
          </button>
          <p className="muted" role="status">
            {submitted
              ? "Your email app should now be open with the message ready. Press send there to finish."
              : "This opens your email app with the message ready to send."}
          </p>
        </div>
      </form>

      <section>
        <h3>Prefer to reach out directly?</h3>
        <p className="prose">
          Email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> or call{" "}
          <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>. I&apos;m based
          in Ibadan and work with clients remotely.
        </p>
        <iframe
          className="map"
          title="Map of Ibadan, Oyo State, Nigeria"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7913.398455935627!2d3.868775235848148!3d7.387562384313787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398d0ffa026e23%3A0x766da2e50ee6265c!2sDugbe%20Railway%20Station%20Ibadan!5e0!3m2!1sen!2sng!4v1748042348277!5m2!1sen!2sng"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </article>
  );
}
