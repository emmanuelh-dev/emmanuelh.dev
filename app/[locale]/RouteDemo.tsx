'use client'

import { useRef } from 'react'
import { FiPlay } from 'react-icons/fi'
import type { LocaleTypes } from './i18n/settings'

const route = 'M0 0 l49 24.5 q7 3.5 14 0 l98 -49 q7 -3.5 14 0 l98 49 q7 3.5 14 0 l49 -24.5'
const buildings = [
  [300, 107, 34],
  [244, 135, 18],
  [356, 135, 46],
  [188, 163, 31],
  [244, 191, 11],
  [412, 163, 20],
  [132, 191, 14],
  [356, 191, 14],
  [76, 219, 10],
  [524, 219, 27],
  [300, 247, 24],
  [244, 275, 15],
  [412, 275, 14],
  [356, 303, 33],
  [300, 331, 12],
]

export default function RouteDemo({ locale }: { locale: LocaleTypes }) {
  const motion = useRef<SVGAnimationElement>(null)
  const es = locale === 'es'
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <svg viewBox="0 0 600 396" aria-hidden="true" className="w-full">
        <defs>
          <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".17" />
          </pattern>
          <pattern id="blocks" width="56" height="56" x="-14" y="-14" patternUnits="userSpaceOnUse">
            <rect x="5" y="5" width="46" height="46" rx="4" fill="#dde6f1" />
            <path d="M6 25h44M24 5v20m9 0v26" stroke="#f8fafc" strokeWidth="2" />
          </pattern>
          <path id="tile" d="M300 75 580 215 300 355 20 215Z" />
          <g id="tree">
            <ellipse rx="8" ry="4" fill="#98b4b7" />
            <path d="M0 0v-9" stroke="#286954" strokeWidth="2" />
            <path d="M0-25Q-15-2 0-5Q15-2 0-25" fill="#31a687" />
            <path d="M0-25Q15-2 0-5" fill="#21846c" />
          </g>
        </defs>
        <rect width="600" height="396" fill="url(#dots)" />
        <use href="#tile" y="28" fill="#2555db" opacity=".12" />
        <use href="#tile" y="19" fill="#4574f6" />
        <path d="M20 215v14l280 140V355Z" fill="#b8c8dc" />
        <path d="M580 215v14L300 369V355Z" fill="#90a6c7" />
        <use href="#tile" fill="#f8fafc" stroke="#c3d1e3" />
        <g transform="matrix(1 .5 -1 .5 300 75)">
          <rect width="280" height="280" fill="url(#blocks)" />
          <path
            d="M0 244Q82 248 105 227T176 235T280 230"
            stroke="#a1dbfa"
            strokeWidth="22"
            fill="none"
          />
          <path d="M42 228v36m112-52v44m56-30v36" stroke="#fff" strokeWidth="11" />
          <path d="M42 228v36m112-52v44m56-30v36" stroke="#becbdd" strokeWidth="7" />
          <rect x="103" y="103" width="46" height="46" rx="4" fill="#abe3d0" />
          <rect x="215" y="47" width="46" height="46" rx="4" fill="#abe3d0" />
        </g>
        {buildings.map(([x, y, h]) => (
          <g key={x + '-' + y} transform={`translate(${x},${y})`}>
            <path d="M-27 0 0 13.5 35 -4 8 -17Z" fill="#94a8c6" opacity=".3" />
            <path d={`M-26 -13v-${h}l26 13v${h}Z`} fill="#bacce4" />
            <path d={`M26 -13v-${h}l-26 13v${h}Z`} fill="#839cc4" />
            <path
              transform={`translate(0,-${h})`}
              d="M-26-13 0-26 26-13 0 0Z"
              fill="#fff"
              stroke="#b5c9e4"
            />
            {h > 20 && (
              <path
                d="M4-9l18-9m-18 1 18-9"
                stroke="#526f9e"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
            )}
          </g>
        ))}
        {[
          [286, 201],
          [304, 196],
          [315, 204],
          [299, 210],
          [458, 227],
          [475, 223],
          [469, 234],
          [185, 268],
          [200, 276],
          [387, 154],
          [168, 125],
        ].map(([x, y]) => (
          <use key={x + '-' + y} href="#tree" x={x} y={y} />
        ))}
        <path transform="translate(132 201)" d={route} fill="none" stroke="#fff" strokeWidth="13" />
        <path
          transform="translate(132 201)"
          d={route}
          fill="none"
          stroke="#184bea"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {[132, 468].map((x, i) => (
          <g key={x} transform={`translate(${x},201)`}>
            <path d="M0 0v-82" stroke="#1647df" strokeWidth="2" strokeDasharray="4 3" />
            <circle r="11" fill="#184bea" stroke="white" strokeWidth="4" />
            <rect
              x="-67"
              y="-116"
              width="134"
              height="40"
              rx="9"
              fill={i ? '#184bea' : '#0f1c36'}
            />
            <text fill="white" y="-89" textAnchor="middle" fontSize="20" fontWeight="600">
              {i ? (es ? 'Entrega' : 'Delivery') : es ? 'Almacén' : 'Warehouse'}
            </text>
          </g>
        ))}
        <g transform="translate(132 201)">
          <circle r="22" fill="#1547ed" opacity=".19" />
          <circle r="10" fill="#102145" stroke="#fff" strokeWidth="4" />
          <animateMotion ref={motion} path={route} dur="4s" begin="indefinite" fill="freeze" />
        </g>
      </svg>
      <button
        className="mx-auto flex items-center gap-2 rounded-md px-4 py-3 font-mono text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-900"
        onClick={() => motion.current?.beginElement()}
      >
        <FiPlay className="fill-current" aria-hidden />
        {es ? 'Simular recorrido' : 'Simulate route'}
      </button>
    </div>
  )
}
