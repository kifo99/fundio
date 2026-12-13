import { X, CircleUser, Globe, Logs, ShoppingBasket, Package } from 'lucide-react';
import { Link } from 'react-router';

const iconClass = 'transition-colors duration-300 ease-in hover:text-red-600 active:text-red-600';

export function MobileNavLinks({ onSetIsOpen, onSetIsDrawerOpen, isOpen, isAuth }) {
  function openProducts() {
    onSetIsOpen(false);
    onSetIsDrawerOpen(true);
  }

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full bg-white z-50 transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex justify-end p-4">
        <button type="button" aria-label="Close menu" onClick={() => onSetIsOpen(false)}>
          <X size={24} />
        </button>
      </div>

      <ul className="flex flex-col gap-6 px-6 mt-4">
        <li className="flex items-center gap-3">
          <Globe className={iconClass} size={24} />
          <span>Language</span>
        </li>

        <li>
          <button type="button" onClick={openProducts} className="flex items-center gap-3">
            <Package className={iconClass} size={24} />
            <span>Products</span>
          </button>
        </li>

        {!isAuth ? (
          <li>
            <Link to="/auth" onClick={() => onSetIsOpen(false)} className="flex items-center gap-3">
              <CircleUser className={iconClass} size={24} />
              <span>Log in</span>
            </Link>
          </li>
        ) : (
          <>
            <li>
              <Link
                to="/profile"
                onClick={() => onSetIsOpen(false)}
                className="flex items-center gap-3"
              >
                <Logs className={iconClass} size={24} />
                <span>Profile</span>
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                onClick={() => onSetIsOpen(false)}
                className="flex items-center gap-3"
              >
                <ShoppingBasket className={iconClass} size={24} />
                <span>Cart</span>
              </Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
