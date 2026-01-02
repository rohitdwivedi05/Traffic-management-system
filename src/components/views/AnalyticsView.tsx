import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Header } from "@/components/layout/Header";
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react";

const dailyData = [
  { day: "Mon", traffic: 4500, incidents: 12 },
  { day: "Tue", traffic: 5200, incidents: 8 },
  { day: "Wed", traffic: 4800, incidents: 15 },
  { day: "Thu", traffic: 5500, incidents: 10 },
  { day: "Fri", traffic: 6200, incidents: 18 },
  { day: "Sat", traffic: 3200, incidents: 5 },
  { day: "Sun", traffic: 2800, incidents: 3 },
];

const incidentTypes = [
  { name: "Collisions", value: 35, color: "hsl(0, 84%, 60%)" },
  { name: "Breakdowns", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "Signal Issues", value: 20, color: "hsl(160, 84%, 39%)" },
  { name: "Road Work", value: 15, color: "hsl(222, 47%, 40%)" },
  { name: "Other", value: 5, color: "hsl(215, 20%, 55%)" },
];

const hourlyTrend = [
  { hour: "6AM", flow: 30 },
  { hour: "8AM", flow: 85 },
  { hour: "10AM", flow: 65 },
  { hour: "12PM", flow: 70 },
  { hour: "2PM", flow: 60 },
  { hour: "4PM", flow: 75 },
  { hour: "6PM", flow: 95 },
  { hour: "8PM", flow: 55 },
  { hour: "10PM", flow: 35 },
];

export const AnalyticsView = () => {
  return (
    <div>
      <Header
        title="Traffic Analytics"
        subtitle="Comprehensive traffic data analysis and reporting"
      />

      <div className="grid grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-xl p-6 border border-primary/30"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Weekly Average</span>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <p className="text-3xl font-display font-bold text-foreground">4,600</p>
          <p className="text-sm text-primary">+12.5% from last week</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-xl p-6 border border-accent/30"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Peak Hour Traffic</span>
            <BarChart3 className="w-4 h-4 text-accent" />
          </div>
          <p className="text-3xl font-display font-bold text-foreground">6,200</p>
          <p className="text-sm text-accent">Friday 5-6 PM</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-xl p-6 border border-destructive/30"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Weekly Incidents</span>
            <TrendingDown className="w-4 h-4 text-primary" />
          </div>
          <p className="text-3xl font-display font-bold text-foreground">71</p>
          <p className="text-sm text-primary">-8% from last week</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass rounded-xl p-6 border border-border/50"
        >
          <h3 className="font-display font-semibold text-foreground mb-6">
            Daily Traffic Volume
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 16%)" />
                <XAxis dataKey="day" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(222, 47%, 8%)",
                    border: "1px solid hsl(222, 47%, 16%)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="traffic" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass rounded-xl p-6 border border-border/50"
        >
          <h3 className="font-display font-semibold text-foreground mb-6">
            Incident Distribution
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={incidentTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {incidentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(222, 47%, 8%)",
                    border: "1px solid hsl(222, 47%, 16%)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-4">
            {incidentTypes.map((type) => (
              <div key={type.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: type.color }}
                />
                <span className="text-xs text-muted-foreground">{type.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass rounded-xl p-6 border border-border/50"
      >
        <h3 className="font-display font-semibold text-foreground mb-6">
          Hourly Traffic Flow Pattern
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 47%, 16%)" />
              <XAxis dataKey="hour" stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 47%, 8%)",
                  border: "1px solid hsl(222, 47%, 16%)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="flow"
                stroke="hsl(160, 84%, 39%)"
                strokeWidth={3}
                dot={{ fill: "hsl(160, 84%, 39%)", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};
