import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Plus, Search, Upload, Wand2, Mic, Users, Star } from "lucide-react";
import { INFLUENCERS } from "@/data/mock-data";
import { Link } from "wouter";

export default function InfluencersPage() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState(false);

  const filtered = INFLUENCERS.filter(inf =>
    inf.name.toLowerCase().includes(search.toLowerCase()) ||
    inf.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    setCreating(true);
    setTimeout(() => {
      setCreating(false);
      setCreated(true);
      setTimeout(() => {
        setCreated(false);
        setShowCreate(false);
      }, 1500);
    }, 1800);
  };

  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-foreground">AI Influencers</h1>
            <p className="text-muted-foreground text-sm mt-1">Select an influencer or create your own custom digital persona.</p>
          </motion.div>
          <Button
            onClick={() => setShowCreate(true)}
            className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25 gap-2"
          >
            <Plus size={16} />
            Create Influencer
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or style..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card/50 border-border/60 focus:border-primary/60"
          />
        </div>

        {/* Influencer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {filtered.map((influencer, i) => (
            <motion.div
              key={influencer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] glass border border-white/10 group-hover:border-primary/40 transition-all duration-300 glow-box">
                <img src={influencer.image} alt={influencer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="font-semibold text-sm text-white">{influencer.name}</div>
                  <Badge className="mt-1 bg-primary/20 border border-primary/30 text-primary text-[10px] px-1.5 py-0">
                    {influencer.category}
                  </Badge>
                </div>
                <div className="absolute top-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-white/80 bg-black/40 rounded-full px-2 py-0.5">
                      <Star size={10} className="text-amber-400" fill="currentColor" />
                      {influencer.engagement}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-2 space-y-1">
                <div className="text-xs text-muted-foreground text-center">{influencer.followers}</div>
                <Link href="/dashboard/create-video">
                  <Button size="sm" className="w-full h-7 text-xs bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20">
                    Use Influencer
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Add new */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INFLUENCERS.length * 0.06 }}
            onClick={() => setShowCreate(true)}
            className="cursor-pointer group"
          >
            <div className="aspect-[3/4] rounded-2xl border-2 border-dashed border-border/40 group-hover:border-primary/40 flex items-center justify-center transition-all duration-300">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors">
                  <Plus size={20} className="text-primary" />
                </div>
                <div className="text-xs text-muted-foreground">Create New</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Create Influencer Dialog */}
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogContent className="bg-card border-border/60 text-foreground max-w-md">
            <DialogHeader>
              <DialogTitle>Create AI Influencer</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Design a unique digital persona for your brand.
              </DialogDescription>
            </DialogHeader>

            <AnimatePresence mode="wait">
              {created ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 gap-3"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Users size={28} className="text-emerald-400" />
                  </div>
                  <div className="text-lg font-bold text-foreground">Influencer Created!</div>
                  <div className="text-sm text-muted-foreground">Your new AI persona is ready to use.</div>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 1 }} className="flex flex-col gap-5 mt-2">
                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">Name</Label>
                    <Input placeholder="e.g. Alex, Nova, Kai..." className="bg-background/60 border-border/60" />
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">Style / Niche</Label>
                    <Select defaultValue="lifestyle">
                      <SelectTrigger className="bg-background/60 border-border/60">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Lifestyle", "Tech", "Beauty", "Fitness", "Fashion", "Gaming", "Food", "Travel"].map(s => (
                          <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-1.5 block">Voice Personality</Label>
                    <Select defaultValue="friendly">
                      <SelectTrigger className="bg-background/60 border-border/60">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Friendly & Warm", "Professional & Confident", "Energetic & Hype", "Calm & Authoritative"].map(v => (
                          <SelectItem key={v} value={v.toLowerCase().replace(/ /g, "-")}>{v}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass border border-dashed border-border/50 rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/40 transition-colors">
                      <Upload size={20} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground text-center">Upload Reference Photo</span>
                    </div>
                    <div className="glass border border-dashed border-border/50 rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/40 transition-colors">
                      <Wand2 size={20} className="text-primary" />
                      <span className="text-xs text-muted-foreground text-center">AI Generate Face</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleCreate}
                    disabled={creating}
                    className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25 gap-2"
                  >
                    {creating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Creating...
                      </>
                    ) : (
                      <>
                        <Wand2 size={16} />
                        Create Influencer
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>
    </SidebarLayout>
  );
}
