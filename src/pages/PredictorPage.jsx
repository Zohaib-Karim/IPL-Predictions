import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Sparkles } from 'lucide-react';
import Card from '../components/Card';
import SelectField from '../components/SelectField';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { pageTransition } from '../utils/motion';

export default function PredictorPage({ teams, venues, onPredict, predicting, result }) {
  const [form, setForm] = useState({ team1: '', team2: '', venue: '', toss_winner: '', toss_decision: '' });

  const tossDecisions = ['bat', 'field'];

  const predictionData = useMemo(() => {
    if (!result) return [];
    return [
      { name: form.team1, probability: Math.round((result.probability_team1 ?? 0) * 100) },
      { name: form.team2, probability: Math.round((result.probability_team2 ?? 0) * 100) },
    ];
  }, [form.team1, form.team2, result]);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <motion.div {...pageTransition} className="space-y-6">
      <Card className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField label="Team 1" value={form.team1} onChange={(v) => setField('team1', v)} options={teams} />
          <SelectField label="Team 2" value={form.team2} onChange={(v) => setField('team2', v)} options={teams} />
          <SelectField label="Venue" value={form.venue} onChange={(v) => setField('venue', v)} options={venues} />
          <SelectField label="Toss Winner" value={form.toss_winner} onChange={(v) => setField('toss_winner', v)} options={teams} />
          <SelectField
            label="Toss Decision"
            value={form.toss_decision}
            onChange={(v) => setField('toss_decision', v)}
            options={tossDecisions}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: '0 0 0 8px rgba(59,130,246,0.15)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onPredict(form)}
          disabled={predicting}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-accent-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white transition disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" /> Predict Winner
        </motion.button>
      </Card>

      {predicting ? (
        <LoadingSkeleton className="h-64 w-full" />
      ) : result ? (
        <div className="grid gap-4 lg:grid-cols-5">
          <Card className="lg:col-span-2">
            <p className="text-xs uppercase tracking-wide text-slate-500">Predicted Winner</p>
            <p className="mt-2 text-3xl font-semibold">{result.winner}</p>
          </Card>
          <Card className="lg:col-span-3">
            <h3 className="mb-3 text-sm font-medium text-slate-500">Win Probability</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={predictionData} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis type="category" dataKey="name" width={120} />
                  <Tooltip formatter={(val) => `${val}%`} />
                  <Bar dataKey="probability" fill="#3b82f6" radius={[0, 10, 10, 0]} animationDuration={700} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      ) : null}
    </motion.div>
  );
}
