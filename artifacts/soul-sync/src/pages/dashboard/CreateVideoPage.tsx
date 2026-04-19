import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Wand2, Play, Download, RefreshCw, Link as LinkIcon } from "lucide-react";
import { INFLUENCERS } from "@/data/mock-data";
import { Badge } from "@/components/ui/badge";

const CONTENT_TYPES = ["UGC Review", "Product Demo", "TikTok Ad", "Instagram Reel", "Unboxing", "Testimonial"];

export default function CreateVideoPage() {
  const [selectedInfluencer, setSelectedInfluencer] = useState<string | null>(null);
  const [contentType, setContentType] = useState("UGC Review");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setGenerating(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setGenerating(false);
          setGenerated(true);
          return 100;
        }
        return prev + 4;
      });
    }, 80);
  };

  return (
    <SidebarLayout>
      <div className="p-6 md:p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Create Video</h1>
          <p className="text-muted-foreground text-sm mt-1">Generate AI-powered content in under 2 minutes.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: Inputs */}
          <div className="flex flex-col gap-6">
            {/* Product */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">1. Product</h3>
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <LinkIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Paste product URL (Shopify, Amazon...)" className="pl-9 bg-background/60 border-border/60 focus:border-primary/60" />
                </div>
                <div className="relative border-2 border-dashed border-border/40 rounded-xl p-6 flex flex-col items-center gap-2 hover:border-primary/40 transition-colors cursor-pointer">
                  <Upload size={20} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Or upload product images / video</span>
                  <span className="text-xs text-muted-foreground/60">PNG, JPG, MP4 up to 50MB</span>
                </div>
              </div>
            </motion.div>

            {/* Influencer */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">2. Select AI Influencer</h3>
              <div className="grid grid-cols-3 gap-3">
                {INFLUENCERS.map(inf => (
                  <div
                    key={inf.id}
                    onClick={() => setSelectedInfluencer(inf.id)}
                    className={`relative rounded-xl overflow-hidden aspect-square cursor-pointer transition-all duration-200 ${
                      selectedInfluencer === inf.id
                        ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
                        : "hover:ring-1 hover:ring-primary/40"
                    }`}
                  >
                    <img src={inf.image} alt={inf.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-2">
                      <div className="text-xs font-medium text-white">{inf.name}</div>
                      <div className="text-[10px] text-primary">{inf.category}</div>
                    </div>
                    {selectedInfluencer === inf.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-white"></motion.div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Content Type */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">3. Content Type</h3>
              <div className="flex flex-wrap gap-2">
                {CONTENT_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => setContentType(type)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      contentType === type
                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                        : "bg-card border border-border/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Prompt */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-1">4. Custom Prompt <span className="text-muted-foreground font-normal text-xs">(optional)</span></h3>
              <p className="text-xs text-muted-foreground mb-4">Leave blank to let AI write the script automatically.</p>
              <Textarea
                placeholder="e.g. Make it sound like a first impression review, mention the packaging, end with a discount code..."
                className="bg-background/60 border-border/60 focus:border-primary/60 resize-none min-h-[100px]"
              />
            </motion.div>
          </div>

          {/* RIGHT: Preview */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass border border-white/10 rounded-2xl p-6 flex-1 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Preview</h3>
                {generated && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs text-emerald-400 font-medium">Ready</span>
                  </div>
                )}
              </div>

              <div className="flex-1 rounded-xl bg-gradient-to-br from-card to-background border border-border/30 flex flex-col items-center justify-center min-h-80 relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-violet-500/5"></div>

                <AnimatePresence mode="wait">
                  {!generating && !generated && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center px-6">
                      <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                        <Play size={32} className="text-primary ml-1" />
                      </div>
                      <div className="text-foreground font-medium mb-2">Video preview appears here</div>
                      <div className="text-muted-foreground text-sm">Configure your settings and click generate to see the result.</div>
                    </motion.div>
                  )}

                  {generating && (
                    <motion.div key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center px-6 w-full">
                      <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
                        <Wand2 size={26} className="text-primary animate-pulse" />
                      </div>
                      <div className="text-foreground font-semibold mb-2">Generating video...</div>
                      <div className="text-muted-foreground text-sm mb-6">AI is composing your content</div>
                      <div className="w-full max-w-xs mx-auto">
                        <div className="flex justify-between text-xs text-muted-foreground mb-2">
                          <span>Processing</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-background rounded-full h-2">
                          <motion.div
                            className="bg-gradient-to-r from-primary to-violet-400 h-2 rounded-full"
                            style={{ width: `${progress}%` }}
                          ></motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {generated && !generating && (
                    <motion.div key="generated" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full h-full flex flex-col">
                      <div className="flex-1 flex items-center justify-center relative">
                        {selectedInfluencer && (
                          <div className="w-32 h-full absolute inset-0 mx-auto">
                            <img
                              src={INFLUENCERS.find(i => i.id === selectedInfluencer)?.image}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="relative z-10 w-12 h-12 rounded-full bg-primary/80 border-2 border-white/20 flex items-center justify-center shadow-xl cursor-pointer hover:bg-primary transition-colors">
                          <Play size={20} className="text-white ml-1" />
                        </div>
                      </div>
                      <div className="p-4 bg-background/60 backdrop-blur-sm flex items-center gap-3">
                        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="w-0 h-full bg-gradient-to-r from-primary to-violet-400 rounded-full"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">0:28</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {generated && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 mt-4">
                  <Button variant="outline" size="sm" className="flex-1 gap-2 border-border/60 hover:border-primary/40">
                    <RefreshCw size={14} />
                    Regenerate
                  </Button>
                  <Button size="sm" className="flex-1 gap-2 bg-gradient-to-r from-primary to-violet-500 text-white border-0">
                    <Download size={14} />
                    Download
                  </Button>
                </motion.div>
              )}
            </motion.div>

            {/* Generate Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <Button
                onClick={handleGenerate}
                disabled={generating}
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-violet-500 hover:from-primary/90 hover:to-violet-500/90 text-white border-0 shadow-xl shadow-primary/30 text-base font-semibold py-6 gap-3 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                {generating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    Generate Video
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
}
