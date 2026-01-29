# Git Worktree: 하나의 저장소로 여러 작업 공간 관리하기

## 들어가며

오늘은 Git의 숨겨진 보석 같은 기능인 Git Worktree에 대해 이야기해보려고 합니다.   

아마 많은 분들이 이런 경험이 있으실 겁니다. 열심히 새로운 기능을 개발하고 있는데 갑자기 "프로덕션에 버그가 터졌어요, 지금 당장 고쳐주세요!"라는 상황 말이죠.   

그러면 우리는 하던 작업을 stash하고, 브랜치를 전환하고, 핫픽스를 만들고, 다시 원래 브랜치로 돌아와서 stash를 pop하고... 이 과정에서 IDE는 다시 인덱싱을 시작하고, bundle 캐시나 node_modules 캐시는 날아가고, 정신없이 컨텍스트 스위칭을 하다 보면 원래 뭘 하고 있었는지도 까먹게 됩니다.  

Git Worktree는 바로 이런 문제를 해결하기 위해 만들어졌습니다.

## Git Worktree가 뭔가요?

Git Worktree는 하나의 Git 저장소에서 여러 개의 작업 디렉토리를 동시에 사용할 수 있게 해주는 기능입니다.

## 왜 써야 할까요?

첫 번째 이유는 컨텍스트 스위칭 비용이 사라진다는 겁니다. 기존 방식을 생각해보세요. git stash로 현재 작업을 저장하고, git checkout으로 브랜치를 바꾸고, 작업이 끝나면 다시 checkout하고, stash pop으로 작업을 복원해야합니다.  
이 과정에서 파일 시스템 전체가 바뀌니까 IDE가 난리를 칩니다. 파일 인덱싱 다시 하고, bundle 및 node_modules 캐시도 날아가고 대환장 파티입니다.

두 번째 이유는 디스크 공간 효율성입니다.

## Worktree 아키텍처

![alt text](image.png)

Worktree는 전체 히스토리를 복제하지 않아요.  
대신, 원본 저장소의 .git 폴더에 다시 연결되는 새로운 폴더를 만들어 작업할 수 있는 깨끗한 공간만 새로 내어주는 것이 전부입니다.

같은 저장소를 여러 번 clone하면 .git 디렉토리가 각각 생기잖아요. 저장소가 크면 이것만 해도 꽤 됩니다.   
그런데 worktree는 .git을 공유하니까 추가 worktree마다 실제 소스 파일 용량만 더 들어갑니다.   
100MB짜리 저장소를 세 번 clone하면 300MB지만, worktree로 세 개 만들면 한 140MB 정도면 충분합니다.

## 실제로 어떻게 쓰나요?

먼저 `git worktree list` 명령어를 통해서 worktree 목록을 확인할 수 있습니다.

![alt text](<image copy.png>)
`git worktree`를 한 번도 사용하지 않았다면, main 브랜치를 "점유(lock)"하고 있음
이때 worktree가 주인 브랜치가 선택받는 입장이라는 것 인지!!

![alt text](<image copy 2.png>)
다른 브랜치에서 `git worktree list`를 수행하면 feature/ai-cg/DOS-607 브랜치를 점유하고 있는 모습

이제 워크트리를 추가하면 보이게 될 2번째, 3번째 줄부터는 우리가 추가로 만든 '연결된 워크트리'일 예정입니다.
각 줄은 폴더 경로, 최신 커밋 해시, 그리고 점유하고 있는 브랜치 이름

### git worktree add

```bash
git worktree add <경로> <브랜치|커밋|태그>
```

또는 (-b 옵션만 사용하는게 정신건강에 좋아요. worktree 어느 브랜치를 바라보고 있냐에 따라 영향이 갈 수 있거든요.)

```
git worktree add <경로> -b <새브랜치> <기준 ref>
사용 예) git worktree add ../repo-feature-auth -b feature/auth main
```

![alt text](<image copy 9.png>)


### worktree 안의 .git은 디렉토리가 아니다

![alt text](<image copy 7.png>)
생성한 워크트리 폴더 안에는 .git만 달랑 있는데
일반적으로 사용하던 .git 폴더가 아닌 파일이에요.
열어본다면 단 한줄만 존재합니다.

![alt text](<image copy 8.png>)

“이 worktree의 Git 정보는 /repo/.git/worktrees/repo-hotfix-xxx 여기에 있다
즉 링킹 개념이에요. 실제 Git 데이터는 기준 repo의 .git 아래에 있답니다. worktree는 그걸 참고만 하고 있죠.

### git worktree remove

```bash
git worktree remove <worktree 경로>
```

이 명령을 실행하면 Git은 다음을 함께 수행합니다.
	• 해당 worktree 디렉토리 삭제
	• .git/worktrees/ 아래에 등록된 메타데이터 정리
	• 브랜치 점유(lock) 해제 (뒤에 나올 lock하고는 다른 개념이에요.)

즉, Git이 알고 있는 상태까지 포함해서 깔끔하게 정리합니다.

### git worktree lock

