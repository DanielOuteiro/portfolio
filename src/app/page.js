"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { NextUIProvider } from "@nextui-org/react";
import Spline from "@splinetool/react-spline";
import Balls from "./components/balls";
import Works from "./components/works";
import WorksMobile from "./components/works_mobile";
import Hello from "./components/hello";

import ContactForm from "./components/contactform";
import { Card, CardBody, Divider } from "@nextui-org/react";
import Blobity from "blobity";

import PlausibleProvider from "next-plausible";

function ProjectTitle({ id, name, href }) {
  const [position, setPosition] = useState(null);
  const hide = () => setPosition(null);
  const show = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = Math.min(360, window.innerWidth - 32);
    const height = Math.min(310, window.innerHeight * 0.42);
    const beside = rect.right + 24 + width <= window.innerWidth - 16;
    const left = beside ? rect.right + 24 : Math.max(16, Math.min(rect.left, window.innerWidth - width - 16));
    const top = beside
      ? Math.max(12, Math.min(rect.top + (rect.height - height) / 2, window.innerHeight - height - 12))
      : rect.top > window.innerHeight / 2 ? rect.top - height - 12 : rect.bottom + 12;
    setPosition({ left, top, width, height });
  };
  useEffect(() => {
    if (!position) return;
    const escape = (event) => { if (event.key === "Escape") setPosition(null); };
    const clear = () => setPosition(null);
    window.addEventListener("keydown", escape);
    window.addEventListener("scroll", clear, true);
    window.addEventListener("resize", clear);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", clear, true);
      window.removeEventListener("resize", clear);
    };
  }, [position]);
  const events = {
    onPointerEnter: (event) => { if (event.pointerType !== "touch") show(event); },
    onPointerLeave: hide,
    onFocus: (event) => { if (event.currentTarget.matches(":focus-visible")) show(event); },
    onBlur: hide,
  };
  return (
    <h3 className="text-2xl font-bold">
      {href ? <a {...events} href={href} className="underline">{name}</a> :
        <button type="button" {...events} onClick={(event) => position ? hide() : show(event)} aria-expanded={!!position}>{name}</button>}
      {position && (
        <span aria-hidden="true" style={{ ...position, position: "fixed", zIndex: 1000, pointerEvents: "none", display: "flex", alignItems: "center" }}>
          <img src={`/previews/${id}.webp`} alt="" decoding="async"
            style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", borderRadius: 12, boxShadow: "0 12px 40px #0003" }} />
        </span>
      )}
    </h3>
  );
}

