import { Link, useLocation } from "wouter";
import { Home, Search, Library, User, Menu, X, Globe, Trophy, PenTool } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose
} from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  // Hide nav on reader page for immersive experience
  const isReader = location.includes("/reader/");

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 md:pb-0">
      {/* Desktop Header */}
      {!isReader && (
        <>
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 hidden md:block">
            <div className="container flex h-16 items-center px-4">
              <Link href="/" className="mr-8 flex items-center space-x-2">
                <span className="font-display text-2xl font-bold text-primary tracking-tight">WebiSaga</span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="flex items-center space-x-6 text-sm font-medium">
                <Link href="/" className={cn("transition-colors hover:text-primary", isActive("/") ? "text-primary" : "text-muted-foreground")}>
                  Originals
                </Link>
                <Link href="/canvas" className={cn("transition-colors hover:text-primary", isActive("/canvas") ? "text-primary" : "text-muted-foreground")}>
                  Canvas
                </Link>
                <Link href="/categories" className={cn("transition-colors hover:text-primary", isActive("/categories") ? "text-primary" : "text-muted-foreground")}>
                  Categories
                </Link>
                <Link href="/rankings" className={cn("transition-colors hover:text-primary", isActive("/rankings") ? "text-primary" : "text-muted-foreground")}>
                  Rankings
                </Link>
                <Link href="/publish" className={cn("transition-colors hover:text-primary", isActive("/publish") ? "text-primary" : "text-muted-foreground")}>
                  Publish
                </Link>
              </nav>

              <div className="ml-auto flex items-center space-x-4">
                <div className="hidden md:flex items-center bg-secondary rounded-full px-4 py-1.5 w-64">
                  <Search className="h-4 w-4 text-muted-foreground mr-2" />
                  <input 
                    type="text" 
                    placeholder="Search series..." 
                    className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-muted-foreground/70"
                  />
                </div>
                
                <Link href="/profile">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                    <User className="h-4 w-4" />
                  </div>
                </Link>
              </div>
            </div>
          </header>

          {/* Mobile Header with Hamburger Menu */}
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden flex items-center justify-between px-4 h-14">
            <Sheet>
               <SheetTrigger asChild>
                 <button className="p-2 -ml-2 text-muted-foreground hover:text-foreground">
                   <Menu className="w-6 h-6" />
                 </button>
               </SheetTrigger>
               <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                 <SheetHeader>
                   <SheetTitle className="text-left font-display text-2xl font-bold text-primary">WebiSaga</SheetTitle>
                 </SheetHeader>
                 <div className="py-6 flex flex-col space-y-4">
                   <div className="space-y-1">
                     <h4 className="px-2 pb-2 text-sm font-semibold text-muted-foreground">Discover</h4>
                     <SheetClose asChild>
                       <Link href="/categories" className="flex items-center px-2 py-3 rounded-lg hover:bg-secondary transition-colors">
                         <Globe className="w-5 h-5 mr-3 text-primary" />
                         <span className="font-medium">Categories</span>
                       </Link>
                     </SheetClose>
                     <SheetClose asChild>
                       <Link href="/rankings" className="flex items-center px-2 py-3 rounded-lg hover:bg-secondary transition-colors">
                         <Trophy className="w-5 h-5 mr-3 text-primary" />
                         <span className="font-medium">Rankings</span>
                       </Link>
                     </SheetClose>
                     <SheetClose asChild>
                       <Link href="/canvas" className="flex items-center px-2 py-3 rounded-lg hover:bg-secondary transition-colors">
                         <PenTool className="w-5 h-5 mr-3 text-primary" />
                         <span className="font-medium">Canvas</span>
                       </Link>
                     </SheetClose>
                   </div>

                   <div className="space-y-1">
                     <h4 className="px-2 pb-2 text-sm font-semibold text-muted-foreground">Creators</h4>
                     <SheetClose asChild>
                       <Link href="/publish" className="flex items-center px-2 py-3 rounded-lg hover:bg-secondary transition-colors">
                         <PenTool className="w-5 h-5 mr-3 text-primary" />
                         <span className="font-medium">Publish</span>
                       </Link>
                     </SheetClose>
                   </div>
                 </div>
               </SheetContent>
            </Sheet>
            
            <Link href="/" className="flex items-center">
              <span className="font-display text-xl font-bold text-primary tracking-tight">WebiSaga</span>
            </Link>

            <Link href="/discover">
               <button className="p-2 -mr-2 text-muted-foreground hover:text-foreground">
                 <Search className="w-6 h-6" />
               </button>
            </Link>
          </header>
        </>
      )}

      <main className="container px-4 py-4 md:py-8 mx-auto max-w-6xl">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar */}
      {!isReader && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t h-16 md:hidden flex items-center justify-around px-2 pb-safe">
          <Link href="/" className={cn("flex flex-col items-center justify-center w-full h-full space-y-1", isActive("/") ? "text-primary" : "text-muted-foreground")}>
            <Home className="h-5 w-5" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/discover" className={cn("flex flex-col items-center justify-center w-full h-full space-y-1", isActive("/discover") ? "text-primary" : "text-muted-foreground")}>
            <Search className="h-5 w-5" />
            <span className="text-[10px] font-medium">Discover</span>
          </Link>
          <Link href="/library" className={cn("flex flex-col items-center justify-center w-full h-full space-y-1", isActive("/library") ? "text-primary" : "text-muted-foreground")}>
            <Library className="h-5 w-5" />
            <span className="text-[10px] font-medium">Library</span>
          </Link>
          <Link href="/profile" className={cn("flex flex-col items-center justify-center w-full h-full space-y-1", isActive("/profile") ? "text-primary" : "text-muted-foreground")}>
            <User className="h-5 w-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
        </div>
      )}
    </div>
  );
}
