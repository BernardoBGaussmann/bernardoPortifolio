"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/portfolio";
import { Section } from "./Section";

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.04em] text-ink transition-colors hover:text-accent"
    >
      {children}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      >
        <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
      </svg>
    </a>
  );
}

const CLOSE_DELAY_MS = 280;

export function Projects() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openDrawer = (index: number) => {
    clearCloseTimer();
    setActiveIndex(index);
  };

  const closeDrawer = () => {
    clearCloseTimer();
    setActiveIndex(null);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setActiveIndex(null), CLOSE_DELAY_MS);
  };

  useEffect(() => clearCloseTimer, []);

  return (
    <Section
      id="projetos"
      index="02"
      label="Projetos em destaque"
      aside={`0${projects.length} selecionados`}
    >
      <div className="divide-y divide-line" onMouseLeave={scheduleClose}>
        {projects.map((project, i) => {
          const isOpen = activeIndex === i;

          return (
            <article
              key={project.name}
              onMouseEnter={() => openDrawer(i)}
              onFocus={() => openDrawer(i)}
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null
                  )
                ) {
                  scheduleClose();
                }
              }}
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) return;
                if (isOpen) closeDrawer();
                else openDrawer(i);
              }}
              className="group relative transition-colors hover:bg-elevated/50"
            >
              <span
                className="absolute top-0 bottom-0 left-0 w-px bg-accent opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-4">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-subtle">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink sm:text-[17px]">
                      {project.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-6 text-[13px] leading-relaxed text-muted">
                    {project.description}
                  </p>
                </div>

                <p className="pl-6 font-mono text-[11px] leading-relaxed text-muted sm:pl-0">
                  {project.stack.join(" · ")}
                </p>

                <div className="flex items-center gap-5 pl-6 sm:pl-0">
                  {project.demoUrl ? (
                    <ExternalLink href={project.demoUrl}>Demo</ExternalLink>
                  ) : null}
                  {project.repoUrl ? (
                    <ExternalLink href={project.repoUrl}>GitHub</ExternalLink>
                  ) : null}
                </div>
              </div>

              <div
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                aria-hidden={!isOpen}
              >
                <div className="overflow-hidden">
                  <div className="mb-5 ml-6 overflow-hidden rounded-[4px] border border-line-strong/80 bg-elevated p-1.5">
                    {project.previewImages?.length ? (
                      <div
                        className={`grid gap-1.5 ${
                          project.previewImages.length > 1
                            ? "sm:grid-cols-2"
                            : ""
                        }`}
                      >
                        {project.previewImages.map((src, index) => (
                          <div
                            key={src}
                            className="overflow-hidden rounded-[2px] bg-[#f7f6f3]"
                          >
                            <Image
                              src={src}
                              alt={`Prévia ${index + 1} de ${project.name}`}
                              width={1200}
                              height={914}
                              unoptimized
                              className="h-auto w-full object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    ) : project.previewText ? (
                      <div className="grid-backdrop rounded-[2px] px-5 py-5 sm:px-7 sm:py-6">
                        <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          Sobre o projeto
                        </p>
                        <p className="mt-3 max-w-[85ch] text-[13px] leading-[1.75] text-muted">
                          {project.previewText}
                        </p>
                        {project.repoUrl ? (
                          <p className="mt-3 font-mono text-[10px] text-subtle">
                            Resumo do README ·{" "}
                            {project.repoUrl.replace(/^https?:\/\/(www\.)?/, "")}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
