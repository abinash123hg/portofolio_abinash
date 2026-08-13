import type { DesktopItem } from "@/constants/applications";

type Props = {
  item: DesktopItem;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
};

export function DesktopIcon({ item, selected, onSelect, onOpen }: Props) {
  return (
    <button
      onClick={onSelect}
      onDoubleClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open ${item.label}`}
      className={`group flex w-[92px] flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        selected ? "bg-white/20" : "hover:bg-white/10"
      }`}
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${item.tint} text-white shadow-lg transition-transform duration-200 group-hover:scale-105`}
      >
        <item.icon className="h-6 w-6" strokeWidth={1.8} />
      </span>
      <span className="w-full truncate rounded px-1 text-[11.5px] leading-tight font-medium text-white drop-shadow">
        {item.label}
      </span>
    </button>
  );
}
