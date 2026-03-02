import { useState, useCallback } from "react";
import { Search as SearchIcon } from "lucide-react";
import { api, CreditCard } from "@/services/api";
import { useApi } from "@/hooks/useApi";
import CreditCardItem from "@/components/CreditCardItem";
import LoadingCards from "@/components/LoadingCards";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";

const SearchCards = () => {
  const [keyword, setKeyword] = useState("");
  const [searchTerm, setSearchTerm] = useState<string | null>(null);

  const { data: allCards, loading: loadingAll, error: errorAll, refetch: refetchAll } = useApi(
    () => api.getAllCards(),
    []
  );

  const { data: searchResults, loading: loadingSearch, error: errorSearch, refetch: refetchSearch } = useApi(
    () => (searchTerm ? api.searchCards(searchTerm) : Promise.resolve(null)),
    [searchTerm]
  );

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      setSearchTerm(keyword.trim());
    }
  }, [keyword]);

  const cards: CreditCard[] = searchTerm ? (searchResults || []) : (allCards || []);
  const loading = searchTerm ? loadingSearch : loadingAll;
  const error = searchTerm ? errorSearch : errorAll;
  const refetch = searchTerm ? refetchSearch : refetchAll;

  return (
    <div className="container mx-auto px-6 py-10">
      <PageHeader
        title="Search Credit Cards"
        subtitle="Browse all cards or search by keyword to find what you need."
        icon={<SearchIcon className="h-8 w-8" />}
      />

      <form onSubmit={handleSearch} className="flex gap-3 mb-10 max-w-xl">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. cashback, travel, rewards..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 rounded-lg bg-gradient-gold text-navy-dark font-semibold text-sm hover:shadow-gold transition-all"
        >
          Search
        </button>
      </form>

      {searchTerm && !loading && (
        <p className="text-sm text-muted-foreground mb-6">
          Showing results for "<span className="font-semibold text-foreground">{searchTerm}</span>"
          <button onClick={() => { setSearchTerm(null); setKeyword(""); }} className="ml-2 text-accent hover:underline">
            Clear
          </button>
        </p>
      )}

      {loading && <LoadingCards />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && cards.length === 0 && (
        <p className="text-center text-muted-foreground py-16">No cards found.</p>
      )}
      {!loading && !error && cards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <CreditCardItem key={card.id || card.name + i} card={card} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchCards;
