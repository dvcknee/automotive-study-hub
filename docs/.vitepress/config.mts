import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'vi-VN',
  title: 'AUTOMOTIVE HUB',
  description: 'Cổng tài liệu tổng hợp & ôn tập các môn chuyên ngành Công nghệ Ô tô số (FPTU)',
  cleanUrls: true,
  appearance: 'force-dark',
  markdown: {
    math: true
  },
  transformPageData(pageData) {
    if (pageData.relativePath.startsWith('eei101/')) {
      pageData.frontmatter.pageClass = 'subject-eei101'
    } else if (pageData.relativePath.startsWith('mce201/')) {
      pageData.frontmatter.pageClass = 'subject-mce201'
    } else if (pageData.relativePath.startsWith('dic201/')) {
      pageData.frontmatter.pageClass = 'subject-dic201'
    } else if (pageData.relativePath.startsWith('aee301/')) {
      pageData.frontmatter.pageClass = 'subject-aee301'
    } else if (pageData.relativePath.startsWith('asi101/')) {
      pageData.frontmatter.pageClass = 'subject-asi101'
    }
  },
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap'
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
          { text: 'Kỳ 1 — ASI101 (Automotive Systems)', link: '/asi101/' },
          { text: 'Kỳ 1 — EEI101 (Electrical & Electronics)', link: '/eei101/' },
          { text: 'Kỳ 3 — DIC201 (Digital Circuits)', link: '/dic201/' },
          { text: 'Kỳ 4 — MCE201 (Measurement & Control)', link: '/mce201/' },
          { text: 'Kỳ 5 — AEE301 (Automotive Electricity)', link: '/aee301/' }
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
      ],
      '/eei101/': [
        {
          text: 'EEI101 — Mở đầu',
          items: [
            { text: 'Tổng quan môn EEI101', link: '/eei101/' },
            { text: 'Lời mở đầu (Intro)', link: '/eei101/gioi-thieu' }
          ]
        },
        {
          text: '01 · Cơ sở Điện học & Mạch DC/AC',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Cơ sở điện học', link: '/eei101/chuong-01' },
            { text: 'Ch. 2 — Mô phỏng mạch điện', link: '/eei101/chuong-02' },
            { text: 'Ch. 3 — Thiết bị đo và phép đo', link: '/eei101/chuong-03' },
            { text: 'Ch. 4 — Linh kiện thụ động', link: '/eei101/chuong-04' },
            { text: 'Ch. 5 — Mạch điện một chiều', link: '/eei101/chuong-05' },
            { text: 'Ch. 6 — Điện áp & dòng điện xoay chiều', link: '/eei101/chuong-06' }
          ]
        },
        {
          text: '02 · Bán dẫn, Nguồn & Khuếch đại',
          collapsed: false,
          items: [
            { text: 'Ch. 7 — Chất bán dẫn', link: '/eei101/chuong-07' },
            { text: 'Ch. 8 — Nguồn điện và bộ nguồn', link: '/eei101/chuong-08' },
            { text: 'Ch. 9 — Mạch khuếch đại', link: '/eei101/chuong-09' },
            { text: 'Ch. 10 — Bộ khuếch đại thuật toán', link: '/eei101/chuong-10' },
            { text: 'Ch. 11 — Mạch dao động', link: '/eei101/chuong-11' }
          ]
        },
        {
          text: '03 · Logic, Cảm biến & Truyền tín hiệu',
          collapsed: false,
          items: [
            { text: 'Ch. 12 — Mạch logic', link: '/eei101/chuong-12' },
            { text: 'Ch. 13 — Cảm biến và giao tiếp', link: '/eei101/chuong-13' },
            { text: 'Ch. 14 — Truyền tín hiệu có dây & không dây', link: '/eei101/chuong-14' }
          ]
        }
      ],
      '/mce201/': [
        {
          text: 'MCE201 — Mở đầu',
          items: [
            { text: 'Tổng quan môn MCE201', link: '/mce201/' },
            { text: 'Lời mở đầu (Intro)', link: '/mce201/gioi-thieu' }
          ]
        },
        {
          text: '01 · Hệ thống Đo lường',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Measurement Systems', link: '/mce201/chuong-01' },
            { text: 'Ch. 2 — Instrumentation Elements', link: '/mce201/chuong-02' },
            { text: 'Ch. 3 — Measurement Case Studies', link: '/mce201/chuong-03' }
          ]
        },
        {
          text: '02 · Điều khiển & Chấp hành',
          collapsed: false,
          items: [
            { text: 'Ch. 4 — Control Systems', link: '/mce201/chuong-04' },
            { text: 'Ch. 5 — Process Controllers (PID)', link: '/mce201/chuong-05' },
            { text: 'Ch. 6 — Correction Elements', link: '/mce201/chuong-06' }
          ]
        },
        {
          text: '03 · Mô hình hóa & Đáp ứng',
          collapsed: false,
          items: [
            { text: 'Ch. 8 — System Models', link: '/mce201/chuong-08' },
            { text: 'Ch. 9 — Transfer Function', link: '/mce201/chuong-09' },
            { text: 'Ch. 10 — System Response', link: '/mce201/chuong-10' },
            { text: 'Ch. 11 — Frequency Response', link: '/mce201/chuong-11' },
            { text: 'Ch. 12 — Nyquist Diagrams', link: '/mce201/chuong-12' },
            { text: 'Ch. 13 — Control System Design', link: '/mce201/chuong-13' }
          ]
        }
      ],
      '/dic201/': [
        {
          text: 'DIC201 — Mở đầu',
          items: [
            { text: 'Tổng quan môn DIC201', link: '/dic201/' },
            { text: 'Lời mở đầu (Intro)', link: '/dic201/gioi-thieu' }
          ]
        },
        {
          text: '01 · Hệ đếm, Logic & Mạch Tổ hợp',
          collapsed: false,
          items: [
            { text: 'Ch. 2 — Hệ thống số & Phần bù 2', link: '/dic201/chuong-02' },
            { text: 'Ch. 3 — Cổng Logic & PLD', link: '/dic201/chuong-03' },
            { text: 'Ch. 4 — Đại số Boolean & K-Map', link: '/dic201/chuong-04' },
            { text: 'Ch. 5 — Phân tích Mạch Tổ hợp', link: '/dic201/chuong-05' },
            { text: 'Ch. 6 — Các Mạch Tổ hợp Cơ bản', link: '/dic201/chuong-06' }
          ]
        },
        {
          text: '02 · Mạch Tuần tự & Khả trình',
          collapsed: false,
          items: [
            { text: 'Ch. 7 — Latch, Flip-Flop & Oneshot', link: '/dic201/chuong-07' },
            { text: 'Ch. 8 — Thanh ghi Dịch (Shift Register)', link: '/dic201/chuong-08' },
            { text: 'Ch. 9 — Bộ đếm (Counters)', link: '/dic201/chuong-09' },
            { text: 'Ch. 10 — Logic Khả trình (CPLD/FPGA)', link: '/dic201/chuong-10' }
          ]
        },
        {
          text: '03 · Bộ nhớ, ADC/DAC, MCU & CMOS',
          collapsed: false,
          items: [
            { text: 'Ch. 11 — Bộ nhớ Bán dẫn (RAM/ROM/Flash)', link: '/dic201/chuong-11' },
            { text: 'Ch. 12 — Chuyển đổi Tín hiệu (ADC/DAC)', link: '/dic201/chuong-12' },
            { text: 'Ch. 13 — Truyền Dữ liệu (Data Trans.)', link: '/dic201/chuong-13' },
            { text: 'Ch. 14 — Hệ thống Máy tính & MCU/SoC', link: '/dic201/chuong-14' },
            { text: 'Ch. 15 — Công nghệ IC (CMOS / TTL)', link: '/dic201/chuong-15' }
          ]
        }
      ],
      '/aee301/': [
        {
          text: 'AEE301 — Mở đầu',
          items: [
            { text: 'Tổng quan môn AEE301', link: '/aee301/' }
          ]
        },
        {
          text: '01 · Nền tảng, Mạng CAN & Nguồn',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Electrical & Electronic Principles', link: '/aee301/chuong-01' },
            { text: 'Ch. 2 — Tools & Equipment (DSO/J2534)', link: '/aee301/chuong-02' },
            { text: 'Ch. 3 — Electrical Systems & CAN Bus', link: '/aee301/chuong-03' },
            { text: 'Ch. 4 — Batteries & BMS', link: '/aee301/chuong-04' },
            { text: 'Ch. 5 — Charging Systems', link: '/aee301/chuong-05' }
          ]
        },
        {
          text: '02 · Hệ thống Động cơ & EMS',
          collapsed: false,
          items: [
            { text: 'Ch. 6 — Starting Systems', link: '/aee301/chuong-06' },
            { text: 'Ch. 7 — Ignition Systems', link: '/aee301/chuong-07' },
            { text: 'Ch. 8 — Fuel Control', link: '/aee301/chuong-08' },
            { text: 'Ch. 9 — Engine Management', link: '/aee301/chuong-09' }
          ]
        },
        {
          text: '03 · Chiếu sáng, Phụ trợ & HVAC',
          collapsed: false,
          items: [
            { text: 'Ch. 10 — Lighting Systems', link: '/aee301/chuong-10' },
            { text: 'Ch. 11 — Auxiliary Systems', link: '/aee301/chuong-11' },
            { text: 'Ch. 12 — Instrumentation & GPS/HUD', link: '/aee301/chuong-12' },
            { text: 'Ch. 13 — HVAC & EV Heat Pump', link: '/aee301/chuong-13' }
          ]
        },
        {
          text: '04 · Điện Gầm & An toàn SRS/ADAS',
          collapsed: false,
          items: [
            { text: 'Ch. 14 — Chassis Electrical (ABS/ESP)', link: '/aee301/chuong-14' },
            { text: 'Ch. 15 — Comfort & Safety (SRS/ADAS)', link: '/aee301/chuong-15' }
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
