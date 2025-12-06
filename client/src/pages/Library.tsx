import { useState } from "react";
import { MOCK_SERIES, MOCK_EPISODES } from "@/lib/mockData";
import SeriesCard from "@/components/SeriesCard";
import { cn } from "@/lib/utils";
import { Clock, Download, Heart } from "lucide-react";
import { Link } from "wouter";

export default function Library() {
  const [activeTab, setActiveTab] = useState("Subscribed");

  // Mock data subsets
  const subscribedSeries = MOCK_SERIES.slice(0, 3);
  const recentEpisodes = [
    { series: MOCK_SERIES[0], episode: MOCK_EPISODES["1"][0], progress: 70 },
    { series: MOCK_SERIES[1], episode: MOCK_EPISODES["2"][2], progress: 30 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-3xl font-display font-bold">My Library</h1>

      {/* Tabs */}
      <div className="flex items-center space-x-6 border-b">
        {["Subscribed", "Recent", "Downloads"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "pb-3 text-lg font-bold transition-colors relative",
              activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground/70"
            )}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[50vh]">
        {activeTab === "Subscribed" && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {subscribedSeries.map(series => (
              <SeriesCard key={series.id} series={series} />
            ))}
            {/* Add Card */}
            <Link href="/discover">
              <div className="h-full min-h-[200px] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl hover:border-primary/50 hover:bg-secondary/50 transition-all cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <span className="text-2xl text-muted-foreground group-hover:text-primary">+</span>
                </div>
                <span className="text-sm font-bold text-muted-foreground">Add Series</span>
              </div>
            </Link>
          </div>
        )}

        {activeTab === "Recent" && (
          <div className="space-y-4">
            {recentEpisodes.map((item, idx) => (
              <div key={idx} className="flex items-center p-4 bg-card rounded-xl shadow-sm border hover:border-primary/30 transition-all">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 mr-4">
                   <img src={item.series.coverImage} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">{item.series.title}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{item.episode.title}</p>
                  {/* Progress Bar */}
                  <div className="w-full max-w-[200px] h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
                <Link href={`/reader/${item.series.id}/${item.episode.id}`}>
                   <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-full hover:bg-primary/90 transition-colors">
                     Continue
                   </button>
                </Link>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Downloads" && (
           <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
             <Download className="w-12 h-12 mb-4 opacity-20" />
             <p>No downloads yet.</p>
             <p className="text-sm">Download episodes to read offline!</p>
           </div>
        )}
      </div>
    </div>
  );
}
