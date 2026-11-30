---
layout: page
title: FSD201 — Fundamentals of Self-Driving Cars
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · SENSE, PERCEPTION & HD MAPS',
    title: 'Kiến trúc Xe tự hành, Cảm biến, Nhận thức & Định vị Bản đồ HD',
    sub: 'Chương 1 – 3 · Autoware v1 Stack, LiDAR/Camera/Radar, Lane Detection (IPM), NDT/EKF & Lanelet2',
    chapters: [
      { num: '01', name: 'Kiến trúc xe tự hành & Giao diện phương tiện (DBW)', link: '/fsd201/chuong-01' },
      { num: '02', name: 'Cảm biến, Nhận thức môi trường & Phát hiện làn đường', link: '/fsd201/chuong-02' },
      { num: '03', name: 'Định vị phương tiện (NDT/EKF) & Bản đồ HD (PCD/Lanelet2)', link: '/fsd201/chuong-03' }
    ]
  },
  {
    code: 'MODULE_02 · PLAN, CONTROL & ROS 2 INTEGRATION',
    title: 'Lập kế hoạch Quỹ đạo, Điều khiển Bicycle/PID/Pure Pursuit & Tích hợp ROS 2',
    sub: 'Chương 4 – 6 · Mission/Behavior/Motion Planning, Kinematic Bicycle, Pure Pursuit, PID & Safety Gate',
    chapters: [
      { num: '04', name: 'Lập kế hoạch tuyến đường, Hành vi & Quỹ đạo chuyển động', link: '/fsd201/chuong-04' },
      { num: '05', name: 'Mô hình hóa xe & Điều khiển (Bicycle Model, Pure Pursuit, PID)', link: '/fsd201/chuong-05' },
      { num: '06', name: 'Tích hợp ROS 2, Vehicle Command Gate, MRM & Drive-by-Wire', link: '/fsd201/chuong-06' }
    ]
  }
]
</script>

<SubjectLanding
  pill="FSD201 · REFERENCE PACK (PRE-SYLLABUS) · AUTOWARE V1"
  titlePrefix="Fundamentals of"
  titleHighlight="Self-Driving"
  titleSuffix="Cars"
  desc="Bộ tài liệu nền tảng xây dựng từ nguồn kiểm chứng Tier 1–2 (Autoware Foundation Architecture v1 & Algorithms for Automated Driving) trong thời gian chờ FLM công bố slide chính thức: Sense–Plan–Act, LiDAR/Perception, NDT/EKF, Lanelet2, Bicycle Model, Pure Pursuit, PID và tích hợp ROS 2 Drive-by-Wire."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/fsd201/chuong-01"
  secondaryCta="Bicycle Model & Pure Pursuit (Ch. 5)"
  secondaryLink="/fsd201/chuong-05"
  bg="#051015"
  cardBg="rgba(11, 28, 36, 0.84)"
  primary="#14b8a6"
  secondary="#38bdf8"
  diagramHead="AUTOWARE V1 · SENSE → PLAN → ACT PIPELINE"
  diagramTag="ROS 2 · TIER 1–2"
  diagramFootLeft="6 CHAPTERS (REFERENCE PACK)"
  diagramFootRight="30 PRACTICE MCQS"
  diagramType="fsd201"
  :blocks="blocks"
/>
