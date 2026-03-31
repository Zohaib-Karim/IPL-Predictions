import { motion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../components/Card';
import SelectField from '../components/SelectField';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { pageTransition } from '../utils/motion';

const COLORS = ['#3b82f6', '#6366f1'];

export default function HeadToHeadPage({ teams, selectors, setSelectors, loading, data }) {
  const pieData = data
    ? [
        { name: selectors.team1 || 'Team 1', value: data.team1_wins || 0 },
        { name: selectors.team2 || 'Team 2', value: data.team2_wins || 0 },
      ]
    : [];

  return (
    <motion.div {...pageTransition} className="space-y-6">
      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="Team 1"
            value={selectors.team1}
            onChange={(v) => setSelectors((s) => ({ ...s, team1: v }))}
            options={teams}
          />
          <SelectField
            label="Team 2"
            value={selectors.team2}
            onChange={(v) => setSelectors((s) => ({ ...s, team2: v }))}
            options={teams}
          />
        </div>
      </Card>

      {loading ? (
        <LoadingSkeleton className="h-80 w-full" />
      ) : data ? (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <p className="text-sm text-slate-500">{selectors.team1} Wins</p>
              <p className="mt-2 text-3xl font-semibold">{data.team1_wins}</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">{selectors.team2} Wins</p>
              <p className="mt-2 text-3xl font-semibold">{data.team2_wins}</p>
            </Card>
          </div>

          <Card>
            <h3 className="mb-3 font-semibold">Win Split</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" outerRadius={90} label>
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold">Match History</h3>
            <div className="max-h-72 overflow-auto rounded-2xl">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="p-3">Season</th>
                    <th className="p-3">Winner</th>
                    <th className="p-3">Venue</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.matches || []).map((match, idx) => (
                    <tr key={idx} className="border-t border-slate-200/50 transition hover:bg-white/60 dark:border-white/10 dark:hover:bg-white/5">
                      <td className="p-3">{match.season}</td>
                      <td className="p-3">{match.winner}</td>
                      <td className="p-3">{match.venue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      ) : null}
    </motion.div>
  );
}
