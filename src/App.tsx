import { StateContext } from "./state/context";
import { useExtensionState } from "./hooks/useExtensionState";
import { useShortcuts } from "./hooks/useShortcuts";
import CategoryList from "./components/CategoryList/CategoryList";
import WallpaperContainer from "./components/Wallpaper/WallpaperContainer";
import "./App.css";

export default function App() {
  const { state, isLoading } = useExtensionState();
  const { showShortcutHints } = useShortcuts();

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
