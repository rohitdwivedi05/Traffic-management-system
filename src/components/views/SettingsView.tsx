import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Settings, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Database, 
  Mail, 
  Smartphone,
  Volume2,
  Eye,
  Clock,
  Save
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface SettingSection {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const settingSections: SettingSection[] = [
  { id: "notifications", title: "Notifications", description: "Manage alerts and notifications", icon: Bell },
  { id: "display", title: "Display", description: "Customize appearance", icon: Palette },
  { id: "data", title: "Data & Privacy", description: "Data management settings", icon: Database },
  { id: "security", title: "Security", description: "Security preferences", icon: Shield },
];

export const SettingsView = () => {
  const [activeSection, setActiveSection] = useState("notifications");
  const [settings, setSettings] = useState({
    // Notifications
    emailAlerts: true,
    pushNotifications: true,
    soundEnabled: true,
    criticalAlerts: true,
    dailyDigest: false,
    incidentAlerts: true,
    
    // Display
    theme: "dark",
    language: "en",
    timezone: "Asia/Kolkata",
    compactView: false,
    animationsEnabled: true,
    
    // Data
    dataRetention: "90",
    autoBackup: true,
    analyticsSharing: false,
    
    // Security
    twoFactorAuth: false,
    sessionTimeout: "30",
    loginNotifications: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChange = (key: keyof typeof settings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const renderNotifications = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Email Alerts</p>
            <p className="text-sm text-muted-foreground">Receive email notifications for important events</p>
          </div>
        </div>
        <Switch checked={settings.emailAlerts} onCheckedChange={() => handleToggle("emailAlerts")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Smartphone className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Push Notifications</p>
            <p className="text-sm text-muted-foreground">Get real-time push notifications</p>
          </div>
        </div>
        <Switch checked={settings.pushNotifications} onCheckedChange={() => handleToggle("pushNotifications")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Volume2 className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Sound Effects</p>
            <p className="text-sm text-muted-foreground">Play sound for notifications</p>
          </div>
        </div>
        <Switch checked={settings.soundEnabled} onCheckedChange={() => handleToggle("soundEnabled")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50 border-l-4 border-l-traffic-congested">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-traffic-congested" />
          <div>
            <p className="font-medium text-foreground">Critical Alerts</p>
            <p className="text-sm text-muted-foreground">Always notify for critical incidents</p>
          </div>
        </div>
        <Switch checked={settings.criticalAlerts} onCheckedChange={() => handleToggle("criticalAlerts")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Daily Digest</p>
            <p className="text-sm text-muted-foreground">Receive daily traffic summary</p>
          </div>
        </div>
        <Switch checked={settings.dailyDigest} onCheckedChange={() => handleToggle("dailyDigest")} />
      </div>
    </div>
  );

  const renderDisplay = () => (
    <div className="space-y-6">
      <div className="p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Theme</p>
            <p className="text-sm text-muted-foreground">Select your preferred theme</p>
          </div>
        </div>
        <Select value={settings.theme} onValueChange={(v) => handleSelectChange("theme", v)}>
          <SelectTrigger className="w-full bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dark">Dark Mode</SelectItem>
            <SelectItem value="light">Light Mode</SelectItem>
            <SelectItem value="system">System Default</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Language</p>
            <p className="text-sm text-muted-foreground">Select display language</p>
          </div>
        </div>
        <Select value={settings.language} onValueChange={(v) => handleSelectChange("language", v)}>
          <SelectTrigger className="w-full bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
            <SelectItem value="es">Español</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Timezone</p>
            <p className="text-sm text-muted-foreground">Set your local timezone</p>
          </div>
        </div>
        <Select value={settings.timezone} onValueChange={(v) => handleSelectChange("timezone", v)}>
          <SelectTrigger className="w-full bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Asia/Kolkata">India (IST)</SelectItem>
            <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
            <SelectItem value="Europe/London">London (GMT)</SelectItem>
            <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Eye className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Compact View</p>
            <p className="text-sm text-muted-foreground">Use compact layout for more data density</p>
          </div>
        </div>
        <Switch checked={settings.compactView} onCheckedChange={() => handleToggle("compactView")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Palette className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Animations</p>
            <p className="text-sm text-muted-foreground">Enable smooth animations</p>
          </div>
        </div>
        <Switch checked={settings.animationsEnabled} onCheckedChange={() => handleToggle("animationsEnabled")} />
      </div>
    </div>
  );

  const renderData = () => (
    <div className="space-y-6">
      <div className="p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <Database className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Data Retention</p>
            <p className="text-sm text-muted-foreground">How long to keep historical data</p>
          </div>
        </div>
        <Select value={settings.dataRetention} onValueChange={(v) => handleSelectChange("dataRetention", v)}>
          <SelectTrigger className="w-full bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30">30 Days</SelectItem>
            <SelectItem value="90">90 Days</SelectItem>
            <SelectItem value="180">6 Months</SelectItem>
            <SelectItem value="365">1 Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Auto Backup</p>
            <p className="text-sm text-muted-foreground">Automatically backup data daily</p>
          </div>
        </div>
        <Switch checked={settings.autoBackup} onCheckedChange={() => handleToggle("autoBackup")} />
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Analytics Sharing</p>
            <p className="text-sm text-muted-foreground">Share anonymized data to improve service</p>
          </div>
        </div>
        <Switch checked={settings.analyticsSharing} onCheckedChange={() => handleToggle("analyticsSharing")} />
      </div>

      <div className="p-4 glass rounded-lg border border-border/50">
        <Button variant="outline" className="w-full">
          Export All Data
        </Button>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Two-Factor Authentication</p>
            <p className="text-sm text-muted-foreground">Add extra security to your account</p>
          </div>
        </div>
        <Switch checked={settings.twoFactorAuth} onCheckedChange={() => handleToggle("twoFactorAuth")} />
      </div>

      <div className="p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Session Timeout</p>
            <p className="text-sm text-muted-foreground">Auto logout after inactivity</p>
          </div>
        </div>
        <Select value={settings.sessionTimeout} onValueChange={(v) => handleSelectChange("sessionTimeout", v)}>
          <SelectTrigger className="w-full bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15">15 Minutes</SelectItem>
            <SelectItem value="30">30 Minutes</SelectItem>
            <SelectItem value="60">1 Hour</SelectItem>
            <SelectItem value="120">2 Hours</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between p-4 glass rounded-lg border border-border/50">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium text-foreground">Login Notifications</p>
            <p className="text-sm text-muted-foreground">Get notified of new logins</p>
          </div>
        </div>
        <Switch checked={settings.loginNotifications} onCheckedChange={() => handleToggle("loginNotifications")} />
      </div>

      <div className="p-4 glass rounded-lg border border-border/50">
        <Label className="text-foreground mb-2 block">Change Password</Label>
        <div className="space-y-3">
          <Input type="password" placeholder="Current Password" className="bg-background/50" />
          <Input type="password" placeholder="New Password" className="bg-background/50" />
          <Input type="password" placeholder="Confirm New Password" className="bg-background/50" />
          <Button variant="outline" className="w-full">Update Password</Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "notifications": return renderNotifications();
      case "display": return renderDisplay();
      case "data": return renderData();
      case "security": return renderSecurity();
      default: return renderNotifications();
    }
  };

  return (
    <div>
      <Header title="Settings" subtitle="Configure system preferences and account settings" />

      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-1 space-y-2"
        >
          {settingSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;

            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-4 rounded-lg text-left transition-all duration-300",
                  isActive
                    ? "glass border border-primary/30 glow-primary"
                    : "hover:bg-secondary/50"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                <div>
                  <p className={cn("font-medium", isActive ? "text-foreground" : "text-muted-foreground")}>
                    {section.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{section.description}</p>
                </div>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-3 glass rounded-xl p-6 border border-border/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-semibold text-foreground">
              {settingSections.find(s => s.id === activeSection)?.title}
            </h2>
            <Button onClick={handleSave} className="gradient-primary text-primary-foreground glow-primary">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>

          {renderContent()}
        </motion.div>
      </div>
    </div>
  );
};
