/* Mount only visible, approved formats after advertising consent. */
(() => {
  const slots = [...document.querySelectorAll("[data-vdc-ad]")];
  slots.forEach((slot) => { slot.hidden = true; });

  const units = {
    wide: { key: "366c800f3dbd64ea2352ac3338e3e1a2", width: 728, height: 90 },
    tablet: { key: "c1ae2784baad856c72f3ba1d209deeac", width: 468, height: 60 },
    phone: { key: "a24ed02f036c8072b93659a97fc59f02", width: 320, height: 50 },
    rectangle: { key: "280ba3d2020d58a74ba737022abb777f", width: 300, height: 250 },
  };
  const native = {
    key: "083fb0bffdae6ac46fdda642fdce6530",
    src: "https://bauval.org/21/083fb0bffdae6ac46fdda642fdce6530",
  };
  let started = false;

  function start() {
    if (started || localStorage.getItem("cookie-consent") !== "accepted") return;
    started = true;

    const adsense = document.createElement("script");
    adsense.async = true;
    adsense.crossOrigin = "anonymous";
    adsense.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6394912562617960";
    document.head.append(adsense);

    const used = new Set();
    let planned = 0;
    const width = window.innerWidth;
    const choices = {
      responsive: width >= 1000 ? ["wide", "tablet"] : width >= 768 ? ["tablet", "phone"] : ["phone"],
      inline: width >= 480 ? ["tablet", "rectangle"] : ["phone", "rectangle"],
      rectangle: ["rectangle"],
      native: ["native"],
    };

    for (const slot of slots) {
      const format = choices[slot.dataset.vdcAd];
      if (!format || planned >= 3) continue;
      const name = format.find((candidate) => !used.has(candidate));
      if (!name) continue;
      const unit = name === "native" ? native : units[name];
      if (unit.width && unit.width > Math.min(width - 24, slot.parentElement?.clientWidth || width)) continue;
      used.add(name);
      planned++;
      slot.hidden = false;

      const label = document.createElement("span");
      label.textContent = "Advertisement";
      label.style.cssText = "display:block;color:#64748b;font:10px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px;text-align:center";
      const content = document.createElement("div");
      content.style.width = unit.width ? `${unit.width}px` : "min(100%, 620px)";
      content.style.maxWidth = "100%";
      content.style.minHeight = unit.height ? `${unit.height}px` : "120px";
      const wrapper = document.createElement("div");
      wrapper.append(label, content);
      slot.append(wrapper);

      const load = () => {
        if (name === "native") {
          const container = document.createElement("div");
          container.id = `container-${native.key}`;
          content.append(container);
          const script = document.createElement("script");
          script.async = true;
          script.dataset.cfasync = "false";
          script.src = native.src;
          content.append(script);
          return;
        }
        const frame = document.createElement("iframe");
        frame.title = "Advertisement";
        frame.width = unit.width;
        frame.height = unit.height;
        frame.loading = "lazy";
        frame.scrolling = "no";
        frame.style.border = "0";
        frame.srcdoc = '<!doctype html><html><body style="margin:0">' +
          "<script>atOptions=" + JSON.stringify({ key: unit.key, format: "iframe", height: unit.height, width: unit.width, params: {} }) + ";<\/script>" +
          '<script src="https://bauval.org/22/' + unit.key + '"><\/script></body></html>';
        content.append(frame);
      };

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) { load(); observer.disconnect(); }
        }, { rootMargin: "200px" });
        observer.observe(slot);
      } else load();
    }
  }

  window.addEventListener("vdc-consent-change", start);
  start();
})();
