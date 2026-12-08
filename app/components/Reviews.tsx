import { getReviews } from "@/lib/reviews";
import ReviewStrip from "./ReviewStrip";

export default async function Reviews() {
  const content = await getReviews();
  if (!content.reviews.length) return null;
  return <section id="reviews" className="section container client-reviews" aria-labelledby="client-reviews-heading">
    <h2 id="client-reviews-heading" className="sr-only">Client reviews</h2>
    <div className="client-review-mark" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => <svg key={index} className="client-review-star" width="38" height="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m20 3 5 11 12 2-9 8 2 12-10-6-11 6 3-12-9-8 12-2 5-11Z" /></svg>)}
    </div>
    {content.google && content.rating !== undefined && content.count !== undefined && <p className="small">{content.rating} / 5 &middot; {content.count} Google reviews. Selected by Google, ordered by relevance.</p>}
    {content.reviews.length > 0 && <ReviewStrip reviews={content.reviews} />}
  </section>;
}
