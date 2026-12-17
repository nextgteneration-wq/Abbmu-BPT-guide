import React from 'react';
import { ExamDiagramSpec } from './examDiagramModels';

const ExamGridPattern: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
      <path
        d="M 24 0 L 0 0 0 24"
        fill="none"
        stroke="var(--outline-variant)"
        strokeWidth="0.7"
        opacity="0.55"
      />
    </pattern>
  </defs>
);

export const DiagramLabelChips: React.FC<{ labels: string[] }> = ({ labels }) => {
  if (!labels.length) return null;
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {labels.map((label, idx) => (
        <span
          key={`${label}_${idx}`}
          className="rounded-lg bg-[var(--surface-variant)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)]"
        >
          {label.replace(/\n/g, ' ')}
        </span>
      ))}
    </div>
  );
};

export const BrachialPlexusSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const yR = [28, 62, 96, 130, 164];
  const yT = [45, 96, 147];
  const yC = [44, 96, 148];
  const yB = [28, 62, 96, 130, 164];
  const xRoots = 52;
  const xTrunks = 148;
  const xDivs = 240;
  const xCords = 332;
  const xBranch = 428;

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between px-2 text-[11px] font-bold text-[var(--primary)]">
        {['Roots', 'Trunks', 'Divisions', 'Cords', 'Branches'].map((col) => (
          <span key={col}>{col}</span>
        ))}
      </div>
      <svg viewBox="0 0 500 192" className="h-[195px] w-full rounded-lg">
        <ExamGridPattern id="grid_bp" />
        <rect width="500" height="192" fill="url(#grid_bp)" />

        {/* Vertical division guide */}
        <line x1={xDivs} y1="10" x2={xDivs} y2="182" stroke="var(--outline)" strokeWidth="1.2" strokeDasharray="4 4" />

        {/* Roots -> Trunks */}
        <line x1={xRoots} y1={yR[0]} x2={xTrunks} y2={yT[0]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xRoots} y1={yR[1]} x2={xTrunks} y2={yT[0]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xRoots} y1={yR[2]} x2={xTrunks} y2={yT[1]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xRoots} y1={yR[3]} x2={xTrunks} y2={yT[2]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xRoots} y1={yR[4]} x2={xTrunks} y2={yT[2]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />

        {/* Trunks -> Cords (Anterior solid primary, Posterior dashed tertiary) */}
        <line x1={xTrunks} y1={yT[0]} x2={xCords} y2={yC[0]} stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
        <line x1={xTrunks} y1={yT[0]} x2={xCords} y2={yC[1]} stroke="var(--tertiary)" strokeWidth="2.6" strokeDasharray="7 5" strokeLinecap="round" />
        <line x1={xTrunks} y1={yT[1]} x2={xCords} y2={yC[0]} stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
        <line x1={xTrunks} y1={yT[1]} x2={xCords} y2={yC[1]} stroke="var(--tertiary)" strokeWidth="2.6" strokeDasharray="7 5" strokeLinecap="round" />
        <line x1={xTrunks} y1={yT[2]} x2={xCords} y2={yC[2]} stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
        <line x1={xTrunks} y1={yT[2]} x2={xCords} y2={yC[1]} stroke="var(--tertiary)" strokeWidth="2.6" strokeDasharray="7 5" strokeLinecap="round" />

        {/* Cords -> Branches */}
        <line x1={xCords} y1={yC[0]} x2={xBranch} y2={yB[0]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xCords} y1={yC[0]} x2={xBranch} y2={yB[3]} stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" />
        <line x1={xCords} y1={yC[1]} x2={xBranch} y2={yB[1]} stroke="var(--tertiary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xCords} y1={yC[1]} x2={xBranch} y2={yB[2]} stroke="var(--tertiary)" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={xCords} y1={yC[2]} x2={xBranch} y2={yB[3]} stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" />
        <line x1={xCords} y1={yC[2]} x2={xBranch} y2={yB[4]} stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" />

        {/* Root nodes & labels */}
        {['C5', 'C6', 'C7', 'C8', 'T1'].map((r, i) => (
          <g key={r}>
            <circle cx={xRoots} cy={yR[i]} r="4.5" fill="var(--primary)" />
            <text x="12" y={yR[i] + 4} fontSize="11" fontWeight="700" fill="var(--fg)">
              {r}
            </text>
          </g>
        ))}

        {/* Erb's & Klumpke's lesion highlights */}
        <circle cx={xTrunks} cy={yT[0]} r="8.5" fill="none" stroke="var(--secondary)" strokeWidth="2.5" />
        <text x={xTrunks - 22} y="24" fontSize="11" fontWeight="700" fill="var(--secondary)">
          ★ Erb's
        </text>
        <circle cx={xTrunks} cy={yT[2]} r="8.5" fill="none" stroke="var(--secondary)" strokeWidth="2.5" />
        <text x={xTrunks - 30} y="176" fontSize="11" fontWeight="700" fill="var(--secondary)">
          ★ Klumpke's
        </text>

        {/* Cord nodes */}
        {yC.map((y, idx) => (
          <circle key={idx} cx={xCords} cy={y} r="4.5" fill="var(--fg)" />
        ))}

        {/* Terminal Branch labels */}
        {['Musc.', 'Axill.', 'Radial', 'Median', 'Ulnar'].map((br, i) => (
          <text key={br} x="438" y={yB[i] + 4} fontSize="11" fontWeight="700" fill="var(--fg)">
            {br}
          </text>
        ))}
      </svg>
      <DiagramLabelChips labels={spec.primaryLabels} />
    </div>
  );
};

