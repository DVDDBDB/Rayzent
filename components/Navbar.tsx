"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Stack", "#stack"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="container nav">
        <a className="brand" href="#top" aria-label="RayzentLabs home">
          <span className="brand-mark">R</span>
          <span>Rayzent<span className="accent">Labs</span></span>
        </a>

        <div className="nav-links desktop-nav">
          {nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a className="button small" href="#contact">Start a project</a>
        </div>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu container">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="button" href="#contact" onClick={() => setOpen(false)}>
            Start a project
          </a>
        </div>
      )}
    </header>
  );
}
