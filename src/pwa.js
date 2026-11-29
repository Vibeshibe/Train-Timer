(() => {
  if (!["http:", "https:"].includes(location.protocol) || !window.isSecureContext) return;
  const installButton = document.getElementById("install-app");
  let installPrompt;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", async () => {
    const prompt = installPrompt;
    installPrompt = null;
    installButton.hidden = true;
    try {
      await prompt?.prompt();
    } catch {
      // Browsers can dismiss install prompts after a navigation or state change.
    }
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    installButton.hidden = true;
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The timer also runs on hosts where service workers are unavailable.
    });
  }
})();
