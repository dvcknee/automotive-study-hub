---
layout: page
title: DGT302 — Digital Signal Processing
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · SIGNALS, LTI & Z-TRANSFORM',
    title: 'Tín hiệu Rời rạc, Hệ LTI & Biến đổi z',
    sub: 'Chương 1 – 4 · Nyquist/Aliasing, Convolution/LCCDE, z-Transform/ROC & DTFT',
    chapters: [
      { num: '01', name: 'Introduction to DSP, Nyquist & Aliasing', link: '/dgt302/chuong-01' },
      { num: '02', name: 'Discrete-Time Signals, LTI Convolution & LCCDE', link: '/dgt302/chuong-02' },
      { num: '03', name: 'The z-Transform & LTI System Analysis', link: '/dgt302/chuong-03' },
      { num: '04', name: 'Frequency Analysis of Signals (CTFS/CTFT/DTFT)', link: '/dgt302/chuong-04' }
    ]
  },
  {
    code: 'MODULE_02 · FREQUENCY, SAMPLING, DFT & FFT',
    title: 'Phân tích Tần số, Lấy mẫu, DFT & Radix-2 FFT',
    sub: 'Chương 5 – 8 · Eigenfunction/Notch, Reconstruction/Oversampling, DFT & DIT/DIF FFT',
    chapters: [
      { num: '05', name: 'Frequency Domain Analysis of LTI Systems', link: '/dgt302/chuong-05' },
      { num: '06', name: 'Sampling, Reconstruction & Oversampling', link: '/dgt302/chuong-06' },
      { num: '07', name: 'The Discrete Fourier Transform (DFT & OLS/OLA)', link: '/dgt302/chuong-07' },
      { num: '08', name: 'Efficient Computation of the DFT (Radix-2 FFT)', link: '/dgt302/chuong-08' }
    ]
  },
  {
    code: 'MODULE_03 · FILTERS, MULTIRATE & OPTIMUM',
    title: 'Thực thi Hệ thống, Thiết kế Bộ lọc, Multirate & Lọc Tối ưu',
    sub: 'Chương 9 – 13 · FIR/IIR Structures, Window/Bilinear Design, Multirate & Wiener/LPC',
    chapters: [
      { num: '09', name: 'Implementation of Discrete-Time Systems', link: '/dgt302/chuong-09' },
      { num: '10', name: 'Design of Digital Filters (FIR & IIR)', link: '/dgt302/chuong-10' },
      { num: '11', name: 'Multirate Digital Signal Processing', link: '/dgt302/chuong-11' },
      { num: '13', name: 'Linear Prediction & Optimum Linear Filters', link: '/dgt302/chuong-13' }
    ]
  }
]
</script>

<SubjectLanding
  pill="DGT302 · PROAKIS & MANOLAKIS 5TH ED. · MENTOR AUDITED"
  titlePrefix="Digital"
  titleHighlight="Signal"
  titleSuffix="Processing (DSP)"
  desc="Trọn bộ 12 chương Xử lý Tín hiệu Số chuẩn giáo trình Proakis & Manolakis — đầy đủ công thức LaTeX MathJax, bài tập tính toán từng bước đã kiểm chứng, bẫy thi và 60 câu MCQ chuẩn FE FPTU."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/dgt302/chuong-01"
  secondaryCta="DFT & Radix-2 FFT (Ch. 7–8)"
  secondaryLink="/dgt302/chuong-07"
  bg="#0b0915"
  cardBg="rgba(20, 16, 38, 0.82)"
  primary="#ec4899"
  secondary="#22d3ee"
  diagramHead="Z-PLANE POLE-ZERO · RADIX-2 FFT"
  diagramTag="MATHJAX LATEX"
  diagramFootLeft="12 CHAPTERS · 100% AUDITED"
  diagramFootRight="60 FE MCQS INCLUDED"
  diagramType="dgt302"
  :blocks="blocks"
/>
