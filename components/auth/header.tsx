interface HeaderProps {
  label: string;
}

export const Header = ({ label }: HeaderProps) => {
  return (
    <div className="w-full flex flex-col gap-y-2 items-center justify-center">
      <h1 className="text-[26px] font-bold tracking-[-0.6px] text-navy">
        {label}
      </h1>
      <div className="mt-2 h-1 w-12 rounded-full bg-brand" />
    </div>
  );
};
