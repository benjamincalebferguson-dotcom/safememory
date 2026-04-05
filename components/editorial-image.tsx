import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  body?: string;
  priority?: boolean;
};

export function EditorialImage({
  src,
  alt,
  eyebrow,
  title,
  body,
  priority,
}: EditorialImageProps) {
  return (
    <figure className="editorial-image">
      <div className="editorial-image__media">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 980px) 100vw, 40vw"
          className="editorial-image__asset"
        />
      </div>
      {eyebrow || title || body ? (
        <figcaption className="editorial-image__caption">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h3>{title}</h3> : null}
          {body ? <p>{body}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
