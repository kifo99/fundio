import { ROLES } from './roles.js';

const PUBLIC_FIELDS = [
  'id',
  'firstName',
  'lastName',
  'role',
  'vendorStatus',
  'profilePic',
  'createdAt',
];
const PRIVATE_FIELDS = ['email', 'emailVerified'];

export function serializeUser(user, viewer) {
  const canSeePrivate =
    viewer && (viewer.role === ROLES.ADMIN || String(viewer.id) === String(user.id));
  const fields = canSeePrivate ? [...PUBLIC_FIELDS, ...PRIVATE_FIELDS] : PUBLIC_FIELDS;

  return Object.fromEntries(
    fields.filter((field) => user[field] !== undefined).map((field) => [field, user[field]]),
  );
}
