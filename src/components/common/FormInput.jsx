import React from 'react';

export const FormInput = ({
  label,
  name,
  type = 'text',
  register,
  errors,
  placeholder,
  required = false,
  options = [],
  rows = 3,
  disabled = false,
}) => {
  const errorMsg = errors && errors[name]?.message;

  return (
    <div className="form-group">
      {label && (
        <label className="form-label" htmlFor={name}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}

      {type === 'select' ? (
        <select
          id={name}
          className={`form-select ${errorMsg ? 'error' : ''}`}
          disabled={disabled}
          {...(register ? register(name) : {})}
        >
          <option value="">Select {label || name}</option>
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          rows={rows}
          className={`form-textarea ${errorMsg ? 'error' : ''}`}
          placeholder={placeholder}
          disabled={disabled}
          {...(register ? register(name) : {})}
        />
      ) : (
        <input
          id={name}
          type={type}
          className={`form-input ${errorMsg ? 'error' : ''}`}
          placeholder={placeholder}
          disabled={disabled}
          {...(register ? register(name) : {})}
        />
      )}

      {errorMsg && <span className="error-text">{errorMsg}</span>}
    </div>
  );
};
