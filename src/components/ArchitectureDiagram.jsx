import PropTypes from 'prop-types';

const WIDE = { across: 1000, lanes: 400, box: 150, font: 17 };
const TALL = { lanes: 380, layer: 98, box: 54, font: 13.5 };

const STYLES = {
  main: 'fill-accent-strong stroke-accent',
  data: 'fill-page stroke-[#6cd0ff]',
  queue: 'fill-page stroke-[#ffc83d]',
  box: 'fill-raised stroke-line',
};

/** Dibuja un esquema por capas: de izquierda a derecha o, con `tall`, de arriba abajo. */
function ArchitectureDiagram({ item, language, tall = false, animated = false }) {
  const { lanes, font } = tall ? TALL : WIDE;
  const top = item.groups ? 24 : 6; // sitio para los nombres de los grupos
  const across = tall ? item.layers * TALL.layer - (TALL.layer - TALL.box) + top + 14 : WIDE.across;
  const width = tall ? lanes : across;
  const height = tall ? across : lanes + top + 10;
  const pitch = tall ? TALL.layer : (WIDE.across - WIDE.box - 24) / (item.layers - 1);
  const size = tall ? TALL.box : WIDE.box;

  // Rectángulo a partir de capa y posición; en vertical se intercambian los ejes
  const rect = (from, to, start, end, pad = 0) => {
    const main = [(tall ? top : 12) + from * pitch - pad, (to - from) * pitch + size + pad * 2];
    const cross = [start * lanes + (tall ? 0 : top), (end - start) * lanes];
    return tall ? { x: cross[0], y: main[0], width: cross[1], height: main[1] } : { x: main[0], y: cross[0], width: main[1], height: cross[1] };
  };

  const nodes = Object.fromEntries(
    item.nodes.map(([id, layer, position, span, label, kind = 'box']) => {
      let box = rect(layer, layer, position - span / 2, position + span / 2);
      // En horizontal las cajas normales no necesitan ocupar todo su hueco
      if (!tall && span < 0.9) {
        const tallness = Math.min(box.height, 76);
        box = { ...box, y: box.y + (box.height - tallness) / 2, height: tallness };
      }
      return [id, { id, layer, box, label, kind }];
    }),
  );

  const path = ([from, to, mode]) => {
    const a = nodes[from];
    const b = nodes[to];
    const mid = ({ box }) => [box.x + box.width / 2, box.y + box.height / 2];
    let [ax, ay] = mid(a);
    let [bx, by] = mid(b);
    if (a.layer === b.layer) {
      // Conexión lateral dentro de la misma capa (de la última a la anterior)
      return tall ? `M${a.box.x} ${ay}H${b.box.x + b.box.width}` : `M${ax} ${a.box.y}V${b.box.y + b.box.height}`;
    }
    if (tall) {
      ay = a.box.y + a.box.height;
      by = b.box.y;
      if (mode === 'straight') ax = bx = a.box.width < b.box.width ? ax : bx;
      const half = (ay + by) / 2;
      return `M${ax} ${ay}C${ax} ${half} ${bx} ${half} ${bx} ${by}`;
    }
    ax = a.box.x + a.box.width;
    bx = b.box.x;
    if (mode === 'straight') ay = by = a.box.height < b.box.height ? ay : by;
    const half = (ax + bx) / 2;
    return `M${ax} ${ay}C${half} ${ay} ${half} ${by} ${bx} ${by}`;
  };

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block w-full h-auto" role="img" aria-label={item.title[language]}>
      {item.groups?.map(([label, from, to, start, end]) => {
        const box = rect(from, to, start, end, tall ? 9 : 11);
        return (
          <g key={label.es}>
            <rect {...box} rx="14" className="fill-surface stroke-line" strokeDasharray="6 5" />
            <text x={box.x + (tall ? 4 : 6)} y={box.y - 6} fontSize={tall ? 12 : 15} className="fill-muted">{label[language]}</text>
          </g>
        );
      })}
      {item.edges.map((edge) => {
        const d = path(edge);
        const dashed = edge[2] === 'dashed';
        return (
          <g key={`${edge[0]}-${edge[1]}`} fill="none" strokeLinecap="round">
            <path d={d} className="stroke-[#56627a]" strokeWidth="2" strokeDasharray={dashed ? '2 7' : undefined} />
            {!dashed && <path d={d} className={`stroke-accent-soft ${animated ? 'diagram-flow' : 'opacity-0'}`} strokeWidth="3.5" strokeDasharray="1 27" />}
          </g>
        );
      })}
      {Object.values(nodes).map(({ id, box, label, kind }) => {
        const lines = label[language].split('|');
        // La letra encoge un poco si la palabra no cabe en la caja
        const letters = Math.min(font, (box.width - 10) / (Math.max(...lines.map((line) => line.length)) * 0.62));
        const x = box.x + box.width / 2;
        const y = box.y + box.height / 2 - ((lines.length - 1) * font * 1.2) / 2 + font * 0.35;
        return (
          <g key={id}>
            <rect {...box} rx={kind === 'data' ? 22 : 10} strokeWidth="1.5" className={STYLES[kind]} />
            {lines.map((line, index) => (
              <text key={line} x={x} y={y + index * font * 1.2} textAnchor="middle" fontSize={letters} className={`font-semibold ${kind === 'main' ? 'fill-white' : 'fill-ink'}`}>{line}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

ArchitectureDiagram.propTypes = {
  item: PropTypes.object.isRequired,
  language: PropTypes.oneOf(['es', 'en']).isRequired,
  tall: PropTypes.bool,
  animated: PropTypes.bool,
};

export default ArchitectureDiagram;
