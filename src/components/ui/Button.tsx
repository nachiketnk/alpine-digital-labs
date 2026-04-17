import Link from 'next/link';
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';

type BaseProps = {
  variant?: 'primary' | 'ghost' | 'accent';
  size?: 'sm' | 'md';
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | LinkProps;

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-medium transition-all duration-200 cursor-pointer select-none';

const variants = {
  primary:
    'bg-text text-text-inverse rounded-[14px] hover:bg-text/80 active:scale-[0.98]',
  ghost:
    'border border-current rounded-[14px] hover:bg-text/5 active:scale-[0.98]',
  accent:
    'rounded-[14px] text-white active:scale-[0.98] hover:opacity-90',
};

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-12 px-6 text-sm',
};

function classes(variant: BaseProps['variant'] = 'primary', size: BaseProps['size'] = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Button({ variant = 'primary', size = 'md', className = '', href, ...rest }: Props) {
  const cls = classes(variant, size, className);
  if (href !== undefined) {
    return (
      <Link href={href} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {(rest as LinkProps).children}
      </Link>
    );
  }
  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />
  );
}
