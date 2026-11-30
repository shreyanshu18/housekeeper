/**
 * Generates React components from the Housekeeper design source.
 *
 * Each design artboard (design-source/<Name>.dc.html) is an HTML tree with inline
 * styles. This script converts that tree into JSX, keeping every style value
 * exactly, so the screens match the design pixel for pixel. Links between
 * artboards become router links.
 *
 * Dynamic regions are declared in scripts/screens.json as "slots". A slot marks
 * one element by a fragment of its inline style. The element's static design
 * content stays as the default, and the app can supply live content instead.
 *
 * Run with `npm run generate`. Output goes to src/design/generated/ and is committed.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const designDir = join(root, "design-source");
const outDir = join(root, "src", "design", "generated");
const screens = JSON.parse(readFileSync(join(root, "scripts", "screens.json"), "utf8"));

/** Brand copy changes. The design calls the app "Ghar Saathi"; the product is Housekeeper. */
const TEXT_REPLACEMENTS = [["Ghar Saathi", "Housekeeper"]];

/** Elements that exist only for the design tool and never render. */
const SKIP_TAGS = new Set(["helmet", "script", "style", "link", "meta", "title", "head"]);

const pathByFile = new Map(screens.map((screen) => [`${screen.file}.dc.html`, screen.path]));

function walk(node, visit) {
  visit(node);
  for (const child of node.childNodes ?? []) {
    walk(child, visit);
  }
}

function findByTag(tree, tagName) {
  let found = null;
  walk(tree, (node) => {
    if (found === null && node.tagName === tagName) {
      found = node;
    }
  });
  return found;
}

function styleAttribute(node) {
  return (node.attrs ?? []).find((attribute) => attribute.name === "style")?.value ?? "";
}

/**
 * Marks the element each slot points at. A slot must match exactly one element;
 * otherwise the design and the slot list have drifted apart, and the build fails.
 */
function applyMarks(artboardRoot, { slots = [], actions = [] }, file) {
  const marks = new Map();
  const mark = (entry, kind) => {
    const matches = [];
    walk(artboardRoot, (node) => {
      if (node.tagName && (entry.matchTag ? node.tagName === entry.matchTag : styleAttribute(node).includes(entry.match))) {
        matches.push(node);
      }
    });
    if (matches.length !== 1) {
      throw new Error(`${kind} "${entry.name}" in ${file}.dc.html matched ${matches.length} elements, expected 1`);
    }
    const existing = marks.get(matches[0]) ?? {};
    marks.set(matches[0], { ...existing, [kind]: entry.name, ...(entry.dropLabel ? { dropLabel: true } : {}) });
  };
  slots.forEach((entry) => mark(entry, "slot"));
  actions.forEach((entry) => mark(entry, "action"));
  return marks;
}

/** "font-size:14px;color:#fff" -> [{ key: "fontSize", value: "14px" }, ...] */
function styleEntries(css) {
  return css
    .split(";")
    .map((declaration) => declaration.trim())
    .filter((declaration) => declaration.length > 0)
    .map((declaration) => {
      const colon = declaration.indexOf(":");
      const property = declaration.slice(0, colon).trim();
      const value = declaration.slice(colon + 1).trim().replace(/\s+/g, " ");
      const key = property.startsWith("-webkit-")
        ? `Webkit${property.slice(8).replace(/-([a-z])/g, (_, c) => c.toUpperCase())}`
        : property.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return { key, value };
    });
}

