# Git 규칙

## pull · merge · push는 `main` 브랜치에서만 한다

- `git pull`, `git merge`, `git push`는 현재 브랜치가 `main`일 때만 실행한다.
- 실행 직전에 `git branch --show-current`로 현재 브랜치를 확인한다.
- 다른 브랜치에서는 커밋까지만 한다. 그 브랜치를 원격에 push하거나, 그 브랜치에서 pull·merge하지 않는다.
- `git push origin <다른 브랜치>`처럼 `main`에 있으면서 다른 브랜치를 push하는 것도 하지 않는다.

## 순서

사용자가 반영(merge/push)을 요청하면 다음 순서를 지킨다.

1. 작업 브랜치의 변경 사항을 모두 커밋한다.
2. `git switch main`
3. `git pull origin main`
4. `git merge <작업 브랜치>` (작업 브랜치가 있을 때만)
5. `git push origin main`

앞 단계가 실패하면 다음 단계로 넘어가지 않는다.

## 주의

- 충돌이 나면 push하지 말고, 충돌 파일과 해결 방안을 사용자에게 먼저 알린다.
- push가 거절되면 `main`에서 다시 pull한 뒤 push한다. `--force`는 쓰지 않는다.
- 사용자가 요청하지 않았으면 merge나 push를 하지 않는다.
