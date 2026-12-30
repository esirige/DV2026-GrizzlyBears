
import { Chart } from "@/components/Chart";
import { WorldMap } from "./WorldMap";

const groupColors = {
  "Mining and metals refining": "#7c3aed",
  "Chemicals and gases": "#2563eb",
  "Silicon wafer manufacturers": "#16a34a",
};

const companies = [
  {
    name: "Sibelco",
    city: "Antwerp",
    country: "Belgium",
    lon: 4.4,
    lat: 51.22,
    group: "Mining and metals refining",
  },
  {
    name: "The Quartz Corp",
    city: "Drag",
    country: "Norway",
    lon: 16.03,
    lat: 68.05,
    group: "Mining and metals refining",
  },
  {
    name: "China Northern Rare Earth",
    city: "Baotou",
    country: "China",
    lon: 109.84,
    lat: 40.66,
    group: "Mining and metals refining",
  },
  {
    name: "Yunnan Germanium",
    city: "Kunming",
    country: "China",
    lon: 102.83,
    lat: 24.88,
    group: "Mining and metals refining",
  },
  {
    name: "Chalco",
    city: "Beijing",
    country: "China",
    lon: 116.4,
    lat: 39.9,
    group: "Mining and metals refining",
  },
  {
    name: "JSR",
    city: "Tokyo",
    country: "Japan",
    lon: 139.72,
    lat: 35.82,
    group: "Chemicals and gases",
  },
  {
    name: "Tokyo Ohka Kogyo (TOK)",
    city: "Kawasaki",
    country: "Japan",
    lon: 139.7,
    lat: 35.53,
    group: "Chemicals and gases",
  },
  {
    name: "Shin-Etsu Chemical",
    city: "Tokyo",
    country: "Japan",
    lon: 139.76,
    lat: 35.68,
    group: "Chemicals and gases",
  },
  {
    name: "Entegris",
    city: "Billerica",
    country: "USA",
    lon: -71.27,
    lat: 42.56,
    group: "Chemicals and gases",
  },
  {
    name: "Air Liquide",
    city: "Paris",
    country: "France",
    lon: 2.35,
    lat: 48.86,
    group: "Chemicals and gases",
  },
  {
    name: "Shin-Etsu Handotai (SEH)",
    city: "Tokyo",
    country: "Japan",
    lon: 139.8,
    lat: 35.72,
    group: "Silicon wafer manufacturers",
  },
  {
    name: "SUMCO",
    city: "Tokyo",
    country: "Japan",
    lon: 139.65,
    lat: 35.62,
    group: "Silicon wafer manufacturers",
  },
  {
    name: "GlobalWafers",
    city: "Hsinchu",
    country: "Taiwan",
    lon: 120.97,
    lat: 24.8,
    group: "Silicon wafer manufacturers",
  },
  {
    name: "Siltronic",
    city: "Munich",
    country: "Germany",
    lon: 11.58,
    lat: 48.14,
    group: "Silicon wafer manufacturers",
  },
];

export function MiningRefining({
  class: className = "",
  detailed = false,
}) {
  return (
    <Chart
      id="mining-refining"
      class={className}
      detailed={detailed}
      title="Companies across the semiconductor supply chain"
      description="Selected companies involved in the supply of raw materials, chemicals, gases and silicon wafers."
      details={
        <>
          <p>
            Mining and metals refining: These companies supply raw materials for semiconductor manufacturing, 
            such as high-purity quartz, rare earths like cerium, and metals including copper, gallium and germanium.
          </p>

          <p>
            Chemicals and gases: These companies produce high-purity chemicals, gases and materials used in chip fabrication, 
            such as photoresists and specialty gases for lithography, etching, cleaning and deposition.
          </p>

          <p>
            Silicon wafer manufacturers: These companies produce silicon wafers by transforming purified silicon into 
            monocrystalline ingots, which are sliced and polished to create the substrates used to manufacture chips.
          </p>
          <p>
            Key vulnerabilities: The supply of critical raw materials is highly geographically concentrated. 
            In 2025, China accounted for approximately 99% of global primary low-purity gallium production and 91% 
            of primary germanium production, while also imposing export controls on both materials. High-purity quartz 
            deposits are extremely rare, with only 14 known worldwide. Spruce Pine (USA) is one of the most important 
            sources, supplying quartz used to manufacture crucibles for silicon ingot production.
          </p>
        </>
      }
          
      source={
        <>
          <a
            href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/mapping-the-semiconductor-value-chain_5ba52971/4154cdbf-en.pdf"
            target="_blank"
            rel="noreferrer"
          >
            OECD – Mapping the Semiconductor Value Chain (2025)
          </a>
          {" · "}
          <a
            href="https://www.isdp.eu/wp-content/uploads/2026/12/Brief-CRM-Dec-14.pdf"
            target="_blank"
            rel="noreferrer"
          >
            ISDP – China’s Dominance in Critical Mineral Supply Chains (2026), pp. 3–4
          </a>
          {" · "}
          <a
            href="https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf#page=154"
            target="_blank"
            rel="noreferrer"
          >
            USGS – Mineral Commodity Summaries (2026), p. 154
          </a>
        </>
      }
  
      sourceNote={
        <>
          <p>
            <strong>Mining and metals refining:</strong>{" "}
            <a href="https://www.sibelco.com/en" target="_blank" rel="noreferrer">Sibelco</a>
            {" · "}
            <a href="https://www.thequartzcorp.com/" target="_blank" rel="noreferrer">The Quartz Corp</a>
            {" · "}
            <a href="https://www.reht.com/" target="_blank" rel="noreferrer">China Northern Rare Earth</a>
            {" · "}
            <a href="http://www.sino-ge.com/" target="_blank" rel="noreferrer">Yunnan Germanium</a>
            {" · "}
            <a href="https://it.wikipedia.org/wiki/CHINALCO" target="_blank" rel="noreferrer">Chalco</a>
          </p>

          <p>
            <strong>Chemicals and gases:</strong>{" "}
            <a href="https://www.ibm.com/it-it/case-studies/jsr" target="_blank" rel="noreferrer">JSR</a>
            {" · "}
            <a href="https://www.tok.co.jp/eng/" target="_blank" rel="noreferrer">Tokyo Ohka Kogyo (TOK)</a>
            {" · "}
            <a href="https://www.shinetsu.co.jp/en/" target="_blank" rel="noreferrer">Shin-Etsu Chemical</a>
            {" · "}
            <a href="https://www.entegris.com/" target="_blank" rel="noreferrer">Entegris</a>
            {" · "}
            <a href="https://electronics.airliquide.com/" target="_blank" rel="noreferrer">Air Liquide</a>
          </p>

          <p>
            <strong>Silicon wafer manufacturers:</strong>{" "}
            <a href="https://www.shinetsu.co.jp/en/" target="_blank" rel="noreferrer">Shin-Etsu Handotai (SEH)</a>
            {" · "}
            <a href="https://www.sumcosi.com/english/" target="_blank" rel="noreferrer">SUMCO</a>
            {" · "}
            <a href="https://www.sas-globalwafers.com/" target="_blank" rel="noreferrer">GlobalWafers</a>
            {" · "}
            <a href="https://www.siltronic.com/en/" target="_blank" rel="noreferrer">Siltronic</a>
          </p>
        </>
      }

    >
      <WorldMap
        companies={companies}
        groupColors={groupColors}
      />
    </Chart>
  );
}
