import { useEffect, useState } from 'react'

// Điều hướng đơn giản bằng dấu # trên địa chỉ:
//   #/              → Trang chủ
//   #/bo-suu-tap    → Bộ sưu tập (theo dịp)
//   #/tat-ca-mau    → Tất cả mẫu
//   #/mau/suong-mai → Chi tiết một bó
function parse() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  return { page: parts[0] || 'home', param: parts[1] || null }
}

export function useHashRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const go = (path) => {
  window.location.hash = path
}
