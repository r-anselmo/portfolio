export function AccentLine({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  if (orientation === "vertical") {
    return (
      <span
        className={`block w-[2px] self-stretch bg-rga-blood ${className}`}
      />
    );
  }
  return <span className={`block h-[1.5px] w-7 bg-rga-blood ${className}`} />;
}
