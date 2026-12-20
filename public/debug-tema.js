;(() => {
  const header = document.querySelector('header')
  const sky = document.querySelector('.atelier-night')
  if (!header || !sky) return

  const panel = document.createElement('aside')
  panel.id = 'debug-tema'
  panel.style.cssText = `
    position:fixed;z-index:100;bottom:max(12px,env(safe-area-inset-bottom));left:50%;
    transform:translateX(-50%);width:min(390px,95vw);max-height:55dvh;overflow:auto;
    padding:16px;background:#15243a;color:white;font:14px/1.45 system-ui;text-align:left`
  panel.innerHTML = `
    <strong>Diagnóstico del tema</strong>
    <button style="float:right;color:#b6dbff">Cerrar</button>
    <pre style="white-space:pre-wrap;user-select:text;margin:10px 0;font:13px/1.5 monospace"></pre>
    <button style="background:#b6dbff;color:#101e32;padding:10px 15px">Copiar resultado</button>`
  document.body.append(panel)
  const report = panel.querySelector('pre')
  const [close, copy] = panel.querySelectorAll('button')
  const selector = 'button[aria-label="Toggle Dark Mode"]'
  const theme = () => (document.documentElement.classList.contains('dark') ? 'oscuro' : 'claro')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const layers = [document.body, header.querySelector('.header-backdrop'), sky]
  const names = ['Fondo', 'Cabecera', 'Paisaje']
  const status = () => [
    `Movimiento reducido · ${reduced.matches ? 'sí' : 'no'}`,
    `Tema del equipo · ${matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'}`,
    `Paisaje · ${getComputedStyle(sky).maskImage?.includes('gradient') ? 'máscara' : 'fundido'}`,
    `Imágenes cargadas · ${[...sky.parentElement.querySelectorAll('img')].filter((img) => img.naturalWidth).length}/2`,
  ]

  let frame
  let clicked = false
  const events = new AbortController()
  const options = { capture: true, signal: events.signal }
  function measure(hit) {
    cancelAnimationFrame(frame)
    const before = theme()
    const start = performance.now()
    const samples = layers.map(() => new Set())
    const durations = layers.map(() => '')
    copy.textContent = 'Copiar resultado'
    copy.disabled = true
    report.textContent = 'Midiendo…'
    function sample() {
      layers.forEach((node, i) => {
        const style = getComputedStyle(node)
        samples[i].add(node === sky ? style.maskPosition + style.opacity : style.backgroundColor)
        const animation = node
          .getAnimations()
          .find((a) => /background-color|mask-position|opacity/.test(a.transitionProperty))
        if (animation) durations[i] = animation.effect.getTiming().duration + ' ms CSS'
      })
      if (performance.now() - start < 1400) {
        frame = requestAnimationFrame(sample)
        return
      }
      report.textContent = [
        `Toque · ${hit ? 'en el botón' : 'fuera del botón'}`,
        `Clic · ${clicked ? 'sí' : 'no'} · ${before} → ${theme()}`,
        ...status(),
        ...names.map(
          (name, i) => `${name} · ${durations[i] || 'sin transición'} · ${samples[i].size} valores`
        ),
      ].join('\n')
      copy.disabled = false
    }
    sample()
  }
  header.addEventListener(
    'pointerdown',
    (e) => {
      clicked = false
      measure(!!e.target.closest(selector))
    },
    options
  )
  header.addEventListener(
    'click',
    (e) => {
      if (e.target.closest(selector)) {
        clicked = true
        if (e.detail === 0) measure(true)
      }
    },
    options
  )
  function ready() {
    if (!frame)
      report.textContent = [
        'Toca el sol o la luna y espera 2 segundos.',
        `Tema actual · ${theme()}`,
        ...status(),
        document.querySelector(selector) ? 'Botón disponible' : 'Botón aún no disponible',
      ].join('\n')
  }
  ready()
  if (document.readyState !== 'complete') window.addEventListener('load', ready, options)
  setTimeout(ready, 2000)
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(report.textContent)
      copy.textContent = 'Copiado'
    } catch {
      copy.textContent = 'Selecciona el texto o toma una captura'
    }
  }
  close.onclick = () => {
    events.abort()
    cancelAnimationFrame(frame)
    panel.remove()
  }
})()
