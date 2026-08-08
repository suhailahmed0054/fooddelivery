'use client';

import { useEffect, useId, useRef, useState } from 'react';

export type PremiumSelectOption = {
  value: string;
  label: string;
};

type PremiumSelectProps = {
  labelId: string;
  value: string;
  options: PremiumSelectOption[];
  onChange: (value: string) => void;
};

export default function PremiumSelect({ labelId, value, options, onChange }: PremiumSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const valueId = useId();
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const selectedOption = options[selectedIndex] ?? options[0];

  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, []);

  const open = () => {
    setActiveIndex(selectedIndex);
    setIsOpen(true);
  };

  const selectOption = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setActiveIndex(index);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const moveActiveOption = (direction: 1 | -1) => {
    setActiveIndex((current) => (current + direction + options.length) % options.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (isOpen) moveActiveOption(1);
        else open();
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (isOpen) moveActiveOption(-1);
        else open();
        break;
      case 'Home':
        if (!isOpen) return;
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        if (!isOpen) return;
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen) selectOption(activeIndex);
        else open();
        break;
      case 'Escape':
        if (!isOpen) return;
        event.preventDefault();
        event.stopPropagation();
        setIsOpen(false);
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={`relative w-full ${isOpen ? 'z-30' : 'z-0'}`}>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={isOpen ? `${listboxId}-option-${activeIndex}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleKeyDown}
        className="group flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white px-4 text-left text-sm text-ink outline-none transition duration-200 hover:border-bronze/60 focus-visible:border-bronze focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bronze/10"
      >
        <span id={valueId} className="min-w-0 flex-1 truncate">{selectedOption?.label}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className={`h-4 w-4 shrink-0 text-bronze transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="m5.5 7.5 4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className={`absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-xl border border-bronze/40 bg-canvas shadow-elevated transition-[opacity,transform,visibility] duration-200 ease-out ${
          isOpen ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
        }`}
      >
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="premium-scrollbar max-h-60 overflow-y-auto p-1.5"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <li
                id={`${listboxId}-option-${index}`}
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActiveIndex(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => selectOption(index)}
                className={`flex min-h-10 cursor-pointer select-none items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-ink outline-none transition-colors duration-150 ${
                  isActive ? 'bg-stone/45' : 'hover:bg-stone/30'
                } ${isSelected ? 'font-semibold' : ''}`}
              >
                <span className="min-w-0 truncate">{option.label}</span>
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition ${isSelected ? 'bg-bronze text-white opacity-100' : 'opacity-0'}`}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3 w-3">
                    <path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
