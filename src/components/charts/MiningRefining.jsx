import { Chart } from "@/components/Chart";
import { WorldMap } from "./WorldMap";

const colors = {
  Belgium: "#7c3aed",
  China: "#dc2626",
  Germany: "#ca8a04",
  Japan: "#2563eb",
  Norway: "#0d9488",
  "United States": "#16a34a",
};

const companies = [
  { name: "Sibelco", city: "Antwerp", country: "Belgium", lon: 4.4, lat: 51.22 },
  { name: "The Quartz Corp", city: "Drag", country: "Norway", lon: 16.03, lat: 68.05 },
  { name: "China Northern Rare Earth", city: "Baotou", country: "China", lon: 109.84, lat: 40.66 },
  { name: "Wacker", city: "Munich", country: "Germany", lon: 11.58, lat: 48.14 },
  { name: "Hemlock", city: "Hemlock, Michigan", country: "United States", lon: -84.23, lat: 43.41 },
  { name: "Tokuyama", city: "Shunan", country: "Japan", lon: 131.81, lat: 34.05 },
  { name: "Chalco", city: "Beijing", country: "China", lon: 116.4, lat: 39.9 },
  { name: "JX Advanced Metals", city: "Tokyo", country: "Japan", lon: 139.77, lat: 35.68 },
];

export function MiningRefining({ class: className = "", detailed = false }) {
  return (
    <Chart
      draft
      id="mining-refining"
      title="Prova: compagnie minerarie"
      detailed={detailed}
      class={className}
      caption="Dots mark company headquarters."
      source={
        <>
          Headquarters: company websites. Base map:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:HD_15000_x_6500_Equirectangular_Blank_Political_Map_with_Oceans_Marked_in_Blue.png">Wikimedia Commons (CC0)</a>.
        </>
      }
      sourceNote="Companies are a selection of key players in materials for chipmaking, not a complete or ranked list."
    >
      <WorldMap companies={companies} colors={colors} />
    </Chart>
  );
}