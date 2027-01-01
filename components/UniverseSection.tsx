"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import gsap from "gsap";
import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./universe.css";

gsap.registerPlugin(ScrollTrigger);

type Destination = "about" | "skills" | "projects" | "contact";
type PlanetType = "rocky" | "gas" | "volcanic" | "ice";

type MissionId =
  | "haemoglobin"
  | "smart-shelf"
  | "intrusion-detection"
  | "f1-analysis";

type MissionData = {
  id: MissionId;
  number: string;
  shortLabel: string;
  status: string;
  name: string;
  problem: string;
  built: string;
  result: string;
  tags: string;
  github?: string;
  moonRadius: number;
  orbitFactor: number;
  periodSeconds: number;
  baseAngle: number;
  arcAngle: number;
  color: string;
};

type DestinationData = {
  id: Destination;
  position: [number, number, number];
  size: number;
  color: string;
  number: string;
  subtitle: string;
  type: PlanetType;
};

const destinations: DestinationData[] = [
  {
    id: "about",
    position: [-8, 3.2, -2],
    size: 1.65,
    color: "#b98565",
    number: "01",
    subtitle: "SIGNAL: HUMAN · POPULATION 01",
    type: "rocky",
  },
  {
    id: "skills",
    position: [5.5, 5.2, -8],
    size: 1.45,
    color: "#8babc0",
    number: "02",
    subtitle: "PYTHON · ML · DATA VIZ",
    type: "gas",
  },
  {
    id: "projects",
    position: [9, -3.5, -1],
    size: 1.85,
    color: "#d9c398",
    number: "03",
    subtitle: "04 MISSIONS LOGGED",
    type: "gas",
  },
  {
    id: "contact",
    position: [-4, -5.5, -10],
    size: 1.5,
    color: "#397fd4",
    number: "04",
    subtitle: "CHANNEL OPEN",
    type: "ice",
  },
];

const moonTexturePaths: Record<MissionId, string> = {
  haemoglobin: "/textures/moon-haemoglobin.jpg",
  "smart-shelf": "/textures/moon-smart-shelf.jpg",
  "intrusion-detection": "/textures/moon-intrusion.jpg",
  "f1-analysis": "/textures/moon-f1.jpg",
};

const planetTexturePaths: Record<Destination, string> = {
  about: "/textures/mars.jpg",
  skills: "/textures/jupiter.jpg",
  projects: "/textures/saturn.jpg",
  contact: "/textures/neptune.jpg",
};

const missions: MissionData[] = [
  {
    id: "haemoglobin",
    number: "01",
    shortLabel: "HAEMOGLOBIN",
    status: "PROTOTYPE",
    name: "Non-invasive haemoglobin estimation",
    problem: "Anaemia screening needs a blood draw. Can a fingertip light sensor estimate haemoglobin instead?",
    built:
      "ESP32 + MAX30102 prototype streaming red/IR PPG at 50 Hz, on-device DSP, quality-gated live dashboard. Led the team through hardware and ML phases. 16-feature waveform pipeline (optical ratios, perfusion, morphology, FFT) trained on raw per-subject waveforms, same extractor live and in training.",
    result:
      "MAE 1.19 g/dL, R² +0.28 under repeated cross-validation, with demographics-only and PPG-only ablations reported. FFT/HR consistency 95% on good-quality device sessions. Paper accepted at ICSCNA 2026 (major revision). Uncalibrated prototype, not a medical device.",
    tags: "ESP32 · MAX30102 · Python · XGBoost · FFT",
    github: "https://github.com/shanumsharief/non-invasive-hb-estimation",
    moonRadius: 0.18,
    orbitFactor: 2.38,
    periodSeconds: 44,
    baseAngle: 2.4,
    arcAngle: 2.55,
    color: "#d4b59e",
  },
  {
    id: "smart-shelf",
    number: "02",
    shortLabel: "SMART SHELF",
    status: "PROTOTYPE",
    name: "Smart Shelf inventory",
    problem: "Spotting low stock on a shop shelf before it empties.",
    built:
      "Collected and hand-labelled 1,058 product boxes across 20 shelf images in one store, trained YOLOv8n at 1024px, and built a Gradio dashboard that counts products live and raises low-stock alerts with snapshots.",
    result:
      "mAP@50 0.26, precision 0.54 on validation. Honest limits: 20 images, one store, closed 12-class catalog, no transfer to other stores yet — the dataset work is the point: labelling strategy, class imbalance, and why small data caps recall.",
    tags: "YOLOv8 · OpenCV · Roboflow · Gradio",
    github: "https://github.com/shanumsharief/smart-shelf-inventory",
    moonRadius: 0.16,
    orbitFactor: 2.68,
    periodSeconds: 52,
    baseAngle: 0.7,
    arcAngle: 1.92,
    color: "#bcc5cf",
  },
  {
    id: "intrusion-detection",
    number: "03",
    shortLabel: "INTRUSION DETECTION",
    status: "MODEL COMPARISON",
    name: "Network intrusion detection",
    problem: "Flagging attack traffic in network connection records.",
    built:
      "Benchmarked CNN, LSTM and Transformer on NSL-KDD under one shared preprocessing pipeline, then served the CNN through a FastAPI prediction service with saved scaler and feature schema.",
    result:
      "Transformer led at 99.17% accuracy, LSTM 98.60%, all three under identical preprocessing so the comparison is clean. Random-split numbers run optimistic versus the official KDDTest+ set — noted in the repo, along with the next steps.",
    tags: "TensorFlow · PyTorch · FastAPI · Python",
    github: "https://github.com/shanumsharief/intrusion-detectionsystem",
    moonRadius: 0.22,
    orbitFactor: 2.98,
    periodSeconds: 58,
    baseAngle: 4.1,
    arcAngle: 1.24,
    color: "#c4aa96",
  },
  {
    id: "f1-analysis",
    number: "04",
    shortLabel: "F1 ANALYSIS",
    status: "PERSONAL",
    name: "Formula 1 race analysis",
    problem: "Where exactly does one driver gain time on another?",
    built:
      "Interactive telemetry dashboard over official F1 timing data — pick any session since 2018, overlay two drivers, and align their laps onto a common distance axis to compute time delta meter by meter, with speed heatmaps on the track map.",
    result:
      "Personal project, built for the love of it — and a real exercise in aligning messy time-series data from two moving cars.",
    tags: "FastF1 · Dash · Plotly · Pandas",
    github: "https://github.com/shanumsharief/f1-analysis",
    moonRadius: 0.17,
    orbitFactor: 3.28,
    periodSeconds: 48,
    baseAngle: 5.4,
    arcAngle: 0.58,
    color: "#cfc8ba",
  },
];

/* =========================================================
   PLANET PANELS (ABOUT, SKILLS, CONTACT)
========================================================= */

const EMAIL = "shanumsharief@gmail.com";
const GITHUB = "https://github.com/shanumsharief";

type PanelProps = { onBack: () => void };

