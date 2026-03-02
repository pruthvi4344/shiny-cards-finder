import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
}

const PageHeader = ({ title, subtitle, icon }: PageHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="mb-10"
  >
    <div className="flex items-center gap-3 mb-2">
      {icon && <div className="text-accent">{icon}</div>}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{title}</h1>
    </div>
    <p className="text-muted-foreground text-lg max-w-2xl">{subtitle}</p>
  </motion.div>
);

export default PageHeader;
