import logo from "../assets/images/footer_home.png";
import facebookIcon from "../assets/images/Facebook.png";
import instagramIcon from "../assets/images/instgram.png";
import xIcon from "../assets/images/x.png";

const footerColumns = [
  {
    title: "Company",
    links: ["About us", "Contact us", "Blog"],
  },
  {
    title: "Type of user",
    links: ["Landlords", "Tenants", "Service Pros"],
  },
  {
    title: "Dashboard",
    links: ["Landlord", "Tenant", "Pro"],
  },
  {
    title: "Legal",
    links: ["Terms & Conditions", "Privacy Policy"],
  },
];

const socialLinks = [
  { icon: instagramIcon, alt: "Instagram" },
  { icon: facebookIcon, alt: "Facebook" },
  { icon: xIcon, alt: "X" },
];

function Footer() {
  return (
    <footer className="bg-light-blue text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left — Brand */}
          <div className="lg:max-w-[300px] flex-shrink-0">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              {/* <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center"> */}
              <img src={logo} alt="Gable" className="h-6" />
              {/* </div> */}
              <span className="font-figtree text-deep-dark text-[24px] font-extrabold">
                Gable
              </span>
            </div>

            <p className="font-figtree text-sm text-deep-dark leading-relaxed mb-6">
              Gable helps landlords, property managers, tenants, and service
              pros work together in one clean system — so leasing, rent,
              maintenance, and documentation stay organized from day one.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href="#"
                  className="w-10 h-10 bg-deep-dark rounded-full flex items-center
                             justify-center hover:border-white transition-colors"
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    className="w-4 h-4 brightness-0 invert"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right — Link Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-6">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-figtree text-[16px] font-bold mb-4 text-deep-dark">
                  {col.title}
                </h4>
                <ul className="space-y-[9px]">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-figtree font-normal text-[14px] text-deep-dark hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
