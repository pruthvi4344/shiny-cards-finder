import { useState, useCallback } from "react";
import { Type, CheckCircle, ArrowRight } from "lucide-react";
import { api, SpellCheckResult } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import ErrorMessage from "@/components/ErrorMessage";

const SpellCheck = () => {
  const [word, setWord] = useState("");
  const [result, setResult] = useState<SpellCheckResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.spellCheck(word.trim());
      setResult(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [word]);

  return (
    <div className="container mx-auto px-6 py-10">
      <PageHeader
        title="Spell Check & Word Completion"
        subtitle="Check spelling or get word completions for better search results."
        icon={<Type className="h-8 w-8" />}
      />

      <form onSubmit={handleCheck} className="flex gap-3 mb-10 max-w-xl">
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="e.g. travle, cashbak, rewrds..."
          className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-gradient-gold text-navy-dark font-semibold text-sm hover:shadow-gold transition-all disabled:opacity-50"
        >
          {loading ? "Checking..." : "Check"}
        </button>
      </form>

      {error && <ErrorMessage message={error} onRetry={() => handleCheck({ preventDefault: () => {} } as React.FormEvent)} />}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.original}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-xl"
          >
            <div className="bg-card rounded-xl shadow-card border border-border p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-lg bg-accent/15 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Input</p>
                  <p className="font-display text-lg font-bold text-foreground">"{result.original}"</p>
                </div>
              </div>

              {result.corrected && (
                <div className="flex items-center gap-3 mb-5 p-3 rounded-lg bg-accent/5 border border-accent/20">
                  <ArrowRight className="h-4 w-4 text-accent" />
                  <span className="text-sm text-muted-foreground">Corrected:</span>
                  <span className="font-semibold text-foreground">{result.corrected}</span>
                </div>
              )}

              {result.suggestions && result.suggestions.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Suggestions</p>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => setWord(s)}
                        className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-accent/15 hover:text-accent-foreground transition-colors cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(!result.suggestions || result.suggestions.length === 0) && !result.corrected && (
                <p className="text-sm text-muted-foreground">No suggestions found. The word might be correct!</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SpellCheck;
