import type { Product } from "../types/Product";
import "./CatalogFilters.css";
import SummerSun from "./SummerSun";

type CatalogCategory = NonNullable<Product["category"]>;

interface CatalogFiltersProps {
  activeCategory: CatalogCategory;
  onCategoryChange: (category: CatalogCategory) => void;
}

const categories: {
  value: CatalogCategory;
  label: string;
}[] = [
  { value: "classic", label: "Velas clásicas" },
  { value: "premium", label: "Línea Premium" },
  { value: "bakery", label: "Línea Bakery" },
  { value: "wax-melts", label: "Wax Melts" },
  { value: "candle-box", label: "Candle Box" },
  { value: "christmas", label: "Colección de verano" }
];

function CatalogFilters({
  activeCategory,
  onCategoryChange
}: CatalogFiltersProps) {
  const isSummerSelected = activeCategory === "christmas";

  return (
    <>
      <div className="harmonia-summer-divider" aria-hidden="true"><span /><SummerSun /><span /></div>

      <div
        className={[
          "harmonia-line-filters",
          isSummerSelected
            ? "harmonia-line-filters--summer-selected"
            : ""
        ]
          .filter(Boolean)
          .join(" ")}
        role="group"
        aria-label="Filtrar catálogo por línea"
      >
        {categories.map(({ value, label }) => {
          const isSummer = value === "christmas";
          const isActive = activeCategory === value;

          return (
            <button
              key={value}
              type="button"
              className={[
                "harmonia-line-filter",
                isSummer ? "harmonia-line-filter--summer" : "",
                isActive ? "is-active" : ""
              ]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={isActive}
              onClick={() => onCategoryChange(value)}
            >
              <span className="harmonia-line-filter__label">
                {label}
              </span>

              {isSummer && <>
                <SummerSun className="harmonia-line-filter__sun" />
                <span className="harmonia-line-filter__waves" aria-hidden="true">
                  <svg viewBox="0 0 240 40" preserveAspectRatio="none">
                    <path d="M0 11 Q30 -3 60 12 T120 13 T180 10 T240 10 V40 H0Z" fill="#bcebf0" />
                    <path d="M0 21 Q30 8 60 23 T120 24 T180 17 T240 22 V40 H0Z" fill="#80d3e1" />
                    <path d="M0 21 Q30 8 60 23 T120 24 T180 17 T240 22" stroke="#fff" strokeOpacity=".75" fill="none" />
                  </svg>
                </span>
              </>}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default CatalogFilters; 