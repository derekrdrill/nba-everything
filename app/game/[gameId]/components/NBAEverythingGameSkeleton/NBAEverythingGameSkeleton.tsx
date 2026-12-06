import { Skeleton } from '@/components/ui';

export default function NBAEverythingGameSkeleton() {
  return (
    <div aria-busy aria-label='Loading game' className='flex flex-col gap-6' role='status'>
      <Skeleton className='h-4 w-40' />
      <div className='rounded-3xl border border-line bg-surface p-6 md:p-8'>
        <Skeleton className='mx-auto mb-6 h-4 w-56' />
        <div className='flex flex-col gap-5 md:flex-row md:items-center md:gap-12'>
          {[0, 1].map(index => (
            <div key={index} className='flex flex-1 items-center justify-between gap-4'>
              <div className='flex items-center gap-4'>
                <Skeleton className='h-16 w-16 rounded-full md:h-24 md:w-24' />
                <Skeleton className='h-8 w-40' />
              </div>
              <Skeleton className='h-14 w-20' />
            </div>
          ))}
        </div>
      </div>
      <Skeleton className='h-48 rounded-2xl' />
      <div className='grid gap-6 lg:grid-cols-2'>
        <Skeleton className='h-96 rounded-2xl' />
        <Skeleton className='h-96 rounded-2xl' />
      </div>
      <Skeleton className='h-[28rem] rounded-2xl' />
    </div>
  );
}
