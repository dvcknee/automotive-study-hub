export interface SubjectMeta {
  code: string
  semester: 'Kỳ 1' | 'Kỳ 3' | 'Kỳ 4' | 'Kỳ 5'
  name: string
  shortName: string
  summary: string
  stats: string
  badge: string
  href: string
  accent: string
}

export const subjects: SubjectMeta[] = [
  {
    code: 'ASI101',
    semester: 'Kỳ 1',
    name: 'Introduction to Automotive System',
    shortName: 'Automotive Systems',
    summary: 'Động cơ, truyền lực, khung gầm, phanh, hybrid, xe tự hành và chuẩn Classic AUTOSAR.',
    stats: '18 chương · Phụ lục công thức',
    badge: 'Theory',
    href: '/asi101/',
    accent: '#FBD784'
  },
  {
    code: 'EEI101',
    semester: 'Kỳ 1',
    name: 'Electrical & Electronics Engineering',
    shortName: 'Electrical & Electronics',
    summary: 'Cơ sở điện học, đo kiểm DMM/Oscilloscope, mạch DC/AC, bán dẫn, Op-Amp, logic và cảm biến.',
    stats: '14 chương',
    badge: 'Theory',
    href: '/eei101/',
    accent: '#38BDF8'
  },
  {
    code: 'DIC201',
    semester: 'Kỳ 3',
    name: 'Digital Circuits',
    shortName: 'Digital Circuits',
    summary: 'Hệ đếm, đại số Boolean, K-Map, mạch tổ hợp, Flip-Flop, bộ đếm, FPGA, bộ nhớ & ADC/DAC.',
    stats: '14 chương · Slide Dual-View',
    badge: 'Dual-View',
    href: '/dic201/',
    accent: '#818CF8'
  },
  {
    code: 'EBS211',
    semester: 'Kỳ 3',
    name: 'Embedded Systems',
    shortName: 'Embedded Systems',
    summary: 'Kiến trúc ARM Cortex-M4, tổ chức bộ nhớ & xung nhịp S32K144, GPIO, Timer/PWM, NVIC và Debug.',
    stats: '9 chương · 45 MCQ',
    badge: 'Mentor Audited',
    href: '/ebs211/',
    accent: '#F43F5E'
  },
  {
    code: 'MCE201',
    semester: 'Kỳ 4',
    name: 'Measurement & Control Engineering',
    shortName: 'Measurement & Control',
    summary: 'Hệ thống đo lường, vòng điều khiển kín PID, hàm truyền G(s), đáp ứng tần số & giản đồ Nyquist.',
    stats: '12 chương · Swiss Editorial',
    badge: 'Theory',
    href: '/mce201/',
    accent: '#EA580C'
  },
  {
    code: 'EBS311',
    semester: 'Kỳ 4',
    name: 'Advanced Embedded Systems',
    shortName: 'Advanced Embedded',
    summary: 'Chuẩn CMSIS, ADC, RTC, các chuẩn truyền thông LPI2C/LPUART/LPSPI, FlexCAN (CAN FD) và FreeRTOS.',
    stats: '12 chương · 60 MCQ',
    badge: 'Mentor Audited',
    href: '/ebs311/',
    accent: '#10B981'
  },
  {
    code: 'MSA201',
    semester: 'Kỳ 4',
    name: 'Modeling & Simulation for Automotive Systems',
    shortName: 'Modeling & Simulation',
    summary: 'Động học hệ nhiều vật MBS, treo 3D, lốp Pacejka/HSRI, Single/Twin Track & xe nguyên chiếc FASIM_C++.',
    stats: '13 chương · 65 MCQ',
    badge: 'Mentor Audited',
    href: '/msa201/',
    accent: '#3B82F6'
  },
  {
    code: 'AEE301',
    semester: 'Kỳ 5',
    name: 'Automotive Electricity & Electronics',
    shortName: 'Automotive Electricity',
    summary: 'Hệ thống điện ô tô, CAN Bus, ắc quy/BMS, đánh lửa, phun nhiên liệu EMS, HVAC, ABS/ESP & ADAS.',
    stats: '15 chương · 75 MCQ',
    badge: 'Mentor Audited',
    href: '/aee301/',
    accent: '#F59E0B'
  },
  {
    code: 'PEB301',
    semester: 'Kỳ 5',
    name: 'Practice of Embedded System',
    shortName: 'Practice of Embedded',
    summary: 'Thực hành thanh ghi S32K144 trên board MaaZEDU: GPIO, NVIC, ADC0, LPIT0, LPI2C0, LPUART1 & 4 đồ án.',
    stats: '7 module · 35 MCQ',
    badge: 'Mentor Audited',
    href: '/peb301/',
    accent: '#06B6D4'
  },
  {
    code: 'LOS201',
    semester: 'Kỳ 5',
    name: 'Linux & Open Source Platform',
    shortName: 'Linux & Open Source',
    summary: 'Embedded Linux từ U-Boot, Device Tree, Kernel, VFS/MTD/UBIFS, BusyBox, Yocto Project đến PREEMPT_RT.',
    stats: '19 chương · 95 MCQ',
    badge: 'Mentor Audited',
    href: '/los201/',
    accent: '#84CC16'
  },
  {
    code: 'DGT302',
    semester: 'Kỳ 5',
    name: 'Digital Signal Processing',
    shortName: 'Digital Signal Processing',
    summary: 'Tín hiệu rời rạc, LTI, biến đổi z, DTFT, lấy mẫu, DFT, Radix-2 FFT, thiết kế lọc FIR/IIR & lọc Wiener.',
    stats: '12 chương · 60 MCQ',
    badge: 'Mentor Audited',
    href: '/dgt302/',
    accent: '#EC4899'
  }
]
