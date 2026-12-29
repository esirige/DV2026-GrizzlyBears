import { CriticalMineralsHeatmap } from "@/components/charts/CriticalMineralsHeatmap";
import { MineralPrices } from "@/components/charts/MineralPrices";
import { WaffleLitography } from "@/components/charts/WaffleLitography";
import { MiningRefining } from "@/components/charts/MiningRefining";
import { Chapter, Topic } from "@/components/Chapter";

export function SupplyChain() {
  return (
    <Chapter
      number={2}
      title="Supply chain: from mines to datacenters"
      current="supply-chain/"
      lede="Every AI datacenter depends on a long and highly concentrated supply chain. 
      This chapter follows each of its stages, from the raw materials to the datacenters, with a focus on minerals and lithography."
    >
      <Topic title="Stages of the supply chain">
        <p class="text-sm leading-relaxed text-ink-soft">
          The AI chip supply chain can be divided into four stages: the extraction and refining of materials, the preparation of
          equipment and chip design, production and testing, and finally the deployment of chips in datacenters.         
        </p>
        <p class="text-sm leading-relaxed text-ink-soft">
          Each stage also relies heavily on energy generation and transmission, which are discussed in more detail in other chapters.
        </p>       
      </Topic>

      <Topic title={<span class="text-red-600">Stage 2: Extraction and refining of materials</span>}>
        <p class="text-sm leading-relaxed text-ink-soft">
          Prova: descrizione fase "the extraction and refining of materials".
        </p>
        <MiningRefining class="w-full mt-6" />
      </Topic>

      <Topic title="Mineral extraction and refining">
        <p class="text-sm leading-relaxed text-ink-soft">
          Batteries, power equipment and chip manufacturing all rely on critical minerals whose
          production is often dominated by a single country or region. Refining is even more
          concentrated than mining.
        </p>
        <CriticalMineralsHeatmap class="w-full" />
      </Topic>

      <Topic title="Metal prices">
        <p class="text-sm leading-relaxed text-ink-soft">
          Data centers and electricity generation are among the many sectors that rely on these metals.
          Changes in their metal prices may influence the growth of AI.
        </p>
        <MineralPrices class="w-full" />
      </Topic>

      <Topic title={<span class="text-red-600">Stage 2: Equipment and chip design</span>}>
        <p class="text-sm leading-relaxed text-ink-soft">
          Prova: descrizione fase "the preparation of equipment and chip design".
        </p>
        <MiningRefining class="w-full mt-6" />
      </Topic>

      <Topic title="Lithography Machine Industry">
        <p class="text-sm leading-relaxed text-ink-soft">
          Lithography, the stage that prints circuit patterns onto silicon wafers, relies heavily on ASML,
          the only maker of EUV machines, which are needed to produce the most advanced chips.
        </p>
        <WaffleLitography class="w-full" />
      </Topic>

      <Topic title={<span class="text-red-600">Stage 3: Production and testing</span>}>
        <p class="text-sm leading-relaxed text-ink-soft">
          Prova: descrizione fase "the production and testing".
        </p>
        <MiningRefining class="w-full mt-6" />
      </Topic>

      <Topic title={<span class="text-red-600">Stage 4: Deployment in datacenters</span>}>
        <p class="text-sm leading-relaxed text-ink-soft">
          Prova: descrizione fase "the preparation of equipment and chip design".
        </p>
        <MiningRefining class="w-full mt-6" />
      </Topic>
    </Chapter>
  );
}
