import { createBrowserRouter, RouterProvider } from 'react-router';
import { Layout } from './Layout/Layout';
import { OrdersPage } from './OrdersPage/OrdersPage';
import { SignInPage } from './SignInPage/SignInPage';
import { loadOrders } from './_logic/_tasks/loadOrders';
import { requireGuest } from './_logic/requireGuest';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <OrdersPage />, loader: loadOrders },
      { path: '/sign-in', element: <SignInPage />, loader: requireGuest },
    ],
  },
]);

export const App = () => <RouterProvider router={router} />;
