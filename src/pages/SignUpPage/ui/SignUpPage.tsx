import { SignUpForm } from '@/features/auth';
import { WithProtection } from '@/features/auth/HOC/WithProtection';

export const SignUpPage = WithProtection(() => {
	return <SignUpForm />;
});
