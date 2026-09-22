import { useEffect, useMemo, useState, useCallback } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeChange,
  type NodeMouseHandler,
  type ReactFlowInstance,
  useNodesState,
  applyNodeChanges,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { hospitalOSModel } from "../../data/productModel";
import type { IANode } from "../../types/ia";
import type { ProductSelection } from "../../types/selection";
import IACustomNode from "../nodes/IACustomNode";
import NodeInspector from "../panels/NodeInspector";
import { layoutIANodes } from "../../utils/layoutIA";

const nodeTypes = {
  iaNode: IACustomNode,
};

interface IACanvasProps {
  onSelectProduct?: (selection: ProductSelection) => void;
  isPanelCollapsed?: boolean;
  onTogglePanelCollapse?: () => void;
}

interface StoredNodePosition {
  x: number;
  y: number;
}

// Every module hangs directly off this root; walking up parentId chains
// until we hit a child of it tells us which module a node belongs to.
const ROOT_ID = "hospital-os";

// A module's full subtree must always fit on screen via fitView. Modules
// with 20+ screens produce a tall diagram (even after wrapping into a
// grid), so the zoom-out floor has to be low enough that fitView's own
// bounds calculation is never clamped — a higher floor here previously cut
// the top of the diagram off behind the toolbar.
const CANVAS_FIT_VIEW_OPTIONS = {
  padding: 0.18,
  minZoom: 0.08,
  maxZoom: 1.2,
} as const;

function getDescendantIds(nodeId: string): string[] {
  const children = hospitalOSModel.architecture.nodes.filter(
    (node) => node.parentId === nodeId,
  );

  return children.flatMap((child) => [
    child.id,
    ...getDescendantIds(child.id),
  ]);
}

function getModuleAncestorId(node: IANode): string | null {
  let current: IANode | undefined = node;

  while (current) {
    if (current.parentId === ROOT_ID) {
      return current.id;
    }

    if (!current.parentId) {
      return null;
    }

    current = hospitalOSModel.architecture.nodes.find(
      (item) => item.id === current!.parentId,
    );
  }

  return null;
}

