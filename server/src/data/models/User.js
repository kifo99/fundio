import { Model } from 'objection';
import Product from './Product.js';

export default class User extends Model {
  static get tableName() {
    return 'user';
  }

  $beforeInsert() {
    this.createdAt = new Date().toISOString();
  }

  // Runs whenever the model is serialized (res.json, JSON.stringify).
  // The password hash can never leave the server, even if a controller forgets to strip it.
  $formatJson(json) {
    json = super.$formatJson(json);
    delete json.password;
    return json;
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['firstName', 'lastName', 'email', 'password'],

      properties: {
        id: { type: 'integer' },
        firstName: { type: 'string' },
        lastName: { type: 'string' },
        email: { type: 'string', format: 'email' },
        password: { type: 'string' }, // needs to be stored hashed
        role: { type: 'string', enum: ['User', 'Admin', 'Vendor'] },
        createdAt: { type: 'string', format: 'date-time' },
        profilePic: { type: 'string' },
        emailVerified: { type: 'boolean' },
        vendorStatus: {
          type: 'string',
          enum: ['unverified', 'verified', 'pending', 'rejected'],
        },
      },
    };
  }

  static get relationMappings() {
    return {
      products: {
        relation: Model.HasManyRelation,
        modelClass: Product,
        join: {
          from: 'user.id',
          to: 'product.vendorId',
        },
      },
    };
  }
}
