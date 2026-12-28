import { CriticalMineralsHeatmap } from "@/components/charts/CriticalMineralsHeatmap";
import { MineralPrices } from "@/components/charts/MineralPrices";
import { WaffleLitography } from "@/components/charts/WaffleLitography";
import { Chapter, Topic } from "@/components/Chapter";

export function SupplyChain() {
  return (
    <Chapter
      number={2}
      title="Supply chain: from mines to lithography"
      current="supply-chain/"
      lede="Every GPU depends on a long and highly concentrated supply chain. This chapter follows the physical inputs:
      critical minerals, their prices and the machinery needed to turn silicon into chips."
    >
      <Topic title="Mineral extraction and refining">
        <p class="text-sm leading-relaxed text-ink-soft">
          Batteries, power equipment and chip manufacturing all rely on critical minerals whose
          production is often dominated by a single country or region. Refining is even more
          concentrated than mining.
        </p>
        <CriticalMineralsHeatmap class="w-full" />
      </Topic>

      <Topic title="What the metals cost">
        <p class="text-sm leading-relaxed text-ink-soft">
          Data centers and electricity generation are among the many industries or sectors that rely on these metals.
          Changes in these metal prices may influence the growth of AI.
        </p>
        <MineralPrices class="w-full" />
      </Topic>

      <Topic title="Chip production and lithography">
        <p class="text-sm leading-relaxed text-ink-soft">
          Lithography, the stage that prints circuit patterns onto silicon wafers, relies heavily on ASML,
          the only maker of EUV machines, necessary to produce the most advanced chips.
        </p>
        <WaffleLitography class="w-full" />
      </Topic>
    </Chapter>
  );
}
