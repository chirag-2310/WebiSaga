import { useState, useEffect } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { MOCK_SERIES, MOCK_EPISODES, MOCK_COMMENTS } from "@/lib/mockData";
import { ChevronLeft, ChevronRight, Heart, MessageSquare, Share2, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Reader() {
  const [, params] = useRoute("/reader/:seriesId/:episodeId");
  const [, setLocation] = useLocation();
  
  const seriesId = params?.seriesId;
  const episodeId = params?.episodeId;

  const series = MOCK_SERIES.find(s => s.id === seriesId);
  const episodes = series ? MOCK_EPISODES[series.id] : [];
  const currentEpisodeIndex = episodes?.findIndex(e => e.id === episodeId) ?? -1;
  const currentEpisode = episodes?.[currentEpisodeIndex];

  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll direction detection for header autohide
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  if (!series || !currentEpisode) return <div>Episode not found</div>;

  const prevEpisode = episodes[currentEpisodeIndex + 1]; // Reverse order in array logic usually, but here index+1 is older if array is sorted new->old. Let's assume MOCK_EPISODES is sorted Newest First (index 0).
  const nextEpisode = episodes[currentEpisodeIndex - 1]; // So next logical episode (newer) is index - 1.

  // Actually usually users read OLD -> NEW.
  // If array is [Ep20, Ep19, ... Ep1]
  // Current Ep19 (index 1). Prev logical is Ep18 (index 2). Next logical is Ep20 (index 0).
  
  const goToNext = () => {
    if (nextEpisode) setLocation(`/reader/${seriesId}/${nextEpisode.id}`);
  };

  const goToPrev = () => {
    if (prevEpisode) setLocation(`/reader/${seriesId}/${prevEpisode.id}`);
  };

  return (
    <div className="bg-black min-h-screen text-white pb-20">
      {/* Immersive Header */}
      <div className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur transition-transform duration-300 border-b border-white/10",
        headerVisible ? "translate-y-0" : "-translate-y-full"
      )}>
        <div className="max-w-3xl mx-auto flex items-center justify-between p-4">
          <Link href={`/series/${seriesId}`} className="p-2 hover:bg-white/10 rounded-full">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col items-center flex-1 mx-4 min-w-0">
             <span className="text-xs text-white/70 truncate max-w-full">{series.title}</span>
             <span className="font-bold text-sm truncate max-w-full">{currentEpisode.title}</span>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-full">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Reader Content - Simulated Panels */}
      <div className="max-w-2xl mx-auto bg-white pt-16">
         {/* Just repeating the cover image and some colored blocks to simulate panels */}
         <div className="w-full">
           <img src={series.coverImage} className="w-full h-auto block" />
         </div>
         <div className="w-full aspect-[4/5] bg-gray-100 flex items-center justify-center p-10">
           <p className="text-black font-display font-bold text-2xl text-center">
             (Panel 1: The journey begins...)
           </p>
         </div>
         <div className="w-full aspect-[4/3] bg-gray-200 flex items-center justify-center p-10">
            <p className="text-black font-serif italic text-lg text-center">
              "I never thought it would end like this."
            </p>
         </div>
         <div className="w-full aspect-[1/1] bg-gray-50 flex items-center justify-center">
            <img src={currentEpisode.thumbnailImage} className="w-full h-full object-cover" />
         </div>
         <div className="w-full aspect-[4/6] bg-gray-900 flex items-center justify-center p-10">
            <p className="text-white font-display font-bold text-3xl text-center">
              TO BE CONTINUED
            </p>
         </div>
      </div>

      {/* Footer Navigation */}
      <div className="max-w-2xl mx-auto bg-black p-8 space-y-6">
        <div className="flex justify-between items-center">
          <button 
            onClick={goToPrev}
            disabled={!prevEpisode}
            className="flex items-center text-sm font-bold text-white/80 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 mr-1" /> Previous
          </button>
          <button 
             onClick={goToNext}
             disabled={!nextEpisode}
             className="flex items-center text-sm font-bold text-white/80 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>

        <div className="flex justify-center space-x-8 py-4 border-t border-white/10">
           <button 
             onClick={() => setIsLiked(!isLiked)}
             className={cn("flex flex-col items-center space-y-1 transition-colors", isLiked ? "text-red-500" : "text-white/70 hover:text-white")}
           >
             <Heart className={cn("w-6 h-6", isLiked && "fill-current")} />
             <span className="text-xs">{currentEpisode.likes + (isLiked ? 1 : 0)}</span>
           </button>
           <button 
             onClick={() => setShowComments(!showComments)}
             className="flex flex-col items-center space-y-1 text-white/70 hover:text-white"
           >
             <MessageSquare className="w-6 h-6" />
             <span className="text-xs">{currentEpisode.commentsCount}</span>
           </button>
           <button className="flex flex-col items-center space-y-1 text-white/70 hover:text-white">
             <Share2 className="w-6 h-6" />
             <span className="text-xs">Share</span>
           </button>
        </div>
        
        {/* Mock Comments Section */}
        {showComments && (
          <div className="animate-in slide-in-from-bottom-10 fade-in pt-4">
            <h3 className="font-bold mb-4">Comments</h3>
            <div className="space-y-4">
              {MOCK_COMMENTS.map(comment => (
                <div key={comment.id} className="flex space-x-3">
                  <img src={comment.avatarUrl} className="w-8 h-8 rounded-full bg-gray-700" />
                  <div>
                    <div className="flex items-baseline space-x-2">
                      <span className="font-bold text-sm text-white/90">{comment.authorName}</span>
                      <span className="text-xs text-white/50">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm text-white/80 mt-1">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
