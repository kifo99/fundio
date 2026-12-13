import path from 'node:path';
import { Model } from 'objection';
import Product from './Product.js';

export default class CartItems extends Model {
  static get tableName() {
    return 'cartItems';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['cartId', 'productId', 'quantity'],

      properties: {
        id: { type: 'integer' },
        cartId: { type: 'integer' },
        productId: { type: 'integer' },
        quantity: { type: 'integer' },
      },
    };
  }

  static get relationMappings() {
    return {
      product: {
        relation: Model.BelongsToOneRelation,
        modelClass: Product,
        join: {
          from: 'cartItems.productId',
          to: 'product.id',
        },
      },

      cart: {
        relation: Model.BelongsToOneRelation,
        modelClass: path.join(import.meta.dirname, 'Cart.js'),
        join: {
          from: 'cartItems.cartId',
          to: 'cart.id',
        },
      },
    };
  }
}
