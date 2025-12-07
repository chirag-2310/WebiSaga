import { useState } from "react";
import { Link } from "wouter";
import { MOCK_SERIES, DAYS } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { ChevronRight, Sparkles, TrendingUp, Star, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Trending");
  const [activeDay, setActiveDay] = useState("Mon");

  const featuredSeries = MOCK_SERIES[0];
  const trendingSeries = MOCK_SERIES.slice(0, 4);
  const popularSeries = MOCK_SERIES.slice(1, 5);
  // Re-mix data for new sections
  const newReleases = [...MOCK_SERIES].reverse().slice(0, 4);
  const fantasyTop = MOCK_SERIES.filter(s => s.genres.includes("Fantasy")).slice(0, 4);
  const staffPicks = [MOCK_SERIES[3], MOCK_SERIES[6], MOCK_SERIES[1], MOCK_SERIES[5]].filter(Boolean);

  // Day Mapping
  const dayMapping: Record<string, string> = {
    "Mon": "MONDAY",
    "Tue": "TUESDAY",
    "Wed": "WEDNESDAY",
    "Thu": "THURSDAY",
    "Fri": "FRIDAY",
    "Sat": "SATURDAY",
    "Sun": "SUNDAY"
  };

  const dailySeries = MOCK_SERIES.filter(series => 
    series.updateSchedule.includes(dayMapping[activeDay])
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-8">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-[21/9] shadow-md group cursor-pointer">
        <Link href={`/series/${featuredSeries.id}`}>
          <img 
            src={featuredSeries.coverImage} 
            alt={featuredSeries.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-10 text-white">
            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full w-fit mb-3 shadow-sm">
              FEATURED
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-2 leading-tight">{featuredSeries.title}</h1>
            <p className="text-sm md:text-lg text-white/90 line-clamp-2 max-w-2xl mb-4 font-medium">
              {featuredSeries.description}
            </p>
            <button className="bg-primary text-white font-bold py-3 px-8 rounded-full w-fit hover:bg-primary/90 transition-all shadow-lg active:scale-95">
              Read Now
            </button>
          </div>
        </Link>
      </section>

      {/* Trending & Popular */}
      <section>
        <div className="flex items-center space-x-6 mb-6 border-b overflow-x-auto scrollbar-hide">
          {["Trending", "Popular"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-3 text-lg font-bold transition-colors relative whitespace-nowrap",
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
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-xl font-bold font-display">Daily Schedule</h2>
           <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">
             {activeDay.toUpperCase()}
           </span>
        </div>
        
        <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all border-2",
                activeDay === day 
                  ? "bg-primary text-white border-primary shadow-md scale-110" 
                  : "bg-background text-muted-foreground border-transparent hover:bg-secondary"
              )}
            >
              {day}
            </button>
          ))}
        </div>

        {dailySeries.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
             {dailySeries.map(series => (
               <SeriesCard key={series.id} series={series} />
             ))}
          </div>
        ) : (
          <div className="py-10 text-center text-muted-foreground bg-secondary/30 rounded-xl mt-4 border border-dashed">
            <p className="font-medium">No series scheduled for {activeDay}.</p>
            <p className="text-xs mt-1">Check back later!</p>
          </div>
        )}
      </section>

      {/* New Releases Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Sparkles className="w-5 h-5 text-yellow-500 mr-2" />
            <h2 className="text-xl font-bold font-display">New Releases</h2>
          </div>
          <Link href="/discover" className="text-sm font-bold text-primary hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {newReleases.map(series => (
             <SeriesCard key={`new-${series.id}`} series={series} />
           ))}
        </div>
      </section>

      {/* Top Fantasy Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Trophy className="w-5 h-5 text-purple-500 mr-2" />
            <h2 className="text-xl font-bold font-display">Top Fantasy</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {fantasyTop.map(series => (
             <SeriesCard key={`fantasy-${series.id}`} series={series} />
           ))}
        </div>
      </section>

      {/* Staff Picks Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Star className="w-5 h-5 text-primary mr-2" />
            <h2 className="text-xl font-bold font-display">Staff Picks</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {staffPicks.map(series => (
             <SeriesCard key={`staff-${series.id}`} series={series} />
           ))}
        </div>
      </section>

      {/* Canvas Section */}
      <section className="bg-secondary/50 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold font-display">Canvas Hidden Gems</h2>
            <p className="text-sm text-muted-foreground">Discover indie creators</p>
          </div>
          <Link href="/canvas" className="text-sm font-bold text-primary flex items-center hover:underline mt-2 md:mt-0 self-end md:self-auto">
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
