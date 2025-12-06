import { useState } from "react";
import { Upload, Plus, FileText, Image as ImageIcon } from "lucide-react";

export default function Publish() {
  const [step, setStep] = useState<"dashboard" | "create">("dashboard");

  if (step === "create") {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
        <button onClick={() => setStep("dashboard")} className="text-sm text-muted-foreground hover:text-primary">
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-display font-bold">Create New Series</h1>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="font-bold text-sm">Series Title</label>
            <input type="text" className="w-full p-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/50 outline-none" placeholder="Enter title..." />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-sm">Genre</label>
            <select className="w-full p-3 rounded-lg border bg-background outline-none">
              <option>Select a genre...</option>
              <option>Romance</option>
              <option>Fantasy</option>
              <option>Action</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="font-bold text-sm">Description</label>
            <textarea className="w-full p-3 rounded-lg border bg-background h-32 outline-none resize-none" placeholder="What is your story about?" />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-sm">Cover Image</label>
            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-muted-foreground hover:bg-secondary/50 cursor-pointer transition-colors">
               <ImageIcon className="w-8 h-8 mb-2" />
               <span>Click to upload cover</span>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={() => setStep("dashboard")}
              className="bg-primary text-white font-bold py-3 px-8 rounded-full shadow-md hover:bg-primary/90 transition-colors"
            >
              Create Series
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold">Creator Dashboard</h1>
        <button 
          onClick={() => setStep("create")}
          className="bg-primary text-white font-bold py-2 px-6 rounded-full flex items-center shadow-md hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" /> New Series
        </button>
      </div>

      <div className="grid gap-6">
        {/* Empty State */}
        <div className="bg-card border rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
           <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
             <FileText className="w-8 h-8 text-muted-foreground" />
           </div>
           <h3 className="font-bold text-xl mb-2">You haven't published any series yet</h3>
           <p className="text-muted-foreground max-w-md mb-6">Start your journey as a creator today. Share your stories with the world.</p>
           <button 
             onClick={() => setStep("create")}
             className="text-primary font-bold hover:underline"
           >
             Create your first series
           </button>
        </div>
      </div>
    </div>
  );
}
