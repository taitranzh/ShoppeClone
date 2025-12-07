import { lazy } from 'react'

export const Login = lazy(() => import('../pages/Login'))
export const ProductList = lazy(() => import('../pages/ProductList'))
export const Profile = lazy(() => import('../pages/User/pages/Profile'))
export const Register = lazy(() => import('../pages/Register'))
export const ProductDetail = lazy(() => import('../pages/ProductDetail'))
export const Cart = lazy(() => import('../pages/Cart'))
export const ChangePassword = lazy(() => import('../pages/User/pages/ChangePassword'))
export const HistoryPurchase = lazy(() => import('../pages/User/pages/HistoryPurchase'))
export const NotFound = lazy(() => import('../pages/NotFound'))
