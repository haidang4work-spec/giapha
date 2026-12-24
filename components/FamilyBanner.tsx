// Thông tin ghi trên phả đồ của dòng họ. Sửa nội dung khối giới thiệu ở đây.
const FAMILY = {
  title: 'Gia phả dòng họ Đào Phúc',
  address:
    'Xóm Đông, thôn Quân Hành, xã Bình Nguyên, huyện Kiến Xương, tỉnh Thái Bình',
  facts: [
    ['Cụ Thủy Tổ', 'Đào Phúc Tín (giỗ 12/9 âm lịch)'],
    ['Phu nhân', 'Đào Huy Tín (giỗ 21/2 âm lịch)'],
    ['Trưởng tộc', 'Đào Xuân Tuynh'],
    ['Người sưu tầm', 'Đào Xuân Ty, Đào Xuân Tuynh']
  ]
}

export default function FamilyBanner() {
  return (
    <section
      lang='vi'
      className='enter vui-card mb-6 px-4 py-6 text-center sm:px-8 sm:py-8'>
      <h1 className='font-display text-title font-semibold text-primary'>
        {FAMILY.title}
      </h1>
      <p className='mt-2 text-sm text-ink-muted'>{FAMILY.address}</p>
      <dl className='mx-auto mt-5 grid max-w-3xl gap-x-8 gap-y-3 border-t border-line pt-5 sm:grid-cols-2'>
        {FAMILY.facts.map(([label, value]) => (
          <div key={label}>
            <dt className='text-sm text-ink-muted'>{label}</dt>
            <dd className='text-base font-semibold text-ink'>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
