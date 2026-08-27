const LANGUAGES = {
  EN: "en",
  JA: "ja",
};
initialize();

function languageSwitcher() {
  return document.getElementById("language-switcher");
}

function initialize() {
  languageSwitcher().addEventListener("change", (e) => {
    switchToLanguage(e.target.value);
  });
  const currentLanguage = localStorage.getItem("language");
  if (currentLanguage === LANGUAGES.JA) {
    languageSwitcher().value = LANGUAGES.JA;
  }
  if (Object.values(LANGUAGES).includes(currentLanguage)) {
    switchToLanguage(currentLanguage);
  } else {
    const navigatorLanguages = navigator.languages;
    if (navigatorLanguages[0].match(/^en/)) {
      switchToLanguage(LANGUAGES.EN);
    } else if (navigatorLanguages.includes("ja")) {
      switchToLanguage(LANGUAGES.JA);
    } else {
      switchToLanguage(LANGUAGES.EN);
    }
  }
}

function switchToLanguage(language) {
  localStorage.setItem("language", language);
  document.querySelector("html").lang = language;

  ({
    en: elementsWithEnglish,
    ja: elementsWithJapanese,
  })
    [language]()
    .forEach((el) => {
      const text = el.dataset[language];
      el.innerText = text;
    });
}

function elementsWithJapanese() {
  return document.querySelectorAll("[data-ja]");
}

function elementsWithEnglish() {
  return document.querySelectorAll("[data-en]");
}
