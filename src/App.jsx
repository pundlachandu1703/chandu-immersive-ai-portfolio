import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Canvas,
  useFrame,
} from "@react-three/fiber";

import {
  Stars,
  Sparkles,
  Environment,
  Float,
  Icosahedron,
  Torus,
  Text,
} from "@react-three/drei";

import * as THREE from "three";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   PROJECT DATA
========================================================= */

const PROJECTS = [
  {
    id: 1,
    number: "01",
    tag: "AI / FULL STACK",
    title: "AI INTERVIEW COACH",
    short:
      "An intelligent interview preparation platform powered by AI.",
    description:
      "AI Interview Coach is designed to help users prepare for technical and behavioral interviews through an interactive AI-powered experience.",
    technologies: [
      "Python",
      "Flask",
      "React",
      "JavaScript",
      "AI / ML",
      "NLP",
    ],
    features: [
      "AI-powered interview practice",
      "Technical question generation",
      "Interactive interview workflow",
      "Modern responsive interface",
      "Performance and feedback oriented design",
    ],
    github:
      "https://github.com/pundlachandu1703/AI-Interview-Coach",
    demo: "#",
  },

  {
    id: 2,
    number: "02",
    tag: "RAG / AI",
    title: "NEXUS AI",
    short:
      "A document intelligence system using AI and retrieval.",
    description:
      "NEXUS AI combines document processing, embeddings and retrieval techniques to create an intelligent question-answering experience over user-provided information.",
    technologies: [
      "Python",
      "Flask",
      "FAISS",
      "Sentence Transformers",
      "NLP",
      "RAG",
    ],
    features: [
      "Document ingestion",
      "Semantic embeddings",
      "Vector search",
      "Context-aware retrieval",
      "AI generated responses",
    ],
    github: "#",
    demo: "#",
  },

  {
    id: 3,
    number: "03",
    tag: "AI / PRODUCTIVITY",
    title: "SMART NOTES",
    short:
      "An intelligent note-taking application enhanced with AI.",
    description:
      "Smart Notes is a productivity-focused application that combines traditional note management with intelligent AI assistance.",
    technologies: [
      "Python",
      "Flask",
      "SQLite",
      "JavaScript",
      "AI",
      "REST API",
    ],
    features: [
      "Create and manage notes",
      "AI assisted note workflow",
      "Searchable information",
      "Simple productivity interface",
      "Persistent local storage",
    ],
    github:
      "https://github.com/pundlachandu1703/AI-Smart-Notes",
    demo: "#",
  },

  {
    id: 4,
    number: "04",
    tag: "FULL STACK",
    title: "TASKFLOW",
    short:
      "A modern project management and task workflow platform.",
    description:
      "TaskFlow is a full-stack project management application designed to organize projects, tasks and collaborative workflows through a clean interface.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Axios",
      "REST API",
    ],
    features: [
      "Project management",
      "Task organization",
      "User workflow",
      "MongoDB persistence",
      "REST API architecture",
    ],
    github:
      "https://github.com/pundlachandu1703/taskflow-project-management-tool",
    demo: "#",
  },
];

/* =========================================================
   GLOBAL SCROLL PROGRESS
========================================================= */

let scrollProgress = 0;

/* =========================================================
   AI CORE
========================================================= */

