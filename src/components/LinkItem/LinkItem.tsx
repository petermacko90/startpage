import type { MouseEvent } from "react";
import type { Link } from "../../state/models";
import { useDragAndDrop } from "../../hooks/dragAndDrop/useDragAndDrop";
import { useErrorToast } from "../../hooks/useErrorToast";
import { getHostname } from "../../utils/url/getHostname";
import { t } from "../../utils/i18n";
import { isBlockedUrl } from "../../utils/url/isBlockedUrl";
import PageIcon from "../PageIcon/PageIcon";
import Toast from "../Toast/Toast";
import "./LinkItem.css";

export default function LinkItem({
  link,
  isSynced,
  refCallback,
}: {
  link: Link;
  isSynced: boolean;
  refCallback: (node: HTMLElement | null, itemId: string) => void;
}) {
  const { isDragging, isOver, dndRef } = useDragAndDrop<HTMLAnchorElement>(
    link.id,
    isSynced,
  );

  const { isError, errorMessage, clearError, showErrorToast } =
    useErrorToast(10000);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    clearError();
    if (e.button === 2) return;

    if (isBlockedUrl(link.url)) {
      e.preventDefault();

      showErrorToast(t("browsersBlockInternalPages"));
    }
  };

  return (
    <>
      <a
        href={link.url}
        className={`link${isOver ? " is-over" : ""}${isDragging ? " is-dragging" : ""}`}
        title={link.title}
        ref={(node) => {
          if (dndRef) {
            dndRef.current = node;
          }

          refCallback(node, link.id);
        }}
        data-flip-id={link.id}
        onClick={handleClick}
        onAuxClick={handleClick}
      >
        <span className="link-icon-container">
          <PageIcon
            domain={getHostname(link.url)}
            id={link.customIconId}
            emoji={link.emoji}
          />
        </span>
        <span className="link-title">{link.title}</span>
      </a>
      <Toast type="error" show={isError} text={errorMessage} />
    </>
  );
}
