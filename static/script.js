/* ======================================================
   CRYPTAGE — client‑side logic
   ====================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ── element refs ──
  const btnCesar   = document.getElementById("btn-cesar");
  const btnVernam  = document.getElementById("btn-vernam");
  const btnVigenere  = document.getElementById("btn-vigenere");
  const btnEncrypt = document.getElementById("btn-encrypt");
  const btnDecrypt = document.getElementById("btn-decrypt");
  const inputText  = document.getElementById("input-text");
  const inputKey   = document.getElementById("input-key");
  const keyHint    = document.getElementById("key-hint");
  const btnRun     = document.getElementById("btn-run");
  const errorMsg   = document.getElementById("error-msg");
  const resultBox  = document.getElementById("result-box");
  const resultVal  = document.getElementById("result-value");
  const btnCopy    = document.getElementById("btn-copy");
  const outputPlaceholder = document.getElementById("output-placeholder");

  let algorithm = "cesar";
  let action    = "chiffrement";

  // ── helpers ──
  function activateToggle(group, btn) {
    group.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.add("visible");
    // re-trigger shake
    errorMsg.style.animation = "none";
    void errorMsg.offsetWidth;
    errorMsg.style.animation = "";
  }

  function hideError() {
    errorMsg.classList.remove("visible");
  }

  function updateKeyHint() {
    if (algorithm === "cesar") {
      keyHint.textContent = "(nombre entier)";
      inputKey.placeholder = "Ex: 3";
    } else if (algorithm === "vernam") {
      keyHint.textContent = "(lettres A-Z, même longueur que le texte)";
      inputKey.placeholder = "Ex: CLEF";
    } else {
      // vigenere
      keyHint.textContent = "(lettres A-Z, répétées si nécessaire)";
      inputKey.placeholder = "Ex: CLEF";
    }
  }

  // ── toggle listeners ──
  btnCesar.addEventListener("click", () => {
    algorithm = "cesar";
    activateToggle(document.getElementById("algo-group"), btnCesar);
    updateKeyHint();
  });

  btnVernam.addEventListener("click", () => {
    algorithm = "vernam";
    activateToggle(document.getElementById("algo-group"), btnVernam);
    updateKeyHint();
  });

  btnVigenere.addEventListener("click", () => {
    algorithm = "vigenere";
    activateToggle(document.getElementById("algo-group"), btnVigenere);
    updateKeyHint();
  });

  btnEncrypt.addEventListener("click", () => {
    action = "chiffrement";
    activateToggle(document.getElementById("action-group"), btnEncrypt);
  });

  btnDecrypt.addEventListener("click", () => {
    action = "dechiffrement";
    activateToggle(document.getElementById("action-group"), btnDecrypt);
  });

  // ── run ──
  btnRun.addEventListener("click", async () => {
    hideError();
    resultBox.classList.add("hidden");
    outputPlaceholder.classList.remove("hidden");

    const texte = inputText.value.trim();
    const cle   = inputKey.value.trim();

    if (!texte) { showError("Veuillez entrer un texte."); return; }
    if (!cle)   { showError("Veuillez entrer une clé."); return; }

    // Disable button while processing
    btnRun.disabled = true;
    btnRun.querySelector(".btn-label").textContent = "Traitement...";

    try {
      const res = await fetch("/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ algorithm, action, texte, cle }),
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Une erreur est survenue.");
        return;
      }

      resultVal.textContent = data.resultat;
      resultBox.classList.remove("hidden");
      outputPlaceholder.classList.add("hidden");

    } catch (err) {
      showError("Erreur réseau — impossible de joindre le serveur.");
    } finally {
      btnRun.disabled = false;
      btnRun.querySelector(".btn-label").textContent = "Exécuter";
    }
  });

  // ── copy ──
  btnCopy.addEventListener("click", () => {
    const text = resultVal.textContent;
    navigator.clipboard.writeText(text).then(() => {
      btnCopy.title = "Copié !";
      setTimeout(() => { btnCopy.title = "Copier"; }, 1500);
    });
  });

  // ── keyboard shortcut ──
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      btnRun.click();
    }
  });

  // init
  updateKeyHint();
});
