---
title: "Dev-C++ 下载与安装：从项目发布页获取 Windows 版本"
date: "2019-05-24T04:01:59-08:00"
lastmod: "2026-12-20T00:00:00+08:00"
slug: "devc-download"
url: "/devc-download/"
author: "judi0713@sina.com"
categories:
  - "常用工具"
tags:
  - "少儿编程"
  - "工具"
  - "软件"
description: "从 Embarcadero Dev-C++ 项目发布页查看 Windows 安装包和版本说明，安装后用一个简单 C++ 程序验证编译器。"
draft: false
---

Dev-C++ 有多个互不相同的发行分支。本站早期保存的 Dev-C++ 5.11 安装包已较旧，不再作为默认下载来源。需要使用 Dev-C++ 时，请从 [Embarcadero Dev-C++ 项目发布页](https://github.com/Embarcadero/Dev-Cpp/releases) 查看当前可用版本、系统要求和发布说明。

截至 2026-12-20，该发布页最新公开版本为 v6.3，发布日期为 2021-01-30。项目 README 列出的支持系统为 Windows 7、Windows 8.1 和 Windows 10，未明确列出 Windows 11。使用较新系统时，请先确认兼容性，也可以比较其他仍在维护的 C++ 开发工具。

## 安装前检查

- 该项目面向 Windows。下载前先阅读对应 release 的说明，并确认系统兼容性。
- 优先从项目发布页获取文件。不要使用来源不清楚的重新打包安装程序。
- 首次安装且没有现成 GCC 的用户，应在 v6.3 release 中选择文件名带 `TDM-GCC_9.2_Setup` 的安装包。`No_Compiler_Setup` 适用于已有 GCC 工具链的情况。首次启动后确认 IDE 已识别编译器路径。

## 验证编译器

新建一个 C++ 源文件，写入 `#include <iostream>`，然后在 `main()` 函数中输出 `Hello, C++!`，最后返回 `0`。程序运行后显示 `Hello, C++!`，即可确认 IDE 已能调用编译器。若提示找不到编译器，检查安装时是否选择了带编译器的安装包，以及 IDE 的编译器目录设置。

Dev-C++ 的菜单和可用编译器会随分支及版本变化。关于早期 5.11 版本的界面步骤，可参考 [Dev-C++ 界面语言设置说明](/dev-cpp-chinese-language/)。
