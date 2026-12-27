import type { MouseEventHandler, ReactNode, RefObject } from "react";
import "./Button.css";

export default function Button({
  action,
  children,
  type = "default",
  disabled,
  title,
  buttonRef,
}: {
  action: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
  type?: "default" | "danger";
  disabled?: boolean;
  title?: string;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      type="button"
      className={`button ${type}`}
      onClick={action}
      disabled={disabled}
      title={title}
      aria-label={title}
      ref={buttonRef}
    >
      {children}
    </button>
  );
}
