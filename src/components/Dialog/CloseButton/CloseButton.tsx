import type { MouseEventHandler } from "react";
import { Close } from "@material-symbols-svg/react/icons/close";
import { t } from "../../../utils/i18n";
import "./CloseButton.css";

export default function CloseButton({
  action,
}: {
  action: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      title={t("close")}
      aria-label={t("close")}
      className="close-button"
      onClick={action}
    >
      <Close size={20} aria-hidden="true" />
    </button>
  );
}
