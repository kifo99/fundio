import { useParams } from 'react-router';
import { useCategoryProducts } from '../../queries/product.queries';
import { ProductHeader } from '../../components/product/ProductHeader';
import { ProductContent } from '../../components/product/ProductContent';
import { ProductFooter } from '../../components/product/ProductFooter';

export function Product() {
  const { productId } = useParams();
  const { data: categories, isLoading, isError } = useCategoryProducts();

  if (isLoading) return <div className="p-6 pt-24 text-[#3D5A45]">Loading…</div>;
  if (isError) return <div className="p-6 pt-24 text-red-700">Couldn't load product.</div>;

  const product = categories.flatMap((c) => c.products).find((p) => String(p.id) === productId);

  if (!product) return <div className="p-6 pt-24">Product not found.</div>;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-20 pb-16">
      <ProductHeader title={product.productName} category={product.category} />
      <ProductContent key={product.id} product={product} />
      <ProductFooter productId={product.id} />
    </div>
  );
}
