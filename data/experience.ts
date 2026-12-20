export interface Experience {
  title: string
  description?: string[] | null
  job: string
  link?: string
  date: string
  skills: string[]
}

export interface ExperienceProps {
  [locale: string]: Experience[]
}

export const experience: ExperienceProps = {
  es: [
    {
      title: 'Proicsa',
      job: 'Especialista en IA y automatización',
      date: 'Dic 2026 - Presente',
      description: [
        'Diseño y desarrollo herramientas que conectan agentes de IA con los sistemas internos de la empresa para consultar información, realizar acciones y automatizar trabajo manual.',
      ],
      skills: ['IA', 'Automatización'],
    },
    {
      title: 'Anaconda GPS Tracking',
      job: 'Ingeniero de software',
      link: 'https://anacondatracking.com/',
      date: 'Ago 2026 - Presente',
      description: [
        'Desarrollo y mantengo software de rastreo GPS y gestión de flotillas con Go y Traccar, incluidas integraciones de API de mapas para logística y telemática.',
        'Creo agentes de IA y automatizaciones en Python para atención al cliente y procesos operativos.',
        'Pruebo respuestas de agentes, interacciones con herramientas e integraciones de API para detectar fallos y mejorar la confiabilidad.',
      ],
      skills: ['Go', 'Traccar', 'Python', 'IA'],
    },
    {
      title: 'BysMax',
      job: 'Fundador y desarrollador de software · Independiente · México, remoto',
      link: 'https://www.bysmax.com/',
      date: 'Ene 2022 - Presente',
      description: [
        'Fundé BysMax, mi iniciativa de desarrollo de software. Desarrollo y mantengo aplicaciones web y plataformas SaaS con Next.js, TypeScript, Go y PostgreSQL.',
        'Reduje los tiempos de carga de 6 segundos a menos de 1 segundo.',
        'Implemento backends modulares, validación de datos, facturación recurrente y despliegues con Docker en DigitalOcean.',
      ],
      skills: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'Docker', 'DigitalOcean'],
    },
    {
      title: 'Sistemas Gonzher',
      job: 'Ingeniero de software · Tiempo completo · Monterrey, híbrido',
      link: 'https://www.gonzher.com/',
      date: 'Oct 2023 - Oct 2026',
      description: [
        'Desarrollé el sistema principal de facturación para transportistas con Laravel y React, y una plataforma GPS con Spring Boot y React que integra más de cinco protocolos de rastreo.',
        'Procesé en Linux la telemetría de más de 150 activos. Desarrollé backends con Go y Python, colas asíncronas, webhooks firmados con HMAC e idempotencia.',
        'Administré infraestructura en AWS y DigitalOcean y automaticé despliegues.',
      ],
      skills: ['Laravel', 'React', 'Spring Boot', 'Go', 'Python', 'AWS', 'DigitalOcean'],
    },
    {
      title: 'ConnectIT',
      job: 'Desarrollador de software · Tiempo completo · Monterrey, remoto',
      link: 'https://www.connectit.com.mx/',
      date: 'May 2023 - Oct 2023',
      description: [
        'Mantuve sistemas de almacén y desarrollé módulos de ventas y transporte con FastAPI, Vue y Vuetify.',
        'Integré la API de Google Maps para el seguimiento de entregas.',
      ],
      skills: ['FastAPI', 'Vue', 'Vuetify', 'Google Maps API'],
    },
  ],
  en: [
    {
      title: 'Proicsa',
      job: 'AI & Automation Specialist',
      date: 'Dec 2026 - Present',
      description: [
        'I design and build tools that connect AI agents to internal business systems, so they can retrieve information, take action, and automate work teams would otherwise do manually.',
      ],
      skills: ['AI', 'Automation'],
    },
    {
      title: 'Anaconda GPS Tracking',
      job: 'Software Engineer',
      link: 'https://anacondatracking.com/',
      date: 'Aug 2026 - Present',
      description: [
        'I develop and maintain GPS tracking and fleet management software with Go and Traccar, including mapping API integrations for logistics and telematics.',
        'I build AI agents and Python automations for customer support and operational workflows.',
        'I test agent responses, tool interactions, and API integrations to identify failures and improve reliability.',
      ],
      skills: ['Go', 'Traccar', 'Python', 'AI'],
    },
    {
      title: 'BysMax',
      job: 'Founder & Software Developer · Self-employed · Mexico, remote',
      link: 'https://www.bysmax.com/',
      date: 'Jan 2022 - Present',
      description: [
        'I founded BysMax, my software development initiative. I build and maintain web applications and SaaS platforms using Next.js, TypeScript, Go, and PostgreSQL.',
        'I reduced page load times from 6 seconds to under 1 second.',
        'I implement modular backends, data validation, recurring billing, and Docker deployments on DigitalOcean.',
      ],
      skills: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'Docker', 'DigitalOcean'],
    },
    {
      title: 'Sistemas Gonzher',
      job: 'Software Engineer · Full-time · Monterrey, hybrid',
      link: 'https://www.gonzher.com/',
      date: 'Oct 2023 - Oct 2026',
      description: [
        'I developed the core billing system for carriers with Laravel and React, and a GPS platform with Spring Boot and React integrating more than five tracking protocols.',
        'I operated telemetry ingestion for 150+ assets on Linux and built backends with Go and Python, asynchronous queues, HMAC-signed webhooks, and idempotency.',
        'I managed AWS and DigitalOcean infrastructure and automated deployments.',
      ],
      skills: ['Laravel', 'React', 'Spring Boot', 'Go', 'Python', 'AWS', 'DigitalOcean'],
    },
    {
      title: 'ConnectIT',
      job: 'Software Developer · Full-time · Monterrey, remote',
      link: 'https://www.connectit.com.mx/',
      date: 'May 2023 - Oct 2023',
      description: [
        'I maintained warehouse systems and developed sales and transport modules with FastAPI, Vue, and Vuetify.',
        'I integrated Google Maps API for delivery tracking.',
      ],
      skills: ['FastAPI', 'Vue', 'Vuetify', 'Google Maps API'],
    },
  ],
}