function CinematicCore() {
  const group = useRef();
  const core = useRef();
  const innerCore = useRef();
  const rings = useRef();
  const particles = useRef();

  const mouse = useRef({
    x: 0,
    y: 0,
  });

  const targetMouse = useRef({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMouse = (event) => {
      targetMouse.current.x =
        (event.clientX / window.innerWidth - 0.5) *
        2;

      targetMouse.current.y =
        (event.clientY / window.innerHeight - 0.5) *
        2;
    };

    window.addEventListener(
      "mousemove",
      handleMouse
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouse
      );
    };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const progress = scrollProgress;

    mouse.current.x = THREE.MathUtils.lerp(
      mouse.current.x,
      targetMouse.current.x,
      0.045
    );

    mouse.current.y = THREE.MathUtils.lerp(
      mouse.current.y,
      targetMouse.current.y,
      0.045
    );

    if (group.current) {
      group.current.position.x =
        THREE.MathUtils.lerp(
          group.current.position.x,
          mouse.current.x * 0.65,
          0.035
        );

      group.current.position.y =
        THREE.MathUtils.lerp(
          group.current.position.y,
          -progress * 4.8 +
            mouse.current.y * -0.3,
          0.035
        );

      group.current.rotation.x =
        THREE.MathUtils.lerp(
          group.current.rotation.x,
          mouse.current.y * 0.15,
          0.04
        );

      group.current.rotation.y +=
        delta * (0.16 + progress * 0.8);
    }

    if (core.current) {
      core.current.rotation.x += delta * 0.23;
      core.current.rotation.y += delta * 0.42;

      const pulse =
        1 + Math.sin(time * 2.5) * 0.045;

      core.current.scale.setScalar(
        pulse * (1 + progress * 0.3)
      );
    }

    if (innerCore.current) {
      innerCore.current.rotation.x -=
        delta * 0.7;

      innerCore.current.rotation.y +=
        delta * 1.15;

      innerCore.current.rotation.z +=
        delta * 0.3;

      innerCore.current.scale.setScalar(
        1 + Math.sin(time * 3) * 0.08
      );
    }

    if (rings.current) {
      rings.current.rotation.x +=
        delta * 0.08;

      rings.current.rotation.y -=
        delta * 0.11;

      rings.current.rotation.z +=
        delta * 0.045;

      rings.current.scale.setScalar(
        1 + progress * 0.28
      );
    }

    if (particles.current) {
      particles.current.rotation.y +=
        delta * 0.025;

      particles.current.position.y =
        -progress * 4.5;
    }
  });

  return (
    <>
      <group ref={particles}>
        <Stars
          radius={20}
          depth={25}
          count={4500}
          factor={2}
          saturation={0}
          fade
          speed={0.4}
        />

        <Sparkles
          count={900}
          scale={[16, 15, 16]}
          size={1.5}
          speed={0.4}
        />
      </group>

      <group ref={group}>
        <Float
          speed={1.4}
          rotationIntensity={0.15}
          floatIntensity={0.5}
        >
          <group ref={core}>
            <Icosahedron args={[1.15, 5]}>
              <meshPhysicalMaterial
                color="#ffffff"
                metalness={1}
                roughness={0.08}
                clearcoat={1}
                clearcoatRoughness={0.03}
                emissive="#151515"
                emissiveIntensity={0.8}
              />
            </Icosahedron>

            <Icosahedron args={[1.23, 2]}>
              <meshBasicMaterial
                color="#ffffff"
                wireframe
                transparent
                opacity={0.3}
              />
            </Icosahedron>
          </group>
        </Float>

        <group ref={innerCore}>
          <Icosahedron args={[0.48, 2]}>
            <meshBasicMaterial
              color="#ffffff"
              wireframe
              transparent
              opacity={0.7}
            />
          </Icosahedron>

          <mesh>
            <sphereGeometry
              args={[0.14, 32, 32]}
            />

            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        <group ref={rings}>
          {[1.9, 2.35, 2.8, 3.25, 3.7].map(
            (radius, index) => (
              <Torus
                key={radius}
                args={[
                  radius,
                  0.009,
                  12,
                  180,
                ]}
                rotation={[
                  index * 0.48,
                  index * 0.32,
                  index * 0.25,
                ]}
              >
                <meshBasicMaterial
                  color="#ffffff"
                  transparent
                  opacity={
                    0.22 - index * 0.025
                  }
                />
              </Torus>
            )
          )}
        </group>

        <Text
          position={[2.8, 1.8, 0]}
          fontSize={0.16}
          color="white"
          fillOpacity={0.35}
        >
          AI
        </Text>

        <Text
          position={[-3, -1.5, 0]}
          fontSize={0.13}
          color="white"
          fillOpacity={0.3}
        >
          ML
        </Text>
      </group>
    </>
  );
}

