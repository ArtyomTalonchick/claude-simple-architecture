import { Link } from 'react-router';
import { usePresenter } from './_logic/usePresenter';

export const NavBar = () => {
  const { greeting } = usePresenter();
  return (
    <nav>
      <Link to="/">Orders</Link>
      {greeting ? <span>{greeting}</span> : <Link to="/sign-in">Sign in</Link>}
    </nav>
  );
};
