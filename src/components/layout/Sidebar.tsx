import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  MapPin, 
  BarChart3, 
  AlertTriangle, 
  TrafficCone, 
  Settings,
  Brain,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "map", label: "Traffic Map", icon: MapPin },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "ai-insights", label: "AI Insights", icon: Brain },
  { id: "incidents", label: "Incidents", icon: AlertTriangle },
  { id: "signals", label: "Signal Control", icon: TrafficCone },
  { id: "settings", label: "Settings", icon: Settings },
];

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-0 top-0 h-screen w-64 glass border-r border-border/50 z-50"
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-foreground">TrafficAI</h1>
            <p className="text-xs text-muted-foreground">Smart City Control</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/30 glow-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                {item.label}
                {item.id === "ai-insights" && (
                  <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-primary/20 text-primary border border-primary/30">
                    AI
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="glass rounded-xl p-4 border border-primary/20 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">System Online</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Monitoring 247 intersections
          </p>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-3">
          Ajay Yadav
        </p>
      </div>
    </motion.aside>
  );
};
