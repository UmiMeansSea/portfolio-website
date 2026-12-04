import { useRef, useState } from 'react';
import { BookOpen, Copy, ExternalLink, FileCode2, Leaf, SlidersHorizontal } from 'lucide-react';
import { FolderItemEntry, FolderMovedItemsSection } from './OSApps';
import { soundFx } from '../utils/soundFx';

const PRUNING_STAGES = [
  { step: 0, label: '0% (FP32 Baseline)', sparsity: 0, accFP32: 76.15, accQAT: 76.15, sizeFP32: 2085.93, sizeQAT: 2085.93, co2: 3.12 },
  { step: 1, label: '20% Pruned', sparsity: 20, accFP32: 75.88, accQAT: 75.95, sizeFP32: 2085.93, sizeQAT: 1320.4, co2: 5.05 },
  { step: 2, label: '40% Pruned', sparsity: 40, accFP32: 75.42, accQAT: 75.72, sizeFP32: 2085.93, sizeQAT: 980.2, co2: 7.18 },
  { step: 3, label: '55% Pruned', sparsity: 55, accFP32: 75.05, accQAT: 75.60, sizeFP32: 2085.93, sizeQAT: 740.8, co2: 9.10 },
  { step: 4, label: '65% Pruned', sparsity: 65, accFP32: 74.82, accQAT: 75.52, sizeFP32: 2085.93, sizeQAT: 615.4, co2: 10.65 },
  { step: 5, label: '70% Final Pipeline', sparsity: 70, accFP32: 74.66, accQAT: 75.48, sizeFP32: 2085.93, sizeQAT: 559.53, co2: 12.0064 },
];

const RESEARCH_SECTIONS = [
  {
    id: 'goal',
    title: '1. Goal',
    body: 'The purpose of Frugal AI (IA Frugale / Sobriété Numérique) is to challenge the "bigger is better" paradigm in Deep Learning by designing neural networks that are environmentally sustainable, energy-audited, and deployable on everyday edge hardware without cloud dependency. This research strives to prove that aggressive compression can preserve predictive integrity while slashing binary footprint (3.73x smaller) and capping operational emissions (12.0064 g CO2e).',
  },
  {
    id: 'summary',
    title: '2. Executive Summary',
    body: 'Explores Sobriété Numérique (Digital Sobriety) on CIFAR-10 using SimpleCNN. By combining 70% iterative L1 magnitude pruning with mixed-precision Quantization-Aware Training (QAT), the pipeline achieves a 3.73x binary size reduction (2085.93 KB to 559.53 KB) with only a -0.67% net accuracy delta (76.15% to 75.48%) and 12.0064 g CO2e operational emissions.',
  },
  {
    id: 'pruning',
    title: '3. Iterative L1 Pruning & Healing',
    body: 'Weights closest to zero were masked in five scheduled steps (20% -> 40% -> 55% -> 65% -> 70%). After each step, active weights healed for 4-5 epochs using SGD with Nesterov momentum and Cosine Annealing. At 70% sparsity, accuracy stayed at 74.66% (-1.49% from baseline).',
  },
  {
    id: 'qat',
    title: '4. Mixed-Precision QAT (Sensitivity Trap)',
    body: 'Standard Post-Training Quantization caused quantization shock on the 70% sparse model. Custom Eager-Mode QAT inserted fake-quantization observers while keeping sensitive edge layers (conv1 and final fc2 logits) in FP32 and compressing heavy inner layers (conv2, fc1) to INT8. QAT actually recovered +0.82% accuracy (74.66% -> 75.48%).',
  },
  {
    id: 'carbon',
    title: '5. CodeCarbon Environmental Audit',
    body: 'Wrapped all 3 phases in CodeCarbon across 11 tracked experiment runs: 53.4401 g CO2e cumulative emissions, 0.074905 kWh total energy, and 8929.5s total duration. Inference latency remains 0.202-0.225 ms/img.',
  },
];

const BIBTEX = `@misc{karjee2026frugalai,
  author       = {Karjee, Aniket},
  title        = {Frugal AI: Sustainable Deep Learning Compression via Pruning and Mixed-Precision QAT},
  year         = {2026},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.21874631},
  url          = {https://doi.org/10.5281/zenodo.21874631}
}`;

