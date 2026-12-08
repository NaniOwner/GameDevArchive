---
title: "GAS로 몬스터 공격과 상태를 나누기"
description: "공격 허용 조건, 애니메이션 타이밍, 피해 적용을 분리한 설계 기록입니다."
date: 2026-12-08
tags: ["Unreal Engine", "GAS", "C++", "Animation"]
category: "Gameplay"
---

## 개요

근접 공격, 도약, 돌진이 같은 전투 상태를 공유하는 몬스터를 가정합니다. GAS가 활성화 조건과 효과 수명을 관리하고, Anim Notify가 몽타주의 실제 타격 구간을 표시합니다.

## 문제 정의와 원인 분석

스킬마다 스턴과 이동 잠금을 별도 변수로 확인하면 규칙이 분산됩니다. 반대로 몽타주 재생 시작 즉시 판정하면 공격 모션의 시점과 실제 피해가 어긋납니다.

## 해결 방법 비교

| 책임 | 위치 |
| --- | --- |
| 스킬 활성화와 상태 차단 | Gameplay Ability 및 Gameplay Tag |
| 히트 시작과 종료 | Anim Notify State |
| 대상 피해와 지속 효과 | Gameplay Effect |

## 시스템 설계

공격이 시작되면 중복 활성화를 막고, 몽타주의 타격 구간에만 트레이스를 실행합니다. 몽타주가 중단되거나 어빌리티가 취소되는 경로에서도 트레이스와 잠금의 수명이 정리돼야 합니다.

## 구현 코드

개념을 보여 주는 독립 예시입니다.

```cpp
bool CanStartAttack(const FGameplayTagContainer& OwnedTags,
                    const FGameplayTagContainer& BlockedTags)
{
    return !OwnedTags.HasAny(BlockedTags);
}
```

## 결과 및 검증

타격 전에 스턴을 적용하는 경우, 타격 도중 어빌리티를 취소하는 경우, 피격자가 무적 상태인 경우를 각각 재현합니다. 멀티플레이에서는 서버와 클라이언트가 같은 몽타주를 재생할 때도 피해가 한 번만 적용되는지 확인합니다.

## 한계 및 개선 방향

스킬마다 연결된 몽타주와 타격 구간 설정을 검토하고, 쿨다운 기간과 중첩 정책을 Data Asset에서 비교할 수 있는지 검토합니다.

## 참고 자료

[Gameplay Ability System 공식 문서](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
