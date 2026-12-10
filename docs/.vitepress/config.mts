import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  base,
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
    } else if (pageData.relativePath.startsWith('ebs211/')) {
      pageData.frontmatter.pageClass = 'subject-ebs211'
    } else if (pageData.relativePath.startsWith('ebs311/')) {
      pageData.frontmatter.pageClass = 'subject-ebs311'
    } else if (pageData.relativePath.startsWith('peb301/')) {
      pageData.frontmatter.pageClass = 'subject-peb301'
    } else if (pageData.relativePath.startsWith('los201/')) {
      pageData.frontmatter.pageClass = 'subject-los201'
    } else if (pageData.relativePath.startsWith('dgt302/')) {
      pageData.frontmatter.pageClass = 'subject-dgt302'
    } else if (pageData.relativePath.startsWith('msa201/')) {
      pageData.frontmatter.pageClass = 'subject-msa201'
    } else if (pageData.relativePath.startsWith('ats301/')) {
      pageData.frontmatter.pageClass = 'subject-ats301'
    } else if (pageData.relativePath.startsWith('fsd201/')) {
      pageData.frontmatter.pageClass = 'subject-fsd201'
    } else if (pageData.relativePath.startsWith('asi101/')) {
      pageData.frontmatter.pageClass = 'subject-asi101'
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '64x64', href: `${base}favicon.png` }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#0B1D26' }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
    [
      'meta',
      {
        'http-equiv': 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self'; frame-src https://docs.google.com; object-src 'none'; base-uri 'self'; form-action 'none';"
      }
    ],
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
    logo: '/favicon.svg',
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
          { text: 'Kỳ 3 — EBS211 (Embedded Systems)', link: '/ebs211/' },
          { text: 'Kỳ 4 — MCE201 (Measurement & Control)', link: '/mce201/' },
          { text: 'Kỳ 4 — EBS311 (Advanced Embedded)', link: '/ebs311/' },
          { text: 'Kỳ 4 — MSA201 (Modeling & Simulation)', link: '/msa201/' },
          { text: 'Kỳ 5 — AEE301 (Automotive Electricity)', link: '/aee301/' },
          { text: 'Kỳ 5 — PEB301 (Practice of Embedded)', link: '/peb301/' },
          { text: 'Kỳ 5 — LOS201 (Linux & Open Source)', link: '/los201/' },
          { text: 'Kỳ 5 — DGT302 (Digital Signal Processing)', link: '/dgt302/' },
          { text: 'Kỳ 5 — FSD201 (Self-Driving Cars · Ref)', link: '/fsd201/' },
          { text: 'Kỳ 6 — ATS301 (AUTOSAR Design & Modeling)', link: '/ats301/' }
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
      ],
      '/ebs211/': [
        { text: 'EBS211 — Mở đầu', items: [{ text: 'Tổng quan môn EBS211', link: '/ebs211/' }] },
        {
          text: '01 · Cortex-M4, Memory & Clock',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Embedded Systems & S32K144', link: '/ebs211/chuong-01' },
            { text: 'Ch. 2 — ARM Cortex-M4 Architecture', link: '/ebs211/chuong-02' },
            { text: 'Ch. 3 — S32K144 Memory Organization', link: '/ebs211/chuong-03' },
            { text: 'Ch. 4 — S32K144 Clock System', link: '/ebs211/chuong-04' }
          ]
        },
        {
          text: '02 · Peripherals, NVIC & Debug',
          collapsed: false,
          items: [
            { text: 'Ch. 5 — GPIO & Basic I/O', link: '/ebs211/chuong-05' },
            { text: 'Ch. 6 — Timer & PWM', link: '/ebs211/chuong-06' },
            { text: 'Ch. 7 — Interrupt Handling & NVIC', link: '/ebs211/chuong-07' },
            { text: 'Ch. 8 — Pin Config & Multiplexing', link: '/ebs211/chuong-08' },
            { text: 'Ch. 9 — Debugging & Optimization', link: '/ebs211/chuong-09' }
          ]
        }
      ],
      '/ebs311/': [
        { text: 'EBS311 — Mở đầu', items: [{ text: 'Tổng quan môn EBS311', link: '/ebs311/' }] },
        {
          text: '01 · Core, CMSIS & Exceptions',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Embedded Systems & SW', link: '/ebs311/chuong-01' },
            { text: 'Ch. 2 — ARM Cortex-M CPU', link: '/ebs311/chuong-02' },
            { text: 'Ch. 3 — CMSIS Standard', link: '/ebs311/chuong-03' },
            { text: 'Ch. 4 — Advanced GPIO & I/O', link: '/ebs311/chuong-04' },
            { text: 'Ch. 5 — Exceptions & Interrupts', link: '/ebs311/chuong-05' }
          ]
        },
        {
          text: '02 · ADC, RTC & Serial Buses',
          collapsed: false,
          items: [
            { text: 'Ch. 6 — ADC Peripheral', link: '/ebs311/chuong-06' },
            { text: 'Ch. 7 — Timer & RTC Modules', link: '/ebs311/chuong-07' },
            { text: 'Ch. 8 — I2C / LPI2C Peripheral', link: '/ebs311/chuong-08' },
            { text: 'Ch. 9 — UART / RS-232 & LPUART', link: '/ebs311/chuong-09' },
            { text: 'Ch. 10 — SPI / LPSPI Peripheral', link: '/ebs311/chuong-10' }
          ]
        },
        {
          text: '03 · Automotive CAN & FreeRTOS',
          collapsed: false,
          items: [
            { text: 'Ch. 11 — CAN / FlexCAN (CAN FD)', link: '/ebs311/chuong-11' },
            { text: 'Ch. 12 — RTOS & Task Scheduling', link: '/ebs311/chuong-12' }
          ]
        }
      ],
      '/peb301/': [
        { text: 'PEB301 — Mở đầu', items: [{ text: 'Tổng quan môn PEB301', link: '/peb301/' }] },
        {
          text: '01 · MaaZEDU Register Labs',
          collapsed: false,
          items: [
            { text: 'Mod. 1 — S32K144 EVB & GPIO', link: '/peb301/chuong-01' },
            { text: 'Mod. 2 — Interrupt Priority & NVIC', link: '/peb301/chuong-02' },
            { text: 'Mod. 3 — ADC0 Config & Conversion', link: '/peb301/chuong-03' },
            { text: 'Mod. 4 — LPIT0 Delay & LED Toggle', link: '/peb301/chuong-04' }
          ]
        },
        {
          text: '02 · Serial Comms & Assignments',
          collapsed: false,
          items: [
            { text: 'Mod. 5 — LPI2C0 Master & Slave', link: '/peb301/chuong-05' },
            { text: 'Mod. 6 — LPUART1 & CLI Operator', link: '/peb301/chuong-06' },
            { text: 'Mod. 7 — 4 Mini-Project Assignments', link: '/peb301/chuong-07' }
          ]
        }
      ],
      '/los201/': [
        { text: 'LOS201 — Mở đầu', items: [{ text: 'Tổng quan môn LOS201', link: '/los201/' }] },
        {
          text: '01 · Architecture, Kernel & Boot',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Intro to Embedded Linux', link: '/los201/chuong-01' },
            { text: 'Ch. 2 — The Big Picture', link: '/los201/chuong-02' },
            { text: 'Ch. 3 — Processor Basics', link: '/los201/chuong-03' },
            { text: 'Ch. 4 — Linux Kernel', link: '/los201/chuong-04' },
            { text: 'Ch. 5 — Kernel Initialization', link: '/los201/chuong-05' },
            { text: 'Ch. 6 — User Space Init', link: '/los201/chuong-06' },
            { text: 'Ch. 7 — Bootloaders (U-Boot)', link: '/los201/chuong-07' },
            { text: 'Ch. 8 — Device Driver Basics', link: '/los201/chuong-08' }
          ]
        },
        {
          text: '02 · Storage, BusyBox & Yocto',
          collapsed: false,
          items: [
            { text: 'Ch. 9 — File Systems (VFS/UBIFS)', link: '/los201/chuong-09' },
            { text: 'Ch. 10 — MTD Subsystem', link: '/los201/chuong-10' },
            { text: 'Ch. 11 — BusyBox & Runit', link: '/los201/chuong-11' },
            { text: 'Ch. 12 — Embedded Dev Env', link: '/los201/chuong-12' },
            { text: 'Ch. 13 — Open Source Build Systems', link: '/los201/chuong-13' },
            { text: 'Ch. 14 — Yocto Project', link: '/los201/chuong-14' }
          ]
        },
        {
          text: '03 · Runtime, Debug & Real-Time',
          collapsed: false,
          items: [
            { text: 'Ch. 15 — Processes, Threads & IPC', link: '/los201/chuong-15' },
            { text: 'Ch. 16 — Managing Memory', link: '/los201/chuong-16' },
            { text: 'Ch. 17 — Development Tools', link: '/los201/chuong-17' },
            { text: 'Ch. 18 — Kernel Debugging (KGDB)', link: '/los201/chuong-18' },
            { text: 'Ch. 19 — Linux & Real-Time (PREEMPT_RT)', link: '/los201/chuong-19' }
          ]
        }
      ],
      '/dgt302/': [
        { text: 'DGT302 — Mở đầu', items: [{ text: 'Tổng quan môn DGT302', link: '/dgt302/' }] },
        {
          text: '01 · Signals, LTI & z-Transform',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Intro, Nyquist & Aliasing', link: '/dgt302/chuong-01' },
            { text: 'Ch. 2 — Discrete-Time Signals & LTI', link: '/dgt302/chuong-02' },
            { text: 'Ch. 3 — The z-Transform & ROC', link: '/dgt302/chuong-03' },
            { text: 'Ch. 4 — Frequency Analysis (DTFT)', link: '/dgt302/chuong-04' }
          ]
        },
        {
          text: '02 · Frequency, Sampling, DFT & FFT',
          collapsed: false,
          items: [
            { text: 'Ch. 5 — Freq. Analysis of LTI Systems', link: '/dgt302/chuong-05' },
            { text: 'Ch. 6 — Sampling & Reconstruction', link: '/dgt302/chuong-06' },
            { text: 'Ch. 7 — Discrete Fourier Transform (DFT)', link: '/dgt302/chuong-07' },
            { text: 'Ch. 8 — Fast Fourier Transform (FFT)', link: '/dgt302/chuong-08' }
          ]
        },
        {
          text: '03 · Filters, Multirate & Optimum',
          collapsed: false,
          items: [
            { text: 'Ch. 9 — System Implementation', link: '/dgt302/chuong-09' },
            { text: 'Ch. 10 — Design of Digital Filters', link: '/dgt302/chuong-10' },
            { text: 'Ch. 11 — Multirate DSP', link: '/dgt302/chuong-11' },
            { text: 'Ch. 13 — Linear Prediction & Wiener', link: '/dgt302/chuong-13' }
          ]
        }
      ],
      '/msa201/': [
        { text: 'MSA201 — Mở đầu', items: [{ text: 'Tổng quan môn MSA201', link: '/msa201/' }] },
        {
          text: '01 · Fundamentals & MBS Dynamics',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Intro to Vehicle Modeling', link: '/msa201/chuong-01' },
            { text: 'Ch. 2 — Mathematics & Kinematics', link: '/msa201/chuong-02' },
            { text: 'Ch. 3 — Kinematics of MBS', link: '/msa201/chuong-03' },
            { text: 'Ch. 4 — Equations of Motion (MBS)', link: '/msa201/chuong-04' }
          ]
        },
        {
          text: '02 · Subsystems, Tire & Forces',
          collapsed: false,
          items: [
            { text: 'Ch. 5 — Vehicle Body Kinematics/Dynamics', link: '/msa201/chuong-05' },
            { text: 'Ch. 6 — Wheel Suspensions Modeling', link: '/msa201/chuong-06' },
            { text: 'Ch. 7 — Road-Tire-Contact (Pacejka)', link: '/msa201/chuong-07' },
            { text: 'Ch. 8 — Drivetrain Modeling (ICE/CV)', link: '/msa201/chuong-08' },
            { text: 'Ch. 9 — Force Components', link: '/msa201/chuong-09' }
          ]
        },
        {
          text: '03 · Complete Vehicle Models',
          collapsed: false,
          items: [
            { text: 'Ch. 10 — Single Track Models', link: '/msa201/chuong-10' },
            { text: 'Ch. 11 — Twin Track Models (14 DoF)', link: '/msa201/chuong-11' },
            { text: 'Ch. 12 — 3D Complete Vehicle Models', link: '/msa201/chuong-12' },
            { text: 'Ch. 13 — Complex Complete Vehicle', link: '/msa201/chuong-13' }
          ]
        }
      ],
      '/ats301/': [
        { text: 'ATS301 — Mở đầu', items: [{ text: 'Tổng quan môn ATS301', link: '/ats301/' }] },
        {
          text: '01 · Architecture & RTOS',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Classic AUTOSAR & SWC (S1–15)', link: '/ats301/chuong-01' },
            { text: 'Ch. 2 — RTOS & Multitasking (S16–36)', link: '/ats301/chuong-02' }
          ]
        },
        {
          text: '02 · Diagnostics, NvM & Integration',
          collapsed: false,
          items: [
            { text: 'Ch. 3 — Diagnostics & NvM Stack (S37–50)', link: '/ats301/chuong-03' },
            { text: 'Ch. 4 — System Integration (S51–60)', link: '/ats301/chuong-04' },
            { text: 'Ch. 5 — Constructive Questions & Review', link: '/ats301/chuong-05' }
          ]
        }
      ],
      '/fsd201/': [
        { text: 'FSD201 — Mở đầu', items: [{ text: 'Tổng quan môn FSD201', link: '/fsd201/' }] },
        {
          text: '01 · Sense, Perception & HD Maps',
          collapsed: false,
          items: [
            { text: 'Ch. 1 — Architecture & Vehicle Interface', link: '/fsd201/chuong-01' },
            { text: 'Ch. 2 — Sensing, Perception & Lane Detection', link: '/fsd201/chuong-02' },
            { text: 'Ch. 3 — Localization (NDT/EKF) & HD Maps', link: '/fsd201/chuong-03' }
          ]
        },
        {
          text: '02 · Plan, Control & ROS 2 DBW',
          collapsed: false,
          items: [
            { text: 'Ch. 4 — Mission, Behavior & Motion Planning', link: '/fsd201/chuong-04' },
            { text: 'Ch. 5 — Bicycle Model, Pure Pursuit & PID', link: '/fsd201/chuong-05' },
            { text: 'Ch. 6 — ROS 2 Integration, Gate & DBW', link: '/fsd201/chuong-06' }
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
