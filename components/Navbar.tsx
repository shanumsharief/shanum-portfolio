"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const universe = document.getElementById("universe");

    if (!universe) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else if (entry.boundingClientRect.top > 0) {
          setVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(universe);

    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`site-nav ${visible ? "visible" : ""}`}>
      <a href="#home" className="logo">
        KS<span>✦</span>
      </a>

      <div className="nav-links">
        <a href="#universe">Universe</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}