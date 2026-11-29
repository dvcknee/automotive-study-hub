---
layout: page
title: LOS201 — Linux & Open Source Platform
sidebar: false
---

<script setup>
const blocks = [
  {
    code: 'MODULE_01 · ARCHITECTURE & BOOT',
    title: 'Kiến trúc Hệ thống, Kernel & Bootloader',
    sub: 'Chương 1 – 8 · Big Picture, CPU, Linux Kernel, Init, U-Boot & Device Drivers',
    chapters: [
      { num: '01', name: 'Introduction to Embedded Linux', link: '/los201/chuong-01' },
      { num: '02', name: 'The Big Picture', link: '/los201/chuong-02' },
      { num: '03', name: 'Processor Basics', link: '/los201/chuong-03' },
      { num: '04', name: 'Linux Kernel', link: '/los201/chuong-04' },
      { num: '05', name: 'Kernel Initialization', link: '/los201/chuong-05' },
      { num: '06', name: 'User Space Initialization', link: '/los201/chuong-06' },
      { num: '07', name: 'Bootloaders (U-Boot)', link: '/los201/chuong-07' },
      { num: '08', name: 'Device Driver Basics', link: '/los201/chuong-08' }
    ]
  },
  {
    code: 'MODULE_02 · STORAGE, BUSYBOX & YOCTO',
    title: 'File Systems, MTD, BusyBox & Yocto Project',
    sub: 'Chương 9 – 14 · VFS/UBIFS/SquashFS, MTD, BusyBox/runit, TFTP/NFS, Buildroot & Yocto',
    chapters: [
      { num: '09', name: 'File Systems (VFS, UBIFS, SquashFS, F2FS)', link: '/los201/chuong-09' },
      { num: '10', name: 'MTD Subsystem (NOR/NAND & UBI Stack)', link: '/los201/chuong-10' },
      { num: '11', name: 'BusyBox & Runit Service Supervision', link: '/los201/chuong-11' },
      { num: '12', name: 'Embedded Development Environment (TFTP/NFS/SWD)', link: '/los201/chuong-12' },
      { num: '13', name: 'Open Source Build Systems (Buildroot / OE)', link: '/los201/chuong-13' },
      { num: '14', name: 'Yocto Project (Layers, eSDK, devtool & opkg)', link: '/los201/chuong-14' }
    ]
  },
  {
    code: 'MODULE_03 · RUNTIME, DEBUG & PREEMPT_RT',
    title: 'Processes, Memory, Debugging & Real-Time Linux',
    sub: 'Chương 15 – 19 · pthreads/ZeroMQ, zram/PSS/ASan, GDB/perf/eBPF, KGDB & PREEMPT_RT',
    chapters: [
      { num: '15', name: 'Processes, Threads, IPC & ZeroMQ', link: '/los201/chuong-15' },
      { num: '16', name: 'Managing Memory (MMU, zram, PSS, ASan, OOM)', link: '/los201/chuong-16' },
      { num: '17', name: 'Development Tools (GDB, perf, strace, eBPF, binutils)', link: '/los201/chuong-17' },
      { num: '18', name: 'Kernel Debugging Techniques (KGDB/KDB/Oops/JTAG)', link: '/los201/chuong-18' },
      { num: '19', name: 'Linux and Real-Time Systems (PREEMPT_RT & cyclictest)', link: '/los201/chuong-19' }
    ]
  }
]
</script>

<SubjectLanding
  pill="LOS201 · EMBEDDED LINUX BSP & YOCTO · MENTOR AUDITED"
  titlePrefix="Linux &"
  titleHighlight="Open Source"
  titleSuffix="Platform (Embedded)"
  desc="Trọn bộ 19 chương Embedded Linux từ U-Boot, Device Tree, VFS/MTD/UBIFS, BusyBox, Buildroot, Yocto Project đến pthreads, quản lý bộ nhớ, KGDB và nhân thời gian thực PREEMPT_RT — kèm 95 câu MCQ chuẩn FE."
  primaryCta="Bắt đầu Chương 1"
  primaryLink="/los201/chuong-01"
  secondaryCta="Yocto & PREEMPT_RT (Ch. 14)"
  secondaryLink="/los201/chuong-14"
  bg="#0b0f0a"
  cardBg="rgba(19, 26, 17, 0.82)"
  primary="#84cc16"
  secondary="#22d3ee"
  diagramHead="EMBEDDED LINUX · KERNEL TO USER SPACE"
  diagramTag="YOCTO + PREEMPT_RT"
  diagramFootLeft="19 CHAPTERS · 100% AUDITED"
  diagramFootRight="95 FE MCQS INCLUDED"
  diagramType="los201"
  :blocks="blocks"
/>
