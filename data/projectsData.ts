import siteMetadata from './siteMetadata'

const projectsData = [
  {
    id: 'billing',
    title: 'Traccar Billing',
    stack: 'Go · SQLite · PostgreSQL',
    href: siteMetadata.github + '/traccar-billing',
    es: 'Le añadí la cobranza a Traccar. Cuando registro un pago, el cliente recupera el acceso al rastreo GPS.',
    en: 'Automates billing for GPS fleets. It suspends Traccar access on overdue accounts and restores it when a payment is recorded.',
  },
  {
    id: 'menus',
    title: 'Menús BysMax',
    stack: 'Astro · Go · PostGIS',
    href: 'https://menus.bysmax.com',
    es: 'El restaurante cambia los precios sin volver a imprimir el QR. El pedido le llega por WhatsApp.',
    en: 'Restaurants update their menus without reprinting QR codes. Customers can check prices and place orders through WhatsApp.',
  },
  {
    id: 'monitor',
    title: 'Go Monitor',
    stack: 'Go · JavaScript',
    href: siteMetadata.github + '/go-status-server',
    es: 'Desde el navegador veo cuándo se dispara el uso de CPU, cuánta memoria queda y cómo va el tráfico de red.',
    en: 'Charts live CPU, memory and network usage so you can spot spikes in server load from a browser.',
  },
] as const

export default projectsData
