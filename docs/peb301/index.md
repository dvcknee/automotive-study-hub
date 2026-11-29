---
layout: page
title: PEB301 — Practice of Embedded System
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · GPIO, NVIC, ADC & LPIT',
    title: 'Thực hành Thanh ghi Cốt lõi trên MaaZEDU',
    sub: 'Module 1 – 4 · S32DS/J-Link, Active-Low LED, NVIC Preemption, ADC0 12-bit & LPIT0',
    chapters: [
      { num: '01', name: 'S32K144 EVB / MaaZEDU Setup & GPIO Control', link: '/peb301/chuong-01' },
      { num: '02', name: 'Interrupt Priority, NVIC & Logic Analyzer Demo', link: '/peb301/chuong-02' },
      { num: '03', name: 'ADC0 Initialization, Channel Config & Conversion', link: '/peb301/chuong-03' },
      { num: '04', name: 'LPIT0 Periodic Mode, Delay & LED Toggling', link: '/peb301/chuong-04' }
    ]
  },
  {
    code: 'MODULE_02 · I2C, UART & 4 MINI-PROJECTS',
    title: 'Truyền thông Ngoại vi & Tổng hợp 4 Assignment',
    sub: 'Module 5 – 7 · LPI2C0 Master/Slave, LPUART1 CLI Operator & 4 Đồ án thực hành',
    chapters: [
      { num: '05', name: 'LPI2C0 Master/Slave Enable, Reset & Slave IRQ', link: '/peb301/chuong-05' },
      { num: '06', name: 'LPUART1 Baud Rate, Polling/IRQ, DeInit & Operator', link: '/peb301/chuong-06' },
      { num: '07', name: 'Tổng hợp 4 Mini-Project Thực hành (Assignments 1–4)', link: '/peb301/chuong-07' }
    ]
  }
]
</script>

<SubjectLanding
  pill="PEB301 · MAAZEDU & S32K144 EVB LAB · MENTOR AUDITED"
  titlePrefix="Practice of"
  titleHighlight="Embedded"
  titleSuffix="System (Hands-on)"
  desc="Tổng hợp trọn vẹn 21 tài liệu thực hành (6 Module Lab + 4 Mini-Project Assignments) trên bo mạch MaaZEDU / S32K144 EVB — đã kiểm duyệt từng bit thanh ghi, chỉ số PCR và 35 câu MCQ chuẩn FE."
  primaryCta="Bắt đầu Module 1"
  primaryLink="/peb301/chuong-01"
  secondaryCta="4 Mini-Projects (Module 7)"
  secondaryLink="/peb301/chuong-07"
  bg="#081316"
  cardBg="rgba(15, 31, 36, 0.82)"
  primary="#06b6d4"
  secondary="#f97316"
  diagramHead="MAAZEDU BOARD · 4 PERIPHERAL LABS"
  diagramTag="REGISTER-LEVEL C"
  diagramFootLeft="7 MODULES · 21 LAB SOURCES"
  diagramFootRight="35 FE MCQS INCLUDED"
  diagramType="peb301"
  :blocks="blocks"
/>
