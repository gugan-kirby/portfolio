import { BASE } from "@/lib/base";

/** A real screenshot in a minimal browser frame. The address bar shows the real domain. */
export function BrowserFrame({ shot, domain, alt }: { shot: string; domain: string; alt: string }) {
  const src = (w: number) => `${BASE}/assets/projects/${shot}-${w}.webp`;
  return (
    <figure className="frame">
      <div className="frame__bar" aria-hidden="true">
        <span className="frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame__url mono">{domain}</span>
      </div>
      <img
        className="frame__shot"
        src={src(1280)}
        srcSet={`${src(720)} 720w, ${src(1280)} 1280w, ${src(1920)} 1920w`}
        sizes="(max-width: 1023px) 92vw, 56vw"
        width={1920}
        height={1200}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}
