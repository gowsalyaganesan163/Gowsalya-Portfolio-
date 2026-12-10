import { ProjectVisualKind } from '../types/portfolio';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  title: string;
}

/**
 * Replaceable project-specific SVG technical schematics on near-black plates.
 * Hovering the parent `.group` triggers diagram-specific movement and copper highlights.
 */
export function ProjectVisual({ kind, title }: ProjectVisualProps) {
  switch (kind) {
    case 'brain-mri':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: MRI contour and 4-class MobileNetV2 classification pipeline`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <rect
            x="20"
            y="22"
            width="136"
            height="156"
            rx="4"
            fill="#111114"
            stroke="#26262E"
          />
          <ellipse
            cx="88"
            cy="100"
            rx="44"
            ry="54"
            fill="none"
            stroke="#A9A49D"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <ellipse
            cx="88"
            cy="100"
            rx="34"
            ry="43"
            fill="none"
            stroke="#A9A49D"
            strokeOpacity="0.25"
            strokeDasharray="3 3"
          />
          <path
            d="M88 48 C88 78, 88 122, 88 152"
            stroke="#A9A49D"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <circle
            cx="104"
            cy="84"
            r="11"
            fill="#D17B56"
            fillOpacity="0.24"
            stroke="#D17B56"
            strokeWidth="1.4"
            className="origin-center transition-transform duration-300 group-hover:scale-110"
          />
          <text x="30" y="38" fill="#A9A49D" fontSize="8" fontFamily="monospace">
            MRI INPUT
          </text>

          <text x="176" y="38" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            MOBILENETV2 · 4 CLASSES
          </text>
          {[
            { label: 'Glioma', y: 58, w: 120 },
            { label: 'Meningioma', y: 88, w: 92 },
            { label: 'Pituitary', y: 118, w: 78 },
            { label: 'No Tumor', y: 148, w: 62 },
          ].map((item, idx) => (
            <g key={item.label}>
              <text x="176" y={item.y} fill="#F5F1EA" fontSize="9" fontFamily="sans-serif">
                {item.label}
              </text>
              <rect x="176" y={item.y + 5} width="150" height="5" rx="2" fill="#17171C" />
              <rect
                x="176"
                y={item.y + 5}
                width={item.w}
                height="5"
                rx="2"
                fill={idx === 0 ? '#D17B56' : '#A9A49D'}
                fillOpacity={idx === 0 ? 0.92 : 0.55}
                className="transition-all duration-300 group-hover:opacity-100"
              />
            </g>
          ))}
        </svg>
      );

    case 'basket-graph':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: Product co-occurrence network graph`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <text x="20" y="28" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            BASKET CO-OCCURRENCE GRAPH
          </text>
          <g stroke="#A9A49D" strokeOpacity="0.32" strokeWidth="1.4">
            <line x1="92" y1="74" x2="180" y2="96" />
            <line x1="92" y1="74" x2="112" y2="152" />
            <line x1="180" y1="96" x2="268" y2="66" />
            <line x1="180" y1="96" x2="256" y2="148" />
            <line x1="112" y1="152" x2="256" y2="148" />
            <line x1="180" y1="96" x2="112" y2="152" stroke="#D17B56" strokeOpacity="0.75" />
          </g>
          {[
            { cx: 92, cy: 74, r: 16, label: 'Item A' },
            { cx: 180, cy: 96, r: 22, label: 'Basket' },
            { cx: 268, cy: 66, r: 15, label: 'Item B' },
            { cx: 112, cy: 152, r: 14, label: 'Item C' },
            { cx: 256, cy: 148, r: 16, label: 'Item D' },
          ].map((node) => (
            <g
              key={node.label}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill="#17171C"
                stroke={node.label === 'Basket' ? '#D17B56' : '#A9A49D'}
                strokeOpacity="0.8"
                strokeWidth="1.4"
              />
              <text
                x={node.cx}
                y={node.cy + 3}
                textAnchor="middle"
                fill="#F5F1EA"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'smart-text':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: LSTM sequence modeling for next-word prediction`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <text x="20" y="28" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            RNN / LSTM SEQUENCE PREDICTION
          </text>
          {[
            { x: 24, label: 'Token t-2' },
            { x: 116, label: 'Token t-1' },
            { x: 208, label: 'LSTM Cell' },
          ].map((box, idx) => (
            <g key={box.label}>
              <rect
                x={box.x}
                y="66"
                width="74"
                height="44"
                rx="4"
                fill={idx === 2 ? '#1E1E24' : '#111114'}
                stroke={idx === 2 ? '#D17B56' : '#26262E'}
              />
              <text
                x={box.x + 37}
                y="92"
                textAnchor="middle"
                fill="#F5F1EA"
                fontSize="9"
                fontFamily="monospace"
              >
                {box.label}
              </text>
            </g>
          ))}
          <line x1="98" y1="88" x2="116" y2="88" stroke="#76716B" strokeOpacity="0.7" />
          <line x1="190" y1="88" x2="208" y2="88" stroke="#76716B" strokeOpacity="0.7" />
          <line x1="282" y1="88" x2="300" y2="88" stroke="#D17B56" strokeWidth="1.5" />
          <rect
            x="300"
            y="54"
            width="42"
            height="68"
            rx="4"
            fill="#17171C"
            stroke="#D17B56"
            strokeOpacity="0.8"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <text x="321" y="76" textAnchor="middle" fill="#D17B56" fontSize="8" fontFamily="monospace">
            next
          </text>
          <text x="321" y="92" textAnchor="middle" fill="#F5F1EA" fontSize="8" fontFamily="monospace">
            word
          </text>
          <text x="321" y="108" textAnchor="middle" fill="#A9A49D" fontSize="7.5" fontFamily="monospace">
            top-k
          </text>
          <text x="24" y="152" fill="#A9A49D" fontSize="8.5" fontFamily="monospace">
            Document Upload → Tokenization → Context Window
          </text>
        </svg>
      );

    case 'rag-pipeline':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: Hybrid RAG architecture with FAISS, BM25, and Cross-Encoder`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <text x="20" y="26" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            HYBRID RETRIEVAL &amp; RERANKING
          </text>
          <rect x="20" y="80" width="64" height="40" rx="4" fill="#111114" stroke="#26262E" />
          <text x="52" y="103" textAnchor="middle" fill="#F5F1EA" fontSize="9" fontFamily="monospace">
            Query
          </text>
          <line x1="84" y1="92" x2="114" y2="68" stroke="#A9A49D" strokeOpacity="0.55" />
          <line x1="84" y1="108" x2="114" y2="132" stroke="#A9A49D" strokeOpacity="0.55" />

          <rect x="114" y="48" width="84" height="36" rx="4" fill="#17171C" stroke="#A9A49D" strokeOpacity="0.45" />
          <text x="156" y="70" textAnchor="middle" fill="#F5F1EA" fontSize="8.5" fontFamily="monospace">
            FAISS Vector
          </text>

          <rect x="114" y="116" width="84" height="36" rx="4" fill="#17171C" stroke="#A9A49D" strokeOpacity="0.45" />
          <text x="156" y="138" textAnchor="middle" fill="#F5F1EA" fontSize="8.5" fontFamily="monospace">
            BM25 Lexical
          </text>

          <line x1="198" y1="66" x2="226" y2="94" stroke="#76716B" strokeOpacity="0.7" />
          <line x1="198" y1="134" x2="226" y2="106" stroke="#76716B" strokeOpacity="0.7" />

          <rect
            x="226"
            y="76"
            width="114"
            height="48"
            rx="4"
            fill="#1E1E24"
            stroke="#D17B56"
            strokeOpacity="0.85"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <text x="283" y="97" textAnchor="middle" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            Cross-Encoder
          </text>
          <text x="283" y="111" textAnchor="middle" fill="#A9A49D" fontSize="7.5" fontFamily="monospace">
            Rerank + Grounded
          </text>
        </svg>
      );

    case 'cat-gan':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: Autoencoder reconstruction and DCGAN generation`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <text x="20" y="26" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            AUTOENCODER &amp; DCGAN
          </text>
          <polygon points="36,52 104,76 104,104 36,128" fill="#17171C" stroke="#A9A49D" strokeOpacity="0.45" />
          <rect x="112" y="74" width="24" height="32" rx="3" fill="#D17B56" fillOpacity="0.2" stroke="#D17B56" />
          <polygon points="144,76 212,52 212,128 144,104" fill="#17171C" stroke="#A9A49D" strokeOpacity="0.45" />
          <text x="124" y="93" textAnchor="middle" fill="#F5F1EA" fontSize="8" fontFamily="monospace">
            z
          </text>
          <text x="124" y="148" textAnchor="middle" fill="#A9A49D" fontSize="8" fontFamily="monospace">
            Encoder → Latent → Decoder
          </text>

          <rect
            x="242"
            y="54"
            width="96"
            height="72"
            rx="4"
            fill="#17171C"
            stroke="#D17B56"
            strokeOpacity="0.75"
            className="transition-transform duration-300 group-hover:-translate-y-1"
          />
          <text x="290" y="84" textAnchor="middle" fill="#E6A17E" fontSize="9" fontFamily="monospace">
            DCGAN
          </text>
          <text x="290" y="102" textAnchor="middle" fill="#A9A49D" fontSize="7.5" fontFamily="monospace">
            Noise → Image
          </text>
        </svg>
      );

    case 'seismic-dbscan':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual diagram for ${title}: Spatial DBSCAN seismic hotspot clusters`}
          className="h-full w-full bg-[#0A0A0C] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <text x="20" y="26" fill="#E6A17E" fontSize="8.5" fontFamily="monospace">
            DBSCAN SPATIAL CLUSTERS
          </text>
          <rect x="20" y="38" width="320" height="140" rx="4" fill="#111114" stroke="#26262E" />
          <circle
            cx="110"
            cy="96"
            r="34"
            fill="#A9A49D"
            fillOpacity="0.1"
            stroke="#A9A49D"
            strokeOpacity="0.5"
            strokeDasharray="3 3"
          />
          <circle cx="102" cy="90" r="3.5" fill="#F5F1EA" />
          <circle cx="116" cy="96" r="4" fill="#F5F1EA" />
          <circle cx="108" cy="108" r="3" fill="#A9A49D" />
          <circle cx="122" cy="84" r="3" fill="#A9A49D" />

          <circle
            cx="242"
            cy="118"
            r="28"
            fill="#D17B56"
            fillOpacity="0.14"
            stroke="#D17B56"
            strokeOpacity="0.7"
            strokeDasharray="3 3"
          />
          <circle cx="236" cy="116" r="3.5" fill="#D17B56" />
          <circle cx="248" cy="124" r="4" fill="#E6A17E" />
          <circle cx="246" cy="108" r="3" fill="#F5F1EA" />

          <circle cx="62" cy="144" r="2.5" fill="#76716B" fillOpacity="0.7" />
          <circle cx="182" cy="64" r="2.5" fill="#76716B" fillOpacity="0.7" />
          <circle cx="298" cy="70" r="2.5" fill="#76716B" fillOpacity="0.7" />
        </svg>
      );

    default:
      return null;
  }
}
