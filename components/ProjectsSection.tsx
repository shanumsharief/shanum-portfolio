"use client";

import { useEffect, useState } from "react";

type Project = {
  number: string;
  title: string;
  year: string;
  image: string;
  objectPosition: string;

  tagline: string; // one line, shown on card hover
  summary: string; // 1-2 sentences, shown on card back

  about: string; // the problem and the idea
  built: string[]; // what you personally built, 3-4 bullets
  results: string;
  extra?: { label: string; text: string }; // e.g. NEXT or LIMITS
  role?: string; // shown on the postcard only if set

  tech: string[];
  status: string;
  github?: string;
  demoImage?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Non-invasive\nHemoglobin Estimation",
    year: "2026",
    image: "/images/projects/hemoglobin-hardware.png",
    objectPosition: "10% 100%",

    tagline:
      "A low-cost fingertip sensor that aims to estimate hemoglobin from light, without a blood sample.",

    summary:
      "ESP32 + MAX30102 prototype that streams red and infrared PPG signals to Python to predict hemoglobin.",

    about:
      "Hemoglobin tests normally need a blood draw. This project tests whether red and infrared light through a fingertip can estimate it, using hardware that costs under ₹1,000 (~$11).",

    built: [
      "ESP32 + MAX30102 prototype that streams Red/IR PPG to Python",
      "Filtering and FFT analysis to get clean 20 s signals at 50 Hz",
      "AC/DC extraction and the Red/IR R-ratio as the key feature",
    ],

    results:
      "Phase 1 complete: clean 1,024-sample Red/IR signals. Model accuracy not yet evaluated.",

    extra: {
  label: "NEXT",
  text: "Phase 2 (in progress): collecting paired PPG and lab hemoglobin readings from volunteers, then training XGBoost and Random Forest regressors on temporal, spectral and statistical features.",
},

role: "Team leader. I built the Phase 1 prototype end to end: the ESP32 + MAX30102 hardware, streaming to Python, signal filtering and FFT, and feature extraction. I now lead Phase 2 with my teammates, covering data collection and model training.",

    tech: ["ESP32", "MAX30102", "Python", "SciPy", "XGBoost"],

    status: "In progress · Phase 2",
  },

  {
    number: "02",
    title: "Smart Shelf\nInventory",
    year: "2025",
    image: "/images/projects/shelf.png",
    objectPosition: "80% 70%",

    tagline:
      "Detects and counts shelf products, and alerts you when stock runs low.",

    summary:
      "Custom-trained YOLOv8 detector with a Gradio dashboard that counts products live and raises low-stock alerts.",

    about:
      "Checking shelf stock by eye is slow. This system counts products from a camera feed and flags any item that falls below its stock threshold.",

    built: [
      "Collected and labelled 20 shelf images (1,058 boxes, 12 classes) from one store",
      "Trained YOLOv8n at 1024 px for 200 epochs",
      "Gradio dashboard with live camera counting, per-class thresholds, adjustable confidence and alert snapshots",
    ],

    results:
      "26.2% mAP@50 · 53.5% precision · 24.0% recall on a small validation split. Indicative only.",

    extra: {
      label: "LIMITS",
      text: "Trained on one store, so it only recognises its 12 products and does not transfer to other stores. Next step: more varied data across stores and lighting.",
    },

    tech: ["Python", "YOLOv8", "OpenCV", "Gradio"],

    status: "Built · proof of concept",

    github: "https://github.com/shanumsharief/smart-shelf-inventory",

    demoImage:
      "https://raw.githubusercontent.com/shanumsharief/smart-shelf-inventory/main/demo/demo.jpeg",
  },
];

function renderTitle(title: string) {
  return title.split("\n").map((line, i) => (
    <span key={line}>
      {line}
      {i === 0 && <br />}
    </span>
  ));
}

