"use client";

// Runs before hydration (and before first paint interactions): a keyboard
// user can Tab to the skip link and press Enter while React is still
// loading, so the focus behaviour must not depend on the React onClick
// handler being attached yet. The capture-phase listener also stops the
// event before React's root listener, so the handler below stays a
// fallback for environments where the inline script is blocked.
export const SKIP_LINK_SCRIPT = `(function(){document.documentElement.dataset.skipLinkReady="true";document.addEventListener("click",function(event){var link=event.target&&event.target.closest?event.target.closest(".skip-link"):null;if(!link)return;event.preventDefault();event.stopPropagation();var focus=function(){var target=document.getElementById("main-content");if(!target)return false;target.focus();history.replaceState(null,"","#main-content");return true;};if(focus())return;var observer=new MutationObserver(function(){if(focus())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});window.setTimeout(function(){observer.disconnect();},10000);},true);})();`;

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
