import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="pb-24">
      <div className="bg-muted/30 py-16 mb-12 border-b border-border/50">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight">
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a question about our products, or interested in partnering? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-display">Send us a message</h2>
              <p className="text-muted-foreground">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="jane@example.com" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Product Inquiry" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell us how we can help..." className="min-h-[150px]" />
              </div>
              
              <Button size="lg" className="w-full md:w-auto px-8 rounded-full">Send Message</Button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8 lg:pl-12 lg:border-l border-border/50">
             <h2 className="text-2xl font-bold font-display">Contact Information</h2>
             
             <div className="grid gap-6">
               <Card className="border-border/50 shadow-none bg-muted/20">
                 <CardContent className="flex items-start gap-4 p-6">
                   <div className="bg-primary/10 p-3 rounded-lg text-primary">
                     <MapPin className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-semibold mb-1">Headquarters</h3>
                     <p className="text-muted-foreground">
                       100 Innovation Drive<br/>
                       Tech District, San Francisco<br/>
                       CA 94107, USA
                     </p>
                   </div>
                 </CardContent>
               </Card>
               
               <Card className="border-border/50 shadow-none bg-muted/20">
                 <CardContent className="flex items-start gap-4 p-6">
                   <div className="bg-primary/10 p-3 rounded-lg text-primary">
                     <Mail className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-semibold mb-1">Email</h3>
                     <p className="text-muted-foreground">
                       hello@orpuslabs.com<br/>
                       support@orpuslabs.com
                     </p>
                   </div>
                 </CardContent>
               </Card>
               
               <Card className="border-border/50 shadow-none bg-muted/20">
                 <CardContent className="flex items-start gap-4 p-6">
                   <div className="bg-primary/10 p-3 rounded-lg text-primary">
                     <Phone className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-semibold mb-1">Phone</h3>
                     <p className="text-muted-foreground">
                       +1 (555) 123-4567<br/>
                       Mon-Fri from 9am to 6pm PST
                     </p>
                   </div>
                 </CardContent>
               </Card>
             </div>
             
             <div className="pt-8">
                <h3 className="font-semibold mb-4">Visit Our Showroom</h3>
                <div className="aspect-video bg-muted rounded-xl overflow-hidden relative">
                   <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted">
                      Map Placeholder
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
