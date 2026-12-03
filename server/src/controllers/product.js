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
  const vendorId = req.user.userId;
  if (!vendorId) throw new ApiError('Vendor id was not valid', 400);

  const vendor = await User.query().findById(vendorId);
  if (!vendor) throw new ApiError('Vendor was not found!', 404);

  const products = await vendor.$relatedQuery('products');
  if (!products) throw new ApiError('Vendor was not found!', 404);

  res.status(200).json({
    message: 'Products vendor created',
    products: products,
  });
});

// Controller for product route that adds products
export const addProduct = catchAsync(async (req, res, next) => {
  const vendorId = req.user.userId;
  const { productName, price, productImg, description, discount } = req.body;

  if (!vendorId) throw new ApiError('Vendor id was not valid', 401);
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
    product: product,
  });
});

export const getProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;

  if (!productId) throw new Error('Product id was not valid', 400);

  const product = await Product.query().findById(productId);
  if (!product) throw new Error('Product not found', 404);

  res.status(200).json({ message: 'Product fetched successfully!', product: product });
});
// Controller for product route that delete products
export const deleteProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;

  if (!productId) throw new Error('Product id was not valid', 400);

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product not found!', 404);
  if (product.vendorId !== req.user.userId)
    throw new ApiError('You do not have permission to modify this product', 403);

  await product.$query().delete();

  res.status(200).json({ message: 'Product deleted successfully' });
});

// Controller for product route that edit products
export const editProduct = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;
  if (!productId) throw new ApiError('Product id was not valid', 400);
  const { productName, price, productImg, description, discount } = req.body;

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product not found', 404);

  if (product.vendorId !== req.user.userId)
    throw new ApiError('You do not have permission to modify this product', 403);

  const updates = Object.fromEntries(
    Object.entries(req.body).filter(([key, value]) => value !== undefined),
  );

  const updatedProduct = await product.$query().patchAndFetch(updates);

  res.status(200).json({
    message: 'Successfully added product',
    product: updatedProduct,
  });
});
