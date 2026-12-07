import React from "react";
import "../../styles/iphone.css";

/**
 * @status: stable
 * @purpose: One iPhone for the whole portfolio: a titanium frame, black glass bezel, Dynamic Island with camera, side buttons, a 9:41 status bar with signal, Wi-Fi and battery, and a home bar, drawn in CSS at the real 393 by 852 proportion and sized from its own width. Children are the screen's content, set in the site's three sizes. Pass a className to give the screen its own palette. Pass a label when the phone is the only description of its screen; leave it out when the page already describes it. Use it instead of the older phone frames (rp-device, fp-capture, rp-phoneReel); for phone video or a picture, put it inside the frame's content. No Apple logo or artwork.
 */
export default function IPhoneFrame({ label, className, children }: { label?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className ? `iph ${className}` : "iph"} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <div className="iph__body">
        <div className="iph__screen">
          <span className="iph__island" />
          <div className="iph__status" aria-hidden="true">
            <span>9:41</span>
            <span className="iph__icons">
              <svg viewBox="0 0 18 12" focusable="false"><rect x="0" y="8" width="3" height="4" rx=".8" /><rect x="5" y="5.5" width="3" height="6.5" rx=".8" /><rect x="10" y="3" width="3" height="9" rx=".8" /><rect x="15" y="0" width="3" height="12" rx=".8" /></svg>
              <svg viewBox="0 0 16 12" focusable="false"><path d="M8 11.4l2-2.1a2.8 2.8 0 0 0-4 0z" /><path d="M3.8 7.1a6.1 6.1 0 0 1 8.4 0l-1.4 1.5a4.1 4.1 0 0 0-5.6 0z" /><path d="M1 4.2a10 10 0 0 1 14 0l-1.4 1.5a8 8 0 0 0-11.2 0z" /></svg>
              <svg viewBox="0 0 27 12" focusable="false"><rect x=".6" y=".6" width="22" height="10.8" rx="3.4" fill="none" stroke="currentColor" strokeOpacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2.2" /><path d="M24.2 4v4c.9-.3 1.6-1.1 1.6-2s-.7-1.7-1.6-2z" opacity=".45" /></svg>
            </span>
          </div>
          <div className="iph__content" aria-hidden="true">{children}</div>
          <span className="iph__home" />
        </div>
      </div>
    </div>
  );
}
