import { useState } from "react";
import { Search as SearchIcon, Filter, ArrowUpDown } from "lucide-react";
import { MOCK_SERIES, GENRES } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { cn } from "@/lib/utils";

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Popular");

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const filteredSeries = MOCK_SERIES.filter(series => {
    const matchesSearch = series.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          series.authors.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGenre = selectedGenres.length === 0 || series.genres.some(g => selectedGenres.includes(g));
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-3xl font-display font-bold">Discover</h1>

      {/* Search Bar */}
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search for titles, creators, genres..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-secondary pl-12 pr-4 py-4 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="flex flex-wrap gap-2">
          {GENRES.slice(0, 8).map(genre => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors border",
                selectedGenres.includes(genre)
                  ? "bg-primary text-white border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {genre}
            </button>
          ))}
          <button className="px-4 py-1.5 rounded-full text-sm font-medium border border-border text-muted-foreground hover:bg-secondary">
            + More
          </button>
        </div>

        <div className="flex items-center space-x-2 min-w-fit">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select 
            className="bg-secondary text-sm font-medium px-3 py-1.5 rounded-lg focus:outline-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option>Popular</option>
            <option>Newest</option>
            <option>Rating</option>
            <option>A-Z</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div>
        <h2 className="text-lg font-bold mb-4 text-muted-foreground">
          {filteredSeries.length} Results
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredSeries.map(series => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
        {filteredSeries.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No series found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
