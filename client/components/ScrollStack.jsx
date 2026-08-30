import React from 'react';
import './ScrollStack.css';

export const ScrollStackItem = ({ children, itemClassName = '', style = {} }) => (
  <div className={`scroll-stack-card-wrapper ${itemClassName}`.trim()} style={style}>
    {children}
  </div>
);

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 60,
  itemStackDistance = 18,
  topOffset = 88
}) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <div className={`scroll-stack-container ${className}`.trim()}>
      {childrenArray.map((child, index) => {
        const topPosition = topOffset + index * itemStackDistance;
        const zIndex = 10 + index;
        const isLast = index === childrenArray.length - 1;

        return (
          <div
            key={index}
            className="scroll-stack-sticky-item"
            style={{
              top: `${topPosition}px`,
              zIndex,
              marginBottom: isLast ? '0px' : `${itemDistance}px`,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};

export default ScrollStack;
