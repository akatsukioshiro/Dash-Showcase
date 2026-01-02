import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Domains from "@/pages/domains";
import Products from "@/pages/products";
import About from "@/pages/about";
import Team from "@/pages/team";
import Contact from "@/pages/contact";
import Layout from "@/components/layout";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home}/>
        <Route path="/domains" component={Domains}/>
        <Route path="/products" component={Products}/>
        <Route path="/about" component={About}/>
        <Route path="/team" component={Team}/>
        <Route path="/contact" component={Contact}/>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
