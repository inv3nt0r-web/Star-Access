import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Imprint from "@/pages/imprint";
import Privacy from "@/pages/privacy";
import Contact from "@/pages/contact";
import About from "@/pages/about";
import De from "@/pages/de";
import Go from "@/pages/go";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/imprint" component={Imprint} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/contact" component={Contact} />
      <Route path="/about" component={About} />
      <Route path="/de" component={De} />
      <Route path="/go/:key" component={Go} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
                <Analytics />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
