import React from 'react';

export interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const InputText: React.FC<InputTextProps> = ({ label, ...props }) => (
  <div style={{ marginBottom: 12 }}>
    {label && <label style={{ display: 'block', marginBottom: 4 }}>{label}</label>}
    <input {...props} style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', width: '100%' }} />
  </div>
);
