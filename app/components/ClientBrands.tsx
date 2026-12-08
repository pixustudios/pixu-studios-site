"use client";

import Image from "next/image";
import { useState } from "react";

const brands = [
  { src: "/brands/on-the-run-official.png", name: "OTR Club ? On The Run Club", width: 600, height: 95, sizes: "230px", className: "client-logo-otr" },
  { src: "/brands/wsl-airbnb.png", name: "Barclays Women?s Super League ? Airbnb", width: 720, height: 317, sizes: "230px" },
  { src: "/brands/lululemon.svg", name: "lululemon", width: 240, height: 34, sizes: "230px" },
  { src: "/brands/ardbeg.png", name: "Ardbeg", width: 392, height: 130, sizes: "230px" },
  { src: "/brands/coco-tang.svg", name: "Coco Tang", width: 55, height: 44, sizes: "130px", className: "client-logo-coco-tang" },
  { src: "/brands/dcolour-jewellers-transparent.png", name: "DColour Jewellers", width: 500, height: 496, sizes: "100px", className: "client-logo-dcolour" },
  { src: "/brands/la-mode-darelle-transparent.png", name: "La Mode Darelle", width: 500, height: 210, sizes: "180px", className: "client-logo-la-mode" },
];

export default function ClientBrands() {
  const [paused, setPaused] = useState(false);
  return <div className="client-brands">
    <h2 className="client-brands-heading" id="client-brands-heading">Who we&rsquo;ve worked with</h2>
    <div className="client-brand-marquee" aria-labelledby="client-brands-heading" data-paused={paused}>
      <div className="client-brand-track">
        {[false, true].map(copy => <ul key={String(copy)} className="client-brand-group" aria-hidden={copy ? true : undefined}>
          {brands.map(brand => <li key={brand.src}>
            <div className="client-logo-surface">
              <Image src={brand.src} alt={copy ? "" : brand.name} width={brand.width} height={brand.height} sizes={brand.sizes} className={brand.className} />
            </div>
          </li>)}
        </ul>)}
      </div>
    </div>
    <button type="button" className="client-brand-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
      {paused ? "Resume logo movement" : "Pause logo movement"}
    </button>
  </div>;
}
