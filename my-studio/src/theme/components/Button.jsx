import React from 'react';
import { Button as ChakraButton } from '@chakra-ui/react';

export default function Button({ 
  children, 
  variant = 'primary', // 'primary', 'secondary', 'danger', 'text'
  className = '', 
  ...props 
}) {
  let colorPalette = 'purple';
  let chakraVariant = 'solid';

  if (variant === 'secondary') {
    colorPalette = 'gray';
    chakraVariant = 'outline';
  } else if (variant === 'danger') {
    colorPalette = 'red';
    chakraVariant = 'subtle';
  } else if (variant === 'text') {
    colorPalette = 'gray';
    chakraVariant = 'ghost';
  }

  return (
    <ChakraButton 
      colorPalette={colorPalette}
      variant={chakraVariant}
      className={className} 
      {...props}
    >
      {children}
    </ChakraButton>
  );
}
