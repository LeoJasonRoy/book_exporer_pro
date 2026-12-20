import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchForm({ onSearch, initialValue = "" }) {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    const value = searchTerm.trim();
    if (value) onSearch(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl items-center rounded-2xl border border-line bg-white p-2 shadow-soft focus-within:border-forest">
      <Search size={19} className="ml-3 shrink-0 text-muted" />
      <input
        type="text"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Try science, fiction, technology..."
        aria-label="Enter a book category"
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-ink outline-none placeholder:text-stone-400"
      />
      <button
        type="submit"
        disabled={!searchTerm.trim()}
        className="rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        Explore
      </button>
    </form>
  );
}