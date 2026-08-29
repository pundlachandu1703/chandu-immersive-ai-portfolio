import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars, TorusKnot, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Scene() {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.18,
      0.03
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.12,
      0.03
    );
  });

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 8, 20]} />

      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 5]} intensity={12} distance={12} />
      <pointLight position={[-4, -2, 2]} intensity={7} distance={10} />

      <Stars radius={35} depth={25} count={1800} factor={1.6} saturation={0} fade speed={0.4} />
      <Sparkles count={120} scale={[9, 6, 9]} size={1.5} speed={0.35} />

      <Float speed={1.4} rotationIntensity={0.45} floatIntensity={1.1}>
        <group ref={group}>
          <TorusKnot args={[1.15, 0.28, 160, 24]} position={[0, 0, 0]}>
            <meshStandardMaterial
              color="#d9d9d9"
              metalness={0.9}
              roughness={0.18}
              emissive="#202020"
              emissiveIntensity={0.4}
            />
          </TorusKnot>

          <mesh position={[0, 0, 0]} scale={0.58}>
            <icosahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              color="#111111"
              metalness={1}
              roughness={0.1}
              wireframe
            />
          </mesh>
        </group>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </>
  );
}

function Section({ number, eyebrow, title, children, dark = false }) {
  return (
    <section className={`content-section ${dark ? "section-dark" : ""}`}>
      <div className="section-number">{number}</div>
      <div className="section-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

function App() {
  const page = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker", { y: 30, opacity: 0, duration: 1, ease: "power3.out" });
      gsap.from(".hero-title span", {
        y: 120,
        opacity: 0,
        duration: 1.25,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.from(".hero-meta", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.65,
        ease: "power3.out",
      });

      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".project-card").forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          rotateX: 10,
          duration: 0.9,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, page);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={page} className="site">
      <div className="noise" />
      <header className="nav">
        <button className="brand" onClick={() => scrollTo("home")}>CHANDU<span>.</span></button>
        <nav>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("skills")}>Skills</button>
          <button onClick={() => scrollTo("projects")}>Projects</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <div className="nav-status"><span /> AVAILABLE</div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-scene">
            <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 2]}>
              <Scene />
            </Canvas>
          </div>

          <div className="hero-overlay">
            <div className="hero-kicker">AI / ML ENGINEER · CREATIVE DEVELOPER</div>
            <h1 className="hero-title">
              <span>CHANDU</span>
              <span className="outline">BEYOND</span>
              <span>CODE.</span>
            </h1>
            <div className="hero-meta">
              <p>Building intelligent systems and immersive digital experiences.</p>
              <button className="circle-button" onClick={() => scrollTo("about")}>↓</button>
            </div>
          </div>

          <div className="hero-corner left">01 — 06</div>
          <div className="hero-corner right">SCROLL TO EXPLORE</div>
        </section>

        <Section number="01" eyebrow="WHO I AM" title="I BUILD WITH CURIOSITY.">
          <div className="reveal about-grid">
            <p className="lead">
              I’m an AI & ML-focused developer who enjoys turning ideas into useful,
              interactive products.
            </p>
            <p>
              My work sits at the intersection of Python, machine learning,
              generative AI, web development and clean user experiences. This
              portfolio is designed as an experiment in combining technology with
              visual storytelling.
            </p>
          </div>
        </Section>

        <Section number="02" eyebrow="TOOLKIT" title="SKILLS THAT MOVE IDEAS.">
          <div id="skills" className="reveal skill-cloud">
            {["Python", "Machine Learning", "Generative AI", "React", "JavaScript", "Three.js", "NLP", "Data Analytics", "Git & GitHub"].map((skill, i) => (
              <div className="skill-pill" key={skill}>
                <span>0{i + 1}</span>{skill}
              </div>
            ))}
          </div>
        </Section>

        <section id="projects" className="projects-section section-dark">
          <div className="section-number">03</div>
          <div className="section-copy">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>PROJECTS IN MOTION.</h2>
            <div className="projects-grid">
              {[
                ["01", "AI Interview Coach", "AI-powered interview practice and feedback experience."],
                ["02", "NEXUS AI", "A document intelligence experience built around retrieval and AI."],
                ["03", "Smart Notes", "A focused note-taking application with intelligent assistance."],
                ["04", "TaskFlow", "A modern project management experience for teams and tasks."],
              ].map(([no, name, desc]) => (
                <article className="project-card" key={name}>
                  <div className="project-top"><span>{no}</span><span>VIEW ↗</span></div>
                  <div className="project-shape" />
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Section number="04" eyebrow="JOURNEY" title="LEARN. BUILD. REPEAT.">
          <div className="reveal timeline">
            {[
              ["01", "LEARNING", "Strengthening foundations in AI, ML and software development."],
              ["02", "BUILDING", "Turning concepts into practical projects and experiments."],
              ["03", "SHARING", "Documenting work, publishing projects and improving every iteration."],
            ].map(([no, title, text]) => (
              <div className="timeline-row" key={no}>
                <span>{no}</span>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className="contact-section">
          <div className="section-number">05</div>
          <div className="contact-content">
            <p className="eyebrow">LET’S CREATE</p>
            <h2>BUILD SOMETHING<br /><span>INTELLIGENT.</span></h2>
            <p className="contact-text">Have an idea, opportunity or project? Let’s turn it into something real.</p>
            <div className="contact-links">
              <a href="mailto:your-email@example.com">EMAIL ↗</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB ↗</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            </div>
          </div>
          <footer>© 2026 CHANDU · IMMERSIVE AI PORTFOLIO</footer>
        </section>
      </main>
    </div>
  );
}

export default App;