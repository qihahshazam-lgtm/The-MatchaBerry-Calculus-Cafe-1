
import React from 'react';
import { ArrowRight, Globe, Info, Zap, BookOpen } from 'lucide-react';
import { Page } from '../types';

interface WelcomePageProps {
  onStart: (page: Page) => void;
}

const TopicCard: React.FC<{ 
  title: string; 
  subtitle: string;
  concepts: { name: string; desc: string }[]; 
  applications: { icon: string; name: string; details: string }[];
  color: 'matcha' | 'strawberry' 
}> = ({ title, subtitle, concepts, applications, color }) => (
  <div className={`flex flex-col h-full bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 ${color === 'matcha' ? 'border-matcha-border' : 'border-strawberry-border'}`}>
    <div className={`p-8 ${color === 'matcha' ? 'bg-matcha-light/30' : 'bg-strawberry-light/30'}`}>
      <h3 className={`font-display text-3xl mb-1 ${color === 'matcha' ? 'text-matcha' : 'text-strawberry'}`}>{title}</h3>
      <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">{subtitle}</p>
    </div>
    
    <div className="p-8 space-y-8 flex-grow">
      <div>
        <div className="flex items-center gap-2 mb-4 text-gray-400">
          <Info className="w-4 h-4" />
          <span className="text-xs font-bold uppercase">Key Concept Menu</span>
        </div>
        <div className="space-y-4">
          {concepts.map((c, i) => (
            <div key={i} className="group">
              <p className={`font-bold text-sm mb-1 ${color === 'matcha' ? 'text-matcha' : 'text-strawberry'}`}>{c.name}</p>
              <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-900 transition-colors">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`pt-6 border-t border-dashed ${color === 'matcha' ? 'border-matcha-border' : 'border-strawberry-border'}`}>
        <div className="flex items-center gap-2 mb-4 text-gray-400">
          <Zap className="w-4 h-4" />
          <span className="text-xs font-bold uppercase">Real-World Sips</span>
        </div>
        <div className="space-y-5">
          {applications.map((app, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-2xl shrink-0">{app.icon}</span>
              <div>
                <p className={`font-bold text-sm ${color === 'matcha' ? 'text-matcha' : 'text-strawberry'}`}>{app.name}</p>
                <p className="text-xs text-gray-500 leading-normal">{app.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-20">
        <div className="inline-block px-6 py-2 bg-strawberry-light text-strawberry rounded-full font-bold text-sm mb-6 shadow-sm">
          ☕️ Multivariable Calculus Freshly Brewed
        </div>
        <h1 className="font-display text-6xl md:text-8xl text-matcha mb-6">
          The <span className="text-strawberry">MatchaBerry</span> <br />Calculus Cafe
        </h1>
        <p className="max-w-3xl mx-auto text-gray-600 text-xl leading-relaxed">
          Step inside our conceptual kitchen where we break down complex surfaces into delicious, bite-sized rates of change.
        </p>
      </div>

      <div className="mb-20 bg-white rounded-[3rem] p-10 shadow-xl border-4 border-matcha-border/20">
        <div className="flex items-center space-x-3 mb-8">
          <BookOpen className="w-10 h-10 text-matcha" />
          <h2 className="font-display text-4xl text-matcha">Chef's Training Manual</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h4 className="font-bold text-matcha flex items-center gap-2 uppercase tracking-widest text-sm">
              <div className="w-2 h-6 bg-matcha rounded-full" /> Partial Derivative Prep
            </h4>
            <div className="space-y-4">
              <div className="bg-matcha-light/10 p-5 rounded-2xl border border-matcha-border/30">
                <p className="font-bold text-matcha mb-2">Rule 1: The Static Ingredient</p>
                <p className="text-sm text-gray-600">To find fx, you must treat y as a constant. Imagine y is a number like 5. If your function is x^2 + y^2, the derivative with respect to x makes y^2 disappear because the derivative of a constant is zero!</p>
              </div>
              <div className="bg-matcha-light/10 p-5 rounded-2xl border border-matcha-border/30">
                <p className="font-bold text-matcha mb-2">Rule 2: The Power Rule Twist</p>
                <p className="text-sm text-gray-600">Apply standard differentiation rules (Power Rule, Product Rule, Chain Rule) only to the active variable. The other variables stay frozen in place.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-strawberry flex items-center gap-2 uppercase tracking-widest text-sm">
              <div className="w-2 h-6 bg-strawberry rounded-full" /> Directional Derivative Prep
            </h4>
            <div className="space-y-4">
              <div className="bg-strawberry-light/10 p-5 rounded-2xl border border-strawberry-border/30">
                <p className="font-bold text-strawberry mb-2">The Unit Vector Secret</p>
                <p className="text-sm text-gray-600">You can't just use any vector! To get a fair slope, your direction must be a Unit Vector (length = 1). If you use a long vector, you'll get a "stretched" slope that isn't accurate.</p>
              </div>
              <div className="bg-strawberry-light/10 p-5 rounded-2xl border border-strawberry-border/30">
                <p className="font-bold text-strawberry mb-2">The Dot Product Bridge</p>
                <p className="text-sm text-gray-600">The directional derivative combines your partial derivatives (fx and fy) with your direction vector (u1 and u2). It's a team effort: (fx * u1) + (fy * u2).</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
        <TopicCard 
          title="Partial Derivatives"
          subtitle="The 'One Variable at a Time' Pour"
          color="matcha"
          concepts={[
            { name: "Ceteris Paribus", desc: "The Latin phrase for 'all else equal'. We change one variable (like Matcha temperature) while holding others (like Berry sweetness) perfectly still." },
            { name: "Axis-Aligned Slopes", desc: "Visually, these are slopes of tangent lines that run exactly parallel to the X or Y coordinate axes." },
            { name: "Sensitivity Analysis", desc: "Quantifies how a system's output reacts to a tiny wiggle in a single input parameter." }
          ]}
          applications={[
            { icon: "🥛", name: "The Perfect Steamed Milk", details: "To get the best latte foam, baristas must know how milk density changes with heat. If they hold the steam pressure perfectly steady, the partial derivative tells them exactly how much the foam grows per degree of temperature increase." },
            { icon: "💰", name: "The 'One-Item' Price Hike", details: "If a cafe owner raises the price of only the Matcha Latte while leaving the Strawberry Cake at the same price, the partial derivative of the Profit Function shows exactly how much their daily earnings will wiggle." },
            { icon: "🍰", name: "The AI Pastry Scanner", details: "When a self-checkout camera identifies a slice of cake, it looks at thousands of pixels. It uses partial derivatives to calculate how much a tiny change in one pixel's color affects its confidence that the item is indeed a cake." }
          ]}
        />
        <TopicCard 
          title="Directional Derivatives"
          subtitle="The 'Anywhere You Want' Drizzle"
          color="strawberry"
          concepts={[
            { name: "The Gradient Connection", desc: "The directional derivative is the dot product of the gradient vector and your chosen unit direction vector." },
            { name: "Maximum Flavor Slope", desc: "The direction of the gradient vector always points toward the path of steepest ascent—the fastest way up the mountain." },
            { name: "Generalization", desc: "Partial derivatives are actually just specific cases of directional derivatives where the direction is [1,0] or [0,1]." }
          ]}
          applications={[
            { icon: "🥐", name: "The Muffin Scent Trail", details: "Imagine standing in the center of the cafe. The concentration of fresh muffin aroma is a function of your (x,y) position. The directional derivative tells you how much stronger the smell gets if you walk diagonally toward the kitchen." },
            { icon: "🛸", name: "The Spill-Proof Drone", details: "A delivery drone carrying a hot drink needs to calculate the slope of the terrain. It uses directional derivatives to find the exact tilt of the ground in the direction it is flying to ensure the cup stays level and doesn't spill." },
            { icon: "🎐", name: "The AC Breeze Path", details: "Engineers design cafe cooling by calculating how air temperature changes along a specific wind current. They use directional derivatives to ensure the cool breeze from the vent reaches the sunniest tables effectively." }
          ]}
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <button 
          onClick={() => onStart(Page.Partial)}
          className="group flex items-center bg-matcha-light text-matcha border-2 border-matcha px-10 py-5 rounded-[2rem] font-display text-2xl shadow-lg hover:shadow-matcha/40 transition-all hover:-translate-y-1"
        >
          Study Partials <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
        </button>
        <button 
          onClick={() => onStart(Page.Directional)}
          className="group flex items-center bg-strawberry-light text-strawberry border-2 border-strawberry px-10 py-5 rounded-[2rem] font-display text-2xl shadow-lg hover:shadow-strawberry/40 transition-all hover:-translate-y-1"
        >
          Study Directional <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
