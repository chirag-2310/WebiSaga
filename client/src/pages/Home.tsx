import { useState } from "react";
import { Link } from "wouter";
import { MOCK_SERIES, DAYS } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Trending");
  const [activeDay, setActiveDay] = useState("Mon");

  const featuredSeries = MOCK_SERIES[0];
  const trendingSeries = MOCK_SERIES.slice(0, 4);
  const popularSeries = MOCK_SERIES.slice(1, 5);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] shadow-md group cursor-pointer">
        <Link href={`/series/${featuredSeries.id}`}>
          <img 
            src={featuredSeries.coverImage} 
            alt={featuredSeries.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full w-fit mb-3">
              FEATURED
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-2">{featuredSeries.title}</h1>
            <p className="text-sm md:text-lg text-white/90 line-clamp-2 max-w-2xl mb-4">
              {featuredSeries.description}
            </p>
            <button className="bg-primary text-white font-bold py-2 px-6 rounded-full w-fit hover:bg-primary/90 transition-colors shadow-lg">
              Read Now
            </button>
          </div>
        </Link>
      </section>

      {/* Trending & Popular */}
      <section>
        <div className="flex items-center space-x-6 mb-6 border-b">
          {["Trending", "Popular"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-3 text-lg font-bold transition-colors relative",
                activeTab === tab ? "text-foreground" : "text-muted-foreground hover:text-foreground/70"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {(activeTab === "Trending" ? trendingSeries : popularSeries).map((series, i) => (
            <SeriesCard key={series.id} series={series} showRank={i + 1} />
          ))}
        </div>
      </section>

      {/* Daily Schedule */}
      <section>
        <div className="flex items-center justify-between mb-4">
           <h2 className="text-xl font-bold font-display">Daily Schedule</h2>
        </div>
        
        <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-hide">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                activeDay === day 
                  ? "bg-primary text-white shadow-md scale-105" 
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              )}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
           {MOCK_SERIES.slice(0, 4).map(series => (
             <SeriesCard key={series.id} series={series} />
           ))}
        </div>
      </section>

      {/* Canvas Section */}
      <section className="bg-secondary/50 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold font-display">Canvas Hidden Gems</h2>
            <p className="text-sm text-muted-foreground">Discover indie creators</p>
          </div>
          <Link href="/canvas" className="text-sm font-bold text-primary flex items-center hover:underline">
            View all <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOCK_SERIES.filter(s => s.isCanvas).slice(0, 4).map(series => (
             <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      </section>
    </div>
  );
}
