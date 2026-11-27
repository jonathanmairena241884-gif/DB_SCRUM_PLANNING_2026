
import { useState } from 'react'

type Section = 'Dashboard' | 'Usuarios' | 'Tareas' | 'Iniciativas'

function Home() {
  const [activeSection, setActiveSection] = useState<Section>('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems: { name: Section; icon: string }[] = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Usuarios', icon: '♙' },
    { name: 'Tareas', icon: '☷' },
    { name: 'Iniciativas', icon: '◇' },
  ]

  function renderContent() {
    switch (activeSection) {
      case 'Dashboard':
        return (
          <>
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-slate-800">
                Bienvenido a Scrum Planning
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Gestioná tus proyectos y mantené el control de tus actividades.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard
                title="Usuarios registrados"
                value="12"
                description="Usuarios del sistema"
                icon="♙"
                color="blue"
              />
              <StatCard
                title="Tareas registradas"
                value="24"
                description="Actividades del proyecto"
                icon="☷"
                color="green"
              />
              <StatCard
                title="Iniciativas"
                value="5"
                description="Proyectos en planificación"
                icon="◇"
                color="purple"
              />
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-800">
                Resumen del sistema
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Scrum Planning es una plataforma diseñada para organizar
                usuarios, administrar tareas y gestionar iniciativas de
                proyectos bajo una metodología de trabajo organizada.
              </p>
            </div>
          </>
        )

      case 'Usuarios':
        return (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-800">Usuarios</h2>
            <p className="mt-2 text-sm text-slate-500">
              En esta sección se podrá consultar y administrar los usuarios
              registrados en Scrum Planning.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Nombre</th>
                    <th className="px-4 py-3">Correo</th>
                    <th className="px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-4 font-medium">Juan Pérez</td>
                    <td className="px-4 py-4">juan@correo.com</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Activo
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium">María López</td>
                    <td className="px-4 py-4">maria@correo.com</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Activo
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'Tareas':
        return (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-800">Tareas</h2>
            <p className="mt-2 text-sm text-slate-500">
              En esta sección se podrán visualizar y organizar las tareas de
              los proyectos.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-sm text-blue-700">Pendientes</p>
                <p className="mt-2 text-3xl font-bold text-blue-800">8</p>
              </div>
              <div className="rounded-xl bg-green-50 p-5">
                <p className="text-sm text-green-700">Completadas</p>
                <p className="mt-2 text-3xl font-bold text-green-800">16</p>
              </div>
            </div>
          </div>
        )

      case 'Iniciativas':
        return (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-800">Iniciativas</h2>
            <p className="mt-2 text-sm text-slate-500">
              En esta sección se podrán consultar las iniciativas y proyectos
              registrados en la plataforma.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-5">
                <span className="text-xs font-semibold text-purple-600">
                  INICIATIVA 01
                </span>
                <h3 className="mt-2 font-semibold text-slate-800">
                  Desarrollo de plataforma
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Diseño y desarrollo del sistema Scrum Planning.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <span className="text-xs font-semibold text-purple-600">
                  INICIATIVA 02
                </span>
                <h3 className="mt-2 font-semibold text-slate-800">
                  Gestión de proyectos
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Organización y seguimiento de actividades.
                </p>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Fondo oscuro para el menú móvil */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Marca */}
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
            S
          </div>
          <div>
            <h1 className="font-bold text-slate-900">
              Scrum <span className="text-blue-600">Planning</span>
            </h1>
            <p className="text-xs text-slate-400">Gestión de proyectos</p>
          </div>
        </div>

        {/* Navegación */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menú principal
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveSection(item.name)
                  setSidebarOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                  activeSection === item.name
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.name}
                {activeSection === item.name && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Pie del sidebar */}
        <div className="border-t border-slate-100 p-5">
          <p className="text-xs text-slate-400">Scrum Planning</p>
          <p className="mt-1 text-xs text-slate-500">Versión 1.0.0</p>
        </div>
      </aside>

      {/* Contenido a la derecha del sidebar */}
      <div className="min-h-screen lg:pl-64">

        {/* Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Abrir menú"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {activeSection}
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                Inicio / {activeSection}
              </p>
            </div>
          </div>

          {/* Perfil */}
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Administrador
              </p>
              <p className="text-xs text-slate-400">Usuario del sistema</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              A
            </div>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="p-4 sm:p-8">
          <div className="mx-auto max-w-7xl">
            {renderContent()}
          </div>
        </main>

      </div>
    </div>
  )
}

type StatCardProps = {
  title: string
  value: string
  description: string
  icon: string
  color: 'blue' | 'green' | 'purple'
}

function StatCard({
  title,
  value,
  description,
  icon,
  color,
}: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl ${colorClasses[color]}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-800">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  )
}

export default Home
