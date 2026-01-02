import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardView } from "@/components/views/DashboardView";
import { TrafficMapView } from "@/components/views/TrafficMapView";
import { AnalyticsView } from "@/components/views/AnalyticsView";
import { AIInsightsView } from "@/components/views/AIInsightsView";
import { SettingsView } from "@/components/views/SettingsView";
import { IncidentsList } from "@/components/dashboard/IncidentsList";
import { SignalControl } from "@/components/dashboard/SignalControl";
import { Header } from "@/components/layout/Header";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "map":
        return <TrafficMapView />;
      case "analytics":
        return <AnalyticsView />;
      case "ai-insights":
        return <AIInsightsView />;
      case "incidents":
        return (
          <div>
            <Header title="Incident Management" subtitle="Track and manage traffic incidents" />
            <IncidentsList />
          </div>
        );
      case "signals":
        return (
          <div>
            <Header title="Signal Control Center" subtitle="Manage traffic signals across the city" />
            <SignalControl />
          </div>
        );
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="ml-64 p-8">{renderContent()}</main>
    </div>
  );
};

export default Index;
