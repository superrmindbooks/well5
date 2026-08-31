// Renders the "Wellness universe, connected" diagram: nodes ringed around
// Wellnaq, with particles continuously flowing inward along curved paths.
// On desktop the layout is a wide horizontal ellipse so it fills the full
// width of the page; on mobile it stays closer to a circle. The viewBox
// margins are computed from the actual longest label so no pill is ever
// clipped at the edges, regardless of screen size.
(function () {
  const target = document.getElementById('ecosystem-svg-target');
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const travelNodes = ['Travellers', 'Hotels', 'Resorts', 'Airlines', 'Travel Companies', 'Destinations'];
  const wellnessNodes = ['Spa', 'Fitness', 'Nutrition', 'Sleep', 'Recovery', 'Mindfulness', 'Nature', 'Practitioners'];
  const nodes = travelNodes.map(n => ({ label: n, kind: 'travel' }))
    .concat(wellnessNodes.map(n => ({ label: n, kind: 'wellness' })));

  const isMobile = window.innerWidth < 640;

  const colors = {
    travel: { dot: '#2F41DD', ring: '#B9C2F5', text: '#2A2C31', stroke: 'none' },
    wellness: { dot: '#8FB84B', ring: '#E3F5B4', text: '#2A2C31', stroke: '#8FB84B' }
  };

  const fontSize = isMobile ? 13 : 17;
  const pillPadX = isMobile ? 12 : 18;
  const pillPadY = isMobile ? 9 : 13;
  const CHAR_W = 0.60; // approx average glyph width for Inter 600 at 1em

  function textWidth(label) {
    return label.length * fontSize * CHAR_W + pillPadX * 2;
  }
  const maxLabelWidth = Math.max(...nodes.map(n => textWidth(n.label)));

  const nodeGap = isMobile ? 20 : 26; // distance from node dot to its label pill
  const outerMargin = maxLabelWidth + nodeGap + (isMobile ? 34 : 32);

  // Ellipse radii sized so radius + outerMargin always fits inside the viewBox.
  const radiusX = isMobile ? 220 : 760;
  const radiusY = isMobile ? 300 : 250;
  const vbW = Math.round((radiusX + outerMargin) * 2);
  const vbH = Math.round((radiusY + outerMargin * 0.62) * 2);
  const cx = vbW / 2, cy = vbH / 2;
  const centerRX = isMobile ? 60 : 100;
  const centerRY = isMobile ? 60 : 82;

  let paths = '';
  let particles = '';
  let dots = '';
  let labels = '';

  nodes.forEach((node, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + radiusX * Math.cos(angle);
    const y = cy + radiusY * Math.sin(angle);

    const midAngle = angle - 0.04;
    const mx = cx + radiusX * 0.52 * Math.cos(midAngle);
    const my = cy + radiusY * 0.52 * Math.sin(midAngle);

    const pathId = `eco-path-${i}`;
    const c = colors[node.kind];
    const d = `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${cx} ${cy}`;
    paths += `<path id="${pathId}" d="${d}" fill="none" stroke="${c.ring}" stroke-width="1.3" opacity="0.6"/>`;

    if (!prefersReduced) {
      const dur = 3.4 + (i % 4) * 0.3;
      const particleCount = 2;
      for (let p = 0; p < particleCount; p++) {
        const begin = ((i * 0.18) + p * (dur / particleCount)).toFixed(2);
        particles += `
          <circle r="${isMobile ? 3 : 4.4}" fill="${c.dot}" ${c.stroke !== 'none' ? `stroke="${c.stroke}" stroke-width="1"` : ''}>
            <animateMotion dur="${dur}s" repeatCount="indefinite" begin="${begin}s" rotate="auto">
              <mpath href="#${pathId}"/>
            </animateMotion>
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="${dur}s" repeatCount="indefinite" begin="${begin}s"/>
          </circle>`;
      }
    }

    // Anchor + offset direction of the label relative to its node.
    const cosA = Math.cos(angle), sinA = Math.sin(angle);
    const anchor = cosA > 0.18 ? 'start' : cosA < -0.18 ? 'end' : 'middle';
    const labelCx = x + cosA * nodeGap * 1.6;
    const labelCy = y + sinA * nodeGap * 1.1;

    const tw = textWidth(node.label);
    const pillH = fontSize + pillPadY * 2;
    const pillX = anchor === 'end' ? labelCx - tw : anchor === 'middle' ? labelCx - tw / 2 : labelCx;
    // Inset the text within the pill by pillPadX on whichever side it grows from,
    // so padding reads as even on both sides rather than piling up on one edge.
    const textX = anchor === 'end' ? labelCx - pillPadX : anchor === 'start' ? labelCx + pillPadX : labelCx;
    const textBaselineY = labelCy + fontSize * 0.345; // manual centring (more reliable across renderers than dominant-baseline)

    dots += `<circle class="eco-node-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isMobile ? 5.5 : 7.5}" fill="${c.dot}" stroke="${c.stroke}" stroke-width="${c.stroke === 'none' ? 0 : 1.8}"/>`;
    labels += `
      <g>
        <rect class="eco-node-pill" x="${pillX.toFixed(1)}" y="${(labelCy - pillH / 2).toFixed(1)}" width="${tw.toFixed(1)}" height="${pillH.toFixed(1)}" rx="${(pillH / 2).toFixed(1)}"/>
        <text class="eco-node-label" x="${textX.toFixed(1)}" y="${textBaselineY.toFixed(1)}" text-anchor="${anchor}" font-size="${fontSize}" fill="${c.text}">${node.label}</text>
      </g>`;
  });

  const svg = `
  <svg viewBox="0 0 ${vbW} ${vbH}" width="${vbW}" height="${vbH}" role="img" preserveAspectRatio="xMidYMid meet"
       aria-label="Diagram showing Wellnaq at the centre of a connected network. Travel and hospitality nodes — travellers, hotels, resorts, airlines, travel companies and destinations — and wellness nodes — spa, fitness, nutrition, sleep, recovery, mindfulness, nature and practitioners — sit around the edge, each with a line flowing inward to Wellnaq.">
    <g>${paths}</g>
    <g>${particles}</g>
    <ellipse class="eco-center-glow" cx="${cx}" cy="${cy}" rx="${centerRX + (isMobile ? 18 : 28)}" ry="${centerRY + (isMobile ? 18 : 24)}" fill="#CCF179" opacity="0.45"/>
    <g>${dots}</g>
    <g>${labels}</g>
    <ellipse cx="${cx}" cy="${cy}" rx="${centerRX}" ry="${centerRY}" fill="#2F41DD"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${centerRX + 10}" ry="${centerRY + 9}" fill="none" stroke="#CCF179" stroke-width="1.8" opacity="0.75"/>
    <text x="${cx}" y="${cy + (isMobile ? 6 : 8)}" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${isMobile ? 16 : 23}" fill="#FFFFFF" letter-spacing="0">WELLNAQ</text>
  </svg>`;

  target.innerHTML = `<div class="eco-canvas">${svg}</div>`;

  const legend = document.createElement('div');
  legend.className = 'eco-legend';
  legend.innerHTML = `
    <span class="eco-legend-item"><span class="eco-legend-swatch" style="background:#2F41DD;"></span>Travel &amp; hospitality</span>
    <span class="eco-legend-item"><span class="eco-legend-swatch" style="background:#CCF179; border:1px solid #8FB84B;"></span>Wellness</span>`;
  target.parentElement.insertBefore(legend, target.nextSibling);
})();