export function GreenAIProjectsFolder({
  onOpenEcoAware,
  onOpenBMO,
  movedItems = [],
  onOpenItem,
  onMoveToDesktop,
  renderIcon,
}: {
  onOpenEcoAware: () => void;
  onOpenBMO: () => void;
  movedItems?: FolderItemEntry[];
  onOpenItem?: (id: string) => void;
  onMoveToDesktop?: (id: string) => void;
  renderIcon?: (kind: string, thumb?: string) => React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {movedItems.length > 0 && onOpenItem && onMoveToDesktop && (
        <FolderMovedItemsSection
          items={movedItems}
          onOpenItem={onOpenItem}
          onMoveToDesktop={onMoveToDesktop}
          renderIcon={renderIcon}
        />
      )}
      <div style={{ fontSize: '12px', color: '#b7cbe0', fontFamily: '"JetBrains Mono", monospace' }}>
        ~/desktop/research papers — 2 items
      </div>

      <div className="os-grid-2">
        <button
          onClick={() => {
            soundFx.playClick(600);
            onOpenEcoAware();
          }}
          style={folderItemStyle}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Leaf size={20} color="#81b29a" />
            <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>EcoAware-Classifier</span>
          </div>
          <div style={{ fontSize: '12px', color: '#b9cde0', textAlign: 'left', lineHeight: 1.45 }}>
            Interactive Pruning &amp; Mixed-Precision QAT graphs, slider &amp; Zenodo research reader.
          </div>
          <div style={{ marginTop: '8px', fontSize: '11px', color: '#81b29a', fontFamily: '"JetBrains Mono", monospace' }}>
            3.73x smaller · 12.006 g CO2e
          </div>
        </button>

        <button
          onClick={() => {
            soundFx.playClick(580);
            onOpenBMO();
          }}
          style={folderItemStyle}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <FileCode2 size={20} color="#7ec8e3" />
            <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>BMO_French_Tutor</span>
          </div>
          <div style={{ fontSize: '12px', color: '#b9cde0', textAlign: 'left', lineHeight: 1.45 }}>
            Launch integrated offline French tutor &amp; Sovereign Utility benchmarks.
          </div>
          <div style={{ marginTop: '8px', fontSize: '11px', color: '#7ec8e3', fontFamily: '"JetBrains Mono", monospace' }}>
            0.0305 Wh/turn · &lt;4 GB RAM
          </div>
        </button>
      </div>
    </div>
  );
}

