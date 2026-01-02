import { motion } from "framer-motion";
import { TrafficCone, Play, Pause, RotateCcw, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Signal {
  id: string;
  name: string;
  status: "green" | "yellow" | "red";
  duration: number;
  mode: "auto" | "manual";
}

const signals: Signal[] = [
  { id: "1", name: "Main & 1st - NS", status: "green", duration: 45, mode: "auto" },
  { id: "2", name: "Main & 1st - EW", status: "red", duration: 30, mode: "auto" },
  { id: "3", name: "Oak & 2nd - NS", status: "yellow", duration: 5, mode: "manual" },
  { id: "4", name: "Oak & 2nd - EW", status: "red", duration: 40, mode: "auto" },
];

const statusStyles = {
  green: "bg-traffic-clear shadow-[0_0_20px_hsl(160_84%_39%/0.6)]",
  yellow: "bg-traffic-moderate shadow-[0_0_20px_hsl(38_92%_50%/0.6)]",
  red: "bg-traffic-congested shadow-[0_0_20px_hsl(0_84%_60%/0.6)]",
};

export const SignalControl = () => {
  const [selectedSignal, setSelectedSignal] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass rounded-xl p-6 border border-border/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <TrafficCone className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground">Signal Control</h3>
            <p className="text-sm text-muted-foreground">Manage traffic signals</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="border-border/50">
          <Settings className="w-4 h-4 mr-2" />
          Configure
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {signals.map((signal, index) => (
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
            onClick={() => setSelectedSignal(signal.id === selectedSignal ? null : signal.id)}
            className={cn(
              "p-4 rounded-lg bg-secondary/30 border transition-all duration-300 cursor-pointer",
              selectedSignal === signal.id
                ? "border-primary/50 bg-primary/5"
                : "border-border/30 hover:border-border/50"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={cn("w-4 h-4 rounded-full transition-all", statusStyles[signal.status])} />
              <span
                className={cn(
                  "text-[10px] font-bold uppercase px-2 py-0.5 rounded-full",
                  signal.mode === "auto"
                    ? "bg-primary/20 text-primary"
                    : "bg-accent/20 text-accent"
                )}
              >
                {signal.mode}
              </span>
            </div>
            <h4 className="font-medium text-foreground text-sm mb-1">{signal.name}</h4>
            <p className="text-xs text-muted-foreground">
              {signal.duration}s remaining
            </p>

            {selectedSignal === signal.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 pt-4 border-t border-border/30 flex items-center gap-2"
              >
                <Button size="sm" variant="ghost" className="flex-1 h-8">
                  <Play className="w-3 h-3 mr-1" />
                  Start
                </Button>
                <Button size="sm" variant="ghost" className="flex-1 h-8">
                  <Pause className="w-3 h-3 mr-1" />
                  Pause
                </Button>
                <Button size="sm" variant="ghost" className="flex-1 h-8">
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Reset
                </Button>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
