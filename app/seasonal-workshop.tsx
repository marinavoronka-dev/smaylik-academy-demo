"use client";

import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";

export const workshopTitle = "Оживи свою открытку к 23 февраля";

function AstronautDrawing() {
  return (
    <svg viewBox="0 0 360 236" role="img" aria-label="Карандашный рисунок улыбающегося космонавта среди звёзд">
      <g fill="none" stroke="#7092b3" strokeWidth="1.6" strokeLinecap="round" opacity=".55">
        <path d="m22 191 6-4m-2 8 6-4m291-128 8-4m-6 10 8-5M91 31l11-6m-7 12 11-6m168 177 9-4m-6 10 11-5M43 69l7-3m266 109 10-5" />
        <path d="M66 197c37 15 77 17 111 13m79-3c22-5 42-14 56-23" strokeDasharray="4 5" />
      </g>
      <g fill="#f3c653" stroke="#8c5a20" strokeWidth="2.2" strokeLinejoin="round">
        <path className="workshop-star" d="m58 36 4 11 12 2-9 7 2 12-10-6-10 5 2-11-8-8 12-1z" />
        <path className="workshop-star" d="m308 26 3 10 11 1-8 7 2 10-9-5-9 4 2-10-7-7 11-1z" />
        <path className="workshop-star" d="m287 110 4 8 9 2-7 5 2 9-8-4-8 4 2-9-7-6 9-1z" />
        <path className="workshop-star" d="m45 131 3 8 9 2-7 5 1 9-7-5-8 4 2-8-6-6 9-1z" />
        <path className="workshop-star" d="m321 155 2 6 6 1-5 4 1 6-5-3-5 3 1-6-4-4 6-1z" />
      </g>
      <g stroke="#29376d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M151 127c-12 2-23 13-27 21l-10 22c-4 11 12 17 17 7l10-17 8-6" fill="#709bbd" />
        <g className="workshop-arm">
          <path d="M210 133c14 2 24-7 27-16l7-20 15 5-6 22c-6 17-17 26-35 28z" fill="#709bbd" />
          <path d="m244 99-2-9c-1-4 3-6 6-2l3 5 5-15c2-5 7-3 6 1l-2 11 5-8c2-4 7-2 5 2l-5 13c-2 5-4 8-8 9z" fill="#fff3d4" />
        </g>
        <path d="m151 175-5 23c-7 2-11 5-10 9 3 5 19 3 25 0l10-25m23-2 6 24c4 6 22 7 26 2 1-4-4-8-9-9l-3-23" fill="#709bbd" />
        <path d="M149 133c-8 14-9 31-6 45 16 7 54 9 76-1 1-19-3-39-15-47z" fill="#fdf1d5" />
        <path d="m153 173 25 4 31-5m-55-27-5 13m61-12 4 12" fill="none" stroke="#748db3" strokeWidth="1.6" />
        <path d="m170 150 7 1 4-6 4 7 7 1-5 6 1 7-7-4-6 3 1-7z" fill="#f3c653" strokeWidth="1.6" />
        <path d="M133 103c-3-34 17-57 48-58 32-1 54 19 54 51 0 32-19 49-51 49-29 1-49-16-51-42z" fill="#fff3d4" />
        <path d="M143 100c-1-24 15-41 39-41 24 0 42 17 42 39 0 24-17 36-39 36-24 0-40-12-42-34z" fill="#a9d8de" />
        <path d="M156 85l7-9m-3 13 9-11m30 47 10-6m-7 1 8-6" fill="none" stroke="#fff9e3" strokeWidth="2" />
        <path d="M171 98v3m28-3v3m-24 9c5 7 14 8 20 0" fill="none" />
        <path d="m161 108 5 1m36 0 5-1" fill="none" stroke="#c06d56" strokeWidth="2" />
      </g>
      <g fill="none" stroke="#29376d" strokeWidth="1.1" strokeLinecap="round" opacity=".35">
        <path d="m143 74 9-10m-7 13 8-10m61 59 8-10m-6 12 9-11m-71 65-3 10m55-8 3 10m-79-41-6 10m123-57-4 12" />
      </g>
    </svg>
  );
}

export function SeasonalWorkshop({ onSelect }: { onSelect: () => void }) {
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused" | "finished">("idle");
  const [take, setTake] = useState(0);

  function togglePlayback() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlayback("finished");
    } else if (playback === "playing") {
      setPlayback("paused");
    } else {
      if (playback !== "paused") setTake((previous) => previous + 1);
      setPlayback("playing");
    }
  }

  const controlLabel = {
    idle: "Посмотреть пример",
    playing: "Пауза",
    paused: "Продолжить",
    finished: "Посмотреть ещё раз",
  }[playback];
  const ControlIcon = playback === "playing" ? Pause : playback === "finished" ? RotateCcw : Play;

  return (
    <section className="workshop section-space" id="workshop" aria-labelledby="workshop-title">
      <div className="wrap workshop-layout">
        <div className="workshop-copy">
          <p className="section-label"><span /> Спецпроект · идея для согласования</p>
          <h2 id="workshop-title">{workshopTitle}</h2>
          <p className="workshop-intro">Нарисуй героя для папы, дедушки или другого близкого человека. Мы поможем оживить рисунок и превратить его в короткое мультпоздравление.</p>
        </div>
        <div className="workshop-frames">
          <figure>
            <figcaption>Рисунок</figcaption>
            <div className="workshop-paper"><AstronautDrawing /></div>
          </figure>
          <figure>
            <figcaption>Мультфильм</figcaption>
            <div className="workshop-paper workshop-film" id="workshop-film" key={take} data-playback={playback}>
              <AstronautDrawing />
              <p className="workshop-greeting" aria-hidden={playback !== "finished"} onAnimationEnd={() => setPlayback("finished")}>С праздником!</p>
            </div>
          </figure>
        </div>
        <div className="workshop-actions">
          <button className="button workshop-play" type="button" aria-controls="workshop-film" onClick={togglePlayback}>
            <ControlIcon size={18} aria-hidden="true" /> {controlLabel}
          </button>
          <a className="button primary" href="#signup" onClick={onSelect}>Попробовать запись <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <p className="sr-only" role="status">{playback === "finished" ? "С праздником!" : ""}</p>
      </div>
    </section>
  );
}