export const CarpalTunnelSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="w-full">
    <svg viewBox="0 0 480 180" className="h-[180px] w-full rounded-lg">
      <ExamGridPattern id="grid_ct" />
      <rect width="480" height="180" fill="url(#grid_ct)" />

      {/* Carpal Bone U-arch */}
      <path
        d="M 110 56 Q 124 148 240 146 Q 356 148 370 56"
        fill="none"
        stroke="var(--fg)"
        strokeOpacity="0.78"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Flexor Retinaculum Roof */}
      <line x1="110" y1="54" x2="370" y2="54" stroke="var(--primary)" strokeWidth="7.5" strokeLinecap="round" />

      {/* Median Nerve */}
      <ellipse cx="240" cy="74" rx="26" ry="10" fill="var(--secondary)" />

      {/* 4 FDS + 4 FDP tendons */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={180 + i * 40} cy="100" r="8" fill="var(--primary)" fillOpacity="0.85" />
          <circle cx={180 + i * 40} cy="122" r="8" fill="var(--primary)" fillOpacity="0.52" />
        </g>
      ))}

      {/* FPL tendon */}
      <circle cx="144" cy="106" r="9" fill="var(--tertiary)" />

      <text x="240" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--primary)">
        Flexor Retinaculum (Roof)
      </text>
      <text x="382" y="76" fontSize="11" fontWeight="700" fill="var(--secondary)">
        Median Nerve (CTS)
      </text>
      <text x="64" y="110" fontSize="11" fontWeight="700" fill="var(--tertiary)">
        FPL
      </text>
      <text x="240" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--fg)">
        Carpal Bones Arch (Floor)
      </text>
    </svg>
    <DiagramLabelChips labels={spec.primaryLabels} />
  </div>
);

export const KneeJointSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const isUnhappy = spec.subVariant === 'UNHAPPY_TRIAD';
  return (
    <div className="w-full">
      <svg viewBox="0 0 480 185" className="h-[185px] w-full rounded-lg">
        <ExamGridPattern id="grid_knee" />
        <rect width="480" height="185" fill="url(#grid_knee)" />

        {/* Femur */}
        <rect
          x="170"
          y="24"
          width="140"
          height="58"
          rx="18"
          fill="var(--fg)"
          fillOpacity="0.12"
          stroke="var(--fg)"
          strokeOpacity="0.72"
          strokeWidth="3"
        />
        {/* Tibia */}
        <rect
          x="166"
          y="108"
          width="148"
          height="54"
          rx="12"
          fill="var(--fg)"
          fillOpacity="0.12"
          stroke="var(--fg)"
          strokeOpacity="0.72"
          strokeWidth="3"
        />

        {/* Menisci */}
        <ellipse cx="204" cy="95" rx="24" ry="6" fill={isUnhappy ? 'var(--secondary)' : 'var(--tertiary)'} />
        <ellipse cx="276" cy="95" rx="24" ry="6" fill="var(--primary)" fillOpacity="0.65" />

        {/* ACL & PCL */}
        <line
          x1="254"
          y1="76"
          x2="226"
          y2="112"
          stroke={isUnhappy ? 'var(--secondary)' : 'var(--primary)'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="226"
          y1="76"
          x2="254"
          y2="112"
          stroke="var(--fg)"
          strokeOpacity="0.55"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* MCL & LCL */}
        <line
          x1="158"
          y1="66"
          x2="158"
          y2="126"
          stroke={isUnhappy ? 'var(--secondary)' : 'var(--primary)'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1="322"
          y1="66"
          x2="322"
          y2="126"
          stroke="var(--primary)"
          strokeOpacity="0.7"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Impact arrow or Rotation Arc */}
        {isUnhappy ? (
          <g stroke="var(--secondary)" strokeWidth="4" strokeLinecap="round">
            <line x1="382" y1="95" x2="334" y2="95" />
            <line x1="346" y1="86" x2="334" y2="95" />
            <line x1="346" y1="104" x2="334" y2="95" />
          </g>
        ) : (
          <path
            d="M 192 20 A 58 22 0 0 1 288 20"
            fill="none"
            stroke="var(--secondary)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        <text x="240" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--fg)">
          Femur
        </text>
        <text x="240" y="140" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--fg)">
          Tibia
        </text>
        <text
          x="84"
          y="92"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={isUnhappy ? 'var(--secondary)' : 'var(--primary)'}
        >
          Medial (MCL ★)
        </text>
        <text x="415" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--secondary)">
          {isUnhappy ? '← Valgus Blow' : 'Screw-Home ↻'}
        </text>
      </svg>
      <DiagramLabelChips labels={spec.primaryLabels} />
    </div>
  );
};

export const ShoulderRotatorCuffSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => {
  const cx = 240;
  const cy = 98;
  const r = 42;
  const muscles = [
    { deg: 270, color: 'var(--secondary)' },
    { deg: 20, color: 'var(--primary)' },
    { deg: 65, color: 'var(--tertiary)' },
    { deg: 175, color: 'var(--secondary)' },
  ];

  return (
    <div className="w-full">
      <svg viewBox="0 0 480 180" className="h-[180px] w-full rounded-lg">
        <ExamGridPattern id="grid_sh" />
        <rect width="480" height="180" fill="url(#grid_sh)" />

        {/* Acromion roof */}
        <path
          d="M 178 44 A 66 30 0 0 1 302 44"
          fill="none"
          stroke="var(--fg)"
          strokeOpacity="0.7"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Humeral Head & Glenoid */}
        <circle cx={cx} cy={cy} r={r} fill="var(--primary)" fillOpacity="0.16" stroke="var(--primary)" strokeWidth="3.5" />
        <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="var(--fg)" strokeOpacity="0.48" strokeWidth="2.2" />

        {/* SITS Muscle vectors */}
        {muscles.map((m, idx) => {
          const rad = (m.deg * Math.PI) / 180;
          const x1 = cx + r * 1.06 * Math.cos(rad);
          const y1 = cy + r * 1.06 * Math.sin(rad);
          const x2 = cx + r * 1.82 * Math.cos(rad);
          const y2 = cy + r * 1.82 * Math.sin(rad);
          return (
            <g key={idx}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={m.color} strokeWidth="6" strokeLinecap="round" />
              <circle cx={x2} cy={y2} r="5.5" fill={m.color} />
            </g>
          );
        })}

        <text x="240" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--secondary)">
          S – Supraspinatus (Top)
        </text>
        <text x="82" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--secondary)">
          S – Subscapularis
        </text>
        <text x="82" y="111" textAnchor="middle" fontSize="10" fill="var(--fg-muted)">
          (Anterior)
        </text>
        <text x="398" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">
          I – Infraspinatus
        </text>
        <text x="398" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--tertiary)">
          T – Teres Minor
        </text>
        <text x="398" y="119" textAnchor="middle" fontSize="10" fill="var(--fg-muted)">
          (Posterior)
        </text>
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--fg)">
          Glenoid
        </text>
      </svg>
      <DiagramLabelChips labels={spec.primaryLabels} />
    </div>
  );
};

