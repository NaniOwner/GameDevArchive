---
title: "몸통 V4 모델링과 전신 리깅"
description: "헤드 V4에 몸통을 맞추다 보니 두 원화의 옷깃 높이가 36픽셀 달랐습니다. Blender에서 수트와 손, 운동화를 만들고 55개 본으로 움직인 뒤 Unreal Engine 5.8에서 같은 동작을 재생해 비교했습니다."
date: 2026-12-21
tags: ["Blender", "Unreal Engine", "캐릭터 모델링", "리깅", "LOD"]
category: "캐릭터 제작"
draft: false
---

<figure id="turntable">
  <video controls playsinline preload="none" width="1920" height="1080" poster="../../images/body-v4/poster-turntable.webp" aria-label="전신 360°와 부분 확대 · 왼쪽 전신이 회전하는 동안 오른쪽에서 머리부터 운동화까지 내려가며 본 모습">
    <source src="../../videos/body-v4/turntable.mp4" type="video/mp4" />
    <a href="../../videos/body-v4/turntable.mp4">전신 360°와 부분 확대 영상 열기</a>
  </video>
  <figcaption class="mt-2 text-sm"><strong>전신 360°와 부분 확대</strong> · 10초 · 1920 × 1080 · <a href="../../videos/body-v4/turntable.mp4">MP4 원본 열기</a></figcaption>
</figure>

