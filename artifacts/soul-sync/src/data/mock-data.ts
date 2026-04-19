import ariaImg from "@/assets/images/influencer-aria.png";
import maxImg from "@/assets/images/influencer-max.png";
import lunaImg from "@/assets/images/influencer-luna.png";
import kaiImg from "@/assets/images/influencer-kai.png";
import zoeImg from "@/assets/images/influencer-zoe.png";
import neoImg from "@/assets/images/influencer-neo.png";

export const INFLUENCERS = [
  { id: "1", name: "Aria", category: "Lifestyle", image: ariaImg, followers: "1.2M", engagement: "4.8%" },
  { id: "2", name: "Max", category: "Tech", image: maxImg, followers: "850K", engagement: "5.2%" },
  { id: "3", name: "Luna", category: "Beauty", image: lunaImg, followers: "2.1M", engagement: "6.1%" },
  { id: "4", name: "Kai", category: "Fitness", image: kaiImg, followers: "920K", engagement: "4.5%" },
  { id: "5", name: "Zoe", category: "Fashion", image: zoeImg, followers: "1.5M", engagement: "5.9%" },
  { id: "6", name: "Neo", category: "Gaming", image: neoImg, followers: "3.4M", engagement: "7.2%" },
];

export const PROJECTS = [
  { id: "p1", title: "Summer Collection Launch", status: "Generated", type: "TikTok Ad", date: "2 hours ago", influencer: "Zoe" },
  { id: "p2", title: "Tech Gadget Review", status: "Processing", type: "YouTube Reel", date: "5 hours ago", influencer: "Max" },
  { id: "p3", title: "Skincare Routine", status: "Draft", type: "UGC", date: "1 day ago", influencer: "Luna" },
  { id: "p4", title: "Fitness App Promo", status: "Generated", type: "Instagram Ad", date: "2 days ago", influencer: "Kai" },
  { id: "p5", title: "Gaming Headset Unboxing", status: "Generated", type: "UGC", date: "3 days ago", influencer: "Neo" },
  { id: "p6", title: "Morning Routine Coffee", status: "Draft", type: "Reel", date: "4 days ago", influencer: "Aria" },
];

export const PRICING_TIERS = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    description: "Perfect for testing the waters and small campaigns.",
    features: ["5 Video Generations/mo", "Access to 2 AI Influencers", "720p Resolution", "Standard Processing", "Email Support"],
    highlight: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "$79",
    description: "For growing brands scaling their content.",
    features: ["30 Video Generations/mo", "Access to All AI Influencers", "1080p Resolution", "Priority Processing", "Custom Voice Cloning", "24/7 Chat Support"],
    highlight: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "$199",
    description: "Unlimited power for high-volume agencies.",
    features: ["Unlimited Video Generations", "Create Custom AI Influencers", "4K Resolution", "Instant Processing", "API Access", "Dedicated Success Manager"],
    highlight: false,
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "Soul Sync completely transformed our ad strategy. We generate 10x the creatives at a fraction of the cost of hiring real creators.",
    author: "Sarah Jenkins",
    role: "CMO, Lumina Beauty",
  },
  {
    id: 2,
    quote: "The tech influencers look unbelievably real. Our CTR doubled within the first week of using these AI-generated reviews.",
    author: "David Chen",
    role: "Founder, TechGear",
  },
  {
    id: 3,
    quote: "No more waiting weeks for influencers to ship content. We ideate in the morning and have the video running as an ad by lunch.",
    author: "Elena Rodriguez",
    role: "Director of Growth, FitLife",
  }
];

export const FAQS = [
  {
    question: "Are the AI influencers fully licensed for commercial use?",
    answer: "Yes. All content generated using our platform comes with a full commercial license for ads, social media, and your website."
  },
  {
    question: "Can I create my own AI influencer?",
    answer: "Absolutely. On our Scale plan, you can upload reference photos and train a completely custom digital avatar exclusive to your brand."
  },
  {
    question: "How long does it take to generate a video?",
    answer: "Standard processing takes about 5-10 minutes depending on length. Priority processing (Growth & Scale plans) takes under 2 minutes."
  },
  {
    question: "Do you support custom scripts and voices?",
    answer: "Yes! You can type your own script or let our AI write it for you. We also offer custom voice cloning so your influencer sounds exactly how you want."
  }
];

export const USE_CASES = [
  {
    id: "ecommerce",
    title: "E-Commerce Brands",
    description: "Scale your ad creatives infinitely. Generate product demos, reviews, and lifestyle shots without booking flights or studios.",
    icon: "shopping-cart"
  },
  {
    id: "agencies",
    title: "Marketing Agencies",
    description: "Deliver massive content libraries to your clients. A/B test hundreds of variations to find winning ads instantly.",
    icon: "briefcase"
  },
  {
    id: "creators",
    title: "Content Creators",
    description: "Clone yourself to multiply your output. Keep your audience engaged even when you're sleeping or taking a break.",
    icon: "video"
  },
  {
    id: "startups",
    title: "Tech Startups",
    description: "Explain complex products simply. Create engaging tutorials and feature announcements with high-end tech avatars.",
    icon: "rocket"
  }
];
