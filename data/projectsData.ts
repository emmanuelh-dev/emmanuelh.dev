import siteMetadata from './siteMetadata'

const projectsData = [
  {
    id: 'billing',
    title: 'Traccar Billing',
    stack: 'Go · SQLite · PostgreSQL',
    href: siteMetadata.github + '/traccar-billing',
    es: 'Suspende el acceso al rastreo GPS si vence una cuenta y lo reactiva al registrar el pago.',
    en: 'Automates billing for GPS fleets. It suspends Traccar access on overdue accounts and restores it when a payment is recorded.',
  },
  {
    id: 'menus',
    title: 'Menús BysMax',
    stack: 'Astro · Go · PostGIS',
    href: 'https://menus.bysmax.com',
    es: 'Los restaurantes actualizan su menú sin cambiar el QR y reciben pedidos por WhatsApp.',
    en: 'Restaurants update their menus without reprinting QR codes. Customers can check prices and place orders through WhatsApp.',
  },
  {
    id: 'monitor',
    title: 'Go Monitor',
    stack: 'Go · JavaScript',
    href: siteMetadata.github + '/go-status-server',
    es: 'Permite detectar picos de CPU, memoria y tráfico de red en un servidor desde el navegador.',
    en: 'Charts live CPU, memory and network usage so you can spot spikes in server load from a browser.',
  },
] as const

export default projectsData
