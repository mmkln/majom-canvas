// src/components/Button.ts
import { twMerge } from 'tailwind-merge';
import { Component } from '../core/Component.ts';
import {
  HUD_BUTTON_BASE_CLASS,
  HUD_DESTRUCTIVE_BUTTON_CLASS,
  HUD_PRIMARY_BUTTON_CLASS,
} from '../hud/classNames.ts';

export type ButtonVariant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link'
  | 'lightgray'
  | 'success'
  | 'accent';
export type ButtonSize =
  | 'default'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-sm'
  | 'icon-lg';

export interface ButtonProps {
  text?: string;
  onClick?: (e: MouseEvent) => void;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  children?: string | HTMLElement; // For icon or custom content
  tooltip?: string;
}

export class Button extends Component<ButtonProps> {
  public createElement(): HTMLElement {
    const button = document.createElement('button');
    button.type = this.props.type || 'button';
    if (this.props.text) {
      button.innerText = this.props.text;
    }
    if (this.props.children) {
      if (typeof this.props.children === 'string') {
        button.innerText = this.props.children;
      } else {
        button.appendChild(this.props.children);
      }
    }
    if (this.props.onClick) {
      button.addEventListener('click', this.props.onClick);
    }
    if (this.props.disabled) {
      button.disabled = true;
    }
    if (this.props.tooltip) {
      button.title = this.props.tooltip;
    }

    const baseStyles = [
      'cursor-pointer whitespace-nowrap',
      '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    ].join(' ');

    const variantStyles: Record<ButtonVariant, string> = {
      default: HUD_PRIMARY_BUTTON_CLASS,
      destructive: HUD_DESTRUCTIVE_BUTTON_CLASS,
      outline: `${HUD_BUTTON_BASE_CLASS} border-border bg-card text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-muted`,
      secondary: `${HUD_BUTTON_BASE_CLASS} bg-surface-muted text-secondary-foreground hover:bg-surface-active hover:text-foreground active:bg-surface-active`,
      ghost: `${HUD_BUTTON_BASE_CLASS} border-transparent bg-transparent text-secondary-foreground hover:bg-surface-muted hover:text-foreground active:bg-surface-active`,
      link: 'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium leading-5 text-primary-emphasis transition-[color,box-shadow] duration-150 ease-out hover:text-primary-emphasis hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-muted-foreground',
      lightgray: `${HUD_BUTTON_BASE_CLASS} border-border bg-surface-muted text-secondary-foreground hover:bg-surface-hover hover:text-foreground active:bg-surface-active`,
      success:
        'inline-flex items-center justify-center rounded-lg border border-transparent bg-success px-4 text-sm font-medium leading-5 text-success-foreground shadow-[var(--shadow-control)] transition-[background-color,color,border-color,box-shadow] duration-150 ease-out hover:bg-success-hover active:bg-success-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none',
      accent:
        'inline-flex items-center justify-center rounded-lg border border-transparent bg-primary px-4 text-sm font-medium leading-5 text-primary-foreground shadow-[var(--shadow-control)] transition-[background-color,color,border-color,box-shadow] duration-150 ease-out hover:bg-primary-hover active:bg-primary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-muted-foreground disabled:shadow-none',
    };
    const sizeStyles: Record<ButtonSize, string> = {
      default: 'h-9 px-4',
      sm: 'h-8 px-3 text-sm',
      lg: 'h-11 px-5',
      icon: 'h-9 w-9',
      'icon-sm': 'h-8 w-8',
      'icon-lg': 'h-11 w-11',
    };

    const variant = this.props.variant || 'default';
    const size = this.props.size || 'default';
    button.className = twMerge(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      this.props.className || ''
    );

    return button;
  }
}
