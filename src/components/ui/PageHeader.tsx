import { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: BreadcrumbItem[];
  badge?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Editorial paper top header bar with clean 1px hairline border. */
export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  badge,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "min-h-[64px] bg-surface/95 backdrop-blur-md border-b border-border px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 sticky top-0 z-20",
        className
      )}
    >
      <div className="flex flex-col justify-center min-w-0">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm min-w-0 flex-wrap"
          >
            {breadcrumb.map((item, idx) => (
              <span
                key={item.label}
                className="flex items-center gap-1.5 min-w-0"
              >
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-fg-muted shrink-0" />
                )}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-fg-muted hover:text-fg-primary font-medium transition-colors truncate"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-bold text-fg-primary tracking-tight truncate">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
            {badge}
          </nav>
        ) : (
          <div className="flex items-center gap-2.5 min-w-0">
            <h1 className="text-lg font-extrabold text-fg-primary font-headline tracking-[-0.025em] truncate">
              {title}
            </h1>
            {badge}
          </div>
        )}
        {subtitle && (
          <p className="text-xs text-fg-muted mt-0.5 truncate">{subtitle}</p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {actions}
        </div>
      )}
    </header>
  );
}
