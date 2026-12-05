'use client';
import classNames from 'classnames';
import { Radio, RadioGroup } from '@headlessui/react';

type SegmentedControlProps<T extends string> = {
  ariaLabel: string;
  onChange: (value: T) => void;
  options: { label: React.ReactNode; value: T; title?: string }[];
  size?: 'sm' | 'md';
  value: T;
};

export default function SegmentedControl<T extends string>({
  ariaLabel,
  onChange,
  options,
  size = 'md',
  value,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      aria-label={ariaLabel}
      className='inline-flex rounded-lg border border-line bg-surface-2 p-0.5'
      onChange={onChange}
      value={value}
    >
      {options.map(option => (
        <Radio
          key={option.value}
          className={classNames(
            'flex cursor-pointer items-center justify-center rounded-md font-medium text-muted outline-none transition-colors',
            'hover:text-fg data-[checked]:bg-surface data-[checked]:text-fg data-[checked]:shadow-sm',
            'data-[focus]:ring-2 data-[focus]:ring-accent/50',
            {
              'h-7 px-2.5 text-xs': size === 'sm',
              'h-8 px-3 text-sm': size === 'md',
            },
          )}
          title={option.title}
          value={option.value}
        >
          {option.label}
        </Radio>
      ))}
    </RadioGroup>
  );
}
