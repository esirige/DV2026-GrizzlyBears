import { useState } from "preact/hooks";
import worldMap from "../../assets/world.png";

const toX = (lon) => 1216 + 7 * lon;
const toY = (lat) => 655 - 7 * lat;

export function WorldMap({ companies, colors }) {
  const [active, setActive] = useState(null);
  const left = active ? (toX(active.lon) / 2576) * 100 : 0;
  const top = active ? (toY(active.lat) / 1116) * 100 : 0;

  return (
    <div class="flex flex-col gap-4 md:flex-row md:items-center">
      <div class="relative min-w-0 flex-1">
        <svg viewBox="0 0 2576 1116" class="h-auto w-full">
          <image href={worldMap} width="2576" height="1116" />
          {companies.map((c) => (
            <circle
              key={c.name}
              cx={toX(c.lon)}
              cy={toY(c.lat)}
              r="18"
              fill={colors[c.country]}
              stroke="#fff"
              stroke-width="3"
              class="cursor-pointer"
              tabIndex={0}
              aria-label={`${c.name}, ${c.city}, ${c.country}`}
              onMouseEnter={() => setActive(c)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(c)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(c)}
            />
          ))}
        </svg>
        {active && (
          <div
            class="pointer-events-none absolute border border-ink bg-paper px-2 py-1 text-xs whitespace-nowrap text-ink"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: `translate(-${left}%, -130%)`,
            }}
          >
            <strong>{active.name}</strong>
            <br />
            {active.city}, {active.country}
          </div>
        )}
      </div>

      <ul class="shrink-0 space-y-1 text-xs text-ink">
        {Object.entries(colors).map(([country, color]) => (
          <li key={country} class="flex items-center gap-2">
            <span class="size-3 rounded-full" style={{ backgroundColor: color }} />
            {country}
          </li>
        ))}
      </ul>
    </div>
  );
}