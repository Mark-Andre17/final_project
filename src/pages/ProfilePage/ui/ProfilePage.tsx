import { WithProtection } from '@/features/auth/HOC/WithProtection';
import s from './ProfilePage.module.css';
import classNames from 'classnames';
import { ButtonBack } from '@/shared/ui/ButtonBack';

import { useState } from 'react';
import { Modal } from '@/shared/ui/Modal/Modal';

export const ProfilePage = WithProtection(() => {
	const [isEditingProfile, setIsEditingProfile] = useState(false);
	const [isChangingPassword, setIsChangingPassword] = useState(false);

	return (
		<>
			<ButtonBack />
			<h1 className={s['form__title']}>Мои данные</h1>

			<div className={s.profileInfo}>
				<p>Имя: Иван Иванов</p>
				<p>Email: ivan@example.com</p>
				<button onClick={() => setIsEditingProfile(true)}>
					Редактировать профиль
				</button>
				<button onClick={() => setIsChangingPassword(true)}>
					Изменить пароль
				</button>
			</div>

			<Modal
				isOpen={isEditingProfile}
				onClose={() => setIsEditingProfile(false)}>
				<h2>Редактирование профиля</h2>
				<form className={s.form}>
					<input name='name' placeholder='Имя' />
					<input name='about' placeholder='О себе' />
					<input name='avatar' placeholder='Ссылка на аватар' />
					<input name='email' placeholder='Email' />
					<button type='submit'>Сохранить</button>
				</form>
			</Modal>

			<Modal
				isOpen={isChangingPassword}
				onClose={() => setIsChangingPassword(false)}>
				<h2>Изменение пароля</h2>
				<form className={s.form}>
					<input name='password' type='password' placeholder='Новый пароль' />
					<button type='submit'>Сохранить</button>
				</form>
			</Modal>
		</>
	);
});
