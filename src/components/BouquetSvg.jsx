// Hình vẽ bó hoa — dùng tạm khi chưa có ảnh thật trong thư mục images
const Rose = ({ x, y, s = 1, fill, line = 'rgba(60,25,20,.25)' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="26" fill={fill} />
    <path d="M-12 2a12 12 0 1 1 12 12a8 8 0 1 1-8-8a4 4 0 1 1 4 4" fill="none" stroke={line} strokeWidth="2.5" />
  </g>
)

export default function BouquetSvg({ colors: c }) {
  return (
    <svg viewBox="0 0 200 290" className="bq-svg" aria-hidden="true">
      <path d="M30 100 L100 74 L170 100 L122 276 L78 276 Z" fill={c.paper} />
      <ellipse cx="48" cy="98" rx="9" ry="26" transform="rotate(-38 48 98)" fill="#6d8a66" />
      <ellipse cx="154" cy="96" rx="9" ry="24" transform="rotate(38 154 96)" fill="#7e9a76" />
      <ellipse cx="100" cy="58" rx="8" ry="22" fill="#88a480" />
      <ellipse cx="68" cy="70" rx="6" ry="18" transform="rotate(-24 68 70)" fill="#93ad8a" />
      <Rose x={82} y={80} s={0.7} fill={c.c3} />
      <Rose x={124} y={82} s={0.68} fill={c.c1} />
      <Rose x={64} y={116} s={0.85} fill={c.c2} line="rgba(60,25,20,.18)" />
      <Rose x={136} y={114} s={0.85} fill={c.c2} line="rgba(60,25,20,.18)" />
      <Rose x={100} y={100} fill={c.c1} />
      <Rose x={100} y={134} s={0.7} fill={c.c3} />
      <circle cx="44" cy="132" r="5" fill={c.c2} />
      <circle cx="158" cy="134" r="4" fill={c.c2} />
      <circle cx="114" cy="60" r="4" fill={c.c2} />
      <path d="M18 126 Q100 168 182 126 L121 280 L79 280 Z" fill={c.paper2} />
      <path d="M100 160 L100 278 M62 150 L92 278 M138 150 L108 278" stroke="rgba(0,0,0,.07)" fill="none" />
      <path d="M100 214C80 198 64 208 72 222C80 233 96 220 100 214C104 220 120 233 128 222C136 208 120 198 100 214Z" fill={c.ribbon} />
      <path d="M98 216L86 256M102 216L115 254" stroke={c.ribbon} fill="none" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="215" r="6" fill={c.ribbon} />
    </svg>
  )
}
