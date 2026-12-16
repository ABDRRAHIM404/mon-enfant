"use client";

export function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#main-content"
      onClick={(event) => {
        event.preventDefault();
        const focusTarget = () => {
          const target = document.getElementById("main-content");
          if (!target) return false;
          target.focus({ preventScroll: false });
          history.replaceState(null, "", "#main-content");
          return true;
        };
        if (focusTarget()) return;
        // The heading may still be streaming in (loading skeleton shown):
        // wait for it instead of dropping the skip navigation.
        const observer = new MutationObserver(() => {
          if (focusTarget()) observer.disconnect();
        });
        observer.observe(document.body, { childList: true, subtree: true });
        window.setTimeout(() => observer.disconnect(), 10000);
      }}
    >
      Aller au contenu principal
    </a>
  );
}
