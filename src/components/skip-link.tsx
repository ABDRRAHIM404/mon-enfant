"use client";

export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#main-content"
      onClick={(event) => {
        const target = document.getElementById("main-content");
        if (!target) return;
        event.preventDefault();
        target.focus({ preventScroll: false });
        history.replaceState(null, "", "#main-content");
      }}
    >
      Aller au contenu principal
    </a>
  );
}
