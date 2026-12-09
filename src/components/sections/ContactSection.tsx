import { personalInfo, socialLinks } from "@/data/portfolio-data";

/**
 * ContactSection Component
 * Split layout with vertical divider
 */
export default function ContactSection() {
  const initials = personalInfo.name.split(" ").map((part) => part[0]).slice(0, 2).join("");

  return (
    <section id="contact" className="flex items-center px-8 md:px-16 lg:px-24 py-20 md:py-24">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-32 items-center">
        <div className="flex items-center justify-center lg:justify-end lg:pr-16 lg:border-r border-foreground/15">
          <h2 className="text-section">Contact</h2>
        </div>
        
        <div className="flex items-center lg:pl-16">
          <div className="space-y-6">
            <div className="mb-10">
              {personalInfo.avatar ? (
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="w-48 h-64 object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`${personalInfo.name} monogram`}
                  className="flex w-48 h-64 items-center justify-center rounded-t-[4rem] border border-foreground/10 bg-muted text-5xl font-light tracking-tight text-foreground/70"
                >
                  {initials}
                </div>
              )}
            </div>
            
            <p className="text-large">{personalInfo.name}</p>
            <p className="text-body text-muted-foreground">
              {personalInfo.location.city}, {personalInfo.location.country}
            </p>
            
            <a 
              href={`mailto:${personalInfo.email}`}
              className="text-body underline block"
            >
              {personalInfo.email}
            </a>
            
            {personalInfo.website && (
              <a 
                href={`https://${personalInfo.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body underline block"
              >
                {personalInfo.website}
              </a>
            )}

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body underline"
                >
                  {link.platform} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
