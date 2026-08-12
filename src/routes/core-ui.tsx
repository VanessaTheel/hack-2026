import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart3,
  Bell,
  CircleHelp,
  Grid2X2,
  Plus,
  Search,
  Settings,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import {
  Button,
  Card,
  Dialog,
  Dropdown,
  Header,
  Input,
  Logo,
  Pagination,
  Sidebar,
  StatusIndicator,
  Table,
  Tabs,
  type SidebarItem,
  type StatusTone,
  type TableColumn,
} from '#/components/ui'

export const Route = createFileRoute('/core-ui')({
  head: () => ({
    meta: [{ title: 'SUMM AI Core UI – Component gallery' }],
  }),
  component: ComponentGallery,
})

const galleryTabs = [
  { id: 'overview', label: 'Overview', content: 'A concise summary of the current view.' },
  { id: 'details', label: 'Details', content: 'Supporting information and useful context.' },
  { id: 'activity', label: 'Activity', content: 'Recent changes from connected data sources.' },
]

const gallerySidebarItems: SidebarItem[] = [
  {
    id: 'overview',
    kind: 'link',
    label: 'Overview',
    icon: <Grid2X2 className="size-5" />,
    href: '#brand-colors',
  },
  {
    id: 'activity',
    kind: 'link',
    label: 'Activity',
    icon: <BarChart3 className="size-5" />,
    href: '#table-pagination',
  },
]

const colorSwatches = [
  { name: 'Brand 100', value: '#011612', className: 'bg-brand-100', lightText: true },
  { name: 'Brand 80', value: '#013928', className: 'bg-brand-80', lightText: true },
  { name: 'Brand 60', value: '#155B41', className: 'bg-brand-60', lightText: true },
  { name: 'Brand 40', value: '#00A36D', className: 'bg-brand-40', lightText: false },
  { name: 'Brand 30', value: '#3DE59E', className: 'bg-brand-30', lightText: false },
  { name: 'Brand 20', value: '#D2F9E8', className: 'bg-brand-20', lightText: false },
  { name: 'Brand 5', value: '#EDF4F1', className: 'bg-brand-5', lightText: false },
]

type GalleryRow = {
  id: string
  project: string
  owner: string
  status: string
  tone: StatusTone
}

const galleryRows: GalleryRow[] = [
  { id: '1', project: 'Office pulse', owner: 'Team Bumble', status: 'Live', tone: 'success' },
  { id: '2', project: 'Customer wall', owner: 'Team Honey', status: 'Building', tone: 'info' },
  { id: '3', project: 'Demo countdown', owner: 'Team Hive', status: 'Pending', tone: 'warning' },
]

const galleryColumns: TableColumn<GalleryRow>[] = [
  { key: 'project', header: 'Project', className: 'font-medium text-brand-100' },
  { key: 'owner', header: 'Owner', className: 'text-gray-80' },
  {
    key: 'status',
    header: 'Status',
    cell: (row) => <StatusIndicator label={row.status} tone={row.tone} />,
  },
]

