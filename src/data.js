// ─────────────────────────────────────────────
//  DỮ LIỆU CỦA TIỆM (bản tiếng Anh) — sửa chữ, giá, ảnh ở file này
//  Giá ghi theo nghìn đồng: 450 = 450,000₫
// ─────────────────────────────────────────────

export const SHOP = {
  name: 'Hoa',
  sub: 'FLOWER',
  address: 'xxxxxx',
  phone: 'xxxxxx',
  // Số Zalo của tiệm (chỉ số, không dấu cách), dùng để mở Zalo khi gửi đơn
  zalo: 'xxxxxx',
  // Giờ chốt đơn để giao trong ngày, và khu vực giao (hiện trong khung đặt hoa)
  cutoff: 'xxxxxx',
  area: 'xxxxxx',
}

export const OCCASIONS = [
  {
    id: 'sinh-nhat',
    name: 'Birthday',
    label: 'Birthday',
    line: 'Another year,\none more bouquet.',
    petal: '#f2b8a8',
    picks: ['suong-mai', 'nang-ha', 'cam-dao', 'may-hong'],
  },
  {
    id: 'tinh-yeu',
    name: 'Love',
    label: 'Love',
    line: 'One red bouquet,\na thousand words.',
    petal: '#c43c4a',
    picks: ['do-tham', 'hong-nhung', 'lua-trang', 'suong-mai'],
  },
  {
    id: 'tri-an',
    name: 'Thank you',
    label: 'Thank you',
    line: 'Say thank you,\nwith flowers.',
    petal: '#c8b6e2',
    picks: ['tim-chieu', 'tinh-khoi', 'may-hong', 'suong-mai'],
  },
  {
    id: 'khai-truong',
    name: 'Opening',
    label: 'Grand opening',
    line: 'Open the doors,\nwelcome good luck.',
    petal: '#f2c14e',
    picks: ['khai-van', 'nang-ha', 'cam-dao', 'do-tham'],
  },
]

