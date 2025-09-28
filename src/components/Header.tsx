import React from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function Header({ title, subtitle, className = '' }: HeaderProps) {
  return (
    <header className={`text-center ${className}`}>
      <h1 className="font-lilita text-4xl md:text-5xl text-red-primary mb-2">
        {title}
      </h1>
      {subtitle && (
        <p className="font-roboto text-lg text-text-default">
          {subtitle}
        </p>
      )}
    </header>
  );
}
