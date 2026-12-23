import React from 'react'
import { useTheme } from '../../themeContext'

// Large round eyes with big pupils.
export const BigEyes = () => {
  const { skin, colors } = useTheme()

  return (
    <>
      {[338, 655].map(cx => (
        <React.Fragment key={cx}>
          <circle cx={cx + 3} cy="566" r="78" fill={skin.shadow} />
          <circle
            cx={cx}
            cy="548"
            r="78"
            fill={colors.white}
            stroke={colors.outline}
            strokeMiterlimit={10}
            strokeWidth="12px"
          />
          <circle cx={cx + 6} cy="560" r="42" fill={colors.outline} />
          <circle cx={cx + 22} cy="540" r="13" fill={colors.white} />
        </React.Fragment>
      ))}
    </>
  )
}
