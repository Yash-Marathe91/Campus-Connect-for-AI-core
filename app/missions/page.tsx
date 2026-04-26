import Layout from "@/components/Layout";
import MissionCard from "@/components/MissionCard";
import Button from "@/components/Button";

export default function MissionsPage() {
  const categories = ["All", "Social Media", "Events", "Research", "Tech", "Creative"];

  return (
    <Layout>
      <header className="mb-12">
        <h1 className="text-4xl font-black text-white mb-4 italic tracking-tighter uppercase italic">
          Mission <span className="text-primary">Library</span>
        </h1>
        <p className="text-foreground/50 max-w-2xl font-medium">
          Browse through available missions and filter by category to find the best way to earn XP and rewards today.
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((cat, i) => (
          <button 
            key={cat}
            className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${i === 0 ? 'bg-primary text-white electric-glow-primary' : 'bg-surface-1 border border-white/5 text-foreground/50 hover:text-white hover:bg-surface-2'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <MissionCard 
          title="Design a Poster for the Annual Hackathon"
          category="Creative"
          reward="850"
          timeLeft="4 days left"
          difficulty="Medium"
        />
        <MissionCard 
          title="Share the 'Spring Intake' post on LinkedIn"
          category="Social Media"
          reward="300"
          timeLeft="12 hours left"
          difficulty="Easy"
        />
        <MissionCard 
          title="Host a Webinar on 'Life as an Ambassador'"
          category="Events"
          reward="2500"
          timeLeft="1 week left"
          difficulty="Hard"
        />
        <MissionCard 
          title="Translate the Campus Guide to Spanish"
          category="Research"
          reward="1500"
          timeLeft="10 days left"
          difficulty="Hard"
        />
        <MissionCard 
          title="Debug the Ambassador Portal Beta"
          category="Tech"
          reward="2000"
          timeLeft="3 days left"
          difficulty="Hard"
        />
        <MissionCard 
          title="Conduct a Survey on Library Hours"
          category="Research"
          reward="600"
          timeLeft="5 days left"
          difficulty="Medium"
        />
      </div>

      {/* Pagination/Load More */}
      <div className="mt-16 flex justify-center">
        <Button variant="secondary" className="px-12 rounded-xl">
          Load More Missions
        </Button>
      </div>
    </Layout>
  );
}

