import React from "react";
import IPhoneFrame from "./IPhoneFrame";

export type GuideScreenKind = "start" | "question" | "renewal";

/**
 * @status: stable
 * @purpose: One screen of the UX Woman Medicaid guide as a live iPhone: the start screen, question 1 of 4, or the renewal date. The words are copied from the guide's own screens, with nothing added. The screen uses the guide's own look, copied from its original pictures. Use it for the case study's hero and its guide section; for any other phone use IPhoneFrame directly.
 */
export default function GuidePhone({ kind, label }: { kind: GuideScreenKind; label: string }) {
  return (
    <IPhoneFrame label={label} className="iph--guide">
      <span className="iph__tag">Design concept</span>
      {kind === "start" && (
        <>
          <b className="iph__h">Understand the Medicaid work requirement</b>
          <span className="iph__q">What do you need?</span>
          <span className="iph__opt iph__opt--on">See if it may apply to me</span>
          <span className="iph__opt">Dates</span>
          <span className="iph__opt">I got a letter</span>
          <span className="iph__btn">Talk to a person</span>
        </>
      )}
      {kind === "question" && (
        <>
          <span className="iph__step">Question 1 of 4</span>
          <b className="iph__h">Do you have Medicaid in New York?</b>
          <span className="iph__opt">Yes, I have it now</span>
          <span className="iph__opt">Not yet, I plan to apply</span>
          <span className="iph__opt">No</span>
          <span className="iph__opt">I do not know</span>
          <span className="iph__btn iph__btn--teal">Continue</span>
        </>
      )}
      {kind === "renewal" && (
        <>
          <b className="iph__h">Your renewal date</b>
          <span className="iph__q">Starts Jan 1, 2027. Your own date decides.</span>
          <span className="iph__field">mm/dd/yyyy</span>
          <span className="iph__note"><b>On or before Feb 1, 2027:</b> not needed at that renewal</span>
        </>
      )}
    </IPhoneFrame>
  );
}
