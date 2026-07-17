import { type RouteConfig, route } from '@react-router/dev/routes'

export default [
  route(':lang?', 'routes/_index.tsx'),
  route(':lang?/components', 'routes/components.tsx'),
  route(':lang?/docs/*', 'routes/docs.$.tsx'),
  route('api/search', 'routes/api.search.ts'),
  route('theme-editor', 'routes/theme-editor.tsx'),
  route('visual/a', 'routes/visual.a.tsx'),
  route('visual/b', 'routes/visual.b.tsx'),
  route('visual/c', 'routes/visual.c.tsx'),
] satisfies RouteConfig