export const NeuralPathwaySchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="w-full">
    <svg viewBox="0 0 480 180" className="h-[180px] w-full rounded-lg">
      <ExamGridPattern id="grid_np" />
      <rect width="480" height="180" fill="url(#grid_np)" />

      {spec.subVariant === 'PAIN_GATE' ? (
        <>
          <rect x="184" y="28" width="112" height="44" rx="10" fill="var(--primary)" fillOpacity="0.18" stroke="var(--primary)" strokeWidth="2.8" />
          <rect x="184" y="104" width="112" height="44" rx="10" fill="var(--secondary)" fillOpacity="0.18" stroke="var(--secondary)" strokeWidth="2.8" />
          <line x1="60" y1="50" x2="184" y2="50" stroke="var(--primary)" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="126" x2="184" y2="126" stroke="var(--secondary)" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="126" y1="126" x2="184" y2="62" stroke="var(--secondary)" strokeWidth="3" strokeLinecap="round" />
          <line x1="240" y1="72" x2="240" y2="104" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
          <line x1="296" y1="126" x2="412" y2="82" stroke="var(--tertiary)" strokeWidth="4.5" strokeLinecap="round" />

          <text x="16" y="46" fontSize="11" fontWeight="700" fill="var(--primary)">Aβ (+)</text>
          <text x="16" y="60" fontSize="10" fontWeight="700" fill="var(--primary)">TENS</text>
          <text x="240" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--primary)">SG (GATE)</text>
          <text x="240" y="130" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--secondary)">T-Cell</text>
          <text x="16" y="122" fontSize="11" fontWeight="700" fill="var(--secondary)">Aδ / C</text>
          <text x="16" y="136" fontSize="10" fontWeight="700" fill="var(--secondary)">Pain (–)</text>
          <text x="418" y="84" fontSize="11.5" fontWeight="700" fill="var(--tertiary)">Brain →</text>
        </>
      ) : spec.subVariant === 'CORTICOSPINAL' ? (
        <>
          {[28, 70, 112, 154].map((y) => (
            <line key={y} x1="72" y1={y} x2="408" y2={y} stroke="var(--outline)" strokeWidth="1.2" />
          ))}
          <line x1="240" y1="14" x2="240" y2="168" stroke="var(--fg)" strokeOpacity="0.4" strokeWidth="1.8" strokeDasharray="6 6" />
          <line x1="150" y1="28" x2="150" y2="112" stroke="var(--primary)" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="150" y1="112" x2="330" y2="154" stroke="var(--secondary)" strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="112" x2="150" y2="154" stroke="var(--tertiary)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="28" r="6" fill="var(--primary)" />
          <circle cx="240" cy="133" r="7" fill="var(--secondary)" />
          <circle cx="330" cy="154" r="6" fill="var(--secondary)" />

          <text x="16" y="24" fontSize="11" fontWeight="700" fill="var(--primary)">Motor Cortex (UMN)</text>
          <text x="348" y="128" fontSize="11" fontWeight="700" fill="var(--secondary)">85% Cross</text>
          <text x="348" y="142" fontSize="10" fill="var(--secondary)">(Medulla)</text>
          <text x="342" y="170" fontSize="11" fontWeight="700" fill="var(--fg)">Lateral CST → LMN</text>
        </>
      ) : (
        <>
          <ellipse cx="240" cy="48" rx="68" ry="30" fill="var(--primary)" fillOpacity="0.2" stroke="var(--primary)" strokeWidth="3" />
          {[-24, 0, 24].map((dx) => (
            <g key={dx}>
              <circle cx={240 + dx} cy="56" r="6" fill="var(--secondary)" />
              <line x1={240 + dx} y1="84" x2={240 + dx} y2="112" stroke="var(--tertiary)" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <rect x="86" y="120" width="308" height="42" rx="12" fill="var(--primary)" fillOpacity="0.14" stroke="var(--fg)" strokeOpacity="0.7" strokeWidth="2.8" />
          <text x="240" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">Motor Axon (ACh)</text>
          <text x="340" y="102" fontSize="11" fontWeight="700" fill="var(--tertiary)">Synaptic Cleft</text>
          <text x="240" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--fg)">Motor End Plate (Nicotinic Receptors)</text>
        </>
      )}
    </svg>
    <DiagramLabelChips labels={spec.primaryLabels} />
  </div>
);

