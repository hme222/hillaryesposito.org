import React from "react";
import GuidePhone from "./GuidePhone";

/**
 * @status: stable
 * @purpose: Two tilted iPhones for the Home page's UX Woman card: the guide's start screen in front and question 1 of 4 behind it, bleeding off the bottom of the card. Live HTML, so it is sharp and carries no baked-in tags. Decorative: the card's own title names the case, so the phones are hidden from assistive tech and are not enlarged (the card is a link). Use it only as a Home card picture; for the case study use GuidePhone, and for other cases use PhoneReel.
 */
export default function GuidePhonePair() {
  return (
    <div className="hgp" aria-hidden="true">
      <div className="hgp__back"><GuidePhone kind="question" label="" /></div>
      <div className="hgp__front"><GuidePhone kind="start" label="" /></div>
    </div>
  );
}
