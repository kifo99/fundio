export function ProductHeader({ title, category }) {
  return (
    <header className="mb-6 border-b-2 border-[#807e7e]/40 pb-4">
      <p className="text-xl font-semibold uppercase tracking-wide text-[#B78449]">{category}</p>
      <h1 className="text-3xl font-bold text-[#3D5A45] md:text-4xl">{title}</h1>
    </header>
  );
}
