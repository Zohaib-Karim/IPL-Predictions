import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../components/Card';
import SelectField from '../components/SelectField';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { pageTransition } from '../utils/motion';

export default function TeamDashboardPage({ teams, selectedTeam, setSelectedTeam, loading, data }) {
  const statCards = [
    { title: 'Matches', value: data?.matches ?? '—' },
    { title: 'Wins', value: data?.wins ?? '—' },
    { title: 'Win Rate', value: data?.win_rate ? `${data.win_rate.toFixed(1)}%` : '—' },
  ];

  return (
    <motion.div {...pageTransition} className="space-y-6">
      <Card>
        <SelectField label="Team" value={selectedTeam} onChange={setSelectedTeam} options={teams} />
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {statCards.map((item) => (
          <Card key={item.title}>
            <p className="text-sm text-slate-500">{item.title}</p>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </Card>
        ))}
      </div>

      {loading ? (
        <LoadingSkeleton className="h-80 w-full" />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          <Card>
            <h3 className="mb-3 font-semibold">Wins per Season</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={data?.wins_per_season || []}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis dataKey="season" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="wins" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold">Top Batsmen</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={data?.top_batsmen || []}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis dataKey="player" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="runs" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}
    </motion.div>
  );
}
