import Link from "next/link";
import Logo from "./Logo";
import { company, footerNav } from "@/data/company";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>{company.shortDescription}</p>
            <a className="mail" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>

          {footerNav.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>AI · Web · Apps · UI/UX · Automation</p>
          <p>{company.domain}</p>
        </div>
      </div>
    </footer>
  );
}
