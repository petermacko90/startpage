import { useState, type Dispatch, type SetStateAction } from "react";
import { MAX_INDEX_FOR_NUMBER_BADGE } from "../../constants";
import type { Category } from "../../state/models";
import { useDragAndDrop } from "../../hooks/dragAndDrop/useDragAndDrop";
import { getHostname } from "../../utils/url/getHostname";
import { t } from "../../utils/i18n";
import CategoryModal from "../CategoryModal/CategoryModal";
import EditCategoryDialog from "../AddEditCategory/EditCategoryDialog";
import EditButton from "../Button/EditButton/EditButton";
import NumberBadge from "../NumberBadge/NumberBadge";
import PageIcon from "../PageIcon/PageIcon";
import "./CategoryItem.css";

export default function CategoryItem({
  category,
  shouldDisplayHints,
  deleteCategory,
  setIdToFocus,
  refCallback,
}: {
  category: Category;
  shouldDisplayHints: boolean;
  deleteCategory: (categoryId: Category["id"], index: number) => void;
  setIdToFocus: Dispatch<SetStateAction<Category["id"] | null>>;
  refCallback: (node: HTMLElement | null, itemId: string) => void;
}) {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showEditCategory, setShowEditCategory] = useState(false);

  const { isDragging, isOver, dndRef } = useDragAndDrop<HTMLDivElement>(
    category.id,
  );

  return (
    <div
      className={`category${isOver ? " is-over" : ""}${isDragging ? " is-dragging" : ""}`}
      ref={dndRef}
      data-flip-id={category.id}
    >
      <button
        className="category-button category-item"
        onClick={() => setShowCategoryModal(true)}
        title={category.title || t("noTitle")}
        ref={(node) => refCallback(node, category.id)}
      >
        <span className="category-icon">
          {category.customIconId || category.emoji ? (
            <PageIcon
              domain=""
              id={category.customIconId}
              emoji={category.emoji}
              size="48px"
            />
          ) : (
            category.links
              .slice(0, 4)
              .map((link) => (
                <PageIcon
                  key={link.id}
                  domain={getHostname(link.url)}
                  id={link.customIconId}
                  emoji={link.emoji}
                  size="24px"
                />
              ))
          )}
        </span>
        <span className="category-title overflow">{category.title}</span>
      </button>
      {shouldDisplayHints && category.order <= MAX_INDEX_FOR_NUMBER_BADGE && (
        <NumberBadge index={category.order} />
      )}
      <EditButton action={() => setShowEditCategory(true)} />
      {showCategoryModal && (
        <CategoryModal
          category={category}
          close={() => {
            setShowCategoryModal(false);
            setIdToFocus(category.id);
          }}
        />
      )}
      {showEditCategory && (
        <EditCategoryDialog
          category={category}
          close={() => {
            setIdToFocus(category.id);
            setShowEditCategory(false);
          }}
          handleDeleteCategory={(id, index) => {
            deleteCategory(id, index);
            setShowEditCategory(false);
          }}
        />
      )}
    </div>
  );
}
