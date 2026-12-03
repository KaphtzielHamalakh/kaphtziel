(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const app = byId("app"), main = byId("main"), sidebar = byId("sidebar");
  const notation = byId("notation"), transport = byId("transport");
  const settings = byId("settingsResize"), score = byId("notationResize");
  const stacked = matchMedia("(max-width: 820px)");
  const shortScreen = matchMedia("(max-width: 820px) and (max-height: 650px)");
  const passageFloor = () => shortScreen.matches ? 72 : 96;
  const pixels = (n) => Math.max(0, Math.floor(n));
  const size = (el, axis) => el.getBoundingClientRect()[axis];
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function bind(handle, layout) {
    let drag = null;
    const set = (n, l = layout()) => {
      l.element.style.setProperty(l.property, Math.round(clamp(n, l.min, l.max)) + "px");
      syncLimits();
    };
    function sync() {
      const l = layout();
      handle.setAttribute("aria-orientation", l.axis === "width" ? "vertical" : "horizontal");
      handle.setAttribute("aria-valuemin", l.min);
      handle.setAttribute("aria-valuemax", l.max);
      const value = Math.round(clamp(size(l.pane, l.axis), l.min, l.max));
      handle.setAttribute("aria-valuenow", value);
      handle.setAttribute("aria-valuetext", value + " pixels");
    }
    const coordinate = (event, l) => l.axis === "width" ? event.clientX : event.clientY;
    handle.addEventListener("pointerdown", (event) => {
      if (drag || !event.isPrimary || event.button !== 0) return;
      const l = layout();
      drag = { id: event.pointerId, start: coordinate(event, l), initial: size(l.pane, l.axis), layout: l };
      handle.setPointerCapture(event.pointerId);
      handle.classList.add("dragging");
    });
    handle.addEventListener("pointermove", (event) => {
      if (drag?.id !== event.pointerId) return;
      const l = layout();
      if (l.property !== drag.layout.property) return;
      set(drag.initial + l.direction * (coordinate(event, l) - drag.start), l);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      handle.addEventListener(type, (event) => {
        if (drag?.id !== event.pointerId) return;
        drag = null;
        handle.classList.remove("dragging");
      });
    }
    const reset = () => {
      const l = layout();
      l.element.style.removeProperty(l.property);
      syncLimits();
    };
    handle.addEventListener("dblclick", reset);
    handle.addEventListener("keydown", (event) => {
      const l = layout();
      const keys = l.axis === "width" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
      const step = keys.indexOf(event.key);
      if (event.key === "Home") set(l.min, l);
      else if (event.key === "End") set(l.max, l);
      else if (event.key === "Enter") reset();
      else if (step !== -1) set(size(l.pane, l.axis) + (step ? 1 : -1) * l.direction * (event.shiftKey ? 48 : 16), l);
      else return;
      event.preventDefault();
      event.stopPropagation();
    });
    return sync;
  }

  const syncSettings = bind(settings, () => {
    if (!stacked.matches) {
      return { element: app, pane: sidebar, property: "--sidebar-width", axis: "width",
        direction: 1, min: 200, max: pixels(size(app, "width") * .48) };
    }
    const min = pixels(byId("settingsToggle").getBoundingClientRect().bottom
      - sidebar.getBoundingClientRect().top + sidebar.scrollTop + 8);
    const max = pixels(Math.min(size(app, "height") * .6,
      size(app, "height") - size(transport, "height") - size(settings, "height") - passageFloor()));
    return { element: sidebar, pane: sidebar, property: "--sidebar-height", axis: "height",
      direction: 1, min: Math.min(min, max), max };
  });
  const syncScore = bind(score, () => {
    const max = pixels(size(main, "height") - size(transport, "height") - size(score, "height") - passageFloor());
    return { element: notation, pane: notation, property: "--notation-height", axis: "height",
      direction: -1, min: Math.min(shortScreen.matches ? 32 : 64, max), max };
  });
  function syncLimits() {
    const sidebarMax = pixels(size(app, "height") - size(transport, "height") - size(settings, "height") - passageFloor());
    const scoreMax = pixels(size(main, "height") - size(transport, "height") - size(score, "height") - passageFloor());
    sidebar.style.setProperty("--settings-max", sidebarMax + "px");
    // Keep the regular natural notation height until the first resize.
    notation.style.setProperty("--notation-max",
      (stacked.matches && !notation.style.getPropertyValue("--notation-height") ? Math.min(142, scoreMax) : scoreMax) + "px");
    syncSettings();
    syncScore();
  }
  const observer = new ResizeObserver(syncLimits);
  for (const el of [app, main, sidebar, settings, notation, score, transport]) observer.observe(el);
  stacked.addEventListener("change", syncLimits);
  syncLimits();
})();