export const LeverBiomechanicsSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="w-full">
    <svg viewBox="0 0 480 170" className="h-[170px] w-full rounded-lg">
      <ExamGridPattern id="grid_lev" />
      <rect width="480" height="170" fill="url(#grid_lev)" />

      {spec.subVariant === 'CONVEX_CONCAVE' ? (
        <>
          <path d="M 184 42 A 54 64 0 0 1 184 138" fill="none" stroke="var(--fg)" strokeOpacity="0.75" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="252" cy="90" r="36" fill="var(--primary)" fillOpacity="0.18" stroke="var(--primary)" strokeWidth="3.5" />
          <line x1="308" y1="112" x2="308" y2="54" stroke="var(--primary)" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="308,44 301,58 315,58" fill="var(--primary)" />
          <line x1="252" y1="72" x2="252" y2="122" stroke="var(--secondary)" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="252,132 245,118 259,118" fill="var(--secondary)" />
          <text x="326" y="66" fontSize="12" fontWeight="700" fill="var(--primary)">Roll ↑</text>
          <text x="252" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--secondary)">Slide ↓</text>
        </>
      ) : spec.subVariant === 'COBB_ANGLE' ? (
        <>
          <path d="M 240 20 C 138 60, 342 110, 240 150" fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
          <line x1="124" y1="50" x2="352" y2="34" stroke="var(--secondary)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="124" y1="112" x2="352" y2="132" stroke="var(--secondary)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="306" y1="38" x2="352" y2="96" stroke="var(--tertiary)" strokeWidth="3" />
          <line x1="306" y1="128" x2="352" y2="74" stroke="var(--tertiary)" strokeWidth="3" />
          <text x="370" y="90" fontSize="12" fontWeight="700" fill="var(--tertiary)">Cobb Angle (θ)</text>
        </>
      ) : (
        <>
          <line x1="60" y1="98" x2="420" y2="98" stroke="var(--fg)" strokeWidth="6" strokeLinecap="round" />
          {/* Fulcrum */}
          <polygon
            points={
              spec.subVariant === 'HIP_LEVER'
                ? '176,102 158,132 194,132'
                : '216,102 198,132 234,132'
            }
            fill="var(--primary)"
          />
          {/* Effort Arrow */}
          <line x1="92" y1="92" x2="92" y2="42" stroke="var(--secondary)" strokeWidth="5" strokeLinecap="round" />
          <polygon points="92,32 84,46 100,46" fill="var(--secondary)" />
          {/* Load Arrow */}
          <line x1="346" y1="42" x2="346" y2="86" stroke="var(--tertiary)" strokeWidth="5" strokeLinecap="round" />
          <polygon points="346,94 338,80 354,80" fill="var(--tertiary)" />
          {/* Contralateral Cane */}
          {spec.subVariant === 'HIP_LEVER' && (
            <>
              <line x1="408" y1="146" x2="408" y2="108" stroke="var(--primary)" strokeWidth="4.5" strokeLinecap="round" />
              <polygon points="408,100 401,112 415,112" fill="var(--primary)" />
            </>
          )}
          <text x="92" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--secondary)">
            {spec.subVariant === 'HIP_LEVER' ? 'Glut. Medius (E)' : 'Effort (E)'}
          </text>
          <text x="346" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--tertiary)">
            {spec.subVariant === 'HIP_LEVER' ? 'Body Wt (L)' : 'Load (L)'}
          </text>
          <text
            x={spec.subVariant === 'HIP_LEVER' ? 176 : 216}
            y="152"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--primary)"
          >
            ▲ Fulcrum (F)
          </text>
        </>
      )}
    </svg>
    <DiagramLabelChips labels={spec.primaryLabels} />
  </div>
);

export const WaveformCurveSchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="w-full">
    <div className="relative">
      <svg viewBox="0 0 480 180" className="h-[180px] w-full rounded-lg">
        <ExamGridPattern id="grid_wf" />
        <rect width="480" height="180" fill="url(#grid_wf)" />

        {/* Axes */}
        <line x1="38" y1="18" x2="38" y2="152" stroke="var(--fg)" strokeWidth="2.5" />
        <line x1="38" y1="152" x2="460" y2="152" stroke="var(--fg)" strokeWidth="2.5" />

        {spec.subVariant === 'SD_CURVE' ? (
          <>
            <path d="M 64 74 Q 98 130 434 130" fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
            <path d="M 140 34 L 224 90 L 274 96 Q 332 120 434 120" fill="none" stroke="var(--tertiary)" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="249" cy="93" r="5.5" fill="var(--tertiary)" />
            <path d="M 274 26 Q 342 94 434 100" fill="none" stroke="var(--secondary)" strokeWidth="4" strokeLinecap="round" />
          </>
        ) : spec.subVariant === 'OXY_HB_CURVE' ? (
          <>
            <path d="M 38 152 C 114 144, 130 38, 426 26" fill="none" stroke="var(--primary)" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 38 152 C 180 146, 198 48, 434 34" fill="none" stroke="var(--secondary)" strokeWidth="3.8" strokeDasharray="8 6" strokeLinecap="round" />
          </>
        ) : spec.subVariant === 'SPIROMETRY_CURVE' ? (
          <>
            <path
              d="M 38 88 L 88 74 L 140 96 L 198 26 L 274 122 L 332 76 L 392 96 L 434 80"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="38" y1="126" x2="450" y2="126" stroke="var(--secondary)" strokeWidth="2.8" strokeDasharray="7 5" />
          </>
        ) : (
          <>
            <path
              d="M 38 102 L 88 102 Q 114 78 140 102 L 172 102 L 190 118 L 216 26 L 236 126 L 258 102 L 300 102 Q 342 64 384 102 L 440 102"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="216" cy="134" r="5" fill="var(--secondary)" />
            <circle cx="384" cy="134" r="5" fill="var(--tertiary)" />
          </>
        )}
      </svg>
      {spec.centerLabel && (
        <div className="absolute right-2.5 top-2 rounded-lg bg-[var(--secondary-container)] px-2.5 py-1 text-[10.5px] font-bold leading-tight text-[var(--on-secondary-container)] whitespace-pre-line">
          {spec.centerLabel}
        </div>
      )}
    </div>
    <DiagramLabelChips labels={spec.primaryLabels} />
  </div>
);

