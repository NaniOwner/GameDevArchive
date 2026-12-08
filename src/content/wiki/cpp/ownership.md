---
title: "C++ 소유권과 참조"
description: "객체 수명을 관리하는 관계와 이미 살아 있는 객체를 참조하는 관계를 구분합니다."
date: 2026-12-08
tags: ["C++", "Architecture"]
category: "C++"
order: 30
---

## 개요

누가 객체를 소유하고, 누가 언제까지 참조할 수 있는지 API 계약으로 표현합니다.

## 적용 기준

표준 C++에서 단독 소유를 전달할 때는 `std::unique_ptr`을, 소유하지 않고 사용하며 null이 불가능할 때는 참조를 검토합니다. Unreal의 UObject는 GC와 리플렉션 규칙에 맞는 포인터 타입을 선택합니다.
