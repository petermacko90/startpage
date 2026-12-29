import { useRef, useState } from "react";
import { Wallpaper } from "@material-symbols-svg/react/icons/wallpaper";
import { t } from "../../utils/i18n";
import { useWallpaper } from "../../hooks/useWallpaper";
import WallpaperDialog from "./WallpaperDialog";
import "./WallpaperContainer.css";

export default function WallpaperContainer() {
  const [showDialog, setShowDialog] = useState(false);
  const wallpaperButtonRef = useRef<HTMLButtonElement | null>(null);
  const { backgroundUrl, setBackgroundUrl } = useWallpaper();

  return (
    <div className="wallpaper-container">
      <button
        className="expanding-button"
        onClick={() => setShowDialog(true)}
        ref={wallpaperButtonRef}
      >
        <span className="expanding-button-icon">
          <Wallpaper />
        </span>
        <span className="expanding-button-text">
          {backgroundUrl ? t("wallpaperChange") : t("wallpaperAdd")}
        </span>
      </button>

      {showDialog && (
        <WallpaperDialog
          backgroundUrl={backgroundUrl}
          setBackgroundUrl={setBackgroundUrl}
          close={() => {
            setShowDialog(false);
            wallpaperButtonRef.current?.focus();
          }}
        />
      )}
    </div>
  );
}
