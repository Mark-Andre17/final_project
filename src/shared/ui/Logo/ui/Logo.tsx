import { Link } from 'react-router-dom';
import { ReactComponent as LogoIcon } from '../assets/logo.svg';
import s from './Logo.module.css';
import { memo } from 'react';

export const Logo = memo(() => {
	return (
		<Link to='/'>
			<LogoIcon className={s['logo__pic']} />
		</Link>
	);
});
