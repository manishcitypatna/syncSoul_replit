import { motion } from "framer-motion";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Eye, MousePointerClick, Play, ArrowUpRight } from "lucide-react";

const WEEKLY_DATA = [
  { day: "Mon", views: 1200, engagement: 85 },
  { day: "Tue", views: 1900, engagement: 120 },
  { day: "Wed", views: 1500, engagement: 95 },
  { day: "Thu", views: 2300, engagement: 160 },
  { day: "Fri", views: 3100, engagement: 220 },
  { day: "Sat", views: 2700, engagement: 190 },
  { day: "Sun", views: 2100, engagement: 145 },
];

const INFLUENCER_PERFORMANCE = [
  { name: "Zoe", ctr: 8.4, videos: 5 },
  { name: "Neo", ctr: 7.2, videos: 3 },
  { name: "Luna", ctr: 6.8, videos: 4 },
  { name: "Max", ctr: 5.9, videos: 2 },
  { name: "Aria", ctr: 5.2, videos: 6 },
  { name: "Kai", ctr: 4.9, videos: 4 },
];

const PIE_DATA = [
  { name: "TikTok", value: 45 },
  { name: "Instagram", value: 30 },
  { name: "YouTube", value: 15 },
  { name: "Other", value: 10 },
];

const PIE_COLORS = ["#7c3aed", "#a855f7", "#c084fc", "#e879f9"];

const METRICS = [
  { icon: Eye, label: "Total Views", value: "14.8K", trend: "+22%", color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  { icon: MousePointerClick, label: "Avg CTR", value: "6.8%", trend: "+1.2%", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: Play, label: "Completions", value: "73%", trend: "+5%", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { icon: TrendingUp, label: "Conversions", value: "342", trend: "+18%", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass border border-white/10 rounded-xl px-3 py-2 text-xs">
        <div className="font-medium text-foreground mb-1">{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} className="text-muted-foreground">
            {p.name}: <span className="text-primary">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Performance insights for your AI content campaigns.</p>
        </motion.div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`glass border ${m.border} rounded-xl p-5`}
              >
                <div className={`w-10 h-10 rounded-xl ${m.bg} border ${m.border} flex items-center justify-center mb-4`}>
                  <Icon size={18} className={m.color} />
                </div>
                <div className="text-2xl font-bold text-foreground">{m.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{m.label}</div>
                <div className={`flex items-center gap-1 text-xs ${m.color} mt-1`}>
                  <ArrowUpRight size={11} />
                  {m.trend} this month
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Views Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold text-foreground mb-6">Weekly Views & Engagement</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={WEEKLY_DATA}>
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(240 5% 65%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(240 5% 65%)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="views" stroke="hsl(262 83% 58%)" strokeWidth={2} dot={false} name="Views" />
                <Line type="monotone" dataKey="engagement" stroke="#a855f7" strokeWidth={2} dot={false} name="Engagement" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Platform Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold text-foreground mb-6">Platform Distribution</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="50%" height={160}>
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                    {PIE_DATA.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3">
                {PIE_DATA.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }}></div>
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="text-foreground font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Influencer Performance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass border border-white/10 rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-6">Influencer CTR Performance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={INFLUENCER_PERFORMANCE} barSize={32}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(240 5% 65%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(240 5% 65%)" }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="ctr" fill="hsl(262 83% 58%)" radius={[6, 6, 0, 0]} name="CTR %" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </SidebarLayout>
  );
}
