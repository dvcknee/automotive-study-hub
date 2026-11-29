---
layout: page
title: EBS311 — Advanced Embedded Systems
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · CORE & CMSIS',
    title: 'Kiến trúc CPU, CMSIS & Ngắt nâng cao',
    sub: 'Chương 1 – 5 · Embedded SW, Cortex-M, CMSIS, Advanced GPIO & Exceptions',
    chapters: [
      { num: '01', name: 'Embedded System & Embedded Software', link: '/ebs311/chuong-01' },
      { num: '02', name: 'ARM Cortex-M CPU for Embedded Systems', link: '/ebs311/chuong-02' },
      { num: '03', name: 'CMSIS — Common Microcontroller Software Interface', link: '/ebs311/chuong-03' },
      { num: '04', name: 'Advanced GPIO & Peripheral I/O on S32K144', link: '/ebs311/chuong-04' },
      { num: '05', name: 'Exception and Interrupt Handling Mechanism', link: '/ebs311/chuong-05' }
    ]
  },
  {
    code: 'MODULE_02 · ADC, TIMER & SERIAL',
    title: 'ADC, RTC & Giao tiếp Nối tiếp',
    sub: 'Chương 6 – 10 · ADC, Timer/RTC, LPI2C, LPUART/RS-232 & LPSPI',
    chapters: [
      { num: '06', name: 'Analog-to-Digital Converter (ADC Peripheral)', link: '/ebs311/chuong-06' },
      { num: '07', name: 'Timer & Real-Time Clock (RTC) Modules', link: '/ebs311/chuong-07' },
      { num: '08', name: 'Inter-Integrated Circuit (I2C / LPI2C)', link: '/ebs311/chuong-08' },
      { num: '09', name: 'UART / RS-232 & LPUART on S32K144', link: '/ebs311/chuong-09' },
      { num: '10', name: 'Serial Peripheral Interface (SPI / LPSPI)', link: '/ebs311/chuong-10' }
    ]
  },
  {
    code: 'MODULE_03 · CAN & FREERTOS',
    title: 'Mạng CAN Ô tô & Hệ điều hành Thời gian thực',
    sub: 'Chương 11 – 12 · FlexCAN (CAN FD / PNM / Rx FIFO) & FreeRTOS Task Scheduling',
    chapters: [
      { num: '11', name: 'Controller Area Network (CAN / FlexCAN)', link: '/ebs311/chuong-11' },
      { num: '12', name: 'RTOS Fundamentals & FreeRTOS Task Scheduling', link: '/ebs311/chuong-12' }
    ]
  }
]
</script>

<SubjectLanding
  pill="EBS311 · FLEXCAN & FREERTOS · MENTOR AUDITED"
  titlePrefix="Advanced"
  titleHighlight="Embedded"
  titleSuffix="Systems (S32K144)"
  desc="Trọn bộ 12 chương Hệ thống Nhúng Nâng cao từ CMSIS, ADC, I2C, UART, SPI đến mạng truyền thông ô tô FlexCAN (CAN FD/PNM) và lập lịch thời gian thực FreeRTOS — kèm 60 câu MCQ chuẩn Final Exam."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/ebs311/chuong-01"
  secondaryCta="FlexCAN & RTOS (Ch. 11–12)"
  secondaryLink="/ebs311/chuong-11"
  bg="#07110e"
  cardBg="rgba(13, 28, 23, 0.82)"
  primary="#10b981"
  secondary="#38bdf8"
  diagramHead="FREERTOS · PREEMPTIVE SCHEDULER"
  diagramTag="DETERMINISTIC RT"
  diagramFootLeft="12 CHAPTERS · 100% AUDITED"
  diagramFootRight="60 FE MCQS INCLUDED"
  diagramType="ebs311"
  :blocks="blocks"
/>
