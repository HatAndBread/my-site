import html from "./html.js";

export default function (values) {
  console.log({ html });
  return html`
    <nav class="flex-center text-sm">
      <ul class="flex">
        <li><a href="${values.home}">Home</a></li>
        <li><a href="${values.projects}">Projects</a></li>
        <li><a href="${values.musings}">Musings</a></li>
      </ul>
    </nav>
  `;
}
