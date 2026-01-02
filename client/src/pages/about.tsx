import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import robotHero from "@assets/stock_images/futuristic_robot_des_1b548c57.jpg";

export default function About() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero */}
      <div className="container mx-auto px-4 pt-12 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
             <Badge variant="secondary" className="mb-2">About Orpus Labs</Badge>
             <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight leading-[1.1]">
               Inventing the <br/><span className="text-primary">Impossible</span>
             </h1>
             <p className="text-xl text-muted-foreground leading-relaxed">
               Founded in 2024, Orpus Labs emerged from a simple question: What happens when artificial intelligence meets the physical world?
             </p>
          </div>
          <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
             <img src={robotHero} alt="Lab" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div className="border-y border-border/50 bg-muted/30">
         <div className="container mx-auto px-4 max-w-6xl py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
               <div className="space-y-1">
                 <div className="text-4xl font-bold font-display text-primary">50+</div>
                 <div className="text-sm text-muted-foreground font-medium">Patents Filed</div>
               </div>
               <div className="space-y-1">
                 <div className="text-4xl font-bold font-display text-primary">120</div>
                 <div className="text-sm text-muted-foreground font-medium">Team Members</div>
               </div>
               <div className="space-y-1">
                 <div className="text-4xl font-bold font-display text-primary">12</div>
                 <div className="text-sm text-muted-foreground font-medium">Countries Served</div>
               </div>
               <div className="space-y-1">
                 <div className="text-4xl font-bold font-display text-primary">3</div>
                 <div className="text-sm text-muted-foreground font-medium">Innovation Awards</div>
               </div>
            </div>
         </div>
      </div>
      
      {/* Mission */}
      <div className="container mx-auto px-4 max-w-4xl">
         <div className="space-y-12">
            <div className="space-y-4 text-center">
               <h2 className="text-3xl font-bold font-display">Our Philosophy</h2>
               <p className="text-lg text-muted-foreground leading-relaxed">
                 We believe that technology should be an extension of humanity, not a replacement. Our products are designed to augment human potential, foster creativity, and solve complex problems through elegant engineering.
               </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-card border border-border/50 p-8 rounded-2xl space-y-4 hover:border-primary/30 transition-colors">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> Safety First
                  </h3>
                  <p className="text-muted-foreground">
                    Every autonomous system we build prioritizes human safety above all else. Our failsafe protocols are industry-leading.
                  </p>
               </div>
                <div className="bg-card border border-border/50 p-8 rounded-2xl space-y-4 hover:border-primary/30 transition-colors">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> Open Ecosystem
                  </h3>
                  <p className="text-muted-foreground">
                    We believe in open standards. Our platforms are designed to be developer-friendly, encouraging community innovation.
                  </p>
               </div>
                <div className="bg-card border border-border/50 p-8 rounded-2xl space-y-4 hover:border-primary/30 transition-colors">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> Sustainability
                  </h3>
                  <p className="text-muted-foreground">
                    From our supply chain to our power management systems, we strive for minimal environmental impact.
                  </p>
               </div>
                <div className="bg-card border border-border/50 p-8 rounded-2xl space-y-4 hover:border-primary/30 transition-colors">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-5 h-5" /> User-Centric
                  </h3>
                  <p className="text-muted-foreground">
                    Design isn't just how it looks; it's how it works. We obsess over the user experience at every touchpoint.
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
