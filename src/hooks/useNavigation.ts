import { useState } from 'react'
import type { PageKey } from '@/types'

export function useNavigation(initial: PageKey = 'dashboard') {
  const [activePage, setActivePage] = useState<PageKey>(initial)

  const navigate = (key: PageKey) => {
    setActivePage(key)
    // Scroll main content area to top on page change
    const main = document.getElementById('main-content')
    if (main) main.scrollTop = 0
  }

  return { activePage, navigate }
}
