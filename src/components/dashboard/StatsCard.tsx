import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  variant?: "default" | "primary" | "accent" | "danger";
  delay?: number;
}

export const StatsCard = ({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  variant = "default",
  delay = 0,
}: StatsCardProps) => {
  const variantStyles = {
    default: "border-border/50",
    primary: "border-primary/30 glow-primary",
    accent: "border-accent/30 glow-accent",
    danger: "border-destructive/30 glow-danger",
  };

  const iconStyles = {
    default: "bg-secondary text-muted-foreground",
    primary: "bg-primary/20 text-primary",
    accent: "bg-accent/20 text-accent",
    danger: "bg-destructive/20 text-destructive",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "glass rounded-xl p-6 border transition-all duration-300 glass-hover",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-lg", iconStyles[variant])}>
          <Icon className="w-5 h-5" />
        </div>
        {change && (
          <span
            className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              changeType === "positive" && "bg-primary/20 text-primary",
              changeType === "negative" && "bg-destructive/20 text-destructive",
              changeType === "neutral" && "bg-secondary text-muted-foreground"
            )}
          >
            {change}
          </span>
        )}
      </div>
      <h3 className="text-muted-foreground text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-display font-bold text-foreground">{value}</p>
    </motion.div>
  );
};
