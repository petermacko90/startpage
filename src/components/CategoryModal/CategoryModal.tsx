import { useContext, useRef, useState, type KeyboardEvent } from "react";
import type { Category, Link } from "../../state/models";
import { StateContext } from "../../state/context";
import { selectLink } from "../../state/selectors";
import { deleteLink } from "../../storage/localStorage/links";
import { removeCustomIcon } from "../../storage/customIcon";
import { getNeighborId } from "../../utils/getNeighborId";
import { handleNumericKeys } from "../../utils/keys/handleNumericKeys";
import { isBlockedUrl } from "../../utils/url/isBlockedUrl";
import { t } from "../../utils/i18n";
import { useDeleteWithUndo } from "../../hooks/useDeleteWithUndo";
import { useDialog } from "../../hooks/useDialog";
import { useErrorToast } from "../../hooks/useErrorToast";
import { useFocusById } from "../../hooks/focus/useFocusById";
import AddEditLink from "../AddEditLink/AddEditLink";
import Button from "../Button/Button";
import LinkList from "../LinkList/LinkList";
import Dialog from "../Dialog/Dialog";
import Toast from "../Toast/Toast";
import "./CategoryModal.css";

export default function CategoryModal({
  category,
  close,
}: {
  category: Category;
  close: () => void;
}) {
  const [isAddingLink, setIsAddingLink] = useState(false);
  const [editLinkId, setEditLinkId] = useState<Link["id"] | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const iconSelectorRef = useRef<HTMLInputElement | null>(null);

  function handleAddLink() {
    setEditLinkId(null);
    setIsAddingLink(true);
    setTimeout(() => textInputRef.current?.focus());
  }

  const state = useContext(StateContext);
  const { setIdToFocus, refCallback } = useFocusById();
  const addLinkButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastActiveLinkRef = useRef<Link["id"] | null>(null);

  const { deleteItem, isShowUndo, undo, undoButtonRef } = useDeleteWithUndo({
    onDelete: (linkId) => deleteLink(category.id, linkId),
    getNeighborId: (index) => getNeighborId(category.links, index),
    setIdToFocus,
    removeCustomIcons: (linkId) =>
      removeCustomIcon(selectLink(state)(category.id, linkId)!.customIconId),
    addItemButtonRef: addLinkButtonRef,
  });

  const { dialogRef, setDialogRef } = useDialog(".link", addLinkButtonRef);

  function handleKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (!shouldHandleNumericKeys()) return;
    handleNumericKeys(e, () => dialogRef.current!.querySelectorAll(".link"));
  }

  function shouldHandleNumericKeys(): boolean {
    return !isAddingLink && !editLinkId;
  }

  const { isError, errorMessage, clearError, showErrorToast } =
    useErrorToast(10000);

  function openAllLinks() {
    clearError();
    let errorMessages = "";

    category.links.forEach((link) => {
      if (isBlockedUrl(link.url)) {
        errorMessages += t("openingIsBlocked", link.url);
      } else {
        browser.tabs.create({ url: link.url, active: false });
      }
    });

    if (errorMessages.length > 0) {
      showErrorToast(errorMessages);
    }
  }

  return (
    <Dialog
      closedby={isAddingLink || editLinkId ? "closerequest" : "any"}
      onClose={close}
      onCloseButtonClick={() => dialogRef.current?.close()}
      ref={setDialogRef}
      onKeyDown={handleKeyDown}
      title={category.title || t("noTitle")}
      className="category-modal"
    >
      <LinkList
        category={category}
        setIsAddingLink={setIsAddingLink}
        setEditLinkId={setEditLinkId}
        textInputRef={textInputRef}
        iconSelectorRef={iconSelectorRef}
        shouldShowBadge={shouldHandleNumericKeys()}
        lastActiveLinkRef={lastActiveLinkRef}
        refCallback={refCallback}
        isSynced={!!category.bookmarkFolderId}
      />
      <div className="buttons-container">
        {category.links.length > 1 && (
          <Button action={() => openAllLinks()}>{t("openAllLinks")}</Button>
        )}
        {!category.bookmarkFolderId && (
          <Button action={() => handleAddLink()} buttonRef={addLinkButtonRef}>
            <span>{t("addLink")}</span>
          </Button>
        )}
        <Button action={close}>{t("close")}</Button>
      </div>
      {isAddingLink && (
        <AddEditLink
          key={category.links.length}
          categoryId={category.id}
          linkCount={category.links.length}
          linkId={null}
          cancel={() => {
            setIsAddingLink(false);
            addLinkButtonRef.current?.focus();
          }}
          textInputRef={textInputRef}
        />
      )}
      {editLinkId && (
        <AddEditLink
          key={editLinkId}
          categoryId={category.id}
          linkCount={category.links.length}
          linkId={editLinkId}
          cancel={() => {
            setEditLinkId(null);

            if (lastActiveLinkRef.current) {
              setIdToFocus(lastActiveLinkRef.current);
              lastActiveLinkRef.current = null;
            }
          }}
          textInputRef={textInputRef}
          handleDeleteLink={deleteItem}
          isSynced={!!category.bookmarkFolderId}
          iconSelectorRef={iconSelectorRef}
        />
      )}
      <Toast
        type="undo"
        show={isShowUndo}
        text={t("linkDeleted")}
        undo={undo}
        undoButtonRef={undoButtonRef}
      />
      <Toast type="error" show={isError} text={errorMessage} />
    </Dialog>
  );
}
