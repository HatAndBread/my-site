import Article from "./article.js";

const en = {
  title: "Why bother?",
  time: "August 27, 2026",
};

const ja = {
  title: "なぜこんなにしてるの？",
  time: "2026年8月27日",
};
export default function (_) {
  Article(_, {
    text: { en, ja },
    content: (_) => {
      _("p", {}, "I'm not sure what to write here.");
    },
  });
}
