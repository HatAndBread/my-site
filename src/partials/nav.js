export default function (_, { homeHref, musingsHref, projectsHref }) {
  _("nav", () => {
    _("ul", { class: "flex gap-0-5 justify-center w-full unstyled-ul" }, () => {
      _("li", () => {
        _("a", { href: homeHref, dataJa: ja.home, dataEn: en.home }, en.home);
      });
      _("li", () => {
        _(
          "a",
          {
            href: projectsHref,
            dataJa: ja.projects,
            dataEn: en.projects,
          },
          en.projects,
        );
      });
      _("li", () => {
        _(
          "a",
          { href: musingsHref, dataJa: ja.musings, dataEn: en.musings },
          en.musings,
        );
      });
    });
  });
}

const en = {
  home: "Home",
  musings: "Musings",
  projects: "Projects",
};
const ja = {
  home: "ホーム",
  musings: "ことば",
  projects: "プロジェクト",
};
