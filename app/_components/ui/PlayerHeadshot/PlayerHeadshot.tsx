import { UserIcon } from '@heroicons/react/24/solid';

type PlayerHeadshotProps = {
  /** CSS colour for the ring and tinted background. */
  color: string;
  name: string;
  src?: string;
};

export default function PlayerHeadshot({ color, name, src }: PlayerHeadshotProps) {
  return (
    <span
      className='relative flex h-9 w-9 shrink-0 items-end justify-center overflow-hidden rounded-full ring-2 sm:h-11 sm:w-11'
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
        ['--tw-ring-color' as string]: color,
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={name}
          className='h-full w-full object-cover object-top'
          loading='lazy'
          src={src}
        />
      ) : (
        <UserIcon
          aria-hidden={false}
          aria-label={name}
          className='h-7 w-7 text-muted sm:h-8 sm:w-8'
          role='img'
        />
      )}
    </span>
  );
}
