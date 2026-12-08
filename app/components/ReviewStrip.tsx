"use client";

import { useState } from "react";
import type { Review } from "@/lib/site";

export default function ReviewStrip({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  const moving = reviews.length > 1;
  return <>
    <div className="client-review-window" data-paused={paused} data-moving={moving} tabIndex={0} role="region" aria-label="Client reviews; focus here to pause movement">
      <div className="client-review-track">
        {(moving ? [false, true] : [false]).map(copy => <div className="client-review-group" key={String(copy)} aria-hidden={copy ? true : undefined} inert={copy ? true : undefined}>
          {reviews.map((review, index) => <figure className="client-review-card" key={review.url || index}>
            <p className="client-review-stars" aria-label={review.rating + " out of 5 stars"}>{"\u2605".repeat(Math.min(5, Math.max(0, Math.round(review.rating))))}</p>
            {review.excerpt && <p className="client-review-excerpt">Review excerpt</p>}
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption>
              <span className="client-review-author">{review.authorUrl ? <a href={review.authorUrl} target="_blank" rel="noreferrer">{review.name}</a> : review.name}</span>
              {review.date && <span>{review.date}</span>}
              {review.source === "Google" && review.url && <a href={review.url} target="_blank" rel="noreferrer">Original review on <span translate="no">Google Maps</span></a>}
            </figcaption>
          </figure>)}
        </div>)}
      </div>
    </div>
    {moving && <button type="button" className="client-review-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? "Resume reviews" : "Pause reviews"}</button>}
  </>;
}
