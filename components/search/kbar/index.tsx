import { useState, useEffect, useRef, FC, ReactNode } from 'react'
import type { Action } from 'kbar'
import { KBarProvider, useKBar } from 'kbar'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation.js'
import { CoreContent, MDXDocument } from 'pliny/utils/contentlayer'
import { formatDate } from 'pliny/utils/formatDate'

const KBarModal = dynamic(() => import('./KBarModal').then((mod) => mod.KBarModal))

export interface KBarSearchProps {
  searchDocumentsPath: string | false
  defaultActions?: Action[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSearchDocumentsLoad?: (json: any) => Action[]
}

export interface KBarConfig {
  provider: 'kbar'
  kbarConfig: KBarSearchProps
}

/**
 * Command palette like search component with kbar - `ctrl-k` to open the palette.
 *
 * Default actions can be overridden by passing in an array of actions to `defaultActions`.
 * To load actions dynamically, pass in a `searchDocumentsPath` to a JSON file.
 * `onSearchDocumentsLoad` can be used to transform the JSON into actions.
 *
 * To toggle the modal or search from child components, use the search context:
 * ```
 * import { useKBar } from 'kbar'
 * const { query } = useKBar()
 * ```
 * See https://github.com/timc1/kbar/blob/main/src/types.ts#L98-L106 for typings.
 *
 * @param {*} { kbarConfig, children }
 * @return {*}
 */
export const KBarSearchProvider: FC<{
  children: ReactNode
  kbarConfig: KBarSearchProps
}> = ({ kbarConfig, children }) => {
  return (
    <KBarProvider actions={kbarConfig.defaultActions}>
      <LazySearch kbarConfig={kbarConfig} />
      {children}
    </KBarProvider>
  )
}

const LazySearch: FC<{ kbarConfig: KBarSearchProps }> = ({ kbarConfig }) => {
  const router = useRouter()
  const { searchDocumentsPath, onSearchDocumentsLoad } = kbarConfig
  const { visualState } = useKBar((state) => ({ visualState: state.visualState }))
  const [opened, setOpened] = useState(false)
  const [searchActions, setSearchActions] = useState<Action[]>([])
  const [dataLoaded, setDataLoaded] = useState(!searchDocumentsPath)
  const started = useRef(false)

  useEffect(() => {
    if (visualState !== 'hidden') setOpened(true)
  }, [visualState])

  useEffect(() => {
    if (!opened || !searchDocumentsPath || started.current) return
    started.current = true
    const url =
      searchDocumentsPath.indexOf('://') > 0 || searchDocumentsPath.indexOf('//') === 0
        ? searchDocumentsPath
        : new URL(searchDocumentsPath, window.location.origin)
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Search index: ${res.status}`)
        return res.json()
      })
      .then((posts: CoreContent<MDXDocument>[]) => {
        const actions = onSearchDocumentsLoad
          ? onSearchDocumentsLoad(posts)
          : posts.map((post) => ({
              id: post.path,
              name: post.title,
              keywords: post?.summary || '',
              section: 'Content',
              subtitle: formatDate(post.date, post.language),
              perform: () => router.push('/' + post.path),
            }))
        setSearchActions(actions)
      })
      .catch((error) => console.error('Unable to load search index', error))
      .finally(() => setDataLoaded(true))
  }, [opened, searchDocumentsPath, onSearchDocumentsLoad, router])

  return opened ? <KBarModal actions={searchActions} isLoading={!dataLoaded} /> : null
}
