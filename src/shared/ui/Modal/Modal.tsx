import { FC, ReactNode, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import s from './Modal.module.css';
import CloseIcon from '@mui/icons-material/Close';

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
	triggerRef?: React.RefObject<HTMLElement>;
}

export const Modal: FC<ModalProps> = ({
	isOpen,
	onClose,
	children,
	triggerRef,
}) => {
	const modalRoot = document.getElementById('modal-root') as HTMLElement;
	const overlayRef = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [isOpen]);

	useEffect(() => {
		if (isOpen && closeButtonRef.current) {
			closeButtonRef.current.focus();
		}
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen && triggerRef?.current) {
			triggerRef.current.focus();
		}
	}, [isOpen, triggerRef]);

	// Закрытие по Escape
	useEffect(() => {
		if (!isOpen) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose();
			}
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, onClose]);

	useEffect(() => {
		if (!isOpen || !contentRef.current) return;

		const focusableSelectors = [
			'a[href]',
			'button:not([disabled])',
			'textarea:not([disabled])',
			'input:not([disabled])',
			'select:not([disabled])',
			'[tabindex]:not([tabindex="-1"])',
		].join(',');

		const focusableElements =
			contentRef.current.querySelectorAll<HTMLElement>(focusableSelectors);

		if (focusableElements.length === 0) return;

		const firstElement = focusableElements[0];
		const lastElement = focusableElements[focusableElements.length - 1];

		const handleTabKey = (e: KeyboardEvent) => {
			if (e.key !== 'Tab') return;

			if (e.shiftKey) {
				// Shift + Tab
				if (document.activeElement === firstElement) {
					lastElement.focus();
					e.preventDefault();
				}
			} else {
				// Tab
				if (document.activeElement === lastElement) {
					firstElement.focus();
					e.preventDefault();
				}
			}
		};

		document.addEventListener('keydown', handleTabKey);
		return () => document.removeEventListener('keydown', handleTabKey);
	}, [isOpen]);

	const handleOverlayClick = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			if (e.target === overlayRef.current) {
				onClose();
			}
		},
		[onClose]
	);

	if (!isOpen || !modalRoot) return null;

	return createPortal(
		<div
			ref={overlayRef}
			className={s.overlay}
			onClick={handleOverlayClick}
			role='presentation'>
			<div
				ref={contentRef}
				className={s.content}
				role='dialog'
				aria-modal='true'
				aria-labelledby='modal-title'>
				<button
					ref={closeButtonRef}
					className={s.closeButton}
					onClick={onClose}
					aria-label='Закрыть модальное окно'>
					<CloseIcon />
				</button>
				{children}
			</div>
		</div>,
		modalRoot
	);
};
