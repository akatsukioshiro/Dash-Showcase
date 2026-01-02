import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Mail, Check, Star, Settings } from "lucide-react"

export default function Gallery() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-display">Component Gallery</h1>
        <p className="text-muted-foreground">
          A showcase of the design system components in their natural habitat.
        </p>
      </div>

      <Tabs defaultValue="buttons" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="buttons">Buttons & Inputs</TabsTrigger>
          <TabsTrigger value="cards">Cards & Layout</TabsTrigger>
          <TabsTrigger value="data">Data Display</TabsTrigger>
        </TabsList>

        <TabsContent value="buttons" className="space-y-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Various states and variants.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg">Large</Button>
                  <Button size="default">Default</Button>
                  <Button size="sm">Small</Button>
                  <Button size="icon"><Mail className="h-4 w-4" /></Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button className="w-full" onClick={() => toast({ title: "Action Successful", description: "You clicked the button." })}>
                    <Check className="mr-2 h-4 w-4" /> With Icon
                  </Button>
                  <Button disabled>Disabled</Button>
                  <Button variant="outline" className="shadow-lg hover:scale-105 transition-transform">
                    Animated
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>Form Controls</CardTitle>
                <CardDescription>Inputs, sliders, and switches.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" id="email" placeholder="Email" />
                </div>
                
                <div className="grid w-full max-w-sm items-center gap-1.5">
                   <Label htmlFor="search">Search (with icon)</Label>
                   <div className="relative">
                      <Settings className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input id="search" placeholder="Search settings..." className="pl-9" />
                   </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="airplane-mode" />
                  <Label htmlFor="airplane-mode">Airplane Mode</Label>
                </div>

                <div className="space-y-2">
                  <Label>Volume</Label>
                  <Slider defaultValue={[33]} max={100} step={1} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cards" className="space-y-8">
           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <Card className="glass-panel hover:border-primary/50 transition-colors cursor-pointer group">
               <CardHeader>
                 <CardTitle className="flex items-center justify-between">
                   Project Alpha 
                   <Badge variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">Active</Badge>
                 </CardTitle>
                 <CardDescription>Last updated 2 hours ago</CardDescription>
               </CardHeader>
               <CardContent>
                 <p className="text-sm text-muted-foreground">
                   A comprehensive dashboard interface designed for modern applications.
                 </p>
               </CardContent>
               <CardFooter>
                  <div className="flex -space-x-2">
                    <Avatar className="border-2 border-background w-8 h-8">
                      <AvatarImage src="https://avatar.vercel.sh/1" />
                      <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                     <Avatar className="border-2 border-background w-8 h-8">
                      <AvatarImage src="https://avatar.vercel.sh/2" />
                      <AvatarFallback>U2</AvatarFallback>
                    </Avatar>
                     <Avatar className="border-2 border-background w-8 h-8">
                      <AvatarImage src="https://avatar.vercel.sh/3" />
                      <AvatarFallback>U3</AvatarFallback>
                    </Avatar>
                  </div>
               </CardFooter>
             </Card>

             <Card className="glass-panel bg-slate-950 text-white dark:bg-card">
               <CardHeader>
                 <CardTitle>Dark Card</CardTitle>
                 <CardDescription className="text-slate-400">Inverted variation</CardDescription>
               </CardHeader>
               <CardContent>
                 <p className="text-sm">
                   Using dark cards can highlight specific information or create contrast.
                 </p>
               </CardContent>
               <CardFooter>
                 <Button variant="secondary" className="w-full">Action</Button>
               </CardFooter>
             </Card>

              <Card className="glass-panel border-dashed border-2 flex items-center justify-center min-h-[200px] hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="text-center space-y-2">
                  <div className="mx-auto w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xl">+</span>
                  </div>
                  <h3 className="font-semibold">Add New Widget</h3>
                </div>
             </Card>
           </div>
           
           <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border shadow glass-panel"
              />
           </div>
        </TabsContent>

        <TabsContent value="data">
          <Card className="glass-panel">
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">INV001</TableCell>
                  <TableCell><Badge variant="secondary">Paid</Badge></TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">INV002</TableCell>
                  <TableCell><Badge variant="outline" className="text-yellow-600 border-yellow-600">Pending</Badge></TableCell>
                  <TableCell>PayPal</TableCell>
                  <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium">INV003</TableCell>
                  <TableCell><Badge variant="default">Paid</Badge></TableCell>
                  <TableCell>Bank Transfer</TableCell>
                  <TableCell className="text-right">$450.00</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium">INV004</TableCell>
                  <TableCell><Badge variant="destructive">Overdue</Badge></TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
          
          <div className="mt-8 flex justify-center">
             <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg">Open Dialog Modal</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] glass-panel">
                <DialogHeader>
                  <DialogTitle>Edit profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when you're done.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Name
                    </Label>
                    <Input id="name" value="Pedro Duarte" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="username" className="text-right">
                      Username
                    </Label>
                    <Input id="username" value="@peduarte" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
