import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type TrafficStatus = "clear" | "moderate" | "congested" | "unknown";

interface Intersection {
  id: string;
  name: string;
  status: TrafficStatus;
  flow: number;
}

const mockIntersections: Intersection[] = [
  { id: "1", name: "Main & 1st", status: "clear", flow: 87 },
  { id: "2", name: "Main & 2nd", status: "moderate", flow: 65 },
  { id: "3", name: "Main & 3rd", status: "congested", flow: 23 },
  { id: "4", name: "Oak & 1st", status: "clear", flow: 92 },
  { id: "5", name: "Oak & 2nd", status: "clear", flow: 78 },
  { id: "6", name: "Oak & 3rd", status: "moderate", flow: 54 },
  { id: "7", name: "Pine & 1st", status: "moderate", flow: 61 },
  { id: "8", name: "Pine & 2nd", status: "congested", flow: 31 },
  { id: "9", name: "Pine & 3rd", status: "clear", flow: 89 },
  { id: "10", name: "Elm & 1st", status: "clear", flow: 95 },
  { id: "11", name: "Elm & 2nd", status: "moderate", flow: 58 },
  { id: "12", name: "Elm & 3rd", status: "congested", flow: 19 },
];

const statusColors: Record<TrafficStatus, string> = {
  clear: "bg-traffic-clear",
  moderate: "bg-traffic-moderate",
  congested: "bg-traffic-congested",
  unknown: "bg-traffic-unknown",
};

const statusGlow: Record<TrafficStatus, string> = {
  clear: "shadow-[0_0_20px_hsl(160_84%_39%/0.5)]",
  moderate: "shadow-[0_0_20px_hsl(38_92%_50%/0.5)]",
  congested: "shadow-[0_0_20px_hsl(0_84%_60%/0.5)]",
  unknown: "",
};

export const TrafficGrid = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-xl p-6 border border-border/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-foreground">Live Traffic Grid</h3>
          <p className="text-sm text-muted-foreground">Real-time intersection status</p>
        </div>
        <div className="flex items-center gap-4">
          {(["clear", "moderate", "congested"] as TrafficStatus[]).map((status) => (
            <div key={status} className="flex items-center gap-2">
              <div className={cn("w-3 h-3 rounded-full", statusColors[status])} />
              <span className="text-xs text-muted-foreground capitalize">{status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {mockIntersections.map((intersection, index) => (
          <motion.div
            key={intersection.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className={cn(
              "relative p-4 rounded-lg cursor-pointer transition-all duration-300",
              statusColors[intersection.status],
              statusGlow[intersection.status],
              "text-background"
            )}
          >
            <div className="flex flex-col">
              <span className="text-xs font-medium opacity-80">{intersection.name}</span>
              <span className="text-2xl font-display font-bold">{intersection.flow}%</span>
            </div>
            {intersection.status === "congested" && (
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-background animate-pulse" />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