/* =========================================================
   THREE SCENE
========================================================= */

function ImmersiveScene() {
  return (
    <div className="three-background">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <color
          attach="background"
          args={["#020202"]}
        />

        <fog
          attach="fog"
          args={[
            "#020202",
            5,
            26,
          ]}
        />

        <ambientLight intensity={0.35} />

        <pointLight
          position={[5, 5, 6]}
          intensity={18}
          distance={20}
        />

        <pointLight
          position={[-5, -4, 3]}
          intensity={10}
          distance={18}
        />

        <CinematicCore />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}

/* =========================================================
   LOADING
========================================================= */

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] =
    useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((current) => {
        const next =
          current +
          Math.random() * 14;

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            onComplete();
          }, 450);

          return 100;
        }

        return next;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`loading-screen ${
        progress >= 100
          ? "loaded"
          : ""
      }`}
    >
      <div className="loader-content">
        <div className="loader-brand">
          CHANDU<span>.</span>
        </div>

        <div className="loader-title">
          IMMERSIVE
          <br />
          AI EXPERIENCE
        </div>

        <div className="loader-bottom">
          <span>
            INITIALIZING SYSTEM
          </span>

          <span>
            {Math.floor(progress)}%
          </span>
        </div>

        <div className="loader-line">
          <div
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   NAVIGATION
========================================================= */

