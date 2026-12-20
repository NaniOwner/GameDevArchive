---
title: "원화에서 게임용 3D 헤드까지"
description: "TRELLIS.2와 Hunyuan3D 2.1로 생성한 두상에서 출발해 Blender로 눈과 표정을 구현했습니다. V1부터 V4까지 같은 동작을 담은 영상 6편과 최종 360° 렌더를 비교합니다."
date: 2026-12-20
tags: ["Blender", "TRELLIS.2", "Hunyuan3D", "리토폴로지", "리깅"]
category: "캐릭터 제작"
draft: false
---

<video controls playsinline preload="none" poster="../../images/head-v4/v4-orbit.webp" width="1920" height="1080" aria-label="한 바퀴 회전하는 최종 헤드와 두피 가이드의 비교">
  <source src="../../videos/head-v4/v4-orbit.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v4-orbit.mp4">MP4 열기</a>
</video>

**V4 헤드 360°** · 10초 · [MP4 원본 열기](../../videos/head-v4/v4-orbit.mp4)

왼쪽은 기본 헤드이고 오른쪽은 헤어 뿌리를 배치할 두피 가이드를 얹은 모습입니다.

마지막으로 다시 손본 곳은 검은 동공이었습니다. 갈색 홍채의 간격을 원화에 맞췄는데도 정면을 보는 인상이 달랐습니다. 확대해 보니 원화의 동공은 홍채 한가운데에서 코 쪽으로 조금씩 치우쳐 있었습니다. 어느 단계에서 차이가 생겼는지 보려고 **같은 동작을 같은 순간에 멈춰** 비교했습니다.

