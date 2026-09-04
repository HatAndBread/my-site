import colors from "../utils/colors.js";

export default function (_, musing) {
  _(
    "article",
    {
      class: "flex column rounded-sm",
      id: musing.en.title
        .replaceAll(/\s/g, "-")
        .replaceAll(/[^a-zA-Z0-9\-]/g, "")
        .toLowerCase(),
      style: {
        width: "90%",
        maxWidth: "600px",
        backgroundColor: colors.surface,
        borderWidth: "1px",
        borderColor: colors.border,
        borderStyle: "solid",
        overflow: "hidden",
      },
    },
    () => {
      _(
        "h2",
        {
          dataJa: musing.ja.title,
          dataEn: musing.en.title,
          style: {
            fontSize: "1.2rem",
            margin: "0",
            width: "100%",
            backgroundColor: colors.primary,
            color: colors.white,
            padding: "0.5rem",
          },
        },
        musing.en.title,
      );
      _("div", { style: { padding: "0.5rem" } }, () => {
        _(
          "time",
          {
            dataJa: musing.ja.date,
            dataEn: musing.en.date,
            style: {
              fontSize: "0.8rem",
              textDecoration: "underline",
              color: colors.muted,
            },
          },
          musing.en.date,
        );
        _(
          "div",
          {
            dataJa: musing.ja.html,
            dataEn: musing.en.html,
            style: {
              marginTop: "0.5rem",
              padding: "0.5rem",
            },
          },
          musing.en.html,
        );
      });
    },
  );
}
