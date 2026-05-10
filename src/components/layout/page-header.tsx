import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  breadcrumb?: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, breadcrumb, actions }: PageHeaderProps) {
  return (
    <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border-custom bg-surface px-8 shadow-xs">
      <div className="flex flex-col justify-center">
        {breadcrumb && (
          <div className="flex items-center text-xs font-medium text-text-sec">
            {breadcrumb}
          </div>
        )}
        <h1 className="text-2xl font-semibold text-text-main leading-tight">{title}</h1>
      </div>
      {actions && <div className="flex items-center space-x-4">{actions}</div>}
    </div>
  );
}
