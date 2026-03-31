import { motion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../components/Card';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { pageTransition } from '../utils/motion';

const COLORS = ['#3b82f6', '#8b5cf6', '#0ea5e9'];

export default function SeasonAnalysisPage({ year, setYear, loading, data }) {
  return (
    <motion.div {...pageTransition} className="space-y-6">
      <Card>
        <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
          <span>Season Selector</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">{year}</span>
        </div>
        <input
          type="range"
          min="2008"
          max="2025"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-300 accent-accent-500"
        />
      </Card>

      {loading ? (
        <LoadingSkeleton className="h-72 w-full" />
      ) : data ? (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <p className="text-sm text-slate-500">Matches</p>
              <p className="mt-2 text-3xl font-semibold">{data.matches}</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Average Score</p>
              <p className="mt-2 text-3xl font-semibold">{data.avg_score}</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Top Team</p>
              <p className="mt-2 text-3xl font-semibold">{data.top_team}</p>
            </Card>
          </div>
          <Card>
            <h3 className="mb-3 font-semibold">Toss Decisions</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={data.toss_decisions || []} dataKey="value" outerRadius={90} label>
                    {(data.toss_decisions || []).map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </>
      ) : null}
    </motion.div>
  );
}
