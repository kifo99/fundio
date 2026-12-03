// This is category page. The role of this page is to show user a category. For example user pressed food in category drawer it will take him to category page but category page will display its contents based on what is the selected category. So in short every category uses same page but the content is displayed based on it. Set of components that will dynamically display content

import { CategoryHeader } from '../../components/category/CategoryHeader';
import { Divider } from '../../components/ui/Divider';
import { CategoryContent } from '../../components/category/CategoryContent';
import { useCategoryProducts } from '../../queries/product.queries';
import { useParams } from 'react-router';

export function Category() {
  const { category: categoryName } = useParams();
  const { data: categories, isError, isLoading } = useCategoryProducts();

  if (isLoading) return <div className="p-6 pt-24 text-[#3D5A45]">Loading…</div>;
  if (isError) return <div className="p-6 pt-24 text-red-700">Couldn't load products.</div>;

  const category = categories.find((c) => c.category === categoryName);

  if (!category) return <div className="p-6 pt-24">Category not found.</div>;

  return (
    <>
      <div className="pt-20 w-full min-h-screen">
        <CategoryHeader title={categoryName} />
        <Divider className={'w-[95%] my-15'} />
        <CategoryContent key={category.category} data={category} />
      </div>
    </>
  );
}
