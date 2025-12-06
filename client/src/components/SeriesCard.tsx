import { Link } from "wouter";
import { Series } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface SeriesCardProps {
  series: Series;
  className?: string;
  variant?: "default" | "compact" | "horizontal";
  showRank?: number;
}

export default function SeriesCard({ series, className, variant = "default", showRank }: SeriesCardProps) {
  if (variant === "horizontal") {
    return (
      <Link href={`/series/${series.id}`}>
        <div className={cn("flex space-x-4 cursor-pointer group", className)} data-testid={`card-series-${series.id}`}>
          {showRank && (
            <div className="flex items-center justify-center w-8 text-2xl font-bold text-primary font-display">
              {showRank}
            </div>
          )}
          <div className="relative w-24 h-32 flex-shrink-0 overflow-hidden rounded-lg shadow-sm">
            <img 
              src={series.coverImage} 
              alt={series.title} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center py-1">
            <h3 className="font-bold text-base line-clamp-1 group-hover:text-primary transition-colors">{series.title}</h3>
            <p className="text-xs text-muted-foreground mb-2">{series.authors.join(", ")}</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {series.genres.slice(0, 2).map(g => (
                <span key={g} className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium">
                  {g}
                </span>
              ))}
            </div>
            <div className="flex items-center text-xs text-muted-foreground space-x-2">
              <span className="flex items-center text-primary font-medium">
                <Star className="w-3 h-3 mr-0.5 fill-current" /> {series.rating}
              </span>
              <span>•</span>
              <span>{series.views} views</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/series/${series.id}`}>
      <div className={cn("flex flex-col cursor-pointer group w-full", className)} data-testid={`card-series-${series.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-sm mb-3">
           <img 
            src={series.coverImage} 
            alt={series.title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {series.isOriginal && (
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              ORIGINAL
            </div>
          )}
          {showRank && (
            <div className="absolute top-0 left-0 bg-primary/90 text-primary-foreground w-8 h-8 flex items-center justify-center font-bold font-display rounded-br-xl">
              {showRank}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <h3 className="font-bold text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors">{series.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-muted-foreground truncate max-w-[70%]">{series.genres[0]}</span>
          <span className="flex items-center text-xs text-primary font-medium">
             <Star className="w-3 h-3 mr-0.5 fill-current" /> {series.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}
