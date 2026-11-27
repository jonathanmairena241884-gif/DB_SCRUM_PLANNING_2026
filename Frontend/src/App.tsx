
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { loginSchema, type LoginFormData } from './schemas/loginSchema'

function App() {
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  function onSubmit(data: LoginFormData) {
    console.log('Datos ingresados:', data)

    toast.info('Formulario validado', {
      description:
        'Tus datos son válidos. La autenticación aún no está conectada al servidor.',
    })
  }

  return (
    <main className="min-h-screen bg-[#F4F7FC] flex items-center justify-center p-5">

      {/* Fondo decorativo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
      </div>

      {/* Contenedor principal */}
      <div className="relative w-full max-w-md">

        {/* Logo y marca */}
        <div className="mb-8 text-center">

          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/20 flex items-center justify-center">

              {/* Logo Scrum Planning */}
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="4"
                  y="5"
                  width="12"
                  height="12"
                  rx="3"
                  fill="white"
                />
                <rect
                  x="20"
                  y="5"
                  width="12"
                  height="12"
                  rx="3"
                  fill="white"
                  fillOpacity="0.65"
                />
                <rect
                  x="4"
                  y="21"
                  width="12"
                  height="12"
                  rx="3"
                  fill="white"
                  fillOpacity="0.65"
                />
                <rect
                  x="20"
                  y="21"
                  width="12"
                  height="12"
                  rx="3"
                  fill="white"
                />
              </svg>

            </div>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Scrum <span className="text-blue-600">Planning</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Organiza, planifica y alcanza tus objetivos.
          </p>
        </div>

        {/* Tarjeta de inicio de sesión */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5 sm:p-10">

          <div className="mb-7">
            <h2 className="text-2xl font-semibold text-slate-800">
              Bienvenido
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Ingresá tus credenciales para continuar.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Usuario */}
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Correo o usuario
              </label>

              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="Ingresá tu correo o usuario"
                {...register('username')}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/10 ${
                  errors.username
                    ? 'border-red-400 focus:border-red-500'
                    : 'border-slate-200 focus:border-blue-500'
                }`}
              />

              {errors.username && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Contraseña */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Contraseña
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Ingresá tu contraseña"
                  {...register('password')}
                  className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/10 ${
                    errors.password
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-200 focus:border-blue-500'
                  }`}
                />

                {/* Mostrar u ocultar contraseña */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-blue-600"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 4 10 7-0.5 1.5-1.5 3-3 4.1" />
                      <path d="M6.2 6.2C3.9 7.5 2.5 9.5 2 12c1 3 5 7 10 7 1.5 0 2.8-.3 4-.9" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Botón de inicio de sesión */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Validando...' : 'Iniciar sesión'}
            </button>

          </form>

          {/* Separador */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-xs text-slate-400">SCRUM PLANNING</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          <p className="text-center text-xs leading-relaxed text-slate-400">
            Plataforma de gestión y planificación de proyectos.
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          © 2026 Scrum Planning · Proyecto académico
        </p>

      </div>
    </main>
  )
}

export default App
