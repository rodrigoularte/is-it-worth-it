import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type DialogSize = "sm" | "md" | "lg" | "xl";

interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  size?: DialogSize;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  children?: React.ReactNode;
}

const sizeClasses: Record<DialogSize, string> = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
};

export default function Dialog({
  open,
  onClose,
  title,
  description,
  footer,
  size = "md",
  closeOnBackdrop = true,
  showCloseButton = true,
  children,
}: DialogProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => setVisible(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleEscape);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      setVisible(false);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "dialog-title" : undefined}
      aria-describedby={description ? "dialog-description" : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={closeOnBackdrop ? onClose : undefined}
      />
      <div
        className={`bg-card relative z-10 flex max-h-[95dvh] w-full flex-col overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-300 ${sizeClasses[size]} ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-95 opacity-0"
        }`}>
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between gap-4 px-6 py-4">
            <div className="flex flex-col gap-1">
              {title && (
                <h2 id="dialog-title" className="text-lg font-bold">
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id="dialog-description"
                  className="text-muted-foreground text-sm">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar diálogo"
                className="text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1 transition-colors">
                <X size={20} />
              </button>
            )}
          </div>
        )}
        {children && (
          <div className="overflow-y-auto px-6 py-4">{children}</div>
        )}
        {footer && (
          <div className="flex flex-col-reverse gap-4 px-6 py-4 sm:flex-row sm:justify-end">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
