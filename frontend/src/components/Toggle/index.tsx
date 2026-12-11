import { forwardRef, InputHTMLAttributes } from 'react';
import './index.css';

export const Toggle = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ ...restProps }, ref) => {
  return (
    <label className="wiki-toggle">
      <input type="checkbox" ref={ref} {...restProps} />
      <span className="wiki-toggle-slider round"></span>
    </label>
  );
});
