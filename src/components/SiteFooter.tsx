const offices = [
  {
    city: "Geneva",
    address: "Rue du Rhône 14, 1204 Geneva, Switzerland",
    email: "geneva@mont-fort.com",
  },
  {
    city: "Dubai",
    address: "DIFC, Gate Village, Building 10, Dubai, UAE",
    email: "dubai@mont-fort.com",
  },
  {
    city: "Singapore",
    address: "One Raffles Quay, North Tower, Singapore 048583",
    email: "singapore@mont-fort.com",
  },
];

const SiteFooter = () => {
  return (
    <footer id="contact" className="relative z-10 py-20 px-6 border-t border-border/40">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {offices.map((office) => (
            <div key={office.city} className="text-center md:text-left">
              <h4 className="font-display text-lg font-light mb-3 text-foreground tracking-wide">
                {office.city}
              </h4>
              <p className="font-body text-xs text-muted-foreground leading-relaxed mb-2">
                {office.address}
              </p>
              <a
                href={`mailto:${office.email}`}
                className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide"
              >
                {office.email}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center border-t border-border/30 pt-8">
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Montfort. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