/* Same structure as the mission HUD, so all four planets line up. */
function PlanetHud({
  number,
  status,
  title,
  side,
  onBack,
  footer,
  children,
}: PanelProps & {
  number: string;
  status: string;
  title: string;
  side: "left" | "right";
  footer?: ReactNode;
  children: ReactNode;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onBack();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  return (
    <div
      className={`hud-view info-view is-${side} ${visible ? "is-visible" : ""}`}
      onClick={onBack}
      role="presentation"
    >
      <div
        className="hud-column info-column"
        data-lenis-prevent
        role="region"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="hud-back hud-item hud-delay-1" onClick={onBack}>
          ← BACK TO ORBIT
        </button>

        <div className="hud-meta hud-item hud-delay-1">
          <span className="hud-mission-num">PLANET {number} / 04</span>
          <span className="hud-meta-sep">·</span>
          <span className="hud-status">{status}</span>
        </div>

        <h2 className="hud-title hud-item hud-delay-2">{title}</h2>

        <div className="hud-rows">{children}</div>

        {footer && <div className="hud-footer hud-item hud-delay-6">{footer}</div>}
      </div>
    </div>
  );
}

function Row({ label, delay, children }: { label: string; delay: number; children: ReactNode }) {
  return (
    <div className={`hud-row hud-item hud-delay-${delay}`}>
      <span className="hud-row-label">{label}</span>
      <p className="hud-row-text">{children}</p>
    </div>
  );
}

const githubLink = (
  <a className="hud-github-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
    GitHub <span>↗</span>
  </a>
);

function AboutPanel({ onBack }: PanelProps) {
  return (
    <PlanetHud
      number="01"
      status="ABOUT"
      title="Khadeeja Shanum"
      side="left"
      onBack={onBack}
      footer={
        <>
          <p className="hud-tags">CGPA 8.88 / 10</p>
          <div className="info-links">
            <a className="hud-github-link" href={`mailto:${EMAIL}`}>
              Email <span>↗</span>
            </a>
            {githubLink}
          </div>
        </>
      }
    >
      <Row label="FOCUS" delay={3}>
        I build ML systems that turn sensor signals and images into decisions.
      </Row>
      <Row label="NOW" delay={4}>
        Final-year AI &amp; Data Science student. My work runs from a non-invasive
        haemoglobin estimator using PPG signals to computer-vision tools trained
        on data I collected and labelled.
      </Row>
      <Row label="HOW I WORK" delay={5}>
        I learn by building, taking projects from rough ideas to working systems,
        hardware included.
      </Row>
    </PlanetHud>
  );
}

const SKILLS = [
  ["MACHINE LEARNING", "Python · Scikit-learn · XGBoost · TensorFlow · PyTorch"],
  ["DATA & SIGNALS", "Pandas · NumPy · SciPy · Matplotlib · SQL · FFT"],
  ["COMPUTER VISION", "OpenCV · YOLOv8 · Roboflow · Gradio"],
  ["HARDWARE & TOOLS", "ESP32 · MAX30102 · Arduino IDE · Git · Jupyter · VS Code"],
  ["WEB & APIS", "React · Next.js · TypeScript · Tailwind · Flask · FastAPI"],
];

function SkillsPanel({ onBack }: PanelProps) {
  return (
    <PlanetHud number="02" status="SKILLS" title="Things I work with" side="right" onBack={onBack}>
      {SKILLS.map(([label, list], i) => (
        <Row key={label} label={label} delay={Math.min(i + 2, 6)}>
          {list}
        </Row>
      ))}
    </PlanetHud>
  );
}

function ContactPanel({ onBack }: PanelProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <PlanetHud
      number="04"
      status="CHANNEL OPEN"
      title="Let’s start somewhere"
      side="right"
      onBack={onBack}
      footer={
        <>
          <p className="hud-tags">INDIA</p>
          {githubLink}
        </>
      }
    >
      <Row label="OPEN TO" delay={3}>
        Internships, graduate opportunities and interesting projects in AI, data
        and machine learning.
      </Row>
      <Row label="EMAIL" delay={4}>
        <a className="info-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button type="button" className="info-copy" onClick={copyEmail}>
          {copied ? "COPIED ✓" : "COPY"}
        </button>
      </Row>
    </PlanetHud>
  );
}

/* =========================================================
   MOON SURFACE TEXTURE (crisp enough for full-screen zoom)
========================================================= */

