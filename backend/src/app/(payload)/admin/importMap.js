import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const importMap = {
  // Key used in field config → path to component relative to admin.importMap.baseDir (src)
  'lib/hooks/CustomSlugField': path.resolve(dirname, '../../../lib/hooks/CustomSlugField.tsx'),
}

export default importMap
