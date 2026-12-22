import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "../../../icons";
import { cn } from "../../../utils/cn";
import { Button } from "../Button";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  "aria-label": string;
  side?: "left" | "right";
  header?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  isOpen,
  onClose,
  "aria-label": ariaLabel,
  side = "left",
  header,
  children,
  footer,
}: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-y-0 m-0 h-dvh max-h-none w-full max-w-sm bg-transparent p-0 backdrop:bg-neutral-950/40",
        side === "left" ? "left-0 right-auto" : "right-0 left-auto",
      )}
    >
      <div className="flex h-full w-full flex-col bg-white px-4 py-6 shadow-xl">
        <div className="flex items-center justify-between pb-6">
          <div>{header}</div>
          <Button
            variant="tertiary"
            size="medium"
            iconOnly
            icon={<CloseIcon />}
            aria-label="Close drawer"
            onClick={onClose}
          />
        </div>

        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && <div className="flex flex-col gap-3 pt-6">{footer}</div>}
      </div>
    </dialog>
  );
}