function MissionHud({
  mission,
  visible,
  onBack,
}: {
  mission: MissionData;
  visible: boolean;
  onBack: () => void;
}) {
  return (
    <div
      className={`hud-view ${visible ? "is-visible" : ""}`}
      onClick={onBack}
      role="presentation"
    >
      <div
        className="hud-column"
        data-lenis-prevent
        role="region"
        aria-label={mission.name}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="hud-back hud-item hud-delay-1"
          onClick={onBack}
        >
          ← BACK TO ORBIT
        </button>

        <div className="hud-meta hud-item hud-delay-1">
          <span className="hud-mission-num">
            MISSION {mission.number} / 04
          </span>
          <span className="hud-meta-sep">·</span>
          <span className="hud-status">{mission.status}</span>
        </div>

        <h2 className="hud-title hud-item hud-delay-2">{mission.name}</h2>

        <div className="hud-rows">
          <div className="hud-row hud-item hud-delay-3">
            <span className="hud-row-label">PROBLEM</span>
            <p className="hud-row-text">{mission.problem}</p>
          </div>

          <div className="hud-row hud-item hud-delay-4">
            <span className="hud-row-label">BUILT</span>
            <p className="hud-row-text">{mission.built}</p>
          </div>

          <div className="hud-row hud-item hud-delay-5">
            <span className="hud-row-label">RESULT</span>
            <p className="hud-row-text">{mission.result}</p>
          </div>
        </div>

        <div className="hud-footer hud-item hud-delay-6">
          <p className="hud-tags">{mission.tags}</p>

          {mission.github && (
            <a
              className="hud-github-link"
              href={mission.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   CONTACT
========================================================= */

function FinaleFooter() {
  const backToLaunch = () => {
    const lenis = (window as unknown as { smoother?: Lenis }).smoother;

    if (lenis) {
      lenis.scrollTo(0, {
        duration: 2,
        easing: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
        force: true,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  };

  return (
    <footer className="finale-footer">
      <div className="finale-content">
        <div className="finale-top">
          <h2 className="finale-name">Khadeeja Shanum</h2>

          <div className="finale-links">
            <a href="mailto:shanumsharief@gmail.com">EMAIL ↗</a>
            <span className="finale-separator">·</span>
            <a
              href="https://github.com/shanumsharief"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>
          </div>
        </div>

        <div className="finale-bottom">
          <span>© 2026 KHADEEJA SHANUM</span>

          <span>
            MOON TEXTURES:{" "}
            <a
              href="https://www.solarsystemscope.com/textures/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit" }}
            >
              SOLAR SYSTEM SCOPE
            </a>{" "}
            (CC BY 4.0)
          </span>

          <button className="finale-back" onClick={backToLaunch}>
            BACK TO LAUNCH ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   UNIVERSE SECTION
========================================================= */

export default function UniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<MissionId, HTMLDivElement | null>>({
    haemoglobin: null,
    "smart-shelf": null,
    "intrusion-detection": null,
    "f1-analysis": null,
  });

  const [selected, setSelected] = useState<Destination | null>(null);
  const [zoomedMission, setZoomedMission] = useState<MissionId | null>(null);
  const [hudVisible, setHudVisible] = useState(false);
  const [activeDestination, setActiveDestination] =
    useState<Destination | null>(null);

  const activeDestinationRef = useRef<Destination | null>(null);
  const zoomedMissionRef = useRef<MissionId | null>(null);
  const hoveredMissionRef = useRef<MissionId | null>(null);
  const projectsFocusRef = useRef(0);

  const startZoomRef = useRef<((id: MissionId) => void) | null>(null);
  const reverseZoomRef = useRef<((instant?: boolean) => void) | null>(null);
  const switchMissionRef = useRef<((dir: 1 | -1) => void) | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!zoomedMissionRef.current) return;
      if (event.key === "Escape") {
        reverseZoomRef.current?.();
      } else if (event.key === "ArrowRight") {
        switchMissionRef.current?.(1);
      } else if (event.key === "ArrowLeft") {
        switchMissionRef.current?.(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openDestination = (destination: Destination) => {
    if (destination === "projects") {
      setSelected(null);
      startZoomRef.current?.(missions[0].id);
      return;
    }
    if (zoomedMissionRef.current) reverseZoomRef.current?.(true);
    setSelected((current) =>
      current === destination ? null : destination
    );
  };

  const openMission = (missionId: MissionId) => {
    setSelected(null);
    startZoomRef.current?.(missionId);
  };

  const closeMission = () => {
    reverseZoomRef.current?.();
  };

  useEffect(() => {
    const section = sectionRef.current;
    const mount = mountRef.current;

    if (!section || !mount) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      mount.innerHTML =
        "<p class='universe-fallback'>Your browser could not start the 3D universe.</p>";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#03050c");

    const camera = new THREE.PerspectiveCamera(
      48,
      mount.clientWidth / mount.clientHeight,
      0.1,
      300
    );

    const isNarrowScreen =
      mount.clientWidth / mount.clientHeight < 0.9;

    camera.position.set(0, 0, 10);

    const cameraTarget = new THREE.Vector3(0, 0, 0);

    /* LIGHTING */

    scene.add(new THREE.AmbientLight("#8796b5", 0.28));
    scene.add(new THREE.HemisphereLight("#c5d5f0", "#17121b", 0.55));

    const sunlight = new THREE.DirectionalLight("#fff0dc", 3.2);
    sunlight.position.set(-12, 10, 16);
    scene.add(sunlight);

    const coolRim = new THREE.DirectionalLight("#8caedc", 1.1);
    coolRim.position.set(10, 3, -12);
    scene.add(coolRim);

    /* PLANETS */

    const universe = new THREE.Group();
    scene.add(universe);

    const planetMeshes: THREE.Mesh[] = [];
    const textureLoader = new THREE.TextureLoader();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    type MoonRig = {
      mission: MissionData;
      mesh: THREE.Mesh;
      hitMesh: THREE.Mesh;
      material: THREE.MeshStandardMaterial;
      angle: number;
      angularSpeed: number;
      orbitRadius: number;
    };

    const moonRigs: MoonRig[] = [];
    const moonHitMeshes: THREE.Mesh[] = [];
    let saturnOrbitGroup: THREE.Group | null = null;
    let saturnMaterial: THREE.MeshStandardMaterial | null = null;
    let saturnAtmoUniforms: {
      uColor: { value: THREE.Color };
      uIntensity: { value: number };
      uPower: { value: number };
    } | null = null;
    let saturnRingMaterial: THREE.MeshStandardMaterial | null = null;

    destinations.forEach((destination) => {
      const isSaturn = destination.id === "projects";
      const isNeptune = destination.id === "contact";

      const texture = textureLoader.load(
        planetTexturePaths[destination.id]
      );
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = maxAnisotropy;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        color: isNeptune ? "#dcecff" : "#ffffff",
        roughness: isNeptune ? 0.88 : isSaturn ? 0.92 : 0.94,
        metalness: 0,
        bumpMap: texture,
        bumpScale: isNeptune
          ? 0.02
          : destination.type === "gas"
            ? 0.012
            : 0.035,
        emissive: isNeptune
          ? new THREE.Color("#0b2c59")
          : new THREE.Color("#000000"),
        emissiveIntensity: isNeptune ? 0.05 : 0,
      });

      if (isSaturn) saturnMaterial = material;

      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(destination.size, 128, 128),
        material
      );

      planet.position.set(...destination.position);
      planet.userData.destination = destination.id;

      universe.add(planet);
      planetMeshes.push(planet);

      // Soft Fresnel atmosphere shell
      const atmoUniforms = {
        uColor: {
          value: new THREE.Color(
            isNeptune ? "#4d90e6" : destination.color
          ),
        },
        uIntensity: {
          value: isNeptune ? 0.55 : isSaturn ? 0.28 : 0.3,
        },
        uPower: { value: isNeptune ? 3.0 : 3.5 },
      };

      if (isSaturn) saturnAtmoUniforms = atmoUniforms;

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(destination.size * 1.15, 96, 96),
        new THREE.ShaderMaterial({
          uniforms: atmoUniforms,
          vertexShader: `
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vViewDir = normalize(-mvPosition.xyz);
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            uniform vec3 uColor;
            uniform float uIntensity;
            uniform float uPower;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              float rim = clamp(dot(-vNormal, vViewDir) * 2.0, 0.0, 1.0);
              float glow = pow(rim, uPower) * uIntensity;
              gl_FragColor = vec4(uColor, glow);
            }
          `,
          side: THREE.BackSide,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );

      atmosphere.position.copy(planet.position);
      universe.add(atmosphere);

      // Saturn ring + four orbiting mission moons (same ~18° tilted plane)
      if (isSaturn) {
        const orbitGroup = new THREE.Group();
        orbitGroup.position.copy(planet.position);
        orbitGroup.rotation.x = THREE.MathUtils.degToRad(18);
        orbitGroup.rotation.z = THREE.MathUtils.degToRad(-10);
        saturnOrbitGroup = orbitGroup;

        const innerRadius = destination.size * 1.35;
        const outerRadius = destination.size * 2.2;
        const ringGeo = new THREE.RingGeometry(
          innerRadius,
          outerRadius,
          128,
          1
        );

        // Remap UVs radially so /textures/saturn-ring.png maps inner → outer
        const posAttr = ringGeo.attributes.position;
        const uvAttr = ringGeo.attributes.uv;
        const tempPos = new THREE.Vector3();
        for (let i = 0; i < posAttr.count; i++) {
          tempPos.fromBufferAttribute(posAttr, i);
          const r = tempPos.length();
          const u = THREE.MathUtils.clamp(
            (r - innerRadius) / (outerRadius - innerRadius),
            0,
            1
          );
          uvAttr.setXY(i, u, 0.5);
        }
        uvAttr.needsUpdate = true;

        const ringTex = textureLoader.load("/textures/saturn-ring.png");
        ringTex.colorSpace = THREE.SRGBColorSpace;
        ringTex.anisotropy = maxAnisotropy;
        ringTex.wrapS = THREE.ClampToEdgeWrapping;
        ringTex.wrapT = THREE.ClampToEdgeWrapping;

        saturnRingMaterial = new THREE.MeshStandardMaterial({
          map: ringTex,
          roughness: 0.9,
          metalness: 0,
          emissive: new THREE.Color("#7f6c4a"),
          emissiveIntensity: 0.2,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
          depthWrite: false,
        });

        const ringMesh = new THREE.Mesh(ringGeo, saturnRingMaterial);
        ringMesh.rotation.x = Math.PI / 2;
        orbitGroup.add(ringMesh);

        missions.forEach((mission) => {
          const moonTex = textureLoader.load(moonTexturePaths[mission.id]);
          moonTex.colorSpace = THREE.SRGBColorSpace;
          moonTex.anisotropy = maxAnisotropy;

          const moonMat = new THREE.MeshStandardMaterial({
            map: moonTex,
            bumpMap: moonTex,
            bumpScale: 0.022,
            roughness: 0.94,
            metalness: 0,
            emissive: new THREE.Color("#c5b98d"),
            emissiveIntensity: 0.04,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          });

          const moonMesh = new THREE.Mesh(
            new THREE.SphereGeometry(mission.moonRadius, 96, 96),
            moonMat
          );
          moonMesh.visible = false;

          // Generous invisible hit sphere (2.5x moon radius)
          const hitMesh = new THREE.Mesh(
            new THREE.SphereGeometry(mission.moonRadius * 2.5, 24, 24),
            new THREE.MeshBasicMaterial({
              transparent: true,
              opacity: 0,
              depthWrite: false,
            })
          );
          hitMesh.userData.missionId = mission.id;
          hitMesh.visible = false;
          moonMesh.add(hitMesh);

          const orbitRadius = destination.size * mission.orbitFactor;
          moonMesh.position.set(
            Math.cos(mission.baseAngle) * orbitRadius,
            0,
            Math.sin(mission.baseAngle) * orbitRadius
          );

          orbitGroup.add(moonMesh);
          moonHitMeshes.push(hitMesh);

          moonRigs.push({
            mission,
            mesh: moonMesh,
            hitMesh,
            material: moonMat,
            angle: mission.baseAngle,
            angularSpeed: (Math.PI * 2) / mission.periodSeconds,
            orbitRadius,
          });
        });

        universe.add(orbitGroup);
      }
    });

    /* STAR FIELDS */

    const makeStars = (
      count: number,
      radius: number,
      size: number,
      opacity: number,
      color: string
    ) => {
      const positions = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = radius * (0.65 + Math.random() * 0.35);

        positions[i * 3] =
          r * Math.sin(phi) * Math.cos(theta);

        positions[i * 3 + 1] =
          r * Math.sin(phi) * Math.sin(theta);

        positions[i * 3 + 2] = r * Math.cos(phi);
      }

      const geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const stars = new THREE.Points(
        geometry,
        new THREE.PointsMaterial({
          color,
          size,
          transparent: true,
          opacity,
          sizeAttenuation: true,
          depthWrite: false,
        })
      );

      scene.add(stars);
      return stars;
    };

    const distantStars = makeStars(
      3200,
      150,
      0.09,
      0.72,
      "#b9c9ed"
    );

    const middleStars = makeStars(
      1700,
      85,
      0.065,
      0.48,
      "#d9e2ff"
    );

    const nearbyStars = makeStars(
      850,
      48,
      0.045,
      0.34,
      "#fff0dc"
    );

    const foregroundStars = makeStars(
      260,
      28,
      0.035,
      0.25,
      "#a9c8e8"
    );

    /* DISTANT NEBULA */

    const nebulaPositions = new Float32Array(650 * 3);

    for (let i = 0; i < 650; i++) {
      nebulaPositions[i * 3] =
        (Math.random() - 0.5) * 130;

      nebulaPositions[i * 3 + 1] =
        (Math.random() - 0.5) * 85;

      nebulaPositions[i * 3 + 2] =
        -45 - Math.random() * 65;
    }

    const nebulaGeometry = new THREE.BufferGeometry();

    nebulaGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(nebulaPositions, 3)
    );

    const nebula = new THREE.Points(
      nebulaGeometry,
      new THREE.PointsMaterial({
        color: "#454b80",
        size: 0.7,
        transparent: true,
        opacity: 0.14,
        sizeAttenuation: true,
        depthWrite: false,
      })
    );

    scene.add(nebula);

    /* PLANET LAYOUT */

    const halfH =
      10 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

    const halfW = halfH * camera.aspect;

    const layouts = [
      { side: 1, y: 0 },
      { side: -1, y: 0.08 },
      { side: 1, y: 0.0 },
      { side: -1, y: -0.05 },
    ];

    const bodies = destinations.map((destination, i) => {
      const center = new THREE.Vector3(...destination.position);
      const body = new THREE.Group();

      universe.children
        .filter((object) => object.position.equals(center))
        .forEach((object) => {
          object.position.set(0, 0, 0);
          body.add(object);
        });

      const { side, y } = layouts[i];
      const isSaturn = destination.id === "projects";

      const radius = isSaturn
        ? isNarrowScreen
          ? halfW * 0.24
          : Math.min(halfH * 0.34, halfW * 0.23)
        : isNarrowScreen
          ? halfW * 0.9
          : Math.min(halfH * 0.95, halfW * 0.68);

      const end = isSaturn
        ? new THREE.Vector3(
            isNarrowScreen ? 0 : side * halfW * 0.52,
            isNarrowScreen ? halfH * 0.36 : halfH * y,
            0
          )
        : new THREE.Vector3(
            side * halfW * (isNarrowScreen ? 0.6 : 0.95),
            halfH * (isNarrowScreen ? 0.45 : y),
            0
          );

      body.position.set(
        end.x,
        end.y - halfH * 0.6,
        -18
      );

      body.scale.setScalar(0.001);
      universe.add(body);

      return {
        body,
        end,
        side,
        scale: radius / destination.size,
      };
    });

    /* CAMERA TIMELINE */

    const cameraTimeline = gsap.timeline({
      defaults: {
        ease: "sine.inOut",
      },

      scrollTrigger: {
        trigger: section,
        start: () => `top+=${window.innerHeight * 0.8} top`,
        end: "bottom bottom",
        invalidateOnRefresh: true,
        scrub: true,

        onUpdate: (self) => {
          const projectsProgress = 3 / destinations.length;
          const dist = Math.abs(self.progress - projectsProgress);
          projectsFocusRef.current = THREE.MathUtils.clamp(
            1 - (dist - 0.06) / 0.14,
            0,
            1
          );

          const index =
            Math.round(self.progress * destinations.length) - 1;

          const next =
            index < 0 ? null : destinations[index].id;

          if (activeDestinationRef.current !== next) {
            activeDestinationRef.current = next;
            setActiveDestination(next);

            if (next !== "projects") {
              hoveredMissionRef.current = null;
            }

            setSelected((current) =>
              current && current !== next ? null : current
            );

            window.dispatchEvent(
              new CustomEvent("planet", {
                detail: next,
              })
            );
          }
        },
      },
    });

    cameraTimeline.addLabel("stop0", 0);

    bodies.forEach(({ body, end, scale }, i) => {
      cameraTimeline
        .to(body.position, {
          x: end.x,
          y: end.y,
          z: 0,
          duration: 1,
        })
        .to(
          body.scale,
          {
            x: scale,
            y: scale,
            z: scale,
            duration: 1,
          },
          i
        );

      if (i > 0) {
        const previous = bodies[i - 1];

        cameraTimeline.to(
          previous.body.position,
          {
            x: previous.side * halfW * 2.4,
            y: halfH * 0.8,
            z: 3,
            duration: 1,
          },
          i
        );
      }

      cameraTimeline.addLabel(`stop${i + 1}`, i + 1);
    });

    /* SCROLL STOPS */

    const getStops = () => {
      const trigger = cameraTimeline.scrollTrigger;
      const home = document.getElementById("home");

      if (!trigger || !home) return [];

      const nameY =
        (home.offsetHeight - window.innerHeight) * 0.83;

      const step =
        (trigger.end - trigger.start) / destinations.length;

      return [
        nameY,
        ...destinations.map(
          (_, i) => trigger.start + (i + 1) * step
        ),
      ];
    };

    const nextStop = (
      stops: number[],
      y: number,
      direction: number
    ) => {
      if (direction > 0) {
        return stops.findIndex((stop) => stop > y + 8);
      }

      for (let i = stops.length - 1; i >= 0; i--) {
        if (stops[i] < y - 8) return i;
      }

      return -1;
    };

    let lastWheel = 0;
    let lastMoonSwitch = 0;
    let moonScrollAccum = 0;
    let moonScrollDirection = 0;
    let lastDirection = 0;
    let lastSize = 0;
    let moving = false;

    const getLenis = () =>
      (window as unknown as { smoother?: Lenis }).smoother;

    const goTo = (stop: number) => {
      const stops = getStops();
      const lenis = getLenis();

      if (!lenis || stops[stop] === undefined) return;

      moving = true;

      lenis.scrollTo(stops[stop], {
        duration: 2.1,
        easing: (t: number) =>
          -(Math.cos(Math.PI * t) - 1) / 2,
        lock: true,
        force: true,

        onComplete: () => {
          moving = false;
        },
      });
    };

    /* REDUCED MOTION & COMPACT VIEWPORT TRACKING */

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReduced = reducedMotionQuery.matches;
    let isCompactViewport = window.innerWidth < 640;

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
    };
    reducedMotionQuery.addEventListener("change", onReducedMotionChange);

    /* MOON ZOOM FLIGHT & SCROLL-BETWEEN-MOONS STATE */

    const zoomState = { t: 0 };
    const switchState = { p: 0 };
    let zoomTimeline: gsap.core.Timeline | null = null;
    let switchTimeline: gsap.core.Timeline | null = null;
    let zoomedRig: MoonRig | null = null;
    let outgoingRig: MoonRig | null = null;
    let switchDirection: 1 | -1 = 1;
    let isSwitching = false;
    let saturnRestPos = new THREE.Vector3();
    let moonStartWorldPos = new THREE.Vector3();
    let moonStartWorldScale = new THREE.Vector3(1, 1, 1);
    let moonTargetWorldPos = new THREE.Vector3();
    let moonTargetScale = 1;
    let saturnTransparent = false;

    const setSaturnTransparent = (flag: boolean) => {
      if (!saturnMaterial || saturnTransparent === flag) return;
      saturnTransparent = flag;
      saturnMaterial.transparent = flag;
      saturnMaterial.depthWrite = !flag;
      saturnMaterial.needsUpdate = true;
    };

    const computeZoomTarget = (rig: MoonRig) => {
      const currentHalfH =
        10 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const currentHalfW = currentHalfH * camera.aspect;
      const compact = window.innerWidth < 640;

      if (compact) {
        const targetRadius = currentHalfW * 0.92;
        moonTargetWorldPos.set(0, currentHalfH * 0.56, 0);
        moonTargetScale = targetRadius / rig.mission.moonRadius;
      } else {
        const targetRadius = Math.min(
          currentHalfH * 0.9,
          currentHalfW * 0.62
        );
        moonTargetWorldPos.set(currentHalfW * 0.82, 0, 0);
        moonTargetScale = targetRadius / rig.mission.moonRadius;
      }
    };

    const returnRigToOrbit = (rig: MoonRig) => {
      if (!saturnOrbitGroup) return;
      saturnOrbitGroup.attach(rig.mesh);
      rig.mesh.scale.setScalar(1);
      rig.mesh.position.set(
        Math.cos(rig.angle) * rig.orbitRadius,
        0,
        Math.sin(rig.angle) * rig.orbitRadius
      );
      rig.material.opacity = 1;
      rig.material.depthWrite = false;
    };

    // Snapshot a moon's home world transform at Saturn's un-drifted rest pose
    // so exiting zoom flies it back to its exact orbital slot.
    const snapshotMoonOrbitHome = (rig: MoonRig) => {
      const saturnBody = bodies[2]?.body;
      if (!saturnBody || !saturnOrbitGroup) return;

      const localPos = new THREE.Vector3(
        Math.cos(rig.angle) * rig.orbitRadius,
        0,
        Math.sin(rig.angle) * rig.orbitRadius
      );

      const savedPos = saturnBody.position.clone();
      saturnBody.position.copy(saturnRestPos);
      saturnBody.updateMatrixWorld(true);
      saturnOrbitGroup.localToWorld(localPos);
      moonStartWorldPos.copy(localPos);
      moonStartWorldScale.copy(saturnBody.scale);
      saturnBody.position.copy(savedPos);
      saturnBody.updateMatrixWorld(true);
    };

    const restoreAfterZoom = () => {
      switchTimeline?.kill();
      switchTimeline = null;
      if (outgoingRig) {
        returnRigToOrbit(outgoingRig);
        outgoingRig = null;
      }
      isSwitching = false;
      switchState.p = 0;

      const saturnBody = bodies[2]?.body;
      if (saturnBody) {
        saturnBody.position.copy(saturnRestPos);
      }

      if (saturnMaterial) {
        saturnMaterial.opacity = 1;
        setSaturnTransparent(false);
      }
      if (saturnAtmoUniforms) {
        saturnAtmoUniforms.uIntensity.value = 0.28;
      }
      if (saturnRingMaterial) {
        saturnRingMaterial.opacity = 0.92;
      }

      distantStars.position.set(0, 0, 0);
      middleStars.position.set(0, 0, 0);
      nearbyStars.position.set(0, 0, 0);
      foregroundStars.position.set(0, 0, 0);
      nebula.position.set(0, 0, 0);

      if (zoomedRig) {
        returnRigToOrbit(zoomedRig);
      }

      zoomedRig = null;
      zoomedMissionRef.current = null;
      hoveredMissionRef.current = null;
      zoomState.t = 0;

      setHudVisible(false);
      setZoomedMission(null);
      getLenis()?.start();
    };

    const startZoom = (missionId: MissionId) => {
      const rig = moonRigs.find((r) => r.mission.id === missionId);
      const saturnBody = bodies[2]?.body;
      if (!rig || !saturnBody || !saturnOrbitGroup) return;

      if (zoomedRig && zoomedRig.mission.id === missionId) return;
      if (zoomedRig) restoreAfterZoom();

      zoomTimeline?.kill();

      zoomedRig = rig;
      zoomedMissionRef.current = missionId;
      hoveredMissionRef.current = null;
      overMoon = false;
      renderer.domElement.style.setProperty('cursor', 'url("/cursor-arrow.png") 6 3, auto', 'important');

      setSelected(null);
      setHudVisible(false);
      setZoomedMission(missionId);
      getLenis()?.stop();

      saturnRestPos.copy(saturnBody.position);
      rig.mesh.getWorldPosition(moonStartWorldPos);
      rig.mesh.getWorldScale(moonStartWorldScale);
      computeZoomTarget(rig);

      scene.attach(rig.mesh);
      rig.mesh.visible = true;
      rig.hitMesh.visible = false;
      rig.material.opacity = 1;
      rig.material.depthWrite = true;

      if (prefersReduced) {
        zoomState.t = 1;
        setHudVisible(true);
        return;
      }

      zoomTimeline = gsap.timeline({
        onComplete: () => {
          setHudVisible(true);
        },
      });

      zoomTimeline.to(zoomState, {
        t: 1,
        duration: 1.4,
        ease: "power3.inOut",
      });
    };

    const reverseZoom = (instant = false) => {
      if (!zoomedRig) return;

      zoomTimeline?.kill();
      switchTimeline?.kill();
      switchTimeline = null;
      if (outgoingRig) {
        returnRigToOrbit(outgoingRig);
        outgoingRig = null;
      }
      isSwitching = false;
      switchState.p = 0;

      setHudVisible(false);

      if (instant || prefersReduced) {
        restoreAfterZoom();
        return;
      }

      zoomTimeline = gsap.timeline({
        onComplete: () => {
          restoreAfterZoom();
        },
      });

      zoomTimeline.to(zoomState, {
        t: 0,
        duration: 1.4,
        ease: "power3.inOut",
      });
    };

    // Scroll/arrow between zoomed moons without flying all the way back out
    const switchZoomedMission = (direction: 1 | -1) => {
      if (!zoomedRig || isSwitching || zoomState.t < 0.99) return;

      const currentIdx = missions.findIndex(
        (m) => m.id === zoomedRig!.mission.id
      );
      const nextIdx = currentIdx + direction;

      // Scrolling past the last moon (or before the first) returns cleanly to orbit
      if (nextIdx < 0 || nextIdx >= missions.length) {
        reverseZoom();
        return;
      }

      const nextRig = moonRigs[nextIdx];
      if (!nextRig || !saturnOrbitGroup) return;

      switchTimeline?.kill();
      setHudVisible(false);

      const prevRig = zoomedRig;
      outgoingRig = prevRig;
      zoomedRig = nextRig;
      switchDirection = direction;
      zoomedMissionRef.current = nextRig.mission.id;
      snapshotMoonOrbitHome(nextRig);
      computeZoomTarget(nextRig);

      scene.attach(nextRig.mesh);
      nextRig.mesh.visible = true;
      nextRig.hitMesh.visible = false;
      nextRig.mesh.scale.setScalar(moonTargetScale);
      nextRig.material.depthWrite = true;

      if (prefersReduced) {
        returnRigToOrbit(prevRig);
        outgoingRig = null;
        nextRig.mesh.position.copy(moonTargetWorldPos);
        nextRig.material.opacity = 1;
        setZoomedMission(nextRig.mission.id);
        setHudVisible(true);
        return;
      }

      isSwitching = true;
      switchState.p = 0;
      prevRig.material.opacity = 1;
      nextRig.material.opacity = 0;
      setZoomedMission(nextRig.mission.id);

      switchTimeline = gsap.timeline({
        onComplete: () => {
          returnRigToOrbit(prevRig);
          outgoingRig = null;
          isSwitching = false;
          switchState.p = 0;
          nextRig.material.opacity = 1;
          nextRig.mesh.position.copy(moonTargetWorldPos);
          setHudVisible(true);
        },
      });

      switchTimeline.to(switchState, {
        p: 1,
        duration: 0.72,
        ease: "power2.inOut",
      });
    };

    startZoomRef.current = startZoom;
    reverseZoomRef.current = reverseZoom;
    switchMissionRef.current = switchZoomedMission;

    /* ONE GESTURE = ONE PLANET (OR ONE MISSION WHEN ZOOMED) */

    const onWheel = (event: WheelEvent) => {
      if (zoomedMissionRef.current) {
        // Moon zoomed: deliberate scroll switches moons (see cooldown below).
        const hudEl = (event.target as Element).closest(
          ".hud-column"
        ) as HTMLElement | null;

        // If the HUD text itself can scroll further in this direction, let it.
        if (hudEl && hudEl.scrollHeight > hudEl.clientHeight + 2) {
          const atTop = hudEl.scrollTop <= 1;
          const atBottom =
            hudEl.scrollTop + hudEl.clientHeight >= hudEl.scrollHeight - 1;
          if ((event.deltaY < 0 && !atTop) || (event.deltaY > 0 && !atBottom)) {
            return;
          }
        }

        event.preventDefault();
        event.stopImmediatePropagation();

        // Scroll switches moons, but deliberately: accumulate a real
        // gesture, then cool down so one flick = one moon, with time
        // to read and click between switches.
        const now = performance.now();
        const direction = Math.sign(event.deltaY);
        if (!direction || isSwitching || zoomState.t < 0.99) return;
        if (now - lastMoonSwitch < 1400) return;
        if (direction !== moonScrollDirection) {
          moonScrollDirection = direction;
          moonScrollAccum = 0;
        }
        moonScrollAccum += Math.abs(event.deltaY);
        if (moonScrollAccum < 160) return;
        moonScrollAccum = 0;
        lastMoonSwitch = now;
        switchZoomedMission(direction > 0 ? 1 : -1);
        return;
      }

      if (
        !cameraTimeline.scrollTrigger ||
        !getLenis() ||
        event.ctrlKey
      ) {
        return;
      }

      const panel = (event.target as Element).closest(".info-column");
      if (panel && panel.scrollHeight > panel.clientHeight + 2) {
        return;
      }

      const now = performance.now();
      const direction = Math.sign(event.deltaY);
      const size = Math.abs(event.deltaY);

      const fresh =
        now - lastWheel > 200 ||
        (size > 20 && size > lastSize * 1.8) ||
        (direction !== 0 && direction !== lastDirection);

      lastSize = size;

      if (direction !== 0) {
        lastDirection = direction;
      }

      lastWheel = now;

      const stops = getStops();
      const y = window.scrollY;

      if (!stops.length) return;

      if (
        y < stops[0] - 8 ||
        y > stops[stops.length - 1] + 8
      ) {
        return;
      }

      const target = nextStop(stops, y, direction);

      if (!moving && target < 0) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (!fresh || moving || !direction) return;

      goTo(target);
    };

    /* SETTLE BETWEEN STOPS */

    function settle() {
      if (zoomedMissionRef.current) return;

      const stops = getStops();
      const lenis = getLenis();

      if (moving || !lenis || !stops.length) return;

      const y = window.scrollY;

      if (
        y <= stops[0] + 8 ||
        y >= stops[stops.length - 1] - 8
      ) {
        return;
      }

      if (stops.some((stop) => Math.abs(stop - y) <= 8)) {
        return;
      }

      goTo(nextStop(stops, y, lenis.direction || 1));
    }

    ScrollTrigger.addEventListener("scrollEnd", settle);

    window.addEventListener("wheel", onWheel, {
      passive: false,
      capture: true,
    });

    /* NAVIGATION */

    const onMenu = (event: Event) => {
      const id = (event as CustomEvent<Destination>).detail;

      if (zoomedMissionRef.current) reverseZoom(true);
      setSelected(null);

      goTo(
        destinations.findIndex((destination) => destination.id === id) + 1
      );
    };

    window.addEventListener("goto-planet", onMenu);

    /* PLANET & MOON CLICK / HOVER INTERACTION */

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const setPointer = (event: MouseEvent | PointerEvent) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x =
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y =
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
    };

    const hitMoon = (event: MouseEvent | PointerEvent) => {
      if (
        zoomedMissionRef.current ||
        activeDestinationRef.current !== "projects" ||
        projectsFocusRef.current <= 0.35
      ) {
        return null;
      }
      setPointer(event);
      return raycaster.intersectObjects(moonHitMeshes)[0] ?? null;
    };

    const hitPlanet = (event: MouseEvent | PointerEvent) => {
      if (zoomedMissionRef.current) return null;
      setPointer(event);
      return raycaster.intersectObjects(planetMeshes)[0] ?? null;
    };

    const onClick = (event: MouseEvent) => {
      if (zoomedMissionRef.current) return;

      const moonHit = hitMoon(event);
      if (moonHit) {
        const missionId = moonHit.object.userData.missionId as MissionId;
        startZoom(missionId);
        return;
      }

      const hit = hitPlanet(event);
      if (hit) {
        openDestination(hit.object.userData.destination as Destination);
      }
    };

    let overPlanet = false;
    let overMoon = false;

    const onMove = (event: PointerEvent) => {
      if (zoomedMissionRef.current) {
        overMoon = false;
        overPlanet = false;
        hoveredMissionRef.current = null;
        renderer.domElement.style.setProperty('cursor', 'url("/cursor-arrow.png") 6 3, auto', 'important');
        return;
      }

      const moonHit = hitMoon(event);
      if (moonHit) {
        overMoon = true;
        overPlanet = false;
        hoveredMissionRef.current =
          moonHit.object.userData.missionId as MissionId;
        renderer.domElement.style.setProperty('cursor', 'url("/cursor-link.png") 6 3, pointer', 'important');
        return;
      }

      overMoon = false;
      hoveredMissionRef.current = null;
      overPlanet = !!hitPlanet(event);
      renderer.domElement.style.setProperty('cursor', overPlanet ? 'url("/cursor-link.png") 6 3, pointer' : 'url("/cursor-arrow.png") 6 3, auto', 'important');
    };

    const onLeave = () => {
      overPlanet = false;
      overMoon = false;
      hoveredMissionRef.current = null;
    };

    renderer.domElement.addEventListener("click", onClick);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerleave", onLeave);

    /* RESIZE */

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;

      if (!width || !height) return;

      isCompactViewport = window.innerWidth < 640;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
      );

      if (zoomedRig) {
        computeZoomTarget(zoomedRig);
      }

      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", resize);

    /* ANIMATION LOOP */

    const moonWorldPos = new THREE.Vector3();
    const saturnWorldPos = new THREE.Vector3();
    let animationFrame = 0;
    let lastFrame = performance.now();

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = Math.min((now - lastFrame) / 1000, 0.05);

      lastFrame = now;

      planetMeshes.forEach((planet, index) => {
        planet.rotation.y += delta * (0.018 + index * 0.004);
        planet.rotation.x += delta * 0.0015;
      });

      distantStars.rotation.y += delta * 0.00035;
      middleStars.rotation.y += delta * 0.0008;
      nearbyStars.rotation.y += delta * 0.0015;
      foregroundStars.rotation.y += delta * 0.0022;
      nebula.rotation.y += delta * 0.0003;

      const stage = mount.parentElement;

      const hovering =
        !zoomedRig &&
        !overMoon &&
        (overPlanet ||
          !!stage?.querySelector(".planet-intro:hover"));

      stage?.classList.toggle("is-hovering", hovering);

      planetMeshes.forEach((planet) => {
        const material =
          planet.material as THREE.MeshStandardMaterial;

        const isSaturn = planet.userData.destination === "projects";
        const isNeptune = planet.userData.destination === "contact";

        planet.scale.setScalar(
          THREE.MathUtils.lerp(
            planet.scale.x,
            !isSaturn && hovering ? 1.025 : 1,
            0.08
          )
        );

        const baseEmissive = isNeptune ? 0.05 : 0;

        material.emissiveIntensity = THREE.MathUtils.lerp(
          material.emissiveIntensity,
          baseEmissive + (!isSaturn && hovering ? 0.08 : 0),
          0.08
        );
      });

      /* ZOOM & MOON-TO-MOON INTERPOLATION */

      const zoomT = zoomState.t;

      if (zoomedRig) {
        if (isSwitching && outgoingRig) {
          const p = switchState.p;
          const slide = 2.6;

          outgoingRig.mesh.position.set(
            moonTargetWorldPos.x - switchDirection * slide * p,
            moonTargetWorldPos.y + p * 0.35,
            moonTargetWorldPos.z - p * 1.4
          );
          outgoingRig.material.opacity = 1 - p;
          if (!prefersReduced) outgoingRig.mesh.rotation.y += delta * 0.045;

          zoomedRig.mesh.position.set(
            moonTargetWorldPos.x + switchDirection * slide * (1 - p),
            moonTargetWorldPos.y - (1 - p) * 0.35,
            moonTargetWorldPos.z - (1 - p) * 1.4
          );
          zoomedRig.material.opacity = p;
          zoomedRig.mesh.scale.setScalar(moonTargetScale);
          if (!prefersReduced) zoomedRig.mesh.rotation.y += delta * 0.045;
        } else {
          zoomedRig.mesh.position.lerpVectors(
            moonStartWorldPos,
            moonTargetWorldPos,
            zoomT
          );
          const s = THREE.MathUtils.lerp(
            moonStartWorldScale.x,
            moonTargetScale,
            zoomT
          );
          zoomedRig.mesh.scale.setScalar(s);
          if (!prefersReduced) zoomedRig.mesh.rotation.y += delta * 0.045;
          zoomedRig.material.emissiveIntensity = THREE.MathUtils.lerp(
            zoomedRig.material.emissiveIntensity,
            0.04,
            0.1
          );
        }

        const saturnBody = bodies[2]?.body;
        if (saturnBody) {
          saturnBody.position.set(
            saturnRestPos.x + zoomT * 2.2,
            saturnRestPos.y + zoomT * 0.45,
            saturnRestPos.z - zoomT * 6.0
          );
        }

        const fadeOut = 1 - zoomT;
        if (saturnMaterial) {
          setSaturnTransparent(zoomT > 0.001);
          saturnMaterial.opacity = fadeOut;
        }
        if (saturnAtmoUniforms) {
          saturnAtmoUniforms.uIntensity.value = 0.28 * fadeOut;
        }
        if (saturnRingMaterial) {
          saturnRingMaterial.opacity = 0.92 * fadeOut;
        }

        distantStars.position.set(-0.35 * zoomT, -0.1 * zoomT, 0);
        middleStars.position.set(-0.75 * zoomT, -0.2 * zoomT, 0);
        nearbyStars.position.set(-1.3 * zoomT, -0.32 * zoomT, 0);
        foregroundStars.position.set(-1.9 * zoomT, -0.42 * zoomT, 0);
        nebula.position.set(-0.55 * zoomT, -0.14 * zoomT, 0);
      }

      /* SATURN MOONS & LABELS */

      const projectsFocus = projectsFocusRef.current;
      const moonsVisible = projectsFocus > 0.01;
      const moonsInteractive =
        !zoomedRig &&
        activeDestinationRef.current === "projects" &&
        projectsFocus > 0.35;
      const staticArc = prefersReduced || isCompactViewport;
      const orbitPaused =
        staticArc ||
        hoveredMissionRef.current !== null ||
        zoomedRig !== null;

      const width = mount.clientWidth;
      const height = mount.clientHeight;
      bodies[2]?.body.getWorldPosition(saturnWorldPos);
      const saturnWorldRadius =
        destinations[2].size * (bodies[2]?.body.scale.x ?? 1);

      moonRigs.forEach((rig) => {
        const isDetached =
          zoomedRig?.mission.id === rig.mission.id ||
          outgoingRig?.mission.id === rig.mission.id;
        const labelEl = labelRefs.current[rig.mission.id];

        if (isDetached) {
          if (labelEl) {
            labelEl.style.opacity = "0";
            labelEl.style.visibility = "hidden";
          }
          return;
        }

        const isHovered = hoveredMissionRef.current === rig.mission.id;

        if (staticArc) {
          rig.angle = THREE.MathUtils.lerp(
            rig.angle,
            rig.mission.arcAngle,
            0.12
          );
        } else if (!orbitPaused && moonsVisible) {
          rig.angle = (rig.angle + rig.angularSpeed * delta) % (Math.PI * 2);
        }

        rig.mesh.position.set(
          Math.cos(rig.angle) * rig.orbitRadius,
          0,
          Math.sin(rig.angle) * rig.orbitRadius
        );

        if (!prefersReduced) rig.mesh.rotation.y += delta * 0.08;
        const moonAlpha = projectsFocus * (1 - zoomT);
        rig.mesh.visible = moonAlpha > 0.01;
        rig.hitMesh.visible = moonsInteractive;

        const targetScale = isHovered ? 1.25 : 1;
        rig.mesh.scale.setScalar(
          THREE.MathUtils.lerp(rig.mesh.scale.x, targetScale, 0.12)
        );

        rig.material.opacity = moonAlpha;
        rig.material.depthWrite = moonAlpha > 0.85;
        rig.material.emissiveIntensity = THREE.MathUtils.lerp(
          rig.material.emissiveIntensity,
          isHovered ? 0.55 : 0.04,
          0.12
        );

        if (!labelEl) return;

        if (moonAlpha <= 0.01) {
          labelEl.style.opacity = "0";
          labelEl.style.visibility = "hidden";
          return;
        }

        rig.mesh.getWorldPosition(moonWorldPos);
        const distFromSaturn = Math.hypot(
          moonWorldPos.x - saturnWorldPos.x,
          moonWorldPos.y - saturnWorldPos.y
        );
        const behindSaturn =
          moonWorldPos.z < saturnWorldPos.z &&
          distFromSaturn < saturnWorldRadius * 1.12;
        const depthFade = behindSaturn
          ? 0
          : moonWorldPos.z < saturnWorldPos.z - 0.15
            ? 0.78
            : 1;

        moonWorldPos.project(camera);

        const inFront = moonWorldPos.z >= -1 && moonWorldPos.z <= 1;
        const sx = (moonWorldPos.x * 0.5 + 0.5) * width;
        const sy = (-moonWorldPos.y * 0.5 + 0.5) * height + 18;

        const inViewport =
          inFront && sx > 28 && sx < width - 28 && sy > 18 && sy < height - 18;

        labelEl.classList.toggle("is-hovered", isHovered);
        labelEl.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, 0)`;

        const finalOpacity = inViewport ? moonAlpha * depthFade : 0;

        labelEl.style.opacity = String(finalOpacity);
        labelEl.style.visibility = finalOpacity > 0.02 ? "visible" : "hidden";
      });

      camera.lookAt(cameraTarget);
      renderer.render(scene, camera);
    };

    animate();

    const refreshTimer = window.setTimeout(
      () => ScrollTrigger.refresh(),
      300
    );

    /* CLEANUP */

    return () => {
      window.clearTimeout(refreshTimer);
      cancelAnimationFrame(animationFrame);
      zoomTimeline?.kill();
      switchTimeline?.kill();
      getLenis()?.start();

      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerleave", onLeave);

      window.removeEventListener("resize", resize);
      window.removeEventListener("goto-planet", onMenu);
      window.removeEventListener("wheel", onWheel, {
        capture: true,
      });

      ScrollTrigger.removeEventListener("scrollEnd", settle);

      cameraTimeline.scrollTrigger?.kill();
      cameraTimeline.kill();

      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points
        ) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            if ("map" in material && material.map instanceof THREE.Texture) {
              material.map.dispose();
            }

            if (
              "bumpMap" in material &&
              material.bumpMap instanceof THREE.Texture
            ) {
              material.bumpMap.dispose();
            }

            material.dispose();
          });
        }
      });

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeInfo = destinations.find(
    (destination) => destination.id === activeDestination
  );

  const activeZoomedMission = zoomedMission
    ? missions.find((mission) => mission.id === zoomedMission) ?? null
    : null;

  const SelectedCard =
    selected === "about"
      ? AboutPanel
      : selected === "skills"
        ? SkillsPanel
        : selected === "contact"
          ? ContactPanel
          : null;

  return (
    <>
      <section
        className="universe-scroll"
        id="universe"
        ref={sectionRef}
      >
        <div className="universe-stage">
          <div className="universe-canvas" ref={mountRef} />

          <div className="moon-labels" aria-hidden="true">
            {missions.map((mission) => (
              <div
                key={mission.id}
                className="moon-label"
                ref={(el) => {
                  labelRefs.current[mission.id] = el;
                }}
              >
                <span className="moon-label-num">{mission.number}</span>
                <span className="moon-label-sep">·</span>
                <span className="moon-label-name">{mission.shortLabel}</span>
              </div>
            ))}
          </div>

          {activeZoomedMission && (
            <MissionHud
              mission={activeZoomedMission}
              visible={hudVisible}
              onBack={closeMission}
            />
          )}

          {SelectedCard && !activeZoomedMission && (
            <SelectedCard onBack={() => setSelected(null)} />
          )}

          {activeInfo && !selected && !activeZoomedMission && (
            <div
              className={`planet-intro is-${activeInfo.id}`}
              key={activeInfo.id}
              onClick={() => openDestination(activeInfo.id)}
            >
              <span className="planet-intro-number">
                {activeInfo.number} / 04
              </span>

              <h2>{activeInfo.id}</h2>

              <p>{activeInfo.subtitle}</p>

              <button
                className="planet-reveal"
                onClick={(event) => {
                  event.stopPropagation();
                  openDestination(activeInfo.id);
                }}
              >
                <span className="planet-reveal-dot" />

                {
                  {
                    about: "READ THE LOG",
                    skills: "MAP THE SKILLS",
                    projects: "OPEN MISSIONS",
                    contact: "SEND A SIGNAL",
                  }[activeInfo.id]
                }

                <span className="planet-reveal-arrow">→</span>
              </button>

              {activeInfo.id === "projects" && (
                <div
                  className="projects-fallback-list"
                  role="group"
                  aria-label="Project missions"
                  onClick={(event) => event.stopPropagation()}
                >
                  {missions.map((mission) => (
                    <button
                      type="button"
                      key={mission.id}
                      className="projects-fallback-btn"
                      onClick={() => openMission(mission.id)}
                    >
                      <span>{mission.number}</span> · {mission.shortLabel}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <FinaleFooter />
    </>
  );
}
