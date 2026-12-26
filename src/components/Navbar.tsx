import { FileText, LayoutGrid, Mail, User } from "lucide-react";
import type { PageTab } from "@/data/portfolio";

interface NavbarProps {
  activePage: PageTab;
}

const NAV_ITEMS = [
  { id: "about", label: "About", Icon: User },
  { id: "portfolio", label: "Work", Icon: LayoutGrid },
  { id: "resume", label: "Resume", Icon: FileText },
  { id: "contact", label: "Contact", Icon: Mail },
] satisfies { id: PageTab; label: string; Icon: typeof User }[];

export default function Navbar({ activePage }: NavbarProps) {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <ul>
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="navbar-link"
              aria-current={activePage === id ? "page" : undefined}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
