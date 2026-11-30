import { useNuxt } from '@nuxt/kit'
import { resolveLibraryPath } from '../utils'
import type { ModuleOptions } from '../types'

export function resolveThemes (config: ModuleOptions) {
  const nuxt = useNuxt()
  const { themes, importStyle } = config
  const allThemes = new Set(themes)

  if (importStyle === false) {
    return
  }

  allThemes.forEach((item) => {
    const isScss = importStyle === 'scss'
    const theme = resolveLibraryPath(
      `theme-chalk${isScss ? '/src' : ''}/${item}/css-vars.${isScss ? 'scss' : 'css'}`
    )

    nuxt.options.css.push(theme)
  })
}
