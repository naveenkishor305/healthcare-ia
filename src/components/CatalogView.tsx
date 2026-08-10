import type { ReactNode } from "react";

interface CatalogItem {
  id: string;
  name: string;
  description: string;
  meta?: string;
}

interface CatalogViewProps {
  eyebrow: string;
  title: string;
  description: string;
  items: CatalogItem[];
  icon?: ReactNode;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

function CatalogView({
  eyebrow,
  title,
  description,
  items,
  selectedId,
  onSelect,
}: CatalogViewProps) {
  return (
    <div className="catalog-view">
      <div className="catalog-header">
        <div>
          <span className="catalog-eyebrow">
            {eyebrow}
          </span>

          <h2>{title}</h2>

          <p>{description}</p>
        </div>

        <div className="catalog-count">
          {items.length} items
        </div>
      </div>

      <div className="catalog-grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`catalog-card ${
              selectedId === item.id ? "selected" : ""
            }`}
            onClick={() => onSelect?.(item.id)}
          >
            <div className="catalog-card-top">
              <span className="catalog-card-type">
                {item.meta ?? "ITEM"}
              </span>

              <span className="catalog-card-id">
                {item.id}
              </span>
            </div>

            <h3>{item.name}</h3>

            <p>{item.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CatalogView;
