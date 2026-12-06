import { Outlet } from 'react-router';
import { NavBar } from './NavBar/NavBar';

export const Layout = () => (
  <>
    <NavBar />
    <main>
      <Outlet />
    </main>
  </>
);
