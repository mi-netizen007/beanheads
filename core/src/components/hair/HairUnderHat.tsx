import React from 'react'

// Under a hat, tall hair keeps only what the hat leaves showing: everything
// above the hairline is the hat's. Like BunHair dropping its bun under a hat.
// A hat can draw its own hairline (see Headphones); otherwise it's level.
const LEVEL_HAIRLINE = 'M0,300 H1000 V990 H0 Z'

// One clip path per hairline shape, named after it, so avatars on the same
// page with different hats don't share a clip.
const idFor = (hairline: string) => {
  let hash = 0
  for (let i = 0; i < hairline.length; i++) {
    hash = (hash * 31 + hairline.charCodeAt(i)) | 0
  }
  return `hair-under-hat-${(hash >>> 0).toString(36)}`
}

export const HairUnderHat = ({
  hasHat = false,
  hatHairline = LEVEL_HAIRLINE,
  children,
}: {
  hasHat?: boolean
  hatHairline?: string
  children: React.ReactNode
}) => {
  if (!hasHat) return <>{children}</>
  const id = idFor(hatHairline)
  return (
    <>
      <clipPath id={id}>
        <path d={hatHairline} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  )
}
