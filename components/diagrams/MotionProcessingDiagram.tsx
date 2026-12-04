"use client";

interface TechnicalDiagramProps {
  className?: string;
  "aria-label"?: string;
}

export function MotionProcessingDiagram({
  className = "",
  "aria-label": ariaLabel = "BVH to SMPL-H motion processing pipeline architecture blueprint",
}: TechnicalDiagramProps) {
  return (
    <figure className={`w-full overflow-hidden ${className}`} aria-label={ariaLabel} role="img">
      <svg
        viewBox="0 0 1000 520"
        preserveAspectRatio="xMidYMid meet"
        className="w-full max-w-[1000px] mx-auto select-none"
        aria-hidden="true"
        style={{ maxWidth: "100%", height: "auto" }}
      >
        <defs>
          <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#A8842A" />
          </linearGradient>
          <linearGradient id="violetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6B5416" />
            <stop offset="100%" stopColor="#D9705F" />
          </linearGradient>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L8,3 z" fill="#A8842A" />
          </marker>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E1A13" strokeWidth="0.5" />
          </pattern>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1000" height="520" fill="#12100C" rx="8" />
        <rect width="1000" height="520" fill="url(#grid)" opacity="0.35" rx="8" />
        <rect width="1000" height="520" fill="none" stroke="#1E1A13" strokeWidth="1" rx="8" />

        {/* Top Title Bar */}
        <g transform="translate(40, 25)">
          <circle cx="6" cy="6" r="4" fill="#C9A227" filter="url(#glow)" />
          <text x="18" y="9" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600" fill="#C9A227" letterSpacing="0.08em">
            MOTION PROCESSING PIPELINE · BVH TO SMPL-H KINEMATIC RECONSTRUCTION
          </text>
        </g>

        {/* Pipeline flow arrows */}
        <g stroke="#A8842A" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)">
          <path d="M160 95 L200 95" />
          <path d="M320 95 L360 95" />
          <path d="M480 95 L520 95" />
          <path d="M640 95 L680 95" />
          <path d="M800 95 L840 95" />
        </g>

        {/* Stage 1: BVH Input */}
        <g transform="translate(40, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="#A8842A" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#F2EDE3">01. BVH INPUT</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Hierarchy Node</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">6D Rot Channels</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Frame Matrix</text>
        </g>

        {/* Stage 2: Parser */}
        <g transform="translate(200, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="url(#cyanGrad)" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#C9A227">02. PARSER</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Recursive Parse</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Flatten Joints</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Channel Index</text>
        </g>

        {/* Stage 3: Joint Mapping */}
        <g transform="translate(360, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="#A8842A" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#F2EDE3">03. JOINT MAP</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">BVH to SMPL-H</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">21 Body Joints</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Skip / Remap</text>
        </g>

        {/* Stage 4: Coordinate Transform */}
        <g transform="translate(520, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="#D9705F" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#D9705F">04. COORD XFORM</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">C_bvh2smpl Matrix</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">[-1,0,0; 0,0,1; ...]</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Y-Up Alignment</text>
        </g>

        {/* Stage 5: SMPL-H Output */}
        <g transform="translate(680, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="#46e3a8" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#46e3a8">05. SMPL-H OUT</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">global_orient</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">body_pose (63)</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">transl (meters)</text>
        </g>

        {/* Stage 6: Validation */}
        <g transform="translate(840, 45)">
          <rect x="0" y="0" width="120" height="100" rx="4" fill="#0A0908" stroke="#C9A227" strokeWidth="1.5" />
          <text x="60" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#C9A227">06. VALIDATION</text>
          <text x="60" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">MPJPE Metric</text>
          <text x="60" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Vertex Error</text>
          <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">Floor Align</text>
        </g>

        {/* Technical Details Section - Skeletal Hierarchy (y = 175) */}
        <g transform="translate(40, 175)">
          <rect x="0" y="0" width="280" height="165" rx="4" fill="#0A0908" stroke="#1E1A13" strokeWidth="1" />
          <text x="12" y="22" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#C9A227">SKELETAL HIERARCHY (22 JOINTS)</text>

          <g transform="translate(20, 20)">
            <g stroke="#A8842A" strokeWidth="1.2" fill="none">
              <line x1="120" y1="35" x2="120" y2="75" />
              <line x1="120" y1="75" x2="70" y2="105" />
              <line x1="120" y1="75" x2="170" y2="105" />
              <line x1="120" y1="35" x2="80" y2="20" />
              <line x1="120" y1="35" x2="160" y2="20" />
            </g>

            <g>
              <circle cx="120" cy="20" r="4" fill="#C9A227" />
              <circle cx="120" cy="35" r="5" fill="#D9705F" />
              <circle cx="120" cy="75" r="4" fill="#A8842A" />
              <circle cx="70" cy="105" r="3.5" fill="#C9C2B4" />
              <circle cx="170" cy="105" r="3.5" fill="#C9C2B4" />
              <circle cx="80" cy="20" r="3" fill="#C9C2B4" />
              <circle cx="160" cy="20" r="3" fill="#C9C2B4" />
            </g>

            <g fontFamily="var(--font-mono)" fontSize="7.5" fill="#C9C2B4">
              <text x="128" y="22">ROOT</text>
              <text x="128" y="38">HIPS</text>
              <text x="128" y="78">SPINE</text>
              <text x="35" y="108">L-HIP</text>
              <text x="178" y="108">R-HIP</text>
              <text x="45" y="22">L-SHL</text>
              <text x="168" y="22">R-SHL</text>
            </g>
          </g>
        </g>

        {/* Coordinate Frame Visualization (y = 175) */}
        <g transform="translate(340, 175)">
          <rect x="0" y="0" width="320" height="165" rx="4" fill="#0A0908" stroke="#1E1A13" strokeWidth="1" />
          <text x="12" y="22" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#C9A227">COORDINATE FRAMES</text>

          <g transform="translate(40, 20)">
            <g strokeWidth="2" fill="none" markerEnd="url(#arrow)">
              <line x1="80" y1="70" x2="130" y2="70" stroke="#D9705F" />
              <line x1="80" y1="70" x2="80" y2="20" stroke="#C9A227" />
              <line x1="80" y1="70" x2="55" y2="95" stroke="#A8842A" />
            </g>

            <text x="138" y="73" fontFamily="var(--font-mono)" fontSize="8" fill="#D9705F">X (Right)</text>
            <text x="75" y="12" fontFamily="var(--font-mono)" fontSize="8" fill="#C9A227">Y (Up)</text>
            <text x="40" y="105" fontFamily="var(--font-mono)" fontSize="8" fill="#A8842A">Z (Fwd)</text>

            <text x="180" y="45" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">BVH: Y-Up, CM</text>
            <text x="180" y="65" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">SMPL-H: Y-Up, Meters</text>
            <text x="180" y="85" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">Alignment: Exact</text>
          </g>
        </g>

        {/* Root Fix / Quaternion (y = 175) */}
        <g transform="translate(680, 175)">
          <rect x="0" y="0" width="280" height="165" rx="4" fill="#0A0908" stroke="#1E1A13" strokeWidth="1" />
          <text x="12" y="22" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#C9A227">ROOT FIX / ORIENTATION</text>

          <g transform="translate(12, 34)">
            <circle cx="50" cy="50" r="35" stroke="#A8842A" strokeWidth="1" strokeDasharray="4 3" fill="none" />
            <line x1="50" y1="50" x2="85" y2="50" stroke="#D9705F" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="50" y1="50" x2="50" y2="15" stroke="#C9A227" strokeWidth="1.5" markerEnd="url(#arrow)" />

            <text x="100" y="35" fontFamily="var(--font-mono)" fontSize="8" fill="#D9705F" fontWeight="600">AUTO ROOT FIX</text>
            <text x="100" y="52" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">Frame 0 Inv Apply</text>
            <text x="100" y="70" fontFamily="var(--font-mono)" fontSize="7.5" fill="#C9C2B4">R_root = R_fix @ R_bvh</text>
          </g>
        </g>

        {/* Grounding & Stabilization Modules (y = 360) */}
        <g transform="translate(40, 360)">
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="280" height="52" rx="4" fill="#0A0908" stroke="#A8842A" strokeWidth="1" />
            <text x="140" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600" fill="#C9A227">GROUNDING</text>
            <text x="140" y="37" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">Percentile Floor Detection</text>
          </g>

          <g transform="translate(300, 0)">
            <rect x="0" y="0" width="320" height="52" rx="4" fill="#0A0908" stroke="#D9705F" strokeWidth="1" />
            <text x="160" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600" fill="#D9705F">FOOT LOCK STABILIZATION</text>
            <text x="160" y="37" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">Translation-Only Deterministic Lock</text>
          </g>

          <g transform="translate(640, 0)">
            <rect x="0" y="0" width="280" height="52" rx="4" fill="#0A0908" stroke="#46e3a8" strokeWidth="1" />
            <text x="140" y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600" fill="#46e3a8">SAVITZKY-GOLAY SMOOTHING</text>
            <text x="140" y="37" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="#C9C2B4">Window = 11, Poly = 3 Filter</text>
          </g>
        </g>

        {/* Bottom Bar: Export Formats & Stack (y = 480) */}
        <g transform="translate(40, 480)">
          <text x="0" y="16" fontFamily="var(--font-mono)" fontSize="8.5" fill="#C9C2B4">
            <tspan fill="#C9A227" fontWeight="600">EXPORTS: </tspan>
            NPZ (poses, transl, joint_names) · BVH (mocap header) · MP4 (3D skeleton render)
          </text>
          <text x="920" y="16" textAnchor="end" fontFamily="var(--font-mono)" fontSize="8" fill="#6B5416">
            Stack: Python · NumPy · SciPy · SMPL-H · BVH · AMASS · Open3D · Matplotlib
          </text>
        </g>
      </svg>
    </figure>
  );
}

export default MotionProcessingDiagram;