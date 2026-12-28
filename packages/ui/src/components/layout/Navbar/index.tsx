import { useEffect, useState } from "react";
import { Button } from "../../..";
import { MenuIcon } from "../../../icons";
import { cn } from "../../../utils/cn";
import { Drawer } from "../../primitives/Drawer";
import { useBreakpoint } from "../../../hooks/useBreakpoint";

export type NavBarVariant = "transparent" | "surface" | "secondary" | "primary";

interface NavBarProps {
  variant?: NavBarVariant;
  logo?: React.ReactNode;
  navLinks?: {
    name: string;
    icon?: React.ReactNode;
    href: string;
    active?: boolean;
  }[];
  actions?: React.ReactNode;
}

const navBarVariantClasses: Record<NavBarVariant, string> = {
  transparent: "bg-white/80 backdrop-blur-md",
  surface: "bg-white border-b border-neutral-200",
  secondary: "bg-secondary-50 border-b border-secondary-200",
  primary: "bg-primary-50 border-b border-primary-200",
};

const navlinksVariantClasses: Record<NavBarVariant, string> = {
  transparent: "text-primary-800 hover:text-primary-700",
  surface: "text-neutral-900 hover:text-neutral-700",
  secondary: "text-secondary-900 hover:text-secondary-700",
  primary: "text-primary-800 hover:text-primary-700",
};

export const Navbar = ({
  variant = "transparent",
  logo,
  navLinks,
  actions,
}: NavBarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isLarge } = useBreakpoint();

  useEffect(() => {
    if (isLarge && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [isLarge, isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "w-full flex items-center justify-between p-2 ",
        navBarVariantClasses[variant],
      )}
    >
      {logo && <div className="flex items-center">{logo}</div>}
      {navLinks && navLinks.length > 0 && (
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex lg:items-center lg:gap-6"
        >
          {navLinks.map((link) => (
            <a
              aria-current={link.active ? "page" : undefined}
              key={link.name}
              href={link.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-sm px-1 py-0.5 text-base transition-colors outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20",
                link.active ? "font-semibold" : "font-medium",
                navlinksVariantClasses[variant],
              )}
            >
              {link.icon && (
                <span aria-hidden="true" className="inline-flex shrink-0">
                  {link.icon}
                </span>
              )}
              {link.name}
            </a>
          ))}
        </nav>
      )}
      {actions && <div className="hidden lg:flex lg:space-x-2">{actions}</div>}

      <div className="lg:hidden">
        <Button
          variant="tertiary"
          size="medium"
          iconOnly
          icon={<MenuIcon />}
          aria-label="Open mobile menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(true)}
        />
      </div>

      <Drawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        aria-label="Mobile navigation"
        side="left"
        header={logo}
        footer={actions}
      >
        {navLinks && navLinks.length > 0 && (
          <nav
            aria-label="Mobile navigation links"
            className="flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20",
                  link.active
                    ? "bg-neutral-50 font-semibold text-neutral-900"
                    : "font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900",
                )}
              >
                {link.icon && (
                  <span aria-hidden="true" className="inline-flex shrink-0">
                    {link.icon}
                  </span>
                )}
                {link.name}
              </a>
            ))}
          </nav>
        )}
      </Drawer>
    </header>
  );
};
