import { useState } from "react";
import { motion } from "framer-motion";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { User, CreditCard, Key, Bell, Shield, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your account, billing, and preferences.</p>
        </motion.div>

        <Tabs defaultValue="profile">
          <TabsList className="bg-card/50 border border-border/40">
            <TabsTrigger value="profile" className="gap-2"><User size={14} />Profile</TabsTrigger>
            <TabsTrigger value="billing" className="gap-2"><CreditCard size={14} />Billing</TabsTrigger>
            <TabsTrigger value="api" className="gap-2"><Key size={14} />API</TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2 hidden sm:flex"><Bell size={14} />Alerts</TabsTrigger>
          </TabsList>

          {/* Profile */}
          <TabsContent value="profile" className="mt-6">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass border border-white/10 rounded-2xl p-6 space-y-6">
              <h3 className="font-semibold text-foreground">Profile Information</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-violet-500/30 flex items-center justify-center text-2xl font-bold text-primary border border-primary/20">
                  D
                </div>
                <div>
                  <Button variant="outline" size="sm" className="border-border/60">Change Avatar</Button>
                  <p className="text-xs text-muted-foreground mt-1">PNG or JPG, max 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">Full Name</Label>
                  <Input defaultValue="Demo User" className="bg-background/60 border-border/60" />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1.5 block">Username</Label>
                  <Input defaultValue="@demo_user" className="bg-background/60 border-border/60" />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Email Address</Label>
                <Input type="email" defaultValue="demo@soulsync.ai" className="bg-background/60 border-border/60" />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Brand / Company</Label>
                <Input placeholder="Your brand or company name" className="bg-background/60 border-border/60" />
              </div>
              <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 gap-2">
                {saved ? <><Check size={16} /> Saved</> : "Save Changes"}
              </Button>
            </motion.div>
          </TabsContent>

          {/* Billing */}
          <TabsContent value="billing" className="mt-6 space-y-4">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass border border-primary/20 rounded-2xl p-6 bg-primary/5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">Growth Plan</h3>
                    <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs">Active</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm">$79/month · Next billing: May 19, 2026</p>
                </div>
                <Button variant="outline" size="sm" className="border-border/60 flex-shrink-0">Upgrade</Button>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Credits used this month</span>
                  <span>450 / 500</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary to-violet-400 h-2 rounded-full" style={{ width: "90%" }}></div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="font-semibold text-foreground">Payment Method</h3>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-border/40 bg-card/50">
                <div className="w-12 h-8 rounded-md bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-xs font-bold">VISA</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">Visa ending in 4242</div>
                  <div className="text-xs text-muted-foreground">Expires 09/2027</div>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs">Default</Badge>
              </div>
              <Button variant="outline" size="sm" className="border-border/60">Add Payment Method</Button>
            </motion.div>
          </TabsContent>

          {/* API */}
          <TabsContent value="api" className="mt-6">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass border border-white/10 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-primary" />
                <h3 className="font-semibold text-foreground">API Keys</h3>
                <Badge className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs ml-auto">Scale Plan Required</Badge>
              </div>
              <p className="text-muted-foreground text-sm">Use the Soul Sync API to integrate video generation into your own platforms and workflows.</p>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Production API Key</Label>
                <div className="flex gap-2">
                  <Input
                    type="password"
                    value="ss_prod_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    readOnly
                    className="bg-background/60 border-border/60 font-mono text-xs"
                  />
                  <Button variant="outline" size="sm" className="border-border/60 flex-shrink-0">Copy</Button>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Test API Key</Label>
                <div className="flex gap-2">
                  <Input
                    type="password"
                    value="ss_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    readOnly
                    className="bg-background/60 border-border/60 font-mono text-xs"
                  />
                  <Button variant="outline" size="sm" className="border-border/60 flex-shrink-0">Copy</Button>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-destructive/40 text-destructive hover:bg-destructive/10">Rotate Keys</Button>
            </motion.div>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="mt-6">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass border border-white/10 rounded-2xl p-6 space-y-5">
              <h3 className="font-semibold text-foreground">Notification Preferences</h3>
              {[
                { label: "Video generation complete", desc: "Notify when a video finishes processing", on: true },
                { label: "Low credits warning", desc: "Alert when you reach 20% of monthly credits", on: true },
                { label: "New template available", desc: "Get notified about new content templates", on: false },
                { label: "Product updates", desc: "News about new features and improvements", on: true },
                { label: "Marketing emails", desc: "Tips, case studies, and best practices", on: false },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between gap-4 pb-4 border-b border-border/20 last:border-0 last:pb-0">
                  <div>
                    <div className="text-sm font-medium text-foreground">{item.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                  </div>
                  <Switch defaultChecked={item.on} />
                </div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </SidebarLayout>
  );
}
