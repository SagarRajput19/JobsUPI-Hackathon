import React from 'react';
import { cn } from '@/lib/utils';

interface SkillChipProps {
  name: string;
  selected?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'success' | 'warning';
}

const SkillChip: React.FC<SkillChipProps> = ({ 
  name, 
  selected = false, 
  onClick,
  variant = 'default'
}) => {
  const baseClasses = 'chip cursor-pointer';
  
  const variantClasses = {
    default: selected ? 'chip-selected' : 'chip-default',
    success: 'chip-success',
    warning: 'chip-warning'
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(baseClasses, variantClasses[variant])}
    >
      {name}
    </button>
  );
};

export default SkillChip;
