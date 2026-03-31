import React from 'react';
import './Card.css'; // We'll add a few specifics if needed, but mostly relying on global index.css glassmorphism

const Card = ({ children, className = '', hoverEffect = false, ...props }) => {
  return (
    <div 
      className={`glass card ${hoverEffect ? 'card-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
