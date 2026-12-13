import { CircleUser, Globe, Logs, ShoppingBasket, Package } from 'lucide-react';
import { Link } from 'react-router';

const iconClass = 'transition-colors duration-300 ease-in hover:text-red-600 active:text-red-600';

export function DesktopNavLinks({ onSetIsOpen, onSetIsDrawerOpen, isAuth }) {
  return (
    <div className="hidden md:block">
      <ul className="flex items-center justify-around">
        <li className="list-none p-2.5">
          <Globe className={iconClass} size={24} />
        </li>

        <li className="list-none p-2.5">
          <button type="button" aria-label="Products" onClick={() => onSetIsDrawerOpen(true)}>
            <Package className={iconClass} size={24} />
          </button>
        </li>

        {!isAuth ? (
          <li className="list-none p-2.5">
            <Link to="/auth" aria-label="Log in" onClick={() => onSetIsOpen(false)}>
              <CircleUser className={iconClass} size={24} />
            </Link>
          </li>
        ) : (
          <>
            <li className="list-none p-2.5">
              <Link to="/profile" aria-label="Profile" onClick={() => onSetIsOpen(false)}>
                <Logs className={iconClass} size={24} />
              </Link>
            </li>
            <li className="list-none p-2.5">
              <Link to="/cart" aria-label="Cart">
                <ShoppingBasket className={iconClass} size={24} />
              </Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
