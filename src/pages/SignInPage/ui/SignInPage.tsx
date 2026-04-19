import { SignInForm } from '@/features/auth';
import { WithProtection } from '@/features/auth/HOC/WithProtection';

export const SignInPage = WithProtection(() => {
	return <SignInForm />;
});
