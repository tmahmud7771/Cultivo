export default function StatsSection() {
  const stats = [
    {
      number: "50+",
      label: "Year of Experience",
    },
    {
      number: "200+",
      label: "Field in Progress",
    },
    {
      number: "120,000+",
      label: "Farmer Around World",
    },
    {
      number: "$15 Billion",
      label: "Agricultural Product",
    },
  ];

  return (
    <div className="bg-neutral-50 border-b border-[#e3e3e3] w-full">
      <div className="px-4 md:px-[70px] py-8 md:py-[52px]">
        <div className="grid grid-cols-2 lg:flex lg:items-center lg:justify-between gap-6 md:gap-0 w-full">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col gap-[12px] md:gap-[16px] text-[#22282b]">
                <p className="font-semibold text-[28px] md:text-[48px] leading-[1.1] tracking-[-2px]">
                  {stat.number}
                </p>
                <p className="capitalize font-medium text-[14px] md:text-[18px] leading-[1.3]">
                  {stat.label}
                </p>
              </div>
              {index < stats.length - 1 && (
                <div className="hidden lg:block mx-[40px] w-[1px] h-[32px] bg-[#e3e3e3]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
