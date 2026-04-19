import { memo, ReactNode } from 'react';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import s from './Card.module.css';
import { Price } from '@/shared/ui/Price/ui/Price';

type CardProps = {
	product: Product;
	likeButton?: ReactNode;
	cartButton?: ReactNode;
};

export const Card = memo(({ product, likeButton, cartButton }: CardProps) => {
	const { discount, price, name, tags, id, images } = product;

	return (
		<article className={s['card']}>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-left']
				)}>
				<span className={s['card__discount']}>{discount}</span>
				{tags.length > 0 &&
					tags.map((t) => (
						<span key={t} className={classNames(s['tag'], s['tag_type_new'])}>
							{t}
						</span>
					))}
			</div>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-right']
				)}>
				{likeButton}
			</div>
			<Link className={s['card__link']} to={`/products/${id}`}>
				<img
					src={images}
					alt={name}
					className={s['card__image']}
					loading='lazy'
				/>
				<div className={s['card__desc']}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s['card__name']}>{name}</h3>
				</div>
			</Link>
			{cartButton}
		</article>
	);
});
