import { useState } from "react";
import { MOCK_SERIES, GENRES } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { cn } from "@/lib/utils";

export default function Rankings() {
  const [category, setCategory] = useState("Originals"); // Originals, Canvas, Genre
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Sort by rating/views roughly for mock
  const rankedSeries = [...MOCK_SERIES].sort((a, b) => b.rating - a.rating);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h1 className="text-3xl font-display font-bold text-center">Top Rated Series</h1>

      {/* Main Tabs */}
      <div className="flex justify-center space-x-2 bg-secondary p-1 rounded-full w-fit mx-auto">
        {["Originals", "Canvas", "By Genre"].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "px-6 py-2 rounded-full font-bold text-sm transition-all",
              category === cat 
                ? "bg-white text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {category === "By Genre" && (
        <div className="flex overflow-x-auto pb-4 gap-2 justify-center">
          <button 
             onClick={() => setSelectedGenre("All")}
             className={cn("px-4 py-1 rounded-full text-sm font-medium border transition-colors", selectedGenre === "All" ? "bg-primary text-white border-primary" : "border-border")}
          >
            All
          </button>
          {GENRES.map(g => (
             <button 
               key={g} 
               onClick={() => setSelectedGenre(g)}
               className={cn("px-4 py-1 rounded-full text-sm font-medium border transition-colors whitespace-nowrap", selectedGenre === g ? "bg-primary text-white border-primary" : "border-border")}
             >
               {g}
             </button>
          ))}
        </div>
      )}

      {/* Ranking List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {rankedSeries.map((series, index) => (
          <div key={series.id} className="flex items-center p-4 bg-card rounded-xl border hover:border-primary/50 transition-all group">
            <div className={cn(
              "w-10 h-10 flex items-center justify-center font-bold text-xl mr-4 rounded-full",
              index < 3 ? "bg-primary text-white" : "text-muted-foreground"
            )}>
              {index + 1}
            </div>
            
            <div className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 mr-4 shadow-sm">
              <img src={series.coverImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>

            <div className="flex-1 min-w-0">
               <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{series.title}</h3>
               <div className="flex items-center text-sm text-muted-foreground space-x-2">
                 <span className="text-primary font-medium">{series.genres[0]}</span>
                 <span>•</span>
                 <span>{series.authors[0]}</span>
               </div>
            </div>

            <div className="text-right hidden sm:block">
              <div className="font-bold">{series.rating} ★</div>
              <div className="text-xs text-muted-foreground">{series.views} views</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
