let isViewerBound = false;

let scale = 1;
let translateX = 0;
let translateY = 0;

let isDragging = false;
let activePointerId = null;
let startX = 0;
let startY = 0;

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.25;

function getViewerElements() {
  return {
    modal: document.getElementById("imageViewerModal"),
    stage: document.getElementById("ivStage"),
    img: document.getElementById("ivImage"),
    captionEl: document.getElementById("ivCaption"),
    zoomLevelEl: document.getElementById("ivZoomLevel"),
    btnZoomIn: document.getElementById("ivZoomIn"),
    btnZoomOut: document.getElementById("ivZoomOut"),
    btnReset: document.getElementById("ivReset"),
    btnClose: document.getElementById("ivClose"),
  };
}

function updateTransform() {
  const { stage, img, zoomLevelEl } = getViewerElements();
  if (!stage || !img || !zoomLevelEl) return;

  img.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  zoomLevelEl.textContent = `${Math.round(scale * 100)}%`;
  stage.classList.toggle("zoomed", scale > 1);
}

function resetZoom() {
  const { stage } = getViewerElements();
  scale = 1;
  translateX = 0;
  translateY = 0;
  isDragging = false;
  activePointerId = null;
  if (stage) stage.classList.remove("dragging");
  updateTransform();
}

function setZoom(newScale) {
  scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));
  if (scale === 1) {
    translateX = 0;
    translateY = 0;
  }
  updateTransform();
}

export function closeImageViewer() {
  const { modal, img } = getViewerElements();
  resetZoom();
  if (modal) {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }
  if (img) img.src = "";
  document.body.style.overflow = "";
}

function bindViewerEvents() {
  if (isViewerBound) return;

  const {
    modal,
    stage,
    btnZoomIn,
    btnZoomOut,
    btnReset,
    btnClose,
  } = getViewerElements();

  if (!modal || !stage || !btnZoomIn || !btnZoomOut || !btnReset || !btnClose) {
    return;
  }

  isViewerBound = true;

  btnZoomIn.addEventListener("click", () => setZoom(scale + ZOOM_STEP));
  btnZoomOut.addEventListener("click", () => setZoom(scale - ZOOM_STEP));
  btnReset.addEventListener("click", resetZoom);
  btnClose.addEventListener("click", closeImageViewer);

  stage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      setZoom(scale + delta);
    },
    { passive: false }
  );

  stage.addEventListener("dblclick", () => {
    scale > 1 ? resetZoom() : setZoom(2);
  });

  stage.addEventListener("pointerdown", (e) => {
    if (scale <= 1) return;
    activePointerId = e.pointerId;
    stage.setPointerCapture(activePointerId);
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    stage.classList.add("dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    updateTransform();
  });

  function stopDragging(e) {
    if (!isDragging) return;
    if (e && activePointerId !== null && stage.hasPointerCapture(activePointerId)) {
      stage.releasePointerCapture(activePointerId);
    }
    isDragging = false;
    activePointerId = null;
    stage.classList.remove("dragging");
  }

  stage.addEventListener("pointerup", stopDragging);
  stage.addEventListener("pointercancel", stopDragging);

  stage.addEventListener("click", (e) => {
    if (e.target === stage && scale === 1) {
      closeImageViewer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") closeImageViewer();
    if (e.key === "+" || e.key === "=") setZoom(scale + ZOOM_STEP);
    if (e.key === "-") setZoom(scale - ZOOM_STEP);
    if (e.key === "0") resetZoom();
  });
}

export function ShowImageViewer() {
  const ImageViewerOuterHTML = `
    <div id="imageViewerModal" class="iv-modal" aria-hidden="true">
      <div class="iv-toolbar">
        <span id="ivCaption" class="iv-caption"></span>
        <div class="iv-controls">
          <button type="button" id="ivZoomOut" class="iv-btn" title="تصغير (-)">−</button>
          <span id="ivZoomLevel" class="iv-zoom-level">100%</span>
          <button type="button" id="ivZoomIn" class="iv-btn" title="تكبير (+)">+</button>
          <button type="button" id="ivReset" class="iv-btn" title="الحجم الأصلي">إعادة ضبط</button>
          <button type="button" id="ivClose" class="iv-btn iv-close" title="إغلاق (Esc)">✕</button>
        </div>
      </div>

      <div id="ivStage" class="iv-stage">
        <img id="ivImage" class="iv-image" src="" alt="صورة السؤال" draggable="false" />
      </div>
    </div>
  `;

  if (!document.getElementById("imageViewerModal")) {
    document.body.insertAdjacentHTML("beforeend", ImageViewerOuterHTML);
  }

  bindViewerEvents();
}

export function OpenImageViewer(src, caption = "") {
  if (!src) return;
  ShowImageViewer();

  const { modal, img, captionEl } = getViewerElements();
  if (!modal || !img) return;

  img.src = src;
  if (captionEl) captionEl.textContent = caption;
  resetZoom();

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}