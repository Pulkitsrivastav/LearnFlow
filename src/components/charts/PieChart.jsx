import { PieChart as RechartsPie, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl px-4 py-3 shadow-lg">
      <p className="text-sm text-[var(--lf-text-secondary)]">
        <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: d.payload.color }} />
        {d.name}: <span className="font-semibold text-[var(--lf-text)]">{d.value}</span>
      </p>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap gap-4 justify-center mt-4">
    {payload?.map((entry, index) => (
      <div key={index} className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
        <span className="text-xs text-[var(--lf-text-secondary)]">{entry.value}</span>
      </div>
    ))}
  </div>
);

export default function LFPieChart({ data, height = 300, innerRadius = 60, outerRadius = 100, showLegend = true }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsPie>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          dataKey="value"
          nameKey="name"
          paddingAngle={3}
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        {showLegend && <Legend content={<CustomLegend />} />}
      </RechartsPie>
    </ResponsiveContainer>
  );
}
