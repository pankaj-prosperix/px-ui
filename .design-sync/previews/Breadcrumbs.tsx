import { Breadcrumbs } from "@px-ui/core";

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export const Basic = () => (
  <Breadcrumbs.Breadcrumb>
    <Breadcrumbs.BreadcrumbList>
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbLink href="/">Home</Breadcrumbs.BreadcrumbLink>
      </Breadcrumbs.BreadcrumbItem>
      <Breadcrumbs.BreadcrumbSeparator />
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbLink href="/jobs">Jobs</Breadcrumbs.BreadcrumbLink>
      </Breadcrumbs.BreadcrumbItem>
      <Breadcrumbs.BreadcrumbSeparator />
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbPage>Senior Data Engineer</Breadcrumbs.BreadcrumbPage>
      </Breadcrumbs.BreadcrumbItem>
    </Breadcrumbs.BreadcrumbList>
  </Breadcrumbs.Breadcrumb>
);

export const WithIcons = () => (
  <Breadcrumbs.Breadcrumb>
    <Breadcrumbs.BreadcrumbList>
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbLink href="/" className="flex items-center gap-1.5">
          <HomeIcon /> Home
        </Breadcrumbs.BreadcrumbLink>
      </Breadcrumbs.BreadcrumbItem>
      <Breadcrumbs.BreadcrumbSeparator />
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbLink href="/suppliers">Suppliers</Breadcrumbs.BreadcrumbLink>
      </Breadcrumbs.BreadcrumbItem>
      <Breadcrumbs.BreadcrumbSeparator />
      <Breadcrumbs.BreadcrumbItem>
        <Breadcrumbs.BreadcrumbPage>Acme Staffing</Breadcrumbs.BreadcrumbPage>
      </Breadcrumbs.BreadcrumbItem>
    </Breadcrumbs.BreadcrumbList>
  </Breadcrumbs.Breadcrumb>
);
