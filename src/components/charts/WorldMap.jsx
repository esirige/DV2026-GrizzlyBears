import { useMemo, useState } from "preact/hooks";
import { forceCollide, forceSimulation, forceX, forceY, geoEqualEarth, geoPath } from "d3";
import world from "@/data/world-countries.geo.json";

const width = 960;
const height = 500;
const radius = 6;

const iso3ByCountry = {
  Belgium: "BEL",
  Norway: "NOR",
  China: "CHN",
  Japan: "JPN",
  USA: "USA",
  France: "FRA",
  Germany: "DEU",
  Taiwan: "TWN",
  Netherlands: "NLD",
  "United Kingdom": "GBR",
  "South Korea": "KOR",
};

const projection = geoEqualEarth().fitExtent(
  [
    [4, 4],
    [width - 4, height - 4],
  ],
  { type: "Sphere" },
);
const path = geoPath(projection);
const outline = path({ type: "Sphere" });
const shapes = world.features
  .map((feature) => ({ iso3: feature.properties.iso3, name: feature.properties.name, d: path(feature) }))
  .filter((shape) => shape.d);

// Places each dot at its coordinates, then pushes overlapping dots apart.
function layout(companies) {
  const nodes = companies.map((company) => {
    const [x, y] = projection([company.lon, company.lat]);
    return { company, x, y, targetX: x, targetY: y };
  });

  forceSimulation(nodes)
    .force("x", forceX((node) => node.targetX).strength(0.3))
    .force("y", forceY((node) => node.targetY).strength(0.3))
    .force("collide", forceCollide(radius + 1).iterations(3))
    .stop()
    .tick(200);

  return nodes;
}

export function WorldMap({ companies, groupColors }) {
  const [active, setActive] = useState(null);
  const nodes = useMemo(() => layout(companies), [companies]);
  const highlighted = new Set(companies.map((c) => iso3ByCountry[c.country]));

  const hovered = nodes.find((node) => node.company.name === active);
  const onLeftHalf = hovered && hovered.x < width * 0.6;

  return (
    <div class="flex flex-col gap-4 md:flex-row md:items-center">
      <div class="relative min-w-0 flex-1" onPointerLeave={() => setActive(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          class="block h-auto w-full"
          role="group"
          aria-label="World map of company headquarters"
        >
          <path d={outline} fill="var(--color-paper)" stroke="var(--color-ink)" stroke-width="1" />
          {shapes.map((shape) => (
            <path
              key={shape.name}
              d={shape.d}
              fill={highlighted.has(shape.iso3) ? "#8f8f8f" : "var(--color-silver)"}
              stroke="var(--color-paper)"
              stroke-width="0.5"
              stroke-linejoin="round"
            />
          ))}
          {nodes.map(({ company, x, y }) => (
            <circle
              key={company.name}
              cx={x}
              cy={y}
              r={active === company.name ? radius + 2 : radius}
              fill={groupColors[company.group]}
              stroke="var(--color-ink)"
              stroke-width="1"
              class="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`${company.name}, ${company.city}, ${company.country}, ${company.group}`}
              onPointerEnter={() => setActive(company.name)}
              onClick={() => setActive(company.name)}
              onFocus={() => setActive(company.name)}
              onBlur={() => setActive(null)}
            />
          ))}
        </svg>

        {hovered && (
          <div
            class="pointer-events-none absolute z-10 border border-ink bg-paper px-2 py-1 text-xs whitespace-nowrap text-ink"
            style={{
              top: `${(hovered.y / height) * 100}%`,
              left: onLeftHalf ? `${(hovered.x / width) * 100}%` : undefined,
              right: onLeftHalf ? undefined : `${100 - (hovered.x / width) * 100}%`,
              transform: "translateY(calc(-100% - 10px))",
            }}
          >
            <p class="font-bold">{hovered.company.name}</p>
            <p>
              {hovered.company.city}, {hovered.company.country}
            </p>
            <p>{hovered.company.group}</p>
          </div>
        )}
      </div>

      <ul class="shrink-0 space-y-3 text-xs text-ink" aria-label="Colour legend">
        {Object.entries(groupColors).map(([group, color]) => (
          <li key={group} class="flex items-start gap-2">
            <span
              class="mt-0.5 size-3 shrink-0 rounded-full border border-ink"
              style={{ backgroundColor: color }}
            />
            <div>
              <p class="font-bold">{group}</p>
              <p class="text-graphite">
                {companies.filter((company) => company.group === group).length} companies
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}