function Navigation() {
  const [active, setActive] =
    useState("HOME");

  const goTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  useEffect(() => {
    const ids = [
      "home",
      "about",
      "skills",
      "projects",
      "journey",
      "contact",
    ];

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(
                entry.target.id.toUpperCase()
              );
            }
          });
        },
        {
          threshold: 0.35,
        }
      );

    ids.forEach((id) => {
      const element =
        document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <button
        className="brand"
        onClick={() => goTo("home")}
      >
        CHANDU<span>.</span>
      </button>

      <nav>
        {[
          ["ABOUT", "about"],
          ["SKILLS", "skills"],
          ["PROJECTS", "projects"],
          ["JOURNEY", "journey"],
          ["CONTACT", "contact"],
        ].map(([label, id]) => (
          <button
            key={id}
            onClick={() => goTo(id)}
            className={
              active === label
                ? "active"
                : ""
            }
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="nav-status">
        <span />
        SYSTEM ONLINE
      </div>
    </header>
  );
}

/* =========================================================
   CURSOR
========================================================= */

function CustomCursor() {
  const cursor = useRef();
  const follower = useRef();

  useEffect(() => {
    const move = (event) => {
      if (cursor.current) {
        cursor.current.style.left =
          `${event.clientX}px`;

        cursor.current.style.top =
          `${event.clientY}px`;
      }

      if (follower.current) {
        follower.current.style.left =
          `${event.clientX}px`;

        follower.current.style.top =
          `${event.clientY}px`;
      }
    };

    window.addEventListener(
      "mousemove",
      move
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        move
      );
    };
  }, []);

  return (
    <>
      <div
        ref={cursor}
        className="custom-cursor"
      />

      <div
        ref={follower}
        className="cursor-follower"
      />
    </>
  );
}

/* =========================================================
   HERO
========================================================= */

function Hero() {
  return (
    <section
      id="home"
      className="immersive-section hero"
    >
      <div className="hero-overlay">
        <div className="hero-kicker">
          AI / MACHINE LEARNING
          <span>×</span>
          CREATIVE TECHNOLOGY
        </div>

        <h1 className="hero-title">
          <span>CHANDU</span>

          <span className="outline">
            IMMERSIVE
          </span>

          <span>AI.</span>
        </h1>

        <div className="hero-meta">
          <p>
            AI & ML developer creating
            intelligent systems,
            experimental interfaces
            and immersive digital
            experiences.
          </p>

          <button
            className="circle-button"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            ↓
          </button>
        </div>
      </div>

      <div className="hero-corner left">
        01 / 06
      </div>

      <div className="hero-corner right">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT
========================================================= */

function About() {
  return (
    <section
      id="about"
      className="immersive-section content-section"
    >
      <div className="section-number">
        01
      </div>

      <div className="section-copy">
        <p className="eyebrow">
          THE HUMAN BEHIND THE CODE
        </p>

        <h2>
          CURIOUS.
          <br />
          CREATIVE.
          <br />
          CONSTANTLY
          <br />
          EVOLVING.
        </h2>

        <div className="about-grid reveal">
          <p className="lead">
            I believe technology
            should not only work.
            It should create an
            experience.
          </p>

          <p>
            I am a B.Tech CSE
            student specializing
            in Artificial
            Intelligence &
            Machine Learning.
            <br />
            <br />
            I enjoy turning ideas
            into practical AI
            applications while
            exploring modern
            frontend experiences,
            data analytics and
            generative AI.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SKILLS
========================================================= */

function Skills() {
  const skills = [
    "Python",
    "Machine Learning",
    "Generative AI",
    "React",
    "JavaScript",
    "Three.js",
    "NLP",
    "Data Analytics",
    "Flask",
    "TensorFlow",
    "PyTorch",
    "Git & GitHub",
  ];

  return (
    <section
      id="skills"
      className="immersive-section content-section"
    >
      <div className="section-number">
        02
      </div>

      <div className="section-copy">
        <p className="eyebrow">
          TECHNOLOGY STACK
        </p>

        <h2>
          TOOLS
          <br />
          FOR
          <br />
          CREATION.
        </h2>

        <div className="skill-cloud reveal">
          {skills.map(
            (skill, index) => (
              <div
                className="skill-pill"
                key={skill}
              >
                <span>
                  {String(
                    index + 1
                  ).padStart(2, "0")}
                </span>

                {skill}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PROJECT ORB
========================================================= */

function ProjectOrb() {
  return (
    <div className="project-orb">
      <div />
    </div>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({
  project,
  onOpen,
}) {
  const card = useRef();

  const handleMove = (event) => {
    if (!card.current) return;

    const rect =
      card.current.getBoundingClientRect();

    const x =
      event.clientX - rect.left;

    const y =
      event.clientY - rect.top;

    const rotateX =
      ((y -
        rect.height / 2) /
        rect.height) *
      -9;

    const rotateY =
      ((x -
        rect.width / 2) /
        rect.width) *
      9;

    card.current.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
      scale(1.015)
    `;
  };

  const handleLeave = () => {
    if (card.current) {
      card.current.style.transform =
        "";
    }
  };

  return (
    <article
      ref={card}
      className="project-card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="project-top">
        <span>{project.number}</span>
        <span>{project.tag}</span>
      </div>

      <ProjectOrb />

      <h3>{project.title}</h3>

      <p>{project.short}</p>

      <button
        className="project-arrow"
        onClick={() => onOpen(project)}
      >
        VIEW PROJECT ↗
      </button>
    </article>
  );
}

/* =========================================================
   PROJECTS
========================================================= */

function Projects({ onOpen }) {
  return (
    <section
      id="projects"
      className="immersive-section projects-section"
    >
      <div className="section-number">
        03
      </div>

      <div className="section-copy">
        <p className="eyebrow">
          SELECTED EXPERIMENTS
        </p>

        <h2>
          BUILT
          <br />
          TO
          <br />
          EXPLORE.
        </h2>

        <div className="projects-grid">
          {PROJECTS.map(
            (project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={onOpen}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   JOURNEY
========================================================= */

function Journey() {
  const items = [
    [
      "01",
      "LEARN",
      "Building strong foundations in programming, AI and machine learning.",
    ],
    [
      "02",
      "BUILD",
      "Turning concepts into practical applications and projects.",
    ],
    [
      "03",
      "EXPERIMENT",
      "Exploring generative AI, immersive interfaces and emerging technologies.",
    ],
    [
      "04",
      "EVOLVE",
      "Continuously improving through projects, experimentation and learning.",
    ],
  ];

  return (
    <section
      id="journey"
      className="immersive-section content-section"
    >
      <div className="section-number">
        04
      </div>

      <div className="section-copy">
        <p className="eyebrow">
          THE PROCESS
        </p>

        <h2>
          LEARN.
          <br />
          BUILD.
          <br />
          EVOLVE.
        </h2>

        <div className="timeline reveal">
          {items.map(
            ([number, title, text]) => (
              <div
                className="timeline-row"
                key={number}
              >
                <span>{number}</span>

                <strong>
                  {title}
                </strong>

                <p>{text}</p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT
========================================================= */

function Contact() {
  return (
    <section
      id="contact"
      className="immersive-section contact-section"
    >
      <div className="section-number">
        05
      </div>

      <div className="contact-content">
        <p className="eyebrow">
          START A CONVERSATION
        </p>

        <h2>
          LET'S
          <br />
          BUILD
          <br />
          <span>
            SOMETHING
            <br />
            DIFFERENT.
          </span>
        </h2>

        <p className="contact-text">
          Have an idea, project or
          opportunity?
          <br />
          Let's turn it into
          something intelligent.
        </p>

        <div className="contact-links">
          <a href="mailto:your-email@example.com">
            EMAIL ↗
          </a>

          <a
            href="https://github.com/pundlachandu1703"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>
        </div>
      </div>

      <footer>
        © 2026 CHANDU
        <span> · </span>
        IMMERSIVE AI PORTFOLIO
      </footer>
    </section>
  );
}

/* =========================================================
   PROJECT DETAIL
========================================================= */

function ProjectDetail({
  project,
  onClose,
}) {
  const page = useRef();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const context = gsap.context(() => {
      gsap.from(".detail-back", {
        y: -25,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });

      gsap.from(".detail-number", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power4.out",
      });

      gsap.from(".detail-title", {
        y: 120,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: "power4.out",
      });

      gsap.from(".detail-description", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".detail-panel", {
        y: 80,
        opacity: 0,
        duration: 0.9,
        delay: 0.35,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".detail-orbit", {
        scale: 0.5,
        opacity: 0,
        rotation: -90,
        duration: 1.2,
        delay: 0.1,
        ease: "power4.out",
      });
    }, page);

    return () => {
      document.body.style.overflow =
        "";

      context.revert();
    };
  }, []);

  const handleClose = () => {
    gsap.to(page.current, {
      opacity: 0,
      scale: 0.98,
      duration: 0.45,
      ease: "power2.inOut",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={page}
      className="project-detail"
    >
      <div className="detail-grid-bg" />

      <div className="detail-noise" />

      <button
        className="detail-back"
        onClick={handleClose}
      >
        ← BACK TO PROJECTS
      </button>

      <div className="detail-counter">
        PROJECT {project.number} / 04
      </div>

      <div className="detail-content">
        <div className="detail-number">
          {project.number}
        </div>

        <div className="detail-tag">
          {project.tag}
        </div>

        <h1 className="detail-title">
          {project.title}
        </h1>

        <p className="detail-description">
          {project.description}
        </p>

        <div className="detail-actions">
          {project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>
          )}

          {project.demo !== "#" && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>

      <div className="detail-visual">
        <div className="detail-orbit">
          <div className="detail-orbit-ring ring-one" />
          <div className="detail-orbit-ring ring-two" />
          <div className="detail-orbit-ring ring-three" />

          <div className="detail-core">
            <span />
          </div>

          <div className="detail-orbit-label">
            AI
          </div>
        </div>
      </div>

      <div className="detail-bottom">
        <div className="detail-panel">
          <span className="detail-panel-label">
            TECHNOLOGIES
          </span>

          <div className="tech-list">
            {project.technologies.map(
              (tech) => (
                <span key={tech}>
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        <div className="detail-panel">
          <span className="detail-panel-label">
            CORE FEATURES
          </span>

          <ul>
            {project.features.map(
              (feature) => (
                <li key={feature}>
                  {feature}
                </li>
              )
            )}
          </ul>
        </div>
      </div>

      <style>{`
        .project-detail {
          position: fixed;
          inset: 0;
          z-index: 1000;
          overflow-y: auto;
          overflow-x: hidden;
          background: #020202;
          color: #fff;
          font-family: "Inter", sans-serif;
        }

        .detail-grid-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.12;
          background-image:
            linear-gradient(
              rgba(255,255,255,.08) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255,255,255,.08) 1px,
              transparent 1px
            );
          background-size: 70px 70px;
          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 90%
          );
        }

        .detail-noise {
          position: fixed;
          inset: -50%;
          pointer-events: none;
          opacity: .025;
          z-index: 3;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .detail-back {
          position: fixed;
          top: 32px;
          left: 40px;
          z-index: 20;

          padding: 12px 18px;

          border: 1px solid rgba(255,255,255,.18);

          background: rgba(0,0,0,.35);

          backdrop-filter: blur(15px);

          font-size: 9px;
          font-weight: 700;
          letter-spacing: .16em;

          color: rgba(255,255,255,.65);

          transition:
            background .3s ease,
            color .3s ease,
            transform .3s ease;
        }

        .detail-back:hover {
          background: #fff;
          color: #000;
          transform: translateX(-4px);
        }

        .detail-counter {
          position: fixed;
          top: 42px;
          right: 40px;
          z-index: 20;

          font-size: 8px;
          letter-spacing: .18em;
          color: rgba(255,255,255,.3);
        }

        .detail-content {
          position: relative;
          z-index: 10;

          width: min(1300px, 100%);
          min-height: 100vh;

          padding:
            150px
            8vw
            100px;

          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .detail-number {
          font-family: "Space Grotesk", sans-serif;
          font-size: 12px;
          letter-spacing: .2em;
          color: rgba(255,255,255,.3);
        }

        .detail-tag {
          margin-top: 22px;

          font-size: 9px;
          font-weight: 700;
          letter-spacing: .22em;

          color: rgba(255,255,255,.45);
        }

        .detail-title {
          max-width: 900px;
          margin-top: 25px;

          font-family: "Space Grotesk", sans-serif;

          font-size: clamp(
            60px,
            9vw,
            145px
          );

          line-height: .78;

          letter-spacing: -.075em;

          text-transform: uppercase;
        }

        .detail-description {
          max-width: 550px;
          margin-top: 45px;

          font-size: 13px;
          line-height: 1.9;

          color: rgba(255,255,255,.5);
        }

        .detail-actions {
          display: flex;
          gap: 10px;
          margin-top: 35px;
        }

        .detail-actions a {
          padding: 14px 22px;

          border: 1px solid rgba(255,255,255,.22);

          font-size: 9px;
          font-weight: 700;
          letter-spacing: .16em;

          transition:
            background .3s ease,
            color .3s ease,
            transform .3s ease;
        }

        .detail-actions a:hover {
          background: #fff;
          color: #000;
          transform: translateY(-4px);
        }

        .detail-visual {
          position: absolute;

          top: 50%;
          right: 8vw;

          width: 430px;
          height: 430px;

          transform: translateY(-50%);

          display: grid;
          place-items: center;

          pointer-events: none;
        }

        .detail-orbit {
          position: relative;

          width: 320px;
          height: 320px;

          display: grid;
          place-items: center;

          animation: detailFloat 5s ease-in-out infinite;
        }

        @keyframes detailFloat {
          0%,100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-16px);
          }
        }

        .detail-orbit-ring {
          position: absolute;

          width: 100%;
          height: 100%;

          border: 1px solid rgba(255,255,255,.18);

          border-radius: 50%;
        }

        .ring-one {
          transform: rotateX(65deg);
          animation: ringRotateOne 7s linear infinite;
        }

        .ring-two {
          transform: rotateY(65deg);
          animation: ringRotateTwo 9s linear infinite reverse;
        }

        .ring-three {
          transform: rotateZ(35deg) rotateX(65deg);
          animation: ringRotateThree 11s linear infinite;
        }

        @keyframes ringRotateOne {
          from {
            transform:
              rotateX(65deg)
              rotateZ(0deg);
          }

          to {
            transform:
              rotateX(65deg)
              rotateZ(360deg);
          }
        }

        @keyframes ringRotateTwo {
          from {
            transform:
              rotateY(65deg)
              rotateZ(0deg);
          }

          to {
            transform:
              rotateY(65deg)
              rotateZ(360deg);
          }
        }

        @keyframes ringRotateThree {
          from {
            transform:
              rotateZ(35deg)
              rotateX(65deg)
              rotateY(0deg);
          }

          to {
            transform:
              rotateZ(35deg)
              rotateX(65deg)
              rotateY(360deg);
          }
        }

        .detail-core {
          width: 100px;
          height: 100px;

          border: 1px solid rgba(255,255,255,.45);

          border-radius: 50%;

          display: grid;
          place-items: center;

          box-shadow:
            0 0 35px rgba(255,255,255,.15),
            inset 0 0 30px rgba(255,255,255,.08);

          animation:
            detailPulse 2.5s
            ease-in-out
            infinite;
        }

        .detail-core span {
          width: 24px;
          height: 24px;

          border-radius: 50%;

          background: #fff;

          box-shadow:
            0 0 25px rgba(255,255,255,.9),
            0 0 80px rgba(255,255,255,.4);
        }

        @keyframes detailPulse {
          0%,100% {
            transform: scale(.92);
          }

          50% {
            transform: scale(1.08);
          }
        }

        .detail-orbit-label {
          position: absolute;

          right: 5px;
          top: 45px;

          font-family: "Space Grotesk", sans-serif;

          font-size: 11px;
          letter-spacing: .2em;

          color: rgba(255,255,255,.4);
        }

        .detail-bottom {
          position: relative;
          z-index: 10;

          display: grid;

          grid-template-columns:
            1fr 1fr;

          gap: 20px;

          width: min(1100px, 84vw);

          margin:
            0 auto
            80px;
        }

        .detail-panel {
          padding: 25px;

          border:
            1px solid
            rgba(255,255,255,.12);

          background:
            rgba(255,255,255,.025);
        }

        .detail-panel-label {
          display: block;

          margin-bottom: 20px;

          font-size: 8px;
          font-weight: 700;

          letter-spacing: .2em;

          color: rgba(255,255,255,.3);
        }

        .tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-list span {
          padding:
            9px 13px;

          border:
            1px solid
            rgba(255,255,255,.12);

          border-radius: 50px;

          font-size: 9px;

          color:
            rgba(255,255,255,.65);
        }

        .detail-panel ul {
          margin: 0;
          padding-left: 18px;

          color:
            rgba(255,255,255,.5);
        }

        .detail-panel li {
          margin-bottom: 9px;

          font-size: 10px;
          line-height: 1.6;
        }

        @media (max-width: 1000px) {
          .detail-visual {
            opacity: .2;
            right: -80px;
          }

          .detail-content {
            padding-right: 24px;
          }
        }

        @media (max-width: 700px) {
          .detail-back {
            top: 20px;
            left: 20px;
          }

          .detail-counter {
            top: 30px;
            right: 20px;
          }

          .detail-content {
            min-height: auto;
            padding:
              120px
              24px
              60px;
          }

          .detail-title {
            font-size: 16vw;
          }

          .detail-description {
            margin-top: 30px;
            font-size: 11px;
          }

          .detail-visual {
            position: relative;
            top: auto;
            right: auto;

            width: 100%;
            height: 300px;

            transform: none;

            opacity: 1;
          }

          .detail-orbit {
            width: 230px;
            height: 230px;
          }

          .detail-core {
            width: 75px;
            height: 75px;
          }

          .detail-core span {
            width: 18px;
            height: 18px;
          }

          .detail-bottom {
            grid-template-columns: 1fr;

            width:
              calc(100% - 48px);

            margin-bottom: 50px;
          }
        }
      `}</style>
    </div>
  );
}

/* =========================================================
   SCROLL ENGINE
========================================================= */

function ScrollEngine() {
  useEffect(() => {
    const updateProgress = () => {
      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      scrollProgress =
        max > 0
          ? THREE.MathUtils.clamp(
              window.scrollY / max,
              0,
              1
            )
          : 0;
    };

    updateProgress();

    window.addEventListener(
      "scroll",
      updateProgress,
      {
        passive: true,
      }
    );

    const context =
      gsap.context(() => {
        const intro =
          gsap.timeline();

        intro
          .from(".hero-kicker", {
            y: 35,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          })
          .from(
            ".hero-title span",
            {
              y: 160,
              opacity: 0,
              stagger: 0.12,
              duration: 1.1,
              ease: "power4.out",
            },
            "-=0.3"
          )
          .from(
            ".hero-meta",
            {
              y: 45,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.5"
          );

        gsap.to(".hero-title", {
          y: -180,
          scale: 0.55,
          opacity: 0.05,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.to(".hero-kicker", {
          y: -100,
          opacity: 0,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "70% top",
            scrub: 1,
          },
        });

        gsap.to(".hero-meta", {
          y: 100,
          opacity: 0,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "80% top",
            scrub: 1,
          },
        });

        gsap.utils
          .toArray(".section-copy h2")
          .forEach((heading) => {
            gsap.from(heading, {
              y: 110,
              opacity: 0,
              duration: 1.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 84%",
                once: true,
              },
            });
          });

        gsap.utils
          .toArray(
            ".reveal:not(.project-card)"
          )
          .forEach((element) => {
            gsap.from(element, {
              y: 80,
              opacity: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          });

        gsap.utils
          .toArray(".skill-pill")
          .forEach(
            (skill, index) => {
              gsap.from(skill, {
                scale: 0.65,
                opacity: 0,
                duration: 0.55,
                delay: index * 0.045,
                ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: ".skill-cloud",
                  start: "top 82%",
                  once: true,
                },
              });
            }
          );

        gsap.utils
          .toArray(".project-card")
          .forEach(
            (card, index) => {
              gsap.from(card, {
                y: 100,
                opacity: 0,
                rotateX: 12,
                duration: 0.9,
                delay: index * 0.1,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: ".projects-grid",
                  start: "top 85%",
                  once: true,
                },
              });
            }
          );

        gsap.utils
          .toArray(".timeline-row")
          .forEach(
            (row, index) => {
              gsap.from(row, {
                x: 80,
                opacity: 0,
                duration: 0.8,
                delay: index * 0.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 90%",
                  once: true,
                },
              });
            }
          );

        gsap.from(".contact-content", {
          y: 120,
          scale: 0.9,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 70%",
            once: true,
          },
        });

        ScrollTrigger.refresh();
      });

    return () => {
      window.removeEventListener(
        "scroll",
        updateProgress
      );

      context.revert();
    };
  }, []);

  return null;
}

/* =========================================================
   SCROLL INDICATOR
========================================================= */

function ScrollIndicator() {
  const [progress, setProgress] =
    useState(0);

  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        max > 0
          ? (window.scrollY / max) * 100
          : 0
      );
    };

    window.addEventListener(
      "scroll",
      update,
      {
        passive: true,
      }
    );

    update();

    return () =>
      window.removeEventListener(
        "scroll",
        update
      );
  }, []);

  return (
    <div className="scroll-indicator">
      <div
        className="scroll-indicator-fill"
        style={{
          height: `${progress}%`,
        }}
      />
    </div>
  );
}

/* =========================================================
   APP
========================================================= */

function App() {
  const [loading, setLoading] =
    useState(true);

  const [selectedProject, setSelectedProject] =
    useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);

    setTimeout(() => {
      document
        .getElementById("projects")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 50);
  };

  return (
    <div className="site immersive-site">
      {loading && (
        <LoadingScreen
          onComplete={() =>
            setLoading(false)
          }
        />
      )}

      <ImmersiveScene />

      <div className="noise" />

      <CustomCursor />

      <ScrollIndicator />

      <Navigation />

      <ScrollEngine />

      <main>
        <Hero />

        <About />

        <Skills />

        <Projects
          onOpen={openProject}
        />

        <Journey />

        <Contact />
      </main>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </div>
  );
}

export default App;
