import { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const Input = forwardRef(
  (
    {
      label,
      value,
      onChange,
      type = 'text',
      placeholder = '',
      error = '',
      icon: Icon = null,
      rightElement = null,
      disabled = false,
      fullWidth = true,
      size = 'md',
      name = '',
      autoComplete = 'off',
      onBlur = null,
      onFocus = null,
      ...rest
    },
    ref
  ) => {
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const heights = { sm: '42px', md: '52px', lg: '60px' };
    const height = heights[size] || heights.md;

    const borderColor = error
      ? 'rgba(239, 68, 68, 0.6)'
      : focused
      ? 'rgba(99, 102, 241, 0.8)'
      : 'rgba(148, 163, 184, 0.22)';

    const boxShadow = error
      ? '0 0 0 3px rgba(239, 68, 68, 0.12)'
      : focused
      ? '0 0 0 3px rgba(99, 102, 241, 0.15), 0 0 24px rgba(99, 102, 241, 0.2)'
      : 'none';

    return (
      <div style={{ width: fullWidth ? '100%' : 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {label && (
          <label
            htmlFor={name}
            style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: error ? '#f87171' : '#cbd5e1',
              letterSpacing: '0.01em',
            }}
          >
            {label}
          </label>
        )}

        <motion.div
          animate={{
            borderColor,
            boxShadow,
          }}
          transition={{ duration: 0.2 }}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            height,
            borderRadius: '14px',
            background: focused ? 'rgba(30, 39, 64, 0.9)' : 'rgba(21, 27, 46, 0.75)',
            border: `1.5px solid ${borderColor}`,
            paddingLeft: Icon ? '46px' : '16px',
            paddingRight: isPassword || rightElement ? '48px' : '16px',
            transition: 'background 0.2s ease',
          }}
        >
          {Icon && (
            <span
              style={{
                position: 'absolute',
                left: '14px',
                display: 'flex',
                alignItems: 'center',
                color: error ? '#f87171' : focused ? '#a5b4fc' : '#64748b',
                transition: 'color 0.2s ease',
                pointerEvents: 'none',
              }}
            >
              <Icon size={18} />
            </span>
          )}

          <input
            ref={ref}
            id={name}
            name={name}
            type={inputType}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            style={{
              width: '100%',
              height: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '0.9375rem',
              fontWeight: 500,
              color: '#f1f5f9',
              cursor: disabled ? 'not-allowed' : 'text',
              opacity: disabled ? 0.6 : 1,
            }}
            {...rest}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
              style={{
                position: 'absolute',
                right: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                background: 'none',
                border: 'none',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#a5b4fc')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748b')}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}

          {rightElement && !isPassword && (
            <div style={{ position: 'absolute', right: '12px', display: 'flex', alignItems: 'center' }}>
              {rightElement}
            </div>
          )}
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8125rem',
              color: '#f87171',
              fontWeight: 500,
            }}
          >
            <AlertCircle size={14} />
            <span>{error}</span>
          </motion.div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;