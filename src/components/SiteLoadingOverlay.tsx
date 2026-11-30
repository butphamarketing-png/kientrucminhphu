"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "mp-site-loader-done";
const DISPLAY_MS = 4000;
const FADE_MS = 520;

export function SiteLoadingOverlay({
  logo,
  shortName,
}: {
  logo: string;
  shortName: string;
}) {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY) === "1") {
      setPhase("gone");
      return;
    }

    document.documentElement.classList.add("mp-loading-active");

    const fadeTimer = setTimeout(() => {
      setPhase("hide");
      sessionStorage.setItem(SESSION_KEY, "1");
    }, DISPLAY_MS);

    const goneTimer = setTimeout(() => {
      setPhase("gone");
      document.documentElement.classList.remove("mp-loading-active");
    }, DISPLAY_MS + FADE_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
      document.documentElement.classList.remove("mp-loading-active");
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`mp-load${phase === "hide" ? " mp-load--out" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Đang tải trang"
    >
      <div className="mp-load__bg" aria-hidden>
        <div className="mp-load__blueprint" />
        <div className="mp-load__beam mp-load__beam--1" />
        <div className="mp-load__beam mp-load__beam--2" />
        <div className="mp-load__dust" />
        <div className="mp-load__skyline">
          <span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className="mp-load__crane">
          <i className="fas fa-hard-hat mp-load__hat" aria-hidden />
        </div>
      </div>

      <div className="mp-load__card">
        <div className="mp-load__logo-ring">
          <Image
            src={logo}
            alt={shortName}
            width={120}
            height={120}
            priority
            className="mp-load__logo"
          />
        </div>
        <p className="mp-load__tag">Thiết kế · Thi công · Kiến trúc</p>
        <div className="mp-load__track" aria-hidden>
          <span className="mp-load__fill" />
        </div>
        <p className="mp-load__hint">Đang tải công trình…</p>
      </div>
    </div>
  );
}