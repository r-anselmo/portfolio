/** Um desenho por etapa, que se monta quando o cartão entra na tela. */
export function StepGlyph({ step }: { step: number }) {
  return (
    <svg className={`gl g${step}`} viewBox="0 0 96 64" aria-hidden="true">
      {step === 0 &&
        [56, 42, 26, 14].map((h, i) => (
          <rect
            key={h}
            x={4 + i * 23}
            y={60 - h}
            width={16}
            height={h}
            rx={4}
            style={{ transitionDelay: `${200 + i * 110}ms` }}
          />
        ))}
      {step === 1 && (
        <>
          <path
            className="b1"
            d="M12 4h40a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H20L8 40V12"
          />
          <path
            className="b2"
            d="M44 38h36a8 8 0 0 1 8 8v16l-10-6H44a8 8 0 0 1-8-8"
          />
          {[22, 34, 46].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={18}
              r={3}
              style={{ animationDelay: `${i * 160}ms` }}
            />
          ))}
        </>
      )}
      {step === 2 && (
        <>
          <rect className="tr" x={4} y={14} width={88} height={36} rx={18} />
          <circle className="kn" cx={22} cy={32} r={13} />
          <text x={22} y={37}>
            A
          </text>
          <text x={74} y={37}>
            B
          </text>
        </>
      )}
      {step === 3 && (
        <>
          <path
            className="ln"
            pathLength={1}
            d="M4 56 26 40l16 8 24-28 8 4L92 6"
          />
          <circle className="end" cx={92} cy={6} r={4} />
        </>
      )}
    </svg>
  );
}
