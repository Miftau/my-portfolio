"use client";

import { useState } from "react";
import {
  ChevronDown,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const SOCIAL_ICONS = {
  Facebook,
  Twitter,
  LinkedIn: Linkedin,
};

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className="sidebar">
      <div className="identity">
        <img
          className="avatar"
          src={PROFILE.avatar}
          alt={PROFILE.name}
          width={433}
          height={293}
        />
        <div>
          <h1>{PROFILE.name}</h1>
          <p className="alias">{PROFILE.alias}</p>
          <p className="muted">{PROFILE.role}</p>
        </div>
        <button
          type="button"
          className="contacts-toggle"
          aria-expanded={expanded}
          aria-controls="sidebar-contacts"
          aria-label={expanded ? "Hide contact details" : "Show contact details"}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </div>

      <div
        id="sidebar-contacts"
        className={`sidebar-more${expanded ? " expanded" : ""}`}
      >
        <a href="#contact" className="button button-primary">
          Start a project
        </a>

        <ul className="contacts">
          <li>
            <Mail size={18} aria-hidden="true" />
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </li>
          <li>
            <Phone size={18} aria-hidden="true" />
            <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
          </li>
          <li>
            <MapPin size={18} aria-hidden="true" />
            <address>{PROFILE.location}</address>
          </li>
        </ul>

        <ul className="socials">
          <li>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} aria-hidden="true" />
            </a>
          </li>
          {PROFILE.socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.name];
            return (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
