import { Minus, Plus } from 'lucide-react';

export function QuantityInput({ value, onChange }) {
  return (
    <div className="flex items-center rounded-lg border-2 border-[#3D5A45]/40">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="p-2 text-[#3D5A45] hover:bg-[#3D5A45]/10"
      >
        <Minus size={16} />
      </button>
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => onChange(Math.max(1, Number(e.target.value) || 1))}
        className="w-14 bg-transparent text-center font-semibold text-[#3D5A45] outline-none"
      />
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="p-2 text-[#3D5A45] hover:bg-[#3D5A45]/10"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
