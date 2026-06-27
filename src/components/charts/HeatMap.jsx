import { useMemo } from 'react';
import { format, subDays, getDay } from 'date-fns';

const CELL_SIZE = 13;
const GAP = 3;
const LEVELS = {
  0: 'var(--lf-border-subtle)',
  1: 'rgba(79, 70, 229, 0.2)',
  2: 'rgba(79, 70, 229, 0.4)',
  3: 'rgba(79, 70, 229, 0.6)',
  4: 'rgba(79, 70, 229, 0.8)',
  5: 'var(--lf-primary)',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

export default function HeatMap({ data = [], totalWeeks = 52 }) {
  const grid = useMemo(() => {
    const dataMap = {};
    data.forEach(d => {
      dataMap[d.date?.split('T')[0]] = d.count;
    });

    const today = new Date();
    const weeks = [];

    for (let w = totalWeeks - 1; w >= 0; w--) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const date = subDays(today, w * 7 + (6 - d));
        const dateStr = format(date, 'yyyy-MM-dd');
        const count = dataMap[dateStr] || 0;
        week.push({ date: dateStr, count, dayOfWeek: getDay(date), month: date.getMonth() });
      }
      weeks.push(week);
    }

    return weeks;
  }, [data, totalWeeks]);

  // Calculate month labels
  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = -1;
    grid.forEach((week, i) => {
      const month = week[0]?.month;
      if (month !== lastMonth) {
        labels.push({ label: MONTHS[month], x: i * (CELL_SIZE + GAP) });
        lastMonth = month;
      }
    });
    return labels;
  }, [grid]);

  const width = grid.length * (CELL_SIZE + GAP);
  const height = 7 * (CELL_SIZE + GAP) + 24;

  return (
    <div className="overflow-x-auto hide-scrollbar">
      <div className="inline-block">
        <div className="flex gap-2 mb-2 ml-8">
          {monthLabels.map((m, i) => (
            <span
              key={i}
              className="text-[10px] text-[var(--lf-text-tertiary)] absolute"
              style={{ left: m.x + 32 }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <div className="flex gap-1 relative" style={{ paddingTop: 20 }}>
          <div className="flex flex-col gap-[3px] mr-1 pt-0">
            {DAYS.map((d, i) => (
              <span key={i} className="text-[10px] text-[var(--lf-text-tertiary)] leading-[13px] w-6 text-right">
                {d}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px] relative">
            {/* Month labels positioned above columns */}
            {monthLabels.map((m, i) => (
              <span
                key={i}
                className="text-[10px] text-[var(--lf-text-tertiary)] absolute"
                style={{ left: m.x, top: -16 }}
              >
                {m.label}
              </span>
            ))}
            {grid.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((day, di) => (
                  <div
                    key={di}
                    className="rounded-sm cursor-pointer transition-all duration-150 hover:ring-1 hover:ring-[var(--lf-text-tertiary)]"
                    style={{
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                      backgroundColor: LEVELS[Math.min(day.count, 5)],
                    }}
                    title={`${day.date}: ${day.count} activities`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 ml-8">
          <span className="text-[10px] text-[var(--lf-text-tertiary)]">Less</span>
          {Object.values(LEVELS).map((color, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{ width: CELL_SIZE, height: CELL_SIZE, backgroundColor: color }}
            />
          ))}
          <span className="text-[10px] text-[var(--lf-text-tertiary)]">More</span>
        </div>
      </div>
    </div>
  );
}
