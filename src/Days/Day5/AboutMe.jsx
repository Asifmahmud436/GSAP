import { useRef, useLayoutEffect, useState, useEffect, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

const KnightModel = lazy(() => import("../Day9/KnightModel"));
const Environment = lazy(() => import("../Day9/Environment"));
import { FaArrowDown } from "react-icons/fa";
import ScrollSmoother from "gsap/ScrollSmoother";
import {
  Brain,
  Cloud,
  Database,
  GraduationCap,
  MapPin,
  Server,
} from "lucide-react";

gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother);

function SkillTag({ icon, label, roundedIcon }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-light text-[#d8d8d8]">
      {icon ? (
        <img
          src={icon}
          alt=""
          className={`h-4 w-4 shrink-0 ${roundedIcon ? "rounded-sm" : ""}`}
        />
      ) : null}
      {label}
    </span>
  );
}

function SkillGroup({ title, icon: Icon, children }) {
  return (
    <section className="border-b border-white/10 pb-6 last:border-b-0">
      <h3 className="mb-3 flex items-center gap-2 font-[Syncopate] text-xs uppercase tracking-[0.2em] text-white">
        <Icon className="h-4 w-4 text-green-400" strokeWidth={1.75} />
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </section>
  );
}

function AboutMe() {
  const [showKnight, setShowKnight] = useState(false);
  const [showEnvironment, setShowEnvironment] = useState(false);
  const knightHostRef = useRef(null);
  const envSectionRef = useRef(null);
  const hireSectionRef = useRef(null);
  const headerRef = useRef();
  const pRef = useRef();
  const containerRef = useRef();
  const aiRef = useRef();
  const imgRef1 = useRef();
  const imgRef2 = useRef();
  const imgRef3 = useRef();
  const iconRef = useRef();
  const smoothWrapperRef = useRef();
  const smoothContentRef = useRef();

  useEffect(() => {
    const knightEl = knightHostRef.current;
    if (!knightEl) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShowKnight(true);
      },
      { rootMargin: "120px" }
    );
    obs.observe(knightEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const envEl = envSectionRef.current;
    if (!envEl) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShowEnvironment(true);
      },
      { rootMargin: "200px" }
    );
    obs.observe(envEl);
    return () => obs.disconnect();
  }, []);

  useLayoutEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: smoothWrapperRef.current,
      content: smoothContentRef.current,
      smooth: 1.5,
      effects: true,
    });

    const splitText = new SplitText(headerRef.current, { type: "words" });
    const myText = splitText.words;
    const splitText2 = new SplitText(pRef.current, { type: "chars" });
    const myText2 = splitText2.chars;
    const tl = gsap.timeline();

    tl.from(myText, {
      yPercent: 130,
      stagger: 0.2,
      ease: "power1.out",
      delay: 2,
      scrollTrigger: {
        trigger: containerRef.current,
        toggleActions: "play none none reverse",
        start: "top center",
      },
    })
      .from(myText2, {
        opacity: 0,
        duration: 2,
      })
      .to(myText2, {
        css: {
          color: "lime",
          fontWeight: 900,
        },
        stagger: 0.1,
        delay: 1,
      });

    const pinnedSections = gsap.utils.toArray(".meSection-pin");

    pinnedSections.forEach((section, index) => {
      const isLastPinned = index === pinnedSections.length - 1;
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: isLastPinned ? "+=120%" : "+=50000",
        pin: true,
        pinSpacing: isLastPinned,
        anticipatePin: 1,
      });
    });

    const hireEl = hireSectionRef.current;
    if (hireEl) {
      ScrollTrigger.create({
        trigger: hireEl,
        start: "top top",
        end: () =>
          `+=${Math.max(hireEl.scrollHeight - window.innerHeight, window.innerHeight * 0.25)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());

    gsap.fromTo(iconRef.current, { y: 0 }, { y: -10, repeat: -1, yoyo: true });

    gsap.fromTo(
      aiRef.current,
      { xPercent: +100 },
      {
        xPercent: -120,
        duration: 12,
        scrollTrigger: {
          trigger: aiRef.current,
          start: "top bottom",
        },
      }
    );

    gsap.fromTo(
      imgRef1.current,
      { y: 0 },
      {
        y: -100,
        scrollTrigger: {
          trigger: imgRef1.current,
          start: "top top",
          end: "+=500",
          scrub: true,
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      imgRef3.current,
      { y: 0 },
      {
        y: -100,
        scrollTrigger: {
          trigger: imgRef3.current,
          start: "top bottom",
          end: "+=500",
          scrub: true,
          toggleActions: "play none none reverse",
        },
      }
    );
    gsap.fromTo(
      imgRef2.current,
      { y: 0 },
      {
        y: -100,
        scrollTrigger: {
          trigger: imgRef2.current,
          start: "top top",
          end: "+=500",
          scrub: true,
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      if (splitText) splitText.revert();
      if (smoother) smoother.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div id="smooth-wrapper" ref={smoothWrapperRef}>
      <div id="smooth-content" ref={smoothContentRef}>
        <div
          className="w-full overflow-hidden min-h-screen font-[Syncopate] bg-black px-4 py-6 md:px-6 md:py-8 flex flex-col lg:flex-row lg:items-center lg:justify-center gap-8 lg:gap-10 xl:gap-14 max-w-6xl xl:max-w-7xl mx-auto meSection-pin"
          ref={containerRef}
        >
          <div className="w-full lg:w-[44%] lg:max-w-[520px] shrink-0 mb-4 lg:mb-0">
            <div
              className="uppercase font-semibold text-white w-full"
              ref={headerRef}
            >
              <div className="text-base md:text-lg leading-none">I am</div>
              <div className="leading-[1.05] text-white uppercase font-bold text-[1.75rem] sm:text-[2.25rem] md:text-[3rem] lg:text-[4rem] xl:text-[4.25rem] overflow-hidden w-full">
                Asif Mahmud
              </div>
            </div>

            <div className="w-full mt-3 md:mt-4">
              <div
                className="text-white w-full max-w-2xl text-sm sm:text-base font-light leading-snug overflow-hidden font-[Montserrat]"
                ref={pRef}
              >
                I am an AI and backend engineer with production experience
                building real-time voice and LLM systems in Python, FastAPI,
                Django, WebSockets, and cloud deploys. I have shipped live
                speech-to-text, translation, and voice synthesis pipelines, plus
                REST and LLM orchestration at scale. On the frontend I care about
                motion and clarity (React, GSAP). I like products that feel
                polished and systems that stay reliable under load.
              </div>
              <p className="mt-3 mb-0 text-white text-sm sm:text-base leading-snug">
                You can move the knight on the right side. <br /> Scroll Below
                to see what can i do for you{" "}
                <FaArrowDown
                  className="text-shadow-white mt-2 text-2xl sm:text-3xl"
                  ref={iconRef}
                />
              </p>
            </div>
          </div>
          <div
            className="w-full lg:w-[50%] lg:max-w-[620px] shrink-0 lg:flex lg:flex-col lg:justify-center h-[300px] sm:h-[360px] lg:h-[min(64vh,580px)]"
            ref={knightHostRef}
          >
            {showKnight ? (
              <Suspense
                fallback={
                  <div className="h-full min-h-[300px] bg-black flex items-center justify-center text-white/70 text-sm">
                    Loading knight…
                  </div>
                }
              >
                <KnightModel />
              </Suspense>
            ) : (
              <div className="h-full min-h-[300px] bg-black" />
            )}
            <p className="text-white text-center text-xs sm:text-sm mt-2 opacity-80">
              Use mouse to interact
            </p>
          </div>
        </div>

        <div className="rounded-lg w-full overflow-hidden min-h-screen font-[Syncopate] bg-white px-4 md:p-8 justify-between meSection-pin">
          <h1 className="text-xl sm:text-2xl">AI integrated apps</h1>
          <div className="relative bg-white">
            <div
              className="w-max absolute text-black top-1/2 left-0 transform -translate-y-1/2 text-4xl sm:text-6xl md:text-8xl font-[Montserrat] uppercase z-0 font-bold whitespace-nowrap"
              ref={aiRef}
            >
              These are my fullstack and AI integrated Apps
            </div>

            <div className="relative z-10 pt-[70px] px-2 sm:px-8">
              <div className="flex justify-around flex-col lg:flex-row gap-8">
                <a
                  href="https://bracademic.netlify.app/"
                  target="_blank"
                  className="mx-auto"
                  rel="noreferrer"
                >
                  <div className="w-full sm:w-[400px] md:w-[500px] lg:w-[600px] h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] border border-black overflow-hidden">
                    <img
                      src="./project1.png"
                      alt="project 1"
                      className="w-full h-full object-cover"
                      ref={imgRef1}
                    />
                  </div>
                </a>

                <a
                  href="https://aisalescoach.netlify.app/"
                  target="_blank"
                  className="mx-auto"
                  rel="noreferrer"
                >
                  <div className="w-full sm:w-[400px] md:w-[500px] lg:w-[600px] h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] border border-black overflow-hidden">
                    <img
                      src="./project2.png"
                      alt="project 1"
                      className="w-full h-full object-cover"
                      ref={imgRef2}
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={envSectionRef}
          className="rounded-lg w-full overflow-hidden min-h-screen font-[Syncopate] bg-black px-4 md:p-8 justify-between meSection-pin relative"
        >
          <h1 className="uppercase text-xl sm:text-2xl absolute z-10 text-white">
            Integrate 3d models with React3 Fiber <br />
            <span className="font-semibold text-green-400">
              (Use Mouse to interract)
            </span>
          </h1>
          {showEnvironment ? (
            <Suspense fallback={<div className="h-screen bg-black" />}>
              <Environment />
            </Suspense>
          ) : (
            <div className="h-screen bg-black flex items-center justify-center text-white/60 text-sm">
              Scroll to load 3D scene…
            </div>
          )}
        </div>

        {/* hire me section */}
        <div
          ref={hireSectionRef}
          className="meSection-hire relative z-30 w-full bg-black text-[#B5B5B5] px-4 py-8 md:p-8 lg:py-14 pb-16"
        >
          <h1 className="text-xl sm:text-2xl font-[Syncopate] uppercase max-w-5xl mx-auto text-center">
            We can work together
          </h1>
          <p className="text-center text-green-400 font-[Montserrat] text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            AI &amp; Backend Engineer · Dhaka, Bangladesh
          </p>
          <p className="text-center font-[Montserrat] text-sm sm:text-base font-light text-[#9a9a9a] mt-4 max-w-3xl mx-auto leading-relaxed">
            16 months shipping production AI and backend systems: real-time voice
            and LLM pipelines in Python (FastAPI, Django), WebSockets, and
            cloud deploys.
          </p>

          <div className="max-w-6xl mx-auto my-6 md:my-12 grid grid-cols-1 lg:grid-cols-[minmax(260px,360px)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
            <div className="w-full max-w-md mx-auto lg:max-w-none h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-md">
              <img
                src="./dp.jpg"
                alt="Asif Mahmud"
                className="h-full w-full object-cover object-[center_75%] sm:object-[center_80%]"
              />
            </div>

            <div className="min-w-0 font-[Roboto_flex] space-y-6">
              <h2 className="font-[Syncopate] text-xl uppercase text-white">
                Skills
              </h2>

              <SkillGroup title="Backend" icon={Server}>
                <SkillTag icon="./python.svg" label="Python" />
                <SkillTag label="FastAPI" />
                <SkillTag icon="./django.svg" label="Django" />
                <SkillTag label="DRF" />
                <SkillTag label="REST APIs" />
                <SkillTag label="WebSockets" />
                <SkillTag label="JWT & OAuth" />
                <SkillTag label="pytest" />
              </SkillGroup>

              <SkillGroup title="AI & LLM" icon={Brain}>
                <SkillTag label="OpenAI GPT & Whisper" />
                <SkillTag label="Soniox" />
                <SkillTag label="ElevenLabs" />
                <SkillTag label="Groq / LLaMA" />
                <SkillTag label="Streaming" />
                <SkillTag label="LangChain" />
                <SkillTag label="NLP" />
              </SkillGroup>

              <SkillGroup title="Data" icon={Database}>
                <SkillTag icon="./postgresql.svg" label="PostgreSQL" />
                <SkillTag label="SQLAlchemy" />
                <SkillTag label="Alembic" />
                <SkillTag icon="./sqlite.svg" label="SQLite" />
              </SkillGroup>

              <SkillGroup title="Infrastructure" icon={Cloud}>
                <SkillTag label="Docker" />
                <SkillTag label="GitHub Actions" />
                <SkillTag label="Google Cloud Run" />
                <SkillTag label="Linux" />
              </SkillGroup>

              <section className="space-y-4 border-t border-white/10 pt-6">
                <h3 className="flex items-center gap-2 font-[Syncopate] text-xs uppercase tracking-[0.2em] text-white">
                  <GraduationCap className="h-4 w-4 text-green-400" />
                  Education
                </h3>
                <p className="text-sm font-light leading-relaxed text-[#c8c8c8]">
                  B.Sc. in Computer Science &amp; Engineering, BRAC University,
                  Dhaka
                </p>
              </section>

              <section className="space-y-3 border-t border-white/10 pt-6">
                <h3 className="font-[Syncopate] text-xs uppercase tracking-[0.2em] text-white">
                  Experience
                </h3>
                <ul className="space-y-3 text-sm font-light leading-snug text-[#c8c8c8]">
                  <li>
                    <span className="text-white">Shpper (e-Mam)</span> · AI
                    &amp; Backend Engineer · Jan 2026 - Present
                  </li>
                  <li>
                    <span className="text-white">WKIT</span> · Backend Engineer ·
                    Aug - Dec 2025
                  </li>
                  <li>
                    <span className="text-white">Torbiz</span> · Backend Lead
                    &amp; CTO · Aug - Nov 2025
                  </li>
                </ul>
              </section>

              <section className="space-y-3 border-t border-white/10 pt-6">
                <h3 className="font-[Syncopate] text-xs uppercase tracking-[0.2em] text-white">
                  Contact
                </h3>
                <dl className="grid gap-2 text-sm font-light">
                  <div className="grid grid-cols-[7.5rem_1fr] gap-3">
                    <dt className="text-[#9a9a9a]">Location</dt>
                    <dd className="flex items-center gap-2 text-[#d8d8d8]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      Dhaka, Bangladesh
                    </dd>
                  </div>
                  <div className="grid grid-cols-[7.5rem_1fr] gap-3">
                    <dt className="text-[#9a9a9a]">WhatsApp</dt>
                    <dd>
                      <a
                        href="https://wa.me/8801317482129"
                        className="text-green-400 hover:underline"
                      >
                        +880 1317 482129
                      </a>
                    </dd>
                  </div>
                  <div className="grid grid-cols-[7.5rem_1fr] gap-3">
                    <dt className="text-[#9a9a9a]">Email</dt>
                    <dd>
                      <a
                        href="mailto:safaandsafa4@gmail.com"
                        className="break-all text-[#d8d8d8] hover:underline"
                      >
                        safaandsafa4@gmail.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
