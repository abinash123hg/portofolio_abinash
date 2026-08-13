type Props = {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
};

export function TrafficLights({ onClose, onMinimize, onMaximize }: Props) {
  const base =
    "group grid h-3.5 w-3.5 place-items-center rounded-full border border-black/10 text-[8px] font-bold text-black/45 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button aria-label="Close window" onClick={onClose} className={`${base} bg-[#ff5f57]`}>
        <span className="opacity-0 group-hover:opacity-100">×</span>
      </button>
      <button aria-label="Minimize window" onClick={onMinimize} className={`${base} bg-[#febc2e]`}>
        <span className="opacity-0 group-hover:opacity-100">−</span>
      </button>
      <button aria-label="Maximize window" onClick={onMaximize} className={`${base} bg-[#28c840]`}>
        <span className="opacity-0 group-hover:opacity-100">+</span>
      </button>
    </div>
  );
}
