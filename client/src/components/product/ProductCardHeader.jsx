export function ProductCardHeader({ imgUrl, title }) {
  return (
    <div className="aspect-square w-full overflow-hidden bg-[#EEF2EC]">
      {imgUrl && (
        <img
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          src={imgUrl}
          alt={title ?? ''}
        />
      )}
    </div>
  );
}
