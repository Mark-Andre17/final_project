import { Outlet } from 'react-router-dom';
import { Header } from '../widgets/Header';
import { Sort } from '../shared/ui/Sort';
import { Footer } from '../widgets/Footer';
import { ToastContainer } from 'react-toastify';

export const App = () => {
	return (
		<>
			<Header />
			<Sort />
			<Outlet />
			<ToastContainer
				position='top-right'
				autoClose={5000}
				hideProgressBar={false}
				pauseOnHover
				theme='colored'
			/>
			<Footer />
		</>
	);
};
