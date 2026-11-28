import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const isLocal = () => ["localhost", "127.0.0.1"].includes(window.location.hostname)


const Analytics = () => {
  const { pathname, search } = useLocation()

  useEffect(() => {
    if (isLocal()) return
   
    const id = setTimeout(() => {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "virtual_page_view",
        page_path: pathname + search,
        page_location: window.location.href,
        page_title: document.title,
      })
    }, 300)
    return () => clearTimeout(id)
  }, [pathname, search])

  return null
}

export default Analytics