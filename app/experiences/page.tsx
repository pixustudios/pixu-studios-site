import Image from "next/image";
import Link from "next/link";
import { experiences, site, photoboothFaqs } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import TrackedLink from "../components/TrackedLink";
import FinalCTA from "../components/FinalCTA";
import TiltPhoto from "../components/TiltPhoto";
export const metadata = pageMetadata(
  "Vintage Photobooth Hire in London",
  "London vintage photobooth hire for events, brand activations, parties and more. Explore instant prints, personalised designs and what is included. Enquire for a quote.",
  "/experiences",
);
export default function Experiences() {
  return (
    <main id="main" className="experiences-page">
      {experiences.map((service) => (
        <section
          id={service.id}
          key={service.id}
          className="section container experience-detail"
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Service",
                name: service.name,
                "@id": new URL("/experiences#photobooth", site.url).toString(),
                url: new URL("/experiences", site.url).toString(),
                description: service.description,
                areaServed: "London",
                provider: {
                  "@type": "Organization",
                  "@id": `${site.url}/#organization`,
                  name: site.name,
                  url: site.url,
                },
              }).replace(/</g, "\\u003c"),
            }}
          />
          <TiltPhoto>
            <Image
              src="/pixu-photobooth-refined.png"
              alt="PIXÜ wooden photobooth on its wooden tripod"
              fill
              sizes="(max-width: 767px) 92vw, 50vw"
            />
          </TiltPhoto>
          <div className="detail-copy">
            <h1>
              {service.name} in London
            </h1>
            <p>Bring a vintage wooden photobooth to events, brand activations, parties and more in London, with high-quality photographs and instant keepsakes for your guests.</p>
            <p>{service.detail}</p>
            <h2 className="eyebrow" style={{ fontSize: "inherit" }}>The experience includes</h2>
            <ul className="inclusions">
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="small">{service.note}</p>
            <TrackedLink className="sketch-booking-link" href="#booking" />
          </div>
          <div className="supporting-photos">
            {[{ src: "/pixu-heart-strip-new.png", alt: "An I love pixü strip with four black-and-white group portraits", width: 304, height: 912 }, { src: "/pixu-pattern-strip-new.png", alt: "A patterned pixü strip with three portraits of two friends", width: 298, height: 913 }, { src: "/pixu-red-strip.png", alt: "A red pixü photo strip with four group portraits", width: 306, height: 919 }, { src: "/pixu-friends-black-strip.png", alt: "A black pixü photo strip with four portraits of three friends", width: 311, height: 936 }].map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="125px"
              />
            ))}
          </div>
        </section>
      ))}
      <section className="container section" aria-labelledby="photobooth-questions">
        <div className="mx-auto max-w-3xl">
          <h2 id="photobooth-questions">Planning your photobooth experience</h2>
          <p className="mt-5">From event photo strips to party keepsakes and branded event prints, explore <Link href="/#gallery" className="underline underline-offset-4">real photographs from PIXÜ events</Link> and <Link href="/about" className="underline underline-offset-4">the story behind the booth</Link>.</p>
          <div className="photobooth-faqs mt-8">
            {photoboothFaqs.map(({ question, answer }) => <details key={question} className="photobooth-faq">
              <summary>
                <h3>{question}</h3>
                <span className="photobooth-faq-icon" aria-hidden="true" />
              </summary>
              <div className="photobooth-faq-answer"><p>{answer}</p></div>
            </details>)}
          </div>
          <Link href="#booking" className="text-link mt-6 inline-block">Enquire about your event date</Link>
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
