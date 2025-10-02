export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'Farming Precision',
      description: 'Our precision farming employs state-of-the-art technology to optimize every aspect of farm operations.',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    },
    {
      id: 2,
      title: 'Crop Surveillance',
      description: 'Track your crops\' health and growth in real-time with our innovative solutions.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80',
    },
    {
      id: 3,
      title: 'Automated Farming',
      description: 'Enhance farm efficiency and productivity with our cutting-edge automation solutions.',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80',
    },
  ];

  return (
    <div id="services" className="bg-neutral-50 w-full py-12 md:py-20 lg:py-[100px] px-4 md:px-8 lg:px-[40px]">
      <div className="max-w-[1360px] mx-auto flex flex-col gap-12 md:gap-16 lg:gap-[72px]">
        {/* Services Section */}
        <div className="flex flex-col gap-12 md:gap-16 lg:gap-[80px]">
          {/* Header */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-12">
            <h2 className="capitalize font-semibold text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] text-[#22282b] tracking-[-1.12px] leading-[1.1] w-full lg:max-w-[740px]">
              Next-Gen Solutions for Optimal Crop Growth
            </h2>
            <p className="font-medium text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-[#667085] leading-[1.3] w-full lg:max-w-[469px]">
              We provide cutting-edge services to help farmers maximize crop yields. Our precision farming, crop monitoring, and automation solutions aim to revolutionize agriculture.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-[24px]">
            {services.map((service) => (
              <div key={service.id} className="flex flex-col gap-4 md:gap-[24px]">
                <div className="h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] rounded-[16px] md:rounded-[24px] overflow-hidden group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-3 md:gap-[16px]">
                  <h3 className="capitalize font-medium text-[24px] sm:text-[28px] md:text-[32px] text-[#22282b] leading-[1.1]">
                    {service.title}
                  </h3>
                  <p className="font-medium text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-[#667085] leading-[1.3]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Statement Section */}
        <div className="flex flex-col gap-8 md:gap-[52px] items-start md:items-end relative">
          {/* Top Divider */}
          <div className="w-full h-[1px] bg-[#e3e3e3]" />

          {/* Statement with Image */}
          <div className="relative w-full flex flex-col md:flex-row md:justify-end items-start md:items-center gap-6">
            <p className="capitalize font-medium text-[24px] sm:text-[32px] md:text-[42px] lg:text-[56px] text-[#22282b] tracking-[-1.12px] leading-[1.2] w-full md:max-w-[805px] text-left md:text-right">
              Changing the Game in Farming with Sustainable Practices and CoolTechnologies, Shaping the Future of Agriculture
            </p>

            {/* Decorative Image - Hidden on mobile */}
            <div className="hidden lg:block absolute left-[222px] top-0 w-[294px] h-[256px] rounded-[40px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80"
                alt="Sustainable farming"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bottom Divider */}
          <div className="w-full h-[1px] bg-[#e3e3e3]" />
        </div>
      </div>
    </div>
  );
}
