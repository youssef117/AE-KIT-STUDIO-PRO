window.addEventListener(
  "DOMContentLoaded",
  () => {

    const stylesheet =
      document.createElement("link");

    stylesheet.rel = "stylesheet";

    stylesheet.href = new URL(
      "./desktop.css",
      window.location.href
    ).href;

    document.head.appendChild(stylesheet);

    const desktopScript =
      document.createElement("script");

    desktopScript.src = new URL(
      "./desktop.js",
      window.location.href
    ).href;

    desktopScript.async = false;

    desktopScript.onerror = () => {

      console.error(
        "AE KIT Desktop interface failed to load."
      );

    };

    document.head.appendChild(desktopScript);

  },
  { once: true }
);