export const ElectrotherapyModalitySchematic: React.FC<{ spec: ExamDiagramSpec }> = ({ spec }) => (
  <div className="w-full">
    <div className="relative">
      <svg viewBox="0 0 480 170" className="h-[170px] w-full rounded-lg">
        <ExamGridPattern id="grid_el" />
        <rect width="480" height="170" fill="url(#grid_el)" />

        {spec.subVariant === 'IFT' ? (
          <>
            <line x1="98" y1="36" x2="382" y2="134" stroke="var(--primary)" strokeWidth="3.5" />
            <line x1="382" y1="36" x2="98" y2="134" stroke="var(--secondary)" strokeWidth="3.5" />
            {[
              [-14, 0],
              [14, 0],
              [0, -14],
              [0, 14],
            ].map(([dx, dy], i) => (
              <circle key={i} cx={240 + dx} cy={85 + dy} r="18" fill="var(--tertiary)" fillOpacity="0.36" />
            ))}
            <circle cx="240" cy="85" r="8" fill="var(--tertiary)" />
            <rect x="82" y="24" width="32" height="24" rx="5" fill="var(--primary)" />
            <rect x="366" y="122" width="32" height="24" rx="5" fill="var(--primary)" />
            <rect x="366" y="24" width="32" height="24" rx="5" fill="var(--secondary)" />
            <rect x="82" y="122" width="32" height="24" rx="5" fill="var(--secondary)" />
          </>
        ) : spec.subVariant === 'ULTRASOUND' ? (
          <>
            {[
              { color: 'var(--tertiary)', opacity: 0.22, label: 'Skin' },
              { color: 'var(--secondary)', opacity: 0.16, label: 'Fat' },
              { color: 'var(--primary)', opacity: 0.18, label: 'Muscle' },
              { color: 'var(--fg)', opacity: 0.14, label: 'Bone' },
            ].map((layer, idx) => (
              <g key={layer.label}>
                <rect
                  x="24"
                  y={32 + idx * 32}
                  width="432"
                  height="29"
                  rx="4"
                  fill={layer.color}
                  fillOpacity={layer.opacity}
                />
                <text x="36" y={51 + idx * 32} fontSize="10.5" fontWeight="600" fill="var(--fg-muted)">
                  {layer.label}
                </text>
              </g>
            ))}
            <rect x="194" y="8" width="92" height="20" rx="5" fill="var(--fg)" />
            <line x1="216" y1="28" x2="216" y2="90" stroke="var(--secondary)" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="264" y1="28" x2="264" y2="148" stroke="var(--primary)" strokeWidth="5.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="240" cy="85" rx="64" ry="42" fill="var(--primary)" fillOpacity="0.18" stroke="var(--primary)" strokeWidth="3" />
            <rect x="120" y="42" width="18" height="86" rx="6" fill="var(--secondary)" />
            <rect x="342" y="42" width="18" height="86" rx="6" fill="var(--secondary)" />
            {[-24, 0, 24].map((dy) => (
              <line
                key={dy}
                x1="142"
                y1={85 + dy}
                x2="338"
                y2={85 + dy}
                stroke="var(--tertiary)"
                strokeWidth="2.8"
                strokeDasharray="8 5"
              />
            ))}
          </>
        )}
      </svg>
      {spec.centerLabel && (
        <div className="absolute bottom-2 right-2.5 text-right text-[10.5px] font-bold leading-tight text-[var(--fg)] whitespace-pre-line">
          {spec.centerLabel}
        </div>
      )}
    </div>
    <DiagramLabelChips labels={spec.primaryLabels} />
  </div>
);
