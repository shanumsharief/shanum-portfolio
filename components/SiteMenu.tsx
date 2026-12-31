"use client";

import { useEffect, useState } from "react";
import "./menu.css";

const items = ["about", "skills", "projects", "contact"];

export default function SiteMenu() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Appears as the name reveals
    const onScroll = () => {
      const home = document.getElementById("home");
      if (!home) return;
      setVisible(
        window.scrollY > (home.offsetHeight - window.innerHeight) * 0.7
      );
    };
    const onPlanet = (e: Event) => setActive((e as CustomEvent).detail);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("planet", onPlanet);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("planet", onPlanet);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("goto-planet", { detail: id }));
  };

  const refresh = () => {
    setOpen(false);
    window.scrollTo(0, 0);
    window.location.reload();
  };

  return (
    <header className={`site-menu ${visible ? "show" : ""}`}>
      <button type="button" className="site-menu-name" onClick={refresh}>
        Khadeeja Shanum
      </button>
      <button className="site-menu-toggle" onClick={() => setOpen(!open)}>
        {open ? "CLOSE" : "MENU"}
      </button>
      <nav className={open ? "open" : ""}>
        {items.map((id) => (
          <button
            key={id}
            className={active === id ? "active" : ""}
            onClick={() => go(id)}
          >
            {id.toUpperCase()}
          </button>
        ))}
      </nav>
    </header>
  );
}