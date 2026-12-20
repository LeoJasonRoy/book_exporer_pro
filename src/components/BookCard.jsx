import { BookOpen, ExternalLink } from "lucide-react";

export default function BookCard({ book }) {
  const coverUrl = book.cover_id
    ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
    : null;
  const authors = book.authors?.map((author) => author.name).filter(Boolean).join(", ");
  const bookUrl = `https://openlibrary.org${book.key}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl bg-sage/60">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling?.classList.remove("hidden");
            }}
          />
        ) : null}
        <div className={`${coverUrl ? "hidden" : ""} flex flex-col items-center gap-2 text-forest/60`}>
          <BookOpen size={38} strokeWidth={1.3} />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Book cover</span>
        </div>
        {book.first_publish_year ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-forest shadow-sm">
            {book.first_publish_year}
          </span>
        ) : null}
      </div>
      <div className="px-1 pb-1 pt-4">
        <h3 className="line-clamp-2 min-h-[3rem] font-display text-xl leading-6 text-ink">{book.title || "Untitled"}</h3>
        <p className="mt-2 line-clamp-1 text-xs text-muted">{authors || "Author not listed"}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="text-[11px] font-medium text-muted">
            {book.edition_count ? `${book.edition_count} editions` : "Open Library"}
          </span>
          <a
            href={bookUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${book.title} on Open Library`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold text-forest transition hover:bg-sage"
          >
            Details <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}