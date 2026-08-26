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
    let attrsString = Object.entries(attrs || {})
      .map(([key, value]) => `${key}="${value}"`)
      .join(" ");
    attrsString = attrsString.length > 0 ? ` ${attrsString}` : "";
    if (isVoidTag(tagName)) {
      template += `<${tagName}${attrsString}>`;
      return;
    }
    template += `<${tagName}${attrsString}>`;
    children?.();
    template += `</${tagName}>`;
  };

  return {
    _,
    getTemplate: () => template,
  };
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
