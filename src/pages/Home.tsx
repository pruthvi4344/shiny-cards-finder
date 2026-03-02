import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CreditCard, Search, Sparkles, Type, ArrowRight } from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "Browse All Cards",
    desc: "Explore our complete collection of credit cards from top banks.",
    link: "/search",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    desc: "Get personalized card suggestions based on your spending type.",
    link: "/recommend",
  },
  {
    icon: Search,
    title: "Powerful Search",
    desc: "Find the perfect card with keyword search across features.",
    link: "/search",
  },
  {
    icon: Type,
    title: "Spell Check",
    desc: "Auto-correct and word completion for effortless searching.",
    link: "/spellcheck",
  },
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-hero text-gold-light py-24 md:py-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Find Your{" "}
              <span className="text-gradient-gold">Perfect</span>
              <br />
              Credit Card
            </h1>
            <p className="text-gold-light/70 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              Compare rewards, rates, and benefits across hundreds of credit cards.
              Data-driven recommendations tailored to your lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-gold text-navy-dark font-semibold text-sm hover:shadow-gold transition-all duration-300"
              >
                Start Comparing
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/recommend"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-gold/30 text-gold font-semibold text-sm hover:bg-gold/10 transition-all duration-300"
              >
                Get Recommendations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-14"
        >
          Everything You Need to Decide
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={f.link}
                className="block group p-6 rounded-xl bg-card shadow-card border border-border hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 h-full"
              >
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <f.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
