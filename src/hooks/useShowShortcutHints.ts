import { useEffect, useState } from "react";

export function useShowShortcutHints() {
  const [isAppFocused, setIsAppFocused] = useState<boolean>(
    document.hasFocus(),
  );

  useEffect(() => {
    const onFocus = () => setIsAppFocused(true);
    const onBlur = () => setIsAppFocused(false);

    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const [isAnyModalOpen, setIsAnyModalOpen] = useState<boolean>(
    () => document.querySelector("dialog:modal") !== null,
  );

  useEffect(() => {
    const checkModal = () => {
      const isOpen = document.querySelector("dialog:modal") !== null;
      setIsAnyModalOpen(isOpen);
    };

    const observer = new MutationObserver(() => {
      checkModal();
    });

    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["open"],
      childList: true,
    });

    checkModal();

    return () => observer.disconnect();
  }, []);

  return isAppFocused && !isAnyModalOpen;
}