[관절 동작 영상](#rig-check) · [Unreal 게임 영상](#unreal-play) · [각도별 렌더](#각도별-렌더) · [검사 기록](#검사-기록)

[이전 작업에서 만든 헤드 V4](../character-head-v4/)를 몸통 원화 위에 얹었더니 목이 짧아 보였습니다. 두 원화의 밑창을 같은 높이에 맞춰 보니 몸통 원화의 옷깃은 위에서 약 116px, 전신 원화에서는 152px에 있었습니다. 머리를 줄이면 이미 맞춰 놓은 눈과 얼굴의 크기까지 바뀝니다. **전신 원화에서 관절 위치를 잡고, 몸통 원화에서 옷의 절개선과 손, 신발 형태를 가져왔습니다.**

이미지를 누르면 큰 그림이 새 탭에서 열립니다. 제작 단계별 비교판 20장에 번호를 붙이고, 손과 신발의 확대 자료와 중간 피팅은 해당 단계에 함께 넣었습니다.

## 옷깃과 관절 높이 맞추기

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/01-fit.png" target="_blank" rel="noopener" aria-label="몸통 원화 정면과 전신 원화의 정면·측면에 옷깃부터 지면까지 기준선을 표시한 그림 확대 보기">
    <img alt="몸통 원화 정면과 전신 원화의 정면·측면에 옷깃부터 지면까지 기준선을 표시한 그림" src="../../images/body-v4/01-fit.png" width="1512" height="1107" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">01 · 밑창을 기준으로 옷깃과 허리, 무릎 높이를 비교했습니다.</figcaption>
</figure>

블렌더에서 목둘레부터 발목까지 수트를 하나의 쿼드 메시로 연결했습니다. 첫 피팅에서는 손과 신발을 비워 두고 팔이 몸에서 떨어지는 각도와 옆모습을 확인했습니다. 그다음 남색 옆 패널과 아이보리색 파이핑을 입혔습니다. 같은 옆선도 정면에서는 허리 폭을, 측면에서는 몸통의 깊이를 가늠하는 기준이 됐습니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">02–03 · 기본 형태에서 배색 수트까지</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/02-shape.png" target="_blank" rel="noopener" aria-label="원화와 비교한 첫 수트 메시의 정면과 측면. 손과 발은 아직 비어 있다. 확대 보기">
    <img alt="원화와 비교한 첫 수트 메시의 정면과 측면. 손과 발은 아직 비어 있다." src="../../images/body-v4/02-shape.png" width="1512" height="931" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">02 · 색을 나누기 전의 수트</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/03-panel.png" target="_blank" rel="noopener" aria-label="청록색 수트에 밝은 어깨선과 짙은 옆선을 넣은 뒤 원화와 나란히 본 모습 확대 보기">
    <img alt="청록색 수트에 밝은 어깨선과 짙은 옆선을 넣은 뒤 원화와 나란히 본 모습" src="../../images/body-v4/03-panel.png" width="1512" height="939" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">03 · 어깨 파이핑과 옆 패널을 더한 상태</figcaption>
</figure>

</details>

## 손가락과 운동화 만들기

정면에서는 손가락이 대부분 겹쳐 보입니다. 측면에서 손바닥의 두께와 각 손가락 길이를 먼저 맞추고, 손목부터 다섯 손끝까지 면을 이어 주었습니다. 손톱은 표면 높이와 거칠기를 달리해 손을 돌렸을 때 빛이 얇게 걸리도록 했습니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">04–05 · 손 원화 확대와 손목부터 손끝까지의 변화</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/hand-reference.png" target="_blank" rel="noopener" aria-label="정면·측면·후면과 몸통 원화 속 손가락 길이 및 손목 각도 확대 보기">
    <img alt="정면·측면·후면과 몸통 원화 속 손가락 길이 및 손목 각도" src="../../images/body-v4/hand-reference.png" width="1512" height="712" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">전신 원화 세 방향과 몸통 원화의 왼손을 확대했습니다.</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/04-hand.png" target="_blank" rel="noopener" aria-label="왼손의 첫 입체 형태를 정면과 측면에서 참조 이미지와 비교 확대 보기">
    <img alt="왼손의 첫 입체 형태를 정면과 측면에서 참조 이미지와 비교" src="../../images/body-v4/04-hand.png" width="1512" height="783" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">04 · 피부색을 입히기 전의 손목과 손가락</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/05-hands.png" target="_blank" rel="noopener" aria-label="색과 표면 높이, 거칠기를 적용한 손가락의 정면과 측면 확대 보기">
    <img alt="색과 표면 높이, 거칠기를 적용한 손가락의 정면과 측면" src="../../images/body-v4/05-hands.png" width="1512" height="783" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">05 · 손가락 간격과 손톱의 반사를 조정한 뒤</figcaption>
</figure>

</details>

운동화는 바닥이 닿는 높이를 먼저 고정했습니다. 발목을 감싸는 곡선과 앞코는 옆에서, 밑창 폭은 앞뒤에서 확인했습니다. 신발 끈은 한 가닥씩 입체로 만들고 봉제선과 밑창의 접지 무늬를 더했습니다.

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/06-court.png" target="_blank" rel="noopener" aria-label="로우톱 운동화의 앞코와 밑창, 뒤꿈치와 신발 끈을 정면·측면·후면에서 비교 확대 보기">
    <img alt="로우톱 운동화의 앞코와 밑창, 뒤꿈치와 신발 끈을 정면·측면·후면에서 비교" src="../../images/body-v4/06-court.png" width="1512" height="870" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">06 · 위는 원화, 아래는 세 방향에서 본 운동화입니다.</figcaption>
</figure>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">07 · 신발 원화 확대와 전신 첫 조립</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/shoe-reference.png" target="_blank" rel="noopener" aria-label="정면 끈 위치, 측면 앞코의 기울기와 뒷굽 너비 확대 보기">
    <img alt="정면 끈 위치, 측면 앞코의 기울기와 뒷굽 너비" src="../../images/body-v4/shoe-reference.png" width="1512" height="611" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">원화에서 확인한 운동화의 세 방향</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/07-assembled.png" target="_blank" rel="noopener" aria-label="헤드 V4에 몸통 파츠를 더한 첫 전신 피팅과 원화 확대 보기">
    <img alt="헤드 V4에 몸통 파츠를 더한 첫 전신 피팅과 원화" src="../../images/body-v4/07-assembled.png" width="1512" height="910" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">07 · 머리, 수트, 손과 신발을 처음 합친 상태</figcaption>
</figure>

</details>

## 움직이면서 드러난 관절 문제

팔을 머리 위로 올리자 겨드랑이 안쪽이 접혀 겹쳤습니다. 주먹을 쥘 때는 엄지가 다른 손가락을 파고들었고, 무릎을 깊이 굽히면 발목과 신발이 만나는 곳에서도 겹침이 생겼습니다. 정지 상태에서는 알아보기 어려웠던 세 곳입니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">08 · 첫 가중치로 움직인 네 가지 자세</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/08-posetests.png" target="_blank" rel="noopener" aria-label="어깨, 팔꿈치와 손, 골반과 무릎, 발목의 변형을 확인하는 네 가지 첫 테스트 확대 보기">
    <img alt="어깨, 팔꿈치와 손, 골반과 무릎, 발목의 변형을 확인하는 네 가지 첫 테스트" src="../../images/body-v4/08-posetests.png" width="1512" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">08 · 양팔 벌리기, 팔 접기, 달리기와 무릎 굽히기</figcaption>
</figure>

</details>

쇄골의 회전 중심을 옮기고 겨드랑이 정점이 팔과 몸통을 따라가는 비율을 바꿨습니다. 손은 엄지를 감는 각도부터 고쳤습니다. 하체는 무릎 뒤가 접히는 범위를 나누고, 앉을 때 상체를 앞으로 기울이면서 발이 제자리에 남도록 골반 위치를 조정했습니다.

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/09-weights.png" target="_blank" rel="noopener" aria-label="위아래 두 줄에 팔 올리기, 무릎과 발목 굽히기, 엄지와 검지로 쥐는 자세의 보정 전후를 배치 확대 보기">
    <img alt="위아래 두 줄에 팔 올리기, 무릎과 발목 굽히기, 엄지와 검지로 쥐는 자세의 보정 전후를 배치" src="../../images/body-v4/09-weights.png" width="1512" height="1198" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">09 · 같은 부위를 첫 가중치와 보정 후에 비교했습니다.</figcaption>
</figure>

<figure id="rig-check">
  <video controls playsinline preload="none" width="1920" height="1080" poster="../../images/body-v4/poster-rig-check.webp" aria-label="전신 리깅 테스트 · 정면과 사선에서 동시에 확인하는 손 인사, 양팔 펴기와 앉기">
    <source src="../../videos/body-v4/rig-check.mp4" type="video/mp4" />
    <a href="../../videos/body-v4/rig-check.mp4">전신 리깅 테스트 영상 열기</a>
  </video>
  <figcaption class="mt-2 text-sm"><strong>전신 리깅 테스트</strong> · 10초 · 1920 × 1080 · <a href="../../videos/body-v4/rig-check.mp4">MP4 원본 열기</a></figcaption>
</figure>

| 멈춰 볼 시점 | 동작 | 확인한 부분 |
| --- | --- | --- |
| 0.90초 | 눈 감기 | 눈꺼풀과 속눈썹이 함께 닫히는지 |
| 1.43초 | 손 인사 | 어깨를 올릴 때 소매와 옷깃이 따라오는 정도 |
| 3.70초 | 양팔 펴기 | 겨드랑이의 면이 접히는 방향 |
| 5.47초 | 주먹 쥐기 | 엄지와 다른 손가락의 간격 |
| 7.73초 | 앉기 | 무릎 뒤의 주름과 밑창의 접지 |

## 목과 어깨선 다듬기

헤드의 리토폴로지와 안구 리깅을 유지하려고 머리, 단발, 양쪽 눈을 함께 뒤로 9mm 옮겼습니다. 전신용 목 본에 머리 본을 연결하고 옷깃을 목둘레에 맞췄습니다. 정면에서 고르게 보이던 어깨의 밝은 선이 옆으로 돌리면 가늘게 끊겨 보여, 어깨 앞뒤의 곡면을 다듬고 선을 팔 아래까지 이어 주었습니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">10 · 중간 피팅과 옷깃의 앞뒤 간격</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/fit-study.png" target="_blank" rel="noopener" aria-label="전신 원화와 수트를 착용한 캐릭터의 중간 피팅을 여섯 칸으로 비교 확대 보기">
    <img alt="전신 원화와 수트를 착용한 캐릭터의 중간 피팅을 여섯 칸으로 비교" src="../../images/body-v4/fit-study.png" width="1512" height="673" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">원화와 중간 피팅을 정면, 측면, 후면 순으로 짝지었습니다.</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/10-collar.png" target="_blank" rel="noopener" aria-label="목과 단발, 옷깃의 높이와 간격을 측면 및 정면에서 비교 확대 보기">
    <img alt="목과 단발, 옷깃의 높이와 간격을 측면 및 정면에서 비교" src="../../images/body-v4/10-collar.png" width="1512" height="632" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">10 · 목둘레와 옷깃이 닿는 위치</figcaption>
</figure>

</details>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/11-piping.png" target="_blank" rel="noopener" aria-label="첫 피팅과 어깨 곡면 보정 후의 밝은 파이핑 폭을 원화와 정면·측면으로 비교 확대 보기">
    <img alt="첫 피팅과 어깨 곡면 보정 후의 밝은 파이핑 폭을 원화와 정면·측면으로 비교" src="../../images/body-v4/11-piping.png" width="1512" height="960" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">11 · 옆에서 본 선의 폭을 기준으로 어깨를 수정했습니다.</figcaption>
</figure>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">12 · 옷깃 아래에서 이어지는 마지막 봉제선</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/12-raglan.png" target="_blank" rel="noopener" aria-label="원화의 옷깃 아래 밝은 선이 수트 어깨의 측면과 사선에서 이어지는 위치 확대 보기">
    <img alt="원화의 옷깃 아래 밝은 선이 수트 어깨의 측면과 사선에서 이어지는 위치" src="../../images/body-v4/12-raglan.png" width="1512" height="655" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">12 · 앞뒤 파이핑이 소매로 이어지는 모습</figcaption>
</figure>

</details>

## 전신과 몸통을 따로 비교하기

처음 만든 헤드는 머리를 중심으로 한 4본 구조였습니다. 이번에는 밑창을 지면에 두고 **몸통과 조립용 헤드가 같은 원점과 55개 본을 공유**하도록 만들었습니다. 눈과 표정을 제어하는 속성은 Blender 편집 장면에 유지했습니다. 같은 몸통에 한쪽 머리를 귀 뒤로 넘긴 단발과 양쪽을 내린 단발을 번갈아 조립할 수 있습니다.

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/13-final.png" target="_blank" rel="noopener" aria-label="전신 원화와 헤드 V4를 조립한 전신 모델의 정면·측면·후면 비교 확대 보기">
    <img alt="전신 원화와 헤드 V4를 조립한 전신 모델의 정면·측면·후면 비교" src="../../images/body-v4/13-final.png" width="1512" height="1998" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">13 · 전신 원화 아래에 같은 축척의 정투영 렌더를 배치했습니다.</figcaption>
</figure>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">14 · 사선에서 확인한 어깨와 옆선</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/14-turn.png" target="_blank" rel="noopener" aria-label="두 방향의 앞쪽 사선과 뒤에서 본 청록색 수트, 단발, 운동화 확대 보기">
    <img alt="두 방향의 앞쪽 사선과 뒤에서 본 청록색 수트, 단발, 운동화" src="../../images/body-v4/14-turn.png" width="1512" height="1074" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">14 · 좌우 사선과 후면 사선</figcaption>
</figure>

</details>

목 아래의 외곽은 얼마나 가까워졌을까요? 전신 원화의 높이 1,024픽셀 가운데 옷깃부터 밑창까지인 152~1,008행에서 원화와 렌더의 실루엣을 겹쳤습니다. 두 영역의 교집합을 합집합으로 나눈 값은 **정면 95.9%, 측면 98.1%, 후면 96.1%**였습니다. 색상과 머리 모양, 화면 안쪽의 깊이는 이 수치에 포함되지 않습니다.

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/15-overlay.png" target="_blank" rel="noopener" aria-label="전신 원화에서 추출한 외곽선을 몸통 렌더 위에 주황색으로 표시한 세 방향 비교 확대 보기">
    <img alt="전신 원화에서 추출한 외곽선을 몸통 렌더 위에 주황색으로 표시한 세 방향 비교" src="../../images/body-v4/15-overlay.png" width="1512" height="1057" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">15 · 주황 선은 원화 외곽입니다. 손가락 주변에서 차이가 보입니다.</figcaption>
</figure>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">16–17 · 몸통 단독판과 옷깃, 손, 무릎, 신발 확대</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/16-body.png" target="_blank" rel="noopener" aria-label="몸통 원화와 전신 기준으로 관절 높이를 바꾼 수트, 손, 발목, 운동화의 정면·측면·후면 확대 보기">
    <img alt="몸통 원화와 전신 기준으로 관절 높이를 바꾼 수트, 손, 발목, 운동화의 정면·측면·후면" src="../../images/body-v4/16-body.png" width="1512" height="1884" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">16 · 처음의 몸통 원화와 헤드를 분리한 최종 파츠</figcaption>
</figure>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/17-details.png" target="_blank" rel="noopener" aria-label="옷깃 경계와 어깨 파이핑, 손가락과 손톱, 무릎 주름, 운동화의 끈과 봉제선 확대 확대 보기">
    <img alt="옷깃 경계와 어깨 파이핑, 손가락과 손톱, 무릎 주름, 운동화의 끈과 봉제선 확대" src="../../images/body-v4/17-details.png" width="1512" height="1402" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">17 · 각 부위를 가까이서 본 모습</figcaption>
</figure>

</details>

## 경량판에서 남긴 부분

원거리용 LOD1에서는 얼굴과 눈을 유지한 채 몸통과 머리카락의 삼각형을 줄였습니다. 얼굴의 표정과 눈꺼풀을 그대로 쓰기 위한 선택입니다.

| 구성 | 원본 삼각형 수 | LOD1 삼각형 수 | 감소율 |
| --- | ---: | ---: | ---: |
| 몸통 파츠 | 90,012 | 34,424 | 61.8% |
| 기본 단발 전신 | 155,458 | 81,472 | 47.6% |

같은 자세에서 원본과 경량판을 비교하면 세 방향 모두 몸통의 투영 실루엣이 99.8% 이상 겹칩니다. 이 비율은 두 3D 모델을 비교한 결과입니다. 게임용 텍스처 해상도는 그대로 두었습니다.

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/18-lod1.png" target="_blank" rel="noopener" aria-label="단발과 얼굴, 손끝과 운동화까지 원본과 경량판을 같은 축척으로 비교 확대 보기">
    <img alt="단발과 얼굴, 손끝과 운동화까지 원본과 경량판을 같은 축척으로 비교" src="../../images/body-v4/18-lod1.png" width="1512" height="930" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">18 · 원본과 LOD1을 정면과 측면에서 비교했습니다.</figcaption>
</figure>

각 버전에서 기본 자세 14개, 기본 A 자세에서 다른 자세로 넘어가는 중간 시점 117개, 10초 동작의 시작과 끝을 포함한 301개 시점을 검사했습니다. 버전당 432개 표본을 확인한 결과, 수트와 손, 신발 자체의 겹침과 지정한 파츠 사이의 교차가 검출되지 않았습니다. 이번 검사에 없던 동작을 추가하면 겨드랑이와 손가락, 무릎을 다시 확인해야 합니다.

## Unreal에서 발이 가려진 이유

FBX를 처음 불러올 때 엔진이 기준 자세를 다시 계산했다는 경고가 떴습니다. 내보내는 단계에서 본의 회전축을 서로 직교하도록 정리하고, 본과 메시의 상대 변환을 배정밀도로 계산했습니다. 새 프로젝트에 다시 가져오자 Unreal이 저장된 기준 자세를 그대로 읽었습니다.

셰이더를 처음 연결했을 때는 얼굴이 창백해 보였습니다. 조명을 올리자 수트까지 밝아졌습니다. 피부와 원단에 같은 보정을 적용하기 어려워 재질별로 바탕색과 반사 강도를 나눠 조정했습니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">조명과 재질 비교 · 초기 설정부터 최종 색까지</summary>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/ue-front.webp" target="_blank" rel="noopener" aria-label="첫 전신 렌더 확대 보기">
    <img alt="첫 전신 렌더" src="../../images/body-v4/ue-front-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">첫 전신 렌더</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/ue-face.webp" target="_blank" rel="noopener" aria-label="첫 피부와 단발 확대 보기">
    <img alt="첫 피부와 단발" src="../../images/body-v4/ue-face-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">첫 피부와 단발</figcaption>
</figure>
</div>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-apricotfront.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 A를 적용한 전신 정면 확대 보기">
    <img alt="조명과 노출 후보 A를 적용한 전신 정면" src="../../images/body-v4/t-apricotfront-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">A · 전신</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-apricotface.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 A의 얼굴과 상체 확대 확대 보기">
    <img alt="조명과 노출 후보 A의 얼굴과 상체 확대" src="../../images/body-v4/t-apricotface-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">A · 얼굴과 원단</figcaption>
</figure>
</div>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-honeyfront.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 B를 적용한 전신 정면 확대 보기">
    <img alt="조명과 노출 후보 B를 적용한 전신 정면" src="../../images/body-v4/t-honeyfront-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">B · 전신</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-honeyface.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 B의 얼굴과 상체 확대 확대 보기">
    <img alt="조명과 노출 후보 B의 얼굴과 상체 확대" src="../../images/body-v4/t-honeyface-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">B · 얼굴과 원단</figcaption>
</figure>
</div>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-snowfront.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 C를 적용한 전신 정면 확대 보기">
    <img alt="조명과 노출 후보 C를 적용한 전신 정면" src="../../images/body-v4/t-snowfront-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">C · 전신</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-snowface.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 C의 얼굴과 상체 확대 확대 보기">
    <img alt="조명과 노출 후보 C의 얼굴과 상체 확대" src="../../images/body-v4/t-snowface-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">C · 얼굴과 원단</figcaption>
</figure>
</div>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-milkfront.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 D를 적용한 전신 정면 확대 보기">
    <img alt="조명과 노출 후보 D를 적용한 전신 정면" src="../../images/body-v4/t-milkfront-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">D · 전신</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-milkface.webp" target="_blank" rel="noopener" aria-label="조명과 노출 후보 D의 얼굴과 상체 확대 확대 보기">
    <img alt="조명과 노출 후보 D의 얼굴과 상체 확대" src="../../images/body-v4/t-milkface-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">D · 얼굴과 원단</figcaption>
</figure>
</div>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/t-wave.webp" target="_blank" rel="noopener" aria-label="조명 조정 후의 손 인사 확대 보기">
    <img alt="조명 조정 후의 손 인사" src="../../images/body-v4/t-wave-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">조명 조정 후의 손 인사</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-wave.webp" target="_blank" rel="noopener" aria-label="재질별 색을 맞춘 뒤 같은 자세 확대 보기">
    <img alt="재질별 색을 맞춘 뒤 같은 자세" src="../../images/body-v4/studio-wave-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">재질별 색을 맞춘 뒤 같은 자세</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-front.webp" target="_blank" rel="noopener" aria-label="마지막 전신 정면 확대 보기">
    <img alt="마지막 전신 정면" src="../../images/body-v4/studio-front-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">마지막 전신 정면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-face.webp" target="_blank" rel="noopener" aria-label="마지막 피부와 단발 확대 보기">
    <img alt="마지막 피부와 단발" src="../../images/body-v4/studio-face-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">마지막 피부와 단발</figcaption>
</figure>
</div>

</details>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/19-unreal.png" target="_blank" rel="noopener" aria-label="전신 원화와 Unreal에서 렌더한 기본 단발과 수트의 정면, 옆면, 뒷면 확대 보기">
    <img alt="전신 원화와 Unreal에서 렌더한 기본 단발과 수트의 정면, 옆면, 뒷면" src="../../images/body-v4/19-unreal.png" width="1512" height="1788" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">19 · 전신 원화와 Unreal Engine 5.8의 결과입니다.</figcaption>
</figure>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">20 · 엔진 동작과 메시 교체 확인</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/20-motion.png" target="_blank" rel="noopener" aria-label="게임 엔진에서 재생한 기본 자세, 눈 감기, 손 인사, T 자세, 주먹 쥐기, 앉기 확대 보기">
    <img alt="게임 엔진에서 재생한 기본 자세, 눈 감기, 손 인사, T 자세, 주먹 쥐기, 앉기" src="../../images/body-v4/20-motion.png" width="1512" height="1788" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">20 · 기본 자세부터 앉기까지 여섯 시점</figcaption>
</figure>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-turn.webp" target="_blank" rel="noopener" aria-label="기본 단발 · 원본 확대 보기">
    <img alt="기본 단발 · 원본" src="../../images/body-v4/studio-turn-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">기본 단발 · 원본</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-low.webp" target="_blank" rel="noopener" aria-label="기본 단발 · LOD1 확대 보기">
    <img alt="기본 단발 · LOD1" src="../../images/body-v4/studio-low-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">기본 단발 · LOD1</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-down.webp" target="_blank" rel="noopener" aria-label="옆머리를 내린 단발 확대 보기">
    <img alt="옆머리를 내린 단발" src="../../images/body-v4/studio-down-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">옆머리를 내린 단발</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/studio-body.webp" target="_blank" rel="noopener" aria-label="몸통만 표시한 상태 확대 보기">
    <img alt="몸통만 표시한 상태" src="../../images/body-v4/studio-body-preview.webp" width="660" height="1041" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">몸통만 표시한 상태</figcaption>
</figure>
</div>

</details>

에디터 미리보기에서는 두 신발이 다 보였는데, 게임을 실행하니 발 앞에 회색 반구가 나타났습니다. 캐릭터와 같은 위치에 생성된 기본 플레이어의 구체였습니다. 플레이어 시작점을 카메라 뒤로 옮긴 뒤 같은 손 인사 장면을 다시 찍었습니다.

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/play-first.webp" target="_blank" rel="noopener" aria-label="게임을 실행하자 두 발 앞을 가린 회색 구체 확대 보기">
    <img alt="게임을 실행하자 두 발 앞을 가린 회색 구체" src="../../images/body-v4/play-first-preview.webp" width="660" height="371" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">처음 실행했을 때</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg" href="../../images/body-v4/play-spawn.webp" target="_blank" rel="noopener" aria-label="시작점 변경 후 밑창까지 드러난 같은 손 인사 자세 확대 보기">
    <img alt="시작점 변경 후 밑창까지 드러난 같은 손 인사 자세" src="../../images/body-v4/play-spawn-preview.webp" width="660" height="371" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">시작점을 옮긴 뒤</figcaption>
</figure>
</div>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">게임 카메라의 노출까지 맞춘 최종 프레임</summary>

<figure>
  <a class="block rounded-lg" href="../../images/body-v4/play-final.webp" target="_blank" rel="noopener" aria-label="청록색 수트의 색과 운동화가 바닥에 닿는 지점이 보이는 게임 실행 화면 확대 보기">
    <img alt="청록색 수트의 색과 운동화가 바닥에 닿는 지점이 보이는 게임 실행 화면" src="../../images/body-v4/play-final-preview.webp" width="660" height="371" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">카메라와 조명을 맞춘 뒤 원본 영상과 같은 게임 모드에서 촬영했습니다.</figcaption>
</figure>

</details>

<figure id="unreal-play">
  <video controls playsinline preload="none" width="1600" height="900" poster="../../images/body-v4/poster-unreal-play.webp" aria-label="Unreal 게임 모드 · 독립된 데모 맵에서 전신 캐릭터가 손을 흔들고 양팔을 편 뒤 앉았다 일어나는 모습">
    <source src="../../videos/body-v4/unreal-play.mp4" type="video/mp4" />
    <a href="../../videos/body-v4/unreal-play.mp4">Unreal 게임 모드 영상 열기</a>
  </video>
  <figcaption class="mt-2 text-sm"><strong>Unreal 게임 모드</strong> · 10초 · 1600 × 900 · <a href="../../videos/body-v4/unreal-play.mp4">MP4 원본 열기</a></figcaption>
</figure>

Blender와 Unreal에서 301개 시점의 본 위치와 표정 곡선 8개를 비교했습니다. 본 위치의 평균 차이는 0.0011mm였고, 최대 차이는 오른손 중지 끝에서 약 0.124mm였습니다. 두 눈을 감는 다섯 시점도 일치했습니다.

이번 몸통은 수트를 입은 상태로 만들었습니다. 기존 헤드 크기를 유지해 신발과 단발을 포함한 높이는 약 199.92cm입니다. 본을 직접 회전하는 FK 방식으로 움직이며, 영상은 별도 의상 물리 없이 제작한 10초짜리 테스트 동작입니다.

## 각도별 렌더

원하는 묶음을 펼쳐 정지 화면을 비교할 수 있습니다. 그림을 누르면 큰 이미지가 열립니다.

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">전신 · 정면과 양옆, 앞뒤 사선, 후면, 얼굴 8장</summary>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-front.webp" target="_blank" rel="noopener" aria-label="정면 확대 보기">
    <img alt="정면" src="../../images/body-v4/render-front-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">정면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-back.webp" target="_blank" rel="noopener" aria-label="후면 확대 보기">
    <img alt="후면" src="../../images/body-v4/render-back-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">후면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-side.webp" target="_blank" rel="noopener" aria-label="왼쪽 옆모습 확대 보기">
    <img alt="왼쪽 옆모습" src="../../images/body-v4/render-side-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">왼쪽 옆모습</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-left.webp" target="_blank" rel="noopener" aria-label="오른쪽 옆모습 확대 보기">
    <img alt="오른쪽 옆모습" src="../../images/body-v4/render-left-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">오른쪽 옆모습</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-near.webp" target="_blank" rel="noopener" aria-label="오른쪽 사선 확대 보기">
    <img alt="오른쪽 사선" src="../../images/body-v4/render-near-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">오른쪽 사선</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-turn.webp" target="_blank" rel="noopener" aria-label="왼쪽 사선 확대 보기">
    <img alt="왼쪽 사선" src="../../images/body-v4/render-turn-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">왼쪽 사선</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-rear.webp" target="_blank" rel="noopener" aria-label="후면 사선 확대 보기">
    <img alt="후면 사선" src="../../images/body-v4/render-rear-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">후면 사선</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-portrait.webp" target="_blank" rel="noopener" aria-label="옷깃과 얼굴 확대 보기">
    <img alt="옷깃과 얼굴" src="../../images/body-v4/render-portrait-preview.webp" width="660" height="746" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">옷깃과 얼굴</figcaption>
</figure>
</div>

</details>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">옆머리를 내린 단발 2장</summary>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-drape-front.webp" target="_blank" rel="noopener" aria-label="양쪽 옆머리를 내린 정면 확대 보기">
    <img alt="양쪽 옆머리를 내린 정면" src="../../images/body-v4/render-drape-front-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">양쪽 옆머리를 내린 정면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-drape-side.webp" target="_blank" rel="noopener" aria-label="귀를 덮은 옆머리와 옷깃 확대 보기">
    <img alt="귀를 덮은 옆머리와 옷깃" src="../../images/body-v4/render-drape-side-preview.webp" width="660" height="1073" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">귀를 덮은 옆머리와 옷깃</figcaption>
</figure>
</div>

</details>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">몸통 단독판 4장</summary>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-body-front.webp" target="_blank" rel="noopener" aria-label="몸통 정면 확대 보기">
    <img alt="몸통 정면" src="../../images/body-v4/render-body-front-preview.webp" width="660" height="930" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">몸통 정면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-body-side.webp" target="_blank" rel="noopener" aria-label="몸통 측면 확대 보기">
    <img alt="몸통 측면" src="../../images/body-v4/render-body-side-preview.webp" width="660" height="930" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">몸통 측면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-body-back.webp" target="_blank" rel="noopener" aria-label="몸통 후면 확대 보기">
    <img alt="몸통 후면" src="../../images/body-v4/render-body-back-preview.webp" width="660" height="930" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">몸통 후면</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-body-turn.webp" target="_blank" rel="noopener" aria-label="몸통 사선 확대 보기">
    <img alt="몸통 사선" src="../../images/body-v4/render-body-turn-preview.webp" width="660" height="930" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">몸통 사선</figcaption>
</figure>
</div>

</details>

<details class="my-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
<summary class="cursor-pointer font-semibold text-[var(--accent)]">옷깃, 손가락, 무릎과 운동화 4장</summary>

<div class="mt-4 grid grid-cols-2 gap-3">
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-detail-collar.webp" target="_blank" rel="noopener" aria-label="목과 어깨의 봉제선 확대 보기">
    <img alt="목과 어깨의 봉제선" src="../../images/body-v4/render-detail-collar-preview.webp" width="660" height="540" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">목과 어깨의 봉제선</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-detail-hand.webp" target="_blank" rel="noopener" aria-label="손톱과 손목 시보리 확대 보기">
    <img alt="손톱과 손목 시보리" src="../../images/body-v4/render-detail-hand-preview.webp" width="660" height="849" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">손톱과 손목 시보리</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-detail-knee.webp" target="_blank" rel="noopener" aria-label="무릎 앞 주름과 옆선 확대 보기">
    <img alt="무릎 앞 주름과 옆선" src="../../images/body-v4/render-detail-knee-preview.webp" width="660" height="722" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">무릎 앞 주름과 옆선</figcaption>
</figure>
<figure style="margin:0;min-width:0">
  <a class="block rounded-lg bg-[#eef2f1]" href="../../images/body-v4/render-detail-shoe.webp" target="_blank" rel="noopener" aria-label="운동화의 끈과 밑창 확대 보기">
    <img alt="운동화의 끈과 밑창" src="../../images/body-v4/render-detail-shoe-preview.webp" width="660" height="438" loading="lazy" decoding="async" />
  </a>
  <figcaption class="mt-2 text-sm text-[var(--muted)]">운동화의 끈과 밑창</figcaption>
</figure>
</div>

</details>

## 검사 기록

조립용 헤드와 몸통을 따로 불러와 기본 단발, 내린 단발, 경량판을 각각 조립했습니다. GLB 동작 15개 시점에서 분리 조립본과 전신 파일의 정점 위치가 같았습니다. 아래 파일에서 비교 조건과 측정값을 확인할 수 있습니다.

- [원본과 LOD1의 면 교차 검사 864건 · CSV](../../documents/body-v4/contacts.csv)
- [교차를 검사한 부위와 자세 · JSON](../../documents/body-v4/contacts.json)
- [원화, 전신, 경량판의 실루엣 측정 · JSON](../../documents/body-v4/silhouette.json)
- [LOD1 파츠별 삼각형 수와 표면 오차 · JSON](../../documents/body-v4/lod1.json)
- [헤드와 몸통의 분리 조립 검사 · JSON](../../documents/body-v4/assembly.json)
- [Unreal 본 위치와 표정 곡선 비교 · JSON](../../documents/body-v4/unreal-animation.json)
