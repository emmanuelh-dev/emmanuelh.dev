import Image from 'next/image'
import atelier from '../public/static/images/atelier.png'
import atelierNight from '../public/static/images/atelier-night.png'

export default function Atelier() {
  return (
    <div className="atelier mx-[calc(50%_-_50cqw)] overflow-hidden" aria-hidden="true">
      <div className="relative left-[94%] grid w-[max(100%,min(165vw,660px))] -translate-x-[94%]">
        {[atelier, atelierNight].map((image, index) => (
          <div
            key={image.src}
            className={`atelier-layer col-start-1 row-start-1 ${index ? 'atelier-night bg-[#0a3687] text-[#4388dc]' : 'bg-[#df706b] text-[#ffb56b]'}`}
          >
            <svg
              viewBox="0 -28 480 48"
              preserveAspectRatio="none"
              shapeRendering="crispEdges"
              className={`h-[var(--sky-height)] w-full bg-gradient-to-b fill-current ${index ? 'from-[#101f41]' : 'from-[#ffeaba] from-[8%]'}`}
            >
              {index === 1 && (
                <g className="atelier-stars" fill="#a7e0ff">
                  <path d="M25 -6h1v1h-1zM122 -5h1v1h-1zM239 6h1v1h-1zM418 -3h1v1h-1z" />
                  <path d="M58 10h1v1h-1zM305 -1h1v1h-1zM255 -4h1v1h-1zM446 -6h1v1h-1z" />
                  <path d="M98 1h1v1h-1zM388 -5h1v1h-1zM284 2h1v1h-1zM450 16h1v1h-1z" />
                  <path d="M149 6h1v1h-1zM66 -3h1v1h-1zM331 -5h1v1h-1z" />
                  <path d="M168 -8h1v1h-1zM221 -6h1v1h-1zM463 4h1v1h-1zM356 8h1v1h-1z" />
                  <path d="M207 13h1v1h-1zM365 -2h1v1h-1zM187 3h1v1h-1zM403 13h1v1h-1z" />
                </g>
              )}
              <defs>
                <path
                  id={`atelier-clouds-${index}`}
                  d="M3 1h6V0h12v-1h10v1h3v1h10v1H3zM48 1h5v1h-5zM72 9h20V8h10V6h9V5h12v1h5v2h8v1h6v1H72zM103 11h21v1h-21zM149 9h9v1h-9zM201 1h9V0h7v-1h10v1h9v1h11v1h-46zM214 3h8v1h-8zM279 13h7v-1h12v1h8v1h-27zM344 4h12V3h13V1h6V0h10v1h7v2h6v1h20v1h-74zM354 6h24v1h-24zM423 4h4v1h-4zM441 12h9v-1h5v-1h9v1h5v1h8v1h-36z"
                />
              </defs>
              <g className="atelier-clouds" fill={index ? '#265db6' : '#ffc883'}>
                <use href={`#atelier-clouds-${index}`} x="-480" />
                <use href={`#atelier-clouds-${index}`} />
              </g>

              <path d="M318 20v-3h1v-1h3v1h1v3z" fill="#18172d" />
              <path d="M323 17h1v3h-1z" fill={index ? '#315490' : '#9e4e4b'} />
            </svg>
            <Image
              priority
              unoptimized
              src={image}
              alt=""
              className="h-auto w-full [image-rendering:pixelated]"
            />
            <svg
              viewBox="0 0 480 96"
              shapeRendering="crispEdges"
              className="absolute top-[var(--sky-height)] w-full overflow-visible"
            >
              {index === 0 && (
                <defs>
                  {/* The skyline follows the 480px artwork, including the gaps between the wires. */}
                  <clipPath id="atelier-sky">
                    <path d="M6 -6h312v6v16h-1v1h1v4h-1v1h1v8h-16v-1h2v-1h3v-1h2v-1h2v-1h2v-1h2v-1h2v-1h-2v1h-2v1h-2v1h-2v1h-2v1h-3v1h-2v1h-2v1h-10v-1h3v-1h2v-1h2v-1h3v-1h2v-1h2v-1h3v-1h2v-1h2v-1h2v-1h2v-1h2v-1h-2v1h-2v1h-2v1h-2v1h-2v1h-3v1h-2v1h-2v1h-3v1h-2v1h-2v1h-3v1h-2v-7h-1v8h-20v2h-51v-2h-65v-1h-1v-2h-1v-2h-1v-2h-1v-2h-1v-1h-2v-1h-1v1h-1v-1h-1v1h-1v2h-1v2h-1v1h-1v1h-1v2h-1v1h-1v1h-19v-1h-1v-1h-1v-1h-1v-1h-1v-1h-2v1h-1v-1h-1v1h-1v1h-1v-1h-2v-1h-2v-1h-1v1h-1v-1h-1v-1h-3v-1h-1v1h-1v1h-2v1h-1v2h-1v1h-2v1h-1v1h-20v-1h-3v1h-8v-1h-2v1h-1v-1h1v-1h-1v-3h-1v3h-1v1h1v1h-22v-13h2v1h1v1h2v1h2v1h1v1h2v1h2v1h2v1h2v1h2v1h2v1h1v-1h-1v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-1v-1h-2v-1h-2v-1h-1v-1h4v-1h1v1h1v1h2v1h2v1h2v1h2v1h2v1h2v1h1v1h3v1h2v1h2v1h2v1h2v1h2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-3v-1h-1v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-2v-1h-1v-1h-2v-2h-1v1h-1v1h-1v-1h1v-1h-1v-1h-2v-1h6v-2h-1v-2h-1v2h-2v-2h-1v2h-1v-3h-3v3h-1v-2h-1v2h-2v-2h-1v2h-2v2h5v1h2v3h-1v-2h-1v2h-2v-2h2v-1h-2v1h-3v1h2v1h-2v2h3v1h2v-1h2v14h-20v-8h2v-1h5v-1h3v-1h3v-1h3v-1h-3v1h-3v1h-3v1h-5v1h-2v-4h2v-1h5v-1h3v-1h3v-1h-3v1h-3v1h-5v1h-2zM324 -6h150v6v9h-2v1h2v4h-2v1h2v13h-1v1h-1v-1h-2v1h-1v-1h-2v1h-1v-1h-2v-1h-1v-1h-3v-1h-1v1h-1v-1h-2v-1h-1v-2h1v-1h5v-1h2v-1h3v-1h2v-1h2v-1h2v-1h-2v1h-2v1h-2v1h-3v1h-3v-2h-1v2h-2v-2h-1v2h-1v-2h1v-1h4v-1h3v-1h3v-1h2v-1h2v-1h2v-1h-2v1h-2v1h-2v1h-3v1h-2v-1h-1v-2h-1v2h-2v-2h-1v2h-1v-3h-3v3h-1v-2h-1v2h-2v-2h-1v2h-2v2h7v4h-1v-2h-1v2h-2v-2h-1v2h-2v2h7v2h-1v2h-1v-1h-1v2h-2v1h-3v2h-2v1h-8v-2h-2v-12h-4v2h-2v2h-4v2h-20v-2h-3v-4h-3v-3h-69v-1h2v-1h1v-1h-1v1h-2v1h-2v1h1v3h-2v-2h1v-1h-1zM29 12h1v2h-1zM455 15h1v1h-1zM198 38h63v1h3v-1h10v2h-3v1h3v3h-3v1h-1v-1h-1v2h-2v-1h-1v2h-1v-1h-1v1h-1v1h-1v-1h-1v1h-1v1h-5v1h-2v1h-2v1h-21v-1h5v-1h6v-1h4v-1h4v-1h4v-1h4v-1h4v-1h3v-1h4v-1h3v-1h-3v1h-4v1h-3v1h-4v1h-4v1h-4v1h-4v1h-4v1h-6v1h-9v-1h-1v-1h-1v-1h6v-1h5v-1h6v-1h4v-1h4v-1h4v-1h4v-1h4v-1h-4v1h-4v1h-4v1h-4v1h-4v1h-6v1h-5v1h-7v1h-1v-1h-1v-1h-1v1h-1v-1h-1v-1h-2v-1h-1v-1h-1v-1h-1v1h-1v1h-1v-1h-2v2h-1v-1h-2v1h-2v1h-1v-6h-1v7h-4z" />
                  </clipPath>
                  <g id="atelier-low-clouds">
                    <path
                      fill="currentColor"
                      d="M5 8h2V7h4V6h12V4h18v1h15V4h18v2h8v2h4v1H5zM23 3h7V1h7v-3h7v-2h8v-1h8v2h4v3h3v2h3v1zM128 7h6V6h10V3h8v-4h4v-1h6v1h3v3h7v2h11v2h10v1zM295 8h6V7h7V6h16V5h9V4h2V3h5V2h7V1h5V0h11v2h6v2h9v1h5v2h8v1zM384 3h9V2h7V0h4v-2h5v-2h10v1h6v2h4v2h4v2zM466 6h6V5h5v1zM74 15h5v-1h11v-1h3v-1h15v-2h2V9h2V7h10v1h3v3h4v2h4v-2h7v1h4v2h16v1zM187 21h6v-1h7v-1h2v-2h4v1h2v-3h4v-1h10v2h3v2h6v2h4v1zM411 18h5v-1h8v-1h3v-1h7v-1h12v-2h8v-1h7v2h4v2h3v1h5v1h4v1zM15 24h9v-3h8v-1h14v-4h12v2h12v1h1v3h13v1h3v1zM248 27h6v-1h9v-2h7v-2h5v-2h4v-1h8v2h3v2h3v1h7v1h9v1h9v1z"
                    />
                    <path
                      fill="var(--cloud-edge)"
                      d="M23 3h41v1H23zM5 9h77v1H5zM128 7h55v1h-55zM295 8h92v1H295zM384 3h48v1h-48zM466 6h11v1h-11zM74 15h83v1H74zM187 21h46v1h-46zM411 18h65v1h-65zM15 24h64v1H15zM248 27h60v1h-60z"
                    />
                    <path
                      fill="var(--cloud-reflection)"
                      d="M36 5h15v1H36zM9 11h37v1H9zM141 9h22v1h-22zM308 10h45v1h-45zM397 5h18v1h-18zM87 17h36v1H87zM200 23h17v1h-17zM432 20h13v1h-13zM29 26h25v1H29zM261 29h24v1h-24z"
                    />
                    <path
                      fill="var(--cloud-mist)"
                      d="M18 40h14v1H18zM34 44h7v1h-7zM46 49h17v1h-17zM73 41h12v1H73zM85 46h20v1H85zM111 39h9v1h-9zM139 44h19v1h-19zM164 47h10v1h-10zM177 39h6v1h-6zM245 38h7v1h-7zM205 41h11v1h-11zM231 42h31v1h-31zM201 44h3v1h-3zM218 44h4v1h-4zM241 45h28v1h-28zM230 46h15v1h-15zM257 48h3v1h-3zM242 50h11v1h-11zM234 51h3v1h-3zM287 40h13v1h-13zM309 45h18v1h-18zM329 49h9v1h-9zM361 42h19v1h-19zM367 47h5v1h-5zM403 39h8v1h-8zM425 44h21v1h-21zM439 49h13v1h-13zM461 41h11v1h-11z"
                    />
                  </g>
                </defs>
              )}
              <g clipPath="url(#atelier-sky)">
                <path fill={index ? '#0a3687' : '#df706b'} d="M0 0h480v6H0z" />
                <path fill={index ? '#0e449f' : '#ec7763'} d="M0 6h480v6H0z" />
                <path fill={index ? '#1052ba' : '#f9815b'} d="M0 12h480v6H0z" />
                <path fill={index ? '#1966ce' : '#ff905a'} d="M0 18h480v6H0z" />
                <path fill={index ? '#287ddd' : '#ff9b5a'} d="M0 24h480v6H0z" />
                {index === 1 && (
                  <g className="atelier-stars" fill="#99cfff">
                    <path d="M167 0h1v1h-1zM117 6h1v1h-1zM51 10h1v1h-1zM18 12h1v1h-1zM233 15h1v1h-1z" />
                    <path d="M216 0h1v1h-1zM414 7h1v1h-1zM100 10h1v1h-1zM67 12h1v1h-1zM282 15h1v1h-1z" />
                    <path d="M265 0h1v1h-1zM382 3h1v1h-1zM133 8h1v1h-1zM149 10h1v1h-1zM200 17h1v1h-1z" />
                    <path d="M366 1h1v1h-1zM101 4h1v1h-1zM283 9h1v1h-1zM250 11h1v1h-1zM266 13h1v1h-1z" />
                    <path d="M464 1h1v1h-1zM199 4h1v1h-1zM332 9h1v1h-1zM299 11h1v1h-1zM399 18h1v1h-1z" />
                    <path d="M134 2h1v1h-1zM447 5h1v1h-1zM348 11h1v1h-1zM184 15h1v1h-1z" />
                  </g>
                )}
                <path
                  fill={index ? '#86c7ff' : '#ffce6b'}
                  d="M241 15h1v1h7v1h2v1h2v1h2v1h1v1h1v1h2v2h1v1h1v1h1v2h1v2h1v2h-45v-2h1v-2h1v-2h1v-1h1v-1h1v-2h2v-1h1v-1h1v-1h2v-1h2v-1h2v-1h7zM261 42h1v1h-1zM218 44h4v1h-4zM259 45h4v1h-4z"
                />
                <path
                  fill={index ? '#c6eaff' : '#ffef9d'}
                  d="M241 18h1v1h6v1h3v1h2v1h1v1h1v1h1v1h1v1h1v1h1v2h1v2h1v1h-39v-1h1v-2h1v-2h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h2v-1h3v-1h6z"
                />
                <path
                  fill={index ? '#edfbff' : '#fff7c1'}
                  d="M241 19h1v1h6v1h2v1h2v1h2v1h1v1h1v1h1v2h1v1h1v2h1v1h-37v-1h1v-2h1v-1h1v-2h1v-1h1v-1h1v-1h2v-1h2v-1h2v-1h6zM245 38h7v1h-7zM231 42h30v1h-30zM241 45h18v1h-18zM230 46h15v1h-15zM257 48h3v1h-3zM242 50h11v1h-11zM234 51h3v1h-3z"
                />
                <path
                  fill={index ? '#80c4fc' : '#ffc469'}
                  d="M205 41h11v1h-11zM201 44h3v1h-3zM263 45h6v1h-6z"
                />
                <g className="atelier-clouds atelier-clouds-low">
                  <use href="#atelier-low-clouds" x="-480" />
                  <use href="#atelier-low-clouds" />
                </g>
                <g className="atelier-birds" fill="#39314d">
                  {[-480, 0].map((offset) => (
                    <g key={offset} transform={`translate(${offset} 0)`}>
                      <path d="M160 13h1v1h-1zM173 20h1v1h-1zM184 24h1v1h-1zM224 12h1v1h-1zM276 17h1v1h-1z" />
                      <path
                        className="bird-wings"
                        d="M158 12h2v1h-2zM161 12h2v1h-2zM182 23h2v1h-2zM185 23h2v1h-2zM274 16h2v1h-2zM277 16h2v1h-2z"
                      />
                      <path
                        className="bird-wings"
                        d="M171 19h2v1h-2zM174 19h2v1h-2zM222 11h2v1h-2zM225 11h2v1h-2z"
                      />
                    </g>
                  ))}
                </g>
              </g>
              {index === 1 && (
                <g className="atelier-windows motion-reduce:hidden">
                  {/* Alternate warm lights and dark panes on the original two-pixel window grid. */}
                  <g>
                    <path
                      fill="#fff3ba"
                      d="M184 47h2v1h-2zM184 50h2v1h-2zM308 62h2v1h-2zM308 65h2v1h-2z"
                    />
                    <path fill="#102045" d="M71 52h2v1h-2zM71 55h2v1h-2z" />
                  </g>
                  <g>
                    <path fill="#ffcb77" d="M227 57h2v1h-2zM227 60h2v1h-2zM465 63h2v1h-2z" />
                    <path
                      fill="#102045"
                      d="M285 44h2v1h-2zM288 44h2v1h-2zM200 55h2v1h-2zM200 58h2v1h-2z"
                    />
                  </g>
                  <g>
                    <path
                      fill="#ffb059"
                      d="M168 64h2v1h-2zM168 67h2v1h-2zM254 63h2v1h-2zM285 53h2v1h-2zM288 53h2v1h-2z"
                    />
                    <path fill="#102045" d="M308 53h2v1h-2zM308 59h2v1h-2z" />
                  </g>
                  <g>
                    <path
                      fill="#fff3ba"
                      d="M71 58h2v1h-2zM285 47h2v1h-2zM285 50h2v1h-2zM187 53h2v1h-2z"
                    />
                    <path fill="#102045" d="M235 64h2v1h-2zM235 67h2v1h-2zM465 69h2v1h-2z" />
                  </g>
                  <g>
                    <path
                      fill="#ffcb77"
                      d="M200 61h2v1h-2zM200 64h2v1h-2zM308 56h2v1h-2zM308 68h2v1h-2z"
                    />
                    <path fill="#102045" d="M184 56h2v1h-2zM187 56h2v1h-2zM55 59h2v1h-2z" />
                  </g>
                  <g>
                    <path
                      fill="#ffb059"
                      d="M157 64h2v1h-2zM235 70h2v1h-2zM184 62h2v1h-2zM187 62h2v1h-2zM465 72h2v1h-2z"
                    />
                    <path fill="#102045" d="M288 50h2v1h-2zM291 50h2v1h-2zM288 47h2v1h-2z" />
                  </g>
                </g>
              )}
              <g className="motion-reduce:hidden">
                {/* Restore the windows behind the steam baked into the image. */}
                <path fill="#39314d" d="M287 53h9v15h-9z" />
                <path
                  fill={index ? '#344e80' : '#59405d'}
                  d="M287 53h8v1h-8zM287 56h8v1h-8zM287 59h8v1h-8zM287 62h8v1h-8zM287 65h8v1h-8z"
                />
                <path
                  fill="#ffb059"
                  d="M288 56h2v1h-2zM291 56h2v1h-2zM288 59h2v1h-2zM291 59h2v1h-2z"
                />
                <defs>
                  <path id={`steam-${index}`} d="M290 61h2v2h1v3h-1v1h-1v1h-2v-2h1v-1h1v-2h-1z" />
                </defs>
                <g className="coffee-steam" fill="#fff3ba">
                  <use href={`#steam-${index}`} />
                  <use href={`#steam-${index}`} />
                </g>
                <svg x="335" y="53" width="34" height="5" overflow="hidden">
                  <path fill="#203343" d="M0 0h34v5H0z" />
                  <path fill="#25394b" d="M0 1h34v1H0z" />
                  <path fill="#ff8d5b" d="M3 1h8v1H3z" />
                  <path fill="#fff3ba" d="M13 1h4v1h-4z" />
                  <path fill="#6b9dc2" d="M19 1h6v1h-6z" />
                  <g className="code-typing">
                    <path fill="#25394b" d="M3 1h23v1H3z" />
                    <path className="code-cursor" fill="#83ebca" d="M3 1h2v2H3z" />
                  </g>
                </svg>
              </g>
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}
