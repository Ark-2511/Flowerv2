import { useCallback, useEffect, useState } from 'react'
import { OrderCtx } from './orderContext.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import OrderDrawer from './components/OrderDrawer.jsx'
import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Shop from './pages/Shop.jsx'
import Detail from './pages/Detail.jsx'
import { BOUQUETS, bySlug } from './data.js'

export default function App() {
  const route = useHashRoute()
  const lenis = useSmoothScroll()
  const [order, setOrder] = useState(null) // { slug, size } hoặc null

  const openOrder = useCallback((slug, size = 0) => {
    setOrder({ slug: bySlug(slug) ? slug : BOUQUETS[0].slug, size })
  }, [])

  // Lên đầu trang mỗi khi đổi trang
  useEffect(() => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [route.page, route.param, lenis])

  // Khoá cuộn trang phía sau khi khung đặt hoa đang mở
  useEffect(() => {
    if (order) lenis.current?.stop()
    else lenis.current?.start()
    document.documentElement.classList.toggle('no-scroll', !!order)
  }, [order, lenis])

  let page
  if (route.page === 'bo-suu-tap') page = <Collection />
  else if (route.page === 'tat-ca-mau') page = <Shop />
  else if (route.page === 'mau') page = <Detail slug={route.param} />
  else page = <Home />

  const dark = route.page === 'home' || route.page === 'bo-suu-tap'

  return (
    <OrderCtx.Provider value={{ openOrder }}>
      <Header current={route.page} overlay={dark} />
      <main key={route.page + (route.param || '')}>{page}</main>
      <Footer />
      {order && <OrderDrawer order={order} onClose={() => setOrder(null)} />}
    </OrderCtx.Provider>
  )
}
