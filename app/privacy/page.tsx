import type { Metadata } from 'next'
import Link from 'next/link'

import config from '@/app/config'
import Footer from '@/components/Footer'

export const metadata: Metadata = { title: 'Chính sách quyền riêng tư' }

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: 'Thông tin chúng tôi thu thập',
    items: [
      'Khi đăng ký bằng email: địa chỉ email và mật khẩu (mật khẩu được mã hoá, không ai đọc được).',
      'Khi đăng nhập bằng Google: địa chỉ email, tên và ảnh đại diện của tài khoản Google. Trang không đọc thư, danh bạ, tệp hay dữ liệu nào khác trong tài khoản của bạn.',
      'Thông tin gia phả do quản trị viên và người trong họ nhập: họ tên, quan hệ, ngày sinh, ngày giỗ, hình ảnh và các ghi chép liên quan.',
      'Cookie cần thiết để giữ đăng nhập và nhớ ngôn ngữ.'
    ]
  },
  {
    title: 'Mục đích sử dụng',
    items: [
      'Xác định người đăng nhập và để quản trị viên duyệt người trong họ được xem gia phả.',
      'Hiển thị gia phả và nhắc ngày giỗ, sự kiện của dòng họ.',
      'Không dùng cho quảng cáo, không bán cho bất kỳ ai.'
    ]
  },
  {
    title: 'Lưu trữ và chia sẻ',
    items: [
      'Dữ liệu được lưu tại Supabase, trang web chạy trên Vercel. Đây là các nhà cung cấp hạ tầng, xử lý dữ liệu để trang hoạt động.',
      'Gia phả chỉ dành cho tài khoản đã được quản trị viên duyệt.'
    ]
  },
  {
    title: 'Quyền của bạn',
    items: [
      'Bạn có thể yêu cầu xem, sửa hoặc xoá tài khoản và thông tin của mình bằng cách liên hệ quản trị viên trang của dòng họ.',
      'Bạn có thể gỡ quyền truy cập của trang trong phần cài đặt bảo mật của tài khoản Google.'
    ]
  }
]

export default function PrivacyPage() {
  return (
    <div className='flex min-h-screen flex-col bg-canvas font-sans text-ink'>
      <main className='mx-auto w-full max-w-3xl flex-1 space-y-6 p-4 sm:p-8'>
        <Link href='/' className='vui-link text-sm'>
          Trang chủ
        </Link>
        <article lang='vi' className='vui-card space-y-6 p-6 sm:p-8'>
          <div>
            <h1 className='font-display text-title font-semibold text-ink'>
              Chính sách quyền riêng tư
            </h1>
            <p className='mt-2 text-sm text-ink-muted'>
              {config.siteName} · Cập nhật ngày 24/12/2026
            </p>
          </div>
          {SECTIONS.map(({ title, items }) => (
            <section key={title}>
              <h2 className='font-display text-heading font-semibold text-ink'>
                {title}
              </h2>
              <ul className='mt-2 list-disc space-y-2 pl-5 text-sm'>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </main>
      <Footer className='mt-auto' />
    </div>
  )
}
