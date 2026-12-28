import minerals from "@/data/critical-minerals-2025.json";
import { Chart } from "@/components/Chart";

const stages = [
  { key: "mining", label: "Mining" },
  { key: "refining", label: "Refining" },
];


const lightColor = "oklch(0.97 0.03 95)";
const darkColor = "oklch(0.55 0.13 80)";

export function CriticalMineralsHeatmap({ class: className = "", detailed = false }) {
  return (
    <Chart
      detailed={detailed}
      id="critical-minerals"
      class={`h-full ${className}`}
      title="Critical minerals production: China dominates"
      description="Leading country or region by share of global production, 2025."
      details={
        <>
          <p>
            These minerals were selected for their roles in the development of AI chips and data centers.
          </p>
          <p>
            China leads in the refining of six out of seven minerals, while it leads in mining for only two. 
            It has a near-monolopy on graphite and manganese, and a smaller one in rare earths.
          </p>
          <p>
            Indonesia leads in both the mining and refining of nickel.
          </p>
          <p>
            In this chart, graphite refers to battery-grade graphite for refining, while natural graphite for mining. 
            Instead, rare earths refer to magnete rare earths, used in data centre cooling systems.
          </p>
        </>
      }
      captionClass="mx-auto mt-3 w-full max-w-56 text-center"
      caption={
        <>
          <div
            class="h-2 rounded-xs"
            style={{
              background: `linear-gradient(to right in oklab, ${lightColor}, ${darkColor})`,
            }}
          />
          <div class="mt-1 flex justify-between tabular-nums">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </>
      }
      source={
        <>
          {" "}
          <a href="https://www.iea.org/reports/global-critical-minerals-outlook-2026">
            IEA – Global Critical Minerals Outlook 2026
          </a>{" "}
        </>
      }
      sourceNote="Approximate shares read from pages 31–32."
    >
      <table class="mx-auto w-[min(100%,calc(66.667%+7rem))] table-fixed border-separate border-spacing-1 text-xs">
        <thead>
          <tr>
            <th scope="col" class="w-[min(28%,7rem)] px-1 pb-1 text-center">
              Mineral
            </th>
            {stages.map(({ key, label }) => (
              <th key={key} scope="col" class="pb-1">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {minerals.map(({ mineral, ...production }) => (
            <tr key={mineral}>
              <th scope="row" class="px-1 text-center font-bold">
                {mineral}
              </th>
              {stages.map(({ key }) => {
                const { region, share } = production[key];
                return (
                  <td
                    key={key}
                    class="rounded-xs px-1 py-1.5 text-center"
                    style={{
                      backgroundColor: `color-mix(in oklab, ${darkColor} ${share}%, ${lightColor})`,
                      color: "var(--color-ink)",
                    }}
                  >
                    <span class={region === "China" ? "block font-bold" : "block"}>
                      {region}
                    </span>
                    <strong class="tabular-nums">≈{Math.round(share)}%</strong>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Chart>
  );
}
