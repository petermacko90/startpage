import { useEffect, useState } from "react";
import { BACKGROUND_KEY } from "../constants";
import { getImage } from "../storage/indexedDB";

export function useWallpaper() {
  const [backgroundUrl, setBackgroundUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;

    async function loadBackground() {
      const blob = await getImage(BACKGROUND_KEY);

      if (blob) {
        objectUrl = URL.createObjectURL(blob);
        setBackgroundUrl(objectUrl);
      }
    }

    loadBackground();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  useEffect(() => {
    if (backgroundUrl) {
      document.body.style.backgroundImage = `url(${backgroundUrl})`;
    } else {
      document.body.style.backgroundImage = "none";
    }
  }, [backgroundUrl]);

  return { backgroundUrl, setBackgroundUrl };
}
