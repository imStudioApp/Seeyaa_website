"use client";

import { useRef, type MouseEvent } from "react";
import { ASSET_ROOT } from "../site";

export function PreviewButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function openPreview(event: MouseEvent<HTMLAnchorElement>) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    dialog.current.showModal();
    void video.current?.play().catch(() => undefined);
  }

  return (
    <>
      <a className="button button-primary" href={`${ASSET_ROOT}/onboarding.mp4`} onClick={openPreview}>
        <span className="play-icon" aria-hidden="true" />
        Watch the preview
      </a>
      <dialog className="preview-dialog" ref={dialog} aria-labelledby="preview-title" onClose={() => video.current?.pause()}>
        <div className="dialog-heading">
          <h2 id="preview-title">Seeyaa onboarding</h2>
          <form method="dialog">
            <button type="submit" className="close-button" aria-label="Close preview">×</button>
          </form>
        </div>
        <video ref={video} controls playsInline preload="none" poster={`${ASSET_ROOT}/onboarding-poster.jpg`} aria-label="Silent animation of an eye surrounded by objects to spot">
          <source src={`${ASSET_ROOT}/onboarding.mp4`} type="video/mp4" />
        </video>
      </dialog>
    </>
  );
}
