import { addImportsSources } from '@nuxt/kit'
import { allMethods, iconLibraryName } from '../config'
import {
  genIconPresets,
  resolveComponentPath,
  resolveIconLibraryPath,
  toArray
} from '../utils'
import type { ModuleOptions, PresetImport } from '../types'
import { getComponentPath } from './index'

function _resolveImports (
  imports: Set<PresetImport>,
  cache: boolean | undefined
) {
  imports.forEach(([name, path]) => {
    addImportsSources({
      from: resolveComponentPath(path, cache),
      imports: toArray(name)
    })
  })
}

export function resolveImports (config: ModuleOptions) {
  const { imports, icon, cache } = config
  const icons = icon !== false ? genIconPresets(icon) : []
  const allImports = new Set(imports)
  const allIcons = new Set(icons)

  _resolveImports(allImports, cache)

  addImportsSources({
    from: resolveIconLibraryPath(),
    imports: [...allIcons]
  })
}

export function resolveBaseImports (config: ModuleOptions) {
  const { baseImports, cache } = config
  const methodImports = allMethods.map((name) => {
    return [name, getComponentPath(name)] as PresetImport
  })
  const allBaseImports = new Set([...baseImports, ...methodImports])

  _resolveImports(allBaseImports, cache)
}
