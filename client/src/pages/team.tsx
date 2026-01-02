import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Mail } from "lucide-react";

// Stock images - reusing diverse team
import team1 from "@assets/stock_images/diverse_team_of_engi_cac4963a.jpg";
import team2 from "@assets/stock_images/diverse_team_of_engi_ada2ba69.jpg";
import team3 from "@assets/stock_images/diverse_team_of_engi_b606228f.jpg";
// Reusing same images for other team members as placeholder for now, would normally download more
const team4 = team1;
const team5 = team2;
const team6 = team3;

const TEAM_MEMBERS = [
  {
    name: "Dr. Elena Vos",
    role: "Chief Executive Officer",
    bio: "Former robotics lead at NASA with 15 years of experience in autonomous systems.",
    image: team1,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
  {
    name: "James Chen",
    role: "CTO",
    bio: "AI researcher specializing in neural networks and computer vision integration.",
    image: team2,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
  {
    name: "Sarah Okonjo",
    role: "Head of Design",
    bio: "Award-winning industrial designer focused on human-robot interaction.",
    image: team3,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
  {
    name: "David Miller",
    role: "Lead Game Director",
    bio: "Veteran game developer with credits on multiple AAA sci-fi titles.",
    image: team4,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
  {
    name: "Yuki Tanaka",
    role: "Hardware Lead",
    bio: "Expert in micro-mechatronics and sustainable manufacturing processes.",
    image: team5,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
  {
    name: "Marcus Thorne",
    role: "VP of Operations",
    bio: "Ensuring our innovations reach the world efficiently and sustainably.",
    image: team6,
    social: { twitter: "#", linkedin: "#", email: "#" }
  },
];

export default function Team() {
  return (
    <div className="pb-24">
      <div className="bg-muted/30 py-16 md:py-24 mb-16 border-b border-border/50">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
           <Badge variant="outline" className="px-4 py-1.5 mb-4">The Minds Behind Orpus</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-display tracking-tight">
            Meet the Team
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We are a diverse group of engineers, artists, and dreamers united by a single purpose: to build the future.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, i) => (
            <Card key={i} className="group overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
              <div className="aspect-square overflow-hidden relative">
                 <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
                 
                 <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold font-display">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <a href={member.social.twitter} className="p-2 bg-background/80 backdrop-blur rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Twitter className="w-4 h-4" /></a>
                      <a href={member.social.linkedin} className="p-2 bg-background/80 backdrop-blur rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Linkedin className="w-4 h-4" /></a>
                      <a href={member.social.email} className="p-2 bg-background/80 backdrop-blur rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Mail className="w-4 h-4" /></a>
                    </div>
                 </div>
              </div>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  "{member.bio}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-24 text-center space-y-6">
           <h2 className="text-3xl font-bold font-display">Join Our Team</h2>
           <p className="text-muted-foreground max-w-xl mx-auto">
             We are always looking for exceptional talent. If you are passionate about the future of technology, check out our open positions.
           </p>
           <Button size="lg" className="rounded-full px-8">View Careers</Button>
        </div>
      </div>
    </div>
  );
}
