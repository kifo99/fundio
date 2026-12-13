import User from '../data/models/User.js';
import Product from '../data/models/Product.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';

export const getProductsByCategory = catchAsync(async (req, res, next) => {
  const products = await Product.query();

  const productsByCategory = Object.groupBy(products, (product) => product.category);

  const categories = Object.entries(productsByCategory).map(([category, products]) => ({
    category,
    products,
  }));

  res.status(200).json({
    message: 'All products',
    products: categories,
  });
});

// Controller for product route that retrieves products vendor created
export const getVendorsProducts = catchAsync(async (req, res, next) => {
  const vendorId = req.user.id;

  const vendor = await User.query().findById(vendorId);
  if (!vendor) throw new ApiError('Vendor was not found!', 404);

  const products = await vendor.$relatedQuery('products');

  res.status(200).json({
    message: 'Products vendor created',
    products,
  });
});

// Controller for product route that adds products
export const addProduct = catchAsync(async (req, res, next) => {
  const vendorId = req.user.id;
  const { productName, price, productImg, description, discount } = req.body;

  const product = await Product.query().insert({
    vendorId: Number(vendorId),
    productName,
    price,
    productImg,
    description,
    discount,
  });

  res.status(201).json({
    message: 'Successfully added product',
    product,
  });
});

// Controller for product route that retrieves a single product
export const getProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product not found', 404);

  res.status(200).json({ message: 'Product fetched successfully!', product });
});

// Controller for product route that delete products
export const deleteProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product not found!', 404);

  if (String(product.vendorId) !== String(req.user.id))
    throw new ApiError('You do not have permission to modify this product', 403);

  await product.$query().delete();

  res.status(200).json({ message: 'Product deleted successfully' });
});

// Controller for product route that edit products
export const editProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;
  const { productName, price, productImg, description, discount } = req.body;

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product not found', 404);

  if (String(product.vendorId) !== String(req.user.id))
    throw new ApiError('You do not have permission to modify this product', 403);

  // whitelist: a vendor can't change vendorId, id, createdAt, etc.
  const allowed = { productName, price, productImg, description, discount };
  const updates = Object.fromEntries(
    Object.entries(allowed).filter(([, value]) => value !== undefined),
  );

  const updatedProduct = await product.$query().patchAndFetch(updates);

  res.status(200).json({
    message: 'Successfully updated product',
    product: updatedProduct,
  });
});
