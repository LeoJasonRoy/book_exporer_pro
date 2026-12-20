import { BookOpen } from "lucide-react";
import BookCard from "./BookCard";

function BookSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-line bg-white p-3">
      <div className="h-52 rounded-xl bg-stone-200" />
      <div className="mt-4 h-4 w-4/5 rounded bg-stone-200" />
      <div className="mt-2 h-3 w-2/5 rounded bg-stone-100" />
      <div className="mt-5 h-3 w-3/5 rounded bg-stone-100" />
    </div>
  );
}

export default function BookList({ books, loading }) {
  if (loading) {
    return (
      <div aria-label="Loading books" aria-live="polite" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => <BookSkeleton key={index} />)}
      </div>
    );
  }

  if (!books.length) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-white/70 py-16 text-center">
        <BookOpen className="mx-auto mb-3 text-muted" size={30} />
        <p className="font-semibold">No books available</p>
        <p className="mt-1 text-sm text-muted">Try searching for another category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => <BookCard key={book.key} book={book} />)}
    </div>
  );
}