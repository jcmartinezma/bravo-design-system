import { useId, type InputHTMLAttributes } from 'react';

import { icons, type IconName } from '../../icons';
import './text-input.css';

export type TextInputSize = 'small' | 'medium';
export type { IconName as TextInputIconName };

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label above the field */
  label?: string;
  /** Hide the label visually while keeping it available when provided via aria-label */
  showLabel?: boolean;
  /** Helper or error copy below the field */
  helperText?: string;
  /** Marks the field invalid and styles helper as error */
  error?: boolean;
  /** Control size — matches Button heights */
  size?: TextInputSize;
  /** Optional icon before the value */
  leadingIcon?: IconName;
}

/** Labelled text field with optional helper, error, and leading icon */
export const TextInput = ({
  label,
  showLabel = true,
  helperText,
  error = false,
  size = 'small',
  leadingIcon,
  disabled = false,
  className,
  id: idProp,
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  ...props
}: TextInputProps) => {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const helperId = helperText ? `${id}-helper` : undefined;
  const describedBy = [ariaDescribedBy, helperId].filter(Boolean).join(' ') || undefined;
  const Icon = leadingIcon && leadingIcon in icons ? icons[leadingIcon] : null;
  const visibleLabel = showLabel && Boolean(label);

  const classes = [
    'ds-text-input',
    `ds-text-input--${size}`,
    error ? 'ds-text-input--error' : '',
    disabled ? 'ds-text-input--disabled' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {visibleLabel ? (
        <label className="ds-text-input__label" htmlFor={id}>
          {label}
        </label>
      ) : null}

      <div className="ds-text-input__field">
        {Icon ? <Icon className="ds-text-input__icon" aria-hidden="true" /> : null}
        <input
          id={id}
          className="ds-text-input__control"
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          aria-label={!visibleLabel ? (ariaLabel ?? label) : ariaLabel}
          {...props}
        />
      </div>

      {helperText ? (
        <p className="ds-text-input__helper" id={helperId}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
};
