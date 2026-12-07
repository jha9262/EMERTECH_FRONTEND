import React from 'react';
import { Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  dark?: boolean;
}

export function Breadcrumbs({ items, onNavigate, dark = true }: BreadcrumbsProps) {
  const linkClass = dark
    ? 'transition-colors flex items-center space-x-1 text-[#969DAA] hover:text-[#D9531E]'
    : 'transition-colors flex items-center space-x-1.5 text-[#64748B] hover:text-[#D9531E]';

  const separatorClass = dark ? 'text-[#41434A]' : 'text-[#CBD5E1]';
  const currentClass = dark
    ? 'font-semibold text-[#F5F5F7]'
    : 'font-semibold text-[#0F172A]';
  const navTextClass = dark ? 'text-[#969DAA]' : 'text-[#64748B]';

  return (
    <nav aria-label="Breadcrumb" className={`py-1.5 text-xs ${navTextClass}`}>
      <ol className="flex items-center gap-2 flex-wrap">
        <li className="flex items-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={linkClass}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-2">
              <span className={separatorClass} aria-hidden="true">
                /
              </span>
              {isLast || !item.path ? (
                <span className={currentClass} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.path) onNavigate(item.path);
                  }}
                  className={
                    dark
                      ? 'transition-colors text-[#969DAA] hover:text-[#D9531E]'
                      : 'transition-colors text-[#64748B] hover:text-[#D9531E]'
                  }
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
