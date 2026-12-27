import { OptionDefaults } from 'typedoc'

export default {
  out: 'docs',
  name: 'App Store Server Tools',
  blockTags: [...OptionDefaults.blockTags, '@link', '@version'],
  disableGit: true,
  sourceLinkTemplate:
    'https://github.com/tamtamchik/app-store-server-tools/blob/main/{path}#L{line}',
}
