import { jsx as _jsx } from 'react/jsx-runtime';
import { App } from '@/app/App';
import { CartPage } from '@/pages/CartPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProductPage } from '@/pages/ProductPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SignInPage } from '@/pages/SignInPage';
import { SignUpPage } from '@/pages/SignUpPage';
import { createBrowserRouter } from 'react-router-dom';
export var AppRoutes;
(function (AppRoutes) {
	AppRoutes['HOME'] = 'home';
	AppRoutes['FAVORITES'] = 'favorites';
	AppRoutes['PRODUCTS'] = 'products';
	AppRoutes['PROFILE'] = 'profile';
	AppRoutes['CART'] = 'cart';
	AppRoutes['SIGNUP'] = 'signup';
	AppRoutes['SIGNIN'] = 'signin';
	AppRoutes['NOT_FOUND'] = 'not_found';
})(AppRoutes || (AppRoutes = {}));
export const RoutePath = {
	[AppRoutes.HOME]: '/',
	[AppRoutes.FAVORITES]: '/favorites',
	[AppRoutes.PRODUCTS]: '/products/:productId',
	[AppRoutes.PROFILE]: '/profile',
	[AppRoutes.CART]: '/cart',
	[AppRoutes.SIGNUP]: '/signup',
	[AppRoutes.SIGNIN]: '/signin',
	[AppRoutes.NOT_FOUND]: '*',
};
export const router = createBrowserRouter([
	{
		path: RoutePath.home,
		element: _jsx(App, {}),
		children: [
			{
				index: true,
				element: _jsx(HomePage, {}),
			},
			{
				path: RoutePath.favorites,
				element: _jsx(FavoritesPage, {}),
			},
			{
				path: RoutePath.products,
				element: _jsx(ProductPage, {}),
			},
			{
				path: RoutePath.profile,
				element: _jsx(ProfilePage, {}),
			},
			{
				path: RoutePath.cart,
				element: _jsx(CartPage, {}),
			},
			{
				path: RoutePath.signup,
				element: _jsx(SignUpPage, {}),
			},
			{
				path: RoutePath.signin,
				element: _jsx(SignInPage, {}),
			},
			// last route
			{
				path: RoutePath.not_found,
				element: _jsx(NotFoundPage, {}),
			},
		],
	},
]);
//# sourceMappingURL=router.js.map
