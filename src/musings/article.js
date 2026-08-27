export default function (_, { text, content }) {
  _("article", { class: "flex column justify-center items-center" }, () => {
    _(
      "h2",
      {
        dataJa: text.ja.title,
        dataEn: text.en.title,
        style: { fontSize: "1.2rem", margin: "0" },
      },
      text.en.title,
    );
    _(
      "time",
      {
        dataJa: text.ja.time,
        dataEn: text.en.time,
        style: { fontSize: "0.8rem" },
      },
      text.en.time,
    );
    content(_);
  });
}
