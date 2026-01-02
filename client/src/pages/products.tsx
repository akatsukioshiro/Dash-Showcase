import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Play, ImageIcon, Video, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Stock images
import robotHero from "@assets/stock_images/futuristic_robot_des_1b548c57.jpg";
import gameHero from "@assets/stock_images/cyberpunk_video_game_20c9ce77.jpg";
import partsHero from "@assets/stock_images/mechanical_robotic_p_5a588856.jpg";
import aiHero from "@assets/stock_images/artificial_intellige_78aad59b.jpg";

// Mock Product Data
const PRODUCTS = [
  { id: 1, title: "CyberUnit X1", category: "Robots", price: 2499, image: robotHero, description: "Advanced humanoid assistant with adaptive learning capabilities.", tags: ["Autonomous", "Assistant", "Humanoid"] },
  { id: 2, title: "NeuroCore Processor", category: "AI", price: 899, image: aiHero, description: "Neural processing unit designed for edge AI applications.", tags: ["Hardware", "Neural", "Processor"] },
  { id: 3, title: "Neon Horizon", category: "Games", price: 59, image: gameHero, description: "Open-world cyberpunk RPG with procedural narrative.", tags: ["RPG", "Cyberpunk", "Open World"] },
  { id: 4, title: "Titan Servo Kit", category: "Robo Parts", price: 299, image: partsHero, description: "High-torque industrial servo motors for heavy lifting.", tags: ["Motor", "Industrial", "Heavy Duty"] },
  { id: 5, title: "OpticLink Sensors", category: "Robo Parts", price: 149, image: partsHero, description: "LiDAR and visual sensor array for navigation.", tags: ["Sensors", "Navigation", "LiDAR"] },
  { id: 6, title: "CodeWeaver IDE", category: "AI", price: 199, image: aiHero, description: "Development environment for training neural networks.", tags: ["Software", "DevTool", "IDE"] },
  { id: 7, title: "MechWarrior Arena", category: "Games", price: 49, image: gameHero, description: "Multiplayer mech combat simulator with VR support.", tags: ["Multiplayer", "VR", "Combat"] },
  { id: 8, title: "Rover Scout", category: "Robots", price: 1299, image: robotHero, description: "All-terrain exploration rover with solar charging.", tags: ["Rover", "Exploration", "Solar"] },
];

const CATEGORIES = ["All", "Games", "Robots", "Robo Parts", "AI"];

