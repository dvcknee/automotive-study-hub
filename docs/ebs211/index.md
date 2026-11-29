---
layout: page
title: EBS211 — Embedded Systems
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · CORE & MEMORY',
    title: 'Kiến trúc ARM Cortex-M4 & Bộ nhớ S32K144',
    sub: 'Chương 1 – 4 · Tổng quan nhúng, Cortex-M4, Flash/SRAM/FlexRAM & Hệ thống Clock',
    chapters: [
      { num: '01', name: 'Introduction to Embedded Systems & S32K144', link: '/ebs211/chuong-01' },
      { num: '02', name: 'ARM Cortex-M4 Architecture', link: '/ebs211/chuong-02' },
      { num: '03', name: 'S32K144 Memory Organization', link: '/ebs211/chuong-03' },
      { num: '04', name: 'S32K144 Clock System Architecture', link: '/ebs211/chuong-04' }
    ]
  },
  {
    code: 'MODULE_02 · PERIPHERALS & DEBUG',
    title: 'Ngoại vi, Ngắt NVIC & Tối ưu hóa ECU',
    sub: 'Chương 5 – 9 · GPIO, Timer/PWM, NVIC, Pin Multiplexing & Debug/Power Optimization',
    chapters: [
      { num: '05', name: 'GPIO and Basic I/O for S32K144', link: '/ebs211/chuong-05' },
      { num: '06', name: 'Timer and PWM for S32K144', link: '/ebs211/chuong-06' },
      { num: '07', name: 'Interrupt Handling & NVIC Configuration', link: '/ebs211/chuong-07' },
      { num: '08', name: 'Pin Configuration & Multiplexing on S32K144', link: '/ebs211/chuong-08' },
      { num: '09', name: 'Debugging & Optimization Techniques (SWD/FSEC/VLPS)', link: '/ebs211/chuong-09' }
    ]
  }
]
</script>

<SubjectLanding
  pill="EBS211 · NXP S32K144 BARE-METAL · MENTOR AUDITED"
  titlePrefix="Embedded"
  titleHighlight="Systems"
  titleSuffix="Architecture & S32K144"
  desc="Trọn bộ 9 chương nền tảng lập trình nhúng Bare-Metal trên vi điều khiển ô tô NXP S32K144 (ARM Cortex-M4F) — kèm sơ đồ thanh ghi, bẫy thi cuối kỳ và 45 câu MCQ chuẩn Final Exam FPTU."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/ebs211/chuong-01"
  secondaryCta="Debug & Power Opt (Ch. 9)"
  secondaryLink="/ebs211/chuong-09"
  bg="#110c10"
  cardBg="rgba(26, 18, 24, 0.82)"
  primary="#f43f5e"
  secondary="#fb923c"
  diagramHead="NXP S32K144 · ARM CORTEX-M4F"
  diagramTag="BARE-METAL REGISTER"
  diagramFootLeft="9 CHAPTERS · 100% AUDITED"
  diagramFootRight="45 FE MCQS INCLUDED"
  diagramType="ebs211"
  :blocks="blocks"
/>
