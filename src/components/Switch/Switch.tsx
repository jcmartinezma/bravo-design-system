import { useId, type InputHTMLAttributes, type Ref } from 'react';

import './switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> {
  /** Visible label next to the switch */
  label?: string;
  /** Hide the label visually while keeping an accessible name when needed */
  showLabel?: boolean;
  /** Forwarded to the native input */
  inputRef?: Ref<HTMLInputElement>;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

/** Immediate on/off setting control with optional label */
export const Switch = ({
  label,
  showLabel = true,
  disabled = false,
  className,
  id: idProp,
  inputRef,
  'aria-label': ariaLabel,
  ...props
}: SwitchProps) => {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const visibleLabel = showLabel && Boolean(label);
  const classes = ['ds-switch', className ?? ''].filter(Boolean).join(' ');

  return (
    <label className={classes} htmlFor={id}>
      <span className="ds-switch__control">
        <input
          {...props}
          ref={(node) => assignRef(inputRef, node)}
          id={id}
          type="checkbox"
          role="switch"
          className="ds-switch__input"
          disabled={disabled}
          aria-label={!visibleLabel ? (ariaLabel ?? label) : ariaLabel}
        />
        <span className="ds-switch__track" aria-hidden="true">
          <span className="ds-switch__thumb" />
        </span>
      </span>
      {visibleLabel ? <span className="ds-switch__label">{label}</span> : null}
    </label>
  );
};
