---
layout: page
title: ATS301 — AUTOSAR Design and Modeling
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'PART_01 & 02 · CLASSIC AUTOSAR & RTOS MULTITASKING',
    title: 'Kiến trúc Classic AUTOSAR, SWC/RTE & Thiết kế Đa nhiệm RTOS',
    sub: 'Sessions 1 – 36 · 3-Layer Stack, VFB/ARXML, OSEK/AUTOSAR OS, RMS, ISR CAT1/2 & Priority Ceiling',
    chapters: [
      { num: '01', name: 'Classic AUTOSAR Architecture & SWC Modeling (S1–15)', link: '/ats301/chuong-01' },
      { num: '02', name: 'RTOS & Multitasking Design in AUTOSAR (S16–36)', link: '/ats301/chuong-02' }
    ]
  },
  {
    code: 'PART_03 & 04 · DIAGNOSTICS, NVM & SYSTEM INTEGRATION',
    title: 'Chẩn đoán UDS/DEM/DCM, Quản lý Bộ nhớ NvM & Tích hợp Hệ thống ECU',
    sub: 'Sessions 37 – 60 · ISO 14229 SID/NRC, DTC/Freeze Frame, NvM/FEE/EA, Security 0x27 & Non-Interference',
    chapters: [
      { num: '03', name: 'Diagnostics & Memory Management (S37–50)', link: '/ats301/chuong-03' },
      { num: '04', name: 'Advanced Diagnostics & System Integration (S51–60)', link: '/ats301/chuong-04' },
      { num: '05', name: 'Constructive Questions (CQ) & Exam Review', link: '/ats301/chuong-05' }
    ]
  }
]
</script>

<SubjectLanding
  pill="ATS301 · CLASSIC AUTOSAR · SESSIONS 1–60 · AUDITED"
  titlePrefix="AUTOSAR"
  titleHighlight="Design &"
  titleSuffix="Modeling"
  desc="Trọn bộ 4 học phần Classic AUTOSAR (Sessions 1–60) + bộ Constructive Questions: Kiến trúc ASW/RTE/BSW/MCAL, lập lịch RTOS/OSEK, chẩn đoán UDS ISO 14229 (DCM/DEM/FiM), bộ nhớ bền vững NvM/FEE và tích hợp ECU hoàn chỉnh."
  primaryCta="Bắt đầu Phần 1"
  primaryLink="/ats301/chuong-01"
  secondaryCta="Chẩn đoán UDS & NvM (Phần 3)"
  secondaryLink="/ats301/chuong-03"
  bg="#0d0a1a"
  cardBg="rgba(22, 17, 43, 0.84)"
  primary="#8b5cf6"
  secondary="#f59e0b"
  diagramHead="CLASSIC AUTOSAR · ASW / RTE / BSW / MCAL"
  diagramTag="ISO 14229 · OSEK"
  diagramFootLeft="5 CHAPTERS (S1–60 + CQ)"
  diagramFootRight="25 FE MCQS INCLUDED"
  diagramType="ats301"
  :blocks="blocks"
/>
