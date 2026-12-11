import { ProductCardHeader } from './ProductCardHeader';
import { ProductCardContent } from './ProductCardContent';
import { NavLink } from 'react-router';

export function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#3D5A45]/15 bg-white shadow-sm transition-shadow hover:shadow-md">
      <ProductCardHeader imgUrl={product.productImg} title={product.title} />
      <ProductCardContent
        id={product.id}
        title={product.title}
        description={product.description}
        price={product.price}
      />
    </article>
  );
}
