import { BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl px-4 py-3 shadow-lg">
      <p className="text-sm font-medium text-[var(--lf-text)]">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm text-[var(--lf-text-secondary)]">
          {entry.name}: <span className="font-semibold text-[var(--lf-text)]">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function LFBarChart({ data, dataKey = 'value', xKey = 'name', height = 300, color = 'var(--lf-primary)', colorKey, horizontal = false, barSize = 24, radius = 6 }) {
  if (horizontal) {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBar data={data} layout="vertical" margin={{ top: 8, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border)" horizontal={false} />
          <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: 'var(--lf-text-tertiary)', fontSize: 12 }} />
          <YAxis type="category" dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: 'var(--lf-text-secondary)', fontSize: 12 }} width={120} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey={dataKey} barSize={barSize} radius={[0, radius, radius, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={colorKey ? entry[colorKey] : color} />
            ))}
          </Bar>
        </RechartsBar>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBar data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border)" vertical={false} />
        <XAxis dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: 'var(--lf-text-tertiary)', fontSize: 12 }} dy={8} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--lf-text-tertiary)', fontSize: 12 }} dx={-8} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey={dataKey} barSize={barSize} radius={[radius, radius, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={index} fill={colorKey ? entry[colorKey] : color} />
          ))}
        </Bar>
      </RechartsBar>
    </ResponsiveContainer>
  );
}
