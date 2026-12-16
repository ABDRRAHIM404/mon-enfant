import { growthPoints, type GrowthObservation } from "@/lib/clinical/growth";
import { formatDateFr } from "@/lib/dates";
export function GrowthChart({
  entries,
  field,
  label,
  unit,
}: {
  entries: GrowthObservation[];
  field: string;
  label: string;
  unit: string;
}) {
  const points = growthPoints(entries, field);
  if (!points.length)
    return (
      <section className="panel">
        <h2>{label}</h2>
        <p className="muted">
          Aucune mesure active à date exacte sur cette page.
        </p>
      </section>
    );
  const times = points.map((p) => Date.parse(`${p.date}T00:00:00Z`));
  const min = times[0],
    max = times[times.length - 1];
  const ceiling = Math.max(...points.map((p) => p.value)) * 1.1;
  const x = (i: number) =>
    max === min ? 270 : 44 + ((times[i] - min) / (max - min)) * 450;
  const y = (value: number) => 165 - (value / ceiling) * 145;
  return (
    <section className="panel">
      <h2>
        {label} ({unit})
      </h2>
      <svg
        viewBox="0 0 520 200"
        role="img"
        aria-labelledby={`chart-${field}`}
        className="growth-chart"
      >
        <title id={`chart-${field}`}>
          {`${label}, valeurs enregistrées à date exacte sur cette page. Le tableau ci-dessous donne chaque valeur et sa provenance.`}
        </title>
        <line x1="44" y1="20" x2="44" y2="165" stroke="currentColor" />
        <line x1="44" y1="165" x2="500" y2="165" stroke="currentColor" />
        <text x="4" y="24" fontSize="11">
          {ceiling.toFixed(1)}
        </text>
        <text x="20" y="165" fontSize="11">
          0
        </text>
        {points.map((p, i) =>
          p.confirmed ? (
            <circle
              key={`${p.date}-${i}`}
              cx={x(i)}
              cy={y(p.value)}
              r={5}
              fill="#126b5c"
            >
              <title>
                {`${formatDateFr(p.date) ?? p.date} : ${p.value} ${unit}, source contrôlée`}
              </title>
            </circle>
          ) : (
            // Diamond, not colour alone, for unconfirmed sources.
            <rect
              key={`${p.date}-${i}`}
              x={x(i) - 5}
              y={y(p.value) - 5}
              width={10}
              height={10}
              transform={`rotate(45 ${x(i)} ${y(p.value)})`}
              fill="#fff"
              stroke="#8a5a1d"
              strokeWidth={2}
            >
              <title>
                {`${formatDateFr(p.date) ?? p.date} : ${p.value} ${unit}, source non confirmée`}
              </title>
            </rect>
          ),
        )}
        <text x="44" y="190" fontSize="11">
          {formatDateFr(points[0].date) ?? points[0].date}
        </text>
        <text x="500" y="190" textAnchor="end" fontSize="11">
          {formatDateFr(points[points.length - 1].date) ??
            points[points.length - 1].date}
        </text>
      </svg>
      <p className="growth-chart-legend">
        <span aria-hidden="true">●</span> Source contrôlée{" "}
        <span aria-hidden="true">◆</span> Source non confirmée
      </p>
      <details className="growth-chart-table">
        <summary>Voir les valeurs du graphique</summary>
        <table>
          <caption className="sr-only">
            {label} ({unit}), valeurs par date
          </caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">
                {label} ({unit})
              </th>
              <th scope="col">Source</th>
            </tr>
          </thead>
          <tbody>
            {points.map((p, i) => (
              <tr key={`${p.date}-${i}`}>
                <td>{formatDateFr(p.date) ?? p.date}</td>
                <td>{p.value}</td>
                <td>{p.confirmed ? "Contrôlée" : "Non confirmée"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="fine">
        Valeurs brutes uniquement ; aucun percentile ni seuil diagnostique. Les
        dates inconnues/estimées figurent dans l’historique.
      </p>
    </section>
  );
}
