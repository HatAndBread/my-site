export default function (strings, ...values) {
  return strings
    .map((s, i) => s + (values[i] ?? ""))
    .join("")
    .replace(/\n\s*/g, "")
    .trim();
}
