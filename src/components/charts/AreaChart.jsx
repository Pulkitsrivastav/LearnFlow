import { AreaChart as RechartsArea, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl px-4 py-3 shadow-lg">
      <p className="text-sm font-medium text-[var(--lf-text)]">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm text-[var(--lf-text-secondary)]">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="font-semibold text-[var(--lf-text)]">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function LFAreaChart({ data, dataKey = 'value', xKey = 'name', height = 300, color = 'var(--lf-primary)', gradientId = 'areaGradient', secondaryDataKey, secondaryColor }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsArea data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
          {secondaryDataKey && (
            <linearGradient id={`${gradientId}-secondary`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={secondaryColor || 'var(--lf-accent)'} stopOpacity={0.3} />
              <stop offset="95%" stopColor={secondaryColor || 'var(--lf-accent)'} stopOpacity={0} />
            </linearGradient>
          )}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border)" vertical={false} />
        <XAxis
          dataKey={xKey}
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'var(--lf-text-tertiary)', fontSize: 12 }}
          dy={8}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'var(--lf-text-tertiary)', fontSize: 12 }}
          dx={-8}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={false}
          activeDot={{ r: 5, fill: color, stroke: 'var(--lf-card)', strokeWidth: 2 }}
        />
        {secondaryDataKey && (
          <Area
            type="monotone"
            dataKey={secondaryDataKey}
            stroke={secondaryColor || 'var(--lf-accent)'}
            strokeWidth={2}
            fill={`url(#${gradientId}-secondary)`}
            dot={false}
            activeDot={{ r: 5, fill: secondaryColor || 'var(--lf-accent)', stroke: 'var(--lf-card)', strokeWidth: 2 }}
          />
        )}
      </RechartsArea>
    </ResponsiveContainer>
  );
}
