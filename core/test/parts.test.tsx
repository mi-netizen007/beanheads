import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import {
  BeanHead,
  AvatarProps,
  ThemeContext,
  theme,
  accessoryMap,
  eyebrowsMap,
} from '../src'

const ALIEN: AvatarProps = {
  skinTone: 'alien',
  eyes: 'alien',
  eyebrows: 'none',
  mouth: 'grin',
  hair: 'none',
  hairColor: 'black',
  facialHair: 'none',
  clothing: 'vneck',
  clothingColor: 'navy',
  graphic: 'none',
  hat: 'antennae',
  hatColor: 'teal',
  accessory: 'none',
  body: 'chest',
  lipColor: 'red',
  circleColor: 'blue',
  lashes: false,
  faceMask: false,
}

const draw = (props: AvatarProps) =>
  renderToStaticMarkup(<BeanHead {...ALIEN} {...props} />)

const { colors } = theme

// A part on its own, in the default theme, to look for in a drawing.
const part = (Part: React.ComponentType) =>
  renderToStaticMarkup(
    <ThemeContext.Provider value={{ colors, skin: colors.skin.light }}>
      <Part />
    </ThemeContext.Provider>,
  )

describe('colours', () => {
  it('draws an alien in its skin, with antennae in the hat colour', () => {
    const svg = draw({})
    expect(svg).toContain(colors.skin.alien.base)
    expect(svg).toContain(colors.clothing.teal.base)
    expect(svg).toContain(colors.clothing.navy.base)
  })

  it('draws the added skin tones and hair colours', () => {
    const svg = draw({
      skinTone: 'ebony',
      eyes: 'big',
      hat: 'none',
      hair: 'afro',
      hairColor: 'auburn',
    })
    expect(svg).toContain(colors.skin.ebony.base)
    expect(svg).toContain(colors.hair.auburn.base)
  })

  it('draws the background colour, or none', () => {
    expect(draw({ circleColor: 'mint' })).toContain(colors.bgColors.mint)
    expect(draw({ circleColor: 'none' })).toContain('fill="transparent"')
  })
})

describe('hats', () => {
  it.each(['cap', 'cowboy', 'headphones'] as const)(
    'draws the %s in the hat colour',
    hat => {
      const svg = draw({ hair: 'bangs', eyes: 'monolid', hat, hatColor: 'tan' })
      expect(svg).toContain(colors.clothing.tan.base)
    },
  )

  // Both used to have a hatScale of 0, so any hat on them vanished.
  it.each(['afro', 'balding'] as const)(
    'keeps a hat visible over %s hair',
    hair => {
      const svg = draw({
        hair,
        hat: 'beanie',
        hatColor: 'navy',
        eyes: 'normal',
      })
      expect(svg).not.toContain('scale(0)')
      expect(svg).toContain(colors.clothing.navy.base)
    },
  )

  // Hats sit in one place on every head; the hair adapts to them.
  it.each(['afro', 'bun', 'short'] as const)(
    'sets the cowboy hat where it sits on any head, over %s hair',
    hair => {
      expect(draw({ hair, hat: 'cowboy' })).not.toMatch(/translate\(0 -\d+\)/)
    },
  )

  it('trims an afro to what shows under a hat, and only under a hat', () => {
    expect(draw({ hair: 'afro', hat: 'cowboy' })).toContain('<clipPath')
    expect(draw({ hair: 'afro', hat: 'none' })).not.toContain('<clipPath')
  })

  it('lifts the headphones band over taller hair', () => {
    const bandTop = (hair: AvatarProps['hair']) =>
      Number(
        draw({ hair, hat: 'headphones' }).match(
          /C\d+,\d+ \d+,(\d+) 500,(\d+)/,
        )?.[2],
      )
    expect(bandTop('afro')).toBeLessThan(bandTop('short'))
    expect(bandTop('short')).toBeLessThan(bandTop('none'))
  })
})

describe('a cyclops', () => {
  const CYCLOPS: AvatarProps = {
    eyes: 'cyclops',
    eyebrows: 'angry',
    hat: 'none',
    accessory: 'roundGlasses',
  }

  it('wears one-lens glasses instead of the two-eyed pair', () => {
    const roundGlasses = part(accessoryMap.roundGlasses)
    expect(draw(CYCLOPS)).not.toContain(roundGlasses)
    expect(draw({ ...CYCLOPS, eyes: 'normal' })).toContain(roundGlasses)
  })

  it('gets one brow in the chosen mood instead of two', () => {
    expect(draw(CYCLOPS)).not.toContain(part(eyebrowsMap.angry))
    expect(draw(CYCLOPS)).not.toEqual(draw({ ...CYCLOPS, eyebrows: 'raised' }))
    expect(draw(CYCLOPS)).not.toEqual(draw({ ...CYCLOPS, eyebrows: 'none' }))
  })
})
