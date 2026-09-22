import { useMemo, useState, type ReactNode } from "react";

interface CatalogItem {
  id: string;
  name: string;
  description: string;
  meta?: string;
  groupLabel?: string;
  groupDescription?: string;
  presentation?: "screen" | "modal";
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

interface CatalogGroup {
  key: string;
  label: string;
  description?: string;
  items: CatalogItem[];
}

function buildGroups(items: CatalogItem[]): CatalogGroup[] {
  const byGroup = new Map<string, CatalogGroup>();

  items.forEach((item) => {
    const key = item.groupLabel ?? "__ungrouped__";
    const existing = byGroup.get(key);

    if (existing) {
      existing.items.push(item);
    } else {
      byGroup.set(key, {
        key,
        label: item.groupLabel ?? "",
        description: item.groupDescription,
        items: [item],
      });
    }
  });

  return Array.from(byGroup.values());
}

function CatalogCard({
  item,
  selectedId,
  onSelect,
}: {
  item: CatalogItem;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}) {
  return (
    <button
      type="button"
      className={`catalog-card ${selectedId === item.id ? "selected" : ""}`}
      onClick={() => onSelect?.(item.id)}
    >
      <div className="catalog-card-top">
        <span className="catalog-card-top-left">
          <span className="catalog-card-type">
            {item.meta ?? "ITEM"}
          </span>

          {item.presentation === "modal" && (
            <span className="presentation-badge modal">
              Popup
            </span>
          )}
        </span>

        <span className="catalog-card-id">
          {item.id}
        </span>
      </div>

      <h3>{item.name}</h3>

      <p>{item.description}</p>
    </button>
  );
}

function CatalogView({
  eyebrow,
  title,
  description,
  items,
  selectedId,
  onSelect,
}: CatalogViewProps) {
  const [query, setQuery] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    () => new Set(),
  );

  const hasGroups = useMemo(
    () => items.some((item) => item.groupLabel),
    [items],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (!normalizedQuery) return items;

    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.id.toLowerCase().includes(normalizedQuery) ||
        item.groupLabel?.toLowerCase().includes(normalizedQuery),
    );
  }, [items, normalizedQuery]);

  const groups = useMemo(
    () => buildGroups(filteredItems),
    [filteredItems],
  );

  const toggleGroup = (key: string) => {
    setCollapsedGroups((current) => {
      const next = new Set(current);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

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
          {filteredItems.length} items
        </div>
      </div>

      {items.length > 8 && (
        <div className="catalog-search">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            aria-label={`Search ${title.toLowerCase()}`}
          />
        </div>
      )}

      {filteredItems.length === 0 && (
        <div className="catalog-empty">
          No items match "{query}"
        </div>
      )}

      {!hasGroups && (
        <div className="catalog-grid">
          {filteredItems.map((item) => (
            <CatalogCard
              key={item.id}
              item={item}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}

      {hasGroups && (
        <div className="catalog-groups">
          {groups.map((group) => {
            const isCollapsed = collapsedGroups.has(group.key);

            return (
              <div key={group.key} className="catalog-group">
                <button
                  type="button"
                  className="catalog-group-header"
                  onClick={() => toggleGroup(group.key)}
                >
                  <span className="catalog-group-toggle">
                    {isCollapsed ? "+" : "−"}
                  </span>

                  <span className="catalog-group-heading">
                    <span className="catalog-group-name">
                      {group.label}
                    </span>

                    {group.description && (
                      <span className="catalog-group-description">
                        {group.description}
                      </span>
                    )}
                  </span>

                  <span className="catalog-group-count">
                    {group.items.length}
                  </span>
                </button>

                {!isCollapsed && (
                  <div className="catalog-grid catalog-group-grid">
                    {group.items.map((item) => (
                      <CatalogCard
                        key={item.id}
                        item={item}
                        selectedId={selectedId}
                        onSelect={onSelect}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CatalogView;
