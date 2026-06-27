import React from 'react';

const variantStyles = {
  text: 'h-4 rounded-md',
  circular: 'rounded-full',
  rectangular: 'rounded-xl',
};

function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
  ...rest
}) {
  const style = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  // For circular, ensure equal width/height
  if (variant === 'circular' && width && !height) {
    style.height = style.width;
  }

  return (
    <div
      className={`
        bg-[var(--lf-hover)]
        animate-pulse
        ${variantStyles[variant] || variantStyles.text}
        ${variant === 'text' && !width ? 'w-full' : ''}
        ${variant === 'rectangular' && !width ? 'w-full' : ''}
        ${variant === 'rectangular' && !height ? 'h-24' : ''}
        ${className}
      `.trim()}
      style={style}
      aria-hidden="true"
      {...rest}
    />
  );
}

export default Skeleton;
