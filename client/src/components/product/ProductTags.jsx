export function ProductTags({ tags }) {
  if (!tags?.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-[#3D5A45]/40 px-3 py-0.5 text-sm capitalize text-[#3D5A45]"
        >
          {tag.replace(/-/g, ' ')}
        </span>
      ))}
    </div>
  );
}
