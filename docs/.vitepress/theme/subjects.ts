export interface SubjectMeta {
  code: string
  semester: 'Kỳ 1' | 'Kỳ 3' | 'Kỳ 4' | 'Kỳ 5' | 'Kỳ 6'
  name: string
  shortName: string
  body: string
  stats: string
  badge: string
  href: string
  accent: string
  image?: string
  alt?: string
  highlights: string[]
}

export const subjects: SubjectMeta[] = [
  {
    code: 'ASI101',
    semester: 'Kỳ 1',
    name: 'Introduction to Automotive System',
    shortName: 'Automotive Systems',
    body: 'Hệ thống hóa trọn bộ 18 chương lý thuyết từ nền tảng cơ khí (động cơ, ly hợp, hộp số, trục truyền động) đến khung gầm, phanh, xe hybrid, xe tự hành và chuẩn Classic AUTOSAR. Mỗi chương tách rõ mục tiêu, ý cốt lõi, lỗi hay nhầm và câu hỏi ôn tập.',
    stats: '18 chương · Phụ lục công thức',
    badge: 'Theory',
    href: '/asi101/',
    accent: '#FBD784',
    image: '/images/sec-01.jpg',
    alt: 'Động cơ và hệ thống truyền lực ô tô',
    highlights: ['Powertrain & Chassis', 'Hybrid & ADAS', 'Classic AUTOSAR']
  },
  {
    code: 'EEI101',
    semester: 'Kỳ 1',
    name: 'Electrical & Electronics Engineering',
    shortName: 'Electrical & Electronics',
    body: 'Trọn bộ 14 chương Điện – Điện tử nền tảng cho kỹ sư ô tô: Cơ sở điện học, Thiết bị đo (DMM/Oscilloscope), Mạch DC/AC, Bán dẫn, Bộ nguồn, Op-Amp, Mạch Logic, Cảm biến và Truyền tín hiệu có dây & không dây.',
    stats: '14 chương',
    badge: 'Theory',
    href: '/eei101/',
    accent: '#38BDF8',
    image: '/images/sec-02.jpg',
    alt: 'Mạch điện và phần cứng kỹ thuật ô tô',
    highlights: ['DC / AC Circuits', 'Op-Amp & Semiconductors', 'Sensors & Signals']
  },
  {
    code: 'DIC201',
    semester: 'Kỳ 3',
    name: 'Digital Circuits',
    shortName: 'Digital Circuits',
    body: 'Trọn bộ 14 chương Mạch số chế độ Dual-View (Lý thuyết song song Slide gốc): Hệ đếm & Phần bù 2, Đại số Boolean & K-Map, Mạch tổ hợp, Latch/Flip-Flop, Bộ đếm, CPLD/FPGA, Bộ nhớ RAM/ROM/Flash, ADC/DAC và Công nghệ IC CMOS.',
    stats: '14 chương · Dual-View',
    badge: 'Dual-View',
    href: '/dic201/',
    accent: '#818CF8',
    image: '/images/sec-dic201.jpg',
    alt: 'Vi mạch logic số và bo mạch FPGA',
    highlights: ['Boolean & K-Map', 'Flip-Flop & Counters', 'CPLD / FPGA · ADC / DAC']
  },
  {
    code: 'EBS211',
    semester: 'Kỳ 3',
    name: 'Embedded Systems',
    shortName: 'Embedded Systems',
    body: 'Trọn bộ 9 chương Hệ thống Nhúng chuẩn Mentor Audited trên vi điều khiển NXP S32K144 (ARM Cortex-M4F): Tổ chức bộ nhớ Flash/SRAM, hệ thống xung nhịp SCG/PCC, GPIO, Timer/PWM, xử lý ngắt NVIC, Pin Multiplexing và Debug SWD.',
    stats: '9 chương · 45 MCQ',
    badge: 'Mentor Audited',
    href: '/ebs211/',
    accent: '#F43F5E',
    image: '/images/sec-ebs211.jpg',
    alt: 'Bo mạch vi điều khiển nhúng ECU ARM Cortex-M4',
    highlights: ['ARM Cortex-M4F · S32K144', 'Clock SCG/PCC & NVIC', 'GPIO · FTM/PWM · SWD']
  },
  {
    code: 'MCE201',
    semester: 'Kỳ 4',
    name: 'Measurement & Control Engineering',
    shortName: 'Measurement & Control',
    body: 'Hệ thống đo lường, vòng điều khiển kín PID, hàm truyền G(s), đáp ứng thời gian, đáp ứng tần số và giản đồ Nyquist — thiết kế riêng theo phong cách Swiss Editorial (nền giấy ấm Light Mode) giúp đổi gió khi học.',
    stats: '12 chương · Swiss Editorial',
    badge: 'Theory',
    href: '/mce201/',
    accent: '#EA580C',
    image: '/images/sec-03.jpg',
    alt: 'Hệ thống đo lường và điều khiển ô tô',
    highlights: ['PID Control Loops', 'Transfer Function G(s)', 'Nyquist & Frequency']
  },
  {
    code: 'EBS311',
    semester: 'Kỳ 4',
    name: 'Advanced Embedded Systems',
    shortName: 'Advanced Embedded',
    body: 'Trọn bộ 12 chương Hệ thống Nhúng nâng cao (Mentor Audited): Chuẩn CMSIS, ngoại vi ADC/RTC, các giao thức nối tiếp LPI2C, LPUART, LPSPI, mạng ô tô FlexCAN (CAN 2.0 & CAN FD) và lập lịch đa nhiệm thời gian thực FreeRTOS.',
    stats: '12 chương · 60 MCQ',
    badge: 'Mentor Audited',
    href: '/ebs311/',
    accent: '#10B981',
    image: '/images/sec-ebs311.jpg',
    alt: 'Mô-đun ECU ô tô và dây mạng truyền thông CAN Bus',
    highlights: ['CMSIS & Exceptions', 'LPI2C · LPUART · LPSPI', 'FlexCAN (FD) & FreeRTOS']
  },
  {
    code: 'MSA201',
    semester: 'Kỳ 4',
    name: 'Modeling & Simulation for Automotive Systems',
    shortName: 'Modeling & Simulation',
    body: 'Trọn bộ 13 chương Mô hình hóa & Mô phỏng Hệ thống Ô tô (Mentor Audited): Động học hệ nhiều vật MBS (Kutzbach-Grübler, Lagrange, d’Alembert), góc Cardan 6 DoF, treo 3D, lốp Pacejka/HSRI, Single/Twin Track và xe nguyên chiếc FASIM_C++.',
    stats: '13 chương · 65 MCQ',
    badge: 'Mentor Audited',
    href: '/msa201/',
    accent: '#3B82F6',
    image: '/images/sec-msa201.jpg',
    alt: 'Hệ thống treo đa liên kết và cụm phanh mô phỏng động lực học ô tô',
    highlights: ['Multibody Dynamics (MBS)', 'Pacejka Tire & Suspensions', 'Single/Twin Track · FASIM_C++']
  },
  {
    code: 'AEE301',
    semester: 'Kỳ 5',
    name: 'Automotive Electricity & Electronics',
    shortName: 'Automotive Electricity',
    body: 'Trọn bộ 15 chương Điện – Điện tử Ô tô (Mentor Audited): Nguyên lý điện tử ô tô, thiết bị đo DSO/J2534, mạng CAN Bus, ắc quy & BMS, máy phát, khởi động, đánh lửa, phun nhiên liệu EMS, chiếu sáng, HVAC/EV Heat Pump, ABS/ESP và SRS/ADAS.',
    stats: '15 chương · 75 MCQ',
    badge: 'Mentor Audited',
    href: '/aee301/',
    accent: '#F59E0B',
    image: '/images/sec-aee301.jpg',
    alt: 'Hệ thống điện tử công suất và quản lý năng lượng BMS trên ô tô',
    highlights: ['CAN Bus · BMS & EMS', 'HVAC & EV Heat Pump', 'ABS / ESP · SRS & ADAS']
  },
  {
    code: 'PEB301',
    semester: 'Kỳ 5',
    name: 'Practice of Embedded System',
    shortName: 'Practice of Embedded',
    body: 'Trọn bộ 7 module thực hành lập trình thanh ghi trực tiếp trên kit MaaZEDU S32K144: cấu hình GPIO/LED, ưu tiên ngắt NVIC, chuyển đổi ADC0 12-bit, định thời LPIT0, giao tiếp LPI2C0 Master/Slave, LPUART1 CLI và 4 đồ án Mini-Projects.',
    stats: '7 module · 35 MCQ',
    badge: 'Mentor Audited',
    href: '/peb301/',
    accent: '#06B6D4',
    image: '/images/sec-peb301.jpg',
    alt: 'Kit thực hành vi điều khiển nhúng với que đo và mạch nạp J-Link',
    highlights: ['MaaZEDU S32K144 EVB', 'Register-Level Drivers', '4 Mini-Project Labs']
  },
  {
    code: 'LOS201',
    semester: 'Kỳ 5',
    name: 'Linux & Open Source Platform',
    shortName: 'Linux & Open Source',
    body: 'Trọn bộ 19 chương Embedded Linux (Mentor Audited): Kiến trúc vi xử lý, U-Boot, Device Tree (.dtb), Linux Kernel, Device Driver, hệ thống tệp VFS/MTD/UBIFS, BusyBox, Yocto Project (BitBake), tiến trình/IPC, KGDB và Linux thời gian thực PREEMPT_RT.',
    stats: '19 chương · 95 MCQ',
    badge: 'Mentor Audited',
    href: '/los201/',
    accent: '#84CC16',
    image: '/images/sec-los201.jpg',
    alt: 'Bộ điều khiển trung tâm SoC chạy Embedded Linux trên ô tô',
    highlights: ['U-Boot · Kernel · Device Tree', 'VFS / MTD / UBIFS · Yocto', 'IPC · KGDB · PREEMPT_RT']
  },
  {
    code: 'DGT302',
    semester: 'Kỳ 5',
    name: 'Digital Signal Processing',
    shortName: 'Digital Signal Processing',
    body: 'Trọn bộ 12 chương Xử lý Tín hiệu Số chuẩn giáo trình Proakis & Manolakis (Mentor Audited): Lấy mẫu Nyquist & Aliasing, hệ LTI & tích chập, biến đổi z & miền hội tụ ROC, DTFT, DFT/OLS-OLA, Radix-2 FFT, thiết kế lọc FIR/IIR, Multirate và lọc Wiener.',
    stats: '12 chương · 60 MCQ',
    badge: 'Mentor Audited',
    href: '/dgt302/',
    accent: '#EC4899',
    image: '/images/sec-dgt302.jpg',
    alt: 'Cảm biến radar/LiDAR ô tô và tín hiệu quang học xử lý số DSP',
    highlights: ['LTI · z-Transform & ROC', 'DFT & Radix-2 FFT', 'FIR / IIR · Multirate · Wiener']
  },
  {
    code: 'FSD201',
    semester: 'Kỳ 5',
    name: 'Fundamentals of Self-Driving Cars',
    shortName: 'Self-Driving Cars',
    body: 'Bộ tài liệu nền tảng xây dựng từ nguồn kiểm chứng Tier 1–2 (Autoware Foundation Architecture v1 & Algorithms for Automated Driving) trong thời gian chờ FLM công bố slide chính thức: Kiến trúc Sense–Plan–Act, LiDAR/Camera/Radar & Lane Detection (IPM), định vị NDT/EKF & Lanelet2, Behavior/Motion Planning, Bicycle Model, Pure Pursuit, PID và tích hợp ROS 2 Drive-by-Wire.',
    stats: '6 chương · 30 MCQ',
    badge: 'Reference Pack',
    href: '/fsd201/',
    accent: '#14B8A6',
    image: '/images/sec-fsd201.jpg',
    alt: 'Cụm cảm biến LiDAR và đa camera nhận thức trên mui xe tự hành',
    highlights: ['Autoware v1 · Sense-Plan-Act', 'NDT/EKF · Lanelet2 · Planning', 'Bicycle · Pure Pursuit · PID']
  },
  {
    code: 'ATS301',
    semester: 'Kỳ 6',
    name: 'AUTOSAR Design and Modeling',
    shortName: 'AUTOSAR Design & Modeling',
    body: 'Trọn bộ 4 học phần Classic AUTOSAR (Sessions 1–60) kèm bộ Constructive Questions: Kiến trúc 3 lớp ASW/RTE/BSW/MCAL, mô hình hóa SWC/VFB/ARXML, lập lịch đa nhiệm OSEK/AUTOSAR OS (RMS, ISR CAT1/2, PCP), chẩn đoán UDS ISO 14229 (DCM/DEM/FiM), bộ nhớ NvM/FEE và tích hợp hệ thống ECU.',
    stats: '5 phần (S1–60 + CQ) · 25 MCQ',
    badge: 'Reviewed',
    href: '/ats301/',
    accent: '#8B5CF6',
    image: '/images/sec-ats301.jpg',
    alt: 'Kiến trúc bộ điều khiển điện tử ECU chuẩn Classic AUTOSAR',
    highlights: ['ASW / RTE / BSW / MCAL', 'AUTOSAR OS · RMS & PCP', 'UDS (DCM/DEM) · NvM/FEE']
  }
]