// colors: màu của hình vẽ tạm (dùng khi chưa có ảnh thật)
export const BOUQUETS = [
  {
    slug: 'suong-mai', name: 'Morning Dew', price: 450, occ: ['sinh-nhat', 'tri-an'],
    sub: 'Peach roses · White peonies · Silver dollar',
    flowers: 'Peach roses, white peonies, silver dollar eucalyptus, cream paper, silk ribbon',
    desc: 'Peach roses and white peonies in a round hand-tied bouquet, framed with silver leaves and wrapped in cream paper with a silk ribbon. Soft and gentle, made for birthdays and thank-yous.',
    colors: { c1: '#f2b8a8', c2: '#f8f1e7', c3: '#e9998c', paper: '#e6dacb', paper2: '#f5eee3', ribbon: '#d9bc8f' },
  },
  {
    slug: 'nang-ha', name: 'Summer Sun', price: 400, occ: ['sinh-nhat', 'khai-truong'],
    sub: 'Sunflowers · Chamomile · Eucalyptus',
    flowers: 'Sunflowers, chamomile, eucalyptus, kraft paper, brown ribbon',
    desc: 'Bright sunflowers mixed with white chamomile, wrapped in natural kraft paper. Cheerful, perfect for birthdays and new beginnings.',
    colors: { c1: '#f2c14e', c2: '#fbe7b0', c3: '#e39b3a', paper: '#e1d5c3', paper2: '#f1e9db', ribbon: '#b98b4e' },
  },
  {
    slug: 'tim-chieu', name: 'Violet Dusk', price: 520, occ: ['tri-an'],
    sub: 'Hydrangea · Lavender · Mauve roses',
    flowers: 'Blue-violet hydrangea, lavender, mauve roses, lilac grey paper',
    desc: 'Blue-violet hydrangea, lavender and mauve roses. Calm and graceful, a lovely way to say thank you.',
    colors: { c1: '#9fb3d9', c2: '#c8b6e2', c3: '#7d8fc4', paper: '#d4d1db', paper2: '#ebe8ef', ribbon: '#8f88a8' },
  },
  {
    slug: 'do-tham', name: 'Crimson', price: 600, occ: ['tinh-yeu', 'khai-truong'],
    sub: '20 red roses · Eucalyptus · Black paper',
    flowers: '20 red roses, silver eucalyptus, black paper, gold ribbon',
    desc: 'Twenty red roses on black paper with a gold ribbon. A bouquet that says I love you.',
    colors: { c1: '#b8323f', c2: '#d9606a', c3: '#8e1f2c', paper: '#2f2622', paper2: '#3d322c', ribbon: '#c9a66b' },
  },
  {
    slug: 'tinh-khoi', name: 'Pure White', price: 480, occ: ['tri-an'],
    sub: "White lisianthus · Baby's breath · Greenery",
    flowers: "White lisianthus, baby's breath, greenery, sage paper",
    desc: "White lisianthus and baby's breath with fresh greenery. Clean, quiet and elegant.",
    colors: { c1: '#f6f2ea', c2: '#e8ecdf', c3: '#c9d6bb', paper: '#d8dfcf', paper2: '#eef1e8', ribbon: '#a7b59a' },
  },
  {
    slug: 'hong-nhung', name: 'Velvet Rose', price: 580, occ: ['tinh-yeu'],
    sub: 'Velvet roses · Carnations · Brown paper',
    flowers: 'Velvet pink roses, pink carnations, dark brown paper, gold ribbon',
    desc: 'Deep velvet roses with pink carnations, wrapped in brown paper. Passionate, never loud.',
    colors: { c1: '#d4567a', c2: '#f0a3b8', c3: '#a8324f', paper: '#3a2a2e', paper2: '#4a363a', ribbon: '#e2c48f' },
  },
  {
    slug: 'cam-dao', name: 'Peach Glow', price: 430, occ: ['sinh-nhat', 'khai-truong'],
    sub: 'Orange roses · Daisies · Eucalyptus',
    flowers: 'Orange roses, white daisies, eucalyptus, cream paper, terracotta ribbon',
    desc: 'Warm orange roses with white daisies. Joyful, right for any celebration.',
    colors: { c1: '#f4a261', c2: '#fde2c4', c3: '#e07a3f', paper: '#e8dccb', paper2: '#f4ecdf', ribbon: '#c98b5a' },
  },
  {
    slug: 'lua-trang', name: 'White Silk', price: 550, occ: ['tinh-yeu'],
    sub: "White roses · Blush roses · Baby's breath",
    flowers: "White roses, blush roses, baby's breath, ivory paper, champagne ribbon",
    desc: 'White and blush roses, soft as silk, wrapped in ivory paper. For the one you love.',
    colors: { c1: '#f7f0e6', c2: '#f2c4cc', c3: '#e7d9c4', paper: '#d9cfc2', paper2: '#efe8de', ribbon: '#b9a07a' },
  },
  {
    slug: 'khai-van', name: 'Good Fortune', price: 590, occ: ['khai-truong'],
    sub: 'Yellow roses · Red roses · Orchids',
    flowers: 'Yellow roses, red roses, orchids, black paper, gold ribbon',
    desc: 'Gold and red for good luck, finished with elegant orchids. Made for openings and promotions.',
    colors: { c1: '#e8b23a', c2: '#c8323e', c3: '#f4d27a', paper: '#2f2622', paper2: '#3d322c', ribbon: '#e2c48f' },
  },
  {
    slug: 'may-hong', name: 'Pink Cloud', price: 460, occ: ['sinh-nhat', 'tri-an'],
    sub: "Pastel roses · Hydrangea · Baby's breath",
    flowers: "Pastel pink roses, pink hydrangea, baby's breath, light pink paper",
    desc: 'Pastel roses and pink hydrangea, light as a cloud. Sweet and lovely.',
    colors: { c1: '#f6c6d0', c2: '#fbe9ec', c3: '#e9a3b3', paper: '#e8dde0', paper2: '#f5eef0', ribbon: '#d8a8b4' },
  },
].map((b) => ({ ...b, img: `/${b.slug}.png` }))

// Thứ tự bó hoa treo trên giá ở trang chủ
export const HOME_RAIL = ['suong-mai', 'tim-chieu', 'do-tham', 'tinh-khoi', 'may-hong', 'lua-trang', 'nang-ha']

// Kích cỡ: add = tiền cộng thêm so với giá bó (nghìn đồng)
export const SIZES = [
  { id: 'nho', name: 'Small', note: 'Petite', add: 0 },
  { id: 'vua', name: 'Medium', note: 'Full', add: 70 },
  { id: 'lon', name: 'Large', note: 'Lavish', add: 150 },
]

export const GIFTS = [
  { id: 'thiep', name: 'Handwritten card', price: 20 },
  { id: 'nen', name: 'Scented candle', price: 120 },
  { id: 'socola', name: 'Chocolates', price: 90 },
  { id: 'binh', name: 'Ceramic vase', price: 150 },
]

export const DAYS = ['Today', 'Tomorrow', 'Pick a date']
export const SLOTS = ['8–10am', '10–12pm', '2–4pm', '4–6pm']

export const bySlug = (slug) => BOUQUETS.find((b) => b.slug === slug)
export const occName = (id) => OCCASIONS.find((o) => o.id === id)?.name ?? ''
export const money = (k) => (k * 1000).toLocaleString('en-US') + '₫'
