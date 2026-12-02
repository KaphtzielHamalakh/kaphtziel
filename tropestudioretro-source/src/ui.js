export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k === "style" && typeof v === "object") {
      for (const [property, value] of Object.entries(v)) {
        if (property.startsWith('--')) e.style.setProperty(property, value);
        else e.style[property] = value;
      }
    }
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (
      k === "checked" ||
      k === "selected" ||
      k === "disabled" ||
      k === "hidden"
    )
      e[k] = !!v;
    else if (v !== undefined && v !== null) e.setAttribute(k, String(v));
  }
  for (const k of kids.flat(Infinity))
    if (k !== null && k !== undefined && k !== false)
      e.append(k instanceof Node ? k : document.createTextNode(k));
  return e;
}
export const button = (text, fn, attrs = {}) =>
  h("button", { type: "button", onclick: fn, ...attrs }, text);
export const field = (text, input) =>
  h("label", { class: "field" }, h("span", {}, text), input);
export function select(items, value, fn, attrs = {}) {
  const s = h(
    "select",
    attrs,
    items.map((x) =>
      h("option", { value: x.value ?? x, disabled: x.disabled }, x.label ?? x),
    ),
  );
  s.value = String(value);
  if (s.selectedIndex < 0) s.selectedIndex = 0;
  if (fn) s.addEventListener("change", () => fn(s.value));
  return s;
}
export function check(text, value, fn, attrs = {}) {
  return h(
    "label",
    { class: "check" },
    h("input", {
      type: "checkbox",
      checked: value,
      onchange: (e) => fn(e.target.checked),
      ...attrs,
    }),
    text,
  );
}
export function radio(text, name, value, checked, fn, disabled = false) {
  return h(
    "label",
    { class: "radio" },
    h("input", {
      type: "radio",
      name,
      value,
      checked,
      disabled,
      onchange: () => fn(value),
    }),
    text,
  );
}
export function number(value, min, max, fn, attrs = {}) {
  return h("input", {
    type: "number",
    min,
    max,
    value,
    step: 1,
    oninput: (e) => {
      const n = Number(e.target.value);
      if (e.target.value !== '' && Number.isInteger(n) && n >= min && n <= max) fn(n);
    },
    onchange: (e) => {
      const n = Math.max(
        min,
        Math.min(max, Math.round(+e.target.value || min)),
      );
      e.target.value = n;
      fn(n);
    },
    ...attrs,
  });
}
export const box = (title, ...children) =>
  h("fieldset", {}, h("legend", {}, title), children);
export const row = (...children) => h("div", { class: "row" }, children);
export function tabs(names, active, onchange) {
  return h(
    "div",
    { class: "tabs", role: "tablist" },
    names.map((n, i) =>
      button(n, () => onchange(i), {
        role: "tab",
        "aria-selected": i === active,
        tabindex: i === active ? 0 : -1,
        onkeydown: (e) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const k =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? names.length - 1
                  : (i + (e.key === "ArrowRight" ? 1 : -1) + names.length) %
                    names.length;
            onchange(k);
          }
        },
      }),
    ),
  );
}
export function dialog(title, content, actions = [], cls = "") {
  const previously = document.activeElement;
  const d = h("dialog", { class: `win-dialog ${cls}`, "aria-label": title });
  const close = () => {
    d.close();
    d.remove();
    if (previously?.isConnected) previously.focus();
  };
  d.append(
    h(
      "div",
      { class: "titlebar" },
      h("span", {}, title),
      button("×", close, { "aria-label": `Close ${title}` }),
    ),
    h("div", { class: "dialog-body" }, content),
    h(
      "div",
      { class: "dialog-actions" },
      actions.map((a) =>
        button(a.text, () => a.action(close), {
          class: a.primary ? "default" : "",
        }),
      ),
    ),
  );
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  document.body.append(d);
  d.showModal();
  return { node: d, close };
}
export function message(title, text) {
  return dialog(title, h("div", { class: "message" }, text), [
    { text: "OK", primary: true, action: (close) => close() },
  ]);
}
export const store = {
  get(k, def) {
    try {
      return (
        JSON.parse(localStorage.getItem("trope-studio-retro-v1." + k)) ?? def
      );
    } catch {
      return def;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("trope-studio-retro-v1." + k, JSON.stringify(v));
    } catch {}
  },
};
