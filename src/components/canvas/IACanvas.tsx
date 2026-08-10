import { useEffect, useMemo, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeMouseHandler,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { hospitalOSModel } from "../../data/productModel";
import type { IANode } from "../../types/ia";
import IACustomNode from "../nodes/IACustomNode";
import NodeInspector from "../panels/NodeInspector";
import { layoutIANodes } from "../../utils/layoutIA";

const nodeTypes = {
  iaNode: IACustomNode,
};

function IACanvas() {
  const [selectedNode, setSelectedNode] = useState<IANode | null>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [expandedNodeIds, setExpandedNodeIds] = useState<Set<string>>(
    () => new Set(["hospital-os"]),
  );

  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  const visibleNodeIds = useMemo(() => {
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

    visible.add("hospital-os");
    addChildren("hospital-os");

    return visible;
  }, [expandedNodeIds]);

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
    const expandableNodeIds = hospitalOSModel.architecture.nodes
      .filter((node) =>
        hospitalOSModel.architecture.nodes.some(
          (child) => child.parentId === node.id,
        ),
      )
      .map((node) => node.id);

    setExpandedNodeIds(new Set(expandableNodeIds));
  };

  const handleCollapseAll = () => {
    setExpandedNodeIds(new Set());
  };

  const handleFitView = () => {
    reactFlowInstance?.fitView({
      padding: 0.18,
      minZoom: 0.35,
      maxZoom: 1.2,
      duration: 400,
    });
  };

  const handleSearchSelect = (node: IANode) => {
    const ancestors = new Set<string>();

    let currentParentId = node.parentId;

    while (currentParentId) {
      ancestors.add(currentParentId);

      const parent = hospitalOSModel.architecture.nodes.find(
        (item) => item.id === currentParentId,
      );

      currentParentId = parent?.parentId;
    }

    setExpandedNodeIds((current) => {
      const next = new Set(current);

      ancestors.forEach((ancestorId) => {
        next.add(ancestorId);
      });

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
    }, 150);
  };

  const edges = useMemo<Edge[]>(
    () =>
      hospitalOSModel.architecture.edges
        .filter(
          (edge) =>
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

  const nodes = useMemo<Node[]>(() => {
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
        };
      });

    return layoutIANodes(rawNodes, edges);
  }, [visibleNodeIds, expandedNodeIds, edges]);

  useEffect(() => {
    if (!reactFlowInstance) {
      return;
    }

    const timer = window.setTimeout(() => {
      reactFlowInstance.fitView({
        padding: 0.18,
        minZoom: 0.35,
        maxZoom: 1.2,
        duration: 400,
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [nodes, reactFlowInstance]);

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
            <span className="ia-toolbar-eyebrow">
              VIEW
            </span>

            <span className="ia-toolbar-label">
              Information Architecture
            </span>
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
          </div>
        </div>

        <div className="ia-canvas">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{
              padding: 0.18,
              minZoom: 0.35,
              maxZoom: 1.2,
            }}
            minZoom={0.2}
            maxZoom={2}
            attributionPosition="bottom-left"
            onInit={setReactFlowInstance}
            onNodeClick={handleNodeClick}
            onPaneClick={handlePaneClick}
          >
            <Background gap={24} size={1} />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </div>

      <NodeInspector
        node={selectedNode}
        allNodes={hospitalOSModel.architecture.nodes}
        onSelectNode={setSelectedNode}
        onClose={() => setSelectedNode(null)}
      />
    </div>
  );
}

export default IACanvas;

