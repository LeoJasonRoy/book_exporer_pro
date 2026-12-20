import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowDownWideNarrow, BookOpen, Compass, Search, Sparkles } from "lucide-react";
import SearchForm from "./components/SearchForm";
import BookList from "./components/BookList";

const API_BASE = "https://openlibrary.org/subjects";

const featuredCategories = [
  { label: "Science", value: "science" },
  { label: "Technology", value: "technology" },
  { label: "Fiction", value: "fiction" },
  { label: "History", value: "history" },
  { label: "Art & Design", value: "art" },
];

export default function App() {
  const [category, setCategory] = useState("science");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [retryCount, setRetryCount] = useState(0);

  // Fetch a subject whenever the selected category changes.
  useEffect(() => {
    let ignore = false;

    async function fetchBooks() {
      setLoading(true);
      setError("");
      setHasSearched(true);

      try {
        const response = await axios.get(
          `${API_BASE}/${encodeURIComponent(category)}.json`,
          { params: { limit: 24 } }
        );

        if (!ignore) {
          const works = Array.isArray(response.data?.works)
            ? response.data.works
            : [];
          setBooks(works);
          if (works.length === 0) {
            setError("No books were found for this category. Try another subject.");
          }
        }
      } catch (requestError) {
        if (!ignore) {
          setBooks([]);
          setError(
            requestError.response
              ? `The book service returned an error (${requestError.response.status}). Please try again.`
              : "We couldn't connect to Open Library. Check your internet connection and try again."
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchBooks();
    return () => {
      // Prevent an older request from updating the screen after a new search.
      ignore = true;
    };
  }, [category, retryCount]);

  function handleSearch(searchTerm) {
    const cleanTerm = searchTerm.trim().toLowerCase();
    if (!cleanTerm) return;
    // Convert a phrase such as "data science" to the subject slug expected by the API.
    setCategory(cleanTerm.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""));
  }

  const visibleBooks = [...books].sort((a, b) => {
    if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
    if (sortBy === "newest") return (b.first_publish_year || 0) - (a.first_publish_year || 0);
    return (b.edition_count || 0) - (a.edition_count || 0);
  });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line/80 bg-paper/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Book Explorer home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-white">
              <BookOpen size={20} strokeWidth={2.1} />
            </span>
            <span className="font-semibold tracking-tight">book<span className="text-forest">explorer</span></span>
          </a>
          <div className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Powered by Leo Roy Open Library
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-sage/60 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-amber/50 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-semibold text-forest">
                <Sparkles size={14} /> A little curiosity goes a long way
              </div>
              <h1 className="font-display text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Find the book<br />
                <span className="italic text-forest">that finds you.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
                Explore a world of ideas, stories and discoveries. Choose a subject and let your next great read find its way to you.
              </p>
              <div className="mt-9">
                <SearchForm onSearch={handleSearch} initialValue="science" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Popular:</span>
                {featuredCategories.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setCategory(item.value)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      category === item.value
                        ? "border-forest bg-forest text-white"
                        : "border-line bg-white/70 text-muted hover:border-forest hover:text-forest"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -left-3 top-10 h-24 w-24 rounded-full border border-forest/20 sm:-left-8" />
              <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                <div className="book-art book-art-green mt-12 flex h-56 flex-col justify-between rounded-2xl p-5 text-white shadow-soft sm:h-72 sm:p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">The curious mind</span>
                  <div>
                    <div className="mb-3 h-px w-10 bg-white/60" />
                    <p className="font-display text-3xl leading-tight sm:text-4xl">A world<br />of wonder</p>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/70">Explore · Learn · Grow</p>
                  </div>
                </div>
                <div className="book-art book-art-gold flex h-56 flex-col justify-between rounded-2xl p-5 text-ink shadow-soft sm:h-72 sm:p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/50">Stories within</span>
                  <div>
                    <div className="mb-3 h-px w-10 bg-ink/40" />
                    <p className="font-display text-3xl leading-tight sm:text-4xl">Turn the<br /><span className="italic">page.</span></p>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-ink/50">Your next chapter</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold shadow-soft">
                <Compass size={15} className="text-forest" /> Your reading journey starts here
              </div>
            </div>
          </div>
        </section>

        <section id="discover" className="border-t border-line bg-white/55">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-forest">The collection</p>
                <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Explore your interests</h2>
                <p className="mt-2 text-sm text-muted">
                  {hasSearched ? `Books for “${category.replaceAll("_", " ")}”` : "Choose a subject to discover books."}
                </p>
              </div>
              <label className="flex items-center gap-2 self-start rounded-xl border border-line bg-white px-3 py-2.5 text-xs font-semibold text-muted sm:self-auto">
                <ArrowDownWideNarrow size={15} />
                <span>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="bg-transparent text-ink outline-none"
                  aria-label="Sort books"
                >
                  <option value="popular">Most editions</option>
                  <option value="newest">Newest first</option>
                  <option value="title">Title A–Z</option>
                </select>
              </label>
            </div>

            {error && !loading ? (
              <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
                <Search className="mx-auto mb-3 text-amber-700" size={24} />
                <p className="font-semibold text-ink">Nothing to show just yet</p>
                <p className="mt-1 text-sm text-muted">{error}</p>
                <button onClick={() => setRetryCount((count) => count + 1)} className="mt-4 rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white hover:bg-forest-dark">
                  Try again
                </button>
              </div>
            ) : (
              <BookList books={visibleBooks} loading={loading} />
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Book Explorer. Made for curious minds.</p>
          <p>Leo Roy Book information provided by <a className="font-semibold text-forest underline-offset-4 hover:underline" href="https://openlibrary.org/" target="_blank" rel="noreferrer">Open Library</a>.</p>
        </div>
      </footer>
    </div>
  );
}