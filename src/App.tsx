import { useEffect } from "react";
import { StateContext } from "./state/context";
import { useExtensionState } from "./hooks/useExtensionState";
import { useShowShortcutHints } from "./hooks/useShowShortcutHints";
import { handleNumericKeys } from "./utils/keys/handleNumericKeys";
import CategoryList from "./components/CategoryList/CategoryList";
import WallpaperContainer from "./components/Wallpaper/WallpaperContainer";
import "./App.css";

export default function App() {
  const { state, isLoading } = useExtensionState();
  const showShortcutHints = useShowShortcutHints();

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
        shouldDisplayHints={showShortcutHints}
        isLoading={isLoading}
      />
      <WallpaperContainer />
    </StateContext>
  );
}
