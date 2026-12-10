
import ContributionGraph from "./ContributionGraph";
import { getGitHubStats } from "../actions/getGitHubStats";
import { getGitHubContributions } from "../actions/getGitHubContributions";
import { headers } from "next/headers";

/* component */
const StatCard = ({
  title,
  value,
  className = "",
}: {
  title: string;
  value: string | number;
  className?: string;
}) => (
  <div className={`glance-stat-cell transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5 ${className}`}>
    <div className='card-content flex flex-col justify-between'>
      <h3 className='text-sm font-bold uppercase tracking-wider text-[var(--muted)]'>
        {title}
      </h3>
      <span className='text-4xl font-black leading-tight tracking-tight'>
        {value}
      </span>
    </div>
  </div>
);

async function page() {
  const requestHeaders = await headers();
  const forceRefresh = requestHeaders.get("cache-control")?.includes("no-cache") ||
    requestHeaders.get("pragma") === "no-cache";
  const [githubStats, contributions] = await Promise.all([
    getGitHubStats(forceRefresh),
    getGitHubContributions(forceRefresh),
  ]);

  const pickGithubStats = [
    {
      title: "Followers",
      value: githubStats.followers,
    },
    {
      title: "Following",
      value: githubStats.following,
    },
    {
      title: "Total Public Repositories",
      value: githubStats.public_repos,
    },
    {
      title: "Location",
      value: githubStats.location,
    },
  ];
  return (
    <div className='page-content page-glance glance-content'>
      <div className='page-intro mb-10'><p className='eyebrow mb-3'>Behind the scenes</p><h1 className='text-5xl font-black tracking-tight'>A quick glance.</h1><p className='mt-3 max-w-xl text-lg text-[var(--muted)]'>A live snapshot of my open-source activity and the numbers behind it.</p></div>
      <ContributionGraph initialContributions={contributions} />

      <section className='page-section glance-stats'>
        <div className='glance-stats-grid'>
          {pickGithubStats.map((card, index) => (
            <StatCard
              key={index}
              title={card.title}
              value={card.value || "Limit Reached"}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default page;
