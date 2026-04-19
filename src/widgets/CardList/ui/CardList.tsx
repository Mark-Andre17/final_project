import classNames from 'classnames';
import { Card } from '@/entities/product';
import { useAppSelector } from '@/shared/store/utils';
import { cartSelectors } from '@/entities/cart/model/cart';
import { useAddToCart } from '@/features/cart/model/useAddToCart';
import { LikeButton } from '@/features/likes/ui/LikeButton';
import { CartCounter } from '@/features/cart/ui/CartCounter';
import s from './CardList.module.css';

type CardListProps = {
	title: string;
	products: Product[];
};

export const CardList = ({ title, products }: CardListProps) => {
	const cartProducts = useAppSelector(cartSelectors.getCartProducts);
	const { addProductToCart } = useAddToCart();

	if (!products.length) {
		return <h1 className='header-title'>Товар не найден</h1>;
	}

	return (
		<div className={s['card-list']}>
			<div className={s['card-list__header']}>
				<h2 className={s['card-list__title']}>{title}</h2>
			</div>
			<div className={s['card-list__items']}>
				{products.map((product) => {
					const isInCart = cartProducts.some((p) => p.id === product.id);
					return (
						<Card
							key={product.id}
							product={product}
							likeButton={<LikeButton product={product} />}
							cartButton={
								isInCart ? (
									<CartCounter productId={product.id} />
								) : (
									<button
										onClick={() => addProductToCart({ ...product, count: 1 })}
										className={classNames(
											'card__cart',
											'card__btn',
											'card__btn_type_primary'
										)}>
										В корзину
									</button>
								)
							}
						/>
					);
				})}
			</div>
		</div>
	);
};
