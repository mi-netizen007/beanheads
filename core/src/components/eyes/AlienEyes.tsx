import React from 'react'
import { useTheme } from '../../themeContext'

// Large dark almond eyes, outer corners lifted, each with a glint.
export const AlienEyes = () => {
  const { skin, colors } = useTheme()

  return (
    <>
      {[
        [340, 22, 30],
        [660, -22, -30],
      ].map(([cx, tilt, glint]) => (
        <g key={cx} transform={`rotate(${tilt} ${cx} 548)`}>
          <ellipse cx={cx + 3} cy="568" rx="104" ry="66" fill={skin.shadow} />
          <ellipse
            cx={cx}
            cy="548"
            rx="104"
            ry="66"
            fill={colors.outline}
            stroke={colors.outline}
            strokeWidth="12px"
          />
          <ellipse
            cx={cx + glint}
            cy="518"
            rx="28"
            ry="16"
            fill={colors.white}
            opacity={0.9}
          />
          <circle
            cx={cx + glint * 2.2}
            cy="556"
            r="7"
            fill={colors.white}
            opacity={0.7}
          />
        </g>
      ))}
    </>
  )
}
