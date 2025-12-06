import { useState } from "react";
import { useRoute, Link } from "wouter";
import { MOCK_SERIES, MOCK_EPISODES } from "@/lib/mockData";
import { Heart, Share2, Bell, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SeriesDetail() {
  const [, params] = useRoute("/series/:id");
  const series = MOCK_SERIES.find(s => s.id === params?.id);
  const episodes = series ? MOCK_EPISODES[series.id] || [] : [];
  
  const [isSubscribed, setIsSubscribed] = useState(false);

  if (!series) return <div className="p-10 text-center">Series not found</div>;

  return (
    <div className="animate-in fade-in duration-300">
      {/* Mobile Header (Sticky) */}
      <div className="md:hidden sticky top-0 bg-background/95 backdrop-blur z-20 border-b p-4 flex items-center justify-between">
         <h1 className="font-bold text-lg truncate flex-1 mr-4">{series.title}</h1>
         <button 
           onClick={() => setIsSubscribed(!isSubscribed)}
           className={cn("p-2 rounded-full", isSubscribed ? "text-primary" : "text-muted-foreground")}
         >
           <Bell className={cn("w-6 h-6", isSubscribed && "fill-current")} />
         </button>
      </div>

      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        {/* Left Column: Cover & Info */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="w-48 md:w-full aspect-[3/4] rounded-xl overflow-hidden shadow-lg mb-6">
            <img src={series.coverImage} alt={series.title} className="w-full h-full object-cover" />
          </div>
          
          <h1 className="hidden md:block text-3xl font-display font-bold mb-2">{series.title}</h1>
          <p className="text-primary font-bold mb-4">{series.authors.join(", ")}</p>
          
          <div className="flex items-center justify-center md:justify-start space-x-6 text-sm mb-6 w-full">
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{series.views}</span>
              <span className="text-muted-foreground text-xs">Views</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{series.subscribers}</span>
              <span className="text-muted-foreground text-xs">Subs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg flex items-center">
                {series.rating} <Heart className="w-3 h-3 ml-1 fill-primary text-primary" />
              </span>
              <span className="text-muted-foreground text-xs">Rating</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full">
             <button 
               onClick={() => setIsSubscribed(!isSubscribed)}
               className={cn(
                 "w-full py-2.5 rounded-full font-bold transition-colors flex items-center justify-center",
                 isSubscribed 
                   ? "bg-secondary text-foreground border border-transparent" 
                   : "bg-primary text-white shadow-md hover:bg-primary/90"
               )}
             >
               {isSubscribed ? "Subscribed" : "+ Subscribe"}
             </button>
             {episodes.length > 0 && (
               <Link href={`/reader/${series.id}/${episodes[episodes.length - 1].id}`} className="w-full">
                 <button className="w-full py-2.5 rounded-full font-bold bg-secondary hover:bg-secondary/80 text-foreground transition-colors">
                   Read First Episode
                 </button>
               </Link>
             )}
          </div>
        </div>

        {/* Right Column: Details & Episodes */}
        <div>
           <div className="prose prose-sm max-w-none text-muted-foreground mb-8">
             <p>{series.description}</p>
           </div>

           <div className="flex flex-wrap gap-2 mb-8">
             {series.tags.map(tag => (
               <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-secondary-foreground">
                 #{tag}
               </span>
             ))}
           </div>

           <div className="mb-4 flex items-center justify-between">
             <h3 className="font-display font-bold text-lg">Episodes ({episodes.length})</h3>
             <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
               {series.updateSchedule}
             </span>
           </div>

           <div className="space-y-3">
             {episodes.map((ep) => (
               <Link key={ep.id} href={`/reader/${series.id}/${ep.id}`}>
                 <div className="flex items-center p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group">
                   <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-muted mr-4">
                     <img src={ep.thumbnailImage} alt={ep.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                   </div>
                   <div className="flex-1 min-w-0">
                     <h4 className="font-bold text-sm truncate mb-1">{ep.title}</h4>
                     <div className="flex items-center text-xs text-muted-foreground">
                       <span>{new Date(ep.releaseDate).toLocaleDateString()}</span>
                       <span className="mx-2">•</span>
                       <span className="flex items-center">
                         <Heart className="w-3 h-3 mr-1" /> {ep.likes}
                       </span>
                     </div>
                   </div>
                   <div className="ml-2">
                     <button className="p-2 rounded-full hover:bg-background border border-transparent hover:border-border transition-all">
                       <BookOpen className="w-4 h-4 text-primary" />
                     </button>
                   </div>
                 </div>
               </Link>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