function ComponentGallery() {
  const [activeTab, setActiveTab] = useState('overview')
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const gallerySidebarFooterItems: SidebarItem[] = [
    {
      id: 'help',
      kind: 'action',
      label: 'Help',
      icon: <CircleHelp className="size-5" />,
      onSelect: () => setActiveSidebarItem('help'),
    },
    {
      id: 'settings',
      kind: 'link',
      label: 'Settings',
      icon: <Settings className="size-5" />,
      href: '#form-fields',
    },
  ]

  return (
    <main className="min-h-screen bg-gray-20 text-brand-100">
      <div className="mx-auto max-w-[1480px] px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <Header
          eyebrow="SUMM AI Core UI"
          title="Component gallery"
          description="A hands-on overview of the branded building blocks ready for your hackathon project."
          actions={
            <Button
              leadingIcon={<Sparkles className="size-4" />}
              onClick={() => setDialogOpen(true)}
            >
              Try the dialog
            </Button>
          }
        />

        <section
          className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2"
          aria-label="Component samples"
        >
          <Card
            id="brand-colors"
            eyebrow="Foundations"
            title="Brand colors"
            description="Use the named theme tokens instead of one-off color values."
            className="lg:col-span-2"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
              {colorSwatches.map((color) => (
                <div
                  key={color.name}
                  className={`${color.className} flex min-h-28 flex-col justify-end rounded-xl p-3 ${color.lightText ? 'text-white' : 'text-brand-100'}`}
                >
                  <p className="text-sm font-semibold">{color.name}</p>
                  <p
                    className={`mt-0.5 text-xs ${color.lightText ? 'text-white/70' : 'text-brand-100'}`}
                  >
                    {color.value}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card
            eyebrow="Actions"
            title="Buttons"
            description="Five variants, three sizes, icons, loading, and disabled states."
          >
            <div className="flex flex-wrap items-center gap-3">
              <Button leadingIcon={<Plus className="size-4" />}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gray-30 pt-5">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg" trailingIcon={<ArrowRight className="size-4" />}>
                Large
              </Button>
              <Button loading>Saving…</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Card>

          <Card
            eyebrow="Identity"
            title="Logo"
            description="Full and compact lockups for light and dark surfaces."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid min-h-28 place-items-center rounded-xl border border-gray-30 bg-white p-5">
                <Logo />
              </div>
              <div className="grid min-h-28 place-items-center rounded-xl bg-brand-100 p-5">
                <Logo inverse />
              </div>
              <div className="grid min-h-24 place-items-center rounded-xl bg-brand-5 p-5 sm:col-span-2">
                <Logo compact />
              </div>
            </div>
          </Card>

          <Card
            id="form-fields"
            eyebrow="Inputs"
            title="Form fields"
            description="Accessible labels, hints, errors, icons, and dropdowns."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Search"
                placeholder="Search projects…"
                hint="Try typing a team name."
                leadingIcon={<Search className="size-5" />}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <Dropdown
                label="Category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                options={[
                  { label: 'All categories', value: 'all' },
                  { label: 'Notion', value: 'notion' },
                  { label: 'PostHog', value: 'posthog' },
                  { label: 'HubSpot', value: 'hubspot' },
                ]}
              />
              <Input
                label="Project name"
                defaultValue="Office wow wall"
                className="sm:col-span-2"
              />
              <Input
                label="Example error"
                defaultValue=""
                error="Give your project a memorable name."
                className="sm:col-span-2"
              />
            </div>
          </Card>

          <Card
            eyebrow="Selection"
            title="Tabs and statuses"
            description="Switch between views and communicate state at a glance."
          >
            <Tabs items={galleryTabs} value={activeTab} onValueChange={setActiveTab} />
            <div className="mt-6 flex flex-wrap gap-2">
              <StatusIndicator label="Accepted" tone="success" />
              <StatusIndicator label="Pending" tone="warning" />
              <StatusIndicator label="Blocked" tone="danger" />
              <StatusIndicator label="In review" tone="info" />
              <StatusIndicator label="Draft" tone="neutral" />
            </div>
          </Card>

          <Card
            eyebrow="Containers"
            title="Cards"
            description="Default and dark surfaces with titles, actions, and supporting content."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Card
                eyebrow="Default"
                title="Project card"
                titleAs="h3"
                description="A quiet surface for most content."
                action={<StatusIndicator label="Ready" tone="success" />}
                className="shadow-none"
              >
                <Button size="sm" variant="outline">
                  Open project
                </Button>
              </Card>
              <Card
                variant="dark"
                eyebrow="Featured"
                title="Office highlight"
                titleAs="h3"
                description="Use sparingly for high-priority moments."
                className="shadow-none"
              >
                <Button size="sm" variant="secondary">
                  See details
                </Button>
              </Card>
            </div>
          </Card>

          <Card
            eyebrow="Navigation"
            title="Sidebar"
            description="A contained preview—the gallery page itself stays sidebar-free."
          >
            <div className="overflow-hidden rounded-2xl border border-gray-30 bg-brand-5">
              <div className="flex h-[440px]">
                <Sidebar
                  items={gallerySidebarItems}
                  activeItem={activeSidebarItem}
                  onItemChange={setActiveSidebarItem}
                  footerItems={gallerySidebarFooterItems}
                  user={{ initials: 'H', label: 'Hackathon team' }}
                  className="!static !h-[440px]"
                />
                <div className="flex flex-1 items-center justify-center p-6 text-center">
                  <div>
                    <p className="text-sm font-semibold capitalize">{activeSidebarItem}</p>
                    <p className="mt-1 text-xs text-gray-80">Selected navigation item</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card
            eyebrow="Overlay"
            title="Dialog"
            description="A focused confirmation flow with keyboard and backdrop handling."
          >
            <div className="flex min-h-[360px] items-center justify-center rounded-2xl bg-brand-5 p-6 text-center">
              <div>
                <span className="mx-auto grid size-12 place-items-center rounded-xl bg-brand-20 text-brand-60">
                  <Bell className="size-6" />
                </span>
                <p className="mt-4 font-semibold">Ready for a closer look?</p>
                <p className="mt-1 max-w-xs text-sm text-gray-80">
                  Open the real dialog component and try dismissing it.
                </p>
                <Button className="mt-5" onClick={() => setDialogOpen(true)}>
                  Open dialog
                </Button>
              </div>
            </div>
          </Card>

          <Card
            id="table-pagination"
            eyebrow="Data display"
            title="Table and pagination"
            description="Responsive rows, custom cells, empty states, and page controls."
            className="lg:col-span-2"
          >
            <Table
              columns={galleryColumns}
              rows={galleryRows}
              caption="Hackathon project samples"
            />
            <div className="mt-5">
              <Pagination page={page} pageCount={3} onPageChange={setPage} />
            </div>
          </Card>
        </section>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Create something awesumm"
        description="This is the reusable dialog component, ready for your own forms and actions."
        confirmLabel="Let’s hack"
        onConfirm={() => undefined}
      >
        <Input label="Project idea" placeholder="What will your team put on the big screen?" />
      </Dialog>
    </main>
  )
}
