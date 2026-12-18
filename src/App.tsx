import { useEffect, useState } from "react";
import { StateContext } from "./state/context";
import { useExtensionState } from "./hooks/useExtensionState";
import { handleNumericKeys } from "./utils/keys/handleNumericKeys";
import CategoryList from "./components/CategoryList/CategoryList";
import WallpaperContainer from "./components/Wallpaper/WallpaperContainer";
import "./App.css";

export default function App() {
  const { state, isLoading } = useExtensionState();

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

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (document.querySelector("dialog:modal") !== null) return;

      handleNumericKeys(e, () =>
        document.querySelectorAll<HTMLButtonElement>(".category-button"),
      );
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <StateContext value={state}>
      <div className="spacer"></div>
      <CategoryList
        shouldDisplayHints={isAppFocused && !isAnyModalOpen}
        isLoading={isLoading}
      />
      <WallpaperContainer />
    </StateContext>
  );
}
