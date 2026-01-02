import { motion } from "framer-motion";
import { Brain, Lightbulb, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Insight {
  id: string;
  type: "prediction" | "recommendation" | "alert";
  title: string;
  description: string;
  confidence?: number;
}

const insights: Insight[] = [
  {
    id: "1",
    type: "prediction",
    title: "Peak Traffic Expected",
    description: "AI predicts 35% increase in traffic at Main & 3rd in next 30 minutes based on historical patterns.",
    confidence: 87,
  },
  {
    id: "2",
    type: "recommendation",
    title: "Signal Optimization",
    description: "Extend green light duration at Oak & 2nd by 15 seconds to reduce congestion by ~20%.",
    confidence: 92,
  },
  {
    id: "3",
    type: "alert",
    title: "Unusual Pattern Detected",
    description: "Abnormal traffic reduction on Elm St. Possible road incident or construction not in system.",
  },
];

const typeConfig = {
  prediction: {
    icon: TrendingUp,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
  },
  recommendation: {
    icon: Lightbulb,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
  },
  alert: {
    icon: AlertCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
  },
};

export const AIInsightsPanel = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass rounded-xl p-6 border border-primary/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
          <Brain className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
            AI Insights
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </h3>
          <p className="text-sm text-muted-foreground">Powered by machine learning</p>
        </div>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => {
          const config = typeConfig[insight.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              className={cn(
                "p-4 rounded-lg border transition-all duration-300 hover:scale-[1.02]",
                config.bg,
                config.border
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon className={cn("w-4 h-4", config.color)} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-foreground text-sm">{insight.title}</h4>
                    {insight.confidence && (
                      <span className={cn("text-xs font-medium", config.color)}>
                        {insight.confidence}% confidence
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
