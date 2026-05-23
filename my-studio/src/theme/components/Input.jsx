import React from 'react';
import { Input as ChakraInput, Field } from '@chakra-ui/react';

export default function Input({ 
  label, 
  error, 
  className = '', 
  ...props 
}) {
  return (
    <Field.Root invalid={!!error} className="form-group" w="100%">
      {label && (
        <Field.Label 
          mb="2" 
          fontSize="14px" 
          fontWeight="500" 
          color="var(--text-secondary)"
        >
          {label}
        </Field.Label>
      )}
      <ChakraInput 
        className={className} 
        variant="subtle"
        style={{
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-primary)',
          borderRadius: '8px',
          padding: '10px 14px',
          height: 'auto',
          fontSize: '14px',
        }}
        {...props} 
      />
      {error && <Field.ErrorText mt="1" color="red.400">{error}</Field.ErrorText>}
    </Field.Root>
  );
}
