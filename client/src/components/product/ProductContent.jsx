import { BackButton } from './BackButton';
import { ProductGallery } from './ProductGallery';
import { VendorCard } from './VendorCard';
import { ProductPrice } from './ProductPrice';
import { ProductTags } from './ProductTags';
import { ProductPurchase } from './ProductPurchase';

const UNITS = [
  { value: 'pcs', label: 'Pieces' },
  { value: 'kg', label: 'Kilograms' },
  { value: 'g', label: 'Grams' },
];

export function ProductContent({ product }) {
  const images = product.images?.length ? product.images : [product.productImg];

  const finalPrice = product.price * (1 - (product.discount ?? 0) / 100);

  return (
    <section className="flex flex-col gap-6">
      <BackButton />

      <div className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={images} productName={product.productName} />

        <div className="flex flex-col gap-5">
          <VendorCard vendorId={product.vendorId} />

          <ProductPrice price={product.price} finalPrice={finalPrice} discount={product.discount} />

          <p className="text-base leading-relaxed text-gray-700">{product.description}</p>

          <ProductTags tags={product.tags} />

          <ProductPurchase productId={product.id} unitPrice={finalPrice} />
        </div>
      </div>
    </section>
  );
}
