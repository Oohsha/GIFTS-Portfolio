# NEON_REVENANT

사이버 포트폴리오의 `projects` 폴더에 넣기 위한 Phaser.js 기반 2D 네온 픽셀 액션 게임입니다.

## 컨셉

버려진 프로젝트 슬롯에서 깨어난 데이터 망령이 손상된 시스템 구역을 돌파하고 `ROOT_CORE`를 복구하는 웹 게임입니다.
캐릭터/적/보스 그래픽은 이미지 파일 없이 JavaScript 코드로 생성한 픽셀 스프라이트를 사용합니다.

## 실행 방법

1. `neon-revenant` 폴더를 포트폴리오의 `projects` 폴더 안에 넣습니다.
2. `projects/neon-revenant/index.html`을 실행합니다.
3. Phaser.js CDN을 사용하므로 인터넷 연결 상태에서 실행하는 것을 권장합니다.

## 조작법

- A / D: 이동
- W / SPACE: 점프
- SHIFT: 대시
- J: 공격
- K: 패링
- 1: TRACE_CUT
- 2: FIREWALL
- 3: OVERLOAD
- L: ROLLBACK
- ESC: 노드맵으로 돌아가기

## 구현 기능

- Phaser.js 게임 루프
- 코드 생성 픽셀 스프라이트
- 2D 플랫폼 이동
- 점프 / 대시
- 공격 콤보
- 패링 시스템
- 스킬 4종
- 적 AI 4종
- 보스 패턴
- 노드맵 스테이지 선택
- 스토리 인트로
- 전투 로그 UI
- 체력 / 에너지 HUD
- localStorage 저장
- 포트폴리오 사이버 톤에 맞춘 네온 UI

## 포트폴리오 app.js 추가 예시

`myProjects` 배열에 아래 객체를 추가하세요.

```js
{
    title: "NEON_REVENANT",
    desc: "Phaser.js와 코드 생성 픽셀 스프라이트로 구현한 사이버 액션 게임. 공격, 패링, 대시, 스킬, 적 AI, 보스전, 노드맵, 저장 시스템을 포함합니다.",
    link: "./projects/neon-revenant/index.html"
}
```

`loaderMessages`에 아래 항목을 추가하세요.

```js
"NEON_REVENANT": "Booting Neon Revenant..."
```

## 주의

- 외부 이미지 파일은 없습니다.
- Phaser.js와 Google Fonts는 CDN을 사용합니다.
- 완전히 오프라인으로 만들고 싶다면 Phaser 파일을 직접 다운로드해서 로컬로 연결하면 됩니다.

## 2026-06-16 Air Monster Crash Fix

- POPUP_DRONE 공격을 직접 데미지 방식에서 안전한 투사체 충돌 방식으로 변경했습니다.
- 투사체 충돌 처리에 런타임 가드 코드를 추가해, 플레이어가 맞거나 패링해도 게임 루프가 멈추지 않도록 했습니다.
- 투사체 개수, 플로팅 텍스트 개수, HUD/외부 로그 갱신 간격을 제한해 장시간 플레이 중 누적 렉을 줄였습니다.
- 공중 몬스터는 플랫폼 충돌에서 제외하고, y좌표 직접 수정 대신 velocity 기반 호버링으로 변경했습니다.
- 대시 중 이동 입력이 대시 속도를 덮어쓰지 않도록 dashUntil 상태를 추가했습니다.
- 더블 점프를 다시 적용하고, DOUBLE_JUMP 이펙트를 안전 호출 방식으로 변경했습니다.

## 2026-06-16 Drone Dive Pattern Patch

- POPUP_DRONE의 공격을 유저 방향 직선 투사체에서 공중에서 플레이어를 향해 일자로 돌진하는 DIVE_LOCK 패턴으로 변경했습니다.
- 드론 돌진 전 붉은 경고선이 표시되며, 돌진 중 플레이어와 닿으면 DRONE_DIVE 피해가 들어갑니다.
- K 패링 타이밍에 맞추면 DIVE_PARRIED가 발생하고 드론이 스턴됩니다.
- 돌진 후 드론은 원래 공중 고도로 복귀한 뒤 다시 호버링합니다.


## 2026-06-16 Retro Room iframe 대응

- `window.self !== window.top` 감지 시 자동으로 iframe 전용 임베드 모드가 적용됩니다.
- 레트로 룸의 `NEXT PROJECT` 책상에서 `../neon-revenant/index.html`을 iframe으로 실행하도록 맞췄습니다.
- iframe 안에서는 사이드 설명 패널과 하단 조작 카드가 숨겨지고, Phaser 캔버스가 16:9 비율을 유지하며 화면에 맞게 축소됩니다.
