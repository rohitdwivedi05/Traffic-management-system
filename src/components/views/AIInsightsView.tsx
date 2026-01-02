import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Send, Sparkles, TrendingUp, Clock, Zap, MessageSquare, MapPin, AlertTriangle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const predictionCards = [
  {
    id: "1",
    title: "Rush Hour Prediction",
    value: "5:00 PM - 8:30 PM",
    change: "+45% expected congestion in Kanpur",
    icon: Clock,
    color: "primary",
  },
  {
    id: "2",
    title: "Optimal Route Efficiency",
    value: "82%",
    change: "Via Ring Road bypass recommended",
    icon: TrendingUp,
    color: "accent",
  },
  {
    id: "3",
    title: "AI Optimizations Today",
    value: "234",
    change: "Saved avg. 18 min per commuter",
    icon: Zap,
    color: "primary",
  },
];

// Smart AI response generator based on keywords
const generateAIResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Traffic predictions
  if (lowerMessage.includes("predict") || lowerMessage.includes("forecast") || lowerMessage.includes("next hour")) {
    return `📊 **Traffic Prediction for Kanpur (Next 2 Hours)**

Based on historical patterns and current sensor data:

• **Mall Road Chauraha**: Congestion expected to increase by 35% around 6:00 PM
• **Naveen Market**: Peak congestion at 5:30 PM, recommend alternate via Swaroop Nagar
• **IIT Kanpur Gate**: Moderate traffic expected, clearing by 7:00 PM
• **GT Road**: Heavy traffic till 8:00 PM due to commercial activity

**Recommendation**: Commuters heading to Civil Lines should take Ring Road bypass to save approximately 22 minutes.`;
  }
  
  // Signal optimization
  if (lowerMessage.includes("signal") || lowerMessage.includes("optimize") || lowerMessage.includes("timing")) {
    return `🚦 **Signal Optimization Recommendations**

Based on current traffic analysis in Kanpur:

1. **Mall Road Chauraha** (High Priority)
   - Current green time: 45 sec
   - Recommended: 65 sec (+20 sec)
   - Expected improvement: 28% reduction in wait time

2. **Naveen Market Junction**
   - Enable adaptive signal timing
   - Peak hour adjustment needed: 5 PM - 8 PM
   - Coordinate with Phool Bagh signals

3. **Kakadeo Intersection**
   - Current timing is optimal
   - No changes recommended

Implementing these changes could reduce overall congestion by 23%.`;
  }
  
  // Incident or accident queries
  if (lowerMessage.includes("incident") || lowerMessage.includes("accident") || lowerMessage.includes("alert")) {
    return `⚠️ **Current Incidents in Kanpur**

1. **Minor Accident** - Nayaganj (Reported 25 min ago)
   - Status: Being cleared
   - Impact: Moderate delays, ~15 min extra
   - Alternate: Use Kalyanpur route

2. **Road Maintenance** - Panki Industrial Area
   - One lane closed till 6:00 PM
   - Impact: Light delays for commercial vehicles

3. **Event Alert** - Near Phool Bagh
   - Public gathering expected this evening
   - Expect heavy pedestrian traffic

**AI Recommendation**: Avoid Nayaganj area for next 30 minutes. Traffic expected to normalize by 5:45 PM.`;
  }
  
  // Route suggestions
  if (lowerMessage.includes("route") || lowerMessage.includes("best way") || lowerMessage.includes("how to reach") || lowerMessage.includes("fastest")) {
    return `🛣️ **Optimal Route Analysis**

For travel within Kanpur during current conditions:

**Fastest Routes:**
• Civil Lines to Kalyanpur: Via Ring Road (18 min) ✅
• Swaroop Nagar to IIT: Via Kakadeo (25 min)
• Mall Road to Panki: Avoid GT Road, use bypass (32 min)

**Current Road Conditions:**
- GT Road: Heavy traffic (avoid if possible)
- Ring Road: Flowing smoothly
- Mall Road: Moderate congestion

**Fuel Efficiency Tip**: Taking Ring Road saves approximately 1.2 km and reduces idle time by 12 minutes compared to city center routes.`;
  }
  
  // Kanpur specific queries
  if (lowerMessage.includes("kanpur") || lowerMessage.includes("city") || lowerMessage.includes("overview")) {
    return `📍 **Kanpur Traffic Overview**

**Current City Status:**
- Total Monitored Intersections: 12
- Clear: 5 (42%)
- Moderate: 4 (33%)
- Congested: 3 (25%)

**Busiest Areas Right Now:**
1. Mall Road Chauraha - Heavy
2. Naveen Market - Heavy
3. IIT Kanpur Gate - Moderate

**Best Time to Travel:**
- Morning: Before 8:30 AM
- Evening: After 9:00 PM
- Avoid: 5:00 PM - 8:00 PM

**Weather Impact**: Clear skies, no weather-related delays expected.`;
  }
  
  // General traffic queries
  if (lowerMessage.includes("traffic") || lowerMessage.includes("congestion") || lowerMessage.includes("busy")) {
    return `🚗 **Real-time Traffic Analysis**

**High Congestion Areas in Kanpur:**
• Mall Road Chauraha - 78% congested
• Naveen Market - 72% congested
• IIT Kanpur Gate - 65% congested

**Flowing Smoothly:**
• Barra Bypass - 15% utilization
• Kakadeo - 28% utilization
• Panki - 22% utilization

**AI Insights:**
- Current citywide congestion: 45% (above average)
- Expected to improve after 8:00 PM
- 3 intersections need immediate signal adjustment

Would you like me to suggest alternate routes or signal optimizations?`;
  }
  
  // Help or capabilities
  if (lowerMessage.includes("help") || lowerMessage.includes("what can you") || lowerMessage.includes("capabilities")) {
    return `🤖 **AI Traffic Assistant Capabilities**

I can help you with:

📊 **Traffic Predictions**
- Forecast congestion for next few hours
- Identify peak traffic times
- Predict clearing times

🛣️ **Route Optimization**
- Find fastest routes
- Suggest alternatives during congestion
- Calculate travel times

🚦 **Signal Management**
- Recommend timing adjustments
- Identify bottlenecks
- Optimize intersection efficiency

⚠️ **Incident Monitoring**
- Report active incidents
- Suggest detours
- Estimate delay times

💡 **Try asking:**
- "Predict traffic for next hour"
- "Best route to avoid congestion"
- "Optimize signal timing"
- "Current incidents in Kanpur"`;
  }
  
  // Default intelligent response
  const defaultResponses = [
    `I've analyzed your query about "${userMessage.slice(0, 30)}..."

Based on current data from Kanpur's traffic network:

• Overall city congestion: 45%
• Active incidents: 2
• Signals optimized today: 234

For more specific insights, try asking about:
- Traffic predictions for specific areas
- Route optimization
- Signal timing recommendations
- Current incidents and alerts`,
    
    `Analyzing traffic patterns for your request...

**Quick Summary:**
- 12 intersections being monitored
- 3 areas currently congested
- AI has made 156 optimizations today

The system is continuously learning from traffic patterns in Kanpur. Would you like detailed analysis on any specific intersection or route?`,
    
    `Processing your query using real-time traffic data from Kanpur...

**Current Conditions:**
- Peak hour traffic active
- GT Road experiencing delays
- Ring Road flowing smoothly

For specific assistance, you can ask about traffic predictions, route suggestions, or signal optimizations.`
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

export const AIInsightsView = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `🤖 **Welcome to Kanpur Traffic AI Assistant!**

I'm powered by advanced machine learning to help you navigate Kanpur's traffic efficiently. I can:

• Predict traffic congestion patterns
• Suggest optimal routes
• Recommend signal timing adjustments
• Report active incidents

**Current Status:** Monitoring 12 intersections across Kanpur, UP

What would you like to know about traffic conditions today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");
    setIsLoading(true);

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = generateAIResponse(userInput);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  const quickQuestions = [
    "Predict traffic for next hour",
    "Optimize signal timing",
    "Current incidents",
    "Best route suggestions"
  ];

  return (
    <div>
      <Header
        title="AI Traffic Assistant"
        subtitle="Intelligent traffic management for Kanpur, Uttar Pradesh"
      />

      <div className="grid grid-cols-3 gap-6 mb-6">
        {predictionCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "glass rounded-xl p-6 border",
                card.color === "primary" ? "border-primary/30 glow-primary" : "border-accent/30 glow-accent"
              )}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={cn(
                    "p-3 rounded-lg",
                    card.color === "primary" ? "bg-primary/20" : "bg-accent/20"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-5 h-5",
                      card.color === "primary" ? "text-primary" : "text-accent"
                    )}
                  />
                </div>
                <h3 className="font-medium text-foreground">{card.title}</h3>
              </div>
              <p className="text-2xl font-display font-bold text-foreground mb-1">
                {card.value}
              </p>
              <p className="text-sm text-muted-foreground">{card.change}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass rounded-xl border border-primary/20 overflow-hidden"
      >
        <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-primary/5">
          <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
              AI Chat Assistant
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            </h3>
            <p className="text-sm text-muted-foreground">
              Ask questions about Kanpur traffic patterns and predictions
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>Kanpur, UP, India</span>
          </div>
        </div>

        <div className="h-[400px] overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] p-4 rounded-xl",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-secondary border border-border/50 rounded-bl-sm"
                )}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-primary">AI Assistant</span>
                  </div>
                )}
                <div className="text-sm leading-relaxed whitespace-pre-line">{message.content}</div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-secondary border border-border/50 p-4 rounded-xl rounded-bl-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-primary">AI Assistant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Analyzing traffic data</span>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-border/50 bg-secondary/30">
          {/* Quick questions */}
          <div className="flex flex-wrap gap-2 mb-3">
            {quickQuestions.map((question) => (
              <button
                key={question}
                onClick={() => setInput(question)}
                className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about traffic predictions, routes, or signal optimizations..."
              className="flex-1 bg-background/50 border-border/50 focus:border-primary/50"
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="gradient-primary text-primary-foreground glow-primary"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <MessageSquare className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              AI processes real-time data from 12 intersections across Kanpur
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
