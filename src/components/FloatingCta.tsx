"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import type { SiteSettings } from "@/lib/cms/types";
import { MobileContactDock } from "@/components/MobileContactDock";

export function FloatingCta({ settings = site }: { settings?: SiteSettings }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Lên đầu trang"
        className={`progress-wrap ${showTop ? "active-progress" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <div className="float-cta-right">
        <a
          className="float-social-btn float-social-zalo float-bob"
          href={settings.zalo}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat Zalo"
          title="Zalo"
          style={{ animationDelay: "0s" }}
        >
          <span className="float-social-pulse" />
          <span className="float-social-pulse delay" />
          <span className="float-social-core">
            <Image src="/media/assets/images/fp-zalo.png" alt="Zalo" width={28} height={28} />
          </span>
        </a>
        <a
          className="float-social-btn float-social-mess float-bob"
          href={settings.messenger}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat Messenger"
          title="Messenger"
          style={{ animationDelay: "0.35s" }}
        >
          <span className="float-social-pulse" />
          <span className="float-social-pulse delay" />
          <span className="float-social-core">
            <Image src="/media/assets/images/fp-mess.png" alt="Messenger" width={28} height={28} />
          </span>
        </a>
        <a
          className="float-social-btn float-social-fb float-bob"
          href={settings.facebook}
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          title="Facebook"
          style={{ animationDelay: "0.7s" }}
        >
          <span className="float-social-pulse" />
          <span className="float-social-pulse delay" />
          <span className="float-social-core">
            <i className="fab fa-facebook-f" aria-hidden />
          </span>
        </a>
        <a
          href={`tel:${settings.phoneRaw}`}
          className="btn-phone-float float-bob"
          data-phone={settings.phone}
          aria-label={`Gọi ${settings.phone}`}
          style={{ animationDelay: "1.05s" }}
        >
          <span className="btn-phone-pulse" />
          <span className="btn-phone-pulse delay" />
          <span className="btn-phone-core">
            <i className="fa fa-phone" style={{ transform: "rotate(90deg)" }} aria-hidden />
          </span>
        </a>
      </div>

      <MobileContactDock settings={settings} />
    </>
  );
}