export default function ProjectsSection() {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const toggleFlip = (index: number) => {
    setFlipped((current) => (current === index ? null : index));
  };

  const closeProject = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <>
      <section id="projects" className="projects-section">
        <div className="projects-inner">
          {/* HEADER */}
          <div className="projects-header">
            <div className="projects-number">03</div>

            <div className="projects-heading">
              <p className="projects-kicker">SELECTED WORK</p>
              <h2>
                Things I&apos;ve
                <br />
                been building.
              </h2>
            </div>

            <p className="projects-intro">
              Projects across machine learning, computer vision and
              signal processing, from hardware to deployment.
            </p>
          </div>

          {/* POLAROIDS */}
          <div className="projects-grid">
            {projects.map((project, index) => {
              const plainTitle = project.title.replace("\n", " ");

              return (
                <article
                  key={project.number}
                  className={`project-polaroid ${
                    flipped === index ? "is-flipped" : ""
                  }`}
                >
                  <div className="project-card-inner">
                    {/* FRONT */}
                    <div className="project-card-face project-card-front">
                      <div className="project-image-wrap">
                        <img
                          src={project.image}
                          alt={plainTitle}
                          style={{
                            objectPosition: project.objectPosition,
                          }}
                        />
                        <span className="project-photo-number">
                          {project.number}
                        </span>
                      </div>

                      <div className="project-card-content">
                        <div className="project-title-block">
                          <h3>{renderTitle(project.title)}</h3>
                          <p className="project-year">
                            {project.year} · {project.status}
                          </p>
                        </div>

                        <span className="project-arrow">↗</span>
                      </div>

                      <div className="project-hover-info">
                        <p>{project.tagline}</p>

                        <div className="project-tech">
                          {project.tech.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* BACK */}
                    <div className="project-card-face project-card-back">
                      <div className="project-back-top">
                        <span>{project.number}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3>{renderTitle(project.title)}</h3>

                      <p className="project-description">
                        {project.summary}
                      </p>

                      <div className="project-tech project-tech-back">
                        {project.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <div className="project-back-actions">
                        <button
                          type="button"
                          className="project-back-button"
                          onClick={() => toggleFlip(index)}
                        >
                          ↶ back
                        </button>

                        <button
                          type="button"
                          className="project-link"
                          onClick={() => setSelectedProject(project)}
                        >
                          VIEW PROJECT ↗
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="project-flip-button"
                    onClick={() => toggleFlip(index)}
                    aria-label={`Flip ${plainTitle} card`}
                  >
                    flip ↗
                  </button>
                </article>
              );
            })}
          </div>

          <p className="projects-note">
            hover to inspect · flip to explore
          </p>
        </div>
      </section>

      {/* POSTCARD */}
      {selectedProject && (
        <div
          className="project-postcard-overlay"
          onClick={closeProject}
        >
          <div
            className="project-postcard"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title.replace("\n", " ")}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="project-postcard-close"
              onClick={closeProject}
              aria-label="Close project details"
            >
              ×
            </button>

            <div className="postcard-stamp">
              {selectedProject.number}
            </div>

            <p className="postcard-kicker">
              PROJECT / {selectedProject.year}
            </p>

            <h3>{renderTitle(selectedProject.title)}</h3>

            <div className="postcard-divider" />

            {/* STATUS */}
            <div className="postcard-section postcard-status">
              <span className="postcard-label">STATUS</span>
              <span>{selectedProject.status}</span>
            </div>

            {/* ABOUT */}
            <div className="postcard-section">
              <span className="postcard-label">ABOUT</span>
              <p>{selectedProject.about}</p>
            </div>

            {/* ROLE (only shown if set) */}
            {selectedProject.role && (
              <div className="postcard-section">
                <span className="postcard-label">MY ROLE</span>
                <p>{selectedProject.role}</p>
              </div>
            )}

            {/* WHAT I BUILT */}
            <div className="postcard-section">
              <span className="postcard-label">WHAT I BUILT</span>
              <ul className="postcard-list">
                {selectedProject.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* DEMO */}
            {selectedProject.demoImage && (
              <div className="postcard-section">
                <span className="postcard-label">DEMO</span>
                <img
                  src={selectedProject.demoImage}
                  alt={`${selectedProject.title.replace(
                    "\n",
                    " "
                  )} demo`}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    marginTop: "14px",
                    objectFit: "contain",
                  }}
                />
              </div>
            )}

            {/* RESULTS */}
            <div className="postcard-section">
              <span className="postcard-label">RESULTS</span>
              <p>{selectedProject.results}</p>
            </div>

            {/* NEXT / LIMITS */}
            {selectedProject.extra && (
              <div className="postcard-section">
                <span className="postcard-label">
                  {selectedProject.extra.label}
                </span>
                <p>{selectedProject.extra.text}</p>
              </div>
            )}

            {/* STACK */}
            <div className="postcard-section">
              <span className="postcard-label">STACK</span>
              <div className="postcard-tech">
                {selectedProject.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            {/* LINKS */}
            {selectedProject.github && (
              <div className="postcard-section">
                <span className="postcard-label">LINKS</span>
                <div
                  className="project-link-group"
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: "32px",
                  }}
                >
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    GITHUB ↗
                  </a>
                </div>
              </div>
            )}

            <div className="postcard-footer">
              <span>KS. / SELECTED WORK</span>
              <button type="button" onClick={closeProject}>
                CLOSE ↗
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}