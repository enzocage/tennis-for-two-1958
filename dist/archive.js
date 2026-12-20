(() => {
  "use strict";
  const dialog = document.querySelector("#viewer");
  const view = document.querySelector("#viewport");
  const image = view.querySelector("img");
  const detailList = document.querySelector("#detail-list");
  const scaleLabel = document.querySelector("#scale");
  const schematic = document.querySelector(".document .plate");
  // Regions in the supplied drawing's original 2880 × 1800 coordinates.
  const regions = [
    [520, 1235, 843, 368],
    [1100, 301, 625, 520],
    [1170, 854, 606, 468],
    [1540, 388, 644, 510],
    [1535, 950, 567, 678]
  ];
  const pointers = new Map();
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  let w, h, width, height, minZoom, zoom, left, top, region = -1;

  function draw() {
    const constrain = (x, area, size) => size > area ? clamp(x, area - size, 0) : (area - size) / 2;
    left = constrain(left, width, w * zoom);
    top = constrain(top, height, h * zoom);
    image.style.transform = "translate(" + left + "px," + top + "px) scale(" + zoom + ")";
    scaleLabel.textContent = Math.round(100 * zoom) + " %";
    Array.from(detailList.children).forEach((el, i) => {
      el.setAttribute("aria-pressed", String(region === i));
    });
  }

  function frame(index = -1) {
    region = index;
    width = view.clientWidth;
    height = view.clientHeight;
    minZoom = Math.min(width / w, height / h, 1.5);
    const [x, y, rw, rh] = regions[region] || [0, 0, w, h];
    zoom = region < 0 ? minZoom : Math.min(width / rw, height / rh) * .96;
    left = width / 2 - (x + rw / 2) * zoom;
    top = height / 2 - (y + rh / 2) * zoom;
    draw();
  }

  function changeZoom(factor, x = width / 2, y = height / 2, dx = 0, dy = 0) {
    const next = clamp(zoom * factor, minZoom, 6);
    left = x + dx - (x - left) * next / zoom;
    top = y + dy - (y - top) * next / zoom;
    zoom = next;
    region = -1;
    draw();
  }

  function openViewer(button, index = -1) {
    const source = button.querySelector("img");
    w = Number(source.getAttribute("width"));
    h = Number(source.getAttribute("height"));
    image.width = w;
    image.height = h;
    image.src = source.src;
    image.alt = source.alt;
    dialog.querySelector("#picture-title").textContent = button.dataset.view;
    detailList.replaceChildren();
    if (button === schematic) {
      document.querySelectorAll("[data-focus]").forEach((item, i) => {
        const key = document.createElement("button");
        key.textContent = item.textContent;
        key.onclick = () => frame(i);
        detailList.appendChild(key);
      });
    }
    dialog.showModal();
    frame(index);
    if (index >= 0) detailList.children[index].scrollIntoView({block: "nearest", inline: "center"});
  }

  document.querySelectorAll("[data-view]").forEach(b => b.onclick = () => openViewer(b));
  document.querySelectorAll("[data-focus]").forEach(b => {
    b.onclick = () => openViewer(schematic, Number(b.dataset.focus));
  });
  dialog.querySelector("#close").onclick = () => dialog.close();
  dialog.querySelector("#minus").onclick = () => changeZoom(1 / 1.4);
  dialog.querySelector("#plus").onclick = () => changeZoom(1.4);
  dialog.querySelector("#fit").onclick = () => frame();
  dialog.addEventListener("close", () => pointers.clear());
  new ResizeObserver(() => {
    if (dialog.open && (view.clientWidth !== width || view.clientHeight !== height)) frame(region);
  }).observe(view);

  const point = e => {
    const box = view.getBoundingClientRect();
    return {x: e.clientX - box.left, y: e.clientY - box.top};
  };
  view.addEventListener("wheel", e => {
    e.preventDefault();
    const {x, y} = point(e);
    const dy = e.deltaY * (e.deltaMode ? 22 : 1);
    changeZoom(Math.exp(clamp(-dy * .002, -.6, .6)), x, y);
  }, {passive: false});
  view.addEventListener("dblclick", e => {
    const {x, y} = point(e);
    if (zoom > minZoom * 1.1) frame();
    else changeZoom(2.5, x, y);
  });
  view.addEventListener("pointerdown", e => {
    if (e.button !== 0 || pointers.size >= 2) return;
    view.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, point(e));
  });
  view.addEventListener("lostpointercapture", e => pointers.delete(e.pointerId));
  const gesture = () => {
    const [a, b = a] = pointers.values();
    return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y)};
  };
  view.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId)) return;
    const old = gesture();
    pointers.set(e.pointerId, point(e));
    const cur = gesture();
    changeZoom(old.d > 0 ? cur.d / old.d : 1, old.x, old.y, cur.x - old.x, cur.y - old.y);
  });
  dialog.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    switch (e.key) {
      case "+": case "=": changeZoom(1.4); break;
      case "-": changeZoom(1 / 1.4); break;
      case "0": case "Home": frame(); break;
      case "ArrowLeft": changeZoom(1, 0, 0, 55, 0); break;
      case "ArrowRight": changeZoom(1, 0, 0, -55, 0); break;
      case "ArrowUp": changeZoom(1, 0, 0, 0, 55); break;
      case "ArrowDown": changeZoom(1, 0, 0, 0, -55); break;
      default: return;
    }
    e.preventDefault();
  });

  // The same calibration sequence and initial voltages as tests/physics.test.cjs.
  // The frame atlas is ordered by the measurements. Frame 747 was not sampled.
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
    const still = document.querySelector(".sequence img");
    const show = i => {
      slider.value = i;
      const row = records[i];
      still.style.left = -100 * (i % 5) + "%";
      still.style.top = -100 * Math.floor(i / 5) + "%";
      get("spot").setAttribute("cx", row.x);
      get("spot").setAttribute("cy", row.y);
      get("model").setAttribute("cx", row.px);
      get("model").setAttribute("cy", row.py);
      get("measuredX").textContent = row.x;
      get("measuredY").textContent = row.y;
      get("modelX").textContent = format(row.px, 1);
      get("modelY").textContent = format(row.py, 1);
      get("frame-label").textContent = "Bild " + row.no + " · " + format(row.time, 3) + " s";
      get("frame-prev").disabled = i === 0;
      get("frame-next").disabled = i === records.length - 1;
    };
    slider.oninput = () => show(Number(slider.value));
    get("frame-prev").onclick = () => show(Number(slider.value) - 1);
    get("frame-next").onclick = () => show(Number(slider.value) + 1);
    const toggle = get("overlay");
    toggle.onchange = () => {
      document.querySelector(".sequence svg").style.visibility = toggle.checked ? "visible" : "hidden";
    };
    toggle.onchange();
    show(Number(slider.value));
  }
  compareFrames();

  // Peak envelope per 1/64 of each decoded MP3, normalized per take.
  // Each hex digit stores round(15 * sqrt(peak / largestPeak)).
  const clips = [
    ["paddle1", "Tastendruck", "09,635", 159, "6cfdcffedabadccccacc98998a88799778677887776667765466554444333221"],
    ["release1", "Loslassen", "09,801", 117, "468fea9a79767767666667777765667566654565555556546553443332323221"],
    ["cross1", "Seitenwechsel", "07,012", 240, "7feb97778766666667656666675688dcdfba7888767777757767676545545431"],
    ["bounce1", "Bodenkontakt", "07,657", 184, "6afdba99798afeb8877878879868867877766776677756766545554443332211"],
    ["net", "Netztreffer", "56,508", 213, "4bccaddaa97897876766666656766675466edcfbb998a8786777666654433322"],
    ["reset", "Neuer Ball", "23,390", 201, "56deccffc9aa9feefeaaa688a7a8978a97777667667766564566456444332321"]
  ];
  let playing = null;
  const note = document.querySelector(".sample-note");
  const originalNote = note.textContent;
  function stopAudio() {
    if (!playing) return;
    playing.audio.pause();
    playing.audio.currentTime = 0;
    playing.button.classList.remove("playing");
    playing = null;
  }
  window.addEventListener("message", e => {
    if (e.source === window.parent && e.data === "stop-audio") stopAudio();
  });
  window.addEventListener("pagehide", stopAudio);
  clips.forEach(([file, label, start, duration, envelope]) => {
    const audio = new Audio("audio/" + file + ".mp3");
    const button = document.createElement("button");
    button.setAttribute("aria-label", label + " anhören, " + duration + " Millisekunden");
    const wave = Array.from(envelope, (v, i) => {
      const amplitude = Math.max(1, (parseInt(v, 16) / 15) ** 2 * 16);
      return "M" + (3 * i + 1) + " " + (17 - amplitude) + "v" + 2 * amplitude;
    }).join("");
    button.innerHTML = '<svg aria-hidden="true" class="triangle"><use href="#play"/></svg>' +
      '<span>' + label + '<time datetime="PT' + start.replace(",", ".") + 'S">00:' + start + '</time></span>' +
      '<svg aria-hidden="true" class="wave" viewBox="0 0 192 34" preserveAspectRatio="none"><path d="' + wave + '"/></svg>' +
      '<time class="length" datetime="PT' + duration / 1000 + 'S">' + duration + ' ms</time>';
    audio.onended = () => {
      if (playing && playing.audio === audio) stopAudio();
    };
    button.onclick = () => {
      stopAudio();
      note.textContent = originalNote;
      playing = {audio, button};
      button.classList.add("playing");
      audio.play().catch(error => {
        if (error.name === "AbortError") return;
        if (playing && playing.audio === audio) stopAudio();
        note.textContent = "Diese Hörprobe konnte nicht geladen werden.";
      });
    };
    document.querySelector("#samples").appendChild(button);
  });
})();
