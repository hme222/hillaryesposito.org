import React from "react";
import IPhoneFrame from "./IPhoneFrame";

export type PhoneRowScreen = { src: string; alt: string; caption: string };

/**
 * @status: stable
 * @purpose: A row of real app screens, each in the shared iPhone with a caption, that enlarge on click through PhoneZoom. Pass the screens in the order a person sees them. `app` picks the screen's own backdrop (the app's dark background shows in the thin strips beside a capture). Use it where a case study needs more than one screen at a time; for one screen use IPhoneFrame directly, for the UX Woman guide use GuidePhone, and for a video use the page's own device.
 */
export default function PhoneRow({ screens, app, label }: { screens: PhoneRowScreen[]; app: "grove" | "knowunity"; label: string }) {
  return (
    <div className="fp-phoneRow" role="group" aria-label={label} style={{ ["--phone-cols" as string]: screens.length > 4 ? 5 : 4 }}>
      {screens.map((s) => (
        <figure key={s.src}>
          <IPhoneFrame label={s.alt} className={`iph--shot iph--${app}`}>
            <img src={s.src} alt="" width={780} height={1688} loading="lazy" decoding="async" />
          </IPhoneFrame>
          <figcaption>{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
