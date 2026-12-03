import { NavLink } from 'react-router';

export function CategoryItem({ category }) {
  return (
    <NavLink
      to={`/category/${category.category}`}
      className={({ isActive }) =>
        `w-full p-4 hover:text-red-500 ${isActive ? 'text-red-500 font-semibold' : ''}`
      }
    >
      {category.category}
    </NavLink>
  );
}
