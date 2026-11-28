import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'vi-VN',
  title: 'AUTOMOTIVE HUB',
  description: 'Cổng tài liệu tổng hợp & ôn tập các môn chuyên ngành Công nghệ Ô tô số (FPTU)',
  cleanUrls: true,
  appearance: 'force-dark',
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap'
      }
    ]
  ],
  themeConfig: {
    siteTitle: 'AUTOMOTIVE',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Tìm kiếm...', buttonAriaLabel: 'Tìm kiếm' },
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
      {
        text: 'Môn học',
        items: [
          { text: 'Kỳ 1 — ASI101 (Automotive Systems)', link: '/asi101/' }
        ]
      },
      { text: 'Phụ lục Công thức', link: '/asi101/phu-luc-a' }
    ],
    sidebar: {
      '/asi101/': [
        {
          text: 'ASI101 — Mở đầu',
          items: [
            { text: 'Tổng quan môn ASI101', link: '/asi101/' },
            { text: 'Lời mở đầu & Cách dùng', link: '/asi101/gioi-thieu' }
          ]
        },
        {
          text: '01 · Tổng quan & Truyền lực',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Tổng quan, lịch sử & thị trường', link: '/asi101/chuong-01' },
            { text: 'Ch. 2 — Phân loại xe & bố trí truyền động', link: '/asi101/chuong-02' },
            { text: 'Ch. 3 — Động cơ ô tô', link: '/asi101/chuong-03' },
            { text: 'Ch. 4 — Ly hợp ô tô', link: '/asi101/chuong-04' },
            { text: 'Ch. 5 — Hộp số sàn và transaxle', link: '/asi101/chuong-05' },
            { text: 'Ch. 6 — Hộp số bán tự động và tự động', link: '/asi101/chuong-06' },
            { text: 'Ch. 7 — Trục các đăng, vi sai và cầu sau', link: '/asi101/chuong-07' }
          ]
        },
        {
          text: '02 · Khung gầm, An toàn & Thân xe',
          collapsed: false,
          items: [
            { text: 'Ch. 8 — Hệ thống treo', link: '/asi101/chuong-08' },
            { text: 'Ch. 9 — Hệ thống phanh', link: '/asi101/chuong-09' },
            { text: 'Ch. 10 — Kỹ thuật thân xe', link: '/asi101/chuong-10' },
            { text: 'Ch. 11 — Cầu trước và hệ thống lái', link: '/asi101/chuong-11' },
            { text: 'Ch. 12 — Bánh xe và lốp', link: '/asi101/chuong-12' }
          ]
        },
        {
          text: '03 · Hybrid, Tự hành & AUTOSAR',
          collapsed: false,
          items: [
            { text: 'Ch. 13 — Xe hybrid', link: '/asi101/chuong-13' },
            { text: 'Ch. 14 — Xe tự hành', link: '/asi101/chuong-14' },
            { text: 'Ch. 15 — Phần mềm và ô tô hiện đại', link: '/asi101/chuong-15' },
            { text: 'Ch. 16 — Kiến trúc phần mềm & tài liệu hóa', link: '/asi101/chuong-16' },
            { text: 'Ch. 17 — Quy trình phát triển phần mềm ô tô', link: '/asi101/chuong-17' },
            { text: 'Ch. 18 — Tiêu chuẩn AUTOSAR', link: '/asi101/chuong-18' }
          ]
        },
        {
          text: 'Phụ lục',
          items: [
            { text: 'Phụ lục A — Bảng công thức cần nhớ', link: '/asi101/phu-luc-a' }
          ]
        }
      ]
    },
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
    sidebarMenuLabel: 'Danh mục'
  }
})
