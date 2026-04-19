import s from './ProductCartCounter.module.css';
import classNames from 'classnames';
import { useAddToCart } from '../../model/useAddToCart';
import { useCountProduct } from '../../model/useCountProduct';
import { memo } from 'react';

type ProductCartCounterProps = {
	product: Product;
};
export const ProductCartCounter = memo(
	({ product }: ProductCartCounterProps) => {
		const { count, handleCount, handleCountMinus, handleCountPlus } =
			useCountProduct();
		const { addProductToCart } = useAddToCart();

		return (
			<div className={classNames('product__btn-wrap')}>
				<div className={s['button-count']}>
					<button
						className={s['button-count__minus']}
						onClick={handleCountMinus}>
						-
					</button>
					<input
						type='number'
						className={s['button-count__num']}
						value={count}
						onChange={handleCount}
					/>
					<button className={s['button-count__plus']} onClick={handleCountPlus}>
						+
					</button>
				</div>
				<button
					onClick={() => addProductToCart({ ...product, count })}
					className={classNames(s['button'], s['button_type_primary'])}>
					В корзину
				</button>
			</div>
		);
	}
);
