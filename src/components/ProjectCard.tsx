import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type Props = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  image?: string;
  className?: string;
};

export default function ProjectCard({
  title,
  description,
  tags,
  href,
  image,
  className,
}: Props) {
  const card = (
    <article
      className={clsx(
        "group rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors overflow-hidden",
        "bg-zinc-900/40 hover:bg-zinc-900/60",
        className
      )}
    >
      {image && (
        <div className="relative aspect-video w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            priority={false}
          />
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-sm text-zinc-300 mb-3">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-full border border-zinc-700 text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );

  return href ? (
    <Link href={href} target="_blank" rel="noreferrer">
      {card}
    </Link>
  ) : (
    card
  );
}
