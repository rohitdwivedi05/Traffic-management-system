import { motion } from "framer-motion";
import { MapPin, Layers, ZoomIn, ZoomOut, Navigation, Info } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MapMarker {
  id: string;
  x: number;
  y: number;
  status: "clear" | "moderate" | "congested";
  name: string;
  address: string;
}

// Real locations in Kanpur, Uttar Pradesh, India
const markers: MapMarker[] = [
  { id: "1", x: 25, y: 20, status: "congested", name: "Mall Road Chauraha", address: "Mall Road, Civil Lines, Kanpur" },
  { id: "2", x: 45, y: 25, status: "moderate", name: "Phool Bagh", address: "Phool Bagh, Kanpur Nagar, UP" },
  { id: "3", x: 65, y: 22, status: "clear", name: "Swaroop Nagar", address: "Swaroop Nagar, Kanpur" },
  { id: "4", x: 20, y: 40, status: "clear", name: "Nayaganj", address: "Nayaganj, Kanpur, UP 208001" },
  { id: "5", x: 40, y: 45, status: "congested", name: "Naveen Market", address: "Naveen Market, Kanpur Central" },
  { id: "6", x: 60, y: 42, status: "moderate", name: "Kidwai Nagar", address: "Kidwai Nagar, Kanpur" },
  { id: "7", x: 75, y: 38, status: "clear", name: "Kakadeo", address: "Kakadeo, Kanpur Nagar, UP" },
  { id: "8", x: 30, y: 60, status: "moderate", name: "Kalyanpur", address: "Kalyanpur, Kanpur, UP 208017" },
  { id: "9", x: 50, y: 65, status: "congested", name: "IIT Kanpur Gate", address: "IIT Kanpur, Kalyanpur" },
  { id: "10", x: 70, y: 58, status: "clear", name: "Barra Bypass", address: "Barra, Kanpur, UP" },
  { id: "11", x: 35, y: 78, status: "moderate", name: "Rawatpur", address: "Rawatpur, Kanpur Nagar" },
  { id: "12", x: 55, y: 82, status: "clear", name: "Panki", address: "Panki, Kanpur, UP 208020" },
];

const statusColors = {
  clear: "bg-traffic-clear",
  moderate: "bg-traffic-moderate",
  congested: "bg-traffic-congested",
};

const statusGlow = {
  clear: "shadow-[0_0_15px_hsl(160_84%_39%/0.8)]",
  moderate: "shadow-[0_0_15px_hsl(38_92%_50%/0.8)]",
  congested: "shadow-[0_0_15px_hsl(0_84%_60%/0.8)]",
};

export const TrafficMapView = () => {
  const clearCount = markers.filter(m => m.status === "clear").length;
  const moderateCount = markers.filter(m => m.status === "moderate").length;
  const congestedCount = markers.filter(m => m.status === "congested").length;

  return (
    <div>
      <Header
        title="Traffic Map - Kanpur"
        subtitle="Live traffic monitoring across Kanpur, Uttar Pradesh, India"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-xl border border-border/50 overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Kanpur City Overview</h3>
              <p className="text-sm text-muted-foreground">{markers.length} monitored intersections • Uttar Pradesh, India</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="border-border/50">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="border-border/50">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="border-border/50">
              <Layers className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="border-border/50">
              <Navigation className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative h-[550px] bg-background/50">
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="hsl(var(--border))"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Major Roads representation */}
          <svg className="absolute inset-0 w-full h-full">
            {/* GT Road (horizontal) */}
            <line x1="5%" y1="30%" x2="95%" y2="30%" stroke="hsl(var(--border))" strokeWidth="10" strokeLinecap="round" opacity="0.6" />
            <text x="50%" y="28%" fill="hsl(var(--muted-foreground))" fontSize="10" textAnchor="middle" opacity="0.5">GT Road</text>
            
            {/* Mall Road */}
            <line x1="15%" y1="15%" x2="35%" y2="50%" stroke="hsl(var(--border))" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
            
            {/* Ring Road */}
            <line x1="10%" y1="55%" x2="90%" y2="55%" stroke="hsl(var(--border))" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
            <text x="50%" y="53%" fill="hsl(var(--muted-foreground))" fontSize="10" textAnchor="middle" opacity="0.5">Ring Road</text>
            
            {/* Kanpur-Lucknow Highway */}
            <line x1="80%" y1="10%" x2="80%" y2="90%" stroke="hsl(var(--border))" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
            
            {/* Inner city roads */}
            <line x1="30%" y1="20%" x2="30%" y2="80%" stroke="hsl(var(--border))" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
            <line x1="50%" y1="15%" x2="50%" y2="85%" stroke="hsl(var(--border))" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
            <line x1="15%" y1="70%" x2="85%" y2="70%" stroke="hsl(var(--border))" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
          </svg>

          {/* City label */}
          <div className="absolute top-4 left-4 glass rounded-lg px-4 py-2 border border-border/50">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Kanpur, Uttar Pradesh</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Population: 2.9 Million • Area: 403 km²</p>
          </div>

          {/* Markers */}
          {markers.map((marker, index) => (
            <motion.div
              key={marker.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            >
              <div
                className={cn(
                  "w-5 h-5 rounded-full transition-all duration-300 border-2 border-background",
                  statusColors[marker.status],
                  statusGlow[marker.status],
                  marker.status === "congested" && "animate-pulse"
                )}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                <div className="bg-card border border-border/50 rounded-lg px-4 py-3 shadow-xl whitespace-nowrap min-w-[200px]">
                  <p className="text-sm font-semibold text-foreground">{marker.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{marker.address}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className={cn("w-2 h-2 rounded-full", statusColors[marker.status])} />
                    <span className="text-xs text-muted-foreground capitalize">Status: {marker.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-4 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {(["clear", "moderate", "congested"] as const).map((status) => {
              const count = status === "clear" ? clearCount : status === "moderate" ? moderateCount : congestedCount;
              return (
                <div key={status} className="flex items-center gap-2">
                  <div className={cn("w-3 h-3 rounded-full", statusColors[status])} />
                  <span className="text-xs text-muted-foreground capitalize">{status} ({count})</span>
                </div>
              );
            })}
          </div>
          <span className="text-xs text-muted-foreground">
            Last updated: Just now • Location: India, UP, Kanpur
          </span>
        </div>
      </motion.div>

      {/* Quick stats cards */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-4 border border-traffic-clear/30"
        >
          <p className="text-2xl font-display font-bold text-traffic-clear">{clearCount}</p>
          <p className="text-sm text-muted-foreground">Clear Intersections</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-xl p-4 border border-traffic-moderate/30"
        >
          <p className="text-2xl font-display font-bold text-traffic-moderate">{moderateCount}</p>
          <p className="text-sm text-muted-foreground">Moderate Traffic</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-xl p-4 border border-traffic-congested/30"
        >
          <p className="text-2xl font-display font-bold text-traffic-congested">{congestedCount}</p>
          <p className="text-sm text-muted-foreground">Congested Areas</p>
        </motion.div>
      </div>
    </div>
  );
};
