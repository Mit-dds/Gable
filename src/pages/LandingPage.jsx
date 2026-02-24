import houseImg from "../assets/images/home.png";
import thunderIcon from "../assets/images/Thunder.png";
import documentIcon from "../assets/images/documet.png";
import scienceIcon from "../assets/images/science.png";
import settingsIcon from "../assets/images/Settings.png";
import arrowSvg from "../assets/images/Arrow.svg";
import listing1 from "../assets/images/explore_listing_1.png";
import listing2 from "../assets/images/explore_listing_2.png";
import listing3 from "../assets/images/explore_listing_3.png";
import bedIcon from "../assets/images/Bed.png";
import bathIcon from "../assets/images/bathroom.png";
import measureIcon from "../assets/images/tape-measure.png";
import readyImg from "../assets/images/ready_to_start.png";
import point from "../assets/images/point.png";
import { useState } from "react";

/* ─── Data ─── */

const features = [
  {
    icon: thunderIcon,
    title: "Place qualified tenants quickly",
    description: "Streamlined screening + leasing workflow built for speed.",
  },
  {
    icon: documentIcon,
    title: "Automate rent collection and accounting.",
    description: "Recurring payments, receipts, and simple reporting.",
  },
  {
    icon: scienceIcon,
    title: "Manage the lease effortlessly from signing to renewals.",
    description: "Digital signatures, reminders, and renewal tracking.",
  },
  {
    icon: settingsIcon,
    title: "Access fast, reliable repair coordination, day or night.",
    description: "Ticketing + vendor coordination with local support.",
  },
];

const steps = [
  {
    number: "1",
    title: "Set up your property",
    description:
      "Add units, rent details, rules, utilities, and lease documents.",
  },
  {
    number: "2",
    title: "Place tenants + sign digitally",
    description:
      "Collect applications, screen, approve, and sign leases from here.",
  },
  {
    number: "3",
    title: "Run daily operations",
    description:
      "Send rent orders, fix maintenance tickets, vendor coordination, and reports.",
  },
];

const listings = [
  {
    image: listing1,
    price: "$3,245/mo",
    address: "270 Main St, My",
    name: "Modern Home",
    sqft: "124 sqft",
    beds: "3 Bedrooms",
    baths: "3 Bathrooms",
  },
  {
    image: listing2,
    price: "$3,245/mo",
    address: "270 Main St, My",
    name: "Modern Home",
    sqft: "124 sqft",
    beds: "3 Bedrooms",
    baths: "3 Bathrooms",
  },
  {
    image: listing3,
    price: "$3,245/mo",
    address: "270 Main St, My",
    name: "Modern Home",
    sqft: "124 sqft",
    beds: "3 Bedrooms",
    baths: "3 Bathrooms",
  },
];

