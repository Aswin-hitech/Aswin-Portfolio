import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const LightboxContext = createContext(null);

export const useLightbox = () => useContext(LightboxContext);

const collectImages = () =>
  Array.from(document.querySelectorAll("img[data-zoom]"))
    .filter(
      (img) =>
        img.src &&
        !img.closest(".lightbox") &&
        img.offsetParent !== null
    )
    .map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt || "Portfolio image",
    }));

function LightboxProvider({ children }) {
  const [viewer, setViewer] = useState(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(null);
  const isOpen = Boolean(viewer);

  const open = useCallback((src) => {
    const items = collectImages();
    if (!items.length) return;

    let index = items.findIndex((item) => item.src === src);
    if (index === -1) index = 0;

    lastFocused.current = document.activeElement;
    setViewer({ items, index });
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const img = target.closest("img[data-zoom]");
      if (!img) return;
      event.preventDefault();
      open(img.currentSrc || img.src);
    };

    const onKey = (event) => {
      const active = document.activeElement;
      if (
        event.key === "Enter" &&
        active instanceof HTMLImageElement &&
        active.hasAttribute("data-zoom")
      ) {
        event.preventDefault();
        open(active.currentSrc || active.src);
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const enhance = () => {
      document.querySelectorAll("img[data-zoom]").forEach((img) => {
        if (img.hasAttribute("tabindex")) return;
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute(
          "aria-label",
          `View ${img.alt || "image"} larger`
        );
      });
    };

    enhance();
    const observer = new MutationObserver(enhance);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setViewer(null);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setViewer((current) =>
          current
            ? {
                ...current,
                index: (current.index + 1) % current.items.length,
              }
            : current
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setViewer((current) =>
          current
            ? {
                ...current,
                index:
                  (current.index - 1 + current.items.length) %
                  current.items.length,
              }
            : current
        );
      }
    };

    window.addEventListener("keydown", onKey, true);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey, true);
      if (lastFocused.current && lastFocused.current.focus) {
        lastFocused.current.focus();
      }
    };
  }, [isOpen]);

  const step = (delta) => {
    setViewer((current) =>
      current
        ? {
            ...current,
            index:
              (current.index + delta + current.items.length) %
              current.items.length,
          }
        : current
    );
  };

  const active = viewer ? viewer.items[viewer.index] : null;
  const total = viewer ? viewer.items.length : 0;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}

      {viewer && active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setViewer(null)}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            onClick={() => setViewer(null)}
            aria-label="Close image viewer"
          >
            ✕
          </button>

          {total > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(event) => {
                event.stopImmediatePropagation();
                step(-1);
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          <figure
            className="lightbox__figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              key={active.src}
              className="lightbox__img"
              src={active.src}
              alt={active.alt}
            />
            <figcaption className="lightbox__caption">
              <span className="lightbox__alt">{active.alt}</span>
              <span className="lightbox__count mono">
                {String(viewer.index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>

          {total > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(event) => {
                event.stopImmediatePropagation();
                step(1);
              }}
              aria-label="Next image"
            >
              ›
            </button>
          )}
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export default LightboxProvider;
