import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Gamepad2, Bot, Cpu, BrainCircuit } from "lucide-react";
import { Link } from "wouter";

// Stock images
import robotHero from "@assets/stock_images/futuristic_robot_des_1b548c57.jpg";
import gameHero from "@assets/stock_images/cyberpunk_video_game_20c9ce77.jpg";
import partsHero from "@assets/stock_images/mechanical_robotic_p_5a588856.jpg";
import aiHero from "@assets/stock_images/artificial_intellige_78aad59b.jpg";

const DOMAINS = [
  {
    id: "games",
    title: "Interactive Games",
    subtitle: "Immersive Digital Worlds",
    description: "Experience the next level of gaming with our physics-driven, AI-enhanced game engines. We build worlds that react, adapt, and evolve with the player.",
    features: ["Physics-based Gameplay", "Procedural Generation", "VR/AR Integration", "AI Opponents"],
    image: gameHero,
    icon: Gamepad2,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    gradient: "from-purple-500/20 to-transparent",
    href: "/products?filter=Games"
  },
  {
    id: "robots",
    title: "Advanced Robotics",
    subtitle: "Autonomous Physical Agents",
    description: "From household assistants to industrial automation, our robots are designed to navigate the physical world with precision and safety.",
    features: ["Lidar Navigation", "Haptic Feedback", "Adaptive Balance", "Swarm Coordination"],
    image: robotHero,
    icon: Bot,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    gradient: "from-blue-500/20 to-transparent",
    href: "/products?filter=Robots"
  },
  {
    id: "parts",
    title: "Robotic Parts",
    subtitle: "High-Performance Components",
    description: "Build your own future with our grade-A robotic components. Servos, sensors, chassis, and controllers used in our own flagship models.",
    features: ["Titanium Chassis", "High-Torque Servos", "LiDAR Sensors", "Neural Boards"],
    image: partsHero,
    icon: Cpu,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    gradient: "from-amber-500/20 to-transparent",
    href: "/products?filter=Robo Parts"
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    subtitle: "Cognitive Systems",
    description: "The brain behind the machine. Our NeuroCore AI systems provide vision, language processing, and decision-making capabilities to any hardware.",
    features: ["Computer Vision", "NLP Processing", "Reinforcement Learning", "Edge Computing"],
    image: aiHero,
    icon: BrainCircuit,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    gradient: "from-emerald-500/20 to-transparent",
    href: "/products?filter=AI"
  }
];

export default function Domains() {
  return (
    <div className="pb-24">
      <div className="bg-muted/30 py-16 md:py-24 mb-16 border-b border-border/50">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
          <Badge variant="outline" className="px-4 py-1.5 mb-4">Our Expertise</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight">
            Domains of Innovation
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We operate at the intersection of four critical technologies, creating a synergy that drives the future.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl space-y-24">
        {DOMAINS.map((domain, index) => (
          <div 
            key={domain.id} 
            className={`flex flex-col gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
          >
            <div className="flex-1 space-y-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${domain.bg} ${domain.color} mb-4`}>
                <domain.icon className="w-7 h-7" />
              </div>
              
              <div>
                <h3 className={`text-sm font-semibold uppercase tracking-wider mb-2 ${domain.color}`}>{domain.subtitle}</h3>
                <h2 className="text-3xl md:text-4xl font-bold font-display">{domain.title}</h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                {domain.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3 py-4">
                {domain.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <div className={`w-1.5 h-1.5 rounded-full ${domain.bg.replace('/10', '')}`} />
                    {feature}
                  </div>
                ))}
              </div>
              
              <Link href={domain.href}>
                <Button size="lg" className="rounded-full px-8 mt-2 group">
                  Browse {domain.title} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl group">
                <div className={`absolute inset-0 bg-gradient-to-tr ${domain.gradient} opacity-40 mix-blend-overlay z-10`} />
                <img 
                  src={domain.image} 
                  alt={domain.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl z-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
