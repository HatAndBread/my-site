export default function () {
  let template = "";
  const _ = (tagName, attrs, children) => {
    if (tagName === "doctype") {
      template += `<!DOCTYPE html>`;
      return;
    }
    if (tagName === "text") {
      template += attrs;
      return;
    }
    if (typeof attrs === "function") {
      children = attrs;
      attrs = {};
    }
    if (typeof attrs === "string") {
      template += `<${tagName}>${attrs}</${tagName}>`;
      return;
    }
    let attrsString = Object.entries(attrs || {})
      .map(([key, value]) => {
        let v = value;
        if (
          key === "style" &&
          Object.getPrototypeOf(value || {}) === Object.prototype
        ) {
          v = Object.entries(value)
            .map(
              ([style, styleValue]) => `${camelToKebab(style)}: ${styleValue}`,
            )
            .join("; ");
        }
        if (typeof value === "boolean") return `${camelToKebab(key)}`;
        return `${camelToKebab(key)}="${v}"`;
      })
      .join(" ");
    attrsString = attrsString.length > 0 ? ` ${attrsString}` : "";
    if (isVoidTag(tagName)) {
      template += `<${tagName}${attrsString}>`;
      return;
    }
    template += `<${tagName}${attrsString}>`;
    if (typeof children === "string") {
      template += children;
    } else {
      children?.();
    }
    template += `</${tagName}>`;
  };

  return {
    _,
    getTemplate: () => template,
  };
}

function camelToKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function isVoidTag(tag) {
  return [
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ].includes(tag);
}
