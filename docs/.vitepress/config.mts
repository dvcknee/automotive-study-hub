import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'vi-VN',
  title: 'ASI101 — Automotive Systems',
  description: 'Tài liệu tổng hợp & ôn tập môn AISI101 - Introduction to Automotive System',
  cleanUrls: true,
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Tìm kiếm bài học...', buttonAriaLabel: 'Tìm kiếm' },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: { selectText: 'Chọn', navigateText: 'Di chuyển', closeText: 'Đóng' }
          }
        }
      }
    },
    nav: [
      { text: 'Trang chủ', link: '/' },
      { text: 'Lời mở đầu', link: '/gioi-thieu' },
      { text: 'Chương 1', link: '/chuong-01' },
      { text: 'Bảng công thức', link: '/phu-luc-a' }
    ],
    sidebar: [
      {
        text: 'Mở đầu',
        items: [
          { text: 'Lời mở đầu & Cách dùng', link: '/gioi-thieu' }
        ]
      },
      {
        text: 'Phần 1: Tổng quan & Hệ thống Truyền lực',
        collapsed: false,
        items: [
          { text: 'Ch. 1 — Tổng quan, lịch sử & thị trường', link: '/chuong-01' },
          { text: 'Ch. 2 — Phân loại xe & bố trí truyền động', link: '/chuong-02' },
          { text: 'Ch. 3 — Động cơ ô tô', link: '/chuong-03' },
          { text: 'Ch. 4 — Ly hợp ô tô', link: '/chuong-04' },
          { text: 'Ch. 5 — Hộp số sàn và transaxle', link: '/chuong-05' },
          { text: 'Ch. 6 — Hộp số bán tự động và tự động', link: '/chuong-06' },
          { text: 'Ch. 7 — Trục các đăng, vi sai và cầu sau', link: '/chuong-07' }
        ]
      },
      {
        text: 'Phần 2: Khung gầm, An toàn & Thân xe',
        collapsed: false,
        items: [
          { text: 'Ch. 8 — Hệ thống treo', link: '/chuong-08' },
          { text: 'Ch. 9 — Hệ thống phanh', link: '/chuong-09' },
          { text: 'Ch. 10 — Kỹ thuật thân xe', link: '/chuong-10' },
          { text: 'Ch. 11 — Cầu trước và hệ thống lái', link: '/chuong-11' },
          { text: 'Ch. 12 — Bánh xe và lốp', link: '/chuong-12' }
        ]
      },
      {
        text: 'Phần 3: Hybrid, Tự hành, Phần mềm & AUTOSAR',
        collapsed: false,
        items: [
          { text: 'Ch. 13 — Xe hybrid', link: '/chuong-13' },
          { text: 'Ch. 14 — Xe tự hành', link: '/chuong-14' },
          { text: 'Ch. 15 — Phần mềm và ô tô hiện đại', link: '/chuong-15' },
          { text: 'Ch. 16 — Kiến trúc phần mềm & tài liệu hóa', link: '/chuong-16' },
          { text: 'Ch. 17 — Quy trình phát triển phần mềm ô tô', link: '/chuong-17' },
          { text: 'Ch. 18 — Tiêu chuẩn AUTOSAR', link: '/chuong-18' }
        ]
      },
      {
        text: 'Phụ lục',
        items: [
          { text: 'Phụ lục A — Bảng công thức cần nhớ', link: '/phu-luc-a' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: 'Mục lục chương'
    },
    docFooter: {
      prev: 'Bài trước',
      next: 'Bài tiếp theo'
    },
    lastUpdatedText: 'Cập nhật lần cuối',
    returnToTopLabel: 'Lên đầu trang',
    sidebarMenuLabel: 'Danh mục',
    darkModeSwitchLabel: 'Giao diện sáng/tối'
  }
})
