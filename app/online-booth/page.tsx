"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  boothTemplates,
  boothLayouts,
  photoShapes,
  photoFilters,


  type PhotoShape,
  type BoothLayoutId,
  cameraErrorMessage,
  createComposite,
  requestCamera,
} from "@/lib/booth";
import { track } from "@/lib/analytics";
import TrackedLink from "../components/TrackedLink";
import BoothPhotoEditor from "../components/BoothPhotoEditor";
type Step = "landing" | "layout" | "permission" | "camera" | "preview";
export default function OnlineBooth() {
  const [step, setStep] = useState<Step>("landing");
  const [entering, setEntering] = useState(false);
  const [closing, setClosing] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  useEffect(() => {
    if (!entering) return;
    const reveal = window.setTimeout(() => setStep("layout"), 300);
    const finish = window.setTimeout(() => setEntering(false), 1000);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(finish);
    };
  }, [entering]);
  const [layoutId, setLayoutId] = useState<BoothLayoutId>("strip");
  const selectedLayout = boothLayouts.find((item) => item.id === layoutId)!;
  const count = selectedLayout.count;
  const [photos, setPhotos] = useState<string[]>([]);
  const [template, setTemplate] = useState(0);
  const [photoShape, setPhotoShape] = useState<PhotoShape>("Rectangle");
  const [filterIndex, setFilterIndex] = useState(0);
  const [baseImage, setBaseImage] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [captureIndex, setCaptureIndex] = useState<number | null>(null);

  const [flash, setFlash] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [exportFile, setExportFile] = useState<File | null>(null);
  const shareable = !!exportFile && typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [exportFile] });
  const video = useRef<HTMLVideoElement>(null);
  const panel = useRef<HTMLElement>(null);
  const layoutPicker = useRef<HTMLDivElement>(null);
  const chooseLayout = (direction: number) => {
    const next = (boothLayouts.findIndex(layout => layout.id === layoutId) + direction + boothLayouts.length) % boothLayouts.length;
    setLayoutId(boothLayouts[next].id);
    layoutPicker.current?.children[next]?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest", inline: "center" });
  };
  const stream = useRef<MediaStream | null>(null);
  const generation = useRef(0);
  const active = useRef(false);
  const stop = useCallback(() => {
    generation.current++;
    active.current = false;
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);
  useEffect(() => {
    if (step !== "landing") panel.current?.focus();
  }, [step]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden && active.current) {
        stop();
        setBusy(false);
        setCountdown(null);
        setCaptureIndex(null);
        setFlash(false);
        setStep("permission");
        setError(
          "Camera paused while you were away. Allow the camera to start again.",
        );
      }
    };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
    };
  }, [stop]);
  useEffect(() => {
    if (step !== "preview" || !photos.length) return;
    let cancelled = false;
    createComposite(photos, boothTemplates[template], layoutId, photoShape, photoFilters[filterIndex].value)
      .then(({ canvas }) => {
        if (cancelled) return;
        setBaseImage(canvas.toDataURL("image/png"));
      })
      .catch((e) => {
        if (!cancelled) setError(cameraErrorMessage(e));
      });
    return () => {
      cancelled = true;
    };
  }, [photos, template, step, layoutId, photoShape, filterIndex]);
  const resetCamera = useCallback(() => {
    stop();
    setPhotos([]);
    setExportFile(null);
    setBaseImage("");
    setError("");
    setCountdown(null);
    setCaptureIndex(null);

    setBusy(false);
    setFlash(false);
    setStep("permission");
  }, [stop]);
  useEffect(() => {
    if (!closing) return;
    const finish = window.setTimeout(() => {
      resetCamera();
      setStep("landing");
      setClosing(false);
      requestAnimationFrame(() => panel.current?.querySelector<HTMLButtonElement>(".booth-entry-ticket")?.focus());
    }, 720);
    return () => window.clearTimeout(finish);
  }, [closing, resetCamera]);
  const startCamera = async () => {
    if (active.current) return;
    stop();
    active.current = true;
    const operation = generation.current;
    setBusy(true);
    setError("");
    try {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia)
        throw new Error(
          "Camera access needs a supported browser on HTTPS (or localhost). Open this page in Safari or Chrome.",
        );
      const media = await requestCamera();
      if (operation !== generation.current) {
        media.getTracks().forEach((track) => track.stop());
        return;
      }
      stream.current = media;
      media.getVideoTracks()[0].onended = () => {
        if (active.current) {
          stop();
          setBusy(false);
          setStep("permission");
          setError("The camera disconnected. Reconnect it and try again.");
        }
      };
      if (!video.current)
        throw new Error("Camera preview unavailable. Please try again.");
      video.current.srcObject = media;
      await video.current.play();
      if (operation !== generation.current) return;
      setStep("camera");
      setBusy(false);
    } catch (e) {
      if (operation === generation.current) {
        stop();
        setBusy(false);
        setError(cameraErrorMessage(e));
        setStep("permission");
      }
    }
  };
  const retake = () => {
    resetCamera();
    void startCamera();
  };
  const capture = async () => {
    if (busy || !active.current || !video.current) return;
    const operation = generation.current;
    setBusy(true);
    setError("");
    setCaptureIndex(null);
    const wait = async (ms: number) => {
      await new Promise((resolve) => setTimeout(resolve, ms));
      if (operation !== generation.current) throw new Error("cancelled");
    };
    const captured: string[] = [];
    try {
      for (let i = 0; i < count; i++) {
        setCaptureIndex(i + 1);
        for (let n = 3; n > 0; n--) {
          setCountdown(n);
          await wait(1000);
        }
        setCountdown(null);
        const element = video.current;
        if (!element || element.readyState < 2 || !element.videoWidth)
          throw new Error("The camera isn’t ready. Please restart the camera.");
        const canvas = document.createElement("canvas");
        canvas.width = element.videoWidth;
        canvas.height = element.videoHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Capture unavailable in this browser.");
        // Mirror both the preview and export, preserving the entire camera frame.
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(element, 0, 0);
        captured.push(canvas.toDataURL("image/png"));
        setFlash(true);
        await wait(180);
        setFlash(false);
        await wait(450);
      }
      stop();
      setPhotos(captured);
      setExportFile(null);
      setStep("preview");
      setBusy(false);
      setCaptureIndex(null);
      track("online_booth_completed");
    } catch (e) {
      if (operation === generation.current) {
        setError(cameraErrorMessage(e));
        setCountdown(null);
        setCaptureIndex(null);
        setFlash(false);
        setBusy(false);
      }
    }
  };
  const download = () => {
    if (!exportFile) return;
    const url = URL.createObjectURL(exportFile);
    const link = document.createElement("a");
    link.href = url;
    link.download = exportFile.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  const share = async () => {
    if (!exportFile) return;
    try {
      await navigator.share({ files: [exportFile], title: "A PIXÜ moment" });
    } catch (e) {
      if (!(e instanceof Error && e.name === "AbortError"))
        setError("Sharing isn’t available here. Download the image instead.");
    }
  };
  return (
    <main id="main" className="container booth-shell">
      <header className="booth-heading">
        <h1>
          <em>pixü &amp; friends</em>
        </h1>
        <p>Your online photobooth.</p>
      </header>
      <section
        ref={panel}
        tabIndex={-1}
        className={`booth-panel${step === "landing" ? " booth-brand" : " booth-sketch-stage"}${entering ? " is-entering" : ""}`}
        aria-label="Online photobooth"
        data-step={step}
        aria-busy={entering || closing}
      >
       {step !== "landing" && <button type="button" className="booth-close" aria-label="close booth and return to welcome" title="back to welcome" disabled={closing} onClick={() => {
         if (closing) return;
         stop();
         setEntering(false);
         if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
           resetCamera();
           setStep("landing");
           requestAnimationFrame(() => panel.current?.querySelector<HTMLButtonElement>(".booth-entry-ticket")?.focus());
         } else {
           setClosing(true);
         }
       }}><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>}
       {(entering || closing) && <div className={`booth-curtain-transition${closing ? " is-closing" : ""}`} aria-hidden="true"><span /><span /></div>}
        {step === "landing" && (
          <>
            <Image className="booth-illustration booth-ink-transparent" src="/online-booth-couple-sketch.svg" alt="A couple posing together beside the vintage PIXÜ photobooth, with one holding up a playful pose" width={720} height={620} priority />
            <div className="booth-intro-copy">
            <h2 className="booth-chat-bubble">
              Pull up a friend.
              <br />
              <em>Or steal a moment.</em>
            </h2>
            <p>
              Choose a layout, take your photos and make them yours with playful finishes.
            </p>
            <button
              className="booth-entry-ticket"
              disabled={entering}
              onClick={() => {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStep("layout");
                else setEntering(true);
                track("online_booth_started");
              }}
            >
              <span className="booth-ticket-copy"><span className="booth-ticket-title">Enter the booth</span></span>
              <svg className="booth-ticket-door" viewBox="0 0 32 40" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="m5 36 1-31 22 1-1 30M3 37h27" /><path className="ticket-door-leaf" d="m7 6 15 4-1 25-15 1 1-30Z" /><path d="m17 21 1 .2" strokeWidth="2.5" /></svg>
            </button>
            <p className="booth-device-note">Best on desktop. Works on mobile too.</p>
            </div>
          </>
        )}
        {step === "layout" && (
          <>
            <h2>Choose your layout.</h2>
            <div className="booth-layout-carousel">
            <button type="button" className="layout-arrow" aria-label="Previous layout" onClick={() => chooseLayout(-1)}>‹</button>
            <div className="booth-layouts" ref={layoutPicker}>
              {boothLayouts.map((layout) => (
                <button
                  key={layout.id}
                  className="layout-option"
                  aria-label={layout.name}
                  aria-pressed={layoutId === layout.id}
                  onClick={event => { setLayoutId(layout.id); event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); }}
                >
                  <span className={`layout-diagram format-${layout.id}`} aria-hidden="true">
                    {Array.from({ length: layout.count }, (_, i) => <i key={i} />)}
                  </span>
                </button>
              ))}
            </div>
            <button type="button" className="layout-arrow" aria-label="Next layout" onClick={() => chooseLayout(1)}>›</button>
            </div>
            <p className="layout-selection-caption" aria-live="polite">{selectedLayout.name} <span> / {String(boothLayouts.findIndex(layout => layout.id === layoutId) + 1).padStart(2, "0")} of {String(boothLayouts.length).padStart(2, "0")}</span></p>
            <button className="button" onClick={() => setStep("permission")}>
              Continue
            </button>
          </>
        )}
        {step === "permission" && (
          <div className="booth-permission-content">
            <svg className="booth-permission-camera" width="132" height="112" viewBox="0 0 144 122" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M25 38c-5 .2-8 3.2-8 8l1 49c.2 5 3.3 8 8.5 7.7l91-1.6c5-.1 8-3.7 7.7-8.6l-1.7-46.7c-.2-5.3-3.1-8.2-8.3-8.2L25 38Z" />
              <path d="m23 44 91-1.2M24 95l90-1.4M20 55l12-.2.6 36.2-11.4.2M24 61l4-.1M24 67l4-.1M24 73l4-.1M24 79l4-.1M24 85l4-.1" opacity=".55" />
              <path d="m42 37 3-13 31-.8 4 13M48 29l22-.5M102 36l.5-7 11-.3.8 7.3" />
              <path d="m46 36 .9-8.7 26-.6 1.5 9" opacity=".45" />
              <path d="M99 68c.6 12.5-8.5 22.6-21 23-12.3.4-22.4-8.8-22.7-21.2-.3-12.2 8.8-22.5 21-22.8 12.2-.4 22.1 8.7 22.7 21Z" />
              <path d="M93 68.8c.3 8.9-6.3 16.2-15.2 16.5-9 .3-16.1-6.2-16.5-15.2-.4-8.8 6.2-16.1 15-16.5 9-.4 16.4 6.2 16.7 15.2Z" />
              <path d="M68 67c.7-4.6 3.8-7.5 8.2-8.1M69.5 73.5l.3 1.5" strokeWidth="2" />
              <path d="m102 49 14-.2.2 10.3-14 .3-.2-10.4Z" />
              <path d="m106 54 6-.1" opacity=".55" />
              <path d="M17 51c-10-2-11.5 7.8-9.3 17.1 2 8.6 4.5 18.6 10.2 21.8M123 52c9.7 2.7 12.4 12.4 7.3 21.4" opacity=".5" />
              <path d="m114 10 1.4 6.6 6.6 1.4-6.6 1.4L114 26l-1.4-6.6-6.6-1.4 6.6-1.4L114 10ZM130 28v6M127 31h6" strokeWidth="1.2" />
              <path d="m32 111 72-1.2" opacity=".3" />
            </svg>
            <h2>Let’s see you.</h2>
            <p>
              Allow camera access to take your photographs. No microphone, no
              uploads. Your photos stay in this browser until you choose to
              download or share them.
            </p>
            <div className="actions">
              <button className="button" disabled={busy} onClick={startCamera}>
                {busy ? "Waiting for your camera…" : "Allow camera"}
              </button>
              <button
                className="button button-outline"
                onClick={() => {
                  stop();
                  setBusy(false);
                  setError("");
                  setStep("layout");
                }}
              >
                Back to layouts
              </button>
            </div>
          </div>
        )}
        <div hidden={step !== "camera"}>
          <h2>{busy ? "Make it a moment." : "Ready when you are."}</h2>
          <div className="booth-camera" style={{ aspectRatio: "16 / 9" }}>
            <video
              ref={video}
              autoPlay
              playsInline
              muted
              aria-label="Live camera preview"
            />
            {count > 1 && captureIndex !== null && (
              <span className="booth-photo-progress" aria-live="polite">
                {captureIndex}/{count}
              </span>
            )}
            {countdown !== null && (
              <span className="countdown" role="status" aria-live="assertive">
                {countdown}
              </span>
            )}
            {flash && <span className="camera-flash" aria-hidden="true" />}
          </div>
          <p className="small">
            {count > 1
              ? `${count} photographs, automatically. Three seconds to find each pose.`
              : "One photograph. Three seconds to find your pose."}
          </p>
          <div className="actions">
            <button className="button" disabled={busy} onClick={capture}>
              {busy
                ? "Capturing…"
                : count > 1
                  ? "Start the countdown"
                  : "Take my photo"}
            </button>
            <button className="button button-outline" onClick={resetCamera}>
              Cancel & stop camera
            </button>
          </div>
        </div>
        {step === "preview" && (
          <div className="booth-preview">
            {baseImage ? <BoothPhotoEditor image={baseImage} onExport={setExportFile} /> : <p role="status">Preparing your photo…</p>}
            <div>
              <h2>
                That’s <em>a keeper.</em>
              </h2>
              <p>
                Choose a finish for your {selectedLayout.name.toLowerCase()}.
              </p>
              <div className="template-options finish-swatches" role="group" aria-label="Frame colour">
                {boothTemplates.map((item, i) => (
                  <button
                    key={item.name}
                    aria-label={item.name}
                    title={item.name}
                    style={{ backgroundColor: item.background }}
                    aria-pressed={template === i}
                    onClick={() => {
                      if (i !== template) {
                        setExportFile(null);
                        setTemplate(i);
                      }
                    }}
                  >
                    <span className="sr-only">{item.name}</span>
                  </button>
                ))}
              </div>
              <label className="booth-shape-picker">Photo shape
                <select value={photoShape} onChange={event => { setExportFile(null); setPhotoShape(event.target.value as PhotoShape); }}>
                  {photoShapes.map(shape => <option key={shape}>{shape}</option>)}
                </select>
              </label>
              <fieldset className="booth-filter-picker">
                <legend>Photo filter</legend>
                <div>{photoFilters.map((filter, index) => <button type="button" key={filter.name} aria-pressed={filterIndex === index} onClick={() => { setExportFile(null); setFilterIndex(index); }}>{filter.name}</button>)}</div>
              </fieldset>
              <div className="actions">
                <button
                  className="button"
                  onClick={download}
                  disabled={!exportFile}
                >
                  {exportFile ? "Download image" : "Preparing image…"}
                </button>
                {shareable && (
                  <button
                    className="button button-outline"
                    onClick={share}
                    disabled={!exportFile}
                  >
                    Share
                  </button>
                )}
                <button className="text-link" onClick={retake}>
                  Retake {count > 1 ? "photos" : "photo"}
                </button>
              </div>
              <p className="small" style={{ marginTop: 24 }}>
                Want this at your event?
              </p>
              <TrackedLink
                href="/experiences#booking"
                className="text-link"
                event="online_booth_booking_clicked"
              >
                Book the PIXÜ booth
              </TrackedLink>
            </div>
          </div>
        )}
        {error && (
          <p role="alert" className="form-status">
            {error}
          </p>
        )}
      </section>
      <p className="camera-privacy">
        Made in your browser. Kept by you.{" "}
        <Link href="/privacy">Camera privacy</Link>
      </p>
      {step === "landing" && (
        <details className="booth-suggestions">
          <summary>
            <span>More little moments, coming soon.</span>
            <span className="booth-suggestions-hint">Have an idea? Leave us a note <span aria-hidden="true">+</span></span>
          </summary>
          <form onSubmit={(event) => {
            event.preventDefault();
            const note = suggestion.trim();
            if (!note) return;
            window.location.href = `mailto:info@pixustudios.com?subject=${encodeURIComponent("pixü & friends — a little idea")}&body=${encodeURIComponent(note)}`;
          }}>
            <p>More features are on the way. Tell us what you’d love to see inside the booth.</p>
            <label htmlFor="booth-suggestion">Your little idea</label>
            <textarea id="booth-suggestion" name="suggestion" rows={3} maxLength={1500} required value={suggestion} onChange={(event) => setSuggestion(event.target.value)} placeholder="A new finish, a fun feature, a little something missing…" />
            <div className="booth-suggestions-send">
              <button className="button button-outline" type="submit" disabled={!suggestion.trim()}>Email your idea</button>
              <span>Opens your email app. Press send there to share your note.</span>
            </div>
          </form>
        </details>
      )}
    </main>
  );
}
