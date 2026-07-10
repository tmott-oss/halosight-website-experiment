const content = window.siteContent;
const page = document.querySelector("[data-page]");
const nav = document.querySelector("[data-nav]");
const footer = document.querySelector("[data-footer]");
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const modal = document.querySelector("[data-modal]");
const imagePicker = document.querySelector("[data-image-picker]");
const storageKey = "halosight-website-experiment-edits-v1";

let editorActive = false;
let activeImageTarget = null;
let activeDrag = null;
let customCounter = 0;

function html(strings, ...values) {
  return strings.reduce((result, string, index) => `${result}${string}${values[index] ?? ""}`, "");
}

function renderNav() {
  nav.innerHTML = content.nav.map(([label, href]) => `<a href="${href}">${label}</a>`).join("") +
    `<button class="button button-coral button-small" type="button" data-open-modal>See It in Action</button>`;
}

function renderHeroPreview() {
  return html`
    <div class="product-console" aria-label="Halosight product workflow preview">
      <div class="console-topbar">
        <span></span><span></span><span></span>
        <strong>Visit Capture</strong>
      </div>
      <div class="console-grid">
        <section class="listen-panel">
          <p>Listening</p>
          <strong>24:18</strong>
          <div class="waveform" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--h:${26 + (i % 6) * 9}%"></i>`).join("")}</div>
          <button class="record-button" type="button" aria-label="Recording preview"></button>
        </section>
        <section class="summary-panel">
          <p>Draft summary</p>
          <h3>Customer needs faster replenishment and price protection.</h3>
          <ul>
            <li>Follow up with revised quote by Friday</li>
            <li>Log competitor mention on account</li>
            <li>Create expansion opportunity</li>
          </ul>
        </section>
        <section class="crm-panel">
          <p>CRM write-back</p>
          <div><span>Notes</span><strong>Ready</strong></div>
          <div><span>Tasks</span><strong>3</strong></div>
          <div><span>Opportunity</span><strong>Updated</strong></div>
        </section>
      </div>
    </div>`;
}

function renderPage() {
  page.innerHTML = html`
    <section class="hero section-dark" data-custom-host>
      <div class="hero-copy">
        <h1>${content.hero.headline}</h1>
        <p>${content.hero.body}</p>
        <div class="button-row">
          <button class="button button-coral" type="button" data-open-modal>${content.hero.primary}</button>
          <a class="button button-purple" href="#workflow">${content.hero.secondary}</a>
        </div>
        <div class="hero-proof">${content.hero.proof.map((item) => `<span>${item}</span>`).join("")}</div>
      </div>
      <div class="hero-visual">
        ${renderHeroPreview()}
      </div>
    </section>

    <section id="problem" class="section section-light problem-section" data-custom-host>
      <div class="split-heading">
        <div>
          <p class="section-label">The problem</p>
          <h2>${content.problem.heading}</h2>
        </div>
        <p>${content.problem.body}</p>
      </div>
      <div class="problem-grid">
        ${content.problem.cards.map(([title, body], index) => html`
          <article>
            <span class="number-tag">${String(index + 1).padStart(2, "0")}</span>
            <h3>${title}</h3>
            <p>${body}</p>
          </article>
        `).join("")}
      </div>
      <div class="cost-rail">${content.cost.map((item) => `<strong>${item}</strong>`).join("")}</div>
    </section>

    <section id="workflow" class="section section-dark workflow-section" data-custom-host>
      <div class="section-heading centered">
        <p class="section-label">How it works</p>
        <h2>From customer conversation to CRM update in minutes.</h2>
        <p>Capture the visit. Organize what matters. Rep reviews. CRM gets updated. Team follows through.</p>
      </div>
      <div class="workflow-timeline">
        ${content.workflow.map(([title, body], index) => html`
          <button class="workflow-step ${index === 0 ? "is-active" : ""}" type="button" data-step-index="${index}">
            <span>${index + 1}</span>
            <strong>${title}</strong>
            <small>${body}</small>
          </button>
        `).join("")}
      </div>
      <aside class="workflow-preview" data-workflow-preview>
        <span>Current step</span>
        <h3>${content.workflow[0][0]}</h3>
        <p>${content.workflow[0][1]}</p>
      </aside>
    </section>

    <section id="roles" class="section section-light role-section" data-custom-host>
      <div class="section-heading">
        <p class="section-label">Who it helps</p>
        <h2>One workflow. Different reasons to care.</h2>
      </div>
      <div class="role-tabs" data-role-tabs>
        ${content.roles.map(([label], index) => `<button class="${index === 0 ? "is-active" : ""}" type="button" data-role-index="${index}">${label}</button>`).join("")}
      </div>
      <div class="role-panel" data-role-panel>
        <h3>${content.roles[0][1]}</h3>
        <p>${content.roles[0][2]}</p>
      </div>
    </section>

    <section id="assistant" class="section section-dark assistant-section" data-custom-host>
      <div class="assistant-copy">
        <p class="section-label">Slide-deck inspired</p>
        <h2>${content.assistant.heading}</h2>
        <p>${content.assistant.body}</p>
        <div class="assistant-stages">
          ${content.assistant.stages.map(([title, body]) => `<article><strong>${title}</strong><p>${body}</p></article>`).join("")}
        </div>
      </div>
      <figure class="gif-frame">
        <img src="./assets/slide3-ai-assistant.gif" alt="Animated Halosight AI assistant workflow" loading="lazy" data-edit-image="Animated AI assistant workflow" />
        <figcaption>Animated workflow from the existing slide-inspired section</figcaption>
      </figure>
    </section>

    <section id="proof" class="section section-dark proof-section" data-custom-host>
      <div class="section-heading centered">
        <p class="section-label">ROI Customer Proofs</p>
        <h2>Proof that conversation capture changes the operating rhythm.</h2>
        <p>Use approved public proof points here. Keep customer names and quantified claims validated before publication.</p>
      </div>
      <div class="metric-grid">
        ${content.proof.metrics.map(([value, title, body]) => `<article><strong>${value}</strong><h3>${title}</h3><p>${body}</p></article>`).join("")}
      </div>
      <div class="quote-track">
        ${content.proof.quotes.map((quote) => `<blockquote>${quote}</blockquote>`).join("")}
      </div>
    </section>

    <section id="roi" class="section section-light roi-section" data-custom-host>
      <div class="section-heading centered">
        <p class="section-label">ROI Framework</p>
        <h2>Six ways Halosight pays for itself.</h2>
        <p>Quantified returns across time, revenue, capacity, and execution.</p>
      </div>
      <div class="roi-grid">
        ${content.roi.map(([value, title, body]) => `<article><strong>${value}</strong><h3>${title}</h3><p>${body}</p></article>`).join("")}
      </div>
    </section>

    <section id="security" class="section section-dark security-section" data-custom-host>
      <div>
        <p class="section-label">Security and trust</p>
        <h2>Built for trusted customer data capture.</h2>
        <p>Halosight helps teams capture customer conversations responsibly, with rep review, controlled CRM updates, and enterprise-ready security practices.</p>
      </div>
      <div class="security-card">
        <div class="badge-row">
          <span class="soc2-badge">SOC 2<br /><small>Compliant</small></span>
          <img src="./assets/hipaa-compliant-badge.png" alt="HIPAA compliant badge" loading="lazy" data-edit-image="HIPAA compliant badge" />
        </div>
        ${content.security.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p></article>`).join("")}
      </div>
    </section>

    <section id="resources" class="section section-light resources-section" data-custom-host>
      <div class="section-heading">
        <p class="section-label">Resources</p>
        <h2>Educate the market around customer conversation capture.</h2>
        <p>These lanes replace generic AI advice with the business problem Halosight owns.</p>
      </div>
      <div class="resource-grid">
        ${content.resources.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p><a href="#contact">Draft article</a></article>`).join("")}
      </div>
    </section>

    <section id="contact" class="final-cta section-dark" data-custom-host>
      <h2>Stop letting customer conversations disappear.</h2>
      <p>Show field teams how to capture visits, improve CRM quality, and turn customer signals into revenue action.</p>
      <button class="button button-coral" type="button" data-open-modal>See Halosight in Action</button>
    </section>`;
}

function renderFooter() {
  footer.innerHTML = html`
    <div>
      <a class="footer-brand" href="#top">Halosight</a>
      <p>Customer conversations are where revenue is created or lost.</p>
    </div>
    <div>
      <h2>Prototype</h2>
      <a href="#workflow">How it works</a>
      <a href="#proof">ROI proof</a>
      <a href="#security">Security</a>
    </div>
    <div>
      <h2>Current links</h2>
      <a href="https://halosight.com/about">About</a>
      <a href="https://halosight.com/security">Security</a>
      <a href="https://halosight.com/contact">Contact</a>
    </div>
    <div>
      <h2>Repo target</h2>
      <p>tmott-oss/halosight-website-experiment</p>
    </div>`;
}

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 10);
}

function openModal() {
  if (editorActive) return;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector("input")?.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

const editableSelector = [
  "main h1", "main h2", "main h3", "main p", "main strong", "main small", "main li",
  "main span:not(.brand span):not(.nav-toggle span)", "main blockquote", "main a.button",
  "footer h2", "footer p", "footer a"
].join(", ");

const excludedEditableSelector = ".editor-toolbar *, .modal *, form *, button, input, textarea, .site-nav *, [data-custom-item] *";

function getEditableFields() {
  return [...document.querySelectorAll(editableSelector)]
    .filter((element) => !element.closest(excludedEditableSelector))
    .filter((element) => element.textContent.trim().length > 0);
}

function prepareEditableFields() {
  getEditableFields().forEach((element, index) => {
    element.dataset.editorId ||= `field-${index}`;
    element.classList.add("editor-field");
    element.setAttribute("spellcheck", "true");
  });
  document.querySelectorAll("img[data-edit-image]").forEach((image, index) => {
    image.dataset.imageId ||= `image-${index}`;
  });
}

function setEditorMode(active) {
  editorActive = active;
  document.body.classList.toggle("editor-active", active);
  document.querySelector("[data-editor-toggle]").textContent = active ? "Done" : "Edit";
  document.querySelector("[data-editor-status]").textContent = active ? "Click text or images" : "View mode";
  getEditableFields().forEach((element) => {
    element.contentEditable = active ? "true" : "false";
  });
  document.querySelectorAll(".custom-text-content").forEach((element) => {
    element.contentEditable = active ? "true" : "false";
  });
}

function serializeEdits() {
  const text = {};
  getEditableFields().forEach((element) => {
    text[element.dataset.editorId] = element.innerHTML;
  });
  const images = {};
  document.querySelectorAll("img[data-edit-image]").forEach((image) => {
    images[image.dataset.imageId] = { src: image.getAttribute("src") || "", alt: image.alt || "" };
  });
  return { text, images, customItems: serializeCustomItems() };
}

function saveEdits(showStatus = true) {
  localStorage.setItem(storageKey, JSON.stringify(serializeEdits()));
  if (showStatus) document.querySelector("[data-editor-status]").textContent = "Saved in this browser";
}

function applyEdits() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return;
  try {
    const edits = JSON.parse(raw);
    getEditableFields().forEach((element) => {
      if (edits.text?.[element.dataset.editorId]) element.innerHTML = edits.text[element.dataset.editorId];
    });
    document.querySelectorAll("img[data-edit-image]").forEach((image) => {
      const saved = edits.images?.[image.dataset.imageId];
      if (!saved) return;
      if (saved.src) image.src = saved.src;
      image.alt = saved.alt || image.alt;
    });
    renderCustomItems(edits.customItems || []);
  } catch (error) {
    console.warn("Unable to restore edits.", error);
  }
}

function cleanCloneForExport() {
  const clone = document.documentElement.cloneNode(true);
  clone.querySelector(".editor-toolbar")?.remove();
  clone.querySelector("[data-image-picker]")?.remove();
  clone.querySelectorAll('script[src="./script.js"], script[src="./content.js"]').forEach((script) => script.remove());
  clone.querySelectorAll(".custom-drag-handle, [data-image-replace]").forEach((element) => element.remove());
  clone.querySelectorAll("[contenteditable]").forEach((element) => element.removeAttribute("contenteditable"));
  clone.querySelector("body")?.classList.remove("editor-active", "modal-open");
  return `<!doctype html>\n${clone.outerHTML}`;
}

function exportHtml() {
  saveEdits(false);
  const blob = new Blob([cleanCloneForExport()], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "halosight-website-experiment-edited.html";
  link.click();
  URL.revokeObjectURL(url);
  document.querySelector("[data-editor-status]").textContent = "Exported edited HTML";
}

function chooseImageFor(image) {
  activeImageTarget = image;
  imagePicker.value = "";
  imagePicker.click();
}

function replaceImageFromFile(file) {
  if (!file || !activeImageTarget) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    activeImageTarget.src = reader.result;
    activeImageTarget.alt = file.name.replace(/\.[^.]+$/, "");
    saveEdits();
  });
  reader.readAsDataURL(file);
}

function nextCustomId() {
  customCounter += 1;
  return `custom-${Date.now()}-${customCounter}`;
}

function addCustomItem(type, data = {}) {
  const hosts = [...document.querySelectorAll("[data-custom-host]")];
  const host = data.host ? document.querySelector(`[data-custom-host="${data.host}"]`) : hosts.find((item) => item.getBoundingClientRect().bottom > 120) || hosts[0];
  if (!host) return null;
  host.dataset.customHost ||= `host-${hosts.indexOf(host)}`;
  const item = document.createElement(type === "image" ? "figure" : "div");
  item.className = `custom-layer-item ${type === "image" ? "custom-image-box" : "custom-text-box"}`;
  item.dataset.customItem = data.id || nextCustomId();
  item.dataset.customType = type;
  item.tabIndex = 0;
  const handle = document.createElement("button");
  handle.className = "custom-drag-handle";
  handle.type = "button";
  handle.textContent = "Move";
  if (type === "image") {
    item.innerHTML = `<img alt="${data.alt || "Editable image"}" data-edit-image="Custom image" src="${data.src || ""}" /><figcaption>Image field</figcaption><button class="image-field-button" type="button" data-image-replace>Replace image</button>`;
    item.prepend(handle);
  } else {
    item.append(handle);
    const body = document.createElement("div");
    body.className = "custom-text-content editor-field";
    body.innerHTML = data.html || "Click to edit this text box.";
    item.append(body);
  }
  item.style.left = `${data.left ?? 24}px`;
  item.style.top = `${data.top ?? 80}px`;
  if (data.width) item.style.width = `${data.width}px`;
  host.append(item);
  setEditorMode(true);
  if (!data.restoring) saveEdits(false);
  return item;
}

function serializeCustomItems() {
  return [...document.querySelectorAll("[data-custom-item]")].map((item) => ({
    id: item.dataset.customItem,
    type: item.dataset.customType,
    host: item.closest("[data-custom-host]")?.dataset.customHost,
    left: parseFloat(item.style.left) || 0,
    top: parseFloat(item.style.top) || 0,
    width: Math.round(item.getBoundingClientRect().width),
    html: item.querySelector(".custom-text-content")?.innerHTML || "",
    src: item.querySelector("img")?.getAttribute("src") || "",
    alt: item.querySelector("img")?.getAttribute("alt") || ""
  }));
}

function renderCustomItems(items) {
  document.querySelectorAll("[data-custom-item]").forEach((item) => item.remove());
  items.forEach((item) => addCustomItem(item.type, { ...item, restoring: true }));
  setEditorMode(false);
}

function startDrag(event) {
  if (!editorActive) return;
  const handle = event.target.closest(".custom-drag-handle");
  if (!handle) return;
  const item = handle.closest("[data-custom-item]");
  const rect = item.getBoundingClientRect();
  activeDrag = { item, host: item.closest("[data-custom-host]"), x: event.clientX - rect.left, y: event.clientY - rect.top };
  event.preventDefault();
}

function moveDrag(event) {
  if (!activeDrag) return;
  const hostRect = activeDrag.host.getBoundingClientRect();
  const itemRect = activeDrag.item.getBoundingClientRect();
  const left = Math.max(0, Math.min(hostRect.width - itemRect.width, event.clientX - hostRect.left - activeDrag.x));
  const top = Math.max(0, Math.min(hostRect.height - itemRect.height, event.clientY - hostRect.top - activeDrag.y));
  activeDrag.item.style.left = `${Math.round(left)}px`;
  activeDrag.item.style.top = `${Math.round(top)}px`;
}

function endDrag() {
  if (activeDrag) saveEdits(false);
  activeDrag = null;
}

renderNav();
renderPage();
renderFooter();
document.querySelectorAll("[data-custom-host]").forEach((host, index) => {
  host.dataset.customHost ||= `host-${index}`;
});
prepareEditableFields();
applyEdits();
setEditorMode(false);
setHeaderState();

window.addEventListener("scroll", setHeaderState);
navToggle?.addEventListener("click", () => {
  const open = !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) nav.classList.remove("is-open");
});
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-modal]")) openModal();
  if (event.target.closest("[data-close-modal]")) closeModal();
  const workflowStep = event.target.closest("[data-step-index]");
  if (workflowStep && !editorActive) {
    const index = Number(workflowStep.dataset.stepIndex);
    document.querySelectorAll("[data-step-index]").forEach((step) => step.classList.remove("is-active"));
    workflowStep.classList.add("is-active");
    const preview = document.querySelector("[data-workflow-preview]");
    preview.querySelector("h3").textContent = content.workflow[index][0];
    preview.querySelector("p").textContent = content.workflow[index][1];
  }
  const role = event.target.closest("[data-role-index]");
  if (role && !editorActive) {
    const index = Number(role.dataset.roleIndex);
    document.querySelectorAll("[data-role-index]").forEach((tab) => tab.classList.remove("is-active"));
    role.classList.add("is-active");
    const panel = document.querySelector("[data-role-panel]");
    panel.querySelector("h3").textContent = content.roles[index][1];
    panel.querySelector("p").textContent = content.roles[index][2];
  }
  const replace = event.target.closest("[data-image-replace]");
  if (replace) chooseImageFor(replace.closest("[data-custom-item]")?.querySelector("img[data-edit-image]"));
  const editableImage = event.target.closest("img[data-edit-image]");
  if (editorActive && editableImage) chooseImageFor(editableImage);
});
document.addEventListener("pointerdown", startDrag);
document.addEventListener("pointermove", moveDrag);
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
document.querySelector("[data-editor-toggle]").addEventListener("click", () => {
  setEditorMode(!editorActive);
  if (!editorActive) saveEdits();
});
document.querySelector("[data-editor-save]").addEventListener("click", () => saveEdits());
document.querySelector("[data-editor-export]").addEventListener("click", exportHtml);
document.querySelector("[data-editor-reset]").addEventListener("click", () => {
  if (window.confirm("Reset saved browser edits for this prototype?")) {
    localStorage.removeItem(storageKey);
    window.location.reload();
  }
});
document.querySelector("[data-editor-add-text]").addEventListener("click", () => addCustomItem("text"));
document.querySelector("[data-editor-add-image]").addEventListener("click", () => addCustomItem("image"));
imagePicker.addEventListener("change", (event) => replaceImageFromFile(event.target.files?.[0]));
document.querySelector("[data-contact-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.querySelector("[data-contact-status]").textContent = "Test request captured locally.";
  event.currentTarget.reset();
});
