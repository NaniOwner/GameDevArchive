---
title: "The Blood · Unreal Engine 팀 프로젝트"
description: "GAS 전투와 몬스터 AI, 런타임 도시 생성, 스폰 풀링, 멀티플레이 점수 관리의 담당 범위를 정리했습니다."
date: 2026-12-08
tags: ["Unreal Engine", "C++", "GAS", "AI", "Multiplayer", "PCG"]
category: "Unreal Engine"
status: "Team Project"
role: "게임플레이 프로그래밍 · 몬스터 전투 및 AI"
stack: ["Unreal Engine 5", "C++", "GAS", "Behavior Tree", "AI Perception", "PCG", "Object Pooling", "Multiplayer Replication", "Animation Blueprint", "Unreal Insights"]
artwork: "city"
featuredOrder: 1
---

## 프로젝트 개요

플레이어와 몬스터가 같은 맵에서 상호작용하는 Unreal Engine 멀티플레이 팀 프로젝트입니다. 이 페이지는 11월 작업 기록을 바탕으로 담당 시스템과 검증할 항목을 정리합니다. 실제 시연 자료와 확정된 측정 결과는 확보 후 추가합니다.

## 담당 시스템

| 시스템 | 작업 기록에 남은 내용 |
| --- | --- |
| 몬스터 전투 | GAS 기반 공격과 스킬, Gameplay Effect, Gameplay Tag로 상태 차단, 공통 스킬 쿨다운, Anim Notify 기반 공격 판정 |
| 몬스터 AI | 공통 AI Controller, Behavior Tree의 순찰·추적·공격, 타겟 우선순위, VampireHunter의 원거리·근거리 페이즈 |
| 스폰 및 풀링 | SpawnManagerComponent, Data Asset 설정, 몬스터·NPC 풀, Poolable Interface의 활성화·반환 |
| 도시 생성 | PCG 기반 도시 배치, 순찰 지점 및 연결 경로 생성, 반복 탐색 비용 개선 |
| 렌더링과 UI | Custom Depth / Custom Stencil 아웃라인, 유형별 색상, 피격 체력바와 최근 피해량 표시, 환경 안개 검토 |
| 멀티플레이 | PlayerState의 Kill / Death / Score 모델, 몬스터 처치 점수 귀속과 복제 구조 |
| 최적화 | Unreal Insights 기반 프로파일링, 순찰 재탐색과 Tick 주기 조정, Lumen과 Baked Lighting 비용 비교 |

## 기술적 문제와 해결 과정

### 공격 타이밍과 상태 관리

공격이 시작할 수 있는 조건은 Gameplay Tag에서 확인하고, 피격 판정 시점은 Anim Notify로 애니메이션에 맞췄습니다. 스킬별 설정이 필요해 공통 쿨다운 Gameplay Effect를 사용하는 구성을 검토했습니다.

### 순찰 탐색 비용

도시 생성 후 여러 AI가 동시에 순찰 후보를 검사하면 동일 지역의 검색이 반복됩니다. 코너와 변 중점에서 후보를 생성한 뒤 가까운 점을 정리하고, 순찰 포인트에 다음 포인트를 연결하는 구조를 작업 기록에 남겼습니다. 경로 단절이나 동적 차단이 있을 때의 재탐색은 별도 검증 항목입니다.

### 점수의 소유권

몬스터가 사라지거나 플레이어 Pawn이 교체되는 상황에서도 점수가 필요한 만큼, 플레이어별 점수 데이터와 표시를 분리해 PlayerState를 기준으로 잡았습니다. 서버에서 처치를 확정하고 클라이언트가 복제된 값을 받아 표시하는 흐름을 사용합니다.

## 시스템 아키텍처

아래는 작업 기록을 바탕으로 정리한 개념도입니다.

```mermaid
flowchart TD
  A["AI Controller"] --> B["Behavior Tree"]
  B --> C["Gameplay Ability"]
  C --> D["Anim Notify"]
  D --> E["피격 판정과 Gameplay Effect"]
  E --> F["서버 처치 판정"]
  F --> G["PlayerState 점수"]
```

## 구현 결과

팀 작업 기록에 몬스터별 공격, 스폰 풀링, 순찰 구조 변경, 피격 UI와 점수 구현이 정리되어 있습니다. 공개 가능한 시연 영상, 실제 빌드 문서, 반복 측정 자료를 확보하면 각 항목의 검증 조건과 결과를 함께 추가합니다.

## 개선 방향

- 서버와 클라이언트에서 몬스터 처치 점수, 재접속 및 Pawn 교체 시 점수 동작을 확인합니다.
- 순찰 지점 규모와 AI 수를 고정해 탐색 비용을 비교합니다.
- 공개 승인된 화면으로 공격 타이밍과 보스 페이즈를 시각화합니다.
