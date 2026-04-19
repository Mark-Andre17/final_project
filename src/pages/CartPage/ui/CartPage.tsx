import s from './CartPage.module.css';
import classNames from 'classnames';
import { CartList } from './CartList';
import { CartAmount } from './CartAmount';
import { useAppSelector } from '@/shared/store/utils';
import { cartSelectors } from '@/entities/cart/model/cart';

export const CartPage = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	if (!products.length) {
		return <h1 className='header-title'>Товаров нет корзине</h1>;
	}

	return (
		<div className={classNames(s['content'], s['container'])}>
			<div className={classNames(s['content-cart'])}>
				<div className={classNames(s['cart-title'])}>
					<span>{products.length}</span> в корзине
				</div>
				<CartList products={products} />
				<CartAmount products={products} />
			</div>
		</div>
	);
};