function FeaturedGallery() {
  const host = React.useRef(null);
  const [desktop, setDesktop] = useState(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const show = () => setDesktop(media.matches);
    let observer;
    const start = () => {
      observer?.disconnect();
      show();
      media.addEventListener("change", show);
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
      }, { rootMargin: "900px 0px" });
      observer.observe(host.current);
    } else start();
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", show);
    };
  }, []);
  return (
    <div ref={host} className="w-full -mt-16 md:mt-0 min-h-screen scroll-smooth md:self-center">
      {desktop !== null && (desktop ? <Works /> : <WorksMobile />)}
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const blobity = new Blobity({
        licenseKey: "opensource",
        dotColor: "#000",
        focusableElementsOffsetX: 2,
        focusableElementsOffsetY: 2,
        opacity: 0.15,
        magnetic: true,      
      });
    }
  }, []); 

  return (
    <>
      <PlausibleProvider domain="danieloitei.ro">
        <NextUIProvider
          className="bg-white w-full text-black"
        >
          <section className="min-h-screen" style={{ minHeight: "100vh" }}>
            <div className=" px-6 md:px-20 py-10 w-full bg-white  flex-row  justify-between items-center inline-flex">
              <div className=" mr-2 md:mr-44">
                <h1 className=" text-xl  md:text-3xl max-w-5xl lg:max-w-4xl leading-tight">
                  <span style={{ fontWeight: "bold" }}>
                    I’m Daniel Oiteiro,
                  </span>{" "}
                  a lead product designer based in Brazil. I bring together design, engineering and AI to build products from the ground up.{" "}
                  <a href="#featured-work" className="underline">Explore my work</a>
                </h1>
              </div>
              <div className="basis-1/4"></div>
            </div>

            <div
              className="hidden md:block"
              style={{ width: "100vw", height: "80vh" }}
            >
              <Hello />
            </div>

            <div className="md:hidden py-36">
              <video autoPlay loop muted playsInline>
                <source src="./videos/hello.mp4" type="video/mp4" />
              </video>
            </div>
          </section>

          <section style={{ minHeight: "100vh" }}>
            <div className="hidden lg:block">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100vw",
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: "100vw", height: "80vh" }}
                  >
                    <source src="./videos/history_lg.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>

            <div className="hidden lg:hidden md:block">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100vw",
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: "100vw", height: "60vh" }}
                  >
                    <source src="./videos/history_md.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>

            <div className="md:hidden">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100vw",
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: "100vw", height: "100vh" }}
                  >
                    <source src="./videos/history_sm.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </section>

          <section style={{ minHeight: "100vh" }} aria-labelledby="featured-work">
            <div className="px-6 md:px-20 pt-44">
              <h2 id="featured-work" className="text-4xl md:text-6xl leading-tight" style={{scrollMarginTop:32}}>Featured Work</h2>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed">I was Product Design Lead at PlayerData from October 2025 to August 2026. Before that, I designed products at Kora, IDnow, ryd and CoSpaces. I’ve worked remotely since 2019, first from Munich, then Portugal and now Brazil.</p>
            </div>
            <FeaturedGallery />
          </section>
          <section id="about" className="px-6 md:px-20 py-12 flex flex-col justify-center" style={{scrollMarginTop:32, minHeight:"100vh"}}>
            <h2 className="text-4xl md:text-6xl leading-tight">Independent projects</h2>
            <div className="grid gap-8 md:grid-cols-2 mt-10">
              {[
                ["voltpass", "VoltPass", "https://voltpass.pt/", "I built an app for EV drivers in Portugal to compare charging costs, including sessions that cross tariff periods."],
                ["atlas", "Atlas of Life", "https://atlasoflife.app/", "I designed and built a daily history game. Two places and two dates give you six guesses to identify a person."],
                ["eleicoes", "Que Brasil é Esse?", null, "I mapped Brazil’s 2026 election results across 5,570 municipalities and designed a way to compare voting patterns with census data."],
                ["rastro", "Rastro", "https://rastro.design/", "I built a map editor that turns a GPS route into a custom print, from choosing a line color to preparing the file for production."],
                ["despert", "despert.ai", "https://despert.ai/", "I create interactive experiences that respond to sound and movement. In one, a virtual corridor changes perspective as you move your head."],
              ].map(([id, name, href, copy]) => (
                <article key={id} id={id} className="border-t border-gray-300 pt-5">
                  <ProjectTitle id={id} name={name} href={href} />
                  <p className="mt-3 text-lg leading-relaxed">{copy}</p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-xl">Available for remote product design and design engineering roles. <a className="underline" rel="me" href="https://www.linkedin.com/in/danieloiteiro/">LinkedIn</a> · <a className="underline" rel="me" href="https://github.com/DanielOuteiro">GitHub</a></p>
          </section>
          <section style={{ minHeight: "100vh" }}>
            <div className="px-20 pt-44 text-4xl md:text-6xl leading-tight	">
              Fusing tools and ideas
            </div>
            <div
              className="hidden md:block"
              style={{ width: "100vw", height: "100vh" }}
            >
              <Balls />
            </div>
            <div className="md:hidden">
              <video autoPlay muted playsInline>
                <source src="./videos/balls.mp4" type="video/mp4" />
              </video>
            </div>
          </section>
          <section style={{ minHeight: "100vh" }}>
            <div className="px-20 pt-44 text-4xl md:text-6xl leading-none">
              <div className="flex flex-col">
                <div>Have an idea?</div>
                <div>
                  <span style={{ fontWeight: "bold" }}>Let’s chat about it</span>
                </div>
              </div>
            </div>
            <div className="md:pb-0">
              <ContactForm />
            </div>
            <div className="md:block hidden max-w-screen md:pb-0">
              <Spline scene="https://prod.spline.design/3fIun2Ia365Y7UtH/scene.splinecode" />
            </div>
            <div className="px-20 text-4xl md:text-sm pt-64 md:pt-0 leading-none">
              <Card shadow="none">
                <CardBody>
                  <p className="text-large">
                    {" "}
                    Concept, design and code by Daniel Oiteiro.
                  </p>
                </CardBody>
              </Card>
            </div>
          </section>
        </NextUIProvider>
      </PlausibleProvider>
    </>
  );
}
