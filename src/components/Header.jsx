import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    ['/', 'Shop', 'shop'],
    ['/cart', `Cart (${count})`, 'cart'],
    ['/account', 'Account', 'account'],
    ['/lab', 'Test lab', 'lab']
  ];

  return (
    <header className="top">
      <div className="in">
        <Link className="logo" to="/" data-testid="logo">Ecom React Shop</Link>
        <nav className="main">
          {links.map(([to, label, key]) => (
            <NavLink key={key} to={to} end={to === '/'} data-testid={`nav-${key}`} className={({ isActive }) => (isActive ? 'on' : '')}>
              {label}
            </NavLink>
          ))}
        </nav>
        <span className="who" data-testid="who">
          {user ? (
            <>
              {user.email} ·{' '}
              <button className="linkish" data-testid="logout" onClick={() => { logout(); navigate('/'); }}>Log out</button>
            </>
          ) : (
            <Link to="/login" data-testid="nav-login">Log in</Link>
          )}
        </span>
      </div>
    </header>
  );
}
