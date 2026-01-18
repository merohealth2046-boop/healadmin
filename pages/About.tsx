
import React from 'react';
import { Target, Users, BookOpen, TrendingUp } from 'lucide-react';

export const About: React.FC = () => {
  const team = [
    { name: "Dr. Elena Vance", role: "Executive Director", img: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=300" },
    { name: "Marcus Thorne", role: "Operations Lead", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300" },
    { name: "Sarah Jenkins", role: "Policy Analyst", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300" }
  ];

  return (
    <div className="pb-24">
      <section className="bg-blue-600 py-24 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Mission</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            HealthAdmin Pro is dedicated to empowering healthcare leaders with the strategic insights, technological foresight, and operational best practices required to navigate the complexities of modern medicine.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Bridging Policy and Practice</h2>
            <p className="text-slate-600 leading-relaxed">
              In an era of rapid digital transformation, healthcare management has become more data-intensive than ever. We provide the context needed to turn raw data into meaningful change within medical organizations.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Founded in 2020, our platform has grown into a community of over 50,000 monthly readers including CEOs, Nursing Directors, Health IT professionals, and Policy Makers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
              <Users className="h-8 w-8 text-blue-600" />
              <h3 className="font-bold text-slate-900">Expert-Led</h3>
              <p className="text-xs text-slate-500">All content is written or peer-reviewed by healthcare veterans.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
              <TrendingUp className="h-8 w-8 text-emerald-600" />
              <h3 className="font-bold text-slate-900">Evidence-Based</h3>
              <p className="text-xs text-slate-500">Rooted in peer-reviewed research and real-world case studies.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <h3 className="font-bold text-slate-900">Actionable</h3>
              <p className="text-xs text-slate-500">Every article concludes with concrete steps for implementation.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
              <Target className="h-8 w-8 text-rose-600" />
              <h3 className="font-bold text-slate-900">Focused</h3>
              <p className="text-xs text-slate-500">Dedicated solely to the management and strategy side of care.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
          <h2 className="text-3xl font-bold text-slate-900">The Core Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div key={i} className="space-y-4">
                <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto object-cover ring-4 ring-white shadow-md" />
                <div>
                  <h4 className="font-bold text-slate-900">{member.name}</h4>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
