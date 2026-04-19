import { productsSelectors } from '@/entities/product';
import { userSelectors } from '@/entities/user';
import { useGetProductsQuery } from '@/shared/store/api/productsApi';
import { useAppSelector } from '@/shared/store/utils';
import { isLiked } from '@/shared/utils';
import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

export const useProducts = () => {
	const { pathname } = useLocation();

	const { searchText, page, perPage, sort } = useAppSelector(
		productsSelectors.getProductsState
	);

	const isFavoritesPage = pathname === '/favorites';
	const { isLoading, isError, error, data, isFetching } = useGetProductsQuery({
		searchText,
		sort,
		page,
		perPage: isFavoritesPage ? undefined : perPage,
	});

	let products = data?.products || [];

	const user = useAppSelector(userSelectors.getUser);

	const filteredProducts = useMemo(() => {
		if (isFavoritesPage) {
			return products.filter((product) => isLiked(product.likes, user?.id));
		}
		return products;
	}, [products, isFavoritesPage, user?.id]);

	const productsCount = data?.length || 0;

	return {
		products: filteredProducts,
		isLoading,
		isError,
		isFetching,
		error,
		productsCount,
	};
};
