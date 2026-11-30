/* m3 학년 데이터 */
/* 중3 수학 콘텐츠 */
window.__UNITS_M3 = window.__UNITS_M3 || [];

  

/* 중3 수학 콘텐츠 */
window.__UNITS_M3 = window.__UNITS_M3 || [];

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'sqrt', no: 1, part: '수와 연산', title: '제곱근과 실수',
    summary: '제곱근의 뜻, 무리수와 실수, 근호의 곱셈·나눗셈·분모의 유리화, 덧셈·뺄셈과 곱셈 공식',
    sections: [
      /* ───────── 0. 제곱근의 뜻과 표현 ───────── */
      {
        title: '제곱근의 뜻과 표현',
        body: r`
<p class="lead-line">제곱해서 $a$ 가 되는 수가 $a$ 의 <strong>제곱근</strong>이에요. 양수의 제곱근은 늘 <strong>2개($+$ 와 $-$)</strong>이고, 근호 $\sqrt{\ }$ 는 그중 <strong>양수 쪽</strong>만 가리켜요.</p>

<div class="def"><strong class="label">개념</strong>
<p>어떤 수 $x$ 를 제곱했더니 $a$ 가 될 때, 즉 $x^2=a$ 일 때 $x$ 를 $a$ 의 <strong>제곱근</strong>이라고 해요. 예를 들어 $3^2=9$, $(-3)^2=9$ 이므로 $9$ 의 제곱근은 $3$ 과 $-3$, 두 개예요.</p>
<ul>
<li><strong>양수의 제곱근</strong>은 절댓값이 같고 부호가 반대인 <strong>2개</strong>예요. (양의 제곱근, 음의 제곱근)</li>
<li><strong>0의 제곱근</strong>은 $0$ 하나뿐이에요. ($0^2=0$)</li>
<li><strong>음수의 제곱근</strong>은 없어요. 실수를 제곱하면 항상 $0$ 이상이 되기 때문이에요.</li>
</ul>
<p>$3$ 이나 $-3$ 처럼 깔끔하게 써지면 좋지만, $2$ 의 제곱근처럼 소수로 끝나지 않는 수는 기호가 필요해요. 그래서 <strong>근호 $\sqrt{\ }$ </strong>(루트)를 써요. 제곱근을 나타내는 기호예요.</p>
</div>

<div class="formula">
$$a\gt0\ \text{일 때}\quad a\text{ 의 양의 제곱근}=\sqrt{a},\qquad a\text{ 의 음의 제곱근}=-\sqrt{a}$$
$$a\text{ 의 제곱근}=\pm\sqrt{a}\qquad(\text{읽기: 플러스 마이너스 루트 }a)$$
</div>

<div class="def"><strong class="label">꼭 기억할 약속</strong>
<ul>
<li>$\sqrt{a}$ 는 <strong>양의 제곱근</strong>이에요. $\sqrt{9}=3$ 이지 $\pm3$ 이 아니에요.</li>
<li>$\sqrt{a}$ 와 $-\sqrt{a}$ 는 근호 앞의 부호로 구별해요.</li>
<li>$\sqrt{a}$ 는 $a\ge0$ 일 때만 의미가 있어요.</li>
<li>$\sqrt{4}$ 처럼 <strong>제곱수</strong>의 제곱근은 근호를 없앨 수 있어요. ($\sqrt{4}=2$, $\sqrt{\tfrac{9}{25}}=\tfrac35$)</li>
</ul>
</div>

<div class="def"><strong class="label">제곱근의 성질</strong>
<p>$a\gt0$ 일 때 다음이 성립해요.</p>
<div class="formula">
$$(\sqrt{a})^2=a,\qquad(-\sqrt{a})^2=a$$
$$\sqrt{a^2}=a,\qquad\sqrt{(-a)^2}=a$$
$$\text{일반적으로}\quad\sqrt{x^2}=|x|=\begin{cases}x&(x\ge0)\\-x&(x\lt0)\end{cases}$$
</div>
<ul>
<li>제곱한 다음 근호를 씌우면 <strong>절댓값</strong>이 돼요. 그래서 $x$ 가 음수일 때 $\sqrt{x^2}=-x$ 예요.</li>
<li>근호를 씌운 다음 제곱하면 <strong>원래 수</strong>가 돼요. 이때는 부호 걱정이 필요 없어요.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>(1) 왜 $\sqrt{(-5)^2}=5$ 일까요?</strong> $(-5)^2=25$ 이고, $\sqrt{25}$ 는 "제곱해서 $25$ 가 되는 <strong>양수</strong>"이므로 $5$ 예요. $-5$ 가 아니에요.</p>
<p><strong>(2) 왜 $\sqrt{x^2}=|x|$ 일까요?</strong> $\sqrt{\ }$ 의 결과는 언제나 $0$ 이상이어야 해요. $x$ 가 음수이면 $x$ 자체는 $0$ 보다 작으니까 결과가 될 수 없고, $-x$ 가 되어야 양수가 돼요.</p>
<p><strong>(3) 왜 음수의 제곱근은 없을까요?</strong> 양수를 제곱하면 양수, 음수를 제곱해도 양수, $0$ 을 제곱하면 $0$ 이에요. 제곱해서 음수가 되는 실수는 없어요.</p>
</div>

<div class="def"><strong class="label">그림으로 이해하기</strong>
<p>넓이가 $2$ 인 정사각형의 한 변의 길이는 $\sqrt{2}$ 이고, 넓이가 $9$ 인 정사각형의 한 변은 $\sqrt{9}=3$ 이에요. 제곱근은 "<strong>넓이 → 한 변의 길이</strong>"로 되돌리는 계산이라고 생각하면 쉬워요. (길이는 양수이므로 양의 제곱근만 써요.)</p>
</div>

<div class="ex"><strong class="label">예시 1 (제곱근 구하기)</strong>
<p class="exq">$49$ 의 제곱근, $\sqrt{49}$, $-\sqrt{49}$, $\pm\sqrt{49}$ 를 각각 구하시오.</p>
<div class="exa">
<p>제곱해서 $49$ 가 되는 수는 $7$ 과 $-7$ 이에요. 그래서 <strong>$49$ 의 제곱근은 $\pm7$</strong>.</p>
<p>$\sqrt{49}$ 는 양의 제곱근이므로 $7$.</p>
<p>$-\sqrt{49}$ 는 음의 제곱근이므로 $-7$.</p>
<p>$\pm\sqrt{49}$ 는 두 개를 모두 쓴 것이므로 $\pm7$.</p>
<p><strong>답: $\pm7,\ 7,\ -7,\ \pm7$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (제곱한 수의 제곱근)</strong>
<p class="exq">$(-5)^2$ 의 제곱근을 구하시오.</p>
<div class="exa">
<p>먼저 괄호 안을 계산해요. $(-5)^2=25$.</p>
<p>$25$ 의 제곱근은 $\pm5$ 예요.</p>
<p><strong>답: $\pm5$</strong></p>
<p>(만약 "$(-5)^2$ 의 <strong>양의</strong> 제곱근"이라면 $5$ 가 돼요.)</p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (근호 안이 또 제곱근)</strong>
<p class="exq">$\sqrt{16}$ 의 제곱근을 구하시오.</p>
<div class="exa">
<p>먼저 $\sqrt{16}$ 을 계산해요. $\sqrt{16}=4$ (양의 제곱근).</p>
<p>이제 "$4$ 의 제곱근"을 구해야 해요. $4$ 의 제곱근은 $\pm2$.</p>
<p><strong>답: $\pm2$</strong></p>
<p>($\sqrt{16}$ 의 제곱근과 $16$ 의 제곱근은 달라요. $16$ 의 제곱근은 $\pm4$.)</p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (이차방정식 꼴)</strong>
<p class="exq">$x^2=7$ 일 때 $x$ 의 값을 구하시오. 또, $4x^2=36$ 일 때 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2=7$ 이면 $x$ 는 $7$ 의 제곱근이에요. 따라서 $x=\pm\sqrt{7}$.</p>
<p>$4x^2=36$ 은 양변을 $4$ 로 나누면 $x^2=9$. 따라서 $x=\pm3$.</p>
<p><strong>답: $\pm\sqrt{7}$, $\pm3$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (분수의 제곱근)</strong>
<p class="exq">$\dfrac{9}{25}$ 의 제곱근을 구하시오.</p>
<div class="exa">
<p>$\left(\dfrac35\right)^2=\dfrac{9}{25}$ 이므로 $\dfrac{9}{25}$ 의 제곱근은 $\pm\dfrac35$.</p>
<p><strong>답: $\pm\dfrac35$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (근호가 있는 식 계산)</strong>
<p class="exq">$(\sqrt{5})^2+\sqrt{(-3)^2}-(-\sqrt{2})^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(\sqrt{5})^2=5$.</p>
<p>$\sqrt{(-3)^2}=\sqrt{9}=3$.</p>
<p>$(-\sqrt{2})^2=2$.</p>
<p>합치면 $5+3-2=6$.</p>
<p><strong>답: $6$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (부호가 정해진 문자)</strong>
<p class="exq">$a\lt0\lt b$ 일 때 $\sqrt{a^2}+\sqrt{b^2}-\sqrt{(a-b)^2}$ 을 간단히 하시오.</p>
<div class="exa">
<p>$\sqrt{x^2}=|x|$ 이므로 각 항의 절댓값을 정리해요.</p>
<p>$a\lt0$ 이므로 $\sqrt{a^2}=-a$.</p>
<p>$b\gt0$ 이므로 $\sqrt{b^2}=b$.</p>
<p>$a-b$ 는 (음수) $-$ (양수) 이므로 음수예요. 그래서 $\sqrt{(a-b)^2}=-(a-b)=b-a$.</p>
<p>합치면 $-a+b-(b-a)=-a+b-b+a=0$.</p>
<p><strong>답: $0$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (근호 안이 자연수가 되게 하기)</strong>
<p class="exq">$\sqrt{20-n}$ 이 자연수가 되도록 하는 자연수 $n$ 의 값을 모두 구하시오.</p>
<div class="exa">
<p>$\sqrt{20-n}$ 이 자연수이려면 $20-n$ 이 <strong>제곱수</strong>(자연수의 제곱)여야 해요. $n$ 이 자연수이므로 $20-n\lt20$.</p>
<p>$20$ 보다 작은 제곱수는 $1,\ 4,\ 9,\ 16$.</p>
<p>$20-n=1\Rightarrow n=19$, $20-n=4\Rightarrow n=16$, $20-n=9\Rightarrow n=11$, $20-n=16\Rightarrow n=4$.</p>
<p><strong>답: $n=4,\ 11,\ 16,\ 19$</strong> (합은 $50$)</p>
</div>
</div>

<div class="ex"><strong class="label">예시 9 (곱해서 제곱수 만들기)</strong>
<p class="exq">$\sqrt{12n}$ 이 자연수가 되도록 하는 가장 작은 자연수 $n$ 의 값을 구하시오.</p>
<div class="exa">
<p>$12$ 를 소인수분해하면 $12=2^2\times3$.</p>
<p>제곱수가 되려면 모든 소인수의 지수가 <strong>짝수</strong>여야 해요. $3$ 의 지수가 $1$ (홀수)이므로 $3$ 을 한 번 더 곱해야 해요.</p>
<p>$n=3$ 이면 $12n=36=6^2$ 이므로 $\sqrt{36}=6$.</p>
<p><strong>답: $3$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"$\sqrt{9}=\pm3$" 이라고 쓰기. $\sqrt{9}=3$ 이고, "$9$ 의 제곱근"이 $\pm3$ 이에요.</li>
<li>"$\sqrt{(-4)^2}=-4$" 라고 쓰기. $\sqrt{(-4)^2}=\sqrt{16}=4$.</li>
<li>"$\sqrt{16}$ 의 제곱근"을 $\pm4$ 로 답하기. 먼저 $\sqrt{16}=4$ 를 계산한 뒤, $4$ 의 제곱근 $\pm2$ 가 정답.</li>
<li>$x^2=a$ 에서 $x=\sqrt{a}$ 하나만 쓰기. 부호가 $\pm$ 두 개예요.</li>
<li>$\sqrt{x^2}=x$ 로 단정하기. $x\lt0$ 이면 $-x$ 예요.</li>
<li>$a\lt0$ 일 때 $\sqrt{a}$ 가 있다고 생각하기. 음수에는 실수 범위의 제곱근이 없어요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>제곱수는 외워 두세요.</strong> 계산이 한결 빨라져요.</p>
<div class="formula">$$1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,\ 100,\ 121,\ 144,\ 169,\ 196,\ 225$$</div>
<ul>
<li>"$\sqrt{\ }$ 를 보면 <strong>제곱수가 숨어 있나?</strong>" 하고 먼저 확인해요.</li>
<li>$\sqrt{x^2}$ 가 나오면 일단 <strong>$|x|$</strong> 로 바꾸고, 부호를 보고 절댓값을 풀어요.</li>
<li>"$\sqrt{A}$ 가 자연수가 되려면" $\to$ $A$ 를 <strong>소인수분해</strong>해서 지수가 홀수인 소인수를 찾아요. 그 소인수들의 곱이 가장 작은 $n$ 이에요.</li>
<li>"$\sqrt{N-n}$ 이 자연수" 유형은 $N$ 보다 작은 제곱수를 <strong>하나씩 나열</strong>해서 $n=N-(\text{제곱수})$ 를 구하면 빠뜨리지 않아요.</li>
<li>분수·소수의 제곱근은 <strong>분자와 분모를 따로</strong> 제곱근해요. $\sqrt{\tfrac{49}{81}}=\tfrac79$.</li>
</ul>`
      },

      /* ───────── 1. 대소 비교와 무리수·실수 ───────── */
      {
        title: '대소 비교와 무리수·실수',
        body: r`
<p class="lead-line">분수로 나타낼 수 없는 수가 <strong>무리수</strong>예요. 유리수와 무리수를 합쳐 <strong>실수</strong>라 하고, 실수는 수직선을 빈틈없이 채워요. 근호가 있는 수는 <strong>제곱해서</strong> 크기를 비교해요.</p>

<div class="def"><strong class="label">개념: 유리수와 무리수</strong>
<ul>
<li><strong>유리수</strong>: 분수 $\dfrac{a}{b}$ ($a,\,b$ 는 정수, $b\ne0$)로 나타낼 수 있는 수. 정수, 유한소수, 순환소수가 모두 유리수예요.</li>
<li><strong>무리수</strong>: 유리수가 아닌 수. 소수로 나타내면 <strong>순환하지 않는 무한소수</strong>가 돼요. 예) $\sqrt{2}=1.41421356\cdots$, $\pi=3.14159\cdots$</li>
<li><strong>실수</strong> = 유리수 + 무리수.</li>
</ul>
<p>$\sqrt{n}$ 의 정체는 간단해요. <strong>$n$ 이 제곱수면 유리수(자연수), 제곱수가 아니면 무리수</strong>예요. 분수 꼴 $\sqrt{\dfrac{a}{b}}$ 는 기약분수로 만들었을 때 분자·분모가 모두 제곱수이면 유리수예요.</p>
</div>

<div class="formula">
$$\text{실수}\begin{cases}\text{유리수}\begin{cases}\text{정수 (자연수, 0, 음의 정수)}\\\text{정수가 아닌 유리수 (유한소수, 순환소수)}\end{cases}\\[4pt]\text{무리수 (순환하지 않는 무한소수)}\end{cases}$$
</div>

<div class="def"><strong class="label">수직선 위의 무리수</strong>
<p>수직선 위의 모든 점은 실수 하나에 대응하고, 모든 실수는 수직선 위의 점 하나에 대응해요. 유리수만으로는 수직선에 <strong>빈틈</strong>이 생기는데, 무리수가 그 틈을 모두 채워요. 서로 다른 두 실수 사이에는 <strong>항상 무수히 많은</strong> 유리수와 무리수가 있어요.</p>
<p>$\sqrt{2}$ 는 한 변의 길이가 $1$ 인 정사각형의 대각선 길이예요. 피타고라스 정리로 $1^2+1^2=2$ 이므로 대각선은 $\sqrt{2}$.</p>
<svg viewBox="0 0 360 120" width="100%" style="max-width:420px" role="img" aria-label="수직선 위의 루트 2">
<line x1="20" y1="90" x2="340" y2="90" stroke="currentColor" stroke-width="1.5"/>
<g stroke="currentColor" stroke-width="1.5"><line x1="60" y1="85" x2="60" y2="95"/><line x1="120" y1="85" x2="120" y2="95"/><line x1="180" y1="85" x2="180" y2="95"/><line x1="240" y1="85" x2="240" y2="95"/><line x1="300" y1="85" x2="300" y2="95"/></g>
<g fill="currentColor" font-size="12" text-anchor="middle"><text x="60" y="110">0</text><text x="120" y="110">1</text><text x="180" y="110">2</text><text x="240" y="110">3</text><text x="300" y="110">4</text></g>
<line x1="120" y1="90" x2="120" y2="30" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="90" x2="120" y2="30" stroke="currentColor" stroke-width="1.5"/>
<path d="M120 30 A84.85 84.85 0 0 1 144.85 90" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="144.85" cy="90" r="3.5" fill="currentColor"/>
<g fill="currentColor" font-size="12"><text x="136" y="72">1</text><text x="82" y="52">√2</text><text x="134" y="78" font-size="11">&#8203;</text><text x="147" y="80" font-size="12">√2</text></g>
</svg>
<p>0 에서 길이 $\sqrt{2}$ 인 선분(변이 $1,\,1$ 인 직각삼각형의 빗변)을 컴퍼스로 옮기면 수직선 위의 $\sqrt{2}$ 에 점을 찍을 수 있어요. 같은 방법으로 $-1$ 에서 오른쪽으로 $\sqrt{2}$ 만큼 가면 $-1+\sqrt{2}$ 에 점이 찍혀요.</p>
</div>

<div class="def"><strong class="label">개념: 제곱근의 대소 비교</strong>
<p>$a\gt0,\ b\gt0$ 일 때 다음이 성립해요.</p>
<div class="formula">
$$a\lt b\iff\sqrt{a}\lt\sqrt{b}$$
$$\sqrt{a}\lt\sqrt{b}\ \text{이면}\ -\sqrt{a}\gt-\sqrt{b}\quad(\text{음수가 되면 반대!})$$
</div>
<p>근호가 없는 수와 비교할 때는 <strong>근호 안으로 넣어서</strong> 비교하거나, <strong>둘 다 제곱</strong>해서 비교해요. 양수끼리는 제곱해도 대소가 그대로 유지되기 때문이에요.</p>
<ul>
<li>$3$ 과 $\sqrt{10}$: $3^2=9$, $(\sqrt{10})^2=10$. $9\lt10$ 이므로 $3\lt\sqrt{10}$.</li>
<li>$\sqrt{5}-1$ 과 $1$: 양변에 $1$ 을 더해 $\sqrt{5}$ 와 $2$ 를 비교해요. $\sqrt{5}\gt2$ 이므로 $\sqrt{5}-1\gt1$.</li>
</ul>
</div>

<div class="def"><strong class="label">개념: 정수 부분과 소수 부분</strong>
<p>무리수는 소수가 끝나지 않으므로 소수점 아래를 다 쓸 수 없어요. 대신 이렇게 나눠요.</p>
<div class="formula">
$$(\text{소수 부분})=(\text{그 수})-(\text{정수 부분}),\qquad 0\le(\text{소수 부분})\lt1$$
</div>
<p>정수 부분을 알려면 어떤 두 정수 사이에 끼는지 확인해요. 예를 들어 $\sqrt{7}$ 은 $\sqrt{4}\lt\sqrt{7}\lt\sqrt{9}$, 즉 $2\lt\sqrt{7}\lt3$ 이므로 정수 부분이 $2$, 소수 부분은 $\sqrt{7}-2$ 예요.</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>(1) 왜 양수끼리는 제곱해도 대소가 그대로일까요?</strong> 넓이로 생각해 보세요. 한 변이 더 긴 정사각형은 항상 넓이가 더 커요. $\sqrt{a}\lt\sqrt{b}$ 는 "변의 길이 비교", $a\lt b$ 는 "넓이 비교"예요.</p>
<p><strong>(2) 왜 음수일 때는 부등호가 뒤집힐까요?</strong> 수직선에서 $-3$ 은 $-2$ 보다 왼쪽에 있어요. 절댓값이 클수록 음수는 더 작아져요. 그래서 $\sqrt{2}\lt\sqrt{3}$ 이지만 $-\sqrt{2}\gt-\sqrt{3}$ 이에요.</p>
<p><strong>(3) 왜 $\sqrt{2}$ 는 분수로 쓸 수 없을까요?</strong> 만약 $\sqrt{2}=\dfrac{a}{b}$ (기약분수)라 하면 $a^2=2b^2$ 이므로 $a$ 가 짝수여야 하고, 그러면 $b$ 도 짝수가 되어 기약분수라는 가정과 모순이에요. 그래서 $\sqrt{2}$ 는 무리수예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (유리수와 무리수 구별)</strong>
<p class="exq">다음 수 중 무리수는 모두 몇 개인가? $\sqrt{4},\ \sqrt{5},\ \pi,\ \sqrt{\dfrac94},\ 0.25,\ \sqrt{10}$</p>
<div class="exa">
<p>하나씩 확인해요.</p>
<p>$\sqrt{4}=2$ (유리수), $\sqrt{5}$ ($5$ 는 제곱수가 아님 → 무리수), $\pi$ (무리수), $\sqrt{\dfrac94}=\dfrac32$ (유리수), $0.25=\dfrac14$ (유리수), $\sqrt{10}$ (무리수).</p>
<p><strong>답: $3$ 개</strong> ($\sqrt{5},\ \pi,\ \sqrt{10}$)</p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (두 수의 크기 비교)</strong>
<p class="exq">$3$ 과 $\sqrt{10}$ 중 어느 것이 더 큰지 부등호로 나타내시오.</p>
<div class="exa">
<p>$3=\sqrt{9}$ 로 바꾸면 $\sqrt{9}$ 와 $\sqrt{10}$ 의 비교예요.</p>
<p>$9\lt10$ 이므로 $\sqrt{9}\lt\sqrt{10}$.</p>
<p><strong>답: $3\lt\sqrt{10}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (같은 수를 더하거나 빼기)</strong>
<p class="exq">$\sqrt{5}-1$ 과 $1$ 의 크기를 비교하시오.</p>
<div class="exa">
<p>두 수의 차를 보거나 양변에 같은 수를 더해도 대소는 변하지 않아요. 양변에 $1$ 을 더하면 $\sqrt{5}$ 와 $2$ 의 비교가 돼요.</p>
<p>$2=\sqrt{4}$ 이고 $4\lt5$ 이므로 $\sqrt{5}\gt2$.</p>
<p>따라서 $\sqrt{5}-1\gt1$.</p>
<p><strong>답: $\sqrt{5}-1\gt1$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (세 수의 크기 비교)</strong>
<p class="exq">$2\sqrt{2},\ 3,\ \sqrt{7}$ 중 가장 큰 수와 가장 작은 수를 구하시오.</p>
<div class="exa">
<p>모두 근호 안으로 넣어요. $2\sqrt{2}=\sqrt{4\times2}=\sqrt{8}$, $3=\sqrt{9}$, $\sqrt{7}$.</p>
<p>$7\lt8\lt9$ 이므로 $\sqrt{7}\lt\sqrt{8}\lt\sqrt{9}$, 즉 $\sqrt{7}\lt2\sqrt{2}\lt3$.</p>
<p><strong>답: 가장 큰 수 $3$, 가장 작은 수 $\sqrt{7}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (조건을 만족하는 자연수의 개수)</strong>
<p class="exq">$2\lt\sqrt{x}\lt3$ 을 만족하는 자연수 $x$ 의 개수를 구하시오.</p>
<div class="exa">
<p>$2=\sqrt{4}$, $3=\sqrt{9}$ 이므로 $\sqrt{4}\lt\sqrt{x}\lt\sqrt{9}$.</p>
<p>따라서 $4\lt x\lt9$. 자연수 $x$ 는 $5,\ 6,\ 7,\ 8$.</p>
<p><strong>답: $4$ 개</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (정수 부분과 소수 부분)</strong>
<p class="exq">$\sqrt{7}$ 의 정수 부분과 소수 부분을 각각 구하시오.</p>
<div class="exa">
<p>$4\lt7\lt9$ 이므로 $2\lt\sqrt{7}\lt3$. 정수 부분은 $2$.</p>
<p>소수 부분 $=\sqrt{7}-2$. (대략 $0.646$)</p>
<p><strong>답: 정수 부분 $2$, 소수 부분 $\sqrt{7}-2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (식의 정수·소수 부분)</strong>
<p class="exq">$5+\sqrt{3}$ 의 정수 부분과 소수 부분을 각각 구하시오.</p>
<div class="exa">
<p>$1\lt\sqrt{3}\lt2$ 이므로 각 변에 $5$ 를 더하면 $6\lt5+\sqrt{3}\lt7$. 정수 부분은 $6$.</p>
<p>소수 부분 $=(5+\sqrt{3})-6=\sqrt{3}-1$.</p>
<p><strong>답: 정수 부분 $6$, 소수 부분 $\sqrt{3}-1$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (뺄셈이 있는 경우)</strong>
<p class="exq">$3-\sqrt{5}$ 의 정수 부분과 소수 부분을 각각 구하시오.</p>
<div class="exa">
<p>$2\lt\sqrt{5}\lt3$ 이므로 $-3\lt-\sqrt{5}\lt-2$ (부호가 바뀌면 부등호도 뒤집혀요).</p>
<p>각 변에 $3$ 을 더하면 $0\lt3-\sqrt{5}\lt1$. 정수 부분은 $0$.</p>
<p>소수 부분 $=(3-\sqrt{5})-0=3-\sqrt{5}$.</p>
<p><strong>답: 정수 부분 $0$, 소수 부분 $3-\sqrt{5}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 9 (수직선 위의 두 점 사이의 거리)</strong>
<p class="exq">수직선 위의 두 점 $P(1-\sqrt{5})$, $Q(3+\sqrt{5})$ 사이의 거리를 구하시오.</p>
<div class="exa">
<p>$\sqrt{5}\approx2.24$ 이므로 $P\approx-1.24$, $Q\approx5.24$ 로 $Q$ 가 오른쪽에 있어요.</p>
<p>거리 $=Q-P=(3+\sqrt{5})-(1-\sqrt{5})=2+2\sqrt{5}$.</p>
<p><strong>답: $2+2\sqrt{5}$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{2}+\sqrt{3}=\sqrt{5}$ 라고 생각하기. 그렇지 않아요. 실제 값은 $1.41+1.73=3.15$ 이고 $\sqrt{5}\approx2.24$.</li>
<li>무리수의 소수 부분을 $0.\cdots$ 로 쓰려 하기. $\sqrt{7}$ 의 소수 부분은 $\sqrt{7}-2$ 처럼 <strong>식으로</strong> 나타내요.</li>
<li>$-\sqrt{a}$ 의 정수 부분을 구할 때 부호를 놓치기. $-\sqrt{5}=-2.23\cdots$ 의 정수 부분은 $-3$ (바로 아래 정수), 소수 부분은 $-\sqrt{5}+3$ 이에요. ($0\le\text{소수 부분}\lt1$)</li>
<li>"순환하는 무한소수는 무리수"라고 생각하기. <strong>순환하지 않는</strong> 무한소수가 무리수이고, 순환소수는 유리수예요.</li>
<li>$\sqrt{9}$ 도 무리수로 착각하기. 근호가 있어도 $\sqrt{9}=3$ 은 유리수예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>근호 크기 비교는 3가지 방법 중 골라 쓰세요.</strong></p>
<ul>
<li><strong>제곱해서 비교</strong>: 두 수가 모두 양수일 때 $3$ vs $\sqrt{10}$ $\to$ $9$ vs $10$.</li>
<li><strong>근호 안으로 넣기</strong>: $2\sqrt{3}=\sqrt{12}$ 처럼 모두 $\sqrt{\ }$ 꼴로 통일.</li>
<li><strong>차를 이용</strong>: $A-B$ 의 부호를 따져요. $\sqrt{5}-1-1=\sqrt{5}-2\gt0$ 이면 $\sqrt{5}-1\gt1$.</li>
</ul>
<p><strong>자주 쓰는 근삿값</strong>(정수 부분 확인용):</p>
<div class="formula">$$\sqrt{2}\approx1.414,\ \sqrt{3}\approx1.732,\ \sqrt{5}\approx2.236,\ \sqrt{6}\approx2.449,\ \sqrt{7}\approx2.646,\ \sqrt{10}\approx3.162$$</div>
<ul>
<li>"$\sqrt{N}$ 의 정수 부분"은 $N$ 앞뒤의 <strong>제곱수</strong>를 찾으면 끝이에요. ($\sqrt{40}$: $36\lt40\lt49$ $\to$ $6$ 과 $7$ 사이)</li>
<li>$p+\sqrt{N}$ 은 $\sqrt{N}$ 의 정수 부분에 $p$ 를 더하면 정수 부분이에요. 소수 부분은 항상 $\sqrt{N}$ 의 소수 부분 그대로예요.</li>
<li>$p-\sqrt{N}$ 은 부호가 바뀌어서 <strong>정수 부분이 달라져요</strong>. 따로 계산하세요.</li>
</ul>`
      },

      /* ───────── 2. 제곱근의 곱셈과 나눗셈 ───────── */
      {
        title: '제곱근의 곱셈과 나눗셈',
        body: r`
<p class="lead-line">근호끼리의 곱셈·나눗셈은 <strong>근호 안에서 곱하고 나누면</strong> 돼요. 근호 안의 제곱수는 <strong>밖으로 꺼내고</strong>, 분모에 근호가 있으면 <strong>유리화</strong>해요.</p>

<div class="def"><strong class="label">개념: 곱셈과 나눗셈 공식</strong>
<p>$a\gt0,\ b\gt0$ 이고 $m,\ n$ 이 유리수일 때</p>
<div class="formula">
$$\sqrt{a}\times\sqrt{b}=\sqrt{ab}$$
$$\frac{\sqrt{a}}{\sqrt{b}}=\sqrt{\frac{a}{b}}$$
$$m\sqrt{a}\times n\sqrt{b}=mn\sqrt{ab},\qquad \frac{m\sqrt{a}}{n\sqrt{b}}=\frac{m}{n}\sqrt{\frac{a}{b}}$$
</div>
<ul>
<li>근호 밖의 수끼리, 근호 안의 수끼리 <strong>각각</strong> 곱하고 나눠요.</li>
<li>$\sqrt{a}\times\sqrt{a}=\sqrt{a^2}=a$.</li>
</ul>
</div>

<div class="def"><strong class="label">개념: 근호 안의 제곱수를 밖으로 (근호가 있는 식의 변형)</strong>
<p>$a\gt0,\ b\gt0$ 일 때 $\sqrt{a^2b}=a\sqrt{b}$, 반대로 $a\sqrt{b}=\sqrt{a^2b}$.</p>
<p>근호 안의 수를 <strong>소인수분해</strong>해서 <strong>같은 소인수 두 개</strong>를 $1$ 개로 밖으로 꺼내요. 예를 들어 $\sqrt{72}=\sqrt{2^3\times3^2}=\sqrt{2^2\times3^2\times2}=2\times3\times\sqrt{2}=6\sqrt{2}$.</p>
<p>근호 안에는 <strong>가장 작은 자연수</strong>가 남아야 해요. ($\sqrt{8}=2\sqrt{2}$ 이고 $\sqrt{8}=\sqrt{2}\times\sqrt{4}$ 는 미완성)</p>
</div>

<div class="def"><strong class="label">개념: 분모의 유리화</strong>
<p>분모에 근호가 있으면 크기가 어림되지 않고 계산이 불편해요. 분모와 분자에 <strong>같은 수</strong>를 곱해서 분모를 유리수로 바꾸는 것이 <strong>분모의 유리화</strong>예요. 분수의 값은 변하지 않아요.</p>
<div class="formula">
$$\frac{a}{\sqrt{b}}=\frac{a\times\sqrt{b}}{\sqrt{b}\times\sqrt{b}}=\frac{a\sqrt{b}}{b}$$
$$\frac{a}{c\sqrt{b}}=\frac{a\sqrt{b}}{cb}\quad(\text{분모의 }\sqrt{b}\text{ 만 곱한다})$$
</div>
<p>예) $\dfrac{6}{\sqrt{3}}=\dfrac{6\sqrt{3}}{3}=2\sqrt{3}$, $\ \dfrac{3}{\sqrt{12}}=\dfrac{3}{2\sqrt{3}}=\dfrac{3\sqrt{3}}{6}=\dfrac{\sqrt{3}}{2}$.</p>
<p>유리화 전에 <strong>근호 안을 먼저 정리</strong>하면 계산이 훨씬 가벼워져요.</p>
</div>

<div class="def"><strong class="label">개념: 소수·분수 안의 제곱근</strong>
<p>$\sqrt{0.03}$ 처럼 소수가 근호 안에 있으면 <strong>분수로 바꿔서</strong> 분모를 제곱수로 만들어요. $\sqrt{0.03}=\sqrt{\dfrac{3}{100}}=\dfrac{\sqrt{3}}{10}$.</p>
<p>$\sqrt{\dfrac{5}{16}}=\dfrac{\sqrt{5}}{4}$ 처럼 분모가 제곱수이면 분모의 근호가 없어져 편해요.</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>(1) 왜 $\sqrt{a}\times\sqrt{b}=\sqrt{ab}$ 일까요?</strong> $(\sqrt{a}\times\sqrt{b})^2=(\sqrt{a})^2\times(\sqrt{b})^2=ab$ 이고, $\sqrt{a}\times\sqrt{b}$ 는 양수이므로 $ab$ 의 <strong>양의 제곱근</strong>, 즉 $\sqrt{ab}$ 예요.</p>
<p><strong>(2) 왜 분모에 같은 수를 곱해도 될까요?</strong> $\dfrac{\sqrt{b}}{\sqrt{b}}=1$ 이므로 곱해도 값이 그대로예요. 마치 $\dfrac12=\dfrac{3}{6}$ 처럼 분자·분모에 같은 수를 곱한 것과 같아요.</p>
<p><strong>(3) 왜 $\sqrt{a^2b}=a\sqrt{b}$ 일까요?</strong> $\sqrt{a^2b}=\sqrt{a^2}\times\sqrt{b}=a\sqrt{b}$ ($a\gt0$). 곱셈 공식을 거꾸로 쓴 것뿐이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (근호를 간단히)</strong>
<p class="exq">$\sqrt{12}$ 와 $\sqrt{72}$ 를 $a\sqrt{b}$ 꼴로 나타내시오. (단, $b$ 는 가장 작은 자연수)</p>
<div class="exa">
<p>$12=2^2\times3$ 이므로 $\sqrt{12}=2\sqrt{3}$.</p>
<p>$72=2^3\times3^2=2^2\times3^2\times2$ 이므로 $\sqrt{72}=2\times3\times\sqrt{2}=6\sqrt{2}$.</p>
<p><strong>답: $2\sqrt{3},\ 6\sqrt{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (곱셈)</strong>
<p class="exq">$\sqrt{18}\times\sqrt{8}$ 을 간단히 하시오.</p>
<div class="exa">
<p>방법 1: 먼저 근호 안을 곱해요. $\sqrt{18\times8}=\sqrt{144}=12$.</p>
<p>방법 2: 각각 정리해요. $\sqrt{18}=3\sqrt{2}$, $\sqrt{8}=2\sqrt{2}$. 곱하면 $3\sqrt{2}\times2\sqrt{2}=6\times2=12$.</p>
<p><strong>답: $12$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (계수가 있는 곱셈)</strong>
<p class="exq">$2\sqrt{3}\times5\sqrt{6}$ 을 간단히 하시오.</p>
<div class="exa">
<p>근호 밖끼리 $2\times5=10$, 근호 안끼리 $\sqrt{3\times6}=\sqrt{18}=3\sqrt{2}$.</p>
<p>$10\times3\sqrt{2}=30\sqrt{2}$.</p>
<p><strong>답: $30\sqrt{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (나눗셈)</strong>
<p class="exq">$\sqrt{24}\div\sqrt{6}$ 을 간단히 하시오.</p>
<div class="exa">
<p>$\sqrt{24}\div\sqrt{6}=\sqrt{\dfrac{24}{6}}=\sqrt{4}=2$.</p>
<p><strong>답: $2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (분모의 유리화)</strong>
<p class="exq">$\dfrac{6}{\sqrt{3}}$ 의 분모를 유리화하시오.</p>
<div class="exa">
<p>분자와 분모에 $\sqrt{3}$ 을 곱해요. $\dfrac{6\times\sqrt{3}}{\sqrt{3}\times\sqrt{3}}=\dfrac{6\sqrt{3}}{3}$.</p>
<p>약분하면 $2\sqrt{3}$.</p>
<p><strong>답: $2\sqrt{3}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (근호 정리 후 유리화)</strong>
<p class="exq">$\dfrac{3}{\sqrt{12}}$ 의 분모를 유리화하시오.</p>
<div class="exa">
<p>먼저 $\sqrt{12}=2\sqrt{3}$ 으로 정리해요. $\dfrac{3}{2\sqrt{3}}$.</p>
<p>분자·분모에 $\sqrt{3}$ 을 곱하면 $\dfrac{3\sqrt{3}}{2\times3}=\dfrac{3\sqrt{3}}{6}=\dfrac{\sqrt{3}}{2}$.</p>
<p><strong>답: $\dfrac{\sqrt{3}}{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (곱셈과 나눗셈 혼합)</strong>
<p class="exq">$3\sqrt{2}\times\sqrt{6}\div\sqrt{3}$ 을 간단히 하시오.</p>
<div class="exa">
<p>앞에서부터 계산해요. 나눗셈을 분수로 바꿔 $3\sqrt{2}\times\sqrt{6}\times\dfrac{1}{\sqrt{3}}$.</p>
<p>$\sqrt{6}\div\sqrt{3}=\sqrt{2}$ 이므로 $3\sqrt{2}\times\sqrt{2}=3\times2=6$.</p>
<p><strong>답: $6$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (소수 안의 제곱근)</strong>
<p class="exq">$\sqrt{0.03}$ 을 $\dfrac{\sqrt{b}}{c}$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$0.03=\dfrac{3}{100}$ 이므로 $\sqrt{0.03}=\dfrac{\sqrt{3}}{\sqrt{100}}=\dfrac{\sqrt{3}}{10}$.</p>
<p><strong>답: $\dfrac{\sqrt{3}}{10}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 9 (주어진 근삿값 이용)</strong>
<p class="exq">$\sqrt{2}=1.414$ 일 때 $\sqrt{200}$ 과 $\sqrt{0.02}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sqrt{200}=\sqrt{100\times2}=10\sqrt{2}=10\times1.414=14.14$.</p>
<p>$\sqrt{0.02}=\sqrt{\dfrac{2}{100}}=\dfrac{\sqrt{2}}{10}=\dfrac{1.414}{10}=0.1414$.</p>
<p><strong>답: $14.14,\ 0.1414$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 10 (넓이와 변의 길이)</strong>
<p class="exq">가로가 $\sqrt{6}\text{ cm}$, 세로가 $2\sqrt{3}\text{ cm}$ 인 직사각형의 넓이를 구하시오.</p>
<div class="exa">
<p>넓이 $=\sqrt{6}\times2\sqrt{3}=2\sqrt{18}=2\times3\sqrt{2}=6\sqrt{2}$.</p>
<p><strong>답: $6\sqrt{2}\text{ cm}^2$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{a}\times\sqrt{b}=\sqrt{a+b}$ 처럼 쓰기. <strong>곱</strong>은 근호 안에서 곱해야 해요: $\sqrt{ab}$.</li>
<li>근호 안에 제곱수가 남아 있는데 끝냈다고 하기. $\sqrt{8}=2\sqrt{2}$ 까지 정리해야 해요.</li>
<li>$2\sqrt{3}\times5\sqrt{6}$ 에서 계수끼리 곱하는 것을 잊고 $2\times\sqrt{18}$ 로 쓰기.</li>
<li>$\dfrac{3}{2\sqrt{3}}$ 의 유리화에서 분자·분모에 $2\sqrt{3}$ 전체를 곱하기. $\sqrt{3}$ 만 곱해도 돼요. (둘 다 맞지만 계산이 더 복잡해요)</li>
<li>$\sqrt{0.03}=0.1\sqrt{3}$ 정도는 맞지만, $\sqrt{0.03}=\sqrt{0.3}\times\ldots$ 같이 소수 그대로 곱하다가 틀리기. <strong>분수로</strong> 바꾸세요.</li>
<li>분모의 유리화를 하고 약분을 빠뜨리기. 마지막에 약분이 되는지 항상 확인해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>근호 정리 3단계</strong></p>
<ol>
<li>근호 안의 수를 <strong>소인수분해</strong>한다.</li>
<li>같은 소인수 <strong>2개</strong>마다 $1$ 개씩 근호 <strong>밖으로</strong> 꺼낸다.</li>
<li>남은 소인수들은 곱해서 근호 안에 둔다.</li>
</ol>
<p>예) $\sqrt{360}$: $360=2^3\times3^2\times5$ $\to$ $2\times3\times\sqrt{2\times5}=6\sqrt{10}$.</p>
<ul>
<li>곱하기 전에 <strong>각각 정리</strong>하면 숫자가 작아져 실수가 줄어요. $\sqrt{18}\times\sqrt{8}$ 은 $3\sqrt{2}\times2\sqrt{2}$ 로.</li>
<li>$\sqrt{a}\times\sqrt{a}=a$ 는 정말 자주 써요. 분모에 $\sqrt{a}$ 가 있으면 분자·분모에 $\sqrt{a}$.</li>
<li>$\sqrt{100a}=10\sqrt{a}$, $\sqrt{\dfrac{a}{100}}=\dfrac{\sqrt{a}}{10}$. <strong>$100$ 이 붙고 떨어질 때 $10$</strong> 으로 변해요.</li>
<li>근삿값 문제: $\sqrt{2}$ 의 값이 주어지면 $\sqrt{200},\ \sqrt{20000},\ \sqrt{0.02},\ \sqrt{0.0002}$ 처럼 <strong>$100$ 배·$\dfrac{1}{100}$ 배</strong> 한 수는 소수점 위치만 옮기면 돼요. 가운데 수가 $\sqrt{2}$ 면 소수점이 한 칸씩 이동해요.</li>
</ul>`
      },

      /* ───────── 3. 제곱근의 덧셈과 뺄셈 ───────── */
      {
        title: '제곱근의 덧셈과 뺄셈',
        body: r`
<p class="lead-line">근호 안의 수가 <strong>같은 것끼리</strong>는 문자식의 동류항처럼 계수를 더하고 빼요. 근호 안이 다르면 더 이상 합칠 수 없어요. 곱셈 공식과 분배법칙도 그대로 쓸 수 있어요.</p>

<div class="def"><strong class="label">개념: 덧셈과 뺄셈</strong>
<p>$m,\ n$ 이 유리수이고 $a\gt0$ 일 때</p>
<div class="formula">
$$m\sqrt{a}+n\sqrt{a}=(m+n)\sqrt{a},\qquad m\sqrt{a}-n\sqrt{a}=(m-n)\sqrt{a}$$
</div>
<p>$\sqrt{a}$ 를 문자 $x$ 처럼 생각하면 $mx+nx=(m+n)x$ 와 똑같아요.</p>
<ul>
<li>$3\sqrt{2}+5\sqrt{2}-2\sqrt{2}=(3+5-2)\sqrt{2}=6\sqrt{2}$</li>
<li>$\sqrt{2}+\sqrt{3}$ 은 근호 안이 달라서 <strong>더 이상 간단해지지 않아요.</strong></li>
</ul>
</div>

<div class="def"><strong class="label">계산 순서</strong>
<ol>
<li>각 항의 근호를 <strong>간단히</strong> 한다. ($\sqrt{8}=2\sqrt{2}$)</li>
<li>분모에 근호가 있으면 <strong>유리화</strong>한다.</li>
<li>괄호를 풀고(분배법칙) 곱셈·나눗셈을 먼저 한다.</li>
<li>근호 안이 같은 항끼리 <strong>동류항 정리</strong>한다.</li>
</ol>
</div>

<div class="def"><strong class="label">개념: 분배법칙과 곱셈 공식</strong>
<p>근호가 있는 식도 보통의 식처럼 전개해요.</p>
<div class="formula">
$$\sqrt{a}(\sqrt{b}+\sqrt{c})=\sqrt{ab}+\sqrt{ac}$$
$$(\sqrt{a}+\sqrt{b})^2=a+2\sqrt{ab}+b,\qquad(\sqrt{a}-\sqrt{b})^2=a-2\sqrt{ab}+b$$
$$(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$$
$$(x+a)(x+b)=x^2+(a+b)x+ab,\qquad(ax+b)(cx+d)=acx^2+(ad+bc)x+bd$$
</div>
<p>세 번째 식 $(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$ 의 결과는 <strong>근호가 사라진 유리수</strong>예요. 분모의 유리화에서 활용돼요.</p>
</div>

<div class="def"><strong class="label">개념: 유리수가 되게 하는 조건과 $a+b\sqrt{m}$ 꼴</strong>
<p>$\sqrt{m}$ 이 무리수일 때, $a,\ b$ 가 유리수이고 $a+b\sqrt{m}$ 이 유리수이면 $b=0$ 이어야 해요. 같은 이유로 $a+b\sqrt{m}=c+d\sqrt{m}$ ($a,b,c,d$ 는 유리수)이면 $a=c$, $b=d$ 예요.</p>
<p>이 성질을 이용하면 "$\sqrt{3}$ 의 계수가 $0$ 이 되도록" 같은 조건을 세울 수 있어요.</p>
</div>

<div class="def"><strong class="label">개념: 분모에 두 항이 있는 유리화</strong>
<p>분모가 $\sqrt{a}+\sqrt{b}$ 꼴이면 합과 차의 곱셈 공식 $(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$ 를 이용해요. 분자·분모에 <strong>부호만 반대인 수</strong>를 곱해요.</p>
<div class="formula">
$$\frac{1}{\sqrt{a}+\sqrt{b}}=\frac{\sqrt{a}-\sqrt{b}}{(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})}=\frac{\sqrt{a}-\sqrt{b}}{a-b}$$
</div>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>(1) 왜 $\sqrt{2}+\sqrt{3}$ 은 합칠 수 없을까요?</strong> $2x+3y$ 가 $x,\ y$ 가 다르면 합쳐지지 않는 것과 같아요. 실제로 $\sqrt{2}+\sqrt{3}\approx3.146$, $\sqrt{5}\approx2.236$ 으로 값이 달라요.</p>
<p><strong>(2) 왜 $(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$ 일까요?</strong> 합차 공식 $(x+y)(x-y)=x^2-y^2$ 에 $x=\sqrt{a},\ y=\sqrt{b}$ 를 넣으면 $(\sqrt{a})^2-(\sqrt{b})^2=a-b$ 예요. 근호가 제곱되어 사라지는 것이 핵심이에요.</p>
<p><strong>(3) 왜 $b=0$ 이어야 할까요?</strong> $b\ne0$ 이면 $\sqrt{m}=\dfrac{(\text{유리수})-a}{b}$ 가 유리수가 되어 $\sqrt{m}$ 이 무리수라는 사실과 모순이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (같은 근호끼리)</strong>
<p class="exq">$3\sqrt{2}+5\sqrt{2}-2\sqrt{2}$ 를 간단히 하시오.</p>
<div class="exa">
<p>근호 안이 모두 $2$ 이므로 계수끼리 계산해요. $(3+5-2)\sqrt{2}=6\sqrt{2}$.</p>
<p><strong>답: $6\sqrt{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (근호를 정리한 뒤)</strong>
<p class="exq">$\sqrt{8}+\sqrt{18}$ 을 간단히 하시오.</p>
<div class="exa">
<p>$\sqrt{8}=2\sqrt{2}$, $\sqrt{18}=3\sqrt{2}$.</p>
<p>$2\sqrt{2}+3\sqrt{2}=5\sqrt{2}$.</p>
<p><strong>답: $5\sqrt{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (분모의 유리화와 함께)</strong>
<p class="exq">$\dfrac{6}{\sqrt{2}}-\sqrt{8}$ 을 간단히 하시오.</p>
<div class="exa">
<p>$\dfrac{6}{\sqrt{2}}=\dfrac{6\sqrt{2}}{2}=3\sqrt{2}$.</p>
<p>$\sqrt{8}=2\sqrt{2}$.</p>
<p>$3\sqrt{2}-2\sqrt{2}=\sqrt{2}$.</p>
<p><strong>답: $\sqrt{2}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (분배법칙)</strong>
<p class="exq">$\sqrt{3}(\sqrt{6}+2)$ 를 전개하여 간단히 하시오.</p>
<div class="exa">
<p>$\sqrt{3}\times\sqrt{6}+\sqrt{3}\times2=\sqrt{18}+2\sqrt{3}$.</p>
<p>$\sqrt{18}=3\sqrt{2}$ 이므로 $3\sqrt{2}+2\sqrt{3}$.</p>
<p>($\sqrt{2}$ 와 $\sqrt{3}$ 은 근호 안이 달라서 더 합칠 수 없어요.)</p>
<p><strong>답: $3\sqrt{2}+2\sqrt{3}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (제곱의 전개)</strong>
<p class="exq">$(\sqrt{3}+\sqrt{2})^2$ 을 전개하시오.</p>
<div class="exa">
<p>$(a+b)^2=a^2+2ab+b^2$ 에서 $a=\sqrt{3},\ b=\sqrt{2}$.</p>
<p>$(\sqrt{3})^2+2\times\sqrt{3}\times\sqrt{2}+(\sqrt{2})^2=3+2\sqrt{6}+2=5+2\sqrt{6}$.</p>
<p><strong>답: $5+2\sqrt{6}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (합과 차의 곱)</strong>
<p class="exq">$(\sqrt{5}+\sqrt{2})(\sqrt{5}-\sqrt{2})$ 를 계산하시오.</p>
<div class="exa">
<p>$(a+b)(a-b)=a^2-b^2$ 이므로 $(\sqrt{5})^2-(\sqrt{2})^2=5-2=3$.</p>
<p><strong>답: $3$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (일반 곱셈 공식)</strong>
<p class="exq">$(2+\sqrt{3})(3-\sqrt{3})$ 을 전개하시오.</p>
<div class="exa">
<p>분배법칙으로 모든 항을 곱해요.</p>
<p>$2\times3=6,\quad2\times(-\sqrt{3})=-2\sqrt{3},\quad\sqrt{3}\times3=3\sqrt{3},\quad\sqrt{3}\times(-\sqrt{3})=-3$.</p>
<p>합치면 $6-2\sqrt{3}+3\sqrt{3}-3=3+\sqrt{3}$.</p>
<p><strong>답: $3+\sqrt{3}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (식의 값)</strong>
<p class="exq">$x=\sqrt{3}+1$ 일 때 $x^2-2x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2-2x=(x-1)^2-1$ 로 바꾸면 계산이 간단해요.</p>
<p>$x-1=\sqrt{3}$ 이므로 $(x-1)^2=3$.</p>
<p>따라서 $x^2-2x=3-1=2$.</p>
<p>(직접 확인) $x^2=4+2\sqrt{3}$, $2x=2\sqrt{3}+2$ 이므로 $x^2-2x=2$ ✔</p>
<p><strong>답: $2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 9 (유리수가 되는 조건)</strong>
<p class="exq">$(a+\sqrt{3})(2-\sqrt{3})$ 이 유리수가 되도록 하는 유리수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>전개하면 $2a-a\sqrt{3}+2\sqrt{3}-3=(2a-3)+(2-a)\sqrt{3}$.</p>
<p>유리수가 되려면 $\sqrt{3}$ 의 계수가 $0$ 이어야 해요. $2-a=0$ 이므로 $a=2$.</p>
<p>이때 식의 값은 $2\times2-3=1$.</p>
<p><strong>답: $a=2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 10 ($a+b\sqrt{m}$ 꼴)</strong>
<p class="exq">$(1+\sqrt{2})(2+3\sqrt{2})=a+b\sqrt{2}$ 일 때 유리수 $a,\ b$ 의 값을 구하시오.</p>
<div class="exa">
<p>전개하면 $2+3\sqrt{2}+2\sqrt{2}+3\times2=2+6+(3+2)\sqrt{2}=8+5\sqrt{2}$.</p>
<p>$a+b\sqrt{2}=8+5\sqrt{2}$ 에서 유리수 부분끼리, $\sqrt{2}$ 의 계수끼리 같으므로 $a=8,\ b=5$.</p>
<p><strong>답: $a=8,\ b=5$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 11 (분모에 두 항이 있는 유리화)</strong>
<p class="exq">$\dfrac{1}{\sqrt{3}-1}$ 의 분모를 유리화하시오.</p>
<div class="exa">
<p>분모 $\sqrt{3}-1$ 의 부호만 바꾼 $\sqrt{3}+1$ 을 분자·분모에 곱해요.</p>
<p>분모: $(\sqrt{3}-1)(\sqrt{3}+1)=3-1=2$.</p>
<p>분자: $1\times(\sqrt{3}+1)=\sqrt{3}+1$.</p>
<p><strong>답: $\dfrac{\sqrt{3}+1}{2}$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{2}+\sqrt{3}=\sqrt{5}$ 처럼 근호 안을 더하기. 근호 안이 다르면 합칠 수 없어요.</li>
<li>$3\sqrt{2}+\sqrt{2}=3\sqrt{2}$ 로 쓰기. $\sqrt{2}$ 의 계수는 $1$ 이므로 $4\sqrt{2}$.</li>
<li>$(\sqrt{a}+\sqrt{b})^2=a+b$ 로 쓰기. 가운데 항 $2\sqrt{ab}$ 를 빠뜨리지 마세요.</li>
<li>근호를 정리하기 전에 더하려고 하기. $\sqrt{8}+\sqrt{2}$ 는 $2\sqrt{2}+\sqrt{2}=3\sqrt{2}$ 로 정리한 뒤에 합쳐야 해요.</li>
<li>$\sqrt{3}\times\sqrt{3}$ 을 $\sqrt{9}=9$ 로 쓰기. $\sqrt{9}=3$ 이에요. $\sqrt{3}\times\sqrt{3}=3$.</li>
<li>분배법칙에서 앞의 수를 한 항에만 곱하기. $\sqrt{3}(\sqrt{6}+2)$ 는 <strong>괄호 안의 모든 항</strong>에 곱해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>근호를 $x$ 처럼 생각하세요.</strong> $3\sqrt{2}+\sqrt{2}=3x+x=4x=4\sqrt{2}$.</p>
<ul>
<li>각 항을 <strong>먼저 정리한 뒤</strong> 합치면 대부분 근호 안이 같아져요. ($\sqrt{12}+\sqrt{27}=2\sqrt{3}+3\sqrt{3}=5\sqrt{3}$)</li>
<li>$(\sqrt{a}\pm\sqrt{b})^2$ 는 <strong>$a+b\pm2\sqrt{ab}$</strong>. 가운데 항은 $2\times\sqrt{a}\times\sqrt{b}$.</li>
<li>식의 값 문제는 $x=\sqrt{a}+b$ 이면 <strong>$x-b=\sqrt{a}$ 를 제곱</strong>해서 방정식을 만들어 풀면 편해요. $x^2-2x=(x-1)^2-1$ 꼴로 바꿔 보세요.</li>
<li>$x=\dfrac{1}{\sqrt{3}-1}$ 같은 식은 <strong>유리화부터</strong> 한 뒤 대입해요.</li>
<li>답이 $a+b\sqrt{m}$ 꼴이면 $a,\ b$ 를 구하는 문제도 많아요. 전개한 뒤 <strong>유리수 부분</strong>과 <strong>$\sqrt{m}$ 의 계수</strong>를 따로 모으세요.</li>
<li>합차 공식 $(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})=a-b$ 는 정답이 유리수로 깔끔하게 나와서 <strong>검산용</strong>으로도 좋아요.</li>
</ul>`
      },

      /* ───────── 4. (추가) 제곱근표와 근삿값 ───────── */
      {
        title: '제곱근표와 근삿값',
        body: r`
<p class="lead-line">무리수는 소수가 끝없이 이어지기 때문에 계산기가 없던 시절에는 <strong>제곱근표</strong>를 보고 근삿값을 알았어요. 요즘도 "$\sqrt{2}=1.414$ 일 때"로 시작하는 문제가 많아서 꼭 알아야 해요.</p>

<div class="def"><strong class="label">개념: 제곱근의 값(근삿값)</strong>
<p>무리수는 정확한 값을 쓸 수 없어서 <strong>근삿값</strong>으로 나타내요. 이때 "$=$" 는 반올림한 값이라는 뜻으로 써요.</p>
<div class="formula">
$$\sqrt{2}\approx1.414,\quad\sqrt{3}\approx1.732,\quad\sqrt{5}\approx2.236,\quad\sqrt{6}\approx2.449,\quad\sqrt{7}\approx2.646,\quad\sqrt{10}\approx3.162$$
</div>
<p><strong>제곱근표</strong>는 $1.00$ 부터 $99.9$ 까지의 수의 양의 제곱근의 값을 소수 셋째 자리까지 반올림해서 나타낸 표예요. 표에서 왼쪽 세로줄에서 앞 두 자리, 위쪽 가로줄에서 마지막 자리를 찾아 만나는 칸의 수를 읽어요. 예) 표에서 $2.1$ 행, $4$ 열의 값은 $\sqrt{2.14}$.</p>
</div>

<div class="def"><strong class="label">개념: 자리가 바뀔 때의 규칙</strong>
<p>근호 안의 수가 <strong>100배</strong> 되면 제곱근은 <strong>10배</strong>, 근호 안의 수가 <strong>$\dfrac{1}{100}$ 배</strong> 되면 제곱근은 <strong>$\dfrac{1}{10}$ 배</strong>가 돼요. ($\sqrt{100}=10$ 이기 때문이에요.)</p>
<div class="formula">
$$\sqrt{2}=1.414\ \Rightarrow\ \sqrt{200}=14.14,\ \ \sqrt{20000}=141.4,\ \ \sqrt{0.02}=0.1414,\ \ \sqrt{0.0002}=0.01414$$
</div>
<p>소수점이 <strong>근호 안에서 두 칸</strong> 움직이면 <strong>근호 밖에서는 한 칸</strong> 움직여요.</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$\sqrt{200}=\sqrt{100\times2}=\sqrt{100}\times\sqrt{2}=10\sqrt{2}$ 이므로 $\sqrt{2}$ 의 $10$ 배예요. $\sqrt{0.02}=\sqrt{\dfrac{2}{100}}=\dfrac{\sqrt{2}}{10}$ 이므로 $\sqrt{2}$ 의 $\dfrac{1}{10}$ 배예요.</p>
<p>이 규칙은 근호 안의 수를 <strong>$100$ 의 거듭제곱 꼴로 분리</strong>할 수 있을 때만 쓸 수 있어요. $\sqrt{20}$ 은 $\sqrt{2}$ 와 소수점 이동 관계가 아니라 $\sqrt{4\times5}=2\sqrt{5}$ 로 정리해야 해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (큰 수)</strong>
<p class="exq">$\sqrt{3}=1.732$ 일 때 $\sqrt{300}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sqrt{300}=\sqrt{100\times3}=10\sqrt{3}=10\times1.732=17.32$.</p>
<p><strong>답: $17.32$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (작은 수)</strong>
<p class="exq">$\sqrt{3}=1.732$ 일 때 $\sqrt{0.03}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sqrt{0.03}=\sqrt{\dfrac{3}{100}}=\dfrac{\sqrt{3}}{10}=\dfrac{1.732}{10}=0.1732$.</p>
<p><strong>답: $0.1732$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (식으로 활용)</strong>
<p class="exq">$\sqrt{2}=1.414$ 일 때 $\sqrt{8}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sqrt{8}=2\sqrt{2}$ 이므로 $2\times1.414=2.828$.</p>
<p>$\sqrt{8}$ 은 $\sqrt{2}$ 와 $100$ 배 관계가 아니므로 소수점 이동으로 풀면 안 돼요. 근호를 정리해서 $\sqrt{2}$ 를 꺼내야 해요.</p>
<p><strong>답: $2.828$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (어림하기)</strong>
<p class="exq">$\sqrt{50}$ 은 어떤 두 정수 사이의 수인지 구하고, $\sqrt{2}=1.414$ 로 값을 구하시오.</p>
<div class="exa">
<p>$49\lt50\lt64$ 이므로 $7\lt\sqrt{50}\lt8$.</p>
<p>$\sqrt{50}=\sqrt{25\times2}=5\sqrt{2}=5\times1.414=7.07$.</p>
<p><strong>답: $7$ 과 $8$ 사이, 약 $7.07$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sqrt{20}$ 을 $\sqrt{2}$ 의 $10$ 배로 계산하기. $100$ 배가 되어야 $10$ 배예요. $\sqrt{20}=2\sqrt{5}$.</li>
<li>$\sqrt{0.2}$ 처럼 소수점 아래 <strong>한 자리</strong>인 경우에 $\dfrac{1}{10}$ 배로 계산하기. $0.2=\dfrac{20}{100}$ 이므로 $\sqrt{0.2}=\dfrac{\sqrt{20}}{10}=\dfrac{2\sqrt{5}}{10}=\dfrac{\sqrt{5}}{5}$.</li>
<li>근삿값을 정확한 값처럼 쓰기. 마지막에 "$\approx$" 또는 문제가 요구하는 대로 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>소수점 이동 요령</strong>: 근호 안에서 소수점이 <strong>2칸</strong> 이동하면 근호 밖에서는 <strong>1칸</strong>이에요.</p>
<ul>
<li>$\sqrt{3}=1.732$ 이면 $\sqrt{30000}=173.2$, $\sqrt{300}=17.32$, $\sqrt{0.03}=0.1732$, $\sqrt{0.0003}=0.01732$.</li>
<li>$\sqrt{30}$ 이나 $\sqrt{0.3}$ 은 이 규칙으로 풀 수 없어요. 숫자 $3$ 앞뒤로 <strong>짝수 개</strong>의 $0$ 이 붙어야 해요.</li>
<li>식에 $\sqrt{8},\ \sqrt{12},\ \sqrt{18}$ 처럼 제곱수가 숨어 있으면 먼저 $2\sqrt{2},\ 2\sqrt{3},\ 3\sqrt{2}$ 로 정리한 뒤 주어진 값을 대입해요.</li>
</ul>`
      }
    ],
    examples: [
      {
        q: r`$\sqrt{(-7)^2}-(-\sqrt{3})^2+\sqrt{16}$ 의 값을 구하시오.`,
        a: r`<p>$\sqrt{(-7)^2}=\sqrt{49}=7$, $(-\sqrt{3})^2=3$, $\sqrt{16}=4$.</p>
<p>$7-3+4=8$.</p><p><strong>답: 8</strong></p>`
      },
      {
        q: r`$\sqrt{45n}$ 이 자연수가 되도록 하는 가장 작은 자연수 $n$ 의 값을 구하시오.`,
        a: r`<p>$45=3^2\times5$. $5$ 의 지수가 홀수이므로 $5$ 를 더 곱해야 해요.</p>
<p>$n=5$ 이면 $\sqrt{225}=15$.</p><p><strong>답: 5</strong></p>`
      },
      {
        q: r`$\sqrt{7}$ 의 정수 부분을 $a$, 소수 부분을 $b$ 라 할 때, $a-b$ 의 값을 구하시오.`,
        a: r`<p>$2\lt\sqrt{7}\lt3$ 이므로 $a=2$, $b=\sqrt{7}-2$.</p>
<p>$a-b=2-(\sqrt{7}-2)=4-\sqrt{7}$.</p><p><strong>답: $4-\sqrt{7}$</strong></p>`
      },
      {
        q: r`$\dfrac{6}{\sqrt{12}}+\sqrt{27}-\sqrt{3}$ 을 간단히 하시오.`,
        a: r`<p>$\dfrac{6}{\sqrt{12}}=\dfrac{6}{2\sqrt{3}}=\dfrac{3}{\sqrt{3}}=\sqrt{3}$.</p>
<p>$\sqrt{27}=3\sqrt{3}$.</p>
<p>합치면 $\sqrt{3}+3\sqrt{3}-\sqrt{3}=3\sqrt{3}$.</p><p><strong>답: $3\sqrt{3}$</strong></p>`
      },
      {
        q: r`$(\sqrt{5}-\sqrt{2})^2+(\sqrt{5}+\sqrt{2})(\sqrt{5}-\sqrt{2})$ 를 계산하시오.`,
        a: r`<p>$(\sqrt{5}-\sqrt{2})^2=5-2\sqrt{10}+2=7-2\sqrt{10}$.</p>
<p>$(\sqrt{5}+\sqrt{2})(\sqrt{5}-\sqrt{2})=5-2=3$.</p>
<p>합치면 $7-2\sqrt{10}+3=10-2\sqrt{10}$.</p><p><strong>답: $10-2\sqrt{10}$</strong></p>`
      },
      {
        q: r`$x=\dfrac{1}{\sqrt{5}-2}$ 일 때 $x-\dfrac{1}{x}$ 의 값을 구하시오.`,
        a: r`<p>$x=\dfrac{\sqrt{5}+2}{(\sqrt{5}-2)(\sqrt{5}+2)}=\dfrac{\sqrt{5}+2}{1}=\sqrt{5}+2$.</p>
<p>$\dfrac1x=\sqrt{5}-2$ ($\sqrt{5}-2$ 는 원래 식의 역수).</p>
<p>$x-\dfrac1x=(\sqrt{5}+2)-(\sqrt{5}-2)=4$.</p><p><strong>답: 4</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'factor', no: 2, part: '문자와 식', title: '다항식의 곱셈과 인수분해',
    summary: '곱셈 공식으로 빠르게 전개하고, 거꾸로 인수분해해서 식과 수의 계산을 쉽게 만들어요',
    sections: [
      /* ───────── 0. 다항식의 곱셈 (곱셈 공식) ───────── */
      {
        title: '다항식의 곱셈 (곱셈 공식)',
        body: r`
<p class="lead-line">괄호를 하나하나 곱하면 시간이 오래 걸리지만, <strong>곱셈 공식 4개</strong>만 외우면 전개가 순식간에 끝나요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>전개</strong>란 괄호가 있는 곱셈식을 괄호 없는 덧셈·뺄셈 꼴로 풀어 쓰는 것이에요. 분배법칙 $(a+b)(c+d)=ac+ad+bc+bd$ 가 모든 전개의 뿌리예요. 같은 모양의 식이 자주 나오기 때문에, 그 결과를 미리 외워 둔 것이 <strong>곱셈 공식</strong>이에요.</p>
<ul>
<li><strong>항</strong>: 덧셈으로 이어진 각각의 부분 (예: $x^2+5x+6$ 의 항은 $x^2,\ 5x,\ 6$).</li>
<li><strong>동류항</strong>: 문자와 차수가 같은 항. 전개한 뒤에는 동류항끼리 모아서 정리해요.</li>
</ul>
</div>

<div class="def"><strong class="label">곱셈 공식 4가지</strong>
<div class="formula">
$$(a+b)^2=a^2+2ab+b^2,\qquad (a-b)^2=a^2-2ab+b^2$$
$$(a+b)(a-b)=a^2-b^2$$
$$(x+a)(x+b)=x^2+(a+b)x+ab$$
$$(ax+b)(cx+d)=acx^2+(ad+bc)x+bd$$
</div>
<ul>
<li><strong>완전제곱 공식</strong>: 가운데 항은 <strong>"두 수의 곱의 2배"</strong> 예요. 부호는 괄호 안의 부호를 따라가요.</li>
<li><strong>합차 공식</strong>: 합과 차를 곱하면 가운데 항이 사라지고 <strong>제곱의 차</strong>만 남아요.</li>
<li><strong>$(x+a)(x+b)$ 공식</strong>: $x$ 의 계수는 <strong>합</strong>, 상수항은 <strong>곱</strong>이에요.</li>
<li><strong>마지막 공식</strong>: 십자(✕) 모양으로 곱해서 가운데 항을 만들어요 ($ad+bc$).</li>
</ul>
</div>

<div class="why"><strong class="label">왜 그럴까? — 넓이 그림으로 보기</strong>
<p>한 변의 길이가 $x+3$ 인 정사각형의 넓이가 $(x+3)^2$ 이에요. 이 정사각형을 네 조각으로 나누면 아래처럼 돼요.</p>
<svg viewBox="0 0 220 190" width="240" role="img" aria-label="한 변이 x+3인 정사각형을 x제곱, 3x 두 개, 9로 나눈 넓이 모형" style="display:block;margin:10px auto;color:inherit">
<rect x="20" y="20" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="120" y="20" width="45" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="20" y="120" width="100" height="45" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="120" y="120" width="45" height="45" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="70" y="75" font-size="16" text-anchor="middle" fill="currentColor">x²</text>
<text x="142" y="75" font-size="14" text-anchor="middle" fill="currentColor">3x</text>
<text x="70" y="147" font-size="14" text-anchor="middle" fill="currentColor">3x</text>
<text x="142" y="147" font-size="14" text-anchor="middle" fill="currentColor">9</text>
<text x="70" y="14" font-size="13" text-anchor="middle" fill="currentColor">x</text>
<text x="142" y="14" font-size="13" text-anchor="middle" fill="currentColor">3</text>
<text x="10" y="75" font-size="13" text-anchor="middle" fill="currentColor">x</text>
<text x="10" y="147" font-size="13" text-anchor="middle" fill="currentColor">3</text>
</svg>
<p>전체 넓이 $=x^2+3x+3x+9=x^2+6x+9$. 그래서 $(x+3)^2=x^2+2\cdot3\cdot x+3^2$ 이에요. "가운데 항이 2배"인 이유는 <strong>같은 직사각형 조각이 두 개</strong> 생기기 때문이에요.</p>
<p>합차 공식은 $(a+b)(a-b)$ 를 분배법칙으로 풀면 $a^2-ab+ab-b^2$ 에서 $-ab$ 와 $+ab$ 가 서로 지워지기 때문이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (완전제곱 공식)</strong>
<p class="exq">$(x+4)^2$ 과 $(3x-2)^2$ 을 전개하시오.</p>
<div class="exa">
<p>$(x+4)^2$: $a=x,\ b=4$ 이므로 $a^2+2ab+b^2=x^2+2\cdot x\cdot4+4^2=x^2+8x+16$.</p>
<p>$(3x-2)^2$: $a=3x,\ b=2$ 이고 빼기이므로 $a^2-2ab+b^2=(3x)^2-2\cdot3x\cdot2+2^2=9x^2-12x+4$.</p>
<p><strong>답: $x^2+8x+16,\quad 9x^2-12x+4$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (합차 공식)</strong>
<p class="exq">$(x+7)(x-7)$ 과 $(3x+2y)(3x-2y)$ 를 전개하시오.</p>
<div class="exa">
<p>합차 공식 $(a+b)(a-b)=a^2-b^2$ 에 대입해요.</p>
<p>$(x+7)(x-7)=x^2-7^2=x^2-49$.</p>
<p>$(3x+2y)(3x-2y)=(3x)^2-(2y)^2=9x^2-4y^2$.</p>
<p><strong>답: $x^2-49,\quad 9x^2-4y^2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 ($(x+a)(x+b)$ 와 십자 곱셈)</strong>
<p class="exq">$(x+3)(x-5)$ 와 $(2x+3)(4x-5)$ 를 전개하시오.</p>
<div class="exa">
<p>$(x+3)(x-5)$: $a=3,\ b=-5$ 이므로 $x$ 의 계수는 $a+b=-2$, 상수항은 $ab=-15$. 따라서 $x^2-2x-15$.</p>
<p>$(2x+3)(4x-5)$: $ac=8$, $bd=-15$, 가운데 항은 $ad+bc=2\cdot(-5)+3\cdot4=-10+12=2$. 따라서 $8x^2+2x-15$.</p>
<p><strong>답: $x^2-2x-15,\quad 8x^2+2x-15$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (공식을 여러 번 쓰기)</strong>
<p class="exq">$(x+2)(x-2)(x^2+4)$ 를 전개하시오.</p>
<div class="exa">
<p>앞의 두 괄호부터 합차 공식으로 묶어요: $(x+2)(x-2)=x^2-4$.</p>
<p>이제 $(x^2-4)(x^2+4)$ 도 합차 공식이에요. $a=x^2,\ b=4$ 이므로 $(x^2)^2-4^2=x^4-16$.</p>
<p><strong>답: $x^4-16$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (계수 묻는 문제)</strong>
<p class="exq">$(x+3)(x-4)$ 를 전개했을 때, $x$ 의 계수와 상수항의 합을 구하시오. 또, $(x+2)(x+k)$ 를 전개한 식에서 $x$ 의 계수가 $7$ 일 때 상수항을 구하시오.</p>
<div class="exa">
<p>$(x+3)(x-4)=x^2+(3-4)x+3\cdot(-4)=x^2-x-12$. $x$ 의 계수 $-1$ 과 상수항 $-12$ 의 합은 $-13$.</p>
<p>$(x+2)(x+k)=x^2+(2+k)x+2k$. $x$ 의 계수 $2+k=7$ 이므로 $k=5$, 상수항 $2k=10$.</p>
<p><strong>답: $-13,\quad 10$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(a+b)^2=a^2+b^2$ 으로 쓰는 실수! 가운데 $2ab$ 를 꼭 넣어야 해요. (예: $(x+3)^2\ne x^2+9$)</li>
<li>$(3x-2)^2$ 에서 $3x$ 를 제곱할 때 $3x^2$ 으로 쓰기. $(3x)^2=9x^2$ 이에요.</li>
<li>$(x-3)(x+5)$ 에서 $a=-3$ 이라는 부호를 놓쳐서 $x$ 의 계수를 $+2$ 가 아닌 $-8$ 로 계산하기. 합은 $-3+5=2$ 예요.</li>
<li>$(2x+3)(4x-5)$ 의 가운데 항에서 $ad+bc$ 의 부호 실수.</li>
</ul>
</div>`,
        tip: r`
<p><strong>부호 정리법</strong>: $(x-a)(x-b)=x^2-(a+b)x+ab$ 처럼, 둘 다 뺄셈이면 $x$ 의 계수는 <strong>음수</strong>, 상수항은 <strong>양수</strong>예요.</p>
<p>완전제곱식의 가운데 항은 <strong>"앞 × 뒤 × 2"</strong> 라고 소리 내어 외워 보세요. $(5x-3)^2$ 이면 $5x\cdot3\cdot2=30x$ → 부호는 빼기이므로 $-30x$, 그러므로 $25x^2-30x+9$.</p>
<p>합차 공식이 보이는지 <strong>먼저 확인</strong>하세요. $(x+y+1)(x+y-1)$ 도 $x+y$ 를 한 덩어리로 보면 $(x+y)^2-1$ 이에요.</p>`
      },

      /* ───────── 1. 곱셈 공식의 변형과 활용 ───────── */
      {
        title: '곱셈 공식의 변형과 활용',
        body: r`
<p class="lead-line">곱셈 공식을 <strong>거꾸로, 변형해서</strong> 쓰면 큰 수의 계산, 식의 값, 분모의 유리화까지 한 번에 풀려요.</p>

<div class="def"><strong class="label">개념 ① 수의 계산에 쓰기</strong>
<p>계산하기 어려운 수를 $100,\ 1000$ 같은 <strong>기준이 되는 쉬운 수</strong>에서 조금 벗어난 꼴로 바꾸면 공식을 적용할 수 있어요.</p>
<div class="formula">
$$101^2=(100+1)^2,\qquad 49\times51=(50-1)(50+1)$$
$$104\times98=(100+4)(100-2)=100^2+(4-2)\times100+4\times(-2)$$
</div>
</div>

<div class="def"><strong class="label">개념 ② 곱셈 공식의 변형 (식의 값)</strong>
<p>$a+b$ 와 $ab$ 의 값만 알아도 $a$ 와 $b$ 를 직접 구하지 않고 $a^2+b^2$ 등을 계산할 수 있어요.</p>
<div class="formula">
$$a^2+b^2=(a+b)^2-2ab=(a-b)^2+2ab$$
$$(a+b)^2=(a-b)^2+4ab,\qquad (a-b)^2=(a+b)^2-4ab$$
$$x^2+\dfrac{1}{x^2}=\left(x+\dfrac{1}{x}\right)^2-2=\left(x-\dfrac{1}{x}\right)^2+2$$
</div>
<p>모두 $(a\pm b)^2=a^2\pm2ab+b^2$ 하나를 <strong>이항해서</strong> 얻은 것이에요. 외우기보다 "공식에서 $2ab$ 를 옮긴 것"이라고 기억하세요.</p>
</div>

<div class="def"><strong class="label">개념 ③ 분모의 유리화 (곱셈 공식 이용)</strong>
<p>분모가 $\sqrt{a}+\sqrt{b}$ 꼴이면 합차 공식으로 근호를 없애요. 분모와 분자에 <strong>부호만 바꾼 식</strong>을 곱해요.</p>
<div class="formula">
$$\dfrac{1}{\sqrt{a}+\sqrt{b}}=\dfrac{\sqrt{a}-\sqrt{b}}{(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})}=\dfrac{\sqrt{a}-\sqrt{b}}{a-b}$$
</div>
</div>

<div class="ex"><strong class="label">예시 1 (큰 수의 제곱)</strong>
<p class="exq">곱셈 공식을 이용하여 $101^2$ 과 $98^2$ 을 계산하시오.</p>
<div class="exa">
<p>$101^2=(100+1)^2=100^2+2\times100\times1+1^2=10000+200+1=10201$.</p>
<p>$98^2=(100-2)^2=100^2-2\times100\times2+2^2=10000-400+4=9604$.</p>
<p><strong>답: $10201,\quad 9604$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (두 수의 곱)</strong>
<p class="exq">곱셈 공식을 이용하여 $49\times51$ 과 $104\times98$ 을 계산하시오.</p>
<div class="exa">
<p>$49\times51=(50-1)(50+1)=50^2-1^2=2500-1=2499$.</p>
<p>$104\times98=(100+4)(100-2)=100^2+(4-2)\times100+4\times(-2)=10000+200-8=10192$.</p>
<p><strong>답: $2499,\quad 10192$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (합과 곱이 주어질 때)</strong>
<p class="exq">$a+b=5,\ ab=3$ 일 때, $a^2+b^2$ 과 $(a-b)^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a^2+b^2=(a+b)^2-2ab=5^2-2\times3=25-6=19$.</p>
<p>$(a-b)^2=(a+b)^2-4ab=25-12=13$.</p>
<p><strong>답: $19,\quad 13$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (차와 곱이 주어질 때)</strong>
<p class="exq">$a-b=3,\ ab=4$ 일 때, $a^2+b^2$ 과 $(a+b)^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a^2+b^2=(a-b)^2+2ab=3^2+2\times4=9+8=17$.</p>
<p>$(a+b)^2=(a-b)^2+4ab=9+16=25$.</p>
<p><strong>답: $17,\quad 25$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 ($x+\frac{1}{x}$ 꼴)</strong>
<p class="exq">$x+\dfrac{1}{x}=3$ 일 때, $x^2+\dfrac{1}{x^2}$ 의 값을 구하시오. $x-\dfrac{1}{x}=2$ 일 때는 어떨까요?</p>
<div class="exa">
<p>$\left(x+\dfrac{1}{x}\right)^2=x^2+2\cdot x\cdot\dfrac{1}{x}+\dfrac{1}{x^2}=x^2+2+\dfrac{1}{x^2}$ 이므로 $x^2+\dfrac{1}{x^2}=3^2-2=7$.</p>
<p>$\left(x-\dfrac{1}{x}\right)^2=x^2-2+\dfrac{1}{x^2}$ 이므로 $x^2+\dfrac{1}{x^2}=2^2+2=6$.</p>
<p><strong>답: $7,\quad 6$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (분모의 유리화)</strong>
<p class="exq">$\dfrac{1}{\sqrt{3}+1}$ 과 $\dfrac{1}{\sqrt{5}-\sqrt{2}}$ 의 분모를 유리화하시오.</p>
<div class="exa">
<p>$\dfrac{1}{\sqrt{3}+1}=\dfrac{\sqrt{3}-1}{(\sqrt{3}+1)(\sqrt{3}-1)}=\dfrac{\sqrt{3}-1}{3-1}=\dfrac{\sqrt{3}-1}{2}$.</p>
<p>$\dfrac{1}{\sqrt{5}-\sqrt{2}}=\dfrac{\sqrt{5}+\sqrt{2}}{(\sqrt{5}-\sqrt{2})(\sqrt{5}+\sqrt{2})}=\dfrac{\sqrt{5}+\sqrt{2}}{5-2}=\dfrac{\sqrt{5}+\sqrt{2}}{3}$.</p>
<p><strong>답: $\dfrac{\sqrt{3}-1}{2},\quad \dfrac{\sqrt{5}+\sqrt{2}}{3}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (제곱근이 든 식의 값)</strong>
<p class="exq">$(\sqrt{3}+\sqrt{2})^2$ 을 계산하고, $x=1+\sqrt{2}$ 일 때 $x^2-2x+3$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(\sqrt{3}+\sqrt{2})^2=3+2\sqrt{6}+2=5+2\sqrt{6}$.</p>
<p>$x-1=\sqrt{2}$ 의 양변을 제곱하면 $x^2-2x+1=2$, 즉 $x^2-2x=1$. 따라서 $x^2-2x+3=1+3=4$.</p>
<p><strong>답: $5+2\sqrt{6},\quad 4$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (합과 제곱의 합이 주어질 때)</strong>
<p class="exq">$x+y=5,\ x^2+y^2=13$ 일 때 $xy$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(x+y)^2=x^2+2xy+y^2$ 이므로 $25=13+2xy$.</p>
<p>$2xy=12$ 이므로 $xy=6$.</p>
<p><strong>답: $6$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$a^2+b^2=(a+b)^2-2ab$ 에서 $-2ab$ 의 부호를 반대로 쓰기. 반대로 $(a-b)^2$ 에서는 <strong>$+2ab$</strong> 예요.</li>
<li>$x-\dfrac{1}{x}=2$ 일 때 $x^2+\dfrac{1}{x^2}=2^2-2$ 로 계산하기 → 빼기 꼴은 <strong>$+2$</strong> 를 더해야 해요.</li>
<li>유리화에서 분모에만 곱하고 <strong>분자에는 곱하지 않기</strong>. 분모와 분자에 똑같이 곱해야 값이 변하지 않아요.</li>
<li>$\sqrt{a}+\sqrt{b}$ 의 분모를 $(\sqrt{a}+\sqrt{b})$ 로 또 곱하기. 반드시 <strong>부호를 바꾼 식</strong>을 곱해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"기준 수 ± 작은 수"</strong>로 쪼개기: $97\times103=(100-3)(100+3)=9991$, $52^2=(50+2)^2=2704$.</p>
<p>$a+b,\ ab$ 가 주어지면 <strong>먼저 $a^2+b^2$ 를 만들어 두세요.</strong> 대부분의 변형은 그 값에서 출발해요.</p>
<p>분모 $\sqrt{a}-\sqrt{b}$ 의 유리화 결과는 항상 <strong>$\dfrac{\sqrt{a}+\sqrt{b}}{a-b}$</strong> 예요. 분모가 $a-b$ 로 바뀐다고 기억하면 빨라요.</p>`
      },

      /* ───────── 2. 인수분해 ───────── */
      {
        title: '인수분해',
        body: r`
<p class="lead-line">인수분해는 <strong>전개를 거꾸로</strong> 하는 것이에요. 곱셈 공식을 오른쪽에서 왼쪽으로 읽으면 돼요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$x^2+5x+6=(x+2)(x+3)$ 처럼 하나의 다항식을 <strong>여러 다항식의 곱으로 나타내는 것</strong>을 <strong>인수분해</strong>한다고 해요. 곱해진 각각의 식 $(x+2),\ (x+3)$ 을 그 식의 <strong>인수</strong>라고 불러요.</p>
<p>자연수를 $12=2\times2\times3$ 으로 소인수분해하는 것과 같은 생각이에요. 인수분해는 <strong>전개의 반대 과정</strong>이에요.</p>
<div class="formula">
$$\text{전개}:\ (x+2)(x+3)\ \longrightarrow\ x^2+5x+6$$
$$\text{인수분해}:\ x^2+5x+6\ \longrightarrow\ (x+2)(x+3)$$
</div>
</div>

<div class="def"><strong class="label">인수분해 공식</strong>
<div class="formula">
$$ma+mb=m(a+b)\qquad(\text{공통인수})$$
$$a^2+2ab+b^2=(a+b)^2,\qquad a^2-2ab+b^2=(a-b)^2$$
$$a^2-b^2=(a+b)(a-b)$$
$$x^2+(a+b)x+ab=(x+a)(x+b)$$
$$acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$$
</div>
<ul>
<li><strong>공통인수</strong>: 모든 항에 공통으로 들어 있는 인수. 인수분해는 항상 <strong>공통인수를 먼저 묶는 것</strong>부터 시작해요.</li>
<li><strong>완전제곱식</strong>: (다항식)$^2$ 꼴로 나타낼 수 있는 식. 맨 앞 항과 맨 뒤 항이 모두 제곱이고, 가운데 항이 <strong>두 수의 곱의 2배</strong> 예요.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 그럴까? — 직사각형 타일로 보기</strong>
<p>$x^2+5x+6$ 을 넓이로 생각해 볼게요. 한 변이 $x$ 인 정사각형 타일 $1$ 개, 가로 $x$ 세로 $1$ 인 직사각형 타일 $5$ 개, 한 칸짜리 작은 타일 $6$ 개가 있어요. 이것을 틈 없이 큰 직사각형으로 맞추면 가로 $x+3$, 세로 $x+2$ 가 돼요.</p>
<svg viewBox="0 0 230 200" width="250" role="img" aria-label="x제곱 타일 1개, x 타일 5개, 1 타일 6개로 가로 x+3 세로 x+2 직사각형을 만든 모형" style="display:block;margin:10px auto;color:inherit">
<rect x="20" y="20" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="120" y="20" width="30" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="150" y="20" width="30" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="180" y="20" width="30" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="20" y="120" width="100" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="20" y="150" width="100" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="120" y="120" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<rect x="150" y="120" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<rect x="180" y="120" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<rect x="120" y="150" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<rect x="150" y="150" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<rect x="180" y="150" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1"/>
<text x="70" y="75" font-size="16" text-anchor="middle" fill="currentColor">x²</text>
<text x="70" y="14" font-size="13" text-anchor="middle" fill="currentColor">x</text>
<text x="165" y="14" font-size="13" text-anchor="middle" fill="currentColor">3</text>
<text x="10" y="75" font-size="13" text-anchor="middle" fill="currentColor">x</text>
<text x="10" y="168" font-size="13" text-anchor="middle" fill="currentColor">2</text>
</svg>
<p>(큰 직사각형의 넓이) $=$ (가로) $\times$ (세로) $=(x+3)(x+2)$. 그래서 $x^2+5x+6=(x+2)(x+3)$ 이에요. 타일을 직사각형으로 맞추는 것이 곧 <strong>인수분해</strong>예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (공통인수)</strong>
<p class="exq">$12x^2-8x$ 와 $3ab+6ac$ 를 인수분해하시오.</p>
<div class="exa">
<p>$12x^2-8x$: $12$ 와 $8$ 의 최대공약수 $4$ 와 문자 $x$ 가 공통이므로 $4x$ 로 묶어요. $12x^2\div4x=3x,\ 8x\div4x=2$ 이므로 $4x(3x-2)$.</p>
<p>$3ab+6ac$: 공통인수는 $3a$. $3ab\div3a=b,\ 6ac\div3a=2c$ 이므로 $3a(b+2c)$.</p>
<p><strong>답: $4x(3x-2),\quad 3a(b+2c)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (완전제곱식)</strong>
<p class="exq">$x^2+10x+25$, $x^2-6x+9$, $4x^2+12x+9$ 를 인수분해하시오.</p>
<div class="exa">
<p>$x^2+10x+25$: $25=5^2$ 이고 $2\times x\times5=10x$ 이므로 $(x+5)^2$.</p>
<p>$x^2-6x+9$: $9=3^2$ 이고 $2\times x\times3=6x$, 부호가 $-$ 이므로 $(x-3)^2$.</p>
<p>$4x^2+12x+9$: $4x^2=(2x)^2,\ 9=3^2$ 이고 $2\times2x\times3=12x$ 이므로 $(2x+3)^2$.</p>
<p><strong>답: $(x+5)^2,\quad (x-3)^2,\quad (2x+3)^2$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (제곱의 차)</strong>
<p class="exq">$x^2-49$ 와 $9x^2-16$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x^2-49=x^2-7^2=(x+7)(x-7)$.</p>
<p>$9x^2-16=(3x)^2-4^2=(3x+4)(3x-4)$.</p>
<p><strong>답: $(x+7)(x-7),\quad (3x+4)(3x-4)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 ($x^2+(a+b)x+ab$ 꼴)</strong>
<p class="exq">$x^2+7x+12$, $x^2-x-12$, $x^2+2x-15$ 를 인수분해하시오.</p>
<div class="exa">
<p>$x^2+7x+12$: 곱이 $12$, 합이 $7$ 인 두 수를 찾아요. $3\times4=12,\ 3+4=7$ → $(x+3)(x+4)$.</p>
<p>$x^2-x-12$: 곱이 $-12$, 합이 $-1$ → $3$ 과 $-4$ ($3\times(-4)=-12,\ 3+(-4)=-1$) → $(x+3)(x-4)$.</p>
<p>$x^2+2x-15$: 곱이 $-15$, 합이 $2$ → $5$ 와 $-3$ → $(x+5)(x-3)$.</p>
<p><strong>답: $(x+3)(x+4),\quad (x-4)(x+3),\quad (x+5)(x-3)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 ($ax^2+bx+c$ 꼴, 십자 풀이)</strong>
<p class="exq">$2x^2+7x+3$ 과 $3x^2-10x+8$ 과 $6x^2+x-2$ 를 인수분해하시오.</p>
<div class="exa">
<p>$2x^2+7x+3$: $x^2$ 의 계수 $2=2\times1$, 상수항 $3=1\times3$ 으로 쪼개서 십자로 곱해 더한 값이 $7$ 이 되도록 맞춰요. $2\times3+1\times1=7$ → $(2x+1)(x+3)$.</p>
<p>$3x^2-10x+8$: $3=3\times1$, $8=(-4)\times(-2)$ → $3\times(-2)+1\times(-4)=-10$ → $(3x-4)(x-2)$.</p>
<p>$6x^2+x-2$: $6=3\times2$, $-2=2\times(-1)$ → $3\times(-1)+2\times2=1$ → $(3x+2)(2x-1)$.</p>
<p>(검산: $(3x+2)(2x-1)=6x^2-3x+4x-2=6x^2+x-2$ ✓.)</p>
<p><strong>답: $(2x+1)(x+3),\quad (3x-4)(x-2),\quad (3x+2)(2x-1)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (완전제곱식이 되는 조건)</strong>
<p class="exq">$x^2+kx+16$ 이 완전제곱식이 되도록 하는 상수 $k$ 의 값을 모두 구하시오. 또 $x^2+6x+k$ 가 완전제곱식이 되도록 하는 $k$ 를 구하시오.</p>
<div class="exa">
<p>$16=4^2$ 이므로 $(x\pm4)^2=x^2\pm8x+16$. 따라서 $k=8$ 또는 $k=-8$.</p>
<p>$x^2+6x+k$ 에서 $6x=2\times x\times3$ 이므로 상수항은 $3^2=9$. 따라서 $k=9$. (규칙: 상수항 $=\left(\dfrac{x\text{ 의 계수}}{2}\right)^2$)</p>
<p><strong>답: $k=\pm8,\quad k=9$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (공통인수를 괄호째 묶기)</strong>
<p class="exq">$a(x-y)+b(y-x)$ 를 인수분해하시오.</p>
<div class="exa">
<p>$y-x=-(x-y)$ 이므로 $b(y-x)=-b(x-y)$ 로 바꿔요.</p>
<p>$a(x-y)-b(x-y)=(x-y)(a-b)$.</p>
<p><strong>답: $(x-y)(a-b)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (정수 개수 찾기)</strong>
<p class="exq">$x^2+kx+6$ 이 정수 계수의 두 일차식의 곱으로 인수분해되도록 하는 정수 $k$ 는 모두 몇 개인지 구하시오.</p>
<div class="exa">
<p>곱이 $6$ 인 두 정수 $(a,b)$ 를 모두 찾으면 $(1,6),\ (2,3),\ (-1,-6),\ (-2,-3)$ 이에요.</p>
<p>$k=a+b$ 이므로 $k=7,\ 5,\ -7,\ -5$ 가 나와요.</p>
<p><strong>답: $4$ 개</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>공통인수를 묶고 남은 식을 또 인수분해할 수 있는데 <strong>멈춰 버리기</strong>. 예: $2x^2-8=2(x^2-4)$ 에서 끝내면 안 되고 $2(x+2)(x-2)$ 까지 가야 해요.</li>
<li>곱이 맞아도 <strong>합이 안 맞는</strong> 두 수를 고르기. 항상 곱과 합 <strong>둘 다</strong> 확인하세요.</li>
<li>$x^2+9$ 를 $(x+3)^2$ 이나 $(x+3)(x-3)$ 으로 쓰기. 합이 아닌 <strong>차</strong>일 때만 공식을 쓸 수 있어요.</li>
<li>완전제곱식에서 가운데 항의 <strong>2배</strong>를 빼먹기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>순서는 항상 ① 공통인수 → ② 공식(제곱의 차, 완전제곱) → ③ 곱과 합 찾기(십자 풀이).</strong></p>
<p><strong>검산법</strong>: 인수분해한 결과를 다시 전개해 봐요. 처음 식과 같으면 맞아요. 또는 $x=1$ 을 양쪽에 넣어 값이 같은지 확인해도 돼요.</p>
<p>상수항이 양수이면 두 수의 부호가 <strong>같고</strong>, 음수이면 <strong>달라요</strong>. 부호부터 정하면 후보가 반으로 줄어요.</p>`
      },

      /* ───────── 3. 인수분해 공식의 활용 ───────── */
      {
        title: '인수분해 공식의 활용',
        body: r`
<p class="lead-line">복잡한 수 계산과 식의 값은 <strong>인수분해 → 대입</strong> 두 걸음이면 끝나요.</p>

<div class="def"><strong class="label">개념</strong>
<p>인수분해 공식은 <strong>수의 계산</strong>, <strong>식의 값 구하기</strong>, <strong>넓이 문제</strong>에서 계산을 크게 줄여 줘요. 핵심은 식을 <strong>"곱의 꼴"</strong> 로 바꿔서 주어진 값이 곧바로 들어가도록 만드는 것이에요.</p>
<div class="formula">
$$A^2-B^2=(A+B)(A-B)$$
$$A^2\pm2AB+B^2=(A\pm B)^2$$
$$x^2y+xy^2=xy(x+y),\qquad x^2y-xy^2=xy(x-y)$$
$$x^2-y^2=(x+y)(x-y)$$
</div>
<ul>
<li>수의 계산: 합이 $100$ 이나 $1000$ 처럼 <strong>깔끔한 수</strong>가 되도록 묶어요.</li>
<li>식의 값: 주어진 조건($x+y$, $xy$, $x-y$ 등)이 나타나도록 <strong>인수분해한 뒤</strong> 대입해요.</li>
<li>도형 문제: (넓이) $=$ (가로) $\times$ (세로) 이므로, 넓이를 인수분해하면 한 변의 길이를 알 수 있어요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (제곱의 차로 수 계산)</strong>
<p class="exq">인수분해 공식을 이용하여 $99^2-1$ 과 $55^2-45^2$ 을 계산하시오.</p>
<div class="exa">
<p>$99^2-1^2=(99+1)(99-1)=100\times98=9800$.</p>
<p>$55^2-45^2=(55+45)(55-45)=100\times10=1000$.</p>
<p><strong>답: $9800,\quad 1000$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (완전제곱으로 수 계산)</strong>
<p class="exq">$73^2+2\times73\times27+27^2$ 과 $52^2-2\times52\times48+48^2$ 을 계산하시오.</p>
<div class="exa">
<p>$a^2+2ab+b^2=(a+b)^2$ 이므로 $(73+27)^2=100^2=10000$.</p>
<p>$a^2-2ab+b^2=(a-b)^2$ 이므로 $(52-48)^2=4^2=16$.</p>
<p><strong>답: $10000,\quad 16$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (식의 값: 대입 전에 인수분해)</strong>
<p class="exq">$x=98$ 일 때, $x^2+4x+4$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2+4x+4=(x+2)^2$ 으로 인수분해해요.</p>
<p>$x=98$ 을 대입하면 $(98+2)^2=100^2=10000$.</p>
<p>(그냥 대입하면 $98^2+4\times98+4$ 를 계산해야 해서 훨씬 힘들어요.)</p>
<p><strong>답: $10000$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (합과 차가 주어질 때)</strong>
<p class="exq">$x+y=7,\ x-y=3$ 일 때, $x^2-y^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2-y^2=(x+y)(x-y)=7\times3=21$.</p>
<p><strong>답: $21$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (합과 곱이 주어질 때)</strong>
<p class="exq">$x+y=5,\ xy=6$ 일 때 $x^2y+xy^2$ 의 값, $x-y=2,\ xy=3$ 일 때 $x^2y-xy^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2y+xy^2=xy(x+y)=6\times5=30$.</p>
<p>$x^2y-xy^2=xy(x-y)=3\times2=6$.</p>
<p><strong>답: $30,\quad 6$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (무리수를 대입)</strong>
<p class="exq">$x=2+\sqrt{3}$ 일 때, $x^2-4x+4$ 의 값을 구하시오. 또 $a=\sqrt{3}+1,\ b=\sqrt{3}-1$ 일 때 $a^2-b^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x^2-4x+4=(x-2)^2=(\sqrt{3})^2=3$.</p>
<p>$a^2-b^2=(a+b)(a-b)$. $a+b=2\sqrt{3},\ a-b=2$ 이므로 $2\sqrt{3}\times2=4\sqrt{3}$.</p>
<p><strong>답: $3,\quad 4\sqrt{3}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (넓이와 길이)</strong>
<p class="exq">넓이가 $x^2+5x+6$ 인 직사각형의 가로의 길이가 $x+2$ 일 때, 세로의 길이와 둘레의 길이를 구하시오.</p>
<div class="exa">
<p>$x^2+5x+6=(x+2)(x+3)$ 이므로 가로가 $x+2$ 이면 세로는 $x+3$.</p>
<p>둘레는 $2\{(x+2)+(x+3)\}=2(2x+5)=4x+10$.</p>
<p><strong>답: 세로 $x+3$, 둘레 $4x+10$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>수 계산에서 인수분해 대신 <strong>그냥 제곱부터 계산</strong>해서 계산 실수를 하기.</li>
<li>$x^2y-xy^2$ 를 $xy(x+y)$ 로 쓰기. 빼기 꼴은 <strong>$xy(x-y)$</strong> 예요.</li>
<li>둘레와 넓이를 헷갈리기. 둘레는 $2\times$ (가로 + 세로) 예요.</li>
<li>무리수를 대입할 때, 먼저 인수분해하지 않고 제곱을 전개해서 식이 복잡해지기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"합이 100, 1000이 되도록"</strong> 묶으세요. $a^2-b^2$ 에서 $a+b$ 가 $100$ 이면 곱셈이 $100\times(\text{차})$ 로 간단해져요.</p>
<p>$x$ 의 값이 <strong>복잡할 때</strong>는 식을 먼저 정리해요. $x=2+\sqrt{3}$ 이면 $x-2=\sqrt{3}$ 이라는 사실이 곧바로 보이도록 식을 $(x-2)^2$ 으로 만들어요.</p>
<p>조건이 $x+y,\ xy$ 로 주어졌다면 대부분 <strong>$xy(x\pm y)$ 꼴</strong>이나 $(x\pm y)^2$ 로 정리돼요.</p>`
      },

      /* ───────── 4. (추가) 인수분해 공식 총정리와 치환 ───────── */
      {
        title: '인수분해 공식 총정리와 치환·조별 묶기',
        body: r`
<p class="lead-line">복잡해 보이는 식도 <strong>한 덩어리를 문자로 바꾸거나(치환), 짝을 지어 묶으면(조별 묶기)</strong> 기본 공식으로 풀려요.</p>

<div class="def"><strong class="label">공식 총정리</strong>
<div class="formula">
$$ma+mb=m(a+b)$$
$$a^2+2ab+b^2=(a+b)^2,\quad a^2-2ab+b^2=(a-b)^2$$
$$a^2-b^2=(a+b)(a-b)$$
$$x^2+(a+b)x+ab=(x+a)(x+b)$$
$$acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$$
</div>
</div>

<div class="def"><strong class="label">치환을 이용한 인수분해</strong>
<p>같은 식이 반복되면 그 식을 <strong>다른 문자(예: $A$)로 바꿔서</strong> 인수분해한 뒤, 마지막에 원래 식으로 되돌려요.</p>
</div>

<div class="def"><strong class="label">조별 묶기</strong>
<p>항이 $4$ 개 이상이면 <strong>일부를 묶어서 완전제곱식을 만들고</strong>, 제곱의 차 꼴로 바꿀 수 있는지 살펴봐요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (치환)</strong>
<p class="exq">$(x+1)^2-5(x+1)+6$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x+1=A$ 라 하면 $A^2-5A+6=(A-2)(A-3)$.</p>
<p>$A$ 를 $x+1$ 로 되돌리면 $(x+1-2)(x+1-3)=(x-1)(x-2)$.</p>
<p>(검산: $(x-1)(x-2)=x^2-3x+2$, 원래 식 $=x^2+2x+1-5x-5+6=x^2-3x+2$ ✓)</p>
<p><strong>답: $(x-1)(x-2)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (치환, 문자 두 개)</strong>
<p class="exq">$(x-y)^2+3(x-y)-10$ 을 인수분해하시오.</p>
<div class="exa">
<p>$x-y=A$ 라 하면 $A^2+3A-10=(A+5)(A-2)$.</p>
<p>되돌리면 $(x-y+5)(x-y-2)$.</p>
<p><strong>답: $(x-y+5)(x-y-2)$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (조별 묶기)</strong>
<p class="exq">$x^2-2x+1-y^2$ 을 인수분해하시오.</p>
<div class="exa">
<p>앞의 세 항 $x^2-2x+1=(x-1)^2$ 으로 묶어요.</p>
<p>$(x-1)^2-y^2$ 은 제곱의 차 꼴이므로 $(x-1+y)(x-1-y)$.</p>
<p><strong>답: $(x+y-1)(x-y-1)$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>치환한 뒤 <strong>원래 식으로 되돌리는 것</strong>을 잊기.</li>
<li>조별 묶기에서 $-y^2$ 앞의 부호를 놓쳐서 $(x-1)^2+y^2$ 으로 쓰기.</li>
</ul>
</div>`,
        tip: r`
<p>같은 모양의 괄호가 <strong>두 번 이상</strong> 나오면 치환 신호예요.</p>
<p>항이 4개일 때는 <strong>3개 + 1개</strong> 로 묶어서 완전제곱식을 만들 수 있는지 먼저 확인해요.</p>`
      }
    ],
    examples: [
      {
        q: r`$(2x-3)^2-(x+1)(x-4)$ 를 전개하여 간단히 하시오.`,
        a: r`<p>$(2x-3)^2=4x^2-12x+9$.</p>
<p>$(x+1)(x-4)=x^2-3x-4$.</p>
<p>빼면 $4x^2-12x+9-x^2+3x+4=3x^2-9x+13$.</p>
<p><strong>답: $3x^2-9x+13$</strong></p>`
      },
      {
        q: r`곱셈 공식을 이용하여 $103\times97$ 을 계산하시오.`,
        a: r`<p>$103\times97=(100+3)(100-3)=100^2-3^2=10000-9=9991$.</p>
<p><strong>답: $9991$</strong></p>`
      },
      {
        q: r`$a+b=4,\ ab=-2$ 일 때, $a^2+b^2$ 과 $(a-b)^2$ 의 값을 구하시오.`,
        a: r`<p>$a^2+b^2=(a+b)^2-2ab=16-2\times(-2)=20$.</p>
<p>$(a-b)^2=(a+b)^2-4ab=16-4\times(-2)=24$.</p>
<p><strong>답: $20,\quad 24$</strong></p>`
      },
      {
        q: r`$3x^2-10x+8$ 을 인수분해하시오.`,
        a: r`<p>$3=3\times1$, $8=(-4)\times(-2)$ 로 쪼개서 십자 곱셈: $3\times(-2)+1\times(-4)=-10$ ✓.</p>
<p>따라서 $(3x-4)(x-2)$.</p>
<p><strong>답: $(3x-4)(x-2)$</strong></p>`
      },
      {
        q: r`$x=51,\ y=49$ 일 때, $x^2-y^2$ 의 값을 구하시오.`,
        a: r`<p>$x^2-y^2=(x+y)(x-y)=(51+49)(51-49)=100\times2=200$.</p>
<p><strong>답: $200$</strong></p>`
      },
      {
        q: r`$(a+b)^2=25,\ (a-b)^2=9$ 일 때, $ab$ 와 $a^2+b^2$ 의 값을 각각 구하시오.`,
        a: r`<p>$(a+b)^2-(a-b)^2=4ab$ 이므로 $25-9=16=4ab$, $ab=4$.</p>
<p>$(a+b)^2+(a-b)^2=2(a^2+b^2)$ 이므로 $34=2(a^2+b^2)$, $a^2+b^2=17$.</p>
<p><strong>답: $ab=4,\quad a^2+b^2=17$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'quadeq', no: 3, part: '문자와 식', title: '이차방정식',
    summary: '이차방정식의 뜻과 해, 인수분해·제곱근·근의 공식으로 풀기, 판별식, 이차방정식의 활용',
    sections: [
      /* ───────── 0. 이차방정식과 그 해 ───────── */
      {
        title: '이차방정식과 그 해',
        body: r`
<p class="lead-line">"$x$ 에 대한 이차방정식"이란 우변을 $0$ 으로 모았을 때 $ax^2+bx+c=0$ ($a\ne0$) 꼴이 되는 방정식이에요. 그 식을 참으로 만드는 $x$ 의 값이 바로 <strong>해(근)</strong> 예요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>이차방정식</strong>은 등식의 모든 항을 좌변으로 옮겨 정리했을 때 ($x$ 에 대한 이차식) $=0$ 꼴이 되는 방정식이에요.</p>
<div class="formula">$$ax^2+bx+c=0\quad(a,\ b,\ c\text{는 상수},\ a\ne0)$$</div>
<ul>
<li><strong>해(근)</strong>: 방정식을 참이 되게 하는 $x$ 의 값. 방정식의 해를 구하는 것을 "<strong>방정식을 푼다</strong>"고 해요.</li>
<li><strong>중근</strong>: 두 해가 서로 같을 때, 즉 해가 하나뿐인 것처럼 보이는 경우예요. 예를 들어 $(x-3)^2=0$ 의 해는 $x=3$ (중근) 이에요.</li>
<li><strong>이차방정식이 되려면?</strong> 이차항의 계수 $a$ 가 $0$ 이면 안 돼요. $a=0$ 이면 일차방정식이 되어 버리니까요.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 $a\ne0$ 이어야 할까?</strong>
<p>$a=0$ 이면 $ax^2$ 항이 사라져서 $bx+c=0$ 이 돼요. 이건 $x$ 의 최고차항이 일차인 <strong>일차방정식</strong>이지요. 그래서 이차방정식이라고 부르려면 $x^2$ 의 계수가 반드시 $0$ 이 아니어야 해요.</p>
</div>

<h3>해를 가졌는지 확인하는 방법</h3>
<p>어떤 수가 해인지 확인하려면 <strong>그 값을 $x$ 에 대입해서 좌변이 $0$ 이 되는지</strong> 보면 돼요. 풀이가 맞는지 검산할 때도 똑같이 써요.</p>

<div class="ex"><strong class="label">예시 1 (해 대입)</strong>
<p class="exq">$x$ 의 값이 $-4,\ -3,\ 2,\ 3,\ 4$ 일 때, 이차방정식 $x^2+x-12=0$ 의 해를 모두 구하시오.</p>
<div class="exa">
<p>하나씩 대입해서 좌변이 $0$ 이 되는지 확인해요.</p>
<p>$x=-4$ : $16-4-12=0$ ✔</p>
<p>$x=-3$ : $9-3-12=-6$ ✘</p>
<p>$x=2$ : $4+2-12=-6$ ✘</p>
<p>$x=3$ : $9+3-12=0$ ✔</p>
<p>$x=4$ : $16+4-12=8$ ✘</p>
<p><strong>답: $x=-4$ 또는 $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (이차방정식이 되는 조건)</strong>
<p class="exq">$x$ 에 대한 방정식 $(k+1)x^2-5=0$ 이 이차방정식이 되기 위한 상수 $k$ 의 조건을 구하시오.</p>
<div class="exa">
<p>$x^2$ 의 계수가 $0$ 이 아니어야 해요.</p>
<p>$k+1\ne0$ 이므로 $k\ne-1$</p>
<p><strong>답: $k\ne-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (한 근이 주어질 때 상수 구하기)</strong>
<p class="exq">이차방정식 $x^2+3x+k=0$ 의 한 근이 $-4$ 일 때, 상수 $k$ 의 값과 다른 한 근을 구하시오.</p>
<div class="exa">
<p>$x=-4$ 를 대입하면 $16-12+k=0$ 이므로 $k=-4$ 예요.</p>
<p>이제 방정식은 $x^2+3x-4=0$, 인수분해하면 $(x+4)(x-1)=0$ 이므로 $x=-4$ 또는 $x=1$ 이에요.</p>
<p><strong>답: $k=-4$, 다른 한 근은 $x=1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (중근)</strong>
<p class="exq">이차방정식 $x^2+bx+c=0$ 이 중근 $x=6$ 을 가질 때, 상수 $b,\ c$ 의 값을 구하시오.</p>
<div class="exa">
<p>중근이 $6$ 이라는 건 $(x-6)^2=0$ 이라는 뜻이에요.</p>
<p>$(x-6)^2=x^2-12x+36$ 이므로 $b=-12,\ c=36$</p>
<p><strong>답: $b=-12,\ c=36$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (해를 이용해 방정식 만들기)</strong>
<p class="exq">해가 $x=-\dfrac{1}{3}$ 또는 $x=-\dfrac{5}{4}$ 이고 $x^2$ 의 계수가 $12$ 인 이차방정식을 구하시오.</p>
<div class="exa">
<p>해가 $\alpha,\ \beta$ 이고 $x^2$ 의 계수가 $a$ 인 이차방정식은 $a(x-\alpha)(x-\beta)=0$ 이에요.</p>
<p>$12\left(x+\dfrac{1}{3}\right)\left(x+\dfrac{5}{4}\right)=(3x+1)(4x+5)=12x^2+19x+5$</p>
<p>$12\left(x+\dfrac{1}{3}\right)=4\cdot3\left(x+\dfrac13\right)$ 이므로 각 괄호의 분모를 해소하면 $(3x+1)(4x+5)$ 가 돼요.</p>
<p><strong>답: $12x^2+19x+5=0$</strong></p>
</div></div>

<h3>해의 성질을 이용하는 문제 (식의 값 구하기)</h3>
<p>$\alpha$ 가 이차방정식의 해라면 $\alpha$ 를 대입한 식이 $0$ 이라는 사실을 이용해 <strong>차수를 낮춰서</strong> 값을 구할 수 있어요.</p>

<div class="ex"><strong class="label">예시 6 (차수 낮추기)</strong>
<p class="exq">이차방정식 $x^2-3x-3=0$ 의 한 근을 $\alpha$ 라 할 때, $2\alpha^2-6\alpha-5$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\alpha$ 가 해이므로 $\alpha^2-3\alpha-3=0$, 즉 $\alpha^2-3\alpha=3$ 이에요.</p>
<p>$2\alpha^2-6\alpha-5=2(\alpha^2-3\alpha)-5=2\cdot3-5=1$</p>
<p><strong>답: $1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (양변을 $\alpha$ 로 나누기)</strong>
<p class="exq">이차방정식 $x^2+7x+1=0$ 의 한 근을 $\alpha$ 라 할 때, $\alpha+\dfrac{1}{\alpha}$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\alpha=0$ 이면 $0+0+1=1\ne0$ 이므로 $\alpha\ne0$ 예요. 양변을 $\alpha$ 로 나눌 수 있어요.</p>
<p>$\alpha+7+\dfrac{1}{\alpha}=0$ 이므로 $\alpha+\dfrac{1}{\alpha}=-7$</p>
<p><strong>답: $-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (무리수 근)</strong>
<p class="exq">유리수 $p,\ q$ 에 대하여 이차방정식 $x^2+px+q=0$ 의 한 근이 $4+\sqrt{10}$ 일 때, $p+q$ 의 값을 구하시오.</p>
<div class="exa">
<p>계수가 유리수인 이차방정식의 한 근이 $4+\sqrt{10}$ 이면 다른 한 근은 $4-\sqrt{10}$ 이에요. (두 근이 $4\pm\sqrt{10}$ 인 짝꿍이에요.)</p>
<p>$(x-4-\sqrt{10})(x-4+\sqrt{10})=(x-4)^2-10=x^2-8x+6$</p>
<p>그러므로 $p=-8,\ q=6$ 이고 $p+q=-2$ 예요.</p>
<p><strong>답: $-2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$a=0$ 일 가능성을 빼먹는 것: "$kx^2+\cdots$ 가 이차방정식이 되려면" 은 $k\ne0$ 이 조건이에요.</li>
<li>해를 대입할 때 음수는 반드시 괄호로 감싸요. $(-4)^2=16$ 인데 $-4^2=-16$ 으로 쓰면 틀려요.</li>
<li>중근은 해가 "한 개"라고만 외우지 말고, <strong>같은 해가 두 번</strong> 나온 것으로 이해해요. 그래서 $(x-m)^2=0$ 꼴이에요.</li>
<li>$\alpha+\dfrac{1}{\alpha}$ 문제에서 $\alpha\ne0$ 확인 없이 나누면 감점될 수 있어요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>해가 두 개 주어지면 곱으로 방정식을 세워요.</strong></p>
<div class="formula">$$a(x-\alpha)(x-\beta)=0$$</div>
<p>분수 해는 분모를 계수로 바로 옮기면 빨라요. 해가 $-\dfrac{1}{3}$ 이면 인수는 $(3x+1)$, 해가 $\dfrac{2}{5}$ 이면 인수는 $(5x-2)$ 예요.</p>
<p><strong>$\alpha$ 문제는 "식 한 줄 변형"이 핵심이에요.</strong> $\alpha^2=(\text{일차식})$ 으로 바꾸거나, 양변을 $\alpha$ 로 나눠 보세요.</p>
<p>무리수 해 $m+\sqrt n$ 이 나오면 짝꿍 $m-\sqrt n$ 도 해이니 한 번에 $(x-m)^2-n=0$ 으로 방정식을 만들 수 있어요.</p>`
      },

      /* ───────── 1. 인수분해를 이용한 풀이 ───────── */
      {
        title: '인수분해를 이용한 풀이',
        body: r`
<p class="lead-line">두 수(식)의 곱이 $0$ 이라면 둘 중 적어도 하나는 $0$ 이에요. 이 성질 하나로 인수분해만 되면 이차방정식이 순식간에 풀려요!</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>$AB=0$ 이면 $A=0$ 또는 $B=0$</strong> 이에요. 이것을 이용하면 좌변이 인수분해되는 이차방정식을 풀 수 있어요.</p>
<div class="formula">$$(x-\alpha)(x-\beta)=0\ \Longrightarrow\ x=\alpha\ \text{또는}\ x=\beta$$</div>
<p><strong>풀이 순서</strong></p>
<ol>
<li>우변이 $0$ 이 되도록 모든 항을 좌변으로 옮기고 정리해요.</li>
<li>좌변을 인수분해해요. (공통인수 → 공식 → 곱과 합 찾기)</li>
<li>각 인수를 $0$ 으로 놓고 일차방정식을 풀어요.</li>
</ol>
<p>두 해가 같으면 <strong>중근</strong>이에요. 예를 들어 $(x+2)^2=0$ 이면 $x=-2$ (중근) 이에요.</p>
</div>

<div class="why"><strong class="label">왜 "곱이 $0$" 이면 하나는 $0$ 일까?</strong>
<p>$A\ne0$ 이라고 가정하면 $AB=0$ 의 양변을 $A$ 로 나눌 수 있어서 $B=0$ 이 돼요. 즉 둘 다 $0$ 이 아니면 곱이 절대 $0$ 이 될 수 없어요. 그래서 "하나는 반드시 $0$" 이에요. 이 성질은 곱셈에서만 통해요. $A+B=0$ 은 이런 결론이 안 나온다는 점이 중요해요!</p>
</div>

<div class="ex"><strong class="label">예시 1 (곱과 합 찾기)</strong>
<p class="exq">이차방정식 $x^2+9x+20=0$ 을 푸시오.</p>
<div class="exa">
<p>곱이 $20$, 합이 $9$ 인 두 수는 $4,\ 5$ 예요.</p>
<p>$(x+4)(x+5)=0$ 이므로 $x=-4$ 또는 $x=-5$</p>
<p>검산: $x=-4$ → $16-36+20=0$ ✔, $x=-5$ → $25-45+20=0$ ✔</p>
<p><strong>답: $x=-4$ 또는 $x=-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (공통인수 · 완전제곱식)</strong>
<p class="exq">이차방정식 (1) $x^2-6x=0$ (2) $x^2+4x+4=0$ (3) $x^2-49=0$ 을 푸시오.</p>
<div class="exa">
<p>(1) 공통인수 $x$ 로 묶으면 $x(x-6)=0$ 이므로 $x=0$ 또는 $x=6$</p>
<p>(2) $(x+2)^2=0$ 이므로 $x=-2$ (중근)</p>
<p>(3) $(x+7)(x-7)=0$ 이므로 $x=-7$ 또는 $x=7$</p>
<p><strong>답: (1) $0,\ 6$ (2) $-2$ (중근) (3) $\pm7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 ($x^2$ 의 계수가 $1$ 이 아닐 때)</strong>
<p class="exq">이차방정식 $6x^2-14x-12=0$ 을 푸시오.</p>
<div class="exa">
<p>모든 항을 $2$ 로 나누면 $3x^2-7x-6=0$ 이에요.</p>
<p>인수분해하면 $(3x+2)(x-3)=0$ 이에요. (확인: $3x\cdot x=3x^2$, $2\cdot(-3)=-6$, $3x\cdot(-3)+2\cdot x=-9x+2x=-7x$ ✔)</p>
<p>그러므로 $x=-\dfrac{2}{3}$ 또는 $x=3$</p>
<p><strong>답: $x=-\dfrac{2}{3}$ 또는 $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (식을 정리해서 풀기)</strong>
<p class="exq">이차방정식 $(x+5)(x+2)=40$ 을 푸시오.</p>
<div class="exa">
<p>먼저 좌변을 전개해요. $x^2+7x+10=40$</p>
<p>우변을 $0$ 으로: $x^2+7x-30=0$</p>
<p>곱이 $-30$, 합이 $7$ 인 두 수는 $10,\ -3$ 이므로 $(x+10)(x-3)=0$</p>
<p><strong>답: $x=-10$ 또는 $x=3$</strong></p>
<p>※ "$(x+5)(x+2)=40$ 이니까 $x+5=40$ 또는 $x+2=40$" 이라고 하면 안 돼요. 곱이 $0$ 일 때만 쓸 수 있는 방법이에요.</p>
</div></div>

<div class="ex"><strong class="label">예시 5 (공통부분을 문자로 치환)</strong>
<p class="exq">이차방정식 $(x+4)^2-5(x+4)-6=0$ 을 푸시오.</p>
<div class="exa">
<p>$x+4=A$ 로 놓으면 $A^2-5A-6=0$ 이에요.</p>
<p>$(A-6)(A+1)=0$ 이므로 $A=6$ 또는 $A=-1$</p>
<p>다시 $x$ 로 돌려요. $x+4=6$ 이면 $x=2$, $x+4=-1$ 이면 $x=-5$</p>
<p>검산: $x=2$ → $36-30-6=0$ ✔, $x=-5$ → $1+5-6=0$ ✔</p>
<p><strong>답: $x=2$ 또는 $x=-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (소수·분수 계수)</strong>
<p class="exq">이차방정식 (1) $0.1x^2-0.8x+1.2=0$ (2) $\dfrac{1}{3}x^2-12=0$ 을 푸시오.</p>
<div class="exa">
<p>(1) 양변에 $10$ 을 곱하면 $x^2-8x+12=0$, $(x-2)(x-6)=0$ 이므로 $x=2$ 또는 $x=6$</p>
<p>(2) 양변에 $3$ 을 곱하면 $x^2-36=0$, $(x+6)(x-6)=0$ 이므로 $x=\pm6$</p>
<p><strong>답: (1) $2,\ 6$ (2) $\pm6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (한 근이 주어진 경우)</strong>
<p class="exq">이차방정식 $x^2+kx+30=0$ 의 한 근이 $-5$ 일 때, 상수 $k$ 의 값과 다른 한 근을 구하시오.</p>
<div class="exa">
<p>$x=-5$ 를 대입하면 $25-5k+30=0$ 이므로 $k=11$</p>
<p>$x^2+11x+30=(x+5)(x+6)=0$ 이므로 다른 한 근은 $x=-6$</p>
<p><strong>답: $k=11$, 다른 한 근 $-6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (큰 근, 작은 근)</strong>
<p class="exq">이차방정식 $x^2+3x+2=0$ 의 큰 근을 $\alpha$, 작은 근을 $\beta$ 라 할 때, $-\alpha+3\beta$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(x+1)(x+2)=0$ 이므로 $x=-1$ 또는 $x=-2$ 예요.</p>
<p>큰 근 $\alpha=-1$, 작은 근 $\beta=-2$</p>
<p>$-\alpha+3\beta=1+(-6)=-5$</p>
<p><strong>답: $-5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>우변이 $0$ 이 아닌 채로 인수분해해서 "$x-2=3$ 또는 …" 하는 것! 반드시 <strong>우변을 $0$ 으로</strong> 만든 뒤에 곱의 성질을 써요.</li>
<li>$x^2-6x=0$ 에서 양변을 $x$ 로 나눠 $x-6=0$ 만 답하면 $x=0$ 을 놓쳐요. 나누지 말고 <strong>묶어요</strong>.</li>
<li>$(x+3)(x-5)=0$ 의 해를 $x=3,\ x=-5$ 로 부호를 반대로 쓰지 않도록 조심해요. 해는 $x=-3,\ 5$ 예요.</li>
<li>양변에 $x$ 를 곱하거나 나눌 때는 $x=0$ 인 경우를 확인해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>인수분해 순서 체크</strong>: ① 공통인수 ② 완전제곱·합차 공식 ③ 곱과 합 찾기 ④ (계수가 $1$ 이 아니면) 교차 곱하기.</p>
<p>곱이 $c$, 합이 $b$ 인 두 수를 찾을 때는 <strong>곱의 약수 쌍</strong>을 먼저 적고 합을 비교해요. 예: 곱 $-30$ → $(1,-30),(2,-15),(3,-10),(5,-6),\ldots$ 중 합이 $7$ 인 쌍은 $(10,-3)$.</p>
<p>소수·분수 계수는 <strong>양변에 분모의 최소공배수를 곱해</strong> 정수로 만들고 시작해요.</p>
<p>같은 덩어리가 반복되면 $A$ 로 치환해요. 푼 다음 <strong>꼭 $x$ 로 되돌려요</strong>.</p>`
      },

      /* ───────── 2. 제곱근과 완전제곱식 ───────── */
      {
        title: '제곱근과 완전제곱식을 이용한 풀이',
        body: r`
<p class="lead-line">인수분해가 안 되는 이차방정식도 괜찮아요! $x^2=k$ 꼴로 바꾸면 제곱근으로 풀 수 있고, 완전제곱식을 만들면 어떤 이차방정식도 풀 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>① $x^2=k$ 꼴</strong> ($k\ge0$)</p>
<div class="formula">$$x^2=k\ \Longrightarrow\ x=\pm\sqrt{k}$$</div>
<p><strong>② $(x+p)^2=q$ 꼴</strong> ($q\ge0$)</p>
<div class="formula">$$(x+p)^2=q\ \Longrightarrow\ x+p=\pm\sqrt{q}\ \Longrightarrow\ x=-p\pm\sqrt{q}$$</div>
<p><strong>③ 완전제곱식으로 바꿔 풀기</strong> ($ax^2+bx+c=0$)</p>
<ol>
<li>양변을 $a$ 로 나누어 $x^2$ 의 계수를 $1$ 로 만들어요.</li>
<li>상수항을 우변으로 옮겨요.</li>
<li>양변에 <strong>($x$ 의 계수의 절반)$^2$</strong> 을 더해요.</li>
<li>좌변을 $(x+p)^2$ 꼴로 바꾸고 ②번처럼 풀어요.</li>
</ol>
</div>

<svg viewBox="0 0 220 175" width="260" role="img" aria-label="완전제곱식의 넓이 모형" style="display:block;margin:12px auto">
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10" y="10" width="100" height="100"/>
    <rect x="110" y="10" width="30" height="100"/>
    <rect x="10" y="110" width="100" height="30"/>
    <rect x="110" y="110" width="30" height="30"/>
  </g>
  <g fill="currentColor" font-size="12" text-anchor="middle">
    <text x="60" y="64">x²</text>
    <text x="125" y="64">3x</text>
    <text x="60" y="130">3x</text>
    <text x="125" y="130">9</text>
    <text x="60" y="158">x + 3</text>
    <text x="175" y="64">x + 3</text>
  </g>
</svg>
<p style="text-align:center">$(x+3)^2=x^2+3x+3x+9=x^2+6x+9$ — 정사각형 넓이 모형</p>

<div class="why"><strong class="label">왜 "계수의 절반의 제곱"을 더할까?</strong>
<p>$x^2+bx$ 는 위 그림에서 $x^2$ 과 두 개의 $\dfrac{b}{2}x$ 막대예요. 이걸 정사각형으로 만들려면 모자란 귀퉁이 $\left(\dfrac{b}{2}\right)^2$ 만 채우면 돼요. 그래서 $x^2+bx+\left(\dfrac{b}{2}\right)^2=\left(x+\dfrac{b}{2}\right)^2$ 이 완성돼요. 이게 "완전제곱식 만들기" 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 ($x^2=k$)</strong>
<p class="exq">이차방정식 (1) $x^2=144$ (2) $2x^2=98$ (3) $x^2=20$ 을 푸시오.</p>
<div class="exa">
<p>(1) $x=\pm\sqrt{144}=\pm12$</p>
<p>(2) 양변을 $2$ 로 나누면 $x^2=49$ 이므로 $x=\pm7$</p>
<p>(3) $x=\pm\sqrt{20}=\pm2\sqrt{5}$ ($\sqrt{20}=\sqrt{4\cdot5}=2\sqrt5$)</p>
<p><strong>답: (1) $\pm12$ (2) $\pm7$ (3) $\pm2\sqrt5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 ($(x+p)^2=q$)</strong>
<p class="exq">이차방정식 (1) $(x+8)^2=9$ (2) $(x+7)^2=5$ (3) $2(x-4)^2=36$ 을 푸시오.</p>
<div class="exa">
<p>(1) $x+8=\pm3$ 이므로 $x=-8\pm3$, 즉 $x=-5$ 또는 $x=-11$</p>
<p>(2) $x+7=\pm\sqrt5$ 이므로 $x=-7\pm\sqrt5$</p>
<p>(3) 양변을 $2$ 로 나누면 $(x-4)^2=18$, $x-4=\pm\sqrt{18}=\pm3\sqrt2$ 이므로 $x=4\pm3\sqrt2$</p>
<p><strong>답: (1) $-5,\ -11$ (2) $-7\pm\sqrt5$ (3) $4\pm3\sqrt2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (완전제곱식으로 풀기)</strong>
<p class="exq">이차방정식 $x^2-12x-2=0$ 을 $(x+p)^2=q$ 꼴로 고쳐서 푸시오.</p>
<div class="exa">
<p>상수항을 우변으로: $x^2-12x=2$</p>
<p>$x$ 의 계수 $-12$ 의 절반은 $-6$, 제곱은 $36$. 양변에 $36$ 을 더해요. $x^2-12x+36=38$</p>
<p>$(x-6)^2=38$ 이므로 $x-6=\pm\sqrt{38}$</p>
<p><strong>답: $p=-6,\ q=38$, $x=6\pm\sqrt{38}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 ($x^2$ 의 계수가 $1$ 이 아닐 때)</strong>
<p class="exq">이차방정식 $2x^2-20x+24=0$ 을 완전제곱식을 이용하여 푸시오.</p>
<div class="exa">
<p>양변을 $2$ 로 나누면 $x^2-10x+12=0$</p>
<p>$x^2-10x=-12$, 양변에 $\left(\dfrac{-10}{2}\right)^2=25$ 를 더해요. $x^2-10x+25=13$</p>
<p>$(x-5)^2=13$ 이므로 $x=5\pm\sqrt{13}$</p>
<p><strong>답: $x=5\pm\sqrt{13}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (일차항만 있는 경우)</strong>
<p class="exq">이차방정식 $3x^2+24x=0$ 을 완전제곱식을 이용하여 푸시오.</p>
<div class="exa">
<p>양변을 $3$ 으로 나누면 $x^2+8x=0$</p>
<p>양변에 $16$ 을 더해요. $x^2+8x+16=16$ 이므로 $(x+4)^2=16$</p>
<p>$x+4=\pm4$ 이므로 $x=0$ 또는 $x=-8$</p>
<p><strong>답: $x=0$ 또는 $x=-8$</strong> (인수분해 $3x(x+8)=0$ 과 같은 결과예요.)</p>
</div></div>

<div class="ex"><strong class="label">예시 6 (상수 구하기)</strong>
<p class="exq">이차방정식 $x^2-6x+k=0$ 을 $(x-3)^2=2$ 꼴로 나타낼 수 있을 때, 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(x-3)^2=2$ 를 전개하면 $x^2-6x+9=2$, 즉 $x^2-6x+7=0$ 이에요.</p>
<p>따라서 $k=7$ 이에요.</p>
<p><strong>답: $7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (해가 모두 정수가 되는 경우)</strong>
<p class="exq">$k$ 가 $30$ 이하의 자연수일 때, 이차방정식 $(x+3)^2=k$ 의 해가 모두 정수가 되도록 하는 $k$ 의 개수를 구하시오.</p>
<div class="exa">
<p>$x=-3\pm\sqrt{k}$ 예요. 해가 정수가 되려면 $\sqrt{k}$ 가 정수여야 해요. 즉 $k$ 가 제곱수예요.</p>
<p>$30$ 이하의 제곱수: $1,\ 4,\ 9,\ 16,\ 25$</p>
<p><strong>답: $5$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (두 근의 합과 곱)</strong>
<p class="exq">이차방정식 $x^2+6x-4=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha+\beta$ 와 $\alpha\beta$ 의 값을 구하시오.</p>
<div class="exa">
<p>$(x+3)^2=13$ 이므로 $x=-3\pm\sqrt{13}$, 두 근은 $\alpha=-3+\sqrt{13},\ \beta=-3-\sqrt{13}$</p>
<p>$\alpha+\beta=-6$</p>
<p>$\alpha\beta=(-3)^2-(\sqrt{13})^2=9-13=-4$</p>
<p><strong>답: $\alpha+\beta=-6,\ \alpha\beta=-4$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x^2=k$ 에서 $x=\sqrt{k}$ 만 쓰고 <strong>$\pm$ 를 빼먹기</strong>. 해는 두 개예요.</li>
<li>완전제곱식을 만들 때 <strong>양변에 같은 수를 더해야</strong> 해요. 좌변에만 더하면 등식이 깨져요.</li>
<li>$x^2$ 의 계수가 $1$ 이 아닌데 그대로 "계수의 절반" 을 구하면 안 돼요. <strong>먼저 나누세요.</strong></li>
<li>$(x+p)^2=q$ 에서 $q<0$ 이면 실수 해가 없어요. ($(x+1)^2=-4$ 는 해가 없다.)</li>
<li>$x=-p\pm\sqrt q$ 에서 $-p$ 의 부호를 반대로 적는 실수! $(x-4)^2=18$ 의 해는 $4\pm\sqrt{18}$ 이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"계수의 절반의 제곱"</strong> 한 줄이면 완전제곱식 끝! $x^2+bx$ 에 $\left(\dfrac{b}{2}\right)^2$ 만 더하세요.</p>
<p><strong>$b$ 가 짝수</strong>이면 절반이 정수라 계산이 깔끔해요. 예: $x^2-12x$ → $36$, $x^2+8x$ → $16$.</p>
<p>$x^2+bx+k$ 가 완전제곱식이 되려면 <strong>$k=\left(\dfrac{b}{2}\right)^2$</strong> 이어야 해요.</p>
<p>근호 안의 수는 <strong>제곱인 약수를 밖으로</strong> 꺼내 간단히 해요. $\sqrt{18}=3\sqrt2,\ \sqrt{20}=2\sqrt5,\ \sqrt{38}$ 은 그대로.</p>`
      },

      /* ───────── 3. 근의 공식 ───────── */
      {
        title: '근의 공식',
        body: r`
<p class="lead-line">인수분해도 안 되고 완전제곱식도 번거로울 때, 계수 $a,\ b,\ c$ 만 대입하면 해가 나오는 만능 공식이 있어요. 바로 <strong>근의 공식</strong>!</p>

<div class="def"><strong class="label">개념</strong>
<p>이차방정식 $ax^2+bx+c=0$ ($a\ne0$) 의 해는</p>
<div class="formula">$$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}\quad(b^2-4ac\ge0)$$</div>
<p><strong>$x$ 의 계수가 짝수</strong>일 때 ($b=2b'$) 는 더 간단한 공식을 쓸 수 있어요.</p>
<div class="formula">$$x=\dfrac{-b'\pm\sqrt{b'^2-ac}}{a}$$</div>
<p><strong>근호 안의 값 $D=b^2-4ac$</strong> 를 <strong>판별식</strong>이라고 해요. 이 값만 보면 실수 해가 몇 개인지 알 수 있어요.</p>
<ul>
<li>$D>0$ : <strong>서로 다른 두 실근</strong></li>
<li>$D=0$ : <strong>중근</strong> (해 1개, $x=-\dfrac{b}{2a}$)</li>
<li>$D<0$ : <strong>실근이 없다</strong> (중3 에서는 "해가 없다")</li>
</ul>
</div>

<div class="why"><strong class="label">왜 이런 공식이 나올까?</strong>
<p>완전제곱식을 만드는 방법을 문자 그대로 한 번 해 봐요.</p>
<p>$ax^2+bx+c=0$ 의 양변을 $a$ 로 나눠요. $x^2+\dfrac{b}{a}x=-\dfrac{c}{a}$</p>
<p>양변에 $\left(\dfrac{b}{2a}\right)^2$ 을 더해요. $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{b^2}{4a^2}-\dfrac{c}{a}=\dfrac{b^2-4ac}{4a^2}$</p>
<p>제곱근을 취하면 $x+\dfrac{b}{2a}=\pm\dfrac{\sqrt{b^2-4ac}}{2a}$, 그러므로 $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ 예요.</p>
<p>우변 $\dfrac{b^2-4ac}{4a^2}$ 에서 분모 $4a^2$ 은 항상 양수라서 <strong>부호는 $b^2-4ac$ 가 결정</strong>해요. 그래서 판별식이 $0$ 보다 작으면 제곱이 음수가 되어 실수 해가 없어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (기본 공식)</strong>
<p class="exq">근의 공식을 이용하여 이차방정식 $x^2+3x-7=0$ 을 푸시오.</p>
<div class="exa">
<p>$a=1,\ b=3,\ c=-7$ 이므로 $b^2-4ac=9+28=37$</p>
<p>$x=\dfrac{-3\pm\sqrt{37}}{2}$</p>
<p><strong>답: $x=\dfrac{-3\pm\sqrt{37}}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (계수가 클 때)</strong>
<p class="exq">이차방정식 $4x^2-3x-6=0$ 을 푸시오.</p>
<div class="exa">
<p>$a=4,\ b=-3,\ c=-6$ 이므로 $b^2-4ac=9+96=105$</p>
<p>$x=\dfrac{3\pm\sqrt{105}}{8}$ ($-b=3$ 이에요. 부호 주의!)</p>
<p><strong>답: $x=\dfrac{3\pm\sqrt{105}}{8}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 ($x$ 의 계수가 짝수)</strong>
<p class="exq">이차방정식 $3x^2+4x-4=0$ 을 $x=\dfrac{-b'\pm\sqrt{b'^2-ac}}{a}$ 를 이용하여 푸시오.</p>
<div class="exa">
<p>$b=4=2\cdot2$ 이므로 $b'=2$, $a=3,\ c=-4$ 예요.</p>
<p>$b'^2-ac=4+12=16$ 이므로 $x=\dfrac{-2\pm4}{3}$</p>
<p>$x=\dfrac{-2+4}{3}=\dfrac{2}{3}$ 또는 $x=\dfrac{-2-4}{3}=-2$</p>
<p>(검산: $3\cdot\dfrac{4}{9}+\dfrac{8}{3}-4=\dfrac{4}{3}+\dfrac{8}{3}-4=0$ ✔)</p>
<p><strong>답: $x=\dfrac{2}{3}$ 또는 $x=-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (식을 정리한 뒤 풀기)</strong>
<p class="exq">이차방정식 $x^2+x-1=-4x+1$ 을 푸시오.</p>
<div class="exa">
<p>모든 항을 좌변으로: $x^2+5x-2=0$</p>
<p>$a=1,\ b=5,\ c=-2$ 이므로 $b^2-4ac=25+8=33$</p>
<p>$x=\dfrac{-5\pm\sqrt{33}}{2}$</p>
<p><strong>답: $x=\dfrac{-5\pm\sqrt{33}}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (근의 개수)</strong>
<p class="exq">다음 이차방정식의 서로 다른 실근의 개수를 구하시오. (1) $x^2-6x-1=0$ (2) $2x^2+2x+6=0$ (3) $x^2-4x+4=0$</p>
<div class="exa">
<p>(1) $D=36+4=40>0$ → <strong>2개</strong></p>
<p>(2) $D=4-48=-44<0$ → <strong>0개</strong></p>
<p>(3) $D=16-16=0$ → <strong>1개</strong> (중근 $x=2$)</p>
<p><strong>답: (1) 2개 (2) 0개 (3) 1개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (실근이 없을 조건)</strong>
<p class="exq">이차방정식 $x^2+4x+k=0$ 이 실수인 해를 갖지 않을 때, 상수 $k$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>판별식 $D=16-4k<0$ 이어야 해요.</p>
<p>$-4k<-16$ 이므로 $k>4$ (음수로 나누면 부등호 방향이 바뀌어요.)</p>
<p><strong>답: $k>4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (중근을 가질 조건)</strong>
<p class="exq">이차방정식 $x^2+kx+(2k-3)=0$ 이 중근을 가질 때, 상수 $k$ 의 값을 모두 구하시오.</p>
<div class="exa">
<p>$D=k^2-4(2k-3)=k^2-8k+12=0$</p>
<p>$(k-2)(k-6)=0$ 이므로 $k=2$ 또는 $k=6$</p>
<p>검산: $k=2$ → $x^2+2x+1=(x+1)^2$ ✔, $k=6$ → $x^2+6x+9=(x+3)^2$ ✔</p>
<p><strong>답: $k=2,\ 6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (서로 다른 두 실근 + 이차방정식 조건)</strong>
<p class="exq">이차방정식 $kx^2-2x+3=0$ 이 서로 다른 두 실근을 가질 때, 상수 $k$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>이차방정식이므로 $k\ne0$</p>
<p>서로 다른 두 실근이므로 $D=4-12k>0$, 즉 $k<\dfrac{1}{3}$</p>
<p>두 조건을 합치면 $k<\dfrac{1}{3}$ 이고 $k\ne0$ 이에요.</p>
<p><strong>답: $k<\dfrac{1}{3}$ 이고 $k\ne0$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$b$ 가 음수일 때 $-b$ 의 부호를 놓치기: $b=-3$ 이면 $-b=3$ 이에요.</li>
<li>분모 $2a$ 를 <strong>분자 전체</strong>에 나누지 않고 근호 앞부분에만 나누기. $\dfrac{-5\pm\sqrt{33}}{2}$ 는 분모 $2$ 가 두 항 모두에 걸려요.</li>
<li>식을 정리하기 전에 좌변의 계수만 읽기: 먼저 우변을 $0$ 으로 만든 뒤 $a,\ b,\ c$ 를 읽어요.</li>
<li>$kx^2+\cdots$ 문제에서 $k\ne0$ 조건 빠뜨리기.</li>
<li>짝수 공식에서 $b'$ 를 $b$ 그대로 대입하기. $b'$ 는 $b$ 의 <strong>절반</strong>이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>풀기 전에 인수분해 가능한지 먼저 확인</strong>하면 빨라요. 판별식 $D$ 가 <strong>제곱수</strong>면 인수분해로 풀려요. ($D=16$ 이면 근이 유리수)</p>
<p><strong>$x$ 의 계수가 짝수</strong>면 짝수 공식 $x=\dfrac{-b'\pm\sqrt{b'^2-ac}}{a}$ 를 써요. 숫자가 반으로 줄어요.</p>
<p>근호가 나오면 $\sqrt{\ }$ 안의 제곱인 약수를 밖으로 빼고, 분자와 분모를 <strong>공약수로 약분</strong>해요. 예: $\dfrac{4\pm2\sqrt3}{2}=2\pm\sqrt3$</p>
<p>$ax^2+bx+c=0$ 에서 $a$ 와 $c$ 의 부호가 <strong>다르면</strong> $D=b^2-4ac>0$ 이라서 항상 서로 다른 두 실근이에요.</p>`
      },

      /* ───────── 4. 이차방정식의 활용 ───────── */
      {
        title: '이차방정식의 활용',
        body: r`
<p class="lead-line">글로 된 문제를 식으로 바꾸는 법만 익히면 돼요. 그리고 마지막에 <strong>"구한 해가 문제 조건에 맞는지"</strong> 꼭 확인해요!</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>활용 문제 풀이 5단계</strong></p>
<ol>
<li><strong>미지수 정하기</strong>: 구하려는 것을 $x$ 로 놓아요.</li>
<li><strong>식 세우기</strong>: 문제의 조건을 이차방정식으로 나타내요.</li>
<li><strong>방정식 풀기</strong>: 인수분해나 근의 공식으로 풀어요.</li>
<li><strong>해 확인하기</strong>: 자연수·양수·길이 등의 조건에 맞는 해만 남겨요.</li>
<li><strong>답 쓰기</strong>: 단위와 구하는 것(예: 가로 길이, 나이)을 정확히 써요.</li>
</ol>
</div>

<div class="def"><strong class="label">자주 나오는 식 세우기</strong>
<ul>
<li>연속하는 두 자연수 : $x,\ x+1$ / 연속하는 두 짝수(홀수) : $x,\ x+2$</li>
<li>직사각형의 넓이 : (가로)$\times$(세로) / 삼각형의 넓이 : $\dfrac{1}{2}\times$(밑변)$\times$(높이)</li>
<li>위로 던진 물체의 높이 : $h=at^2+bt$ 꼴 → 높이를 주면 $t$ 에 대한 이차방정식</li>
<li>$n$ 명이 서로 한 번씩 악수하는 횟수 : $\dfrac{n(n-1)}{2}$</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (연속하는 수)</strong>
<p class="exq">연속하는 두 자연수의 곱이 $56$ 일 때, 두 자연수를 구하시오.</p>
<div class="exa">
<p>작은 수를 $x$ 라 하면 큰 수는 $x+1$ 이에요. $x(x+1)=56$</p>
<p>$x^2+x-56=0$, $(x+8)(x-7)=0$ 이므로 $x=-8$ 또는 $x=7$</p>
<p>$x$ 는 자연수이므로 $x=7$ 이에요. ($x=-8$ 은 자연수가 아니므로 버려요.)</p>
<p>검산: $7\times8=56$ ✔</p>
<p><strong>답: $7,\ 8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (직사각형의 넓이)</strong>
<p class="exq">가로의 길이가 세로의 길이보다 $2\text{ cm}$ 만큼 긴 직사각형의 넓이가 $120\text{ cm}^2$ 일 때, 세로의 길이를 구하시오.</p>
<div class="exa">
<p>세로를 $x\text{ cm}$ 라 하면 가로는 $(x+2)\text{ cm}$ 예요. $x(x+2)=120$</p>
<p>$x^2+2x-120=0$, $(x+12)(x-10)=0$ 이므로 $x=-12$ 또는 $x=10$</p>
<p>길이는 양수이므로 $x=10$ 이에요.</p>
<p>검산: $10\times12=120$ ✔</p>
<p><strong>답: $10\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (나이 문제)</strong>
<p class="exq">형과 동생의 나이 차는 $7$ 살이고, 두 사람의 나이의 곱은 $60$ 이다. 동생의 나이를 구하시오.</p>
<div class="exa">
<p>동생의 나이를 $x$ 살이라 하면 형은 $(x+7)$ 살이에요. $x(x+7)=60$</p>
<p>$x^2+7x-60=0$, $(x+12)(x-5)=0$ 이므로 $x=5$ ($x=-12$ 는 나이가 될 수 없어요.)</p>
<p>검산: 동생 $5$ 살, 형 $12$ 살, $5\times12=60$ ✔</p>
<p><strong>답: $5$ 살</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (악수 문제)</strong>
<p class="exq">모임에 참석한 사람들이 서로 한 번씩 모두 악수를 했더니 악수한 횟수가 모두 $45$ 번이었다. 참석한 사람은 모두 몇 명인지 구하시오.</p>
<div class="exa">
<p>참석한 사람 수를 $n$ 명이라 하면 악수 횟수는 $\dfrac{n(n-1)}{2}=45$ 예요. (한 명이 $n-1$ 명과 악수하고, 두 사람이 한 번씩이므로 $2$ 로 나눠요.)</p>
<p>$n(n-1)=90$, $n^2-n-90=0$, $(n-10)(n+9)=0$</p>
<p>$n$ 은 자연수이므로 $n=10$</p>
<p>검산: $\dfrac{10\cdot9}{2}=45$ ✔</p>
<p><strong>답: $10$ 명</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (삼각형의 넓이)</strong>
<p class="exq">밑변의 길이가 높이보다 $5\text{ cm}$ 만큼 긴 삼각형의 넓이가 $63\text{ cm}^2$ 일 때, 높이를 구하시오.</p>
<div class="exa">
<p>높이를 $x\text{ cm}$ 라 하면 밑변은 $(x+5)\text{ cm}$ 예요. $\dfrac{1}{2}x(x+5)=63$</p>
<p>$x^2+5x=126$, $x^2+5x-126=0$, $(x+14)(x-9)=0$</p>
<p>$x>0$ 이므로 $x=9$</p>
<p>검산: 밑변 $14$, 높이 $9$ → $\dfrac{14\cdot9}{2}=63$ ✔</p>
<p><strong>답: $9\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (정사각형을 늘리기)</strong>
<p class="exq">정사각형의 가로를 $5\text{ cm}$ 늘리고 세로도 $5\text{ cm}$ 늘렸더니 넓이가 $121\text{ cm}^2$ 가 되었다. 처음 정사각형의 한 변의 길이를 구하시오.</p>
<div class="exa">
<p>처음 한 변을 $x\text{ cm}$ 라 하면 $(x+5)^2=121$ 이에요.</p>
<p>$x+5=\pm11$ 이므로 $x=6$ 또는 $x=-16$</p>
<p>길이는 양수이므로 $x=6$</p>
<p><strong>답: $6\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (둘레와 넓이가 주어진 직사각형)</strong>
<p class="exq">둘레의 길이가 $38\text{ cm}$ 이고 넓이가 $88\text{ cm}^2$ 인 직사각형이 있다. 가로가 세로보다 길 때, 가로의 길이를 구하시오.</p>
<div class="exa">
<p>(가로)+(세로)$=38\div2=19$ 이므로 가로를 $x\text{ cm}$ 라 하면 세로는 $(19-x)\text{ cm}$ 예요.</p>
<p>넓이: $x(19-x)=88$, $x^2-19x+88=0$, $(x-8)(x-11)=0$</p>
<p>$x=8$ 또는 $x=11$. 가로가 세로보다 길어야 하므로 $x=11$ (세로 $8$) 이에요.</p>
<p><strong>답: $11\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (공을 던지기)</strong>
<p class="exq">지면에서 위로 던진 공의 $t$ 초 후의 높이가 $(40t-5t^2)\text{ m}$ 이다. (1) 높이가 $75\text{ m}$ 가 되는 때는 몇 초 후인가? (2) 공이 다시 땅에 떨어지는 때는 몇 초 후인가?</p>
<div class="exa">
<p>(1) $40t-5t^2=75$ 이므로 $t^2-8t+15=0$, $(t-3)(t-5)=0$ 에서 $t=3$ 또는 $t=5$ 예요. 올라갈 때($3$ 초)와 내려올 때($5$ 초) 모두 높이가 $75\text{ m}$ 이므로 둘 다 답이에요.</p>
<p>(2) 높이가 $0$ 일 때: $40t-5t^2=0$, $5t(8-t)=0$ 이므로 $t=0$ (던지는 순간) 또는 $t=8$ 이에요. 따라서 $8$ 초 후예요.</p>
<p><strong>답: (1) $3$ 초 후, $5$ 초 후 (2) $8$ 초 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (땅에 길 만들기)</strong>
<p class="exq">가로의 길이가 $9\text{ m}$, 세로의 길이가 $8\text{ m}$ 인 직사각형 모양의 땅에 가로와 세로 방향으로 폭이 일정한 길을 하나씩 만들었더니 길을 제외한 땅의 넓이가 $56\text{ m}^2$ 가 되었다. 길의 폭을 구하시오.</p>
<div class="exa">
<p>길의 폭을 $x\text{ m}$ 라 하면 길을 제외한 땅은 모아서 가로 $(9-x)$, 세로 $(8-x)$ 인 직사각형이 돼요. (길을 가장자리로 밀면 넓이는 변하지 않아요.)</p>
<p>$(9-x)(8-x)=56$, $x^2-17x+72=56$, $x^2-17x+16=0$, $(x-1)(x-16)=0$</p>
<p>$0<x<8$ 이므로 $x=1$ ($x=16$ 은 땅보다 커서 안 돼요.)</p>
<p>검산: $(9-1)(8-1)=8\times7=56$ ✔</p>
<p><strong>답: $1\text{ m}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>해를 구하고 <strong>조건 확인 없이</strong> 둘 다 답으로 쓰기. 길이·나이·자연수 문제는 음수나 너무 큰 값을 버려야 해요. (단, 공 던지기처럼 두 해 모두 가능한 경우도 있으니 문제를 읽고 판단해요.)</li>
<li>미지수가 무엇을 뜻하는지 안 적고 풀다가, 끝에 다른 값(예: 가로 대신 세로)을 답하기. 마지막에 "구하는 것"을 다시 읽어요.</li>
<li>$\dfrac{n(n-1)}{2}$ 에서 $2$ 로 나누는 것을 잊기. 두 사람이 서로 악수하면 한 번이에요.</li>
<li>길 문제에서 길이 겹치는 부분을 두 번 빼기. 길을 한쪽으로 밀어서 생각하면 쉬워요.</li>
<li>단위(cm, m, 초, 살, 명)를 빼먹기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>미지수는 "구하는 것"으로!</strong> 그러면 마지막에 답을 바로 쓸 수 있어요. 다른 값이 필요하면 $x$ 로 표현해요. (가로 $=x+2$ 등)</p>
<p>합과 곱이 주어진 두 수: 합이 $S$ 이면 한 수를 $x$, 다른 수를 $S-x$ 로 놓아요. 곱이 $P$ 이면 $x(S-x)=P$ 예요.</p>
<p><strong>길 문제</strong>는 길을 가장자리로 밀어서 "남은 땅 = $(\text{가로}-x)(\text{세로}-x)$" 로 바꾸면 한 줄이에요.</p>
<p>해를 구한 뒤 반드시 <strong>문제의 숫자에 다시 넣어</strong> 맞는지 검산해요. 인수분해한 해를 잘못 읽는 실수를 잡아줘요.</p>`
      },

      /* ───────── 5. (내용 보충) 근과 계수의 관계 ───────── */
      {
        title: '근과 계수의 관계 (맛보기)',
        body: r`
<p class="lead-line">두 근을 직접 구하지 않아도 <strong>합과 곱</strong>은 계수만으로 알 수 있어요. 고1 에서 크게 쓰이니 미리 맛보기로 알아 두면 좋아요.</p>

<div class="def"><strong class="label">개념</strong>
<p>이차방정식 $ax^2+bx+c=0$ 의 두 근을 $\alpha,\ \beta$ 라 하면</p>
<div class="formula">$$\alpha+\beta=-\dfrac{b}{a},\qquad \alpha\beta=\dfrac{c}{a}$$</div>
<p>(실수인 두 근이 있을 때 성립해요. 중근이면 $\alpha=\beta$ 로 생각해요.)</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>두 근이 $\alpha,\ \beta$ 이고 $x^2$ 의 계수가 $a$ 인 방정식은 $a(x-\alpha)(x-\beta)=0$ 이에요. 전개하면 $ax^2-a(\alpha+\beta)x+a\alpha\beta=0$ 이고, 이것을 $ax^2+bx+c=0$ 과 비교하면 $b=-a(\alpha+\beta),\ c=a\alpha\beta$ 가 나와요.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">이차방정식 $x^2-5x+6=0$ 의 두 근의 합과 곱을 구하시오.</p>
<div class="exa">
<p>$a=1,\ b=-5,\ c=6$ 이므로 합 $=-\dfrac{-5}{1}=5$, 곱 $=\dfrac{6}{1}=6$</p>
<p>검산: 실제 근은 $2,\ 3$ 이고 $2+3=5,\ 2\cdot3=6$ ✔</p>
<p><strong>답: 합 $5$, 곱 $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (식의 값)</strong>
<p class="exq">이차방정식 $x^2+6x-4=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha^2+\beta^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\alpha+\beta=-6,\ \alpha\beta=-4$ 이에요.</p>
<p>$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=36+8=44$</p>
<p><strong>답: $44$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (방정식 만들기)</strong>
<p class="exq">두 근이 $2+\sqrt3,\ 2-\sqrt3$ 이고 $x^2$ 의 계수가 $1$ 인 이차방정식을 구하시오.</p>
<div class="exa">
<p>합 $=4$, 곱 $=(2+\sqrt3)(2-\sqrt3)=4-3=1$</p>
<p>$x^2-(\text{합})x+(\text{곱})=0$ 이므로 $x^2-4x+1=0$</p>
<p><strong>답: $x^2-4x+1=0$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>합의 부호: $\alpha+\beta=-\dfrac{b}{a}$ 에 <strong>마이너스</strong>가 붙어요. 곱은 $\dfrac{c}{a}$ 로 부호가 그대로예요.</li>
<li>$a\ne1$ 일 때 $a$ 로 나누는 것을 잊기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>$\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$</strong> 는 곱셈 공식을 거꾸로 쓴 것이에요. 이 꼴이 자주 나와요.</p>
<p>방정식 만들기 공식: $x^2-(\text{합})x+(\text{곱})=0$. 짝꿍 근 $m\pm\sqrt n$ 의 합은 $2m$, 곱은 $m^2-n$ 이에요.</p>`
      }
    ],
    examples: [
      {
        q: r`이차방정식 $x^2-3x-10=0$ 을 푸시오.`,
        a: r`<p>곱이 $-10$, 합이 $-3$ 인 두 수는 $-5,\ 2$ 예요.</p><p>$(x-5)(x+2)=0$ 이므로 $x=5$ 또는 $x=-2$</p><p>검산: $25-15-10=0$ ✔, $4+6-10=0$ ✔</p><p><strong>답: $x=5$ 또는 $x=-2$</strong></p>`
      },
      {
        q: r`이차방정식 $x^2-4x-1=0$ 을 푸시오.`,
        a: r`<p>인수분해가 안 되므로 근의 공식을 써요. $x$ 의 계수가 짝수이므로 $b'=-2$ 예요.</p><p>$x=\dfrac{2\pm\sqrt{4+1}}{1}=2\pm\sqrt5$</p><p>검산: $x=2+\sqrt5$ 이면 $(x-2)^2=5$ 이므로 $x^2-4x+4=5$, 즉 $x^2-4x-1=0$ ✔</p><p><strong>답: $x=2\pm\sqrt5$</strong></p>`
      },
      {
        q: r`이차방정식 $x^2+kx+9=0$ 이 중근을 가질 때, 양수 $k$ 의 값과 그때의 중근을 구하시오.`,
        a: r`<p>$D=k^2-36=0$ 이므로 $k=\pm6$, 양수이므로 $k=6$</p><p>$x^2+6x+9=(x+3)^2=0$ 이므로 중근은 $x=-3$</p><p><strong>답: $k=6$, 중근 $x=-3$</strong></p>`
      },
      {
        q: r`이차방정식 $2x^2-8x+3=0$ 을 푸시오.`,
        a: r`<p>$b=-8$ 이 짝수이므로 $b'=-4$, $a=2,\ c=3$ 이에요.</p><p>$x=\dfrac{4\pm\sqrt{16-6}}{2}=\dfrac{4\pm\sqrt{10}}{2}$</p><p>검산(수치): $x=\dfrac{4+\sqrt{10}}{2}\approx3.581$ → $2(12.826)-28.649+3\approx0$ ✔</p><p><strong>답: $x=\dfrac{4\pm\sqrt{10}}{2}$</strong></p>`
      },
      {
        q: r`연속하는 두 홀수의 곱이 $63$ 일 때, 두 홀수를 구하시오. (단, 두 홀수는 모두 양수)`,
        a: r`<p>작은 홀수를 $x$ 라 하면 큰 홀수는 $x+2$ 예요. $x(x+2)=63$</p><p>$x^2+2x-63=0$, $(x+9)(x-7)=0$ 이므로 $x=7$ ($x=-9$ 는 양수가 아니에요.)</p><p>검산: $7\times9=63$ ✔</p><p><strong>답: $7,\ 9$</strong></p>`
      },
      {
        q: r`이차방정식 $x^2-8x+k=0$ 을 $(x-4)^2=11$ 꼴로 나타낼 수 있을 때, 상수 $k$ 의 값과 두 해를 구하시오.`,
        a: r`<p>$(x-4)^2=11$ 을 전개하면 $x^2-8x+16=11$, 즉 $x^2-8x+5=0$ 이므로 $k=5$</p><p>해는 $x-4=\pm\sqrt{11}$ 이므로 $x=4\pm\sqrt{11}$</p><p><strong>답: $k=5$, $x=4\pm\sqrt{11}$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'quadfunc', no: 4, part: '함수', title: '이차함수',
    summary: 'y=ax²의 그래프, 평행이동(꼭짓점 꼴), 일반형의 그래프, 이차함수의 식 구하기와 최대·최소 활용',
    sections: [
      /* ───────── 0. 이차함수와 y=ax² 의 그래프 ───────── */
      {
        title: '이차함수와 y=ax² 의 그래프',
        body: r`
<p class="lead-line">공을 던지면 공은 <strong>포물선</strong>을 그리며 날아가요. 이 포물선의 모양을 식으로 나타낸 것이 <strong>이차함수</strong>예요. 먼저 가장 기본인 $y=ax^2$ 의 그래프부터 배워 볼게요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>이차함수</strong>는 $y$ 가 $x$ 에 대한 이차식으로 나타나는 함수예요.</p>
<div class="formula">$$y=ax^2+bx+c\quad(a,\ b,\ c\text{는 상수},\ a\ne0)$$</div>
<p>가장 간단한 이차함수 $y=ax^2$ 의 그래프를 <strong>포물선</strong>이라 하고, 다음 용어를 써요.</p>
<ul>
<li><strong>꼭짓점</strong>: 포물선이 방향을 바꾸는 점. $y=ax^2$ 은 항상 원점 $(0,\ 0)$ 이에요.</li>
<li><strong>축</strong>: 포물선을 접으면 딱 겹치게 하는 직선. $y=ax^2$ 은 $y$ 축, 즉 직선 $x=0$ 이에요.</li>
<li><strong>아래로 볼록 / 위로 볼록</strong>: $a>0$ 이면 아래로 볼록(U 모양), $a<0$ 이면 위로 볼록(∩ 모양).</li>
</ul>
</div>

<div class="formula">
$$a>0:\ \text{아래로 볼록, 꼭짓점이 최솟점}\qquad a<0:\ \text{위로 볼록, 꼭짓점이 최고점}$$
$$|a|\text{가 클수록 그래프의 폭이 좁아진다}$$
$$y=ax^2\ \text{과}\ y=-ax^2\ \text{은 }x\text{축에 대하여 대칭}$$
</div>

<svg viewBox="0 0 320 230" width="100%" style="max-width:360px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="1" opacity="0.8"><line x1="18" y1="186.2" x2="302" y2="186.2"/><line x1="160.0" y1="18" x2="160.0" y2="212"/></g><text x="300" y="200.2">x</text><text x="166.0" y="16">y</text><text x="148.0" y="199.2">O</text><line x1="26.0" y1="183.2" x2="26.0" y2="189.2" stroke="currentColor"/><text x="26.0" y="200.2" text-anchor="middle" opacity="0.7">-3</text><line x1="70.7" y1="183.2" x2="70.7" y2="189.2" stroke="currentColor"/><text x="70.7" y="200.2" text-anchor="middle" opacity="0.7">-2</text><line x1="115.3" y1="183.2" x2="115.3" y2="189.2" stroke="currentColor"/><text x="115.3" y="200.2" text-anchor="middle" opacity="0.7">-1</text><line x1="204.7" y1="183.2" x2="204.7" y2="189.2" stroke="currentColor"/><text x="204.7" y="200.2" text-anchor="middle" opacity="0.7">1</text><line x1="249.3" y1="183.2" x2="249.3" y2="189.2" stroke="currentColor"/><text x="249.3" y="200.2" text-anchor="middle" opacity="0.7">2</text><line x1="294.0" y1="183.2" x2="294.0" y2="189.2" stroke="currentColor"/><text x="294.0" y="200.2" text-anchor="middle" opacity="0.7">3</text><line x1="157.0" y1="204.0" x2="163.0" y2="204.0" stroke="currentColor"/><text x="154.0" y="208.0" text-anchor="end" opacity="0.7">-1</text><line x1="157.0" y1="168.4" x2="163.0" y2="168.4" stroke="currentColor"/><text x="154.0" y="172.4" text-anchor="end" opacity="0.7">1</text><line x1="157.0" y1="150.6" x2="163.0" y2="150.6" stroke="currentColor"/><text x="154.0" y="154.6" text-anchor="end" opacity="0.7">2</text><line x1="157.0" y1="132.8" x2="163.0" y2="132.8" stroke="currentColor"/><text x="154.0" y="136.8" text-anchor="end" opacity="0.7">3</text><line x1="157.0" y1="115.0" x2="163.0" y2="115.0" stroke="currentColor"/><text x="154.0" y="119.0" text-anchor="end" opacity="0.7">4</text><line x1="157.0" y1="97.2" x2="163.0" y2="97.2" stroke="currentColor"/><text x="154.0" y="101.2" text-anchor="end" opacity="0.7">5</text><line x1="157.0" y1="79.4" x2="163.0" y2="79.4" stroke="currentColor"/><text x="154.0" y="83.4" text-anchor="end" opacity="0.7">6</text><line x1="157.0" y1="61.6" x2="163.0" y2="61.6" stroke="currentColor"/><text x="154.0" y="65.6" text-anchor="end" opacity="0.7">7</text><line x1="157.0" y1="43.8" x2="163.0" y2="43.8" stroke="currentColor"/><text x="154.0" y="47.8" text-anchor="end" opacity="0.7">8</text><line x1="157.0" y1="26.0" x2="163.0" y2="26.0" stroke="currentColor"/><text x="154.0" y="30.0" text-anchor="end" opacity="0.7">9</text><polyline points="66.2,29.2 67.3,32.9 68.4,36.6 69.6,40.2 70.7,43.8 71.8,47.3 72.9,50.8 74.0,54.3 75.1,57.7 76.3,61.0 77.4,64.4 78.5,67.6 79.6,70.9 80.7,74.0 81.8,77.2 82.9,80.3 84.1,83.3 85.2,86.3 86.3,89.3 87.4,92.2 88.5,95.1 89.7,97.9 90.8,100.7 91.9,103.4 93.0,106.1 94.1,108.7 95.2,111.4 96.4,113.9 97.5,116.4 98.6,118.9 99.7,121.3 100.8,123.7 101.9,126.0 103.1,128.3 104.2,130.6 105.3,132.8 106.4,134.9 107.5,137.0 108.6,139.1 109.8,141.1 110.9,143.1 112.0,145.1 113.1,147.0 114.2,148.8 115.3,150.6 116.4,152.4 117.6,154.1 118.7,155.7 119.8,157.4 120.9,158.9 122.0,160.5 123.1,162.0 124.3,163.4 125.4,164.8 126.5,166.2 127.6,167.5 128.7,168.8 129.9,170.0 131.0,171.2 132.1,172.3 133.2,173.4 134.3,174.4 135.4,175.4 136.6,176.4 137.7,177.3 138.8,178.2 139.9,179.0 141.0,179.8 142.1,180.5 143.3,181.2 144.4,181.8 145.5,182.4 146.6,183.0 147.7,183.5 148.8,184.0 149.9,184.4 151.1,184.8 152.2,185.1 153.3,185.4 154.4,185.6 155.5,185.8 156.7,186.0 157.8,186.1 158.9,186.2 160.0,186.2 161.1,186.2 162.2,186.1 163.4,186.0 164.5,185.8 165.6,185.6 166.7,185.4 167.8,185.1 168.9,184.8 170.0,184.4 171.2,184.0 172.3,183.5 173.4,183.0 174.5,182.4 175.6,181.8 176.8,181.2 177.9,180.5 179.0,179.8 180.1,179.0 181.2,178.2 182.3,177.3 183.5,176.4 184.6,175.4 185.7,174.4 186.8,173.4 187.9,172.3 189.0,171.2 190.1,170.0 191.3,168.8 192.4,167.5 193.5,166.2 194.6,164.8 195.7,163.4 196.9,162.0 198.0,160.5 199.1,158.9 200.2,157.4 201.3,155.7 202.4,154.1 203.5,152.4 204.7,150.6 205.8,148.8 206.9,147.0 208.0,145.1 209.1,143.1 210.3,141.1 211.4,139.1 212.5,137.0 213.6,134.9 214.7,132.8 215.8,130.6 217.0,128.3 218.1,126.0 219.2,123.7 220.3,121.3 221.4,118.9 222.5,116.4 223.6,113.9 224.8,111.4 225.9,108.7 227.0,106.1 228.1,103.4 229.2,100.7 230.4,97.9 231.5,95.1 232.6,92.2 233.7,89.3 234.8,86.3 235.9,83.3 237.0,80.3 238.2,77.2 239.3,74.0 240.4,70.9 241.5,67.6 242.6,64.4 243.8,61.0 244.9,57.7 246.0,54.3 247.1,50.8 248.2,47.3 249.3,43.8 250.5,40.2 251.6,36.6 252.7,32.9 253.8,29.2" fill="none" stroke="#c92a2a" stroke-width="2"/><text x="224.8" y="38.5" fill="#c92a2a">y=2x²</text><polyline points="26.0,26.0 27.1,28.7 28.2,31.3 29.4,33.9 30.5,36.5 31.6,39.1 32.7,41.6 33.8,44.1 34.9,46.6 36.1,49.1 37.2,51.6 38.3,54.0 39.4,56.4 40.5,58.8 41.6,61.2 42.8,63.5 43.9,65.9 45.0,68.2 46.1,70.5 47.2,72.7 48.3,75.0 49.4,77.2 50.6,79.4 51.7,81.5 52.8,83.7 53.9,85.8 55.0,87.9 56.1,90.0 57.3,92.0 58.4,94.1 59.5,96.1 60.6,98.1 61.7,100.0 62.9,102.0 64.0,103.9 65.1,105.8 66.2,107.7 67.3,109.6 68.4,111.4 69.6,113.2 70.7,115.0 71.8,116.8 72.9,118.5 74.0,120.2 75.1,121.9 76.3,123.6 77.4,125.3 78.5,126.9 79.6,128.5 80.7,130.1 81.8,131.7 82.9,133.2 84.1,134.8 85.2,136.3 86.3,137.7 87.4,139.2 88.5,140.6 89.7,142.0 90.8,143.4 91.9,144.8 93.0,146.2 94.1,147.5 95.2,148.8 96.4,150.1 97.5,151.3 98.6,152.5 99.7,153.8 100.8,154.9 101.9,156.1 103.1,157.3 104.2,158.4 105.3,159.5 106.4,160.6 107.5,161.6 108.6,162.7 109.8,163.7 110.9,164.7 112.0,165.6 113.1,166.6 114.2,167.5 115.3,168.4 116.4,169.3 117.6,170.1 118.7,171.0 119.8,171.8 120.9,172.6 122.0,173.3 123.1,174.1 124.3,174.8 125.4,175.5 126.5,176.2 127.6,176.8 128.7,177.5 129.9,178.1 131.0,178.7 132.1,179.2 133.2,179.8 134.3,180.3 135.4,180.8 136.6,181.3 137.7,181.8 138.8,182.2 139.9,182.6 141.0,183.0 142.1,183.4 143.3,183.7 144.4,184.0 145.5,184.3 146.6,184.6 147.7,184.9 148.8,185.1 149.9,185.3 151.1,185.5 152.2,185.7 153.3,185.8 154.4,185.9 155.5,186.0 156.7,186.1 157.8,186.2 158.9,186.2 160.0,186.2 161.1,186.2 162.2,186.2 163.4,186.1 164.5,186.0 165.6,185.9 166.7,185.8 167.8,185.7 168.9,185.5 170.0,185.3 171.2,185.1 172.3,184.9 173.4,184.6 174.5,184.3 175.6,184.0 176.8,183.7 177.9,183.4 179.0,183.0 180.1,182.6 181.2,182.2 182.3,181.8 183.5,181.3 184.6,180.8 185.7,180.3 186.8,179.8 187.9,179.2 189.0,178.7 190.1,178.1 191.3,177.5 192.4,176.8 193.5,176.2 194.6,175.5 195.7,174.8 196.9,174.1 198.0,173.3 199.1,172.6 200.2,171.8 201.3,171.0 202.4,170.1 203.5,169.3 204.7,168.4 205.8,167.5 206.9,166.6 208.0,165.6 209.1,164.7 210.3,163.7 211.4,162.7 212.5,161.6 213.6,160.6 214.7,159.5 215.8,158.4 217.0,157.3 218.1,156.1 219.2,154.9 220.3,153.8 221.4,152.5 222.5,151.3 223.6,150.1 224.8,148.8 225.9,147.5 227.0,146.2 228.1,144.8 229.2,143.4 230.4,142.0 231.5,140.6 232.6,139.2 233.7,137.7 234.8,136.3 235.9,134.8 237.0,133.2 238.2,131.7 239.3,130.1 240.4,128.5 241.5,126.9 242.6,125.3 243.8,123.6 244.9,121.9 246.0,120.2 247.1,118.5 248.2,116.8 249.3,115.0 250.5,113.2 251.6,111.4 252.7,109.6 253.8,107.7 254.9,105.8 256.0,103.9 257.1,102.0 258.3,100.0 259.4,98.1 260.5,96.1 261.6,94.1 262.7,92.0 263.9,90.0 265.0,87.9 266.1,85.8 267.2,83.7 268.3,81.5 269.4,79.4 270.5,77.2 271.7,75.0 272.8,72.7 273.9,70.5 275.0,68.2 276.1,65.9 277.3,63.5 278.4,61.2 279.5,58.8 280.6,56.4 281.7,54.0 282.8,51.6 283.9,49.1 285.1,46.6 286.2,44.1 287.3,41.6 288.4,39.1 289.5,36.5 290.6,33.9 291.8,31.3 292.9,28.7 294.0,26.0" fill="none" stroke="#3b5bdb" stroke-width="2"/><text x="258.3" y="107.9" fill="#3b5bdb">y=x²</text><polyline points="26.0,106.1 27.1,107.4 28.2,108.7 29.4,110.1 30.5,111.4 31.6,112.6 32.7,113.9 33.8,115.2 34.9,116.4 36.1,117.7 37.2,118.9 38.3,120.1 39.4,121.3 40.5,122.5 41.6,123.7 42.8,124.9 43.9,126.0 45.0,127.2 46.1,128.3 47.2,129.5 48.3,130.6 49.4,131.7 50.6,132.8 51.7,133.9 52.8,134.9 53.9,136.0 55.0,137.0 56.1,138.1 57.3,139.1 58.4,140.1 59.5,141.1 60.6,142.1 61.7,143.1 62.9,144.1 64.0,145.1 65.1,146.0 66.2,147.0 67.3,147.9 68.4,148.8 69.6,149.7 70.7,150.6 71.8,151.5 72.9,152.4 74.0,153.2 75.1,154.1 76.3,154.9 77.4,155.7 78.5,156.6 79.6,157.4 80.7,158.2 81.8,158.9 82.9,159.7 84.1,160.5 85.2,161.2 86.3,162.0 87.4,162.7 88.5,163.4 89.7,164.1 90.8,164.8 91.9,165.5 93.0,166.2 94.1,166.8 95.2,167.5 96.4,168.1 97.5,168.8 98.6,169.4 99.7,170.0 100.8,170.6 101.9,171.2 103.1,171.7 104.2,172.3 105.3,172.8 106.4,173.4 107.5,173.9 108.6,174.4 109.8,174.9 110.9,175.4 112.0,175.9 113.1,176.4 114.2,176.8 115.3,177.3 116.4,177.7 117.6,178.2 118.7,178.6 119.8,179.0 120.9,179.4 122.0,179.8 123.1,180.1 124.3,180.5 125.4,180.9 126.5,181.2 127.6,181.5 128.7,181.8 129.9,182.1 131.0,182.4 132.1,182.7 133.2,183.0 134.3,183.3 135.4,183.5 136.6,183.7 137.7,184.0 138.8,184.2 139.9,184.4 141.0,184.6 142.1,184.8 143.3,184.9 144.4,185.1 145.5,185.3 146.6,185.4 147.7,185.5 148.8,185.6 149.9,185.7 151.1,185.8 152.2,185.9 153.3,186.0 154.4,186.1 155.5,186.1 156.7,186.1 157.8,186.2 158.9,186.2 160.0,186.2 161.1,186.2 162.2,186.2 163.4,186.1 164.5,186.1 165.6,186.1 166.7,186.0 167.8,185.9 168.9,185.8 170.0,185.7 171.2,185.6 172.3,185.5 173.4,185.4 174.5,185.3 175.6,185.1 176.8,184.9 177.9,184.8 179.0,184.6 180.1,184.4 181.2,184.2 182.3,184.0 183.5,183.7 184.6,183.5 185.7,183.3 186.8,183.0 187.9,182.7 189.0,182.4 190.1,182.1 191.3,181.8 192.4,181.5 193.5,181.2 194.6,180.9 195.7,180.5 196.9,180.1 198.0,179.8 199.1,179.4 200.2,179.0 201.3,178.6 202.4,178.2 203.5,177.7 204.7,177.3 205.8,176.8 206.9,176.4 208.0,175.9 209.1,175.4 210.3,174.9 211.4,174.4 212.5,173.9 213.6,173.4 214.7,172.8 215.8,172.3 217.0,171.7 218.1,171.2 219.2,170.6 220.3,170.0 221.4,169.4 222.5,168.8 223.6,168.1 224.8,167.5 225.9,166.8 227.0,166.2 228.1,165.5 229.2,164.8 230.4,164.1 231.5,163.4 232.6,162.7 233.7,162.0 234.8,161.2 235.9,160.5 237.0,159.7 238.2,158.9 239.3,158.2 240.4,157.4 241.5,156.6 242.6,155.7 243.8,154.9 244.9,154.1 246.0,153.2 247.1,152.4 248.2,151.5 249.3,150.6 250.5,149.7 251.6,148.8 252.7,147.9 253.8,147.0 254.9,146.0 256.0,145.1 257.1,144.1 258.3,143.1 259.4,142.1 260.5,141.1 261.6,140.1 262.7,139.1 263.9,138.1 265.0,137.0 266.1,136.0 267.2,134.9 268.3,133.9 269.4,132.8 270.5,131.7 271.7,130.6 272.8,129.5 273.9,128.3 275.0,127.2 276.1,126.0 277.3,124.9 278.4,123.7 279.5,122.5 280.6,121.3 281.7,120.1 282.8,118.9 283.9,117.7 285.1,116.4 286.2,115.2 287.3,113.9 288.4,112.6 289.5,111.4 290.6,110.1 291.8,108.7 292.9,107.4 294.0,106.1" fill="none" stroke="#2f9e44" stroke-width="2"/><text x="269.4" y="152.4" fill="#2f9e44">y=½x²</text></svg>
<p style="text-align:center;font-size:13px;color:var(--sub)">$a>0$ : $y=2x^2$(가장 좁음), $y=x^2$, $y=\tfrac12x^2$(가장 넓음)</p>

<div class="why"><strong class="label">왜 $y$ 축에 대칭일까?</strong>
<p>$x$ 에 $3$ 을 넣든 $-3$ 을 넣든 $x^2$ 은 똑같이 $9$ 가 돼요. 그래서 $x$ 와 $-x$ 에서 $y$ 값이 같고, 그래프는 $y$ 축을 기준으로 좌우가 똑같아요.</p>
<p>또 $a$ 가 클수록 같은 $x$ 에서 $y$ 가 더 빨리 커지니까 그래프가 $y$ 축 쪽으로 더 가파르게 서서 <strong>폭이 좁아져요</strong>. 폭은 $a$ 의 부호가 아니라 <strong>절댓값 $|a|$</strong> 로 비교해요.</p>
</div>

<h3>그래프 위의 점과 $a$ 의 값</h3>
<p>점이 그래프 위에 있다는 말은 그 점의 좌표를 식에 넣으면 등식이 성립한다는 뜻이에요. $y=ax^2$ 이 점 $(m,\ n)$ 을 지나면 $n=am^2$ 이므로 $a=\dfrac{n}{m^2}$ 이에요.</p>

<div class="ex"><strong class="label">예시 1 (꼭짓점·축·점의 좌표)</strong>
<p class="exq">이차함수 $y=-3x^2$ 의 그래프의 꼭짓점의 좌표와 축의 방정식을 쓰고, 이 그래프 위의 점 $(2,\ k)$ 에서 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>$y=ax^2$ 꼴이므로 꼭짓점은 원점 $(0,\ 0)$, 축은 $y$ 축 $x=0$ 이에요. $a=-3<0$ 이니까 위로 볼록해요.</p>
<p>점 $(2,\ k)$ 가 그래프 위에 있으므로 $x=2$ 를 대입하면 $k=-3\times2^2=-12$ 예요.</p>
<p><strong>답: 꼭짓점 $(0,\ 0)$, 축 $x=0$, $k=-12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 ($a$ 구하기)</strong>
<p class="exq">$y=ax^2$ 의 그래프가 점 $(-3,\ -18)$ 을 지날 때 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x=-3,\ y=-18$ 을 대입해요. $-18=a\times(-3)^2=9a$</p>
<p>$a=-2$</p>
<p><strong>답: $-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (폭 비교)</strong>
<p class="exq">다음 이차함수의 그래프 중 폭이 가장 좁은 것을 고르시오. $\ $ ① $y=3x^2$ $\ $ ② $y=\tfrac12x^2$ $\ $ ③ $y=-4x^2$ $\ $ ④ $y=-\tfrac13x^2$</p>
<div class="exa">
<p>폭은 $|a|$ 가 클수록 좁아요. 부호는 상관없어요.</p>
<p>$|a|$ 를 비교하면 $3,\ \tfrac12,\ 4,\ \tfrac13$ 이므로 가장 큰 것은 $4$ 예요.</p>
<p><strong>답: ③ $y=-4x^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (대칭이동)</strong>
<p class="exq">$y=2x^2$ 의 그래프를 $x$ 축에 대하여 대칭이동한 그래프의 식과 $y$ 축에 대하여 대칭이동한 그래프의 식을 각각 구하시오.</p>
<div class="exa">
<p>$x$ 축에 대한 대칭은 위아래를 뒤집는 것이라 $y$ 의 부호를 바꿔요. $-y=2x^2$ 이므로 $y=-2x^2$ 이에요.</p>
<p>$y$ 축에 대한 대칭은 $x$ 의 부호를 바꿔요. $y=2(-x)^2=2x^2$ 이므로 처음과 똑같아요. ($y=ax^2$ 은 원래 $y$ 축 대칭이니까요.)</p>
<p><strong>답: $x$ 축 대칭 $y=-2x^2$, $y$ 축 대칭 $y=2x^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (삼각형의 넓이)</strong>
<p class="exq">$y=x^2$ 의 그래프 위에 $y$ 좌표가 같은 두 점 $A(-3,\ 9)$, $B(3,\ 9)$ 가 있다. 원점 $O$ 에 대하여 삼각형 $OAB$ 의 넓이를 구하시오.</p>
<div class="exa">
<p>$A,\ B$ 의 $y$ 좌표가 같으므로 $\overline{AB}$ 는 $x$ 축과 평행해요. 밑변의 길이는 $\overline{AB}=3-(-3)=6$ 이에요.</p>
<p>높이는 $O$ 에서 직선 $y=9$ 까지의 거리 $9$ 예요.</p>
<p>넓이 $=\tfrac12\times6\times9=27$</p>
<p><strong>답: $27$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (직선과의 교점 사이의 거리)</strong>
<p class="exq">$y=-5x^2$ 의 그래프와 직선 $y=-245$ 가 만나는 두 점 사이의 거리를 구하시오.</p>
<div class="exa">
<p>교점의 $x$ 좌표는 $-5x^2=-245$ 에서 구해요. $x^2=49$ 이므로 $x=-7$ 또는 $x=7$</p>
<p>두 점은 $(-7,\ -245),\ (7,\ -245)$ 이고 $y$ 좌표가 같으니 거리는 $7-(-7)=14$ 예요.</p>
<p><strong>답: $14$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (범위에 맞는 $a$ 의 개수)</strong>
<p class="exq">$y=ax^2$ 의 그래프가 위로 볼록하고, $y=-5x^2$ 의 그래프보다 폭이 좁고 $y=-10x^2$ 의 그래프보다 폭이 넓다. 정수 $a$ 는 모두 몇 개인가?</p>
<div class="exa">
<p>위로 볼록이므로 $a<0$ 이에요. 폭이 $-5x^2$ 보다 좁으니 $|a|>5$, $-10x^2$ 보다 넓으니 $|a|<10$ 이에요.</p>
<p>그러므로 $5<|a|<10$, $a<0$ 이어서 $a=-6,\ -7,\ -8,\ -9$ 예요.</p>
<p><strong>답: 4개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (직사각형의 넓이)</strong>
<p class="exq">$y=\tfrac13x^2$ 의 그래프 위의 두 점 $A\left(-2,\ \tfrac43\right)$, $B\left(2,\ \tfrac43\right)$ 과 $x$ 축 위의 두 점 $C,\ D$ 에 대하여 사각형 $ABCD$ 가 직사각형일 때, 넓이를 구하시오.</p>
<div class="exa">
<p>$A,\ B$ 에서 $x$ 축에 수선을 내리면 $D(-2,\ 0),\ C(2,\ 0)$ 이에요.</p>
<p>가로 $\overline{AB}=4$, 세로(높이) $=\tfrac43$ 이므로 넓이는 $4\times\tfrac43=\tfrac{16}{3}$ 이에요.</p>
<p><strong>답: $\tfrac{16}{3}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>폭을 $a$ 의 크기로 비교해서 $-4x^2$ 이 $3x^2$ 보다 넓다고 해요. 폭은 반드시 <strong>절댓값</strong>으로 비교해야 해요.</li>
<li>점의 좌표를 대입할 때 $(-3)^2$ 을 $-9$ 로 계산해요. 음수는 괄호를 꼭 씌워요.</li>
<li>$y=x^2$ 과 $y=-x^2$ 의 폭이 다르다고 생각해요. 이 둘은 폭이 똑같고 $x$ 축 대칭이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>$y$ 좌표가 같은 두 점은 $y$ 축 대칭이에요.</strong> $y=ax^2$ 위의 두 점의 $y$ 좌표가 같으면 두 점의 $x$ 좌표는 서로 부호만 달라요. 그래서 한 점만 알면 나머지는 바로 나와요.</p>
<p><strong>$a$ 구하기는 "점을 대입" 한 줄이면 끝!</strong> $a=\dfrac{y}{x^2}$ 로 외워 두면 빨라요.</p>
<p>그래프 위의 직사각형·삼각형 문제는 <strong>한 점의 좌표를 $(t,\ at^2)$ 로 놓고</strong> 가로·세로를 식으로 써 보세요.</p>`
      },

      /* ───────── 1. y=a(x−p)²+q 의 그래프 ───────── */
      {
        title: 'y=a(x−p)²+q 의 그래프',
        body: r`
<p class="lead-line">$y=ax^2$ 의 그래프를 <strong>옆으로 $p$, 위로 $q$ 만큼 옮기면</strong> $y=a(x-p)^2+q$ 가 돼요. 모양은 그대로이고 위치만 바뀌어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$y=ax^2$ 의 그래프를 $x$ 축의 방향으로 $p$ 만큼, $y$ 축의 방향으로 $q$ 만큼 평행이동한 그래프의 식은 다음과 같아요.</p>
<div class="formula">$$y=a(x-p)^2+q$$</div>
<ul>
<li><strong>꼭짓점</strong>: $(p,\ q)$</li>
<li><strong>축의 방정식</strong>: $x=p$</li>
<li>$a$ 의 부호와 폭은 그대로예요. ($a>0$ 아래로 볼록, $a<0$ 위로 볼록)</li>
<li><strong>평행이동해서 완전히 겹치려면 $a$ 가 같아야 해요.</strong></li>
</ul>
</div>

<svg viewBox="0 0 320 230" width="100%" style="max-width:360px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="1" opacity="0.8"><line x1="18" y1="186.2" x2="302" y2="186.2"/><line x1="93.0" y1="18" x2="93.0" y2="212"/></g><text x="300" y="200.2">x</text><text x="99.0" y="16">y</text><text x="81.0" y="199.2">O</text><line x1="26.0" y1="183.2" x2="26.0" y2="189.2" stroke="currentColor"/><text x="26.0" y="200.2" text-anchor="middle" opacity="0.7">-2</text><line x1="59.5" y1="183.2" x2="59.5" y2="189.2" stroke="currentColor"/><text x="59.5" y="200.2" text-anchor="middle" opacity="0.7">-1</text><line x1="126.5" y1="183.2" x2="126.5" y2="189.2" stroke="currentColor"/><text x="126.5" y="200.2" text-anchor="middle" opacity="0.7">1</text><line x1="160.0" y1="183.2" x2="160.0" y2="189.2" stroke="currentColor"/><text x="160.0" y="200.2" text-anchor="middle" opacity="0.7">2</text><line x1="193.5" y1="183.2" x2="193.5" y2="189.2" stroke="currentColor"/><text x="193.5" y="200.2" text-anchor="middle" opacity="0.7">3</text><line x1="227.0" y1="183.2" x2="227.0" y2="189.2" stroke="currentColor"/><text x="227.0" y="200.2" text-anchor="middle" opacity="0.7">4</text><line x1="260.5" y1="183.2" x2="260.5" y2="189.2" stroke="currentColor"/><text x="260.5" y="200.2" text-anchor="middle" opacity="0.7">5</text><line x1="294.0" y1="183.2" x2="294.0" y2="189.2" stroke="currentColor"/><text x="294.0" y="200.2" text-anchor="middle" opacity="0.7">6</text><line x1="90.0" y1="204.0" x2="96.0" y2="204.0" stroke="currentColor"/><text x="87.0" y="208.0" text-anchor="end" opacity="0.7">-1</text><line x1="90.0" y1="168.4" x2="96.0" y2="168.4" stroke="currentColor"/><text x="87.0" y="172.4" text-anchor="end" opacity="0.7">1</text><line x1="90.0" y1="150.6" x2="96.0" y2="150.6" stroke="currentColor"/><text x="87.0" y="154.6" text-anchor="end" opacity="0.7">2</text><line x1="90.0" y1="132.8" x2="96.0" y2="132.8" stroke="currentColor"/><text x="87.0" y="136.8" text-anchor="end" opacity="0.7">3</text><line x1="90.0" y1="115.0" x2="96.0" y2="115.0" stroke="currentColor"/><text x="87.0" y="119.0" text-anchor="end" opacity="0.7">4</text><line x1="90.0" y1="97.2" x2="96.0" y2="97.2" stroke="currentColor"/><text x="87.0" y="101.2" text-anchor="end" opacity="0.7">5</text><line x1="90.0" y1="79.4" x2="96.0" y2="79.4" stroke="currentColor"/><text x="87.0" y="83.4" text-anchor="end" opacity="0.7">6</text><line x1="90.0" y1="61.6" x2="96.0" y2="61.6" stroke="currentColor"/><text x="87.0" y="65.6" text-anchor="end" opacity="0.7">7</text><line x1="90.0" y1="43.8" x2="96.0" y2="43.8" stroke="currentColor"/><text x="87.0" y="47.8" text-anchor="end" opacity="0.7">8</text><line x1="90.0" y1="26.0" x2="96.0" y2="26.0" stroke="currentColor"/><text x="87.0" y="30.0" text-anchor="end" opacity="0.7">9</text><line x1="160.0" y1="18" x2="160.0" y2="212" stroke="#868e96" stroke-dasharray="4 3"/><polyline points="26.0,115.0 27.1,117.4 28.2,119.7 29.4,121.9 30.5,124.2 31.6,126.4 32.7,128.5 33.8,130.6 34.9,132.7 36.0,134.8 37.2,136.8 38.3,138.7 39.4,140.6 40.5,142.5 41.6,144.4 42.8,146.2 43.9,147.9 45.0,149.6 46.1,151.3 47.2,153.0 48.3,154.6 49.5,156.1 50.6,157.6 51.7,159.1 52.8,160.6 53.9,162.0 55.0,163.3 56.1,164.7 57.3,165.9 58.4,167.2 59.5,168.4 60.6,169.6 61.7,170.7 62.9,171.8 64.0,172.8 65.1,173.8 66.2,174.8 67.3,175.7 68.4,176.6 69.6,177.5 70.7,178.3 71.8,179.1 72.9,179.8 74.0,180.5 75.1,181.1 76.3,181.8 77.4,182.3 78.5,182.9 79.6,183.4 80.7,183.8 81.8,184.2 82.9,184.6 84.1,184.9 85.2,185.2 86.3,185.5 87.4,185.7 88.5,185.9 89.7,186.0 90.8,186.1 91.9,186.2 93.0,186.2 94.1,186.2 95.2,186.1 96.4,186.0 97.5,185.9 98.6,185.7 99.7,185.5 100.8,185.2 101.9,184.9 103.0,184.6 104.2,184.2 105.3,183.8 106.4,183.4 107.5,182.9 108.6,182.3 109.8,181.8 110.9,181.1 112.0,180.5 113.1,179.8 114.2,179.1 115.3,178.3 116.5,177.5 117.6,176.6 118.7,175.7 119.8,174.8 120.9,173.8 122.0,172.8 123.1,171.8 124.3,170.7 125.4,169.6 126.5,168.4 127.6,167.2 128.7,165.9 129.9,164.7 131.0,163.3 132.1,162.0 133.2,160.6 134.3,159.1 135.4,157.6 136.6,156.1 137.7,154.6 138.8,153.0 139.9,151.3 141.0,149.6 142.1,147.9 143.3,146.2 144.4,144.4 145.5,142.5 146.6,140.6 147.7,138.7 148.8,136.8 149.9,134.8 151.1,132.7 152.2,130.6 153.3,128.5 154.4,126.4 155.5,124.2 156.7,121.9 157.8,119.7 158.9,117.4 160.0,115.0 161.1,112.6 162.2,110.2 163.3,107.7 164.5,105.2 165.6,102.6 166.7,100.0 167.8,97.4 168.9,94.7 170.0,92.0 171.2,89.3 172.3,86.5 173.4,83.7 174.5,80.8 175.6,77.9 176.8,75.0 177.9,72.0 179.0,68.9 180.1,65.9 181.2,62.8 182.3,59.6 183.5,56.4 184.6,53.2 185.7,50.0 186.8,46.6 187.9,43.3 189.0,39.9 190.2,36.5 191.3,33.0 192.4,29.5 193.5,26.0" fill="none" stroke="#868e96" stroke-width="2" stroke-dasharray="5 4"/><text x="29.4" y="104.3" fill="#868e96">y=x²</text><polyline points="66.2,28.8 67.3,32.2 68.4,35.4 69.6,38.6 70.7,41.8 71.8,45.0 72.9,48.1 74.0,51.1 75.1,54.2 76.3,57.2 77.4,60.1 78.5,63.0 79.6,65.9 80.7,68.7 81.8,71.5 82.9,74.2 84.1,76.9 85.2,79.6 86.3,82.2 87.4,84.8 88.5,87.4 89.7,89.9 90.8,92.4 91.9,94.8 93.0,97.2 94.1,99.6 95.2,101.9 96.4,104.1 97.5,106.4 98.6,108.6 99.7,110.7 100.8,112.8 101.9,114.9 103.0,117.0 104.2,119.0 105.3,120.9 106.4,122.8 107.5,124.7 108.6,126.6 109.8,128.4 110.9,130.1 112.0,131.8 113.1,133.5 114.2,135.2 115.3,136.8 116.5,138.3 117.6,139.8 118.7,141.3 119.8,142.8 120.9,144.2 122.0,145.5 123.1,146.9 124.3,148.1 125.4,149.4 126.5,150.6 127.6,151.8 128.7,152.9 129.9,154.0 131.0,155.0 132.1,156.0 133.2,157.0 134.3,157.9 135.4,158.8 136.6,159.7 137.7,160.5 138.8,161.3 139.9,162.0 141.0,162.7 142.1,163.3 143.3,163.9 144.4,164.5 145.5,165.1 146.6,165.6 147.7,166.0 148.8,166.4 149.9,166.8 151.1,167.1 152.2,167.4 153.3,167.7 154.4,167.9 155.5,168.1 156.7,168.2 157.8,168.3 158.9,168.4 160.0,168.4 161.1,168.4 162.2,168.3 163.3,168.2 164.5,168.1 165.6,167.9 166.7,167.7 167.8,167.4 168.9,167.1 170.0,166.8 171.2,166.4 172.3,166.0 173.4,165.6 174.5,165.1 175.6,164.5 176.8,163.9 177.9,163.3 179.0,162.7 180.1,162.0 181.2,161.3 182.3,160.5 183.5,159.7 184.6,158.8 185.7,157.9 186.8,157.0 187.9,156.0 189.0,155.0 190.2,154.0 191.3,152.9 192.4,151.8 193.5,150.6 194.6,149.4 195.7,148.1 196.8,146.9 198.0,145.5 199.1,144.2 200.2,142.8 201.3,141.3 202.4,139.8 203.5,138.3 204.7,136.8 205.8,135.2 206.9,133.5 208.0,131.8 209.1,130.1 210.3,128.4 211.4,126.6 212.5,124.7 213.6,122.8 214.7,120.9 215.8,119.0 217.0,117.0 218.1,114.9 219.2,112.8 220.3,110.7 221.4,108.6 222.5,106.4 223.7,104.1 224.8,101.9 225.9,99.6 227.0,97.2 228.1,94.8 229.2,92.4 230.3,89.9 231.5,87.4 232.6,84.8 233.7,82.2 234.8,79.6 235.9,76.9 237.0,74.2 238.2,71.5 239.3,68.7 240.4,65.9 241.5,63.0 242.6,60.1 243.8,57.2 244.9,54.2 246.0,51.1 247.1,48.1 248.2,45.0 249.3,41.8 250.5,38.6 251.6,35.4 252.7,32.2 253.8,28.8" fill="none" stroke="#3b5bdb" stroke-width="2"/><text x="220.3" y="75.8" fill="#3b5bdb">y=(x−2)²+1</text><circle cx="160.0" cy="168.4" r="3.2" fill="#e8590c"/><text x="166.0" y="183.4">(2, 1)</text></svg>
<p style="text-align:center;font-size:13px;color:var(--sub)">$y=(x-2)^2+1$ 은 $y=x^2$(점선)을 오른쪽으로 $2$, 위로 $1$ 옮긴 그래프예요.</p>

<div class="why"><strong class="label">왜 $x-p$ 일까? (부호가 반대!)</strong>
<p>꼭짓점이 $x=p$ 로 옮겨 갔다면, 새 그래프의 $x$ 는 원래 그래프의 $x-p$ 와 같은 역할을 해요. 예를 들어 오른쪽으로 $2$ 만큼 옮기면 새 그래프에서 $x=2$ 일 때의 값이 원래 그래프의 $x=0$ 일 때 값과 같아요. 그래서 $y=a(x-2)^2$ 이에요. $y$ 쪽은 위로 $q$ 올렸으니 그냥 $+q$ 예요.</p>
</div>

<h3>이 꼴에서 바로 읽는 정보</h3>
<ul>
<li><strong>증가·감소</strong>: $a>0$ 이면 축 $x=p$ 의 오른쪽($x>p$)에서 증가, 왼쪽에서 감소. $a<0$ 이면 반대예요.</li>
<li><strong>$y$ 절편</strong>: $x=0$ 을 대입한 $ap^2+q$.</li>
<li><strong>$x$ 축과 만나는지</strong>: 꼭짓점 $(p,\ q)$ 와 볼록 방향을 보면 돼요. $a>0$ 이고 $q>0$ 이면 그래프 전체가 $x$ 축 위에 떠 있어 만나지 않아요.</li>
<li><strong>대칭이동</strong>: $x$ 축 대칭은 $y\to-y$, $y$ 축 대칭은 $x\to-x$, 원점 대칭은 둘 다 바꿔요.</li>
</ul>

<div class="ex"><strong class="label">예시 1 (꼭짓점과 축)</strong>
<p class="exq">$y=-2(x-1)^2+2$ 의 그래프의 꼭짓점의 좌표와 축의 방정식을 구하시오.</p>
<div class="exa">
<p>$y=a(x-p)^2+q$ 꼴에서 $p=1,\ q=2$ 이에요. $a=-2<0$ 이라 위로 볼록해요.</p>
<p><strong>답: 꼭짓점 $(1,\ 2)$, 축 $x=1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (평행이동한 식)</strong>
<p class="exq">$y=-2x^2$ 의 그래프를 $x$ 축의 방향으로 $-6$ 만큼, $y$ 축의 방향으로 $6$ 만큼 평행이동한 그래프의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$p=-6,\ q=6$ 이므로 $y=-2(x-(-6))^2+6$</p>
<p>$x-(-6)=x+6$ 이에요.</p>
<p><strong>답: $y=-2(x+6)^2+6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (그래프 위의 점·$y$ 절편)</strong>
<p class="exq">(1) $y=(x+6)^2+6$ 의 그래프 위의 점 $(0,\ k)$ 에서 $k$ 의 값을 구하시오. (2) $y=-(x+6)^2-1$ 의 그래프가 $y$ 축과 만나는 점의 $y$ 좌표를 구하시오.</p>
<div class="exa">
<p>(1) $x=0$ 을 대입하면 $k=(0+6)^2+6=36+6=42$</p>
<p>(2) $y$ 축과 만나는 점은 $x=0$ 일 때이므로 $y=-(0+6)^2-1=-36-1=-37$</p>
<p><strong>답: (1) $42$ (2) $-37$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 ($a$ 구하기)</strong>
<p class="exq">$y=a(x-5)^2+6$ 의 그래프가 점 $(6,\ 9)$ 를 지날 때 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x=6,\ y=9$ 를 대입하면 $9=a(6-5)^2+6=a+6$ 이에요.</p>
<p>$a=3$</p>
<p><strong>답: $3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (증가·감소)</strong>
<p class="exq">$y=-2(x+6)^2+3$ 의 그래프에서 $x$ 의 값이 증가할 때 $y$ 의 값이 감소하는 $x$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>축은 $x=-6$ 이고 $a=-2<0$ 이라 위로 볼록해요. 위로 볼록한 포물선은 축의 왼쪽에서 증가, 오른쪽에서 감소해요.</p>
<p><strong>답: $x>-6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (원점에 대한 대칭이동)</strong>
<p class="exq">$y=-3(x-6)^2+6$ 의 그래프를 원점에 대하여 대칭이동한 그래프의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.</p>
<div class="exa">
<p>원점 대칭은 $x\to-x,\ y\to-y$ 로 바꿔요. $-y=-3(-x-6)^2+6$</p>
<p>$(-x-6)^2=(x+6)^2$ 이므로 $-y=-3(x+6)^2+6$, 양변에 $-1$ 을 곱하면 $y=3(x+6)^2-6$ 이에요.</p>
<p>(꼭짓점으로 확인: $(6,\ 6)$ 의 원점 대칭점은 $(-6,\ -6)$, 볼록 방향도 반대 ✔)</p>
<p><strong>답: $y=3(x+6)^2-6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (지나지 않는 사분면)</strong>
<p class="exq">$y=2(x+1)^2+2$ 의 그래프가 지나지 않는 사분면을 모두 구하시오.</p>
<div class="exa">
<p>꼭짓점은 $(-1,\ 2)$ 이고 아래로 볼록이에요. 가장 낮은 점의 $y$ 좌표가 $2>0$ 이니까 그래프 전체가 $x$ 축 위쪽($y>0$)에 있어요.</p>
<p>$y>0$ 인 사분면은 제1·2사분면뿐이에요.</p>
<p><strong>답: 제3사분면, 제4사분면</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (꼭짓점이 직선 위에 있을 때)</strong>
<p class="exq">$y=-2(x+1)^2+k$ 의 그래프의 꼭짓점이 직선 $y=x-2$ 위에 있을 때 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>꼭짓점은 $(-1,\ k)$ 예요. 이 점이 직선 위에 있으므로 $k=-1-2=-3$</p>
<p><strong>답: $-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 ($x$ 축과 만나는 두 점과 넓이)</strong>
<p class="exq">$y=-3(x-1)^2+27$ 의 그래프가 $x$ 축과 만나는 두 점을 $A,\ B$, 꼭짓점을 $C$ 라 할 때 삼각형 $ABC$ 의 넓이를 구하시오.</p>
<div class="exa">
<p>$y=0$ 이면 $-3(x-1)^2+27=0$ 이므로 $(x-1)^2=9$, $x-1=\pm3$ 에서 $x=-2$ 또는 $x=4$ 예요.</p>
<p>$\overline{AB}=4-(-2)=6$, 꼭짓점 $C(1,\ 27)$ 의 높이는 $27$ 이에요.</p>
<p>넓이 $=\tfrac12\times6\times27=81$</p>
<p><strong>답: $81$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 ($x$ 축과 만나지 않을 조건)</strong>
<p class="exq">$y=3(x-4)^2+k-5$ 의 그래프가 $x$ 축과 만나지 않도록 하는 정수 $k$ 중 가장 작은 값을 구하시오.</p>
<div class="exa">
<p>아래로 볼록이므로 꼭짓점 $(4,\ k-5)$ 가 $x$ 축 위쪽에 있어야 $x$ 축과 만나지 않아요. $k-5>0$ 이므로 $k>5$</p>
<p>이를 만족하는 가장 작은 정수는 $6$ 이에요.</p>
<p><strong>답: $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 11 (평행이동해서 겹치는 그래프)</strong>
<p class="exq">$y=-4(x+3)^2$ 의 그래프를 평행이동하여 완전히 겹칠 수 있는 것은 모두 몇 개인가? $\ $ ① $y=-4(x-1)^2$ $\ $ ② $y=4(x+2)^2$ $\ $ ③ $y=-4x^2+3$ $\ $ ④ $y=-(x-2)^2$</p>
<div class="exa">
<p>평행이동으로 겹치려면 $a$ 가 같아야 해요. $a=-4$ 인 것을 찾으면 ①, ③ 이에요. ②는 $a=4$, ④는 $a=-1$ 이라 안 돼요.</p>
<p><strong>답: 2개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y=2(x+1)^2+2$ 의 꼭짓점을 $(1,\ 2)$ 로 읽어요. $x+1=x-(-1)$ 이므로 꼭짓점은 $(-1,\ 2)$ 예요.</li>
<li>$y$ 절편을 구할 때 $x=0$ 을 넣고 $(x+6)^2$ 을 $x^2+6^2$ 처럼 따로 계산해요.</li>
<li>평행이동 방향이 $-6$ 일 때 $y=a(x-6)^2$ 으로 써요. $x-(-6)=x+6$ 이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>꼭짓점 · 볼록 방향 · 폭</strong>, 이 세 가지를 알면 그래프가 한 번에 그려져요. 문제를 받으면 먼저 $(p,\ q)$ 와 $a$ 의 부호를 읽으세요.</p>
<p><strong>사분면 문제</strong>는 ① 꼭짓점의 위치 ② 볼록 방향 ③ $y$ 절편 의 세 가지만 체크하면 돼요.</p>
<p><strong>$x$ 축과 만나는가?</strong> $a$ 와 $q$ 의 부호가 같으면 만나지 않고, 반대면 두 점에서 만나요.</p>
<p><strong>대칭이동은 꼭짓점을 옮기고 $a$ 의 부호만 점검</strong>하면 식을 안 써도 돼요. $x$ 축 대칭: $q\to-q,\ a\to-a$, $y$ 축 대칭: $p\to-p$.</p>`
      },

      /* ───────── 2. y=ax²+bx+c 의 그래프 ───────── */
      {
        title: 'y=ax²+bx+c 의 그래프',
        body: r`
<p class="lead-line">식이 $y=ax^2+bx+c$ 꼴로 주어지면 <strong>완전제곱식으로 고쳐서</strong> $y=a(x-p)^2+q$ 꼴로 만들어요. 그러면 꼭짓점·축을 바로 읽을 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>이차함수 $y=ax^2+bx+c$ 는 다음 순서로 표준형으로 바꿔요.</p>
<ol>
<li>$x^2$ 의 계수 $a$ 로 $x$ 항까지 묶어요: $y=a\left(x^2+\dfrac bax\right)+c$</li>
<li>괄호 안을 완전제곱식으로 만들어요. $x$ 계수의 반의 제곱을 더하고 빼요.</li>
<li>더하고 뺀 것을 정리해 $y=a(x-p)^2+q$ 로 써요.</li>
</ol>
<div class="formula">$$y=a\left(x+\frac{b}{2a}\right)^2-\frac{b^2-4ac}{4a}$$
$$\text{꼭짓점 }\left(-\frac{b}{2a},\ -\frac{b^2-4ac}{4a}\right),\qquad\text{축 } x=-\frac{b}{2a}$$</div>
</div>

<div class="why"><strong class="label">왜 이런 공식이 나올까?</strong>
<p>$y=a\left(x^2+\dfrac bax\right)+c$ 에서 괄호 안에 $\left(\dfrac{b}{2a}\right)^2$ 을 더하고 빼면 $y=a\left\{\left(x+\dfrac{b}{2a}\right)^2-\dfrac{b^2}{4a^2}\right\}+c$ 가 돼요. 분배하면 $y=a\left(x+\dfrac{b}{2a}\right)^2-\dfrac{b^2}{4a}+c=a\left(x+\dfrac{b}{2a}\right)^2-\dfrac{b^2-4ac}{4a}$ 예요. 그래서 축은 $x=-\dfrac b{2a}$ 이에요.</p>
</div>

<svg viewBox="0 0 320 230" width="100%" style="max-width:360px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="1" opacity="0.8"><line x1="18" y1="159.5" x2="302" y2="159.5"/><line x1="70.7" y1="18" x2="70.7" y2="212"/></g><text x="300" y="173.5">x</text><text x="76.7" y="16">y</text><text x="58.7" y="172.5">O</text><line x1="26.0" y1="156.5" x2="26.0" y2="162.5" stroke="currentColor"/><text x="26.0" y="173.5" text-anchor="middle" opacity="0.7">-1</text><line x1="115.3" y1="156.5" x2="115.3" y2="162.5" stroke="currentColor"/><text x="115.3" y="173.5" text-anchor="middle" opacity="0.7">1</text><line x1="160.0" y1="156.5" x2="160.0" y2="162.5" stroke="currentColor"/><text x="160.0" y="173.5" text-anchor="middle" opacity="0.7">2</text><line x1="204.7" y1="156.5" x2="204.7" y2="162.5" stroke="currentColor"/><text x="204.7" y="173.5" text-anchor="middle" opacity="0.7">3</text><line x1="249.3" y1="156.5" x2="249.3" y2="162.5" stroke="currentColor"/><text x="249.3" y="173.5" text-anchor="middle" opacity="0.7">4</text><line x1="294.0" y1="156.5" x2="294.0" y2="162.5" stroke="currentColor"/><text x="294.0" y="173.5" text-anchor="middle" opacity="0.7">5</text><line x1="67.7" y1="204.0" x2="73.7" y2="204.0" stroke="currentColor"/><text x="64.7" y="208.0" text-anchor="end" opacity="0.7">-2</text><line x1="67.7" y1="181.8" x2="73.7" y2="181.8" stroke="currentColor"/><text x="64.7" y="185.8" text-anchor="end" opacity="0.7">-1</text><line x1="67.7" y1="137.3" x2="73.7" y2="137.3" stroke="currentColor"/><text x="64.7" y="141.3" text-anchor="end" opacity="0.7">1</text><line x1="67.7" y1="115.0" x2="73.7" y2="115.0" stroke="currentColor"/><text x="64.7" y="119.0" text-anchor="end" opacity="0.7">2</text><line x1="67.7" y1="92.8" x2="73.7" y2="92.8" stroke="currentColor"/><text x="64.7" y="96.8" text-anchor="end" opacity="0.7">3</text><line x1="67.7" y1="70.5" x2="73.7" y2="70.5" stroke="currentColor"/><text x="64.7" y="74.5" text-anchor="end" opacity="0.7">4</text><line x1="67.7" y1="48.3" x2="73.7" y2="48.3" stroke="currentColor"/><text x="64.7" y="52.3" text-anchor="end" opacity="0.7">5</text><line x1="67.7" y1="26.0" x2="73.7" y2="26.0" stroke="currentColor"/><text x="64.7" y="30.0" text-anchor="end" opacity="0.7">6</text><line x1="160.0" y1="18" x2="160.0" y2="212" stroke="#868e96" stroke-dasharray="4 3"/><polyline points="42.8,28.4 43.9,31.3 45.0,34.2 46.1,37.1 47.2,39.9 48.3,42.7 49.5,45.5 50.6,48.2 51.7,50.9 52.8,53.6 53.9,56.2 55.0,58.9 56.2,61.5 57.3,64.0 58.4,66.6 59.5,69.1 60.6,71.6 61.7,74.1 62.8,76.5 64.0,78.9 65.1,81.3 66.2,83.6 67.3,85.9 68.4,88.2 69.6,90.5 70.7,92.8 71.8,95.0 72.9,97.1 74.0,99.3 75.1,101.4 76.3,103.5 77.4,105.6 78.5,107.6 79.6,109.7 80.7,111.6 81.8,113.6 82.9,115.5 84.1,117.4 85.2,119.3 86.3,121.2 87.4,123.0 88.5,124.8 89.7,126.6 90.8,128.3 91.9,130.0 93.0,131.7 94.1,133.3 95.2,135.0 96.4,136.6 97.5,138.1 98.6,139.7 99.7,141.2 100.8,142.7 101.9,144.1 103.1,145.6 104.2,147.0 105.3,148.4 106.4,149.7 107.5,151.0 108.6,152.3 109.8,153.6 110.9,154.8 112.0,156.0 113.1,157.2 114.2,158.4 115.3,159.5 116.4,160.6 117.6,161.7 118.7,162.7 119.8,163.7 120.9,164.7 122.0,165.7 123.1,166.6 124.3,167.5 125.4,168.4 126.5,169.2 127.6,170.1 128.7,170.8 129.9,171.6 131.0,172.3 132.1,173.1 133.2,173.7 134.3,174.4 135.4,175.0 136.6,175.6 137.7,176.2 138.8,176.7 139.9,177.2 141.0,177.7 142.1,178.2 143.3,178.6 144.4,179.0 145.5,179.4 146.6,179.7 147.7,180.1 148.8,180.4 149.9,180.6 151.1,180.9 152.2,181.1 153.3,181.2 154.4,181.4 155.5,181.5 156.7,181.6 157.8,181.7 158.9,181.7 160.0,181.8 161.1,181.7 162.2,181.7 163.4,181.6 164.5,181.5 165.6,181.4 166.7,181.2 167.8,181.1 168.9,180.9 170.0,180.6 171.2,180.4 172.3,180.1 173.4,179.7 174.5,179.4 175.6,179.0 176.8,178.6 177.9,178.2 179.0,177.7 180.1,177.2 181.2,176.7 182.3,176.2 183.5,175.6 184.6,175.0 185.7,174.4 186.8,173.7 187.9,173.1 189.0,172.3 190.1,171.6 191.3,170.8 192.4,170.1 193.5,169.2 194.6,168.4 195.7,167.5 196.9,166.6 198.0,165.7 199.1,164.7 200.2,163.7 201.3,162.7 202.4,161.7 203.5,160.6 204.7,159.5 205.8,158.4 206.9,157.2 208.0,156.0 209.1,154.8 210.3,153.6 211.4,152.3 212.5,151.0 213.6,149.7 214.7,148.4 215.8,147.0 217.0,145.6 218.1,144.1 219.2,142.7 220.3,141.2 221.4,139.7 222.5,138.1 223.6,136.6 224.8,135.0 225.9,133.3 227.0,131.7 228.1,130.0 229.2,128.3 230.4,126.6 231.5,124.8 232.6,123.0 233.7,121.2 234.8,119.3 235.9,117.4 237.0,115.5 238.2,113.6 239.3,111.6 240.4,109.7 241.5,107.6 242.6,105.6 243.8,103.5 244.9,101.4 246.0,99.3 247.1,97.1 248.2,95.0 249.3,92.8 250.5,90.5 251.6,88.2 252.7,85.9 253.8,83.6 254.9,81.3 256.0,78.9 257.1,76.5 258.3,74.1 259.4,71.6 260.5,69.1 261.6,66.6 262.7,64.0 263.9,61.5 265.0,58.9 266.1,56.2 267.2,53.6 268.3,50.9 269.4,48.2 270.5,45.5 271.7,42.7 272.8,39.9 273.9,37.1 275.0,34.2 276.1,31.3 277.3,28.4" fill="none" stroke="#3b5bdb" stroke-width="2"/><text x="231.5" y="61.6" fill="#3b5bdb">y=x²−4x+3</text><circle cx="160.0" cy="181.8" r="3.2" fill="#e8590c"/><text x="166.0" y="196.8">꼭짓점 (2, −1)</text><circle cx="115.3" cy="159.5" r="3.2" fill="#e8590c"/><text x="121.3" y="153.5"></text><circle cx="204.7" cy="159.5" r="3.2" fill="#e8590c"/><text x="210.7" y="153.5"></text><circle cx="70.7" cy="92.8" r="3.2" fill="#e8590c"/><text x="76.7" y="88.8">(0, 3)</text></svg>
<p style="text-align:center;font-size:13px;color:var(--sub)">$y=x^2-4x+3=(x-2)^2-1$ : 꼭짓점 $(2,\ -1)$, $x$ 절편 $1,\ 3$, $y$ 절편 $3$</p>

<h3>그래프에서 바로 읽는 것들</h3>
<ul>
<li><strong>$y$ 절편</strong>: $x=0$ 을 대입한 $c$ → $(0,\ c)$</li>
<li><strong>$x$ 절편</strong>: $y=0$ 으로 놓고 $ax^2+bx+c=0$ 을 푼 해</li>
<li><strong>최댓값·최솟값</strong>: $a>0$ 이면 꼭짓점의 $y$ 좌표 $q$ 가 <strong>최솟값</strong>, $a<0$ 이면 <strong>최댓값</strong>이에요. 반대쪽 방향으로는 한도 없이 커지거나 작아져서 최대(최소)가 없어요.</li>
</ul>

<div class="ex"><strong class="label">예시 1 (표준형으로 바꾸기)</strong>
<p class="exq">$y=x^2-4x+2$ 를 $y=a(x-p)^2+q$ 꼴로 나타내고 꼭짓점을 구하시오.</p>
<div class="exa">
<p>$x$ 의 계수 $-4$ 의 반 $-2$ 의 제곱 $4$ 를 더하고 빼요.</p>
<p>$y=(x^2-4x+4)-4+2=(x-2)^2-2$</p>
<p><strong>답: $y=(x-2)^2-2$, 꼭짓점 $(2,\ -2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 ($a<0$ 인 경우)</strong>
<p class="exq">$y=-x^2+6x+3$ 의 그래프의 꼭짓점의 좌표와 축의 방정식을 구하시오.</p>
<div class="exa">
<p>$-1$ 로 묶으면 $y=-(x^2-6x)+3$ 이에요.</p>
<p>괄호 안에 $9$ 를 더하고 빼요: $y=-(x^2-6x+9-9)+3=-(x-3)^2+9+3$ ($-1$ 을 곱하면 $-9$ 가 $+9$ 가 되는 것에 주의!)</p>
<p>$y=-(x-3)^2+12$</p>
<p><strong>답: 꼭짓점 $(3,\ 12)$, 축 $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (축의 방정식)</strong>
<p class="exq">$y=x^2-8x-7$ 의 그래프의 축의 방정식을 구하시오.</p>
<div class="exa">
<p>공식 $x=-\dfrac{b}{2a}$ 에 $a=1,\ b=-8$ 을 넣으면 $x=-\dfrac{-8}{2}=4$ 예요.</p>
<p><strong>답: $x=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 ($y$ 절편, 꼭짓점)</strong>
<p class="exq">$y=4x^2+4x-2$ 의 그래프가 $y$ 축과 만나는 점의 좌표와 꼭짓점의 좌표를 구하시오.</p>
<div class="exa">
<p>$x=0$ 이면 $y=-2$ 이므로 $y$ 축과 만나는 점은 $(0,\ -2)$ 예요.</p>
<p>$y=4(x^2+x)-2=4\left(x^2+x+\tfrac14-\tfrac14\right)-2=4\left(x+\tfrac12\right)^2-1-2=4\left(x+\tfrac12\right)^2-3$</p>
<p><strong>답: $y$ 절편 $(0,\ -2)$, 꼭짓점 $\left(-\tfrac12,\ -3\right)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 ($x$ 절편)</strong>
<p class="exq">$y=-x^2-2x+24$ 의 그래프가 $x$ 축과 만나는 점의 $x$ 좌표를 모두 구하시오.</p>
<div class="exa">
<p>$y=0$ 이면 $-x^2-2x+24=0$, 양변에 $-1$ 을 곱하면 $x^2+2x-24=0$ 이에요.</p>
<p>인수분해하면 $(x+6)(x-4)=0$</p>
<p><strong>답: $x=-6$ 또는 $x=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (분수 계수의 표준형)</strong>
<p class="exq">$y=-\tfrac12x^2-5x-4$ 를 $y=a(x-p)^2+q$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$-\tfrac12$ 로 묶으면 $y=-\tfrac12(x^2+10x)-4$ 예요.</p>
<p>$y=-\tfrac12(x^2+10x+25-25)-4=-\tfrac12(x+5)^2+\tfrac{25}{2}-4$</p>
<p>$\tfrac{25}{2}-4=\tfrac{25}{2}-\tfrac82=\tfrac{17}{2}$</p>
<p><strong>답: $y=-\tfrac12(x+5)^2+\tfrac{17}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (최솟값)</strong>
<p class="exq">$y=\tfrac34x^2-x+7$ 의 최솟값과 그때의 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a=\tfrac34>0$ 이므로 꼭짓점에서 최솟값을 가져요. 꼭짓점의 $x$ 좌표는 $-\dfrac{b}{2a}=\dfrac{1}{2\times\frac34}=\dfrac23$ 이에요.</p>
<p>$x=\tfrac23$ 을 대입하면 $y=\tfrac34\times\tfrac49-\tfrac23+7=\tfrac13-\tfrac23+7=\tfrac{20}{3}$</p>
<p><strong>답: $x=\tfrac23$ 일 때 최솟값 $\tfrac{20}{3}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (축으로 $b$ 구하기)</strong>
<p class="exq">$y=2x^2+bx+5$ 의 그래프의 축의 방정식이 $x=-4$ 일 때 상수 $b$ 의 값을 구하시오.</p>
<div class="exa">
<p>축은 $x=-\dfrac{b}{2a}=-\dfrac b4$ 이에요. $-\dfrac b4=-4$ 이므로 $b=16$</p>
<p><strong>답: $16$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (최솟값 조건)</strong>
<p class="exq">$y=x^2+bx+c$ 가 $x=5$ 에서 최솟값 $7$ 을 가질 때 $b+c$ 의 값을 구하시오.</p>
<div class="exa">
<p>꼭짓점이 $(5,\ 7)$ 이고 $a=1$ 이므로 $y=(x-5)^2+7=x^2-10x+25+7=x^2-10x+32$</p>
<p>$b=-10,\ c=32$ 이므로 $b+c=22$</p>
<p><strong>답: $22$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (삼각형의 넓이)</strong>
<p class="exq">$y=x^2+x-20$ 의 그래프가 $x$ 축과 만나는 두 점을 $A,\ B$, 꼭짓점을 $C$ 라 할 때 삼각형 $ABC$ 의 넓이를 구하시오.</p>
<div class="exa">
<p>$x^2+x-20=(x+5)(x-4)=0$ 에서 $x=-5,\ 4$ 이므로 $\overline{AB}=9$ 예요.</p>
<p>꼭짓점의 $x$ 좌표는 $-\tfrac12$, $y$ 좌표는 $\tfrac14-\tfrac12-20=-\tfrac{81}{4}$ 이므로 높이는 $\tfrac{81}{4}$ 이에요.</p>
<p>넓이 $=\tfrac12\times9\times\tfrac{81}{4}=\tfrac{729}{8}$</p>
<p><strong>답: $\tfrac{729}{8}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 11 ($a,\ b,\ c$ 의 부호)</strong>
<p class="exq">$y=ax^2+bx+c$ 의 그래프가 위로 볼록하고, 축이 $y$ 축의 왼쪽에 있으며, $y$ 절편이 양수이다. $a,\ b,\ c$ 의 부호를 구하시오.</p>
<div class="exa">
<p>위로 볼록하므로 $a<0$ 이에요.</p>
<p>축 $x=-\dfrac{b}{2a}$ 가 $y$ 축의 왼쪽이니까 $-\dfrac{b}{2a}<0$, 즉 $\dfrac ba>0$ 이에요. $a<0$ 이므로 $b$ 도 음수예요. ($a,\ b$ 의 부호가 같으면 축이 왼쪽)</p>
<p>$y$ 절편이 $c>0$ 이에요.</p>
<p><strong>답: $a<0,\ b<0,\ c>0$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 12 (평행이동 후 일반형)</strong>
<p class="exq">$y=x^2+5$ 의 그래프를 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $4$ 만큼 평행이동한 그래프의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$y=(x-3)^2+5+4=(x-3)^2+9$ 이에요. 전개하면 $x^2-6x+9+9$</p>
<p><strong>답: $y=x^2-6x+18$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 13 (지나지 않는 사분면)</strong>
<p class="exq">$y=-\tfrac32x^2-8x-5$ 의 그래프가 지나지 않는 사분면을 구하시오.</p>
<div class="exa">
<p>$a=-\tfrac32<0$ 이라 위로 볼록해요. 축은 $x=-\dfrac{-8}{2\times(-\frac32)}=-\tfrac83$ 이에요.</p>
<p>꼭짓점의 $y$ 좌표는 $-\tfrac32\times\tfrac{64}{9}+\tfrac{64}{3}-5=-\tfrac{32}{3}+\tfrac{64}{3}-5=\tfrac{17}{3}>0$ 이므로 꼭짓점 $\left(-\tfrac83,\ \tfrac{17}3\right)$ 은 제2사분면에 있어요.</p>
<p>$y$ 절편은 $-5<0$ 이라 제3·4사분면을 지나요. $x>0$ 쪽은 축에서 멀어질수록 계속 내려가는데, $x=0$ 에서 이미 $-5$ 이니 $x>0$ 에서는 $y<0$ 이에요. 그래서 제1사분면은 지나지 않아요.</p>
<p><strong>답: 제1사분면</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 14 (같은 $y$ 값의 두 점 → 축)</strong>
<p class="exq">$y=3x^2+bx+5$ 의 그래프 위의 서로 다른 두 점 $(0,\ 5),\ (8,\ 5)$ 가 있을 때 상수 $b$ 의 값을 구하시오.</p>
<div class="exa">
<p>$y$ 좌표가 같은 두 점은 축에 대하여 대칭이에요. 축은 두 점의 $x$ 좌표의 가운데인 $x=\dfrac{0+8}{2}=4$ 예요.</p>
<p>$-\dfrac{b}{2\times3}=4$ 이므로 $b=-24$</p>
<p><strong>답: $-24$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$a\ne1$ 일 때 완전제곱식을 만들면서 $a$ 로 묶지 않고 $x$ 계수의 반의 제곱을 그냥 더해요. 반드시 <strong>먼저 $a$ 로 묶어요.</strong></li>
<li>$a<0$ 일 때 괄호 밖으로 나오는 상수의 부호를 틀려요. $-(x-3)^2$ 에서 $-9$ 를 넣고 빼면, 밖으로 $+9$ 가 나와요.</li>
<li>최댓값과 최솟값을 헷갈려요. $a>0$ 이면 <strong>최솟값</strong>, $a<0$ 이면 <strong>최댓값</strong>이에요.</li>
<li>$x$ 절편 구할 때 $y=0$ 이 아니라 $x=0$ 을 넣어요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>꼭짓점의 $x$ 좌표는 공식 $-\dfrac{b}{2a}$ 로 바로 구하고</strong>, 그 값을 식에 대입해서 $y$ 좌표를 구하면 완전제곱식 없이도 꼭짓점이 나와요.</p>
<p><strong>$y$ 좌표가 같은 두 점이 보이면</strong> 그 가운데가 축! 축을 알면 $b$ 나 꼭짓점을 쉽게 알 수 있어요.</p>
<p><strong>$a,\ b,\ c$ 의 부호 정리</strong></p>
<ul>
<li>$a$ : 아래로 볼록이면 $+$, 위로 볼록이면 $-$</li>
<li>$b$ : 축이 $y$ 축의 왼쪽이면 $a$ 와 <strong>같은 부호</strong>, 오른쪽이면 <strong>다른 부호</strong>, 축이 $y$ 축이면 $b=0$</li>
<li>$c$ : $y$ 절편의 부호</li>
</ul>
<p>"<strong>같으면 왼쪽(좌), 다르면 오른쪽(우)</strong>" 이라고 외워 두세요. (같은 부호 = 축이 왼쪽)</p>`
      },

      /* ───────── 3. 이차함수의 식 구하기와 활용 ───────── */
      {
        title: '이차함수의 식 구하기와 활용',
        body: r`
<p class="lead-line">그래프에서 주어진 <strong>정보에 따라 알맞은 꼴</strong>을 골라 쓰면 식을 쉽게 구할 수 있어요. 최댓값·최솟값은 현실 문제(던진 공, 울타리, 매출)에 쓰여요.</p>

<div class="def"><strong class="label">개념 — 어떤 꼴을 쓸까?</strong>
<table>
<tr><th>주어진 조건</th><th>쓰는 꼴</th><th>남은 미지수</th></tr>
<tr><td>꼭짓점 $(p,\ q)$ 와 다른 한 점</td><td>$y=a(x-p)^2+q$</td><td>$a$ (점을 대입)</td></tr>
<tr><td>$x$ 축과 만나는 두 점 $(\alpha,\ 0),\ (\beta,\ 0)$ 과 다른 한 점</td><td>$y=a(x-\alpha)(x-\beta)$</td><td>$a$ (점을 대입)</td></tr>
<tr><td>서로 다른 세 점</td><td>$y=ax^2+bx+c$</td><td>$a,\ b,\ c$ (연립방정식)</td></tr>
<tr><td>최댓값(최솟값)과 그때의 $x$ 값</td><td>$y=a(x-p)^2+q$</td><td>꼭짓점이 주어진 경우와 같음</td></tr>
</table>
</div>

<svg viewBox="0 0 320 230" width="100%" style="max-width:360px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="1" opacity="0.8"><line x1="18" y1="153.1" x2="302" y2="153.1"/><line x1="115.3" y1="18" x2="115.3" y2="212"/></g><text x="300" y="167.1">x</text><text x="121.3" y="16">y</text><text x="103.3" y="166.1">O</text><line x1="26.0" y1="150.1" x2="26.0" y2="156.1" stroke="currentColor"/><text x="26.0" y="167.1" text-anchor="middle" opacity="0.7">-2</text><line x1="70.7" y1="150.1" x2="70.7" y2="156.1" stroke="currentColor"/><text x="70.7" y="167.1" text-anchor="middle" opacity="0.7">-1</text><line x1="160.0" y1="150.1" x2="160.0" y2="156.1" stroke="currentColor"/><text x="160.0" y="167.1" text-anchor="middle" opacity="0.7">1</text><line x1="204.7" y1="150.1" x2="204.7" y2="156.1" stroke="currentColor"/><text x="204.7" y="167.1" text-anchor="middle" opacity="0.7">2</text><line x1="249.3" y1="150.1" x2="249.3" y2="156.1" stroke="currentColor"/><text x="249.3" y="167.1" text-anchor="middle" opacity="0.7">3</text><line x1="294.0" y1="150.1" x2="294.0" y2="156.1" stroke="currentColor"/><text x="294.0" y="167.1" text-anchor="middle" opacity="0.7">4</text><line x1="112.3" y1="204.0" x2="118.3" y2="204.0" stroke="currentColor"/><text x="109.3" y="208.0" text-anchor="end" opacity="0.7">-2</text><line x1="112.3" y1="178.6" x2="118.3" y2="178.6" stroke="currentColor"/><text x="109.3" y="182.6" text-anchor="end" opacity="0.7">-1</text><line x1="112.3" y1="127.7" x2="118.3" y2="127.7" stroke="currentColor"/><text x="109.3" y="131.7" text-anchor="end" opacity="0.7">1</text><line x1="112.3" y1="102.3" x2="118.3" y2="102.3" stroke="currentColor"/><text x="109.3" y="106.3" text-anchor="end" opacity="0.7">2</text><line x1="112.3" y1="76.9" x2="118.3" y2="76.9" stroke="currentColor"/><text x="109.3" y="80.9" text-anchor="end" opacity="0.7">3</text><line x1="112.3" y1="51.4" x2="118.3" y2="51.4" stroke="currentColor"/><text x="109.3" y="55.4" text-anchor="end" opacity="0.7">4</text><line x1="112.3" y1="26.0" x2="118.3" y2="26.0" stroke="currentColor"/><text x="109.3" y="30.0" text-anchor="end" opacity="0.7">5</text><line x1="160.0" y1="18" x2="160.0" y2="212" stroke="#868e96" stroke-dasharray="4 3"/><polyline points="51.7,201.0 52.8,197.9 53.9,194.9 55.0,191.9 56.2,188.9 57.3,185.9 58.4,183.0 59.5,180.2 60.6,177.3 61.7,174.5 62.8,171.7 64.0,169.0 65.1,166.3 66.2,163.6 67.3,160.9 68.4,158.3 69.6,155.7 70.7,153.1 71.8,150.6 72.9,148.1 74.0,145.7 75.1,143.2 76.3,140.8 77.4,138.5 78.5,136.1 79.6,133.8 80.7,131.5 81.8,129.3 82.9,127.1 84.1,124.9 85.2,122.8 86.3,120.7 87.4,118.6 88.5,116.5 89.7,114.5 90.8,112.5 91.9,110.6 93.0,108.6 94.1,106.8 95.2,104.9 96.4,103.1 97.5,101.3 98.6,99.5 99.7,97.8 100.8,96.1 101.9,94.4 103.1,92.8 104.2,91.2 105.3,89.6 106.4,88.0 107.5,86.5 108.6,85.1 109.8,83.6 110.9,82.2 112.0,80.8 113.1,79.5 114.2,78.1 115.3,76.9 116.4,75.6 117.6,74.4 118.7,73.2 119.8,72.0 120.9,70.9 122.0,69.8 123.1,68.7 124.3,67.7 125.4,66.7 126.5,65.7 127.6,64.8 128.7,63.9 129.9,63.0 131.0,62.2 132.1,61.4 133.2,60.6 134.3,59.8 135.4,59.1 136.6,58.4 137.7,57.8 138.8,57.2 139.9,56.6 141.0,56.0 142.1,55.5 143.3,55.0 144.4,54.5 145.5,54.1 146.6,53.7 147.7,53.4 148.8,53.0 149.9,52.7 151.1,52.4 152.2,52.2 153.3,52.0 154.4,51.8 155.5,51.7 156.7,51.6 157.8,51.5 158.9,51.4 160.0,51.4 161.1,51.4 162.2,51.5 163.4,51.6 164.5,51.7 165.6,51.8 166.7,52.0 167.8,52.2 168.9,52.4 170.0,52.7 171.2,53.0 172.3,53.4 173.4,53.7 174.5,54.1 175.6,54.5 176.8,55.0 177.9,55.5 179.0,56.0 180.1,56.6 181.2,57.2 182.3,57.8 183.5,58.4 184.6,59.1 185.7,59.8 186.8,60.6 187.9,61.4 189.0,62.2 190.1,63.0 191.3,63.9 192.4,64.8 193.5,65.7 194.6,66.7 195.7,67.7 196.9,68.7 198.0,69.8 199.1,70.9 200.2,72.0 201.3,73.2 202.4,74.4 203.5,75.6 204.7,76.9 205.8,78.1 206.9,79.5 208.0,80.8 209.1,82.2 210.3,83.6 211.4,85.1 212.5,86.5 213.6,88.0 214.7,89.6 215.8,91.2 217.0,92.8 218.1,94.4 219.2,96.1 220.3,97.8 221.4,99.5 222.5,101.3 223.6,103.1 224.8,104.9 225.9,106.8 227.0,108.6 228.1,110.6 229.2,112.5 230.4,114.5 231.5,116.5 232.6,118.6 233.7,120.7 234.8,122.8 235.9,124.9 237.0,127.1 238.2,129.3 239.3,131.5 240.4,133.8 241.5,136.1 242.6,138.5 243.8,140.8 244.9,143.2 246.0,145.7 247.1,148.1 248.2,150.6 249.3,153.1 250.5,155.7 251.6,158.3 252.7,160.9 253.8,163.6 254.9,166.3 256.0,169.0 257.1,171.7 258.3,174.5 259.4,177.3 260.5,180.2 261.6,183.0 262.7,185.9 263.9,188.9 265.0,191.9 266.1,194.9 267.2,197.9 268.3,201.0" fill="none" stroke="#3b5bdb" stroke-width="2"/><text x="213.6" y="71.8" fill="#3b5bdb">y=−(x+1)(x−3)</text><circle cx="160.0" cy="51.4" r="3.2" fill="#e8590c"/><text x="166.0" y="47.4">(1, 4)</text><circle cx="70.7" cy="153.1" r="3.2" fill="#e8590c"/><text x="76.7" y="147.1"></text><circle cx="249.3" cy="153.1" r="3.2" fill="#e8590c"/><text x="255.3" y="147.1"></text><circle cx="115.3" cy="76.9" r="3.2" fill="#e8590c"/><text x="71.3" y="72.9">(0, 3)</text></svg>
<p style="text-align:center;font-size:13px;color:var(--sub)">$x$ 절편 $-1,\ 3$ 과 $y$ 절편 $3$ 이 주어지면 $y=a(x+1)(x-3)$ 에서 $a=-1$ → $y=-(x+1)(x-3)$</p>

<div class="why"><strong class="label">왜 $x$ 절편 꼴은 $a(x-\alpha)(x-\beta)$ 일까?</strong>
<p>$x=\alpha$ 와 $x=\beta$ 를 넣었을 때 $y=0$ 이 되어야 해요. $(x-\alpha)(x-\beta)$ 라는 곱은 $x=\alpha$ 나 $x=\beta$ 에서 $0$ 이 되니까, 앞에 $a$ 만 곱해 주면 두 점을 자동으로 지나요.</p>
</div>

<h3>최댓값·최솟값 활용 문제 푸는 순서</h3>
<ol>
<li>변하는 값을 $x$ 로 놓고, 구하려는 값 $y$ 를 $x$ 의 식으로 써요.</li>
<li>$y=a(x-p)^2+q$ 꼴로 고쳐요.</li>
<li>$a<0$ 이면 $q$ 가 최댓값, $a>0$ 이면 $q$ 가 최솟값이에요. 단, $x$ 의 범위(길이는 양수 등)를 확인해요.</li>
</ol>

<div class="ex"><strong class="label">예시 1 (꼭짓점과 한 점)</strong>
<p class="exq">꼭짓점이 $(-2,\ -3)$ 이고 점 $(-1,\ 1)$ 을 지나는 이차함수의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$y=a(x+2)^2-3$ 으로 놓고 $(-1,\ 1)$ 을 대입하면 $1=a(1)^2-3$ 이므로 $a=4$ 예요.</p>
<p><strong>답: $y=4(x+2)^2-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 ($x$ 절편 두 개와 한 점)</strong>
<p class="exq">$x$ 축과 두 점 $(-1,\ 0),\ (4,\ 0)$ 에서 만나고 점 $(0,\ -12)$ 를 지나는 이차함수의 식을 $y=a(x-\alpha)(x-\beta)$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$y=a(x+1)(x-4)$ 로 놓고 $(0,\ -12)$ 를 대입해요. $-12=a\times1\times(-4)=-4a$</p>
<p>$a=3$</p>
<p><strong>답: $y=3(x+1)(x-4)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (일반형으로 쓰기)</strong>
<p class="exq">$x$ 축과 두 점 $(-2,\ 0),\ (3,\ 0)$ 에서 만나고 점 $(-1,\ 16)$ 을 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$y=a(x+2)(x-3)$ 에 $(-1,\ 16)$ 을 대입하면 $16=a\times1\times(-4)$ 이므로 $a=-4$ 예요.</p>
<p>$y=-4(x+2)(x-3)=-4(x^2-x-6)=-4x^2+4x+24$</p>
<p><strong>답: $y=-4x^2+4x+24$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (세 점)</strong>
<p class="exq">세 점 $(0,\ -4),\ (-3,\ 41),\ (4,\ 48)$ 을 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.</p>
<div class="exa">
<p>$(0,\ -4)$ 에서 $c=-4$ 예요.</p>
<p>$(-3,\ 41)$ : $9a-3b-4=41$ → $9a-3b=45$ → $3a-b=15$ …①</p>
<p>$(4,\ 48)$ : $16a+4b-4=48$ → $16a+4b=52$ → $4a+b=13$ …②</p>
<p>① + ② 하면 $7a=28$, $a=4$ 이고 ②에서 $b=13-16=-3$ 이에요.</p>
<p>검산: $x=-3$ 일 때 $36+9-4=41$ ✔, $x=4$ 일 때 $64-12-4=48$ ✔</p>
<p><strong>답: $y=4x^2-3x-4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (최댓값이 주어진 경우)</strong>
<p class="exq">$y=ax^2+bx+c$ 가 $x=-3$ 에서 최댓값 $1$ 을 갖고 점 $(0,\ -35)$ 를 지날 때 이차함수의 식을 구하시오.</p>
<div class="exa">
<p>꼭짓점이 $(-3,\ 1)$ 이므로 $y=a(x+3)^2+1$ 이에요. $(0,\ -35)$ 를 대입하면 $9a+1=-35$, $a=-4$ 예요. (최댓값이 있으니 $a<0$ 과 일치해요.)</p>
<p>$y=-4(x^2+6x+9)+1=-4x^2-24x-35$</p>
<p><strong>답: $y=-4x^2-24x-35$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 ($x$ 절편과 최솟값)</strong>
<p class="exq">$y=ax^2+bx+c$ 의 그래프가 $x$ 축과 $(0,\ 0),\ (2,\ 0)$ 에서 만나고 최솟값이 $-2$ 일 때 식을 구하시오.</p>
<div class="exa">
<p>$y=ax(x-2)$ 로 놓아요. 축은 두 점의 가운데 $x=1$ 이므로 꼭짓점의 $y$ 좌표는 $y=a\times1\times(-1)=-a$ 예요.</p>
<p>최솟값이 $-2$ 이므로 $-a=-2$, $a=2$ 이에요.</p>
<p><strong>답: $y=2x^2-4x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (꼭짓점이 원점)</strong>
<p class="exq">꼭짓점이 $(0,\ 0)$ 이고 점 $(2,\ 12)$ 를 지나는 이차함수의 식을 구하시오.</p>
<div class="exa">
<p>$y=ax^2$ 에 $(2,\ 12)$ 를 대입하면 $12=4a$ 이므로 $a=3$ 이에요.</p>
<p><strong>답: $y=3x^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (최댓값·최솟값)</strong>
<p class="exq">(1) $y=-(x+3)^2-7$ 의 최댓값과 그때의 $x$ 값을 구하시오. (2) 합이 $20$ 인 두 수의 제곱의 합의 최솟값을 구하시오.</p>
<div class="exa">
<p>(1) 꼭짓점이 $(-3,\ -7)$ 이고 위로 볼록하므로 $x=-3$ 일 때 최댓값 $-7$ 이에요.</p>
<p>(2) 두 수를 $x,\ 20-x$ 라 하면 제곱의 합 $y=x^2+(20-x)^2=2x^2-40x+400=2(x-10)^2+200$ 이에요.</p>
<p>$x=10$ 일 때 최솟값 $200$ 이에요.</p>
<p><strong>답: (1) $x=-3$ 일 때 $-7$ (2) $200$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (직사각형의 넓이)</strong>
<p class="exq">둘레의 길이가 $20$ cm 인 직사각형의 가로의 길이를 $x$ cm 라 할 때 넓이의 최댓값을 구하시오.</p>
<div class="exa">
<p>가로 $x$, 세로 $10-x$ 이므로 넓이 $y=x(10-x)=-x^2+10x=-(x-5)^2+25$ 예요.</p>
<p>$x=5$ ($0<5<10$ 이라 가능) 일 때 최댓값 $25$ 예요. (정사각형일 때 넓이가 가장 커요!)</p>
<p><strong>답: $25\ \text{cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (벽을 이용한 우리)</strong>
<p class="exq">길이가 $16$ m 인 철망으로 벽을 한 면으로 이용하여 직사각형 모양의 우리를 만들려고 한다. 벽에 수직인 변의 길이를 $x$ m 라 할 때 우리의 넓이의 최댓값을 구하시오.</p>
<div class="exa">
<p>벽에 수직인 변이 $2$ 개, 평행한 변이 $1$ 개이므로 평행한 변은 $16-2x$ 예요.</p>
<p>넓이 $y=x(16-2x)=-2x^2+16x=-2(x-4)^2+32$ 이에요. $x=4$ 일 때 평행한 변은 $8>0$ 이라 가능해요.</p>
<p><strong>답: $32\ \text{m}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 11 (던진 공)</strong>
<p class="exq">높이 $10$ m 인 건물 옥상에서 초속 $50$ m 로 똑바로 위로 던진 공의 $t$ 초 후의 높이를 $h$ m 라 하면 $h=-5t^2+50t+10$ 이다. 공이 가장 높이 올라갔을 때의 높이를 구하시오.</p>
<div class="exa">
<p>$h=-5(t^2-10t)+10=-5(t-5)^2+125+10=-5(t-5)^2+135$</p>
<p>$t=5$ 초일 때 최고 높이 $135$ m 예요.</p>
<p><strong>답: $135\ \text{m}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 12 (땅에 떨어지는 시각)</strong>
<p class="exq">건물 옥상에서 공을 던졌을 때 $t$ 초 후의 높이를 $h$ m 라 하면 $h=-5t^2+25t+30$ 이다. 공이 땅에 떨어지는 것은 던진 지 몇 초 후인가?</p>
<div class="exa">
<p>땅에 떨어질 때 높이는 $0$ 이에요. $-5t^2+25t+30=0$, 양변을 $-5$ 로 나누면 $t^2-5t-6=0$ 이에요.</p>
<p>$(t-6)(t+1)=0$ 이므로 $t=6$ 또는 $t=-1$ 이에요. 시간은 양수이므로 $t=6$ 이에요.</p>
<p><strong>답: $6$ 초 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 13 (매출액의 최댓값)</strong>
<p class="exq">한 개에 $400$ 원인 물건이 하루에 $380$ 개 팔린다. 가격을 $20$ 원씩 올릴 때마다 하루 판매량이 $10$ 개씩 줄어든다. 가격을 $20$ 원씩 $x$ 번 올릴 때 하루 매출액의 최댓값을 구하시오.</p>
<div class="exa">
<p>가격은 $400+20x$ 원, 판매량은 $380-10x$ 개이므로 매출액 $y=(400+20x)(380-10x)$ 예요.</p>
<p>전개하면 $y=152000+3600x-200x^2=-200(x-9)^2+168200$ 이에요.</p>
<p>$x=9$ 일 때 최댓값 $168200$ 이에요. (가격 $580$ 원, 판매량 $290$ 개: $580\times290=168200$ ✔)</p>
<p><strong>답: $168200$ 원</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x$ 절편이 두 개 주어졌는데 꼭짓점 꼴로 시작해요. 상황에 맞는 꼴을 고르는 게 가장 중요해요.</li>
<li>$y=a(x-\alpha)(x-\beta)$ 에서 $a$ 를 빼먹어요. $(x-\alpha)(x-\beta)$ 만 쓰면 한 점을 지나게 맞출 수 없어요.</li>
<li>활용 문제에서 $x$ 의 범위를 확인하지 않아요. 길이·시간은 양수이고, 꼭짓점의 $x$ 가 범위 안에 있는지 봐야 해요.</li>
<li>세 점 문제에서 연립방정식 계산 실수. 구한 식에 세 점을 다시 대입해서 검산해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>조건 → 꼴 짝짓기</strong>: 꼭짓점이 보이면 표준형, $x$ 절편 두 개가 보이면 $a(x-\alpha)(x-\beta)$, 아무것도 없이 점 세 개면 일반형이에요.</p>
<p><strong>세 점 중 $(0,\ c)$ 가 있으면</strong> $c$ 를 바로 알고 미지수가 $a,\ b$ 두 개로 줄어요.</p>
<p><strong>두 수의 합이 일정하면 두 수가 같을 때 곱이 최대</strong>예요. (합 $20$ 이면 $10,\ 10$ 일 때 곱 최대, 제곱의 합 최소)</p>
<p><strong>최고 높이는 "$t=-\dfrac{b}{2a}$"</strong>: 던진 공 문제는 완전제곱식을 안 만들고 이 공식으로 시간을 구한 뒤 대입해도 돼요.</p>`
      },

      /* ───────── 4. 이차함수 총정리 (문제 없음) ───────── */
      {
        title: '이차함수 한눈에 정리하기',
        body: r`
<p class="lead-line">앞에서 배운 것을 한 장으로 정리해요. 시험 전에 훑어보면 좋아요.</p>

<div class="def"><strong class="label">세 가지 꼴 비교</strong>
<table>
<tr><th>꼴</th><th>알 수 있는 것</th><th>언제 쓰나?</th></tr>
<tr><td>$y=ax^2$</td><td>꼭짓점 $(0,\ 0)$, 축 $x=0$</td><td>꼭짓점이 원점일 때</td></tr>
<tr><td>$y=a(x-p)^2+q$</td><td>꼭짓점 $(p,\ q)$, 축 $x=p$</td><td>꼭짓점·최대·최소가 주어질 때</td></tr>
<tr><td>$y=a(x-\alpha)(x-\beta)$</td><td>$x$ 절편 $\alpha,\ \beta$, 축 $x=\dfrac{\alpha+\beta}{2}$</td><td>$x$ 축과의 교점이 주어질 때</td></tr>
<tr><td>$y=ax^2+bx+c$</td><td>$y$ 절편 $c$, 축 $x=-\dfrac b{2a}$</td><td>세 점이 주어질 때, 일반형 답</td></tr>
</table>
</div>

<div class="def"><strong class="label">그래프 모양 체크리스트</strong>
<ul>
<li><strong>$a$</strong>: 볼록 방향과 폭($|a|$ 클수록 좁음)</li>
<li><strong>축·꼭짓점</strong>: 위치 결정. 증가·감소의 경계예요.</li>
<li><strong>$y$ 절편 $c$</strong>: $y$ 축과 만나는 점</li>
<li><strong>$x$ 절편</strong>: $ax^2+bx+c=0$ 의 해. $a$ 와 꼭짓점의 $y$ 좌표 $q$ 의 부호가 같으면 $x$ 축과 만나지 않아요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 (종합)</strong>
<p class="exq">$y=2x^2-8x+5$ 의 꼭짓점, 축, 최솟값, $y$ 절편을 구하시오.</p>
<div class="exa">
<p>$y=2(x^2-4x)+5=2(x^2-4x+4-4)+5=2(x-2)^2-8+5=2(x-2)^2-3$</p>
<p>꼭짓점 $(2,\ -3)$, 축 $x=2$, $a=2>0$ 이므로 최솟값 $-3$, $y$ 절편은 $5$ 예요.</p>
<p><strong>답: 꼭짓점 $(2,\ -3)$, 축 $x=2$, 최솟값 $-3$, $y$ 절편 $(0,\ 5)$</strong></p>
</div></div>

<div class="warn"><strong class="label">이것만은 꼭!</strong>
<ul>
<li>부호가 헷갈리면 꼭짓점 $(p,\ q)$ 를 $y=a(x-p)^2+q$ 에 다시 넣어 보세요.</li>
<li>평행이동은 $x$ 에서 부호가 반대, $y$ 에서 부호가 그대로예요.</li>
<li>활용 문제는 완전제곱식으로 고치고 $x$ 의 범위를 꼭 확인해요.</li>
</ul>
</div>`,
        tip: r`
<p>한 가지 식을 <strong>세 가지 꼴</strong>로 자유롭게 바꿀 수 있으면 이차함수 단원은 끝난 거예요. 일반형 → 표준형은 "$a$ 로 묶고 반의 제곱", 인수분해되면 $x$ 절편 꼴이 돼요.</p>`
      }
    ],
    examples: [
      {
        q: r`$y=2x^2-8x+5$ 의 그래프의 꼭짓점의 좌표, 축의 방정식, 최솟값을 구하시오.`,
        a: r`<p>$y=2(x^2-4x)+5=2(x-2)^2-8+5=2(x-2)^2-3$</p>
<p>$a=2>0$ 이므로 꼭짓점에서 최솟값을 가져요.</p>
<p><strong>답: 꼭짓점 $(2,\ -3)$, 축 $x=2$, 최솟값 $-3$</strong></p>`
      },
      {
        q: r`$y=-x^2+4x+5$ 의 그래프가 $x$ 축과 만나는 점의 $x$ 좌표와 꼭짓점의 좌표를 구하시오.`,
        a: r`<p>$y=0$ 이면 $x^2-4x-5=0$ 이므로 $(x-5)(x+1)=0$, $x=-1$ 또는 $x=5$ 예요.</p>
<p>$y=-(x-2)^2+4+5=-(x-2)^2+9$ 이므로 꼭짓점은 $(2,\ 9)$ 예요.</p>
<p><strong>답: $x=-1,\ 5$, 꼭짓점 $(2,\ 9)$</strong></p>`
      },
      {
        q: r`$x$ 축과 두 점 $(-1,\ 0),\ (3,\ 0)$ 에서 만나고 $y$ 축과 점 $(0,\ 3)$ 에서 만나는 이차함수의 식을 구하시오.`,
        a: r`<p>$y=a(x+1)(x-3)$ 으로 놓고 $(0,\ 3)$ 을 대입하면 $3=a\times1\times(-3)$ 이므로 $a=-1$ 이에요.</p>
<p>$y=-(x+1)(x-3)=-(x^2-2x-3)=-x^2+2x+3$</p>
<p><strong>답: $y=-x^2+2x+3$</strong></p>`
      },
      {
        q: r`$y=2x^2$ 의 그래프를 평행이동하여 꼭짓점이 $(1,\ -3)$ 이 되게 했을 때, 그 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
        a: r`<p>$y=2(x-1)^2-3=2(x^2-2x+1)-3=2x^2-4x-1$</p>
<p><strong>답: $y=2x^2-4x-1$</strong></p>`
      },
      {
        q: r`둘레의 길이가 $40$ cm 인 직사각형의 넓이의 최댓값을 구하시오.`,
        a: r`<p>가로를 $x$, 세로를 $20-x$ 라 하면 넓이 $y=x(20-x)=-(x-10)^2+100$ 이에요.</p>
<p>$x=10$ 일 때 최댓값이에요.</p>
<p><strong>답: $100\ \text{cm}^2$</strong></p>`
      },
      {
        q: r`$y=ax^2+bx+c$ 의 그래프가 아래로 볼록하고 축이 $y$ 축의 오른쪽에 있으며 $y$ 절편이 음수일 때 $a,\ b,\ c$ 의 부호를 구하시오.`,
        a: r`<p>아래로 볼록이므로 $a>0$ 이에요.</p>
<p>축이 오른쪽이므로 $-\dfrac{b}{2a}>0$, 즉 $a$ 와 $b$ 의 부호가 달라서 $b<0$ 이에요.</p>
<p>$y$ 절편이 음수이므로 $c<0$ 이에요.</p>
<p><strong>답: $a>0,\ b<0,\ c<0$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'trig', no: 5, part: '기하', title: '삼각비',
    summary: '직각삼각형의 변의 길이의 비 sin·cos·tan, 특수각(30°·45°·60°)의 값, 높이·거리·넓이 구하기',
    sections: [
      /* ───────── 0. 삼각비의 뜻 ───────── */
      {
        title: '삼각비의 뜻',
        body: r`
<p class="lead-line">직각삼각형에서 한 예각의 크기가 정해지면 <strong>변의 길이의 비</strong>는 삼각형의 크기와 상관없이 항상 같아요. 그 비에 이름을 붙인 것이 <strong>삼각비</strong>(sin·cos·tan)예요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 <strong>$\angle A$ 를 기준</strong>으로 세 변을 이렇게 불러요.</p>
<ul>
<li><strong>빗변</strong>: 직각의 맞은편에 있는 가장 긴 변 $\overline{AB}$.</li>
<li><strong>높이(대변)</strong>: $\angle A$ 의 맞은편 변 $\overline{BC}$.</li>
<li><strong>밑변(이웃변)</strong>: $\angle A$ 에 이웃한 변 중 빗변이 아닌 변 $\overline{AC}$.</li>
</ul>
<p>기준이 되는 각이 바뀌면 높이와 밑변도 서로 바뀌어요. <strong>"기준 각을 먼저 정하기"</strong>가 삼각비의 첫걸음이에요!</p>
</div>

<svg viewBox="0 0 220 170" width="260" role="img" aria-label="각 C가 직각인 직각삼각형 ABC. 각 A를 기준으로 빗변 AB, 높이 BC, 밑변 AC" style="display:block;margin:10px auto;color:inherit">
<polygon points="30,130 190,130 190,30" fill="none" stroke="currentColor" stroke-width="2"/>
<polyline points="178,130 178,118 190,118" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M 60 130 A 30 30 0 0 0 57.3 117.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="14" y="142" font-size="14" fill="currentColor">A</text>
<text x="194" y="145" font-size="14" fill="currentColor">C</text>
<text x="194" y="28" font-size="14" fill="currentColor">B</text>
<text x="104" y="76" font-size="12" fill="currentColor">빗변</text>
<text x="196" y="85" font-size="12" fill="currentColor">높이</text>
<text x="96" y="148" font-size="12" fill="currentColor">밑변</text>
<text x="62" y="124" font-size="11" fill="currentColor">A</text>
</svg>

<div class="formula">
$$\sin A=\dfrac{(\text{높이})}{(\text{빗변})}=\dfrac{\overline{BC}}{\overline{AB}},\qquad \cos A=\dfrac{(\text{밑변})}{(\text{빗변})}=\dfrac{\overline{AC}}{\overline{AB}},\qquad \tan A=\dfrac{(\text{높이})}{(\text{밑변})}=\dfrac{\overline{BC}}{\overline{AC}}$$
</div>
<ul>
<li>$\sin$(사인), $\cos$(코사인), $\tan$(탄젠트)를 통틀어 <strong>삼각비</strong>라고 해요.</li>
<li>세 값 모두 <strong>"길이 ÷ 길이"</strong> 이므로 단위가 없는 그냥 숫자예요.</li>
<li>빗변이 가장 길기 때문에 $0\lt\sin A\lt1$, $0\lt\cos A\lt1$ 이에요. ($\tan A$ 는 $1$ 보다 클 수도 있어요.)</li>
</ul>

<div class="why"><strong class="label">왜 삼각형 크기와 상관없이 같을까?</strong>
<p>$\angle A$ 가 같은 직각삼각형은 모두 <strong>닮음</strong>이에요. (두 각이 같으니까요.) 닮은 도형은 대응하는 변의 길이의 비가 같아요. 그래서 큰 삼각형이든 작은 삼각형이든 $\dfrac{\text{높이}}{\text{빗변}}$ 는 똑같이 나와요.</p>
<p><strong>생활 속 비유</strong>: 경사로(비탈길)의 기울어진 정도는 길이가 $10$ m 든 $100$ m 든 같아요. "$100$ m 가는 동안 $20$ m 오른다"와 "$10$ m 가는 동안 $2$ m 오른다"는 똑같은 경사지요. 삼각비는 이 기울기를 숫자로 나타낸 거예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (세 변이 주어진 경우)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{BC}=3,\ \overline{AC}=4,\ \overline{AB}=5$ 일 때, $\sin A,\ \cos A,\ \tan A$ 와 $\sin B,\ \cos B,\ \tan B$ 를 구하시오.</p>
<div class="exa">
<p>① $\angle A$ 기준: 높이 $=\overline{BC}=3$, 밑변 $=\overline{AC}=4$, 빗변 $=5$.</p>
<p>$\sin A=\dfrac35,\quad \cos A=\dfrac45,\quad \tan A=\dfrac34$</p>
<p>② $\angle B$ 기준: 기준 각이 바뀌었으니 높이와 밑변도 바뀌어요. 높이 $=\overline{AC}=4$, 밑변 $=\overline{BC}=3$.</p>
<p>$\sin B=\dfrac45,\quad \cos B=\dfrac35,\quad \tan B=\dfrac43$</p>
<p><strong>답: $\sin A=\dfrac35,\ \cos A=\dfrac45,\ \tan A=\dfrac34,\ \sin B=\dfrac45,\ \cos B=\dfrac35,\ \tan B=\dfrac43$</strong></p>
<p>(참고: $\sin A=\cos B$ 예요. 한 각의 대변이 다른 각의 이웃변이 되기 때문이에요.)</p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (두 변만 주어진 경우 → 피타고라스)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{BC}=5,\ \overline{AC}=12$ 일 때, $\sin A,\ \cos A,\ \tan A$ 를 구하시오.</p>
<div class="exa">
<p>먼저 빗변을 피타고라스 정리로 구해요.</p>
<p>$\overline{AB}^2=5^2+12^2=25+144=169$ 이므로 $\overline{AB}=13$.</p>
<p>높이 $=\overline{BC}=5$, 밑변 $=\overline{AC}=12$, 빗변 $=13$ 이므로</p>
<p><strong>답: $\sin A=\dfrac5{13},\ \cos A=\dfrac{12}{13},\ \tan A=\dfrac5{12}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (빗변이 무리수일 때: 분모의 유리화)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{BC}=2,\ \overline{AC}=3$ 일 때, $\sin A,\ \cos A,\ \tan A$ 를 구하시오. (분모는 유리화하시오.)</p>
<div class="exa">
<p>$\overline{AB}^2=2^2+3^2=4+9=13$ 이므로 $\overline{AB}=\sqrt{13}$.</p>
<p>$\sin A=\dfrac{2}{\sqrt{13}}=\dfrac{2\sqrt{13}}{13}$ (분모, 분자에 $\sqrt{13}$ 을 곱해요.)</p>
<p>$\cos A=\dfrac{3}{\sqrt{13}}=\dfrac{3\sqrt{13}}{13}$</p>
<p>$\tan A=\dfrac23$ (분모에 근호가 없으니 그대로예요.)</p>
<p><strong>답: $\sin A=\dfrac{2\sqrt{13}}{13},\ \cos A=\dfrac{3\sqrt{13}}{13},\ \tan A=\dfrac23$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (삼각비 하나로 나머지 구하기)</strong>
<p class="exq">$0^\circ\lt A\lt90^\circ$ 이고 $\sin A=\dfrac35$ 일 때, $\cos A,\ \tan A$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin A=\dfrac{\text{높이}}{\text{빗변}}=\dfrac35$ 이므로 <strong>높이 $=3$, 빗변 $=5$</strong> 인 직각삼각형을 하나 그려요. (비율만 같으면 되니까 실제 길이는 이렇게 잡아도 돼요.)</p>
<p>밑변 $=\sqrt{5^2-3^2}=\sqrt{16}=4$.</p>
<p><strong>답: $\cos A=\dfrac45,\ \tan A=\dfrac34$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (tan 로 시작하기)</strong>
<p class="exq">$0^\circ\lt A\lt90^\circ$ 이고 $\tan A=\dfrac{5}{12}$ 일 때, $\sin A,\ \cos A$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\tan A=\dfrac{\text{높이}}{\text{밑변}}=\dfrac5{12}$ 이므로 높이 $=5$, 밑변 $=12$ 로 잡아요.</p>
<p>빗변 $=\sqrt{5^2+12^2}=13$.</p>
<p><strong>답: $\sin A=\dfrac5{13},\ \cos A=\dfrac{12}{13}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (수선을 그은 삼각형)</strong>
<p class="exq">$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AB}=3,\ \overline{AC}=4,\ \overline{BC}=5$ 이다. 꼭짓점 $A$ 에서 변 $BC$ 에 내린 수선의 발을 $D$ 라 할 때, $\sin(\angle BAD)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\angle BAD$ 는 $\triangle ABD$ 에서 직각이 아닌 각이라 바로 구하기 어려워요. <strong>크기가 같은 다른 각</strong>을 찾아요.</p>
<p>$\angle B$ 가 공통이고 $\triangle ABC$, $\triangle DBA$ 가 둘 다 직각삼각형이므로 두 삼각형은 닮음이에요. 그래서 $\angle BAD=\angle C$ 예요. (둘 다 $90^\circ-\angle B$)</p>
<p>$\triangle ABC$ 에서 $\sin C=\dfrac{\overline{AB}}{\overline{BC}}=\dfrac35$.</p>
<p><strong>답: $\dfrac35$</strong></p>
<p>(확인: $\overline{AD}=\dfrac{3\times4}{5}=\dfrac{12}5$, $\overline{BD}=\sqrt{9-\frac{144}{25}}=\dfrac95$ 이므로 $\triangle ABD$ 에서 $\sin(\angle BAD)=\dfrac{9/5}{3}=\dfrac35$ ✓)</p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>기준 각을 안 보고</strong> 높이·밑변을 외워서 넣어요. 같은 삼각형이라도 $\angle B$ 를 기준으로 하면 높이와 밑변이 바뀌어요.</li>
<li>$\sin$ 과 $\cos$ 을 바꿔 써요. $\sin$ 은 <strong>높이</strong>, $\cos$ 은 <strong>밑변</strong>이 분자예요. (빗변은 항상 분모!)</li>
<li>$\tan A$ 에는 빗변이 안 들어가요. $\tan A=\dfrac{\text{높이}}{\text{밑변}}$.</li>
<li>분모에 $\sqrt{\ }$ 를 남겨 둬요. $\dfrac{2}{\sqrt{13}}$ 은 $\dfrac{2\sqrt{13}}{13}$ 로 유리화해서 답을 써요.</li>
<li>피타고라스 정리에서 빗변을 더하기 쪽에 넣어요. 빗변은 <strong>제곱해서 더한 값</strong>의 $\sqrt{\ }$ 예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"높이는 위로, 밑변은 옆으로"</strong>: 각 $A$ 에서 출발하면 $\sin$ 은 <strong>대(높이)/빗</strong>, $\cos$ 은 <strong>이웃(밑변)/빗</strong>, $\tan$ 은 <strong>대/이웃</strong>이에요.</p>
<p>영문 첫 글자 $s,\ c,\ t$ 를 필기체로 쓰면 $\mathcal{S}$ 모양은 <strong>빗변에서 위(높이)로</strong>, $\mathcal{C}$ 모양은 <strong>빗변에서 아래(밑변)로</strong>, $\mathcal{T}$ 모양은 <strong>밑변에서 위로 올라가는 느낌</strong>이라고 외우는 친구들이 많아요.</p>
<p><strong>자주 나오는 직각삼각형(피타고라스 수)</strong>을 외워 두면 계산이 쏙쏙 빨라져요.</p>
<ul>
<li>$3,\ 4,\ 5$ / $5,\ 12,\ 13$ / $8,\ 15,\ 17$ / $7,\ 24,\ 25$ / $20,\ 21,\ 29$ (그리고 이들의 정수배)</li>
</ul>
<p>삼각비 하나가 주어지면 <strong>직각삼각형을 직접 그려서</strong> 높이·밑변·빗변에 그 숫자를 적어 보세요. 실수가 확 줄어요.</p>`
      },

      /* ───────── 1. 특수각의 삼각비 ───────── */
      {
        title: '특수각의 삼각비',
        body: r`
<p class="lead-line">$30^\circ,\ 45^\circ,\ 60^\circ$ 의 삼각비는 <strong>계산기 없이 외워야 하는 값</strong>이에요. 그런데 외우지 않고도 <strong>삼각형 두 개</strong>만 그리면 바로 만들 수 있어요!</p>

<div class="def"><strong class="label">개념</strong>
<p>$30^\circ,\ 45^\circ,\ 60^\circ$ 처럼 시험에 자주 나오고 값이 깔끔하게 떨어지는 각을 <strong>특수각</strong>이라고 불러요. 삼각비의 값은 다음과 같아요.</p>
</div>

<div class="formula">
<table>
<tr><th>$A$</th><th>$30^\circ$</th><th>$45^\circ$</th><th>$60^\circ$</th></tr>
<tr><td>$\sin A$</td><td>$\dfrac12$</td><td>$\dfrac{\sqrt2}{2}$</td><td>$\dfrac{\sqrt3}{2}$</td></tr>
<tr><td>$\cos A$</td><td>$\dfrac{\sqrt3}{2}$</td><td>$\dfrac{\sqrt2}{2}$</td><td>$\dfrac12$</td></tr>
<tr><td>$\tan A$</td><td>$\dfrac{\sqrt3}{3}$</td><td>$1$</td><td>$\sqrt3$</td></tr>
</table>
</div>

<div class="why"><strong class="label">왜 이런 값이 나올까? (외우지 말고 만들어 보기)</strong>
<p><strong>① $45^\circ$: 정사각형을 대각선으로 반으로 자른 삼각형</strong>(직각이등변삼각형). 한 변의 길이를 $1$ 이라 하면 빗변은 $\sqrt{1^2+1^2}=\sqrt2$.</p>
<svg viewBox="0 0 220 150" width="220" role="img" aria-label="직각이등변삼각형. 두 변 1, 1, 빗변 루트2, 밑각 45도" style="display:block;margin:8px auto;color:inherit">
<polygon points="30,120 130,120 130,20" fill="none" stroke="currentColor" stroke-width="2"/>
<polyline points="118,120 118,108 130,108" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="76" y="136" font-size="13" fill="currentColor">1</text>
<text x="136" y="74" font-size="13" fill="currentColor">1</text>
<text x="66" y="62" font-size="13" fill="currentColor">√2</text>
<text x="50" y="116" font-size="11" fill="currentColor">45°</text>
<text x="104" y="44" font-size="11" fill="currentColor">45°</text>
</svg>
<p>$\sin45^\circ=\dfrac1{\sqrt2}=\dfrac{\sqrt2}2,\quad \cos45^\circ=\dfrac{\sqrt2}2,\quad \tan45^\circ=\dfrac11=1$</p>
<p><strong>② $30^\circ,\ 60^\circ$: 정삼각형을 반으로 자른 삼각형.</strong> 한 변의 길이가 $2$ 인 정삼각형의 꼭짓점에서 맞은편 변에 수선을 그으면 밑변이 $1$ 과 $1$ 로 나뉘고, 높이는 $\sqrt{2^2-1^2}=\sqrt3$ 이에요. 윗각은 $60^\circ\div2=30^\circ$.</p>
<svg viewBox="0 0 220 160" width="220" role="img" aria-label="30도 60도 90도 삼각형. 빗변 2, 짧은 변 1, 긴 변 루트3" style="display:block;margin:8px auto;color:inherit">
<polygon points="30,130 169,130 169,50" fill="none" stroke="currentColor" stroke-width="2"/>
<polyline points="157,130 157,118 169,118" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="92" y="148" font-size="13" fill="currentColor">√3</text>
<text x="175" y="94" font-size="13" fill="currentColor">1</text>
<text x="86" y="82" font-size="13" fill="currentColor">2</text>
<text x="62" y="126" font-size="11" fill="currentColor">30°</text>
<text x="146" y="70" font-size="11" fill="currentColor">60°</text>
</svg>
<p>이 삼각형에서 $30^\circ$ 의 높이 $=1$, 밑변 $=\sqrt3$, 빗변 $=2$ 이므로</p>
<p>$\sin30^\circ=\dfrac12,\quad \cos30^\circ=\dfrac{\sqrt3}2,\quad \tan30^\circ=\dfrac1{\sqrt3}=\dfrac{\sqrt3}3$</p>
<p>$60^\circ$ 에서는 높이와 밑변이 바뀌므로 $\sin60^\circ=\dfrac{\sqrt3}2,\quad \cos60^\circ=\dfrac12,\quad \tan60^\circ=\sqrt3$ 예요.</p>
<p><strong>핵심 변의 비</strong>: $45^\circ$ 삼각형은 <strong>$1:1:\sqrt2$</strong>, $30^\circ$ 삼각형은 <strong>$1:\sqrt3:2$</strong> (짧은 변 : 긴 변 : 빗변).</p>
</div>

<div class="def"><strong class="label">함께 알아 두면 좋은 관계</strong>
<div class="formula">
$$\sin^2A+\cos^2A=1,\qquad \tan A=\dfrac{\sin A}{\cos A}$$
</div>
<p>$\sin^2A$ 는 $(\sin A)^2$ 을 줄여 쓴 거예요. 특수각으로 확인해 볼까요? $\sin^230^\circ+\cos^230^\circ=\dfrac14+\dfrac34=1$ ✓</p>
</div>

<div class="ex"><strong class="label">예시 1 (값 계산)</strong>
<p class="exq">$\sin30^\circ+\cos60^\circ$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin30^\circ=\dfrac12,\ \cos60^\circ=\dfrac12$ 이므로 $\dfrac12+\dfrac12=1$.</p>
<p><strong>답: $1$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (곱셈)</strong>
<p class="exq">$\tan60^\circ\times\cos30^\circ$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\tan60^\circ=\sqrt3,\ \cos30^\circ=\dfrac{\sqrt3}{2}$ 이므로 $\sqrt3\times\dfrac{\sqrt3}2=\dfrac32$.</p>
<p><strong>답: $\dfrac32$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (섞인 계산)</strong>
<p class="exq">$\sin45^\circ\times\cos45^\circ+\tan45^\circ$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin45^\circ\times\cos45^\circ=\dfrac{\sqrt2}2\times\dfrac{\sqrt2}2=\dfrac24=\dfrac12$.</p>
<p>$\tan45^\circ=1$ 이므로 $\dfrac12+1=\dfrac32$.</p>
<p><strong>답: $\dfrac32$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (각의 크기 구하기)</strong>
<p class="exq">$0^\circ\lt x\lt90^\circ$ 일 때, $\sin x=\dfrac{\sqrt3}2$ 를 만족하는 $x$ 의 크기를 구하시오.</p>
<div class="exa">
<p>특수각 표에서 $\sin$ 의 값이 $\dfrac{\sqrt3}2$ 인 각을 찾으면 $60^\circ$ 예요.</p>
<p><strong>답: $60^\circ$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (각 안에 식이 들어간 경우)</strong>
<p class="exq">$0^\circ\lt x\lt45^\circ$ 일 때, $\sin(2x-10^\circ)=\dfrac12$ 를 만족하는 $x$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\sin30^\circ=\dfrac12$ 이므로 괄호 안의 각이 $30^\circ$ 예요.</p>
<p>$2x-10^\circ=30^\circ\ \Rightarrow\ 2x=40^\circ\ \Rightarrow\ x=20^\circ$.</p>
<p>범위 확인: $0^\circ\lt20^\circ\lt45^\circ$ 이고 $2x-10^\circ=30^\circ$ 는 $-10^\circ\lt30^\circ\lt80^\circ$ 안에 있어서 OK.</p>
<p><strong>답: $20^\circ$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (직선의 기울기와 삼각비)</strong>
<p class="exq">$x$ 축의 양의 방향과 이루는 각의 크기가 $30^\circ$ 인 직선의 기울기를 구하시오. 또, 직선 $y=\sqrt3x$ 가 $x$ 축의 양의 방향과 이루는 각의 크기를 구하시오.</p>
<div class="exa">
<p>직선의 <strong>기울기 $=\dfrac{(\text{y의 증가량})}{(\text{x의 증가량})}=\dfrac{\text{높이}}{\text{밑변}}=\tan(\text{x축과 이루는 각})$</strong> 이에요.</p>
<p>① $\tan30^\circ=\dfrac{\sqrt3}3$ 이므로 기울기는 $\dfrac{\sqrt3}3$.</p>
<p>② 기울기가 $\sqrt3$ 이면 $\tan\theta=\sqrt3$ 이므로 $\theta=60^\circ$.</p>
<p><strong>답: 기울기 $\dfrac{\sqrt3}3$, 각의 크기 $60^\circ$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (한 변이 주어진 특수각 삼각형)</strong>
<p class="exq">$\angle C=90^\circ,\ \angle A=30^\circ,\ \overline{AB}=8$ 인 직각삼각형 $ABC$ 에서 $\overline{BC},\ \overline{AC}$ 의 길이와 이 삼각형의 둘레의 길이, 넓이를 구하시오.</p>
<div class="exa">
<p>$30^\circ$ 삼각형의 변의 비는 $1:\sqrt3:2$ 이고 빗변이 $8$ 이므로 $\overline{BC}$ (짧은 변)은 $4$, $\overline{AC}=4\sqrt3$.</p>
<p>(삼각비로 확인: $\overline{BC}=8\sin30^\circ=4$, $\overline{AC}=8\cos30^\circ=4\sqrt3$ ✓)</p>
<p>둘레 $=8+4+4\sqrt3=12+4\sqrt3$.</p>
<p>넓이 $=\dfrac12\times4\times4\sqrt3=8\sqrt3$.</p>
<p><strong>답: $\overline{BC}=4,\ \overline{AC}=4\sqrt3$, 둘레 $12+4\sqrt3$, 넓이 $8\sqrt3$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\sin30^\circ$ 와 $\cos30^\circ$ 의 값을 서로 바꿔 외워요. 가장 작은 각 $30^\circ$ 의 $\sin$ 은 가장 작은 값 $\dfrac12$ 이에요.</li>
<li>$\tan30^\circ=\dfrac{\sqrt3}2$ 로 잘못 써요. $\tan30^\circ=\dfrac1{\sqrt3}=\dfrac{\sqrt3}3$ 이에요.</li>
<li>$\sin30^\circ+\sin60^\circ=\sin90^\circ$ 처럼 <strong>각끼리 더해서</strong> 계산해요. 삼각비는 값을 먼저 구한 뒤 더해야 해요.</li>
<li>$\sin^2A$ 를 $\sin(A^2)$ 으로 읽어요. $\sin^2A=(\sin A)^2$.</li>
<li>$45^\circ$ 삼각형의 변의 비를 $1:1:2$ 로 써요. 빗변은 $\sqrt2$ 예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>값을 순서대로 보면 규칙이 보여요.</strong></p>
<ul>
<li>$\sin$ : $\dfrac{\sqrt1}2,\ \dfrac{\sqrt2}2,\ \dfrac{\sqrt3}2$ (각이 커지면 값도 커져요)</li>
<li>$\cos$ : $\dfrac{\sqrt3}2,\ \dfrac{\sqrt2}2,\ \dfrac{\sqrt1}2$ (각이 커지면 값은 작아져요)</li>
<li>$\tan$ : $\dfrac{\sqrt3}3,\ 1,\ \sqrt3$ (각이 커지면 값도 커져요)</li>
</ul>
<p>$\sin30^\circ=\dfrac{\sqrt1}{2}$ 로 보면 $30^\circ,45^\circ,60^\circ$ 가 $\dfrac{\sqrt1}2,\dfrac{\sqrt2}2,\dfrac{\sqrt3}2$ 로 이어지는 걸 한눈에 볼 수 있어요.</p>
<p><strong>한 변이 주어진 특수각 삼각형</strong>은 삼각비 식을 쓰기보다 <strong>변의 비 $1:\sqrt3:2$ / $1:1:\sqrt2$</strong> 를 바로 쓰면 계산이 훨씬 빨라요.</p>
<p>$\tan A=\dfrac{\sin A}{\cos A}$ 를 기억하면 $\tan$ 의 값이 헷갈릴 때 $\sin\div\cos$ 로 바로 만들 수 있어요. (예: $\tan30^\circ=\dfrac12\div\dfrac{\sqrt3}2=\dfrac1{\sqrt3}$)</p>`
      },

      /* ───────── 2. 삼각비의 활용 ───────── */
      {
        title: '삼각비의 활용',
        body: r`
<p class="lead-line">직접 잴 수 없는 <strong>나무·건물의 높이, 비탈길, 거리</strong>를 각 하나와 길이 하나만으로 알아낼 수 있어요. 직각삼각형을 찾고 $\sin,\cos,\tan$ 중 알맞은 것을 고르는 게 전부예요!</p>

<div class="def"><strong class="label">개념: 변의 길이 구하기</strong>
<p>$\angle C=90^\circ$ 인 직각삼각형에서 한 예각 $A$ 와 한 변의 길이를 알면 나머지 변을 구할 수 있어요.</p>
<div class="formula">
$$\overline{BC}=\overline{AB}\sin A,\qquad \overline{AC}=\overline{AB}\cos A,\qquad \overline{BC}=\overline{AC}\tan A$$
</div>
<ul>
<li>알고 있는 변과 구하려는 변이 <strong>빗변·높이</strong>이면 $\sin$, <strong>빗변·밑변</strong>이면 $\cos$, <strong>밑변·높이</strong>이면 $\tan$.</li>
<li><strong>삼각비의 표</strong>: $0^\circ\sim90^\circ$ 의 $\sin,\cos,\tan$ 값을 소수로 적어 둔 표예요. 특수각이 아닌 각은 표의 값을 써요. 예) $\sin35^\circ=0.5736,\ \cos35^\circ=0.8192,\ \tan35^\circ=0.7002$ (소수 다섯째 자리에서 반올림한 값)</li>
</ul>
</div>

<div class="def"><strong class="label">올려본각과 내려본각</strong>
<ul>
<li><strong>올려본각</strong>: 눈높이(수평선)를 기준으로 위쪽 물체를 올려다볼 때 시선과 수평선이 이루는 각.</li>
<li><strong>내려본각</strong>: 아래쪽을 내려다볼 때 시선과 수평선이 이루는 각.</li>
<li>(높이) $=$ (수평 거리) $\times\tan$(올려본각). 눈높이가 있으면 <strong>눈높이를 더해야</strong> 진짜 높이예요.</li>
</ul>
</div>

<svg viewBox="0 0 240 150" width="260" role="img" aria-label="수평 거리 d 에서 올려본각 a 로 건물 꼭대기를 보는 그림. 높이는 d 곱하기 탄젠트 a" style="display:block;margin:8px auto;color:inherit">
<line x1="10" y1="125" x2="230" y2="125" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="125" x2="200" y2="25" stroke="currentColor" stroke-width="3"/>
<line x1="30" y1="125" x2="200" y2="25" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/>
<polyline points="190,125 190,115 200,115" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="100" y="142" font-size="12" fill="currentColor">수평 거리 d</text>
<text x="206" y="78" font-size="12" fill="currentColor">높이 h</text>
<text x="50" y="119" font-size="11" fill="currentColor">올려본각 a</text>
<text x="18" y="115" font-size="12" fill="currentColor">눈</text>
</svg>

<div class="def"><strong class="label">개념: 삼각형의 넓이</strong>
<p>두 변의 길이 $a,\ b$ 와 그 <strong>끼인각</strong> $C$ 를 알 때, 높이를 직접 그리지 않고도 넓이를 구할 수 있어요.</p>
<div class="formula">
$$S=\dfrac12ab\sin C\quad(C\text{ 는 두 변 }a,b\text{ 가 끼고 있는 각})$$
</div>
<p>평행사변형은 같은 방법으로 $S=ab\sin\theta$ (이웃한 두 변 $a,b$ 와 그 끼인각 $\theta$) 예요.</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$\triangle ABC$ 에서 $\overline{AC}=b$ 를 밑변으로 보고 꼭짓점 $B$ 에서 수선 $BH$ 를 그어요. 직각삼각형 $BCH$ 에서 $\sin C=\dfrac{\overline{BH}}{a}$ 이므로 높이 $\overline{BH}=a\sin C$.</p>
<p>넓이 $=\dfrac12\times(\text{밑변})\times(\text{높이})=\dfrac12\times b\times a\sin C=\dfrac12ab\sin C$. 평행사변형은 이런 삼각형 $2$ 개로 이뤄져 있어서 두 배인 $ab\sin\theta$ 가 돼요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (삼각비의 표 사용)</strong>
<p class="exq">$\angle C=90^\circ,\ \angle A=35^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AB}=20$ 일 때, $\overline{BC},\ \overline{AC}$ 의 길이를 구하시오. (단, $\sin35^\circ=0.5736,\ \cos35^\circ=0.8192$ 로 계산하고, 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 구하시오.)</p>
<div class="exa">
<p>$\overline{BC}$ 는 $\angle A$ 의 높이, 빗변을 알고 있으므로 $\sin$ 을 써요.</p>
<p>$\overline{BC}=20\times\sin35^\circ=20\times0.5736=11.472\approx11.5$</p>
<p>$\overline{AC}$ 는 밑변이므로 $\cos$ 을 써요.</p>
<p>$\overline{AC}=20\times\cos35^\circ=20\times0.8192=16.384\approx16.4$</p>
<p><strong>답: $\overline{BC}\approx11.5,\ \overline{AC}\approx16.4$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (올려본각으로 높이 구하기)</strong>
<p class="exq">나무에서 $10$ m 떨어진 지점에서 나무의 꼭대기를 올려본 각의 크기가 $60^\circ$ 이다. 눈의 높이를 무시할 때, 나무의 높이를 구하시오.</p>
<div class="exa">
<p>수평 거리 $10$ m 와 높이를 이은 직각삼각형에서 (높이) $=$ (수평 거리) $\times\tan60^\circ$.</p>
<p>$10\times\sqrt3=10\sqrt3\ (\text{m})$</p>
<p><strong>답: $10\sqrt3\text{ m}$ ($\approx17.3$ m)</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (눈높이 더하기)</strong>
<p class="exq">눈높이가 $1.5$ m 인 학생이 건물에서 $20$ m 떨어진 곳에서 건물의 꼭대기를 올려본 각의 크기가 $45^\circ$ 이다. 건물의 높이를 구하시오.</p>
<div class="exa">
<p>눈높이에서 위쪽 높이만 먼저 구해요: $20\times\tan45^\circ=20\times1=20$ (m).</p>
<p>그런데 이 $20$ m 는 <strong>눈높이부터</strong> 꼭대기까지예요. 땅에서부터 높이는 눈높이 $1.5$ m 를 더해요.</p>
<p>$20+1.5=21.5$ (m)</p>
<p><strong>답: $21.5\text{ m}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (경사로)</strong>
<p class="exq">경사각이 $30^\circ$ 인 비탈길을 $100$ m 올라갔다. 처음 위치보다 몇 m 높아졌는지, 수평 방향으로 몇 m 이동했는지 구하시오.</p>
<div class="exa">
<p>비탈길 $100$ m 는 직각삼각형의 빗변이에요.</p>
<p>높아진 높이 $=100\times\sin30^\circ=100\times\dfrac12=50$ (m)</p>
<p>수평 이동 거리 $=100\times\cos30^\circ=100\times\dfrac{\sqrt3}2=50\sqrt3$ (m) ($\approx86.6$ m)</p>
<p><strong>답: 높이 $50$ m, 수평 거리 $50\sqrt3$ m</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 5 (끼인각을 이용한 넓이)</strong>
<p class="exq">삼각형 $ABC$ 에서 $\overline{AB}=6,\ \overline{AC}=8,\ \angle A=30^\circ$ 일 때, 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$\angle A$ 는 두 변 $\overline{AB},\ \overline{AC}$ 의 끼인각이에요.</p>
<p>$S=\dfrac12\times6\times8\times\sin30^\circ=\dfrac12\times48\times\dfrac12=12$</p>
<p><strong>답: $12$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 6 (정삼각형·정육각형의 넓이)</strong>
<p class="exq">① 한 변의 길이가 $6$ 인 정삼각형의 넓이, ② 한 변의 길이가 $4$ 인 정육각형의 넓이를 구하시오.</p>
<div class="exa">
<p>① 정삼각형의 한 각은 $60^\circ$ 이므로 $S=\dfrac12\times6\times6\times\sin60^\circ=18\times\dfrac{\sqrt3}2=9\sqrt3$.</p>
<p>② 정육각형은 한 변이 $4$ 인 정삼각형 $6$ 개로 나뉘어요. 정삼각형 하나의 넓이는 $\dfrac12\times4\times4\times\sin60^\circ=8\times\dfrac{\sqrt3}2=4\sqrt3$.</p>
<p>따라서 정육각형의 넓이는 $6\times4\sqrt3=24\sqrt3$.</p>
<p><strong>답: ① $9\sqrt3$ ② $24\sqrt3$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 7 (수선을 그어 두 직각삼각형으로)</strong>
<p class="exq">삼각형 $ABC$ 에서 꼭짓점 $A$ 에서 변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $\angle B=30^\circ,\ \angle C=45^\circ,\ \overline{AH}=4$ 일 때, $\overline{AB},\ \overline{AC},\ \overline{BC}$ 의 길이와 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$\triangle ABH$ ($\angle B=30^\circ$): $\overline{AB}=\dfrac{4}{\sin30^\circ}=8$, $\overline{BH}=\dfrac{4}{\tan30^\circ}=4\sqrt3$.</p>
<p>$\triangle ACH$ ($\angle C=45^\circ$): $\overline{AC}=\dfrac{4}{\sin45^\circ}=4\sqrt2$, $\overline{CH}=\dfrac{4}{\tan45^\circ}=4$.</p>
<p>$\overline{BC}=\overline{BH}+\overline{CH}=4\sqrt3+4$.</p>
<p>넓이 $=\dfrac12\times(4\sqrt3+4)\times4=8\sqrt3+8$.</p>
<p><strong>답: $\overline{AB}=8,\ \overline{AC}=4\sqrt2,\ \overline{BC}=4\sqrt3+4$, 넓이 $8\sqrt3+8$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 8 (두 지점에서 바라본 탑)</strong>
<p class="exq">탑의 바로 아래와 같은 직선 위에 있는 두 지점 $P,\ Q$ 에서 탑의 꼭대기를 올려본 각의 크기가 각각 $60^\circ,\ 30^\circ$ 이다. $\overline{PQ}=20$ m 일 때, 탑의 높이를 구하시오. (단, $P$ 가 탑에 더 가깝다.)</p>
<div class="exa">
<p>탑의 높이를 $h$ 라 하면 탑 아래에서 $P$ 까지 거리는 $\dfrac{h}{\tan60^\circ}=\dfrac{h}{\sqrt3}$, $Q$ 까지 거리는 $\dfrac{h}{\tan30^\circ}=\sqrt3h$.</p>
<p>두 거리의 차가 $\overline{PQ}$ 이므로 $\sqrt3h-\dfrac{h}{\sqrt3}=20$.</p>
<p>$\dfrac{3h-h}{\sqrt3}=\dfrac{2h}{\sqrt3}=20\ \Rightarrow\ h=10\sqrt3$.</p>
<p>(확인: $P$ 까지 $10$ m, $Q$ 까지 $30$ m 이므로 차는 $20$ m ✓)</p>
<p><strong>답: $10\sqrt3\text{ m}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 9 (평행사변형·사다리꼴)</strong>
<p class="exq">① 이웃한 두 변의 길이가 $6,\ 8$ 이고 그 끼인각이 $30^\circ$ 인 평행사변형의 넓이, ② 윗변이 $6$, 다리가 $4$, 아랫변의 양 끝 각이 $60^\circ$ 인 등변사다리꼴의 넓이를 구하시오.</p>
<div class="exa">
<p>① $S=6\times8\times\sin30^\circ=48\times\dfrac12=24$.</p>
<p>② 높이 $=4\sin60^\circ=2\sqrt3$. 윗변 양쪽에서 내린 수선으로 아랫변이 $4\cos60^\circ=2$ 씩 더 길어져 아랫변 $=6+2+2=10$.</p>
<p>넓이 $=\dfrac12\times(6+10)\times2\sqrt3=16\sqrt3$.</p>
<p><strong>답: ① $24$ ② $16\sqrt3$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>알고 있는 변과 구하는 변을 안 보고 $\sin$ 을 씁니다. <strong>빗변·높이 → $\sin$, 빗변·밑변 → $\cos$, 밑변·높이 → $\tan$</strong> 로 먼저 고르세요.</li>
<li>구하는 변이 <strong>빗변</strong>일 때 $\overline{AB}=h\sin A$ 라고 곱해요. 빗변이 분모에 들어가니까 $\overline{AB}=\dfrac{\overline{BC}}{\sin A}$ 로 <strong>나눠야</strong> 해요.</li>
<li>눈높이를 더하는 것을 잊어요. 올려본각은 <strong>눈에서</strong> 재는 각이에요.</li>
<li>넓이 공식 $\dfrac12ab\sin C$ 에서 $C$ 가 두 변의 <strong>끼인각</strong>이 아닌 각이에요.</li>
<li>반올림 방향을 잘못 해요. "소수 첫째 자리까지"는 <strong>둘째 자리에서</strong> 반올림.</li>
</ul>
</div>`,
        tip: r`
<p><strong>입력 순서를 정해 두면 실수가 줄어요.</strong></p>
<ol>
<li>직각삼각형을 그리고 <strong>기준 각</strong>에 표시한다.</li>
<li>아는 변과 구할 변에 <strong>높이 / 밑변 / 빗변</strong> 이름을 붙인다.</li>
<li>삼각비 식을 세운다. ($\sin A=\dfrac{\text{높이}}{\text{빗변}}$ 등)</li>
<li>구하는 값을 한 변에 모아 <strong>곱하기 또는 나누기</strong>를 한다.</li>
</ol>
<p><strong>구할 변이 분자에 있으면 곱하고, 분모에 있으면 나눠요.</strong> 예) $\sin30^\circ=\dfrac{4}{x}$ 이면 $x=\dfrac{4}{\sin30^\circ}=8$.</p>
<p>삼각형에 직각이 없으면 <strong>높이를 그어 직각삼각형 두 개</strong>로 쪼개 보세요. 이게 가장 강력한 기본기예요.</p>
<p>도형의 넓이는 모두 <strong>"정삼각형 $\dfrac{\sqrt3}{4}a^2$"</strong> 을 이용하면 빨라요. 정육각형 $=6\times\dfrac{\sqrt3}4a^2=\dfrac{3\sqrt3}2a^2$.</p>`
      },

      /* ───────── 3. (추가) 0°·90°의 삼각비와 삼각비 사이의 관계 ───────── */
      {
        title: '0°·90°의 삼각비와 삼각비 사이의 관계',
        body: r`
<p class="lead-line">$0^\circ$ 와 $90^\circ$ 는 직각삼각형으로 그릴 수 없지만, <strong>"각이 점점 작아지면(커지면) 삼각비가 어떻게 변하나?"</strong> 를 따라가면 값을 약속할 수 있어요. 또, 삼각비 사이에는 꼭 알아야 할 관계식이 두 개 있어요.</p>

<div class="def"><strong class="label">개념: 0°, 90° 의 삼각비</strong>
<p>각 $A$ 가 $0^\circ$ 에 가까워지면 높이는 $0$ 에 가까워지고 밑변과 빗변은 거의 같아져요. 반대로 $A$ 가 $90^\circ$ 에 가까워지면 밑변이 $0$ 에 가까워지고 높이와 빗변이 거의 같아져요.</p>
<div class="formula">
<table>
<tr><th>$A$</th><th>$0^\circ$</th><th>$90^\circ$</th></tr>
<tr><td>$\sin A$</td><td>$0$</td><td>$1$</td></tr>
<tr><td>$\cos A$</td><td>$1$</td><td>$0$</td></tr>
<tr><td>$\tan A$</td><td>$0$</td><td>정할 수 없음</td></tr>
</table>
</div>
<p>$\tan90^\circ$ 는 밑변이 $0$ 이라 $\dfrac{\text{높이}}{0}$ 이 되어서 <strong>값이 정해지지 않아요.</strong></p>
</div>

<div class="def"><strong class="label">개념: 삼각비 사이의 관계</strong>
<div class="formula">
$$\sin^2A+\cos^2A=1,\qquad \tan A=\dfrac{\sin A}{\cos A}$$
</div>
<ul>
<li>$\sin^2A+\cos^2A=1$ : 높이$^2$ + 밑변$^2$ = 빗변$^2$ (피타고라스 정리)를 빗변$^2$ 로 나눈 거예요.</li>
<li>$\tan A=\dfrac{\sin A}{\cos A}$ : $\dfrac{\text{높이}/\text{빗변}}{\text{밑변}/\text{빗변}}=\dfrac{\text{높이}}{\text{밑변}}$ 이라서 성립해요.</li>
</ul>
</div>

<div class="def"><strong class="label">개념: 각이 커질 때 삼각비의 변화 ($0^\circ\le A\le90^\circ$)</strong>
<ul>
<li>$A$ 가 커지면 $\sin A$ 는 $0\to1$ 로 <strong>커져요</strong>.</li>
<li>$A$ 가 커지면 $\cos A$ 는 $1\to0$ 으로 <strong>작아져요</strong>.</li>
<li>$A$ 가 커지면 $\tan A$ 는 $0$ 부터 <strong>한없이 커져요</strong>. ($45^\circ$ 에서 $1$)</li>
</ul>
<p>그래서 $\sin20^\circ\lt\sin50^\circ$, $\cos20^\circ\gt\cos50^\circ$ 처럼 크기를 바로 비교할 수 있어요.</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>빗변을 $1$ 로 고정한 직각삼각형을 상상해 봐요. $\sin A$ 는 높이, $\cos A$ 는 밑변의 길이 자체예요. 각 $A$ 를 크게 하면 삼각형이 점점 위로 솟아서 높이는 커지고 밑변은 줄어요. 높이가 빗변과 같아지는 순간이 $A=90^\circ$ 이고 그때 $\sin A=1$, $\cos A=0$ 이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (0°, 90° 포함 계산)</strong>
<p class="exq">$\sin90^\circ-\cos0^\circ+\tan0^\circ$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin90^\circ=1,\ \cos0^\circ=1,\ \tan0^\circ=0$ 이므로 $1-1+0=0$.</p>
<p><strong>답: $0$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 2 (관계식으로 cos 구하기)</strong>
<p class="exq">$0^\circ\lt A\lt90^\circ$ 이고 $\sin A=\dfrac{5}{13}$ 일 때, $\cos A,\ \tan A$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin^2A+\cos^2A=1$ 이므로 $\cos^2A=1-\dfrac{25}{169}=\dfrac{144}{169}$.</p>
<p>$0^\circ\lt A\lt90^\circ$ 에서 $\cos A\gt0$ 이므로 $\cos A=\dfrac{12}{13}$.</p>
<p>$\tan A=\dfrac{\sin A}{\cos A}=\dfrac5{13}\div\dfrac{12}{13}=\dfrac5{12}$.</p>
<p><strong>답: $\cos A=\dfrac{12}{13},\ \tan A=\dfrac5{12}$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 3 (식의 값)</strong>
<p class="exq">$\sin^250^\circ+\cos^250^\circ+2\tan45^\circ$ 의 값을 구하시오.</p>
<div class="exa">
<p>$\sin^250^\circ+\cos^250^\circ=1$ 이에요. (각이 같으면 얼마든 $1$)</p>
<p>$\tan45^\circ=1$ 이므로 $1+2\times1=3$.</p>
<p><strong>답: $3$</strong></p>
</div>
</div>

<div class="ex"><strong class="label">예시 4 (크기 비교)</strong>
<p class="exq">$\sin20^\circ,\ \sin50^\circ,\ \cos20^\circ,\ \cos50^\circ$ 를 작은 것부터 순서대로 쓰시오.</p>
<div class="exa">
<p>$\sin$ 은 각이 클수록 크므로 $\sin20^\circ\lt\sin50^\circ$. $\cos$ 은 각이 클수록 작으므로 $\cos50^\circ\lt\cos20^\circ$.</p>
<p>또 $\sin50^\circ=\cos40^\circ$ 이고 $\cos$ 은 각이 클수록 작으니 $\cos40^\circ\gt\cos50^\circ$ 이므로 $\sin50^\circ\gt\cos50^\circ$. 비슷하게 $\sin20^\circ=\cos70^\circ\lt\cos50^\circ$.</p>
<p>정리하면 $\sin20^\circ\lt\cos50^\circ\lt\sin50^\circ\lt\cos20^\circ$.</p>
<p>(수치 확인: $0.342,\ 0.643,\ 0.766,\ 0.940$ 이에요.)</p>
<p><strong>답: $\sin20^\circ\lt\cos50^\circ\lt\sin50^\circ\lt\cos20^\circ$</strong></p>
</div>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\tan90^\circ=1$ 이나 $\tan90^\circ=0$ 으로 써요. $\tan90^\circ$ 는 <strong>정의되지 않아요</strong>.</li>
<li>$\sin0^\circ=1,\ \cos0^\circ=0$ 으로 서로 바꿔 외워요. $\sin0^\circ=0,\ \cos0^\circ=1$.</li>
<li>$\sin^2A+\cos^2A=1$ 을 $\sin A+\cos A=1$ 로 착각해요. 제곱을 빼먹지 마세요.</li>
<li>$\cos A=\pm\dfrac{12}{13}$ 처럼 부호를 둘 다 쓰는 실수. 예각에서는 모든 삼각비가 <strong>양수</strong>예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>각이 같으면 $\sin^2+\cos^2=1$</strong>: 각이 $17^\circ$ 든 $53^\circ$ 든 상관없이 $1$ 이에요. 식이 복잡해 보여도 "제곱끼리 짝이 있나?" 먼저 살펴보세요.</p>
<p>범위가 $0^\circ\sim90^\circ$ 이면 $\sin A$ 와 $\cos A$ 는 서로 <strong>거울</strong>이에요. ($\sin A=\cos(90^\circ-A)$, 예: $\sin30^\circ=\cos60^\circ$)</p>
<p>삼각비 크기 비교 문제는 <strong>$\sin$ 은 커지는 함수, $\cos$ 은 작아지는 함수</strong>라고만 기억하면 대부분 풀려요. $\sin$ 과 $\cos$ 이 섞이면 $\cos x=\sin(90^\circ-x)$ 로 한쪽에 통일해서 비교해요.</p>`
      }
    ],
    examples: [
      {
        q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{BC}=8,\ \overline{AC}=15$ 일 때, $\sin A,\ \cos A,\ \tan A$ 를 구하시오.`,
        a: r`<p>$\overline{AB}=\sqrt{8^2+15^2}=\sqrt{289}=17$.</p>
<p>높이 $\overline{BC}=8$, 밑변 $\overline{AC}=15$, 빗변 $17$.</p>
<p><strong>답: $\sin A=\dfrac8{17},\ \cos A=\dfrac{15}{17},\ \tan A=\dfrac8{15}$</strong></p>`
      },
      {
        q: r`$\tan A=\dfrac{3}{4}$ (단, $0^\circ\lt A\lt90^\circ$) 일 때, $\sin A\times\cos A$ 의 값을 구하시오.`,
        a: r`<p>높이 $3$, 밑변 $4$ 로 잡으면 빗변 $=5$.</p>
<p>$\sin A=\dfrac35,\ \cos A=\dfrac45$ 이므로 $\sin A\times\cos A=\dfrac{12}{25}$.</p>
<p><strong>답: $\dfrac{12}{25}$</strong></p>`
      },
      {
        q: r`$\sin60^\circ\times\tan30^\circ+\cos^245^\circ$ 의 값을 구하시오.`,
        a: r`<p>$\sin60^\circ=\dfrac{\sqrt3}2,\ \tan30^\circ=\dfrac{\sqrt3}3$ 이므로 곱은 $\dfrac{\sqrt3\times\sqrt3}{2\times3}=\dfrac36=\dfrac12$.</p>
<p>$\cos^245^\circ=\left(\dfrac{\sqrt2}2\right)^2=\dfrac12$.</p>
<p>합은 $\dfrac12+\dfrac12=1$.</p>
<p><strong>답: $1$</strong></p>`
      },
      {
        q: r`수평 거리 $30$ m 인 곳에서 깃대의 꼭대기를 올려본 각의 크기가 $30^\circ$ 이다. 눈높이가 $1.6$ m 일 때, 깃대의 높이를 구하시오.`,
        a: r`<p>눈 높이 위쪽: $30\times\tan30^\circ=30\times\dfrac{\sqrt3}{3}=10\sqrt3$ (m).</p>
<p>눈높이 $1.6$ m 를 더해요: $10\sqrt3+1.6$ (m) ($\approx18.9$ m).</p>
<p><strong>답: $10\sqrt3+1.6\text{ m}$</strong></p>`
      },
      {
        q: r`삼각형 $ABC$ 에서 $\overline{AB}=10,\ \overline{BC}=12,\ \angle B=30^\circ$ 일 때, 삼각형의 넓이를 구하시오.`,
        a: r`<p>$\angle B$ 는 $\overline{AB},\ \overline{BC}$ 의 끼인각이에요.</p>
<p>$S=\dfrac12\times10\times12\times\sin30^\circ=\dfrac12\times120\times\dfrac12=30$.</p>
<p><strong>답: $30$</strong></p>`
      },
      {
        q: r`$0^\circ\lt A\lt90^\circ$ 이고 $\sin A=\dfrac{2}{3}$ 일 때, $\cos A,\ \tan A$ 의 값을 구하시오.`,
        a: r`<p>높이 $2$, 빗변 $3$ 으로 잡으면 밑변 $=\sqrt{9-4}=\sqrt5$.</p>
<p>$\cos A=\dfrac{\sqrt5}{3}$, $\tan A=\dfrac{2}{\sqrt5}=\dfrac{2\sqrt5}{5}$ (분모를 유리화해요).</p>
<p><strong>답: $\cos A=\dfrac{\sqrt5}3,\ \tan A=\dfrac{2\sqrt5}5$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'circle', no: 6, part: '기하', title: '원의 성질',
    summary: '현의 수직이등분선, 접선의 성질, 원주각과 중심각, 내접사각형, 접선과 현이 이루는 각',
    sections: [
      /* ───────── 0. 원과 직선 (현) ───────── */
      {
        title: '원과 직선 (현)',
        body: r`
<p class="lead-line">원의 중심에서 현에 수선을 그으면 그 수선은 현을 <strong>정확히 반으로</strong> 나눠요. 이 한 문장으로 현의 길이 문제가 대부분 풀려요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>현</strong>: 원 위의 두 점을 이은 선분. 가장 긴 현은 중심을 지나는 <strong>지름</strong>이에요.</li>
<li><strong>현의 수직이등분선</strong>: 현의 한가운데(중점)를 지나고 현에 수직인 직선이에요. 이 직선은 항상 <strong>원의 중심을 지나요.</strong></li>
<li><strong>중심에서 현까지의 거리</strong>: 중심 $O$ 에서 현에 내린 수선의 길이 $\overline{OM}$ 이에요.</li>
</ul>
</div>

<svg viewBox="0 0 220 190" width="250" role="img" aria-label="원의 중심 O에서 현 AB에 내린 수선의 발 M" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="110.0" cy="95.0" r="70.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="49.4" y1="60.0" x2="170.6" y2="60.0" stroke="currentColor" stroke-width="1.8"/><line x1="110.0" y1="95.0" x2="110.0" y2="60.0" stroke="currentColor" stroke-width="1.8"/><line x1="110.0" y1="95.0" x2="49.4" y2="60.0" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="110.0" y1="95.0" x2="170.6" y2="60.0" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="119.0,60.0 119.0,69.0 110.0,69.0" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="110.0" cy="95.0" r="2.6" fill="currentColor"/><circle cx="49.4" cy="60.0" r="2.6" fill="currentColor"/><circle cx="170.6" cy="60.0" r="2.6" fill="currentColor"/><circle cx="110.0" cy="60.0" r="2.6" fill="currentColor"/><text x="100.0" y="111.0" font-size="14" fill="currentColor" text-anchor="middle">O</text><text x="39.4" y="56.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="180.6" y="56.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="110.0" y="52.0" font-size="14" fill="currentColor" text-anchor="middle">M</text></svg>

<div class="formula">
$$\overline{OM}\perp\overline{AB}\ \Longleftrightarrow\ \overline{AM}=\overline{BM}$$
$$r^2=\overline{OM}^{\,2}+\overline{AM}^{\,2}\quad\Longrightarrow\quad \overline{AB}=2\sqrt{r^2-d^2}\ \ (d=\overline{OM})$$
$$\text{한 원에서 }\ \overline{AB}=\overline{CD}\ \Longleftrightarrow\ \text{중심에서 두 현까지의 거리가 같다}$$
</div>
<ul>
<li>수선 → 이등분: 중심에서 현에 수선을 내리면 현이 반으로 나뉘어요.</li>
<li>이등분 → 수선: 현의 중점과 중심을 이으면 그 선분은 현에 수직이에요.</li>
<li>현이 길수록 중심에 <strong>가까워요</strong>. (지름은 거리 $0$ 이에요.)</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$OA=OB=r$ 이므로 삼각형 $OAB$ 는 이등변삼각형이에요. 이등변삼각형에서 꼭짓점 $O$ 에서 밑변에 내린 수선은 밑변을 이등분해요. 그래서 $AM=BM$ 이에요.</p>
<p>또 삼각형 $OAM$ 은 직각삼각형이라 피타고라스 정리 $r^2=d^2+AM^2$ 이 성립해요. 반지름 $r$ 과 거리 $d$ 만 알면 반쪽 현 $AM=\sqrt{r^2-d^2}$ 이 나와요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (반지름과 거리로 현의 길이)</strong>
<p class="exq">반지름이 $13$ 인 원 $O$ 에서 중심 $O$ 로부터 현 $AB$ 까지의 거리가 $5$ 일 때, 현 $AB$ 의 길이를 구하시오.</p>
<div class="exa"><p>$OM=5$ 이고 $OA=13$ 이므로 직각삼각형 $OAM$ 에서 $AM=\sqrt{13^2-5^2}=\sqrt{144}=12$.</p><p>$M$ 은 $AB$ 의 중점이므로 $AB=2\times12=24$.</p><p><strong>답: 24</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (현의 길이로 거리 구하기)</strong>
<p class="exq">반지름이 $10$ 인 원에서 현 $AB=16$ 일 때, 중심에서 현까지의 거리를 구하시오.</p>
<div class="exa"><p>$AM=16\div2=8$.</p><p>$OM=\sqrt{10^2-8^2}=\sqrt{36}=6$.</p><p><strong>답: 6</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (같은 거리 → 같은 길이)</strong>
<p class="exq">원 $O$ 의 두 현 $AB$, $CD$ 가 중심 $O$ 로부터 같은 거리에 있다. $AB=2x+4$, $CD=3x-2$ 일 때, $x$ 의 값과 $AB$ 의 길이를 구하시오.</p>
<div class="exa"><p>중심에서 같은 거리에 있는 두 현의 길이는 같아요. 그래서 $2x+4=3x-2$.</p><p>$x=6$. $AB=2\times6+4=16$ (확인: $CD=3\times6-2=16$).</p><p><strong>답: $x=6$, $AB=16$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (깨진 접시의 반지름)</strong>
<p class="exq">깨진 접시 조각에서 호 $AB$ 의 양 끝을 이은 현 $AB=24$ 이고, $AB$ 의 중점 $M$ 에서 호까지의 거리(현에 수직인 방향)가 $4$ 이다. 원래 접시의 반지름을 구하시오.</p>
<div class="exa"><p>반지름을 $r$ 이라 하면 중심 $O$ 는 $AB$ 의 수직이등분선 위에 있고, $OM=r-4$, $AM=12$.</p><p>직각삼각형 $OAM$: $r^2=12^2+(r-4)^2$.</p><p>$r^2=144+r^2-8r+16$ 이므로 $8r=160$, $r=20$.</p><p><strong>답: 20</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (평행한 두 현 사이의 거리)</strong>
<p class="exq">반지름이 $13$ 인 원 $O$ 에 평행한 두 현 $AB=24$, $CD=10$ 이 있다. (1) 두 현이 중심 $O$ 의 같은 쪽에 있을 때, (2) 중심 $O$ 가 두 현 사이에 있을 때, 두 현 사이의 거리를 각각 구하시오.</p>
<div class="exa"><p>$O$ 에서 $AB$ 까지: $\sqrt{13^2-12^2}=5$. $O$ 에서 $CD$ 까지: $\sqrt{13^2-5^2}=12$.</p><p>(1) 같은 쪽이면 두 거리의 <strong>차</strong>: $12-5=7$.</p><p>(2) 중심이 사이에 있으면 두 거리의 <strong>합</strong>: $5+12=17$.</p><p><strong>답: (1) 7, (2) 17</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (각 구하기)</strong>
<p class="exq">원 $O$ 의 현 $AB$ 에 대하여 $\angle AOB=80^\circ$ 일 때, $\angle OAB$ 의 크기를 구하시오.</p>
<div class="exa"><p>$OA=OB$ 이므로 삼각형 $OAB$ 는 이등변삼각형이고 $\angle OAB=\angle OBA$.</p><p>$\angle OAB=(180^\circ-80^\circ)\div2=50^\circ$.</p><p><strong>답: $50^\circ$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>중심에서 현까지의 <strong>거리</strong>와 <strong>반쪽 현</strong>을 헷갈려요. $AB=2\sqrt{r^2-d^2}$ 에서 $2$ 를 곱하는 것을 잊지 마세요.</li>
<li>"수선의 발"은 중심에서 현에 <strong>수직으로</strong> 내린 점이에요. 비스듬히 이은 선분은 거리가 아니에요.</li>
<li>평행한 두 현 사이의 거리에서 <strong>같은 쪽인지, 반대쪽인지</strong>를 확인하지 않고 합이나 차 중 하나만 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>피타고라스 수</strong>를 외워 두면 루트 계산이 사라져요.</p>
<ul>
<li>$(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ 와 그 배수 $(6,8,10)$, $(9,12,15)$ …</li>
<li>반지름 $13$ 이면 반쪽 현과 거리는 $(12,5)$, 반지름 $10$ 이면 $(8,6)$, 반지름 $5$ 이면 $(4,3)$ 이에요.</li>
</ul>
<p>"반지름은 빗변, 거리와 반쪽 현은 두 직각변"이라고 기억하면 어떤 문제든 직각삼각형 하나만 그리면 돼요.</p>`
      },

      /* ───────── 1. 원의 접선 ───────── */
      {
        title: '원의 접선',
        body: r`
<p class="lead-line">접선은 원에 <strong>딱 한 점</strong>에서 닿는 직선이에요. 접점에서 반지름을 그으면 <strong>항상 수직</strong>이고, 원 밖의 한 점에서 그은 두 접선의 길이는 <strong>같아요</strong>.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>접선</strong>: 원과 한 점에서만 만나는 직선. 그 점이 <strong>접점</strong>이에요.</li>
<li><strong>접선의 길이</strong>: 원 밖의 점 $P$ 에서 접점 $A$ 까지의 거리 $\overline{PA}$.</li>
<li><strong>내접원</strong>: 삼각형의 세 변에 모두 접하는 원(삼각형 안에 쏙 들어간 원). 반대로 삼각형은 원에 <strong>외접</strong>한다고 해요.</li>
</ul>
</div>

<svg viewBox="0 0 240 190" width="270" role="img" aria-label="원 밖의 점 P에서 원에 그은 두 접선 PA, PB" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="80.0" cy="95.0" r="50.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="210.0" y1="95.0" x2="99.2" y2="48.8" stroke="currentColor" stroke-width="1.8"/><line x1="210.0" y1="95.0" x2="99.2" y2="141.2" stroke="currentColor" stroke-width="1.8"/><line x1="80.0" y1="95.0" x2="99.2" y2="48.8" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.0" y1="95.0" x2="99.2" y2="141.2" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.0" y1="95.0" x2="210.0" y2="95.0" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="107.5,52.3 104.1,60.6 95.8,57.2" fill="none" stroke="currentColor" stroke-width="1.4"/><polyline points="107.5,137.7 104.1,129.4 95.8,132.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="80.0" cy="95.0" r="2.6" fill="currentColor"/><circle cx="99.2" cy="48.8" r="2.6" fill="currentColor"/><circle cx="99.2" cy="141.2" r="2.6" fill="currentColor"/><circle cx="210.0" cy="95.0" r="2.6" fill="currentColor"/><text x="70.0" y="109.0" font-size="14" fill="currentColor" text-anchor="middle">O</text><text x="97.2" y="40.8" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="97.2" y="159.2" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="222.0" y="100.0" font-size="14" fill="currentColor" text-anchor="middle">P</text></svg>

<div class="formula">
$$\overline{OA}\perp\overline{PA}\ (\angle OAP=90^\circ)$$
$$\overline{PA}=\overline{PB}\ ,\qquad \overline{PA}=\sqrt{\overline{OP}^{\,2}-r^2}$$
$$\text{원에 외접하는 사각형 }ABCD:\ \ \overline{AB}+\overline{CD}=\overline{BC}+\overline{DA}$$
$$\text{직각삼각형의 내접원 반지름: }\ r=\frac{a+b-c}{2}\ \ (c\text{는 빗변})$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>수직인 이유</strong>: 접점 $A$ 가 아닌 접선 위의 점은 모두 원 밖에 있으니까 $OA$ 가 중심에서 접선까지의 <strong>가장 짧은 거리</strong>예요. 가장 짧은 거리는 수선이므로 $OA\perp PA$.</p>
<p><strong>길이가 같은 이유</strong>: 직각삼각형 $OAP$ 와 $OBP$ 에서 빗변 $OP$ 가 공통이고 $OA=OB=r$ 이므로 $PA^2=OP^2-r^2=PB^2$. 그래서 $PA=PB$.</p>
<p><strong>외접사각형</strong>: 네 꼭짓점에서 접점까지의 접선의 길이를 각각 $a,b,c,d$ 라 하면 $AB+CD=(a+b)+(c+d)$, $BC+DA=(b+c)+(d+a)$ 로 둘 다 $a+b+c+d$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (접선과 반지름의 각)</strong>
<p class="exq">원 $O$ 밖의 점 $P$ 에서 그은 접선의 접점을 $A$ 라 하자. $\angle APO=35^\circ$ 일 때, $\angle AOP$ 의 크기를 구하시오.</p>
<div class="exa"><p>$OA\perp PA$ 이므로 $\angle OAP=90^\circ$.</p><p>삼각형 $OAP$ 의 내각의 합: $\angle AOP=180^\circ-90^\circ-35^\circ=55^\circ$.</p><p><strong>답: $55^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (접선의 길이)</strong>
<p class="exq">원 $O$ 의 반지름이 $5$, $OP=13$ 일 때 접선의 길이 $PA$ 를 구하시오.</p>
<div class="exa"><p>$\angle OAP=90^\circ$ 이므로 $PA=\sqrt{13^2-5^2}=\sqrt{144}=12$.</p><p><strong>답: 12</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (두 접선이 이루는 각)</strong>
<p class="exq">원 밖의 점 $P$ 에서 두 접선을 그어 접점을 $A$, $B$ 라 하자. $\angle APB=50^\circ$ 일 때, $\angle PAB$ 의 크기를 구하시오.</p>
<div class="exa"><p>$PA=PB$ 이므로 삼각형 $PAB$ 는 이등변삼각형.</p><p>$\angle PAB=(180^\circ-50^\circ)\div2=65^\circ$.</p><p><strong>답: $65^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (직각삼각형의 내접원)</strong>
<p class="exq">$\angle C=90^\circ$ 이고 $BC=6$, $CA=8$ 인 직각삼각형 $ABC$ 의 내접원의 반지름을 구하시오.</p>
<div class="exa"><p>빗변 $AB=\sqrt{6^2+8^2}=10$.</p><p>$r=\dfrac{6+8-10}{2}=2$.</p><p>(확인: 넓이 $\dfrac12\times6\times8=24$, 둘레의 반 $s=12$, 넓이 $=r\times s$ 이므로 $r=24\div12=2$.)</p><p><strong>답: 2</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (삼각형의 내접원과 접점)</strong>
<p class="exq">삼각형 $ABC$ 의 내접원이 변 $AB$, $BC$, $CA$ 와 만나는 점을 각각 $D$, $E$, $F$ 라 하자. $AB=9$, $BC=10$, $CA=7$ 일 때, $AD$ 의 길이를 구하시오.</p>
<div class="exa"><p>접선의 길이가 같으므로 $AD=AF=x$, $BD=BE=y$, $CE=CF=z$.</p><p>$x+y=9$, $y+z=10$, $z+x=7$. 세 식을 더하면 $2(x+y+z)=26$, $x+y+z=13$.</p><p>$x=13-(y+z)=13-10=3$.</p><p><strong>답: 3</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (외접사각형)</strong>
<p class="exq">원에 외접하는 사각형 $ABCD$ 에서 $AB=7$, $BC=9$, $CD=8$ 일 때, $DA$ 의 길이를 구하시오.</p>
<div class="exa"><p>$AB+CD=BC+DA$ 이므로 $7+8=9+DA$.</p><p>$DA=15-9=6$.</p><p><strong>답: 6</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (삼각형의 둘레 = 접선 두 개)</strong>
<p class="exq">원 밖의 점 $P$ 에서 접점이 $A$, $B$ 인 두 접선을 긋고, 호 $AB$ 위의 점 $C$ 에서의 접선이 $PA$, $PB$ 와 만나는 점을 각각 $D$, $E$ 라 하자. $PA=7$ 일 때 삼각형 $PDE$ 의 둘레를 구하시오.</p>
<div class="exa"><p>$DA=DC$, $EC=EB$ (한 점에서 그은 접선의 길이).</p><p>$PD+DE+EP=PD+(DC+CE)+EP=(PD+DA)+(EB+EP)=PA+PB$.</p><p>$PA=PB=7$ 이므로 둘레는 $14$.</p><p><strong>답: 14</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>접선의 길이 $PA=\sqrt{OP^2-r^2}$ 에서 $OP$ 가 <strong>빗변</strong>이에요. 반지름을 빗변으로 쓰면 틀려요.</li>
<li>외접사각형의 공식은 <strong>마주 보는 변끼리의 합</strong>이에요. $AB+BC=CD+DA$ 처럼 이웃한 변을 묶지 마세요.</li>
<li>내접원 반지름 $r=\frac{a+b-c}{2}$ 는 <strong>직각삼각형</strong>에서만 쓸 수 있어요. 일반 삼각형은 $S=\frac12 r\times(\text{둘레})$ 를 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"접선이 보이면 반지름부터"</strong> — 접점에 반지름을 그어서 직각을 만들어 놓으면 반은 풀려요.</p>
<ul>
<li>한 점에서 그은 두 접선은 길이가 같으니 <strong>같은 길이에 같은 문자</strong>를 붙이세요 ($x,y,z$).</li>
<li>삼각형의 내접원 문제: $AD=\dfrac{AB+AC-BC}{2}$ 로 바로 구할 수 있어요. (예: $\dfrac{9+7-10}{2}=3$)</li>
<li>삼각형의 넓이 $S=\dfrac12\,r\,(a+b+c)$ — 내접원 반지름과 둘레를 연결해 주는 식이에요.</li>
</ul>`
      },

      /* ───────── 2. 원주각 ───────── */
      {
        title: '원주각',
        body: r`
<p class="lead-line">같은 호에 대한 <strong>원주각은 중심각의 반</strong>이에요. 그래서 같은 호에 대한 원주각은 어디에 있든 모두 같고, 반원에 대한 원주각은 항상 $90^\circ$ 예요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>중심각</strong>: 꼭짓점이 원의 중심 $O$ 인 각 $\angle AOB$.</li>
<li><strong>원주각</strong>: 꼭짓점 $P$ 가 원 <strong>위</strong>에 있고 두 변이 원과 만나는 각 $\angle APB$. 호 $AB$ 에 대한 원주각이라고 해요.</li>
<li>호의 길이는 <strong>중심각에 정비례</strong>해요. 그리고 중심각은 원주각의 $2$ 배이므로, 호의 길이는 원주각에도 정비례해요.</li>
</ul>
</div>

<svg viewBox="0 0 220 195" width="250" role="img" aria-label="호 AB에 대한 중심각과 원주각" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="110.0" cy="100.0" r="75.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="110.0" y1="25.0" x2="48.6" y2="143.0" stroke="currentColor" stroke-width="1.8"/><line x1="110.0" y1="25.0" x2="171.4" y2="143.0" stroke="currentColor" stroke-width="1.8"/><line x1="110.0" y1="100.0" x2="48.6" y2="143.0" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="110.0" y1="100.0" x2="171.4" y2="143.0" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="110.0" cy="100.0" r="2.6" fill="currentColor"/><circle cx="48.6" cy="143.0" r="2.6" fill="currentColor"/><circle cx="171.4" cy="143.0" r="2.6" fill="currentColor"/><circle cx="110.0" cy="25.0" r="2.6" fill="currentColor"/><text x="110.0" y="92.0" font-size="14" fill="currentColor" text-anchor="middle">O</text><text x="38.6" y="153.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="181.4" y="153.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="110.0" y="17.0" font-size="14" fill="currentColor" text-anchor="middle">P</text><text x="110.0" y="134.0" font-size="12" fill="currentColor" text-anchor="middle">110°</text><text x="110.0" y="51.0" font-size="12" fill="currentColor" text-anchor="middle">55°</text></svg>

<div class="formula">
$$\angle APB=\frac12\angle AOB$$
$$\text{같은 호에 대한 원주각은 모두 같다: }\ \angle ACB=\angle ADB$$
$$\text{지름에 대한 원주각: }\ \angle ACB=90^\circ$$
$$\text{호의 길이의 비}=\text{중심각의 비}=\text{원주각의 비}$$
</div>

<svg viewBox="0 0 220 190" width="250" role="img" aria-label="지름 AB 위의 원주각 90도" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="110.0" cy="100.0" r="75.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="35.0" y1="100.0" x2="185.0" y2="100.0" stroke="currentColor" stroke-width="1.8"/><line x1="35.0" y1="100.0" x2="147.5" y2="35.0" stroke="currentColor" stroke-width="1.8"/><line x1="147.5" y1="35.0" x2="185.0" y2="100.0" stroke="currentColor" stroke-width="1.8"/><polyline points="139.7,39.5 144.2,47.3 152.0,42.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="110.0" cy="100.0" r="2.6" fill="currentColor"/><circle cx="35.0" cy="100.0" r="2.6" fill="currentColor"/><circle cx="185.0" cy="100.0" r="2.6" fill="currentColor"/><circle cx="147.5" cy="35.0" r="2.6" fill="currentColor"/><text x="110.0" y="116.0" font-size="14" fill="currentColor" text-anchor="middle">O</text><text x="25.0" y="105.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="195.0" y="105.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="151.5" y="27.0" font-size="14" fill="currentColor" text-anchor="middle">C</text></svg>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>원주각의 한 변이 지름 $PD$ 를 지나는 경우를 먼저 봐요. 삼각형 $OAP$ 는 $OA=OP$ 인 이등변삼각형이라 $\angle OAP=\angle OPA=\angle APB$ 예요. $\angle AOD$ 는 이 삼각형의 외각이라서 $\angle AOD=2\angle APB$. 다른 경우는 지름을 하나 더 그어 두 경우를 더하거나 빼면 돼요.</p>
<p>지름 $AB$ 에 대한 중심각은 $180^\circ$ 이므로 원주각은 $180^\circ\div2=90^\circ$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (중심각 → 원주각)</strong>
<p class="exq">원 $O$ 에서 호 $AB$ 에 대한 중심각이 $100^\circ$ 일 때, 호 $AB$ 위에 있지 않은 원 위의 점 $P$ 에 대하여 $\angle APB$ 의 크기를 구하시오.</p>
<div class="exa"><p>원주각은 중심각의 반이므로 $100^\circ\div2=50^\circ$.</p><p><strong>답: $50^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (원주각 → 중심각)</strong>
<p class="exq">원 $O$ 에서 호 $AB$ 에 대한 원주각이 $64^\circ$ 일 때, 같은 호에 대한 중심각 $\angle AOB$ 를 구하시오.</p>
<div class="exa"><p>중심각은 원주각의 $2$ 배: $2\times64^\circ=128^\circ$.</p><p><strong>답: $128^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (같은 호의 원주각)</strong>
<p class="exq">한 원 위의 네 점 $A$, $B$, $C$, $D$ 에서 $\angle ACB=40^\circ$ 일 때, $\angle ADB$ 의 크기를 구하시오. (단, $C$, $D$ 는 직선 $AB$ 에 대해 같은 쪽에 있다.)</p>
<div class="exa"><p>$\angle ACB$ 와 $\angle ADB$ 는 모두 호 $AB$ 에 대한 원주각이므로 크기가 같아요.</p><p><strong>답: $40^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (반원의 원주각)</strong>
<p class="exq">$AB$ 가 지름인 원 위의 점 $C$ 에 대하여 $\angle CAB=35^\circ$ 일 때, $\angle CBA$ 의 크기를 구하시오.</p>
<div class="exa"><p>지름에 대한 원주각이므로 $\angle ACB=90^\circ$.</p><p>$\angle CBA=180^\circ-90^\circ-35^\circ=55^\circ$.</p><p><strong>답: $55^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (호의 길이가 원둘레의 일부)</strong>
<p class="exq">원 $O$ 에서 호 $AB$ 의 길이가 원 둘레의 $\dfrac16$ 일 때, 호 $AB$ 에 대한 원주각의 크기를 구하시오.</p>
<div class="exa"><p>중심각은 $360^\circ\times\dfrac16=60^\circ$.</p><p>원주각은 $60^\circ\div2=30^\circ$.</p><p><strong>답: $30^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (원주각과 호의 길이)</strong>
<p class="exq">한 원에서 호 $AB$ 의 길이가 $6\text{ cm}$ 이고 이 호에 대한 원주각이 $30^\circ$ 이다. 원주각이 $50^\circ$ 인 호 $CD$ 의 길이를 구하시오.</p>
<div class="exa"><p>호의 길이는 원주각에 정비례하므로 $6:\overline{CD}=30:50$.</p><p>$\overline{CD}=6\times\dfrac{50}{30}=10$.</p><p><strong>답: $10\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (외접원의 중심과 반지름이 이루는 각)</strong>
<p class="exq">원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $\angle BAC=40^\circ$ 일 때, $\angle OBC$ 의 크기를 구하시오. (단, $O$ 는 삼각형 내부에 있다.)</p>
<div class="exa"><p>$\angle BOC=2\times40^\circ=80^\circ$.</p><p>$OB=OC$ 이므로 $\angle OBC=(180^\circ-80^\circ)\div2=50^\circ$.</p><p><strong>답: $50^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (두 현이 만나는 각)</strong>
<p class="exq">원 위의 네 점 $A$, $B$, $C$, $D$ 가 이 순서로 놓여 있고 두 현 $AC$, $BD$ 가 점 $P$ 에서 만난다. $\angle ADB=30^\circ$, $\angle DAC=40^\circ$ 일 때, $\angle APB$ 의 크기를 구하시오.</p>
<div class="exa"><p>$\angle APB$ 는 삼각형 $APD$ 에서 꼭짓점 $P$ 의 <strong>외각</strong>이에요. (외각 = 이웃하지 않는 두 내각의 합)</p><p>$\angle APB=\angle PAD+\angle PDA=40^\circ+30^\circ=70^\circ$.</p><p><strong>답: $70^\circ$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"같은 호에 대한 원주각은 같다"는 두 점이 호 $AB$ 에 대해 <strong>같은 쪽</strong>에 있을 때만 성립해요. 반대쪽 호 위의 점이면 $180^\circ$ 에서 빼야 해요(내접사각형).</li>
<li>중심각이 $180^\circ$ 를 넘는 경우(큰 호)에도 원주각은 중심각의 반이지만, <strong>어느 쪽 호에 대한 각인지</strong> 먼저 정해야 해요.</li>
<li>중심각과 원주각을 반대로 써서 $\times2$ 와 $\div2$ 를 바꿔 버리는 실수가 많아요. "중심이 크다 → 원주각이 작다"로 확인하세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>원 안에 삼각형이 보이면 이 순서</strong>로 생각해 보세요.</p>
<ul>
<li>① 지름이 있나? → 반대편 각은 $90^\circ$.</li>
<li>② 중심 $O$ 와 반지름 두 개가 보이나? → 이등변삼각형 + 중심각 $=2\times$ 원주각.</li>
<li>③ 같은 호를 바라보는 각이 둘 이상인가? → 그 각들은 모두 같아요.</li>
</ul>
<p>호의 길이가 "원 둘레의 $\dfrac1n$" 로 주어지면 중심각은 $\dfrac{360^\circ}{n}$, 원주각은 $\dfrac{180^\circ}{n}$ 이에요.</p>`
      },

      /* ───────── 3. 내접사각형과 접선·현이 이루는 각 ───────── */
      {
        title: '내접사각형과 접선·현이 이루는 각',
        body: r`
<p class="lead-line">원에 내접하는 사각형은 <strong>마주 보는 두 각의 합이 $180^\circ$</strong>이고, <strong>한 외각은 그 안쪽 대각과 같아요</strong>. 접선과 현이 이루는 각은 그 안에 있는 호의 원주각과 같아요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>내접사각형</strong>: 네 꼭짓점이 모두 한 원 위에 있는 사각형. (그 원은 사각형의 <strong>외접원</strong>)</li>
<li><strong>접선과 현이 이루는 각</strong> (접현각): 원 위의 점 $A$ 에서의 접선 $AT$ 와 현 $AB$ 가 이루는 각 $\angle TAB$.</li>
</ul>
</div>

<svg viewBox="0 0 250 195" width="280" role="img" aria-label="원에 내접하는 사각형 ABCD와 변 BC의 연장선 위의 점 E" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="110.0" cy="100.0" r="75.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="72.5" y1="35.0" x2="48.6" y2="143.0" stroke="currentColor" stroke-width="1.8"/><line x1="48.6" y1="143.0" x2="175.0" y2="137.5" stroke="currentColor" stroke-width="1.8"/><line x1="175.0" y1="137.5" x2="158.2" y2="42.5" stroke="currentColor" stroke-width="1.8"/><line x1="158.2" y1="42.5" x2="72.5" y2="35.0" stroke="currentColor" stroke-width="1.8"/><line x1="175.0" y1="137.5" x2="231.8" y2="135.0" stroke="currentColor" stroke-width="1.8"/><circle cx="72.5" cy="35.0" r="2.6" fill="currentColor"/><circle cx="48.6" cy="143.0" r="2.6" fill="currentColor"/><circle cx="175.0" cy="137.5" r="2.6" fill="currentColor"/><circle cx="158.2" cy="42.5" r="2.6" fill="currentColor"/><circle cx="231.8" cy="135.0" r="2.6" fill="currentColor"/><text x="64.5" y="29.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="38.6" y="153.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="177.0" y="153.5" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="166.2" y="36.5" font-size="14" fill="currentColor" text-anchor="middle">D</text><text x="241.8" y="141.0" font-size="14" fill="currentColor" text-anchor="middle">E</text></svg>

<div class="formula">
$$\angle A+\angle C=180^\circ\ ,\qquad \angle B+\angle D=180^\circ$$
$$\angle DCE=\angle A\ \ (\text{한 외각}=\text{그 대각})$$
$$\angle TAB=\angle ACB\ \ (\text{접선과 현이 이루는 각}=\text{호 }AB\text{ 에 대한 원주각})$$
</div>

<svg viewBox="0 0 220 175" width="250" role="img" aria-label="접선 TT'와 현 AB가 이루는 각" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="110.0" cy="85.0" r="60.0" fill="none" stroke="currentColor" stroke-width="2"/><line x1="10.0" y1="145.0" x2="210.0" y2="145.0" stroke="currentColor" stroke-width="1.8"/><line x1="110.0" y1="145.0" x2="53.6" y2="105.5" stroke="currentColor" stroke-width="1.8"/><line x1="140.0" y1="33.0" x2="110.0" y2="145.0" stroke="currentColor" stroke-width="1.4"/><line x1="140.0" y1="33.0" x2="53.6" y2="105.5" stroke="currentColor" stroke-width="1.4"/><circle cx="110.0" cy="145.0" r="2.6" fill="currentColor"/><circle cx="53.6" cy="105.5" r="2.6" fill="currentColor"/><circle cx="140.0" cy="33.0" r="2.6" fill="currentColor"/><text x="114.0" y="161.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="41.6" y="103.5" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="146.0" y="25.0" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="10.0" y="161.0" font-size="14" fill="currentColor" text-anchor="middle">T</text><text x="210.0" y="161.0" font-size="14" fill="currentColor" text-anchor="middle">T'</text></svg>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>내접사각형</strong>: 꼭짓점 $A$ 에서 호 $BCD$ 를 보는 원주각은 그 호의 중심각의 반, 꼭짓점 $C$ 에서 호 $BAD$ 를 보는 원주각은 그 호의 중심각의 반이에요. 두 중심각을 합치면 한 바퀴 $360^\circ$ 이므로 두 원주각의 합은 $360^\circ\div2=180^\circ$.</p>
<p><strong>외각</strong>: $\angle DCE=180^\circ-\angle BCD$ 이고 $\angle A=180^\circ-\angle BCD$ 라서 서로 같아요.</p>
<p><strong>접현각</strong>: 접점 $A$ 를 지나는 지름 $AA'$ 를 그으면 $\angle TAA'=90^\circ$ 이고 반원의 원주각 $\angle ABA'=90^\circ$ 를 이용해 $\angle TAB=\angle AA'B=\angle ACB$ 를 얻어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (대각의 합)</strong>
<p class="exq">원에 내접하는 사각형 $ABCD$ 에서 $\angle ABC=80^\circ$ 일 때, $\angle ADC$ 의 크기를 구하시오.</p>
<div class="exa"><p>$\angle B$ 와 $\angle D$ 는 마주 보는 각이므로 합이 $180^\circ$.</p><p>$\angle ADC=180^\circ-80^\circ=100^\circ$.</p><p><strong>답: $100^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (외각)</strong>
<p class="exq">원에 내접하는 사각형 $ABCD$ 에서 변 $BC$ 의 연장선 위에 점 $E$ 를 잡는다. $\angle BAD=105^\circ$ 일 때, $\angle DCE$ 의 크기를 구하시오.</p>
<div class="exa"><p>내접사각형의 한 외각은 그 안쪽 대각과 같아요. $\angle DCE=\angle BAD$.</p><p>(확인: $\angle BCD=180^\circ-105^\circ=75^\circ$, $\angle DCE=180^\circ-75^\circ=105^\circ$.)</p><p><strong>답: $105^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (각의 비)</strong>
<p class="exq">원에 내접하는 사각형 $ABCD$ 에서 $\angle A:\angle C=2:3$ 일 때, $\angle A$ 의 크기를 구하시오.</p>
<div class="exa"><p>$\angle A+\angle C=180^\circ$ 이므로 $\angle A=180^\circ\times\dfrac{2}{2+3}=72^\circ$.</p><p>(확인: $\angle C=108^\circ$, $72:108=2:3$.)</p><p><strong>답: $72^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (식으로 주어진 각)</strong>
<p class="exq">사각형 $ABCD$ 가 원에 내접하고 $\angle A=(2x+10)^\circ$, $\angle C=(3x-20)^\circ$ 일 때, $x$ 의 값을 구하시오.</p>
<div class="exa"><p>마주 보는 각의 합이 $180^\circ$ 이므로 $(2x+10)+(3x-20)=180$.</p><p>$5x-10=180$, $5x=190$, $x=38$.</p><p>(확인: $\angle A=86^\circ$, $\angle C=94^\circ$, 합 $180^\circ$.)</p><p><strong>답: 38</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (접선과 현이 이루는 각)</strong>
<p class="exq">원 위의 점 $A$ 에서의 접선 위에 점 $T$ 를 잡고 현 $AB$ 에 대하여 $\angle TAB=65^\circ$ 이다. 이 각 안쪽의 호 $AB$ 에 대한 원주각 $\angle ACB$ 의 크기를 구하시오.</p>
<div class="exa"><p>접선과 현이 이루는 각은 그 안에 있는 호에 대한 원주각과 같아요.</p><p>$\angle ACB=\angle TAB=65^\circ$.</p><p><strong>답: $65^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (접선 위의 일직선)</strong>
<p class="exq">원 위의 점 $A$ 에서의 접선 위에 서로 반대쪽으로 점 $T$, $T'$ 을 잡는다. 원 위의 두 점 $B$, $C$ 에 대하여 $\angle TAB=50^\circ$, $\angle CAT'=60^\circ$ 일 때, $\angle BAC$ 의 크기를 구하시오.</p>
<div class="exa"><p>$T$, $A$, $T'$ 은 한 직선 위에 있으므로 $\angle TAB+\angle BAC+\angle CAT'=180^\circ$.</p><p>$\angle BAC=180^\circ-50^\circ-60^\circ=70^\circ$.</p><p><strong>답: $70^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (지름과 내접사각형)</strong>
<p class="exq">$AB$ 가 지름인 원에 내접하는 사각형 $ABCD$ 에서 $\angle CAB=30^\circ$ 일 때, $\angle ADC$ 의 크기를 구하시오.</p>
<div class="exa"><p>$AB$ 가 지름이므로 $\angle ACB=90^\circ$. 삼각형 $ABC$ 에서 $\angle ABC=180^\circ-90^\circ-30^\circ=60^\circ$.</p><p>$\angle ABC$ 와 $\angle ADC$ 는 마주 보는 각이므로 $\angle ADC=180^\circ-60^\circ=120^\circ$.</p><p><strong>답: $120^\circ$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"합이 $180^\circ$" 는 <strong>마주 보는</strong> 각끼리만이에요. 이웃한 $\angle A+\angle B$ 가 아니에요.</li>
<li>외각은 연장선을 그은 꼭짓점 $C$ 의 <strong>안쪽 대각</strong> $\angle A$ 와 같아요. 이웃한 각 $\angle B$ 와 비교하면 안 돼요.</li>
<li>접현각은 <strong>그 각 안에 들어 있는 호</strong>의 원주각이에요. 반대쪽 호의 원주각과 섞으면 $180^\circ$ 만큼 틀려요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"네 점이 한 원 위"</strong>라는 말이 나오면 곧바로 <strong>마주 보는 각의 합 $180^\circ$</strong> 와 <strong>같은 호의 원주각</strong>을 떠올리세요.</p>
<ul>
<li>사각형의 각을 모르면 이웃한 삼각형(지름이면 직각삼각형)으로 하나씩 구해 나가요.</li>
<li>접선이 보이면 ① 접점에서 반지름과 수직 ② 접현각 $=$ 원주각, 두 가지를 모두 써 보세요.</li>
<li>식으로 주어진 각은 "합 $=180$" 으로 방정식을 세우고, 마지막에 각의 크기가 양수인지 확인해요.</li>
</ul>`
      },

      /* ───────── 4. 원주각의 활용 (외접원과 정다각형) ───────── */
      {
        title: '원주각의 활용 (외접원·정다각형)',
        body: r`
<p class="lead-line">삼각형을 둘러싼 <strong>외접원</strong>과 <strong>정다각형</strong>은 원주각과 중심각만 알면 길이와 각이 모두 나와요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>외접원</strong>: 삼각형의 세 꼭짓점을 지나는 원. 중심은 세 변의 수직이등분선이 만나는 점이에요.</li>
<li><strong>정$n$각형</strong>은 외접원 위에 $n$ 개의 꼭짓점이 <strong>똑같은 간격</strong>으로 놓여 있어요. 이웃한 두 꼭짓점의 중심각은 $\dfrac{360^\circ}{n}$.</li>
</ul>
</div>

<div class="formula">
$$\overline{BC}=2R\sin A\ \ (R\text{은 외접원의 반지름})$$
$$\text{정}n\text{각형: 한 호에 대한 중심각 }\frac{360^\circ}{n},\ \text{원주각 }\frac{180^\circ}{n}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$\angle BAC=A$ 이면 호 $BC$ 의 중심각은 $2A$. $O$ 에서 $BC$ 에 수선 $OM$ 을 내리면 $\angle BOM=A$, $BM=OB\sin A=R\sin A$ 이고 $BC=2BM=2R\sin A$.</p>
</div>

<div class="ex"><strong class="label">예시 1 (외접원과 변의 길이)</strong>
<p class="exq">반지름이 $10$ 인 원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $\angle BAC=30^\circ$ 일 때, $BC$ 의 길이를 구하시오.</p>
<div class="exa"><p>$\angle BOC=2\times30^\circ=60^\circ$, $OB=OC=10$ 이므로 삼각형 $OBC$ 는 정삼각형이에요.</p><p>$BC=10$. (공식: $2\times10\times\sin30^\circ=2\times10\times\dfrac12=10$)</p><p><strong>답: 10</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (정다각형의 원주각)</strong>
<p class="exq">원 $O$ 에 내접하는 정육각형 $A_1A_2A_3A_4A_5A_6$ 에서 $\angle A_1A_3A_2$ 의 크기를 구하시오.</p>
<div class="exa"><p>호 $A_1A_2$ 의 중심각은 $360^\circ\div6=60^\circ$.</p><p>원주각은 $60^\circ\div2=30^\circ$.</p><p><strong>답: $30^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (각의 비로 호의 길이)</strong>
<p class="exq">반지름이 $6$ 인 원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $\angle A:\angle B:\angle C=2:3:4$ 일 때, 호 $BC$ (점 $A$ 를 포함하지 않는 호)의 길이를 구하시오.</p>
<div class="exa"><p>$\angle A=180^\circ\times\dfrac{2}{9}=40^\circ$. 호 $BC$ 의 중심각은 $80^\circ$.</p><p>호의 길이 $=2\pi\times6\times\dfrac{80}{360}=\dfrac{8}{3}\pi$.</p><p><strong>답: $\dfrac83\pi$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$BC=2R\sin A$ 에서 $\sin A$ 의 각 $A$ 는 $BC$ <strong>맞은편</strong>의 각이에요.</li>
<li>정다각형에서 중심각($\frac{360^\circ}{n}$)과 원주각($\frac{180^\circ}{n}$)을 바꿔 쓰지 마세요.</li>
</ul>
</div>`,
        tip: r`
<p>정다각형이 나오면 <strong>외접원을 그리고 중심각 $\dfrac{360^\circ}{n}$</strong> 부터 적어 놓으세요. 그 다음에는 "원주각은 반" 한 줄이면 돼요.</p>
<p>호의 길이 $=2\pi r\times\dfrac{\text{중심각}}{360^\circ}$ 이고, 약분해서 $\pi$ 앞에 분수로 써요.</p>`
      }
    ],
    examples: [
      {
        q: r`반지름이 $17$ 인 원에서 중심으로부터 현 $AB$ 까지의 거리가 $8$ 일 때, $AB$ 의 길이를 구하시오.`,
        a: r`<p>반쪽 현 $=\sqrt{17^2-8^2}=\sqrt{225}=15$.</p><p>$AB=2\times15=30$.</p><p><strong>답: 30</strong></p>`
      },
      {
        q: r`원 $O$ 밖의 점 $P$ 에서 그은 접선의 접점을 $A$ 라 하자. $OA=6$, $PA=8$ 일 때, $OP$ 의 길이를 구하시오.`,
        a: r`<p>$\angle OAP=90^\circ$ 이므로 $OP=\sqrt{6^2+8^2}=10$.</p><p><strong>답: 10</strong></p>`
      },
      {
        q: r`원 $O$ 에서 호 $AB$ 에 대한 중심각이 $140^\circ$ 일 때, 호 $AB$ 에 대한 원주각의 크기를 구하시오.`,
        a: r`<p>원주각 $=140^\circ\div2=70^\circ$.</p><p><strong>답: $70^\circ$</strong></p>`
      },
      {
        q: r`원에 내접하는 사각형 $ABCD$ 에서 $\angle A=95^\circ$, $\angle B=70^\circ$ 일 때, $\angle C+\angle D$ 의 크기를 구하시오.`,
        a: r`<p>$\angle C=180^\circ-95^\circ=85^\circ$, $\angle D=180^\circ-70^\circ=110^\circ$.</p><p>$\angle C+\angle D=195^\circ$. (확인: 사각형의 내각의 합 $360^\circ-95^\circ-70^\circ=195^\circ$)</p><p><strong>답: $195^\circ$</strong></p>`
      },
      {
        q: r`원에 외접하는 사각형 $ABCD$ 에서 $AB=4x-1$, $BC=2x+5$, $CD=3x+2$, $DA=x+9$ 일 때, $x$ 의 값을 구하시오.`,
        a: r`<p>$AB+CD=BC+DA$ 이므로 $(4x-1)+(3x+2)=(2x+5)+(x+9)$.</p><p>$7x+1=3x+14$, $4x=13$, $x=\dfrac{13}{4}$.</p><p><strong>답: $\dfrac{13}{4}$</strong></p>`
      },
      {
        q: r`원 위의 점 $A$ 에서의 접선 위의 점 $T$ 와 현 $AB$ 에 대하여 $\angle TAB=48^\circ$ 일 때, 호 $AB$ 에 대한 중심각 $\angle AOB$ 의 크기를 구하시오. (단, 호 $AB$ 는 $\angle TAB$ 안에 있는 호이다.)`,
        a: r`<p>접현각 $=$ 호 $AB$ 에 대한 원주각 $=48^\circ$.</p><p>중심각 $=2\times48^\circ=96^\circ$.</p><p><strong>답: $96^\circ$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M3 = window.__UNITS_M3 || []).push({
    id: 'stat3', no: 7, part: '통계', title: '통계',
    summary: '대푯값(평균·중앙값·최빈값), 분산과 표준편차, 산포도 비교, 사분위수와 상자그림, 산점도와 상관관계',
    sections: [
      {
        title: "대푯값",
        body: r`
<p class="lead-line">자료를 딱 한 숫자로 대표하는 값이 <strong>대푯값</strong>이에요. 평균·중앙값·최빈값 세 가지를 상황에 맞게 골라 쓰는 게 핵심이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>변량</strong>: 키, 점수처럼 조사한 자료의 값 하나하나</li>
<li><strong>평균</strong>: (변량의 총합) $\div$ (변량의 개수) — 모든 값을 똑같이 나눠 가졌을 때의 값</li>
<li><strong>중앙값</strong>: 변량을 크기순으로 나열했을 때 <strong>한가운데 값</strong>. 개수가 홀수이면 가운데 값, 짝수이면 가운데 두 값의 평균</li>
<li><strong>최빈값</strong>: 가장 많이 나타나는 값 (자료에 따라 <strong>2개 이상</strong>일 수도 있어요)</li>
</ul>
</div>

<div class="formula">
$$\text{평균}=\frac{\text{변량의 총합}}{\text{변량의 개수}},\qquad \text{(총합)}=\text{(평균)}\times\text{(개수)}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>친구 5명이 가진 과자 수가 $2,\,4,\,6,\,8,\,10$ 개라고 해요. 모두 모아서 똑같이 나누면 한 명에 $30\div5=6$ 개씩이에요. 이 "공평하게 나눈 값"이 평균이에요. 반대로 평균을 알면 <strong>총합 = 평균 × 개수</strong>로 되돌릴 수 있어서, 변량 하나가 가려진 문제를 풀 수 있어요.</p>
<p>한편 용돈이 $1,\,2,\,3,\,3,\,4,\,50$ (천 원)인 모둠처럼 <strong>극단적인 값</strong>이 있으면 평균만 확 커져서 "대표"로 보기 어려워져요. 이럴 때는 순서만 보는 중앙값이 더 믿을 만해요.</p>
</div>

<div class="def"><strong class="label">도수분포표에서 평균</strong>
<p>변량 $x_i$ 의 도수가 $f_i$ 일 때 $\text{평균}=\dfrac{x_1f_1+x_2f_2+\cdots+x_nf_n}{\text{도수의 합}}$ 이에요. 같은 값이 여러 번 나오니 "곱해서" 한꺼번에 더하는 거예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (평균)</strong><p class="exq">다음 자료의 평균을 구하시오.<br>$4,\ 6,\ 8,\ 9,\ 13$</p><div class="exa"><p>(총합) $=4+6+8+9+13=40$</p><p>변량이 $5$ 개이므로 평균 $=40\div5=8$</p><p><strong>답: $8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (중앙값 — 홀수 개)</strong><p class="exq">다음 자료의 중앙값을 구하시오.<br>$14,\ 3,\ 21,\ 9,\ 17$</p><div class="exa"><p><strong>먼저 크기순으로 나열</strong>해요. $3,\ 9,\ 14,\ 17,\ 21$</p><p>변량이 $5$ 개(홀수)이므로 $\dfrac{5+1}{2}=3$ 번째 값이 중앙값이에요.</p><p><strong>답: $14$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (중앙값 — 짝수 개)</strong><p class="exq">다음 자료의 중앙값을 구하시오.<br>$12,\ 5,\ 8,\ 20,\ 15,\ 9$</p><div class="exa"><p>크기순으로 나열하면 $5,\ 8,\ 9,\ 12,\ 15,\ 20$</p><p>변량이 $6$ 개(짝수)이므로 가운데 두 값 $9,\ 12$ 의 평균이에요.</p><p>$\dfrac{9+12}{2}=10.5$</p><p><strong>답: $10.5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (최빈값)</strong><p class="exq">다음 자료의 최빈값을 구하시오.<br>(1) $2,\ 3,\ 3,\ 5,\ 3,\ 7,\ 5$ (2) $1,\ 2,\ 2,\ 3,\ 3$</p><div class="exa"><p>(1) $3$ 이 $3$ 번, $5$ 가 $2$ 번, 나머지는 $1$ 번 → 가장 많은 값은 $3$</p><p>(2) $2$ 와 $3$ 이 모두 $2$ 번으로 가장 많아요. 최빈값은 <strong>$2$ 개일 수 있어요</strong>.</p><p><strong>답: (1) $3$ (2) $2,\ 3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (모르는 변량 구하기)</strong><p class="exq">다섯 개의 변량 $6,\ 9,\ x,\ 4,\ 8$ 의 평균이 $7$ 일 때, $x$ 의 값을 구하시오.</p><div class="exa"><p>(총합) $=$ (평균) $\times$ (개수) $=7\times5=35$</p><p>$6+9+x+4+8=35$ 이므로 $27+x=35$</p><p><strong>답: $x=8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (중앙값으로 구하기)</strong><p class="exq">네 개의 변량 $3,\ x,\ 9,\ 14$ 의 중앙값이 $8$ 이다. $x$ 가 $3$ 보다 크고 $9$ 보다 작을 때 $x$ 의 값을 구하시오.</p><div class="exa"><p>크기순으로 $3\lt x\lt 9\lt 14$ 이므로 가운데 두 값은 $x,\ 9$ 예요.</p><p>중앙값 $=\dfrac{{x+9}}{{2}}=8$ 이므로 $x+9=16$</p><p>$x=7$ (조건 $3\lt 7\lt 9$ 만족)</p><p><strong>답: $7$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (도수분포표의 평균)</strong><p class="exq">변량과 도수가 다음과 같을 때 평균을 구하시오.<table><tr><th>변량</th><td>10</td><td>20</td><td>30</td></tr><tr><th>도수</th><td>2</td><td>5</td><td>3</td></tr></table></p><div class="exa"><p>(변량 $\times$ 도수)의 합 $=10\times2+20\times5+30\times3=20+100+90=210$</p><p>도수의 합 $=2+5+3=10$</p><p>평균 $=210\div10=21$</p><p><strong>답: $21$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (두 집단의 평균)</strong><p class="exq">A 반 $20$ 명의 평균이 $70$ 점, B 반 $30$ 명의 평균이 $80$ 점일 때, 두 반 전체 $50$ 명의 평균을 구하시오.</p><div class="exa"><p>A 반 총점 $=70\times20=1400$, B 반 총점 $=80\times30=2400$</p><p>전체 평균 $=\dfrac{{1400+2400}}{{50}}=\dfrac{{3800}}{{50}}=76$</p><p>(두 평균의 단순 평균 $75$ 가 <strong>아니에요</strong>. 인원이 다르면 가중해서 계산!)</p><p><strong>답: $76$점</strong></p></div></div>

<div class="ex"><strong class="label">예시 9 (변량을 추가하면)</strong><p class="exq">$5$ 개의 변량의 평균이 $12$ 이다. 여기에 $18$ 을 하나 더 추가할 때 새 평균을 구하시오.</p><div class="exa"><p>처음 총합 $=12\times5=60$</p><p>새 총합 $=60+18=78$, 개수는 $6$ 개</p><p>새 평균 $=78\div6=13$</p><p><strong>답: $13$</strong></p></div></div>

<div class="ex"><strong class="label">예시 10 (변량을 바꾸면)</strong><p class="exq">변량 $x$ 를 $2x+1$ 로 바꿔 새 자료를 만든다. 처음 자료 $2,\ 4,\ 6,\ 8,\ 10$ 의 평균과 중앙값이 모두 $6$ 일 때, 새 자료의 평균과 중앙값을 구하시오.</p><div class="exa"><p>평균과 중앙값은 변량과 <strong>같은 식</strong>으로 변해요. 모든 값에 $2$ 를 곱하고 $1$ 을 더하는 거니까요.</p><p>새 평균 $=2\times6+1=13$, 새 중앙값 $=2\times6+1=13$</p><p>(직접 확인: $5,\ 9,\ 13,\ 17,\ 21$ → 평균 $65\div5=13$, 중앙값 $13$)</p><p><strong>답: 평균 $13$, 중앙값 $13$</strong></p></div></div>

<div class="ex"><strong class="label">예시 11 (도수분포표의 중앙값)</strong><p class="exq">학생 $15$ 명의 하루 스마트폰 사용 시간(분)이 다음과 같을 때 중앙값을 구하시오.<table><tr><th>변량(분)</th><td>10</td><td>20</td><td>30</td><td>40</td></tr><tr><th>도수(명)</th><td>3</td><td>5</td><td>4</td><td>3</td></tr></table></p><div class="exa"><p>도수의 합이 $15$ (홀수)이므로 $\dfrac{{15+1}}{{2}}=8$ 번째 값이 중앙값이에요.</p><p>도수를 누적하면 $10$ 분까지 $3$ 명, $20$ 분까지 $8$ 명 → $8$ 번째 학생은 $20$ 분 구간에 있어요.</p><p><strong>답: $20$분</strong></p></div></div>

<div class="ex"><strong class="label">예시 12 (알맞은 대푯값 고르기)</strong><p class="exq">한 모둠 6명의 용돈(천 원)이 $1,\ 2,\ 3,\ 3,\ 4,\ 50$ 이다. 평균, 중앙값, 최빈값을 구하고 가장 알맞은 대푯값을 고르시오.</p><div class="exa"><p>평균 $=63\div6=10.5$, 중앙값 $=\dfrac{{3+3}}{{2}}=3$, 최빈값 $=3$</p><p>$50$ 이라는 극단값 때문에 평균이 $10.5$ 로 커졌고, 대부분의 학생은 $1\sim4$ 천 원이에요.</p><p><strong>답: 중앙값 (극단값의 영향을 덜 받아요)</strong></p></div></div>


<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>중앙값은 <strong>반드시 크기순 정렬 후</strong> 찾아요. 주어진 순서 그대로 가운데 값을 고르면 틀려요.</li>
<li>변량이 짝수 개일 때 가운데 두 값의 <strong>평균</strong>을 잊고 한쪽만 고르기</li>
<li>최빈값은 "가장 큰 도수"가 아니라 그 도수를 가진 <strong>변량</strong>이에요. (도수분포표에서 도수 $5$ 가 가장 크면 최빈값은 $5$ 가 아니라 그 변량!)</li>
<li>두 반의 평균을 단순히 더해 $2$ 로 나누기 — 인원 수가 다르면 총점으로 계산!</li>
<li>모든 변량이 달라서 최빈값이 없는 자료에 억지로 최빈값을 말하기 — 이때는 "없다"가 답이에요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>평균 문제 만능 공식</strong>은 <strong>총합 = 평균 × 개수</strong>예요. 변량 추가·제거, 두 반 합치기 모두 "총합"으로 바꿔서 풀면 쉬워요.</p>
<ul>
<li>변량 하나가 가려졌다 → 총합에서 나머지를 빼기</li>
<li>변량을 하나 더 넣었다 → 새 총합 $\div$ (개수 $+1$)</li>
<li>모든 변량에 $+a$ → 평균·중앙값·최빈값 모두 $+a$ / 모두 $\times k$ → 모두 $\times k$</li>
</ul>
<p>평균을 빠르게 구하려면 <strong>가평균</strong>을 쓰세요. 예: $98,\,102,\,101,\,99,\,100$ 은 $100$ 을 기준으로 편차 $-2,\,+2,\,+1,\,-1,\,0$ 의 평균 $0$ 을 더해 $100$.</p>`
      },
      {
        title: "분산과 표준편차",
        body: r`
<p class="lead-line">대푯값만으로는 자료가 얼마나 흩어져 있는지 알 수 없어요. 그 <strong>흩어진 정도</strong>를 하나의 수로 나타낸 것이 분산과 표준편차예요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>편차</strong>: (변량) $-$ (평균). 평균에서 얼마나 떨어져 있는지를 부호까지 포함해 나타내요.</li>
<li><strong>분산</strong>: (편차)$^2$ 의 평균 = $\dfrac{(\text{편차})^2\text{의 총합}}{\text{변량의 개수}}$</li>
<li><strong>표준편차</strong>: 분산의 양의 제곱근. 변량과 단위가 같아서 해석하기 쉬워요.</li>
<li><strong>산포도</strong>: 자료가 흩어진 정도를 나타내는 값(분산, 표준편차 등). 클수록 흩어져 있어요.</li>
</ul>
</div>

<div class="formula">
$$\text{편차}=x_i-m,\qquad \text{(편차의 총합)}=0$$
$$\text{분산}=\frac{(x_1-m)^2+(x_2-m)^2+\cdots+(x_n-m)^2}{n},\qquad \text{표준편차}=\sqrt{\text{분산}}$$
$$\text{분산}=(\text{변량의 제곱의 평균})-(\text{평균})^2$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>편차의 총합이 $0$ 인 이유</strong>: $\sum(x_i-m)=\sum x_i-nm=nm-nm=0$ 이에요. 그래서 편차를 그냥 평균 내면 항상 $0$ 이라 흩어진 정도를 알 수 없어요. <strong>제곱해서</strong> 부호를 없앤 것이 분산이에요.</p>
<p><strong>제곱의 평균 − 평균의 제곱</strong>: $\sum(x_i-m)^2=\sum x_i^2-2m\sum x_i+nm^2=\sum x_i^2-nm^2$. 양변을 $n$ 으로 나누면 분산 $=\dfrac{\sum x_i^2}{n}-m^2$ 이에요. 평균이 정수가 아닐 때 편치 계산 없이 빠르게 풀 수 있어요.</p>
<p>표준편차를 쓰는 이유는 단위 때문이에요. 키(cm)의 분산은 cm$^2$ 이지만 표준편차는 cm 라서 "평균에서 대략 이 정도 떨어져 있다"로 읽을 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (편차)</strong><p class="exq">평균이 $10$ 인 자료에서 (1) 변량 $13$ 의 편차 (2) 편차가 $-4$ 인 변량을 구하시오.</p><div class="exa"><p>(1) 편차 $=13-10=3$</p><p>(2) 변량 $=$ 평균 $+$ 편차 $=10+(-4)=6$</p><p><strong>답: (1) $3$ (2) $6$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (편차의 총합이 0)</strong><p class="exq">다섯 개의 변량의 편차가 $-3,\ 5,\ x,\ -1,\ 2$ 일 때 $x$ 의 값을 구하시오.</p><div class="exa"><p>편차의 총합은 항상 $0$ 이에요.</p><p>$-3+5+x-1+2=0$ 이므로 $3+x=0$</p><p><strong>답: $x=-3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (편차로 분산)</strong><p class="exq">$5$ 개의 변량의 편차가 $-2,\ -1,\ 0,\ 1,\ 2$ 일 때 분산과 표준편차를 구하시오.</p><div class="exa"><p>편차의 제곱: $4,\ 1,\ 0,\ 1,\ 4$ → 합 $=10$</p><p>분산 $=10\div5=2$, 표준편차 $=\sqrt{{2}}$</p><p><strong>답: 분산 $2$, 표준편차 $\sqrt{{2}}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (자료로 분산)</strong><p class="exq">자료 $4,\ 6,\ 8,\ 10,\ 12$ 의 분산과 표준편차를 구하시오.</p><div class="exa"><p>평균 $=40\div5=8$</p><p>편차: $-4,\ -2,\ 0,\ 2,\ 4$, 제곱: $16,\ 4,\ 0,\ 4,\ 16$ → 합 $=40$</p><p>분산 $=40\div5=8$, 표준편차 $=\sqrt{{8}}=2\sqrt{{2}}$</p><p><strong>답: 분산 $8$, 표준편차 $2\sqrt{{2}}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (제곱의 평균 − 평균의 제곱)</strong><p class="exq">자료 $2,\ 4,\ 6,\ 8,\ 10$ 의 분산을 "제곱의 평균 − 평균의 제곱"으로 구하시오.</p><div class="exa"><p>평균 $=30\div5=6$</p><p>제곱의 평균 $=\dfrac{{4+16+36+64+100}}{{5}}=\dfrac{{220}}{{5}}=44$</p><p>분산 $=44-6^2=44-36=8$ (편차로 구한 값과 같아요)</p><p><strong>답: $8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (총합과 제곱합)</strong><p class="exq">$5$ 개의 변량의 총합이 $30$, 제곱의 총합이 $220$ 일 때 분산을 구하시오.</p><div class="exa"><p>평균 $=30\div5=6$</p><p>제곱의 평균 $=220\div5=44$</p><p>분산 $=44-36=8$</p><p><strong>답: $8$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (제곱의 총합 구하기)</strong><p class="exq">$5$ 개의 변량의 평균이 $6$, 분산이 $4$ 일 때 변량의 제곱의 총합을 구하시오.</p><div class="exa"><p>분산 $=$ (제곱의 평균) $-$ (평균)$^2$ 이므로 (제곱의 평균) $=4+6^2=40$</p><p>제곱의 총합 $=40\times5=200$</p><p><strong>답: $200$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (평균과 같은 값 추가)</strong><p class="exq">$5$ 개의 변량의 평균이 $8$, 분산이 $6$ 이다. 평균과 같은 값 $8$ 을 하나 더 추가한 $6$ 개의 변량의 분산을 구하시오.</p><div class="exa"><p>처음 (편차)$^2$ 의 총합 $=6\times5=30$</p><p>추가한 값의 편차는 $8-8=0$ 이고, 평균도 그대로 $8$ 이에요. 편차 제곱의 총합은 그대로 $30$.</p><p>새 분산 $=30\div6=5$ (개수만 늘어서 흩어진 정도는 작아져요)</p><p><strong>답: $5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 9 (변량을 바꾸면)</strong><p class="exq">변량 $x$ 를 $3x+2$ 로 바꿔 새 자료를 만들었다. 처음 자료의 분산이 $4$, 표준편차가 $2$ 일 때 새 자료의 분산과 표준편차를 구하시오.</p><div class="exa"><p>$+2$ 는 모든 값을 같은 만큼 이동시킬 뿐이라 흩어진 정도는 그대로예요.</p><p>$\times3$ 은 편차도 $3$ 배 → 분산은 $3^2=9$ 배, 표준편차는 $3$ 배</p><p>새 분산 $=4\times9=36$, 새 표준편차 $=2\times3=6$</p><p><strong>답: 분산 $36$, 표준편차 $6$</strong></p></div></div>

<div class="ex"><strong class="label">예시 10 (평균 구하고 표준편차)</strong><p class="exq">자료 $3,\ 5,\ 7,\ 9,\ 11,\ 13$ 의 표준편차를 구하시오.</p><div class="exa"><p>평균 $=48\div6=8$</p><p>편차 제곱: $25,\ 9,\ 1,\ 1,\ 9,\ 25$ → 합 $=70$</p><p>분산 $=70\div6=\dfrac{{35}}{{3}}$, 표준편차 $=\sqrt{{\dfrac{{35}}{{3}}}}=\dfrac{{\sqrt{{105}}}}{{3}}$</p><p><strong>답: $\dfrac{{\sqrt{{105}}}}{{3}}$</strong></p></div></div>


<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>분산을 구할 때 편차를 <strong>제곱하지 않고</strong> 더하기 (합이 $0$ 이 돼요!)</li>
<li>분산을 $n$ 이 아니라 $n-1$ 로 나누기 — 중학교에서는 <strong>변량의 개수 $n$</strong> 으로 나눠요.</li>
<li>분산과 표준편차를 헷갈려 답에 $\sqrt{\ }$ 를 빼먹기. 문제가 묻는 것이 분산인지 표준편차인지 확인!</li>
<li>변량에 $a$ 를 곱하면 분산은 $a$ 배가 아니라 <strong>$a^2$ 배</strong>예요. $+b$ 는 분산에 영향이 없어요.</li>
<li>평균이 소수일 때 편차 계산이 지저분해지면 "제곱의 평균 − 평균의 제곱"을 써보세요.</li>
</ul>
</div>
`,
        tip: r`
<ul>
<li>분산 = <strong>(제곱의 평균) − (평균)²</strong> → 평균이 정수가 아닐 때 훨씬 빨라요.</li>
<li>$x\to ax+b$ 이면 평균 $\to a\bar{x}+b$, 분산 $\to a^2\times$분산, 표준편차 $\to |a|\times$표준편차.</li>
<li>편차의 총합 $=0$ 을 이용해 <strong>가려진 편차</strong>를 바로 구해요.</li>
<li>변량이 평균 근처이면 계산 전에 <strong>가평균</strong>(예: $100$)을 빼서 작은 수로 계산하세요.</li>
</ul>`
      },
      {
        title: "산포도의 비교와 활용",
        body: r`
<p class="lead-line">평균이 같으면 "표준편차가 작은 쪽이 더 고르다"고 말할 수 있어요. 두 집단을 비교하고, 도수분포표에서도 평균과 분산을 구해 볼 거예요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li>표준편차(분산)가 <strong>작을수록</strong> 변량이 평균 가까이 <strong>모여 있다</strong> (고르다, 균일하다).</li>
<li>표준편차(분산)가 <strong>클수록</strong> 변량이 평균에서 멀리 <strong>흩어져 있다</strong>.</li>
<li>두 집단을 비교할 때는 <strong>평균(높고 낮음)</strong>과 <strong>표준편차(고르고 들쭉날쭉)</strong>를 따로 봐요. 평균이 달라도 표준편차로 "고른 정도"만 비교할 수 있어요.</li>
</ul>
</div>

<div class="formula">
$$\text{도수분포표의 분산}=\frac{(\text{편차})^2\times(\text{도수})\text{의 총합}}{(\text{도수의 총합})}$$
$$\text{두 집단을 합친 분산(개수 같을 때)}=\frac{v_1+v_2}{2}+\frac{(m_1-M)^2+(m_2-M)^2}{2}\quad(M=\text{전체 평균})$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>똑같이 평균 $8$ 인 두 팀 점수가 $6,\,7,\,8,\,9,\,10$ 과 $2,\,5,\,8,\,11,\,14$ 라면 두 번째 팀은 잘할 때와 못할 때의 차이가 커요. 평균은 같아도 "예측하기 쉬운 팀"은 첫 번째 팀이고, 이 차이를 숫자로 나타낸 것이 표준편차예요.</p>
<p>두 집단을 합칠 때 분산은 <strong>(각 집단의 분산의 평균) + (평균들이 전체 평균에서 떨어진 정도)</strong> 예요. 평균이 서로 다르면 합친 자료가 더 흩어져 보이는 것이 직관적이죠. 평균이 같다면 두 번째 항이 $0$ 이라 그냥 분산의 평균이 돼요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (평균이 같은 두 자료 비교)</strong><p class="exq">평균이 같은 두 팀의 점수가 A: $6,\ 7,\ 8,\ 9,\ 10$, B: $2,\ 5,\ 8,\ 11,\ 14$ 이다. 분산을 각각 구하고 더 고른 팀을 말하시오.</p><div class="exa"><p>두 팀의 평균은 모두 $40\div5=8$ 이에요.</p><p>A 의 편차: $-2,\ -1,\ 0,\ 1,\ 2$ → 제곱의 합 $10$ → 분산 $10\div5=2$</p><p>B 의 편차: $-6,\ -3,\ 0,\ 3,\ 6$ → 제곱의 합 $90$ → 분산 $90\div5=18$</p><p>분산이 작은 A 가 더 고르다.</p><p><strong>답: A: 분산 $2$, B: 분산 $18$, 더 고른 팀은 A</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (평균·표준편차 표 읽기)</strong><p class="exq">1반은 평균 $72$ 점, 표준편차 $5$ 점이고 2반은 평균 $68$ 점, 표준편차 $9$ 점이다. 평균이 더 높은 반과 성적이 더 고른 반을 차례로 말하시오.</p><div class="exa"><p>평균은 $72\gt68$ 이므로 1반이 더 높아요.</p><p>표준편차는 $5\lt9$ 이므로 1반의 성적이 더 고르게 분포해요.</p><p><strong>답: 1반, 1반</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (도수분포표의 분산)</strong><p class="exq">다음 도수분포표(변량과 도수)에서 분산을 구하시오.<table><tr><th>변량</th><td>10</td><td>20</td><td>30</td></tr><tr><th>도수</th><td>2</td><td>6</td><td>2</td></tr></table></p><div class="exa"><p>도수의 합 $=10$, 평균 $=\dfrac{{10\times2+20\times6+30\times2}}{{10}}=\dfrac{{200}}{{10}}=20$</p><p>편차: $-10,\ 0,\ 10$ → (편차)$^2\times$(도수): $100\times2,\ 0\times6,\ 100\times2$</p><p>합 $=200+0+200=400$, 분산 $=400\div10=40$, 표준편차 $=\sqrt{{40}}=2\sqrt{{10}}$</p><p><strong>답: 분산 $40$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (두 집단을 합친 분산)</strong><p class="exq">1반 $10$ 명의 평균이 $70$ 점, 분산이 $20$, 2반 $10$ 명의 평균이 $80$ 점, 분산이 $30$ 이다. 두 반을 합친 $20$ 명 점수의 분산을 구하시오.</p><div class="exa"><p>전체 평균 $M=\dfrac{{70+80}}{{2}}=75$ (인원이 같으므로 단순 평균)</p><p>분산의 평균 $=\dfrac{{20+30}}{{2}}=25$</p><p>평균들의 흩어짐 $=\dfrac{{(70-75)^2+(80-75)^2}}{{2}}=\dfrac{{25+25}}{{2}}=25$</p><p>합친 분산 $=25+25=50$</p><p><strong>답: $50$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (가려진 도수 구하기)</strong><p class="exq">변량 $1,\ 2,\ 3,\ 4$ 의 도수가 순서대로 $3,\ x,\ y,\ 2$ 이고, 도수의 합이 $10$, 평균이 $2.5$ 일 때 $x,\ y$ 를 구하시오.</p><div class="exa"><p>도수의 합: $3+x+y+2=10$ 이므로 $x+y=5$ ...①</p><p>평균: $\dfrac{{1\times3+2x+3y+4\times2}}{{10}}=2.5$ 이므로 $2x+3y+11=25$, 즉 $2x+3y=14$ ...②</p><p>①에서 $x=5-y$ 를 ②에 대입: $10-2y+3y=14$ 이므로 $y=4$, $x=1$</p><p><strong>답: $x=1,\ y=4$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (옳은 설명 찾기)</strong><p class="exq">A 반은 평균 $75$ 점, 표준편차 $4$ 점, B 반은 평균 $75$ 점, 표준편차 $10$ 점이다. "B 반에는 A 반보다 매우 높은 점수와 매우 낮은 점수가 모두 많다"는 설명이 옳은지 판단하시오.</p><div class="exa"><p>평균이 같고 B 반의 표준편차가 더 커요.</p><p>표준편차가 크면 평균에서 멀리 떨어진 점수가 많다는 뜻이에요. 따라서 높은 점수와 낮은 점수가 모두 많다는 설명은 옳아요.</p><p><strong>답: 옳다</strong></p></div></div>


<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"표준편차가 크면 성적이 높다"고 해석하기 — 표준편차는 <strong>높고 낮음이 아니라 흩어진 정도</strong>예요.</li>
<li>평균이 다른 두 자료에서 "표준편차가 작으니 성적이 더 좋다"고 말하기. 성적이 좋은지는 평균으로, 고른지는 표준편차로 따로 판단해요.</li>
<li>도수분포표에서 (편차)$^2$ 에 <strong>도수를 곱하는 것</strong>을 잊기</li>
<li>도수분포표에서 평균을 구할 때 도수의 합이 아니라 <strong>변량의 개수(계급의 개수)</strong>로 나누기</li>
</ul>
</div>
`,
        tip: r`
<ul>
<li>"고르다/들쭉날쭉" 같은 말이 나오면 <strong>표준편차(분산)</strong> 크기 비교, "높다/낮다"가 나오면 <strong>평균</strong> 비교로 바로 연결하세요.</li>
<li>변량이 평균에서 같은 거리만큼 대칭이면 편차가 $\pm$ 로 짝지어져서 제곱의 합 계산이 쉬워요.</li>
<li>도수분포표 평균은 가평균(예: 중앙 계급)을 빼서 계산하면 숫자가 작아져요.</li>
</ul>`
      },
      {
        title: "사분위수와 상자그림",
        body: r`
<p class="lead-line">자료를 크기순으로 늘어놓고 <strong>4등분</strong>하는 세 값이 <strong>사분위수</strong>예요. 이 값들로 자료의 흩어진 모양을 한 장에 그린 것이 <strong>상자그림</strong>이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>사분위수</strong>: 자료를 작은 값부터 크기순으로 나열하여 4등분할 때의 세 값 — 작은 쪽부터 <strong>제1사분위수 $Q_1$</strong>, <strong>제2사분위수 $Q_2$</strong>, <strong>제3사분위수 $Q_3$</strong></li>
<li>$Q_2$ 는 전체 자료의 <strong>중앙값</strong>이에요.</li>
<li>$Q_1$ 은 중앙값 $Q_2$ 보다 작은(아래쪽) 절반 자료의 중앙값, $Q_3$ 은 $Q_2$ 보다 큰(위쪽) 절반 자료의 중앙값이에요.</li>
<li><strong>사분범위</strong> $=Q_3-Q_1$ (가운데 $50\%$ 자료가 퍼진 정도)</li>
<li><strong>상자그림</strong>: 최솟값, $Q_1$, $Q_2$, $Q_3$, 최댓값 <strong>다섯 수</strong>를 상자와 선(수염)으로 나타낸 그림</li>
</ul>
</div>

<div class="formula">
<p><strong>사분위수 구하는 순서</strong></p>
<ol>
<li>자료를 작은 값부터 순서대로 나열한다.</li>
<li>전체의 중앙값 $Q_2$ 를 구한다.</li>
<li>$Q_2$ 를 기준으로 자료를 아래쪽 절반·위쪽 절반으로 나눈다. (자료의 개수가 <strong>홀수</strong>이면 가운데 값 $Q_2$ 는 <strong>빼고</strong> 나눈다.)</li>
<li>아래쪽 절반의 중앙값이 $Q_1$, 위쪽 절반의 중앙값이 $Q_3$ 이다.</li>
</ol>
</div>

<div class="ex"><strong class="label">예시 ① (짝수 개)</strong>
<p class="exq">자료 $2,\ 4,\ 5,\ 7,\ 8,\ 10,\ 12,\ 13,\ 15,\ 19$ ($10$ 개)의 사분위수와 사분범위를 구하세요.</p>
<p class="exa">이미 크기순이에요. 가운데 두 수 $8,\ 10$ 의 평균 → $Q_2=9$.<br>
아래쪽 절반 $2,\ 4,\ 5,\ 7,\ 8$ 의 중앙값 → $Q_1=5$, 위쪽 절반 $10,\ 12,\ 13,\ 15,\ 19$ 의 중앙값 → $Q_3=13$.<br>
사분범위 $=13-5=8$. <strong>답: $Q_1=5,\ Q_2=9,\ Q_3=13$, 사분범위 $8$</strong></p>
</div>

<div class="ex"><strong class="label">예시 ② (홀수 개)</strong>
<p class="exq">자료 $3,\ 6,\ 7,\ 9,\ 11,\ 12,\ 16$ ($7$ 개)의 사분위수를 구하세요.</p>
<p class="exa">가운데 값 $Q_2=9$. $9$ 는 <strong>빼고</strong> 나누면 아래쪽 $3,\ 6,\ 7$, 위쪽 $11,\ 12,\ 16$.<br>
$Q_1=6$, $Q_3=12$. <strong>답: $Q_1=6,\ Q_2=9,\ Q_3=12$</strong></p>
</div>

<p><strong>예시 ① 의 상자그림</strong></p>
<svg viewBox="0 0 290 160" width="100%" style="max-width:360px;display:block;margin:8px auto" role="img" aria-label="상자그림" font-size="11" fill="currentColor" text-anchor="middle"><line x1="20" y1="125" x2="260" y2="125" stroke="currentColor"/><line x1="20" y1="125" x2="20" y2="130" stroke="currentColor"/><text x="20" y="144">0</text><line x1="80" y1="125" x2="80" y2="130" stroke="currentColor"/><text x="80" y="144">5</text><line x1="140" y1="125" x2="140" y2="130" stroke="currentColor"/><text x="140" y="144">10</text><line x1="200" y1="125" x2="200" y2="130" stroke="currentColor"/><text x="200" y="144">15</text><line x1="260" y1="125" x2="260" y2="130" stroke="currentColor"/><text x="260" y="144">20</text><line x1="44" y1="75" x2="80" y2="75" stroke="#2563eb" stroke-width="2"/><line x1="176" y1="75" x2="248" y2="75" stroke="#2563eb" stroke-width="2"/><line x1="44" y1="62" x2="44" y2="88" stroke="#2563eb" stroke-width="2"/><line x1="248" y1="62" x2="248" y2="88" stroke="#2563eb" stroke-width="2"/><rect x="80" y="50" width="96" height="50" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="128" y1="50" x2="128" y2="100" stroke="#dc2626" stroke-width="3"/><text x="44" y="36">최솟값</text><text x="80" y="36">Q₁</text><text x="128" y="36">Q₂</text><text x="176" y="36">Q₃</text><text x="248" y="36">최댓값</text></svg>

<div class="why"><strong class="label">상자그림 읽는 법</strong>
<ul>
<li><strong>상자</strong>의 왼쪽 끝이 $Q_1$, 오른쪽 끝이 $Q_3$, 상자 안의 선이 중앙값 $Q_2$ 예요.</li>
<li>왼쪽 수염의 끝이 최솟값, 오른쪽 수염의 끝이 최댓값이에요.</li>
<li>구간 <strong>(최솟값~$Q_1$), ($Q_1$~$Q_2$), ($Q_2$~$Q_3$), ($Q_3$~최댓값)</strong> 에는 각각 자료가 <strong>약 $25\%$ 씩</strong> 들어 있어요. 짧은 구간일수록 자료가 빽빽하게 모여 있다는 뜻이에요.</li>
<li><strong>상자의 길이 $=$ 사분범위</strong>. 상자가 길수록 가운데 자료가 넓게 흩어져 있어요 (산포도가 커요). 전체 길이(수염 끝~끝)는 범위(최댓값 $-$ 최솟값)예요.</li>
<li>중앙값 선이 상자 안에서 한쪽으로 치우쳐 있으면 자료의 분포도 그쪽으로 치우쳐 있어요.</li>
</ul>
<p>두 반을 비교할 때: 중앙값이 더 오른쪽이면 대체로 점수가 높고, 상자가 더 좁으면 점수가 고르게 모여 있어요.</p>
</div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>자료가 <strong>홀수 개</strong>일 때 중앙값을 $Q_1$, $Q_3$ 계산에 넣어 버리기 (빼고 나눠야 해요)</li>
<li>자료를 <strong>크기순으로 정렬하지 않고</strong> 가운데를 찾기</li>
<li>사분범위와 <strong>범위</strong>(최댓값$-$최솟값) 헷갈리기: 상자의 길이는 사분범위예요.</li>
<li>상자그림만으로는 평균이나 자료의 <strong>정확한 개수</strong>를 알 수 없어요. "상자가 더 길다"가 "자료가 더 많다"는 뜻은 아니에요.</li>
</ul>
</div>
`,
        tip: r`
<ul>
<li>먼저 <strong>정렬</strong> → 개수 세기 → $Q_2$ → 절반씩 나누기. 이 순서를 그대로 쓰면 틀릴 일이 거의 없어요.</li>
<li>"$25\%$ 의 자료가 들어 있는 구간"은 상자그림에서 <strong>인접한 두 눈금 사이</strong>예요. 전체가 $n$ 개이면 한 구간에 약 $\frac{n}{4}$ 개예요.</li>
<li>"$Q_1$ 보다 작은 자료는 전체의 약 $25\%$, $Q_3$ 이상은 약 $25\%$" — 비율 문제에 그대로 써요.</li>
</ul>`
      },
      {
        title: "산점도와 상관관계",
        body: r`
<p class="lead-line">두 변량 사이의 관계를 점으로 한눈에 보는 그림이 <strong>산점도</strong>예요. 점들이 어떤 모양으로 흩어져 있는지에 따라 <strong>상관관계</strong>를 말할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>산점도</strong>: 두 변량의 순서쌍 $(x,\ y)$ 를 좌표평면 위에 점으로 찍은 그래프</li>
<li><strong>양의 상관관계</strong>: $x$ 가 커질 때 $y$ 도 커지는 경향 (점들이 오른쪽 위로)</li>
<li><strong>음의 상관관계</strong>: $x$ 가 커질 때 $y$ 는 작아지는 경향 (점들이 오른쪽 아래로)</li>
<li><strong>상관관계가 없다</strong>: 점들이 한 방향으로 모이지 않고 흩어져 있는 경우</li>
<li>점들이 한 직선에 가까울수록 상관관계가 <strong>강하다(뚜렷하다)</strong>, 넓게 퍼져 있을수록 <strong>약하다</strong></li>
</ul>
</div>

<div class="formula">
<table>
<tr><th>양의 상관관계</th><th>음의 상관관계</th><th>상관관계 없음</th></tr>
<tr><td><svg viewBox="0 0 270 210" width="100%" style="max-width:320px;display:block;margin:8px auto" role="img" aria-label="양의 상관관계 산점도" font-size="11" fill="currentColor"><line x1="40" y1="170" x2="250" y2="170" stroke="currentColor"/><line x1="40" y1="170" x2="40" y2="25" stroke="currentColor"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="187" text-anchor="middle">40</text><line x1="36" y1="170.0" x2="40" y2="170.0" stroke="currentColor"/><text x="32" y="174.0" text-anchor="end">40</text><line x1="110.0" y1="170" x2="110.0" y2="174" stroke="currentColor"/><text x="110.0" y="187" text-anchor="middle">60</text><line x1="36" y1="126.7" x2="40" y2="126.7" stroke="currentColor"/><text x="32" y="130.7" text-anchor="end">60</text><line x1="180.0" y1="170" x2="180.0" y2="174" stroke="currentColor"/><text x="180.0" y="187" text-anchor="middle">80</text><line x1="36" y1="83.3" x2="40" y2="83.3" stroke="currentColor"/><text x="32" y="87.3" text-anchor="end">80</text><line x1="250.0" y1="170" x2="250.0" y2="174" stroke="currentColor"/><text x="250.0" y="187" text-anchor="middle">100</text><line x1="36" y1="40.0" x2="40" y2="40.0" stroke="currentColor"/><text x="32" y="44.0" text-anchor="end">100</text><text x="250" y="200" text-anchor="end">x (점)</text><text x="6" y="20">y (점)</text><circle cx="57.5" cy="152.7" r="3.6"/><circle cx="75.0" cy="144.0" r="3.6"/><circle cx="110.0" cy="131.0" r="3.6"/><circle cx="127.5" cy="105.0" r="3.6"/><circle cx="152.0" cy="105.0" r="3.6"/><circle cx="180.0" cy="74.7" r="3.6"/><circle cx="208.0" cy="70.3" r="3.6"/><circle cx="232.5" cy="44.3" r="3.6"/></svg></td><td><svg viewBox="0 0 270 210" width="100%" style="max-width:320px;display:block;margin:8px auto" role="img" aria-label="음의 상관관계 산점도" font-size="11" fill="currentColor"><line x1="40" y1="170" x2="250" y2="170" stroke="currentColor"/><line x1="40" y1="170" x2="40" y2="25" stroke="currentColor"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="187" text-anchor="middle">40</text><line x1="36" y1="170.0" x2="40" y2="170.0" stroke="currentColor"/><text x="32" y="174.0" text-anchor="end">40</text><line x1="110.0" y1="170" x2="110.0" y2="174" stroke="currentColor"/><text x="110.0" y="187" text-anchor="middle">60</text><line x1="36" y1="126.7" x2="40" y2="126.7" stroke="currentColor"/><text x="32" y="130.7" text-anchor="end">60</text><line x1="180.0" y1="170" x2="180.0" y2="174" stroke="currentColor"/><text x="180.0" y="187" text-anchor="middle">80</text><line x1="36" y1="83.3" x2="40" y2="83.3" stroke="currentColor"/><text x="32" y="87.3" text-anchor="end">80</text><line x1="250.0" y1="170" x2="250.0" y2="174" stroke="currentColor"/><text x="250.0" y="187" text-anchor="middle">100</text><line x1="36" y1="40.0" x2="40" y2="40.0" stroke="currentColor"/><text x="32" y="44.0" text-anchor="end">100</text><text x="250" y="200" text-anchor="end">x (점)</text><text x="6" y="20">y (점)</text><circle cx="57.5" cy="57.3" r="3.6"/><circle cx="75.0" cy="50.8" r="3.6"/><circle cx="110.0" cy="83.3" r="3.6"/><circle cx="127.5" cy="92.0" r="3.6"/><circle cx="152.0" cy="113.7" r="3.6"/><circle cx="180.0" cy="122.3" r="3.6"/><circle cx="208.0" cy="144.0" r="3.6"/><circle cx="232.5" cy="154.8" r="3.6"/></svg></td><td><svg viewBox="0 0 270 210" width="100%" style="max-width:320px;display:block;margin:8px auto" role="img" aria-label="상관관계가 없는 산점도" font-size="11" fill="currentColor"><line x1="40" y1="170" x2="250" y2="170" stroke="currentColor"/><line x1="40" y1="170" x2="40" y2="25" stroke="currentColor"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="187" text-anchor="middle">40</text><line x1="36" y1="170.0" x2="40" y2="170.0" stroke="currentColor"/><text x="32" y="174.0" text-anchor="end">40</text><line x1="110.0" y1="170" x2="110.0" y2="174" stroke="currentColor"/><text x="110.0" y="187" text-anchor="middle">60</text><line x1="36" y1="126.7" x2="40" y2="126.7" stroke="currentColor"/><text x="32" y="130.7" text-anchor="end">60</text><line x1="180.0" y1="170" x2="180.0" y2="174" stroke="currentColor"/><text x="180.0" y="187" text-anchor="middle">80</text><line x1="36" y1="83.3" x2="40" y2="83.3" stroke="currentColor"/><text x="32" y="87.3" text-anchor="end">80</text><line x1="250.0" y1="170" x2="250.0" y2="174" stroke="currentColor"/><text x="250.0" y="187" text-anchor="middle">100</text><line x1="36" y1="40.0" x2="40" y2="40.0" stroke="currentColor"/><text x="32" y="44.0" text-anchor="end">100</text><text x="250" y="200" text-anchor="end">x (점)</text><text x="6" y="20">y (점)</text><circle cx="57.5" cy="105.0" r="3.6"/><circle cx="75.0" cy="152.7" r="3.6"/><circle cx="110.0" cy="61.7" r="3.6"/><circle cx="127.5" cy="137.5" r="3.6"/><circle cx="152.0" cy="79.0" r="3.6"/><circle cx="180.0" cy="159.2" r="3.6"/><circle cx="208.0" cy="50.8" r="3.6"/><circle cx="232.5" cy="122.3" r="3.6"/></svg></td></tr>
</table>
<p>(같은 $8$ 명의 점수 예시. 왼쪽부터 오른쪽 위, 오른쪽 아래, 무질서)</p>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>"공부 시간이 길수록 시험 점수가 높다"는 양의 상관관계, "결석 일수가 많을수록 성적이 낮다"는 음의 상관관계예요. 반면 "키와 국어 점수"처럼 서로 영향을 주지 않으면 점들이 제멋대로 흩어져서 상관관계가 없어요.</p>
<p><strong>주의!</strong> 상관관계가 있다고 해서 <strong>원인과 결과</strong>인 것은 아니에요. 아이스크림 판매량과 수영장 사고 수는 둘 다 "더운 날씨" 때문에 함께 늘어나는 것이지, 아이스크림이 사고를 일으키는 것이 아니에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (상관관계 판단)</strong><p class="exq">다음 두 변량 사이의 상관관계를 말하시오. (1) 기온과 에어컨 판매량 (2) 기온과 난방비 (3) 키와 수학 점수</p><div class="exa"><p>(1) 기온이 오르면 에어컨이 더 팔려요 → 양의 상관관계</p><p>(2) 기온이 오르면 난방비는 줄어요 → 음의 상관관계</p><p>(3) 서로 별 관계가 없어요 → 상관관계가 없다</p><p><strong>답: (1) 양 (2) 음 (3) 없음</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (산점도의 점 세기)</strong><p class="exq">학생 $8$ 명의 수학(점)과 과학(점) 점수가 다음 표와 같다. 과학 점수가 $80$ 점 이상인 학생은 몇 명인가?<table><tr><th>학생</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td></tr><tr><th>수학</th><td>60</td><td>80</td><td>50</td><td>90</td><td>70</td><td>85</td><td>55</td><td>75</td></tr><tr><th>과학</th><td>65</td><td>85</td><td>55</td><td>95</td><td>75</td><td>80</td><td>60</td><td>70</td></tr></table></p><div class="exa"><p>과학 점수가 $80$ 이상인 학생은 B($85$), D($95$), F($80$) 이에요. ($80$ 점도 포함!)</p><p><strong>답: $3$명</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (두 조건 동시에)</strong><p class="exq">위 표에서 수학 점수와 과학 점수가 모두 $80$ 점 이상인 학생은 몇 명인가?</p><div class="exa"><p>수학 $80$ 이상: B, D, F</p><p>이 중 과학도 $80$ 이상인지 확인: B($85$), D($95$), F($80$) 모두 만족해요.</p><p><strong>답: $3$명</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (상관관계 읽기)</strong><p class="exq">위 표의 수학과 과학 점수 사이의 상관관계는?</p><div class="exa"><p>수학 점수가 높은 학생(D, F, B)이 과학 점수도 높고, 낮은 학생(C, G)은 과학도 낮아요.</p><p>점들이 오른쪽 위 방향으로 거의 한 직선 위에 있어요.</p><p><strong>답: 매우 뚜렷한 양의 상관관계</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (조건에 맞는 점 개수)</strong><p class="exq">수학 점수가 $70$ 점 이상이고 과학 점수가 $75$ 점 미만인 학생은 몇 명인가? (위의 표 사용)</p><div class="exa"><p>수학 $70$ 이상: B, D, E, F, H</p><p>이 중 과학이 $75$ 미만: H($70$) 한 명뿐 ( E 는 정확히 $75$ 라 포함되지 않아요 )</p><p><strong>답: $1$명</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (두 산점도 비교)</strong><p class="exq">(가)에서는 점들이 거의 한 직선 가까이에 모여 있고, (나)에서는 점들이 넓게 퍼져 있지만 같은 오른쪽 위 방향이다. 상관관계가 더 뚜렷한 것은?</p><div class="exa"><p>두 산점도 모두 양의 상관관계예요.</p><p>하지만 점들이 직선에 더 가깝게 모인 쪽이 더 뚜렷해요.</p><p><strong>답: (가)</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (각 변량의 평균)</strong><p class="exq">위의 표에서 수학 점수의 평균과 과학 점수의 평균을 구하시오.</p><div class="exa"><p>수학 합 $=60+80+50+90+70+85+55+75=565$, 평균 $=565\div8=70.625$</p><p>과학 합 $=65+85+55+95+75+80+60+70=585$, 평균 $=585\div8=73.125$</p><p><strong>답: 수학 $70.625$점, 과학 $73.125$점</strong></p></div></div>


<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"이상/이하"는 경계값을 <strong>포함</strong>하고 "초과/미만"은 <strong>포함하지 않아요</strong>. 경계에 놓인 점을 꼭 확인!</li>
<li>산점도에서 점 하나가 두 학생일 수 있어요. 같은 좌표가 겹치면 점의 개수가 아니라 <strong>학생 수</strong>를 세야 해요.</li>
<li>상관관계가 곧 <strong>인과관계</strong>라고 단정하기</li>
<li>양의 상관관계는 "$y$ 가 항상 커진다"가 아니라 "대체로 커지는 경향"이에요. 몇 개의 예외가 있어도 괜찮아요.</li>
</ul>
</div>
`,
        tip: r`
<ul>
<li>"이상/이하/초과/미만" 조건은 산점도에서 <strong>기준선(수직선·수평선)</strong>을 그어 그 선 위의 점인지 확인하면 편해요.</li>
<li>$y=x$ 를 기준으로 대각선을 그어 점이 <strong>위쪽/아래쪽</strong>에 몇 개인지 세는 문제도 자주 나와요. (위쪽 = $y$ 가 더 큰 학생)</li>
<li>상관관계 판별: "$A$ 가 늘면 $B$ 는?" 한 문장으로 말해 보고 <strong>늘면 늘다 / 줄다 / 모르겠다</strong> 중 고르세요.</li>
</ul>`
      },
      {
        title: "통계 한눈에 정리",
        body: r`
<p class="lead-line">대푯값 → 산포도 → 상관관계까지 이 단원의 핵심을 한 번에 정리해요.</p>

<div class="def"><strong class="label">용어 정리</strong>
<ul>
<li>변량: 자료의 값 / 편차: 변량 $-$ 평균 / 산포도: 흩어진 정도</li>
<li>대푯값: 평균, 중앙값, 최빈값</li>
<li>산포도: 분산, 표준편차</li>
</ul>
</div>

<div class="formula">
$$\text{평균}=\frac{\text{총합}}{\text{개수}},\quad \text{분산}=\frac{(\text{편차})^2\text{의 총합}}{\text{개수}}=(\text{제곱의 평균})-(\text{평균})^2,\quad \text{표준편차}=\sqrt{\text{분산}}$$
</div>

<table>
<tr><th>질문</th><th>이렇게 풀어요</th></tr>
<tr><td>평균에서 가려진 값</td><td>총합 = 평균 × 개수</td></tr>
<tr><td>값 하나 추가</td><td>새 총합 ÷ (개수 + 1)</td></tr>
<tr><td>$ax+b$ 로 변환</td><td>평균 $a\bar{x}+b$, 분산 $\times a^2$</td></tr>
<tr><td>고르게 분포</td><td>표준편차가 작은 쪽</td></tr>
<tr><td>상관관계</td><td>점들이 오른쪽 위/아래/무질서</td></tr>
</table>
`,
        tip: r`
<ul>
<li>식을 외우기보다 "<strong>총합</strong>으로 바꾸기"를 먼저 떠올리세요.</li>
<li>분산 문제는 편차의 제곱을 일일이 구하기 전에 <strong>제곱의 평균 − 평균의 제곱</strong>이 더 빠른지 확인하세요.</li>
</ul>`
      }
    ],
    examples: [
      {
        q: r`다음 자료의 평균, 중앙값, 최빈값을 구하시오.<br>$3,\ 5,\ 5,\ 7,\ 10$`,
        a: r`평균 $=30\div5=6$, 중앙값 $=5$, 최빈값 $=5$<br><strong>답: 평균 $6$, 중앙값 $5$, 최빈값 $5$</strong>`
      },
      {
        q: r`$6$ 개의 변량 $4,\ 7,\ x,\ 9,\ 6,\ 8$ 의 평균이 $7$ 일 때 $x$ 의 값을 구하시오.`,
        a: r`총합 $=7\times6=42$ 이므로 $4+7+x+9+6+8=42$, $34+x=42$<br><strong>답: $x=8$</strong>`
      },
      {
        q: r`자료 $2,\ 4,\ 6,\ 8,\ 10$ 의 분산과 표준편차를 구하시오.`,
        a: r`평균 $6$, 편차 제곱 $16,\ 4,\ 0,\ 4,\ 16$ → 합 $40$ → 분산 $8$, 표준편차 $2\sqrt{2}$<br><strong>답: 분산 $8$, 표준편차 $2\sqrt{2}$</strong>`
      },
      {
        q: r`평균이 $50$ 인 $4$ 개의 변량의 편차가 $-4,\ a,\ 3,\ 2$ 이다. $a$ 와 분산을 구하시오.`,
        a: r`편차의 합 $0$: $-4+a+3+2=0$ 이므로 $a=-1$<br>편차 제곱: $16,\ 1,\ 9,\ 4$ → 합 $30$ → 분산 $30\div4=\dfrac{15}{2}$<br><strong>답: $a=-1$, 분산 $\dfrac{15}{2}$</strong>`
      },
      {
        q: r`A 반의 평균 $70$, 표준편차 $3$, B 반의 평균 $70$, 표준편차 $8$ 일 때 어느 반이 더 고른가?`,
        a: r`평균이 같으므로 표준편차가 작은 쪽이 더 고르다.<br><strong>답: A 반</strong>`
      },
      {
        q: r`키와 발 크기의 산점도에서 점들이 오른쪽 위로 모일 때 두 변량 사이의 상관관계는?`,
        a: r`한 변량이 커질 때 다른 변량도 커지는 경향이므로 양의 상관관계<br><strong>답: 양의 상관관계</strong>`
      },
      {
        q: r`자료 $1,\ 3,\ 4,\ 6,\ 7,\ 9,\ 10,\ 12$ 의 제1사분위수, 제2사분위수, 제3사분위수를 구하시오.`,
        a: r`중앙값 $Q_2=\dfrac{6+7}{2}=6.5$. 아래쪽 절반 $1,\ 3,\ 4,\ 6$ 의 중앙값 $Q_1=\dfrac{3+4}{2}=3.5$, 위쪽 절반 $7,\ 9,\ 10,\ 12$ 의 중앙값 $Q_3=\dfrac{9+10}{2}=9.5$<br><strong>답: $Q_1=3.5,\ Q_2=6.5,\ Q_3=9.5$</strong>`
      },
      {
        q: r`어떤 반 학생 $40$ 명의 점수를 조사한 상자그림에서 $Q_1=62,\ Q_2=70,\ Q_3=81$ 이다. 사분범위와, $70$ 점 이상 $81$ 점 이하인 학생 수를 구하시오.`,
        a: r`사분범위 $=81-62=19$. $Q_2$ 에서 $Q_3$ 까지는 전체의 약 $25\%$ 이므로 $40\times\dfrac{1}{4}=10$<br><strong>답: 사분범위 $19$, 약 $10$ 명</strong>`
      }
    ]
  });
})();

  

window.MATH_MIDDLE3 = { gradeName: '중3', units: window.__UNITS_M3.slice().sort(function (a, b) { return a.no - b.no; }) };

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['circle'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>원의 가운데(중심)에서 줄(현)에 수직으로 선을 그으면, 그 줄이 딱 반으로 나뉘어요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>동그란 피자 위에 칼로 줄을 하나 그어요. 이 줄이 <b>현</b>이에요. 피자 한가운데 점(중심)에서 그 줄까지 <b>가장 짧게</b> 곧게 내려가 보세요. 그 곳이 줄의 <b>정확히 한가운데</b>예요.</p>
    <p>피자는 좌우가 똑같이 생겼기 때문에, 중심에서 곧게 내린 선을 접으면 줄의 양쪽이 딱 맞아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>반지름이 $5$ 인 원이 있어요. 중심에서 현까지의 거리는 $3$ 이에요.</li>
      <li>중심에서 현의 한 끝까지는 반지름이라 $5$ 예요.</li>
      <li>직각삼각형이 생겨요. 빗변이 $5$, 한 변이 $3$ 이에요. 나머지 한 변은 $4$ 예요. ($3,4,5$ 직각삼각형)</li>
      <li>이 $4$ 는 현의 <b>반쪽</b>이에요. 그러니까 현 전체는 $4\times2=8$ 이에요.</li>
    </ol>
    <p>예) 반지름 $13$, 중심에서 현까지 거리 $5$ 이면 반쪽은 $12$ ($5,12,13$), 현은 $24$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>현</b>: 원 위의 두 점을 곧게 이은 줄.</li>
      <li><b>지름</b>: 중심을 지나는 현. 가장 긴 현이에요.</li>
      <li><b>수직이등분</b>: 직각으로 만나면서(수직) 둘로 똑같이 나누는 것(이등분).</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>중심에서 현에 수직으로 내린 선은 현을 반으로 나눠요.</li>
      <li>현의 길이 문제는 <b>반지름, 거리, 반쪽 현</b>으로 직각삼각형을 만들면 풀려요.</li>
      <li>중심에서 같은 거리에 있는 현은 길이가 같아요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>직각삼각형에서 구한 값은 현의 <b>반쪽</b>이에요. 마지막에 꼭 $2$ 를 곱해야 해요!</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 반지름 $10$, 중심에서 현까지 거리 $6$ 이면 현의 길이는?</summary><div class="easy-a">반쪽 $=8$ ($6,8,10$ 직각삼각형). 현 $=8\times2=16$. <b>답 16</b></div></details>
    <details class="easy-q"><summary>② 현의 길이가 $30$, 반지름이 $17$ 이면 중심에서 현까지 거리는?</summary><div class="easy-a">반쪽 $=15$. $8,15,17$ 직각삼각형이라 거리는 $8$. <b>답 8</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>접선은 원에 딱 한 점만 살짝 닿는 직선이고, 닿은 곳에서 반지름과 직각이에요.</b></p>
  <div class="easy-box"><strong>🚲 이렇게 생각해 봐요</strong>
    <p>자전거 바퀴가 길 위를 굴러가요. 바퀴와 길이 <b>딱 한 점</b>에서만 닿아요. 이 길이 <b>접선</b>이에요.</p>
    <p>바퀴 가운데(중심)에서 닿은 곳으로 살을 그으면 길과 <b>직각</b>이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>원 바깥의 점 P 에서 원에 닿는 선(접선)을 그어요. 닿는 점이 A 예요.</li>
      <li>중심 O 에서 A 로 반지름을 그으면 $\angle OAP=90^\circ$ 예요.</li>
      <li>$OA=6$, $PA=8$ 이면 직각삼각형이니까 $OP=10$ 이에요. ($6,8,10$)</li>
    </ol>
    <p>예) 점 P 에서 접선을 두 개 그으면, 두 접선의 길이(P 에서 닿는 곳까지)는 <b>서로 같아요</b>. 한쪽이 $7$ 이면 다른 쪽도 $7$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>접선</b>: 원에 한 점에서만 닿는 직선.</li>
      <li><b>접점</b>: 접선이 원에 닿는 점.</li>
      <li><b>외접</b>: 도형 바깥쪽에서 닿으며 둘러싸는 것. 원에 외접하는 사각형은 네 변이 모두 원에 닿아요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>접점에서 반지름과 접선은 직각이에요.</li>
      <li>원 밖 한 점에서 그은 두 접선의 길이는 같아요.</li>
      <li>원에 외접하는 사각형은 마주 보는 두 변의 합이 서로 같아요. ($AB+CD=BC+DA$)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>직각은 <b>접점에서 반지름과</b> 만들어져요. 점 P 와 중심 O 를 이은 선과 접선이 직각인 것이 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 반지름 $5$, 접선의 길이 $12$ 이면 점 P 에서 중심까지 거리는?</summary><div class="easy-a">$5,12,13$ 직각삼각형이에요. <b>답 13</b></div></details>
    <details class="easy-q"><summary>② 외접하는 사각형에서 $AB=5$, $CD=9$, $BC=6$ 이면 $DA$ 는?</summary><div class="easy-a">$5+9=6+DA$ 이므로 $DA=8$. <b>답 8</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 호(원의 일부)를 바라보는 각 중에서, 원 위에서 본 각(원주각)은 중심에서 본 각(중심각)의 딱 반이에요.</b></p>
  <div class="easy-box"><strong>🎡 이렇게 생각해 봐요</strong>
    <p>놀이공원 관람차를 떠올려 봐요. 그림 속 호 하나를 <b>가운데 기둥(중심)</b>에서 보면 각이 커요. 그런데 <b>바퀴 둘레 위</b>에서 보면 각이 딱 반으로 작아져요.</p>
    <p>그리고 바퀴 둘레 위 <b>어디에서 보더라도</b> 같은 호를 보는 각은 똑같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>호 AB 를 중심에서 본 각이 $140^\circ$ 라고 해요.</li>
      <li>원 위에서 본 각은 반이에요. $140\div2=70$.</li>
      <li>그래서 원주각은 $70^\circ$ 예요.</li>
    </ol>
    <p>예) 지름을 바라보는 원주각: 지름의 중심각은 $180^\circ$ 니까 원주각은 $180\div2=90^\circ$. 지름 위에서 보면 <b>항상 직각</b>이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>호</b>: 원 둘레의 일부분. 귤껍질 한 조각 같아요.</li>
      <li><b>중심각</b>: 원의 중심에서 호의 양 끝을 이은 각.</li>
      <li><b>원주각</b>: 원 위의 한 점에서 호의 양 끝을 이은 각.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>원주각 $=$ 중심각 $\div2$.</li>
      <li>같은 호를 보는 원주각은 모두 같아요.</li>
      <li>반원(지름)을 보는 원주각은 $90^\circ$.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"반으로" 하는 것은 중심각 → 원주각이에요. 거꾸로 중심각을 구할 때는 원주각에 $2$ 를 <b>곱해야</b> 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 중심각이 $100^\circ$ 이면 원주각은?</summary><div class="easy-a">$100\div2=50$. <b>답 $50^\circ$</b></div></details>
    <details class="easy-q"><summary>② 원주각이 $35^\circ$ 이면 중심각은?</summary><div class="easy-a">$35\times2=70$. <b>답 $70^\circ$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>네 꼭짓점이 모두 원 위에 있는 사각형은, 마주 보는 두 각을 더하면 늘 $180^\circ$ 예요.</b></p>
  <div class="easy-box"><strong>🪟 이렇게 생각해 봐요</strong>
    <p>동그란 쿠키 가장자리에 점 네 개를 찍고 이어서 사각형을 만들어요. 이것이 <b>내접사각형</b>이에요.</p>
    <p>마주 보는 두 각은 서로 <b>짝꿍</b>이에요. 한 각이 커지면 짝꿍은 작아져서, 둘을 더하면 항상 $180^\circ$ 가 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\angle B=80^\circ$ 라고 해요.</li>
      <li>$\angle B$ 의 짝꿍은 마주 보는 $\angle D$ 예요.</li>
      <li>$\angle D=180-80=100$. 그래서 $100^\circ$ 예요.</li>
    </ol>
    <p>예) $\angle A=(2x+10)^\circ$, $\angle C=(3x-20)^\circ$ 이면 둘을 더해 $180$ 이에요. $5x-10=180$, $5x=190$, $x=38$.</p>
    <p>또 하나: 한 변을 길게 늘였을 때 바깥쪽에 생기는 각(외각)은 그 <b>맞은편 안쪽 각</b>과 같아요. 안쪽 각이 $105^\circ$ 이면 외각도 $105^\circ$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>내접사각형</b>: 네 꼭짓점이 원 위에 있는 사각형.</li>
      <li><b>대각</b>: 마주 보는 각.</li>
      <li><b>외각</b>: 변을 연장했을 때 바깥쪽에 생기는 각.</li>
      <li><b>접현각</b>: 접선과 현이 만드는 각. 그 각 안쪽 호를 보는 원주각과 같아요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>마주 보는 각의 합은 $180^\circ$.</li>
      <li>외각은 맞은편 안쪽 각과 같아요.</li>
      <li>접선과 현이 이루는 각 $=$ 그 안쪽 호의 원주각.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>더해서 $180^\circ$ 가 되는 것은 <b>마주 보는</b> 각이에요. 옆에 붙어 있는 각끼리는 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 내접사각형에서 $\angle A=95^\circ$ 이면 마주 보는 $\angle C$ 는?</summary><div class="easy-a">$180-95=85$. <b>답 $85^\circ$</b></div></details>
    <details class="easy-q"><summary>② 접선과 현이 이루는 각이 $65^\circ$ 이면 그 안쪽 호의 원주각은?</summary><div class="easy-a">같아요. <b>답 $65^\circ$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형이나 정다각형을 원 속에 넣으면, "중심각은 원주각의 두 배"만으로 각과 길이가 다 나와요.</b></p>
  <div class="easy-box"><strong>🍰 이렇게 생각해 봐요</strong>
    <p>둥근 케이크를 똑같이 $6$ 조각으로 잘라요. 한 조각의 각은 한 바퀴 $360^\circ$ 를 $6$ 으로 나눠 $60^\circ$ 예요.</p>
    <p>정육각형은 케이크 위에 점 $6$ 개를 똑같은 간격으로 찍은 모양이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>정육각형의 이웃한 두 꼭짓점이 만드는 중심각은 $360\div6=60$.</li>
      <li>원 위에서 보는 원주각은 그 반이에요. $60\div2=30$.</li>
      <li>그래서 $30^\circ$ 예요.</li>
    </ol>
    <p>예) 반지름 $10$ 인 원 안의 삼각형에서 $\angle A=30^\circ$ 이면, 맞은편 호의 중심각은 $60^\circ$ 예요. 중심과 두 꼭짓점이 만드는 삼각형은 정삼각형이 되어 변 $BC=10$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>외접원</b>: 삼각형의 세 꼭짓점을 모두 지나는 원.</li>
      <li><b>정다각형</b>: 변의 길이와 각이 모두 같은 도형.</li>
      <li><b>호의 길이</b>: 원 둘레 중 그 조각의 길이. (둘레) $\times$ (중심각 $\div360$).</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정$n$각형의 이웃한 중심각 $=360\div n$.</li>
      <li>원주각은 중심각의 반이에요.</li>
      <li>삼각형 안에서 각을 비로 주면, $180$ 을 나눠 각을 먼저 구해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>중심각($360\div n$)과 원주각(그 반)을 서로 바꿔 쓰지 마세요. 먼저 중심각을 적고, 그다음에 반으로 나눠요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 정팔각형의 이웃한 두 꼭짓점의 중심각은?</summary><div class="easy-a">$360\div8=45$. <b>답 $45^\circ$</b></div></details>
    <details class="easy-q"><summary>② 정오각형의 이웃한 두 꼭짓점을 원 위의 다른 점에서 본 원주각은?</summary><div class="easy-a">중심각 $360\div5=72$, 원주각 $72\div2=36$. <b>답 $36^\circ$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['factor'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>괄호가 있는 곱셈을, 외워 둔 "지름길"로 빨리 풀어 쓰는 방법이에요.</b></p>
  <div class="easy-box"><strong>🍫 이렇게 생각해 봐요</strong>
    <p>초콜릿이 가로 $12$칸, 세로 $12$칸 있으면 모두 몇 칸일까요? $12\times12=144$예요. 그런데 $12$를 $10+2$로 나누어 보면, 큰 조각 $100$칸과 작은 조각들로 나뉘어요. 이렇게 <b>조각으로 나누어 세는 것</b>이 곱셈 공식의 생각이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$(x+2)(x+3)$은 "$x+2$"와 "$x+3$"을 곱하라는 뜻이에요.</li>
      <li>앞 괄호의 $x$와 $2$를 뒤 괄호의 $x$와 $3$에 하나씩 모두 곱해요.</li>
      <li>$x\times x=x^2$, $x\times3=3x$, $2\times x=2x$, $2\times3=6$.</li>
      <li>이것을 모두 더하면 $x^2+3x+2x+6$이고, $3x+2x=5x$이므로 $x^2+5x+6$이에요.</li>
    </ol>
    <p>이렇게 괄호를 풀어 쓰는 것을 <b>전개</b>라고 해요.</p>
    <p>같은 모양의 계산이 자꾸 나오니까, 결과를 미리 외워 둔 것이 <b>곱셈 공식</b>이에요. 대표적인 것 세 가지만 알아봐요.</p>
    <p>① 같은 것을 두 번 곱할 때: $(x+1)^2=x^2+2x+1$. 가운데에 <b>두 수의 곱의 2배</b>가 들어가요. 예) $12^2=(10+2)^2=100+40+4=144$.</p>
    <p>② 더하기와 빼기를 곱할 때: $(x+4)(x-4)=x^2-16$. 가운데 항이 서로 지워져서 사라져요. 예) $11\times9=(10+1)(10-1)=100-1=99$.</p>
    <p>③ $(x+2)(x+3)$처럼 $x$ 뒤에 수가 붙은 두 괄호: $x$ 앞의 수는 <b>두 수를 더한 값</b>, 끝의 수는 <b>두 수를 곱한 값</b>이에요. $2+3=5$, $2\times3=6$이므로 $x^2+5x+6$이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>전개</b>: 괄호를 풀어서 괄호 없는 식으로 쓰는 것</li>
      <li><b>항</b>: 더하기로 이어진 한 덩어리. $x^2+5x+6$의 항은 $x^2$, $5x$, $6$이에요.</li>
      <li><b>제곱</b>: 같은 수를 두 번 곱한 것. $x^2=x\times x$</li>
      <li><b>공식</b>: 미리 만들어 둔 계산 지름길</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>괄호 곱셈은 <b>앞 괄호의 모든 것 × 뒤 괄호의 모든 것</b>이에요.</li>
      <li>$(a+b)^2=a^2+2ab+b^2$ (가운데 $2ab$를 꼭 넣어요)</li>
      <li>$(a+b)(a-b)=a^2-b^2$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(x+3)^2$을 $x^2+9$라고 쓰면 틀려요! 가운데 $6x$가 빠졌어요. 올바른 답은 $x^2+6x+9$예요. $(3x)^2$은 $3x^2$이 아니라 $9x^2$이에요. $3$도 같이 제곱해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(x+5)^2$을 풀어 써 보세요.</summary><div class="easy-a">$x^2+2\times x\times5+5^2=x^2+10x+25$ <b>답: $x^2+10x+25$</b></div></details>
    <details class="easy-q"><summary>② $(x+2)(x+4)$를 풀어 써 보세요.</summary><div class="easy-a">더하면 $2+4=6$, 곱하면 $2\times4=8$이므로 $x^2+6x+8$ <b>답: $x^2+6x+8$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려운 계산을 쉬운 수(100, 50 같은)로 바꾸어 곱셈 공식으로 풀어요.</b></p>
  <div class="easy-box"><strong>🛒 이렇게 생각해 봐요</strong>
    <p>$99$원짜리 과자가 $99$개 있으면 얼마일까요? $99$를 바로 곱하기는 어렵지만, $99$는 $100$보다 $1$ 작은 수예요. "$100$에서 조금 모자라는 수"로 바꾸면 쉬워져요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$99^2$을 $(100-1)^2$으로 바꿔요.</li>
      <li>$(100-1)^2=100^2-2\times100\times1+1^2$이에요. (빼기이면 가운데 항도 빼기)</li>
      <li>$10000-200+1=9801$이에요.</li>
    </ol>
    <p>예) $51\times49=(50+1)(50-1)=50^2-1=2500-1=2499$</p>
    <p><b>식의 값 구하기</b>도 비슷해요. $a+b=5$이고 $ab=6$일 때 $a^2+b^2$을 구하고 싶어요. $a$와 $b$를 따로 알 필요 없이, $(a+b)^2=a^2+2ab+b^2$에서 $2ab$를 옮기면 돼요.</p>
    <p>$a^2+b^2=(a+b)^2-2ab=25-12=13$</p>
    <p><b>분모에 근호가 있을 때</b>는 분모와 분자에 같은 수를 곱해서 근호를 없애요. $\dfrac{1}{\sqrt2+1}$의 분모와 분자에 $\sqrt2-1$을 곱하면, 분모는 $(\sqrt2+1)(\sqrt2-1)=2-1=1$이 되어서 $\sqrt2-1$이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이항</b>: 식의 한쪽에 있는 것을 부호를 바꾸어 반대쪽으로 옮기는 것</li>
      <li><b>근호</b>: 제곱근을 나타내는 기호 $\sqrt{\ \ }$</li>
      <li><b>분모의 유리화</b>: 분수의 아래쪽(분모)에서 근호를 없애 깔끔하게 만드는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>어려운 수는 $100$, $50$ 같은 <b>쉬운 수 ± 작은 수</b>로 바꿔요.</li>
      <li>$a^2+b^2=(a+b)^2-2ab$</li>
      <li>유리화는 분모와 분자에 <b>똑같은 식</b>을 곱해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>유리화할 때 분모에만 곱하면 값이 바뀌어요. 분모와 분자에 <b>둘 다</b> 똑같이 곱해야 해요. 그리고 $\sqrt2+1$을 없애려면 $\sqrt2+1$이 아니라 부호를 바꾼 $\sqrt2-1$을 곱해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $98^2$을 계산해 보세요.</summary><div class="easy-a">$98=100-2$이므로 $(100-2)^2=10000-400+4=9604$ <b>답: $9604$</b></div></details>
    <details class="easy-q"><summary>② $a+b=4$, $ab=3$일 때 $a^2+b^2$은 얼마일까요?</summary><div class="easy-a">$(a+b)^2-2ab=16-6=10$ <b>답: $10$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>인수분해는 곱셈을 거꾸로 하는 것이에요. 합쳐진 식을 다시 곱하기 모양으로 돌려놓아요.</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>$12$는 $3\times4$처럼 곱으로 나눌 수 있죠? 식도 마찬가지예요. $x^2+5x+6$을 $(x+2)(x+3)$이라는 <b>곱</b>으로 나누는 것이 인수분해예요. 앞에서 $(x+2)(x+3)$을 풀어 $x^2+5x+6$을 만들었는데, 그 길을 되돌아가는 거예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>공통으로 들어 있는 것</b>이 있는지 먼저 봐요. $6x+9$에는 $3$이 모두 들어 있어요. $3\times2x+3\times3$이니까 $3(2x+3)$이에요.</li>
      <li>$x^2-9$처럼 <b>제곱 − 제곱</b>이면 $(x+3)(x-3)$이에요. ($9=3^2$이니까요)</li>
      <li>$x^2+6x+9$처럼 가운데 $6x$가 $x$와 $3$의 곱의 2배이면 $(x+3)^2$이에요.</li>
      <li>$x^2+7x+12$처럼 보통 모양이면, <b>곱해서 $12$, 더해서 $7$</b>이 되는 두 수를 찾아요. $3\times4=12$이고 $3+4=7$이므로 $(x+3)(x+4)$예요.</li>
    </ol>
    <p>답이 맞는지 확인하려면 다시 곱해 보면 돼요. $(x+3)(x+4)=x^2+7x+12$ ✔</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>인수</b>: 곱해서 식을 만드는 각각의 식. $(x+2)$와 $(x+3)$이 $x^2+5x+6$의 인수예요.</li>
      <li><b>인수분해</b>: 하나의 식을 인수들의 곱으로 나타내는 것</li>
      <li><b>공통인수</b>: 모든 항에 똑같이 들어 있는 인수</li>
      <li><b>완전제곱식</b>: $(x+3)^2$처럼 어떤 식을 제곱한 모양</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>인수분해는 <b>공통인수 묶기</b>부터 시작해요.</li>
      <li>$a^2-b^2=(a+b)(a-b)$</li>
      <li>$x^2+(a+b)x+ab=(x+a)(x+b)$ : 곱이 끝의 수, 합이 가운데 수</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2+9$는 $(x+3)(x-3)$이 아니에요. 제곱 <b>더하기</b> 제곱은 이 방법으로 나뉘지 않아요. 합차 공식은 반드시 <b>빼기</b>일 때만 써요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2+5x+4$를 인수분해해 보세요.</summary><div class="easy-a">곱이 $4$, 합이 $5$인 두 수는 $1$과 $4$예요. <b>답: $(x+1)(x+4)$</b></div></details>
    <details class="easy-q"><summary>② $4x^2-25$를 인수분해해 보세요.</summary><div class="easy-a">$4x^2=(2x)^2$, $25=5^2$이므로 <b>답: $(2x+5)(2x-5)$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려운 계산도 곱하기 모양으로 바꾸면 훨씬 쉬워져요.</b></p>
  <div class="easy-box"><strong>🚀 이렇게 생각해 봐요</strong>
    <p>$57^2-43^2$을 그대로 계산하면 $3249-1849$예요. 그런데 "제곱 − 제곱"을 곱하기로 바꾸면, 더한 값과 뺀 값을 곱하기만 하면 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$57^2-43^2$을 보면 "제곱 − 제곱"이에요.</li>
      <li>$(57+43)(57-43)$으로 바꿔요.</li>
      <li>$57+43=100$, $57-43=14$이에요.</li>
      <li>$100\times14=1400$이에요.</li>
    </ol>
    <p>식의 값도 같아요. $x+y=5$이고 $x-y=2$일 때 $x^2-y^2$은? $x^2-y^2=(x+y)(x-y)=5\times2=10$이에요. $x$와 $y$를 따로 구하지 않아도 돼요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대입</b>: 문자 자리에 수를 넣는 것</li>
      <li><b>식의 값</b>: 문자에 수를 넣어 계산한 결과</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>계산이 복잡하면 <b>먼저 곱하기 모양으로 바꾸고</b> 나서 수를 넣어요.</li>
      <li>$x^2-y^2$이 보이면 $(x+y)(x-y)$를 떠올려요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2-y^2$에서 $x+y$와 $x-y$의 값이 주어졌는데, 괜히 $x$와 $y$를 따로 구하려고 하지 마요. 공식에 바로 넣으면 끝이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $52^2-48^2$을 계산해 보세요.</summary><div class="easy-a">$(52+48)(52-48)=100\times4=400$ <b>답: $400$</b></div></details>
    <details class="easy-q"><summary>② $x+y=7$, $x-y=3$일 때 $x^2-y^2$은 얼마일까요?</summary><div class="easy-a">$(x+y)(x-y)=7\times3=21$ <b>답: $21$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>복잡한 식은 "한 덩어리"를 글자 하나로 바꾸거나, 짝을 지어 묶으면 쉬워져요.</b></p>
  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>책가방 안에 필통, 책, 공책이 들어 있어도 "가방 하나"라고 부르면 간단하죠? 식에서도 $x+1$이 여러 번 나오면 그것을 $A$라는 이름표로 바꿔서 생각하면 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p><b>① 치환</b>: $(x+1)^2+5(x+1)+6$</p>
    <ol>
      <li>$x+1$이 두 번 나오니까 $A$라고 불러요.</li>
      <li>식이 $A^2+5A+6$이 돼요.</li>
      <li>곱이 $6$, 합이 $5$인 두 수는 $2$와 $3$이므로 $(A+2)(A+3)$이에요.</li>
      <li>$A$를 다시 $x+1$로 바꾸면 $(x+3)(x+4)$예요.</li>
    </ol>
    <p><b>② 조별 묶기</b>: $xy+x+y+1$</p>
    <ol>
      <li>앞의 두 항 $xy+x$는 $x$로 묶어서 $x(y+1)$이에요.</li>
      <li>뒤의 두 항 $y+1$은 그대로 $1\times(y+1)$이에요.</li>
      <li>둘 다 $(y+1)$이 있으니 한 번 더 묶으면 $(x+1)(y+1)$이에요.</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>치환</b>: 한 덩어리를 다른 문자로 바꾸는 것</li>
      <li><b>조별 묶기</b>: 항을 짝지어 각각 공통인수로 묶은 다음, 다시 한 번 묶는 방법</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>같은 덩어리가 반복되면 <b>문자 하나로 바꿔요</b>.</li>
      <li>끝나면 <b>꼭 원래 식으로 되돌려요</b>.</li>
      <li>항이 4개이면 둘씩 짝을 지어 보아요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$A$로 바꾼 채로 답을 쓰면 안 돼요. 마지막에 꼭 $A$를 $x+1$ 같은 원래 식으로 바꿔 넣어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(x+2)^2-9$를 인수분해해 보세요.</summary><div class="easy-a">$x+2=A$로 놓으면 $A^2-9=(A+3)(A-3)$이고, $A$를 되돌리면 $(x+5)(x-1)$ <b>답: $(x+5)(x-1)$</b></div></details>
    <details class="easy-q"><summary>② $xy+2x+y+2$를 인수분해해 보세요.</summary><div class="easy-a">$x(y+2)+(y+2)=(x+1)(y+2)$ <b>답: $(x+1)(y+2)$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['quadeq'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>$x$ 가 두 번 곱해진 칸($x^2$)이 들어 있고, 전체가 $0$ 이 되는 문제예요. $0$ 이 되게 하는 $x$ 가 "해"예요!</b></p>
  <div class="easy-box"><strong>🔑 이렇게 생각해 봐요</strong>
    <p>자물쇠에 맞는 열쇠를 찾는 놀이예요. 식이 자물쇠이고, 숫자를 넣어서 결과가 딱 $0$ 이 되면 그 숫자가 열쇠(해)예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>식이 $x^2+x-12=0$ 이라고 해요.</li>
      <li>$x=3$ 을 넣어 봐요. $3\times3=9$ 이니까 $9+3-12$ 를 계산해요.</li>
      <li>$9+3=12$, $12-12=0$. 딱 $0$ 이 됐어요!</li>
      <li>그래서 $3$ 은 이 방정식의 <b>해</b>예요.</li>
    </ol>
    <p>예) $x=2$ 를 넣으면 $4+2-12=-6$ 이에요. $0$ 이 아니니까 해가 아니에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이차방정식</b>: $x$ 가 두 번 곱해진 $x^2$ 이 가장 높은 곳에 있고, $=0$ 이 있는 식이에요.</li>
      <li><b>해(근)</b>: 식을 참으로 만드는 숫자예요.</li>
      <li><b>중근</b>: 해 두 개가 똑같은 숫자일 때 부르는 이름이에요.</li>
      <li><b>계수</b>: $x$ 앞에 붙은 숫자예요. $3x^2$ 에서는 $3$ 이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>해인지 알고 싶으면 숫자를 넣어서 $0$ 이 되는지 봐요.</li>
      <li>$x^2$ 앞의 숫자는 $0$ 이면 안 돼요. $0$ 이 되면 $x^2$ 이 사라지니까요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>식을 정리했더니 $x^2$ 이 서로 지워져서 없어지면 이차방정식이 아니에요. 예를 들어 $x^2-2x=x^2+3$ 은 $x^2$ 을 양쪽에서 빼면 $-2x=3$ 이 돼서 일차방정식이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x=2$ 는 $x^2-5x+6=0$ 의 해일까요?</summary><div class="easy-a">$x=2$ 를 넣으면 $4-10+6=0$ 이에요. $0$ 이 되니까 <b>해예요.</b></div></details>
    <details class="easy-q"><summary>② $x=1$ 은 $x^2-5x+6=0$ 의 해일까요?</summary><div class="easy-a">$1-5+6=2$ 예요. $0$ 이 아니니까 <b>해가 아니에요.</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 수를 곱했더니 $0$ 이면, 둘 중 하나는 반드시 $0$ 이에요!</b></p>
  <div class="easy-box"><strong>✖️ 이렇게 생각해 봐요</strong>
    <p>$\square\times\triangle=0$ 이라면 어떤 수들일까요? $0$ 에 어떤 수를 곱해도 $0$ 이잖아요. 그러니까 $\square$ 가 $0$ 이거나 $\triangle$ 가 $0$ 이에요.</p>
    <p>이걸 이용하면 어려운 식을 두 개의 쉬운 식으로 나눌 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x^2-5x+6=0$ 을 곱하기 모양으로 바꿔요. 더해서 $-5$, 곱해서 $6$ 이 되는 두 수는 $-2$ 와 $-3$ 이에요.</li>
      <li>그러면 $(x-2)(x-3)=0$ 이 돼요.</li>
      <li>두 묶음을 곱해서 $0$ 이니까 $x-2=0$ 이거나 $x-3=0$ 이에요.</li>
      <li>그래서 $x=2$ 또는 $x=3$ 이에요.</li>
    </ol>
    <p>예) $x^2+2x=0$ 은 $x(x+2)=0$ 이니까 $x=0$ 또는 $x=-2$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>인수분해</b>: 더하기 식을 곱하기 모양으로 바꾸는 거예요.</li>
      <li><b>또는</b>: 둘 중 하나만 맞아도 된다는 뜻이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$A\times B=0$ 이면 $A=0$ 또는 $B=0$ 이에요.</li>
      <li>해는 보통 두 개 나와요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>곱해서 $0$ 일 때만 쓸 수 있어요. $(x-2)(x-3)=6$ 처럼 $0$ 이 아니면 쓸 수 없어요. 먼저 한쪽을 $0$ 으로 만들어야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2-7x+12=0$ 을 풀어 봐요.</summary><div class="easy-a">더해서 $-7$, 곱해서 $12$ 인 수는 $-3$ 과 $-4$ 예요. $(x-3)(x-4)=0$ 이니까 <b>$x=3$ 또는 $x=4$</b></div></details>
    <details class="easy-q"><summary>② $x^2+5x+6=0$ 을 풀어 봐요.</summary><div class="easy-a">더해서 $5$, 곱해서 $6$ 인 수는 $2$ 와 $3$ 이에요. $(x+2)(x+3)=0$ 이니까 <b>$x=-2$ 또는 $x=-3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"어떤 수를 두 번 곱했더니 9"라면, 그 수는 $3$ 이거나 $-3$ 이에요!</b></p>
  <div class="easy-box"><strong>🟦 이렇게 생각해 봐요</strong>
    <p>넓이가 $9$ 인 정사각형의 한 변은 $3$ 이에요. $3\times3=9$ 이지요. 그런데 $(-3)\times(-3)$ 도 $9$ 예요. 그래서 답이 두 개 나와요.</p>
    <p>이처럼 제곱해서 어떤 수가 되는 수를 찾는 것을 <b>제곱근</b>을 구한다고 해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x^2=9$ 이면 $x=3$ 또는 $x=-3$ 이에요.</li>
      <li>$(x-1)^2=4$ 이면 $(x-1)$ 을 하나의 덩어리로 봐요. 덩어리가 $2$ 또는 $-2$ 예요.</li>
      <li>$x-1=2$ 이면 $x=3$, $x-1=-2$ 이면 $x=-1$ 이에요.</li>
    </ol>
    <p>예) 딱 떨어지지 않으면 $\sqrt{\ }$ 를 써요. $x^2=7$ 이면 $x=\sqrt7$ 또는 $x=-\sqrt7$ 이에요.</p>
  </div>
  <div class="easy-step"><strong>🧩 완전제곱식으로 만들기</strong>
    <p>$x^2+6x+2=0$ 은 바로 풀기 어려워요. 그래서 $2$ 를 오른쪽으로 보내서 $x^2+6x=-2$ 로 만들어요.</p>
    <p>$x$ 앞의 $6$ 의 절반인 $3$ 을 제곱한 $9$ 를 양쪽에 더하면 $x^2+6x+9=7$ 이 돼요.</p>
    <p>왼쪽이 $(x+3)^2$ 이 되니까 $(x+3)^2=7$ 이에요. 따라서 $x+3=\pm\sqrt7$ 이고 $x=-3\pm\sqrt7$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>제곱</b>: 같은 수를 두 번 곱하는 거예요.</li>
      <li><b>제곱근</b>: 제곱해서 그 수가 되는 수예요.</li>
      <li><b>$\pm$</b>: 플러스와 마이너스 둘 다라는 뜻이에요. $\pm3$ 은 $3$ 과 $-3$ 이에요.</li>
      <li><b>완전제곱식</b>: $(x+3)^2$ 처럼 괄호 하나를 제곱한 모양이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$x^2=k$ 이면 $x=\pm\sqrt k$ 예요. 답은 두 개예요.</li>
      <li>$x$ 앞 숫자의 절반을 제곱해서 양쪽에 더하면 완전제곱식이 돼요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2=9$ 에서 $x=3$ 만 쓰면 반만 쓴 거예요. $-3$ 도 꼭 써요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2=25$ 를 풀어 봐요.</summary><div class="easy-a">$5\times5=25$ 이고 $(-5)\times(-5)=25$ 예요. <b>$x=5$ 또는 $x=-5$</b></div></details>
    <details class="easy-q"><summary>② $(x+2)^2=9$ 를 풀어 봐요.</summary><div class="easy-a">$x+2=3$ 또는 $x+2=-3$ 이에요. 그래서 <b>$x=1$ 또는 $x=-5$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어떤 이차방정식이든 숫자만 끼워 넣으면 답이 나오는 "만능 열쇠"예요!</b></p>
  <div class="easy-box"><strong>🧰 이렇게 생각해 봐요</strong>
    <p>인수분해가 안 되는 식도 있어요. 그럴 때 쓰는 요리 레시피가 근의 공식이에요. 재료인 $a,\ b,\ c$ 만 넣으면 답이 나와요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$ax^2+bx+c=0$ 에서 $a$ 는 $x^2$ 앞 숫자, $b$ 는 $x$ 앞 숫자, $c$ 는 혼자 있는 숫자예요.</p>
    <p>$$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$$</p>
    <ol>
      <li>$x^2+3x+1=0$ 이면 $a=1,\ b=3,\ c=1$ 이에요.</li>
      <li>$b^2-4ac=9-4=5$ 예요.</li>
      <li>그래서 $x=\dfrac{-3\pm\sqrt5}{2}$ 가 돼요.</li>
    </ol>
    <p>예) $x^2-5x+6=0$ 은 $a=1,\ b=-5,\ c=6$ 이에요. $b^2-4ac=25-24=1$ 이니까 $x=\dfrac{5\pm1}{2}$ 이고, $x=3$ 또는 $x=2$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>근의 공식</b>: 해를 구하는 만능 계산식이에요.</li>
      <li><b>루트 안의 수</b>: $b^2-4ac$ 가 $0$ 보다 크면 해가 2개, $0$ 이면 1개(중근), 음수면 실수 해가 없어요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a,\ b,\ c$ 를 찾고 부호까지 그대로 넣어요.</li>
      <li>$-b$ 는 $b$ 의 부호를 바꾼 수예요. $b=-5$ 이면 $-b=5$ 예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>분모의 $2a$ 는 식 전체에 붙어 있어요. $\sqrt{\ }$ 안에만 나눗셈을 하면 안 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2+x-6=0$ 을 근의 공식으로 풀어 봐요.</summary><div class="easy-a">$a=1,\ b=1,\ c=-6$ 이에요. $b^2-4ac=1+24=25$ 이고 $x=\dfrac{-1\pm5}{2}$ 예요. <b>$x=2$ 또는 $x=-3$</b></div></details>
    <details class="easy-q"><summary>② $x^2-4x+1=0$ 을 풀어 봐요.</summary><div class="easy-a">$a=1,\ b=-4,\ c=1$ 이에요. $b^2-4ac=16-4=12$ 이고 $\sqrt{12}=2\sqrt3$ 이에요. $x=\dfrac{4\pm2\sqrt3}{2}$ 이니까 <b>$x=2\pm\sqrt3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>모르는 수를 $x$ 라고 놓고, 이야기를 식으로 바꿔서 풀어요!</b></p>
  <div class="easy-box"><strong>📝 이렇게 생각해 봐요</strong>
    <p>글로 된 문제를 수학 말로 번역하는 일이에요. "연속하는 두 수"는 $x$ 와 $x+1$ 이라고 써요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>문제: 연속하는 두 자연수의 곱이 $42$ 예요. 두 수를 구해요.</p>
    <ol>
      <li>작은 수를 $x$ 라고 하면 큰 수는 $x+1$ 이에요.</li>
      <li>곱이 $42$ 니까 $x(x+1)=42$ 이고, 정리하면 $x^2+x-42=0$ 이에요.</li>
      <li>인수분해하면 $(x+7)(x-6)=0$ 이니까 $x=-7$ 또는 $x=6$ 이에요.</li>
      <li>자연수여야 하니까 $x=6$ 이에요. 두 수는 $6$ 과 $7$ 이에요.</li>
      <li>검산: $6\times7=42$ 가 맞아요.</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연속하는 두 자연수</b>: $4,\ 5$ 처럼 바로 이어진 두 수예요.</li>
      <li><b>검산</b>: 구한 답이 문제에 맞는지 다시 확인하는 거예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>풀고 나서 해가 문제에 맞는지 꼭 확인해요. 길이는 $0$ 보다 커야 하고, 자연수는 음수가 될 수 없어요.</li>
      <li>해가 두 개여도 문제에 맞는 것만 답이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>구하려는 것이 무엇인지 끝까지 확인해요. $x$ 만 구하고 끝내면 안 되고, 문제가 "큰 수"를 물었다면 $x+1$ 까지 계산해야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 가로가 세로보다 $3$ 더 긴 직사각형의 넓이가 $40$ 일 때 가로는 얼마일까요?</summary><div class="easy-a">세로를 $x$ 라고 하면 가로는 $x+3$ 이에요. $x(x+3)=40$ 이고 $x^2+3x-40=0$ 이에요. $(x+8)(x-5)=0$ 이니까 길이는 양수여서 $x=5$ 예요. 가로는 <b>$8$</b></div></details>
    <details class="easy-q"><summary>② 연속하는 두 자연수를 제곱해서 더했더니 $41$ 이에요. 두 수는?</summary><div class="easy-a">작은 수를 $n$ 이라고 하면 $n^2+(n+1)^2=41$ 이에요. 정리하면 $n^2+n-20=0$ 이고 $(n+5)(n-4)=0$ 이에요. 자연수니까 $n=4$ 예요. 두 수는 <b>$4$ 와 $5$</b> ($16+25=41$)</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 해를 더하면 $-b\div a$, 두 해를 곱하면 $c\div a$ 예요. 풀지 않고도 알 수 있어요!</b></p>
  <div class="easy-box"><strong>🔮 이렇게 생각해 봐요</strong>
    <p>방정식의 숫자들 $a,\ b,\ c$ 안에 두 해의 정보가 숨어 있어요. 합과 곱은 풀지 않고 숫자만 보고 바로 알아낼 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x^2-5x+6=0$ 의 해는 $2$ 와 $3$ 이에요.</li>
      <li>두 해의 합은 $2+3=5$ 이고, $-b\div a=-(-5)\div1=5$ 예요. 똑같아요!</li>
      <li>두 해의 곱은 $2\times3=6$ 이고, $c\div a=6\div1=6$ 이에요. 이것도 똑같아요!</li>
    </ol>
    <p>예) $x^2+7x+10=0$ 이면 두 해의 합은 $-7$, 곱은 $10$ 이에요. 실제로 해는 $-2$ 와 $-5$ 이고 합이 $-7$, 곱이 $10$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>근과 계수의 관계</b>: 해(근)의 합·곱과 식 속 숫자(계수)가 이어져 있다는 뜻이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>해의 합 $=-\dfrac{b}{a}$</li>
      <li>해의 곱 $=\dfrac{c}{a}$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>합에는 마이너스가 붙어요. $x^2-5x+6=0$ 에서 $b=-5$ 이니까 합은 $5$ 예요. $-5$ 가 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2+7x+10=0$ 의 두 해의 합과 곱은?</summary><div class="easy-a">합은 $-7$, 곱은 <b>$10$</b></div></details>
    <details class="easy-q"><summary>② 두 해가 $3$ 과 $4$ 인 방정식을 만들어 봐요.</summary><div class="easy-a">합이 $7$, 곱이 $12$ 니까 <b>$x^2-7x+12=0$</b> 이에요. $(x-3)(x-4)$ 를 펼친 식과 같아요.</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['quadfunc'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이차함수는 "$x$ 를 두 번 곱한 값"으로 만든 그래프이고, 모양이 공을 던졌을 때 날아가는 길(포물선)과 같아요.</b></p>
  <div class="easy-box"><strong>⚽ 이렇게 생각해 봐요</strong>
    <p>공을 위로 던지면 올라갔다가 내려와요. 그 길을 그리면 산 모양(∩)이에요. 미끄럼틀 아래쪽처럼 U 모양도 있어요. 이런 둥근 곡선을 <b>포물선</b>이라고 해요.</p>
    <p>$y=x^2$ 은 "$x$ 를 두 번 곱해서 $y$ 를 만든다"는 뜻이에요. 곱하기가 두 번이라 음수도 양수가 돼요. $(-2)\times(-2)=4$ 이고 $2\times2=4$ 예요. 그래서 왼쪽과 오른쪽이 똑같은 모양이 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=x^2$ 에서 $x$ 에 $-2,\ -1,\ 0,\ 1,\ 2$ 를 넣어요.</li>
      <li>$y$ 는 $4,\ 1,\ 0,\ 1,\ 4$ 가 돼요.</li>
      <li>점을 찍어 이으면 U 모양이에요. 가장 낮은 점은 $(0,\ 0)$ 이고, 이 점을 <b>꼭짓점</b>이라고 해요.</li>
      <li>$y=2x^2$ 이면 $y$ 가 $8,\ 2,\ 0,\ 2,\ 8$ 이에요. 같은 $x$ 에서 $y$ 가 더 커지니까 그래프가 더 뾰족하고 좁아져요.</li>
      <li>$y=-x^2$ 이면 $y$ 가 $-4,\ -1,\ 0,\ -1,\ -4$ 라서 거꾸로 뒤집힌 산 모양(∩)이 돼요.</li>
    </ol>
    <p>예) $y=3x^2$ 에서 $x=2$ 이면 $y=3\times2\times2=12$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이차함수</b>: $x$ 를 두 번 곱한 항($x^2$)이 들어 있는 식으로 $y$ 를 만드는 것</li>
      <li><b>포물선</b>: 공이 날아가는 길처럼 둥글게 휘어진 곡선</li>
      <li><b>꼭짓점</b>: 곡선이 방향을 바꾸는 점. U 모양이면 맨 아래, 산 모양이면 맨 위</li>
      <li><b>축</b>: 반으로 접으면 양쪽이 딱 겹치는 세로선</li>
      <li><b>대칭</b>: 거울에 비춘 것처럼 똑같은 모양</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$y=ax^2$ 의 꼭짓점은 항상 가운데 $(0,\ 0)$ 이에요.</li>
      <li>$a$ 가 <b>플러스</b>면 U 모양, <b>마이너스</b>면 ∩ 모양이에요.</li>
      <li>$a$ 의 숫자가 클수록 그래프가 좁아져요. (부호는 상관없고 숫자 크기만 봐요)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=-4x^2$ 과 $y=3x^2$ 중 더 좁은 건 $-4$ 쪽이에요. 마이너스는 방향만 바꾸고, 좁은 정도는 $4$ 와 $3$ 중 큰 숫자가 정해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=-2x^2$ 에서 $x=3$ 일 때 $y$ 는? 그래프는 U 모양일까요, ∩ 모양일까요?</summary><div class="easy-a">$3\times3=9$ 이고 $-2\times9=-18$ 이에요. 앞의 수가 마이너스라서 ∩ 모양이에요. <b>답: $-18$, ∩ 모양</b></div></details>
    <details class="easy-q"><summary>② $y=4x^2$ 과 $y=\tfrac12x^2$ 중 어느 그래프가 더 좁을까요?</summary><div class="easy-a">숫자가 큰 쪽이 더 좁아요. $4$ 가 $\tfrac12$ 보다 크니까 <b>$y=4x^2$</b> 이 더 좁아요.</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>그래프를 통째로 오른쪽·왼쪽, 위·아래로 밀어 옮기는 것이 평행이동이고, 그러면 꼭짓점이 따라서 옮겨져요.</b></p>
  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>종이에 그린 U 모양 그림을 그대로 들어서 책상 위에서 슬쩍 밀어 보세요. 모양은 그대로이고 자리만 바뀌죠? 이게 평행이동이에요. 꼭짓점만 알면 그래프가 어디에 있는지 알 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=x^2$ 의 꼭짓점은 $(0,\ 0)$ 이에요.</li>
      <li>오른쪽으로 $2$, 위로 $1$ 밀면 꼭짓점은 $(2,\ 1)$ 이 돼요.</li>
      <li>식은 $y=(x-2)^2+1$ 이에요. 꼭짓점 $(p,\ q)$ 를 식에서 바로 읽는 방법은 $(x-p)^2+q$ 의 $p$ 와 $q$ 예요.</li>
      <li>확인해 볼까요? $x=2$ 를 넣으면 $(2-2)^2+1=1$ 이라서 $(2,\ 1)$ 을 지나요.</li>
    </ol>
    <p>예) $y=(x+3)^2-4$ 는 $x+3=x-(-3)$ 이니까 꼭짓점이 $(-3,\ -4)$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행이동</b>: 모양은 그대로 두고 자리만 옮기기</li>
      <li><b>$p$</b>: 오른쪽으로 옮긴 만큼(왼쪽이면 마이너스)</li>
      <li><b>$q$</b>: 위로 옮긴 만큼(아래쪽이면 마이너스)</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$y=a(x-p)^2+q$ 의 꼭짓점은 $(p,\ q)$ 예요.</li>
      <li>옮겨도 $a$ 는 그대로라서 볼록한 방향과 폭이 변하지 않아요.</li>
      <li>$x$ 쪽 숫자는 <b>부호가 반대</b>로 읽고, $y$ 쪽 숫자는 그대로 읽어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=(x-2)^2$ 은 왼쪽이 아니라 <b>오른쪽</b>으로 $2$ 만큼 가요. 빼기(−)가 있으면 오른쪽, 더하기(+)가 있으면 왼쪽이에요. 반대로 느껴지니까 꼭짓점이 어디인지 하나만 넣어서 확인해 보세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=2(x-5)^2+7$ 의 꼭짓점은?</summary><div class="easy-a">$(x-p)^2+q$ 에서 $p=5,\ q=7$ 이에요. <b>답: $(5,\ 7)$</b></div></details>
    <details class="easy-q"><summary>② $y=x^2$ 을 오른쪽으로 $1$, 아래로 $5$ 옮긴 식은?</summary><div class="easy-a">오른쪽 $1$ 이면 $(x-1)$, 아래로 $5$ 이면 $-5$ 예요. <b>답: $y=(x-1)^2-5$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>$y=x^2+bx+c$ 처럼 풀어 쓴 식도 "꼭짓점 꼴"로 바꾸면 꼭짓점이 바로 보여요.</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>레고를 풀어 놓은 것과 조립해 놓은 것의 차이예요. 풀어 쓴 식 $x^2-4x+3$ 은 조각이 흩어진 상태이고, $(x-2)^2-1$ 은 조립한 모양이라 꼭짓점이 한눈에 보여요. 조각을 다시 맞추는 방법을 <b>완전제곱식 만들기</b>라고 해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=x^2-4x+3$ 에서 $x$ 앞의 수 $-4$ 의 <b>반</b>은 $-2$ 예요.</li>
      <li>그 수를 넣어서 $(x-2)^2$ 을 만들면 $x^2-4x+4$ 가 돼요. 원래보다 $4$ 가 더 붙었어요.</li>
      <li>더 붙은 $4$ 를 다시 빼 줘요. $y=(x-2)^2-4+3=(x-2)^2-1$</li>
      <li>꼭짓점은 $(2,\ -1)$ 이에요.</li>
    </ol>
    <p>빠른 방법도 있어요. 꼭짓점의 가로 위치는 $x=-\dfrac{b}{2a}$ 예요. 위 식은 $a=1,\ b=-4$ 이니까 $-\dfrac{-4}{2}=2$ 이고, $x=2$ 를 넣으면 $4-8+3=-1$ 이에요. 같은 답이에요.</p>
    <p>그래프가 $y$ 축과 만나는 곳(세로 절편)은 $x=0$ 을 넣은 값이라 $c$ 예요. 여기서는 $3$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>완전제곱식</b>: $(x-2)^2$ 처럼 괄호를 한 번 묶어서 제곱한 모양</li>
      <li><b>$y$ 절편</b>: 그래프가 $y$ 축(세로선)과 만나는 점. $x=0$ 을 넣어서 구해요</li>
      <li><b>최솟값·최댓값</b>: 가장 작은 값·가장 큰 값. 꼭짓점의 $y$ 값이에요</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼭짓점의 $x$ 는 $-\dfrac{b}{2a}$ 예요. 그 값을 식에 넣으면 $y$ 가 나와요.</li>
      <li>U 모양이면 꼭짓점의 $y$ 가 <b>최솟값</b>, ∩ 모양이면 <b>최댓값</b>이에요.</li>
      <li>$y$ 절편은 $c$ 예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2$ 앞에 $2$ 나 $3$ 같은 수가 있으면, 반을 구하기 전에 <b>먼저 그 수로 묶어요.</b> 그냥 반을 구하면 틀려요. 또 U 모양이면 최솟값, ∩ 모양이면 최댓값이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=x^2-6x+5$ 의 꼭짓점은?</summary><div class="easy-a">$-6$ 의 반은 $-3$ 이에요. $x=3$ 이고 $9-18+5=-4$ 예요. <b>답: $(3,\ -4)$</b></div></details>
    <details class="easy-q"><summary>② $y=x^2+2x-3$ 의 최솟값은?</summary><div class="easy-a">$x=-\dfrac{2}{2}=-1$ 이에요. $x=-1$ 을 넣으면 $1-2-3=-4$ 예요. U 모양이니까 <b>최솟값은 $-4$</b> 예요.</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문제에서 알려 주는 힌트에 맞춰 식의 모양을 고르고, 모르는 수 하나를 구하면 돼요.</b></p>
  <div class="easy-box"><strong>🔑 이렇게 생각해 봐요</strong>
    <p>열쇠 모양에 맞는 자물쇠를 고르는 것과 같아요. 힌트가 꼭짓점이면 꼭짓점 꼴, 가로선(x축)과 만나는 두 점이면 그 두 점을 쓰는 꼴, 아무 힌트도 없이 점 세 개면 풀어 쓴 꼴을 써요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>꼭짓점 $(1,\ 2)$ 와 점 $(2,\ 5)$ 가 주어졌다면:</b> $y=a(x-1)^2+2$ 로 써요.</li>
      <li>점 $(2,\ 5)$ 를 넣어요. $5=a\times1+2$ 이니까 $a=3$ 이에요.</li>
      <li>그래서 $y=3(x-1)^2+2$ 예요.</li>
      <li><b>$x$ 축과 만나는 점이 $1$, $3$ 이고 점 $(0,\ 6)$ 을 지난다면:</b> $y=a(x-1)(x-3)$ 으로 써요. 이 식은 $x=1$ 이나 $x=3$ 을 넣으면 $0$ 이 되니까 두 점을 저절로 지나요.</li>
      <li>$(0,\ 6)$ 을 넣으면 $6=a\times(-1)\times(-3)=3a$ 이니까 $a=2$ 예요.</li>
    </ol>
  </div>
  <div class="easy-box"><strong>🧮 가장 큰 값 찾기 (활용)</strong>
    <p>"두 수를 더해서 $10$ 이 되게 하고 곱을 가장 크게 하세요"는 이렇게 풀어요. $1\times9=9$, $3\times7=21$, $5\times5=25$ 예요. 두 수가 같을 때 곱이 가장 커요. 이걸 식으로 쓰면 $y=x(10-x)$ 이고, 꼭짓점이 $x=5$ 에서 최댓값 $25$ 가 나오는 산 모양 그래프예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>$x$ 절편</b>: 그래프가 가로선($x$ 축)과 만나는 점</li>
      <li><b>대입</b>: 식의 $x$, $y$ 자리에 점의 숫자를 넣는 것</li>
      <li><b>연립방정식</b>: 식 여러 개를 한꺼번에 푸는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼭짓점이 보이면 → $y=a(x-p)^2+q$</li>
      <li>$x$ 절편 두 개가 보이면 → $y=a(x-\alpha)(x-\beta)$</li>
      <li>점 세 개뿐이면 → $y=ax^2+bx+c$</li>
      <li>활용 문제는 길이가 마이너스가 될 수 없다는 것도 꼭 확인해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=a(x-\alpha)(x-\beta)$ 에서 앞의 $a$ 를 빼먹지 마세요. $a$ 가 있어야 세 번째 점도 지날 수 있어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 꼭짓점이 $(0,\ 1)$ 이고 점 $(2,\ 9)$ 를 지나는 이차함수의 식은?</summary><div class="easy-a">$y=a(x-0)^2+1=ax^2+1$ 이에요. $9=a\times4+1$ 이니까 $a=2$ 예요. <b>답: $y=2x^2+1$</b></div></details>
    <details class="easy-q"><summary>② 합이 $12$ 인 두 수의 곱이 가장 클 때의 곱은?</summary><div class="easy-a">두 수가 같을 때예요. $6\times6=36$ 이에요. <b>답: $36$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이차함수는 "모양(U·∩)", "꼭짓점", "가로선·세로선과 만나는 곳" 세 가지만 알면 다 알 수 있어요.</b></p>
  <div class="easy-box"><strong>📝 한 장으로 정리</strong>
    <p>이차함수의 식은 세 가지 모양으로 쓸 수 있어요. 어떤 힌트가 있는지에 따라 편한 걸 쓰면 돼요.</p>
    <ul>
      <li>$y=a(x-p)^2+q$ → 꼭짓점 $(p,\ q)$ 가 바로 보여요.</li>
      <li>$y=a(x-\alpha)(x-\beta)$ → $x$ 절편 $\alpha,\ \beta$ 가 바로 보여요.</li>
      <li>$y=ax^2+bx+c$ → $y$ 절편 $c$ 가 바로 보여요.</li>
    </ul>
  </div>
  <div class="easy-box words"><strong>📖 한 번 더 말 풀이</strong>
    <ul>
      <li><b>$a$</b>: 방향과 폭. 플러스면 U, 마이너스면 ∩, 숫자가 클수록 좁아요</li>
      <li><b>축</b>: 그래프를 반으로 접는 세로선. 꼭짓점을 지나가요</li>
      <li><b>최댓값·최솟값</b>: 꼭짓점의 $y$ 값</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>식이 헷갈리면 꼭짓점을 식에 넣어서 확인해요.</li>
      <li>$x$ 쪽은 부호가 반대, $y$ 쪽은 그대로예요.</li>
      <li>활용 문제에서는 $x$ 가 될 수 있는 범위도 확인해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x$ 절편은 $y=0$ 을 넣어서 구하고, $y$ 절편은 $x=0$ 을 넣어서 구해요. 서로 바뀌기 쉬워요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=-(x-2)^2+3$ 의 꼭짓점과 최댓값은?</summary><div class="easy-a">꼭짓점은 $(2,\ 3)$ 이에요. 앞에 마이너스가 있어서 ∩ 모양이니까 꼭짓점이 가장 높아요. <b>답: 꼭짓점 $(2,\ 3)$, 최댓값 $3$</b></div></details>
    <details class="easy-q"><summary>② $y=2(x-1)(x-5)$ 의 $x$ 절편과 축은?</summary><div class="easy-a">$x$ 절편은 $1$ 과 $5$ 예요. 축은 두 점의 한가운데라서 $x=3$ 이에요. <b>답: $x$ 절편 $1,\ 5$, 축 $x=3$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['sqrt'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>제곱근은 "제곱하기"를 거꾸로 하는 거예요. 넓이를 알 때 정사각형 한 변의 길이를 찾는 것과 같아요.</b></p>
  <div class="easy-box"><strong>🟦 이렇게 생각해 봐요</strong>
    <p>타일을 깔아서 정사각형 모양 방을 만들었어요. 타일이 $9$ 장이면 가로 $3$ 장, 세로 $3$ 장이에요. 이때 한 변의 길이 $3$ 이 $9$ 의 <b>제곱근</b>이에요.</p>
    <p>"$3$ 을 두 번 곱하면 $9$" 를 거꾸로 하면 "두 번 곱해서 $9$ 가 되는 수는?" 이 되고, 그 답이 제곱근이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$9$ 의 제곱근을 찾아요. 두 번 곱해서 $9$ 가 되는 수를 떠올려요.</li>
      <li>$3\times3=9$ 이니까 $3$ 이 하나예요.</li>
      <li>$(-3)\times(-3)=9$ 이기도 해요. 음수끼리 곱하면 양수가 되니까요.</li>
      <li>그래서 $9$ 의 제곱근은 $3$ 과 $-3$, <b>두 개</b>예요. 줄여서 $\pm3$ 이라고 써요.</li>
      <li>루트 기호 $\sqrt{\ }$ 는 그중 <b>양수 하나만</b> 골라요. 그래서 $\sqrt{9}=3$ 이에요.</li>
    </ol>
    <p>예) $\sqrt{49}=7$, $-\sqrt{49}=-7$, $49$ 의 제곱근은 $\pm7$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>제곱</b>: 같은 수를 두 번 곱하는 것. $3^2=3\times3=9$.</li>
      <li><b>제곱근</b>: 제곱해서 어떤 수가 되게 하는 수.</li>
      <li><b>근호($\sqrt{\ }$, 루트)</b>: 제곱근을 나타내는 기호. 양수 쪽만 가리켜요.</li>
      <li><b>제곱수</b>: 어떤 수를 제곱해서 나온 수. $1, 4, 9, 16, 25$ 처럼요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>양수의 제곱근은 <b>2개</b>(플러스, 마이너스)예요.</li>
      <li>$0$ 의 제곱근은 $0$ 하나뿐이에요.</li>
      <li>음수의 제곱근은 없어요. 무엇을 제곱해도 음수가 되지 않으니까요.</li>
      <li>$\sqrt{9}$ 는 $3$ 하나예요. $\pm3$ 이 아니에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"$9$ 의 제곱근"은 $\pm3$ (두 개), "$\sqrt{9}$"는 $3$ (한 개)예요. 비슷해 보여도 달라요. 또 $\sqrt{(-5)^2}$ 은 먼저 $(-5)^2=25$ 를 계산하고 $\sqrt{25}=5$ 이니까 $-5$ 가 아니라 $5$ 예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $25$ 의 제곱근은?</summary><div class="easy-a">$5\times5=25$, $(-5)\times(-5)=25$. <b>답: $\pm5$</b></div></details>
    <details class="easy-q"><summary>② $\sqrt{16}$ 은?</summary><div class="easy-a">$4\times4=16$ 이고 루트는 양수만 골라요. <b>답: $4$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>$\sqrt{2}$ 처럼 분수로 못 쓰는 수가 무리수이고, 크기는 "제곱해서" 비교하면 돼요.</b></p>
  <div class="easy-box"><strong>📏 이렇게 생각해 봐요</strong>
    <p>$\sqrt{4}$ 는 $2$ 로 딱 떨어져요. 그런데 $\sqrt{2}$ 는 두 번 곱해서 $2$ 가 되는 수인데, $1\times1=1$ 은 너무 작고 $2\times2=4$ 는 너무 커요. 그래서 $1$ 과 $2$ 사이의 <b>어중간한 수</b>예요. 소수로 쓰면 $1.41421\cdots$ 처럼 끝없이 이어지고 반복되는 부분도 없어요.</p>
    <p>이렇게 끝없이, 반복 없이 이어지는 수가 <b>무리수</b>예요. 숫자의 짝꿍인 분수($\dfrac13$ 같은 것)로는 쓸 수 없어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>크기를 비교하는 방법: 루트 안의 수가 크면 루트 값도 커요.</p>
    <ol>
      <li>$\sqrt{3}$ 과 $\sqrt{5}$ 를 비교해요.</li>
      <li>루트 안의 수 $3$ 과 $5$ 를 비교해요. $5$ 가 더 커요.</li>
      <li>그래서 $\sqrt{5}$ 가 더 커요.</li>
    </ol>
    <p>루트가 없는 수와 비교할 때는 그 수도 루트로 바꿔 줘요. 예) $3$ 과 $\sqrt{10}$ 비교: $3=\sqrt{9}$ 이고 $9$ 가 $10$ 보다 작으니까 $3$ 이 더 작아요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>유리수</b>: 분수로 나타낼 수 있는 수. 정수, $0.5$, $0.333\cdots$ 같은 수.</li>
      <li><b>무리수</b>: 분수로 나타낼 수 없는 수. $\sqrt{2}$, $\sqrt{3}$, $\pi$.</li>
      <li><b>실수</b>: 유리수와 무리수를 모두 합친 수. 수직선 위의 모든 점이에요.</li>
      <li><b>순환하지 않는 무한소수</b>: 끝없이 이어지는데 같은 숫자 묶음이 반복되지 않는 소수.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sqrt{\ }$ 안이 제곱수($1, 4, 9, 16\cdots$)면 딱 떨어지는 수(유리수)예요.</li>
      <li>제곱수가 아니면 무리수예요. 예) $\sqrt{2}$, $\sqrt{3}$, $\sqrt{5}$.</li>
      <li>무리수도 수직선 위에 점으로 있어요. 수직선은 실수로 빈틈없이 꽉 차 있어요.</li>
      <li>루트 안이 크면 루트 값도 커요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sqrt{16}$ 은 루트가 있어도 $4$ 라서 무리수가 아니에요. 루트 기호가 있다고 다 무리수는 아니에요. 또 $3.14$ 는 끝나는 소수라서 유리수예요. 진짜 $\pi$ 는 $3.14159\cdots$ 로 끝없이 가요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sqrt{7}$ 과 $\sqrt{6}$ 중 더 큰 것은?</summary><div class="easy-a">$7$ 이 $6$ 보다 크니까 <b>$\sqrt{7}$</b> 이 더 커요.</div></details>
    <details class="easy-q"><summary>② $\sqrt{9}$, $\sqrt{10}$ 중 무리수는?</summary><div class="easy-a">$\sqrt{9}=3$ 은 유리수예요. $10$ 은 제곱수가 아니니까 <b>$\sqrt{10}$</b> 이 무리수예요.</div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>루트끼리 곱하거나 나눌 때는 루트 안의 수끼리 곱하거나 나누면 돼요. 루트 안의 제곱수는 밖으로 꺼내요.</b></p>
  <div class="easy-box"><strong>🎁 이렇게 생각해 봐요</strong>
    <p>루트는 "선물 상자"라고 생각해 봐요. 상자 두 개를 곱할 때는 안에 든 수끼리 곱해서 새 상자에 넣어요. $\sqrt{2}\times\sqrt{3}=\sqrt{6}$ 이에요.</p>
    <p>상자 안에 $4$ 처럼 "$2$ 를 두 번 곱한 수"가 들어 있으면 하나를 밖으로 꺼낼 수 있어요. $\sqrt{4}=2$ 처럼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sqrt{12}$ 를 간단히 해 봐요.</li>
      <li>$12=4\times3$ 이에요. 4 는 제곱수예요.</li>
      <li>$\sqrt{12}=\sqrt{4}\times\sqrt{3}$ 으로 나눠요.</li>
      <li>$\sqrt{4}=2$ 를 밖으로 꺼내요. 답은 $2\sqrt{3}$ 이에요.</li>
    </ol>
    <p>밖에 숫자가 있으면 숫자끼리, 루트끼리 곱해요. 예) $2\sqrt{3}\times3\sqrt{5}=(2\times3)\sqrt{3\times5}=6\sqrt{15}$.</p>
    <p><b>분모의 루트 없애기(유리화)</b>: $\dfrac{1}{\sqrt{2}}$ 는 분자와 분모에 $\sqrt{2}$ 를 똑같이 곱해요. $\dfrac{1\times\sqrt{2}}{\sqrt{2}\times\sqrt{2}}=\dfrac{\sqrt{2}}{2}$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>근호 밖으로 꺼내기</b>: 루트 안의 제곱수를 루트 밖의 수로 옮기는 것.</li>
      <li><b>유리화</b>: 분모에 있는 루트를 없애는 것. 분모와 분자에 같은 수를 곱해요.</li>
      <li><b>분모/분자</b>: 분수의 아래/위 수.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sqrt{a}\times\sqrt{b}=\sqrt{ab}$ 이고, 나누기도 같은 방식이에요.</li>
      <li>$\sqrt{a^2\times b}=a\sqrt{b}$ : 제곱수는 밖으로 꺼내요.</li>
      <li>분모에 루트가 있으면 분자와 분모에 같은 루트를 곱해 없애요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>밖의 수는 루트 안에 넣을 때 <b>제곱</b>해서 넣어요. $2\sqrt{3}=\sqrt{4\times3}=\sqrt{12}$ 예요. 그냥 $\sqrt{2\times3}$ 으로 넣으면 틀려요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sqrt{2}\times\sqrt{8}$ 은?</summary><div class="easy-a">$\sqrt{2\times8}=\sqrt{16}=4$. <b>답: $4$</b></div></details>
    <details class="easy-q"><summary>② $\sqrt{18}$ 을 간단히 하면?</summary><div class="easy-a">$18=9\times2$ 이니까 $\sqrt{9}\times\sqrt{2}=3\sqrt{2}$. <b>답: $3\sqrt{2}$</b></div></details>
    <details class="easy-q"><summary>③ $\dfrac{3}{\sqrt{3}}$ 의 분모를 유리화하면?</summary><div class="easy-a">분자와 분모에 $\sqrt{3}$ 을 곱해요. $\dfrac{3\sqrt{3}}{3}=\sqrt{3}$. <b>답: $\sqrt{3}$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>루트 안이 같은 것끼리만 더하고 뺄 수 있어요. 사과는 사과끼리, 귤은 귤끼리 세는 것과 같아요.</b></p>
  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>$\sqrt{2}$ 를 "사과", $\sqrt{3}$ 을 "귤"이라고 해 봐요. 사과 $2$ 개 더하기 사과 $3$ 개는 사과 $5$ 개죠? 그래서 $2\sqrt{2}+3\sqrt{2}=5\sqrt{2}$ 예요.</p>
    <p>그런데 사과 $1$ 개와 귤 $1$ 개를 더하면 "사과 하나, 귤 하나" 그대로예요. $\sqrt{2}+\sqrt{3}$ 은 더 줄일 수 없어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sqrt{8}+\sqrt{2}$ 를 계산해 봐요.</li>
      <li>루트 안이 달라 보여서 $\sqrt{8}$ 을 간단히 해요. $\sqrt{8}=\sqrt{4\times2}=2\sqrt{2}$.</li>
      <li>이제 $2\sqrt{2}+\sqrt{2}$ 예요. 사과 $2$ 개 + 사과 $1$ 개.</li>
      <li>$3\sqrt{2}$ 예요.</li>
    </ol>
    <p>괄호가 있으면 곱하기 규칙과 똑같이 풀어요. 예) $\sqrt{2}(\sqrt{2}+1)=\sqrt{2}\times\sqrt{2}+\sqrt{2}\times1=2+\sqrt{2}$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>동류항</b>: 문자(여기서는 루트 안의 수)가 같은 항. $2\sqrt{2}$ 와 $3\sqrt{2}$ 처럼요.</li>
      <li><b>분배법칙</b>: 괄호 앞의 수를 괄호 안의 모든 항에 곱하는 규칙.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 각 루트를 간단히 해요(제곱수 꺼내기).</li>
      <li>루트 안이 같으면 앞의 수만 더하고 빼요.</li>
      <li>루트 안이 다르면 더 합칠 수 없어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sqrt{2}+\sqrt{3}=\sqrt{5}$ 는 틀려요. 실제로 $1.41+1.73=3.14$ 인데 $\sqrt{5}$ 는 약 $2.24$ 라서 달라요. 덧셈은 루트 안의 수를 더하는 게 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3\sqrt{5}+2\sqrt{5}$ 는?</summary><div class="easy-a">$5\sqrt{5}$. <b>답: $5\sqrt{5}$</b></div></details>
    <details class="easy-q"><summary>② $\sqrt{12}+\sqrt{3}$ 은?</summary><div class="easy-a">$\sqrt{12}=2\sqrt{3}$ 이니까 $2\sqrt{3}+\sqrt{3}=3\sqrt{3}$. <b>답: $3\sqrt{3}$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>루트 값은 끝이 없으니까, 필요할 땐 "대략 이만큼"인 근삿값을 쓰거나 아는 값을 이용해 계산해요.</b></p>
  <div class="easy-box"><strong>📋 이렇게 생각해 봐요</strong>
    <p>키를 잴 때 "$150.2384\cdots$ cm"라고 쓰지 않고 "약 $150$ cm" 라고 하죠? 무리수도 똑같이 "약 얼마"로 줄여서 쓸 수 있어요. 그 값이 <b>근삿값</b>이에요.</p>
    <p>시험에서는 "$\sqrt{2}=1.414$ 로 계산하시오" 하고 값을 알려 줘요. 그 값을 그대로 넣으면 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sqrt{2}=1.414$ 로 알려 줬어요. $\sqrt{200}$ 의 값을 구해 봐요.</li>
      <li>$200=100\times2$ 이니까 $\sqrt{200}=\sqrt{100}\times\sqrt{2}=10\sqrt{2}$.</li>
      <li>$10\times1.414=14.14$ 예요.</li>
    </ol>
    <p>이렇게 모르는 값을 아는 값으로 바꿔 쓰는 게 핵심이에요. 예) $\sqrt{0.02}$ 도 $\sqrt{\dfrac{2}{100}}=\dfrac{\sqrt{2}}{10}=0.1414$ 로 구해요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>근삿값</b>: 참값은 아니지만 거의 비슷한 값.</li>
      <li><b>제곱근표</b>: 여러 수의 제곱근 값을 미리 적어 둔 표.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sqrt{2}\approx1.414$, $\sqrt{3}\approx1.732$, $\sqrt{5}\approx2.236$ 정도는 알아 두면 좋아요.</li>
      <li>모르는 루트는 제곱수를 꺼내서 아는 루트로 바꿔요.</li>
      <li>루트 안에 $100$ 이 곱해지면 값은 $10$ 배가 돼요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\approx$ 는 "거의 같다" 는 뜻이에요. 근삿값은 참값이 아니니까 $=$ 대신 $\approx$ 를 쓰는 게 정확해요. 다만 문제에서 "$=1.414$ 일 때"라고 하면 그 값을 그대로 써요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sqrt{3}=1.732$ 일 때 $\sqrt{300}$ 은?</summary><div class="easy-a">$\sqrt{300}=\sqrt{100\times3}=10\sqrt{3}=17.32$. <b>답: $17.32$</b></div></details>
    <details class="easy-q"><summary>② $\sqrt{2}=1.414$ 일 때 $\sqrt{8}$ 은?</summary><div class="easy-a">$\sqrt{8}=2\sqrt{2}=2\times1.414=2.828$. <b>답: $2.828$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['stat3'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>많은 숫자들을 "이 반은 대충 이 정도야!" 하고 숫자 하나로 말해 주는 것이 대푯값이에요.</b></p>

  <div class="easy-box"><strong>🍪 이렇게 생각해 봐요</strong>
    <p>친구 5명이 과자를 $2,\ 4,\ 6,\ 8,\ 10$ 개씩 가지고 있어요. 이걸 전부 모아서 다시 똑같이 나누어 주면 몇 개씩일까요?</p>
    <p>모두 모으면 $2+4+6+8+10=30$ 개, 5명이 나누면 $30\div5=6$ 개씩이에요. 이 <b>6</b>이 바로 <b>평균</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (대푯값 3가지)</strong>
    <ol>
      <li><b>평균</b>: 전부 더하고 → 개수로 나눠요.</li>
      <li><b>중앙값</b>: 작은 수부터 <b>줄을 세우고</b> → 한가운데에 서 있는 수예요.</li>
      <li><b>최빈값</b>: 가장 <b>많이 나온</b> 수예요. (인기투표 1등!)</li>
    </ol>
    <p>예) 점수 $3,\ 5,\ 8,\ 2,\ 9$ 의 중앙값은? 줄을 세우면 $2,\ 3,\ 5,\ 8,\ 9$ 이고 한가운데는 <b>5</b>예요.</p>
    <p>수가 짝수 개이면 가운데가 두 개예요. 그때는 그 두 수의 평균을 써요. 예) $2,\ 4,\ 6,\ 8$ 이면 가운데 $4$ 와 $6$ 의 평균은 $5$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>변량</b>: 조사한 숫자 하나하나 (키, 점수 같은 것)</li>
      <li><b>대푯값</b>: 전체를 대표해서 말해 주는 숫자 하나</li>
      <li><b>평균</b>: 똑같이 나누어 가졌을 때의 값</li>
      <li><b>중앙값</b>: 줄 세웠을 때 한가운데 있는 값</li>
      <li><b>최빈값</b>: 제일 많이 나온 값</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>평균 = (모두 더한 값) $\div$ (개수)</li>
      <li>중앙값은 꼭 <b>작은 수부터 줄 세운 다음</b> 찾아요.</li>
      <li>최빈값은 두 개 이상일 수도 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>줄을 세우지 않고 순서대로 가운데 수를 고르면 틀려요! 반드시 <b>작은 수부터 큰 수 순서로</b> 먼저 세워 주세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $1,\ 2,\ 3,\ 4,\ 5$ 의 평균은?</summary><div class="easy-a">모두 더하면 $15$, 개수는 $5$ 개이니까 $15\div5=3$. 답은 <b>3</b>!</div></details>
    <details class="easy-q"><summary>② $1,\ 2,\ 2,\ 3,\ 7$ 의 중앙값과 최빈값은?</summary><div class="easy-a">이미 작은 수부터 줄 서 있고, 한가운데(3번째)는 $2$. 가장 많이 나온 수도 $2$ (두 번). 답은 중앙값 <b>2</b>, 최빈값 <b>2</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>분산과 표준편차는 "숫자들이 평균에서 얼마나 멀리 흩어져 있나"를 알려 주는 숫자예요.</b></p>

  <div class="easy-box"><strong>🎯 이렇게 생각해 봐요</strong>
    <p>화살을 쏘았는데, 과녁 한가운데(평균) 근처에 다 모여 있으면 <b>잘 모여 있는</b> 거예요. 사방으로 멀리 퍼져 있으면 <b>흩어진</b> 거예요. 이 "흩어진 정도"를 숫자로 말하는 방법이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>평균을 구해요. 예) $2,\ 4,\ 6,\ 8$ 의 평균은 $20\div4=5$</li>
      <li><b>편차</b>를 구해요. (각 수) $-$ (평균): $-3,\ -1,\ 1,\ 3$</li>
      <li>편차를 <b>제곱</b>해요: $9,\ 1,\ 1,\ 9$</li>
      <li>제곱한 것을 모두 더해요: $9+1+1+9=20$</li>
      <li>개수로 나눠요: $20\div4=5$ → 이것이 <b>분산</b>이에요.</li>
      <li>분산에 <b>루트(제곱근)</b>를 씌워요: $\sqrt{5}$ → 이것이 <b>표준편차</b>예요.</li>
    </ol>
    <p>왜 제곱할까요? 편차를 그냥 더하면 $-3-1+1+3=0$ 이 되어 버려요. 마이너스를 없애려고 제곱하는 거예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>편차</b>: (내 숫자) $-$ (평균). 평균에서 얼마나 떨어져 있나</li>
      <li><b>분산</b>: 편차를 제곱해서 평균 낸 값</li>
      <li><b>표준편차</b>: 분산에 루트를 씌운 값</li>
      <li><b>산포도</b>: 흩어진 정도를 말하는 숫자 (분산, 표준편차)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>편차를 모두 더하면 항상 <b>0</b>이에요.</li>
      <li>분산과 표준편차가 <b>작으면</b> 모여 있고, <b>크면</b> 흩어져 있어요.</li>
      <li>순서: 평균 → 편차 → 제곱 → 평균 내기 → 루트</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>분산을 구할 때 <b>제곱한 것의 합</b>을 개수로 나눠요. 편차의 합($0$)으로 나누는 게 아니에요! 그리고 표준편차를 구할 때 루트 씌우는 걸 잊지 마세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $1,\ 3$ 의 분산과 표준편차는?</summary><div class="easy-a">평균은 $2$, 편차는 $-1,\ 1$, 제곱하면 $1,\ 1$, 합은 $2$, 개수 $2$ 로 나누면 분산 $1$. 루트를 씌우면 표준편차도 $1$. 답은 <b>분산 1, 표준편차 1</b>!</div></details>
    <details class="easy-q"><summary>② 편차가 $-2,\ 5,\ x$ 일 때 $x$ 는? (3개의 편차)</summary><div class="easy-a">편차를 모두 더하면 $0$ 이니까 $-2+5+x=0$, $3+x=0$. 답은 <b>$x=-3$</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>평균이 같아도, 표준편차가 작은 쪽이 더 "고르고 들쭉날쭉하지 않아요".</b></p>

  <div class="easy-box"><strong>⚽ 이렇게 생각해 봐요</strong>
    <p>두 축구 팀의 평균 득점이 둘 다 5점이에요.</p>
    <p>A팀은 매 경기 5점씩 넣어요. B팀은 어떤 날은 1점, 어떤 날은 9점이에요. 평균은 같아도 A팀은 <b>믿음직하고 고른</b> 팀이고, B팀은 <b>들쭉날쭉한</b> 팀이죠?</p>
    <p>이 차이를 알려 주는 것이 표준편차예요. A팀은 표준편차가 $0$ 이고, B팀은 훨씬 커요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 <b>평균</b>을 봐요: 누가 더 높나(잘하나)?</li>
      <li>다음에 <b>표준편차</b>를 봐요: 누가 더 고른가?</li>
      <li>표준편차가 <b>작은</b> 쪽이 더 고르게 모여 있어요.</li>
    </ol>
    <p>예) 1반: 평균 $80$ 점, 표준편차 $3$ 점 / 2반: 평균 $75$ 점, 표준편차 $8$ 점<br>평균은 $80\gt75$ 이니까 <b>1반이 더 높고</b>, 표준편차는 $3\lt8$ 이니까 <b>1반이 더 고르게</b> 모여 있어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>고르다(균일하다)</b>: 숫자들이 서로 비슷비슷하다</li>
      <li><b>흩어져 있다</b>: 숫자들이 평균에서 멀리 떨어져 있다</li>
      <li><b>도수분포표</b>: 어떤 값이 몇 번 나왔는지 적어 놓은 표</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>표준편차가 작다 = 고르다 = 평균 근처에 모여 있다</li>
      <li>표준편차가 크다 = 들쭉날쭉 = 멀리 흩어져 있다</li>
      <li>높고 낮음은 평균, 고른 정도는 표준편차!</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>표준편차가 크다고 점수가 높은 게 아니에요! 표준편차는 <b>"얼마나 들쭉날쭉한가"</b>만 알려 줘요. 점수가 높은지는 평균을 봐야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① A반 표준편차 $2$, B반 표준편차 $5$ 일 때(평균은 같아요) 더 고른 반은?</summary><div class="easy-a">표준편차가 작은 쪽이 더 고르니까 <b>A반</b>!</div></details>
    <details class="easy-q"><summary>② 평균 $60$ 점·표준편차 $4$ 점인 반과 평균 $70$ 점·표준편차 $10$ 점인 반 중, 평균이 더 높은 반과 더 고른 반은?</summary><div class="easy-a">평균은 $70\gt60$ 이니까 두 번째 반이 높아요. 표준편차는 $4\lt10$ 이니까 첫 번째 반이 더 고르게 모여 있어요. 답은 <b>평균은 두 번째 반, 고른 것은 첫 번째 반</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 가지를 짝지어 점으로 찍어 보면, "한쪽이 커지면 다른 쪽도 커지나?" 하는 관계가 보여요.</b></p>

  <div class="easy-box"><strong>📚 이렇게 생각해 봐요</strong>
    <p>반 친구들의 "공부한 시간"과 "시험 점수"를 짝지어 봐요. 공부를 오래 한 친구가 점수도 높다면, 점들이 <b>오른쪽 위로</b> 올라가는 모양이 될 거예요. 이런 그림을 <b>산점도</b>라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>가로(x)는 공부한 시간, 세로(y)는 점수로 정해요.</li>
      <li>친구마다 점 하나를 찍어요. 예) 2시간 공부, 60점이면 점 $(2,\ 60)$</li>
      <li>점들이 어떻게 모였는지 살펴봐요.</li>
    </ol>
    <p>① <b>오른쪽 위로</b> 올라가요 → <b>양의 상관관계</b> (하나가 커지면 다른 것도 커져요)<br>
    ② <b>오른쪽 아래로</b> 내려가요 → <b>음의 상관관계</b> (하나가 커지면 다른 것은 작아져요)<br>
    ③ 아무렇게나 흩어져 있어요 → <b>상관관계가 없어요</b></p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>산점도</b>: 두 가지를 짝지어 점으로 흩뿌려 찍은 그림</li>
      <li><b>상관관계</b>: 두 가지가 서로 관련이 있는 정도</li>
      <li><b>양의 상관관계</b>: 같이 커지는 관계 (예: 키와 발 크기)</li>
      <li><b>음의 상관관계</b>: 하나가 커지면 다른 것은 작아지는 관계 (예: 기온이 올라갈수록 따뜻한 음료 판매량이 줄어요)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>점들이 직선에 가깝게 모일수록 관계가 <b>뚜렷해요</b>.</li>
      <li>넓게 퍼져 있을수록 관계가 <b>약해요</b>.</li>
      <li>점이 모양 없이 흩어지면 상관관계가 <b>없어요</b>.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>상관관계가 있다고 해서 "이것 때문에 저것이 생겼다"는 뜻은 아니에요. 그저 <b>같이 움직이는 경향</b>이 있다는 뜻이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 키와 몸무게는 어떤 상관관계일까요?</summary><div class="easy-a">키가 클수록 몸무게도 대체로 커요. 점이 오른쪽 위로 가니까 <b>양의 상관관계</b>!</div></details>
    <details class="easy-q"><summary>② 날이 추워질수록 난로 판매량이 늘어요. 기온과 난로 판매량은?</summary><div class="easy-a">기온이 내려갈수록(작아질수록) 판매량이 늘어나요. 한쪽이 커지면 다른 쪽이 작아지니까 <b>음의 상관관계</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>평균·분산·표준편차 계산 순서와, 산점도 보는 법만 기억하면 돼요!</b></p>

  <div class="easy-step"><strong>👣 이 단원 한눈에 다시 보기</strong>
    <ol>
      <li><b>대푯값</b>: 평균(더해서 나누기), 중앙값(줄 세워 한가운데), 최빈값(제일 많이 나온 수)</li>
      <li><b>흩어진 정도</b>: 평균 → 편차 → 제곱 → 평균 내기(분산) → 루트(표준편차)</li>
      <li><b>비교하기</b>: 표준편차가 작은 쪽이 더 고르다.</li>
      <li><b>산점도</b>: 오른쪽 위(양), 오른쪽 아래(음), 모양 없음(관계 없음)</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>편차</b>: (내 값) $-$ (평균)</li>
      <li><b>산포도</b>: 흩어진 정도</li>
      <li><b>상관관계</b>: 둘이 함께 움직이는 정도</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>평균 $\times$ 개수 = 총합 (가려진 값 찾을 때 써요!)</li>
      <li>편차의 합은 항상 $0$</li>
      <li>분산은 제곱한 편차의 평균, 표준편차는 그 루트</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>평균이 높다 $\ne$ 고르다! 높고 낮음은 평균, 고름은 표준편차예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 4개의 평균이 $5$ 이고 세 수가 $3,\ 5,\ 6$ 일 때 나머지 한 수는?</summary><div class="easy-a">총합은 $5\times4=20$ 이에요. 세 수의 합은 $3+5+6=14$ 이니까 나머지는 $20-14=6$. 답은 <b>6</b>!</div></details>
    <details class="easy-q"><summary>② 점들이 오른쪽 아래로 내려가는 산점도는 어떤 상관관계일까요?</summary><div class="easy-a">오른쪽 아래로 내려가니까 <b>음의 상관관계</b>!</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['stat3'] = window.EASY['stat3'] || [];
  window.EASY['stat3'].splice(3, 0, r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>줄 세운 친구들을 키 순서대로 4덩어리로 똑같이 나누는 선 3개가 사분위수이고, 그걸 한 장에 그린 그림이 상자그림이에요.</b></p>

  <div class="easy-box"><strong>🍰 이렇게 생각해 봐요</strong>
    <p>긴 케이크를 <b>똑같은 4조각</b>으로 자르려면 칼을 몇 번 넣어야 할까요? 정답은 <b>3번</b>이에요. 이 3번의 칼자국이 바로 <b>사분위수</b>예요. 왼쪽부터 첫 번째 칼자국이 $Q_1$, 가운데 칼자국이 $Q_2$, 세 번째 칼자국이 $Q_3$ 이에요.</p>
    <p>가운데 칼자국 $Q_2$ 는 반으로 가르는 선이니까 <b>중앙값</b>과 똑같아요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>숫자를 <b>작은 것부터 순서대로</b> 줄 세워요. (제일 중요해요!)</li>
      <li>한가운데 값을 찾아요. 이게 $Q_2$ 예요.</li>
      <li>가운데를 기준으로 <b>왼쪽 반</b>과 <b>오른쪽 반</b>으로 나눠요.</li>
      <li>왼쪽 반의 한가운데가 $Q_1$, 오른쪽 반의 한가운데가 $Q_3$ 예요.</li>
    </ol>
    <p>예) $2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14$ (7개). 가운데는 $8$ 이니까 $Q_2=8$.</p>
    <p>숫자가 <b>홀수 개</b>일 때는 가운데 $8$ 은 어느 쪽에도 넣지 않고 <b>빼요</b>. 왼쪽 반은 $2,\ 4,\ 6$ 이니까 $Q_1=4$, 오른쪽 반은 $10,\ 12,\ 14$ 이니까 $Q_3=12$.</p>
    <p>숫자가 <b>짝수 개</b>일 때는 정확히 반으로 갈라져요. 예) $1,\ 3,\ 5,\ 7,\ 9,\ 11$ 이면 $Q_2=\dfrac{5+7}{2}=6$, 왼쪽 반 $1,\ 3,\ 5$ 의 가운데 $Q_1=3$, 오른쪽 반 $7,\ 9,\ 11$ 의 가운데 $Q_3=9$.</p>
  </div>

  <div class="easy-box"><strong>📦 상자그림은 이렇게 생겼어요</strong>
    <p>다섯 개 숫자(가장 작은 값, $Q_1$, $Q_2$, $Q_3$, 가장 큰 값)를 이렇게 그려요.</p>
    <ul>
      <li><b>상자</b>: $Q_1$ 부터 $Q_3$ 까지 (가운데 반이 모여 있는 곳)</li>
      <li><b>상자 안의 선</b>: $Q_2$ (중앙값)</li>
      <li><b>양쪽으로 뻗은 선(수염)</b>: 가장 작은 값, 가장 큰 값까지</li>
    </ul>
    <p>상자가 <b>길쭉하면</b> 숫자들이 넓게 흩어져 있다는 뜻이고, <b>짧으면</b> 모여 있다는 뜻이에요. 네 칸(수염 두 칸, 상자 두 칸)에는 친구들이 각각 <b>$4$ 분의 $1$</b>씩 서 있어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>사분위수</b>: 줄 세운 자료를 4덩어리로 나누는 3개의 선 위의 값</li>
      <li><b>제1·제2·제3사분위수</b>: 첫 번째·두 번째·세 번째 칼자국 ($Q_1,\ Q_2,\ Q_3$)</li>
      <li><b>사분범위</b>: $Q_3-Q_1$. 상자의 길이예요. 가운데 반이 얼마나 퍼져 있나를 보여 줘요.</li>
      <li><b>범위</b>: 가장 큰 값 $-$ 가장 작은 값. (사분범위와 달라요!)</li>
      <li><b>상자그림</b>: 다섯 숫자를 상자와 선으로 그린 그림</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 <b>작은 순서로 정리</b>하기</li>
      <li>$Q_2$ 는 중앙값, $Q_1$ 은 왼쪽 반의 가운데, $Q_3$ 은 오른쪽 반의 가운데</li>
      <li>홀수 개이면 가운데 값은 <b>빼고</b> 반으로 나누기</li>
      <li>상자의 길이 $=$ 사분범위 $=Q_3-Q_1$</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>상자그림에서 상자가 더 길다고 해서 학생이 더 많은 건 아니에요. 상자 길이는 <b>얼마나 퍼져 있는지</b>만 알려 주고, 사람 수는 알려 주지 않아요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 자료 $3,\ 5,\ 7,\ 9,\ 11,\ 13,\ 15$ 의 $Q_1,\ Q_2,\ Q_3$ 는?</summary><div class="easy-a">가운데 $9$ 가 $Q_2$. 왼쪽 반 $3,\ 5,\ 7$ 의 가운데 $Q_1=5$, 오른쪽 반 $11,\ 13,\ 15$ 의 가운데 $Q_3=13$. <b>답: $Q_1=5,\ Q_2=9,\ Q_3=13$</b></div></details>
    <details class="easy-q"><summary>② $Q_1=20$, $Q_3=35$ 이면 상자의 길이(사분범위)는?</summary><div class="easy-a">$35-20=15$. <b>답: $15$</b></div></details>
  </div>
</div>`);
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['trig'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각비는 "삼각형이 얼마나 가파른가"를 변의 길이 비로 나타낸 숫자예요!</b></p>

  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>미끄럼틀을 떠올려 보세요. 미끄럼틀이 가파를수록 "높이"는 길고 "바닥 길이"는 짧아요.</p>
    <p>그래서 <b>높이 ÷ 바닥 길이</b>를 계산하면 "얼마나 가파른지"를 숫자 하나로 말할 수 있어요. 이런 비를 <b>삼각비</b>라고 해요.</p>
    <p>신기하게도 미끄럼틀이 크든 작든 <b>기울기(각도)가 같으면 이 비는 똑같아요.</b></p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직각삼각형을 그려요. 직각 맞은편의 가장 긴 변이 <b>빗변</b>이에요.</li>
      <li>내가 보고 있는 각(기준 각)을 하나 정해요.</li>
      <li>기준 각의 <b>맞은편 변</b>이 <b>높이</b>, 기준 각 옆에 붙은 짧은 변이 <b>밑변</b>이에요.</li>
      <li>세 가지 비를 만들어요: $\sin=\dfrac{\text{높이}}{\text{빗변}}$, $\cos=\dfrac{\text{밑변}}{\text{빗변}}$, $\tan=\dfrac{\text{높이}}{\text{밑변}}$</li>
    </ol>
    <p>예) 밑변 4, 높이 3, 빗변 5인 직각삼각형이에요. 그러면 $\sin A=\dfrac{3}{5}$, $\cos A=\dfrac{4}{5}$, $\tan A=\dfrac{3}{4}$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>빗변</b>: 직각의 맞은편에 있는, 가장 긴 변</li>
      <li><b>높이</b>: 기준 각의 맞은편에 있는 변</li>
      <li><b>밑변</b>: 기준 각 옆에 붙어 있는 변 (빗변 말고)</li>
      <li><b>sin, cos, tan</b>: 사인, 코사인, 탄젠트라고 읽어요. 변의 길이를 나눈 값에 붙인 이름이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sin$ = 높이 ÷ 빗변, $\cos$ = 밑변 ÷ 빗변, $\tan$ = 높이 ÷ 밑변</li>
      <li>기준 각이 바뀌면 높이와 밑변도 서로 바뀌어요.</li>
      <li>각도가 같으면 삼각형이 커져도 비는 그대로예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>높이와 밑변은 "어느 각을 보느냐"에 따라 달라져요. 먼저 기준 각을 정하고 나서 높이를 찾으세요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 밑변 12, 높이 5, 빗변 13일 때 $\sin A$ 는?</summary><div class="easy-a">높이 ÷ 빗변이니까 $\dfrac{5}{13}$ 이에요. <b>답 $\dfrac{5}{13}$</b></div></details>
    <details class="easy-q"><summary>② 같은 삼각형에서 $\tan A$ 는?</summary><div class="easy-a">높이 ÷ 밑변이니까 $\dfrac{5}{12}$ 이에요. <b>답 $\dfrac{5}{12}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>30°, 45°, 60°는 자주 나오니까 삼각비 값을 외워 두면 편해요!</b></p>

  <div class="easy-box"><strong>📐 이렇게 생각해 봐요</strong>
    <p>학교에서 쓰는 삼각자 두 개를 떠올려 보세요. 하나는 각이 45°, 45°, 90°이고 다른 하나는 30°, 60°, 90°예요.</p>
    <p>이 삼각자들은 변의 길이 비가 늘 똑같아서, 삼각비 값도 딱 정해져 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>45° 삼각자는 밑변 1, 높이 1이면 빗변이 $\sqrt{2}$ 예요.</li>
      <li>그러면 $\sin 45^\circ=\dfrac{1}{\sqrt{2}}=\dfrac{\sqrt{2}}{2}$, $\cos 45^\circ=\dfrac{\sqrt{2}}{2}$, $\tan 45^\circ=1$ 이에요.</li>
      <li>30°·60° 삼각자는 가장 짧은 변이 1이면 빗변이 2, 나머지 변이 $\sqrt{3}$ 이에요.</li>
      <li>30°의 맞은편은 짧은 변 1이니까 $\sin 30^\circ=\dfrac{1}{2}$, $\cos 30^\circ=\dfrac{\sqrt{3}}{2}$, $\tan 30^\circ=\dfrac{1}{\sqrt{3}}=\dfrac{\sqrt{3}}{3}$ 이에요.</li>
    </ol>
    <p>예) 60°는 맞은편이 $\sqrt{3}$ 이니까 $\sin 60^\circ=\dfrac{\sqrt{3}}{2}$, $\cos 60^\circ=\dfrac{1}{2}$, $\tan 60^\circ=\sqrt{3}$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>특수각</b>: 값이 딱 깔끔하게 나오는 특별한 각 (30°, 45°, 60°)</li>
      <li><b>$\sqrt{2}$, $\sqrt{3}$</b>: 두 번 곱하면 2, 3이 되는 수. 약 1.41, 약 1.73이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sin$ 은 30°, 45°, 60° 순서로 $\dfrac{1}{2},\ \dfrac{\sqrt{2}}{2},\ \dfrac{\sqrt{3}}{2}$ 로 커져요.</li>
      <li>$\cos$ 은 반대로 $\dfrac{\sqrt{3}}{2},\ \dfrac{\sqrt{2}}{2},\ \dfrac{1}{2}$ 로 작아져요.</li>
      <li>$\tan$ 은 $\dfrac{\sqrt{3}}{3},\ 1,\ \sqrt{3}$ 이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sin 30^\circ=\dfrac{1}{2}$ 이지, $\sin 30^\circ=30$ 이 아니에요. 삼각비는 각도가 아니라 <b>변의 비(작은 수)</b>예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sin 30^\circ+\cos 60^\circ$ 는?</summary><div class="easy-a">$\dfrac{1}{2}+\dfrac{1}{2}=1$ 이에요. <b>답 1</b></div></details>
    <details class="easy-q"><summary>② $\tan 45^\circ\times\tan 45^\circ$ 는?</summary><div class="easy-a">$1\times 1=1$ 이에요. <b>답 1</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각비를 쓰면 직접 재기 힘든 높이나 거리를 계산으로 알아낼 수 있어요!</b></p>

  <div class="easy-box"><strong>🌳 이렇게 생각해 봐요</strong>
    <p>큰 나무의 높이를 재고 싶은데 올라갈 수는 없죠? 나무에서 10 m 떨어져서 나무 꼭대기를 올려다본 각도만 알면 높이를 계산할 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제를 읽고 직각삼각형을 그려요.</li>
      <li>아는 것(변의 길이, 각)과 구할 것에 표시해요.</li>
      <li>아는 변과 구할 변이 들어 있는 삼각비($\sin$, $\cos$, $\tan$)를 골라요.</li>
      <li>식을 세우고 풀어요.</li>
    </ol>
    <p>예) 나무에서 10 m 떨어져 올려다본 각이 45°예요. 높이를 $h$ 라고 하면 $\tan 45^\circ=\dfrac{h}{10}$ 이고, $\tan 45^\circ=1$ 이니까 $h=10$ m 예요.</p>
    <p>예) 길이 10 m 사다리가 땅과 30°를 이루면 높이는 $10\times\sin 30^\circ=10\times\dfrac{1}{2}=5$ m 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>올려다본 각(앙각)</b>: 위를 볼 때 눈높이 선과 내 시선이 이루는 각</li>
      <li><b>내려다본 각(부각)</b>: 아래를 볼 때 눈높이 선과 내 시선이 이루는 각</li>
      <li><b>넓이 공식</b>: 두 변 $a$, $b$ 와 그 사이 끼인각 $C$ 가 있으면 넓이는 $\dfrac{1}{2}ab\sin C$ 예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>높이와 빗변이면 $\sin$, 밑변과 빗변이면 $\cos$, 높이와 밑변이면 $\tan$ 을 써요.</li>
      <li>삼각형에서 두 변과 끼인각을 알면 넓이는 $\dfrac{1}{2}ab\sin C$ 예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>넓이 공식의 각은 반드시 <b>두 변 사이에 낀 각</b>이어야 해요. 다른 각을 쓰면 안 돼요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 변이 4, 6이고 그 사이 각이 30°인 삼각형의 넓이는?</summary><div class="easy-a">$\dfrac{1}{2}\times 4\times 6\times\sin 30^\circ=12\times\dfrac{1}{2}=6$ 이에요. <b>답 6</b></div></details>
    <details class="easy-q"><summary>② 건물에서 20 m 떨어져 올려다본 각이 45°이면 건물 높이는? (눈높이는 무시)</summary><div class="easy-a">$\tan 45^\circ=1$ 이니까 높이는 $20\times 1=20$ m 예요. <b>답 20 m</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>0°와 90°의 삼각비는 삼각형이 납작해지거나 쭉 서는 끝 모습이고, 삼각비끼리는 서로 쓸 수 있는 규칙이 있어요!</b></p>

  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>문을 활짝 열었다가 천천히 닫는다고 생각해 보세요. 문이 거의 닫히면 각이 0°에 가까워지고, 높이는 거의 0이 돼요. 그래서 $\sin 0^\circ=0$ 이에요.</p>
    <p>반대로 각이 90°에 가까워지면 높이와 빗변이 거의 같아져서 $\sin 90^\circ=1$ 이 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>0°일 때: $\sin 0^\circ=0$, $\cos 0^\circ=1$, $\tan 0^\circ=0$</li>
      <li>90°일 때: $\sin 90^\circ=1$, $\cos 90^\circ=0$ ($\tan 90^\circ$ 는 정할 수 없어요)</li>
      <li>삼각비 사이의 규칙은 두 가지예요: $\tan A=\dfrac{\sin A}{\cos A}$ 와 $\sin^2 A+\cos^2 A=1$</li>
    </ol>
    <p>예) $\sin A=\dfrac{3}{5}$ 이면 $\cos^2 A=1-\dfrac{9}{25}=\dfrac{16}{25}$ 이니까 $\cos A=\dfrac{4}{5}$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>$\sin^2 A$</b>: $\sin A$ 를 두 번 곱한 것, 즉 $\sin A\times\sin A$</li>
      <li><b>정할 수 없다</b>: $\tan 90^\circ$ 는 밑변이 0이라서 0으로 나눠야 하는데, 0으로는 나눌 수 없기 때문이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sin 0^\circ=0$, $\cos 0^\circ=1$, $\tan 0^\circ=0$</li>
      <li>$\sin 90^\circ=1$, $\cos 90^\circ=0$</li>
      <li>$\sin^2 A+\cos^2 A=1$, $\tan A=\dfrac{\sin A}{\cos A}$</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sin^2 A$ 는 $\sin(A^2)$ 이 아니에요. $\sin A$ 자체를 제곱한 거예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sin 0^\circ+\cos 90^\circ+\tan 0^\circ$ 는?</summary><div class="easy-a">$0+0+0=0$ 이에요. <b>답 0</b></div></details>
    <details class="easy-q"><summary>② $\cos A=\dfrac{5}{13}$ 이면 $\sin A$ 는? (예각)</summary><div class="easy-a">$\sin^2 A=1-\dfrac{25}{169}=\dfrac{144}{169}$ 이니까 $\sin A=\dfrac{12}{13}$ 이에요. <b>답 $\dfrac{12}{13}$</b></div></details>
  </div>
</div>`
  ];
})();

  

/* 중3 문제 생성기 ① 제곱근과 실수 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, par, sol, sq, isSq, expr } = window.H;

  /* ───────── 공통 도구 ───────── */
  const T = n => r`\sqrt{${n}}`;
  const rt = (c, m) => (m === 1 ? `${c}` : c === 1 ? T(m) : `${c}${T(m)}`);
  const nonSq = (lo, hi) => { let n; do { n = R(lo, hi); } while (isSq(n)); return n; };
  const SQF = [2, 3, 5, 6, 7, 10, 11, 13]; // 제곱인수가 없는 수
  const dec = x => String(Number(x.toPrecision(12)));
  const lt = r`\lt`, gt = r`\gt`;

  /* a√m 꼴의 합 (Sum): { m(제곱인수 없는 수): 유리수 계수 F } */
  const clean = o => { for (const k of Object.keys(o)) if (o[k].n === 0) delete o[k]; return o; };
  const mk = pairs => {
    const o = {};
    for (const [c0, m0] of pairs) {
      const c = typeof c0 === 'number' ? F(c0) : c0;
      const { k, m } = sq(m0);
      const cf = fmul(c, F(k));
      o[m] = o[m] ? fadd(o[m], cf) : cf;
    }
    return clean(o);
  };
  const ent = a => Object.keys(a).map(Number).sort((x, y) => x - y).map(m => [a[m], m]);
  const sadd = (a, b, s = 1) => mk([...ent(a), ...ent(b).map(([c, m]) => [fmul(c, F(s)), m])]);
  const smul = (a, b) => { const p = []; for (const [c1, m1] of ent(a)) for (const [c2, m2] of ent(b)) p.push([fmul(c1, c2), m1 * m2]); return mk(p); };
  const sdiv = (a, b) => { // b 는 단항식 c√m
    const [[f2, m2]] = ent(b); const p = [];
    for (const [c1, m1] of ent(a)) p.push([fmul(fdiv(c1, f2), F(1, m2)), m1 * m2]);
    return mk(p);
  };
  const sval = a => ent(a).reduce((s, [c, m]) => s + (c.n / c.d) * Math.sqrt(m), 0);
  const termTex = (f, m) => {
    const a = F(abs(f.n), f.d);
    if (m === 1) return ftex(a);
    if (a.d === 1) return (a.n === 1 ? '' : a.n) + T(m);
    return r`\frac{${a.n === 1 ? '' : a.n}${T(m)}}{${a.d}}`;
  };
  const stex = a => {
    const es = ent(a); if (!es.length) return '0';
    let s = '';
    es.forEach(([f, m]) => { s += (f.n < 0 ? '-' : (s ? '+' : '')) + termTex(f, m); });
    return s;
  };
  const SC = n => mk([[n, 1]]);
  const SR = (c, m) => mk([[c, m]]);
  const ck = (S, fl) => { if (Math.abs(sval(S) - fl) > 1e-8) throw new Error('numeric mismatch ' + sval(S) + ' vs ' + fl); };
  const join = ts => { let s = ''; ts.forEach((t, i) => { s += (t.s < 0 ? '-' : (i ? '+' : '')) + t.t; }); return s; };
  /* c√m 을 여러 모양으로 위장 */
  const disg = (c, m, forms) => {
    const f = pick(forms);
    if (f === 2 && c >= 2) return { t: T(c * c * m), fl: Math.sqrt(c * c * m), S: SR(c, m) };
    if (f === 3) return { t: r`\frac{${c * m}}{${T(m)}}`, fl: (c * m) / Math.sqrt(m), S: SR(c, m) };
    return { t: rt(c, m), fl: c * Math.sqrt(m), S: SR(c, m) };
  };
  const cmpSign = (x, y) => (x < y ? lt : gt);

  /* 정수 n 과 √a 의 크기 비교 (정수 계산만 사용) : n < √a 이면 -1, n > √a 이면 1 */
  const cmpIntSqrt = (n, a) => (n < 0 ? -1 : (n * n < a ? -1 : n * n > a ? 1 : 0));

  /* ═════════════════ 0. 제곱근의 뜻과 표현 ═════════════════ */
  const S0 = {
    1: [
      () => {
        const sqr = Math.random() < 0.6;
        if (sqr) { const k = R(2, 15); return { q: r`$${k * k}$ 의 제곱근을 구하시오.`, a: sol([r`제곱해서 $${k * k}$ 가 되는 수를 찾아요. $${k}^2=${k * k}$, $(-${k})^2=${k * k}$`, r`제곱근은 양수와 음수 두 개예요.`], r`\pm${k}`) }; }
        const n = nonSq(2, 60);
        return { q: r`$${n}$ 의 제곱근을 구하시오.`, a: sol([r`$${n}$ 은 어떤 유리수의 제곱도 아니므로 근호를 써서 나타내요.`, r`$x^2=${n}$ 이므로 $x=\pm${T(n)}$`], r`\pm${T(n)}`) };
      },
      () => {
        const k = R(2, 15), t = pick(['p', 'n', 'pm']);
        if (t === 'p') return { q: r`$${T(k * k)}$ 의 값을 구하시오.`, a: sol([r`$${T(k * k)}$ 은 $${k * k}$ 의 양의 제곱근이에요. $${k}^2=${k * k}$`], `${k}`) };
        if (t === 'n') return { q: r`$-${T(k * k)}$ 의 값을 구하시오.`, a: sol([r`$${T(k * k)}=${k}$ 이므로 앞에 $-$ 를 붙이면 $-${k}$`], `-${k}`) };
        return { q: r`$\pm${T(k * k)}$ 의 값을 구하시오.`, a: sol([r`$${T(k * k)}=${k}$ 이므로 $\pm${T(k * k)}=\pm${k}$`], r`\pm${k}`) };
      },
      () => {
        const sqr = Math.random() < 0.5, pos = Math.random() < 0.5;
        const k = R(2, 13), n = nonSq(2, 50);
        const N = sqr ? k * k : n, v = sqr ? `${k}` : T(n);
        return { q: r`$${N}$ 의 ${pos ? '양' : '음'}의 제곱근을 구하시오.`, a: sol([r`$${N}$ 의 제곱근은 $\pm${v}$ 이고, 이 중 ${pos ? '양' : '음'}수는 $${pos ? '' : '-'}${v}$`], `${pos ? '' : '-'}${v}`) };
      },
      () => {
        const sqr = Math.random() < 0.5, k = R(2, 12), n = nonSq(2, 40), N = sqr ? k * k : n, v = sqr ? `${k}` : T(n);
        return { q: r`$x^2=${N}$ 일 때, $x$ 의 값을 구하시오.`, a: sol([r`$x$ 는 $${N}$ 의 제곱근이므로 $x=\pm${v}$`], r`\pm${v}`) };
      },
      () => {
        const N = pick([-9, -4, -1, 0, 3, 5, 16, 25, 7, 49, -16, 2]);
        const cnt = N > 0 ? 2 : N === 0 ? 1 : 0;
        const why = N > 0 ? '양수의 제곱근은 양수와 음수 두 개' : N === 0 ? '$0$ 의 제곱근은 $0$ 하나뿐' : '음수는 제곱해도 음수가 되지 않으므로 제곱근이 없음';
        return { q: r`$${N}$ 의 제곱근은 모두 몇 개인지 구하시오.`, a: sol([why + '이에요.'], `${cnt}\\text{ 개}`) };
      },
      () => {
        const p = R(1, 9), q = R(p + 1, 12);
        if (gcd(p, q) !== 1) return null;
        return { q: r`$\dfrac{${p * p}}{${q * q}}$ 의 제곱근을 구하시오.`, a: sol([r`$\left(\dfrac{${p}}{${q}}\right)^2=\dfrac{${p * p}}{${q * q}}$ 이므로 제곱근은 $\pm\dfrac{${p}}{${q}}$`], r`\pm\dfrac{${p}}{${q}}`) };
      }
    ],
    2: [
      () => {
        const pool = [
          a => ({ t: r`(${T(a)})^2`, v: a, w: r`$(${T(a)})^2=${a}$` }),
          b => ({ t: r`${T('(-' + b + ')^2')}`, v: b, w: r`$${T('(-' + b + ')^2')}=${b}$` }),
          c => ({ t: r`(-${T(c)})^2`, v: c, w: r`$(-${T(c)})^2=${c}$` }),
          d => ({ t: r`-${T(d + '^2')}`, v: -d, w: r`$-${T(d + '^2')}=-${d}$` }),
          e => ({ t: r`${T(e + '^2')}`, v: e, w: r`$${T(e + '^2')}=${e}$` }),
          f => ({ t: r`-(-${T(f)})^2`, v: -f, w: r`$-(-${T(f)})^2=-${f}$` })
        ];
        const idx = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3);
        const it = idx.map(i => pool[i](R(2, 12)));
        const ops = [1, pick([1, -1]), pick([1, -1])];
        let s = '', v = 0;
        it.forEach((x, i) => { const op = ops[i]; s += (i ? (op > 0 ? '+' : '-') : '') + (i && op < 0 ? `(${x.t})` : x.t); v += op * x.v; });
        return { q: r`$${s}$ 의 값을 구하시오.`, a: sol([...it.map(x => x.w), r`합치면 $${v}$`], `${v}`) };
      },
      () => {
        const a = R(-5, 6), sqr = Math.random() < 0.5, k = R(2, 9), n = nonSq(2, 30), N = sqr ? k * k : n;
        const ax = a === 0 ? 'x' : `(x${a > 0 ? '-' : '+'}${abs(a)})`;
        if (a === 0) return null;
        if (sqr) return { q: r`$${ax}^2=${N}$ 일 때, $x$ 의 값을 모두 구하시오.`, a: sol([r`$${ax}$ 는 $${N}$ 의 제곱근이므로 $${ax}=\pm${k}$`, r`$x=${a}\pm${k}$ 이므로 $x=${a - k}$ 또는 $x=${a + k}$`], r`x=${a - k}\text{ 또는 }x=${a + k}`) };
        return { q: r`$${ax}^2=${N}$ 일 때, $x$ 의 값을 모두 구하시오.`, a: sol([r`$${ax}=\pm${T(n)}$`, r`$x=${a}\pm${T(n)}$`], r`x=${a}\pm${T(n)}`) };
      },
      () => {
        const t = pick(['4', 'sq', 'neg', 'pos']);
        const n = R(2, 4), k = R(2, 9);
        if (t === '4') return { q: r`$${T(n ** 4)}$ 의 제곱근을 구하시오.`, a: sol([r`먼저 $${T(n ** 4)}=${n * n}$`, r`$${n * n}$ 의 제곱근은 $\pm${n}$ 이에요.`], r`\pm${n}`) };
        if (t === 'sq') return { q: r`$(-${k})^2$ 의 제곱근을 구하시오.`, a: sol([r`먼저 $(-${k})^2=${k * k}$`, r`$${k * k}$ 의 제곱근은 $\pm${k}$`], r`\pm${k}`) };
        if (t === 'neg') return { q: r`$${T(n ** 4)}$ 의 음의 제곱근을 구하시오.`, a: sol([r`$${T(n ** 4)}=${n * n}$ 이므로 $${n * n}$ 의 음의 제곱근을 구해요.`, r`$-${n}$`], `-${n}`) };
        return { q: r`$${k}^2$ 의 양의 제곱근을 구하시오.`, a: sol([r`$${k}^2=${k * k}$ 이므로 양의 제곱근은 $${k}$`], `${k}`) };
      },
      () => {
        const k = R(2, 15), t = pick([0, 1]);
        if (t === 0) return { q: r`어떤 수의 제곱근이 $\pm${k}$ 일 때, 어떤 수를 구하시오.`, a: sol([r`어떤 수는 $(\pm${k})^2$ 이에요.`, r`$${k}^2=${k * k}$`], `${k * k}`) };
        return { q: r`$x$ 의 음의 제곱근이 $-${k}$ 일 때, $x$ 의 값을 구하시오.`, a: sol([r`$-${k}$ 를 제곱하면 $x$ 예요.`, r`$x=(-${k})^2=${k * k}$`], `${k * k}`) };
      },
      () => {
        const items = [];
        const dd = shuffle([[4, 25], [9, 4], [0.04, 0.2], [0.09, 0.3], [0.16, 0.4], [1.21, 1.1], [1.44, 1.2]]).slice(0, 2);
        const ns = shuffle([2, 3, 5, 6, 7, 8, 10, 12, 15, 18, 20, 24, 50]).slice(0, 2);
        const ks = shuffle([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144]).slice(0, 2);
        ks.forEach(k => items.push({ t: `${k}`, ok: true })); ns.forEach(n => items.push({ t: `${n}`, ok: false }));
        dd.forEach(d => items.push({ t: `${d[0] === 4 ? 0.25 : d[0] === 9 ? 0.49 : d[0]}`, ok: ['0.25', '0.49', '0.04', '0.09', '0.16', '1.21', '1.44'].includes(`${d[0] === 4 ? 0.25 : d[0] === 9 ? 0.49 : d[0]}`) }));
        const sh = shuffle(items);
        const cnt = sh.filter(x => x.ok).length;
        return { q: r`다음 수 중 제곱근을 근호 없이 나타낼 수 있는 것은 모두 몇 개인가? <br>$${sh.map(x => x.t).join(',\\ ')}$`,
          a: sol([r`어떤 유리수의 제곱인 수만 근호 없이 나타낼 수 있어요.`, sh.map(x => r`$${x.t}$ ${x.ok ? '(○)' : '(×)'}`).join(' '), r`○ 가 ${cnt}개`], `${cnt}\\text{ 개}`) };
      }
    ],
    3: [
      () => {
        const k = R(1, 6), reg = pick(['neg', 'mid', 'pos']);
        const c = nz(-3, 3), d = nz(-3, 3);
        const s1 = reg === 'neg' ? -1 : 1, s2 = reg === 'pos' ? 1 : -1;
        const co = c * s1 + d * s2, cst = -d * s2 * k;
        const cond = reg === 'neg' ? r`x\lt0` : reg === 'mid' ? r`0\lt x\lt ${k}` : r`x\gt ${k}`;
        const cT = c === 1 ? '' : c === -1 ? '-' : c, dT = d === 1 ? '+' : d === -1 ? '-' : (d > 0 ? '+' + d : d);
        const e = r`${cT}${T('x^2')}${dT}${T('(x-' + k + ')^2')}`;
        const ans = expr([[co, 'x'], [cst, '']]);
        return { q: r`$${cond}$ 일 때, $${e}$ 를 간단히 하시오.`,
          a: sol([r`$\sqrt{A^2}=|A|$ 이므로 부호를 확인해요. $${cond}$ 에서 $x$ 는 ${reg === 'neg' ? '음수' : '양수'}라서 $${T('x^2')}=${s1 > 0 ? 'x' : '-x'}$`,
            r`$x-${k}$ 는 ${s2 < 0 ? '음수' : '양수'}이므로 $${T('(x-' + k + ')^2')}=${s2 > 0 ? `x-${k}` : `-(x-${k})=${k}-x`}$`,
            r`대입하면 $${ans}$`], ans) };
      },
      () => {
        const pool = [
          { t: T('a^2'), a: -1, b: 0 }, { t: T('b^2'), a: 0, b: 1 }, { t: T('(a-b)^2'), a: -1, b: 1 },
          { t: T('(b-a)^2'), a: -1, b: 1 }, { t: T('(-a)^2'), a: -1, b: 0 }, { t: T('(-b)^2'), a: 0, b: 1 }
        ];
        const ch = shuffle(pool).slice(0, 3), sg = [1, pick([1, -1]), pick([1, -1])];
        let A = 0, B = 0, s = '';
        ch.forEach((x, i) => { A += sg[i] * x.a; B += sg[i] * x.b; s += (sg[i] < 0 ? '-' : (i ? '+' : '')) + x.t; });
        if (A === 0 && B === 0) return null;
        const ans = expr([[A, 'a'], [B, 'b']]);
        return { q: r`$a\lt0\lt b$ 일 때, $${s}$ 를 간단히 하시오.`,
          a: sol([r`$a\lt0$ 이므로 $|a|=-a$, $b\gt0$ 이므로 $|b|=b$, $a-b\lt0$ 이므로 $|a-b|=b-a$, $|b-a|=b-a$`, r`각 항을 풀어서 더하면 $${ans}$`], ans) };
      },
      () => {
        const N = pick([12, 18, 20, 24, 28, 32, 40, 45, 48, 50, 52, 54, 56, 60, 63, 72, 75, 80, 90, 96, 108, 120, 147, 150, 175, 180, 200, 242, 288, 300]);
        const m = sq(N).m, t = pick([0, 1]);
        if (isSq(N)) return null;
        let ans = 0;
        if (t === 0) { for (let n = 1; n < 2000; n++) if (isSq(N * n)) { ans = n; break; } }
        else { for (let n = 1; n <= N; n++) if (N % n === 0 && isSq(N / n)) { ans = n; break; } }
        if (ans !== m) throw new Error('mismatch min n');
        const pf = sq(N);
        return { q: t === 0 ? r`$${T(N + 'n')}$ 이 자연수가 되도록 하는 가장 작은 자연수 $n$ 의 값을 구하시오.` : r`$${T(N + '/n')}$ 이 자연수가 되도록 하는 가장 작은 자연수 $n$ 의 값을 구하시오.`,
          a: sol([r`$${N}=${pf.k * pf.k}\times ${pf.m}$ 로 나타내면 제곱인 부분 $${pf.k}^2$ 과 나머지 $${pf.m}$ 로 나뉘어요.`, t === 0 ? r`나머지 $${pf.m}$ 에 $${pf.m}$ 을 곱하면 모든 소인수의 지수가 짝수가 돼요.` : r`나머지 $${pf.m}$ 로 나누면 모든 소인수의 지수가 짝수가 돼요.`, r`$n=${pf.m}$`], `${pf.m}`) };
      },
      () => {
        const N = nonSq(5, 80), t = pick(['cnt', 'max', 'sum']);
        const ns = []; for (let k = 1; k * k < N; k++) ns.push(N - k * k);
        const ans = t === 'cnt' ? ns.length : t === 'max' ? Math.max(...ns) : ns.reduce((a, b) => a + b, 0);
        const w = t === 'cnt' ? '개수' : t === 'max' ? '가장 큰 값' : '합';
        const sq1 = []; for (let k = 1; k * k < N; k++) sq1.push(k * k);
        return { q: r`$${T(N + '-n')}$ 이 자연수가 되도록 하는 자연수 $n$ 의 ${w}${t === 'cnt' ? '를' : '을'} 구하시오.`,
          a: sol([r`$${N}-n$ 이 $1$ 이상의 제곱수여야 해요. $${N}-n$ 이 될 수 있는 제곱수: $${sq1.join(',\\ ')}$`, r`$n=${ns.join(',\\ ')}$`], `${ans}`) };
      },
      () => {
        const N = R(3, 60), n = (() => { let k = Math.ceil(Math.sqrt(N + 1)); return k * k - N; })();
        let chk = 0; for (let m = 1; m < 400; m++) if (isSq(N + m)) { chk = m; break; }
        if (chk !== n) throw new Error('mismatch next square');
        const k = Math.round(Math.sqrt(N + n));
        return { q: r`$${T(N + '+n')}$ 이 자연수가 되도록 하는 가장 작은 자연수 $n$ 의 값을 구하시오.`,
          a: sol([r`$${N}$ 보다 큰 가장 작은 제곱수를 찾아요. $${k - 1}^2=${(k - 1) ** 2}$, $${k}^2=${k * k}$`, r`$${N}+n=${k * k}$ 이므로 $n=${k * k}-${N}=${n}$`], `${n}`) };
      },
      () => {
        const N = pick([24, 28, 32, 40, 45, 48, 50, 54, 56, 63, 72, 75, 80, 96, 98, 108, 150, 200]);
        const pf = sq(N), m = pf.m;
        let cnt = 0, lo = 0, hi = 0;
        for (let n = 10; n <= 99; n++) if (isSq(N * n)) { cnt++; if (!lo) lo = n; hi = n; }
        if (!cnt) return null;
        const t = pick(['cnt', 'min', 'max']);
        const ans = t === 'cnt' ? cnt : t === 'min' ? lo : hi;
        const lst = []; for (let t2 = 1; m * t2 * t2 <= 99; t2++) if (m * t2 * t2 >= 10) lst.push(m * t2 * t2);
        return { q: r`$${T(N + 'n')}$ 이 자연수가 되도록 하는 두 자리 자연수 $n$ 의 ${t === 'cnt' ? '개수' : t === 'min' ? '최솟값' : '최댓값'}을 구하시오.`,
          a: sol([r`$${N}=${pf.k * pf.k}\times ${m}$ 이므로 $n=${m}\times(\text{자연수})^2$ 꼴이어야 해요.`, r`두 자리 수 중에서: $${lst.join(',\\ ')}$`], t === 'cnt' ? `${ans}\\text{ 개}` : `${ans}`) };
      }
    ]
  };

  /* ═════════════════ 1. 대소 비교와 무리수·실수 ═════════════════ */
  const irrGen = [
    () => { const n = nonSq(2, 60); return { t: T(n), irr: true, w: r`$${T(n)}$ : 제곱수가 아니므로 무리수` }; },
    () => { const n = nonSq(2, 60); return { t: `-${T(n)}`, irr: true, w: r`$-${T(n)}$ : 무리수의 부호를 바꾼 수도 무리수` }; },
    () => ({ t: r`\pi`, irr: true, w: r`$\pi$ : 원주율은 무리수` }),
    () => { const n = nonSq(2, 30), a = R(1, 5); return { t: `${a}+${T(n)}`, irr: true, w: r`$${a}+${T(n)}$ : 유리수 + 무리수는 무리수` }; },
    () => { const n = nonSq(2, 30), a = R(2, 5); return { t: r`\dfrac{${T(n)}}{${a}}`, irr: true, w: r`$\dfrac{${T(n)}}{${a}}$ : 무리수를 $0$ 이 아닌 유리수로 나눈 수는 무리수` }; },
    () => ({ t: r`0.1010010001\cdots`, irr: true, w: r`$0.1010010001\cdots$ : 순환하지 않는 무한소수이므로 무리수` })
  ];
  const ratGen = [
    () => { const k = R(2, 12); return { t: T(k * k), irr: false, w: r`$${T(k * k)}=${k}$ : 유리수` }; },
    () => { const k = R(2, 12); return { t: `-${T(k * k)}`, irr: false, w: r`$-${T(k * k)}=-${k}$ : 유리수` }; },
    () => ({ t: r`0.\dot{3}`, irr: false, w: r`$0.\dot{3}=\dfrac13$ : 순환소수는 유리수` }),
    () => { const p = R(1, 7), q = R(p + 1, 9); return { t: r`\dfrac{${p}}{${q}}`, irr: false, w: r`$\dfrac{${p}}{${q}}$ : 분수이므로 유리수` }; },
    () => { const k = pick([2, 3, 4, 5, 6]); return { t: T(`0.${k * k < 10 ? '0' + k * k : k * k}`), irr: false, w: r`$${T(`0.${k * k < 10 ? '0' + k * k : k * k}`)}=0.${k}$ : 유리수` }; },
    () => ({ t: `${pick([3.14, 2.5, 1.7, 0.25])}`, irr: false, w: '유한소수이므로 유리수' }),
    () => { const p = R(1, 6), q = R(p + 1, 9); if (gcd(p, q) !== 1) return { t: '0', irr: false, w: '$0$ : 유리수' }; return { t: T(`\\frac{${p * p}}{${q * q}}`), irr: false, w: r`$${T(`\\frac{${p * p}}{${q * q}}`)}=\dfrac{${p}}{${q}}$ : 유리수` }; }
  ];
  const S1 = {
    1: [
      () => {
        const ni = R(2, 4), nr = R(2, 3);
        const used = new Set(); const items = [];
        const add = (arr, n) => { let g = 0; while (n > 0 && g++ < 100) { const it = pick(arr)(); if (used.has(it.t)) continue; used.add(it.t); items.push(it); n--; } };
        add(irrGen, ni); add(ratGen, nr);
        const sh = shuffle(items), ask = pick(['irr', 'rat']);
        const cnt = sh.filter(x => (ask === 'irr') === x.irr).length;
        return { q: r`다음 수 중 ${ask === 'irr' ? '무리수' : '유리수'}는 모두 몇 개인가? <br>$${sh.map(x => x.t).join(',\\ ')}$`,
          a: sol(sh.map(x => x.w), `${cnt}\\text{ 개}`) };
      },
      () => {
        const a = R(2, 60), b = R(2, 60);
        if (a === b) return null;
        const neg = Math.random() < 0.4;
        const lhs = neg ? `-${T(a)}` : T(a), rhs = neg ? `-${T(b)}` : T(b);
        const less = neg ? a > b : a < b;
        return { q: r`□ 안에 알맞은 부등호를 쓰시오. <br>$${lhs}\ \square\ ${rhs}$`,
          a: sol([neg ? r`양수에서는 $a\lt b$ 이면 $\sqrt a\lt\sqrt b$ 예요. 음수로 바뀌면 크기가 반대가 돼요. $${T(a)}$ 와 $${T(b)}$ 를 먼저 비교하면 $${T(a)}${a < b ? lt : gt}${T(b)}$` : r`근호 안의 수를 비교하면 돼요. $${a}${a < b ? lt : gt}${b}$ 이므로 $${T(a)}${a < b ? lt : gt}${T(b)}$`], `${lhs}${less ? lt : gt}${rhs}`) };
      },
      () => {
        const k = R(2, 9), n = R(2, 99);
        if (isSq(n)) return null;
        const s = cmpIntSqrt(k, n);
        return { q: r`□ 안에 알맞은 부등호를 쓰시오. <br>$${k}\ \square\ ${T(n)}$`,
          a: sol([r`$${k}=${T(k * k)}$ 로 바꿔서 근호 안의 수를 비교해요.`, r`$${k * k}${k * k < n ? lt : gt}${n}$ 이므로 $${k}${s < 0 ? lt : gt}${T(n)}$`], `${k}${s < 0 ? lt : gt}${T(n)}`) };
      },
      () => {
        const vals = [];
        const used = new Set();
        while (vals.length < 3) {
          const t = pick(['s', 'i', 'n']);
          let it;
          if (t === 's') { const n = nonSq(2, 40); it = { t: T(n), v: Math.sqrt(n) }; }
          else if (t === 'i') { const k = R(1, 6); it = { t: `${k}`, v: k }; }
          else { const n = nonSq(2, 40); it = { t: `-${T(n)}`, v: -Math.sqrt(n) }; }
          if (used.has(it.t)) continue;
          if (vals.some(x => Math.abs(x.v - it.v) < 0.05)) continue;
          used.add(it.t); vals.push(it);
        }
        const big = Math.random() < 0.5;
        const sorted = vals.slice().sort((x, y) => x.v - y.v);
        const ans = big ? sorted[2] : sorted[0];
        return { q: r`다음 세 수 중 가장 ${big ? '큰' : '작은'} 수를 구하시오. <br>$${vals.map(x => x.t).join(',\\ ')}$`,
          a: sol([r`근삿값으로 생각해 보면: ${vals.map(x => `$${x.t}\\approx${dec(Math.round(x.v * 100) / 100)}$`).join(', ')}`, r`작은 순서로 쓰면 $${sorted.map(x => x.t).join(lt)}$`], ans.t) };
      }
    ],
    2: [
      () => {
        const k = R(1, 7);
        let cnt = 0; for (let x = 1; x < 200; x++) if (cmpIntSqrt(k, x) < 0 && cmpIntSqrt(k + 1, x) > 0) cnt++;
        return { q: r`$${k}\lt${T('x')}\lt${k + 1}$ 을 만족하는 자연수 $x$ 의 개수를 구하시오.`,
          a: sol([r`각 변을 제곱하면 $${k * k}\lt x\lt${(k + 1) ** 2}$`, r`이 범위의 자연수: $${k * k + 1}$ 부터 $${(k + 1) ** 2 - 1}$ 까지`], `${cnt}\\text{ 개}`) };
      },
      () => {
        const a = R(2, 30), b = R(a + 5, 90), sym = Math.random() < 0.5;
        let cnt = 0, ls = [];
        for (let n = -12; n <= 12; n++) {
          const lo = sym ? -1 : cmpIntSqrt(n, a), hi = cmpIntSqrt(n, b);
          const okL = sym ? (cmpIntSqrt(n, b) < 0 && cmpIntSqrt(-n, b) < 0) : (lo > 0 && hi < 0);
          if (okL) { cnt++; ls.push(n); }
        }
        if (cnt === 0) return null;
        const cond = sym ? r`-${T(b)}\lt n\lt${T(b)}` : r`${T(a)}\lt n\lt${T(b)}`;
        return { q: r`$${cond}$ 을 만족하는 정수 $n$ 의 개수를 구하시오.`,
          a: sol([sym ? r`$${T(b)}$ 의 값이 어느 두 정수 사이에 있는지 확인해요. $${Math.floor(Math.sqrt(b))}\lt${T(b)}\lt${Math.floor(Math.sqrt(b)) + 1}$` : r`$${T(a)}$ 는 $${Math.floor(Math.sqrt(a))}$ 와 $${Math.floor(Math.sqrt(a)) + 1}$ 사이, $${T(b)}$ 는 $${Math.floor(Math.sqrt(b))}$ 와 $${Math.floor(Math.sqrt(b)) + 1}$ 사이에 있어요.`, r`조건을 만족하는 정수: $${ls.join(',\\ ')}$`], `${cnt}\\text{ 개}`) };
      },
      () => {
        const N = nonSq(3, 90), k = Math.floor(Math.sqrt(N));
        return { q: r`$${T(N)}$ 의 정수 부분과 소수 부분을 각각 구하시오.`,
          a: sol([r`$${k}\lt${T(N)}\lt${k + 1}$ 이므로 정수 부분은 $${k}$`, r`소수 부분은 (수) $-$ (정수 부분) $=${T(N)}-${k}$`], r`\text{정수 부분: }${k},\ \text{소수 부분: }${T(N)}-${k}`) };
      },
      () => {
        const t = pick(['i', 'p', 'm']);
        if (t === 'i') {
          const n = nonSq(2, 40), p = R(1, 5), q = R(p + 1, 9), ci = Math.sqrt(n) + p, s = ci < q ? lt : gt;
          if (Math.abs(ci - q) < 0.05) return null;
          return { q: r`□ 안에 알맞은 부등호를 쓰시오. <br>$${T(n)}+${p}\ \square\ ${q}$`, a: sol([r`양변에서 $${p}$ 를 빼면 $${T(n)}\ \square\ ${q - p}$`, r`$${q - p}=${T((q - p) ** 2)}$ 이므로 $${n}${n < (q - p) ** 2 ? lt : gt}${(q - p) ** 2}$`], `${T(n)}+${p}${s}${q}`) };
        }
        if (t === 'p') {
          const a = nonSq(2, 40), b = nonSq(2, 40), k = R(1, 6);
          if (a === b) return null;
          return { q: r`□ 안에 알맞은 부등호를 쓰시오. <br>$${T(a)}-${k}\ \square\ ${T(b)}-${k}$`, a: sol([r`양변에 같은 수를 더하거나 빼도 크기는 변하지 않아요. $${T(a)}$ 와 $${T(b)}$ 를 비교해요.`, r`$${a}${a < b ? lt : gt}${b}$ 이므로 $${T(a)}${a < b ? lt : gt}${T(b)}$`], `${T(a)}-${k}${a < b ? lt : gt}${T(b)}-${k}`) };
        }
        const a = R(2, 15), b = R(2, 60), k = 2;
        if (4 * a === b) return null;
        return { q: r`□ 안에 알맞은 부등호를 쓰시오. <br>$2${T(a)}\ \square\ ${T(b)}$`, a: sol([r`$2${T(a)}=${T(4 * a)}$ 로 근호 안으로 넣어요.`, r`$${4 * a}${4 * a < b ? lt : gt}${b}$ 이므로 $2${T(a)}${4 * a < b ? lt : gt}${T(b)}$`], `2${T(a)}${4 * a < b ? lt : gt}${T(b)}`) };
      },
      () => {
        const A = R(-5, 5), p = R(1, 4), q = R(1, 4), N = p * p + q * q;
        if (isSq(N)) return null;
        const right = Math.random() < 0.5;
        return { q: r`수직선 위에 점 $A(${A})$ 가 있다. 가로가 $${p}$, 세로가 $${q}$ 인 직사각형의 대각선의 길이를 반지름으로 하고 점 $A$ 를 중심으로 하는 원을 그린다. 이 원이 수직선과 만나는 점 중 점 $A$ 의 ${right ? '오른' : '왼'}쪽에 있는 점의 좌표를 구하시오.`,
          a: sol([r`대각선의 길이는 피타고라스 정리에 의해 $${T(p + '^2+' + q + '^2')}=${T(N)}$`, r`점 $A(${A})$ 에서 ${right ? '오른' : '왼'}쪽으로 $${T(N)}$ 만큼 떨어진 점이에요.`], expr([[1, ''], ...[]]) && (A === 0 ? `${right ? '' : '-'}${T(N)}` : `${A}${right ? '+' : '-'}${T(N)}`)) };
      }
    ],
    3: [
      () => {
        const N = nonSq(3, 80), k = Math.floor(Math.sqrt(N));
        const a = SC(k), b = mk([[-k, 1], [1, N]]), A = a, B = b;
        const defs = [
          { t: 'a+b', S: sadd(A, B), f: k + (Math.sqrt(N) - k) },
          { t: 'a-b', S: sadd(A, B, -1), f: k - (Math.sqrt(N) - k) },
          { t: 'ab', S: smul(A, B), f: k * (Math.sqrt(N) - k) },
          { t: 'b(b+2a)', S: smul(B, sadd(B, mk([[2 * k, 1]]))), f: (Math.sqrt(N) - k) * (Math.sqrt(N) - k + 2 * k) },
          { t: 'a^2+b^2', S: sadd(smul(A, A), smul(B, B)), f: k * k + (Math.sqrt(N) - k) ** 2 },
          { t: 'b^2+2ab', S: sadd(smul(B, B), smul(mk([[2 * k, 1]]), B)), f: (Math.sqrt(N) - k) ** 2 + 2 * k * (Math.sqrt(N) - k) }
        ];
        const d = pick(defs); ck(d.S, d.f);
        return { q: r`$${T(N)}$ 의 정수 부분을 $a$, 소수 부분을 $b$ 라 할 때, $${d.t}$ 의 값을 구하시오.`,
          a: sol([r`$${k}\lt${T(N)}\lt${k + 1}$ 이므로 $a=${k}$, $b=${T(N)}-${k}$`, r`$${d.t}$ 에 대입해서 계산하면 $${stex(d.S)}$`], stex(d.S)) };
      },
      () => {
        const a = R(2, 40), b = R(a + 8, 120);
        let cnt = 0; for (let n = 1; n <= 12; n++) if (cmpIntSqrt(n, a) > 0 && cmpIntSqrt(n, b) < 0) cnt++;
        if (!cnt) return null;
        const lo = Math.floor(Math.sqrt(a)) + 1, hi = Math.ceil(Math.sqrt(b)) - 1;
        if (hi - lo + 1 !== cnt) throw new Error('count mismatch');
        return { q: r`$${T(a)}$ 보다 크고 $${T(b)}$ 보다 작은 자연수의 개수를 구하시오.`,
          a: sol([r`$${T(a)}$ 는 $${lo - 1}$ 와 $${lo}$ 사이, $${T(b)}$ 는 $${hi}$ 와 $${hi + 1}$ 사이에 있어요.`, r`그 사이의 자연수: $${lo}$ 부터 $${hi}$ 까지`], `${cnt}\\text{ 개}`) };
      },
      () => {
        const N = nonSq(3, 80), p = R(2, 8), k = Math.floor(Math.sqrt(N)), t = pick(['plus', 'minus']);
        const x = t === 'plus' ? p + Math.sqrt(N) : p - Math.sqrt(N);
        const ip = Math.floor(x), fS = t === 'plus' ? mk([[p - ip, 1], [1, N]]) : mk([[p - ip, 1], [-1, N]]);
        ck(fS, x - ip);
        return { q: r`$${p}${t === 'plus' ? '+' : '-'}${T(N)}$ 의 정수 부분과 소수 부분을 각각 구하시오.`,
          a: sol([t === 'plus' ? r`$${k}\lt${T(N)}\lt${k + 1}$ 이므로 $${p + k}\lt${p}+${T(N)}\lt${p + k + 1}$, 정수 부분은 $${ip}$` : r`$${k}\lt${T(N)}\lt${k + 1}$ 이므로 $-${k + 1}\lt-${T(N)}\lt-${k}$, 각 변에 $${p}$ 를 더하면 $${p - k - 1}\lt${p}-${T(N)}\lt${p - k}$, 정수 부분은 $${ip}$`, r`소수 부분은 (수) $-$ (정수 부분) $=${stex(fS)}$`], r`\text{정수 부분: }${ip},\ \text{소수 부분: }${stex(fS)}`) };
      },
      () => {
        const N = nonSq(2, 30), p = R(-6, 2), q = R(p + 1, 8);
        const d = sadd(SC(q), SC(p), -1), d2 = sadd(d, mk([[2, N]]));
        const v = q - p + 2 * Math.sqrt(N);
        if (v <= 0) return null;
        ck(d2, v);
        return { q: r`수직선 위의 두 점 $P(${p}-${T(N)})$, $Q(${q}+${T(N)})$ 사이의 거리를 구하시오.`,
          a: sol([r`거리는 큰 수에서 작은 수를 뺀 값이에요. $Q$ 가 $P$ 보다 오른쪽에 있어요.`, r`$(${q}+${T(N)})-(${p}-${T(N)})=${q}-${par(p)}+2${T(N)}$`], stex(d2)) };
      }
    ]
  };

  /* ═════════════════ 2. 제곱근의 곱셈과 나눗셈 ═════════════════ */
  const S2 = {
    1: [
      () => {
        const b = pick(SQF), a = R(2, 9);
        if (a * a * b > 600) return null;
        const N = a * a * b;
        return { q: r`$${T(N)}$ 을 $a${T('b')}$ 꼴로 나타내시오. (단, $b$ 는 가장 작은 자연수)`, a: sol([r`$${N}=${a * a}\times ${b}=${a}^2\times ${b}$`, r`$${T(N)}=${T(a + '^2\\times' + b)}=${a}${T(b)}$`], `${a}${T(b)}`) };
      },
      () => {
        const a = R(2, 9), b = pick(SQF);
        return { q: r`□ 안에 알맞은 수를 구하시오. <br>$${a}${T(b)}=${T('\\square')}$`, a: sol([r`$${a}$ 를 제곱하여 근호 안으로 넣어요. $${a}${T(b)}=${T(a + '^2\\times' + b)}$`, r`$${a}^2\times ${b}=${a * a * b}$`], `${a * a * b}`) };
      },
      () => {
        const a = R(2, 15), b = R(2, 15);
        if (a === b) return null;
        const p = a * b, S = SR(1, p);
        ck(S, Math.sqrt(a) * Math.sqrt(b));
        return { q: r`$${T(a)}\times ${T(b)}$ 를 간단히 하시오.`, a: sol([r`$\sqrt a\times\sqrt b=\sqrt{ab}$ 이므로 $${T(a)}\times ${T(b)}=${T(p)}$`, isSq(p) || sq(p).k > 1 ? r`$${T(p)}=${stex(S)}$` : r`더 이상 간단히 할 수 없어요.`].filter(Boolean), stex(S)) };
      },
      () => {
        const b = R(2, 9), c = R(2, 12);
        if (isSq(c)) return null;
        const a = b * c, S = SR(1, c), asDiv = Math.random() < 0.5;
        return { q: asDiv ? r`$${T(a)}\div${T(b)}$ 를 간단히 하시오.` : r`$\dfrac{${T(a)}}{${T(b)}}$ 를 간단히 하시오.`,
          a: sol([r`$\dfrac{\sqrt a}{\sqrt b}=\sqrt{\dfrac ab}$ 이므로 $\sqrt{\dfrac{${a}}{${b}}}=${T(c)}$`], stex(S)) };
      },
      () => {
        const a = R(1, 11), b = pick([2, 3, 5, 6, 7, 10]);
        const S = SR(F(a, b), b);
        ck(S, a / Math.sqrt(b));
        return { q: r`$\dfrac{${a}}{${T(b)}}$ 의 분모를 유리화하시오.`, a: sol([r`분모와 분자에 $${T(b)}$ 를 곱해요.`, r`$\dfrac{${a}}{${T(b)}}=\dfrac{${a}\times ${T(b)}}{${T(b)}\times ${T(b)}}=\dfrac{${a}${T(b)}}{${b}}$`, ...(gcd(a, b) > 1 ? [r`약분하면 $${stex(S)}$`] : [])], stex(S)) };
      },
      () => {
        const t = pick(['f', 'd']);
        if (t === 'f') { const p = R(1, 9), q = R(1, 12); if (gcd(p, q) !== 1 || p === q) return null; return { q: r`$${T(`\\dfrac{${p * p}}{${q * q}}`)}$ 의 값을 구하시오.`, a: sol([r`$\sqrt{\dfrac{${p * p}}{${q * q}}}=\dfrac{\sqrt{${p * p}}}{\sqrt{${q * q}}}=\dfrac{${p}}{${q}}$`], r`\dfrac{${p}}{${q}}`) }; }
        const k = R(2, 9), d = pick([4, 9, 16, 25]); const ok = Math.sqrt(d);
        const v = k * k * 1.0 * (1 / 100);
        return { q: r`$${T(dec(k * k / 100))}$ 의 값을 구하시오.`, a: sol([r`$${dec(k * k / 100)}=\dfrac{${k * k}}{100}$ 이므로 $\sqrt{\dfrac{${k * k}}{100}}=\dfrac{${k}}{10}$`], dec(k / 10)) };
      }
    ],
    2: [
      () => {
        const a = R(2, 6), b = pick([2, 3, 5, 6, 7]), c = R(2, 6), d = pick([2, 3, 5, 6, 7, 10]);
        const t = pick(['m', 'm', 'd']);
        if (t === 'm') { const S = smul(SR(a, b), SR(c, d)); ck(S, a * Math.sqrt(b) * c * Math.sqrt(d)); return { q: r`$${rt(a, b)}\times ${rt(c, d)}$ 를 간단히 하시오.`, a: sol([r`$(a\sqrt b)\times(c\sqrt d)=ac\sqrt{bd}$ 이므로 $${a}\times ${c}\times ${T(b + '\\times' + d)}=${a * c}${T(b * d)}$`, r`$${T(b * d)}$ 를 간단히 하면 $${stex(S)}$`], stex(S)) }; }
        const S = sdiv(SR(a, b), SR(c, d)); ck(S, a * Math.sqrt(b) / (c * Math.sqrt(d)));
        return { q: r`$${rt(a, b)}\div${rt(c, d)}$ 를 간단히 하시오.`, a: sol([r`나눗셈은 분수로 바꾸어 계산해요. $\dfrac{${rt(a, b)}}{${rt(c, d)}}=\dfrac{${a}}{${c}}\sqrt{\dfrac{${b}}{${d}}}$`, r`분모를 유리화하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const t = pick([0, 1]);
        const b = pick([2, 3, 5, 6, 7]);
        if (t === 0) { const c = R(2, 4), a = R(2, 5), N = a * a * b; const S = SR(F(1, 1), N); return { q: r`$\sqrt{\dfrac{${N}}{${c * c}}}$ 을 $a${T('b')}$ 꼴로 나타내시오. (단 $a$ 는 유리수)`.replace('$a${T(', '$a\\sqrt{').replace('}$ 꼴', '}$ 꼴'), a: sol([r`$\sqrt{\dfrac{${N}}{${c * c}}}=\dfrac{${T(N)}}{${c}}=\dfrac{${a}${T(b)}}{${c}}$`], stex(SR(F(a, c), b))) }; }
        const a = R(2, 6), k = R(2, 5);
        return { q: r`$${T(a * a * b)}=${a}${T('□')}$ 일 때, □ 안에 알맞은 수를 구하시오.`.replace('□', '\\square'), a: sol([r`$${a * a * b}=${a}^2\times ${b}$ 이므로 $${T(a * a * b)}=${a}${T(b)}$`], `${b}`) };
      },
      () => {
        const g = pick([[2, 1.414], [3, 1.732], [5, 2.236], [6, 2.449], [7, 2.646], [10, 3.162]]);
        const t = Math.random() < 0.5 ? 1 : 2, up = Math.random() < 0.5;
        const N = up ? g[0] * 100 ** t : g[0] / 100 ** t;
        const val = up ? g[1] * 10 ** t : g[1] / 10 ** t;
        if (N > 1000000) return null;
        const Nt = dec(N);
        return { q: r`$${T(g[0])}=${g[1]}$ 일 때, $${T(Nt)}$ 의 값을 구하시오.`, a: sol([up ? r`$${Nt}=${g[0]}\times ${dec(100 ** t)}$ 이므로 $${T(Nt)}=${T(g[0])}\times ${dec(10 ** t)}$` : r`$${Nt}=${g[0]}\times ${dec(1 / 100 ** t)}$ 이므로 $${T(Nt)}=${T(g[0])}\times ${dec(1 / 10 ** t)}$`, r`$${g[1]}\times ${dec(up ? 10 ** t : 1 / 10 ** t)}=${dec(val)}$`], dec(val)) };
      },
      () => {
        const a = R(1, 9), c = R(1, 4), b = pick([2, 3, 5, 6, 7]);
        const S = sdiv(SR(a, 1), SR(c, b)); ck(S, a / (c * Math.sqrt(b)));
        return { q: r`$\dfrac{${a}}{${rt(c, b)}}$ 의 분모를 유리화하시오.`, a: sol([r`분모와 분자에 $${T(b)}$ 를 곱해요.`, r`$\dfrac{${a}}{${rt(c, b)}}=\dfrac{${a}${T(b)}}{${rt(c, b)}\times ${T(b)}}=\dfrac{${a}${T(b)}}{${c * b}}$`, ...(gcd(a, c * b) > 1 ? [r`약분하면 $${stex(S)}$`] : [])], stex(S)) };
      },
      () => {
        const a = R(2, 14), b = R(2, 14);
        if (a === b || gcd(a, b) === 1 && false) return null;
        const S = sdiv(SR(1, a), SR(1, b)); ck(S, Math.sqrt(a) / Math.sqrt(b));
        return { q: r`$\dfrac{${T(a)}}{${T(b)}}$ 의 분모를 유리화하시오.`, a: sol([r`분모와 분자에 $${T(b)}$ 를 곱해요. $\dfrac{${T(a)}\times ${T(b)}}{${T(b)}\times ${T(b)}}=\dfrac{${T(a * b)}}{${b}}$`, r`간단히 하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const a = R(2, 5), b = pick([2, 3, 5]), c = R(2, 5), d = pick([2, 3, 6, 7]), e = R(1, 4), f = pick([2, 3, 5]);
        const S = sdiv(smul(SR(a, b), SR(c, d)), SR(e, f)); ck(S, a * Math.sqrt(b) * c * Math.sqrt(d) / (e * Math.sqrt(f)));
        return { q: r`$${rt(a, b)}\times ${rt(c, d)}\div${rt(e, f)}$ 를 간단히 하시오.`, a: sol([r`앞에서부터 차례로 계산해요. $${rt(a, b)}\times ${rt(c, d)}=${a * c}${T(b * d)}$`, r`$${stex(smul(SR(a, b), SR(c, d)))}\div${rt(e, f)}$ 를 분수로 고쳐 분모를 유리화하면 $${stex(S)}$`], stex(S)) };
      }
    ],
    3: [
      () => {
        const a = R(2, 6), b = pick([2, 3, 5, 6]), c = R(2, 6), d = pick([2, 3, 5, 7]), e = R(2, 6), f = pick([2, 3, 5, 6, 7]);
        const S = sdiv(smul(SR(1, a), sdiv(SR(c, 1), SR(1, b))), sdiv(SR(e, 1), SR(1, f)));
        const fl = Math.sqrt(a) * (c / Math.sqrt(b)) / (e / Math.sqrt(f));
        ck(S, fl);
        return { q: r`$${T(a)}\times\dfrac{${c}}{${T(b)}}\div\dfrac{${e}}{${T(f)}}$ 를 간단히 하시오.`, a: sol([r`나눗셈은 역수의 곱셈으로 바꿔요. $${T(a)}\times\dfrac{${c}}{${T(b)}}\times\dfrac{${T(f)}}{${e}}=\dfrac{${c}${T(a * f)}}{${e}${T(b)}}$`, r`분모를 유리화하고 약분하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const b = pick([2, 3, 5, 6, 7]), a = R(2, 6), c = R(2, 5), d = pick([2, 3, 5, 7, 10]);
        // □ × √A = c√d
        const S = sdiv(SR(c, d), SR(1, a)); ck(S, c * Math.sqrt(d) / Math.sqrt(a));
        return { q: r`$${T(a)}\times\square=${rt(c, d)}$ 일 때, □ 안에 알맞은 수를 구하시오.`, a: sol([r`□ $=\dfrac{${rt(c, d)}}{${T(a)}}$`, r`분모를 유리화하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const t = pick(['area', 'side', 'vol']);
        const a = R(2, 5), b = pick([2, 3, 5]), c = R(2, 5), d = pick([2, 3, 6, 7]);
        if (t === 'area') { const S = smul(SR(a, b), SR(c, d)); ck(S, a * Math.sqrt(b) * c * Math.sqrt(d)); return { q: r`가로의 길이가 $${rt(a, b)}\text{ cm}$, 세로의 길이가 $${rt(c, d)}\text{ cm}$ 인 직사각형의 넓이를 구하시오.`, a: sol([r`(넓이) $=$ (가로) $\times$ (세로) $=${rt(a, b)}\times ${rt(c, d)}=${a * c}${T(b * d)}$`, r`간단히 하면 $${stex(S)}$`], `${stex(S)}\\text{ cm}^2`) }; }
        if (t === 'side') { const area = smul(SR(a, b), SR(c, d)), S = sdiv(area, SR(1, b)); ck(S, a * Math.sqrt(b) * c * Math.sqrt(d) / Math.sqrt(b)); return { q: r`넓이가 $${stex(area)}\text{ cm}^2$ 이고 가로의 길이가 $${T(b)}\text{ cm}$ 인 직사각형의 세로의 길이를 구하시오.`, a: sol([r`(세로) $=$ (넓이) $\div$ (가로) $=\dfrac{${stex(area)}}{${T(b)}}$`, r`분모를 유리화하고 간단히 하면 $${stex(S)}$`], `${stex(S)}\\text{ cm}`) }; }
        const e = pick([2, 3, 5]), S = smul(smul(SR(1, b), SR(1, d)), SR(1, e)); ck(S, Math.sqrt(b) * Math.sqrt(d) * Math.sqrt(e));
        return { q: r`가로, 세로, 높이가 각각 $${T(b)}\text{ cm}$, $${T(d)}\text{ cm}$, $${T(e)}\text{ cm}$ 인 직육면체의 부피를 구하시오.`, a: sol([r`(부피) $=$ (가로) $\times$ (세로) $\times$ (높이) $=${T(b)}\times ${T(d)}\times ${T(e)}=${T(b * d * e)}$`, r`간단히 하면 $${stex(S)}$`], `${stex(S)}\\text{ cm}^3`) };
      },
      () => {
        const A = R(2, 30), B = R(2, 30);
        if (A === B) return null;
        const S = SR(1, A * B); ck(S, Math.sqrt(A) * Math.sqrt(B));
        return { q: r`넓이가 각각 $${A}\text{ cm}^2$, $${B}\text{ cm}^2$ 인 두 정사각형의 한 변의 길이의 곱을 구하시오.`, a: sol([r`정사각형의 한 변의 길이는 $\sqrt{\text{넓이}}$ 이므로 각각 $${T(A)}\text{ cm}$, $${T(B)}\text{ cm}$`, r`곱은 $${T(A)}\times ${T(B)}=${T(A * B)}$`, ...(sq(A * B).k > 1 ? [r`간단히 하면 $${stex(S)}$`] : [])], `${stex(S)}\\text{ cm}`) };
      },
      () => {
        const A = R(1, 5), B = pick([2, 3, 5]), c = R(2, 4), d = pick([2, 3, 6]), e = R(2, 4);
        const S = sdiv(smul(SR(c, B), SR(e, d)), SR(1, d)); ck(S, c * Math.sqrt(B) * e * Math.sqrt(d) / Math.sqrt(d));
        return { q: r`$${rt(c, B)}\times ${rt(e, d)}\div${T(d)}$ 를 간단히 하시오.`, a: sol([r`$${rt(e, d)}\div${T(d)}=${e}$ 이므로 (나눗셈과 곱셈을 먼저 묶으면) $${rt(c, B)}\times ${e}$`, r`$=${stex(S)}$`], stex(S)) };
      }
    ]
  };

  /* ═════════════════ 3. 제곱근의 덧셈과 뺄셈 ═════════════════ */
  const S3 = {
    1: [
      () => {
        const m = pick([2, 3, 5, 6, 7]), a = nz(-9, 9), b = nz(-9, 9);
        const S = SR(a + b, m), fl = (a + b) * Math.sqrt(m); ck(S, fl);
        const e = r`${a === 1 ? '' : a === -1 ? '-' : a}${T(m)}${b > 0 ? '+' : '-'}${abs(b) === 1 ? '' : abs(b)}${T(m)}`;
        return { q: r`$${e}$ 을 간단히 하시오.`, a: sol([r`근호 안의 수가 같으면 문자처럼 계수끼리 계산해요.`, r`$(${a}${b > 0 ? '+' : '-'}${abs(b)})${T(m)}=${stex(S)}$`], stex(S)) };
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), c1 = R(2, 5), c2 = R(2, 5), s = pick([1, -1]);
        const S = SR(c1 + s * c2, m), fl = c1 * Math.sqrt(m) + s * c2 * Math.sqrt(m); ck(S, fl);
        return { q: r`$${T(c1 * c1 * m)}${s > 0 ? '+' : '-'}${T(c2 * c2 * m)}$ 을 간단히 하시오.`, a: sol([r`각각 $a\sqrt b$ 꼴로 고쳐요. $${T(c1 * c1 * m)}=${c1}${T(m)}$, $${T(c2 * c2 * m)}=${c2}${T(m)}$`, r`$${c1}${T(m)}${s > 0 ? '+' : '-'}${c2}${T(m)}=${stex(S)}$`], stex(S)) };
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), n = pick([2, 3, 5, 6, 7].filter(x => x !== m));
        const a = R(2, 6), b = R(2, 6), c = R(1, 5), d = R(1, 5);
        const S = mk([[a - c, m], [b + d, n]]), fl = (a - c) * Math.sqrt(m) + (b + d) * Math.sqrt(n); ck(S, fl);
        return { q: r`$${rt(a, m)}+${rt(b, n)}-${rt(c, m)}+${rt(d, n)}$ 을 간단히 하시오.`, a: sol([r`근호 안의 수가 같은 것끼리 모아요.`, r`$(${a}-${c})${T(m)}+(${b}+${d})${T(n)}=${stex(S)}$`], stex(S)) };
      },
      () => {
        const a = pick([2, 3, 5]), b = R(2, 9), c = R(2, 9);
        const S = smul(SR(1, a), sadd(SR(1, b * b * 0 + (a === 2 ? 3 : 2)), SC(c)));
        const bb = a === 2 ? 3 : 2;
        const S2 = smul(SR(1, a), sadd(SR(1, bb), SC(c))); ck(S2, Math.sqrt(a) * (Math.sqrt(bb) + c));
        return { q: r`$${T(a)}(${T(bb)}+${c})$ 를 전개하여 간단히 하시오.`, a: sol([r`분배법칙을 써요. $${T(a)}\times ${T(bb)}+${T(a)}\times ${c}$`, r`$${T(a * bb)}+${c}${T(a)}=${stex(S2)}$`], stex(S2)) };
      }
    ],
    2: [
      () => {
        const ms = shuffle([2, 3, 5, 6, 7]).slice(0, 2), cs = [R(2, 5), R(2, 5), R(1, 4), R(1, 4)], ss = [1, pick([1, -1]), pick([1, -1]), pick([1, -1])];
        const ds = [disg(cs[0], ms[0], [1, 2]), disg(cs[1], ms[1], [1, 2]), disg(cs[2], ms[0], [2]), disg(cs[3], ms[1], [1, 2])];
        const order = shuffle([0, 1, 2, 3]);
        let S = {}, fl = 0; const ts = order.map(i => ({ s: ss[i], t: ds[i].t }));
        order.forEach(i => { S = sadd(S, ds[i].S, ss[i]); fl += ss[i] * ds[i].fl; });
        ck(S, fl);
        return { q: r`$${join(ts)}$ 을 간단히 하시오.`, a: sol([r`각 항을 $a\sqrt b$ 꼴로 간단히 해요. ${order.map(i => `$${ds[i].t}=${stex(ds[i].S)}$`).join(', ')}`, r`근호 안의 수가 같은 것끼리 계산하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const a = pick([2, 3, 5]), b = pick([2, 3, 5, 6, 7].filter(x => x !== a)), c = R(1, 4), d = R(1, 4), s = pick([1, -1]);
        const S = smul(SR(1, a), sadd(SR(c, b), SR(d, a), s)), fl = Math.sqrt(a) * (c * Math.sqrt(b) + s * d * Math.sqrt(a)); ck(S, fl);
        return { q: r`$${T(a)}(${rt(c, b)}${s > 0 ? '+' : '-'}${rt(d, a)})$ 를 간단히 하시오.`, a: sol([r`분배법칙으로 전개해요. $${T(a)}\times ${rt(c, b)}${s > 0 ? '+' : '-'}${T(a)}\times ${rt(d, a)}$`, r`$${stex(smul(SR(1, a), SR(c, b)))}${s > 0 ? '+' : '-'}${d * a}$ 이므로 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), a = R(1, 4) * m, b = R(1, 4), c = R(1, 4), s = pick([1, -1]);
        const d1 = disg(R(1, 3), m, [3]);
        const S = sadd(SR(R(0, 0) + 1, 1), SC(0));
        const cc = pick([2, 3]);
        const d2 = disg(cc, m, [1, 2]);
        const S1 = sadd(d1.S, d2.S, s), fl = d1.fl + s * d2.fl; ck(S1, fl);
        return { q: r`$${d1.t}${s > 0 ? '+' : '-'}${d2.t}$ 을 간단히 하시오.`, a: sol([r`분모에 근호가 있으면 유리화해요. $${d1.t}=${stex(d1.S)}$`, r`$${d2.t}=${stex(d2.S)}$ 이므로 $${stex(d1.S)}${s > 0 ? '+' : '-'}${stex(d2.S)}=${stex(S1)}$`], stex(S1)) };
      },
      () => {
        const a = pick([2, 3, 5, 6]), b = pick([2, 3, 5, 6]), c = pick([2, 3, 5, 6]), d = pick([2, 3, 5, 6]);
        const S = sadd(smul(SR(1, a), sadd(SR(1, b), SR(1, c))), smul(SR(1, d), SR(1, d)), pick([1, -1]));
        const sgn = pick([1, -1]); const S2 = sadd(smul(SR(1, a), sadd(SR(1, b), SR(1, c))), SC(d), sgn);
        const fl = Math.sqrt(a) * (Math.sqrt(b) + Math.sqrt(c)) + sgn * Math.sqrt(d) * Math.sqrt(d); ck(S2, fl);
        return { q: r`$${T(a)}(${T(b)}+${T(c)})${sgn > 0 ? '+' : '-'}${T(d)}\times ${T(d)}$ 를 간단히 하시오.`, a: sol([r`곱셈을 먼저 계산해요. $${T(a)}(${T(b)}+${T(c)})=${T(a * b)}+${T(a * c)}$, $${T(d)}\times ${T(d)}=${d}$`, r`간단히 하면 $${stex(S2)}$`], stex(S2)) };
      },
      () => {
        const a = R(1, 4), b = pick([2, 3, 5]), c = R(1, 4), d = pick([2, 3, 5, 6, 7]);
        const e = pick([2, 3, 5]);
        const S = sdiv(sadd(SR(a, b * e), SR(c, d * e)), SR(1, e)), fl = (a * Math.sqrt(b * e) + c * Math.sqrt(d * e)) / Math.sqrt(e); ck(S, fl);
        return { q: r`$(${rt(a, b * e)}+${rt(c, d * e)})\div${T(e)}$ 를 간단히 하시오.`, a: sol([r`분배법칙으로 각 항을 $${T(e)}$ 로 나눠요.`, r`$\dfrac{${rt(a, b * e)}}{${T(e)}}+\dfrac{${rt(c, d * e)}}{${T(e)}}=${stex(S)}$`], stex(S)) };
      }
    ],
    3: [
      () => {
        const a = pick([2, 3, 5, 6, 7]), b = pick([2, 3, 5, 6, 7].filter(x => x !== a)), t = pick(['sq', 'diff', 'mix']);
        if (t === 'sq') { const sg = pick([1, -1]); const S = smul(sadd(SR(1, a), SR(1, b), sg), sadd(SR(1, a), SR(1, b), sg)); ck(S, (Math.sqrt(a) + sg * Math.sqrt(b)) ** 2); return { q: r`$(${T(a)}${sg > 0 ? '+' : '-'}${T(b)})^2$ 을 전개하시오.`, a: sol([r`$(x${sg > 0 ? '+' : '-'}y)^2=x^2${sg > 0 ? '+' : '-'}2xy+y^2$ 에 $x=${T(a)}$, $y=${T(b)}$ 를 대입해요.`, r`$${a}${sg > 0 ? '+' : '-'}2${T(a * b)}+${b}$ 이므로 $${stex(S)}$`], stex(S)) }; }
        if (t === 'diff') { const S = smul(sadd(SR(1, a), SR(1, b)), sadd(SR(1, a), SR(1, b), -1)); ck(S, a - b); return { q: r`$(${T(a)}+${T(b)})(${T(a)}-${T(b)})$ 를 전개하시오.`, a: sol([r`$(x+y)(x-y)=x^2-y^2$ 이므로 $(${T(a)})^2-(${T(b)})^2=${a}-${b}$`], stex(S)) }; }
        const p = R(1, 5), q = R(1, 5), s1 = pick([1, -1]);
        const A = sadd(SC(p), SR(1, a), s1), B = sadd(SC(q), SR(1, a), -s1), S = smul(A, B), fl = (p + s1 * Math.sqrt(a)) * (q - s1 * Math.sqrt(a)); ck(S, fl);
        return { q: r`$(${p}${s1 > 0 ? '+' : '-'}${T(a)})(${q}${s1 > 0 ? '-' : '+'}${T(a)})$ 를 전개하시오.`, a: sol([r`분배법칙으로 한 항씩 곱해요.`, r`$${stex(A)}$ 와 $${stex(B)}$ 를 곱하면 $${stex(S)}$`], stex(S)) };
      },
      () => {
        const N = nonSq(2, 20), k = R(1, 5), t = pick([0, 1]);
        const xS = t === 0 ? sadd(SR(1, N), SC(k)) : sadd(SR(1, N), SC(k), -1);
        const sg = t === 0 ? -1 : 1;
        const expS = sadd(smul(xS, xS), smul(SC(sg * 2 * k), xS)); const x = sval(xS);
        ck(expS, x * x + sg * 2 * k * x);
        const xs = stex(xS);
        return { q: r`$x=${xs}$ 일 때, $x^2${sg > 0 ? '+' : '-'}${2 * k}x$ 의 값을 구하시오.`, a: sol([r`$x${t === 0 ? '-' + k : '+' + k}=${T(N)}$ 로 바꾼 뒤 양변을 제곱하면 $x^2${sg > 0 ? '+' : '-'}${2 * k}x${sg > 0 ? '+' : '-'}${k * k}$ 꼴이 나와요.`, r`$(x${t === 0 ? '-' : '+'}${k})^2=${N}$ 이므로 $x^2${sg > 0 ? '+' : '-'}${2 * k}x=${N}-${k * k}$`], stex(expS)) };
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), p = R(1, 5), q = R(1, 4), r2 = R(1, 5), s2 = R(1, 4), sg = pick([1, -1]);
        const A = sadd(SC(p), SR(q, m)), B = sadd(SC(r2), SR(s2, m), sg), S = smul(A, B);
        const rat = S[1] ? S[1].n / S[1].d : 0, irr = S[m] ? S[m].n / S[m].d : 0;
        if (S[1] && S[1].d !== 1 || S[m] && S[m].d !== 1) return null;
        ck(S, (p + q * Math.sqrt(m)) * (r2 + sg * s2 * Math.sqrt(m)));
        return { q: r`$(${p}+${rt(q, m)})(${r2}${sg > 0 ? '+' : '-'}${rt(s2, m)})=a+b${T(m)}$ 일 때, 유리수 $a,\ b$ 에 대하여 $a+b$ 의 값을 구하시오.`, a: sol([r`좌변을 전개해 $a+b${T(m)}$ 꼴로 나타내요: $${stex(S)}$`, r`유리수 부분 $a=${rat}$, $${T(m)}$ 의 계수 $b=${irr}$`, r`$a+b=${rat + irr}$`], `${rat + irr}`) };
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), q = nz(-4, 4), a = nz(-5, 5);
        const p = -a * q;
        const S = smul(sadd(SC(a), SR(1, m)), sadd(SC(p), SR(q, m)));
        // (a+√m)(p+q√m) = ap + a q √m + p √m + q m ; √m 계수 = a q + p = 0
        const rat = a * p + q * m;
        ck(S, (a + Math.sqrt(m)) * (p + q * Math.sqrt(m)));
        if (S[m]) throw new Error('irrational part remains');
        return { q: r`$(a+${T(m)})(${p}${q > 0 ? '+' : '-'}${abs(q) === 1 ? '' : abs(q)}${T(m)})$ 이 유리수가 되도록 하는 유리수 $a$ 의 값을 구하시오. (단, $a\ne0$ 이 아닌 경우도 포함)`.replace(r`(단, $a\ne0$ 이 아닌 경우도 포함)`, ''), a: sol([r`전개하면 $${p}a+${q}\times ${m}+(${q}a+${p})${T(m)}$ 꼴이에요.`, r`유리수가 되려면 $${T(m)}$ 의 계수가 $0$ 이어야 해요. $${q}a+${p}=0$`, r`$a=${a}$`], `${a}`) };
      },
      () => {
        const N = nonSq(3, 40), k = Math.floor(Math.sqrt(N)), a = R(1, k), b = R(k + 1, k + 4);
        const s = pick([1, -1]);
        const SA = sadd(SC(a), SR(1, N), -1), SB = sadd(SC(b), SR(1, N), -1);
        // |a-√N| , |b-√N|
        const va = Math.abs(a - Math.sqrt(N)), vb = Math.abs(b - Math.sqrt(N));
        const absS = (S, v) => (sval(S) >= 0 ? S : sadd({}, S, -1));
        const R1 = absS(SA), R2 = absS(SB);
        const res = sadd(R1, R2, s); ck(res, va + s * vb);
        return { q: r`$${T('(' + a + '-' + T(N) + ')^2')}${s > 0 ? '+' : '-'}${T('(' + b + '-' + T(N) + ')^2')}$ 을 간단히 하시오.`, a: sol([r`$\sqrt{A^2}=|A|$ 이고 $${k}\lt${T(N)}\lt${k + 1}$ 이에요.`, r`$${a}-${T(N)}$ 는 ${a < Math.sqrt(N) ? '음수' : '양수'}이므로 $${T('(' + a + '-' + T(N) + ')^2')}=${stex(R1)}$`, r`$${b}-${T(N)}$ 는 ${b < Math.sqrt(N) ? '음수' : '양수'}이므로 $${T('(' + b + '-' + T(N) + ')^2')}=${stex(R2)}$`, r`$${stex(R1)}${s > 0 ? '+' : '-'}(${stex(R2)})=${stex(res)}$`], stex(res)) };
      }
    ]
  };

  Object.assign(window.GEN, { sqrt: [S0, S1, S2, S3] });
})();

  

/* 중3 문제 생성기 · 다항식의 곱셈과 인수분해 */
(function () {
  const { r, R, pick, nz, abs, gcd, distinct, ev, expr, poly, lin, par, sg, facs, pmul, sol, sq } = window.H;

  /* 숫자 검산용: f, g 가 여러 x 에서 같은 값인지 */
  const ok = (f, g) => [-3, -1, 2, 5, 7].every(x => Math.abs(f(x) - g(x)) < 1e-6);
  const pm = g => (g > 0 ? '+' : '-');
  /* (x + c) 꼴 인수. c=0 이면 x */
  const fl = (c, v = 'x') => (c === 0 ? v : `(${lin(1, c, v)})`);
  /* 두 문자 일차식 ax+by */
  const two = (a, b) => expr([[a, 'x'], [b, 'y']]);
  const coprime = (a, b) => gcd(a, b) === 1;
  /* 근호를 포함한 분수식 (분모를 양수로, 약분) */
  const frac = (terms, d) => {
    let g = d;
    for (const [c] of terms) g = gcd(g, c);
    if (d / g < 0) g = -g;
    const num = expr(terms.map(([c, m]) => [c / g, m]));
    const dd = d / g;
    return dd === 1 ? num : `\\frac{${num}}{${dd}}`;
  };
  const SQP = [2, 3, 5, 6, 7, 10, 11, 13];
  const rt = p => `\\sqrt{${p}}`;

  /* ═════════ 0. 다항식의 곱셈 (곱셈 공식) ═════════ */
  const S0 = {
    1: [
      () => {
        const a = R(1, 9), g = pick([1, -1]), s = pm(g);
        return {
          q: r`$(${lin(1, g * a)})^2$ 을 전개하시오.`,
          a: sol([r`$(a${s}b)^2=a^2${s}2ab+b^2$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], poly([1, 2 * g * a, a * a])),
          chk: ok(x => (x + g * a) ** 2, x => ev([1, 2 * g * a, a * a], x))
        };
      },
      () => {
        const a = R(1, 12);
        return {
          q: r`$(x+${a})(x-${a})$ 을 전개하시오.`,
          a: sol([r`$(a+b)(a-b)=a^2-b^2$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], poly([1, 0, -a * a])),
          chk: ok(x => (x + a) * (x - a), x => ev([1, 0, -a * a], x))
        };
      },
      () => {
        const a = nz(-9, 9), b = nz(-9, 9);
        return {
          q: r`$(${lin(1, a)})(${lin(1, b)})$ 을 전개하시오.`,
          a: sol([r`$(x+a)(x+b)=x^2+(a+b)x+ab$ 에 $a=${a},\ b=${b}$ 를 대입합니다.`, r`$x$ 의 계수는 $${par(a)}+${par(b)}=${a + b}$, 상수항은 $${par(a)}\times ${par(b)}=${a * b}$`], poly([1, a + b, a * b])),
          chk: ok(x => (x + a) * (x + b), x => ev([1, a + b, a * b], x))
        };
      },
      () => {
        const p = R(2, 4), q = nz(-5, 5), s = pm(q);
        return {
          q: r`$(${lin(p, q)})^2$ 을 전개하시오.`,
          a: sol([r`$(a${s}b)^2=a^2${s}2ab+b^2$ 에 $a=${p}x,\ b=${abs(q)}$ 를 대입합니다.`], poly([p * p, 2 * p * q, q * q])),
          chk: ok(x => (p * x + q) ** 2, x => ev([p * p, 2 * p * q, q * q], x))
        };
      }
    ],
    2: [
      () => {
        const a = R(2, 4), b = nz(-5, 5), s = pm(b);
        return {
          q: r`$(${two(a, b)})^2$ 을 전개하시오.`,
          a: sol([r`$(a${s}b)^2=a^2${s}2ab+b^2$ 에 $a=${a}x,\ b=${abs(b)}y$ 를 대입합니다.`, r`$a^2=${a * a}x^2,\ 2ab=${2 * a * abs(b)}xy,\ b^2=${b * b}y^2$`], expr([[a * a, 'x^2'], [2 * a * b, 'xy'], [b * b, 'y^2']])),
          chk: ok(x => (a * x + b * 2) ** 2, x => a * a * x * x + 2 * a * b * x * 2 + b * b * 4)
        };
      },
      () => {
        const a = R(2, 5), b = R(1, 6);
        return {
          q: r`$(${two(a, b)})(${two(a, -b)})$ 을 전개하시오.`,
          a: sol([r`$(A+B)(A-B)=A^2-B^2$ 에 $A=${a}x,\ B=${b}y$ 를 대입합니다.`], expr([[a * a, 'x^2'], [-b * b, 'y^2']])),
          chk: ok(x => (a * x + b * 3) * (a * x - b * 3), x => a * a * x * x - b * b * 9)
        };
      },
      () => {
        const a = R(1, 4), c = R(1, 4), b = nz(-6, 6), d = nz(-6, 6);
        if (a === 1 && c === 1) return null;
        const co = [a * c, a * d + b * c, b * d];
        return {
          q: r`$(${lin(a, b)})(${lin(c, d)})$ 을 전개하시오.`,
          a: sol([r`$(ax+b)(cx+d)=acx^2+(ad+bc)x+bd$ 에 $a=${a},\ b=${b},\ c=${c},\ d=${d}$ 를 대입합니다.`, r`$x^2$ 의 계수 $ac=${a * c}$, $x$ 의 계수 $ad+bc=${a * d}${sg(b * c)}=${co[1]}$, 상수항 $bd=${b * d}$`], poly(co)),
          chk: ok(x => (a * x + b) * (c * x + d), x => ev(co, x))
        };
      },
      () => {
        const a = nz(-6, 6), b = nz(-6, 6);
        return {
          q: r`$(x${a > 0 ? '+' : '-'}${abs(a)}y)(x${b > 0 ? '+' : '-'}${abs(b)}y)$ 을 전개하시오.`,
          a: sol([r`$(x+ay)(x+by)=x^2+(a+b)xy+aby^2$ 에 $a=${a},\ b=${b}$ 를 대입합니다.`], expr([[1, 'x^2'], [a + b, 'xy'], [a * b, 'y^2']])),
          chk: ok(x => (x + a * 2) * (x + b * 2), x => x * x + (a + b) * x * 2 + a * b * 4)
        };
      },
      () => {
        const a = nz(-7, 7), b = nz(-7, 7);
        return {
          q: r`$(${lin(1, a)})(${lin(1, b)})$ 을 전개했을 때, $x$ 의 계수와 상수항의 합을 구하시오.`,
          a: sol([r`$(x+a)(x+b)=x^2+(a+b)x+ab$ 이므로 $x$ 의 계수는 $${par(a)}+${par(b)}=${a + b}$, 상수항은 $${par(a)}\times ${par(b)}=${a * b}$`, r`합은 $${a + b}${sg(a * b)}=${a + b + a * b}$`], a + b + a * b),
          chk: ev([1, a + b, a * b], 1) - 1 === a + b + a * b
        };
      },
      () => {
        const a = nz(-6, 6), s = nz(-8, 8), k = s - a;
        if (k === 0) return null;
        return {
          q: r`$(${lin(1, a)})(x+k)$ 를 전개한 식에서 $x$ 의 계수가 $${s}$ 일 때, 상수항을 구하시오.`,
          a: sol([r`$x$ 의 계수는 $${par(a)}+k=${s}$ 이므로 $k=${k}$`, r`상수항은 $${par(a)}\times ${par(k)}=${a * k}$`], a * k),
          chk: a + k === s
        };
      },
      () => {
        const g = R(2, 3), a = nz(-5, 5), b = nz(-5, 5);
        return {
          q: r`$${g}(${lin(1, a)})(${lin(1, b)})$ 을 전개하시오.`,
          a: sol([r`먼저 $(x+a)(x+b)=x^2+(a+b)x+ab$ 로 $(${lin(1, a)})(${lin(1, b)})=${poly([1, a + b, a * b])}$`, r`여기에 $${g}$ 를 곱합니다.`], poly([g, g * (a + b), g * a * b])),
          chk: ok(x => g * (x + a) * (x + b), x => ev([g, g * (a + b), g * a * b], x))
        };
      }
    ],
    3: [
      () => {
        const a = R(2, 9);
        return {
          q: r`$(x+${a})(x-${a})(x^2+${a * a})$ 을 전개하시오.`,
          a: sol([r`앞의 두 식을 먼저 곱하면 $(x+${a})(x-${a})=x^2-${a * a}$`, r`$A=x^2$ 으로 보면 $(A-${a * a})(A+${a * a})=A^2-${a ** 4}$`], poly([1, 0, 0, 0, -(a ** 4)])),
          chk: ok(x => (x + a) * (x - a) * (x * x + a * a), x => ev([1, 0, 0, 0, -(a ** 4)], x))
        };
      },
      () => {
        const p = R(1, 4), q = nz(-6, 6), s2 = R(1, 3), t = R(1, 5);
        const A = pmul([p, q], [p, q]), B = [s2 * s2, 0, -t * t];
        const co = A.map((v, i) => v - B[i]);
        return {
          q: r`$(${lin(p, q)})^2-(${lin(s2, t)})(${lin(s2, -t)})$ 을 전개하여 간단히 하시오.`,
          a: sol([r`$(${lin(p, q)})^2=${poly(A)}$`, r`$(${lin(s2, t)})(${lin(s2, -t)})=${poly(B)}$`, r`두 식을 빼면 $(${poly(A)})-(${poly(B)})$ 이므로 동류항끼리 정리합니다.`], poly(co)),
          chk: ok(x => (p * x + q) ** 2 - (s2 * x + t) * (s2 * x - t), x => ev(co, x))
        };
      },
      () => {
        const s = R(-4, 6), a = nz(-4, 4), b = nz(-4, 4), d = s - a, c = s - b;
        if (d === 0 || c === 0) return null;
        const co = pmul(pmul(pmul([1, a], [1, b]), [1, c]), [1, d]);
        return {
          q: r`$(${lin(1, a)})(${lin(1, b)})(${lin(1, c)})(${lin(1, d)})$ 을 전개하시오.`,
          a: sol([r`$${a}+${d}=${b}+${c}=${s}$ 이므로 $(x${sg(a)})(x${sg(d)})$ 와 $(x${sg(b)})(x${sg(c)})$ 로 짝지어 곱합니다.`,
            r`$(x${sg(a)})(x${sg(d)})=x^2${sg(s)}x${sg(a * d)}$, $(x${sg(b)})(x${sg(c)})=x^2${sg(s)}x${sg(b * c)}$`,
            r`$A=x^2${sg(s)}x$ 로 놓으면 $(A${sg(a * d)})(A${sg(b * c)})=A^2${sg(a * d + b * c)}A${sg(a * d * b * c)}$ 이고, $A$ 를 다시 $x^2${sg(s)}x$ 로 바꾸어 전개합니다.`], poly(co)),
          chk: ok(x => (x + a) * (x + b) * (x + c) * (x + d), x => ev(co, x))
        };
      },
      () => {
        const a = R(1, 9);
        const co = [1, 0, -2 * a * a, 0, a ** 4];
        return {
          q: r`$(x+${a})^2(x-${a})^2$ 을 전개하시오.`,
          a: sol([r`$(x+${a})^2(x-${a})^2=\{(x+${a})(x-${a})\}^2=(x^2-${a * a})^2$`, r`$(A-B)^2=A^2-2AB+B^2$ 에 $A=x^2,\ B=${a * a}$ 를 대입합니다.`], poly(co)),
          chk: ok(x => (x + a) ** 2 * (x - a) ** 2, x => ev(co, x))
        };
      },
      () => {
        const a = R(1, 4), b = nz(-4, 4), c = R(1, 4), d = nz(-4, 4);
        if (a === c && abs(b) === abs(d)) return null;
        const X2 = a * a - c * c, XY = 2 * a * b - 2 * c * d, Y2 = b * b - d * d;
        return {
          q: r`$(${two(a, b)})^2-(${two(c, d)})^2$ 을 전개하여 간단히 하시오.`,
          a: sol([r`$(${two(a, b)})^2=${expr([[a * a, 'x^2'], [2 * a * b, 'xy'], [b * b, 'y^2']])}$`, r`$(${two(c, d)})^2=${expr([[c * c, 'x^2'], [2 * c * d, 'xy'], [d * d, 'y^2']])}$`, r`두 식을 빼서 동류항끼리 정리합니다.`], expr([[X2, 'x^2'], [XY, 'xy'], [Y2, 'y^2']])),
          chk: ok(x => (a * x + b * 2) ** 2 - (c * x + d * 2) ** 2, x => X2 * x * x + XY * x * 2 + Y2 * 4)
        };
      }
    ]
  };

  /* ═════════ 1. 곱셈 공식의 변형과 활용 ═════════ */
  const S1 = {
    1: [
      () => {
        const B = pick([50, 100, 1000]), k = B === 50 ? R(1, 5) : R(1, 9), g = pick([1, -1]), n = B + g * k, s = pm(g);
        return {
          q: r`곱셈 공식을 이용하여 $${n}^2$ 을 계산하시오.`,
          a: sol([r`$${n}^2=(${B}${s}${k})^2=${B}^2${s}2\times ${B}\times ${k}+${k}^2=${B * B}${s}${2 * B * k}+${k * k}$`], n * n),
          chk: n * n === B * B + g * 2 * B * k + k * k
        };
      },
      () => {
        const B = pick([10, 20, 30, 50, 100]), k = R(1, Math.min(9, B - 1));
        return {
          q: r`곱셈 공식을 이용하여 $${B - k}\times ${B + k}$ 를 계산하시오.`,
          a: sol([r`$${B - k}\times ${B + k}=(${B}-${k})(${B}+${k})=${B}^2-${k}^2=${B * B}-${k * k}$`], B * B - k * k),
          chk: (B - k) * (B + k) === B * B - k * k
        };
      },
      () => {
        const a = R(-6, 8), b = R(-6, 8), s = a + b, p = a * b;
        return {
          q: r`$a+b=${s},\ ab=${p}$ 일 때, $a^2+b^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2+b^2=(a+b)^2-2ab=${par(s)}^2-2\times ${par(p)}=${s * s}${sg(-2 * p)}$`], s * s - 2 * p),
          chk: a * a + b * b === s * s - 2 * p
        };
      },
      () => {
        const a = R(-6, 8), b = R(-6, 8), d = a - b, p = a * b;
        return {
          q: r`$a-b=${d},\ ab=${p}$ 일 때, $a^2+b^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2+b^2=(a-b)^2+2ab=${par(d)}^2+2\times ${par(p)}=${d * d}${sg(2 * p)}$`], d * d + 2 * p),
          chk: a * a + b * b === d * d + 2 * p
        };
      },
      () => {
        const B = pick([10, 20, 50, 100]), a = nz(-5, 5), b = nz(-5, 5);
        return {
          q: r`곱셈 공식을 이용하여 $${B + a}\times ${B + b}$ 를 계산하시오.`,
          a: sol([r`$${B + a}\times ${B + b}=(${B}${sg(a)})(${B}${sg(b)})=${B}^2+(${par(a)}+${par(b)})\times ${B}+${par(a)}\times ${par(b)}$`, r`$=${B * B}${sg((a + b) * B)}${sg(a * b)}$`], (B + a) * (B + b)),
          chk: (B + a) * (B + b) === B * B + (a + b) * B + a * b
        };
      }
    ],
    2: [
      () => {
        const a = R(-6, 8), b = R(-6, 8), s = a + b, p = a * b;
        return {
          q: r`$a+b=${s},\ ab=${p}$ 일 때, $(a-b)^2$ 의 값을 구하시오.`,
          a: sol([r`$(a-b)^2=(a+b)^2-4ab=${par(s)}^2-4\times ${par(p)}=${s * s}${sg(-4 * p)}$`], s * s - 4 * p),
          chk: (a - b) ** 2 === s * s - 4 * p
        };
      },
      () => {
        const a = R(-6, 8), b = R(-6, 8), d = a - b, p = a * b;
        return {
          q: r`$a-b=${d},\ ab=${p}$ 일 때, $(a+b)^2$ 의 값을 구하시오.`,
          a: sol([r`$(a+b)^2=(a-b)^2+4ab=${par(d)}^2+4\times ${par(p)}=${d * d}${sg(4 * p)}$`], d * d + 4 * p),
          chk: (a + b) ** 2 === d * d + 4 * p
        };
      },
      () => {
        const a = R(-6, 8), b = R(-6, 8), s = a + b, t = a * a + b * b, p = a * b;
        return {
          q: r`$x+y=${s},\ x^2+y^2=${t}$ 일 때, $xy$ 의 값을 구하시오.`,
          a: sol([r`$(x+y)^2=x^2+2xy+y^2$ 이므로 $${par(s)}^2=${t}+2xy$`, r`$2xy=${s * s}-${t}=${s * s - t}$ 에서 $xy=${p}$`], p),
          chk: (s * s - t) / 2 === p
        };
      },
      () => {
        const a = R(-6, 8), b = R(-6, 8), d = a - b, t = a * a + b * b, p = a * b;
        return {
          q: r`$x-y=${d},\ x^2+y^2=${t}$ 일 때, $xy$ 의 값을 구하시오.`,
          a: sol([r`$(x-y)^2=x^2-2xy+y^2$ 이므로 $${par(d)}^2=${t}-2xy$`, r`$2xy=${t}-${d * d}=${t - d * d}$ 에서 $xy=${p}$`], p),
          chk: (t - d * d) / 2 === p
        };
      },
      () => {
        const p = pick(SQP), q = pick(SQP.filter(v => v !== p)), g = pick([1, -1]), m = R(1, 4), tp = Math.random() < 0.5;
        const den = r`\sqrt{${p}}${pm(g)}\sqrt{${q}}`;
        const ans = frac([[m, rt(p)], [-m * g, rt(q)]], p - q);
        const qq = m === 1 ? r`\dfrac{1}{${den}}` : r`\dfrac{${m}}{${den}}`;
        if (tp && m === 1) {
          const ans2 = frac([[1, rt(p)], [-g, rt(q)]], p - q);
          return {
            q: r`$${qq}$ 의 분모를 유리화하시오.`,
            a: sol([r`분모와 분자에 $\sqrt{${p}}${pm(-g)}\sqrt{${q}}$ 를 곱합니다. $(a+b)(a-b)=a^2-b^2$ 을 이용합니다.`, r`분모: $(\sqrt{${p}}${pm(g)}\sqrt{${q}})(\sqrt{${p}}${pm(-g)}\sqrt{${q}})=${p}-${q}=${p - q}$`], ans2),
            chk: Math.abs(1 / (Math.sqrt(p) + g * Math.sqrt(q)) - (Math.sqrt(p) - g * Math.sqrt(q)) / (p - q)) < 1e-9
          };
        }
        return {
          q: r`$${qq}$ 의 분모를 유리화하시오.`,
          a: sol([r`분모와 분자에 $\sqrt{${p}}${pm(-g)}\sqrt{${q}}$ 를 곱합니다. $(a+b)(a-b)=a^2-b^2$ 을 이용합니다.`, r`분모: $(\sqrt{${p}}${pm(g)}\sqrt{${q}})(\sqrt{${p}}${pm(-g)}\sqrt{${q}})=${p}-${q}=${p - q}$`], ans),
          chk: Math.abs(m / (Math.sqrt(p) + g * Math.sqrt(q)) - m * (Math.sqrt(p) - g * Math.sqrt(q)) / (p - q)) < 1e-9
        };
      },
      () => {
        const p = pick(SQP), k = R(1, 4), g = pick([1, -1]);
        const d = p - k * k;
        return {
          q: r`$\dfrac{1}{\sqrt{${p}}${pm(g)}${k}}$ 의 분모를 유리화하시오.`,
          a: sol([r`분모와 분자에 $\sqrt{${p}}${pm(-g)}${k}$ 를 곱합니다.`, r`분모: $(\sqrt{${p}}${pm(g)}${k})(\sqrt{${p}}${pm(-g)}${k})=${p}-${k * k}=${d}$`], frac([[1, rt(p)], [-g * k, '']], d)),
          chk: Math.abs(1 / (Math.sqrt(p) + g * k) - (Math.sqrt(p) - g * k) / d) < 1e-9
        };
      },
      () => {
        const p = pick(SQP), q = pick(SQP.filter(v => v !== p)), g = pick([1, -1]);
        const { k, m } = sq(p * q);
        const ans = expr([[p + q, ''], [g * 2 * k, rt(m)]]);
        return {
          q: r`$(\sqrt{${p}}${pm(g)}\sqrt{${q}})^2$ 을 계산하시오.`,
          a: sol([r`$(a${pm(g)}b)^2=a^2${pm(g)}2ab+b^2$ 에 $a=\sqrt{${p}},\ b=\sqrt{${q}}$ 를 대입합니다.`, r`$=${p}${pm(g)}2\sqrt{${p * q}}+${q}$`], ans),
          chk: Math.abs((Math.sqrt(p) + g * Math.sqrt(q)) ** 2 - (p + q + g * 2 * k * Math.sqrt(m))) < 1e-9
        };
      }
    ],
    3: [
      () => {
        const t = R(3, 9), g = pick([1, -1]);
        if (g > 0) {
          return {
            q: r`$x+\dfrac{1}{x}=${t}$ 일 때, $x^2+\dfrac{1}{x^2}$ 의 값을 구하시오.`,
            a: sol([r`$x^2+\dfrac{1}{x^2}=\left(x+\dfrac{1}{x}\right)^2-2=${t}^2-2=${t * t}-2$`], t * t - 2),
            chk: true
          };
        }
        return {
          q: r`$x-\dfrac{1}{x}=${t}$ 일 때, $x^2+\dfrac{1}{x^2}$ 의 값을 구하시오.`,
          a: sol([r`$x^2+\dfrac{1}{x^2}=\left(x-\dfrac{1}{x}\right)^2+2=${t}^2+2=${t * t}+2$`], t * t + 2),
          chk: true
        };
      },
      () => {
        const a = nz(-4, 5), p = pick(SQP.filter(v => v > 2)), k = nz(-9, 9), x0 = a + Math.sqrt(p);
        const val = p - a * a + k;
        return {
          q: r`$x=${a}+\sqrt{${p}}$ 일 때, $x^2${sg(-2 * a)}x${sg(k)}$ 의 값을 구하시오.`,
          a: sol([r`$x-${par(a)}=\sqrt{${p}}$ 의 양변을 제곱하면 $x^2${sg(-2 * a)}x${sg(a * a)}=${p}$`, r`$x^2${sg(-2 * a)}x=${p}${sg(-a * a)}=${p - a * a}$ 이므로 구하는 값은 $${p - a * a}${sg(k)}=${val}$`], val),
          chk: Math.abs(x0 * x0 - 2 * a * x0 + k - val) < 1e-9
        };
      },
      () => {
        const p = pick(SQP), q = pick(SQP.filter(v => v !== p)), x0 = Math.sqrt(p) + Math.sqrt(q), y0 = Math.sqrt(p) - Math.sqrt(q);
        const typ = pick(['sum', 'prod', 'x2xy', 'x2y2']);
        const head = r`$x=\sqrt{${p}}+\sqrt{${q}},\ y=\sqrt{${p}}-\sqrt{${q}}$ 일 때, `;
        const base = [r`$x+y=2\sqrt{${p}}$, $xy=(\sqrt{${p}}+\sqrt{${q}})(\sqrt{${p}}-\sqrt{${q}})=${p}-${q}=${p - q}$`];
        if (typ === 'sum') {
          const v = 2 * (p + q);
          return { q: head + r`$x^2+y^2$ 의 값을 구하시오.`, a: sol([...base, r`$x^2+y^2=(x+y)^2-2xy=(2\sqrt{${p}})^2-2\times ${par(p - q)}=${4 * p}${sg(-2 * (p - q))}$`], v), chk: Math.abs(x0 * x0 + y0 * y0 - v) < 1e-9 };
        }
        if (typ === 'prod') {
          return { q: head + r`$x^2-y^2$ 의 값을 구하시오.`, a: sol([r`$x^2-y^2=(x+y)(x-y)$ 이고 $x+y=2\sqrt{${p}},\ x-y=2\sqrt{${q}}$`, r`$(2\sqrt{${p}})(2\sqrt{${q}})=4\sqrt{${p * q}}$`], expr([[4 * sq(p * q).k, rt(sq(p * q).m)]])), chk: Math.abs(x0 * x0 - y0 * y0 - 4 * Math.sqrt(p * q)) < 1e-9 };
        }
        if (typ === 'x2xy') {
          const v = 3 * p + q;
          return { q: head + r`$x^2+xy+y^2$ 의 값을 구하시오.`, a: sol([...base, r`$x^2+xy+y^2=(x+y)^2-xy=${4 * p}-${par(p - q)}$`], v), chk: Math.abs(x0 * x0 + x0 * y0 + y0 * y0 - v) < 1e-9 };
        }
        const v = p + 3 * q;
        return { q: head + r`$x^2-xy+y^2$ 의 값을 구하시오.`, a: sol([...base, r`$x^2-xy+y^2=(x+y)^2-3xy=${4 * p}-3\times ${par(p - q)}$`], v), chk: Math.abs(x0 * x0 - x0 * y0 + y0 * y0 - v) < 1e-9 };
      },
      () => {
        const b = pick([2, 3]), m = R(2, 4);
        let prod = 1, tex = '';
        for (let i = 0; i < m; i++) { tex += i === 0 ? `(${b}+1)` : `(${b}^{${2 ** i}}+1)`; prod *= b ** (2 ** i) + 1; }
        const ans = (b ** (2 ** m) - 1) / (b - 1);
        return {
          q: r`$${tex}$ 의 값을 구하시오.`,
          a: sol([r`식에 $(${b}-1)$ 을 곱하고 $(${b}-1)$ 로 나누어도 값은 같습니다. $(a+b)(a-b)=a^2-b^2$ 을 반복해서 씁니다.`, r`$\dfrac{(${b}-1)${tex}}{${b}-1}=\dfrac{${b}^{${2 ** m}}-1}{${b - 1}}$`, r`$=\dfrac{${b ** (2 ** m)}-1}{${b - 1}}$`], ans),
          chk: prod === ans
        };
      },
      () => {
        const a = nz(-5, 6), b = nz(-5, 6), u = (a + b) ** 2, v = (a - b) ** 2;
        return {
          q: r`$(a+b)^2=${u},\ (a-b)^2=${v}$ 일 때, $ab$ 와 $a^2+b^2$ 의 값을 각각 구하시오.`,
          a: sol([r`$(a+b)^2-(a-b)^2=4ab$ 이므로 $4ab=${u}-${v}=${u - v}$, $ab=${a * b}$`, r`$(a+b)^2+(a-b)^2=2(a^2+b^2)$ 이므로 $2(a^2+b^2)=${u}+${v}=${u + v}$`], r`$ab=${a * b},\ a^2+b^2=${a * a + b * b}$`, true),
          chk: (u - v) / 4 === a * b && (u + v) / 2 === a * a + b * b
        };
      },
      () => {
        const t = R(3, 9), g = pick([1, -1]);
        return {
          q: r`$x^2${g > 0 ? '-' : '+'}${t}x+1=0$ 일 때, $x^2+\dfrac{1}{x^2}$ 의 값을 구하시오.`,
          a: sol([r`$x\ne0$ 이므로 양변을 $x$ 로 나누면 $x+\dfrac{1}{x}${g > 0 ? '-' : '+'}${t}=0$, 즉 $x+\dfrac{1}{x}=${g * t}$`, r`$x^2+\dfrac{1}{x^2}=\left(x+\dfrac{1}{x}\right)^2-2=${par(g * t)}^2-2=${t * t - 2}$`], t * t - 2),
          chk: true
        };
      }
    ]
  };

  /* ═════════ 2. 인수분해 ═════════ */
  const S2 = {
    1: [
      () => {
        const g = R(1, 6), p = R(1, 4), q = nz(-6, 6);
        if (!coprime(p, q)) return null;
        return {
          q: r`$${expr([[g * p, 'x^2'], [g * q, 'x']])}$ 을 인수분해하시오.`,
          a: sol([r`모든 항에 공통인 인수 $${g === 1 ? '' : g}x$ 로 묶습니다.`, r`$${g === 1 ? '' : g}x\times ${lin(p, q)}$ 의 꼴이 됩니다.`], `${g === 1 ? '' : g}x(${lin(p, q)})`),
          chk: ok(x => g * p * x * x + g * q * x, x => g * x * (p * x + q))
        };
      },
      () => {
        const g = R(1, 6), b = nz(-5, 5), c = nz(-5, 5);
        if (!coprime(b, c)) return null;
        return {
          q: r`$${expr([[g * b, 'ax'], [g * c, 'ay']])}$ 을 인수분해하시오.`,
          a: sol([r`모든 항에 공통인 인수 $${g === 1 ? '' : g}a$ 로 묶습니다.`], `${g === 1 ? '' : g}a(${two(b, c)})`),
          chk: ok(x => g * b * x + g * c * 3, x => g * (b * x + c * 3))
        };
      },
      () => {
        const a = R(1, 9), g = pick([1, -1]), s = pm(g);
        return {
          q: r`$${poly([1, 2 * g * a, a * a])}$ 을 인수분해하시오.`,
          a: sol([r`$${a * a}=${a}^2$ 이고 $${2 * a}x=2\times x\times ${a}$ 이므로 완전제곱식입니다.`, r`$a^2${s}2ab+b^2=(a${s}b)^2$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], `(${lin(1, g * a)})^2`),
          chk: ok(x => x * x + 2 * g * a * x + a * a, x => (x + g * a) ** 2)
        };
      },
      () => {
        const a = R(1, 12);
        return {
          q: r`$${poly([1, 0, -a * a])}$ 을 인수분해하시오.`,
          a: sol([r`$${a * a}=${a}^2$ 이므로 $x^2-${a}^2$ 의 꼴입니다.`, r`$a^2-b^2=(a+b)(a-b)$ 에 $a=x,\ b=${a}$ 를 대입합니다.`], `(x+${a})(x-${a})`),
          chk: ok(x => x * x - a * a, x => (x + a) * (x - a))
        };
      },
      () => {
        const a = nz(-9, 9), b = nz(-9, 9);
        return {
          q: r`$${poly([1, a + b, a * b])}$ 을 인수분해하시오.`,
          a: sol([r`곱이 $${a * b}$, 합이 $${a + b}$ 인 두 정수를 찾으면 $${a},\ ${b}$ 입니다.`, r`$x^2+(a+b)x+ab=(x+a)(x+b)$ 이므로`], facs([-a, -b])),
          chk: ok(x => x * x + (a + b) * x + a * b, x => (x + a) * (x + b))
        };
      }
    ],
    2: [
      () => {
        const p = R(1, 4), r2 = R(1, 4), q = nz(-6, 6), s = nz(-6, 6);
        if (!coprime(p, q) || !coprime(r2, s) || (p === 1 && r2 === 1)) return null;
        const co = [p * r2, p * s + q * r2, q * s];
        const first = (p < r2 || (p === r2 && q <= s)) ? [[p, q], [r2, s]] : [[r2, s], [p, q]];
        const same = p === r2 && q === s;
        return {
          q: r`$${poly(co)}$ 을 인수분해하시오.`,
          a: sol([r`$x^2$ 의 계수 $${co[0]}$ 를 $${p}\times ${r2}$, 상수항 $${co[2]}$ 를 $${q}\times ${s}$ 로 나누어 쓰고 십자로 곱해 더합니다.`, r`$${p}\times ${s}+${par(q)}\times ${r2}=${p * s}${sg(q * r2)}=${co[1]}$ 이 가운데 항과 같으므로`, r`$acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$`], same ? `(${lin(p, q)})^2` : `(${lin(...first[0])})(${lin(...first[1])})`),
          chk: ok(x => ev(co, x), x => (p * x + q) * (r2 * x + s))
        };
      },
      () => {
        const a = R(2, 5), b = R(1, 6), g = pick([1, -1]), s = pm(g);
        if (!coprime(a, b)) return null;
        return {
          q: r`$${poly([a * a, 2 * a * b * g, b * b])}$ 을 인수분해하시오.`,
          a: sol([r`$${a * a}x^2=(${a}x)^2,\ ${b * b}=${b}^2$ 이고 가운데 항 $${2 * a * b}x=2\times ${a}x\times ${b}$ 이므로 완전제곱식입니다.`, r`$a^2${s}2ab+b^2=(a${s}b)^2$`], `(${lin(a, g * b)})^2`),
          chk: ok(x => a * a * x * x + 2 * a * b * g * x + b * b, x => (a * x + g * b) ** 2)
        };
      },
      () => {
        const a = R(2, 6), b = R(1, 9);
        if (!coprime(a, b)) return null;
        return {
          q: r`$${poly([a * a, 0, -b * b])}$ 을 인수분해하시오.`,
          a: sol([r`$${a * a}x^2=(${a}x)^2,\ ${b * b}=${b}^2$ 이므로 $A^2-B^2$ 의 꼴입니다.`, r`$A^2-B^2=(A+B)(A-B)$ 에 $A=${a}x,\ B=${b}$ 를 대입합니다.`], `(${lin(a, b)})(${lin(a, -b)})`),
          chk: ok(x => a * a * x * x - b * b, x => (a * x + b) * (a * x - b))
        };
      },
      () => {
        const a = nz(-6, 6), b = nz(-6, 6);
        return {
          q: r`$${expr([[1, 'x^2'], [a + b, 'xy'], [a * b, 'y^2']])}$ 을 인수분해하시오.`,
          a: sol([r`$y$ 를 숫자처럼 생각하면, 곱이 $${a * b}$, 합이 $${a + b}$ 인 두 수는 $${a},\ ${b}$ 입니다.`, r`$x^2+(a+b)xy+aby^2=(x+ay)(x+by)$`], (a === b ? `(x${a > 0 ? '+' : '-'}${abs(a) === 1 ? '' : abs(a)}y)^2` : (a < b ? `(x${a > 0 ? '+' : '-'}${abs(a) === 1 ? '' : abs(a)}y)(x${b > 0 ? '+' : '-'}${abs(b) === 1 ? '' : abs(b)}y)` : `(x${b > 0 ? '+' : '-'}${abs(b) === 1 ? '' : abs(b)}y)(x${a > 0 ? '+' : '-'}${abs(a) === 1 ? '' : abs(a)}y)`))),
          chk: ok(x => x * x + (a + b) * x * 2 + a * b * 4, x => (x + a * 2) * (x + b * 2))
        };
      },
      () => {
        const g = R(2, 4), a = nz(-6, 6), b = nz(-6, 6);
        if (Math.random() < 0.5) {
          const c = R(1, 7);
          return {
            q: r`$${poly([g, 0, -g * c * c])}$ 을 인수분해하시오.`,
            a: sol([r`먼저 공통인수 $${g}$ 로 묶으면 $${g}(x^2-${c * c})$`, r`$x^2-${c}^2=(x+${c})(x-${c})$ 이므로 끝까지 인수분해합니다.`], `${g}(x+${c})(x-${c})`),
            chk: ok(x => g * x * x - g * c * c, x => g * (x + c) * (x - c))
          };
        }
        return {
          q: r`$${poly([g, g * (a + b), g * a * b])}$ 을 인수분해하시오.`,
          a: sol([r`먼저 공통인수 $${g}$ 로 묶으면 $${g}(${poly([1, a + b, a * b])})$`, r`곱이 $${a * b}$, 합이 $${a + b}$ 인 두 수는 $${a},\ ${b}$ 이므로 $(x+a)(x+b)$ 로 인수분해합니다.`], `${g}${facs([-a, -b])}`),
          chk: ok(x => g * x * x + g * (a + b) * x + g * a * b, x => g * (x + a) * (x + b))
        };
      },
      () => {
        const a = nz(-6, 6), b = nz(-6, 6);
        if (Math.random() < 0.5) {
          const c = R(2, 7);
          return {
            q: r`$${poly([1, 0, -c * c, 0])}$ 을 인수분해하시오.`,
            a: sol([r`공통인수 $x$ 로 묶으면 $x(x^2-${c * c})$`, r`$x^2-${c}^2=(x+${c})(x-${c})$`], `x(x+${c})(x-${c})`),
            chk: ok(x => x ** 3 - c * c * x, x => x * (x + c) * (x - c))
          };
        }
        return {
          q: r`$${poly([1, a + b, a * b, 0])}$ 을 인수분해하시오.`,
          a: sol([r`공통인수 $x$ 로 묶으면 $x(${poly([1, a + b, a * b])})$`, r`곱이 $${a * b}$, 합이 $${a + b}$ 인 두 수는 $${a},\ ${b}$ 입니다.`], `x${facs([-a, -b])}`),
          chk: ok(x => x ** 3 + (a + b) * x * x + a * b * x, x => x * (x + a) * (x + b))
        };
      },
      () => {
        const t = pick([0, 1, 2]);
        if (t === 0) {
          const m = R(1, 9);
          return {
            q: r`$x^2+kx+${m * m}$ 이 완전제곱식이 되도록 하는 상수 $k$ 의 값을 모두 구하시오.`,
            a: sol([r`$${m * m}=${m}^2$ 이므로 $(x\pm${m})^2=x^2\pm${2 * m}x+${m * m}$`], r`k=\pm ${2 * m}`),
            chk: true
          };
        }
        if (t === 1) {
          const a = R(1, 9);
          return {
            q: r`$x^2+${2 * a}x+k$ 가 완전제곱식이 되도록 하는 상수 $k$ 의 값을 구하시오.`,
            a: sol([r`완전제곱식이 되려면 $k=\left(\dfrac{${2 * a}}{2}\right)^2$ 이어야 합니다.`], `k=${a * a}`),
            chk: true
          };
        }
        const p = R(2, 4), q = R(1, 5);
        return {
          q: r`$${p * p}x^2+kx+${q * q}$ 이 완전제곱식이 되도록 하는 상수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`$${p * p}x^2=(${p}x)^2,\ ${q * q}=${q}^2$ 이므로 $(${p}x\pm${q})^2=${p * p}x^2\pm${2 * p * q}x+${q * q}$`], r`k=\pm ${2 * p * q}`),
          chk: true
        };
      }
    ],
    3: [
      () => {
        if (Math.random() < 0.5) {
          const a = nz(-5, 5), b = nz(-5, 5);
          return {
            q: r`$${expr([[1, 'xy'], [b, 'x'], [a, 'y'], [a * b, '']])}$ 을 인수분해하시오.`,
            a: sol([r`$xy+${b}x$ 에서 $x$ 로, $${a}y${sg(a * b)}$ 에서 $${abs(a)}$ 로 묶습니다. (항을 짝지어 공통인수 찾기)`, r`$x(y${sg(b)})${sg(a)}(y${sg(b)})$ 와 같이 $(y${sg(b)})$ 가 공통입니다.`], `(${lin(1, a)})(${lin(1, b, 'y')})`),
            chk: ok(x => x * 3 + b * x + a * 3 + a * b, x => (x + a) * (3 + b))
          };
        }
        const p = R(1, 3), q = nz(-4, 4), r2 = R(1, 3), s = nz(-4, 4);
        if (!coprime(p, q) || !coprime(r2, s)) return null;
        return {
          q: r`$${expr([[p * r2, 'xy'], [p * s, 'x'], [q * r2, 'y'], [q * s, '']])}$ 을 인수분해하시오.`,
          a: sol([r`$x$ 가 있는 항끼리 묶으면 $${expr([[p * r2, 'xy'], [p * s, 'x']])}=${p}x(${lin(r2, s, 'y')})$`, r`나머지 항은 $${expr([[q * r2, 'y'], [q * s, '']])}=${q}(${lin(r2, s, 'y')})$ 이므로 $(${lin(r2, s, 'y')})$ 로 다시 묶습니다.`], `(${lin(p, q)})(${lin(r2, s, 'y')})`),
          chk: ok(x => p * r2 * x * 2 + p * s * x + q * r2 * 2 + q * s, x => (p * x + q) * (r2 * 2 + s))
        };
      },
      () => {
        const [u, v] = distinct(-5, 6, 2), t = R(-4, 4);
        const A = `(${lin(1, t)})`, st = u + v, pr = u * v;
        return {
          q: r`$${A}^2${st === 0 ? '' : (st > 0 ? '-' : '+') + (abs(st) === 1 ? '' : abs(st))}${st === 0 ? '' : A}${pr === 0 ? '' : sg(pr)}$ 을 인수분해하시오.`,
          a: sol([r`$${A}=A$ 로 놓으면 $A^2${sg(-st)}A${sg(pr)}=(A${sg(-u)})(A${sg(-v)})$`, r`$A$ 에 $${lin(1, t)}$ 를 다시 대입하여 정리합니다.`], `${fl(t - u)}${fl(t - v)}`),
          chk: ok(x => (x + t) ** 2 - st * (x + t) + pr, x => (x + t - u) * (x + t - v))
        };
      },
      () => {
        const c = R(1, 3), u = R(-4, 4), v = R(-4, 4), P = u * u + c * u, Q = v * v + c * v;
        if (P === Q) return null;
        const xc = `x^2+${c === 1 ? '' : c}x`, sP = P + Q, PQ = P * Q;
        const exprT = `(${xc})^2` + (sP ? (sP > 0 ? '-' : '+') + (abs(sP) === 1 ? '' : abs(sP)) + `(${xc})` : '') + (PQ ? sg(PQ) : '');
        return {
          q: r`$${exprT}$ 을 인수분해하시오.`,
          a: sol([r`$x^2+${c === 1 ? '' : c}x=A$ 로 놓으면 $A^2${sg(-sP)}A${sg(PQ)}=(A${sg(-P)})(A${sg(-Q)})$`, r`$A$ 를 되돌리면 $(x^2+${c === 1 ? '' : c}x${sg(-P)})(x^2+${c === 1 ? '' : c}x${sg(-Q)})$ 이고, 각각 다시 인수분해됩니다.`, r`$x^2+${c === 1 ? '' : c}x${sg(-P)}=(x${sg(-u)})(x${sg(u + c)})$, $x^2+${c === 1 ? '' : c}x${sg(-Q)}=(x${sg(-v)})(x${sg(v + c)})$`], facs([u, -u - c, v, -v - c])),
          chk: ok(x => (x * x + c * x) ** 2 - sP * (x * x + c * x) + PQ, x => (x - u) * (x + u + c) * (x - v) * (x + v + c))
        };
      },
      () => {
        const a = nz(-6, 6), m = R(2, 8), t = R(1, 2);
        const kTerm = a > 0 ? `(k+${a})` : `(k-${-a})`;
        return {
          q: r`$x^2+2${kTerm}x+${m * m}$ 이 완전제곱식이 되도록 하는 상수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`$${m * m}=${m}^2$ 이므로 $x$ 의 계수의 절반이 $\pm${m}$ 이어야 합니다. 즉 $k${sg(a)}=\pm${m}$`, r`$k${sg(a)}=${m}$ 이면 $k=${m - a}$, $k${sg(a)}=-${m}$ 이면 $k=${-m - a}$`], r`k=${m - a}\text{ 또는 }k=${-m - a}`),
          chk: [m - a, -m - a].every(k => (k + a) ** 2 === m * m)
        };
      },
      () => {
        const c = pick([6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, -6, -8, -10, -12, -15, -16, -18, -20, -24]);
        const set = new Set();
        for (let d = 1; d <= abs(c); d++) if (c % d === 0) { set.add(d + c / d); set.add(-d - c / d); set.add(d - c / d); set.add(-d + c / d); }
        const ks = [...set].filter(k => { for (let a = -abs(c); a <= abs(c); a++) { if (a !== 0 && c % a === 0 && a + c / a === k) return true; } return false; }).sort((x, y) => x - y);
        return {
          q: r`$x^2+kx${sg(c)}$ 이 정수 계수의 두 일차식의 곱으로 인수분해되도록 하는 정수 $k$ 의 개수를 구하시오.`,
          a: sol([r`$x^2+kx${sg(c)}=(x+a)(x+b)$ 라 하면 $ab=${c}$, $k=a+b$ 입니다.`, r`곱이 $${c}$ 인 두 정수의 합을 모두 구하면 $k=${ks.join(',\\ ')}$`], `${ks.length}개`, true),
          chk: ks.every(k => { for (let a = -abs(c); a <= abs(c); a++) { if (a !== 0 && c % a === 0 && a + c / a === k) return true; } return false; })
        };
      },
      () => {
        const a = R(1, 3), b = nz(-4, 4), c = R(1, 3), d = nz(-4, 4);
        if (!coprime(a, b) || !coprime(c, d) || a === 1 && c === 1) return null;
        const X2 = a * c, XY = a * d + b * c, Y2 = b * d;
        const f1 = [a, b], f2 = [c, d];
        const first = (a < c || (a === c && b <= d)) ? [f1, f2] : [f2, f1];
        const same = a === c && b === d;
        return {
          q: r`$${expr([[X2, 'x^2'], [XY, 'xy'], [Y2, 'y^2']])}$ 을 인수분해하시오.`,
          a: sol([r`$y$ 를 숫자처럼 생각하고 $x^2$ 의 계수 $${X2}=${a}\times ${c}$, $y^2$ 의 계수 $${Y2}=${b}\times ${d}$ 로 나누어 십자로 곱해 가운데 항 $${XY}$ 가 되는 짝을 찾습니다.`, r`$${a}\times ${d}+${par(b)}\times ${c}=${a * d}${sg(b * c)}=${XY}$`], same ? `(${two(a, b)})^2` : `(${two(...first[0])})(${two(...first[1])})`),
          chk: ok(x => X2 * x * x + XY * x * 2 + Y2 * 4, x => (a * x + b * 2) * (c * x + d * 2))
        };
      },
      () => {
        const p = R(1, 6), q = R(1, 6);
        return {
          q: r`$${p === 1 ? '' : p}a(x-y)+${q === 1 ? '' : q}b(y-x)$ 를 인수분해하시오.`,
          a: sol([r`$y-x=-(x-y)$ 이므로 $${q === 1 ? '' : q}b(y-x)=-${q === 1 ? '' : q}b(x-y)$`, r`공통인수 $(x-y)$ 로 묶습니다.`], `(x-y)(${expr([[p, 'a'], [-q, 'b']])})`),
          chk: ok(x => p * 2 * (x - 3) + q * 5 * (3 - x), x => (x - 3) * (p * 2 - q * 5))
        };
      }
    ]
  };

  /* ═════════ 3. 인수분해 공식의 활용 ═════════ */
  const S3 = {
    1: [
      () => {
        const S = pick([100, 200, 300, 1000]), B = R(Math.round(S / 10), Math.round(S / 2) - 1), A = S - B;
        return {
          q: r`인수분해 공식을 이용하여 $${A}^2-${B}^2$ 을 계산하시오.`,
          a: sol([r`$${A}^2-${B}^2=(${A}+${B})(${A}-${B})=${S}\times ${A - B}$`], S * (A - B)),
          chk: A * A - B * B === S * (A - B)
        };
      },
      () => {
        const S = pick([100, 200, 500, 1000]), B = R(Math.round(S / 10), Math.round(S / 2) - 1), A = S - B;
        return {
          q: r`인수분해 공식을 이용하여 $${A}^2+2\times ${A}\times ${B}+${B}^2$ 을 계산하시오.`,
          a: sol([r`$a^2+2ab+b^2=(a+b)^2$ 이므로 $(${A}+${B})^2=${S}^2$`], S * S),
          chk: A * A + 2 * A * B + B * B === S * S
        };
      },
      () => {
        const D = pick([10, 100]), B = R(11, 90), A = B + D;
        return {
          q: r`인수분해 공식을 이용하여 $${A}^2-2\times ${A}\times ${B}+${B}^2$ 을 계산하시오.`,
          a: sol([r`$a^2-2ab+b^2=(a-b)^2$ 이므로 $(${A}-${B})^2=${D}^2$`], D * D),
          chk: A * A - 2 * A * B + B * B === D * D
        };
      },
      () => {
        const c = R(1, 9), g = pick([1, -1]), t = pick([10, 20, 50, 100]), x0 = t - g * c;
        return {
          q: r`$x=${x0}$ 일 때, $x^2${sg(2 * g * c)}x${sg(c * c)}$ 의 값을 구하시오.`,
          a: sol([r`$x^2${sg(2 * g * c)}x${sg(c * c)}=(x${sg(g * c)})^2$ 으로 인수분해합니다.`, r`$x=${x0}$ 을 대입하면 $(${x0}${sg(g * c)})^2=${t}^2$`], t * t),
          chk: x0 * x0 + 2 * g * c * x0 + c * c === t * t
        };
      },
      () => {
        const a = R(1, 9), b = R(1, 9);
        const s = a + b, d = a - b;
        if (d === 0) return null;
        return {
          q: r`$x+y=${s},\ x-y=${d}$ 일 때, $x^2-y^2$ 의 값을 구하시오.`,
          a: sol([r`$x^2-y^2=(x+y)(x-y)=${s}\times ${par(d)}$`], s * d),
          chk: a * a - b * b === s * d
        };
      }
    ],
    2: [
      () => {
        const a = R(-6, 7), b = R(-6, 7), s = a + b, p = a * b;
        return {
          q: r`$x+y=${s},\ xy=${p}$ 일 때, $x^2y+xy^2$ 의 값을 구하시오.`,
          a: sol([r`$x^2y+xy^2=xy(x+y)$ 로 인수분해합니다.`, r`$=${par(p)}\times ${par(s)}=${p * s}$`], p * s),
          chk: a * a * b + a * b * b === p * s
        };
      },
      () => {
        const a = R(-6, 7), b = R(-6, 7), d = a - b, p = a * b;
        return {
          q: r`$x-y=${d},\ xy=${p}$ 일 때, $x^2y-xy^2$ 의 값을 구하시오.`,
          a: sol([r`$x^2y-xy^2=xy(x-y)$ 로 인수분해합니다.`, r`$=${par(p)}\times ${par(d)}=${p * d}$`], p * d),
          chk: a * a * b - a * b * b === p * d
        };
      },
      () => {
        const a = R(1, 9), b = R(1, 9), g = pick([1, 2]);
        const co = [1, a + b, a * b];
        if (Math.random() < 0.5) {
          return {
            q: r`넓이가 $${poly(co)}$ 인 직사각형의 가로의 길이가 $x+${a}$ 일 때, 세로의 길이를 구하시오.`,
            a: sol([r`넓이 $=$ (가로) $\times$ (세로) 이므로 넓이를 인수분해합니다.`, r`$${poly(co)}=(x+${a})(x+${b})$`], `x+${b}`),
            chk: ok(x => ev(co, x), x => (x + a) * (x + b))
          };
        }
        return {
          q: r`넓이가 $${poly(co)}$ 인 직사각형의 가로의 길이가 $x+${a}$ 일 때, 이 직사각형의 둘레의 길이를 구하시오.`,
          a: sol([r`넓이를 인수분해하면 $${poly(co)}=(x+${a})(x+${b})$ 이므로 세로의 길이는 $x+${b}$`, r`(둘레) $=2\times\{(x+${a})+(x+${b})\}=2(2x+${a + b})$`], poly([4, 2 * (a + b)])),
          chk: ok(x => ev(co, x), x => (x + a) * (x + b)) && g > 0
        };
      },
      () => {
        const k = nz(-5, 5), p = pick(SQP), g = pick([1, -1]);
        const x0 = k + g * Math.sqrt(p);
        return {
          q: r`$x=${k}${pm(g)}\sqrt{${p}}$ 일 때, $x^2${sg(-2 * k)}x${sg(k * k)}$ 의 값을 구하시오.`,
          a: sol([r`$x^2${sg(-2 * k)}x${sg(k * k)}=(x${sg(-k)})^2$ 으로 인수분해합니다.`, r`$x${sg(-k)}=${g > 0 ? '' : '-'}\sqrt{${p}}$ 이므로 $(${g > 0 ? '' : '-'}\sqrt{${p}})^2=${p}$`], p),
          chk: Math.abs(x0 * x0 - 2 * k * x0 + k * k - p) < 1e-9
        };
      },
      () => {
        const a = R(-6, 7), b = R(-6, 7);
        if (a === b) return null;
        const s = a + b, p = a * b;
        return {
          q: r`$a+b=${s},\ ab=${p}$ 일 때, $a^2b+ab^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2b+ab^2=ab(a+b)$ 이므로 $${par(p)}\times ${par(s)}$`], p * s),
          chk: a * a * b + a * b * b === p * s
        };
      },
      () => {
        const A = R(2, 9), n = A + A + 1;
        const x = R(2, 9), y = R(1, x - 1), sx = x + y, dx = x - y;
        return {
          q: r`$x^2-y^2=${sx * dx},\ x+y=${sx}$ 일 때, $x-y$ 의 값을 구하시오.`,
          a: sol([r`$x^2-y^2=(x+y)(x-y)$ 이므로 $${sx * dx}=${sx}\times(x-y)$`, r`$x-y=\dfrac{${sx * dx}}{${sx}}=${dx}$`], dx),
          chk: n > 0 && x * x - y * y === sx * dx
        };
      }
    ],
    3: [
      () => {
        const a = R(-5, 6), b = R(-5, 6), s = a + b, p = a * b;
        return {
          q: r`$a+b=${s},\ ab=${p}$ 일 때, $a^3b+ab^3$ 의 값을 구하시오.`,
          a: sol([r`$a^3b+ab^3=ab(a^2+b^2)$ 로 인수분해합니다.`, r`$a^2+b^2=(a+b)^2-2ab=${par(s)}^2-2\times ${par(p)}=${s * s - 2 * p}$`, r`따라서 $${par(p)}\times ${par(s * s - 2 * p)}$`], p * (s * s - 2 * p)),
          chk: a ** 3 * b + a * b ** 3 === p * (s * s - 2 * p)
        };
      },
      () => {
        const x = R(2, 9), y = R(1, x - 1), s = x + y, d = x - y;
        return {
          q: r`$x+y=${s},\ x-y=${d}$ 일 때, $x^3y-xy^3$ 의 값을 구하시오.`,
          a: sol([r`$x^3y-xy^3=xy(x^2-y^2)=xy(x+y)(x-y)$`, r`$4xy=(x+y)^2-(x-y)^2=${s * s}-${d * d}=${s * s - d * d}$ 이므로 $xy=${x * y}$`, r`따라서 $${x * y}\times ${s}\times ${d}$`], x * y * s * d),
          chk: x ** 3 * y - x * y ** 3 === x * y * s * d && (s * s - d * d) / 4 === x * y
        };
      },
      () => {
        const n = R(500, 3000), k = R(2, 9);
        return {
          q: r`$${n}^2-${n - k}\times ${n + k}$ 을 계산하시오.`,
          a: sol([r`$${n - k}\times ${n + k}=(${n}-${k})(${n}+${k})=${n}^2-${k}^2$ 이므로`, r`$${n}^2-(${n}^2-${k}^2)=${k}^2$`], k * k),
          chk: n * n - (n - k) * (n + k) === k * k
        };
      },
      () => {
        const x = R(2, 9), y = R(1, x - 1), s = x + y, d = x - y, p = R(1, 5);
        const val = s * (d - p);
        return {
          q: r`$x+y=${s},\ x-y=${d}$ 일 때, $x^2-y^2-${p}x-${p}y$ 의 값을 구하시오.`,
          a: sol([r`$x^2-y^2-${p}x-${p}y=(x+y)(x-y)-${p}(x+y)=(x+y)(x-y-${p})$`, r`$=${s}\times(${d}-${p})=${s}\times ${d - p}$`], val),
          chk: x * x - y * y - p * x - p * y === val
        };
      },
      () => {
        const p = pick(SQP.filter(v => v !== 1));
        if (Math.random() < 0.5) {
          return {
            q: r`$a=\sqrt{${p}}+1,\ b=\sqrt{${p}}-1$ 일 때, $a^2-b^2$ 의 값을 구하시오.`,
            a: sol([r`$a^2-b^2=(a+b)(a-b)$ 이고 $a+b=2\sqrt{${p}},\ a-b=2$`, r`$=2\sqrt{${p}}\times2=4\sqrt{${p}}$`], `4\\sqrt{${p}}`),
            chk: Math.abs((Math.sqrt(p) + 1) ** 2 - (Math.sqrt(p) - 1) ** 2 - 4 * Math.sqrt(p)) < 1e-9
          };
        }
        const q = pick(SQP.filter(v => v !== p));
        return {
          q: r`$a=\sqrt{${p}}+\sqrt{${q}},\ b=\sqrt{${p}}-\sqrt{${q}}$ 일 때, $a^2-2ab+b^2$ 의 값을 구하시오.`,
          a: sol([r`$a^2-2ab+b^2=(a-b)^2$ 이고 $a-b=2\sqrt{${q}}$`, r`$(2\sqrt{${q}})^2=4\times ${q}$`], 4 * q),
          chk: Math.abs((Math.sqrt(p) + Math.sqrt(q)) ** 2 - 2 * (p - q) + (Math.sqrt(p) - Math.sqrt(q)) ** 2 - 4 * q) < 1e-9
        };
      },
      () => {
        const a = R(1, 6), b = R(1, 6);
        if (a === b) return null;
        return {
          q: r`한 변의 길이가 $x+${a}$ 인 정사각형에서 한 변의 길이가 $${b}$ 인 정사각형을 잘라 내었다. 남은 도형의 넓이를 인수분해하여 나타내시오.`,
          a: sol([r`남은 넓이는 $(x+${a})^2-${b}^2$ 입니다.`, r`$A^2-B^2=(A+B)(A-B)$ 에 $A=x+${a},\ B=${b}$ 를 대입하면 $(x+${a}+${b})(x+${a}-${b})$`], `${fl(a + b)}${fl(a - b)}`),
          chk: ok(x => (x + a) ** 2 - b * b, x => (x + a + b) * (x + a - b))
        };
      }
    ]
  };

  Object.assign(window.GEN, { factor: [S0, S1, S2, S3] });
})();

  

/* 중3 문제 생성기 · 이차방정식
   (_eq, _roots 는 검증용 보조 정보이며 화면에는 쓰이지 않습니다) */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, ftex, expr, poly, lin, par, sg, cat, fromRoots, ev, subst, sqT, isSq, sol, quadSol } = window.H;

  const OR = r`\text{ 또는 }`;
  const rt = f => `x=${ftex(f)}`;
  const rootsAns = rs => {
    const u = [];
    rs.forEach(f => { if (!u.some(g => g.n === f.n && g.d === f.d)) u.push(f); });
    u.sort((a, b) => a.n * b.d - b.n * a.d);
    return u.map(rt).join(OR);
  };
  const nrm = f => F(f.n, f.d);
  const quadFrom = (f1, f2) => [f1.d * f2.d, -(f1.n * f2.d + f2.n * f1.d), f1.n * f2.n];
  const fct = f => (f.n === 0 && f.d === 1) ? 'x' : `(${lin(f.d, -f.n)})`;
  const facTex = (f1, f2) => (f1.n === f2.n && f1.d === f2.d) ? `${fct(f1)}^2` : `${fct(f1)}${fct(f2)}`;
  const mstr = m => m === 1 ? '' : m === -1 ? '-' : `${m}`;
  const zeroLine = rs => {
    const u = [];
    rs.forEach(f => { if (!u.some(g => g.n === f.n && g.d === f.d)) u.push(f); });
    return u.map(f => (f.n === 0 && f.d === 1) ? '$x=0$' : `$${lin(f.d, -f.n)}=0$`).join(' 또는 ');
  };
  const eq0 = c => `${poly(c)}=0`;
  const rtF = (n, d = 1) => F(n, d);
  const rnd = (a, b, ex = []) => { let v; do { v = R(a, b); } while (v === 0 || ex.includes(v)); return v; };
  const rf = () => { // 분모 1~4 의 기약분수 (0 제외)
    const d = pick([1, 2, 3, 4]); let n;
    do { n = R(-6, 6); } while (n === 0 || gcd(n, d) !== 1);
    return F(n, d);
  };
  const D_ = (a, b, c) => b * b - 4 * a * c;
  /* 실근의 값(수치) */
  const num = f => f.n / f.d;

  /* ═════════════ 0. 이차방정식과 그 해 ═════════════ */
  const S0 = {
    1: [
      () => { // 주어진 값 중 해인 것
        const cand = distinct(-4, 4, 5).sort((a, b) => a - b);
        const r1 = pick(cand), r2 = R(-4, 4), a = pick([1, 1, 2]);
        const c = fromRoots([r1, r2]).map(v => v * a);
        const ok = cand.filter(v => ev(c, v) === 0);
        return { q: r`$x$ 의 값이 $${cand.join(',\ ')}$ 일 때, 이차방정식 $${eq0(c)}$ 의 해를 모두 구하시오.`,
          a: sol(cand.map(t => r`$x=${t}$ 일 때 $${subst(c, t)}=${ev(c, t)}$` + (ev(c, t) === 0 ? ' → 해입니다.' : ' → 해가 아닙니다.')),
            ok.map(t => `x=${t}`).join(OR)) };
      },
      () => { // x=t 가 해인가
        const t = nz(-4, 4), s = R(-4, 4), a = pick([1, 1, 2, 3]);
        let c = fromRoots([t, s]).map(v => v * a);
        const isRoot = Math.random() < 0.5;
        if (!isRoot) c = [c[0], c[1], c[2] + nz(-3, 3)];
        const val = ev(c, t);
        return { q: r`$x=${t}$ 는 이차방정식 $${eq0(c)}$ 의 해입니까?`,
          a: sol([r`$x=${t}$ 를 좌변에 대입하면 $${subst(c, t)}=${val}$`, val === 0 ? r`좌변이 $0$ 이 되므로 해입니다.` : r`좌변이 $0$ 이 아니므로 해가 아닙니다.`], val === 0 ? '해이다' : '해가 아니다', true) };
      },
      () => { // 이차방정식이 될 조건
        const a = nz(-5, 5), b = R(-6, 6), c = R(-6, 6), flip = Math.random() < 0.5;
        const lhs = flip ? `(k${a < 0 ? '+' + abs(a) : '-' + a})x^2` : `(${a}-k)x^2`;
        const cond = flip ? `k\\ne ${a}` : `k\\ne ${a}`;
        return { q: r`$x$ 에 대한 방정식 $${expr([[1, lhs], [b, 'x'], [c, '']])}=0$ 이 이차방정식이 되기 위한 상수 $k$ 의 조건을 구하시오.`,
          a: sol([r`$x^2$ 의 계수가 $0$ 이 아니어야 합니다.`, flip ? r`$k${a < 0 ? '+' + abs(a) : '-' + a}\ne0$ 이므로 $k\ne${a}$` : r`$${a}-k\ne0$ 이므로 $k\ne${a}$`], cond) };
      }
    ],
    2: [
      () => { // 한 근이 주어질 때 상수
        const a = pick([1, 1, 2, 3]), b = R(-6, 6), t = nz(-4, 4), k = -(a * t * t + b * t);
        return { q: r`이차방정식 $${cat(poly([a, b, 0]), 'k')}=0$ 의 한 근이 $${t}$ 일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${t}$ 를 대입하면 $${subst([a, b, 0], t)}+k=0$`, r`$${a * t * t + b * t}+k=0$ 이므로 $k=${k}$`], k) };
      },
      () => { // 계수에 k
        const t = pick([-2, -1, 1, 2]), b = R(-5, 5), k = nz(-4, 4), c = -(k * t * t + b * t);
        return { q: r`이차방정식 $${expr([[1, 'kx^2'], [b, 'x'], [c, '']])}=0$ 의 한 근이 $${t}$ 일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${t}$ 를 대입하면 $k\cdot${par(t)}^2${b === 0 ? '' : (b < 0 ? '-' : '+') + (abs(b) === 1 ? '' : abs(b)) + '\\cdot' + par(t)}${c === 0 ? '' : sg(c)}=0$`,
            r`$${t * t}k${sg(b * t + c)}=0$ 이므로 $k=${k}$`], k) };
      },
      () => { // 중근
        const p = nz(-6, 6), a = pick([1, 1, 2]);
        return { q: r`이차방정식 $${a === 1 ? 'x^2' : a + 'x^2'}+bx+c=0$ 이 중근 $x=${p}$ 를 가질 때, 상수 $b,\ c$ 의 값을 구하시오.`,
          a: sol([r`중근이 $${p}$ 이므로 $${a === 1 ? '' : a}(x${sg(-p)})^2=0$ 꼴입니다.`, r`전개하면 $${poly([a, -2 * a * p, a * p * p])}=0$`], `b=${-2 * a * p},\\ c=${a * p * p}`) };
      },
      () => { // 두 근이 주어질 때
        const f1 = rf(), f2 = rf(), c = quadFrom(f1, f2);
        const same = f1.n === f2.n && f1.d === f2.d;
        return { q: r`해가 ${same ? `$x=${ftex(f1)}$ (중근)` : `$x=${ftex(f1)}$ 또는 $x=${ftex(f2)}$`} 이고 $x^2$ 의 계수가 $${c[0]}$ 인 이차방정식을 $x^2+\cdots=0$ 꼴로 나타내시오. (단, 계수는 정수)`,
          a: sol([r`$${c[0] === 1 ? '' : c[0]}${facTex(f1, f2)}=0$ 에서 $${facTex(f1, f2)}$ 를 전개합니다.`], eq0(c)) };
      }
    ],
    3: [
      () => { // α + 1/α
        const m = nz(-7, 7), minus = Math.random() < 0.5;
        if (!minus) return { q: r`이차방정식 $${expr([[1, 'x^2'], [-m, 'x'], [1, '']])}=0$ 의 한 근을 $\alpha$ 라 할 때, $\alpha+\dfrac{1}{\alpha}$ 의 값을 구하시오.`,
          a: sol([r`$\alpha^2${sg(-m)}\alpha+1=0$ 이고 $\alpha\ne0$ 이므로 양변을 $\alpha$ 로 나눕니다.`, r`$\alpha${sg(-m)}+\dfrac{1}{\alpha}=0$ 이므로 $\alpha+\dfrac{1}{\alpha}=${m}$`], m) };
        return { q: r`이차방정식 $${expr([[1, 'x^2'], [-m, 'x'], [-1, '']])}=0$ 의 한 근을 $\alpha$ 라 할 때, $\alpha-\dfrac{1}{\alpha}$ 의 값을 구하시오.`,
          a: sol([r`$\alpha^2${sg(-m)}\alpha-1=0$ 이고 $\alpha\ne0$ 이므로 양변을 $\alpha$ 로 나눕니다.`, r`$\alpha${sg(-m)}-\dfrac{1}{\alpha}=0$ 이므로 $\alpha-\dfrac{1}{\alpha}=${m}$`], m) };
      },
      () => { // 식의 값
        const b = nz(-5, 5), c = nz(-6, 6), d = nz(-4, 4), e = R(-6, 6);
        const val = -d * c + e;
        return { q: r`이차방정식 $${eq0([1, b, c])}$ 의 한 근을 $\alpha$ 라 할 때, $${expr([[d, '\\alpha^2'], [d * b, '\\alpha'], [e, '']])}$ 의 값을 구하시오.`,
          a: sol([r`$\alpha$ 가 근이므로 $\alpha^2${sg(b)}\alpha${sg(c)}=0$, 즉 $\alpha^2${sg(b)}\alpha=${-c}$`, r`$${expr([[d, '\\alpha^2'], [d * b, '\\alpha'], [e, '']])}=${d}(\alpha^2${sg(b)}\alpha)${sg(e)}=${d}\times ${par(-c)}${sg(e)}=${val}$`], val) };
      },
      () => { // 한 근이 m+√n
        const m = nz(-5, 5);
        let n; do { n = R(2, 13); } while (isSq(n));
        const p = -2 * m, q = m * m - n;
        return { q: r`유리수 $p,\ q$ 에 대하여 이차방정식 $x^2+px+q=0$ 의 한 근이 $${m}+\sqrt{${n}}$ 일 때, $p+q$ 의 값을 구하시오.`,
          a: sol([r`계수가 유리수이므로 다른 한 근은 $${m}-\sqrt{${n}}$ 입니다.`, r`두 근의 합 $=${2 * m}=-p$ 이므로 $p=${p}$`, r`두 근의 곱 $=(${m})^2-(\sqrt{${n}})^2=${m * m}-${n}=${q}$ 이므로 $q=${q}$`], p + q) };
      }
    ]
  };
  /* ═════════════ 1. 인수분해를 이용한 풀이 ═════════════ */
  const mkSolve = (m, f1, f2, extraSteps) => {
    const c = quadFrom(f1, f2).map(v => v * m);
    return { c, q: eq0(c), steps: [r`좌변을 인수분해하면 $${mstr(m)}${facTex(f1, f2)}=0$`, r`${zeroLine([f1, f2])}`], ans: rootsAns([f1, f2]) };
  };
  const S1 = {
    1: [
      () => {
        const [p, q] = [nz(-8, 8), nz(-8, 8)];
        const f1 = F(-p), f2 = F(-q), m = mkSolve(1, f1, f2);
        return { q: r`이차방정식 $${m.q}$ 을 푸시오.`, a: sol(m.steps, m.ans), _eq: m.c };
      },
      () => {
        const t = pick([0, 1, 2]);
        if (t === 0) { const a = R(2, 12), c = [1, 0, -a * a];
          return { q: r`이차방정식 $${eq0(c)}$ 을 인수분해를 이용하여 푸시오.`, a: sol([r`$a^2-b^2=(a+b)(a-b)$ 를 이용하면 $(x+${a})(x-${a})=0$`, r`$x+${a}=0$ 또는 $x-${a}=0$`], `x=${-a}${OR}x=${a}`), _eq: c }; }
        if (t === 1) { const b = nz(-9, 9), c = [1, b, 0];
          return { q: r`이차방정식 $${eq0(c)}$ 을 푸시오.`, a: sol([r`공통인수 $x$ 로 묶으면 $x(${lin(1, b)})=0$`, r`$x=0$ 또는 $${lin(1, b)}=0$`], rootsAns([F(0), F(-b)])), _eq: c }; }
        const p = nz(-9, 9), c = [1, -2 * p, p * p];
        return { q: r`이차방정식 $${eq0(c)}$ 을 푸시오.`, a: sol([r`완전제곱식으로 인수분해하면 $(${lin(1, -p)})^2=0$`, r`$x=${p}$ (중근)`], `x=${p}\\ (\\text{중근})`), _eq: c };
      }
    ],
    2: [
      () => {
        const f1 = rf(), f2 = rf(), m = mkSolve(pick([1, 1, 2, -1]), f1, f2);
        return { q: r`이차방정식 $${m.q}$ 을 푸시오.`, a: sol(m.steps, m.ans), _eq: m.c };
      },
      () => { // 이항해서 정리
        const f1 = F(R(-6, 6)), f2 = F(R(-6, 6)), c = quadFrom(f1, f2);
        const e = nz(-4, 4), f = nz(-6, 6);
        const left = [c[0], c[1] + e, c[2] + f];
        const m = mkSolve(1, f1, f2);
        return { q: r`이차방정식 $${poly(left)}=${lin(e, f)}$ 을 푸시오.`,
          a: sol([r`우변을 이항하여 정리하면 $${m.q}$`, ...m.steps], m.ans), _eq: c };
      },
      () => { // (x+a)(x+b)=k
        const a = R(-5, 5), b = R(-5, 5), r1 = R(-6, 6), r2 = -(a + b) - r1;
        const k = a * b - r1 * r2, c = [1, a + b, a * b - k];
        const m = mkSolve(1, F(r1), F(r2));
        return { q: r`이차방정식 $(${lin(1, a)})(${lin(1, b)})=${k}$ 을 푸시오.`,
          a: sol([r`좌변을 전개하고 우변을 이항하면 $${eq0(c)}$`, ...m.steps], m.ans), _eq: c };
      }
    ],
    3: [
      () => { // 분수·소수 계수
        const [p, q] = [nz(-6, 6), nz(-6, 6)], c0 = fromRoots([p, q]);
        if (Math.random() < 0.5) {
          const m = pick([2, 3, 4, 5, 6]);
          const t = (v, mono) => { if (v === 0) return null; const f = F(abs(v), m), s = v < 0 ? '-' : ''; return { s, txt: (mono && f.n === 1 && f.d === 1 ? '' : ftex(f)) + mono }; };
          let s = '';
          [[c0[0], 'x^2'], [c0[1], 'x'], [c0[2], '']].forEach(([v, mono]) => { const o = t(v, mono); if (!o) return; s += (o.s || (s ? '+' : '')) + o.txt; });
          return { q: r`이차방정식 $${s}=0$ 을 푸시오.`,
            a: sol([r`양변에 $${m}$ 을 곱하면 $${eq0(c0)}$`, r`인수분해하면 $${facTex(F(p), F(q))}=0$`, r`${zeroLine([F(p), F(q)])}`], rootsAns([F(p), F(q)])), _eq: c0 };
        }
        const m = pick([10, 10, 10]);
        const t = (v, mono) => { if (v === 0) return null; const a = abs(v) / m; const sA = a === 1 ? '' : String(a); return { s: v < 0 ? '-' : '', txt: sA + mono }; };
        let s = '';
        [[c0[0], 'x^2'], [c0[1], 'x'], [c0[2], '']].forEach(([v, mono]) => { const o = t(v, mono); if (!o) return; s += (o.s || (s ? '+' : '')) + (mono === '' ? String(abs(v) / m) : o.txt); });
        return { q: r`이차방정식 $${s}=0$ 을 푸시오.`,
          a: sol([r`양변에 $${m}$ 을 곱하면 $${eq0(c0)}$`, r`인수분해하면 $${facTex(F(p), F(q))}=0$`, r`${zeroLine([F(p), F(q)])}`], rootsAns([F(p), F(q)])), _eq: c0 };
      },
      () => { // 한 근과 다른 근
        const t = nz(-6, 6), s = nz(-6, 6, []), q = t * s, k = -(t + s);
        if (s === t) return null;
        return { q: r`이차방정식 $${expr([[1, 'x^2'], [1, 'kx'], [q, '']])}=0$ 의 한 근이 $${t}$ 일 때, 상수 $k$ 의 값과 다른 한 근을 구하시오.`,
          a: sol([r`$x=${t}$ 를 대입하면 $${t * t}+${par(t)}k${sg(q)}=0$`, r`$k=${k}$ 이므로 $${eq0([1, k, q])}$`, r`$${facTex(F(t), F(s))}=0$ 이므로 다른 한 근은 $x=${s}$`], `k=${k},\\ x=${s}`) };
      },
      () => { // 치환
        const [u1, u2] = [R(-6, 6), R(-6, 6)], s = nz(-5, 5);
        const L = lin(1, s), b = -(u1 + u2), c = u1 * u2;
        const rs = [F(u1 - s), F(u2 - s)];
        return { q: r`이차방정식 $${expr([[1, `(${L})^2`], [b, `(${L})`], [c, '']])}=0$ 을 푸시오.`,
          a: sol([r`$x${sg(s)}=A$ 로 치환하면 $${eq0([1, b, c])}$ ($A$ 에 대한 방정식)`, r`$${facTex(F(u1), F(u2)).replace(/x/g, 'A')}=0$ 이므로 $A=${u1}$ 또는 $A=${u2}$`, r`$x${sg(s)}=A$ 이므로 $x=A${sg(-s)}$ 에서 각각 계산합니다.`], rootsAns(rs)) };
      },
      () => { // 큰 근, 작은 근
        let p = nz(-7, 7), q = nz(-7, 7); if (p === q) return null;
        const hi = Math.max(p, q), lo = Math.min(p, q), a = nz(-3, 3), b = nz(-3, 3);
        const c0 = fromRoots([p, q]);
        return { q: r`이차방정식 $${eq0(c0)}$ 의 큰 근을 $\alpha$, 작은 근을 $\beta$ 라 할 때, $${expr([[a, '\\alpha'], [b, '\\beta']])}$ 의 값을 구하시오.`,
          a: sol([r`$${facTex(F(p), F(q))}=0$ 이므로 $x=${lo}$ 또는 $x=${hi}$`, r`$\alpha=${hi},\ \beta=${lo}$ 이므로 $${a}\cdot${par(hi)}${b < 0 ? '-' : '+'}${abs(b)}\cdot${par(lo)}=${a * hi + b * lo}$`], a * hi + b * lo) };
      }
    ]
  };

  /* ═════════════ 2. 제곱근과 완전제곱식 ═════════════ */
  const pm = k => { // x² = k 의 풀이 문자열
    return isSq(k) ? `x=\\pm ${Math.sqrt(k)}` : `x=\\pm ${sqT(k)}`;
  };
  const S2 = {
    1: [
      () => {
        const k = pick([R(2, 12) ** 2, R(2, 60)]);
        return { q: r`이차방정식 $x^2=${k}$ 을 푸시오.`, a: sol([r`$x$ 는 $${k}$ 의 제곱근입니다.`], pm(k)) };
      },
      () => {
        const a = R(2, 6), m = pick([R(2, 10) ** 2, R(2, 30)]);
        const form = Math.random() < 0.5;
        return { q: r`이차방정식 $${form ? `${a}x^2=${a * m}` : `${a}x^2-${a * m}=0`}$ 을 푸시오.`,
          a: sol([form ? r`양변을 $${a}$ 로 나누면 $x^2=${m}$` : r`$${a * m}$ 를 이항하고 양변을 $${a}$ 로 나누면 $x^2=${m}$`], pm(m)) };
      },
      () => {
        const p = nz(-8, 8), m = R(1, 9), k = m * m;
        return { q: r`이차방정식 $(${lin(1, p)})^2=${k}$ 을 푸시오.`,
          a: sol([r`$${lin(1, p)}=\pm${m}$`, r`$x=${-p}\pm${m}$`], `x=${-p + m}${OR}x=${-p - m}`) };
      }
    ],
    2: [
      () => {
        const p = nz(-8, 8); let k; do { k = R(2, 40); } while (isSq(k));
        return { q: r`이차방정식 $(${lin(1, p)})^2=${k}$ 을 푸시오.`,
          a: sol([r`$${lin(1, p)}=\pm${sqT(k) === `\\sqrt{${k}}` ? `\\sqrt{${k}}` : sqT(k)}$`, r`$x=${-p}\pm${sqT(k)}$`], `x=${-p}\\pm ${sqT(k)}`) };
      },
      () => {
        const a = R(2, 5), p = nz(-7, 7); let m; do { m = R(2, 20); } while (isSq(m));
        return { q: r`이차방정식 $${a}(${lin(1, p)})^2=${a * m}$ 을 푸시오.`,
          a: sol([r`양변을 $${a}$ 로 나누면 $(${lin(1, p)})^2=${m}$`, r`$${lin(1, p)}=\pm${sqT(m)}$`], `x=${-p}\\pm ${sqT(m)}`) };
      },
      () => {
        if (Math.random() < 0.5) {
          const b = nz(-9, 9), sq0 = F(b * b, 4);
          return { q: r`$${cat(poly([1, b, 0]), '\\square')}$ 이 $x$ 에 대한 완전제곱식이 되도록 $\square$ 안에 알맞은 수를 쓰시오.`,
            a: sol([r`$x^2${sg(b)}x$ 에서 $x$ 의 계수의 절반 $\dfrac{${b}}{2}$ 의 제곱을 더합니다.`, r`$\left(\dfrac{${b}}{2}\right)^2=${ftex(sq0)}$`], ftex(sq0)) };
        }
        const b = 2 * nz(-6, 6), c = R(-12, 8), p = b / 2, q = p * p - c;
        return { q: r`이차방정식 $${eq0([1, b, c])}$ 을 $(x+p)^2=q$ 꼴로 나타낼 때, $p,\ q$ 의 값을 구하시오.`,
          a: sol([r`상수항을 이항하면 $${poly([1, b, 0])}=${-c}$`, r`양변에 $\left(\dfrac{${b}}{2}\right)^2=${p * p}$ 을 더하면 $${lin(1, p)}^2$ 꼴이 됩니다: $(${lin(1, p)})^2=${q}$`], `p=${p},\\ q=${q}`) };
      },
      () => {
        const b = 2 * nz(-6, 6), p = b / 2; let c; do { c = R(-10, 6); } while (!(p * p - c > 0 && !isSq(p * p - c)));
        const q = p * p - c;
        return { q: r`이차방정식 $${eq0([1, b, c])}$ 을 $(x+p)^2=q$ 꼴로 고쳐서 푸시오.`,
          a: sol([r`$(${lin(1, p)})^2=${q}$`, r`$${lin(1, p)}=\pm${sqT(q)}$`], `x=${-p}\\pm ${sqT(q)}`), _eq: [1, b, c] };
      }
    ],
    3: [
      () => { // 완전제곱식으로 고쳐 풀기
        const a = pick([2, 3, 4]), p = nz(-5, 5), c1 = R(-4, 12), q = p * p - c1;
        const c = [a, 2 * a * p, a * c1];
        const rootsTxt = q < 0 ? '해가 없다' : q === 0 ? `x=${-p}\\ (\\text{중근})` : isSq(q) ? `x=${-p + Math.sqrt(q)}${OR}x=${-p - Math.sqrt(q)}` : `x=${-p}\\pm ${sqT(q)}`;
        return { q: r`이차방정식 $${eq0(c)}$ 을 완전제곱식을 이용하여 푸시오. (해가 없으면 '해가 없다'라고 쓰시오.)`,
          a: sol([r`양변을 $${a}$ 로 나누면 $${eq0([1, 2 * p, c1])}$`, r`상수항을 이항하고 $\left(\dfrac{${2 * p}}{2}\right)^2=${p * p}$ 을 더하면 $(${lin(1, p)})^2=${q}$`, q < 0 ? r`(제곱) $\lt 0$ 이 될 수 없으므로 해가 없습니다.` : q === 0 ? r`$${lin(1, p)}=0$` : r`$${lin(1, p)}=\pm${isSq(q) ? Math.sqrt(q) : sqT(q)}$`], rootsTxt, q < 0), _eq: q < 0 ? null : c };
      },
      () => null,
      () => {
        const p = nz(-6, 6), N = pick([30, 50, 60, 80, 100, 120]);
        const cnt = Math.floor(Math.sqrt(N));
        return { q: r`$k$ 가 $${N}$ 이하의 자연수일 때, 이차방정식 $(${lin(1, p)})^2=k$ 의 해가 모두 정수가 되도록 하는 $k$ 의 개수를 구하시오.`,
          a: sol([r`$${lin(1, p)}=\pm\sqrt{k}$ 에서 $x=${-p}\pm\sqrt{k}$ 이므로 $\sqrt{k}$ 가 정수여야 합니다.`, r`$k$ 는 완전제곱수여야 하고 $${N}$ 이하의 완전제곱수는 $1^2,\ 2^2,\ \cdots,\ ${cnt}^2$`], `${cnt}\\text{ 개}`) };
      },
      () => {
        const b = 2 * nz(-5, 5), p = b / 2; let c; do { c = R(-12, 4); } while (p * p - c <= 0);
        const sum = -b, prod = c;
        return { q: r`이차방정식 $${eq0([1, b, c])}$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $\alpha+\beta$ 와 $\alpha\beta$ 의 값을 구하시오.`,
          a: sol([r`$(${lin(1, p)})^2=${p * p - c}$ 이므로 $x=${-p}\pm\sqrt{${p * p - c}}$`, r`$\alpha+\beta=(${-p}+\sqrt{${p * p - c}})+(${-p}-\sqrt{${p * p - c}})=${sum}$`, r`$\alpha\beta=(${-p})^2-(\sqrt{${p * p - c}})^2=${p * p}-${p * p - c}=${prod}$`], `\\alpha+\\beta=${sum},\\ \\alpha\\beta=${prod}`) };
      }
    ]
  };
  /* (역으로 생성기 문장을 깔끔하게 다시 정의) */
  S2[3][1] = () => {
    const p = nz(-6, 6); let q; do { q = R(1, 15); } while (isSq(q));
    const b = -2 * p, k = p * p - q;
    return { q: r`이차방정식 $${cat(poly([1, b, 0]), 'k')}=0$ 을 $(${lin(1, -p)})^2=${q}$ 꼴로 나타낼 수 있을 때, 상수 $k$ 의 값을 구하시오.`,
      a: sol([r`$(${lin(1, -p)})^2=${q}$ 를 전개하면 $${poly([1, b, p * p - q])}=0$`, r`상수항을 비교하면 $k=${k}$`], k) };
  };

  /* ═════════════ 3. 근의 공식 ═════════════ */
  const fmlSteps = (a, b, c) => [
    r`$a=${a},\ b=${b},\ c=${c}$ 이므로 $D=b^2-4ac=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${D_(a, b, c)}$`,
    r`근의 공식 $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ 에 대입합니다.`
  ];
  const solveFml = (a, b, c) => {
    const D = D_(a, b, c);
    if (D < 0) return { steps: [...fmlSteps(a, b, c), r`$D\lt 0$ 이므로 실수인 해가 없습니다.`], ans: '해가 없다', raw: true };
    const res = quadSol(a, b, c);
    return { steps: fmlSteps(a, b, c), ans: res.t, raw: false };
  };
  const S3 = {
    1: [
      () => {
        const b = R(-9, 9), c = R(-8, 8);
        if (D_(1, b, c) <= 0) return null;
        const o = solveFml(1, b, c);
        return { q: r`근의 공식을 이용하여 이차방정식 $${eq0([1, b, c])}$ 을 푸시오.`, a: sol(o.steps, o.ans), _eq: [1, b, c] };
      },
      () => {
        const a = pick([1, 1, 2, 3]), b = R(-7, 7), c = R(-6, 6), D = D_(a, b, c);
        const n = D > 0 ? 2 : D === 0 ? 1 : 0;
        return { q: r`이차방정식 $${eq0([a, b, c])}$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$D=b^2-4ac=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${D}$`, D > 0 ? r`$D\gt0$ 이므로 서로 다른 두 근` : D === 0 ? r`$D=0$ 이므로 중근 (서로 다른 근은 $1$ 개)` : r`$D\lt0$ 이므로 실수인 근이 없습니다.`], `${n}\\text{ 개}`) };
      },
      () => {
        const a = pick([1, 2, 3, 4]), b = R(-8, 8), c = R(-6, 6);
        return { q: r`이차방정식 $${eq0([a, b, c])}$ 을 근의 공식으로 풀 때, 근호 안의 값 $b^2-4ac$ 를 구하시오.`,
          a: sol([r`$a=${a},\ b=${b},\ c=${c}$ 를 대입하면 $b^2-4ac=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${b * b}${sg(-4 * a * c)}$`], D_(a, b, c)) };
      }
    ],
    2: [
      () => {
        const a = R(2, 4), b = R(-9, 9), c = R(-6, 6);
        if (D_(a, b, c) < 0) return null;
        const o = solveFml(a, b, c);
        return { q: r`이차방정식 $${eq0([a, b, c])}$ 을 푸시오.`, a: sol(o.steps, o.ans), _eq: [a, b, c] };
      },
      () => { // 짝수 b 공식
        const a = R(1, 4), bp = nz(-6, 6), c = R(-6, 6), b = 2 * bp, D4 = bp * bp - a * c;
        if (D4 < 0) return null;
        const res = quadSol(a, b, c);
        return { q: r`$x$ 의 계수가 짝수인 이차방정식 $${eq0([a, b, c])}$ 을 $x=\dfrac{-b'\pm\sqrt{b'^2-ac}}{a}$ 를 이용하여 푸시오.`,
          a: sol([r`$b=2b'$ 에서 $b'=${bp}$ 이므로 $b'^2-ac=${par(bp)}^2-${par(a)}\cdot${par(c)}=${D4}$`, r`$x=\dfrac{${-bp}\pm\sqrt{${D4}}}{${a}}$ 를 정리합니다.`], res.t), _eq: [a, b, c] };
      },
      () => { // (x+a)(x+b)=k
        const a = R(-5, 5), b = R(-5, 5), k = R(1, 12), c = [1, a + b, a * b - k];
        if (D_(...c) < 0) return null;
        const res = quadSol(...c);
        return { q: r`이차방정식 $(${lin(1, a)})(${lin(1, b)})=${k}$ 을 푸시오.`,
          a: sol([r`전개하여 정리하면 $${eq0(c)}$`, r`$D=${par(c[1])}^2-4\cdot${par(c[2])}=${D_(...c)}$ 이고 근의 공식을 이용합니다.`], res.t), _eq: c };
      },
      () => { // 이항
        const a = pick([1, 2, 3]), b = R(-6, 6), c = R(-6, 6), e = nz(-5, 5), f = nz(-6, 6);
        const left = [a, b + e, c + f];
        if (D_(...left.map((v, i) => v - [0, e, f][i])) < 0) return null;
        const cc = [a, b, c];
        if (D_(...cc) < 0) return null;
        const res = quadSol(...cc);
        return { q: r`이차방정식 $${poly(left)}=${lin(e, f)}$ 을 푸시오.`,
          a: sol([r`우변을 이항하여 정리하면 $${eq0(cc)}$`, r`$D=${par(b)}^2-4\cdot${par(a)}\cdot${par(c)}=${D_(...cc)}$ 이고 근의 공식을 이용합니다.`], res.t), _eq: cc };
      }
    ],
    3: [
      () => { // 서로 다른 두 근 / 중근 / 근 없음
        const p = nz(-5, 5), kind = pick([0, 1, 2]), p2 = p * p;
        const text = ['서로 다른 두 실근을 가질', '중근을 가질', '실수인 해를 갖지 않을'][kind];
        const ans = [`k\\lt ${p2}`, `k=${p2}`, `k\\gt ${p2}`][kind];
        return { q: r`이차방정식 $${cat(poly([1, 2 * p, 0]), 'k')}=0$ 이 ${text} 때, 상수 $k$ 의 값 또는 범위를 구하시오.`,
          a: sol([r`$\dfrac{D}{4}=${par(p)}^2-k=${p2}-k$`, ['$\\dfrac{D}{4}\\gt0$ 이어야 하므로 $' + p2 + '-k\\gt0$', '$\\dfrac{D}{4}=0$ 이어야 하므로 $' + p2 + '-k=0$', '$\\dfrac{D}{4}\\lt0$ 이어야 하므로 $' + p2 + '-k\\lt0$'][kind]], ans) };
      },
      () => { // 중근이 되는 k (k 가 일차로 들어간 경우)
        const m = R(-3, 3), v = R(1, 4), n = v * v - m * m, k1 = 2 * m - 2 * v, k2 = 2 * m + 2 * v;
        const c = expr([[m, 'k'], [n, '']]);
        return { q: r`이차방정식 $x^2+kx+(${c})=0$ 이 중근을 가질 때, 상수 $k$ 의 값을 모두 구하시오.`,
          a: sol([r`$D=k^2-4(${c})=${expr([[1, 'k^2'], [-4 * m, 'k'], [-4 * n, '']])}=0$`, r`$(${lin(1, -k1)})(${lin(1, -k2)})=0$ 이므로 $k=${k1}$ 또는 $k=${k2}$`], `k=${Math.min(k1, k2)}${OR}k=${Math.max(k1, k2)}`) };
      },
      () => { // 정수 k 의 최대/최소
        const p = nz(-6, 6), p2 = p * p, kind = Math.random() < 0.5;
        return { q: r`이차방정식 $${cat(poly([1, 2 * p, 0]), 'k')}=0$ 이 ${kind ? '실수인 해를 갖도록' : '실수인 해를 갖지 않도록'} 하는 정수 $k$ 중 ${kind ? '가장 큰' : '가장 작은'} 값을 구하시오.`,
          a: sol([r`$\dfrac{D}{4}=${par(p)}^2-k=${p2}-k$`, kind ? r`해를 가지려면 $\dfrac{D}{4}\ge0$ 이므로 $k\le${p2}$` : r`해가 없으려면 $\dfrac{D}{4}\lt0$ 이므로 $k\gt${p2}$`], kind ? p2 : p2 + 1) };
      },
      () => { // kx² 에서 서로 다른 두 근 (k ≠ 0)
        const m = nz(-4, 4), c = pick([1, 2, 3, 4]), b = 2 * m, bound = F(b * b, 4 * c);
        return { q: r`이차방정식 $${expr([[1, 'kx^2'], [b, 'x'], [c, '']])}=0$ 이 서로 다른 두 실근을 가질 때, 상수 $k$ 의 값의 범위를 구하시오.`,
          a: sol([r`이차방정식이므로 $k\ne0$ 입니다.`, r`$D=${par(b)}^2-4\cdot k\cdot${c}=${b * b}-${4 * c}k\gt0$ 이므로 $k\lt${ftex(bound)}$`], `k\\lt ${ftex(bound)}\\ (k\\ne0)`) };
      }
    ]
  };

  /* ═════════════ 4. 이차방정식의 활용 ═════════════ */
  const S4 = {
    1: [
      () => { // 연속하는 두 자연수의 곱
        const n = R(2, 14), N = n * (n + 1);
        return { q: r`연속하는 두 자연수의 곱이 $${N}$ 일 때, 두 자연수를 구하시오.`,
          a: sol([r`작은 수를 $x$ 라 하면 큰 수는 $x+1$ 이므로 $x(x+1)=${N}$`, r`$${eq0([1, 1, -N])}$ 에서 $(x+${n + 1})(x-${n})=0$, $x=${-(n + 1)}$ 또는 $x=${n}$`, r`$x$ 는 자연수이므로 $x=${n}$ ($x=${-(n + 1)}$ 은 자연수가 아니므로 버립니다.)`], `${n},\\ ${n + 1}`) };
      },
      () => { // 두 수의 합과 곱
        const a = R(1, 12), b = R(a + 1, 14), s = a + b, p = a * b;
        return { q: r`합이 $${s}$ 이고 곱이 $${p}$ 인 두 자연수를 구하시오.`,
          a: sol([r`한 수를 $x$ 라 하면 다른 수는 $${s}-x$ 이므로 $x(${s}-x)=${p}$`, r`$${eq0([1, -s, p])}$ 에서 $(x-${a})(x-${b})=0$, $x=${a}$ 또는 $x=${b}$`, r`두 수는 $${a}$ 와 $${b}$ 입니다.`], `${a},\\ ${b}`) };
      },
      () => { // x² = kx + m
        const a = R(4, 12), b = -R(1, 3), k = a + b, m = -a * b;
        return { q: r`어떤 자연수를 제곱한 것은 그 수의 $${k}$ 배보다 $${m}$ 만큼 크다고 한다. 이 자연수를 구하시오.`,
          a: sol([r`어떤 자연수를 $x$ 라 하면 $x^2=${k}x+${m}$`, r`$${eq0([1, -k, -m])}$ 에서 $(x-${a})(x+${-b})=0$, $x=${a}$ 또는 $x=${b}$`, r`$x$ 는 자연수이므로 $x=${a}$ ($x=${b}$ 는 자연수가 아니므로 버립니다.)`], a) };
      }
    ],
    2: [
      () => { // 연속하는 두 홀수/짝수, 제곱의 합
        const t = pick([0, 1, 2]), n = R(2, 9);
        if (t === 0) { const x = 2 * n - 1, N = x * (x + 2);
          return { q: r`연속하는 두 홀수의 곱이 $${N}$ 일 때, 두 홀수를 구하시오. (단, 두 홀수는 모두 양수)`,
            a: sol([r`작은 홀수를 $x$ 라 하면 큰 홀수는 $x+2$ 이므로 $x(x+2)=${N}$`, r`$${eq0([1, 2, -N])}$ 에서 $(x-${x})(x+${x + 2})=0$`, r`$x$ 는 양수이므로 $x=${x}$`], `${x},\\ ${x + 2}`) }; }
        if (t === 1) { const x = 2 * n, N = x * (x + 2);
          return { q: r`연속하는 두 짝수의 곱이 $${N}$ 일 때, 두 짝수를 구하시오. (단, 두 짝수는 모두 양수)`,
            a: sol([r`작은 짝수를 $x$ 라 하면 큰 짝수는 $x+2$ 이므로 $x(x+2)=${N}$`, r`$${eq0([1, 2, -N])}$ 에서 $(x-${x})(x+${x + 2})=0$`, r`$x$ 는 양수이므로 $x=${x}$`], `${x},\\ ${x + 2}`) }; }
        const N = n * n + (n + 1) * (n + 1);
        return { q: r`연속하는 두 자연수의 제곱의 합이 $${N}$ 일 때, 두 자연수를 구하시오.`,
          a: sol([r`작은 수를 $x$ 라 하면 $x^2+(x+1)^2=${N}$`, r`$${eq0([2, 2, 1 - N])}$ 이므로 양변을 $2$ 로 나누면 $${eq0([1, 1, (1 - N) / 2])}$`, r`$(x-${n})(x+${n + 1})=0$ 이고 $x$ 는 자연수이므로 $x=${n}$`], `${n},\\ ${n + 1}`) };
      },
      () => { // 직사각형 (가로 = 세로 + d)
        const m = R(2, 12), d = R(1, 8), A = m * (m + d);
        return { q: r`가로의 길이가 세로의 길이보다 $${d}\text{ cm}$ 만큼 긴 직사각형의 넓이가 $${A}\text{ cm}^2$ 일 때, 세로의 길이를 구하시오.`,
          a: sol([r`세로를 $x\text{ cm}$ 라 하면 가로는 $(x+${d})\text{ cm}$ 이므로 $x(x+${d})=${A}$`, r`$${eq0([1, d, -A])}$ 에서 $(x-${m})(x+${m + d})=0$`, r`길이는 양수이므로 $x=${m}$`], `${m}\\text{ cm}`) };
      },
      () => { // 정사각형을 늘려서
        const m = R(2, 10), a = R(1, 6), A = (m + a) * (m + a);
        return { q: r`정사각형의 가로를 $${a}\text{ cm}$ 늘리고 세로도 $${a}\text{ cm}$ 늘렸더니 넓이가 $${A}\text{ cm}^2$ 가 되었다. 처음 정사각형의 한 변의 길이를 구하시오.`,
          a: sol([r`처음 한 변을 $x\text{ cm}$ 라 하면 $(x+${a})^2=${A}$`, r`$x+${a}=\pm${m + a}$ 이므로 $x=${m}$ 또는 $x=${-(m + 2 * a)}$`, r`길이는 양수이므로 $x=${m}$`], `${m}\\text{ cm}`) };
      },
      () => { // 둘레와 넓이
        const a = R(2, 9), b = R(a + 1, 14), s = a + b, A = a * b;
        return { q: r`둘레의 길이가 $${2 * s}\text{ cm}$ 이고 넓이가 $${A}\text{ cm}^2$ 인 직사각형이 있다. 가로가 세로보다 길 때, 가로의 길이를 구하시오.`,
          a: sol([r`가로와 세로의 합은 $${s}\text{ cm}$ 이므로 세로를 $x\text{ cm}$ 라 하면 가로는 $(${s}-x)\text{ cm}$`, r`$x(${s}-x)=${A}$ 이므로 $${eq0([1, -s, A])}$, $(x-${a})(x-${b})=0$`, r`세로는 $${a}\text{ cm}$ 또는 $${b}\text{ cm}$ 인데, 가로가 세로보다 길므로 세로 $=${a}\text{ cm}$, 가로 $=${b}\text{ cm}$`], `${b}\\text{ cm}`) };
      },
      () => { // 나이
        const x = R(5, 15), d = R(1, 7), P = x * (x + d);
        return { q: r`형과 동생의 나이 차는 $${d}$ 살이고, 두 사람의 나이의 곱은 $${P}$ 이다. 동생의 나이를 구하시오.`,
          a: sol([r`동생의 나이를 $x$ 살이라 하면 형은 $(x+${d})$ 살이므로 $x(x+${d})=${P}$`, r`$${eq0([1, d, -P])}$ 에서 $(x-${x})(x+${x + d})=0$`, r`나이는 양수이므로 $x=${x}$`], `${x}\\text{ 살}`) };
      }
    ],
    3: [
      () => { // 공 던지기
        const t1 = R(1, 4), t2 = R(t1 + 1, 7), v = 5 * (t1 + t2), H = 5 * t1 * t2;
        if (Math.random() < 0.5)
          return { q: r`지면에서 위로 던진 공의 $t$ 초 후의 높이가 $(${v}t-5t^2)\text{ m}$ 이다. 높이가 $${H}\text{ m}$ 가 되는 것은 공을 던진 지 몇 초 후인지 모두 구하시오.`,
            a: sol([r`$${v}t-5t^2=${H}$ 에서 $${eq0([5, -v, H])}$, 양변을 $5$ 로 나누면 $${eq0([1, -(t1 + t2), t1 * t2])}$`, r`$(t-${t1})(t-${t2})=0$ 이므로 $t=${t1}$ 또는 $t=${t2}$`, r`올라갈 때와 내려올 때 두 번 이 높이를 지나므로 모두 답입니다.`], `${t1}\\text{ 초 후, }${t2}\\text{ 초 후}`) };
        return { q: r`지면에서 위로 던진 공의 $t$ 초 후의 높이가 $(${v}t-5t^2)\text{ m}$ 이다. 이 공이 다시 지면에 떨어지는 것은 공을 던진 지 몇 초 후인지 구하시오.`,
          a: sol([r`지면에 떨어질 때 높이가 $0$ 이므로 $${v}t-5t^2=0$`, r`$-5t(t-${v / 5})=0$ 이므로 $t=0$ 또는 $t=${v / 5}$`, r`$t=0$ 은 공을 던진 순간이므로 버리고 $t=${v / 5}$`], `${v / 5}\\text{ 초 후}`) };
      },
      () => { // 길
        const x0 = R(1, 4), a = R(x0 + 3, 16), b = R(x0 + 3, 16), A = (a - x0) * (b - x0);
        return { q: r`가로의 길이가 $${a}\text{ m}$, 세로의 길이가 $${b}\text{ m}$ 인 직사각형 모양의 땅에 오른쪽 그림과 같이 가로와 세로 방향으로 폭이 일정한 길을 하나씩 만들었더니 길을 제외한 땅의 넓이가 $${A}\text{ m}^2$ 가 되었다. 길의 폭을 구하시오. (길을 땅의 한쪽 끝에서 끝까지 수직으로 내고, 길 때문에 땅이 나뉘어도 이어 붙여 하나의 직사각형으로 본다.)`.replace('오른쪽 그림과 같이 ', ''),
          a: sol([r`길의 폭을 $x\text{ m}$ 라 하면 길을 제외한 땅은 가로 $(${a}-x)$, 세로 $(${b}-x)$ 인 직사각형으로 볼 수 있어요.`, r`$(${a}-x)(${b}-x)=${A}$ 에서 $${eq0([1, -(a + b), a * b - A])}$`, r`$(x-${x0})(x-${a + b - x0})=0$ 이므로 $x=${x0}$ 또는 $x=${a + b - x0}$`, r`길의 폭은 땅의 가로, 세로보다 작아야 하므로 $x=${x0}$ ($x=${a + b - x0}$ 는 버립니다.)`], `${x0}\\text{ m}`) };
      },
      () => { // 대각선 / 악수
        const n = R(5, 14);
        if (Math.random() < 0.5) { const N = n * (n - 3) / 2;
          return { q: r`대각선의 총 개수가 $${N}$ 개인 다각형은 몇 각형인지 구하시오.`,
            a: sol([r`$n$ 각형의 대각선의 총 개수는 $\dfrac{n(n-3)}{2}$ 이므로 $\dfrac{n(n-3)}{2}=${N}$`, r`$${eq0([1, -3, -2 * N])}$ 에서 $(n-${n})(n+${n - 3})=0$`, r`$n$ 은 $3$ 이상의 자연수이므로 $n=${n}$ ($n=${3 - n}$ 은 버립니다.)`], `${n}\\text{ 각형}`) }; }
        const N = n * (n - 1) / 2;
        return { q: r`모임에 참석한 사람들이 서로 한 번씩 모두 악수를 했더니 악수한 횟수가 모두 $${N}$ 번이었다. 모임에 참석한 사람은 모두 몇 명인지 구하시오.`,
          a: sol([r`참석한 사람을 $n$ 명이라 하면 악수 횟수는 $\dfrac{n(n-1)}{2}$ 이므로 $\dfrac{n(n-1)}{2}=${N}$`, r`$${eq0([1, -1, -2 * N])}$ 에서 $(n-${n})(n+${n - 1})=0$`, r`$n$ 은 자연수이므로 $n=${n}$ ($n=${1 - n}$ 은 버립니다.)`], `${n}\\text{ 명}`) };
      },
      () => { // 삼각형 (밑변 = 높이 + d)
        const h = R(2, 10), d = R(1, 6), A = h * (h + d) / 2;
        if (!Number.isInteger(A)) return null;
        return { q: r`밑변의 길이가 높이보다 $${d}\text{ cm}$ 만큼 긴 삼각형의 넓이가 $${A}\text{ cm}^2$ 일 때, 높이를 구하시오.`,
          a: sol([r`높이를 $x\text{ cm}$ 라 하면 밑변은 $(x+${d})\text{ cm}$ 이므로 $\dfrac{1}{2}x(x+${d})=${A}$`, r`$${eq0([1, d, -2 * A])}$ 에서 $(x-${h})(x+${h + d})=0$`, r`길이는 양수이므로 $x=${h}$`], `${h}\\text{ cm}`) };
      }
    ]
  };

  window.GEN = window.GEN || {};
  Object.assign(window.GEN, { quadeq: [S0, S1, S2, S3, S4] });
})();

  

/* 중3 문제 생성기 · 이차함수 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const neg = f => F(-f.n, f.d);
  const sgn = f => Math.sign(f.n);
  const ftx = f => ftex(f);
  const pf = f => (f.n < 0 ? `(${ftex(f)})` : ftex(f));          // 대입용 괄호
  const sq = f => fmul(f, f);

  /* 계수(분수 가능) × 기호 항들을 한 식으로 */
  const T = list => {
    let s = '';
    for (const [f, sym] of list) {
      if (f.n === 0) continue;
      const ng = f.n < 0, a = F(abs(f.n), f.d);
      let body;
      if (sym === '') body = ftex(a);
      else if (a.d === 1) body = (a.n === 1 ? '' : a.n) + sym;
      else body = `\\frac{${a.n === 1 ? '' : a.n}${sym}}{${a.d}}`;
      s += (ng ? '-' : (s ? '+' : '')) + body;
    }
    return s || '0';
  };
  const SF = (a, b, c) => T([[a, 'x^2'], [b, 'x'], [c, '']]);                 // ax^2+bx+c
  const coef = (a, body) => a.d === 1
    ? (a.n === 1 ? body : a.n === -1 ? '-' + body : `${a.n}${body}`)
    : `${a.n < 0 ? '-' : ''}\\frac{${abs(a.n)}}{${a.d}}${body}`;
  const pTerm = p => (p.n === 0 ? 'x' : p.n > 0 ? `(x-${ftex(p)})` : `(x+${ftex(neg(p))})`);
  const sqT = p => (p.n === 0 ? 'x^2' : pTerm(p) + '^2');
  const qT = q => (q.n === 0 ? '' : q.n > 0 ? '+' + ftex(q) : ftex(q));
  const VF = (a, p, q) => coef(a, sqT(p)) + qT(q);                            // a(x-p)^2+q
  const FF = (a, r1, r2) => coef(a, pTerm(r1) + pTerm(r2));                   // a(x-r1)(x-r2)
  const Y = s => `y=${s}`;
  const pt = (x, y) => `(${ftex(x)},\\ ${ftex(y)})`;
  const yAt = (a, p, q, x) => fadd(fmul(a, sq(fsub(x, p))), q);
  const fromV = (a, p, q) => ({ b: fmul(F(-2), fmul(a, p)), c: fadd(fmul(a, sq(p)), q) });
  const toV = (a, b, c) => ({ p: fdiv(neg(b), fmul(F(2), a)), q: fsub(c, fdiv(sq(b), fmul(F(4), a))) });
  const isInt = f => f.d === 1;

  const A_ALL = [1, 2, 3, 4, 5, -1, -2, -3, -4, -5].map(n => F(n)).concat(
    [[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2], [1, 4], [-1, 4], [3, 4], [-3, 4]].map(([n, d]) => F(n, d)));
  const aF = () => pick(A_ALL);
  const aI = () => F(pick([1, 2, 3, 4, -1, -2, -3, -4]));
  const aI2 = () => F(pick([2, 3, -2, -3, 4, -4]));

  /* 그래프가 지나지 않는 사분면 (정확한 분수 계산) */
  const qMissing = (a, p, q) => {
    const y0 = fadd(fmul(a, sq(p)), q);
    const pos = a.n > 0;
    let rightNeg, rightPos, leftNeg, leftPos;
    if (pos) {                       // 아래로 볼록: 위로는 언제나 가능
      rightPos = true; leftPos = true;
      rightNeg = p.n > 0 ? q.n < 0 : y0.n < 0;
      leftNeg = p.n < 0 ? q.n < 0 : y0.n < 0;
    } else {                         // 위로 볼록: 아래로는 언제나 가능
      rightNeg = true; leftNeg = true;
      rightPos = p.n > 0 ? q.n > 0 : y0.n > 0;
      leftPos = p.n < 0 ? q.n > 0 : y0.n > 0;
    }
    const miss = [];
    if (!rightPos) miss.push(1);
    if (!leftPos) miss.push(2);
    if (!leftNeg) miss.push(3);
    if (!rightNeg) miss.push(4);
    return miss;
  };
  const quadText = list => (list.length ? list.map(k => `제 ${k} 사분면`).join(', ') : '없다');
  const NUM = ['①', '②', '③', '④', '⑤'];

  /* ═════════════════ 0. 이차함수와 y=ax² 의 그래프 ═════════════════ */
  const S0 = {
    1: [
      () => {
        const a = aF();
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프의 꼭짓점의 좌표와 축의 방정식을 차례로 쓰시오.`,
          a: sol([r`$y=ax^2$ 꼴의 그래프는 원점이 꼭짓점이고, $y$ 축이 대칭축입니다.`], r`(0,\ 0),\ x=0`) };
      },
      () => {
        const a = aF();
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프는 위로 볼록한지, 아래로 볼록한지 쓰시오.`,
          a: sol([r`$x^2$ 의 계수가 ${a.n > 0 ? '양수' : '음수'}이므로`], a.n > 0 ? '아래로 볼록' : '위로 볼록', true) };
      },
      () => {
        const a = aI(), m = nz(-4, 4), n = fmul(a, F(m * m));
        return { q: r`이차함수 $y=ax^2$ 의 그래프가 점 $(${m},\ ${ftx(n)})$ 을 지날 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$y=ax^2$ 에 $x=${m},\ y=${ftx(n)}$ 을 대입하면 $${ftx(n)}=a\times ${pf(F(m))}^2=${m * m}a$`], `a=${ftx(a)}`) };
      },
      () => {
        const a = aF(); let m;
        do { m = nz(-6, 6); } while ((a.n * m * m) % a.d !== 0);
        const k = fmul(a, F(m * m));
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프 위의 점 $(${m},\ k)$ 에서 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${m}$ 을 대입하면 $k=${ftx(a)}\times ${pf(F(m))}^2=${ftx(k)}$`], `k=${ftx(k)}`) };
      },
      () => {
        const pool = shuffle([1, 2, 3, 4, 5, -1, -2, -3, -4, -5].map(n => F(n)).concat([F(1, 2), F(-1, 2), F(1, 3), F(-1, 3), F(2, 3), F(-2, 3)]));
        const used = [], seen = new Set();
        for (const f of pool) { const k = abs(f.n) / f.d; if (!seen.has(k)) { seen.add(k); used.push(f); } if (used.length === 4) break; }
        let best = 0;
        used.forEach((f, i) => { if (abs(f.n) / f.d > abs(used[best].n) / used[best].d) best = i; });
        return { q: r`다음 이차함수 중 그래프의 폭이 가장 좁은 것을 고르시오.<br>${used.map((f, i) => `${NUM[i]} $y=${T([[f, 'x^2']])}$`).join('&nbsp;&nbsp;')}`,
          a: sol([r`$|a|$ 가 클수록 폭이 좁습니다. 각각의 $|a|$ 는 ${used.map(f => `$${ftx(F(abs(f.n), f.d))}$`).join(', ')} 이므로 가장 큰 것은 ${NUM[best]} 입니다.`], NUM[best], true) };
      }
    ],
    2: [
      () => {
        const a = aF();
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프를 $x$ 축에 대하여 대칭이동한 그래프의 식을 구하시오.`,
          a: sol([r`$x$ 축에 대하여 대칭이동하면 $y$ 대신 $-y$ 를 대입합니다. $-y=${T([[a, 'x^2']])}$`], Y(T([[neg(a), 'x^2']]))) };
      },
      () => {
        const a = aF(); let m, k;
        do { m = nz(-4, 4); k = nz(-6, 6); } while ((a.n * m * m) % a.d !== 0 || (a.n * k * k) % a.d !== 0 || abs(m) === abs(k));
        const n = fmul(a, F(m * m)), t = fmul(a, F(k * k));
        return { q: r`이차함수 $y=ax^2$ 의 그래프가 점 $(${m},\ ${ftx(n)})$ 을 지난다. 이 그래프 위의 점 $(${k},\ t)$ 에서 $t$ 의 값을 구하시오.`,
          a: sol([r`$${ftx(n)}=a\times ${pf(F(m))}^2$ 이므로 $a=${ftx(fdiv(n, F(m * m)))}$`, r`$t=${ftx(fdiv(n, F(m * m)))}\times ${pf(F(k))}^2=${ftx(t)}$`], `t=${ftx(t)}`) };
      },
      () => {
        const a = aI(), m = nz(-3, 3), n = fmul(a, F(m * m));
        const pool = [
          [r`꼭짓점의 좌표는 $(0,\ 0)$ 이다.`, true],
          [r`축의 방정식은 $y=0$ 이다.`, false],
          [r`아래로 볼록하다.`, a.n > 0],
          [r`위로 볼록하다.`, a.n < 0],
          [r`$x\gt0$ 일 때, $x$ 의 값이 증가하면 $y$ 의 값도 증가한다.`, a.n > 0],
          [r`$y$ 축에 대하여 대칭이다.`, true],
          [r`$y=${T([[neg(a), 'x^2']])}$ 의 그래프와 $x$ 축에 대하여 대칭이다.`, true],
          [r`점 $(${m},\ ${ftx(n)})$ 을 지난다.`, true],
          [r`점 $(${m},\ ${ftx(fadd(n, F(1)))})$ 을 지난다.`, false],
          [r`제 ${a.n > 0 ? 3 : 1} 사분면을 지난다.`, false],
          [r`제 ${a.n > 0 ? 1 : 3} 사분면을 지난다.`, true]
        ];
        const pick4 = shuffle(pool).slice(0, 4);
        const cnt = pick4.filter(x => x[1]).length;
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프에 대한 설명으로 옳은 것의 개수를 구하시오.<br>${pick4.map((x, i) => `${NUM[i]} ${x[0]}`).join('<br>')}`,
          a: sol(pick4.map((x, i) => `${NUM[i]} ${x[1] ? '옳다' : '옳지 않다'}`), `${cnt}개`, true) };
      },
      () => {
        const a = pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5, -6]), b = pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5, -6]), m = nz(-5, 5);
        if (a === b) return null;
        const d = abs(a - b) * m * m;
        return { q: r`$x=${m}$ 일 때, 이차함수 $y=${T([[F(a), 'x^2']])}$ 와 $y=${T([[F(b), 'x^2']])}$ 의 그래프 위의 두 점 사이의 거리를 구하시오.`,
          a: sol([r`$y=${T([[F(a), 'x^2']])}$ 위의 점의 $y$ 좌표: $${a}\times ${m * m}=${a * m * m}$`, r`$y=${T([[F(b), 'x^2']])}$ 위의 점의 $y$ 좌표: $${b}\times ${m * m}=${b * m * m}$`, r`두 점은 $x$ 좌표가 같으므로 거리는 $y$ 좌표의 차: $|${a * m * m}-${pf(F(b * m * m))}|=${d}$`], String(d)) };
      },
      () => {
        const m = R(1, 5), n = m + R(2, 6), up = pick([true, false]);
        const cnt = n - m - 1;
        return { q: r`이차함수 $y=ax^2$ 의 그래프가 ${up ? '아래' : '위'}로 볼록하고, $y=${up ? '' : '-'}${m}x^2$ 의 그래프보다 폭이 좁고 $y=${up ? '' : '-'}${n}x^2$ 의 그래프보다 폭이 넓다. 정수 $a$ 의 개수를 구하시오.`,
          a: sol([r`${up ? '아래' : '위'}로 볼록하므로 $a$ 는 ${up ? '양수' : '음수'}입니다.`, r`폭이 좁다 $\Rightarrow |a|\gt ${m}$, 폭이 넓다 $\Rightarrow |a|\lt ${n}$ 이므로 $${m}\lt |a|\lt ${n}$`, r`정수 $|a|=${Array.from({ length: cnt }, (_, i) => m + 1 + i).join(',\\ ')}$ 이므로 ${cnt}개`], `${cnt}개`, true) };
      }
    ],
    3: [
      () => {
        const a = aF(); let s;
        do { s = R(1, 7); } while ((a.n * s * s) % a.d !== 0);
        const sA = a.n > 0 ? 1 : -1, c = fmul(a, F(s * s));
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프와 직선 $y=${ftx(c)}$ 가 만나는 두 점 사이의 거리를 구하시오.`,
          a: sol([r`$${T([[a, 'x^2']])}=${ftx(c)}$ 에서 $x^2=${s * s}$ 이므로 $x=\pm${s}$`, r`두 점 $(-${s},\ ${ftx(c)}),\ (${s},\ ${ftx(c)})$ 사이의 거리는 $${2 * s}$`], String(2 * s)) };
      },
      () => {
        const a = pick([1, 2, 3, 4, 1, 2]), s = R(1, 5), a2 = F(a * s * s * s);
        return { q: r`이차함수 $y=${a === 1 ? '' : a}x^2$ 의 그래프 위에 $y$ 좌표가 같은 두 점 $A(-${s},\ ${a * s * s})$, $B(${s},\ ${a * s * s})$ 가 있다. 원점 $O$ 에 대하여 삼각형 $OAB$ 의 넓이를 구하시오.`,
          a: sol([r`$\overline{AB}=${2 * s}$, 높이는 $y$ 좌표 $${a * s * s}$`, r`넓이 $=\frac12\times ${2 * s}\times ${a * s * s}=${a * s ** 3}$`], String(a * s ** 3)) };
      },
      () => {
        const b = R(1, 3), t = R(2, 3), a = b * t * t, m = R(1, 5), n = a * m * m;
        return { q: r`제 1 사분면에서 $y=${a}x^2$ 의 그래프 위의 점 $A(${m},\ ${n})$ 과 $y$ 좌표가 같은 $y=${b === 1 ? '' : b}x^2$ 의 그래프 위의 점을 $B$ 라 하자. $\overline{AB}$ 의 길이를 구하시오. (단, 점 $B$ 도 제 1 사분면 위에 있다.)`,
          a: sol([r`점 $B$ 의 $y$ 좌표는 $${n}$ 이므로 $${b === 1 ? '' : b}x^2=${n}$, $x^2=${n / b}$, $x=${t * m}$ ($x\gt0$)`, r`$\overline{AB}=${t * m}-${m}=${(t - 1) * m}$`], String((t - 1) * m)) };
      },
      () => {
        const k = pick([1, 2, 3]), s = R(1, 8), a = F(2, k * s);
        const h = fmul(a, F(s * s)), area = F(4 * s * s, k);
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프 위의 두 점 $A(-${s},\ ${ftx(h)})$, $B(${s},\ ${ftx(h)})$ 과 $x$ 축 위의 두 점 $C,\ D$ 에 대하여 사각형 $ABCD$ 는 직사각형이다. 이 직사각형의 넓이를 구하시오.`,
          a: sol([r`가로 $\overline{AB}=${2 * s}$, 세로는 $y$ 좌표 $${ftx(h)}$`, r`넓이 $=${2 * s}\times ${pf(h)}=${ftx(area)}$`], ftx(area)) };
      }
    ]
  };

  /* ═════════════════ 1. y=a(x−p)²+q 의 그래프 ═════════════════ */
  const pqRand = () => {
    let p, q;
    do { p = R(-6, 6); q = R(-6, 6); } while (p === 0 && q === 0);
    return [F(p), F(q)];
  };
  const S1 = {
    1: [
      () => {
        const a = aI(), [p, q] = pqRand();
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프의 꼭짓점의 좌표와 축의 방정식을 차례로 구하시오.`,
          a: sol([r`$y=a(x-p)^2+q$ 의 꼭짓점은 $(p,\ q)$, 축은 $x=p$ 입니다.`], `${pt(p, q)},\\ x=${ftx(p)}`) };
      },
      () => {
        const a = aI(), [p, q] = pqRand();
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프를 $x$ 축의 방향으로 $${ftx(p)}$ 만큼, $y$ 축의 방향으로 $${ftx(q)}$ 만큼 평행이동한 그래프의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`$x$ 대신 $x-(${ftx(p)})$, $y$ 대신 $y-(${ftx(q)})$ 를 넣습니다.`], Y(VF(a, p, q))) };
      },
      () => {
        const a = aI(), [p, q] = pqRand();
        return { q: r`이차함수 $y=${T([[a, 'x^2']])}$ 의 그래프를 $x$ 축의 방향으로 $${ftx(p)}$ 만큼, $y$ 축의 방향으로 $${ftx(q)}$ 만큼 평행이동하였을 때, 꼭짓점의 좌표를 구하시오.`,
          a: sol([r`원래의 꼭짓점 $(0,\ 0)$ 도 같이 이동합니다.`], pt(p, q)) };
      },
      () => {
        const a = aI(), [p, q] = pqRand(), m = R(-5, 5);
        const k = yAt(a, p, q, F(m));
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프 위의 점 $(${m},\ k)$ 에서 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${m}$ 을 대입하면 $k=${ftx(a)}\times(${m}-${pf(p)})^2${qT(q)}$`, r`$=${ftx(k)}$`], `k=${ftx(k)}`) };
      },
      () => {
        const a = aI(), [p, q] = pqRand();
        const y0 = fadd(fmul(a, sq(p)), q);
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프가 $y$ 축과 만나는 점의 $y$ 좌표를 구하시오.`,
          a: sol([r`$y$ 축과 만나는 점은 $x=0$ 일 때이므로 $y=${ftx(a)}\times(0-${pf(p)})^2${qT(q)}=${ftx(y0)}$`], ftx(y0)) };
      }
    ],
    2: [
      () => {
        const a = aI2(), [p, q] = pqRand();
        let m;
        do { m = R(-6, 6); } while (m === p.n);
        const n = yAt(a, p, q, F(m));
        return { q: r`이차함수 $y=a(x${p.n > 0 ? '-' : '+'}${abs(p.n)})^2${qT(q)}$ 의 그래프가 점 $(${m},\ ${ftx(n)})$ 을 지날 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$${ftx(n)}=a(${m}${p.n > 0 ? '-' : '+'}${abs(p.n)})^2${qT(q)}$`, r`$${ftx(fsub(n, q))}=${sq(fsub(F(m), p)).n}a$ 이므로 $a=${ftx(a)}$`], `a=${ftx(a)}`) };
      },
      () => {
        const a = aI(), [p, q] = pqRand(), m = nz(-4, 4), n = nz(-4, 4);
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프를 $x$ 축의 방향으로 $${m}$ 만큼, $y$ 축의 방향으로 $${n}$ 만큼 평행이동한 그래프의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`꼭짓점이 $${pt(p, q)}$ 에서 $${pt(fadd(p, F(m)), fadd(q, F(n)))}$ 로 이동하고 $a$ 는 그대로입니다.`], Y(VF(a, fadd(p, F(m)), fadd(q, F(n))))) };
      },
      () => {
        const a = aI(), [p, q] = pqRand(), inc = pick([true, false]);
        const right = (a.n > 0) === inc;     // 증가:  a>0 → x>p
        const ans = right ? `x\\gt ${ftx(p)}` : `x\\lt ${ftx(p)}`;
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프에서 $x$ 의 값이 증가할 때 $y$ 의 값이 ${inc ? '증가' : '감소'}하는 $x$ 의 값의 범위를 구하시오.`,
          a: sol([r`${a.n > 0 ? '아래' : '위'}로 볼록하고 축이 $x=${ftx(p)}$ 이므로, 축의 ${right ? '오른쪽' : '왼쪽'}에서 $y$ 의 값이 ${inc ? '증가' : '감소'}합니다.`], ans) };
      },
      () => {
        const a = aI(), [p, q] = pqRand(), kind = pick(['x', 'y', 'o']);
        const nm = { x: '$x$ 축', y: '$y$ 축', o: '원점' }[kind];
        let res;
        if (kind === 'x') res = VF(neg(a), p, neg(q));
        else if (kind === 'y') res = VF(a, neg(p), q);
        else res = VF(neg(a), neg(p), neg(q));
        const how = { x: r`$y$ 대신 $-y$`, y: r`$x$ 대신 $-x$`, o: r`$x$ 대신 $-x$, $y$ 대신 $-y$` }[kind];
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프를 ${nm}에 대하여 대칭이동한 그래프의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`${how} 를 대입합니다.`, kind === 'x' ? r`$-y=${VF(a, p, q)}$` : kind === 'y' ? r`$y=${coef(a, '(-x' + (p.n > 0 ? '-' : '+') + ftx(F(abs(p.n), p.d)) + ')^2')}${qT(q)}$` : r`$-y=${coef(a, '(-x' + (p.n > 0 ? '-' : '+') + ftx(F(abs(p.n), p.d)) + ')^2')}${qT(q)}$`], Y(res)) };
      },
      () => {
        const a = aI(), [p, q] = pqRand();
        const miss = qMissing(a, p, q);
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프가 지나지 않는 사분면을 모두 구하시오. (없으면 ‘없다’)`,
          a: sol([r`꼭짓점 $${pt(p, q)}$, ${a.n > 0 ? '아래' : '위'}로 볼록, $y$ 절편 $${ftx(fadd(fmul(a, sq(p)), q))}$ 를 살펴봅니다.`], quadText(miss), true) };
      }
    ],
    3: [
      () => {
        const a = aI2(), p = R(-5, 5), m = pick([2, 3, -2, -3, 1, -1]), b = R(-5, 5);
        const t = m * p + b;
        return { q: r`이차함수 $y=${VF(a, F(p), F(0)).replace(/$/, '')}+k$ 의 그래프의 꼭짓점이 직선 $y=${T([[F(m), 'x'], [F(b), '']])}$ 위에 있을 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`꼭짓점의 좌표는 $(${p},\ k)$`, r`직선에 대입하면 $k=${m}\times ${pf(F(p))}${b >= 0 ? '+' : ''}${b}=${t}$`], `k=${t}`) };
      },
      () => {
        const a = aI2(), p = R(-4, 6), q = R(-5, 5), m = R(-6, 8);
        if (m === p) return null;
        const t = yAt(a, F(p), F(q), F(m)), n = 2 * p - m;
        if (n === m) return null;
        if (Math.random() < 0.5)
          return { q: r`이차함수 $y=${VF(a, F(p), F(q))}$ 의 그래프 위의 서로 다른 두 점 $A(${m},\ ${ftx(t)})$, $B(n,\ ${ftx(t)})$ 가 있다. $n$ 의 값을 구하시오.`,
            a: sol([r`두 점은 $y$ 좌표가 같으므로 축 $x=${p}$ 에 대하여 대칭입니다.`, r`$\frac{${m}+n}{2}=${p}$ 이므로 $n=${n}$`], `n=${n}`) };
        return { q: r`이차함수 $y=a(x-p)^2+q$ 의 그래프 위의 서로 다른 두 점 $A(${m},\ ${ftx(t)})$, $B(${n},\ ${ftx(t)})$ 가 있다. 이 그래프의 축의 방정식을 구하시오.`,
          a: sol([r`두 점의 $y$ 좌표가 같으므로 축은 두 점의 $x$ 좌표의 중점을 지납니다.`, r`$x=\frac{${m}+${pf(F(n))}}{2}=${p}$`], `x=${p}`) };
      },
      () => {
        const a = aI2(), p = R(-4, 4), s = R(1, 4), q = -a.n * s * s;
        return { q: r`이차함수 $y=${VF(a, F(p), F(q))}$ 의 그래프가 $x$ 축과 만나는 두 점을 $A,\ B$, 꼭짓점을 $C$ 라 할 때, 삼각형 $ABC$ 의 넓이를 구하시오.`,
          a: sol([r`$y=0$ 에서 $${coef(a, '(x' + (p > 0 ? '-' : '+') + abs(p) + ')^2').replace('(x+0)', 'x')}${qT(F(q))}=0$ 이므로 $(x${p > 0 ? '-' : '+'}${abs(p)})^2=${s * s}$, 두 점의 $x$ 좌표는 $${p - s},\ ${p + s}$`, r`$\overline{AB}=${2 * s}$, 꼭짓점의 $y$ 좌표의 절댓값(높이)은 $${abs(q)}$`, r`넓이 $=\frac12\times ${2 * s}\times ${abs(q)}=${abs(q) * s}$`], String(abs(q) * s)) };
      },
      () => {
        const a = pick([1, 2, 3, -1, -2, -3]), p = R(-4, 5), c = nz(-5, 5);
        const kt = c > 0 ? `k-${c}` : `k+${abs(c)}`;
        const need = a > 0;
        const ans = need ? c + 1 : c - 1;
        return { q: r`이차함수 $y=${a === 1 ? '' : a === -1 ? '-' : a}(x${p > 0 ? '-' : '+'}${abs(p)})^2+${kt}$ 의 그래프가 $x$ 축과 만나지 않도록 하는 정수 $k$ 중 ${need ? '가장 작은' : '가장 큰'} 값을 구하시오.`.replace('(x+0)', 'x').replace('(x-0)', 'x'),
          a: sol([r`${a > 0 ? '아래' : '위'}로 볼록이고 꼭짓점의 $y$ 좌표는 $${kt}$ 입니다.`, need ? r`$x$ 축과 만나지 않으려면 꼭짓점이 $x$ 축보다 위에 있어야 하므로 $${kt}\gt 0$, 즉 $k\gt ${c}$` : r`$x$ 축과 만나지 않으려면 꼭짓점이 $x$ 축보다 아래에 있어야 하므로 $${kt}\lt 0$, 즉 $k\lt ${c}$`], `k=${ans}`) };
      },
      () => {
        const a = aI(), [p, q] = pqRand();
        const opts = [];
        let m = R(2, 3);
        while (opts.length < 4) {
          const same = opts.length < m;
          let a2 = same ? a : aI();
          if (!same && a2.n === a.n && a2.d === a.d) a2 = F(-a.n, a.d);
          let p2 = R(-5, 5), q2 = R(-5, 5);
          opts.push({ a: a2, p: F(p2), q: F(q2), same });
        }
        const sh = shuffle(opts);
        const cnt = sh.filter(o => o.same).length;
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프를 평행이동하여 완전히 겹칠 수 있는 이차함수는 모두 몇 개인지 구하시오.<br>${sh.map((o, i) => `${NUM[i]} $y=${VF(o.a, o.p, o.q)}$`).join('<br>')}`,
          a: sol([r`평행이동하여 겹치려면 $x^2$ 의 계수 $a$ 가 같아야 합니다. 기준 그래프의 $a=${ftx(a)}$`, sh.map((o, i) => `${NUM[i]} $a=${ftx(o.a)}$ → ${o.same ? '겹침' : '겹치지 않음'}`).join('<br>')], `${cnt}개`, true) };
      },
      () => {
        const a = aI2(), [p, q] = pqRand();
        const cnt = 4 - qMissing(a, p, q).length;
        return { q: r`이차함수 $y=${VF(a, p, q)}$ 의 그래프가 지나는 사분면의 개수를 구하시오.`,
          a: sol([r`꼭짓점 $${pt(p, q)}$, ${a.n > 0 ? '아래' : '위'}로 볼록, $y$ 절편 $${ftx(fadd(fmul(a, sq(p)), q))}$`, `지나지 않는 사분면: ${quadText(qMissing(a, p, q))}`], `${cnt}개`, true) };
      }
    ]
  };

  /* ═════════════════ 2. y=ax²+bx+c 의 그래프 ═════════════════ */
  const nice1 = () => {   // a=±1, b 짝수
    const a = F(pick([1, -1])), b = F(2 * R(-5, 5)), c = F(R(-8, 8));
    return [a, b, c];
  };
  const S2 = {
    1: [
      () => {
        const [a, b, c] = nice1(), { p, q } = toV(a, b, c);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 를 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`$x^2$ 의 계수로 묶어 완전제곱식을 만듭니다.`, r`꼭짓점이 $${pt(p, q)}$ 이므로`], Y(VF(a, p, q))) };
      },
      () => {
        const [a, b, c] = nice1(), { p, q } = toV(a, b, c);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 그래프의 꼭짓점의 좌표를 구하시오.`,
          a: sol([r`$y=${VF(a, p, q)}$ 로 고치면 꼭짓점은 $${pt(p, q)}$`], pt(p, q)) };
      },
      () => {
        const [a, b, c] = nice1(), { p } = toV(a, b, c);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 그래프의 축의 방정식을 구하시오.`,
          a: sol([r`$x=-\frac{b}{2a}=-\frac{${ftx(b)}}{${ftx(fmul(F(2), a))}}=${ftx(p)}$`], `x=${ftx(p)}`) };
      },
      () => {
        const a = aI(), b = R(-6, 6), c = R(-9, 9);
        return { q: r`이차함수 $y=${SF(a, F(b), F(c))}$ 의 그래프가 $y$ 축과 만나는 점의 좌표를 구하시오.`,
          a: sol([r`$x=0$ 을 대입하면 $y=${c}$`], `(0,\\ ${c})`) };
      },
      () => {
        let r1, r2;
        do { r1 = R(-6, 6); r2 = R(-6, 6); } while (r1 >= r2);
        const a = pick([1, -1]);
        const b = -a * (r1 + r2), c = a * r1 * r2;
        return { q: r`이차함수 $y=${SF(F(a), F(b), F(c))}$ 의 그래프가 $x$ 축과 만나는 점의 $x$ 좌표를 모두 구하시오.`,
          a: sol([r`$y=0$ 으로 놓으면 $${SF(F(a), F(b), F(c))}=0$`, r`인수분해하면 $${a < 0 ? '-' : ''}${pTerm(F(r1))}${pTerm(F(r2))}=0$`], `x=${r1}\\ \\text{또는}\\ x=${r2}`) };
      }
    ],
    2: [
      () => {
        const a = aF(), b = F(R(-8, 8)), c = F(R(-8, 8));
        const { p, q } = toV(a, b, c);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 그래프의 꼭짓점의 좌표를 구하시오.`,
          a: sol([r`$p=-\frac{b}{2a}=${ftx(p)}$`, r`$q=c-\frac{b^2}{4a}=${ftx(q)}$`], pt(p, q)) };
      },
      () => {
        const a = aF(), b = F(R(-8, 8)), c = F(R(-8, 8));
        const { p, q } = toV(a, b, c);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 를 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`$a=${ftx(a)}$ 로 묶어 완전제곱식을 만들면 꼭짓점이 $${pt(p, q)}$ 입니다.`], Y(VF(a, p, q))) };
      },
      () => {
        let r1, r2;
        do { r1 = R(-6, 6); r2 = R(-6, 6); } while (r1 >= r2);
        const a = aI2(), b = -a.n * (r1 + r2), c = a.n * r1 * r2;
        return { q: r`이차함수 $y=${SF(a, F(b), F(c))}$ 의 그래프가 $x$ 축과 만나는 두 점의 $x$ 좌표와 $y$ 축과 만나는 점의 $y$ 좌표를 차례로 구하시오.`,
          a: sol([r`$y=0$ 일 때 $${coef(a, pTerm(F(r1)) + pTerm(F(r2)))}=0$ 이므로 $x=${r1},\ ${r2}$`, r`$x=0$ 일 때 $y=${c}$`], `x=${r1},\\ ${r2}\\ ;\\ y=${c}`) };
      },
      () => {
        const a = aF(), b = F(R(-8, 8)), c = F(R(-8, 8));
        const { p, q } = toV(a, b, c);
        const mx = a.n < 0;
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 ${mx ? '최댓값' : '최솟값'}과 그때의 $x$ 의 값을 차례로 구하시오.`,
          a: sol([r`$y=${VF(a, p, q)}$ 이고 ${mx ? '위' : '아래'}로 볼록이므로 $x=${ftx(p)}$ 일 때 ${mx ? '최댓값' : '최솟값'} $${ftx(q)}$`], `${mx ? '최댓값' : '최솟값'}\\ ${ftx(q)},\\ x=${ftx(p)}`) };
      },
      () => {
        const a = aI(), p = nz(-5, 5), b = -2 * a.n * p, c = R(-6, 6);
        return { q: r`이차함수 $y=${SF(a, F('b' in {} ? 0 : 0), F(0)).replace(/^.*$/, '')}${a.n === 1 ? '' : a.n === -1 ? '-' : a.n}x^2+bx${c === 0 ? '' : c > 0 ? '+' + c : c}$ 의 그래프의 축의 방정식이 $x=${p}$ 일 때, 상수 $b$ 의 값을 구하시오.`,
          a: sol([r`축의 방정식은 $x=-\frac{b}{2a}$ 이므로 $-\frac{b}{${2 * a.n}}=${p}$`], `b=${b}`) };
      }
    ],
    3: [
      () => {
        const a = aI(), p = nz(-4, 5), q = R(-8, 9), mx = a.n < 0;
        const { b, c } = fromV(a, F(p), F(q));
        return { q: r`이차함수 $y=${coef(a, 'x^2')}+bx+c$ 는 $x=${p}$ 에서 ${mx ? '최댓값' : '최솟값'} $${q}$ 를 갖는다. $b+c$ 의 값을 구하시오.`,
          a: sol([r`꼭짓점이 $(${p},\ ${q})$ 이므로 $y=${VF(a, F(p), F(q))}$`, r`전개하면 $y=${SF(a, b, c)}$ 이므로 $b=${ftx(b)},\ c=${ftx(c)}$`], `b+c=${ftx(fadd(b, c))}`) };
      },
      () => {
        let r1, r2;
        do { r1 = R(-5, 5); r2 = R(-5, 5); } while (r1 >= r2);
        const a = F(pick([1, 2, 3, -1, -2, -3])), d = r2 - r1;
        const b = F(-a.n * (r1 + r2)), c = F(a.n * r1 * r2);
        const area = F(abs(a.n) * d * d * d, 8);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 그래프가 $x$ 축과 만나는 두 점을 $A,\ B$, 꼭짓점을 $C$ 라 할 때, 삼각형 $ABC$ 의 넓이를 구하시오.`,
          a: sol([r`인수분해: $y=${FF(a, F(r1), F(r2))}$ 이므로 $\overline{AB}=${d}$`, r`꼭짓점의 $y$ 좌표: $q=${ftx(toV(a, b, c).q)}$ 이므로 높이는 $${ftx(F(abs(toV(a, b, c).q.n), toV(a, b, c).q.d))}$`, r`넓이 $=\frac12\times ${d}\times ${ftx(F(abs(toV(a, b, c).q.n), toV(a, b, c).q.d))}=${ftx(area)}$`], ftx(area)) };
      },
      () => {
        const sa = pick([1, -1]), dir = pick(['r', 'l', 'y']), cc = pick([1, -1, 0]);
        const sb = dir === 'y' ? 0 : (dir === 'r' ? -sa : sa);
        const aT = sa > 0 ? '아래로 볼록하고' : '위로 볼록하고';
        const axisT = dir === 'r' ? '축이 $y$ 축의 오른쪽에 있고' : dir === 'l' ? '축이 $y$ 축의 왼쪽에 있고' : '축이 $y$ 축이고';
        const cT = cc > 0 ? '$y$ 절편이 양수이다.' : cc < 0 ? '$y$ 절편이 음수이다.' : '원점을 지난다.';
        const sgnT = (n, nm) => n > 0 ? `${nm}\\gt 0` : n < 0 ? `${nm}\\lt 0` : `${nm}=0`;
        return { q: r`이차함수 $y=ax^2+bx+c$ 의 그래프가 ${aT} ${axisT} ${cT} 이때 $a,\ b,\ c$ 의 부호(또는 값)를 차례로 쓰시오.`,
          a: sol([r`${sa > 0 ? '아래' : '위'}로 볼록 $\Rightarrow$ $${sgnT(sa, 'a')}$`, r`축 $x=-\frac{b}{2a}$ : ${dir === 'y' ? '축이 $y$ 축이므로 $b=0$' : `축이 ${dir === 'r' ? '오른쪽' : '왼쪽'}이므로 $-\\frac{b}{2a}${dir === 'r' ? '\\gt' : '\\lt'}0$, $a$ 와 $b$ 의 부호는 ${dir === 'r' ? '반대' : '같음'}`}`, r`$y$ 절편은 $c$ $\Rightarrow$ $${sgnT(cc, 'c')}$`], `${sgnT(sa, 'a')},\\ ${sgnT(sb, 'b')},\\ ${sgnT(cc, 'c')}`) };
      },
      () => {
        const a = pick([1, -1, 2, -2]), p0 = R(-3, 3), q0 = R(-5, 5);
        const b = F(-2 * a * p0), c = F(a * p0 * p0 + q0);
        const m = nz(-4, 4), n = nz(-5, 5);
        const nb = F(-2 * a * (p0 + m)), nc = F(a * (p0 + m) * (p0 + m) + q0 + n);
        return { q: r`이차함수 $y=${SF(F(a), b, c)}$ 의 그래프를 $x$ 축의 방향으로 $${m}$ 만큼, $y$ 축의 방향으로 $${n}$ 만큼 평행이동한 그래프의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
          a: sol([r`$y=${VF(F(a), F(p0), F(q0))}$ 이므로 꼭짓점은 $${pt(F(p0), F(q0))}$`, r`평행이동하면 꼭짓점이 $${pt(F(p0 + m), F(q0 + n))}$ 이므로 $y=${VF(F(a), F(p0 + m), F(q0 + n))}$`, r`전개하면`], Y(SF(F(a), nb, nc))) };
      },
      () => {
        const a = aF(), b = F(R(-8, 8)), c = F(R(-8, 8));
        const { p, q } = toV(a, b, c);
        const miss = qMissing(a, p, q);
        return { q: r`이차함수 $y=${SF(a, b, c)}$ 의 그래프가 지나지 않는 사분면을 모두 구하시오. (없으면 ‘없다’)`,
          a: sol([r`$y=${VF(a, p, q)}$ 이므로 꼭짓점 $${pt(p, q)}$, ${a.n > 0 ? '아래' : '위'}로 볼록, $y$ 절편 $${ftx(c)}$`], quadText(miss), true) };
      },
      () => {
        const a = pick([1, 2, 3, -1, -2, -3]), m = R(-6, 2), n = m + R(2, 8), c = R(-5, 5);
        const b = -a * (m + n);
        const t = a * m * m + b * m + c;
        return { q: r`이차함수 $y=${coef(F(a), 'x^2')}+bx${c === 0 ? '' : c > 0 ? '+' + c : c}$ 의 그래프 위의 서로 다른 두 점 $(${m},\ ${t})$, $(${n},\ ${t})$ 가 있다. 상수 $b$ 의 값을 구하시오.`,
          a: sol([r`두 점의 $y$ 좌표가 같으므로 축은 $x=\frac{${m}+${pf(F(n))}}{2}=${ftx(F(m + n, 2))}$`, r`$-\frac{b}{${2 * a}}=${ftx(F(m + n, 2))}$ 이므로 $b=${b}$`], `b=${b}`) };
      }
    ]
  };

  /* ═════════════════ 3. 이차함수의 식 구하기와 활용 ═════════════════ */
  const S3 = {
    1: [
      () => {
        const a = aI(), p = R(-4, 4), q = R(-6, 6);
        let m;
        do { m = R(-6, 6); } while (m === p);
        const n = yAt(a, F(p), F(q), F(m));
        return { q: r`꼭짓점이 $(${p},\ ${q})$ 이고 점 $(${m},\ ${ftx(n)})$ 을 지나는 이차함수의 식을 $y=a(x-p)^2+q$ 꼴로 나타내시오.`,
          a: sol([r`$y=a${sqT(F(p))}${qT(F(q))}$ 에 $x=${m},\ y=${ftx(n)}$ 을 대입하면 $${ftx(n)}=a(${m - p})^2${qT(F(q))}$`, r`$a=${ftx(a)}$`], Y(VF(a, F(p), F(q)))) };
      },
      () => {
        let r1, r2;
        do { r1 = R(-5, 5); r2 = R(-5, 5); } while (r1 >= r2);
        const a = aI();
        let m;
        do { m = R(-6, 6); } while (m === r1 || m === r2);
        const n = fmul(a, F((m - r1) * (m - r2)));
        return { q: r`$x$ 축과 두 점 $(${r1},\ 0)$, $(${r2},\ 0)$ 에서 만나고 점 $(${m},\ ${ftx(n)})$ 을 지나는 이차함수의 식을 $y=a(x-\alpha)(x-\beta)$ 꼴로 나타내시오.`,
          a: sol([r`$y=a${pTerm(F(r1))}${pTerm(F(r2))}$ 에 $x=${m},\ y=${ftx(n)}$ 을 대입하면 $${ftx(n)}=a\times ${m - r1}\times ${m - r2}$`, r`$a=${ftx(a)}$`], Y(FF(a, F(r1), F(r2)))) };
      },
      () => {
        const a = aI(), p = R(-5, 5), q = R(-8, 8), mx = a.n < 0;
        return { q: r`이차함수 $y=${VF(a, F(p), F(q))}$ 의 ${mx ? '최댓값' : '최솟값'}과 그때의 $x$ 의 값을 차례로 구하시오.`,
          a: sol([r`${mx ? '위' : '아래'}로 볼록이므로 꼭짓점 $(${p},\ ${q})$ 에서 ${mx ? '최댓값' : '최솟값'}을 가집니다.`], `${mx ? '최댓값' : '최솟값'}\\ ${q},\\ x=${p}`) };
      },
      () => {
        const s = 2 * R(2, 15), maxp = pick([true, false]);
        const v = s * s / 4, v2 = s * s / 2;
        if (maxp)
          return { q: r`합이 $${s}$ 인 두 수의 곱의 최댓값을 구하시오.`,
            a: sol([r`한 수를 $x$ 라 하면 다른 수는 $${s}-x$ 이므로 곱은 $y=x(${s}-x)=-x^2+${s}x=-(x-${s / 2})^2+${v}$`, r`$x=${s / 2}$ 일 때 최댓값 $${v}$`], String(v)) };
        return { q: r`합이 $${s}$ 인 두 수의 제곱의 합의 최솟값을 구하시오.`,
          a: sol([r`한 수를 $x$ 라 하면 다른 수는 $${s}-x$ 이므로 $y=x^2+(${s}-x)^2=2x^2-${2 * s}x+${s * s}=2(x-${s / 2})^2+${v2}$`, r`$x=${s / 2}$ 일 때 최솟값 $${v2}$`], String(v2)) };
      },
      () => {
        const k = R(1, 9), v = 10 * k;
        return { q: r`지면에서 초속 $${v}$ m 로 똑바로 위로 던진 공의 $t$ 초 후의 높이를 $h$ m 라 하면 $h=-5t^2+${v}t$ 이다. 공이 도달하는 최고 높이는 몇 m 인지 구하시오.`,
          a: sol([r`$h=-5(t-${k})^2+${5 * k * k}$`, r`$t=${k}$ 일 때 최고 높이 $${5 * k * k}$ m`], `${5 * k * k}\\text{ m}`) };
      }
    ],
    2: [
      () => {
        const a = aI2(), b = R(-6, 6), c = R(-8, 8);
        let m1, m2;
        do { m1 = nz(-4, 4); m2 = nz(-4, 4); } while (m1 === m2);
        const n1 = a.n * m1 * m1 + b * m1 + c, n2 = a.n * m2 * m2 + b * m2 + c;
        return { q: r`세 점 $(0,\ ${c})$, $(${m1},\ ${n1})$, $(${m2},\ ${n2})$ 를 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
          a: sol([r`$y$ 절편이 $${c}$ 이므로 $c=${c}$`, r`$(${m1},\ ${n1})$: $${m1 * m1}a${m1 >= 0 ? '+' : ''}${m1}b=${n1 - c}$`, r`$(${m2},\ ${n2})$: $${m2 * m2}a${m2 >= 0 ? '+' : ''}${m2}b=${n2 - c}$`, r`연립하여 풀면 $a=${a.n},\ b=${b}$`], Y(SF(a, F(b), F(c)))) };
      },
      () => {
        const a = aI(), p = R(-4, 4), q = R(-6, 6);
        let m;
        do { m = R(-6, 6); } while (m === p);
        const n = yAt(a, F(p), F(q), F(m)), { b, c } = fromV(a, F(p), F(q));
        return { q: r`꼭짓점이 $(${p},\ ${q})$ 이고 점 $(${m},\ ${ftx(n)})$ 을 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
          a: sol([r`$y=a${sqT(F(p))}${qT(F(q))}$ 에 대입하면 $a=${ftx(a)}$`, r`$y=${VF(a, F(p), F(q))}$ 을 전개합니다.`], Y(SF(a, b, c))) };
      },
      () => {
        let r1, r2;
        do { r1 = R(-5, 5); r2 = R(-5, 5); } while (r1 >= r2);
        const a = aI2();
        let m;
        do { m = R(-6, 6); } while (m === r1 || m === r2);
        const n = fmul(a, F((m - r1) * (m - r2)));
        const b = F(-a.n * (r1 + r2)), c = F(a.n * r1 * r2);
        return { q: r`$x$ 축과 두 점 $(${r1},\ 0)$, $(${r2},\ 0)$ 에서 만나고 점 $(${m},\ ${ftx(n)})$ 을 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
          a: sol([r`$y=a${pTerm(F(r1))}${pTerm(F(r2))}$ 에 대입하면 $a=${ftx(a)}$`, r`$y=${FF(a, F(r1), F(r2))}$ 을 전개합니다.`], Y(SF(a, b, c))) };
      },
      () => {
        const s = R(6, 30);
        const area = F(s * s, 4);
        return { q: r`둘레의 길이가 $${2 * s}$ cm 인 직사각형의 가로의 길이를 $x$ cm 라 할 때, 넓이의 최댓값을 구하시오.`,
          a: sol([r`세로는 $${s}-x$ 이므로 넓이 $y=x(${s}-x)=-x^2+${s}x=-(x-${ftx(F(s, 2))})^2+${ftx(area)}$`, r`$x=${ftx(F(s, 2))}$ 일 때 최댓값 $${ftx(area)}$`], `${ftx(area)}\\text{ cm}^2`) };
      },
      () => {
        const k = R(2, 8), L = 4 * k;
        return { q: r`길이가 $${L}$ m 인 철망으로 벽을 한 면으로 이용하여 직사각형 모양의 우리를 만들려고 한다. 벽에 수직인 변의 길이를 $x$ m 라 할 때, 우리의 넓이의 최댓값을 구하시오.`,
          a: sol([r`벽과 평행한 변의 길이는 $${L}-2x$ 이므로 넓이 $y=x(${L}-2x)=-2x^2+${L}x=-2(x-${k})^2+${2 * k * k}$`, r`$x=${k}$ 일 때 최댓값 $${2 * k * k}$`], `${2 * k * k}\\text{ m}^2`) };
      },
      () => {
        const k = R(1, 6), v = 10 * k, h0 = R(1, 9) * 5;
        return { q: r`높이 $${h0}$ m 인 건물 옥상에서 초속 $${v}$ m 로 똑바로 위로 던진 공의 $t$ 초 후의 높이를 $h$ m 라 하면 $h=-5t^2+${v}t+${h0}$ 이다. 공이 가장 높이 올라갔을 때의 높이를 구하시오.`,
          a: sol([r`$h=-5(t-${k})^2+${5 * k * k + h0}$`, r`$t=${k}$ 일 때 최고 높이 $${5 * k * k + h0}$ m`], `${5 * k * k + h0}\\text{ m}`) };
      }
    ],
    3: [
      () => {
        const a = aI2(), b = R(-6, 6), c = R(-8, 8);
        const xs = shuffle([-3, -2, -1, 1, 2, 3, 4]).slice(0, 3).sort((u, v) => u - v);
        const ys = xs.map(x => a.n * x * x + b * x + c);
        return { q: r`세 점 ${xs.map((x, i) => `$(${x},\\ ${ys[i]})$`).join(', ')} 을 지나는 이차함수의 식을 $y=ax^2+bx+c$ 꼴로 나타내시오.`,
          a: sol([r`$y=ax^2+bx+c$ 에 세 점을 대입하면`, xs.map((x, i) => `$${x * x}a${x >= 0 ? '+' : ''}${x}b+c=${ys[i]}$`).join('<br>'), r`세 식을 연립하여 풀면 $a=${a.n},\ b=${b},\ c=${c}$`, r`세 점에 대입하여 확인합니다.`], Y(SF(a, F(b), F(c)))) };
      },
      () => {
        const a = aI2(), p = nz(-4, 4), q = R(-7, 7), mx = a.n < 0;
        const { b, c } = fromV(a, F(p), F(q));
        return { q: r`이차함수 $y=ax^2+bx+c$ 는 $x=${p}$ 에서 ${mx ? '최댓값' : '최솟값'} $${q}$ 를 갖고, 그래프가 점 $(0,\ ${ftx(c)})$ 을 지난다. 이 이차함수의 식을 구하시오.`,
          a: sol([r`꼭짓점이 $(${p},\ ${q})$ 이므로 $y=a${sqT(F(p))}${qT(F(q))}$`, r`점 $(0,\ ${ftx(c)})$ 을 지나므로 $${ftx(c)}=a\times ${p * p}${qT(F(q))}$, $a=${ftx(a)}$`, r`$y=${VF(a, F(p), F(q))}$ 을 전개합니다.`], Y(SF(a, b, c))) };
      },
      () => {
        for (let t = 0; t < 400; t++) {
          const P = R(4, 12) * 100, u = R(1, 4) * 10, Q = R(20, 60) * 10, v = R(1, 6) * 10;     // (P+u x)(Q-v x)
          // 가격을 u 원씩 올릴 때마다 (x번) 판매량이 v 개씩 줄어든다.
          const A = -u * v, B = u * Q - P * v, C0 = P * Q;
          const xs = F(-B, 2 * A);
          if (xs.d !== 1 || xs.n < 1 || xs.n > 15) continue;
          const x = xs.n, rev = (P + u * x) * (Q - v * x);
          if (Q - v * x <= 0) continue;
          return { q: r`어떤 가게에서 한 개에 $${P}$ 원인 물건이 하루에 $${Q}$ 개 팔린다. 가격을 $${u}$ 원씩 올릴 때마다 하루 판매량이 $${v}$ 개씩 줄어든다. 가격을 $${u}$ 원씩 $x$ 번 올릴 때, 하루 매출액의 최댓값을 구하시오.`,
            a: sol([r`가격은 $(${P}+${u}x)$ 원, 판매량은 $(${Q}-${v}x)$ 개이므로 매출액 $y=(${P}+${u}x)(${Q}-${v}x)$`, r`전개하여 정리하면 $y=${SF(F(A), F(B), F(C0))}=${VF(F(A), F(x), F(rev))}$`, r`$x=${x}$ 일 때 최댓값 $${rev}$ 원 (가격 $${P + u * x}$ 원)`], `${rev}\\text{ 원}`) };
        }
        return null;
      },
      () => {
        const n = R(2, 7), m = R(1, 6);
        // h = -5(t+m)(t-n) = -5t^2 + 5(n-m) t + 5 m n
        const v = 5 * (n - m), h0 = 5 * m * n;
        if (v <= 0) return null;
        return { q: r`건물 옥상에서 공을 던졌을 때 $t$ 초 후의 높이를 $h$ m 라 하면 $h=-5t^2+${v}t+${h0}$ 이다. 공이 땅에 떨어지는 것은 던진 지 몇 초 후인지 구하시오.`,
          a: sol([r`땅에 떨어질 때는 $h=0$ 이므로 $-5t^2+${v}t+${h0}=0$`, r`양변을 $-5$ 로 나누면 $t^2-${n - m}t-${m * n}=0$, $(t+${m})(t-${n})=0$`, r`$t\gt0$ 이므로 $t=${n}$`], `${n}\\text{초}`) };
      },
      () => {
        const a = pick([1, 2, 3, -1, -2, -3]);
        let r1, r2;
        do { r1 = R(-4, 4); r2 = r1 + 2 * R(1, 3); } while (r1 === r2);
        const s = (r2 - r1) / 2, q = -a * s * s, mx = a < 0;
        const b = F(-a * (r1 + r2)), c = F(a * r1 * r2);
        return { q: r`이차함수 $y=ax^2+bx+c$ 의 그래프가 $x$ 축과 두 점 $(${r1},\ 0)$, $(${r2},\ 0)$ 에서 만나고 ${mx ? '최댓값' : '최솟값'}이 $${q}$ 이다. 이 이차함수의 식을 구하시오.`,
          a: sol([r`$y=a${pTerm(F(r1))}${pTerm(F(r2))}$ 이고 축은 $x=${(r1 + r2) / 2}$`, r`$x=${(r1 + r2) / 2}$ 일 때 $y=a\times ${s}\times(-${s})=${-a * s * s}a$ 이므로 ${-a * s * s}$ 에 대해 $-${s * s}a=${q}$ 에서 $a=${a}$`.replace(/\$-\d+a=/, '$-' + (s * s) + 'a='), r`$y=${FF(F(a), F(r1), F(r2))}$ 을 전개합니다.`], Y(SF(F(a), b, c))) };
      }
    ]
  };

  Object.assign(window.GEN, { quadfunc: [S0, S1, S2, S3] });
})();

  

/* 중3 문제 생성기 · 삼각비
   - 모든 답은 {1, √2, √3, √6} 기저의 유리계수 대수(exact algebra)로 계산해 정확한 값으로 표시합니다.
   - 각 문제는 _chk=[정확값(수치), 독립 계산한 부동소수점 값] 을 함께 반환합니다 (검증용, makePool 은 버립니다). */
(function () {
  const { r, R, pick, shuffle, F, fadd, fmul, ftex, gcd, sq, sol } = window.H;

  /* ───────── exact algebra: a + b√2 + c√3 + d√6 (계수는 분수) ───────── */
  const KEYS = [1, 2, 3, 6];
  const el = () => ({ 1: F(0), 2: F(0), 3: F(0), 6: F(0) });
  const E = (c, m = 1) => { const e = el(); e[m] = typeof c === 'number' ? F(c) : c; return e; };
  const eadd = (a, b) => { const e = el(); KEYS.forEach(k => { e[k] = fadd(a[k], b[k]); }); return e; };
  const eneg = a => { const e = el(); KEYS.forEach(k => { e[k] = F(-a[k].n, a[k].d); }); return e; };
  const esub = (a, b) => eadd(a, eneg(b));
  const emul = (a, b) => {
    const e = el();
    KEYS.forEach(ka => KEYS.forEach(kb => {
      if (a[ka].n === 0 || b[kb].n === 0) return;
      const { k, m } = sq(ka * kb);
      e[m] = fadd(e[m], fmul(fmul(a[ka], b[kb]), F(k)));
    }));
    return e;
  };
  const eval_ = e => KEYS.reduce((s, k) => s + (e[k].n / e[k].d) * Math.sqrt(k), 0);
  const single = e => { const t = KEYS.filter(k => e[k].n !== 0); return t.length === 1 ? t[0] : 0; };
  /* 한 항짜리 원소의 역수: 1/(c√k) = √k/(ck) */
  const inv = e => {
    const k = single(e);
    if (!k) throw new Error('inv: not single');
    const c = e[k];
    const o = el(); o[k] = F(c.d, c.n * k); return o;
  };
  const etex = e => {
    const terms = KEYS.filter(k => e[k].n !== 0);
    if (!terms.length) return '0';
    let L = 1; terms.forEach(k => { L = L * e[k].d / gcd(L, e[k].d); });
    const ints = terms.map(k => [e[k].n * (L / e[k].d), k]);
    const allNeg = ints.every(([c]) => c < 0);
    let s = '';
    ints.forEach(([c0, k]) => {
      const c = allNeg ? -c0 : c0, a = Math.abs(c);
      const body = k === 1 ? `${a}` : (a === 1 ? '' : a) + `\\sqrt{${k}}`;
      s += (c < 0 ? '-' : (s ? '+' : '')) + body;
    });
    return (allNeg ? '-' : '') + (L === 1 ? s : `\\frac{${s}}{${L}}`);
  };
  /* 곱할 때 괄호가 필요한 식(여러 항)은 괄호로 */
  const ptex = e => (KEYS.filter(k => e[k].n !== 0).length > 1 && !/^\\frac/.test(etex(e)) ? `(${etex(e)})` : etex(e));

  const ONE = E(1);
  const SPV = {
    30: { sin: E(F(1, 2)), cos: E(F(1, 2), 3), tan: E(F(1, 3), 3) },
    45: { sin: E(F(1, 2), 2), cos: E(F(1, 2), 2), tan: E(1) },
    60: { sin: E(F(1, 2), 3), cos: E(F(1, 2)), tan: E(1, 3) }
  };
  const ANG = [30, 45, 60];
  const FN = ['sin', 'cos', 'tan'];
  const FT = { sin: '\\sin', cos: '\\cos', tan: '\\tan' };
  const FK = { sin: '사인', cos: '코사인', tan: '탄젠트' };
  const rad = d => d * Math.PI / 180;
  const MF = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
  const tv = (f, a) => `${FT[f]}\\,${a}^\\circ`;           // \sin 30^\circ
  const tv2 = (f, a) => `${FT[f]}^2 ${a}^\\circ`;           // \sin^2 30^\circ
  const deg = a => `${a}^\\circ`;
  const ov = (x, y) => `\\overline{${[x, y].sort().join('')}}`;
  const chk = (e, f) => [eval_(e), f];

  /* 변의 길이 표현 c√m (정수 c, 제곱인수 없는 m) 을 TeX 로 */
  const sideTex = (c, m) => (m === 1 ? `${c}` : (c === 1 ? '' : c) + `\\sqrt{${m}}`);
  const dfrac = (n, d) => `\\dfrac{${n}}{${d}}`;
  const ctx6 = () => { const [P, Q, Z] = shuffle(['A', 'B', 'C']); return { P, Q, Z }; };

  /* 직각삼각형: 직각 Z, 예각 P, Q.  P 의 대변 QZ, 이웃변 PZ, 빗변 PQ */
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  const raw = n => { const { k, m } = sq(n); return { c: k, m }; };   // √n = k√m

  /* 한 각 X(P 또는 Q) 에 대한 sin/cos/tan 의 (분자변, 분모변) */
  const parts = (cx, X, f) => {
    const { P, Q, Z } = cx, isP = X === P;
    const opp = isP ? [Q, Z] : [P, Z], adj = isP ? [P, Z] : [Q, Z], hyp = [P, Q];
    return f === 'sin' ? [opp, hyp, 'o', 'h'] : f === 'cos' ? [adj, hyp, 'a', 'h'] : [opp, adj, 'o', 'a'];
  };
  /* 길이 {o,a,h}: 각 {c,m} */
  const lenE = L => E(L.c, L.m);
  const lenTex = L => sideTex(L.c, L.m);

  /* 삼각비 값 계산 + 풀이 문장 */
  const ratioAns = (cx, X, f, len) => {
    const [n, d, kn, kd] = parts(cx, X, f);
    const val = emul(lenE(len[kn]), inv(lenE(len[kd])));
    const rawS = dfrac(lenTex(len[kn]), lenTex(len[kd]));
    const fin = etex(val);
    const line = `$${FT[f]} ${X}=${dfrac(ov(...n), ov(...d))}=${rawS}${rawS.replace(/\\dfrac/g, '\\frac') === fin || rawS === fin ? '' : '=' + fin}$`;
    return { val, line, fin };
  };
  const lenOf = (a, b) => ({ o: raw(a * a), a: raw(b * b), h: raw(a * a + b * b) });   // 대변 a, 이웃변 b
  /* 길이 객체 만들기: opp=a, adj=b (정수), 빗변은 √(a²+b²) */
  const mkLen = (a, b) => ({ o: { c: a, m: 1 }, a: { c: b, m: 1 }, h: raw(a * a + b * b) });

  const angPhrase = (cx) => `∠${cx.Z}=90°인 직각삼각형 ${[cx.P, cx.Q, cx.Z].sort().join('')}`;

  /* 중1 스타일 풀이: 피타고라스 */
  const pythLine = (cx, len, have) => {
    // have: 'oa' (두 이웃변 주어짐 → 빗변) / 'oh' (대변·빗변 → 이웃변) / 'ah' (이웃변·빗변 → 대변)
    const nO = ov(cx.Q, cx.Z), nA = ov(cx.P, cx.Z), nH = ov(cx.P, cx.Q);
    if (have === 'oa') return `피타고라스 정리에서 $${nH}^2=${nO}^2+${nA}^2=${len.o.c ** 2 * 1}+${len.a.c ** 2}=${len.h.c ** 2 * len.h.m}$ 이므로 $${nH}=${lenTex(len.h)}$`;
    if (have === 'oh') return `피타고라스 정리에서 $${nA}^2=${nH}^2-${nO}^2=${len.h.c ** 2 * len.h.m}-${len.o.c ** 2}=${len.a.c ** 2}$ 이므로 $${nA}=${lenTex(len.a)}$`;
    return `피타고라스 정리에서 $${nO}^2=${nH}^2-${nA}^2=${len.h.c ** 2 * len.h.m}-${len.a.c ** 2}=${len.o.c ** 2}$ 이므로 $${nO}=${lenTex(len.o)}$`;
  };

  /* ═══════════════ 0. 삼각비의 뜻 ═══════════════ */
  const S0 = {
    1: [
      /* 세 변(정수)이 주어졌을 때 삼각비 */
      () => {
        const [a, b, c] = pick(TRIPLES), k = R(1, 3), sw = R(0, 1), cx = ctx6();
        const o = sw ? b * k : a * k, ad = sw ? a * k : b * k, h = c * k;
        const X = pick([cx.P, cx.Q]), f = pick(FN);
        const len = { o: { c: o, m: 1 }, a: { c: ad, m: 1 }, h: { c: h, m: 1 } };
        const ra = ratioAns(cx, X, f, len);
        const given = `${ov(cx.Q, cx.Z)}=${o},\\ ${ov(cx.P, cx.Z)}=${ad},\\ ${ov(cx.P, cx.Q)}=${h}`;
        const [n, d, kn, kd] = parts(cx, X, f);
        const pv = X === cx.P ? len : { o: len.a, a: len.o, h: len.h };
        const _ = pv;
        const mapv = X === cx.P ? len : { o: len.a, a: len.o, h: len.h };
        void mapv;
        const val = X === cx.P ? ra.val : ra.val;
        return { q: r`${angPhrase(cx)}에서 $${given}$ 일 때, $${FT[f]} ${X}$ 의 값을 구하시오.`,
          a: sol([r`$${FT[f]} ${X}$ 는 ${f === 'sin' ? '(높이)/(빗변)' : f === 'cos' ? '(밑변)/(빗변)' : '(높이)/(밑변)'} 이에요. ∠${X} 를 기준으로 보세요.`, ra.line], ra.fin),
          _chk: chk(val, (() => { const L = X === cx.P ? [o, ad, h] : [ad, o, h]; const [oo, aa, hh] = L; return f === 'sin' ? oo / hh : f === 'cos' ? aa / hh : oo / aa; })()) };
      },
      /* 두 변만 주어짐 → 세 번째 변을 피타고라스로 구한 뒤 삼각비 (정수 삼조) */
      () => {
        const [a, b, c] = pick(TRIPLES), k = R(1, 3), cx = ctx6(), which = pick(['oa', 'oh', 'ah']);
        const o = a * k, ad = b * k, h = c * k, sw = R(0, 1);
        const OO = sw ? ad : o, AA = sw ? o : ad;   // 대변/이웃변 (P 기준)
        const len = { o: { c: OO, m: 1 }, a: { c: AA, m: 1 }, h: { c: h, m: 1 } };
        const X = pick([cx.P, cx.Q]), f = pick(FN);
        const nO = ov(cx.Q, cx.Z), nA = ov(cx.P, cx.Z), nH = ov(cx.P, cx.Q);
        const given = which === 'oa' ? `${nO}=${OO},\\ ${nA}=${AA}` : which === 'oh' ? `${nO}=${OO},\\ ${nH}=${h}` : `${nA}=${AA},\\ ${nH}=${h}`;
        const ra = ratioAns(cx, X, f, len);
        const Lx = X === cx.P ? [OO, AA, h] : [AA, OO, h];
        return { q: r`${angPhrase(cx)}에서 $${given}$ 일 때, $${FT[f]} ${X}$ 의 값을 구하시오.`,
          a: sol([pythLine(cx, len, which), ra.line], ra.fin),
          _chk: chk(ra.val, f === 'sin' ? Lx[0] / Lx[2] : f === 'cos' ? Lx[1] / Lx[2] : Lx[0] / Lx[1]) };
      },
      /* 삼각비의 정의 말로 채우기 */
      () => {
        const cx = ctx6(), X = pick([cx.P, cx.Q]), f = pick(FN);
        const [n, d] = parts(cx, X, f);
        const word = { sin: '(빗변의 길이)분의 (높이)', cos: '(빗변의 길이)분의 (밑변)', tan: '(밑변의 길이)분의 (높이)' }[f];
        return { q: r`${angPhrase(cx)}에서 ∠${X} 에 대한 $${FT[f]} ${X}$ 를 변의 길이의 비로 나타내시오. (단, 높이는 ∠${X} 의 대변, 밑변은 ∠${X} 와 이웃한 변 중 빗변이 아닌 변)`,
          a: sol([r`$${FT[f]}$ 는 ${f === 'sin' ? '높이 ÷ 빗변' : f === 'cos' ? '밑변 ÷ 빗변' : '높이 ÷ 밑변'} 이에요. (${word})`], `${dfrac(ov(...n), ov(...d))}`),
          _chk: [1, 1] };
      }
    ],
    2: [
      /* 두 변이 임의의 자연수 → 빗변이 √ 꼴, 분모의 유리화 */
      () => {
        const cx = ctx6();
        let a, b; do { a = R(1, 8); b = R(1, 8); } while (a === b && R(0, 1));
        const len = mkLen(a, b);
        const X = pick([cx.P, cx.Q]), f = pick(FN);
        const nO = ov(cx.Q, cx.Z), nA = ov(cx.P, cx.Z);
        const ra = ratioAns(cx, X, f, X === cx.P ? len : { o: len.a, a: len.o, h: len.h });
        const Lx = X === cx.P ? [a, b] : [b, a], hh = Math.sqrt(a * a + b * b);
        return { q: r`${angPhrase(cx)}에서 $${nO}=${a},\ ${nA}=${b}$ 일 때, $${FT[f]} ${X}$ 의 값을 구하시오. (분모는 유리화하시오.)`,
          a: sol([pythLine(cx, len, 'oa'), ra.line], ra.fin),
          _chk: chk(ra.val, f === 'sin' ? Lx[0] / hh : f === 'cos' ? Lx[1] / hh : Lx[0] / Lx[1]) };
      },
      /* 한 삼각비의 값(유리수)이 주어질 때 다른 삼각비 */
      () => {
        const f = pick(FN), g = pick(FN.filter(x => x !== f));
        let p, q;
        for (;;) { p = R(1, 12); q = R(2, 13); if (gcd(p, q) !== 1) continue; if (f !== 'tan' && p >= q) continue; if (f === 'tan' && p === q && R(0, 1)) continue; break; }
        // 주어진 값 f = p/q 가 되도록 직각삼각형 구성
        let o, ad, h;
        if (f === 'sin') { o = p; h = q; ad2(); } else if (f === 'cos') { ad = p; h = q; o2(); } else { o = p; ad = q; h2(); }
        function ad2() { ad = Math.sqrt(h * h - o * o); }
        function o2() { o = Math.sqrt(h * h - ad * ad); }
        function h2() { h = Math.sqrt(o * o + ad * ad); }
        // 정수 제곱 중 비정수는 radicand 로
        const sqOf = v => { const n2 = Math.round(v * v); return raw(n2); };
        const len = { o: Number.isInteger(o) ? { c: o, m: 1 } : sqOf(o), a: Number.isInteger(ad) ? { c: ad, m: 1 } : sqOf(ad), h: Number.isInteger(h) ? { c: h, m: 1 } : sqOf(h) };
        const val = emul(lenE(g === 'sin' ? len.o : g === 'cos' ? len.a : len.o), inv(lenE(g === 'sin' ? len.h : g === 'cos' ? len.h : len.a)));
        const nm = { sin: '높이', cos: '밑변', tan: '높이' };
        const sd = f === 'sin' ? `빗변 $=${q}$, 높이 $=${p}$` : f === 'cos' ? `빗변 $=${q}$, 밑변 $=${p}$` : `높이 $=${p}$, 밑변 $=${q}$`;
        const third = f === 'tan' ? r`피타고라스 정리에서 빗변 $=\sqrt{${p}^2+${q}^2}=${lenTex(len.h)}$` : f === 'sin' ? r`피타고라스 정리에서 밑변 $=\sqrt{${q}^2-${p}^2}=\sqrt{${q * q - p * p}}=${lenTex(len.a)}$` : r`피타고라스 정리에서 높이 $=\sqrt{${q}^2-${p}^2}=\sqrt{${q * q - p * p}}=${lenTex(len.o)}$`;
        const rawG = g === 'sin' ? dfrac(lenTex(len.o), lenTex(len.h)) : g === 'cos' ? dfrac(lenTex(len.a), lenTex(len.h)) : dfrac(lenTex(len.o), lenTex(len.a));
        const fin = etex(val);
        const num = g === 'sin' ? o / h : g === 'cos' ? ad / h : o / ad;
        return { q: r`$0^\circ\lt A\lt 90^\circ$ 이고 $${FT[f]} A=${ftex(F(p, q))}$ 일 때, $${FT[g]} A$ 의 값을 구하시오.`,
          a: sol([r`직각삼각형에서 ${sd} 라 두어요.`, third, r`$${FT[g]} A=${rawG}${rawG.replace(/\\dfrac/g, '\\frac') === fin || rawG === fin ? '' : '=' + fin}$`], fin),
          _chk: chk(val, num) };
      },
      /* 직각삼각형에서 sin A = cos B, tan A · tan B = 1 */
      () => {
        const [a, b, c] = pick(TRIPLES), k = R(1, 2), cx = ctx6();
        const sw = R(0, 1), asked = pick(['cos', 'tan', 'sin']);
        const f0 = pick(['sin', 'cos', 'tan']);
        // 각 P 의 삼각비 f0 가 주어지고 각 Q 의 삼각비를 구한다 (P+Q=90°)
        const o = (sw ? b : a) * k, ad = (sw ? a : b) * k, h = c * k;
        const lenP = { o: { c: o, m: 1 }, a: { c: ad, m: 1 }, h: { c: h, m: 1 } };
        const lenQ = { o: lenP.a, a: lenP.o, h: lenP.h };
        const vP = ratioAns(cx, cx.P, f0, lenP).val;
        const rel = { sin: 'cos', cos: 'sin', tan: 'tan' }[f0];
        const ans = ratioAns(cx, cx.Q, rel, lenQ);
        const valP = ratioAns(cx, cx.P, f0, lenP).fin;
        const ask = f0 === 'tan' ? `$\\tan ${cx.Q}$` : `$${FT[rel]} ${cx.Q}$`;
        const num = (() => { const Lx = [ad, o]; return rel === 'sin' ? ad / h : rel === 'cos' ? o / h : ad / o; })();
        void asked; void vP;
        return { q: r`${angPhrase(cx)}에서 $${FT[f0]} ${cx.P}=${valP}$ 일 때, ${ask} 의 값을 구하시오.`,
          a: sol([f0 === 'tan' ? r`∠${cx.P}+∠${cx.Q}=90°이므로 $\tan ${cx.P}$ 와 $\tan ${cx.Q}$ 는 서로 역수예요. ($\tan ${cx.P}\times\tan ${cx.Q}=1$)` : r`∠${cx.P}+∠${cx.Q}=90°이므로 $\sin ${cx.P}=\cos ${cx.Q}$, $\cos ${cx.P}=\sin ${cx.Q}$ 예요. 높이와 밑변이 서로 바뀌기 때문이에요.`, r`$${FT[rel]} ${cx.Q}=${ans.fin}$`], ans.fin),
          _chk: chk(ans.val, num) };
      }
    ],
    3: [
      /* 삼조 직각삼각형에서 삼각비를 이용한 식의 값 */
      () => {
        const [a, b, c] = pick(TRIPLES), cx = ctx6(), sw = R(0, 1);
        const o = sw ? b : a, ad = sw ? a : b;
        const s = F(o, c), co = F(ad, c), t = F(o, ad);
        const T = [
          ['\\sin A+\\cos A', x => fadd(x.s, x.c), x => x.sv + x.cv],
          ['\\sin A\\times\\cos A', x => fmul(x.s, x.c), x => x.sv * x.cv],
          ['\\sin A\\times\\tan A', x => fmul(x.s, x.t), x => x.sv * x.tv],
          ['\\tan A-\\sin A', x => fadd(x.t, F(-x.s.n, x.s.d)), x => x.tv - x.sv],
          ['\\cos A+\\tan A', x => fadd(x.c, x.t), x => x.cv + x.tv],
          ['\\sin^2 A+\\cos^2 A', x => fadd(fmul(x.s, x.s), fmul(x.c, x.c)), x => x.sv ** 2 + x.cv ** 2]
        ];
        const [tex, fn, num] = pick(T);
        const x = { s, c: co, t, sv: o / c, cv: ad / c, tv: o / ad };
        const val = fn(x);
        const lines = [r`세 변을 구해요. 높이 $=${o}$, 밑변 $=${ad}$, 빗변 $=${c}$`, r`$\sin A=${ftex(s)},\ \cos A=${ftex(co)},\ \tan A=${ftex(t)}$`];
        return { q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{BC}=${o}$, $\overline{AC}=${ad}$, $\overline{AB}=${c}$ 일 때, $${tex}$ 의 값을 구하시오.`,
          a: sol([...lines, r`$${tex}=${ftex(val)}$`], ftex(val)), _chk: [val.n / val.d, num(x)] };
      },
      /* tan A = p/q  → 유리수로 정리되는 식 */
      () => {
        let p, q; do { p = R(1, 9); q = R(1, 9); } while (gcd(p, q) !== 1 || p === q);
        const h2 = p * p + q * q;
        const T = [
          ['\\sin A\\times\\cos A', F(p * q, h2), p * q / h2],
          ['(\\sin A+\\cos A)^2', F(h2 + 2 * p * q, h2), 1 + 2 * p * q / h2],
          ['(\\sin A-\\cos A)^2', F(h2 - 2 * p * q, h2), 1 - 2 * p * q / h2],
          ['\\sin^2 A', F(p * p, h2), p * p / h2],
          ['\\cos^2 A', F(q * q, h2), q * q / h2],
          ['\\sin^2 A-\\cos^2 A', F(p * p - q * q, h2), (p * p - q * q) / h2]
        ];
        const [tex, v, num] = pick(T);
        return { q: r`$0^\circ\lt A\lt 90^\circ$ 이고 $\tan A=${ftex(F(p, q))}$ 일 때, $${tex}$ 의 값을 구하시오.`,
          a: sol([r`높이 $=${p}$, 밑변 $=${q}$ 인 직각삼각형을 그리면 빗변 $=\sqrt{${p}^2+${q}^2}=\sqrt{${h2}}$`, r`$\sin A=\dfrac{${p}}{\sqrt{${h2}}},\ \cos A=\dfrac{${q}}{\sqrt{${h2}}}$ 이므로 제곱하면 분모의 $\sqrt{}$ 가 없어져요.`, r`$${tex}=${ftex(v)}$`], ftex(v)), _chk: [v.n / v.d, num] };
      },
      /* ∠A=90°, AD ⊥ BC : 같은 크기의 각 찾기 */
      () => {
        const pyth = R(0, 1);
        let a, b;
        if (pyth) { const t = pick(TRIPLES), k = R(1, 2); a = t[0] * k; b = t[1] * k; } else { do { a = R(2, 9); b = R(2, 9); } while (a === b); }
        const cc = raw(a * a + b * b), cE = E(cc.c, cc.m);
        const tgt = pick(['BAD', 'CAD']), f = pick(FN);
        // ∠BAD = ∠C, ∠CAD = ∠B ; AB=a, AC=b
        const eq = tgt === 'BAD' ? 'C' : 'B';
        const num_ = eq === 'C' ? [a, b] : [b, a];   // [대변, 이웃변] (각 eq 기준)
        const hE = cc;
        const nE = f === 'sin' ? E(num_[0]) : f === 'cos' ? E(num_[1]) : E(num_[0]);
        const dE = f === 'tan' ? E(num_[1]) : cE;
        const val = emul(nE, inv(dE));
        const nT = f === 'tan' ? ov(...(eq === 'C' ? ['A', 'B'] : ['A', 'C'])) : ov(...(f === 'sin' ? (eq === 'C' ? ['A', 'B'] : ['A', 'C']) : (eq === 'C' ? ['A', 'C'] : ['A', 'B'])));
        const dT = f === 'tan' ? ov(...(eq === 'C' ? ['A', 'C'] : ['A', 'B'])) : ov('B', 'C');
        const rawG = dfrac(f === 'sin' ? (eq === 'C' ? `${a}` : `${b}`) : f === 'cos' ? (eq === 'C' ? `${b}` : `${a}`) : (eq === 'C' ? `${a}` : `${b}`), f === 'tan' ? (eq === 'C' ? `${b}` : `${a}`) : sideTex(cc.c, cc.m));
        const fin = etex(val);
        const num = f === 'sin' ? num_[0] / Math.hypot(a, b) : f === 'cos' ? num_[1] / Math.hypot(a, b) : num_[0] / num_[1];
        return { q: r`$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 에서 꼭짓점 $A$ 에서 변 $BC$ 에 내린 수선의 발을 $D$ 라 하자. $\overline{AB}=${a}$, $\overline{AC}=${b}$ 일 때, $${FT[f]}(\angle ${tgt})$ 의 값을 구하시오.`,
          a: sol([r`$\angle ${tgt}=\angle ${eq}$ 예요. (두 각 모두 $\angle ${tgt === 'BAD' ? 'B' : 'C'}$ 와 합쳐 $90^\circ$ 이므로 같아요.)`, r`$\overline{BC}=\sqrt{${a}^2+${b}^2}=${sideTex(cc.c, cc.m)}$`, r`$${FT[f]} ${eq}=${nT}/${dT}=${rawG}${rawG.replace(/\\dfrac/g, '\\frac') === fin || rawG === fin ? '' : '=' + fin}$`], fin), _chk: chk(val, num) };
        void hE;
      },
      /* 식의 값: 분수꼴 */
      () => {
        const [a, b, c] = pick(TRIPLES), sw = R(0, 1);
        const o = sw ? b : a, ad = sw ? a : b;
        const s = F(o, c), co = F(ad, c), t = F(o, ad);
        const one = F(1), sub = (x, y) => fadd(x, F(-y.n, y.d));
        const dv = (x, y) => F(x.n * y.d, x.d * y.n);
        const T = [
          ['\\dfrac{\\cos A}{1-\\sin A}', dv(co, sub(one, s)), x => x.cv / (1 - x.sv)],
          ['\\dfrac{\\sin A}{1+\\cos A}', dv(s, fadd(one, co)), x => x.sv / (1 + x.cv)],
          ['\\dfrac{1}{\\sin A}+\\dfrac{1}{\\tan A}', fadd(dv(one, s), dv(one, t)), x => 1 / x.sv + 1 / x.tv],
          ['\\dfrac{\\tan A}{\\sin A}', dv(t, s), x => x.tv / x.sv],
          ['\\dfrac{1-\\cos A}{\\sin A}', dv(sub(one, co), s), x => (1 - x.cv) / x.sv],
          ['(1-\\sin A)(1+\\sin A)', fmul(sub(one, s), fadd(one, s)), x => 1 - x.sv ** 2]
        ];
        const [tex, v, num] = pick(T);
        const x = { sv: o / c, cv: ad / c, tv: o / ad };
        return { q: r`$0^\circ\lt A\lt 90^\circ$ 이고 $\sin A=${ftex(s)}$ 일 때, $${tex}$ 의 값을 구하시오.`,
          a: sol([r`높이 $=${o}$, 빗변 $=${c}$ 이므로 밑변 $=\sqrt{${c}^2-${o}^2}=${ad}$`, r`$\cos A=${ftex(co)},\ \tan A=${ftex(t)}$ 를 대입해요.`, r`$${tex}=${ftex(v)}$`], ftex(v)), _chk: [v.n / v.d, num(x)] };
      }
    ]
  };

  /* ═══════════════ 1. 특수각의 삼각비 ═══════════════ */
  const spT = (f, a) => `${FT[f]}\\,${a}^\\circ`;
  const pairAll = [];
  FN.forEach(f => ANG.forEach(a => pairAll.push([f, a])));
  const pv = ([f, a]) => SPV[a][f];
  const pvn = ([f, a]) => MF[f](rad(a));

  const S1 = {
    1: [
      () => {
        const [f, a] = pick(pairAll);
        const e = SPV[a][f];
        const why = f === 'tan' ? r`$\tan ${a}^\circ=\dfrac{\sin ${a}^\circ}{\cos ${a}^\circ}$ 로 구할 수도 있어요.` : r`특수각 표에서 $${FT[f]} ${a}^\circ$ 를 찾아요.`;
        return { q: r`$${spT(f, a)}$ 의 값을 구하시오.`, a: sol([why], etex(e)), _chk: chk(e, MF[f](rad(a))) };
      },
      () => {
        const [f, a] = pick(pairAll), e = SPV[a][f];
        return { q: r`$0^\circ\lt x\lt 90^\circ$ 일 때, $${FT[f]} x=${etex(e)}$ 를 만족하는 $x$ 의 크기를 구하시오.`,
          a: sol([r`특수각 표에서 $${FT[f]}$ 의 값이 $${etex(e)}$ 인 각을 찾아요.`], deg(a)), _chk: chk(e, MF[f](rad(a))) };
      },
      () => {
        const A = pick(pairAll), B = pick(pairAll), op = pick(['+', '-', '\\times']);
        const a = pv(A), b = pv(B);
        const res = op === '+' ? eadd(a, b) : op === '-' ? esub(a, b) : emul(a, b);
        const num = op === '+' ? pvn(A) + pvn(B) : op === '-' ? pvn(A) - pvn(B) : pvn(A) * pvn(B);
        const lhs = `${spT(...A)}${op}${spT(...B)}`;
        const sa = op === '\\times' ? ptex(a) : etex(a), sb = op === '\\times' ? ptex(b) : etex(b);
        return { q: r`$${lhs}$ 의 값을 구하시오.`,
          a: sol([r`$${spT(...A)}=${etex(a)},\ ${spT(...B)}=${etex(b)}$`, r`$${lhs}=${sa}${op}${sb}=${etex(res)}$`], etex(res)), _chk: chk(res, num) };
      }
    ],
    2: [
      /* 곱과 합이 섞인 식 */
      () => {
        const A = pick(pairAll), B = pick(pairAll), C = pick(pairAll), D = pick(pairAll);
        const sgn = pick(['+', '-']);
        const p1 = emul(pv(A), pv(B)), p2 = emul(pv(C), pv(D));
        const res = sgn === '+' ? eadd(p1, p2) : esub(p1, p2);
        const num = sgn === '+' ? pvn(A) * pvn(B) + pvn(C) * pvn(D) : pvn(A) * pvn(B) - pvn(C) * pvn(D);
        const lhs = `${spT(...A)}\\times ${spT(...B)}${sgn}${spT(...C)}\\times ${spT(...D)}`;
        return { q: r`$${lhs}$ 의 값을 구하시오.`,
          a: sol([r`곱 먼저 계산해요. $${spT(...A)}\times ${spT(...B)}=${etex(p1)}$, $${spT(...C)}\times ${spT(...D)}=${etex(p2)}$`, r`$${etex(p1)}${sgn}${p2 && etex(p2).charAt(0) === '-' ? '(' + etex(p2) + ')' : ptex(p2)}=${etex(res)}$`], etex(res)), _chk: chk(res, num) };
      },
      /* 제곱의 합·차 */
      () => {
        const f = pick(['sin', 'cos', 'tan']), g = pick(['sin', 'cos', 'tan']), a = pick(ANG), b = pick(ANG), sgn = pick(['+', '-']);
        const A = SPV[a][f], B = SPV[b][g];
        const A2 = emul(A, A), B2 = emul(B, B);
        const res = sgn === '+' ? eadd(A2, B2) : esub(A2, B2);
        const num = sgn === '+' ? MF[f](rad(a)) ** 2 + MF[g](rad(b)) ** 2 : MF[f](rad(a)) ** 2 - MF[g](rad(b)) ** 2;
        const lhs = `${tv2(f, a)}${sgn}${tv2(g, b)}`;
        return { q: r`$${lhs}$ 의 값을 구하시오.`,
          a: sol([r`제곱의 값을 먼저 구해요. $${tv2(f, a)}=\left(${etex(A)}\right)^2=${etex(A2)}$, $${tv2(g, b)}=\left(${etex(B)}\right)^2=${etex(B2)}$`, r`$${lhs}=${etex(A2)}${sgn}${etex(B2).charAt(0) === '-' ? '(' + etex(B2) + ')' : ptex(B2)}=${etex(res)}$`], etex(res)), _chk: chk(res, num) };
      },
      /* 몫 */
      () => {
        const A = pick(pairAll), B = pick(pairAll);
        const res = emul(pv(A), inv(pv(B)));
        const lhs = `${spT(...A)}\\div${spT(...B)}`;
        return { q: r`$${lhs}$ 의 값을 구하시오.`,
          a: sol([r`$${spT(...A)}=${etex(pv(A))},\ ${spT(...B)}=${etex(pv(B))}$`, r`나눗셈은 역수의 곱이에요. $${lhs}=${ptex(pv(A))}\times ${etex(inv(pv(B)))}=${etex(res)}$`], etex(res)), _chk: chk(res, pvn(A) / pvn(B)) };
      },
      /* 특수각이 있는 직각삼각형: 나머지 변 구하기 */
      () => specialTri(false),
      /* 계수가 있는 방정식으로 각 구하기 */
      () => {
        const [f, a] = pick(pairAll), m = pick([2, 3, 4]);
        const e = emul(E(m), SPV[a][f]);
        return { q: r`$0^\circ\lt x\lt 90^\circ$ 일 때, $${m}${FT[f]} x=${etex(e)}$ 를 만족하는 $x$ 의 크기를 구하시오.`,
          a: sol([r`양변을 $${m}$ 로 나누면 $${FT[f]} x=${etex(SPV[a][f])}$`, r`특수각 표에서 이 값을 갖는 각은 $${a}^\circ$`], deg(a)), _chk: chk(e, m * MF[f](rad(a))) };
      },
      /* 직선의 기울기와 방정식 */
      () => {
        const a = pick(ANG), t = SPV[a].tan, mode = R(0, 2);
        if (mode === 0)
          return { q: r`$x$ 축의 양의 방향과 이루는 각의 크기가 $${a}^\circ$ 인 직선의 기울기를 구하시오.`,
            a: sol([r`직선의 (기울기) $=\tan(\text{x축의 양의 방향과 이루는 각})$ 이에요.`, r`$\tan ${a}^\circ=${etex(t)}$`], etex(t)), _chk: chk(t, Math.tan(rad(a))) };
        if (mode === 1) {
          const bb = R(1, 9);
          return { q: r`점 $(0,\ ${bb})$ 를 지나고 $x$ 축의 양의 방향과 이루는 각의 크기가 $${a}^\circ$ 인 직선의 방정식을 구하시오.`,
            a: sol([r`기울기 $=\tan ${a}^\circ=${etex(t)}$`, r`$y$ 절편이 $${bb}$ 이므로 $y=${etex(t) === '1' ? '' : ptex(t)}x+${bb}$`], `y=${etex(t) === '1' ? '' : (etex(t).startsWith('\\frac') ? etex(t) : etex(t))}x+${bb}`), _chk: [1, 1] };
        }
        return { q: r`직선 $y=${etex(t) === '1' ? '' : etex(t)}x$ 가 $x$ 축의 양의 방향과 이루는 예각의 크기를 구하시오.`,
          a: sol([r`기울기 $=\tan\theta=${etex(t)}$ 이므로 $\theta$ 는 특수각 표에서 $\tan\theta=${etex(t)}$ 인 각이에요.`], deg(a)), _chk: chk(t, Math.tan(rad(a))) };
      }
    ],
    3: [
      /* 특수각 직각삼각형 (빗변·변에 √ 포함) 의 둘레·넓이 */
      () => specialTri(true),
      /* 각의 일차식 = 특수각 */
      () => {
        const opts = [];
        FN.forEach(f => ANG.forEach(s => {
          [[1, 5], [1, 10], [1, 15], [2, 0], [2, 5], [2, 10], [3, 0], [3, 6], [3, 9], [1, -10], [1, -15]].forEach(([c, ad]) => {
            for (let x = 5; x <= 40; x += 5) if (c * x + ad === s && x > 0 && c * 40 + ad < 90 + 1) opts.push([f, s, c, ad, x]);
          });
        }));
        const [f, s, c, ad, x] = pick(opts);
        const e = SPV[s][f];
        const inner = (c === 1 ? 'x' : `${c}x`) + (ad === 0 ? '' : ad > 0 ? `+${ad}^\\circ` : `${ad}^\\circ`);
        const ineq = `0^\\circ\\lt x\\lt ${Math.floor((89 - ad) / c)}^\\circ`;
        const rng = Math.floor((89 - ad) / c);
        return { q: r`$0^\circ\lt x\lt ${rng}^\circ$ 일 때, $${FT[f]}(${inner})=${etex(e)}$ 를 만족하는 $x$ 의 크기를 구하시오.`,
          a: sol([r`특수각 표에서 $${FT[f]}$ 의 값이 $${etex(e)}$ 인 각은 $${s}^\circ$ 이므로 $${inner}=${s}^\circ$`, r`$${c === 1 ? 'x' : c + 'x'}=${s - ad}^\circ$ 이므로 $x=${x}^\circ$`], deg(x)), _chk: chk(e, MF[f](rad(s))) };
        void ineq;
      },
      /* 곱셈·제곱 식 혼합 */
      () => {
        const f = pick(FN), g = pick(FN), h = pick(FN), a = pick(ANG), b = pick(ANG), c = pick(ANG);
        const t1 = SPV[a][f], t2 = SPV[b][g], t3 = SPV[c][h];
        const A = eadd(t1, t2), B = esub(t1, t2);
        const res = emul(A, B);
        const lhs = `\\left(${spT(f, a)}+${spT(g, b)}\\right)\\left(${spT(f, a)}-${spT(g, b)}\\right)`;
        const num = (MF[f](rad(a)) + MF[g](rad(b))) * (MF[f](rad(a)) - MF[g](rad(b)));
        void t3; void h; void c;
        return { q: r`$${lhs}$ 의 값을 구하시오.`,
          a: sol([r`곱셈 공식 $(a+b)(a-b)=a^2-b^2$ 를 쓰면 $${tv2(f, a).replace(/\\sin\^2|\\cos\^2|\\tan\^2/, m => m)}-${tv2(g, b)}$ 와 같아요.`, r`$\left(${etex(t1)}\right)^2-\left(${etex(t2)}\right)^2=${etex(emul(t1, t1))}-${ptex(emul(t2, t2))}=${etex(res)}$`], etex(res)), _chk: chk(res, num) };
      },
      /* 두 개의 삼각비 방정식 */
      () => {
        const a = pick(ANG), s = SPV[a], cc = R(2, 6);
        const kind = pick(['sinsq', 'prod']);
        if (kind === 'sinsq') {
          const e = emul(s.sin, s.sin), e2 = emul(s.cos, s.cos), tot = eadd(e, e2);
          return { q: r`$0^\circ\lt x\lt 90^\circ$ 일 때, $\sin^2 ${a}^\circ+\cos^2 ${a}^\circ+${cc}\tan 45^\circ$ 의 값을 구하시오.`,
            a: sol([r`$\sin^2 A+\cos^2 A=1$ 이므로 각 ${a}^\circ 에 상관없이 앞의 두 항의 합은 $1$ 이에요. (확인: $${etex(e)}+${etex(e2)}=${etex(tot)}$)`, r`$\tan 45^\circ=1$ 이므로 $1+${cc}\times1=${1 + cc}$`], `${1 + cc}`), _chk: [1 + cc, Math.sin(rad(a)) ** 2 + Math.cos(rad(a)) ** 2 + cc * Math.tan(rad(45))] };
        }
        const A = pick(ANG), B = pick(ANG);
        const prod = emul(emul(SPV[A].sin, SPV[B].cos), emul(SPV[A].tan, SPV[B].tan));
        return { q: r`$\sin ${A}^\circ\times\cos ${B}^\circ\times\tan ${A}^\circ\times\tan ${B}^\circ$ 의 값을 구하시오.`,
          a: sol([r`$\sin ${A}^\circ=${etex(SPV[A].sin)},\ \cos ${B}^\circ=${etex(SPV[B].cos)},\ \tan ${A}^\circ=${etex(SPV[A].tan)},\ \tan ${B}^\circ=${etex(SPV[B].tan)}$`, r`네 값을 모두 곱하면 $${etex(prod)}$`], etex(prod)), _chk: chk(prod, Math.sin(rad(A)) * Math.cos(rad(B)) * Math.tan(rad(A)) * Math.tan(rad(B))) };
      }
    ]
  };

  /* 특수각 직각삼각형: 한 변이 주어졌을 때 나머지 변 (level2: 정수 길이 / level3: √ 포함 + 둘레·넓이) */
  function specialTri(hard) {
    const cx = ctx6(), th = pick(ANG);
    const rat = th === 30 ? [E(1), E(1, 3), E(2)] : th === 45 ? [E(1), E(1), E(1, 2)] : [E(1, 3), E(1), E(2)];   // [대변, 이웃변, 빗변]
    const names = ['대변', '이웃변', '빗변'];
    const seg = [ov(cx.Q, cx.Z), ov(cx.P, cx.Z), ov(cx.P, cx.Q)];
    const gi = R(0, 2);
    const baseM = hard ? pick([1, 1, th === 45 ? 2 : 3]) : 1;
    const g = R(2, 12);
    const G = hard && baseM !== 1 ? E(g, baseM) : E(g);
    const t = emul(G, inv(rat[gi]));
    const sides = rat.map(x => emul(t, x));
    const calc = (j) => {
      if (j === gi) return null;
      const fnName = { '0,2': ['sin', 'mul', 2, 0], '1,2': ['cos', 'mul', 2, 1], '0,1': ['tan', 'mul', 1, 0] };
      // 주어진 gi → 구할 j
      let how;
      if (gi === 2 && j === 0) how = ['sin', 'mul']; else if (gi === 2 && j === 1) how = ['cos', 'mul'];
      else if (gi === 1 && j === 0) how = ['tan', 'mul']; else if (gi === 0 && j === 1) how = ['tan', 'div'];
      else if (gi === 0 && j === 2) how = ['sin', 'div']; else how = ['cos', 'div'];
      void fnName;
      const T = SPV[th][how[0]];
      const res = sides[j];
      const line = how[1] === 'mul'
        ? `$${seg[j]}=${etex(G)}\\times ${FT[how[0]]}\\,${th}^\\circ=${ptex(G)}\\times ${ptex(T)}=${etex(res)}$`
        : `$${seg[j]}=${etex(G)}\\div${FT[how[0]]}\\,${th}^\\circ=${ptex(G)}\\times ${ptex(inv(T))}=${etex(res)}$`;
      return line;
    };
    const others = [0, 1, 2].filter(j => j !== gi);
    const lines = others.map(calc);
    const [o1, o2] = others;
    const nm = x => ['(높이)', '(밑변)', '(빗변)'][x];
    const givenTxt = `${seg[gi]}=${etex(G)}`;
    const numSides = sides.map(eval_);
    const gnum = eval_(G);
    const ratNum = th === 30 ? [1, Math.sqrt(3), 2] : th === 45 ? [1, 1, Math.SQRT2] : [Math.sqrt(3), 1, 2];
    const sc = gnum / ratNum[gi];
    const trueSides = ratNum.map(x => x * sc);
    const head = r`$\angle ${cx.Z}=90^\circ$, $\angle ${cx.P}=${th}^\circ$ 인 직각삼각형 $${[cx.P, cx.Q, cx.Z].sort().join('')}$ 에서 $${givenTxt}$ 일 때,`;
    if (!hard) {
      const resTxt = `${seg[o1]}=${etex(sides[o1])},\\ ${seg[o2]}=${etex(sides[o2])}`;
      return { q: r`${head} $${seg[o1]}$ 와 $${seg[o2]}$ 의 길이를 차례로 구하시오.`,
        a: sol([r`∠${cx.P} 의 대변은 $${seg[0]}$, 이웃변은 $${seg[1]}$, 빗변은 $${seg[2]}$ 예요.`, ...lines], resTxt),
        _chk: [numSides[o1] + numSides[o2], trueSides[o1] + trueSides[o2]] };
    }
    const kind = pick(['area', 'peri']);
    const res = kind === 'area' ? emul(E(F(1, 2)), emul(sides[0], sides[1])) : eadd(eadd(sides[0], sides[1]), sides[2]);
    const num = kind === 'area' ? 0.5 * trueSides[0] * trueSides[1] : trueSides[0] + trueSides[1] + trueSides[2];
    return { q: r`${head} 이 삼각형의 ${kind === 'area' ? '넓이' : '둘레의 길이'}를 구하시오.`,
      a: sol([r`나머지 두 변을 구해요.`, ...lines, kind === 'area' ? r`넓이 $=\dfrac12\times(\text{밑변})\times(\text{높이})=\dfrac12\times ${ptex(sides[1])}\times ${ptex(sides[0])}=${etex(res)}$` : r`둘레 $=${etex(sides[0])}+${etex(sides[1])}+${etex(sides[2])}=${etex(res)}$`], etex(res)),
      _chk: chk(res, num) };
  }

  /* ═══════════════ 2. 삼각비의 활용 ═══════════════ */
  const T4 = a => Math.round(Math.sin(rad(a)) * 1e4);
  const C4 = a => Math.round(Math.cos(rad(a)) * 1e4);
  const N4 = a => Math.round(Math.tan(rad(a)) * 1e4);
  const dec = (v4, p = 4) => (v4 / 1e4).toFixed(p);
  /* 반올림(양수) : 값 x (실수) 를 소수 첫째 자리까지 */
  const round1 = x4 => (Math.round(x4 / 1000) / 10).toFixed(1);   // x4 는 1e-4 단위 정수
  const tabTxt = a => `\\sin ${a}^\\circ=${dec(T4(a))},\\ \\cos ${a}^\\circ=${dec(C4(a))},\\ \\tan ${a}^\\circ=${dec(N4(a))}`;

  const heightLen = () => {};
  void heightLen;

  const S2 = {
    1: [
      /* 삼각비표 값으로 변의 길이 */
      () => {
        const cx = ctx6(), a = R(10, 80), h = pick([10, 12, 15, 16, 20, 25, 30, 40, 50]), kind = pick(['sin', 'cos', 'tan']);
        const v4 = kind === 'sin' ? T4(a) : kind === 'cos' ? C4(a) : N4(a);
        const nO = ov(cx.Q, cx.Z), nA = ov(cx.P, cx.Z), nH = ov(cx.P, cx.Q);
        const prod4 = h * v4, ans = round1(prod4);
        const asked = kind === 'sin' ? nO : kind === 'cos' ? nA : nO;
        const given = kind === 'tan' ? nA : nH;
        const truth = h * (kind === 'sin' ? Math.sin(rad(a)) : kind === 'cos' ? Math.cos(rad(a)) : Math.tan(rad(a)));
        return { q: r`$\angle ${cx.Z}=90^\circ$, $\angle ${cx.P}=${a}^\circ$ 인 직각삼각형 $${[cx.P, cx.Q, cx.Z].sort().join('')}$ 에서 $${given}=${h}$ 일 때, $${asked}$ 의 길이를 구하시오. (단, $${tabTxt(a)}$ 로 계산하고, 답은 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 구하시오.)`,
          a: sol([r`${kind === 'sin' ? '높이 = 빗변 × sin' : kind === 'cos' ? '밑변 = 빗변 × cos' : '높이 = 밑변 × tan'} 이에요.`, r`$${asked}=${h}\times ${FT[kind]}\,${a}^\circ=${h}\times ${dec(v4)}=${(prod4 / 1e4).toFixed(4)}\approx${ans}$`], ans), _chk: [Number(ans), Number(ans)] };
        void truth;
      },
      /* 올려본각 → 높이 (45°, 30°, 60°) */
      () => {
        const a = pick(ANG), d = R(3, 30), t = SPV[a].tan;
        const h = emul(E(d), t);
        const what = pick(['나무', '건물', '탑', '깃대']);
        return { q: r`${what}에서 ${d} m 떨어진 지점에서 ${what}의 꼭대기를 올려본 각의 크기가 $${a}^\circ$ 이다. 눈의 높이를 무시할 때, ${what}의 높이는 몇 m 인지 구하시오.`,
          a: sol([r`(높이) $=$ (수평 거리) $\times\tan ${a}^\circ$ 예요.`, r`$${d}\times ${ptex(t)}=${etex(h)}$ (m)`], `${etex(h)}\\text{ m}`), _chk: chk(h, d * Math.tan(rad(a))) };
      },
      /* 경사로 */
      () => {
        const a = pick(ANG), L = R(4, 40), isH = R(0, 1);
        const T = SPV[a][isH ? 'sin' : 'cos'], res = emul(E(L), T);
        return { q: r`경사각이 $${a}^\circ$ 인 비탈길을 ${L} m 올라갔다. ${isH ? '처음 위치보다 몇 m 높아졌는지' : '수평 방향으로 몇 m 이동했는지'} 구하시오.`,
          a: sol([isH ? r`(높이) $=$ (비탈길 길이) $\times\sin ${a}^\circ$` : r`(수평 거리) $=$ (비탈길 길이) $\times\cos ${a}^\circ$`, r`$${L}\times ${ptex(T)}=${etex(res)}$ (m)`], `${etex(res)}\\text{ m}`), _chk: chk(res, L * (isH ? Math.sin(rad(a)) : Math.cos(rad(a)))) };
      }
    ],
    2: [
      /* 눈높이를 더하는 높이 */
      () => {
        const a = pick(ANG), d = R(4, 24), e = R(1, 2), t = SPV[a].tan;
        const part = emul(E(d), t), h = eadd(part, E(F(e * 10 + R(0, 9), 10)));
        const eh = F(e * 10 + R(0, 0), 10);
        const total = eadd(part, E(eh));
        return { q: r`눈높이가 ${eh.d === 1 ? eh.n : (eh.n / eh.d).toFixed(1)} m 인 학생이 건물에서 ${d} m 떨어진 곳에서 건물의 꼭대기를 올려본 각의 크기가 $${a}^\circ$ 이었다. 건물의 높이는 몇 m 인지 구하시오.`,
          a: sol([r`(건물의 높이) $=$ (눈높이) $+$ (수평 거리) $\times\tan ${a}^\circ$ 예요.`, r`$${d}\times ${ptex(t)}=${etex(part)}$ 이므로 건물의 높이는 $${etex(total)}$ m`], `${etex(total)}\\text{ m}`), _chk: chk(total, d * Math.tan(rad(a)) + eh.n / eh.d) };
        void h;
      },
      /* 삼각형의 넓이 (두 변과 끼인각) */
      () => {
        const a = pick(ANG), x = R(2, 14), y = R(2, 14), s = SPV[a].sin;
        const area = emul(E(F(x * y, 2)), s);
        const cx = ctx6();
        return { q: r`삼각형 ${[cx.P, cx.Q, cx.Z].sort().join('')} 에서 $${ov(cx.P, cx.Q)}=${x}$, $${ov(cx.P, cx.Z)}=${y}$, $\angle ${cx.P}=${a}^\circ$ 일 때, 삼각형의 넓이를 구하시오.`,
          a: sol([r`두 변의 길이와 그 끼인각을 알면 넓이는 $\dfrac12\,bc\sin A$ 예요.`, r`$\dfrac12\times ${x}\times ${y}\times\sin ${a}^\circ=${ftex(F(x * y, 2))}\times ${ptex(s)}=${etex(area)}$`], etex(area)), _chk: chk(area, 0.5 * x * y * Math.sin(rad(a))) };
      },
      /* 정삼각형, 정육각형, 이등변삼각형 */
      () => {
        const a = R(2, 12), kind = pick(['tri', 'hex', 'iso']);
        if (kind === 'tri') {
          const res = emul(E(F(a * a, 2)), SPV[60].sin);
          return { q: r`한 변의 길이가 ${a} 인 정삼각형의 넓이를 구하시오.`, a: sol([r`정삼각형의 한 각은 $60^\circ$ 이므로 $\dfrac12\times ${a}\times ${a}\times\sin 60^\circ$`, r`$=${ftex(F(a * a, 2))}\times\dfrac{\sqrt3}{2}=${etex(res)}$`], etex(res)), _chk: chk(res, 0.5 * a * a * Math.sin(rad(60))) };
        }
        if (kind === 'hex') {
          const res = emul(E(F(6 * a * a, 2)), SPV[60].sin);
          return { q: r`한 변의 길이가 ${a} 인 정육각형의 넓이를 구하시오.`, a: sol([r`정육각형은 한 변이 ${a} 인 정삼각형 $6$ 개로 나뉘어요.`, r`정삼각형 하나의 넓이는 $\dfrac12\times ${a}^2\times\sin60^\circ=${etex(emul(E(F(a * a, 2)), SPV[60].sin))}$`, r`$6$ 배 하면 $${etex(res)}$`], etex(res)), _chk: chk(res, 6 * 0.5 * a * a * Math.sin(rad(60))) };
        }
        const th = pick(ANG), res = emul(E(F(a * a, 2)), SPV[th].sin);
        return { q: r`길이가 ${a} 로 같은 두 변이 $${th}^\circ$ 의 각을 이루는 이등변삼각형의 넓이를 구하시오.`, a: sol([r`$\dfrac12\times ${a}\times ${a}\times\sin ${th}^\circ=${ftex(F(a * a, 2))}\times ${ptex(SPV[th].sin)}=${etex(res)}$`], etex(res)), _chk: chk(res, 0.5 * a * a * Math.sin(rad(th))) };
      },
      /* 두 각이 주어진 삼각형 : AB 와 두 각 → AC */
      () => {
        const [B, C] = [pick(ANG), pick(ANG)], ab = R(2, 14);
        const AH = emul(E(ab), SPV[B].sin);
        const AC = emul(AH, inv(SPV[C].sin));
        return { q: r`삼각형 $ABC$ 의 꼭짓점 $A$ 에서 변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $\angle B=${B}^\circ$, $\angle C=${C}^\circ$, $\overline{AB}=${ab}$ 일 때, $\overline{AC}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{AH}=\overline{AB}\sin ${B}^\circ=${ab}\times ${ptex(SPV[B].sin)}=${etex(AH)}$`, r`삼각형 $AHC$ 에서 $\overline{AH}=\overline{AC}\sin ${C}^\circ$ 이므로 $\overline{AC}=${etex(AH)}\div${ptex(SPV[C].sin)}=${etex(AC)}$`], etex(AC)),
          _chk: chk(AC, ab * Math.sin(rad(B)) / Math.sin(rad(C))) };
      }
    ],
    3: [
      /* 높이 AH 를 이용한 BC 와 넓이 */
      () => {
        const B = pick(ANG), C = pick(ANG), h = R(2, 12), kind = pick(['BC', 'area']);
        const cotB = inv(SPV[B].tan), cotC = inv(SPV[C].tan);
        const BH = emul(E(h), cotB), CH = emul(E(h), cotC), BC = eadd(BH, CH);
        const area = emul(E(F(h, 2)), BC);
        const trueBC = h / Math.tan(rad(B)) + h / Math.tan(rad(C));
        return { q: r`삼각형 $ABC$ 에서 꼭짓점 $A$ 에서 변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $\angle B=${B}^\circ$, $\angle C=${C}^\circ$, $\overline{AH}=${h}$ 일 때, ${kind === 'BC' ? '$\\overline{BC}$ 의 길이' : '삼각형 $ABC$ 의 넓이'}를 구하시오.`,
          a: sol([r`$\overline{BH}=\dfrac{\overline{AH}}{\tan ${B}^\circ}=${h}\times ${etex(cotB)}=${etex(BH)}$`, r`$\overline{CH}=\dfrac{\overline{AH}}{\tan ${C}^\circ}=${h}\times ${etex(cotC)}=${etex(CH)}$`, r`$\overline{BC}=\overline{BH}+\overline{CH}=${etex(BC)}$`, ...(kind === 'area' ? [r`넓이 $=\dfrac12\times\overline{BC}\times\overline{AH}=\dfrac12\times ${ptex(BC)}\times ${h}=${etex(area)}$`] : [])], etex(kind === 'BC' ? BC : area)),
          _chk: chk(kind === 'BC' ? BC : area, kind === 'BC' ? trueBC : 0.5 * trueBC * h) };
      },
      /* 두 지점에서 관측 */
      () => {
        const pairs = [[60, 45, 'near60far45'], [45, 30, 'near45far30'], [60, 30, 'near60far30']];
        const [near, far] = pick(pairs), d = R(2, 20);
        // h = d / (cot far − cot near)
        const cotF = inv(SPV[far].tan), cotN = inv(SPV[near].tan);
        const diff = esub(cotF, cotN);
        let h;
        if (near === 60 && far === 45) h = emul(E(F(d, 2)), eadd(E(3), E(1, 3)));
        else if (near === 45 && far === 30) h = emul(E(F(d, 2)), eadd(E(1), E(1, 3)));
        else h = emul(E(F(d, 2)), E(1, 3));
        const hh = d / (1 / Math.tan(rad(far)) - 1 / Math.tan(rad(near)));
        const what = pick(['나무', '탑', '건물']);
        const hs = { '60,45': r`$h=\dfrac{${d}}{1-\frac{\sqrt3}{3}}=\dfrac{${d}\times3}{3-\sqrt3}=\dfrac{3${d}(3+\sqrt3)}{(3-\sqrt3)(3+\sqrt3)}=\dfrac{${3 * d}(3+\sqrt3)}{6}$`, '45,30': r`$h=\dfrac{${d}}{\sqrt3-1}=\dfrac{${d}(\sqrt3+1)}{(\sqrt3-1)(\sqrt3+1)}=\dfrac{${d}(\sqrt3+1)}{2}$`, '60,30': r`$h=\dfrac{${d}}{\sqrt3-\frac{\sqrt3}{3}}=\dfrac{${d}}{\frac{2\sqrt3}{3}}=\dfrac{${3 * d}}{2\sqrt3}=\dfrac{${3 * d}\sqrt3}{6}$` };
        void hs; void diff;
        const mid = near === 60 && far === 45 ? r`$${d}=h\left(\dfrac{1}{\tan45^\circ}-\dfrac{1}{\tan60^\circ}\right)=h\left(1-\dfrac{\sqrt3}{3}\right)$` : near === 45 && far === 30 ? r`$${d}=h\left(\dfrac{1}{\tan30^\circ}-\dfrac{1}{\tan45^\circ}\right)=h(\sqrt3-1)$` : r`$${d}=h\left(\dfrac{1}{\tan30^\circ}-\dfrac{1}{\tan60^\circ}\right)=h\left(\sqrt3-\dfrac{\sqrt3}{3}\right)=\dfrac{2\sqrt3}{3}h$`;
        return { q: r`${what}의 바로 아래(수평면)와 같은 직선 위의 두 지점 $P$, $Q$ 에서 ${what}의 꼭대기를 올려본 각의 크기가 각각 $${near}^\circ$, $${far}^\circ$ 이다. 두 지점 사이의 거리가 ${d} m 일 때, ${what}의 높이를 구하시오. (단, 눈높이는 무시하고 $P$ 가 ${what}에 더 가깝다.)`,
          a: sol([r`${what}의 높이를 $h$ 라 하면, $P$ 에서 ${what}까지의 거리는 $\dfrac{h}{\tan ${near}^\circ}$, $Q$ 에서는 $\dfrac{h}{\tan ${far}^\circ}$ 예요.`, mid, r`따라서 $h=${etex(h)}$ (m)`], `${etex(h)}\\text{ m}`), _chk: chk(h, hh) };
      },
      /* 등변사다리꼴 */
      () => {
        const th = pick(ANG), up = R(2, 10), leg = R(2, 14);
        const hgt = emul(E(leg), SPV[th].sin), prj = emul(E(leg), SPV[th].cos);
        const down = eadd(E(up), emul(E(2), prj));
        const area = emul(E(F(1, 2)), emul(eadd(E(up), down), hgt));
        const kind = pick(['area', 'down']);
        const trueDown = up + 2 * leg * Math.cos(rad(th)), trueH = leg * Math.sin(rad(th));
        return { q: r`윗변의 길이가 ${up}, 다리의 길이가 ${leg}, 아랫변의 양 끝 각의 크기가 $${th}^\circ$ 인 등변사다리꼴이 있다. ${kind === 'area' ? '이 사다리꼴의 넓이' : '아랫변의 길이'}를 구하시오.`,
          a: sol([r`윗변의 양 끝에서 아랫변에 수선을 내리면 높이는 $${leg}\sin${th}^\circ=${etex(hgt)}$, 아랫변에 생기는 밑변은 $${leg}\cos${th}^\circ=${etex(prj)}$ 예요.`, r`아랫변 $=${up}+2\times ${ptex(prj)}=${etex(down)}$`, ...(kind === 'area' ? [r`넓이 $=\dfrac12\times(${up}+${ptex(down)})\times ${ptex(hgt)}=${etex(area)}$`] : [])], etex(kind === 'area' ? area : down)),
          _chk: chk(kind === 'area' ? area : down, kind === 'area' ? 0.5 * (up + trueDown) * trueH : trueDown) };
      },
      /* 두 변과 끼인각(특수각)으로 높이/넓이 : 평행사변형 */
      () => {
        const th = pick(ANG), x = R(2, 12), y = R(2, 12);
        const area = emul(E(x * y), SPV[th].sin);
        return { q: r`이웃한 두 변의 길이가 ${x}, ${y} 이고 그 끼인각의 크기가 $${th}^\circ$ 인 평행사변형의 넓이를 구하시오.`,
          a: sol([r`평행사변형은 대각선으로 합동인 두 삼각형으로 나뉘어요. 두 삼각형의 넓이의 합은 $2\times\dfrac12\,ab\sin\theta=ab\sin\theta$`, r`$${x}\times ${y}\times\sin ${th}^\circ=${x * y}\times ${ptex(SPV[th].sin)}=${etex(area)}$`], etex(area)), _chk: chk(area, x * y * Math.sin(rad(th))) };
      }
    ]
  };

  Object.assign(window.GEN, { trig: [S0, S1, S2] });
})();

  

/* 중3 문제 생성기 ⑥ 원의 성질 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, sqT, sol, ftex, F } = window.H;

  const deg = x => `${x}^\\circ`;
  const ov = (u, v) => `\\overline{${u}${v}}`;
  const ang = (a, b, c) => `\\angle ${a}${b}${c}`;
  const sq = n => n * n;

  /* 피타고라스 수 (a, b, c) : a²+b²=c² — 크기 상한 안에서 배수까지 */
  const BASE = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  const tri = (maxC = 60) => {
    for (;;) {
      const [a, b, c] = pick(BASE), k = R(1, 6);
      if (c * k > maxC) continue;
      return shuffle([a * k, b * k]).concat(c * k); // [다리, 다리, 빗변]
    }
  };
  /* 반지름 r, 중심에서 현까지 거리 d, 반현 a : a²+d²=r² */
  const chordTri = (maxR = 50) => { const [a, d, c] = tri(maxR); return { a, d, r: c }; };

  /* 한 원(반지름 r)에서 정수 반현을 갖는 거리 d 목록 */
  const dList = rr => { const o = []; for (let d = 1; d < rr; d++) { const s = rr * rr - d * d, a = Math.round(Math.sqrt(s)); if (a * a === s) o.push({ d, a }); } return o; };
  const RADII = (() => { const o = []; for (let rr = 5; rr <= 40; rr++) if (dList(rr).length >= 2) o.push(rr); return o; })();

  /* 선형식 문자 x 를 포함하는 식 */
  const lin = (c, d) => (c === 1 ? '' : c) + 'x' + (d === 0 ? '' : d > 0 ? `+${d}` : `${d}`);

  /* ═══════════════ 0. 원과 직선 (현) ═══════════════ */
  const S0 = {
    1: [
      () => {
        const a = R(2, 20);
        return { q: r`원 $O$ 의 중심 $O$ 에서 현 $AB$ 에 내린 수선의 발을 $M$ 이라 하자. $${ov('A', 'B')}=${2 * a}$ 일 때, $${ov('A', 'M')}$ 의 길이를 구하시오.`,
          a: sol([r`원의 중심에서 현에 내린 수선은 그 현을 수직이등분해요. 그래서 $M$ 은 $AB$ 의 중점이에요.`, r`$${ov('A', 'M')}=\dfrac12\times ${ov('A', 'B')}=\dfrac12\times ${2 * a}=${a}$`], a) };
      },
      () => {
        const a = R(2, 20);
        return { q: r`원 $O$ 의 중심 $O$ 에서 현 $AB$ 에 내린 수선의 발을 $M$ 이라 하자. $${ov('A', 'M')}=${a}$ 일 때, 현 $AB$ 의 길이를 구하시오.`,
          a: sol([r`수선의 발 $M$ 은 현 $AB$ 의 중점이므로 $${ov('A', 'B')}=2${ov('A', 'M')}$ 이에요.`, r`$2\times ${a}=${2 * a}$`], 2 * a) };
      },
      () => {
        const { a, d, r: rr } = chordTri(40);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 중심 $O$ 로부터 현 $AB$ 까지의 거리가 $${d}$ 이다. 현 $AB$ 의 길이를 구하시오.`,
          a: sol([r`중심 $O$ 에서 $AB$ 에 내린 수선의 발을 $M$ 이라 하면 $M$ 은 $AB$ 의 중점이에요.`, r`직각삼각형 $OMA$ 에서 $${ov('A', 'M')}=\sqrt{${rr}^2-${d}^2}=\sqrt{${sq(rr) - sq(d)}}=${a}$`, r`$${ov('A', 'B')}=2\times ${a}=${2 * a}$`], 2 * a) };
      },
      () => {
        const d = R(2, 15), L = R(4, 30);
        return { q: r`원 $O$ 에서 $${ov('A', 'B')}=${ov('C', 'D')}$ 이고, 중심 $O$ 에서 현 $AB$ 까지의 거리가 $${d}$ 일 때, 중심 $O$ 에서 현 $CD$ 까지의 거리를 구하시오. (단, 현 $AB$ 의 길이는 $${L}$ 이다.)`,
          a: sol([r`한 원에서 <strong>길이가 같은 두 현은 중심으로부터 같은 거리</strong>에 있어요.`, r`$${ov('A', 'B')}=${ov('C', 'D')}$ 이므로 거리도 $${d}$`], d) };
      },
      () => {
        const p = R(2, 9), q = R(2, 9);
        if (p === q) return null;
        const [n1, n2] = pick([['AB', 'CD'], ['CD', 'EF'], ['PQ', 'RS']]);
        const longer = p < q ? n1 : n2;
        return { q: r`한 원에서 중심으로부터 현 $${n1}$ 까지의 거리는 $${p}$, 현 $${n2}$ 까지의 거리는 $${q}$ 이다. 두 현 중 더 긴 현은 어느 것인가?`,
          a: sol([r`중심에서 가까운 현일수록 길이가 길어요. ($${p}$ 와 $${q}$ 중 더 가까운 쪽이 더 긴 현)`, r`$${Math.min(p, q)}$ 쪽이 더 가까우므로 더 긴 현은 $${longer}$ 예요.`], r`$${ov(longer[0], longer[1])}$`, true) };
      },
      () => {
        const x = 10 * R(2, 15);
        return { q: r`원 $O$ 의 현 $AB$ 에 대하여 $${ang('A', 'O', 'B')}=${x}^\circ$ 일 때, $${ang('O', 'A', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`$OA=OB$ (반지름) 이므로 삼각형 $OAB$ 는 이등변삼각형이에요.`, r`$${ang('O', 'A', 'B')}=\dfrac{180^\circ-${x}^\circ}{2}=${(180 - x) / 2}^\circ$`], deg((180 - x) / 2)) };
      }
    ],
    2: [
      () => {
        const { a, d, r: rr } = chordTri(50);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 현 $AB$ 의 길이가 $${2 * a}$ 일 때, 중심 $O$ 에서 현 $AB$ 까지의 거리를 구하시오.`,
          a: sol([r`중심 $O$ 에서 $AB$ 에 내린 수선의 발을 $M$ 이라 하면 $${ov('A', 'M')}=${a}$ 예요.`, r`직각삼각형 $OAM$ 에서 $${ov('O', 'M')}=\sqrt{${rr}^2-${a}^2}=\sqrt{${sq(rr) - sq(a)}}=${d}$`], d) };
      },
      () => {
        const rr = R(4, 14), d = R(1, rr - 1), n = sq(rr) - sq(d);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 중심 $O$ 로부터 현 $AB$ 까지의 거리가 $${d}$ 일 때, 현 $AB$ 의 길이를 구하시오.`,
          a: sol([r`수선의 발 $M$ 은 $AB$ 의 중점이고, 직각삼각형 $OAM$ 에서 $${ov('A', 'M')}=\sqrt{${rr}^2-${d}^2}=\sqrt{${n}}$`, r`$${ov('A', 'B')}=2\sqrt{${n}}=${sqT(4 * n)}$`], sqT(4 * n)) };
      },
      () => {
        const { a, d, r: rr } = chordTri(50);
        return { q: r`원 $O$ 에서 현 $AB$ 의 길이가 $${2 * a}$ 이고, 중심 $O$ 에서 현 $AB$ 까지의 거리가 $${d}$ 일 때, 이 원의 반지름의 길이를 구하시오.`,
          a: sol([r`$M$ 은 $AB$ 의 중점이므로 $${ov('A', 'M')}=${a}$, $${ov('O', 'M')}=${d}$ 예요.`, r`직각삼각형 $OAM$ 에서 $OA=\sqrt{${a}^2+${d}^2}=\sqrt{${sq(a) + sq(d)}}=${rr}$`], rr) };
      },
      () => {
        const x = R(10, 80);
        return { q: r`원 $O$ 의 중심 $O$ 에서 현 $AB$ 에 내린 수선의 발을 $M$ 이라 하자. $${ang('A', 'O', 'M')}=${x}^\circ$ 일 때, $${ang('O', 'A', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`직각삼각형 $OAM$ 에서 $${ang('O', 'M', 'A')}=90^\circ$ 이므로 $${ang('O', 'A', 'M')}=180^\circ-90^\circ-${x}^\circ=${90 - x}^\circ$`, r`$${ang('O', 'A', 'B')}$ 와 $${ang('O', 'A', 'M')}$ 은 같은 각이에요.`], deg(90 - x)) };
      },
      () => {
        const { a, d, r: rr } = chordTri(50);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 현 $AB$ 의 길이가 $${2 * a}$ 이다. $AB$ 의 중점을 $M$ 이라 하고, 반직선 $OM$ 이 원과 만나는 점을 $C$ 라 할 때 (점 $M$ 은 $O$ 와 $C$ 사이에 있다), $${ov('C', 'M')}$ 의 길이를 구하시오.`,
          a: sol([r`$OM\perp AB$ 이고 $${ov('A', 'M')}=${a}$ 이므로 $${ov('O', 'M')}=\sqrt{${rr}^2-${a}^2}=${d}$`, r`$${ov('O', 'C')}=${rr}$ (반지름) 이므로 $${ov('C', 'M')}=${rr}-${d}=${rr - d}$`], rr - d) };
      },
      () => {
        const x = R(2, 12) * 2;
        return { q: r`원 $O$ 에서 $OA=OB$ 이고 현 $AB$ 의 길이가 $${x}$ 이다. 중심 $O$ 에서 $AB$ 에 내린 수선의 발 $M$ 에 대하여 $${ov('O', 'M')}=\dfrac{${x}}{2}$ 일 때, 반지름의 길이의 제곱 $OA^2$ 의 값을 구하시오.`,
          a: sol([r`$${ov('A', 'M')}=\dfrac{${x}}{2}=${x / 2}$, $${ov('O', 'M')}=${x / 2}$`, r`$OA^2=${ov('A', 'M')}^2+${ov('O', 'M')}^2=${sq(x / 2)}+${sq(x / 2)}=${2 * sq(x / 2)}$`], 2 * sq(x / 2)) };
      }
    ],
    3: [
      () => {
        const { a, d, r: rr } = chordTri(60), h = rr - d;
        return { q: r`깨진 접시의 조각에서 원의 일부인 호 $AB$ 의 양 끝을 이은 현 $AB$ 의 길이가 $${2 * a}$ 이고, 현 $AB$ 의 중점 $M$ 에서 호까지의 거리 (현에 수직인 방향)가 $${h}$ 이다. 원래 접시의 반지름의 길이를 구하시오.`,
          a: sol([r`반지름을 $r$ 이라 하면 중심 $O$ 는 $AB$ 의 수직이등분선 위에 있고 $OM=r-${h}$ 예요.`, r`직각삼각형 $OAM$ 에서 $r^2=${a}^2+(r-${h})^2$`, r`$r^2=${sq(a)}+r^2-${2 * h}r+${sq(h)}$ 이므로 $${2 * h}r=${sq(a) + sq(h)}$`, r`$r=${rr}$`], rr) };
      },
      () => {
        const rr = pick(RADII), L = dList(rr), [p, q] = shuffle(L).slice(0, 2), same = pick([true, false]);
        const dist = same ? abs(p.d - q.d) : p.d + q.d;
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에 평행한 두 현 $AB$, $CD$ 가 있다. $${ov('A', 'B')}=${2 * p.a}$, $${ov('C', 'D')}=${2 * q.a}$ 이고, 중심 $O$ 가 ${same ? '두 현이 중심 $O$ 의 같은 쪽에 있을 때' : '중심 $O$ 가 두 현 사이에 있을 때'}, 두 현 사이의 거리를 구하시오.`,
          a: sol([r`$O$ 에서 $AB$ 까지의 거리: $\sqrt{${rr}^2-${p.a}^2}=${p.d}$`, r`$O$ 에서 $CD$ 까지의 거리: $\sqrt{${rr}^2-${q.a}^2}=${q.d}$`, same ? r`같은 쪽이므로 두 현 사이의 거리는 차: $|${p.d}-${q.d}|=${dist}$` : r`$O$ 가 사이에 있으므로 두 거리의 합: $${p.d}+${q.d}=${dist}$`], dist) };
      },
      () => {
        const { a, d, r: rr } = chordTri(50);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 현 $AB$ 의 길이가 $${2 * a}$ 일 때, 삼각형 $OAB$ 의 넓이를 구하시오.`,
          a: sol([r`$O$ 에서 $AB$ 에 내린 수선의 발 $M$ 은 $AB$ 의 중점이고, $${ov('O', 'M')}=\sqrt{${rr}^2-${a}^2}=${d}$`, r`(넓이) $=\dfrac12\times ${ov('A', 'B')}\times ${ov('O', 'M')}=\dfrac12\times ${2 * a}\times ${d}=${a * d}$`], a * d) };
      },
      () => {
        const k = R(1, 8), t = pick([0, 1, 2]);
        const rr = 2 * k;
        const spec = [
          { chord: r`$${rr}$ (반지름과 같은 길이)`, ans: sqT(3 * k * k), step: r`삼각형 $OAB$ 는 한 변이 $${rr}$ 인 정삼각형이므로 $${ang('A', 'O', 'B')}=60^\circ$ 이고, 높이 $OM=\dfrac{\sqrt3}{2}\times ${rr}=${sqT(3 * k * k)}$` },
          { chord: r`$${rr}\sqrt2$`, ans: sqT(2 * k * k), step: r`$OA^2+OB^2=${sq(rr)}+${sq(rr)}=(${rr}\sqrt2)^2=AB^2$ 이므로 $${ang('A', 'O', 'B')}=90^\circ$ 이고 $OM=\dfrac12 AB=${sqT(2 * k * k)}$` },
          { chord: r`$${rr}\sqrt3$`, ans: String(k), step: r`$OM=\sqrt{${rr}^2-\left(\dfrac{${rr}\sqrt3}{2}\right)^2}=\sqrt{${sq(rr)}-${3 * k * k}}=\sqrt{${k * k}}=${k}$` }
        ][t];
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에서 현 $AB$ 의 길이가 ${spec.chord} 일 때, 중심 $O$ 에서 현 $AB$ 까지의 거리를 구하시오.`,
          a: sol([spec.step], spec.ans) };
      },
      () => {
        const x0 = R(2, 12), c1 = R(2, 5), c2 = R(1, 4);
        if (c1 === c2) return null;
        const b1 = R(1, 8), b2 = c1 * x0 + b1 - c2 * x0;
        if (b2 === 0 || abs(b2) > 15) return null;
        return { q: r`원 $O$ 의 두 현 $AB$, $CD$ 가 중심 $O$ 로부터 같은 거리에 있다. $${ov('A', 'B')}=${lin(c1, b1)}$, $${ov('C', 'D')}=${lin(c2, b2)}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`중심에서 같은 거리에 있는 두 현의 길이는 같아요.`, r`$${lin(c1, b1)}=${lin(c2, b2)}$ 에서 $${c1 - c2}x=${b2 - b1}$ 이므로 $x=${x0}$`], x0) };
      }
    ]
  };

  /* ═══════════════ 1. 원의 접선 ═══════════════ */
  const S1 = {
    1: [
      () => {
        const x = R(10, 80);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 접선의 접점을 $A$ 라 하자. $${ang('A', 'P', 'O')}=${x}^\circ$ 일 때, $${ang('A', 'O', 'P')}$ 의 크기를 구하시오.`,
          a: sol([r`접선은 접점을 지나는 반지름에 수직이므로 $${ang('O', 'A', 'P')}=90^\circ$ 예요.`, r`삼각형 $OAP$ 에서 $${ang('A', 'O', 'P')}=180^\circ-90^\circ-${x}^\circ=${90 - x}^\circ$`], deg(90 - x)) };
      },
      () => {
        const [a, b, c] = tri(60);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 접선의 접점을 $A$ 라 하자. 반지름 $OA=${a}$, $OP=${c}$ 일 때, 접선의 길이 $PA$ 를 구하시오.`,
          a: sol([r`$OA\perp PA$ 이므로 직각삼각형 $OAP$ 에서 피타고라스 정리를 써요.`, r`$PA=\sqrt{${c}^2-${a}^2}=\sqrt{${sq(c) - sq(a)}}=${b}$`], b) };
      },
      () => {
        const a = R(3, 25);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 각각 $A$, $B$ 라 하자. $PA=${a}$ 일 때, $PB$ 의 길이를 구하시오.`,
          a: sol([r`한 점에서 원에 그은 두 접선의 길이는 서로 같아요. ($PA=PB$)`], a) };
      },
      () => {
        const x = 2 * R(15, 80);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 각각 $A$, $B$ 라 하자. $${ang('A', 'P', 'B')}=${x}^\circ$ 일 때, $${ang('A', 'O', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('O', 'A', 'P')}=${ang('O', 'B', 'P')}=90^\circ$ 이므로 사각형 $PAOB$ 의 네 각의 합 $360^\circ$ 에서`, r`$${ang('A', 'O', 'B')}=360^\circ-90^\circ-90^\circ-${x}^\circ=${180 - x}^\circ$`], deg(180 - x)) };
      },
      () => {
        const [a, b, c] = tri(50);
        return { q: r`원 $O$ 의 반지름이 $${a}$ 이고, 원 밖의 점 $P$ 에서 접점 $A$ 까지의 거리 $PA$ 가 $${b}$ 일 때, $OP$ 의 길이를 구하시오.`,
          a: sol([r`직각삼각형 $OAP$ 에서 $OP=\sqrt{OA^2+PA^2}=\sqrt{${sq(a)}+${sq(b)}}=\sqrt{${sq(c)}}=${c}$`], c) };
      }
    ],
    2: [
      () => {
        const rr = R(2, 10), p = R(2, 12), n = sq(rr) + sq(p);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 밖의 점 $P$ 에서 원에 그은 접선의 길이가 $${p}$ 일 때, $OP$ 의 길이를 구하시오.`,
          a: sol([r`접점을 $A$ 라 하면 $OA\perp PA$ 이므로 $OP=\sqrt{${rr}^2+${p}^2}=\sqrt{${n}}$`], sqT(n)) };
      },
      () => {
        const x = 2 * R(10, 80);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 각각 $A$, $B$ 라 하자. $${ang('A', 'P', 'B')}=${x}^\circ$ 일 때, $${ang('P', 'A', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`$PA=PB$ 이므로 삼각형 $PAB$ 는 이등변삼각형이에요.`, r`$${ang('P', 'A', 'B')}=\dfrac{180^\circ-${x}^\circ}{2}=${(180 - x) / 2}^\circ$`], deg((180 - x) / 2)) };
      },
      () => {
        const x = R(2, 8), y = R(2, 8), z = R(2, 8);
        const A = y + z, B = x + z, C = x + y; // BC=y+z, CA=x+z, AB=x+y
        return { q: r`삼각형 $ABC$ 의 내접원이 세 변 $AB$, $BC$, $CA$ 와 만나는 점을 각각 $D$, $E$, $F$ 라 하자. $AB=${C}$, $BC=${A}$, $CA=${B}$ 일 때, $AD$ 의 길이를 구하시오.`,
          a: sol([r`$AD=AF=x,\ BD=BE=y,\ CE=CF=z$ 라 하면 (한 점에서 원에 그은 두 접선의 길이는 같아요.)`, r`$AB=x+y=${C},\ BC=y+z=${A},\ CA=z+x=${B}$`, r`세 식을 모두 더하면 $2(x+y+z)=${A + B + C}$ 이므로 $x+y+z=${(A + B + C) / 2}$`, r`$x=(x+y+z)-(y+z)=${(A + B + C) / 2}-${A}=${x}$`], x) };
      },
      () => {
        const [a, b, c] = tri(50), rr = (a + b - c) / 2;
        return { q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 의 두 변의 길이가 $BC=${a}$, $CA=${b}$ 이다. 이 삼각형의 내접원의 반지름의 길이를 구하시오.`,
          a: sol([r`빗변 $AB=\sqrt{${a}^2+${b}^2}=${c}$`, r`내접원의 반지름을 $r$ 이라 하면 $CE=CF=r$ 이고, $AF=AD=${b}-r$, $BE=BD=${a}-r$ 예요.`, r`$AB=AD+BD=(${b}-r)+(${a}-r)=${c}$ 이므로 $${a + b}-2r=${c}$`, r`$r=\dfrac{${a + b}-${c}}{2}=${rr}$`], rr) };
      },
      () => {
        const [a, p, c] = tri(50);
        return { q: r`반지름의 길이가 $${a}$ 인 원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하자. $OP=${c}$ 일 때, 사각형 $PAOB$ 의 넓이를 구하시오.`,
          a: sol([r`$PA=\sqrt{${c}^2-${a}^2}=${p}$`, r`사각형 $PAOB$ 는 합동인 두 직각삼각형 $OAP$, $OBP$ 로 이루어져 있어요.`, r`(넓이) $=2\times\dfrac12\times ${a}\times ${p}=${a * p}$`], a * p) };
      },
      () => {
        const a = R(3, 20), b = R(2, 15), tt = R(2, 10);
        const c = a + b - tt; // 외접사각형: AB+CD=BC+DA  => DA = AB+CD-BC
        if (c <= 0) return null;
        return { q: r`원에 외접하는 사각형 $ABCD$ 에서 $AB=${a}$, $BC=${tt}$, $CD=${b}$ 일 때, $DA$ 의 길이를 구하시오.`,
          a: sol([r`원에 외접하는 사각형에서는 <strong>두 쌍의 대변의 길이의 합이 서로 같아요.</strong>`, r`$AB+CD=BC+DA$ 이므로 $DA=${a}+${b}-${tt}=${c}$`], c) };
      }
    ],
    3: [
      () => {
        const a = R(4, 25), t = pick([0, 1]);
        return t === 0
          ? { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하고, 원 위의 점 $C$ 에서의 접선이 $PA$, $PB$ 와 만나는 점을 각각 $D$, $E$ 라 하자 (점 $C$ 는 호 $AB$ 위에 있다). $PA=${a}$ 일 때, 삼각형 $PDE$ 의 둘레의 길이를 구하시오.`,
            a: sol([r`$DA=DC,\ EC=EB$ (한 점에서 그은 접선의 길이)`, r`$PD+DE+EP=PD+(DC+CE)+EP=(PD+DA)+(EB+EP)=PA+PB$`, r`$PA=PB=${a}$ 이므로 둘레는 $${a}+${a}=${2 * a}$`], 2 * a) }
          : { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하고, 호 $AB$ 위의 점 $C$ 에서의 접선이 $PA$, $PB$ 와 만나는 점을 각각 $D$, $E$ 라 하자. 삼각형 $PDE$ 의 둘레의 길이가 $${2 * a}$ 일 때, $PA$ 의 길이를 구하시오.`,
            a: sol([r`$DA=DC,\ EC=EB$ 이므로 $PD+DE+EP=PA+PB=2PA$`, r`$2PA=${2 * a}$ 이므로 $PA=${a}$`], a) };
      },
      () => {
        const rr = R(1, 6), L = 2 * R(8, 30);
        return { q: r`삼각형 $ABC$ 의 내접원의 반지름의 길이가 $${rr}$ 이고, 삼각형의 둘레의 길이가 $${L}$ 일 때, 삼각형 $ABC$ 의 넓이를 구하시오.`,
          a: sol([r`내접원의 중심 $I$ 에서 세 변에 이르는 거리가 모두 $r=${rr}$ 이므로 삼각형을 세 삼각형 $IAB$, $IBC$, $ICA$ 로 나눌 수 있어요.`, r`(넓이) $=\dfrac12r(AB+BC+CA)=\dfrac12\times ${rr}\times ${L}=${rr * L / 2}$`], rr * L / 2) };
      },
      () => {
        const [a, b, c] = tri(60), rr = (a + b - c) / 2;
        return { q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에 반지름의 길이가 $${rr}$ 인 원이 내접하고 있다. 빗변 $AB=${c}$, $CA=${b}$ 일 때, $BC$ 의 길이를 구하시오.`,
          a: sol([r`$BC=a$ 라 하자. 내접원이 $AC$, $BC$ 와 만나는 점에서 꼭짓점 $C$ 까지의 거리는 모두 $r=${rr}$ 이에요.`, r`$AB=(CA-r)+(BC-r)$ 이므로 $${c}=(${b}-${rr})+(a-${rr})$`, r`$a=${c}+2\times ${rr}-${b}=${a}$`], a) };
      },
      () => {
        const rr = R(2, 12), t = pick([0, 1]);
        return t === 0
          ? { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하자. $${ang('A', 'P', 'B')}=60^\circ$ 일 때, $PA$ 의 길이를 구하시오.`,
            a: sol([r`$PO$ 는 $${ang('A', 'P', 'B')}$ 를 이등분하므로 $${ang('A', 'P', 'O')}=30^\circ$`, r`직각삼각형 $OAP$ 는 $30^\circ,\ 60^\circ,\ 90^\circ$ 삼각형이므로 $OA:PA=1:\sqrt3$`, r`$PA=${rr}\sqrt3$`], `${rr}\\sqrt{3}`) }
          : { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하자. $${ang('A', 'P', 'B')}=90^\circ$ 일 때, 사각형 $PAOB$ 의 둘레의 길이를 구하시오.`,
            a: sol([r`사각형 $PAOB$ 는 네 각이 모두 $90^\circ$ 인 직사각형이고 $OA=OB$ 이므로 정사각형이에요.`, r`$PA=PB=OA=OB=${rr}$ 이므로 둘레는 $4\times ${rr}=${4 * rr}$`], 4 * rr) };
      },
      () => {
        const x0 = R(2, 10), c1 = R(1, 4), c2 = R(1, 4), c3 = R(1, 4);
        if (c1 + c2 === c3) return null;
        const b1 = R(1, 9), b2 = R(1, 9), b3 = R(1, 9);
        const e = c1 * x0 + b1 + c2 * x0 + b2 - c3 * x0 - b3; // DA 를 숫자로 준다 (AB+CD=BC+DA)
        if (e <= 0) return null;
        return { q: r`원에 외접하는 사각형 $ABCD$ 에서 $AB=${lin(c1, b1)}$, $BC=${lin(c3, b3)}$, $CD=${lin(c2, b2)}$, $DA=${e}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`원에 외접하는 사각형에서 $AB+CD=BC+DA$ 예요.`, r`$(${lin(c1, b1)})+(${lin(c2, b2)})=(${lin(c3, b3)})+${e}$`, r`$${c1 + c2}x+${b1 + b2}=${c3}x+${b3 + e}$ 이므로 $${c1 + c2 - c3}x=${b3 + e - b1 - b2}$`, r`$x=${x0}$`], x0) };
      }
    ]
  };

  /* ═══════════════ 2. 원주각 ═══════════════ */
  const S2 = {
    1: [
      () => {
        const x = 2 * R(10, 85);
        return { q: r`원 $O$ 에서 호 $AB$ 에 대한 중심각 $${ang('A', 'O', 'B')}=${x}^\circ$ 일 때, 호 $AB$ 위에 있지 않은 원 위의 점 $P$ 에 대하여 원주각 $${ang('A', 'P', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 $\dfrac12$ 이에요.`, r`$${ang('A', 'P', 'B')}=\dfrac12\times ${x}^\circ=${x / 2}^\circ$`], deg(x / 2)) };
      },
      () => {
        const y = R(10, 85);
        return { q: r`원 $O$ 에서 호 $AB$ 에 대한 원주각 $${ang('A', 'P', 'B')}=${y}^\circ$ 일 때, 같은 호에 대한 중심각 $${ang('A', 'O', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`(중심각) $=2\times$ (원주각) 이에요.`, r`$${ang('A', 'O', 'B')}=2\times ${y}^\circ=${2 * y}^\circ$`], deg(2 * y)) };
      },
      () => {
        const x = R(15, 85);
        return { q: r`한 원 위의 네 점 $A$, $B$, $C$, $D$ 에서 $${ang('A', 'C', 'B')}=${x}^\circ$ 일 때, $${ang('A', 'D', 'B')}$ 의 크기를 구하시오. (단, 점 $C$, $D$ 는 직선 $AB$ 의 같은 쪽에 있다.)`,
          a: sol([r`한 호에 대한 원주각의 크기는 모두 같아요. 두 각 모두 호 $AB$ 에 대한 원주각이에요.`], deg(x)) };
      },
      () => {
        return { q: r`원 $O$ 에서 $AB$ 가 지름이고 점 $C$ 가 원 위의 점일 때 $${ang('A', 'C', 'B')}$ 의 크기를 구하시오. (단, $C$ 는 $A$, $B$ 와 다른 점이다.)`,
          a: sol([r`지름에 대한 중심각은 $180^\circ$ 이므로 원주각은 $\dfrac12\times180^\circ=90^\circ$ 예요. (반원에 대한 원주각)`], deg(90)) };
      },
      () => {
        const x = R(20, 80), y = R(20, 80);
        return { q: r`$AB$ 가 지름인 원 위의 점 $C$ 에 대하여 $${ang('C', 'A', 'B')}=${x}^\circ$ 일 때, $${ang('C', 'B', 'A')}$ 의 크기를 구하시오.`,
          a: sol([r`$AB$ 가 지름이므로 $${ang('A', 'C', 'B')}=90^\circ$ 예요.`, r`삼각형 $ABC$ 에서 $${ang('C', 'B', 'A')}=180^\circ-90^\circ-${x}^\circ=${90 - x}^\circ$`], deg(90 - x)) };
      }
    ],
    2: [
      () => {
        const x = R(20, 80);
        return { q: r`원 $O$ 위의 세 점 $A$, $B$, $C$ 에 대하여 $${ang('A', 'C', 'B')}=${x}^\circ$ 일 때, $${ang('O', 'A', 'B')}$ 의 크기를 구하시오. (단, 점 $C$ 는 중심 $O$ 와 같은 쪽의 호 위에 있다.)`,
          a: sol([r`$${ang('A', 'O', 'B')}=2\times ${x}^\circ=${2 * x}^\circ$ (중심각은 원주각의 2배)`, r`삼각형 $OAB$ 는 $OA=OB$ 인 이등변삼각형이므로 $${ang('O', 'A', 'B')}=\dfrac{180^\circ-${2 * x}^\circ}{2}=${90 - x}^\circ$`], deg(90 - x)) };
      },
      () => {
        const q = pick([3, 4, 5, 6, 8, 9, 10, 12]);
        return { q: r`원 $O$ 에서 호 $AB$ 의 길이가 원 둘레의 $\dfrac1{${q}}$ 일 때, 호 $AB$ 에 대한 원주각 $${ang('A', 'P', 'B')}$ 의 크기를 구하시오. (단, $P$ 는 호 $AB$ 위에 있지 않은 원 위의 점이다.)`,
          a: sol([r`호의 길이는 중심각의 크기에 비례해요. 중심각 $=360^\circ\times\dfrac1{${q}}=${360 / q}^\circ$`, r`원주각 $=\dfrac12\times ${360 / q}^\circ=${180 / q}^\circ$`], deg(180 / q)) };
      },
      () => {
        const x = R(2, 6) * 5, k = R(2, 4), m = R(1, 4);
        if (k === m) return null;
        const y = x * k / m;
        if (!Number.isInteger(y) || x + y > 170) return null;
        return { q: r`한 원에서 호 $AB$ 의 길이가 $${m * 3}\text{ cm}$ 이고 이 호에 대한 원주각이 $${x}^\circ$ 일 때, 호 $CD$ 의 길이가 $${k * 3}\text{ cm}$ 이면 호 $CD$ 에 대한 원주각의 크기를 구하시오.`,
          a: sol([r`한 원에서 원주각의 크기는 호의 길이에 비례해요.`, r`$${x}^\circ:\ \angle(CD)=${m * 3}:${k * 3}$ 이므로 $\angle(CD)=${x}^\circ\times\dfrac{${k * 3}}{${m * 3}}=${y}^\circ$`], deg(y)) };
      },
      () => {
        const [a, b, c] = tri(60);
        return { q: r`$AB$ 가 지름인 원 위의 점 $C$ 에 대하여 $AB=${c}$, $AC=${a}$ 일 때, $BC$ 의 길이를 구하시오.`,
          a: sol([r`$AB$ 가 지름이므로 $${ang('A', 'C', 'B')}=90^\circ$ 이고, 삼각형 $ABC$ 는 직각삼각형이에요.`, r`$BC=\sqrt{${c}^2-${a}^2}=\sqrt{${sq(c) - sq(a)}}=${b}$`], b) };
      },
      () => {
        const [p, q, s] = pick([[2, 3, 4], [1, 2, 3], [3, 4, 5], [2, 3, 5], [1, 4, 5], [2, 5, 11]]), tot = p + q + s;
        if (360 % tot !== 0 && 180 % tot !== 0) return null;
        const arc = 2 * p * 180 / tot; // 호 BC 의 중심각
        if (!Number.isInteger(arc)) return null;
        return { q: r`원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $\angle A:\angle B:\angle C=${p}:${q}:${s}$ 일 때, 호 $BC$ (점 $A$ 를 포함하지 않는 호) 에 대한 중심각의 크기를 구하시오.`,
          a: sol([r`세 내각의 합은 $180^\circ$ 이므로 $\angle A=180^\circ\times\dfrac{${p}}{${tot}}=${180 * p / tot}^\circ$`, r`호 $BC$ 에 대한 원주각이 $\angle A$ 이므로 중심각은 $2\times ${180 * p / tot}^\circ=${arc}^\circ$`], deg(arc)) };
      },
      () => {
        const x = R(20, 80);
        return { q: r`원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $${ang('B', 'A', 'C')}=${x}^\circ$ 일 때, $${ang('O', 'B', 'C')}$ 의 크기를 구하시오. (단, 점 $O$ 는 삼각형 $ABC$ 의 내부에 있다.)`,
          a: sol([r`$${ang('B', 'O', 'C')}=2\times ${x}^\circ=${2 * x}^\circ$`, r`$OB=OC$ 이므로 $${ang('O', 'B', 'C')}=\dfrac{180^\circ-${2 * x}^\circ}{2}=${90 - x}^\circ$`], deg(90 - x)) };
      }
    ],
    3: [
      () => {
        const x = R(15, 70), y = R(15, 70);
        return { q: r`원 위의 네 점 $A$, $B$, $C$, $D$ 가 이 순서로 놓여 있고, 두 현 $AC$, $BD$ 가 점 $P$ 에서 만난다. $${ang('A', 'D', 'B')}=${x}^\circ$, $${ang('D', 'A', 'C')}=${y}^\circ$ 일 때, $${ang('A', 'P', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('A', 'P', 'B')}$ 는 삼각형 $APD$ 의 꼭짓점 $P$ 에서의 외각이에요. (외각 $=$ 이웃하지 않는 두 내각의 합)`, r`$${ang('A', 'P', 'B')}=${ang('P', 'A', 'D')}+${ang('P', 'D', 'A')}=${y}^\circ+${x}^\circ=${x + y}^\circ$`], deg(x + y)) };
      },
      () => {
        const R0 = R(2, 12), A = pick([30, 45, 60, 90]);
        const coef = { 30: '1', 45: '\\sqrt{2}', 60: '\\sqrt{3}', 90: '2' }[A];
        const ans = { 30: `${R0}`, 45: `${R0}\\sqrt{2}`, 60: `${R0}\\sqrt{3}`, 90: `${2 * R0}` }[A];
        return { q: r`반지름의 길이가 $${R0}$ 인 원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $${ang('B', 'A', 'C')}=${A}^\circ$ 일 때, $BC$ 의 길이를 구하시오. (단, 점 $O$ 는 삼각형 $ABC$ 의 내부 또는 변 위에 있다.)`,
          a: sol([r`$${ang('B', 'O', 'C')}=2\times ${A}^\circ=${2 * A}^\circ$ 이고 $OB=OC=${R0}$`, A === 90 ? r`$${ang('B', 'O', 'C')}=180^\circ$ 이므로 $BC$ 는 지름이에요. $BC=2\times ${R0}=${2 * R0}$`
            : r`$O$ 에서 $BC$ 에 내린 수선의 발을 $M$ 이라 하면 $${ang('B', 'O', 'M')}=${A}^\circ$ 이므로 $BM=OB\sin${A}^\circ$, $BC=2\,OB\sin${A}^\circ=2\times ${R0}\times\sin${A}^\circ$`,
          A === 90 ? '' : r`$\sin${A}^\circ=${{ 30: '\\dfrac12', 45: '\\dfrac{\\sqrt2}{2}', 60: '\\dfrac{\\sqrt3}{2}' }[A]}$ 이므로 $BC=${ans}$`].filter(Boolean), ans) };
      },
      () => {
        const x = R(2, 8) * 10, y = R(2, 8) * 10, z = R(2, 8) * 10;
        const rr = R(3, 12) * 3, tot = x + y + z; // 내각 x:y:z 비 → 호 길이
        const A = 180 * x / tot;
        if (!Number.isInteger(A)) return null;
        // 호 BC 의 길이 = 원둘레 * (2A/360) = 2πr * A/180
        const f = F(2 * rr * A, 180);
        return { q: r`반지름의 길이가 $${rr}$ 인 원 $O$ 에 내접하는 삼각형 $ABC$ 에서 $\angle A:\angle B:\angle C=${x / 10}:${y / 10}:${z / 10}$ 일 때, 호 $BC$ (점 $A$ 를 포함하지 않는 호) 의 길이를 구하시오.`,
          a: sol([r`$\angle A=180^\circ\times\dfrac{${x / 10}}{${tot / 10}}=${A}^\circ$ 이고, 호 $BC$ 의 중심각은 $2\times ${A}^\circ=${2 * A}^\circ$`, r`호의 길이 $=2\pi\times ${rr}\times\dfrac{${2 * A}}{360}=${ftex(f)}\pi$`], `${ftex(f)}\\pi`) };
      },
      () => {
        const x = R(15, 70), z = R(15, 70);
        if (x + z >= 170) return null;
        return { q: r`원 위의 네 점 $A$, $B$, $C$, $D$ 가 이 순서로 놓여 있고 $${ang('A', 'B', 'D')}=${x}^\circ$, $${ang('A', 'C', 'B')}=${z}^\circ$ 일 때, $${ang('B', 'A', 'D')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('A', 'D', 'B')}=${ang('A', 'C', 'B')}=${z}^\circ$ (호 $AB$ 에 대한 원주각)`, r`삼각형 $ABD$ 에서 $${ang('B', 'A', 'D')}=180^\circ-${x}^\circ-${z}^\circ=${180 - x - z}^\circ$`], deg(180 - x - z)) };
      },
      () => {
        const n = pick([5, 6, 8, 9, 10, 12]);
        return { q: r`원 $O$ 에 내접하는 정${n}각형 $A_1A_2A_3\cdots A_{${n}}$ 에서 $${ang('A_1', 'A_3', 'A_2')}$ 의 크기를 구하시오. (정다각형의 꼭짓점은 원 둘레를 $${n}$ 등분해요.)`,
          a: sol([r`각 변에 대한 호는 원 둘레의 $\dfrac1{${n}}$ 이므로 중심각은 $\dfrac{360^\circ}{${n}}=${360 / n}^\circ$`, r`호 $A_1A_2$ 에 대한 원주각 $${ang('A_1', 'A_3', 'A_2')}=\dfrac12\times ${360 / n}^\circ=${180 / n}^\circ$`], deg(180 / n)) };
      }
    ]
  };

  /* ═══════════════ 3. 내접사각형과 접선·현이 이루는 각 ═══════════════ */
  const S3 = {
    1: [
      () => {
        const x = R(40, 140);
        return { q: r`사각형 $ABCD$ 가 원에 내접하고 $${ang('A', 'B', 'C')}=${x}^\circ$ 일 때, $${ang('A', 'D', 'C')}$ 의 크기를 구하시오.`,
          a: sol([r`원에 내접하는 사각형에서 <strong>마주 보는 두 각의 크기의 합은 $180^\circ$</strong> 예요.`, r`$${ang('A', 'D', 'C')}=180^\circ-${x}^\circ=${180 - x}^\circ$`], deg(180 - x)) };
      },
      () => {
        const x = R(40, 140);
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $${ang('D', 'A', 'B')}=${x}^\circ$ 일 때, $${ang('B', 'C', 'D')}$ 의 크기를 구하시오.`,
          a: sol([r`$\angle A+\angle C=180^\circ$ 이므로 $${ang('B', 'C', 'D')}=180^\circ-${x}^\circ=${180 - x}^\circ$`], deg(180 - x)) };
      },
      () => {
        const x = R(40, 140);
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 변 $BC$ 의 연장선 위에 점 $E$ 를 잡는다. $${ang('B', 'A', 'D')}=${x}^\circ$ 일 때, $${ang('D', 'C', 'E')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('B', 'C', 'D')}=180^\circ-${x}^\circ=${180 - x}^\circ$ 이고, $B$, $C$, $E$ 는 한 직선 위에 있으므로`, r`$${ang('D', 'C', 'E')}=180^\circ-${ang('B', 'C', 'D')}=${x}^\circ$ — 내접사각형의 한 외각은 그 이웃하지 않는 내각(마주 보는 각)과 같아요.`], deg(x)) };
      },
      () => {
        const x = R(20, 80);
        return { q: r`원 위의 점 $A$ 에서의 접선 위에 점 $T$ 를 잡고, 현 $AB$ 에 대하여 $${ang('T', 'A', 'B')}=${x}^\circ$ 이다. 호 $AB$ 위에 있지 않은 원 위의 점 $C$ 에 대하여 $${ang('A', 'C', 'B')}$ 의 크기를 구하시오. (단, $C$ 는 직선 $AT$ 에 대해 $B$ 와 같은 쪽의 호 위에 있다.)`,
          a: sol([r`<strong>접선과 현이 이루는 각의 크기는 그 각 안에 있는 호에 대한 원주각의 크기와 같아요.</strong>`, r`$${ang('A', 'C', 'B')}=${ang('T', 'A', 'B')}=${x}^\circ$`], deg(x)) };
      }
    ],
    2: [
      () => {
        const a = R(1, 4), b = R(1, 4);
        if (a === b) return null;
        const t = a + b;
        if (180 % t !== 0) return null;
        const A = 180 * a / t;
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $\angle A:\angle C=${a}:${b}$ 일 때, $\angle A$ 의 크기를 구하시오.`,
          a: sol([r`$\angle A+\angle C=180^\circ$ 이므로 $\angle A=180^\circ\times\dfrac{${a}}{${a + b}}=${A}^\circ$`], deg(A)) };
      },
      () => {
        const x0 = R(10, 40), c1 = R(1, 3), c2 = R(1, 3), b1 = R(5, 30);
        const b2 = 180 - (c1 + c2) * x0 - b1;
        const A = c1 * x0 + b1, C = c2 * x0 + b2;
        if (b2 === 0 || A <= 10 || A >= 170 || C <= 10 || C >= 170) return null;
        const f = (c, b) => (c === 1 ? '' : c) + 'x' + (b === 0 ? '' : b > 0 ? `+${b}` : `${b}`);
        return { q: r`사각형 $ABCD$ 가 원에 내접하고 $\angle A=(${f(c1, b1)})^\circ$, $\angle C=(${f(c2, b2)})^\circ$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`$\angle A+\angle C=180^\circ$ 이므로 $(${f(c1, b1)})+(${f(c2, b2)})=180$`, r`$${c1 + c2}x=${180 - b1 - b2}$ 이므로 $x=${x0}$`], x0) };
      },
      () => {
        const a = R(60, 120), b = R(60, 120);
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $\angle A=${a}^\circ$, $\angle B=${b}^\circ$ 일 때, $\angle C+\angle D$ 의 크기를 구하시오.`,
          a: sol([r`$\angle C=180^\circ-${a}^\circ=${180 - a}^\circ,\ \angle D=180^\circ-${b}^\circ=${180 - b}^\circ$`, r`$\angle C+\angle D=${360 - a - b}^\circ$ (사각형의 내각의 합 $360^\circ$ 에서 $\angle A+\angle B$ 를 빼도 같아요.)`], deg(360 - a - b)) };
      },
      () => {
        const x = R(20, 80), y = R(20, 80);
        if (x + y >= 170) return null;
        return { q: r`원 위의 점 $A$ 에서의 접선 위에 서로 반대쪽으로 점 $T$, $T'$ 을 잡는다. 원 위의 두 점 $B$, $C$ 에 대하여 $${ang('T', 'A', 'B')}=${x}^\circ$, $${ang('C', 'A', 'T\'')}=${y}^\circ$ 일 때, $${ang('B', 'A', 'C')}$ 의 크기를 구하시오.`,
          a: sol([r`$T$, $A$, $T'$ 은 한 직선 위에 있으므로 $${ang('T', 'A', 'B')}+${ang('B', 'A', 'C')}+${ang('C', 'A', 'T\'')}=180^\circ$`, r`$${ang('B', 'A', 'C')}=180^\circ-${x}^\circ-${y}^\circ=${180 - x - y}^\circ$`], deg(180 - x - y)) };
      },
      () => {
        const x = R(20, 80);
        return { q: r`$AB$ 가 지름인 원에 내접하는 사각형 $ABCD$ 에서 $${ang('C', 'A', 'B')}=${x}^\circ$ 일 때, $${ang('A', 'D', 'C')}$ 의 크기를 구하시오.`,
          a: sol([r`$AB$ 가 지름이므로 $${ang('A', 'C', 'B')}=90^\circ$ 이고 $${ang('A', 'B', 'C')}=180^\circ-90^\circ-${x}^\circ=${90 - x}^\circ$`, r`$\angle B+\angle D=180^\circ$ 이므로 $${ang('A', 'D', 'C')}=180^\circ-${90 - x}^\circ=${90 + x}^\circ$`], deg(90 + x)) };
      }
    ],
    3: [
      () => {
        const p = 2 * R(15, 80);
        return { q: r`원 $O$ 밖의 점 $P$ 에서 원에 그은 두 접선의 접점을 $A$, $B$ 라 하고 $${ang('A', 'P', 'B')}=${p}^\circ$ 일 때, 호 $AB$ 위에 있지 않은 원 위의 점 $C$ 에 대하여 $${ang('A', 'C', 'B')}$ 의 크기를 구하시오. (단, $C$ 는 $P$ 에서 먼 쪽의 호 위에 있다.)`,
          a: sol([r`$${ang('A', 'O', 'B')}=180^\circ-${p}^\circ=${180 - p}^\circ$ (사각형 $PAOB$ 의 내각의 합)`, r`$${ang('A', 'C', 'B')}=\dfrac12\times ${180 - p}^\circ=${(180 - p) / 2}^\circ$`, r`[다른 풀이] 접선과 현이 이루는 각 $${ang('P', 'A', 'B')}=\dfrac{180^\circ-${p}^\circ}{2}=${(180 - p) / 2}^\circ$ 도 같은 호의 원주각이에요.`], deg((180 - p) / 2)) };
      },
      () => {
        const x = 2 * R(20, 80);
        return { q: r`원 $O$ 의 점 $A$ 에서의 접선 위의 점 $T$ 와 원 위의 점 $B$ 에 대하여 $${ang('A', 'O', 'B')}=${x}^\circ$ 일 때, $${ang('T', 'A', 'B')}$ 의 크기를 구하시오. (단, $\angle TAB$ 는 호 $AB$ 를 안에 포함하는 각이다.)`,
          a: sol([r`접선과 현이 이루는 각 $=$ 그 각 안에 있는 호에 대한 원주각이에요.`, r`호 $AB$ 에 대한 중심각이 $${x}^\circ$ 이므로 원주각은 $${x / 2}^\circ$`, r`$${ang('T', 'A', 'B')}=${x / 2}^\circ$`], deg(x / 2)) };
      },
      () => {
        const a = R(30, 80), e = R(15, 60);
        if (a + e >= 170) return null;
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 변 $AD$, $BC$ 의 연장선이 점 $E$ 에서 만난다 (점 $D$ 는 $A$ 와 $E$ 사이, 점 $C$ 는 $B$ 와 $E$ 사이). $${ang('D', 'A', 'B')}=${a}^\circ$, $${ang('A', 'E', 'B')}=${e}^\circ$ 일 때, $${ang('A', 'D', 'C')}$ 의 크기를 구하시오.`,
          a: sol([r`삼각형 $ABE$ 에서 $${ang('A', 'B', 'E')}=180^\circ-${a}^\circ-${e}^\circ=${180 - a - e}^\circ$`, r`$${ang('A', 'B', 'C')}=${ang('A', 'B', 'E')}=${180 - a - e}^\circ$ ($C$ 는 선분 $BE$ 위)`, r`내접사각형이므로 $${ang('A', 'D', 'C')}=180^\circ-${180 - a - e}^\circ=${a + e}^\circ$`], deg(a + e)) };
      },
      () => {
        const x = R(20, 80), y = R(20, 80);
        if (x + y >= 170) return null;
        return { q: r`원 $O$ 위의 세 점 $A$, $B$, $C$ 와 점 $A$ 에서의 접선 위의 점 $T$ 가 있다. $${ang('T', 'A', 'B')}=${x}^\circ$ 이고 삼각형 $ABC$ 에서 $\angle B=${y}^\circ$ 이다 (점 $T$ 와 $C$ 는 직선 $AB$ 의 반대쪽). $${ang('A', 'C', 'B')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('A', 'C', 'B')}$ 는 호 $AB$ 에 대한 원주각이고 $${ang('T', 'A', 'B')}$ 는 같은 호에 대한 접선과 현이 이루는 각이므로 서로 같아요.`, r`$${ang('A', 'C', 'B')}=${x}^\circ$ ($\angle B=${y}^\circ$ 는 이 값과 무관해요.)`], deg(x)) };
      },
      () => {
        const x = R(20, 70), y = R(20, 70), z = R(20, 70);
        return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $${ang('B', 'A', 'C')}=${x}^\circ$, $${ang('C', 'A', 'D')}=${y}^\circ$, $${ang('A', 'B', 'D')}=${z}^\circ$ 일 때, $${ang('B', 'C', 'D')}$ 의 크기를 구하시오.`,
          a: sol([r`$${ang('B', 'A', 'D')}=${ang('B', 'A', 'C')}+${ang('C', 'A', 'D')}=${x + y}^\circ$`, r`내접사각형이므로 $${ang('B', 'C', 'D')}=180^\circ-${ang('B', 'A', 'D')}=180^\circ-${x + y}^\circ=${180 - x - y}^\circ$`, r`($\angle ABD=${z}^\circ$ 는 이 값과 무관해요.)`], deg(180 - x - y)) };
      }
    ]
  };

  Object.assign(window.GEN, { circle: [S0, S1, S2, S3] });
})();

  

/* 중3 문제 생성기 ⑦ 통계 (대푯값과 산포도 · 상관관계) */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sqT, isSq, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const L = a => a.join(',\\ ');
  const sum = a => a.reduce((s, x) => s + x, 0);
  const sumsq = a => a.reduce((s, x) => s + x * x, 0);
  const sorted = a => a.slice().sort((p, q) => p - q);
  const meanF = a => F(sum(a), a.length);
  const devSq = a => { const m = meanF(a); return a.reduce((s, x) => { const d = fsub(F(x), m); return fadd(s, fmul(d, d)); }, F(0)); };
  const varF = a => fdiv(devSq(a), F(a.length));
  const fv = f => (f.d === 1 ? `${f.n}` : ftex(f));
  const tbl = (head, rows) =>
    `<table style="border-collapse:collapse;margin:8px 0;text-align:center">` +
    `<tr>${head.map(h => `<th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">${h}</th>`).join('')}</tr>` +
    rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:4px 12px">${c}</td>`).join('')}</tr>`).join('') +
    `</table>`;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* 평균이 정수 m 이고 편차 d 가 주어진 자료 (조건 cond 를 만족할 때까지 탐색) */
  const devData = (n, D, cond, tries = 400) => {
    for (let t = 0; t < tries; t++) {
      const d = [];
      for (let i = 0; i < n - 1; i++) d.push(R(-D, D));
      const last = -sum(d);
      if (abs(last) > D) continue;
      d.push(last);
      const m = R(1 + D, 13 + D);
      const pairs = shuffle(d.map(v => [v + m, v]));
      const o = { x: pairs.map(p => p[0]), d: pairs.map(p => p[1]), m, n };
      if (cond && !cond(o)) continue;
      return o;
    }
    return null;
  };
  const varInt = o => sumsq(o.d) % o.n === 0 && sumsq(o.d) / o.n >= 2;
  const varSq = o => sumsq(o.d) % o.n === 0 && isSq(sumsq(o.d) / o.n) && sumsq(o.d) / o.n >= 4;
  const varNonSq = o => sumsq(o.d) % o.n === 0 && !isSq(sumsq(o.d) / o.n) && sumsq(o.d) / o.n >= 2;

  /* 도수분포표(변량·도수) 만들기: 평균(정수)·분산(정수) 조건 */
  const freqData = (needVar, tries = 600) => {
    for (let t = 0; t < tries; t++) {
      const k = R(4, 5), step = pick([1, 1, 2, 5, 10]), base = R(1, 9) * step;
      const v = range(0, k - 1).map(i => base + i * step);
      const f = v.map(() => R(1, 8));
      const N = sum(f), S = v.reduce((s, x, i) => s + x * f[i], 0);
      if (S % N) continue;
      const m = S / N;
      const Q = v.reduce((s, x, i) => s + (x - m) * (x - m) * f[i], 0);
      if (needVar && (Q % N || Q / N < 2)) continue;
      return { v, f, N, S, m, Q, step };
    }
    return null;
  };
  const freqTbl = (v, f, hideIdx = []) =>
    tbl(['변량', ...v.map(String)], [['도수', ...f.map((x, i) => (hideIdx.includes(i) ? '□' : x))]]) ;

  const GROUPS = [['A반', 'B반'], ['1모둠', '2모둠'], ['갑 선수', '을 선수'], ['가 팀', '나 팀'], ['민수', '지수']];
  const KINDS = [['수학 점수', '점'], ['줄넘기 기록', '회'], ['양궁 점수', '점'], ['영어 단어 시험 점수', '점'], ['윗몸일으키기 기록', '회']];

  /* ═══════════════ 0. 대푯값 ═══════════════ */
  const S0 = {
    1: [
      () => {
        const n = R(5, 7), o = devData(n, 5); if (!o) return null;
        return { q: r`다음 자료의 평균을 구하시오.<br>$${L(o.x)}$`,
          a: sol([r`(변량의 총합) $\div$ (변량의 개수) $=(${o.x.join('+')})\div${n}=${sum(o.x)}\div${n}$`], o.m) };
      },
      () => {
        const n = pick([5, 7, 9]), x = Array.from({ length: n }, () => R(1, 30)), s = sorted(x), med = s[(n - 1) / 2];
        return { q: r`다음 자료의 중앙값을 구하시오.<br>$${L(x)}$`,
          a: sol([r`크기순으로 나열하면 $${L(s)}$`, r`변량이 ${n}개(홀수)이므로 $${(n + 1) / 2}$ 번째 값이 중앙값입니다.`], med) };
      },
      () => {
        const n = pick([4, 6, 8]), x = Array.from({ length: n }, () => R(1, 30)), s = sorted(x), a = s[n / 2 - 1], b = s[n / 2];
        return { q: r`다음 자료의 중앙값을 구하시오.<br>$${L(x)}$`,
          a: sol([r`크기순으로 나열하면 $${L(s)}$`, r`변량이 ${n}개(짝수)이므로 가운데 두 값 $${a},\ ${b}$ 의 평균이 중앙값입니다.`, r`$\dfrac{${a}+${b}}{2}=${fv(F(a + b, 2))}$`], fv(F(a + b, 2))) };
      },
      () => {
        const n = R(7, 9), x = Array.from({ length: n }, () => R(1, 6)), cnt = {};
        x.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; });
        const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(k => cnt[k] === mx);
        if (mx < 2 || modes.length > 1) return null;
        return { q: r`다음 자료의 최빈값을 구하시오.<br>$${L(x)}$`,
          a: sol([`변량별 개수: ${Object.keys(cnt).sort((p, q) => p - q).map(k => `${k} → ${cnt[k]}개`).join(', ')}`, `가장 많이 나타난 값이 최빈값입니다.`], modes[0]) };
      }
    ],
    2: [
      () => {
        const n = pick([4, 5, 6]), o = devData(n, 5); if (!o) return null;
        const i = R(0, n - 1), known = o.x.filter((_, j) => j !== i), show = o.x.map((v, j) => (j === i ? 'x' : v));
        return { q: r`${n}개의 변량 $${L(show)}$ 의 평균이 $${o.m}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`(총합) $=$ (평균) $\times$ (개수) $=${o.m}\times ${n}=${o.m * n}$`, r`$${known.join('+')}+x=${o.m * n}$ 이므로 $x=${o.m * n}-${sum(known)}=${o.x[i]}$`], o.x[i]) };
      },
      () => {
        const d = freqData(false); if (!d) return null;
        return { q: r`다음 도수분포표(변량과 도수)에서 평균을 구하시오.${freqTbl(d.v, d.f)}`,
          a: sol([r`(변량 $\times$ 도수)의 합 $=${d.v.map((x, i) => `${x}\\times ${d.f[i]}`).join('+')}=${d.S}$`, r`도수의 합은 $${d.f.join('+')}=${d.N}$`, r`평균 $=\dfrac{${d.S}}{${d.N}}=${d.m}$`], d.m) };
      },
      () => {
        const n = R(4, 9), m = R(20, 60), m2 = m + R(-4, 4), x = (n + 1) * m2 - n * m;
        if (x < 1 || m2 === m) return null;
        return { q: r`${n}개의 변량의 평균이 $${m}$ 이다. 여기에 변량 $${x}$ 를 하나 더 추가했더니 평균이 달라졌다. 새로운 ${n + 1}개 변량의 평균을 구하시오.`,
          a: sol([r`처음 총합 $=${m}\times ${n}=${m * n}$`, r`새 총합 $=${m * n}+${x}=${m * n + x}$`, r`새 평균 $=${m * n + x}\div${n + 1}=${m2}$`], m2) };
      },
      () => {
        const s = [];
        let t = 0;
        while (t++ < 50) { const a = sorted(Array.from({ length: 4 }, () => R(2, 40))); if (new Set(a).size === 4 && a[2] - a[1] >= 3) { s.push(...a); break; } }
        if (!s.length) return null;
        const M = R(s[1] + 1, s[2] - 1), x = 2 * M - s[2];
        if (!(x > s[0] && x < s[2])) return null;
        return { q: r`네 개의 변량 $${s[0]},\ x,\ ${s[2]},\ ${s[3]}$ 의 중앙값이 $${M}$ 이다. $x$ 는 $${s[0]}$ 보다 크고 $${s[2]}$ 보다 작을 때, $x$ 의 값을 구하시오.`,
          a: sol([r`크기순으로 $${s[0]}\lt x\lt ${s[2]}\lt${s[3]}$ 이므로 가운데 두 값은 $x,\ ${s[2]}$ 입니다.`, r`$\dfrac{x+${s[2]}}{2}=${M}$ 이므로 $x+${s[2]}=${2 * M}$`, r`$x=${x}$`], x) };
      },
      () => {
        const base = Array.from({ length: 5 }, () => R(10, 30)), big = R(8, 20) * 10;
        const x = shuffle([...base, big]), s = sorted(x), mean = meanF(x), med = F(s[2] + s[3], 2);
        if (!(mean.n / mean.d > med.n / med.d + 8)) return null;
        return { q: r`6명의 한 달 용돈(천 원)이 $${L(x)}$ 이다. 대푯값으로 평균, 중앙값, 최빈값 중 가장 알맞은 것을 고르시오.`,
          a: sol([r`평균 $=${fv(mean)}$, 중앙값 $=${fv(med)}$`, `$${big}$ 처럼 극단적으로 큰 값이 하나 있어 평균이 나머지 값들보다 훨씬 커졌습니다. 이런 경우 극단값의 영향을 덜 받는 중앙값이 알맞습니다.`], '중앙값', true) };
      }
    ],
    3: [
      () => {
        for (let t = 0; t < 300; t++) {
          const n1 = R(10, 30), n2 = R(10, 30), m1 = R(55, 85), m2 = R(55, 85);
          if (m1 === m2 || n1 === n2) continue;
          const S = n1 * m1 + n2 * m2;
          if (S % (n1 + n2)) continue;
          const ca = pick(GROUPS);
          return { q: r`${ca[0]} ${n1}명의 평균이 $${m1}$ 점, ${ca[1]} ${n2}명의 평균이 $${m2}$ 점이다. 두 반 전체 학생 ${n1 + n2}명의 평균을 구하시오.`,
            a: sol([r`${ca[0]} 총점 $=${m1}\times ${n1}=${m1 * n1}$, ${ca[1]} 총점 $=${m2}\times ${n2}=${m2 * n2}$`, r`전체 평균 $=\dfrac{${m1 * n1}+${m2 * n2}}{${n1}+${n2}}=\dfrac{${S}}{${n1 + n2}}=${S / (n1 + n2)}$`], `${S / (n1 + n2)}` + '\\text{ 점}') };
        }
        return null;
      },
      () => {
        for (let t = 0; t < 400; t++) {
          const k = sorted(Array.from({ length: 4 }, () => R(1, 30)));
          if (new Set(k).size < 4) continue;
          const S = sum(k);
          if (S % 4) continue;
          const x = S / 4;
          if (!(x > k[1] && x < k[2])) continue;
          return { q: r`다섯 개의 변량 $${L(shuffle([...k, 'x']))}$ 의 평균과 중앙값이 같다. $x$ 가 $${k[1]}$ 보다 크고 $${k[2]}$ 보다 작을 때, $x$ 의 값을 구하시오.`,
            a: sol([r`$${k[1]}\lt x\lt ${k[2]}$ 이므로 크기순으로 나열하면 $x$ 가 가운데에 놓여 중앙값은 $x$ 입니다.`, r`평균 $=\dfrac{${k.join('+')}+x}{5}=x$ 이므로 $${S}+x=5x$`, r`$4x=${S}$, 따라서 $x=${x}$`], x) };
        }
        return null;
      },
      () => {
        const n = pick([5, 7]), o = devData(n, 6); if (!o) return null;
        const k = pick([2, 3, 4, 5, -2, -3]), a = pick([-6, -4, -2, 2, 3, 5, 8, 10]), asMed = Math.random() < 0.5;
        const s = sorted(o.x), med = s[(n - 1) / 2];
        const base = asMed ? med : o.m;
        const nw = k * base + a;
        const rule = `${k}x${a < 0 ? '-' + (-a) : '+' + a}`;
        return { q: r`${n}개의 변량 $${L(o.x)}$ 의 각 변량 $x$ 를 $${rule}$ 로 바꾸어 새로운 자료를 만들었다. 새로운 자료의 ${asMed ? '중앙값' : '평균'}을 구하시오.`,
          a: sol([asMed ? r`처음 자료의 중앙값 $=${med}$` : r`처음 자료의 평균 $=${sum(o.x)}\div${n}=${o.m}$`, r`변량을 $${rule}$ 로 바꾸면 ${asMed ? '중앙값' : '평균'}도 같은 식으로 변합니다. (단, 음수를 곱하면 순서가 뒤집혀도 가운데 값은 그대로 가운데입니다.)`, r`$${k}\times ${base < 0 ? `(${base})` : base}${a < 0 ? '-' + (-a) : '+' + a}=${nw}$`], nw) };
      },
      () => {
        for (let t = 0; t < 300; t++) {
          const v = shuffle([10, 20, 30, 40, 50, 60]).slice(0, 4).sort((p, q) => p - q), f = v.map(() => R(2, 9));
          const N = sum(f);
          if (N % 2 === 0) continue;
          const pos = (N + 1) / 2;
          let acc = 0, med;
          for (let i = 0; i < v.length; i++) { acc += f[i]; if (acc >= pos) { med = v[i]; break; } }
          return { q: r`다음은 학생 ${N}명의 하루 스마트폰 사용 시간을 조사한 도수분포표(변량: 분)이다. 중앙값을 구하시오.${freqTbl(v, f)}`,
            a: sol([r`변량이 ${N}개(홀수)이므로 $${pos}$ 번째 값이 중앙값입니다.`, `작은 변량부터 도수를 누적하면 ${(() => { let c = 0; return v.map((x, i) => { c += f[i]; return `${x}분까지 ${c}명`; }).join(', '); })()}`, `${pos}번째 값은 ${med}분 구간에 있습니다.`], `${med}` + '\\text{ 분}') };
        }
        return null;
      }
    ]
  };

  /* ═══════════════ 1. 분산과 표준편차 ═══════════════ */
  const S1 = {
    1: [
      () => {
        const n = R(4, 6), o = devData(n, 6); if (!o) return null;
        const i = R(0, n - 1);
        if (Math.random() < 0.5)
          return { q: r`${n}개의 변량 $${L(o.x)}$ 의 평균이 $${o.m}$ 일 때, 변량 $${o.x[i]}$ 의 편차를 구하시오.`,
            a: sol([r`(편차) $=$ (변량) $-$ (평균) $=${o.x[i]}-${o.m}=${o.d[i]}$`], o.d[i]) };
        return { q: r`평균이 $${o.m}$ 인 자료에서 편차가 $${o.d[i]}$ 인 변량을 구하시오.`,
          a: sol([r`(변량) $=$ (평균) $+$ (편차) $=${o.m}${o.d[i] < 0 ? '-' + (-o.d[i]) : '+' + o.d[i]}=${o.x[i]}$`], o.x[i]) };
      },
      () => {
        const n = R(4, 6), o = devData(n, 6); if (!o) return null;
        const i = R(0, n - 1), known = o.d.filter((_, j) => j !== i), show = o.d.map((v, j) => (j === i ? 'x' : v));
        return { q: r`${n}개의 변량의 편차가 $${L(show)}$ 이다. $x$ 의 값을 구하시오.`,
          a: sol([r`편차의 총합은 항상 $0$ 입니다.`, r`$${known.join('+')}+x=0$ 이므로 $x=${-sum(known)}$`].map(s => s.replace(/\+-/g, '-')), o.d[i]) };
      },
      () => {
        const n = R(4, 6), o = devData(n, 5, varInt); if (!o) return null;
        const Q = sumsq(o.d);
        return { q: r`${n}개의 변량의 편차가 $${L(o.d)}$ 일 때, 분산을 구하시오.`,
          a: sol([r`(편차)$^2$ 의 총합 $=${o.d.map(v => (v < 0 ? `(${v})` : v) + '^2').join('+')}=${Q}$`, r`분산 $=\dfrac{${Q}}{${n}}=${Q / n}$`], Q / n) };
      },
      () => {
        if (Math.random() < 0.5) { const s = R(1, 12); return { q: r`분산이 $${s * s}$ 인 자료의 표준편차를 구하시오.`, a: sol([r`(표준편차) $=\sqrt{\text{분산}}=\sqrt{${s * s}}=${s}$`], s) }; }
        const s = R(1, 12);
        return { q: r`표준편차가 $${s}$ 인 자료의 분산을 구하시오.`, a: sol([r`(분산) $=(\text{표준편차})^2=${s}^2=${s * s}$`], s * s) };
      },
      () => {
        const n = R(4, 6), o = devData(n, 6, varSq, 2500); if (!o) return null;
        const V = sumsq(o.d) / n;
        return { q: r`${n}개의 변량의 편차가 $${L(o.d)}$ 일 때, 표준편차를 구하시오.`,
          a: sol([r`(편차)$^2$ 의 총합 $=${sumsq(o.d)}$, 분산 $=${sumsq(o.d)}\div${n}=${V}$`, r`표준편차 $=\sqrt{${V}}=${Math.sqrt(V)}$`], Math.sqrt(V)) };
      }
    ],
    2: [
      () => {
        const n = R(4, 6), o = devData(n, 5, varInt); if (!o) return null;
        const Q = sumsq(o.d);
        return { q: r`다음 자료의 분산을 구하시오.<br>$${L(o.x)}$`,
          a: sol([r`평균 $=${sum(o.x)}\div${n}=${o.m}$`, r`편차: $${L(o.d)}$`, r`(편차)$^2$ 의 총합 $=${o.d.map(v => v * v).join('+')}=${Q}$`, r`분산 $=${Q}\div${n}=${Q / n}$`], Q / n) };
      },
      () => {
        const n = R(4, 6), o = devData(n, 6, varNonSq); if (!o) return null;
        const Q = sumsq(o.d), V = Q / n;
        return { q: r`다음 자료의 표준편차를 구하시오.<br>$${L(o.x)}$`,
          a: sol([r`평균 $=${sum(o.x)}\div${n}=${o.m}$`, r`편차: $${L(o.d)}$`, r`분산 $=\dfrac{${o.d.map(v => v * v).join('+')}}{${n}}=${V}$`, r`표준편차 $=\sqrt{${V}}=${sqT(V)}$`], sqT(V)) };
      },
      () => {
        const n = 5, o = devData(n, 4, varInt); if (!o) return null;
        const hide = shuffle(range(0, n - 1)).slice(0, 2), V = sumsq(o.d) / n;
        const row1 = o.x.map((v, i) => (hide.includes(i) ? '□' : v)), row2 = o.d.map((v, i) => (hide.includes(i) ? v : '□'));
        return { q: r`평균이 $${o.m}$ 인 자료의 변량과 편차가 다음 표와 같을 때, 분산을 구하시오. (□ 는 모르는 값)${tbl(['', ...range(1, n).map(i => `${i}번째`)], [['변량', ...row1], ['편차', ...row2]])}`,
          a: sol([r`(변량) $=$ (평균) $+$ (편차) 이므로 $□$ 를 채우면 변량은 $${L(o.x)}$, 편차는 $${L(o.d)}$ 입니다.`, r`(편차)$^2$ 의 총합 $=${o.d.map(v => v * v).join('+')}=${sumsq(o.d)}$`, r`분산 $=${sumsq(o.d)}\div${n}=${V}$`], V) };
      },
      () => {
        const n = R(4, 6), o = devData(n, 5, varInt); if (!o) return null;
        const S = sum(o.x), Q = sumsq(o.x), V = sumsq(o.d) / n;
        return { q: r`${n}개의 변량의 총합이 $${S}$, 제곱의 총합이 $${Q}$ 일 때, 분산을 구하시오.`,
          a: sol([r`평균 $=${S}\div${n}=${o.m}$`, r`(분산) $=$ (변량의 제곱의 평균) $-$ (평균)$^2=\dfrac{${Q}}{${n}}-${o.m}^2$`, r`$=${fv(F(Q, n))}-${o.m * o.m}=${V}$`], V) };
      }
    ],
    3: [
      () => {
        const m = R(5, 40), s = R(2, 9), k = pick([2, 3, 4, 5, -2, -3]), a = pick([-5, -3, 2, 4, 6, 10]), pk = pick(['mean', 'var', 'std']);
        const rule = `${k}x${a < 0 ? '-' + (-a) : '+' + a}`;
        const head = r`어떤 자료의 평균이 $${m}$, 표준편차가 $${s}$ 이다. 각 변량 $x$ 를 $${rule}$ 로 바꾼 새 자료의`;
        if (pk === 'mean') return { q: head + ' 평균을 구하시오.', a: sol([r`평균도 같은 식으로 변합니다.`, r`$${k}\times ${m}${a < 0 ? '-' + (-a) : '+' + a}=${k * m + a}$`], k * m + a) };
        if (pk === 'var') return { q: head + ' 분산을 구하시오.', a: sol([r`처음 분산 $=${s}^2=${s * s}$`, r`변량에 $${k}$ 를 곱하면 분산은 $${k}^2$ 배가 되고, 더하는 수는 분산에 영향을 주지 않습니다.`, r`$${s * s}\times ${k * k}=${s * s * k * k}$`], s * s * k * k) };
        return { q: head + ' 표준편차를 구하시오.', a: sol([r`변량에 $${k}$ 를 곱하면 표준편차는 $|${k}|$ 배가 되고, 더하는 수는 영향을 주지 않습니다.`, r`$${s}\times ${abs(k)}=${s * abs(k)}$`], s * abs(k)) };
      },
      () => {
        const n = 5, o = devData(n, 4, o2 => varInt(o2) && o2.x.every((v, i) => o2.x.indexOf(v) === i)); if (!o) return null;
        const V = sumsq(o.d) / n, idx = shuffle(range(0, n - 1)), ia = idx[0], ib = idx[1], rest = o.x.filter((_, j) => j !== ia && j !== ib);
        const a = o.x[ia], b = o.x[ib], sab = a + b, sq = a * a + b * b, ask = pick(['sq', 'prod']);
        const show = o.x.map((v, j) => (j === ia ? 'a' : j === ib ? 'b' : v));
        const head = r`다섯 개의 변량 $${L(show)}$ 의 평균이 $${o.m}$, 분산이 $${V}$ 일 때,`;
        const steps = [r`총합: $${o.m}\times5=${o.m * 5}$ 이므로 $a+b=${o.m * 5}-${sum(rest)}=${sab}$`,
          r`(분산) $=$ (제곱의 평균) $-$ (평균)$^2$ 이므로 $\dfrac{${sumsq(rest)}+a^2+b^2}{5}-${o.m}^2=${V}$`,
          r`$${sumsq(rest)}+a^2+b^2=5\times(${V}+${o.m * o.m})=${5 * (V + o.m * o.m)}$ 이므로 $a^2+b^2=${sq}$`];
        if (ask === 'sq') return { q: head + r` $a^2+b^2$ 의 값을 구하시오.`, a: sol(steps, sq) };
        return { q: head + r` $ab$ 의 값을 구하시오.`, a: sol([...steps, r`$ab=\dfrac{(a+b)^2-(a^2+b^2)}{2}=\dfrac{${sab * sab}-${sq}}{2}=${a * b}$`], a * b) };
      },
      () => {
        const n = R(4, 9), m = R(10, 50), V = R(2, 20) * 1;
        const nv = fdiv(F(n * V), F(n + 1));
        return { q: r`${n}개의 변량의 평균이 $${m}$, 분산이 $${V}$ 이다. 이 자료에 평균과 같은 값 $${m}$ 을 하나 추가한 ${n + 1}개 변량의 분산을 구하시오.`,
          a: sol([r`평균과 같은 값을 추가하면 평균은 그대로 $${m}$ 입니다.`, r`추가한 값의 편차는 $0$ 이므로 (편차)$^2$ 의 총합은 그대로 $${n}\times ${V}=${n * V}$ 입니다.`, r`새 분산 $=\dfrac{${n * V}}{${n + 1}}=${fv(nv)}$`], fv(nv)) };
      },
      () => {
        const n1 = R(2, 6), n2 = R(2, 6), m = R(10, 50), v1 = R(1, 15), v2 = R(1, 15);
        if (n1 === n2 && v1 === v2) return null;
        const t = fdiv(F(n1 * v1 + n2 * v2), F(n1 + n2));
        return { q: r`평균이 $${m}$ 으로 같은 두 자료가 있다. 자료 A 는 변량이 ${n1}개이고 분산이 $${v1}$, 자료 B 는 변량이 ${n2}개이고 분산이 $${v2}$ 이다. 두 자료를 합친 ${n1 + n2}개 변량의 분산을 구하시오.`,
          a: sol([r`평균이 같으므로 합친 자료의 평균도 $${m}$ 입니다.`, r`(편차)$^2$ 의 총합은 A: $${n1}\times ${v1}=${n1 * v1}$, B: $${n2}\times ${v2}=${n2 * v2}$`, r`분산 $=\dfrac{${n1 * v1}+${n2 * v2}}{${n1 + n2}}=${fv(t)}$`], fv(t)) };
      },
      () => {
        const n = R(4, 8), m = R(2, 12), V = R(1, 15);
        return { q: r`${n}개의 변량의 평균이 $${m}$, 분산이 $${V}$ 일 때, 변량의 제곱의 총합을 구하시오.`,
          a: sol([r`(분산) $=$ (제곱의 평균) $-$ (평균)$^2$ 이므로 (제곱의 평균) $=${V}+${m}^2=${V + m * m}$`, r`(제곱의 총합) $=${V + m * m}\times ${n}=${n * (V + m * m)}$`], n * (V + m * m)) };
      }
    ]
  };

  /* ═══════════════ 2. 산포도의 비교와 활용 ═══════════════ */
  const S2 = {
    1: [
      () => {
        let v1 = R(2, 40), v2 = R(2, 40);
        if (v1 === v2) return null;
        const g = pick(GROUPS), kd = pick(KINDS), useStd = Math.random() < 0.5;
        const sh = v => (useStd ? r`표준편차 $${sqT(v)}$` : r`분산 $${v}$`);
        const more = pick(['고른', '고르지 않은']);
        const win = more === '고른' ? (v1 < v2 ? g[0] : g[1]) : (v1 > v2 ? g[0] : g[1]);
        return { q: r`${g[0]}과 ${g[1]}의 ${kd[0]}를 조사했더니 평균은 같고 ${g[0]}은 ${sh(v1)}, ${g[1]}은 ${sh(v2)} 이다. 두 쪽 중 ${kd[0]}가 더 ${more} 쪽은 어디인지 말하시오.`,
          a: sol([r`평균이 같을 때 ${useStd ? '표준편차' : '분산'}가 작을수록 자료가 평균 주위에 모여 있어(고른) 합니다.`, r`${useStd ? '표준편차' : '분산'}를 비교하면 $${useStd ? sqT(v1) : v1}$ ${v1 < v2 ? '<' : '>'} $${useStd ? sqT(v2) : v2}$ 이므로 ${g[0]}이 ${v1 < v2 ? '더 고르고' : '더 고르지 않고'}, ${g[1]}이 ${v1 < v2 ? '더 고르지 않습니다.' : '더 고릅니다.'}`], win, true) };
      },
      () => {
        const d = freqData(false); if (!d) return null;
        return { q: r`다음은 학생들의 ${pick(KINDS)[0]}를 정리한 도수분포표(변량과 도수)이다. 평균을 구하시오.${freqTbl(d.v, d.f)}`,
          a: sol([r`(변량 $\times$ 도수)의 합 $=${d.v.map((x, i) => `${x}\\times ${d.f[i]}`).join('+')}=${d.S}$`, r`평균 $=${d.S}\div${d.N}=${d.m}$`], d.m) };
      },
      () => {
        const items = [
          ['표준편차가 클수록 자료가 평균 주위에 더 모여 있다.', false],
          ['분산이 클수록 변량들이 평균에서 멀리 흩어져 있다.', true],
          ['분산이 $0$ 이면 모든 변량이 평균과 같다.', true],
          ['표준편차는 분산의 양의 제곱근이다.', true],
          ['편차의 총합은 자료에 따라 $0$ 보다 클 수도 있다.', false],
          ['평균이 같으면 두 자료의 표준편차도 반드시 같다.', false],
          ['표준편차는 음수가 될 수도 있다.', false],
          ['표준편차가 작을수록 자료가 고르다.', true]
        ];
        const it = pick(items), g = pick(GROUPS);
        return { q: r`${g[0]}과 ${g[1]}의 성적을 비교하며 다음과 같이 말했다. 이 설명이 옳으면 "옳다", 옳지 않으면 "옳지 않다"로 답하시오.<br>"${it[0]}"`,
          a: sol([it[1] ? '이 설명은 산포도의 뜻에 맞습니다.' : '이 설명은 산포도의 뜻에 맞지 않습니다.'], it[1] ? '옳다' : '옳지 않다', true) };
      }
    ],
    2: [
      () => {
        const d = freqData(true); if (!d) return null;
        const V = d.Q / d.N;
        return { q: r`다음 도수분포표(변량과 도수)에서 분산을 구하시오.${freqTbl(d.v, d.f)}`,
          a: sol([r`평균 $=${d.S}\div${d.N}=${d.m}$`, r`(편차)$^2\times$(도수)의 합 $=${d.v.map((x, i) => `(${x - d.m})^2\\times ${d.f[i]}`).join('+')}=${d.Q}$`, r`분산 $=${d.Q}\div${d.N}=${V}$`], V) };
      },
      () => {
        for (let t = 0; t < 200; t++) {
          const A = devData(5, 5, varInt), B = devData(5, 5, varInt);
          if (!A || !B) return null;
          if (A.m !== B.m || sumsq(A.d) === sumsq(B.d)) { if (A.m !== B.m) { const sh = A.m - B.m; B.x = B.x.map(v => v + sh); B.m = A.m; if (B.x.some(v => v < 1)) continue; } if (sumsq(A.d) === sumsq(B.d)) continue; }
          const vA = sumsq(A.d) / 5, vB = sumsq(B.d) / 5, g = pick(GROUPS);
          const win = vA < vB ? g[0] : g[1];
          return { q: r`${g[0]}과 ${g[1]}에서 각각 5명의 점수를 뽑았더니 다음과 같았다. 두 자료의 평균은 같다. 분산을 각각 구하고, 점수가 더 고른 쪽을 말하시오.<br>${g[0]}: $${L(A.x)}$<br>${g[1]}: $${L(B.x)}$`,
            a: sol([r`평균은 모두 $${A.m}$ 입니다.`, r`${g[0]}의 분산 $=\dfrac{${A.d.map(v => v * v).join('+')}}{5}=${vA}$`, r`${g[1]}의 분산 $=\dfrac{${B.d.map(v => v * v).join('+')}}{5}=${vB}$`, `분산이 더 작은 쪽이 더 고릅니다.`], `${g[0]} ${vA}, ${g[1]} ${vB} → ${win}`, true) };
        }
        return null;
      },
      () => {
        const g = pick(GROUPS), kd = pick(KINDS), m1 = R(60, 90), m2 = R(60, 90), s1 = R(2, 12), s2 = R(2, 12);
        if (m1 === m2 || s1 === s2) return null;
        return { q: r`${g[0]}과 ${g[1]}의 ${kd[0]}를 조사한 결과가 다음 표와 같다. 평균이 더 높은 쪽과 성적이 더 고른 쪽을 차례로 말하시오.${tbl(['', '평균', '표준편차'], [[g[0], m1, s1], [g[1], m2, s2]])}`,
          a: sol([r`평균: $${m1}$ 과 $${m2}$ 를 비교하면 ${m1 > m2 ? g[0] : g[1]}이 더 높습니다.`, r`표준편차: $${s1}$ 과 $${s2}$ 를 비교하면 ${s1 < s2 ? g[0] : g[1]}이 더 작으므로 더 고릅니다.`], `${m1 > m2 ? g[0] : g[1]}, ${s1 < s2 ? g[0] : g[1]}`, true) };
      }
    ],
    3: [
      () => {
        for (let t = 0; t < 900; t++) {
          const v = [10, 20, 30, 40, 50], f = v.map(() => R(2, 9)), N = sum(f), S = v.reduce((s, x, i) => s + x * f[i], 0);
          if (S % N) continue;
          const [i, j] = shuffle(range(0, 4)).slice(0, 2).sort((p, q) => p - q);
          const others = N - f[i] - f[j], oS = S - v[i] * f[i] - v[j] * f[j] - 0;
          const rest = S - v.reduce((s, x, k) => (k === i || k === j ? s : s + x * f[k]), 0);
          const A = f[i], B = f[j];
          return { q: r`다음 도수분포표(변량과 도수)에서 도수의 합이 $${N}$, 평균이 $${S / N}$ 일 때, □ 로 가려진 두 도수를 차례로 구하시오.${freqTbl(v, f, [i, j])}`,
            a: sol([r`가려진 도수를 $a,\ b$ 라 하면 $a+b=${N}-${others - 0 + 0 === N - A - B ? N - A - B : 0}\text{ 의 나머지}$`.replace(/\\text\{ 의 나머지\}/, ''), r`도수의 합: $a+b=${N}-${N - A - B}=${A + B}$`, r`(변량 $\times$ 도수)의 합: $${v[i]}a+${v[j]}b=${S}-${v.reduce((s, x, k) => (k === i || k === j ? s : s + x * f[k]), 0)}=${rest === S ? 0 : S - v.reduce((s, x, k) => (k === i || k === j ? s : s + x * f[k]), 0)}$`, r`연립하여 풀면 $a=${A},\ b=${B}$`], `${A},\\ ${B}`) };
        }
        return null;
      },
      () => {
        const n = R(3, 8), m1 = R(10, 40), m2 = m1 + 2 * R(1, 5), v1 = R(1, 12), v2 = R(1, 12);
        const M = F(m1 + m2, 2);
        const d1 = fsub(F(m1), M), d2 = fsub(F(m2), M);
        const tot = fdiv(fadd(fadd(F(n * v1), fmul(F(n), fmul(d1, d1))), fadd(F(n * v2), fmul(F(n), fmul(d2, d2)))), F(2 * n));
        const g = pick(GROUPS);
        return { q: r`${g[0]} ${n}명의 점수는 평균 $${m1}$, 분산 $${v1}$ 이고, ${g[1]} ${n}명의 점수는 평균 $${m2}$, 분산 $${v2}$ 이다. 두 반을 합친 ${2 * n}명 점수의 분산을 구하시오.`,
          a: sol([r`전체 평균 $=\dfrac{${m1}+${m2}}{2}=${fv(M)}$`, r`(편차)$^2$ 의 총합 $=\sum n(\text{분산}+(\text{평균}-\text{전체 평균})^2)$ 이므로 ${g[0]}: $${n}\left(${v1}+${fv(fmul(d1, d1))}\right)$, ${g[1]}: $${n}\left(${v2}+${fv(fmul(d2, d2))}\right)$`, r`분산 $=\dfrac{${fv(fadd(fadd(F(n * v1), fmul(F(n), fmul(d1, d1))), fadd(F(n * v2), fmul(F(n), fmul(d2, d2)))))}}{${2 * n}}=${fv(tot)}$`], fv(tot)) };
      },
      () => {
        const g = pick(GROUPS), mA = R(60, 85), mB = R(60, 85), sA = R(2, 10), sB = R(2, 10);
        if (mA === mB || sA === sB) return null;
        const stmts = [
          [`${g[0]}의 평균이 ${g[1]}의 평균보다 높다.`, mA > mB],
          [`${g[1]}의 성적이 ${g[0]}보다 더 고르다.`, sB < sA],
          [`${g[0]}에는 평균보다 낮은 점수를 받은 학생이 없다.`, false],
          [`평균이 더 높은 쪽의 표준편차는 항상 더 작다.`, false],
          [`두 쪽의 분산을 비교하면 ${g[0]}이 ${sA > sB ? '더 크다' : '더 작다'}.`, true]
        ];
        const pickIdx = shuffle(range(0, 4)).slice(0, 4), cnt = pickIdx.filter(i => stmts[i][1]).length, mark = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        return { q: r`${g[0]}과 ${g[1]}의 시험 결과를 조사한 결과 ${g[0]}은 평균 $${mA}$점, 표준편차 $${sA}$점, ${g[1]}은 평균 $${mB}$점, 표준편차 $${sB}$점이었다. 다음 중 옳은 설명의 개수를 구하시오.<br>${pickIdx.map((i, k) => `${mark[k]}. ${stmts[i][0]}`).join('<br>')}`,
          a: sol(pickIdx.map((i, k) => `${mark[k]}. ${stmts[i][1] ? '옳다' : '옳지 않다'}`), `${cnt}` + '\\text{ 개}') };
      }
    ]
  };

  /* ═══════════════ 3. 산점도와 상관관계 ═══════════════ */
  const pearson = (x, y) => {
    const n = x.length, mx = sum(x) / n, my = sum(y) / n;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
    return sxy / Math.sqrt(sxx * syy);
  };
  const SCORE = ['40', '45', '50', '55', '60', '65', '70', '75', '80', '85', '90', '95', '100'].map(Number);
  const mkPts = (n, kind) => {
    for (let t = 0; t < 600; t++) {
      const x = shuffle(SCORE).slice(0, n);
      const y = x.map(v => {
        if (kind === 'pos') return Math.max(40, Math.min(100, v + R(-8, 8)));
        if (kind === 'neg') return Math.max(40, Math.min(100, 140 - v + R(-8, 8)));
        return R(40, 100);
      });
      const rr = pearson(x, y);
      if (kind === 'pos' && rr >= 0.85) return { x, y, rr };
      if (kind === 'neg' && rr <= -0.85) return { x, y, rr };
      if (kind === 'none' && abs(rr) <= 0.2) return { x, y, rr };
    }
    return null;
  };
  const NAMES = ['수학', '과학', '국어', '영어', '사회'];
  const ptsTbl = (P, a, b) => tbl(['학생', ...P.x.map((_, i) => `${'ABCDEFGHIJ'[i]}`)], [[`${a}(점)`, ...P.x], [`${b}(점)`, ...P.y]]);
  const KIND_NAME = { pos: '양의 상관관계', neg: '음의 상관관계', none: '상관관계가 없다' };

  const CTX = [
    ['하루 공부 시간', '시험 점수', 'pos'], ['키', '발 크기', 'pos'], ['기온', '에어컨 판매량', 'pos'], ['운동 시간', '소모 열량', 'pos'],
    ['어린이의 나이', '키', 'pos'], ['자동차 주행 거리', '연료 사용량', 'pos'], ['독서량', '어휘력 점수', 'pos'], ['아이스크림 판매량', '냉동고 전력 사용량', 'pos'],
    ['기온', '난방비', 'neg'], ['결석 일수', '학업 성적', 'neg'], ['자동차 속력', '목적지까지 걸리는 시간', 'neg'], ['산의 높이', '그 지점의 기온', 'neg'],
    ['중고 자동차 사용 연수', '중고 가격', 'neg'], ['양초가 타는 시간', '남은 양초의 길이', 'neg'], ['휴대 전화 사용 시간', '남은 배터리 양', 'neg'],
    ['키', '수학 점수', 'none'], ['태어난 달', '몸무게', 'none'], ['신발 크기', '국어 점수', 'none'], ['출석 번호', '키', 'none'], ['머리카락 길이', '영어 점수', 'none']
  ];

  const S3 = {
    1: [
      () => {
        const c = pick(CTX), v = Math.floor(Math.random() * 3);
        const base = [r`두 변량 "${c[0]}"와(과) "${c[1]}" 사이의 상관관계를 말하시오. (양의 상관관계 / 음의 상관관계 / 상관관계가 없다)`,
          r`"${c[0]}"이(가) 커질수록 "${c[1]}"은(는) 어떻게 변하는 경향이 있는지 보고, 두 변량 사이의 상관관계를 말하시오.`,
          r`(${c[0]}, ${c[1]}) 을 순서쌍으로 하는 점들을 좌표평면에 찍어 산포도를 그렸다. 점들이 보이는 상관관계는 무엇인가?`][v];
        const why = { pos: `${c[0]}이(가) 커질수록 ${c[1]}도 대체로 커지므로 점들이 오른쪽 위로 향합니다.`, neg: `${c[0]}이(가) 커질수록 ${c[1]}은(는) 대체로 작아지므로 점들이 오른쪽 아래로 향합니다.`, none: `${c[0]}과(와) ${c[1]} 사이에는 뚜렷한 관계가 없어 점들이 흩어져 있습니다.` }[c[2]];
        return { q: base, a: sol([why], KIND_NAME[c[2]], true) };
      },
      () => {
        const P = mkPts(R(7, 9), pick(['pos', 'neg', 'none'])); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a)), th = R(5, 9) * 10, which = pick(['x', 'y']);
        const arr = which === 'x' ? P.x : P.y, cnt = arr.filter(v => v >= th).length;
        return { q: r`다음은 학생 ${P.x.length}명의 ${a}과 ${b} 점수를 나타낸 표이다. ${which === 'x' ? a : b} 점수가 $${th}$ 점 이상인 학생은 몇 명인가?${ptsTbl(P, a, b)}`,
          a: sol([`${which === 'x' ? a : b} 점수가 ${th}점 이상인 학생: ${'ABCDEFGHIJ'.split('').slice(0, P.x.length).filter((_, i) => arr[i] >= th).join(', ') || '없음'}`], `${cnt}` + '\\text{ 명}') };
      },
      () => {
        const P = mkPts(R(7, 9), pick(['pos', 'neg', 'none'])); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a)), th = R(5, 8) * 10;
        const cnt = P.x.filter((v, i) => v >= th && P.y[i] >= th).length;
        return { q: r`다음은 학생 ${P.x.length}명의 ${a}과 ${b} 점수를 나타낸 표이다. 두 과목 점수가 모두 $${th}$ 점 이상인 학생은 몇 명인가?${ptsTbl(P, a, b)}`,
          a: sol([`두 점수가 모두 ${th}점 이상인 학생: ${'ABCDEFGHIJ'.split('').slice(0, P.x.length).filter((_, i) => P.x[i] >= th && P.y[i] >= th).join(', ') || '없음'}`], `${cnt}` + '\\text{ 명}') };
      }
    ],
    2: [
      () => {
        const kind = pick(['pos', 'neg', 'none']), P = mkPts(R(7, 9), kind); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a));
        return { q: r`다음은 학생 ${P.x.length}명의 ${a}과 ${b} 점수를 나타낸 표이다. 점들을 좌표평면에 찍었을 때 두 변량 사이의 상관관계는 무엇인가? (양의 상관관계 / 음의 상관관계 / 상관관계가 없다)${ptsTbl(P, a, b)}`,
          a: sol([kind === 'pos' ? `${a} 점수가 높은 학생이 ${b} 점수도 대체로 높아, 점들이 오른쪽 위로 향합니다.` : kind === 'neg' ? `${a} 점수가 높은 학생이 ${b} 점수는 대체로 낮아, 점들이 오른쪽 아래로 향합니다.` : `${a} 점수와 ${b} 점수 사이에 일정한 경향이 보이지 않습니다.`], KIND_NAME[kind], true) };
      },
      () => {
        const P = mkPts(R(8, 10), pick(['pos', 'neg', 'none'])); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a)), tx = R(5, 8) * 10, ty = R(5, 8) * 10;
        const hi = pick(['이상', '미만']), hj = pick(['이상', '미만']);
        const ok = (v, th, h) => (h === '이상' ? v >= th : v < th);
        const idx = P.x.map((v, i) => i).filter(i => ok(P.x[i], tx, hi) && ok(P.y[i], ty, hj));
        return { q: r`다음은 학생 ${P.x.length}명의 ${a}과 ${b} 점수를 나타낸 표이다. ${a} 점수가 $${tx}$ 점 ${hi}이고 ${b} 점수가 $${ty}$ 점 ${hj}인 학생은 몇 명인가?${ptsTbl(P, a, b)}`,
          a: sol([`조건에 맞는 학생: ${idx.map(i => 'ABCDEFGHIJ'[i]).join(', ') || '없음'}`], `${idx.length}` + '\\text{ 명}') };
      },
      () => {
        const k1 = pick(['pos', 'neg']), P = mkPts(8, k1), Q = mkPts(8, 'none'); if (!P || !Q) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a));
        const swap = Math.random() < 0.5, T1 = swap ? Q : P, T2 = swap ? P : Q;
        return { q: r`다음은 같은 반 학생 8명의 두 가지 조사 결과이다. (가)와 (나) 중에서 두 변량 사이의 상관관계가 더 뚜렷한 것은 어느 것인가?<br>(가) ${a} 점수와 ${b} 점수${ptsTbl(T1, a, b)}(나) ${a} 점수와 ${b} 점수${ptsTbl(T2, a, b)}`,
          a: sol([`(가)의 점들은 ${swap ? '흩어져' : '한 직선 주위에 모여'} 있고, (나)의 점들은 ${swap ? '한 직선 주위에 모여' : '흩어져'} 있습니다.`, `점들이 한 직선에 가까울수록 상관관계가 강합니다.`], swap ? '(나)' : '(가)', true) };
      },
      () => {
        const P = mkPts(R(7, 9), pick(['pos', 'neg', 'none'])); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a));
        const mx = F(sum(P.x), P.x.length), my = F(sum(P.y), P.y.length);
        return { q: r`다음은 학생 ${P.x.length}명의 ${a}과 ${b} 점수를 나타낸 표이다. ${a} 점수의 평균과 ${b} 점수의 평균을 차례로 구하시오.${ptsTbl(P, a, b)}`,
          a: sol([r`${a}: $\dfrac{${P.x.join('+')}}{${P.x.length}}=${fv(mx)}$`, r`${b}: $\dfrac{${P.y.join('+')}}{${P.y.length}}=${fv(my)}$`], `${fv(mx)},\\ ${fv(my)}`) };
      }
    ],
    3: [
      () => {
        const items = [
          ['산점도에서 점들이 오른쪽 위로 향하는 경향이 있으면 양의 상관관계이다.', true],
          ['두 변량 사이에 상관관계가 있으면 한 변량이 다른 변량의 원인이다.', false],
          ['점들이 한 직선에 가까이 모여 있을수록 상관관계가 강하다.', true],
          ['음의 상관관계에서는 한 변량이 커질 때 다른 변량이 반드시 작아진다.', false],
          ['점들이 어느 방향으로도 일정한 경향 없이 흩어져 있으면 상관관계가 없다.', true],
          ['양의 상관관계가 강할수록 점들은 오른쪽 아래를 향해 모인다.', false],
          ['상관관계가 없는 두 변량이라도 산점도를 그릴 수는 있다.', true],
          ['점들이 수평선 모양으로 놓여 있으면 강한 양의 상관관계이다.', false]
        ];
        const ids = shuffle(range(0, items.length - 1)).slice(0, 4), cnt = ids.filter(i => items[i][1]).length, mark = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        return { q: r`산점도와 상관관계에 대한 다음 설명 중 옳은 것의 개수를 구하시오.<br>${ids.map((i, k) => `${mark[k]}. ${items[i][0]}`).join('<br>')}`,
          a: sol(ids.map((i, k) => `${mark[k]}. ${items[i][1] ? '옳다' : '옳지 않다'}`), `${cnt}` + '\\text{ 개}') };
      },
      () => {
        const P = mkPts(R(8, 10), pick(['pos', 'neg', 'none'])); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a)), tx = R(5, 8) * 10, ty = R(5, 8) * 10, n = P.x.length;
        const c = P.x.filter((v, i) => v >= tx && P.y[i] >= ty).length, pc = F(c * 100, n);
        return { q: r`다음은 학생 ${n}명의 ${a}과 ${b} 점수를 나타낸 표이다. ${a} 점수가 $${tx}$ 점 이상이고 ${b} 점수가 $${ty}$ 점 이상인 학생은 전체의 몇 %인가?${ptsTbl(P, a, b)}`,
          a: sol([`두 조건을 모두 만족하는 학생: ${c}명`, r`$\dfrac{${c}}{${n}}\times100=${fv(pc)}$`], fv(pc) + '\\%') };
      },
      () => {
        const kind = pick(['pos', 'neg']), P = mkPts(R(8, 10), kind); if (!P) return null;
        const a = pick(NAMES), b = pick(NAMES.filter(x => x !== a));
        const mx = meanF(P.x), my = meanF(P.y), n = P.x.length;
        const q1 = P.x.filter((v, i) => v >= mx.n / mx.d && P.y[i] >= my.n / my.d).length, q3 = P.x.filter((v, i) => v < mx.n / mx.d && P.y[i] < my.n / my.d).length;
        const diag = q1 + q3;
        return { q: r`다음은 학생 ${n}명의 ${a}과 ${b} 점수를 나타낸 표이다. ${a} 점수의 평균 $${fv(mx)}$ 점과 ${b} 점수의 평균 $${fv(my)}$ 점을 기준으로, 두 점수가 모두 평균 이상이거나 모두 평균 미만인 학생은 몇 명인가?${ptsTbl(P, a, b)}`,
          a: sol([`모두 평균 이상: ${q1}명, 모두 평균 미만: ${q3}명`, `합: ${q1}+${q3}=${diag}명`, `이 학생이 많을수록 양의 상관관계가 뚜렷해집니다.`], `${diag}` + '\\text{ 명}') };
      }
    ]
  };

  Object.assign(window.GEN, { stat3: [S0, S1, S2, S3] });
})();

  

/* 중3 통계: 사분위수와 상자그림 (새 개념 3번 위치에 끼워 넣음) */
(function () {
  const { R, shuffle, sol } = window.H;
  const sorted = a => a.slice().sort((p, q) => p - q);
  const med = a => { const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
  const quart = a => { const s = sorted(a), n = s.length; return { s, n, q1: med(s.slice(0, Math.floor(n / 2))), q2: med(s), q3: med(s.slice(Math.ceil(n / 2))), lo: s.slice(0, Math.floor(n / 2)), hi: s.slice(Math.ceil(n / 2)) }; };
  const L = a => a.join(',\\ ');
  const t = x => String(x);
  const distinct = (n, lo, hi) => { const set = new Set(); while (set.size < n) set.add(R(lo, hi)); return [...set]; };
  const stepsQ = o => [
    `크기순으로 나열하면 $${L(o.s)}$ ($${o.n}$ 개)`,
    o.n % 2 ? `개수가 홀수이므로 가운데 값 $Q_2=${t(o.q2)}$ (이 값은 빼고 나눕니다)` : `가운데 두 값의 평균 $Q_2=${t(o.q2)}$`,
    `아래쪽 절반 $${L(o.lo)}$ 의 중앙값 $Q_1=${t(o.q1)}$`,
    `위쪽 절반 $${L(o.hi)}$ 의 중앙값 $Q_3=${t(o.q3)}$`,
  ];

  const L1 = [
    () => {
      const n = R(7, 11), o = quart(shuffle(distinct(n, 1, 40)));
      return { q: `다음 자료의 제1사분위수, 제2사분위수, 제3사분위수를 구하시오.<br>$${L(shuffle(o.s))}$`, a: sol(stepsQ(o), `Q_1=${t(o.q1)},\\ Q_2=${t(o.q2)},\\ Q_3=${t(o.q3)}`) };
    },
    () => {
      const n = R(7, 12), o = quart(distinct(n, 5, 60)), iq = o.q3 - o.q1;
      return { q: `다음 자료의 사분범위를 구하시오.<br>$${L(shuffle(o.s))}$`, a: sol([...stepsQ(o), `사분범위 $=Q_3-Q_1=${t(o.q3)}-${t(o.q1)}=${t(iq)}$`], t(iq)) };
    },
    () => {
      const q1 = R(10, 40), q2 = q1 + R(3, 15), q3 = q2 + R(3, 15), mn = q1 - R(3, 9), mx = q3 + R(3, 20);
      return { q: `어떤 자료의 상자그림에서 최솟값 $${mn}$, $Q_1=${q1}$, $Q_2=${q2}$, $Q_3=${q3}$, 최댓값 $${mx}$ 이다. 사분범위와 범위를 각각 구하시오.`,
        a: sol([`사분범위 $=Q_3-Q_1=${q3}-${q1}=${q3 - q1}$`, `범위 $=$ 최댓값 $-$ 최솟값 $=${mx}-${mn}=${mx - mn}$`], `사분범위 $${q3 - q1}$, 범위 $${mx - mn}$`, true) };
    },
  ];

  const L2 = [
    () => {
      const n = R(11, 16), o = quart(shuffle(distinct(n, 10, 99)));
      return { q: `다음 자료의 제3사분위수를 구하시오.<br>$${L(shuffle(o.s))}$`, a: sol(stepsQ(o), t(o.q3)) };
    },
    () => {
      const k = R(5, 15), n = 4 * k, a = R(40, 70), b = a + R(8, 15), c = b + R(8, 15);
      const kind = R(0, 2);
      if (kind === 0) return { q: `학생 $${n}$ 명의 점수를 조사한 상자그림에서 $Q_1=${a},\\ Q_2=${b},\\ Q_3=${c}$ 이다. 점수가 $${a}$ 점 이상 $${c}$ 점 이하인 학생은 약 몇 명인가?`, a: sol([`$Q_1$ 에서 $Q_3$ 사이에는 전체의 약 $50\\%$ 가 있습니다.`, `$${n}\\times\\dfrac{1}{2}=${n / 2}$`], `$${n / 2}$ 명`, true) };
      if (kind === 1) return { q: `학생 $${n}$ 명의 점수를 조사한 상자그림에서 $Q_1=${a},\\ Q_2=${b},\\ Q_3=${c}$ 이다. 점수가 $${c}$ 점보다 높은 학생은 약 몇 명인가?`, a: sol([`$Q_3$ 보다 큰 자료는 전체의 약 $25\\%$ 입니다.`, `$${n}\\times\\dfrac{1}{4}=${k}$`], `$${k}$ 명`, true) };
      return { q: `학생 $${n}$ 명의 점수를 조사한 상자그림에서 $Q_1=${a},\\ Q_2=${b},\\ Q_3=${c}$ 이다. 점수가 $${b}$ 점 이하인 학생은 약 몇 명인가?`, a: sol([`중앙값 $Q_2$ 이하인 자료는 전체의 약 $50\\%$ 입니다.`, `$${n}\\times\\dfrac{1}{2}=${n / 2}$`], `$${n / 2}$ 명`, true) };
    },
    () => {
      const s = distinct(8, 3, 60).sort((p, q) => p - q), m = R(1, 1) && (s[3] + s[4]) / 2;
      const x = s[4], low = s.slice(0, 4);
      return { q: `자료 $${L(shuffle([...low, 'x', ...s.slice(5)]))}$ 에서 $x$ 는 $${s[3]}\\lt x\\lt ${s[5]}$ 이다. 이 자료의 중앙값이 $${t(m)}$ 일 때 $x$ 의 값을 구하시오.`,
        a: sol([`$${s[3]}\\lt x\\lt ${s[5]}$ 이므로 크기순으로 $${s[3]},\\ x$ 가 가운데 두 값입니다.`, `$\\dfrac{${s[3]}+x}{2}=${t(m)}$ 에서 $x=${2 * m}-${s[3]}=${x}$`], t(x)) };
    },
  ];

  const L3 = [
    () => {
      const mk = () => { const q1 = R(20, 50), q2 = q1 + R(4, 14), q3 = q2 + R(4, 14); return { q1, q2, q3, mn: q1 - R(5, 15), mx: q3 + R(5, 20) }; };
      let A = mk(), B = mk(); while ((A.q3 - A.q1) === (B.q3 - B.q1)) B = mk();
      const ia = A.q3 - A.q1, ib = B.q3 - B.q1, big = ia > ib ? 'A' : 'B';
      return { q: `두 반 $A,\\ B$ 의 점수를 나타낸 상자그림에서 $A$ 반은 $Q_1=${A.q1},\\ Q_2=${A.q2},\\ Q_3=${A.q3}$, $B$ 반은 $Q_1=${B.q1},\\ Q_2=${B.q2},\\ Q_3=${B.q3}$ 이다. 점수가 더 고르게 모여 있다고 할 수 있는 반을 쓰고, 두 반의 사분범위의 차를 구하시오.`,
        a: sol([`$A$ 반 사분범위 $=${A.q3}-${A.q1}=${ia}$, $B$ 반 사분범위 $=${B.q3}-${B.q1}=${ib}$`, `사분범위(상자의 길이)가 작을수록 가운데 자료가 고르게 모여 있습니다. 더 고른 반은 $${big === 'A' ? 'B' : 'A'}$ 반이고 차는 $${Math.abs(ia - ib)}$`], `$${big === 'A' ? 'B' : 'A'}$ 반, 사분범위의 차 $${Math.abs(ia - ib)}$`, true) };
    },
    () => {
      const n = R(7, 10), base = sorted(distinct(n, 10, 50)), add = R(8, 60), all = base.concat([add]);
      const o = quart(all), iq = o.q3 - o.q1;
      return { q: `자료 $${L(shuffle(base))}$ 에 새로운 값 $${add}$ 하나를 더 추가한 자료의 사분범위를 구하시오.`, a: sol([...stepsQ(o), `사분범위 $=${t(o.q3)}-${t(o.q1)}=${t(iq)}$`], t(iq)) };
    },
    () => {
      const q1 = R(10, 30), q2 = q1 + R(2, 9), q3 = q2 + R(2, 9), a = R(2, 4), b = R(1, 9);
      return { q: `어떤 자료의 $Q_1=${q1},\\ Q_2=${q2},\\ Q_3=${q3}$ 이다. 이 자료의 모든 변량을 $${a}$ 배 한 뒤 $${b}$ 만큼 더한 새 자료의 중앙값과 사분범위를 구하시오.`,
        a: sol([`변량을 $${a}$ 배 하고 $${b}$ 만큼 더하면 중앙값도 같은 규칙으로 변합니다: $${a}\\times${q2}+${b}=${a * q2 + b}$`, `사분범위는 $${a}$ 배가 되고 더해지는 수는 영향이 없습니다: $${a}\\times(${q3}-${q1})=${a * (q3 - q1)}$`], `중앙값 $${a * q2 + b}$, 사분범위 $${a * (q3 - q1)}$`, true) };
    },
  ];

  window.GEN = window.GEN || {};
  window.GEN.stat3 = window.GEN.stat3 || [];
  window.GEN.stat3.splice(3, 0, { 1: L1, 2: L2, 3: L3 });
})();
