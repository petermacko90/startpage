import type { RefObject } from "react";
import { t } from "../../utils/i18n";
import Button from "../Button/Button";
import "./Toast.css";

interface ToastProps {
  show: boolean;
  text: string;
}

interface UndoToastProps extends ToastProps {
  type: "undo";
  undo: () => void;
  undoButtonRef: RefObject<HTMLButtonElement | null>;
}

interface ErrorToastProps extends ToastProps {
  type: "error";
}

export default function Toast(props: UndoToastProps | ErrorToastProps) {
  return (
    <div
      className={`toast ${props.show ? "show" : "hide"}${props.type === "error" ? " error" : ""}`}
      role={props.type === "error" ? "alert" : "status"}
      inert={!props.show}
      aria-hidden={!props.show}
    >
      <span className="toast-text">{props.text}</span>
      {props.type === "undo" && (
        <Button action={() => props.undo()} buttonRef={props.undoButtonRef}>
          {t("undo")}
        </Button>
      )}
    </div>
  );
}
