import { useMemo, useState } from "react";
import { hospitalOSModel } from "../../data/productModel";
import { getModulesForJourney, getRole } from "../../data/queries";
import type { UserJourney } from "../../types/journey";

interface JourneyDiscoveryPanelProps {
  selectedJourneyId?: string;
  onSelectJourney: (id: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface RoleGroup {
  roleId: string;
  roleName: string;
  journeys: UserJourney[];
}

function buildGroups(journeys: UserJourney[]): RoleGroup[] {
  const byRole = new Map<string, UserJourney[]>();

  journeys.forEach((journey) => {
    const list = byRole.get(journey.roleId) ?? [];
    list.push(journey);
    byRole.set(journey.roleId, list);
  });

  return Array.from(byRole.entries())
    .map(([roleId, roleJourneys]) => ({
      roleId,
      roleName: getRole(roleId)?.name ?? roleId,
      journeys: roleJourneys.sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    }))
    .sort((a, b) => a.roleName.localeCompare(b.roleName));
}

function JourneyDiscoveryPanel({
  selectedJourneyId,
  onSelectJourney,
  isCollapsed = false,
  onToggleCollapse,
}: JourneyDiscoveryPanelProps) {
  const [query, setQuery] = useState("");

  const allGroups = useMemo(
    () => buildGroups(hospitalOSModel.journeys),
    [],
  );

  const [collapsedRoles, setCollapsedRoles] = useState<Set<string>>(
    () => new Set(),
  );

  const normalizedQuery = query.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!normalizedQuery) {
      return allGroups;
    }

    return allGroups
      .map((group) => ({
        ...group,
        journeys: group.journeys.filter(
          (journey) =>
            journey.name.toLowerCase().includes(normalizedQuery) ||
            journey.description
              .toLowerCase()
              .includes(normalizedQuery) ||
            journey.id.toLowerCase().includes(normalizedQuery),
        ),
      }))
      .filter((group) => group.journeys.length > 0);
  }, [allGroups, normalizedQuery]);

  const toggleRole = (roleId: string) => {
    setCollapsedRoles((current) => {
      const next = new Set(current);
      if (next.has(roleId)) {
        next.delete(roleId);
      } else {
        next.add(roleId);
      }
      return next;
    });
  };

  if (isCollapsed) {
    return (
      <div className="panel-collapsed-toggle">
        <button
          className="panel-expand-btn"
          onClick={onToggleCollapse}
          title="Expand journey list"
        >
          →
        </button>
      </div>
    );
  }

  return (
    <div className="journey-discovery">
      <div className="journey-discovery-top">
        <div className="journey-discovery-title">
          <span className="journey-discovery-eyebrow">
            JOURNEYS
          </span>
          <span className="journey-discovery-count">
            {hospitalOSModel.journeys.length}
          </span>
        </div>

        {onToggleCollapse && (
          <button
            className="inspector-collapse-btn"
            onClick={onToggleCollapse}
            title="Collapse"
          >
            ←
          </button>
        )}
      </div>

      <div className="journey-discovery-search">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search journeys..."
          aria-label="Search journeys"
        />
      </div>

      <div className="journey-discovery-list">
        {groups.length === 0 && (
          <div className="journey-discovery-empty">
            No journeys match "{query}"
          </div>
        )}

        {groups.map((group) => {
          const isRoleCollapsed = collapsedRoles.has(group.roleId);

          return (
            <div
              key={group.roleId}
              className="journey-discovery-group"
            >
              <button
                type="button"
                className="journey-discovery-group-header"
                onClick={() => toggleRole(group.roleId)}
              >
                <span className="journey-discovery-group-toggle">
                  {isRoleCollapsed ? "+" : "−"}
                </span>

                <span className="journey-discovery-group-name">
                  {group.roleName}
                </span>

                <span className="journey-discovery-group-count">
                  {group.journeys.length}
                </span>
              </button>

              {!isRoleCollapsed && (
                <div className="journey-discovery-group-items">
                  {group.journeys.map((journey) => {
                    const modules = getModulesForJourney(journey.id);
                    const isActive =
                      journey.id === selectedJourneyId;

                    return (
                      <button
                        key={journey.id}
                        type="button"
                        className={`journey-discovery-item ${
                          isActive ? "active" : ""
                        }`}
                        onClick={() => onSelectJourney(journey.id)}
                      >
                        <span className="journey-discovery-item-name">
                          {journey.name}
                        </span>

                        <span className="journey-discovery-item-desc">
                          {journey.description}
                        </span>

                        <span className="journey-discovery-item-meta">
                          <span className="journey-discovery-meta-tag">
                            {journey.steps.length} steps
                          </span>

                          {modules.slice(0, 2).map((module) => (
                            <span
                              key={module.id}
                              className="journey-discovery-meta-tag"
                            >
                              {module.name}
                            </span>
                          ))}

                          {modules.length > 2 && (
                            <span className="journey-discovery-meta-tag">
                              +{modules.length - 2}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default JourneyDiscoveryPanel;
