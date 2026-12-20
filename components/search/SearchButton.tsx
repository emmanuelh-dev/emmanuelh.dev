import dynamic from 'next/dynamic'
import { KBarButton } from './KBarButton'
import siteMetadata from '@/data/siteMetadata'
import { SearchIcon } from './icons'

const AlgoliaButton = dynamic(() =>
  import('pliny/search/AlgoliaButton').then((mod) => mod.AlgoliaButton)
)

const SearchButton = () => {
  if (
    siteMetadata.search &&
    (siteMetadata.search.provider === 'algolia' || siteMetadata.search.provider === 'kbar')
  ) {
    const SearchButtonWrapper =
      siteMetadata.search.provider === 'algolia' ? AlgoliaButton : KBarButton

    return (
      <SearchButtonWrapper aria-label="Search">
        <SearchIcon className="h-6 w-6 text-neutral-900 dark:text-gray-100" />
      </SearchButtonWrapper>
    )
  }
}

export default SearchButton
