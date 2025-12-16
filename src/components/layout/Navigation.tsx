'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, DollarSign } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'FinanceFlow',
  brandIcon: 'DollarSign',
  navItems: [
    { label: 'Home', href: '#hero' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaText: 'Get Started',
  ctaHref: '#pricing',
  mobileMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
    setIsMobileMenuOpen(false);
  };

  return (
    <section id="navigation">
      <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center space-x-2">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <DollarSign className="h-5 w-5" />
              </div>
              <span
                className="text-xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                onClick={() => handleNavClick('#hero')}
                data-editable="brandName"
              >
                {config.brandName}
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex items-center space-x-6">
                {config.navItems.map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                      data-editable-href={`navItems[${idx}].href`}
                      data-href={item.href}
                    >
                      <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <Button
                onClick={handleCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:bg-accent hover:text-accent-foreground"
                    aria-label={config.mobileMenuLabel}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-card text-card-foreground w-80">
                  <div className="flex flex-col h-full">
                    {/* Mobile Header */}
                    <div className="flex items-center justify-between pb-6 border-b border-border">
                      <div className="flex items-center space-x-2">
                        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                          <DollarSign className="h-5 w-5" />
                        </div>
                        <span
                          className="text-xl font-bold text-card-foreground"
                          data-editable="brandName"
                        >
                          {config.brandName}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-card-foreground hover:bg-accent hover:text-accent-foreground"
                        aria-label={config.closeMenuLabel}
                      >
                        <X className="h-6 w-6" />
                      </Button>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex-1 py-6">
                      <ul className="space-y-4">
                        {config.navItems.map((item, idx) => (
                          <li key={idx}>
                            <button
                              onClick={() => handleNavClick(item.href)}
                              className="w-full text-left text-lg font-medium text-card-foreground hover:text-primary transition-colors py-2"
                              data-editable-href={`navItems[${idx}].href`}
                              data-href={item.href}
                            >
                              <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mobile CTA */}
                    <div className="pt-6 border-t border-border">
                      <Button
                        onClick={handleCtaClick}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        data-editable-href="ctaHref"
                        data-href={config.ctaHref}
                      >
                        <span data-editable="ctaText">{config.ctaText}</span>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
