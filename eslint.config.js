import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  // Third-party reference material kept verbatim.
  ignores: ['docs/design/linear-reference.md'],
})
