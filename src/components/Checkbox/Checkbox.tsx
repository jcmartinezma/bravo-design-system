import { useEffect, useId, useRef, type InputHTMLAttributes, type Ref } from 'react';

import { Check, Minus } from '../../icons';
import './checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Visible label next to the box */
  label?: string;
  /** Hide the label visually while keeping an accessible name when needed */
  showLabel?: boolean;
  /** Mixed state — sets the native indeterminate flag */
  indeterminate?: boolean;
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

/** Binary or mixed selection control with optional label */
export const Checkbox = ({
  label,
  showLabel = true,
  indeterminate = false,
  disabled = false,
  className,
  id: idProp,
  inputRef,
  'aria-label': ariaLabel,
  ...props
}: CheckboxProps) => {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const localRef = useRef<HTMLInputElement>(null);
  const visibleLabel = showLabel && Boolean(label);

  useEffect(() => {
    const node = localRef.current;
    if (!node) return;
    node.indeterminate = indeterminate;
  }, [indeterminate, props.checked, props.defaultChecked]);

  const classes = ['ds-checkbox', className ?? ''].filter(Boolean).join(' ');

  return (
    <label className={classes} htmlFor={id}>
      <span className="ds-checkbox__control">
        <input
          {...props}
          ref={(node) => {
            localRef.current = node;
            assignRef(inputRef, node);
            if (node) node.indeterminate = indeterminate;
          }}
          id={id}
          type="checkbox"
          className="ds-checkbox__input"
          disabled={disabled}
          aria-label={!visibleLabel ? (ariaLabel ?? label) : ariaLabel}
        />
        <span className="ds-checkbox__box" aria-hidden="true">
          <Check className="ds-checkbox__icon ds-checkbox__icon--check" />
          <Minus className="ds-checkbox__icon ds-checkbox__icon--minus" />
        </span>
      </span>
      {visibleLabel ? <span className="ds-checkbox__label">{label}</span> : null}
    </label>
  );
};