function IACanvas({
  onSelectProduct,
  isPanelCollapsed = false,
  onTogglePanelCollapse,
}: IACanvasProps) {
  const [selectedNode, setSelectedNode] = useState<IANode | null>(null);

  const [searchQuery, setSearchQuery] = useState("");

  // null = module-picker overview; otherwise the id of the module whose
  // subtree is focused in the canvas. Keeping the canvas scoped to a single
  // module's subtree (rather than the whole ~600-node architecture at once)
  // is what makes the diagram navigable at this scale.
  const [focusedModuleId, setFocusedModuleId] = useState<string | null>(null);

  const [expandedNodeIds, setExpandedNodeIds] = useState<Set<string>>(
    () => new Set(),
  );

  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  const storedPositions = useMemo<Record<string, StoredNodePosition>>(
    () => {
      const stored = localStorage.getItem("ia-node-positions");
      return stored ? JSON.parse(stored) : {};
    },
    [],
  );

  const moduleOverviewItems = useMemo(() => {
    return hospitalOSModel.modules.map((module) => {
      const moduleScreens = hospitalOSModel.screens.filter(
        (screen) => screen.moduleId === module.id,
      );

      const roleCount = new Set(
        moduleScreens.flatMap((screen) => screen.roleIds ?? []),
      ).size;

      return {
        id: module.id,
        name: module.name,
        description: module.description,
        screenCount: moduleScreens.length,
        roleCount,
      };
    });
  }, []);

  const filteredModuleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return moduleOverviewItems;
    }

    return moduleOverviewItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [moduleOverviewItems, searchQuery]);

  const focusedModule = focusedModuleId
    ? hospitalOSModel.modules.find((module) => module.id === focusedModuleId)
    : null;

  const focusModule = useCallback((moduleId: string) => {
    setFocusedModuleId(moduleId);
    // Module subtrees are small enough now (dozens of nodes, not hundreds)
    // that fully expanding by default reads better than starting collapsed.
    setExpandedNodeIds(new Set([moduleId, ...getDescendantIds(moduleId)]));
    setSelectedNode(null);
  }, []);

  const handleBackToOverview = () => {
    setFocusedModuleId(null);
    setSelectedNode(null);
  };

  const visibleNodeIds = useMemo(() => {
    if (!focusedModuleId) {
      return new Set<string>();
    }

    const visible = new Set<string>();

    const addChildren = (parentId: string) => {
      if (!expandedNodeIds.has(parentId)) {
        return;
      }

      hospitalOSModel.architecture.nodes
        .filter((node) => node.parentId === parentId)
        .forEach((child) => {
          visible.add(child.id);
          addChildren(child.id);
        });
    };

    visible.add(focusedModuleId);
    addChildren(focusedModuleId);

    return visible;
  }, [focusedModuleId, expandedNodeIds]);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return hospitalOSModel.architecture.nodes
      .filter((node) => {
        return (
          node.label.toLowerCase().includes(query) ||
          node.id.toLowerCase().includes(query) ||
          node.type.toLowerCase().includes(query) ||
          node.description?.toLowerCase().includes(query)
        );
      })
      .slice(0, 8);
  }, [searchQuery]);

  const toggleNode = (nodeId: string) => {
    setExpandedNodeIds((current) => {
      const next = new Set(current);

      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }

      return next;
    });
  };

  const handleExpandAll = () => {
    if (!focusedModuleId) {
      return;
    }

    setExpandedNodeIds(
      new Set([focusedModuleId, ...getDescendantIds(focusedModuleId)]),
    );
  };

  const handleCollapseAll = () => {
    if (!focusedModuleId) {
      return;
    }

    setExpandedNodeIds(new Set());
  };

  const handleFitView = () => {
    reactFlowInstance?.fitView({
      ...CANVAS_FIT_VIEW_OPTIONS,
      duration: 400,
    });
  };

  const handleResetLayout = () => {
    localStorage.removeItem("ia-node-positions");
    window.location.reload();
  };

  const handleSearchSelect = (node: IANode) => {
    if (node.type === "system") {
      setFocusedModuleId(null);
      setSelectedNode(node);
      setSearchQuery("");
      return;
    }

    const moduleId = getModuleAncestorId(node) ?? node.id;

    const ancestors = new Set<string>();
    let currentParentId = node.parentId;

    while (currentParentId) {
      ancestors.add(currentParentId);

      const parent = hospitalOSModel.architecture.nodes.find(
        (item) => item.id === currentParentId,
      );

      currentParentId = parent?.parentId;
    }

    setFocusedModuleId(moduleId);
    setExpandedNodeIds((current) => {
      const next = new Set(current);

      next.add(moduleId);
      ancestors.forEach((ancestorId) => next.add(ancestorId));

      return next;
    });

    setSelectedNode(node);
    setSearchQuery("");

    window.setTimeout(() => {
      reactFlowInstance?.fitView({
        nodes: [{ id: node.id }],
        padding: 0.6,
        minZoom: 0.7,
        maxZoom: 1.5,
        duration: 500,
      });
    }, 200);
  };

  const edges = useMemo<Edge[]>(
    () =>
      hospitalOSModel.architecture.edges
        .filter(
          (edge) =>
            // Only render the hierarchy backbone here. "navigates" / "related"
            // edges connect distant branches of the tree and, in a strict
            // top-down layout, can only be drawn as long lines that cut
            // across unrelated nodes. That relationship is already surfaced
            // contextually per-screen via the inspector's Navigation section,
            // so it doesn't need a permanent edge on the tree diagram too.
            edge.type === "contains" &&
            visibleNodeIds.has(edge.source) &&
            visibleNodeIds.has(edge.target),
        )
        .map((edge) => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          type: "smoothstep",
        })),
    [visibleNodeIds],
  );

  const initialNodes = useMemo<Node[]>(() => {
    const rawNodes: Node[] = hospitalOSModel.architecture.nodes
      .filter((node) => visibleNodeIds.has(node.id))
      .map((node) => {
        const hasChildren = hospitalOSModel.architecture.nodes.some(
          (child) => child.parentId === node.id,
        );

        return {
          id: node.id,
          position: {
            x: 0,
            y: 0,
          },
          data: {
            label: node.label,
            description: node.description,
            iaNode: node,
            hasChildren,
            isExpanded: expandedNodeIds.has(node.id),
            onToggle: toggleNode,
          },
          type: "iaNode",
          draggable: true,
        };
      });

    const layoutedNodes = layoutIANodes(rawNodes, edges);

    return layoutedNodes.map((node) => {
      const savedPos = storedPositions[node.id];
      return savedPos
        ? { ...node, position: savedPos }
        : node;
    });
  }, [visibleNodeIds, expandedNodeIds, edges, storedPositions]);

  const [nodes, setNodes] = useNodesState(initialNodes);

  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  const handleNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));

    const updated: Record<string, StoredNodePosition> = {};
    changes.forEach((change) => {
      if (change.type === "position" && change.position) {
        updated[change.id] = change.position;
      }
    });

    if (Object.keys(updated).length > 0) {
      const current = JSON.parse(
        localStorage.getItem("ia-node-positions") || "{}",
      );
      const merged = { ...current, ...updated };
      localStorage.setItem("ia-node-positions", JSON.stringify(merged));
    }
  }, [setNodes]);

  useEffect(() => {
    if (!reactFlowInstance || !focusedModuleId) {
      return;
    }

    const timer = window.setTimeout(() => {
      reactFlowInstance.fitView({
        ...CANVAS_FIT_VIEW_OPTIONS,
        duration: 400,
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [nodes, reactFlowInstance, focusedModuleId]);

  const handleNodeClick: NodeMouseHandler = (_event, node) => {
    const selected = hospitalOSModel.architecture.nodes.find(
      (item) => item.id === node.id,
    );

    setSelectedNode(selected ?? null);
  };

  const handlePaneClick = () => {
    setSelectedNode(null);
  };

  return (
    <div className="ia-workspace">
      <div className="ia-canvas-column">
        <div className="ia-toolbar">
          <div className="ia-toolbar-title">
            {focusedModule ? (
              <>
                <button
                  type="button"
                  className="ia-breadcrumb-back"
                  onClick={handleBackToOverview}
                >
                  ← All Modules
                </button>

                <span className="ia-toolbar-divider">/</span>

                <span className="ia-toolbar-label">
                  {focusedModule.name}
                </span>
              </>
            ) : (
              <>
                <span className="ia-toolbar-eyebrow">
                  VIEW
                </span>

                <span className="ia-toolbar-label">
                  Information Architecture
                </span>
              </>
            )}
          </div>

          <div className="ia-toolbar-actions">
            <div className="ia-search">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search architecture..."
                aria-label="Search architecture"
              />

              {searchResults.length > 0 && (
                <div className="ia-search-results">
                  {searchResults.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      className="ia-search-result"
                      onClick={() => handleSearchSelect(node)}
                    >
                      <span className="ia-search-result-type">
                        {node.type}
                      </span>

                      <span className="ia-search-result-label">
                        {node.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {searchQuery.trim() &&
                searchResults.length === 0 && (
                  <div className="ia-search-empty">
                    No matching nodes
                  </div>
                )}
            </div>

            {focusedModuleId && (
              <>
                <button
                  type="button"
                  className="ia-toolbar-button"
                  onClick={handleExpandAll}
                >
                  Expand All
                </button>

                <button
                  type="button"
                  className="ia-toolbar-button"
                  onClick={handleCollapseAll}
                >
                  Collapse All
                </button>

                <button
                  type="button"
                  className="ia-toolbar-button"
                  onClick={handleFitView}
                >
                  Fit View
                </button>

                <button
                  type="button"
                  className="ia-toolbar-button"
                  onClick={handleResetLayout}
                  title="Clear manual positions and restore hierarchical layout"
                >
                  Reset Layout
                </button>
              </>
            )}
          </div>
        </div>

        <div className="ia-canvas">
          {focusedModuleId ? (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={CANVAS_FIT_VIEW_OPTIONS}
              minZoom={0.05}
              maxZoom={2}
              attributionPosition="bottom-left"
              onInit={setReactFlowInstance}
              onNodeClick={handleNodeClick}
              onPaneClick={handlePaneClick}
              onNodesChange={handleNodesChange}
            >
              <Background gap={24} size={1} />
              <Controls />
              <MiniMap />
            </ReactFlow>
          ) : (
            <div className="ia-module-overview">
              <div className="ia-module-overview-intro">
                <h2>Browse by module</h2>
                <p>
                  Select a module to explore its screens, workspaces,
                  and navigation structure in a focused diagram.
                </p>
              </div>

              <div className="ia-module-grid">
                {filteredModuleItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="ia-module-card"
                    onClick={() => focusModule(item.id)}
                  >
                    <span className="ia-module-card-name">
                      {item.name}
                    </span>

                    <p className="ia-module-card-description">
                      {item.description}
                    </p>

                    <div className="ia-module-card-meta">
                      <span>{item.screenCount} screens</span>
                      <span>{item.roleCount} roles</span>
                    </div>
                  </button>
                ))}

                {filteredModuleItems.length === 0 && (
                  <div className="ia-module-grid-empty">
                    No modules match "{searchQuery}".
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {!isPanelCollapsed && (
        <NodeInspector
          node={selectedNode}
          allNodes={hospitalOSModel.architecture.nodes}
          onSelectNode={setSelectedNode}
      onSelectProduct={onSelectProduct}
          onClose={() => setSelectedNode(null)}
          onToggleCollapse={onTogglePanelCollapse}
        />
      )}

      {isPanelCollapsed && (
        <div className="panel-collapsed-toggle">
          <button
            className="panel-expand-btn"
            onClick={onTogglePanelCollapse}
            title="Expand panel"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

export default IACanvas;
