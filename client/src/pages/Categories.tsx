import { GENRES } from "@/lib/mockData";
import { Link } from "wouter";

// Map some colors/icons to genres for visual variety
const GENRE_STYLES: Record<string, string> = {
  "Drama": "bg-pink-100 text-pink-600",
  "Fantasy": "bg-purple-100 text-purple-600",
  "Comedy": "bg-yellow-100 text-yellow-600",
  "Action": "bg-red-100 text-red-600",
  "Slice of Life": "bg-green-100 text-green-600",
  "Romance": "bg-rose-100 text-rose-600",
  "Superhero": "bg-blue-100 text-blue-600",
  "Sci-fi": "bg-cyan-100 text-cyan-600",
  "Thriller": "bg-slate-100 text-slate-600",
  "Supernatural": "bg-violet-100 text-violet-600",
  "Mystery": "bg-indigo-100 text-indigo-600",
  "Horror": "bg-zinc-800 text-zinc-100",
  "Historical": "bg-amber-100 text-amber-600",
};

export default function Categories() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h1 className="text-3xl font-display font-bold">Categories</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {GENRES.map(genre => (
          <Link key={genre} href={`/discover`}>
            <div className={`h-32 rounded-xl flex items-center justify-center p-6 cursor-pointer hover:scale-[1.02] transition-transform shadow-sm hover:shadow-md ${GENRE_STYLES[genre] || "bg-gray-100 text-gray-800"}`}>
               <span className="font-bold text-xl">{genre}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
