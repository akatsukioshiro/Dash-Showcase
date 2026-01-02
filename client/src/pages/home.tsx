import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Gamepad2, Bot, Cpu, BrainCircuit, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

// Stock images
import robotHero from "@assets/stock_images/futuristic_robot_des_1b548c57.jpg";
import gameHero from "@assets/stock_images/cyberpunk_video_game_20c9ce77.jpg";
import partsHero from "@assets/stock_images/mechanical_robotic_p_5a588856.jpg";
import aiHero from "@assets/stock_images/artificial_intellige_78aad59b.jpg";

const FEATURED_PRODUCTS = [
  {
    id: 1,
    title: "CyberUnit X1",
    category: "Robotics",
    image: robotHero,
    price: "$2,499"
  },
  {
    id: 2,
    title: "NeuroCore Processor",
    category: "AI",
    image: aiHero,
    price: "$899"
  },
  {
    id: 3,
    title: "Neon Horizon",
    category: "Games",
    image: gameHero,
    price: "$59"
  },
  {
    id: 4,
    title: "Titan Servo Kit",
    category: "Robo Parts",
    image: partsHero,
    price: "$299"
  }
];

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect(); // Set initial state
  }, [emblaApi, onSelect]);

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 md:pt-24 pb-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent -z-10" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
        
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-700 fade-in">
              <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/30 bg-primary/5 text-primary rounded-full">
                Next-Gen Innovation
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight leading-[1.1]">
                Building the <span className="text-primary">Future</span> of Intelligence
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Orpus Labs bridges the gap between digital cognition and physical reality through advanced robotics, AI, and immersive gaming.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/products">
                  <Button size="lg" className="h-12 px-8 text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:scale-105">
                    Explore Products <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full hover:bg-muted/50 transition-all hover:scale-105">
                    Our Mission
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-in zoom-in-50 duration-1000 delay-200">
               <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border border-border/50 rotate-3 hover:rotate-0 transition-transform duration-700 ease-out">
                 <img src={robotHero} alt="Hero Robot" className="object-cover w-full h-full scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                 <div className="absolute bottom-6 left-6 right-6">
                   <div className="bg-background/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-lg">
                     <p className="font-semibold text-lg">CyberUnit X1 Prototype</p>
                     <p className="text-sm text-muted-foreground">Now available for pre-order</p>
                   </div>
                 </div>
               </div>
               
               {/* Decorative elements */}
               <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
               <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-secondary/80 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Domain Tiles */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col items-center text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-display">Our Core Domains</h2>
          <p className="text-muted-foreground max-w-2xl">
            We specialize in four key pillars of technology, creating an ecosystem of innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Games", icon: Gamepad2, desc: "Immersive digital worlds", color: "text-purple-500", bg: "bg-purple-500/10", border: "hover:border-purple-500/50" },
            { title: "Robots", icon: Bot, desc: "Autonomous physical agents", color: "text-blue-500", bg: "bg-blue-500/10", border: "hover:border-blue-500/50" },
            { title: "Robo Parts", icon: Cpu, desc: "High-grade components", color: "text-amber-500", bg: "bg-amber-500/10", border: "hover:border-amber-500/50" },
            { title: "AI", icon: BrainCircuit, desc: "Cognitive intelligence systems", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "hover:border-emerald-500/50" },
          ].map((domain, i) => (
            <Link key={i} href="/domains">
              <a className={cn(
                "group flex flex-col p-6 rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full",
                domain.border
              )}>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors", domain.bg, domain.color)}>
                  <domain.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-display">{domain.title}</h3>
                <p className="text-muted-foreground text-sm flex-grow">{domain.desc}</p>
                <div className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                  Explore <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </a>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display">Featured Products</h2>
              <p className="text-muted-foreground mt-2">Latest innovations from our labs</p>
            </div>
            <div className="hidden md:flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full" 
                onClick={() => emblaApi?.scrollPrev()}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full"
                onClick={() => emblaApi?.scrollNext()}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {FEATURED_PRODUCTS.map((product) => (
                <div key={product.id} className="flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_33%] min-w-0 pl-4">
                   <Link href="/products">
                    <a className="block group h-full">
                      <Card className="h-full border-border/50 bg-card overflow-hidden transition-all hover:shadow-xl hover:border-primary/20 duration-500">
                        <div className="aspect-[4/3] overflow-hidden relative">
                          <img 
                            src={product.image} 
                            alt={product.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-2 rounded-full font-medium text-sm flex items-center">
                              View Details <ArrowRight className="ml-2 w-3 h-3" />
                            </span>
                          </div>
                        </div>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                             <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                             <span className="font-mono text-sm font-semibold">{product.price}</span>
                          </div>
                          <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors">{product.title}</h3>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            Advanced technology designed for the next generation of automation and digital experiences.
                          </p>
                        </CardContent>
                      </Card>
                    </a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-8 md:hidden">
            {FEATURED_PRODUCTS.map((_, idx) => (
              <button
                key={idx}
                className={cn("w-2 h-2 rounded-full transition-all", selectedIndex === idx ? "bg-primary w-4" : "bg-muted-foreground/30")}
                onClick={() => emblaApi?.scrollTo(idx)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 max-w-4xl text-center pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-display">Ready to shape the future?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us in our mission to revolutionize technology. Whether you're a developer, engineer, or visionary, there's a place for you at Orpus Labs.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8">Get in Touch</Button>
              </Link>
              <Link href="/team">
                <Button size="lg" variant="outline" className="rounded-full px-8">Meet the Team</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
