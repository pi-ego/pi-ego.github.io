// Set this to a public URL or a relative path like "static/pdfs/pi-ego.pdf".
const paperUrl = "";

if (paperUrl.trim()) {
  const link = document.getElementById("paper-link");
  link.href = paperUrl.trim();
  link.removeAttribute("aria-disabled");
  link.removeAttribute("title");
  if (/\.pdf$/i.test(new URL(link.href).pathname)) {
    const meta = document.createElement("meta");
    meta.name = "citation_pdf_url";
    meta.content = link.href;
    document.head.append(meta);
  }
}

// All explanations and result tables are readable without JavaScript.
function setupSwitcher(selector, activate) {
  const group = document.querySelector(selector);
  const buttons = [...group.querySelectorAll("button")];
  function select(button) {
    for (const other of buttons) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    activate(button);
  }
  for (const button of buttons) {
    button.addEventListener("click", () => select(button));
    button.addEventListener("keydown", (event) => {
      const index = buttons.indexOf(button);
      const next = {
        ArrowRight: (index + 1) % buttons.length,
        ArrowLeft: (index + buttons.length - 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      buttons[next].focus();
      select(buttons[next]);
    });
  }
  select(buttons[0]);
  group.hidden = false;
}

setupSwitcher(".stages", (button) => {
  const stage = button.dataset.stage;
  document.querySelector(".method-frame").dataset.view = stage;
  for (const text of document.querySelectorAll(".explanation p")) {
    text.hidden = text.id !== stage;
  }
});

setupSwitcher(".tasks", (button) => {
  for (const table of document.querySelectorAll(".scores")) {
    table.hidden = table.id !== button.getAttribute("aria-controls");
  }
});

const copy = document.querySelector(".copy-bibtex-btn");
const statusText = copy.querySelector(".copy-text");
const citation = document.getElementById("bibtex-code");
let resetTimer;
copy.hidden = false;
copy.addEventListener("click", async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    statusText.textContent = "Copied";
  } catch {
    // On an insecure origin the browser may only allow copying by hand.
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusText.textContent = "Selected for copying";
  }
  resetTimer = setTimeout(() => { statusText.textContent = "Copy BibTeX"; }, 2500);
});

const viewer = document.getElementById("figure-viewer");
if (viewer.showModal) {
  const image = viewer.querySelector("img");
  const viewport = viewer.querySelector(".viewport");
  const zoom = document.getElementById("zoom");
  function setZoom(expanded, x = 0.5, y = 0.5) {
    // Keep labels within reach on phones even for the 2400px method diagram.
    image.style.width = expanded ? Math.round(image.width * 2.2) + "px" : "";
    viewport.classList.toggle("zoomed", expanded);
    zoom.textContent = expanded ? "Fit to screen" : "Zoom in";
    zoom.setAttribute("aria-pressed", String(expanded));
    viewport.scrollTo(
      viewport.scrollWidth * x - viewport.clientWidth / 2,
      viewport.scrollHeight * y - viewport.clientHeight / 2
    );
  }
  zoom.addEventListener("click", () => setZoom(!viewport.classList.contains("zoomed")));
  image.addEventListener("click", (event) => {
    setZoom(!viewport.classList.contains("zoomed"),
      event.offsetX / image.width, event.offsetY / image.height);
  });
  for (const link of document.querySelectorAll(".enlarge")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      viewer.showModal();
      setZoom(false);
    });
  }
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => setZoom(false));
}
