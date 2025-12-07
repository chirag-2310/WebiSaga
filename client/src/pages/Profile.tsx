import { User, Settings, Moon, Globe, Bell, LogOut, ChevronRight, HelpCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Profile() {
  const [darkMode, setDarkMode] = useState(false);

  // Mock User
  const user = {
    username: "ComicFan2024",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    stats: {
      read: 142,
      subscribed: 12,
      comments: 45
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real app, this would apply the .dark class to document.documentElement
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 p-6 bg-card rounded-2xl shadow-sm border text-center md:text-left">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-background shadow-md">
          <img src={user.avatar} alt="Avatar" className="w-full h-full bg-secondary" />
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-display font-bold">{user.username}</h1>
              <p className="text-muted-foreground text-sm">Member since 2024</p>
            </div>
            <button className="mt-4 md:mt-0 px-4 py-2 border rounded-full text-sm font-medium hover:bg-secondary transition-colors w-full md:w-auto">
              Edit Profile
            </button>
          </div>
          <div className="flex justify-center md:justify-start space-x-6 text-sm">
            <div className="text-center">
              <div className="font-bold text-lg">{user.stats.read}</div>
              <div className="text-xs text-muted-foreground">Episodes</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{user.stats.subscribed}</div>
              <div className="text-xs text-muted-foreground">Subscribed</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{user.stats.comments}</div>
              <div className="text-xs text-muted-foreground">Comments</div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold px-2">Settings</h2>
        
        <div className="bg-card rounded-2xl shadow-sm border overflow-hidden">
          {/* Dark Mode */}
          <div className="flex items-center justify-between p-4 border-b hover:bg-secondary/30 transition-colors">
             <div className="flex items-center space-x-3">
               <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                 <Moon className="w-5 h-5" />
               </div>
               <span className="font-medium">Dark Mode</span>
             </div>
             <button 
               onClick={toggleDarkMode}
               className={cn("w-12 h-6 rounded-full p-1 transition-colors relative", darkMode ? "bg-primary" : "bg-gray-200")}
             >
               <div className={cn("w-4 h-4 bg-white rounded-full shadow-sm transition-transform", darkMode ? "translate-x-6" : "translate-x-0")} />
             </button>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between p-4 border-b hover:bg-secondary/30 transition-colors cursor-pointer">
             <div className="flex items-center space-x-3">
               <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                 <Bell className="w-5 h-5" />
               </div>
               <span className="font-medium">Notifications</span>
             </div>
             <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>

          {/* Language */}
          <div className="flex items-center justify-between p-4 border-b hover:bg-secondary/30 transition-colors cursor-pointer">
             <div className="flex items-center space-x-3">
               <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                 <Globe className="w-5 h-5" />
               </div>
               <span className="font-medium">Language</span>
             </div>
             <div className="flex items-center space-x-2 text-muted-foreground">
               <span className="text-sm">English</span>
               <ChevronRight className="w-5 h-5" />
             </div>
          </div>

          {/* Help */}
          <div className="flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors cursor-pointer">
             <div className="flex items-center space-x-3">
               <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                 <HelpCircle className="w-5 h-5" />
               </div>
               <span className="font-medium">Help & Support</span>
             </div>
             <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        <button className="w-full p-4 flex items-center justify-center text-red-500 font-bold hover:bg-red-50 rounded-xl transition-colors">
          <LogOut className="w-5 h-5 mr-2" /> Log Out
        </button>
      </div>

      <div className="text-center text-xs text-muted-foreground pb-8">
        <p>WebiSaga v1.0.0 (Prototype)</p>
      </div>
    </div>
  );
}
