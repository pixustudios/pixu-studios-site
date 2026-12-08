import { getReviews } from "@/lib/reviews";
import ReviewStrip from "./ReviewStrip";

export default async function Reviews() {
  const content = await getReviews();
  if (!content.reviews.length && !content.url) return null;
  return <section id="reviews" className="section container client-reviews" aria-labelledby="client-reviews-heading">
    <h2 id="client-reviews-heading">A few kind words.</h2>
    {content.google && content.rating !== undefined && content.count !== undefined && <p className="small">{content.rating} / 5 &middot; {content.count} Google reviews. Selected by Google, ordered by relevance.</p>}
    {content.reviews.length > 0 && <ReviewStrip reviews={content.reviews} />}
    {content.url && <a href={content.url} className="text-link client-review-source" target="_blank" rel="noreferrer">Read client reviews on Google</a>}
  </section>;
}
