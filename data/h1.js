/* h1 학년 데이터 */
/* 고1 수학 (공통수학1 · 공통수학2) 콘텐츠 - 단원별 파일(content/*.js)을 모읍니다 */
window.__UNITS = window.__UNITS || [];

  

/* 고1 수학 · 1. 다항식 (공통수학1) — 교과서·개념서 수준으로 확장한 개념 설명 */
(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'polynomial', no: 1, part: '공통수학1', title: '다항식',
    summary: '곱셈공식, 나머지정리, 인수분해, 다항식의 나눗셈, 항등식',
    sections: [
      /* ───────────── 0. 곱셈공식과 그 변형 ───────────── */
      {
        title: '곱셈공식과 그 변형',
        body: r`
<p class="lead-line">곱셈공식은 "전개 결과를 미리 외워 둔 지름길"입니다. 공식을 정확히 알고, 거꾸로·변형해서 쓸 수 있으면 이 단원의 절반이 끝나요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>전개</strong>란 $(a+b)(c+d)$ 처럼 괄호로 묶인 곱을 괄호 없이 항들의 합으로 풀어 쓰는 것입니다. 분배법칙 $(a+b)(c+d)=ac+ad+bc+bd$ 를 그대로 쓰면 되지만, 자주 나오는 꼴은 <strong>곱셈공식</strong>으로 외워 두면 훨씬 빠릅니다.</p>
<ul>
<li><strong>항</strong>: 덧셈(뺄셈)으로 이어진 각각의 덩어리 ($3x^2$, $-5x$, $7$ 등)</li>
<li><strong>동류항</strong>: 문자와 차수가 같은 항 ($3x^2$ 과 $-x^2$ 은 동류항, 합쳐서 $2x^2$)</li>
<li><strong>차수</strong>: 문자가 곱해진 개수 ($x^3$ 은 3차, $x^2y$ 는 3차)</li>
</ul></div>

<p><strong>① 기본 곱셈공식</strong> (이차식)</p>
<div class="formula">
$$(a+b)^2=a^2+2ab+b^2,\qquad (a-b)^2=a^2-2ab+b^2$$
$$(a+b)(a-b)=a^2-b^2$$
$$(x+a)(x+b)=x^2+(a+b)x+ab$$
$$(ax+b)(cx+d)=acx^2+(ad+bc)x+bd$$
</div>
<ul>
<li>완전제곱식 $(a\pm b)^2$ : 가운데 항 $\pm2ab$ 의 부호에 주의해요. 맨 앞·맨 뒤 항은 항상 $+$ 입니다.</li>
<li>합차공식 $(a+b)(a-b)$ : 가운데 항이 서로 없어져서 $a^2-b^2$ 만 남습니다.</li>
<li>$(x+a)(x+b)$ : $x$ 의 계수는 두 수의 <strong>합</strong>, 상수항은 두 수의 <strong>곱</strong>입니다.</li>
</ul>

<p><strong>② 삼차식 곱셈공식</strong></p>
<div class="formula">
$$(a+b)^3 = a^3+3a^2b+3ab^2+b^3,\qquad (a-b)^3=a^3-3a^2b+3ab^2-b^3$$
$$(a+b)(a^2-ab+b^2)=a^3+b^3,\qquad (a-b)(a^2+ab+b^2)=a^3-b^3$$
$$(x+a)(x+b)(x+c)=x^3+(a+b+c)x^2+(ab+bc+ca)x+abc$$
$$(a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca$$
$$(a^2+ab+b^2)(a^2-ab+b^2)=a^4+a^2b^2+b^4$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>$(a+b)^2$ 의 모양</strong> : 한 변이 $a+b$ 인 정사각형의 넓이를 생각해 보세요. 큰 정사각형은 한 변 $a$ 인 정사각형($a^2$), 한 변 $b$ 인 정사각형($b^2$), 그리고 $a\times b$ 직사각형 2개($2ab$)로 나뉩니다. 그래서 $a^2+2ab+b^2$ 이에요.</p>
<p><strong>$(a+b)^3$ 은 $(a+b)^2(a+b)$</strong> : $(a^2+2ab+b^2)(a+b)=a^3+a^2b+2a^2b+2ab^2+ab^2+b^3=a^3+3a^2b+3ab^2+b^3$.</p>
<p><strong>$a^3+b^3$ 공식 확인</strong> : $(a+b)(a^2-ab+b^2)=a^3-a^2b+ab^2+a^2b-ab^2+b^3=a^3+b^3$. 가운데 항들이 모두 지워집니다.</p>
</div>

<p><strong>③ 곱셈공식의 변형</strong> — 시험에는 이쪽이 훨씬 자주 나옵니다. "합과 곱"만 알 때 다른 식의 값을 구해요.</p>
<div class="formula">
$$a^2+b^2=(a+b)^2-2ab=(a-b)^2+2ab$$
$$(a+b)^2=(a-b)^2+4ab,\qquad (a-b)^2=(a+b)^2-4ab$$
$$a^3+b^3=(a+b)^3-3ab(a+b)$$
$$a^3-b^3=(a-b)^3+3ab(a-b)$$
$$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)$$
$$x^2+\frac1{x^2}=\left(x+\frac1x\right)^2-2,\qquad x^3+\frac1{x^3}=\left(x+\frac1x\right)^3-3\left(x+\frac1x\right)$$
</div>
<p>이 변형들은 전부 "완전제곱식·세제곱식을 전개한 뒤 필요한 항만 남기고 이항한 것"입니다. 예를 들어 $(a+b)^2=a^2+2ab+b^2$ 에서 $2ab$ 를 넘기면 $a^2+b^2=(a+b)^2-2ab$ 가 되지요.</p>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$(3x-2)^2$ 을 전개하시오.</p>
<div class="exa">
<p>$(a-b)^2=a^2-2ab+b^2$ 에 $a=3x,\ b=2$ 를 대입합니다.</p>
<p>$a^2=9x^2,\quad 2ab=2\cdot3x\cdot2=12x,\quad b^2=4$</p>
<p><strong>답: $9x^2-12x+4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$(2x+1)(3x-4)$ 를 전개하시오.</p>
<div class="exa">
<p>$(ax+b)(cx+d)=acx^2+(ad+bc)x+bd$ 에서 $a=2,\ b=1,\ c=3,\ d=-4$ 입니다.</p>
<p>$ac=6,\quad ad+bc=2\cdot(-4)+1\cdot3=-5,\quad bd=-4$</p>
<p><strong>답: $6x^2-5x-4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$(x+2)^3$ 과 $(2x-1)(4x^2+2x+1)$ 을 각각 전개하시오.</p>
<div class="exa">
<p>(1) $(a+b)^3$ 에 $a=x,\ b=2$ : $x^3+3\cdot x^2\cdot2+3\cdot x\cdot2^2+2^3=x^3+6x^2+12x+8$</p>
<p>(2) $4x^2+2x+1=(2x)^2+(2x)\cdot1+1^2$ 이므로 $(a-b)(a^2+ab+b^2)=a^3-b^3$ 에서 $a=2x,\ b=1$ 입니다. 결과는 $(2x)^3-1^3$.</p>
<p><strong>답: (1) $x^3+6x^2+12x+8$,　(2) $8x^3-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$(x+1)(x+2)(x+3)$ 을 전개하시오.</p>
<div class="exa">
<p>$(x+a)(x+b)(x+c)$ 공식에서 $a=1,\ b=2,\ c=3$ 입니다.</p>
<p>$a+b+c=6,\quad ab+bc+ca=2+6+3=11,\quad abc=6$</p>
<p><strong>답: $x^3+6x^2+11x+6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$a+b=5,\ ab=3$ 일 때 $a^2+b^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a^2+b^2=(a+b)^2-2ab$ 로 바꿉니다. 합과 곱이 주어졌으므로 바로 대입할 수 있어요.</p>
<p>$=5^2-2\cdot3=25-6=19$</p>
<p><strong>답: 19</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$a-b=2,\ ab=4$ 일 때 $a^2+b^2$ 과 $a^3-b^3$ 의 값을 구하시오.</p>
<div class="exa">
<p>차가 주어졌을 때는 $a^2+b^2=(a-b)^2+2ab$ 를 씁니다. 부호가 $+2ab$ 로 바뀌는 것에 주의!</p>
<p>$a^2+b^2=2^2+2\cdot4=4+8=12$</p>
<p>$a^3-b^3=(a-b)^3+3ab(a-b)=2^3+3\cdot4\cdot2=8+24=32$</p>
<p><strong>답: $a^2+b^2=12,\ a^3-b^3=32$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7</strong>
<p class="exq">$x+\dfrac1x=3$ 일 때 $x^2+\dfrac1{x^2}$ 과 $x^3+\dfrac1{x^3}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x$ 와 $\dfrac1x$ 의 곱은 $x\cdot\dfrac1x=1$ 이므로, $a=x,\ b=\dfrac1x$ 로 보면 $a+b=3,\ ab=1$ 인 상황입니다.</p>
<p>$x^2+\dfrac1{x^2}=\left(x+\dfrac1x\right)^2-2=9-2=7$</p>
<p>$x^3+\dfrac1{x^3}=\left(x+\dfrac1x\right)^3-3\left(x+\dfrac1x\right)=27-9=18$</p>
<p><strong>답: 7, 18</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8</strong>
<p class="exq">$a+b+c=4,\ ab+bc+ca=-3$ 일 때 $a^2+b^2+c^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$ 이므로 $a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)$.</p>
<p>$=16-2\cdot(-3)=16+6=22$</p>
<p><strong>답: 22</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(a+b)^2=a^2+b^2$ ✗ — 가운데 항 $2ab$ 를 빠뜨리면 안 됩니다. 반드시 $a^2+2ab+b^2$.</li>
<li>$(2x-3)^2=2x^2-12x+9$ ✗ — $a$ 가 $2x$ 이므로 제곱하면 $4x^2$. 문자뿐 아니라 <strong>계수도 같이 제곱</strong>해야 해요. 정답은 $4x^2-12x+9$.</li>
<li>$(a-b)^3=a^3-b^3$ ✗ — 정답은 $a^3-3a^2b+3ab^2-b^3$. 부호는 $+,-,+,-$ 로 번갈아요.</li>
<li>$a^3+b^3=(a+b)(a^2+ab+b^2)$ ✗ — $a^3+b^3$ 의 두 번째 괄호에는 $-ab$ 가 들어갑니다. 첫 괄호와 가운데 부호가 <strong>반대</strong>!</li>
<li>차가 주어졌는데 $a^2+b^2=(a-b)^2-2ab$ 로 쓰는 실수 — 정답은 $(a-b)^2+2ab$.</li>
</ul></div>`,
        tip: r`
<p><strong>큰 수 계산</strong>은 곱셈공식으로 바꾸면 암산이 됩니다.</p>
<ul>
<li>$101^2=(100+1)^2=10000+200+1=10201$</li>
<li>$99\times101=(100-1)(100+1)=100^2-1=9999$</li>
<li>$998^2=(1000-2)^2=1000000-4000+4=996004$</li>
<li>$51^2=(50+1)^2=2500+100+1=2601$</li>
<li>$48\times52=(50-2)(50+2)=2500-4=2496$</li>
<li>$997\times1003=(1000-3)(1000+3)=1000000-9=999991$</li>
</ul>
<p>"기준이 되는 쉬운 수(10, 50, 100, 1000)"를 찾아서 $\pm$로 쪼개는 것이 비결입니다.</p>
<p><strong>합차세제곱의 부호 외우기</strong> : $a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$ — 첫 괄호는 문제와 같은 부호, 두 번째 괄호의 가운데는 반대 부호, 마지막 $b^2$ 는 항상 $+$. ("같다 · 반대 · 항상 플러스")</p>
<p><strong>$x+\frac1x$ 꼴</strong>은 $x\cdot\frac1x=1$ 이라는 사실이 곧 "곱 $ab=1$" 이라는 뜻입니다. 합 $m$ 만 있으면 $x^2+\frac1{x^2}=m^2-2$, $x^3+\frac1{x^3}=m^3-3m$ 으로 바로 나옵니다.</p>
<p><strong>합·곱 → 거듭제곱 합</strong>은 늘 같은 순서로 풉니다: (1) 구해야 하는 식을 합과 곱으로 바꾼다 → (2) 숫자를 대입한다. 괄호 안 음수는 반드시 괄호를 씌워 계산하세요.</p>`
      },

      /* ───────────── 1. 나머지정리와 인수정리 ───────────── */
      {
        title: '나머지정리와 인수정리',
        body: r`
<p class="lead-line">다항식 $f(x)$ 를 $x-a$ 로 나눈 <strong>나머지는 $f(a)$</strong> 입니다. 긴 나눗셈 없이 "대입" 한 번이면 끝나요.</p>

<div class="def"><strong class="label">개념</strong>
<p>다항식 $f(x)$ 를 다항식 $g(x)$ 로 나누었을 때의 <strong>몫</strong>을 $Q(x)$, <strong>나머지</strong>를 $R$ 이라 하면 다음 항등식이 성립합니다.</p>
$$f(x)=g(x)\,Q(x)+R\qquad(\text{나머지의 차수}\lt g(x)\text{의 차수})$$
<ul>
<li>나누는 식이 일차식이면 나머지는 <strong>상수</strong>입니다 (차수가 0).</li>
<li>나누는 식이 이차식이면 나머지는 <strong>일차 이하</strong>, 즉 $ax+b$ 꼴입니다.</li>
<li><strong>나누어떨어진다</strong> : 나머지가 0 인 경우. 이때 $g(x)$ 는 $f(x)$ 의 <strong>인수</strong>입니다.</li>
</ul></div>

<div class="formula">
$$\text{(나머지정리)}\quad f(x)\text{ 를 }x-a\text{ 로 나눈 나머지}=f(a)$$
$$f(x)\text{ 를 }ax+b\text{ 로 나눈 나머지}=f\!\left(-\tfrac{b}{a}\right)$$
$$\text{(인수정리)}\quad f(a)=0\iff f(x)\text{ 는 }x-a\text{ 로 나누어떨어진다 (즉 }x-a\text{ 는 인수)}$$
$$f(x)\text{ 를 }(x-a)(x-b)\text{ 로 나눈 나머지 }px+q:\ \ pa+q=f(a),\ \ pb+q=f(b)$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$f(x)$ 를 $x-a$ 로 나눈 몫을 $Q(x)$, 나머지를 $R$ 이라 하면</p>
$$f(x)=(x-a)Q(x)+R$$
<p>이 식은 <strong>모든 $x$ 에 대해</strong> 성립하는 항등식이라서 $x=a$ 를 넣어도 됩니다. 그러면 $(x-a)$ 가 $0$ 이 되어 몫 부분이 통째로 사라집니다.</p>
$$f(a)=0\cdot Q(a)+R=R$$
<p>그래서 나머지 $R=f(a)$ 입니다. $ax+b$ 로 나눌 때도 같은 원리로 "나눈 식을 $0$ 으로 만드는 $x$", 즉 $x=-\tfrac ba$ 를 넣으면 됩니다.</p>
<p><strong>이차식으로 나눌 때</strong>는 나머지를 $px+q$ 로 놓고 $f(x)=(x-a)(x-b)Q(x)+px+q$ 에 $x=a$, $x=b$ 를 각각 넣습니다. $(x-a)(x-b)$ 가 $0$ 이 되므로 $f(a)=pa+q,\ f(b)=pb+q$ 라는 연립방정식이 만들어져요.</p>
</div>

<p><strong>조립제법</strong> : 일차식 $x-k$ 로 나눈 몫과 나머지를 계수만으로 구하는 방법입니다. 순서는 이렇습니다.</p>
<ol>
<li>$f(x)$ 의 계수를 내림차순으로 쭉 씁니다 (빠진 차수는 <strong>0</strong> 으로 채움).</li>
<li>맨 앞 계수는 그대로 내려씁니다.</li>
<li>내려쓴 수에 $k$ 를 곱해 다음 계수 아래에 쓰고 위아래를 더합니다. 이것을 끝까지 반복합니다.</li>
<li>마지막 수가 <strong>나머지</strong>, 그 앞의 수들이 <strong>몫의 계수</strong>입니다 (몫은 $f$ 보다 1차 낮아요).</li>
</ol>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$f(x)=2x^3-3x^2+x-5$ 를 $x-2$ 로 나눈 나머지를 구하시오.</p>
<div class="exa">
<p>$x-2=0$ 에서 $x=2$ 입니다. 나머지정리에 의해 나머지는 $f(2)$.</p>
<p>$f(2)=2\cdot8-3\cdot4+2-5=16-12+2-5=1$</p>
<p><strong>답: 1</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$f(x)=x^2+3x-1$ 을 $2x-1$ 로 나눈 나머지를 구하시오.</p>
<div class="exa">
<p>$2x-1=0$ 에서 $x=\dfrac12$ 입니다. 나머지는 $f\!\left(\dfrac12\right)$.</p>
<p>$f\!\left(\dfrac12\right)=\dfrac14+\dfrac32-1=\dfrac14+\dfrac64-\dfrac44=\dfrac34$</p>
<p><strong>답: $\dfrac34$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$f(x)=x^3+kx^2+x-6$ 이 $x-2$ 로 나누어떨어질 때, 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>나누어떨어지므로 인수정리에 의해 $f(2)=0$ 입니다.</p>
<p>$f(2)=8+4k+2-6=4k+4=0$</p>
<p>$4k=-4$ 이므로 $k=-1$.</p>
<p><strong>답: $k=-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">조립제법을 이용하여 $2x^3+x^2-5x+3$ 을 $x-1$ 로 나눈 몫과 나머지를 구하시오.</p>
<div class="exa">
<p>$k=1$ 이고 계수는 $2,\ 1,\ -5,\ 3$ 입니다.</p>
<p>① 맨 앞 $2$ 를 내립니다.</p>
<p>② $2\times1=2$ 를 $1$ 아래에 써서 더하면 $1+2=3$.</p>
<p>③ $3\times1=3$ 을 $-5$ 아래에 써서 더하면 $-5+3=-2$.</p>
<p>④ $-2\times1=-2$ 를 $3$ 아래에 써서 더하면 $3+(-2)=1$.</p>
<p>아래 줄이 $2,\ 3,\ -2,\ 1$ 이므로 몫의 계수는 $2,\ 3,\ -2$, 나머지는 $1$ 입니다.</p>
<p>(검산) $(x-1)(2x^2+3x-2)+1=2x^3+x^2-5x+2+1=2x^3+x^2-5x+3$ ✓</p>
<p><strong>답: 몫 $2x^2+3x-2$, 나머지 $1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$4x^3-2x^2+3x+1$ 을 $2x-1$ 로 나눈 몫과 나머지를 구하시오.</p>
<div class="exa">
<p>$2x-1=0$ 에서 $x=\dfrac12$ 이므로 $k=\dfrac12$ 로 조립제법을 합니다. 계수: $4,\ -2,\ 3,\ 1$.</p>
<p>$4$ → $4\cdot\dfrac12-2=0$ → $0\cdot\dfrac12+3=3$ → $3\cdot\dfrac12+1=\dfrac52$</p>
<p>아래 줄이 $4,\ 0,\ 3,\ \dfrac52$ : $x-\dfrac12$ 로 나눈 몫은 $4x^2+3$, 나머지는 $\dfrac52$.</p>
<p>그런데 우리가 나눈 것은 $2x-1=2\left(x-\dfrac12\right)$ 입니다. $f=\left(x-\tfrac12\right)(4x^2+3)+\tfrac52=(2x-1)\cdot\dfrac{4x^2+3}{2}+\tfrac52$ 이므로 <strong>몫은 $2$ 로 나누고 나머지는 그대로</strong>입니다.</p>
<p>(검산) $(2x-1)\left(2x^2+\dfrac32\right)+\dfrac52=4x^3+3x-2x^2-\dfrac32+\dfrac52=4x^3-2x^2+3x+1$ ✓</p>
<p><strong>답: 몫 $2x^2+\dfrac32$, 나머지 $\dfrac52$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">다항식 $f(x)$ 를 $x-1$ 로 나눈 나머지가 $3$, $x+2$ 로 나눈 나머지가 $-3$ 일 때, $f(x)$ 를 $(x-1)(x+2)$ 로 나눈 나머지를 구하시오.</p>
<div class="exa">
<p>이차식으로 나눈 나머지는 일차 이하이므로 $R(x)=ax+b$ 로 놓고 $f(x)=(x-1)(x+2)Q(x)+ax+b$ 라 합니다.</p>
<p>나머지정리에서 $f(1)=3,\ f(-2)=-3$ 입니다.</p>
<p>$x=1$ 대입 : $a+b=3$ …①</p>
<p>$x=-2$ 대입 : $-2a+b=-3$ …②</p>
<p>① − ② : $3a=6$ 이므로 $a=2$, ①에서 $b=1$.</p>
<p><strong>답: $2x+1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7</strong>
<p class="exq">$x^7$ 을 $x^2-1$ 로 나눈 나머지와 $x^6$ 을 $x^2-4$ 로 나눈 나머지를 구하시오.</p>
<div class="exa">
<p>(1) $x^7=(x^2-1)Q(x)+ax+b$ 로 놓습니다. $x^2-1=(x-1)(x+1)$ 이므로 $x=1,\ -1$ 을 넣습니다.</p>
<p>$x=1$ : $a+b=1$,　$x=-1$ : $-a+b=-1$ (홀수 제곱이라 $(-1)^7=-1$)</p>
<p>두 식을 더하면 $2b=0$, $b=0$ 이고 $a=1$. 나머지는 $x$.</p>
<p>(2) $x^6=(x^2-4)Q(x)+ax+b$ 에 $x=2,\ -2$ 를 넣습니다.</p>
<p>$2a+b=64$,　$-2a+b=64$ (짝수 제곱이라 $(-2)^6=64$) → $a=0,\ b=64$.</p>
<p><strong>답: (1) $x$,　(2) $64$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8</strong>
<p class="exq">삼차식 $f(x)=x^3+ax^2+bx+c$ 가 $x-1$, $x+2$ 로 각각 나누어떨어지고 $f(0)=-6$ 일 때, $f(2)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$f(1)=0,\ f(-2)=0$ 이므로 $f(x)$ 는 $(x-1)(x+2)$ 를 인수로 가집니다. 최고차항의 계수가 $1$ 인 삼차식이므로 나머지 인수는 $x-t$ 꼴입니다.</p>
<p>$f(x)=(x-1)(x+2)(x-t)$</p>
<p>$f(0)=(-1)\cdot2\cdot(-t)=2t=-6$ 이므로 $t=-3$. 즉 $f(x)=(x-1)(x+2)(x+3)$.</p>
<p>$f(2)=1\cdot4\cdot5=20$</p>
<p><strong>답: 20</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x+3$ 으로 나눈 나머지를 $f(3)$ 으로 구하는 실수 — $x+3=0$ 이 되는 값은 $x=-3$ 이므로 $f(-3)$ 입니다.</li>
<li>$2x-4$ 로 나눌 때 $f(4)$ 나 $f(-4)$ 를 넣는 실수 — $2x-4=0$ 에서 $x=2$, 즉 $f(2)$.</li>
<li>조립제법에서 <strong>빠진 차수의 0</strong> 을 적지 않아 계수가 한 칸씩 밀리는 실수 ($x^3+2x-5$ 는 $1,\ 0,\ 2,\ -5$).</li>
<li>$ax+b$ 로 조립제법을 한 뒤 몫을 그대로 쓰는 실수 — 몫은 <strong>$a$ 로 나누어야</strong> 하고 나머지는 그대로입니다.</li>
<li>이차식으로 나눈 나머지를 상수로 놓는 실수 — $ax+b$ 로 놓아야 합니다.</li>
</ul></div>`,
        tip: r`
<p>나눗셈을 하지 말고 <strong>나눈 식이 0이 되는 값을 대입</strong>하세요.</p>
<p>$2x-4$로 나눈다면 $2x-4=0$ 이므로 $x=2$를 대입하면 끝입니다.</p>
<p><strong>$x^n$ 을 $x-a$ 로 나눈 나머지</strong>는 바로 $a^n$ 입니다 ($f(x)=x^n$ 에 $a$ 를 넣은 값).</p>
<p><strong>$x^n$ 을 $x^2-c^2$ 로 나눌 때</strong> : $x=c$ 와 $x=-c$ 를 넣어 연립하면, $n$ 이 홀수면 나머지는 $c^{n-1}x$, 짝수면 상수 $c^n$ 입니다.</p>
<p><strong>삼차식이 두 일차식으로 나누어떨어진다</strong>고 하면, 인수정리로 $f(x)=(\text{두 인수})\cdot(x-t)$ 꼴로 놓고 남은 조건으로 $t$ 를 구하세요. 계수 $a,b,c$ 를 모두 구하는 것보다 훨씬 빠릅니다.</p>
<p><strong>조립제법 검산</strong> : (몫)×(나눈 식)+(나머지) 를 전개해서 처음 식과 같은지 보면 틀릴 일이 없습니다.</p>`
      },

      /* ───────────── 2. 인수분해 순서와 조립제법 ───────────── */
      {
        title: '인수분해 순서와 조립제법',
        body: r`
<p class="lead-line">인수분해는 "전개의 거꾸로"입니다. 아래 순서대로 시도하면 막히지 않아요.</p>

<div class="def"><strong class="label">개념</strong>
<p>하나의 다항식을 두 개 이상의 다항식의 <strong>곱</strong>으로 나타내는 것을 <strong>인수분해</strong>라 하고, 곱해진 각각의 식을 원래 식의 <strong>인수</strong>라고 합니다. 예를 들어 $x^2-1=(x+1)(x-1)$ 에서 $x+1$ 과 $x-1$ 은 $x^2-1$ 의 인수입니다.</p>
<p>인수분해는 <strong>더 이상 쪼갤 수 없을 때까지</strong> 해야 합니다 (수의 소인수분해와 같은 생각이에요).</p></div>

<p><strong>인수분해 4단계</strong></p>
<ol>
<li><strong>공통인수</strong>로 묶기 ($ma+mb=m(a+b)$)</li>
<li><strong>공식</strong> 적용 (완전제곱, 합차, 합·곱, 세제곱 등)</li>
<li>같은 모양이 반복되면 <strong>치환</strong> (예: $x^2+x=A$, $x^2=A$)</li>
<li>삼차 이상이면 <strong>인수정리</strong>로 한 인수를 찾고 <strong>조립제법</strong>으로 나누기</li>
</ol>

<p><strong>자주 쓰는 인수분해 공식</strong> (전체 목록은 이 단원 맨 끝 "인수분해 공식 총정리" 참고)</p>
<div class="formula">
$$a^2\pm2ab+b^2=(a\pm b)^2,\qquad a^2-b^2=(a+b)(a-b)$$
$$x^2+(a+b)x+ab=(x+a)(x+b)$$
$$acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$$
$$a^3+b^3=(a+b)(a^2-ab+b^2),\qquad a^3-b^3=(a-b)(a^2+ab+b^2)$$
</div>

<p><strong>방법별 핵심</strong></p>
<ul>
<li><strong>합·곱 인수분해</strong> ($x^2+px+q$) : 곱이 $q$ 이고 합이 $p$ 인 두 수를 찾습니다. 곱이 음수면 두 수의 부호가 다르고, 곱이 양수면 부호가 같아요 (합의 부호를 따라감).</li>
<li><strong>교차곱 인수분해</strong> ($acx^2+\cdots$) : $ac$ 의 약수 쌍과 $bd$ 의 약수 쌍을 <strong>엇갈려</strong> 곱해서 더한 값이 $x$ 의 계수가 되는 조합을 찾습니다.</li>
<li><strong>복이차식</strong> ($x^4+px^2+q$) : $x^2=A$ 로 치환하면 $A$ 에 대한 이차식. 인수분해한 뒤 $A$ 를 되돌리고 다시 분해합니다. 합·곱으로 안 되면 $x^4+x^2+1=(x^2+1)^2-x^2$ 처럼 <strong>제곱의 차</strong>를 만들어 보세요.</li>
<li><strong>인수정리 + 조립제법</strong> : $f(k)=0$ 인 $k$ 를 찾으면 $(x-k)$ 가 인수. 조립제법으로 나눈 몫을 다시 인수분해합니다.</li>
</ul>

<div class="why"><strong class="label">왜 상수항의 약수를 대입해 볼까?</strong>
<p>정수 계수 다항식이 $x-k$ ($k$ 는 정수) 를 인수로 가지면 상수항은 $k\times(\text{몫의 상수항})$ 이므로 <strong>$k$ 는 상수항의 약수</strong>여야 합니다. 일반적으로 $ax-b$ 꼴 인수의 후보는 $\pm\dfrac{(\text{상수항의 약수})}{(\text{최고차항 계수의 약수})}$ 입니다. 그래서 후보를 무한히 찾는 것이 아니라 몇 개만 대입해 보면 되는 거예요.</p></div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$x^2-5x-14$ 를 인수분해하시오.</p>
<div class="exa">
<p>곱이 $-14$, 합이 $-5$ 인 두 수를 찾습니다. 곱이 음수이니 부호가 다르고, 합이 $-5$ 이니 절댓값이 큰 쪽이 음수입니다.</p>
<p>$-7$ 과 $2$ : 곱 $-14$, 합 $-5$ ✓</p>
<p><strong>답: $(x-7)(x+2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$3x^2-12$ 를 인수분해하시오.</p>
<div class="exa">
<p>먼저 공통인수 $3$ 으로 묶습니다 (1단계): $3(x^2-4)$</p>
<p>괄호 안은 $x^2-2^2$ 이므로 합차공식 (2단계): $(x+2)(x-2)$</p>
<p><strong>답: $3(x+2)(x-2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$6x^2+5x-4$ 를 인수분해하시오.</p>
<div class="exa">
<p>$6=2\times3$, $-4=(-1)\times4$ 로 놓고 엇갈려 곱해 더해 봅니다.</p>
<p>$\begin{array}{cc}2&-1\\3&4\end{array}$ : $2\cdot4+(-1)\cdot3=8-3=5$ ✓ (x의 계수와 같음)</p>
<p>검산: $(2x-1)(3x+4)=6x^2+8x-3x-4=6x^2+5x-4$</p>
<p><strong>답: $(2x-1)(3x+4)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$8x^3+27$ 을 인수분해하시오.</p>
<div class="exa">
<p>$8x^3=(2x)^3,\ 27=3^3$ 이므로 $a^3+b^3$ 꼴이고 $a=2x,\ b=3$ 입니다.</p>
<p>$a^3+b^3=(a+b)(a^2-ab+b^2)$ 에서 $a^2=4x^2,\ ab=6x,\ b^2=9$.</p>
<p><strong>답: $(2x+3)(4x^2-6x+9)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$x^3+2x^2-5x-6$ 을 인수분해하시오.</p>
<div class="exa">
<p>$f(x)=x^3+2x^2-5x-6$ 으로 놓고 상수항 $-6$ 의 약수 $\pm1,\ \pm2,\ \pm3,\ \pm6$ 을 대입합니다.</p>
<p>$f(1)=1+2-5-6=-8\ne0$,　$f(-1)=-1+2+5-6=0$ ✓ 이므로 $x+1$ 이 인수입니다.</p>
<p>조립제법 ($k=-1$, 계수 $1,\ 2,\ -5,\ -6$) : $1\ \to\ -1+2=1\ \to\ -1-5=-6\ \to\ 6-6=0$.</p>
<p>몫은 $x^2+x-6=(x+3)(x-2)$.</p>
<p>(검산) $(x+1)(x^2+x-6)=x^3+x^2-6x+x^2+x-6=x^3+2x^2-5x-6$ ✓</p>
<p><strong>답: $(x+1)(x+3)(x-2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$(x^2+2x)^2-2(x^2+2x)-3$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x^2+2x$ 가 반복되므로 $A=x^2+2x$ 로 치환합니다 (3단계).</p>
<p>$A^2-2A-3=(A-3)(A+1)$</p>
<p>$A$ 를 되돌리면 $(x^2+2x-3)(x^2+2x+1)$. 각각 다시 인수분해합니다.</p>
<p>$x^2+2x-3=(x+3)(x-1)$,　$x^2+2x+1=(x+1)^2$</p>
<p><strong>답: $(x+3)(x-1)(x+1)^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7</strong>
<p class="exq">$x^4-5x^2+4$ 와 $x^4+x^2+1$ 을 각각 인수분해하시오.</p>
<div class="exa">
<p>(1) $x^2=A$ 로 치환 : $A^2-5A+4=(A-1)(A-4)$ → $(x^2-1)(x^2-4)$ → 다시 합차공식.</p>
<p>(2) 합 $1$, 곱 $1$ 인 두 수가 없으므로 $x^4+x^2+1=(x^4+2x^2+1)-x^2=(x^2+1)^2-x^2$ 로 <strong>제곱의 차</strong>를 만듭니다.</p>
<p>$(x^2+1)^2-x^2=(x^2+1+x)(x^2+1-x)$</p>
<p><strong>답: (1) $(x+1)(x-1)(x+2)(x-2)$,　(2) $(x^2+x+1)(x^2-x+1)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8</strong>
<p class="exq">$x^4-2x^3-7x^2+8x+12$ 를 인수분해하시오.</p>
<div class="exa">
<p>상수항 $12$ 의 약수를 대입합니다. $f(2)=16-16-28+16+12=0$ ✓</p>
<p>$k=2$ 로 조립제법 (계수 $1,\ -2,\ -7,\ 8,\ 12$) : $1\to0\to-7\to-6\to0$. 몫은 $x^3-7x-6$ (빠진 $x^2$ 항은 계수 $0$).</p>
<p>몫 $g(x)=x^3-7x-6$ 에서 $g(-1)=-1+7-6=0$ ✓. $k=-1$ 로 조립제법 (계수 $1,\ 0,\ -7,\ -6$) : $1\to-1\to-6\to0$. 몫은 $x^2-x-6=(x-3)(x+2)$.</p>
<p><strong>답: $(x-2)(x+1)(x-3)(x+2)$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>공통인수</strong>를 먼저 묶지 않아 숫자가 복잡해지는 실수 ($3x^2-12$ 는 먼저 $3$ 으로 묶기).</li>
<li>인수분해를 <strong>중간에 멈추는 것</strong> — $(x^2-1)(x^2-4)$ 는 아직 끝이 아닙니다. $(x+1)(x-1)(x+2)(x-2)$ 까지!</li>
<li>조립제법에서 빠진 차수에 0 을 적지 않는 실수.</li>
<li>합·곱에서 부호를 거꾸로 쓰는 실수 : $x^2-5x+6$ 의 두 수는 합이 $-5$ 이므로 $-2,\ -3$, 인수는 $(x-2)(x-3)$ 입니다. ($x$ 앞에 붙는 부호는 두 수의 부호의 <strong>반대</strong>!)</li>
<li>인수정리에서 $f(k)=0$ 이면 인수는 $(x-k)$ — $k=-1$ 이면 $(x+1)$ 입니다.</li>
</ul></div>`,
        tip: r`
<p><strong>인수정리로 후보 찾는 법</strong>: $f(x)$의 상수항의 약수를 $\pm$로 대입해 보세요. 최고차항 계수가 1이면 후보는 대부분 $\pm1,\pm2,\pm3$ 안에서 나옵니다.</p>
<p>최고차항 계수가 $1$ 이 아니면 후보는 $\pm\dfrac{(\text{상수항의 약수})}{(\text{최고차항 계수의 약수})}$ 로 확장합니다. 예: $2x^3+\cdots-3$ 이면 $\pm1,\pm3,\pm\tfrac12,\pm\tfrac32$.</p>
<p><strong>조립제법</strong>은 문자를 지우고 계수만 적어서 나눕니다. 빠진 차수는 반드시 0을 적으세요. ($x^3+2x-5 \to 1,\,0,\,2,\,-5$)</p>
<p><strong>$f(1)=0$ 빠른 판별</strong> : 계수를 전부 더해 $0$ 이면 $x-1$ 이 인수이고, 짝수 차수 계수의 합과 홀수 차수 계수의 합이 같으면 $x+1$ 이 인수입니다. 가장 먼저 확인할 두 후보예요.</p>
<p><strong>합·곱 빨리 찾기</strong> : 곱을 약수 쌍으로 쭉 나열해 놓고 합이 맞는 쌍을 고르면 실수가 줄어듭니다. 예) $-14=(-1)(14)=(1)(-14)=(-2)(7)=(2)(-7)$ → 합이 $-5$ 인 것은 $2,\ -7$.</p>
<p><strong>치환 신호</strong> : 같은 덩어리가 두 번 이상 나오면 (예: $x^2+2x$, $x^2-x$) 일단 문자 하나로 바꾸세요. 식이 한 단계 단순해집니다. 치환 후엔 반드시 되돌린 뒤 다시 인수분해 가능한지 점검!</p>`
      },

      /* ───────────── 3. (추가) 다항식의 연산과 나눗셈 ───────────── */
      {
        title: '다항식의 연산과 나눗셈',
        body: r`
<p class="lead-line">다항식의 덧셈·뺄셈·곱셈은 "동류항 정리 + 분배법칙", 나눗셈은 $A=BQ+R$ 이라는 하나의 식으로 정리됩니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>다항식</strong> : 하나 이상의 항을 덧셈으로 이은 식. 항이 하나뿐인 식은 <strong>단항식</strong>이라 해요.</li>
<li><strong>계수</strong> : 항에서 문자 앞의 수 ($3x^2$ 의 계수는 3). 상수항은 문자가 없는 항.</li>
<li><strong>내림차순</strong> : 차수가 높은 항부터 쓰는 것 ($x^3+2x-5$). <strong>오름차순</strong>은 반대로 낮은 항부터.</li>
<li><strong>연산 법칙</strong> : 교환법칙 $A+B=B+A,\ AB=BA$, 결합법칙 $(A+B)+C=A+(B+C)$, 분배법칙 $A(B+C)=AB+AC$.</li>
<li><strong>지수법칙</strong> : $a^m\cdot a^n=a^{m+n},\ (a^m)^n=a^{mn},\ (ab)^n=a^nb^n$.</li>
</ul></div>

<div class="formula">
$$\text{다항식 }A\text{ 를 }B\ (B\ne0)\text{ 로 나눈 몫 }Q\text{, 나머지 }R:\qquad A=BQ+R$$
$$(R=0\text{ 이거나 }R\text{ 의 차수}\lt B\text{ 의 차수})$$
</div>
<ul>
<li>$R=0$ 이면 $A$ 는 $B$ 로 <strong>나누어떨어진다</strong>고 합니다.</li>
<li>나머지의 차수는 나누는 식의 차수보다 <strong>항상 작습니다</strong>. 그래서 "더 이상 나눌 수 없을 때" 멈춥니다.</li>
</ul>

<p><strong>세로식 나눗셈 순서</strong></p>
<ol>
<li>두 식을 모두 <strong>내림차순</strong>으로 정리하고, 빠진 차수는 비워 둡니다(또는 $0x$ 로 적기).</li>
<li>나뉘는 식의 최고차항을 나누는 식의 최고차항으로 나눠 <strong>몫의 첫 항</strong>을 구합니다.</li>
<li>그 항을 나누는 식 전체에 곱해서 나뉘는 식 아래에 쓰고 <strong>뺍니다</strong>.</li>
<li>남은 식의 차수가 나누는 식보다 낮아질 때까지 2~3을 반복합니다. 마지막 남은 식이 나머지.</li>
</ol>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>정수 나눗셈 $17\div5=3\ \cdots\ 2$ 는 $17=5\times3+2$ 로 쓸 수 있죠. 다항식도 똑같이 "나뉘는 식 = 나누는 식 × 몫 + 나머지" 입니다. 정수에서 나머지가 나누는 수보다 작아야 하듯, 다항식에서는 <strong>나머지의 차수가 나누는 식의 차수보다 작아야</strong> 한다는 점만 다릅니다.</p></div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$A=2x^2+3x-1,\ B=x^2-4x+5$ 일 때 $A+B$, $A-2B$ 를 구하시오.</p>
<div class="exa">
<p>$A+B=(2+1)x^2+(3-4)x+(-1+5)=3x^2-x+4$</p>
<p>$2B=2x^2-8x+10$ 이므로 $A-2B=(2x^2-2x^2)+(3x+8x)+(-1-10)=11x-11$</p>
<p>빼는 식 전체의 <strong>부호가 바뀐다</strong>는 점에 주의합니다.</p>
<p><strong>답: $3x^2-x+4,\ \ 11x-11$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$(x^2+x+1)(x-2)$ 를 전개하시오.</p>
<div class="exa">
<p>분배법칙으로 $x^2+x+1$ 의 각 항에 $x$ 와 $-2$ 를 곱합니다.</p>
<p>$x\cdot(x^2+x+1)=x^3+x^2+x$,　$-2\cdot(x^2+x+1)=-2x^2-2x-2$</p>
<p>동류항끼리 더하면 $x^3+(1-2)x^2+(1-2)x-2$</p>
<p><strong>답: $x^3-x^2-x-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$2x^3+3x^2-x+5$ 를 $x^2-x+2$ 로 나눈 몫과 나머지를 구하시오.</p>
<div class="exa">
<p>① $2x^3\div x^2=2x$ : 몫의 첫 항. $2x(x^2-x+2)=2x^3-2x^2+4x$.</p>
<p>빼면 $(3x^2+2x^2)+(-x-4x)+5=5x^2-5x+5$.</p>
<p>② $5x^2\div x^2=5$ : 몫의 둘째 항. $5(x^2-x+2)=5x^2-5x+10$.</p>
<p>빼면 $0x^2+0x+(5-10)=-5$. 차수가 $x^2-x+2$ 보다 낮으므로 여기서 멈춥니다.</p>
<p>(검산) $(x^2-x+2)(2x+5)-5=2x^3+5x^2-2x^2-5x+4x+10-5=2x^3+3x^2-x+5$ ✓</p>
<p><strong>답: 몫 $2x+5$, 나머지 $-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$x^3-2x+5$ 를 $x^2+x-1$ 로 나눈 몫과 나머지를 구하시오.</p>
<div class="exa">
<p>$x^2$ 항이 없으므로 $x^3+0x^2-2x+5$ 로 보고 계산합니다.</p>
<p>① $x^3\div x^2=x$. $x(x^2+x-1)=x^3+x^2-x$. 빼면 $-x^2-x+5$ ($-2x-(-x)=-x$).</p>
<p>② $-x^2\div x^2=-1$. $-1\cdot(x^2+x-1)=-x^2-x+1$. 빼면 $4$.</p>
<p>(검산) $(x^2+x-1)(x-1)+4=x^3-x^2+x^2-x-x+1+4=x^3-2x+5$ ✓</p>
<p><strong>답: 몫 $x-1$, 나머지 $4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">다항식 $A$ 를 $x^2+1$ 로 나눈 몫이 $x+2$, 나머지가 $3$ 일 때, $A$ 를 구하시오.</p>
<div class="exa">
<p>$A=BQ+R$ 에서 $B=x^2+1,\ Q=x+2,\ R=3$.</p>
<p>$A=(x^2+1)(x+2)+3=x^3+2x^2+x+2+3$</p>
<p><strong>답: $x^3+2x^2+x+5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>세로식에서 <strong>빼기</strong>를 할 때 뒤의 항들의 부호를 바꾸지 않는 실수 (괄호 앞 $-$ 는 모든 항에 적용).</li>
<li>빠진 차수($x^2$ 항 등)를 비워 두지 않아 같은 열이 어긋나는 실수.</li>
<li>나머지의 차수가 나누는 식과 같거나 높은데도 멈추는 실수 — 더 나눌 수 있으면 계속합니다.</li>
<li>$A=BQ+R$ 에서 $R$ 을 빠뜨리고 $A=BQ$ 로 쓰는 실수.</li>
</ul></div>`,
        tip: r`
<p>나눗셈이나 곱셈을 하기 전에 두 식을 모두 <strong>내림차순</strong>으로 정리하고, 빠진 차수 자리에 $0$ 을 써 두면 열이 어긋나지 않습니다.</p>
<p>나누는 식이 $x-k$ 꼴 일차식이면 세로식 대신 <strong>조립제법</strong>이 훨씬 빠릅니다.</p>
<p><strong>검산 습관</strong> : (몫)×(나누는 식)+(나머지) 를 전개해서 처음 식과 같은지 확인하세요. 1분이면 실수가 걸러집니다.</p>
<p>곱셈에서 항이 많으면 <strong>한 항씩 순서대로</strong> 곱해 쓰고, 마지막에 동류항을 정리하세요. 곱하면서 바로 합치려 하면 실수가 늘어요.</p>`
      },

      /* ───────────── 4. (추가) 항등식과 미정계수법 ───────────── */
      {
        title: '항등식과 미정계수법',
        body: r`
<p class="lead-line">항등식은 "$x$ 에 무엇을 넣어도 항상 성립하는 등식"입니다. 양변의 계수를 비교하거나 값을 대입해서 모르는 계수를 구해요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>방정식</strong> : 특정한 $x$ 값에서만 성립하는 등식 (예: $2x+1=5$ 는 $x=2$ 일 때만).</li>
<li><strong>항등식</strong> : $x$ 에 어떤 값을 넣어도 항상 성립하는 등식 (예: $(x+1)^2=x^2+2x+1$).</li>
<li><strong>미정계수</strong> : 값이 아직 정해지지 않은 계수. 이것을 구하는 방법이 <strong>미정계수법</strong>입니다.</li>
</ul></div>

<div class="formula">
$$ax^2+bx+c=0\ \text{이 }x\text{ 에 대한 항등식}\iff a=0,\ b=0,\ c=0$$
$$ax^2+bx+c=a'x^2+b'x+c'\ \text{이 항등식}\iff a=a',\ b=b',\ c=c'$$
$$(px+qy+s)\,k+(ux+vy+w)=0\ \text{이 }k\text{ 에 대한 항등식}\iff px+qy+s=0,\ \ ux+vy+w=0$$
</div>
<ul>
<li>항등식의 양변은 <strong>같은 다항식</strong>이므로, 같은 차수의 항끼리 계수가 같아야 합니다.</li>
<li>문자가 둘 이상일 때는 "$k$ 에 대한 항등식" 처럼 <strong>어느 문자에 대한 것인지</strong> 확인하세요.</li>
</ul>

<p><strong>미정계수법 두 가지</strong></p>
<ol>
<li><strong>계수비교법</strong> : 양변을 전개·정리한 뒤 같은 차수의 계수를 비교합니다.</li>
<li><strong>수치대입법</strong> : 양변에 계산하기 쉬운 값($0,\ \pm1$ 또는 괄호를 $0$ 으로 만드는 값)을 대입해 연립방정식을 만듭니다.</li>
</ol>

<div class="why"><strong class="label">왜 계수를 비교해도 될까?</strong>
<p>$ax^2+bx+c=0$ 이 모든 $x$ 에서 성립하려면 $x=0,1,-1$ 을 넣어도 성립해야 합니다. 그러면 $c=0,\ a+b+c=0,\ a-b+c=0$ 이 되어 $a=b=c=0$ 이 되지요. 즉 "모든 $x$ 에서 성립"과 "모든 계수가 $0$"은 같은 말입니다. 수치대입법은 이 사실에서 나온 것이고, 계수비교법은 이것을 그대로 쓰는 방법이에요.</p></div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">등식 $(x+1)(x+a)=x^2+bx+3$ 이 $x$ 에 대한 항등식일 때, 상수 $a,\ b$ 를 구하시오.</p>
<div class="exa">
<p>좌변을 전개 : $x^2+(a+1)x+a$.</p>
<p>계수 비교 : $x$ 의 계수 $a+1=b$,　상수항 $a=3$.</p>
<p>따라서 $a=3$, $b=4$.</p>
<p><strong>답: $a=3,\ b=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$2x^2-3x+5=a(x-1)^2+b(x-1)+c$ 가 $x$ 에 대한 항등식일 때, 상수 $a,\ b,\ c$ 를 구하시오.</p>
<div class="exa">
<p>수치대입법으로 풀어 봅니다. $x-1=0$ 이 되는 $x=1$ 부터 넣어요.</p>
<p>$x=1$ : $2-3+5=4=c$ 이므로 $c=4$.</p>
<p>$x=2$ : $8-6+5=7=a+b+c$ 이므로 $a+b=3$ …①</p>
<p>$x=0$ : $5=a-b+c$ 이므로 $a-b=1$ …②</p>
<p>①+②에서 $2a=4,\ a=2$, ①에서 $b=1$.</p>
<p>(검산) $2(x-1)^2+(x-1)+4=2x^2-4x+2+x-1+4=2x^2-3x+5$ ✓</p>
<p><strong>답: $a=2,\ b=1,\ c=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$k$ 의 값에 관계없이 등식 $(x+2y-3)k+(x-y)=0$ 이 항상 성립할 때, $x,\ y$ 의 값을 구하시오.</p>
<div class="exa">
<p>$k$ 에 대하여 정리하면 이미 $k$ 에 대한 일차식입니다. $k$ 에 대한 항등식이므로 $k$ 의 계수와 상수항이 모두 $0$ 이어야 합니다.</p>
<p>$x+2y-3=0$ …①,　$x-y=0$ …②</p>
<p>②에서 $x=y$, ①에 넣으면 $3y=3$ 이므로 $y=1,\ x=1$.</p>
<p><strong>답: $x=1,\ y=1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$x^3=a(x-1)^3+b(x-1)^2+c(x-1)+d$ 가 항등식일 때, 조립제법으로 $a,\ b,\ c,\ d$ 를 구하시오.</p>
<div class="exa">
<p>$x-1$ 로 반복해서 나누면, 나머지들이 차례대로 $d,\ c,\ b,\ a$ 가 됩니다.</p>
<p>① $x^3$ 의 계수 $1,\ 0,\ 0,\ 0$ 을 $k=1$ 로 조립제법 : $1\to1\to1\to1$. 나머지 $d=1$, 몫의 계수 $1,\ 1,\ 1$.</p>
<p>② $1,\ 1,\ 1$ 을 다시 $k=1$ : $1\to2\to3$. 나머지 $c=3$, 몫의 계수 $1,\ 2$.</p>
<p>③ $1,\ 2$ 를 다시 $k=1$ : $1\to3$. 나머지 $b=3$, 몫 $a=1$.</p>
<p>즉 $x^3=(x-1)^3+3(x-1)^2+3(x-1)+1$ 입니다. ($x=(x-1)+1$ 로 보고 $(a+b)^3$ 을 전개한 결과와 같아요.)</p>
<p><strong>답: $a=1,\ b=3,\ c=3,\ d=1$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>방정식과 항등식을 혼동 — 항등식은 $x$ 값을 정해서 푸는 것이 아니라 <strong>모든 $x$ 에서</strong> 성립하도록 계수를 맞추는 것입니다.</li>
<li>계수비교 전에 <strong>양변을 정리하지 않는</strong> 실수. 괄호를 전개해서 내림차순으로 맞춘 뒤 비교하세요.</li>
<li>수치대입법에서 필요한 개수만큼 값을 대입하지 않는 실수 (미지수가 3개이면 식도 3개 필요).</li>
<li>$k$ 에 대한 항등식에서 $x,\ y$ 를 상수로 보지 않는 실수 — 이때 $k$ 에 대해 정리하여 <strong>계수를 $0$</strong> 으로 놓습니다.</li>
</ul></div>`,
        tip: r`
<p><strong>괄호를 $0$ 으로 만드는 값</strong>을 먼저 대입하세요. 예) $a(x-1)^2+b(x-1)+c$ 에 $x=1$ 을 넣으면 $c$ 만 남습니다. 계수비교보다 훨씬 빨라요.</p>
<p>양변을 전개하기 귀찮을 때는 수치대입법, 전개가 쉬울 때는 계수비교법. 두 방법을 섞어 써도 됩니다.</p>
<p>$(x-k)$ 의 거듭제곱으로 전개한 식(예: $a(x-1)^3+\cdots$)의 계수는 <strong>조립제법을 반복</strong>하면 계산 없이 나옵니다. 나머지가 차례로 $d,\ c,\ b,\ a$ 예요.</p>
<p><strong>$k$ 에 관계없이</strong>라는 말이 나오면 "$k$ 에 대한 항등식" → $k$ 로 정리 → 계수를 각각 $0$ 으로, 이 세 단계를 기억하세요.</p>`
      },

      /* ───────────── 5. (추가) 인수분해 공식 총정리 ───────────── */
      {
        title: '인수분해 공식 총정리',
        body: r`
<p class="lead-line">인수분해 공식은 곱셈공식을 거꾸로 읽은 것입니다. 한 번에 모아 놓고, 어떤 모양일 때 어떤 공식을 쓰는지 연결해 두세요.</p>

<div class="def"><strong class="label">개념</strong>
<p>식이 주어졌을 때 먼저 <strong>항의 개수와 차수</strong>를 봅니다. 항이 2개면 합차·세제곱 공식, 항이 3개면 완전제곱·합곱·교차곱, 항이 4개 이상이면 묶기·치환·조립제법을 떠올리면 됩니다.</p></div>

<div class="formula">
$$\text{① } ma+mb=m(a+b)$$
$$\text{② } a^2+2ab+b^2=(a+b)^2,\qquad a^2-2ab+b^2=(a-b)^2$$
$$\text{③ } a^2-b^2=(a+b)(a-b)$$
$$\text{④ } x^2+(a+b)x+ab=(x+a)(x+b)$$
$$\text{⑤ } acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$$
$$\text{⑥ } a^3+b^3=(a+b)(a^2-ab+b^2),\qquad a^3-b^3=(a-b)(a^2+ab+b^2)$$
$$\text{⑦ } a^3+3a^2b+3ab^2+b^3=(a+b)^3,\qquad a^3-3a^2b+3ab^2-b^3=(a-b)^3$$
$$\text{⑧ } a^2+b^2+c^2+2ab+2bc+2ca=(a+b+c)^2$$
$$\text{⑨ } a^4+a^2b^2+b^4=(a^2+ab+b^2)(a^2-ab+b^2)$$
$$\text{⑩ } a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$$
</div>
<ul>
<li>⑨ 는 $a^4+a^2b^2+b^4=(a^2+b^2)^2-a^2b^2$ 로 제곱의 차를 만들어 얻습니다.</li>
<li>⑩ 은 교과서 심화·보충에 나오는 공식입니다. $a+b+c=0$ 이면 $a^3+b^3+c^3=3abc$ 가 됩니다.</li>
</ul>

<p><strong>문자가 여러 개일 때</strong></p>
<ul>
<li>차수가 <strong>가장 낮은 문자</strong>에 대해 내림차순으로 정리하고 인수분해합니다.</li>
<li>항을 두 묶음씩 짝지어 공통인수를 뽑아내거나, 일부를 묶어 제곱의 차 꼴로 만듭니다.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까? (공식 ⑨, ⑩)</strong>
<p><strong>⑨</strong> : $a^4+a^2b^2+b^4=(a^4+2a^2b^2+b^4)-a^2b^2=(a^2+b^2)^2-(ab)^2$ 이므로 합차공식으로 $(a^2+b^2+ab)(a^2+b^2-ab)$.</p>
<p><strong>⑩</strong> : 우변을 전개하면 $a^3+b^3+c^3-3abc$ 가 나옵니다 ($a^2b,\ ab^2$ 같은 항들이 서로 지워져요). 이 식은 $a+b+c=0$ 일 때 $a^3+b^3+c^3=3abc$ 라는 유용한 결과를 줍니다.</p></div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$4x^2-12x+9$ 와 $27x^3-54x^2+36x-8$ 을 각각 인수분해하시오.</p>
<div class="exa">
<p>(1) $4x^2=(2x)^2,\ 9=3^2$ 이고 가운데 항 $12x=2\cdot2x\cdot3$ 이므로 $(2x-3)^2$.</p>
<p>(2) $27x^3=(3x)^3,\ 8=2^3$ 이고 $3\cdot(3x)^2\cdot2=54x^2,\ 3\cdot3x\cdot2^2=36x$ 이므로 $(3x-2)^3$ 입니다. (부호가 $+,-,+,-$ 인 것을 확인)</p>
<p><strong>답: (1) $(2x-3)^2$,　(2) $(3x-2)^3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$x^4-16$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x^4-16=(x^2)^2-4^2=(x^2+4)(x^2-4)$</p>
<p>$x^2-4$ 는 다시 $(x+2)(x-2)$. $x^2+4$ 는 실수 범위에서 더 분해되지 않습니다.</p>
<p><strong>답: $(x^2+4)(x+2)(x-2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$x^4+4x^2+16$ 을 인수분해하시오.</p>
<div class="exa">
<p>$a=x,\ b=2$ 로 보면 $a^4+a^2b^2+b^4=x^4+4x^2+16$ 이므로 공식 ⑨ 의 꼴입니다.</p>
<p>$(a^2+ab+b^2)(a^2-ab+b^2)$ 에 대입하면 $(x^2+2x+4)(x^2-2x+4)$.</p>
<p>(검산) $(x^2+4)^2-(2x)^2=x^4+8x^2+16-4x^2=x^4+4x^2+16$ ✓</p>
<p><strong>답: $(x^2+2x+4)(x^2-2x+4)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$x^2+xy-2y^2$ 과 $x^2+xy-x-y$ 를 각각 인수분해하시오.</p>
<div class="exa">
<p>(1) $x$ 에 대한 이차식으로 보면 합·곱 인수분해 : 곱이 $-2y^2$, 합이 $y$ 인 두 식은 $2y,\ -y$. $(x+2y)(x-y)$.</p>
<p>(검산) $x^2-xy+2xy-2y^2=x^2+xy-2y^2$ ✓</p>
<p>(2) 항을 두 개씩 묶습니다. $x^2-x+xy-y$ 로 순서를 바꾸면 $x(x-1)+y(x-1)=(x-1)(x+y)$.</p>
<p><strong>답: (1) $(x+2y)(x-y)$,　(2) $(x-1)(x+y)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$x^2-y^2+2x+1$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x^2+2x+1$ 이 완전제곱식 $(x+1)^2$ 이므로 이 세 항을 묶습니다.</p>
<p>$(x^2+2x+1)-y^2=(x+1)^2-y^2$</p>
<p>합차공식으로 $(x+1+y)(x+1-y)$.</p>
<p><strong>답: $(x+y+1)(x-y+1)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$x^3+8y^3+z^3-6xyz$ 를 인수분해하시오.</p>
<div class="exa">
<p>$a=x,\ b=2y,\ c=z$ 로 놓으면 $a^3=x^3,\ b^3=8y^3,\ c^3=z^3,\ 3abc=6xyz$ 이므로 공식 ⑩ 의 꼴입니다.</p>
<p>$(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$ 에 대입하면</p>
<p>$(x+2y+z)(x^2+4y^2+z^2-2xy-2yz-zx)$</p>
<p><strong>답: $(x+2y+z)(x^2+4y^2+z^2-2xy-2yz-zx)$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x^2+4$ 를 $(x+2)^2$ 이나 $(x+2)(x-2)$ 로 분해하는 실수 — $a^2+b^2$ 꼴은 실수 범위에서 인수분해되지 않습니다.</li>
<li>세제곱 공식에서 두 번째 괄호의 부호를 문제 식과 똑같이 쓰는 실수 ($a^3+b^3$ 의 두 번째 괄호 가운데는 $-ab$).</li>
<li>$(a-b)^3$ 의 가운데 항 부호를 모두 같은 부호로 쓰는 실수.</li>
<li>문자가 여러 개일 때 아무 문자나 기준으로 잡아 복잡해지는 실수 — <strong>차수가 낮은 문자</strong>를 기준으로 하세요.</li>
</ul></div>`,
        tip: r`
<p><strong>항 개수로 판단하기</strong> : 2항 → 합차 · 세제곱 / 3항 → 완전제곱 · 합곱 · 교차곱 / 4항 이상 → 묶기 · 치환 · 조립제법.</p>
<p><strong>완전제곱식 판별</strong> : 맨 앞과 맨 뒤가 각각 어떤 식의 제곱이고, 가운데 항이 그 둘의 곱의 2배이면 완전제곱식입니다 ($4x^2-12x+9$: $2\cdot2x\cdot3=12x$ ✓).</p>
<p><strong>$x^4+\cdots$ 꼴</strong>에서 합곱이 안 되면 '제곱의 차' 만들기 : $x^4+4=(x^2+2)^2-4x^2=(x^2+2x+2)(x^2-2x+2)$ 도 같은 원리입니다.</p>
<p><strong>$a+b+c=0$</strong> 이면 $a^3+b^3+c^3=3abc$ — 공식 ⑩ 의 결과를 외워 두면 값 구하는 문제가 한 줄로 끝나요.</p>`
      }
    ],
    examples: [
      {
        q: r`$f(x)=x^3-2x^2+3x-4$ 를 $x-2$ 로 나눈 나머지를 구하시오.`,
        a: r`<p>나눗셈 없이 $x=2$ 를 대입합니다.</p>
<p>$f(2)=8-8+6-4=2$</p><p><strong>답: 2</strong></p>`
      },
      {
        q: r`$x^3-6x^2+11x-6$ 을 인수분해하시오.`,
        a: r`<p>상수항 $-6$ 의 약수를 대입해 봅니다. $f(1)=1-6+11-6=0$ 이므로 $(x-1)$ 이 인수입니다.</p>
<p>조립제법으로 나누면 몫은 $x^2-5x+6$ 입니다.</p>
<p>$x^2-5x+6=(x-2)(x-3)$</p>
<p><strong>답: $(x-1)(x-2)(x-3)$</strong></p>`
      },
      {
        q: r`$a+b=5,\ ab=3$ 일 때 $a^3+b^3$ 의 값을 구하시오.`,
        a: r`<p>$a^3+b^3=(a+b)^3-3ab(a+b)$ 에 대입합니다.</p>
<p>$=125-3\cdot3\cdot5=125-45=80$</p><p><strong>답: 80</strong></p>`
      },
      {
        q: r`$x+\dfrac1x=4$ 일 때 $x^2+\dfrac1{x^2}$ 의 값을 구하시오.`,
        a: r`<p>$x^2+\dfrac1{x^2}=\left(x+\dfrac1x\right)^2-2$ 이므로</p>
<p>$=4^2-2=14$</p><p><strong>답: 14</strong></p>`
      },
      {
        q: r`다항식 $f(x)$ 를 $x-1$ 로 나눈 나머지가 $2$, $x+1$ 로 나눈 나머지가 $3$ 일 때, $f(x)$ 를 $x^2-1$ 로 나눈 나머지를 구하시오.`,
        a: r`<p>나머지를 $ax+b$ 로 놓고 $f(x)=(x-1)(x+1)Q(x)+ax+b$ 라 합니다.</p>
<p>$f(1)=a+b=2,\quad f(-1)=-a+b=3$</p>
<p>두 식을 더하면 $2b=5$, $b=\dfrac52$. $a=2-\dfrac52=-\dfrac12$.</p>
<p><strong>답: $-\dfrac12x+\dfrac52$</strong></p>`
      },
      {
        q: r`$x^4-3x^2-4$ 를 인수분해하시오.`,
        a: r`<p>$x^2=A$ 로 치환하면 $A^2-3A-4=(A-4)(A+1)$.</p>
<p>$(x^2-4)(x^2+1)$ 이고 $x^2-4=(x+2)(x-2)$ 입니다. $x^2+1$ 은 더 이상 분해되지 않아요.</p>
<p><strong>답: $(x+2)(x-2)(x^2+1)$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'equation', no: 2, part: '공통수학1', title: '방정식과 부등식',
    summary: '복소수, 이차방정식, 이차부등식, 이차함수, 고차·연립방정식, 절대값 부등식',
    sections: [
      /* ───────── 1. 복소수 ───────── */
      {
        title: '복소수',
        body: r`
<p class="lead-line">제곱해서 $-1$ 이 되는 새로운 수 $i$ 를 만들면, 실수로는 풀 수 없던 방정식도 풀 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>실수끼리는 제곱하면 항상 $0$ 이상이라서 $x^2=-1$ 을 만족하는 실수 $x$ 는 없습니다. 그래서 <strong>제곱하여 $-1$ 이 되는 수</strong>를 하나 약속하고 <strong>허수단위 $i$</strong> 라 부릅니다.</p>
<p>$$i^2=-1,\qquad i=\sqrt{-1}$$</p>
<p><strong>복소수</strong>란 실수 $a,b$ 와 $i$ 로 만든 $a+bi$ 꼴의 수입니다. $a$ 를 <strong>실수부분</strong>, $b$ 를 <strong>허수부분</strong>이라 해요. ($bi$ 가 아니라 $b$ 입니다!)</p>
<ul>
<li>$b=0$ 이면 실수: $3+0i=3$</li>
<li>$b\ne0$ 이면 <strong>허수</strong>: $2+3i,\ -i,\ 5i$ 등</li>
<li>$a=0$, $b\ne0$ 이면 <strong>순허수</strong>: $5i,\ -2i$ (실수부분이 0인 허수)</li>
</ul>
<p>수의 포함 관계: 실수 ⊂ 복소수, 허수 ⊂ 복소수. 복소수 $=$ 실수 $+$ 허수.</p>
</div>

<div class="def"><strong class="label">복소수의 상등과 켤레복소수</strong>
<p><strong>두 복소수가 같다</strong>는 것은 실수부분끼리, 허수부분끼리 각각 같다는 뜻입니다.</p>
<div class="formula">$$a+bi=c+di \iff a=c,\ b=d\quad(a,b,c,d\text{는 실수})$$
$$a+bi=0 \iff a=0,\ b=0$$</div>
<p><strong>켤레복소수</strong>는 허수부분의 부호만 바꾼 수입니다.</p>
<div class="formula">$$\overline{a+bi}=a-bi$$</div>
</div>

<div class="formula">
$$(a+bi)+(c+di)=(a+c)+(b+d)i$$
$$(a+bi)-(c+di)=(a-c)+(b-d)i$$
$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i$$
$$\frac{a+bi}{c+di}=\frac{(a+bi)(c-di)}{(c+di)(c-di)}=\frac{(ac+bd)+(bc-ad)i}{c^2+d^2}$$
</div>
<ul>
<li>덧셈·뺄셈: 실수부분끼리, 허수부분끼리 계산합니다. ($i$ 를 "문자"처럼 동류항 정리)</li>
<li>곱셈: 다항식처럼 전개한 뒤 $i^2$ 을 $-1$ 로 바꿉니다.</li>
<li>나눗셈: 분모의 <strong>켤레복소수</strong>를 분자·분모에 곱해 분모를 실수로 만듭니다.</li>
</ul>

<div class="why"><strong class="label">왜 켤레복소수를 곱할까?</strong>
<p>$(c+di)(c-di)=c^2-(di)^2=c^2-d^2i^2=c^2+d^2$ 으로 <strong>실수</strong>가 됩니다. 곱셈공식 $(a+b)(a-b)=a^2-b^2$ 에서 $i^2=-1$ 이라 마이너스가 사라지는 거예요. 분모가 실수가 되면 평소처럼 나눌 수 있습니다. (무리수 $\frac{1}{\sqrt2}$ 의 분모를 유리화하는 것과 똑같은 아이디어예요.)</p>
</div>

<div class="def"><strong class="label">음수의 제곱근</strong>
<p>$a\gt0$ 일 때 $\sqrt{-a}=\sqrt a\,i$ 로 정의합니다. 예: $\sqrt{-4}=2i,\ \sqrt{-3}=\sqrt3\,i$.</p>
<p>또한 $-a$ 의 제곱근은 $\pm\sqrt a\,i$ 두 개입니다.</p>
</div>

<div class="def"><strong class="label">$i$ 의 거듭제곱</strong>
<div class="formula">$$i^1=i,\quad i^2=-1,\quad i^3=-i,\quad i^4=1,\quad i^5=i,\ \cdots$$</div>
<p>$4$ 개마다 같은 값이 반복되고, 연속한 네 항의 합 $i+i^2+i^3+i^4=0$ 입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$(3+2i)+(1-5i)$ 와 $(3+2i)-(1-5i)$ 를 계산하시오.</p>
<div class="exa">
<p>더하기: 실수부분 $3+1=4$, 허수부분 $2-5=-3$ → $4-3i$</p>
<p>빼기: 괄호를 풀면 $3+2i-1+5i$ (뒤 괄호 앞 마이너스는 모든 항의 부호를 바꿉니다). 실수부분 $3-1=2$, 허수부분 $2+5=7$ → $2+7i$</p>
<p><strong>답: $4-3i$, $2+7i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$(2+3i)(4-i)$ 를 계산하시오.</p>
<div class="exa">
<p>분배법칙으로 전개합니다: $2\cdot4+2\cdot(-i)+3i\cdot4+3i\cdot(-i)=8-2i+12i-3i^2$</p>
<p>$i^2=-1$ 이므로 $-3i^2=+3$. 실수부분 $8+3=11$, 허수부분 $-2+12=10$.</p>
<p><strong>답: $11+10i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$\dfrac{3+i}{1-2i}$ 를 $p+qi$ 꼴로 나타내시오.</p>
<div class="exa">
<p>분모 $1-2i$ 의 켤레복소수 $1+2i$ 를 분자·분모에 곱합니다.</p>
<p>분모: $(1-2i)(1+2i)=1+4=5$</p>
<p>분자: $(3+i)(1+2i)=3+6i+i+2i^2=3+7i-2=1+7i$</p>
<p>따라서 $\dfrac{1+7i}{5}=\dfrac15+\dfrac75 i$</p>
<p><strong>답: $\dfrac15+\dfrac75i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (상등 조건)</strong>
<p class="exq">실수 $x,y$ 에 대하여 $(x+y)+(x-y)i=5+i$ 일 때 $x,y$ 의 값을 구하시오.</p>
<div class="exa">
<p>실수부분끼리 같고 허수부분끼리 같아야 하므로 $x+y=5$, $x-y=1$.</p>
<p>두 식을 더하면 $2x=6$, $x=3$. 그러면 $y=2$.</p>
<p><strong>답: $x=3,\ y=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (실수·순허수 조건)</strong>
<p class="exq">복소수 $z=(x^2-4)+(x+2)i$ ($x$ 는 실수)가 (1) 실수, (2) 순허수가 되도록 하는 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) 실수이려면 허수부분이 $0$: $x+2=0$ → $x=-2$.</p>
<p>(2) 순허수이려면 실수부분 $=0$ <strong>이고</strong> 허수부분 $\ne0$: $x^2-4=0$ → $x=\pm2$, 그런데 $x+2\ne0$ 이므로 $x\ne-2$. 따라서 $x=2$.</p>
<p><strong>답: (1) $-2$ (2) $2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 ($i$ 의 거듭제곱)</strong>
<p class="exq">$i+i^2+i^3+\cdots+i^{10}$ 의 값을 구하시오.</p>
<div class="exa">
<p>연속한 4개의 합은 $0$ 입니다. $10=4\times2+2$ 이므로 처음 8개는 $0$ 이고 남는 건 $i^9+i^{10}$ 입니다.</p>
<p>$i^9=i,\ i^{10}=-1$ 이므로 합은 $i-1$.</p>
<p><strong>답: $-1+i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (켤레복소수의 활용)</strong>
<p class="exq">$z=2-3i$ 일 때 $z+\bar z$, $z\bar z$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\bar z=2+3i$.</p>
<p>$z+\bar z=(2-3i)+(2+3i)=4$ (허수부분이 사라져요)</p>
<p>$z\bar z=(2-3i)(2+3i)=4-9i^2=4+9=13$</p>
<p><strong>답: $4$, $13$</strong> (일반적으로 $z+\bar z=2a$, $z\bar z=a^2+b^2$ 는 항상 실수)</p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{-2}\sqrt{-3}=\sqrt{6}$ 이 <strong>아닙니다</strong>. $\sqrt2i\cdot\sqrt3i=\sqrt6i^2=-\sqrt6$. 근호 안이 음수일 때는 반드시 먼저 $i$ 로 꺼낸 뒤 계산하세요.</li>
<li>허수부분은 $bi$ 가 아니라 $b$ 입니다. ($3+4i$ 의 허수부분은 $4$)</li>
<li>$i^2=-1$ 을 곱셈 뒤에 바꾸는 것을 잊고 $+3i^2$ 를 그대로 남겨두는 실수가 많아요.</li>
<li>허수끼리는 크기를 비교할 수 없습니다. $2+i\gt1+i$ 같은 표현은 쓰지 않아요. (실수일 때만 대소 비교 가능)</li>
<li>순허수 조건에서 "실수부분 $0$" 만 쓰고 "허수부분 $\ne0$" 을 빠뜨리지 마세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>$i$ 의 거듭제곱은 4개 주기</strong>로 반복됩니다.</p>
<div class="formula">$$i,\ -1,\ -i,\ 1,\ i,\ -1,\ \cdots$$</div>
<p>지수를 <strong>4로 나눈 나머지</strong>만 보세요. 나머지가 0이면 1, 1이면 $i$, 2이면 $-1$, 3이면 $-i$ 입니다. (큰 수는 끝 두 자리만 봐도 돼요: 100은 4의 배수이므로)</p>
<p>분모에 복소수가 있으면 <strong>켤레복소수를 분모·분자에 곱해</strong> 실수로 만듭니다.</p>
<p><strong>자주 나오는 값은 외워 두세요.</strong></p>
<ul>
<li>$(1+i)^2=2i,\quad (1-i)^2=-2i$</li>
<li>$\dfrac{1+i}{1-i}=i,\quad \dfrac{1-i}{1+i}=-i$</li>
<li>$\dfrac1i=-i$ (분모·분자에 $i$ 를 곱하면 $\frac{i}{i^2}=-i$)</li>
</ul>
<p>그래서 $(1+i)^8=(2i)^4=16$, $\left(\dfrac{1+i}{1-i}\right)^{50}=i^{50}=i^2=-1$ 처럼 암산이 됩니다.</p>
<p>$z+\bar z=2a$, $z\bar z=a^2+b^2$ 은 근과 계수의 관계에서도 쓰입니다.</p>`
      },

      /* ───────── 2. 이차방정식과 판별식 ───────── */
      {
        title: '이차방정식과 판별식',
        body: r`
<p class="lead-line">근의 공식으로 이차방정식을 풀고, 판별식 $D$ 의 부호만 보면 근의 종류를 풀지 않고도 알 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>이차방정식</strong>은 $ax^2+bx+c=0$ ($a\ne0$, 계수는 실수) 꼴의 방정식이고, 이 식을 참이 되게 하는 $x$ 값을 <strong>근</strong>(해)이라 합니다. 근을 모두 구하는 것을 "방정식을 푼다"고 해요.</p>
<p>풀이 방법은 크게 세 가지입니다. ① 인수분해 ② 완전제곱식 ③ <strong>근의 공식</strong>. 어떤 이차방정식이든 근의 공식으로는 풀 수 있습니다. 복소수를 배웠으므로 이제 <strong>허근</strong>(허수인 근)까지 모두 구해요.</p>
</div>

<div class="formula">
$$ax^2+bx+c=0\ \Longrightarrow\ x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$
$$b=2b'\ \text{일 때}\quad x=\frac{-b'\pm\sqrt{b'^2-ac}}{a}$$
</div>

<div class="why"><strong class="label">근의 공식은 어디서 나왔을까?</strong>
<p>완전제곱식 만들기를 문자로 한 것뿐이에요.</p>
<p>$ax^2+bx+c=0$ → 양변을 $a$ 로 나눔: $x^2+\dfrac ba x=-\dfrac ca$</p>
<p>양변에 $\left(\dfrac{b}{2a}\right)^2$ 을 더함: $\left(x+\dfrac b{2a}\right)^2=\dfrac{b^2-4ac}{4a^2}$</p>
<p>제곱근을 취함: $x+\dfrac b{2a}=\pm\dfrac{\sqrt{b^2-4ac}}{2a}$ → $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$</p>
<p>이때 근호 안의 $b^2-4ac$ 가 근의 성질을 결정하므로 이것에 이름을 붙인 게 <strong>판별식</strong>입니다.</p>
</div>

<div class="def"><strong class="label">판별식 $D=b^2-4ac$</strong>
<p>계수가 실수일 때 다음이 성립합니다.</p>
<ul>
<li>$D\gt0$ : 서로 다른 두 <strong>실근</strong></li>
<li>$D=0$ : <strong>중근</strong> (같은 실근 두 개, $x=-\frac{b}{2a}$)</li>
<li>$D\lt0$ : 서로 다른 두 <strong>허근</strong> (서로 켤레)</li>
</ul>
<p>$D\ge0$ 이면 실근을 가진다고 표현해요. 특히 $D$ 가 <strong>완전제곱수</strong>이면(계수가 유리수일 때) 근이 유리수라서 인수분해가 됩니다.</p>
</div>

<div class="def"><strong class="label">이차함수와의 연결</strong>
<p>$y=ax^2+bx+c$ 의 그래프가 $x$ 축과 만나는 점의 $x$ 좌표가 곧 $ax^2+bx+c=0$ 의 실근입니다.</p>
<ul>
<li>$D\gt0$ : $x$ 축과 서로 다른 두 점에서 만남</li>
<li>$D=0$ : $x$ 축에 접함 (한 점)</li>
<li>$D\lt0$ : $x$ 축과 만나지 않음</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (인수분해)</strong>
<p class="exq">$x^2-5x+6=0$ 을 푸시오.</p>
<div class="exa">
<p>곱이 $6$, 합이 $-5$ 인 두 수는 $-2,-3$ 이므로 $(x-2)(x-3)=0$.</p>
<p>(곱이 0이면 둘 중 하나는 0) → $x=2$ 또는 $x=3$.</p>
<p><strong>답: $x=2$ 또는 $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (근의 공식)</strong>
<p class="exq">$2x^2+3x-1=0$ 을 푸시오.</p>
<div class="exa">
<p>$a=2,\ b=3,\ c=-1$ 이므로 $D=9-4\cdot2\cdot(-1)=9+8=17$.</p>
<p>$x=\dfrac{-3\pm\sqrt{17}}{4}$</p>
<p><strong>답: $x=\dfrac{-3\pm\sqrt{17}}{4}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (허근)</strong>
<p class="exq">$x^2-6x+13=0$ 을 푸시오.</p>
<div class="exa">
<p>$b=-6$ 이 짝수이므로 $b'=-3$. $x=3\pm\sqrt{9-13}=3\pm\sqrt{-4}=3\pm2i$.</p>
<p><strong>답: $x=3\pm2i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (근의 종류 판별)</strong>
<p class="exq">다음 이차방정식의 근을 판별하시오. (1) $x^2-4x+4=0$ (2) $3x^2-2x+1=0$ (3) $x^2-x-1=0$</p>
<div class="exa">
<p>(1) $D=16-16=0$ → 중근 ($x=2$)</p>
<p>(2) $D=4-12=-8\lt0$ → 서로 다른 두 허근</p>
<p>(3) $D=1+4=5\gt0$ → 서로 다른 두 실근</p>
<p><strong>답: (1) 중근 (2) 허근 (3) 서로 다른 두 실근</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (중근 조건)</strong>
<p class="exq">$x^2+kx+k+3=0$ 이 중근을 갖도록 하는 실수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>중근 조건은 $D=0$: $k^2-4(k+3)=0$ → $k^2-4k-12=0$ → $(k-6)(k+2)=0$.</p>
<p>$k=6$ 일 때 $x^2+6x+9=(x+3)^2$, $k=-2$ 일 때 $x^2-2x+1=(x-1)^2$ 로 모두 중근입니다.</p>
<p><strong>답: $k=6$ 또는 $k=-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (근의 개수 조건)</strong>
<p class="exq">$x^2-2x+k=0$ 이 서로 다른 두 실근을 가질 때 $k$ 의 범위를 구하시오. 또 이차함수 $y=x^2-2x+k$ 의 그래프가 $x$ 축과 만나지 않을 때의 $k$ 범위는?</p>
<div class="exa">
<p>$D/4=b'^2-ac=1-k$.</p>
<p>서로 다른 두 실근: $1-k\gt0$ → $k\lt1$.</p>
<p>$x$ 축과 만나지 않음: $D\lt0$ → $1-k\lt0$ → $k\gt1$.</p>
<p><strong>답: $k\lt1$ ; $k\gt1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (복소수 근이 주어진 경우)</strong>
<p class="exq">실수 $p,q$ 에 대하여 $x^2+px+q=0$ 의 한 근이 $2+i$ 일 때 $p+q$ 의 값을 구하시오.</p>
<div class="exa">
<p>계수가 실수이므로 켤레인 $2-i$ 도 근입니다. (허근은 켤레끼리 짝으로 나옵니다)</p>
<p>두 근의 합 $=4=-p$ → $p=-4$. 두 근의 곱 $=(2+i)(2-i)=5=q$.</p>
<p>$p+q=-4+5=1$</p>
<p><strong>답: $1$</strong></p>
<p>(다른 풀이: $2+i$ 를 대입 → $(3+4i)+p(2+i)+q=0$ → $(3+2p+q)+(4+p)i=0$ → $p=-4,\ q=5$)</p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x^2$ 의 계수에 문자가 있을 때 "이차방정식이다"라는 조건이 없으면 $a=0$ (일차) 인 경우도 따로 살펴야 합니다.</li>
<li>"서로 다른 두 실근"은 $D\gt0$, "실근을 가진다"는 $D\ge0$ — 등호 포함 여부를 문제의 말에 맞추세요.</li>
<li>근의 공식에서 $-b$ 의 부호: $b=-6$ 이면 $-b=+6$.</li>
<li>$\pm$ 을 쓰고 약분할 때는 분자 전체를 나눠야 합니다. $\dfrac{4\pm2\sqrt3}{2}=2\pm\sqrt3$ (✕: $4\pm\sqrt3$)</li>
<li><strong>판별식은 계수가 실수일 때만</strong> 근의 종류 판정에 쓸 수 있어요. 계수에 $i$ 가 있으면 사용할 수 없습니다.</li>
<li>중근은 "근이 하나"가 아니라 "같은 근 두 개"입니다.</li>
</ul>
</div>`,
        tip: r`
<p>$b$ 가 짝수이면 <strong>$b'=b/2$</strong> 를 쓰는 공식이 계산이 훨씬 빠릅니다.</p>
<div class="formula">$$x=\frac{-b'\pm\sqrt{b'^2-ac}}{a},\qquad \frac D4=b'^2-ac$$</div>
<p>예: $x^2-6x+4=0$ 은 $b'=-3$ 이므로 $x=3\pm\sqrt{9-4}=3\pm\sqrt5$.</p>
<p>근의 공식에 대입하기 전에 <strong>먼저 인수분해가 되는지</strong> 확인하는 습관을 들이세요. ($x^2-5x+6$ 은 곱 6, 합 $-5$ 인 수를 찾으면 끝)</p>
<ul>
<li>$a+b+c=0$ 이면 $x=1$ 이 근, $a-b+c=0$ 이면 $x=-1$ 이 근입니다. ($3x^2-5x+2=0$ → $a+b+c=0$ 이므로 $x=1$, 다른 근은 $\frac ca=\frac23$)</li>
<li>분수·소수 계수는 양변에 공통분모(10, 100 등)를 곱해 <strong>정수 계수</strong>로 먼저 바꾸세요.</li>
<li>$k$ 가 들어간 문제는 <strong>$D$ 를 $k$ 에 대한 식</strong>으로 만들면 곧바로 부등식·방정식이 됩니다.</li>
</ul>`
      },

      /* ───────── 3. 근과 계수의 관계 ───────── */
      {
        title: '근과 계수의 관계',
        body: r`
<p class="lead-line">두 근을 직접 구하지 않아도, 계수만 보면 "두 근의 합과 곱"을 바로 알 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>이차방정식 $ax^2+bx+c=0$ 의 두 근을 $\alpha,\beta$ 라 하면 <strong>두 근의 합</strong>과 <strong>두 근의 곱</strong>은 계수로 결정됩니다. 이 관계를 <strong>근과 계수의 관계</strong>라고 해요.</p>
</div>

<div class="formula">
$$\alpha+\beta=-\frac ba,\qquad \alpha\beta=\frac ca$$
$$\text{두 수 }\alpha,\beta\text{ 를 근으로 하고 }x^2\text{의 계수가 }1\text{인 방정식: } x^2-(\alpha+\beta)x+\alpha\beta=0$$
</div>

<div class="why"><strong class="label">왜 성립할까?</strong>
<p>두 근이 $\alpha,\beta$ 이면 $ax^2+bx+c=a(x-\alpha)(x-\beta)$ 로 인수분해됩니다. 오른쪽을 전개하면</p>
<p>$$a\{x^2-(\alpha+\beta)x+\alpha\beta\}=ax^2-a(\alpha+\beta)x+a\alpha\beta$$</p>
<p>왼쪽과 계수를 비교하면 $b=-a(\alpha+\beta)$, $c=a\alpha\beta$ 이므로 위 공식이 나옵니다.</p>
<p>(근의 공식으로도 확인: $\frac{-b+\sqrt D}{2a}+\frac{-b-\sqrt D}{2a}=-\frac ba$)</p>
</div>

<div class="def"><strong class="label">합과 곱으로 바꾸는 변형 공식</strong>
<div class="formula">
$$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$$
$$\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$$
$$(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta$$
$$\frac1\alpha+\frac1\beta=\frac{\alpha+\beta}{\alpha\beta},\qquad \frac\alpha\beta+\frac\beta\alpha=\frac{\alpha^2+\beta^2}{\alpha\beta}$$
</div>
<p>식이 <strong>$\alpha,\beta$ 에 대해 대칭</strong>(서로 바꿔도 같은 식)이면 반드시 합과 곱만으로 나타낼 수 있습니다.</p>
</div>

<div class="def"><strong class="label">두 근의 부호 판정</strong>
<p>실근을 가지려면 $D\ge0$ 이고, 합·곱의 부호로 근의 부호를 알 수 있어요.</p>
<ul>
<li>두 근이 모두 양수: $D\ge0,\ \alpha+\beta\gt0,\ \alpha\beta\gt0$</li>
<li>두 근이 모두 음수: $D\ge0,\ \alpha+\beta\lt0,\ \alpha\beta\gt0$</li>
<li>두 근이 서로 다른 부호: $\alpha\beta\lt0$ (이때 $D$ 는 자동으로 양수)</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$2x^2-6x+3=0$ 의 두 근의 합과 곱을 구하시오.</p>
<div class="exa">
<p>$a=2,\ b=-6,\ c=3$.</p>
<p>합 $=-\dfrac ba=-\dfrac{-6}{2}=3$, 곱 $=\dfrac ca=\dfrac32$.</p>
<p><strong>답: 합 $3$, 곱 $\dfrac32$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (대칭식의 값)</strong>
<p class="exq">$x^2-5x+3=0$ 의 두 근을 $\alpha,\beta$ 라 할 때 (1) $\alpha^2+\beta^2$ (2) $\dfrac1\alpha+\dfrac1\beta$ (3) $(\alpha-\beta)^2$ (4) $\alpha^3+\beta^3$ 을 구하시오.</p>
<div class="exa">
<p>먼저 $\alpha+\beta=5,\ \alpha\beta=3$.</p>
<p>(1) $25-2\cdot3=19$</p>
<p>(2) $\dfrac{\alpha+\beta}{\alpha\beta}=\dfrac53$</p>
<p>(3) $25-4\cdot3=13$</p>
<p>(4) $5^3-3\cdot3\cdot5=125-45=80$</p>
<p><strong>답: (1) $19$ (2) $\dfrac53$ (3) $13$ (4) $80$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (방정식 만들기)</strong>
<p class="exq">두 수 $2,\ -5$ 를 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.</p>
<div class="exa">
<p>합 $=2+(-5)=-3$, 곱 $=2\cdot(-5)=-10$.</p>
<p>$x^2-(\text{합})x+(\text{곱})=x^2-(-3)x+(-10)=x^2+3x-10$.</p>
<p><strong>답: $x^2+3x-10=0$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (무리수 근)</strong>
<p class="exq">$1+\sqrt2,\ 1-\sqrt2$ 를 두 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.</p>
<div class="exa">
<p>합 $=2$. 곱 $=(1+\sqrt2)(1-\sqrt2)=1-2=-1$.</p>
<p><strong>답: $x^2-2x-1=0$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (새로운 두 근을 가진 방정식)</strong>
<p class="exq">$x^2-3x+1=0$ 의 두 근을 $\alpha,\beta$ 라 할 때 (1) $\alpha+1,\ \beta+1$ (2) $\alpha^2,\ \beta^2$ 을 두 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.</p>
<div class="exa">
<p>$\alpha+\beta=3,\ \alpha\beta=1$.</p>
<p>(1) 새 합 $=(\alpha+1)+(\beta+1)=3+2=5$. 새 곱 $=(\alpha+1)(\beta+1)=\alpha\beta+(\alpha+\beta)+1=1+3+1=5$ → $x^2-5x+5=0$.</p>
<p>(2) 새 합 $=\alpha^2+\beta^2=9-2=7$. 새 곱 $=\alpha^2\beta^2=(\alpha\beta)^2=1$ → $x^2-7x+1=0$.</p>
<p><strong>답: (1) $x^2-5x+5=0$ (2) $x^2-7x+1=0$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (근의 비가 주어진 경우)</strong>
<p class="exq">$x^2-6x+k=0$ 의 두 근의 비가 $1:2$ 일 때 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>두 근을 $m,\ 2m$ 이라 두면 합 $3m=6$ → $m=2$. 두 근은 $2,\ 4$.</p>
<p>곱 $k=2\cdot4=8$.</p>
<p><strong>답: $k=8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (한 근이 허수)</strong>
<p class="exq">실수 계수 이차방정식 $x^2+px+q=0$ 의 한 근이 $1+2i$ 일 때 $p,q$ 를 구하시오.</p>
<div class="exa">
<p>다른 한 근은 켤레 $1-2i$. 합 $=2=-p$ → $p=-2$. 곱 $=(1+2i)(1-2i)=1+4=5=q$.</p>
<p><strong>답: $p=-2,\ q=5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (두 근이 모두 양수)</strong>
<p class="exq">$x^2-4x+k=0$ 이 서로 같거나 다른 두 양의 실근을 가질 때 $k$ 의 범위를 구하시오.</p>
<div class="exa">
<p>$D/4=4-k\ge0$ → $k\le4$.</p>
<p>합 $=4\gt0$ (항상 성립). 곱 $=k\gt0$.</p>
<p><strong>답: $0\lt k\le4$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>합의 부호: $\alpha+\beta=-\dfrac ba$ 에서 마이너스를 빼먹기 쉬워요. 곱은 $+\dfrac ca$ 입니다.</li>
<li>$x^2$ 의 계수가 $1$ 이 아닐 때는 $a$ 로 나누는 것을 잊지 마세요. ($2x^2-6x+3$ 의 곱은 $3$ 이 아니라 $\frac32$)</li>
<li>방정식을 만들 때 $x^2-(\text{합})x+(\text{곱})$ — 합 앞의 마이너스 주의.</li>
<li>합·곱 공식은 <strong>허근이어도</strong> 그대로 성립하지만, $\alpha^2+\beta^2\ge0$ 같은 실수 성질은 허근에서는 쓸 수 없어요.</li>
<li>두 근이 모두 양수라면서 $D\ge0$ 조건을 빠뜨리는 경우가 많습니다.</li>
</ul>
</div>`,
        tip: r`
<p>$\alpha^2+\beta^2$, $\dfrac1\alpha+\dfrac1\beta$ 같은 식은 모두 <strong>합과 곱으로 바꿔서</strong> 풉니다. 근을 직접 구해 대입하면 계산이 복잡하고 실수하기 쉬워요.</p>
<ul>
<li>$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$</li>
<li>$\dfrac1\alpha+\dfrac1\beta=\dfrac{\alpha+\beta}{\alpha\beta}$</li>
<li>$(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta$</li>
<li>$\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$</li>
</ul>
<p>계수가 모두 실수인 방정식에서 한 근이 $p+qi$ 이면 <strong>켤레 $p-qi$ 도 근</strong>입니다. 이때 합 $=2p$, 곱 $=p^2+q^2$ 로 바로 정리돼요.</p>
<p>"새로운 두 근을 가진 방정식" 문제는 항상 <strong>① 원래 합·곱 구하기 → ② 새 합·곱 구하기 → ③ $x^2-(\text{새 합})x+(\text{새 곱})$</strong> 의 3단계로 풉니다.</p>
<p>두 근이 정수이고 합·곱이 주어지면 <strong>곱의 약수 쌍 중 합이 맞는 것</strong>을 찾으면 암산으로 끝나요.</p>`
      },

      /* ───────── 4. 이차부등식 ───────── */
      {
        title: '이차부등식',
        body: r`
<p class="lead-line">이차부등식은 "이차함수 그래프가 $x$ 축 위에 있는 구간 / 아래에 있는 구간"을 찾는 문제예요. 그래프를 그리면 외울 게 없습니다.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>이차부등식</strong>은 $ax^2+bx+c\gt0$ ($\ge0,\lt0,\le0$ 도 포함, $a\ne0$) 꼴의 부등식입니다. 부등식을 만족하는 $x$ 의 범위가 <strong>해</strong>예요.</p>
<p>핵심 아이디어: $y=ax^2+bx+c$ 의 그래프를 그려서</p>
<ul>
<li>$\gt0$ 의 해 → 그래프가 $x$ 축보다 <strong>위</strong>에 있는 $x$ 의 범위</li>
<li>$\lt0$ 의 해 → 그래프가 $x$ 축보다 <strong>아래</strong>에 있는 $x$ 의 범위</li>
</ul>
<p>먼저 $a\gt0$ 이 되도록 양변에 $-1$ 을 곱해(부등호 방향 반대!) 정리하면 편합니다.</p>
</div>

<div class="formula">
$$\alpha\lt\beta\ \text{일 때}\quad (x-\alpha)(x-\beta)\lt0 \iff \alpha\lt x\lt\beta$$
$$(x-\alpha)(x-\beta)\gt0 \iff x\lt\alpha\ \text{또는}\ x\gt\beta$$
</div>
<p>등호가 있는 경우($\le,\ \ge$)는 $x=\alpha,\ \beta$ 도 해에 포함합니다.</p>

<div class="def"><strong class="label">판별식에 따른 해 ($a\gt0$ 일 때)</strong>
<table>
<tr><th></th><th>$D\gt0$ (두 근 $\alpha\lt\beta$)</th><th>$D=0$ (중근 $\alpha$)</th><th>$D\lt0$</th></tr>
<tr><td>$ax^2+bx+c\gt0$</td><td>$x\lt\alpha$ 또는 $x\gt\beta$</td><td>$x\ne\alpha$ 인 모든 실수</td><td>모든 실수</td></tr>
<tr><td>$ax^2+bx+c\ge0$</td><td>$x\le\alpha$ 또는 $x\ge\beta$</td><td>모든 실수</td><td>모든 실수</td></tr>
<tr><td>$ax^2+bx+c\lt0$</td><td>$\alpha\lt x\lt\beta$</td><td>해 없음</td><td>해 없음</td></tr>
<tr><td>$ax^2+bx+c\le0$</td><td>$\alpha\le x\le\beta$</td><td>$x=\alpha$</td><td>해 없음</td></tr>
</table>
</div>

<div class="def"><strong class="label">항상 성립할 조건</strong>
<ul>
<li>모든 실수 $x$ 에 대하여 $ax^2+bx+c\gt0$ → $a\gt0$ <strong>이고</strong> $D\lt0$</li>
<li>모든 실수 $x$ 에 대하여 $ax^2+bx+c\ge0$ → $a\gt0$ 이고 $D\le0$</li>
<li>모든 실수 $x$ 에 대하여 $ax^2+bx+c\lt0$ → $a\lt0$ 이고 $D\lt0$</li>
<li>해가 존재하지 않는다 ($ax^2+bx+c\lt0$ 이 해가 없다) → 모든 $x$ 에서 $ax^2+bx+c\ge0$ 과 같으므로 $a\gt0,\ D\le0$</li>
</ul>
<p>$x^2$ 의 계수에 문자가 있으면 $a=0$ 인 경우(일차식, 상수)도 따로 확인하세요.</p>
</div>

<div class="def"><strong class="label">해가 주어진 부등식 거꾸로 만들기</strong>
<p>해가 $\alpha\lt x\lt\beta$ 이고 $x^2$ 의 계수가 $a\gt0$ 이면 부등식은 $a(x-\alpha)(x-\beta)\lt0$. 해가 $x\lt\alpha$ 또는 $x\gt\beta$ 이면 $a(x-\alpha)(x-\beta)\gt0$ ($a\gt0$).</p>
<p>해가 "두 근 사이"인 $\gt0$ 꼴이면 $a\lt0$ 입니다. 부등호 방향과 해의 모양으로 $a$ 의 부호부터 결정하세요.</p>
</div>

<div class="def"><strong class="label">연립이차부등식</strong>
<p>각 부등식의 해를 구한 뒤 <strong>수직선에서 공통부분</strong>을 찾습니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$x^2-x-6\lt0$ 의 해를 구하시오.</p>
<div class="exa">
<p>인수분해: $(x-3)(x+2)\lt0$. 두 근은 $-2,\ 3$.</p>
<p>아래로 볼록한 포물선이 $x$ 축 <strong>아래</strong>에 있는 구간 = 두 근 사이.</p>
<p><strong>답: $-2\lt x\lt3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$x^2-4x+3\ge0$ 의 해를 구하시오.</p>
<div class="exa">
<p>$(x-1)(x-3)\ge0$. 근은 $1,\ 3$. $x$ 축 위(또는 접함) = 바깥쪽, 등호 포함.</p>
<p><strong>답: $x\le1$ 또는 $x\ge3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 ($x^2$ 의 계수가 음수)</strong>
<p class="exq">$-x^2+2x+3\gt0$ 의 해를 구하시오.</p>
<div class="exa">
<p>양변에 $-1$ 을 곱하면 부등호가 바뀝니다: $x^2-2x-3\lt0$.</p>
<p>$(x-3)(x+1)\lt0$ → $-1\lt x\lt3$.</p>
<p><strong>답: $-1\lt x\lt3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (중근)</strong>
<p class="exq">$x^2-4x+4$ 에 대하여 $\gt0,\ \ge0,\ \lt0,\ \le0$ 의 해를 각각 구하시오.</p>
<div class="exa">
<p>$x^2-4x+4=(x-2)^2\ge0$ 이고 $x=2$ 일 때만 $0$.</p>
<p>$\gt0$: $x\ne2$인 모든 실수 / $\ge0$: 모든 실수 / $\lt0$: 해 없음 / $\le0$: $x=2$</p>
<p><strong>답: 위와 같음</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 ($D\lt0$)</strong>
<p class="exq">$x^2+2x+5\gt0$ 의 해를 구하시오.</p>
<div class="exa">
<p>$D/4=1-5=-4\lt0$ 이고 $a=1\gt0$ → 그래프가 $x$ 축 위에만 있습니다. (또는 $(x+1)^2+4\gt0$)</p>
<p><strong>답: 모든 실수</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (해가 주어진 경우)</strong>
<p class="exq">$x^2+px+q\lt0$ 의 해가 $-1\lt x\lt3$ 일 때 $p+q$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2$ 의 계수가 $1$ 이므로 $(x+1)(x-3)\lt0$, 즉 $x^2-2x-3\lt0$.</p>
<p>$p=-2,\ q=-3$ → $p+q=-5$.</p>
<p><strong>답: $-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (해가 주어지고 $x^2$ 계수가 음수)</strong>
<p class="exq">$-x^2+ax+b\gt0$ 의 해가 $-1\lt x\lt4$ 일 때 $a+b$ 의 값을 구하시오.</p>
<div class="exa">
<p>해가 $-1\lt x\lt4$ 인 $x^2$ 계수 $1$ 의 부등식은 $(x+1)(x-4)\lt0$, 즉 $x^2-3x-4\lt0$.</p>
<p>양변에 $-1$ 을 곱하면 $-x^2+3x+4\gt0$ → $a=3,\ b=4$.</p>
<p><strong>답: $a+b=7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (항상 성립)</strong>
<p class="exq">모든 실수 $x$ 에 대하여 $x^2-2kx+k+2\gt0$ 이 성립하도록 하는 $k$ 의 범위를 구하시오.</p>
<div class="exa">
<p>$a=1\gt0$ 이므로 $D\lt0$ 이면 됩니다. $D/4=k^2-(k+2)\lt0$.</p>
<p>$k^2-k-2\lt0$ → $(k-2)(k+1)\lt0$ → $-1\lt k\lt2$.</p>
<p><strong>답: $-1\lt k\lt2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (연립부등식)</strong>
<p class="exq">$\begin{cases}x^2-x-6\lt0\\ x^2-4\gt0\end{cases}$ 의 해를 구하시오.</p>
<div class="exa">
<p>첫째: $(x-3)(x+2)\lt0$ → $-2\lt x\lt3$.</p>
<p>둘째: $(x-2)(x+2)\gt0$ → $x\lt-2$ 또는 $x\gt2$.</p>
<p>수직선에서 겹치는 부분: $2\lt x\lt3$.</p>
<p><strong>답: $2\lt x\lt3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x^2$ 의 계수가 음수일 때 그대로 "아래로 볼록"이라 생각하고 해를 읽는 실수. 반드시 $a\gt0$ 로 바꾸거나 그래프의 모양을 확인하세요.</li>
<li>$-1$ 을 곱할 때 <strong>부등호 방향</strong>을 바꾸지 않는 실수.</li>
<li>$\lt0$ 의 답을 "$x\lt\alpha$ 또는 $x\gt\beta$" 로 쓰는 등 부호와 구간의 대응을 반대로 외우는 것. 그래프로 확인하세요.</li>
<li>"또는" 과 "이고(사이)" 를 혼동: 바깥쪽은 <strong>$x\lt\alpha$ 또는 $x\gt\beta$</strong> 이지 $\beta\lt x\lt\alpha$ 같은 식으로 묶을 수 없습니다.</li>
<li>항상 성립 조건에서 $D\lt0$ 만 쓰고 $a\gt0$ 을 빠뜨리는 실수.</li>
<li>연립부등식에서 두 해를 합쳐서(또는) 쓰는 실수 — 공통부분이어야 합니다.</li>
</ul>
</div>`,
        tip: r`
<p>외울 필요 없이 <strong>"아래로 볼록한 포물선을 그린다"</strong> 하나면 됩니다.</p>
<p>$\lt0$ 이면 그래프가 $x$ 축 <strong>아래</strong>인 구간(두 근 사이), $\gt0$ 이면 <strong>위</strong>인 구간(바깥쪽)입니다. 부호가 헷갈리면 그래프를 5초만 그려 보세요.</p>
<ul>
<li>$x^2$ 의 계수가 음수이면 <strong>먼저 $-1$ 을 곱해</strong> 계수를 양수로 만들고(부등호 반대) 시작하세요.</li>
<li>두 근 사이 = "$\lt$ 한 방향", 바깥 = "$\gt$ 한 방향": $(x-\alpha)(x-\beta)$ 에서 $\lt$ 면 한 구간, $\gt$ 면 두 구간.</li>
<li>해가 $\alpha\le x\le\beta$ 인 부등식 → $(x-\alpha)(x-\beta)\le0$ 으로 바로 만들 수 있어요.</li>
<li>항상 성립 문제는 <strong>$a$ 의 부호 + $D$ 의 부호</strong> 두 가지만 확인하면 끝입니다. 문제의 $\gt$ 가 $\ge$ 이면 $D\le0$ (등호 포함).</li>
<li>인수분해가 안 되면 $D$ 로 먼저 근의 유무를 체크하세요. $D\lt0$ 이면 곧바로 "모든 실수" 또는 "해 없음".</li>
</ul>`
      },

      /* ───────── 5. 이차방정식과 이차함수의 관계 ───────── */
      {
        title: '이차방정식과 이차함수의 관계',
        body: r`
<p class="lead-line">이차함수의 그래프와 $x$ 축(또는 직선)의 위치 관계는 이차방정식의 판별식으로 결정돼요.</p>

<div class="def"><strong class="label">개념</strong>
<p>이차함수 $y=ax^2+bx+c$ 의 그래프가 $x$ 축과 만나는 점의 $x$ 좌표는 이차방정식 $ax^2+bx+c=0$ 의 실근입니다. 그래서 $D=b^2-4ac$ 의 부호가 그래프와 $x$ 축의 위치 관계를 정해요.</p>
<ul>
<li>$D\gt0$ : 서로 다른 두 점에서 만난다</li>
<li>$D=0$ : 한 점에서 만난다 (<strong>접한다</strong>)</li>
<li>$D\lt0$ : 만나지 않는다</li>
</ul>
</div>

<div class="def"><strong class="label">이차함수와 직선의 위치 관계</strong>
<p>$y=ax^2+bx+c$ 와 $y=mx+n$ 의 교점의 $x$ 좌표는 $ax^2+bx+c=mx+n$, 즉 $ax^2+(b-m)x+(c-n)=0$ 의 실근입니다. 이 방정식의 판별식 $D$ 로 판단합니다. (포물선과 직선이 접할 때 $D=0$)</p>
</div>

<div class="def"><strong class="label">이차함수의 최대·최소</strong>
<p>$y=a(x-p)^2+q$ 꼴(표준형)로 바꾸면 꼭짓점이 $(p,\ q)$ 입니다.</p>
<ul>
<li>$a\gt0$ : $x=p$ 에서 최솟값 $q$ (최댓값 없음)</li>
<li>$a\lt0$ : $x=p$ 에서 최댓값 $q$ (최솟값 없음)</li>
</ul>
<p>$x$ 의 범위가 정해진 경우(예: $m\le x\le n$)에는 <strong>꼭짓점이 구간 안에 있는지</strong> 확인하고, 구간의 양 끝값과 꼭짓점 값을 비교해 최대·최소를 정합니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$y=x^2-4x+k$ 의 그래프가 $x$ 축과 서로 다른 두 점에서 만나도록 하는 $k$ 의 범위를 구하시오.</p>
<div class="exa">
<p>$D/4=4-k\gt0$ → $k\lt4$.</p>
<p><strong>답: $k\lt4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (포물선과 직선)</strong>
<p class="exq">$y=x^2-2x+3$ 과 $y=2x+k$ 의 위치 관계를 $k$ 의 값에 따라 구하시오.</p>
<div class="exa">
<p>$x^2-2x+3=2x+k$ → $x^2-4x+(3-k)=0$. $D/4=4-(3-k)=1+k$.</p>
<p>$D\gt0$ ($k\gt-1$): 서로 다른 두 점에서 만남</p>
<p>$D=0$ ($k=-1$): 접함</p>
<p>$D\lt0$ ($k\lt-1$): 만나지 않음</p>
<p><strong>답: 위와 같음</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (최댓값·최솟값)</strong>
<p class="exq">$y=x^2-4x+1$ 의 최솟값을 구하고, $0\le x\le3$ 과 $3\le x\le5$ 에서의 최댓값·최솟값을 각각 구하시오.</p>
<div class="exa">
<p>$y=(x-2)^2-3$, 꼭짓점 $(2,\ -3)$. 전체 구간에서 최솟값은 $-3$.</p>
<p>$0\le x\le3$ : 꼭짓점($x=2$)이 구간 안. $y(0)=1,\ y(3)=-2,\ y(2)=-3$ → 최댓값 $1$, 최솟값 $-3$.</p>
<p>$3\le x\le5$ : 꼭짓점이 구간 밖(왼쪽). 이 구간에서 함수는 증가. $y(3)=-2,\ y(5)=6$ → 최솟값 $-2$, 최댓값 $6$.</p>
<p><strong>답: 최솟값 $-3$ ; (1) 최대 $1$, 최소 $-3$ (2) 최대 $6$, 최소 $-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$y=-x^2+2x+3$ 의 최댓값과 그때의 $x$ 를 구하시오.</p>
<div class="exa">
<p>$y=-(x^2-2x)+3=-(x-1)^2+1+3=-(x-1)^2+4$.</p>
<p>위로 볼록하므로 $x=1$ 에서 최댓값 $4$.</p>
<p><strong>답: $x=1$ 일 때 최댓값 $4$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>구간이 주어졌는데 꼭짓점의 값을 무조건 최대·최소로 쓰는 실수. 꼭짓점이 구간 밖이면 양 끝값만 비교합니다.</li>
<li>표준형 변환에서 $x^2$ 계수로 묶은 뒤 상수를 보정하지 않는 실수. ($-(x-1)^2+4$ 의 $+4$ 에 주의)</li>
<li>직선과 접하는 조건은 연립한 방정식의 $D=0$ — 그래프를 그린 눈대중으로 판단하지 마세요.</li>
</ul>
</div>`,
        tip: r`
<p>이차방정식 문제는 <strong>"그래프로 번역"</strong>하면 쉬워집니다. 실근 = $x$ 절편, 허근 = 그래프가 $x$ 축 위(또는 아래)에 떠 있음.</p>
<ul>
<li>꼭짓점 $x$ 좌표는 $-\dfrac b{2a}$ 로 바로 구합니다.</li>
<li>최솟값(또는 최댓값) $=-\dfrac{D}{4a}$ 도 외워 두면 편해요. ($y=x^2-4x+1$: $-\frac{16-4}{4}=-3$ ✓)</li>
<li>구간 최대·최소는 <strong>"구간 끝 두 값 + (구간 안이면) 꼭짓점"</strong> 세 후보 중에서 고르면 끝.</li>
</ul>`
      },

      /* ───────── 6. 삼차·사차방정식 ───────── */
      {
        title: '삼차방정식과 사차방정식',
        body: r`
<p class="lead-line">차수가 높아도 방법은 같아요. 인수분해(인수정리·조립제법)와 치환으로 이차 이하로 낮춰서 풉니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>$x$ 에 대한 삼차식, 사차식이 $0$ 인 방정식을 각각 <strong>삼차방정식</strong>, <strong>사차방정식</strong>이라 합니다. 이를 <strong>고차방정식</strong>이라 하고, 복소수 범위에서 $n$ 차방정식은 (중근을 겹쳐서 세면) 항상 $n$ 개의 근을 갖습니다.</p>
<p>풀이의 큰 흐름: <strong>인수분해해서 $A\cdot B=0$ 꼴로 만들기</strong>. 곱이 $0$ 이면 어느 한 인수가 $0$ 이어야 하니까요.</p>
</div>

<div class="def"><strong class="label">풀이 방법 4가지</strong>
<ol>
<li><strong>공통인수·공식</strong>: 곱셈공식, 묶기 ($x^3-1=(x-1)(x^2+x+1)$)</li>
<li><strong>인수정리 + 조립제법</strong>: 상수항의 약수를 대입해 $f(a)=0$ 인 $a$ 를 찾고 $(x-a)$ 로 나눔</li>
<li><strong>치환</strong>: 공통 부분을 $t$ 로 바꿈 ($x^2=t$, $x^2+x=t$ 등)</li>
<li><strong>복이차식</strong>: $x^4+ax^2+b=0$ 은 $x^2=X$ 로 두고 이차방정식 풀이</li>
</ol>
</div>

<div class="def"><strong class="label">삼차방정식의 근과 계수의 관계</strong>
<p>$ax^3+bx^2+cx+d=0$ 의 세 근을 $\alpha,\beta,\gamma$ 라 하면</p>
<div class="formula">
$$\alpha+\beta+\gamma=-\frac ba,\quad \alpha\beta+\beta\gamma+\gamma\alpha=\frac ca,\quad \alpha\beta\gamma=-\frac da$$
</div>
</div>

<div class="def"><strong class="label">$x^3=1$ 의 허근 $\omega$ (오메가)</strong>
<p>$x^3-1=(x-1)(x^2+x+1)=0$ 이므로 $x^2+x+1=0$ 의 한 허근을 $\omega$ 라 하면:</p>
<div class="formula">
$$\omega^3=1,\qquad \omega^2+\omega+1=0,\qquad \omega+\bar\omega=-1,\quad \omega\bar\omega=1,\quad \bar\omega=\omega^2$$
</div>
<p>$\omega$ 의 거듭제곱은 $3$ 개씩 반복: $\omega,\ \omega^2,\ 1,\ \omega,\ \omega^2,\ 1,\ \cdots$ 이고 $1+\omega+\omega^2=0$.</p>
<div class="why"><strong class="label">왜 $\omega^3=1$ 일까?</strong>
<p>$\omega$ 는 $x^3-1=0$ 의 근이니까 $\omega^3=1$ 이고, $x\ne1$ 이므로 $(x-1)$ 쪽이 아니라 $x^2+x+1=0$ 쪽에서 $\omega^2+\omega+1=0$ 이 나옵니다.</p>
</div>
</div>

<div class="ex"><strong class="label">예시 1 (묶어서 인수분해)</strong>
<p class="exq">$x^3-x^2-4x+4=0$ 을 푸시오.</p>
<div class="exa">
<p>앞 두 항, 뒤 두 항을 묶습니다: $x^2(x-1)-4(x-1)=(x-1)(x^2-4)=(x-1)(x-2)(x+2)$.</p>
<p><strong>답: $x=1,\ 2,\ -2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (인수정리)</strong>
<p class="exq">$x^3-3x^2+x+1=0$ 을 푸시오.</p>
<div class="exa">
<p>상수항 $1$ 의 약수 $\pm1$ 을 대입: $f(1)=1-3+1+1=0$ → $(x-1)$ 이 인수.</p>
<p>조립제법(계수 $1,-3,1,1$, $k=1$): 몫의 계수 $1,\ -2,\ -1$ → $x^2-2x-1$.</p>
<p>따라서 $(x-1)(x^2-2x-1)=0$ → $x=1$ 또는 $x=1\pm\sqrt2$.</p>
<p><strong>답: $x=1,\ 1+\sqrt2,\ 1-\sqrt2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$x^3-7x+6=0$ 을 푸시오.</p>
<div class="exa">
<p>$f(1)=1-7+6=0$ → $(x-1)$ 이 인수. 조립제법: $x^3+0x^2-7x+6$ 의 계수 $1,0,-7,6$ → 몫 $1,\ 1,\ -6$ → $x^2+x-6=(x+3)(x-2)$.</p>
<p><strong>답: $x=1,\ 2,\ -3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (복이차방정식)</strong>
<p class="exq">$x^4-5x^2+4=0$ 과 $x^4+x^2-6=0$ 을 푸시오.</p>
<div class="exa">
<p>(1) $x^2=X$ 로 두면 $X^2-5X+4=(X-1)(X-4)=0$ → $x^2=1$ 또는 $x^2=4$ → $x=\pm1,\ \pm2$.</p>
<p>(2) $X^2+X-6=(X+3)(X-2)=0$ → $x^2=2$ 또는 $x^2=-3$ → $x=\pm\sqrt2$ 또는 $x=\pm\sqrt3\,i$.</p>
<p><strong>답: (1) $\pm1,\ \pm2$ (2) $\pm\sqrt2,\ \pm\sqrt3\,i$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (치환)</strong>
<p class="exq">$(x^2+x)^2-8(x^2+x)+12=0$ 을 푸시오.</p>
<div class="exa">
<p>$x^2+x=t$ 로 치환: $t^2-8t+12=(t-2)(t-6)=0$ → $t=2$ 또는 $t=6$.</p>
<p>$x^2+x=2$ → $x^2+x-2=(x+2)(x-1)=0$ → $x=-2,\ 1$.</p>
<p>$x^2+x=6$ → $x^2+x-6=(x+3)(x-2)=0$ → $x=-3,\ 2$.</p>
<p><strong>답: $x=-3,\ -2,\ 1,\ 2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (삼차방정식의 근과 계수)</strong>
<p class="exq">$x^3-2x^2+3x-5=0$ 의 세 근을 $\alpha,\beta,\gamma$ 라 할 때 $\alpha^2+\beta^2+\gamma^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\alpha+\beta+\gamma=2,\ \alpha\beta+\beta\gamma+\gamma\alpha=3$.</p>
<p>$\alpha^2+\beta^2+\gamma^2=(\alpha+\beta+\gamma)^2-2(\alpha\beta+\beta\gamma+\gamma\alpha)=4-6=-2$.</p>
<p><strong>답: $-2$</strong> (세 근 중에 허근이 있어서 제곱의 합이 음수가 될 수 있어요)</p>
</div></div>

<div class="ex"><strong class="label">예시 7 ($\omega$ 의 성질)</strong>
<p class="exq">$x^2+x+1=0$ 의 한 허근을 $\omega$ 라 할 때 (1) $\omega^{10}+\omega^5+1$ (2) $1+\omega+\omega^2+\cdots+\omega^{20}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\omega^3=1$ 이므로 지수를 $3$ 으로 나눈 나머지만 봅니다.</p>
<p>(1) $\omega^{10}=\omega^{1}=\omega$ ($10=3\cdot3+1$), $\omega^5=\omega^2$ ($5=3+2$) → $\omega+\omega^2+1=0$.</p>
<p>(2) 항이 $21$ 개이고 $3$ 개씩 묶으면 $(1+\omega+\omega^2)+\omega^3(1+\omega+\omega^2)+\cdots=0$ 이 $7$ 묶음.</p>
<p><strong>답: (1) $0$ (2) $0$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>조립제법에서 빠진 차수의 계수 $0$ 을 쓰지 않는 실수. ($x^3-7x+6$ → $1,\ 0,\ -7,\ 6$)</li>
<li>복이차식에서 $X=x^2$ 를 구한 뒤 $x$ 로 돌아가지 않고 끝내는 실수. (그리고 $x^2=-3$ 은 허수 $\pm\sqrt3 i$)</li>
<li>$x^3=1$ 에서 $x=1$ 하나만 쓰는 것. 허근 $\omega$ 두 개도 있습니다.</li>
<li>$\omega^2+\omega+1=0$ 은 허근 $\omega$ 일 때만 성립합니다. $x=1$ 이면 $1+1+1=3$ 이에요.</li>
<li>$x^2=-3$ 을 $x=\pm3i$ 로 쓰는 실수. 정확히는 $\pm\sqrt3\,i$.</li>
</ul>
</div>`,
        tip: r`
<p>인수 후보는 <strong>(상수항의 약수) / (최고차항 계수의 약수)</strong>. 최고차항 계수가 $1$ 이면 상수항의 약수 $\pm1,\pm2,\pm3,\cdots$ 만 대입해 보세요.</p>
<ul>
<li>계수의 합이 $0$ 이면 $x=1$ 이 근 ($f(1)=0$).</li>
<li>짝수차항의 합 $=$ 홀수차항의 합이면 $x=-1$ 이 근.</li>
<li>복이차식이 인수분해가 안 될 땐 $x^4+ax^2+b=(x^2+p)^2-(qx)^2$ 꼴로 만들어 보세요. (예: $x^4+4=(x^2+2)^2-4x^2=(x^2+2x+2)(x^2-2x+2)$)</li>
<li>$\omega$ 문제: 지수를 $3$ 으로 나눈 나머지로 줄이고, $1+\omega+\omega^2=0$ 으로 마무리.</li>
</ul>`
      },

      /* ───────── 7. 연립방정식 ───────── */
      {
        title: '연립방정식',
        body: r`
<p class="lead-line">미지수가 두 개인 연립방정식은 "한 문자를 없애서" 푸는 게 원칙이고, 이차식이 섞이면 대입이나 인수분해를 이용합니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>두 개 이상의 방정식을 묶은 것을 <strong>연립방정식</strong>이라 하고, 모든 식을 동시에 만족하는 $(x,\ y)$ 의 값이 <strong>해</strong>입니다.</p>
<ul>
<li><strong>일차식 + 이차식</strong>: 일차식을 한 문자에 대해 정리해 이차식에 <strong>대입</strong> → 한 문자의 이차방정식</li>
<li><strong>이차식 + 이차식</strong>: 한쪽이 인수분해되면 일차식 두 개로 나눠서 각각 풀고, 아니면 합·곱 꼴로 정리해 이차방정식을 만듭니다.</li>
<li><strong>대칭 꼴</strong> ($x+y=s,\ xy=p$): $x,y$ 는 $t^2-st+p=0$ 의 두 근입니다.</li>
</ul>
</div>

<div class="def"><strong class="label">부정과 불능 (일차연립방정식)</strong>
<p>$\begin{cases}ax+by=c\\ a'x+b'y=c'\end{cases}$ 에서</p>
<ul>
<li>$\dfrac a{a'}\ne\dfrac b{b'}$ : 해가 <strong>오직 하나</strong></li>
<li>$\dfrac a{a'}=\dfrac b{b'}=\dfrac c{c'}$ : 해가 무수히 많음 → <strong>부정</strong></li>
<li>$\dfrac a{a'}=\dfrac b{b'}\ne\dfrac c{c'}$ : 해가 없음 → <strong>불능</strong></li>
</ul>
<p>(두 직선이 한 점에서 만남 / 겹침 / 평행 하는 경우입니다)</p>
</div>

<div class="ex"><strong class="label">예시 1 (합과 곱)</strong>
<p class="exq">$x+y=3,\ xy=2$ 를 푸시오.</p>
<div class="exa">
<p>$x,y$ 는 $t^2-3t+2=0$ 의 두 근: $(t-1)(t-2)=0$ → $t=1,\ 2$.</p>
<p><strong>답: $(x,y)=(1,2),\ (2,1)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (일차 + 이차)</strong>
<p class="exq">$x-y=1,\ x^2+y^2=13$ 을 푸시오.</p>
<div class="exa">
<p>$x=y+1$ 을 대입: $(y+1)^2+y^2=13$ → $2y^2+2y-12=0$ → $y^2+y-6=0$ → $(y+3)(y-2)=0$.</p>
<p>$y=2$ → $x=3$, $y=-3$ → $x=-2$.</p>
<p>확인: $3^2+2^2=13$ ✓, $(-2)^2+(-3)^2=13$ ✓.</p>
<p><strong>답: $(3,2),\ (-2,-3)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (곱을 이용)</strong>
<p class="exq">$x^2+y^2=10,\ xy=3$ 을 푸시오.</p>
<div class="exa">
<p>$(x+y)^2=x^2+y^2+2xy=10+6=16$ → $x+y=\pm4$.</p>
<p>$x+y=4,\ xy=3$: $t^2-4t+3=0$ → $t=1,3$ → $(1,3),\ (3,1)$.</p>
<p>$x+y=-4,\ xy=3$: $t^2+4t+3=0$ → $t=-1,-3$ → $(-1,-3),\ (-3,-1)$.</p>
<p><strong>답: $(1,3),\ (3,1),\ (-1,-3),\ (-3,-1)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (인수분해되는 식)</strong>
<p class="exq">$x^2-xy-2y^2=0,\ x^2+y^2=5$ 를 푸시오.</p>
<div class="exa">
<p>첫째 식을 인수분해: $(x-2y)(x+y)=0$ → $x=2y$ 또는 $x=-y$.</p>
<p>$x=2y$ 이면 $4y^2+y^2=5$ → $y^2=1$ → $y=\pm1$ → $(2,1),\ (-2,-1)$.</p>
<p>$x=-y$ 이면 $2y^2=5$ → $y=\pm\dfrac{\sqrt{10}}{2}$ → $\left(-\dfrac{\sqrt{10}}2,\ \dfrac{\sqrt{10}}2\right),\ \left(\dfrac{\sqrt{10}}2,\ -\dfrac{\sqrt{10}}2\right)$.</p>
<p><strong>답: 위의 네 쌍</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (부정과 불능)</strong>
<p class="exq">$x+2y=3,\ 2x+4y=6$ 과 $x+2y=3,\ 2x+4y=7$ 의 해를 각각 구하시오.</p>
<div class="exa">
<p>(1) 둘째 식은 첫째 식의 $2$ 배: $\frac12=\frac24=\frac36$ → 해가 무수히 많음 (부정).</p>
<p>(2) 둘째 식을 $2$ 로 나누면 $x+2y=\frac72$ 인데 첫째 식은 $x+2y=3$ → 모순. 해가 없음 (불능).</p>
<p><strong>답: (1) 부정 (2) 불능</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>한 문자 값만 구하고 짝(순서쌍)을 맞추지 않는 실수. 해는 $(x,y)$ <strong>쌍</strong>입니다.</li>
<li>$x^2=y^2$ 에서 $x=y$ 만 쓰는 실수. $x=y$ 또는 $x=-y$ 입니다.</li>
<li>$(x+y)^2=16$ 에서 $x+y=4$ 만 쓰는 실수. $\pm4$ 모두 고려해야 해요.</li>
<li>구한 값을 두 식에 다시 대입해 확인하지 않는 실수.</li>
</ul>
</div>`,
        tip: r`
<p>$x^2+y^2$, $xy$, $x+y$ 중 두 개가 주어지면 <strong>$(x+y)^2=x^2+y^2+2xy$, $(x-y)^2=x^2+y^2-2xy$</strong> 로 나머지 하나를 구하고 합·곱 방정식으로 바꾸세요.</p>
<ul>
<li>우변이 $0$ 인 식은 먼저 <strong>인수분해</strong>를 시도하세요. 일차식 둘로 쪼개지면 문제가 훨씬 단순해져요.</li>
<li>모든 항의 차수가 같은 식(동차식, 예: $x^2-xy-2y^2=0$)은 인수분해가 잘 됩니다.</li>
<li>대입 전에 가장 간단한 식에서 <strong>계수가 1인 문자</strong>를 골라 정리하세요.</li>
</ul>`
      },

      /* ───────── 8. 절대값을 포함한 부등식과 연립부등식 ───────── */
      {
        title: '절대값과 연립부등식',
        body: r`
<p class="lead-line">절대값은 "원점(또는 기준점)에서의 거리"라고 생각하면 식 변형이 쉬워져요.</p>

<div class="def"><strong class="label">개념</strong>
<p>실수 $a$ 의 <strong>절대값</strong> $|a|$ 는 수직선에서 원점과 $a$ 사이의 거리입니다.</p>
<div class="formula">$$|a|=\begin{cases}a&(a\ge0)\\ -a&(a\lt0)\end{cases}$$</div>
<p>$|x-a|$ 는 수직선 위에서 $x$ 와 $a$ 사이의 거리입니다.</p>
</div>

<div class="formula">
$$c\gt0\ \text{일 때}\quad |x|\lt c \iff -c\lt x\lt c$$
$$|x|\gt c \iff x\lt-c\ \text{또는}\ x\gt c$$
</div>
<ul>
<li>$|x-a|\lt c$ → $a-c\lt x\lt a+c$ (기준점에서 거리가 $c$ 보다 작은 구간)</li>
<li>$|x-a|\gt c$ → $x\lt a-c$ 또는 $x\gt a+c$</li>
</ul>

<div class="def"><strong class="label">부등식의 성질과 연립부등식</strong>
<ul>
<li>양변에 <strong>음수</strong>를 곱하거나 나누면 부등호의 방향이 바뀝니다.</li>
<li><strong>연립부등식</strong>은 각 부등식을 풀어 <strong>공통부분</strong>을 구합니다.</li>
<li>$A\lt B\lt C$ 꼴은 $A\lt B$ 와 $B\lt C$ 의 연립부등식으로 쪼개서 풉니다.</li>
</ul>
</div>

<div class="def"><strong class="label">절대값이 여러 개일 때 (구간 나누기)</strong>
<p>절댓값 안의 식이 $0$ 이 되는 $x$ 값을 기준으로 수직선을 나눈 뒤, 각 구간에서 절댓값 기호를 풀어 식을 세웁니다. 마지막에는 <strong>구한 값이 그 구간에 속하는지</strong> 반드시 확인합니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$|x-2|\lt3$ 을 푸시오.</p>
<div class="exa">
<p>$-3\lt x-2\lt3$ → 각 변에 $2$ 를 더하면 $-1\lt x\lt5$.</p>
<p>(수직선: $2$ 에서 거리가 $3$ 보다 작은 구간)</p>
<p><strong>답: $-1\lt x\lt5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$|2x+1|\ge5$ 를 푸시오.</p>
<div class="exa">
<p>$2x+1\ge5$ 또는 $2x+1\le-5$.</p>
<p>$2x\ge4$ → $x\ge2$ / $2x\le-6$ → $x\le-3$.</p>
<p><strong>답: $x\le-3$ 또는 $x\ge2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (연립일차부등식)</strong>
<p class="exq">$\begin{cases}2x-1\gt3\\ 3x-2\le10\end{cases}$ 의 해를 구하시오.</p>
<div class="exa">
<p>첫째: $2x\gt4$ → $x\gt2$. 둘째: $3x\le12$ → $x\le4$.</p>
<p>공통부분: $2\lt x\le4$.</p>
<p><strong>답: $2\lt x\le4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 ($A\lt B\lt C$ 꼴)</strong>
<p class="exq">$1\lt2x-1\le5$ 를 푸시오.</p>
<div class="exa">
<p>각 변에 $1$ 을 더하면 $2\lt2x\le6$, $2$ 로 나누면 $1\lt x\le3$.</p>
<p><strong>답: $1\lt x\le3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (절댓값이 두 개)</strong>
<p class="exq">$|x-1|+|x-3|=6$ 을 푸시오.</p>
<div class="exa">
<p>기준점 $x=1,\ 3$ 으로 구간을 나눕니다.</p>
<p>$x\lt1$: $(1-x)+(3-x)=4-2x=6$ → $x=-1$ ($x\lt1$ 만족)</p>
<p>$1\le x\lt3$: $(x-1)+(3-x)=2\ne6$ → 해 없음</p>
<p>$x\ge3$: $(x-1)+(x-3)=2x-4=6$ → $x=5$ ($x\ge3$ 만족)</p>
<p><strong>답: $x=-1$ 또는 $x=5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$|x|\gt c$ 를 $-c\gt x\gt c$ 처럼 쓰는 실수. "또는"으로 이어야 합니다.</li>
<li>$c\lt0$ 일 때 $|x|\lt c$ 는 해가 없고, $|x|\gt c$ 는 모든 실수라는 점을 놓침.</li>
<li>음수를 곱하거나 나누고도 부등호를 안 바꾸는 실수.</li>
<li>구간을 나눠서 푼 뒤 <strong>구간 조건 확인</strong>을 빠뜨리는 실수.</li>
</ul>
</div>`,
        tip: r`
<p>$|x-a|$ 는 "$x$ 와 $a$ 의 거리"로 읽으세요. $|x-2|\lt3$ 은 <strong>"2에서 거리가 3 미만"</strong> → $2-3\lt x\lt2+3$ 이 바로 나옵니다.</p>
<ul>
<li>$|x-a|\le c$ → $a-c\le x\le a+c$ (등호 포함 그대로 따라감)</li>
<li>두 절댓값의 합 $|x-a|+|x-b|$ 의 <strong>최솟값은 $|a-b|$</strong> ($a$ 와 $b$ 사이에서 성립). 위 예시에서 최솟값 $2$ 였죠.</li>
<li>연립부등식은 반드시 <strong>수직선</strong>에 그려서 겹치는 부분을 찾으세요. 눈으로 확인하면 실수가 확 줄어요.</li>
</ul>`
      }
    ],
    examples: [
      {
        q: r`$i^{2026}$ 의 값을 구하시오.`,
        a: r`<p>$2026\div4$ 의 나머지는 2 입니다. ($2024=4\times506$)</p>
<p>$i^{2026}=i^2=-1$</p><p><strong>답: $-1$</strong></p>`
      },
      {
        q: r`$x^2-5x+3=0$ 의 두 근을 $\alpha,\beta$ 라 할 때 $\alpha^2+\beta^2$ 의 값을 구하시오.`,
        a: r`<p>근과 계수의 관계에서 $\alpha+\beta=5,\ \alpha\beta=3$ 입니다.</p>
<p>$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=25-6=19$</p><p><strong>답: 19</strong></p>`
      },
      {
        q: r`이차부등식 $x^2-x-6\lt0$ 의 해를 구하시오.`,
        a: r`<p>인수분해하면 $(x-3)(x+2)\lt0$ 입니다.</p>
<p>아래로 볼록한 포물선이 $x$ 축 아래에 있는 구간은 두 근 사이입니다.</p>
<p><strong>답: $-2\lt x\lt3$</strong></p>`
      },
      {
        q: r`$\dfrac{2+i}{1-i}$ 를 $a+bi$ 꼴로 나타내시오. ($a,b$ 는 실수)`,
        a: r`<p>분모의 켤레복소수 $1+i$ 를 분자·분모에 곱합니다.</p>
<p>분모: $(1-i)(1+i)=1+1=2$. 분자: $(2+i)(1+i)=2+2i+i+i^2=1+3i$.</p>
<p>$\dfrac{1+3i}{2}=\dfrac12+\dfrac32i$</p><p><strong>답: $\dfrac12+\dfrac32i$</strong></p>`
      },
      {
        q: r`이차방정식 $x^2-2x+k-3=0$ 이 허근을 갖도록 하는 실수 $k$ 의 범위를 구하시오.`,
        a: r`<p>허근 조건: $D\lt0$. $D/4=1-(k-3)=4-k\lt0$.</p>
<p>$k\gt4$</p><p><strong>답: $k\gt4$</strong></p>`
      },
      {
        q: r`모든 실수 $x$ 에 대하여 $x^2-2kx+k+2\gt0$ 이 성립하도록 하는 실수 $k$ 의 범위를 구하시오.`,
        a: r`<p>$x^2$ 의 계수가 양수이므로 $D\lt0$ 이면 됩니다.</p>
<p>$D/4=k^2-(k+2)=k^2-k-2=(k-2)(k+1)\lt0$ → $-1\lt k\lt2$.</p><p><strong>답: $-1\lt k\lt2$</strong></p>`
      }
    ]
  });
})();

  

/* 고1 수학 · 3. 경우의 수 (공통수학1) — 교과서·개념서 수준으로 확장한 개념 설명 */
(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'counting', no: 3, part: '공통수학1', title: '경우의 수',
    summary: '합·곱의 법칙, 순열, 조합, 원순열, 중복순열, 조합의 활용',
    sections: [
      /* ───────────── 0. 합의 법칙과 곱의 법칙 ───────────── */
      {
        title: '합의 법칙과 곱의 법칙',
        body: r`
<p class="lead-line">경우의 수의 모든 계산은 결국 "더할까, 곱할까?" 두 가지 선택입니다. "또는"이면 더하고, "그리고(차례로)"이면 곱해요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>사건</strong>: 주사위를 던져서 짝수의 눈이 나오는 것처럼, 어떤 일이 일어나는 것</li>
<li><strong>경우의 수</strong>: 어떤 사건이 일어날 수 있는 <strong>모든 가짓수</strong></li>
<li><strong>합의 법칙</strong>: 두 사건 $A,B$ 가 <em>동시에 일어나지 않을 때</em>, $A$ 가 일어나는 경우가 $m$ 가지, $B$ 가 일어나는 경우가 $n$ 가지이면 $A$ 또는 $B$ 가 일어나는 경우의 수는 $m+n$</li>
<li><strong>곱의 법칙</strong>: 사건 $A$ 가 일어나는 경우가 $m$ 가지이고, 그 각각에 대하여 사건 $B$ 가 일어나는 경우가 $n$ 가지이면 $A$ 와 $B$ 가 <em>잇달아</em> 일어나는 경우의 수는 $m\times n$</li>
</ul></div>

<div class="formula">
$$\text{합의 법칙: } m+n \qquad \text{곱의 법칙: } m\times n$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>곱의 법칙</strong>: 상의 3벌, 하의 2벌이 있을 때, 상의를 하나 고르면 그 각각에 하의 2가지가 붙으니 $3+3=3\times2=6$ 가지입니다. 곱셈은 "같은 수를 여러 번 더한 것"이에요.</p>
<p><strong>합의 법칙</strong>: 두 사건이 동시에 일어나지 않아야 하나하나 세었을 때 겹치지 않아서 단순히 더할 수 있습니다. 겹치는 경우가 있다면 중복해서 센 만큼 빼 줘야 해요.</p>
</div>

<p><strong>① 합의 법칙 — 주사위의 눈의 합</strong></p>
<p>서로 다른 두 개의 주사위를 던질 때 눈의 수의 합이 $s$ 가 되는 경우는 $(a,b)$ 순서쌍을 하나하나 적어 세면 됩니다. 두 주사위는 서로 다르므로 $(1,3)$ 과 $(3,1)$ 은 <strong>다른 경우</strong>입니다.</p>
<ul>
<li>합이 2: $(1,1)$ → 1가지, 합이 3: $(1,2),(2,1)$ → 2가지, 합이 4: 3가지, 합이 5: 4가지, 합이 6: 5가지</li>
<li>합이 7: 6가지 (가장 많음), 합이 8: 5가지, 합이 9: 4가지, 합이 10: 3가지, 합이 11: 2가지, 합이 12: 1가지</li>
</ul>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 합이 4 또는 9 인 경우의 수를 구하시오.</p>
<div class="exa">
<p>합이 4 인 경우: $(1,3),(2,2),(3,1)$ → 3가지</p>
<p>합이 9 인 경우: $(3,6),(4,5),(5,4),(6,3)$ → 4가지</p>
<p>두 사건은 동시에 일어날 수 없으므로 합의 법칙을 씁니다. $3+4=7$</p>
<p><strong>답: 7</strong></p>
</div></div>

<p><strong>② 곱의 법칙 — 동전·주사위·세트 메뉴</strong></p>
<ul>
<li>서로 다른 동전 $n$ 개를 던지면 $2\times2\times\cdots\times2=2^n$ 가지</li>
<li>동전은 앞·뒤 2가지, 주사위는 눈 6가지이므로 동전 $a$ 개와 주사위 $b$ 개를 함께 던지면 $2^a\times6^b$ 가지</li>
<li>"각각 하나씩 골라 세트를 만든다"는 문장은 곱의 법칙 신호입니다.</li>
</ul>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">서로 다른 동전 2개와 주사위 1개를 동시에 던질 때, 나오는 모든 경우의 수를 구하시오.</p>
<div class="exa">
<p>동전 하나는 2가지, 주사위는 6가지이고 모두 동시에 일어나는 사건이므로 곱합니다.</p>
<p>$2\times2\times6=24$</p>
<p><strong>답: 24</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">A 지점에서 B 지점으로 가는 길이 3가지, B 지점에서 C 지점으로 가는 길이 4가지 있고, A 지점에서 C 지점으로 바로 가는 길이 2가지 있다. A 지점에서 C 지점으로 가는 경우의 수를 구하시오.</p>
<div class="exa">
<p>① B 를 거쳐서 가는 경우: A→B 그리고 B→C 이므로 곱: $3\times4=12$</p>
<p>② 바로 가는 경우: 2</p>
<p>①과 ②는 동시에 일어나지 않으므로(또는) 합: $12+2=14$</p>
<p><strong>답: 14</strong></p>
</div></div>

<p><strong>③ 약수의 개수</strong></p>
<p>자연수 $N$ 을 소인수분해하여 $N=p^a q^b r^c$ 라고 하면, 양의 약수는 각 소수를 "몇 번 곱할지"를 정해서 만들어집니다. $p$ 는 $0,1,\cdots,a$ 번 (총 $a+1$ 가지), $q$ 는 $b+1$ 가지, $r$ 는 $c+1$ 가지를 곱할 수 있어요. 곱의 법칙으로 다음이 됩니다.</p>
<div class="formula">
$$N=p^aq^br^c\ \Rightarrow\ \text{양의 약수의 개수}=(a+1)(b+1)(c+1)$$
</div>
<ul>
<li>약수의 총합은 $(1+p+\cdots+p^a)(1+q+\cdots+q^b)(1+r+\cdots+r^c)$</li>
<li>짝수인 약수의 개수: 2 가 <strong>적어도 한 번</strong> 곱해져야 하므로 2 의 지수를 $1,\cdots,a$ 에서 고름 → $a(b+1)(c+1)$</li>
</ul>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$72$ 의 양의 약수의 개수와, 그중 짝수인 약수의 개수를 각각 구하시오.</p>
<div class="exa">
<p>$72=2^3\times3^2$ 입니다.</p>
<p>약수의 개수: $(3+1)(2+1)=4\times3=12$</p>
<p>짝수인 약수: 2 의 지수를 $1,2,3$ 중에서 고르고(3가지), 3 의 지수는 $0,1,2$ 중에서 고르므로(3가지) $3\times3=9$</p>
<p><strong>답: 12, 9</strong></p>
</div></div>

<p><strong>④ 수 만들기 — "맨 앞자리에 0 이 올 수 없다"</strong></p>
<p>세 자리 자연수를 만들 때는 <strong>조건이 까다로운 자리(백의 자리, 일의 자리)부터 먼저</strong> 정합니다.</p>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$0,1,2,3,4,5$ 의 숫자 중에서 서로 다른 숫자 3 개를 택하여 만들 수 있는 세 자리 자연수의 개수와, 그중 짝수의 개수를 구하시오.</p>
<div class="exa">
<p><strong>세 자리 자연수</strong>: 백의 자리에는 0 이 올 수 없으므로 5가지. 십의 자리는 백의 자리에 쓴 숫자를 뺀 5가지(0 은 쓸 수 있음), 일의 자리는 4가지입니다. $5\times5\times4=100$</p>
<p><strong>짝수</strong>: 일의 자리가 0, 2, 4 인 경우로 나눕니다(합의 법칙).</p>
<p>· 일의 자리가 0: 백·십의 자리는 나머지 5개 중 2개를 나열 → $5\times4=20$</p>
<p>· 일의 자리가 2 (또는 4): 백의 자리는 0 과 2 를 뺀 4가지, 십의 자리는 남은 4가지 → $4\times4=16$ 씩, 둘이므로 $32$</p>
<p>$20+32=52$</p>
<p><strong>답: 100, 52</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$0,1,2,3,4,5$ 의 숫자를 중복하여 사용할 수 있을 때, 만들 수 있는 세 자리 자연수의 개수를 구하시오.</p>
<div class="exa">
<p>백의 자리: 0 을 뺀 5가지, 십의 자리: 6가지, 일의 자리: 6가지 (중복 가능이므로 줄어들지 않음)</p>
<p>$5\times6\times6=180$</p>
<p><strong>답: 180</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"또는"인데 곱하거나, "그리고"인데 더하는 실수 — 먼저 문장을 읽고 <strong>동시에 일어나지 않는가(더하기) / 차례로 일어나는가(곱하기)</strong> 를 구분하세요.</li>
<li>세 자리 자연수에서 백의 자리에 0 을 넣는 실수 (0 이 맨 앞에 오면 두 자리 수)</li>
<li>두 주사위를 구별하지 않고 $(1,3)$ 과 $(3,1)$ 을 한 가지로 세는 실수</li>
<li>약수의 개수를 구할 때 지수 그대로 곱하는 실수 — 반드시 <strong>지수에 1 을 더해서</strong> 곱합니다. ($2^3\times3^2$ → $3\times2$ 가 아니라 $4\times3$)</li>
</ul></div>`,
        tip: r`
<p>문제 문장에서 <strong>"또는"이면 더하기, "그리고(동시에, 차례로)"이면 곱하기</strong>로 번역하세요.</p>
<p>"적어도 한 개", "~가 아닌" 같은 표현은 <strong>전체에서 반대 경우를 빼는 여사건</strong>이 훨씬 빠릅니다. 예) 두 주사위 곱이 짝수 = 전체 36 − 곱이 홀수 $(3\times3=9)$ $=27$</p>
<p>수를 만들 때는 <strong>제한이 있는 자리(맨 앞 0 금지, 일의 자리 짝수)부터 먼저</strong> 정하세요. 일의 자리가 0 인 경우와 0 이 아닌 경우로 나누는 것이 정석입니다.</p>
<p>합이 $s$ 인 주사위 경우의 수는 $s\le7$ 이면 $s-1$, $s\ge7$ 이면 $13-s$ 로 바로 구할 수 있습니다.</p>
<p>약수의 개수는 <strong>(지수+1)을 곱한다</strong>. 짝수인 약수는 "2 의 지수 + 1" 대신 "2 의 지수"를 곱합니다.</p>`
      },

      /* ───────────── 1. 순열 ───────────── */
      {
        title: '순열 (순서가 중요한 나열)',
        body: r`
<p class="lead-line">순열은 "뽑아서 <strong>줄을 세우는</strong>" 경우의 수입니다. 순서가 바뀌면 다른 경우로 센다는 점이 핵심이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>순열</strong>: 서로 다른 $n$ 개에서 $r$ 개를 택하여 <strong>일렬로 나열</strong>하는 것. 그 경우의 수를 $_nP_r$ 로 나타냅니다. ($P$ 는 Permutation)</li>
<li><strong>팩토리얼</strong> $n!$ : 1 부터 $n$ 까지 모두 곱한 수. $0!=1$ 로 약속합니다.</li>
</ul></div>

<div class="formula">
$$_nP_r=n(n-1)(n-2)\cdots(n-r+1)\quad(\text{$n$ 에서 시작해 $r$ 개를 곱함})$$
$$_nP_r=\frac{n!}{(n-r)!},\qquad {}_nP_n=n!,\qquad {}_nP_0=1,\qquad {}_nP_1=n$$
$$_nP_r=n\times{}_{n-1}P_{r-1}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>서로 다른 5명 중 3명을 뽑아 줄을 세워 볼까요? 첫째 자리에는 5명 모두가 올 수 있고(5가지), 둘째 자리에는 첫째에 선 사람을 뺀 4명(4가지), 셋째 자리에는 3가지가 남습니다. 곱의 법칙에 의해 $5\times4\times3=60$ 입니다. 이것이 $_5P_3$ 이에요.</p>
<p>$5\times4\times3=\dfrac{5\times4\times3\times2\times1}{2\times1}=\dfrac{5!}{2!}$ 이므로 $_nP_r=\dfrac{n!}{(n-r)!}$ 입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$_7P_3$ 과 $6!$ 의 값을 각각 구하시오.</p>
<div class="exa">
<p>$_7P_3$ : 7 에서 시작해서 3 개를 곱합니다. $7\times6\times5=210$</p>
<p>$6!=6\times5\times4\times3\times2\times1=720$</p>
<p><strong>답: 210, 720</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">서로 다른 6권의 책 중에서 3권을 뽑아 책꽂이에 일렬로 꽂는 방법의 수를 구하시오.</p>
<div class="exa">
<p>뽑는 것뿐 아니라 꽂는 <strong>순서</strong>가 있으므로 순열입니다.</p>
<p>$_6P_3=6\times5\times4=120$</p>
<p><strong>답: 120</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$_nP_2=56$ 을 만족시키는 자연수 $n$ 의 값을 구하시오.</p>
<div class="exa">
<p>$_nP_2=n(n-1)=56$ 이므로 $n^2-n-56=0$, $(n-8)(n+7)=0$</p>
<p>$n\ge2$ 인 자연수이므로 $n=8$ (확인: $8\times7=56$)</p>
<p><strong>답: 8</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">서로 다른 5개의 문자 중에서 3개를 택하여 일렬로 나열할 때, 특정한 문자 $a$ 를 반드시 포함하는 경우의 수를 구하시오.</p>
<div class="exa">
<p>$a$ 가 <strong>들어갈 자리</strong>를 먼저 정합니다. 3 개의 자리 중 하나 → 3가지</p>
<p>나머지 2개의 자리에는 $a$ 를 뺀 4 개 문자 중 2 개를 나열 → $_4P_2=12$</p>
<p>$3\times12=36$</p>
<p>(다른 풀이) $a$ 를 포함하여 3 개를 뽑는 방법 $_4C_2=6$ 가지, 뽑은 3 개를 나열 $3!=6$ → $6\times6=36$</p>
<p><strong>답: 36</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$_nP_r$ 에서 $r$ 개가 아니라 $n$ 개를 곱하는 실수 — 곱하는 개수는 <strong>뒤의 숫자 $r$</strong> 입니다.</li>
<li>$0!$ 을 0 으로 계산하는 실수 ($0!=1$)</li>
<li>순서가 필요 없는 문제(그냥 뽑기)에 순열을 쓰는 실수 — 그 경우는 조합입니다.</li>
<li>$(n-r)!$ 을 $n!-r!$ 로 바꾸는 실수</li>
</ul></div>`,
        tip: r`
<p>팩토리얼 공식 대신 <strong>"$n$ 에서 시작해 $r$ 개만 내려가며 곱한다"</strong> 로 외우면 가장 빠릅니다.</p>
<p>$_7P_3=7\times6\times5=210$ (3개 곱하기)</p>
<p><strong>이웃하는 경우</strong>: 이웃해야 하는 것들을 한 덩어리로 묶고 나열한 뒤, 덩어리 안의 순서를 곱합니다.</p>
<p><strong>이웃하지 않는 경우</strong>: 나머지를 먼저 세우고 그 <strong>사이사이와 양 끝</strong>에 끼워 넣습니다. 또는 (전체) − (이웃하는 경우) 로 구해도 됩니다.</p>
<p><strong>특정한 것이 맨 앞(고정)</strong>이면 그 자리는 1가지, 나머지 자리만 순열입니다.</p>`
      },

      /* ───────────── 2. 조합 ───────────── */
      {
        title: '조합 (순서가 없는 선택)',
        body: r`
<p class="lead-line">조합은 "<strong>뽑기만</strong> 하는" 경우의 수입니다. 같은 사람들을 뽑았다면 어떤 순서로 뽑든 한 가지로 세요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>조합</strong>: 서로 다른 $n$ 개에서 순서를 생각하지 않고 $r$ 개를 택하는 것. 그 경우의 수를 $_nC_r$ 로 나타냅니다. ($C$ 는 Combination)</li>
<li>순열과의 차이: {A, B, C} 를 뽑는 것은 조합으로는 1가지, 줄을 세우는 순열로는 $3!=6$ 가지 입니다.</li>
</ul></div>

<div class="formula">
$$_nC_r=\frac{{}_nP_r}{r!}=\frac{n!}{r!\,(n-r)!}$$
$$_nC_r={}_nC_{n-r},\qquad {}_nC_0={}_nC_n=1,\qquad {}_nC_1=n$$
$$_nC_r={}_{n-1}C_{r-1}+{}_{n-1}C_r\quad(1\le r\le n-1)$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>5 명 중 3 명을 뽑아 줄을 세우면 $_5P_3=60$ 가지입니다. 그런데 같은 3 명이 뽑힌 경우를 $3!=6$ 가지의 순서로 중복해서 센 것이므로, 순서를 구별하지 않으려면 $6$ 으로 나눕니다. $_5C_3=\dfrac{60}{6}=10$</p>
<p><strong>$_nC_r={}_nC_{n-r}$</strong> : "뽑을 $r$ 명을 고르는 것"과 "뽑지 않을 $n-r$ 명을 고르는 것"은 같은 일입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$_7C_3$ 과 $_{10}C_8$ 의 값을 각각 구하시오.</p>
<div class="exa">
<p>$_7C_3=\dfrac{7\times6\times5}{3\times2\times1}=35$</p>
<p>$_{10}C_8={}_{10}C_2$ ($r$ 이 크면 $n-r$ 로 바꿉니다) $=\dfrac{10\times9}{2\times1}=45$</p>
<p><strong>답: 35, 45</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">남학생 3명, 여학생 4명 중에서 남학생 2명, 여학생 2명을 뽑는 경우의 수를 구하시오.</p>
<div class="exa">
<p>남학생 2명: $_3C_2=3$, 여학생 2명: $_4C_2=6$</p>
<p>"남학생을 뽑고 그리고 여학생을 뽑는다" 이므로 곱합니다. $3\times6=18$</p>
<p><strong>답: 18</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">남학생 3명, 여학생 4명 중에서 3명을 뽑을 때, 남학생이 적어도 1명 포함되는 경우의 수를 구하시오.</p>
<div class="exa">
<p>"적어도 한 명"이므로 여사건을 이용합니다. 여사건은 남학생이 0명, 즉 모두 여학생인 경우입니다.</p>
<p>전체: $_7C_3=35$, 모두 여학생: $_4C_3=4$</p>
<p>$35-4=31$</p>
<p><strong>답: 31</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$_nC_2=45$ 일 때, 자연수 $n$ 의 값을 구하시오.</p>
<div class="exa">
<p>$_nC_2=\dfrac{n(n-1)}{2}=45$ 이므로 $n(n-1)=90$</p>
<p>$n^2-n-90=0$, $(n-10)(n+9)=0$ → $n=10$ (확인: $10\times9/2=45$)</p>
<p><strong>답: 10</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">10명 중에서 3명의 위원을 뽑을 때, 특정한 두 사람 A, B 중 적어도 한 명이 포함되는 경우의 수를 구하시오.</p>
<div class="exa">
<p>전체: $_{10}C_3=120$</p>
<p>A, B 가 모두 뽑히지 않는 경우: 나머지 8명에서 3명 $_8C_3=56$</p>
<p>$120-56=64$</p>
<p>(확인) A만 포함 $_8C_2=28$, B만 포함 $28$, 둘 다 포함 $_8C_1=8$ → $28+28+8=64$ ✓</p>
<p><strong>답: 64</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$_nC_r$ 의 분모에 $r!$ 을 빼먹는 실수 — 순열을 구한 뒤 반드시 $r!$ 로 나눕니다.</li>
<li>순서가 있는 문제(회장·부회장 등)에 조합을 쓰는 실수. 직책이 다르면 순열입니다.</li>
<li>"특정한 사람을 반드시 포함"할 때 $r$ 을 줄이지 않는 실수 — 이미 뽑았으니 <strong>나머지에서 $r-1$ 명</strong>을 뽑습니다.</li>
<li>두 집단에서 각각 뽑을 때 더하는 실수 — "그리고"이므로 곱입니다.</li>
</ul></div>`,
        tip: r`
<p><strong>줄 세우기면 순열, 뽑기만 하면 조합</strong>입니다. 직책이 다르거나 자리가 정해져 있으면 순열, 그냥 모임·팀이면 조합이에요.</p>
<p>계산은 <strong>"분자는 $r$ 개 곱, 분모는 $r!$"</strong> 로 끝냅니다.</p>
<ul>
<li>$_7C_3=\dfrac{7\cdot6\cdot5}{3\cdot2\cdot1}=35$</li>
<li>$_{10}C_8={}_{10}C_2=\dfrac{10\cdot9}{2}=45$ ← $r$ 이 크면 $n-r$ 로 바꾸기</li>
</ul>
<p>"특정 원소를 반드시 포함"이면 그 원소는 이미 뽑았다고 보고, 나머지에서 $r-1$ 개를 뽑습니다. "특정 원소를 제외"하면 $n-1$ 개 중에서 $r$ 개를 뽑아요.</p>
<p>$_nC_2=\dfrac{n(n-1)}{2}$ 는 자주 나옵니다. 악수 횟수, 경기 수, 선분의 개수, 대각선 계산에 모두 쓰여요.</p>`
      },

      /* ───────────── 3. 순열의 여러 유형 ───────────── */
      {
        title: '순열의 여러 유형 (이웃·고정·정수 만들기)',
        body: r`
<p class="lead-line">줄 세우기 문제는 대부분 "묶기", "끼워 넣기", "자리 먼저 정하기" 세 가지 기술로 풀립니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>이웃하는 경우</strong>: 이웃하는 것들을 한 덩어리로 보고 나열 → 덩어리 안에서의 순서를 곱합니다.</li>
<li><strong>이웃하지 않는 경우</strong>: ① 나머지를 먼저 나열 → ② 그 사이사이와 양 끝의 빈 자리에 끼워 넣기, 또는 (전체)−(이웃하는 경우)</li>
<li><strong>자리 고정</strong>: 특정한 사람이 정해진 자리(맨 앞, 양 끝 등)에 서야 하면 그 자리부터 먼저 채웁니다.</li>
<li><strong>정수 만들기</strong>: 맨 앞자리 0 금지, 짝수는 일의 자리, 5 의 배수는 일의 자리가 0 또는 5 에 주목합니다.</li>
</ul></div>

<div class="formula">
$$\text{이웃하는 경우}=(\text{덩어리를 한 개로 보고 나열})\times(\text{덩어리 안의 순서})$$
$$\text{이웃하지 않는 경우}=(\text{전체})-(\text{이웃하는 경우})$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>A, B 가 이웃하는 줄 세우기는 "AB" 혹은 "BA" 라는 한 덩어리가 줄 서 있는 것과 같습니다. 그래서 덩어리를 한 사람으로 보고 줄을 세운 뒤, 덩어리 안에서 AB / BA 두 가지를 곱해 주는 거예요.</p>
<p>"이웃하지 않는다"는 "이웃한다"의 반대(여사건)입니다. 전체에서 이웃하는 경우를 빼면 곧바로 구할 수 있습니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 (이웃하는 경우)</strong>
<p class="exq">7명의 학생이 일렬로 설 때, 특정한 두 학생 A, B 가 이웃하여 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>A, B 를 한 덩어리로 묶으면 6개를 나열하는 경우 → $6!=720$</p>
<p>덩어리 안에서 A, B 의 순서 → $2!=2$</p>
<p>$720\times2=1440$</p>
<p><strong>답: 1440</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (이웃하지 않는 경우)</strong>
<p class="exq">7명의 학생이 일렬로 설 때, 특정한 두 학생 A, B 가 이웃하지 않는 경우의 수를 구하시오.</p>
<div class="exa">
<p>전체: $7!=5040$, A, B 가 이웃하는 경우: $1440$ (예시 1)</p>
<p>$5040-1440=3600$</p>
<p><strong>답: 3600</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (끼워 넣기)</strong>
<p class="exq">남학생 3명과 여학생 3명이 일렬로 설 때, 여학생끼리는 서로 이웃하지 않도록 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>남학생 3명을 먼저 나열: $3!=6$</p>
<p>남학생의 양 끝과 사이사이에 빈 자리가 4곳 생깁니다. ○남○남○남○</p>
<p>이 4곳 중에서 3곳에 여학생을 한 명씩 세웁니다. $_4P_3=24$</p>
<p>$6\times24=144$</p>
<p><strong>답: 144</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (자리 고정)</strong>
<p class="exq">남학생 3명과 여학생 3명이 일렬로 설 때, 양 끝에 모두 남학생이 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>양 끝의 두 자리에 남학생 3명 중 2명을 세웁니다. $_3P_2=6$</p>
<p>나머지 4명이 가운데 4자리에 서는 방법: $4!=24$</p>
<p>$6\times24=144$</p>
<p><strong>답: 144</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (특정한 사람이 맨 앞)</strong>
<p class="exq">서로 다른 6명 중에서 3명을 뽑아 일렬로 세울 때, 특정한 한 명이 맨 앞에 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>맨 앞에는 그 특정한 한 명이 서므로 1가지입니다.</p>
<p>나머지 2자리에는 남은 5명 중 2명을 나열: $_5P_2=20$</p>
<p>$1\times20=20$</p>
<p><strong>답: 20</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (정수 만들기)</strong>
<p class="exq">1, 2, 3, 4, 5 의 숫자를 한 번씩만 사용하여 세 자리 정수를 만들 때, 짝수의 개수와 5 의 배수의 개수를 각각 구하시오.</p>
<div class="exa">
<p><strong>짝수</strong>: 일의 자리가 2 또는 4 → 2가지. 나머지 두 자리는 남은 4개 숫자 중 2개를 나열 $_4P_2=12$. $2\times12=24$</p>
<p><strong>5 의 배수</strong>: 일의 자리가 5 → 1가지 (0 이 없음). 나머지 두 자리 $_4P_2=12$. $1\times12=12$</p>
<p><strong>답: 24, 12</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (몇 번째 수)</strong>
<p class="exq">1, 2, 3, 4 를 한 번씩만 사용하여 만든 네 자리 수를 작은 수부터 차례로 나열할 때, 3124 는 몇 번째 수인지 구하시오.</p>
<div class="exa">
<p>1 로 시작하는 수: $3!=6$ 개, 2 로 시작하는 수: $3!=6$ 개 → 3 으로 시작하는 수 앞에 12개</p>
<p>3 으로 시작하는 수를 작은 것부터 쓰면 3124, 3142, 3214, … 이므로 3124 는 그중 첫 번째입니다.</p>
<p>$12+1=13$ (번째)</p>
<p><strong>답: 13번째</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>이웃하는 경우에 덩어리 안의 순서(예: $2!$)를 곱하지 않는 실수</li>
<li>끼워 넣기에서 빈 자리의 수를 $n$ 으로 착각하는 실수 — 사람이 $n$ 명이면 빈 자리는 <strong>$n+1$ 곳</strong> 입니다.</li>
<li>양 끝에 서는 두 자리를 순서 없이(조합으로) 세는 실수 — 양 끝은 왼쪽/오른쪽이 다르므로 순열입니다.</li>
<li>정수 만들기에서 조건 없는 자리부터 먼저 세어서 개수가 틀리는 실수</li>
</ul></div>`,
        tip: r`
<p><strong>이웃하는 것 → 묶기, 이웃하지 않는 것 → 끼워 넣기(또는 여사건)</strong> 으로 외우세요.</p>
<p>두 가지 방법 중 하나로 구한 뒤 다른 방법으로 검산하면 실수를 거의 잡아낼 수 있습니다. 예) 7명 중 A, B 이웃하지 않음: $5!\times{}_6P_2=120\times30=3600$ 도 같은 값입니다.</p>
<p>"몇 번째 수" 문제는 <strong>맨 앞자리가 작은 수일 때의 개수를 차례로 더해</strong> 가면 됩니다. 한 자리를 정할 때마다 남은 자릿수의 팩토리얼 개씩 건너뜁니다.</p>
<p>짝수·5의 배수·홀수 문제는 <strong>일의 자리부터</strong> 정하세요. 3 의 배수는 각 자리의 합이 3 의 배수인 숫자 조합을 먼저 찾습니다.</p>`
      },

      /* ───────────── 4. 원순열과 중복순열 ───────────── */
      {
        title: '원순열·중복순열·같은 것이 있는 순열',
        body: r`
<p class="lead-line">줄 세우기가 변형된 세 가지 — 원탁에 앉기, 같은 것을 여러 번 쓰기, 똑같은 것이 섞여 있는 나열 — 를 구분하는 것이 핵심입니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>원순열</strong>: 서로 다른 $n$ 개를 원형으로 배열하는 것. 회전하여 같아지는 배열은 같은 것으로 봅니다.</li>
<li><strong>중복순열</strong>: 서로 다른 $n$ 개에서 중복을 허락하여 $r$ 개를 택해 일렬로 나열하는 것. $_n\Pi_r$ 로 나타냅니다.</li>
<li><strong>같은 것이 있는 순열</strong>: $n$ 개 중에 같은 것이 각각 $p$ 개, $q$ 개, $r$ 개 있을 때의 일렬 나열</li>
</ul></div>

<div class="formula">
$$\text{원순열}=(n-1)!$$
$$_n\Pi_r=n^r$$
$$\text{같은 것이 있는 순열}=\frac{n!}{p!\,q!\,r!}\quad(p+q+r=n)$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>원순열</strong>: $n$ 명을 일렬로 세우는 $n!$ 가지 중, 원탁에서는 돌려서 겹치는 $n$ 가지(시작 위치가 $n$ 곳)가 모두 같은 배열이 됩니다. 그래서 $\dfrac{n!}{n}=(n-1)!$ 입니다. (한 명을 고정하고 나머지 $n-1$ 명을 나열한다고 생각해도 같아요.)</p>
<p><strong>중복순열</strong>: 각 자리마다 $n$ 가지를 고를 수 있으므로 $n\times n\times\cdots\times n$ ($r$ 번) $=n^r$ 입니다.</p>
<p><strong>같은 것이 있는 순열</strong>: 같은 것들을 다른 것처럼 보고 줄을 세우면 $n!$ 가지인데, 같은 것끼리 바꿔도 같은 배열이므로 $p!$ 로 나눕니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 (원순열)</strong>
<p class="exq">5명이 원탁에 둘러앉는 경우의 수를 구하시오.</p>
<div class="exa">
<p>$(5-1)!=4!=24$</p>
<p><strong>답: 24</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (원순열 + 이웃)</strong>
<p class="exq">6명이 원탁에 둘러앉을 때, 특정한 두 사람 A, B 가 이웃하여 앉는 경우의 수를 구하시오.</p>
<div class="exa">
<p>A, B 를 한 덩어리로 묶으면 5개의 원순열: $(5-1)!=24$</p>
<p>덩어리 안에서 A, B 의 순서: $2!=2$</p>
<p>$24\times2=48$</p>
<p><strong>답: 48</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (중복순열)</strong>
<p class="exq">숫자 1, 2, 3 을 중복하여 사용하여 만들 수 있는 네 자리 자연수의 개수를 구하시오.</p>
<div class="exa">
<p>각 자리에 1, 2, 3 의 3가지를 고를 수 있으므로 $3^4=81$</p>
<p><strong>답: 81</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (중복순열 — 우체통)</strong>
<p class="exq">서로 다른 편지 3통을 서로 다른 우체통 2개에 넣는 방법의 수를 구하시오. (한 우체통에 여러 통을 넣어도 되고, 비어 있는 우체통이 있어도 된다.)</p>
<div class="exa">
<p>"편지마다 어느 우체통에 넣을지"를 고르는 것이므로 편지 하나에 2가지, 3통이므로 $2^3=8$</p>
<p>(우체통 기준으로 $3^2=9$ 라고 하면 틀립니다. 선택하는 쪽은 <strong>편지</strong> 입니다.)</p>
<p><strong>답: 8</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (같은 것이 있는 순열)</strong>
<p class="exq">APPLE 의 다섯 글자를 모두 사용하여 일렬로 나열하는 경우의 수와, aabbc 의 다섯 글자를 모두 사용하여 일렬로 나열하는 경우의 수를 구하시오.</p>
<div class="exa">
<p>APPLE : P 가 2개 → $\dfrac{5!}{2!}=\dfrac{120}{2}=60$</p>
<p>aabbc : a 가 2개, b 가 2개 → $\dfrac{5!}{2!\,2!}=\dfrac{120}{4}=30$</p>
<p><strong>답: 60, 30</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>원순열을 $n!$ 로 계산하는 실수 — 회전해서 같으므로 $(n-1)!$ 입니다.</li>
<li>중복순열을 $_nP_r$ 로 계산하는 실수 — 중복을 허락하면 줄어들지 않고 $n^r$ 입니다.</li>
<li>중복순열에서 $n$ 과 $r$ 이 뒤바뀌는 실수 — <strong>"선택하는 대상의 가짓수가 밑, 선택 횟수가 지수"</strong></li>
<li>같은 것이 있는 순열에서 같은 것들의 팩토리얼로 나누지 않는 실수</li>
</ul></div>`,
        tip: r`
<p>원탁 문제는 <strong>한 명의 자리를 먼저 고정</strong>해서 일렬 문제로 바꾸면 쉬워집니다. 그다음 나머지는 평소처럼 줄 세우기!</p>
<p>중복순열 판단법: "<strong>~마다 몇 가지</strong>를 고르는가?" → 그 가짓수를 밑, 대상의 개수를 지수로 합니다. (편지 3통을 우체통 2개에 → 편지마다 2가지 → $2^3$)</p>
<p>중복순열로 풀 수 있는 대표 상황: 동전 $n$ 개($2^n$), 주사위 $n$ 개($6^n$), 숫자 카드 중복 사용, O/X 퀴즈 $n$ 문제($2^n$)</p>`
      },

      /* ───────────── 5. 조합의 활용 ───────────── */
      {
        title: '조합의 활용과 파스칼의 삼각형',
        body: r`
<p class="lead-line">조합은 "대표 뽑기", "도형의 개수", "분할", "최단 경로" 네 가지 상황에서 폭넓게 쓰입니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>대표 뽑기</strong>: 조건에 맞게 뽑을 때는 "각 집단에서 몇 명씩 뽑는지"를 정한 뒤 곱하고, 조건이 여러 가지로 갈리면 합합니다. 직책(회장·부회장)이 다르면 순열을 함께 씁니다.</li>
<li><strong>도형의 개수</strong>: 점 2개 → 직선(선분), 점 3개 → 삼각형. 단, 한 직선 위의 점들은 도형을 만들지 못하므로 따로 처리합니다.</li>
<li><strong>분할</strong>: 서로 다른 $n$ 명을 몇 개의 조로 나누는 것. 조의 구별 여부가 중요합니다.</li>
<li><strong>최단 경로</strong>: 가로로 $a$ 칸, 세로로 $b$ 칸 가는 최단 경로는 $a+b$ 번의 이동 중 가로 이동 $a$ 번을 고르는 것과 같습니다.</li>
</ul></div>

<div class="formula">
$$\text{볼록 $n$ 각형의 대각선의 수}={}_nC_2-n=\frac{n(n-3)}{2}$$
$$\text{한 직선 위의 점 $k$ 개를 포함한 $n$ 개의 점으로 만드는 삼각형}={}_nC_3-{}_kC_3$$
$$\text{최단 경로(가로 $a$, 세로 $b$)}={}_{a+b}C_a$$
$$_nC_0+{}_nC_1+\cdots+{}_nC_n=2^n$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>대각선</strong>: 볼록 $n$ 각형의 꼭짓점 $n$ 개 중 2개를 이으면 $_nC_2$ 개의 선분이 생기는데, 그중 $n$ 개는 변이므로 빼면 대각선입니다.</p>
<p><strong>삼각형</strong>: 3 점을 뽑는 방법 중 세 점이 한 직선 위에 있는 경우는 삼각형이 되지 못하므로 그만큼 뺍니다.</p>
<p><strong>$2^n$</strong>: $n$ 개 원소의 부분집합을 원소 수별로 센 것이 $_nC_0,\ _nC_1,\cdots,\ _nC_n$ 이고, 전체 부분집합의 수는 $2^n$ 입니다.</p>
</div>

<p><strong>파스칼의 삼각형</strong> — $_nC_r$ 을 늘어놓은 삼각형입니다. 양 끝은 1, 안쪽은 위의 두 수의 합이에요. ($_nC_r={}_{n-1}C_{r-1}+{}_{n-1}C_r$)</p>
<div class="formula">
$$\begin{array}{ccccccccccccc}
 & & & & & & 1 & & & & & & \\
 & & & & & 1 & & 1 & & & & & \\
 & & & & 1 & & 2 & & 1 & & & & \\
 & & & 1 & & 3 & & 3 & & 1 & & & \\
 & & 1 & & 4 & & 6 & & 4 & & 1 & & \\
 & 1 & & 5 & & 10 & & 10 & & 5 & & 1 & \\
 1 & & 6 & & 15 & & 20 & & 15 & & 6 & & 1
\end{array}$$
</div>
<ul>
<li>좌우 대칭: $_nC_r={}_nC_{n-r}$</li>
<li>각 줄의 합: $2^n$ (예: 다섯 번째 줄 $1+4+6+4+1=16=2^4$)</li>
<li>$_6C_2=15$, $_6C_3=20$ 은 맨 아랫줄에서 바로 읽을 수 있어요.</li>
</ul>

<div class="ex"><strong class="label">예시 1 (대표 뽑기)</strong>
<p class="exq">남학생 5명, 여학생 4명 중에서 대표 3명을 뽑을 때, 남학생과 여학생이 모두 포함되는 경우의 수를 구하시오.</p>
<div class="exa">
<p>전체: $_9C_3=84$</p>
<p>남학생만 3명: $_5C_3=10$, 여학생만 3명: $_4C_3=4$</p>
<p>$84-10-4=70$</p>
<p>(확인) 남2·여1: $_5C_2\times4=40$, 남1·여2: $5\times{}_4C_2=30$ → $40+30=70$ ✓</p>
<p><strong>답: 70</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (직책이 있는 대표)</strong>
<p class="exq">6명 중에서 회장 1명, 부회장 1명, 총무 1명을 뽑는 경우의 수와, 그냥 대표 3명을 뽑는 경우의 수를 각각 구하시오.</p>
<div class="exa">
<p>직책이 다르므로 순서가 있는 순열: $_6P_3=6\times5\times4=120$</p>
<p>직책 없이 3명만 뽑으면 조합: $_6C_3=20$</p>
<p><strong>답: 120, 20</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (대각선)</strong>
<p class="exq">볼록 8각형의 대각선의 개수를 구하시오.</p>
<div class="exa">
<p>$_8C_2-8=28-8=20$</p>
<p>(공식 확인) $\dfrac{8\times5}{2}=20$ ✓</p>
<p><strong>답: 20</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (삼각형·직선의 개수)</strong>
<p class="exq">평면 위에 7개의 점이 있다. 이 중 4개의 점은 한 직선 위에 있고, 그 외에는 어느 세 점도 한 직선 위에 있지 않을 때, 세 점을 꼭짓점으로 하는 삼각형의 개수와 두 점을 지나는 서로 다른 직선의 개수를 구하시오.</p>
<div class="exa">
<p><strong>삼각형</strong>: 전체 $_7C_3=35$ 에서 한 직선 위의 4 점 중 3 점을 고른 경우 $_4C_3=4$ 를 뺍니다. $35-4=31$</p>
<p><strong>직선</strong>: 전체 $_7C_2=21$ 에서, 한 직선 위의 4 점이 만드는 $_4C_2=6$ 개의 직선은 사실 모두 같은 직선 1개이므로 $6-1=5$ 를 뺍니다. $21-6+1=16$</p>
<p><strong>답: 31, 16</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (평행사변형의 개수)</strong>
<p class="exq">평행한 직선 4개와 이 직선들과 만나는 또 다른 평행한 직선 3개로 만들어지는 평행사변형의 개수를 구하시오.</p>
<div class="exa">
<p>평행사변형은 한 방향의 평행선에서 2개, 다른 방향의 평행선에서 2개를 뽑으면 하나 만들어집니다.</p>
<p>$_4C_2\times{}_3C_2=6\times3=18$</p>
<p><strong>답: 18</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (분할)</strong>
<p class="exq">서로 다른 6명을 2명씩 3개의 조로 나누는 경우의 수를 구하시오. (조의 이름은 구별하지 않는다.)</p>
<div class="exa">
<p>첫 조 $_6C_2=15$, 둘째 조 $_4C_2=6$, 셋째 조 $_2C_2=1$ → $15\times6\times1=90$</p>
<p>그런데 같은 크기의 조 3개는 순서만 다르게 센 것이 $3!=6$ 번씩 겹치므로 $6$ 으로 나눕니다.</p>
<p>$90\div6=15$</p>
<p><strong>답: 15</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (최단 경로)</strong>
<p class="exq">오른쪽으로 3칸, 위쪽으로 2칸 이동하여 $(0,0)$ 에서 $(3,2)$ 까지 가는 최단 경로의 수를 구하시오.</p>
<div class="exa">
<p>총 5번 이동하며 그중 오른쪽 이동이 3번, 위쪽 이동이 2번입니다. 5번 중 오른쪽으로 갈 3번을 고르면 경로가 정해집니다.</p>
<p>$_5C_3=10$</p>
<p><strong>답: 10</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>대각선의 개수에서 변의 개수 $n$ 을 빼지 않는 실수</li>
<li>한 직선 위의 점으로는 삼각형이 되지 않는다는 조건을 빼먹는 실수. 반대로 직선의 개수는 한 직선 위의 점들이 만드는 직선이 <strong>1개</strong> 라는 점을 놓치기 쉽습니다.</li>
<li>같은 크기로 조를 나눌 때 조의 개수의 팩토리얼($3!$ 등)로 나누지 않는 실수. 조의 이름(A조, B조…)이 구별되면 나누지 않습니다.</li>
<li>"적어도"가 들어간 문제를 직접 세다가 경우를 빠뜨리는 실수 — 여사건을 먼저 떠올리세요.</li>
</ul></div>`,
        tip: r`
<p><strong>"적어도 ~"</strong> 는 거의 항상 <strong>전체 − 반대 경우</strong> 입니다.</p>
<p>대각선의 개수는 $\dfrac{n(n-3)}{2}$ 로 암산하세요. 사각형 2, 오각형 5, 육각형 9, 칠각형 14, 팔각형 20.</p>
<p>최단 경로는 <strong>"전체 이동 횟수 중 한 방향 이동 횟수를 고르기"</strong> → $_{a+b}C_a$. 지나가야 하는 점이 있으면 경로를 나누어 곱합니다. 지나면 안 되는 점은 여사건으로 빼 주세요.</p>
<p>분할 문제는 <strong>묶음의 크기가 같으면 나누기($k!$), 이름이 있으면 나누지 않기</strong> 로 정리하세요.</p>
<p>$_nC_r$ 의 값을 빨리 구하려면 파스칼의 삼각형을 줄마다 더해 가며 만들어도 됩니다. $n\le6$ 정도는 외워 두면 편해요.</p>`
      }
    ],
    examples: [
      {
        q: r`서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 합이 7 또는 11 인 경우의 수를 구하시오.`,
        a: r`<p>합이 7: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ → 6가지</p>
<p>합이 11: $(5,6),(6,5)$ → 2가지</p>
<p>동시에 일어날 수 없으므로 합의 법칙: $6+2=8$</p><p><strong>답: 8</strong></p>`
      },
      {
        q: r`$0,1,2,3,4$ 의 숫자 중에서 서로 다른 숫자 3 개를 택하여 만들 수 있는 세 자리 자연수의 개수를 구하시오.`,
        a: r`<p>백의 자리에는 0 이 올 수 없으므로 4가지, 십의 자리는 0 을 포함하여 4가지, 일의 자리는 3가지입니다.</p>
<p>$4\times4\times3=48$</p><p><strong>답: 48</strong></p>`
      },
      {
        q: r`6명 중에서 회장 1명, 부회장 1명을 뽑는 경우의 수를 구하시오.`,
        a: r`<p>직책이 다르므로 순서가 있습니다. $_6P_2=6\times5=30$</p><p><strong>답: 30</strong></p>`
      },
      {
        q: r`남학생 3명, 여학생 4명 중에서 3명을 뽑을 때, 남학생이 적어도 1명 포함되는 경우의 수를 구하시오.`,
        a: r`<p>여사건(남학생이 0명, 즉 전부 여학생)을 이용합니다.</p>
<p>전체: $_7C_3=35$, 전부 여학생: $_4C_3=4$</p>
<p>$35-4=31$</p><p><strong>답: 31</strong></p>`
      },
      {
        q: r`A, B, C, D, E 5명이 일렬로 설 때 A와 B가 이웃하는 경우의 수를 구하시오.`,
        a: r`<p>A, B를 한 덩어리로 묶으면 4개를 나열: $4!=24$</p>
<p>덩어리 안에서 A, B 순서: $2!=2$</p>
<p>$24\times2=48$</p><p><strong>답: 48</strong></p>`
      },
      {
        q: r`6명이 원탁에 둘러앉을 때, 특정한 두 사람 A, B 가 이웃하여 앉는 경우의 수를 구하시오.`,
        a: r`<p>A, B 를 한 덩어리로 묶으면 5개의 원순열: $(5-1)!=24$</p>
<p>덩어리 안의 순서: $2!=2$</p>
<p>$24\times2=48$</p><p><strong>답: 48</strong></p>`
      }
    ]
  });
})();

  

/* 고1 수학 · 4. 행렬 (공통수학1) — 교과서·개념서 수준으로 확장한 개념 설명 */
(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'matrix', no: 4, part: '공통수학1', title: '행렬',
    summary: '행렬의 뜻, 덧셈·뺄셈·실수배, 곱셈, 단위행렬과 거듭제곱, 활용',
    sections: [
      /* ───────────── 0. 행렬이란? ───────────── */
      {
        title: '행렬이란?',
        body: r`
<p class="lead-line">행렬은 "수를 표처럼 직사각형 모양으로 묶어 한 덩어리로 다루는 도구"입니다. 먼저 읽는 법(행·열·성분)과 크기 표기만 정확히 익히면 이 단원의 절반은 끝나요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>행렬</strong>은 수나 문자를 직사각형 모양으로 배열하고 괄호로 묶은 것입니다. 배열된 각각의 수를 행렬의 <strong>성분</strong>이라 해요.</p>
<ul>
<li><strong>행</strong>: 가로줄. 위에서부터 제1행, 제2행, …</li>
<li><strong>열</strong>: 세로줄. 왼쪽부터 제1열, 제2열, …</li>
<li><strong>$m\times n$ 행렬</strong>: 행이 $m$ 개, 열이 $n$ 개인 행렬 ("$m$ 바이 $n$ 행렬", <strong>행 먼저, 열 나중</strong>)</li>
<li><strong>$(i,j)$ 성분</strong> $a_{ij}$ : $i$ 행 $j$ 열에 있는 성분 (아래 첨자는 <strong>행 번호 → 열 번호</strong> 순서)</li>
<li><strong>정사각행렬</strong>: 행의 수와 열의 수가 같은 행렬. $n\times n$ 이면 $n$ 차 정사각행렬이라 부르고, 왼쪽 위에서 오른쪽 아래로 가는 성분 $a_{11},a_{22},\ldots$ 를 <strong>대각성분</strong>이라 합니다.</li>
</ul></div>

<div class="formula">
$$A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{pmatrix}\quad\Rightarrow\quad 2\times3\text{ 행렬 (2행 3열)}$$
</div>
<p>예를 들어 $A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ 이면 $a_{12}=2$ (1행 2열), $a_{23}=6$ (2행 3열), $a_{21}=4$ 입니다.</p>

<p><strong>① 성분의 규칙으로 행렬 만들기</strong> — $a_{ij}$ 가 $i,j$ 의 식으로 주어지면 번호를 하나씩 대입합니다.</p>
<div class="formula">
$$2\times2\text{ 행렬: }\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix},\qquad 3\times2\text{ 행렬: }\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\\a_{31}&a_{32}\end{pmatrix}$$
</div>
<ul>
<li>먼저 <strong>틀(크기)</strong>부터 그립니다. 행이 몇 개, 열이 몇 개인지가 $i$ 와 $j$ 의 범위를 정해요.</li>
<li>그다음 각 칸의 $(i,j)$ 를 식에 대입합니다. 반드시 <strong>첫째 자리 = 행, 둘째 자리 = 열</strong> 입니다.</li>
<li>조건에 따라 식이 달라지는 경우 ($i=j$ 일 때 / $i\ne j$ 일 때, $i\ge j$ 일 때 / $i\lt j$ 일 때)는 칸마다 어느 조건에 속하는지 먼저 확인하세요.</li>
</ul>

<p><strong>② 두 행렬이 같을 조건</strong></p>
<div class="def"><strong class="label">행렬의 상등</strong>
<p>두 행렬 $A,B$ 가 <strong>크기가 같고</strong>, <strong>대응하는 성분이 모두 같을 때</strong> $A=B$ 라 합니다. 크기가 다르면 성분이 같아 보여도 서로 다른 행렬이에요.</p></div>
<div class="formula">
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}p&q\\r&s\end{pmatrix}\iff a=p,\ b=q,\ c=r,\ d=s$$
</div>
<p>문자가 들어 있는 행렬 등식은 성분끼리 <strong>연립방정식</strong>이 됩니다.</p>

<p><strong>③ 특별한 행렬 맛보기</strong></p>
<ul>
<li><strong>영행렬 $O$</strong> : 모든 성분이 0인 행렬. 예) $\begin{pmatrix}0&0\\0&0\end{pmatrix}$</li>
<li><strong>단위행렬 $E$</strong> : 대각성분이 모두 1이고 나머지가 0인 정사각행렬. 예) $E=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ (자세한 성질은 뒤에서 배워요.)</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>"행 먼저, 열 나중"</strong>은 약속입니다. 책의 줄(행)을 먼저 찾고 그 줄에서 몇 번째 글자(열)인지를 찾는 것과 같아요. 영화관 좌석표를 "3열 5번"이라고 읽는 것처럼 $a_{35}$ 는 "3행 5열"입니다.</p>
<p><strong>크기가 다르면 다른 행렬</strong>인 이유: 행렬은 "모양이 있는 표"이기 때문에, 수는 같아도 칸의 배치가 다르면 표가 다르듯이 서로 다른 대상으로 취급합니다. ($(1\ \ 2)$ 와 $\begin{pmatrix}1\\2\end{pmatrix}$ 는 다른 행렬)</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$a_{ij}=i+2j$ 인 $2\times3$ 행렬 $A$ 를 구하시오.</p>
<div class="exa">
<p>행 2개, 열 3개이므로 $i=1,2$, $j=1,2,3$ 을 차례로 대입합니다.</p>
<p>1행: $a_{11}=1+2=3,\ a_{12}=1+4=5,\ a_{13}=1+6=7$</p>
<p>2행: $a_{21}=2+2=4,\ a_{22}=2+4=6,\ a_{23}=2+6=8$</p>
<p><strong>답: $\begin{pmatrix}3&5&7\\4&6&8\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$a_{ij}=\begin{cases}1&(i=j)\\ i+j&(i\ne j)\end{cases}$ 인 $2\times2$ 행렬 $A$ 를 구하시오.</p>
<div class="exa">
<p>대각선 칸 $(1,1),(2,2)$ 는 $i=j$ 이므로 1입니다.</p>
<p>나머지 칸은 $i\ne j$ 이므로 $a_{12}=1+2=3,\ a_{21}=2+1=3$.</p>
<p><strong>답: $\begin{pmatrix}1&3\\3&1\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$\begin{pmatrix}x+y&2\\3&x-y\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix}$ 일 때, 실수 $x,\ y$ 의 값을 구하시오.</p>
<div class="exa">
<p>크기가 같으므로 대응하는 성분이 같아야 합니다. (2와 2, 3과 3은 이미 같아요.)</p>
<p>$x+y=7,\quad x-y=1$</p>
<p>두 식을 더하면 $2x=8$ 이므로 $x=4$, 빼면 $2y=6$ 이므로 $y=3$.</p>
<p><strong>답: $x=4,\ y=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$a_{ij}=i\times j$ 인 $3\times3$ 행렬 $A$ 의 모든 성분의 합과 대각성분의 합 $a_{11}+a_{22}+a_{33}$ 을 각각 구하시오.</p>
<div class="exa">
<p>$A=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}$</p>
<p>행별 합: $6,\ 12,\ 18$ 이므로 전체 합은 $6+12+18=36$.</p>
<p>대각성분의 합: $1+4+9=14$.</p>
<p><strong>답: 전체 합 36, 대각성분의 합 14</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$a_{12}$ 를 "2행 1열"로 읽는 실수 — 첫 번호가 <strong>행</strong>입니다.</li>
<li>$2\times3$ 행렬을 "열이 2개, 행이 3개"로 착각 — $2\times3$ 은 <strong>2행 3열</strong>입니다.</li>
<li>조건이 나뉜 식에서 $(i,j)$ 가 어느 경우에 해당하는지 확인하지 않고 한 식만 쓰는 실수</li>
<li>행렬 등식에서 크기를 확인하지 않고 성분만 비교하는 실수</li>
</ul></div>`,
        tip: r`
<p><strong>"행 먼저, 열 나중"</strong> — 크기도, 성분 번호도 모두 이 순서입니다. $m\times n$ 은 "$m$ 행 $n$ 열", $a_{ij}$ 는 "$i$ 행 $j$ 열".</p>
<p><strong>$a_{ij}$ 행렬 빨리 만들기</strong> : 칸에 번호를 먼저 써 두세요. 예를 들어 $2\times3$ 이면
$\begin{pmatrix}(1,1)&(1,2)&(1,3)\\(2,1)&(2,2)&(2,3)\end{pmatrix}$ 를 그린 뒤 하나씩 식에 넣으면 실수가 없습니다.</p>
<p><strong>전체 합이 필요할 때</strong>는 행렬을 다 쓰지 말고 <strong>행별로 합</strong>을 구해서 더하세요. $a_{ij}=i\times j$ 이면 합은 $(1+2+3)\times(1+2+3)=36$ 처럼 곱의 꼴로 한 번에 구할 수도 있습니다.</p>
<p><strong>$i-j$ 꼴 (대각선 기준 대칭)</strong>: $a_{ij}=i-j$ 이면 대각성분은 모두 0, 대각선 반대편 성분은 부호만 반대입니다. 전체 합은 0이에요.</p>`
      },

      /* ───────────── 1. 덧셈, 뺄셈, 실수배 ───────────── */
      {
        title: '덧셈, 뺄셈, 실수배',
        body: r`
<p class="lead-line">행렬의 덧셈·뺄셈·실수배는 "같은 자리끼리 계산"하는 것이 전부입니다. 문자식 계산과 똑같이 하되, 크기가 같아야 한다는 점만 기억하세요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>행렬의 덧셈·뺄셈</strong>은 <strong>크기가 같은</strong> 두 행렬에서만 정의됩니다. 같은 위치의 성분끼리 더하거나 뺍니다.</p>
<p><strong>행렬의 실수배</strong> $kA$ 는 $A$ 의 <strong>모든 성분에 $k$ 를 곱한</strong> 행렬입니다. (일부 성분에만 곱하면 안 됩니다.)</p></div>

<div class="formula">
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\pm\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}a\pm p&b\pm q\\c\pm r&d\pm s\end{pmatrix},\qquad k\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}ka&kb\\kc&kd\end{pmatrix}$$
</div>

<p><strong>계산 법칙</strong> — 같은 크기의 행렬 $A,B,C$ 와 실수 $k,l$ 에 대하여 다음이 성립합니다. 즉 <strong>문자식처럼 계산해도 됩니다</strong>.</p>
<div class="formula">
$$A+B=B+A,\qquad (A+B)+C=A+(B+C)$$
$$A+O=A,\qquad A+(-A)=O,\qquad A-B=A+(-B)$$
$$k(A+B)=kA+kB,\qquad (k+l)A=kA+lA,\qquad (kl)A=k(lA)$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>행렬의 덧셈은 "성분마다 실수의 덧셈을 하나씩 한 것"에 불과합니다. 실수의 덧셈은 교환·결합법칙이 성립하므로, 모든 칸에서 성립하는 것은 행렬 전체에서도 성립해요. 분배법칙도 칸마다 $k(a+p)=ka+kp$ 가 성립하기 때문입니다.</p>
<p>크기가 다르면 짝지을 칸이 없는 성분이 생겨서 계산 자체가 정의되지 않습니다.</p>
</div>

<p><strong>② 행렬로 이루어진 방정식 풀기</strong></p>
<ul>
<li>$A+X=B$ 이면 $X=B-A$ (일반 방정식의 이항과 같아요.)</li>
<li>$A+B=P,\ A-B=Q$ 이면 두 식을 더해 $2A=P+Q$, 빼서 $2B=P-Q$ → 연립방정식 풀이 그대로입니다.</li>
<li>$2A+B=P,\ A-B=Q$ 이면 두 식을 더해 $3A=P+Q$ 로 $B$ 를 없앱니다.</li>
</ul>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$A=\begin{pmatrix}1&2\\3&4\end{pmatrix},\ B=\begin{pmatrix}5&-1\\0&2\end{pmatrix}$ 일 때 $A+B,\ A-B,\ 3A$ 를 구하시오.</p>
<div class="exa">
<p>$A+B=\begin{pmatrix}1+5&2+(-1)\\3+0&4+2\end{pmatrix}=\begin{pmatrix}6&1\\3&6\end{pmatrix}$</p>
<p>$A-B=\begin{pmatrix}1-5&2-(-1)\\3-0&4-2\end{pmatrix}=\begin{pmatrix}-4&3\\3&2\end{pmatrix}$</p>
<p>$3A=\begin{pmatrix}3&6\\9&12\end{pmatrix}$</p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$A=\begin{pmatrix}2&1\\0&-1\end{pmatrix},\ B=\begin{pmatrix}1&0\\2&3\end{pmatrix}$ 일 때 $2A-3B$ 를 구하시오.</p>
<div class="exa">
<p>먼저 실수배를 합니다. $2A=\begin{pmatrix}4&2\\0&-2\end{pmatrix},\quad 3B=\begin{pmatrix}3&0\\6&9\end{pmatrix}$</p>
<p>$2A-3B=\begin{pmatrix}4-3&2-0\\0-6&-2-9\end{pmatrix}=\begin{pmatrix}1&2\\-6&-11\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}1&2\\-6&-11\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$A+X=B$ 를 만족하는 행렬 $X$ 를 구하시오. (단, $A=\begin{pmatrix}1&0\\2&3\end{pmatrix},\ B=\begin{pmatrix}4&1\\2&5\end{pmatrix}$)</p>
<div class="exa">
<p>양변에서 $A$ 를 빼면 $X=B-A$ 입니다.</p>
<p>$X=\begin{pmatrix}4-1&1-0\\2-2&5-3\end{pmatrix}=\begin{pmatrix}3&1\\0&2\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}3&1\\0&2\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">두 행렬 $A,\ B$ 에 대하여 $A+B=\begin{pmatrix}4&2\\1&6\end{pmatrix},\ A-B=\begin{pmatrix}2&0\\-1&2\end{pmatrix}$ 일 때 $A$ 와 $B$ 를 구하시오.</p>
<div class="exa">
<p>두 식을 변끼리 더하면 $2A=\begin{pmatrix}6&2\\0&8\end{pmatrix}$ 이므로 $A=\begin{pmatrix}3&1\\0&4\end{pmatrix}$.</p>
<p>$B=(A+B)-A=\begin{pmatrix}4-3&2-1\\1-0&6-4\end{pmatrix}=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.</p>
<p>검산: $A-B=\begin{pmatrix}2&0\\-1&2\end{pmatrix}$ ✓</p>
<p><strong>답: $A=\begin{pmatrix}3&1\\0&4\end{pmatrix},\ B=\begin{pmatrix}1&1\\1&2\end{pmatrix}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>크기가 다른 행렬을 더하려는 실수 ($2\times2$ 와 $2\times3$ 은 더할 수 없음)</li>
<li>$kA$ 에서 $k$ 를 <strong>한 성분에만</strong> 곱하는 실수</li>
<li>$A-B$ 에서 $B$ 의 <strong>음수 성분</strong>의 부호 처리 오류: $2-(-1)=3$</li>
<li>$2A-3B$ 에서 실수배를 하기 전에 뺄셈부터 하려는 실수 — 실수배가 먼저입니다.</li>
</ul></div>`,
        tip: r`
<p><strong>연립방정식 풀 듯이</strong> — $A+B=P,\ A-B=Q$ 이면 $A=\dfrac{P+Q}{2},\ B=\dfrac{P-Q}{2}$. 성분마다 평균과 반 차이만 구하면 됩니다.</p>
<p>$2A+B=P,\ A-B=Q$ 처럼 계수가 다를 때는 <strong>한 문자가 사라지도록 더하거나 빼서</strong> ($B$ 가 사라지게 두 식을 더함) 먼저 $A$ 를 구하고, 나머지를 구합니다.</p>
<p><strong>검산 습관</strong>: 구한 $A,B$ 를 원래 식에 다시 대입해서 한 성분이라도 맞는지 확인하세요. 한 칸만 맞춰봐도 부호 실수가 대부분 잡힙니다.</p>
<p>성분이 많을 때는 칸마다 <strong>식을 한 줄로 써서</strong> 계산하세요: $(1,1)$ 성분 $2\cdot2-3\cdot1=1$, $(1,2)$ 성분 $2\cdot1-3\cdot0=2$ …</p>`
      },

      /* ───────────── 2. 행렬의 곱셈 ───────────── */
      {
        title: '행렬의 곱셈',
        body: r`
<p class="lead-line">곱셈은 "앞 행렬의 행(가로) × 뒤 행렬의 열(세로)"을 짝지어 곱해 더하는 것입니다. 덧셈과 달리 <strong>교환법칙이 성립하지 않는다</strong>는 점이 이 단원의 핵심 포인트예요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$A$ 가 $m\times n$ 행렬, $B$ 가 $n\times p$ 행렬일 때, <strong>$A$ 의 열의 수와 $B$ 의 행의 수가 같으면</strong> 곱 $AB$ 를 정의하고, 결과는 $m\times p$ 행렬입니다.</p>
<p>$AB$ 의 $(i,j)$ 성분 = <strong>$A$ 의 $i$ 행의 성분</strong>과 <strong>$B$ 의 $j$ 열의 성분</strong>을 차례로 곱해서 모두 더한 값</p></div>

<div class="formula">
$$(m\times n)\cdot(n\times p)=(m\times p)\qquad\text{(가운데 두 수가 같아야 곱할 수 있고, 바깥 두 수가 결과의 크기)}$$
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}ap+br&aq+bs\\cp+dr&cq+ds\end{pmatrix}$$
$$\begin{pmatrix}a&b&c\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}ax+by+cz\end{pmatrix}$$
</div>

<div class="why"><strong class="label">왜 이렇게 곱할까?</strong>
<p>행렬의 곱은 "연립일차방정식을 한 줄로 쓰기 위해" 만들어진 계산입니다. $\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}$ 이므로, 연립방정식 $ax+by=e,\ cx+dy=f$ 가 $A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}e\\f\end{pmatrix}$ 한 줄이 됩니다.</p>
<p>또 곱 $AB$ 는 "$B$ 로 바꾼 뒤 그 결과를 $A$ 로 다시 바꾸는" 연속 작업을 나타냅니다. 순서를 바꾸면 결과가 달라지는 것이 자연스럽죠. (옷을 입은 뒤 외투를 입는 것과, 외투를 입은 뒤 옷을 입는 것은 다르듯이!)</p>
</div>

<p><strong>① 계산 방법</strong> — 성분 하나를 구할 때마다 "행 → 와 열 ↓"를 손으로 그려 보세요. 예를 들어 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}5&6\\7&8\end{pmatrix}$ 이면</p>
<div class="formula">
$$AB=\begin{pmatrix}1\cdot5+2\cdot7&1\cdot6+2\cdot8\\3\cdot5+4\cdot7&3\cdot6+4\cdot8\end{pmatrix}=\begin{pmatrix}19&22\\43&50\end{pmatrix}$$
</div>

<p><strong>② 곱셈의 성질</strong> — 곱셈이 정의되는 행렬 $A,B,C$ 와 실수 $k$ 에 대하여</p>
<div class="formula">
$$(AB)C=A(BC)\ \text{(결합법칙)},\qquad A(B+C)=AB+AC,\ \ (A+B)C=AC+BC\ \text{(분배법칙)}$$
$$(kA)B=A(kB)=k(AB)$$
$$AB\ne BA\ \text{일 수 있다 (교환법칙 불성립)}$$
</div>

<p><strong>③ 거듭제곱</strong> — 정사각행렬 $A$ 에 대하여 $A^2=AA,\ A^3=A^2A,\ \ldots$ 로 정의합니다. <strong>규칙을 찾아</strong> 큰 지수의 거듭제곱을 구하는 문제가 자주 나와요.</p>
<ul>
<li><strong>대각행렬</strong> (대각성분 외에는 모두 0): $\begin{pmatrix}a&0\\0&b\end{pmatrix}^n=\begin{pmatrix}a^n&0\\0&b^n\end{pmatrix}$</li>
<li>$\begin{pmatrix}1&k\\0&1\end{pmatrix}^n=\begin{pmatrix}1&nk\\0&1\end{pmatrix}$ (위쪽 성분이 $k,2k,3k,\ldots$ 로 늘어남)</li>
<li>$A^2=-E$ 같은 관계가 나오면 $A^4=E$ → <strong>4개씩 반복</strong>하므로 지수를 4로 나눈 나머지로 계산</li>
</ul>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$A=\begin{pmatrix}2&1\\0&3\end{pmatrix},\ B=\begin{pmatrix}1&-1\\4&2\end{pmatrix}$ 일 때 $AB$ 와 $BA$ 를 구하시오.</p>
<div class="exa">
<p>$AB=\begin{pmatrix}2\cdot1+1\cdot4&2\cdot(-1)+1\cdot2\\0\cdot1+3\cdot4&0\cdot(-1)+3\cdot2\end{pmatrix}=\begin{pmatrix}6&0\\12&6\end{pmatrix}$</p>
<p>$BA=\begin{pmatrix}1\cdot2+(-1)\cdot0&1\cdot1+(-1)\cdot3\\4\cdot2+2\cdot0&4\cdot1+2\cdot3\end{pmatrix}=\begin{pmatrix}2&-2\\8&10\end{pmatrix}$</p>
<p><strong>답: $AB=\begin{pmatrix}6&0\\12&6\end{pmatrix},\ BA=\begin{pmatrix}2&-2\\8&10\end{pmatrix}$</strong> ($AB\ne BA$)</p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$A=\begin{pmatrix}1&0&2\\-1&3&1\end{pmatrix},\ B=\begin{pmatrix}2&1\\0&-1\\1&4\end{pmatrix}$ 일 때 $AB$ 를 구하고, $BA$ 의 크기도 말하시오.</p>
<div class="exa">
<p>$A$ 는 $2\times3$, $B$ 는 $3\times2$ 이므로 $AB$ 는 $2\times2$ 행렬입니다.</p>
<p>$(1,1)$: $1\cdot2+0\cdot0+2\cdot1=4$,　$(1,2)$: $1\cdot1+0\cdot(-1)+2\cdot4=9$</p>
<p>$(2,1)$: $(-1)\cdot2+3\cdot0+1\cdot1=-1$,　$(2,2)$: $(-1)\cdot1+3\cdot(-1)+1\cdot4=0$</p>
<p>$AB=\begin{pmatrix}4&9\\-1&0\end{pmatrix}$. 한편 $BA$ 는 $(3\times2)(2\times3)$ 이므로 $3\times3$ 행렬이어서 $AB$ 와 크기부터 다릅니다.</p>
<p><strong>답: $AB=\begin{pmatrix}4&9\\-1&0\end{pmatrix}$, $BA$ 는 $3\times3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$A=\begin{pmatrix}1&2\\-1&0\end{pmatrix}$ 일 때 $A^2$ 을 구하시오.</p>
<div class="exa">
<p>$A^2=AA=\begin{pmatrix}1\cdot1+2\cdot(-1)&1\cdot2+2\cdot0\\(-1)\cdot1+0\cdot(-1)&(-1)\cdot2+0\cdot0\end{pmatrix}=\begin{pmatrix}-1&2\\-1&-2\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}-1&2\\-1&-2\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$ 일 때 $A^{10}$ 을 구하시오.</p>
<div class="exa">
<p>$A^2=\begin{pmatrix}1&3\\0&1\end{pmatrix}\begin{pmatrix}1&3\\0&1\end{pmatrix}=\begin{pmatrix}1&6\\0&1\end{pmatrix}$, $A^3=A^2A=\begin{pmatrix}1&9\\0&1\end{pmatrix}$</p>
<p>위쪽 성분이 $3,6,9,\ldots$ 로 늘어나므로 $A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}$ 입니다.</p>
<p><strong>답: $A^{10}=\begin{pmatrix}1&30\\0&1\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 일 때 $A^{2025}$ 을 구하시오.</p>
<div class="exa">
<p>$A^2=\begin{pmatrix}0\cdot0+(-1)\cdot1&0\cdot(-1)+(-1)\cdot0\\1\cdot0+0\cdot1&1\cdot(-1)+0\cdot0\end{pmatrix}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-E$</p>
<p>따라서 $A^4=(-E)(-E)=E$ 이고, $A$ 의 거듭제곱은 4개씩 반복됩니다.</p>
<p>$2025=4\times506+1$ 이므로 $A^{2025}=(A^4)^{506}A=E^{506}A=A$.</p>
<p><strong>답: $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$A=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$ 일 때 $A^5$ 을 구하시오.</p>
<div class="exa">
<p>대각성분 외의 성분이 모두 0인 행렬이므로 대각성분만 거듭제곱하면 됩니다.</p>
<p>$A^5=\begin{pmatrix}2^5&0\\0&(-1)^5\end{pmatrix}=\begin{pmatrix}32&0\\0&-1\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}32&0\\0&-1\end{pmatrix}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>크기를 확인하지 않고 곱하는 실수 — 앞 행렬의 <strong>열의 수 = 뒤 행렬의 행의 수</strong> 여야 합니다.</li>
<li>같은 위치끼리 곱하는 실수 ($\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5&6\\7&8\end{pmatrix}\ne\begin{pmatrix}5&12\\21&32\end{pmatrix}$)</li>
<li>$AB=BA$ 라고 생각하고 순서를 마음대로 바꾸는 실수</li>
<li>$A^2$ 을 각 성분의 제곱으로 계산하는 실수 ($A^2=AA$ 입니다. 대각행렬만 성분별 거듭제곱)</li>
<li>음수 성분 곱셈에서 괄호 없이 계산해 부호가 틀리는 실수 ($1\cdot2+(-1)\cdot3$)</li>
</ul></div>`,
        tip: r`
<p><strong>곱하기 전에 크기부터!</strong> $(m\times n)(n\times p)$ — 가운데가 같은지 확인하고, 결과 크기($m\times p$)를 먼저 그려 놓으면 빈칸을 채우는 문제가 됩니다.</p>
<p><strong>손가락 계산법</strong> : 왼손 검지는 앞 행렬의 <strong>행을 따라 →</strong>, 오른손 검지는 뒤 행렬의 <strong>열을 따라 ↓</strong> 움직이며 만나는 수끼리 곱해서 더합니다.</p>
<p><strong>$A^n$ 규칙 찾기</strong> : 먼저 $A^2,\ A^3$ 까지만 구해 보고, (i) 성분이 등차수열로 늘어나는지 (ii) $A^2=-E,\ E$ 처럼 주기가 생기는지 (iii) 대각행렬인지 확인하세요. 지수가 크면 대부분 이 셋 중 하나입니다.</p>
<p><strong>$AB$ 와 $BA$ 를 둘 다 구할 때</strong>는 같은 숫자 곱이 자주 반복되니, 곱셈표를 먼저 만들어 두면 빨라요.</p>
<p>$(A+B)^2$ 은 $A^2+AB+BA+B^2$ 입니다. $2AB$ 로 묶어도 되는 때는 <strong>$AB=BA$ 일 때만</strong>입니다.</p>`
      },

      /* ───────────── 3. 영행렬·단위행렬과 곱셈의 성질 (추가) ───────────── */
      {
        title: '영행렬·단위행렬과 곱셈의 성질',
        body: r`
<p class="lead-line">영행렬은 "행렬의 0", 단위행렬은 "행렬의 1"입니다. 이 둘을 이용하면 행렬의 식을 문자식처럼 변형할 수 있지만, <strong>실수에서 되던 일부 성질은 행렬에서 성립하지 않으니</strong> 구별해서 알아 두세요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>영행렬 $O$</strong> : 모든 성분이 0인 행렬. 모든 행렬 $A$ 에 대하여 $A+O=A$, $AO=OA=O$.</li>
<li><strong>단위행렬 $E$</strong> : 대각성분이 1이고 나머지가 0인 정사각행렬. $E=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ (2차). 크기가 맞는 모든 정사각행렬 $A$ 에 대하여 $AE=EA=A$.</li>
</ul></div>

<div class="formula">
$$AE=EA=A,\qquad E^n=E,\qquad AO=OA=O$$
$$(A+B)^2=A^2+AB+BA+B^2,\qquad (A-B)^2=A^2-AB-BA+B^2$$
$$(A+B)(A-B)=A^2-AB+BA-B^2$$
$$(A+E)(A-E)=A^2-E,\qquad (A+E)^2=A^2+2A+E\quad(E\text{ 는 모든 행렬과 교환 가능})$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>$AE=A$ 확인</strong> : $\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}=\begin{pmatrix}a\cdot1+b\cdot0&a\cdot0+b\cdot1\\c\cdot1+d\cdot0&c\cdot0+d\cdot1\end{pmatrix}=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ — 단위행렬은 곱해도 아무것도 바꾸지 않습니다. 실수의 1과 같은 역할이에요.</p>
<p><strong>$(A+B)^2$ 전개</strong> : $(A+B)(A+B)=A(A+B)+B(A+B)=A^2+AB+BA+B^2$. 분배법칙은 성립하지만 곱의 순서를 바꿀 수 없어서 $AB$ 와 $BA$ 가 따로 남습니다.</p>
<p>그런데 $E$ 는 모든 행렬과 교환이 가능($AE=EA$)하므로 $E$ 가 낀 식은 일반 곱셈공식처럼 전개해도 됩니다.</p>
</div>

<p><strong>실수와 달라지는 점</strong></p>
<ul>
<li>$AB\ne BA$ 일 수 있음 → 곱셈공식에서 $2AB$ 를 쓸 수 없고, $(AB)^2\ne A^2B^2$ 일 수 있음</li>
<li>$AB=O$ 이어도 $A=O$ 또는 $B=O$ 라고 할 수 <strong>없음</strong> (영인자의 존재)</li>
<li>$AB=AC$ 이어도 $B=C$ 라고 할 수 <strong>없음</strong> (양변을 $A$ 로 "나눌" 수 없음)</li>
<li>$A^2=O$ 이어도 $A=O$ 가 아닐 수 있음</li>
</ul>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\ B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$ 일 때 $(A+B)^2$ 과 $A^2+2AB+B^2$ 을 각각 구하여 비교하시오.</p>
<div class="exa">
<p>$A+B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ 이므로 $(A+B)^2=\begin{pmatrix}2\cdot2+1\cdot1&2\cdot1+1\cdot2\\1\cdot2+2\cdot1&1\cdot1+2\cdot2\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$</p>
<p>$A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix},\ B^2=\begin{pmatrix}1&0\\2&1\end{pmatrix},\ AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ 이므로</p>
<p>$A^2+2AB+B^2=\begin{pmatrix}1+4+1&2+2+0\\0+2+2&1+2+1\end{pmatrix}=\begin{pmatrix}6&4\\4&4\end{pmatrix}$</p>
<p>두 결과가 다릅니다. ($BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}\ne AB$ 이기 때문이에요.)</p>
<p><strong>답: $(A+B)^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}\ne A^2+2AB+B^2=\begin{pmatrix}6&4\\4&4\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$A=\begin{pmatrix}1&1\\1&1\end{pmatrix},\ B=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ 일 때 $AB$ 를 구하고, $A\ne O,\ B\ne O$ 이지만 $AB=O$ 임을 확인하시오.</p>
<div class="exa">
<p>$AB=\begin{pmatrix}1\cdot1+1\cdot(-1)&1\cdot(-1)+1\cdot1\\1\cdot1+1\cdot(-1)&1\cdot(-1)+1\cdot1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O$</p>
<p>실수에서는 $ab=0$ 이면 $a=0$ 또는 $b=0$ 이지만, 행렬에서는 성립하지 않습니다.</p>
<p><strong>답: $AB=O$ (그러나 $A\ne O,\ B\ne O$)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 일 때 $A^2-3A+2E$ 를 구하시오.</p>
<div class="exa">
<p>$A^2=\begin{pmatrix}1\cdot1+1\cdot0&1\cdot1+1\cdot2\\0\cdot1+2\cdot0&0\cdot1+2\cdot2\end{pmatrix}=\begin{pmatrix}1&3\\0&4\end{pmatrix}$</p>
<p>$3A=\begin{pmatrix}3&3\\0&6\end{pmatrix},\quad 2E=\begin{pmatrix}2&0\\0&2\end{pmatrix}$</p>
<p>$A^2-3A+2E=\begin{pmatrix}1-3+2&3-3+0\\0-0+0&4-6+2\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$</p>
<p><strong>답: $O$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$A=\begin{pmatrix}1&2\\0&1\end{pmatrix},\ B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$ 일 때 $(A+B)^2-(A^2+2AB+B^2)$ 을 구하시오.</p>
<div class="exa">
<p>$(A+B)^2=A^2+AB+BA+B^2$ 이므로 주어진 식은 $BA-AB$ 입니다.</p>
<p>$AB=\begin{pmatrix}1\cdot1+2\cdot3&1\cdot0+2\cdot1\\0\cdot1+1\cdot3&0\cdot0+1\cdot1\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix}$</p>
<p>$BA=\begin{pmatrix}1\cdot1+0\cdot0&1\cdot2+0\cdot1\\3\cdot1+1\cdot0&3\cdot2+1\cdot1\end{pmatrix}=\begin{pmatrix}1&2\\3&7\end{pmatrix}$</p>
<p>$BA-AB=\begin{pmatrix}1-7&2-2\\3-3&7-1\end{pmatrix}=\begin{pmatrix}-6&0\\0&6\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}-6&0\\0&6\end{pmatrix}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(A+B)^2=A^2+2AB+B^2$ 로 쓰는 실수 — <strong>$AB=BA$ 일 때만</strong> 성립합니다.</li>
<li>$AB=O$ 이니까 $A=O$ 또는 $B=O$ 라고 결론내리는 실수</li>
<li>$A^2=A\cdot A$ 에서 단위행렬 대신 숫자 1을 쓰는 실수: $A^2-3A+2$ 가 아니라 <strong>$A^2-3A+2E$</strong> 로 써야 합니다. (행렬과 수를 더할 수 없음)</li>
<li>$AB=AC$ 에서 양변을 $A$ 로 나누어 $B=C$ 라고 하는 실수</li>
</ul></div>`,
        tip: r`
<p><strong>곱셈공식 쓸 수 있는지 판단하기</strong> : $(A+B)^2$ 의 $2AB$ 가 필요하면 먼저 "$AB=BA$ 인가?"를 확인하세요. 둘 중 하나가 $E$ 의 실수배이거나, 같은 행렬의 다항식끼리이면 교환이 가능합니다. ($A$ 와 $A^2$, $A$ 와 $E$)</p>
<p><strong>수를 행렬로</strong> : 식에 상수항이 있으면 반드시 $E$ 를 붙여서 행렬로 만든 뒤 계산합니다. $A^2-3A+2\ \Rightarrow\ A^2-3A+2E$.</p>
<p>이차 정사각행렬 $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 는 $A^2-(a+d)A+(ad-bc)E=O$ 를 만족합니다. (케일리-해밀턴 정리) 위 예시 3은 $a+d=3,\ ad-bc=2$ 인 경우입니다. 거듭제곱 계산을 크게 줄여 주는 비법이에요.</p>`
      },

      /* ───────────── 4. 행렬의 활용 (추가) ───────────── */
      {
        title: '행렬의 활용',
        body: r`
<p class="lead-line">행렬은 "표로 정리된 자료"를 한꺼번에 계산하는 도구입니다. 판매량 표와 가격 표를 곱하면 매출이 나오는 것이 대표적이에요.</p>

<div class="def"><strong class="label">개념</strong>
<p>표(예: 가게별 판매량, 월별 판매량, 가격표)를 <strong>행과 열의 의미를 정해서</strong> 행렬로 나타내면,</p>
<ul>
<li>같은 종류의 표를 <strong>합쳐서</strong> 더할 때 → 행렬의 <strong>덧셈</strong></li>
<li>같은 표를 몇 배 해서 늘리거나 줄일 때 → <strong>실수배</strong></li>
<li>(수량) × (단가)처럼 "곱해서 모두 더할" 때 → <strong>행렬의 곱셈</strong></li>
</ul></div>

<p>곱셈이 이렇게 쓰이는 이유는, 성분 하나가 "$\text{수량}_1\times\text{단가}_1+\text{수량}_2\times\text{단가}_2+\cdots$" 모양이기 때문입니다. 이것이 바로 행렬의 곱 $(i,j)$ 성분의 계산과 같아요.</p>

<div class="formula">
$$\underbrace{\begin{pmatrix}\text{(가게1) 사과 수}&\text{배 수}\\\text{(가게2) 사과 수}&\text{배 수}\end{pmatrix}}_{\text{판매량}}\ \underbrace{\begin{pmatrix}\text{사과 가격}\\\text{배 가격}\end{pmatrix}}_{\text{가격}}=\underbrace{\begin{pmatrix}\text{가게1 매출}\\\text{가게2 매출}\end{pmatrix}}_{\text{매출}}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>판매량 행렬의 열(사과·배)과 가격 행렬의 행(사과·배)이 <strong>같은 물건을 같은 순서로</strong> 가리키기 때문에 곱할 수 있습니다. 크기 규칙 "앞의 열 = 뒤의 행"은 사실 "같은 품목끼리 곱한다"는 뜻이에요. 그래서 항목의 순서를 맞춰 쓰는 것이 매우 중요합니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">두 가게 A, B 의 하루 판매량(개)이 다음과 같다. 사과 1개 1000원, 배 1개 1500원일 때 각 가게의 매출을 행렬의 곱으로 구하시오.</p>
<p>A 가게: 사과 3개, 배 2개 / B 가게: 사과 1개, 배 4개</p>
<div class="exa">
<p>판매량 $S=\begin{pmatrix}3&2\\1&4\end{pmatrix}$, 가격 $P=\begin{pmatrix}1000\\1500\end{pmatrix}$ 라 하면</p>
<p>$SP=\begin{pmatrix}3\cdot1000+2\cdot1500\\1\cdot1000+4\cdot1500\end{pmatrix}=\begin{pmatrix}6000\\7000\end{pmatrix}$</p>
<p><strong>답: A 가게 6000원, B 가게 7000원</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">1월 판매량이 $\begin{pmatrix}3&2\\1&4\end{pmatrix}$, 2월 판매량이 $\begin{pmatrix}2&1\\3&0\end{pmatrix}$ 이다. (행: 가게 A, B / 열: 사과, 배) 두 달 동안의 총 판매량과 1월 판매량의 2배를 각각 구하시오.</p>
<div class="exa">
<p>같은 의미(가게 × 품목)의 표이므로 같은 위치끼리 더합니다.</p>
<p>$\begin{pmatrix}3&2\\1&4\end{pmatrix}+\begin{pmatrix}2&1\\3&0\end{pmatrix}=\begin{pmatrix}5&3\\4&4\end{pmatrix}$</p>
<p>1월의 2배: $2\begin{pmatrix}3&2\\1&4\end{pmatrix}=\begin{pmatrix}6&4\\2&8\end{pmatrix}$</p>
<p><strong>답: 총 판매량 $\begin{pmatrix}5&3\\4&4\end{pmatrix}$, 2배 $\begin{pmatrix}6&4\\2&8\end{pmatrix}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">판매량 $S=\begin{pmatrix}3&2\\1&4\end{pmatrix}$ (행: 가게 A, B / 열: 사과, 배) 이고 도매시장 두 곳의 가격표가 $P=\begin{pmatrix}1000&800\\1500&1200\end{pmatrix}$ (행: 사과, 배 / 열: 시장 1, 시장 2) 일 때, 가게별로 시장 1, 2 에서 샀을 때의 비용을 한 번에 구하시오.</p>
<div class="exa">
<p>$S$ 의 열(사과, 배)과 $P$ 의 행(사과, 배)이 같은 순서이므로 $SP$ 를 계산할 수 있습니다. 결과는 $2\times2$ (행: 가게, 열: 시장) 입니다.</p>
<p>$SP=\begin{pmatrix}3\cdot1000+2\cdot1500&3\cdot800+2\cdot1200\\1\cdot1000+4\cdot1500&1\cdot800+4\cdot1200\end{pmatrix}=\begin{pmatrix}6000&4800\\7000&5600\end{pmatrix}$</p>
<p><strong>답: 가게 A — 시장 1: 6000원, 시장 2: 4800원 / 가게 B — 시장 1: 7000원, 시장 2: 5600원</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>행과 열의 의미(품목 순서)를 맞추지 않고 곱하는 실수 — 먼저 어떤 행이 무엇을 뜻하는지 적어 두세요.</li>
<li>덧셈할 표의 항목 순서가 다른데 그대로 더하는 실수</li>
<li>결과 행렬의 행·열이 무엇을 뜻하는지 해석하지 않고 숫자만 답하는 실수</li>
</ul></div>`,
        tip: r`
<p><strong>표 읽기 3단계</strong> : (1) 행이 무엇인지 (2) 열이 무엇인지 (3) 곱한 결과의 행·열은 무엇이 되는지 — 이 셋을 문제 옆에 적어 두면 거의 틀리지 않습니다.</p>
<p>"가운데 이름이 같아야 곱한다": <strong>(가게 × 품목)·(품목 × 시장)=(가게 × 시장)</strong> 처럼 품목이 가운데에 끼면 약분되어 사라진다고 생각하세요.</p>
<p>가격이나 수량이 크면 단위를 줄이세요. 예) 1000원 → 1 (천 원)로 계산한 뒤 마지막에 1000을 곱해도 됩니다.</p>`
      }
    ],
    examples: [
      {
        q: r`$A=\begin{pmatrix}2&1\\0&3\end{pmatrix},\ B=\begin{pmatrix}1&-1\\4&2\end{pmatrix}$ 일 때 $AB$ 와 $BA$ 를 구하시오.`,
        a: r`<p>$AB=\begin{pmatrix}2\cdot1+1\cdot4&2\cdot(-1)+1\cdot2\\0\cdot1+3\cdot4&0\cdot(-1)+3\cdot2\end{pmatrix}=\begin{pmatrix}6&0\\12&6\end{pmatrix}$</p>
<p>$BA=\begin{pmatrix}1\cdot2+(-1)\cdot0&1\cdot1+(-1)\cdot3\\4\cdot2+2\cdot0&4\cdot1+2\cdot3\end{pmatrix}=\begin{pmatrix}2&-2\\8&10\end{pmatrix}$</p>
<p><strong>$AB\ne BA$</strong> 이므로 교환법칙이 성립하지 않음을 확인할 수 있습니다.</p>`
      },
      {
        q: r`$A=\begin{pmatrix}2&1\\0&-1\end{pmatrix},\ B=\begin{pmatrix}1&0\\2&3\end{pmatrix}$ 일 때 $2A-3B$ 를 구하시오.`,
        a: r`<p>$2A=\begin{pmatrix}4&2\\0&-2\end{pmatrix},\ 3B=\begin{pmatrix}3&0\\6&9\end{pmatrix}$ 이므로</p>
<p>$2A-3B=\begin{pmatrix}4-3&2-0\\0-6&-2-9\end{pmatrix}=\begin{pmatrix}1&2\\-6&-11\end{pmatrix}$</p>
<p><strong>답: $\begin{pmatrix}1&2\\-6&-11\end{pmatrix}$</strong></p>`
      },
      {
        q: r`두 행렬 $A,\ B$ 에 대하여 $A+B=\begin{pmatrix}4&2\\1&6\end{pmatrix},\ A-B=\begin{pmatrix}2&0\\-1&2\end{pmatrix}$ 일 때 $A$ 와 $B$ 를 구하시오.`,
        a: r`<p>두 식을 더하면 $2A=\begin{pmatrix}6&2\\0&8\end{pmatrix}$ 이므로 $A=\begin{pmatrix}3&1\\0&4\end{pmatrix}$.</p>
<p>$B=(A+B)-A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.</p>
<p><strong>답: $A=\begin{pmatrix}3&1\\0&4\end{pmatrix},\ B=\begin{pmatrix}1&1\\1&2\end{pmatrix}$</strong></p>`
      },
      {
        q: r`$A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$ 일 때 $A^{10}$ 을 구하시오.`,
        a: r`<p>$A^2=\begin{pmatrix}1&6\\0&1\end{pmatrix},\ A^3=\begin{pmatrix}1&9\\0&1\end{pmatrix}$ 이므로 $A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}$.</p>
<p><strong>답: $A^{10}=\begin{pmatrix}1&30\\0&1\end{pmatrix}$</strong></p>`
      },
      {
        q: r`$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ 일 때 $A^2-3A+2E$ 를 구하시오. (단, $E$ 는 단위행렬)`,
        a: r`<p>$A^2=\begin{pmatrix}1&3\\0&4\end{pmatrix},\ 3A=\begin{pmatrix}3&3\\0&6\end{pmatrix},\ 2E=\begin{pmatrix}2&0\\0&2\end{pmatrix}$</p>
<p>$A^2-3A+2E=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O$</p>
<p><strong>답: $O$</strong></p>`
      },
      {
        q: r`판매량 $S=\begin{pmatrix}3&2\\1&4\end{pmatrix}$ (행: 가게 A, B / 열: 사과, 배), 가격 $P=\begin{pmatrix}1000\\1500\end{pmatrix}$ (원) 일 때 각 가게의 매출을 구하시오.`,
        a: r`<p>$SP=\begin{pmatrix}3\cdot1000+2\cdot1500\\1\cdot1000+4\cdot1500\end{pmatrix}=\begin{pmatrix}6000\\7000\end{pmatrix}$</p>
<p><strong>답: A 가게 6000원, B 가게 7000원</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'geometry', no: 5, part: '공통수학2', title: '도형의 방정식',
    summary: '거리, 직선, 원, 이동, 영역',
    sections: [
      /* ───────── 1 ───────── */
      {
        title: '두 점 사이의 거리와 내분점',
        body: r`
<p class="lead-line">좌표평면 위의 선분은 <strong>직각삼각형</strong>으로 바꾸면 길이도, 나누는 점도 공식 하나로 구할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>두 점 사이의 거리</strong>: 두 점 $\mathrm{A}(x_1,y_1),\ \mathrm{B}(x_2,y_2)$ 를 이은 선분 $\mathrm{AB}$ 의 길이입니다.</li>
<li><strong>중점</strong>: 선분의 한가운데 점입니다. 두 점의 $x$ 좌표의 평균, $y$ 좌표의 평균이에요.</li>
<li><strong>내분점</strong>: 선분 $\mathrm{AB}$ <em>위</em>의 점 $\mathrm{P}$ 가 선분을 $m:n$ 으로 나눌 때 ($\overline{\mathrm{AP}}:\overline{\mathrm{PB}}=m:n$) 점 $\mathrm{P}$ 를 내분점이라 해요.</li>
<li><strong>외분점</strong>: 선분 $\mathrm{AB}$ 의 <em>연장선 위</em>의 점 $\mathrm{Q}$ 가 $\overline{\mathrm{AQ}}:\overline{\mathrm{QB}}=m:n$ ($m\ne n$) 일 때 점 $\mathrm{Q}$ 를 외분점이라 해요.</li>
<li><strong>무게중심</strong>: 삼각형의 세 중선이 만나는 점입니다. 삼각형을 한 점으로 받쳐서 균형을 잡을 수 있는 위치예요.</li>
</ul></div>

<div class="formula">
$$\overline{\mathrm{AB}}=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$
$$\text{중점 }\mathrm{M}\left(\frac{x_1+x_2}{2},\ \frac{y_1+y_2}{2}\right)$$
$$\text{내분점 }(m:n)\quad\left(\frac{mx_2+nx_1}{m+n},\ \frac{my_2+ny_1}{m+n}\right)$$
$$\text{외분점 }(m:n,\ m\ne n)\quad\left(\frac{mx_2-nx_1}{m-n},\ \frac{my_2-ny_1}{m-n}\right)$$
$$\text{무게중심 }\mathrm{G}\left(\frac{x_1+x_2+x_3}{3},\ \frac{y_1+y_2+y_3}{3}\right)$$
</div>
<ul>
<li>거리는 <strong>(가로 차)² + (세로 차)²</strong> 에 루트를 씌운 것이에요. 순서를 바꿔도 제곱하므로 결과가 같습니다.</li>
<li>중점은 내분점에서 $m:n=1:1$ 인 경우입니다. 외분점은 내분점 공식에서 $n$ 의 부호만 바꾸면 돼요.</li>
<li>외분은 $m:n$ 에서 $m\gt n$ 이면 점 $\mathrm{B}$ 쪽 연장선, $m\lt n$ 이면 점 $\mathrm{A}$ 쪽 연장선에 점이 놓여요.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>거리 공식</strong> : 두 점 $\mathrm{A},\mathrm{B}$ 에서 축에 수선을 그으면 가로 $|x_2-x_1|$, 세로 $|y_2-y_1|$ 인 직각삼각형이 생기고, $\overline{\mathrm{AB}}$ 가 빗변이에요. 피타고라스 정리에서 공식이 바로 나옵니다.</p>
<p><strong>내분점 공식</strong> : $x$ 좌표만 보면, $\mathrm{A}$ 에서 $\mathrm{B}$ 까지 가는 길(길이 $x_2-x_1$) 중 $\dfrac{m}{m+n}$ 만큼 갔으므로</p>
$$x=x_1+\frac{m}{m+n}(x_2-x_1)=\frac{nx_1+mx_2}{m+n}$$
<p><strong>무게중심</strong> : 중선은 꼭짓점에서 대변의 중점까지 이은 선분이고, 무게중심은 이 중선을 <strong>꼭짓점 쪽에서 $2:1$</strong> 로 내분해요. 점 $\mathrm{A}$ 와 $\mathrm{BC}$ 의 중점 $\left(\frac{x_2+x_3}{2},\cdot\right)$ 을 $2:1$ 로 내분하면 $x=\dfrac{1\cdot x_1+2\cdot\frac{x_2+x_3}{2}}{3}=\dfrac{x_1+x_2+x_3}{3}$ 입니다.</p></div>

<div class="ex"><strong class="label">예시 1 · 거리</strong>
<p class="exq">두 점 $\mathrm{A}(1,2),\ \mathrm{B}(4,6)$ 사이의 거리를 구하시오.</p>
<div class="exa">
<p>가로 차 $4-1=3$, 세로 차 $6-2=4$ 입니다.</p>
<p>$\overline{\mathrm{AB}}=\sqrt{3^2+4^2}=\sqrt{25}=5$ ($3,4,5$ 직각삼각형!)</p>
<p><strong>답: $5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 중점</strong>
<p class="exq">두 점 $\mathrm{A}(-2,3),\ \mathrm{B}(6,7)$ 을 이은 선분 $\mathrm{AB}$ 의 중점의 좌표를 구하시오.</p>
<div class="exa">
<p>$x$ 좌표끼리, $y$ 좌표끼리 평균을 냅니다.</p>
<p>$\left(\dfrac{-2+6}{2},\ \dfrac{3+7}{2}\right)=(2,5)$</p>
<p><strong>답: $(2,5)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 내분점</strong>
<p class="exq">두 점 $\mathrm{A}(1,2),\ \mathrm{B}(7,8)$ 에 대하여 선분 $\mathrm{AB}$ 를 $2:1$ 로 내분하는 점의 좌표를 구하시오.</p>
<div class="exa">
<p>$m=2,\ n=1$ 입니다. $m$ 은 <strong>뒤쪽 점 $\mathrm{B}$</strong>의 좌표에, $n$ 은 <strong>앞쪽 점 $\mathrm{A}$</strong>의 좌표에 곱해요.</p>
<p>$x=\dfrac{2\cdot7+1\cdot1}{2+1}=\dfrac{15}{3}=5,\quad y=\dfrac{2\cdot8+1\cdot2}{3}=\dfrac{18}{3}=6$</p>
<p><strong>답: $(5,6)$</strong></p>
<p>확인: $\mathrm{A}$ 에서 $\mathrm{B}$ 까지 가로 6, 세로 6 이동하는데 $\dfrac23$ 만큼 가면 가로 4, 세로 4 이므로 $(1+4,\ 2+4)=(5,6)$ 입니다.</p></div></div>

<div class="ex"><strong class="label">예시 4 · 외분점</strong>
<p class="exq">두 점 $\mathrm{A}(1,2),\ \mathrm{B}(3,4)$ 에 대하여 선분 $\mathrm{AB}$ 를 $3:1$ 로 외분하는 점의 좌표를 구하시오.</p>
<div class="exa">
<p>$m=3,\ n=1$ 이므로 분모는 $m-n=2$ 입니다.</p>
<p>$x=\dfrac{3\cdot3-1\cdot1}{3-1}=\dfrac{8}{2}=4,\quad y=\dfrac{3\cdot4-1\cdot2}{2}=\dfrac{10}{2}=5$</p>
<p><strong>답: $(4,5)$</strong></p>
<p>확인: $m\gt n$ 이므로 점 $\mathrm{B}$ 쪽 연장선에 있어야 해요. $\mathrm{A}\to\mathrm{B}$ 가 $(+2,+2)$ 이므로 $\mathrm{B}$ 에서 $(+1,+1)$ 더 간 $(4,5)$ 가 맞습니다. ($\overline{\mathrm{AP}}:\overline{\mathrm{PB}}=3:1$)</p></div></div>

<div class="ex"><strong class="label">예시 5 · 무게중심</strong>
<p class="exq">세 점 $\mathrm{A}(1,2),\ \mathrm{B}(4,-1),\ \mathrm{C}(7,8)$ 을 꼭짓점으로 하는 삼각형의 무게중심의 좌표를 구하시오.</p>
<div class="exa">
<p>$x=\dfrac{1+4+7}{3}=4,\quad y=\dfrac{2+(-1)+8}{3}=\dfrac{9}{3}=3$</p>
<p><strong>답: $(4,3)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 · 무게중심에서 꼭짓점 찾기</strong>
<p class="exq">삼각형 $\mathrm{ABC}$ 에서 $\mathrm{A}(1,2),\ \mathrm{B}(3,4)$ 이고 무게중심이 $\mathrm{G}(3,2)$ 일 때, 꼭짓점 $\mathrm{C}$ 의 좌표를 구하시오.</p>
<div class="exa">
<p>$\mathrm{C}(a,b)$ 라 두고 무게중심 공식에 대입합니다.</p>
<p>$\dfrac{1+3+a}{3}=3\ \Rightarrow\ a=5,\qquad \dfrac{2+4+b}{3}=2\ \Rightarrow\ b=0$</p>
<p><strong>답: $\mathrm{C}(5,0)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 · 평행사변형의 네 번째 꼭짓점</strong>
<p class="exq">평행사변형 $\mathrm{ABCD}$ 에서 $\mathrm{A}(1,1),\ \mathrm{B}(5,2),\ \mathrm{C}(6,5)$ 일 때, 꼭짓점 $\mathrm{D}$ 의 좌표를 구하시오.</p>
<div class="exa">
<p>평행사변형은 <strong>두 대각선이 서로를 이등분</strong>하므로 $\mathrm{AC}$ 의 중점과 $\mathrm{BD}$ 의 중점이 같습니다.</p>
<p>$\mathrm{AC}$ 의 중점: $\left(\dfrac{1+6}{2},\dfrac{1+5}{2}\right)=\left(\dfrac72,3\right)$</p>
<p>$\mathrm{D}(a,b)$ 라 하면 $\dfrac{5+a}{2}=\dfrac72,\ \dfrac{2+b}{2}=3$ 이므로 $a=2,\ b=4$ 입니다.</p>
<p><strong>답: $\mathrm{D}(2,4)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 · 같은 거리인 점</strong>
<p class="exq">$x$ 축 위의 점 $\mathrm{P}$ 에서 두 점 $\mathrm{A}(1,3),\ \mathrm{B}(5,1)$ 에 이르는 거리가 같을 때, 점 $\mathrm{P}$ 의 좌표를 구하시오.</p>
<div class="exa">
<p>$x$ 축 위의 점이므로 $\mathrm{P}(a,0)$ 으로 둡니다. 거리가 같으면 제곱도 같으므로 $\overline{\mathrm{PA}}^2=\overline{\mathrm{PB}}^2$ (루트를 피할 수 있어요).</p>
<p>$(a-1)^2+3^2=(a-5)^2+1^2\ \Rightarrow\ a^2-2a+10=a^2-10a+26$</p>
<p>$8a=16\ \Rightarrow\ a=2$</p>
<p><strong>답: $\mathrm{P}(2,0)$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>내분점 공식에서 $m,n$ 의 <strong>위치를 바꿔 쓰는 실수</strong>. $m:n$ 으로 나누면 $m$ 은 <em>뒤쪽 점</em>의 좌표에 곱합니다.</li>
<li>외분점의 분모를 $m+n$ 으로 쓰는 실수. 외분은 분모가 $m-n$ 이고, 분자의 가운데 부호도 <strong>$-$</strong> 입니다.</li>
<li>거리 공식에서 루트를 빼먹거나, $(x_2-x_1)^2$ 대신 $x_2^2-x_1^2$ 으로 쓰는 실수.</li>
<li>무게중심은 <strong>3으로 나눕니다</strong>. 중점(2로 나눔)과 헷갈리지 마세요.</li>
</ul></div>`,
        tip: r`
<p>거리는 결국 <strong>직각삼각형의 빗변</strong>입니다. 피타고라스 수를 알아두면 루트 계산을 건너뜁니다.</p>
<p>$(3,4,5),\ (5,12,13),\ (8,15,17),\ (7,24,25)$ 과 그 배수 ($6,8,10$ 등)</p>
<p>내분점은 <strong>"교차해서 곱한다"</strong> 로 외우세요. $m$ 은 <em>뒤쪽 점</em>의 좌표에, $n$ 은 <em>앞쪽 점</em>의 좌표에 곱합니다.</p>
<p>"거리가 같은 점" 문제는 <strong>제곱해서 식을 세우면</strong> $x^2,y^2$ 항이 양쪽에서 사라져 일차방정식이 돼요.</p>
<p>평행사변형의 네 번째 꼭짓점은 <strong>$\mathrm{D}=\mathrm{A}+\mathrm{C}-\mathrm{B}$</strong> 처럼 (마주 보는 꼭짓점 합) = (다른 대각선의 합) 으로 바로 구할 수 있어요.</p>
<p>무게중심 문제는 "세 꼭짓점 합 $=3\times$ 무게중심" 으로 생각하면 빠집니다.</p>`
      },

      /* ───────── 2 ───────── */
      {
        title: '직선의 방정식',
        body: r`
<p class="lead-line">직선은 <strong>기울기와 지나는 점 하나</strong>만 알면 결정돼요. 평행·수직 조건과 점과 직선 사이의 거리까지 한 번에 정리합니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>기울기</strong>: $x$ 가 1 늘 때 $y$ 가 얼마나 변하는지, 즉 $\dfrac{y\text{ 의 증가량}}{x\text{ 의 증가량}}$ 입니다. 오른쪽 위로 올라가면 양수, 내려가면 음수예요.</li>
<li><strong>$y$ 절편</strong>: 직선이 $y$ 축과 만나는 점의 $y$ 좌표입니다.</li>
<li><strong>일반형</strong>: $ax+by+c=0$ ($a,b$ 가 동시에 0은 아님). 모든 직선을 이 꼴로 쓸 수 있어요. ($b=0$ 이면 $y$ 축에 평행한 직선 $x=k$)</li>
</ul></div>

<div class="formula">
$$\text{기울기 }m=\frac{y_2-y_1}{x_2-x_1}\quad(x_1\ne x_2)$$
$$\text{점 }(x_1,y_1)\text{ 을 지나고 기울기 }m:\ \ y-y_1=m(x-x_1)$$
$$\text{두 점 }(x_1,y_1),(x_2,y_2)\text{ 를 지나는 직선: }\ y-y_1=\frac{y_2-y_1}{x_2-x_1}(x-x_1)$$
$$x\text{ 절편 }a,\ y\text{ 절편 }b\ (ab\ne0):\ \ \frac{x}{a}+\frac{y}{b}=1$$
</div>

<p><strong>두 직선의 위치 관계</strong></p>
<div class="formula">
$$y=m_1x+n_1,\ y=m_2x+n_2\ \Rightarrow\ \begin{cases}\text{평행: }m_1=m_2,\ n_1\ne n_2\\ \text{일치: }m_1=m_2,\ n_1=n_2\\ \text{수직: }m_1m_2=-1\end{cases}$$
$$a_1x+b_1y+c_1=0,\ a_2x+b_2y+c_2=0\ \Rightarrow\ \begin{cases}\text{평행: }\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}\ne\dfrac{c_1}{c_2}\\[2mm] \text{수직: }a_1a_2+b_1b_2=0\end{cases}$$
</div>

<p><strong>점과 직선 사이의 거리</strong> (점 $(x_1,y_1)$, 직선 $ax+by+c=0$)</p>
<div class="formula">$$d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}$$</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>수직 조건</strong> : 기울기가 $m$ 인 직선을 $90^\circ$ 돌리면 (가로, 세로)=$(1,m)$ 이 $(-m,1)$ 로 바뀌므로 기울기는 $-\dfrac1m$ 이 됩니다. 그래서 $m_1m_2=-1$ 이에요.</p>
<p><strong>일반형의 수직 조건</strong> : 기울기는 $-\dfrac{a_1}{b_1},\ -\dfrac{a_2}{b_2}$ 이므로 $\dfrac{a_1a_2}{b_1b_2}=-1$, 즉 $a_1a_2+b_1b_2=0$ 입니다. (분모에 기울기가 없어서 $b=0$ 인 경우도 처리돼요.)</p>
<p><strong>점과 직선 사이의 거리</strong> : 직선 위의 아무 점 $(x_0,y_0)$ 에서 $(x_1,y_1)$ 로 가는 벡터를 직선에 수직인 방향 $(a,b)$ 로 "그림자(정사영)" 내리면 길이가 $\dfrac{|a(x_1-x_0)+b(y_1-y_0)|}{\sqrt{a^2+b^2}}$ 입니다. $ax_0+by_0=-c$ 이므로 분자가 $|ax_1+by_1+c|$ 가 돼요.</p></div>

<div class="ex"><strong class="label">예시 1 · 기울기와 점기울기</strong>
<p class="exq">(1) 두 점 $(1,2),\ (4,8)$ 을 지나는 직선의 기울기를 구하시오. (2) 점 $(1,2)$ 를 지나고 기울기가 $3$ 인 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>(1) $m=\dfrac{8-2}{4-1}=\dfrac63=2$</p>
<p>(2) $y-2=3(x-1)\ \Rightarrow\ y=3x-3+2=3x-1$</p>
<p><strong>답: (1) $2$ (2) $y=3x-1$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 두 점을 지나는 직선</strong>
<p class="exq">두 점 $(1,1),\ (3,5)$ 를 지나는 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>기울기 $m=\dfrac{5-1}{3-1}=2$, 점 $(1,1)$ 을 이용합니다.</p>
<p>$y-1=2(x-1)\ \Rightarrow\ y=2x-1$</p>
<p>확인: $(3,5)$ 를 넣으면 $2\cdot3-1=5$ ✓</p>
<p><strong>답: $y=2x-1$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 평행한 직선, 수직인 직선</strong>
<p class="exq">직선 $y=2x+1$ 에 평행하고 점 $(3,1)$ 을 지나는 직선과, 수직이고 점 $(3,1)$ 을 지나는 직선의 방정식을 각각 구하시오.</p>
<div class="exa">
<p><strong>평행</strong> : 기울기가 같은 $2$ 입니다. $y-1=2(x-3)\ \Rightarrow\ y=2x-5$</p>
<p><strong>수직</strong> : 기울기가 $-\dfrac12$ 입니다 ($2\times\left(-\frac12\right)=-1$). $y-1=-\dfrac12(x-3)\ \Rightarrow\ y=-\dfrac12x+\dfrac52$</p>
<p><strong>답: 평행 $y=2x-5$, 수직 $y=-\dfrac12x+\dfrac52$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 점과 직선 사이의 거리</strong>
<p class="exq">점 $(1,2)$ 에서 직선 $3x+4y-5=0$ 까지의 거리를 구하시오.</p>
<div class="exa">
<p>분자: $|3\cdot1+4\cdot2-5|=|6|=6$, 분모: $\sqrt{3^2+4^2}=5$</p>
<p><strong>답: $\dfrac65$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 · 거리가 주어졌을 때 상수 구하기</strong>
<p class="exq">점 $(1,2)$ 에서 직선 $3x+4y+k=0$ 까지의 거리가 $3$ 일 때, 상수 $k$ 의 값을 모두 구하시오.</p>
<div class="exa">
<p>$\dfrac{|3+8+k|}{5}=3\ \Rightarrow\ |k+11|=15$</p>
<p>$k+11=15$ 또는 $k+11=-15$ 이므로 $k=4$ 또는 $k=-26$ 입니다. (절댓값이므로 답이 <strong>2개</strong> — 직선이 점의 양쪽에 하나씩 있어요.)</p>
<p><strong>답: $k=4$ 또는 $k=-26$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 · 세 점이 한 직선 위에</strong>
<p class="exq">세 점 $\mathrm{A}(1,2),\ \mathrm{B}(3,6),\ \mathrm{C}(k,10)$ 이 한 직선 위에 있도록 하는 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>한 직선 위에 있으면 (직선 $\mathrm{AB}$ 의 기울기) $=$ (직선 $\mathrm{AC}$ 의 기울기) 입니다.</p>
<p>$\dfrac{6-2}{3-1}=2,\quad \dfrac{10-2}{k-1}=2\ \Rightarrow\ k-1=4\ \Rightarrow\ k=5$</p>
<p><strong>답: $k=5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 · 평행 조건 (일반형)</strong>
<p class="exq">두 직선 $kx+2y+1=0,\ 2x+ky-3=0$ 이 서로 평행할 때, 실수 $k$ 의 값을 모두 구하시오.</p>
<div class="exa">
<p>평행하려면 $\dfrac{k}{2}=\dfrac{2}{k}\ne\dfrac{1}{-3}$ 이어야 합니다. 앞의 등식에서 $k^2=4$ 이므로 $k=\pm2$ 입니다.</p>
<p>$k=2$ : $2x+2y+1=0,\ 2x+2y-3=0$ → 상수항이 달라 평행 ✓</p>
<p>$k=-2$ : $-2x+2y+1=0,\ 2x-2y-3=0$ → 둘째 식에 $-1$ 을 곱하면 $-2x+2y+3=0$ 이므로 상수항이 달라 평행 ✓</p>
<p><strong>답: $k=\pm2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 · 수직 조건 (일반형)</strong>
<p class="exq">두 직선 $kx+y-1=0,\ 2x+(k-3)y+4=0$ 이 서로 수직일 때, 실수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>수직 조건 $a_1a_2+b_1b_2=0$ 에 $a_1=k,\ b_1=1,\ a_2=2,\ b_2=k-3$ 을 대입합니다.</p>
<p>$2k+(k-3)=0\ \Rightarrow\ 3k=3\ \Rightarrow\ k=1$</p>
<p>확인: $x+y-1=0$ (기울기 $-1$), $2x-2y+4=0$ (기울기 $1$) → 곱이 $-1$ ✓</p>
<p><strong>답: $k=1$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>점과 직선의 거리 공식에서 직선을 <strong>$ax+by+c=0$ 꼴로 정리하지 않고</strong> 대입하는 실수 (예: $y=2x+3$ 을 그대로 쓰면 안 되고 $2x-y+3=0$ 으로).</li>
<li>평행 조건에서 <strong>같은 직선(일치)</strong>인 경우를 걸러 내지 않는 실수. 비율이 같아도 $c$ 까지 같으면 평행이 아니라 일치예요.</li>
<li>수직인 직선의 기울기를 $-m$ 으로 쓰는 실수. 정확히는 <strong>$-\dfrac1m$</strong> (역수에 부호를 바꿈) 입니다.</li>
<li>세 점의 일직선 문제에서 분모 $k-1$ 이 $0$ 이 되는 경우(세로선)는 따로 확인해야 해요.</li>
</ul></div>`,
        tip: r`
<p>점과 직선의 거리는 <strong>"직선을 한쪽으로 몰아 $=0$ 꼴로 만든 다음, 점을 대입한 절댓값을 루트(계수² 합)로 나눈다"</strong> 로 외우세요.</p>
<p>세 점이 한 직선 위에 있는지는 <strong>두 기울기가 같은지</strong> 만 비교하면 됩니다.</p>
<p>직선의 일반형에서 <strong>$x,y$ 의 계수 $(a,b)$ 만 보면</strong> 평행·수직을 바로 판단해요. 평행이면 $(a,b)$ 가 비례, 수직이면 $(a,b)$ 와 $(a',b')$ 의 <em>내적이 0</em>.</p>
<p>어떤 직선에 <strong>평행한</strong> 직선은 $x,y$ 계수는 그대로 두고 상수항만 바꿉니다. <strong>수직인</strong> 직선은 $ax+by+c=0 \to bx-ay+c'=0$ ( $a,b$ 자리를 바꾸고 한쪽 부호만 변경).</p>
<p>세 점으로 만든 삼각형의 넓이는 <strong>밑변을 두 점 사이의 거리, 높이를 점과 직선 사이의 거리</strong>로 보면 $S=\dfrac12\times\text{밑변}\times\text{높이}$ 로 구할 수 있어요.</p>`
      },

      /* ───────── 3 ───────── */
      {
        title: '원의 방정식',
        body: r`
<p class="lead-line">원은 <strong>"한 점(중심)에서 같은 거리(반지름)에 있는 점들의 모임"</strong>이에요. 이 정의를 그대로 식으로 쓰면 원의 방정식이 됩니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>원</strong>: 평면 위에서 한 점(<strong>중심</strong>)으로부터 일정한 거리(<strong>반지름</strong>)에 있는 점 전체의 집합입니다.</li>
<li><strong>표준형</strong>: 중심과 반지름이 한눈에 보이는 꼴 $(x-a)^2+(y-b)^2=r^2$.</li>
<li><strong>일반형</strong>: 전개해서 정리한 꼴 $x^2+y^2+Ax+By+C=0$. 중심과 반지름을 보려면 <strong>완전제곱식</strong>으로 되돌려야 해요.</li>
<li><strong>접한다</strong>: 원과 직선(또는 축)이 <em>한 점</em>에서만 만나는 것. 그 점이 <strong>접점</strong>, 그 직선이 <strong>접선</strong>입니다.</li>
</ul></div>

<div class="formula">
$$(x-a)^2+(y-b)^2=r^2\quad(\text{중심 }(a,b),\ \text{반지름 }r)$$
$$x^2+y^2=r^2\quad(\text{중심이 원점})$$
$$x^2+y^2+Ax+By+C=0\ \Rightarrow\ \left(x+\frac A2\right)^2+\left(y+\frac B2\right)^2=\frac{A^2+B^2-4C}{4}$$
</div>
<ul>
<li>일반형에서 중심은 $\left(-\dfrac A2,\ -\dfrac B2\right)$, 반지름은 $r=\dfrac{\sqrt{A^2+B^2-4C}}{2}$ 입니다.</li>
<li>$A^2+B^2-4C\gt0$ 이어야 원이에요. $=0$ 이면 점 하나, $\lt0$ 이면 그리는 도형이 없습니다.</li>
<li>$x$ 축에 접하면 $r=|b|$, $y$ 축에 접하면 $r=|a|$ (중심에서 그 축까지의 거리가 반지름).</li>
<li>두 점 $\mathrm{A},\mathrm{B}$ 를 <strong>지름의 양 끝</strong>으로 하는 원: 중심은 $\mathrm{AB}$ 의 중점, 반지름은 $\dfrac{\overline{\mathrm{AB}}}{2}$.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>원 위의 점 $\mathrm{P}(x,y)$ 에서 중심 $(a,b)$ 까지의 거리가 $r$ 이므로 거리 공식에서 $\sqrt{(x-a)^2+(y-b)^2}=r$ 입니다. 양변을 제곱하면 표준형이에요.</p>
<p>일반형은 완전제곱: $x^2+Ax=\left(x+\dfrac A2\right)^2-\dfrac{A^2}{4}$ 처럼 $x,y$ 를 각각 묶고 상수항을 이항한 것입니다.</p></div>

<div class="ex"><strong class="label">예시 1 · 표준형 세우기</strong>
<p class="exq">중심이 $(2,-3)$ 이고 반지름의 길이가 $4$ 인 원의 방정식을 구하시오.</p>
<div class="exa">
<p>$a=2,\ b=-3,\ r=4$ 를 대입합니다. $y-(-3)=y+3$ 으로 부호가 바뀌는 점에 주의하세요.</p>
<p><strong>답: $(x-2)^2+(y+3)^2=16$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 표준형에서 중심과 반지름</strong>
<p class="exq">원 $(x+1)^2+(y-4)^2=9$ 의 중심의 좌표와 반지름의 길이를 구하시오.</p>
<div class="exa">
<p>$(x-(-1))^2+(y-4)^2=3^2$ 이므로 중심 $(-1,4)$, 반지름 $3$ 입니다.</p>
<p><strong>답: 중심 $(-1,4)$, 반지름 $3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 일반형 → 표준형</strong>
<p class="exq">원 $x^2+y^2-4x+6y-3=0$ 의 중심의 좌표와 반지름의 길이를 구하시오.</p>
<div class="exa">
<p>$x$ 끼리, $y$ 끼리 묶어서 완전제곱식을 만듭니다.</p>
<p>$(x^2-4x)+(y^2+6y)=3$</p>
<p>$(x^2-4x+4)+(y^2+6y+9)=3+4+9\ \Rightarrow\ (x-2)^2+(y+3)^2=16$</p>
<p>(더한 $4,9$ 를 <strong>우변에도</strong> 더해야 합니다.)</p>
<p><strong>답: 중심 $(2,-3)$, 반지름 $4$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 공식으로 바로</strong>
<p class="exq">원 $x^2+y^2-6x+8y=0$ 의 중심과 반지름을 구하시오.</p>
<div class="exa">
<p>$A=-6,\ B=8,\ C=0$ 이므로 중심은 $\left(-\dfrac{-6}{2},\ -\dfrac82\right)=(3,-4)$ 입니다.</p>
<p>$r=\dfrac{\sqrt{36+64-0}}{2}=\dfrac{10}{2}=5$</p>
<p><strong>답: 중심 $(3,-4)$, 반지름 $5$ (원점을 지나는 원이에요: $\sqrt{3^2+4^2}=5$)</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 · 축에 접하는 원</strong>
<p class="exq">중심이 $(3,-2)$ 이고 (1) $x$ 축에 접하는 원, (2) $y$ 축에 접하는 원의 방정식을 각각 구하시오.</p>
<div class="exa">
<p>(1) $x$ 축까지의 거리는 중심의 $y$ 좌표의 절댓값 $|-2|=2$ 이므로 $r=2$.</p>
<p>(2) $y$ 축까지의 거리는 $|3|=3$ 이므로 $r=3$.</p>
<p><strong>답: (1) $(x-3)^2+(y+2)^2=4$ (2) $(x-3)^2+(y+2)^2=9$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 · 지름의 양 끝점이 주어질 때</strong>
<p class="exq">두 점 $\mathrm{A}(1,2),\ \mathrm{B}(5,6)$ 을 지름의 양 끝점으로 하는 원의 방정식을 구하시오.</p>
<div class="exa">
<p>중심 = $\mathrm{AB}$ 의 중점 $\left(\dfrac{1+5}{2},\dfrac{2+6}{2}\right)=(3,4)$</p>
<p>$\overline{\mathrm{AB}}=\sqrt{4^2+4^2}=4\sqrt2$ 이므로 $r=2\sqrt2$, $r^2=8$</p>
<p><strong>답: $(x-3)^2+(y-4)^2=8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 · 직선에 접하는 원의 반지름</strong>
<p class="exq">중심이 $(1,2)$ 이고 직선 $3x+4y+1=0$ 에 접하는 원의 반지름의 길이를 구하시오.</p>
<div class="exa">
<p>접하면 <strong>(중심에서 직선까지의 거리) $=$ (반지름)</strong> 입니다.</p>
<p>$r=\dfrac{|3\cdot1+4\cdot2+1|}{\sqrt{3^2+4^2}}=\dfrac{12}{5}$</p>
<p><strong>답: $\dfrac{12}{5}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 · 세 점을 지나는 원</strong>
<p class="exq">세 점 $\mathrm{O}(0,0),\ \mathrm{A}(4,0),\ \mathrm{B}(0,2)$ 를 지나는 원의 방정식을 구하시오.</p>
<div class="exa">
<p>일반형 $x^2+y^2+Ax+By+C=0$ 에 세 점을 대입합니다.</p>
<p>$\mathrm{O}$ : $C=0$</p>
<p>$\mathrm{A}$ : $16+4A+C=0\ \Rightarrow\ A=-4$</p>
<p>$\mathrm{B}$ : $4+2B+C=0\ \Rightarrow\ B=-2$</p>
<p>따라서 $x^2+y^2-4x-2y=0$, 즉 $(x-2)^2+(y-1)^2=5$ 입니다.</p>
<p><strong>답: $x^2+y^2-4x-2y=0$ (중심 $(2,1)$, 반지름 $\sqrt5$)</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(x+1)^2$ 의 중심을 $(1,\cdot)$ 로 읽는 실수. <strong>부호가 반대</strong>라서 $x=-1$ 입니다.</li>
<li>우변을 $r$ 로 쓰는 실수. 표준형의 우변은 <strong>$r^2$</strong> 이에요. $=16$ 이면 반지름은 $4$.</li>
<li>완전제곱식을 만들 때 더한 값을 <strong>우변에 더하지 않는</strong> 실수.</li>
<li>일반형에서 $x^2,y^2$ 의 계수가 $1$ 이 아닐 때 먼저 나누지 않는 실수 (예: $2x^2+2y^2-\cdots=0$ 은 양변을 2로 나눈 뒤 계산).</li>
</ul></div>`,
        tip: r`
<p>판별식으로 연립해서 푸는 것보다 <strong>"중심과 직선 사이 거리 vs 반지름"</strong> 이 계산이 훨씬 짧습니다.</p>
<p>원점이 중심인 원 $x^2+y^2=r^2$ 에 접하고 기울기가 $m$ 인 접선은 공식으로 바로:</p>
<div class="formula">$$y=mx\pm r\sqrt{m^2+1}$$</div>
<p>원 위의 점 $(x_1,y_1)$ 에서의 접선은 $x^2+y^2=r^2$ 에서 <strong>$x_1x+y_1y=r^2$</strong> 입니다. (제곱을 하나씩 "나눠 쓰기")</p>
<p>중심이 $(a,b)$ 인 원 $(x-a)^2+(y-b)^2=r^2$ 위의 점 $(x_1,y_1)$ 에서의 접선: <strong>$(x_1-a)(x-a)+(y_1-b)(y-b)=r^2$</strong></p>
<p>일반형은 <strong>$x^2\to x\cdot x$ 의 "계수 반쪽" 암산</strong>: 중심의 $x$ 좌표는 $x$ 의 계수를 $-2$ 로 나눈 값, $y$ 좌표는 $y$ 의 계수를 $-2$ 로 나눈 값. 원점을 지나면 $C=0$ 이에요.</p>`
      },

      /* ───────── 4 ───────── */
      {
        title: '평행이동과 대칭이동',
        body: r`
<p class="lead-line">도형을 밀거나(평행이동) 뒤집을(대칭이동) 때 <strong>점의 좌표와 방정식이 어떻게 바뀌는지</strong>는 정해진 규칙이 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>평행이동</strong>: 도형을 모양과 크기는 그대로 두고 일정한 방향으로 일정한 거리만큼 옮기는 것. "$x$ 축의 방향으로 $m$, $y$ 축의 방향으로 $n$ 만큼" 으로 말합니다.</li>
<li><strong>대칭이동</strong>: 어떤 직선(또는 점)을 기준으로 거울에 비친 것처럼 뒤집는 것. 모양과 크기는 같고 방향만 바뀝니다.</li>
</ul></div>

<p><strong>① 점의 이동</strong> — 점 $(x,y)$ 는 이렇게 옮겨져요.</p>
<div class="formula">
$$\text{평행이동 }(m,n):\ (x,y)\to(x+m,\ y+n)$$
$$x\text{ 축 대칭: }(x,y)\to(x,\,-y)\qquad y\text{ 축 대칭: }(x,y)\to(-x,\,y)$$
$$\text{원점 대칭: }(x,y)\to(-x,\,-y)\qquad y=x\text{ 대칭: }(x,y)\to(y,\,x)$$
$$y=-x\text{ 대칭: }(x,y)\to(-y,\,-x)$$
</div>

<p><strong>② 도형(방정식)의 이동</strong> — $f(x,y)=0$ 으로 나타내어진 도형은 이렇게 바뀝니다.</p>
<div class="formula">
$$\text{평행이동 }(m,n):\ f(x-m,\ y-n)=0$$
$$x\text{ 축 대칭: }f(x,-y)=0\qquad y\text{ 축 대칭: }f(-x,y)=0$$
$$\text{원점 대칭: }f(-x,-y)=0\qquad y=x\text{ 대칭: }f(y,x)=0$$
</div>
<ul>
<li>점은 <strong>$+m$</strong>, 방정식은 <strong>$x-m$</strong> — 부호가 반대인 이유는 아래 "왜 그럴까?"를 보세요.</li>
<li>평행이동·대칭이동은 모양과 크기를 바꾸지 않아요. 원의 <strong>반지름</strong>, 선분의 <strong>길이</strong>, 이차함수의 $x^2$ 의 <strong>계수의 절댓값</strong>은 그대로입니다.</li>
<li>두 번 이상 이동할 때는 <strong>순서가 중요</strong>해요. (평행이동 후 대칭 $\ne$ 대칭 후 평행이동)</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$f(x,y)=0$ 을 $x$ 축의 방향으로 $m$, $y$ 축의 방향으로 $n$ 만큼 옮긴 도형 위의 점을 $\mathrm{P}(x,y)$ 라 합시다. $\mathrm{P}$ 는 원래 도형 위의 점 $(x-m,\ y-n)$ 이 옮겨 온 것이므로, 그 점이 원래 식을 만족합니다. 즉 $f(x-m,\ y-n)=0$.</p>
<p>대칭도 같아요. $x$ 축 대칭이면 새 도형 위의 점 $(x,y)$ 는 원래 도형 위의 $(x,-y)$ 가 뒤집힌 것이므로 $f(x,-y)=0$ 입니다.</p></div>

<div class="ex"><strong class="label">예시 1 · 점의 평행이동</strong>
<p class="exq">점 $(2,-1)$ 을 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $4$ 만큼 평행이동한 점의 좌표를 구하시오.</p>
<div class="exa">
<p>$(2+3,\ -1+4)=(5,3)$</p>
<p><strong>답: $(5,3)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 점의 대칭이동</strong>
<p class="exq">점 $(3,-2)$ 를 (1) $x$ 축, (2) $y$ 축, (3) 원점, (4) 직선 $y=x$ 에 대하여 대칭이동한 점의 좌표를 구하시오.</p>
<div class="exa">
<p>(1) $y$ 좌표의 부호만 바뀝니다: $(3,2)$</p>
<p>(2) $x$ 좌표의 부호만 바뀝니다: $(-3,-2)$</p>
<p>(3) 둘 다 바뀝니다: $(-3,2)$</p>
<p>(4) $x,y$ 를 서로 바꿉니다: $(-2,3)$</p>
<p><strong>답: (1) $(3,2)$ (2) $(-3,-2)$ (3) $(-3,2)$ (4) $(-2,3)$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 직선의 평행이동</strong>
<p class="exq">직선 $y=2x+1$ 을 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $-2$ 만큼 평행이동한 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>$x$ 대신 $x-3$, $y$ 대신 $y-(-2)=y+2$ 를 대입합니다.</p>
<p>$y+2=2(x-3)+1\ \Rightarrow\ y=2x-6+1-2=2x-7$</p>
<p>확인: 원래 직선 위의 점 $(0,1)$ 이 $(3,-1)$ 로 옮겨지고, $2\cdot3-7=-1$ ✓</p>
<p><strong>답: $y=2x-7$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 포물선의 평행이동</strong>
<p class="exq">포물선 $y=x^2-2x+3$ 을 $x$ 축의 방향으로 $1$, $y$ 축의 방향으로 $2$ 만큼 평행이동한 포물선의 방정식을 구하시오.</p>
<div class="exa">
<p>$y-2=(x-1)^2-2(x-1)+3$</p>
<p>$=x^2-2x+1-2x+2+3=x^2-4x+6$</p>
<p>$y=x^2-4x+8$</p>
<p>확인: 꼭짓점 $(1,2)$ 가 $(2,4)$ 로 옮겨지고 $4-8+8=4$ ✓</p>
<p><strong>답: $y=x^2-4x+8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 · 원의 평행이동</strong>
<p class="exq">원 $(x-1)^2+(y+2)^2=9$ 를 $x$ 축의 방향으로 $2$, $y$ 축의 방향으로 $3$ 만큼 평행이동한 원의 방정식을 구하시오.</p>
<div class="exa">
<p>원은 <strong>중심만</strong> 옮기면 됩니다. 중심 $(1,-2)\to(3,1)$, 반지름 $3$ 은 그대로.</p>
<p><strong>답: $(x-3)^2+(y-1)^2=9$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 · 직선의 대칭이동</strong>
<p class="exq">직선 $2x+y-3=0$ 을 (1) $x$ 축, (2) $y$ 축, (3) 원점, (4) 직선 $y=x$ 에 대하여 대칭이동한 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>(1) $y\to-y$ : $2x-y-3=0$</p>
<p>(2) $x\to-x$ : $-2x+y-3=0$, 즉 $2x-y+3=0$</p>
<p>(3) $x\to-x,\ y\to-y$ : $-2x-y-3=0$, 즉 $2x+y+3=0$</p>
<p>(4) $x\leftrightarrow y$ : $2y+x-3=0$, 즉 $x+2y-3=0$</p>
<p><strong>답: (1) $2x-y-3=0$ (2) $2x-y+3=0$ (3) $2x+y+3=0$ (4) $x+2y-3=0$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 · 포물선의 대칭이동</strong>
<p class="exq">포물선 $y=x^2+2x+3$ 을 (1) $x$ 축, (2) $y$ 축, (3) 원점에 대하여 대칭이동한 포물선의 방정식을 구하시오.</p>
<div class="exa">
<p>(1) $y\to-y$ : $-y=x^2+2x+3\ \Rightarrow\ y=-x^2-2x-3$</p>
<p>(2) $x\to-x$ : $y=(-x)^2+2(-x)+3=x^2-2x+3$</p>
<p>(3) 둘 다: $-y=x^2-2x+3\ \Rightarrow\ y=-x^2+2x-3$</p>
<p><strong>답: (1) $y=-x^2-2x-3$ (2) $y=x^2-2x+3$ (3) $y=-x^2+2x-3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 · 이동의 순서</strong>
<p class="exq">점 $(1,2)$ 를 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $-1$ 만큼 평행이동한 다음 직선 $y=x$ 에 대하여 대칭이동한 점의 좌표를 구하시오. 순서를 바꾸면 결과가 어떻게 되는지도 확인하시오.</p>
<div class="exa">
<p>평행이동 : $(1,2)\to(4,1)$</p>
<p>$y=x$ 대칭 : $(4,1)\to(1,4)$</p>
<p>순서를 바꾸면 : 먼저 대칭 $(1,2)\to(2,1)$, 그다음 평행이동 $(2,1)\to(5,0)$ 으로 <strong>결과가 달라집니다</strong>.</p>
<p><strong>답: $(1,4)$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>방정식의 평행이동에서 $x$ 대신 $x+m$ 을 넣는 실수. <strong>$x-m$</strong> 입니다. ($m$ 이 음수면 $x-(-3)=x+3$ 으로 부호에 주의)</li>
<li>$y$ 를 바꿀 때 $y-n$ 을 넣고 나서 <strong>$n$ 을 이항하는 걸 빠뜨리는</strong> 실수 ($y-2=\cdots\Rightarrow y=\cdots+2$).</li>
<li>$x$ 축 대칭에서 $-y=\cdots$ 가 되었을 때 <strong>양변에 $-1$ 을 곱하지 않고</strong> 그대로 두는 실수.</li>
<li>$y=x$ 대칭 때 $x,y$ 를 바꾸지 않고 부호만 바꾸는 실수. $y=-x$ 대칭과 구분하세요.</li>
</ul></div>`,
        tip: r`<p>평행이동은 <strong>"부호가 반대"</strong> 로 외우세요. 오른쪽으로 2칸 이동하면 $x$ 자리에 $x-2$ 를 넣습니다. 점은 $+2$, 식은 $-2$ 입니다.</p>
<p>원·포물선처럼 <strong>꼭짓점이나 중심이 있는 도형</strong>은 식을 전개하지 말고 <strong>중심(꼭짓점)만 옮기면</strong> 끝이에요. 예를 들어 $y=(x-1)^2+2$ 의 꼭짓점 $(1,2)$ 를 옮기고 모양은 그대로.</p>
<p>대칭이동 규칙 한 줄 정리: <strong>"$x$ 축 → $y$ 의 부호, $y$ 축 → $x$ 의 부호, 원점 → 둘 다, $y=x$ → 자리 바꿈"</strong>.</p>
<p>식을 직접 바꾸기 헷갈리면 <strong>직선 위의 점 2개</strong>를 골라 먼저 옮기고, 옮겨진 두 점으로 직선을 다시 구하면 검산이 됩니다.</p>`
      },

      /* ───────── 5 (new) ───────── */
      {
        title: '두 직선 사이의 거리와 교점을 지나는 직선',
        body: r`
<p class="lead-line">평행한 두 직선 사이의 거리는 <strong>한 직선 위의 점 하나</strong>를 잡아 점과 직선의 거리 공식을 쓰면 끝이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>평행선 사이의 거리</strong>: 평행한 두 직선 사이의 거리는 일정하며, 한 직선 위의 아무 점에서 다른 직선에 내린 수선의 길이와 같습니다.</li>
<li><strong>교점을 지나는 직선</strong>: 두 직선의 교점을 지나는 직선을 한꺼번에 나타내는 식이에요. 문자 $k$ 하나로 "직선 묶음"을 만듭니다.</li>
</ul></div>

<div class="formula">
$$ax+by+c_1=0,\ \ ax+by+c_2=0\ \Rightarrow\ d=\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}$$
$$\text{교점을 지나는 직선: }\ (ax+by+c)+k(a'x+b'y+c')=0\quad(k\text{ 는 실수})$$
$$\text{삼각형의 넓이: }\ S=\frac12\times\text{(밑변)}\times\text{(높이)}$$
</div>
<ul>
<li>평행선 공식은 <strong>$x,y$ 의 계수를 똑같이 맞춘 뒤</strong>에 써야 해요.</li>
<li>$k$ 묶음은 $a'x+b'y+c'=0$ 자체(즉 $k=\infty$)는 나타내지 못합니다. 꼭 필요하면 따로 확인하세요.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>평행선</strong> : 첫째 직선 위의 점 $(x_0,y_0)$ 는 $ax_0+by_0=-c_1$ 을 만족합니다. 이 점에서 둘째 직선까지의 거리는 $\dfrac{|ax_0+by_0+c_2|}{\sqrt{a^2+b^2}}=\dfrac{|-c_1+c_2|}{\sqrt{a^2+b^2}}$.</p>
<p><strong>교점을 지나는 직선</strong> : 두 직선의 교점 $(p,q)$ 에서는 $ap+bq+c=0,\ a'p+b'q+c'=0$ 이 모두 성립하므로 $k$ 가 무엇이든 $(ax+by+c)+k(a'x+b'y+c')=0$ 이 $(p,q)$ 를 지납니다. $k$ 를 바꾸면 그 점을 지나는 직선이 차례로 만들어져요.</p></div>

<div class="ex"><strong class="label">예시 1 · 평행선 사이의 거리</strong>
<p class="exq">두 직선 $3x+4y-5=0,\ 3x+4y+10=0$ 사이의 거리를 구하시오.</p>
<div class="exa">
<p>계수가 이미 같습니다. $d=\dfrac{|-5-10|}{\sqrt{3^2+4^2}}=\dfrac{15}{5}=3$</p>
<p><strong>답: $3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 계수를 맞춰야 할 때</strong>
<p class="exq">두 직선 $x-2y+3=0,\ 2x-4y-14=0$ 사이의 거리를 구하시오.</p>
<div class="exa">
<p>둘째 식을 $2$ 로 나누어 $x-2y-7=0$ 으로 계수를 맞춥니다.</p>
<p>$d=\dfrac{|3-(-7)|}{\sqrt{1+4}}=\dfrac{10}{\sqrt5}=2\sqrt5$</p>
<p><strong>답: $2\sqrt5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 두 평행선 한가운데 직선</strong>
<p class="exq">두 직선 $3x+4y-5=0,\ 3x+4y+10=0$ 으로부터 같은 거리에 있는 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>평행선과 평행하므로 $3x+4y+c=0$ 으로 두고, $c$ 는 두 상수항의 평균입니다.</p>
<p>$c=\dfrac{-5+10}{2}=\dfrac52$ 이므로 $3x+4y+\dfrac52=0$, 정리하면 $6x+8y+5=0$.</p>
<p>확인: 각각까지의 거리 $\dfrac{|5/2+5|}{5}=\dfrac{|5/2-10|}{5}=1.5$ ✓</p>
<p><strong>답: $6x+8y+5=0$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 교점을 지나는 직선</strong>
<p class="exq">두 직선 $x+y-3=0,\ 2x-y=0$ 의 교점과 점 $(0,1)$ 을 지나는 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>교점을 지나는 직선: $(x+y-3)+k(2x-y)=0$</p>
<p>$(0,1)$ 을 대입하면 $(0+1-3)+k(0-1)=0\ \Rightarrow\ -2-k=0\ \Rightarrow\ k=-2$</p>
<p>$(x+y-3)-2(2x-y)=-3x+3y-3=0\ \Rightarrow\ x-y+1=0$</p>
<p>확인: 교점은 $(1,2)$ 이고 $1-2+1=0$ ✓, $(0,1)$: $0-1+1=0$ ✓</p>
<p><strong>답: $x-y+1=0$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 · 삼각형의 넓이</strong>
<p class="exq">세 점 $\mathrm{O}(0,0),\ \mathrm{A}(4,3),\ \mathrm{B}(6,0)$ 을 꼭짓점으로 하는 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>밑변을 $\overline{\mathrm{OA}}=\sqrt{16+9}=5$ 로 잡습니다. 직선 $\mathrm{OA}$ : $3x-4y=0$.</p>
<p>높이 = 점 $\mathrm{B}$ 에서 직선까지의 거리 $=\dfrac{|3\cdot6-0|}{5}=\dfrac{18}{5}$</p>
<p>$S=\dfrac12\cdot5\cdot\dfrac{18}{5}=9$</p>
<p>검산: 밑변 $\mathrm{OB}=6$, 높이 $3$ 이라 $\dfrac12\cdot6\cdot3=9$ ✓</p>
<p><strong>답: $9$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x,y$ 의 계수를 <strong>맞추지 않고</strong> 평행선 공식을 쓰는 실수 (예: $x-2y+3=0$ 과 $2x-4y-14=0$ 에서 상수항만 빼면 안 돼요).</li>
<li>$|c_1-c_2|$ 가 아니라 $c_1-c_2$ 에 절댓값을 빠뜨리는 실수.</li>
<li>교점을 지나는 직선 식을 쓸 때 <strong>두 식을 모두 $=0$ 꼴로</strong> 만들지 않고 더하는 실수.</li>
</ul></div>`,
        tip: r`
<p>평행선 사이 거리 문제에서 <strong>점 하나를 직접 고르는 것</strong>도 좋아요. 직선에 $x=0$ 을 대입해 $y$ 절편 같은 쉬운 점을 잡고 점과 직선의 거리를 구하세요.</p>
<p>"교점은 구하지 말고 $k$ 로 처리"하면 연립방정식을 풀지 않아도 돼요. 단, 지나는 점이 주어졌을 때만 빠릅니다.</p>
<p>삼각형 넓이 공식(신발끈): 세 꼭짓점 $(x_1,y_1),(x_2,y_2),(x_3,y_3)$ 에 대하여 $S=\dfrac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|$ 로도 구할 수 있습니다.</p>`
      },

      /* ───────── 6 (new) ───────── */
      {
        title: '원과 직선의 위치 관계, 접선',
        body: r`
<p class="lead-line">원과 직선이 만나는 모습은 <strong>중심에서 직선까지의 거리 $d$</strong> 와 <strong>반지름 $r$</strong> 의 크기 비교만으로 알 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>할선</strong>: 원과 두 점에서 만나는 직선. 두 교점을 이은 선분이 <strong>현</strong>입니다.</li>
<li><strong>접선</strong>: 원과 한 점에서만 만나는 직선. 접점에서 <strong>반지름과 수직</strong>이에요.</li>
</ul></div>

<div class="formula">
$$d\lt r\ \ (\text{두 점에서 만남}),\qquad d=r\ \ (\text{접함}),\qquad d\gt r\ \ (\text{만나지 않음})$$
$$\text{현의 길이: }\ 2\sqrt{r^2-d^2}$$
$$\text{원 }x^2+y^2=r^2\text{ 의 접선: }\ y=mx\pm r\sqrt{m^2+1},\qquad x_1x+y_1y=r^2\ \ ((x_1,y_1)\text{ 은 접점})$$
$$\text{원 위의 점 }(x_1,y_1)\text{ 에서 }(x-a)^2+(y-b)^2=r^2\text{ 의 접선: }\ (x_1-a)(x-a)+(y_1-b)(y-b)=r^2$$
</div>
<ul>
<li>직선과 원의 방정식을 연립해 이차방정식을 만들면 <strong>판별식 $D$</strong> 로도 판단해요. $D\gt0$ 두 점, $D=0$ 접함, $D\lt0$ 만나지 않음.</li>
<li>원 위의 점과 직선 사이 거리의 <strong>최댓값 $d+r$, 최솟값 $d-r$</strong> ($d\gt r$ 일 때).</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>현의 길이</strong> : 중심에서 현에 수선을 내리면 현을 이등분하고, 반지름 $r$ 이 빗변, 중심까지의 거리 $d$ 가 한 변인 직각삼각형이 생겨요. 나머지 변은 $\sqrt{r^2-d^2}$ 이고 현은 그 2배입니다.</p>
<p><strong>접선 $x_1x+y_1y=r^2$</strong> : 접점 $(x_1,y_1)$ 에서 반지름의 기울기가 $\dfrac{y_1}{x_1}$ 이므로 접선의 기울기는 $-\dfrac{x_1}{y_1}$. $y-y_1=-\dfrac{x_1}{y_1}(x-x_1)$ 을 정리하면 $x_1x+y_1y=x_1^2+y_1^2=r^2$ 입니다.</p>
<p><strong>$y=mx\pm r\sqrt{m^2+1}$</strong> : 직선 $mx-y+n=0$ 과 원점 사이 거리 $\dfrac{|n|}{\sqrt{m^2+1}}=r$ 에서 $n=\pm r\sqrt{m^2+1}$.</p></div>

<div class="ex"><strong class="label">예시 1 · 위치 관계</strong>
<p class="exq">원 $(x-1)^2+(y-1)^2=4$ 와 직선 $x+y-4=0$ 의 위치 관계를 말하시오.</p>
<div class="exa">
<p>중심 $(1,1)$, 반지름 $r=2$. 중심에서 직선까지의 거리 $d=\dfrac{|1+1-4|}{\sqrt2}=\sqrt2$.</p>
<p>$\sqrt2\lt2$ 이므로 $d\lt r$.</p>
<p><strong>답: 서로 다른 두 점에서 만난다</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 현의 길이</strong>
<p class="exq">원 $x^2+y^2=25$ 와 직선 $3x+4y-15=0$ 이 만나서 생기는 현의 길이를 구하시오.</p>
<div class="exa">
<p>$d=\dfrac{|-15|}{5}=3$, $r=5$ 이므로 현의 길이 $=2\sqrt{25-9}=2\cdot4=8$</p>
<p><strong>답: $8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 접할 조건으로 상수 구하기</strong>
<p class="exq">직선 $y=x+k$ 가 원 $x^2+y^2=4$ 에 접할 때, 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x-y+k=0$ 과 원점 사이의 거리가 반지름 $2$ 와 같아야 합니다.</p>
<p>$\dfrac{|k|}{\sqrt{1+1}}=2\ \Rightarrow\ |k|=2\sqrt2$</p>
<p>(판별식으로: $x^2+(x+k)^2=4\Rightarrow2x^2+2kx+k^2-4=0$, $\dfrac D4=k^2-2(k^2-4)=8-k^2=0$ 으로 같은 결과)</p>
<p><strong>답: $k=\pm2\sqrt2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 기울기가 주어진 접선</strong>
<p class="exq">원 $x^2+y^2=10$ 에 접하고 기울기가 $3$ 인 직선의 방정식을 구하시오.</p>
<div class="exa">
<p>$y=mx\pm r\sqrt{m^2+1}$ 에 $m=3,\ r=\sqrt{10}$ 을 대입합니다.</p>
<p>$r\sqrt{m^2+1}=\sqrt{10}\cdot\sqrt{10}=10$</p>
<p><strong>답: $y=3x+10$ 또는 $y=3x-10$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 · 원 위의 점에서의 접선</strong>
<p class="exq">(1) 원 $x^2+y^2=25$ 위의 점 $(3,4)$ 에서의 접선, (2) 원 $(x-1)^2+(y-2)^2=25$ 위의 점 $(4,6)$ 에서의 접선의 방정식을 구하시오.</p>
<div class="exa">
<p>(1) $3x+4y=25$</p>
<p>(2) $(4-1)(x-1)+(6-2)(y-2)=25\ \Rightarrow\ 3x-3+4y-8=25\ \Rightarrow\ 3x+4y-36=0$</p>
<p>확인: 중심 $(1,2)$ 에서 거리 $\dfrac{|3+8-36|}{5}=5=r$ ✓, $(4,6)$ 도 지남 ✓</p>
<p><strong>답: (1) $3x+4y=25$ (2) $3x+4y-36=0$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 · 원 밖의 점에서 그은 접선</strong>
<p class="exq">점 $(1,3)$ 에서 원 $x^2+y^2=5$ 에 그은 접선의 방정식을 구하시오.</p>
<div class="exa">
<p>기울기를 $m$ 이라 하면 $y-3=m(x-1)$, 즉 $mx-y+3-m=0$.</p>
<p>원점과의 거리가 $\sqrt5$ : $\dfrac{|3-m|}{\sqrt{m^2+1}}=\sqrt5$</p>
<p>제곱하면 $(3-m)^2=5(m^2+1)\ \Rightarrow\ 4m^2+6m-4=0\ \Rightarrow\ 2m^2+3m-2=0\ \Rightarrow\ (2m-1)(m+2)=0$</p>
<p>$m=\dfrac12$ 또는 $m=-2$. 접선이 <strong>2개</strong> 나오는 게 정상이에요.</p>
<p><strong>답: $y=\dfrac12x+\dfrac52$ 또는 $y=-2x+5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 · 원 위의 점과 직선 사이 거리의 최대·최소</strong>
<p class="exq">원 $x^2+y^2=4$ 위의 점 $\mathrm{P}$ 와 직선 $3x+4y-15=0$ 사이의 거리의 최댓값과 최솟값을 구하시오.</p>
<div class="exa">
<p>중심(원점)에서 직선까지의 거리 $d=\dfrac{15}{5}=3$, $r=2$ ($d\gt r$ 이므로 직선은 원 밖).</p>
<p>최솟값 $d-r=1$, 최댓값 $d+r=5$</p>
<p><strong>답: 최댓값 $5$, 최솟값 $1$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>접선의 기울기를 구할 때 <strong>제곱 후 근을 하나만 쓰는</strong> 실수. 원 밖의 점에서 접선은 2개예요.</li>
<li>접선 공식 $y=mx\pm r\sqrt{m^2+1}$ 은 <strong>원의 중심이 원점일 때만</strong> 바로 쓸 수 있습니다. 중심이 다르면 평행이동하거나 거리 조건으로 푸세요.</li>
<li>현의 길이에서 $2$ 배를 빠뜨리는 실수 ($\sqrt{r^2-d^2}$ 은 현의 <em>절반</em>).</li>
<li>$d\lt r$, $d\gt r$ 부등호 방향을 거꾸로 기억하는 실수. 직선이 중심에 가까울수록($d$ 작음) 원을 자르게 돼요.</li>
</ul></div>`,
        tip: r`
<p>접선 문제의 기본 도구는 <strong>"중심에서 직선까지의 거리 $=$ 반지름"</strong> 한 줄입니다. 판별식보다 거의 항상 계산이 짧아요.</p>
<p>접선의 방정식 문제는 <strong>(1) 접점이 주어짐 → 접선 공식 (2) 기울기가 주어짐 → $\pm r\sqrt{m^2+1}$ (3) 원 밖의 점이 주어짐 → 거리 조건</strong> 의 3가지로 분류하면 길을 잃지 않아요.</p>
<p>현의 길이는 <strong>"반지름, 거리, 반현"의 직각삼각형</strong>을 그리면 공식을 외우지 않아도 됩니다.</p>`
      },

      /* ───────── 7 (new) ───────── */
      {
        title: '두 원의 위치 관계',
        body: r`
<p class="lead-line">두 원의 위치 관계도 <strong>두 중심 사이의 거리 $d$</strong> 와 <strong>두 반지름의 합·차</strong>를 비교하면 한눈에 판단돼요.</p>

<div class="def"><strong class="label">개념</strong>
<p>반지름이 $r_1,\ r_2$ ($r_1\ge r_2$) 인 두 원의 중심 사이의 거리를 $d$ 라 합니다.</p>
<ul>
<li><strong>외접</strong>: 바깥에서 한 점에서 만남</li>
<li><strong>내접</strong>: 한 원이 다른 원 안에서 한 점에서 만남</li>
<li><strong>공통현</strong>: 두 원이 두 점에서 만날 때, 두 교점을 이은 선분</li>
</ul></div>

<div class="formula">
$$\begin{array}{ll}
d\gt r_1+r_2 & \text{서로 바깥에 있다 (만나지 않음)}\\
d=r_1+r_2 & \text{외접 (1점)}\\
r_1-r_2\lt d\lt r_1+r_2 & \text{두 점에서 만남}\\
d=r_1-r_2 & \text{내접 (1점)}\\
d\lt r_1-r_2 & \text{한 원이 다른 원 안에 있다 (만나지 않음)}
\end{array}$$
$$\text{공통현의 방정식: 두 원의 방정식을 }(x^2+y^2+\cdots=0)\text{ 꼴로 두고 두 식을 빼면 된다}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>두 원이 접하면 접점과 두 중심이 한 직선 위에 있어요. 외접이면 두 반지름이 이어져 $d=r_1+r_2$, 내접이면 큰 반지름에서 작은 반지름을 뺀 $d=r_1-r_2$ 입니다.</p>
<p>공통현: 두 교점은 두 원의 식을 모두 만족하므로, 두 식을 빼서 $x^2+y^2$ 항을 없앤 일차식도 만족합니다. 두 점이 모두 이 직선 위에 있으니 곧 공통현을 지나는 직선이에요.</p></div>

<div class="ex"><strong class="label">예시 1 · 외접</strong>
<p class="exq">두 원 $x^2+y^2=4,\ (x-5)^2+y^2=9$ 의 위치 관계를 말하시오.</p>
<div class="exa">
<p>중심 $(0,0),(5,0)$, 반지름 $2,3$. $d=5,\ r_1+r_2=5$</p>
<p><strong>답: 외접한다</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 내접</strong>
<p class="exq">두 원 $x^2+y^2=16,\ (x-3)^2+y^2=1$ 의 위치 관계를 말하시오.</p>
<div class="exa">
<p>중심 $(0,0),(3,0)$, 반지름 $4,1$. $d=3,\ r_1-r_2=4-1=3$</p>
<p><strong>답: 내접한다</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 두 점에서 만남</strong>
<p class="exq">두 원 $(x-1)^2+(y-2)^2=9,\ (x-4)^2+(y-6)^2=16$ 의 위치 관계를 말하시오.</p>
<div class="exa">
<p>중심 $(1,2),(4,6)$, 반지름 $3,4$ 이므로 $r_1=4,\ r_2=3$.</p>
<p>$d=\sqrt{3^2+4^2}=5$, 합 $=7$, 차 $=1$</p>
<p>$1\lt5\lt7$ 이므로</p>
<p><strong>답: 서로 다른 두 점에서 만난다</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 공통현</strong>
<p class="exq">두 원 $x^2+y^2-10=0,\ x^2+y^2-4x-4y-2=0$ 의 공통현의 방정식과 길이를 구하시오.</p>
<div class="exa">
<p>두 식을 빼면 $(x^2+y^2-10)-(x^2+y^2-4x-4y-2)=4x+4y-8=0$, 즉 $x+y=2$ (공통현이 놓인 직선).</p>
<p>교점: $x^2+(2-x)^2=10\ \Rightarrow\ x^2-2x-3=0\ \Rightarrow\ x=3,\ -1$ 이므로 $(3,-1),\ (-1,3)$</p>
<p>길이: $\sqrt{(3+1)^2+(-1-3)^2}=\sqrt{32}=4\sqrt2$</p>
<p><strong>답: $x+y-2=0$, 길이 $4\sqrt2$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>두 원의 식을 <strong>$x^2,y^2$ 의 계수를 같게 맞추지 않고</strong> 빼는 실수.</li>
<li>내접·외접을 헷갈리는 실수. 합이면 외접, <strong>차</strong>이면 내접입니다.</li>
<li>반지름의 합·차를 비교할 때 큰 반지름에서 작은 반지름을 빼야 하는데 순서를 바꿔 음수가 되는 실수.</li>
</ul></div>`,
        tip: r`
<p>접하는 두 원 문제는 <strong>중심 거리 = 반지름의 합(외접) 또는 차(내접)</strong> 한 줄이면 해결돼요.</p>
<p>두 원이 접하는지 확인하는 순서: <strong>① 중심과 반지름을 읽는다 → ② $d$ 를 구한다 → ③ 합·차와 비교한다.</strong></p>
<p>공통현의 길이는 <strong>한 원의 중심에서 공통현까지의 거리 $d'$</strong> 를 구해 $2\sqrt{r^2-d'^2}$ 으로 구할 수도 있어요.</p>`
      },

      /* ───────── 8 (new) ───────── */
      {
        title: '부등식의 영역',
        body: r`
<p class="lead-line">부등식 $y\gt f(x)$ 는 <strong>그래프의 위쪽</strong>, $y\lt f(x)$ 는 <strong>아래쪽</strong> 부분을 나타내요. 경계선을 그린 뒤 어느 쪽인지만 정하면 됩니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>영역</strong>: 부등식을 만족하는 점 $(x,y)$ 전체가 이루는 평면의 부분.</li>
<li><strong>경계선</strong>: 부등호를 등호로 바꾼 식이 나타내는 직선이나 곡선. $\le,\ \ge$ 이면 경계 <strong>포함</strong>(실선), $\lt,\ \gt$ 이면 <strong>미포함</strong>(점선)으로 그려요.</li>
</ul></div>

<div class="formula">
$$y\gt mx+n:\ \text{직선의 위쪽}\qquad y\lt mx+n:\ \text{직선의 아래쪽}$$
$$x\gt k:\ \text{직선 }x=k\text{ 의 오른쪽}\qquad x\lt k:\ \text{왼쪽}$$
$$(x-a)^2+(y-b)^2\lt r^2:\ \text{원의 내부},\qquad (x-a)^2+(y-b)^2\gt r^2:\ \text{원의 외부}$$
</div>
<ul>
<li>연립부등식의 영역은 <strong>각 영역의 공통 부분</strong>입니다.</li>
<li>헷갈리면 <strong>시험점</strong> (원점 같은 쉬운 점)을 대입해 보세요. 부등식이 참이면 그 점이 있는 쪽이 영역이에요 (경계선 위의 점은 쓰지 않기).</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$y=mx+n$ 위의 점 $(a,\ ma+n)$ 에서 수직으로 위로 올라가면 $y$ 좌표가 더 커져요. 같은 $x=a$ 에서 $y\gt ma+n$ 인 점은 모두 직선보다 위에 있으므로 "$y\gt mx+n$ 은 위쪽"이에요.</p>
<p>원은 중심에서 거리가 $r$ 인 점의 모임이고, $(x-a)^2+(y-b)^2$ 은 중심과의 거리의 제곱이므로 $r^2$ 보다 작으면 중심에 더 가까운 원의 내부입니다.</p></div>

<div class="ex"><strong class="label">예시 1 · 직선의 위쪽</strong>
<p class="exq">부등식 $y\gt x+1$ 이 나타내는 영역을 설명하시오.</p>
<div class="exa">
<p>경계선은 $y=x+1$ (미포함이므로 점선). $y\gt$ 이므로 <strong>직선의 위쪽</strong>.</p>
<p>시험점 $(0,3)$ : $3\gt0+1$ 참 ✓ (위쪽), $(0,0)$ : $0\gt1$ 거짓 (아래쪽은 아님)</p>
<p><strong>답: 직선 $y=x+1$ 의 위쪽 (경계선 제외)</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 · 원의 내부</strong>
<p class="exq">부등식 $x^2+y^2\le4$ 가 나타내는 영역을 설명하고 넓이를 구하시오.</p>
<div class="exa">
<p>중심 원점, 반지름 $2$ 인 원과 그 <strong>내부</strong> (경계 포함).</p>
<p>넓이 $\pi\cdot2^2=4\pi$</p>
<p><strong>답: 원점이 중심이고 반지름이 $2$ 인 원의 경계와 내부, 넓이 $4\pi$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 · 연립부등식의 영역과 넓이</strong>
<p class="exq">연립부등식 $x^2+y^2\le4,\ y\ge0$ 이 나타내는 영역의 넓이를 구하시오.</p>
<div class="exa">
<p>원의 내부(경계 포함)와 $x$ 축의 위쪽(경계 포함)의 공통 부분은 <strong>반원</strong>입니다.</p>
<p>넓이 $=\dfrac12\cdot\pi\cdot2^2=2\pi$</p>
<p><strong>답: $2\pi$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 · 절댓값이 들어간 영역</strong>
<p class="exq">부등식 $|x|+|y|\le1$ 이 나타내는 영역의 넓이를 구하시오.</p>
<div class="exa">
<p>제1사분면($x\ge0,\ y\ge0$)에서는 $x+y\le1$. 다른 사분면도 대칭이므로 네 꼭짓점 $(1,0),(0,1),(-1,0),(0,-1)$ 인 <strong>정사각형</strong>입니다.</p>
<p>두 대각선의 길이가 $2$ 이므로 넓이 $=\dfrac12\cdot2\cdot2=2$</p>
<p><strong>답: $2$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y\gt$ 인데 아래쪽을 칠하는 실수. 헷갈리면 시험점을 대입하세요.</li>
<li>$\lt,\ \gt$ 와 $\le,\ \ge$ 의 <strong>경계 포함 여부</strong>를 빼먹는 실수.</li>
<li>$ax+by+c\gt0$ 에서 $b\lt0$ 이면 $y$ 에 대해 정리할 때 <strong>부등호 방향이 바뀐다</strong>는 것을 잊는 실수.</li>
</ul></div>`,
        tip: r`
<p>영역 문제는 <strong>"경계선 그리기 → 시험점 하나 대입 → 칠하기"</strong> 3단계로 하세요. 원점 $(0,0)$ 이 가장 계산이 쉬워요 (경계선이 원점을 지나면 다른 점).</p>
<p>넓이를 구하는 문제는 영역이 <strong>삼각형, 사각형, 부채꼴, 반원</strong> 중 무엇인지부터 판단하면 대부분 공식 하나로 끝납니다.</p>`
      }
    ],
    examples: [
      {
        q: r`점 $(1,2)$ 에서 직선 $3x+4y-5=0$ 까지의 거리를 구하시오.`,
        a: r`<p>$d=\dfrac{|3\cdot1+4\cdot2-5|}{\sqrt{3^2+4^2}}=\dfrac{6}{5}$</p><p><strong>답: $\dfrac65$</strong></p>`
      },
      {
        q: r`원 $x^2+y^2-4x+6y-3=0$ 의 중심과 반지름을 구하시오.`,
        a: r`<p>완전제곱식으로 고칩니다.</p>
<p>$(x-2)^2+(y+3)^2=3+4+9=16$</p>
<p><strong>답: 중심 $(2,-3)$, 반지름 $4$</strong></p>`
      },
      {
        q: r`직선 $y=x+k$ 가 원 $x^2+y^2=2$ 에 접할 때 $k$ 의 값을 구하시오.`,
        a: r`<p>직선 $x-y+k=0$ 과 원점 사이 거리가 반지름 $\sqrt2$ 와 같아야 합니다.</p>
<p>$\dfrac{|k|}{\sqrt{1+1}}=\sqrt2\ \Rightarrow\ |k|=2$</p>
<p><strong>답: $k=\pm2$</strong></p>`
      },
      {
        q: r`두 점 $\mathrm{A}(-1,3),\ \mathrm{B}(5,-3)$ 에서 같은 거리에 있는 $y$ 축 위의 점 $\mathrm{P}$ 의 좌표를 구하시오.`,
        a: r`<p>$\mathrm{P}(0,t)$ 로 두고 $\overline{\mathrm{PA}}^2=\overline{\mathrm{PB}}^2$ 를 씁니다.</p>
<p>$1+(t-3)^2=25+(t+3)^2\ \Rightarrow\ t^2-6t+10=t^2+6t+34\ \Rightarrow\ -12t=24\ \Rightarrow\ t=-2$</p>
<p>확인: $\overline{\mathrm{PA}}^2=1+25=26,\ \overline{\mathrm{PB}}^2=25+1=26$ ✓</p>
<p><strong>답: $\mathrm{P}(0,-2)$</strong></p>`
      },
      {
        q: r`직선 $2x+y-3=0$ 을 $x$ 축의 방향으로 $1$ 만큼 평행이동한 다음 $y$ 축에 대하여 대칭이동한 직선의 방정식을 구하시오.`,
        a: r`<p>평행이동 : $x\to x-1$ 이므로 $2(x-1)+y-3=0$, 즉 $2x+y-5=0$</p>
<p>$y$ 축 대칭 : $x\to-x$ 이므로 $-2x+y-5=0$, 즉 $2x-y+5=0$</p>
<p><strong>답: $2x-y+5=0$</strong></p>`
      },
      {
        q: r`원 $x^2+y^2=5$ 위의 점이 아닌 점 $(1,3)$ 에서 이 원에 그은 두 접선의 방정식을 구하시오.`,
        a: r`<p>기울기를 $m$ 이라 하면 접선은 $mx-y+3-m=0$ 입니다. 원점과의 거리가 $\sqrt5$ 이므로</p>
<p>$\dfrac{|3-m|}{\sqrt{m^2+1}}=\sqrt5\ \Rightarrow\ 2m^2+3m-2=0\ \Rightarrow\ m=\dfrac12,\ -2$</p>
<p><strong>답: $y=\dfrac12x+\dfrac52,\ \ y=-2x+5$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'logic', no: 6, part: '공통수학2', title: '집합과 명제',
    summary: '집합, 명제, 필요충분조건',
    sections: [
      /* ───────── 0. 집합의 연산 ───────── */
      {
        title: '집합의 연산',
        body: r`
<p class="lead-line">두 집합을 "합치고(∪), 겹치는 곳만 보고(∩), 빼고(−), 반대편을 보는(여집합)" 네 가지 연산이 전부이고, 개수는 <strong>겹친 부분을 한 번 빼서</strong> 구합니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>먼저 약속 몇 가지를 정리해 둡니다. (집합의 뜻과 표현은 이 단원 뒷부분에 자세히 나옵니다.)</p>
<ul>
<li><strong>전체집합 $U$</strong> : 지금 이야기하는 모든 원소를 담고 있는 가장 큰 집합. 이 단원의 모든 집합은 $U$ 의 부분집합입니다.</li>
<li><strong>합집합 $A\cup B$</strong> : $A$ <em>또는</em> $B$ 에 속하는 원소 전체. 두 집합을 합쳐 놓은 것입니다. (겹치는 원소는 한 번만 씁니다.)</li>
<li><strong>교집합 $A\cap B$</strong> : $A$ <em>그리고</em> $B$ 에 모두 속하는 원소. 겹치는 부분입니다.</li>
<li><strong>서로소</strong> : $A\cap B=\varnothing$ 일 때, 즉 공통 원소가 하나도 없을 때 "$A$ 와 $B$ 는 서로소"라고 합니다.</li>
<li><strong>차집합 $A-B$</strong> : $A$ 에는 속하고 $B$ 에는 속하지 않는 원소. ($A$ 에서 $B$ 와 겹치는 부분을 도려낸 것)</li>
<li><strong>여집합 $A^c$</strong> : $U$ 의 원소 중 $A$ 에 속하지 않는 것. 즉 $A^c=U-A$.</li>
<li><strong>$n(A)$</strong> : 유한집합 $A$ 의 원소의 개수.</li>
</ul>
</div>

<div class="formula">
$$A-B=A\cap B^c$$
$$n(A\cup B)=n(A)+n(B)-n(A\cap B)$$
$$n(A-B)=n(A)-n(A\cap B)$$
$$n(A^c)=n(U)-n(A)$$
$$n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C)$$
</div>
<ul>
<li>$A-B=A\cap B^c$ : "$A$ 이면서 $B$ 가 아닌 것"이라는 말을 기호로 옮긴 것입니다. 차집합 문제를 만나면 교집합과 여집합으로 바꿔 쓸 수 있습니다.</li>
<li>두 번째 식이 <strong>합집합의 원소의 개수</strong>입니다. 겹친 부분을 한 번 빼는 것이 핵심입니다.</li>
<li>세 집합일 때는 "더하고, 둘씩 겹친 것 빼고, 셋이 모두 겹친 것 다시 더하기" ($+\ -\ +$) 순서입니다.</li>
</ul>

<div class="formula">
$$A\cup B=B\cup A,\qquad A\cap B=B\cap A\quad(\text{교환법칙})$$
$$A\cap(B\cup C)=(A\cap B)\cup(A\cap C),\qquad A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\quad(\text{분배법칙})$$
$$A\cup\varnothing=A,\quad A\cap\varnothing=\varnothing,\quad A\cup U=U,\quad A\cap U=A$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$n(A)+n(B)$ 를 계산하면 두 집합이 <strong>겹치는 원소는 두 번</strong> 세어집니다. 예를 들어 반 학생 중 "수학 좋아하는 학생"과 "영어 좋아하는 학생"을 더하면, 둘 다 좋아하는 학생은 두 번 더해진 셈이죠. 그래서 겹친 개수 $n(A\cap B)$ 를 한 번 빼서 바로잡습니다.</p>
<p>세 집합에서는 둘씩 겹친 부분을 빼면, 셋이 모두 겹친 부분이 <em>3번 더해졌다가 3번 빠져서</em> 0번이 되어 버립니다. 그래서 마지막에 $n(A\cap B\cap C)$ 를 한 번 더해 줍니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$U=\{1,2,3,4,5,6,7,8,9,10\}$ 의 두 부분집합 $A=\{1,2,3,4,5\},\ B=\{4,5,6,7\}$ 에 대하여 $A\cup B,\ A\cap B,\ A-B,\ B-A,\ A^c$ 를 각각 구하시오.</p>
<div class="exa">
<p>합집합 : 둘 중 하나라도 속하는 원소를 모두 모으면 $\{1,2,3,4,5,6,7\}$ (4, 5는 한 번만 씁니다)</p>
<p>교집합 : 둘 다에 있는 원소는 $4,5$ 이므로 $\{4,5\}$</p>
<p>$A-B$ : $A$ 의 원소 중 $B$ 에 없는 것 → $1,2,3$ 이므로 $\{1,2,3\}$</p>
<p>$B-A$ : $B$ 의 원소 중 $A$ 에 없는 것 → $6,7$ 이므로 $\{6,7\}$ (순서가 바뀌면 답도 바뀝니다!)</p>
<p>$A^c$ : $U$ 에서 $A$ 의 원소를 빼면 $\{6,7,8,9,10\}$</p>
<p><strong>답: $\{1,2,3,4,5,6,7\},\ \{4,5\},\ \{1,2,3\},\ \{6,7\},\ \{6,7,8,9,10\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">예시 1의 $U,\ A,\ B$ 에 대하여 $(A\cup B)^c$ 와 $A^c\cap B^c$ 가 같음을 확인하시오.</p>
<div class="exa">
<p>$A\cup B=\{1,2,3,4,5,6,7\}$ 이므로 $(A\cup B)^c=\{8,9,10\}$</p>
<p>$A^c=\{6,7,8,9,10\}$, $B^c=\{1,2,3,8,9,10\}$ 이므로 공통 원소는 $A^c\cap B^c=\{8,9,10\}$</p>
<p>두 결과가 같습니다. (드모르간 법칙)</p>
<p><strong>답: 둘 다 $\{8,9,10\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">학생 40명 중 수학을 좋아하는 학생이 25명, 영어를 좋아하는 학생이 18명, 두 과목 모두 좋아하지 않는 학생이 3명입니다. 두 과목을 모두 좋아하는 학생은 몇 명입니까?</p>
<div class="exa">
<p>수학 좋아하는 학생의 집합을 $A$, 영어 좋아하는 학생의 집합을 $B$ 라 합니다.</p>
<p>적어도 한 과목은 좋아하는 학생 : $n(A\cup B)=40-3=37$ (전체에서 둘 다 싫어하는 학생을 뺍니다)</p>
<p>$n(A\cup B)=n(A)+n(B)-n(A\cap B)$ 에 대입하면 $37=25+18-n(A\cap B)$</p>
<p>$n(A\cap B)=43-37=6$</p>
<p><strong>답: 6명</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$n(U)=30,\ n(A)=18,\ n(B)=15$ 일 때, $n(A\cap B)$ 의 최댓값과 최솟값을 구하시오.</p>
<div class="exa">
<p><strong>최댓값</strong> : 교집합은 작은 집합보다 클 수 없습니다. 가장 많이 겹치는 경우는 작은 집합 $B$ 가 $A$ 에 통째로 들어갈 때이므로 $n(A\cap B)=15$.</p>
<p><strong>최솟값</strong> : $n(A\cap B)=n(A)+n(B)-n(A\cup B)=33-n(A\cup B)$ 이므로, $n(A\cup B)$ 가 클수록 교집합이 작아집니다. 그런데 $n(A\cup B)\le n(U)=30$ 이므로 $n(A\cap B)\ge33-30=3$.</p>
<p>(확인) $A\cup B=U$ 가 가능하므로 3도 실제로 가능합니다.</p>
<p><strong>답: 최댓값 15, 최솟값 3</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$n(A)=20,\ n(B)=18,\ n(C)=15,\ n(A\cap B)=8,\ n(B\cap C)=6,\ n(C\cap A)=7,\ n(A\cap B\cap C)=3$ 일 때 $n(A\cup B\cup C)$ 를 구하시오.</p>
<div class="exa">
<p>세 집합의 포함·배제 공식에 대입합니다.</p>
<p>$n(A\cup B\cup C)=20+18+15-8-6-7+3$</p>
<p>$=53-21+3=35$</p>
<p><strong>답: 35</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$A-B$ 와 $B-A$ 는 <strong>서로 다릅니다.</strong> "앞의 집합에서 뒤의 집합을 뺀다"를 기억하세요.</li>
<li>합집합에서 겹치는 원소를 두 번 쓰면 안 됩니다. 집합은 같은 원소를 중복해서 쓰지 않습니다.</li>
<li>$n(A\cup B)=n(A)+n(B)$ 라고 쓰는 실수 : 이것은 <strong>서로소일 때만</strong> 맞습니다.</li>
<li>여집합은 항상 <strong>전체집합 $U$ 를 기준으로</strong> 합니다. 전체집합이 바뀌면 여집합도 바뀝니다.</li>
<li>세 집합 공식에서 마지막 $+\,n(A\cap B\cap C)$ 를 빠뜨리는 실수가 가장 많습니다.</li>
</ul>
</div>`,
        tip: r`
<p>식으로 헷갈리면 <strong>벤다이어그램을 그려서 칸마다 숫자를 채우세요.</strong> <strong>가운데(교집합)부터</strong> 채우고 바깥쪽으로 나가는 것이 요령입니다.</p>
<p>드모르간은 <strong>"괄호를 풀면 $\cup$ 와 $\cap$ 가 서로 뒤집히고, 각 집합에 여집합 $c$ 가 붙는다"</strong> 로 기억하세요. $(A\cup B)^c=A^c\cap B^c$.</p>
<p>"적어도 한 과목을 좋아하는 학생"처럼 <strong>"적어도"</strong>·<strong>"둘 중 하나라도"</strong> 가 보이면 합집합, <strong>"모두"</strong>·<strong>"둘 다"</strong> 는 교집합입니다. 둘 다 아니면 $(A\cup B)^c$ 로 바꿔서 전체에서 빼세요.</p>
<p>교집합의 <strong>최댓값 = 더 작은 집합의 원소 수</strong>, <strong>최솟값 = $n(A)+n(B)-n(U)$</strong> (음수가 나오면 0). 이 두 줄만 외우면 됩니다.</p>
<p>세 집합 문제는 공식을 쓰기보다 <strong>벤다이어그램의 7개 칸</strong>에 한 칸씩 숫자를 채우는 것이 실수가 적습니다.</p>`
      },

      /* ───────── 1. 부분집합의 개수 ───────── */
      {
        title: '부분집합의 개수',
        body: r`
<p class="lead-line">원소가 $n$ 개인 집합의 부분집합은 원소마다 "넣는다 / 안 넣는다" 두 가지씩이므로 <strong>$2^n$ 개</strong>입니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>부분집합</strong> : 집합 $A$ 의 원소가 모두 집합 $B$ 에 속할 때 $A\subset B$ 라 쓰고 "$A$ 는 $B$ 의 부분집합"이라 합니다. (우리나라 교과서에서는 $A=B$ 인 경우도 부분집합에 포함하여 $A\subset A$ 입니다.)</li>
<li><strong>진부분집합</strong> : $A\subset B$ 이지만 $A\ne B$ 인 집합. 즉 <em>자기 자신을 제외한</em> 부분집합입니다.</li>
<li><strong>공집합 $\varnothing$</strong> : 원소가 하나도 없는 집합. 모든 집합의 부분집합입니다. ($\varnothing\subset A$)</li>
<li>$A\subset B$ 이고 $B\subset A$ 이면 $A=B$ 입니다.</li>
</ul>
<p>예를 들어 $A=\{a,b,c\}$ 의 부분집합을 원소 개수별로 모두 써 보면</p>
<ul>
<li>0개 : $\varnothing$ (1개)</li>
<li>1개 : $\{a\},\{b\},\{c\}$ (3개)</li>
<li>2개 : $\{a,b\},\{a,c\},\{b,c\}$ (3개)</li>
<li>3개 : $\{a,b,c\}$ (1개)</li>
</ul>
<p>모두 $1+3+3+1=8=2^3$ 개입니다.</p>
</div>

<div class="formula">
$$\text{부분집합의 개수}=2^n,\qquad \text{진부분집합의 개수}=2^n-1$$
$$\text{특정 원소 } k \text{ 개를 반드시 포함 (또는 제외)}\ \Rightarrow\ 2^{\,n-k}$$
$$\text{원소 } p \text{ 개 포함, } q \text{ 개 제외}\ \Rightarrow\ 2^{\,n-p-q}$$
$$A\subset X\subset B\ \Rightarrow\ \text{가능한 } X \text{ 의 개수}=2^{\,n(B)-n(A)}$$
</div>
<ul>
<li>$n$ 은 전체 원소의 개수, $k$ 는 이미 <strong>운명이 정해진 원소</strong>의 개수입니다.</li>
<li>$A\subset X\subset B$ 는 "$A$ 의 원소는 꼭 넣고, $B$ 에 없는 원소는 절대 안 넣고, 나머지만 자유"라는 뜻입니다.</li>
</ul>

<div class="why"><strong class="label">왜 $2^n$ 일까?</strong>
<p>부분집합 하나를 만든다는 것은 원소 하나하나에 대해 "이 원소를 넣을까, 뺄까?"를 정하는 일입니다. 원소가 $n$ 개이면 각각 2가지 선택이 있고, 선택이 서로 영향을 주지 않으므로 곱의 법칙으로 $2\times2\times\cdots\times2=2^n$ 입니다.</p>
<p>특정 원소를 "반드시 포함" 또는 "절대 제외"로 정해 놓으면, 그 원소에게는 선택의 여지가 없으므로 곱하는 2가 하나 줄어듭니다. 그래서 정해진 원소 하나당 지수가 1씩 줄어듭니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">집합 $A=\{a,b,c,d\}$ 의 부분집합의 개수와 진부분집합의 개수를 구하시오.</p>
<div class="exa">
<p>원소가 4개이므로 부분집합은 $2^4=16$ 개</p>
<p>진부분집합은 자기 자신 $\{a,b,c,d\}$ 하나를 뺀 $16-1=15$ 개</p>
<p><strong>답: 부분집합 16개, 진부분집합 15개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">집합 $A=\{1,2,3,4,5,6\}$ 의 부분집합 중 $1,2$ 를 반드시 포함하고 $6$ 은 포함하지 않는 것의 개수를 구하시오.</p>
<div class="exa">
<p>운명이 정해진 원소 : $1,2$ (포함), $6$ (제외) → 모두 3개</p>
<p>선택이 남은 원소 : $3,4,5$ → 3개</p>
<p>$2^{6-3}=2^3=8$</p>
<p><strong>답: 8개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$\{1,2\}\subset X\subset\{1,2,3,4,5\}$ 를 만족하는 집합 $X$ 의 개수를 구하시오.</p>
<div class="exa">
<p>$X$ 는 $1,2$ 를 반드시 포함하고, $1,2,3,4,5$ 이외의 원소는 가질 수 없습니다.</p>
<p>남은 자유 원소 : $3,4,5$ 의 3개</p>
<p>$2^{5-2}=2^3=8$</p>
<p><strong>답: 8개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">집합 $A=\{1,2,3,4,5,6,7\}$ 의 부분집합 중 홀수인 원소를 적어도 한 개 포함하는 것의 개수를 구하시오.</p>
<div class="exa">
<p>"적어도 한 개"가 나오면 <strong>전체에서 반대 경우를 빼는 것</strong>이 쉽습니다.</p>
<p>전체 부분집합 : $2^7=128$</p>
<p>반대 경우(홀수를 하나도 포함하지 않음) : 홀수 $1,3,5,7$ 은 모두 제외하고 짝수 $2,4,6$ 만 자유롭게 선택하므로 $2^3=8$</p>
<p>$128-8=120$</p>
<p><strong>답: 120개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">집합 $A=\{1,2,3,4,5\}$ 의 부분집합 중 원소의 개수가 짝수인 것(공집합 포함)의 개수를 구하시오.</p>
<div class="exa">
<p>$1,2,3,4$ 는 넣든 말든 자유롭게 정합니다. $2^4=16$ 가지</p>
<p>그 다음 원소 $5$ 는 "전체 개수가 짝수가 되도록" 맞춰서 넣거나 뺍니다. 이 선택은 앞에서 정해지면 단 하나로 결정됩니다.</p>
<p>따라서 $16\times1=16$</p>
<p>(확인) 0개, 2개, 4개 짝수 크기: $1+10+5=16$ 개로 일치합니다.</p>
<p><strong>답: 16개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">집합 $A=\{1,2,3,4,5\}$ 의 부분집합 중 원소의 최댓값이 $4$ 인 것의 개수를 구하시오.</p>
<div class="exa">
<p>최댓값이 4이려면 4는 반드시 포함하고, 4보다 큰 5는 포함하면 안 됩니다.</p>
<p>자유롭게 정할 수 있는 원소는 $1,2,3$ 의 3개이므로 $2^3=8$</p>
<p><strong>답: 8개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>공집합을 빼먹지 마세요. $\varnothing$ 도 부분집합이므로 개수에 들어갑니다. 반대로 "진부분집합"에서는 자기 자신을 빼야 합니다.</li>
<li>$\varnothing$ 은 원소가 0개이고, $\{\varnothing\}$ 은 원소가 1개($\varnothing$ 이라는 원소)인 집합입니다. 서로 다릅니다.</li>
<li>"반드시 포함"과 "포함하지 않는"을 모두 같은 방식으로 지수에서 빼는 것은 맞지만, 정해 준 원소가 집합 안에 <strong>실제로 있는 원소인지</strong> 먼저 확인하세요.</li>
<li>원소와 집합의 기호를 혼동하지 마세요. $1\in A$ (원소), $\{1\}\subset A$ (부분집합)입니다.</li>
</ul>
</div>`,
        tip: r`
<p>특정 원소 $k$ 개를 <strong>반드시 포함</strong>하거나 <strong>반드시 제외</strong>하면 그 원소들은 선택권이 없어지므로 <strong>$2^{\,n-k}$ 개</strong>입니다.</p>
<p>진부분집합은 자기 자신을 뺀 $2^n-1$ 개입니다. 문제에서 "진"이 붙었는지 꼭 확인하세요.</p>
<p><strong>"적어도 하나 포함"</strong> 은 (전체) $-$ (하나도 포함하지 않는 경우) 로 구합니다.</p>
<p>원소의 개수가 짝수인 부분집합과 홀수인 부분집합은 <strong>각각 정확히 $2^{n-1}$ 개</strong>씩입니다. ($n\ge1$)</p>
<p>"원소의 최댓값이 $m$" 문제 → $m$ 은 넣고, $m$ 보다 큰 원소는 모두 빼고, $m$ 보다 작은 원소들만 자유롭게 고르면 $2^{m-1}$ 개.</p>`
      },

      /* ───────── 2. 명제와 조건 ───────── */
      {
        title: '명제와 조건',
        body: r`
<p class="lead-line">명제 "$p$ 이면 $q$ 이다"가 참이 되는 때는 <strong>$p$ 의 진리집합이 $q$ 의 진리집합 안에 쏙 들어갈 때</strong>이고, 거짓이면 반례 하나로 끝납니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>명제</strong> : 참인지 거짓인지를 <em>명확하게 판별할 수 있는</em> 문장이나 식. 예) "$2+3=5$" (참), "$3$ 은 짝수이다" (거짓). 반면 "큰 수", "$x+1=3$" 처럼 참·거짓이 정해지지 않는 것은 명제가 아닙니다.</li>
<li><strong>조건</strong> : 변수 $x$ 의 값에 따라 참·거짓이 달라지는 문장. 예) "$x>3$". $x$ 에 3, 4를 넣어 보면 거짓, 참이 달라집니다.</li>
<li><strong>진리집합</strong> : 전체집합 $U$ 의 원소 중 조건 $p$ 를 <em>참이 되게 하는</em> 원소의 집합. 조건 $p$ 의 진리집합을 보통 $P$ 로 씁니다.</li>
<li><strong>부정 $\sim p$</strong> : "$p$ 가 아니다". 진리집합은 $P^c$ 입니다.</li>
<li><strong>"$p$ 이면 $q$ 이다"</strong> 꼴의 명제를 $p\to q$ 로 쓰고, $p$ 를 <strong>가정</strong>, $q$ 를 <strong>결론</strong>이라 합니다.</li>
<li><strong>반례</strong> : 가정은 만족하지만 결론은 만족하지 않는 원소. 반례가 하나라도 있으면 그 명제는 거짓입니다.</li>
</ul>
</div>

<div class="formula">
$$p\to q\ \text{가 참}\iff P\subset Q$$
</div>
<p>명제가 참이면 $p\Rightarrow q$ 로 씁니다. 역·이·대우는 다음과 같이 만듭니다.</p>
<ul>
<li><strong>역</strong> : $q\to p$ (가정과 결론을 맞바꿈)</li>
<li><strong>이</strong> : $\sim p\to\sim q$ (둘 다 부정)</li>
<li><strong>대우</strong> : $\sim q\to\sim p$ (맞바꾸고 둘 다 부정)</li>
</ul>
<div class="formula">
$$(p\to q)\ \text{가 참}\iff(\sim q\to\sim p)\ \text{가 참}$$
</div>
<ul>
<li><strong>명제와 그 대우의 참·거짓은 항상 같습니다.</strong></li>
<li>역과 이는 원래 명제와 참·거짓이 같다고 할 수 없습니다. (이는 역의 대우이므로 둘의 참·거짓은 같습니다.)</li>
</ul>

<div class="def"><strong class="label">충분조건과 필요조건</strong>
<p>$p\Rightarrow q$ 가 참일 때</p>
<ul>
<li>$p$ 는 $q$ 이기 위한 <strong>충분조건</strong></li>
<li>$q$ 는 $p$ 이기 위한 <strong>필요조건</strong></li>
</ul>
<p>$p\Rightarrow q$ 와 $q\Rightarrow p$ 가 모두 참이면 $p\Leftrightarrow q$ 이고, $p$ 는 $q$ 이기 위한 <strong>필요충분조건</strong>입니다. 이때 $P=Q$ 입니다.</p>
</div>

<div class="def"><strong class="label">"모든"과 "어떤"</strong>
<ul>
<li>"모든 $x$ 에 대하여 $p(x)$ 이다" : $P=U$ 일 때 참. 하나라도 아니면 거짓.</li>
<li>"어떤 $x$ 에 대하여 $p(x)$ 이다" : $P\ne\varnothing$ 일 때 참. 하나라도 있으면 참.</li>
<li><strong>부정</strong> : "모든"의 부정은 "어떤 ... 아니다", "어떤"의 부정은 "모든 ... 아니다". (모든 ↔ 어떤이 바뀌고, 뒤의 조건은 부정)</li>
</ul>
</div>

<div class="why"><strong class="label">왜 "작은 집합 → 큰 집합"이 참일까?</strong>
<p>"$p$ 이면 $q$ 이다"가 참이라는 것은 $p$ 를 만족하는 원소가 <em>전부</em> $q$ 도 만족한다는 뜻입니다. 즉 $P$ 의 원소가 모두 $Q$ 안에 있으므로 $P\subset Q$ 입니다. 반대로 $P$ 에 있는 원소 중 $Q$ 에 없는 것이 하나라도 있으면 그것이 바로 반례입니다.</p>
<p>또한 $P\subset Q$ 이면 $Q^c\subset P^c$ 이므로 $\sim q\Rightarrow\sim p$ 도 참입니다. 이것이 "명제와 대우의 참·거짓이 같다"의 이유입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">명제 「자연수 $x$ 가 6의 배수이면 $x$ 는 3의 배수이다.」 의 참·거짓을 판별하고, 역과 대우를 쓰고 각각의 참·거짓을 판별하시오.</p>
<div class="exa">
<p>6의 배수는 $6=3\times2$ 이므로 항상 3의 배수입니다. 따라서 <strong>참</strong>.</p>
<p>역 : 「$x$ 가 3의 배수이면 6의 배수이다.」 $x=3$ 은 3의 배수이지만 6의 배수는 아니므로 반례가 있어 <strong>거짓</strong>.</p>
<p>대우 : 「$x$ 가 3의 배수가 아니면 6의 배수가 아니다.」 원래 명제가 참이므로 대우도 <strong>참</strong>.</p>
<p><strong>답: 원래 명제 참, 역 거짓(반례 $x=3$), 대우 참</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">명제 「$x>2$ 이면 $x>5$ 이다.」 의 참·거짓을 판별하시오.</p>
<div class="exa">
<p>진리집합으로 보면 $P=\{x\mid x\gt2\}$, $Q=\{x\mid x\gt5\}$ 입니다.</p>
<p>수직선에 그려 보면 $P$ 에는 3, 4처럼 $Q$ 에 속하지 않는 값이 있으므로 $P\subset Q$ 가 아닙니다.</p>
<p>반례 : $x=3$ ($x>2$ 이지만 $x>5$ 가 아님)</p>
<p><strong>답: 거짓 (반례 $x=3$)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">전체집합이 자연수일 때, 두 조건 $p:\ x^2-3x+2=0,\ \ q:\ x\le3$ 에 대하여 $p$ 는 $q$ 이기 위한 어떤 조건인지 말하시오.</p>
<div class="exa">
<p>$p$ 의 진리집합 : $x^2-3x+2=(x-1)(x-2)=0$ 이므로 $P=\{1,2\}$</p>
<p>$q$ 의 진리집합 : $Q=\{1,2,3\}$</p>
<p>$P\subset Q$ 이므로 $p\Rightarrow q$ 는 참입니다. 하지만 $3\in Q$ 이고 $3\notin P$ 이므로 $q\Rightarrow p$ 는 거짓입니다.</p>
<p><strong>답: 충분조건이지만 필요조건은 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">두 조건 $p:\ -2\le x\le3,\ \ q:\ k-1\le x\le k+2$ 에 대하여 $q$ 가 $p$ 이기 위한 충분조건이 되도록 하는 실수 $k$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>$q$ 가 $p$ 이기 위한 충분조건이면 $q\Rightarrow p$ 이므로 $Q\subset P$ 입니다.</p>
<p>수직선에서 $Q$ 의 양 끝이 $P$ 안에 있어야 합니다.</p>
<p>왼쪽 끝 : $-2\le k-1$ 에서 $k\ge-1$</p>
<p>오른쪽 끝 : $k+2\le3$ 에서 $k\le1$</p>
<p>두 조건을 모두 만족하는 범위는 $-1\le k\le1$ (등호가 들어가는지 꼭 확인: 양 끝이 일치해도 포함이므로 등호 포함)</p>
<p><strong>답: $-1\le k\le1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">두 조건 $p:\ -2\le x\le3,\ \ q:\ k-5\le x\le k+4$ 에 대하여 $q$ 가 $p$ 이기 위한 필요조건이 되도록 하는 실수 $k$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>$q$ 가 $p$ 이기 위한 필요조건이면 $p\Rightarrow q$, 즉 $P\subset Q$ 입니다. (큰 집합이 필요조건)</p>
<p>$P$ 의 양 끝이 $Q$ 안에 있어야 합니다.</p>
<p>왼쪽 : $k-5\le-2$ 에서 $k\le3$</p>
<p>오른쪽 : $3\le k+4$ 에서 $k\ge-1$</p>
<p><strong>답: $-1\le k\le3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">다음 명제의 부정을 쓰고 참·거짓을 판별하시오. 「모든 실수 $x$ 에 대하여 $x^2\ge0$ 이다.」</p>
<div class="exa">
<p>"모든"의 부정은 "어떤 ... 아니다" 입니다.</p>
<p>부정 : 「어떤 실수 $x$ 에 대하여 $x^2\lt0$ 이다.」</p>
<p>실수는 제곱하면 0 이상이므로 원래 명제는 참이고, 따라서 부정은 거짓입니다. (명제와 그 부정은 참·거짓이 항상 반대)</p>
<p><strong>답: 부정은 「어떤 실수 $x$ 에 대하여 $x^2\lt0$ 이다.」 (거짓)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"참인 명제의 역도 참"이라고 착각하기 쉽습니다. 역은 따로 확인해야 합니다. (예시 1)</li>
<li>거짓을 보일 때는 <strong>반례 하나</strong>로 충분하지만, 참을 보일 때는 반례 몇 개를 찾아보지 못했다고 참이 되지 않습니다. 반드시 증명하거나 진리집합의 포함관계를 확인하세요.</li>
<li>충분·필요의 방향을 거꾸로 말하는 실수 : $p\Rightarrow q$ 이면 <strong>$p$ 가 충분</strong>, $q$ 가 필요입니다.</li>
<li>범위 문제에서 등호를 넣을지 말지 : 양 끝이 겹치는 경우에도 부분집합이면 등호를 포함합니다. 단, 부등호가 $\lt$ 인 열린구간과 섞여 있으면 따로 확인하세요.</li>
<li>"모든"의 부정을 "모든 ... 아니다"로 쓰는 실수. 부정은 "어떤 ... 아니다"입니다.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"작은 집합 → 큰 집합"</strong> 이 참입니다. 충분조건이 작은 집합, 필요조건이 큰 집합입니다.</p>
<p>증명이 막히면 <strong>대우로 바꿔서</strong> 증명해 보세요. 특히 결론이 "~가 아니다", "~또는~" 꼴이면 대우가 훨씬 쉽습니다.</p>
<p>거짓임을 보이려면 <strong>반례 하나</strong>면 충분합니다. 반례는 대개 <strong>가정은 만족하는 경계값</strong> 근처에서 찾으세요.</p>
<p>범위로 된 조건은 <strong>수직선에 두 구간을 그려서</strong> 어느 구간이 어느 구간 안에 들어가는지 눈으로 보면 틀리지 않습니다. 끝점에서 등호가 있으면 점을 칠하고, 없으면 비워 둡니다.</p>
<p>자연수의 배수 문제는 <strong>"큰 수의 배수 ⊂ 작은 수의 배수"</strong> 가 약수 관계일 때만 성립합니다. 예) 6의 배수 ⊂ 3의 배수, 4의 배수 ⊄ 6의 배수.</p>`
      },

      /* ───────── 3. 절대부등식과 산술·기하평균 ───────── */
      {
        title: '절대부등식과 산술·기하평균',
        body: r`
<p class="lead-line">"합이 일정하면 곱이 최대, 곱이 일정하면 합이 최소"이고, 그 값은 <strong>두 수가 같을 때</strong> 얻어집니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>절대부등식</strong> : 문자에 어떤 값(허용된 범위)을 넣어도 항상 성립하는 부등식. 예) 실수 $a$ 에 대하여 $a^2\ge0$.</li>
<li><strong>산술평균</strong> : $\dfrac{a+b}{2}$ (더해서 나눈 평균)</li>
<li><strong>기하평균</strong> : $\sqrt{ab}$ (곱해서 제곱근 한 평균)</li>
<li>두 수가 모두 양수일 때 산술평균은 기하평균보다 <strong>크거나 같습니다</strong>.</li>
</ul>
</div>

<div class="formula">
$$a>0,\ b>0\ \Rightarrow\ \frac{a+b}{2}\ \ge\ \sqrt{ab}\qquad(\text{등호는 }a=b\text{ 일 때})$$
$$a+b\ge2\sqrt{ab}\qquad ab\le\left(\frac{a+b}{2}\right)^2$$
$$a^2+b^2\ge2ab\ \ (a,b\text{ 는 실수, 등호는 }a=b)$$
$$(a^2+b^2)(x^2+y^2)\ge(ax+by)^2\quad(\text{코시-슈바르츠, 등호는 }ay=bx)$$
$$|a|+|b|\ge|a+b|\quad(\text{등호는 }ab\ge0)$$
</div>
<ul>
<li>$a+b\ge2\sqrt{ab}$ : 곱 $ab$ 가 일정하면 <strong>합의 최솟값</strong>이 $2\sqrt{ab}$.</li>
<li>$ab\le\left(\dfrac{a+b}{2}\right)^2$ : 합 $a+b$ 가 일정하면 <strong>곱의 최댓값</strong>이 $\left(\dfrac{a+b}{2}\right)^2$.</li>
<li>등호가 성립하는 순간이 바로 최솟값·최댓값이 되는 값입니다.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a>0,\ b>0$ 일 때 $\sqrt a,\ \sqrt b$ 를 써서 차를 구해 보면</p>
<p>$$\frac{a+b}{2}-\sqrt{ab}=\frac{a-2\sqrt{ab}+b}{2}=\frac{(\sqrt a-\sqrt b)^2}{2}\ \ge\ 0$$</p>
<p>제곱은 0 이상이므로 항상 성립하고, 0이 되는 때는 $\sqrt a=\sqrt b$, 즉 $a=b$ 일 때뿐입니다. 이처럼 <strong>(큰 쪽) − (작은 쪽) $\ge0$ 임을 보이는 것</strong>이 부등식 증명의 가장 기본적인 방법입니다.</p>
<p>또 $a^2+b^2-2ab=(a-b)^2\ge0$ 이므로 $a^2+b^2\ge2ab$ 입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$x>0$ 일 때, $x+\dfrac{9}{x}$ 의 최솟값과 그때의 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x>0,\ \dfrac9x>0$ 이므로 산술·기하평균 부등식을 쓸 수 있습니다.</p>
<p>$x+\dfrac9x\ge2\sqrt{x\cdot\dfrac9x}=2\sqrt9=6$ (곱이 $9$ 로 상수가 됩니다)</p>
<p>등호는 $x=\dfrac9x$, 즉 $x^2=9$ 에서 $x=3$ ($x>0$) 일 때 성립합니다.</p>
<p><strong>답: 최솟값 6 ($x=3$ 일 때)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$a>0,\ b>0$ 이고 $a+b=10$ 일 때 $ab$ 의 최댓값을 구하시오.</p>
<div class="exa">
<p>$a+b\ge2\sqrt{ab}$ 에서 $10\ge2\sqrt{ab}$, 즉 $\sqrt{ab}\le5$</p>
<p>양변을 제곱하면 $ab\le25$</p>
<p>등호는 $a=b=5$ 일 때 성립합니다.</p>
<p><strong>답: 최댓값 25</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">둘레의 길이가 40인 직사각형 중 넓이가 최대인 것의 넓이를 구하시오.</p>
<div class="exa">
<p>가로를 $a$, 세로를 $b$ 라 하면 $2(a+b)=40$ 이므로 $a+b=20$</p>
<p>넓이 $ab$ 는 (합이 일정) → 최댓값을 가집니다.</p>
<p>$20=a+b\ge2\sqrt{ab}$ 에서 $\sqrt{ab}\le10$ 이므로 $ab\le100$</p>
<p>등호는 $a=b=10$, 즉 정사각형일 때 성립합니다.</p>
<p><strong>답: 100 (한 변이 10인 정사각형)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$x>0$ 일 때, $4x+\dfrac1x$ 의 최솟값과 그때의 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$4x+\dfrac1x\ge2\sqrt{4x\cdot\dfrac1x}=2\sqrt4=4$</p>
<p>등호는 $4x=\dfrac1x$ 에서 $x^2=\dfrac14$, $x>0$ 이므로 $x=\dfrac12$ 일 때 성립합니다.</p>
<p><strong>답: 최솟값 4 ($x=\dfrac12$ 일 때)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$x>2$ 일 때, $x+\dfrac{4}{x-2}$ 의 최솟값을 구하시오.</p>
<div class="exa">
<p>분모의 $x-2$ 를 한 덩어리로 만들기 위해 $x=(x-2)+2$ 로 변형합니다.</p>
<p>$x+\dfrac4{x-2}=(x-2)+\dfrac4{x-2}+2$</p>
<p>$x-2>0$ 이므로 $(x-2)+\dfrac4{x-2}\ge2\sqrt{(x-2)\cdot\dfrac4{x-2}}=2\cdot2=4$</p>
<p>따라서 $x+\dfrac4{x-2}\ge4+2=6$</p>
<p>등호는 $x-2=\dfrac4{x-2}$, 즉 $(x-2)^2=4$ 에서 $x-2=2$, $x=4$ 일 때 성립합니다.</p>
<p><strong>답: 최솟값 6 ($x=4$ 일 때)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">$x>0,\ y>0$ 일 때, $(x+4y)\left(\dfrac4x+\dfrac1y\right)$ 의 최솟값을 구하시오.</p>
<div class="exa">
<p>먼저 전개합니다. $(x+4y)\left(\dfrac4x+\dfrac1y\right)=4+\dfrac xy+\dfrac{16y}{x}+4=8+\dfrac xy+\dfrac{16y}x$</p>
<p>$\dfrac xy>0,\ \dfrac{16y}x>0$ 이므로 $\dfrac xy+\dfrac{16y}x\ge2\sqrt{\dfrac xy\cdot\dfrac{16y}x}=2\sqrt{16}=8$</p>
<p>따라서 $\ge8+8=16$</p>
<p>등호는 $\dfrac xy=\dfrac{16y}x$, 즉 $x^2=16y^2$, $x=4y$ 일 때 성립합니다.</p>
<p><strong>답: 최솟값 16</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>양수 조건</strong>을 확인하지 않는 실수. 음수일 때는 쓸 수 없습니다. 예를 들어 $x<0$ 이면 $x+\dfrac9x\le-6$ 이 되어 <em>최솟값이 아니라 최댓값</em>이 나옵니다.</li>
<li><strong>등호가 성립하는 값이 존재하는지 확인하지 않는 실수.</strong> 등호 조건을 만족하는 $x$ 가 주어진 범위에 없으면 그 값은 최솟값이 아닙니다. (예: 조건이 $x\ge3$ 인데 등호 조건이 $x=2$)</li>
<li><strong>곱이 상수가 되지 않는데 쓰는 실수.</strong> $x+\dfrac{4}{x^2}$ 은 곱이 $\dfrac4x$ 로 상수가 아니므로 이대로는 쓸 수 없습니다. 짝을 지어 곱이 상수가 되도록 먼저 쪼개거나 바꿔야 합니다.</li>
<li>부등식을 <strong>두 번</strong> 연달아 써서 최솟값을 구했는데 두 번의 등호 조건이 서로 다른 값이면, 최솟값이 될 수 없습니다.</li>
</ul>
</div>`,
        tip: r`
<p>최솟값 문제는 <strong>"곱이 상수가 되도록 짝을 짓는다"</strong> 가 비결입니다.</p>
<p>$x>0$ 일 때 $x+\dfrac4x\ge2\sqrt{x\cdot\dfrac4x}=2\cdot2=4$ (등호는 $x=\dfrac4x$, 즉 $x=2$)</p>
<p>풀이 끝에 <strong>등호가 성립하는 값이 실제로 가능한지</strong> 꼭 확인하세요. 안 되면 최솟값이 아닙니다.</p>
<p>$ax+\dfrac bx$ 꼴의 최솟값은 외우면 빠릅니다. <strong>$2\sqrt{ab}$</strong> (등호는 $x=\sqrt{\dfrac ba}$).</p>
<p>분모에 $x-k$ 가 있으면 <strong>$x=(x-k)+k$</strong> 로 바꿔서 분모와 같은 덩어리를 만드세요.</p>
<p>$(ax+by)\left(\dfrac cx+\dfrac dy\right)$ 꼴은 <strong>전개해서 $\dfrac xy,\ \dfrac yx$ 두 항만 기하평균</strong>을 쓰면 됩니다. 최솟값은 $\left(\sqrt{ac}+\sqrt{bd}\right)^2$ 입니다.</p>`
      },

      /* ───────── 4. (추가) 집합의 뜻과 표현 ───────── */
      {
        title: '집합의 뜻과 표현',
        body: r`
<p class="lead-line">집합은 "기준이 분명한 모임"이고, 나타내는 방법은 <strong>원소나열법 · 조건제시법 · 벤다이어그램</strong> 세 가지입니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>집합</strong> : 어떤 기준에 따라 대상을 분명하게 정할 수 있는 모임. 예) "10 이하의 소수"는 집합이지만 "키가 큰 학생들의 모임"은 기준이 분명하지 않아 집합이 아닙니다.</li>
<li><strong>원소</strong> : 집합을 이루는 하나하나의 대상. $a$ 가 집합 $A$ 의 원소이면 $a\in A$, 아니면 $a\notin A$ 로 씁니다.</li>
<li><strong>원소나열법</strong> : 원소를 $\{\ \}$ 안에 모두 나열. 예) $A=\{2,3,5,7\}$</li>
<li><strong>조건제시법</strong> : 원소가 만족하는 조건을 제시. 예) $A=\{x\mid x\text{ 는 10 이하의 소수}\}$ ("$x$ 는 ~이다"의 형태, 세로선 $\mid$ 앞이 문자, 뒤가 조건)</li>
<li><strong>벤다이어그램</strong> : 집합을 둥근 그림으로 나타내고 그 안에 원소를 적는 방법.</li>
<li><strong>유한집합</strong> : 원소가 유한개인 집합. <strong>무한집합</strong> : 원소가 무수히 많은 집합. <strong>공집합 $\varnothing$</strong> : 원소가 하나도 없는 집합 ($n(\varnothing)=0$, 유한집합으로 봅니다).</li>
<li><strong>같은 집합</strong> : 두 집합의 원소가 정확히 같을 때 $A=B$. 원소의 순서나 중복은 상관없습니다. $\{1,2,3\}=\{3,2,1\}=\{1,1,2,3\}$</li>
</ul>
</div>

<div class="formula">
$$\mathbb N\ (\text{자연수}),\quad\mathbb Z\ (\text{정수}),\quad\mathbb Q\ (\text{유리수}),\quad\mathbb R\ (\text{실수})\qquad \mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">조건제시법으로 나타낸 $A=\{x\mid x\text{ 는 12의 약수}\}$ 를 원소나열법으로 나타내고 $n(A)$ 를 구하시오.</p>
<div class="exa">
<p>12를 나누어떨어지게 하는 자연수를 모두 찾습니다. $1,2,3,4,6,12$</p>
<p>$A=\{1,2,3,4,6,12\}$ 이므로 $n(A)=6$</p>
<p><strong>답: $A=\{1,2,3,4,6,12\},\ n(A)=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$B=\{x\mid x^2-5x+6=0\}$ 를 원소나열법으로 나타내시오.</p>
<div class="exa">
<p>$x^2-5x+6=(x-2)(x-3)=0$ 이므로 $x=2$ 또는 $x=3$</p>
<p><strong>답: $B=\{2,3\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">다음 중 집합인 것과 공집합인 것을 고르시오. (㉠) 5보다 작은 자연수 모임 (㉡) 가까운 도시의 모임 (㉢) $\{x\mid x\text{ 는 }0\lt x\lt1\text{ 인 자연수}\}$</p>
<div class="exa">
<p>(㉠) 기준이 분명합니다. $\{1,2,3,4\}$ 이므로 집합입니다.</p>
<p>(㉡) "가까운"은 사람마다 기준이 달라 집합이 아닙니다.</p>
<p>(㉢) $0$ 과 $1$ 사이에는 자연수가 없으므로 원소가 하나도 없는 집합, 즉 공집합 $\varnothing$ 입니다.</p>
<p><strong>답: 집합은 (㉠), (㉢), 그중 공집합은 (㉢)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\varnothing$ 은 원소가 0개, $\{\varnothing\}$ 은 원소가 1개입니다. $n(\{0\})=1$ 이고 $\{0\}\ne\varnothing$ 입니다.</li>
<li>$\in$ 은 <strong>원소와 집합</strong> 사이에, $\subset$ 은 <strong>집합과 집합</strong> 사이에 씁니다. $2\in A,\ \{2\}\subset A$</li>
<li>같은 원소를 중복해서 쓴다고 원소 개수가 늘지 않습니다. $n(\{1,1,2\})=2$</li>
</ul>
</div>`,
        tip: r`
<p>조건제시법은 <strong>"$\{x\mid$ 조건 $\}$" 를 만나면 "조건을 만족하는 $x$ 를 모두 적어 본다"</strong> 로 읽으면 됩니다. 처음엔 꼭 원소나열법으로 풀어 써 보세요.</p>
<p>원소가 많으면 $\{1,2,3,\cdots,20\}$ 처럼 규칙이 보이게 적어도 되지만, 개수를 셀 때는 <strong>맨 끝을 포함하는지</strong> 조심하세요.</p>`
      },

      /* ───────── 5. (추가) 전체집합·여집합과 드모르간 법칙 ───────── */
      {
        title: '여집합과 드모르간 법칙',
        body: r`
<p class="lead-line">복잡한 집합 식은 <strong>"괄호 풀면 $\cup\leftrightarrow\cap$, 문자마다 $c$ 붙이기"</strong> 와 분배법칙으로 정리합니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>전체집합 $U$ 에서 집합 $A$ 에 속하지 않는 원소를 모은 집합이 $A$ 의 여집합 $A^c$ 입니다. 여집합은 "$A$ 의 반대편"이라고 생각하면 됩니다.</p>
</div>

<div class="formula">
$$(A^c)^c=A,\quad U^c=\varnothing,\quad\varnothing^c=U$$
$$A\cup A^c=U,\qquad A\cap A^c=\varnothing$$
$$(A\cup B)^c=A^c\cap B^c,\qquad(A\cap B)^c=A^c\cup B^c\quad(\text{드모르간 법칙})$$
$$A\subset B\iff A\cap B=A\iff A\cup B=B\iff B^c\subset A^c\iff A\cap B^c=\varnothing\iff A-B=\varnothing$$
</div>
<ul>
<li>마지막 줄이 중요합니다. 포함관계를 나타내는 여러 가지 표현이 <strong>모두 같은 뜻</strong>입니다. 문제에서 이 중 하나를 주면 나머지로 바꿔 쓸 수 있습니다.</li>
</ul>

<div class="why"><strong class="label">왜 드모르간 법칙이 성립할까?</strong>
<p>$x\in(A\cup B)^c$ 는 "$x$ 가 $A\cup B$ 에 속하지 않는다" 입니다. $A$ 와 $B$ 중 <em>어느 쪽에도</em> 속하지 않아야 하므로 "$A$ 에 속하지 않고 <strong>그리고</strong> $B$ 에도 속하지 않는다", 즉 $x\in A^c\cap B^c$ 입니다.</p>
<p>이렇게 "또는"의 부정이 "그리고(둘 다 아니다)"가 되는 것이 합집합과 교집합이 서로 뒤집히는 이유입니다. 명제의 "또는/그리고"의 부정과 똑같은 구조입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$U=\{1,2,3,4,5,6,7,8\},\ A=\{1,2,3,4\},\ B=\{3,4,5,6\}$ 일 때 $(A\cup B)^c$ 와 $(A\cap B)^c$ 를 구하시오.</p>
<div class="exa">
<p>$A\cup B=\{1,2,3,4,5,6\}$ 이므로 $(A\cup B)^c=\{7,8\}$</p>
<p>(드모르간 확인) $A^c=\{5,6,7,8\}$, $B^c=\{1,2,7,8\}$ 에서 $A^c\cap B^c=\{7,8\}$ 으로 같습니다.</p>
<p>$A\cap B=\{3,4\}$ 이므로 $(A\cap B)^c=\{1,2,5,6,7,8\}$</p>
<p>(확인) $A^c\cup B^c=\{1,2,5,6,7,8\}$ 으로 같습니다.</p>
<p><strong>답: $\{7,8\},\ \{1,2,5,6,7,8\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$(A-B)\cup(A\cap B)$ 를 간단히 하시오.</p>
<div class="exa">
<p>$A-B=A\cap B^c$ 로 바꿉니다.</p>
<p>$(A\cap B^c)\cup(A\cap B)=A\cap(B^c\cup B)$ (분배법칙으로 $A$ 를 묶음)</p>
<p>$B^c\cup B=U$ 이므로 $A\cap U=A$</p>
<p><strong>답: $A$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$A\subset B$ 일 때, $A\cap B^c$ 와 $A\cup(B-A)$ 를 간단히 하시오.</p>
<div class="exa">
<p>$A\subset B$ 이면 $A\cap B^c=\varnothing$ ($A$ 에는 $B$ 밖의 원소가 없음)</p>
<p>$B-A$ 는 $B$ 에서 $A$ 를 뺀 부분이므로, 이것에 다시 $A$ 를 합치면 $B$ 가 됩니다. $A\cup(B-A)=B$</p>
<p><strong>답: $\varnothing,\ B$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>드모르간에서 $\cup,\ \cap$ 만 뒤집고 각 집합에 $c$ 를 붙이는 것을 잊는 실수. $(A\cup B)^c=A^c\cap B^c$ 입니다. ($A\cap B$ 가 아님!)</li>
<li>$(A\cup B)^c$ 를 $A^c\cup B^c$ 로 쓰는 실수 : 성질이 완전히 다릅니다.</li>
<li>여집합을 구할 때 <strong>전체집합 $U$</strong> 가 무엇인지 문제에서 먼저 확인하세요.</li>
</ul>
</div>`,
        tip: r`
<p>식 변형 순서 : <strong>① 차집합 $A-B$ 를 $A\cap B^c$ 로 바꾼다 → ② 드모르간으로 괄호 밖 $c$ 를 안으로 → ③ 분배법칙으로 묶는다</strong>. 이렇게 하면 대부분 한두 줄로 정리됩니다.</p>
<p>$A\cup A^c=U$, $A\cap A^c=\varnothing$ 이 보이면 바로 정리하세요. 이 두 식이 가장 자주 쓰입니다.</p>
<p>벤다이어그램에 <strong>음영을 칠해서 두 식이 같은 영역인지</strong> 비교하면 식 변형이 맞는지 확인할 수 있습니다.</p>`
      },

      /* ───────── 6. (추가) 명제의 증명 ───────── */
      {
        title: '명제의 증명 (대우와 귀류법)',
        body: r`
<p class="lead-line">직접 증명이 어려울 때는 <strong>대우를 증명</strong>하거나 <strong>결론을 부정해서 모순을 찾는 귀류법</strong>을 씁니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>증명</strong> : 이미 참이라고 인정된 사실(정의·정리)을 바탕으로 어떤 명제가 참임을 논리적으로 보이는 것.</li>
<li><strong>정의</strong> : 용어의 뜻을 분명하게 약속한 문장. <strong>정리</strong> : 증명된 명제 중 기본이 되는 것.</li>
<li><strong>직접증명</strong> : 가정에서 출발하여 결론을 이끌어 냄.</li>
<li><strong>대우를 이용한 증명</strong> : $p\to q$ 대신 대우 $\sim q\to\sim p$ 를 증명. (참·거짓이 같기 때문)</li>
<li><strong>귀류법</strong> : 결론을 부정한 가정에서 출발해 모순(가정이나 정리와 어긋나는 결과)이 생김을 보여 원래 명제가 참임을 증명.</li>
<li><strong>삼단논법</strong> : $p\to q$ 와 $q\to r$ 가 참이면 $p\to r$ 도 참.</li>
</ul>
</div>

<div class="formula">
$$(p\to q)\equiv(\sim q\to\sim p)\qquad (p\to q)\ \text{참}\ \&\ (q\to r)\ \text{참}\ \Rightarrow\ (p\to r)\ \text{참}$$
</div>

<div class="why"><strong class="label">왜 대우로 증명해도 될까?</strong>
<p>$P\subset Q$ 이면 반드시 $Q^c\subset P^c$ 입니다. 벤다이어그램에서 $P$ 가 $Q$ 안에 있으면 $Q$ 밖의 모든 점은 $P$ 밖에도 있기 때문이지요. 그래서 $p\to q$ 와 $\sim q\to\sim p$ 는 항상 같이 참이거나 같이 거짓입니다.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">자연수 $n$ 에 대하여 「$n^2$ 이 짝수이면 $n$ 도 짝수이다」 를 증명하시오.</p>
<div class="exa">
<p>결론이 "짝수"이므로 직접 증명보다 대우가 쉽습니다.</p>
<p>대우 : 「$n$ 이 홀수이면 $n^2$ 도 홀수이다」</p>
<p>$n$ 이 홀수이면 $n=2k+1$ ($k$ 는 0 이상의 정수)로 쓸 수 있습니다.</p>
<p>$n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$ 은 홀수입니다.</p>
<p>대우가 참이므로 원래 명제도 참입니다.</p>
<p><strong>답: 증명 완료</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">자연수 $a,\ b$ 에 대하여 「$a+b\ge5$ 이면 $a\ge3$ 또는 $b\ge3$ 이다」 를 증명하시오.</p>
<div class="exa">
<p>대우를 만듭니다. 결론 "$a\ge3$ 또는 $b\ge3$" 의 부정은 "$a\lt3$ 이고 $b\lt3$" (드모르간) 입니다.</p>
<p>대우 : 「$a\lt3$ 이고 $b\lt3$ 이면 $a+b\lt5$ 이다」</p>
<p>자연수이므로 $a\le2,\ b\le2$ 이고, $a+b\le4\lt5$ 가 되어 대우는 참입니다.</p>
<p>따라서 원래 명제도 참입니다.</p>
<p><strong>답: 증명 완료</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$\sqrt2$ 가 무리수임을 귀류법으로 증명하시오.</p>
<div class="exa">
<p>결론을 부정합니다. $\sqrt2$ 가 유리수라고 가정하면 $\sqrt2=\dfrac mn$ ($m,n$ 은 서로소인 자연수)로 쓸 수 있습니다.</p>
<p>양변을 제곱하면 $2=\dfrac{m^2}{n^2}$, 즉 $m^2=2n^2$. 따라서 $m^2$ 은 짝수이고, 예시 1에 의해 $m$ 도 짝수입니다. $m=2k$ 로 놓습니다.</p>
<p>$4k^2=2n^2$ 에서 $n^2=2k^2$ 이므로 $n^2$ 도 짝수, 따라서 $n$ 도 짝수입니다.</p>
<p>$m,n$ 이 모두 짝수라는 것은 <strong>서로소라는 가정에 모순</strong>입니다. 그러므로 $\sqrt2$ 는 유리수가 아닙니다.</p>
<p><strong>답: $\sqrt2$ 는 무리수 (증명 완료)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>대우를 만들 때 "또는 ↔ 그리고"를 바꾸지 않는 실수. 결론이 "A 또는 B"이면 그 부정은 "A가 아니고 B도 아니다"입니다.</li>
<li>귀류법에서 <strong>결론을 부정</strong>해야 하는데 가정을 부정하는 실수.</li>
<li>예를 몇 개 확인한 것을 증명이라고 하면 안 됩니다. 증명은 <strong>모든 경우</strong>에 대해 보이는 것입니다.</li>
</ul>
</div>`,
        tip: r`
<p>결론이 <strong>"~가 아니다"</strong>, <strong>"~ 또는 ~"</strong>, <strong>"적어도 하나는 ~"</strong> 이면 직접 증명이 어렵고 <strong>대우 · 귀류법</strong>이 쉽습니다.</p>
<p>짝수·홀수 증명은 <strong>$2k$, $2k+1$</strong> 로 놓고 식을 정리하는 것이 정석입니다.</p>
<p>"유일하다", "존재하지 않는다", "무리수이다" 같은 말은 <strong>귀류법의 단골 신호</strong>입니다.</p>`
      },

      /* ───────── 7. (추가) 충분조건·필요조건 쉬운 암기법 ───────── */
      {
        title: '충분조건·필요조건 쉽게 구분하기',
        body: r`
<p class="lead-line">화살표 $p\Rightarrow q$ 에서 <strong>출발점 $p$ = 충분, 도착점 $q$ = 필요</strong>, 두 방향이 다 되면 필요충분입니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>"충분조건"은 <em>그것만 만족하면 결론이 보장</em>되는 조건, "필요조건"은 <em>결론이 되려면 반드시 갖춰야 하는</em> 조건입니다.</p>
<ul>
<li>$p\Rightarrow q$ : $p$ 는 $q$ 의 <strong>충분</strong>조건 ($p$ 만 되면 $q$ 는 확실히 됨), $q$ 는 $p$ 의 <strong>필요</strong>조건 ($p$ 가 되려면 $q$ 는 꼭 되어야 함)</li>
<li>$p\Leftrightarrow q$ : 서로 필요충분조건</li>
</ul>
</div>

<div class="formula">
$$p\Rightarrow q\ \Longleftrightarrow\ P\subset Q\qquad p\Leftrightarrow q\ \Longleftrightarrow\ P=Q$$
</div>

<div class="def"><strong class="label">4단계 판별법</strong>
<ul>
<li>① $p\Rightarrow q$ 가 참인가? (반례 찾기)</li>
<li>② $q\Rightarrow p$ 가 참인가? (반례 찾기)</li>
<li>③ 결과에 따라 아래 표로 답을 정합니다.</li>
</ul>
<ul>
<li>①만 참 → $p$ 는 $q$ 이기 위한 <strong>충분조건</strong> (필요는 아님)</li>
<li>②만 참 → $p$ 는 $q$ 이기 위한 <strong>필요조건</strong> (충분은 아님)</li>
<li>①②모두 참 → <strong>필요충분조건</strong></li>
<li>①②모두 거짓 → <strong>충분조건도 필요조건도 아니다</strong></li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">$p:\ x=2,\ \ q:\ x^2=4$ 일 때 $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>① $p\Rightarrow q$ : $x=2$ 이면 $x^2=4$ → 참</p>
<p>② $q\Rightarrow p$ : $x^2=4$ 이면 $x=2$ ? $x=-2$ 이면 $x^2=4$ 이지만 $x\ne2$ → 거짓</p>
<p><strong>답: 충분조건이지만 필요조건은 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$p:\ x>0$ 이고 $y>0,\ \ q:\ xy>0$ 일 때 $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>① $p\Rightarrow q$ : 양수끼리 곱하면 양수 → 참</p>
<p>② $q\Rightarrow p$ : $x=-1,\ y=-1$ 이면 $xy=1>0$ 이지만 $p$ 는 거짓 → 거짓</p>
<p><strong>답: 충분조건이지만 필요조건은 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">$p:\ x^2-1=0,\ \ q:\ x=1$ 일 때 $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>$P=\{-1,1\},\ Q=\{1\}$</p>
<p>① $p\Rightarrow q$ : $x=-1$ 이 반례 → 거짓</p>
<p>② $q\Rightarrow p$ : $x=1$ 이면 $x^2-1=0$ → 참 ($Q\subset P$)</p>
<p><strong>답: 필요조건이지만 충분조건은 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4</strong>
<p class="exq">$p:\ |x|\lt2,\ \ q:\ x^2\lt4$ (실수 $x$) 일 때 $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>$P=\{x\mid-2\lt x\lt2\}$</p>
<p>$x^2\lt4$ 이면 $(x-2)(x+2)\lt0$ 이므로 $-2\lt x\lt2$, 즉 $Q=\{x\mid-2\lt x\lt2\}$</p>
<p>$P=Q$ 이므로 ①②가 모두 참입니다.</p>
<p><strong>답: 필요충분조건</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5</strong>
<p class="exq">$p:\ x$ 는 4의 배수,\ \ $q:\ x$ 는 6의 배수 (자연수 $x$) 일 때 $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>① $p\Rightarrow q$ : $x=4$ 는 4의 배수지만 6의 배수가 아님 → 거짓</p>
<p>② $q\Rightarrow p$ : $x=6$ 은 6의 배수지만 4의 배수가 아님 → 거짓</p>
<p><strong>답: 충분조건도 필요조건도 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6</strong>
<p class="exq">실수 $a,\ b$ 에 대하여 $p:\ a^2+b^2=0,\ \ q:\ a=0$ 이고 $b=0$ 일 때, $p$ 는 $q$ 이기 위한 어떤 조건입니까?</p>
<div class="exa">
<p>① $p\Rightarrow q$ : $a^2\ge0,\ b^2\ge0$ 이므로 합이 0이려면 둘 다 0, 즉 $a=b=0$ → 참</p>
<p>② $q\Rightarrow p$ : $a=b=0$ 이면 $a^2+b^2=0$ → 참</p>
<p><strong>답: 필요충분조건</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"$p$ 는 $q$ 이기 위한 ~" 에서 <strong>주어가 누구인지</strong> 놓치는 실수. 같은 두 조건이라도 "$q$ 는 $p$ 이기 위한 ~" 으로 물으면 충분과 필요가 서로 바뀝니다.</li>
<li>한쪽만 확인하고 필요충분조건이라고 답하는 실수. 반드시 <strong>양방향 모두</strong> 확인하세요.</li>
<li>"필요조건이 크다"를 거꾸로 외우는 실수. 필요조건이 <strong>큰 집합</strong>입니다.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"충분 = 작은 집합(출발), 필요 = 큰 집합(도착)"</strong> 이라고 외우세요. 화살표가 "작은 것 → 큰 것"으로 가는 방향입니다.</p>
<p>한글 풀이 : <strong>충분</strong>은 "$p$ 만 있으면 충분히 $q$ 가 된다", <strong>필요</strong>는 "$q$ 가 되려면 $p$ 가 필요하다"가 아니라 <strong>"$p$ 가 되려면 $q$ 는 필요하다"</strong>. 헷갈리면 $p\Rightarrow q$ 를 한 줄 써 놓고 화살표 방향만 보세요.</p>
<p>범위 문제는 <strong>수직선에 구간 두 개를 그린 뒤 포함관계</strong>를 보면 곧바로 답이 나옵니다.</p>
<p>계산이 필요한 경우 $P,\ Q$ 의 원소를 나열해서 $P\subset Q$, $Q\subset P$ 중 어떤 것이 성립하는지만 따지세요.</p>`
      }
    ],
    examples: [
      {
        q: r`집합 $\{1,2,3,4,5\}$ 의 부분집합 중 $1,2$ 를 반드시 포함하는 것의 개수를 구하시오.`,
        a: r`<p>$1,2$ 는 이미 포함되므로 나머지 $3$ 개 원소만 선택합니다.</p>
<p>$2^{5-2}=2^3=8$</p><p><strong>답: 8</strong></p>`
      },
      {
        q: r`$x>0$ 일 때 $x+\dfrac{4}{x}$ 의 최솟값과, 그때의 $x$ 의 값을 구하시오.`,
        a: r`<p>산술·기하평균 부등식에서 $x+\dfrac4x\ge2\sqrt{x\cdot\dfrac4x}=4$</p>
<p>등호는 $x=\dfrac4x$ 일 때, $x^2=4$ 이므로 $x=2$ ($x>0$)</p>
<p><strong>답: 최솟값 4 ($x=2$ 일 때)</strong></p>`
      },
      {
        q: r`$n(A)=12,\ n(B)=9,\ n(A\cap B)=4$ 일 때 $n(A\cup B)$ 를 구하시오.`,
        a: r`<p>$n(A\cup B)=12+9-4=17$</p><p><strong>답: 17</strong></p>`
      },
      {
        q: r`$x>1$ 일 때 $x+\dfrac{9}{x-1}$ 의 최솟값을 구하시오.`,
        a: r`<p>$x=(x-1)+1$ 로 변형하면 $x+\dfrac9{x-1}=(x-1)+\dfrac9{x-1}+1$</p>
<p>$x-1>0$ 이므로 $(x-1)+\dfrac9{x-1}\ge2\sqrt9=6$</p>
<p>따라서 $\ge6+1=7$. 등호는 $x-1=3$, 즉 $x=4$ 일 때 성립합니다.</p>
<p><strong>답: 7</strong></p>`
      },
      {
        q: r`$p:\ -1\le x\le4,\ \ q:\ k\le x\le k+2$ 에 대하여 $q$ 가 $p$ 이기 위한 충분조건이 되도록 하는 실수 $k$ 의 값의 범위를 구하시오.`,
        a: r`<p>충분조건이므로 $q\Rightarrow p$, 즉 $Q\subset P$ 입니다.</p>
<p>왼쪽 끝 : $-1\le k$</p>
<p>오른쪽 끝 : $k+2\le4$ 에서 $k\le2$</p>
<p><strong>답: $-1\le k\le2$</strong></p>`
      },
      {
        q: r`$n(A)=20,\ n(B)=18,\ n(C)=15,\ n(A\cap B)=8,\ n(B\cap C)=6,\ n(C\cap A)=7,\ n(A\cap B\cap C)=3$ 일 때 $n(A\cup B\cup C)$ 를 구하시오.`,
        a: r`<p>$n(A\cup B\cup C)=20+18+15-8-6-7+3=35$</p><p><strong>답: 35</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS = window.__UNITS || []).push({
    id: 'function', no: 7, part: '공통수학2', title: '함수와 그래프',
    summary: '함수, 합성함수, 역함수, 유리함수, 무리함수',
    sections: [
      /* ───────── 0. 함수의 기본 ───────── */
      {
        title: '함수의 기본',
        body: r`
<p class="lead-line">함수는 "입력 $x$ 하나에 출력 $y$ 가 딱 하나만 나오는 약속"이고, 정의역·공역·치역과 일대일대응이 이 단원의 기본 언어예요.</p>

<div class="def"><strong class="label">개념</strong>
<p>두 집합 $X,\ Y$ 에 대하여 $X$ 의 <strong>모든</strong> 원소에 $Y$ 의 원소가 <strong>오직 하나씩</strong> 대응할 때, 이 대응을 $X$ 에서 $Y$ 로의 <strong>함수</strong>라 하고 $f:X\to Y$ 로 씁니다. $x$ 에 대응하는 $y$ 를 $y=f(x)$ 로 나타내요.</p>
<ul>
<li><strong>정의역</strong> $X$ : 입력($x$)이 될 수 있는 값 전체의 집합</li>
<li><strong>공역</strong> $Y$ : 출력이 들어갈 수 있다고 미리 정해 둔 집합 (출력이 나올 "후보 전체")</li>
<li><strong>함숫값</strong> $f(x)$ : $x$ 에 대응하는 $Y$ 의 원소</li>
<li><strong>치역</strong> $\{f(x)\mid x\in X\}$ : 실제로 나온 함숫값 전체의 집합 (치역 $\subset$ 공역)</li>
</ul>
<p>함수가 되려면 두 가지가 모두 필요해요. ① 정의역의 원소 <strong>하나도 빠짐없이</strong> 대응될 것, ② 하나의 $x$ 에 $y$ 가 <strong>두 개 이상 대응되지 않을 것</strong>. 반대로 서로 다른 $x$ 가 같은 $y$ 에 대응하는 것은 괜찮아요.</p>
<p>정의역이 따로 주어지지 않은 식 $y=f(x)$ 는 <strong>함수값이 실수로 정해지는 모든 실수 $x$</strong> 의 집합을 정의역으로 봅니다.</p>
</div>

<div class="def"><strong class="label">여러 가지 함수</strong>
<ul>
<li><strong>일대일함수</strong> : 정의역의 서로 다른 두 원소가 항상 서로 다른 함숫값을 가진다. ($x_1\ne x_2\Rightarrow f(x_1)\ne f(x_2)$)</li>
<li><strong>일대일대응</strong> : 일대일함수이면서 <strong>치역 = 공역</strong> (공역에 남는 원소가 없다)</li>
<li><strong>항등함수</strong> : 모든 $x$ 에 대해 $f(x)=x$</li>
<li><strong>상수함수</strong> : 모든 $x$ 에 대해 $f(x)=c$ (치역의 원소가 1개)</li>
</ul>
</div>

<div class="formula">
$$n(X)=m,\ n(Y)=n \text{ 일 때}$$
$$\text{함수의 개수}=n^{m},\qquad \text{일대일함수의 개수}={}_{n}\mathrm{P}_{m}\ (m\le n)$$
$$\text{일대일대응의 개수}=n!\ \ (m=n),\qquad \text{상수함수의 개수}=n$$
</div>
<ul>
<li>$x$ 하나마다 선택지가 $n$ 개이고 $x$ 가 $m$ 개이므로 함수는 $n\times n\times\cdots\times n=n^m$ 개예요.</li>
<li>일대일이면 이미 쓴 값을 다시 못 쓰므로 $n\times(n-1)\times\cdots\times(n-m+1)$ 개예요.</li>
<li>$m>n$ 이면 일대일함수는 <strong>0개</strong>입니다. (비둘기집 원리: 값이 모자라서 겹칠 수밖에 없어요.)</li>
</ul>

<div class="why"><strong class="label">왜 그럴까? — 일차함수가 일대일대응이 되는 조건</strong>
<p>$f(x)=ax+b$ ($a\ne0$) 는 직선이라서 끊어지지 않고 계속 증가하거나 계속 감소해요. 그래서 정의역이 $\{x\mid p\le x\le q\}$ 이면 치역은 양 끝점 $f(p),\ f(q)$ 사이의 구간 전체가 됩니다.</p>
<ul>
<li>$a\gt0$ (증가) : $f(p)=$ 공역의 최솟값, $f(q)=$ 공역의 최댓값</li>
<li>$a\lt0$ (감소) : $f(p)=$ 공역의 최댓값, $f(q)=$ 공역의 최솟값</li>
</ul>
<p>이 두 식으로 $a,\ b$ 를 구하면 됩니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 — 함숫값 구하기</strong>
<p class="exq">$f(x)=2x-3$ 일 때 $f(4)$ 의 값을 구하고, 정의역이 $X=\{1,2,3\}$ 일 때 치역을 구하시오.</p>
<div class="exa">
<p>$f(4)$ 는 $x$ 자리에 4를 그대로 넣습니다. $f(4)=2\cdot4-3=5$</p>
<p>치역은 정의역의 원소를 하나씩 넣어서 나온 값을 모읍니다. $f(1)=-1,\ f(2)=1,\ f(3)=3$</p>
<p><strong>답: $f(4)=5$, 치역 $\{-1,\ 1,\ 3\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 정의역이 몇 개의 수일 때의 치역</strong>
<p class="exq">정의역이 $X=\{-2,-1,0,1,2\}$ 인 함수 $f(x)=x^2+1$ 의 치역을 구하시오.</p>
<div class="exa">
<p>모든 값을 넣어 봅니다. $f(-2)=5,\ f(-1)=2,\ f(0)=1,\ f(1)=2,\ f(2)=5$</p>
<p>집합은 같은 원소를 한 번만 쓰므로 중복(5, 2)을 정리합니다.</p>
<p><strong>답: $\{1,\ 2,\ 5\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 구간에서의 치역 (이차함수)</strong>
<p class="exq">정의역이 $\{x\mid -1\le x\le 3\}$ 인 함수 $f(x)=x^2-2x+3$ 의 치역을 구하시오.</p>
<div class="exa">
<p>이차함수는 꼭짓점이 구간 안에 있는지가 핵심이에요. $f(x)=(x-1)^2+2$ 이므로 꼭짓점 $x=1$ 은 구간 $-1\le x\le3$ 안에 있습니다. 따라서 최솟값은 $f(1)=2$ 입니다.</p>
<p>최댓값은 구간의 양 끝에서 비교합니다. $f(-1)=1+2+3=6,\ f(3)=9-6+3=6$</p>
<p><strong>답: $\{y\mid 2\le y\le 6\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 절댓값이 들어간 함수의 치역</strong>
<p class="exq">정의역이 $\{x\mid -1\le x\le 4\}$ 인 함수 $f(x)=|x-2|+1$ 의 치역을 구하시오.</p>
<div class="exa">
<p>$|x-2|$ 는 $x=2$ 에서 가장 작은 값 0을 가져요. 그래서 $x=2$ 가 구간 안에 있으므로 최솟값은 $f(2)=1$ 입니다.</p>
<p>양 끝값을 비교합니다. $f(-1)=3+1=4,\ f(4)=2+1=3$ → 최댓값은 4</p>
<p><strong>답: $\{y\mid 1\le y\le 4\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 일대일대응이 되도록 $a,\ b$ 구하기</strong>
<p class="exq">함수 $f(x)=ax+b$ ($a\gt0$) 가 정의역 $\{x\mid 1\le x\le3\}$ 에서 공역 $\{y\mid 2\le y\le 8\}$ 로의 일대일대응일 때 $a,\ b$ 를 구하시오. 또 $a\lt0$ 이고 정의역 $\{x\mid -1\le x\le2\}$, 공역 $\{y\mid 0\le y\le6\}$ 인 경우도 구하시오.</p>
<div class="exa">
<p>(1) $a\gt0$ 이면 증가함수이므로 $f(1)=2,\ f(3)=8$ 입니다. 즉 $a+b=2,\ 3a+b=8$</p>
<p>두 식을 빼면 $2a=6$, $a=3$, $b=2-3=-1$</p>
<p>(2) $a\lt0$ 이면 감소함수이므로 $f(-1)=6,\ f(2)=0$ 입니다. 즉 $-a+b=6,\ 2a+b=0$</p>
<p>두 식을 빼면 $3a=-6$, $a=-2$, $b=4$ (검산: $f(-1)=2+4=6$, $f(2)=-4+4=0$)</p>
<p><strong>답: (1) $a=3,\ b=-1$ (2) $a=-2,\ b=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 — 함수의 개수 세기</strong>
<p class="exq">$X=\{1,2,3\},\ Y=\{a,b\}$ 에서 $X$ 에서 $Y$ 로의 함수의 개수를 구하고, $X=\{1,2\},\ Y=\{1,2,3,4\}$ 에서의 일대일함수의 개수, $X=Y=\{1,2,3\}$ 에서의 일대일대응의 개수도 구하시오.</p>
<div class="exa">
<p>함수의 개수: $X$ 의 원소 3개 각각이 $Y$ 의 원소 2개 중 하나로 갈 수 있으므로 $2^3=8$</p>
<p>일대일함수: $1$ 이 갈 곳 4가지, $2$ 는 이미 쓴 값을 빼고 3가지 → $4\times3=12$</p>
<p>일대일대응: $1$ 은 3가지, $2$ 는 2가지, $3$ 은 1가지 → $3!=6$</p>
<p><strong>답: 8개, 12개, 6개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 — $f$ 가 만족하는 식에서 함숫값 구하기</strong>
<p class="exq">함수 $f$ 가 $f(2x+1)=6x-1$ 을 만족할 때 $f(5)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$f(\ )$ 안의 식이 5가 되게 합니다. $2x+1=5$ 이면 $x=2$</p>
<p>$x=2$ 를 오른쪽에 넣으면 $f(5)=6\cdot2-1=11$</p>
<p>(검산: $2x+1=t$ 로 두면 $x=\dfrac{t-1}{2}$, $f(t)=3(t-1)-1=3t-4$, $f(5)=11$)</p>
<p><strong>답: 11</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"공역 = 치역"이라고 생각하는 것. 공역은 정해진 후보이고, 치역은 실제로 나온 값이에요. 일대일대응일 때만 둘이 같습니다.</li>
<li>같은 $x$ 에 $y$ 가 둘 대응되면 함수가 아니에요. 하지만 서로 다른 $x$ 가 같은 $y$ 로 가는 것은 괜찮습니다.</li>
<li>치역을 구할 때 이차함수의 꼭짓점이 구간 밖에 있는데도 꼭짓점 값을 최솟값으로 쓰는 것.</li>
<li>$a\lt0$ 일 때 $f(p)$ 를 최솟값으로 놓는 것. 감소함수는 왼쪽 끝이 최댓값입니다.</li>
<li>집합으로 치역을 쓸 때 같은 값을 여러 번 적는 것.</li>
</ul>
</div>`,
        tip: r`
<p><strong>그래프로 한 번에 판별하기</strong></p>
<ul>
<li>$y$ 축과 평행한 직선(수직선)을 그어 <strong>두 점 이상</strong>에서 만나는 곳이 있으면 함수가 아닙니다.</li>
<li>$x$ 축과 평행한 직선(수평선)을 그어 <strong>두 점 이상</strong>에서 만나는 곳이 있으면 일대일함수가 아닙니다.</li>
<li>모든 수평선이 공역 안에서 <strong>정확히 한 점</strong>에서 만나면 일대일대응입니다.</li>
</ul>
<p><strong>일차함수 구간 치역</strong>은 식을 만지지 말고 <strong>양 끝값만 계산</strong>하세요. 이차함수는 "꼭짓점이 구간 안인가?"를 먼저 물어보고, 안이면 (꼭짓점, 두 끝값), 밖이면 (두 끝값)만 비교합니다.</p>
<p>개수 문제는 <strong>"선택지의 곱"</strong>으로 생각하면 공식을 외울 필요가 없어요. 함수 $n^m$, 일대일 $n(n-1)\cdots$, 일대일대응 $n!$</p>`
      },

      /* ───────── 1. 합성함수와 역함수 ───────── */
      {
        title: '합성함수와 역함수',
        body: r`
<p class="lead-line">합성함수는 "함수 두 개를 이어 붙인 기계"이고, 역함수는 "그 기계를 거꾸로 돌리는 기계"예요.</p>

<div class="def"><strong class="label">개념 — 합성함수</strong>
<p>두 함수 $f:X\to Y,\ g:Y\to Z$ 에 대하여 $x$ 에 $g(f(x))$ 를 대응시키는 함수를 $f$ 와 $g$ 의 <strong>합성함수</strong>라 하고 $g\circ f$ 로 씁니다.</p>
<div class="formula">$$(g\circ f)(x)=g\big(f(x)\big)$$</div>
<p><strong>안쪽(오른쪽에 쓴) $f$ 를 먼저</strong> 계산하고, 그 결과를 $g$ 에 넣어요. 읽는 순서와 계산 순서가 반대라는 점이 중요합니다.</p>
</div>

<div class="formula">
$$f\circ g\ne g\circ f\ \ (\text{교환법칙 성립 안 함})$$
$$(h\circ g)\circ f=h\circ(g\circ f)\ \ (\text{결합법칙 성립})$$
$$f\circ I=I\circ f=f\ \ (I\text{는 항등함수})$$
</div>
<ul>
<li>순서를 바꾸면 결과가 달라지는 것이 보통이에요. (예시 1에서 확인)</li>
<li>세 개 이상을 합성할 때는 괄호를 어디에 묶어도 같아서 $h\circ g\circ f$ 로 씁니다.</li>
</ul>

<div class="def"><strong class="label">개념 — 역함수</strong>
<p>함수 $f:X\to Y$ 가 <strong>일대일대응</strong>이면 $Y$ 의 각 원소 $y$ 에 대해 $f(x)=y$ 인 $x$ 가 딱 하나 있어요. 이 $x$ 를 $y$ 에 대응시킨 함수를 $f$ 의 <strong>역함수</strong>라 하고 $f^{-1}:Y\to X$ 로 씁니다. (일대일대응이 아니면 역함수는 없어요.)</p>
</div>
<div class="formula">
$$f(a)=b\iff f^{-1}(b)=a$$
$$(f^{-1}\circ f)(x)=x,\qquad (f\circ f^{-1})(y)=y$$
$$(f^{-1})^{-1}=f,\qquad (g\circ f)^{-1}=f^{-1}\circ g^{-1}$$
</div>
<ul>
<li>$f^{-1}$ 의 정의역은 $f$ 의 치역(=공역), 치역은 $f$ 의 정의역이에요.</li>
<li>$y=f(x)$ 와 $y=f^{-1}(x)$ 의 그래프는 직선 $y=x$ 에 대하여 <strong>대칭</strong>입니다. 점 $(a,b)$ 가 $f$ 위에 있으면 $(b,a)$ 가 $f^{-1}$ 위에 있기 때문이에요.</li>
<li>$f^{-1}(x)$ 의 "$-1$" 은 지수가 아니라 기호입니다. $\dfrac{1}{f(x)}$ 가 아니에요.</li>
</ul>

<div class="why"><strong class="label">왜 $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$ 일까?</strong>
<p>양말을 신고 신발을 신었다면(합성) 되돌릴 때는 신발을 먼저 벗고 양말을 벗어야 하죠. 식으로는 $g(f(x))=y$ 일 때, 먼저 $g$ 를 풀어 $f(x)=g^{-1}(y)$ 를 얻고, 다시 $f$ 를 풀어 $x=f^{-1}\big(g^{-1}(y)\big)$ 가 됩니다. 순서가 뒤집혀요.</p>
</div>

<div class="ex"><strong class="label">예시 1 — 합성 순서에 따라 값이 다르다</strong>
<p class="exq">$f(x)=x+2,\ g(x)=3x$ 일 때 $(g\circ f)(1)$ 과 $(f\circ g)(1)$ 을 구하시오.</p>
<div class="exa">
<p>$(g\circ f)(1)=g(f(1))=g(3)=9$</p>
<p>$(f\circ g)(1)=f(g(1))=f(3)=5$</p>
<p><strong>답: 9, 5</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 합성함수의 식 구하기</strong>
<p class="exq">$f(x)=2x+1,\ g(x)=x^2-2x+3$ 일 때 $(g\circ f)(x)$ 와 $(f\circ g)(x)$ 를 구하시오.</p>
<div class="exa">
<p>$(g\circ f)(x)=g(2x+1)$ : $g$ 의 $x$ 자리마다 $2x+1$ 을 괄호로 묶어 넣어요.</p>
<p>$=(2x+1)^2-2(2x+1)+3=4x^2+4x+1-4x-2+3=4x^2+2$</p>
<p>$(f\circ g)(x)=f(x^2-2x+3)=2(x^2-2x+3)+1=2x^2-4x+7$</p>
<p><strong>답: $4x^2+2$, $\ 2x^2-4x+7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 역함수의 식과 값</strong>
<p class="exq">$f(x)=-2x+6$ 의 역함수 $f^{-1}(x)$ 를 구하고, $f(x)=3x-5$ 일 때 $f^{-1}(7)$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) $y=-2x+6$ 에서 $x$ 를 $y$ 로 풀면 $x=\dfrac{6-y}{2}=-\dfrac{y}{2}+3$</p>
<p>$x$ 와 $y$ 를 서로 바꾸면 $f^{-1}(x)=-\dfrac{x}{2}+3$</p>
<p>(2) 역함수를 구하지 않고 $f(x)=7$ 을 풉니다. $3x-5=7$, $x=4$ → $f^{-1}(7)=4$</p>
<p><strong>답: $f^{-1}(x)=-\dfrac x2+3$, $\ f^{-1}(7)=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — $(g\circ f)^{-1}$ 의 함숫값</strong>
<p class="exq">$f(x)=2x+1,\ g(x)=3x-4$ 일 때 $(g\circ f)^{-1}(11)$ 의 값을 구하시오.</p>
<div class="exa">
<p>방법 1 : $(g\circ f)(x)=3(2x+1)-4=6x-1$ 이고 $(g\circ f)^{-1}(11)=k$ 이면 $6k-1=11$, $k=2$</p>
<p>방법 2 : $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$ 이므로 $g^{-1}(11)$ 은 $3x-4=11$ 에서 5, 다음 $f^{-1}(5)$ 는 $2x+1=5$ 에서 2</p>
<p>두 방법의 결과가 같아요.</p>
<p><strong>답: 2</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — $f\circ f$ 로 계수 구하기</strong>
<p class="exq">함수 $f(x)=ax+b$ ($a\gt0$) 에 대하여 $(f\circ f)(x)=4x+9$ 일 때 $a+b$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(f\circ f)(x)=a(ax+b)+b=a^2x+ab+b$</p>
<p>계수를 비교하면 $a^2=4$ 이고 $a\gt0$ 이므로 $a=2$</p>
<p>$ab+b=9$ 에서 $2b+b=9$, $b=3$ (검산: $f(f(x))=2(2x+3)+3=4x+9$)</p>
<p><strong>답: 5</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 — 정의역을 제한해서 역함수 만들기</strong>
<p class="exq">$f(x)=x^2$ 은 실수 전체에서 역함수가 있을까? 정의역을 $\{x\mid x\ge0\}$ 로 제한하면 어떨까?</p>
<div class="exa">
<p>$f(-2)=f(2)=4$ 처럼 서로 다른 $x$ 가 같은 값을 가지므로 일대일대응이 아니고 역함수가 없어요.</p>
<p>정의역을 $x\ge0$, 공역을 $y\ge0$ 로 제한하면 일대일대응이 되고, $y=x^2$ 에서 $x=\sqrt y$ 이므로 $f^{-1}(x)=\sqrt x$ 입니다.</p>
<p><strong>답: 제한 전에는 없고, 제한하면 $f^{-1}(x)=\sqrt x$ ($x\ge0$)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(g\circ f)(x)$ 를 $f(g(x))$ 로 계산하는 것. 오른쪽 함수부터 적용합니다.</li>
<li>$f^{-1}(x)$ 를 $\dfrac{1}{f(x)}$ 로 착각하는 것.</li>
<li>역함수를 구하고 정의역·치역을 쓰지 않는 것. 특히 이차·무리·유리함수는 정의역 조건이 답의 일부입니다.</li>
<li>$(g\circ f)^{-1}=g^{-1}\circ f^{-1}$ 로 순서를 안 바꾸는 것.</li>
<li>일대일대응이 아닌 함수의 역함수를 구하려는 것.</li>
</ul>
</div>`,
        tip: r`
<p><strong>역함수 구하는 3단계</strong></p>
<ol>
<li>$y=f(x)$ 에서 $x$ 를 $y$ 로 풀어 $x=\ldots$ 꼴로 만들기</li>
<li>$x$ 와 $y$ 를 서로 바꿔 쓰기</li>
<li>$f$ 의 치역을 $f^{-1}$ 의 정의역으로 확인하기</li>
</ol>
<p><strong>$f^{-1}(b)$ 의 값</strong>은 역함수를 구하지 말고 <strong>$f(x)=b$ 를 풀어서</strong> 나온 $x$ 가 답입니다. 훨씬 빠릅니다.</p>
<p><strong>$(g\circ f)^{-1}(k)$ 의 값</strong>은 합성함수를 먼저 구한 뒤 $(g\circ f)(x)=k$ 를 풀거나, 안쪽부터 $g^{-1}(k)$, 그다음 $f^{-1}(\ )$ 로 차례차례 풀면 됩니다.</p>
<p><strong>$f$ 와 $f^{-1}$ 이 만나는 점</strong>은 증가함수라면 직선 $y=x$ 위에 있어요. 그래서 $f(x)=x$ 를 풀면 됩니다.</p>
<p>일차함수 $f(x)=ax+b$ 가 $f=f^{-1}$ 이 되려면 $a=-1$ ($b$ 는 아무 값) 또는 $f(x)=x$ 입니다. 예: $f(x)=-x+3$ 은 $f^{-1}(x)=-x+3$.</p>`
      },

      /* ───────── 2. 유리함수 ───────── */
      {
        title: '유리함수',
        body: r`
<p class="lead-line">유리함수 $y=\dfrac{k}{x-p}+q$ 는 반비례 그래프 $y=\dfrac kx$ 를 옆으로 $p$, 위로 $q$ 만큼 옮긴 것이고, 점근선 $x=p,\ y=q$ 두 줄이 모든 것을 알려 줘요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>유리식</strong>은 다항식 $A$ 와 $0$ 이 아닌 다항식 $B$ 로 $\dfrac AB$ 꼴로 쓴 식이에요. $y=f(x)$ 에서 $f(x)$ 가 유리식이면 <strong>유리함수</strong>라 합니다. 그중 분모가 $x$ 에 대한 일차식인 다음 꼴을 이 단원에서 다뤄요.</p>
<ul>
<li>$y=\dfrac{k}{x}$ ($k\ne0$) : 정의역 $\{x\mid x\ne0\}$, 치역 $\{y\mid y\ne0\}$</li>
<li><strong>점근선</strong> : 그래프가 한없이 가까워지지만 만나지는 않는 직선. $y=\dfrac kx$ 의 점근선은 $x$ 축($y=0$), $y$ 축($x=0$)</li>
</ul>
</div>

<div class="formula">
$$y=\frac{k}{x-p}+q\ \ (k\ne0)$$
$$\text{점근선: } x=p,\ \ y=q$$
$$\text{정의역 }\{x\mid x\ne p\},\quad \text{치역 }\{y\mid y\ne q\}$$
</div>
<ul>
<li>$k\gt0$ : 점근선으로 나뉜 4개 구역 중 <strong>오른쪽 위, 왼쪽 아래</strong>에 그래프가 있어요. ($y=\dfrac kx$ 의 1, 3사분면에 해당)</li>
<li>$k\lt0$ : <strong>왼쪽 위, 오른쪽 아래</strong> ($y=\dfrac kx$ 의 2, 4사분면에 해당)</li>
<li>$|k|$ 가 클수록 그래프가 원점(중심)에서 멀어져요. (바깥으로 퍼진다)</li>
<li>대칭 : 두 점근선의 교점 $(p,q)$ 에 대하여 <strong>점대칭</strong>이고, $(p,q)$ 를 지나는 직선 $y=(x-p)+q$ 와 $y=-(x-p)+q$ 에 대하여 <strong>선대칭</strong>입니다.</li>
</ul>

<div class="def"><strong class="label">일차분수함수 $y=\dfrac{ax+b}{cx+d}$ ($c\ne0,\ ad-bc\ne0$)</strong>
<p>분자를 분모로 나눠서 표준형 $y=\dfrac{k}{x-p}+q$ 로 바꾸면 그래프를 알 수 있어요. 간단한 확인법은 다음과 같아요.</p>
<div class="formula">$$\text{점근선: } x=-\frac dc,\quad y=\frac ac$$</div>
<p>($ad-bc=0$ 이면 분자·분모가 약분되어 상수함수가 되어버리므로 제외합니다.)</p>
</div>

<div class="why"><strong class="label">왜 점근선이 $x=p,\ y=q$ 일까?</strong>
<p>$x$ 가 $p$ 에 가까워지면 분모 $x-p$ 가 0에 가까워져 $\dfrac{k}{x-p}$ 의 절댓값이 한없이 커지므로 그래프가 직선 $x=p$ 에 붙어요. 그러나 $x=p$ 일 때는 식이 정의되지 않아 만나지 않습니다.</p>
<p>또 $|x|$ 가 아주 커지면 $\dfrac{k}{x-p}$ 는 0에 한없이 가까워지므로 $y$ 는 $q$ 에 가까워지지만, 분수가 0이 되는 일은 없으므로 $y=q$ 가 될 수는 없어요. 그래서 치역에서 $q$ 가 빠집니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 — 표준형이 이미 주어진 경우</strong>
<p class="exq">$y=\dfrac{3}{x-2}+1$ 의 점근선과 정의역, 치역을 구하시오.</p>
<div class="exa">
<p>$k=3,\ p=2,\ q=1$ 입니다.</p>
<p>점근선은 $x=2,\ y=1$, 정의역은 $x\ne2$ 인 실수, 치역은 $y\ne1$ 인 실수예요.</p>
<p>$k=3\gt0$ 이므로 그래프는 점 $(2,1)$ 의 오른쪽 위와 왼쪽 아래에 있습니다.</p>
<p><strong>답: 점근선 $x=2,\ y=1$ / 정의역 $\{x\mid x\ne2\}$ / 치역 $\{y\mid y\ne1\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 분자가 일차식일 때 (나눗셈으로 표준형 만들기)</strong>
<p class="exq">$y=\dfrac{2x+1}{x-1}$ 의 점근선의 방정식을 구하시오.</p>
<div class="exa">
<p>분자를 분모 $(x-1)$ 의 꼴로 만듭니다. $2x+1=2(x-1)+3$</p>
<p>$y=\dfrac{2(x-1)+3}{x-1}=2+\dfrac{3}{x-1}$</p>
<p>검산: 공식으로 $x=-\dfrac dc=1,\ y=\dfrac ac=2$ 로 같아요.</p>
<p><strong>답: $x=1,\ y=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 분자가 음수가 되는 경우</strong>
<p class="exq">$y=\dfrac{3x-2}{x+1}$ 의 점근선과 치역을 구하시오.</p>
<div class="exa">
<p>$3x-2=3(x+1)-5$ 이므로 $y=3-\dfrac{5}{x+1}=\dfrac{-5}{x+1}+3$</p>
<p>$k=-5,\ p=-1,\ q=3$ 입니다. 점근선은 $x=-1,\ y=3$ 이고, 치역은 $y\ne3$ 입니다.</p>
<p>$k\lt0$ 이므로 그래프는 점 $(-1,3)$ 의 왼쪽 위와 오른쪽 아래에 있어요.</p>
<p><strong>답: 점근선 $x=-1,\ y=3$ / 치역 $\{y\mid y\ne3\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — $x$ 의 계수가 1이 아닌 분모</strong>
<p class="exq">$y=\dfrac{4x+1}{2x-6}$ 의 점근선의 방정식을 구하시오.</p>
<div class="exa">
<p>분모가 0이 되는 곳은 $2x-6=0$ 에서 $x=3$ 입니다.</p>
<p>$4x+1=2(2x-6)+13$ 이므로 $y=2+\dfrac{13}{2x-6}$ 이고, 분수 부분은 $x\to\pm\infty$ 에서 0에 가까워져 $y$ 는 2에 접근해요.</p>
<p>공식 $y=\dfrac ac=\dfrac42=2$ 와 일치합니다.</p>
<p><strong>답: $x=3,\ y=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 지나는 점으로 $k$ 구하기</strong>
<p class="exq">$y=\dfrac{k}{x-1}+2$ 의 그래프가 점 $(3,\ 5)$ 를 지날 때 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>점의 좌표를 식에 대입합니다. $5=\dfrac{k}{3-1}+2$</p>
<p>$\dfrac k2=3$ 이므로 $k=6$</p>
<p><strong>답: $k=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 — 평행이동으로 식 만들기</strong>
<p class="exq">$y=\dfrac2x$ 의 그래프를 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $-1$ 만큼 평행이동한 그래프의 식과 점근선을 구하시오.</p>
<div class="exa">
<p>평행이동은 $x$ 대신 $x-3$, $y$ 대신 $y-(-1)=y+1$ 을 넣습니다. $y+1=\dfrac{2}{x-3}$</p>
<p>즉 $y=\dfrac{2}{x-3}-1$ 이고 점근선은 $x=3,\ y=-1$ 입니다.</p>
<p><strong>답: $y=\dfrac{2}{x-3}-1$, 점근선 $x=3,\ y=-1$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y=\dfrac{k}{x+3}+q$ 의 점근선을 $x=3$ 으로 쓰는 것. $x-p$ 꼴로 보면 $p=-3$, 즉 $x=-3$ 입니다.</li>
<li>분자를 나눌 때 부호 실수. $3x-2=3(x+1)-5$ 처럼 괄호를 풀어 꼭 검산하세요.</li>
<li>$y=\dfrac{k}{2x-6}+q$ 에서 분모의 2를 묶지 않고 $k$ 를 그대로 쓰는 것. 표준형은 $\dfrac{k/2}{x-3}$ 입니다. (점근선을 구하는 데는 영향이 없지만 $k$ 를 읽을 때 중요해요.)</li>
<li>치역에서 $q$ 를 빼먹는 것. 유리함수는 정의역도, 치역도 한 값씩 빠집니다.</li>
</ul>
</div>`,
        tip: r`
<p>$y=\dfrac{ax+b}{cx+d}$ 는 <strong>분자를 분모로 나눠서</strong> 표준형으로 바꾸세요.</p>
<p>$\dfrac{2x+1}{x-1}=\dfrac{2(x-1)+3}{x-1}=2+\dfrac{3}{x-1}$ → 점근선 $x=1,\ y=2$</p>
<p>점근선만 구하면 되는 문제는 나눗셈 없이 <strong>$x=-\dfrac dc,\ y=\dfrac ac$</strong> 로 바로 쓰면 됩니다. (분모 = 0 인 곳, 계수의 비)</p>
<p>점근선의 교점 $(p,q)$ 가 그래프의 <strong>대칭 중심</strong>이에요. 그래프를 그릴 때는 점근선 두 줄을 먼저 긋고, $k$ 의 부호로 구역을 정한 뒤 한두 점만 찍으면 됩니다.</p>
<p>$y=\dfrac{k}{x-p}+q$ 는 곱의 꼴 $(x-p)(y-q)=k$ 로도 볼 수 있어요. 점을 대입하면 $k$ 가 곧바로 나옵니다.</p>`
      },

      /* ───────── 3. 무리함수 ───────── */
      {
        title: '무리함수',
        body: r`
<p class="lead-line">무리함수 $y=\sqrt{a(x-p)}+q$ 는 "포물선을 옆으로 눕힌 것의 절반"으로, 시작점 $(p,q)$ 와 뻗는 방향만 알면 그릴 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>무리식</strong>은 근호 안에 문자가 들어 있는 식이에요. $y=f(x)$ 에서 $f(x)$ 가 무리식이면 <strong>무리함수</strong>입니다. 근호 안은 0 이상이어야 하므로 정의역이 제한돼요.</p>
<ul>
<li>$y=\sqrt{ax}$ ($a\ne0$) : 정의역은 $ax\ge0$ 인 $x$ 전체, 치역은 $y\ge0$</li>
<li>$a\gt0$ 이면 오른쪽 위로, $a\lt0$ 이면 왼쪽 위로 뻗는 곡선이에요.</li>
</ul>
</div>

<div class="formula">
$$y=\sqrt{a(x-p)}+q\ \ (a\ne0)$$
$$\text{시작점 }(p,q)$$
$$a\gt0:\ \ x\ge p,\ \ y\ge q \qquad a\lt0:\ \ x\le p,\ \ y\ge q$$
</div>
<ul>
<li>시작점(꼭짓점) $(p,q)$ 에서 그래프가 시작돼요. 이때 근호 안이 0이고 $y=q$ 입니다.</li>
<li>치역은 항상 $y\ge q$ 입니다. (근호 앞에 $-$ 가 붙은 $y=-\sqrt{\cdots}+q$ 는 $y\le q$)</li>
<li>$y=\sqrt{ax+b}$ 는 $\sqrt{a\left(x+\frac ba\right)}$ 로 정리하면 시작점 $\left(-\dfrac ba,\ 0\right)$ 을 알 수 있어요.</li>
</ul>

<div class="why"><strong class="label">왜 포물선의 절반일까?</strong>
<p>$y=\sqrt x$ 의 양변을 제곱하면 $x=y^2$ ($y\ge0$) 이에요. 이것은 $y=x^2$ 의 $x,\ y$ 를 바꾼 것이므로 포물선 $x=y^2$ 의 위쪽 절반입니다. 그래서 $y=\sqrt x$ 와 $y=x^2$ ($x\ge0$) 은 서로 <strong>역함수</strong> 관계예요.</p>
</div>

<div class="def"><strong class="label">무리함수의 역함수</strong>
<p>$f(x)=\sqrt{a(x-p)}+q$ 는 $a\gt0$ 일 때 정의역 $x\ge p$, 치역 $y\ge q$ 인 일대일대응이에요. $y-q=\sqrt{a(x-p)}$ 의 양변을 제곱하면 $x=\dfrac{(y-q)^2}{a}+p$ 이므로 역함수는 다음과 같습니다.</p>
<div class="formula">$$f^{-1}(x)=\frac{(x-q)^2}{a}+p\qquad (x\ge q)$$</div>
<p><strong>정의역 $x\ge q$ 를 꼭 붙여야 해요.</strong> ($f$ 의 치역이 $f^{-1}$ 의 정의역)</p>
</div>

<div class="ex"><strong class="label">예시 1 — 시작점, 정의역, 치역</strong>
<p class="exq">$y=\sqrt{x-2}+1$ 의 시작점, 정의역, 치역을 구하시오.</p>
<div class="exa">
<p>$\sqrt{x-2}$ 가 정의되려면 $x-2\ge0$, 즉 $x\ge2$ 입니다.</p>
<p>$\sqrt{x-2}\ge0$ 이므로 $y\ge1$, 시작점은 근호 안이 0일 때의 점 $(2,\ 1)$ 입니다.</p>
<p><strong>답: 시작점 $(2,1)$, 정의역 $\{x\mid x\ge2\}$, 치역 $\{y\mid y\ge1\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 왼쪽으로 뻗는 경우</strong>
<p class="exq">$y=\sqrt{-x+3}-2$ 의 정의역과 치역을 구하시오.</p>
<div class="exa">
<p>$-x+3\ge0$ 에서 $x\le3$ 입니다. (부등식의 양변에 $-1$ 을 곱하면 부등호가 바뀌어요.)</p>
<p>$y\ge-2$ 이고 시작점은 $(3,-2)$, 근호 안이 $-(x-3)$ 이므로 왼쪽으로 뻗어요.</p>
<p><strong>답: 정의역 $\{x\mid x\le3\}$, 치역 $\{y\mid y\ge-2\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 근호 안이 일차식일 때의 정의역</strong>
<p class="exq">$y=\sqrt{2x+4}$ 의 정의역을 구하고 시작점을 구하시오.</p>
<div class="exa">
<p>$2x+4\ge0$ 이므로 $x\ge-2$</p>
<p>$y=\sqrt{2(x+2)}$ 로 묶으면 시작점이 $(-2,0)$ 임을 바로 알 수 있어요.</p>
<p><strong>답: 정의역 $\{x\mid x\ge-2\}$, 시작점 $(-2,0)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 지나는 점으로 상수 구하기</strong>
<p class="exq">$y=\sqrt{x+a}-1$ 의 그래프가 점 $(7,\ 2)$ 를 지날 때 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$2=\sqrt{7+a}-1$ 에서 $\sqrt{7+a}=3$</p>
<p>양변을 제곱하면 $7+a=9$, $a=2$ (검산: $\sqrt9-1=2$)</p>
<p><strong>답: $a=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 무리방정식 (검산이 꼭 필요!)</strong>
<p class="exq">방정식 $\sqrt{x+3}=x-3$ 을 푸시오.</p>
<div class="exa">
<p>양변을 제곱합니다. $x+3=(x-3)^2=x^2-6x+9$</p>
<p>정리하면 $x^2-7x+6=0$, $(x-1)(x-6)=0$, $x=1$ 또는 $x=6$</p>
<p>제곱하면 가짜 해가 생기므로 원래 식에 넣어 확인합니다.</p>
<p>$x=1$ : $\sqrt4=2$ 이고 오른쪽은 $1-3=-2$ → 다름 (✗)</p>
<p>$x=6$ : $\sqrt9=3$ 이고 오른쪽은 $6-3=3$ → 같음 (✓)</p>
<p><strong>답: $x=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 — 무리함수의 역함수</strong>
<p class="exq">$f(x)=\sqrt{x-1}+2$ 의 역함수와 그 정의역을 구하시오.</p>
<div class="exa">
<p>$y=\sqrt{x-1}+2$ 에서 $y-2=\sqrt{x-1}$, 양변을 제곱하면 $(y-2)^2=x-1$, $x=(y-2)^2+1$</p>
<p>$x,\ y$ 를 바꾸면 $f^{-1}(x)=(x-2)^2+1$</p>
<p>$f$ 의 치역이 $y\ge2$ 이므로 $f^{-1}$ 의 정의역은 $x\ge2$ 입니다.</p>
<p><strong>답: $f^{-1}(x)=(x-2)^2+1$ ($x\ge2$)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 — 함수와 역함수 그래프의 교점</strong>
<p class="exq">$f(x)=\sqrt{x+6}$ 의 그래프와 역함수 $y=f^{-1}(x)$ 의 그래프가 만나는 점의 $x$ 좌표를 구하시오.</p>
<div class="exa">
<p>$f$ 는 증가함수이므로 $f$ 와 $f^{-1}$ 의 교점은 직선 $y=x$ 위에 있어요. 그래서 $f(x)=x$ 를 풉니다.</p>
<p>$\sqrt{x+6}=x$ ($x\ge0$ 이어야 함). 제곱하면 $x+6=x^2$, $x^2-x-6=0$, $(x-3)(x+2)=0$</p>
<p>$x=-2$ 는 $x\ge0$ 을 만족하지 않으므로 버립니다. ($\sqrt4=2\ne-2$)</p>
<p>(참고: $f^{-1}(x)=x^2-6$ ($x\ge0$) 이고 $f(3)=3,\ f^{-1}(3)=3$ 이 되어 점 $(3,3)$ 에서 만나요.)</p>
<p><strong>답: $x=3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>제곱해서 구한 해를 검산 없이 모두 답으로 쓰는 것. 특히 오른쪽 식이 음수가 되면 가짜 해입니다.</li>
<li>$y=\sqrt{2x+4}$ 의 시작점을 $(-4,0)$ 이나 $(4,0)$ 으로 읽는 것. $x$ 의 계수로 묶어서 $\sqrt{2(x+2)}$, 즉 $(-2,0)$ 입니다.</li>
<li>$a\lt0$ 일 때 정의역을 $x\ge p$ 로 쓰는 것. 왼쪽으로 뻗으므로 $x\le p$ 입니다.</li>
<li>역함수에서 정의역 조건 $x\ge q$ 를 빼먹는 것.</li>
<li>$\sqrt{x^2}=x$ 라고 쓰는 것. $\sqrt{x^2}=|x|$ 입니다.</li>
</ul>
</div>`,
        tip: r`
<p>무리함수는 <strong>"시작점 → 방향 → 한 점"</strong> 3가지만 잡으면 그래프가 그려집니다.</p>
<ol>
<li>근호 안이 0이 되는 $x$ 로 시작점의 $x$ 좌표를 구한다.</li>
<li>근호 안 $x$ 의 부호(계수의 부호)로 오른쪽/왼쪽을 정한다.</li>
<li>근호 안이 완전제곱수가 되는 $x$ 를 하나 골라 점을 찍는다.</li>
</ol>
<p>방정식 $\sqrt{x+2}=x$ 처럼 <strong>양변을 제곱해서 푼 뒤에는 반드시 검산</strong>해야 합니다. 제곱하는 순간 가짜 해가 생길 수 있어요. (조건: 우변 $\ge0$)</p>
<p><strong>$f$ 와 $f^{-1}$ 의 교점</strong>: 증가함수이면 $f(x)=x$ 만 풀면 되고, 얻은 $x$ 는 반드시 정의역 조건을 확인합니다.</p>
<p>무리함수와 직선의 교점 개수는 직선을 움직이며 <strong>시작점을 지날 때</strong>와 <strong>접할 때</strong>를 기준으로 나누세요. (마지막 섹션의 예시 참고)</p>`
      },

      /* ───────── 4. 일대일대응·항등함수·상수함수 (추가) ───────── */
      {
        title: '일대일대응, 항등함수, 상수함수',
        body: r`
<p class="lead-line">함수를 "대응의 모양"으로 나누면 일대일함수, 일대일대응, 항등함수, 상수함수 네 종류를 구별할 수 있어요.</p>

<div class="def"><strong class="label">개념 한눈에 보기</strong>
<ul>
<li><strong>일대일함수</strong> : 서로 다른 $x$ 는 서로 다른 $y$ → 화살표가 한 점에서 겹치지 않는다.</li>
<li><strong>일대일대응</strong> : 일대일함수 + 공역에 남는 원소가 없다 (치역 = 공역) → 양쪽이 딱 맞게 짝지어짐.</li>
<li><strong>항등함수</strong> : $f(x)=x$ → 자기 자신으로 대응.</li>
<li><strong>상수함수</strong> : $f(x)=c$ → 모든 $x$ 가 한 값으로.</li>
</ul>
<p>포함 관계: 항등함수 $\subset$ 일대일대응 $\subset$ 일대일함수 $\subset$ 함수. (원소가 2개 이상이면 상수함수는 일대일함수가 아니에요.)</p>
</div>

<div class="formula">
$$f \text{ 가 일대일 } \iff f(x_1)=f(x_2)\Rightarrow x_1=x_2$$
$$\text{유한집합 } X\to X \text{ 일 때: 일대일함수} \iff \text{일대일대응}$$
</div>
<ul>
<li>첫째 식은 "함숫값이 같으면 $x$ 도 같다"로 확인하는 방법이에요.</li>
<li>같은 원소 개수의 집합 사이에서는 일대일이면 자동으로 남는 값이 없어서 일대일대응이 됩니다.</li>
</ul>

<div class="ex"><strong class="label">예시 1 — 대응 그림으로 구별하기</strong>
<p class="exq">$X=\{1,2,3\},\ Y=\{a,b,c,d\}$ 이고 $f(1)=a,\ f(2)=b,\ f(3)=d$ 이다. 이 함수는 일대일함수인가? 일대일대응인가?</p>
<div class="exa">
<p>서로 다른 $x$ 가 모두 다른 값($a,b,d$)으로 가므로 일대일함수예요.</p>
<p>그러나 공역의 원소 $c$ 가 남으므로 치역 $\{a,b,d\}\ne$ 공역 → 일대일대응은 아닙니다.</p>
<p><strong>답: 일대일함수이다 / 일대일대응은 아니다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 일대일대응에서 빈칸 채우기</strong>
<p class="exq">$X=\{1,2,3\}$ 에서 $X$ 로의 일대일대응 $f$ 가 $f(1)=2,\ f(2)=3$ 일 때 $f(3)$ 을 구하시오.</p>
<div class="exa">
<p>일대일대응이므로 값이 겹치면 안 되고 $\{1,2,3\}$ 이 모두 한 번씩 쓰여야 합니다.</p>
<p>이미 2, 3을 썼으니 남은 값은 1 → $f(3)=1$</p>
<p><strong>답: 1</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 정의역을 제한해 일대일대응 만들기</strong>
<p class="exq">$f(x)=x^2-4x+3$ 이 정의역 $\{x\mid x\ge a\}$ 에서 공역 $\{y\mid y\ge-1\}$ 로의 일대일대응이 되도록 하는 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$f(x)=(x-2)^2-1$ 이고 꼭짓점은 $(2,-1)$ 입니다. 최솟값은 $-1$ 이에요.</p>
<p>치역이 $\{y\mid y\ge-1\}$ 이 되려면 꼭짓점 $x=2$ 가 정의역에 포함되어야 하고, 일대일이려면 꼭짓점 왼쪽 부분이 있으면 안 돼요.</p>
<p>즉 정의역의 시작이 꼭짓점이어야 하므로 $a=2$ (이때 $x\ge2$ 에서 $f$ 는 증가하고 치역은 $y\ge-1$)</p>
<p><strong>답: $a=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 상수함수와 항등함수 조건</strong>
<p class="exq">$f(x)=(a-2)x+(b+1)$ 이 상수함수이고 $f(5)=4$ 일 때 $a,\ b$ 를 구하시오. 또 $g(x)=(a-2)x+(b+1)$ 이 항등함수일 때 $a,\ b$ 를 구하시오.</p>
<div class="exa">
<p>(1) 상수함수이면 $x$ 의 계수가 0 → $a-2=0$, $a=2$. $f(x)=b+1$ 이고 $f(5)=4$ 이므로 $b=3$</p>
<p>(2) 항등함수이면 $g(x)=x$ → $x$ 의 계수 $a-2=1$, 상수항 $b+1=0$ → $a=3,\ b=-1$</p>
<p><strong>답: (1) $a=2,\ b=3$ (2) $a=3,\ b=-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 개수 세기 (상수함수 포함)</strong>
<p class="exq">$X=\{1,2,3\},\ Y=\{a,b\}$ 일 때 $X$ 에서 $Y$ 로의 상수함수의 개수와 일대일함수의 개수를 구하시오.</p>
<div class="exa">
<p>상수함수는 $Y$ 의 원소마다 하나씩 → $f\equiv a,\ f\equiv b$ 이므로 2개</p>
<p>일대일함수는 $n(X)=3\gt n(Y)=2$ 이므로 값이 반드시 겹쳐서 0개</p>
<p><strong>답: 상수함수 2개, 일대일함수 0개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>일대일함수와 일대일대응을 같은 말로 쓰는 것. 공역이 더 클 때는 일대일함수여도 일대일대응이 아니에요.</li>
<li>$f(x)=x^2$ 을 실수 전체에서 일대일함수라고 생각하는 것. $f(-1)=f(1)$ 입니다.</li>
<li>항등함수를 "$f(x)=1$" 로 착각하는 것. 항등함수는 $f(x)=x$, 상수함수가 $f(x)=c$ 입니다.</li>
</ul>
</div>`,
        tip: r`
<p><strong>한 줄 판별</strong> : 화살표 그림이면 "받는 쪽에 화살이 2개 이상 들어오는 원소가 있나?"(있으면 일대일 아님), "하나도 안 들어오는 원소가 있나?"(있으면 일대일대응 아님)를 확인합니다.</p>
<p>이차함수가 일대일대응이 되려면 <strong>정의역이 꼭짓점의 한쪽에만</strong> 있어야 해요. 꼭짓점 $x$ 좌표가 정의역의 끝(경계)이 됩니다.</p>`
      },

      /* ───────── 5. 유리식의 계산 (추가) ───────── */
      {
        title: '유리식의 계산',
        body: r`
<p class="lead-line">유리식의 계산은 분수의 계산과 똑같아요. 분모와 분자를 인수분해해서 약분하고, 더할 때는 통분하면 됩니다.</p>

<div class="def"><strong class="label">개념</strong>
<p>유리식은 $\dfrac AB$ ($B\ne0$) 꼴의 식이에요. 분모가 0이 되는 값은 처음부터 문자에서 제외합니다.</p>
</div>
<div class="formula">
$$\frac AB=\frac{AM}{BM}=\frac{A\div N}{B\div N}\ \ (M\ne0,\ N\ne0)$$
$$\frac AC\pm\frac BC=\frac{A\pm B}{C},\qquad \frac AB\pm\frac CD=\frac{AD\pm BC}{BD}$$
$$\frac AB\times\frac CD=\frac{AC}{BD},\qquad \frac AB\div\frac CD=\frac AB\times\frac DC$$
</div>
<ul>
<li>약분 : 분모, 분자를 공통인수로 나누기 (먼저 인수분해!)</li>
<li>통분 : 분모를 같게 만들기 (최소공배수)</li>
</ul>

<div class="def"><strong class="label">부분분수 변형</strong>
<div class="formula">
$$\frac{1}{A\,B}=\frac{1}{B-A}\left(\frac1A-\frac1B\right)\ \ (A\ne B)$$
$$\frac{1}{x(x+1)}=\frac1x-\frac1{x+1}$$
</div>
<p>분수를 둘로 쪼개면 이어지는 항이 서로 지워져요. (연이어 더하는 문제에서 필수)</p>
</div>

<div class="why"><strong class="label">왜 부분분수가 성립할까?</strong>
<p>오른쪽을 통분해 보면 $\dfrac1x-\dfrac1{x+1}=\dfrac{(x+1)-x}{x(x+1)}=\dfrac{1}{x(x+1)}$ 이에요. 분자의 차가 1이기 때문에 간단하게 나옵니다. 두 분모의 차가 $d$ 일 때는 분자가 $d$ 가 되므로 $\dfrac1d$ 를 곱해줘야 해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 — 약분</strong>
<p class="exq">$\dfrac{x^2-1}{x^2+2x+1}$ 을 간단히 하시오.</p>
<div class="exa">
<p>분자 $x^2-1=(x-1)(x+1)$, 분모 $x^2+2x+1=(x+1)^2$ 으로 인수분해합니다.</p>
<p>$\dfrac{(x-1)(x+1)}{(x+1)^2}$ 에서 $(x+1)$ 을 약분합니다.</p>
<p><strong>답: $\dfrac{x-1}{x+1}$ ($x\ne-1$)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 통분하여 더하기</strong>
<p class="exq">$\dfrac{1}{x-1}+\dfrac{1}{x+1}$ 을 계산하시오.</p>
<div class="exa">
<p>분모의 최소공배수 $(x-1)(x+1)$ 로 통분합니다.</p>
<p>$\dfrac{(x+1)+(x-1)}{(x-1)(x+1)}=\dfrac{2x}{x^2-1}$</p>
<p><strong>답: $\dfrac{2x}{x^2-1}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 부분분수로 이어 더하기</strong>
<p class="exq">$\dfrac{1}{x(x+1)}+\dfrac{1}{(x+1)(x+2)}$ 을 간단히 하시오.</p>
<div class="exa">
<p>각각 쪼갭니다. $\dfrac1x-\dfrac1{x+1}$ 과 $\dfrac1{x+1}-\dfrac1{x+2}$</p>
<p>더하면 가운데 $\dfrac1{x+1}$ 이 지워져 $\dfrac1x-\dfrac1{x+2}=\dfrac{(x+2)-x}{x(x+2)}$</p>
<p><strong>답: $\dfrac{2}{x(x+2)}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 번분수</strong>
<p class="exq">$\dfrac{1+\frac1x}{1-\frac1x}$ 을 간단히 하시오.</p>
<div class="exa">
<p>분모, 분자에 $x$ 를 곱해서 분수를 없앱니다. 분자 $x+1$, 분모 $x-1$</p>
<p><strong>답: $\dfrac{x+1}{x-1}$ ($x\ne0,\ x\ne1$)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 비가 주어질 때의 값</strong>
<p class="exq">$a:b=2:3$ 일 때 $\dfrac{a+b}{a-b}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a=2k,\ b=3k$ ($k\ne0$) 로 놓으면 $\dfrac{2k+3k}{2k-3k}=\dfrac{5k}{-k}=-5$</p>
<p><strong>답: $-5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\dfrac{x+2}{x+3}$ 에서 $x$ 를 약분하는 것. 곱으로 묶인 인수만 약분할 수 있어요.</li>
<li>통분할 때 분자에 곱하는 것을 빠뜨리는 것.</li>
<li>분수 앞에 $-$ 가 있는데 분자의 부호를 모두 바꾸지 않는 것: $-\dfrac{x-2}{x+1}=\dfrac{-x+2}{x+1}$</li>
<li>약분 후 분모가 0이 되던 값 ($x\ne-1$ 등)을 조건에서 잃어버리는 것.</li>
</ul>
</div>`,
        tip: r`
<p><strong>연속된 항</strong>은 부분분수로 쪼갠 뒤 "가운데가 지워진다"를 이용하면 첫 항과 끝 항만 남아요.</p>
<p>번분수는 <strong>분모의 분모를 없애는 수</strong>를 위아래에 곱하면 한 번에 정리됩니다.</p>
<p>비가 나오면 <strong>$k$ 를 곱한 꼴</strong>($a=2k,\ b=3k$)로 바꾸세요. 그러면 $k$ 가 약분되어 사라집니다.</p>`
      },

      /* ───────── 6. 무리식의 계산 (추가) ───────── */
      {
        title: '무리식의 계산과 분모의 유리화',
        body: r`
<p class="lead-line">무리식은 근호가 들어 있는 식이에요. 근호 안이 0 이상이라는 조건과 분모의 유리화만 기억하면 대부분 해결돼요.</p>

<div class="def"><strong class="label">개념</strong>
<p>근호 안의 식이 0 이상이어야 실수값이 있어요. 예를 들어 $\sqrt{x-2}+\sqrt{3-x}$ 가 실수가 되려면 $x-2\ge0$ 이고 $3-x\ge0$ 이어야 하므로 $2\le x\le3$ 입니다.</p>
</div>
<div class="formula">
$$\sqrt{a^2}=|a|=\begin{cases}a&(a\ge0)\\-a&(a\lt0)\end{cases}$$
$$\sqrt a\sqrt b=\sqrt{ab},\quad \frac{\sqrt a}{\sqrt b}=\sqrt{\frac ab}\ \ (a\ge0,\ b\gt0)$$
$$\frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{a-b},\qquad \frac{1}{\sqrt a-\sqrt b}=\frac{\sqrt a+\sqrt b}{a-b}\ \ (a\ne b)$$
</div>
<ul>
<li>$\sqrt{a^2}$ 는 $a$ 가 아니라 <strong>절댓값</strong> $|a|$ 예요. 문자의 범위를 보고 부호를 정합니다.</li>
<li>유리화는 분모와 분자에 <strong>켤레(부호만 반대)</strong> 를 곱하는 것이에요. $(\sqrt a+\sqrt b)(\sqrt a-\sqrt b)=a-b$ 라서 근호가 사라집니다.</li>
</ul>

<div class="why"><strong class="label">왜 켤레를 곱하면 될까?</strong>
<p>곱셈공식 $(A+B)(A-B)=A^2-B^2$ 에서 $A=\sqrt a,\ B=\sqrt b$ 이면 $A^2=a,\ B^2=b$ 가 되어 근호가 모두 없어집니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 — 기본 유리화</strong>
<p class="exq">$\dfrac{1}{\sqrt3+\sqrt2}$ 와 $\dfrac{2}{\sqrt5-1}$ 의 분모를 유리화하시오.</p>
<div class="exa">
<p>$\dfrac{1}{\sqrt3+\sqrt2}=\dfrac{\sqrt3-\sqrt2}{(\sqrt3+\sqrt2)(\sqrt3-\sqrt2)}=\dfrac{\sqrt3-\sqrt2}{3-2}=\sqrt3-\sqrt2$</p>
<p>$\dfrac{2}{\sqrt5-1}=\dfrac{2(\sqrt5+1)}{5-1}=\dfrac{\sqrt5+1}{2}$</p>
<p><strong>답: $\sqrt3-\sqrt2,\ \ \dfrac{\sqrt5+1}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 문자가 들어간 유리화</strong>
<p class="exq">$\dfrac{1}{\sqrt{x+1}-\sqrt x}$ 을 유리화하시오.</p>
<div class="exa">
<p>분모의 켤레 $\sqrt{x+1}+\sqrt x$ 를 곱합니다.</p>
<p>분모는 $(x+1)-x=1$ 이 됩니다.</p>
<p><strong>답: $\sqrt{x+1}+\sqrt x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 이어 더하면 지워지는 유리화</strong>
<p class="exq">$\dfrac{1}{1+\sqrt2}+\dfrac{1}{\sqrt2+\sqrt3}+\dfrac{1}{\sqrt3+2}$ 의 값을 구하시오.</p>
<div class="exa">
<p>각각 유리화합니다. $\sqrt2-1,\ \ \sqrt3-\sqrt2,\ \ 2-\sqrt3$ (분모가 모두 $1$)</p>
<p>더하면 $\sqrt2$ 와 $\sqrt3$ 이 지워져서 $-1+2=1$</p>
<p><strong>답: 1</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 절댓값과 근호</strong>
<p class="exq">$1\lt x\lt3$ 일 때 $\sqrt{(x-1)^2}+\sqrt{(x-3)^2}$ 을 간단히 하시오.</p>
<div class="exa">
<p>$\sqrt{(x-1)^2}=|x-1|$, $\sqrt{(x-3)^2}=|x-3|$ 입니다.</p>
<p>$x\gt1$ 이므로 $|x-1|=x-1$, $x\lt3$ 이므로 $|x-3|=-(x-3)=3-x$</p>
<p>더하면 $(x-1)+(3-x)=2$</p>
<p><strong>답: 2</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 합과 곱으로 값 구하기</strong>
<p class="exq">$x=\sqrt3+\sqrt2,\ y=\sqrt3-\sqrt2$ 일 때 $x^2+y^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x+y=2\sqrt3$, $xy=(\sqrt3)^2-(\sqrt2)^2=1$</p>
<p>$x^2+y^2=(x+y)^2-2xy=12-2=10$</p>
<p>(검산: $x^2=5+2\sqrt6,\ y^2=5-2\sqrt6$ 이므로 합은 10)</p>
<p><strong>답: 10</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{x^2}=x$ 로 쓰는 것. 항상 $|x|$ 입니다.</li>
<li>$\sqrt a+\sqrt b=\sqrt{a+b}$ 라고 쓰는 것. 성립하지 않아요.</li>
<li>유리화에서 분모에만 켤레를 곱하고 분자에 곱하지 않는 것.</li>
<li>켤레를 곱할 때 부호를 잘못 바꾸는 것. 분모가 $\sqrt a+\sqrt b$ 이면 $\sqrt a-\sqrt b$ 를 곱합니다.</li>
</ul>
</div>`,
        tip: r`
<p>분모 $\sqrt{n+1}+\sqrt n$ 처럼 <strong>근호 안의 차가 1</strong>이면 유리화 결과는 분모 없이 $\sqrt{n+1}-\sqrt n$ 이 돼요. 연속하는 합에서는 중간 항이 줄줄이 사라집니다.</p>
<p>$x=\sqrt3+1$ 같은 값이 주어지면 <strong>$x-1=\sqrt3$ 의 양변을 제곱</strong>해서 $x^2-2x-2=0$ 으로 만든 뒤 차수를 낮추세요.</p>
<p>합과 곱 $x+y,\ xy$ 가 간단하면 $x^2+y^2=(x+y)^2-2xy$ 로 처리합니다.</p>`
      },

      /* ───────── 7. 유리·무리함수 그래프 정리 (추가) ───────── */
      {
        title: '그래프의 이동·대칭과 활용',
        body: r`
<p class="lead-line">평행이동과 대칭이동, 직선과의 교점, 최대·최소를 하나씩 정리하면 유리·무리함수의 응용 문제를 풀 수 있어요.</p>

<div class="def"><strong class="label">평행이동</strong>
<p>$y=f(x)$ 를 $x$ 방향으로 $m$, $y$ 방향으로 $n$ 만큼 옮기면 $y-n=f(x-m)$ 입니다. "옮긴 만큼 반대로 빼서" 넣는 것이 포인트예요.</p>
</div>
<div class="formula">
$$y=f(x)\xrightarrow{\ (m,n)\ }y=f(x-m)+n$$
</div>

<div class="def"><strong class="label">대칭이동</strong>
<div class="formula">
$$x\text{축 대칭: } y\to-y,\qquad y\text{축 대칭: } x\to-x$$
$$\text{원점 대칭: } x\to-x,\ y\to-y,\qquad y=x\text{ 대칭: } x\leftrightarrow y$$
</div>
<ul>
<li>$y=\sqrt x$ 를 $y$ 축에 대해 대칭하면 $y=\sqrt{-x}$, $x$ 축에 대해 대칭하면 $y=-\sqrt x$</li>
<li>$y=\sqrt x$ 를 $y=x$ 에 대해 대칭하면 $x=\sqrt y$, 즉 $y=x^2$ ($x\ge0$)</li>
</ul>
</div>

<div class="def"><strong class="label">정리 표</strong>
<ul>
<li>유리함수 $y=\dfrac{k}{x-p}+q$ : 정의역 $x\ne p$, 치역 $y\ne q$, 점근선 두 개, 점 $(p,q)$ 대칭</li>
<li>무리함수 $y=\sqrt{a(x-p)}+q$ : 시작점 $(p,q)$, $a\gt0$ 이면 $x\ge p$, $a\lt0$ 이면 $x\le p$, 치역 $y\ge q$</li>
<li>구간이 주어지면 <strong>단조성</strong>(증가/감소)을 이용해 양 끝에서 최대·최소를 구합니다.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 — 유리함수의 구간에서 치역</strong>
<p class="exq">$2\le x\le3$ 에서 $y=\dfrac{2}{x-1}+3$ 의 치역을 구하시오.</p>
<div class="exa">
<p>$k=2\gt0$ 이므로 $x\gt1$ 에서 그래프는 감소합니다. (분모가 커지면 분수가 작아져요.)</p>
<p>$x=2$ 일 때 $y=2+3=5$ (최댓값), $x=3$ 일 때 $y=1+3=4$ (최솟값)</p>
<p><strong>답: $\{y\mid 4\le y\le5\}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 — 유리함수의 역함수</strong>
<p class="exq">$f(x)=\dfrac{2x+1}{x-1}$ 의 역함수를 구하고 점근선을 비교하시오.</p>
<div class="exa">
<p>$y=\dfrac{2x+1}{x-1}$ 에서 $y(x-1)=2x+1$, $yx-y=2x+1$, $x(y-2)=y+1$, $x=\dfrac{y+1}{y-2}$</p>
<p>$x,\ y$ 를 바꾸면 $f^{-1}(x)=\dfrac{x+1}{x-2}$</p>
<p>$f$ 의 점근선은 $x=1,\ y=2$, $f^{-1}$ 의 점근선은 $x=2,\ y=1$ 로 서로 $x,\ y$ 가 바뀝니다.</p>
<p><strong>답: $f^{-1}(x)=\dfrac{x+1}{x-2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 — 유리함수의 대칭축</strong>
<p class="exq">$y=\dfrac{3}{x-1}+2$ 의 그래프의 대칭의 중심과 대칭축(직선)을 구하시오.</p>
<div class="exa">
<p>점근선의 교점 $(1,2)$ 가 대칭의 중심입니다.</p>
<p>대칭축은 중심을 지나고 기울기가 $\pm1$ 인 직선이에요. $y=(x-1)+2=x+1$, $y=-(x-1)+2=-x+3$</p>
<p>(확인: $(x-1)(y-2)=3$ 에서 $x-1$ 과 $y-2$ 를 서로 바꿔도 식이 같아요.)</p>
<p><strong>답: 중심 $(1,2)$, 대칭축 $y=x+1$ 과 $y=-x+3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 — 무리함수와 직선의 교점 개수</strong>
<p class="exq">$y=\sqrt x$ 와 직선 $y=x+k$ 의 교점의 개수를 $k$ 의 값에 따라 구하시오.</p>
<div class="exa">
<p>$t=\sqrt x$ ($t\ge0$) 로 놓으면 $t=t^2+k$, 즉 $t^2-t+k=0$ 이고 $t\ge0$ 인 해의 개수를 세면 돼요.</p>
<p>판별식 $D=1-4k$ : 접할 때 $D=0$ 이므로 $k=\dfrac14$ (이때 $t=\dfrac12\ge0$ 이므로 1개)</p>
<p>$D\gt0$ 즉 $k\lt\dfrac14$ 일 때 두 근의 합이 1, 곱이 $k$ 입니다.</p>
<p>$k\ge0$ 이면 두 근이 모두 0 이상 → 교점 2개 ($k=0$ 이면 $t=0,\ 1$)</p>
<p>$k\lt0$ 이면 곱이 음수 → 한 근은 양수, 한 근은 음수 → 교점 1개</p>
<p>$k\gt\dfrac14$ 이면 실근이 없어 교점 0개</p>
<p><strong>답: $0\le k\lt\dfrac14$ 이면 2개, $k=\dfrac14$ 또는 $k\lt0$ 이면 1개, $k\gt\dfrac14$ 이면 0개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 — 무리함수의 구간에서 최대·최소</strong>
<p class="exq">$-1\le x\le8$ 에서 $y=\sqrt{x+1}-2$ 의 최댓값과 최솟값을 구하시오.</p>
<div class="exa">
<p>무리함수 $\sqrt{x+1}$ 은 증가하므로 양 끝값이 최소·최대예요.</p>
<p>$x=-1$ 일 때 $y=0-2=-2$ (최솟값), $x=8$ 일 때 $y=3-2=1$ (최댓값)</p>
<p><strong>답: 최댓값 1, 최솟값 $-2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>평행이동에서 $y=f(x-m)+n$ 의 부호를 반대로 읽는 것. $x\to x-3$ 은 오른쪽으로 3만큼 이동입니다.</li>
<li>직선과의 교점을 구하는 데 정의역 조건 $t\ge0$ 을 빼먹는 것.</li>
<li>구간이 주어졌는데 점근선 $x=p$ 가 구간 안에 있는 경우를 확인하지 않는 것 (그 경우 함수가 끊겨 있어요).</li>
</ul>
</div>`,
        tip: r`
<p><strong>이동 확인</strong>은 시작점/중심 한 점만 따라가면 돼요. 평행이동으로 $(0,0)$ 이 $(m,n)$ 으로 가므로 식의 "중심"을 읽으면 바로 알 수 있습니다.</p>
<p><strong>교점 개수 문제</strong>는 그래프를 그리고 직선을 움직이며 "시작점 통과 / 접하는 순간"을 기준으로 구간을 나누면 정확해요.</p>
<p>구간 최대·최소는 <strong>단조 함수면 양 끝값</strong>만 보면 끝입니다. 이차함수일 때만 꼭짓점을 추가로 확인하세요.</p>`
      }
    ],
    examples: [
      {
        q: r`$f(x)=2x+1,\ g(x)=x^2$ 일 때 $(g\circ f)(2)$ 와 $(f\circ g)(2)$ 를 구하시오.`,
        a: r`<p>$(g\circ f)(2)=g(f(2))=g(5)=25$</p>
<p>$(f\circ g)(2)=f(g(2))=f(4)=9$</p>
<p><strong>답: 25, 9</strong> (합성 순서에 따라 값이 다릅니다)</p>`
      },
      {
        q: r`$f(x)=3x-5$ 일 때 $f^{-1}(7)$ 의 값을 구하시오.`,
        a: r`<p>역함수를 구하지 않고 $f(x)=7$ 을 풉니다.</p>
<p>$3x-5=7\ \Rightarrow\ x=4$</p><p><strong>답: 4</strong></p>`
      },
      {
        q: r`$y=\dfrac{2x+1}{x-1}$ 의 점근선의 방정식을 구하시오.`,
        a: r`<p>$y=\dfrac{2(x-1)+3}{x-1}=\dfrac{3}{x-1}+2$</p>
<p><strong>답: $x=1,\ y=2$</strong></p>`
      },
      {
        q: r`함수 $f(x)=ax+b$ ($a\gt0$) 에 대하여 $(f\circ f)(x)=4x+9$ 일 때 $a+b$ 의 값을 구하시오.`,
        a: r`<p>$(f\circ f)(x)=a(ax+b)+b=a^2x+ab+b$ 이므로 $a^2=4$, $a\gt0$ 에서 $a=2$</p>
<p>$ab+b=9$ 에서 $3b=9$, $b=3$</p>
<p><strong>답: 5</strong></p>`
      },
      {
        q: r`방정식 $\sqrt{x+3}=x-3$ 을 푸시오.`,
        a: r`<p>양변을 제곱하면 $x+3=x^2-6x+9$, $x^2-7x+6=0$, $x=1$ 또는 $x=6$</p>
<p>$x=1$ 이면 좌변 2, 우변 $-2$ → 가짜 해. $x=6$ 이면 좌변 3, 우변 3 → 맞음.</p>
<p><strong>답: $x=6$</strong></p>`
      },
      {
        q: r`함수 $f(x)=ax+b$ ($a\lt0$) 가 정의역 $\{x\mid -1\le x\le2\}$ 에서 공역 $\{y\mid 0\le y\le6\}$ 로의 일대일대응일 때 $a,\ b$ 를 구하시오.`,
        a: r`<p>$a\lt0$ 이면 감소함수이므로 $f(-1)=6,\ f(2)=0$ 입니다.</p>
<p>$-a+b=6,\ 2a+b=0$ 을 풀면 $3a=-6$, $a=-2$, $b=4$</p>
<p><strong>답: $a=-2,\ b=4$</strong></p>`
      }
    ]
  });
})();

  

window.MATH_HIGH1 = { gradeName: '고1', units: window.__UNITS.slice().sort(function (a, b) { return a.no - b.no; }) };

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['counting'] = [
/* 0. 합의 법칙과 곱의 법칙 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"가짓수"를 셀 때 "또는"이면 더하고, "그리고(차례로)"이면 곱해요!</b></p>

  <div class="easy-box"><strong>👕 이렇게 생각해 봐요</strong>
    <p>옷장에 티셔츠가 3벌, 바지가 2벌 있어요. 티셔츠 한 벌과 바지 한 벌을 <b>골라서 입는 방법</b>은 몇 가지일까요?</p>
    <p>티셔츠 하나를 고르면, 그 티셔츠마다 바지를 2가지로 고를 수 있어요. 그러니까 $2+2+2=6$ 가지예요. 같은 수를 여러 번 더한 것이 바로 <b>곱셈</b>이에요. 그래서 $3\times2=6$ 이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>"또는"</b> 하나만 고르는 경우: 학교에 <b>버스 2가지 또는 지하철 3가지</b> 중 하나로 가요. → 방법은 $2+3=5$ 가지 (더하기)</li>
      <li><b>"그리고"</b> 차례로 하는 경우: 집에서 도서관까지 길이 2가지, 도서관에서 학교까지 길이 3가지예요. → 집→도서관 그리고 도서관→학교, 모두 $2\times3=6$ 가지 (곱하기)</li>
      <li>숫자 카드로 수를 만들 때는 <b>맨 앞에 0을 못 써요.</b> 0, 1, 2로 서로 다른 두 자리 수를 만들면 십의 자리에는 1 또는 2 (2가지), 일의 자리에는 남은 숫자 2개 중 하나 (2가지) → $2\times2=4$ 가지예요. (10, 12, 20, 21)</li>
      <li>약수도 셀 수 있어요. $12=2\times2\times3=2^2\times3$ 이에요. 2는 0번, 1번, 2번 곱할 수 있어서 3가지, 3은 0번 또는 1번 곱할 수 있어서 2가지예요. → $3\times2=6$ 개 (1, 2, 3, 4, 6, 12)</li>
    </ol>
    <p>예) 약수의 개수는 <b>(지수 + 1)을 곱해요.</b> $2^2\times3$ 이면 $(2+1)\times(1+1)=6$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>경우의 수</b>: 어떤 일이 일어날 수 있는 <b>방법의 가짓수</b></li>
      <li><b>합의 법칙</b>: 둘 중 하나만 일어날 때(동시에 안 일어날 때) <b>더해서</b> 센다는 규칙</li>
      <li><b>곱의 법칙</b>: 두 일이 <b>차례로 모두</b> 일어날 때 <b>곱해서</b> 센다는 규칙</li>
      <li><b>약수</b>: 어떤 수를 나누어떨어지게 하는 수</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>"또는" → 더하기, "그리고(차례로)" → 곱하기</li>
      <li>수를 만들 때 맨 앞자리에는 0이 올 수 없어요.</li>
      <li>약수의 개수는 (지수 + 1)끼리 곱해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>약수의 개수를 구할 때 지수를 그대로 곱하면 안 돼요. $2^2\times3$ 은 $2\times1$ 이 아니라 $(2+1)\times(1+1)$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 빵이 3종류, 음료가 4종류예요. 빵 하나와 음료 하나로 세트를 만드는 방법은 몇 가지일까요?</summary><div class="easy-a">"그리고"이니까 곱해요. $3\times4=12$ <b>답 12가지</b></div></details>
    <details class="easy-q"><summary>② 6의 약수는 모두 몇 개일까요?</summary><div class="easy-a">$6=2\times3$ 이니까 $(1+1)\times(1+1)=4$ 개예요. (1, 2, 3, 6) <b>답 4개</b></div></details>
  </div>
</div>`,

/* 1. 순열 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>순열은 "뽑아서 줄을 세우는" 방법의 수예요. 순서가 바뀌면 다른 경우예요!</b></p>

  <div class="easy-box"><strong>🏃 이렇게 생각해 봐요</strong>
    <p>달리기 대회에 친구 5명이 나왔어요. 이 중 3명이 1등, 2등, 3등을 해요. 메달 순서가 있으니 <b>누가 1등이냐</b>가 중요해요.</p>
    <p>1등 자리는 5명 중 누구나 될 수 있어요 (5가지). 1등이 정해지면 2등은 남은 4명 중 한 명 (4가지). 3등은 남은 3명 중 한 명 (3가지). 그러니까 $5\times4\times3=60$ 가지예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>서로 다른 $n$ 개에서 $r$ 개를 뽑아 줄 세우는 수를 $_nP_r$ 이라고 써요.</li>
      <li>계산법: <b>$n$에서 시작해서 1씩 줄이며, 딱 $r$개를 곱해요.</b></li>
      <li>$_5P_3$ 이면 5에서 시작해서 3개: $5\times4\times3=60$</li>
      <li>전부 줄 세우면 $n!$ 이에요. $4!=4\times3\times2\times1=24$ (1까지 모두 곱해요.)</li>
    </ol>
    <p>예) 3명 중 2명이 1등, 2등이 되면 $_3P_2=3\times2=6$ 가지예요. (A, B, C 중 AB, BA, AC, CA, BC, CB)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>순열</b>: 순서를 생각해서 <b>줄 세우는</b> 방법</li>
      <li><b>팩토리얼 $n!$</b>: 1부터 $n$까지 <b>전부 곱한 수</b>. 느낌표는 "팩토리얼"이라고 읽어요.</li>
      <li><b>$0!$</b>: 약속으로 <b>1</b>이라고 해요. (0이 아니에요!)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>순서가 중요하면 순열이에요.</li>
      <li>$_nP_r$ 은 $n$에서 시작해서 $r$개를 곱해요.</li>
      <li>$_nP_n=n!$ (모두 줄 세우기)</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>곱하는 개수는 $n$개가 아니라 <b>뒤의 숫자 $r$개</b>예요. $_7P_3$ 은 $7\times6\times5$ (3개)예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 4명 중 2명이 1등, 2등을 해요. 가능한 경우는 몇 가지일까요?</summary><div class="easy-a">$_4P_2=4\times3=12$ <b>답 12가지</b></div></details>
    <details class="easy-q"><summary>② 친구 4명이 한 줄로 서는 방법은 몇 가지일까요?</summary><div class="easy-a">$4!=4\times3\times2\times1=24$ <b>답 24가지</b></div></details>
  </div>
</div>`,

/* 2. 조합 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>조합은 "그냥 뽑기만" 해요. 같은 사람들을 뽑았으면 순서가 달라도 한 가지예요!</b></p>

  <div class="easy-box"><strong>🧹 이렇게 생각해 봐요</strong>
    <p>A, B, C 세 친구 중에서 청소 당번 2명을 뽑아요. 누가 먼저 뽑혔는지는 상관없어요. "A와 B"나 "B와 A"나 <b>똑같은 팀</b>이에요.</p>
    <p>그래서 팀은 AB, AC, BC 모두 <b>3가지</b>예요. 줄을 세우면 $_3P_2=6$ 가지인데, 한 팀마다 2가지 순서로 두 번씩 센 거니까 $6\div2=3$ 이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>서로 다른 $n$ 개에서 순서 없이 $r$ 개를 뽑는 수를 $_nC_r$ 이라고 써요.</li>
      <li>먼저 순열처럼 $r$개를 곱해요 (분자).</li>
      <li>그다음 $r$에서 1까지 곱한 수로 나눠요 (분모). 순서를 지워 주는 거예요.</li>
      <li>$_4C_2=\dfrac{4\times3}{2\times1}=6$</li>
    </ol>
    <p>예) $_5C_3=\dfrac{5\times4\times3}{3\times2\times1}=10$ 이에요. 그런데 $_5C_2=\dfrac{5\times4}{2\times1}=10$ 으로도 같아요. 3명을 뽑는 것은 <b>안 뽑을 2명을 고르는 것</b>과 같기 때문이에요!</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>조합</b>: 순서 없이 <b>그냥 뽑는</b> 방법</li>
      <li><b>여사건</b>: 반대 경우. "적어도 한 명"은 <b>전체에서 "한 명도 없는 경우"를 빼면</b> 쉬워요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>줄 세우기 → 순열, 그냥 뽑기 → 조합</li>
      <li>$_nC_r$ = ($r$개 곱) ÷ ($r$에서 1까지 곱)</li>
      <li>$_nC_r={}_nC_{n-r}$. $r$이 크면 작은 쪽으로 바꿔서 계산해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>회장, 부회장처럼 <b>역할이 다르면</b> 순서가 있으니 순열이에요. 그냥 "2명을 뽑는다"면 조합이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 5명 중 2명을 청소 당번으로 뽑는 방법은 몇 가지일까요?</summary><div class="easy-a">$_5C_2=\dfrac{5\times4}{2\times1}=10$ <b>답 10가지</b></div></details>
    <details class="easy-q"><summary>② $_6C_4$ 의 값은 얼마일까요?</summary><div class="easy-a">$_6C_4={}_6C_2=\dfrac{6\times5}{2\times1}=15$ <b>답 15</b></div></details>
  </div>
</div>`,

/* 3. 순열의 여러 유형 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"붙어 서야 하면 묶고, 떨어져 서야 하면 사이에 끼우고, 정해진 자리는 먼저 채워요!"</b></p>

  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>단짝 친구 A와 B는 꼭 붙어서 서고 싶대요. 그러면 둘을 <b>손을 잡은 한 사람</b>이라고 생각하면 돼요. 한 덩어리가 되었으니 줄 세우기가 더 쉬워져요. 다만 덩어리 안에서 "A B" 또는 "B A" 두 가지로 설 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>이웃해서 서기</b> — 4명 A, B, C, D가 한 줄로 서는데 A, B가 이웃해요. A, B를 한 덩어리로 묶으면 3개(덩어리, C, D)를 세우는 거예요: $3!=6$. 덩어리 안에서 순서가 2가지니까 $6\times2=12$ 가지예요.</li>
      <li><b>이웃하지 않게 서기</b> — 방법 ① 전체에서 이웃하는 경우를 빼요. 전체 $4!=24$ 에서 12를 빼면 $24-12=12$ 가지예요.</li>
      <li>방법 ② 끼워 넣기 — C, D를 먼저 세워요 ($2!=2$ 가지). 그러면 C 앞, C와 D 사이, D 뒤로 <b>빈자리가 3곳</b> 생겨요. 이 3곳 중 2곳에 A, B를 한 명씩 세워요: $_3P_2=6$. $2\times6=12$ 가지로 똑같아요!</li>
      <li><b>자리가 정해진 경우</b> — 정해진 자리부터 채워요. 3명 A, B, C가 서는데 A가 맨 앞이면, A는 1가지이고 나머지 2명은 $2!=2$ 가지예요.</li>
    </ol>
    <p>예) 빈자리 수는 사람 수보다 <b>1개 더 많아요.</b> 2명을 세우면 앞, 가운데, 뒤로 3곳이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이웃한다</b>: 바로 옆에 붙어 선다</li>
      <li><b>덩어리로 묶는다</b>: 붙어야 하는 사람들을 한 사람처럼 생각한다</li>
      <li><b>끼워 넣는다</b>: 먼저 선 사람들 사이의 빈자리에 세운다</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>붙어 서기 → 묶어서 세우고, 덩어리 안의 순서도 곱해요.</li>
      <li>떨어져 서기 → 전체에서 이웃하는 경우를 빼거나, 사이사이에 끼워 넣어요.</li>
      <li>제한이 있는 자리를 먼저 정해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>묶은 덩어리 안의 순서($2!$)를 곱하는 걸 잊기 쉬워요. "AB"와 "BA"는 다른 경우예요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① A, B, C 세 명이 한 줄로 서는데 A, B가 이웃하는 방법은 몇 가지일까요?</summary><div class="easy-a">A, B를 묶으면 2개를 세워요: $2!=2$. 덩어리 안 순서 $2$. $2\times2=4$ <b>답 4가지</b></div></details>
    <details class="easy-q"><summary>② A, B, C 세 명이 한 줄로 서는데 A가 맨 앞에 서는 방법은 몇 가지일까요?</summary><div class="easy-a">A는 맨 앞 1가지, 나머지 2명은 $2!=2$ 가지예요. <b>답 2가지</b></div></details>
  </div>
</div>`,

/* 4. 원순열·중복순열·같은 것이 있는 순열 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>둥글게 앉으면 돌려서 같은 건 하나로 세고, 같은 걸 또 써도 되면 곱하고, 똑같은 게 있으면 나눠요!</b></p>

  <div class="easy-box"><strong>🍰 이렇게 생각해 봐요</strong>
    <p>둥근 식탁에 둘러앉으면 <b>돌려도 앉은 순서는 그대로</b>예요. 그래서 한 사람의 자리를 먼저 정해 놓고, 나머지만 줄 세운다고 생각하면 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>둥글게 앉기(원순열)</b> — 3명이 원탁에 앉아요. 한 명을 고정하고 나머지 2명을 줄 세워요: $2!=2$ 가지. 그러니까 $n$명이면 $(n-1)!$ 이에요. 5명이면 $4!=24$ 가지예요.</li>
      <li><b>같은 걸 또 써도 되기(중복순열)</b> — 동전 3개를 던져요. 동전마다 앞/뒤 2가지예요. $2\times2\times2=2^3=8$ 가지예요. 숫자 1, 2, 3을 되풀이해서 쓰는 두 자리 수는 $3\times3=3^2=9$ 가지예요.</li>
      <li><b>똑같은 게 섞여 있기</b> — A, A, B를 한 줄로 놓아요. 다른 글자라고 생각하면 $3!=6$ 가지인데, 두 A는 바꿔도 같아서 2번씩 겹쳐요. 그래서 $6\div2=3$ 가지예요. (AAB, ABA, BAA)</li>
      <li>A, A, B, B는 $\dfrac{4!}{2!\times2!}=\dfrac{24}{4}=6$ 가지예요.</li>
    </ol>
    <p>예) 중복순열은 <b>"고르는 가짓수"를 밑, "고르는 횟수"를 지수</b>로 써요. 동전 3개는 $2^3$, 주사위 2개는 $6^2$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>원순열</b>: 동그랗게 늘어놓는 순열. 돌려서 같은 건 한 가지로 봐요.</li>
      <li><b>중복</b>: 같은 것을 <b>또 쓰는 것</b></li>
      <li><b>중복순열</b>: 같은 걸 또 써도 되는 줄 세우기</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>원순열은 $(n-1)!$</li>
      <li>중복순열은 $n^r$ (밑은 가짓수, 지수는 횟수)</li>
      <li>같은 것이 있으면 같은 것의 팩토리얼로 나눠요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>원탁은 $n!$ 이 아니라 $(n-1)!$ 이에요. 돌려서 같은 것은 한 가지로 세니까요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 5명이 원탁에 둘러앉는 방법은 몇 가지일까요?</summary><div class="easy-a">$(5-1)!=4!=24$ <b>답 24가지</b></div></details>
    <details class="easy-q"><summary>② 숫자 1, 2, 3을 되풀이해서 쓸 수 있을 때 두 자리 수는 몇 개 만들 수 있을까요?</summary><div class="easy-a">십의 자리 3가지, 일의 자리 3가지: $3\times3=9$ <b>답 9개</b></div></details>
    <details class="easy-q"><summary>③ A, A, B, B를 한 줄로 놓는 방법은 몇 가지일까요?</summary><div class="easy-a">$\dfrac{4!}{2!\times2!}=6$ <b>답 6가지</b></div></details>
  </div>
</div>`,

/* 5. 조합의 활용과 파스칼의 삼각형 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>뽑기 방법을 이용하면 대각선, 길 찾기, 조 나누기도 셀 수 있어요!</b></p>

  <div class="easy-box"><strong>🔷 이렇게 생각해 봐요</strong>
    <p>오각형의 꼭짓점 5개 중에서 2개를 골라 선으로 이으면 $_5C_2=10$ 개의 선이 생겨요. 그런데 이 중 5개는 도형의 <b>변</b>이에요. 변이 아닌 선이 <b>대각선</b>이니까 $10-5=5$ 개예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>대각선 수</b> = (꼭짓점 2개 고르기) − (변의 수). 육각형이면 $_6C_2-6=15-6=9$ 개예요.</li>
      <li><b>최단 길 찾기</b> — 오른쪽으로 2칸, 위로 1칸 가요. 모두 3번 움직이고, 이 중 "위로 갈 1번"만 고르면 길이 정해져요. $_3C_1=3$ 가지예요. (오른쪽 오른쪽 위 / 오른쪽 위 오른쪽 / 위 오른쪽 오른쪽)</li>
      <li><b>조 나누기</b> — 4명을 2명씩 2조로 나눠요(조 이름 없음). 첫 조를 뽑는 방법 $_4C_2=6$ 가지인데, 조를 서로 바꿔 센 것이 2번씩 겹쳐요. $6\div2=3$ 가지예요.</li>
      <li><b>파스칼의 삼각형</b> — 양 끝은 1이고, 안쪽 수는 위에 있는 두 수를 더해요. 1줄: 1 / 2줄: 1 1 / 3줄: 1 2 1 / 4줄: 1 3 3 1 / 5줄: 1 4 6 4 1 이에요. 이 수들이 바로 $_nC_r$ 이에요.</li>
    </ol>
    <p>예) 5번째 줄의 합은 $1+4+6+4+1=16=2^4$ 이에요. 한 줄의 합은 항상 2를 거듭제곱한 수예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대각선</b>: 이웃하지 않은 두 꼭짓점을 이은 선</li>
      <li><b>최단 경로</b>: 가장 짧게 가는 길</li>
      <li><b>분할</b>: 여러 모둠으로 나누는 것</li>
      <li><b>파스칼의 삼각형</b>: 위의 두 수를 더해 아래 수를 만드는 숫자 삼각형</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>대각선 수 = $_nC_2-n$</li>
      <li>최단 경로 = 전체 움직임 수 중 한 방향 횟수를 고르기</li>
      <li>같은 크기의 조로 나누면 조끼리 바꾼 것만큼 나눠요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>대각선을 셀 때 <b>변의 수를 빼는 것</b>을 잊지 마요. 꼭짓점 2개를 이으면 변도 포함되거든요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 육각형의 대각선은 모두 몇 개일까요?</summary><div class="easy-a">$_6C_2-6=15-6=9$ <b>답 9개</b></div></details>
    <details class="easy-q"><summary>② 오른쪽으로 3칸, 위로 1칸 가는 최단 길은 몇 가지일까요?</summary><div class="easy-a">모두 4번 움직이고 위로 갈 1번을 고르면 돼요. $_4C_1=4$ <b>답 4가지</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['equation'] = [
/* ───── 0. 복소수 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"제곱했더니 −1이 되는 수"를 새로 만들어서 $i$ 라고 불러요!</b></p>

  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>어떤 수를 두 번 곱하면 항상 0 이상이 돼요. $2\times2=4$, $(-2)\times(-2)=4$, $0\times0=0$ 이니까요. 그러면 "두 번 곱해서 −1이 되는 수"는 우리가 아는 수 중에는 없어요.</p>
    <p>그래서 수학자들은 "없으면 새로 만들자!" 하고 그 수에 이름표 <b>$i$</b> 를 붙였어요. 새 장난감 이름을 짓는 것과 같아요.</p>
    <p>약속은 딱 하나: <b>$i\times i=-1$</b> (그래서 $i^2=-1$ 이라고 써요)</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>이제 수를 두 칸짜리로 써요: <b>$3+2i$</b> → 보통 수 부분 3, $i$ 가 붙은 부분 2.</li>
      <li>더하기·빼기: 보통 수끼리, $i$ 끼리 따로 계산해요. 사과는 사과끼리, 귤은 귤끼리 더하는 것과 같아요.<br>$(3+2i)+(1+4i)=(3+1)+(2+4)i=4+6i$</li>
      <li>곱하기: 괄호를 풀고 $i\times i$ 가 나오면 <b>−1</b>로 바꿔요.<br>$(2+i)(1+i)=2+2i+i+i^2=2+3i-1=1+3i$</li>
      <li>$i$ 를 계속 곱하면 4개마다 제자리로 와요: $i,\ -1,\ -i,\ 1,\ i,\ -1,\ \cdots$ ($i^3=-i$, $i^4=1$)</li>
    </ol>
    <p>예) $i^6$ 은? 6을 4로 나눈 나머지가 2이니까 $i^2=-1$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>허수단위 $i$</b>: 제곱하면 −1이 되도록 우리가 만든 수 이름이에요.</li>
      <li><b>복소수</b>: $a+bi$ 처럼 보통 수와 $i$ 가 같이 있는 수. ($a$, $b$ 는 보통 수)</li>
      <li><b>실수부분 · 허수부분</b>: $3+2i$ 에서 3이 실수부분, <b>2</b>가 허수부분이에요. ($2i$ 가 아니라 2예요!)</li>
      <li><b>켤레복소수</b>: $i$ 앞의 부호만 반대로 바꾼 짝꿍. $3+2i$ 의 짝꿍은 $3-2i$.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$i^2=-1$ 이에요.</li>
      <li>더하기·빼기는 같은 종류끼리, 곱하기는 풀고 나서 $i^2$ 를 −1로 바꿔요.</li>
      <li>두 복소수가 같으려면 보통 수 부분도 같고 $i$ 부분도 같아야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$i\times i$ 는 $i$ 도 아니고 1도 아니고 <b>−1</b> 이에요. 곱하기를 한 뒤에 꼭 바꿔 주세요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(1+2i)+(3+i)$ 는?</summary><div class="easy-a">보통 수끼리 $1+3=4$, $i$ 끼리 $2+1=3$. <b>답: $4+3i$</b></div></details>
    <details class="easy-q"><summary>② $i^{10}$ 은?</summary><div class="easy-a">10을 4로 나눈 나머지는 2. $i^2=-1$. <b>답: $-1$</b></div></details>
  </div>
</div>`,

/* ───── 1. 이차방정식과 판별식 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이차방정식은 "$x$ 가 얼마일 때 식이 0이 될까?"를 찾는 수수께끼이고, 공식에 숫자만 넣으면 풀려요!</b></p>

  <div class="easy-box"><strong>🔑 이렇게 생각해 봐요</strong>
    <p>$x^2+3x+2=0$ 같은 식이 있어요. $x$ 에 숫자를 넣어 보면서 식이 0이 되는 숫자를 찾는 게임이에요. 그렇게 찾은 숫자를 <b>근</b>이라고 해요.</p>
    <p>$x=-1$ 을 넣어 볼까요? $1-3+2=0$. 맞아요, 0이 되었어요!</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (근의 공식)</strong>
    <ol>
      <li>식을 $ax^2+bx+c=0$ 모양으로 맞춰요. $x^2$ 앞의 숫자가 $a$, $x$ 앞의 숫자가 $b$, 혼자 있는 숫자가 $c$ 예요.</li>
      <li>먼저 <b>$D=b^2-4ac$</b> 를 계산해요. ($D$ 는 판별식이에요.)</li>
      <li>이 공식에 넣어요: $$x=\frac{-b\pm\sqrt{D}}{2a}$$ ($\pm$ 는 "더하기도 해 보고 빼기도 해 봐요"라는 뜻이라서 답이 보통 2개예요.)</li>
    </ol>
    <p>예) $x^2+3x+2=0$ → $a=1,\ b=3,\ c=2$.<br>$D=9-8=1$. $x=\dfrac{-3\pm1}{2}$ → $\dfrac{-2}{2}=-1$ 또는 $\dfrac{-4}{2}=-2$.</p>
  </div>

  <div class="easy-box"><strong>🔍 $D$ 만 봐도 답의 모양을 알 수 있어요</strong>
    <ul>
      <li>$D$ 가 0보다 크다 → 진짜 수 답이 <b>2개</b></li>
      <li>$D$ 가 0이다 → 같은 답이 <b>한 개</b> (중근)</li>
      <li>$D$ 가 0보다 작다 → 마이너스의 제곱근이 나와서 진짜 수 답이 <b>없어요</b>. ($i$ 가 들어간 허근이 나와요)</li>
    </ul>
    <p>예) $x^2-2x+5=0$ → $D=4-20=-16$, 0보다 작으니 진짜 수 답은 없어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>근</b>: 식을 0으로 만들어 주는 $x$ 의 값 (답)</li>
      <li><b>판별식 $D$</b>: 답이 몇 개인지 알려 주는 숫자 $b^2-4ac$</li>
      <li><b>중근</b>: 똑같은 답이 두 번 겹쳐서 하나처럼 보이는 것</li>
      <li><b>허근</b>: $i$ 가 들어 있는 답 (이상한 수 답)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a,\ b,\ c$ 를 찾고 → $D$ 를 구하고 → 공식에 넣어요.</li>
      <li>$D\gt0$ 이면 서로 다른 두 실근, $D=0$ 이면 중근, $D\lt0$ 이면 허근이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$b$ 가 −6 이면 공식의 $-b$ 는 <b>+6</b> 이에요. 부호를 꼭 반대로 바꿔요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2+x-6=0$ 의 근은?</summary><div class="easy-a">$a=1,\ b=1,\ c=-6$. $D=1+24=25$. $x=\dfrac{-1\pm5}{2}$ → $2$ 또는 $-3$. <b>답: $x=2,\ -3$</b></div></details>
    <details class="easy-q"><summary>② $x^2+2x+1=0$ 은 답이 몇 개?</summary><div class="easy-a">$D=4-4=0$. 같은 답이 하나(중근 $x=-1$). <b>답: 1개(중근)</b></div></details>
  </div>
</div>`,

/* ───── 2. 근과 계수의 관계 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>답(근)을 직접 구하지 않아도, 식에 있는 숫자만 보면 두 답을 더한 값과 곱한 값을 바로 알 수 있어요!</b></p>

  <div class="easy-box"><strong>🎩 이렇게 생각해 봐요</strong>
    <p>마술 같지만 규칙이에요. $x^2-5x+6=0$ 의 답은 2와 3이에요. 더하면 $2+3=5$, 곱하면 $2\times3=6$.</p>
    <p>식을 다시 보세요. $-5x$ 의 숫자 5, 맨 뒤 숫자 6이 그대로 나오죠? 합은 가운데 숫자의 반대 부호(−5 → 5), 곱은 맨 뒤 숫자예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x^2$ 앞이 1일 때: 두 근의 합 $=-b$, 두 근의 곱 $=c$.</li>
      <li>$x^2$ 앞이 1이 아닐 때($a$)는 $a$ 로 나눠요: $$\text{합}=-\frac{b}{a},\qquad \text{곱}=\frac{c}{a}$$</li>
      <li>거꾸로도 돼요. 두 근을 알면 식을 만들 수 있어요: $x^2-(\text{합})x+(\text{곱})=0$</li>
    </ol>
    <p>예) $2x^2-6x+4=0$ → 합 $=\dfrac{6}{2}=3$, 곱 $=\dfrac42=2$. (진짜 근은 1과 2라서 $1+2=3$, $1\times2=2$ ✔)</p>
    <p>예) 근이 1과 4인 식 → 합 5, 곱 4 → $x^2-5x+4=0$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>$\alpha$, $\beta$</b>: 그리스 글자예요. 두 근의 이름표일 뿐이에요. (알파, 베타라고 읽어요)</li>
      <li><b>두 근의 합 · 곱</b>: 두 답을 더한 값 · 곱한 값</li>
      <li><b>계수</b>: 식에서 $x$ 앞에 붙은 숫자 ($a,\ b,\ c$)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>합 $=-\dfrac ba$, 곱 $=\dfrac ca$</li>
      <li>$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$ : 합과 곱으로 바꿀 수 있어요.</li>
    </ul>
    <p>예) 근의 합이 5, 곱이 6이면 $\alpha^2+\beta^2=25-12=13$. (실제 근 2, 3: $4+9=13$ ✔)</p>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>합에는 마이너스가 붙어요($-\dfrac ba$). 곱에는 마이너스가 없어요($\dfrac ca$).</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2-7x+10=0$ 의 두 근의 합과 곱은?</summary><div class="easy-a">합 $=7$, 곱 $=10$. (근은 2와 5) <b>답: 합 7, 곱 10</b></div></details>
    <details class="easy-q"><summary>② 두 근이 2와 3인 식(앞이 1)은?</summary><div class="easy-a">합 5, 곱 6이니까 $x^2-5x+6=0$. <b>답: $x^2-5x+6=0$</b></div></details>
  </div>
</div>`,

/* ───── 3. 이차부등식 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이차부등식은 "그림(그래프)을 그려서 0보다 위인 곳, 아래인 곳을 찾는 문제"예요!</b></p>

  <div class="easy-box"><strong>🎢 이렇게 생각해 봐요</strong>
    <p>$x^2-3x+2$ 의 그림은 웃는 입 모양(U자) 그릇이에요. 이 그릇이 땅(가로줄, $x$ 축)을 1과 2에서 지나가요.</p>
    <p>그릇의 <b>땅 아래로 들어간 부분</b>은 1과 2 사이, <b>땅 위로 올라온 부분</b>은 1보다 왼쪽과 2보다 오른쪽이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 $=0$ 이라고 놓고 근을 구해요. ($x^2-3x+2=0$ → $(x-1)(x-2)=0$ → 근 1, 2)</li>
      <li>U자 그릇을 그리고 땅과 만나는 점에 1, 2를 써요.</li>
      <li>$\lt0$ (0보다 작다) → 땅 아래 → <b>두 근 사이</b>: $1\lt x\lt2$</li>
      <li>$\gt0$ (0보다 크다) → 땅 위 → <b>두 근 바깥</b>: $x\lt1$ 또는 $x\gt2$</li>
    </ol>
    <p>예) $x^2-4\gt0$ → 근 $-2,\ 2$ → 바깥쪽이니까 $x\lt-2$ 또는 $x\gt2$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부등식</b>: 같다(=)가 아니라 크다·작다($\gt$, $\lt$)로 이어진 식</li>
      <li><b>해</b>: 식이 맞게 되는 $x$ 값들의 범위</li>
      <li><b>$\ge$, $\le$</b>: "크거나 같다", "작거나 같다". 근 그 자리도 포함해요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$x^2$ 앞이 +이면 U자 그릇. 작다($\lt$)는 두 근 <b>사이</b>, 크다($\gt$)는 두 근 <b>바깥</b>.</li>
      <li>해가 헷갈리면 그림을 5초만 그려요.</li>
      <li>$x^2$ 앞이 −이면 양쪽에 −1을 곱해 +로 만들고, 부등호 방향을 뒤집어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>바깥쪽 답은 "$x\lt1$ 또는 $x\gt2$" 처럼 <b>"또는"</b>으로 이어요. "$2\lt x\lt1$" 같은 말은 만들 수 없어요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2-x-6\lt0$ 의 해는?</summary><div class="easy-a">$(x-3)(x+2)=0$ → 근 $-2,\ 3$. 작다($\lt$)이니 사이. <b>답: $-2\lt x\lt3$</b></div></details>
    <details class="easy-q"><summary>② $x^2-4x+3\ge0$ 의 해는?</summary><div class="easy-a">$(x-1)(x-3)=0$ → 근 1, 3. 크거나 같다($\ge$)이니 바깥, 근 포함. <b>답: $x\le1$ 또는 $x\ge3$</b></div></details>
  </div>
</div>`,

/* ───── 4. 이차방정식과 이차함수의 관계 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이차방정식의 답은 "그릇 그래프가 땅(가로줄)을 지나가는 곳"이에요!</b></p>

  <div class="easy-box"><strong>⚽ 이렇게 생각해 봐요</strong>
    <p>공을 위로 던지면 포물선(둥근 산 모양)을 그리며 올라갔다 내려와요. 이 모양이 이차함수 그래프예요.</p>
    <p>공이 땅($y=0$)에 닿는 곳이 바로 $x^2$ 이 들어 있는 방정식의 답이에요. $y$ 가 0이 되는 곳이니까요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>그래프가 땅을 <b>두 번</b> 지나간다 → $D\gt0$ (답 2개). 예) $y=x^2-4$ 는 $-2$ 와 $2$ 에서 땅을 지나가요.</li>
      <li>땅에 <b>살짝 닿기만</b> 한다 → $D=0$ (답 1개). 예) $y=x^2-4x+4=(x-2)^2$ 는 $x=2$ 에서 닿기만 해요.</li>
      <li>땅에 <b>안 닿는다</b> → $D\lt0$ (실수 답 없음). 예) $y=x^2+1$ 은 땅 위에 떠 있어요.</li>
    </ol>
  </div>

  <div class="easy-box"><strong>🏔️ 가장 높은 곳, 가장 낮은 곳</strong>
    <p>그릇(U자)은 맨 아래 점(꼭짓점)이 가장 낮아요. 산(∩자)은 맨 위 점이 가장 높아요.</p>
    <p>예) $y=(x-1)^2+2$ 는 $x=1$ 일 때 가장 작고, 그 값은 <b>2</b>예요. ($(x-1)^2$ 은 0 이상이라서 0일 때 제일 작아요.)</p>
    <p>예) $y=-(x-2)^2+3$ 은 $x=2$ 일 때 가장 크고, 그 값은 <b>3</b>이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이차함수</b>: $y=ax^2+bx+c$ 처럼 $x^2$ 이 들어 있는 함수</li>
      <li><b>포물선</b>: 이차함수 그래프의 둥근 모양</li>
      <li><b>꼭짓점</b>: 포물선에서 가장 낮은(또는 높은) 점</li>
      <li><b>접한다</b>: 선에 딱 한 점에서 닿는다</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$D\gt0$: 두 점에서 만나요. $D=0$: 접해요. $D\lt0$: 안 만나요.</li>
      <li>$y=a(x-p)^2+q$ 꼴이면 꼭짓점은 $(p,\ q)$ 예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=(x-1)^2+2$ 에서 꼭짓점의 $x$ 는 $-1$ 이 아니라 <b>$+1$</b> 이에요. 괄호 안 부호를 반대로 읽어요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=x^2+3$ 은 가로줄($x$ 축)과 만날까요?</summary><div class="easy-a">$x^2$ 은 0 이상이라서 $x^2+3$ 은 항상 3 이상이에요. 땅 위에 떠 있으니 <b>만나지 않아요</b>. ($D=0-12\lt0$)</div></details>
    <details class="easy-q"><summary>② $y=(x-3)^2-4$ 의 가장 작은 값은?</summary><div class="easy-a">$(x-3)^2$ 은 최소 0이니까 $0-4=-4$. <b>답: $-4$ ($x=3$ 일 때)</b></div></details>
  </div>
</div>`,

/* ───── 5. 삼차·사차방정식 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려운 식도 "곱하기 모양"으로 쪼개면 쉬운 식 여러 개가 돼요!</b></p>

  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>두 수를 곱했더니 0이 나왔다면, 둘 중 <b>하나는 반드시 0</b>이에요. $A\times B=0$ 이면 $A=0$ 이거나 $B=0$ 이죠.</p>
    <p>그래서 $(x-1)(x-2)(x-3)=0$ 이면 답은 $x=1,\ 2,\ 3$ 이에요. 괄호 하나가 0이 되면 끝나니까요.</p>
    <p>큰 식을 곱하기 모양으로 쪼개는 걸 <b>인수분해</b>라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>묶어 보기</b>: $x^3-2x^2-x+2=0$ 은 앞 두 개, 뒤 두 개를 묶어요. $x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1)$ → 답 $2,\ 1,\ -1$.</li>
      <li><b>숫자를 넣어 보기</b>: 1, −1, 2 같은 작은 수를 $x$ 에 넣어 보고 식이 0이 되는 수를 찾아요. 0이 되면 그 수가 답 하나예요! 예) $x^3-6x^2+11x-6$ 에 $x=1$ 을 넣으면 $1-6+11-6=0$ → $x=1$ 이 답이에요.</li>
      <li><b>이름 바꾸기(치환)</b>: $x^4-5x^2+4=0$ 에서 $x^2$ 을 $X$ 라 부르면 $X^2-5X+4=0$ → $(X-1)(X-4)=0$ → $X=1$ 또는 $4$.<br>그다음 $x^2=1$ 이면 $x=\pm1$, $x^2=4$ 이면 $x=\pm2$. (제곱해서 1이 되는 수는 1과 −1 둘 다예요.)</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>삼차방정식 · 사차방정식</b>: $x$ 가 가장 크게 $x^3$, $x^4$ 까지 있는 방정식</li>
      <li><b>인수분해</b>: 큰 식을 작은 식들의 곱으로 쪼개는 것</li>
      <li><b>치환</b>: 복잡한 덩어리를 새 글자 하나로 바꿔 쓰는 것</li>
      <li><b>인수정리</b>: $x=1$ 을 넣어 0이 되면 $(x-1)$ 이 곱하기 조각이라는 규칙</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>곱해서 0이 되면 하나는 0이에요.</li>
      <li>쪼개기 어려우면 1, −1, 2, −2를 넣어 보세요.</li>
      <li>$x^4$, $x^2$ 만 있는 식은 $x^2$ 을 한 글자로 바꿔요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$X$ 를 구한 뒤에 끝내면 안 돼요. $x^2=4$ 에서 다시 $x$ 로 돌아가 $\pm2$ 를 구해야 진짜 답이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^3-x=0$ 의 답은?</summary><div class="easy-a">$x(x^2-1)=x(x-1)(x+1)=0$. <b>답: $x=0,\ 1,\ -1$</b></div></details>
    <details class="easy-q"><summary>② $x^4-13x^2+36=0$ 의 답은?</summary><div class="easy-a">$x^2=X$ 로 놓으면 $X^2-13X+36=(X-4)(X-9)=0$ → $X=4$ 또는 $9$. <b>답: $x=\pm2,\ \pm3$</b></div></details>
  </div>
</div>`,

/* ───── 6. 연립방정식 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>모르는 수가 두 개일 때, 힌트 두 개를 같이 써서 두 수를 모두 찾는 거예요!</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>"사탕 $x$ 개와 젤리 $y$ 개를 합하면 5개, 사탕이 젤리보다 1개 많아요." 힌트가 두 개예요.</p>
    <p>이걸 식으로 쓰면 $x+y=5$, $x-y=1$. 이렇게 묶어 놓은 식을 <b>연립방정식</b>이라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>두 식을 더해요</b>: $(x+y)+(x-y)=5+1$ → $2x=6$ → $x=3$.</li>
      <li><b>구한 값을 넣어요</b>: $3+y=5$ → $y=2$. 답은 $(x,\ y)=(3,\ 2)$.</li>
      <li><b>이차식이 섞이면 "대입"</b>: $y=2x$, $x^2+y^2=20$ 이면 $y$ 자리에 $2x$ 를 넣어요. $x^2+4x^2=20$ → $5x^2=20$ → $x^2=4$ → $x=\pm2$.<br>$x=2$ 면 $y=4$, $x=-2$ 면 $y=-4$. 답: $(2,\ 4)$ 와 $(-2,\ -4)$.</li>
      <li><b>합과 곱을 알면</b>: $x+y=5$, $xy=6$ 이면 $x,\ y$ 는 $t^2-5t+6=0$ 의 두 근이에요. $(t-2)(t-3)=0$ → 2와 3. 답: $(2,\ 3)$ 과 $(3,\ 2)$.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연립방정식</b>: 식 두 개 이상을 한꺼번에 만족해야 하는 묶음</li>
      <li><b>대입</b>: 한 식에서 알아낸 값(또는 식)을 다른 식에 넣는 것</li>
      <li><b>순서쌍 $(x,\ y)$</b>: $x$ 와 $y$ 의 짝. 해는 꼭 짝으로 써요.</li>
      <li><b>부정</b>: 답이 너무 많은 경우 / <b>불능</b>: 답이 하나도 없는 경우</li>
    </ul>
    <p>예) $x+y=2$ 와 $2x+2y=4$ 는 같은 말이라 답이 무수히 많아요(부정). $x+y=2$ 와 $2x+2y=5$ 는 서로 모순이라 답이 없어요(불능).</p>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>해는 $x$, $y$ 한 쌍으로 써요.</li>
      <li>식 하나를 "$y=\cdots$" 모양으로 만들어 다른 식에 넣으면 문자가 하나로 줄어요.</li>
      <li>다 풀고 나면 두 식에 넣어 맞는지 확인해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2=4$ 에서 $x=2$ 만 쓰면 안 돼요. $x=-2$ 도 있어요. 짝($y$ 값)도 각각 따로 구해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x+y=7,\ x-y=3$ 이면 $(x,\ y)$ 는?</summary><div class="easy-a">더하면 $2x=10$, $x=5$. $5+y=7$ → $y=2$. <b>답: $(5,\ 2)$</b></div></details>
    <details class="easy-q"><summary>② $x+y=7,\ xy=12$ 이면 $(x,\ y)$ 는?</summary><div class="easy-a">$t^2-7t+12=(t-3)(t-4)=0$ → 3과 4. <b>답: $(3,\ 4)$, $(4,\ 3)$</b></div></details>
  </div>
</div>`,

/* ───── 7. 절대값과 연립부등식 ───── */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>절댓값은 "얼마나 멀리 떨어져 있나"를 재는 거예요. 방향은 상관없어요!</b></p>

  <div class="easy-box"><strong>🚶 이렇게 생각해 봐요</strong>
    <p>집이 0이고 학교는 오른쪽 3칸, 문구점은 왼쪽 3칸이에요. 학교($+3$)와 문구점($-3$)은 방향은 다르지만 집에서 둘 다 <b>3칸</b> 떨어져 있어요.</p>
    <p>이 "떨어진 칸 수"가 절댓값이에요. $|3|=3$, $|-3|=3$.</p>
    <p>$|x-1|$ 은 "$x$ 가 숫자 1에서 몇 칸 떨어져 있나"라는 뜻이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$|x|=3$ → 0에서 3칸 떨어진 곳 → $x=3$ 또는 $x=-3$.</li>
      <li>$|x|\lt2$ → 0에서 2칸보다 가까운 곳 → $-2\lt x\lt2$ (가운데 구간 하나).</li>
      <li>$|x|\gt2$ → 2칸보다 먼 곳 → $x\lt-2$ 또는 $x\gt2$ (양쪽 바깥).</li>
      <li>기준이 1이면 같은 방법으로 옮겨요: $|x-1|\lt2$ → 1에서 2칸보다 가까움 → $-1\lt x\lt3$.</li>
    </ol>
    <p>예) $|x-3|\ge1$ → 3에서 1칸 이상 먼 곳 → $x\le2$ 또는 $x\ge4$.</p>
  </div>

  <div class="easy-box"><strong>🔗 연립부등식은 "겹치는 곳" 찾기</strong>
    <p>부등식이 두 개이면 수직선에 둘 다 색칠해요. <b>두 색이 겹친 곳</b>이 답이에요.</p>
    <p>예) $x\gt1$ 이고 $x\lt4$ → 겹치는 곳은 $1\lt x\lt4$.</p>
    <p>예) $2x-1\gt3$ → $2x\gt4$ → $x\gt2$. $3x-2\le10$ → $3x\le12$ → $x\le4$. 겹침: $2\lt x\le4$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>절댓값 $|\ \ |$</b>: 0(또는 기준점)에서 떨어진 거리</li>
      <li><b>연립부등식</b>: 부등식 두 개 이상을 한꺼번에 만족하는 묶음</li>
      <li><b>공통부분</b>: 두 범위가 겹치는 부분</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$|x-a|\lt c$ 는 "$a$ 에서 $c$ 보다 가까움" → 가운데 구간.</li>
      <li>$|x-a|\gt c$ 는 "$a$ 에서 $c$ 보다 멂" → 양쪽 바깥, "또는".</li>
      <li>음수를 곱하거나 나누면 부등호 방향이 뒤집혀요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"멀리 떨어짐"($\gt$)은 오른쪽과 왼쪽 두 군데예요. 하나의 식 $-2\gt x\gt2$ 처럼 쓰면 안 되고 꼭 <b>"또는"</b>으로 써요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $|x-2|\le3$ 의 해는?</summary><div class="easy-a">2에서 3칸 이내. $2-3\le x\le2+3$. <b>답: $-1\le x\le5$</b></div></details>
    <details class="easy-q"><summary>② $x\gt2$ 이고 $x\le5$ 의 공통부분은?</summary><div class="easy-a">수직선에서 겹치는 곳은 2보다 크고 5 이하. <b>답: $2\lt x\le5$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['function'] = [
    /* 0. 함수의 기본 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>함수는 "넣으면 딱 하나가 나오는 기계"예요!</b></p>

  <div class="easy-box"><strong>🥤 이렇게 생각해 봐요</strong>
    <p>자판기를 떠올려 보세요. 버튼 "1번"을 누르면 언제나 콜라 한 캔이 나와요. 한 번 눌렀는데 콜라도 나오고 사이다도 나오면 이상하겠죠?</p>
    <p>이렇게 <b>하나를 넣으면 답이 꼭 하나만 나오는 약속</b>을 <b>함수</b>라고 해요. 넣는 수는 $x$, 나오는 수는 $y$라고 써요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>기계 이름은 $f$예요. "넣은 수에 2를 더해서 내보내는 기계"라고 해 봐요. 식으로는 $f(x)=x+2$.</li>
      <li>3을 넣어 보면: $f(3)=3+2=5$. 5가 나와요.</li>
      <li>10을 넣어 보면: $f(10)=10+2=12$. 12가 나와요.</li>
      <li>이렇게 기계에서 나온 값을 <b>함숫값</b>이라고 불러요.</li>
    </ol>
    <p>예) $f(x)=2x-3$ 이면 $f(4)$ 는? $x$ 자리에 4를 넣어서 $2\times4-3=5$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정의역</b>: 기계에 <b>넣을 수 있는 수들</b>을 모아 놓은 바구니</li>
      <li><b>공역</b>: 나올 수 있다고 <b>미리 정해 둔 수들</b>의 바구니</li>
      <li><b>치역</b>: 진짜로 <b>나온 수들</b>만 모아 놓은 바구니 (공역 안에 들어 있어요)</li>
      <li><b>일대일대응</b>: 짝꿍이 딱 맞는 것. 넣는 쪽도 나오는 쪽도 <b>하나씩 겹치지 않고, 남는 것도 없이</b> 짝지어져요. 학생 3명과 의자 3개가 한 명씩 앉는 것과 같아요.</li>
      <li><b>항등함수</b>: 넣은 수가 <b>그대로 나오는</b> 기계 ($f(x)=x$)</li>
      <li><b>상수함수</b>: 뭘 넣어도 <b>항상 같은 수</b>가 나오는 기계 (예: 항상 7)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>함수는 넣은 수 하나에 나오는 수가 <b>딱 하나</b>예요.</li>
      <li>서로 다른 수를 넣었는데 같은 수가 나오는 것은 괜찮아요. 하지만 한 수를 넣었는데 두 개가 나오면 함수가 아니에요.</li>
      <li>공역은 "나올 수 있는 후보", 치역은 "실제로 나온 것"이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>항등함수는 "$f(x)=x$" (그대로 나와요), 상수함수는 "$f(x)=7$" 처럼 항상 같은 수예요. 이름이 비슷해도 완전히 달라요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x+2$ 일 때 $f(5)$ 는?</summary><div class="easy-a">$x$ 자리에 5를 넣어요. $5+2=7$ <b>답 7</b></div></details>
    <details class="easy-q"><summary>② 정의역이 $\{1, 2, 3\}$ 인 $f(x)=2x$ 의 치역은?</summary><div class="easy-a">1→2, 2→4, 3→6 이니까 나온 수는 2, 4, 6 이에요. <b>답 $\{2, 4, 6\}$</b></div></details>
  </div>
</div>`,

    /* 1. 합성함수와 역함수 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>합성함수는 기계 두 개를 이어 붙인 것, 역함수는 기계를 거꾸로 돌리는 것이에요!</b></p>

  <div class="easy-box"><strong>🧦 이렇게 생각해 봐요</strong>
    <p>아침에 <b>양말을 신고</b> 그다음 <b>신발을 신죠</b>. 집에 돌아와서 되돌릴 때는 <b>신발을 먼저 벗고</b> 그다음 양말을 벗어요.</p>
    <p>함수도 똑같아요. 기계 두 개를 차례로 거치는 것이 <b>합성</b>, 되돌리는 것이 <b>역함수</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 합성함수, 하나씩 따라 해 봐요</strong>
    <ol>
      <li>기계 $f$: 2를 더해요 ($f(x)=x+2$). 기계 $g$: 3배를 해요 ($g(x)=3x$).</li>
      <li>1을 넣고 $f$ 를 먼저: $1+2=3$.</li>
      <li>나온 3을 이어서 $g$ 에 넣어요: $3\times3=9$.</li>
      <li>이것을 $(g\circ f)(1)=9$ 라고 써요. <b>오른쪽에 쓴 $f$ 가 먼저</b> 일해요!</li>
    </ol>
    <p>예) 순서를 바꿔서 $g$ 먼저, 그다음 $f$: $1\to3\to5$. 그래서 $(f\circ g)(1)=5$. 순서가 바뀌면 답도 바뀌어요.</p>
  </div>

  <div class="easy-step"><strong>👣 역함수, 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$f(x)=2x+1$ 은 "2배 하고 1을 더하는" 기계예요. 3을 넣으면 7이 나와요.</li>
      <li>거꾸로 하려면 순서도 거꾸로! "1을 빼고 2로 나누기"예요.</li>
      <li>7에서 시작해요: $7-1=6$, $6\div2=3$. 처음 넣었던 3으로 돌아왔죠?</li>
      <li>이 거꾸로 기계를 <b>역함수</b> $f^{-1}$ 이라고 불러요. 그래서 $f^{-1}(7)=3$.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>합성함수</b>: 두 기계를 <b>이어 붙인</b> 큰 기계</li>
      <li><b>역함수</b>: 결과에서 처음 값으로 <b>되돌아가는</b> 기계</li>
      <li><b>$f^{-1}$ 의 $-1$</b>: 이건 "거꾸로"라는 표시예요. $\dfrac{1}{f}$ 이 아니에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$(g\circ f)(x)$ 는 <b>$f$ 먼저, $g$ 나중</b>이에요.</li>
      <li>역함수는 일대일대응(짝꿍이 딱 맞는 함수)일 때만 만들 수 있어요.</li>
      <li>$f(a)=b$ 이면 $f^{-1}(b)=a$ 예요. 갔던 길을 되돌아오는 거예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$f^{-1}(x)$ 는 "$f(x)$ 분의 1"이 아니에요. "거꾸로 가는 기계"라는 뜻의 기호일 뿐이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x+1,\ g(x)=2x$ 일 때 $(g\circ f)(3)$ 은?</summary><div class="easy-a">$f$ 먼저: $3+1=4$. 그다음 $g$: $2\times4=8$. <b>답 8</b></div></details>
    <details class="easy-q"><summary>② $f(x)=3x-5$ 일 때 $f^{-1}(7)$ 은?</summary><div class="easy-a">거꾸로 가면 "$f(x)=7$ 인 $x$"를 찾으면 돼요. $3x-5=7$, $3x=12$, $x=4$. <b>답 4</b></div></details>
  </div>
</div>`,

    /* 2. 유리함수 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>유리함수는 "분수 안에 $x$ 가 들어 있는 함수"예요!</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>피자 1판을 $x$ 명이 똑같이 나눠 먹으면 한 사람이 먹는 양은 $\dfrac{1}{x}$ 판이에요.</p>
    <p>1명이면 1판, 2명이면 반 판, 4명이면 $\dfrac14$ 판. <b>사람이 늘수록 한 사람 몫은 줄어요.</b> 그런데 아무리 사람이 많아도 몫이 0이 되지는 않아요. 조금이라도 있으니까요!</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=\dfrac{3}{x}$ 에서 $x$ 에 수를 넣어 봐요. $x=1$ 이면 $y=3$, $x=3$ 이면 $y=1$, $x=6$ 이면 $y=\dfrac12$.</li>
      <li>$x=0$ 은 넣을 수 없어요! 0으로 나눌 수는 없으니까요.</li>
      <li>그래서 그래프는 $x=0$ 인 곳(세로줄)과 $y=0$ 인 곳(가로줄)에 <b>가까이 다가가지만 닿지는 않아요</b>. 이 줄을 <b>점근선</b>이라고 불러요.</li>
      <li>이 그래프를 옆으로 $p$칸, 위로 $q$칸 옮기면 $y=\dfrac{3}{x-p}+q$ 가 돼요. 점근선도 같이 옮겨져서 <b>$x=p$, $y=q$</b> 가 돼요.</li>
    </ol>
    <p>예) $y=\dfrac{1}{x-1}+2$ 는 오른쪽으로 1, 위로 2 옮긴 것이에요. 점근선은 $x=1$ 과 $y=2$. ($x=2$ 이면 $y=1+2=3$, $x=3$ 이면 $y=\dfrac12+2$.)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>유리함수</b>: 분모에 $x$ 가 들어 있는 분수 모양의 함수</li>
      <li><b>점근선</b>: 그래프가 <b>끝없이 가까워지지만 절대 닿지 않는 선</b></li>
      <li><b>정의역에서 빠지는 값</b>: 분모가 0이 되는 $x$. 그 값은 넣을 수 없어요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$y=\dfrac{k}{x-p}+q$ 의 점근선은 $x=p$ 와 $y=q$ 예요.</li>
      <li>분모가 0이 되는 $x$ 는 쓸 수 없어요. 그리고 $y$ 는 $q$ 가 될 수 없어요.</li>
      <li>$k$ 가 양수이면 오른쪽 위와 왼쪽 아래, 음수이면 왼쪽 위와 오른쪽 아래에 그래프가 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=\dfrac{1}{x+3}$ 의 점근선은 $x=3$ 이 아니라 <b>$x=-3$</b> 이에요. 분모 $x+3$ 이 0이 되는 곳이니까 $x=-3$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=\dfrac{3}{x-2}+1$ 의 점근선은?</summary><div class="easy-a">분모가 0이 되는 곳은 $x=2$. 더해진 수는 1 이라서 $y=1$. <b>답 $x=2,\ y=1$</b></div></details>
    <details class="easy-q"><summary>② $y=\dfrac{k}{x-1}+2$ 가 점 $(3,\ 5)$ 를 지나면 $k$ 는?</summary><div class="easy-a">$x=3,\ y=5$ 를 넣어요. $5=\dfrac{k}{2}+2$ 이니까 $\dfrac k2=3$, $k=6$. <b>답 6</b></div></details>
  </div>
</div>`,

    /* 3. 무리함수 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>무리함수는 "루트($\sqrt{\ }$) 안에 $x$ 가 들어 있는 함수"예요!</b></p>

  <div class="easy-box"><strong>🌱 이렇게 생각해 봐요</strong>
    <p>$\sqrt{9}$ 는 "곱해서 9가 되는 수"예요. $3\times3=9$ 이니까 $\sqrt9=3$ 이죠.</p>
    <p>그런데 곱해서 <b>음수</b>가 되는 수는 (우리가 배우는 수 중에는) 없어요. 그래서 <b>루트 안은 0 이상</b>이어야 해요. 이게 무리함수에서 제일 중요한 약속이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=\sqrt{x}$ 에 수를 넣어 봐요. $x=0$ 이면 0, $x=1$ 이면 1, $x=4$ 이면 2, $x=9$ 이면 3.</li>
      <li>$x$ 가 음수이면 루트 안이 음수라서 안 돼요. 그래서 그래프는 $x=0$ 에서 <b>출발해서 오른쪽으로만</b> 뻗어요.</li>
      <li>$y=\sqrt{x-1}+2$ 는 오른쪽으로 1, 위로 2 옮긴 거예요. <b>출발점</b>이 $(1,\ 2)$ 가 돼요.</li>
      <li>확인: $x=1$ 이면 $y=0+2=2$, $x=2$ 이면 $y=1+2=3$, $x=5$ 이면 $y=2+2=4$.</li>
    </ol>
    <p>예) $\sqrt{-x+3}$ 은 루트 안이 0 이상이어야 하니까 $-x+3\ge0$, 즉 $x\le3$ 이에요. 이때는 <b>왼쪽으로</b> 뻗어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>무리함수</b>: 루트 안에 $x$ 가 들어 있는 함수</li>
      <li><b>정의역</b>: $x$ 로 넣을 수 있는 수. 루트 안이 0 이상이 되게 하는 수예요.</li>
      <li><b>시작점</b>: 그래프가 출발하는 점. 루트 안이 0이 되는 곳이에요.</li>
      <li><b>제곱</b>: 같은 수를 두 번 곱하는 것 ($3$ 의 제곱은 $3\times3=9$)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>루트 안은 <b>0 이상</b>이어야 해요.</li>
      <li>루트 안이 0이 되는 곳이 그래프의 <b>출발점</b>이에요.</li>
      <li>양변을 제곱해서 방정식을 풀었으면 <b>꼭 원래 식에 넣어서 확인</b>해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sqrt{x+3}=x-3$ 을 제곱해서 풀면 $x=1$ 과 $x=6$ 이 나와요. 그런데 $x=1$ 을 원래 식에 넣으면 왼쪽은 2, 오른쪽은 $-2$ 로 달라요. 가짜 답이에요! 진짜 답은 $x=6$ 하나예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=\sqrt{x-2}+1$ 의 시작점은?</summary><div class="easy-a">루트 안이 0이 되는 $x=2$. 그때 $y=0+1=1$. <b>답 $(2,\ 1)$</b></div></details>
    <details class="easy-q"><summary>② $y=\sqrt{x+a}-1$ 이 점 $(7,\ 2)$ 를 지나면 $a$ 는?</summary><div class="easy-a">$2=\sqrt{7+a}-1$ 이니까 $\sqrt{7+a}=3$. 3의 제곱은 9 이므로 $7+a=9$, $a=2$. <b>답 2</b></div></details>
  </div>
</div>`,

    /* 4. 일대일대응, 항등함수, 상수함수 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>함수를 "화살표가 어떻게 이어졌나"로 종류를 나눈 거예요!</b></p>

  <div class="easy-box"><strong>🪑 이렇게 생각해 봐요</strong>
    <p>교실에서 학생들이 의자에 앉는 모습을 떠올려 보세요. 학생이 $x$, 의자가 $y$ 예요.</p>
    <ul>
      <li>한 의자에 두 명이 앉지 않아요 → <b>일대일함수</b></li>
      <li>한 명씩 앉고 빈 의자도 하나도 없어요 → <b>일대일대응</b></li>
      <li>모두가 같은 의자 하나에만 앉아요 → <b>상수함수</b></li>
      <li>자기 이름이 붙은 자기 의자에 앉아요 → <b>항등함수</b></li>
    </ul>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>학생 3명 $\{1,2,3\}$ 과 의자 4개 $\{a,b,c,d\}$ 가 있어요. 1→a, 2→b, 3→d.</li>
      <li>한 의자에 두 명이 앉지 않았으니 <b>일대일함수</b>예요.</li>
      <li>그런데 의자 c가 비었어요. 그래서 <b>일대일대응은 아니에요</b>.</li>
      <li>학생 3명, 의자 3개로 바뀌고 1→2, 2→3 이면, 남은 의자는 1번뿐이니까 3→1 이 될 수밖에 없어요.</li>
    </ol>
    <p>예) $f(x)=(a-2)x+(b+1)$ 이 상수함수이면 $x$ 앞의 수가 0이어야 해요. 그래서 $a-2=0$, $a=2$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>일대일함수</b>: 서로 다른 $x$ 는 서로 다른 $y$ 로 가요 (겹치지 않아요)</li>
      <li><b>일대일대응</b>: 일대일이고 + 나오는 쪽에 <b>남는 것이 없어요</b></li>
      <li><b>항등함수</b>: $f(x)=x$, 그대로 나와요</li>
      <li><b>상수함수</b>: $f(x)=$ 어떤 정해진 수, 항상 같은 값이에요</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>일대일대응이면 일대일함수예요. 하지만 반대는 아닐 수 있어요.</li>
      <li>상수함수는 $f(x)=c$, 항등함수는 $f(x)=x$ 예요.</li>
      <li>학생이 의자보다 많으면 일대일함수는 만들 수 없어요 (겹쳐 앉아야 해요).</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$f(x)=x^2$ 은 $f(-1)=1$ 이고 $f(1)=1$ 이라서 서로 다른 수가 같은 값으로 가요. 그래서 일대일함수가 아니에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $X=\{1,2,3\}$ 에서 $X$ 로 가는 일대일대응 $f$ 가 $f(1)=2,\ f(2)=3$ 이면 $f(3)$ 은?</summary><div class="easy-a">2와 3은 이미 썼어요. 남은 수는 1 이에요. <b>답 1</b></div></details>
    <details class="easy-q"><summary>② $f(x)=x$ 이고 $f(5)$ 는 얼마일까요? 이 함수는 무슨 함수?</summary><div class="easy-a">넣은 수가 그대로 나오니까 $f(5)=5$ 예요. <b>답 5, 항등함수</b></div></details>
  </div>
</div>`,

    /* 5. 유리식의 계산 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>유리식 계산은 우리가 아는 분수 계산과 똑같아요!</b></p>

  <div class="easy-box"><strong>🍰 이렇게 생각해 봐요</strong>
    <p>$\dfrac{2}{4}$ 는 약분하면 $\dfrac12$ 이죠? 위아래를 똑같은 수 2로 나눈 거예요. 더할 때는 아래 수(분모)가 같아야 더할 수 있어요: $\dfrac14+\dfrac24=\dfrac34$.</p>
    <p>이 규칙은 분수 안에 $x$ 가 들어 있어도 <b>그대로</b> 써요. $x$ 는 그냥 "아직 모르는 수"일 뿐이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>약분</b>: $\dfrac{2x+4}{x+2}$ 에서 위를 묶어요. $2x+4=2(x+2)$.</li>
      <li>위아래에 똑같이 $(x+2)$ 가 있으니 지워요. 답은 $2$.</li>
      <li><b>더하기</b>: $\dfrac{x}{x+1}+\dfrac{1}{x+1}$ 은 분모가 같으니 위만 더해요. $\dfrac{x+1}{x+1}=1$.</li>
      <li><b>쪼개기</b>: $\dfrac{1}{x(x+1)}=\dfrac1x-\dfrac1{x+1}$. $x=1$ 로 확인해 봐요. 왼쪽은 $\dfrac12$, 오른쪽은 $1-\dfrac12=\dfrac12$. 같죠?</li>
    </ol>
    <p>예) 쪼개기를 이어서 더하면 가운데가 서로 지워져요. $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)=1-\dfrac13=\dfrac23$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>유리식</b>: 분수 모양의 식. 분모에 문자가 있을 수 있어요.</li>
      <li><b>약분</b>: 위아래를 같은 수(식)로 나눠서 간단하게 만드는 것</li>
      <li><b>통분</b>: 분모를 똑같이 맞추는 것</li>
      <li><b>인수분해</b>: 식을 곱하기 모양으로 묶는 것 ($2x+4=2(x+2)$)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>약분하기 전에 먼저 <b>곱하기 모양으로 묶어요</b>.</li>
      <li>더하거나 뺄 때는 <b>분모를 먼저 같게</b> 만들어요.</li>
      <li>분모가 0이 되는 수는 쓸 수 없어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\dfrac{x+2}{2}$ 에서 위아래의 2를 지워서 $x$ 라고 하면 안 돼요! 위에 있는 2는 <b>더해진 것</b>이라서 지울 수 없어요. 곱해진 것끼리만 지울 수 있어요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{3x+6}{x+2}$ 를 간단히 하면?</summary><div class="easy-a">위를 묶으면 $3(x+2)$. 위아래의 $(x+2)$ 를 지우면 3. <b>답 3</b></div></details>
    <details class="easy-q"><summary>② $\dfrac{2}{x}+\dfrac{3}{x}$ 는?</summary><div class="easy-a">분모가 같으니 위만 더해요. $2+3=5$. <b>답 $\dfrac5x$</b></div></details>
  </div>
</div>`,

    /* 6. 무리식의 계산과 분모의 유리화 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>루트가 들어간 식도 규칙만 알면 쉽게 계산돼요. 분모의 루트는 없애 주는 게 예의예요!</b></p>

  <div class="easy-box"><strong>📦 이렇게 생각해 봐요</strong>
    <p>$\sqrt2$ 를 "사과 한 상자"라고 생각해 보세요. 사과 한 상자 + 사과 두 상자 = 사과 세 상자예요. 그래서 $\sqrt2+2\sqrt2=3\sqrt2$.</p>
    <p>하지만 사과 상자와 귤 상자($\sqrt3$)는 다른 물건이라서 $\sqrt2+\sqrt3$ 는 합칠 수 없어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>곱하기</b>: $\sqrt2\times\sqrt3=\sqrt6$. 루트 안끼리 곱해요.</li>
      <li><b>꺼내기</b>: $\sqrt{12}=\sqrt{4\times3}=2\sqrt3$. 안에 제곱수(4)가 있으면 밖으로 꺼내요.</li>
      <li><b>분모 없애기</b>: $\dfrac{1}{\sqrt2}$ 는 분모의 루트가 불편해요. 위아래에 똑같이 $\sqrt2$ 를 곱해요.</li>
      <li>$\dfrac{1\times\sqrt2}{\sqrt2\times\sqrt2}=\dfrac{\sqrt2}{2}$. 분모가 2가 되었어요. 이것을 <b>유리화</b>라고 해요.</li>
    </ol>
    <p>예) $\dfrac{1}{\sqrt2+1}$ 은 위아래에 $(\sqrt2-1)$ 을 곱해요. 아래가 $(\sqrt2+1)(\sqrt2-1)=2-1=1$ 이라서 답은 $\sqrt2-1$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>무리식</b>: 루트 안에 문자가 있는 식</li>
      <li><b>유리화</b>: 분모에 있는 루트를 <b>없애는</b> 것</li>
      <li><b>켤레</b>: $\sqrt2+1$ 과 $\sqrt2-1$ 처럼 가운데 부호만 다른 짝꿍</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>루트 안은 0 이상이어야 해요.</li>
      <li>같은 루트끼리만 더하고 뺄 수 있어요.</li>
      <li>분모가 $\sqrt{\ }$ 이면 위아래에 같은 루트를 곱해요. 분모가 $\sqrt2+1$ 처럼 합이면 켤레를 곱해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sqrt2+\sqrt3$ 은 $\sqrt5$ 가 아니에요! 더할 때는 루트 안을 더하지 않아요. 곱할 때($\sqrt2\times\sqrt3=\sqrt6$)만 안에서 곱해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sqrt{18}$ 을 간단히 하면?</summary><div class="easy-a">$18=9\times2$ 이고 $\sqrt9=3$ 이에요. <b>답 $3\sqrt2$</b></div></details>
    <details class="easy-q"><summary>② $\dfrac{6}{\sqrt3}$ 을 유리화하면?</summary><div class="easy-a">위아래에 $\sqrt3$ 을 곱해요. $\dfrac{6\sqrt3}{3}=2\sqrt3$. <b>답 $2\sqrt3$</b></div></details>
  </div>
</div>`,

    /* 7. 그래프의 이동·대칭과 활용 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>그래프를 밀거나(이동) 거울에 비추면(대칭) 식이 어떻게 바뀌는지 배워요!</b></p>

  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>종이 위에 그린 그림을 오른쪽으로 2칸, 위로 1칸 <b>밀면</b> 모양은 그대로이고 위치만 바뀌어요. 거울에 비추면 <b>좌우나 위아래가 뒤집혀요</b>.</p>
    <p>그래프의 모든 점이 같은 만큼 움직이는 거예요. 그래서 점 하나만 따라가 봐도 식이 어떻게 변하는지 알 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>이동</b>: $y=x^2$ 의 꼭짓점은 $(0,0)$. 오른쪽으로 2, 위로 1 옮기면 꼭짓점이 $(2,1)$ 이 돼요.</li>
      <li>그래서 새 식은 $y=(x-2)^2+1$. $x$ 쪽은 옮긴 만큼 <b>빼고</b>, $y$ 쪽은 옮긴 만큼 <b>더해요</b>.</li>
      <li><b>대칭</b>: 점 $(2,3)$ 을 거울에 비춰 봐요.</li>
      <li>$x$ 축 거울: $(2,-3)$. $y$ 축 거울: $(-2,3)$. 원점: $(-2,-3)$. 직선 $y=x$ 거울: $x,y$ 자리를 맞바꿔서 $(3,2)$.</li>
    </ol>
    <p>예) 식으로는 $x$ 축 대칭은 $y$ 를 $-y$ 로, $y$ 축 대칭은 $x$ 를 $-x$ 로 바꿔요. $y=x^2$ 을 $x$ 축 대칭하면 $-y=x^2$, 즉 $y=-x^2$ (위로 볼록이 아래로 볼록으로 뒤집혀요).</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행이동</b>: 모양은 그대로 두고 <b>위치만 밀어서</b> 옮기는 것</li>
      <li><b>대칭이동</b>: 거울에 비춘 것처럼 <b>뒤집는</b> 것</li>
      <li><b>원점</b>: 좌표에서 $(0,0)$ 인 가운데 점</li>
      <li><b>$x$ 축, $y$ 축</b>: 가로줄과 세로줄</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>오른쪽으로 $p$, 위로 $q$ 옮기면 $x$ 대신 $x-p$, $y$ 대신 $y-q$ 를 넣어요.</li>
      <li>$x$ 축 거울은 $y$ 의 부호, $y$ 축 거울은 $x$ 의 부호, 원점 거울은 둘 다 바꿔요.</li>
      <li>$y=x$ 거울은 $x$ 와 $y$ 를 맞바꿔요 (역함수 그래프와 같아요).</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>오른쪽으로 2칸 옮기는데 식은 $(x-2)$ 예요. 더하기가 아니라 <b>빼기</b>예요! 앞에서 본 꼭짓점이 $(2,1)$ 이 되는 것을 떠올리면 안 헷갈려요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 점 $(1,4)$ 를 $y$ 축 거울에 비춘 점은?</summary><div class="easy-a">$x$ 의 부호만 바뀌어요. <b>답 $(-1,\ 4)$</b></div></details>
    <details class="easy-q"><summary>② $y=\dfrac2x$ 를 오른쪽으로 3, 위로 $-1$ 옮긴 식은? ($-1$ 은 아래로 1칸)</summary><div class="easy-a">$x$ 대신 $x-3$, $y$ 대신 $y+1$ 을 넣어요. $y+1=\dfrac{2}{x-3}$, 즉 $y=\dfrac{2}{x-3}-1$. <b>답 $y=\dfrac{2}{x-3}-1$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['geometry'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 점 사이의 길이는 "가로로 몇 칸, 세로로 몇 칸"을 센 뒤 직각삼각형으로 바꿔서 구해요!</b></p>

  <div class="easy-box"><strong>🗺️ 이렇게 생각해 봐요</strong>
    <p>바둑판 같은 지도에서 우리 집에서 학교까지 가는 길을 떠올려 보세요. 가로로 3칸, 세로로 4칸 가야 한다면, 날아서 곧장 가는 길의 길이는 얼마일까요?</p>
    <p>가로 3칸, 세로 4칸을 두 변으로 하는 <b>직각삼각형</b>을 그리면 곧장 가는 길이 가장 긴 변이 돼요. 이 길이는 $3\times3+4\times4=25$ 인데, 어떤 수를 두 번 곱해서 25가 되는 수는 $5$ 예요. 그래서 길이는 <b>5칸</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 점의 <b>가로 차</b>를 구해요. (큰 수에서 작은 수를 빼요)</li>
      <li>두 점의 <b>세로 차</b>를 구해요.</li>
      <li>가로 차를 두 번 곱하고, 세로 차를 두 번 곱해서 더해요.</li>
      <li>더한 수를 "두 번 곱해서 만들어지는 수"로 되돌려요. (루트 $\sqrt{\ \ }$ 예요)</li>
    </ol>
    <p>예) $\mathrm{A}(1,2)$ 와 $\mathrm{B}(4,6)$: 가로 차 $4-1=3$, 세로 차 $6-2=4$ → $9+16=25$ → 길이 $\sqrt{25}=5$.</p>
    <p><b>가운데 점(중점)</b>은 더 쉬워요. 두 점의 가로 값을 더해서 2로 나누고, 세로 값도 더해서 2로 나누면 돼요. $(2,4)$ 와 $(8,10)$ 의 가운데는 $\left(\dfrac{2+8}{2},\dfrac{4+10}{2}\right)=(5,7)$.</p>
    <p><b>1대 2로 나누는 점</b>은 어떻게 찾을까요? 수직선에서 0부터 9까지 가는 길을 $1:2$ 로 나누면 전체 9의 $\dfrac13$ 인 3만큼 간 곳이에요. 좌표에서는 가로, 세로를 따로따로 이렇게 하면 돼요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>중점</b>: 선분의 딱 한가운데 점이에요.</li>
      <li><b>내분점</b>: 선분 <b>위에서</b> 정해진 비율로 나누는 점이에요. (케이크를 $1:2$ 로 자르는 것과 비슷해요)</li>
      <li><b>외분점</b>: 선분을 <b>밖으로 늘려서</b> 정해진 비율이 되는 점이에요.</li>
      <li><b>무게중심</b>: 삼각형 종이를 손가락 하나로 받쳤을 때 균형이 딱 잡히는 곳이에요. 세 꼭짓점의 가로 값의 평균, 세로 값의 평균이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>거리 = (가로 차)를 두 번 곱한 수 + (세로 차)를 두 번 곱한 수, 그 합에 루트.</li>
      <li>중점은 평균(2로 나누기), 무게중심은 세 점의 평균(3으로 나누기)이에요.</li>
      <li>가로 3, 세로 4이면 거리는 5예요. 이런 짝(3,4,5)을 알아 두면 편해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>중점은 <b>2로</b>, 삼각형 무게중심은 <b>3으로</b> 나눠요. 그리고 거리를 구할 때 마지막에 루트를 빼먹지 마세요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 점 $(0,0)$ 과 $(6,8)$ 사이의 거리는?</summary><div class="easy-a">가로 차 6, 세로 차 8이에요. $36+64=100$ 이고 $\sqrt{100}=10$ 이에요. <b>답: 10</b></div></details>
    <details class="easy-q"><summary>② 두 점 $(2,4)$ 와 $(8,10)$ 의 가운데 점은?</summary><div class="easy-a">가로: $(2+8)\div2=5$, 세로: $(4+10)\div2=7$ 이에요. <b>답: $(5,7)$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>직선은 "얼마나 기울어졌나(기울기)"와 "어디를 지나나" 이 두 가지만 알면 그릴 수 있어요!</b></p>

  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>산길을 올라간다고 생각해 보세요. 옆으로 1칸 갈 때 위로 2칸 올라가는 길이 있다면 꽤 가파르죠? 이 가파른 정도를 <b>기울기</b>라고 해요. 이 길의 기울기는 $2$ 예요.</p>
    <p>내려가는 길은 기울기가 <b>음수</b>예요. 평평한 길은 기울기가 $0$ 이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>기울기 = (위로 올라간 칸 수) ÷ (옆으로 간 칸 수)</li>
      <li>두 점 $(1,1)$ 과 $(3,5)$: 옆으로 2칸, 위로 4칸이니 기울기는 $4\div2=2$ 예요.</li>
      <li>점 $(1,1)$ 에서 출발해서 옆으로 $x-1$ 칸 가면 위로 $2\times(x-1)$ 칸 올라가요. 그래서 $y-1=2(x-1)$, 정리하면 $y=2x-1$ 이에요.</li>
      <li>확인: $x=3$ 을 넣으면 $y=2\times3-1=5$. 두 번째 점이 맞아요!</li>
    </ol>
  </div>

  <div class="easy-box"><strong>🚂 두 직선 사이의 관계</strong>
    <p><b>평행</b>은 기차 레일처럼 영원히 만나지 않는 두 선이에요. 기울기가 <b>같아요</b>.</p>
    <p><b>수직</b>은 십자가처럼 직각으로 만나는 두 선이에요. 기울기를 곱하면 $-1$ 이 돼요. 기울기가 $2$ 이면 수직인 직선의 기울기는 $-\dfrac12$ 이에요. ($2\times(-\tfrac12)=-1$)</p>
    <p><b>점과 직선 사이의 거리</b>는 점에서 직선까지 가장 짧게 곧게 내려가는 길이예요. 직선이 $ax+by+c=0$ 이고 점이 $(x_1,y_1)$ 이면
    $$d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}$$
    이에요. 예) 원점 $(0,0)$ 에서 $3x+4y-10=0$ 까지: $\dfrac{|-10|}{\sqrt{9+16}}=\dfrac{10}{5}=2$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>기울기</b>: 옆으로 1칸 갈 때 위로 얼마나 올라가는지예요.</li>
      <li><b>절편</b>: 직선이 축과 만나는 곳이에요. $y$ 절편은 $y$ 축과 만나는 높이예요.</li>
      <li><b>절댓값 $|\ \ |$</b>: 부호를 떼고 크기만 보는 거예요. $|-6|=6$.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>평행하면 기울기가 같아요.</li>
      <li>수직이면 기울기의 곱이 $-1$ 이에요.</li>
      <li>점과 직선의 거리 공식은 직선을 <b>$=0$ 꼴</b>로 바꾼 다음에 써요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>수직인 직선의 기울기는 부호만 바꾸는 게 아니에요! <b>뒤집고(역수) 부호도 바꿔요.</b> $2$ 의 수직 기울기는 $-2$ 가 아니라 $-\dfrac12$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 점 $(1,2)$ 와 $(3,8)$ 을 지나는 직선의 기울기는?</summary><div class="easy-a">옆으로 $3-1=2$ 칸, 위로 $8-2=6$ 칸이에요. $6\div2=3$ 이에요. <b>답: 3</b></div></details>
    <details class="easy-q"><summary>② 기울기가 $4$ 인 직선과 수직인 직선의 기울기는?</summary><div class="easy-a">$4\times(\ \ )=-1$ 이 되는 수를 찾아요. 답은 $-\dfrac14$ 이에요. <b>답: $-\dfrac14$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>원은 "한 점(중심)에서 똑같은 거리에 있는 점들"을 전부 모은 거예요!</b></p>

  <div class="easy-box"><strong>🎡 이렇게 생각해 봐요</strong>
    <p>운동장 한가운데에 기둥을 세우고, 길이가 5미터인 줄을 묶어요. 줄을 팽팽하게 잡고 한 바퀴 돌면 발자국이 동그라미를 그려요. 이 동그라미가 바로 <b>원</b>이에요.</p>
    <p>기둥이 <b>중심</b>, 줄의 길이가 <b>반지름</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>중심이 $(2,3)$, 반지름이 $5$ 인 원을 생각해요.</li>
      <li>원 위의 점 $(x,y)$ 는 중심에서 거리가 5예요. 가로 차는 $x-2$, 세로 차는 $y-3$ 이에요.</li>
      <li>거리가 5라는 건 (가로 차)를 두 번 곱한 수 + (세로 차)를 두 번 곱한 수 $=5\times5=25$ 라는 뜻이에요.</li>
      <li>그래서 원의 식은 <b>$(x-2)^2+(y-3)^2=25$</b> 예요.</li>
    </ol>
    <p>확인: 점 $(5,7)$ 은 가로 차 3, 세로 차 4이니 $9+16=25$ 예요. 이 점은 원 위에 있어요!</p>
    <p>한 가지 더! 오른쪽이 25인 건 반지름 5를 <b>두 번 곱한 수</b>이기 때문이에요. 반지름이 $r$ 이면 오른쪽은 $r^2$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>중심</b>: 원의 한가운데 점이에요.</li>
      <li><b>반지름</b>: 중심에서 원 위의 점까지 거리예요.</li>
      <li><b>접한다</b>: 원과 직선이 딱 한 점에서 살짝 닿는 거예요. 공이 바닥에 닿는 것처럼요.</li>
      <li><b>표준형</b>: 중심과 반지름이 바로 보이게 쓴 식이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>원의 식: $(x-a)^2+(y-b)^2=r^2$ → 중심 $(a,b)$, 반지름 $r$.</li>
      <li>$x-a$ 에서 $a$ 가 중심의 가로 값이에요. 식에 $+$ 가 보이면 중심은 $-$ 로 읽어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(x+1)^2$ 는 $(x-(-1))^2$ 이니까 중심의 가로 값은 $+1$ 이 아니라 <b>$-1$</b> 이에요. 그리고 식의 오른쪽 수는 반지름이 아니라 <b>반지름을 두 번 곱한 수</b>예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 중심이 $(1,-2)$ 이고 반지름이 $3$ 인 원의 식은?</summary><div class="easy-a">$y-(-2)=y+2$ 이고 $3\times3=9$ 이에요. <b>답: $(x-1)^2+(y+2)^2=9$</b></div></details>
    <details class="easy-q"><summary>② $(x+3)^2+(y-4)^2=16$ 의 중심과 반지름은?</summary><div class="easy-a">$x+3=x-(-3)$ 이니 중심은 $(-3,4)$ 이고, $16=4\times4$ 이니 반지름은 4예요. <b>답: 중심 $(-3,4)$, 반지름 $4$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>도형을 "밀거나(평행이동)" "뒤집는(대칭이동)" 것을 좌표로 말하는 방법이에요!</b></p>

  <div class="easy-box"><strong>🪑 이렇게 생각해 봐요</strong>
    <p><b>평행이동</b>은 책상 위의 책을 그냥 쓱 밀어서 옮기는 거예요. 모양은 그대로, 자리만 바뀌어요.</p>
    <p><b>대칭이동</b>은 거울에 비춘 모습이에요. 모양은 같지만 좌우나 위아래가 뒤집혀요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (점의 이동)</strong>
    <ol>
      <li>점 $(2,1)$ 을 오른쪽으로 3, 위로 2 밀어요. → $(2+3,\ 1+2)=(5,3)$</li>
      <li><b>$x$ 축 거울</b>(가로선 거울)에 비추면 위아래가 바뀌어요. $y$ 값의 부호만 바뀌어요. → $(2,-1)$</li>
      <li><b>$y$ 축 거울</b>(세로선 거울)에 비추면 좌우가 바뀌어요. $x$ 값의 부호만 바뀌어요. → $(-2,1)$</li>
      <li><b>원점</b>을 기준으로 한 바퀴 반(뒤집기)이면 둘 다 부호가 바뀌어요. → $(-2,-1)$</li>
      <li><b>직선 $y=x$ 거울</b>이면 가로 값과 세로 값이 서로 자리를 바꿔요. → $(1,2)$</li>
    </ol>
  </div>

  <div class="easy-box"><strong>📐 식은 어떻게 바뀔까요?</strong>
    <p>직선 $y=2x$ 를 오른쪽으로 1칸 밀어 볼게요. 새 직선 위의 점 $(x,y)$ 는 원래 $(x-1,\ y)$ 자리에서 온 점이에요. 그래서 원래 식에 $x$ 대신 $x-1$ 을 넣어요. → $y=2(x-1)=2x-2$.</p>
    <p>점은 $+$ 로 가는데 식에서는 $-$ 가 되어서 이상해 보이지만, "원래 어디서 왔나?"를 거꾸로 생각하기 때문이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행이동</b>: 모양과 크기는 그대로 두고 쭉 미는 것.</li>
      <li><b>대칭이동</b>: 어떤 선이나 점을 기준으로 거울처럼 뒤집는 것.</li>
      <li><b>$x$ 축 대칭</b>: 가로 축(땅바닥)을 거울로 삼는 것.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$x$ 축 대칭 → $y$ 부호만 바뀜. $y$ 축 대칭 → $x$ 부호만 바뀜.</li>
      <li>원점 대칭 → 둘 다 바뀜. $y=x$ 대칭 → 자리 바꿈.</li>
      <li>평행이동에서 식은 $x$ 대신 $x-m$, $y$ 대신 $y-n$ 이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=x$ 거울은 값을 <b>서로 바꾸는 것</b>이에요. 부호를 바꾸는 게 아니에요. 점 $(2,1)$ 은 $(1,2)$ 가 돼요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 점 $(3,-4)$ 를 $x$ 축에 대해 대칭이동하면?</summary><div class="easy-a">$y$ 값의 부호만 바꿔요. $-4$ 가 $4$ 가 돼요. <b>답: $(3,4)$</b></div></details>
    <details class="easy-q"><summary>② 점 $(1,5)$ 를 왼쪽으로 2, 아래로 3 옮기면?</summary><div class="easy-a">왼쪽은 $x$ 에서 빼고 아래는 $y$ 에서 빼요. $(1-2,\ 5-3)=(-1,2)$ 예요. <b>답: $(-1,2)$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>평행한 두 직선 사이의 거리는 "기찻길 레일 사이의 폭"이에요. 한쪽 레일 위의 점에서 다른 쪽 레일까지만 재면 돼요!</b></p>

  <div class="easy-box"><strong>🚂 이렇게 생각해 봐요</strong>
    <p>기찻길의 두 레일은 항상 같은 간격이죠? 그 간격이 두 평행선 사이의 거리예요.</p>
    <p>그리고 아주 많은 직선이 <b>한 점</b>에서 만나는 모양을 상상해 보세요. 자전거 바퀴의 살처럼요. 이 살들을 한꺼번에 표현하는 방법도 배워요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 직선 $3x+4y-5=0$ 과 $3x+4y+10=0$ 을 봐요. $x$ 와 $y$ 앞의 수가 같으니까 평행해요.</li>
      <li>뒤에 붙은 수(상수)만 달라요. $-5$ 와 $+10$.</li>
      <li>두 수의 차는 $|-5-10|=15$ 예요.</li>
      <li>$\sqrt{3\times3+4\times4}=\sqrt{25}=5$ 로 나눠요.</li>
      <li>거리는 $15\div5=3$ 이에요.</li>
    </ol>
    <p>식으로 쓰면 $d=\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$ 예요. 단, <b>$x,y$ 앞의 수를 똑같이 만든 다음에</b> 써야 해요.</p>
  </div>

  <div class="easy-box"><strong>🛞 자전거 바퀴살 (교점을 지나는 직선)</strong>
    <p>두 직선 $x+y-3=0$ 과 $2x-y=0$ 이 만나는 점이 $(1,2)$ 예요. (두 식에 넣어 보면 둘 다 $0$ 이에요.)</p>
    <p>이 점을 지나는 직선은 $(x+y-3)+k(2x-y)=0$ 으로 한꺼번에 쓸 수 있어요. $k$ 에 어떤 수를 넣든 $(1,2)$ 를 지나요. 두 식이 각각 $0$ 이라서 $0+k\times0=0$ 이 되니까요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행선</b>: 영원히 만나지 않는 두 직선.</li>
      <li><b>교점</b>: 두 직선이 만나는 점.</li>
      <li><b>상수항</b>: 문자가 없이 숫자만 있는 부분이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>평행선 사이의 거리 = 상수항 차의 절댓값 ÷ $\sqrt{(x\text{ 앞의 수})^2+(y\text{ 앞의 수})^2}$ 예요.</li>
      <li>교점을 지나는 직선은 "(식 1) + $k$ (식 2) $=0$" 이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x-2y+3=0$ 과 $2x-4y-14=0$ 처럼 $x,y$ 앞의 수가 다르면 그대로 쓰면 안 돼요. 뒤의 식을 $2$ 로 나누어 $x-2y-7=0$ 으로 먼저 맞춰요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 직선 $3x+4y+1=0$, $3x+4y-9=0$ 사이의 거리는?</summary><div class="easy-a">상수항 차 $|1-(-9)|=10$, 그리고 $\sqrt{9+16}=5$ 예요. $10\div5=2$. <b>답: 2</b></div></details>
    <details class="easy-q"><summary>② 두 직선 $x+y-3=0$, $2x-y=0$ 의 교점 $(1,2)$ 와 점 $(0,1)$ 을 지나는 직선의 기울기는?</summary><div class="easy-a">옆으로 $1-0=1$ 칸, 위로 $2-1=1$ 칸이니 기울기는 $1$ 이에요. 직선은 $y=x+1$ 이에요. <b>답: 1</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>원과 직선이 만나는지는 "중심에서 직선까지의 거리"를 "반지름"과 비교하면 알 수 있어요!</b></p>

  <div class="easy-box"><strong>🏀 이렇게 생각해 봐요</strong>
    <p>공(원)이 있고 막대기(직선)가 있어요. 막대기가 공의 한가운데에서 멀수록 공에서 멀어지겠죠?</p>
    <ul>
      <li>중심에서 막대기까지 거리가 반지름보다 <b>작으면</b> → 막대기가 공을 뚫고 지나가요. (2점에서 만나요)</li>
      <li>거리가 반지름과 <b>같으면</b> → 막대기가 공에 살짝 닿아요. (<b>접해요</b>, 1점)</li>
      <li>거리가 반지름보다 <b>크면</b> → 막대기가 공에서 떨어져 있어요. (안 만나요)</li>
    </ul>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>원 $x^2+y^2=25$ 는 중심이 원점이고 반지름이 5예요.</li>
      <li>직선 $y=3$: 중심(원점)에서 이 직선까지 거리는 $3$. $3\lt5$ 이니까 <b>두 점에서 만나요</b>. (실제로 $(4,3)$, $(-4,3)$)</li>
      <li>직선 $y=5$: 거리 $5$. 반지름과 같으니 <b>접해요</b>.</li>
      <li>직선 $y=7$: 거리 $7$. $7\gt5$ 이니까 <b>만나지 않아요</b>.</li>
    </ol>
    <p><b>접선(닿는 직선)</b> 만들기: 원 $x^2+y^2=25$ 위의 점 $(3,4)$ 에서의 접선은 식에서 $x^2$ 를 $3\cdot x$ 로, $y^2$ 를 $4\cdot y$ 로 바꾸면 돼요. → $3x+4y=25$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>접선</b>: 원에 딱 한 점에서 닿는 직선.</li>
      <li><b>접점</b>: 접선이 원에 닿는 그 점.</li>
      <li><b>위치 관계</b>: 두 도형이 서로 어디에 놓여 있는지(만나는지, 떨어졌는지).</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>(중심에서 직선까지 거리) $\lt$ 반지름 → 두 점에서 만나요.</li>
      <li>같으면 접해요. 크면 안 만나요.</li>
      <li>접선은 접점에서 중심으로 그은 선과 <b>직각</b>이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"거리가 작을수록 더 많이 겹친다"라고 생각하면 돼요. 거리가 <b>크면 떨어져 있어요</b>. 방향이 헷갈리면 막대기를 공 쪽으로 가져오는 그림을 그려 보세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 원 $x^2+y^2=9$ 와 직선 $y=4$ 는 만날까요?</summary><div class="easy-a">원의 반지름은 3이고, 중심에서 직선까지 거리는 4예요. $4\gt3$ 이니 <b>만나지 않아요.</b></div></details>
    <details class="easy-q"><summary>② 원 $x^2+y^2=25$ 위의 점 $(0,5)$ 에서의 접선은?</summary><div class="easy-a">$0\cdot x+5\cdot y=25$ 이니 $5y=25$, 즉 $y=5$ 예요. <b>답: $y=5$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 원의 관계는 "두 중심 사이의 거리"를 "두 반지름의 합이나 차"와 비교해서 알아요!</b></p>

  <div class="easy-box"><strong>🥯 이렇게 생각해 봐요</strong>
    <p>동전 두 개를 책상 위에 놓았다고 생각해 보세요. 동전을 멀리 놓으면 떨어져 있고, 가까이 가져오면 닿고, 더 가져오면 겹치죠.</p>
    <p>한 동전을 다른 동전 위에 올려 놓을 수도 있어요. 작은 동전이 큰 동전 안에 쏙 들어가는 경우예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 반지름이 $3$ 과 $2$ 라고 해요. 합은 $5$, 차는 $1$ 이에요.</li>
      <li>중심 사이의 거리 $d$ 가 $7$ → 합보다 커서 <b>멀리 떨어져 있어요</b>. (만나지 않아요)</li>
      <li>$d=5$ → 합과 같아서 <b>밖에서 닿아요</b>. (외접, 1점)</li>
      <li>$d=4$ → 차와 합 사이라서 <b>두 점에서 만나요</b>. (겹쳐요)</li>
      <li>$d=1$ → 차와 같아서 <b>안에서 닿아요</b>. (내접, 1점)</li>
      <li>$d=0.5$ → 차보다 작아서 <b>한 원이 다른 원 안에 쏙 들어가요</b>.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>외접</b>: 두 원이 밖에서 한 점으로 닿는 것.</li>
      <li><b>내접</b>: 작은 원이 큰 원 안에서 한 점으로 닿는 것.</li>
      <li><b>공통 접선</b>: 두 원에 동시에 닿는 직선.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$d\gt r_1+r_2$: 떨어져 있어요 (공통 접선 4개).</li>
      <li>$d=r_1+r_2$: 외접 (공통 접선 3개).</li>
      <li>$|r_1-r_2|\lt d\lt r_1+r_2$: 두 점에서 만나요 (공통 접선 2개).</li>
      <li>$d=|r_1-r_2|$: 내접 (공통 접선 1개).</li>
      <li>$d\lt|r_1-r_2|$: 안에 쏙 들어가요 (공통 접선 0개).</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$d$ 는 두 원의 <b>중심 사이</b> 거리예요. 두 원 사이의 틈이 아니에요! 그리고 외접은 "합", 내접은 "차"와 같을 때예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 반지름이 $4$ 와 $1$ 인 두 원의 중심 사이 거리가 $5$ 이면?</summary><div class="easy-a">반지름의 합이 $4+1=5$ 이고 거리와 같아요. <b>답: 밖에서 닿아요(외접)</b></div></details>
    <details class="easy-q"><summary>② 반지름이 $5$ 와 $2$ 인 두 원의 중심 사이 거리가 $3$ 이면?</summary><div class="easy-a">반지름의 차가 $5-2=3$ 이고 거리와 같아요. <b>답: 안에서 닿아요(내접)</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"직선의 위쪽", "원의 안쪽"처럼 좌표평면에서 어떤 구역을 색칠하는 방법이에요!</b></p>

  <div class="easy-box"><strong>🎨 이렇게 생각해 봐요</strong>
    <p>운동장에 하얀 선을 하나 그으면 운동장이 두 구역으로 나뉘어요. 선 위쪽 구역과 아래쪽 구역이에요. 둥근 선을 그으면 원의 안쪽과 바깥쪽으로 나뉘죠.</p>
    <p>부등식은 "이쪽 구역에 있는 점들만 골라 줘"라는 말이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>부등식을 등호($=$)로 바꾼 선을 그려요. 예) $y\gt x+1$ → 직선 $y=x+1$.</li>
      <li>선 아닌 점 하나를 골라요. 원점 $(0,0)$ 이 편해요.</li>
      <li>그 점을 부등식에 넣어 봐요. $0\gt0+1$, 즉 $0\gt1$ 은 거짓이에요.</li>
      <li>거짓이면 그 점이 있는 쪽이 <b>아니에요</b>. 그러니 반대쪽(직선의 위쪽)을 색칠해요.</li>
      <li>$\gt$ 이면 선은 점선(빼요), $\ge$ 이면 실선(포함)으로 그려요.</li>
    </ol>
    <p>원도 같아요. $x^2+y^2\le4$ 에 $(0,0)$ 을 넣으면 $0\le4$ 로 참이니 원의 <b>안쪽(선 포함)</b>이에요. $(1,1)$ 은 $1+1=2\le4$ 라서 안에 들어가요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>영역</b>: 좌표평면에서 조건을 만족하는 점들이 모인 구역.</li>
      <li><b>경계선</b>: 구역을 나누는 선(직선이나 원).</li>
      <li><b>대입</b>: 문자 자리에 숫자를 넣어 보는 것.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>경계선을 먼저 그리고, 점 하나를 넣어 참·거짓을 봐요.</li>
      <li>참이면 그 점이 있는 쪽, 거짓이면 반대쪽이에요.</li>
      <li>등호가 없으면 점선, 있으면 실선이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>경계선 위에 있는 점은 시험 점으로 쓰면 안 돼요. 그리고 직선 위에 원점이 있으면 다른 점(예: $(1,0)$)을 골라야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 원점 $(0,0)$ 은 $y\gt x+1$ 의 영역에 들어갈까요?</summary><div class="easy-a">$0\gt0+1$, 즉 $0\gt1$ 은 거짓이에요. <b>답: 들어가지 않아요</b></div></details>
    <details class="easy-q"><summary>② 점 $(1,1)$ 은 $x^2+y^2\le4$ 의 영역에 들어갈까요?</summary><div class="easy-a">$1+1=2$ 이고 $2\le4$ 는 참이에요. <b>답: 들어가요</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['logic'] = [
    /* 0. 집합의 연산 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>집합은 "모임"이에요. 두 모임을 합치거나, 겹치는 곳만 보거나, 한쪽만 남기는 방법이 있어요!</b></p>

  <div class="easy-box"><strong>🍦 이렇게 생각해 봐요</strong>
    <p>우리 반에서 <b>딸기우유를 좋아하는 친구들</b> 모임을 A, <b>초코우유를 좋아하는 친구들</b> 모임을 B라고 해요.</p>
    <p>두 모임을 모두 모으면 "둘 중 하나라도 좋아하는 친구들"이에요. 이게 <b>합집합</b>이에요. 둘 다 좋아하는 친구는 두 모임에 모두 있지만, 사람은 <b>한 명</b>이니까 한 번만 세요.</p>
    <p>"둘 다 좋아하는 친구들"만 모으면 <b>교집합</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>A = {1, 2, 3}, B = {3, 4}라고 해요. (중괄호 안에 모임의 구성원을 적어요.)</li>
      <li><b>합집합</b>(둘을 합치기): 1, 2, 3, 4. 3은 한 번만 적어요. → {1, 2, 3, 4}</li>
      <li><b>교집합</b>(겹치는 것): 두 모임에 모두 있는 것은 3 하나예요. → {3}</li>
      <li><b>차집합</b>(A에서 B와 겹치는 것을 빼기): A에서 3을 빼요. → {1, 2}</li>
    </ol>
    <p>예) 합쳤을 때 몇 명일까요? A가 3명, B가 2명이니까 3 + 2 = 5명일 것 같지만, 3이 두 번 세어졌어요. 그래서 <b>겹친 1명을 한 번 빼요.</b> 5 − 1 = 4명이에요. 위의 {1, 2, 3, 4}와 같지요?</p>
    <p>식으로 쓰면 $n(A\cup B)=n(A)+n(B)-n(A\cap B)$ 예요. 여기서 $n(A)$는 A에 있는 것의 개수예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>집합</b>: 기준이 분명한 모임.</li>
      <li><b>원소</b>: 모임의 구성원 하나하나.</li>
      <li><b>합집합 $A\cup B$</b>: 둘 중 하나라도 들어 있는 것을 모두 모은 모임.</li>
      <li><b>교집합 $A\cap B$</b>: 둘 다에 들어 있는 것만 모은 모임.</li>
      <li><b>차집합 $A-B$</b>: A에는 있고 B에는 없는 것.</li>
      <li><b>전체집합 $U$</b>: 지금 이야기하는 모든 것이 들어 있는 가장 큰 모임. (우리 반 전체 같은 것이에요.)</li>
      <li><b>여집합 $A^c$</b>: 전체에서 A만 빼고 남은 것.</li>
      <li><b>서로소</b>: 겹치는 것이 하나도 없는 두 모임.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>합집합은 "또는", 교집합은 "그리고(둘 다)"예요.</li>
      <li>합친 개수는 두 개수를 더하고, 겹친 것을 한 번 빼요.</li>
      <li>같은 것은 모임 안에 한 번만 적어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$A-B$와 $B-A$는 달라요! A = {1, 2, 3}, B = {3, 4}이면 $A-B$ = {1, 2}이고, $B-A$ = {4}예요. "앞에서 뒤를 뺀다"라고 기억해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① A = {1, 2, 3, 4}, B = {3, 4, 5}일 때 합집합과 교집합은?</summary><div class="easy-a">합집합은 모두 모으면 {1, 2, 3, 4, 5}, 교집합은 겹치는 3, 4이므로 {3, 4}예요. <b>답: {1, 2, 3, 4, 5}, {3, 4}</b></div></details>
    <details class="easy-q"><summary>② 반 학생 20명 중 달리기를 좋아하는 학생이 12명, 수영을 좋아하는 학생이 10명, 둘 다 좋아하는 학생이 5명이에요. 둘 중 하나라도 좋아하는 학생은 몇 명일까요?</summary><div class="easy-a">12 + 10 = 22에서 겹친 5명을 한 번 빼요. 22 − 5 = 17. <b>답: 17명</b></div></details>
  </div>
</div>`,

    /* 1. 부분집합의 개수 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>부분집합은 "모임에서 일부를 뽑은 작은 모임"이고, 구성원이 하나 늘 때마다 뽑는 방법이 2배가 돼요!</b></p>

  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>가방에 <b>연필, 지우개</b> 두 가지가 있어요. 오늘 학교에 무엇을 가져갈지 정해 봐요. 물건마다 "가져간다 / 안 가져간다" 두 가지뿐이에요.</p>
    <p>그래서 고르는 방법을 모두 적어 보면 이렇게 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>물건이 연필(a), 지우개(b)일 때: 아무것도 안 가져감, a만, b만, a와 b 모두. → <b>4가지</b></li>
      <li>하나 더 늘어서 풀(c)이 생기면, 위의 4가지 각각에 대해 "풀도 가져간다 / 안 가져간다"가 있어요. → 4 × 2 = <b>8가지</b></li>
      <li>또 하나 늘면 8 × 2 = 16가지가 돼요.</li>
      <li>그러니까 물건이 1개면 2가지, 2개면 4가지, 3개면 8가지, 4개면 16가지예요. 이것을 $2$를 물건 개수만큼 곱한 수, 즉 $2^n$이라고 써요.</li>
    </ol>
    <p>예) {1, 2, 3, 4}의 부분집합은 몇 개일까요? 원소가 4개이니까 2 × 2 × 2 × 2 = <b>16개</b>예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부분집합</b>: 모임에서 몇 개를 뽑아 만든 작은 모임. (전부 뽑아도, 하나도 안 뽑아도 돼요.)</li>
      <li><b>공집합 $\varnothing$</b>: 아무것도 없는 빈 모임. 빈 가방도 가방인 것과 같아요.</li>
      <li><b>진부분집합</b>: 자기 자신은 빼고 센 부분집합.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>원소가 $n$개이면 부분집합은 $2^n$개예요.</li>
      <li>진부분집합은 자기 자신을 빼니까 $2^n-1$개예요.</li>
      <li>"꼭 넣기", "꼭 빼기"로 정해진 원소는 선택할 수 없으니까 그만큼 2를 덜 곱해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>빈 모임(공집합)도 부분집합이에요. 개수를 셀 때 빼먹지 마요! 원소가 하나도 없는 것이니까 "1가지(아무것도 안 고르기)"로 세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① {1, 2, 3}의 부분집합은 모두 몇 개일까요?</summary><div class="easy-a">원소가 3개이니까 2 × 2 × 2 = 8. <b>답: 8개</b></div></details>
    <details class="easy-q"><summary>② {1, 2, 3, 4, 5}의 부분집합 중에서 1은 꼭 들어가고 5는 꼭 들어가지 않는 것은 몇 개일까요?</summary><div class="easy-a">1과 5는 정해졌어요. 남은 2, 3, 4는 자유라서 2 × 2 × 2 = 8. <b>답: 8개</b></div></details>
  </div>
</div>`,

    /* 2. 명제와 조건 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"~이면 ~이다"라는 말이 항상 맞는지 따져 보는 거예요. 한 번이라도 안 맞으면 틀린 말이에요!</b></p>

  <div class="easy-box"><strong>🐶 이렇게 생각해 봐요</strong>
    <p>"강아지이면 동물이다." 이 말은 맞아요. 강아지는 모두 동물이니까요.</p>
    <p>그런데 "동물이면 강아지이다."는 어떨까요? 고양이도 동물인데 강아지가 아니에요. 그러니까 이 말은 <b>틀렸어요.</b> 이렇게 틀린 예를 하나 찾아 보이는 것을 <b>반례</b>라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>"$p$이면 $q$이다"에서 앞부분 $p$를 <b>가정</b>, 뒷부분 $q$를 <b>결론</b>이라고 해요.</li>
      <li>$p$를 만족하는 것들을 모아 큰 동그라미에 넣어요. $q$를 만족하는 것들도 모아요.</li>
      <li>$p$의 동그라미가 $q$의 동그라미 <b>안에 쏙 들어가면</b> 그 말은 맞아요. (강아지 동그라미는 동물 동그라미 안에 들어가요.)</li>
      <li>하나라도 밖으로 삐져나오면 그 말은 틀려요. 삐져나온 것이 반례예요.</li>
    </ol>
    <p>예) "$x>2$이면 $x>5$이다." $x=3$을 넣어 보면 $3>2$는 맞지만 $3>5$는 틀려요. 반례가 있으니까 이 말은 <b>틀린 말</b>이에요.</p>
  </div>

  <div class="easy-box"><strong>🔁 거꾸로 말하기: 역과 대우</strong>
    <p><b>역</b>은 앞뒤를 바꾼 말이에요. "동물이면 강아지다"처럼요. 원래 말이 맞아도 역은 틀릴 수 있어요.</p>
    <p><b>대우</b>는 앞뒤를 바꾸고 둘 다 "아니다"로 만든 말이에요. "동물이 아니면 강아지가 아니다." 대우는 원래 말과 <b>맞고 틀림이 항상 같아요.</b></p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>명제</b>: 맞는지 틀린지 딱 정해지는 문장. ("2 + 3 = 5"는 맞아요. "큰 수"는 기준이 없어서 명제가 아니에요.)</li>
      <li><b>조건</b>: "$x>3$"처럼 $x$에 무엇을 넣느냐에 따라 맞기도 하고 틀리기도 한 말.</li>
      <li><b>진리집합</b>: 조건을 맞게 만드는 값들을 모아 놓은 모임.</li>
      <li><b>반례</b>: 가정은 맞는데 결론은 틀리게 하는 예.</li>
      <li><b>충분조건·필요조건</b>: "$p$이면 $q$"가 맞을 때, $p$는 <b>충분조건</b>, $q$는 <b>필요조건</b>.</li>
      <li><b>필요충분조건</b>: "$p$이면 $q$"도 맞고 "$q$이면 $p$"도 맞을 때, 서로 꼭 같다는 뜻이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>작은 모임이 큰 모임 안에 들어가면 "~이면 ~이다"가 맞아요.</li>
      <li>틀렸다는 것은 반례 하나만 찾으면 끝나요.</li>
      <li>원래 말이 맞으면 대우도 항상 맞아요. 역은 맞는지 따로 확인해야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"모든 것이 ~이다"의 반대는 "모든 것이 ~가 아니다"가 아니에요. <b>"어떤 것은 ~가 아니다"</b>예요. 학생 모두가 안경을 쓴다는 말이 틀리려면 안경 안 쓴 학생이 한 명만 있어도 되니까요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① "6의 배수이면 3의 배수이다."는 맞는 말일까요?</summary><div class="easy-a">6의 배수는 6, 12, 18, … 모두 3으로 나누어떨어져요. <b>답: 맞아요.</b></div></details>
    <details class="easy-q"><summary>② 위 말의 역, "3의 배수이면 6의 배수이다."는 맞는 말일까요?</summary><div class="easy-a">3은 3의 배수이지만 6의 배수는 아니에요. 반례가 있어요. <b>답: 틀려요.</b></div></details>
  </div>
</div>`,

    /* 3. 절대부등식과 산술·기하평균 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 수의 합이 같을 때, 두 수가 똑같을수록 곱이 가장 커져요!</b></p>

  <div class="easy-box"><strong>🧵 이렇게 생각해 봐요</strong>
    <p>길이가 20 cm인 끈으로 직사각형 틀을 만들어요. 끈이 둘레가 되니까 (가로 + 세로)는 10 cm로 정해져요.</p>
    <p>가로와 세로를 어떻게 나누면 넓이(가로 × 세로)가 가장 클까요?</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>가로 1, 세로 9 → 넓이 1 × 9 = 9</li>
      <li>가로 2, 세로 8 → 넓이 16</li>
      <li>가로 3, 세로 7 → 넓이 21</li>
      <li>가로 4, 세로 6 → 넓이 24</li>
      <li>가로 5, 세로 5 → 넓이 25 (가장 커요!)</li>
    </ol>
    <p>두 수가 가까워질수록 곱이 커지고, <b>똑같을 때(5와 5)</b> 가장 커요. 이 약속을 수학에서는 "산술평균은 기하평균보다 크거나 같다"라고 불러요. 식으로 쓰면 $\dfrac{a+b}{2}\ge\sqrt{ab}$ (두 수가 양수일 때)예요.</p>
    <p>거꾸로, 곱이 정해져 있으면 두 수가 같을 때 합이 가장 작아요. 예) 곱이 36일 때 (1, 36)은 합이 37, (4, 9)는 13, (6, 6)은 12로 가장 작아요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>산술평균</b>: 우리가 아는 평균. 두 수를 더해서 2로 나눠요.</li>
      <li><b>기하평균</b>: 두 수를 곱한 뒤 제곱근을 구한 값. (곱이 36이면 6이에요.)</li>
      <li><b>절대부등식</b>: 어떤 수를 넣어도 항상 맞는 부등식. 예) 어떤 수를 제곱해도 0보다 크거나 같아요. $a^2\ge0$</li>
      <li><b>등호 성립 조건</b>: 같아지는 순간. 여기서는 두 수가 똑같을 때예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>합이 일정하면 두 수가 같을 때 곱이 가장 커요.</li>
      <li>곱이 일정하면 두 수가 같을 때 합이 가장 작아요.</li>
      <li>두 수가 모두 양수일 때만 쓸 수 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"같을 때"가 정말 가능한지 꼭 확인해요. 문제에서 두 수가 같을 수 없다고 정해 놓았다면 그 최솟값은 나오지 않아요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 수의 합이 12일 때 곱이 가장 클 때의 곱은?</summary><div class="easy-a">두 수가 같을 때예요. 6과 6이니까 6 × 6 = 36. <b>답: 36</b></div></details>
    <details class="easy-q"><summary>② 두 양수의 곱이 16일 때 합이 가장 작을 때의 합은?</summary><div class="easy-a">두 수가 같을 때예요. 4와 4이니까 4 + 4 = 8. <b>답: 8</b></div></details>
  </div>
</div>`,

    /* 4. 집합의 뜻과 표현 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>집합은 "누가 들어가는지 분명하게 정해진 모임"이에요!</b></p>

  <div class="easy-box"><strong>🧺 이렇게 생각해 봐요</strong>
    <p>"10보다 작은 짝수"는 누구나 같은 답을 말할 수 있어요. 2, 4, 6, 8이에요. 이런 모임은 <b>집합</b>이에요.</p>
    <p>그런데 "키가 큰 친구들"은 어디서부터 큰 건지 사람마다 달라서 집합이 아니에요. 기준이 분명해야 집합이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>원소나열법</b>: 구성원을 중괄호 안에 하나씩 적어요. {2, 4, 6, 8}</li>
      <li><b>조건제시법</b>: 구성원이 되는 조건을 말로 적어요. $\{x\mid x\text{ 는 }10\text{ 보다 작은 짝수}\}$ ($x$는 "10보다 작은 짝수"인 것들이라는 뜻이에요.)</li>
      <li><b>벤다이어그램</b>: 동그라미를 그리고 그 안에 구성원을 적어요.</li>
      <li>어떤 것이 구성원이면 $\in$ 기호를, 아니면 $\notin$ 기호를 써요. 예) $2\in A$ (2는 A의 원소예요.)</li>
    </ol>
    <p>예) 12의 약수 모임은 12를 나누어떨어지게 하는 수를 모두 찾아요. 1, 2, 3, 4, 6, 12. 모두 6개예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>원소</b>: 모임의 구성원 하나하나.</li>
      <li><b>유한집합</b>: 구성원을 끝까지 셀 수 있는 모임.</li>
      <li><b>무한집합</b>: 구성원이 끝없이 많은 모임. 예) 자연수 모임</li>
      <li><b>공집합 $\varnothing$</b>: 구성원이 하나도 없는 모임.</li>
      <li><b>같은 집합</b>: 구성원이 똑같은 두 모임. 순서나 중복은 상관없어요. {1, 2, 3}과 {3, 2, 1}은 같아요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>집합은 기준이 분명한 모임이에요.</li>
      <li>같은 것을 두 번 적어도 한 번으로 세요.</li>
      <li>원소와 집합 사이에는 $\in$, 집합과 집합 사이에는 $\subset$을 써요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\varnothing$은 "아무것도 없는 빈 상자"이고, $\{0\}$은 "0이라는 쪽지가 한 장 들어 있는 상자"예요. 빈 상자와 쪽지 한 장이 든 상자는 달라요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\{x\mid x\text{ 는 }10\text{ 이하의 홀수}\}$를 원소나열법으로 쓰면?</summary><div class="easy-a">10 이하의 홀수는 1, 3, 5, 7, 9예요. <b>답: {1, 3, 5, 7, 9}</b></div></details>
    <details class="easy-q"><summary>② {1, 1, 2, 2, 3}의 원소는 몇 개일까요?</summary><div class="easy-a">같은 것은 한 번만 세요. 1, 2, 3이니까 <b>답: 3개</b></div></details>
  </div>
</div>`,

    /* 5. 여집합과 드모르간 법칙 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>여집합은 "그 모임이 아닌 모두"예요. 그리고 "또는"의 반대는 "둘 다 아니다"예요!</b></p>

  <div class="easy-box"><strong>🏫 이렇게 생각해 봐요</strong>
    <p>우리 반 전체를 U라고 하고, 안경 쓴 친구들 모임을 A라고 해요. 안경을 안 쓴 친구들은 $A^c$라고 불러요. (전체 − A)</p>
    <p>이제 "<b>안경을 쓰거나 모자를 쓴 친구</b>가 아닌 친구"는 누구일까요? 안경도 안 쓰고 모자도 안 쓴, 즉 <b>둘 다 아닌</b> 친구예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3}, B = {3, 4}라고 해요.</li>
      <li>A 또는 B(합집합)는 {1, 2, 3, 4}예요. 여기에 들어 있지 않은 것은 {5, 6}이에요.</li>
      <li>이번에는 A가 아닌 것은 {4, 5, 6}, B가 아닌 것은 {1, 2, 5, 6}이에요.</li>
      <li>둘 다 해당하는 것(겹침)은 {5, 6}이에요. 방금의 답과 똑같지요?</li>
    </ol>
    <p>이것이 <b>드모르간 법칙</b>이에요. "또는"의 반대는 "둘 다 아니다"(그리고)이고, "그리고"의 반대는 "둘 중 하나는 아니다"(또는)예요. 기호로는 $(A\cup B)^c=A^c\cap B^c$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>여집합 $A^c$</b>: 전체집합에서 A를 빼고 남은 것.</li>
      <li><b>드모르간 법칙</b>: 괄호 앞에 "아니다"를 붙이면 $\cup$와 $\cap$가 서로 바뀌고, 각 집합에 "아니다"가 붙는다는 약속.</li>
      <li><b>포함 관계</b>: 한 모임이 다른 모임 안에 쏙 들어가 있는 관계.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$A$와 $A^c$를 합치면 전체가 되고, 겹치는 것은 하나도 없어요.</li>
      <li>"또는"의 반대 → "둘 다 아니다". "그리고"의 반대 → "하나라도 아니다".</li>
      <li>여집합은 어떤 전체집합이냐에 따라 달라져요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>여집합을 구할 때 "전체"가 무엇인지 먼저 확인해요. 전체가 {1, 2, 3, 4}일 때와 {1, 2, …, 10}일 때의 $A^c$가 달라요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① U = {1, 2, 3, 4, 5}, A = {1, 2}일 때 $A^c$는?</summary><div class="easy-a">U에서 A를 빼면 3, 4, 5가 남아요. <b>답: {3, 4, 5}</b></div></details>
    <details class="easy-q"><summary>② U = {1, 2, 3, 4, 5}, A = {1, 2}, B = {2, 3}일 때 $(A\cup B)^c$는?</summary><div class="easy-a">$A\cup B$ = {1, 2, 3}이고, 여기에 없는 것은 4, 5예요. <b>답: {4, 5}</b></div></details>
  </div>
</div>`,

    /* 6. 명제의 증명 (대우와 귀류법) */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>바로 증명이 어려우면 "거꾸로 돌려서(대우)" 또는 "일부러 틀렸다고 가정해서(귀류법)" 증명해요!</b></p>

  <div class="easy-box"><strong>☔ 이렇게 생각해 봐요</strong>
    <p>"비가 오면 길이 젖는다"가 맞다고 해요. 그러면 "길이 젖지 않았다면 비가 오지 않았다"도 맞아요. 이것이 <b>대우</b>예요.</p>
    <p>길이 안 젖었으면, 만약 비가 왔다면 길이 젖었을 텐데 그렇지 않으니까 비가 안 온 거예요. 앞뒤를 바꾸고 둘 다 "아니다"로 만든 말이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>대우로 증명</b>: 원래 말을 증명하기 어려우면 대우를 증명해요. 대우가 맞으면 원래 말도 맞아요.</li>
      <li>예) "$n^2$이 짝수이면 $n$도 짝수이다"를 증명해 봐요. 대우는 "$n$이 짝수가 아니면(홀수이면) $n^2$도 짝수가 아니다(홀수이다)"예요.</li>
      <li>홀수끼리 곱하면 홀수예요. (3 × 3 = 9, 5 × 7 = 35) 그러니까 $n$이 홀수이면 $n^2$도 홀수예요. 대우가 맞아요! 그래서 원래 말도 맞아요.</li>
      <li><b>귀류법</b>: "이것이 틀렸다고 가정"하고 이야기를 풀어 가다가 말이 안 되는 결과가 나오면, 가정이 잘못된 것이니까 원래 말이 맞다고 결론 내요.</li>
    </ol>
    <p>예) "비가 오는 날 우산이 없으면 젖는다"를 귀류법으로 보이려면? "우산 없이도 안 젖는다"고 가정했는데 비 맞은 옷이 젖어 있다 → 모순 → 가정이 틀렸다. 이런 방식이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>증명</b>: 이 말이 왜 항상 맞는지 차근차근 설명하는 것.</li>
      <li><b>대우</b>: 앞뒤를 바꾸고 둘 다 "아니다"로 만든 말. 원래 말과 맞고 틀림이 같아요.</li>
      <li><b>귀류법</b>: 반대로 가정했다가 말이 안 되는 결과(모순)가 나오게 해서 증명하는 방법.</li>
      <li><b>모순</b>: 서로 맞지 않는 말이 동시에 나오는 것.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>대우가 맞으면 원래 말도 맞아요.</li>
      <li>"~가 아니다"로 끝나는 말은 대우로 바꾸면 쉬워지는 경우가 많아요.</li>
      <li>귀류법은 "틀렸다고 가정 → 모순 → 그래서 맞다" 순서예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>역(앞뒤만 바꾼 말)은 원래 말과 맞고 틀림이 같지 않아요. 같은 것은 <b>대우</b>예요. 증명할 때 역을 증명해 놓고 원래 말이 증명됐다고 하면 안 돼요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① "$x$가 3의 배수이면 $x$는 6의 배수이다"의 대우는?</summary><div class="easy-a">앞뒤를 바꾸고 둘 다 "아니다"로 바꿔요. <b>답: $x$가 6의 배수가 아니면 $x$는 3의 배수가 아니다.</b></div></details>
    <details class="easy-q"><summary>② 홀수 × 홀수는 홀수일까요, 짝수일까요? 3 × 5로 확인해 봐요.</summary><div class="easy-a">3 × 5 = 15이고 15는 홀수예요. <b>답: 홀수</b></div></details>
  </div>
</div>`,

    /* 7. 충분조건·필요조건 쉽게 구분하기 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"~이면 ~이다"에서 앞(화살표 시작)은 충분조건, 뒤(화살표 끝)는 필요조건이에요!</b></p>

  <div class="easy-box"><strong>🎫 이렇게 생각해 봐요</strong>
    <p>놀이공원 입장권이 있으면 입장할 수 있어요. "입장권이 있다 → 입장할 수 있다"예요.</p>
    <p>입장권만 있으면 <b>충분</b>해요. 그러니까 "입장권이 있다"는 <b>충분조건</b>이에요.</p>
    <p>반대로 입장하려면 입장권이 <b>꼭 필요</b>하지요. 그러니까 "입장할 수 있다"에게 입장권이 있다는 <b>필요조건</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>"$p$이면 $q$이다"가 맞는지 확인해요. 맞으면 $p\Rightarrow q$라고 써요.</li>
      <li>맞으면 화살표의 <b>시작</b> $p$는 <b>충분조건</b>, 화살표의 <b>끝</b> $q$는 <b>필요조건</b>이에요.</li>
      <li>반대로 "$q$이면 $p$이다"도 맞는지 확인해요. 둘 다 맞으면 <b>필요충분조건</b>이에요. (서로 똑같은 말이에요.)</li>
      <li>모임으로 생각하면 <b>작은 모임이 충분조건</b>, <b>큰 모임이 필요조건</b>이에요.</li>
    </ol>
    <p>예) "$x=2$이면 $x$는 짝수이다"는 맞아요. 하지만 짝수이면 $x=2$인 것은 아니에요. (4도 짝수예요.) 그러니까 "$x=2$"는 "$x$는 짝수"의 <b>충분조건</b>이지만, 필요조건은 아니에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>충분조건</b>: 이것만 있으면 결론이 나오기에 충분한 조건.</li>
      <li><b>필요조건</b>: 결론이 나오려면 꼭 있어야 하는 조건.</li>
      <li><b>필요충분조건</b>: 서로 꼭 필요하고, 서로 충분하기도 한 조건. "같은 뜻"이라는 말이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>화살표 시작은 충분, 끝은 필요예요. ("충"은 "출"발이라고 외워도 좋아요.)</li>
      <li>작은 모임이 충분조건, 큰 모임이 필요조건이에요.</li>
      <li>양쪽으로 다 맞으면 필요충분조건이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>방향을 거꾸로 말하기 쉬워요. 입장권이 있다는 입장할 수 있다의 충분조건이에요. "입장할 수 있다"가 충분조건이 아니에요. 늘 화살표가 어디서 어디로 가는지 먼저 그려 보세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① "강아지이다 → 동물이다"에서 "강아지이다"는 충분조건일까요, 필요조건일까요?</summary><div class="easy-a">화살표의 시작이니까 충분조건이에요. <b>답: 충분조건</b></div></details>
    <details class="easy-q"><summary>② "$x$가 6의 배수이다 → $x$가 3의 배수이다"에서 "$x$가 3의 배수이다"는 어떤 조건일까요?</summary><div class="easy-a">화살표의 끝이니까 필요조건이에요. (3의 배수 모임이 더 큰 모임이에요.) <b>답: 필요조건</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['matrix'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>행렬은 수를 칸칸이 늘어놓은 "표"예요. 가로줄은 행, 세로줄은 열이라고 불러요.</b></p>
  <div class="easy-box"><strong>🎬 이렇게 생각해 봐요</strong>
    <p>영화관 좌석표를 떠올려 봐요. "3줄 5번 자리"라고 하면 위치를 정확히 찾을 수 있죠? 행렬도 똑같아요. 수가 앉아 있는 자리표일 뿐이에요.</p>
    <p>교실 책상 배치도, 학급 시간표도 모두 "행렬처럼 생긴 표"예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>수들을 직사각형 모양으로 놓고 큰 괄호로 묶어요.</li>
      <li>가로로 읽는 줄이 <b>행</b>이에요. 위에서부터 1행, 2행이에요.</li>
      <li>세로로 읽는 줄이 <b>열</b>이에요. 왼쪽부터 1열, 2열이에요.</li>
      <li>자리 이름은 <b>행 먼저, 열 나중</b>이에요. "2행 3열"에 있는 수를 $a_{23}$ 이라고 써요.</li>
    </ol>
    <p>예) $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ 은 2줄(행), 3칸(열)이라서 "$2\times3$ 행렬"이에요. 1행 2열의 수는 2, 2행 3열의 수는 6이에요.</p>
  </div>
  <div class="easy-step"><strong>🧩 규칙으로 표 만들기</strong>
    <p>"$a_{ij}=i+j$" 는 "행 번호와 열 번호를 더한 수를 그 칸에 써요"라는 뜻이에요. $2\times2$ 칸이라면</p>
    <ol>
      <li>1행 1열: $1+1=2$</li>
      <li>1행 2열: $1+2=3$</li>
      <li>2행 1열: $2+1=3$</li>
      <li>2행 2열: $2+2=4$</li>
    </ol>
    <p>그래서 표는 $\begin{pmatrix}2&3\\3&4\end{pmatrix}$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>행렬</b>: 수를 직사각형 모양으로 늘어놓고 괄호로 묶은 표</li>
      <li><b>성분</b>: 표 안에 들어 있는 수 하나하나</li>
      <li><b>행</b>: 가로줄 (옆으로 나란한 줄)</li>
      <li><b>열</b>: 세로줄 (위아래로 나란한 줄)</li>
      <li><b>정사각행렬</b>: 가로줄 수와 세로줄 수가 같은 표 (예: $2\times2$)</li>
      <li><b>영행렬</b>: 모든 칸이 0인 표</li>
      <li><b>단위행렬</b>: 비스듬한 선 위의 칸만 1이고 나머지는 0인 정사각 표</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>행은 가로, 열은 세로예요.</li>
      <li>크기도 자리 이름도 <b>행 먼저, 열 나중</b>이에요.</li>
      <li>두 표가 같으려면 크기가 같고, 같은 자리의 수가 모두 같아야 해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$2\times3$ 은 "2행 3열"이에요. 줄이 2개, 한 줄에 3칸이라는 뜻이에요. "3행 2열"이 아니에요!</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\begin{pmatrix}7&8&9\\1&2&3\end{pmatrix}$ 에서 1행 3열의 수는 무엇일까요?</summary><div class="easy-a">1행(윗줄)에서 3열(세 번째 칸)을 찾으면 9예요. <b>답 9</b></div></details>
    <details class="easy-q"><summary>② $a_{ij}=i\times j$ 인 $2\times2$ 행렬을 만들어 보세요.</summary><div class="easy-a">1행 1열: $1\times1=1$, 1행 2열: $1\times2=2$, 2행 1열: $2\times1=2$, 2행 2열: $2\times2=4$ 이에요. <b>답 $\begin{pmatrix}1&2\\2&4\end{pmatrix}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>행렬끼리 더하고 빼는 건 "같은 자리끼리" 더하고 빼면 끝이에요. 몇 배는 모든 칸에 똑같이 곱해요.</b></p>
  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>월요일 과일 판매표와 화요일 과일 판매표가 있어요. 이틀 동안 합친 판매표를 만들려면, 사과는 사과끼리, 배는 배끼리 더하겠죠? 같은 자리끼리 더하는 거예요.</p>
    <p>그래서 두 표의 <b>크기가 같아야</b> 더할 수 있어요. 짝이 없는 칸이 생기면 안 되니까요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 표의 크기가 같은지 먼저 확인해요.</li>
      <li>같은 자리에 있는 수끼리 더해요 (빼기도 똑같이).</li>
      <li>몇 배($k$ 배)는 모든 칸에 $k$ 를 곱해요.</li>
    </ol>
    <p>예) $\begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}2&0\\1&1\end{pmatrix}$<br>1행 1열: $1+2=3$, 1행 2열: $2+0=2$, 2행 1열: $3+1=4$, 2행 2열: $4+1=5$<br>그래서 $\begin{pmatrix}3&2\\4&5\end{pmatrix}$ 이에요.</p>
    <p>예) $2\begin{pmatrix}1&2\\3&4\end{pmatrix}$ 은 모든 칸을 2배해서 $\begin{pmatrix}2&4\\6&8\end{pmatrix}$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>실수배</b>: 표 전체를 몇 배 하는 것</li>
      <li><b>같은 자리(대응하는 성분)</b>: 몇 행 몇 열인지가 똑같은 칸</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>더하기·빼기는 크기가 같은 표끼리만 할 수 있어요.</li>
      <li>같은 자리끼리 계산해요.</li>
      <li>몇 배는 <b>모든 칸</b>에 곱해요.</li>
      <li>더하는 순서를 바꿔도 결과는 같아요. ($A+B=B+A$)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>2배를 할 때 한 칸에만 2를 곱하면 안 돼요. 표 안의 <b>모든 수</b>에 곱해야 해요. 빼기에서 음수를 빼면 부호가 바뀌어요. 예를 들어 $2-(-1)=3$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\begin{pmatrix}5&3\\2&1\end{pmatrix}-\begin{pmatrix}1&1\\1&1\end{pmatrix}$ 은?</summary><div class="easy-a">같은 자리끼리 빼요. $5-1=4$, $3-1=2$, $2-1=1$, $1-1=0$ 이에요. <b>답 $\begin{pmatrix}4&2\\1&0\end{pmatrix}$</b></div></details>
    <details class="easy-q"><summary>② $3\begin{pmatrix}1&0\\2&5\end{pmatrix}$ 은?</summary><div class="easy-a">모든 칸에 3을 곱해요. $3,\ 0,\ 6,\ 15$ 이에요. <b>답 $\begin{pmatrix}3&0\\6&15\end{pmatrix}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>행렬의 곱셈은 "앞 표의 가로줄"과 "뒤 표의 세로줄"을 짝지어 곱한 다음 모두 더하는 거예요.</b></p>
  <div class="easy-box"><strong>🛒 이렇게 생각해 봐요</strong>
    <p>사과 3개와 배 2개를 샀어요. 사과는 1개에 10원, 배는 1개에 20원이라면 전부 얼마일까요?</p>
    <p>사과값 $3\times10=30$, 배값 $2\times20=40$, 합쳐서 $30+40=70$ 원이에요.</p>
    <p>이렇게 "짝끼리 곱해서 모두 더하는" 계산이 행렬 곱셈의 기본이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>앞 표의 <b>가로줄</b> 하나를 골라요.</li>
      <li>뒤 표의 <b>세로줄</b> 하나를 골라요.</li>
      <li>첫 번째끼리, 두 번째끼리 곱해요.</li>
      <li>곱한 수들을 모두 더해요. 그 값이 한 칸의 답이에요.</li>
    </ol>
    <p>예) $\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}5\\3\end{pmatrix}=1\times5+2\times3=5+6=11$</p>
    <p>예) $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}$ 에서<br>1행: $1\times5+2\times6=17$<br>2행: $3\times5+4\times6=39$<br>그래서 $\begin{pmatrix}17\\39\end{pmatrix}$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🔢 곱할 수 있는지 어떻게 알까요?</strong>
    <p>앞 표의 <b>가로 칸 수</b>와 뒤 표의 <b>세로 칸 수</b>가 같아야 짝이 맞아요. 앞 표가 $2\times3$, 뒤 표가 $3\times1$ 이면 가운데 두 수(3과 3)가 같으니 곱할 수 있고, 결과는 바깥 두 수인 $2\times1$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>교환법칙</b>: 순서를 바꿔도 결과가 같다는 규칙 (예: $2\times3=3\times2$)</li>
      <li><b>결합법칙</b>: 셋을 곱할 때 어디를 먼저 묶어도 같다는 규칙</li>
      <li><b>거듭제곱</b>: 같은 것을 여러 번 곱하는 것 ($A^2=A\times A$)</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>앞 표의 가로줄 × 뒤 표의 세로줄을 곱해서 더해요.</li>
      <li>앞 표의 열의 수와 뒤 표의 행의 수가 같아야 해요.</li>
      <li>보통은 순서를 바꾸면 결과가 달라져요. 그래서 $AB$ 와 $BA$ 는 다를 수 있어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>수는 $2\times3=3\times2$ 이지만 행렬은 아니에요. 옷을 입고 외투를 입는 것과, 외투를 입고 옷을 입는 것이 다른 것처럼요. 예를 들어 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\ B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$ 이면 $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ 이고 $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$ 로 서로 달라요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\begin{pmatrix}2&1\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}$ 은?</summary><div class="easy-a">$2\times3+1\times4=6+4=10$ 이에요. <b>답 $(10)$</b></div></details>
    <details class="easy-q"><summary>② $\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}$ 은?</summary><div class="easy-a">1행: $2\times1+1\times2=4$, 2행: $0\times1+3\times2=6$ 이에요. <b>답 $\begin{pmatrix}4\\6\end{pmatrix}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>영행렬은 표의 "0"이고, 단위행렬은 표의 "1"이에요. 곱해도 아무것도 안 바뀌는 특별한 표예요.</b></p>
  <div class="easy-box"><strong>🎲 이렇게 생각해 봐요</strong>
    <p>보통 수에서 어떤 수에 1을 곱하면 그대로예요. ($7\times1=7$) 또 0을 더하면 그대로예요. ($7+0=7$)</p>
    <p>표에서도 이런 "그대로 만드는 표"가 있어요. 그게 단위행렬 $E$ 와 영행렬 $O$ 예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>영행렬</b> $O$: 모든 칸이 0이에요. $\begin{pmatrix}0&0\\0&0\end{pmatrix}$ 이에요.</li>
      <li><b>단위행렬</b> $E$: 비스듬한 선 위의 칸은 1, 나머지는 0이에요. $\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 이에요.</li>
      <li>단위행렬을 곱하면 그대로예요. $A E=A$, $E A=A$ 이에요.</li>
      <li>영행렬을 곱하면 영행렬이 돼요. $A O=O$ 예요.</li>
    </ol>
    <p>예) $\begin{pmatrix}2&7\\1&5\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 에서<br>1행 1열: $2\times1+7\times0=2$, 1행 2열: $2\times0+7\times1=7$<br>2행 1열: $1\times1+5\times0=1$, 2행 2열: $1\times0+5\times1=5$<br>그래서 $\begin{pmatrix}2&7\\1&5\end{pmatrix}$ 로 그대로예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>영행렬 $O$</b>: 표의 0. 더해도 그대로예요.</li>
      <li><b>단위행렬 $E$</b>: 표의 1. 곱해도 그대로예요.</li>
      <li><b>전개</b>: 괄호를 풀어서 하나씩 곱해 펼치는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$AE=EA=A$ (단위행렬은 곱해도 그대로)</li>
      <li>$AO=OA=O$ (영행렬을 곱하면 영행렬)</li>
      <li>$(A+B)^2=A^2+AB+BA+B^2$ 처럼 $AB$ 와 $BA$ 를 따로 써야 해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>수에서는 "곱해서 0이면 둘 중 하나는 0"이었지만, 표에서는 아니에요. 곱이 영행렬이어도 두 표가 모두 영행렬이 아닐 수 있어요. 또 $(A+B)^2$ 을 $A^2+2AB+B^2$ 으로 쓰면 틀릴 수 있어요. 순서를 바꾸면 달라질 수 있기 때문이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\begin{pmatrix}3&4\\5&6\end{pmatrix}+O$ 는? (단, $O$ 는 $2\times2$ 영행렬)</summary><div class="easy-a">0을 더하면 그대로예요. <b>답 $\begin{pmatrix}3&4\\5&6\end{pmatrix}$</b></div></details>
    <details class="easy-q"><summary>② $E\begin{pmatrix}2&7\\1&5\end{pmatrix}$ 는? (단, $E$ 는 $2\times2$ 단위행렬)</summary><div class="easy-a">단위행렬은 표의 1이라서 곱해도 그대로예요. <b>답 $\begin{pmatrix}2&7\\1&5\end{pmatrix}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>가게 장부처럼 표로 된 자료를 한꺼번에 계산하는 데 행렬을 써요. 합치기는 덧셈, 몇 배는 실수배, 값 계산은 곱셈이에요.</b></p>
  <div class="easy-box"><strong>🏪 이렇게 생각해 봐요</strong>
    <p>문방구 두 곳(가게 1, 가게 2)에서 연필과 지우개를 판 개수를 표로 적었어요. 이 표를 행렬로 쓰면 "이틀 합계"나 "전체 매출"을 한꺼번에 계산할 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>줄(행)과 칸(열)이 각각 무엇을 뜻하는지 먼저 정해요. (예: 행은 가게, 열은 물건)</li>
      <li>같은 종류의 표를 <b>합치면</b> 덧셈을 써요.</li>
      <li>표 전체를 <b>몇 배</b> 하면 실수배를 써요.</li>
      <li>"개수 × 값"을 모두 더해야 하면 <b>곱셈</b>을 써요.</li>
    </ol>
    <p>예) 판매량 $\begin{pmatrix}3&2\\1&4\end{pmatrix}$ (가게 1: 사과 3, 배 2 / 가게 2: 사과 1, 배 4), 값 $\begin{pmatrix}1000\\1500\end{pmatrix}$ (사과 1000원, 배 1500원)이면<br>가게 1: $3\times1000+2\times1500=3000+3000=6000$<br>가게 2: $1\times1000+4\times1500=1000+6000=7000$<br>그래서 매출은 $\begin{pmatrix}6000\\7000\end{pmatrix}$ 이에요.</p>
    <p>예) 이틀 판매량 합: $\begin{pmatrix}3&2\\1&4\end{pmatrix}+\begin{pmatrix}2&1\\3&0\end{pmatrix}=\begin{pmatrix}5&3\\4&4\end{pmatrix}$</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>판매량 표</b>: 가게별·물건별로 팔린 개수를 적은 표</li>
      <li><b>매출</b>: 물건을 팔아서 번 돈</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>행과 열이 무엇을 뜻하는지 정하고, 그 순서를 꼭 맞춰 써요.</li>
      <li>"개수 × 값을 더한다"면 곱셈이에요.</li>
      <li>"같은 표를 합친다"면 덧셈이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>판매량 표의 열 순서(사과, 배)와 값 표의 행 순서(사과, 배)가 다르면 엉뚱한 값이 곱해져요. 항상 같은 물건끼리 짝이 되게 맞춰 써야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 사과 2개, 배 1개를 샀어요. 사과는 100원, 배는 200원이에요. 모두 얼마인가요?</summary><div class="easy-a">$\begin{pmatrix}2&1\end{pmatrix}\begin{pmatrix}100\\200\end{pmatrix}=2\times100+1\times200=400$ 이에요. <b>답 400원</b></div></details>
    <details class="easy-q"><summary>② 월요일 판매표 $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ 와 화요일 판매표 $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ 를 합치면?</summary><div class="easy-a">같은 자리끼리 더해요. $1+1=2,\ 2+1=3,\ 3+1=4,\ 4+1=5$ 이에요. <b>답 $\begin{pmatrix}2&3\\4&5\end{pmatrix}$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['polynomial'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>곱셈공식은 "괄호 곱하기"의 답을 미리 외워 둔 지름길이에요.</b></p>
  <div class="easy-box"><strong>🟦 이렇게 생각해 봐요</strong>
    <p>한 변이 $3+2$ 인 정사각형을 그려 봐요. 이 정사각형을 칸으로 나누면 한 변 3인 큰 네모(넓이 9), 한 변 2인 작은 네모(넓이 4), 그리고 $3\times2$ 짜리 직사각형 두 개(넓이 6과 6)가 나와요.</p>
    <p>전부 더하면 $9+6+6+4=25$ 이고, 실제로 $5\times5=25$ 예요. 이것이 $(a+b)^2=a^2+2ab+b^2$ 의 정체예요. 가운데 $2ab$ 는 직사각형 두 개를 뜻해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$(x+2)(x+3)$ 을 풀어요. 앞에 있는 것끼리 곱해요: $x\times x=x^2$</li>
      <li>바깥끼리, 안쪽끼리 곱해요: $x\times3=3x$, $2\times x=2x$</li>
      <li>뒤에 있는 것끼리 곱해요: $2\times3=6$</li>
      <li>모두 모아요: $x^2+3x+2x+6=x^2+5x+6$</li>
    </ol>
    <p>예) 가운데 $5x$ 는 $2+3$ (더한 값), 맨 뒤 $6$ 은 $2\times3$ (곱한 값)이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>전개</b>: 괄호를 풀어서 괄호 없는 식으로 쓰는 것</li>
      <li><b>항</b>: 더하기로 이어진 한 덩어리 ($3x$, $5$ 같은 것)</li>
      <li><b>동류항</b>: 문자 모양이 똑같은 항. 사과끼리 더하듯 합칠 수 있어요.</li>
      <li><b>제곱</b>: 같은 수를 두 번 곱한 것 ($4^2=16$)</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$(a+b)^2=a^2+2ab+b^2$ : 가운데는 곱의 <b>2배</b></li>
      <li>$(a+b)(a-b)=a^2-b^2$ : 가운데가 사라져요</li>
      <li>$(x+a)(x+b)=x^2+(a+b)x+ab$ : 더한 값, 곱한 값</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(3+2)^2=25$ 인데 $3^2+2^2=13$ 이라서 달라요. 가운데 $2ab$ 를 빼먹으면 안 돼요!</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(x+4)^2$ 을 풀어 보세요.</summary><div class="easy-a">$x^2+2\times x\times4+4^2=x^2+8x+16$. <b>답 $x^2+8x+16$</b></div></details>
    <details class="easy-q"><summary>② $103\times97$ 을 쉽게 계산해 보세요.</summary><div class="easy-a">$103=100+3$, $97=100-3$ 이라서 $(100+3)(100-3)=100^2-3^2=10000-9=9991$. <b>답 9991</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"$x-2$ 로 나눈 나머지"는 $x$ 자리에 2를 넣으면 바로 나와요.</b></p>
  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>사탕 17개를 5명에게 똑같이 나누면 3개씩 주고 2개가 남아요. 그래서 $17=5\times3+2$ 예요. 다항식도 똑같아서 <b>나뉘는 식 = 나누는 식 × 몫 + 나머지</b> 라고 쓸 수 있어요.</p>
    <p>이 식에서 나누는 식이 $0$ 이 되게 하는 값을 넣으면, 곱한 부분이 통째로 $0$ 이 되어 나머지만 딱 남아요. 이것이 나머지정리예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$f(x)=x^2+3x+1$ 을 $x-2$ 로 나눈 나머지를 구해요.</li>
      <li>$x-2=0$ 이 되려면 $x=2$ 예요.</li>
      <li>$f(x)$ 의 $x$ 자리에 2를 넣어요: $f(2)=2^2+3\times2+1$</li>
      <li>계산하면 $4+6+1=11$. <b>나머지는 11</b> 이에요.</li>
    </ol>
    <p>예) 긴 나눗셈을 하지 않아도 대입 한 번이면 끝나요.</p>
  </div>
  <div class="easy-box"><strong>🔑 인수정리: 나머지가 0이면?</strong>
    <p>$f(x)=x^2-5x+6$ 에 $x=2$ 를 넣으면 $4-10+6=0$ 이에요. 나머지가 0이니까 딱 나누어떨어져요. 그래서 $x-2$ 는 $f(x)$ 의 인수예요. 실제로 $x^2-5x+6=(x-2)(x-3)$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>나머지</b>: 나누고 남은 것</li>
      <li><b>몫</b>: 나눈 결과로 나온 값</li>
      <li><b>인수</b>: 곱해서 원래 식을 만드는 각각의 식 ($6=2\times3$ 에서 2와 3처럼)</li>
      <li><b>대입</b>: 문자 자리에 숫자를 넣는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$f(x)$ 를 $x-a$ 로 나눈 나머지는 $f(a)$</li>
      <li>$f(a)=0$ 이면 $x-a$ 는 인수</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x+1$ 로 나눌 때는 $x=-1$ 을 넣어요. $x-a$ 에서 $a$ 의 부호를 반대로 생각하지 말고, 식이 $0$ 이 되는 $x$ 를 찾으면 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x^3-x+4$ 를 $x+1$ 로 나눈 나머지는?</summary><div class="easy-a">$x+1=0$ 이면 $x=-1$. $f(-1)=-1+1+4=4$. <b>답 4</b></div></details>
    <details class="easy-q"><summary>② $f(x)=x^2+2x-3$ 은 $x-1$ 로 나누어떨어질까요?</summary><div class="easy-a">$f(1)=1+2-3=0$ 이라서 나머지가 0이에요. <b>답 네, 나누어떨어져요.</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>인수분해는 하나의 식을 곱셈 조각들로 쪼개는 거예요.</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>$12$ 를 $2\times2\times3$ 으로 쪼개는 것을 소인수분해라고 하죠. 식도 똑같이 레고 조각으로 나누듯 곱의 모양으로 쪼개요. $x^2+5x+6=(x+2)(x+3)$ 처럼요. 이때 더 쪼갤 수 없을 때까지 나눠요.</p>
  </div>
  <div class="easy-step"><strong>👣 이 순서대로 해 봐요</strong>
    <ol>
      <li>같은 것이 있으면 먼저 묶어요: $2x^2+6x=2x(x+3)$</li>
      <li>공식이 보이면 써요: $x^2-9=(x+3)(x-3)$</li>
      <li>$x^2+7x+12$ 는 곱해서 12, 더해서 7인 두 수를 찾아요. 3과 4가 있으니까 $(x+3)(x+4)$</li>
      <li>식이 길고 $x^3$ 이 있으면 인수정리로 $0$ 이 되는 수를 찾아요.</li>
    </ol>
    <p>예) $x^3-6x^2+11x-6$ 에 $x=1$ 을 넣으면 $1-6+11-6=0$ 이에요. 그래서 $(x-1)$ 이 인수예요.</p>
  </div>
  <div class="easy-box"><strong>📋 조립제법: 계수만 쓰는 빠른 나눗셈</strong>
    <p>위 식을 $x-1$ 로 나눠 봐요. 계수 $1,\ -6,\ 11,\ -6$ 을 쓰고 1을 곱해 가며 더해요.</p>
    <ol>
      <li>맨 앞 1은 그대로 내려요: $1$</li>
      <li>$-6+1=-5$</li>
      <li>$11+(-5)=6$</li>
      <li>$-6+6=0$ (나머지 0)</li>
    </ol>
    <p>몫은 $x^2-5x+6$ 이고, 다시 쪼개면 $(x-2)(x-3)$ 이에요. 그래서 $(x-1)(x-2)(x-3)$ 이 돼요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>인수분해</b>: 식을 곱셈으로 쪼개기</li>
      <li><b>공통인수</b>: 모든 항에 똑같이 들어 있는 것</li>
      <li><b>치환</b>: 복잡한 덩어리를 문자 하나로 바꿔 쓰기</li>
      <li><b>조립제법</b>: 계수만으로 하는 간단한 나눗셈</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>묶기 → 공식 → (치환) → 인수정리 순서</li>
      <li>더 쪼갤 수 없을 때까지 해요</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>조립제법에서 빠진 차수가 있으면 $0$ 을 꼭 적어 줘요. $x^3+2$ 는 계수가 $1,\ 0,\ 0,\ 2$ 예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2-9$ 를 인수분해하세요.</summary><div class="easy-a">$x^2-3^2=(x+3)(x-3)$. <b>답 $(x+3)(x-3)$</b></div></details>
    <details class="easy-q"><summary>② $x^2+7x+12$ 를 인수분해하세요.</summary><div class="easy-a">곱해서 12, 더해서 7인 두 수는 3과 4. <b>답 $(x+3)(x+4)$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 종류끼리 모아서 더하고, 나눌 때는 "나뉘는 식 = 나누는 식 × 몫 + 나머지" 로 확인해요.</b></p>
  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>사과 2개와 사과 3개를 더하면 사과 5개예요. 사과와 배는 합칠 수 없어요. 식도 같아서 $x^2$ 은 $x^2$ 끼리, $x$ 는 $x$ 끼리만 더해요.</p>
    <p>$(2x^2+3x)+(x^2+4x)=3x^2+7x$</p>
  </div>
  <div class="easy-step"><strong>👣 나눗셈을 한 걸음씩 따라 해 봐요</strong>
    <ol>
      <li>$(x^2+3x+5)\div(x+1)$ 을 해요.</li>
      <li>맨 앞끼리 나눠요: $x^2\div x=x$. 몫의 첫 칸은 $x$.</li>
      <li>$x$ 에 $(x+1)$ 을 곱해요: $x^2+x$</li>
      <li>빼요: $(x^2+3x+5)-(x^2+x)=2x+5$</li>
      <li>또 맨 앞끼리 나눠요: $2x\div x=2$. 몫의 다음 칸은 $2$.</li>
      <li>$2$ 에 $(x+1)$ 을 곱해요: $2x+2$. 빼면 $5-2=3$</li>
      <li>$3$ 은 $x+1$ 보다 차수가 낮아서 멈춰요. 몫은 $x+2$, 나머지는 $3$.</li>
    </ol>
    <p>예) 확인: $(x+1)(x+2)+3=x^2+3x+2+3=x^2+3x+5$ 로 맞아요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>다항식</b>: 항이 여러 개 있는 식</li>
      <li><b>내림차순</b>: 큰 차수부터 차례로 쓰기 ($x^2+3x+5$)</li>
      <li><b>차수</b>: 문자를 곱한 횟수 ($x^2$ 은 2차)</li>
      <li><b>몫, 나머지</b>: 나눈 결과, 남은 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>더하기 빼기는 동류항끼리</li>
      <li>$A=BQ+R$ 로 맞는지 확인할 수 있어요</li>
      <li>나머지의 차수는 나누는 식보다 작아요</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>빼기를 할 때는 괄호 안의 부호가 전부 바뀌어요. $(2x+5)-(x+2)$ 에서 $2x+5-x-2$ 로 써야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(4x^2+x)-(x^2+3x)$ 는?</summary><div class="easy-a">$4x^2-x^2=3x^2$, $x-3x=-2x$. <b>답 $3x^2-2x$</b></div></details>
    <details class="easy-q"><summary>② $(x^2+4x+3)\div(x+1)$ 의 몫과 나머지는?</summary><div class="easy-a">$x^2\div x=x$, $x(x+1)=x^2+x$, 빼면 $3x+3$. $3x\div x=3$, $3(x+1)=3x+3$, 빼면 0. <b>답 몫 $x+3$, 나머지 0</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>항등식은 $x$ 에 무엇을 넣어도 항상 맞는 식이에요.</b></p>
  <div class="easy-box"><strong>🔒 이렇게 생각해 봐요</strong>
    <p>$2x+1=5$ 는 $x=2$ 일 때만 맞아요. 정답이 딱 하나인 퍼즐이에요. 이런 식은 방정식이에요.</p>
    <p>$2x+x=3x$ 는 $x=1$ 도, $x=100$ 도 항상 맞아요. 이런 식이 항등식이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$(x+1)(x+a)=x^2+bx+3$ 이 항등식이라고 해요. 모르는 $a, b$ 를 찾아요.</li>
      <li>왼쪽을 풀어요: $x^2+(a+1)x+a$</li>
      <li>양쪽이 항상 같으려면 같은 칸끼리 같아야 해요. 상수항을 비교하면 $a=3$</li>
      <li>$x$ 의 계수를 비교하면 $a+1=b$ 이니까 $b=3+1=4$</li>
    </ol>
    <p>예) 답은 $a=3,\ b=4$ 예요. 이렇게 양쪽 계수를 맞춰 보는 방법이 계수비교법이에요.</p>
  </div>
  <div class="easy-box"><strong>🎲 다른 방법: 쉬운 수 넣기</strong>
    <p>항등식은 아무 수나 넣어도 맞으니까 $x=0$ 이나 $x=1$ 처럼 계산이 쉬운 수를 넣어요. 위 식에 $x=0$ 을 넣으면 $a=3$ 을 바로 얻어요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>항등식</b>: 언제나 성립하는 등식</li>
      <li><b>방정식</b>: 어떤 값에서만 성립하는 등식</li>
      <li><b>계수</b>: 문자 앞에 붙은 수 ($3x$ 에서 3)</li>
      <li><b>미정계수</b>: 아직 모르는 계수</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>항등식이면 양쪽의 같은 차수 계수가 서로 같아요</li>
      <li>또는 쉬운 수를 넣어 풀어도 돼요</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"방정식"이면 $x$ 의 값을 찾고, "항등식"이면 모르는 계수를 찾아요. 무엇을 구하는지 문제를 잘 읽어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $a(x+1)+b=2x+7$ 이 항등식일 때 $a, b$ 는?</summary><div class="easy-a">왼쪽은 $ax+a+b$. $x$ 의 계수: $a=2$. 상수항: $a+b=7$ 이니까 $b=5$. <b>답 $a=2,\ b=5$</b></div></details>
    <details class="easy-q"><summary>② $x^2+ax+b=(x+1)(x+2)$ 가 항등식일 때 $a, b$ 는?</summary><div class="easy-a">오른쪽은 $x^2+3x+2$. <b>답 $a=3,\ b=2$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>식의 모양을 보고 어떤 공식을 쓸지 고르면 돼요.</b></p>
  <div class="easy-box"><strong>🗂️ 이렇게 생각해 봐요</strong>
    <p>도구 상자에서 상황에 맞는 도구를 꺼내는 것과 같아요. 먼저 <b>항이 몇 개인지</b> 세어 보면 쓸 공식이 좁혀져요.</p>
  </div>
  <div class="easy-step"><strong>👣 항의 개수로 고르기</strong>
    <ol>
      <li><b>항이 2개</b>: 제곱의 차 $x^2-16=(x+4)(x-4)$</li>
      <li><b>항이 2개 (세제곱)</b>: $x^3+8=(x+2)(x^2-2x+4)$</li>
      <li><b>항이 3개</b>: 완전제곱 $x^2+6x+9=(x+3)^2$</li>
      <li><b>항이 3개 (합과 곱)</b>: $x^2+x-6$ 은 곱이 $-6$, 합이 $1$ 인 두 수 $3$ 과 $-2$ 를 찾아 $(x+3)(x-2)$</li>
      <li><b>항이 4개 이상</b>: 묶기, 치환, 조립제법을 써요</li>
    </ol>
    <p>예) $x^3+8$ 은 $a=x,\ b=2$ 로 보고 $(a+b)(a^2-ab+b^2)$ 에 넣은 거예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>완전제곱식</b>: 어떤 식을 두 번 곱한 모양 ($(x+3)^2$)</li>
      <li><b>제곱의 차</b>: 제곱한 것에서 제곱한 것을 뺀 모양</li>
      <li><b>세제곱</b>: 같은 수를 세 번 곱한 것 ($2^3=8$)</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a^2-b^2=(a+b)(a-b)$</li>
      <li>$a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$</li>
      <li>인수분해 뒤에 전개해서 확인하면 틀릴 일이 줄어요</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$a^2+b^2$ 은 보통 인수분해가 안 돼요. 그리고 세제곱 공식에서 가운데 부호는 합 공식은 $-ab$, 차 공식은 $+ab$ 로 반대예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^3-27$ 을 인수분해하세요.</summary><div class="easy-a">$27=3^3$ 이니까 $a=x,\ b=3$. $(x-3)(x^2+3x+9)$. <b>답 $(x-3)(x^2+3x+9)$</b></div></details>
    <details class="easy-q"><summary>② $x^2-10x+25$ 를 인수분해하세요.</summary><div class="easy-a">$25=5^2$, $2\times5=10$ 이라서 완전제곱. <b>답 $(x-5)^2$</b></div></details>
  </div>
</div>`
  ];
})();

  

/* 문제 생성기 ① 다항식 · 방정식과 부등식 */
(function () {
  const { r, R, pick, nz, abs, gcd, distinct, F, ftex, expr, poly, lin, par, sg, cat, fac, facs, fromRoots, ev, evF, synth, subst, sol, cx, cxF, quadSol } = window.H;

  /* ───────── 1. 다항식 ───────── */

  /* 곱셈공식과 그 변형 */
  const P0 = {
    1: [
      () => {
        const a = R(1, 9), g = pick([1, -1]);
        return { q: r`$(${lin(1, g * a)})^2$ 을 전개하시오.`,
          a: sol([r`$(a${g > 0 ? '+' : '-'}b)^2=a^2${g > 0 ? '+' : '-'}2ab+b^2$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], poly([1, 2 * g * a, a * a])) };
      },
      () => {
        const a = R(2, 12);
        return { q: r`$(x+${a})(x-${a})$ 을 전개하시오.`,
          a: sol([r`$(a+b)(a-b)=a^2-b^2$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], poly([1, 0, -a * a])) };
      },
      () => {
        const p = R(2, 4), q = nz(-6, 6);
        return { q: r`$(${lin(p, q)})^2$ 을 전개하시오.`,
          a: sol([r`$(a${q > 0 ? '+' : '-'}b)^2=a^2${q > 0 ? '+' : '-'}2ab+b^2$ 에 $a=${p}x,\ b=${abs(q)}$ 를 대입합니다.`], poly([p * p, 2 * p * q, q * q])) };
      },
      () => {
        const [a, b] = distinct(-7, 7, 2, true);
        return { q: r`$(${lin(1, a)})(${lin(1, b)})$ 을 전개하시오.`,
          a: sol([r`$(x+a)(x+b)=x^2+(a+b)x+ab$ 에 $a=${a},\ b=${b}$ 를 대입합니다.`], poly([1, a + b, a * b])) };
      },
      () => {
        const p = R(2, 5), q = R(1, 6);
        return { q: r`$(${lin(p, q)})(${lin(p, -q)})$ 을 전개하시오.`,
          a: sol([r`$(a+b)(a-b)=a^2-b^2$ 에 $a=${p}x,\ b=${q}$ 를 대입합니다.`], poly([p * p, 0, -q * q])) };
      }
    ],
    2: [
      () => {
        const a = R(2, 4), b = nz(-5, 5), E = expr([[a, 'x'], [b, 'y']]);
        return { q: r`$(${E})^2$ 을 전개하시오.`,
          a: sol([r`$(a\pm b)^2=a^2\pm2ab+b^2$ 을 이용합니다.`, r`$a^2=${a * a}x^2,\ 2ab=${2 * a * b}xy,\ b^2=${b * b}y^2$`], expr([[a * a, 'x^2'], [2 * a * b, 'xy'], [b * b, 'y^2']])) };
      },
      () => {
        const a = nz(-4, 4);
        return { q: r`$(${lin(1, a)})^3$ 을 전개하시오.`,
          a: sol([r`$(a+b)^3=a^3+3a^2b+3ab^2+b^3$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], poly([1, 3 * a, 3 * a * a, a ** 3])) };
      },
      () => {
        const p = R(1, 3), q = R(1, 3), s = pick([1, -1]);
        const first = expr([[p, 'x'], [s * q, 'y']]), second = expr([[p * p, 'x^2'], [-s * p * q, 'xy'], [q * q, 'y^2']]);
        const f = s > 0 ? r`$(a+b)(a^2-ab+b^2)=a^3+b^3$` : r`$(a-b)(a^2+ab+b^2)=a^3-b^3$`;
        return { q: r`$(${first})(${second})$ 을 전개하시오.`,
          a: sol([f + r` 에 $a=${p}x,\ b=${q}y$ 를 대입합니다.`], expr([[p ** 3, 'x^3'], [s * q ** 3, 'y^3']])) };
      }
    ],
    3: [
      () => {
        const a = R(-4, 6), b = R(-4, 6), s = a + b, p = a * b, v = s * s - 2 * p;
        return { q: r`$a+b=${s},\ ab=${p}$ 일 때, $a^2+b^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2+b^2=(a+b)^2-2ab=${par(s)}^2-2\cdot${par(p)}=${s * s}${sg(-2 * p)}$`], v) };
      },
      () => {
        const a = R(-4, 5), b = R(-4, 5), s = a + b, p = a * b, v = s ** 3 - 3 * p * s;
        return { q: r`$a+b=${s},\ ab=${p}$ 일 때, $a^3+b^3$ 의 값을 구하시오.`,
          a: sol([r`$a^3+b^3=(a+b)^3-3ab(a+b)=${par(s)}^3-3\cdot${par(p)}\cdot${par(s)}=${s ** 3}${sg(-3 * p * s)}$`], v) };
      },
      () => {
        const t = pick([3, 4, 5, 6, -3, -4, -5]);
        if (Math.random() < 0.5)
          return { q: r`$x+\dfrac{1}{x}=${t}$ 일 때, $x^2+\dfrac{1}{x^2}$ 의 값을 구하시오.`,
            a: sol([r`$x^2+\dfrac{1}{x^2}=\left(x+\dfrac{1}{x}\right)^2-2=${par(t)}^2-2=${t * t}-2$`], t * t - 2) };
        return { q: r`$x+\dfrac{1}{x}=${t}$ 일 때, $x^3+\dfrac{1}{x^3}$ 의 값을 구하시오.`,
          a: sol([r`$x^3+\dfrac{1}{x^3}=\left(x+\dfrac{1}{x}\right)^3-3\left(x+\dfrac{1}{x}\right)=${par(t)}^3-3\cdot${par(t)}=${t ** 3}${sg(-3 * t)}$`], t ** 3 - 3 * t) };
      },
      () => {
        const [a, b, c] = [R(-3, 4), R(-3, 4), R(-3, 4)], s = a + b + c, p = a * b + b * c + c * a, v = s * s - 2 * p;
        return { q: r`$a+b+c=${s},\ ab+bc+ca=${p}$ 일 때, $a^2+b^2+c^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=${par(s)}^2-2\cdot${par(p)}=${s * s}${sg(-2 * p)}$`], v) };
      },
      () => {
        const a = R(-4, 5), b = R(-4, 5), d = a - b, p = a * b;
        if (Math.random() < 0.5)
          return { q: r`$a-b=${d},\ ab=${p}$ 일 때, $a^2+b^2$ 의 값을 구하시오.`,
            a: sol([r`$a^2+b^2=(a-b)^2+2ab=${par(d)}^2+2\cdot${par(p)}=${d * d}${sg(2 * p)}$`], d * d + 2 * p) };
        return { q: r`$a-b=${d},\ ab=${p}$ 일 때, $a^3-b^3$ 의 값을 구하시오.`,
          a: sol([r`$a^3-b^3=(a-b)^3+3ab(a-b)=${par(d)}^3+3\cdot${par(p)}\cdot${par(d)}=${d ** 3}${sg(3 * p * d)}$`], d ** 3 + 3 * p * d) };
      }
    ]
  };

  /* 나머지정리와 인수정리 */
  const P1 = {
    1: [
      () => {
        const c = [R(1, 2), R(-5, 5), R(-5, 5), R(-6, 6)], k = nz(-3, 3);
        return { q: r`다항식 $f(x)=${poly(c)}$ 를 $${lin(1, -k)}$ 로 나눈 나머지를 구하시오.`,
          a: sol([r`나머지정리에 의해 나머지는 $f(${k})$ 입니다.`, r`$f(${k})=${subst(c, k)}=${ev(c, k)}$`], ev(c, k)) };
      },
      () => {
        const c = [R(1, 3), R(-5, 5), R(-6, 6)], k = nz(-4, 4);
        return { q: r`다항식 $f(x)=${poly(c)}$ 를 $${lin(1, -k)}$ 로 나눈 나머지를 구하시오.`,
          a: sol([r`나머지정리에 의해 나머지는 $f(${k})$ 입니다.`, r`$f(${k})=${subst(c, k)}=${ev(c, k)}$`], ev(c, k)) };
      }
    ],
    2: [
      () => {
        const p = pick([2, 3]), q = pick([-3, -2, -1, 1, 2, 3].filter(v => gcd(p, v) === 1));
        const c = Math.random() < 0.5 ? [R(1, 3), R(-5, 5), R(-5, 5)] : [R(1, 3), R(-4, 4), R(-4, 4), R(-5, 5)];
        const x0 = F(-q, p), v = evF(c, x0);
        return { q: r`다항식 $f(x)=${poly(c)}$ 를 $${lin(p, q)}$ 로 나눈 나머지를 구하시오.`,
          a: sol([r`$${lin(p, q)}=0$ 에서 $x=${ftex(x0)}$ 이므로 나머지는 $f\left(${ftex(x0)}\right)$ 입니다.`, r`$f\left(${ftex(x0)}\right)=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const a = pick([-2, -1, 1, 2, 3]), k = R(-4, 4), b = R(-5, 5), c = -(a ** 3 + k * a * a + b * a);
        const rest = expr([[b, 'x'], [c, '']]);
        const A = a * a, B = a ** 3 + b * a + c;
        return { q: r`다항식 $f(x)=${cat('x^3+kx^2', rest)}$ 가 $${lin(1, -a)}$ 로 나누어떨어질 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`인수정리에 의해 $f(${a})=0$ 입니다.`, r`$f(${a})=${expr([[A, 'k'], [B, '']])}=0$ 이므로 $k=${k}$`], k) };
      },
      () => {
        const c = [R(1, 3), R(-5, 5), R(-5, 5), R(-6, 6)], k = nz(-3, 3), s = synth(c, k), qt = s.slice(0, -1), rem = s[s.length - 1];
        return { q: r`다항식 $${poly(c)}$ 를 $${lin(1, -k)}$ 로 나누었을 때의 몫과 나머지를 구하시오.`,
          a: sol([r`조립제법에서 $x=${k}$ 를 이용하면 계수는 $${c.join(',\ ')}\ \to\ ${s.join(',\ ')}$ 입니다.`, r`마지막 수가 나머지, 앞의 수들이 몫의 계수입니다.`], r`몫 $${poly(qt)}$, 나머지 $${rem}$`, true) };
      }
    ],
    3: [
      () => {
        const [r1, r2] = distinct(-3, 4, 2).sort((x, y) => x - y), a = nz(-4, 4), b = R(-5, 5);
        const m1 = a * r1 + b, m2 = a * r2 + b;
        return { q: r`다항식 $f(x)$ 를 $${fac('x', r1)}$ 로 나눈 나머지가 $${m1}$, $${fac('x', r2)}$ 로 나눈 나머지가 $${m2}$ 일 때, $f(x)$ 를 $${fac('x', r1)}${fac('x', r2)}$ 로 나눈 나머지를 구하시오.`,
          a: sol([r`이차식으로 나눈 나머지는 일차 이하이므로 $R(x)=ax+b$ 로 놓습니다.`, r`$f(${r1})=${expr([[r1, 'a'], [1, 'b']])}=${m1}$, $f(${r2})=${expr([[r2, 'a'], [1, 'b']])}=${m2}$`, r`연립하면 $a=${a},\ b=${b}$`], lin(a, b)) };
      },
      () => {
        const c = pick([1, 2]), n = R(5, 12), odd = n % 2 === 1;
        const ans = odd ? expr([[c ** (n - 1), 'x']]) : `${c ** n}`;
        const f1 = c ** n, f2 = odd ? -(c ** n) : c ** n, mod = c * c;
        return { q: r`$x^{${n}}$ 을 $x^2-${mod}$ 로 나눈 나머지를 구하시오.`,
          a: sol([r`나머지를 $ax+b$ 라 하면 $x^{${n}}=(x^2-${mod})Q(x)+ax+b$ 입니다.`,
            r`$x=${c}$ 대입: $${c}a+b=${f1}$,　$x=-${c}$ 대입: $-${c}a+b=${f2}$`,
            odd ? r`연립하면 $a=${c ** (n - 1)},\ b=0$` : r`연립하면 $a=0,\ b=${c ** n}$`], ans) };
      },
      () => {
        const [r1, r2] = distinct(-2, 3, 2, true), t = R(-3, 5), m = -r1 * r2 * t, s = pick([4, 5]);
        const v = (s - r1) * (s - r2) * (s - t);
        return { q: r`삼차식 $f(x)=x^3+ax^2+bx+c$ 가 $${lin(1, -r1)}$, $${lin(1, -r2)}$ 로 각각 나누어떨어지고 $f(0)=${m}$ 일 때, $f(${s})$ 의 값을 구하시오.`,
          a: sol([r`$f(x)=${fac('x', r1)}${fac('x', r2)}(x-t)$ 로 놓을 수 있습니다. (최고차항의 계수가 1)`,
            r`$f(0)=${par(-r1)}\cdot${par(-r2)}\cdot(-t)=${expr([[-r1 * r2, 't']])}=${m}$ 이므로 $t=${t}$`,
            r`$f(${s})=(${s - r1})(${s - r2})(${s - t})=${v}$`], v) };
      }
    ]
  };

  /* 인수분해 */
  const P2 = {
    1: [
      () => {
        const p = nz(-8, 8), q = nz(-8, 8);
        return { q: r`$${poly([1, p + q, p * q])}$ 을 인수분해하시오.`,
          a: sol([r`합이 $${p + q}$, 곱이 $${p * q}$ 인 두 수는 $${p},\ ${q}$ 입니다.`], facs([-p, -q])) };
      },
      () => {
        const k = R(2, 5), m = R(2, 6);
        return { q: r`$${poly([k, 0, -k * m * m])}$ 을 인수분해하시오.`,
          a: sol([r`공통인수 $${k}$ 로 묶으면 $${k}(x^2-${m * m})$`, r`$x^2-${m}^2=(x+${m})(x-${m})$`], `${k}${facs([m, -m])}`) };
      }
    ],
    2: [
      () => {
        let a, b, p, q;
        do { a = R(1, 3); b = R(1, 2); p = nz(-5, 5); q = nz(-5, 5); } while (gcd(a, p) !== 1 || gcd(b, q) !== 1);
        const c = [a * b, a * q + b * p, p * q];
        return { q: r`$${poly(c)}$ 을 인수분해하시오.`,
          a: sol([r`$${a * b}=${a}\times${b}$, $${p * q}=${p}\times${q}$ 로 놓고 교차해서 곱한 합이 $${c[1]}$ 이 되는 조합을 찾습니다.`], `(${lin(a, p)})(${lin(b, q)})`) };
      },
      () => {
        const roots = distinct(-4, 4, 3, true), c = fromRoots(roots), order = [1, -1, 2, -2, 3, -3, 4, -4];
        const first = order.find(x => roots.includes(x)), tried = order.slice(0, order.indexOf(first) + 1);
        const fails = tried.slice(0, -1).map(x => `f(${x})\\ne0`).join(',\\ ');
        const rest = roots.filter(x => x !== first), qt = poly(fromRoots(rest));
        return { q: r`$${poly(c)}$ 을 인수분해하시오.`,
          a: sol([r`$f(x)=${poly(c)}$ 로 놓고 상수항의 약수를 대입합니다.` + (fails ? r` $${fails}$ 이고` : '') + r` $f(${first})=0$ 이므로 $(${lin(1, -first)})$ 가 인수입니다.`,
            r`조립제법으로 나누면 몫은 $${qt}$ 입니다.`], facs(roots)) };
      },
      () => {
        const p = R(1, 3), q = R(1, 3), s = pick([1, -1]);
        return { q: r`$${expr([[p ** 3, 'x^3'], [s * q ** 3, '']])}$ 을 인수분해하시오.`,
          a: sol([r`$a^3${s > 0 ? '+' : '-'}b^3=(a${s > 0 ? '+' : '-'}b)(a^2${s > 0 ? '-' : '+'}ab+b^2)$ 에 $a=${p}x,\ b=${q}$ 를 대입합니다.`], `(${lin(p, s * q)})(${poly([p * p, -s * p * q, q * q])})`) };
      }
    ],
    3: [
      () => {
        const b = R(1, 3), ts = distinct(b + 1, b + 4, 2), p1 = ts[0] * (ts[0] - b), p2 = ts[1] * (ts[1] - b), A = poly([1, b, 0]);
        const roots = [-ts[0], -(b - ts[0]), -ts[1], -(b - ts[1])];
        return { q: r`$(${A})^2-${p1 + p2}(${A})+${p1 * p2}$ 을 인수분해하시오.`,
          a: sol([r`$A=${A}$ 로 치환하면 $A^2-${p1 + p2}A+${p1 * p2}=(A-${p1})(A-${p2})$`,
            r`$${A}-${p1}=${fac('x', -ts[0])}${fac('x', -(b - ts[0]))}$,　$${A}-${p2}=${fac('x', -ts[1])}${fac('x', -(b - ts[1]))}$`], facs(roots)) };
      },
      () => {
        const roots = distinct(-4, 4, 4, true), c = fromRoots(roots), order = [1, -1, 2, -2, 3, -3, 4, -4];
        const found = order.filter(x => roots.includes(x)), r1 = found[0], r2 = found[1], rest = roots.filter(x => x !== r1 && x !== r2);
        return { q: r`$${poly(c)}$ 을 인수분해하시오.`,
          a: sol([r`$f(${r1})=0,\ f(${r2})=0$ 이므로 $(${lin(1, -r1)})(${lin(1, -r2)})$ 가 인수입니다.`,
            r`조립제법을 두 번 적용하면 몫은 $${poly(fromRoots(rest))}=${facs(rest)}$ 입니다.`], facs(roots)) };
      },
      () => {
        const [a, b] = distinct(1, 5, 2).sort((x, y) => x - y);
        return { q: r`$${poly([1, 0, -(a * a + b * b), 0, a * a * b * b])}$ 을 인수분해하시오.`,
          a: sol([r`$x^2=A$ 로 치환하면 $A^2-${a * a + b * b}A+${a * a * b * b}=(A-${a * a})(A-${b * b})$`,
            r`$=(x^2-${a * a})(x^2-${b * b})$ 이고 각각 다시 인수분해합니다.`], facs([a, -a, b, -b])) };
      }
    ]
  };

  /* ───────── 2. 방정식과 부등식 ───────── */

  /* 복소수 */
  const UNIT = ['1', 'i', '-1', '-i'];
  const E0 = {
    1: [
      () => {
        const n = R(5, 60), qn = Math.floor(n / 4), m = n % 4, ans = UNIT[m];
        return { q: r`$i^{${n}}$ 의 값을 구하시오. (단, $i=\sqrt{-1}$)`,
          a: sol([r`$i^4=1$ 이므로 지수를 $4$ 로 나눈 나머지를 봅니다. $${n}=4\times${qn}+${m}$`, r`$i^{${n}}=(i^4)^{${qn}}\cdot i^{${m}}=${ans}$`], ans) };
      },
      () => {
        const [a, b, c, d] = [R(-5, 5), nz(-5, 5), R(-5, 5), nz(-5, 5)], m = Math.random() < 0.5;
        const re = m ? a + c : a - c, im = m ? b + d : b - d;
        return { q: r`$(${cx(a, b)})${m ? '+' : '-'}(${cx(c, d)})$ 을 계산하시오.`,
          a: sol([r`실수부분은 실수부분끼리, 허수부분은 허수부분끼리 계산합니다.`, r`실수부분: $${a}${m ? '+' : '-'}${par(c)}=${re}$,　허수부분: $${b}${m ? '+' : '-'}${par(d)}=${im}$`], cx(re, im)) };
      },
      () => {
        const [a, b, c, d] = [nz(-4, 4), nz(-4, 4), nz(-4, 4), nz(-4, 4)];
        const re = a * c - b * d, im = a * d + b * c;
        return { q: r`$(${cx(a, b)})(${cx(c, d)})$ 을 계산하시오.`,
          a: sol([r`$i^2=-1$ 임을 이용하여 전개합니다.`, r`$=${a * c}${sg(a * d)}i${sg(b * c)}i${sg(b * d)}i^2=${a * c}${sg(-b * d)}${sg(a * d + b * c)}i$`], cx(re, im)) };
      }
    ],
    2: [
      () => {
        const a = R(-4, 5), b = nz(-4, 4), c = nz(-3, 3), d = nz(-3, 3), den = c * c + d * d;
        const re = F(a * c + b * d, den), im = F(b * c - a * d, den);
        return { q: r`$\dfrac{${cx(a, b)}}{${cx(c, d)}}$ 를 $p+qi$ 꼴로 나타내시오. ($p,q$ 는 실수)`,
          a: sol([r`분모의 켤레복소수 $${cx(c, -d)}$ 를 분모·분자에 곱합니다.`, r`분모: $(${cx(c, d)})(${cx(c, -d)})=${c}^2+${d}^2=${den}$`, r`분자: $(${cx(a, b)})(${cx(c, -d)})=${cx(a * c + b * d, b * c - a * d)}$`], cxF(re, im)) };
      },
      () => {
        const x = R(-5, 6), y = R(-5, 6), s = x + y, t = x - y;
        return { q: r`$(x+y)+(x-y)i=${cx(s, t)}$ 일 때, 실수 $x,\ y$ 의 값을 구하시오.`,
          a: sol([r`복소수가 서로 같을 조건에서 $x+y=${s},\ x-y=${t}$`, r`두 식을 더하면 $2x=${s + t}$, 빼면 $2y=${s - t}$`], `x=${x},\ y=${y}`) };
      },
      () => {
        const a = nz(-4, 4), b = nz(-4, 4);
        return { q: r`$(${cx(a, b)})^2$ 을 계산하시오.`,
          a: sol([r`$(${cx(a, b)})^2=${a * a}${sg(2 * a * b)}i${sg(b * b)}i^2$`, r`$i^2=-1$ 이므로 $=${a * a - b * b}${sg(2 * a * b)}i$`], cx(a * a - b * b, 2 * a * b)) };
      }
    ],
    3: [
      () => {
        const n = R(10, 100), m = n % 4, ans = ['0', 'i', 'i-1', '-1'][m];
        return { q: r`$i+i^2+i^3+\cdots+i^{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$i+i^2+i^3+i^4=i-1-i+1=0$ 이므로 연속한 4개의 합은 $0$ 입니다.`, r`$${n}=4\times${Math.floor(n / 4)}+${m}$ 이므로 남는 ${m}개의 항만 더하면 됩니다.`], ans) };
      },
      () => {
        const n = R(10, 99), m = n % 4, ans = UNIT[m];
        return { q: r`$\left(\dfrac{1+i}{1-i}\right)^{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{1+i}{1-i}=\dfrac{(1+i)^2}{(1-i)(1+i)}=\dfrac{2i}{2}=i$`, r`따라서 $i^{${n}}$ 이고 $${n}=4\times${Math.floor(n / 4)}+${m}$ 이므로 $${ans}$`], ans) };
      },
      () => {
        const n = R(2, 6), m = n % 4, v = 2 ** n, [re, im] = [[v, 0], [0, v], [-v, 0], [0, -v]][m];
        return { q: r`$(1+i)^{${2 * n}}$ 의 값을 구하시오.`,
          a: sol([r`$(1+i)^2=2i$ 이므로 $(1+i)^{${2 * n}}=(2i)^{${n}}=2^{${n}}\cdot i^{${n}}$`, r`$i^{${n}}=${UNIT[m]}$ 이므로 $${v}\cdot(${UNIT[m]})$`], cx(re, im)) };
      },
      () => {
        const a = nz(-3, 3), b = nz(-3, 3), c = nz(-3, 3), real = Math.random() < 0.5;
        const E = `(x${c < 0 ? '-' : '+'}${abs(c) === 1 ? '' : abs(c)}i)(${cx(a, b)})`;
        const reP = expr([[a, 'x'], [-b * c, '']]), imP = expr([[b, 'x'], [a * c, '']]);
        const x = real ? F(-a * c, b) : F(b * c, a);
        return { q: r`복소수 $z=${E}$ 가 ${real ? '실수' : '순허수'}가 되도록 하는 실수 $x$ 의 값을 구하시오.`,
          a: sol([r`$z=(${reP})+(${imP})i$ 로 정리됩니다.`, real ? r`실수가 되려면 허수부분이 $0$: $${imP}=0$` : r`순허수가 되려면 실수부분이 $0$: $${reP}=0$ (이때 허수부분은 $0$ 이 아님)`], `x=${ftex(x)}`) };
      }
    ]
  };

  /* 이차방정식과 판별식 */
  const E1 = {
    1: [
      () => {
        const [p, q] = [nz(-6, 6), nz(-6, 6)];
        return { q: r`이차방정식 $${poly([1, p + q, p * q])}=0$ 을 푸시오.`,
          a: sol([r`좌변을 인수분해하면 $${facs([-p, -q])}=0$`], p === q ? `x=${-p}` : `x=${-p}\\text{ 또는 }x=${-q}`) };
      },
      () => {
        let a = R(1, 3), b = R(-6, 6), c = R(-5, 5);
        const t = Math.random();
        if (t < 0.3) { const rr = R(-3, 3); b = -2 * a * rr; c = a * rr * rr; }
        else if (t < 0.6) { c = Math.abs(c) + 1; b = R(-2, 2); }
        const D = b * b - 4 * a * c;
        const kind = D > 0 ? '서로 다른 두 실근' : D === 0 ? '중근(실근)' : '서로 다른 두 허근';
        return { q: r`이차방정식 $${poly([a, b, c])}=0$ 의 근의 종류를 판별하시오.`,
          a: sol([r`$D=b^2-4ac=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${D}$`, D > 0 ? r`$D>0$ 이므로 서로 다른 두 실근` : D === 0 ? r`$D=0$ 이므로 중근` : r`$D<0$ 이므로 서로 다른 두 허근`], kind, true) };
      }
    ],
    2: [
      () => {
        const a = R(1, 3), b = 2 * R(-4, 4), c = R(-5, 4), res = quadSol(a, b, c);
        return { q: r`이차방정식 $${poly([a, b, c])}=0$ 을 푸시오.`,
          a: sol([r`$D=b^2-4ac=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${res.D}$`, r`근의 공식 $x=\dfrac{-b\pm\sqrt{D}}{2a}$ 를 이용합니다.`], res.t) };
      },
      () => {
        const p = nz(-4, 4), kind = pick([0, 1, 2]), p2 = p * p;
        const eq = cat(poly([1, 2 * p, 0]), 'k') + '=0';
        const text = ['서로 다른 두 실근을 가질', '중근을 가질', '서로 다른 두 허근을 가질'][kind];
        const ans = [`k<${p2}`, `k=${p2}`, `k>${p2}`][kind];
        const cond = ['D/4>0', 'D/4=0', 'D/4<0'][kind];
        return { q: r`이차방정식 $${eq}$ 이 ${text} 때, 실수 $k$ 의 값 또는 범위를 구하시오.`,
          a: sol([r`$\dfrac{D}{4}=${par(p)}^2-k=${p2}-k$`, r`$${cond}$ 에서 $${p2}-k$ 의 부호를 따집니다.`], ans) };
      }
    ],
    3: [
      () => {
        const c1 = pick([1, 2, 3, -1, -2]), u = R(1, 3), c0 = u * u - c1 * c1, k1 = 2 * c1 - 2 * u, k2 = 2 * c1 + 2 * u;
        const kk = expr([[c1, 'k'], [c0, '']]), lo = Math.min(k1, k2), hi = Math.max(k1, k2);
        return { q: r`이차방정식 $x^2+kx+(${kk})=0$ 이 중근을 가질 때, 실수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`$D=k^2-4(${kk})=${cat('k^2', expr([[-4 * c1, 'k'], [-4 * c0, '']]))}=0$`, r`$${facs([k1, k2], 'k')}=0$ 이므로 $k=${lo}$ 또는 $k=${hi}$`], `k=${lo}\\text{ 또는 }k=${hi}`) };
      },
      () => {
        const a = nz(-4, 4), b = nz(-4, 4), p = -2 * a, q = a * a + b * b;
        return { q: r`실수 $p,q$ 에 대하여 이차방정식 $x^2+px+q=0$ 의 한 근이 $${cx(a, b)}$ 일 때, $p+q$ 의 값을 구하시오.`,
          a: sol([r`계수가 실수이므로 켤레복소수 $${cx(a, -b)}$ 도 근입니다.`, r`근과 계수의 관계: $-p=${a}+${par(a)}=${2 * a}$ 이므로 $p=${p}$`, r`$q=(${cx(a, b)})(${cx(a, -b)})=${a}^2+${b}^2=${q}$`], p + q) };
      },
      () => {
        const p = nz(-3, 3), p2 = p * p, eq = cat(poly([1, -2 * p, 0]), 'k');
        return { q: r`이차함수 $y=${eq}$ 의 그래프가 $x$ 축과 만나지 않도록 하는 실수 $k$ 의 값의 범위를 구하시오.`,
          a: sol([r`$x$ 축과 만나지 않으므로 $${eq}=0$ 이 허근을 가져야 합니다.`, r`$\dfrac{D}{4}=${par(-p)}^2-k=${p2}-k<0$`], `k>${p2}`) };
      }
    ]
  };

  /* 근과 계수의 관계 */
  const E2 = {
    1: [
      () => {
        const a = R(1, 3), b = R(-6, 6), c = R(-6, 6);
        return { q: r`이차방정식 $${poly([a, b, c])}=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha+\beta$ 와 $\alpha\beta$ 의 값을 구하시오.`,
          a: sol([r`$\alpha+\beta=-\dfrac{b}{a}=${ftex(F(-b, a))}$`, r`$\alpha\beta=\dfrac{c}{a}=${ftex(F(c, a))}$`], r`$\alpha+\beta=${ftex(F(-b, a))},\ \alpha\beta=${ftex(F(c, a))}$`, true) };
      },
      () => {
        const [p, q] = [R(-5, 6), R(-5, 6)];
        return { q: r`두 수 $${p},\ ${q}$ 를 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.`,
          a: sol([r`합 $${p}+${par(q)}=${p + q}$, 곱 $${p}\cdot${par(q)}=${p * q}$`, r`$x^2-(\text{합})x+(\text{곱})=0$ 에 대입합니다.`], poly([1, -(p + q), p * q]) + '=0') };
      }
    ],
    2: [
      () => {
        const b = R(-6, 6), c = nz(-6, 6), s = -b, p = c, t = pick([0, 1, 2]);
        const target = [r`\alpha^2+\beta^2`, r`\dfrac{1}{\alpha}+\dfrac{1}{\beta}`, r`(\alpha-\beta)^2`][t];
        const val = [ftex(F(s * s - 2 * p)), ftex(F(s, p)), ftex(F(s * s - 4 * p))][t];
        const how = [r`$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=${s * s}${sg(-2 * p)}$`, r`$\dfrac{1}{\alpha}+\dfrac{1}{\beta}=\dfrac{\alpha+\beta}{\alpha\beta}=\dfrac{${s}}{${p}}$`, r`$(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta=${s * s}${sg(-4 * p)}$`][t];
        return { q: r`이차방정식 $${poly([1, b, c])}=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $${target}$ 의 값을 구하시오.`,
          a: sol([r`근과 계수의 관계에서 $\alpha+\beta=${s},\ \alpha\beta=${p}$`, how], val) };
      },
      () => {
        const p = R(-3, 4), q = pick([2, 3, 5, 6, 7]);
        const A = p === 0 ? `\\sqrt{${q}}` : `${p}+\\sqrt{${q}}`, B = p === 0 ? `-\\sqrt{${q}}` : `${p}-\\sqrt{${q}}`;
        return { q: r`$${A},\ ${B}$ 를 두 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.`,
          a: sol([r`합: $(${A})+(${B})=${2 * p}$`, r`곱: $(${A})(${B})=${p * p}-${q}=${p * p - q}$`], poly([1, -2 * p, p * p - q]) + '=0') };
      }
    ],
    3: [
      () => {
        const s = R(-5, 6), p = R(-5, 6);
        if (Math.random() < 0.5) {
          const S = s + 2, Pd = p + s + 1;
          return { q: r`이차방정식 $${poly([1, -s, p])}=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha+1,\ \beta+1$ 을 두 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.`,
            a: sol([r`$\alpha+\beta=${s},\ \alpha\beta=${p}$`, r`새 두 근의 합: $(\alpha+1)+(\beta+1)=${s}+2=${S}$`, r`새 두 근의 곱: $(\alpha+1)(\beta+1)=\alpha\beta+(\alpha+\beta)+1=${p}${sg(s)}+1=${Pd}$`], poly([1, -S, Pd]) + '=0') };
        }
        const S = s * s - 2 * p, Pd = p * p;
        return { q: r`이차방정식 $${poly([1, -s, p])}=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha^2,\ \beta^2$ 을 두 근으로 하고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.`,
          a: sol([r`$\alpha+\beta=${s},\ \alpha\beta=${p}$`, r`합: $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=${S}$`, r`곱: $\alpha^2\beta^2=(\alpha\beta)^2=${Pd}$`], poly([1, -S, Pd]) + '=0') };
      },
      () => {
        const [m, n] = pick([[1, 2], [1, 3], [2, 3]]), t = R(1, 4), s = (m + n) * t, k = m * n * t * t;
        return { q: r`이차방정식 $x^2-${s}x+k=0$ 의 두 근의 비가 $${m}:${n}$ 일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`두 근을 $${m}t,\ ${n}t$ 라 하면 합: $${m + n}t=${s}$ 이므로 $t=${t}$`, r`두 근은 $${m * t},\ ${n * t}$ 이고 $k=${m * t}\times${n * t}=${k}$`], k) };
      }
    ]
  };

  /* 이차부등식 */
  const ineq = (op, a, b) => {
    if (op === '<') return `${a}<x<${b}`;
    if (op === '≤') return `${a}\\le x\\le ${b}`;
    if (op === '>') return `x<${a}\\text{ 또는 }x>${b}`;
    return `x\\le ${a}\\text{ 또는 }x\\ge ${b}`;
  };
  const opTex = { '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge' };
  const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };

  const E3 = {
    1: [
      () => {
        const [a, b] = distinct(-6, 6, 2).sort((x, y) => x - y), op = pick(['<', '>', '≤', '≥']);
        return { q: r`이차부등식 $${poly([1, -(a + b), a * b])}${opTex[op]}0$ 을 푸시오.`,
          a: sol([r`인수분해하면 $${facs([a, b])}${opTex[op]}0$`, r`아래로 볼록한 포물선에서 ${op === '<' || op === '≤' ? '$x$ 축 아래(두 근 사이)' : '$x$ 축 위(두 근 바깥)'}를 읽습니다.`], ineq(op, a, b)) };
      }
    ],
    2: [
      () => {
        const [a, b] = distinct(-5, 5, 2).sort((x, y) => x - y), op = pick(['<', '>', '≤', '≥']), op2 = flip[op];
        return { q: r`이차부등식 $${poly([-1, a + b, -a * b])}${opTex[op]}0$ 을 푸시오.`,
          a: sol([r`양변에 $-1$ 을 곱하면 부등호의 방향이 바뀝니다. $${poly([1, -(a + b), a * b])}${opTex[op2]}0$`, r`인수분해하면 $${facs([a, b])}${opTex[op2]}0$`], ineq(op2, a, b)) };
      },
      () => {
        const [a, b] = distinct(-5, 5, 2).sort((x, y) => x - y);
        return { q: r`이차부등식 $x^2+px+q<0$ 의 해가 $${a}<x<${b}$ 일 때, $p+q$ 의 값을 구하시오.`,
          a: sol([r`해가 $${a}<x<${b}$ 인 이차부등식은 $${facs([a, b])}<0$`, r`전개하면 $${poly([1, -(a + b), a * b])}<0$ 이므로 $p=${-(a + b)},\ q=${a * b}$`], -(a + b) + a * b) };
      },
      () => {
        const [al, be] = distinct(-4, 4, 2).sort((x, y) => x - y), m = R(1, 3);
        const A = m * (al + be), B = -m * al * be, lead = m === 1 ? '-x^2' : `-${m}x^2`;
        return { q: r`이차부등식 $${lead}+ax+b>0$ 의 해가 $${al}<x<${be}$ 일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`해가 $${al}<x<${be}$ 이므로 $${facs([al, be])}<0$ 입니다. 양변에 $-${m}$ 을 곱하면 $-${m}${facs([al, be])}>0$`,
            r`전개하면 $${poly([-m, A, B])}>0$ 이므로 $a=${A},\ b=${B}$`], A + B) };
      }
    ],
    3: [
      () => {
        let r1, r2;
        do { [r1, r2] = distinct(-3, 4, 2).sort((x, y) => x - y); } while (r1 + r2 === 0);
        const c1 = r1 + r2, c0 = -r1 * r2, kk = lin(c1, c0, 'k');
        return { q: r`모든 실수 $x$ 에 대하여 부등식 $${cat('x^2-2kx', kk)}>0$ 이 성립하도록 하는 실수 $k$ 의 값의 범위를 구하시오.`,
          a: sol([r`모든 실수 $x$ 에서 성립하려면 $D<0$ 이어야 합니다.`, r`$\dfrac{D}{4}=k^2-(${kk})=${poly([1, -c1, -c0], 'k')}<0$`, r`$${facs([r1, r2], 'k')}<0$ 이므로`], `${r1}<k<${r2}`) };
      },
      () => {
        const [a, b] = distinct(-5, 4, 2).sort((x, y) => x - y), [c, d] = distinct(-5, 5, 2).sort((x, y) => x - y);
        const pieces = [], i1 = [a, Math.min(b, c)], i2 = [Math.max(a, d), b];
        if (i1[0] < i1[1]) pieces.push(`${i1[0]}<x<${i1[1]}`);
        if (i2[0] < i2[1]) pieces.push(`${i2[0]}<x<${i2[1]}`);
        const ans = pieces.length ? pieces.join('\\text{ 또는 }') : '\\text{해가 없다}';
        return { q: r`연립부등식 $\begin{cases}${poly([1, -(a + b), a * b])}<0\\ ${poly([1, -(c + d), c * d])}>0\end{cases}$ 의 해를 구하시오.`,
          a: sol([r`첫째 식: $${facs([a, b])}<0$ 이므로 $${a}<x<${b}$`, r`둘째 식: $${facs([c, d])}>0$ 이므로 $x<${c}$ 또는 $x>${d}$`, r`두 해의 공통부분을 수직선에 나타내어 구합니다.`], ans) };
      }
    ]
  };

  Object.assign(window.GEN, {
    polynomial: [P0, P1, P2],
    equation: [E0, E1, E2, E3]
  });
})();

  

/* 문제 생성기 ② 경우의 수 · 행렬 · 도형의 방정식 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, fadd, fsub, fmul, fdiv, ftex, expr, poly, lin, par, sg, cat, fac, facs, sqT, sol, mat, mmul, madd, mscl, rndM, fact, P, C, lineY } = window.H;

  const pf = (p, e) => e === 1 ? `${p}` : `${p}^{${e}}`;
  const nPr = (n, k) => `{}_{${n}}\\mathrm{P}_{${k}}`;
  const nCr = (n, k) => `{}_{${n}}\\mathrm{C}_{${k}}`;

  /* ───────── 3. 경우의 수 ───────── */

  const diceList = s => { const l = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) l.push(`(${a},${b})`); return l; };

  const K0 = {
    1: [
      () => {
        const a = R(3, 9), b = R(3, 9), t = pick([0, 1, 2]);
        const q = [
          r`서로 다른 소설책 ${a}권과 서로 다른 만화책 ${b}권이 있다. 이 중에서 한 권을 고르는 경우의 수를 구하시오.`,
          r`A 지점에서 B 지점까지 가는 버스 노선이 ${a}가지, 지하철 노선이 ${b}가지 있다. 버스 또는 지하철 중 하나를 이용하여 가는 경우의 수를 구하시오.`,
          r`빵 ${a}종류와 떡 ${b}종류 중에서 한 가지를 고르는 경우의 수를 구하시오.`][t];
        return { q, a: sol([r`두 사건이 동시에 일어나지 않으므로 합의 법칙을 씁니다. $${a}+${b}=${a + b}$`], a + b) };
      },
      () => {
        const a = R(3, 8), b = R(3, 8), t = pick([0, 1]);
        const q = [r`상의 ${a}종류, 하의 ${b}종류가 있다. 상의 한 벌과 하의 한 벌을 짝지어 입는 경우의 수를 구하시오.`,
          r`집에서 도서관까지 가는 길이 ${a}가지, 도서관에서 학교까지 가는 길이 ${b}가지 있다. 집에서 도서관을 거쳐 학교까지 가는 경우의 수를 구하시오.`][t];
        return { q, a: sol([r`두 사건이 잇달아 일어나므로 곱의 법칙을 씁니다. $${a}\times${b}=${a * b}$`], a * b) };
      },
      () => {
        const a = R(2, 5), b = R(2, 5), c = R(2, 4);
        return { q: r`메인 요리 ${a}종류, 음료 ${b}종류, 디저트 ${c}종류 중에서 각각 하나씩 골라 세트를 만드는 경우의 수를 구하시오.`,
          a: sol([r`곱의 법칙에 의해 $${a}\times${b}\times${c}=${a * b * c}$`], a * b * c) };
      }
    ],
    2: [
      () => {
        const n = R(3, 7);
        if (Math.random() < 0.5)
          return { q: r`서로 다른 동전 ${n}개를 동시에 던질 때, 나오는 모든 경우의 수를 구하시오.`,
            a: sol([r`동전 한 개는 앞, 뒤 $2$ 가지이므로 곱의 법칙에 의해 $2^{${n}}=${2 ** n}$`], 2 ** n) };
        return { q: r`서로 다른 동전 ${n}개와 주사위 1개를 동시에 던질 때, 나오는 모든 경우의 수를 구하시오.`,
          a: sol([r`$2^{${n}}\times6=${2 ** n}\times6=${2 ** n * 6}$`], 2 ** n * 6) };
      },
      () => {
        const m = R(2, 4), n = R(2, 4), k = R(1, 3);
        return { q: r`A 지점에서 B 지점으로 가는 길이 ${m}가지, B 지점에서 C 지점으로 가는 길이 ${n}가지 있고, A 지점에서 C 지점으로 바로 가는 길이 ${k}가지 있다. A 지점에서 C 지점으로 가는 모든 경우의 수를 구하시오.`,
          a: sol([r`B 지점을 거치는 경우: $${m}\times${n}=${m * n}$ (곱의 법칙)`, r`바로 가는 경우: $${k}$ → 합의 법칙으로 $${m * n}+${k}=${m * n + k}$`], m * n + k) };
      },
      () => {
        const ps = pick([[2, 3], [2, 5], [3, 5], [2, 7]]), [a, b] = [R(1, 4), R(1, 3)];
        return { q: r`$${pf(ps[0], a)}\times${pf(ps[1], b)}$ 의 양의 약수의 개수를 구하시오.`,
          a: sol([r`$${ps[0]}$ 의 거듭제곱 약수 $${a + 1}$ 가지, $${ps[1]}$ 의 거듭제곱 약수 $${b + 1}$ 가지를 곱의 법칙으로 곱합니다.`, r`$(${a}+1)(${b}+1)=${(a + 1) * (b + 1)}$`], (a + 1) * (b + 1)) };
      },
      () => {
        const m = R(4, 7);
        if (Math.random() < 0.5)
          return { q: r`$0,1,2,\cdots,${m}$ 의 숫자 중에서 서로 다른 숫자 $3$ 개를 택하여 만들 수 있는 세 자리 자연수의 개수를 구하시오.`,
            a: sol([r`백의 자리: $0$ 을 제외한 $${m}$ 가지`, r`십의 자리: 백의 자리에 쓴 수를 뺀 $${m}$ 가지,　일의 자리: $${m - 1}$ 가지`, r`$${m}\times${m}\times${m - 1}=${m * m * (m - 1)}$`], m * m * (m - 1)) };
        return { q: r`$0,1,2,\cdots,${m}$ 의 숫자를 중복하여 사용할 수 있을 때, 만들 수 있는 세 자리 자연수의 개수를 구하시오.`,
          a: sol([r`백의 자리: $${m}$ 가지,　십의 자리와 일의 자리: 각각 $${m + 1}$ 가지`, r`$${m}\times${m + 1}\times${m + 1}=${m * (m + 1) ** 2}$`], m * (m + 1) ** 2) };
      },
      () => {
        const s = R(4, 10), l = diceList(s);
        return { q: r`서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 합이 $${s}$ 인 경우의 수를 구하시오.`,
          a: sol([r`$(\text{첫째},\ \text{둘째})$ 로 나타내면 $${l.join(',\\ ')}$`], l.length) };
      }
    ],
    3: [
      () => {
        const m = pick([3, 4, 5]), sums = []; let tot = 0;
        for (let s = 2; s <= 12; s++) if (s % m === 0) { const c = diceList(s).length; sums.push(`${s}\\text{일 때 }${c}`); tot += c; }
        return { q: r`서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 합이 $${m}$ 의 배수인 경우의 수를 구하시오.`,
          a: sol([r`합이 $${m}$ 의 배수인 경우를 나눕니다. 합의 법칙을 이용합니다.`, r`$${sums.join(',\\ ')}$ (가지)`], tot) };
      },
      () => {
        const even = Math.random() < 0.5;
        return { q: r`서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 곱이 ${even ? '짝수' : '홀수'}인 경우의 수를 구하시오.`,
          a: sol(even ? [r`전체 $36$ 가지에서 곱이 홀수인 경우(둘 다 홀수)를 뺍니다.`, r`곱이 홀수: $3\times3=9$ 가지이므로 $36-9=27$`] : [r`곱이 홀수이려면 두 눈이 모두 홀수여야 합니다.`, r`$3\times3=9$`], even ? 27 : 9) };
      },
      () => {
        const a = R(1, 4), b = R(1, 3), c = R(1, 2), tot = (a + 1) * (b + 1) * (c + 1), ev = a * (b + 1) * (c + 1);
        if (Math.random() < 0.5)
          return { q: r`$2^{${a}}\times3^{${b}}\times${pf(5, c)}$ 의 양의 약수의 개수를 구하시오.`,
            a: sol([r`$(${a}+1)(${b}+1)(${c}+1)=${tot}$`], tot) };
        return { q: r`$2^{${a}}\times3^{${b}}\times${pf(5, c)}$ 의 양의 약수 중 짝수의 개수를 구하시오.`,
          a: sol([r`짝수이려면 $2$ 를 적어도 한 번 포함해야 하므로 $2$ 의 지수는 $1$ ~ $${a}$ 중 하나입니다: $${a}$ 가지`, r`$${a}\times(${b}+1)\times(${c}+1)=${ev}$`], ev) };
      },
      () => {
        const m = R(4, 7), e = Math.floor(m / 2), v = m * (m - 1) + e * (m - 1) ** 2;
        return { q: r`$0,1,2,\cdots,${m}$ 의 숫자 중에서 서로 다른 숫자 $3$ 개를 택하여 만들 수 있는 세 자리 짝수의 개수를 구하시오.`,
          a: sol([r`일의 자리가 $0$ 인 경우: $${m}\times${m - 1}=${m * (m - 1)}$`, r`일의 자리가 $0$ 이 아닌 짝수($${e}$ 가지)인 경우: 백의 자리 $${m - 1}$ 가지, 십의 자리 $${m - 1}$ 가지이므로 $${e}\times${m - 1}\times${m - 1}=${e * (m - 1) ** 2}$`, r`합의 법칙으로 $${m * (m - 1)}+${e * (m - 1) ** 2}=${v}$`], v) };
      }
    ]
  };

  const K1 = {
    1: [
      () => {
        const n = R(5, 9), k = R(2, 4);
        return { q: r`$${nPr(n, k)}$ 의 값을 구하시오.`,
          a: sol([r`$${nPr(n, k)}$ 은 $${n}$ 부터 시작해 $${k}$ 개의 수를 곱합니다.`, r`$=${Array.from({ length: k }, (_, i) => n - i).join('\\times')}=${P(n, k)}$`], P(n, k)) };
      },
      () => {
        const n = R(4, 7);
        return { q: r`$${n}!$ 의 값을 구하시오.`, a: sol([r`$${n}!=${Array.from({ length: n }, (_, i) => n - i).join('\\times')}$`], fact(n)) };
      },
      () => {
        const n = R(5, 9), k = R(2, 4);
        return { q: r`서로 다른 ${n}권의 책 중에서 ${k}권을 뽑아 책꽂이에 일렬로 꽂는 방법의 수를 구하시오.`,
          a: sol([r`순서가 있으므로 순열입니다. $${nPr(n, k)}=${Array.from({ length: k }, (_, i) => n - i).join('\\times')}=${P(n, k)}$`], P(n, k)) };
      }
    ],
    2: [
      () => {
        const n = R(4, 7), v = 2 * fact(n - 1);
        return { q: r`${n}명의 학생이 일렬로 설 때, 특정한 두 학생 A, B 가 이웃하여 서는 경우의 수를 구하시오.`,
          a: sol([r`A, B 를 한 묶음으로 보고 $${n - 1}$ 개를 나열: $${n - 1}!=${fact(n - 1)}$`, r`묶음 안에서 A, B 의 자리를 바꾸는 경우: $2!=2$`, r`$${fact(n - 1)}\times2=${v}$`], v) };
      },
      () => {
        const n = R(4, 6), v = fact(n) - 2 * fact(n - 1);
        return { q: r`${n}명의 학생이 일렬로 설 때, 특정한 두 학생 A, B 가 이웃하지 않는 경우의 수를 구하시오.`,
          a: sol([r`(전체) $-$ (A, B 가 이웃하는 경우) 로 구합니다.`, r`전체: $${n}!=${fact(n)}$,　이웃하는 경우: $${n - 1}!\times2=${2 * fact(n - 1)}$`, r`$${fact(n)}-${2 * fact(n - 1)}=${v}$`], v) };
      },
      () => {
        const n = R(5, 8), k = R(3, 4), v = P(n - 1, k - 1);
        return { q: r`서로 다른 ${n}명 중에서 ${k}명을 뽑아 일렬로 세울 때, 특정한 한 명이 맨 앞에 서는 경우의 수를 구하시오.`,
          a: sol([r`맨 앞은 특정한 한 명으로 정해졌으므로 나머지 $${n - 1}$ 명 중 $${k - 1}$ 명을 뽑아 나열합니다.`, r`$${nPr(n - 1, k - 1)}=${v}$`], v) };
      },
      () => {
        const m = R(2, 4), f = R(2, 4), v = fact(m) * fact(f + 1);
        return { q: r`남학생 ${m}명과 여학생 ${f}명이 일렬로 설 때, 남학생끼리 이웃하여 서는 경우의 수를 구하시오.`,
          a: sol([r`남학생 $${m}$ 명을 한 묶음으로 보면 (묶음 1개 + 여학생 ${f}명) $=${f + 1}$ 개를 나열: $${f + 1}!=${fact(f + 1)}$`, r`묶음 안에서 남학생끼리 자리를 바꾸는 경우: $${m}!=${fact(m)}$`, r`$${fact(f + 1)}\times${fact(m)}=${v}$`], v) };
      }
    ],
    3: [
      () => {
        const a = R(3, 5), b = R(2, 4), v = fact(a) * P(a + 1, b);
        return { q: r`남학생 ${a}명과 여학생 ${b}명이 일렬로 설 때, 여학생끼리는 서로 이웃하지 않도록 서는 경우의 수를 구하시오.`,
          a: sol([r`남학생 $${a}$ 명을 먼저 세웁니다: $${a}!=${fact(a)}$`, r`남학생 사이사이와 양 끝, 모두 $${a + 1}$ 곳 중 $${b}$ 곳에 여학생을 세웁니다: $${nPr(a + 1, b)}=${P(a + 1, b)}$`, r`$${fact(a)}\times${P(a + 1, b)}=${v}$`], v) };
      },
      () => {
        const a = R(3, 5), b = R(2, 4), v = P(a, 2) * fact(a + b - 2);
        return { q: r`남학생 ${a}명과 여학생 ${b}명이 일렬로 설 때, 양 끝에 모두 남학생이 서는 경우의 수를 구하시오.`,
          a: sol([r`양 끝에 설 남학생을 뽑아 세웁니다: $${nPr(a, 2)}=${P(a, 2)}$`, r`나머지 $${a + b - 2}$ 명을 가운데에 세웁니다: $${a + b - 2}!=${fact(a + b - 2)}$`, r`$${P(a, 2)}\times${fact(a + b - 2)}=${v}$`], v) };
      },
      () => {
        const n = R(5, 9), k = R(3, 4), v = C(n - 1, k - 1) * fact(k);
        return { q: r`서로 다른 ${n}개의 문자 중에서 ${k}개를 택하여 일렬로 나열할 때, 특정한 문자 a 를 반드시 포함하는 경우의 수를 구하시오.`,
          a: sol([r`a 를 포함하여 ${k}개를 뽑는 방법: 나머지 $${n - 1}$ 개 중 $${k - 1}$ 개를 뽑으므로 $${nCr(n - 1, k - 1)}=${C(n - 1, k - 1)}$`, r`뽑은 ${k}개를 일렬로 나열: $${k}!=${fact(k)}$`, r`$${C(n - 1, k - 1)}\times${fact(k)}=${v}$`], v) };
      }
    ]
  };

  const K2 = {
    1: [
      () => {
        const n = R(5, 10), k = R(2, 4);
        const num = Array.from({ length: k }, (_, i) => n - i).join('\\times'), den = Array.from({ length: k }, (_, i) => k - i).join('\\times');
        return { q: r`$${nCr(n, k)}$ 의 값을 구하시오.`,
          a: sol([r`$${nCr(n, k)}=\dfrac{${num}}{${den}}=${C(n, k)}$`], C(n, k)) };
      },
      () => {
        const n = R(8, 12), k = n - R(1, 2), s = n - k, den = s === 1 ? '1' : '2\\times1', num = s === 1 ? `${n}` : `${n}\\times${n - 1}`;
        return { q: r`$${nCr(n, k)}$ 의 값을 구하시오.`,
          a: sol([r`$${nCr(n, k)}=${nCr(n, s)}$ 임을 이용하면 계산이 쉽습니다.`, r`$${nCr(n, s)}=\dfrac{${num}}{${den}}=${C(n, k)}$`], C(n, k)) };
      }
    ],
    2: [
      () => {
        const n = R(6, 10), k = R(3, 4), v = C(n - 1, k - 1);
        return { q: r`${n}명 중에서 ${k}명을 뽑을 때, 특정한 한 명이 반드시 뽑히는 경우의 수를 구하시오.`,
          a: sol([r`특정한 한 명은 이미 뽑혔다고 생각하고 나머지 $${n - 1}$ 명 중 $${k - 1}$ 명을 뽑습니다.`, r`$${nCr(n - 1, k - 1)}=${v}$`], v) };
      },
      () => {
        const m = R(4, 6), f = R(3, 5), a = R(1, 3), b = R(1, 2), v = C(m, a) * C(f, b);
        return { q: r`남학생 ${m}명, 여학생 ${f}명 중에서 남학생 ${a}명, 여학생 ${b}명을 뽑는 경우의 수를 구하시오.`,
          a: sol([r`남학생 뽑기: $${nCr(m, a)}=${C(m, a)}$,　여학생 뽑기: $${nCr(f, b)}=${C(f, b)}$`, r`곱의 법칙: $${C(m, a)}\times${C(f, b)}=${v}$`], v) };
      },
      () => {
        const m = R(3, 5), f = R(3, 5), k = 3, v = C(m + f, k) - C(f, k);
        return { q: r`남학생 ${m}명, 여학생 ${f}명 중에서 ${k}명을 뽑을 때, 남학생이 적어도 한 명 포함되는 경우의 수를 구하시오.`,
          a: sol([r`여사건(남학생이 한 명도 없는 경우 = 모두 여학생)을 이용합니다.`, r`전체: $${nCr(m + f, k)}=${C(m + f, k)}$,　모두 여학생: $${nCr(f, k)}=${C(f, k)}$`, r`$${C(m + f, k)}-${C(f, k)}=${v}$`], v) };
      },
      () => {
        const n = R(5, 12), v = n * (n - 1) / 2;
        return { q: r`$${nCr('n', 2)}=${v}$ 일 때, 자연수 $n$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{n(n-1)}{2}=${v}$ 이므로 $n(n-1)=${2 * v}=${n}\times${n - 1}$`], n) };
      }
    ],
    3: [
      () => {
        const m = R(3, 5), n = R(3, 5), v = C(m, 2) * C(n, 2);
        return { q: r`평행한 직선 ${m}개와 이 직선들과 만나는 또 다른 평행한 직선 ${n}개로 만들어지는 평행사변형의 개수를 구하시오.`,
          a: sol([r`첫째 평행선 묶음에서 $2$ 개: $${nCr(m, 2)}=${C(m, 2)}$,　둘째 묶음에서 $2$ 개: $${nCr(n, 2)}=${C(n, 2)}$`, r`곱의 법칙: $${C(m, 2)}\times${C(n, 2)}=${v}$`], v) };
      },
      () => {
        const n = R(5, 12), v = n * (n - 3) / 2;
        return { q: r`볼록 ${n}각형의 대각선의 개수를 구하시오.`,
          a: sol([r`꼭짓점 $${n}$ 개 중 $2$ 개를 이어 만든 선분: $${nCr(n, 2)}=${C(n, 2)}$`, r`이 중 변의 개수 $${n}$ 을 빼면 $${C(n, 2)}-${n}=${v}$`], v) };
      },
      () => {
        const n = R(6, 9), k = R(3, 4), v = C(n, 3) - C(k, 3);
        return { q: r`평면 위에 ${n}개의 점이 있다. 이 중 ${k}개의 점은 한 직선 위에 있고, 그 외에는 어느 세 점도 한 직선 위에 있지 않을 때, 세 점을 꼭짓점으로 하는 삼각형의 개수를 구하시오.`,
          a: sol([r`세 점을 뽑는 모든 경우: $${nCr(n, 3)}=${C(n, 3)}$`, r`한 직선 위의 ${k}개 점에서 세 점을 뽑으면 삼각형이 되지 않으므로 $${nCr(k, 3)}=${C(k, 3)}$ 를 뺍니다.`, r`$${C(n, 3)}-${C(k, 3)}=${v}$`], v) };
      },
      () => {
        const n = R(6, 9), v = C(n, 3) - C(n - 2, 3);
        return { q: r`${n}명 중에서 ${3}명의 위원을 뽑을 때, 특정한 두 사람 A, B 중 적어도 한 명이 포함되는 경우의 수를 구하시오.`,
          a: sol([r`여사건(A, B 모두 뽑히지 않는 경우)을 이용합니다.`, r`전체: $${nCr(n, 3)}=${C(n, 3)}$,　A, B 를 제외한 $${n - 2}$ 명 중 $3$ 명: $${nCr(n - 2, 3)}=${C(n - 2, 3)}$`, r`$${C(n, 3)}-${C(n - 2, 3)}=${v}$`], v) };
      }
    ]
  };

  /* ───────── 4. 행렬 ───────── */

  const AF = [
    { t: 'i+j', f: (i, j) => i + j }, { t: 'i\\times j', f: (i, j) => i * j }, { t: '2i-j', f: (i, j) => 2 * i - j },
    { t: 'i^2-j', f: (i, j) => i * i - j }, { t: 'i-2j', f: (i, j) => i - 2 * j }, { t: '3i+j', f: (i, j) => 3 * i + j },
    { t: 'i+2j', f: (i, j) => i + 2 * j }, { t: 'i^2+j', f: (i, j) => i * i + j }, { t: '2i+3j', f: (i, j) => 2 * i + 3 * j },
    { t: 'j-i', f: (i, j) => j - i }, { t: 'i\\times j+1', f: (i, j) => i * j + 1 }, { t: '3i-j', f: (i, j) => 3 * i - j }
  ];
  const AFP = [
    { t: r`\begin{cases}i+j&(i\ge j)\\ i-j&(i<j)\end{cases}`, f: (i, j) => i >= j ? i + j : i - j },
    { t: r`\begin{cases}1&(i=j)\\ i+j&(i\ne j)\end{cases}`, f: (i, j) => i === j ? 1 : i + j },
    { t: r`\begin{cases}i\times j&(i\ge j)\\ 0&(i<j)\end{cases}`, f: (i, j) => i >= j ? i * j : 0 },
    { t: r`\begin{cases}i-j&(i\ge j)\\ 0&(i<j)\end{cases}`, f: (i, j) => i >= j ? i - j : 0 },
    { t: r`\begin{cases}2&(i=j)\\ i+j&(i\ne j)\end{cases}`, f: (i, j) => i === j ? 2 : i + j },
    { t: r`\begin{cases}i+j&(i+j\text{ 가 짝수})\\ 0&(i+j\text{ 가 홀수})\end{cases}`, f: (i, j) => (i + j) % 2 === 0 ? i + j : 0 }
  ];
  const build = (n, m, f) => Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => f(i + 1, j + 1)));

  const M0 = {
    1: [
      () => {
        const o = pick(AF), M = build(2, 2, o.f);
        return { q: r`$i$ 행 $j$ 열의 성분 $a_{ij}$ 가 $a_{ij}=${o.t}$ 인 $2\times2$ 행렬 $A$ 를 구하시오.`,
          a: sol([r`$a_{11}=${M[0][0]},\ a_{12}=${M[0][1]},\ a_{21}=${M[1][0]},\ a_{22}=${M[1][1]}$`], mat(M)) };
      },
      () => {
        const o = pick(AF), M = build(2, 3, o.f);
        return { q: r`$i$ 행 $j$ 열의 성분 $a_{ij}$ 가 $a_{ij}=${o.t}$ 인 $2\times3$ 행렬 $A$ 를 구하시오.`,
          a: sol([r`행이 $2$ 개, 열이 $3$ 개이므로 $i=1,2$,　$j=1,2,3$ 을 차례로 대입합니다.`], mat(M)) };
      }
    ],
    2: [
      () => {
        const x = R(-5, 6), y = R(-5, 6), a = x + y, b = x - y, z = R(-4, 5);
        return { q: r`$\begin{pmatrix}x+y&2\\ ${z}&x-y\end{pmatrix}=\begin{pmatrix}${a}&2\\ ${z}&${b}\end{pmatrix}$ 일 때, 실수 $x,\ y$ 의 값을 구하시오.`,
          a: sol([r`두 행렬이 같으므로 대응하는 성분이 모두 같습니다. $x+y=${a},\ x-y=${b}$`, r`두 식을 더하면 $2x=${a + b}$, 빼면 $2y=${a - b}$`], `x=${x},\\ y=${y}`) };
      },
      () => {
        const o = pick(AF), M = build(3, 2, o.f);
        return { q: r`$i$ 행 $j$ 열의 성분 $a_{ij}$ 가 $a_{ij}=${o.t}$ 인 $3\times2$ 행렬 $A$ 를 구하시오.`,
          a: sol([r`행이 $3$ 개, 열이 $2$ 개입니다.`], mat(M)) };
      }
    ],
    3: [
      () => {
        const o = pick([...AF, ...AFP]), M = build(3, 3, o.f), s = M.flat().reduce((x, y) => x + y, 0);
        return { q: r`$i$ 행 $j$ 열의 성분 $a_{ij}$ 가 $a_{ij}=${o.t}$ 인 $3\times3$ 행렬 $A$ 의 모든 성분의 합을 구하시오.`,
          a: sol([r`$A=${mat(M)}$`, r`모든 성분을 더하면 $${M.map(row => row.reduce((x, y) => x + y, 0)).join('+')}$ (행별 합)`], s) };
      },
      () => {
        const o = pick([...AF, ...AFP]), M = build(3, 3, o.f), s = M[0][0] + M[1][1] + M[2][2];
        return { q: r`$i$ 행 $j$ 열의 성분 $a_{ij}$ 가 $a_{ij}=${o.t}$ 인 $3\times3$ 행렬 $A$ 에서 $a_{11}+a_{22}+a_{33}$ 의 값을 구하시오.`,
          a: sol([r`$a_{11}=${M[0][0]},\ a_{22}=${M[1][1]},\ a_{33}=${M[2][2]}$`], s) };
      }
    ]
  };

  const M1 = {
    1: [
      () => {
        const A = rndM(2, 2, -5, 5), B = rndM(2, 2, -5, 5), k = pick([2, 3, -1, -2]), t = pick([0, 1, 2]);
        if (t === 0) return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $A+B$ 를 구하시오.`, a: sol([r`같은 위치의 성분끼리 더합니다.`], mat(madd(A, B))) };
        if (t === 1) return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $A-B$ 를 구하시오.`, a: sol([r`같은 위치의 성분끼리 뺍니다.`], mat(madd(A, B, -1))) };
        return { q: r`$A=${mat(A)}$ 일 때, $${k === -1 ? '-' : k}A$ 를 구하시오.`, a: sol([r`모든 성분에 $${k}$ 를 곱합니다.`], mat(mscl(A, k))) };
      }
    ],
    2: [
      () => {
        const A = rndM(2, 2, -4, 4), B = rndM(2, 2, -4, 4), a = R(2, 3), b = R(2, 3), s = pick([1, -1]);
        const res = madd(mscl(A, a), mscl(B, b), s);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $${a}A${s > 0 ? '+' : '-'}${b}B$ 를 구하시오.`,
          a: sol([r`$${a}A=${mat(mscl(A, a))},\ ${b}B=${mat(mscl(B, b))}$`], mat(res)) };
      },
      () => {
        const A = rndM(2, 2, -4, 4), X = rndM(2, 2, -4, 4), B = madd(A, X);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $A+X=B$ 를 만족하는 행렬 $X$ 를 구하시오.`,
          a: sol([r`$X=B-A$ 이므로 같은 위치의 성분끼리 뺍니다.`], mat(X)) };
      }
    ],
    3: [
      () => {
        const A = rndM(2, 2, -4, 4), B = rndM(2, 2, -4, 4);
        if (Math.random() < 0.5) {
          const Pm = madd(A, B), Q = madd(A, B, -1);
          return { q: r`두 행렬 $A,\ B$ 에 대하여 $A+B=${mat(Pm)},\ A-B=${mat(Q)}$ 일 때, $A$ 와 $B$ 를 구하시오.`,
            a: sol([r`두 식을 더하면 $2A=${mat(madd(Pm, Q))}$ 이므로 $A=${mat(A)}$`, r`$B=(A+B)-A$ 에서 $B=${mat(B)}$`], r`$A=${mat(A)},\ B=${mat(B)}$`, true) };
        }
        const Pm = madd(mscl(A, 2), B), Q = madd(A, B, -1);
        return { q: r`두 행렬 $A,\ B$ 에 대하여 $2A+B=${mat(Pm)},\ A-B=${mat(Q)}$ 일 때, $A$ 와 $B$ 를 구하시오.`,
          a: sol([r`두 식을 더하면 $3A=${mat(madd(Pm, Q))}$ 이므로 $A=${mat(A)}$`, r`$B=A-(A-B)$ 에서 $B=${mat(B)}$`], r`$A=${mat(A)},\ B=${mat(B)}$`, true) };
      }
    ]
  };

  const M2 = {
    1: [
      () => {
        const A = rndM(2, 2, -2, 3), B = rndM(2, 2, -2, 3), M = mmul(A, B);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $AB$ 를 구하시오.`,
          a: sol([r`$AB$ 의 $(i,j)$ 성분은 $A$ 의 $i$ 행과 $B$ 의 $j$ 열의 성분을 차례로 곱해 더한 값입니다.`, r`$(1,1)$ 성분: $${A[0][0]}\cdot${par(B[0][0])}+${par(A[0][1])}\cdot${par(B[1][0])}=${M[0][0]}$`], mat(M)) };
      }
    ],
    2: [
      () => {
        const A = rndM(2, 3, -2, 3), B = rndM(3, 2, -2, 3), M = mmul(A, B);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $AB$ 를 구하시오.`,
          a: sol([r`$A$ 는 $2\times3$, $B$ 는 $3\times2$ 행렬이므로 $AB$ 는 $2\times2$ 행렬입니다.`], mat(M)) };
      },
      () => {
        const A = rndM(2, 2, -3, 3), M = mmul(A, A);
        return { q: r`$A=${mat(A)}$ 일 때, $A^2$ 을 구하시오.`, a: sol([r`$A^2=A\cdot A$ 를 계산합니다.`], mat(M)) };
      },
      () => {
        const A = rndM(2, 2, -2, 3), B = rndM(2, 2, -2, 3);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $AB$ 와 $BA$ 를 각각 구하시오.`,
          a: sol([r`$AB=${mat(mmul(A, B))}$`, r`$BA=${mat(mmul(B, A))}$`], r`$AB=${mat(mmul(A, B))},\ BA=${mat(mmul(B, A))}$`, true) };
      }
    ],
    3: [
      () => {
        const k = nz(-3, 3), n = R(10, 100);
        return { q: r`$A=${mat([[1, k], [0, 1]])}$ 일 때, $A^{${n}}$ 을 구하시오.`,
          a: sol([r`$A^2=${mat([[1, 2 * k], [0, 1]])},\ A^3=${mat([[1, 3 * k], [0, 1]])}$ 이므로 규칙을 찾으면 $A^n=\begin{pmatrix}1&${k}n\\0&1\end{pmatrix}$`], mat([[1, n * k], [0, 1]])) };
      },
      () => {
        const n = R(10, 100), m = n % 4, A = [[0, -1], [1, 0]];
        const res = [[[1, 0], [0, 1]], A, [[-1, 0], [0, -1]], [[0, 1], [-1, 0]]][m];
        return { q: r`$A=${mat(A)}$ 일 때, $A^{${n}}$ 을 구하시오.`,
          a: sol([r`$A^2=${mat([[-1, 0], [0, -1]])}=-E$,　$A^4=E$ ($E$ 는 단위행렬) 이므로 $4$ 개씩 반복됩니다.`, r`$${n}=4\times${Math.floor(n / 4)}+${m}$ 이므로 $A^{${n}}=A^{${m}}$ 과 같습니다.`], mat(res)) };
      },
      () => {
        const a = pick([2, 3]), b = pick([-2, -1, 2]), n = R(3, 5);
        return { q: r`$A=${mat([[a, 0], [0, b]])}$ 일 때, $A^{${n}}$ 을 구하시오.`,
          a: sol([r`대각성분이 아닌 성분이 $0$ 이면 대각성분만 거듭제곱하면 됩니다.`], mat([[a ** n, 0], [0, b ** n]])) };
      },
      () => {
        const A = rndM(2, 2, -2, 2), B = rndM(2, 2, -2, 2), D = madd(mmul(B, A), mmul(A, B), -1);
        return { q: r`$A=${mat(A)},\ B=${mat(B)}$ 일 때, $(A+B)^2-(A^2+2AB+B^2)$ 을 구하시오.`,
          a: sol([r`$(A+B)^2=A^2+AB+BA+B^2$ 이므로 주어진 식은 $BA-AB$ 입니다.`, r`$AB=${mat(mmul(A, B))},\ BA=${mat(mmul(B, A))}$`], mat(D)) };
      }
    ]
  };

  /* ───────── 5. 도형의 방정식 ───────── */

  const pt = (n, x, y) => `\\mathrm{${n}}(${x},${y})`;
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
  const sqx = (v, c) => c === 0 ? `${v}^2` : `(${v}${c > 0 ? '-' : '+'}${abs(c)})^2`;
  const circ = (a, b, r2) => `${sqx('x', a)}+${sqx('y', b)}=${r2}`;

  const G0 = {
    1: [
      () => {
        const [x1, y1] = [R(-5, 5), R(-5, 5)];
        let dx, dy;
        if (Math.random() < 0.5) { const t = pick(TRI); [dx, dy] = Math.random() < 0.5 ? [t[0], t[1]] : [t[1], t[0]]; dx *= pick([1, -1]); dy *= pick([1, -1]); }
        else { dx = nz(-5, 5); dy = nz(-5, 5); }
        const d2 = dx * dx + dy * dy;
        return { q: r`두 점 $${pt('A', x1, y1)},\ ${pt('B', x1 + dx, y1 + dy)}$ 사이의 거리를 구하시오.`,
          a: sol([r`$\overline{\mathrm{AB}}=\sqrt{(${x1 + dx}-${par(x1)})^2+(${y1 + dy}-${par(y1)})^2}=\sqrt{${dx * dx}+${dy * dy}}=\sqrt{${d2}}$`], sqT(d2)) };
      },
      () => {
        const [x1, y1] = [R(-5, 5), R(-5, 5)], [hx, hy] = [nz(-4, 4), nz(-4, 4)];
        return { q: r`두 점 $${pt('A', x1, y1)},\ ${pt('B', x1 + 2 * hx, y1 + 2 * hy)}$ 을 이은 선분 $\mathrm{AB}$ 의 중점의 좌표를 구하시오.`,
          a: sol([r`중점은 $\left(\dfrac{x_1+x_2}{2},\ \dfrac{y_1+y_2}{2}\right)$ 입니다.`], `(${x1 + hx},\\ ${y1 + hy})`) };
      }
    ],
    2: [
      () => {
        const m = R(1, 4), n = R(1, 4), A = [R(-5, 5), R(-5, 5)], d = [nz(-3, 3), nz(-3, 3)];
        const B = [A[0] + (m + n) * d[0], A[1] + (m + n) * d[1]], Pt = [A[0] + m * d[0], A[1] + m * d[1]];
        return { q: r`두 점 $${pt('A', ...A)},\ ${pt('B', ...B)}$ 에 대하여 선분 $\mathrm{AB}$ 를 $${m}:${n}$ 으로 내분하는 점의 좌표를 구하시오.`,
          a: sol([r`$x=\dfrac{${m}\cdot${par(B[0])}+${n}\cdot${par(A[0])}}{${m}+${n}}=${Pt[0]},\quad y=\dfrac{${m}\cdot${par(B[1])}+${n}\cdot${par(A[1])}}{${m}+${n}}=${Pt[1]}$`], `(${Pt[0]},\\ ${Pt[1]})`) };
      },
      () => {
        const [m, n] = pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3]]), A = [R(-5, 5), R(-5, 5)], d = [nz(-3, 3), nz(-3, 3)];
        const B = [A[0] + (m - n) * d[0], A[1] + (m - n) * d[1]], Pt = [A[0] + m * d[0], A[1] + m * d[1]];
        return { q: r`두 점 $${pt('A', ...A)},\ ${pt('B', ...B)}$ 에 대하여 선분 $\mathrm{AB}$ 를 $${m}:${n}$ 으로 외분하는 점의 좌표를 구하시오.`,
          a: sol([r`외분점은 $\left(\dfrac{mx_2-nx_1}{m-n},\ \dfrac{my_2-ny_1}{m-n}\right)$ 입니다.`, r`$x=\dfrac{${m}\cdot${par(B[0])}-${n}\cdot${par(A[0])}}{${m}-${n}}=${Pt[0]},\quad y=\dfrac{${m}\cdot${par(B[1])}-${n}\cdot${par(A[1])}}{${m}-${n}}=${Pt[1]}$`], `(${Pt[0]},\\ ${Pt[1]})`) };
      },
      () => {
        const A = [R(-5, 5), R(-5, 5)], B = [R(-5, 5), R(-5, 5)], G = [R(-3, 3), R(-3, 3)], Cc = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
        return { q: r`세 점 $${pt('A', ...A)},\ ${pt('B', ...B)},\ ${pt('C', ...Cc)}$ 을 꼭짓점으로 하는 삼각형 $\mathrm{ABC}$ 의 무게중심의 좌표를 구하시오.`,
          a: sol([r`무게중심은 $\left(\dfrac{x_1+x_2+x_3}{3},\ \dfrac{y_1+y_2+y_3}{3}\right)$ 입니다.`, r`$x=\dfrac{${A[0]}+${par(B[0])}+${par(Cc[0])}}{3}=${G[0]},\quad y=\dfrac{${A[1]}+${par(B[1])}+${par(Cc[1])}}{3}=${G[1]}$`], `(${G[0]},\\ ${G[1]})`) };
      }
    ],
    3: [
      () => {
        let A, B, Cc;
        do { A = [R(-4, 4), R(-4, 4)]; B = [R(-4, 4), R(-4, 4)]; Cc = [R(-4, 4), R(-4, 4)]; }
        while ((B[0] - A[0]) * (Cc[1] - A[1]) - (B[1] - A[1]) * (Cc[0] - A[0]) === 0);
        const D = [A[0] + Cc[0] - B[0], A[1] + Cc[1] - B[1]];
        return { q: r`평행사변형 $\mathrm{ABCD}$ 에서 $${pt('A', ...A)},\ ${pt('B', ...B)},\ ${pt('C', ...Cc)}$ 일 때, 꼭짓점 $\mathrm{D}$ 의 좌표를 구하시오.`,
          a: sol([r`평행사변형의 두 대각선 $\mathrm{AC},\ \mathrm{BD}$ 는 서로 다른 것을 이등분하므로 두 중점이 같습니다.`, r`$\mathrm{D}(x,y)$ 라 하면 $\dfrac{${A[0]}+${par(Cc[0])}}{2}=\dfrac{${B[0]}+x}{2},\ \dfrac{${A[1]}+${par(Cc[1])}}{2}=\dfrac{${B[1]}+y}{2}$`], `(${D[0]},\\ ${D[1]})`) };
      },
      () => {
        const A = [R(-5, 5), R(-5, 5)], B = [R(-5, 5), R(-5, 5)], G = [R(-3, 3), R(-3, 3)], Cc = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
        return { q: r`삼각형 $\mathrm{ABC}$ 의 두 꼭짓점이 $${pt('A', ...A)},\ ${pt('B', ...B)}$ 이고 무게중심이 $\mathrm{G}(${G[0]},\ ${G[1]})$ 일 때, 꼭짓점 $\mathrm{C}$ 의 좌표를 구하시오.`,
          a: sol([r`$\mathrm{C}(a,b)$ 라 하면 $\dfrac{${A[0]}+${par(B[0])}+a}{3}=${G[0]},\ \dfrac{${A[1]}+${par(B[1])}+b}{3}=${G[1]}$`, r`$a=${3 * G[0]}-${par(A[0] + B[0])}=${Cc[0]},\quad b=${3 * G[1]}-${par(A[1] + B[1])}=${Cc[1]}$`], `(${Cc[0]},\\ ${Cc[1]})`) };
      },
      () => {
        let a, b, c, d;
        do { [a, b, c, d] = [R(-5, 5), nz(-5, 5), R(-5, 5), nz(-5, 5)]; } while (a === c);
        const x = F(c * c + d * d - a * a - b * b, 2 * (c - a));
        return { q: r`$x$ 축 위의 점 $\mathrm{P}$ 에서 두 점 $${pt('A', a, b)},\ ${pt('B', c, d)}$ 에 이르는 거리가 같을 때, 점 $\mathrm{P}$ 의 좌표를 구하시오.`,
          a: sol([r`$\mathrm{P}(x,0)$ 이라 하면 $\overline{\mathrm{PA}}^2=\overline{\mathrm{PB}}^2$ 에서 $(x-${par(a)})^2+${b * b}=(x-${par(c)})^2+${d * d}$`, r`정리하면 $${expr([[-2 * a, 'x'], [a * a + b * b, '']])}=${expr([[-2 * c, 'x'], [c * c + d * d, '']])}$`], `\\left(${ftex(x)},\\ 0\\right)`) };
      }
    ]
  };

  const G1 = {
    1: [
      () => {
        const [x1, y1] = [R(-5, 5), R(-5, 5)], dx = nz(-4, 4), dy = R(-6, 6);
        const m = F(dy, dx);
        return { q: r`두 점 $${pt('A', x1, y1)},\ ${pt('B', x1 + dx, y1 + dy)}$ 를 지나는 직선의 기울기를 구하시오.`,
          a: sol([r`기울기 $=\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{${y1 + dy}-${par(y1)}}{${x1 + dx}-${par(x1)}}=\dfrac{${dy}}{${dx}}$`], ftex(m)) };
      },
      () => {
        const m = nz(-4, 4), [x1, y1] = [R(-4, 4), R(-4, 4)];
        return { q: r`점 $(${x1},\ ${y1})$ 을 지나고 기울기가 $${m}$ 인 직선의 방정식을 $y=ax+b$ 꼴로 구하시오.`,
          a: sol([r`$y-${par(y1)}=${m}(x-${par(x1)})$`, r`정리하면 $y=${lin(m, y1 - m * x1)}$`], `y=${lin(m, y1 - m * x1)}`) };
      }
    ],
    2: [
      () => {
        const m = nz(-4, 4), n = R(-5, 5), [x1, y1] = [R(-4, 4), R(-4, 4)], par_ = Math.random() < 0.5;
        const sl = par_ ? F(m) : F(-1, m), ic = par_ ? F(y1 - m * x1) : fadd(F(y1), F(x1, m));
        return { q: r`직선 $y=${lin(m, n)}$ 에 ${par_ ? '평행' : '수직'}하고 점 $(${x1},\ ${y1})$ 을 지나는 직선의 방정식을 구하시오.`,
          a: sol([par_ ? r`평행한 직선은 기울기가 같으므로 기울기는 $${m}$` : r`수직인 두 직선의 기울기의 곱은 $-1$ 이므로 기울기는 $${ftex(sl)}$`, r`점 $(${x1},\ ${y1})$ 을 지나므로 $y-${par(y1)}=${ftex(sl)}(x-${par(x1)})$`], lineY(sl, ic)) };
      },
      () => {
        const t = pick(TRI), [a0, b0] = Math.random() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], a = a0 * pick([1, -1]), b = b0 * pick([1, -1]), h = t[2];
        const c = R(-10, 10), [x1, y1] = [R(-5, 5), R(-5, 5)], num = abs(a * x1 + b * y1 + c), d = F(num, h);
        return { q: r`점 $(${x1},\ ${y1})$ 에서 직선 $${expr([[a, 'x'], [b, 'y'], [c, '']])}=0$ 까지의 거리를 구하시오.`,
          a: sol([r`$d=\dfrac{|${a}\cdot${par(x1)}+${b}\cdot${par(y1)}${sg(c)}|}{\sqrt{${a}^2+${b}^2}}=\dfrac{${num}}{${h}}$`], ftex(d)) };
      }
    ],
    3: [
      () => {
        let x1, y1, x2, y2;
        do { [x1, y1, x2, y2] = [R(-4, 4), R(-4, 4), R(-4, 4), R(-4, 4)]; } while (x1 === x2 || y1 === y2);
        const y3 = R(-6, 6), k = fadd(F(x1), fdiv(F((y3 - y1) * (x2 - x1)), F(y2 - y1)));
        return { q: r`세 점 $${pt('A', x1, y1)},\ ${pt('B', x2, y2)},\ \mathrm{C}(k,\ ${y3})$ 가 한 직선 위에 있도록 하는 $k$ 의 값을 구하시오.`,
          a: sol([r`(직선 $\mathrm{AB}$ 의 기울기) $=$ (직선 $\mathrm{AC}$ 의 기울기) 이어야 합니다.`, r`$\dfrac{${y2}-${par(y1)}}{${x2}-${par(x1)}}=\dfrac{${y3}-${par(y1)}}{k-${par(x1)}}$ 를 풉니다.`], `k=${ftex(k)}`) };
      },
      () => {
        let rr, ss, p, q;
        do { [rr, ss] = distinct(-4, 4, 2, true); p = R(-4, 4); q = R(-4, 4); } while (p === rr * q || p === ss * q);
        const c = rr + ss, prod = rr * ss, lo = Math.min(rr, ss), hi = Math.max(rr, ss), isPar = Math.random() < 0.5;
        const tail = n => n === 0 ? '' : sg(n);
        if (isPar)
          return { q: r`두 직선 $${cat('kx', expr([[-prod, 'y'], [p, '']]))}=0,\ x+(${lin(1, -c, 'k')})y${tail(q)}=0$ 이 서로 평행할 때, 실수 $k$ 의 값을 모두 구하시오.`,
            a: sol([r`평행 조건 $\dfrac{a}{a'}=\dfrac{b}{b'}\ne\dfrac{c}{c'}$ 에서 $k(k-${c})=${-prod}\cdot1$ 즉 $${poly([1, -c, prod], 'k')}=0$`, r`$${facs([rr, ss], 'k')}=0$ 이므로 $k=${lo}$ 또는 $k=${hi}$ (두 직선이 일치하는 경우는 없음)`], `k=${lo}\\text{ 또는 }k=${hi}`) };
        return { q: r`두 직선 $kx+y${tail(p)}=0,\ ${cat(`(${lin(1, -c, 'k')})x`, expr([[prod, 'y'], [q, '']]))}=0$ 이 서로 수직일 때, 실수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`수직 조건 $aa'+bb'=0$ 에서 $k(k-${c})+${prod}=0$ 즉 $${poly([1, -c, prod], 'k')}=0$`, r`$${facs([rr, ss], 'k')}=0$ 이므로 $k=${lo}$ 또는 $k=${hi}$`], `k=${lo}\\text{ 또는 }k=${hi}`) };
      },
      () => {
        const t = pick(TRI), [a0, b0] = Math.random() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], a = a0 * pick([1, -1]), b = b0 * pick([1, -1]), h = t[2];
        const [x1, y1] = [R(-4, 4), R(-4, 4)], d = R(1, 4), base = -(a * x1 + b * y1), k1 = base - d * h, k2 = base + d * h;
        return { q: r`점 $(${x1},\ ${y1})$ 에서 직선 $${cat(expr([[a, 'x'], [b, 'y']]), 'k')}=0$ 까지의 거리가 $${d}$ 일 때, 상수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`$\dfrac{|${a}\cdot${par(x1)}+${b}\cdot${par(y1)}+k|}{\sqrt{${a}^2+${b}^2}}=\dfrac{|k${sg(a * x1 + b * y1)}|}{${h}}=${d}$`, r`$|k${sg(a * x1 + b * y1)}|=${d * h}$ 이므로 $k${sg(a * x1 + b * y1)}=\pm${d * h}$`], `k=${k1}\\text{ 또는 }k=${k2}`) };
      }
    ]
  };

  const G2 = {
    1: [
      () => {
        const [a, b] = [R(-5, 5), R(-5, 5)], rr = R(1, 7);
        return { q: r`중심이 $(${a},\ ${b})$ 이고 반지름의 길이가 $${rr}$ 인 원의 방정식을 구하시오.`,
          a: sol([r`$(x-a)^2+(y-b)^2=r^2$ 에 대입합니다.`], circ(a, b, rr * rr)) };
      },
      () => {
        const [a, b] = [R(-5, 5), R(-5, 5)], sqr = Math.random() < 0.5, r2 = sqr ? R(1, 6) ** 2 : pick([2, 3, 5, 6, 7, 8]);
        return { q: r`원 $${circ(a, b, r2)}$ 의 중심의 좌표와 반지름의 길이를 구하시오.`,
          a: sol([r`$(x-a)^2+(y-b)^2=r^2$ 꼴과 비교합니다.`], r`중심 $(${a},\ ${b})$, 반지름 $${sqT(r2)}$`, true) };
      }
    ],
    2: [
      () => {
        const [a, b] = [R(-4, 4), R(-4, 4)], rr = R(1, 6), Cc = a * a + b * b - rr * rr;
        return { q: r`원 $${cat('x^2+y^2', expr([[-2 * a, 'x'], [-2 * b, 'y'], [Cc, '']]))}=0$ 의 중심의 좌표와 반지름의 길이를 구하시오.`,
          a: sol([r`완전제곱식으로 고칩니다.`, r`$${circ(a, b, rr * rr)}$ 이므로`], r`중심 $(${a},\ ${b})$, 반지름 $${rr}$`, true) };
      },
      () => {
        const [a, b] = [nz(-5, 5), nz(-5, 5)], xAxis = Math.random() < 0.5, rr = abs(xAxis ? b : a);
        return { q: r`중심이 $(${a},\ ${b})$ 이고 ${xAxis ? '$x$' : '$y$'}축에 접하는 원의 방정식을 구하시오.`,
          a: sol([xAxis ? r`$x$ 축에 접하면 (반지름) $=$ (중심의 $y$ 좌표의 절댓값) $=${rr}$` : r`$y$ 축에 접하면 (반지름) $=$ (중심의 $x$ 좌표의 절댓값) $=${rr}$`], circ(a, b, rr * rr)) };
      },
      () => {
        const t = pick(TRI), [a0, b0] = Math.random() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], A = a0 * pick([1, -1]), B = b0 * pick([1, -1]), h = t[2];
        const [a, b] = [R(-4, 4), R(-4, 4)], c = R(-8, 8), num = abs(A * a + B * b + c), rr = F(num, h);
        if (num === 0) return G2[2][2]();
        return { q: r`중심이 $(${a},\ ${b})$ 이고 직선 $${expr([[A, 'x'], [B, 'y'], [c, '']])}=0$ 에 접하는 원의 반지름의 길이를 구하시오.`,
          a: sol([r`접하므로 (반지름) $=$ (중심과 직선 사이의 거리) 입니다.`, r`$\dfrac{|${A}\cdot${par(a)}+${B}\cdot${par(b)}${sg(c)}|}{\sqrt{${A}^2+${B}^2}}=\dfrac{${num}}{${h}}$`], ftex(rr)) };
      }
    ],
    3: [
      () => {
        const m = pick([1, 2, 3, -1, -2]), rr = R(1, 4), k2 = rr * rr * (m * m + 1);
        return { q: r`직선 $y=${expr([[m, 'x']])}+k$ 가 원 $x^2+y^2=${rr * rr}$ 에 접할 때, 상수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`직선 $${expr([[m, 'x'], [-1, 'y'], [1, 'k']])}=0$ 과 원의 중심 $(0,0)$ 사이의 거리가 반지름 $${rr}$ 과 같습니다.`, r`$\dfrac{|k|}{\sqrt{${m}^2+1}}=\dfrac{|k|}{\sqrt{${m * m + 1}}}=${rr}$ 이므로 $|k|=${rr}\sqrt{${m * m + 1}}$`], `k=\\pm${sqT(k2)}`) };
      },
      () => {
        const o = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 15, 17], [0, 4, 4], [5, 0, 5], [0, 7, 7]]);
        const sx = pick([1, -1]), sy = pick([1, -1]), x1 = o[0] * sx, y1 = o[1] * sy, r2 = o[2] * o[2];
        return { q: r`원 $x^2+y^2=${r2}$ 위의 점 $(${x1},\ ${y1})$ 에서의 접선의 방정식을 구하시오.`,
          a: sol([r`원 $x^2+y^2=r^2$ 위의 점 $(x_1,y_1)$ 에서의 접선의 방정식은 $x_1x+y_1y=r^2$ 입니다.`], `${expr([[x1, 'x'], [y1, 'y']])}=${r2}`) };
      },
      () => {
        const [a, b] = [R(-4, 4), R(-4, 4)], [hx, hy] = [nz(-4, 4), nz(-4, 4)], A = [a - hx, b - hy], B = [a + hx, b + hy], r2 = hx * hx + hy * hy;
        return { q: r`두 점 $${pt('A', ...A)},\ ${pt('B', ...B)}$ 를 지름의 양 끝점으로 하는 원의 방정식을 구하시오.`,
          a: sol([r`중심은 선분 $\mathrm{AB}$ 의 중점: $(${a},\ ${b})$`, r`반지름의 제곱은 (중심과 $\mathrm{A}$ 사이 거리)$^2=(${par(A[0])}-${par(a)})^2+(${par(A[1])}-${par(b)})^2=${r2}$`], circ(a, b, r2)) };
      }
    ]
  };

  const G3 = {
    1: [
      () => {
        const [a, b, m, n] = [R(-5, 5), R(-5, 5), nz(-4, 4), nz(-4, 4)];
        return { q: r`점 $(${a},\ ${b})$ 를 $x$ 축의 방향으로 $${m}$ 만큼, $y$ 축의 방향으로 $${n}$ 만큼 평행이동한 점의 좌표를 구하시오.`,
          a: sol([r`$(x,y)\to(x+m,\ y+n)$ 입니다.`], `(${a + m},\\ ${b + n})`) };
      },
      () => {
        const [a, b] = [nz(-6, 6), nz(-6, 6)], t = pick([0, 1, 2, 3]);
        const o = [['$x$ 축', `(${a},\\ ${-b})`], ['$y$ 축', `(${-a},\\ ${b})`], ['원점', `(${-a},\\ ${-b})`], ['직선 $y=x$', `(${b},\\ ${a})`]][t];
        return { q: r`점 $(${a},\ ${b})$ 를 ${o[0]}에 대하여 대칭이동한 점의 좌표를 구하시오.`,
          a: sol([['$y$ 좌표의 부호만 바뀝니다.', '$x$ 좌표의 부호만 바뀝니다.', '$x,\\ y$ 좌표의 부호가 모두 바뀝니다.', '$x,\\ y$ 좌표를 서로 바꿉니다.'][t]], o[1]) };
      }
    ],
    2: [
      () => {
        const m = nz(-4, 4), c = R(-5, 5), [p, q] = [nz(-4, 4), nz(-4, 4)], res = -m * p + c + q;
        return { q: r`직선 $y=${lin(m, c)}$ 을 $x$ 축의 방향으로 $${p}$ 만큼, $y$ 축의 방향으로 $${q}$ 만큼 평행이동한 직선의 방정식을 구하시오.`,
          a: sol([r`$x$ 대신 $x-${par(p)}$, $y$ 대신 $y-${par(q)}$ 를 대입합니다.`, r`$y-${par(q)}=${m}(x-${par(p)})${sg(c)}$`], `y=${lin(m, res)}`) };
      },
      () => {
        const b = R(-4, 4), c = R(-4, 4), [p, q] = [nz(-3, 3), nz(-4, 4)];
        const res = [1, b - 2 * p, p * p - b * p + c + q];
        return { q: r`포물선 $y=${poly([1, b, c])}$ 을 $x$ 축의 방향으로 $${p}$ 만큼, $y$ 축의 방향으로 $${q}$ 만큼 평행이동한 포물선의 방정식을 구하시오.`,
          a: sol([r`$x$ 대신 $x-${par(p)}$, $y$ 대신 $y-${par(q)}$ 를 대입합니다.`, r`$y-${par(q)}=(x-${par(p)})^2${b ? sg(b) + '(x-' + par(p) + ')' : ''}${sg(c)}$ 를 전개하여 정리합니다.`], `y=${poly(res)}`) };
      },
      () => {
        const [a, b] = [R(-4, 4), R(-4, 4)], rr = R(1, 5), [p, q] = [nz(-4, 4), nz(-4, 4)];
        return { q: r`원 $${circ(a, b, rr * rr)}$ 을 $x$ 축의 방향으로 $${p}$ 만큼, $y$ 축의 방향으로 $${q}$ 만큼 평행이동한 원의 방정식을 구하시오.`,
          a: sol([r`평행이동하면 원의 중심만 $(${a},${b})\to(${a + p},${b + q})$ 로 옮겨지고 반지름은 그대로입니다.`], circ(a + p, b + q, rr * rr)) };
      }
    ],
    3: [
      () => {
        const a = nz(-4, 4), b = nz(-4, 4), c = R(-6, 6), t = pick([0, 1, 2, 3]);
        const name = ['$x$ 축', '$y$ 축', '원점', '직선 $y=x$'][t], rep = ['$y$ 대신 $-y$', '$x$ 대신 $-x$', '$x$ 대신 $-x$, $y$ 대신 $-y$', '$x$ 와 $y$ 를 서로 바꿈'][t];
        const co = [[a, -b], [-a, b], [-a, -b], [b, a]][t];
        return { q: r`직선 $${expr([[a, 'x'], [b, 'y'], [c, '']])}=0$ 을 ${name}에 대하여 대칭이동한 직선의 방정식을 구하시오.`,
          a: sol([r`${rep}를 대입합니다.`], `${expr([[co[0], 'x'], [co[1], 'y'], [c, '']])}=0`) };
      },
      () => {
        const b = R(-4, 4), c = R(-4, 4), t = pick([0, 1, 2]);
        const name = ['$x$ 축', '$y$ 축', '원점'][t];
        const res = [[-1, -b, -c], [1, -b, c], [-1, b, -c]][t];
        const rep = [r`$y$ 대신 $-y$ 를 대입하면 $-y=${poly([1, b, c])}$ 이므로 양변에 $-1$ 을 곱합니다.`, r`$x$ 대신 $-x$ 를 대입합니다.`, r`$x$ 대신 $-x$, $y$ 대신 $-y$ 를 대입한 뒤 양변에 $-1$ 을 곱합니다.`][t];
        return { q: r`포물선 $y=${poly([1, b, c])}$ 을 ${name}에 대하여 대칭이동한 포물선의 방정식을 구하시오.`,
          a: sol([rep], `y=${poly(res)}`) };
      },
      () => {
        const [a, b] = [R(-5, 5), R(-5, 5)], [p, q] = [nz(-4, 4), nz(-4, 4)], t = pick([0, 1, 2]);
        const mx = [a + p, b + q];
        const nm = ['$x$ 축', '$y$ 축', '직선 $y=x$'][t], res = [[mx[0], -mx[1]], [-mx[0], mx[1]], [mx[1], mx[0]]][t];
        return { q: r`점 $(${a},\ ${b})$ 를 $x$ 축의 방향으로 $${p}$ 만큼, $y$ 축의 방향으로 $${q}$ 만큼 평행이동한 다음 ${nm}에 대하여 대칭이동한 점의 좌표를 구하시오.`,
          a: sol([r`평행이동: $(${a},\ ${b})\to(${mx[0]},\ ${mx[1]})$`, r`${nm}에 대한 대칭이동: $(${mx[0]},\ ${mx[1]})\to(${res[0]},\ ${res[1]})$`], `(${res[0]},\\ ${res[1]})`) };
      }
    ]
  };

  Object.assign(window.GEN, {
    counting: [K0, K1, K2],
    matrix: [M0, M1, M2],
    geometry: [G0, G1, G2, G3]
  });
})();

  

/* 문제 생성기 ③ 집합과 명제 · 함수와 그래프 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, fadd, fsub, fmul, fdiv, ftex, expr, poly, lin, par, sg, cat, facs, sqT, sol, setT, subset, P, fact, lineY } = window.H;

  /* ───────── 6. 집합과 명제 ───────── */

  const U10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const UT = r`전체집합 $U=\{1,2,3,\cdots,10\}$`;
  const uni = (a, b) => [...new Set([...a, ...b])].sort((x, y) => x - y);
  const inter = (a, b) => a.filter(x => b.includes(x));
  const diff = (a, b) => a.filter(x => !b.includes(x));
  const comp = a => diff(U10, a);

  const S0 = {
    1: [
      () => {
        const A = subset(U10, R(3, 6)), B = subset(U10, R(3, 6)), t = pick([0, 1, 2, 3]);
        const o = [[r`A\cup B`, uni(A, B), r`합집합은 $A$ 또는 $B$ 에 속하는 원소 전체입니다.`],
          [r`A\cap B`, inter(A, B), r`교집합은 $A$ 와 $B$ 에 모두 속하는 원소입니다.`],
          [r`A-B`, diff(A, B), r`차집합 $A-B$ 는 $A$ 에는 속하고 $B$ 에는 속하지 않는 원소입니다.`],
          [r`A^{c}`, comp(A), r`여집합 $A^c$ 는 전체집합에서 $A$ 의 원소를 뺀 나머지입니다.`]][t];
        return { q: r`${UT} 의 두 부분집합 $A=${setT(A)},\ B=${setT(B)}$ 에 대하여 $${o[0]}$ 을 구하시오.`, a: sol([o[2]], setT(o[1])) };
      }
    ],
    2: [
      () => {
        const A = subset(U10, R(3, 6)), B = subset(U10, R(3, 6)), t = Math.random() < 0.5;
        const ans = t ? comp(uni(A, B)) : comp(inter(A, B));
        return { q: r`${UT} 의 두 부분집합 $A=${setT(A)},\ B=${setT(B)}$ 에 대하여 $${t ? r`(A\cup B)^c` : r`(A\cap B)^c`}$ 을 구하시오.`,
          a: sol([t ? r`$A\cup B=${setT(uni(A, B))}$ 이므로 그 여집합을 구합니다. (드모르간: $(A\cup B)^c=A^c\cap B^c$)` : r`$A\cap B=${setT(inter(A, B))}$ 이므로 그 여집합을 구합니다. (드모르간: $(A\cap B)^c=A^c\cup B^c$)`], setT(ans)) };
      },
      () => {
        const both = R(2, 8), oa = R(3, 10), ob = R(3, 10), none = R(1, 6), N = oa + ob + both + none, a = oa + both, b = ob + both;
        return { q: r`학생 ${N}명 중에서 수학을 좋아하는 학생이 ${a}명, 영어를 좋아하는 학생이 ${b}명이고, 두 과목 모두 좋아하지 않는 학생이 ${none}명이다. 수학과 영어를 모두 좋아하는 학생 수를 구하시오.`,
          a: sol([r`적어도 한 과목을 좋아하는 학생: $n(A\cup B)=${N}-${none}=${N - none}$`, r`$n(A\cap B)=n(A)+n(B)-n(A\cup B)=${a}+${b}-${N - none}=${both}$`], both) };
      }
    ],
    3: [
      () => {
        const N = R(20, 40), a = R(10, N - 3), b = R(10, N - 3), mx = Math.min(a, b), mn = Math.max(0, a + b - N);
        return { q: r`$n(U)=${N},\ n(A)=${a},\ n(B)=${b}$ 일 때, $n(A\cap B)$ 의 최댓값과 최솟값을 구하시오.`,
          a: sol([r`최댓값: 작은 집합이 큰 집합에 포함될 때이므로 $\min(${a},${b})=${mx}$`, r`최솟값: $n(A\cup B)\le n(U)$ 에서 $n(A\cap B)=${a}+${b}-n(A\cup B)\ge${a}+${b}-${N}=${a + b - N}$` + (a + b - N < 0 ? r` 이고 $n(A\cap B)\ge0$ 이므로 $0$` : '')], r`최댓값 $${mx}$, 최솟값 $${mn}$`, true) };
      },
      () => {
        const [x1, x2, x3] = [R(2, 6), R(2, 6), R(2, 6)], [y12, y13, y23] = [R(1, 4), R(1, 4), R(1, 4)], z = R(1, 3);
        const A = x1 + y12 + y13 + z, B = x2 + y12 + y23 + z, Cc = x3 + y13 + y23 + z, tot = x1 + x2 + x3 + y12 + y13 + y23 + z;
        return { q: r`$n(A)=${A},\ n(B)=${B},\ n(C)=${Cc},\ n(A\cap B)=${y12 + z},\ n(B\cap C)=${y23 + z},\ n(C\cap A)=${y13 + z},\ n(A\cap B\cap C)=${z}$ 일 때, $n(A\cup B\cup C)$ 를 구하시오.`,
          a: sol([r`$n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C)$`, r`$=${A}+${B}+${Cc}-${y12 + z}-${y23 + z}-${y13 + z}+${z}=${tot}$`], tot) };
      }
    ]
  };

  const S1 = {
    1: [
      () => {
        const n = R(3, 9), set = Array.from({ length: n }, (_, i) => i + 1);
        if (Math.random() < 0.5)
          return { q: r`집합 $A=${setT(set)}$ 의 부분집합의 개수를 구하시오.`, a: sol([r`원소가 $${n}$ 개이므로 $2^{${n}}=${2 ** n}$`], 2 ** n) };
        return { q: r`집합 $A=${setT(set)}$ 의 진부분집합의 개수를 구하시오.`, a: sol([r`부분집합은 $2^{${n}}=${2 ** n}$ 개이고, 진부분집합은 자기 자신을 뺀 것이므로 $2^{${n}}-1=${2 ** n - 1}$`], 2 ** n - 1) };
      },
      () => {
        const n = R(3, 12);
        return { q: r`원소가 ${n}개인 집합의 부분집합의 개수를 구하시오.`, a: sol([r`$2^{${n}}=${2 ** n}$`], 2 ** n) };
      }
    ],
    2: [
      () => {
        const n = R(5, 9), inc = R(1, 2), exc = R(0, 2), pool = shuffle(Array.from({ length: n }, (_, i) => i + 1));
        const I = pool.slice(0, inc).sort((x, y) => x - y), E = pool.slice(inc, inc + exc).sort((x, y) => x - y), k = inc + exc;
        const cond = (inc ? `원소 ${I.join(', ')} 를 반드시 포함` : '') + (inc && exc ? '하고 ' : '') + (exc ? `원소 ${E.join(', ')} 를 포함하지 않는` : (inc ? '하는' : ''));
        return { q: r`집합 $A=${setT(Array.from({ length: n }, (_, i) => i + 1))}$ 의 부분집합 중 ${cond} 부분집합의 개수를 구하시오.`,
          a: sol([r`정해진 원소 ${k}개는 넣을지 말지 선택할 수 없으므로, 나머지 $${n}-${k}=${n - k}$ 개의 원소만 선택합니다.`, r`$2^{${n - k}}=${2 ** (n - k)}$`], 2 ** (n - k)) };
      }
    ],
    3: [
      () => {
        const n = R(5, 8), k = R(1, 3), A = Array.from({ length: k }, (_, i) => i + 1), Bt = Array.from({ length: n }, (_, i) => i + 1);
        return { q: r`두 집합 $A=${setT(A)},\ B=${setT(Bt)}$ 에 대하여 $A\subset X\subset B$ 를 만족하는 집합 $X$ 의 개수를 구하시오.`,
          a: sol([r`$X$ 는 $A$ 의 원소 ${k}개를 반드시 포함하고, $B$ 의 나머지 $${n - k}$ 개 원소는 넣을지 말지 자유롭게 정할 수 있습니다.`, r`$2^{${n - k}}=${2 ** (n - k)}$`], 2 ** (n - k)) };
      },
      () => {
        const n = R(5, 9), e = Math.floor(n / 2), v = 2 ** n - 2 ** e;
        return { q: r`집합 $A=${setT(Array.from({ length: n }, (_, i) => i + 1))}$ 의 부분집합 중 홀수인 원소를 적어도 한 개 포함하는 것의 개수를 구하시오.`,
          a: sol([r`여사건(홀수를 하나도 포함하지 않는 경우 = 짝수만으로 이루어진 부분집합)을 이용합니다.`, r`전체: $2^{${n}}=${2 ** n}$,　짝수($${e}$ 개)만 고르는 경우: $2^{${e}}=${2 ** e}$`, r`$${2 ** n}-${2 ** e}=${v}$`], v) };
      },
      () => {
        const n = R(4, 8);
        return { q: r`집합 $A=${setT(Array.from({ length: n }, (_, i) => i + 1))}$ 의 부분집합 중 원소의 개수가 짝수인 것(공집합 포함)의 개수를 구하시오.`,
          a: sol([r`원소 $${n - 1}$ 개는 마음대로 넣거나 빼고, 마지막 원소는 전체 개수가 짝수가 되도록 정하면 됩니다.`, r`$2^{${n - 1}}=${2 ** (n - 1)}$`], 2 ** (n - 1)) };
      }
    ]
  };

  const MULT = [2, 3, 4, 6, 8, 9, 12];
  const COND = ['충분조건이지만 필요조건은 아니다', '필요조건이지만 충분조건은 아니다', '필요충분조건이다', '충분조건도 필요조건도 아니다'];
  const rel = (P1, Q1) => { // 진리집합이 구간일 때 포함관계 (열린구간)
    const pq = Q1[0] <= P1[0] && P1[1] <= Q1[1], qp = P1[0] <= Q1[0] && Q1[1] <= P1[1];
    return pq && qp ? 2 : pq ? 0 : qp ? 1 : 3;
  };

  const S2 = {
    1: [
      () => {
        let n, m; do { n = pick(MULT); m = pick(MULT); } while (n === m);
        const ok = n % m === 0, ask = Math.random() < 0.5;
        if (ask)
          return { q: r`다음 명제의 참, 거짓을 판별하고, 거짓이면 반례를 하나 드시오. 　「자연수 $x$ 가 ${n}의 배수이면 $x$ 는 ${m}의 배수이다.」`,
            a: sol(ok ? [r`${n}의 배수는 모두 ${m}의 배수이므로 참입니다. ($${n}=${m}\times${n / m}$)`] : [r`$x=${n}$ 이면 ${n}의 배수이지만 ${m}의 배수는 아니므로 거짓입니다.`], ok ? '참' : `거짓 (반례: $x=${n}$)`, true) };
        return { q: r`명제 「자연수 $x$ 가 ${n}의 배수이면 $x$ 는 ${m}의 배수이다.」 의 대우를 쓰고, 그 참, 거짓을 판별하시오.`,
          a: sol([r`대우: 「$x$ 가 ${m}의 배수가 아니면 $x$ 는 ${n}의 배수가 아니다.」`, r`명제와 그 대우의 참, 거짓은 항상 같습니다. 원래 명제가 ${ok ? '참' : '거짓'}이므로 대우도 ${ok ? '참' : '거짓'}입니다.`], `대우는 ${ok ? '참' : '거짓'}`, true) };
      },
      () => {
        const [a, b] = distinct(-3, 6, 2), ok = a >= b;
        return { q: r`다음 명제의 참, 거짓을 판별하고, 거짓이면 반례를 하나 드시오. 　「$x>${a}$ 이면 $x>${b}$ 이다.」`,
          a: sol(ok ? [r`$x>${a}$ 인 수는 모두 $x>${b}$ 를 만족하므로 참입니다.`] : [r`$x=${b}$ 는 $x>${a}$ 를 만족하지만 $x>${b}$ 는 만족하지 않으므로 거짓입니다.`], ok ? '참' : `거짓 (반례: $x=${b}$)`, true) };
      }
    ],
    2: [
      () => {
        let n, m; do { n = pick([2, 3, 4, 6, 8, 12]); m = pick([2, 3, 4, 6, 8, 12]); } while (n === m);
        const k = n % m === 0 ? 0 : m % n === 0 ? 1 : 3;
        return { q: r`$p$: $x$ 는 ${n}의 배수,　$q$: $x$ 는 ${m}의 배수 일 때, $p$ 는 $q$ 이기 위한 어떤 조건인지 말하시오.`,
          a: sol([r`$P=\{${n}\text{의 배수}\},\ Q=\{${m}\text{의 배수}\}$`, k === 0 ? r`${n}의 배수는 모두 ${m}의 배수이므로 $P\subset Q$, 즉 $p\Rightarrow q$ 입니다. 역은 성립하지 않습니다.` : k === 1 ? r`${m}의 배수는 모두 ${n}의 배수이므로 $Q\subset P$, 즉 $q\Rightarrow p$ 입니다. $p\Rightarrow q$ 는 성립하지 않습니다.` : r`어느 쪽 포함관계도 성립하지 않으므로 $p\Rightarrow q,\ q\Rightarrow p$ 모두 거짓입니다.`], COND[k], true) };
      },
      () => {
        const a = nz(-4, 4);
        return { q: r`$p$: $x=${a}$,　$q$: $x^2=${a * a}$ 일 때, $p$ 는 $q$ 이기 위한 어떤 조건인지 말하시오.`,
          a: sol([r`$p\Rightarrow q$ 는 참입니다. ($x=${a}$ 이면 $x^2=${a * a}$)`, r`$q\Rightarrow p$ 는 거짓입니다. (반례: $x=${-a}$ 이면 $x^2=${a * a}$ 이지만 $x\ne${a}$)`], COND[0], true) };
      },
      () => {
        let a, b, c, d;
        do { [a, b] = distinct(-5, 5, 2).sort((x, y) => x - y); [c, d] = distinct(-5, 5, 2).sort((x, y) => x - y); } while (a === c && b === d);
        const k = rel([a, b], [c, d]), why = [r`$P\subset Q$ 이므로 $p\Rightarrow q$ (충분조건)`, r`$Q\subset P$ 이므로 $q\Rightarrow p$ (필요조건)`, '', r`$P\not\subset Q$ 이고 $Q\not\subset P$`][k];
        return { q: r`$p$: $${a}<x<${b}$,　$q$: $${c}<x<${d}$ 일 때, $p$ 는 $q$ 이기 위한 어떤 조건인지 말하시오.`,
          a: sol([r`진리집합을 수직선에 나타내어 포함관계를 봅니다. $P=(${a},${b}),\ Q=(${c},${d})$`, why], COND[k], true) };
      }
    ],
    3: [
      () => {
        const al = R(-6, -1), be = R(2, 8), suff = Math.random() < 0.5;
        let s, t;
        do {
          if (suff) { s = R(0, 3); t = R(0, 3); } else { s = R(1, 8); t = R(1, 8); }
        } while (suff ? (s + t === 0 || al + s > be - t) : (be - al > s + t));
        const klo = s === 0 ? 'k' : `k-${s}`, khi = t === 0 ? 'k' : `k+${t}`;
        const lo = suff ? al + s : be - t, hi = suff ? be - t : al + s;
        return { q: r`$p$: $${al}\le x\le ${be}$,　$q$: $${klo}\le x\le ${khi}$ 일 때, $q$ 가 $p$ 이기 위한 ${suff ? '충분' : '필요'}조건이 되도록 하는 실수 $k$ 의 값의 범위를 구하시오.`,
          a: sol(suff
            ? [r`$q\Rightarrow p$ 이어야 하므로 $Q\subset P$ 입니다.`, r`$${al}\le ${klo}$ 이고 $${khi}\le ${be}$`, r`$k\ge${al + s}$ 이고 $k\le${be - t}$`]
            : [r`$q$ 가 $p$ 이기 위한 필요조건이려면 $p\Rightarrow q$ 이므로 $P\subset Q$ 입니다.`, r`$${klo}\le ${al}$ 이고 $${be}\le ${khi}$`, r`$k\le${al + s}$ 이고 $k\ge${be - t}$`],
            `${lo}\\le k\\le ${hi}`) };
      },
      () => {
        const al = R(-5, 2), be = al + R(2, 6), suff = Math.random() < 0.5;
        return suff
          ? { q: r`$p$: $${al}<x<${be}$,　$q$: $x<k$ 일 때, $p$ 가 $q$ 이기 위한 충분조건이 되도록 하는 실수 $k$ 의 최솟값을 구하시오.`,
            a: sol([r`$P\subset Q$ 이려면 $P=(${al},${be})$ 가 $Q=(-\infty,k)$ 에 포함되어야 하므로 $${be}\le k$`], `${be}`) }
          : { q: r`$p$: $${al}<x<${be}$,　$q$: $x>k$ 일 때, $p$ 가 $q$ 이기 위한 충분조건이 되도록 하는 실수 $k$ 의 최댓값을 구하시오.`,
            a: sol([r`$P\subset Q$ 이려면 $P=(${al},${be})$ 가 $Q=(k,\infty)$ 에 포함되어야 하므로 $k\le ${al}$`], `${al}`) };
      }
    ]
  };

  const S3 = {
    1: [
      () => {
        const t = R(1, 12), n = t * t;
        if (Math.random() < 0.5)
          return { q: r`$x>0$ 일 때, $x+\dfrac{${n}}{x}$ 의 최솟값을 구하시오.`,
            a: sol([r`산술평균과 기하평균의 관계에서 $x+\dfrac{${n}}{x}\ge2\sqrt{x\cdot\dfrac{${n}}{x}}=2\sqrt{${n}}=${2 * t}$`, r`등호는 $x=\dfrac{${n}}{x}$, 즉 $x=${t}$ 일 때 성립합니다.`], 2 * t) };
        return { q: r`$a>0,\ b>0$ 이고 $ab=${n}$ 일 때, $a+b$ 의 최솟값을 구하시오.`,
          a: sol([r`$a+b\ge2\sqrt{ab}=2\sqrt{${n}}=${2 * t}$`, r`등호는 $a=b=${t}$ 일 때 성립합니다.`], 2 * t) };
      }
    ],
    2: [
      () => {
        const a = R(1, 4), t = R(1, 5), b = a * t * t;
        return { q: r`$x>0$ 일 때, $${a === 1 ? '' : a}x+\dfrac{${b}}{x}$ 의 최솟값을 구하시오.`,
          a: sol([r`$${a === 1 ? '' : a}x+\dfrac{${b}}{x}\ge2\sqrt{${a}x\cdot\dfrac{${b}}{x}}=2\sqrt{${a * b}}=${2 * a * t}$`, r`등호는 $${a === 1 ? '' : a}x=\dfrac{${b}}{x}$, 즉 $x^2=${t * t}$ 에서 $x=${t}$ 일 때 성립합니다.`], 2 * a * t) };
      },
      () => {
        const s = R(3, 12), v = F(s * s, 4);
        return { q: r`$a>0,\ b>0$ 이고 $a+b=${s}$ 일 때, $ab$ 의 최댓값을 구하시오.`,
          a: sol([r`$a+b\ge2\sqrt{ab}$ 에서 $\sqrt{ab}\le\dfrac{${s}}{2}$ 이므로 $ab\le\dfrac{${s * s}}{4}$`, r`등호는 $a=b=\dfrac{${s}}{2}$ 일 때 성립합니다.`], ftex(v)) };
      }
    ],
    3: [
      () => {
        const c = R(1, 4), t = R(1, 4), ex = `x+\\dfrac{${t * t}}{x-${c}}`;
        return { q: r`$x>${c}$ 일 때, $${ex}$ 의 최솟값을 구하시오.`,
          a: sol([r`$x-${c}>0$ 이므로 $${ex}=(x-${c})+\dfrac{${t * t}}{x-${c}}+${c}$ 로 변형합니다.`, r`$\ge2\sqrt{(x-${c})\cdot\dfrac{${t * t}}{x-${c}}}+${c}=2\cdot${t}+${c}=${2 * t + c}$`, r`등호는 $x-${c}=${t}$, 즉 $x=${c + t}$ 일 때 성립합니다.`], 2 * t + c) };
      },
      () => {
        let p, q, rr, s, root;
        do { [p, q, rr, s] = [R(1, 4), R(1, 4), R(1, 4), R(1, 4)]; root = Math.sqrt(p * q * rr * s); } while (!Number.isInteger(root));
        const v = p * rr + q * s + 2 * root;
        const A = `${p === 1 ? '' : p}x+${q === 1 ? '' : q}y`, B = `\\dfrac{${rr}}{x}+\\dfrac{${s}}{y}`;
        return { q: r`$x>0,\ y>0$ 일 때, $(${A})\left(${B}\right)$ 의 최솟값을 구하시오.`,
          a: sol([r`전개하면 $${p * rr}+${p * s}\cdot\dfrac{x}{y}+${q * rr}\cdot\dfrac{y}{x}+${q * s}$`, r`산술·기하평균: $${p * s}\dfrac{x}{y}+${q * rr}\dfrac{y}{x}\ge2\sqrt{${p * s}\cdot${q * rr}}=${2 * root}$`, r`따라서 $\ge${p * rr}+${q * s}+${2 * root}=${v}$ (등호는 $${p * s}\dfrac{x}{y}=${q * rr}\dfrac{y}{x}$ 일 때 성립)`], v) };
      }
    ]
  };

  /* ───────── 7. 함수와 그래프 ───────── */

  const tail = n => n === 0 ? '' : sg(n);

  const T0 = {
    1: [
      () => {
        const a = nz(-4, 4), b = R(-6, 6), k = R(-3, 4);
        return { q: r`함수 $f(x)=${lin(a, b)}$ 에 대하여 $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$x$ 에 $${k}$ 를 대입합니다. $f(${k})=${a}\cdot${par(k)}${sg(b)}$`], a * k + b) };
      },
      () => {
        const c = R(-3, 3), X = distinct(-3, 3, 4).sort((x, y) => x - y), vals = [...new Set(X.map(x => x * x + c))].sort((x, y) => x - y);
        return { q: r`정의역이 $X=${setT(X)}$ 인 함수 $f(x)=${poly([1, 0, c])}$ 의 치역을 구하시오.`,
          a: sol([r`정의역의 원소를 차례로 대입합니다. $${X.map(x => `f(${x})=${x * x + c}`).join(',\\ ')}$`, r`치역은 함숫값의 집합이므로 같은 값은 한 번만 씁니다.`], setT(vals)) };
      }
    ],
    2: [
      () => {
        const a = nz(-4, 4), b = R(-6, 6), p = R(-3, 1), q = p + R(2, 4), fp = a * p + b, fq = a * q + b;
        const [u, v] = a > 0 ? [fp, fq] : [fq, fp];
        return { q: r`함수 $f(x)=ax+b$ ($a${a > 0 ? '>' : '<'}0$) 가 정의역 $\{x\mid${p}\le x\le ${q}\}$ 에서 공역 $\{y\mid${u}\le y\le ${v}\}$ 으로의 일대일대응일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([a > 0 ? r`$a>0$ 이면 증가함수이므로 $f(${p})=${u},\ f(${q})=${v}$` : r`$a<0$ 이면 감소함수이므로 $f(${p})=${v},\ f(${q})=${u}$`,
            a > 0 ? r`$${expr([[p, 'a'], [1, 'b']])}=${u},\ ${expr([[q, 'a'], [1, 'b']])}=${v}$ 을 연립하여 $a=${a},\ b=${b}$` : r`$${expr([[p, 'a'], [1, 'b']])}=${v},\ ${expr([[q, 'a'], [1, 'b']])}=${u}$ 을 연립하여 $a=${a},\ b=${b}$`], a + b) };
      },
      () => {
        const m = R(2, 4), n = R(m, 5), t = pick([0, 1, 2]);
        if (t === 0) return { q: r`두 집합 $X=${setT(Array.from({ length: m }, (_, i) => i + 1))},\ Y=${setT(Array.from({ length: n }, (_, i) => i + 1))}$ 에 대하여 $X$ 에서 $Y$ 로의 함수의 개수를 구하시오.`, a: sol([r`$X$ 의 원소 ${m}개 각각이 $Y$ 의 원소 ${n}개 중 하나에 대응하므로 $${n}^{${m}}=${n ** m}$`], n ** m) };
        if (t === 1) return { q: r`두 집합 $X=${setT(Array.from({ length: m }, (_, i) => i + 1))},\ Y=${setT(Array.from({ length: n }, (_, i) => i + 1))}$ 에 대하여 $X$ 에서 $Y$ 로의 일대일함수의 개수를 구하시오.`, a: sol([r`서로 다른 원소에 서로 다른 원소가 대응해야 하므로 $${n}\times${n - 1}\times\cdots$ ($${m}$ 개의 곱) $=${P(n, m)}$`], P(n, m)) };
        return { q: r`두 집합 $X=${setT(Array.from({ length: m }, (_, i) => i + 1))},\ Y=${setT(Array.from({ length: m }, (_, i) => i + 1))}$ 에 대하여 $X$ 에서 $Y$ 로의 일대일대응의 개수를 구하시오.`, a: sol([r`$${m}!=${fact(m)}$`], fact(m)) };
      },
      () => {
        const p = nz(-3, 3), q = R(-4, 4), rr = nz(-4, 4), s = R(-5, 5), x0 = R(-3, 4), k = p * x0 + q;
        return { q: r`함수 $f$ 가 $f(${lin(p, q)})=${lin(rr, s)}$ 를 만족할 때, $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$${lin(p, q)}=${k}$ 에서 $x=${x0}$ 이므로 $x=${x0}$ 를 양변에 대입합니다.`, r`$f(${k})=${rr}\cdot${par(x0)}${sg(s)}=${rr * x0 + s}$`], rr * x0 + s) };
      }
    ],
    3: [
      () => {
        const b = 2 * R(-3, 3), c = R(-4, 4), p = R(-4, 1), q = p + R(3, 6), v = -b / 2, f = x => x * x + b * x + c;
        const cand = [f(p), f(q)]; if (v >= p && v <= q) cand.push(f(v));
        const mn = Math.min(...cand), mx = Math.max(...cand);
        return { q: r`정의역이 $\{x\mid${p}\le x\le ${q}\}$ 인 함수 $f(x)=${poly([1, b, c])}$ 의 치역을 구하시오.`,
          a: sol([r`$f(x)=(x${v === 0 ? '' : v > 0 ? '-' + v : '+' + (-v)})^2${tail(f(v))}$ 이므로 꼭짓점은 $(${v},\ ${f(v)})$`, v >= p && v <= q ? r`$x=${v}$ 가 정의역 안에 있으므로 최솟값은 $f(${v})=${f(v)}$` : r`꼭짓점이 정의역 밖에 있으므로 양 끝값을 비교합니다.`, r`$f(${p})=${f(p)},\ f(${q})=${f(q)}$`], `${mn}\\le y\\le ${mx}`) };
      },
      () => {
        const a = R(-3, 3), b = R(-3, 3), p = R(-5, 0), q = p + R(5, 9), f = x => abs(x - a) + b;
        const cand = [f(p), f(q)]; if (a >= p && a <= q) cand.push(f(a));
        const mn = Math.min(...cand), mx = Math.max(...cand);
        return { q: r`정의역이 $\{x\mid${p}\le x\le ${q}\}$ 인 함수 $f(x)=|${lin(1, -a)}|${tail(b)}$ 의 치역을 구하시오.`,
          a: sol([a >= p && a <= q ? r`$x=${a}$ 에서 최솟값 $f(${a})=${b}$` : r`$x=${a}$ 는 정의역 밖이므로 양 끝값을 비교합니다.`, r`양 끝값: $f(${p})=${f(p)},\ f(${q})=${f(q)}$`], `${mn}\\le y\\le ${mx}`) };
      }
    ]
  };

  const T1 = {
    1: [
      () => {
        const [a, b, c, d, k] = [nz(-3, 3), R(-4, 4), nz(-3, 3), R(-4, 4), R(-3, 4)], gf = Math.random() < 0.5;
        if (gf) { const fk = a * k + b; return { q: r`$f(x)=${lin(a, b)},\ g(x)=${lin(c, d)}$ 일 때, $(g\circ f)(${k})$ 의 값을 구하시오.`, a: sol([r`$(g\circ f)(${k})=g(f(${k}))$ 이고 $f(${k})=${fk}$`, r`$g(${fk})=${c}\cdot${par(fk)}${sg(d)}=${c * fk + d}$`], c * fk + d) }; }
        const gk = c * k + d; return { q: r`$f(x)=${lin(a, b)},\ g(x)=${lin(c, d)}$ 일 때, $(f\circ g)(${k})$ 의 값을 구하시오.`, a: sol([r`$(f\circ g)(${k})=f(g(${k}))$ 이고 $g(${k})=${gk}$`, r`$f(${gk})=${a}\cdot${par(gk)}${sg(b)}=${a * gk + b}$`], a * gk + b) };
      }
    ],
    2: [
      () => {
        const a = nz(-4, 4), b = R(-5, 5), x0 = R(-4, 4), k = a * x0 + b;
        return { q: r`$f(x)=${lin(a, b)}$ 일 때, $f^{-1}(${k})$ 의 값을 구하시오.`,
          a: sol([r`$f^{-1}(${k})=a$ 이면 $f(a)=${k}$ 입니다. 역함수를 구하지 않고 $f(x)=${k}$ 를 풉니다.`, r`$${lin(a, b)}=${k}$ 에서 $x=${x0}$`], x0) };
      },
      () => {
        const a = pick([2, 3, -2, -3, 4]), b = R(-6, 6);
        return { q: r`일대일대응인 함수 $f(x)=${lin(a, b)}$ 의 역함수 $f^{-1}(x)$ 를 구하시오.`,
          a: sol([r`$y=${lin(a, b)}$ 에서 $x$ 에 대해 풀면 $x=\dfrac{y${tail(-b)}}{${a}}$`, r`$x$ 와 $y$ 를 서로 바꿉니다.`], `f^{-1}(x)=${lineY(F(1, a), F(-b, a)).slice(2)}`) };
      }
    ],
    3: [
      () => {
        const a = nz(-3, 3), b = R(-3, 3), c = R(-3, 3), d = R(-4, 4);
        const res = [a * a, 2 * a * b + c * a, b * b + c * b + d];
        return { q: r`$f(x)=${lin(a, b)},\ g(x)=${poly([1, c, d])}$ 일 때, $(g\circ f)(x)$ 를 구하시오.`,
          a: sol([r`$(g\circ f)(x)=g(f(x))=(${lin(a, b)})^2${c ? sg(c) + '(' + lin(a, b) + ')' : ''}${tail(d)}$`, r`전개하여 정리합니다.`], poly(res)) };
      },
      () => {
        const a = R(2, 4), b = nz(-4, 4), A = a * a, B = (a + 1) * b;
        return { q: r`함수 $f(x)=ax+b$ ($a>0$) 에 대하여 $(f\circ f)(x)=${lin(A, B)}$ 일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`$(f\circ f)(x)=a(ax+b)+b=a^2x+(a+1)b$`, r`$a^2=${A}$ 이고 $a>0$ 이므로 $a=${a}$,　$(a+1)b=${B}$ 에서 $b=${b}$`], a + b) };
      },
      () => {
        const [a, b, c, d] = [pick([2, 3, -2, -3]), R(-4, 4), pick([2, 3, -2, -3]), R(-4, 4)], x0 = R(-3, 3), m = a * x0 + b, k = c * m + d;
        return { q: r`$f(x)=${lin(a, b)},\ g(x)=${lin(c, d)}$ 일 때, $(g\circ f)^{-1}(${k})$ 의 값을 구하시오.`,
          a: sol([r`$(g\circ f)^{-1}=f^{-1}\circ g^{-1}$ 이므로 $(g\circ f)^{-1}(${k})=f^{-1}(g^{-1}(${k}))$`, r`$g^{-1}(${k})=m$ 이면 $g(m)=${k}$: $${lin(c, d)}=${k}$ 에서 $m=${m}$`, r`$f^{-1}(${m})=n$ 이면 $f(n)=${m}$: $${lin(a, b)}=${m}$ 에서 $n=${x0}$`], x0) };
      }
    ]
  };

  const T2 = {
    1: [
      () => {
        const k = nz(-6, 6), p = R(-4, 4), q = R(-4, 4);
        const f = `\\dfrac{${k}}{${lin(1, -p)}}${tail(q)}`;
        return { q: r`함수 $y=${f}$ 의 그래프의 점근선의 방정식을 구하시오.`,
          a: sol([r`$y=\dfrac{k}{x-p}+q$ 꼴의 점근선은 $x=p,\ y=q$ 입니다.`], `x=${p},\\ y=${q}`) };
      },
      () => {
        const k = nz(-6, 6), p = R(-4, 4), q = R(-4, 4);
        return { q: r`함수 $y=\dfrac{${k}}{${lin(1, -p)}}${tail(q)}$ 의 정의역과 치역을 구하시오.`,
          a: sol([r`분모가 $0$ 이 되는 $x=${p}$ 는 정의역에서 제외되고, $y=${q}$ 는 함숫값이 될 수 없습니다.`], r`정의역 $\{x\mid x\ne${p}\}$, 치역 $\{y\mid y\ne${q}\}$`, true) };
      }
    ],
    2: [
      () => {
        const a = nz(-3, 3), p = R(-4, 4), k = nz(-6, 6), b = k - a * p;
        return { q: r`함수 $y=\dfrac{${lin(a, b)}}{${lin(1, -p)}}$ 의 그래프의 점근선의 방정식을 구하시오.`,
          a: sol([r`분자를 분모로 나누면 $${lin(a, b)}=${a}(${lin(1, -p)})${sg(k)}$ 이므로`, r`$y=${a}+\dfrac{${k}}{${lin(1, -p)}}$ 로 변형됩니다. 점근선은 $x=${p},\ y=${a}$`], `x=${p},\\ y=${a}`) };
      }
    ],
    3: [
      () => {
        let a, b, c, d;
        do { [a, b, c, d] = [nz(-4, 4), R(-4, 4), pick([2, 3, -2, -3]), R(-4, 4)]; } while (a * d - b * c === 0);
        const px = F(-d, c), qy = F(a, c);
        return { q: r`함수 $y=\dfrac{${lin(a, b)}}{${lin(c, d)}}$ 의 그래프의 점근선의 방정식을 구하시오.`,
          a: sol([r`분모가 $0$ 이 되는 값: $${lin(c, d)}=0$ 에서 $x=${ftex(px)}$ (세로 점근선)`, r`$x\to\infty$ 일 때 $y\to\dfrac{${a}}{${c}}=${ftex(qy)}$ (가로 점근선)`], `x=${ftex(px)},\\ y=${ftex(qy)}`) };
      },
      () => {
        const p = R(-3, 3), q = R(-3, 3), d = nz(-3, 3), m = nz(-4, 4), k = d * m, x0 = p + d, y0 = q + m;
        return { q: r`함수 $y=\dfrac{k}{x${tail(-p)}}${tail(q)}$ 의 그래프가 점 $(${x0},\ ${y0})$ 를 지날 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${x0},\ y=${y0}$ 를 대입하면 $${y0}=\dfrac{k}{${x0}${tail(-p)}}${tail(q)}=\dfrac{k}{${d}}${tail(q)}$`, r`$\dfrac{k}{${d}}=${m}$ 이므로 $k=${k}$`], k) };
      }
    ]
  };

  const sqrtT = (a, b) => `\\sqrt{${lin(1, a)}}${tail(b)}`;
  const mkEq = () => { // √(x+a) = x−b, 근 r1(참), r2(무연근)
    const b = R(-1, 3), r1 = b + R(2, 5), r2 = 2 * b + 1 - r1, a = b * b - r1 * r2;
    return { a, b, r1, r2 };
  };

  const T3 = {
    1: [
      () => {
        const a = R(-5, 5), b = R(-4, 4);
        return { q: r`함수 $y=${sqrtT(a, b)}$ 의 정의역과 치역을 구하시오.`,
          a: sol([r`근호 안이 $0$ 이상이어야 하므로 $${lin(1, a)}\ge0$ 에서 $x\ge${-a}$`, r`$\sqrt{\ }\ge0$ 이므로 $y\ge${b}$`], r`정의역 $\{x\mid x\ge${-a}\}$, 치역 $\{y\mid y\ge${b}\}$`, true) };
      },
      () => {
        const a = pick([2, 3, 4]), b = nz(-8, 8), bound = F(-b, a);
        return { q: r`함수 $y=\sqrt{${lin(a, b)}}$ 의 정의역을 구하시오.`,
          a: sol([r`$${lin(a, b)}\ge0$ 이므로 $${a}x\ge${-b}$`], `x\\ge ${ftex(bound)}`) };
      },
      () => {
        const a = R(-4, 5), b = R(-4, 4);
        return { q: r`함수 $y=\sqrt{${lin(-1, a)}}${tail(b)}$ 의 정의역과 치역을 구하시오.`,
          a: sol([r`$${lin(-1, a)}\ge0$ 에서 $x\le${a}$`, r`$y\ge${b}$`], r`정의역 $\{x\mid x\le${a}\}$, 치역 $\{y\mid y\ge${b}\}$`, true) };
      }
    ],
    2: [
      () => {
        const { a, b, r1, r2 } = mkEq();
        return { q: r`무리방정식 $\sqrt{${lin(1, a)}}=${lin(1, -b)}$ 을 푸시오.`,
          a: sol([r`양변을 제곱하면 $${lin(1, a)}=(${lin(1, -b)})^2$ 이므로 $${poly([1, -(2 * b + 1), b * b - a])}=0$`, r`$${facs([r1, r2])}=0$ 에서 $x=${Math.min(r1, r2)}$ 또는 $x=${Math.max(r1, r2)}$`, r`검산: $${lin(1, -b)}\ge0$ 이어야 하므로 $x\ge${b}$. $x=${r2}$ 는 $${r2 - b}<0$ 이므로 무연근입니다.`], `x=${r1}`) };
      },
      () => {
        const p = R(-4, 4), q = R(-4, 4);
        return { q: r`함수 $y=\sqrt{${lin(1, -p)}}${tail(q)}$ 의 그래프는 $y=\sqrt{x}$ 의 그래프를 평행이동한 것이다. 그래프의 시작점의 좌표를 구하시오.`,
          a: sol([r`$y=\sqrt{x}$ 를 $x$ 축 방향으로 $${p}$, $y$ 축 방향으로 $${q}$ 만큼 평행이동한 그래프이므로 시작점 $(0,0)$ 이 옮겨집니다.`], `(${p},\\ ${q})`) };
      },
      () => {
        const a = R(-4, 4), b = R(-3, 3), s = R(1, 4), x0 = s * s - a, y0 = s + b;
        return { q: r`함수 $y=\sqrt{x+a}${tail(b)}$ 의 그래프가 점 $(${x0},\ ${y0})$ 를 지날 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$x=${x0},\ y=${y0}$ 를 대입하면 $\sqrt{${x0}+a}${tail(b)}=${y0}$`, r`$\sqrt{${x0}+a}=${s}$ 의 양변을 제곱하면 $${x0}+a=${s * s}$`], a) };
      }
    ],
    3: [
      () => {
        const a = R(-4, 4), b = R(-3, 3), inv = `${b === 0 ? 'x^2' : `(${lin(1, -b)})^2`}${tail(-a)}`;
        return { q: r`함수 $f(x)=${sqrtT(a, b)}$ 의 역함수 $f^{-1}(x)$ 와 그 정의역을 구하시오.`,
          a: sol([r`$y=${sqrtT(a, b)}$ 에서 $y${tail(-b)}=\sqrt{${lin(1, a)}}$ 이므로 양변을 제곱하면 $(y${tail(-b)})^2=${lin(1, a)}$`, r`$x=(y${tail(-b)})^2${tail(-a)}$ 에서 $x$ 와 $y$ 를 바꿉니다. 역함수의 정의역은 $f$ 의 치역 $y\ge${b}$ 입니다.`], r`$f^{-1}(x)=${inv}\ (x\ge${b})$`, true) };
      },
      () => {
        const { a, b, r1, r2 } = mkEq();
        return { q: r`함수 $f(x)=${sqrtT(a, b)}$ 의 그래프와 그 역함수 $y=f^{-1}(x)$ 의 그래프가 만나는 점의 $x$ 좌표를 구하시오.`,
          a: sol([r`$f$ 는 증가함수이므로 $f$ 와 $f^{-1}$ 의 교점은 직선 $y=x$ 위에 있습니다.`, r`$\sqrt{${lin(1, a)}}${tail(b)}=x$, 즉 $\sqrt{${lin(1, a)}}=${lin(1, -b)}$ 를 풉니다.`, r`양변을 제곱하면 $${poly([1, -(2 * b + 1), b * b - a])}=0$ 이므로 $x=${Math.min(r1, r2)}$ 또는 $x=${Math.max(r1, r2)}$`, r`$${lin(1, -b)}\ge0$ 이어야 하므로 $x=${r2}$ 는 무연근입니다.`], r1) };
      }
    ]
  };

  Object.assign(window.GEN, {
    logic: [S0, S1, S2, S3],
    function: [T0, T1, T2, T3]
  });
})();
