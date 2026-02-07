import Link from 'next/link';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

const Breadcrumb = ({ items }: BreadcrumbProps) => (
  <nav className="app-breadcrumb" aria-label="breadcrumb">
    {items.map((item, index) => {
      const isLast = index === items.length - 1;
      if (item.href && !isLast) {
        return (
          <Link key={item.label} href={item.href} className="app-breadcrumbLink">
            {item.label}
          </Link>
        );
      }
      return (
        <span key={item.label} className="app-breadcrumbCurrent">
          {item.label}
        </span>
      );
    })}
  </nav>
);

export default Breadcrumb;
