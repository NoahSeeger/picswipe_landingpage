"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const APP_STORE_URL =
  "https://apps.apple.com/app/picswipe-delete-photos/id6749536503";

export default function ScrollQrWidget() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 520);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <aside
      className={`qr-widget ${visible ? "is-visible" : ""}`}
      aria-label="Get the PicSwipe app"
    >
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="qr-widget-link"
      >
        <Image
          src="/qr.svg"
          alt="Scan to download PicSwipe"
          width={150}
          height={150}
          sizes="150px"
        />
        <span className="qr-widget-label">
          <span className="qr-widget-copy">Get the app</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="qr-widget-arrow"
          >
            <path d="M3 10h13M10 4l6 6-6 6" />
          </svg>
        </span>
      </a>
    </aside>
  );
}
