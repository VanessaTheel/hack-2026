import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowUpRight, BarChart3, Building2, UsersRound } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card, Header, Table, type TableColumn } from '#/components/ui'
import { getTopProfitableCustomers } from '#/data/customer-insights'
import { getTopPagesForOrganization, type OrganizationPageAccess } from '#/data/customer-insights'

export const Route = createFileRoute('/customers/$companyId')({
  loader: async ({ params }) => {
    const customers = await getTopProfitableCustomers()
    const customer = customers.find((candidate) => candidate.id === params.companyId)

    if (!customer) throw notFound()

    const pages = await getTopPagesForOrganization({
      data: { organizationName: customer.postHogOrganizationName },
    })
    return { customer, pages }
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.customer.name || 'Customer'} usage | SUMM AI` }],
  }),
  component: CustomerDetails,
})

const currencyFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('de-DE')

const dateFormatter = new Intl.DateTimeFormat('de-DE', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function CustomerDetails() {
  const { customer, pages } = Route.useLoaderData()

  return (
    <main className="min-h-screen bg-gray-20 px-5 py-8 text-brand-100 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1180px]">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-60 underline-offset-4 transition-colors hover:text-brand-80 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand-60"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All customers
        </Link>

        <Header
          className="mt-5"
          eyebrow="Customer product usage"
          title={customer.name}
          description={customer.domain || 'No company domain recorded in HubSpot.'}
        />

        <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Customer summary">
          <MetricCard
            icon={<Building2 className="size-5" aria-hidden="true" />}
            label="Total cARR"
            value={currencyFormatter.format(customer.annualContractValue)}
          />
          <MetricCard
            icon={<BarChart3 className="size-5" aria-hidden="true" />}
            label="Most-visited page"
            value={pages[0]?.path || 'No linked usage'}
            compact={Boolean(pages[0])}
          />
          <MetricCard
            icon={<UsersRound className="size-5" aria-hidden="true" />}
            label="People on top page"
            value={pages[0] ? numberFormatter.format(pages[0].people) : '—'}
          />
        </section>

        <Card
          className="mt-5"
          eyebrow="PostHog"
          title="Most accessed product pages"
          description={`All recorded $pageview events for the PostHog organization “${customer.postHogOrganizationName}”.`}
        >
          <Table
            columns={pageColumns}
            rows={pages}
            caption={`Most-accessed product pages for ${customer.name}`}
            emptyMessage="This matched PostHog organization has not recorded any page views yet."
          />
        </Card>
      </div>
    </main>
  )
}

function MetricCard({
  icon,
  label,
  value,
  compact = false,
}: {
  icon: ReactNode
  label: string
  value: string
  compact?: boolean
}) {
  return (
    <Card className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-40">{label}</p>
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-10 text-brand-60">
          {icon}
        </span>
      </div>
      <p
        className={
          compact
            ? 'mt-4 truncate text-lg font-semibold tracking-[-0.02em]'
            : 'mt-4 text-2xl font-semibold tracking-[-0.03em]'
        }
        title={compact ? value : undefined}
      >
        {value}
      </p>
    </Card>
  )
}

const pageColumns: TableColumn<OrganizationPageAccess>[] = [
  {
    key: 'path',
    header: 'Product page',
    className: 'font-medium text-brand-100',
    cell: (page) => (
      <span className="inline-flex items-center gap-1.5">
        <span className="font-mono text-[13px]">{page.path}</span>
        <ArrowUpRight className="size-3.5 text-gray-80" aria-hidden="true" />
      </span>
    ),
  },
  {
    key: 'pageViews',
    header: 'Page views',
    className: 'text-right font-medium text-brand-100',
    cell: (page) => numberFormatter.format(page.pageViews),
  },
  {
    key: 'people',
    header: 'People',
    className: 'text-right',
    cell: (page) => numberFormatter.format(page.people),
  },
  {
    key: 'lastVisitedAt',
    header: 'Last visited',
    className: 'text-right text-gray-80',
    cell: (page) =>
      page.lastVisitedAt ? dateFormatter.format(new Date(page.lastVisitedAt)) : 'Unknown',
  },
]
