import { WithProtection } from '@/features/auth/HOC/WithProtection';
import { WithQuery } from '@/shared/store/HOCs/WithQuery';
import { useProducts } from '@/features/products/model/useProducts';
import { CardList } from '@/widgets/CardList';
import { LoadMore } from '@/features/products';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = WithProtection(() => {
	const { products, isLoading, isError, error } = useProducts();

	return (
		<>
			<CardListWithQuery
				title='Лакомства'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
			<LoadMore />
		</>
	);
});
