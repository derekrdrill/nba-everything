type NBAEverythingTeamHeroStatProps = {
  label: string;
  value: React.ReactNode;
};

export default function NBAEverythingTeamHeroStat({
  label,
  value,
}: NBAEverythingTeamHeroStatProps) {
  return (
    <div>
      <div className='text-[11px] font-semibold uppercase tracking-wider opacity-70'>{label}</div>
      <div className='tabular mt-0.5 text-lg font-semibold leading-tight'>{value}</div>
    </div>
  );
}
