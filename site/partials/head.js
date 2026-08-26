import html from "./html.js";

export default function (values) {
  return html`
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta http-equiv="X-UA-Compatible" content="ie=edge" />

      <title>${values.title}</title>
      <link rel="stylesheet" href="style.css" />
    </head>
  `;
}
