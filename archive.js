(() => {
  "use strict";
  const {t:word}=Reader;
  // The same calibration sequence and initial voltages as tests/physics.test.cjs.
  // Frame 747 was not sampled. The chart uses coordinates only, no source frames.
  function compareFrames() {
    const observations = [
      746,101,144, 748,113,136, 749,113,136, 750,113,136, 751,115,135,
      752,125,130, 753,125,130, 754,127,128, 755,137,125, 756,146,123,
      757,148,122, 758,148,122, 759,148,122, 760,149,121, 761,159,120,
      762,159,120, 763,161,119, 764,169,119, 765,169,119, 766,171,119,
      767,180,120, 768,180,120, 769,181,120, 770,194,123, 771,194,123,
      772,195,123, 773,204,126, 774,204,126, 775,206,127, 776,213,131,
      777,213,131, 778,214,131, 779,214,131, 780,222,136, 781,225,138,
      782,233,145, 783,233,145, 784,234,146, 785,239,151, 786,239,151,
      787,239,151, 788,239,151, 789,252,163, 790,255,164, 791,261,168
    ];
    const get = id => document.getElementById(id);
    const format = (v, places) => v.toFixed(places).replace(".", ",");
    const m = new window.TennisMachine();
    m.hit(0);
    m.amps[1] = -75 * .700;
    m.amps[2] = 75 * .226 - 12.75;
    m.amps[6] = -75 * .939;
    m.amps[7] = -75 * .557;
    const records = [];
    let t = 24.86, sx = 0, sy = 0;
    for (let i = 0; i < observations.length; i += 3) {
      const no = observations[i], x = observations[i + 1], y = observations[i + 2];
      const time = no * 1001 / 30000;
      m.step(time - t);
      t = time;
      const px = 165 + 119 * m.x, py = 173 - 119 * m.y;
      sx += (x - px) ** 2;
      sy += (y - py) ** 2;
      records.push({no, x, y, px, py, time});
    }
    get("errorX").textContent = format(Math.sqrt(sx / records.length), 2);
    get("errorY").textContent = format(Math.sqrt(sy / records.length), 2);
    get("prediction").setAttribute("d", "M" + records.map(row => row.px + " " + row.py).join("L"));
    const slider = get("frame-range");
    const dot = (element, attrs, parent, text = "") => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", element);
      for (const [k,v] of Object.entries(attrs)) node.setAttribute(k, v);
      node.textContent = text;
      get(parent).append(node);
    };
    for (let x = 40; x <= 320; x += 40) dot("text", {x, y: 54}, "scales", x);
    for (let y = 60; y <= 200; y += 20) dot("text", {x: 28, y: y+2.5}, "scales", y);
    records.forEach(({x, y}) => dot("circle", {cx: x, cy: y, r: 1.65}, "observations"));
    const show = i => {
      slider.value = i;
      const row = records[i];
      const signed = n => (n > 0 ? "+" : "") + format(n, 1);
      get("residual").textContent = "ΔX " + signed(row.px - row.x) + "   ΔY " + signed(row.py - row.y);
      get("guides").setAttribute("d","M40 " + row.y + "H" + row.x + "V60");
      get("sequence-link").href = "https://www.youtube.com/watch?v=6PG2mdU_i8k&t=" + Math.floor(row.time) + "s";
      slider.setAttribute("aria-valuetext", word("Bild")+" " + row.no + ", " + format(row.time,3) + " "+word("Sekunden"));
      get("spot").setAttribute("cx", row.x);
      get("spot").setAttribute("cy", row.y);
      get("model").setAttribute("cx", row.px);
      get("model").setAttribute("cy", row.py);
      get("measuredX").textContent = row.x;
      get("measuredY").textContent = row.y;
      get("modelX").textContent = format(row.px, 1);
      get("modelY").textContent = format(row.py, 1);
      get("frame-label").textContent = word("Bild")+" " + row.no + " · " + format(row.time, 3) + " s";
      get("frame-prev").disabled = i === 0;
      get("frame-next").disabled = i === records.length - 1;
    };
    slider.oninput = () => show(Number(slider.value));
    get("frame-prev").onclick = () => show(Number(slider.value) - 1);
    get("frame-next").onclick = () => show(Number(slider.value) + 1);
    const toggle = get("overlay");
    toggle.onchange = () => {
      get("model-layer").style.visibility = toggle.checked ? "visible" : "hidden";
      get("residual").style.visibility = toggle.checked ? "visible" : "hidden";
    };
    toggle.onchange();
    show(Number(slider.value));
    addEventListener("editionchange",()=>show(Number(slider.value)));
  }
  compareFrames();

  for (const button of document.querySelectorAll('#samples button[data-clip]')) {
    button.addEventListener('click', () => Sound.preview(button.dataset.clip));
  }

  // The player requires an HTTP referrer. Direct links remain available offline.
  if (!["http:", "https:"].includes(location.protocol)) return;
  let active;
  function unload() {
    if (!active) return;
    active.frame.remove();
    active.toggle.textContent = word("YouTube-Player laden");
    active.toggle.setAttribute("aria-expanded", "false");
    active = null;
  }

  window.addEventListener("message", event => {
    if (event.source === window.parent && event.data === "stop-audio") unload();
  });
  window.addEventListener("pagehide", unload);
  const films = new Set(["6PG2mdU_i8k", "K11UE_SLoRI", "r92nPSJMztY"]);
  for (const area of document.querySelectorAll(".video")) {
    const id = area.dataset.film;
    if (!films.has(id)) continue;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = word("YouTube-Player laden");
    toggle.setAttribute("aria-expanded", "false");
    const consent = document.createElement("small");
    const message = "Beim Laden des Players wird eine Verbindung zu YouTube im erweiterten Datenschutzmodus hergestellt.";
    function updateText(){
      consent.textContent=word(message);
      toggle.textContent=word(active?.toggle===toggle?"Player schließen":"YouTube-Player laden");
    }
    addEventListener("editionchange", updateText);
    updateText();
    area.prepend(toggle);
    area.append(consent);
    toggle.addEventListener("click", () => {
      const close = active && active.toggle === toggle;
      unload();
      if (close) return;
      const frame = document.createElement("iframe");
      frame.title = area.closest(".reel").querySelector("h3").textContent.trim();
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1";
      active = {frame, toggle};
      area.append(frame);
      toggle.textContent = word("Player schließen");
      toggle.setAttribute("aria-expanded", "true");
      area.scrollIntoView({block: "nearest"});
    });
  }
})();
