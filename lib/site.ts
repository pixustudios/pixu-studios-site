export const site = {
  name: "PIXÜ Studios",
  url: process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` :
      process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  email: "info@pixustudios.com",
  instagram: "https://www.instagram.com/pixustudios",
  tiktok: "https://www.tiktok.com/@pixustudios",
  facebook: "https://www.facebook.com/pixustudios",
  googleReviewsUrl: "https://www.google.com/maps?cid=8663538873303340974",
  legalName: "",
  postalAddress: "",
  retention: "",
};
export type Review = {
  name: string;
  rating: number;
  text: string;
  source?: "Google";
  url?: string;
  authorUrl?: string;
  avatar?: string;
  date?: string;
  excerpt?: boolean;
};
// Genuine Google review excerpts, selected at the founder’s request.
// Verified against the listing and each original share link on 8 December 2026.
export const approvedReviews: Review[] = [
  { name: "Mia CocoTang", rating: 5, text: "10/10 experience from start to finish. It was a delight to work with the Pixu team.", source: "Google", url: "https://maps.app.goo.gl/WGgBXCoYMxjGwgUf7", excerpt: true },
  { name: "She LLa", rating: 5, text: "Amazing photobooth\uD83D\uDCF8 (Pixu) my guests enjoyed & have fun, best souvenir to take home.", source: "Google", url: "https://maps.app.goo.gl/ec4SyVrGcd7d8rzs6", excerpt: true },
  { name: "Brittany Orrin", rating: 5, text: "The set up was smooth, the quality of the photos was unreal and they were so friendly too!", source: "Google", url: "https://maps.app.goo.gl/fTe8RdpWsEYMU5rLA", excerpt: true },
];
export const googleRating: { rating: number; count: number } | null = null;
export const gallery = [
  {
    src: "/pixu-photobooth-kiss-black-and-white.jpg",
    alt: "A kiss on the cheek, caught in black and white at a PIXÜ event",
    width: 1107,
    height: 806,
    caption: "The in-between moments",
  },
  {
    src: "/pixu-photobooth-friends-black-and-white.jpg",
    alt: "Friends laughing together at a PIXÜ event",
    width: 1219,
    height: 807,
    caption: "One more, together",
  },
  {
    src: "/pixu-photobooth-friends-nighttime.jpg",
    alt: "Four friends posing outside a venue at night",
    width: 1118,
    height: 801,
    caption: "After dark",
  },
  {
    src: "/pixu-photobooth-friends-polaroid.jpg",
    alt: "A printed portrait of two friends smiling in the booth",
    width: 932,
    height: 1109,
    caption: "A little something to keep",
  },
  {
    src: "/pixu-photobooth-prints-on-wooden-table.jpg",
    alt: "Black and white photo strips spread across a wooden table",
    width: 1206,
    height: 836,
    caption: "Memories, in print",
  },
  {
    src: "/pixu-sip-and-bling-photobooth-strip.jpg",
    alt: "Four candid photobooth poses on a SIP + BLING print",
    width: 902,
    height: 1150,
    caption: "Four frames. All you.",
  },
  {
    src: "/pixu-sip-and-bling-girlhood-photobooth-collage.jpg",
    alt: "A collage of guests and printed portraits from SIP + BLING",
    width: 933,
    height: 1189,
    caption: "A room full of stories",
  },
];
export const experiences = [
  {
    id: "photobooth",
    number: "01",
    name: "Vintage Photobooth Hire",
    description:
      "High quality photographs and instant keepsakes, made for the people in the room.",
    image: gallery[3],
    supporting: [gallery[4], gallery[5]],
    link: "Explore the photobooth",
    includes: [
      "Unlimited booth sessions & instant prints",
      "Personalised print design",
      "Digital gallery",
      "Props",
      "Professional attendant, setup & pack down",
    ],
    detail:
      "DSLR photography, considered lighting and a vintage-style setup. We’ll shape the backdrop and print design around your event.",
    note: "Optional guestbooks, premium backdrops and bespoke styling can be discussed with your quote.",
  },
];

// Answers use the confirmed inclusions above; prices and travel policies stay enquiry-based.
export const photoboothFaqs = [
  { question: "What is included with photobooth hire?", answer: "The vintage photobooth experience includes unlimited booth sessions and instant prints, personalised print design, a digital gallery, props, and a professional attendant for setup and pack down." },
  { question: "Can the photo prints match our event?", answer: "Personalised print design is included. We can discuss the backdrop and print design around your event, brand activation or party. Optional guestbooks, premium backdrops and bespoke styling can be discussed with your quote." },
  { question: "Where can we hire the booth?", answer: "PIXÜ offers vintage photobooth hire in London and surrounding areas. Include your venue or location in your enquiry so we can discuss the setup for your event." },
  { question: "How do we check availability and get a quote?", answer: "Use the enquiry form below to share your event date, event type, hire duration and preferred photobooth option. Add your venue if you have one. The team will use these details to discuss availability and a quote. No payment is needed to enquire." },
];
