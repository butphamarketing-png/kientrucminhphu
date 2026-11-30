"use client";

import Link from "next/link";
import type { SiteSettings } from "@/lib/cms/types";
import { site } from "@/data/site";

const DEFAULT_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&origin=&destination=71/4A%20Nguy%E1%BB%85n%20Duy%20Cung,%20P.%20An%20H%E1%BB%99i%20T%C3%A2y,%20H%E1%BB%93%20Ch%C3%AD%20Minh";

export function MobileContactDock({ settings = site }: { settings?: SiteSettings }) {
  const mapHref = settings.mapDirections || DEFAULT_DIRECTIONS;

  return (
    <nav className="mp-dock" aria-label="Liên hệ nhanh">
      <div className="mp-dock__inner">
        <a className="mp-dock__btn" href={mapHref} target="_blank" rel="noreferrer">
          <i className="fas fa-map-marker-alt mp-dock__ico" aria-hidden />
          <small className="mp-dock__txt">Tìm đường</small>
        </a>

        <a className="mp-dock__btn" href={settings.zalo} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mp-dock__img" src="/media/assets/images/fp-zalo.png" alt="" width={24} height={24} />
          <small className="mp-dock__txt">Chat Zalo</small>
        </a>

        <Link className="mp-dock__btn mp-dock__btn--fab" href="/lien-he">
          <span className="mp-dock__fab">
            <i className="fas fa-calendar-check" aria-hidden />
          </span>
          <small className="mp-dock__txt mp-dock__txt--fab">Tư vấn</small>
        </Link>

        <a className="mp-dock__btn" href={settings.messenger} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mp-dock__img" src="/media/assets/images/fp-mess.png" alt="" width={24} height={24} />
          <small className="mp-dock__txt">Messenger</small>
        </a>

        <a className="mp-dock__btn" href={`tel:${settings.phoneRaw}`}>
          <i className="fas fa-phone-alt mp-dock__ico" aria-hidden />
          <small className="mp-dock__txt">Gọi ngay</small>
        </a>
      </div>
    </nav>
  );
}