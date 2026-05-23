import React from 'react';
import { Card as ChakraCard } from '@chakra-ui/react';

export default function Card({ 
  children, 
  className = '', 
  hoverable = false, 
  ...props 
}) {
  const cardClass = `glass-panel ${hoverable ? 'hover-scale' : ''} ${className}`;
  return (
    <ChakraCard.Root 
      className={cardClass}
      style={{
        background: 'var(--bg-glass-card)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-glass)',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '14px',
        color: 'var(--text-primary)',
        width: '100%',
      }}
      {...props}
    >
      <ChakraCard.Body style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {children}
      </ChakraCard.Body>
    </ChakraCard.Root>
  );
}
