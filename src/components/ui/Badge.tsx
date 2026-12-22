export type BadgeType = "safe" | "attention" | "think" | "danger";

export function Badge({
  type,
  label = {
    safe: "Ótimo",
    attention: "Atenção",
    think: "Use com sabedoria",
    danger: "Precisa de ajuste",
  },
}: {
  type: BadgeType;
  label?: {
    safe: string;
    attention: string;
    think?: string;
    danger: string;
  };
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-center text-xs ${
        type === "safe"
          ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
          : type === "attention"
            ? "bg-amber-100 text-amber-700 dark:bg-amber-300 dark:text-black"
            : type === "think"
              ? "bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-blue-100"
              : "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-100"
      }`}>
      {label[type]}
    </span>
  );
}
