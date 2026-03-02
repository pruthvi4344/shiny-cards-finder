import { useState } from "react";
import { Sparkles } from "lucide-react";
import { api } from "@/services/api";
import { useApi } from "@/hooks/useApi";
import CreditCardItem from "@/components/CreditCardItem";
import LoadingCards from "@/components/LoadingCards";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";

const types = ["traveler", "student", "business", "cashback", "rewards", "low-interest"];

const Recommendations = () => {
  const [selectedType, setSelectedType] = useState("traveler");

  const { data, loading, error, refetch } = useApi(
    () => api.getRecommendations(selectedType),
    [selectedType]
  );

  return (
    <div className="container mx-auto px-6 py-10">
      <PageHeader
        title="Recommendations"
        subtitle="Get personalized credit card suggestions based on your spending profile."
        icon={<Sparkles className="h-8 w-8" />}
      />

      <div className="flex flex-wrap gap-2 mb-10">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
              selectedType === t
                ? "bg-gradient-gold text-navy-dark shadow-gold"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-accent/30"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading && <LoadingCards />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && data && data.length === 0 && (
        <p className="text-center text-muted-foreground py-16">No recommendations found for "{selectedType}".</p>
      )}
      {!loading && !error && data && data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((card, i) => (
            <CreditCardItem key={card.id || card.name + i} card={card} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