[시선 영상 6편](#시선-영상-비교) · [비교 자료 73장](#전체-비교-자료) · [검사 기록 7개](#측정표와-검사-기록)

## 시선 영상 비교

모든 시선 영상은 7초, 초당 30프레임으로 같은 동작을 담았습니다. 왼쪽에는 얼굴 전체를, 오른쪽에는 눈을 정면에서 확대한 모습을 배치했습니다. 보고 싶은 단계를 펼쳐 같은 시점에서 비교할 수 있습니다.

| 시점 | 확인할 부분 |
| --- | --- |
| 0초 | 정면의 동공 위치와 양쪽 눈높이 |
| 2.50초 / 3.30초 | 위와 아래를 보는 눈꺼풀 |
| 3.77초 | 두 눈이 닫힌 경계 |
| 4.20초 / 5.13초 | 캐릭터 기준 오른눈과 왼눈 윙크 |

<details open>
<summary><strong>V4 최종 · 동공 보정 후</strong> · 7초</summary>

양쪽 눈의 무늬를 따로 만들고 동공 중심을 코 쪽과 위로 조금씩 옮겼습니다. 정면에서의 간격과 눈꺼풀이 닫히는 순간을 확인했습니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v4-final.webp" width="1920" height="1080" aria-label="V4 최종 · 동공 보정 후 시선과 윙크">
  <source src="../../videos/head-v4/v4-final.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v4-final.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v4-final.mp4)

</details>

<details>
<summary><strong>V1 · 독립 안구</strong> · 7초</summary>

안구를 따로 돌리고 눈꺼풀이 위아래 시선을 따라가도록 했습니다. 위를 볼 때 윗눈꺼풀이 얼마나 올라가는지 볼 수 있습니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v1-eyes.webp" width="1920" height="1080" aria-label="V1 · 독립 안구 시선과 윙크">
  <source src="../../videos/head-v4/v1-eyes.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v1-eyes.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v1-eyes.mp4)

</details>

<details>
<summary><strong>V2 · 눈매와 애교살</strong> · 7초</summary>

아래 눈꺼풀과 눈꼬리의 높이를 조정하고 속눈썹 뿌리를 다시 맞췄습니다. 한쪽 눈을 감을 때 좌우의 차이가 잘 보입니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v2-eyelids.webp" width="1920" height="1080" aria-label="V2 · 눈매와 애교살 시선과 윙크">
  <source src="../../videos/head-v4/v2-eyelids.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v2-eyelids.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v2-eyelids.mp4)

</details>

<details>
<summary><strong>V3 · 홍채와 눈썹</strong> · 7초</summary>

갈색 홍채의 테두리와 눈썹 결을 조정했습니다. 눈동자가 움직일 때 각막 반사광이 어디에 머무는지도 확인했습니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v3-iris.webp" width="1920" height="1080" aria-label="V3 · 홍채와 눈썹 시선과 윙크">
  <source src="../../videos/head-v4/v3-iris.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v3-iris.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v3-iris.mp4)

</details>

<details>
<summary><strong>V4 초안 · 피부색과 얼굴 비례</strong> · 7초</summary>

안구와 회전 중심을 함께 옮기고 이마와 볼, 목의 색을 원화에 맞췄습니다. 얼굴 전체를 V3와 비교하기 좋은 단계입니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v4-first.webp" width="1920" height="1080" aria-label="V4 초안 · 피부색과 얼굴 비례 시선과 윙크">
  <source src="../../videos/head-v4/v4-first.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v4-first.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v4-first.mp4)

</details>

<details>
<summary><strong>V4 중간 · 동공 보정 전</strong> · 7초</summary>

홍채 중심 간격을 맞춘 뒤의 모습입니다. 검은 동공 사이는 원화보다 약 1.4px 넓게 남아 있었습니다.

<video controls playsinline preload="none" poster="../../images/head-v4/v4-iris-fit.webp" width="1920" height="1080" aria-label="V4 중간 · 동공 보정 전 시선과 윙크">
  <source src="../../videos/head-v4/v4-iris-fit.mp4" type="video/mp4" />
  <a href="../../videos/head-v4/v4-iris-fit.mp4">MP4 열기</a>
</video>

[MP4 원본 열기](../../videos/head-v4/v4-iris-fit.mp4)

</details>

## 두 생성 모델 비교하기

`head.png`의 정면·측면·후면을 Sheet3D에서 분리했습니다. 두 생성 모델에는 검은 배경에 정리한 같은 1080 × 1080 정면 한 장만 넣었습니다. 로컬에서 Sheet3D의 TRELLIS.2와 AI3D의 Hunyuan3D 2.1을 시드 42로 실행했습니다.

<a href="../../images/head-v4/generation.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/generation.webp" width="2400" height="1512" loading="lazy" alt="위쪽은 TRELLIS.2, 아래쪽은 Hunyuan3D 2.1의 정면·사선·측면·후면 중립 재질 렌더" /></a>

_각각 24만 삼각형으로 맞춘 뒤 같은 조명으로 렌더했습니다. 눈꺼풀, 입술과 목 아래 단면을 비교했습니다._

Hunyuan 결과의 기본 표면에서 비다양체 모서리가 발견됐습니다. 같은 잠재 데이터를 512 해상도로 다시 디코딩하고 Marching Cubes로 외피를 추출했습니다. TRELLIS.2는 목 아래를 임시로 막고 복셀로 외피를 재구성했습니다.

정수리부터 목 끝까지의 높이와 외곽 중심을 맞춰 정투영한 뒤, 원화와 겹친 면적을 두 윤곽의 합집합 면적으로 나눴습니다. 이 값이 실루엣 IoU입니다.

| 생성 결과 | 정면 | 측면 | 후면 |
| --- | --- | --- | --- |
| TRELLIS.2 | 95.2% | 87.0% | 97.0% |
| Hunyuan3D 2.1 | 89.8% | 83.1% | 91.7% |

이 캐릭터에서는 TRELLIS.2 쪽이 세 방향의 외곽과 눈꺼풀·입술의 굴곡을 더 잘 살렸습니다. 측면에서 눈에 띄게 남은 뒤통수와 목의 깊이 차이는 측면 원화를 보며 조정했습니다. 보정 후 측면 IoU는 94.6%였습니다. 이때부터는 추가 원화를 활용했으므로 최초 생성 결과와 구분했습니다.

<a href="../../images/head-v4/fit.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/fit.webp" width="2060" height="1860" loading="lazy" alt="두 모델의 실루엣과 TRELLIS.2를 추가 보정한 뒤의 실루엣을 세 방향에서 비교한 마스크" /></a>

_외곽이 잘 겹쳐도 눈과 입이 어떻게 움직일지는 별도로 확인해야 합니다._

## 표정에 맞춰 면 배치하기

초기에 삼각형 2만 4천 개로 줄인 모델에서는 눈과 얼굴이 붙어 있었습니다. 눈을 감고 입을 벌리려면 그 움직임을 따라 면이 접혀야 했습니다. Dan Ulrich의 Blender Human Base Meshes 1.4.1에 포함된 애니메이션용 헤드(CC0)를 보정한 두상에 맞추고, 눈꺼풀과 입 안쪽을 다시 잡아 사각면으로 세분화했습니다.

<a href="../../images/head-v4/topology.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topology.webp" width="2020" height="858" loading="lazy" alt="얼굴에 맞춘 초기 사각형 메시를 정면과 사선, 측면에서 본 모습" /></a>

_초기 피팅. 뒤통수에서 귀, 목으로 이어지는 면의 흐름도 함께 조정했습니다._

한쪽 눈꺼풀의 경계에는 정점 40개를 썼습니다. 입술에는 정점 76개씩 이어진 루프 네 줄을 두고, 목 아래는 몸통과 연결할 수 있도록 정점 72개의 경계로 열어 두었습니다.

<a href="../../images/head-v4/loops.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/loops.webp" width="1600" height="458" loading="lazy" alt="눈 주위를 감싸는 녹색 루프와 입술의 주황색 루프를 표시한 와이어프레임" /></a>

## 눈을 감을 때 생긴 문제

각 눈에 독립된 구형 안구를 넣자 눈 안쪽에 있던 면이 안구와 겹쳤습니다. 안구를 감싸는 안와의 단면을 다시 맞춘 뒤 양쪽 안구에 `Eye.L`과 `Eye.R` 본을 연결했습니다. 위아래를 볼 때는 눈꺼풀이 따라와야 하지만, 눈을 감는 순간에는 시선이 어디를 향하든 눈꺼풀이 완전히 닫혀야 합니다.

<a href="../../images/head-v4/socket.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/socket.webp" width="1480" height="770" loading="lazy" alt="안구와 안와가 겹친 단면과 안구의 곡률에 맞춰 피부 안쪽 면을 조정한 단면" /></a>

_눈 주변을 단면으로 잘라 각막이 지나갈 공간을 확인했습니다._

눈 감기 값이 커지는 만큼 상하 시선의 영향을 줄였습니다. 예를 들어 위로 16°를 보고 있더라도 눈을 절반 감으면 위쪽 모프는 최대 0.5만 적용됩니다. 눈을 완전히 감으면 감김 모프만 남습니다.

눈꺼풀의 상하 연동 범위는 위로 16°, 아래로 20°로 제한하고 속눈썹에도 같은 값을 적용했습니다. 눈마다 위 65가닥, 아래 23가닥이 눈꺼풀을 따라갑니다. V2에서는 아래 눈꺼풀에서 볼까지의 단면을 보면서 애교살의 볼륨과 눈꼬리를 조정했고, 감을 때의 형태도 함께 수정했습니다.

<a href="../../images/head-v4/lid.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid.webp" width="1540" height="522" loading="lazy" alt="원화와 눈매 보정 전후의 눈꼬리, 애교살 및 아래 속눈썹 비교" /></a>

## 홍채와 동공을 따로 재기

V3에서는 눈 한쪽을 원화와 같은 크기로 확대해 갈색 홍채의 어두운 테두리를 줄이고 아랫부분의 색을 밝게 조절했습니다. 각막에 하얗게 맺히는 반사광은 안구에만 영향을 주는 조명으로 만들었습니다. 눈썹은 4K 색상 맵과 거칠기 맵에 앞머리부터 꼬리까지 털이 눕는 방향을 나눠 표현했습니다.

<a href="../../images/head-v4/iris.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris.webp" width="1540" height="863" loading="lazy" alt="원화와 V2, V3의 양쪽 눈, 확대된 눈썹 결, 홍채와 각막 반사광" /></a>

한쪽 눈만 중심을 맞춰 비교하면 양쪽 눈 사이의 오차는 보이지 않습니다. 그래서 V4에서는 머리와 목의 높이를 300mm로 통일하고 정면 전체를 원화 배율에 맞췄습니다. 안구와 회전 중심을 한 쌍으로 묶어 양쪽으로 각각 1.37mm씩 벌리고 뒤로 3.25mm, 위로 1.79mm 옮겼습니다. 두 안구의 회전 중심 간격은 68.44mm에서 71.18mm가 됐습니다.

처음에는 갈색 홍채의 바깥 경계를 기준으로 눈 간격을 맞췄습니다. 반사광을 피해 **검은 동공의 경계에 따로 원을 맞춰 보니** 아직 약 1.4px 차이가 났습니다. 안구 위치는 유지하고 왼눈과 오른눈의 텍스처를 나눠 동공 위치와 반지름을 조정했습니다.

| 정면 기준 | 동공 간격 | 홍채 간격 |
| --- | --- | --- |
| 원화 | 187.6px | 189.1px |
| V3 | 181.8px | 181.8px |
| V4 중간 | 189.0px | 189.1px |
| V4 최종 | 187.6px | 189.1px |

<a href="../../images/head-v4/pupils.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/pupils.webp" width="1540" height="1075" loading="lazy" alt="원화, V3, V4 중간과 최종의 동공 중심을 수직선으로 표시한 비교" /></a>

_원화의 정수리부터 목 끝까지 약 797px에 맞춰 추정한 수평 간격입니다. 경계를 읽는 위치에 따라 값은 조금 달라집니다._

## 피부색과 얼굴 윤곽 맞추기

V3는 이마와 턱이 밝고 볼과 목에서 붉은 기가 빠져 보였습니다. 정면 조명을 맞추고 부위별로 색을 조정했습니다. 예를 들어 볼의 RGB는 원화가 `238, 188, 169`이고 V3가 `224, 206, 200`이었습니다. V4에서는 `238, 188, 168`이 됐습니다.

<a href="../../images/head-v4/portrait.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/portrait.webp" width="1540" height="1154" loading="lazy" alt="왼쪽부터 원화, 밝고 차가운 피부색의 V3, 피부색과 눈 간격을 보정한 V4의 정면" /></a>

이마·볼·콧대·아랫입술·목 등 11곳에서 작은 영역의 RGB 중앙값을 구해 좌우를 평균했습니다. 8비트 기준으로 세 채널의 평균 절대 차이는 V3의 21.21에서 V4의 0.55로 줄었습니다. 이 수치는 해당 표본과 정면 렌더의 조명 조건에 한정됩니다. 게임 안의 조명과 노출에 따라 피부색은 달라질 수 있습니다.

정면에서 잘 보이지 않는 코끝의 깊이, 입술이 닿는 선, 턱과 목이 만나는 지점은 옆에서 맞췄습니다. 귀 안쪽 주름과 콧방울 외곽은 원화보다 부드럽게 남았습니다.

<a href="../../images/head-v4/profile.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/profile.webp" width="1540" height="1584" loading="lazy" alt="원화, V3, V4의 옆모습과 뒷모습에서 이마와 코, 귀, 뒤통수, 목선을 비교한 렌더" /></a>

입을 벌리면 입 안쪽이 비어 보였습니다. 앞쪽 치아 20개와 혀를 별도 메시로 만들고, 아래 치아와 혀에 턱이 열리는 값을 전달했습니다. 원화에서 확인할 수 없는 구강 내부는 표정 테스트에 필요한 범위에서 추정했습니다.

<a href="../../images/head-v4/mouth.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/mouth.webp" width="1540" height="949" loading="lazy" alt="입을 벌린 기본 헤드와 치아와 혀를 더한 버전의 정면 및 사선 표정" /></a>

## 리깅을 보존했는지 확인하기

V3와 V4를 비교해 얼굴의 정점 12,181개와 사각면 12,144개의 연결 순서, UV와 심, 스킨 가중치, 셰이프 키 순서를 확인했습니다. 본 4개의 계층과 회전축, 조작 속성 11개와 드라이버 18개도 유지했습니다. 두 안구와 속눈썹을 더한 기본 헤드는 삼각형 37,728개이고 구강까지 포함하면 43,716개입니다.

- **시선과 표정 414개 조합**에서 안구와 얼굴, 안구와 속눈썹이 교차하지 않았습니다. 속눈썹 176가닥의 뿌리는 모두 피부에 닿았습니다.
- **두 눈을 감은 상태**에서 정면 시선을 유지하고 수평 ±60°, 수직 ±45° 범위의 225개 시점으로 확인했습니다. GLB의 삼각형을 직교 투영했을 때 두 눈 모두 노출된 안구 픽셀이 없었습니다.
- **FBX와 GLB**는 Blender 5.3.1로 다시 불러와 양쪽 눈의 독립 회전과 표정 변형을 확인했습니다. 게임 엔진에서의 재질과 성능 검증은 남아 있습니다.

## 헤어를 붙이기 전

마지막으로 머리카락이 시작될 위치를 정했습니다. 두피 가이드는 독립된 사각면 메시로 만들고 머리 본을 따라가게 했습니다. 정지 상태에서 118,400개 지점을 검사했을 때 두피와 가이드 사이의 거리는 약 2.04~2.48mm였습니다.

<a href="../../images/head-v4/guide.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/guide.webp" width="1540" height="1272" loading="lazy" alt="단발 원화와 V4 위에 놓은 청록색 두피 가이드의 정면, 측면, 후면" /></a>

_금색 테두리는 머리카락이 시작될 위치입니다. 앞머리에 가려진 부분은 원화를 참고해 추정했습니다._

다음 작업은 이 가이드 위에 가르마와 단발의 바깥 실루엣을 잡는 일입니다. 귀 앞의 잔머리와 목덜미는 머리가 돌아갈 때 눈과 옷깃을 어떻게 스치는지 함께 확인할 예정입니다.

## 전체 비교 자료

생성 입력 예시부터 최종 렌더까지 73장을 모았습니다. 본문에 나온 12장도 해당 단계에 포함했습니다. 제목을 펼쳐 이미지를 누르면 새 탭에서 크게 볼 수 있습니다.

<details>
<summary><strong>헤드 생성과 외곽 비교</strong> · 8장</summary>


**01 · 생성 입력용 정면 축소본**

<a href="../../images/head-v4/gen-08.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-08.webp" width="440" height="440" loading="lazy" alt="생성 입력용 정면 축소본" /></a>

**02 · TRELLIS.2 초기 형상**

<a href="../../images/head-v4/gen-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-05.webp" width="1440" height="480" loading="lazy" alt="TRELLIS.2 초기 형상" /></a>

**03 · Hunyuan3D 초기 형상**

<a href="../../images/head-v4/gen-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-06.webp" width="1440" height="480" loading="lazy" alt="Hunyuan3D 초기 형상" /></a>

**04 · Hunyuan3D 외피 재구성**

<a href="../../images/head-v4/gen-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-07.webp" width="1440" height="480" loading="lazy" alt="Hunyuan3D 외피 재구성" /></a>

**05 · 두 모델의 정면·사선·측면·후면**

<a href="../../images/head-v4/generation.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/generation.webp" width="2400" height="1512" loading="lazy" alt="두 모델의 정면·사선·측면·후면" /></a>

**06 · 원화와 외곽선이 겹치는 정도**

<a href="../../images/head-v4/fit.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/fit.webp" width="2060" height="1860" loading="lazy" alt="원화와 외곽선이 겹치는 정도" /></a>

**07 · TRELLIS.2 보정 후 세 방향**

<a href="../../images/head-v4/gen-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-03.webp" width="1440" height="480" loading="lazy" alt="TRELLIS.2 보정 후 세 방향" /></a>

**08 · 삼각형 2만 4천 개로 줄인 정적 모델**

<a href="../../images/head-v4/gen-04.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/gen-04.webp" width="1760" height="440" loading="lazy" alt="삼각형 2만 4천 개로 줄인 정적 모델" /></a>

</details>

<details>
<summary><strong>리토폴로지와 표정</strong> · 11장</summary>


**01 · 보정한 두상과 피팅 전 베이스 메시**

<a href="../../images/head-v4/topo-01.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-01.webp" width="1550" height="920" loading="lazy" alt="보정한 두상과 피팅 전 베이스 메시" /></a>

**02 · 정면과 양쪽 각도의 첫 피팅**

<a href="../../images/head-v4/topology.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topology.webp" width="2020" height="858" loading="lazy" alt="정면과 양쪽 각도의 첫 피팅" /></a>

**03 · 옆선에 맞춘 표면 보정**

<a href="../../images/head-v4/topo-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-03.webp" width="1440" height="778" loading="lazy" alt="옆선에 맞춘 표면 보정" /></a>

**04 · 눈·입 주위의 에지 루프**

<a href="../../images/head-v4/loops.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/loops.webp" width="1600" height="458" loading="lazy" alt="눈·입 주위의 에지 루프" /></a>

**05 · 눈과 입 안쪽을 정리한 표면**

<a href="../../images/head-v4/topo-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-05.webp" width="1460" height="834" loading="lazy" alt="눈과 입 안쪽을 정리한 표면" /></a>

**06 · 얼굴·귀·구강의 UV 배치**

<a href="../../images/head-v4/topo-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-06.webp" width="1350" height="1350" loading="lazy" alt="얼굴·귀·구강의 UV 배치" /></a>

**07 · 얼굴에 색을 입힌 첫 렌더**

<a href="../../images/head-v4/topo-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-07.webp" width="1184" height="740" loading="lazy" alt="얼굴에 색을 입힌 첫 렌더" /></a>

**08 · 초기 눈 감기와 입 벌리기**

<a href="../../images/head-v4/topo-08.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-08.webp" width="1560" height="650" loading="lazy" alt="초기 눈 감기와 입 벌리기" /></a>

**09 · 눈 감김을 수정한 뒤의 표정**

<a href="../../images/head-v4/topo-09.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-09.webp" width="1560" height="650" loading="lazy" alt="눈 감김을 수정한 뒤의 표정" /></a>

**10 · 얼굴 메시와 목의 연결 경계**

<a href="../../images/head-v4/topo-10.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-10.webp" width="2400" height="1760" loading="lazy" alt="얼굴 메시와 목의 연결 경계" /></a>

**11 · 눈 감기와 미소 등 여섯 자세**

<a href="../../images/head-v4/topo-11.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/topo-11.webp" width="2240" height="1460" loading="lazy" alt="눈 감기와 미소 등 여섯 자세" /></a>

</details>

<details>
<summary><strong>V1 · 독립 안구와 눈꺼풀</strong> · 11장</summary>


**01 · 안구와 겹치는 안와의 단면**

<a href="../../images/head-v4/socket.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/socket.webp" width="1480" height="770" loading="lazy" alt="안구와 겹치는 안와의 단면" /></a>

**02 · 독립 안구의 형태와 첫 피팅**

<a href="../../images/head-v4/eyes-02.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-02.webp" width="1256" height="1106" loading="lazy" alt="독립 안구의 형태와 첫 피팅" /></a>

**03 · 기본·반감김·완전히 감긴 눈**

<a href="../../images/head-v4/eyes-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-03.webp" width="1126" height="1480" loading="lazy" alt="기본·반감김·완전히 감긴 눈" /></a>

**04 · 안구 회전과 눈꺼풀 연동**

<a href="../../images/head-v4/eyes-04.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-04.webp" width="1520" height="945" loading="lazy" alt="안구 회전과 눈꺼풀 연동" /></a>

**05 · 속눈썹이 닿는 위치**

<a href="../../images/head-v4/eyes-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-05.webp" width="1530" height="940" loading="lazy" alt="속눈썹이 닿는 위치" /></a>

**06 · 한쪽 눈 감기 확대**

<a href="../../images/head-v4/eyes-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-06.webp" width="1080" height="438" loading="lazy" alt="한쪽 눈 감기 확대" /></a>

**07 · 시선과 감김 값이 표시된 영상 프레임**

<a href="../../images/head-v4/eyes-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-07.webp" width="1248" height="702" loading="lazy" alt="시선과 감김 값이 표시된 영상 프레임" /></a>

**08 · 초기 안구 조작 화면**

<a href="../../images/head-v4/eyes-08.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-08.webp" width="1340" height="854" loading="lazy" alt="초기 안구 조작 화면" /></a>

**09 · 정면과 윙크의 눈꺼풀 경계**

<a href="../../images/head-v4/eyes-09.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-09.webp" width="1824" height="1140" loading="lazy" alt="정면과 윙크의 눈꺼풀 경계" /></a>

**10 · 좌우 윙크와 여섯 시선**

<a href="../../images/head-v4/eyes-10.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-10.webp" width="1960" height="1522" loading="lazy" alt="좌우 윙크와 여섯 시선" /></a>

**11 · 원화와 V1의 정면·측면·눈 비교**

<a href="../../images/head-v4/eyes-11.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/eyes-11.webp" width="1624" height="1118" loading="lazy" alt="원화와 V1의 정면·측면·눈 비교" /></a>

</details>

<details>
<summary><strong>V2 · 눈매와 애교살</strong> · 7장</summary>


**01 · 눈매와 눈꼬리의 첫 조정**

<a href="../../images/head-v4/lid-01.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-01.webp" width="1540" height="522" loading="lazy" alt="눈매와 눈꼬리의 첫 조정" /></a>

**02 · 애교살 높이와 눈 밑의 부피**

<a href="../../images/head-v4/lid-02.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-02.webp" width="1540" height="522" loading="lazy" alt="애교살 높이와 눈 밑의 부피" /></a>

**03 · 쌍꺼풀과 눈 밑 혈색**

<a href="../../images/head-v4/lid-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-03.webp" width="1540" height="522" loading="lazy" alt="쌍꺼풀과 눈 밑 혈색" /></a>

**04 · 원화와 V2의 눈매**

<a href="../../images/head-v4/lid.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid.webp" width="1540" height="522" loading="lazy" alt="원화와 V2의 눈매" /></a>

**05 · 눈매를 바꾼 후 얼굴 인상**

<a href="../../images/head-v4/lid-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-05.webp" width="1514" height="1096" loading="lazy" alt="눈매를 바꾼 후 얼굴 인상" /></a>

**06 · 윙크와 시선 끝값**

<a href="../../images/head-v4/lid-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-06.webp" width="1514" height="1027" loading="lazy" alt="윙크와 시선 끝값" /></a>

**07 · 눈 주변 메시와 리그 검사**

<a href="../../images/head-v4/lid-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/lid-07.webp" width="1490" height="982" loading="lazy" alt="눈 주변 메시와 리그 검사" /></a>

</details>

<details>
<summary><strong>V3 · 홍채와 눈썹</strong> · 8장</summary>


**01 · 홍채의 갈색 띠와 테두리**

<a href="../../images/head-v4/iris-01.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-01.webp" width="1540" height="509" loading="lazy" alt="홍채의 갈색 띠와 테두리" /></a>

**02 · 각막 반사광의 모양과 밝기**

<a href="../../images/head-v4/iris-02.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-02.webp" width="1540" height="509" loading="lazy" alt="각막 반사광의 모양과 밝기" /></a>

**03 · 눈썹 앞머리와 꼬리의 결**

<a href="../../images/head-v4/iris-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-03.webp" width="1540" height="596" loading="lazy" alt="눈썹 앞머리와 꼬리의 결" /></a>

**04 · 윗눈꺼풀과 눈썹의 명암**

<a href="../../images/head-v4/iris-04.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-04.webp" width="1540" height="598" loading="lazy" alt="윗눈꺼풀과 눈썹의 명암" /></a>

**05 · 홍채·반사광·눈썹의 최종 비교**

<a href="../../images/head-v4/iris.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris.webp" width="1540" height="863" loading="lazy" alt="홍채·반사광·눈썹의 최종 비교" /></a>

**06 · V2와 V3의 정면 인상**

<a href="../../images/head-v4/iris-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-06.webp" width="1540" height="937" loading="lazy" alt="V2와 V3의 정면 인상" /></a>

**07 · 카메라 각도에 따른 반사광**

<a href="../../images/head-v4/iris-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-07.webp" width="1432" height="973" loading="lazy" alt="카메라 각도에 따른 반사광" /></a>

**08 · 위아래 시선과 감김**

<a href="../../images/head-v4/iris-08.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/iris-08.webp" width="1432" height="858" loading="lazy" alt="위아래 시선과 감김" /></a>

</details>

<details>
<summary><strong>V4 · 얼굴 형태와 색 보정</strong> · 10장</summary>


**01 · 홍채 간격과 눈높이의 첫 보정**

<a href="../../images/head-v4/v4-01.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-01.webp" width="1540" height="563" loading="lazy" alt="홍채 간격과 눈높이의 첫 보정" /></a>

**02 · 피부색과 조명 조정**

<a href="../../images/head-v4/v4-02.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-02.webp" width="1540" height="931" loading="lazy" alt="피부색과 조명 조정" /></a>

**03 · 입술이 닿는 선과 입꼬리**

<a href="../../images/head-v4/v4-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-03.webp" width="1540" height="932" loading="lazy" alt="입술이 닿는 선과 입꼬리" /></a>

**04 · 코끝과 턱선·뒤통수**

<a href="../../images/head-v4/v4-04.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-04.webp" width="1540" height="867" loading="lazy" alt="코끝과 턱선·뒤통수" /></a>

**05 · 눈꼬리와 옆에서 보이는 흰자**

<a href="../../images/head-v4/v4-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-05.webp" width="1540" height="794" loading="lazy" alt="눈꼬리와 옆에서 보이는 흰자" /></a>

**06 · 정면과 측면에서 본 홍채**

<a href="../../images/head-v4/v4-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-06.webp" width="1540" height="781" loading="lazy" alt="정면과 측면에서 본 홍채" /></a>

**07 · 귓바퀴와 귓불의 형태**

<a href="../../images/head-v4/v4-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-07.webp" width="1540" height="1269" loading="lazy" alt="귓바퀴와 귓불의 형태" /></a>

**08 · 코와 귀 주변의 피부색**

<a href="../../images/head-v4/v4-08.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-08.webp" width="1540" height="1135" loading="lazy" alt="코와 귀 주변의 피부색" /></a>

**09 · 피부 결 및 입술 표현**

<a href="../../images/head-v4/v4-09.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-09.webp" width="1540" height="1193" loading="lazy" alt="피부 결 및 입술 표현" /></a>

**10 · 코 아랫면과 입술의 연결**

<a href="../../images/head-v4/v4-10.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-10.webp" width="1540" height="1099" loading="lazy" alt="코 아랫면과 입술의 연결" /></a>

</details>

<details>
<summary><strong>V4 · 세부 비교와 두피 가이드</strong> · 11장</summary>


**01 · 원화·V3·V4 정면 비교**

<a href="../../images/head-v4/portrait.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/portrait.webp" width="1540" height="1154" loading="lazy" alt="원화·V3·V4 정면 비교" /></a>

**02 · 콧방울과 입꼬리의 각도**

<a href="../../images/head-v4/v4-12.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-12.webp" width="1540" height="937" loading="lazy" alt="콧방울과 입꼬리의 각도" /></a>

**03 · 옆에서 보이는 눈과 콧방울·귀**

<a href="../../images/head-v4/v4-13.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-13.webp" width="1540" height="1363" loading="lazy" alt="옆에서 보이는 눈과 콧방울·귀" /></a>

**04 · 안구 회전과 눈꺼풀의 동작 범위**

<a href="../../images/head-v4/v4-14.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-14.webp" width="1540" height="912" loading="lazy" alt="안구 회전과 눈꺼풀의 동작 범위" /></a>

**05 · 최종 측면과 뒤통수**

<a href="../../images/head-v4/profile.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/profile.webp" width="1540" height="1584" loading="lazy" alt="최종 측면과 뒤통수" /></a>

**06 · 눈매·입술·귀와 턱의 최종 형태**

<a href="../../images/head-v4/v4-16.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-16.webp" width="1540" height="1641" loading="lazy" alt="눈매·입술·귀와 턱의 최종 형태" /></a>

**07 · 치아와 혀를 추가한 구강 옵션**

<a href="../../images/head-v4/mouth.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/mouth.webp" width="1540" height="949" loading="lazy" alt="치아와 혀를 추가한 구강 옵션" /></a>

**08 · 단발 원화와 두피 가이드**

<a href="../../images/head-v4/guide.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/guide.webp" width="1540" height="1272" loading="lazy" alt="단발 원화와 두피 가이드" /></a>

**09 · 가르마와 귀 주변 뿌리 위치**

<a href="../../images/head-v4/v4-19.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-19.webp" width="1540" height="1254" loading="lazy" alt="가르마와 귀 주변 뿌리 위치" /></a>

**10 · 동공과 홍채의 간격을 따로 측정한 결과**

<a href="../../images/head-v4/pupils.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/pupils.webp" width="1540" height="1075" loading="lazy" alt="동공과 홍채의 간격을 따로 측정한 결과" /></a>

**11 · 여러 각도의 최종 얼굴 윤곽**

<a href="../../images/head-v4/v4-21.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/v4-21.webp" width="1540" height="1468" loading="lazy" alt="여러 각도의 최종 얼굴 윤곽" /></a>

</details>

<details>
<summary><strong>V4 · 최종 렌더</strong> · 7장</summary>


**01 · 정면**

<a href="../../images/head-v4/views-01.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-01.webp" width="1296" height="1728" loading="lazy" alt="정면" /></a>

**02 · 왼쪽 얼굴 사선**

<a href="../../images/head-v4/views-02.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-02.webp" width="1296" height="1728" loading="lazy" alt="왼쪽 얼굴 사선" /></a>

**03 · 오른쪽 얼굴 사선**

<a href="../../images/head-v4/views-03.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-03.webp" width="1220" height="1520" loading="lazy" alt="오른쪽 얼굴 사선" /></a>

**04 · 측면**

<a href="../../images/head-v4/views-04.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-04.webp" width="1296" height="1728" loading="lazy" alt="측면" /></a>

**05 · 후면**

<a href="../../images/head-v4/views-05.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-05.webp" width="1296" height="1728" loading="lazy" alt="후면" /></a>

**06 · 얼굴 확대**

<a href="../../images/head-v4/views-06.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-06.webp" width="1309" height="1463" loading="lazy" alt="얼굴 확대" /></a>

**07 · 두 눈 확대**

<a href="../../images/head-v4/views-07.webp" target="_blank" rel="noopener"><img src="../../images/head-v4/views-07.webp" width="1470" height="684" loading="lazy" alt="두 눈 확대" /></a>

</details>

## 측정표와 검사 기록

리깅과 외형을 관리하며 남긴 CSV입니다. V2와 V3의 자세별 기록은 내용이 같고, 눈을 감았을 때의 노출 검사 결과는 V1부터 V4까지 같아 각각 한 파일로 묶었습니다.

- [리토폴로지 직후 표정 검사](../../documents/head-v4/retopo-poses.csv)
- [V1 독립 안구의 자세별 검사](../../documents/head-v4/v1-poses.csv)
- [V2와 V3의 눈꺼풀 및 속눈썹 검사](../../documents/head-v4/v2-v3-poses.csv)
- [V4 시선과 표정 414개 조합](../../documents/head-v4/Eye_Pose_Checks.csv)
- [눈 감김 225개 시점](../../documents/head-v4/Globe_Visibility.csv)
- [원화와 각 단계의 동공 및 홍채 중심](../../documents/head-v4/Eye_Centers.csv)
- [얼굴과 목 11개 영역의 색상](../../documents/head-v4/Skin_Color.csv)
