import React from 'react';
import './button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	isLoading?: boolean;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
}

function composeClassNames(...classNameSegments: Array<string | false | null | undefined>): string {
	return classNameSegments.filter(Boolean).join(' ');
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
	props,
	ref
) {
	const {
		variant = 'primary',
		size = 'md',
		isLoading = false,
		leftIcon,
		rightIcon,
		className,
		disabled,
		children,
		...rest
	} = props;

	const isDisabled = disabled || isLoading;

	const classNames = composeClassNames(
		'btn',
		`btn--${variant}`,
		`btn--${size}`,
		isDisabled && 'is-disabled',
		isLoading && 'is-loading',
		className
	);

	return (
		<button ref={ref} className={classNames} disabled={isDisabled} {...rest}>
			{isLoading && <span className="btn__spinner" aria-hidden="true" />}
			{leftIcon ? <span className="btn__icon btn__icon--left">{leftIcon}</span> : null}
			<span className="btn__label">{children}</span>
			{rightIcon ? <span className="btn__icon btn__icon--right">{rightIcon}</span> : null}
		</button>
	);
});

export default Button;