function LandingPage() {
  const [occupancy, setOccupancy] = useState(72);
  const [openRequests, setOpenRequests] = useState(30);
  const [rentCollected, setRentCollected] = useState(85);
  return (
    <main>
      {/* ─── Hero Section ─── */}
      <section className="bg-light-blue pb-20">
        <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left — Copy */}
            <div className="">
              <div className="w-fit flex flex-row items-center px-[19px] py-[13px] bg-[#004CE5]/2 border border-[#004CE5]/10 rounded-full gap-2">
                <img src={point} className="w-4 h-4" alt="" />
                <p className="font-figtree text-xs font-semibold tracking-[0.15em] text-gray uppercase">
                  SOFTWARE & PROPERTY SOLUTIONS
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h1 className="mb-6">
                  <span className="font-figtree text-[96px] lg:text-[96px] font-bold leading-[1.08] text-dark block">
                    Property
                  </span>
                  <span className="font-figtree text-[96px] lg:text-[96px] font-bold leading-[1.08] text-dark block">
                    Management
                  </span>
                  <span className="font-playfair text-[96px] lg:text-[96px] font-bold leading-[1.08] text-dark italic block">
                    Simplified
                  </span>
                </h1>
              </div>

              <p className="font-figtree text-[16px] text-[#0F1114] leading-relaxed mb-8">
                Leasing Tools, Repair Coordination, Management Tools, Lease
                Support
              </p>

              <a
                href="#"
                className="inline-block font-figtree text-sm font-semibold text-white bg-primary
                           rounded-full px-8 py-3.5 hover:bg-[#003bbd] transition-colors duration-200"
              >
                TRY FOR FREE
              </a>
            </div>

            {/* Right — Dashboard Card */}
            <div className="flex-1 flex justify-start relative w-[520px] h-[426px]">
              {/* Dashboard Card */}
              <div className="bg-white rounded-[32px] shadow-lg border border-[#e5e9f0] py-7 px-8 w-[520px]">
                <h3 className="font-figtree text-base font-semibold text-dark mb-1">
                  Your Property Dashboard
                </h3>
                <p className="font-figtree text-xs text-[#8b8f96] border-b border-[#0F1114]/5 pb-[26px]">
                  A clean command center for leasing, repairs, and rent — all in
                  one place.
                </p>

                {/* Stat rows */}
                <div className="space-y-5 pt-[30px]">
                  {/* Occupancy */}
                  <div>
                    <div className="flex items-center justify-between rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="font-figtree text-[16px] font-semibold text-dark">
                          Occupancy
                        </span>
                      </div>
                      <span className="font-figtree text-[16px] border border-[#0F1114]/5 font-bold text-dark bg-[#0f111405] rounded-full px-6 py-[10px]">
                        {occupancy}%
                      </span>
                    </div>
                    {/* Slider */}
                    <div className="relative">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={occupancy}
                        onChange={(e) => setOccupancy(Number(e.target.value))}
                        className="w-full appearance-none bg-transparent slider"
                        style={{ "--value": occupancy }}
                      />
                    </div>
                  </div>

                  {/* Open Requests */}
                  <div>
                    <div className="flex items-center justify-between rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="font-figtree text-[16px] font-semibold text-dark">
                          Open Requests
                        </span>
                      </div>
                      <span className="font-figtree text-[16px] border border-[#0F1114]/5 font-bold text-dark bg-[#0f111405] rounded-full px-6 py-[10px]">
                        {openRequests}%
                      </span>
                    </div>
                    {/* Slider */}
                    <div className="relative">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={openRequests}
                        onChange={(e) =>
                          setOpenRequests(Number(e.target.value))
                        }
                        className="w-full appearance-none bg-transparent slider"
                        style={{ "--value": openRequests }}
                      />
                    </div>
                  </div>

                  {/* Rent Collected */}
                  <div>
                    <div className="flex items-center justify-between rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="font-figtree text-[16px] font-semibold text-dark">
                          Rent Collected
                        </span>
                      </div>
                      <span className="font-figtree text-[16px] border border-[#0F1114]/5 font-bold text-dark bg-[#0f111405] rounded-full px-6 py-[10px]">
                        {rentCollected}%
                      </span>
                    </div>
                    {/* Slider */}
                    <div className="relative">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={rentCollected}
                        onChange={(e) =>
                          setRentCollected(Number(e.target.value))
                        }
                        className="w-full appearance-none bg-transparent slider"
                        style={{ "--value": rentCollected }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* House Illustration */}
              <img
                src={houseImg}
                alt="3D House"
                className="absolute -bottom-[85px] -right-5 w-[288px] h-[260px] object-contain drop-shadow-lg
                           hidden lg:block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Section ─── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-[#0F1114]/15 rounded-2xl p-[14px] flex flex-col justify-between h-[440px]"
              >
                <div className="px-[18px] py-[14px] gap-[13px]">
                  <h3 className="font-figtree tracking-0% text-[24px] font-bold text-[#00091A] leading-[28px] mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="font-figtree tracking-0% text-[16px] font-normal text-[#0F1114] lleading-[20px]">
                    {feature.description}
                  </p>
                </div>
                <div className="flex items-center justify-end mt-6">
                  <img
                    src={feature.icon}
                    alt=""
                    className="w-[102px] h-[102px] object-contain opacity-50"
                  />
                  {/* <img src={arrowSvg} alt="" className="w-5 h-5 opacity-30" /> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Goes Section ─── */}
      <section className="bg-light-blue py-[84px]">
        <div className="max-w-[1280px] mx-auto px-10">
          <div className="flex flex-col lg:flex-row gap-[100px]">
            {/* Left — Steps */}
            <div className="flex-1 border-y border-[#0F1114]/10">
              <div className="">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex gap-6">
                    {/* Vertical connector line */}
                    {/* {index < steps.length - 1 && (
                      <div className="absolute left-5 top-10 w-px h-full bg-[#e5e9f0] -translate-x-1/2" />
                    )} */}

                    {/* Number circle */}
                    {/* <div className="shrink-0 w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center bg-white z-10 relative pt-[47px]">
                      <span className="font-figtree text-sm  font-bold text-primary">
                        {step.number}
                      </span>
                    </div> */}
                    <div className="flex items-center">
                      <span className="font-figtree border border-[#0F1114]/10 rounded-full flex justify-center items-center text-sm h-[48px] w-[48px] font-bold text-[#00091A]">
                        {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="pb-[44px] pt-[47px] border-b border-[#0F1114]/10 gap-[5px]">
                      <h4 className="font-figtree text-[24px] font-bold text-dark">
                        {step.title}
                      </h4>
                      <p className="font-figtree text-[16px] font-normal text-gray leading-relaxed max-w-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Description */}
            <div className="flex-1">
              <div className="pb-[78px]">
                <h2 className="font-figtree text-[64px] font-semibold text-[#00091A] leading-[1.1] mb-[15px]">
                  How it goes
                </h2>
                <p className="font-figtree text-[20px] text-[#0F1114] leading-relaxed mb-12 font-normal">
                  A simple loop that keeps your property running smoothly.
                </p>
              </div>

              <div>
                <h4 className="font-figtree text-[20px] font-bold text-[#00091A] mb-[20px]">
                  Need hands-on help?
                </h4>
                <p className="font-figtree font-normal text-[16px] text-[#0F1114] leading-relaxed mb-9">
                  Use Gable to self-manage or pair it with a management services
                  depending on your needs.
                </p>
                <button className="w-12 h-12 rounded-full bg-[#004CE5]/10 flex items-center justify-center hover:bg-[#004CE5]/20 transition-colors duration-200 cursor-pointer">
                  <img src={arrowSvg} alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Explore Listings Section ─── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Heading */}
          <h2 className="font-playfair text-[40px] lg:text-[48px] font-bold text-dark text-center mb-14">
            Explore <span className="italic">Listings</span>
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing, index) => (
              <div
                key={index}
                className="bg-white rounded-[24px] overflow-hidden hover:shadow-lg transition-shadow duration-200"
              >
                {/* Image */}
                <div className="pb-0">
                  <div className="w-full h-56 overflow-hidden rounded-[16px]">
                    <img
                      src={listing.image}
                      alt={listing.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="px-5 pt-5 pb-6">
                  <h4 className="font-figtree text-[22px] font-bold text-dark mb-0.5">
                    {listing.price}
                  </h4>
                  <p className="font-figtree text-[13px] text-[#8b8f96] mb-0.5">
                    {listing.address}
                  </p>
                  <p className="font-figtree text-[15px] font-semibold text-dark mb-5">
                    {listing.name}
                  </p>

                  {/* Specs */}
                  <div className="flex items-center font-figtree text-[13px] text-[#6b7280] mb-6">
                    <span className="flex items-center gap-1.5">
                      <img
                        src={measureIcon}
                        alt=""
                        className="w-4 h-4 opacity-50"
                      />
                      {listing.sqft}
                    </span>
                    <span className="mx-3 w-px h-4 bg-[#e5e9f0]" />
                    <span className="flex items-center gap-1.5">
                      <img
                        src={bedIcon}
                        alt=""
                        className="w-4 h-4 opacity-50"
                      />
                      {listing.beds}
                    </span>
                    <span className="mx-3 w-px h-4 bg-[#e5e9f0]" />
                    <span className="flex items-center gap-1.5">
                      <img
                        src={bathIcon}
                        alt=""
                        className="w-4 h-4 opacity-50"
                      />
                      {listing.baths}
                    </span>
                  </div>

                  <button className="w-full font-figtree text-[13px] font-bold tracking-wider py-3.5 rounded-full border border-[#e5e9f0] text-dark hover:bg-dark hover:text-white hover:border-dark transition-colors duration-200 cursor-pointer">
                    REQUEST TOUR
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Ready to Get Started Section ─── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="bg-light-blue rounded-3xl overflow-hidden flex flex-col lg:flex-row">
            {/* Left — Text */}
            <div className="flex-1 p-10 lg:p-16 flex flex-col justify-center">
              <h2 className="font-playfair text-[40px] lg:text-[48px] font-bold text-dark leading-[1.1] mb-4">
                Ready to
                <br />
                <span className="italic">get started?</span>
              </h2>
              <p className="font-figtree text-sm text-gray leading-relaxed mb-8 max-w-sm">
                Get immediately access to your property dashboard.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-figtree text-sm font-semibold text-white bg-primary
                           rounded-full px-7 py-3.5 hover:bg-[#003bbd] transition-colors duration-200 w-fit"
              >
                GET STARTED NOW
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </div>

            {/* Right — Image */}
            <div className="flex-1 min-h-[280px]">
              <img
                src={readyImg}
                alt="Get started"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
