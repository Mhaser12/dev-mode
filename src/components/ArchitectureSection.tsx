import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { ARCHITECTURE_DIAGRAMS } from '../data/devmodeV2Data';

interface ArchitectureSectionProps {
  onInteract?: () => void;
}

export function ArchitectureSection({ onInteract }: ArchitectureSectionProps) {
  const [diagramId, setDiagramId] = useState(ARCHITECTURE_DIAGRAMS[0].id);
  const diagram =
    ARCHITECTURE_DIAGRAMS.find((d) => d.id === diagramId) ?? ARCHITECTURE_DIAGRAMS[0];

  const [selectedNodeId, setSelectedNodeId] = useState(diagram.nodes[1]?.id ?? diagram.nodes[0].id);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; baseX: number; baseY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const selectedNode =
    diagram.nodes.find((n) => n.id === selectedNodeId) ?? diagram.nodes[0];

  const switchDiagram = (id: string) => {
    const next = ARCHITECTURE_DIAGRAMS.find((d) => d.id === id);
    if (!next) return;
    setDiagramId(id);
    setSelectedNodeId(next.nodes[0].id);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    onInteract?.();
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: pan.x,
      baseY: pan.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.baseX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.baseY + (e.clientY - dragRef.current.startY),
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section
      id="architecture"
      className="tech-grid-bg border-b border-[#262626] bg-[#090909] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
              05A. System Blueprints
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
            >
              UNDER THE HOOD.
            </motion.h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9D9B95]">
            Educational reference architectures illustrating how modern web systems connect. Click
            any node to inspect its role, implementation pattern, and tech layer.
          </p>
        </div>

        {/* Diagram Switcher */}
        <div
          role="tablist"
          aria-label="Architecture blueprints"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ARCHITECTURE_DIAGRAMS.map((d) => {
            const active = d.id === diagram.id;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchDiagram(d.id)}
                className={`min-h-[42px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                    : 'border-[#262626] bg-[#111111] text-[#C8C6BE] hover:border-[#F5F3EE]'
                }`}
              >
                {d.code} · {d.title}
              </button>
            );
          })}
        </div>

        {/* Canvas + Node Inspector */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="chaos-frame flex flex-col border border-[#262626] bg-[#0D0D0D] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#121212] px-4 py-3">
              <p className="font-mono text-[11px] text-[#C8C6BE]">{diagram.summary}</p>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Zoom out architecture diagram"
                  onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                  className="flex h-8 w-8 items-center justify-center border border-[#262626] text-[#F5F3EE] hover:border-[#C6FF00]"
                >
                  <ZoomOut size={14} aria-hidden="true" />
                </button>
                <span className="w-12 text-center font-mono text-[10px] tabular-nums text-[#929292]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in architecture diagram"
                  onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                  className="flex h-8 w-8 items-center justify-center border border-[#262626] text-[#F5F3EE] hover:border-[#C6FF00]"
                >
                  <ZoomIn size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Reset diagram view"
                  onClick={resetView}
                  className="flex h-8 w-8 items-center justify-center border border-[#262626] text-[#929292] hover:border-[#C6FF00] hover:text-[#F5F3EE]"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Pan/Zoom Interactive Diagram Surface (scrolls cleanly on narrow screens) */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              className="relative min-h-[290px] cursor-grab overflow-auto active:cursor-grabbing"
            >
              <div
                className="relative h-[290px] min-w-[1060px] origin-left transition-transform duration-150"
                style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
              >
                {/* Animated SVG Connectors */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 1120 290"
                  preserveAspectRatio="none"
                >
                  {diagram.nodes.slice(0, -1).map((node, idx) => {
                    const next = diagram.nodes[idx + 1];
                    const x1 = node.x + 145;
                    const x2 = next.x;
                    const y = 148;
                    return (
                      <line
                        key={`${node.id}-${next.id}`}
                        x1={x1}
                        y1={y}
                        x2={x2}
                        y2={y}
                        stroke={idx % 2 === 0 ? '#C6FF00' : '#FF4D00'}
                        strokeWidth="2"
                        className="arch-flow-line"
                      />
                    );
                  })}
                </svg>

                {/* Interactive Nodes */}
                {diagram.nodes.map((node, idx) => {
                  const active = node.id === selectedNode.id;
                  const borderColor = active
                    ? 'border-[#C6FF00] bg-[#C6FF00] text-[#090909]'
                    : node.accent === 'orange'
                      ? 'border-[#FF4D00]/70 bg-[#141414] text-[#F5F3EE] hover:border-[#C6FF00]'
                      : 'border-[#2E2E2E] bg-[#141414] text-[#F5F3EE] hover:border-[#C6FF00]';
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        onInteract?.();
                      }}
                      aria-pressed={active}
                      style={{ left: `${node.x}px`, top: `${node.y - 16}px` }}
                      className={`absolute flex h-[92px] w-[145px] flex-col justify-between border p-3 text-left transition-colors ${borderColor}`}
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.1em] tabular-nums ${
                          active ? 'text-[#090909]/70' : 'text-[#929292]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-bold leading-tight uppercase">
                          {node.label}
                        </p>
                        <p
                          className={`mt-0.5 text-[10px] ${
                            active ? 'text-[#090909]/80' : 'text-[#9D9B95]'
                          }`}
                        >
                          {node.sublabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="border-t border-[#1E1E1E] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#787670]">
              Drag surface to pan · Scroll horizontally on mobile · Click any node to inspect
            </p>
          </div>

          {/* Node Inspector Panel */}
          <aside
            aria-label="Architecture component inspector"
            className="chaos-frame flex flex-col justify-between border border-[#262626] bg-[#111111] p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#262626] pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
                <span>Selected Component</span>
                <span className="text-[#FF4D00]">{diagram.code}</span>
              </div>

              <h3 className="mt-4 font-display text-4xl font-black uppercase leading-none text-[#F5F3EE]">
                {selectedNode.label}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#E5E3DC]">
                {selectedNode.purpose}
              </p>

              <h4 className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
                How It Works
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C8C6BE]">
                {selectedNode.howItWorks}
              </p>

              <h4 className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
                Example Implementation
              </h4>
              <pre className="mt-2 overflow-x-auto border border-[#262626] bg-[#090909] p-3 font-mono text-[11px] leading-relaxed text-[#C6FF00]">
                <code>{selectedNode.exampleSnippet}</code>
              </pre>
            </div>

            <div className="mt-6 border-t border-[#262626] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292]">
                {selectedNode.technologies.join('  /  ')}
              </p>
              {selectedNode.relatedProject && (
                <p className="mt-2 font-mono text-[11px] text-[#FF4D00]">
                  Related: {selectedNode.relatedProject}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
