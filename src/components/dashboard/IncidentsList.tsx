import { motion } from "framer-motion";
import { AlertTriangle, Clock, MapPin, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Incident {
  id: string;
  type: string;
  location: string;
  time: string;
  severity: "low" | "medium" | "high";
  status: "active" | "responding" | "resolved";
}

const incidents: Incident[] = [
  {
    id: "1",
    type: "Vehicle Collision",
    location: "Main St & 3rd Ave",
    time: "5 min ago",
    severity: "high",
    status: "responding",
  },
  {
    id: "2",
    type: "Traffic Light Malfunction",
    location: "Oak & 2nd St",
    time: "15 min ago",
    severity: "medium",
    status: "active",
  },
  {
    id: "3",
    type: "Road Construction",
    location: "Pine & 1st Ave",
    time: "2 hrs ago",
    severity: "low",
    status: "active",
  },
];

const severityColors = {
  low: "bg-primary/20 text-primary border-primary/30",
  medium: "bg-accent/20 text-accent border-accent/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
};

const statusColors = {
  active: "text-destructive",
  responding: "text-accent",
  resolved: "text-primary",
};

export const IncidentsList = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass rounded-xl p-6 border border-border/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground">Active Incidents</h3>
            <p className="text-sm text-muted-foreground">3 incidents requiring attention</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          View All <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-3">
        {incidents.map((incident, index) => (
          <motion.div
            key={incident.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-lg bg-secondary/30 border border-border/30 hover:border-border/50 transition-all duration-300 cursor-pointer group"
          >
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                incident.severity === "high" && "bg-destructive animate-pulse",
                incident.severity === "medium" && "bg-accent",
                incident.severity === "low" && "bg-primary"
              )}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-foreground text-sm">{incident.type}</h4>
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border",
                    severityColors[incident.severity]
                  )}
                >
                  {incident.severity}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {incident.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {incident.time}
                </span>
              </div>
            </div>
            <span className={cn("text-xs font-medium capitalize", statusColors[incident.status])}>
              {incident.status}
            </span>
            <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
