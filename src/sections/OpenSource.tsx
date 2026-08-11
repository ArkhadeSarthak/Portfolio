import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, Code, ExternalLink, RefreshCw } from 'lucide-react';
import { GithubIcon } from '../components/ui/SocialIcons';
import { OPEN_SOURCE_REPOS } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { MagneticButton } from '../components/ui/MagneticButton';

interface GitHubProfileStats {
  public_repos: number;
  followers: number;
  login: string;
}

export const OpenSource: React.FC = () => {
  const [stats, setStats] = useState<GitHubProfileStats>({
    public_repos: 20,
    followers: 0,
    login: 'ArkhadeSarthak',
  });
  const [loading, setLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const githubUrl = 'https://github.com/ArkhadeSarthak';
  // Real live GitHub contribution chart SVG URL tuned for dark UI (#3b82f6 electric blue)
  const contributionChartUrl = 'https://ghchart.rshah.org/3b82f6/ArkhadeSarthak';

  useEffect(() => {
    setLoading(true);
    fetch('https://api.github.com/users/ArkhadeSarthak')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.login) {
          setStats({
            public_repos: data.public_repos || 20,
            followers: data.followers || 0,
            login: data.login,
          });
        }
      })
      .catch((err) => console.warn('Failed to fetch GitHub API profile:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="opensource" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Community & Code"
          title="Building in Public"
          subtitle="I believe the best way to learn software development is by building, experimenting, breaking things, fixing them, and sharing the journey."
        />

        {/* GitHub Activity Graph Visualizer - Real Data from @ArkhadeSarthak */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <GlassCard className="p-6 md:p-8 space-y-6 border-blue-500/20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white flex items-center gap-2 font-sans">
                    GitHub Contribution Graph
                    {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />}
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-0.5 flex items-center gap-3">
                    <span className="text-blue-300 font-semibold">@{stats.login}</span>
                    {/* <span>•</span>
                    <span>{stats.public_repos} Public Repositories</span>
                    <span>•</span>
                    <span>Real-time GitHub activity</span> */}
                  </div>
                </div>
              </div>

              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <MagneticButton variant="glass" size="sm">
                  <ExternalLink className="w-3.5 h-3.5" /> Follow on GitHub
                </MagneticButton>
              </a>
            </div>

            {/* Real GitHub Contribution Chart Heatmap Container */}
            <div className="relative overflow-x-auto pt-2 pb-2 rounded-xl bg-slate-950/60 border border-slate-800/80 p-4 md:p-6 backdrop-blur-md">
              <div className="min-w-[650px] flex flex-col items-center justify-center">
                {!imageLoaded && (
                  <div className="h-28 w-full flex items-center justify-center text-xs font-mono text-slate-500 animate-pulse">
                    Loading live GitHub contribution activity graph for @ArkhadeSarthak...
                  </div>
                )}
                <img
                  src={contributionChartUrl}
                  alt="ArkhadeSarthak's GitHub Contribution Graph"
                  className={`w-full max-w-4xl h-auto filter drop-shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-opacity duration-500 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0 absolute'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageLoaded(true)}
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-900 pt-3">
                <div className="flex items-center gap-2">
                  <span>Less activity</span>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-sm bg-[#161b22] border border-slate-800" />
                    <span className="w-3 h-3 rounded-sm bg-[#0e4429] border border-green-900" />
                    <span className="w-3 h-3 rounded-sm bg-[#006d32] border border-green-800" />
                    <span className="w-3 h-3 rounded-sm bg-[#26a641] border border-green-600" />
                    <span className="w-3 h-3 rounded-sm bg-[#39d353] border border-green-400" />
                  </div>
                  <span>More activity</span>
                </div>
                {/* <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline flex items-center gap-1"
                >
                  View full profile on GitHub <ExternalLink className="w-3 h-3" />
                </a> */}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Pinned Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPEN_SOURCE_REPOS.map((repo, i) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 h-full flex flex-col justify-between space-y-4 border-blue-500/20">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 font-mono hover:text-blue-400 transition-colors">
                      <Code className="w-5 h-5 text-blue-400" /> {repo.name}
                    </h3>
                    <a href={repo.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{repo.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 font-mono text-amber-400 font-semibold">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-blue-300">
                      <GitFork className="w-4 h-4" /> {repo.forks}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-blue-400 font-mono font-semibold bg-blue-950/80 border border-blue-800">
                    {repo.language}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
