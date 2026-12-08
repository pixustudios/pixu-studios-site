import { getReviews } from "@/lib/reviews";
import ReviewStrip from "./ReviewStrip";

export default async function Reviews() {
  const content = await getReviews();
  if (!content.reviews.length) return null;
  return <section id="reviews" className="section container client-reviews" aria-labelledby="client-reviews-heading">
    <h2 id="client-reviews-heading">A few kind words.</h2>
    {content.google && content.rating !== undefined && content.count !== undefined && <p className="small">{content.rating} / 5 &middot; {content.count} Google reviews. Selected by Google, ordered by relevance.</p>}
    {content.reviews.length > 0 && <ReviewStrip reviews={content.reviews} />}
  </section>;
}
