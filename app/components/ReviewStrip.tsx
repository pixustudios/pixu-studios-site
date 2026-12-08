import type { Review } from "@/lib/site";

export default function ReviewStrip({ reviews }: { reviews: Review[] }) {
  const moving = reviews.length > 1;
  return <>
    <div className="client-review-window" data-moving={moving} tabIndex={0} role="region" aria-label="Client reviews; focus here to pause movement">
      <div className="client-review-track">
        {(moving ? [false, true] : [false]).map(copy => <div className="client-review-group" key={String(copy)} aria-hidden={copy ? true : undefined} inert={copy ? true : undefined}>
          {reviews.map((review, index) => <figure className="client-review-card" key={review.url || index}>
            <p className="client-review-stars" aria-label={review.rating + " out of 5 stars"}>{"\u2605".repeat(Math.min(5, Math.max(0, Math.round(review.rating))))}</p>
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption>
              <span className="client-review-author">{(review.url || review.authorUrl) ? <a href={review.url || review.authorUrl} target="_blank" rel="noreferrer">{review.name}</a> : review.name}</span>
              {review.date && <span>{review.date}</span>}
            </figcaption>
          </figure>)}
        </div>)}
      </div>
    </div>
  </>;
}
