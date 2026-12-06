import { useState } from 'react'
import BouquetSvg from './BouquetSvg.jsx'

// Hiện ảnh thật (images/<slug>.png). Nếu chưa có ảnh thì hiện hình vẽ tạm.
export default function Bouquet({ bouquet, className = '', alt }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`bq ${className}`}>
      {failed ? (
        <BouquetSvg colors={bouquet.colors} />
      ) : (
        <img
          src={bouquet.img}
          alt={alt ?? `${bouquet.name} bouquet`}
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
