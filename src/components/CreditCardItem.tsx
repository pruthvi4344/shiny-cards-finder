import { motion } from "framer-motion";
import type { CreditCard } from "@/services/api";
import { CreditCard as CardIcon, Award, Percent, DollarSign } from "lucide-react";

interface CreditCardItemProps {
  card: CreditCard;
  index?: number;
}

const CreditCardItem = ({ card, index = 0 }: CreditCardItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="group bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 border border-border overflow-hidden hover:-translate-y-1"
    >
      {/* Card header accent */}
      <div className="h-1.5 bg-gradient-gold" />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">{card.name}</h3>
            {card.bank && (
              <p className="text-sm text-muted-foreground mt-0.5">{card.bank}</p>
            )}
          </div>
          <div className="h-10 w-10 rounded-lg bg-accent/15 flex items-center justify-center">
            <CardIcon className="h-5 w-5 text-accent" />
          </div>
        </div>

        {card.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{card.description}</p>
        )}

        <div className="grid grid-cols-2 gap-3 mb-4">
          {card.annualFee !== undefined && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">Fee:</span>
              <span className="font-semibold text-foreground">${card.annualFee}</span>
            </div>
          )}
          {card.interestRate !== undefined && (
            <div className="flex items-center gap-2 text-sm">
              <Percent className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">APR:</span>
              <span className="font-semibold text-foreground">{card.interestRate}%</span>
            </div>
          )}
          {card.cashbackRate !== undefined && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">Cashback:</span>
              <span className="font-semibold text-foreground">{card.cashbackRate}%</span>
            </div>
          )}
          {card.rewardPoints !== undefined && (
            <div className="flex items-center gap-2 text-sm">
              <Award className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">Points:</span>
              <span className="font-semibold text-foreground">{card.rewardPoints}x</span>
            </div>
          )}
        </div>

        {card.benefits && card.benefits.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {card.benefits.slice(0, 3).map((b, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent-foreground font-medium"
              >
                {b}
              </span>
            ))}
          </div>
        )}

        {/* Render unknown fields */}
        {Object.entries(card)
          .filter(([k]) => !["id", "name", "bank", "type", "annualFee", "interestRate", "cashbackRate", "rewardPoints", "benefits", "description"].includes(k))
          .slice(0, 4)
          .map(([key, value]) => (
            <div key={key} className="flex items-center gap-2 text-sm mt-2">
              <span className="text-muted-foreground capitalize">{key}:</span>
              <span className="font-semibold text-foreground">{String(value)}</span>
            </div>
          ))}
      </div>
    </motion.div>
  );
};

export default CreditCardItem;
