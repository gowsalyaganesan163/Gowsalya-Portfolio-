import { ProjectVisualKind } from '@/types/portfolio';

interface ProjectDiagramProps {
  kind: ProjectVisualKind;
  title: string;
}

/**
 * Original crimson/burgundy/ivory animated SVG diagrams for each project.
 * Conceptual illustrations — never presented as application screenshots.
 */
export function ProjectDiagram({ kind, title }: ProjectDiagramProps) {
  switch (kind) {
    case 'vision-label':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated object detection bounding boxes for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL ILLUSTRATION · YOLO OBJECT DETECTION
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.26" />
          {/* Moving bounding box 1 */}
          <g>
            <rect x="46" y="58" width="112" height="86" rx="6" fill="#8B5CF6" fillOpacity="0.1" stroke="#8B5CF6" strokeWidth="1.6">
              <animate attributeName="x" values="44;56;44" dur="3.8s" repeatCount="indefinite" />
            </rect>
            <rect x="46" y="48" width="66" height="14" rx="4" fill="#8B5CF6">
              <animate attributeName="x" values="44;56;44" dur="3.8s" repeatCount="indefinite" />
            </rect>
            <text x="52" y="58" fill="#F5F3FA" fontSize="7.5" fontFamily="sans-serif" fontWeight="700">
              Object 0.94
              <animate attributeName="x" values="50;62;50" dur="3.8s" repeatCount="indefinite" />
            </text>
          </g>
          {/* Moving bounding box 2 */}
          <g>
            <rect x="196" y="76" width="116" height="82" rx="6" fill="#C4B5FD" fillOpacity="0.08" stroke="#C4B5FD" strokeWidth="1.5" strokeDasharray="4 3">
              <animate attributeName="y" values="72;82;72" dur="4.2s" repeatCount="indefinite" />
            </rect>
            <rect x="196" y="66" width="64" height="14" rx="4" fill="#21182F" stroke="#C4B5FD" strokeOpacity="0.7">
              <animate attributeName="y" values="62;72;62" dur="4.2s" repeatCount="indefinite" />
            </rect>
            <text x="202" y="76" fill="#C4B5FD" fontSize="7.5" fontFamily="sans-serif" fontWeight="600">
              Label 0.89
              <animate attributeName="y" values="72;82;72" dur="4.2s" repeatCount="indefinite" />
            </text>
          </g>
        </svg>
      );

    case 'brain-mri':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated MRI illustration for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <rect x="20" y="22" width="136" height="156" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.28" />
          <ellipse cx="88" cy="100" rx="42" ry="52" fill="none" stroke="#F5F3FA" strokeOpacity="0.5" strokeWidth="1.4" />
          <ellipse cx="88" cy="100" rx="31" ry="40" fill="none" stroke="#B2AABD" strokeOpacity="0.25" strokeDasharray="3 3" />
          <line x1="28" y1="52" x2="148" y2="52" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="1.2">
            <animate attributeName="y1" values="46;154;46" dur="4.2s" repeatCount="indefinite" />
            <animate attributeName="y2" values="46;154;46" dur="4.2s" repeatCount="indefinite" />
          </line>
          <circle
            cx="104"
            cy="84"
            r="11"
            fill="#8B5CF6"
            fillOpacity="0.28"
            stroke="#8B5CF6"
            strokeWidth="1.5"
          >
            <animate attributeName="r" values="10;13;10" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.22;0.45;0.22" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <text x="30" y="38" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            MRI INPUT
          </text>
          <text x="176" y="38" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            MOBILENETV2 · 90.50%
          </text>
          {[
            { label: 'Glioma', y: 58, w: 120 },
            { label: 'Meningioma', y: 88, w: 92 },
            { label: 'Pituitary', y: 118, w: 78 },
            { label: 'No Tumor', y: 148, w: 62 },
          ].map((item, idx) => (
            <g key={item.label}>
              <text x="176" y={item.y} fill="#F5F3FA" fontSize="9" fontFamily="sans-serif">
                {item.label}
              </text>
              <rect x="176" y={item.y + 5} width="150" height="5" rx="2.5" fill="#21182F" />
              <rect
                x="176"
                y={item.y + 5}
                width={item.w}
                height="5"
                rx="2.5"
                fill={idx === 0 ? '#8B5CF6' : '#C4B5FD'}
                fillOpacity={idx === 0 ? 0.95 : 0.55}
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
          aria-label={`Conceptual animated product relationship diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="28" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · PRODUCT RELATIONSHIP GRAPH
          </text>
          <g stroke="#B2AABD" strokeOpacity="0.4" strokeWidth="1.4">
            <line x1="92" y1="74" x2="180" y2="96" />
            <line x1="92" y1="74" x2="112" y2="152" />
            <line x1="180" y1="96" x2="268" y2="66" />
            <line x1="180" y1="96" x2="256" y2="148" />
            <line x1="112" y1="152" x2="256" y2="148" />
            <line x1="180" y1="96" x2="112" y2="152" stroke="#8B5CF6" strokeOpacity="0.85" />
          </g>
          <circle r="3.5" fill="#C4B5FD">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 92 74 L 180 96 L 268 66 L 180 96 L 256 148 L 112 152 Z" />
          </circle>
          {[
            { cx: 92, cy: 74, r: 16, label: 'Item A' },
            { cx: 180, cy: 96, r: 22, label: 'Basket' },
            { cx: 268, cy: 66, r: 15, label: 'Item B' },
            { cx: 112, cy: 152, r: 14, label: 'Item C' },
            { cx: 256, cy: 148, r: 16, label: 'Item D' },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill={node.label === 'Basket' ? '#21182F' : '#111019'}
                stroke={node.label === 'Basket' ? '#8B5CF6' : '#C4B5FD'}
                strokeWidth="1.4"
              />
              <text
                x={node.cx}
                y={node.cy + 3}
                textAnchor="middle"
                fill="#F5F3FA"
                fontSize="8.5"
                fontFamily="sans-serif"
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
          aria-label={`Conceptual animated sequence diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="28" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · RNN / LSTM SEQUENCE PREDICTION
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
                rx="8"
                fill={idx === 2 ? '#21182F' : '#111019'}
                stroke={idx === 2 ? '#8B5CF6' : '#B2AABD'}
                strokeOpacity={idx === 2 ? 0.9 : 0.3}
              />
              <text
                x={box.x + 37}
                y="92"
                textAnchor="middle"
                fill="#F5F3FA"
                fontSize="9"
                fontFamily="sans-serif"
              >
                {box.label}
              </text>
            </g>
          ))}
          <line x1="98" y1="88" x2="116" y2="88" stroke="#B2AABD" strokeOpacity="0.6" />
          <line x1="190" y1="88" x2="208" y2="88" stroke="#B2AABD" strokeOpacity="0.6" />
          <line x1="282" y1="88" x2="300" y2="88" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle r="3.5" fill="#C4B5FD">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M 60 88 L 322 88" />
          </circle>
          <rect x="300" y="60" width="42" height="56" rx="8" fill="#8B5CF6" fillOpacity="0.9">
            <animate attributeName="fill-opacity" values="0.72;1;0.72" dur="2.8s" repeatCount="indefinite" />
          </rect>
          <text x="321" y="85" textAnchor="middle" fill="#F5F3FA" fontSize="8" fontFamily="sans-serif" fontWeight="700">
            next
          </text>
          <text x="321" y="98" textAnchor="middle" fill="#F5F3FA" fontSize="8" fontFamily="sans-serif" fontWeight="700">
            word
          </text>
          <rect x="24" y="138" width="318" height="24" rx="6" fill="#111019" stroke="#B2AABD" strokeOpacity="0.2" />
          <text x="36" y="154" fill="#B2AABD" fontSize="8.5" fontFamily="sans-serif">
            Input Sequence → Word Embedding → Softmax Top-K
          </text>
        </svg>
      );

    case 'rag-pipeline':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated document retrieval flow for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · HYBRID RAG RETRIEVAL
          </text>
          <rect x="22" y="54" width="72" height="36" rx="6" fill="#111019" stroke="#B2AABD" strokeOpacity="0.35" />
          <text x="58" y="76" textAnchor="middle" fill="#F5F3FA" fontSize="8.5" fontFamily="sans-serif">
            User Query
          </text>
          <rect x="122" y="42" width="102" height="30" rx="6" fill="#21182F" stroke="#8B5CF6" strokeOpacity="0.7" />
          <text x="173" y="61" textAnchor="middle" fill="#F5F3FA" fontSize="8" fontFamily="sans-serif">
            BM25 Lexical
          </text>
          <rect x="122" y="84" width="102" height="30" rx="6" fill="#111019" stroke="#C4B5FD" strokeOpacity="0.55" />
          <text x="173" y="103" textAnchor="middle" fill="#F5F3FA" fontSize="8" fontFamily="sans-serif">
            FAISS Dense
          </text>
          <rect x="254" y="58" width="84" height="44" rx="8" fill="#8B5CF6" fillOpacity="0.9" />
          <text x="296" y="80" textAnchor="middle" fill="#F5F3FA" fontSize="8.5" fontFamily="sans-serif" fontWeight="700">
            Context +
          </text>
          <text x="296" y="92" textAnchor="middle" fill="#F5F3FA" fontSize="8.5" fontFamily="sans-serif" fontWeight="700">
            LLM Reply
          </text>
          <line x1="94" y1="68" x2="122" y2="57" stroke="#B2AABD" strokeOpacity="0.6" />
          <line x1="94" y1="76" x2="122" y2="99" stroke="#B2AABD" strokeOpacity="0.6" />
          <line x1="224" y1="57" x2="254" y2="75" stroke="#8B5CF6" />
          <line x1="224" y1="99" x2="254" y2="85" stroke="#C4B5FD" />
          <circle r="3" fill="#C4B5FD">
            <animateMotion dur="3.1s" repeatCount="indefinite" path="M 94 72 L 173 57 L 254 80" />
          </circle>
          <rect x="22" y="136" width="316" height="30" rx="6" fill="#111019" stroke="#B2AABD" strokeOpacity="0.2" />
          <text x="34" y="155" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            Docs → Chunks → Embeddings → Hybrid RRF → Answer
          </text>
        </svg>
      );

    case 'cat-gan':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated autoencoder and DCGAN diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · AUTOENCODER &amp; DCGAN
          </text>
          <polygon points="34,54 96,76 96,122 34,144" fill="#111019" stroke="#B2AABD" strokeOpacity="0.45" />
          <rect x="108" y="84" width="24" height="30" rx="4" fill="#8B5CF6">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.6s" repeatCount="indefinite" />
          </rect>
          <text x="120" y="102" textAnchor="middle" fill="#F5F3FA" fontSize="8" fontFamily="sans-serif" fontWeight="700">
            z
          </text>
          <polygon points="144,76 206,54 206,144 144,122" fill="#111019" stroke="#C4B5FD" strokeOpacity="0.6" />
          <text x="120" y="164" textAnchor="middle" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            Encoder → Latent → Decoder
          </text>
          <rect x="242" y="64" width="96" height="72" rx="10" fill="#21182F" stroke="#8B5CF6" strokeOpacity="0.8" />
          <circle r="3" fill="#F5F3FA">
            <animateMotion dur="3s" repeatCount="indefinite" path="M 48 99 L 120 99 L 194 99" />
          </circle>
          <text x="290" y="94" textAnchor="middle" fill="#F5F3FA" fontSize="9.5" fontFamily="sans-serif" fontWeight="700">
            DCGAN
          </text>
          <text x="290" y="112" textAnchor="middle" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            Noise → Image
          </text>
        </svg>
      );

    case 'seismic-dbscan':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated seismic cluster diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · DBSCAN GEOGRAPHIC CLUSTERS
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <circle cx="110" cy="96" r="34" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeOpacity="0.7" strokeDasharray="3 3">
            <animate attributeName="r" values="30;37;30" dur="3.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="102" cy="90" r="3.5" fill="#8B5CF6" />
          <circle cx="116" cy="96" r="4" fill="#8B5CF6" />
          <circle cx="108" cy="108" r="3" fill="#C4B5FD" />
          <circle cx="242" cy="118" r="28" fill="#F5F3FA" fillOpacity="0.1" stroke="#F5F3FA" strokeOpacity="0.55" strokeDasharray="3 3">
            <animate attributeName="r" values="25;31;25" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="236" cy="116" r="3.5" fill="#F5F3FA" />
          <circle cx="248" cy="124" r="4" fill="#C4B5FD" />
          <circle cx="62" cy="144" r="2.5" fill="#B2AABD" fillOpacity="0.6" />
          <circle cx="182" cy="64" r="2.5" fill="#B2AABD" fillOpacity="0.6" />
        </svg>
      );

    case 'air-quality-pca':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated PCA dimensionality reduction plot for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · PCA VARIANCE PROJECTION
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <line x1="56" y1="154" x2="314" y2="154" stroke="#B2AABD" strokeOpacity="0.3" />
          <line x1="56" y1="54" x2="56" y2="154" stroke="#B2AABD" strokeOpacity="0.3" />
          <line x1="76" y1="142" x2="294" y2="66" stroke="#8B5CF6" strokeWidth="1.6" strokeDasharray="4 4" />
          {[
            { x1: 96, y1: 86, x2: 112, y2: 129 },
            { x1: 152, y1: 68, x2: 164, y2: 110 },
            { x1: 212, y1: 132, x2: 204, y2: 97 },
            { x1: 266, y1: 108, x2: 256, y2: 79 },
          ].map((pt, idx) => (
            <circle key={idx} cx={pt.x1} cy={pt.y1} r="4.5" fill={idx % 2 === 0 ? '#8B5CF6' : '#C4B5FD'}>
              <animate attributeName="cx" values={`${pt.x1};${pt.x2};${pt.x1}`} dur="4.2s" repeatCount="indefinite" />
              <animate attributeName="cy" values={`${pt.y1};${pt.y2};${pt.y1}`} dur="4.2s" repeatCount="indefinite" />
            </circle>
          ))}
          <text x="242" y="169" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            PC1 · PC2 Axis
          </text>
        </svg>
      );

    case 'breast-cancer-ml':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated logistic classification diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · LOGISTIC CLASSIFICATION
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <path d="M 48 156 C 144 156, 206 58, 312 58" fill="none" stroke="#8B5CF6" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.55;1;0.55" dur="3s" repeatCount="indefinite" />
          </path>
          <circle cx="96" cy="136" r="4" fill="#F5F3FA" />
          <circle cx="118" cy="124" r="4" fill="#F5F3FA" />
          <circle cx="84" cy="116" r="4" fill="#F5F3FA" />
          <circle cx="246" cy="76" r="4.5" fill="#8B5CF6" />
          <circle cx="268" cy="92" r="4.5" fill="#C4B5FD" />
          <circle cx="234" cy="96" r="4.5" fill="#8B5CF6" />
          <circle r="4" fill="#C4B5FD">
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M 48 156 C 144 156, 206 58, 312 58" />
          </circle>
          <text x="46" y="64" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            Benign / Malignant Boundary
          </text>
        </svg>
      );

    case 'gold-price':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated price prediction curve for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · PRICE FORECAST CURVE
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <path
            d="M 40 144 L 92 126 L 146 132 L 198 98 L 252 84 L 314 62"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2.2"
          />
          <path
            d="M 198 98 L 252 84 L 314 62"
            fill="none"
            stroke="#F5F3FA"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <circle r="4.5" fill="#C4B5FD">
            <animateMotion
              dur="3.6s"
              repeatCount="indefinite"
              path="M 40 144 L 92 126 L 146 132 L 198 98 L 252 84 L 314 62"
            />
          </circle>
          <text x="236" y="160" fill="#B2AABD" fontSize="8" fontFamily="sans-serif">
            Historical → Forecast
          </text>
        </svg>
      );

    case 'regression-analyzer':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated regression line fitting diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · REGRESSION FIT &amp; RESIDUALS
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <line x1="48" y1="150" x2="312" y2="62" stroke="#8B5CF6" strokeWidth="2" />
          {[
            { cx: 74, yStart: 120, yEnd: 141 },
            { cx: 126, yStart: 142, yEnd: 124 },
            { cx: 184, yStart: 86, yEnd: 105 },
            { cx: 238, yStart: 108, yEnd: 87 },
            { cx: 288, yStart: 56, yEnd: 70 },
          ].map((d, idx) => (
            <circle key={idx} cx={d.cx} cy={d.yStart} r="4" fill="#F5F3FA">
              <animate attributeName="cy" values={`${d.yStart};${d.yEnd};${d.yStart}`} dur="3.8s" repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      );

    case 'descriptive-stats':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated statistical distribution diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · DISTRIBUTION &amp; SUMMARY
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          {[
            { x: 56, h1: 32, h2: 44 },
            { x: 96, h1: 54, h2: 70 },
            { x: 136, h1: 86, h2: 96 },
            { x: 176, h1: 94, h2: 82 },
            { x: 216, h1: 62, h2: 52 },
            { x: 256, h1: 34, h2: 26 },
          ].map((bar, idx) => (
            <rect
              key={idx}
              x={bar.x}
              y={156 - bar.h1}
              width="28"
              height={bar.h1}
              rx="4"
              fill={idx === 2 || idx === 3 ? '#8B5CF6' : '#21182F'}
              stroke="#C4B5FD"
              strokeOpacity="0.45"
            >
              <animate attributeName="height" values={`${bar.h1};${bar.h2};${bar.h1}`} dur="3.6s" repeatCount="indefinite" />
              <animate attributeName="y" values={`${156 - bar.h1};${156 - bar.h2};${156 - bar.h1}`} dur="3.6s" repeatCount="indefinite" />
            </rect>
          ))}
        </svg>
      );

    case 'sampling-simulator':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated sampling simulation diagram for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · POPULATION SAMPLING
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          {[0, 1, 2, 3, 4].map((col) =>
            [0, 1, 2].map((row) => {
              const cx = 74 + col * 52;
              const cy = 74 + row * 34;
              const sampled = (col + row) % 2 === 0;
              return (
                <circle
                  key={`${col}-${row}`}
                  cx={cx}
                  cy={cy}
                  r={sampled ? 7 : 4.5}
                  fill={sampled ? '#8B5CF6' : '#B2AABD'}
                  fillOpacity={sampled ? 0.9 : 0.3}
                >
                  {sampled && (
                    <animate
                      attributeName="r"
                      values="6;9;6"
                      dur={`${2.6 + (col % 3) * 0.5}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </circle>
              );
            }),
          )}
        </svg>
      );

    case 'dashboard-bi':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated BI analytics illustration for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL ILLUSTRATION · ANALYTICS &amp; BI
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          {[
            { x: 48, h1: 42, h2: 64 },
            { x: 90, h1: 68, h2: 48 },
            { x: 132, h1: 86, h2: 98 },
            { x: 174, h1: 58, h2: 78 },
          ].map((b, idx) => (
            <rect
              key={idx}
              x={b.x}
              y={156 - b.h1}
              width="26"
              height={b.h1}
              rx="4"
              fill={idx === 2 ? '#8B5CF6' : '#21182F'}
              stroke="#C4B5FD"
              strokeOpacity="0.45"
            >
              <animate attributeName="height" values={`${b.h1};${b.h2};${b.h1}`} dur="3.6s" repeatCount="indefinite" />
              <animate attributeName="y" values={`${156 - b.h1};${156 - b.h2};${156 - b.h1}`} dur="3.6s" repeatCount="indefinite" />
            </rect>
          ))}
          <path d="M 222 132 L 252 104 L 284 114 L 316 74" fill="none" stroke="#C4B5FD" strokeWidth="2" />
          <circle r="4" fill="#8B5CF6">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M 222 132 L 252 104 L 284 114 L 316 74" />
          </circle>
        </svg>
      );

    case 'automation-flow':
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated Python automation pipeline for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL ILLUSTRATION · PYTHON AUTOMATION
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          {[
            { x: 38, label: 'Input' },
            { x: 142, label: 'Process' },
            { x: 246, label: 'Output' },
          ].map((node, idx) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="84"
                width="76"
                height="44"
                rx="8"
                fill={idx === 1 ? '#21182F' : '#08080D'}
                stroke={idx === 1 ? '#8B5CF6' : '#C4B5FD'}
                strokeOpacity={idx === 1 ? 0.9 : 0.45}
              />
              <text x={node.x + 38} y="110" textAnchor="middle" fill="#F5F3FA" fontSize="9" fontFamily="sans-serif">
                {node.label}
              </text>
            </g>
          ))}
          <line x1="114" y1="106" x2="142" y2="106" stroke="#8B5CF6" strokeWidth="1.5" />
          <line x1="218" y1="106" x2="246" y2="106" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle r="3.5" fill="#C4B5FD">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M 76 106 L 284 106" />
          </circle>
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 360 200"
          role="img"
          aria-label={`Conceptual animated data pipeline illustration for ${title}`}
          className="h-full w-full bg-[#08080D]"
        >
          <text x="20" y="26" fill="#C4B5FD" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            CONCEPTUAL · DATA PIPELINE
          </text>
          <rect x="20" y="38" width="320" height="140" rx="10" fill="#111019" stroke="#8B5CF6" strokeOpacity="0.22" />
          <path d="M 48 118 C 110 64, 210 152, 312 88" fill="none" stroke="#8B5CF6" strokeWidth="1.8" />
          <circle r="4" fill="#C4B5FD">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M 48 118 C 110 64, 210 152, 312 88" />
          </circle>
        </svg>
      );
  }
}
