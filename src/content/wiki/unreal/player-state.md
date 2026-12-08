---
title: "멀티플레이 PlayerState"
description: "플레이어별 매치 상태를 보관하고 클라이언트가 표시할 때의 책임을 정리합니다."
date: 2026-12-08
tags: ["Unreal Engine", "Multiplayer"]
category: "Unreal Engine"
order: 20
---

## 개요

PlayerState는 매치에 참여한 플레이어를 나타내는 액터입니다. 스코어보드에 사용할 값의 수명과 복제 범위를 기준으로 배치할 상태를 정합니다.

## 적용 기준

서버에서 처치와 사망을 확인해 점수를 갱신하고 UI는 복제된 값을 읽습니다. Pawn 재생성과 새로운 접속의 수명은 별개의 검증 사례로 다룹니다.
