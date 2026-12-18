import { useEffect, useState } from "react";
import type { Category } from "../state/models";
import { initialState } from "../state/context";
import { getState } from "../storage/localStorage/common";

export function useExtensionState() {
  const [state, setState] = useState(initialState);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getState().then((state) => {
      setState(state);
      setIsLoading(false);
    });

    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: chrome.storage.AreaName,
    ) => {
      if (areaName === "local" && (changes.categories || changes.undoState)) {
        setState({
          categories: changes.categories.newValue as Category[],
          undoState: changes.undoState?.newValue as Category[] | undefined,
        });
      }
    };

    browser.storage.onChanged.addListener(handleStorageChange);
    return () => browser.storage.onChanged.removeListener(handleStorageChange);
  }, []);

  return { state, isLoading };
}
