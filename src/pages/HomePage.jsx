import { motion } from 'framer-motion';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../components/Card';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { fadeUp, pageTransition, staggerContainer } from '../utils/motion';

export default function HomePage({ loading, teamStats = [] }) {
  const totals = {
    totalMatches: teamStats.reduce((sum, row) => sum + (row.matches || 0), 0),
    teams: teamStats.length,
    seasons: 17,
  };

  const statCards = [
    { title: 'Total Matches', value: totals.totalMatches || '—' },
    { title: 'Teams', value: totals.teams || '—' },
    { title: 'Seasons', value: totals.seasons },
  ];

  return (
    <motion.div {...pageTransition} className="space-y-6">
      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid gap-4 md:grid-cols-3">
        {statCards.map((card) => (
          <motion.div key={card.title} variants={fadeUp}>
            <Card>
              <p className="text-sm text-slate-500">{card.title}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{card.value}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <Card>
        <h3 className="mb-4 text-lg font-semibold">Team Wins</h3>
        {loading ? (
          <LoadingSkeleton className="h-72 w-full" />
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamStats}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="team" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="wins" fill="url(#winsGradient)" radius={[10, 10, 0, 0]} animationDuration={800} />
                <defs>
                  <linearGradient id="winsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
