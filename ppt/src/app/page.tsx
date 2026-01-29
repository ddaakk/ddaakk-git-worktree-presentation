"use client";

import { useState, useEffect } from "react";
import { Presentation } from "@/components/Presentation";
import {
  Slide,
  SlideTitle,
  SlideSubtitle,
  BulletList,
  CodeBlock,
  ImageBox,
  TwoColumn,
  Highlight,
} from "@/components/Slide";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const [markdown, setMarkdown] = useState("");

  useEffect(() => {
    fetch("/markdown.md")
      .then((res) => res.text())
      .then(setMarkdown)
      .catch(() => setMarkdown("마크다운을 불러올 수 없습니다."));
  }, []);
  const slides = [
    // Slide 1: Title
    <Slide key="1" variant="title">
      <SlideTitle>Git Worktree</SlideTitle>
      <p className="text-3xl text-slate-600 mt-2">하나의 저장소로 여러 작업 공간 관리하기</p>
      <div className="mt-8 flex gap-3 justify-center">
        <Badge variant="secondary" className="text-lg px-4 py-2">Git</Badge>
        <Badge variant="secondary" className="text-lg px-4 py-2">생산성</Badge>
        <Badge variant="secondary" className="text-lg px-4 py-2">워크플로우</Badge>
      </div>
    </Slide>,

    // Slide 2: 들어가며
    <Slide key="2" title="들어가며">
      <div className="space-y-6">
        <p className="text-xl text-slate-700 leading-relaxed">
          오늘은 Git의 <Highlight>숨겨진 보석</Highlight> 같은 기능인 Git Worktree에 대해 이야기해보려고 합니다.
        </p>
        <p className="text-xl text-slate-700 leading-relaxed">
          아마 많은 분들이 이런 경험이 있으실 겁니다. 열심히 새로운 기능을 개발하고 있는데 갑자기...
        </p>
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
          <p className="text-xl text-red-800 font-medium">
            &quot;프로덕션에 버그가 터졌어요, 지금 당장 고쳐주세요!&quot;
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 3: 기존 방식의 문제
    <Slide key="3" title="기존 방식의 문제">
      <div className="space-y-6">
        <p className="text-xl text-slate-700 mb-6">그러면 우리는 이런 과정을 거치게 됩니다:</p>
        <div className="flex items-center gap-4 flex-wrap">
          {["git stash", "→", "git checkout", "→", "핫픽스 작업", "→", "git checkout", "→", "git stash pop"].map((item, i) => (
            <span key={i} className={item === "→" ? "text-2xl text-slate-400" : "bg-slate-800 text-white px-4 py-2 rounded-lg font-mono text-lg"}>
              {item}
            </span>
          ))}
        </div>
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <p className="text-lg text-amber-800">
            IDE는 다시 인덱싱을 시작하고, bundle 캐시나 node_modules 캐시는 날아가고,
            정신없이 컨텍스트 스위칭을 하다 보면 원래 뭘 하고 있었는지도 까먹게 됩니다.
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 4: Git Worktree란?
    <Slide key="4" title="Git Worktree란?">
      <div className="flex flex-col items-center justify-center h-full gap-8">
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-2xl p-8 max-w-3xl shadow-lg">
          <p className="text-2xl font-medium text-center leading-relaxed">
            Git Worktree는 <strong>하나의 Git 저장소</strong>에서<br />
            <strong>여러 개의 작업 디렉토리</strong>를 동시에 사용할 수 있게 해주는 기능입니다.
          </p>
        </div>
        <BulletList items={[
          "stash 없이 브랜치 간 즉시 전환",
          "IDE 캐시, node_modules 유지",
          "각 worktree는 완전히 독립된 작업 공간"
        ]} />
      </div>
    </Slide>,

    // Slide 5: 왜 써야 할까요? - 컨텍스트 스위칭
    <Slide key="5" title="왜 써야 할까요?">
      <TwoColumn
        left={
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-red-600 mb-4">❌ 기존 방식</h3>
            <div className="space-y-3">
              {["git stash로 현재 작업 저장", "git checkout으로 브랜치 전환", "작업 완료 후 다시 checkout", "git stash pop으로 복원"].map((item, i) => (
                <div key={i} className="bg-red-50 p-3 rounded-lg text-red-800">
                  {i + 1}. {item}
                </div>
              ))}
            </div>
            <p className="text-slate-600 mt-4 text-sm">파일 시스템 전체가 변경됨</p>
          </div>
        }
        right={
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-green-600 mb-4">✓ Worktree 방식</h3>
            <div className="space-y-3">
              {["git worktree add로 새 작업공간 생성", "cd로 디렉토리 이동", "작업 완료", "git worktree remove로 정리"].map((item, i) => (
                <div key={i} className="bg-green-50 p-3 rounded-lg text-green-800">
                  {i + 1}. {item}
                </div>
              ))}
            </div>
            <p className="text-slate-600 mt-4 text-sm">각 디렉토리가 독립적으로 유지</p>
          </div>
        }
      />
    </Slide>,

    // Slide 6: 디스크 공간 효율성
    <Slide key="6" title="디스크 공간 효율성">
      <div className="flex flex-col items-center gap-8">
        <div className="grid grid-cols-2 gap-12 w-full max-w-4xl">
          <div className="text-center">
            <div className="text-6xl font-bold text-red-500 mb-2">300MB</div>
            <p className="text-slate-600">100MB 저장소를 3번 clone</p>
            <p className="text-sm text-slate-500 mt-2">.git 디렉토리가 각각 생성</p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-bold text-green-500 mb-2">~140MB</div>
            <p className="text-slate-600">worktree로 3개 생성</p>
            <p className="text-sm text-slate-500 mt-2">.git을 공유, 소스파일만 추가</p>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl">
          <p className="text-blue-800 text-lg text-center">
            Worktree는 전체 히스토리를 복제하지 않고,<br />
            원본 저장소의 .git 폴더에 연결되는 새 폴더만 생성합니다.
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 7: Worktree 아키텍처
    <Slide key="7" title="Worktree 아키텍처">
      <div className="flex justify-center">
        <ImageBox
          src="/images/image.png"
          alt="Worktree 아키텍처 다이어그램"
          caption="Worktree는 .git 폴더를 공유하며 작업 디렉토리만 분리"
        />
      </div>
    </Slide>,

    // Slide 8: git worktree list
    <Slide key="8" title="git worktree list">
      <div className="space-y-6">
        <CodeBlock title="터미널">
          {`$ git worktree list`}
        </CodeBlock>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div>
            <p className="text-lg text-slate-700 mb-4">처음 사용시:</p>
            <ImageBox src="/images/image copy.png" alt="worktree list - main" />
            <p className="text-sm text-slate-600 mt-2">main 브랜치를 &quot;점유&quot;하고 있음</p>
          </div>
          <div>
            <p className="text-lg text-slate-700 mb-4">다른 브랜치에서:</p>
            <ImageBox src="/images/image copy 2.png" alt="worktree list - feature" />
            <p className="text-sm text-slate-600 mt-2">feature 브랜치를 점유하고 있는 모습</p>
          </div>
        </div>
      </div>
    </Slide>,

    // Slide 9: git worktree add
    <Slide key="9" title="git worktree add">
      <div className="space-y-6">
        <CodeBlock title="기본 문법">
          {`git worktree add <경로> <브랜치|커밋|태그>`}
        </CodeBlock>
        <CodeBlock title="새 브랜치 생성 (-b 옵션 권장)">
          {`git worktree add <경로> -b <새브랜치> <기준 ref>

# 예시
git worktree add ../repo-feature-auth -b feature/auth main`}
        </CodeBlock>
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-amber-800">
            <strong>Tip:</strong> -b 옵션을 사용하면 기준 브랜치를 명시적으로 지정할 수 있어 실수를 방지합니다.
          </p>
        </div>
        <ImageBox src="/images/image copy 9.png" alt="worktree add 결과" />
      </div>
    </Slide>,

    // Slide 10: worktree의 .git 파일
    <Slide key="10" title="Worktree 안의 .git은 디렉토리가 아니다">
      <TwoColumn
        left={
          <div className="space-y-4">
            <p className="text-lg text-slate-700">생성한 워크트리 폴더 안에는 .git 파일만 존재합니다.</p>
            <ImageBox src="/images/image copy 7.png" alt=".git 파일" />
          </div>
        }
        right={
          <div className="space-y-4">
            <p className="text-lg text-slate-700">열어보면 단 한 줄:</p>
            <ImageBox src="/images/image copy 8.png" alt=".git 파일 내용" />
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-blue-800 text-sm">
                &quot;이 worktree의 Git 정보는 /repo/.git/worktrees/... 여기에 있다&quot;<br />
                즉, <strong>링킹 개념</strong>입니다. 실제 Git 데이터는 기준 repo의 .git 아래에 있습니다.
              </p>
            </div>
          </div>
        }
      />
    </Slide>,

    // Slide 11: git worktree remove
    <Slide key="11" title="git worktree remove">
      <div className="space-y-6">
        <CodeBlock title="명령어">
          {`git worktree remove <worktree 경로>`}
        </CodeBlock>
        <p className="text-xl text-slate-700">이 명령을 실행하면 Git은 다음을 함께 수행합니다:</p>
        <BulletList items={[
          "해당 worktree 디렉토리 삭제",
          ".git/worktrees/ 아래에 등록된 메타데이터 정리",
          "브랜치 점유(lock) 해제"
        ]} />
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
          <p className="text-green-800">
            Git이 알고 있는 상태까지 포함해서 <strong>깔끔하게 정리</strong>합니다.
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 12: git worktree lock & repair
    <Slide key="12" title="git worktree lock & repair">
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-slate-50 p-6 rounded-lg">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">🔒 git worktree lock</h3>
          <p className="text-slate-700 mb-4">
            &quot;이 worktree는 사람이 실수로 지우지 말아라&quot;
          </p>
          <p className="text-slate-600 text-sm">
            중요한 워크트리 삭제에 대한 보호 가능!<br />
            해제하려면 <code className="bg-slate-200 px-2 py-1 rounded">unlock</code>
          </p>
        </div>
        <div className="bg-slate-50 p-6 rounded-lg">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">🔧 git worktree repair</h3>
          <p className="text-slate-700 mb-4">worktree 정보가 꼬였을 때:</p>
          <ul className="text-slate-600 space-y-2 text-sm">
            <li>• worktree 디렉토리는 있는데</li>
            <li>• .git/worktrees/* 정보가 어긋남</li>
          </ul>
          <p className="text-slate-700 mt-4">→ repair로 복구 가능!</p>
        </div>
      </div>
    </Slide>,

    // Slide 13: 실전 활용 - 디렉토리 구조
    <Slide key="13" title="실전 활용 - 기본 구조">
      <div className="flex items-center gap-8">
        <div className="flex-1">
          <p className="text-xl text-slate-700 mb-6">이후 설명할 실전 활용 사례의 기본 전제입니다:</p>
          <CodeBlock>
            {`repo/        ← feature/vsc-xxx 브랜치 체크아웃
 ├─ src/
 ├─ package.json
 ├─ ...`}
          </CodeBlock>
        </div>
        <div className="flex-1">
          <ImageBox src="/images/image copy 4.png" alt="디렉토리 구조" />
        </div>
      </div>
    </Slide>,

    // Slide 14: 실전 활용 - 긴급 핫픽스
    <Slide key="14" title="실전 활용 1: 긴급 핫픽스">
      <div className="space-y-6">
        <p className="text-xl text-slate-700">
          feature/vsc-xxx에서 작업중인데 핫픽스가 필요한 상황!<br />
          <Highlight color="green">stash 하지말고 바로 작업해보자</Highlight>
        </p>
        <CodeBlock title="명령어">
          {`git worktree add ../repo-hotfix-xxx -b hotfix/vsc-xxx main`}
        </CodeBlock>
        <p className="text-slate-600">
          -b 옵션: hotfix/vsc-xxx 브랜치가 없으면 새로 만들고, main 브랜치를 기준으로 worktree 생성
        </p>
        <ImageBox src="/images/image copy 5.png" alt="핫픽스 worktree 생성 결과" />
      </div>
    </Slide>,

    // Slide 15: 실전 활용 - 여러 feature 동시 작업
    <Slide key="15" title="실전 활용 2: 여러 feature 동시 작업">
      <div className="space-y-4">
        <ImageBox src="/images/image copy 6.png" alt="여러 feature worktree" />
        <CodeBlock>
          {`# feature A
git worktree add ../repo-feature-auth -b feature/auth main

# feature B
git worktree add ../repo-feature-payment -b feature/payment main`}
        </CodeBlock>
        <CodeBlock title="결과 구조">
          {`repo/                     → (기존 작업 중인 브랜치)
repo-feature-auth/         → feature/auth
repo-feature-payment/      → feature/payment`}
        </CodeBlock>
      </div>
    </Slide>,

    // Slide 16: 여러 feature - 핵심 포인트
    <Slide key="16" title="여러 feature 동시 작업 - 핵심 포인트">
      <div className="space-y-6">
        <BulletList items={[
          "각 worktree는 완전히 독립된 작업 공간",
          "파일, index, stash 상태가 서로 섞이지 않음",
          "같은 파일을 동시에 수정해도 충돌 없음",
          "IDE를 각각 열어두고 바로 작업 가능"
        ]} />
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-xl text-center">
          <p className="text-2xl font-bold">IDE 하나 = 브랜치 하나 = 작업 컨텍스트 하나</p>
        </div>
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
          <p className="text-amber-800 text-lg">
            <strong>보너스:</strong> 병렬로 코딩 에이전트를 돌릴 수 있다는 거죠!
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 17: PR 리뷰 전용
    <Slide key="17" title="실전 활용 3: PR 리뷰 전용 (detached HEAD)">
      <div className="space-y-6">
        <p className="text-xl text-slate-700">
          다른 분들이 리뷰 요청한 것을 확인하기 위해 stash 넣고 switch 하실 건가요?<br />
          <Highlight color="green">Nope! 바로 worktree 시전!</Highlight>
        </p>
        <CodeBlock>
          {`git fetch origin
git worktree add ../repo-review origin/feature/refactor-api`}
        </CodeBlock>
        <CodeBlock title="git worktree list 결과">
          {`/path/repo         a1b2c3d [main]
/path/repo-review  d7e8f9a [(detached)]`}
        </CodeBlock>
        <p className="text-slate-600">
          그 후 <code className="bg-slate-200 px-2 py-1 rounded">cd ../repo-review</code>만 입력하면 바로 리뷰 시작!
        </p>
      </div>
    </Slide>,

    // Slide 18: 주의할 점 1
    <Slide key="18" title="주의할 점">
      <div className="space-y-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
          <h3 className="text-xl font-bold text-red-800 mb-2">1. 프로젝트 외부에 생성</h3>
          <p className="text-red-700">
            worktree는 반드시 프로젝트 폴더 <strong>외부</strong>에 생성해야 합니다.<br />
            내부에 만들면 Git이 해당 폴더를 추적하려고 하면서 꼬입니다.
          </p>
          <CodeBlock>{`../my-project-feature  # ✓ 좋음 (형제 폴더)
./worktrees/feature    # ✗ 나쁨 (프로젝트 내부)`}</CodeBlock>
        </div>
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
          <h3 className="text-xl font-bold text-red-800 mb-2">2. 같은 브랜치 동시 체크아웃 불가</h3>
          <p className="text-red-700">
            main 브랜치가 이미 체크아웃되어 있으면 다른 worktree에서 main을 또 체크아웃하면 에러!<br />
            같은 브랜치를 두 군데서 동시 수정 = 어느 쪽이 진짜인지 알 수 없음
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 19: 주의할 점 2
    <Slide key="19" title="주의할 점 (계속)">
      <div className="space-y-6">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
          <h3 className="text-xl font-bold text-amber-800 mb-2">3. 일관된 이름 규칙</h3>
          <p className="text-amber-700">
            worktree 폴더 이름을 일관성 있게 짓는 게 좋습니다.<br />
            예: <code>my-project-hotfix-xxx</code>, <code>my-project-feature-xxx</code>
          </p>
        </div>
        <div className="bg-red-100 border-2 border-red-500 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-red-800 mb-2">⚠️ 절대 rm -rf로 지우지 마세요!</h3>
          <p className="text-red-700 mb-4">
            <code className="bg-red-200 px-2 py-1 rounded">rm -rf</code>로 지우면 Git이 아직 해당 worktree가 있는 줄 알아서 꼬입니다!
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-100 p-3 rounded">
              <span className="text-green-800 font-mono">git worktree remove ../path</span>
              <span className="text-green-600 ml-2">✓</span>
            </div>
            <div className="bg-red-200 p-3 rounded">
              <span className="text-red-800 font-mono">rm -rf ../path</span>
              <span className="text-red-600 ml-2">✗</span>
            </div>
          </div>
          <p className="text-red-600 text-sm mt-4">
            만약 실수로 rm -rf 했다면: <code className="bg-red-200 px-2 py-1 rounded">git worktree prune</code>으로 정리
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 20: 마치며
    <Slide key="20" title="마치며">
      <div className="space-y-8">
        <p className="text-xl text-slate-700">
          Git Worktree는 알고 나면 <Highlight>&quot;이걸 왜 이제야 알았지?&quot;</Highlight> 싶은 기능입니다.
        </p>
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-8 rounded-xl">
          <h3 className="text-2xl font-bold mb-6 text-center">핵심 명령어 3가지</h3>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="font-mono text-lg mb-2">git worktree add</div>
              <p className="text-slate-300 text-sm">만들기</p>
            </div>
            <div>
              <div className="font-mono text-lg mb-2">git worktree list</div>
              <p className="text-slate-300 text-sm">확인하기</p>
            </div>
            <div>
              <div className="font-mono text-lg mb-2">git worktree remove</div>
              <p className="text-slate-300 text-sm">삭제하기</p>
            </div>
          </div>
        </div>
        <p className="text-center text-xl text-slate-600">
          stash 지옥에서 벗어나고 싶으시다면, 오늘부터 한번 써보시길 추천드립니다!
        </p>
      </div>
    </Slide>,

    // Slide 21: 다음 스텝 - Bare Repository
    <Slide key="21" title="다음 스텝: Bare Repository">
      <TwoColumn
        left={
          <div className="space-y-4">
            <p className="text-lg text-slate-700">일반적인 git 레포지토리 구조:</p>
            <ImageBox src="/images/image-2.png" alt="일반 repo 구조" />
          </div>
        }
        right={
          <div className="space-y-4">
            <CodeBlock title="bare 옵션으로 clone">
              {`git clone --bare git@github.com:org/repo.git repo.git`}
            </CodeBlock>
            <p className="text-slate-700">
              &quot;이 레포를 작업용 말고, <Highlight>보관용 Git 저장소</Highlight>로만 가져와줘&quot;
            </p>
            <ImageBox src="/images/image-1.png" alt="bare repo 구조" />
            <div className="bg-slate-100 p-4 rounded-lg">
              <p className="text-slate-600 text-sm">
                <strong>사람은 일 안 하고, Git만 일하는 공간</strong>이라고 생각하면 됩니다.
              </p>
            </div>
          </div>
        }
      />
    </Slide>,

    // Slide 22: Bare Repository - 명령어
    <Slide key="22" title="Bare Repository - 가능한 명령어">
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-red-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-red-600 mb-4">❌ 불가능</h3>
          <div className="space-y-3 font-mono text-red-700">
            <p>git status</p>
            <p>git checkout</p>
            <p>git commit</p>
          </div>
          <p className="text-red-500 text-sm mt-4">
            fatal: this operation must be run in a work tree
          </p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-green-600 mb-4">✓ 가능</h3>
          <div className="space-y-3 font-mono text-green-700">
            <p>git fetch</p>
            <p>git branch -a</p>
            <p>git tag</p>
            <p>git worktree list</p>
          </div>
        </div>
      </div>
    </Slide>,

    // Slide 23: 왜 Bare를 쓰는가?
    <Slide key="23" title="왜 Bare Repository를 쓰는가?">
      <div className="space-y-6">
        <p className="text-xl text-slate-700">
          bare 없이 worktree 쓰면 worktree가 <Highlight color="red">꼬일 확률</Highlight>이 있어요.
        </p>
        <ImageBox src="/images/image copy 3.png" alt="bare 없는 구조 문제" />
        <CodeBlock title="문제 상황">
          {`# 누군가 main 기준으로 worktree를 만들어야 하는데 실수로...
git switch develop
git worktree add ../feature-b feature/b  # -b 없이!

# 결과: feature/b가 develop HEAD를 따라감!`}
        </CodeBlock>
      </div>
    </Slide>,

    // Slide 24: Bare Repository의 장점
    <Slide key="24" title="Bare Repository의 장점">
      <div className="space-y-6">
        <ImageBox src="/images/image-3.png" alt="bare 구조 장점" />
        <div className="bg-blue-50 p-6 rounded-lg">
          <p className="text-blue-800 text-lg">
            bare repository를 사용하면 .git 디렉터리가 실제 작업 디렉터리와 분리됩니다.
          </p>
          <p className="text-blue-700 mt-4">
            사람이 들어가서 checkout이나 switch를 할 수 있는<br />
            <strong>&quot;기준 worktree&quot; 자체가 사라지게 됩니다.</strong>
          </p>
        </div>
        <p className="text-xl text-center text-slate-700">
          휴먼 실수로 기준 브랜치가 바뀌는 상황 자체를 <Highlight color="green">구조적으로 차단</Highlight>
        </p>
        <p className="text-center text-slate-500 italic">(깃 고수들은 다들 사용하고 있답니다.)</p>
      </div>
    </Slide>,

    // Slide 25: 꿀팁
    <Slide key="25" title="꿀팁: Alias 설정">
      <div className="space-y-8">
        <CodeBlock title="worktree → wt 단축">
          {`git config --global alias.wt 'worktree'`}
        </CodeBlock>
        <p className="text-xl text-slate-700 text-center">이제 이렇게 쓸 수 있어요!</p>
        <CodeBlock>
          {`git wt list
git wt add ../hotfix hotfix/api
git wt remove ../hotfix`}
        </CodeBlock>
        <div className="bg-green-50 border border-green-200 p-6 rounded-lg text-center">
          <p className="text-green-800 text-xl">
            타이핑 시간 절약 + 실수 방지!
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 26: Mirror
    <Slide key="26" title="추가 지식: Mirror">
      <div className="space-y-6">
        <CodeBlock>
          {`git clone --mirror origin repo.git`}
        </CodeBlock>
        <p className="text-xl text-slate-700">&quot;원본을 1:1로 통째로 복제&quot;</p>
        <BulletList items={[
          "브랜치, 태그, remote branch",
          "stash, notes",
          "삭제된 브랜치 이력까지"
        ]} />
        <div className="bg-red-100 border-2 border-red-500 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-red-800 mb-2">⚠️ 주의!</h3>
          <p className="text-red-700">
            <code>git push --mirror</code>는 로컬에 없는 브랜치를 원격에서도 삭제해버립니다!
          </p>
          <p className="text-red-600 mt-4">
            용도: Git 서버 이전, 백업, GitHub → GitLab 마이그레이션<br />
            <strong>이외에는 절대 사용 금지!</strong>
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 27: Reflog GC
    <Slide key="27" title="추가 지식: Reflog GC">
      <div className="space-y-6">
        <p className="text-xl text-slate-700">
          히스토리를 과거로 돌리거나 미래로 돌릴 때 자주 사용하는 reflog.<br />
          <Highlight color="red">reflog는 영구 백업이 아니에요!</Highlight>
        </p>
        <CodeBlock title="기본 설정">
          {`gc.reflogExpire = 90 days
gc.reflogExpireUnreachable = 30 days`}
        </CodeBlock>
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
          <p className="text-amber-800 text-lg">
            대부분 이것이 기본 설정인데,<br />
            가비지 컬렉팅 해야하는 기간이 지나면 <strong>복구할 수 없어요!</strong>
          </p>
        </div>
      </div>
    </Slide>,

    // Slide 28: Q&A
    <Slide key="28" variant="title">
      <SlideTitle>Q&A</SlideTitle>
      <SlideSubtitle>질문 있으신가요?</SlideSubtitle>
      <div className="mt-12 flex gap-4 justify-center">
        <Badge className="text-lg px-4 py-2 bg-orange-500">git worktree add</Badge>
        <Badge className="text-lg px-4 py-2 bg-orange-500">git worktree list</Badge>
        <Badge className="text-lg px-4 py-2 bg-orange-500">git worktree remove</Badge>
      </div>
    </Slide>,
  ];

  return <Presentation slides={slides} markdown={markdown} />;
}
