"use client";

import { useEffect, useRef } from "react";
import type { Review } from "@/lib/site";
import { REVIEW_SCROLL_IDLE_MS, REVIEW_SCROLL_SPEED, wrapReviewScroll } from "@/lib/review-scroll";

export default function ReviewStrip({ reviews }: { reviews: Review[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const originalGroup = useRef<HTMLDivElement>(null);
  const moving = reviews.length > 1;

  useEffect(() => {
    const element = viewport.current;
    const group = originalGroup.current;
    if (!element || !group) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let width = 0;
    let position = element.scrollLeft;
    let expected = element.scrollLeft;
    let idleUntil = 0;
    let dragging = false;
    let touching = false;
    let pointer: number | null = null;
    let dragX = 0;
    let dragPosition = 0;
    let lastTime = 0;
    let frame = 0;
    let visible = false;
    const interact = () => { idleUntil = performance.now() + REVIEW_SCROLL_IDLE_MS; };
    const write = (next: number) => {
      position = next;
      element.scrollLeft = next;
      expected = element.scrollLeft;
    };
    const resize = () => {
      const phase = width > 0 ? (wrapReviewScroll(position, width) - width) / width : 0;
      width = group.getBoundingClientRect().width;
      write(moving && !reduced ? width * (1 + phase) : 0);
      lastTime = 0;
    };
    const scroll = () => {
      // Native touch/trackpad/scrollbar movement differs from our last written position.
      if (Math.abs(element.scrollLeft - expected) > 1) {
        position = element.scrollLeft;
        expected = position;
        interact();
      }
    };
    const down = (event: PointerEvent) => {
      interact();
      if (event.pointerType === "touch") { touching = true; return; }
      if (event.button !== 0) return;
      dragging = true;
      pointer = event.pointerId;
      dragX = event.clientX;
      dragPosition = element.scrollLeft;
      element.dataset.dragging = "true";
      element.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointer) return;
      interact();
      write(dragPosition - (event.clientX - dragX));
    };
    const up = (event: PointerEvent) => {
      if (pointer !== null && event.pointerId !== pointer) return;
      dragging = false;
      touching = false;
      pointer = null;
      delete element.dataset.dragging;
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
      interact();
    };
    const key = (event: KeyboardEvent) => {
      let next: number;
      if (event.key === "ArrowRight") next = element.scrollLeft + element.clientWidth * 0.75;
      else if (event.key === "ArrowLeft") next = element.scrollLeft - element.clientWidth * 0.75;
      else if (event.key === "Home") next = moving && !reduced ? width : 0;
      else if (event.key === "End") next = moving && !reduced ? width * 2 - element.clientWidth : element.scrollWidth - element.clientWidth;
      else return;
      event.preventDefault();
      interact();
      write(moving && !reduced ? wrapReviewScroll(next, width) : next);
    };
    const tick = (now: number) => {
      const elapsed = lastTime ? Math.min(now - lastTime, 50) / 1000 : 0;
      lastTime = now;
      if (moving && !reduced && width > 0 && visible && !document.hidden && !dragging && !touching && now >= idleUntil) {
        write(wrapReviewScroll(position + REVIEW_SCROLL_SPEED * elapsed, width));
      }
      frame = requestAnimationFrame(tick);
    };
    const preference = () => { reduced = motion.matches; resize(); };
    const observer = new ResizeObserver(resize);
    observer.observe(group);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; lastTime = 0; });
    visibility.observe(element);
    resize();
    element.addEventListener("scroll", scroll, { passive: true });
    element.addEventListener("wheel", interact, { passive: true });
    element.addEventListener("touchstart", interact, { passive: true });
    element.addEventListener("touchmove", interact, { passive: true });
    element.addEventListener("touchend", interact, { passive: true });
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("lostpointercapture", up);
    element.addEventListener("keydown", key);
    motion.addEventListener("change", preference);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      element.removeEventListener("scroll", scroll);
      element.removeEventListener("wheel", interact);
      element.removeEventListener("touchstart", interact);
      element.removeEventListener("touchmove", interact);
      element.removeEventListener("touchend", interact);
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
      element.removeEventListener("lostpointercapture", up);
      element.removeEventListener("keydown", key);
      motion.removeEventListener("change", preference);
      delete element.dataset.dragging;
    };
  }, [moving, reviews.length]);

  return <div ref={viewport} className="client-review-window" data-moving={moving} tabIndex={0} role="region" aria-label="Client reviews. Swipe, drag or use the left and right arrow keys to browse. Automatic scrolling resumes when you stop.">
    <div className="client-review-track">
      {(moving ? [-1, 0, 1] : [0]).map(instance => <div ref={instance === 0 ? originalGroup : undefined} className="client-review-group" key={instance} aria-hidden={instance !== 0 ? true : undefined} inert={instance !== 0 ? true : undefined}>
        {reviews.map((review, index) => <figure className="client-review-card" key={review.url || index}>
          <p className="client-review-stars" aria-label={review.rating + " out of 5 stars"}>{"\u2605".repeat(Math.min(5, Math.max(0, Math.round(review.rating))))}</p>
          <blockquote><p>{review.text}</p></blockquote>
          <figcaption><span className="client-review-author">{review.name.trim().split(/\s+/)[0]}</span>{review.date && <span>{review.date}</span>}</figcaption>
        </figure>)}
      </div>)}
    </div>
  </div>;
}
