import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root';
import Home from './Home';
import AuthProvider from './provider/AuthProvider';
import Register from './components/Register';
import Login from './components/Login';
import AllProducts from './components/AllProducts';
import ProductDetail from './components/ProductDetail';
import PrivateRoute from './provider/PrivateRoute';
import MyBids from './components/MyBids';
import CreateProduct from './components/CreateProduct';
import MyProducts from './components/MyProducts';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/all-products',
        Component: AllProducts
      },
      {
        path: '/my-bids',
        element: <PrivateRoute><MyBids /></PrivateRoute>
      },
      {
        path: '/create-product',
        element: <PrivateRoute><CreateProduct /></PrivateRoute>
      },
      {
        path: '/my-products',
        element: <PrivateRoute><MyProducts /></PrivateRoute>
      },
      {
        path: '/products/:id',
        element: <PrivateRoute><ProductDetail></ProductDetail></PrivateRoute>,
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`)
      }
    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider><RouterProvider router={router} /></AuthProvider>
  </StrictMode>,
)
