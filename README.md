# longform-guide
영상 한 편이 만들어지는 과정 · Longform 영상 제작 파이프라인 한국어 매뉴얼

[제작 가이드](https://daechanlife81.github.io/longform-guide/)는 기획에서 공개 이후의 검증까지 다룹니다. 문서 예제만으로 첫 장면을 설계할 수 있습니다. 실제 제작 CLI는 별도 권한이 필요합니다.

## 원고 관리

Node.js 24에서 `npm install --no-package-lock` 후 `npm run dev`로 미리 봅니다. 원고는 `book` 아래 주제별 Markdown 파일에 있습니다. 각 문서의 첫 줄은 `# 영문주소 한국어 제목`, 다음 줄은 검색 결과에 쓰이는 요약입니다. 영상 해설은 영문주소로 `library.mjs`의 공개 영상 목록을 참조합니다.

`npm run build`로 사이트와 한국어 검색 색인을 만들고 내부 링크와 공개 범위를 검사합니다. 생성한 문서는 직접 편집하지 않습니다. main에 반영되면 GitHub Pages에서 새 버전을 배포합니다.