export function EcoAwareClassifierApp({ onBack }: { onBack?: () => void }) {
  const [stageIdx, setStageIdx] = useState(5);
  const [useQAT, setUseQAT] = useState(true);
  const [activeSection, setActiveSection] = useState('goal');
  const [copiedBib, setCopiedBib] = useState(false);
  const [draggingGraph, setDraggingGraph] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const stage = PRUNING_STAGES[stageIdx];
  const currentAcc = useQAT ? stage.accQAT : stage.accFP32;
  const currentSize = useQAT ? stage.sizeQAT : stage.sizeFP32;
  const compressionRatio = (2085.93 / currentSize).toFixed(2);

  // SVG Chart dimensions for Dual-Curve Accuracy & Size Graph
  const W = 460;
  const H = 165;
  const padL = 42;
  const padR = 44;
  const padT = 18;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const getX = (idx: number) => padL + (idx / (PRUNING_STAGES.length - 1)) * plotW;
  const getYAcc = (acc: number) => padT + ((77.0 - acc) / (77.0 - 73.5)) * plotH;
  const getYSize = (kb: number) => padT + ((2200 - kb) / (2200 - 400)) * plotH;

  const accPath = PRUNING_STAGES.map((s, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getYAcc(useQAT ? s.accQAT : s.accFP32)}`).join(' ');
  const sizePath = PRUNING_STAGES.map((s, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getYSize(useQAT ? s.sizeQAT : s.sizeFP32)}`).join(' ');

  const updateStageFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((clientX - rect.left) / rect.width) * W;
    const ratio = Math.max(0, Math.min(1, (svgX - padL) / plotW));
    const nextIdx = Math.round(ratio * (PRUNING_STAGES.length - 1));
    setStageIdx((prev) => {
      if (prev !== nextIdx) soundFx.playClick(520 + nextIdx * 24);
      return nextIdx;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', color: '#e6eff8' }}>
      {onBack && (
        <button onClick={onBack} style={backBtnStyle}>
          ← Back to green ai projects
        </button>
      )}

      {/* Header & External Links */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#81b29a' }}>
            ECO-AWARE CIFAR-10 CLASSIFIER · PY-TORCH + CODECARBON
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#fff' }}>
            Pruning &amp; Mixed-Precision QAT
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <a href="https://doi.org/10.5281/zenodo.21874631" target="_blank" rel="noreferrer" style={linkBtnStyle}>
            <BookOpen size={13} /> Zenodo Paper <ExternalLink size={11} />
          </a>
          <a href="https://github.com/UmiMeansSea/EcoAware-Classifier" target="_blank" rel="noreferrer" style={linkBtnStyle}>
            GitHub Repo <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="os-grid-stats">
        <MiniStat label="Test Accuracy" value={`${currentAcc.toFixed(2)}%`} />
        <MiniStat label="Model Size" value={`${currentSize.toFixed(1)} KB`} />
        <MiniStat label="Compression" value={`${compressionRatio}x`} />
        <MiniStat label="CO2e Budget" value={`${stage.co2.toFixed(2)} g`} />
      </div>

      {/* Interactable Research Notes (First) */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
          <span style={{ fontWeight: 700, fontSize: '12.5px', color: '#fff' }}>Interactive Research Notes</span>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(BIBTEX).catch(() => {});
              soundFx.playClick(640);
              setCopiedBib(true);
              setTimeout(() => setCopiedBib(false), 1600);
            }}
            style={linkBtnStyle}
          >
            <Copy size={12} /> {copiedBib ? 'BibTeX Copied!' : 'Copy BibTeX'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {RESEARCH_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => {
                soundFx.playClick(540);
                setActiveSection(sec.id);
              }}
              style={{
                background: activeSection === sec.id ? 'rgba(129, 178, 154, 0.28)' : 'rgba(255,255,255,0.07)',
                border: activeSection === sec.id ? '1px solid #81b29a' : '1px solid transparent',
                color: '#fff',
                borderRadius: '6px',
                padding: '5px 9px',
                fontSize: '11.5px',
                cursor: 'pointer',
              }}
            >
              {sec.title}
            </button>
          ))}
        </div>

        <div style={{ background: 'rgba(8, 13, 20, 0.5)', padding: '10px 12px', borderRadius: '6px', lineHeight: 1.55, color: '#d5e3f0', fontSize: '12.5px' }}>
          {RESEARCH_SECTIONS.find((s) => s.id === activeSection)?.body}
        </div>
      </div>

      {/* Interactive Slider + INT8 QAT Toggle + Dual-Curve Graph */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '12.5px' }}>
            <SlidersHorizontal size={14} color="#81b29a" />
            Pipeline Stage: <span style={{ color: '#81b29a' }}>{stage.label}</span>
          </span>
          <button
            onClick={() => {
              soundFx.playClick(620);
              setUseQAT((v) => !v);
            }}
            style={{
              background: useQAT ? '#81b29a' : 'rgba(255,255,255,0.14)',
              color: useQAT ? '#0d1712' : '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '5px 10px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {useQAT ? 'Mixed-Precision INT8 QAT: ON' : 'FP32 Pruned Only (QAT OFF)'}
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={PRUNING_STAGES.length - 1}
          step={1}
          value={stageIdx}
          onChange={(e) => setStageIdx(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#81b29a', cursor: 'pointer' }}
        />

        {/* Dual-Curve SVG Graph: Accuracy (%) vs Model Size (KB) */}
        <div style={{ marginTop: '10px', background: 'rgba(8, 13, 20, 0.55)', borderRadius: '8px', padding: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
            <span style={{ color: '#81b29a', fontWeight: 600 }}>● Accuracy (%)</span>
            <span style={{ color: '#9ab0c4' }}>Interactive Trade-off Curve</span>
            <span style={{ color: '#7ec8e3', fontWeight: 600 }}>● Size (KB)</span>
          </div>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            onPointerDown={(e) => {
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              setDraggingGraph(true);
              updateStageFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingGraph) return;
              updateStageFromClientX(e.clientX);
            }}
            onPointerUp={() => setDraggingGraph(false)}
            onPointerCancel={() => setDraggingGraph(false)}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              cursor: draggingGraph ? 'grabbing' : 'ew-resize',
              touchAction: 'none',
              userSelect: 'none',
            }}
          >
            {[74, 75, 76].map((accTick) => (
              <g key={accTick}>
                <line x1={padL} y1={getYAcc(accTick)} x2={W - padR} y2={getYAcc(accTick)} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <text x={4} y={getYAcc(accTick) + 4} fill="#81b29a" fontSize="10" fontFamily="monospace">
                  {accTick}%
                </text>
              </g>
            ))}
            {[500, 1300, 2100].map((kbTick) => (
              <text key={kbTick} x={W - padR + 6} y={getYSize(kbTick) + 4} fill="#7ec8e3" fontSize="10" fontFamily="monospace">
                {kbTick}K
              </text>
            ))}

            {/* Curves */}
            <path d={sizePath} fill="none" stroke="#7ec8e3" strokeWidth="2.2" />
            <path d={accPath} fill="none" stroke="#81b29a" strokeWidth="2.5" />

            {/* Vertical Cursor Line */}
            <line
              x1={getX(stageIdx)}
              y1={padT}
              x2={getX(stageIdx)}
              y2={H - padB}
              stroke="rgba(255,255,255,0.35)"
              strokeDasharray="2 2"
            />

            {/* Active Points */}
            <circle cx={getX(stageIdx)} cy={getYAcc(currentAcc)} r="5" fill="#81b29a" stroke="#fff" strokeWidth="1.5" />
            <circle cx={getX(stageIdx)} cy={getYSize(currentSize)} r="5" fill="#7ec8e3" stroke="#fff" strokeWidth="1.5" />

            {/* X-axis Sparsity Labels */}
            {PRUNING_STAGES.map((s, i) => (
              <text key={s.step} x={getX(i)} y={H - 8} textAnchor="middle" fill={i === stageIdx ? '#fff' : '#8aa0b8'} fontSize="10" fontFamily="monospace">
                {s.sparsity}%
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Layer Precision & CodeCarbon Comparison */}
      <div className="os-grid-2">
        <div style={cardStyle}>
          <div style={{ fontSize: '11.5px', fontWeight: 700, marginBottom: '8px', color: '#fff' }}>
            SimpleCNN Mixed-Precision Map
          </div>
          {[
            { name: 'conv1 (Input Edge)', prec: 'FP32', note: 'Bypassed (sensitive)' },
            { name: 'conv2 (Inner Conv)', prec: useQAT ? 'INT8' : 'FP32', note: '70% sparse' },
            { name: 'fc1 (Dense Bottleneck)', prec: useQAT ? 'INT8' : 'FP32', note: 'Heaviest layer' },
            { name: 'fc2 (Output Logits)', prec: 'FP32', note: 'Bypassed (sensitive)' },
          ].map((l) => (
            <div key={l.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11.5px', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <span>{l.name}</span>
              <span
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '10.5px',
                  padding: '1px 6px',
                  borderRadius: '4px',
                  background: l.prec === 'INT8' ? 'rgba(129, 178, 154, 0.25)' : 'rgba(242, 204, 143, 0.2)',
                  color: l.prec === 'INT8' ? '#81b29a' : '#f2cc8f',
                }}
              >
                {l.prec}
              </span>
            </div>
          ))}
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: '11.5px', fontWeight: 700, marginBottom: '8px', color: '#fff' }}>
            CodeCarbon Emissions (g CO2e)
          </div>
          {[
            { label: 'Early Script', val: 0.22, max: 54, col: '#7ec8e3' },
            { label: 'Final Pipeline', val: 12.01, max: 54, col: '#81b29a' },
            { label: 'All 11 Runs', val: 53.44, max: 54, col: '#e07a5f' },
          ].map((b) => (
            <div key={b.label} style={{ marginBottom: '7px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '2px' }}>
                <span>{b.label}</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{b.val} g</span>
              </div>
              <div style={{ height: '7px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{ width: `${(b.val / b.max) * 100}%`, height: '100%', background: b.col, borderRadius: '999px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ background: 'rgba(8, 13, 20, 0.55)', padding: '8px 10px', borderRadius: '7px', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ fontSize: '10px', color: '#9ab0c4', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>{value}</div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: 'rgba(12, 20, 32, 0.45)',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  borderRadius: '10px',
  padding: '12px',
};

const folderItemStyle: React.CSSProperties = {
  background: 'rgba(14, 24, 38, 0.52)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  borderRadius: '10px',
  padding: '14px',
  cursor: 'pointer',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
};

const linkBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  background: 'rgba(255, 255, 255, 0.12)',
  border: '1px solid rgba(255, 255, 255, 0.24)',
  color: '#fff',
  padding: '5px 10px',
  borderRadius: '6px',
  fontSize: '11.5px',
  fontWeight: 600,
  textDecoration: 'none',
  cursor: 'pointer',
};

const backBtnStyle: React.CSSProperties = {
  alignSelf: 'flex-start',
  background: 'rgba(255, 255, 255, 0.12)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: '#fff',
  padding: '4px 10px',
  borderRadius: '6px',
  fontSize: '12px',
  cursor: 'pointer',
};
