import { Car, Users, AlertTriangle, TrendingUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TrafficGrid } from "@/components/dashboard/TrafficGrid";
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { AIInsightsPanel } from "@/components/dashboard/AIInsightsPanel";
import { IncidentsList } from "@/components/dashboard/IncidentsList";
import { SignalControl } from "@/components/dashboard/SignalControl";

export const DashboardView = () => {
  return (
    <div>
      <Header
        title="Traffic Dashboard"
        subtitle="Real-time traffic monitoring and management"
      />

      <div className="grid grid-cols-4 gap-6 mb-6">
        <StatsCard
          title="Active Vehicles"
          value="12,847"
          change="+12.5%"
          changeType="positive"
          icon={Car}
          variant="primary"
          delay={0}
        />
        <StatsCard
          title="Avg. Flow Rate"
          value="78%"
          change="+5.2%"
          changeType="positive"
          icon={TrendingUp}
          variant="default"
          delay={0.1}
        />
        <StatsCard
          title="Active Incidents"
          value="3"
          change="-2"
          changeType="positive"
          icon={AlertTriangle}
          variant="danger"
          delay={0.2}
        />
        <StatsCard
          title="Daily Commuters"
          value="45.2K"
          change="+8.3%"
          changeType="positive"
          icon={Users}
          variant="accent"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <TrafficGrid />
        </div>
        <AIInsightsPanel />
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <TrafficChart />
        <IncidentsList />
      </div>

      <SignalControl />
    </div>
  );
};
