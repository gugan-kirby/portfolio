import { IDENTITY } from "@/lib/content";
import { LocalTime } from "./LocalTime";
import { MotionToggle } from "./MotionToggle";

export function TopBar() {
  return (
    <header className="topbar">
      <a href="#top" className="topbar__mark" aria-label={`${IDENTITY.fullName}, back to top`}>
        gugan<span className="caret caret--inline" aria-hidden="true" />
      </a>
      <p className="topbar__meta">
        <span className="topbar__city">{IDENTITY.location.split(",")[0]}</span>
        <span className="topbar__city" aria-hidden="true">·</span>
        <LocalTime /> <span>IST</span>
      </p>
      <MotionToggle />
    </header>
  );
}
