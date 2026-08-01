import { useEffect } from 'react'

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | MediCare Plus` : 'MediCare Plus'
  }, [title])
}

export default usePageTitle
