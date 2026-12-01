// AMR delivery intro. mountIntro(el, {lift:true|false, onDone, statusEl})
// lift:false -> station table is level with the belt, robot docks and unloads.
// lift:true  -> station is higher; the robot raises its deck to table height, then unloads.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const FLOOR = 280, BOT_BOTTOM = 192;           // robot drawn in a 220x200 box, wheels touch y=192
  const BELT_TOP = 62, LIFT = 52;                 // belt top in robot coords; deck lift height
  const DOCK_X = 470;                             // robot x when docked
  const TABLE_X = DOCK_X + 186;                   // table front edge sits at the belt's end roller

  function svg(html) { return html; }

  function robotMarkup() {
    return `
    <g class="r-body">
      <!-- lower frame: chassis, electronics, wheels (does not lift) -->
      <rect x="34" y="137" width="158" height="10" fill="#16181b"/>
      <rect x="44" y="147" width="16" height="12" fill="#e23b4e"/><rect x="166" y="147" width="16" height="12" fill="#e23b4e"/>
      <rect x="70" y="104" width="62" height="34" rx="3" fill="#16181b"/>
      <rect x="74" y="108" width="54" height="26" rx="2" fill="#2e6fd6"/>
      <path d="M80 128 L90 118 L98 124 L110 112 L122 120" stroke="#fff" stroke-width="1.4" fill="none"/>
      <rect x="138" y="112" width="22" height="20" fill="#6a3fa0" stroke="#16181b" stroke-width="1"/>
      <rect x="150" y="128" width="16" height="9" rx="2" fill="#333"/>
      <!-- fixed outer pillar sleeves -->
      <rect x="50" y="108" width="10" height="29" fill="#bfc3c8" stroke="#16181b" stroke-width="1.2"/>
      <rect x="164" y="108" width="10" height="29" fill="#bfc3c8" stroke="#16181b" stroke-width="1.2"/>
      <g class="r-wheel" data-cx="64"><circle cx="64" cy="170" r="22" fill="#16181b"/><circle cx="64" cy="170" r="9" fill="#d9d9d9"/><rect x="62" y="150" width="4" height="40" fill="#555"/></g>
      <g class="r-wheel" data-cx="164"><circle cx="164" cy="170" r="22" fill="#16181b"/><circle cx="164" cy="170" r="9" fill="#d9d9d9"/><rect x="162" y="150" width="4" height="40" fill="#555"/></g>
    </g>
    <!-- inner rack (extends when lifting) -->
    <rect class="r-rack" x="53" y="93" width="4" height="20" fill="url(#rackTeeth)" stroke="#16181b" stroke-width=".8"/>
    <rect class="r-rack" x="167" y="93" width="4" height="20" fill="url(#rackTeeth)" stroke="#16181b" stroke-width=".8"/>
    <!-- deck: conveyor, camera pillar (this whole group lifts) -->
    <g class="r-deck">
      <rect x="168" y="34" width="6" height="50" fill="#d9d9d9" stroke="#16181b" stroke-width="1.2"/>
      <rect x="162" y="24" width="20" height="12" rx="3" fill="#16181b"/><circle class="r-led" cx="178" cy="30" r="3" fill="#5fd4ad"/>
      <rect x="38" y="62" width="150" height="16" rx="8" fill="#1f9e7a" stroke="#16181b" stroke-width="1.6"/>
      <line class="r-belt" x1="44" y1="63.6" x2="182" y2="63.6" stroke="#c6f0e1" stroke-width="2.2" stroke-dasharray="6 6"/>
      <line class="r-belt" x1="44" y1="76.4" x2="182" y2="76.4" stroke="#0f6e53" stroke-width="2" stroke-dasharray="6 6"/>
      <g class="r-roller" data-cx="46" data-cy="70"><circle cx="46" cy="70" r="5.5" fill="#d9d9d9" stroke="#16181b" stroke-width="1.2"/><line x1="41" y1="70" x2="51" y2="70" stroke="#16181b" stroke-width="1"/></g>
      <g class="r-roller" data-cx="180" data-cy="70"><circle cx="180" cy="70" r="5.5" fill="#d9d9d9" stroke="#16181b" stroke-width="1.2"/><line x1="175" y1="70" x2="185" y2="70" stroke="#16181b" stroke-width="1"/></g>
      <rect x="40" y="78" width="146" height="10" fill="#fff" stroke="#16181b" stroke-width="1.4"/>
      <rect x="40" y="88" width="146" height="5" fill="#e23b4e"/>
    </g>`;
  }

  function boxMarkup() {
    // parcel = "your portfolio": opens on delivery and its sections pop out
    return `<g class="r-box">
      <g class="r-pop">
        <g class="pc"><rect x="3" y="-20" width="48" height="16" rx="2" fill="#fff" stroke="#16181b" stroke-width="1.1"/><text x="27" y="-9.2" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="7" fill="#16181b">projects</text></g>
        <g class="pc"><rect x="3" y="-20" width="48" height="16" rx="2" fill="#fff" stroke="#16181b" stroke-width="1.1"/><text x="27" y="-9.2" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="7" fill="#16181b">experience</text></g>
        <g class="pc"><rect x="3" y="-20" width="48" height="16" rx="2" fill="#e0561b" stroke="#16181b" stroke-width="1.1"/><text x="27" y="-9.2" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="7" fill="#fff">résumé</text></g>
      </g>
      <rect x="0" y="-34" width="54" height="34" fill="#c8955a" stroke="#16181b" stroke-width="1.5"/>
      <rect x="22" y="-34" width="10" height="34" fill="#e2c38f" opacity=".75"/>
      <rect x="6" y="-22" width="42" height="14" fill="#fffefb" stroke="#16181b" stroke-width=".8"/>
      <text x="27" y="-16.5" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="5.2" font-weight="600" fill="#16181b">R. SARDA</text>
      <text x="27" y="-10.5" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="4.4" fill="#e0561b">PORTFOLIO</text>
      <rect class="flapL" x="0" y="-36" width="27" height="4" fill="#b5834a" stroke="#16181b" stroke-width="1.1"/>
      <rect class="flapR" x="27" y="-36" width="27" height="4" fill="#b5834a" stroke="#16181b" stroke-width="1.1"/>
    </g>`;
  }

  window.mountIntro = function (host, opt) {
    opt = opt || {};
    const lift = !!opt.lift;
    const tableTop = lift ? (FLOOR - BOT_BOTTOM + BELT_TOP - LIFT) : (FLOOR - BOT_BOTTOM + BELT_TOP);
    host.innerHTML = `
    <svg viewBox="0 0 900 320" class="intro-svg" style="width:100%;height:auto;overflow:visible">
      <defs>
        <pattern id="rackTeeth" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#e6e7e9"/><rect y="0" width="4" height="1.6" fill="#8a9099"/></pattern>
      </defs>
      <line x1="0" y1="${FLOOR}" x2="900" y2="${FLOOR}" stroke="#8a9099" stroke-width="1" stroke-dasharray="6 16" opacity=".5"/>
      <!-- station -->
      <g class="station">
        <rect x="${TABLE_X}" y="${tableTop}" width="170" height="8" fill="#c8a679" stroke="#16181b" stroke-width="1.4"/>
        <rect x="${TABLE_X + 10}" y="${tableTop + 8}" width="8" height="${FLOOR - tableTop - 8}" fill="#c8a679" stroke="#16181b" stroke-width="1.2"/>
        <rect x="${TABLE_X + 152}" y="${tableTop + 8}" width="8" height="${FLOOR - tableTop - 8}" fill="#c8a679" stroke="#16181b" stroke-width="1.2"/>
        <g class="marker" transform="translate(${TABLE_X + 62} ${FLOOR - 92})">
          <rect width="46" height="46" fill="#fff" stroke="#16181b" stroke-width="1.4"/>
          <rect x="5" y="5" width="36" height="36" fill="#16181b"/>
          <rect x="11" y="11" width="8" height="8" fill="#fff"/><rect x="26" y="11" width="8" height="8" fill="#fff"/><rect x="19" y="19" width="8" height="8" fill="#fff"/><rect x="11" y="27" width="8" height="8" fill="#fff"/>
          <rect class="lock" x="-5" y="-5" width="56" height="56" fill="none" stroke="#1f9e7a" stroke-width="2" opacity="0"/>
        </g>
        <text x="${TABLE_X + 85}" y="${FLOOR - 26}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="#8a9099">STATION · ID 5</text>
      </g>
      <!-- camera ray to the marker -->
      <line class="ray" stroke="#1f9e7a" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>
      <g class="robot">${robotMarkup()}</g>
      <g class="boxwrap">${boxMarkup()}</g>
      <!-- lidar sweep -->
      <g class="sweep" opacity=".55"><line x1="0" y1="0" x2="180" y2="0" stroke="#e0561b" stroke-width=".8" stroke-dasharray="3 4"/></g>
    </svg>`;

    const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)];
    const robot = q('.robot'), deck = q('.r-deck'), racks = qa('.r-rack'), box = q('.boxwrap'),
      wheels = qa('.r-wheel'), rollers = qa('.r-roller'), belts = qa('.r-belt'),
      lock = q('.lock'), fl = q('.flapL'), fr = q('.flapR'), pcs = qa('.pc'), ray = q('.ray'), sweep = q('.sweep');
    const yOff = FLOOR - BOT_BOTTOM;
    const st = opt.statusEl;
    const say = s => { if (st && st.dataset.last !== s) { st.dataset.last = s; st.innerHTML = s; } };

    // timeline (ms)
    const T = lift
      ? { drive: 2600, lock: 3100, liftUp: 3900, belt: 5300, liftDown: 6000, out: 8000 }
      : { drive: 2600, lock: 3100, liftUp: 3100, belt: 4500, liftDown: 4500, out: 6600 };
    const START_X = -240;
    const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    let t0 = null, raf, done = false;

    function frame(now) {
      if (t0 === null) t0 = now;
      const t = now - t0;
      // drive
      const kd = ease(clamp(t / T.drive));
      const x = START_X + (DOCK_X - START_X) * kd;
      robot.setAttribute('transform', `translate(${x} ${yOff})`);
      const dist = x - START_X;
      wheels.forEach(w => w.setAttribute('transform', `rotate(${dist / 22 * 57.3} ${w.dataset.cx} 170)`));
      // lift
      let L = 0;
      if (lift) {
        if (t > T.lock && t < T.belt) L = LIFT * ease(clamp((t - T.lock) / (T.liftUp - T.lock)));
        else if (t >= T.belt) L = LIFT * (1 - ease(clamp((t - T.belt) / (T.liftDown - T.belt))));
      }
      deck.setAttribute('transform', `translate(0 ${-L})`);
      racks.forEach(r => { r.setAttribute('y', 93 - L); r.setAttribute('height', 20 + L); });
      // belt + box
      const beltStart = lift ? T.liftUp : T.lock;
      const kb = clamp((t - beltStart) / (T.belt - beltStart - 150));
      const running = t > beltStart && t < T.belt;
      const run = running ? (t - beltStart) * .05 : (t >= T.belt ? (T.belt - beltStart) * .05 : 0);
      belts.forEach((b, i) => b.setAttribute('stroke-dashoffset', i ? run : -run));
      rollers.forEach(r => r.setAttribute('transform', `rotate(${run * 20} ${r.dataset.cx} ${r.dataset.cy})`));
      const boxRobotX = 80, travel = (TABLE_X + 58) - (DOCK_X + boxRobotX);
      const bx = x + boxRobotX + travel * ease(kb);
      const onTable = kb >= 1;
      const by = onTable ? tableTop : yOff + BELT_TOP - L;
      box.setAttribute('transform', `translate(${bx} ${by})`);
      // parcel opens after it lands
      const kop = ease(clamp((t - T.belt - 150) / 500));
      fl.setAttribute('transform', `rotate(${-120 * kop} 0 -34)`);
      fr.setAttribute('transform', `rotate(${120 * kop} 54 -34)`);
      pcs.forEach((c, i) => { const kp = ease(clamp((t - T.belt - 450 - i * 160) / 450));
        const dx = [-54, 0, 54][i];
        c.setAttribute('transform', `translate(${dx * kp} ${-30 * kp - (i === 1 ? 16 : 6) * kp})`); c.style.opacity = kp; });
      // sensing visuals
      sweep.setAttribute('transform', `translate(${x + 158} ${yOff + 132}) rotate(${Math.sin(t / 260) * 28})`);
      sweep.style.opacity = t < T.drive ? .55 : 0;
      const locked = t > T.drive && t < T.out;
      lock.setAttribute('opacity', locked ? (t < T.lock ? (Math.sin(t / 60) > 0 ? 1 : .2) : 1) : 0);
      if (locked) {
        ray.setAttribute('x1', x + 182); ray.setAttribute('y1', yOff + 30 - L);
        ray.setAttribute('x2', TABLE_X + 85); ray.setAttribute('y2', FLOOR - 69);
        ray.setAttribute('opacity', t < T.belt ? .9 : 0);
      } else ray.setAttribute('opacity', 0);
      // status
      if (t < 500) say('initialising nav stack…');
      else if (t < T.drive) say('<b>●</b> navigating to station ID 5');
      else if (t < T.lock) say('<b>●</b> ArUco marker found · aligning');
      else if (lift && t < T.liftUp) say('<b>●</b> raising deck to station height');
      else if (t < T.belt) say('<b>●</b> conveyor running · unloading parcel');
      else if (lift && t < T.liftDown) say('<b>●</b> lowering deck');
      else if (t < T.out - 1300) say('<b>✓</b> portfolio delivered to station ID 5');
      else say('<b>✓</b> unpacking…');
      if (t < T.out - 500) raf = requestAnimationFrame(frame);
      else if (!done) { done = true; opt.onDone && opt.onDone(); }
    }
    raf = requestAnimationFrame(frame);
    return { stop() { cancelAnimationFrame(raf); }, duration: T.out + 900 };
  };
})();