function ProductDialog({ product }: { product: typeof PRODUCTS[0] }) {
  const [activeMedia, setActiveMedia] = useState<'image' | 'video' | 'gif'>('image');

  return (
    <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background/95 backdrop-blur-xl border-border/50">
      <div className="grid md:grid-cols-2 h-full max-h-[90vh] overflow-y-auto md:overflow-hidden">
        <div className="bg-black/5 relative aspect-square md:aspect-auto md:h-full flex items-center justify-center p-8 group">
           {/* Media Display Area */}
           <div className="relative w-full h-full rounded-xl overflow-hidden shadow-inner bg-black/20 flex items-center justify-center">
              {activeMedia === 'image' && (
                <img src={product.image} alt={product.title} className="w-full h-full object-cover animate-in fade-in duration-300" />
              )}
              {activeMedia === 'video' && (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center text-white flex-col gap-4 animate-in fade-in duration-300">
                  <Play className="w-16 h-16 opacity-50" />
                  <p className="text-sm opacity-70">Video Placeholder</p>
                </div>
              )}
              {activeMedia === 'gif' && (
                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-white flex-col gap-4 animate-in fade-in duration-300">
                  <div className="font-mono text-xl font-bold bg-primary px-3 py-1 rounded">GIF</div>
                  <p className="text-sm opacity-70">Animated GIF Placeholder</p>
                </div>
              )}
           </div>

           {/* Media Selector Carousel */}
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
              <button 
                onClick={() => setActiveMedia('image')}
                className={cn("p-2 rounded-full transition-all", activeMedia === 'image' ? "bg-white text-black" : "text-white hover:bg-white/20")}
              >
                <ImageIcon className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setActiveMedia('video')}
                className={cn("p-2 rounded-full transition-all", activeMedia === 'video' ? "bg-white text-black" : "text-white hover:bg-white/20")}
              >
                <Video className="w-4 h-4" />
              </button>
               <button 
                onClick={() => setActiveMedia('gif')}
                className={cn("p-2 rounded-full transition-all", activeMedia === 'gif' ? "bg-white text-black" : "text-white hover:bg-white/20")}
              >
                <span className="text-[10px] font-bold">GIF</span>
              </button>
           </div>
        </div>

        <div className="p-8 flex flex-col h-full">
          <Badge className="w-fit mb-4" variant="secondary">{product.category}</Badge>
          <DialogHeader>
            <DialogTitle className="text-3xl font-display font-bold mb-2">{product.title}</DialogTitle>
            <DialogDescription className="text-lg text-muted-foreground">{product.description}</DialogDescription>
          </DialogHeader>

          <div className="py-6 space-y-6 flex-grow">
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wide opacity-70">Features</h4>
              <ul className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Feature point {i} describing capability
                  </li>
                ))}
              </ul>
            </div>
            
             <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                   <Badge key={tag} variant="outline" className="text-xs font-normal opacity-70">{tag}</Badge>
                ))}
             </div>
          </div>

          <div className="pt-6 border-t border-border mt-auto">
             <div className="flex items-center justify-between mb-4">
               <span className="text-3xl font-bold font-mono">${product.price}</span>
               <span className="text-sm text-muted-foreground">Free shipping worldwide</span>
             </div>
             <Button size="lg" className="w-full rounded-full h-12 text-lg">
               Add to Cart <ShoppingCart className="ml-2 w-5 h-5" />
             </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 pt-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-display">Product Catalog</h1>
            <p className="text-muted-foreground max-w-lg">
              Explore our diverse range of cutting-edge technology products, from consumer electronics to industrial robotics.
            </p>
          </div>
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search products..." 
                className="pl-9 rounded-full bg-muted/30 border-border/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Tabs defaultValue="All" className="space-y-8" onValueChange={setActiveCategory}>
          <TabsList className="bg-transparent p-0 h-auto flex flex-wrap gap-2 justify-start">
            {CATEGORIES.map(category => (
              <TabsTrigger 
                key={category} 
                value={category}
                className="rounded-full border border-border px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all hover:bg-muted/50 data-[state=active]:hover:bg-primary"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeCategory} className="mt-0">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <Dialog key={product.id}>
                    <DialogTrigger asChild>
                       <Card className="group cursor-pointer overflow-hidden border-border/50 bg-card/50 hover:bg-card transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 duration-300">
                          <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                             <img 
                                src={product.image} 
                                alt={product.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute top-3 right-3">
                                <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm border-0">{product.category}</Badge>
                             </div>
                             {/* Overlay on hover */}
                             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="bg-white/90 text-black px-3 py-1.5 rounded-full text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                   Quick View
                                </span>
                             </div>
                          </div>
                          <CardContent className="pt-5">
                             <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold font-display text-lg leading-tight group-hover:text-primary transition-colors">{product.title}</h3>
                                <span className="font-mono text-sm font-medium">${product.price}</span>
                             </div>
                             <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                          </CardContent>
                          <CardFooter className="pb-5 pt-0">
                             <div className="text-xs text-primary font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                                View Details <ArrowRight className="ml-1 w-3 h-3" />
                             </div>
                          </CardFooter>
                       </Card>
                    </DialogTrigger>
                    <ProductDialog product={product} />
                  </Dialog>
                ))}
             </div>
             
             {filteredProducts.length === 0 && (
                <div className="text-center py-24 bg-muted/20 rounded-2xl border border-dashed border-border/50">
                   <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
                   <Button 
                      variant="link" 
                      onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
                      className="mt-2"
                   >
                      Clear filters
                   </Button>
                </div>
             )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
