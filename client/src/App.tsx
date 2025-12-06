import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import SeriesDetail from "@/pages/SeriesDetail";
import Reader from "@/pages/Reader";
import Discover from "@/pages/Discover";
import Library from "@/pages/Library";
import Profile from "@/pages/Profile";
import Canvas from "@/pages/Canvas";
import Rankings from "@/pages/Rankings";
import Categories from "@/pages/Categories";
import Publish from "@/pages/Publish";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/series/:id" component={SeriesDetail} />
        <Route path="/reader/:seriesId/:episodeId" component={Reader} />
        
        <Route path="/discover" component={Discover} />
        <Route path="/library" component={Library} />
        <Route path="/profile" component={Profile} />
        <Route path="/canvas" component={Canvas} />
        <Route path="/categories" component={Categories} />
        <Route path="/rankings" component={Rankings} />
        <Route path="/publish" component={Publish} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
