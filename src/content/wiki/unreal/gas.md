---
title: "ASC의 OwnerActor와 AvatarActor"
description: "ASC가 상태를 보유하는 주체와 실제 능력을 실행하는 대상을 구분합니다."
date: 2026-12-08
tags: ["Unreal Engine", "GAS"]
category: "Unreal Engine"
order: 10
---

## 개요

OwnerActor는 Ability System Component의 소유 주체이고 AvatarActor는 현재 월드에서 능력을 실행하는 대표 액터입니다.

## 적용 기준

PlayerState가 ASC를 소유하면 Pawn이 교체되는 구조에서 ActorInfo를 현재 Pawn에 맞게 갱신합니다. 캐릭터가 ASC를 소유하는 AI는 해당 캐릭터를 두 역할에 사용할 수 있습니다.

## 검증

- 서버와 소유 클라이언트에서 ActorInfo가 준비된 뒤 능력이 활성화되는지 확인합니다.
- 리스폰 뒤 AvatarActor가 기존 Pawn을 가리키지 않는지 확인합니다.

## 참고 자료

[Gameplay Ability System 공식 문서](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
