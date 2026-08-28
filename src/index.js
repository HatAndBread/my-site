import Nav from "./partials/nav.js";
import colors from "./utils/colors.js";

export default function (_) {
  _("header", { class: "flex column justify-center items-center" }, () => {
    _(
      "h1",
      {
        dataJa: text.ja.title,
        dataEn: text.en.title,
      },
      text.en.title,
    );
    _(
      "aside",
      {
        class: "flex justify-center text",
        style: {
          textAlign: "center",
          fontSize: "0.8rem",
          width: "600px",
          maxWidth: "90vw",
          margin: "1rem",
        },
        dataJa: text.ja.aside,
        dataEn: text.en.aside,
      },
      text.en.aside,
    );
    _("img", {
      class: "rounded",
      src: "public/android-chrome-192x192.png",
      alt: "me",
      width: 128,
      height: 128,
      style: {
        backgroundColor: colors.secondary,
      },
    });
  });

  Nav(_, {
    homeHref: "./",
    musingsHref: "./musings",
    projectsHref: "./projects",
  });
}

const text = {
  en: {
    title: "Joshua Hume",
    aside:
      "Current software engineer, former teacher, tech industry hater, DIYer, slow cyclist, slower runner, tone-deaf musician, maker of maps, good father, ok husband.",
  },
  ja: {
    title: "ヒューム・ジョシュア",
    aside:
      "ソフトウェアエンジニア・元教師・テック業界アンチ・DIY好き・遅いランナー・さらに遅いサイクリスト・音痴なミュージシャン・地図作製者・頑張り中の父親",
  },
};

export const meta = {
  title: "Joshua M. Hume",
};