/** The artboard is 844px tall and clips. In the app the screen is as tall as the window, and content scrolls. */
function layoutPatch(node, entries, context) {
  const get = (key) => entries.find((entry) => entry.key === key)?.value;
  const set = (key, value) => {
    const found = entries.find((entry) => entry.key === key);
    if (found) {
      found.value = value;
    } else {
      entries.push({ key, value });
    }
  };
  const remove = (key) => {
    const index = entries.findIndex((entry) => entry.key === key);
    if (index >= 0) {
      entries.splice(index, 1);
    }
  };

  if (node === context.rootNode) {
    if (get("height") === "844px") {
      set("height", "var(--screen-height, 844px)");
    }
    // A glow or shape hanging past an edge stays clipped; the flexible area still scrolls.
    const bleeds = (node.childNodes ?? []).some((child) => child.tagName && /position:\s*absolute[^"]*(?:bottom|top|left|right):\s*-/.test(styleAttribute(child)));
    if (get("overflow") === "hidden" && !bleeds) {
      remove("overflow");
      set("overflowX", "hidden");
      set("overflowY", "auto");
    }
    return;
  }
  if (node.parentNode !== context.rootNode || get("position") === "absolute") {
    return;
  }
  const grows = /^1(\s|$)/.test(get("flex") ?? "");
  if (context.scrollBody.includes(node)) {
    // Inside a screen that scrolls as a whole, nothing shrinks or clips.
    if (grows) {
      set("flex", "1 0 auto");
      remove("overflow");
    } else {
      set("flexShrink", "0");
    }
    return;
  }
  if (!grows) {
    set("flexShrink", "0");
    return;
  }
  remove("overflow");
  set("minHeight", "0");
  set("overflowY", "auto");
  // "safe" keeps the top reachable when centred content is taller than the space.
  for (const key of ["justifyContent", "alignContent", "alignItems"]) {
    if (get(key) === "center" && key !== "alignItems") {
      set(key, "safe center");
    }
    if (get(key) === "flex-end") {
      set(key, "safe flex-end");
    }
  }
}

const ATTRIBUTE_RENAMES = new Map([
  ["class", "className"],
  ["for", "htmlFor"],
  ["tabindex", "tabIndex"],
]);

/** SVG and other hyphenated attributes become camelCase, except aria-* and data-*. */
function jsxAttributeName(name) {
  if (ATTRIBUTE_RENAMES.has(name)) {
    return ATTRIBUTE_RENAMES.get(name);
  }
  if (name.startsWith("aria-") || name.startsWith("data-") || !name.includes("-")) {
    return name;
  }
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function quoteText(text) {
  return JSON.stringify(text);
}

function applyTextReplacements(text) {
  return TEXT_REPLACEMENTS.reduce((result, [from, to]) => result.split(from).join(to), text);
}

/** Converts one parse5 node to JSX lines, indented by `depth`. */
function toJsx(node, depth, context) {
  const pad = "  ".repeat(depth);

  if (node.nodeName === "#text") {
    // HTML collapses runs of whitespace; match that so the text reads the same.
    const collapsed = applyTextReplacements(node.value.replace(/\s+/g, " "));
    if (collapsed.trim().length === 0) {
      return [];
    }
    return [`${pad}{${quoteText(collapsed)}}`];
  }

  if (node.nodeName === "#comment" || !node.tagName || SKIP_TAGS.has(node.tagName)) {
    return [];
  }

  const attributes = [];
  let href = null;
  for (const attribute of node.attrs ?? []) {
    const marked = context.marks.get(node);
    if (attribute.name === "aria-label" && marked?.dropLabel && marked.slot !== undefined) {
      // The app's content names the control; the design's own label stays without it.
      attributes.push(`${pad}  aria-label={slots?.[${quoteText(marked.slot)}] === undefined ? ${quoteText(attribute.value)} : undefined}`);
      continue;
    }
    if (attribute.name === "style") {
      const entries = styleEntries(attribute.value);
      layoutPatch(node, entries, context);
      const body = entries.map(({ key, value }) => `${pad}    ${key}: ${quoteText(value)},`);
      attributes.push(`${pad}  style={{\n${body.join("\n")}\n${pad}  }}`);
    } else if (attribute.name === "href") {
      href = attribute.value;
    } else {
      attributes.push(`${pad}  ${jsxAttributeName(attribute.name)}=${quoteText(attribute.value)}`);
    }
  }

  let tag = node.tagName;
  if (tag === "a" && href !== null && href.endsWith(".dc.html")) {
    // A screen can send a design link somewhere else in the app (for example, sign-up before onboarding).
    const path = context.linkTargets[href] ?? pathByFile.get(href);
    if (path === undefined) {
      throw new Error(`Unknown design link target: ${href}`);
    }
    tag = "Link";
    context.usesLink = true;
    attributes.push(`${pad}  to=${quoteText(path)}`);
  } else if (tag === "a") {
    attributes.push(`${pad}  href=${quoteText(href ?? "#")}`);
  }
  if (tag === "button") {
    attributes.push(`${pad}  type="button"`);
  }

  const mark = context.marks.get(node) ?? {};
  if (mark.action !== undefined) {
    attributes.push(`${pad}  onClick={actions?.[${quoteText(mark.action)}]}`);
    context.actions.push(mark.action);
  }

  const slotName = mark.slot;
  const childDepth = slotName === undefined ? depth + 1 : depth + 2;
  let children = (node.childNodes ?? []).flatMap((child) => toJsx(child, childDepth, context));
  if (node === context.rootNode && context.scrollBody.length > 0) {
    const body = context.scrollBody.flatMap((child) => toJsx(child, childDepth + 1, context));
    const rest = (node.childNodes ?? [])
      .filter((child) => !context.scrollBody.includes(child))
      .flatMap((child) => toJsx(child, childDepth, context));
    const wrapPad = "  ".repeat(childDepth);
    children = [
      `${wrapPad}<div style={{ flex: "1", minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>`,
      ...body,
      `${wrapPad}</div>`,
      ...rest,
    ];
  }
  if (slotName !== undefined) {
    children = [
      `${pad}  {slots?.[${quoteText(slotName)}] ?? (`,
      `${pad}    <>`,
      ...children,
      `${pad}    </>`,
      `${pad}  )}`,
    ];
    context.slots.push(slotName);
  }

  const openingAttributes = attributes.length > 0 ? `\n${attributes.join("\n")}\n${pad}` : "";
  if (children.length === 0) {
    return [`${pad}<${tag}${openingAttributes}/>`];
  }
  return [`${pad}<${tag}${openingAttributes}>`, ...children, `${pad}</${tag}>`];
}

function componentSource(screen, rootNode, context) {
  const jsx = toJsx(rootNode, 2, context).join("\n");
  const slotNames = [...new Set(context.slots)];
  const actionNames = [...new Set(context.actions)];

  const reactTypes = [slotNames.length > 0 ? "ReactNode" : null, actionNames.length > 0 ? "MouseEvent" : null].filter(
    (name) => name !== null,
  );
  const imports = [
    context.usesLink ? `import { Link } from "react-router-dom";` : null,
    reactTypes.length > 0 ? `import type { ${reactTypes.join(", ")} } from "react";` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const types = [];
  if (slotNames.length > 0) {
    types.push(
      `export interface ${screen.file}Slots {\n${slotNames.map((name) => `  readonly ${JSON.stringify(name)}?: ReactNode;`).join("\n")}\n}`,
    );
  }
  if (actionNames.length > 0) {
    types.push(
      `export interface ${screen.file}Actions {\n${actionNames.map((name) => `  readonly ${JSON.stringify(name)}?: (event: MouseEvent<HTMLElement>) => void;`).join("\n")}\n}`,
    );
  }

  const props = [];
  if (slotNames.length > 0) {
    props.push(`slots`);
  }
  if (actionNames.length > 0) {
    props.push(`actions`);
  }
  const propTypes = [];
  if (slotNames.length > 0) {
    propTypes.push(`readonly slots?: ${screen.file}Slots`);
  }
  if (actionNames.length > 0) {
    propTypes.push(`readonly actions?: ${screen.file}Actions`);
  }
  const signature =
    props.length > 0 ? `{ ${props.join(", ")} }: { ${propTypes.join("; ")} }` : "";

  return `// Generated from design-source/${screen.file}.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
${imports}${imports ? "\n\n" : ""}${types.length > 0 ? `${types.join("\n\n")}\n\n` : ""}export default function ${screen.file}Screen(${signature}) {
  return (
${jsx}
  );
}
`;
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const screen of screens) {
  const html = readFileSync(join(designDir, `${screen.file}.dc.html`), "utf8");
  const document = parse(html);
  const artboard = findByTag(document, "x-dc");
  if (artboard === null) {
    throw new Error(`No <x-dc> artboard in ${screen.file}.dc.html`);
  }
  const rootNode = (artboard.childNodes ?? []).find((child) => child.tagName === "div");
  if (rootNode === undefined) {
    throw new Error(`No root <div> in ${screen.file}.dc.html`);
  }
  const marks = applyMarks(artboard, screen, screen.file);
  // "scrollAll": everything but the last element (the tab bar) scrolls together.
  const elements = (rootNode.childNodes ?? []).filter((child) => child.tagName);
  const scrollBody = screen.scrollAll ? elements.slice(0, -1) : [];
  const context = { marks, rootNode, scrollBody, slots: [], actions: [], usesLink: false, linkTargets: screen.linkTargets ?? {} };
  writeFileSync(join(outDir, `${screen.file}.tsx`), componentSource(screen, rootNode, context));
}

// Each screen is its own chunk, loaded when its route is first opened, so the first visit stays small.
const indexSource = `// Generated by scripts/generate-screens.mjs. Do not edit by hand.
import { lazy, type ComponentType } from "react";

export interface GeneratedScreen {
  readonly path: string;
  readonly title: string;
  readonly Component: ComponentType;
}

export const generatedScreens: readonly GeneratedScreen[] = [
${screens
  .map(
    (screen) =>
      `  { path: ${quoteText(screen.path)}, title: ${quoteText(screen.title)}, Component: lazy(() => import("./${screen.file}")) },`,
  )
  .join("\n")}
];
`;
writeFileSync(join(outDir, "index.ts"), indexSource);

console.log(`Generated ${screens.length} screens (${readdirSync(outDir).length} files) into ${outDir}`);