“이 worktree는 사람이 실수로 지우지 말아라” -> 중요한 워크트리 삭제에 대한 보호 가능!
lock을 해제하려면 unlock으로 풀면 다시 삭제 가능합니다.

### git worktree repair

worktree 정보가 꼬이면
- worktree 디렉토리는 있는데
- git/worktrees/* 정보가 어긋남

이럴때 repair로 복구가 가능합니다.

## 실전 활용

![alt text](<image copy 4.png>)

이후 설명할 실전 활용 사례의 디렉토리 구조에 대해 기본 전제입니다.

```bash
repo/        ← feature/vsc-xxx 브랜치 체크아웃
 ├─ src/
 ├─ package.json
 ├─ ...
```

### 1. 긴급 핫픽스

feature/vsc-xxx에서 작업중인데 핫픽스가 필요한 상황!
stash 하지말고 바로 작업해보자
`git worktree add ../repo-hotfix-xxx -b hotfix/vsc-xxx main` 
여기서 -b 옵션은 hotfix/vsc-xxx 브랜치가 없으면 새로 만들고, main 브랜치를 기준으로 worktree를 만들어줘!

![alt text](<image copy 5.png>)

### 2. 여러 feature 동시 작업
보통 작업하다보면 한가지 feature만 잡고 있지 않는 경우가 많죠.
이 feature 하다가 저 feature 수정하고,,,
그때도 강점을 발휘합니다.

![alt text](<image copy 6.png>)

```bash
# feature A
git worktree add ../repo-feature-auth -b feature/auth main

# feature B
git worktree add ../repo-feature-payment -b feature/payment main
```

수행 한 후

```bash
repo/                     → (기존 작업 중인 브랜치)
repo-feature-auth/         → feature/auth
repo-feature-payment/      → feature/payment
```

여기서 중요한 포인트
	• 각 worktree는 완전히 독립된 작업 공간
	• 파일, index, stash 상태가 서로 섞이지 않음
	• 같은 파일을 동시에 수정해도 충돌 없음
	• IDE를 각각 열어두고 바로 작업 가능
즉 IDE 하나 = 브랜치 하나 = 작업 컨텍스트 하나

이제 작업은 `cd ../repo-feature-auth`를 통해 디렉토리로 이동하고나서
똑같이 코드수정, 테스트 실행, 커밋, push하면 됩니다. 간단하죠?

**추가로 이 부분도 엄청난 강점인데 병렬로 코딩 에이전트를 돌릴 수 있다는 거죠.**

### 3. PR 리뷰 전용 (detached HEAD)

이 부분도 큰 장점인데, 다른 분들이 리뷰 요청한 것을 확인하기 위해서 stash 넣고 switch 하실껀까요?
Nope! 바로 worktree 시전해버립니다.

```bash
git fetch origin
git worktree add ../repo-review origin/feature/refactor-api
```

이렇게 origin(원격)의 브랜치를 대상으로 worktree를 생성한다면
`git worktree list` 시
```bash
/path/repo         a1b2c3d [main]
/path/repo-review  d7e8f9a [(detached)]
```

그러고 그냥 `cd ../repo-review`만 입력하면 디렉토리 이동 및 컨텍스트가 변경됩니다.

## 주의할 점

worktree는 반드시 프로젝트 폴더 외부에 생성해야 합니다. 프로젝트 내부에 만들면 Git이 해당 폴더를 추적하려고 하면서 꼬이게 됩니다. 그래서 보통 ../my-project-feature처럼 상위 디렉토리에 만드는 거예요. 같은 레벨의 형제 폴더로 두는 게 가장 깔끔합니다.

그리고 같은 브랜치를 여러 worktree에서 동시에 체크아웃할 수 없습니다(lock 즉 점유한다는 개념이에요). main 브랜치가 이미 어딘가에 체크아웃되어 있으면 다른 worktree에서 main을 또 체크아웃하려고 하면 에러가 납니다. 이건 당연한 게, 같은 브랜치를 두 군데서 동시에 수정하면 어느 쪽이 진짜인지 알 수 없으니까요. 

그리고 worktree 폴더 이름을 일관성 있게 짓는 게 좋습니다. 저는 보통 "프로젝트명-용도" 형식으로 짓습니다. my-project-hotfix-xxx, my-project-feature-xxx, 이런 식으로요. 나중에 어떤 worktree가 뭐하는 건지 헷갈리지 않게요.

다 쓴 worktree는 git worktree remove로 삭제합니다. git worktree remove ../my-project-feature 하면 해당 디렉토리가 삭제되고 Git의 worktree 목록에서도 제거됩니다. 만약 수정사항이 남아있으면 경고가 뜨는데, 강제로 삭제하려면 --force 옵션을 붙이면 됩니다.
이때 절대로 `rm -rf`로 지우면 안됩니다!!! 꼬여요 꼬여. (`git worktree prune` 명령어로 유령 항목 제거 가능)

가끔 worktree 디렉토리를 직접 rm -rf로 지워버리는 경우가 있는데, 그러면 Git이 아직 해당 worktree가 있는 줄 알고 있어서 같은 브랜치로 새 worktree를 못 만듭니다. 이럴 때는 git worktree prune을 실행해서 더 이상 존재하지 않는 worktree 정보를 정리해주면 됩니다.

마지막으로, 쓰고 나서 정리하는 습관을 들여야합니다. worktree 만들어놓고 안 지우면 디스크 공간만 잡아먹고, 나중에 git worktree list 했을 때 뭐가 뭔지 모르게 됩니다. 작업 끝나면 바로바로 remove 해주는 게 좋습니다.

## 마치며

Git Worktree는 알고 나면 "이걸 왜 이제야 알았지?" 싶은 기능입니다. 특히 여러 작업을 동시에 진행해야 하거나, 긴급한 요청에 자주 대응해야 하는 환경에서 정말 유용합니다. stash 지옥에서 벗어나고 싶으시다면, 오늘부터 한번 써보시길 추천드립니다.

핵심만 기억하시면 됩니다. git worktree add로 만들고, git worktree list로 확인하고, git worktree remove로 삭제한다. 이 세 가지만 알면 기본적인 사용에는 문제가 없습니다.

## 다음 스텝

### Bare repository

![alt text](image-2.png)

원래의 전형적인 git 레포지토리 구조는 사진과 같아요.

근데 clone 시 bare 옵션을 추가하여 클론한다면
`git clone --bare git@github.com:org/awesome-api.git awesome-api.git`  
“이 레포를 작업용 말고, 보관용 Git 저장소로만 가져와줘”

![alt text](<스크린샷 2024-09-04 오후 7.43.32-1.png>)

bare 레포는 worktree를 더 나아가서 사용하는 방법이에요.
- git status        # ❌ fatal: this operation must be run in a work tree
- git checkout     # ❌
- git commit       # ❌
아무것도 안됩니다.

- git fetch
- git branch -a
- git tag
- git worktree list
이러한 명령어만 가능해요.

**사람은 일 안 하고, Git만 일하는 공간**이라고 생각하면 됩니다.

### 그럼 왜 쓰는데?

다양한 장점들이 있어요.  

bare 없이 worktree 쓰면 worktree가 꼬일 확률이 있어요.

![alt text](<image copy 3.png>)

```bash
repo/
├─ .git/      ← 여기에 Git 두뇌
├─ main/
├─ feature-a/
```

만약 누군가 main 브랜치를 기준으로 worktree를 생성해야하는데 실수로  
```bash
git switch develop
git worktree add ../feature-b feature/b
```

![alt text](image-3.png)
기존에 만들어둔 feature/b 브랜치가 없기 때문에 worktree는 현재 worktree의 HEAD 기준으로 브랜치 생성 합니다.  
develop HEAD를 따라가고 있는 것 보이죠?
이러면 의도치 않은 worktree 꼬임이 생기죠.  

항상 -b 옵션을 항상 쓰면 되는데, 불편하잖아요! 휴먼 실수도 방지할 수 없고요.
bare 구조로 애초에 사고가 발생할 가능성을 제거해버리는 겁니다.

bare repository를 사용하면 .git 디렉터리가 실제 작업 디렉터리와 분리됩니다.

즉, 사람이 들어가서 checkout이나 switch를 할 수 있는
“기준 worktree” 자체가 사라지게 됩니다.

Git은 항상 현재 worktree의 HEAD를 기준으로 동작하기 때문에,
bare 없이 사용하는 구조에서는 .git이 있는 루트 디렉터리가
의도치 않게 worktree 생성의 기준점이 될 수 있습니다.

bare 구조에서는 이러한 기준점이 아예 존재하지 않기 때문에,
휴먼 실수로 기준 브랜치가 바뀌는 상황 자체를 구조적으로 차단할 수 있습니다.

(깃 고수들은 다들 사용하고 있답니다.)

## 추가로 소개할 점

### 꿀팁
`git config --global alias.wt 'worktree'`로 alias 지정해놓는다면

worktree를 wt로 단축해서 쓸 수 있어요!
```bash
git wt list
git wt add ../hotfix hotfix/api`
```

### 1. Mirror
`git clone --mirror origin repo.git`  
	• 브랜치
    • 태그
	• remote branch
	• stash
	• notes
	• 삭제된 브랜치 이력까지

“원본을 1:1로 통째로 복제” 합니다.  

작업 후 push를 할 경우 `git push --mirror`를 사용해야하는데,  
로컬에 없는 브랜치는 원격에서도 삭제해버려요!!  
	• Git 서버 이전
	• 백업
	• GitHub → GitLab 마이그레이션
이러한 특수한 경우가 아니라면 절대 절대 사용하면 안돼요.  

### 2. reflog gc

히스토리를 과거로 돌리거나 미래로 돌릴 때 자주 사용하는 reflog.
reflog는 영구 백업이 아니에요.

```bash
gc.reflogExpire = 90 days
gc.reflogExpireUnreachable = 30 days
```

대부분 이것이 기본 설정인데, 가비지 컬렉팅 해야하는 기간이 지나면 복구할 수 없어요!