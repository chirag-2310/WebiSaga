import { MOCK_SERIES } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { Link } from "wouter";
import { PenTool } from "lucide-react";

export default function Canvas() {
  const canvasSeries = MOCK_SERIES.filter(s => s.isCanvas);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Hero */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white text-center md:text-left flex flex-col md:flex-row items-center justify-between shadow-lg">
        <div className="mb-6 md:mb-0 max-w-lg">
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">Canvas</h1>
          <p className="text-lg opacity-90 mb-6">Discover the next big hit from indie creators around the world. Anyone can publish on Canvas!</p>
          <Link href="/publish">
            <button className="bg-white text-purple-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-md">
              Start Publishing
            </button>
          </Link>
        </div>
        <div className="hidden md:block">
           <PenTool className="w-32 h-32 opacity-20 rotate-12" />
        </div>
      </div>

      {/* Rising Stars */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-display">Rising Stars</h2>
          <select className="bg-secondary text-sm font-medium px-3 py-1.5 rounded-lg border-none focus:outline-none">
             <option>All Genres</option>
             <option>Romance</option>
             <option>Fantasy</option>
          </select>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {canvasSeries.map(series => (
            <SeriesCard key={series.id} series={series} />
          ))}
          {/* Duplicate to fill space */}
          {canvasSeries.map(series => (
            <SeriesCard key={`${series.id}-dup`} series={series} />
          ))}
        </div>
      </section>

      {/* Creator Promo */}
      <section className="bg-secondary rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Have a story to tell?</h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          Join thousands of creators and share your story with millions of readers. It's free and easy to get started.
        </p>
        <Link href="/publish">
          <button className="text-primary font-bold border-2 border-primary py-2 px-6 rounded-full hover:bg-primary hover:text-white transition-all">
            Learn More
          </button>
        </Link>
      </section>
    </div>
  );
}
