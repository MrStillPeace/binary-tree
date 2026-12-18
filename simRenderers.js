/* ==========================================================================
   simRenderers.js — Mesin Renderer SVG 60fps untuk MLL Studio & Graph Studio
   ========================================================================== */

window.SimRenderers = (function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs, textContent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
      }
    }
    if (textContent !== undefined) node.textContent = String(textContent);
    return node;
  }

  function clearEl(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function stateColors(state, defaultFill, defaultStroke) {
    switch (state) {
      case 'active':       return { fill: '#e0f2fe', stroke: '#0284c7', sw: 3.2 };
      case 'compare':      return { fill: '#fef3c7', stroke: '#f59e0b', sw: 3.2 };
      case 'found':        return { fill: '#d1fae5', stroke: '#10b981', sw: 3.4 };
      case 'targetDelete': return { fill: '#ffe4e6', stroke: '#e11d48', sw: 3.4 };
      default:             return { fill: defaultFill, stroke: defaultStroke, sw: 2.4 };
    }
  }

  function drawBubble(parent, bubble) {
    if (!bubble) return;
    const tones = {
      info:    { bg: '#eef2ff', stroke: '#6366f1', fg: '#3730a3' },
      success: { bg: '#d1fae5', stroke: '#10b981', fg: '#065f46' },
      danger:  { bg: '#ffe4e6', stroke: '#f43f5e', fg: '#9f1239' }
    };
    const pal = tones[bubble.tone || 'info'];
    const w = Math.max(190, bubble.text.length * 7.2 + 28);
    const h = 32;
    const bx = Math.max(w / 2 + 14, Math.min(800 - w / 2 - 14, bubble.x));
    const by = Math.max(24, Math.min(426, bubble.y));

    const g = svgEl('g', { class: 'bubble-group' });
    g.appendChild(svgEl('rect', {
      x: bx - w / 2, y: by - h / 2, width: w, height: h, rx: 14,
      fill: pal.bg, stroke: pal.stroke, 'stroke-width': 2.2, filter: 'url(#nodeShadow)'
    }));
    g.appendChild(svgEl('text', {
      x: bx, y: by + 4.5, 'text-anchor': 'middle',
      'font-family': 'Nunito, sans-serif', 'font-size': 12.5, 'font-weight': 800, fill: pal.fg
    }, bubble.text));
    parent.appendChild(g);
  }

  function drawPointerPill(parent, x, y, label, color, dir) {
    const g = svgEl('g', { class: 'bubble-group' });
    const py = dir === 'down' ? y - 34 : y + 14;
    g.appendChild(svgEl('rect', {
      x: x - 22, y: py, width: 44, height: 22, rx: 11,
      fill: color, filter: 'url(#nodeShadow)'
    }));
    g.appendChild(svgEl('text', {
      x, y: py + 15, 'text-anchor': 'middle',
      'font-family': 'JetBrains Mono, monospace', 'font-size': 12, 'font-weight': 700, fill: '#ffffff'
    }, label));
    if (dir === 'down') {
      g.appendChild(svgEl('line', {
        x1: x, y1: py + 22, x2: x, y2: y - 2,
        stroke: color, 'stroke-width': 2.5, 'marker-end': 'url(#simArrDark)'
      }));
    } else {
      g.appendChild(svgEl('line', {
        x1: x, y1: py, x2: x, y2: y + 2,
        stroke: color, 'stroke-width': 2.5, 'marker-end': 'url(#simArrDark)'
      }));
    }
    parent.appendChild(g);
  }

  // =========================================================================
  // 1. RENDERER MLL STUDIO (1-to-N & M-to-N)
  // =========================================================================
  function renderMllCanvas(layerRoot, scene) {
    clearEl(layerRoot);
    if (!scene || !scene.variant) return;

    if (scene.variant === '1ton') {
      // Title pill
      const titleG = svgEl('g');
      titleG.appendChild(svgEl('rect', {
        x: 16, y: 12, width: 256, height: 28, rx: 14,
        fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.8
      }));
      titleG.appendChild(svgEl('text', {
        x: 144, y: 30, 'text-anchor': 'middle',
        'font-family': 'Nunito, sans-serif', 'font-size': 12, 'font-weight': 800, fill: '#5b21b6'
      }, 'Relasi 1-to-N: Student (L1) → Class (L2)'));
      layerRoot.appendChild(titleG);

      // L1 Header
      layerRoot.appendChild(svgEl('rect', { x: 24, y: 86, width: 46, height: 34, rx: 10, fill: '#ffedd5', stroke: '#ea580c', 'stroke-width': 2.2 }));
      layerRoot.appendChild(svgEl('text', { x: 47, y: 108, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#9a3412' }, 'L1'));
      layerRoot.appendChild(svgEl('line', { x1: 70, y1: 103, x2: 112, y2: 103, stroke: '#ea580c', 'stroke-width': 2.6, 'marker-end': 'url(#simArrOrange)' }));

      // L2 Header
      layerRoot.appendChild(svgEl('rect', { x: 24, y: 304, width: 46, height: 34, rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.2 }));
      layerRoot.appendChild(svgEl('text', { x: 47, y: 326, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#075985' }, 'L2'));
      layerRoot.appendChild(svgEl('line', { x1: 70, y1: 321, x2: 112, y2: 321, stroke: '#0284c7', 'stroke-width': 2.6, 'marker-end': 'url(#simArrBlue)' }));

      const classPos = {};
      scene.classes.forEach((cls, idx) => {
        const x = 118 + idx * 175;
        const y = 298;
        classPos[cls.id] = { x: x + 52, y };
        const pal = stateColors(cls.state, '#e0f2fe', '#0284c7');

        const g = svgEl('g', { transform: `translate(${x}, ${y})` });
        g.appendChild(svgEl('rect', { width: 108, height: 46, rx: 11, fill: pal.fill, stroke: pal.stroke, 'stroke-width': pal.sw, filter: 'url(#nodeShadow)' }));
        g.appendChild(svgEl('line', { x1: 74, y1: 0, x2: 74, y2: 46, stroke: '#7dd3fc', 'stroke-width': 1.8 }));
        g.appendChild(svgEl('text', { x: 37, y: 28, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 19, 'font-weight': 700, fill: '#0f172a' }, cls.id));
        if (idx < scene.classes.length - 1) {
          g.appendChild(svgEl('circle', { cx: 91, cy: 23, r: 5, fill: '#0284c7' }));
          layerRoot.appendChild(svgEl('line', { x1: x + 108, y1: y + 23, x2: x + 170, y2: y + 23, stroke: '#0284c7', 'stroke-width': 2.6, 'marker-end': 'url(#simArrBlue)' }));
        } else {
          g.appendChild(svgEl('text', { x: 91, y: 28, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 700, fill: '#dc2626' }, '/'));
        }
        layerRoot.appendChild(g);

        if (scene.ptrQ === cls.id) {
          drawPointerPill(layerRoot, x + 54, y + 52, 'Q', '#0284c7', 'up');
        }
      });

      scene.students.forEach((stu, idx) => {
        const x = 118 + idx * 165;
        const y = 80;
        const pal = stateColors(stu.state, '#fff7ed', '#ea580c');

        const g = svgEl('g', { transform: `translate(${x}, ${y})` });
        g.appendChild(svgEl('rect', { width: 124, height: 46, rx: 11, fill: pal.fill, stroke: pal.stroke, 'stroke-width': pal.sw, filter: 'url(#nodeShadow)' }));
        g.appendChild(svgEl('rect', { x: 56, y: 0, width: 34, height: 46, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.6 }));
        g.appendChild(svgEl('line', { x1: 90, y1: 0, x2: 90, y2: 46, stroke: '#fdba74', 'stroke-width': 1.8 }));
        g.appendChild(svgEl('text', { x: 28, y: 28, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 19, 'font-weight': 700, fill: '#9a3412' }, stu.id));

        // Slot nextClass
        if (stu.nextClass && classPos[stu.nextClass]) {
          g.appendChild(svgEl('circle', { cx: 73, cy: 23, r: 5, fill: '#0284c7' }));
          const tgt = classPos[stu.nextClass];
          layerRoot.appendChild(svgEl('path', {
            d: `M ${x + 73} ${y + 46} C ${x + 73} ${y + 135}, ${tgt.x} ${tgt.y - 90}, ${tgt.x} ${tgt.y - 5}`,
            fill: 'none', stroke: '#0284c7', 'stroke-width': 3, 'marker-end': 'url(#simArrBlue)'
          }));
        } else {
          g.appendChild(svgEl('text', { x: 73, y: 28, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 700, fill: '#dc2626' }, '/'));
        }

        // Slot next
        if (idx < scene.students.length - 1) {
          g.appendChild(svgEl('circle', { cx: 107, cy: 23, r: 4.5, fill: '#ea580c' }));
          layerRoot.appendChild(svgEl('line', { x1: x + 124, y1: y + 23, x2: x + 160, y2: y + 23, stroke: '#ea580c', 'stroke-width': 2.6, 'marker-end': 'url(#simArrOrange)' }));
        } else {
          g.appendChild(svgEl('text', { x: 107, y: 28, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 14, 'font-weight': 700, fill: '#dc2626' }, '/'));
        }

        layerRoot.appendChild(g);

        if (scene.ptrP === stu.id) {
          drawPointerPill(layerRoot, x + 44, y - 4, 'P', '#7c3aed', 'down');
        }
      });

      drawBubble(layerRoot, scene.bubble);
      return;
    }

    // --- M-to-N Scene (Student -> Child List Course + Master L2) ---
    const titleG = svgEl('g');
    titleG.appendChild(svgEl('rect', {
      x: 16, y: 10, width: 292, height: 26, rx: 13,
      fill: '#fdf2f8', stroke: '#f9a8d4', 'stroke-width': 1.8
    }));
    titleG.appendChild(svgEl('text', {
      x: 162, y: 27, 'text-anchor': 'middle',
      'font-family': 'Nunito, sans-serif', 'font-size': 11.5, 'font-weight': 800, fill: '#9d174d'
    }, 'Relasi M-to-N: Student (M1) + Child Course & Master (L2)'));
    layerRoot.appendChild(titleG);

    // M1 Header
    layerRoot.appendChild(svgEl('rect', { x: 20, y: 98, width: 46, height: 32, rx: 9, fill: '#ffedd5', stroke: '#ea580c', 'stroke-width': 2.2 }));
    layerRoot.appendChild(svgEl('text', { x: 43, y: 118, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 12.5, 'font-weight': 700, fill: '#9a3412' }, 'M1'));
    layerRoot.appendChild(svgEl('line', { x1: 66, y1: 114, x2: 104, y2: 114, stroke: '#ea580c', 'stroke-width': 2.4, 'marker-end': 'url(#simArrOrange)' }));

    // Students + Child Lists
    scene.students.forEach((stu, idx) => {
      const x = 110 + idx * 165;
      const y = 94;
      const pal = stateColors(stu.state, '#fff7ed', '#ea580c');

      const g = svgEl('g', { transform: `translate(${x}, ${y})` });
      g.appendChild(svgEl('rect', { width: 122, height: 40, rx: 10, fill: pal.fill, stroke: pal.stroke, 'stroke-width': pal.sw, filter: 'url(#nodeShadow)' }));
      g.appendChild(svgEl('rect', { x: 54, y: 0, width: 34, height: 40, fill: '#fce7f3', stroke: '#db2777', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('text', { x: 27, y: 25, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 17.5, 'font-weight': 700, fill: '#9a3412' }, stu.id));

      if (stu.courses.length > 0) {
        g.appendChild(svgEl('circle', { cx: 71, cy: 20, r: 4.5, fill: '#db2777' }));
        layerRoot.appendChild(svgEl('line', { x1: x + 71, y1: y + 40, x2: x + 71, y2: y + 66, stroke: '#db2777', 'stroke-width': 2.5, 'marker-end': 'url(#simArrPink)' }));
      } else {
        g.appendChild(svgEl('text', { x: 71, y: 25, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#94a3b8' }, '/'));
      }

      if (idx < scene.students.length - 1) {
        g.appendChild(svgEl('circle', { cx: 105, cy: 20, r: 4.5, fill: '#ea580c' }));
        layerRoot.appendChild(svgEl('line', { x1: x + 122, y1: y + 20, x2: x + 160, y2: y + 20, stroke: '#ea580c', 'stroke-width': 2.5, 'marker-end': 'url(#simArrOrange)' }));
      } else {
        g.appendChild(svgEl('text', { x: 105, y: 25, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#dc2626' }, '/'));
      }
      layerRoot.appendChild(g);

      if (scene.ptrP === stu.id) {
        drawPointerPill(layerRoot, x + 36, y - 4, 'P', '#7c3aed', 'down');
      }

      // Render Child List vertical chain
      stu.courses.forEach((crs, cIdx) => {
        const cy = y + 66 + cIdx * 52;
        const cx = x + 22;
        const cPal = stateColors(crs.state, '#fce7f3', '#db2777');
        const cg = svgEl('g', { transform: `translate(${cx}, ${cy})` });
        cg.appendChild(svgEl('rect', { width: 96, height: 32, rx: 9, fill: cPal.fill, stroke: cPal.stroke, 'stroke-width': cPal.sw, filter: 'url(#nodeShadow)' }));
        cg.appendChild(svgEl('line', { x1: 64, y1: 0, x2: 64, y2: 32, stroke: '#f9a8d4', 'stroke-width': 1.6 }));
        cg.appendChild(svgEl('text', { x: 32, y: 21, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 15.5, 'font-weight': 700, fill: '#9d174d' }, crs.id));

        if (cIdx < stu.courses.length - 1) {
          cg.appendChild(svgEl('circle', { cx: 80, cy: 16, r: 4, fill: '#db2777' }));
          layerRoot.appendChild(svgEl('line', { x1: cx + 80, y1: cy + 32, x2: cx + 80, y2: cy + 48, stroke: '#db2777', 'stroke-width': 2.4, 'marker-end': 'url(#simArrPink)' }));
        } else {
          cg.appendChild(svgEl('text', { x: 80, y: 21, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#dc2626' }, '/'));
        }
        layerRoot.appendChild(cg);
      });
    });

    // Master List L2 (bottom)
    layerRoot.appendChild(svgEl('rect', { x: 20, y: 356, width: 46, height: 32, rx: 9, fill: '#fce7f3', stroke: '#db2777', 'stroke-width': 2.2 }));
    layerRoot.appendChild(svgEl('text', { x: 43, y: 376, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 12.5, 'font-weight': 700, fill: '#9d174d' }, 'L2'));
    layerRoot.appendChild(svgEl('line', { x1: 66, y1: 372, x2: 104, y2: 372, stroke: '#db2777', 'stroke-width': 2.4, 'marker-end': 'url(#simArrPink)' }));

    scene.masterCourses.forEach((mc, idx) => {
      const x = 110 + idx * 146;
      const y = 354;
      const pal = stateColors(mc.state, '#fdf2f8', '#db2777');
      const g = svgEl('g', { transform: `translate(${x}, ${y})` });
      g.appendChild(svgEl('rect', { width: 100, height: 36, rx: 10, fill: pal.fill, stroke: pal.stroke, 'stroke-width': pal.sw, filter: 'url(#nodeShadow)' }));
      g.appendChild(svgEl('line', { x1: 66, y1: 0, x2: 66, y2: 36, stroke: '#f9a8d4', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('text', { x: 33, y: 23, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 16.5, 'font-weight': 700, fill: '#9d174d' }, mc.id));
      if (idx < scene.masterCourses.length - 1) {
        g.appendChild(svgEl('circle', { cx: 83, cy: 18, r: 4.2, fill: '#db2777' }));
        layerRoot.appendChild(svgEl('line', { x1: x + 100, y1: y + 18, x2: x + 141, y2: y + 18, stroke: '#db2777', 'stroke-width': 2.4, 'marker-end': 'url(#simArrPink)' }));
      } else {
        g.appendChild(svgEl('text', { x: 83, y: 23, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#dc2626' }, '/'));
      }
      layerRoot.appendChild(g);

      if (scene.ptrQ === mc.id) {
        drawPointerPill(layerRoot, x + 50, y + 40, 'Q', '#db2777', 'up');
      }
    });

    // Staging duplicate node R
    if (scene.stagingR) {
      const r = scene.stagingR;
      const rg = svgEl('g', { class: 'bubble-group', transform: `translate(${r.x - 48}, ${r.y - 18})` });
      rg.appendChild(svgEl('rect', { width: 96, height: 36, rx: 10, fill: '#fef3c7', stroke: '#f59e0b', 'stroke-width': 3, 'stroke-dasharray': '5 3', filter: 'url(#glowAmber)' }));
      rg.appendChild(svgEl('text', { x: 48, y: 23, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 14.5, 'font-weight': 700, fill: '#92400e' }, r.label));
      layerRoot.appendChild(rg);
    }

    drawBubble(layerRoot, scene.bubble);
  }

  // =========================================================================
  // 2. RENDERER GRAPH STUDIO (BFS 2/3-STATUS, DFS STACK, TOPOLOGICAL SORT)
  // =========================================================================
  function renderGraphCanvas(layerRoot, scene) {
    clearEl(layerRoot);
    if (!scene || !scene.nodes) return;

    const nMap = Object.fromEntries(scene.nodes.map((n) => [n.id, n]));
    const R = scene.isDag ? 23 : 22;

    // Title Pill top-left
    const tg = svgEl('g');
    const titleStr = scene.title || 'Graph Studio';
    const tw = Math.max(220, titleStr.length * 7.2 + 28);
    tg.appendChild(svgEl('rect', {
      x: 14, y: 10, width: tw, height: 28, rx: 14,
      fill: '#f0fdfa', stroke: '#99f6e4', 'stroke-width': 1.8
    }));
    tg.appendChild(svgEl('text', {
      x: 14 + tw / 2, y: 28, 'text-anchor': 'middle',
      'font-family': 'Nunito, sans-serif', 'font-size': 12, 'font-weight': 800, fill: '#115e59'
    }, titleStr));
    layerRoot.appendChild(tg);

    // Draw Edges
    scene.edges.forEach((e) => {
      const a = nMap[e.u];
      const b = nMap[e.v];
      if (!a || !b) return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const x1 = a.x + ux * (R + 2);
      const y1 = a.y + uy * (R + 2);
      const x2 = b.x - ux * (R + (scene.directed ? 7 : 2));
      const y2 = b.y - uy * (R + (scene.directed ? 7 : 2));

      const attrs = {
        x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1),
        stroke: e.state === 'active' ? '#0ea5e9' : (e.state === 'dimmed' ? '#cbd5e1' : '#64748b'),
        'stroke-width': e.state === 'active' ? 4.4 : 2.6,
        'stroke-linecap': 'round'
      };
      if (e.state === 'dimmed') attrs['stroke-dasharray'] = '5 5';
      if (scene.directed) {
        attrs['marker-end'] = e.state === 'active' ? 'url(#simArrBlue)' : (e.state === 'dimmed' ? 'url(#simArrMuted)' : 'url(#simArrDark)');
      }
      layerRoot.appendChild(svgEl('line', attrs));
    });

    // Draw Nodes
    scene.nodes.forEach((n) => {
      const g = svgEl('g', { transform: `translate(${n.x}, ${n.y})` });
      let fill = '#ffffff';
      let stroke = '#475569';
      let fg = '#0f172a';
      if (n.status === 1) { fill = '#fef3c7'; stroke = '#f59e0b'; fg = '#92400e'; }
      else if (n.status === 2) { fill = '#d1fae5'; stroke = '#10b981'; fg = '#065f46'; }

      if (n.active) {
        g.appendChild(svgEl('circle', {
          class: 'marker-ring-pulse',
          cx: 0, cy: 0, r: R + 8, fill: 'none', stroke: '#0284c7', 'stroke-width': 3.5
        }));
        g.appendChild(svgEl('circle', {
          cx: 0, cy: 0, r: R + 5, fill: 'none', stroke: '#0284c7', 'stroke-width': 2.6, 'stroke-dasharray': '6 4'
        }));
      }

      g.appendChild(svgEl('circle', {
        cx: 0, cy: 0, r: R, fill, stroke, 'stroke-width': n.active ? 3.8 : 2.8,
        filter: n.status === 2 ? 'url(#glowGreen)' : 'url(#nodeShadow)'
      }));
      g.appendChild(svgEl('text', {
        x: 0, y: 1, 'text-anchor': 'middle', 'dominant-baseline': 'central',
        'font-family': 'Fredoka, sans-serif', 'font-size': 17, 'font-weight': 700, fill: fg
      }, n.label));

      // DAG In-degree & topnum badges
      if (scene.isDag) {
        const inZero = n.indegree === 0;
        if (!n.topnum) {
          g.appendChild(svgEl('rect', {
            x: -22, y: -R - 22, width: 44, height: 18, rx: 9,
            fill: inZero ? '#d1fae5' : '#ffedd5',
            stroke: inZero ? '#10b981' : '#f97316', 'stroke-width': 1.6
          }));
          g.appendChild(svgEl('text', {
            x: 0, y: -R - 10, 'text-anchor': 'middle',
            'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700,
            fill: inZero ? '#065f46' : '#9a3412'
          }, `in:${n.indegree}`));
        } else {
          g.appendChild(svgEl('rect', {
            x: -24, y: R + 5, width: 48, height: 19, rx: 9.5,
            fill: '#4f46e5'
          }));
          g.appendChild(svgEl('text', {
            x: 0, y: R + 17.5, 'text-anchor': 'middle',
            'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700, fill: '#ffffff'
          }, `#${n.topnum}`));
        }
      }

      layerRoot.appendChild(g);
    });

    // ==================== RIGHT LIVE CONTAINER PANEL (QUEUE / STACK) ====================
    if (scene.container) {
      const px = 524;
      const py = 56;
      const pw = 262;
      const pg = svgEl('g');

      // Card Container Queue/Stack
      pg.appendChild(svgEl('rect', {
        x: px, y: py, width: pw, height: 158, rx: 16,
        fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2.2, filter: 'url(#nodeShadow)'
      }));
      pg.appendChild(svgEl('rect', {
        x: px, y: py, width: pw, height: 32, rx: 14,
        fill: scene.container.type === 'stack' ? '#f5f3ff' : '#e0f2fe'
      }));
      pg.appendChild(svgEl('text', {
        x: px + pw / 2, y: py + 20, 'text-anchor': 'middle',
        'font-family': 'Fredoka, sans-serif', 'font-size': 13, 'font-weight': 700,
        fill: scene.container.type === 'stack' ? '#5b21b6' : '#075985'
      }, scene.container.label));

      // Items inside Queue/Stack (highlight duplicates!)
      const items = scene.container.items || [];
      const counts = {};
      items.forEach((it) => { counts[it] = (counts[it] || 0) + 1; });

      if (items.length === 0) {
        pg.appendChild(svgEl('text', {
          x: px + pw / 2, y: py + 84, 'text-anchor': 'middle',
          'font-family': 'JetBrains Mono, monospace', 'font-size': 13, 'font-weight': 700, fill: '#94a3b8'
        }, '[ empty ]'));
      } else {
        const cellW = Math.min(44, Math.floor((pw - 28) / Math.max(items.length, 1)) - 4);
        const startX = px + 16;
        items.forEach((it, idx) => {
          const isDup = counts[it] > 1;
          const isHead = scene.container.type === 'queue' ? idx === 0 : idx === items.length - 1;
          const cx = startX + idx * (cellW + 5);
          const cy = py + 54;
          pg.appendChild(svgEl('rect', {
            x: cx, y: cy, width: cellW, height: 42, rx: 9,
            fill: isDup ? '#ffe4e6' : (isHead ? '#fef3c7' : '#f1f5f9'),
            stroke: isDup ? '#e11d48' : (isHead ? '#f59e0b' : '#94a3b8'),
            'stroke-width': isDup || isHead ? 2.4 : 1.8
          }));
          pg.appendChild(svgEl('text', {
            x: cx + cellW / 2, y: cy + 22, 'text-anchor': 'middle', 'dominant-baseline': 'central',
            'font-family': 'Fredoka, sans-serif', 'font-size': 15, 'font-weight': 700,
            fill: isDup ? '#9f1239' : '#0f172a'
          }, it));
          if (isHead) {
            pg.appendChild(svgEl('text', {
              x: cx + cellW / 2, y: cy + 54, 'text-anchor': 'middle',
              'font-family': 'JetBrains Mono, monospace', 'font-size': 9, 'font-weight': 700, fill: '#d97706'
            }, scene.container.type === 'queue' ? 'HEAD' : 'TOP'));
          }
        });
      }

      if (scene.container.warning) {
        pg.appendChild(svgEl('rect', {
          x: px + 12, y: py + 124, width: pw - 24, height: 24, rx: 8,
          fill: '#fff1f2', stroke: '#fda4af', 'stroke-width': 1.4
        }));
        pg.appendChild(svgEl('text', {
          x: px + pw / 2, y: py + 140, 'text-anchor': 'middle',
          'font-family': 'Nunito, sans-serif', 'font-size': 11, 'font-weight': 800, fill: '#be123c'
        }, scene.container.warning));
      }

      // Visited / Result Box
      const vy = py + 174;
      pg.appendChild(svgEl('rect', {
        x: px, y: vy, width: pw, height: 112, rx: 16,
        fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 2.2, filter: 'url(#nodeShadow)'
      }));
      pg.appendChild(svgEl('text', {
        x: px + 14, y: vy + 24,
        'font-family': 'Fredoka, sans-serif', 'font-size': 12.5, 'font-weight': 700, fill: '#065f46'
      }, scene.isDag ? 'Urutan Topological (topnum):' : 'Sudah Dikunjungi (VISITED):'));

      const vis = scene.visited || [];
      if (vis.length === 0) {
        pg.appendChild(svgEl('text', {
          x: px + 14, y: vy + 56,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 12, fill: '#94a3b8'
        }, 'Belum ada...'));
      } else {
        vis.forEach((v, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const bx = px + 14 + col * 60;
          const by = vy + 36 + row * 34;
          pg.appendChild(svgEl('rect', {
            x: bx, y: by, width: 52, height: 26, rx: 8,
            fill: '#d1fae5', stroke: '#10b981', 'stroke-width': 1.8
          }));
          pg.appendChild(svgEl('text', {
            x: bx + 26, y: by + 14, 'text-anchor': 'middle', 'dominant-baseline': 'central',
            'font-family': 'JetBrains Mono, monospace', 'font-size': 12, 'font-weight': 700, fill: '#065f46'
          }, v));
        });
      }

      // Legend 3 Status Colors
      const ly = vy + 124;
      pg.appendChild(svgEl('rect', { x: px, y: ly, width: pw, height: 66, rx: 14, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 1.6 }));
      const legendItems = [
        { cx: px + 22, cy: ly + 22, fill: '#ffffff', stroke: '#475569', txt: '0: Belum dikunjungi (Unprocessed)' },
        { cx: px + 22, cy: ly + 44, fill: '#fef3c7', stroke: '#f59e0b', txt: '1: Di Queue (InProcess)   2: Hijau = Selesai' }
      ];
      legendItems.forEach((li) => {
        pg.appendChild(svgEl('circle', { cx: li.cx, cy: li.cy, r: 6.5, fill: li.fill, stroke: li.stroke, 'stroke-width': 2 }));
        pg.appendChild(svgEl('text', { x: li.cx + 14, y: li.cy + 4, 'font-family': 'Nunito, sans-serif', 'font-size': 10.5, 'font-weight': 800, fill: '#334155' }, li.txt));
      });

      layerRoot.appendChild(pg);
    }
  }

  // =========================================================================
  // 3. BLUEPRINT OVERLAY HTML UNTUK MLL & GRAPH
  // =========================================================================
  function getMllBlueprintHtml() {
    return `
      <div class="blueprint-header">
        <span class="blueprint-pill">FILE: mll.h</span>
        <h2 class="blueprint-title">Cetak Biru 2 Pola ADT Multi-Linked List</h2>
        <p class="blueprint-desc">Beda jumlah relasi, beda desain pointer di dalam <code>ElmStudent</code>:</p>
      </div>
      <div class="blueprint-diagram">
        <svg viewBox="0 0 680 232" preserveAspectRatio="xMidYMid meet" class="blueprint-svg" role="img" aria-label="Cetak biru ADT MLL 1-to-N dan M-to-N">
          <defs>
            <marker id="bpMllB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker>
            <marker id="bpMllP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#db2777"/></marker>
          </defs>
          <g id="bpMll1toN" class="bp-part">
            <rect x="16" y="8" width="310" height="214" rx="18" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/>
            <text x="171" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15.5" font-weight="700" fill="#0369a1">Pola 1: Relasi 1-to-N</text>
            <text x="171" y="52" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="700" fill="#475569">Student → 1 Class (pointer nextClass)</text>
            <rect x="52" y="72" width="238" height="44" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
            <line x1="138" y1="72" x2="138" y2="116" stroke="#fdba74" stroke-width="2"/>
            <line x1="220" y1="72" x2="220" y2="116" stroke="#fdba74" stroke-width="2"/>
            <text x="95" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#9a3412">info (A)</text>
            <text x="179" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#0284c7">nextClass</text>
            <text x="255" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ea580c">next</text>
            <line x1="179" y1="116" x2="179" y2="156" stroke="#0284c7" stroke-width="3" marker-end="url(#bpMllB)"/>
            <rect x="108" y="162" width="142" height="40" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
            <text x="179" y="187" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="700" fill="#075985">ElmClass (X)</text>
          </g>
          <g id="bpMllMtoN" class="bp-part">
            <rect x="354" y="8" width="310" height="214" rx="18" fill="#ffffff" stroke="#db2777" stroke-width="2.6"/>
            <text x="509" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15.5" font-weight="700" fill="#9d174d">Pola 2: Relasi M-to-N</text>
            <text x="509" y="52" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="700" fill="#475569">Student → Banyak Course (Child List)</text>
            <rect x="390" y="72" width="238" height="44" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
            <line x1="474" y1="72" x2="474" y2="116" stroke="#fdba74" stroke-width="2"/>
            <line x1="560" y1="72" x2="560" y2="116" stroke="#fdba74" stroke-width="2"/>
            <text x="432" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#9a3412">info (A)</text>
            <text x="517" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#db2777">course</text>
            <text x="594" y="99" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#ea580c">next</text>
            <line x1="517" y1="116" x2="517" y2="136" stroke="#db2777" stroke-width="3" marker-end="url(#bpMllP)"/>
            <rect x="462" y="140" width="110" height="28" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
            <text x="517" y="158" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700" fill="#9d174d">Child: X</text>
            <line x1="517" y1="168" x2="517" y2="180" stroke="#db2777" stroke-width="2.5" marker-end="url(#bpMllP)"/>
            <rect x="462" y="184" width="110" height="28" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
            <text x="517" y="202" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700" fill="#9d174d">Child: Y → ∅</text>
          </g>
        </svg>
      </div>
    `;
  }

  function getGraphBlueprintHtml() {
    return `
      <div class="blueprint-header">
        <span class="blueprint-pill">FILE: graph.h (Slide 08_3 hal. 31)</span>
        <h2 class="blueprint-title">Cetak Biru ADT Graph (Adjacency List)</h2>
        <p class="blueprint-desc">Array <code>Vertex</code> menyimpan status &amp; indegree, tiap baris terhubung ke linked list <code>Neighbor</code>:</p>
      </div>
      <div class="blueprint-diagram">
        <svg viewBox="0 0 680 265" preserveAspectRatio="xMidYMid meet" class="blueprint-svg" role="img" aria-label="Cetak biru ADT Graph dengan Array Vertex dan Linked List Neighbor">
          <defs>
            <marker id="bpGrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0d9488"/></marker>
          </defs>
          <g id="bpGrVertex" class="bp-part">
            <rect x="34" y="22" width="215" height="222" rx="16" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.6"/>
            <text x="141" y="48" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15.5" font-weight="700" fill="#115e59">G.V[1..|V|] (Vertex)</text>
            <rect x="54" y="64" width="175" height="44" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
            <text x="141" y="83" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#0f172a">v1 | st:0 | in:0</text>
            <text x="141" y="100" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#0d9488">ptrN ──►</text>
            <rect x="54" y="122" width="175" height="44" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
            <text x="141" y="141" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#0f172a">v2 | st:0 | in:1</text>
            <text x="141" y="158" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#0d9488">ptrN ──►</text>
            <rect x="54" y="180" width="175" height="44" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
            <text x="141" y="199" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#0f172a">v3 | st:0 | in:2</text>
            <text x="141" y="216" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#0d9488">ptrN ──►</text>
          </g>
          <g id="bpGrNeighbor" class="bp-part">
            <text x="470" y="46" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15.5" font-weight="700" fill="#4338ca">Linked List Neighbor (Tetangga)</text>
            <line x1="229" y1="86" x2="296" y2="86" stroke="#0d9488" stroke-width="2.8" marker-end="url(#bpGrArr)"/>
            <rect x="302" y="66" width="110" height="40" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
            <text x="357" y="90" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#3730a3">ptrV: v2 | •</text>
            <line x1="412" y1="86" x2="466" y2="86" stroke="#0d9488" stroke-width="2.8" marker-end="url(#bpGrArr)"/>
            <rect x="472" y="66" width="110" height="40" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
            <text x="527" y="90" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#3730a3">ptrV: v3 | /</text>

            <line x1="229" y1="144" x2="296" y2="144" stroke="#0d9488" stroke-width="2.8" marker-end="url(#bpGrArr)"/>
            <rect x="302" y="124" width="110" height="40" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
            <text x="357" y="148" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#3730a3">ptrV: v4 | •</text>
            <line x1="412" y1="144" x2="466" y2="144" stroke="#0d9488" stroke-width="2.8" marker-end="url(#bpGrArr)"/>
            <rect x="472" y="124" width="110" height="40" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
            <text x="527" y="148" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#3730a3">ptrV: v5 | /</text>

            <line x1="229" y1="202" x2="296" y2="202" stroke="#0d9488" stroke-width="2.8" marker-end="url(#bpGrArr)"/>
            <rect x="302" y="182" width="110" height="40" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
            <text x="357" y="206" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="#3730a3">ptrV: v6 | /</text>
          </g>
        </svg>
      </div>
    `;
  }

  return {
    renderMllCanvas,
    renderGraphCanvas,
    getMllBlueprintHtml,
    getGraphBlueprintHtml
  };
})();
