import React, { useEffect, useState, useRef } from 'react';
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
  const [svgHtml, setSvgHtml] = useState<string>('');
  const sectionRef = useRef<HTMLElement>(null);
  const hasFetchedRef = useRef(false);

  const githubUrl = 'https://github.com/ArkhadeSarthak';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const controller = new AbortController();

    const loadGitHubData = () => {
      if (hasFetchedRef.current) return;
      hasFetchedRef.current = true;
      setLoading(true);

      // Fetch GitHub Profile Stats
      fetch('https://api.github.com/users/ArkhadeSarthak', { signal: controller.signal })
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
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            console.warn('Failed to fetch GitHub API profile:', err);
          }
        })
        .finally(() => setLoading(false));

      // Fetch and transform GitHub contribution graph SVG to match dark mode theme colors
      fetch('https://ghchart.rshah.org/39d353/ArkhadeSarthak', { signal: controller.signal })
        .then((res) => res.text())
        .then((svgText) => {
          try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(svgText, 'image/svg+xml');

            const rects = doc.querySelectorAll('rect');
            rects.forEach((rect) => {
              const score = rect.getAttribute('data-score');
              rect.setAttribute('rx', '2');
              rect.setAttribute('ry', '2');

              if (score === '0') {
                rect.setAttribute('style', 'fill:#161b22;shape-rendering:geometricPrecision;');
              } else if (score === '1') {
                rect.setAttribute('style', 'fill:#0e4429;shape-rendering:geometricPrecision;');
              } else if (score === '2') {
                rect.setAttribute('style', 'fill:#006d32;shape-rendering:geometricPrecision;');
              } else if (score === '3') {
                rect.setAttribute('style', 'fill:#26a641;shape-rendering:geometricPrecision;');
              } else if (score === '4') {
                rect.setAttribute('style', 'fill:#39d353;shape-rendering:geometricPrecision;');
              }
            });

            const texts = doc.querySelectorAll('text');
            texts.forEach((text) => {
              const currentStyle = text.getAttribute('style') || '';
              text.setAttribute('style', currentStyle.replace(/fill:#[0-9a-fA-F]+/g, 'fill:#8b949e'));
            });

            const serializer = new XMLSerializer();
            setSvgHtml(serializer.serializeToString(doc));
          } catch (e) {
            console.warn('Failed to parse SVG:', e);
            const fallback = svgText
              .replace(/fill:#EEEEEE/gi, 'fill:#161b22')
              .replace(/fill:#eee/gi, 'fill:#161b22')
              .replace(/<rect /g, '<rect rx="2" ry="2" ');
            setSvgHtml(fallback);
          }
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            console.warn('Failed to fetch contribution graph SVG:', err);
          }
        })
        .finally(() => setImageLoaded(true));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadGitHubData();
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <section ref={sectionRef} id="opensource" className="py-24 relative overflow-hidden bg-slate-950/40">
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
          <GlassCard className="p-6 md:p-8 space-y-6 border-emerald-500/20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white flex items-center gap-2 font-sans">
                    GitHub Contribution Graph
                    {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />}
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-0.5 flex items-center gap-3">
                    <span className="text-emerald-400 font-semibold">@{stats.login}</span>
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
            <div className="relative overflow-x-auto pt-2 pb-2 rounded-xl bg-[#0d1117]/80 border border-slate-800/80 p-4 md:p-6 backdrop-blur-md">
              <div className="min-w-[650px] flex flex-col items-center justify-center">
                {!imageLoaded && (
                  <div className="h-28 w-full flex items-center justify-center text-xs font-mono text-slate-500 animate-pulse">
                    Loading live GitHub contribution activity graph for @ArkhadeSarthak...
                  </div>
                )}
                {svgHtml ? (
                  <div
                    className="w-full max-w-4xl h-auto filter drop-shadow-[0_0_12px_rgba(57,211,83,0.2)] flex justify-center [&_svg]:w-full [&_svg]:h-auto transition-opacity duration-500 opacity-100"
                    dangerouslySetInnerHTML={{ __html: svgHtml }}
                  />
                ) : hasFetchedRef.current ? (
                  <img
                    src="https://ghchart.rshah.org/39d353/ArkhadeSarthak"
                    alt="ArkhadeSarthak's GitHub Contribution Graph"
                    loading="lazy"
                    decoding="async"
                    width={896}
                    height={140}
                    className={`w-full max-w-4xl h-auto filter drop-shadow-[0_0_12px_rgba(57,211,83,0.2)] transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0 absolute'
                      }`}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageLoaded(true)}
                  />
                ) : null}
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-900 pt-3">
                <div className="flex items-center gap-2">
                  <span>Less activity</span>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-sm bg-[#161b22] border border-slate-800" title="No contributions" />
                    <span className="w-3 h-3 rounded-sm bg-[#0e4429] border border-green-950" title="Low activity" />
                    <span className="w-3 h-3 rounded-sm bg-[#006d32] border border-green-900" title="Medium activity" />
                    <span className="w-3 h-3 rounded-sm bg-[#26a641] border border-green-700" title="High activity" />
                    <span className="w-3 h-3 rounded-sm bg-[#39d353] border border-green-500" title="Very high activity" />
                  </div>
                  <span>More activity</span>
                </div>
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
