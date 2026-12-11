"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import ContactButton from "../common/AnimatedButton";
import { projects } from "@/const/project";

const textContent = ["Featured projects"];

const Projects = ({ laptop, tab, mobile }) => {
  const containerRef = useRef(null);
  const ref = useRef(null);

  const { scrollYProgress: scrollProgress } = useScroll({
    target: ref,
    offset: ["0.5 1", "1 0.8"],
  });

  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 50,
    damping: 25,
    mass: 1,
  });

  return (
    <div
      className=" text-white min-h-screen mt-[70px] max-main:mt-[80px] max-lg:mt-[60px] max-md:mt-[40px] mb-[160px] max-main:mb-[140px] max-lg:mb-[120px] max-md:mb-[100px] main-wrapper"
      id="projects"
    >
      <div ref={containerRef} className="relative flex max-lg:flex-col">
        <div className="w-[40%] max-lg:w-full max-lg:relative sticky left-0 top-0 pt-[90px] max-main:pt-[60px] self-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-mobile:px-[15px]"
          >
            <div>
              <div ref={ref} className="mx-auto">
                {textContent.map((para, pIdx) => {
                  const words = para.split("");

                  return (
                    <motion.p
                      key={pIdx}
                      className="text-[70px] max-md:text-[44px] font-medium leading-[normal] max-md:max-w-[205px] max-w-[350px] font-medium text-white whitespace-pre-wrap"
                    >
                      {words.map((word, i) => {
                        const globalIndex = pIdx * 100 + i; // unique per paragraph
                        const start =
                          globalIndex /
                          (words.length * textContent.length * 1.5);
                        const end = Math.min(
                          (globalIndex + 3) /
                            (words.length * textContent.length * 1.5),
                          1
                        );

                        const opacity = useTransform(
                          smoothProgress,
                          [start, end],
                          [0.05, 1]
                        );

                        return (
                          <motion.span
                            key={i}
                            style={{ opacity }}
                            className="inline-block leading-[normal]"
                          >
                            {word}
                          </motion.span>
                        );
                      })}
                    </motion.p>
                  );
                })}
              </div>

              <motion.p
                className="text-[#ACACAC] text-[22px] max-lg:text-lg mt-[25px] max-lg:max-w-[350px] max-w-[450px] leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Explore a selection of projects blending creativity with
                practical design
              </motion.p>
            </div>

            <ContactButton
              className="mt-[48px] max-md:mt-[40px]"
              text="All Works"
              textHidden={false}
              href="https://github.com/YashBhakhar"
            />
          </motion.div>
        </div>
        <div className="w-[60%] max-lg:w-full pt-[90px] px-[15px] max-main:pt-[60px] relative">
          <div className="space-y-[110px] max-lg:space-y-[70px]">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative rounded-[32px] bg-gradient-to-br from-[#1c1c1c] to-[#2e2e2e] border border-[#333333] p-8 md:p-10 min-h-[420px] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <p className="text-[#DDF160] text-[22px] font-medium">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-[36px] max-md:text-[28px] font-medium leading-tight text-white">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-[22px] max-md:text-lg text-[#ACACAC] leading-relaxed">
                    <span className="text-white font-medium">
                      {project.title}{" "}
                    </span>
                    {project.description}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-[10px]">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 h-[36px] max-md:h-[32px] max-md:text-sm bg-[#161616] rounded-full inline-flex justify-center items-center text-[#fff]"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.codeUrl ? (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto px-4 h-[36px] bg-[#DDF160] text-black rounded-full inline-flex justify-center items-center font-medium"
                    >
                      View code →
                    </a>
                  ) : (
                    <span className="ml-auto px-4 h-[36px] border border-[#646464] text-[#ACACAC] rounded-full inline-flex justify-center items-center">
                      Client work
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
