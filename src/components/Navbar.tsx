import { useRef, useState } from "react";
const links = [{ label: "Work", href: "#work" }, { label: "Expertise", href: "#services" }, { label: "About", href: "#about" }, { label: "Contact", href: "#contact" }];
export default function Navbar() {
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    return <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
    } }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <nav className="site-nav" aria-label="Main navigation">
      <a className="wordmark" href="#top" aria-label="Uddeshya Sharma home">uddeshya<span>.</span></a>
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <div id="navigation-links" className={`navigation-links ${open ? "is-open" : ""}`}>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}
      </div>
    </nav>
  </header>;
}
