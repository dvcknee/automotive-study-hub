---
layout: page
title: MSA201 — Modeling and Simulation for Automotive Systems
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · FUNDAMENTALS & MULTIBODY DYNAMICS',
    title: 'Nền tảng Toán học, Động học & Động lực học Hệ Nhiều Vật (MBS)',
    sub: 'Chương 1 – 4 · V-Model/MBS, Ma trận Quay, Kutzbach-Grübler, Lagrange, d’Alembert & Kinematic Differentials',
    chapters: [
      { num: '01', name: 'Introduction to Vehicle Modeling & Simulation', link: '/msa201/chuong-01' },
      { num: '02', name: 'Fundamentals of Mathematics and Kinematics', link: '/msa201/chuong-02' },
      { num: '03', name: 'Kinematics of Multibody Systems (Kutzbach & Jacobian)', link: '/msa201/chuong-03' },
      { num: '04', name: 'Equations of Motion of Complex Multibody Systems', link: '/msa201/chuong-04' }
    ]
  },
  {
    code: 'MODULE_02 · VEHICLE SUBSYSTEMS & FORCES',
    title: 'Thân xe, Hệ thống Treo, Lốp Pacejka, Truyền lực & Lực Chủ động',
    sub: 'Chương 5 – 9 · Cardan 6 DoF, MacPherson/5-Link, Pacejka/Kamm, ICE Fourier, Hydrolager & Anti-Roll Bar',
    chapters: [
      { num: '05', name: 'Kinematics and Dynamics of the Vehicle Body', link: '/msa201/chuong-05' },
      { num: '06', name: 'Modeling and Analysis of Wheel Suspensions', link: '/msa201/chuong-06' },
      { num: '07', name: 'Modeling of the Road - Tire - Contact (Pacejka & HSRI)', link: '/msa201/chuong-07' },
      { num: '08', name: 'Modeling of the Drivetrain (ICE, Clutch, CV Joints)', link: '/msa201/chuong-08' },
      { num: '09', name: 'Force Components (Brakes, Aero, Springs & Bushings)', link: '/msa201/chuong-09' }
    ]
  },
  {
    code: 'MODULE_03 · COMPLETE VEHICLE MODELS & VALIDATION',
    title: 'Mô hình Một Vết, Hai Vết & Xe Nguyên Chiếc 3D (FASIM_C++)',
    sub: 'Chương 10 – 13 · Riekert-Schunk (EG/v_ch/v_kr), 14-DoF Twin Track, 3D Complete MBS & Rollover Validation',
    chapters: [
      { num: '10', name: 'Single Track Models (Linear, Nonlinear & Roll)', link: '/msa201/chuong-10' },
      { num: '11', name: 'Twin Track Models (14 DoF & Driver Controller)', link: '/msa201/chuong-11' },
      { num: '12', name: 'Three-Dimensional Complete Vehicle Models (FASIM_C++)', link: '/msa201/chuong-12' },
      { num: '13', name: 'Model of a Typical Complex Complete Vehicle', link: '/msa201/chuong-13' }
    ]
  }
]
</script>

<SubjectLanding
  pill="MSA201 · MULTIBODY VEHICLE DYNAMICS · MENTOR AUDITED"
  titlePrefix="Modeling &"
  titleHighlight="Simulation"
  titleSuffix="for Automotive Systems"
  desc="Trọn bộ 13 chương Mô hình hóa và Mô phỏng Hệ thống Ô tô — từ động học hệ nhiều vật MBS, treo 3D, lốp Pacejka/HSRI, truyền lực đến mô hình xe nguyên chiếc 3D FASIM_C++ kèm 65 câu MCQ chuẩn FE FPTU."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/msa201/chuong-01"
  secondaryCta="Single & Twin Track (Ch. 10–11)"
  secondaryLink="/msa201/chuong-10"
  bg="#090e1a"
  cardBg="rgba(17, 25, 46, 0.84)"
  primary="#3b82f6"
  secondary="#facc15"
  diagramHead="3D VEHICLE BODY · CARDAN Z-Y-X · MBS"
  diagramTag="M(q)q̈ + b = Q"
  diagramFootLeft="13 CHAPTERS · 100% AUDITED"
  diagramFootRight="65 FE MCQS INCLUDED"
  diagramType="msa201"
  :blocks="blocks"
/>
