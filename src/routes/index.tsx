import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Building2, CircleDollarSign } from 'lucide-react'
import { Card, Header, StatusIndicator, Table, type TableColumn } from '#/components/ui'
import { getTopProfitableCustomers, type ProfitableCustomer } from '#/data/customer-insights'

export const Route = createFileRoute('/')({
  loader: () => getTopProfitableCustomers(),
  head: () => ({
    meta: [{ title: 'Customer profitability | SUMM AI' }],
  }),
  component: CustomerProfitabilityDashboard,
})

const currencyFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('de-DE')

function healthTone(health: string | null) {
  if (health === 'Gut') return 'success' as const
  if (health === 'Schlecht') return 'danger' as const
  return 'neutral' as const
}

function CustomerProfitabilityDashboard() {
  const customers = Route.useLoaderData()
  const totalAnnualContractValue = customers.reduce(
    (total, customer) => total + customer.annualContractValue,
    0,
  )

  return (
    <main className="min-h-screen bg-gray-20 px-5 py-8 text-brand-100 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1180px]">
        <Header
          eyebrow="Customer intelligence"
          title="Your most profitable customers"
          description="Ranked by Total cARR LS from HubSpot and limited to customers with a matched PostHog organization."
        />

        <section className="mt-8 grid gap-4 sm:grid-cols-2" aria-label="Profitability summary">
          <Card variant="dark" aria-label="Total annual contract value">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-30">
                  Total cARR with product usage
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                  {currencyFormatter.format(totalAnnualContractValue)}
                </p>
              </div>
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-brand-30">
                <CircleDollarSign className="size-5" aria-hidden="true" />
              </span>
            </div>
          </Card>

          <Card aria-label="Customers included">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-40">
                  Customers included
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                  {numberFormatter.format(customers.length)}
                </p>
                <p className="mt-1 text-sm text-gray-80">Matched in both HubSpot and PostHog.</p>
              </div>
              <span className="grid size-11 place-items-center rounded-xl bg-brand-10 text-brand-60">
                <Building2 className="size-5" aria-hidden="true" />
              </span>
            </div>
          </Card>
        </section>

        <Card
          className="mt-5"
          eyebrow="HubSpot"
          title="Most profitable customers with product usage"
          description="Only customers with a matching PostHog organization are included."
        >
          <Table
            columns={customerColumns}
            rows={customers}
            caption="Profitable customers with product usage"
            emptyMessage="No HubSpot customers currently have a matching PostHog organization."
          />
        </Card>
      </div>
    </main>
  )
}

const customerColumns: TableColumn<ProfitableCustomer>[] = [
  {
    key: 'name',
    header: 'Customer',
    className: 'font-medium text-brand-100',
    cell: (customer) => (
      <div>
        <p>{customer.name}</p>
        {customer.domain && (
          <p className="mt-0.5 text-xs font-normal text-gray-80">{customer.domain}</p>
        )}
      </div>
    ),
  },
  {
    key: 'annualContractValue',
    header: 'Total cARR',
    className: 'text-right font-medium text-brand-100',
    cell: (customer) => currencyFormatter.format(customer.annualContractValue),
  },
  {
    key: 'customerHealth',
    header: 'Customer health',
    cell: (customer) => (
      <StatusIndicator
        label={customer.customerHealth || 'Unknown'}
        tone={healthTone(customer.customerHealth)}
      />
    ),
  },
  {
    key: 'usage',
    header: 'Product usage',
    className: 'text-right',
    cell: (customer) => (
      <Link
        to="/customers/$companyId"
        params={{ companyId: customer.id }}
        className="inline-flex items-center gap-1.5 font-medium text-brand-60 underline-offset-4 transition-colors hover:text-brand-80 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand-60"
      >
        View details
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    ),
  },
]
