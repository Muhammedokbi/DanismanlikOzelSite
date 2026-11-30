import Image from "next/image";
import { Scribble } from "./Scribble";

export function Portrait({ src, alt, note, priority }: { src: string; alt: string; note?: string; priority?: boolean }) {
  return (
    <figure className="photo">
      <div className="photo-img">
        {src ? <Image src={src} alt={alt} fill sizes="(min-width: 900px) 400px, 90vw" priority={priority} /> : null}
      </div>
      {note ? (
        <figcaption>
          {note}
          <Scribble />
        </figcaption>
      ) : null}
    </figure>
  );
}
