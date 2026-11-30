/* m2 학년 데이터 */
/* 중2 수학 콘텐츠 */
window.__UNITS_M2 = window.__UNITS_M2 || [];

  

/* 중2 수학 콘텐츠 */
window.__UNITS_M2 = window.__UNITS_M2 || [];

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'rep', no: 1, part: '수와 연산', title: '유리수와 순환소수',
    summary: '유한소수·순환소수의 뜻, 유한소수가 되는 분수, 순환소수를 분수로 바꾸기, 유리수의 분류',
    sections: [
      /* ───────── 0. 순환소수의 뜻과 표현 ───────── */
      {
        title: '순환소수의 뜻과 표현',
        body: r`
<p class="lead-line">분수를 소수로 바꾸면 <strong>끝나는 소수(유한소수)</strong> 가 되기도 하고, <strong>끝없이 이어지는 소수(무한소수)</strong> 가 되기도 해요. 무한소수 중에서 같은 숫자가 반복되는 것이 <strong>순환소수</strong> 예요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>유한소수</strong>: 소수점 아래의 숫자가 유한개인 소수. 예) $0.5,\ 1.25,\ 0.375$</li>
<li><strong>무한소수</strong>: 소수점 아래의 숫자가 끝없이 이어지는 소수. 예) $0.333\cdots,\ 3.141592\cdots$</li>
<li><strong>순환소수</strong>: 무한소수 중에서 소수점 아래의 어떤 자리부터 <strong>같은 숫자의 배열이 한없이 되풀이</strong>되는 소수. 예) $0.121212\cdots$</li>
<li><strong>순환마디</strong>: 되풀이되는 가장 짧은 숫자의 배열. $0.121212\cdots$ 의 순환마디는 $12$ 예요.</li>
</ul>
<p>분수를 소수로 바꾸는 방법은 간단해요. <strong>분자를 분모로 나누면</strong> 돼요. 나누어떨어지면 유한소수, 나누어떨어지지 않고 계속되면 무한소수예요.</p>
</div>

<h3>순환소수의 점 표기</h3>
<p>순환마디를 매번 쓰기는 힘드니까, <strong>순환마디의 처음 숫자와 끝 숫자 위에만 점</strong>을 찍어서 간단히 나타내요.</p>
<div class="formula">
$$0.333\cdots=0.\dot{3},\qquad 0.121212\cdots=0.\dot{1}\dot{2},\qquad 0.1232323\cdots=0.1\dot{2}\dot{3}$$
$$0.142857142857\cdots=0.\dot{1}4285\dot{7}$$
</div>
<ul>
<li>마디가 숫자 <strong>한 개</strong>이면 그 숫자 위에 점 <strong>한 개</strong> ($0.\dot3$)</li>
<li>마디가 <strong>두 개 이상</strong>이면 <strong>처음과 끝</strong> 숫자 위에 점 두 개 ($0.\dot1\dot2,\ 0.\dot{1}4285\dot{7}$)</li>
<li>순환하지 않는 부분은 점을 찍지 않고 그대로 써요. ($0.1\dot2\dot3$ 에서 $1$ 은 마디가 아니에요.)</li>
</ul>

<div class="why"><strong class="label">왜 분수는 꼭 유한소수나 순환소수가 될까?</strong>
<p>분모가 $7$ 인 분수를 나눈다고 해 봐요. 나눗셈에서 나오는 <strong>나머지</strong>는 $1,2,3,4,5,6$ 중 하나뿐이에요 (나머지는 $0$ 이면 끝). 나머지가 최대 $6$ 가지뿐이므로 나누기를 $7$ 번 하기 전에 <strong>같은 나머지가 반드시 다시 나와요</strong>. 같은 나머지가 나오면 그다음 몫도 똑같이 반복되지요. 그래서 분수를 소수로 바꾸면 반드시 <strong>끝나거나(유한소수), 반복돼요(순환소수)</strong>. 순환마디의 길이는 분모보다 항상 작아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (분수 → 소수)</strong>
<p class="exq">$\dfrac{3}{8}$ 과 $\dfrac{11}{27}$ 을 소수로 나타내고, 유한소수인지 무한소수인지 말하시오.</p>
<div class="exa">
<p>$3\div8=0.375$ 에서 나누어떨어지므로 <strong>유한소수</strong>예요.</p>
<p>$11\div27=0.407407\cdots$ 에서 $407$ 이 계속 반복되므로 <strong>순환소수</strong>(무한소수)이고 순환마디는 $407$ 이에요.</p>
<p><strong>답: $\dfrac38=0.375$ (유한소수), $\dfrac{11}{27}=0.\dot{4}0\dot{7}$ (무한소수)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (순환마디 찾기와 점 표기)</strong>
<p class="exq">(1) $1.8161616\cdots$ 을 점을 찍어 나타내시오. (2) $0.4\dot{8}\dot{2}$ 의 순환마디를 구하시오.</p>
<div class="exa">
<p>(1) 소수점 아래를 보면 $8$ 은 한 번만 나오고, 그다음부터 $16$ 이 반복돼요. 순환마디는 $16$ 이에요. 마디의 처음 $1$ 과 끝 $6$ 위에 점을 찍어요.</p>
<p>(2) 점이 찍힌 $8$ 과 $2$ 가 마디의 처음과 끝이에요. $4$ 는 마디에 들어가지 않아요. 마디는 $82$ 예요.</p>
<p><strong>답: (1) $1.8\dot{1}\dot{6}$ (2) $82$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (소수점 아래 n번째 자리의 숫자)</strong>
<p class="exq">$\dfrac{2}{13}$ 를 소수로 나타낼 때, 소수점 아래 $68$ 번째 자리의 숫자를 구하시오.</p>
<div class="exa">
<p>$\dfrac{2}{13}=0.153846153846\cdots=0.\dot{1}5384\dot{6}$ 이므로 순환마디는 $153846$ 이고 숫자가 <strong>$6$ 개</strong>예요.</p>
<p>$68\div6=11\cdots2$ 이므로 $68$ 번째 자리는 마디가 $11$ 번 반복되고 난 뒤 <strong>마디의 $2$ 번째 숫자</strong>예요.</p>
<p>마디의 $2$ 번째 숫자는 $5$ 예요.</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (자리의 합, 마디의 합)</strong>
<p class="exq">(1) $\dfrac{6}{13}$ 을 소수로 나타낼 때, 소수점 아래 첫째 자리부터 $24$ 째 자리까지의 숫자의 합을 구하시오. (2) $1.3\dot{3}60\dot{8}$ 의 순환마디를 이루는 숫자의 개수와 그 합을 구하시오.</p>
<div class="exa">
<p>(1) $\dfrac{6}{13}=0.461538461538\cdots=0.\dot{4}6153\dot{8}$, 마디는 $461538$ ($6$ 개). 마디의 합은 $4+6+1+5+3+8=27$ 이에요.</p>
<p>$24=6\times4$ 이므로 마디가 정확히 $4$ 번 들어가요. 합은 $27\times4=108$.</p>
<p>(2) 점이 찍힌 곳을 보면 마디는 $3608$ 이에요 (처음 $3$ 과 끝 $8$). 숫자는 $4$ 개, 합은 $3+6+0+8=17$. (앞의 $1.3$ 은 마디가 아니에요.)</p>
<p><strong>답: (1) $108$ (2) $4$ 개, 합 $17$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>순환마디를 <strong>처음부터</strong> 잡으면 안 돼요. $0.1\dot{2}\dot{3}$ 의 마디는 $123$ 이 아니라 $23$ 이에요. 반복이 시작되는 곳부터가 마디예요.</li>
<li>$0.\dot{1}\dot{2}$ 를 $0.\dot{1}2$ 처럼 점을 하나만 찍으면 안 돼요. 마디가 두 자리 이상이면 처음과 끝에 점이 하나씩 필요해요.</li>
<li>$n$ 번째 숫자를 구할 때 나머지가 $0$ 이면 마디의 <strong>마지막</strong> 숫자예요. (첫 숫자가 아니에요!)</li>
<li>순환하지 않는 자리가 앞에 있으면 그 개수를 빼고 나서 마디로 나눠야 해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>n번째 자리 숫자 = 나머지 이용</strong>: (순환하지 않는 자리 수)를 먼저 빼고, 남은 자리를 마디의 길이로 나눈 <strong>나머지</strong>를 봐요. 나머지가 $0$ 이면 마디의 맨 끝 숫자예요.</p>
<p>예) $0.3\dot{1}\dot{4}$ 의 $50$ 번째 자리: 순환하지 않는 자리 $1$ 개를 빼면 $49$, 마디 길이 $2$ 로 나눈 나머지는 $1$ → 마디의 첫 숫자 $1$.</p>
<p>분모에 $7$ 이 들어간 분수 $\dfrac17=0.\dot{1}4285\dot{7}$ 는 마디가 길어서 시험에 자주 나와요. $142857$ 은 외워 두면 편해요!</p>`
      },

      /* ───────── 1. 유한소수로 나타낼 수 있는 분수 ───────── */
      {
        title: '유한소수로 나타낼 수 있는 분수',
        body: r`
<p class="lead-line">분수를 <strong>기약분수</strong>로 만들었을 때, 분모의 소인수가 <strong>$2$ 나 $5$ 뿐</strong>이면 유한소수가 돼요. 하나라도 다른 소인수가 있으면 순환소수예요.</p>

<div class="def"><strong class="label">개념</strong>
<div class="formula">$$\text{기약분수의 분모의 소인수가 }2\text{ 또는 }5\text{ 뿐이면 유한소수}$$</div>
<ul>
<li><strong>기약분수</strong>: 분모와 분자의 공약수가 $1$ 뿐인 분수 (더 이상 약분되지 않는 분수).</li>
<li><strong>소인수분해</strong>: 분모를 소수의 곱으로 나타내는 것. 예) $40=2^3\times5$.</li>
<li>핵심 순서: <strong>① 약분해서 기약분수로 → ② 분모를 소인수분해 → ③ $2,\ 5$ 만 있으면 유한소수</strong>.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 2와 5일까?</strong>
<p>유한소수는 $\dfrac{37}{100}=0.37$ 처럼 분모가 $10,\ 100,\ 1000,\cdots$ ($10$ 의 거듭제곱) 인 분수로 쓸 수 있는 소수예요. 그런데 $10=2\times5$ 이므로, $10$ 의 거듭제곱의 소인수는 $2$ 와 $5$ 뿐이에요.</p>
<p>반대로 분모의 소인수가 $2$ 와 $5$ 뿐이면 분모와 분자에 알맞은 수를 곱해서 분모를 $10$ 의 거듭제곱으로 만들 수 있어요.</p>
<div class="formula">$$\frac{3}{20}=\frac{3}{2^2\times5}=\frac{3\times5}{2^2\times5\times5}=\frac{15}{100}=0.15$$</div>
<p>분모에 $3$ 이나 $7$ 같은 다른 소인수가 남아 있으면 아무리 곱해도 $10$ 의 거듭제곱을 만들 수 없어요. 그래서 유한소수가 안 되는 거예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (유한소수 판별)</strong>
<p class="exq">다음 분수 중 유한소수로 나타낼 수 있는 것을 모두 고르시오. ㄱ. $\dfrac{27}{28}$ &nbsp; ㄴ. $\dfrac{7}{25}$ &nbsp; ㄷ. $\dfrac{8}{10}$ &nbsp; ㄹ. $\dfrac{4}{12}$</p>
<div class="exa">
<p>ㄱ. $\dfrac{27}{28}$ 은 기약분수이고 $28=2^2\times7$ → 소인수 $7$ 이 있으므로 ✘</p>
<p>ㄴ. $25=5^2$ → 소인수가 $5$ 뿐 ✔ ($\dfrac{7}{25}=0.28$)</p>
<p>ㄷ. $\dfrac{8}{10}=\dfrac45$, 분모 $5$ → ✔ ($0.8$)</p>
<p>ㄹ. $\dfrac{4}{12}=\dfrac13$ (약분!), 분모 $3$ → ✘</p>
<p><strong>답: ㄴ, ㄷ</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (분모를 10의 거듭제곱으로)</strong>
<p class="exq">$\dfrac{11}{10}$ 과 $\dfrac{9}{40}$ 을 분모가 $10$ 의 거듭제곱인 분수로 고쳐서 유한소수로 나타내시오.</p>
<div class="exa">
<p>$\dfrac{11}{10}$ 은 이미 분모가 $10$ 이므로 $1.1$ 이에요.</p>
<p>$40=2^3\times5$ 이므로 $5$ 의 지수를 $2$ 의 지수에 맞추려면 분모와 분자에 $5^2=25$ 를 곱해야 해요.</p>
<p>$\dfrac{9}{40}=\dfrac{9\times25}{2^3\times5\times25}=\dfrac{225}{1000}=0.225$</p>
<p><strong>답: $1.1,\ 0.225$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (□ 구하기)</strong>
<p class="exq">$\dfrac{x}{45}$ 가 유한소수로 나타내어지도록 하는 가장 작은 자연수 $x$ 를 구하시오.</p>
<div class="exa">
<p>$45=3^2\times5$ 이므로 분모의 소인수 $3$ 을 약분으로 없애야 해요. $3^2=9$ 가 모두 약분되어야 하므로 $x$ 는 $9$ 의 배수여야 해요.</p>
<p>가장 작은 자연수는 $x=9$. 확인: $\dfrac{9}{45}=\dfrac15=0.2$ ✔</p>
<p><strong>답: $9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (개수 세기)</strong>
<p class="exq">$50$ 이하의 자연수 $x$ 중에서 $\dfrac{x}{140}$ 가 유한소수가 되는 것은 모두 몇 개인가?</p>
<div class="exa">
<p>$140=2^2\times5\times7$ 이에요. 소인수 $7$ 을 약분으로 없애야 하므로 $x$ 는 $7$ 의 배수여야 해요.</p>
<p>$50$ 이하의 $7$ 의 배수: $7,14,21,28,35,42,49$ → $7$ 개.</p>
<p><strong>답: $7$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (심화: 두 조건)</strong>
<p class="exq">$\dfrac{x}{88}$ 가 유한소수가 되는 두 자리 자연수 $x$ 의 개수를 구하시오.</p>
<div class="exa">
<p>$88=2^3\times11$ 이므로 소인수 $11$ 을 없애야 해요. $x$ 는 $11$ 의 배수.</p>
<p>두 자리 $11$ 의 배수: $11,22,\cdots,99$ → $9$ 개.</p>
<p><strong>답: $9$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>약분하기 <strong>전</strong>의 분모만 보면 안 돼요. $\dfrac{4}{12}$ 는 분모에 $3$ 이 있지만 약분하면 $\dfrac13$ 이라 여전히 유한소수가 아니에요. 반대로 $\dfrac{21}{70}=\dfrac{3}{10}$ 은 분모에 $7$ 이 있어도 약분되면 유한소수예요!</li>
<li>분모가 $2,\ 5$ 의 곱이 아니면 무조건 안 되는 건 아니에요. 분자와 약분되는지 꼭 확인해야 해요.</li>
<li>"분모의 소인수가 $2,\ 5$ 뿐"에서 <strong>$2$ 와 $5$ 가 둘 다 있어야 하는 건 아니에요</strong>. $2$ 만 있어도, $5$ 만 있어도 돼요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"분모에서 2와 5를 지우고 남은 소인수를 분자가 없애 준다"</strong> 라고 생각하면 □ 문제가 쉬워져요.</p>
<p>$\dfrac{x}{2^a\times5^b\times(\text{다른 소수})}$ → $x$ 는 <strong>다른 소수들의 곱의 배수</strong>.</p>
<p>예) $\dfrac{x}{84}$, $84=2^2\times3\times7$ → $x$ 는 $3\times7=21$ 의 배수.</p>
<p>두 분수 $\dfrac{x}{30},\ \dfrac{x}{130}$ 가 모두 유한소수 → $30=2\times3\times5$ 에서 $3$, $130=2\times5\times13$ 에서 $13$ 을 없애야 하므로 $x$ 는 $3\times13=39$ 의 배수. 가장 작은 수는 $39$.</p>`
      },

      /* ───────── 2. 순환소수를 분수로 나타내기 ───────── */
      {
        title: '순환소수를 분수로 나타내기',
        body: r`
<p class="lead-line">순환소수는 끝이 없지만, 두 식을 <strong>빼서 소수 부분을 없애면</strong> 분수로 바꿀 수 있어요. 순환소수도 결국 <strong>유리수</strong>예요.</p>

<div class="def"><strong class="label">개념: 방법 ① 10의 거듭제곱을 곱해서 빼기</strong>
<p>순환소수를 $x$ 라 두고, <strong>소수 부분이 똑같아지도록</strong> $10$ 의 거듭제곱을 곱한 식 두 개를 만든 뒤 빼요.</p>
<ol>
<li>순환소수를 $x$ 라 놓는다.</li>
<li>양변에 $10,\ 100,\ 1000,\cdots$ 을 곱해서 <strong>소수점 아래의 순환마디가 같은 두 식</strong>을 만든다.</li>
<li>두 식을 뺀다. 소수 부분이 사라진다.</li>
<li>$x=\dfrac{\ \ \ }{\ \ \ }$ 꼴로 정리하고 약분한다.</li>
</ol>
</div>

<div class="ex"><strong class="label">예시 1 ($0.\dot{3}$)</strong>
<p class="exq">$0.\dot{3}$ 을 분수로 나타내시오.</p>
<div class="exa">
<p>$x=0.333\cdots$ 라 하면 $10x=3.333\cdots$</p>
<p>$10x-x=3.333\cdots-0.333\cdots$ → $9x=3$ → $x=\dfrac39=\dfrac13$</p>
<p><strong>답: $\dfrac13$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (마디가 두 자리: $0.\dot{4}\dot{2}$)</strong>
<p class="exq">$0.\dot{4}\dot{2}$ 를 기약분수로 나타내시오.</p>
<div class="exa">
<p>$x=0.4242\cdots$ 라 하고 마디가 두 자리이므로 $100x=42.4242\cdots$</p>
<p>$100x-x=42$ → $99x=42$ → $x=\dfrac{42}{99}=\dfrac{14}{33}$</p>
<p><strong>답: $\dfrac{14}{33}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (순환하지 않는 부분이 있을 때: $0.7\dot{4}$)</strong>
<p class="exq">$0.7\dot{4}$ 를 기약분수로 나타내시오.</p>
<div class="exa">
<p>$x=0.7444\cdots$ 라 해요. 마디가 소수점 바로 뒤에서 시작하게 하려면 $10$ 을 곱하고, 한 칸 더 밀어 마디를 맞추려면 $100$ 을 곱해요.</p>
<p>$100x=74.444\cdots$, $10x=7.444\cdots$ → 두 식을 빼면 $90x=67$</p>
<p>$x=\dfrac{67}{90}$ (더 이상 약분되지 않아요)</p>
<p><strong>답: $\dfrac{67}{90}$</strong></p>
</div></div>

<div class="def"><strong class="label">개념: 방법 ② 공식 (빠른 계산)</strong>
<div class="formula">
$$\text{분모}:\ \text{마디의 숫자 수만큼 }9,\ \text{그 뒤에 순환하지 않는 숫자 수만큼 }0$$
$$\text{분자}:\ (\text{순환마디까지의 수})-(\text{순환하지 않는 부분의 수})$$
</div>
<p>예) $0.7\dot{4}=\dfrac{74-7}{90}=\dfrac{67}{90}$ &nbsp;(마디 $4$ 는 한 자리 → $9$ 하나, 순환하지 않는 $7$ 은 한 자리 → $0$ 하나)</p>
<p>예) $0.\dot{4}\dot{2}=\dfrac{42-0}{99}=\dfrac{14}{33}$</p>
</div>

<div class="why"><strong class="label">공식이 왜 이렇게 될까?</strong>
<p>$x=0.7\dot{4}$ 에서 $100x-10x$ 를 했었지요. $100x-10x=90x$ 이고, 이게 바로 분모 $90$ 이에요. 오른쪽은 $74.\dot4-7.\dot4=67$ 이라 분자가 $74-7$ 이 돼요. 즉 공식은 "빼기"를 미리 계산해 둔 거예요.</p>
</div>

<div class="ex"><strong class="label">예시 4 (정수 부분이 있을 때: $4.0\dot{3}$)</strong>
<p class="exq">$4.0\dot{3}$ 을 기약분수로 나타내시오.</p>
<div class="exa">
<p>공식: $0.0\dot{3}=\dfrac{3}{90}=\dfrac{1}{30}$ (마디 $1$ 개 → $9$, 순환하지 않는 $0$ 한 자리 → $0$)</p>
<p>$4.0\dot{3}=4+\dfrac{1}{30}=\dfrac{121}{30}$</p>
<p><strong>답: $\dfrac{121}{30}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (분모가 999처럼 될 때: $0.0\dot{0}\dot{6}$)</strong>
<p class="exq">$0.0\dot{0}\dot{6}$ 을 기약분수로 나타내시오.</p>
<div class="exa">
<p>마디는 $06$ (두 자리) → 분모 $99$, 순환하지 않는 부분 $0$ 이 한 자리 → 뒤에 $0$ 하나 → 분모 $990$.</p>
<p>분자: $006-0=6$ → $\dfrac{6}{990}=\dfrac{1}{165}$</p>
<p><strong>답: $\dfrac{1}{165}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (심화: 곱하기 잘못 계산하기)</strong>
<p class="exq">어떤 수 $x$ 에 $0.\dot{7}$ 를 곱해야 하는데 $0.7$ 로 잘못 곱했더니 $35$ 만큼 작아졌다. 바르게 계산한 값을 구하시오.</p>
<div class="exa">
<p>$0.\dot{7}=\dfrac79$ 이고 $0.7=\dfrac7{10}$ 이에요.</p>
<p>$x\times\dfrac79-x\times\dfrac7{10}=35$ → $x\left(\dfrac{70-63}{90}\right)=35$ → $\dfrac{7}{90}x=35$ → $x=450$</p>
<p>바르게 계산한 값: $450\times\dfrac79=350$</p>
<p><strong>답: $350$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$0.\dot{9}$ 를 $\dfrac{9}{9}$ 로 계산하면 $1$ 이에요. 즉 $0.\dot{9}=1$ 이라는 사실이 낯설지만 맞아요. $0.999\cdots$ 는 $1$ 과 같은 수예요.</li>
<li>순환하지 않는 부분이 있는데 분모를 $99\cdots9$ 로만 쓰면 안 돼요. 순환하지 않는 자리 수만큼 $0$ 을 붙여야 해요.</li>
<li>분자에서 <strong>(전체 수) − (순환하지 않는 부분)</strong> 을 할 때, 순환하는 부분까지 포함한 전체를 써야 해요. $0.7\dot4$ 는 $74-7$ 이지 $4-7$ 이 아니에요.</li>
<li>계산한 후 <strong>약분</strong>을 잊지 마세요. 문제는 기약분수로 답하라고 해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>공식 외우기: "9는 마디 수, 0은 안 도는 수"</strong></p>
<p>$0.\dot{a}=\dfrac{a}{9}$, &nbsp; $0.\dot{a}\dot{b}=\dfrac{ab}{99}$, &nbsp; $0.a\dot{b}=\dfrac{ab-a}{90}$</p>
<p>자주 나오는 값: $0.\dot{1}=\dfrac19,\ 0.\dot{3}=\dfrac13,\ 0.\dot{6}=\dfrac23,\ 0.\dot{1}\dot{2}=\dfrac{4}{33}$.</p>
<p>$0.\dot{x}$ 에 자연수를 곱하는 문제는 분수로 먼저 바꾸면 곱셈이 바로 되고 나눗셈도 쉬워요.</p>`
      },

      /* ───────── 3. 유리수와 순환소수의 관계 ───────── */
      {
        title: '유리수와 순환소수의 관계',
        body: r`
<p class="lead-line">유한소수와 순환소수는 <strong>모두 분수로 나타낼 수 있으므로 유리수</strong>예요. 순환하지 않는 무한소수는 유리수가 아니에요 (이것은 3학년에서 <strong>무리수</strong>로 배워요).</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>유리수</strong>: $\dfrac{a}{b}$ ($a,\ b$ 는 정수, $b\ne0$) 꼴로 나타낼 수 있는 수.</li>
<li>정수는 $\dfrac51$ 처럼 쓸 수 있으므로 유리수예요.</li>
<li>유한소수, 순환소수 → 모두 유리수. 순환하지 않는 무한소수 → 유리수가 아님.</li>
</ul>
<div class="formula">
$$\text{유리수}\ \begin{cases}\text{정수}\\[2pt]\text{정수가 아닌 유리수}\ \begin{cases}\text{유한소수}\\ \text{순환소수}\end{cases}\end{cases}$$
</div>
</div>

<h3>순환소수의 크기 비교와 계산</h3>
<ul>
<li><strong>크기 비교</strong>: 소수로 직접 써서 자릿수를 맞추어 비교하거나, 분수로 바꾸어서 통분해 비교해요.</li>
<li><strong>덧셈·뺄셈·곱셈·나눗셈</strong>: 순환소수를 <strong>분수로 바꾸어서</strong> 계산하는 게 가장 안전해요.</li>
</ul>

<div class="ex"><strong class="label">예시 1 (분류)</strong>
<p class="exq">다음 수 중 순환소수로 나타내어지는 수의 개수를 구하시오. $\dfrac56,\ 2.1\dot6,\ -4,\ 0.\dot6\dot4,\ 1.28$</p>
<div class="exa">
<p>$\dfrac56=0.8333\cdots=0.8\dot3$ → 순환소수 ✔ (분모 $6=2\times3$ 에 $3$ 이 있으므로)</p>
<p>$2.1\dot6$ → 순환소수 ✔</p>
<p>$-4$ → 정수 ✘, $0.\dot6\dot4$ → 순환소수 ✔, $1.28$ → 유한소수 ✘</p>
<p><strong>답: $3$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (크기 비교)</strong>
<p class="exq">$0.\dot{4}\dot{5}$ 와 $0.45$ 의 크기를 비교하시오.</p>
<div class="exa">
<p>소수로 써 보면 $0.\dot{4}\dot{5}=0.454545\cdots$, $0.45=0.450000\cdots$</p>
<p>소수점 아래 셋째 자리에서 $4>0$ 이므로 $0.\dot{4}\dot{5}>0.45$.</p>
<p>분수로 비교해도 같아요: $\dfrac{45}{99}=\dfrac5{11}\approx0.4545>\dfrac{9}{20}=0.45$.</p>
<p><strong>답: $0.\dot{4}\dot{5}>0.45$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (순환소수의 덧셈)</strong>
<p class="exq">$0.9\dot{6}+3.57$ 을 기약분수로 나타내시오.</p>
<div class="exa">
<p>$0.9\dot{6}=\dfrac{96-9}{90}=\dfrac{87}{90}=\dfrac{29}{30}$, &nbsp;$3.57=\dfrac{357}{100}$</p>
<p>통분: $\dfrac{29}{30}=\dfrac{290}{300}$, $\dfrac{357}{100}=\dfrac{1071}{300}$ → 합은 $\dfrac{1361}{300}$</p>
<p><strong>답: $\dfrac{1361}{300}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (나눗셈)</strong>
<p class="exq">$0.\dot6\div0.\dot5$ 의 값을 기약분수로 나타내시오.</p>
<div class="exa">
<p>$0.\dot6=\dfrac69=\dfrac23$, $0.\dot5=\dfrac59$</p>
<p>$\dfrac23\div\dfrac59=\dfrac23\times\dfrac95=\dfrac{18}{15}=\dfrac65$</p>
<p><strong>답: $\dfrac65$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (심화: 유한소수가 되는 곱)</strong>
<p class="exq">$0.3\dot{1}$ 에 자연수 $a$ 를 곱하면 유한소수가 된다. $a$ 가 될 수 있는 가장 작은 두 자리 자연수를 구하시오.</p>
<div class="exa">
<p>$0.3\dot1=\dfrac{31-3}{90}=\dfrac{28}{90}=\dfrac{14}{45}$ 이고 $45=3^2\times5$ 예요.</p>
<p>$\dfrac{14}{45}\times a$ 가 유한소수가 되려면 $a$ 가 $3^2=9$ 의 배수여야 해요.</p>
<p>두 자리 자연수 중 가장 작은 $9$ 의 배수는 $18$.</p>
<p><strong>답: $18$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"무한소수는 모두 순환소수"가 아니에요. $3.14159\cdots$ ($\pi$) 같은 <strong>순환하지 않는 무한소수</strong>가 있고, 그건 유리수가 아니에요.</li>
<li>"무한소수는 유리수가 아니다" 도 틀렸어요. <strong>순환하는</strong> 무한소수는 유리수예요.</li>
<li>순환소수끼리 계산할 때 점만 보고 대충 소수로 계산하면 오차가 생겨요. 분수로 바꾸세요.</li>
<li>"정수는 유리수가 아니다" 도 틀려요. 정수는 유리수의 일부예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"소수는 3종류"</strong> 로 외워요: 유한소수, 순환하는 무한소수, 순환하지 않는 무한소수. 앞의 두 가지는 유리수, 마지막은 유리수가 아니에요.</p>
<p>순환소수를 직접 소수로 크기 비교할 때는 자릿수를 길게 맞춰서 써요: $0.\dot{4}\dot{5}=0.45454545\cdots$ 와 $0.4545\cdots$ 를 어긋나지 않게 나란히 적어요.</p>
<p>분수끼리 계산할 때는 <strong>먼저 약분</strong>해 두면 숫자가 작아서 실수가 줄어요.</p>`
      }
    ],
    examples: [
      {
        q: r`$\dfrac{7}{12}$ 을 소수로 나타내면 유한소수인가, 순환소수인가? 순환소수이면 점을 찍어 나타내시오.`,
        a: r`<p>$12=2^2\times3$ 이므로 분모에 $3$ 이 있고 $\dfrac7{12}$ 는 기약분수예요. 따라서 순환소수예요.</p>
<p>$7\div12=0.58333\cdots=0.58\dot3$</p>
<p><strong>답: 순환소수, $0.58\dot3$</strong></p>`
      },
      {
        q: r`$\dfrac{x}{36}$ 가 유한소수가 되도록 하는 $x$ 의 값 중 가장 작은 두 자리 자연수를 구하시오.`,
        a: r`<p>$36=2^2\times3^2$ 이므로 $3^2=9$ 를 약분해야 해요. $x$ 는 $9$ 의 배수.</p>
<p>가장 작은 두 자리 자연수는 $18$ 이에요. ($9$ 는 한 자리!)</p>
<p><strong>답: $18$</strong></p>`
      },
      {
        q: r`$0.5\dot{4}$ 를 기약분수로 나타내시오.`,
        a: r`<p>$x=0.5444\cdots$ → $100x=54.444\cdots$, $10x=5.444\cdots$</p>
<p>뺀 식: $90x=49$ → $x=\dfrac{49}{90}$</p>
<p>공식으로 확인: $\dfrac{54-5}{90}=\dfrac{49}{90}$ ✔</p>
<p><strong>답: $\dfrac{49}{90}$</strong></p>`
      },
      {
        q: r`$1.21\dot{3}$ 을 기약분수 $\dfrac{b}{a}$ 로 나타낼 때 $a+b$ 의 값을 구하시오.`,
        a: r`<p>$0.21\dot3=\dfrac{213-21}{900}=\dfrac{192}{900}=\dfrac{16}{75}$</p>
<p>$1.21\dot3=1+\dfrac{16}{75}=\dfrac{91}{75}$ → $a=75,\ b=91$</p>
<p><strong>답: $166$</strong></p>`
      },
      {
        q: r`어떤 자연수 $x$ 에 $0.\dot{2}\dot{1}$ 을 곱했더니 $56$ 이 되었다. $x$ 의 값을 구하시오.`,
        a: r`<p>$0.\dot2\dot1=\dfrac{21}{99}=\dfrac{7}{33}$</p>
<p>$x\times\dfrac{7}{33}=56$ → $x=56\times\dfrac{33}{7}=8\times33=264$</p>
<p><strong>답: $264$</strong></p>`
      },
      {
        q: r`다음 설명 중 옳은 것을 모두 고르시오. ㄱ. 유한소수는 모두 유리수이다. ㄴ. 무한소수는 모두 순환소수이다. ㄷ. 정수는 유리수이다. ㄹ. $0.\dot{9}=1$ 이다.`,
        a: r`<p>ㄱ. 유한소수는 분수로 나타낼 수 있으므로 유리수 ✔</p>
<p>ㄴ. $\pi=3.14159\cdots$ 처럼 순환하지 않는 무한소수가 있으므로 ✘</p>
<p>ㄷ. 정수는 $\dfrac a1$ 꼴이므로 유리수 ✔</p>
<p>ㄹ. $x=0.\dot9$ 라 하면 $10x-x=9$, $x=1$ ✔</p>
<p><strong>답: ㄱ, ㄷ, ㄹ</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'expo', no: 2, part: '문자와 식', title: '식의 계산',
    summary: '지수법칙, 단항식·다항식의 계산, 식의 값과 등식의 변형, 문자를 사용한 설명',
    sections: [
      /* ───────── 0. 지수법칙 ───────── */
      {
        title: '지수법칙',
        body: r`
<p class="lead-line">같은 수를 여러 번 곱한 것을 <strong>거듭제곱</strong>이라고 해요. 지수법칙은 "곱하기가 몇 번 있는지"를 세는 요령이에요. 곱하면 지수를 <strong>더하고</strong>, 거듭제곱하면 지수를 <strong>곱하고</strong>, 나누면 지수를 <strong>빼요</strong>.</p>

<div class="def"><strong class="label">개념</strong>
<p>$a^n$ 에서 $a$ 를 <strong>밑</strong>, $n$ 을 <strong>지수</strong>라고 해요. $a^3=a\times a\times a$ 처럼 $a$ 를 $3$ 번 곱했다는 뜻이에요.</p>
<ul>
<li>$a^1=a$ 로 쓰고, 지수 $1$ 은 보통 생략해요.</li>
<li>$m,\ n$ 이 자연수일 때 다음 법칙이 성립해요.</li>
</ul>
</div>

<div class="formula">
$$a^m\times a^n=a^{m+n}$$
$$(a^m)^n=a^{mn}$$
$$a^m\div a^n=\begin{cases}a^{m-n}&(m\gt n)\\ 1&(m=n)\\ \dfrac{1}{a^{n-m}}&(m\lt n)\end{cases}\qquad(a\ne0)$$
$$(ab)^n=a^nb^n,\qquad \left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}\ \ (b\ne0)$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a^3\times a^2=(a\times a\times a)\times(a\times a)$ 는 $a$ 가 모두 $5$ 번 곱해졌으니 $a^5=a^{3+2}$ 예요. 그래서 곱셈에서는 지수끼리 <strong>더해요</strong>.</p>
<p>$(a^2)^3=a^2\times a^2\times a^2$ 이므로 $a$ 가 $2+2+2=2\times3=6$ 번 곱해져요. 그래서 거듭제곱의 거듭제곱은 지수끼리 <strong>곱해요</strong>.</p>
<p>$a^5\div a^2=\dfrac{a\times a\times a\times a\times a}{a\times a}$ 에서 위아래로 $a$ 가 $2$ 개씩 약분되어 $a^3$ 이 남아요. 그래서 지수끼리 <strong>빼요</strong>.</p>
</div>

<h3>기본 계산</h3>
<div class="ex"><strong class="label">예시 1 (곱셈·거듭제곱·나눗셈)</strong>
<p class="exq">다음을 간단히 하시오. (1) $x^3\times x^4$ (2) $(a^2)^5$ (3) $a^8\div a^3$ (4) $a^3\div a^5$</p>
<div class="exa">
<p>(1) 밑이 같은 곱셈이므로 지수를 더해요. $x^{3+4}=x^7$</p>
<p>(2) 거듭제곱의 거듭제곱이므로 지수를 곱해요. $a^{2\times5}=a^{10}$</p>
<p>(3) 밑이 같은 나눗셈이고 $8\gt3$ 이므로 지수를 빼요. $a^{8-3}=a^5$</p>
<p>(4) 나누는 쪽의 지수가 더 크므로 분수로 남아요. $\dfrac{1}{a^{5-3}}=\dfrac{1}{a^2}$</p>
<p><strong>답: (1) $x^7$ (2) $a^{10}$ (3) $a^5$ (4) $\dfrac{1}{a^2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (곱의 거듭제곱, 분수의 거듭제곱)</strong>
<p class="exq">(1) $(x^2y^3)^4$ 을 간단히 하시오. (2) $\left(\dfrac{x^3}{y^2}\right)^3$ 을 간단히 하시오.</p>
<div class="exa">
<p>(1) 괄호 안의 모든 문자에 지수 $4$ 를 곱해요. $x^{2\times4}y^{3\times4}=x^8y^{12}$</p>
<p>(2) 분자, 분모에 각각 지수 $3$ 을 곱해요. $\dfrac{x^{3\times3}}{y^{2\times3}}=\dfrac{x^9}{y^6}$</p>
<p><strong>답: (1) $x^8y^{12}$ (2) $\dfrac{x^9}{y^6}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (여러 법칙 섞기)</strong>
<p class="exq">$2^3\times(2^2)^4\div2^5$ 의 값을 구하시오.</p>
<div class="exa">
<p>먼저 괄호의 거듭제곱: $(2^2)^4=2^8$</p>
<p>곱셈은 지수를 더하고 나눗셈은 지수를 빼요. $2^{3+8-5}=2^6$</p>
<p>$2^6=64$</p>
<p><strong>답: $64$</strong> (직접 계산: $8\times256\div32=64$)</p>
</div></div>

<div class="ex"><strong class="label">예시 4 (□ 구하기)</strong>
<p class="exq">(1) $x^5\times x^{\square}=x^9$ (2) $(x^{\square})^3=x^{15}$ 일 때 $\square$ 안에 알맞은 수를 구하시오.</p>
<div class="exa">
<p>(1) 곱이므로 지수가 더해져요. $5+\square=9$, $\square=4$</p>
<p>(2) 거듭제곱이므로 지수가 곱해져요. $\square\times3=15$, $\square=5$</p>
<p><strong>답: (1) $4$ (2) $5$</strong></p>
</div></div>

<h3>지수법칙의 응용: 밑을 같게 만들기</h3>
<p>밑이 달라 보여도 <strong>같은 수의 거듭제곱</strong>으로 고치면 지수법칙을 쓸 수 있어요. 예를 들어 $4=2^2$, $8=2^3$, $9=3^2$, $25=5^2$ 예요.</p>

<div class="ex"><strong class="label">예시 5 (밑 맞추기)</strong>
<p class="exq">$4^3\times8^2=2^x$ 일 때, $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>$4^3=(2^2)^3=2^6$, $8^2=(2^3)^2=2^6$</p>
<p>$2^6\times2^6=2^{12}$ 이므로 $x=12$</p>
<p><strong>답: $12$</strong> (확인: $64\times64=4096=2^{12}$)</p>
</div></div>

<div class="ex"><strong class="label">예시 6 (문자로 나타내기)</strong>
<p class="exq">$3^x=A$ 일 때, (1) $3^{x+2}$ (2) $9^x$ 을 $A$ 를 사용하여 나타내시오.</p>
<div class="exa">
<p>(1) $3^{x+2}=3^x\times3^2=9A$</p>
<p>(2) $9^x=(3^2)^x=(3^x)^2=A^2$</p>
<p><strong>답: (1) $9A$ (2) $A^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (같은 수의 합)</strong>
<p class="exq">$2^3+2^3+2^3+2^3=2^x$ 일 때, $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>같은 수를 $4$ 번 더한 것이므로 $4\times2^3$ 이에요. (곱셈이 아니라 <strong>덧셈</strong>이라 지수를 더하면 안 돼요!)</p>
<p>$4=2^2$ 이므로 $2^2\times2^3=2^5$, 즉 $x=5$</p>
<p><strong>답: $5$</strong> (확인: $8\times4=32=2^5$)</p>
</div></div>

<div class="ex"><strong class="label">예시 8 (자릿수)</strong>
<p class="exq">$2^5\times5^7$ 은 몇 자리의 자연수인지 구하시오.</p>
<div class="exa">
<p>$2\times5=10$ 을 만들려고 $2$ 와 $5$ 를 같은 개수로 묶어요. $5^7=5^5\times5^2$</p>
<p>$2^5\times5^5\times5^2=(2\times5)^5\times25=10^5\times25=2500000$</p>
<p>$25$ 뒤에 $0$ 이 $5$ 개 붙어 $7$ 자리예요.</p>
<p><strong>답: $7$자리</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$a^3\times a^2=a^6$ (✘) → 지수는 곱이 아니라 <strong>더해서</strong> $a^5$ 예요.</li>
<li>$(a^3)^2=a^5$ (✘) → 거듭제곱의 거듭제곱은 <strong>곱해서</strong> $a^6$ 이에요.</li>
<li>$a^2+a^3=a^5$ (✘) → 덧셈은 지수법칙이 아니에요. 더 간단해지지 않아요.</li>
<li>$(2x)^3=2x^3$ (✘) → 괄호 안 전체에 지수가 붙어서 $8x^3$ 이에요.</li>
<li>$a^6\div a^2=a^3$ (✘) → 나눗셈은 지수를 <strong>빼요</strong>. $a^4$ 예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>덧셈일 때와 곱셈일 때를 구분해요.</strong> $a^2\times a^3$ 은 지수를 더하고, $a^2+a^3$ 은 그대로예요. 곱셈 기호가 있는지만 먼저 확인하세요.</p>
<p>자주 쓰는 변환표를 외워 두면 편해요.</p>
<ul>
<li>$4=2^2,\ 8=2^3,\ 16=2^4,\ 32=2^5,\ 64=2^6$</li>
<li>$9=3^2,\ 27=3^3,\ 81=3^4$ &nbsp; $25=5^2,\ 125=5^3$</li>
</ul>
<p>$2^a\times5^b$ 의 자릿수는 <strong>$10$ 의 거듭제곱으로 묶는 것</strong>이 핵심이에요.</p>`
      },

      /* ───────── 1. 단항식의 곱셈과 나눗셈 ───────── */
      {
        title: '단항식의 곱셈과 나눗셈',
        body: r`
<p class="lead-line">단항식끼리의 곱셈과 나눗셈은 <strong>계수는 계수끼리, 문자는 문자끼리</strong> 따로 계산하면 돼요. 부호까지 챙기면 끝이에요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>단항식</strong>은 수와 문자의 곱으로만 이루어진 식이에요. 예: $3x^2y,\ -5a,\ 7$.</p>
<ul>
<li><strong>계수</strong>: 문자 앞에 곱해진 수. $3x^2y$ 의 계수는 $3$.</li>
<li><strong>곱셈</strong>: (계수)$\times$(계수), (같은 문자의 지수는 더하기)</li>
<li><strong>나눗셈</strong>: 분수로 고쳐 약분하거나, 나누는 식의 <strong>역수를 곱해요</strong>.</li>
</ul>
</div>

<div class="formula">
$$A\div B=\dfrac{A}{B}=A\times\dfrac{1}{B}$$
$$ax^my^n\times bx^py^q=ab\,x^{m+p}y^{n+q}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>곱셈은 순서를 바꿔도 결과가 같아요. 그래서 $3x^2y\times4xy^3=(3\times4)\times(x^2\times x)\times(y\times y^3)$ 로 묶어서 계산할 수 있어요.</p>
<p>나눗셈 $12a^3b^2\div4ab$ 는 분수 $\dfrac{12a^3b^2}{4ab}$ 로 쓰고 숫자는 $12\div4=3$, 문자는 약분해서 $a^2b$ 가 남아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (곱셈)</strong>
<p class="exq">$3x^2y\times4xy^3$ 을 계산하시오.</p>
<div class="exa">
<p>계수: $3\times4=12$</p>
<p>$x$: $x^2\times x=x^3$, $y$: $y\times y^3=y^4$</p>
<p><strong>답: $12x^3y^4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (거듭제곱과 부호)</strong>
<p class="exq">(1) $(-2x^2y)^3$ (2) $(-3ab^2)^2$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 계수, 부호, 문자 모두에 지수 $3$ 을 적용해요. $(-2)^3x^6y^3=-8x^6y^3$ (음수의 홀수 제곱은 음수)</p>
<p>(2) $(-3)^2a^2b^4=9a^2b^4$ (음수의 짝수 제곱은 양수)</p>
<p><strong>답: (1) $-8x^6y^3$ (2) $9a^2b^4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (나눗셈)</strong>
<p class="exq">(1) $12a^3b^2\div4ab$ (2) $(-6x^3y^2)\div2xy$ 를 계산하시오.</p>
<div class="exa">
<p>(1) 계수 $12\div4=3$, $a^{3-1}=a^2$, $b^{2-1}=b$ → $3a^2b$</p>
<p>(2) 계수 $-6\div2=-3$, $x^{3-1}=x^2$, $y^{2-1}=y$ → $-3x^2y$</p>
<p><strong>답: (1) $3a^2b$ (2) $-3x^2y$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (곱셈·나눗셈 혼합)</strong>
<p class="exq">$8x^3y^2\div(2xy)^2\times3xy$ 를 계산하시오.</p>
<div class="exa">
<p>① 괄호 먼저: $(2xy)^2=4x^2y^2$</p>
<p>② 앞에서부터 차례로: $8x^3y^2\div4x^2y^2=2x$</p>
<p>③ $2x\times3xy=6x^2y$</p>
<p><strong>답: $6x^2y$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (□ 구하기)</strong>
<p class="exq">$\square\times3xy^2=12x^3y^3$ 일 때, $\square$ 안에 알맞은 식을 구하시오.</p>
<div class="exa">
<p>곱의 결과를 알고 있으니 나눗셈으로 되돌려요. $\square=12x^3y^3\div3xy^2$</p>
<p>계수 $12\div3=4$, $x^{3-1}=x^2$, $y^{3-2}=y$</p>
<p><strong>답: $4x^2y$</strong> (확인: $4x^2y\times3xy^2=12x^3y^3$)</p>
</div></div>

<div class="ex"><strong class="label">예시 6 (도형의 넓이)</strong>
<p class="exq">(1) 가로가 $2ab$, 세로가 $3a^2b$ 인 직사각형의 넓이 (2) 밑변이 $4xy$, 높이가 $3x^2$ 인 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>(1) (가로)$\times$(세로) $=2ab\times3a^2b=6a^3b^2$</p>
<p>(2) $\dfrac12\times$(밑변)$\times$(높이) $=\dfrac12\times4xy\times3x^2=6x^3y$</p>
<p><strong>답: (1) $6a^3b^2$ (2) $6x^3y$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$3x\times4x=12x$ (✘) → 문자도 곱해져서 $x\times x=x^2$, 답은 $12x^2$ 예요.</li>
<li>$(-3a)^2=-9a^2$ (✘) → 괄호 안의 부호까지 제곱하므로 $+9a^2$ 예요.</li>
<li>$A\div B\times C$ 를 $A\div(B\times C)$ 로 계산 (✘) → 곱셈과 나눗셈은 <strong>앞에서부터 차례로</strong> 해요.</li>
<li>나눗셈에서 지수가 같은 문자는 <strong>없어지는 게 아니라 $1$ 이 돼요</strong>. $b\div b=1$.</li>
</ul>
</div>`,
        tip: r`
<p>나눗셈이 섞여 있으면 <strong>전부 분수 하나로 만든 뒤 약분</strong>해요. $A\div B\times C=\dfrac{A\times C}{B}$ 이에요. 곱셈과 나눗셈이 혼합되어 있을 때 부호를 한 번에 정하고 시작하세요.</p>
<p>부호는 <strong>음수의 개수</strong>로 정해요. 음수가 짝수 개면 $+$, 홀수 개면 $-$.</p>
<p>도형의 넓이 문제는 공식(직사각형 $=$ 가로$\times$세로, 삼각형 $=\tfrac12\times$밑변$\times$높이)을 먼저 쓰고 식을 대입하세요.</p>`
      },

      /* ───────── 2. 다항식의 덧셈과 뺄셈 ───────── */
      {
        title: '다항식의 덧셈과 뺄셈',
        body: r`
<p class="lead-line">다항식의 덧셈·뺄셈은 <strong>같은 종류의 항(동류항)끼리 모아서</strong> 계수만 더하고 빼는 거예요. 뺄셈에서는 괄호 앞의 <strong>$-$ 부호</strong>가 가장 큰 함정이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>다항식</strong>: 항이 여러 개 더해진 식. 예: $3x^2-2x+5$ (항은 $3x^2,\ -2x,\ 5$).</li>
<li><strong>차수</strong>: 문자가 가장 많이 곱해진 항의 곱한 개수. $3x^2-2x+5$ 는 <strong>이차식</strong>.</li>
<li><strong>동류항</strong>: 문자와 지수가 모두 같은 항. $3x^2$ 과 $-5x^2$ 는 동류항이지만 $x^2$ 과 $x$ 는 아니에요.</li>
</ul>
</div>

<div class="formula">
$$(A)+(B)=A+B,\qquad (A)-(B)=A-B\ \ (\text{괄호 안의 모든 부호가 바뀜})$$
$$ax^2+bx^2=(a+b)x^2$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$-(x-2)$ 는 $(-1)\times(x-2)$ 와 같아요. 분배법칙에 따라 $-1$ 을 모든 항에 곱하면 $-x+2$ 가 되죠. 그래서 괄호 앞에 $-$ 가 있으면 괄호 안의 부호가 모두 바뀌어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (덧셈)</strong>
<p class="exq">$(3x^2+2x-5)+(x^2-4x+1)$ 을 계산하시오.</p>
<div class="exa">
<p>괄호를 풀고 동류항끼리 모아요.</p>
<p>$x^2$: $3+1=4$, $x$: $2-4=-2$, 상수: $-5+1=-4$</p>
<p><strong>답: $4x^2-2x-4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (뺄셈)</strong>
<p class="exq">$(5x^2-3x+2)-(2x^2-x-4)$ 를 계산하시오.</p>
<div class="exa">
<p>$-$ 뒤의 괄호는 모든 부호를 바꿔서 풀어요.</p>
<p>$=5x^2-3x+2-2x^2+x+4$</p>
<p>$x^2$: $5-2=3$, $x$: $-3+1=-2$, 상수: $2+4=6$</p>
<p><strong>답: $3x^2-2x+6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (수를 곱한 뒤 계산)</strong>
<p class="exq">$2(3x^2-x+4)-3(x^2+2x-1)$ 을 계산하시오.</p>
<div class="exa">
<p>분배법칙으로 먼저 괄호를 풀어요. $6x^2-2x+8-3x^2-6x+3$ ($-3$ 을 $-1$ 에도 곱하므로 $+3$)</p>
<p>$x^2$: $6-3=3$, $x$: $-2-6=-8$, 상수: $8+3=11$</p>
<p><strong>답: $3x^2-8x+11$</strong></p>
</div></div>

<h3>분수 꼴의 다항식</h3>
<div class="ex"><strong class="label">예시 4 (통분)</strong>
<p class="exq">(1) $\dfrac{x+2}{3}+\dfrac{2x-1}{4}$ (2) $\dfrac{3x-1}{2}-\dfrac{x+4}{3}$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 분모 $3,\ 4$ 의 최소공배수 $12$ 로 통분해요.</p>
<p>$\dfrac{4(x+2)+3(2x-1)}{12}=\dfrac{4x+8+6x-3}{12}=\dfrac{10x+5}{12}$</p>
<p>(2) 최소공배수 $6$ 으로 통분해요. 뺄셈은 분자 전체에 괄호를 씌워요.</p>
<p>$\dfrac{3(3x-1)-2(x+4)}{6}=\dfrac{9x-3-2x-8}{6}=\dfrac{7x-11}{6}$</p>
<p><strong>답: (1) $\dfrac{10x+5}{12}$ (2) $\dfrac{7x-11}{6}$</strong></p>
</div></div>

<h3>괄호가 여러 겹일 때</h3>
<p>소괄호 $(\ )$ → 중괄호 $\{\ \}$ → 대괄호 $[\ ]$ 순서로, <strong>안쪽부터</strong> 풀어요.</p>
<div class="ex"><strong class="label">예시 5 (여러 겹 괄호)</strong>
<p class="exq">$2x^2-[3x-\{x^2-(2x-1)\}]$ 을 계산하시오.</p>
<div class="exa">
<p>① 소괄호: $x^2-(2x-1)=x^2-2x+1$</p>
<p>② 중괄호: $3x-(x^2-2x+1)=3x-x^2+2x-1=-x^2+5x-1$</p>
<p>③ 대괄호: $2x^2-(-x^2+5x-1)=2x^2+x^2-5x+1=3x^2-5x+1$</p>
<p><strong>답: $3x^2-5x+1$</strong></p>
</div></div>

<h3>어떤 식 구하기, 문자에 식 대입하기</h3>
<div class="ex"><strong class="label">예시 6 (어떤 식)</strong>
<p class="exq">어떤 식에 $x^2-2x+3$ 을 더했더니 $3x^2+x+1$ 이 되었다. 어떤 식을 구하시오.</p>
<div class="exa">
<p>(어떤 식)$+(x^2-2x+3)=3x^2+x+1$ 이므로 더한 식을 거꾸로 빼요.</p>
<p>(어떤 식)$=(3x^2+x+1)-(x^2-2x+3)=3x^2+x+1-x^2+2x-3$</p>
<p><strong>답: $2x^2+3x-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (잘못 계산한 식)</strong>
<p class="exq">어떤 식에서 $2x+1$ 을 빼야 할 것을 잘못하여 더했더니 $x^2+4x+3$ 이 되었다. 바르게 계산한 식을 구하시오.</p>
<div class="exa">
<p>① 어떤 식 $=(x^2+4x+3)-(2x+1)=x^2+2x+2$ (더했으므로 거꾸로 빼기)</p>
<p>② 바른 계산: $(x^2+2x+2)-(2x+1)=x^2+1$</p>
<p><strong>답: $x^2+1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (A, B 로 나타낸 식)</strong>
<p class="exq">$A=2x^2-x+3,\ B=x^2+2x-1$ 일 때, $3A-2B$ 를 구하시오.</p>
<div class="exa">
<p>$3A-2B=3(2x^2-x+3)-2(x^2+2x-1)$ 처럼 괄호를 씌워 대입해요.</p>
<p>$=6x^2-3x+9-2x^2-4x+2$</p>
<p><strong>답: $4x^2-7x+11$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(x^2+3x)-(2x-1)=x^2+3x-2x-1$ (✘) → $-(2x-1)=-2x+1$ 이므로 $x^2+x+1$ 이에요. <strong>모든 항의 부호</strong>를 바꿔요.</li>
<li>$3x+2x^2=5x^3$ (✘) → 차수가 다른 항은 합칠 수 없어요. 동류항만 계수를 더해요.</li>
<li>분수 뺄셈에서 $\dfrac{3x-1}{2}-\dfrac{x+4}{3}$ 의 분자를 $3x-1-x+4$ 로 쓰는 것 (✘) → 분자 전체에 괄호를 씌워 $-(x+4)$ 로 계산해요.</li>
<li>$A,\ B$ 에 식을 대입할 때 괄호를 빼먹으면 부호 실수가 나요. <strong>무조건 괄호를 씌워 대입</strong>하세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>세로로 맞춰 쓰면 실수가 줄어요.</strong> 동류항끼리 같은 줄에 세워 쓰고 계수만 계산해요.</p>
<p>뺄셈이 나오면 곧바로 <strong>"$-$ 를 붙이고 괄호째 부호 바꾸기"</strong>를 습관으로 만드세요. 계산 중간에 $-(\ )$ 를 보면 괄호부터 풀어요.</p>
<p>분수 꼴은 통분 후 <strong>분자를 괄호로 묶어 정리</strong>하고 마지막에 약분 가능한지 확인해요. 계수가 모두 분모의 약수이면 약분이 되기도 해요.</p>
<p>"어떤 식 문제"는 <strong>$\text{어떤 식}=\text{결과}-\text{더한 식}$</strong> 처럼 거꾸로 계산하는 것이 포인트예요. 잘못된 계산이 나오면 "어떤 식 먼저 구하기 → 바른 계산"의 두 단계로 나눠요.</p>`
      },

      /* ───────── 3. 다항식과 단항식의 곱셈·나눗셈, 혼합 계산 ───────── */
      {
        title: '다항식과 단항식의 곱셈·나눗셈, 혼합 계산',
        body: r`
<p class="lead-line">다항식에 단항식을 곱할 때는 <strong>분배법칙</strong>, 나눌 때는 <strong>각 항을 나누거나 역수를 곱하기</strong>를 해요. 혼합 계산에서는 순서만 지키면 돼요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>분배법칙</strong>: 괄호 밖의 단항식을 괄호 안의 <strong>모든 항에</strong> 곱해요.</p>
<p><strong>혼합 계산 순서</strong>: ① 거듭제곱 → ② 괄호 → ③ 곱셈·나눗셈(앞에서부터) → ④ 덧셈·뺄셈 (동류항 정리)</p>
</div>

<div class="formula">
$$A(B+C)=AB+AC,\qquad (B+C)A=BA+CA$$
$$(B+C)\div A=\dfrac{B}{A}+\dfrac{C}{A}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>가로 $a$, 세로 $(b+c)$ 인 직사각형의 넓이를 생각해 봐요. 세로를 $b$ 와 $c$ 로 쪼개 두 직사각형 $ab$ 와 $ac$ 를 더해도 전체 넓이는 같으니 $a(b+c)=ab+ac$ 예요.</p>
<p>$\dfrac{B+C}{A}$ 는 분자 전체를 $A$ 로 나누는 것이므로 $\dfrac{B}{A}+\dfrac{C}{A}$ 와 같아요. 단, 분모에 항이 여러 개이면 이렇게 나눌 수 없어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (분배법칙)</strong>
<p class="exq">$2x(3x-4y+1)$ 을 계산하시오.</p>
<div class="exa">
<p>$2x$ 를 세 항에 각각 곱해요. $2x\times3x=6x^2$, $2x\times(-4y)=-8xy$, $2x\times1=2x$</p>
<p><strong>답: $6x^2-8xy+2x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (다항식 ÷ 단항식)</strong>
<p class="exq">(1) $(4a^2-6ab)\div2a$ (2) $(12x^2y-8xy^2)\div(-4xy)$ 를 계산하시오.</p>
<div class="exa">
<p>(1) 각 항을 $2a$ 로 나눠요. $\dfrac{4a^2}{2a}-\dfrac{6ab}{2a}=2a-3b$</p>
<p>(2) 각 항을 $-4xy$ 로 나눠요. $\dfrac{12x^2y}{-4xy}=-3x$, $\dfrac{-8xy^2}{-4xy}=2y$</p>
<p><strong>답: (1) $2a-3b$ (2) $-3x+2y$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (혼합 계산)</strong>
<p class="exq">$3x(x-2)+(6x^3-4x^2)\div2x$ 를 계산하시오.</p>
<div class="exa">
<p>① 곱셈: $3x(x-2)=3x^2-6x$</p>
<p>② 나눗셈: $(6x^3-4x^2)\div2x=3x^2-2x$</p>
<p>③ 덧셈: $3x^2-6x+3x^2-2x=6x^2-8x$</p>
<p><strong>답: $6x^2-8x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (뺄셈이 섞인 혼합 계산)</strong>
<p class="exq">$(8x^3y-4x^2y^2)\div4xy-x(x-3y)$ 를 계산하시오.</p>
<div class="exa">
<p>① $(8x^3y-4x^2y^2)\div4xy=2x^2-xy$</p>
<p>② $x(x-3y)=x^2-3xy$</p>
<p>③ 뺄셈은 괄호째 부호를 바꿔요. $2x^2-xy-(x^2-3xy)=2x^2-xy-x^2+3xy$</p>
<p><strong>답: $x^2+2xy$</strong></p>
</div></div>

<h3>□ 구하기, 어떤 식 구하기</h3>
<div class="ex"><strong class="label">예시 5 (□ 구하기)</strong>
<p class="exq">$(6x^2y-9xy^2)\div\square=2x-3y$ 일 때, $\square$ 안에 알맞은 식을 구하시오.</p>
<div class="exa">
<p>나눗셈의 결과를 알면 나누는 수는 (나누어지는 식)$\div$(몫) 이에요. 하지만 나누기가 복잡하면 곱셈으로 확인해요.</p>
<p>$\square\times(2x-3y)=6x^2y-9xy^2$ 에서 두 항에 공통으로 들어 있는 $3xy$ 를 추측하면 $3xy(2x-3y)=6x^2y-9xy^2$ 가 성립해요.</p>
<p><strong>답: $3xy$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (어떤 식에 곱하기)</strong>
<p class="exq">어떤 식에 $2x$ 를 곱했더니 $6x^3-4x^2+2x$ 가 되었다. 어떤 식을 구하시오.</p>
<div class="exa">
<p>곱의 반대는 나눗셈이에요. $(6x^3-4x^2+2x)\div2x=3x^2-2x+1$</p>
<p><strong>답: $3x^2-2x+1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (잘못 계산한 식)</strong>
<p class="exq">어떤 식에 $2x$ 를 곱해야 할 것을 잘못하여 $2x$ 로 나누었더니 $3x+1$ 이 되었다. 바르게 계산한 식을 구하시오.</p>
<div class="exa">
<p>① 어떤 식 $\div2x=3x+1$ 이므로 어떤 식 $=(3x+1)\times2x=6x^2+2x$</p>
<p>② 바른 계산: $(6x^2+2x)\times2x=12x^3+4x^2$</p>
<p><strong>답: $12x^3+4x^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (도형)</strong>
<p class="exq">가로가 $3ab$, 세로가 $2a+b$ 인 직사각형의 넓이를 구하고, 이 넓이와 가로 $3ab$ 를 알 때 세로를 다시 구해 확인하시오.</p>
<div class="exa">
<p>넓이: $3ab(2a+b)=6a^2b+3ab^2$</p>
<p>세로: (넓이)$\div$(가로) $=(6a^2b+3ab^2)\div3ab=2a+b$ ✔</p>
<p><strong>답: 넓이 $6a^2b+3ab^2$, 세로 $2a+b$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>분배법칙에서 일부 항에만 곱하기: $2x(3x-4y)=6x^2-4y$ (✘) → $-8xy$ 예요.</li>
<li>$(6x^2+4x)\div2x=3x^2+4x$ (✘) → <strong>모든 항</strong>을 나눠서 $3x+2$ 예요.</li>
<li>$\dfrac{6x+4}{2x}$ 를 $3+4$ 로 약분 (✘) → 항 하나하나를 나누고 약분해요. 약분은 곱의 꼴에서만 할 수 있어요.</li>
<li>$(8x^3y-4x^2y^2)\div4xy-x(x-3y)$ 에서 뒤쪽 괄호를 풀 때 부호를 놓치는 것.</li>
<li>나눗셈이 먼저 나오는데 덧셈부터 계산하기. 곱셈·나눗셈이 우선이에요.</li>
</ul>
</div>`,
        tip: r`
<p>나눗셈은 <strong>분수로 바꿔 항마다 약분</strong>하면 부호 실수가 적어요. 분모가 단항식일 때만 쓸 수 있는 방법이에요.</p>
<p>혼합 계산은 한 줄씩 <strong>"곱셈·나눗셈 → 정리 → 덧셈·뺄셈"</strong>으로 나눠 쓰세요. 한 줄에 몰아 쓰면 부호가 섞여요.</p>
<p><strong>검산</strong>: 문자에 $1,\ 2$ 같은 쉬운 수를 넣어 원래 식과 답이 같은 값이 나오는지 확인하면 거의 틀리지 않아요.</p>`
      },

      /* ───────── 4. 식의 값과 등식의 변형 ───────── */
      {
        title: '식의 값과 등식의 변형',
        body: r`
<p class="lead-line">식의 값은 문자 자리에 수를 넣는 것이고, 등식의 변형은 <strong>원하는 문자만 혼자 남기는 것</strong>이에요. 두 가지 모두 "식을 먼저 간단히"가 가장 큰 요령이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>식의 값</strong>: 문자에 수를 <strong>대입</strong>하여 계산한 결과. 음수나 분수를 넣을 때는 <strong>반드시 괄호</strong>를 씌워요.</li>
<li><strong>$x$ 에 대하여 푼다</strong>: 등식을 $x=(\text{$x$ 가 없는 식})$ 꼴로 바꾸는 것.</li>
<li><strong>식의 대입</strong>: 어떤 문자를 다른 식으로 바꿔 넣는 것.</li>
</ul>
</div>

<div class="formula">
$$\text{등식의 성질: 양변에 같은 수(식)를 더하거나 빼거나, 곱하거나 (0 제외) 나누어도 등식은 성립}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>등식은 균형 잡힌 저울이에요. 양쪽에 같은 무게를 더하거나 빼도, 양쪽을 같은 배수로 늘려도 균형은 유지돼요. 그래서 이항은 "양변에 같은 수를 더하고 빼기"를 편하게 쓴 말이에요.</p>
</div>

<h3>식의 값</h3>
<div class="ex"><strong class="label">예시 1 (한 문자)</strong>
<p class="exq">$x=-2$ 일 때, $3x^2-5x+1$ 의 값을 구하시오.</p>
<div class="exa">
<p>음수는 괄호를 씌워 대입해요. $3\times(-2)^2-5\times(-2)+1$</p>
<p>$=3\times4+10+1=12+10+1=23$</p>
<p><strong>답: $23$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (두 문자)</strong>
<p class="exq">$x=2,\ y=-1$ 일 때, $3xy^2-2x^2y$ 의 값을 구하시오.</p>
<div class="exa">
<p>$3\times2\times(-1)^2-2\times2^2\times(-1)=6\times1+8=6+8=14$</p>
<p><strong>답: $14$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (먼저 간단히)</strong>
<p class="exq">$x=3,\ y=-2$ 일 때, $(6x^2y-3xy^2)\div3xy$ 의 값을 구하시오.</p>
<div class="exa">
<p>수를 바로 넣으면 복잡해요. 먼저 식을 간단히 해요. $(6x^2y-3xy^2)\div3xy=2x-y$</p>
<p>그다음 대입해요. $2\times3-(-2)=6+2=8$</p>
<p><strong>답: $8$</strong></p>
</div></div>

<h3>등식의 변형</h3>
<div class="ex"><strong class="label">예시 4 (일차식)</strong>
<p class="exq">$3x+2y=12$ 를 $y$ 에 대하여 푸시오.</p>
<div class="exa">
<p>$3x$ 를 우변으로 이항해요. $2y=12-3x$</p>
<p>양변을 $2$ 로 나눠요. $y=\dfrac{12-3x}{2}=-\dfrac{3}{2}x+6$</p>
<p><strong>답: $y=-\dfrac{3}{2}x+6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (공식 변형)</strong>
<p class="exq">사다리꼴의 넓이 공식 $S=\dfrac12(a+b)h$ 를 $h$ 에 대하여 푸시오.</p>
<div class="exa">
<p>양변에 $2$ 를 곱해요. $2S=(a+b)h$</p>
<p>양변을 $a+b$ 로 나눠요. $h=\dfrac{2S}{a+b}$ (단, $a+b\ne0$)</p>
<p><strong>답: $h=\dfrac{2S}{a+b}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (식의 대입)</strong>
<p class="exq">$y=3x-1$ 일 때, $2x+y$ 를 $x$ 에 대한 식으로 나타내시오.</p>
<div class="exa">
<p>$y$ 자리에 $3x-1$ 을 괄호로 묶어 넣어요. $2x+(3x-1)$</p>
<p>괄호를 풀고 동류항을 정리해요. $2x+3x-1=5x-1$</p>
<p><strong>답: $5x-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (온도 공식)</strong>
<p class="exq">화씨온도 $F$ 와 섭씨온도 $C$ 사이에 $F=\dfrac95C+32$ 가 성립한다. $C$ 에 대하여 푸시오.</p>
<div class="exa">
<p>$32$ 를 이항해요. $F-32=\dfrac95C$</p>
<p>양변에 $\dfrac59$ 를 곱해요. $C=\dfrac59(F-32)$</p>
<p><strong>답: $C=\dfrac59(F-32)$</strong> (확인: $F=212$ 이면 $C=\dfrac59\times180=100$)</p>
</div></div>

<div class="ex"><strong class="label">예시 8 (둘레 공식)</strong>
<p class="exq">직사각형의 둘레 $l=2(a+b)$ 를 $b$ 에 대하여 푸시오.</p>
<div class="exa">
<p>양변을 $2$ 로 나눠요. $\dfrac{l}{2}=a+b$</p>
<p>$a$ 를 이항해요. $b=\dfrac{l}{2}-a$</p>
<p><strong>답: $b=\dfrac{l}{2}-a$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x=-2$ 를 $3x^2$ 에 넣을 때 $3\times-2^2=-12$ (✘) → $3\times(-2)^2=12$ 예요. <strong>괄호를 빼먹지 마세요.</strong></li>
<li>$2y=12-3x$ 에서 한 항만 나누기: $y=6-3x$ (✘) → <strong>우변 전체</strong>를 $2$ 로 나눠요.</li>
<li>이항할 때 부호를 바꾸지 않는 것.</li>
<li>분수 $\dfrac{2S}{a+b}$ 를 $\dfrac{2S}{a}+b$ 로 쓰는 것 (✘) → 분모는 하나의 덩어리예요.</li>
</ul>
</div>`,
        tip: r`
<p>대입할 때는 <strong>음수·분수·식에는 무조건 괄호</strong>를 씌워요. 그리고 식이 길면 <strong>먼저 간단히 한 뒤 대입</strong>하면 계산량이 확 줄어요.</p>
<p>등식을 변형할 때는 <strong>"남길 문자 → 나머지를 이항 → 계수로 나누기"</strong> 세 단계로 하면 돼요.</p>
<p>공식 변형이 맞는지는 <strong>쉬운 수를 대입해 확인</strong>해요. 위의 온도 공식에서 $F=32$ 이면 $C=0$ 이 나와야 해요.</p>`
      },

      /* ───────── 5. 문자를 사용한 설명 (내용 보충) ───────── */
      {
        title: '문자를 사용한 설명 (연속한 수, 자릿수 바꾸기)',
        body: r`
<p class="lead-line">"항상 성립한다"는 것을 보이려면 예를 많이 들어 보는 것으로는 부족해요. <strong>문자로 나타내서 식을 계산</strong>하면 모든 경우를 한 번에 설명할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li>연속하는 세 자연수: $n-1,\ n,\ n+1$ (가운데를 $n$ 으로 두면 편해요)</li>
<li>짝수: $2n$, 홀수: $2n+1$ ($n$ 은 정수)</li>
<li>십의 자리 숫자가 $a$, 일의 자리 숫자가 $b$ 인 두 자리 자연수: $10a+b$</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (연속한 세 수의 합)</strong>
<p class="exq">연속한 세 자연수의 합은 항상 $3$ 의 배수임을 설명하시오.</p>
<div class="exa">
<p>가운데 수를 $n$ 이라 하면 세 수는 $n-1,\ n,\ n+1$ 이에요.</p>
<p>합은 $(n-1)+n+(n+1)=3n$</p>
<p>$n$ 은 자연수이므로 $3n$ 은 $3$ 의 배수예요.</p>
<p><strong>답: 합 $=3n$ 이므로 항상 $3$ 의 배수이다.</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (두 자리 수)</strong>
<p class="exq">두 자리 자연수와 그 수의 십의 자리와 일의 자리를 바꾼 수의 합은 항상 $11$ 의 배수임을 설명하시오.</p>
<div class="exa">
<p>처음 수 $10a+b$, 바꾼 수 $10b+a$ 라 해요.</p>
<p>합 $=(10a+b)+(10b+a)=11a+11b=11(a+b)$</p>
<p><strong>답: $11(a+b)$ 이므로 항상 $11$ 의 배수이다.</strong> (예: $37+73=110=11\times10$)</p>
</div></div>

<div class="ex"><strong class="label">예시 3 (홀수끼리의 곱)</strong>
<p class="exq">홀수와 홀수의 곱은 항상 홀수임을 설명하시오.</p>
<div class="exa">
<p>두 홀수를 $2m+1,\ 2n+1$ 이라 해요.</p>
<p>$(2m+1)(2n+1)=4mn+2m+2n+1=2(2mn+m+n)+1$</p>
<p>$2mn+m+n$ 은 정수이므로 $2\times$(정수)$+1$ 은 홀수예요.</p>
<p><strong>답: $2(2mn+m+n)+1$ 이므로 홀수이다.</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>두 홀수를 모두 $2n+1$ 로 쓰는 것 (✘) → 서로 다른 수일 수 있으므로 $2m+1,\ 2n+1$ 처럼 <strong>다른 문자</strong>로 써요.</li>
<li>예를 몇 개 들어 "성립한다"고 끝내는 것 (✘) → 문자를 써서 일반적인 식으로 정리해야 설명이 돼요.</li>
</ul>
</div>`,
        tip: r`
<p>설명의 마지막 줄은 항상 <strong>"(정수)$\times$(배수의 기준)" 꼴</strong>로 정리하세요. $3n$, $11(a+b)$ 처럼 인수로 보여 줘야 배수라고 말할 수 있어요.</p>
<p>연속하는 수는 <strong>가운데 수를 문자로</strong> 두면 $+$, $-$ 가 서로 상쇄돼서 계산이 쉬워져요.</p>`
      }
    ],
    examples: [
      {
        q: r`$(-2x^2y)^3\div4x^3y\times3xy^2$ 을 계산하시오.`,
        a: r`<p>괄호 먼저: $(-2x^2y)^3=-8x^6y^3$</p>
<p>앞에서부터: $-8x^6y^3\div4x^3y=-2x^3y^2$</p>
<p>$-2x^3y^2\times3xy^2=-6x^4y^4$</p>
<p><strong>답: $-6x^4y^4$</strong></p>`
      },
      {
        q: r`$3^x=A$ 일 때, $27^x$ 을 $A$ 를 사용하여 나타내시오.`,
        a: r`<p>$27=3^3$ 이므로 $27^x=(3^3)^x=(3^x)^3$</p>
<p><strong>답: $A^3$</strong></p>`
      },
      {
        q: r`$(4x^2-6xy)\div2x-(3x-y)$ 를 계산하시오.`,
        a: r`<p>$(4x^2-6xy)\div2x=2x-3y$</p>
<p>$2x-3y-(3x-y)=2x-3y-3x+y=-x-2y$</p>
<p><strong>답: $-x-2y$</strong></p>`
      },
      {
        q: r`$A=x^2-3x+2,\ B=2x^2+x-1$ 일 때, $2A-B$ 를 구하시오.`,
        a: r`<p>$2A-B=2(x^2-3x+2)-(2x^2+x-1)$</p>
<p>$=2x^2-6x+4-2x^2-x+1$</p>
<p><strong>답: $-7x+5$</strong></p>`
      },
      {
        q: r`$x=-1,\ y=3$ 일 때, $(9x^2y-6xy^2)\div3xy$ 의 값을 구하시오.`,
        a: r`<p>먼저 간단히: $(9x^2y-6xy^2)\div3xy=3x-2y$</p>
<p>대입: $3\times(-1)-2\times3=-3-6=-9$</p>
<p><strong>답: $-9$</strong></p>`
      },
      {
        q: r`$2x-3y+4=0$ 을 $x$ 에 대하여 푸시오.`,
        a: r`<p>$2x=3y-4$ 이므로 양변을 $2$ 로 나눠요.</p>
<p><strong>답: $x=\dfrac{3y-4}{2}$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'ineq', no: 3, part: '문자와 식', title: '일차부등식',
    summary: '부등식의 성질, 일차부등식의 풀이(괄호·분수·소수), 수직선에 나타내기, 일차부등식의 활용',
    sections: [
      /* ───────── 0. 부등식과 그 해, 부등식의 성질 ───────── */
      {
        title: '부등식과 그 해, 부등식의 성질',
        body: r`
<p class="lead-line">부등식은 "크다·작다"를 식으로 쓴 것이에요. 방정식은 저울이 <strong>평형</strong>일 때, 부등식은 저울이 <strong>한쪽으로 기울었을</strong> 때를 나타낸다고 생각하면 쉬워요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>부등식</strong>은 부등호 $\lt,\ \gt,\ \le,\ \ge$ 를 사용하여 두 수 또는 두 식의 크기를 비교한 식이에요.</p>
<table>
<tr><th>기호</th><th>읽는 법</th><th>뜻</th></tr>
<tr><td>$a\lt b$</td><td>$a$ 는 $b$ 미만</td><td>$b$ 를 포함하지 않고 $b$ 보다 작다</td></tr>
<tr><td>$a\le b$</td><td>$a$ 는 $b$ 이하</td><td>$b$ 와 같거나 작다</td></tr>
<tr><td>$a\gt b$</td><td>$a$ 는 $b$ 초과</td><td>$b$ 를 포함하지 않고 $b$ 보다 크다</td></tr>
<tr><td>$a\ge b$</td><td>$a$ 는 $b$ 이상</td><td>$b$ 와 같거나 크다</td></tr>
</table>
<ul>
<li><strong>부등식의 해</strong>: $x$ 에 대한 부등식을 참이 되게 하는 $x$ 의 값.</li>
<li><strong>부등식을 푼다</strong>: 부등식의 해를 모두 구하는 것.</li>
</ul>
</div>

<h3>문장을 부등식으로 나타내기</h3>
<p>"이상·이하"는 같은 경우를 <strong>포함</strong>(밑줄 있는 $\le,\ \ge$), "초과·미만"은 <strong>포함하지 않아요</strong>($\lt,\ \gt$).</p>

<div class="ex"><strong class="label">예시 1 (문장 → 부등식)</strong>
<p class="exq">다음 문장을 부등식으로 나타내시오.<br>(1) $x$ 의 $3$ 배에 $5$ 를 더한 수는 $20$ 이상이다.<br>(2) $x$ 는 $-2$ 초과 $7$ 이하이다.</p>
<div class="exa">
<p>(1) "$x$ 의 $3$ 배" $=3x$, "$5$ 를 더한 수" $=3x+5$, "$20$ 이상" $\to\ \ge 20$</p>
<p>(2) "$-2$ 초과" $\to\ x\gt-2$, "$7$ 이하" $\to\ x\le7$ 이므로 한 줄로 쓰면 $-2\lt x\le7$</p>
<p><strong>답: (1) $3x+5\ge20$ (2) $-2\lt x\le7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (해 대입)</strong>
<p class="exq">$x$ 의 값이 $2,\ 3,\ 4,\ 5,\ 6$ 일 때, 부등식 $2x-3\gt5$ 의 해를 모두 구하시오.</p>
<div class="exa">
<p>하나씩 대입해서 참인지 확인해요.</p>
<p>$x=2$ : $2\cdot2-3=1$ → $1\gt5$ ✘</p>
<p>$x=3$ : $2\cdot3-3=3$ → $3\gt5$ ✘</p>
<p>$x=4$ : $2\cdot4-3=5$ → $5\gt5$ ✘ ($5$ 는 $5$ 보다 크지 않아요)</p>
<p>$x=5$ : $2\cdot5-3=7$ → $7\gt5$ ✔</p>
<p>$x=6$ : $2\cdot6-3=9$ → $9\gt5$ ✔</p>
<p><strong>답: $x=5,\ 6$</strong></p>
</div></div>

<h3>부등식의 성질</h3>
<div class="formula">
$$a\lt b\ \Rightarrow\ a+c\lt b+c,\qquad a-c\lt b-c$$
$$a\lt b,\ c\gt0\ \Rightarrow\ ac\lt bc,\qquad \dfrac{a}{c}\lt\dfrac{b}{c}$$
$$a\lt b,\ c\lt0\ \Rightarrow\ ac\gt bc,\qquad \dfrac{a}{c}\gt\dfrac{b}{c}\quad(\text{부등호 방향이 바뀜!})$$
</div>
<ul>
<li>양변에 같은 수를 더하거나 빼도 부등호의 방향은 <strong>그대로</strong>예요.</li>
<li>양변에 <strong>양수</strong>를 곱하거나 나누어도 방향은 <strong>그대로</strong>예요.</li>
<li>양변에 <strong>음수</strong>를 곱하거나 나누면 부등호의 방향이 <strong>반대로</strong> 바뀌어요.</li>
<li>$\lt,\ \gt$ 가 $\le,\ \ge$ 로 바뀌지는 않고, 방향만 바뀌어요. ($\le\ \to\ \ge$)</li>
</ul>

<div class="why"><strong class="label">왜 음수를 곱하면 방향이 바뀔까?</strong>
<p>$3\lt5$ 는 맞는 말이죠? 양변에 $-1$ 을 곱하면 $-3$ 과 $-5$ 가 돼요. 수직선에서 $-3$ 은 $-5$ 보다 <strong>오른쪽</strong>에 있으니 $-3\gt-5$ 예요.</p>
<p>음수를 곱하면 수직선에서 $0$ 을 기준으로 <strong>거울처럼 뒤집히기</strong> 때문에, 원래 왼쪽에 있던 수가 오른쪽으로 가요. 그래서 부등호도 뒤집혀야 해요.</p>
</div>

<div class="ex"><strong class="label">예시 3 (부등호 방향 정하기)</strong>
<p class="exq">$a\lt b$ 일 때, 다음 □ 안에 알맞은 부등호를 쓰시오.<br>(1) $a+4$ □ $b+4$ (2) $-3a$ □ $-3b$ (3) $\dfrac{a}{2}-1$ □ $\dfrac{b}{2}-1$ (4) $5-2a$ □ $5-2b$</p>
<div class="exa">
<p>(1) 양변에 $4$ 를 더했으므로 방향 그대로 → $a+4\lt b+4$</p>
<p>(2) 양변에 $-3$ (음수)을 곱했으므로 방향 반대 → $-3a\gt-3b$</p>
<p>(3) $2$ 로 나누고(양수) $1$ 을 뺐으므로 방향 그대로 → $\dfrac{a}{2}-1\lt\dfrac{b}{2}-1$</p>
<p>(4) $a\lt b$ 에 $-2$ 를 곱하면 $-2a\gt-2b$, 여기에 $5$ 를 더해도 방향 그대로 → $5-2a\gt5-2b$</p>
<p><strong>답: (1) $\lt$ (2) $\gt$ (3) $\lt$ (4) $\gt$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (옳은 것 고르기)</strong>
<p class="exq">$a\lt b$ 일 때, 다음 중 옳은 것을 모두 고르시오.<br>① $a+2\lt b+2$ ② $-a\lt-b$ ③ $\dfrac{a}{3}\lt\dfrac{b}{3}$ ④ $1-a\lt1-b$</p>
<div class="exa">
<p>① $2$ 를 더했으므로 방향 그대로 → 옳음 ✔</p>
<p>② $-1$ 을 곱하면 방향이 바뀌어 $-a\gt-b$ → 틀림 ✘</p>
<p>③ $3$ (양수)으로 나누었으므로 방향 그대로 → 옳음 ✔</p>
<p>④ $-a\gt-b$ 에 $1$ 을 더하면 $1-a\gt1-b$ → 틀림 ✘</p>
<p><strong>답: ①, ③</strong></p>
</div></div>

<h3>식의 값의 범위 구하기</h3>
<p>$x$ 의 범위가 주어졌을 때, 식의 값의 범위는 부등식의 성질을 <strong>순서대로</strong> 적용해서 구해요. (곱하기 → 더하기 순서로, 만들어지는 순서 그대로!)</p>

<div class="ex"><strong class="label">예시 5 (범위 구하기, 양수 곱하기)</strong>
<p class="exq">$-2\lt x\le3$ 일 때, $2x+1$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>$-2\lt x\le3$</p>
<p>각 변에 $2$ 를 곱하면 $-4\lt2x\le6$</p>
<p>각 변에 $1$ 을 더하면 $-3\lt2x+1\le7$</p>
<p><strong>답: $-3\lt2x+1\le7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (범위 구하기, 음수 곱하기)</strong>
<p class="exq">$-2\lt x\le3$ 일 때, $-3x+4$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>$-2\lt x\le3$</p>
<p>각 변에 $-3$ 을 곱하면 방향이 반대로 바뀌어 $6\gt-3x\ge-9$, 즉 $-9\le-3x\lt6$</p>
<p>각 변에 $4$ 를 더하면 $-5\le-3x+4\lt10$</p>
<p>(검산: $x=3$ 이면 $-5$ (포함), $x=-2$ 이면 $10$ 이지만 $x$ 는 $-2$ 보다 커야 하므로 $10$ 은 포함하지 않아요.)</p>
<p><strong>답: $-5\le-3x+4\lt10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (될 수 있는 정수의 개수)</strong>
<p class="exq">$-1\le x\lt4$ 일 때, $3x-2$ 의 값이 될 수 있는 정수의 개수를 구하시오.</p>
<div class="exa">
<p>$-1\le x\lt4$ 의 각 변에 $3$ 을 곱하면 $-3\le3x\lt12$</p>
<p>각 변에서 $2$ 를 빼면 $-5\le3x-2\lt10$</p>
<p>이 범위의 정수는 $-5,\ -4,\ \cdots,\ 9$ 예요. $9-(-5)+1=15$ (개)</p>
<p><strong>답: $15$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>음수를 곱하거나 나눌 때 부등호 방향을 <strong>안 바꾸는</strong> 실수. 특히 $-x\gt3$ 에서 양변에 $-1$ 을 곱할 때 많이 나와요.</li>
<li>"이하/미만"을 헷갈리는 실수. "$5$ 이하"는 $5$ 를 <strong>포함</strong>($\le5$), "$5$ 미만"은 포함하지 않아요($\lt5$).</li>
<li>$a\lt b$ 이면 $a^2\lt b^2$ 이라고 착각하는 실수. $a=-3,\ b=2$ 이면 $a\lt b$ 이지만 $a^2=9\gt b^2=4$ 예요. <strong>성질에 없는 계산은 마음대로 하면 안 돼요.</strong></li>
<li>범위를 구할 때 $-3x$ 같은 곱셈에서 방향을 바꾸고 <strong>양 끝값의 순서</strong>를 안 바꾸는 실수. 반드시 작은 수가 왼쪽에 오게 다시 써요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>□ 안에 부등호 넣기</strong>는 "음수를 곱했나?"만 보면 돼요.</p>
<ul>
<li>$+,\ -,\ \times(\text{양수}),\ \div(\text{양수})$ → 방향 <strong>그대로</strong></li>
<li>$\times(\text{음수}),\ \div(\text{음수})$ → 방향 <strong>뒤집기</strong></li>
</ul>
<p>자신이 없을 때는 $a=1,\ b=2$ ($a\lt b$) 처럼 <strong>구체적인 숫자</strong>를 넣어 보세요. 예를 들어 $5-2a$ 와 $5-2b$ 는 $3$ 과 $1$ 이 되어 $5-2a\gt5-2b$ 임을 바로 알 수 있어요. (단, 문제에서 부호가 정해져 있으면 그 조건을 지켜서 넣어요.)</p>
<p>범위 문제는 <strong>"식을 만드는 순서" 그대로</strong> 각 변에 적용해요. $2x+1$ 은 "곱하기 $2$ → 더하기 $1$" 순서이니까요.</p>
`
      },

      /* ───────── 1. 일차부등식의 풀이 ───────── */
      {
        title: '일차부등식의 풀이',
        body: r`
<p class="lead-line">일차부등식은 일차방정식과 풀이 순서가 똑같아요. 단 하나, <strong>양변에 음수를 곱하거나 나누면 부등호 방향이 바뀐다</strong>는 점만 조심하면 돼요!</p>

<div class="def"><strong class="label">개념</strong>
<p>부등식의 모든 항을 좌변으로 이항하여 정리했을 때,</p>
<div class="formula">$$ax+b\gt0,\quad ax+b\lt0,\quad ax+b\ge0,\quad ax+b\le0\qquad(a\ne0)$$</div>
<p>꼴이 되는 부등식을 <strong>일차부등식</strong>이라고 해요.</p>
<ul>
<li><strong>이항</strong>: 부등호의 한쪽에 있는 항을 <strong>부호를 바꾸어</strong> 다른 쪽으로 옮기는 것.</li>
<li>해를 수직선에 나타낼 때, 경계값을 <strong>포함하면 ● (색칠한 점)</strong>, <strong>포함하지 않으면 ○ (빈 점)</strong>으로 표시해요.</li>
</ul>
</div>

<h3>해를 수직선에 나타내기</h3>
<p>예를 들어 $x\lt3$ 의 해는 $3$ 보다 작은 모든 수이므로 $3$ 은 포함하지 않고(○) 왼쪽으로 화살표를 그려요. $x\ge-1$ 은 $-1$ 을 포함하고(●) 오른쪽으로 화살표를 그려요.</p>

<svg viewBox="0 0 300 70" width="300" style="max-width:100%;display:block;margin:6px auto" role="img" aria-label="수직선 위에 x가 3 미만인 범위를 나타낸 그림">
<line x1="10" y1="35" x2="290" y2="35" stroke="currentColor" stroke-width="1.5"/>
<polyline points="22,27 10,35 22,43" fill="none" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="1.2"><line x1="30" y1="31" x2="30" y2="39"/><line x1="70" y1="31" x2="70" y2="39"/><line x1="110" y1="31" x2="110" y2="39"/><line x1="150" y1="31" x2="150" y2="39"/><line x1="190" y1="31" x2="190" y2="39"/><line x1="230" y1="31" x2="230" y2="39"/><line x1="270" y1="31" x2="270" y2="39"/></g>
<g font-size="12" fill="currentColor" text-anchor="middle"><text x="30" y="56">-1</text><text x="70" y="56">0</text><text x="110" y="56">1</text><text x="150" y="56">2</text><text x="190" y="56">3</text><text x="230" y="56">4</text><text x="270" y="56">5</text></g>
<line x1="190" y1="35" x2="14" y2="35" stroke="#3b5bdb" stroke-width="4"/>
<circle cx="190" cy="35" r="5.5" fill="#fff" stroke="#3b5bdb" stroke-width="2.5"/>
<text x="190" y="16" font-size="13" fill="#3b5bdb" text-anchor="middle">x &lt; 3</text>
</svg>
<svg viewBox="0 0 300 70" width="300" style="max-width:100%;display:block;margin:6px auto" role="img" aria-label="수직선 위에 x가 -1 이상인 범위를 나타낸 그림">
<line x1="10" y1="35" x2="290" y2="35" stroke="currentColor" stroke-width="1.5"/>
<polyline points="278,27 290,35 278,43" fill="none" stroke="currentColor" stroke-width="2"/>
<g stroke="currentColor" stroke-width="1.2"><line x1="30" y1="31" x2="30" y2="39"/><line x1="70" y1="31" x2="70" y2="39"/><line x1="110" y1="31" x2="110" y2="39"/><line x1="150" y1="31" x2="150" y2="39"/><line x1="190" y1="31" x2="190" y2="39"/><line x1="230" y1="31" x2="230" y2="39"/><line x1="270" y1="31" x2="270" y2="39"/></g>
<g font-size="12" fill="currentColor" text-anchor="middle"><text x="30" y="56">-1</text><text x="70" y="56">0</text><text x="110" y="56">1</text><text x="150" y="56">2</text><text x="190" y="56">3</text><text x="230" y="56">4</text><text x="270" y="56">5</text></g>
<line x1="30" y1="35" x2="286" y2="35" stroke="#3b5bdb" stroke-width="4"/>
<circle cx="30" cy="35" r="5.5" fill="#3b5bdb" stroke="#3b5bdb" stroke-width="2.5"/>
<text x="30" y="16" font-size="13" fill="#3b5bdb" text-anchor="middle">x ≥ -1</text>
</svg>

<h3>일차부등식의 풀이 순서</h3>
<ol>
<li><strong>괄호</strong>가 있으면 분배법칙으로 푼다.</li>
<li><strong>계수가 분수·소수</strong>이면 양변에 적당한 수를 곱해 <strong>정수</strong>로 만든다. (모든 항에 곱하기!)</li>
<li>$x$ 항은 한쪽(좌변)으로, 상수항은 다른 쪽(우변)으로 <strong>이항</strong>하고 동류항을 정리해 $ax\gt b$ 꼴로 만든다.</li>
<li>양변을 $x$ 의 계수 $a$ 로 나눈다. <strong>$a$ 가 음수이면 부등호 방향을 바꾼다.</strong></li>
</ol>

<div class="why"><strong class="label">왜 이항할 때 부호가 바뀔까?</strong>
<p>$x+3\lt7$ 에서 양변에서 $3$ 을 빼면 $x\lt7-3$ 이에요. "$+3$ 이 사라지고 우변에 $-3$ 으로 나타난" 것이죠. 이항은 <strong>양변에 같은 수를 더하거나 빼는 것</strong>을 줄여서 부르는 말이라서 부등호 방향은 안 바뀌고 부호만 바뀌어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (기본 풀이)</strong>
<p class="exq">부등식 $3x-4\gt5$ 를 푸시오.</p>
<div class="exa">
<p>$-4$ 를 우변으로 이항하면 $3x\gt5+4$, 즉 $3x\gt9$</p>
<p>양변을 $3$ (양수)으로 나누면 $x\gt3$</p>
<p><strong>답: $x\gt3$</strong> (수직선에서 $3$ 은 ○, 오른쪽 방향)</p>
</div></div>

<div class="ex"><strong class="label">예시 2 (음수로 나눌 때)</strong>
<p class="exq">부등식 $-2x+7\ge15$ 를 푸시오.</p>
<div class="exa">
<p>$7$ 을 이항하면 $-2x\ge15-7$, 즉 $-2x\ge8$</p>
<p>양변을 $-2$ (음수)로 나누면 부등호 방향이 바뀌어 $x\le-4$</p>
<p>(검산: $x=-4$ 이면 $-2(-4)+7=15\ge15$ 참, $x=0$ 이면 $7\ge15$ 거짓이므로 $0$ 은 해가 아니에요.)</p>
<p><strong>답: $x\le-4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (양변에 $x$ 가 있을 때)</strong>
<p class="exq">부등식 $5x-3\le2x+9$ 를 푸시오.</p>
<div class="exa">
<p>$x$ 항은 좌변으로, 상수항은 우변으로 이항해요: $5x-2x\le9+3$</p>
<p>$3x\le12$ 이므로 $x\le4$</p>
<p><strong>답: $x\le4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (괄호가 있을 때)</strong>
<p class="exq">부등식 $2(x-3)\lt5x+3$ 을 푸시오.</p>
<div class="exa">
<p>괄호를 풀면 $2x-6\lt5x+3$</p>
<p>$2x-5x\lt3+6$ 이므로 $-3x\lt9$</p>
<p>양변을 $-3$ 으로 나누면 부등호 방향이 바뀌어 $x\gt-3$</p>
<p><strong>답: $x\gt-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (분수 계수)</strong>
<p class="exq">부등식 $\dfrac{x-2}{3}\ge\dfrac{x+1}{2}$ 을 푸시오.</p>
<div class="exa">
<p>분모 $3,\ 2$ 의 최소공배수 $6$ 을 양변에 곱해요. (모든 항에 곱하기!)</p>
<p>$2(x-2)\ge3(x+1)$, 괄호를 풀면 $2x-4\ge3x+3$</p>
<p>$2x-3x\ge3+4$ 이므로 $-x\ge7$</p>
<p>양변에 $-1$ 을 곱하면 부등호 방향이 바뀌어 $x\le-7$</p>
<p>(검산: $x=-7$ 이면 좌변 $\dfrac{-9}{3}=-3$, 우변 $\dfrac{-6}{2}=-3$ 으로 같으므로 $\ge$ 가 성립해요.)</p>
<p><strong>답: $x\le-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (소수 계수)</strong>
<p class="exq">부등식 $0.3x-0.5\gt0.1x+0.7$ 을 푸시오.</p>
<div class="exa">
<p>양변에 $10$ 을 곱해 소수를 없애요: $3x-5\gt x+7$</p>
<p>$3x-x\gt7+5$ 이므로 $2x\gt12$</p>
<p>$x\gt6$</p>
<p><strong>답: $x\gt6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (가장 큰 정수)</strong>
<p class="exq">부등식 $4x-7\lt2x+5$ 를 만족하는 가장 큰 정수 $x$ 를 구하시오.</p>
<div class="exa">
<p>$4x-2x\lt5+7$ 이므로 $2x\lt12$, 즉 $x\lt6$</p>
<p>$6$ 은 포함되지 않으므로 해 중 가장 큰 정수는 $5$ 예요.</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (해가 주어질 때 상수 구하기)</strong>
<p class="exq">일차부등식 $ax+1\lt7$ 의 해가 $x\gt-2$ 일 때, 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$ax\lt6$ 이에요. 해가 "$x\gt-2$" 로 부등호 방향이 <strong>바뀌었으니</strong> $a$ 는 음수예요.</p>
<p>$a$ 로 나누면 (음수) $x\gt\dfrac{6}{a}$, 이것이 $x\gt-2$ 와 같으므로 $\dfrac{6}{a}=-2$ → $a=-3$</p>
<p>(검산: $-3x+1\lt7$ → $-3x\lt6$ → $x\gt-2$ ✔)</p>
<p><strong>답: $a=-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (문자의 부호가 주어질 때)</strong>
<p class="exq">$a\lt0$ 일 때, 부등식 $ax\gt6$ 을 푸시오.</p>
<div class="exa">
<p>$a$ 는 음수이므로 양변을 $a$ 로 나누면 부등호 방향이 바뀌어요.</p>
<p>$x\lt\dfrac{6}{a}$</p>
<p><strong>답: $x\lt\dfrac{6}{a}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>음수로 나눌 때 부등호를 안 바꾸는</strong> 실수 ($-2x\ge8\ \to\ x\ge-4$ 처럼 쓰면 틀려요).</li>
<li>분수·소수를 정수로 만들 때 <strong>상수항에는 곱하지 않는</strong> 실수. 예를 들어 $\dfrac{x}{2}+1\gt3$ 의 양변에 $2$ 를 곱하면 $x+2\gt6$ 이에요. ($x+1\gt6$ 이 아니에요.)</li>
<li>괄호를 풀 때 뒤의 항에 부호를 빠뜨리는 실수. $-2(x-3)=-2x+6$ 이에요.</li>
<li>수직선에 나타낼 때 <strong>○와 ●를 헷갈리는</strong> 실수. $\le,\ \ge$ 이면 ●, $\lt,\ \gt$ 이면 ○ 예요.</li>
<li>이항하면서 부호를 안 바꾸는 실수.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>$x$ 의 계수가 음수가 되지 않게 이항하세요.</strong> $x$ 항이 있는 두 변 중 계수가 <strong>큰 쪽</strong>으로 $x$ 를 모으면, 마지막에 양수로 나누게 되어 부등호를 뒤집을 일이 없어요.</p>
<p>예: $5x-3\le2x+9$ 는 $5x$ 가 더 크니까 좌변으로 모아요 → $3x\le12$ → $x\le4$. 반대로 $-3x\le$ 로 모으면 방향을 뒤집어야 해서 실수하기 쉬워요.</p>
<p><strong>검산 습관</strong>: ① 경계값을 넣어서 (등호가 성립하는지) ② 해 안의 값 하나, 해 밖의 값 하나를 원래 식에 넣어 확인하면 방향 실수를 바로 잡을 수 있어요.</p>
<p>소수 계수는 $10,\ 100$ 을, 분수 계수는 <strong>분모의 최소공배수</strong>를 곱해요. 분수와 소수가 섞이면 소수를 먼저 정수로 바꾼 뒤 분수를 정리해요.</p>
`
      },

      /* ───────── 2. 일차부등식의 활용 ───────── */
      {
        title: '일차부등식의 활용',
        body: r`
<p class="lead-line">문장제는 "구하는 것을 $x$ 로 놓고 → 부등식을 세우고 → 풀고 → 문제의 조건에 맞는지 확인"하는 4단계로 풀어요. 방정식과 다른 점은 답이 <strong>범위</strong>라는 것, 그리고 마지막에 <strong>가장 큰/작은 정수</strong>를 고르는 경우가 많다는 점이에요.</p>

<div class="def"><strong class="label">개념 (풀이 4단계)</strong>
<ol>
<li><strong>미지수 정하기</strong>: 구하려는 것을 $x$ 로 놓는다. (단위도 함께 생각)</li>
<li><strong>부등식 세우기</strong>: 문장 속 "이상·이하·초과·미만·최대·최소·넘지 않는다"를 부등호로 바꾼다.</li>
<li><strong>풀기</strong>: 일차부등식의 풀이 순서대로 푼다.</li>
<li><strong>확인하기</strong>: 해가 문제의 조건(자연수, 정수, 개수 등)에 맞는지 살펴 답을 정한다.</li>
</ol>
<table>
<tr><th>표현</th><th>부등호</th></tr>
<tr><td>이상, 적어도, 최소 (넘거나 같다)</td><td>$\ge$</td></tr>
<tr><td>이하, 많아야, 최대, 넘지 않는다</td><td>$\le$</td></tr>
<tr><td>초과, 보다 크다, 넘는다</td><td>$\gt$</td></tr>
<tr><td>미만, 보다 작다</td><td>$\lt$</td></tr>
</table>
</div>

<div class="why"><strong class="label">"최대 개수"는 왜 내림, "최소 개수"는 왜 올림일까?</strong>
<p>해가 $x\le12.5$ 처럼 소수로 나오면, 물건 개수는 정수여야 하므로 조건을 만족하는 가장 큰 정수는 $12$ 예요. ($13$ 은 조건을 넘어요.) 반대로 $x\ge32.3$ 이면 만족하는 가장 작은 정수는 $33$ 이에요. 그래서 <strong>최댓값은 내림, 최솟값은 올림</strong>으로 정해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (살 수 있는 최대 개수)</strong>
<p class="exq">한 개에 $800$ 원인 과자를 $10000$ 원으로 최대 몇 개까지 살 수 있는지 구하시오.</p>
<div class="exa">
<p>과자를 $x$ 개 산다고 하면 $800x\le10000$</p>
<p>$x\le12.5$ 이므로 정수 $x$ 의 최댓값은 $12$ ($12$ 개를 사면 $9600$ 원)</p>
<p><strong>답: $12$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (평균 조건)</strong>
<p class="exq">시험 점수가 $78,\ 85,\ 90,\ 82$ 점일 때, 다섯 번째 시험까지의 평균이 $85$ 점 이상이 되려면 다섯 번째 시험에서 최소 몇 점을 받아야 하는지 구하시오.</p>
<div class="exa">
<p>앞의 네 점수의 합은 $78+85+90+82=335$</p>
<p>다섯 번째 점수를 $x$ 점이라 하면 $\dfrac{335+x}{5}\ge85$</p>
<p>양변에 $5$ 를 곱하면 $335+x\ge425$, 즉 $x\ge90$</p>
<p><strong>답: $90$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (도형)</strong>
<p class="exq">세로의 길이가 $7$ cm 인 직사각형의 둘레의 길이를 $40$ cm 이하로 하려고 한다. 가로의 길이는 최대 몇 cm 까지 가능한지 구하시오.</p>
<div class="exa">
<p>가로를 $x$ cm 라 하면 둘레는 $2(x+7)$ 이므로 $2(x+7)\le40$</p>
<p>$x+7\le20$ 이므로 $x\le13$</p>
<p><strong>답: $13$ cm</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (요금제 비교)</strong>
<p class="exq">A 요금제는 기본요금 $4000$ 원에 $1$ 분당 $100$ 원이고, B 요금제는 기본요금 없이 $1$ 분당 $150$ 원이다. A 요금제가 더 유리하려면 몇 분 초과로 사용해야 하는지 구하시오.</p>
<div class="exa">
<p>$x$ 분 사용한다고 하면 A 요금은 $4000+100x$, B 요금은 $150x$ 원이에요.</p>
<p>A 가 더 싸야 하므로 $4000+100x\lt150x$</p>
<p>$4000\lt50x$ 이므로 $x\gt80$</p>
<p>(검산: $80$ 분이면 A $=12000$, B $=12000$ 으로 같아요. $81$ 분이면 A $=12100$, B $=12150$ 으로 A 가 싸요.)</p>
<p><strong>답: $80$ 분 초과</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (거리·속력·시간)</strong>
<p class="exq">총 $12$ km 의 거리를 처음에는 시속 $3$ km 로 걷고, 나머지는 시속 $6$ km 로 뛰어서 가려고 한다. 전체 걸리는 시간을 $3$ 시간 이하로 하려면 걷는 거리는 최대 몇 km 인지 구하시오.</p>
<div class="exa">
<p>걷는 거리를 $x$ km 라 하면 뛰는 거리는 $(12-x)$ km 예요.</p>
<p>(시간) $=\dfrac{\text{거리}}{\text{속력}}$ 이므로 $\dfrac{x}{3}+\dfrac{12-x}{6}\le3$</p>
<p>양변에 $6$ 을 곱하면 $2x+12-x\le18$ → $x\le6$</p>
<p>(검산: $x=6$ 이면 $\dfrac{6}{3}+\dfrac{6}{6}=3$ 시간.)</p>
<p><strong>답: $6$ km</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (정가와 할인율)</strong>
<p class="exq">원가가 $8000$ 원인 물건에 $25\%$ 의 이익을 붙여 정가를 정했다. 이 물건을 정가에서 $x\%$ 할인하여 팔 때, 원가 이상으로 팔려면 $x$ 의 최댓값을 구하시오.</p>
<div class="exa">
<p>정가는 $8000\times1.25=10000$ (원)</p>
<p>$x\%$ 할인한 판매 가격은 $10000\left(1-\dfrac{x}{100}\right)$ 이에요.</p>
<p>원가 이상이어야 하므로 $10000\left(1-\dfrac{x}{100}\right)\ge8000$</p>
<p>$10000-100x\ge8000$ → $100x\le2000$ → $x\le20$</p>
<p><strong>답: $20$</strong> (최대 $20\%$ 까지 할인)</p>
</div></div>

<div class="ex"><strong class="label">예시 7 (두 가게 비교)</strong>
<p class="exq">A 가게에서는 어떤 물건이 한 개에 $1200$ 원이고, B 가게에서는 한 개에 $1000$ 원이지만 배송비 $3000$ 원이 따로 든다. 몇 개 이상 살 때 B 가게가 더 싼지 구하시오.</p>
<div class="exa">
<p>$x$ 개를 산다고 하면 A 는 $1200x$ 원, B 는 $1000x+3000$ 원이에요.</p>
<p>B 가 더 싸야 하므로 $1000x+3000\lt1200x$ → $3000\lt200x$ → $x\gt15$</p>
<p>$x=15$ 이면 둘 다 $18000$ 원으로 같으므로 B 가 더 싼 것은 $16$ 개부터예요.</p>
<p><strong>답: $16$ 개 이상</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (연속하는 수)</strong>
<p class="exq">연속하는 세 자연수의 합이 $100$ 이상일 때, 가장 작은 자연수의 최솟값을 구하시오.</p>
<div class="exa">
<p>세 수를 $x,\ x+1,\ x+2$ 라 하면 $x+(x+1)+(x+2)\ge100$</p>
<p>$3x+3\ge100$ → $3x\ge97$ → $x\ge32.33\cdots$</p>
<p>$x$ 는 자연수이므로 최솟값은 $33$ (세 수 $33,\ 34,\ 35$ 의 합 $=102$)</p>
<p><strong>답: $33$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>단위를 맞추지 않는</strong> 실수. 속력(km/시)과 시간(분)이 섞이면 시간으로 통일해요. $30$ 분 $=\dfrac{1}{2}$ 시간.</li>
<li>해가 소수일 때 <strong>반올림</strong>하는 실수. 최대 개수는 내림, 최소 개수는 올림이에요.</li>
<li>"이상/이하"와 "초과/미만"을 구분하지 않고 등호를 붙이는 실수. (예시 4 에서 $80$ 분은 요금이 같으니 "초과"예요.)</li>
<li>구한 값이 문제의 조건(자연수, 홀수 등)에 맞는지 마지막 확인을 빠뜨리는 실수.</li>
<li>$x$ 가 무엇을 뜻하는지 정의하지 않고 식을 세우는 실수. "$x$ 는 ○○의 개수/길이"처럼 적어 두면 단위 실수를 막을 수 있어요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>"적어도·많아야" 해석</strong>: "적어도 $\bigcirc$" = $\bigcirc$ 이상, "많아야 $\bigcirc$" = $\bigcirc$ 이하예요.</p>
<p>가격 비교 문제는 항상 <strong>"$A$ 의 비용 $\lt$ $B$ 의 비용"</strong> 꼴로 세우고, 두 식을 같게 만드는 값(경계)을 먼저 구한 뒤 "그 값을 포함하는지"를 따져요. 경계에서 두 비용이 같으면 "더 싸다"가 아니니까 <strong>포함하지 않아요</strong>.</p>
<p>식을 세우기 어려우면 <strong>작은 숫자로 먼저 계산</strong>해 보세요. "$1$ 개 사면?", "$2$ 개 사면?" 으로 식의 모양을 잡을 수 있어요.</p>
<p>속력 문제는 표로 정리해요.</p>
<table>
<tr><th></th><th>거리</th><th>속력</th><th>시간</th></tr>
<tr><td>걷기</td><td>$x$</td><td>$3$</td><td>$\dfrac{x}{3}$</td></tr>
<tr><td>뛰기</td><td>$12-x$</td><td>$6$</td><td>$\dfrac{12-x}{6}$</td></tr>
</table>
`
      },

      /* ───────── 3 (extra). 유형 총정리 ───────── */
      {
        title: '일차부등식 유형 총정리 (해의 조건·정수 개수)',
        body: r`
<p class="lead-line">시험에는 "해가 주어졌을 때 상수 구하기", "만족하는 정수의 개수가 주어졌을 때 범위 구하기" 같은 <strong>거꾸로 푸는 문제</strong>가 많이 나와요. 핵심은 <strong>해를 직접 풀어서 수직선에 그려 보는 것</strong>이에요.</p>

<div class="def"><strong class="label">유형 정리</strong>
<ul>
<li><strong>해가 주어진 경우</strong>: 주어진 부등식을 풀어서 얻은 해와 비교하여 상수를 구한다. (음수로 나누면 방향이 바뀌는 것에 주의)</li>
<li><strong>정수 해의 개수가 주어진 경우</strong>: 수직선에 해를 나타내고, 정수가 정확히 몇 개 들어가는지 보고 경계값의 범위를 정한다. 경계값을 <strong>포함하는지</strong>가 핵심!</li>
<li><strong>문자 계수</strong>: $ax\gt b$ 에서 $a$ 의 부호에 따라 해의 방향이 달라진다.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (해가 주어진 경우)</strong>
<p class="exq">부등식 $3x-2\lt x+a$ 의 해가 $x\lt4$ 일 때, 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>$3x-x\lt a+2$ → $2x\lt a+2$ → $x\lt\dfrac{a+2}{2}$</p>
<p>이것이 $x\lt4$ 와 같으므로 $\dfrac{a+2}{2}=4$ → $a+2=8$ → $a=6$</p>
<p><strong>답: $a=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (해의 방향이 반대인 경우)</strong>
<p class="exq">부등식 $ax\gt3$ 의 해가 $x\lt-1$ 일 때, 상수 $a$ 의 값을 구하시오.</p>
<div class="exa">
<p>해의 부등호가 $\gt$ 에서 $\lt$ 로 바뀌었으므로 $a\lt0$ 이에요.</p>
<p>$a$ 로 나누면 $x\lt\dfrac{3}{a}$ 이고, 이것이 $x\lt-1$ 과 같으므로 $\dfrac{3}{a}=-1$ → $a=-3$</p>
<p><strong>답: $a=-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (자연수 해의 개수)</strong>
<p class="exq">부등식 $3x-5\le10$ 을 만족하는 자연수 $x$ 의 개수를 구하시오.</p>
<div class="exa">
<p>$3x\le15$ → $x\le5$</p>
<p>자연수는 $1,\ 2,\ 3,\ 4,\ 5$ 로 $5$ 개예요.</p>
<p><strong>답: $5$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (개수가 주어진 경우)</strong>
<p class="exq">부등식 $2x-1\le c$ 를 만족하는 자연수 $x$ 가 정확히 $3$ 개일 때, 상수 $c$ 의 값의 범위를 구하시오.</p>
<div class="exa">
<p>$2x\le c+1$ → $x\le\dfrac{c+1}{2}$</p>
<p>자연수가 $1,\ 2,\ 3$ 의 $3$ 개이려면 $3\le\dfrac{c+1}{2}\lt4$ (3 은 포함, 4 는 포함하지 않음)</p>
<p>각 변에 $2$ 를 곱하면 $6\le c+1\lt8$, 각 변에서 $1$ 을 빼면 $5\le c\lt7$</p>
<p>(검산: $c=5$ 이면 $2x-1\le5$ → $x\le3$ 으로 정확히 $3$ 개. $c=7$ 이면 $x\le4$ 로 $4$ 개가 되므로 $7$ 은 안 돼요.)</p>
<p><strong>답: $5\le c\lt7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (가장 작은 정수)</strong>
<p class="exq">부등식 $5-3x\lt2x-10$ 을 만족하는 가장 작은 정수 $x$ 를 구하시오.</p>
<div class="exa">
<p>$5+10\lt2x+3x$ → $15\lt5x$ → $x\gt3$</p>
<p>$3$ 은 포함하지 않으므로 가장 작은 정수는 $4$ 예요.</p>
<p>(검산: $x=4$ 이면 $5-12=-7\lt8-10=-2$ 참, $x=3$ 이면 $-4\lt-4$ 거짓.)</p>
<p><strong>답: $4$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>경계값 포함 여부를 따지지 않고 $c$ 의 범위에 등호를 모두 붙이는 실수. 반드시 경계값을 직접 대입해 정수의 개수를 확인하세요.</li>
<li>해의 방향이 바뀌어 있는데도 $a$ 를 양수로 계산하는 실수. 방향이 바뀌었다 = 음수로 나눴다는 뜻이에요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>개수 문제는 "마지막 정수"와 "그 다음 정수"를 비교하세요.</strong> 마지막 정수는 포함되고, 그다음 정수는 포함되면 안 되니까 경계값이 그 둘 사이에 있어요. ($3\le\text{경계}\lt4$)</p>
<p>$ax\gt b$ 의 해가 주어졌을 때는 <strong>해의 부등호 방향이 같은지 반대인지</strong> 먼저 보세요. 반대이면 $a\lt0$, 같으면 $a\gt0$ 이에요.</p>
`
      }
    ],
    examples: [
      {
        q: r`부등식 $\dfrac{2x-1}{3}-\dfrac{x+2}{2}\le1$ 을 푸시오.`,
        a: r`<p>분모 $3,\ 2$ 의 최소공배수 $6$ 을 양변에 곱해요.</p>
<p>$2(2x-1)-3(x+2)\le6$</p>
<p>$4x-2-3x-6\le6$ → $x-8\le6$ → $x\le14$</p>
<p>(검산: $x=14$ 이면 $\dfrac{27}{3}-\dfrac{16}{2}=9-8=1$ 로 등호 성립)</p>
<p><strong>답: $x\le14$</strong></p>`
      },
      {
        q: r`$-3\lt x\le2$ 일 때, $4-2x$ 의 값의 범위를 구하시오.`,
        a: r`<p>각 변에 $-2$ 를 곱하면 방향이 반대로 바뀌어 $6\gt-2x\ge-4$, 즉 $-4\le-2x\lt6$</p>
<p>각 변에 $4$ 를 더하면 $0\le4-2x\lt10$</p>
<p><strong>답: $0\le4-2x\lt10$</strong></p>`
      },
      {
        q: r`부등식 $0.4x-0.7\gt0.1x+0.8$ 을 푸시오.`,
        a: r`<p>양변에 $10$ 을 곱하면 $4x-7\gt x+8$</p>
<p>$3x\gt15$ → $x\gt5$</p>
<p><strong>답: $x\gt5$</strong></p>`
      },
      {
        q: r`현재 통장에 $12000$ 원이 있고, 매주 $1500$ 원씩 저금한다. 통장의 금액이 $30000$ 원을 넘으려면 최소 몇 주가 걸리는지 구하시오.`,
        a: r`<p>$x$ 주 후의 금액은 $12000+1500x$ 원이에요. $12000+1500x\gt30000$</p>
<p>$1500x\gt18000$ → $x\gt12$</p>
<p>$12$ 주 후에는 정확히 $30000$ 원으로 "넘지" 않으므로 $13$ 주가 필요해요.</p>
<p><strong>답: $13$ 주</strong></p>`
      },
      {
        q: r`부등식 $4x+3\le7x-6$ 의 해를 구하고, 이를 만족하는 가장 작은 정수를 구하시오.`,
        a: r`<p>$3+6\le7x-4x$ → $9\le3x$ → $x\ge3$</p>
<p>가장 작은 정수는 $3$ 이에요. (검산: $x=3$ 이면 $15\le15$ 참)</p>
<p><strong>답: $x\ge3$, 가장 작은 정수 $3$</strong></p>`
      },
      {
        q: r`$a\lt b$ 일 때, 다음 중 항상 옳은 것을 고르시오.<br>① $-2a\lt-2b$ ② $a-5\gt b-5$ ③ $\dfrac{a}{4}+1\lt\dfrac{b}{4}+1$ ④ $3-a\lt3-b$`,
        a: r`<p>① $-2$ 를 곱하면 방향이 바뀌어 $-2a\gt-2b$ ✘</p>
<p>② $-5$ 를 해도 방향 그대로이므로 $a-5\lt b-5$ ✘</p>
<p>③ $4$ 로 나누고 $1$ 을 더해도 방향 그대로 → $\dfrac{a}{4}+1\lt\dfrac{b}{4}+1$ ✔</p>
<p>④ $-a\gt-b$ 이므로 $3-a\gt3-b$ ✘</p>
<p><strong>답: ③</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'system', no: 4, part: '문자와 식', title: '연립일차방정식',
    summary: '미지수가 2개인 일차방정식, 가감법·대입법, 복잡한 연립방정식, 해의 개수, 연립방정식의 활용',
    sections: [
      /* ───────── 0. 미지수가 2개인 일차방정식과 그 해 ───────── */
      {
        title: '미지수가 2개인 일차방정식과 그 해',
        body: r`
<p class="lead-line">미지수가 $x,\ y$ 두 개이면 답도 <strong>짝(순서쌍)</strong>으로 나와요. 한 방정식만으로는 해가 무수히 많아서, 식이 하나 더 필요해요. 그것이 연립방정식이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>미지수가 2개인 일차방정식</strong>: 모든 항을 좌변으로 옮겨 정리했을 때 $ax+by+c=0$ ($a\ne0,\ b\ne0$) 꼴이 되는 방정식.</li>
<li><strong>해(근)</strong>: 방정식을 참이 되게 하는 $x,\ y$ 의 값의 쌍 $(x,\ y)$. 예를 들어 $x+y=5$ 의 해는 $(1,\ 4),\ (2,\ 3),\ (0,\ 5),\ \cdots$ 로 무수히 많아요.</li>
<li><strong>방정식을 푼다</strong>: 해를 모두 구하는 것.</li>
</ul>
<p>$x,\ y$ 의 계수가 <strong>둘 다 $0$ 이 아니어야</strong> 미지수가 2개인 방정식이에요. 예를 들어 $(k-2)x+3y=5$ 가 미지수 2개인 일차방정식이 되려면 $k-2\ne0$, 즉 $k\ne2$ 이어야 해요.</p>
</div>

<div class="formula">
$$ax+by=c \ \Longleftrightarrow\ y=-\frac{a}{b}x+\frac{c}{b}\quad(b\ne0)$$
</div>
<p>$y$ 에 대해 풀면 $x$ 의 값을 바꿔 가며 $y$ 를 바로 계산할 수 있어서 해를 찾기가 쉬워져요.</p>

<div class="why"><strong class="label">왜 해가 무수히 많을까?</strong>
<p>$x+y=5$ 에서 $x$ 를 마음대로 정하면 $y=5-x$ 로 $y$ 가 하나씩 정해져요. 필요한 조건은 하나인데 미지수는 둘이라서, "미지수 개수 $-$ 식의 개수" 만큼 자유롭게 고를 수 있어요. 그래서 식이 <strong>두 개</strong> 있어야 $x,\ y$ 가 하나로 정해져요.</p>
</div>

<h3>해인지 확인하기</h3>
<div class="ex"><strong class="label">예시 1 (순서쌍이 해인지 판별)</strong>
<p class="exq">일차방정식 $2x+3y=12$ 의 해인 것을 모두 고르시오.<br>① $(3,\ 2)$ &nbsp; ② $(1,\ 4)$ &nbsp; ③ $(-3,\ 6)$</p>
<div class="exa">
<p>각 순서쌍을 $x,\ y$ 에 대입해서 좌변이 $12$ 가 되는지 봐요.</p>
<p>① $2\times3+3\times2=6+6=12$ → 해예요.</p>
<p>② $2\times1+3\times4=2+12=14\ne12$ → 해가 아니에요.</p>
<p>③ $2\times(-3)+3\times6=-6+18=12$ → 해예요.</p>
<p><strong>답: ①, ③</strong></p>
</div></div>

<h3>자연수·정수 조건이 붙은 해 구하기</h3>
<div class="ex"><strong class="label">예시 2 (자연수 해)</strong>
<p class="exq">$x,\ y$ 가 자연수일 때, 일차방정식 $x+2y=7$ 의 해를 모두 구하시오.</p>
<div class="exa">
<p>$x=7-2y$ 로 고쳐서 $y=1,\ 2,\ 3,\ \cdots$ 를 차례로 넣어 봐요.</p>
<p>$y=1$ 이면 $x=5$, $y=2$ 이면 $x=3$, $y=3$ 이면 $x=1$, $y=4$ 이면 $x=-1$ (자연수가 아니므로 중단)</p>
<p><strong>답: $(5,\ 1),\ (3,\ 2),\ (1,\ 3)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 ($x+y$ 가 가장 큰 것)</strong>
<p class="exq">$x,\ y$ 가 자연수일 때, $2x+3y=18$ 의 해 $(x,\ y)$ 중에서 $x+y$ 의 값이 가장 큰 것의 $x+y$ 의 값을 구하시오.</p>
<div class="exa">
<p>$2x=18-3y$ 에서 $x$ 가 자연수가 되려면 $18-3y$ 가 $2$ 의 배수이면서 $0$ 보다 커야 해요. $3y$ 가 짝수여야 하니 $y$ 는 짝수예요.</p>
<p>$y=2$ → $x=6$, $x+y=8$</p>
<p>$y=4$ → $x=3$, $x+y=7$</p>
<p>$y=6$ → $x=0$ (자연수 아님)</p>
<p><strong>답: $8$</strong></p>
</div></div>

<h3>해를 이용해 상수·미지수 구하기</h3>
<div class="ex"><strong class="label">예시 4 (해에서 미지수 구하기)</strong>
<p class="exq">일차방정식 $3x+4y=14$ 의 해가 $(2,\ k)$ 일 때, $k$ 의 값을 구하시오. 또, $x$ 와 $y$ 의 값이 같은 해를 구하시오.</p>
<div class="exa">
<p>$x=2,\ y=k$ 를 대입하면 $3\times2+4k=14$ → $4k=8$ → $k=2$</p>
<p>$x=y$ 이면 $3x+4x=14$ → $7x=14$ → $x=2$ 이므로 해는 $(2,\ 2)$</p>
<p><strong>답: $k=2$, 해는 $(2,\ 2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (두 해가 주어질 때 상수 구하기)</strong>
<p class="exq">일차방정식 $ax+by=7$ 의 해가 $(1,\ 2)$ 와 $(3,\ -1)$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.</p>
<div class="exa">
<p>두 해를 각각 대입하면 $a$, $b$ 에 대한 연립방정식이 돼요.</p>
<p>$(1,\ 2)$: $a+2b=7$ &nbsp;······ ①</p>
<p>$(3,\ -1)$: $3a-b=7$ &nbsp;······ ②</p>
<p>②에서 $b=3a-7$ 을 ①에 대입하면 $a+2(3a-7)=7$ → $7a=21$ → $a=3$, $b=2$</p>
<p>확인: $3\times1+2\times2=7$, $3\times3+2\times(-1)=7$ 둘 다 맞아요.</p>
<p><strong>답: $a=3,\ b=2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>해는 반드시 <strong>$(x,\ y)$ 순서</strong>로 써요. $(2,\ 3)$ 과 $(3,\ 2)$ 는 서로 다른 해예요.</li>
<li>순서쌍을 대입할 때 음수는 괄호를 꼭 써요. $2\times(-3)$ 을 $2\times-3$ 으로 쓰면 부호 실수가 생겨요.</li>
<li>"자연수"는 $1$ 이상의 정수예요. $0$ 이나 음수가 나오면 해가 아니에요.</li>
<li>$(k-2)x+3y=5$ 에서 계수 $k-2=0$ 이면 미지수가 $y$ 하나뿐이라 조건에서 제외해요.</li>
</ul>
</div>`,
        tip: r`
<p>자연수 해는 <strong>계수가 큰 문자의 값을 작은 수부터 대입</strong>하면 빨리 끝나요. $x$ 가 $1,\ 2,\ 3,\ \cdots$ 일 때 $y$ 가 자연수인지 보고, $y$ 가 $1$ 보다 작아지면 멈춰요.</p>
<p>해를 찾기 전에 먼저 <strong>$y=\cdots$ 꼴로 정리</strong>해 두면 대입 한 번에 값이 나와서 계산 실수가 줄어요.</p>
<p>상수를 구하는 문제는 <strong>"해를 대입한다"</strong> 가 전부예요. 해가 두 개 주어지면 두 식을 만들어 연립방정식으로 풀어요.</p>`
      },

      /* ───────── 1. 연립방정식의 풀이 ───────── */
      {
        title: '연립방정식의 풀이 (가감법·대입법)',
        body: r`
<p class="lead-line">연립방정식은 미지수 하나를 <strong>없애서</strong> 일차방정식 하나로 만드는 것이 핵심이에요. 없애는 방법이 두 가지 있어요. 더하고 빼서 없애는 <strong>가감법</strong>, 한 식을 다른 식에 넣어서 없애는 <strong>대입법</strong>이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>연립방정식</strong>: 두 개 이상의 방정식을 묶어 놓은 것. $\begin{cases}x+y=7\\x-y=1\end{cases}$</li>
<li><strong>연립방정식의 해</strong>: 두 방정식을 <strong>동시에</strong> 참이 되게 하는 $x,\ y$ 의 값.</li>
<li><strong>가감법</strong>: 한 문자의 계수의 절댓값을 같게 만든 뒤 두 식을 더하거나 빼서 그 문자를 없애는 방법.</li>
<li><strong>대입법</strong>: 한 방정식을 $x=\cdots$ 또는 $y=\cdots$ 꼴로 고쳐 다른 방정식에 대입해 한 문자를 없애는 방법.</li>
</ul>
</div>

<div class="formula">
$$\text{가감법: 계수를 맞춘다}\ \to\ \text{더하거나 뺀다}\ \to\ \text{한 문자의 값}\ \to\ \text{대입해서 나머지}$$
</div>

<div class="why"><strong class="label">왜 더하고 빼도 될까?</strong>
<p>두 식 $A=B$, $C=D$ 가 모두 참이면 양변을 각각 더한 $A+C=B+D$ 도 참이에요. 같은 크기를 양쪽에 똑같이 더한 것이기 때문이에요. 이때 $y$ 의 계수가 서로 반대 부호가 되도록 맞춰 놓으면 더하는 순간 $y$ 가 사라져요.</p>
</div>

<h3>가감법</h3>
<div class="ex"><strong class="label">예시 1 (바로 더하기)</strong>
<p class="exq">연립방정식 $\begin{cases}x+y=7\\x-y=1\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>$y$ 의 계수가 $+1$, $-1$ 로 반대이므로 두 식을 그대로 더해요.</p>
<p>$2x=8$ → $x=4$</p>
<p>$x+y=7$ 에 $x=4$ 를 대입하면 $y=3$</p>
<p><strong>답: $x=4,\ y=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (계수를 맞춰서 더하기)</strong>
<p class="exq">연립방정식 $\begin{cases}2x+3y=12&\cdots①\\3x-2y=5&\cdots②\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>$y$ 를 없애려고 해요. $3$ 과 $2$ 의 최소공배수 $6$ 으로 계수를 맞춰요. ①$\times2$, ②$\times3$:</p>
<p>$4x+6y=24$, &nbsp; $9x-6y=15$</p>
<p>더하면 $13x=39$ → $x=3$</p>
<p>①에 대입: $2\times3+3y=12$ → $3y=6$ → $y=2$</p>
<p>검산: ②에 대입하면 $3\times3-2\times2=9-4=5$ ✓</p>
<p><strong>답: $x=3,\ y=2$</strong></p>
</div></div>

<h3>대입법</h3>
<div class="ex"><strong class="label">예시 3 ($y=\cdots$ 꼴이 이미 있을 때)</strong>
<p class="exq">연립방정식 $\begin{cases}y=2x-1\\3x+2y=12\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>$y$ 가 이미 $2x-1$ 로 정리돼 있으니 둘째 식의 $y$ 에 통째로 넣어요. (괄호 필수!)</p>
<p>$3x+2(2x-1)=12$ → $3x+4x-2=12$ → $7x=14$ → $x=2$</p>
<p>$y=2\times2-1=3$</p>
<p>검산: $3\times2+2\times3=12$ ✓</p>
<p><strong>답: $x=2,\ y=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (대입법이 편한 경우)</strong>
<p class="exq">연립방정식 $\begin{cases}x=y+4\\2x-3y=5\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>둘째 식의 $x$ 에 $y+4$ 를 대입해요.</p>
<p>$2(y+4)-3y=5$ → $2y+8-3y=5$ → $-y=-3$ → $y=3$</p>
<p>$x=3+4=7$</p>
<p>검산: $2\times7-3\times3=14-9=5$ ✓</p>
<p><strong>답: $x=7,\ y=3$</strong></p>
</div></div>

<h3>해가 주어진 연립방정식</h3>
<div class="ex"><strong class="label">예시 5 (해로 식의 값 구하기)</strong>
<p class="exq">연립방정식 $\begin{cases}x+2y=8\\3x-y=3\end{cases}$ 의 해가 $x=a,\ y=b$ 일 때, $ab$ 와 $a+b$ 의 값을 구하시오.</p>
<div class="exa">
<p>둘째 식 $\times2$: $6x-2y=6$ 을 첫째 식과 더하면 $7x=14$ → $x=2$, $y=3$ ($2+6=8$ ✓)</p>
<p>그러므로 $a=2,\ b=3$ 이고 $ab=6$, $a+b=5$</p>
<p><strong>답: $ab=6,\ a+b=5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (해를 대입해서 상수 구하기)</strong>
<p class="exq">연립방정식 $\begin{cases}ax+3y=7\\4x-by=10\end{cases}$ 의 해가 $x=2,\ y=1$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x=2,\ y=1$ 을 각 식에 대입해요.</p>
<p>첫째 식: $2a+3=7$ → $a=2$</p>
<p>둘째 식: $8-b=10$ → $b=-2$</p>
<p><strong>답: $a=2,\ b=-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (두 연립방정식의 해가 같을 때)</strong>
<p class="exq">두 연립방정식 $\begin{cases}x+y=5\\2x-y=1\end{cases}$, $\begin{cases}kx-y=1\\x+ly=11\end{cases}$ 의 해가 서로 같을 때, 상수 $k,\ l$ 의 값을 구하시오.</p>
<div class="exa">
<p>$k,\ l$ 이 없는 식끼리 먼저 풀어요. 두 식을 더하면 $3x=6$ → $x=2$, $y=3$</p>
<p>이 해를 나머지 식에 대입해요. $kx-y=1$ → $2k-3=1$ → $k=2$</p>
<p>$x+ly=11$ → $2+3l=11$ → $l=3$</p>
<p><strong>답: $k=2,\ l=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (해가 일차방정식의 해이기도 할 때)</strong>
<p class="exq">연립방정식 $\begin{cases}x+y=4\\x-y=2\end{cases}$ 의 해가 일차방정식 $kx-2y=7$ 의 해이기도 할 때, 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>먼저 연립방정식을 풀면 $x=3,\ y=1$ 이에요.</p>
<p>$kx-2y=7$ 에 대입: $3k-2=7$ → $k=3$</p>
<p><strong>답: $k=3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>식을 뺄 때 <strong>두 번째 식의 모든 항의 부호</strong>를 바꿔야 해요. $2x+3y=7$ 에서 $x+3y=4$ 를 빼면 $x=3$ (뒤의 $3y$ 도 부호가 바뀌어 사라져요).</li>
<li>식에 수를 곱할 때 <strong>우변도 같이</strong> 곱해요. $3x-2y=5$ 에 $3$ 을 곱하면 $9x-6y=15$.</li>
<li>대입할 때 식에 괄호를 안 쓰면 안 돼요. $3x+2y$ 에 $y=2x-1$ 을 넣으면 $3x+2(2x-1)$ 이에요.</li>
<li>$x$ 값만 구하고 끝내지 마세요. $y$ 도 반드시 구해서 $x=\cdots,\ y=\cdots$ 로 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>어떤 방법을 쓸까?</strong></p>
<table>
<tr><th>식의 모양</th><th>추천</th></tr>
<tr><td>$y=\cdots$ 또는 $x=\cdots$ 꼴이 이미 있다</td><td>대입법</td></tr>
<tr><td>어떤 문자의 계수가 $1$ 또는 $-1$ 이다</td><td>대입법 (쉽게 정리됨)</td></tr>
<tr><td>둘 다 $ax+by=c$ 꼴이다</td><td>가감법</td></tr>
</table>
<p>계수를 맞출 때는 <strong>더 쉬운 문자</strong>를 없애요. 계수가 $2,\ 4$ 처럼 약수 관계인 쪽은 한 식에만 곱해도 돼요.</p>
<p><strong>검산</strong>은 처음 식 <strong>둘 다</strong>에 해를 대입하는 거예요. 한 식만 확인하면 가감법에서 생긴 실수를 놓칠 수 있어요.</p>`
      },

      /* ───────── 2. 복잡한 연립방정식 · 해의 개수 ───────── */
      {
        title: '복잡한 연립방정식과 해의 개수',
        body: r`
<p class="lead-line">괄호·분수·소수가 있으면 <strong>먼저 간단한 $ax+by=c$ 꼴로 정리</strong>하고, 그 다음 가감법·대입법을 써요. 정리하는 순서만 외우면 어떤 연립방정식도 풀 수 있어요.</p>

<div class="def"><strong class="label">정리 순서</strong>
<ol>
<li><strong>괄호</strong>가 있으면 분배법칙으로 풀어요.</li>
<li><strong>분수</strong>가 있으면 분모들의 최소공배수를 양변에 곱해 정수로 바꿔요.</li>
<li><strong>소수</strong>가 있으면 양변에 $10,\ 100,\ \cdots$ 을 곱해 정수로 바꿔요.</li>
<li>$ax+by=c$ 꼴로 정리한 뒤 가감법 또는 대입법으로 풀어요.</li>
</ol>
<p>그 밖에 알아둘 꼴 두 가지가 있어요.</p>
<ul>
<li><strong>비례식</strong> $x:y=m:n$ 은 <strong>(안쪽 곱) = (바깥쪽 곱)</strong> 이므로 $nx=my$ 로 바꿔요.</li>
<li><strong>$A=B=C$</strong> 꼴은 $\begin{cases}A=B\\B=C\end{cases}$ 처럼 두 개의 방정식으로 나눠서 풀어요. (세 가지 중 두 쌍을 고르면 되고, 가장 간단한 쌍을 고르세요.)</li>
</ul>
</div>

<div class="why"><strong class="label">왜 최소공배수를 곱할까?</strong>
<p>양변에 같은 수를 곱해도 방정식의 해는 변하지 않아요. 분모의 최소공배수를 곱하면 모든 분모가 약분되어 사라져서 정수 계수의 식이 돼요. 소수는 $0.3=\frac{3}{10}$ 이므로 $10$ 을 곱하는 것이 분모의 최소공배수를 곱하는 것과 같아요.</p>
</div>

<h3>괄호·분수·소수</h3>
<div class="ex"><strong class="label">예시 1 (괄호가 있는 연립방정식)</strong>
<p class="exq">연립방정식 $\begin{cases}2(x+1)-y=3\\x-3(y-1)=-4\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>괄호를 풀어 정리해요.</p>
<p>첫째 식: $2x+2-y=3$ → $2x-y=1$ &nbsp;······ ①</p>
<p>둘째 식: $x-3y+3=-4$ → $x-3y=-7$ &nbsp;······ ②</p>
<p>①에서 $y=2x-1$ 을 ②에 대입하면 $x-3(2x-1)=-7$ → $-5x+3=-7$ → $x=2$, $y=3$</p>
<p>검산: $2\times3-3=3$ ✓, $2-3\times2=-4$ ✓</p>
<p><strong>답: $x=2,\ y=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (분수가 있는 연립방정식)</strong>
<p class="exq">연립방정식 $\begin{cases}\dfrac{x}{2}+\dfrac{y}{3}=2\\[6pt]\dfrac{x}{4}-\dfrac{y}{6}=0\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>첫째 식에 $2,\ 3$ 의 최소공배수 $6$ 을 곱하면 $3x+2y=12$ &nbsp;······ ①</p>
<p>둘째 식에 $4,\ 6$ 의 최소공배수 $12$ 를 곱하면 $3x-2y=0$ &nbsp;······ ②</p>
<p>①+②: $6x=12$ → $x=2$, ①에 대입하면 $6+2y=12$ → $y=3$</p>
<p><strong>답: $x=2,\ y=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (소수가 있는 연립방정식)</strong>
<p class="exq">연립방정식 $\begin{cases}0.3x+0.2y=1.2\\0.1x-0.4y=-1\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>두 식에 모두 $10$ 을 곱하면 $3x+2y=12$, $x-4y=-10$ 이에요.</p>
<p>둘째 식에서 $x=4y-10$, 첫째 식에 대입: $3(4y-10)+2y=12$ → $14y=42$ → $y=3$, $x=2$</p>
<p>검산: $0.3\times2+0.2\times3=0.6+0.6=1.2$ ✓</p>
<p><strong>답: $x=2,\ y=3$</strong></p>
</div></div>

<h3>비례식과 $A=B=C$</h3>
<div class="ex"><strong class="label">예시 4 (비례식)</strong>
<p class="exq">연립방정식 $\begin{cases}x:y=2:3\\x+y=10\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>비례식에서 (안쪽 곱) = (바깥쪽 곱) 이므로 $3x=2y$ 예요. 그래서 $y=\dfrac{3}{2}x$ 이에요.</p>
<p>$x+y=10$ 에 대입하면 $x+\dfrac32x=10$ → $\dfrac52x=10$ → $x=4$, $y=6$</p>
<p>검산: $4:6=2:3$ ✓</p>
<p><strong>답: $x=4,\ y=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 ($A=B=C$ 꼴)</strong>
<p class="exq">방정식 $3x-y=x+y-2=3$ 을 푸시오.</p>
<div class="exa">
<p>가장 간단한 두 식을 골라요. 셋째 값이 숫자 $3$ 이므로 각 식을 $3$ 과 짝지어요.</p>
<p>$\begin{cases}3x-y=3\\x+y-2=3\end{cases}$ → $\begin{cases}3x-y=3\\x+y=5\end{cases}$</p>
<p>더하면 $4x=8$ → $x=2$, $y=3$</p>
<p>검산: 처음 두 식도 같은지 보면 $3\times2-3=3$, $2+3-2=3$ ✓</p>
<p><strong>답: $x=2,\ y=3$</strong></p>
</div></div>

<h3>해의 개수</h3>
<div class="def"><strong class="label">해의 개수 판별</strong>
<p>연립방정식 $\begin{cases}ax+by=c\\a'x+b'y=c'\end{cases}$ 에서 계수를 비교해요. (단, $a',\ b',\ c'$ 는 $0$ 이 아님)</p>
<table>
<tr><th>조건</th><th>해의 개수</th></tr>
<tr><td>$\dfrac{a}{a'}\ne\dfrac{b}{b'}$</td><td>해가 <strong>한 개</strong></td></tr>
<tr><td>$\dfrac{a}{a'}=\dfrac{b}{b'}=\dfrac{c}{c'}$</td><td>해가 <strong>무수히 많다</strong> (두 식이 사실상 같음)</td></tr>
<tr><td>$\dfrac{a}{a'}=\dfrac{b}{b'}\ne\dfrac{c}{c'}$</td><td>해가 <strong>없다</strong> (모순)</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 6 (해의 개수 구분)</strong>
<p class="exq">다음 연립방정식의 해의 개수를 구하시오.<br>(1) $\begin{cases}x+2y=4\\2x+4y=8\end{cases}$ &nbsp; (2) $\begin{cases}x+2y=4\\2x+4y=7\end{cases}$ &nbsp; (3) $\begin{cases}x+y=3\\x-y=1\end{cases}$</p>
<div class="exa">
<p>(1) 둘째 식은 첫째 식의 $2$ 배예요. $\dfrac12=\dfrac24=\dfrac48$ 이므로 <strong>해가 무수히 많아요</strong>. (첫째 식의 모든 해가 해예요.)</p>
<p>(2) $x+2y=4$ 에 $2$ 를 곱하면 $2x+4y=8$ 인데 둘째 식은 $2x+4y=7$ 이에요. 같은 값이 $8$ 이면서 $7$ 일 수 없으므로 <strong>해가 없어요</strong>.</p>
<p>(3) 더하면 $x=2$, $y=1$ 로 하나로 정해져요. <strong>해가 한 개</strong>예요.</p>
<p><strong>답: (1) 무수히 많다 (2) 없다 (3) 한 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (해가 무수히 많거나 없을 때의 상수)</strong>
<p class="exq">연립방정식 $\begin{cases}x-2y=3\\ax+4y=-6\end{cases}$ 의 해가 무수히 많을 때와 해가 없을 때의 상수 $a$ 의 값을 각각 구하시오. (해가 없을 때는 $\begin{cases}x-2y=3\\ax+4y=5\end{cases}$ 로 생각)</p>
<div class="exa">
<p>(해가 무수히 많을 때) 계수의 비가 모두 같아야 해요. $y$ 의 계수의 비는 $\dfrac{-2}{4}=-\dfrac12$ 이고 상수항의 비는 $\dfrac{3}{-6}=-\dfrac12$ 로 같아요. $x$ 의 계수도 $\dfrac{1}{a}=-\dfrac12$ 이어야 하므로 $a=-2$.</p>
<p>(해가 없을 때) 계수의 비 $\dfrac1a=\dfrac{-2}{4}$ 에서 $a=-2$ 이고, 상수항은 $\dfrac{3}{5}\ne-\dfrac12$ 로 다르므로 조건이 맞아요.</p>
<p><strong>답: 무수히 많을 때 $a=-2$, 해가 없을 때 $a=-2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>분수를 없앨 때 <strong>정수인 항에도 곱해야</strong> 해요. $\dfrac{x}{2}+\dfrac{y}{3}=2$ 에 $6$ 을 곱하면 우변도 $12$ 가 돼요.</li>
<li>괄호 앞에 음수가 있을 때는 괄호 안의 <strong>모든 항의 부호</strong>를 바꿔요. $-3(y-1)=-3y+3$.</li>
<li>소수의 자릿수가 다를 때는 가장 많은 자릿수에 맞춰요. $0.05$ 가 있으면 $100$ 을 곱해요.</li>
<li>$A=B=C$ 를 $A=B$ 와 $B=C$ 중 <strong>하나만</strong> 풀면 안 돼요. 두 식이 필요해요.</li>
<li>"해가 없다"와 "해가 무수히 많다"를 헷갈리지 마세요. 상수항까지 비가 같으면 무수히 많고, 상수항만 다르면 없어요.</li>
</ul>
</div>`,
        tip: r`
<p>정리 순서를 한 줄로 외워요: <strong>괄호 풀기 → 분수·소수 없애기 → $ax+by=c$ 정리 → 풀이</strong>.</p>
<p>$A=B=C$ 에서는 <strong>숫자가 있는 항</strong>을 중심으로 짝지으면 식이 간단해져요. 위 예시처럼 $=3$ 이 있으면 $A=3$, $C=3$ 으로 나눠요.</p>
<p>"해가 무수히 많다/없다" 조건은 <strong>한 식에 곱해서 다른 식과 같아지는 수</strong>를 찾는 문제예요. $x$, $y$ 의 계수의 비로 곱할 수를 구한 뒤 상수항까지 맞는지 확인해요.</p>
<p>비례식 $x:y=m:n$ 은 $x=mk,\ y=nk$ 로 놓고 풀어도 돼요.</p>`
      },

      /* ───────── 3. 연립방정식의 활용 ───────── */
      {
        title: '연립방정식의 활용',
        body: r`
<p class="lead-line">활용 문제는 <strong>문장을 식으로 번역</strong>하는 연습이에요. 구하려는 것 두 개를 $x,\ y$ 로 놓고, "같다"는 말이 나오는 곳을 방정식으로 만들면 돼요.</p>

<div class="def"><strong class="label">풀이 5단계</strong>
<ol>
<li><strong>미지수 정하기</strong>: 구하는 것 두 개를 $x,\ y$ 로 놓아요.</li>
<li><strong>식 세우기</strong>: 문제의 조건 두 개를 각각 방정식으로 나타내요.</li>
<li><strong>연립방정식 풀기</strong>: 가감법이나 대입법으로 풀어요.</li>
<li><strong>확인하기</strong>: 구한 값이 문제 상황에 맞는지(개수는 자연수인가, 거리는 양수인가) 확인해요.</li>
<li><strong>답 쓰기</strong>: 단위를 붙여 문장에 맞는 답을 써요.</li>
</ol>
</div>

<div class="formula">
$$\text{(거리)}=\text{(속력)}\times\text{(시간)},\qquad \text{(소금의 양)}=\dfrac{\text{(농도)}}{100}\times\text{(소금물의 양)}$$
</div>

<div class="why"><strong class="label">왜 식이 두 개일까?</strong>
<p>미지수가 두 개면 조건도 두 개 필요해요. 문제에 "합이 ◯◯", "차가 ◯◯", "총 ◯◯원"처럼 서로 다른 조건이 두 가지 있는지 찾아보세요. 보통 하나는 <strong>개수나 양의 합</strong>이고, 다른 하나는 <strong>값·무게·속력으로 계산한 합</strong>이에요.</p>
</div>

<h3>수·가격·개수 문제</h3>
<div class="ex"><strong class="label">예시 1 (합과 차)</strong>
<p class="exq">두 수의 합은 $25$ 이고 차는 $7$ 이다. 두 수를 구하시오.</p>
<div class="exa">
<p>큰 수를 $x$, 작은 수를 $y$ 라고 해요. $\begin{cases}x+y=25\\x-y=7\end{cases}$</p>
<p>더하면 $2x=32$ → $x=16$, $y=9$</p>
<p>확인: $16+9=25$, $16-9=7$ ✓</p>
<p><strong>답: $16,\ 9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (가격)</strong>
<p class="exq">연필 $3$ 자루와 볼펜 $2$ 자루를 사면 $3100$ 원이고, 연필 $2$ 자루와 볼펜 $3$ 자루를 사면 $3400$ 원이다. 연필과 볼펜 한 자루의 가격을 구하시오.</p>
<div class="exa">
<p>연필 한 자루를 $x$ 원, 볼펜 한 자루를 $y$ 원이라 하면 $\begin{cases}3x+2y=3100&\cdots①\\2x+3y=3400&\cdots②\end{cases}$</p>
<p>$x$ 를 없애요. ①$\times2$: $6x+4y=6200$, ②$\times3$: $6x+9y=10200$. 뺄셈: $5y=4000$ → $y=800$</p>
<p>①에 대입: $3x+1600=3100$ → $3x=1500$ → $x=500$</p>
<p>확인: $2\times500+3\times800=1000+2400=3400$ ✓</p>
<p><strong>답: 연필 $500$ 원, 볼펜 $800$ 원</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (닭과 토끼형: 개수와 다리 수)</strong>
<p class="exq">농장에 닭과 토끼가 모두 $20$ 마리 있고, 다리의 수는 모두 $56$ 개이다. 닭과 토끼는 각각 몇 마리인지 구하시오.</p>
<div class="exa">
<p>닭을 $x$ 마리, 토끼를 $y$ 마리라 하면 $\begin{cases}x+y=20\\2x+4y=56\end{cases}$ (닭 다리 $2$ 개, 토끼 다리 $4$ 개)</p>
<p>둘째 식을 $2$ 로 나누면 $x+2y=28$. 첫째 식을 빼면 $y=8$, $x=12$</p>
<p>확인: $2\times12+4\times8=24+32=56$ ✓</p>
<p><strong>답: 닭 $12$ 마리, 토끼 $8$ 마리</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (점수: 맞히면 +, 틀리면 −)</strong>
<p class="exq">$20$ 문제로 이루어진 시험에서 한 문제를 맞히면 $5$ 점을 얻고 틀리면 $2$ 점을 잃는다. 모든 문제에 답하여 $65$ 점을 얻었을 때, 맞힌 문제와 틀린 문제의 수를 각각 구하시오.</p>
<div class="exa">
<p>맞힌 문제를 $x$ 개, 틀린 문제를 $y$ 개라 하면 $\begin{cases}x+y=20\\5x-2y=65\end{cases}$</p>
<p>$y=20-x$ 를 대입하면 $5x-2(20-x)=65$ → $7x=105$ → $x=15$, $y=5$</p>
<p>확인: $5\times15-2\times5=75-10=65$ ✓</p>
<p><strong>답: 맞힌 문제 $15$ 개, 틀린 문제 $5$ 개</strong></p>
</div></div>

<h3>나이·자릿수 문제</h3>
<div class="ex"><strong class="label">예시 5 (나이)</strong>
<p class="exq">현재 아버지와 아들의 나이의 합은 $50$ 세이다. $5$ 년 후에 아버지의 나이는 아들의 나이의 $3$ 배가 된다고 할 때, 현재 아버지와 아들의 나이를 각각 구하시오.</p>
<div class="exa">
<p>현재 아버지의 나이를 $x$ 세, 아들의 나이를 $y$ 세라 하면 $\begin{cases}x+y=50\\x+5=3(y+5)\end{cases}$</p>
<p>둘째 식: $x+5=3y+15$ → $x=3y+10$. 첫째 식에 대입하면 $4y+10=50$ → $y=10$, $x=40$</p>
<p>확인: $5$ 년 후 아버지 $45$ 세, 아들 $15$ 세이고 $45=3\times15$ ✓</p>
<p><strong>답: 아버지 $40$ 세, 아들 $10$ 세</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (두 자리 자연수)</strong>
<p class="exq">십의 자리 숫자와 일의 자리 숫자의 합이 $9$ 인 두 자리 자연수가 있다. 이 수의 십의 자리 숫자와 일의 자리 숫자를 바꾼 수는 처음 수보다 $27$ 만큼 크다. 처음 수를 구하시오.</p>
<div class="exa">
<p>십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$ 라 하면 처음 수는 $10x+y$, 바꾼 수는 $10y+x$ 예요.</p>
<p>$\begin{cases}x+y=9\\(10y+x)-(10x+y)=27\end{cases}$ → 둘째 식은 $9y-9x=27$, 즉 $y-x=3$</p>
<p>$x+y=9$ 와 더하면 $2y=12$ → $y=6$, $x=3$</p>
<p>확인: 처음 수 $36$, 바꾼 수 $63$ 이고 $63-36=27$ ✓</p>
<p><strong>답: $36$</strong></p>
</div></div>

<h3>속력·농도 문제</h3>
<div class="ex"><strong class="label">예시 7 (걸은 거리와 뛴 거리)</strong>
<p class="exq">집에서 도서관까지 $6$ km 이다. 처음에는 시속 $3$ km 로 걷다가 나머지는 시속 $6$ km 로 뛰어서 모두 $1.5$ 시간 만에 갔다. 걸은 거리와 뛴 거리를 각각 구하시오.</p>
<div class="exa">
<p>걸은 거리를 $x$ km, 뛴 거리를 $y$ km 라 하면 거리의 합은 $x+y=6$ 이고, 시간의 합은 $\dfrac{x}{3}+\dfrac{y}{6}=1.5$ 예요. (시간 $=\dfrac{\text{거리}}{\text{속력}}$)</p>
<p>둘째 식에 $6$ 을 곱하면 $2x+y=9$. 첫째 식을 빼면 $x=3$, $y=3$</p>
<p>확인: $\dfrac33+\dfrac36=1+0.5=1.5$ ✓</p>
<p><strong>답: 걸은 거리 $3$ km, 뛴 거리 $3$ km</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (원형 호수 돌기)</strong>
<p class="exq">둘레의 길이가 $600$ m 인 호수 둘레를 두 사람 A, B 가 같은 지점에서 동시에 출발하여 돌고 있다. 같은 방향으로 돌면 $30$ 분 후에 처음 만나고, 반대 방향으로 돌면 $6$ 분 후에 처음 만난다. A 가 B 보다 빠를 때, 두 사람의 속력을 각각 구하시오.</p>
<div class="exa">
<p>A 의 속력을 분속 $x$ m, B 의 속력을 분속 $y$ m 라 해요.</p>
<p>같은 방향: A 가 B 를 <strong>한 바퀴 앞질러야</strong> 만나므로 $30(x-y)=600$ → $x-y=20$</p>
<p>반대 방향: 둘이 간 거리의 합이 한 바퀴이므로 $6(x+y)=600$ → $x+y=100$</p>
<p>더하면 $2x=120$ → $x=60$, $y=40$</p>
<p><strong>답: A 분속 $60$ m, B 분속 $40$ m</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (소금물)</strong>
<p class="exq">$8\%$ 의 소금물과 $3\%$ 의 소금물을 섞어서 $5\%$ 의 소금물 $400$ g 을 만들려고 한다. $8\%$ 의 소금물과 $3\%$ 의 소금물을 각각 몇 g 섞어야 하는지 구하시오.</p>
<div class="exa">
<p>$8\%$ 소금물을 $x$ g, $3\%$ 소금물을 $y$ g 섞는다고 해요. 소금물의 양과 소금의 양에 대해 식을 세워요.</p>
<p>$\begin{cases}x+y=400\\\dfrac{8}{100}x+\dfrac{3}{100}y=\dfrac{5}{100}\times400\end{cases}$ → $\begin{cases}x+y=400\\8x+3y=2000\end{cases}$</p>
<p>$y=400-x$ 를 대입: $8x+1200-3x=2000$ → $5x=800$ → $x=160$, $y=240$</p>
<p>확인: 소금 $160\times0.08=12.8$, $240\times0.03=7.2$, 합 $20$ g 이고 $400\times0.05=20$ ✓</p>
<p><strong>답: $8\%$ 소금물 $160$ g, $3\%$ 소금물 $240$ g</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (배와 강물)</strong>
<p class="exq">어떤 배가 $36$ km 떨어진 두 지점 사이를 강을 따라 내려갈 때는 $2$ 시간, 거슬러 올라갈 때는 $3$ 시간이 걸린다. 이 배의 정지한 물에서의 속력과 강물의 속력을 각각 구하시오.</p>
<div class="exa">
<p>배의 속력을 시속 $x$ km, 강물의 속력을 시속 $y$ km 라 해요. 내려갈 때는 강물이 도와 주니까 속력이 $x+y$, 올라갈 때는 $x-y$ 예요.</p>
<p>$\begin{cases}2(x+y)=36\\3(x-y)=36\end{cases}$ → $\begin{cases}x+y=18\\x-y=12\end{cases}$</p>
<p>더하면 $2x=30$ → $x=15$, $y=3$</p>
<p><strong>답: 배의 속력 시속 $15$ km, 강물의 속력 시속 $3$ km</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 11 (증가·감소 %)</strong>
<p class="exq">작년 어느 학교의 전체 학생 수는 $600$ 명이었다. 올해는 작년에 비해 남학생이 $10\%$ 증가하고 여학생이 $5\%$ 감소하여 전체 학생 수는 $15$ 명 증가했다. 작년의 남학생 수와 여학생 수를 각각 구하시오.</p>
<div class="exa">
<p>작년 남학생을 $x$ 명, 여학생을 $y$ 명이라 하면 $x+y=600$ 이에요. 증가한 인원은 $\dfrac{10}{100}x-\dfrac{5}{100}y=15$</p>
<p>양변에 $100$ 을 곱하면 $10x-5y=1500$ → $2x-y=300$</p>
<p>$x+y=600$ 과 더하면 $3x=900$ → $x=300$, $y=300$</p>
<p>확인: $300\times0.1-300\times0.05=30-15=15$ ✓</p>
<p><strong>답: 남학생 $300$ 명, 여학생 $300$ 명</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>미지수가 무엇을 뜻하는지(단위까지) <strong>먼저 적어요</strong>. "$x$ = 걸은 거리(km)"처럼요.</li>
<li>속력 문제에서 <strong>시간과 거리의 단위</strong>를 맞춰야 해요. 분속·시속이 섞이면 먼저 통일해요.</li>
<li>두 자리 수는 $xy$ 가 아니라 <strong>$10x+y$</strong> 예요.</li>
<li>소금물에서 농도끼리 더하면 안 돼요. <strong>소금의 양</strong>끼리 더해요.</li>
<li>구한 값이 문제에 맞는지 꼭 확인해요. 사람 수가 $-3$ 명이거나 소수이면 식 세우기부터 다시 점검해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>표로 정리</strong>하면 식 세우기가 쉬워져요. 예를 들어 소금물 문제는 아래처럼 정리해요.</p>
<table>
<tr><th></th><th>$8\%$</th><th>$3\%$</th><th>섞은 것</th></tr>
<tr><td>소금물의 양 (g)</td><td>$x$</td><td>$y$</td><td>$400$</td></tr>
<tr><td>소금의 양 (g)</td><td>$\dfrac{8}{100}x$</td><td>$\dfrac{3}{100}y$</td><td>$\dfrac{5}{100}\times400$</td></tr>
</table>
<p>세로로 합이 같은 줄을 읽으면 두 식이 바로 나와요.</p>
<p>속력 문제는 <strong>"거리 = 속력 × 시간"</strong> 에서 구하는 것이 거리면 거리로, 시간이면 시간으로 식을 세워요. 걸은 거리 $x$, 뛴 거리 $y$ 처럼 거리를 미지수로 놓으면 시간 식은 $\dfrac{x}{\text{속력}}$ 이에요.</p>
<p>풀기 전에 <strong>합·차가 보이는 연립방정식</strong>이면 더하거나 빼서 한 번에 구할 수 있는지 보세요. 계수를 곱하는 단계를 건너뛸 수 있어요.</p>`
      },

      /* ───────── 4. (추가) 풀이 방법 선택과 정리 ───────── */
      {
        title: '연립방정식 한눈에 정리하기',
        body: r`
<p class="lead-line">연립방정식은 <strong>(1) 정리하기 → (2) 한 문자 없애기 → (3) 나머지 구하기 → (4) 검산</strong> 네 단계로 끝나요.</p>

<div class="def"><strong class="label">풀이 지도</strong>
<table>
<tr><th>문제의 모양</th><th>먼저 할 일</th><th>이어서</th></tr>
<tr><td>괄호가 있다</td><td>분배법칙으로 풀기</td><td>$ax+by=c$ 로 정리</td></tr>
<tr><td>분수가 있다</td><td>분모의 최소공배수 곱하기</td><td>정수 계수로 정리</td></tr>
<tr><td>소수가 있다</td><td>$10,\ 100$ 곱하기</td><td>정수 계수로 정리</td></tr>
<tr><td>$x:y=m:n$</td><td>$nx=my$ 로 바꾸기</td><td>대입법</td></tr>
<tr><td>$A=B=C$</td><td>두 식으로 나누기</td><td>가감법·대입법</td></tr>
<tr><td>문장 문제</td><td>미지수 정하고 조건 2개 세우기</td><td>풀고 문제 조건에 맞는지 확인</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 1 (한꺼번에 연습)</strong>
<p class="exq">연립방정식 $\begin{cases}\dfrac{x-1}{2}+\dfrac{y}{3}=2\\0.2x+0.1y=0.7\end{cases}$ 을 푸시오.</p>
<div class="exa">
<p>첫째 식에 $6$ 을 곱하면 $3(x-1)+2y=12$ → $3x+2y=15$ &nbsp;······ ①</p>
<p>둘째 식에 $10$ 을 곱하면 $2x+y=7$ → $y=7-2x$ &nbsp;······ ②</p>
<p>②를 ①에 대입하면 $3x+2(7-2x)=15$ → $-x+14=15$ → $x=-1$, $y=9$</p>
<p>검산: $\dfrac{-1-1}{2}+\dfrac93=-1+3=2$ ✓, $0.2\times(-1)+0.1\times9=-0.2+0.9=0.7$ ✓</p>
<p><strong>답: $x=-1,\ y=9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (해와 상수)</strong>
<p class="exq">연립방정식 $\begin{cases}x+y=3\\x-y=1\end{cases}$ 의 해가 $x=a,\ y=b$ 일 때, $3a+2b$ 의 값을 구하시오.</p>
<div class="exa">
<p>더하면 $2x=4$ → $x=2$, $y=1$ 이므로 $a=2,\ b=1$</p>
<p>$3a+2b=6+2=8$</p>
<p><strong>답: $8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (해의 개수)</strong>
<p class="exq">연립방정식 $\begin{cases}x-3y=2\\2x+ay=b\end{cases}$ 의 해가 무수히 많을 때, 상수 $a,\ b$ 의 값을 구하시오.</p>
<div class="exa">
<p>첫째 식의 $2$ 배가 둘째 식과 같아야 해요. $2x-6y=4$ 이므로 $a=-6$, $b=4$</p>
<p><strong>답: $a=-6,\ b=4$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>정리하기 전에 가감법을 시작하면 계수가 맞지 않아 식이 꼬여요. <strong>항상 $ax+by=c$ 꼴</strong>로 먼저 맞춰요.</li>
<li>푼 뒤에는 $x$, $y$ 를 문제에서 요구한 값(예: $3a+2b$)으로 한 번 더 계산해야 하는지 읽어 보세요.</li>
</ul>
</div>`,
        tip: r`
<p>시험에서는 계산 실수가 가장 많아요. 해를 구한 뒤 <strong>원래 식(정리하기 전의 식)</strong>에 대입해서 확인하면 정리 과정의 실수까지 잡을 수 있어요.</p>
<p>처음 보는 유형이면 <strong>미지수 2개, 조건 2개</strong>를 찾는 것부터 시작하세요. 조건 두 개가 보이면 이미 반은 푼 거예요.</p>`
      }
    ],
    examples: [
      {
        q: r`연립방정식 $\begin{cases}3x+2y=7\\x-y=1\end{cases}$ 을 푸시오.`,
        a: r`<p>둘째 식을 $x=y+1$ 로 고쳐 첫째 식에 대입합니다.</p>
<p>$3(y+1)+2y=7$ → $5y+3=7$ → $y=\dfrac45$, $x=\dfrac95$</p>
<p>(가감법으로도 둘째 식에 $2$ 를 곱해 더하면 $5x=9$ 로 같은 결과가 나옵니다.)</p>
<p><strong>답: $x=\dfrac95,\ y=\dfrac45$</strong></p>`
      },
      {
        q: r`연립방정식 $\begin{cases}2x-3y=-4\\5x+2y=9\end{cases}$ 을 푸시오.`,
        a: r`<p>$y$ 를 없애기 위해 첫째 식에 $2$, 둘째 식에 $3$ 을 곱합니다.</p>
<p>$4x-6y=-8$, $15x+6y=27$ → 더하면 $19x=19$ → $x=1$</p>
<p>첫째 식에 대입: $2-3y=-4$ → $y=2$</p>
<p>검산: $5\times1+2\times2=9$ ✓</p>
<p><strong>답: $x=1,\ y=2$</strong></p>`
      },
      {
        q: r`연립방정식 $\begin{cases}\dfrac{x}{3}-\dfrac{y}{2}=0\\0.4x+0.3y=3\end{cases}$ 을 푸시오.`,
        a: r`<p>첫째 식에 $6$ 을 곱하면 $2x-3y=0$, 둘째 식에 $10$ 을 곱하면 $4x+3y=30$ 입니다.</p>
<p>두 식을 더하면 $6x=30$ → $x=5$, $y=\dfrac{10}{3}$ ($2\times5=3y$ 에서)</p>
<p>검산: $0.4\times5+0.3\times\dfrac{10}{3}=2+1=3$ ✓</p>
<p><strong>답: $x=5,\ y=\dfrac{10}{3}$</strong></p>`
      },
      {
        q: r`연립방정식 $\begin{cases}x+2y=5\\2x+ay=b\end{cases}$ 의 해가 없을 때의 조건을 구하시오.`,
        a: r`<p>첫째 식에 $2$ 를 곱하면 $2x+4y=10$ 입니다.</p>
<p>$x,\ y$ 의 계수가 같아지려면 $a=4$ 이어야 합니다. 이때 상수항이 다르면($b\ne10$) 두 식이 모순이므로 해가 없습니다.</p>
<p><strong>답: $a=4,\ b\ne10$</strong></p>`
      },
      {
        q: r`어느 박물관의 입장료는 어른 $x$ 원, 어린이 $y$ 원이다. 어른 $2$ 명과 어린이 $3$ 명의 입장료는 $12000$ 원이고, 어른 $3$ 명과 어린이 $2$ 명의 입장료는 $13000$ 원이다. 어른 한 명의 입장료를 구하시오.`,
        a: r`<p>$\begin{cases}2x+3y=12000\\3x+2y=13000\end{cases}$ 을 두 식을 더하면 $5x+5y=25000$ → $x+y=5000$ 입니다.</p>
<p>둘째 식에서 첫째 식을 빼면 $x-y=1000$. 따라서 $x=3000$, $y=2000$.</p>
<p>검산: $2\times3000+3\times2000=12000$ ✓</p>
<p><strong>답: 어른 한 명 $3000$ 원 (어린이 $2000$ 원)</strong></p>`
      },
      {
        q: r`지원이는 $12$ km 떨어진 곳까지 처음에는 시속 $4$ km 로 걷다가, 나머지는 시속 $8$ km 로 자전거를 타서 모두 $2$ 시간 $30$ 분이 걸렸다. 걸은 거리와 자전거를 탄 거리를 구하시오.`,
        a: r`<p>걸은 거리를 $x$ km, 자전거를 탄 거리를 $y$ km 라 하면 $x+y=12$, $\dfrac{x}{4}+\dfrac{y}{8}=\dfrac52$ ($2$ 시간 $30$ 분 $=2.5$ 시간) 입니다.</p>
<p>둘째 식에 $8$ 을 곱하면 $2x+y=20$. 첫째 식을 빼면 $x=8$, $y=4$.</p>
<p>검산: $\dfrac84+\dfrac48=2+0.5=2.5$ ✓</p>
<p><strong>답: 걸은 거리 $8$ km, 자전거를 탄 거리 $4$ km</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'linfunc', no: 5, part: '함수', title: '일차함수',
    summary: '함수의 뜻, 일차함수의 그래프(기울기·절편·평행이동), 식 구하기, 일차방정식과의 관계, 연립방정식과 두 직선의 교점',
    sections: [
      /* ───────── 0. 함수의 뜻과 함숫값, 일차함수의 뜻 ───────── */
      {
        title: '함수의 뜻과 함숫값, 일차함수의 뜻',
        body: r`
<p class="lead-line">택시를 타면 달린 거리가 정해지면 요금이 딱 하나로 정해지죠? 이렇게 <strong>한 값이 정해지면 다른 값이 딱 하나로 정해지는 관계</strong>가 <strong>함수</strong>예요. 그중 가장 쉬운 함수가 <strong>일차함수</strong>랍니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>변수</strong>: $x,\ y$ 처럼 여러 가지 값으로 변하는 문자예요.</li>
<li><strong>함수</strong>: 두 변수 $x,\ y$ 에서 $x$ 의 값이 하나 정해질 때마다 $y$ 의 값이 <strong>오직 하나</strong> 정해지면, $y$ 를 $x$ 의 함수라 하고 $y=f(x)$ 로 나타내요.</li>
<li><strong>함숫값</strong>: $x=a$ 일 때 함수 $f(x)$ 의 값을 $f(a)$ 라 해요. $x$ 자리에 $a$ 를 넣어서 구해요.</li>
<li><strong>일차함수</strong>: $y=ax+b$ ($a,\ b$ 는 상수, $a\ne0$) 꼴로 나타나는 함수예요.</li>
</ul>
</div>

<svg viewBox="0 0 340 90" width="100%" style="max-width:400px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor"><g stroke="currentColor" stroke-width="1.5" fill="none"><rect x="120" y="22" width="100" height="46" rx="8"/><line x1="40" y1="45" x2="118" y2="45"/><polyline points="110,39 118,45 110,51"/><line x1="222" y1="45" x2="300" y2="45"/><polyline points="292,39 300,45 292,51"/></g><text x="170" y="50" text-anchor="middle">f(x)=2x+1</text><text x="30" y="49" text-anchor="end">x=3</text><text x="306" y="49">y=7</text><text x="80" y="36" text-anchor="middle" font-size="11" opacity="0.7">넣기</text><text x="260" y="36" text-anchor="middle" font-size="11" opacity="0.7">나오기</text></svg>
<p>함수를 <strong>입력 → 기계 → 출력</strong>으로 생각하면 쉬워요. $f(x)=2x+1$ 이라는 기계에 $3$ 을 넣으면 $2\times3+1=7$ 이 나오죠. 이것을 $f(3)=7$ 이라고 써요.</p>

<div class="formula">
$$y=ax+b\quad(a\ne0)$$
$$f(a)=a\text{ 를 }x\text{ 자리에 넣은 값}$$
</div>

<div class="why"><strong class="label">왜 $a\ne0$ 이어야 할까?</strong>
<p>$a=0$ 이면 $y=b$ 가 되어 $x$ 가 아무리 변해도 $y$ 는 늘 같은 값이에요. 이것은 $x$ 에 대한 <strong>일차식이 아니라</strong> 상수라서 일차함수라고 하지 않아요. ($y=b$ 는 상수함수예요.)</p>
<p>또 $b=0$ 이면 $y=ax$ 인데, 이것은 1학년 때 배운 <strong>정비례</strong> 관계예요. 즉 정비례는 일차함수의 특별한 경우랍니다.</p>
</div>

<div class="ex"><strong class="label">예시 1 (함수인지 판단하기)</strong>
<p class="exq">다음 중 $y$ 가 $x$ 의 함수인 것을 고르시오. (가) 자연수 $x$ 의 약수 $y$ (나) 자연수 $x$ 의 2배 $y$ (다) 절댓값이 $x$ 인 수 $y$ ($x>0$)</p>
<div class="exa">
<p>함수가 되려면 $x$ 하나에 $y$ 가 <strong>딱 하나</strong>만 정해져야 해요.</p>
<p>(가) $x=6$ 이면 약수는 $1,\ 2,\ 3,\ 6$ 으로 $y$ 가 여러 개 → 함수가 아니에요.</p>
<p>(나) $y=2x$ 로 하나씩만 정해져요 → 함수예요.</p>
<p>(다) $x=3$ 이면 절댓값이 $3$ 인 수는 $3,\ -3$ 두 개 → 함수가 아니에요.</p>
<p><strong>답: (나)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (함숫값 구하기)</strong>
<p class="exq">$f(x)=2x-3$ 일 때, $f(4)$ 와 $f(-1)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x$ 자리에 값을 넣어요.</p>
<p>$f(4)=2\times4-3=8-3=5$</p>
<p>$f(-1)=2\times(-1)-3=-2-3=-5$ (음수는 괄호를 꼭 쳐요!)</p>
<p><strong>답: $f(4)=5,\ f(-1)=-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (일차함수인지 판단하기)</strong>
<p class="exq">다음 중 $y$ 가 $x$ 의 일차함수인 것을 모두 고르시오. (1) $y=3x-1$ (2) $y=x^2+1$ (3) $y=5$ (4) $y=2(x+1)-2x$ (5) $y=-\dfrac{x}{2}+1$</p>
<div class="exa">
<p>식을 <strong>정리한 뒤</strong> $y=ax+b$ ($a\ne0$) 꼴인지 확인해요.</p>
<p>(1) $a=3$ → 일차함수예요.</p>
<p>(2) $x^2$ 이 있어 이차식이에요 → 아니에요.</p>
<p>(3) $x$ 가 없어요 → 상수함수라서 아니에요.</p>
<p>(4) $2(x+1)-2x=2x+2-2x=2$ → $y=2$ 로 상수함수 → 아니에요. (겉보기엔 $x$ 가 있어도 정리하면 없어져요!)</p>
<p>(5) $a=-\dfrac12$ → 일차함수예요.</p>
<p><strong>답: (1), (5)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (조건으로 상수 구하기)</strong>
<p class="exq">$y=(m-2)x+5$ 가 $x$ 에 대한 일차함수가 되도록 하는 $m$ 의 조건을 구하시오.</p>
<div class="exa">
<p>$x$ 의 계수 $m-2$ 가 $0$ 이 아니어야 해요.</p>
<p>$m-2\ne0$ 이므로 $m\ne2$</p>
<p><strong>답: $m\ne2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (두 함숫값으로 식 구하기)</strong>
<p class="exq">일차함수 $f(x)=ax+b$ 에서 $f(1)=1,\ f(3)=-3$ 일 때, $f(0)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$f(1)=a+b=1$, $f(3)=3a+b=-3$ 을 연립해요.</p>
<p>두 식을 빼면 $2a=-4$ 이므로 $a=-2$, 그러면 $b=1-(-2)=3$</p>
<p>$f(x)=-2x+3$ 이므로 $f(0)=3$ (검산: $f(1)=1,\ f(3)=-3$ ✓)</p>
<p><strong>답: 3</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (식을 넣은 함수)</strong>
<p class="exq">일차함수 $f$ 가 $f(2x+1)=6x+5$ 를 만족할 때, $f(3)$ 의 값을 구하시오.</p>
<div class="exa">
<p>$2x+1=3$ 이 되는 $x$ 를 찾으면 $x=1$ 이에요.</p>
<p>$f(3)=f(2\times1+1)=6\times1+5=11$</p>
<p>(식으로 구하면: $2x+1=t$ 로 두면 $x=\dfrac{t-1}{2}$ 이므로 $f(t)=3(t-1)+5=3t+2$ → $f(3)=11$ ✓)</p>
<p><strong>답: 11</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>음수를 넣을 때 괄호를 빼먹어요. $f(-1)=2\cdot-1-3$ 처럼 쓰면 틀리기 쉬워요. 꼭 $2\times(-1)-3$ 으로!</li>
<li>식을 정리하지 않고 판단해요. $y=2(x+1)-2x$ 는 정리하면 상수라 일차함수가 아니에요.</li>
<li>$y=\dfrac{1}{x}$ 같은 식도 $x$ 가 분모에 있으니 일차함수가 아니에요. $x$ 가 분자에 있는 $y=\dfrac{x}{2}$ 는 일차함수예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>함숫값은 대입만!</strong> $f(a)$ 는 식의 $x$ 를 모두 $a$ 로 바꾸는 것이에요. 문자 두 개가 있으면 연립방정식으로 풀어요.</p>
<p><strong>일차함수인지 보는 순서</strong>: ① 우변을 전개·정리한다 → ② $x$ 의 최고 차수가 $1$ 인지 → ③ $x$ 의 계수가 $0$ 이 아닌지 확인해요.</p>
<p>$f(f(x))$ 같은 문제는 $f(x)=ax+b$ 를 바깥 $f$ 에 한 번 더 넣어요: $f(f(x))=a(ax+b)+b=a^2x+ab+b$.</p>`
      },

      /* ───────── 1. 일차함수 y=ax+b 의 그래프 ───────── */
      {
        title: '일차함수 y=ax+b 의 그래프',
        body: r`
<p class="lead-line">일차함수 $y=ax+b$ 의 그래프는 <strong>직선</strong>이에요. 직선의 기울어진 정도가 <strong>기울기</strong>, 축과 만나는 점이 <strong>절편</strong>이에요. 이 두 가지만 알면 그래프가 한눈에 보인답니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>$x$ 의 값의 증가량</strong>과 <strong>$y$ 의 값의 증가량</strong>: $x$ 가 얼마나 늘 때 $y$ 가 얼마나 변하는지 나타내요.</li>
<li><strong>기울기</strong>: $\dfrac{(y\text{의 값의 증가량})}{(x\text{의 값의 증가량})}$ 이에요. 일차함수 $y=ax+b$ 에서 기울기는 <strong>$a$</strong> 예요.</li>
<li><strong>$y$ 절편</strong>: 그래프가 $y$ 축과 만나는 점의 $y$ 좌표. $x=0$ 을 넣으면 나오고, $y=ax+b$ 에서 <strong>$b$</strong> 예요.</li>
<li><strong>$x$ 절편</strong>: 그래프가 $x$ 축과 만나는 점의 $x$ 좌표. $y=0$ 을 넣어서 구하고 <strong>$-\dfrac{b}{a}$</strong> 예요.</li>
<li><strong>평행이동</strong>: 모양과 크기를 그대로 두고 위치만 옮기는 것이에요.</li>
</ul>
</div>

<div class="formula">
$$\text{기울기}=\frac{y\text{의 증가량}}{x\text{의 증가량}}=a,\qquad y\text{절편}=b,\qquad x\text{절편}=-\frac{b}{a}$$
$$y\text{축 방향으로 }m\text{ 만큼 평행이동}:\ y=ax+b+m$$
$$x\text{축 방향으로 }n\text{ 만큼 평행이동}:\ y=a(x-n)+b$$
$$\text{직선과 두 축으로 둘러싸인 삼각형의 넓이}=\frac12\times|x\text{절편}|\times|y\text{절편}|$$
</div>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="73.0" y1="12" x2="73.0" y2="218"/><line x1="120.0" y1="12" x2="120.0" y2="218"/><line x1="167.0" y1="12" x2="167.0" y2="218"/><line x1="214.0" y1="12" x2="214.0" y2="218"/><line x1="261.0" y1="12" x2="261.0" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="197.4" x2="308" y2="197.4"/><line x1="26" y1="176.8" x2="308" y2="176.8"/><line x1="26" y1="156.2" x2="308" y2="156.2"/><line x1="26" y1="135.6" x2="308" y2="135.6"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="94.4" x2="308" y2="94.4"/><line x1="26" y1="73.8" x2="308" y2="73.8"/><line x1="26" y1="53.2" x2="308" y2="53.2"/><line x1="26" y1="32.6" x2="308" y2="32.6"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="73.0" y1="12" x2="73.0" y2="218"/></g><text x="304" y="111">x</text><text x="73.04" y="20">y</text><text x="63" y="115.012">O</text><text x="26.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="120.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="167.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="214.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="261.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="308.0" y="115.012" text-anchor="middle" opacity="0.6" font-size="9">5</text><text x="69" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-5</text><text x="69" y="197.43" text-anchor="end" opacity="0.6" font-size="9">-4</text><text x="69" y="176.83" text-anchor="end" opacity="0.6" font-size="9">-3</text><text x="69" y="156.23" text-anchor="end" opacity="0.6" font-size="9">-2</text><text x="69" y="135.63" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="69" y="94.43" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="69" y="73.83" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="69" y="53.23" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="69" y="32.63" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="69" y="12.03" text-anchor="end" opacity="0.6" font-size="9">5</text><line x1="49.5" y1="218.0" x2="284.5" y2="12.0" stroke="#3b5bdb" stroke-width="2"/><text x="214.0" y="61.4" fill="#3b5bdb" font-size="11">y=2x−4</text><g stroke="#e8590c" stroke-width="1.4" stroke-dasharray="3 3" fill="none"><polyline points="214.0,73.8 261.0,73.8 261.0,32.6"/></g><text x="237.5" y="73.812" text-anchor="middle" fill="#e8590c" font-size="10">x 1 증가</text><text x="261.04" y="53.23" fill="#e8590c" font-size="10">y 2 증가</text><circle cx="167.0" cy="115.0" r="3.2" fill="#e03131"/><text x="163.0" y="115.014" font-size="10.5">(2, 0)</text><circle cx="73.0" cy="197.4" r="3.2" fill="#e03131"/><text x="73.05" y="197.412" font-size="10.5">(0, −4)</text></svg>
<p>그림은 $y=2x-4$ 의 그래프예요. $x$ 가 $1$ 늘 때 $y$ 는 $2$ 늘어서 기울기가 $2$ 이고, $y$ 절편은 $-4$, $x$ 절편은 $2$ 예요.</p>

<div class="why"><strong class="label">왜 $a$ 가 기울기일까?</strong>
<p>$y=ax+b$ 에서 $x$ 가 $x_1$ 에서 $x_2$ 로 변하면 $y$ 는 $ax_1+b$ 에서 $ax_2+b$ 로 변해요. 두 값을 빼면 $a(x_2-x_1)$ 이므로</p>
<p>$$\frac{y\text{의 증가량}}{x\text{의 증가량}}=\frac{a(x_2-x_1)}{x_2-x_1}=a$$ 
이 되어 어디서 재든 <strong>항상 $a$ 로 일정</strong>해요. 그래서 그래프가 곧은 직선이에요.</p>
</div>

<div class="formula">
$$a>0:\ \text{오른쪽 위로 향함(증가)}\qquad a<0:\ \text{오른쪽 아래로 향함(감소)}$$
$$\text{지나지 않는 사분면: 부호 조합으로 판단}$$
</div>
<table>
<tr><th>$a$ 의 부호</th><th>$b$ 의 부호</th><th>지나는 사분면</th><th>지나지 않는 사분면</th></tr>
<tr><td>$+$</td><td>$+$</td><td>1, 2, 3</td><td>4</td></tr>
<tr><td>$+$</td><td>$-$</td><td>1, 3, 4</td><td>2</td></tr>
<tr><td>$-$</td><td>$+$</td><td>1, 2, 4</td><td>3</td></tr>
<tr><td>$-$</td><td>$-$</td><td>2, 3, 4</td><td>1</td></tr>
</table>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="61.3" y1="12" x2="61.3" y2="218"/><line x1="96.5" y1="12" x2="96.5" y2="218"/><line x1="131.8" y1="12" x2="131.8" y2="218"/><line x1="167.0" y1="12" x2="167.0" y2="218"/><line x1="202.3" y1="12" x2="202.3" y2="218"/><line x1="237.5" y1="12" x2="237.5" y2="218"/><line x1="272.8" y1="12" x2="272.8" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="203.3" x2="308" y2="203.3"/><line x1="26" y1="188.6" x2="308" y2="188.6"/><line x1="26" y1="173.9" x2="308" y2="173.9"/><line x1="26" y1="159.1" x2="308" y2="159.1"/><line x1="26" y1="144.4" x2="308" y2="144.4"/><line x1="26" y1="129.7" x2="308" y2="129.7"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="100.3" x2="308" y2="100.3"/><line x1="26" y1="85.6" x2="308" y2="85.6"/><line x1="26" y1="70.9" x2="308" y2="70.9"/><line x1="26" y1="56.1" x2="308" y2="56.1"/><line x1="26" y1="41.4" x2="308" y2="41.4"/><line x1="26" y1="26.7" x2="308" y2="26.7"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="129.7" x2="308" y2="129.7"/><line x1="167.0" y1="12" x2="167.0" y2="218"/></g><text x="304" y="125.69999999999999">x</text><text x="167.04" y="20">y</text><text x="157" y="129.712">O</text><text x="26.0" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">-4</text><text x="61.3" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">-3</text><text x="96.5" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">-2</text><text x="131.8" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="202.3" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="237.5" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="272.8" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="308.0" y="129.712" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="163" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-6</text><text x="163" y="203.33" text-anchor="end" opacity="0.6" font-size="9">-5</text><text x="163" y="188.63" text-anchor="end" opacity="0.6" font-size="9">-4</text><text x="163" y="173.93" text-anchor="end" opacity="0.6" font-size="9">-3</text><text x="163" y="159.13" text-anchor="end" opacity="0.6" font-size="9">-2</text><text x="163" y="144.43" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="163" y="115.03" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="163" y="100.33" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="163" y="85.63" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="163" y="70.93" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="163" y="56.13" text-anchor="end" opacity="0.6" font-size="9">5</text><text x="163" y="41.43" text-anchor="end" opacity="0.6" font-size="9">6</text><text x="163" y="26.73" text-anchor="end" opacity="0.6" font-size="9">7</text><text x="163" y="12.03" text-anchor="end" opacity="0.6" font-size="9">8</text><line x1="26.0" y1="203.3" x2="255.1" y2="12.0" stroke="#3b5bdb" stroke-width="2"/><text x="29.5" y="185.6" fill="#3b5bdb" font-size="11">y=2x+3</text><line x1="61.3" y1="218.0" x2="308.0" y2="12.0" stroke="#e8590c" stroke-width="2"/><text x="209.3" y="112.1" fill="#e8590c" font-size="11">y=2x</text><line x1="96.5" y1="218.0" x2="308.0" y2="41.4" stroke="#2b8a3e" stroke-width="2"/><text x="248.1" y="73.8" fill="#2b8a3e" font-size="11">y=2x−2</text></svg>
<p>세 직선은 기울기가 모두 $2$ 로 같고 $y$ 절편만 달라서 <strong>서로 평행</strong>해요. $y=2x$ 를 위로 $3$ 만큼 옮기면 $y=2x+3$, 아래로 $2$ 만큼 옮기면 $y=2x-2$ 예요.</p>

<div class="ex"><strong class="label">예시 1 (기울기와 절편)</strong>
<p class="exq">일차함수 $y=2x-4$ 의 그래프의 기울기, $x$ 절편, $y$ 절편을 구하고, $x$ 가 증가할 때 $y$ 는 증가하는지 감소하는지 쓰시오.</p>
<div class="exa">
<p>$y=ax+b$ 꼴에서 $a=2,\ b=-4$ 이므로 기울기는 $2$, $y$ 절편은 $-4$ 예요.</p>
<p>$x$ 절편은 $y=0$ 을 넣어요: $0=2x-4$ → $x=2$</p>
<p>기울기가 양수이니 $x$ 가 커지면 $y$ 도 커져요(증가).</p>
<p><strong>답: 기울기 2, $x$ 절편 2, $y$ 절편 $-4$, 증가</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (증가량과 그래프가 지나는 점)</strong>
<p class="exq">(1) $y=-2x+1$ 에서 $x$ 의 값이 $3$ 만큼 증가할 때 $y$ 의 값의 증가량을 구하시오. (2) 일차함수 $y=3x-1$ 의 그래프가 점 $(2,\ k)$ 를 지날 때, $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) (증가량) $=$ (기울기) $\times$ ($x$ 의 증가량) $=-2\times3=-6$ 이에요. 즉 $6$ 만큼 <strong>감소</strong>해요.</p>
<p>(2) 그래프 위의 점은 식을 만족해요. $x=2$ 를 넣으면 $k=3\times2-1=5$</p>
<p><strong>답: (1) $-6$ (2) $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (평행이동)</strong>
<p class="exq">일차함수 $y=2x-1$ 의 그래프를 (1) $y$ 축의 방향으로 $3$ 만큼 (2) $x$ 축의 방향으로 $2$ 만큼 평행이동한 그래프의 식을 각각 구하시오. 또 $y=2x-4$ 를 $y$ 축의 방향으로 $6$ 만큼 평행이동한 그래프의 $x$ 절편을 구하시오.</p>
<div class="exa">
<p>(1) $y$ 축 방향 $+3$: $y=2x-1+3=2x+2$</p>
<p>(2) $x$ 축 방향 $+2$: $x$ 자리에 $(x-2)$ 를 넣어요. $y=2(x-2)-1=2x-4-1=2x-5$</p>
<p>(3) $y=2x-4+6=2x+2$, $y=0$ 이면 $2x+2=0$ → $x=-1$</p>
<p><strong>답: (1) $y=2x+2$ (2) $y=2x-5$ (3) $-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (지나지 않는 사분면)</strong>
<p class="exq">일차함수 $y=-x+2$ 의 그래프가 지나지 <strong>않는</strong> 사분면을 구하시오.</p>
<div class="exa">
<p>기울기 $-1<0$ → 오른쪽 아래로 향해요. $y$ 절편 $2>0$ → $y$ 축의 위쪽을 지나요.</p>
<p>$x$ 절편은 $2$ 이므로 $(2,\ 0)$ 과 $(0,\ 2)$ 를 이으면 제1, 제2, 제4사분면을 지나요.</p>
<p><strong>답: 제3사분면</strong></p>
</div></div>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="57.3" y1="12" x2="57.3" y2="218"/><line x1="88.7" y1="12" x2="88.7" y2="218"/><line x1="120.0" y1="12" x2="120.0" y2="218"/><line x1="151.3" y1="12" x2="151.3" y2="218"/><line x1="182.7" y1="12" x2="182.7" y2="218"/><line x1="214.0" y1="12" x2="214.0" y2="218"/><line x1="245.3" y1="12" x2="245.3" y2="218"/><line x1="276.7" y1="12" x2="276.7" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="183.7" x2="308" y2="183.7"/><line x1="26" y1="149.3" x2="308" y2="149.3"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="80.7" x2="308" y2="80.7"/><line x1="26" y1="46.3" x2="308" y2="46.3"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><polygon points="57.3,183.7 245.3,183.7 57.3,80.7" fill="currentColor" opacity="0.12"/><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="183.7" x2="308" y2="183.7"/><line x1="57.3" y1="12" x2="57.3" y2="218"/></g><text x="304" y="179.7">x</text><text x="57.34" y="20">y</text><text x="47.3" y="183.712">O</text><text x="26.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="88.7" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="120.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="151.3" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="182.7" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="214.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">5</text><text x="245.3" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">6</text><text x="276.7" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">7</text><text x="308.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">8</text><text x="53.3" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="53.3" y="149.33" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="53.3" y="115.03" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="53.3" y="80.73" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="53.3" y="46.33" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="53.3" y="12.03" text-anchor="end" opacity="0.6" font-size="9">5</text><line x1="26.0" y1="63.5" x2="308.0" y2="218.0" stroke="#3b5bdb" stroke-width="2"/><text x="101.2" y="87.5" fill="#3b5bdb" font-size="11">y=−½x+3</text><circle cx="245.3" cy="183.7" r="3.2" fill="#e03131"/><text x="233.3" y="177.7" font-size="10.5">(6, 0)</text><circle cx="57.3" cy="80.7" r="3.2" fill="#e03131"/><text x="57.36" y="80.74" font-size="10.5">(0, 3)</text></svg>
<div class="ex"><strong class="label">예시 5 (삼각형의 넓이)</strong>
<p class="exq">일차함수 $y=-\dfrac12x+3$ 의 그래프와 $x$ 축, $y$ 축으로 둘러싸인 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$y$ 절편은 $3$ 이에요. $x$ 절편은 $0=-\dfrac12x+3$ 에서 $x=6$ 이에요.</p>
<p>밑변이 $6$, 높이가 $3$ 인 직각삼각형이므로 넓이는 $\dfrac12\times6\times3=9$ 예요.</p>
<p><strong>답: 9</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (부호 추론과 절편으로 식 구하기)</strong>
<p class="exq">(1) 일차함수 $y=ax+b$ 의 그래프가 제1, 2, 4사분면을 지날 때 $a,\ b$ 의 부호를 구하시오. (2) $x$ 절편이 $4$, $y$ 절편이 $2$ 일 때 $a+b$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) 제3사분면을 지나지 않으니 위의 표에서 ($a<0,\ b>0$) 인 경우예요. 오른쪽 아래로 향하고 $y$ 축의 양의 부분을 지나요.</p>
<p>(2) 두 점 $(4,\ 0),\ (0,\ 2)$ 를 지나므로 $b=2$, $a=\dfrac{2-0}{0-4}=-\dfrac12$</p>
<p>$a+b=-\dfrac12+2=\dfrac32$</p>
<p><strong>답: (1) $a<0,\ b>0$ (2) $\dfrac32$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x$ 절편을 $b$ 로 착각해요. $b$ 는 <strong>$y$ 절편</strong>이에요. $x$ 절편은 $y=0$ 을 넣어서 따로 구해요.</li>
<li>$x$ 축 방향 평행이동에서 부호를 거꾸로 써요. 오른쪽으로 $n$ 만큼 옮기면 $x$ 대신 $(x-n)$ 을 넣어요.</li>
<li>삼각형 넓이에서 절편에 부호가 있으면 <strong>절댓값</strong>을 써야 해요. 넓이는 음수가 될 수 없어요.</li>
<li>기울기를 $\dfrac{x\text{의 증가량}}{y\text{의 증가량}}$ 로 거꾸로 계산해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>절편으로 그래프 그리기</strong>: $x$ 절편과 $y$ 절편 두 점만 찍어 직선을 그으면 끝이에요.</p>
<p><strong>평행이동 한 방에</strong>: 위/아래로 옮길 땐 $y$ 절편만 바뀌고, 오른쪽으로 $n$ 이동은 $y$ 절편이 $b-an$ 으로 바뀌어요.</p>
<p><strong>사분면 빠르게</strong>: ① 기울기 부호로 방향 ② $y$ 절편으로 출발 위치 → 지나지 않는 사분면이 보여요.</p>`
      },

      /* ───────── 2. 일차함수의 식 구하기 ───────── */
      {
        title: '일차함수의 식 구하기',
        body: r`
<p class="lead-line">직선을 정하려면 <strong>조건 두 개</strong>가 필요해요. 어떤 조건이 주어져도 <strong>기울기 $a$ 와 $y$ 절편 $b$</strong> 두 값을 찾으면 식 $y=ax+b$ 가 완성돼요.</p>

<div class="def"><strong class="label">개념 — 네 가지 경우</strong>
<ul>
<li><strong>① 기울기 $a$ 와 $y$ 절편 $b$</strong> → 바로 $y=ax+b$</li>
<li><strong>② 기울기 $a$ 와 지나는 한 점 $(p,\ q)$</strong> → $y=a(x-p)+q$ 로 쓰고 정리해요.</li>
<li><strong>③ 서로 다른 두 점 $(x_1,\ y_1),\ (x_2,\ y_2)$</strong> → 기울기 $a=\dfrac{y_2-y_1}{x_2-x_1}$ 를 먼저 구하고 ②로 가요.</li>
<li><strong>④ $x$ 절편 $p$, $y$ 절편 $q$</strong> → 두 점 $(p,\ 0),\ (0,\ q)$ 를 지나므로 ③과 같아요. 기울기는 $-\dfrac{q}{p}$ 예요.</li>
</ul>
</div>

<div class="formula">
$$y-q=a(x-p)\ \Longleftrightarrow\ y=a(x-p)+q$$
$$a=\frac{y_2-y_1}{x_2-x_1}\qquad\text{평행한 두 직선은 기울기가 같다}$$
$$\text{세 점이 한 직선 위에 있다}\iff\text{두 점씩 이은 기울기가 같다}$$
</div>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="66.3" y1="12" x2="66.3" y2="218"/><line x1="106.6" y1="12" x2="106.6" y2="218"/><line x1="146.9" y1="12" x2="146.9" y2="218"/><line x1="187.1" y1="12" x2="187.1" y2="218"/><line x1="227.4" y1="12" x2="227.4" y2="218"/><line x1="267.7" y1="12" x2="267.7" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="197.4" x2="308" y2="197.4"/><line x1="26" y1="176.8" x2="308" y2="176.8"/><line x1="26" y1="156.2" x2="308" y2="156.2"/><line x1="26" y1="135.6" x2="308" y2="135.6"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="94.4" x2="308" y2="94.4"/><line x1="26" y1="73.8" x2="308" y2="73.8"/><line x1="26" y1="53.2" x2="308" y2="53.2"/><line x1="26" y1="32.6" x2="308" y2="32.6"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="156.2" x2="308" y2="156.2"/><line x1="146.9" y1="12" x2="146.9" y2="218"/></g><text x="304" y="152.2">x</text><text x="146.94" y="20">y</text><text x="136.9" y="156.212">O</text><text x="26.0" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">-3</text><text x="66.3" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">-2</text><text x="106.6" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="187.1" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="227.4" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="267.7" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="308.0" y="156.212" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="142.9" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-3</text><text x="142.9" y="197.43" text-anchor="end" opacity="0.6" font-size="9">-2</text><text x="142.9" y="176.83" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="142.9" y="135.63" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="142.9" y="115.03" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="142.9" y="94.43" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="142.9" y="73.83" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="142.9" y="53.23" text-anchor="end" opacity="0.6" font-size="9">5</text><text x="142.9" y="32.63" text-anchor="end" opacity="0.6" font-size="9">6</text><text x="142.9" y="12.03" text-anchor="end" opacity="0.6" font-size="9">7</text><line x1="66.3" y1="12.0" x2="267.7" y2="218.0" stroke="#3b5bdb" stroke-width="2"/><text x="195.2" y="133.5" fill="#3b5bdb" font-size="11">y=−2x+3</text><circle cx="106.6" cy="53.2" r="3.2" fill="#e03131"/><text x="106.66" y="49.2" font-size="10.5">(−1, 5)</text><circle cx="227.4" cy="176.8" r="3.2" fill="#e03131"/><text x="227.46" y="176.812" font-size="10.5">(2, −1)</text></svg>
<p>두 점 $(-1,\ 5),\ (2,\ -1)$ 을 지나는 직선이에요. 기울기는 $\dfrac{-1-5}{2-(-1)}=-2$ 예요.</p>

<div class="why"><strong class="label">왜 $y=a(x-p)+q$ 일까?</strong>
<p>점 $(p,\ q)$ 를 지나는 기울기 $a$ 의 직선 위에 다른 점 $(x,\ y)$ 가 있다면, 두 점 사이의 기울기가 $a$ 여야 해요.</p>
<p>$$\frac{y-q}{x-p}=a\ \Rightarrow\ y-q=a(x-p)$$ 
이 꼴을 외워 두면 $b$ 를 따로 구하지 않고도 바로 식을 쓸 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (기울기와 한 점)</strong>
<p class="exq">기울기가 $3$ 이고 점 $(1,\ 2)$ 를 지나는 일차함수의 식을 구하시오.</p>
<div class="exa">
<p>$y=3x+b$ 에 $(1,\ 2)$ 를 넣으면 $2=3+b$ → $b=-1$</p>
<p>(공식으로: $y=3(x-1)+2=3x-1$)</p>
<p><strong>답: $y=3x-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (두 점)</strong>
<p class="exq">두 점 $(-1,\ 5),\ (2,\ -1)$ 을 지나는 일차함수의 식을 구하시오.</p>
<div class="exa">
<p>기울기: $\dfrac{-1-5}{2-(-1)}=\dfrac{-6}{3}=-2$</p>
<p>$y=-2x+b$ 에 $(-1,\ 5)$ 를 넣으면 $5=2+b$ → $b=3$</p>
<p>검산: $(2,\ -1)$ 을 넣으면 $-4+3=-1$ ✓</p>
<p><strong>답: $y=-2x+3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 ($x$ 절편과 $y$ 절편)</strong>
<p class="exq">$x$ 절편이 $3$, $y$ 절편이 $-2$ 인 일차함수의 식을 구하시오.</p>
<div class="exa">
<p>$y$ 절편이 $-2$ 이므로 $b=-2$, 점 $(3,\ 0)$ 을 지나므로 $0=3a-2$ → $a=\dfrac23$</p>
<p>(공식: $a=-\dfrac{q}{p}=-\dfrac{-2}{3}=\dfrac23$)</p>
<p><strong>답: $y=\dfrac23x-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (평행한 직선)</strong>
<p class="exq">일차함수 $y=2x+1$ 의 그래프와 평행하고 점 $(3,\ -1)$ 을 지나는 직선의 식을 구하시오.</p>
<div class="exa">
<p>평행하면 기울기가 같으므로 $a=2$ 예요. $y=2x+b$ 에 $(3,\ -1)$ 을 넣으면 $-1=6+b$ → $b=-7$</p>
<p><strong>답: $y=2x-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (세 점이 한 직선 위에)</strong>
<p class="exq">세 점 $(1,\ 2),\ (3,\ 6),\ (5,\ k)$ 가 한 직선 위에 있을 때, $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>앞의 두 점의 기울기는 $\dfrac{6-2}{3-1}=2$ 예요.</p>
<p>$(3,\ 6)$ 과 $(5,\ k)$ 의 기울기도 $2$ 이므로 $\dfrac{k-6}{5-3}=2$ → $k-6=4$ → $k=10$</p>
<p><strong>답: 10</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (증가량 조건과 평행이동)</strong>
<p class="exq">(1) $x$ 의 값이 $4$ 만큼 증가할 때 $y$ 의 값은 $6$ 만큼 감소하고 점 $(2,\ 1)$ 을 지나는 일차함수의 식을 구하시오. (2) $y=2x+1$ 을 $y$ 축의 방향으로 $k$ 만큼 평행이동한 그래프가 점 $(1,\ 5)$ 를 지날 때 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) 기울기는 $\dfrac{-6}{4}=-\dfrac32$ 예요. $y=-\dfrac32(x-2)+1=-\dfrac32x+4$ (검산: $x=2$ 일 때 $-3+4=1$ ✓)</p>
<p>(2) 평행이동하면 $y=2x+1+k$ 이고 $(1,\ 5)$ 를 넣으면 $5=3+k$ → $k=2$</p>
<p><strong>답: (1) $y=-\dfrac32x+4$ (2) $2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>기울기를 구할 때 $y$ 와 $x$ 의 <strong>빼는 순서를 다르게</strong> 해요. 분자, 분모 모두 같은 점의 순서로 빼야 해요.</li>
<li>$y=a(x-p)+q$ 에서 $p$ 의 부호를 놓쳐요. 점이 $(-1,\ 5)$ 이면 $(x-(-1))=(x+1)$ 이에요.</li>
<li>$x$ 절편, $y$ 절편으로 식을 구할 때 기울기에 마이너스 부호를 빠뜨려요: $a=-\dfrac{q}{p}$.</li>
</ul>
</div>`,
        tip: r`
<p><strong>검산 습관</strong>: 구한 식에 주어진 점을 넣어 보면 실수를 바로 잡을 수 있어요.</p>
<p><strong>두 점 문제는 "기울기 → 한 점 대입" 두 단계</strong>로만 외우면 돼요.</p>
<p>분수 기울기가 나올 땐 $y-q=a(x-p)$ 형태로 두고 마지막에 한 번만 분배해서 정리하면 계산이 가벼워요.</p>`
      },

      /* ───────── 3. 일차함수와 일차방정식, 활용 ───────── */
      {
        title: '일차함수와 일차방정식의 관계, 활용',
        body: r`
<p class="lead-line">두 미지수 $x,\ y$ 에 대한 일차방정식 $ax+by+c=0$ 의 그래프도 <strong>직선</strong>이에요. 두 직선이 만나는 점이 곧 <strong>연립방정식의 해</strong>랍니다.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>일차방정식의 그래프</strong>: $ax+by+c=0$ 의 해 $(x,\ y)$ 를 좌표평면에 모두 찍으면 직선이 돼요.</li>
<li>$b\ne0$ 이면 $y=-\dfrac{a}{b}x-\dfrac{c}{b}$ 로 바꿔 쓸 수 있어요. → <strong>기울기 $-\dfrac ab$</strong>, <strong>$y$ 절편 $-\dfrac cb$</strong></li>
<li>$b=0$ 이면 $x=-\dfrac ca$ 꼴로 <strong>$y$ 축에 평행</strong>한 직선이에요. $a=0$ 이면 $y=-\dfrac cb$ 꼴로 <strong>$x$ 축에 평행</strong>한 직선이에요.</li>
<li><strong>연립방정식의 해 = 두 직선의 교점</strong>의 좌표예요.</li>
</ul>
</div>

<div class="formula">
$$x=p:\ y\text{축에 평행(점 }(p,\ 0)\text{을 지남)}\qquad y=q:\ x\text{축에 평행(점 }(0,\ q)\text{를 지남)}$$
$$\begin{cases}a_1x+b_1y=c_1\\ a_2x+b_2y=c_2\end{cases}\ \text{의 해}=\text{두 직선의 교점}$$
</div>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="73.0" y1="12" x2="73.0" y2="218"/><line x1="120.0" y1="12" x2="120.0" y2="218"/><line x1="167.0" y1="12" x2="167.0" y2="218"/><line x1="214.0" y1="12" x2="214.0" y2="218"/><line x1="261.0" y1="12" x2="261.0" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="183.7" x2="308" y2="183.7"/><line x1="26" y1="149.3" x2="308" y2="149.3"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="80.7" x2="308" y2="80.7"/><line x1="26" y1="46.3" x2="308" y2="46.3"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="183.7" x2="308" y2="183.7"/><line x1="73.0" y1="12" x2="73.0" y2="218"/></g><text x="304" y="179.7">x</text><text x="73.04" y="20">y</text><text x="63" y="183.712">O</text><text x="26.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="120.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="167.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="214.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="261.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="308.0" y="183.712" text-anchor="middle" opacity="0.6" font-size="9">5</text><text x="69" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="69" y="149.33" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="69" y="115.03" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="69" y="80.73" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="69" y="46.33" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="69" y="12.03" text-anchor="end" opacity="0.6" font-size="9">5</text><line x1="167.0" y1="218.0" x2="167.0" y2="12.0" stroke="#3b5bdb" stroke-width="2"/><text x="171.7" y="29.2" fill="#3b5bdb" font-size="11">x=2</text><line x1="26.0" y1="80.7" x2="308.0" y2="80.7" stroke="#e8590c" stroke-width="2"/><text x="242.2" y="68.7" fill="#e8590c" font-size="11">y=3</text><circle cx="167.0" cy="80.7" r="3.2" fill="#e03131"/><text x="167.06" y="74.7" font-size="10.5">(2, 3)</text></svg>
<p>$x=2$ 는 세로선(점 $(2,\ 0)$ 을 지나는 $y$ 축 평행 직선), $y=3$ 은 가로선($x$ 축 평행 직선)이에요. 두 선은 점 $(2,\ 3)$ 에서 만나요.</p>

<table>
<tr><th>두 직선의 위치</th><th>기울기, $y$ 절편</th><th>연립방정식의 해</th></tr>
<tr><td>한 점에서 만난다</td><td>기울기가 다르다</td><td>해가 <strong>하나</strong></td></tr>
<tr><td>평행하다</td><td>기울기는 같고 $y$ 절편이 다르다</td><td>해가 <strong>없다</strong></td></tr>
<tr><td>일치한다</td><td>기울기와 $y$ 절편이 모두 같다</td><td>해가 <strong>무수히 많다</strong></td></tr>
</table>

<svg viewBox="0 0 320 240" width="100%" style="max-width:380px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor"><g stroke="currentColor" stroke-width="0.4" opacity="0.18"><line x1="26.0" y1="12" x2="26.0" y2="218"/><line x1="66.3" y1="12" x2="66.3" y2="218"/><line x1="106.6" y1="12" x2="106.6" y2="218"/><line x1="146.9" y1="12" x2="146.9" y2="218"/><line x1="187.1" y1="12" x2="187.1" y2="218"/><line x1="227.4" y1="12" x2="227.4" y2="218"/><line x1="267.7" y1="12" x2="267.7" y2="218"/><line x1="308.0" y1="12" x2="308.0" y2="218"/><line x1="26" y1="218.0" x2="308" y2="218.0"/><line x1="26" y1="197.4" x2="308" y2="197.4"/><line x1="26" y1="176.8" x2="308" y2="176.8"/><line x1="26" y1="156.2" x2="308" y2="156.2"/><line x1="26" y1="135.6" x2="308" y2="135.6"/><line x1="26" y1="115.0" x2="308" y2="115.0"/><line x1="26" y1="94.4" x2="308" y2="94.4"/><line x1="26" y1="73.8" x2="308" y2="73.8"/><line x1="26" y1="53.2" x2="308" y2="53.2"/><line x1="26" y1="32.6" x2="308" y2="32.6"/><line x1="26" y1="12.0" x2="308" y2="12.0"/></g><g stroke="currentColor" stroke-width="1.2"><line x1="26" y1="176.8" x2="308" y2="176.8"/><line x1="66.3" y1="12" x2="66.3" y2="218"/></g><text x="304" y="172.8">x</text><text x="66.34" y="20">y</text><text x="56.3" y="176.812">O</text><text x="26.0" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">-1</text><text x="106.6" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">1</text><text x="146.9" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">2</text><text x="187.1" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">3</text><text x="227.4" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">4</text><text x="267.7" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">5</text><text x="308.0" y="176.812" text-anchor="middle" opacity="0.6" font-size="9">6</text><text x="62.3" y="218.03" text-anchor="end" opacity="0.6" font-size="9">-2</text><text x="62.3" y="197.43" text-anchor="end" opacity="0.6" font-size="9">-1</text><text x="62.3" y="156.23" text-anchor="end" opacity="0.6" font-size="9">1</text><text x="62.3" y="135.63" text-anchor="end" opacity="0.6" font-size="9">2</text><text x="62.3" y="115.03" text-anchor="end" opacity="0.6" font-size="9">3</text><text x="62.3" y="94.43" text-anchor="end" opacity="0.6" font-size="9">4</text><text x="62.3" y="73.83" text-anchor="end" opacity="0.6" font-size="9">5</text><text x="62.3" y="53.23" text-anchor="end" opacity="0.6" font-size="9">6</text><text x="62.3" y="32.63" text-anchor="end" opacity="0.6" font-size="9">7</text><text x="62.3" y="12.03" text-anchor="end" opacity="0.6" font-size="9">8</text><line x1="26.0" y1="53.2" x2="308.0" y2="197.4" stroke="#3b5bdb" stroke-width="2"/><text x="74.3" y="61.4" fill="#3b5bdb" font-size="11">y=−x+5</text><line x1="46.1" y1="218.0" x2="247.6" y2="12.0" stroke="#e8590c" stroke-width="2"/><text x="211.3" y="61.4" fill="#e8590c" font-size="11">y=2x−1</text><circle cx="146.9" cy="115.0" r="3.2" fill="#e03131"/><text x="146.96" y="109.0" font-size="10.5">(2, 3)</text></svg>
<p>두 직선 $y=-x+5$ 와 $y=2x-1$ 의 교점은 $(2,\ 3)$ 이에요. 좌표를 두 식에 넣어 보면 둘 다 성립해요.</p>

<div class="why"><strong class="label">왜 교점이 연립방정식의 해일까?</strong>
<p>교점은 <strong>두 직선 위에 동시에 있는 점</strong>이에요. 직선 위의 점은 그 직선의 방정식을 만족하므로 교점의 좌표는 두 방정식을 <strong>동시에 만족</strong>해요. 이것이 연립방정식의 해의 뜻과 같아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (일차방정식 → 일차함수)</strong>
<p class="exq">일차방정식 $2x+3y-6=0$ 의 그래프의 기울기, $x$ 절편, $y$ 절편을 구하시오.</p>
<div class="exa">
<p>$y$ 에 대해 풀면 $3y=-2x+6$ → $y=-\dfrac23x+2$</p>
<p>기울기 $-\dfrac23$, $y$ 절편 $2$ 예요. $y=0$ 을 넣으면 $2x=6$ 이므로 $x$ 절편은 $3$ 이에요.</p>
<p><strong>답: 기울기 $-\dfrac23$, $x$ 절편 3, $y$ 절편 2</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (그래프가 지나는 점)</strong>
<p class="exq">일차방정식 $2x-y=k$ 의 그래프가 점 $(1,\ -3)$ 을 지날 때 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>$x=1,\ y=-3$ 을 넣으면 $k=2\times1-(-3)=2+3=5$</p>
<p><strong>답: 5</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (축에 평행한 직선)</strong>
<p class="exq">(1) 두 점 $(-2,\ 3),\ (4,\ 3)$ (2) 두 점 $(2,\ -1),\ (2,\ 5)$ 를 지나는 직선의 방정식을 각각 구하시오.</p>
<div class="exa">
<p>(1) $y$ 좌표가 모두 $3$ 으로 같으니 $x$ 가 변해도 $y=3$ 인 가로선이에요. → $y=3$</p>
<p>(2) $x$ 좌표가 모두 $2$ 로 같으니 세로선이에요. → $x=2$ (이 직선은 $y=ax+b$ 꼴로 쓸 수 없어서 일차함수가 아니에요.)</p>
<p><strong>답: (1) $y=3$ (2) $x=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (교점의 좌표)</strong>
<p class="exq">두 일차방정식 $x+y=5,\ 2x-y=1$ 의 그래프의 교점의 좌표를 구하시오.</p>
<div class="exa">
<p>연립방정식으로 풀어요. 두 식을 더하면 $3x=6$ → $x=2$</p>
<p>$x+y=5$ 에 넣으면 $y=3$ → 교점 $(2,\ 3)$ (검산: $2\times2-3=1$ ✓)</p>
<p><strong>답: $(2,\ 3)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (해가 없을 조건)</strong>
<p class="exq">연립방정식 $\begin{cases}2x+y=3\\ 4x+ky=5\end{cases}$ 의 해가 없을 때, 상수 $k$ 의 값을 구하시오.</p>
<div class="exa">
<p>해가 없으려면 두 직선이 <strong>평행</strong>(기울기 같고 $y$ 절편 달라야)해요.</p>
<p>둘째 식의 $x$ 계수 $4$ 는 첫째 식의 $2$ 배이므로 $y$ 계수도 $2$ 배: $k=2$</p>
<p>이때 둘째 식은 $4x+2y=5$, 첫째 식의 $2$ 배는 $4x+2y=6$ 이라 상수항이 달라 평행이에요(일치 아님). ✓</p>
<p><strong>답: $k=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (활용 1 — 기온)</strong>
<p class="exq">지면의 기온이 $20^\circ\text{C}$ 이고 높이가 $1\text{ km}$ 높아질 때마다 기온이 $6^\circ\text{C}$ 씩 낮아진다. 높이 $x\text{ km}$ 에서의 기온을 $y^\circ\text{C}$ 라 할 때, (1) $y$ 를 $x$ 의 식으로 나타내고 (2) $2.5\text{ km}$ 에서의 기온과 (3) 기온이 $-10^\circ\text{C}$ 인 높이를 구하시오.</p>
<div class="exa">
<p>(1) 처음 값 $20$ 에서 $x$ 마다 $6$ 씩 줄어요. → $y=-6x+20$</p>
<p>(2) $x=2.5$: $y=-15+20=5$ → $5^\circ\text{C}$</p>
<p>(3) $-10=-6x+20$ → $6x=30$ → $x=5$ → $5\text{ km}$</p>
<p><strong>답: (1) $y=-6x+20$ (2) $5^\circ\text{C}$ (3) $5\text{ km}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (활용 2 — 용수철)</strong>
<p class="exq">길이가 $15\text{ cm}$ 인 용수철에 $1\text{ g}$ 짜리 추를 하나 달 때마다 $2\text{ cm}$ 씩 늘어난다. 추의 무게를 $x\text{ g}$, 용수철의 길이를 $y\text{ cm}$ 라 할 때 식과, 길이가 $41\text{ cm}$ 가 되는 추의 무게를 구하시오.</p>
<div class="exa">
<p>처음 길이 $15$ 에서 $x$ 마다 $2$ 씩 늘어나므로 $y=2x+15$</p>
<p>$41=2x+15$ → $2x=26$ → $x=13$</p>
<p><strong>답: $y=2x+15$, $13\text{ g}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y$ 에 대해 풀 때 <strong>모든 항을 $y$ 의 계수로 나누는 것</strong>을 빼먹어요. $3y=-2x+6$ 에서 $y=-2x+6$ 으로 쓰면 틀려요.</li>
<li>$x=2$ 를 일차함수라 생각해요. $y=ax+b$ 꼴이 아니므로 일차함수가 아니에요.</li>
<li>활용 문제에서 <strong>변하는 양</strong>($x$ 앞의 계수)과 <strong>처음 값</strong>(상수항)을 바꿔 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>활용 문제 공식</strong>: (처음 값) + (변화율) $\times x$ 로 식을 먼저 세우면 나머지는 대입 한 번이에요. 줄어들면 변화율에 $-$ 를 붙여요.</p>
<p><strong>교점</strong>은 두 식에서 $y$ 를 같게 놓거나(대입) 한 문자를 없애서(가감) 구해요.</p>
<p><strong>해가 없다/무수히 많다</strong> 조건은 계수의 비로 확인: 계수끼리 비가 같고 상수항 비는 다르면 해가 없고, 모두 같으면 무수히 많아요.</p>`
      },

      /* ───────── 4. 일차함수 한눈에 정리 ───────── */
      {
        title: '일차함수 한눈에 정리하기',
        body: r`
<p class="lead-line">지금까지 배운 내용을 표 하나로 정리하고, 여러 개념이 섞인 문제도 풀어 봐요.</p>

<div class="def"><strong class="label">핵심 정리표</strong>
<table>
<tr><th>구하는 것</th><th>방법</th></tr>
<tr><td>함숫값 $f(a)$</td><td>$x$ 자리에 $a$ 대입</td></tr>
<tr><td>기울기</td><td>$\dfrac{y\text{의 증가량}}{x\text{의 증가량}}$</td></tr>
<tr><td>$y$ 절편 / $x$ 절편</td><td>$x=0$ 대입 / $y=0$ 대입</td></tr>
<tr><td>평행이동</td><td>$y$ 축: $+m$ / $x$ 축: $x\to x-n$</td></tr>
<tr><td>식 구하기</td><td>$y=a(x-p)+q$ (기울기+한 점), 두 점은 기울기 먼저</td></tr>
<tr><td>교점</td><td>연립방정식의 해</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 1 (기울기와 점으로 식 → 넓이)</strong>
<p class="exq">기울기가 $-\dfrac12$ 이고 점 $(2,\ 3)$ 을 지나는 직선과 두 좌표축으로 둘러싸인 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$y=-\dfrac12(x-2)+3=-\dfrac12x+4$ 예요.</p>
<p>$y$ 절편 $4$, $x$ 절편은 $0=-\dfrac12x+4$ → $x=8$</p>
<p>넓이 $=\dfrac12\times8\times4=16$</p>
<p><strong>답: 16</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (두 점 + 평행이동)</strong>
<p class="exq">일차함수 $y=ax+b$ 의 그래프가 두 점 $(-2,\ 0),\ (0,\ 4)$ 를 지난다. 이 그래프를 $y$ 축의 방향으로 $-6$ 만큼 평행이동한 그래프의 $x$ 절편을 구하시오.</p>
<div class="exa">
<p>$y$ 절편이 $4$ 이므로 $b=4$, $a=\dfrac{4-0}{0-(-2)}=2$ → $y=2x+4$</p>
<p>평행이동하면 $y=2x+4-6=2x-2$, $y=0$ 이면 $x=1$</p>
<p><strong>답: 1</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (교점을 지나는 직선)</strong>
<p class="exq">두 직선 $y=x+1,\ y=-2x+7$ 의 교점을 지나고 기울기가 $3$ 인 직선의 식을 구하시오.</p>
<div class="exa">
<p>$x+1=-2x+7$ → $3x=6$ → $x=2$, $y=3$ → 교점 $(2,\ 3)$</p>
<p>$y=3(x-2)+3=3x-3$ (검산: $x=2$ 일 때 $3$ ✓)</p>
<p><strong>답: $y=3x-3$</strong></p>
</div></div>

<div class="warn"><strong class="label">시험 전 점검 목록</strong>
<ul>
<li>식을 구한 뒤 <strong>주어진 점을 대입해 검산</strong>했나요?</li>
<li>평행이동의 방향($x$ 축, $y$ 축)과 부호를 확인했나요?</li>
<li>넓이는 <strong>절댓값</strong>으로 계산했나요?</li>
<li>$x=p$ 꼴은 일차함수가 아니라는 것을 기억하나요?</li>
</ul>
</div>`,
        tip: r`
<p><strong>문제를 만나면</strong> "주어진 조건이 무엇인가 → $a,\ b$ 중 무엇을 먼저 구할까?" 순서로 생각해 보세요.</p>
<p>도형 넓이 문제는 <strong>절편 두 개</strong>가 키포인트예요. 식을 구한 다음 절편부터 뽑아요.</p>`
      }
    ],
    examples: [
      {
        q: r`일차함수 $f(x)=-3x+7$ 에서 $f(-2)-f(1)$ 의 값을 구하시오.`,
        a: r`<p>$f(-2)=-3\times(-2)+7=13$, $f(1)=-3+7=4$</p><p>$f(-2)-f(1)=13-4=9$</p><p><strong>답: 9</strong></p>`
      },
      {
        q: r`일차함수 $y=-\dfrac23x+4$ 의 그래프와 두 좌표축으로 둘러싸인 삼각형의 넓이를 구하시오.`,
        a: r`<p>$y$ 절편은 $4$, $x$ 절편은 $0=-\dfrac23x+4$ 에서 $x=6$ 이에요.</p><p>넓이 $=\dfrac12\times6\times4=12$</p><p><strong>답: 12</strong></p>`
      },
      {
        q: r`두 점 $(-2,\ -3),\ (4,\ 9)$ 를 지나는 일차함수의 식을 구하시오.`,
        a: r`<p>기울기 $\dfrac{9-(-3)}{4-(-2)}=\dfrac{12}{6}=2$</p><p>$y=2x+b$ 에 $(4,\ 9)$ 를 넣으면 $9=8+b$ → $b=1$</p><p>검산: $(-2,\ -3)$ → $-4+1=-3$ ✓</p><p><strong>답: $y=2x+1$</strong></p>`
      },
      {
        q: r`일차방정식 $3x-2y=12$ 의 그래프의 기울기, $x$ 절편, $y$ 절편을 구하시오.`,
        a: r`<p>$-2y=-3x+12$ → $y=\dfrac32x-6$</p><p>기울기 $\dfrac32$, $y$ 절편 $-6$, $x$ 절편은 $y=0$ 에서 $3x=12$ → $4$</p><p><strong>답: 기울기 $\dfrac32$, $x$ 절편 4, $y$ 절편 $-6$</strong></p>`
      },
      {
        q: r`두 일차방정식 $y=2x-1,\ x+y=8$ 의 그래프의 교점의 좌표를 구하시오.`,
        a: r`<p>$y=2x-1$ 을 $x+y=8$ 에 대입하면 $x+2x-1=8$ → $3x=9$ → $x=3$</p><p>$y=2\times3-1=5$ → 교점 $(3,\ 5)$</p><p><strong>답: $(3,\ 5)$</strong></p>`
      },
      {
        q: r`일차함수 $y=-x+2$ 의 그래프를 $x$ 축의 방향으로 $3$ 만큼 평행이동한 그래프의 식과 $y$ 절편을 구하시오.`,
        a: r`<p>$x$ 대신 $(x-3)$ 을 넣어요: $y=-(x-3)+2=-x+5$</p><p>$y$ 절편은 $5$ 예요.</p><p><strong>답: $y=-x+5$, $y$ 절편 5</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'figure', no: 6, part: '기하', title: '삼각형과 사각형의 성질',
    summary: '이등변삼각형, 직각삼각형의 합동, 외심과 내심, 평행사변형, 여러 가지 사각형',
    sections: [      /* ───────── 0. 이등변삼각형의 성질 ───────── */
      {
        title: '이등변삼각형의 성질',
        body: r`
<p class="lead-line">이등변삼각형은 <strong>두 변이 같으면 두 각도 같다</strong>는 한 줄만 기억하면 돼요. 변을 알면 각을, 각을 알면 변을 바로 알 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>이등변삼각형</strong>: 두 변의 길이가 같은 삼각형이에요. (이등 = 둘이 같다)</li>
<li><strong>꼭지각</strong>: 길이가 같은 두 변 <strong>사이의 각</strong>이에요. 그림에서는 $\angle A$ 예요.</li>
<li><strong>밑변</strong>: 꼭지각의 맞은편 변 $\overline{BC}$, <strong>밑각</strong>: 밑변의 양 끝 각 $\angle B$, $\angle C$ 예요.</li>
</ul>
</div>

<svg viewBox="0 0 220 185" width="250" role="img" aria-label="이등변삼각형 ABC 와 꼭지각의 이등분선 AD" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="110.0,25.0 35.0,150.0 185.0,150.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="110.0" y1="25.0" x2="110.0" y2="150.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="76.8" y1="90.1" x2="68.2" y2="84.9" stroke="currentColor" stroke-width="1.6"/><line x1="151.8" y1="84.9" x2="143.2" y2="90.1" stroke="currentColor" stroke-width="1.6"/><polyline points="110.0,140.0 120.0,140.0 120.0,150.0" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="110.0" y="16.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="23.4" y="162.8" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="196.6" y="162.8" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="110.0" y="172.0" font-size="14" fill="currentColor" text-anchor="middle">D</text></svg>

<div class="formula">
$$\overline{AB}=\overline{AC}\ \Longleftrightarrow\ \angle B=\angle C\qquad(\text{두 밑각의 크기가 같다})$$
$$\angle B=\angle C=\dfrac{180^\circ-\angle A}{2}$$
$$\text{꼭지각의 이등분선은 밑변을 }\textbf{수직이등분}\text{한다:}\quad \overline{BD}=\overline{CD},\ \ \overline{AD}\perp\overline{BC}$$
$$\text{(외각)}\ \angle ACD=\angle A+\angle B\quad(D\text{ 는 }BC\text{ 의 연장선 위의 점})$$
</div>
<ul>
<li>"변이 같다 → 각이 같다"와 반대로 "<strong>두 각이 같으면 두 변도 같다</strong>"도 성립해요. 이게 <strong>이등변삼각형이 되는 조건</strong>이에요.</li>
<li>같은 각의 <strong>맞은편 변</strong>끼리 길이가 같아요. $\angle A=\angle B$ 이면 $\overline{BC}=\overline{CA}$ 예요.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>꼭지각 $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 해요.</p>
<p>$\triangle ABD$ 와 $\triangle ACD$ 에서 ① $\overline{AB}=\overline{AC}$ (가정), ② $\angle BAD=\angle CAD$ (이등분), ③ $\overline{AD}$ 는 공통 → <strong>SAS 합동</strong>이에요.</p>
<p>합동인 도형의 대응하는 부분은 같으니까 $\angle B=\angle C$, $\overline{BD}=\overline{CD}$, $\angle ADB=\angle ADC$ 예요. 그런데 $\angle ADB+\angle ADC=180^\circ$ 이므로 각각 $90^\circ$ 예요. 그래서 꼭지각의 이등분선은 밑변을 수직이등분해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (밑각 구하기)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle A=84^\circ$ 일 때 $\angle B$ 의 크기는?</p>
<div class="exa"><p>두 밑각이 같으므로 $\angle B=\angle C$ 이고, 삼각형의 세 각의 합은 $180^\circ$ 예요.</p>
<p>$\angle B=\dfrac{180^\circ-84^\circ}{2}=\dfrac{96^\circ}{2}=48^\circ$</p>
<p><strong>답: $48^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (꼭지각 구하기)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle B=54^\circ$ 일 때 $\angle A$ 의 크기는?</p>
<div class="exa"><p>$\angle C=\angle B=54^\circ$ 이므로 $\angle A=180^\circ-54^\circ\times2=72^\circ$ 예요.</p>
<p><strong>답: $72^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (꼭지각의 이등분선)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 하자. $\overline{BC}=28\text{ cm}$ 일 때 $\overline{BD}$ 의 길이와 $\angle ADB$ 의 크기는?</p>
<div class="exa"><p>꼭지각의 이등분선은 밑변을 수직이등분해요.</p>
<p>$\overline{BD}=\dfrac{28}{2}=14\text{ cm}$, $\angle ADB=90^\circ$</p>
<p><strong>답: $14\text{ cm}$, $90^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (둘레로 변 구하기)</strong>
<p class="exq">$\overline{AB}=\overline{AC}=17\text{ cm}$ 인 이등변삼각형 $ABC$ 의 둘레가 $48\text{ cm}$ 일 때 $\overline{BC}$ 의 길이는?</p>
<div class="exa"><p>둘레 $=\overline{AB}+\overline{AC}+\overline{BC}$ 이므로 $17+17+\overline{BC}=48$ 이에요.</p>
<p>$\overline{BC}=48-34=14\text{ cm}$</p>
<p><strong>답: $14\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (이등변삼각형이 되는 조건)</strong>
<p class="exq">삼각형 $ABC$ 에서 $\angle A=\angle B=80^\circ$ 일 때 길이가 같은 두 변은?</p>
<div class="exa"><p>같은 두 각의 <strong>맞은편</strong> 변이 같아요. $\angle A$ 의 맞은편은 $\overline{BC}$, $\angle B$ 의 맞은편은 $\overline{CA}$ 예요.</p>
<p><strong>답: $\overline{BC}=\overline{CA}$</strong> (꼭지각은 $\angle C=20^\circ$)</p></div></div>

<div class="ex"><strong class="label">예시 6 (외각 이용)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\overline{BA}$ 의 연장선 위에 점 $E$ 를 잡았더니 $\angle CAE=120^\circ$ 였다. $\angle B$ 의 크기는?</p>
<div class="exa"><p>$\angle CAE$ 는 $\angle A$ 의 외각이에요. $\angle BAC=180^\circ-120^\circ=60^\circ$ 예요.</p>
<p>$\angle B=\dfrac{180^\circ-60^\circ}{2}=60^\circ$ (정삼각형이 돼요)</p>
<p>또는 외각의 성질로 $\angle CAE=\angle B+\angle C=2\angle B$ 이므로 $\angle B=60^\circ$ 예요.</p>
<p><strong>답: $60^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (이등변삼각형 속의 이등변삼각형)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$, $\angle A=30^\circ$ 인 삼각형 $ABC$ 의 변 $AC$ 위에 $\overline{BC}=\overline{BD}$ 가 되도록 점 $D$ 를 잡을 때 $\angle ABD$ 의 크기는?</p>
<div class="exa"><p>$\angle B=\angle C=\dfrac{180^\circ-30^\circ}{2}=75^\circ$.</p>
<p>$\triangle BCD$ 에서 $\overline{BC}=\overline{BD}$ 이므로 $\angle BDC=\angle C=75^\circ$ 이고, $\angle CBD=180^\circ-75^\circ\times2=30^\circ$.</p>
<p>$\angle ABD=\angle ABC-\angle CBD=75^\circ-30^\circ=45^\circ$</p>
<p><strong>답: $45^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (이등변삼각형의 넓이)</strong>
<p class="exq">$\overline{AB}=\overline{AC}=17\text{ cm}$, $\overline{BC}=16\text{ cm}$ 인 이등변삼각형의 넓이는?</p>
<div class="exa"><p>꼭짓점 $A$ 에서 밑변에 수선을 그으면 $\overline{BD}=8\text{ cm}$ 이고 $\triangle ABD$ 는 직각삼각형이에요.</p>
<p>높이 $\overline{AD}=\sqrt{17^2-8^2}=\sqrt{225}=15\text{ cm}$ (피타고라스 정리는 8단원에서 자세히 배워요)</p>
<p>넓이 $=\dfrac12\times16\times15=120\text{ cm}^2$</p>
<p><strong>답: $120\text{ cm}^2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 9 (가능한 꼭지각)</strong>
<p class="exq">이등변삼각형의 한 내각이 $123^\circ$ 일 때 꼭지각의 크기는?</p>
<div class="exa"><p>같은 두 밑각은 둘 다 $90^\circ$ 보다 작아야 해요. (둘이 $90^\circ$ 이상이면 합이 $180^\circ$ 이상이 되니까요.)</p>
<p>그래서 $123^\circ$ 는 밑각이 될 수 없고 <strong>꼭지각</strong>이에요. 밑각은 $\dfrac{180^\circ-123^\circ}{2}=28.5^\circ$ 예요.</p>
<p><strong>답: $123^\circ$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"내각이 $50^\circ$ 인 이등변삼각형"이라고 하면 $50^\circ$ 가 <strong>꼭지각일 수도, 밑각일 수도</strong> 있어요. 꼭지각이면 밑각은 $65^\circ$, 밑각이면 꼭지각은 $80^\circ$ 예요. 경우를 나눠서 모두 구하세요.</li>
<li>밑각을 구할 때 $180^\circ-\angle A$ 만 하고 <strong>2로 나누는 것</strong>을 잊어요.</li>
<li>같은 각의 "맞은편 변"이 아니라 "이웃한 변"이 같다고 착각해요. $\angle A=\angle B$ 이면 같은 변은 $\overline{BC}=\overline{CA}$ 예요.</li>
<li>꼭지각이 어느 점인지 확인하지 않고 $\angle B=\angle C$ 를 써요. <strong>같은 두 변이 만나는 점</strong>이 꼭지점이에요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>이등변삼각형 문제는 "같은 변 찾기 → 같은 각 표시 → 삼각형 내각의 합"</strong> 순서로 풀어요. 그림 위에 같은 변에 짧은 선(눈금)을 그려 두면 실수가 줄어요.</p>
<ul>
<li>이등변삼각형 안에 또 이등변삼각형이 숨어 있는지 찾아보세요. 변이 같다고 주어진 곳마다 밑각이 같아요.</li>
<li>외각 한 개는 "이웃하지 않는 두 내각의 합"이에요. 이등변삼각형이면 외각 $=2\times$(밑각) 이 돼요.</li>
<li>꼭지각의 이등분선 = 밑변의 수직이등분선 = 밑변에 내린 수선 = 밑변의 중선, 이 4가지가 모두 같은 선이에요.</li>
</ul>
`
      },
      /* ───────── 1. 직각삼각형의 합동 조건 ───────── */
      {
        title: '직각삼각형의 합동 조건',
        body: r`
<p class="lead-line">직각삼각형은 이미 한 각($90^\circ$)이 같으니까, <strong>두 가지만 더 같으면</strong> 합동이에요. 그 두 가지는 "빗변 + 한 예각(RHA)" 또는 "빗변 + 다른 한 변(RHS)"이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>빗변</strong>: 직각의 맞은편 변이에요. 직각삼각형에서 가장 긴 변이에요.</li>
<li><strong>RHA 합동</strong> (Right angle-Hypotenuse-Angle): 빗변의 길이와 <strong>한 예각의 크기</strong>가 각각 같은 두 직각삼각형</li>
<li><strong>RHS 합동</strong> (Right angle-Hypotenuse-Side): 빗변의 길이와 <strong>다른 한 변의 길이</strong>가 각각 같은 두 직각삼각형</li>
<li>복습: 일반 삼각형의 합동 조건은 <strong>SSS</strong>(세 변), <strong>SAS</strong>(두 변과 끼인각), <strong>ASA</strong>(한 변과 양 끝각) 세 가지예요.</li>
</ul>
</div>

<svg viewBox="0 0 330 170" width="340" role="img" aria-label="빗변과 한 예각이 같은 두 직각삼각형" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="20.0,40.0 135.0,135.0 20.0,135.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="190.0,40.0 305.0,135.0 190.0,135.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polyline points="20.0,125.0 30.0,125.0 30.0,135.0" fill="none" stroke="currentColor" stroke-width="1.4"/><polyline points="190.0,125.0 200.0,125.0 200.0,135.0" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="80.7" y1="83.6" x2="74.3" y2="91.4" stroke="currentColor" stroke-width="1.6"/><line x1="250.7" y1="83.6" x2="244.3" y2="91.4" stroke="currentColor" stroke-width="1.6"/><line x1="25.0" y1="85.0" x2="15.0" y2="85.0" stroke="currentColor" stroke-width="1.6"/><line x1="25.0" y1="90.0" x2="15.0" y2="90.0" stroke="currentColor" stroke-width="1.6"/><line x1="195.0" y1="85.0" x2="185.0" y2="85.0" stroke="currentColor" stroke-width="1.6"/><line x1="195.0" y1="90.0" x2="185.0" y2="90.0" stroke="currentColor" stroke-width="1.6"/><text x="8.0" y="32.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="8.0" y="148.0" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="148.0" y="150.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="178.0" y="32.0" font-size="14" fill="currentColor" text-anchor="middle">D</text><text x="178.0" y="148.0" font-size="14" fill="currentColor" text-anchor="middle">F</text><text x="318.0" y="150.0" font-size="14" fill="currentColor" text-anchor="middle">E</text></svg>

<div class="formula">
$$\angle C=\angle F=90^\circ,\ \ \overline{AB}=\overline{DE},\ \ \angle A=\angle D\ \Longrightarrow\ \triangle ABC\equiv\triangle DEF\ \ (\text{RHA})$$
$$\angle C=\angle F=90^\circ,\ \ \overline{AB}=\overline{DE},\ \ \overline{AC}=\overline{DF}\ \Longrightarrow\ \triangle ABC\equiv\triangle DEF\ \ (\text{RHS})$$
</div>
<ul>
<li>합동의 기호는 $\equiv$ 이고, <strong>대응하는 꼭짓점의 순서</strong>를 맞춰 써요. $\triangle ABC\equiv\triangle DEF$ 이면 $A$ 와 $D$, $B$ 와 $E$, $C$ 와 $F$ 가 대응해요.</li>
<li>RHS 에서 "다른 한 변"은 빗변이 아닌 변(밑변이든 높이든)을 말해요. <strong>빗변이 꼭 같아야 해요.</strong></li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>RHA</strong>: 직각삼각형의 두 예각의 합은 $90^\circ$ 예요. 한 예각이 같으면 나머지 예각도 같아요. 그러면 (한 변 = 빗변, 양 끝각이 같음) 이라서 <strong>ASA 합동</strong>이에요.</p>
<p><strong>RHS</strong>: 두 직각삼각형 $ABC$, $DEF$ 에서 $\overline{AB}=\overline{DE}$, $\overline{AC}=\overline{DF}$ 일 때, $\overline{AC}$ 와 $\overline{DF}$ 를 맞대어 붙이면 $\overline{BC}$ 와 $\overline{EF}$ 가 한 직선이 되어 큰 삼각형이 만들어져요. 이 삼각형은 두 변이 같은 이등변삼각형이라 두 밑각이 같고, 결국 RHA 로 합동임을 알 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (합동 조건 찾기)</strong>
<p class="exq">$\triangle ABC$ 와 $\triangle DEF$ 에서 $\angle C=\angle F=90^\circ$, $\angle A=\angle D=60^\circ$, $\angle B=\angle E$ 일 때 $\overline{AB}=\overline{DE}$ 이면 두 삼각형은 어떤 조건으로 합동일까?</p>
<div class="exa"><p>직각이 같고, 빗변 $\overline{AB}=\overline{DE}$, 한 예각 $\angle A=\angle D$ 가 같아요.</p>
<p><strong>답: RHA 합동</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (대응각 구하기)</strong>
<p class="exq">$\triangle PQR\equiv\triangle STU$ (RHA 합동)이고 $\angle R=\angle U=90^\circ$, $\angle P=28^\circ$ 일 때 $\angle T$ 의 크기는?</p>
<div class="exa"><p>$\angle Q=180^\circ-90^\circ-28^\circ=62^\circ$.</p>
<p>합동이면 대응각이 같아요. $Q$ 에 대응하는 꼭짓점은 $T$ 이므로 $\angle T=\angle Q$ 예요.</p>
<p><strong>답: $62^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (대응변 구하기)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\angle C=\angle F=90^\circ$, $\overline{AB}=\overline{DE}=34\text{ cm}$, $\overline{AC}=\overline{DF}=16\text{ cm}$ 일 때 $\overline{BC}$ 의 길이가 $30\text{ cm}$ 라면 $\overline{EF}$ 의 길이는?</p>
<div class="exa"><p>이 합동은 빗변 + 다른 한 변이 같으니까 <strong>RHS 합동</strong>이에요. $B$ 와 $E$, $C$ 와 $F$ 가 대응하니까 $\overline{BC}$ 와 $\overline{EF}$ 도 같아요.</p>
<p>(확인: $16^2+30^2=256+900=1156=34^2$ ✓)</p>
<p><strong>답: $30\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (각의 이등분선 위의 점)</strong>
<p class="exq">$\angle XOY$ 의 이등분선 위의 한 점 $P$ 에서 두 변 $OX$, $OY$ 에 내린 수선의 발을 각각 $A$, $B$ 라 하자. $\overline{OP}=25\text{ cm}$, $\overline{OA}=24\text{ cm}$ 일 때 $\overline{PB}$ 의 길이는?</p>
<div class="exa"><p>$\triangle OAP$ 와 $\triangle OBP$ 에서 ① $\angle OAP=\angle OBP=90^\circ$, ② $\overline{OP}$ 는 공통(빗변), ③ $\angle AOP=\angle BOP$ → <strong>RHA 합동</strong>이에요. 그래서 $\overline{PA}=\overline{PB}$.</p>
<p>$\triangle OAP$ 에서 $\overline{PA}=\sqrt{25^2-24^2}=\sqrt{49}=7\text{ cm}$ 이므로 $\overline{PB}=7\text{ cm}$ 예요.</p>
<p><strong>답: $7\text{ cm}$</strong> (각의 이등분선 위의 점은 두 변까지의 거리가 같아요)</p></div></div>

<div class="ex"><strong class="label">예시 5 (이등변삼각형에 내린 수선)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 의 꼭짓점 $A$ 에서 $\overline{BC}$ 에 내린 수선의 발을 $D$ 라 하자. $\angle BAD=23^\circ$, $\overline{BC}=12\text{ cm}$ 일 때 $\angle B$ 와 $\overline{BD}$ 는?</p>
<div class="exa"><p>$\triangle ABD$ 와 $\triangle ACD$ 에서 $\angle ADB=\angle ADC=90^\circ$, $\overline{AB}=\overline{AC}$ (빗변), $\overline{AD}$ 공통 → <strong>RHS 합동</strong>. 그래서 $\overline{BD}=\overline{CD}$ 예요.</p>
<p>$\overline{BD}=\dfrac{12}{2}=6\text{ cm}$, $\angle B=90^\circ-23^\circ=67^\circ$</p>
<p><strong>답: $\angle B=67^\circ$, $\overline{BD}=6\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (직각이등변삼각형과 합동)</strong>
<p class="exq">$\angle A=90^\circ$, $\overline{AB}=\overline{AC}$ 인 직각이등변삼각형 $ABC$ 의 꼭짓점 $A$ 를 지나는 직선 $l$ 이 삼각형과 만나지 않는다. $B$, $C$ 에서 $l$ 에 내린 수선의 발을 각각 $D$, $E$ 라 하자. $\overline{BD}=5\text{ cm}$, $\overline{CE}=3\text{ cm}$ 일 때 $\overline{DE}$ 의 길이는?</p>
<div class="exa"><p>$\triangle ABD$ 와 $\triangle CAE$ 에서 ① $\angle ADB=\angle CEA=90^\circ$, ② $\overline{AB}=\overline{CA}$ (빗변), ③ $\angle ABD=90^\circ-\angle BAD=\angle CAE$ → <strong>RHA 합동</strong>이에요.</p>
<p>그래서 $\overline{AD}=\overline{CE}=3\text{ cm}$, $\overline{AE}=\overline{BD}=5\text{ cm}$.</p>
<p>$\overline{DE}=\overline{DA}+\overline{AE}=3+5=8\text{ cm}$</p>
<p><strong>답: $8\text{ cm}$</strong> (즉 $\overline{DE}=\overline{BD}+\overline{CE}$)</p></div></div>

<div class="ex"><strong class="label">예시 7 (정사각형과 합동)</strong>
<p class="exq">한 변의 길이가 $4\text{ cm}$ 인 정사각형 $ABCD$ 에서 변 $BC$ 위의 점 $E$, 변 $CD$ 위의 점 $F$ 가 $\overline{BE}=\overline{CF}=3\text{ cm}$ 를 만족한다. $\overline{AE}$ 와 $\overline{BF}$ 의 길이의 관계와 $\overline{AE}$ 의 길이는?</p>
<div class="exa"><p>$\triangle ABE$ 와 $\triangle BCF$ 에서 $\overline{AB}=\overline{BC}$, $\angle ABE=\angle BCF=90^\circ$, $\overline{BE}=\overline{CF}$ → <strong>SAS 합동</strong>. 그래서 $\overline{AE}=\overline{BF}$ 예요.</p>
<p>$\triangle ABE$ 는 직각삼각형이므로 $\overline{AE}=\sqrt{4^2+3^2}=5\text{ cm}$.</p>
<p><strong>답: $\overline{AE}=\overline{BF}=5\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (거리가 같은 점)</strong>
<p class="exq">$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 의 변 $BC$ 위의 점 $D$ 에서 $\overline{AB}$, $\overline{AC}$ 에 내린 수선의 발을 각각 $E$, $F$ 라 하자. $\overline{DE}=\overline{DF}$ 이고 $\overline{BC}=28\text{ cm}$ 일 때 $\overline{BD}$ 의 길이는?</p>
<div class="exa"><p>$\triangle AED$ 와 $\triangle AFD$ 에서 $\angle AED=\angle AFD=90^\circ$, $\overline{AD}$ 는 공통(빗변), $\overline{DE}=\overline{DF}$ → <strong>RHS 합동</strong>. 그래서 $\angle EAD=\angle FAD$, 즉 $\overline{AD}$ 는 $\angle A$ 의 이등분선이에요.</p>
<p>이등변삼각형에서 꼭지각의 이등분선은 밑변을 이등분하므로 $\overline{BD}=\dfrac{28}{2}=14\text{ cm}$.</p>
<p><strong>답: $14\text{ cm}$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"빗변이 같고 한 예각이 같다"에서 <strong>빗변을 빼먹고</strong> 다른 변만 비교하는 경우가 많아요. RHA, RHS 모두 <strong>빗변이 필수</strong>예요.</li>
<li>SSA(두 변과 끼인각이 아닌 각)는 일반 삼각형에서는 합동 조건이 <strong>아니에요</strong>. 직각삼각형일 때만 RHS 로 가능해요.</li>
<li>합동을 쓸 때 꼭짓점 순서를 바꿔 쓰면 대응이 틀려요. $\triangle ABC\equiv\triangle DEF$ 에서 $\angle B$ 에 대응하는 각은 $\angle E$ 예요.</li>
<li>"각이 3개 같다(AAA)"는 합동 조건이 아니에요. 모양만 같은 <strong>닮은 삼각형</strong>일 수 있어요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>"수선을 두 번 내렸다" 하면 RHA 또는 RHS 를 의심하세요.</strong> 두 삼각형이 <strong>공통인 빗변</strong>을 나눠 가지고 있으면 거의 틀림없이 합동이에요.</p>
<ul>
<li>증명에서는 "직각, 빗변, 한 변(또는 한 각)" 세 줄을 반드시 순서대로 써요. 이 세 줄을 쓰는 연습이 곧 점수예요.</li>
<li>각의 이등분선 위의 점은 <strong>그 각의 두 변에서 같은 거리</strong>에 있고, 반대로 두 변에서 같은 거리에 있는 점은 이등분선 위에 있어요. (예시 4, 8)</li>
<li>합동으로 길이를 옮기는 문제는 "$\overline{BD}=\overline{CE}$ 라서 $\overline{DE}=\overline{BD}+\overline{CE}$" 처럼 <strong>작은 선분을 합쳐서 큰 선분</strong>을 만들어요.</li>
</ul>
`
      },
      /* ───────── 2. 삼각형의 외심과 내심 ───────── */
      {
        title: '삼각형의 외심과 내심',
        body: r`
<p class="lead-line">삼각형의 <strong>외심</strong>은 "세 꼭짓점에서 같은 거리", <strong>내심</strong>은 "세 변에서 같은 거리"인 점이에요. 이름만 다르고 똑같이 거리가 같다는 점이 핵심이에요.</p>

<div class="def"><strong class="label">개념 (외심)</strong>
<ul>
<li><strong>외접원</strong>: 삼각형의 세 꼭짓점을 모두 지나는 원. 그 중심이 <strong>외심</strong>($O$)이에요.</li>
<li>외심은 세 변의 <strong>수직이등분선</strong>이 만나는 점이에요.</li>
<li>외심에서 세 꼭짓점까지의 거리는 모두 같아요. $\overline{OA}=\overline{OB}=\overline{OC}=R$ (외접원의 반지름)</li>
</ul>
</div>

<svg viewBox="0 0 240 210" width="260" role="img" aria-label="삼각형 ABC 의 외심 O 와 외접원" style="display:block;margin:10px auto;color:inherit;max-width:100%"><circle cx="117.7" cy="118.2" r="88.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4"/><polygon points="120.0,30.0 40.0,160.0 200.0,150.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="117.7" y1="118.2" x2="120.0" y2="30.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="117.7" y1="118.2" x2="40.0" y2="160.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="117.7" y1="118.2" x2="200.0" y2="150.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="117.7" cy="118.2" r="2.6" fill="currentColor"/><text x="129.7" y="134.2" font-size="14" fill="currentColor" text-anchor="middle">O</text><text x="120.3" y="23.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="29.4" y="170.7" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="211.2" y="159.3" font-size="14" fill="currentColor" text-anchor="middle">C</text></svg>

<div class="formula">
$$\overline{OA}=\overline{OB}=\overline{OC}=R$$
$$\angle OAB+\angle OBC+\angle OCA=90^\circ\quad(\text{예각삼각형})$$
$$\angle BOC=2\angle A\quad(\text{예각삼각형})$$
$$\text{직각삼각형: 외심은 빗변의 중점},\quad R=\dfrac{\text{빗변}}{2}$$
</div>

<div class="why"><strong class="label">왜 그럴까? (외심)</strong>
<p>$\overline{AB}$ 의 수직이등분선 위의 점은 $A$, $B$ 에서 같은 거리에 있고, $\overline{BC}$ 의 수직이등분선 위의 점은 $B$, $C$ 에서 같은 거리에 있어요. 두 수직이등분선이 만나는 점 $O$ 는 $\overline{OA}=\overline{OB}=\overline{OC}$ 예요.</p>
<p>$\triangle OAB$, $\triangle OBC$, $\triangle OCA$ 는 모두 두 변이 같은 이등변삼각형이에요. 그래서 밑각을 $\angle OAB=\angle OBA=x$, $\angle OBC=\angle OCB=y$, $\angle OCA=\angle OAC=z$ 로 두면, 삼각형 $ABC$ 의 세 각의 합이 $2x+2y+2z=180^\circ$, 즉 $x+y+z=90^\circ$ 예요. 또 $\angle BOC=180^\circ-2y=2(x+z)=2\angle A$ 예요.</p>
</div>

<div class="def"><strong class="label">개념 (내심)</strong>
<ul>
<li><strong>내접원</strong>: 삼각형의 세 변에 모두 접하는 원. 그 중심이 <strong>내심</strong>($I$)이에요.</li>
<li>내심은 세 내각의 <strong>이등분선</strong>이 만나는 점이에요.</li>
<li>내심에서 세 변까지의 거리는 모두 같고, 그 값이 내접원의 반지름 $r$ 이에요. 접점은 변에 내린 수선의 발이에요.</li>
</ul>
</div>

<svg viewBox="0 0 240 200" width="260" role="img" aria-label="삼각형 ABC 의 내심 I 와 내접원" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="105.0,25.0 30.0,165.0 210.0,165.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="111.9" cy="116.0" r="49.0" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="111.9" y1="116.0" x2="105.0" y2="25.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="111.9" y1="116.0" x2="30.0" y2="165.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="111.9" y1="116.0" x2="210.0" y2="165.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="111.9" cy="165.0" r="2.6" fill="currentColor"/><circle cx="151.1" cy="86.5" r="2.6" fill="currentColor"/><circle cx="68.7" cy="92.8" r="2.6" fill="currentColor"/><circle cx="111.9" cy="116.0" r="2.6" fill="currentColor"/><text x="123.9" y="110.0" font-size="14" fill="currentColor" text-anchor="middle">I</text><text x="104.1" y="18.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="19.7" y="176.2" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="220.7" y="175.4" font-size="14" fill="currentColor" text-anchor="middle">C</text></svg>

<div class="formula">
$$\angle IAB=\angle IAC=\tfrac12\angle A,\ \ \angle IBC=\angle IBA=\tfrac12\angle B,\ \ \angle ICA=\angle ICB=\tfrac12\angle C$$
$$\angle BIC=90^\circ+\tfrac12\angle A$$
$$S=\tfrac12\,r\,(a+b+c)\quad(\text{삼각형의 넓이 = }\tfrac12\times\text{내접원 반지름}\times\text{둘레})$$
$$\text{직각삼각형: }r=\dfrac{a+b-c}{2}\ \ (c\text{ 는 빗변})$$
$$\text{접선의 길이: }\overline{AD}=\overline{AF},\ \overline{BD}=\overline{BE},\ \overline{CE}=\overline{CF}$$
</div>

<div class="why"><strong class="label">왜 그럴까? (내심)</strong>
<p><strong>$\angle BIC=90^\circ+\tfrac12\angle A$</strong>: $\angle IBC+\angle ICB=\tfrac12(\angle B+\angle C)=\tfrac12(180^\circ-\angle A)=90^\circ-\tfrac12\angle A$ 이므로 $\angle BIC=180^\circ-(90^\circ-\tfrac12\angle A)=90^\circ+\tfrac12\angle A$ 예요.</p>
<p><strong>$S=\tfrac12 r(a+b+c)$</strong>: 내심 $I$ 에서 세 꼭짓점을 이으면 삼각형이 3조각으로 나뉘어요. 각 조각의 높이가 모두 $r$ 이라서 넓이는 $\tfrac12ra+\tfrac12rb+\tfrac12rc$ 예요.</p>
<p><strong>접선의 길이</strong>: $\triangle AID$ 와 $\triangle AIF$ 는 $\overline{AI}$ 가 공통(빗변), $\overline{ID}=\overline{IF}=r$ → RHS 합동이라서 $\overline{AD}=\overline{AF}$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (외심의 거리)</strong>
<p class="exq">삼각형 $ABC$ 의 외심을 $O$ 라 하자. $\overline{OA}=13\text{ cm}$ 일 때 $\overline{OB}+\overline{OC}$ 의 길이는?</p>
<div class="exa"><p>외심에서 세 꼭짓점까지의 거리는 같아요. $\overline{OB}=\overline{OC}=13\text{ cm}$.</p>
<p><strong>답: $26\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (직각삼각형의 외접원)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 의 빗변 $\overline{AB}$ 의 길이가 $38\text{ cm}$ 일 때 외접원의 반지름은?</p>
<div class="exa"><p>직각삼각형의 외심은 빗변의 중점이에요. 그래서 반지름은 빗변의 반이에요.</p>
<p>$R=\dfrac{38}{2}=19\text{ cm}$</p>
<p><strong>답: $19\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (외심과 각)</strong>
<p class="exq">삼각형 $ABC$ 의 외심 $O$ 에 대하여 $\angle A=69^\circ$ 일 때 $\angle BOC$ 의 크기는? 또 $\angle OAB=25^\circ$, $\angle OBC=33^\circ$ 일 때 $\angle OCA$ 의 크기는?</p>
<div class="exa"><p>① $\angle BOC=2\angle A=2\times69^\circ=138^\circ$.</p>
<p>② 세 밑각의 합이 $90^\circ$ 이므로 $\angle OCA=90^\circ-25^\circ-33^\circ=32^\circ$.</p>
<p><strong>답: $138^\circ$, $32^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (내심과 각)</strong>
<p class="exq">삼각형 $ABC$ 의 내심 $I$ 에 대하여 $\angle IBC=20^\circ$, $\angle ICA=50^\circ$ 일 때 $\angle IAB$ 의 크기는?</p>
<div class="exa"><p>내심은 각의 이등분선의 교점이므로 $\angle IBA=\angle IBC=20^\circ$, $\angle ICB=\angle ICA=50^\circ$.</p>
<p>$\angle IAB=\tfrac12\angle A$ 이고 $\tfrac12(\angle A+\angle B+\angle C)=90^\circ$ 이므로 $\angle IAB=90^\circ-20^\circ-50^\circ=20^\circ$.</p>
<p><strong>답: $20^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (∠BIC 구하기)</strong>
<p class="exq">삼각형 $ABC$ 의 내심 $I$ 에서 $\angle A=62^\circ$ 일 때 $\angle BIC$ 는? 또 $\angle B=70^\circ$, $\angle C=52^\circ$ 일 때 $\angle BIC$ 는?</p>
<div class="exa"><p>① $\angle BIC=90^\circ+\tfrac12\times62^\circ=121^\circ$.</p>
<p>② $\angle A=180^\circ-70^\circ-52^\circ=58^\circ$ 이므로 $\angle BIC=90^\circ+29^\circ=119^\circ$. (또는 $180^\circ-35^\circ-26^\circ=119^\circ$)</p>
<p><strong>답: $121^\circ$, $119^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (내접원의 반지름)</strong>
<p class="exq">$\overline{BC}=5\text{ cm}$, $\overline{CA}=12\text{ cm}$, $\overline{AB}=13\text{ cm}$ 인 직각삼각형 $ABC$ ($\angle C=90^\circ$)의 내접원의 반지름은?</p>
<div class="exa"><p>직각삼각형 공식 $r=\dfrac{a+b-c}{2}=\dfrac{5+12-13}{2}=2\text{ cm}$.</p>
<p>검산: 넓이 $\tfrac12\times5\times12=30$ 이고 $\tfrac12 r(a+b+c)=\tfrac12\times2\times30=30$ ✓</p>
<p><strong>답: $2\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 7 (넓이 공식)</strong>
<p class="exq">내접원의 반지름이 $8\text{ cm}$, 둘레가 $52\text{ cm}$ 인 삼각형의 넓이는?</p>
<div class="exa"><p>$S=\tfrac12\times r\times(\text{둘레})=\tfrac12\times8\times52=208\text{ cm}^2$</p>
<p><strong>답: $208\text{ cm}^2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 8 (접선의 길이)</strong>
<p class="exq">삼각형 $ABC$ 의 내접원이 변 $AB$, $BC$, $CA$ 와 만나는 점을 각각 $D$, $E$, $F$ 라 하자. $\overline{AB}=13$, $\overline{BC}=14$, $\overline{CA}=15$ 일 때 $\overline{AD}$ 의 길이는?</p>
<div class="exa"><p>$\overline{AD}=\overline{AF}=x$, $\overline{BD}=\overline{BE}=y$, $\overline{CE}=\overline{CF}=z$ 라 하면 $x+y=13$, $y+z=14$, $z+x=15$ 예요.</p>
<p>세 식을 모두 더하면 $2(x+y+z)=42$ → $x+y+z=21$. 그래서 $x=21-14=7$, $y=6$, $z=8$.</p>
<p><strong>답: $\overline{AD}=7$</strong> ($\overline{BD}=6$, $\overline{CE}=8$)</p></div></div>

<div class="ex"><strong class="label">예시 9 (외접원과 내접원의 넓이)</strong>
<p class="exq">$\overline{BC}=3$, $\overline{CA}=4$, $\overline{AB}=5$ 인 직각삼각형의 외접원과 내접원의 넓이의 합은?</p>
<div class="exa"><p>외접원의 반지름 $R=\dfrac52$, 내접원의 반지름 $r=\dfrac{3+4-5}{2}=1$.</p>
<p>넓이의 합 $=\pi\left(\dfrac52\right)^2+\pi\times1^2=\dfrac{25}{4}\pi+\pi=\dfrac{29}{4}\pi$</p>
<p><strong>답: $\dfrac{29}{4}\pi$</strong></p></div></div>

<div class="ex"><strong class="label">예시 10 (정삼각형)</strong>
<p class="exq">한 변의 길이가 $30\text{ cm}$ 인 정삼각형의 외접원의 반지름과 내접원의 반지름의 합은? (정삼각형은 외심과 내심이 일치해요)</p>
<div class="exa"><p>높이 $=\dfrac{\sqrt3}{2}\times30=15\sqrt3$. 외심(=내심=무게중심)은 높이를 $2:1$ 로 나누므로 $R=\dfrac23\times15\sqrt3=10\sqrt3$, $r=\dfrac13\times15\sqrt3=5\sqrt3$.</p>
<p>합 $=10\sqrt3+5\sqrt3=15\sqrt3$</p>
<p><strong>답: $15\sqrt3\text{ cm}$</strong> (항상 $R=2r$)</p></div></div>

<div class="ex"><strong class="label">예시 11 (내심을 지나는 평행선)</strong>
<p class="exq">삼각형 $ABC$ 의 내심 $I$ 를 지나고 $\overline{BC}$ 에 평행한 직선이 $\overline{AB}$, $\overline{AC}$ 와 만나는 점을 각각 $D$, $E$ 라 하자. $\overline{AB}=13\text{ cm}$, $\overline{AC}=10\text{ cm}$, $\overline{BC}=11\text{ cm}$ 일 때 삼각형 $ADE$ 의 둘레는?</p>
<div class="exa"><p>$\overline{DE}\parallel\overline{BC}$ 이므로 $\angle DIB=\angle IBC$ (엇각). 그런데 $\angle IBC=\angle IBD$ (이등분) 이므로 $\angle DIB=\angle DBI$ 이고, $\triangle DBI$ 는 이등변삼각형이에요. 그래서 $\overline{DI}=\overline{DB}$. 같은 이유로 $\overline{EI}=\overline{EC}$.</p>
<p>둘레 $=\overline{AD}+\overline{DE}+\overline{EA}=\overline{AD}+(\overline{DB}+\overline{EC})+\overline{EA}=\overline{AB}+\overline{AC}=13+10=23\text{ cm}$</p>
<p><strong>답: $23\text{ cm}$</strong> ($\overline{BC}$ 의 길이와 상관없어요!)</p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>외심과 내심을 헷갈려요. <strong>외</strong>심은 바깥(외접원)·변의 수직이등분선, <strong>내</strong>심은 안쪽(내접원)·각의 이등분선이에요.</li>
<li>$\angle BOC=2\angle A$ 는 <strong>외심 $O$</strong> 일 때, $\angle BIC=90^\circ+\tfrac12\angle A$ 는 <strong>내심 $I$</strong> 일 때예요. 서로 바꿔 쓰지 마세요.</li>
<li>직각삼각형에서 외심이 빗변의 중점이라는 걸 잊고 일반 방법으로 어렵게 풀어요. 직각삼각형이면 먼저 $R=\dfrac{\text{빗변}}{2}$ 부터 쓰세요.</li>
<li>외심은 삼각형의 <strong>바깥</strong>에 있을 수도 있어요. (둔각삼각형) 내심은 항상 안쪽에 있어요.</li>
<li>$S=\tfrac12r(a+b+c)$ 에서 $\tfrac12$ 을 빼먹거나, 둘레 대신 한 변만 넣어요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>"외심 = 이등변삼각형 3개"</strong>, <strong>"내심 = 반지름이 같은 직각삼각형 3개(접점이 수선의 발)"</strong> 라고 기억하면 풀이가 떠올라요.</p>
<ul>
<li>외심 문제: 점 $O$ 에서 꼭짓점으로 선을 그어 이등변삼각형을 만들고 밑각을 $x, y, z$ 로 놓으면 $x+y+z=90^\circ$ 가 바로 나와요.</li>
<li>내심 문제: $\angle BIC=90^\circ+\tfrac12\angle A$ 는 공식으로 외워 두면 검산하기 좋아요. $\angle A=60^\circ$ 이면 $\angle BIC=120^\circ$ 예요.</li>
<li>직각삼각형 $(a,b,c)$ 에서 $R=\dfrac c2$, $r=\dfrac{a+b-c}{2}$ 는 세트로 외워요. 3-4-5 삼각형이면 $R=2.5$, $r=1$.</li>
<li>둘레와 내접원이 나오면 <strong>$S=\tfrac12r\times(\text{둘레})$</strong> 가 정답일 가능성이 높아요.</li>
</ul>
`
      },
      /* ───────── 3. 평행사변형의 성질과 조건 ───────── */
      {
        title: '평행사변형의 성질과 조건',
        body: r`
<p class="lead-line">평행사변형은 <strong>마주 보는 두 쌍의 변이 평행한 사각형</strong>이에요. 이 한 가지 약속에서 변·각·대각선의 성질이 모두 나와요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>평행사변형</strong>: 두 쌍의 대변이 각각 평행한 사각형. $\overline{AB}\parallel\overline{DC}$, $\overline{AD}\parallel\overline{BC}$</li>
<li><strong>대변</strong>: 마주 보는 변 ($\overline{AB}$ 와 $\overline{DC}$), <strong>대각</strong>: 마주 보는 각 ($\angle A$ 와 $\angle C$)</li>
<li><strong>대각선</strong>: 마주 보는 꼭짓점을 잇는 선분 $\overline{AC}$, $\overline{BD}$</li>
</ul>
</div>

<svg viewBox="0 0 260 160" width="280" role="img" aria-label="평행사변형 ABCD 와 두 대각선의 교점 O" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="60.0,30.0 20.0,130.0 200.0,130.0 240.0,30.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="60.0" y1="30.0" x2="200.0" y2="130.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="20.0" y1="130.0" x2="240.0" y2="30.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="130.0" cy="80.0" r="2.6" fill="currentColor"/><line x1="44.6" y1="81.9" x2="35.4" y2="78.1" stroke="currentColor" stroke-width="1.6"/><line x1="224.6" y1="81.9" x2="215.4" y2="78.1" stroke="currentColor" stroke-width="1.6"/><line x1="147.5" y1="25.0" x2="147.5" y2="35.0" stroke="currentColor" stroke-width="1.6"/><line x1="152.5" y1="25.0" x2="152.5" y2="35.0" stroke="currentColor" stroke-width="1.6"/><line x1="107.5" y1="125.0" x2="107.5" y2="135.0" stroke="currentColor" stroke-width="1.6"/><line x1="112.5" y1="125.0" x2="112.5" y2="135.0" stroke="currentColor" stroke-width="1.6"/><text x="50.0" y="24.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="10.0" y="142.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="212.0" y="146.0" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="252.0" y="24.0" font-size="14" fill="currentColor" text-anchor="middle">D</text><text x="134.0" y="72.0" font-size="14" fill="currentColor" text-anchor="middle">O</text></svg>

<div class="formula">
$$\text{[성질]}\quad \overline{AB}=\overline{DC},\ \overline{AD}=\overline{BC}\quad(\text{대변의 길이가 각각 같다})$$
$$\angle A=\angle C,\ \angle B=\angle D\quad(\text{대각의 크기가 각각 같다})$$
$$\angle A+\angle B=180^\circ\quad(\text{이웃한 각의 합})$$
$$\overline{AO}=\overline{CO},\ \overline{BO}=\overline{DO}\quad(\text{두 대각선은 서로 다른 것을 이등분})$$
</div>

<p>다음 <strong>다섯 가지 중 하나</strong>만 확인해도 평행사변형이 돼요. (평행사변형이 되는 조건)</p>
<div class="formula">
$$\begin{aligned}
&\text{① 두 쌍의 대변이 각각 평행}\\
&\text{② 두 쌍의 대변의 길이가 각각 같다}\\
&\text{③ 두 쌍의 대각의 크기가 각각 같다}\\
&\text{④ 두 대각선이 서로 다른 것을 이등분}\\
&\text{⑤ 한 쌍의 대변이 평행하고 그 길이가 같다}
\end{aligned}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>대각선 $\overline{AC}$ 를 그으면 $\triangle ABC$ 와 $\triangle CDA$ 가 생겨요.</p>
<p>① $\overline{AB}\parallel\overline{DC}$ → $\angle BAC=\angle DCA$ (엇각), ② $\overline{AD}\parallel\overline{BC}$ → $\angle BCA=\angle DAC$ (엇각), ③ $\overline{AC}$ 공통 → <strong>ASA 합동</strong>이에요.</p>
<p>합동이므로 $\overline{AB}=\overline{CD}$, $\overline{BC}=\overline{DA}$ (대변), $\angle B=\angle D$ (대각)이 나와요. 두 대각선의 교점 $O$ 에서도 $\triangle ABO\equiv\triangle CDO$ (ASA)가 되어 $\overline{AO}=\overline{CO}$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (각 구하기)</strong>
<p class="exq">평행사변형 $ABCD$ 에서 $\angle A=110^\circ$ 일 때 $\angle B$, $\angle C$, $\angle D$ 는?</p>
<div class="exa"><p>이웃한 각의 합이 $180^\circ$ 이므로 $\angle B=180^\circ-110^\circ=70^\circ$.</p>
<p>대각이 같으므로 $\angle C=\angle A=110^\circ$, $\angle D=\angle B=70^\circ$.</p>
<p><strong>답: $\angle B=70^\circ$, $\angle C=110^\circ$, $\angle D=70^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (둘레)</strong>
<p class="exq">평행사변형 $ABCD$ 에서 $\overline{AB}=7\text{ cm}$, $\overline{BC}=5\text{ cm}$ 일 때 둘레는?</p>
<div class="exa"><p>대변의 길이가 같으므로 $\overline{DC}=7$, $\overline{AD}=5$. 둘레 $=2\times(7+5)=24\text{ cm}$</p>
<p><strong>답: $24\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (대각선)</strong>
<p class="exq">평행사변형 $ABCD$ 의 대각선의 교점을 $O$ 라 하자. $\overline{AC}=10\text{ cm}$, $\overline{BD}=8\text{ cm}$ 일 때 $\overline{AO}$, $\overline{BO}$ 는?</p>
<div class="exa"><p>두 대각선은 서로 다른 것을 이등분해요. $\overline{AO}=\dfrac{10}{2}=5\text{ cm}$, $\overline{BO}=\dfrac82=4\text{ cm}$</p>
<p><strong>답: $5\text{ cm}$, $4\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (평행사변형이 되는 조건 판단)</strong>
<p class="exq">다음 사각형 $ABCD$ 중 평행사변형이 <strong>반드시</strong> 되는 것은? (가) $\overline{AB}=\overline{DC}=6$, $\overline{AD}=\overline{BC}=4$ (나) $\overline{AB}\parallel\overline{DC}$, $\overline{AB}=\overline{DC}$ (다) $\angle A=\angle C$, $\angle B=\angle D$ (라) $\overline{AB}=\overline{DC}$, $\overline{AD}\parallel\overline{BC}$</p>
<div class="exa"><p>(가)는 조건 ②, (나)는 조건 ⑤, (다)는 조건 ③이라 모두 평행사변형이에요.</p>
<p>(라)는 "한 쌍은 평행이고, <strong>다른 한 쌍</strong>은 길이만 같다"라서 조건이 아니에요. 등변사다리꼴이 반례예요.</p>
<p><strong>답: (가), (나), (다)</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (넓이를 나누기)</strong>
<p class="exq">밑변이 $8\text{ cm}$, 높이가 $5\text{ cm}$ 인 평행사변형 $ABCD$ 의 대각선의 교점을 $O$ 라 할 때 $\triangle ABO$ 의 넓이는?</p>
<div class="exa"><p>평행사변형의 넓이는 $8\times5=40\text{ cm}^2$.</p>
<p>두 대각선이 평행사변형을 넓이가 같은 4개의 삼각형으로 나눠요. $\triangle ABO=\dfrac{40}{4}=10\text{ cm}^2$</p>
<p><strong>답: $10\text{ cm}^2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 6 (각의 이등분선)</strong>
<p class="exq">평행사변형 $ABCD$ 에서 $\overline{AB}=6\text{ cm}$, $\overline{AD}=10\text{ cm}$ 이다. $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $E$ 라 할 때 $\overline{BE}$, $\overline{EC}$ 의 길이는?</p>
<div class="exa"><p>$\overline{AD}\parallel\overline{BC}$ 이므로 $\angle DAE=\angle AEB$ (엇각). 그런데 $\angle DAE=\angle BAE$ (이등분)이므로 $\angle BAE=\angle AEB$ 예요.</p>
<p>$\triangle ABE$ 는 이등변삼각형이라 $\overline{BE}=\overline{AB}=6\text{ cm}$. $\overline{BC}=\overline{AD}=10$ 이므로 $\overline{EC}=10-6=4\text{ cm}$.</p>
<p><strong>답: $\overline{BE}=6\text{ cm}$, $\overline{EC}=4\text{ cm}$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>평행사변형의 <strong>대각선은 길이가 같지 않아요</strong>. "서로 이등분"할 뿐이에요. (길이가 같은 건 직사각형)</li>
<li>이웃한 각이 같다고 쓰는 실수. 같은 건 <strong>마주 보는</strong> 각(대각)이에요. 이웃한 각은 합이 $180^\circ$ 예요.</li>
<li>조건 판단 문제에서 "한 쌍의 대변이 평행, 다른 한 쌍의 대변의 길이가 같다"를 조건 ⑤로 착각해요. ⑤는 <strong>같은 한 쌍</strong>이 평행이면서 길이도 같아야 해요.</li>
<li>평행사변형의 넓이를 $\dfrac12\times$(밑변)$\times$(높이) 로 계산해요. 평행사변형은 $\dfrac12$ 이 <strong>없어요</strong>. 밑변 $\times$ 높이예요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>대각선 하나를 그으면 합동인 삼각형 두 개</strong>가 생겨요. 평행사변형 문제가 막히면 일단 대각선부터 그어 보세요.</p>
<ul>
<li>평행선이 보이면 <strong>엇각·동위각</strong>을 찾으세요. 예시 6처럼 "각의 이등분선 + 평행선"은 이등변삼각형을 만들어요.</li>
<li>$\angle A:\angle B$ 비가 주어지면 합이 $180^\circ$ 라는 것으로 각을 구해요. 예) $\angle A:\angle B=2:1$ → $\angle A=120^\circ$.</li>
<li>평행사변형 안의 한 점과 네 꼭짓점을 이은 삼각형 중 마주 보는 두 쌍의 넓이의 합은 같아요. (각각 전체의 $\tfrac12$)</li>
</ul>
`
      },
      /* ───────── 4. 여러 가지 사각형 ───────── */
      {
        title: '여러 가지 사각형',
        body: r`
<p class="lead-line">평행사변형에 조건을 하나씩 더하면 <strong>직사각형, 마름모, 정사각형</strong>이 돼요. 이름이 다른 사각형은 "어떤 조건이 더 붙었는가"로 구별하면 쉬워요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>직사각형</strong>: 네 각이 모두 직각인 사각형. (평행사변형 + 한 각이 직각)</li>
<li><strong>마름모</strong>: 네 변의 길이가 모두 같은 사각형. (평행사변형 + 이웃한 두 변이 같다)</li>
<li><strong>정사각형</strong>: 네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형. (직사각형이면서 마름모)</li>
<li><strong>사다리꼴</strong>: 한 쌍의 대변이 평행한 사각형. <strong>등변사다리꼴</strong>은 밑각의 크기가 같은 사다리꼴이에요.</li>
</ul>
</div>

<svg viewBox="0 0 260 160" width="280" role="img" aria-label="등변사다리꼴 ABCD (AD // BC)" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="80.0,30.0 40.0,130.0 220.0,130.0 180.0,30.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="64.6" y1="81.9" x2="55.4" y2="78.1" stroke="currentColor" stroke-width="1.6"/><line x1="204.6" y1="78.1" x2="195.4" y2="81.9" stroke="currentColor" stroke-width="1.6"/><line x1="80.0" y1="30.0" x2="220.0" y2="130.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="40.0" y1="130.0" x2="180.0" y2="30.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><text x="72.0" y="24.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="188.0" y="24.0" font-size="14" fill="currentColor" text-anchor="middle">D</text><text x="28.0" y="144.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="232.0" y="144.0" font-size="14" fill="currentColor" text-anchor="middle">C</text></svg>
<svg viewBox="0 0 240 170" width="260" role="img" aria-label="마름모 ABCD 와 두 대각선" style="display:block;margin:10px auto;color:inherit;max-width:100%"><polygon points="120.0,15.0 30.0,85.0 120.0,155.0 210.0,85.0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="120.0" y1="15.0" x2="120.0" y2="155.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="30.0" y1="85.0" x2="210.0" y2="85.0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><polyline points="120.0,77.0 128.0,77.0 128.0,85.0" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="78.1" y1="53.9" x2="71.9" y2="46.1" stroke="currentColor" stroke-width="1.6"/><line x1="78.1" y1="116.1" x2="71.9" y2="123.9" stroke="currentColor" stroke-width="1.6"/><line x1="161.9" y1="116.1" x2="168.1" y2="123.9" stroke="currentColor" stroke-width="1.6"/><line x1="161.9" y1="53.9" x2="168.1" y2="46.1" stroke="currentColor" stroke-width="1.6"/><text x="120.0" y="11.0" font-size="14" fill="currentColor" text-anchor="middle">A</text><text x="16.0" y="90.0" font-size="14" fill="currentColor" text-anchor="middle">B</text><text x="120.0" y="170.0" font-size="14" fill="currentColor" text-anchor="middle">C</text><text x="224.0" y="90.0" font-size="14" fill="currentColor" text-anchor="middle">D</text><text x="132.0" y="78.0" font-size="12" fill="currentColor" text-anchor="middle">O</text></svg>

<div class="formula">
$$\text{사다리꼴}\ \supset\ \text{평행사변형}\ \supset\ \begin{cases}\text{직사각형}\\ \text{마름모}\end{cases}\ \supset\ \text{정사각형}$$
$$\text{직사각형: 두 대각선의 길이가 같고 서로 이등분}\qquad \text{마름모: 두 대각선이 서로 수직이등분}$$
$$\text{등변사다리꼴: 두 대각선의 길이가 같다,}\ \ \angle B=\angle C,\ \angle A=\angle D$$
$$\text{마름모의 넓이}=\tfrac12\times(\text{대각선}_1)\times(\text{대각선}_2),\qquad \text{사다리꼴의 넓이}=\tfrac12(a+b)h$$
</div>

<table>
<tr><th>성질</th><th>평행사변형</th><th>직사각형</th><th>마름모</th><th>정사각형</th><th>등변사다리꼴</th></tr>
<tr><td>대변이 평행</td><td>두 쌍</td><td>두 쌍</td><td>두 쌍</td><td>두 쌍</td><td>한 쌍</td></tr>
<tr><td>네 변이 같다</td><td>×</td><td>×</td><td>○</td><td>○</td><td>×</td></tr>
<tr><td>네 각이 직각</td><td>×</td><td>○</td><td>×</td><td>○</td><td>×</td></tr>
<tr><td>대각선이 서로 이등분</td><td>○</td><td>○</td><td>○</td><td>○</td><td>×</td></tr>
<tr><td>대각선의 길이가 같다</td><td>×</td><td>○</td><td>×</td><td>○</td><td>○</td></tr>
<tr><td>대각선이 수직</td><td>×</td><td>×</td><td>○</td><td>○</td><td>×</td></tr>
</table>

<p>평행사변형이 <strong>직사각형</strong>이 되는 조건: ① 한 내각이 직각 ② 두 대각선의 길이가 같다. <strong>마름모</strong>가 되는 조건: ① 이웃한 두 변의 길이가 같다 ② 두 대각선이 서로 수직이다.</p>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>마름모의 대각선은 수직이에요.</strong> 마름모는 평행사변형이라 $\overline{AO}=\overline{CO}$ 이고, 네 변이 같으므로 $\overline{AB}=\overline{CB}$ 예요. 그러면 $\triangle ABC$ 는 이등변삼각형이고 $\overline{BO}$ 는 밑변 $\overline{AC}$ 의 중점으로 가는 선이에요. 이등변삼각형에서 꼭지점과 밑변의 중점을 이은 선은 밑변에 수직이라 $\overline{AC}\perp\overline{BD}$ 예요.</p>
<p><strong>직사각형의 대각선은 길이가 같아요.</strong> $\triangle ABC$ 와 $\triangle DCB$ 에서 $\overline{AB}=\overline{DC}$, $\overline{BC}$ 는 공통, $\angle ABC=\angle DCB=90^\circ$ → SAS 합동이라서 $\overline{AC}=\overline{DB}$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (직사각형의 대각선)</strong>
<p class="exq">직사각형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $\overline{AC}=10\text{ cm}$ 일 때 $\overline{BD}$, $\overline{OA}$ 의 길이는?</p>
<div class="exa"><p>직사각형은 두 대각선의 길이가 같고 서로 이등분해요. $\overline{BD}=10\text{ cm}$, $\overline{OA}=\dfrac{10}{2}=5\text{ cm}$.</p>
<p><strong>답: $10\text{ cm}$, $5\text{ cm}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (마름모의 변과 넓이)</strong>
<p class="exq">두 대각선의 길이가 $6\text{ cm}$, $8\text{ cm}$ 인 마름모의 한 변의 길이와 넓이는?</p>
<div class="exa"><p>대각선은 서로 수직이등분하므로 직각삼각형의 두 변이 $3\text{ cm}$, $4\text{ cm}$ 예요. 한 변은 빗변이라서 $\sqrt{3^2+4^2}=5\text{ cm}$.</p>
<p>넓이 $=\dfrac12\times6\times8=24\text{ cm}^2$</p>
<p><strong>답: 한 변 $5\text{ cm}$, 넓이 $24\text{ cm}^2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (등변사다리꼴의 각)</strong>
<p class="exq">$\overline{AD}\parallel\overline{BC}$ 인 등변사다리꼴 $ABCD$ 에서 $\angle B=65^\circ$ 일 때 $\angle C$, $\angle A$, $\angle D$ 는?</p>
<div class="exa"><p>등변사다리꼴은 아랫변의 두 밑각이 같으므로 $\angle C=\angle B=65^\circ$.</p>
<p>$\overline{AD}\parallel\overline{BC}$ 이므로 $\angle A+\angle B=180^\circ$, 즉 $\angle A=180^\circ-65^\circ=115^\circ$. 윗변의 두 각도 같으므로 $\angle D=115^\circ$.</p>
<p><strong>답: $\angle C=65^\circ$, $\angle A=\angle D=115^\circ$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (사다리꼴의 넓이)</strong>
<p class="exq">윗변 $4\text{ cm}$, 아랫변 $10\text{ cm}$, 높이 $6\text{ cm}$ 인 사다리꼴의 넓이는?</p>
<div class="exa"><p>$\dfrac12\times(4+10)\times6=\dfrac12\times14\times6=42\text{ cm}^2$</p>
<p><strong>답: $42\text{ cm}^2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 5 (정사각형의 대각선)</strong>
<p class="exq">한 변의 길이가 $6\text{ cm}$ 인 정사각형의 대각선의 길이는?</p>
<div class="exa"><p>정사각형 안에 직각이등변삼각형이 생겨요. 피타고라스 정리로 $\sqrt{6^2+6^2}=\sqrt{72}=6\sqrt2\text{ cm}$.</p>
<p><strong>답: $6\sqrt2\text{ cm}$</strong> (한 변 $\times\sqrt2$)</p></div></div>

<div class="ex"><strong class="label">예시 6 (이름 붙이기)</strong>
<p class="exq">평행사변형 $ABCD$ 에서 어떤 조건이 더 있으면 마름모가 될까? ① $\overline{AB}=\overline{BC}$ ② $\overline{AC}\perp\overline{BD}$ ③ $\angle A=90^\circ$ ④ $\overline{AC}=\overline{BD}$ 중 마름모가 되는 조건을 모두 고르시오.</p>
<div class="exa"><p>마름모가 되는 조건은 "이웃한 두 변이 같다"(①)와 "대각선이 수직"(②)이에요.</p>
<p>③, ④는 <strong>직사각형</strong>이 되는 조건이에요.</p>
<p><strong>답: ①, ②</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>"직사각형은 정사각형이다"</strong>가 아니라 <strong>"정사각형은 직사각형이다"</strong>가 맞아요. 포함 관계의 방향을 헷갈리지 마세요.</li>
<li>마름모의 대각선은 <strong>길이가 같지 않아요</strong>. 수직으로 만나는 것이 특징이에요. 길이가 같은 건 직사각형과 등변사다리꼴이에요.</li>
<li>사다리꼴의 넓이에서 $\dfrac12$ 을 빼먹어요. $\dfrac12\times(\text{윗변}+\text{아랫변})\times(\text{높이})$ 예요.</li>
<li>등변사다리꼴의 대각선이 서로 이등분한다고 착각해요. 길이는 같지만 이등분하지는 않아요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>대각선을 보면 사각형 이름이 보여요.</strong> "길이가 같다 → 직사각형 계열, 수직이다 → 마름모 계열, 둘 다 → 정사각형".</p>
<ul>
<li>마름모 문제에서 두 대각선을 그으면 <strong>합동인 직각삼각형 4개</strong>가 생겨요. 한 변 = $\sqrt{(\tfrac{d_1}{2})^2+(\tfrac{d_2}{2})^2}$.</li>
<li>사다리꼴 넓이 문제는 높이를 확인하세요. 높이는 "비스듬한 변의 길이"가 아니라 <strong>두 평행선 사이의 수직 거리</strong>예요.</li>
<li>사각형의 종류 판별은 <strong>"어떤 조건이 더 필요한가?"</strong> 로 거꾸로 생각하면 쉬워요. 평행사변형 → (직각 하나) → 직사각형 → (이웃변 같음) → 정사각형.</li>
</ul>
`
      }
    ],
    examples: [
      {
        q: r`$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle A=36^\circ$ 이고 $\angle B$ 의 이등분선이 $\overline{AC}$ 와 만나는 점을 $D$ 라 할 때 $\angle BDC$ 의 크기를 구하시오.`,
        a: r`<p>$\angle B=\angle C=\dfrac{180^\circ-36^\circ}{2}=72^\circ$.</p><p>$\angle DBC=\dfrac12\angle B=36^\circ$ 이므로 $\triangle BCD$ 에서 $\angle BDC=180^\circ-36^\circ-72^\circ=72^\circ$.</p><p><strong>답: $72^\circ$</strong></p>`
      },
      {
        q: r`삼각형 $ABC$ 의 외심을 $O$ 라 하자. $\angle A=50^\circ$ 일 때 $\angle OBC$ 의 크기를 구하시오.`,
        a: r`<p>$\angle BOC=2\angle A=100^\circ$. $\triangle OBC$ 는 $\overline{OB}=\overline{OC}$ 인 이등변삼각형이므로 $\angle OBC=\dfrac{180^\circ-100^\circ}{2}=40^\circ$.</p><p><strong>답: $40^\circ$</strong></p>`
      },
      {
        q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하자. $\angle A=80^\circ$ 일 때 $\angle BIC$ 의 크기를 구하시오.`,
        a: r`<p>$\angle BIC=90^\circ+\dfrac12\angle A=90^\circ+40^\circ=130^\circ$.</p><p><strong>답: $130^\circ$</strong></p>`
      },
      {
        q: r`평행사변형 $ABCD$ 에서 $\angle A:\angle B=2:1$ 일 때 $\angle C$ 의 크기를 구하시오.`,
        a: r`<p>$\angle A+\angle B=180^\circ$ 이고 비가 $2:1$ 이므로 $\angle A=120^\circ$, $\angle B=60^\circ$. 대각이 같으므로 $\angle C=\angle A=120^\circ$.</p><p><strong>답: $120^\circ$</strong></p>`
      },
      {
        q: r`마름모 $ABCD$ 에서 $\angle A=60^\circ$ 이고 한 변의 길이가 $10\text{ cm}$ 일 때 짧은 대각선의 길이를 구하시오.`,
        a: r`<p>$\overline{AB}=\overline{AD}$ 이고 $\angle A=60^\circ$ 이므로 $\triangle ABD$ 는 정삼각형이에요. 짧은 대각선 $\overline{BD}=10\text{ cm}$.</p><p><strong>답: $10\text{ cm}$</strong></p>`
      },
      {
        q: r`직각삼각형 $ABC$ ($\angle C=90^\circ$) 의 외심을 $O$, 내심을 $I$ 라 하자. $\overline{AB}=10$, $\overline{BC}=6$, $\overline{CA}=8$ 일 때 외접원과 내접원의 반지름의 합을 구하시오.`,
        a: r`<p>$R=\dfrac{10}{2}=5$, $r=\dfrac{6+8-10}{2}=2$. 합은 $5+2=7$.</p><p><strong>답: $7$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'similar', no: 7, part: '기하', title: '도형의 닮음',
    summary: '닮음비·넓이비·부피비, 삼각형의 닮음 조건, 평행선과 선분의 비, 무게중심, 닮음의 활용',
    sections: [
      /* ───────── 0. 닮음의 뜻과 성질 ───────── */
      {
        title: '닮음의 뜻과 성질',
        body: r`
<p class="lead-line">복사기로 그림을 <strong>확대·축소</strong>해도 모양은 그대로죠? 이렇게 모양은 같고 크기만 다른 두 도형이 <strong>닮은 도형</strong>이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>닮음</strong>: 한 도형을 일정한 비율로 확대하거나 축소해서 다른 도형과 합동이 될 때, 두 도형은 서로 닮음이라고 해요. 기호는 $\sim$ 예요. $\triangle ABC\sim\triangle DEF$</li>
<li><strong>대응변·대응각</strong>: 겹쳐지는 변과 각이에요. 기호를 쓸 때는 <strong>대응하는 꼭짓점의 순서를 맞춰서</strong> 써요.</li>
<li><strong>닮음비</strong>: 대응하는 변의 길이의 비예요. 가장 간단한 자연수의 비로 나타내요.</li>
</ul></div>

<div class="formula">
$$\text{닮은 도형: 대응변의 길이의 비는 모두 같고, 대응각의 크기는 각각 같다.}$$
$$\text{닮음비 } m:n \;\Longrightarrow\; \text{넓이(겉넓이)의 비 } m^2:n^2,\quad \text{부피의 비 } m^3:n^3$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>한 변이 1인 정사각형과 한 변이 2인 정사각형은 닮음비가 $1:2$ 예요. 넓이는 $1$ 과 $4$ 이므로 $1:4=1^2:2^2$ 이고, 정육면체로 바꾸면 부피는 $1$ 과 $8$ 이므로 $1:8=1^3:2^3$ 이에요. 길이가 $k$ 배가 되면 가로·세로 두 방향이 모두 $k$ 배라서 넓이는 $k^2$ 배, 가로·세로·높이 세 방향이 모두 $k$ 배라서 부피는 $k^3$ 배가 돼요.</p></div>

<div class="ex"><strong class="label">예시 1 (대응변의 길이)</strong>
<p class="exq">$\triangle ABC\sim\triangle DEF$ 이고 $AB=6,\ DE=9,\ BC=8$ 일 때, $EF$ 의 길이를 구하시오.</p>
<div class="exa"><p>꼭짓점이 $A\to D,\ B\to E,\ C\to F$ 로 대응하므로 $AB$ 와 $DE$, $BC$ 와 $EF$ 가 대응변이에요.</p>
<p>닮음비는 $AB:DE=6:9=2:3$ 이에요.</p>
<p>$BC:EF=2:3$ 이므로 $8:EF=2:3$, $2\times EF=24$, $EF=12$</p>
<p><strong>답: 12</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (넓이의 비)</strong>
<p class="exq">닮음비가 $2:3$ 인 두 원이 있어요. 작은 원의 넓이가 $12\pi$ 일 때, 큰 원의 넓이를 구하시오.</p>
<div class="exa"><p>원은 모두 닮은 도형이고, 닮음비는 반지름의 비와 같아요.</p>
<p>넓이의 비는 $2^2:3^2=4:9$ 이므로 $12\pi:(\text{큰 원})=4:9$</p>
<p>$(\text{큰 원})=12\pi\times\dfrac94=27\pi$</p>
<p><strong>답: $27\pi$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (부피의 비)</strong>
<p class="exq">닮음비가 $3:5$ 인 두 구가 있어요. 작은 구의 부피가 $54\text{ cm}^3$ 일 때, 큰 구의 부피를 구하시오.</p>
<div class="exa"><p>부피의 비는 $3^3:5^3=27:125$ 이에요.</p>
<p>$54:(\text{큰 구})=27:125$ 이므로 $(\text{큰 구})=54\times\dfrac{125}{27}=2\times125=250$</p>
<p><strong>답: $250\text{ cm}^3$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (겉넓이의 비에서 닮음비 찾기)</strong>
<p class="exq">닮은 두 원기둥의 겉넓이의 비가 $9:25$ 일 때, 닮음비와 부피의 비를 구하시오.</p>
<div class="exa"><p>겉넓이의 비는 (닮음비)$^2$ 이므로 $9:25=3^2:5^2$, 닮음비는 $3:5$ 예요.</p>
<p>부피의 비는 $3^3:5^3=27:125$</p>
<p><strong>답: 닮음비 $3:5$, 부피의 비 $27:125$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>닮음비 $2:3$ 을 넓이에도 그대로 $2:3$ 으로 쓰는 실수. 넓이는 <strong>제곱</strong>, 부피는 <strong>세제곱</strong>이에요.</li>
<li>대응하지 않는 변끼리 비를 구하는 실수. 기호 $\triangle ABC\sim\triangle DEF$ 의 <strong>글자 순서</strong>로 대응을 확인하세요.</li>
<li>넓이의 비를 알 때 닮음비를 구하려면 <strong>제곱근</strong>을 취해야 해요. ($4:9\to2:3$)</li>
</ul></div>`,
        tip: r`
<p><strong>길이 → 넓이 → 부피</strong>는 <strong>1제곱 → 2제곱 → 3제곱</strong>! 닮음비가 $m:n$ 이면 $m:n\ \to\ m^2:n^2\ \to\ m^3:n^3$ 이에요.</p>
<p>거꾸로 비가 주어지면 <strong>넓이의 비 $\to$ 제곱근 $\to$ 닮음비</strong>, <strong>부피의 비 $\to$ 세제곱근 $\to$ 닮음비</strong> 순서로 되돌려요. 자주 나오는 쌍: $4:9,\ 9:16,\ 25:36$ (넓이), $8:27,\ 27:64,\ 27:125$ (부피)를 외워 두면 빨라요.</p>`
      },

      /* ───────── 1. 삼각형의 닮음 조건과 활용 ───────── */
      {
        title: '삼각형의 닮음 조건과 활용',
        body: r`
<p class="lead-line">삼각형은 <strong>세 조건 중 하나만</strong> 확인하면 닮음인지 알 수 있어요. 삼각형이 닮음이면 모르는 변의 길이를 비례식으로 구할 수 있어요.</p>

<div class="def"><strong class="label">개념 — 삼각형의 닮음 조건</strong>
<ul>
<li><strong>SSS 닮음</strong>: 세 쌍의 대응변의 길이의 비가 같다.</li>
<li><strong>SAS 닮음</strong>: 두 쌍의 대응변의 길이의 비가 같고, 그 <strong>끼인각</strong>의 크기가 같다.</li>
<li><strong>AA 닮음</strong>: 두 쌍의 대응각의 크기가 각각 같다. (두 각이 같으면 나머지 한 각도 같아요.)</li>
</ul></div>

<div class="formula">
$$\text{SSS: } a:a'=b:b'=c:c'$$
$$\text{SAS: } a:a'=b:b',\ \angle C=\angle C'$$
$$\text{AA: } \angle A=\angle A',\ \angle B=\angle B'$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>합동 조건(SSS, SAS, ASA)에서 "길이가 같다"를 "<strong>비가 같다</strong>"로 바꾼 것이 SSS·SAS 닮음이에요. 또 삼각형의 세 각의 합은 $180^\circ$ 이므로 두 각이 같으면 나머지 한 각도 자동으로 같아져서 AA 닮음이 성립해요.</p></div>

<div class="ex"><strong class="label">예시 1 (SSS 닮음 판별)</strong>
<p class="exq">$\triangle ABC$ 에서 $AB=4,\ BC=6,\ CA=8$, $\triangle DEF$ 에서 $DE=6,\ EF=9,\ FD=12$ 일 때, 두 삼각형이 닮음인지 알아보시오.</p>
<div class="exa"><p>대응변끼리 비를 구해요. $AB:DE=4:6=2:3$, $BC:EF=6:9=2:3$, $CA:FD=8:12=2:3$</p>
<p>세 쌍의 비가 모두 같아요.</p>
<p><strong>답: SSS 닮음이에요. $\triangle ABC\sim\triangle DEF$ (닮음비 $2:3$)</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (SAS 닮음 판별)</strong>
<p class="exq">$\triangle ABC$ 에서 $AB=3,\ AC=5,\ \angle A=50^\circ$, $\triangle DEF$ 에서 $DE=6,\ DF=10,\ \angle D=50^\circ$ 일 때, 닮음인지 알아보시오.</p>
<div class="exa"><p>$AB:DE=3:6=1:2$, $AC:DF=5:10=1:2$ 로 비가 같고, 그 끼인각 $\angle A=\angle D=50^\circ$ 예요.</p>
<p><strong>답: SAS 닮음이에요. 닮음비는 $1:2$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (AA 닮음으로 길이 구하기)</strong>
<p class="exq">$\triangle ABC$ 에서 점 $D$, $E$ 가 각각 변 $AB$, $AC$ 위에 있고 $\angle ADE=\angle ACB$ 예요. $AB=12,\ AC=9,\ AD=6$ 일 때, $AE$ 의 길이를 구하시오.</p>
<div class="exa"><p>$\triangle ADE$ 와 $\triangle ACB$ 에서 $\angle A$ 는 공통이고 $\angle ADE=\angle ACB$ 이므로 <strong>AA 닮음</strong>이에요.</p>
<p>대응은 $A\to A,\ D\to C,\ E\to B$ 예요. 그래서 $AD:AC=AE:AB$</p>
<p>$6:9=AE:12$ 이므로 $9\times AE=72$, $AE=8$</p>
<p><strong>답: 8</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (직각삼각형의 닮음)</strong>
<p class="exq">$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 에서 $AB=3,\ AC=4,\ BC=5$ 이고, 꼭짓점 $A$ 에서 빗변에 내린 수선의 발을 $H$ 라 할 때 $BH$ 의 길이를 구하시오.</p>
<div class="exa"><p>$\triangle ABC$ 와 $\triangle HBA$ 는 $\angle B$ 가 공통이고 $\angle BAC=\angle BHA=90^\circ$ 이므로 AA 닮음이에요. ($A\to H,\ B\to B,\ C\to A$)</p>
<p>$BC:BA=BA:BH$ 이므로 $5:3=3:BH$, $BH=\dfrac95$</p>
<p><strong>답: $\dfrac95$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>SAS 닮음에서 각이 <strong>끼인각</strong>이 아닌데도 같다고 닮음이라 하는 실수.</li>
<li>두 변의 비만 같으면 닮음이라고 생각하는 실수. 변의 비 두 쌍 + 끼인각이 필요해요.</li>
<li>비례식을 세울 때 대응 순서를 바꾸는 실수. 닮음 기호의 글자 순서를 꼭 확인하세요.</li>
</ul></div>`,
        tip: r`
<p><strong>닮음 찾기 요령:</strong> 문제를 보면 먼저 <strong>공통인 각, 맞꼭지각, 평행선의 엇각·동위각, 직각</strong>부터 찾으세요. 두 쌍만 나오면 AA 닮음이 끝나요!</p>
<p>직각삼각형에서 빗변에 수선을 내리면 닮은 삼각형이 3개 나와요. 그래서 $AB^2=BH\times BC$, $AC^2=CH\times CB$, $AH^2=BH\times CH$ 를 쓸 수 있어요. (예시 4: $3^2=BH\times5$)</p>`
      },

      /* ───────── 2. 평행선과 선분의 길이의 비 ───────── */
      {
        title: '평행선과 선분의 길이의 비',
        body: r`
<p class="lead-line">삼각형 안에 한 변과 <strong>평행한 선</strong>을 그으면 작은 삼각형이 큰 삼각형과 닮음이 되어서, 선분의 비를 쉽게 구할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>삼각형과 평행선</strong>: $\triangle ABC$ 에서 $\overline{DE}\parallel\overline{BC}$ 이면 닮음 때문에 비가 모두 같아요.</li>
<li><strong>역</strong>: $AD:AB=AE:AC$ 이거나 $AD:DB=AE:EC$ 이면 $\overline{DE}\parallel\overline{BC}$ 예요.</li>
<li><strong>삼각형의 각의 이등분선</strong>: $\angle A$ 의 이등분선이 $BC$ 와 만나는 점을 $D$ 라 하면 $BD:DC=AB:AC$ 예요.</li>
<li><strong>평행선 사이의 선분의 비</strong>: 세 개 이상의 평행선이 두 직선과 만나서 생기는 선분의 길이의 비는 같아요.</li>
</ul></div>

<svg viewBox="0 0 220 130" width="260" role="img" aria-label="삼각형 ABC 와 평행선 DE" style="display:block;margin:8px auto;max-width:100%">
<polygon points="100,10 30,110 180,110" fill="none" stroke="currentColor" stroke-width="1.6"/>
<line x1="72" y1="50" x2="132" y2="50" stroke="currentColor" stroke-width="1.6"/>
<text x="100" y="8" text-anchor="middle" font-size="12" fill="currentColor">A</text>
<text x="20" y="118" font-size="12" fill="currentColor">B</text>
<text x="184" y="118" font-size="12" fill="currentColor">C</text>
<text x="56" y="52" font-size="12" fill="currentColor">D</text>
<text x="136" y="52" font-size="12" fill="currentColor">E</text>
</svg>

<div class="formula">
$$\overline{DE}\parallel\overline{BC}\ \Longrightarrow\ AD:AB=AE:AC=DE:BC,\qquad AD:DB=AE:EC$$
$$\text{각의 이등분선: } BD:DC=AB:AC$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$\overline{DE}\parallel\overline{BC}$ 이면 동위각이 같아서 $\angle ADE=\angle ABC$, 또 $\angle A$ 는 공통이에요. 그래서 $\triangle ADE\sim\triangle ABC$ (AA 닮음)이고, 대응변의 비가 같아서 $AD:AB=AE:AC=DE:BC$ 가 나와요. 주의할 점은 $AD:DB$ 는 "윗부분 : 아랫부분", $AD:AB$ 는 "윗부분 : 전체"라는 거예요.</p></div>

<div class="ex"><strong class="label">예시 1 (DE의 길이)</strong>
<p class="exq">$\triangle ABC$ 에서 $\overline{DE}\parallel\overline{BC}$, $AD=4,\ DB=2,\ BC=9$ 일 때 $DE$ 의 길이를 구하시오.</p>
<div class="exa"><p>$AB=AD+DB=4+2=6$ 이에요.</p>
<p>$AD:AB=DE:BC$ 이므로 $4:6=DE:9$, $6\times DE=36$, $DE=6$</p>
<p><strong>답: 6</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (AC 위의 선분)</strong>
<p class="exq">$\triangle ABC$ 에서 $\overline{DE}\parallel\overline{BC}$, $AD=3,\ DB=5,\ AE=4.5$ 일 때 $EC$ 의 길이를 구하시오.</p>
<div class="exa"><p>$AD:DB=AE:EC$ 이므로 $3:5=4.5:EC$</p>
<p>$3\times EC=22.5$, $EC=7.5$</p>
<p><strong>답: $7.5$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (각의 이등분선)</strong>
<p class="exq">$\triangle ABC$ 에서 $AB=6,\ AC=9,\ BC=10$ 이고, $\angle A$ 의 이등분선이 $BC$ 와 만나는 점이 $D$ 일 때, $BD$ 와 $DC$ 의 길이를 구하시오.</p>
<div class="exa"><p>$BD:DC=AB:AC=6:9=2:3$ 이에요.</p>
<p>$BC=10$ 을 $2:3$ 으로 나누면 $BD=10\times\dfrac25=4$, $DC=10\times\dfrac35=6$</p>
<p><strong>답: $BD=4,\ DC=6$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (평행선 사이의 선분)</strong>
<p class="exq">세 직선 $l,\ m,\ n$ 이 서로 평행하고, 두 직선이 이 평행선과 만나서 한 직선에서는 $3:5$ 로 나뉘고, 다른 직선에서는 위의 선분이 $6$ 일 때, 아래 선분의 길이를 구하시오.</p>
<div class="exa"><p>평행선 사이의 선분의 비는 두 직선에서 같으므로 $3:5=6:x$</p>
<p>$3x=30$, $x=10$</p>
<p><strong>답: 10</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$AD:DB$ 와 $AD:AB$ 를 혼동하는 실수. 전체($AB$)로 쓸 때는 $DE:BC$ 와, 나머지($DB$)로 쓸 때는 $AE:EC$ 와 짝지으세요.</li>
<li>각의 이등분선에서 $BD:DC$ 를 $AD$ 와 비교하는 실수. 비교 대상은 $AB:AC$ 예요.</li>
<li>평행하다는 조건이 없는데 비례식을 세우는 실수.</li>
</ul></div>`,
        tip: r`
<p><strong>비례식 세우기 요령:</strong> "<strong>작은 삼각형 : 큰 삼각형</strong>" 처럼 같은 쪽끼리 짝지으면 실수가 줄어요. 윗변 쪽은 $AD,\ AE,\ DE$, 큰 삼각형 쪽은 $AB,\ AC,\ BC$ 예요.</p>
<p>각의 이등분선은 "<strong>나뉜 두 선분의 비 = 옆의 두 변의 비</strong>"로 기억하면 돼요. 전체를 비로 나눌 때는 전체 $\times\dfrac{\text{해당 비}}{\text{비의 합}}$ 이 가장 빨라요.</p>`
      },

      /* ───────── 3. 중점연결 정리와 무게중심 ───────── */
      {
        title: '삼각형의 중점연결 정리와 무게중심',
        body: r`
<p class="lead-line">삼각형의 두 변의 <strong>중점</strong>을 이으면 나머지 변과 <strong>평행하고 길이는 절반</strong>이에요. 세 중선이 만나는 점인 <strong>무게중심</strong>은 중선을 $2:1$ 로 나눠요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>중점연결 정리</strong>: $\triangle ABC$ 에서 $AB$, $AC$ 의 중점을 각각 $M$, $N$ 이라 하면 $\overline{MN}\parallel\overline{BC}$, $MN=\dfrac12BC$</li>
<li><strong>중선</strong>: 꼭짓점과 마주 보는 변의 중점을 잇는 선분이에요. 한 삼각형에 3개 있어요.</li>
<li><strong>무게중심</strong>: 세 중선의 교점 $G$. 삼각형을 손가락 하나로 균형 있게 받칠 수 있는 점이에요.</li>
</ul></div>

<svg viewBox="0 0 220 130" width="260" role="img" aria-label="삼각형의 중점연결과 무게중심" style="display:block;margin:8px auto;max-width:100%">
<polygon points="100,10 30,110 190,110" fill="none" stroke="currentColor" stroke-width="1.6"/>
<line x1="65" y1="60" x2="145" y2="60" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="100" y1="10" x2="110" y2="110" stroke="currentColor" stroke-width="1.2"/>
<circle cx="106.7" cy="76.7" r="3" fill="currentColor"/>
<text x="100" y="8" text-anchor="middle" font-size="12" fill="currentColor">A</text>
<text x="20" y="118" font-size="12" fill="currentColor">B</text>
<text x="194" y="118" font-size="12" fill="currentColor">C</text>
<text x="104" y="122" font-size="12" fill="currentColor">D</text>
<text x="50" y="62" font-size="12" fill="currentColor">M</text>
<text x="150" y="62" font-size="12" fill="currentColor">N</text>
<text x="112" y="80" font-size="12" fill="currentColor">G</text>
</svg>

<div class="formula">
$$MN\parallel BC,\qquad MN=\tfrac12\,BC$$
$$AG:GD=BG:GE=CG:GF=2:1$$
$$\triangle GAB=\triangle GBC=\triangle GCA=\tfrac13\triangle ABC,\qquad \text{6개의 작은 삼각형의 넓이는 각각 } \tfrac16\triangle ABC$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$\triangle AMN$ 과 $\triangle ABC$ 에서 $\angle A$ 는 공통이고 $AM:AB=AN:AC=1:2$ 이므로 SAS 닮음이에요. 닮음비가 $1:2$ 이므로 $MN:BC=1:2$ 이고 동위각이 같아 $MN\parallel BC$ 예요. 무게중심이 $2:1$ 인 이유는 두 중선의 교점에서 중점연결 정리를 한 번 더 쓰면 나와요.</p></div>

<div class="ex"><strong class="label">예시 1 (중점연결)</strong>
<p class="exq">$\triangle ABC$ 에서 $M$, $N$ 이 각각 $AB$, $AC$ 의 중점이고 $BC=14$ 일 때 $MN$ 의 길이를 구하시오.</p>
<div class="exa"><p>중점연결 정리에서 $MN=\dfrac12BC=\dfrac12\times14=7$</p>
<p><strong>답: 7</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (거꾸로 구하기)</strong>
<p class="exq">위 삼각형에서 $MN=5$ 일 때 $BC$ 의 길이와, $AMN$ 의 둘레가 $12$ 일 때 $ABC$ 의 둘레를 구하시오.</p>
<div class="exa"><p>$BC=2MN=10$ 이에요.</p>
<p>$\triangle AMN\sim\triangle ABC$ 이고 닮음비가 $1:2$ 이므로 둘레의 비도 $1:2$ 예요. $ABC$ 의 둘레는 $12\times2=24$</p>
<p><strong>답: $BC=10$, 둘레 $24$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (무게중심의 위치)</strong>
<p class="exq">$G$ 가 $\triangle ABC$ 의 무게중심이고 중선 $AD=12$ 일 때 $AG$ 와 $GD$ 의 길이를 구하시오.</p>
<div class="exa"><p>$AG:GD=2:1$ 이므로 $AG=12\times\dfrac23=8$, $GD=12\times\dfrac13=4$</p>
<p><strong>답: $AG=8,\ GD=4$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (넓이)</strong>
<p class="exq">$G$ 가 $\triangle ABC$ 의 무게중심이고 $\triangle ABC$ 의 넓이가 $36$ 일 때 $\triangle GBC$ 의 넓이와, 무게중심으로 나뉜 6개의 작은 삼각형 하나의 넓이를 구하시오.</p>
<div class="exa"><p>$\triangle GBC=\dfrac13\times36=12$</p>
<p>작은 삼각형 하나는 $\dfrac16\times36=6$</p>
<p><strong>답: $12$, $6$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$AG:GD=2:1$ 의 순서를 거꾸로 쓰는 실수. 꼭짓점 쪽이 <strong>긴 쪽(2)</strong>이에요.</li>
<li>중점연결 정리에서 $MN=BC$ 라 하는 실수. 길이는 <strong>절반</strong>이에요.</li>
<li>무게중심과 꼭짓점을 잇는 선분 $GA$ 를 중선 전체($AD$)로 착각하는 실수.</li>
</ul></div>`,
        tip: r`
<p><strong>무게중심 한 줄 정리:</strong> 꼭짓점에서 $\dfrac23$, 변의 중점에서 $\dfrac13$ 지점! 그리고 무게중심을 꼭짓점과 이으면 넓이가 3등분, 중선까지 모두 그으면 6등분돼요.</p>
<p>중점이 두 개 보이면 일단 <strong>중점을 이어서</strong> 평행선과 길이 절반을 만들어 보세요. 사다리꼴, 평행사변형 문제도 대각선을 그어서 삼각형으로 바꾸면 풀려요.</p>`
      },

      /* ───────── 4. 닮음의 활용 ───────── */
      {
        title: '닮음의 활용',
        body: r`
<p class="lead-line">직접 잴 수 없는 <strong>나무의 높이, 호수의 폭, 건물의 높이</strong>를 닮은 삼각형을 이용해서 알아낼 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>축도</strong>: 실제 도형을 일정한 비율로 줄여서 그린 그림이에요.</li>
<li><strong>축척</strong>: (축도에서의 길이) : (실제 길이). 예를 들어 축척이 $\dfrac1{50000}$ 이면 지도에서 1 cm 가 실제로는 50000 cm (= 500 m) 예요.</li>
<li><strong>간접 측정</strong>: 닮은 삼각형을 만들고, 대응변의 비례식으로 모르는 길이를 구해요.</li>
</ul></div>

<div class="formula">
$$\text{실제 길이}=\text{축도에서의 길이}\times\text{축척의 분모}$$
$$\text{막대의 높이}:\text{막대의 그림자}=\text{나무의 높이}:\text{나무의 그림자}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>같은 시각의 햇빛은 평행하게 들어와요. 그래서 막대와 나무는 둘 다 땅과 수직이고 햇빛과 이루는 각이 같아서, 두 직각삼각형은 AA 닮음이에요. 그러므로 대응변의 비가 같아요.</p></div>

<div class="ex"><strong class="label">예시 1 (지도에서 실제 거리)</strong>
<p class="exq">축척이 $\dfrac1{50000}$ 인 지도에서 두 지점 사이의 거리가 $4\text{ cm}$ 일 때, 실제 거리는 몇 km 인가요?</p>
<div class="exa"><p>실제 거리는 $4\times50000=200000\text{ cm}$ 예요.</p>
<p>$200000\text{ cm}=2000\text{ m}=2\text{ km}$</p>
<p><strong>답: $2\text{ km}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 2 (축척 구하기)</strong>
<p class="exq">지도에서 $3\text{ cm}$ 인 거리가 실제로는 $1.5\text{ km}$ 일 때, 이 지도의 축척을 구하시오.</p>
<div class="exa"><p>$1.5\text{ km}=1500\text{ m}=150000\text{ cm}$</p>
<p>축척 $=\dfrac{3}{150000}=\dfrac1{50000}$</p>
<p><strong>답: $\dfrac1{50000}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 3 (그림자로 나무의 높이)</strong>
<p class="exq">같은 시각에 높이 $1.5\text{ m}$ 인 막대의 그림자 길이는 $2\text{ m}$, 나무의 그림자 길이는 $12\text{ m}$ 예요. 나무의 높이를 구하시오.</p>
<div class="exa"><p>막대와 나무가 만드는 두 직각삼각형은 닮음이에요.</p>
<p>$1.5:2=x:12$ 이므로 $2x=18$, $x=9$</p>
<p><strong>답: $9\text{ m}$</strong></p></div></div>

<div class="ex"><strong class="label">예시 4 (호수의 폭)</strong>
<p class="exq">호수 양끝 $A$, $B$ 사이의 거리를 직접 잴 수 없어요. 점 $O$ 에서 $A$ 까지 $40\text{ m}$ 이고, 선분 $OA$ 위에서 $O$ 로부터 $10\text{ m}$ 떨어진 점 $C$ 에서 $\overline{AB}$ 와 평행하게 $OB$ 와 만나는 점 $D$ 를 찾았더니 $CD=15\text{ m}$ 였어요. $AB$ 의 길이를 구하시오.</p>
<div class="exa"><p>$\overline{CD}\parallel\overline{AB}$ 이므로 $\triangle OCD\sim\triangle OAB$ 예요.</p>
<p>$OC:OA=10:40=1:4$ 이므로 $CD:AB=1:4$</p>
<p>$AB=15\times4=60$</p>
<p><strong>답: $60\text{ m}$</strong></p></div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>축척 계산에서 <strong>단위 변환</strong>(cm → m → km)을 틀리는 실수. $100000\text{ cm}=1\text{ km}$ 예요.</li>
<li>그림자의 길이를 비교할 때 <strong>같은 시각인지</strong> 확인하지 않는 실수.</li>
<li>비례식에서 막대와 나무의 높이·그림자 짝을 바꿔 쓰는 실수.</li>
</ul></div>`,
        tip: r`
<p><strong>축척 단위 변환 공식:</strong> $\text{cm}\to\text{km}$ 는 $\div100000$ 이에요. 축척이 $\dfrac1{50000}$ 이면 지도에서 $1\text{ cm}$ = 실제 $0.5\text{ km}$ 로 외워 두면 편해요.</p>
<p>비례식은 <strong>"높이 : 그림자"</strong> 처럼 같은 종류끼리 한 줄에 쓰면 실수가 없어요. 단위를 먼저 통일하는 것도 잊지 마세요.</p>`
      }
    ],
    examples: [
      {
        q: r`$\triangle ABC\sim\triangle DEF$ 이고 닮음비가 $3:4$ 이다. $\triangle ABC$ 의 넓이가 $18$ 일 때 $\triangle DEF$ 의 넓이를 구하시오.`,
        a: r`<p>넓이의 비는 $3^2:4^2=9:16$ 이에요.</p><p>$18:(\triangle DEF)=9:16$ 이므로 $\triangle DEF=18\times\dfrac{16}{9}=32$</p><p><strong>답: 32</strong></p>`
      },
      {
        q: r`$\triangle ABC$ 에서 $\overline{DE}\parallel\overline{BC}$, $AD=6,\ DB=3,\ DE=8$ 일 때 $BC$ 의 길이를 구하시오.`,
        a: r`<p>$AB=AD+DB=9$ 이므로 $AD:AB=DE:BC$ 에서 $6:9=8:BC$</p><p>$6\times BC=72$, $BC=12$</p><p><strong>답: 12</strong></p>`
      },
      {
        q: r`$G$ 가 $\triangle ABC$ 의 무게중심이고 중선 $BM=15$ 일 때 $BG$ 의 길이를 구하시오.`,
        a: r`<p>무게중심은 꼭짓점에서 $2:1$ 로 나누므로 $BG=15\times\dfrac23=10$</p><p><strong>답: 10</strong></p>`
      },
      {
        q: r`닮은 두 원뿔의 높이가 각각 $4\text{ cm}$, $6\text{ cm}$ 이다. 큰 원뿔의 부피가 $108\pi\text{ cm}^3$ 일 때 작은 원뿔의 부피를 구하시오.`,
        a: r`<p>닮음비는 $4:6=2:3$ 이므로 부피의 비는 $2^3:3^3=8:27$ 이에요.</p><p>(작은 원뿔) $=108\pi\times\dfrac{8}{27}=32\pi$</p><p><strong>답: $32\pi\text{ cm}^3$</strong></p>`
      },
      {
        q: r`$\triangle ABC$ 에서 $AB=8,\ AC=12,\ BC=15$ 이고 $\angle A$ 의 이등분선이 $BC$ 와 만나는 점이 $D$ 일 때 $BD$, $DC$ 를 구하시오.`,
        a: r`<p>$BD:DC=AB:AC=8:12=2:3$ 이에요.</p><p>$BD=15\times\dfrac25=6$, $DC=15\times\dfrac35=9$</p><p><strong>답: $BD=6,\ DC=9$</strong></p>`
      },
      {
        q: r`키가 $1.6\text{ m}$ 인 사람의 그림자 길이가 $2\text{ m}$ 일 때, 같은 시각에 그림자 길이가 $25\text{ m}$ 인 건물의 높이를 구하시오.`,
        a: r`<p>$1.6:2=x:25$ 이므로 $2x=40$, $x=20$</p><p><strong>답: $20\text{ m}$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'pyth', no: 8, part: '기하', title: '피타고라스 정리',
    summary: '직각삼각형의 세 변 사이의 관계 a²+b²=c², 직각삼각형이 되는 조건, 대각선·높이·거리 구하기',
    sections: [
      /* ───────── 0. 피타고라스 정리 ───────── */
      {
        title: '피타고라스 정리',
        body: r`
<p class="lead-line">직각삼각형에서 <strong>직각을 낀 두 변의 제곱의 합 = 빗변의 제곱</strong>이에요. 두 변의 길이를 알면 나머지 한 변은 계산만으로 구할 수 있어요!</p>

<div class="def"><strong class="label">개념</strong>
<p>$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서</p>
<ul>
<li><strong>빗변</strong>: 직각의 맞은편 변, 가장 긴 변 $\overline{AB}$ ($=c$)</li>
<li><strong>직각을 낀 두 변</strong>: $\overline{BC}$ ($=a$), $\overline{CA}$ ($=b$)</li>
</ul>
<p>피타고라스 정리는 직각삼각형에서만 성립해요. 길이를 구할 때는 <strong>"어느 변이 빗변인지"</strong>를 먼저 찾는 게 가장 중요해요.</p>
</div>

<div class="formula">
$$a^2+b^2=c^2$$
$$c=\sqrt{a^2+b^2},\qquad a=\sqrt{c^2-b^2},\qquad b=\sqrt{c^2-a^2}$$
</div>
<ul>
<li>빗변을 구할 때는 <strong>더하고</strong>, 직각을 낀 변을 구할 때는 <strong>빼요</strong>.</li>
<li>세 변 위에 각각 정사각형을 그리면 (작은 두 정사각형의 넓이의 합) = (빗변 위의 정사각형의 넓이) 예요. 정사각형 대신 <strong>반원, 정삼각형</strong>을 그려도 닮은 도형끼리의 넓이 관계라서 똑같이 성립해요.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까? — 큰 정사각형으로 증명</strong>
<p>직각을 낀 변이 $a,\ b$ 이고 빗변이 $c$ 인 직각삼각형 <strong>4개</strong>를 아래처럼 배치해 한 변의 길이가 $a+b$ 인 큰 정사각형을 만들어요. (그림은 $a=3,\ b=4,\ c=5$ 예시)</p>
<svg viewBox="0 0 170 170" width="240" role="img" aria-label="한 변이 a+b인 큰 정사각형 안에 직각삼각형 4개와 한 변이 c인 기울어진 정사각형" style="display:block;margin:10px auto;color:inherit">
<rect x="10" y="10" width="140" height="140" fill="none" stroke="currentColor" stroke-width="2"/>
<polygon points="70,10 150,70 90,150 10,90" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="36" y="8" font-size="12" fill="currentColor">3</text>
<text x="108" y="8" font-size="12" fill="currentColor">4</text>
<text x="104" y="52" font-size="13" fill="currentColor">c</text>
<text x="46" y="68" font-size="13" fill="currentColor">c</text>
<text x="154" y="44" font-size="12" fill="currentColor">3</text>
<text x="154" y="116" font-size="12" fill="currentColor">4</text>
</svg>
<ul>
<li>큰 정사각형의 넓이 $=(a+b)^2$.</li>
<li>같은 넓이를 다르게 세면 (삼각형 4개) + (가운데 정사각형) $=4\times\dfrac12ab+c^2=2ab+c^2$.</li>
<li>두 식이 같으므로 $(a+b)^2=2ab+c^2$ → $a^2+2ab+b^2=2ab+c^2$ → <strong>$a^2+b^2=c^2$</strong> 이에요.</li>
<li>가운데 사각형이 정사각형인 이유: 네 변이 모두 $c$ 이고, 각은 $180^\circ-(\text{두 예각의 합}\ 90^\circ)=90^\circ$ 이기 때문이에요.</li>
</ul>
<p>숫자로 확인: $3^2+4^2=9+16=25=5^2$ ✔</p>
</div>

<div class="ex"><strong class="label">예시 1 (빗변 구하기)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AC}=6\text{ cm}$, $\overline{BC}=8\text{ cm}$ 일 때 $\overline{AB}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>직각 $C$ 의 맞은편이 $\overline{AB}$ 이므로 $\overline{AB}$ 가 빗변이에요.</p>
<p>$\overline{AB}^2=6^2+8^2=36+64=100$</p>
<p>$\overline{AB}>0$ 이므로 $\overline{AB}=10$.</p>
<p><strong>답: $10\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (직각을 낀 변 구하기)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AB}=13\text{ cm}$, $\overline{AC}=5\text{ cm}$ 일 때 $\overline{BC}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>빗변은 $\overline{AB}=13$ 이에요. 직각을 낀 변을 구할 때는 <strong>뺍니다</strong>.</p>
<p>$\overline{BC}^2=13^2-5^2=169-25=144$ → $\overline{BC}=12$</p>
<p><strong>답: $12\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (제곱근이 나오는 경우)</strong>
<p class="exq">직각을 낀 두 변의 길이가 $7\text{ cm}$, $1\text{ cm}$ 인 직각삼각형의 빗변의 길이를 구하시오.</p>
<div class="exa">
<p>$c^2=7^2+1^2=49+1=50$</p>
<p>$c=\sqrt{50}=\sqrt{25\times2}=5\sqrt2$</p>
<p><strong>답: $5\sqrt2\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (정사각형의 넓이로 묻는 문제)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 의 두 변 $\overline{AC},\ \overline{BC}$ 를 한 변으로 하는 정사각형의 넓이가 각각 $100\text{ cm}^2,\ 100\text{ cm}^2$ 일 때, 빗변 $\overline{AB}$ 를 한 변으로 하는 정사각형의 넓이를 구하시오.</p>
<div class="exa">
<p>정사각형의 넓이는 (한 변)$^2$ 이므로 $\overline{AC}^2=100,\ \overline{BC}^2=100$.</p>
<p>피타고라스 정리에서 $\overline{AB}^2=\overline{AC}^2+\overline{BC}^2=100+100=200$.</p>
<p>$\overline{AB}^2$ 이 바로 빗변 위 정사각형의 넓이예요. 길이를 구할 필요가 없어요!</p>
<p><strong>답: $200\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (반원의 넓이)</strong>
<p class="exq">$\angle D=90^\circ$ 인 직각삼각형 $DEF$ 에서 $\overline{DE}=6\text{ cm},\ \overline{DF}=8\text{ cm}$ 이다. 세 변을 각각 지름으로 하는 반원을 그릴 때, 빗변 $\overline{EF}$ 를 지름으로 하는 반원의 넓이를 구하시오.</p>
<div class="exa">
<p>$\overline{EF}=\sqrt{6^2+8^2}=10$.</p>
<p>지름이 $d$ 인 반원의 넓이는 $\dfrac12\pi\left(\dfrac d2\right)^2=\dfrac{\pi d^2}{8}$ 이에요.</p>
<p>$\overline{DE}$ 위 반원: $\dfrac{36\pi}{8}=\dfrac92\pi$, $\overline{DF}$ 위 반원: $\dfrac{64\pi}{8}=8\pi$, 빗변 위 반원: $\dfrac{100\pi}{8}=\dfrac{25}{2}\pi$.</p>
<p>확인: $\dfrac92\pi+8\pi=\dfrac{25}2\pi$ ✔ (작은 두 반원의 합 = 큰 반원)</p>
<p><strong>답: $\dfrac{25}{2}\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (식을 세워 푸는 문제)</strong>
<p class="exq">세 변의 길이가 $x-3,\ x,\ x+3$ 인 삼각형이 빗변의 길이가 $x+3$ 인 직각삼각형일 때 $x$ 의 값을 구하시오. (단, $x\gt3$)</p>
<div class="exa">
<p>$(x-3)^2+x^2=(x+3)^2$</p>
<p>$x^2-6x+9+x^2=x^2+6x+9$ → $x^2-12x=0$ → $x(x-12)=0$</p>
<p>$x\gt3$ 이므로 $x=12$. (세 변: $9,\ 12,\ 15$ → $81+144=225$ ✔)</p>
<p><strong>답: $12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (빗변에 내린 수선의 길이)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AC}=9\text{ cm},\ \overline{BC}=12\text{ cm}$ 일 때, 꼭짓점 $C$ 에서 빗변 $\overline{AB}$ 에 내린 수선의 길이를 구하시오.</p>
<div class="exa">
<p>$\overline{AB}=\sqrt{9^2+12^2}=15$.</p>
<p>삼각형의 넓이를 두 가지로 표현해요. (밑변·높이를 바꿔서 보기)</p>
<p>$\dfrac12\times9\times12=\dfrac12\times15\times h$ → $54=\dfrac{15}{2}h$ → $h=\dfrac{36}{5}$</p>
<p><strong>답: $\dfrac{36}{5}\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (둘레가 주어진 경우)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 의 빗변 $\overline{AB}$ 의 길이가 $25\text{ cm}$ 이고 둘레의 길이가 $56\text{ cm}$ 일 때, 이 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$a+b=56-25=31$, $a^2+b^2=25^2=625$.</p>
<p>$(a+b)^2=a^2+b^2+2ab$ 에서 $961=625+2ab$ → $ab=168$.</p>
<p>넓이 $=\dfrac12ab=84$. (실제 변은 $7,\ 24$ → $7+24=31$, $7\times24=168$ ✔)</p>
<p><strong>답: $84\text{ cm}^2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>빗변이 아닌 변을 $c$ 로 놓고 더하기: <strong>가장 긴 변(직각의 맞은편)이 빗변</strong>이에요.</li>
<li>$\sqrt{a^2+b^2}$ 를 $a+b$ 로 계산하기: $\sqrt{3^2+4^2}=5$ 이지 $7$ 이 아니에요.</li>
<li>직각을 낀 변을 구하는데 더하기: 이때는 $c^2-a^2$ 로 <strong>빼야</strong> 해요.</li>
<li>$c^2=50$ 에서 $c=\pm\sqrt{50}$ 로 쓰고 끝내기: 길이는 양수이므로 $5\sqrt2$ 만 답이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>피타고라스 수</strong>는 외워 두면 루트 계산 없이 바로 답이 나와요. (직각을 낀 두 변, 빗변 순)</p>
<ul>
<li>$3,\ 4,\ 5$ / $5,\ 12,\ 13$ / $8,\ 15,\ 17$ / $7,\ 24,\ 25$ / $20,\ 21,\ 29$</li>
<li>각각의 <strong>배수</strong>도 피타고라스 수예요: $6,\ 8,\ 10$ / $9,\ 12,\ 15$ / $10,\ 24,\ 26$ / $15,\ 20,\ 25$</li>
</ul>
<p>직각을 낀 두 변이 $9,\ 12$ 라면 "$3,4,5$ 의 3배"로 보고 빗변 $15$ 를 바로 써요.</p>
<p>정사각형의 넓이로 묻는 문제는 <strong>제곱끼리 더하기·빼기</strong>만 하면 돼서 루트가 필요 없어요.</p>`
      },

      /* ───────── 1. 직각삼각형이 되는 조건 ───────── */
      {
        title: '직각삼각형이 되는 조건',
        body: r`
<p class="lead-line">세 변의 길이를 알 때 <strong>가장 긴 변의 제곱</strong>과 <strong>나머지 두 변의 제곱의 합</strong>을 비교하면, 직각·예각·둔각삼각형을 구분할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>삼각형의 세 변의 길이가 $a,\ b,\ c$ 이고 $c$ 가 가장 길다고 할 때 (피타고라스 정리의 <strong>역</strong>)</p>
<ul>
<li>$a^2+b^2=c^2$ 이면 $c$ 의 맞은편 각이 $90^\circ$ → <strong>직각삼각형</strong></li>
<li>$a^2+b^2\gt c^2$ 이면 가장 큰 각이 $90^\circ$ 보다 작음 → <strong>예각삼각형</strong></li>
<li>$a^2+b^2\lt c^2$ 이면 가장 큰 각이 $90^\circ$ 보다 큼 → <strong>둔각삼각형</strong></li>
</ul>
</div>

<div class="formula">
$$a^2+b^2\ \begin{cases}=c^2 & \text{직각삼각형}\\ \gt c^2 & \text{예각삼각형}\\ \lt c^2 & \text{둔각삼각형}\end{cases}\qquad (c\text{ 는 가장 긴 변})$$
</div>
<ul>
<li>비교할 때는 <strong>반드시 가장 긴 변을 $c$</strong> 로 잡아요.</li>
<li>그 전에 삼각형이 만들어지는지 확인해요: <strong>(가장 긴 변) $\lt$ (나머지 두 변의 합)</strong>.</li>
</ul>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>두 변 $a,\ b$ 를 고정하고 그 사이의 각을 점점 벌린다고 생각해 보세요. 각이 $90^\circ$ 일 때 세 번째 변이 정확히 $\sqrt{a^2+b^2}$ 예요. 각이 더 좁으면 세 번째 변은 그보다 짧고(예각), 더 넓으면 길어져요(둔각). 그래서 세 번째 변의 제곱을 $a^2+b^2$ 과 비교하면 각의 종류를 알 수 있어요.</p>
<p>부채를 펴는 것처럼, 부채의 두 살 사이를 벌릴수록 양 끝 사이의 거리가 길어지는 것과 같아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (직각삼각형 판별)</strong>
<p class="exq">세 변의 길이가 $3,\ 5,\ 4$ 인 삼각형은 직각삼각형인가요?</p>
<div class="exa">
<p>가장 긴 변은 $5$.</p>
<p>$3^2+4^2=9+16=25=5^2$ 이므로 <strong>직각삼각형</strong>이에요.</p>
<p><strong>답: 직각삼각형이다.</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (예각·직각·둔각 구분)</strong>
<p class="exq">세 변의 길이가 $5,\ 12,\ 14$ 인 삼각형은 예각삼각형, 직각삼각형, 둔각삼각형 중 어느 것인가요?</p>
<div class="exa">
<p>삼각형이 만들어지는지 확인: $14\lt5+12=17$ ✔</p>
<p>가장 긴 변은 $14$. $5^2+12^2=25+144=169$, $14^2=196$.</p>
<p>$169\lt196$, 즉 $a^2+b^2\lt c^2$ 이므로 <strong>둔각삼각형</strong>.</p>
<p><strong>답: 둔각삼각형</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (직각이 되게 하는 $x$)</strong>
<p class="exq">세 변의 길이가 $6,\ 8,\ x$ 인 삼각형이 직각삼각형일 때, 가능한 $x$ 의 값을 모두 구하시오. (단, $x\gt0$)</p>
<div class="exa">
<p>어느 변이 빗변인지 모르므로 <strong>경우를 나눠요</strong>.</p>
<p>① $x$ 가 빗변: $x^2=6^2+8^2=100$ → $x=10$.</p>
<p>② $8$ 이 빗변: $8^2=6^2+x^2$ → $x^2=28$ → $x=2\sqrt7$.</p>
<p>($6$ 이 빗변일 수는 없어요. $8$ 이 더 길기 때문이에요.)</p>
<p><strong>답: $x=10$ 또는 $x=2\sqrt7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (자연수 $x$)</strong>
<p class="exq">세 변의 길이가 $8,\ 15,\ x$ 인 삼각형이 직각삼각형이 되도록 하는 자연수 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>① $x$ 가 빗변: $x^2=64+225=289$ → $x=17$ (자연수 ✔)</p>
<p>② $15$ 가 빗변: $x^2=225-64=161$ → $x=\sqrt{161}$ (자연수 아님 ✘)</p>
<p><strong>답: $17$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (둔각삼각형이 되는 $x$ 의 개수)</strong>
<p class="exq">세 변의 길이가 $4,\ 7,\ x$ 인 삼각형이 둔각삼각형이 되도록 하는 자연수 $x$ 의 개수를 구하시오. (단, $x$ 가 가장 긴 변의 길이이다.)</p>
<div class="exa">
<p>$x$ 가 가장 긴 변이므로 $x\ge7$.</p>
<p>① 삼각형 조건: $x\lt4+7=11$.</p>
<p>② 둔각 조건: $4^2+7^2\lt x^2$ → $65\lt x^2$.</p>
<p>$x=8$: $64\lt65$ (✘), $x=9$: $81\gt65$ (✔), $x=10$: $100\gt65$ (✔).</p>
<p>가능한 $x$ 는 $9,\ 10$ 의 <strong>2개</strong>.</p>
<p><strong>답: 2</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (예각삼각형이 되는 $x$ 의 합)</strong>
<p class="exq">세 변의 길이가 $10,\ 12,\ x$ 인 삼각형이 예각삼각형이 되도록 하는 자연수 $x$ 의 값의 합을 구하시오. (단, $x\ge12$)</p>
<div class="exa">
<p>① 삼각형 조건: $x\lt10+12=22$.</p>
<p>② 예각 조건: $x^2\lt10^2+12^2=244$. $15^2=225\lt244$, $16^2=256\gt244$ 이므로 $x\le15$.</p>
<p>$12\le x\le15$ → $x=12,\ 13,\ 14,\ 15$. 합 $=12+13+14+15=54$.</p>
<p><strong>답: 54</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (연속하는 수)</strong>
<p class="exq">세 변의 길이가 $x,\ x+3,\ x+6$ 인 직각삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>가장 긴 변이 $x+6$: $x^2+(x+3)^2=(x+6)^2$.</p>
<p>$2x^2+6x+9=x^2+12x+36$ → $x^2-6x-27=0$ → $(x-9)(x+3)=0$.</p>
<p>$x\gt0$ 이므로 $x=9$. 세 변은 $9,\ 12,\ 15$.</p>
<p>넓이 $=\dfrac12\times9\times12=54$.</p>
<p><strong>답: 54</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>가장 긴 변이 아닌 변을 $c$ 로 놓고 비교하기: 항상 <strong>가장 긴 변</strong>의 제곱을 따로 두세요.</li>
<li>삼각형이 만들어지는지 확인하지 않기: 예를 들어 $3,\ 4,\ 8$ 은 $3+4\lt8$ 이라 삼각형 자체가 안 돼요.</li>
<li>"$x$ 가 직각삼각형의 한 변"이라는 문제에서 <strong>빗변이 $x$ 인 경우만</strong> 계산하기: 빗변이 아닌 경우도 확인해야 해요.</li>
<li>예각삼각형 조건을 "$a^2+b^2\gt c^2$" 하나로만 판단하기: 가장 긴 변 기준으로 비교하면 나머지 두 각도 자동으로 예각이에요.</li>
</ul>
</div>`,
        tip: r`
<p>세 변이 주어지면 <strong>① 가장 긴 변 찾기 → ② 삼각형 조건 → ③ 제곱 비교</strong> 순서로 외워 두세요.</p>
<p>범위 문제는 <strong>삼각형 조건</strong>과 <strong>각 조건</strong>을 모두 만족하는 구간을 구해서 "자연수만 세는" 마지막 단계를 빼먹지 않는 게 포인트예요.</p>
<p>제곱수를 미리 외워 두면 빨라요: $9^2=81,\ 10^2=100,\ 11^2=121,\ 12^2=144,\ 13^2=169,\ 14^2=196,\ 15^2=225,\ 16^2=256$.</p>`
      },

      /* ───────── 2. 피타고라스 정리의 활용 ───────── */
      {
        title: '피타고라스 정리의 활용',
        body: r`
<p class="lead-line">대각선, 높이, 두 점 사이의 거리처럼 <strong>직각삼각형을 만들 수 있는 곳</strong>이면 어디서든 피타고라스 정리를 쓸 수 있어요.</p>

<div class="def"><strong class="label">개념 — 자주 쓰는 공식</strong>
<p>각 공식은 모두 "직각삼각형을 하나 찾아서" 피타고라스 정리를 쓴 결과예요.</p>
</div>

<div class="formula">
$$\text{직사각형(가로 }a,\text{ 세로 }b\text{)의 대각선}=\sqrt{a^2+b^2},\qquad \text{정사각형(한 변 }a\text{)의 대각선}=\sqrt2\,a$$
$$\text{정삼각형(한 변 }a\text{)의 높이}=\dfrac{\sqrt3}{2}a,\qquad \text{넓이}=\dfrac{\sqrt3}{4}a^2$$
$$\text{직육면체(가로·세로·높이 }a,b,c\text{)의 대각선}=\sqrt{a^2+b^2+c^2},\qquad \text{정육면체의 대각선}=\sqrt3\,a$$
$$\text{좌표평면 위의 두 점 }A(x_1,y_1),\ B(x_2,y_2)\text{ 사이의 거리}=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$
</div>

<div class="why"><strong class="label">왜 그럴까? — 정삼각형의 높이</strong>
<p>한 변이 $a$ 인 정삼각형의 꼭짓점에서 밑변에 수선을 내리면 밑변이 반으로 나뉘어요. 반쪽 직각삼각형은 빗변 $a$, 한 변 $\dfrac a2$ 이므로 높이 $h$ 는</p>
<p>$h=\sqrt{a^2-\left(\dfrac a2\right)^2}=\sqrt{\dfrac34a^2}=\dfrac{\sqrt3}{2}a$ 이고, 넓이는 $\dfrac12\times a\times\dfrac{\sqrt3}{2}a=\dfrac{\sqrt3}{4}a^2$ 이에요.</p>
<svg viewBox="0 0 140 130" width="200" role="img" aria-label="한 변이 a인 정삼각형과 높이 h" style="display:block;margin:10px auto;color:inherit">
<polygon points="10,110 110,110 60,23.4" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="23.4" x2="60" y2="110" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="60,100 70,100 70,110" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="62" y="70" font-size="13" fill="currentColor">h</text>
<text x="25" y="62" font-size="13" fill="currentColor">a</text>
<text x="30" y="124" font-size="12" fill="currentColor">a/2</text>
<text x="76" y="124" font-size="12" fill="currentColor">a/2</text>
</svg>
<p>정사각형의 대각선은 직각이등변삼각형(두 변 $a,\ a$)의 빗변이라서 $\sqrt{a^2+a^2}=\sqrt2\,a$ 이고, 직육면체의 대각선은 "밑면의 대각선 $\sqrt{a^2+b^2}$ 와 높이 $c$" 로 직각삼각형을 한 번 더 만들어서 $\sqrt{(a^2+b^2)+c^2}$ 예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (대각선)</strong>
<p class="exq">(1) 가로 $12\text{ cm}$, 세로 $8\text{ cm}$ 인 직사각형의 대각선의 길이 (2) 한 변이 $14\text{ cm}$ 인 정사각형의 대각선의 길이를 구하시오.</p>
<div class="exa">
<p>(1) $\sqrt{12^2+8^2}=\sqrt{144+64}=\sqrt{208}=\sqrt{16\times13}=4\sqrt{13}$ (cm)</p>
<p>(2) $\sqrt2\times14=14\sqrt2$ (cm)</p>
<p><strong>답: (1) $4\sqrt{13}\text{ cm}$ (2) $14\sqrt2\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (정삼각형의 높이와 넓이)</strong>
<p class="exq">한 변이 $18\text{ cm}$ 인 정삼각형의 높이를, 한 변이 $10\text{ cm}$ 인 정삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>높이: $\dfrac{\sqrt3}{2}\times18=9\sqrt3$ (cm)</p>
<p>넓이: $\dfrac{\sqrt3}{4}\times10^2=\dfrac{100\sqrt3}{4}=25\sqrt3$ ($\text{cm}^2$)</p>
<p><strong>답: $9\sqrt3\text{ cm}$, $25\sqrt3\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (이등변삼각형의 높이와 넓이)</strong>
<p class="exq">길이가 같은 두 변이 $26\text{ cm}$, 밑변이 $48\text{ cm}$ 인 이등변삼각형의 높이와 넓이를 구하시오.</p>
<div class="exa">
<p>꼭짓점에서 밑변에 수선을 내리면 밑변이 $24\text{ cm}$ 씩 둘로 나뉘어요.</p>
<p>높이 $h=\sqrt{26^2-24^2}=\sqrt{676-576}=\sqrt{100}=10$.</p>
<p>넓이 $=\dfrac12\times48\times10=240$.</p>
<p><strong>답: 높이 $10\text{ cm}$, 넓이 $240\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (직육면체의 대각선)</strong>
<p class="exq">가로, 세로, 높이가 각각 $8\text{ cm},\ 4\text{ cm},\ 8\text{ cm}$ 인 직육면체의 대각선의 길이를 구하시오. 또 한 모서리가 $7\text{ cm}$ 인 정육면체의 대각선의 길이도 구하시오.</p>
<div class="exa">
<p>직육면체: $\sqrt{8^2+4^2+8^2}=\sqrt{64+16+64}=\sqrt{144}=12$.</p>
<p>정육면체: $\sqrt3\times7=7\sqrt3$.</p>
<p><strong>답: $12\text{ cm}$, $7\sqrt3\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (좌표평면에서의 거리)</strong>
<p class="exq">두 점 $A(-6,\ 2),\ B(1,\ -6)$ 사이의 거리를 구하시오.</p>
<div class="exa">
<p>가로 차이 $|1-(-6)|=7$, 세로 차이 $|-6-2|=8$.</p>
<p>가로 $7$, 세로 $8$ 인 직각삼각형의 빗변이 $\overline{AB}$ 이므로 $\overline{AB}=\sqrt{7^2+8^2}=\sqrt{113}$.</p>
<p><strong>답: $\sqrt{113}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (등변사다리꼴의 넓이)</strong>
<p class="exq">윗변 $9\text{ cm}$, 아랫변 $21\text{ cm}$, 두 다리의 길이가 모두 $10\text{ cm}$ 인 등변사다리꼴의 넓이를 구하시오.</p>
<div class="exa">
<p>윗변의 양 끝에서 아랫변에 수선을 내리면 양쪽에 남는 길이는 $\dfrac{21-9}{2}=6$.</p>
<p>높이 $h=\sqrt{10^2-6^2}=\sqrt{64}=8$.</p>
<p>넓이 $=\dfrac12(9+21)\times8=120$.</p>
<p><strong>답: $120\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (겉면을 따라가는 최단거리)</strong>
<p class="exq">가로, 세로, 높이가 각각 $3\text{ cm},\ 8\text{ cm},\ 3\text{ cm}$ 인 직육면체의 꼭짓점 $A$ 에서 겉면을 따라 가장 멀리 있는 꼭짓점 $G$ 까지 가는 최단거리를 구하시오.</p>
<div class="exa">
<p>겉면을 펼쳐서 $A,\ G$ 를 <strong>직선</strong>으로 이으면 최단이에요. 펼치는 방법은 세 가지예요.</p>
<p>$\sqrt{(3+8)^2+3^2}=\sqrt{130}$, $\sqrt{(3+3)^2+8^2}=\sqrt{100}=10$, $\sqrt{(8+3)^2+3^2}=\sqrt{130}$.</p>
<p>가장 짧은 것은 $10$.</p>
<p><strong>답: $10\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (대각선으로 거꾸로 구하기)</strong>
<p class="exq">(1) 대각선의 길이가 $10\text{ cm}$ 이고 한 변의 길이가 $6\text{ cm}$ 인 직사각형의 둘레 (2) 높이가 $8\sqrt3\text{ cm}$ 인 정삼각형의 넓이 (3) 대각선의 길이가 $6\sqrt3\text{ cm}$ 인 정육면체의 부피를 구하시오.</p>
<div class="exa">
<p>(1) 다른 변: $\sqrt{10^2-6^2}=8$. 둘레 $=2(6+8)=28$.</p>
<p>(2) $\dfrac{\sqrt3}{2}a=8\sqrt3$ → $a=16$. 넓이 $=\dfrac{\sqrt3}{4}\times16^2=64\sqrt3$.</p>
<p>(3) $\sqrt3\,a=6\sqrt3$ → $a=6$. 부피 $=6^3=216$.</p>
<p><strong>답: (1) $28\text{ cm}$ (2) $64\sqrt3\text{ cm}^2$ (3) $216\text{ cm}^3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>이등변삼각형의 높이를 구할 때 밑변 <strong>전체</strong>($48$)를 쓰기: 수선은 밑변을 반으로 나누므로 $24$ 를 써야 해요.</li>
<li>정삼각형의 높이 공식 $\dfrac{\sqrt3}{2}a$ 를 넓이 공식 $\dfrac{\sqrt3}{4}a^2$ 과 섞어 쓰기.</li>
<li>두 점 사이의 거리에서 제곱 없이 $(x_2-x_1)+(y_2-y_1)$ 를 쓰기.</li>
<li>최단거리에서 한 가지 방법만 계산하기: 세 가지 펼침을 모두 비교해야 해요.</li>
</ul>
</div>`,
        tip: r`
<p>정삼각형의 높이 $\dfrac{\sqrt3}{2}a$ 는 <strong>"한 변의 길이 × $\sqrt3$ ÷ 2"</strong> 로 외우고, 넓이는 "한 변 × 한 변 × $\sqrt3$ ÷ 4" 로 외우면 편해요.</p>
<p>직육면체의 최단거리는 세 변 $a,b,c$ 중 <strong>가장 짧은 두 변을 더한 것을 한쪽으로</strong> 놓는 펼침이 항상 가장 짧아요. $\sqrt{(a+b)^2+c^2}$ ($c$ 가 가장 긴 변) 한 가지만 계산해도 돼요. (예시 7: $3+3=6$ 과 $8$ → $\sqrt{36+64}=10$)</p>
<p>제곱근 안의 수는 $\sqrt{208}=\sqrt{16\times13}$ 처럼 <strong>제곱수를 꺼내서</strong> 간단히 정리해요.</p>`
      },

      /* ───────── 3. (내용 전용) 직각삼각형 총정리 ───────── */
      {
        title: '특수한 직각삼각형과 피타고라스 수 정리',
        body: r`
<p class="lead-line">자주 나오는 직각삼각형의 <strong>변의 길이의 비</strong>를 기억해 두면 계산 시간이 확 줄어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>직각삼각형 중에는 세 변의 비가 일정한 "특수한" 모양이 있어요.</p>
<ul>
<li><strong>직각이등변삼각형</strong> ($45^\circ,\ 45^\circ,\ 90^\circ$): 세 변의 비 $1:1:\sqrt2$</li>
<li><strong>정삼각형을 반으로 자른 삼각형</strong> ($30^\circ,\ 60^\circ,\ 90^\circ$): 세 변의 비 $1:\sqrt3:2$</li>
<li><strong>피타고라스 수</strong>: 세 변이 모두 자연수인 직각삼각형</li>
</ul>
</div>

<div class="formula">
$$45^\circ\text{ 삼각형}:\ 1:1:\sqrt2\qquad\qquad 30^\circ\text{-}60^\circ\text{ 삼각형}:\ 1:\sqrt3:2$$
</div>

<table style="margin:10px auto;text-align:center">
<tr><th>직각을 낀 두 변</th><th>빗변</th><th>확인</th></tr>
<tr><td>$3,\ 4$</td><td>$5$</td><td>$9+16=25$</td></tr>
<tr><td>$5,\ 12$</td><td>$13$</td><td>$25+144=169$</td></tr>
<tr><td>$8,\ 15$</td><td>$17$</td><td>$64+225=289$</td></tr>
<tr><td>$7,\ 24$</td><td>$25$</td><td>$49+576=625$</td></tr>
<tr><td>$20,\ 21$</td><td>$29$</td><td>$400+441=841$</td></tr>
<tr><td>$9,\ 40$</td><td>$41$</td><td>$81+1600=1681$</td></tr>
<tr><td>$12,\ 35$</td><td>$37$</td><td>$144+1225=1369$</td></tr>
</table>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$45^\circ$ 삼각형: 직각을 낀 두 변이 모두 $1$ 이면 빗변은 $\sqrt{1+1}=\sqrt2$.</p>
<p>$30^\circ$-$60^\circ$ 삼각형: 한 변이 $2$ 인 정삼각형을 반으로 자르면 빗변 $2$, 짧은 변 $1$, 높이 $\sqrt{2^2-1^2}=\sqrt3$.</p>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">직각이등변삼각형에서 직각을 낀 변이 $9\text{ cm}$ 일 때 빗변의 길이는?</p>
<div class="exa">
<p>비 $1:1:\sqrt2$ 에서 $9:9:9\sqrt2$.</p>
<p><strong>답: $9\sqrt2\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AC}:\overline{BC}=7:24$ 이고 $\overline{AB}=125\text{ cm}$ 일 때, 이 삼각형의 넓이를 구하시오.</p>
<div class="exa">
<p>$7:24:25$ 는 피타고라스 수. $\overline{AC}=7k,\ \overline{BC}=24k,\ \overline{AB}=25k$ 로 놓아요.</p>
<p>$25k=125$ → $k=5$. $\overline{AC}=35,\ \overline{BC}=120$.</p>
<p>넓이 $=\dfrac12\times35\times120=2100$.</p>
<p><strong>답: $2100\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">한 변이 $12\text{ cm}$ 인 정삼각형의 높이를 $1:\sqrt3:2$ 로 구하시오.</p>
<div class="exa">
<p>반으로 자른 삼각형에서 빗변이 $12$, 짧은 변이 $6$.</p>
<p>높이는 짧은 변의 $\sqrt3$ 배이므로 $6\sqrt3$.</p>
<p><strong>답: $6\sqrt3\text{ cm}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$1:\sqrt3:2$ 에서 $\sqrt3$ 이 <strong>가운데 크기</strong>라는 걸 잊고 빗변과 바꿔 쓰기.</li>
<li>비례식으로 풀 때 $k$ 를 곱하는 것을 빠뜨려서 실제 길이 대신 비의 값을 답으로 쓰기.</li>
</ul>
</div>`,
        tip: r`
<p>피타고라스 수 중 <strong>$3:4:5,\ 5:12:13,\ 8:15:17,\ 7:24:25$</strong> 네 가지만 외워도 시험의 대부분을 해결할 수 있어요.</p>
<p>세 변의 비가 주어졌을 때는 <strong>$k$ 를 곱한 형태</strong>로 놓고 하나만 알면 나머지를 한꺼번에 구해요.</p>`
      }
    ],
    examples: [
      {
        q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AB}=15\text{ cm},\ \overline{AC}=9\text{ cm}$ 일 때, $\overline{BC}$ 의 길이와 넓이를 구하시오.`,
        a: r`<p>빗변은 $\overline{AB}=15$ 이므로 $\overline{BC}=\sqrt{15^2-9^2}=\sqrt{225-81}=\sqrt{144}=12$.</p>
<p>넓이 $=\dfrac12\times9\times12=54$.</p>
<p><strong>답: $12\text{ cm},\ 54\text{ cm}^2$</strong></p>`
      },
      {
        q: r`세 변의 길이가 $9,\ 40,\ 41$ 인 삼각형과 $6,\ 7,\ 10$ 인 삼각형은 각각 어떤 삼각형인가요?`,
        a: r`<p>$9^2+40^2=81+1600=1681=41^2$ → 직각삼각형.</p>
<p>$6^2+7^2=36+49=85\lt10^2=100$ → 둔각삼각형.</p>
<p><strong>답: 직각삼각형, 둔각삼각형</strong></p>`
      },
      {
        q: r`한 변의 길이가 $6\text{ cm}$ 인 정삼각형의 높이와 넓이를 구하시오.`,
        a: r`<p>높이 $=\dfrac{\sqrt3}{2}\times6=3\sqrt3$.</p>
<p>넓이 $=\dfrac{\sqrt3}{4}\times6^2=9\sqrt3$. (확인: $\dfrac12\times6\times3\sqrt3=9\sqrt3$ ✔)</p>
<p><strong>답: $3\sqrt3\text{ cm},\ 9\sqrt3\text{ cm}^2$</strong></p>`
      },
      {
        q: r`좌표평면에서 점 $A(2,\ 3)$ 과 $B(8,\ 11)$ 사이의 거리를 구하시오.`,
        a: r`<p>가로 차이 $6$, 세로 차이 $8$.</p>
<p>$\overline{AB}=\sqrt{6^2+8^2}=\sqrt{100}=10$.</p>
<p><strong>답: 10</strong></p>`
      },
      {
        q: r`가로, 세로, 높이가 각각 $2,\ 3,\ 6$ 인 직육면체의 대각선의 길이를 구하시오.`,
        a: r`<p>$\sqrt{2^2+3^2+6^2}=\sqrt{4+9+36}=\sqrt{49}=7$.</p>
<p><strong>답: 7</strong></p>`
      },
      {
        q: r`세 변의 길이가 $5,\ 12,\ x$ 인 삼각형이 직각삼각형일 때, 가능한 $x$ 의 값을 모두 구하시오. (단, $x\gt0$)`,
        a: r`<p>① $x$ 가 빗변: $x^2=25+144=169$ → $x=13$.</p>
<p>② $12$ 가 빗변: $x^2=144-25=119$ → $x=\sqrt{119}$.</p>
<p><strong>답: $x=13$ 또는 $x=\sqrt{119}$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M2 = window.__UNITS_M2 || []).push({
    id: 'prob', no: 9, part: '확률과 통계', title: '경우의 수와 확률',
    summary: '합의 법칙과 곱의 법칙, 줄 세우기·대표 뽑기, 확률의 뜻과 성질, 여사건, 확률의 덧셈과 곱셈, 연속하여 뽑는 확률',
    sections: [
      /* ───────── 0. 경우의 수 ───────── */
      {
        title: '경우의 수 (합의 법칙과 곱의 법칙)',
        body: r`
<p class="lead-line">"<strong>또는</strong>"이면 <strong>더하고</strong>, "<strong>그리고(동시에)</strong>"이면 <strong>곱해요</strong>. 경우의 수는 이 두 가지가 전부라고 해도 과언이 아니에요!</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>사건</strong>: 동전이나 주사위를 던져서 나타나는 결과. 예) 주사위에서 "짝수의 눈이 나온다"</li>
<li><strong>경우의 수</strong>: 어떤 사건이 일어나는 <strong>가짓수</strong>. 예) 짝수의 눈은 2, 4, 6 → 3가지</li>
<li><strong>합의 법칙</strong>: 두 사건 $A,\ B$ 가 <strong>동시에 일어나지 않을 때</strong>, $A$ 또는 $B$ 가 일어나는 경우의 수는 $m+n$.</li>
<li><strong>곱의 법칙</strong>: 사건 $A$ 가 일어나는 각각에 대해 사건 $B$ 가 일어날 때, $A$ 와 $B$ 가 <strong>잇달아(동시에)</strong> 일어나는 경우의 수는 $m\times n$.</li>
</ul>
</div>

<div class="formula">
$$A\text{ 또는 }B:\ m+n\qquad A\text{ 그리고 }B:\ m\times n$$
$$\text{동전 }a\text{개, 주사위 }b\text{개를 동시에 던지면 }\ 2^a\times 6^b\ \text{가지}$$
</div>

<div class="why"><strong class="label">왜 곱할까? — 수형도로 보면</strong>
<p>티셔츠 3벌, 바지 2벌이 있을 때 "티셔츠 한 벌과 바지 한 벌"을 짝지어 입는 방법을 나뭇가지(수형도)로 그려 보면, 티셔츠 하나마다 바지 2개가 가지로 뻗어요.</p>
<ul>
<li>티셔츠 1 → (바지 1, 바지 2) : 2가지</li>
<li>티셔츠 2 → (바지 1, 바지 2) : 2가지</li>
<li>티셔츠 3 → (바지 1, 바지 2) : 2가지</li>
</ul>
<p>"2가지"가 3번 반복되니까 $2+2+2=2\times3=6$ 가지예요. 곱셈은 <strong>같은 수를 여러 번 더하는 것</strong>이라서 곱의 법칙이 되는 거예요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (합의 법칙)</strong>
<p class="exq">주사위 한 개를 던질 때, 눈의 수가 3의 배수이거나 5 이상인 경우의 수를 구하시오.</p>
<div class="exa">
<p>3의 배수: $3,\ 6$ (2가지), 5 이상: $5,\ 6$ (2가지).</p>
<p>그런데 <strong>6은 두 사건에 모두 속해요</strong>. 겹치는 것을 두 번 세면 안 되므로 직접 나열해요.</p>
<p>조건에 맞는 눈: $3,\ 5,\ 6$ → 3가지</p>
<p><strong>답: 3가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (곱의 법칙)</strong>
<p class="exq">간식 3종류, 음료 4종류가 있다. 간식 한 가지와 음료 한 가지를 짝지어 고르는 경우의 수를 구하시오.</p>
<div class="exa">
<p>"간식 <strong>그리고</strong> 음료"이므로 곱해요.</p>
<p>$3\times4=12$</p>
<p><strong>답: 12가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (동전과 주사위)</strong>
<p class="exq">서로 다른 동전 3개를 동시에 던질 때와, 동전 1개와 서로 다른 주사위 2개를 동시에 던질 때의 경우의 수를 각각 구하시오.</p>
<div class="exa">
<p>동전 1개는 (앞, 뒤) 2가지, 주사위 1개는 6가지예요.</p>
<p>동전 3개: $2\times2\times2=8$</p>
<p>동전 1개와 주사위 2개: $2\times6\times6=72$</p>
<p><strong>답: 8가지, 72가지</strong></p>
</div></div>

<p><strong>서로 다른 주사위 두 개</strong>를 던질 때 나오는 눈의 수의 합은 아래 표로 한눈에 볼 수 있어요. (가로: 첫 번째 주사위, 세로: 두 번째 주사위)</p>
<table style="margin:10px auto">
<tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><th>1</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>2</th><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
<tr><th>3</th><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr>
<tr><th>4</th><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>5</th><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr>
<tr><th>6</th><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
</table>

<div class="ex"><strong class="label">예시 4 (두 눈의 합)</strong>
<p class="exq">서로 다른 주사위 두 개를 던질 때, 눈의 합이 5 또는 9인 경우의 수를 구하시오.</p>
<div class="exa">
<p>합이 5: $(1,4),\ (2,3),\ (3,2),\ (4,1)$ → 4가지</p>
<p>합이 9: $(3,6),\ (4,5),\ (5,4),\ (6,3)$ → 4가지</p>
<p>합이 5이면서 동시에 9일 수는 없으므로 합의 법칙을 써요. $4+4=8$</p>
<p><strong>답: 8가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (방정식의 해의 개수)</strong>
<p class="exq">서로 다른 주사위 두 개를 던져 나온 눈의 수를 각각 $x,\ y$ 라 할 때, 방정식 $x+2y=8$ 을 만족하는 경우의 수를 구하시오.</p>
<div class="exa">
<p>$y$ 의 값을 하나씩 정하면 $x$ 가 결정돼요. ($x=8-2y$, 단 $x$ 는 1 이상 6 이하)</p>
<p>$y=1\to x=6$ ✔, $y=2\to x=4$ ✔, $y=3\to x=2$ ✔, $y=4\to x=0$ ✘ ($x$ 는 주사위 눈이 아님)</p>
<p>$(x,y)=(6,1),\ (4,2),\ (2,3)$ → 3가지</p>
<p><strong>답: 3가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (돈을 지불하는 방법)</strong>
<p class="exq">500원짜리 동전 1개, 100원짜리 동전 4개, 50원짜리 동전 5개가 있다. 거스름돈 없이 정확히 1000원을 지불하는 방법은 모두 몇 가지인가? (사용하지 않는 동전이 있어도 된다.)</p>
<div class="exa">
<p>(500원, 100원, 50원)의 개수를 $(i,\ j,\ k)$ 라 하면 $500i+100j+50k=1000$ 이에요.</p>
<p><strong>가장 큰 동전부터 정해요.</strong></p>
<ul>
<li>$i=0$ 이면 $100j+50k=1000$, 100원 4개(400원)와 50원 5개(250원)로는 최대 650원이라 ✘</li>
<li>$i=1$ 이면 $100j+50k=500$, 즉 $k=10-2j$. $k\le5$ 이므로 $j\ge3$ → $(j,k)=(3,4),\ (4,2)$</li>
</ul>
<p>$(1,3,4),\ (1,4,2)$ → 2가지</p>
<p><strong>답: 2가지</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"또는"인데 곱하거나, "그리고"인데 더해요. 문장을 먼저 읽고 <strong>동시에 일어나는지 / 둘 중 하나인지</strong> 판단하세요.</li>
<li>합의 법칙은 <strong>겹치는 경우가 없을 때</strong>만 쓸 수 있어요. 겹치면 중복되는 것을 한 번만 세어요. (예시 1)</li>
<li>서로 <strong>다른</strong> 주사위 두 개에서 $(1,2)$ 와 $(2,1)$ 은 다른 경우예요. 순서쌍으로 구분해서 세요.</li>
<li>동전·주사위 문제에서 개수만큼 거듭제곱하는 것을 잊어요. 동전 3개는 $2\times3$ 이 아니라 $2^3$ 이에요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>빠짐없이, 중복 없이 세는 법</strong></p>
<ul>
<li>순서쌍 $(x,y)$ 는 <strong>$x$ 를 하나씩 고정</strong>하고 가능한 $y$ 의 개수를 세어 더하면 실수가 줄어요. (예: $x=1,2,\cdots,6$ 일 때의 개수를 차례로 적기)</li>
<li>큰 것부터 정하세요. 동전 지불 문제는 <strong>큰 동전의 개수부터</strong> 정하면 가능한 경우가 빨리 줄어요.</li>
<li>두 주사위는 <strong>36가지</strong> 표를 그려 두면 합·곱·크기 비교 문제 대부분이 바로 풀려요.</li>
</ul>`
      },

      /* ───────── 1. 여러 가지 경우의 수 ───────── */
      {
        title: '여러 가지 경우의 수 (줄 세우기·대표 뽑기)',
        body: r`
<p class="lead-line"><strong>순서가 중요한가?</strong>가 첫 번째 질문이에요. 줄을 세우거나 회장·부회장을 뽑는 것은 순서가 중요하고, 그냥 대표 2명을 뽑는 것은 순서가 상관없어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>한 줄로 세우기</strong>: 서로 다른 $n$ 개를 한 줄로 세우는 경우의 수 $=n\times(n-1)\times\cdots\times2\times1$. 이 곱을 $n!$ (엔 팩토리얼)이라 써요.</li>
<li><strong>자격이 다른 대표 뽑기</strong>: $n$ 명 중 회장 1명, 부회장 1명 → 순서가 중요 → $n\times(n-1)$</li>
<li><strong>자격이 같은 대표 뽑기</strong>: $n$ 명 중 대표 2명 → 순서가 상관없음 → $\dfrac{n\times(n-1)}{2}$</li>
<li><strong>자연수 만들기</strong>: 카드로 두 자리 수를 만들 때 <strong>십의 자리에 0은 올 수 없어요</strong>.</li>
</ul>
</div>

<div class="formula">
$$n\text{명을 한 줄로 }:\ n!\qquad 3!=6,\ 4!=24,\ 5!=120$$
$$\text{n명 중 }r\text{명을 뽑아 한 줄로 }:\ n(n-1)\cdots(n-r+1)$$
$$\text{n명 중 2명 (자격 같음)}:\ \dfrac{n(n-1)}{2},\qquad \text{3명 (자격 같음)}:\ \dfrac{n(n-1)(n-2)}{6}$$
</div>

<div class="why"><strong class="label">왜 2로 나눌까? — 순서를 없애는 방법</strong>
<p>5명(A, B, C, D, E) 중 회장·부회장 2명을 뽑으면 $5\times4=20$ 가지예요. 그런데 대표 <strong>2명</strong>(자격 같음)이라면 (A, B) 와 (B, A) 는 <strong>같은 사람들</strong>이에요.</p>
<ul>
<li>순서를 구분하면 20가지, 한 쌍마다 순서만 다른 경우가 2가지씩 있어요.</li>
<li>따라서 $20\div2=10$ 가지예요.</li>
<li>3명을 뽑을 때는 같은 3명이 순서만 달리해서 $3!=6$ 번씩 세어지니까 $6$ 으로 나눠요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (한 줄로 세우기)</strong>
<p class="exq">학생 5명을 한 줄로 세우는 방법은 모두 몇 가지인가?</p>
<div class="exa">
<p>첫째 자리 5명, 둘째 자리 4명, 셋째 자리 3명, 넷째 자리 2명, 다섯째 자리 1명이에요.</p>
<p>$5\times4\times3\times2\times1=120$</p>
<p><strong>답: 120가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (이웃하여 서기)</strong>
<p class="exq">A, B, C, D, E 5명이 한 줄로 설 때, A와 B가 서로 이웃하여 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p><strong>이웃하는 것을 한 묶음</strong>으로 생각해요. (A B)를 한 사람으로 보면 4명(묶음, C, D, E)을 세우는 거예요.</p>
<p>4명을 세우는 경우: $4\times3\times2\times1=24$</p>
<p>묶음 안에서 A, B 의 자리를 바꾸는 경우: 2가지 → $24\times2=48$</p>
<p><strong>답: 48가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (이웃하지 않게 서기)</strong>
<p class="exq">A, B, C, D, E 5명이 한 줄로 설 때, A와 B가 이웃하지 않게 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>"이웃하지 않는다"는 <strong>(전체) − (이웃하는 경우)</strong>로 구해요.</p>
<p>전체: $5!=120$, 이웃하는 경우: 예시 2에서 48</p>
<p>$120-48=72$</p>
<p><strong>답: 72가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (대표 뽑기)</strong>
<p class="exq">후보 6명 중에서 (1) 회장 1명, 부회장 1명을 뽑는 경우, (2) 대표 2명을 뽑는 경우, (3) 회장·부회장·총무를 각각 1명씩 뽑는 경우의 수를 구하시오.</p>
<div class="exa">
<p>(1) 자격이 다르므로 순서가 중요해요. $6\times5=30$</p>
<p>(2) 자격이 같으므로 $\dfrac{6\times5}{2}=15$</p>
<p>(3) $6\times5\times4=120$</p>
<p><strong>답: (1) 30가지 (2) 15가지 (3) 120가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (자연수 만들기)</strong>
<p class="exq">$0,\ 1,\ 2,\ 3,\ 4$ 가 하나씩 적힌 카드 5장 중에서 서로 다른 두 장을 뽑아 만들 수 있는 두 자리 자연수는 모두 몇 개인가?</p>
<div class="exa">
<p>십의 자리에는 0이 올 수 없으므로 $1,\ 2,\ 3,\ 4$ 중 하나 → 4가지.</p>
<p>일의 자리는 십의 자리에 쓴 카드를 제외한 <strong>나머지 4장</strong>(0 포함) → 4가지.</p>
<p>$4\times4=16$</p>
<p><strong>답: 16개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (양 끝, 번갈아 서기)</strong>
<p class="exq">(1) 5명이 한 줄로 설 때, 특정한 두 사람 A, B가 양 끝에 서는 경우의 수 (2) 남학생 3명, 여학생 3명이 한 줄로 설 때, 남학생과 여학생이 번갈아 서는 경우의 수를 구하시오.</p>
<div class="exa">
<p>(1) 양 끝에 A, B를 세우는 방법은 (A, B), (B, A) 2가지, 가운데 3자리에 나머지 3명을 세우는 방법은 $3!=6$ → $2\times6=12$</p>
<p>(2) 번갈아 서려면 남·여·남·여·남·여 또는 여·남·여·남·여·남 이므로 시작이 2가지. 남학생 3명이 서는 방법 $3!=6$, 여학생 3명이 서는 방법 $3!=6$.</p>
<p>$2\times6\times6=72$</p>
<p><strong>답: (1) 12가지 (2) 72가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (적어도 한 명은 여학생)</strong>
<p class="exq">남학생 4명, 여학생 3명 중에서 대표 2명을 뽑을 때, 적어도 한 명은 여학생인 경우의 수를 구하시오.</p>
<div class="exa">
<p>"적어도 한 명은 여학생"의 반대는 <strong>"모두 남학생"</strong>이에요. (전체) − (모두 남학생)으로 구해요.</p>
<p>전체 7명 중 2명: $\dfrac{7\times6}{2}=21$, 남학생 4명 중 2명: $\dfrac{4\times3}{2}=6$</p>
<p>$21-6=15$</p>
<p><strong>답: 15가지</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"자격이 같은" 대표를 뽑을 때 2로 나누는 것을 잊어요. 두 사람이 뽑히면 A, B 와 B, A 가 같아요.</li>
<li>이웃하는 경우에서 묶음 <strong>안의 순서</strong>($\times2$)를 빼먹어요.</li>
<li>두 자리 수를 만들 때 십의 자리에 0을 넣어요. 0이 십의 자리에 오면 한 자리 수예요.</li>
<li>"적어도 한 명은"을 직접 세면 경우가 많아요. 반대 사건(전체 − 없는 경우)으로 바꿔 보세요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>순서 판단 한마디</strong></p>
<ul>
<li>"한 줄로", "회장·부회장", "~자리에 앉는" → <strong>순서가 있다</strong> → 곱하기만</li>
<li>"대표 $n$ 명", "~를 고른다" → <strong>순서가 없다</strong> → 곱한 뒤 $n!$ 로 나누기 ($n=2$ 이면 2, $n=3$ 이면 6)</li>
<li>"이웃한다" → 묶어서 $\times$ (묶음 안의 순서). "이웃하지 않는다" → (전체) $-$ (이웃)</li>
<li>"적어도 하나" → 반대 사건을 이용!</li>
</ul>`
      },

      /* ───────── 2. 확률의 뜻과 성질 ───────── */
      {
        title: '확률의 뜻과 성질',
        body: r`
<p class="lead-line">확률은 <strong>"전체 중에서 원하는 경우가 차지하는 비율"</strong>이에요. 분모는 모든 경우, 분자는 우리가 원하는 경우!</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>확률</strong>: 어떤 사건이 일어날 가능성을 수로 나타낸 것.</li>
<li>어떤 실험에서 일어날 수 있는 모든 경우의 수가 $n$, 사건 $A$ 가 일어나는 경우의 수가 $a$ 일 때, <strong>사건 $A$ 가 일어날 확률</strong>은 $p=\dfrac{a}{n}$ (단, 각 경우가 일어날 가능성이 같을 때)</li>
<li><strong>여사건</strong>: 사건 $A$ 가 <strong>일어나지 않는</strong> 사건.</li>
</ul>
</div>

<div class="formula">
$$p=\dfrac{(\text{사건 }A\text{가 일어나는 경우의 수})}{(\text{모든 경우의 수})}$$
$$0\le p\le1\qquad (\text{반드시 일어남}:1,\ \text{절대 일어나지 않음}:0)$$
$$(\text{사건 }A\text{가 일어나지 않을 확률})=1-p$$
$$(\text{적어도 하나는 }\cdots)=1-(\text{하나도 }\cdots\text{ 않을 확률})$$
</div>

<div class="why"><strong class="label">왜 $1-p$ 일까?</strong>
<p>모든 경우의 수가 $n$ 이고 사건 $A$ 가 $a$ 가지라면, $A$ 가 아닌 경우는 $n-a$ 가지예요.</p>
<ul>
<li>$A$ 가 일어나지 않을 확률 $=\dfrac{n-a}{n}=1-\dfrac{a}{n}=1-p$</li>
<li>예) 주사위에서 6이 나올 확률이 $\dfrac16$ 이므로 6이 나오지 않을 확률은 $1-\dfrac16=\dfrac56$.</li>
<li>"적어도 하나"는 경우가 많지만, 그 반대인 "하나도 없다"는 한 가지뿐인 경우가 많아서 $1-p$ 가 훨씬 편해요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (주사위)</strong>
<p class="exq">주사위 한 개를 던질 때, 나오는 눈의 수가 소수일 확률을 구하시오.</p>
<div class="exa">
<p>모든 경우: 6가지. 소수인 눈: $2,\ 3,\ 5$ → 3가지.</p>
<p>$\dfrac36=\dfrac12$ (기약분수로 나타내요)</p>
<p><strong>답: $\dfrac12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (동전)</strong>
<p class="exq">서로 다른 동전 3개를 동시에 던질 때, 앞면이 2개 나올 확률을 구하시오.</p>
<div class="exa">
<p>모든 경우: $2^3=8$가지.</p>
<p>앞면이 2개: (앞, 앞, 뒤), (앞, 뒤, 앞), (뒤, 앞, 앞) → 3가지</p>
<p><strong>답: $\dfrac38$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (주머니 속의 공)</strong>
<p class="exq">빨간 공 3개, 파란 공 5개, 노란 공 2개가 들어 있는 주머니에서 공 한 개를 꺼낼 때, 파란 공이 아닐 확률을 구하시오.</p>
<div class="exa">
<p>전체 10개 중 파란 공 5개이므로 파란 공일 확률은 $\dfrac5{10}=\dfrac12$.</p>
<p>파란 공이 아닐 확률 $=1-\dfrac12=\dfrac12$ (빨간 공과 노란 공: $\dfrac{3+2}{10}=\dfrac12$ 로 확인)</p>
<p><strong>답: $\dfrac12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (두 눈의 합)</strong>
<p class="exq">서로 다른 주사위 두 개를 동시에 던질 때, 눈의 합이 7일 확률을 구하시오.</p>
<div class="exa">
<p>모든 경우: $6\times6=36$가지.</p>
<p>합이 7: $(1,6),\ (2,5),\ (3,4),\ (4,3),\ (5,2),\ (6,1)$ → 6가지</p>
<p>$\dfrac6{36}=\dfrac16$</p>
<p><strong>답: $\dfrac16$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (적어도 하나)</strong>
<p class="exq">서로 다른 동전 3개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구하시오.</p>
<div class="exa">
<p>"적어도 한 개는 앞면"의 반대는 <strong>"모두 뒷면"</strong>이에요.</p>
<p>모두 뒷면일 확률: $\dfrac18$</p>
<p>$1-\dfrac18=\dfrac78$</p>
<p><strong>답: $\dfrac78$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (카드와 제비)</strong>
<p class="exq">(1) $1$ 부터 $20$ 까지의 자연수가 하나씩 적힌 카드 20장에서 한 장을 뽑을 때, 4의 배수일 확률을 구하시오. (2) 제비 8개 중 3개가 당첨 제비일 때, 한 개를 뽑아 당첨 제비가 아닐 확률을 구하시오.</p>
<div class="exa">
<p>(1) 4의 배수: $4,\ 8,\ 12,\ 16,\ 20$ → 5개. $\dfrac5{20}=\dfrac14$</p>
<p>(2) 당첨이 아닌 제비는 $8-3=5$ 개이므로 $\dfrac58$. (또는 $1-\dfrac38=\dfrac58$)</p>
<p><strong>답: (1) $\dfrac14$ (2) $\dfrac58$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (방정식과 확률)</strong>
<p class="exq">서로 다른 주사위 두 개를 던져 나온 눈의 수를 각각 $x,\ y$ 라 할 때, $x+y\ge10$ 일 확률을 구하시오.</p>
<div class="exa">
<p>합이 10: $(4,6),\ (5,5),\ (6,4)$ → 3가지, 합이 11: $(5,6),\ (6,5)$ → 2가지, 합이 12: $(6,6)$ → 1가지</p>
<p>모두 $3+2+1=6$ 가지이므로 $\dfrac6{36}=\dfrac16$</p>
<p><strong>답: $\dfrac16$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>확률은 <strong>항상 0 이상 1 이하</strong>예요. 답이 $\dfrac43$ 처럼 1보다 크면 분자·분모를 거꾸로 쓴 거예요.</li>
<li>분모(전체 경우)를 잘못 세요. 서로 <strong>다른</strong> 주사위 두 개는 36가지, 동전 3개는 8가지예요.</li>
<li>"앞면이 2개"를 구할 때 (앞, 앞, 뒤) 의 <strong>순서 구분</strong>을 잊어요. 어느 동전이 뒷면인지에 따라 3가지예요.</li>
<li>기약분수로 쓰지 않아요. $\dfrac{6}{36}$ 는 $\dfrac16$ 로 약분해서 답해요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>확률은 "분수" 두 줄 계산</strong></p>
<ul>
<li>분모 = 모든 경우의 수 (먼저 구해 놓기), 분자 = 원하는 경우의 수. 둘 다 <strong>같은 방법(순서 구분 여부)</strong>으로 세어야 해요.</li>
<li>"적어도 ~", "~가 아닌" 이 나오면 바로 <strong>$1-(\text{반대 사건의 확률})$</strong>.</li>
<li>두 주사위 문제는 36칸 표를 그려서 원하는 칸에 색칠하는 느낌으로 세면 틀릴 일이 거의 없어요.</li>
</ul>`
      },

      /* ───────── 3. 확률의 계산 ───────── */
      {
        title: '확률의 계산 (덧셈·곱셈·연속하여 뽑기)',
        body: r`
<p class="lead-line">확률도 경우의 수처럼 <strong>"또는" → 더하고, "그리고(동시에·잇달아)" → 곱해요</strong>. 단, 곱셈은 <strong>한 사건이 다른 사건에 영향을 주지 않을 때</strong>가 기본이에요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>확률의 덧셈</strong>: 두 사건 $A,\ B$ 가 <strong>동시에 일어나지 않을 때</strong>, $A$ 또는 $B$ 가 일어날 확률은 $p+q$.</li>
<li><strong>확률의 곱셈</strong>: 두 사건 $A,\ B$ 가 서로 <strong>영향을 주지 않을 때(독립)</strong>, $A$ 와 $B$ 가 <strong>동시에(잇달아)</strong> 일어날 확률은 $p\times q$.</li>
<li><strong>연속하여 뽑기</strong>: 꺼낸 것을 <strong>다시 넣으면</strong> 매번 전체 개수가 같아요(독립). <strong>다시 넣지 않으면</strong> 둘째 번 전체 개수가 하나 줄어요.</li>
</ul>
</div>

<div class="formula">
$$P(A\text{ 또는 }B)=p+q\quad(\text{동시에 일어나지 않을 때})$$
$$P(A\text{ 그리고 }B)=p\times q\quad(\text{서로 영향을 주지 않을 때})$$
$$(\text{적어도 한 번 일어날 확률})=1-(\text{한 번도 일어나지 않을 확률})$$
</div>

<div class="why"><strong class="label">왜 곱할까? — 36칸 표로 보기</strong>
<p>주사위를 두 번 던져 "처음에는 짝수, 두 번째에는 3의 배수"일 확률을 구해요.</p>
<ul>
<li>처음에 짝수가 나올 확률 $\dfrac36=\dfrac12$, 두 번째에 3의 배수가 나올 확률 $\dfrac26=\dfrac13$.</li>
<li>36칸 중 조건을 만족하는 칸은 (짝수 3가지) $\times$ (3의 배수 2가지) $=6$ 칸 → $\dfrac6{36}=\dfrac16$.</li>
<li>한편 $\dfrac12\times\dfrac13=\dfrac16$ 으로 똑같아요. 분모끼리 곱해서 전체 경우 $6\times6$, 분자끼리 곱해서 원하는 경우 $3\times2$ 가 되기 때문이에요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (확률의 덧셈)</strong>
<p class="exq">주사위 한 개를 던질 때, 나오는 눈의 수가 2의 배수이거나 5의 배수일 확률을 구하시오.</p>
<div class="exa">
<p>2의 배수: $2,\ 4,\ 6$ → $\dfrac36$, 5의 배수: $5$ → $\dfrac16$</p>
<p>동시에 일어날 수 없으므로 $\dfrac36+\dfrac16=\dfrac46=\dfrac23$</p>
<p><strong>답: $\dfrac23$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (겹치는 사건)</strong>
<p class="exq">주사위 한 개를 던질 때, 나오는 눈의 수가 2의 배수이거나 3의 배수일 확률을 구하시오.</p>
<div class="exa">
<p>2의 배수 $\{2,4,6\}$, 3의 배수 $\{3,6\}$ 에서 <strong>6이 겹쳐요</strong>. 따라서 단순히 더하면 안 돼요.</p>
<p>직접 나열하면 $\{2,3,4,6\}$ → 4가지 → $\dfrac46=\dfrac23$</p>
<p><strong>답: $\dfrac23$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (확률의 곱셈)</strong>
<p class="exq">A가 과녁을 명중시킬 확률은 $\dfrac23$, B가 명중시킬 확률은 $\dfrac34$ 이다. 두 사람이 각각 한 번씩 쏠 때, 두 사람 모두 명중시킬 확률을 구하시오.</p>
<div class="exa">
<p>두 사람의 결과는 서로 영향을 주지 않으므로 곱해요.</p>
<p>$\dfrac23\times\dfrac34=\dfrac{6}{12}=\dfrac12$</p>
<p><strong>답: $\dfrac12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (적어도 한 사람)</strong>
<p class="exq">위 예시 3에서 적어도 한 사람이 명중시킬 확률을 구하시오.</p>
<div class="exa">
<p>반대는 "<strong>두 사람 모두 명중시키지 못한다</strong>"예요.</p>
<p>A가 못 맞힐 확률 $1-\dfrac23=\dfrac13$, B가 못 맞힐 확률 $1-\dfrac34=\dfrac14$</p>
<p>둘 다 못 맞힐 확률 $\dfrac13\times\dfrac14=\dfrac1{12}$ → $1-\dfrac1{12}=\dfrac{11}{12}$</p>
<p><strong>답: $\dfrac{11}{12}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (꺼낸 공을 다시 넣는 경우)</strong>
<p class="exq">빨간 공 3개, 파란 공 2개가 들어 있는 주머니에서 공을 한 개 꺼내 색을 확인하고 다시 넣은 뒤 또 한 개를 꺼낼 때, 두 번 모두 빨간 공일 확률을 구하시오.</p>
<div class="exa">
<p>다시 넣으므로 매번 전체 5개 중 빨간 공 3개예요.</p>
<p>$\dfrac35\times\dfrac35=\dfrac9{25}$</p>
<p><strong>답: $\dfrac9{25}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (꺼낸 공을 다시 넣지 않는 경우)</strong>
<p class="exq">위와 같은 주머니에서 공을 한 개씩 두 번 연속하여 꺼낼 때(꺼낸 공은 다시 넣지 않는다), 두 번 모두 빨간 공일 확률을 구하시오.</p>
<div class="exa">
<p>첫째 번: 5개 중 빨간 공 3개 → $\dfrac35$</p>
<p>둘째 번: 빨간 공 한 개를 꺼냈으니 <strong>4개 중 빨간 공 2개</strong> → $\dfrac24=\dfrac12$</p>
<p>$\dfrac35\times\dfrac12=\dfrac3{10}$</p>
<p><strong>답: $\dfrac3{10}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (제비뽑기는 공평할까?)</strong>
<p class="exq">제비 5개 중 2개가 당첨 제비이다. A, B 두 사람이 차례로 한 개씩 뽑을 때(뽑은 제비는 다시 넣지 않는다), (1) A가 당첨될 확률, (2) B가 당첨될 확률을 구하시오.</p>
<div class="exa">
<p>(1) A: $\dfrac25$</p>
<p>(2) B가 당첨되는 경우는 두 가지예요.</p>
<ul>
<li>A 당첨, B 당첨: $\dfrac25\times\dfrac14=\dfrac1{10}$</li>
<li>A 꽝, B 당첨: $\dfrac35\times\dfrac24=\dfrac3{10}$</li>
</ul>
<p>두 경우는 동시에 일어나지 않으므로 더해요. $\dfrac1{10}+\dfrac3{10}=\dfrac4{10}=\dfrac25$</p>
<p>A와 B의 당첨 확률이 같아요. 즉 <strong>제비뽑기는 순서와 상관없이 공평해요</strong>.</p>
<p><strong>답: (1) $\dfrac25$ (2) $\dfrac25$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (연속 세 번)</strong>
<p class="exq">어느 날 비가 올 확률이 $\dfrac14$ 이다. 이틀 연속으로 비가 오지 않을 확률을 구하시오.</p>
<div class="exa">
<p>하루 비가 오지 않을 확률 $1-\dfrac14=\dfrac34$</p>
<p>이틀 연속: $\dfrac34\times\dfrac34=\dfrac9{16}$</p>
<p><strong>답: $\dfrac9{16}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"또는"인데 곱해요. <strong>"또는" → 더하기, "그리고" → 곱하기</strong>를 문장에서 먼저 찾아요.</li>
<li>겹치는 사건(예: 2의 배수와 3의 배수의 6)을 이중으로 더해요.</li>
<li>다시 넣지 않는 경우인데 둘째 번의 분모를 그대로 두어요. <strong>꺼낼 때마다 전체 개수가 줄어요</strong>.</li>
<li>"적어도 한 번"을 직접 구하다 경우를 빼먹어요. $1-(\text{한 번도 안 일어날 확률})$ 를 쓰세요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>연속 뽑기 체크리스트</strong></p>
<ul>
<li>다시 넣는다 → 모든 단계의 분모가 같다 → 분수끼리 곱</li>
<li>다시 넣지 않는다 → 분모가 $5,\ 4,\ 3,\ \cdots$ 로 줄고, 뽑힌 색의 개수도 함께 줄어든다</li>
<li>순서가 바뀐 경우가 여러 가지(예: 빨강·파랑, 파랑·빨강)이면 <strong>각각 구해서 더한다</strong>.</li>
</ul>
<p><strong>계산 요령</strong>: 곱하기 전에 <strong>약분</strong>부터! $\dfrac23\times\dfrac34$ 에서 3을 먼저 지우면 $\dfrac24=\dfrac12$ 이 바로 나와요.</p>`
      },

      /* ───────── 4. (추가) 확률 한눈에 정리 ───────── */
      {
        title: '경우의 수와 확률 한눈에 정리',
        body: r`
<p class="lead-line">이 단원은 <strong>"어떤 법칙을 쓸까?"</strong>만 정확히 고르면 계산은 쉬워요. 아래 표로 마지막 점검을 해 보세요.</p>

<table>
<tr><th>상황 / 말</th><th>할 일</th><th>예</th></tr>
<tr><td>또는, ~이거나</td><td>더한다 (겹치면 중복 제거)</td><td>$4+4$</td></tr>
<tr><td>그리고, 동시에, 잇달아</td><td>곱한다</td><td>$3\times4$</td></tr>
<tr><td>한 줄로 세우기 $n$ 명</td><td>$n\times(n-1)\times\cdots\times1$</td><td>$5!=120$</td></tr>
<tr><td>이웃한다</td><td>묶어서 세고 $\times$ (묶음 안 순서)</td><td>$4!\times2=48$</td></tr>
<tr><td>이웃하지 않는다 / 적어도 하나</td><td>(전체) $-$ (반대)</td><td>$120-48=72$</td></tr>
<tr><td>자격이 같은 대표 2명</td><td>$\dfrac{n(n-1)}{2}$</td><td>$\dfrac{6\times5}{2}=15$</td></tr>
<tr><td>확률의 정의</td><td>(원하는 경우) $\div$ (전체 경우)</td><td>$\dfrac{3}{8}$</td></tr>
<tr><td>일어나지 않을 확률</td><td>$1-p$</td><td>$1-\dfrac16=\dfrac56$</td></tr>
<tr><td>확률의 덧셈 / 곱셈</td><td>$p+q$ / $p\times q$</td><td>$\dfrac36+\dfrac16$ / $\dfrac23\times\dfrac34$</td></tr>
</table>

<div class="ex"><strong class="label">종합 예시</strong>
<p class="exq">남학생 3명, 여학생 2명이 한 줄로 설 때, 여학생 2명이 서로 이웃하지 않을 확률을 구하시오.</p>
<div class="exa">
<p>모든 경우의 수: $5!=120$.</p>
<p>여학생이 이웃하는 경우: 2명을 묶어 4명을 세우고($4!=24$) 묶음 안의 순서($2$) → $24\times2=48$</p>
<p>이웃하지 않는 경우: $120-48=72$</p>
<p>확률: $\dfrac{72}{120}=\dfrac35$</p>
<p><strong>답: $\dfrac35$</strong></p>
</div></div>

<div class="warn"><strong class="label">시험 전 마지막 점검</strong>
<ul>
<li>확률의 답이 $0$ 이상 $1$ 이하인가?</li>
<li>분수를 <strong>기약분수</strong>로 나타냈나?</li>
<li>같은 방법으로 분모와 분자를 세었나? (순서 구분 여부 통일)</li>
</ul>
</div>
`,
        tip: r`
<p><strong>검산 습관</strong>: 확률을 구한 뒤 <strong>여사건의 확률</strong>도 구해서 두 확률의 합이 1이 되는지 확인해 보세요. 합이 1이 아니면 어딘가 빠졌거나 겹쳐 센 거예요.</p>`
      }
    ],
    examples: [
      {
        q: r`서로 다른 주사위 두 개를 동시에 던질 때, 나오는 두 눈의 수의 곱이 홀수인 경우의 수를 구하시오.`,
        a: r`<p>곱이 홀수이려면 <strong>두 눈이 모두 홀수</strong>여야 해요.</p>
<p>홀수의 눈은 $1,\ 3,\ 5$ 의 3가지이므로 $3\times3=9$</p>
<p><strong>답: 9가지</strong></p>`
      },
      {
        q: r`6명 중에서 회장 1명, 부회장 1명을 뽑는 경우의 수와 대표 2명을 뽑는 경우의 수를 각각 구하시오.`,
        a: r`<p>회장·부회장: 순서가 중요 → $6\times5=30$</p>
<p>대표 2명: 순서가 상관없으므로 $30\div2=15$</p>
<p><strong>답: 30가지, 15가지</strong></p>`
      },
      {
        q: r`$1,\ 2,\ 3,\ 4,\ 5$ 가 하나씩 적힌 카드 5장 중에서 서로 다른 두 장을 뽑아 두 자리 자연수를 만들 때, 그 수가 짝수일 확률을 구하시오.`,
        a: r`<p>두 자리 자연수의 개수: $5\times4=20$</p>
<p>짝수가 되려면 일의 자리가 $2$ 또는 $4$ → 2가지, 십의 자리는 나머지 4장 중 하나 → 4가지. $2\times4=8$</p>
<p>확률 $=\dfrac8{20}=\dfrac25$</p>
<p><strong>답: $\dfrac25$</strong></p>`
      },
      {
        q: r`서로 다른 동전 2개와 주사위 1개를 동시에 던질 때, 동전은 모두 앞면이고 주사위는 홀수의 눈이 나올 확률을 구하시오.`,
        a: r`<p>동전 2개가 모두 앞면일 확률: $\dfrac12\times\dfrac12=\dfrac14$</p>
<p>주사위가 홀수일 확률: $\dfrac36=\dfrac12$</p>
<p>서로 영향을 주지 않으므로 곱해요. $\dfrac14\times\dfrac12=\dfrac18$</p>
<p><strong>답: $\dfrac18$</strong></p>`
      },
      {
        q: r`빨간 공 4개, 파란 공 2개가 들어 있는 주머니에서 공을 한 개씩 두 번 연속하여 꺼낼 때(꺼낸 공은 다시 넣지 않는다), 두 번 모두 파란 공일 확률을 구하시오.`,
        a: r`<p>첫째 번: 전체 6개 중 파란 공 2개 → $\dfrac26=\dfrac13$</p>
<p>둘째 번: 전체 5개 중 파란 공 1개 → $\dfrac15$</p>
<p>$\dfrac13\times\dfrac15=\dfrac1{15}$</p>
<p><strong>답: $\dfrac1{15}$</strong></p>`
      },
      {
        q: r`명중률이 각각 $\dfrac12,\ \dfrac13$ 인 두 사람 A, B가 한 번씩 쏠 때, 적어도 한 사람은 명중시킬 확률을 구하시오.`,
        a: r`<p>둘 다 못 맞힐 확률: $\left(1-\dfrac12\right)\times\left(1-\dfrac13\right)=\dfrac12\times\dfrac23=\dfrac13$</p>
<p>적어도 한 사람이 맞힐 확률: $1-\dfrac13=\dfrac23$</p>
<p><strong>답: $\dfrac23$</strong></p>`
      }
    ]
  });
})();

  

window.MATH_MIDDLE2 = { gradeName: '중2', units: window.__UNITS_M2.slice().sort(function (a, b) { return a.no - b.no; }) };

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['expo'] = [
/* 0. 지수법칙 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문자가 "몇 번 곱해졌는지" 개수만 세면 돼요!</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>블록 $a$ 를 줄줄이 이어 붙인다고 생각해 봐요. $a^3$ 은 블록 3개가 붙은 줄, $a^2$ 는 블록 2개가 붙은 줄이에요.</p>
    <p>두 줄을 이어 붙이면 블록이 3개 + 2개 = 5개가 되죠? 그래서 $a^3\times a^2=a^5$ 예요. 위에 작게 쓴 숫자(지수)는 <b>블록의 개수</b>예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>곱하기</b>: 블록 줄을 이어 붙이니까 개수를 <b>더해요</b>. $a^3\times a^2=a^5$</li>
      <li><b>거듭제곱의 거듭제곱</b>: $(a^2)^3$ 은 "블록 2개짜리 줄"을 3묶음 모은 거예요. $2+2+2=6$ 이니까 개수를 <b>곱해요</b>. $(a^2)^3=a^6$</li>
      <li><b>나누기</b>: 위아래에서 같은 블록을 짝지어 지워요. $a^5\div a^2$ 는 5개 중 2개를 지우니까 3개가 남아요. 개수를 <b>빼요</b>. $a^5\div a^2=a^3$</li>
    </ol>
    <p>예) $2^3\times2^2$: 8 × 4 = 32 이고, $2^5=32$ 예요. 정말 같죠?</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>밑</b>: 곱해지는 그 수나 문자. $a^3$ 에서 $a$.</li>
      <li><b>지수</b>: 위에 작게 쓴 수. 밑을 몇 번 곱했는지 알려 줘요.</li>
      <li><b>거듭제곱</b>: 같은 것을 여러 번 곱한 것.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>곱하기 → 지수를 더해요.</li>
      <li>거듭제곱의 거듭제곱 → 지수를 곱해요.</li>
      <li>나누기 → 지수를 빼요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$a^2+a^3$ 처럼 <b>더하기</b>일 때는 지수법칙을 쓰지 않아요. 블록 줄을 "이어 붙이는" 게 아니라 "따로 두는" 거라서 그대로 두어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $a^4\times a^3$ 은?</summary><div class="easy-a">블록 4개 + 3개 = 7개 → <b>$a^7$</b></div></details>
    <details class="easy-q"><summary>② $(a^2)^4$ 은?</summary><div class="easy-a">2개짜리 줄이 4묶음이니까 $2\times4=8$ → <b>$a^8$</b></div></details>
    <details class="easy-q"><summary>③ $a^7\div a^4$ 은?</summary><div class="easy-a">7개에서 4개를 지우면 3개 → <b>$a^3$</b></div></details>
  </div>
</div>`,

/* 1. 단항식의 곱셈과 나눗셈 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>숫자는 숫자끼리, 문자는 문자끼리 따로따로 계산해요!</b></p>
  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>가방 정리를 떠올려 봐요. 필통은 필통끼리, 공책은 공책끼리 모으면 편하죠? 곱셈도 같아요. 숫자는 한 칸에, 문자는 다른 칸에 모아서 계산해요.</p>
  </div>
  <div class="easy-step"><strong>👣 곱하기, 하나씩 따라 해 봐요</strong>
    <ol>
      <li>숫자끼리 곱해요: $2\times3=6$</li>
      <li>같은 문자는 개수를 더해요: $x^2\times x^3=x^5$</li>
      <li>합쳐서 써요.</li>
    </ol>
    <p>예) $2x^2\times3x^3=6x^5$</p>
  </div>
  <div class="easy-step"><strong>👣 나누기, 하나씩 따라 해 봐요</strong>
    <ol>
      <li>숫자끼리 나눠요: $12\div4=3$</li>
      <li>같은 문자는 위아래에서 지워요. $ab\div a$ 는 $a$ 가 지워져서 $b$ 가 남아요.</li>
    </ol>
    <p>예) $12ab\div4a=3b$ (숫자는 $12\div4=3$, $a$ 는 지워지고 $b$ 만 남아요)</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>단항식</b>: 숫자와 문자가 곱해져서 한 덩어리로 된 식. 예: $3x^2y$, $-5a$.</li>
      <li><b>계수</b>: 문자 앞에 붙은 숫자. $3x$ 에서 3.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>곱셈: 숫자 × 숫자, 문자 개수는 더하기.</li>
      <li>나눗셈: 숫자 ÷ 숫자, 같은 문자는 지우기(개수 빼기).</li>
      <li>$(-2x)^2=(-2x)\times(-2x)=4x^2$ 처럼 괄호 안 전부 제곱해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3x\times4x$ 는 $12x$ 가 아니에요. $x$ 도 곱해지니까 $12x^2$ 이에요. 그리고 $(-3)^2$ 는 $-9$ 가 아니라 $(-3)\times(-3)=9$ 예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $4a\times2b$ 는?</summary><div class="easy-a">숫자 $4\times2=8$, 문자는 $a$ 와 $b$ → <b>$8ab$</b></div></details>
    <details class="easy-q"><summary>② $6x^3\div2x$ 는?</summary><div class="easy-a">숫자 $6\div2=3$, 문자 $x^3\div x=x^2$ → <b>$3x^2$</b></div></details>
    <details class="easy-q"><summary>③ $(-2x)^2$ 는?</summary><div class="easy-a">$(-2)\times(-2)=4$, $x\times x=x^2$ → <b>$4x^2$</b></div></details>
  </div>
</div>`,

/* 2. 다항식의 덧셈과 뺄셈 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 종류끼리만 더하고 빼요!</b></p>
  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>사과 3개와 배 2개가 있어요. 거기에 사과 1개와 배 4개를 더 받았어요. 사과는 사과끼리 $3+1=4$ 개, 배는 배끼리 $2+4=6$ 개예요. 사과와 배를 합쳐서 "5 사과배"라고 하지는 않죠?</p>
    <p>식도 같아요. $x$ 를 사과, 숫자를 배라고 생각해요. $(3x+2)+(x+4)=4x+6$</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>괄호를 풀어요. (앞에 $-$ 가 있으면 괄호 안의 부호를 <b>모두 반대로</b> 바꿔요.)</li>
      <li>같은 종류끼리 모아요. ($x$ 는 $x$ 끼리, 숫자는 숫자끼리)</li>
      <li>계산해서 써요.</li>
    </ol>
    <p>예) $(5x+3)-(2x+1)=5x+3-2x-1=3x+2$</p>
    <p>예) $(4x+3)-(x-2)=4x+3-x+2=3x+5$ ($-2$ 앞에 $-$ 가 붙으면 $+2$ 가 돼요)</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>다항식</b>: 항(더해진 덩어리)이 여러 개인 식. 예: $3x+2$.</li>
      <li><b>동류항</b>: 같은 종류의 항. $2x$ 와 $5x$ 는 같은 종류, $x^2$ 와 $x$ 는 다른 종류예요.</li>
      <li><b>이차식</b>: 문자가 두 번 곱해진 항($x^2$)이 가장 높은 식.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>같은 종류끼리만 계산해요.</li>
      <li>빼기 괄호는 안의 부호를 전부 바꿔요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$-(x-2)$ 를 $-x-2$ 라고 하면 틀려요. 앞의 $-$ 가 괄호 안 모든 항에 적용돼서 $-x+2$ 예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(2x+5)+(3x-1)$ 은?</summary><div class="easy-a">$x$ 끼리 $2+3=5$, 숫자끼리 $5-1=4$ → <b>$5x+4$</b></div></details>
    <details class="easy-q"><summary>② $(6x-4)-(2x-3)$ 은?</summary><div class="easy-a">$6x-4-2x+3$ → $x$ 끼리 $4x$, 숫자끼리 $-4+3=-1$ → <b>$4x-1$</b></div></details>
  </div>
</div>`,

/* 3. 다항식과 단항식의 곱셈·나눗셈, 혼합 계산 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>괄호 밖의 것을 괄호 안 "모두에게" 나눠 줘요!</b></p>
  <div class="easy-box"><strong>🍪 이렇게 생각해 봐요</strong>
    <p>한 봉지에 쿠키 2개와 젤리 3개가 들어 있어요. 이런 봉지가 4개 있으면 쿠키는 $4\times2=8$ 개, 젤리는 $4\times3=12$ 개예요. 봉지 수를 쿠키와 젤리 <b>둘 다</b>에 곱했죠?</p>
    <p>식도 같아요. $2x(x+3)$ 은 $2x$ 를 $x$ 에도, $3$ 에도 곱해요. $2x\times x=2x^2$, $2x\times3=6x$ 이므로 $2x^2+6x$ 예요.</p>
  </div>
  <div class="easy-step"><strong>👣 나누기도 똑같이 해 봐요</strong>
    <ol>
      <li>나누는 식을 괄호 안 <b>각각의 항</b>에 나눠요.</li>
      <li>하나씩 계산해서 이어 써요.</li>
    </ol>
    <p>예) $(6x^2+9x)\div3x$ 는 $6x^2\div3x=2x$, $9x\div3x=3$ 이므로 $2x+3$ 이에요.</p>
  </div>
  <div class="easy-step"><strong>🧮 섞여 있을 때는 순서대로</strong>
    <ol>
      <li>괄호 풀기(곱셈·나눗셈)를 먼저 해요.</li>
      <li>그다음 더하기·빼기로 같은 종류를 모아요.</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>분배법칙</b>: 괄호 밖의 수를 괄호 안 모두에게 나눠 주며 곱하는 규칙.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>곱할 때도, 나눌 때도 괄호 안 <b>모든 항</b>에게 해 줘요.</li>
      <li>부호(+, −)도 같이 챙겨요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3a(2a+1)$ 에서 $2a$ 에만 곱하고 $1$ 은 빼먹으면 안 돼요. $6a^2+3a$ 처럼 둘 다 곱해야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3a(2a+1)$ 은?</summary><div class="easy-a">$3a\times2a=6a^2$, $3a\times1=3a$ → <b>$6a^2+3a$</b></div></details>
    <details class="easy-q"><summary>② $(8a^2-4a)\div4a$ 는?</summary><div class="easy-a">$8a^2\div4a=2a$, $4a\div4a=1$ → <b>$2a-1$</b></div></details>
  </div>
</div>`,

/* 4. 식의 값과 등식의 변형 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문자 자리에 진짜 숫자를 넣어 계산하거나, 원하는 문자를 혼자 남겨요!</b></p>
  <div class="easy-box"><strong>🎮 이렇게 생각해 봐요</strong>
    <p>식은 "빈칸이 있는 계산 기계"와 같아요. $2x+1$ 은 "받은 수를 2배 하고 1을 더하는 기계"예요. $x$ 칸에 3을 넣으면 $2\times3+1=7$ 이 나와요. 이것이 <b>식의 값</b>이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 값 구하기, 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문자를 지우고 그 자리에 숫자를 넣어요. (음수는 꼭 괄호로 감싸요.)</li>
      <li>곱하기·나누기를 먼저, 더하기·빼기를 나중에 해요.</li>
    </ol>
    <p>예) $x=-2$ 일 때 $3x^2$ 은 $3\times(-2)^2=3\times4=12$ 예요.</p>
  </div>
  <div class="easy-step"><strong>👣 문자 혼자 남기기 (등식의 변형)</strong>
    <p>양팔 저울을 떠올려 봐요. 양쪽에 똑같은 것을 더하거나 빼도 저울은 계속 평평해요.</p>
    <ol>
      <li>남기고 싶은 문자가 있는 쪽을 정해요.</li>
      <li>그 문자가 아닌 것들을 양쪽에서 똑같이 빼거나 더해서 옮겨요.</li>
    </ol>
    <p>예) $2x+y=10$ 에서 $y$ 만 남기려면 양쪽에서 $2x$ 를 빼요. 그러면 $y=10-2x$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>식의 값</b>: 문자에 숫자를 넣어서 계산한 결과.</li>
      <li><b>대입</b>: 문자 자리에 수를 넣는 것.</li>
      <li><b>등식</b>: 등호(=)로 이어진 식. 양쪽이 같다는 뜻이에요.</li>
      <li><b>$y$ 에 대하여 풀기</b>: $y=$ 모양으로 만들기.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>음수를 넣을 때는 괄호를 꼭 써요: $(-2)^2=4$.</li>
      <li>옮길 때는 양쪽에 똑같이 해 줘요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x=-1$ 일 때 $x^2$ 을 $-1$ 이라고 하면 안 돼요. $(-1)\times(-1)=1$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x=2$ 일 때 $4x-3$ 은?</summary><div class="easy-a">$4\times2-3=8-3=$ <b>5</b></div></details>
    <details class="easy-q"><summary>② $x=-1$ 일 때 $x^2+2x$ 는?</summary><div class="easy-a">$(-1)^2+2\times(-1)=1-2=$ <b>$-1$</b></div></details>
    <details class="easy-q"><summary>③ $2x+y=7$ 을 $y$ 에 대하여 풀면?</summary><div class="easy-a">양쪽에서 $2x$ 를 빼요 → <b>$y=7-2x$</b></div></details>
  </div>
</div>`,

/* 5. 문자를 사용한 설명 */
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문자로 "모든 경우"를 한꺼번에 나타내서 항상 맞다는 걸 보여 줘요!</b></p>
  <div class="easy-box"><strong>🔍 이렇게 생각해 봐요</strong>
    <p>"연속한 세 수 2, 3, 4를 더하면 9, 3의 배수!" 이건 한 번 확인한 거예요. 다른 수도 될까요? 5, 6, 7은 18 로 3의 배수예요. 그런데 이렇게 하나씩 해서는 "항상"이라고 말할 수 없어요.</p>
    <p>그래서 <b>문자</b>를 써요. 문자는 어떤 수든 될 수 있으니까 모든 경우를 한 번에 보여 줄 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문자로 수를 나타내요.
        <ul>
          <li>연속한 세 수: $n,\ n+1,\ n+2$</li>
          <li>짝수: $2n$, 홀수: $2n+1$</li>
          <li>두 자리 수: 십의 자리 $a$, 일의 자리 $b$ 이면 $10a+b$</li>
        </ul>
      </li>
      <li>식을 계산해서 정리해요.</li>
      <li>"몇의 배수다" 모양으로 묶어서 결론을 말해요.</li>
    </ol>
    <p>예) 연속한 세 수의 합: $n+(n+1)+(n+2)=3n+3=3(n+1)$ 이에요. $3\times$ (어떤 수) 모양이니까 항상 3의 배수예요.</p>
    <p>예) 두 자리 수 36 은 $10\times3+6$ 이에요. 바꾼 수 63 은 $10\times6+3$ 이에요. 합은 $99=11\times9$ 이고, 문자로는 $(10a+b)+(10b+a)=11a+11b=11(a+b)$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연속한 수</b>: 1씩 차례로 커지는 수. 예: 4, 5, 6.</li>
      <li><b>배수</b>: 어떤 수를 1배, 2배, 3배 … 한 수.</li>
      <li><b>십의 자리, 일의 자리</b>: 36 에서 3 은 십의 자리, 6 은 일의 자리.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>짝수는 $2n$, 홀수는 $2n+1$ 로 써요.</li>
      <li>두 자리 수는 $10a+b$ 로 써요.</li>
      <li>마지막에 "○의 배수"가 되도록 묶어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>두 자리 수를 $ab$ 라고 쓰면 $a\times b$ 로 읽혀요. 반드시 $10a+b$ 로 써야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 연속한 두 자연수 $n,\ n+1$ 의 합은 홀수일까요?</summary><div class="easy-a">$n+(n+1)=2n+1$ 이고 $2n+1$ 은 홀수 모양이에요. → <b>항상 홀수예요.</b></div></details>
    <details class="easy-q"><summary>② 23 과 32 를 더하면 11 의 배수일까요?</summary><div class="easy-a">$23+32=55=11\times5$ → <b>맞아요, 11 의 배수예요.</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['figure'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 변의 길이가 같은 삼각형은, 아래쪽 두 각의 크기도 같아요.</b></p>
  <div class="easy-box"><strong>🏔️ 이렇게 생각해 봐요</strong>
    <p>양쪽이 똑같은 모양의 산을 떠올려 보세요. 왼쪽 비탈과 오른쪽 비탈의 길이가 같으면, 왼쪽 땅과 오른쪽 땅이 기울어진 정도도 같아요. 이등변삼각형이 바로 이런 산이에요. 가운데를 딱 접으면 양쪽이 겹쳐요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>삼각형의 세 각을 모두 더하면 언제나 $180^\circ$ 예요.</li>
      <li>맨 위 뾰족한 각(꼭지각)이 $70^\circ$ 라고 해 봐요.</li>
      <li>그러면 남은 각은 $180^\circ-70^\circ=110^\circ$ 예요.</li>
      <li>아래 두 각이 서로 같으니까, 반으로 똑같이 나누어요. $110^\circ\div2=55^\circ$.</li>
    </ol>
    <p>예) 아래 두 각은 각각 $55^\circ$ 예요. 확인: $70+55+55=180$ 맞아요!</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이등변삼각형</b>: 길이가 같은 변이 두 개 있는 삼각형이에요.</li>
      <li><b>꼭지각</b>: 같은 두 변이 만나는 맨 위의 각이에요.</li>
      <li><b>밑변</b>: 꼭지각 맞은편에 있는, 아래쪽 변이에요.</li>
      <li><b>밑각</b>: 밑변 양쪽 끝에 있는 두 각이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>두 변이 같으면 → 두 밑각이 같아요.</li>
      <li>두 각이 같으면 → 그 각들의 맞은편 변도 같아요.</li>
      <li>밑각 $=(180^\circ-\text{꼭지각})\div2$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$180^\circ$ 에서 꼭지각을 빼고 나서 <b>2로 나누는 것</b>을 잊지 마요. 또 "한 각이 $50^\circ$" 라고만 하면 그게 꼭지각인지 밑각인지 모를 수 있어요. 두 경우를 모두 생각해 봐요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 꼭지각이 $40^\circ$ 인 이등변삼각형의 밑각은?</summary><div class="easy-a">$180-40=140$, $140\div2=70$. <b>답: $70^\circ$</b></div></details>
    <details class="easy-q"><summary>② 밑각이 $40^\circ$ 인 이등변삼각형의 꼭지각은?</summary><div class="easy-a">밑각이 둘이니 $40+40=80$. $180-80=100$. <b>답: $100^\circ$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>직각이 있는 두 삼각형은, 가장 긴 변과 하나만 더 같으면 완전히 똑같아요.</b></p>
  <div class="easy-box"><strong>🪟 이렇게 생각해 봐요</strong>
    <p>같은 종이를 두 장 겹쳐 놓고 똑같은 모양으로 오리면 두 조각이 딱 겹쳐요. 이렇게 모양과 크기가 똑같아서 완전히 포개지는 것을 <b>합동</b>이라고 해요. 직각삼각형은 직각이 이미 같으니까, 더 조사할 것이 두 가지만 남아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직각삼각형에서 직각 맞은편의 가장 긴 변이 <b>빗변</b>이에요.</li>
      <li>두 삼각형의 빗변 길이를 먼저 비교해요.</li>
      <li>빗변이 같고, <b>뾰족한 각 하나</b>도 같으면 합동이에요. (RHA)</li>
      <li>빗변이 같고, <b>다른 한 변</b>도 같으면 합동이에요. (RHS)</li>
    </ol>
    <p>예) 두 직각삼각형의 빗변이 모두 $10$ 이고 한 변이 모두 $6$ 이면, 두 삼각형은 합동이에요. (RHS)</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>합동</b>: 겹치면 딱 맞는, 똑같은 도형이에요.</li>
      <li><b>빗변</b>: 직각 맞은편의 가장 긴 변이에요.</li>
      <li><b>예각</b>: $90^\circ$ 보다 작은 각이에요.</li>
      <li><b>RHA, RHS</b>: 직각(R), 빗변(H), 각(A), 변(S)의 앞 글자예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>직각삼각형 합동은 먼저 <b>빗변</b>이 같은지 봐요.</li>
      <li>빗변 + 예각 하나 → RHA 합동</li>
      <li>빗변 + 다른 한 변 → RHS 합동</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>빗변이 서로 다르면 이 조건을 쓸 수 없어요. 변 하나만 같은 것으로는 합동이라고 할 수 없어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 빗변이 $5$ 로 같고 한 예각이 $30^\circ$ 로 같은 두 직각삼각형은 합동일까요?</summary><div class="easy-a">빗변과 예각이 같으니 합동이에요. <b>답: 합동 (RHA)</b></div></details>
    <details class="easy-q"><summary>② 빗변이 $13$, 다른 한 변이 $5$ 로 같은 두 직각삼각형은?</summary><div class="easy-a">빗변과 다른 한 변이 같으니 <b>합동 (RHS)</b>이에요.</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>외심은 세 꼭짓점에서 거리가 같은 점, 내심은 세 변에서 거리가 같은 점이에요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>삼각형 모양 피자가 있어요. <b>외심</b>은 피자를 꼭 감싸는 큰 원(접시)의 한가운데예요. 접시 중심에서 세 모서리까지 거리가 같아요. <b>내심</b>은 피자 안에 쏙 들어가는 둥근 쿠키의 한가운데예요. 쿠키는 세 변에 모두 닿아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>외심</b>: 세 변의 한가운데를 지나면서 변과 직각인 선(수직이등분선)을 그려요. 만나는 점이 외심이에요.</li>
      <li><b>내심</b>: 세 각을 반으로 나누는 선(이등분선)을 그려요. 만나는 점이 내심이에요.</li>
      <li>직각삼각형이면 외심은 가장 긴 변(빗변)의 한가운데에 있어요.</li>
    </ol>
    <p>예) 빗변이 $10$ 인 직각삼각형의 외심은 빗변의 한가운데이고, 외심에서 꼭짓점까지 거리는 $10\div2=5$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>외접원</b>: 삼각형을 바깥에서 감싸는 원이에요.</li>
      <li><b>내접원</b>: 삼각형 안쪽에서 세 변에 닿는 원이에요.</li>
      <li><b>수직이등분선</b>: 선분의 한가운데를 지나면서 직각으로 만나는 선이에요.</li>
      <li><b>이등분선</b>: 각을 똑같이 반으로 나누는 선이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>외심 → 세 꼭짓점까지 거리가 같다.</li>
      <li>내심 → 세 변까지 거리가 같다.</li>
      <li>$\angle A$ 가 $80^\circ$ 이면 내심에서 $\angle BIC=90^\circ+80^\circ\div2=130^\circ$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"외"는 바깥, "내"는 안쪽이라고 외우면 쉬워요. 외심은 꼭짓점, 내심은 변과 관련 있어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 빗변이 $12$ 인 직각삼각형의 외접원 반지름은?</summary><div class="easy-a">빗변의 반이에요. $12\div2=6$. <b>답: $6$</b></div></details>
    <details class="easy-q"><summary>② $\angle A=60^\circ$ 인 삼각형에서 내심 $I$ 에 대해 $\angle BIC$ 는?</summary><div class="easy-a">$90+60\div2=90+30=120$. <b>답: $120^\circ$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>평행사변형은 마주 보는 변끼리 나란한, 살짝 기울어진 네모예요.</b></p>
  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>직사각형 모양의 문틀을 손으로 살짝 밀어서 옆으로 기울여 보세요. 길이는 그대로인데 모양이 찌그러진 네모가 돼요. 이것이 평행사변형이에요. 마주 보는 변은 여전히 길이가 같고 나란해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>마주 보는 변은 길이가 같아요. 윗변이 $7$ 이면 아랫변도 $7$.</li>
      <li>마주 보는 각은 크기가 같아요. $\angle A=110^\circ$ 이면 맞은편 $\angle C=110^\circ$.</li>
      <li>이웃한 두 각을 더하면 $180^\circ$ 예요. 그러니 $\angle B=180^\circ-110^\circ=70^\circ$.</li>
      <li>두 대각선은 서로의 한가운데에서 만나요.</li>
    </ol>
    <p>예) $\angle A=110^\circ$ 이면 $\angle B=70^\circ$, $\angle C=110^\circ$, $\angle D=70^\circ$ 예요. 모두 더하면 $360^\circ$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행</b>: 아무리 늘려도 만나지 않는, 나란한 두 선이에요.</li>
      <li><b>대변</b>: 마주 보는 변이에요.</li>
      <li><b>대각</b>: 마주 보는 각이에요.</li>
      <li><b>대각선</b>: 마주 보는 꼭짓점을 잇는 선이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>마주 보는 변의 길이가 같다.</li>
      <li>마주 보는 각의 크기가 같다.</li>
      <li>두 대각선이 서로를 반으로 나눈다.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>마주 보는 각이 같은 거예요. 이웃한 각은 같지 않고, 더해서 $180^\circ$ 가 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 평행사변형에서 $\angle A=65^\circ$ 이면 $\angle B$ 는?</summary><div class="easy-a">$180-65=115$. <b>답: $115^\circ$</b></div></details>
    <details class="easy-q"><summary>② 한 대각선이 $O$ 에서 둘로 나뉘고 $\overline{AO}=4$ 이면 $\overline{AC}$ 는?</summary><div class="easy-a">서로를 반으로 나누니 $AC=4\times2=8$. <b>답: $8$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>평행사변형에 규칙을 하나 더하면 직사각형, 마름모, 정사각형이 돼요.</b></p>
  <div class="easy-box"><strong>👨‍👩‍👧 이렇게 생각해 봐요</strong>
    <p>네모들은 한 가족이에요. 평행사변형이 부모님이고, 직각이 생기면 직사각형, 네 변이 다 같으면 마름모예요. 둘의 특징을 다 가지면 정사각형이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>평행사변형 + <b>네 각이 직각</b> → 직사각형</li>
      <li>평행사변형 + <b>네 변이 같음</b> → 마름모</li>
      <li>직사각형이면서 마름모 → 정사각형</li>
      <li>한 쌍의 변만 나란하면 → 사다리꼴</li>
    </ol>
    <p>예) 마름모의 대각선이 $6$ 과 $8$ 이면 넓이는 $6\times8\div2=24$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>직사각형</b>: 네 각이 모두 직각인 네모예요.</li>
      <li><b>마름모</b>: 네 변의 길이가 모두 같은 네모예요.</li>
      <li><b>정사각형</b>: 네 변도 같고 네 각도 모두 직각인 네모예요.</li>
      <li><b>사다리꼴</b>: 한 쌍의 변만 나란한 네모예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>직사각형의 두 대각선은 길이가 같아요.</li>
      <li>마름모의 두 대각선은 서로 직각으로 만나요.</li>
      <li>마름모의 넓이 $=$ (대각선 $\times$ 대각선) $\div2$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>정사각형은 직사각형이기도 하고 마름모이기도 해요. 반대로 직사각형이 모두 정사각형은 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 대각선이 $10$ 과 $4$ 인 마름모의 넓이는?</summary><div class="easy-a">$10\times4\div2=20$. <b>답: $20$</b></div></details>
    <details class="easy-q"><summary>② 네 변이 모두 같은 네모는 직사각형일까요, 마름모일까요?</summary><div class="easy-a">네 변이 같으니 <b>마름모</b>예요. 각이 모두 직각이면 정사각형도 돼요.</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['ineq'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>부등식은 "어느 쪽이 더 큰지"를 적은 식이에요. 시소가 한쪽으로 기울어진 모습이죠!</b></p>

  <div class="easy-box"><strong>⚖️ 이렇게 생각해 봐요</strong>
    <p>시소 양쪽에 친구가 앉아 있어요. 두 친구의 몸무게가 같으면 시소가 평평해요. 이게 <b>방정식</b>($=$)이에요.</p>
    <p>한쪽이 더 무거우면 시소가 기울어요. 이게 <b>부등식</b>이에요. 기울어진 쪽이 더 큰 쪽이에요.</p>
    <p>부등호 $\lt$ 와 $\gt$ 는 입이 <b>큰 쪽</b>을 향해 벌어진 악어 입이라고 생각하면 쉬워요. 악어는 큰 쪽을 먹고 싶어 해요! 🐊</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>$3\lt5$</b> : 3은 5보다 작아요. (5가 더 커요)</li>
      <li>양쪽에 <b>똑같이 2를 더해요</b> : $5$ 와 $7$ 이 돼요. 그래도 $5\lt7$ 이에요. 방향이 그대로예요.</li>
      <li>양쪽에 <b>똑같이 2를 곱해요</b> : $6$ 과 $10$ 이 돼요. 그래도 $6\lt10$ 이에요. 방향이 그대로예요.</li>
      <li>그런데 양쪽에 <b>$-1$을 곱하면</b> : $-3$ 과 $-5$ 가 돼요. 수직선에서 $-3$ 이 $-5$ 보다 오른쪽이니까 $-3\gt-5$ 예요. <b>방향이 거꾸로 바뀌었어요!</b></li>
    </ol>
    <p>예) 겨울에 영하 3도와 영하 5도 중에는 영하 5도가 더 추워요. 그래서 "더 작은 수"예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부등식</b>: $\lt$, $\gt$, $\le$, $\ge$ 로 크기를 비교한 식</li>
      <li><b>이상</b>: 그 수와 <b>같거나 큰 수</b> ($\ge$). 예) 5 이상 = 5, 6, 7, …</li>
      <li><b>이하</b>: 그 수와 <b>같거나 작은 수</b> ($\le$). 예) 5 이하 = 5, 4, 3, …</li>
      <li><b>초과</b>: 그 수보다 <b>더 큰 수</b> ($\gt$). 5 자신은 안 들어가요.</li>
      <li><b>미만</b>: 그 수보다 <b>더 작은 수</b> ($\lt$). 5 자신은 안 들어가요.</li>
      <li><b>해</b>: 부등식이 맞는 말이 되게 하는 $x$ 의 값</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>양쪽에 같은 수를 더하거나 빼도 방향은 그대로예요.</li>
      <li>양쪽에 <b>양수</b>를 곱하거나 나눠도 방향은 그대로예요.</li>
      <li>양쪽에 <b>음수</b>를 곱하거나 나누면 방향이 <b>거꾸로</b> 바뀌어요!</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"5 이하"는 5가 <b>들어가고</b>, "5 미만"은 5가 <b>안 들어가요</b>. 밑에 줄이 있는 기호($\le$, $\ge$)는 "같은 것도 OK"라는 뜻이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x$ 가 $2,\ 3,\ 4$ 일 때, $x+2\gt5$ 가 맞는 말이 되는 $x$ 는?</summary><div class="easy-a">하나씩 넣어 봐요. $x=2$ 이면 $4\gt5$ (틀림), $x=3$ 이면 $5\gt5$ (틀림, 같으니까요), $x=4$ 이면 $6\gt5$ (맞음). <b>답: $x=4$</b></div></details>
    <details class="easy-q"><summary>② $a\lt b$ 일 때, $-2a$ 와 $-2b$ 중 어느 쪽이 더 클까요?</summary><div class="easy-a">음수($-2$)를 곱했으니 방향이 바뀌어요. 예를 들어 $a=1$, $b=3$ 이면 $-2a=-2$, $-2b=-6$ 이고 $-2$ 가 더 커요. <b>답: $-2a\gt-2b$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>일차부등식 풀이는 "$x$ 만 혼자 남기기" 놀이예요. 방정식 풀 때와 똑같고, 음수로 나눌 때만 방향을 뒤집어요!</b></p>

  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>가방 속에 "$2x+3$" 이 들어 있다고 해 봐요. $x$ 가 가방 속 비밀 숫자예요. 우리는 그 비밀 숫자가 <b>어떤 범위</b>인지 알아내고 싶어요.</p>
    <p>포장을 하나씩 벗기듯이, 더해진 것부터 빼고, 곱해진 것은 나눠서 $x$ 만 남겨요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>문제: $2x+3\lt11$</p>
    <ol>
      <li>먼저 $+3$ 을 치워요. 양쪽에서 $3$ 을 빼요. $2x\lt8$</li>
      <li>이제 $2$ 가 곱해져 있어요. 양쪽을 $2$ 로 나눠요. 2는 양수라서 방향은 그대로예요. $x\lt4$</li>
      <li>답은 <b>"$x$ 는 4보다 작은 모든 수"</b> 예요. 3, 2, 1, 0, … 다 돼요.</li>
      <li>확인해 봐요. $x=3$ 을 넣으면 $2\times3+3=9$ 이고 $9\lt11$ 이라서 맞아요!</li>
    </ol>
    <p>수직선에서는 4 위에 <b>속이 빈 동그라미(○)</b>를 그리고 왼쪽으로 선을 그어요. 4 자신은 안 들어가기 때문이에요. 4 이하($\le$)이면 <b>속이 찬 동그라미(●)</b>를 그려요.</p>
  </div>

  <div class="easy-step"><strong>🔄 음수로 나눌 때는 뒤집어요</strong>
    <p>문제: $-2x\ge6$</p>
    <ol>
      <li>양쪽을 $-2$ 로 나눠요.</li>
      <li>음수로 나눴으니 방향이 거꾸로! $\ge$ 가 $\le$ 가 돼요.</li>
      <li>$x\le-3$</li>
    </ol>
    <p>확인: $x=-4$ 를 넣으면 $-2\times(-4)=8$ 이고 $8\ge6$ 이라서 맞아요!</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>일차부등식</b>: $x$ 가 한 번만 곱해진(제곱 같은 것이 없는) 부등식</li>
      <li><b>이항</b>: 등호나 부등호를 넘어 반대쪽으로 옮기는 것. 옮기면 $+$ 는 $-$ 로, $-$ 는 $+$ 로 바뀌어요.</li>
      <li><b>수직선</b>: 수를 한 줄 위에 늘어놓은 그림</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>풀이 순서: 괄호 풀기 → $x$ 는 한쪽으로, 숫자는 반대쪽으로 → $x$ 앞의 수로 나누기</li>
      <li>음수로 나누거나 곱할 때만 부등호 방향을 뒤집어요.</li>
      <li>수직선: 4 <b>미만</b>이면 ○, 4 <b>이하</b>이면 ●</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$-3x\lt12$ 에서 $-3$ 으로 나눌 때 방향 바꾸는 걸 잊지 마요! 답은 $x\gt-4$ 예요. ($x\lt-4$ 가 아니에요.)</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x-1\gt4$ 를 풀어 보세요.</summary><div class="easy-a">양쪽에 $1$ 을 더해요. <b>$x\gt5$</b></div></details>
    <details class="easy-q"><summary>② $-3x\lt12$ 를 풀어 보세요.</summary><div class="easy-a">양쪽을 $-3$ 으로 나눠요. 음수로 나눴으니 방향이 바뀌어요. <b>$x\gt-4$</b></div></details>
    <details class="easy-q"><summary>③ $3x+1\le2x+6$ 을 풀어 보세요.</summary><div class="easy-a">$2x$ 를 왼쪽으로 옮겨요. $3x-2x+1\le6$, 즉 $x+1\le6$. 양쪽에서 $1$ 을 빼요. <b>$x\le5$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"얼마까지 살 수 있을까?" 같은 생활 속 질문을 부등식으로 바꿔서 푸는 거예요.</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>용돈이 2000원이에요. 사탕은 한 개에 300원이에요. 사탕을 <b>최대 몇 개</b> 살 수 있을까요?</p>
    <p>사탕 값이 용돈보다 많으면 못 사요. 그러니까 "사탕 값은 <b>2000원 이하</b>"여야 해요. 이 말이 부등식이에요!</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>모르는 것에 이름 붙이기</b>: 사탕 개수를 $x$ 개라고 해요.</li>
      <li><b>문장을 식으로 쓰기</b>: (사탕 값) $=300x$ 원이고, 이게 2000원 이하예요. $300x\le2000$</li>
      <li><b>풀기</b>: 양쪽을 $300$ 으로 나눠요. $x\le6.66\cdots$</li>
      <li><b>문제에 맞게 답하기</b>: 사탕은 한 개, 두 개처럼 셀 수 있으니 자연수예요. 6.66개는 살 수 없으니 <b>6개</b>가 답이에요.</li>
      <li><b>확인하기</b>: $300\times6=1800$ (원)이라서 2000원 이하예요. 7개이면 $2100$ 원이라 모자라요.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>최대</b>: 가장 많이, 가장 크게</li>
      <li><b>최소</b>: 가장 적게, 가장 작게</li>
      <li><b>자연수</b>: 1, 2, 3, … 처럼 하나, 둘, 셋으로 셀 수 있는 수</li>
      <li><b>활용</b>: 배운 것을 실제 문제에 써 보는 것</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>맨 먼저 "$x$ 가 무엇인지" 정해요.</li>
      <li>"넘으면 안 돼요" = 이하, "넘어야 해요" = 초과, "적어도" = 이상</li>
      <li>답이 나오면 문제에 맞는지(자연수인지, 개수인지) 꼭 다시 봐요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x\le6.66\cdots$ 가 나왔다고 "7개"라고 반올림하면 안 돼요! 돈이 모자라요. 살 수 있는 <b>최대</b>는 항상 <b>내림</b>해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 용돈이 3000원이고 과자가 한 개에 500원이에요. 최대 몇 개 살 수 있을까요?</summary><div class="easy-a">과자 개수를 $x$ 라고 하면 $500x\le3000$ 이에요. $x\le6$ 이므로 <b>6개</b>예요.</div></details>
    <details class="easy-q"><summary>② 5000원으로 1000원짜리 필통을 먼저 사고, 남은 돈으로 700원짜리 공책을 사요. 공책은 최대 몇 권?</summary><div class="easy-a">공책을 $x$ 권이라고 하면 $1000+700x\le5000$ 이에요. $700x\le4000$ 이니까 $x\le5.71\cdots$ 이고, <b>5권</b>이에요. (확인: $1000+700\times5=4500$ 원)</div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>부등식의 답(해)은 "수 하나"가 아니라 "수의 범위"예요. 그 범위 안에 정수가 몇 개 있는지 세는 연습이에요.</b></p>

  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>놀이공원에서 "키 120cm 이상만 탈 수 있어요"라는 표지판을 본 적 있죠? 120cm인 친구도 탈 수 있고, 121cm, 130cm인 친구도 탈 수 있어요. 이렇게 <b>여러 수가 한꺼번에 답</b>이 되는 게 부등식의 해예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>문제: $x\lt4$ 인 자연수는 몇 개일까요?</p>
    <ol>
      <li>수직선에 4를 찍고, 4보다 <b>작은</b> 쪽을 봐요. (4 자신은 빠져요.)</li>
      <li>자연수는 1부터 시작해요. 1, 2, 3 이 있어요.</li>
      <li>그러므로 <b>3개</b>예요.</li>
    </ol>
    <p>문제: $-2\lt x\le2$ 인 정수는 몇 개일까요?</p>
    <ol>
      <li>$-2$ 는 <b>안 들어가고</b>($\lt$), $2$ 는 <b>들어가요</b>($\le$).</li>
      <li>하나씩 쓰면 $-1,\ 0,\ 1,\ 2$ 예요.</li>
      <li>그러므로 <b>4개</b>예요.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정수</b>: …, $-2$, $-1$, 0, 1, 2, … 처럼 딱 떨어지는 수</li>
      <li><b>자연수</b>: 1, 2, 3, … (0과 음수는 아니에요)</li>
      <li><b>해가 같다</b>: 두 부등식의 답의 범위가 똑같다는 뜻. 예) $2x\lt6$ 과 $x\lt3$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 부등식을 풀어서 $x$ 의 범위를 알아내요.</li>
      <li>그다음 수직선에 그려서 안에 들어가는 정수를 <b>하나씩 써 봐요.</b></li>
      <li>끝의 수가 들어가는지(●) 안 들어가는지(○) 꼭 확인해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x\le3.5$ 에서 "가장 큰 정수"는 3이에요. 3.5는 정수가 아니니까요. 그리고 "자연수"라고 했을 때는 0이나 음수를 빼먹지 말고 따져 봐요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x\lt5$ 를 만족하는 자연수는 몇 개일까요?</summary><div class="easy-a">1, 2, 3, 4 이므로 <b>4개</b>예요.</div></details>
    <details class="easy-q"><summary>② $x\gt-3.2$ 를 만족하는 가장 작은 정수는?</summary><div class="easy-a">수직선에서 $-3.2$ 의 오른쪽에 있는 정수 중 가장 왼쪽은 $-3$ 이에요. $-3\gt-3.2$ 가 맞아요. <b>답: $-3$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['linfunc'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>함수는 "하나를 넣으면 하나가 딱 나오는 자판기"예요!</b></p>

  <div class="easy-box"><strong>🥤 이렇게 생각해 봐요</strong>
    <p>자판기에 <b>500원</b>을 넣고 <b>사이다 버튼</b>을 누르면 사이다가 나오죠? 같은 버튼을 누르는데 어떤 때는 사이다, 어떤 때는 콜라가 나오면 곤란해요.</p>
    <p>이렇게 <b>넣는 것(입력) 하나에 나오는 것(출력)이 딱 하나로 정해지는 관계</b>를 <b>함수</b>라고 해요.</p>
    <p>수학에서는 넣는 수를 $x$, 나오는 수를 $y$ 라고 불러요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>"넣은 수를 2배 하고 1을 더하는 기계"가 있다고 해요. 이 기계를 $f(x)=2x+1$ 이라고 써요.</li>
      <li>$3$ 을 넣어 봐요. $x$ 가 있는 자리에 $3$ 을 그대로 써요: $2\times3+1$</li>
      <li>계산해요: $6+1=7$</li>
      <li>"$3$ 을 넣으면 $7$ 이 나온다"를 $f(3)=7$ 이라고 써요. 이 $7$ 을 <b>함숫값</b>이라고 해요.</li>
    </ol>
    <p>예) $f(x)=2x+1$ 에 $0$ 을 넣으면 $2\times0+1=1$ 이니까 $f(0)=1$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>📏 일차함수는 뭘까요?</strong>
    <p>$y=2x+1$, $y=-3x+5$ 처럼 <b>"$x$ 에 어떤 수를 곱하고, 어떤 수를 더한 모양"</b>인 함수예요. 식으로 쓰면 $y=ax+b$ 이고, $a$ 는 $0$ 이 아니에요.</p>
    <p>$a$ 가 $0$ 이면 $y=b$ 가 되어, $x$ 가 뭐든 늘 같은 수가 나와요. 이건 일차함수라고 하지 않아요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>변수</b>: 이랬다저랬다 바뀔 수 있는 수를 나타내는 글자 ($x$, $y$)</li>
      <li><b>함수</b>: 하나를 넣으면 하나가 정해지는 관계</li>
      <li><b>함숫값</b>: $x$ 자리에 수를 넣어서 나온 결과</li>
      <li><b>상수</b>: 안 변하는 보통 수 (2, 5, −3 같은 수)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>함수는 하나를 넣으면 <b>딱 하나</b>가 나와요.</li>
      <li>함숫값은 $x$ 자리에 수를 <b>그대로 바꿔 쓰고</b> 계산해요.</li>
      <li>일차함수는 $y=ax+b$ 모양이고, $a$ 는 $0$ 이 아니에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>음수를 넣을 때는 꼭 괄호를 쳐요. $f(x)=2x-3$ 에 $-1$ 을 넣으면 $2\times(-1)-3=-2-3=-5$ 예요. 괄호를 빼먹으면 틀리기 쉬워요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=3x-2$ 일 때 $f(4)$ 는?</summary><div class="easy-a">$x$ 자리에 $4$ 를 넣어요: $3\times4-2=12-2=10$. 답은 <b>10</b>!</div></details>
    <details class="easy-q"><summary>② 자연수 $x$ 의 약수를 $y$ 라고 하면 $y$ 는 $x$ 의 함수일까요?</summary><div class="easy-a">$x=6$ 이면 약수가 $1,\ 2,\ 3,\ 6$ 으로 여러 개가 나와요. 하나만 정해지지 않으니까 <b>함수가 아니에요</b>!</div></details>
  </div>
</div>`,

    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>일차함수 그래프는 "곧은 계단 모양 직선"이에요. 얼마나 가파른지가 기울기, 축과 만나는 곳이 절편이에요!</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 오르는 걸 떠올려 보세요. 한 칸 앞으로 갈 때마다 얼마나 올라가나요? <b>많이 올라가면 가파른 계단</b>, 조금 올라가면 완만한 계단이에요.</p>
    <p>이 "가파른 정도"가 바로 <b>기울기</b>예요. 그리고 일차함수 $y=ax+b$ 에서 <b>$a$ 가 기울기</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=2x+1$ 에서 $x$ 를 $0,\ 1,\ 2$ 로 바꿔 가며 $y$ 를 구해요.</li>
      <li>$x=0$ 이면 $y=1$, $x=1$ 이면 $y=3$, $x=2$ 이면 $y=5$ 예요.</li>
      <li>$x$ 가 $1$ 씩 커질 때마다 $y$ 는 $2$ 씩 커져요. 그래서 <b>기울기는 $2$</b> 예요.</li>
      <li>$x=0$ 일 때 $y=1$ 이에요. 직선이 세로축($y$ 축)과 만나는 곳이 $1$ 이라서 <b>$y$ 절편은 $1$</b> 이에요.</li>
      <li>점 $(0,\ 1),\ (1,\ 3),\ (2,\ 5)$ 를 찍고 쭉 이으면 그래프가 돼요.</li>
    </ol>
    <p>예) $y=-x+4$ 는 기울기가 $-1$ (한 칸 갈 때마다 $1$ 내려가요), $y$ 절편은 $4$ 예요.</p>
  </div>

  <div class="easy-box"><strong>🧭 가로축과 만나는 곳은요? ($x$ 절편)</strong>
    <p>가로축($x$ 축)에서는 높이($y$)가 $0$ 이에요. 그러니까 $y$ 에 $0$ 을 넣고 $x$ 를 구하면 돼요.</p>
    <p>예) $y=2x-4$ 에서 $0=2x-4$ 이므로 $2x=4$, $x=2$. 그래서 <b>$x$ 절편은 $2$</b> 예요.</p>
  </div>

  <div class="easy-box"><strong>🛗 그래프를 옮기기 (평행이동)</strong>
    <p>$y=2x$ 그래프를 모양 그대로 <b>위로 3칸</b> 올리면 모든 $y$ 값이 $3$ 씩 커져요. 식은 $y=2x+3$ 이 돼요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>기울기</b>: 가로로 1칸 갈 때 세로로 얼마나 변하나 (가파른 정도)</li>
      <li><b>$y$ 절편</b>: 그래프가 세로축과 만나는 곳의 높이</li>
      <li><b>$x$ 절편</b>: 그래프가 가로축과 만나는 곳의 위치</li>
      <li><b>평행이동</b>: 모양은 그대로 두고 위치만 옮기기</li>
      <li><b>증가량</b>: 얼마나 늘었는지</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$y=ax+b$ 에서 기울기는 $a$, $y$ 절편은 $b$ 예요.</li>
      <li>$a$ 가 플러스면 오른쪽으로 갈수록 올라가고, 마이너스면 내려가요.</li>
      <li>$x$ 절편은 $y=0$ 을 넣어서 구해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y$ 절편은 $x=0$ 을 넣을 때, $x$ 절편은 $y=0$ 을 넣을 때예요. 이름이 반대로 느껴지니까 "<b>축 이름이 붙은 쪽 말고 반대 글자를 0으로</b>" 하고 외워 두면 편해요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=3x+2$ 의 기울기와 $y$ 절편은?</summary><div class="easy-a">$y=ax+b$ 모양이니까 $a=3$, $b=2$. 기울기는 <b>3</b>, $y$ 절편은 <b>2</b>!</div></details>
    <details class="easy-q"><summary>② $y=-x+4$ 의 $x$ 절편은?</summary><div class="easy-a">$y=0$ 을 넣으면 $0=-x+4$ 이므로 $x=4$. 답은 <b>4</b>!</div></details>
  </div>
</div>`,

    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>직선의 식을 찾는 건 "기울기와 시작 높이를 알아내는 퍼즐"이에요!</b></p>

  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>일차함수는 $y=ax+b$ 모양이에요. 그러니까 <b>$a$ (기울기)와 $b$ ($y$ 절편) 두 개만 알아내면</b> 식이 완성돼요.</p>
    <p>두 개를 알아내려면 힌트가 두 개 필요해요. 힌트 두 개 → 식 완성!</p>
  </div>

  <div class="easy-step"><strong>👣 힌트 ①: 기울기와 지나는 점 한 개</strong>
    <ol>
      <li>"기울기가 $2$ 이고 점 $(1,\ 5)$ 를 지나요."</li>
      <li>기울기를 알았으니 $y=2x+b$ 라고 써요.</li>
      <li>점 $(1,\ 5)$ 는 $x=1$ 일 때 $y=5$ 라는 뜻이에요. 넣어요: $5=2\times1+b$</li>
      <li>$5=2+b$ 이므로 $b=3$</li>
      <li>식은 <b>$y=2x+3$</b> 이에요.</li>
    </ol>
  </div>

  <div class="easy-step"><strong>👣 힌트 ②: 지나는 점 두 개</strong>
    <ol>
      <li>"점 $(0,\ 1)$ 과 점 $(2,\ 5)$ 를 지나요."</li>
      <li>먼저 기울기를 구해요. $x$ 는 $0$ 에서 $2$ 로 $2$ 늘었고, $y$ 는 $1$ 에서 $5$ 로 $4$ 늘었어요.</li>
      <li>기울기는 $\dfrac{4}{2}=2$ 예요. ($y$ 가 늘어난 양 ÷ $x$ 가 늘어난 양)</li>
      <li>$y=2x+b$ 에 점 $(0,\ 1)$ 을 넣으면 $1=0+b$ 이므로 $b=1$</li>
      <li>식은 <b>$y=2x+1$</b> 이에요.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대입</b>: 식의 글자 자리에 수를 넣는 것</li>
      <li><b>(1, 5) 같은 점</b>: 앞 수는 $x$ (가로), 뒤 수는 $y$ (세로)예요.</li>
      <li><b>지난다</b>: 그 점이 그래프 위에 있다는 뜻이에요. 그래서 점의 $x,\ y$ 를 식에 넣으면 등식이 맞아요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>기울기를 알면 $y=ax+b$ 에서 $a$ 가 정해져요.</li>
      <li>점 하나를 식에 넣으면 $b$ 를 구할 수 있어요.</li>
      <li>점 두 개만 알 때는 <b>기울기 먼저</b> 구해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>점 $(2,\ 5)$ 에서 $x=2$, $y=5$ 예요. 순서를 바꿔 $x=5$ 로 넣으면 틀려요. 앞이 가로($x$), 뒤가 세로($y$)!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 기울기가 $3$ 이고 점 $(1,\ 4)$ 를 지나는 직선의 식은?</summary><div class="easy-a">$y=3x+b$ 에 $x=1,\ y=4$ 를 넣으면 $4=3+b$, $b=1$. 답은 <b>$y=3x+1$</b>!</div></details>
    <details class="easy-q"><summary>② 두 점 $(0,\ 2),\ (1,\ 5)$ 를 지나는 직선의 식은?</summary><div class="easy-a">$x$ 는 $1$ 늘고 $y$ 는 $3$ 늘었으니 기울기는 $3$. $x=0$ 일 때 $y=2$ 이니까 $y$ 절편은 $2$. 답은 <b>$y=3x+2$</b>!</div></details>
  </div>
</div>`,

    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 직선이 딱 만나는 점이 연립방정식의 답이에요!</b></p>

  <div class="easy-box"><strong>🛣️ 이렇게 생각해 봐요</strong>
    <p>운동장에 길 두 개가 쭉 뻗어 있어요. 두 길이 <b>서로 만나는 곳</b>이 딱 한 군데 있죠? 그 자리는 "첫째 길 위에도 있고, 둘째 길 위에도 있는" 곳이에요.</p>
    <p>수학에서도 같아요. 직선 하나는 식 하나이고, 두 직선이 만나는 점은 <b>두 식을 동시에 만족하는 수</b>예요. 그게 바로 연립방정식의 답이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직선 $y=x$ 와 직선 $y=-x+4$ 가 있어요.</li>
      <li>두 직선이 만나는 곳에서는 $y$ 가 같으니까 $x=-x+4$ 라고 써요.</li>
      <li>양쪽에 $x$ 를 더하면 $2x=4$, 그래서 $x=2$ 예요.</li>
      <li>$y=x$ 이니까 $y=2$ 예요.</li>
      <li>두 직선은 점 $(2,\ 2)$ 에서 만나요. 이 점이 연립방정식의 답이에요.</li>
    </ol>
    <p>확인) $y=-x+4$ 에 $x=2$ 를 넣으면 $-2+4=2$ ✓</p>
  </div>

  <div class="easy-box"><strong>📐 특별한 직선 두 가지</strong>
    <p><b>$x=2$</b> 는 "$x$ 가 늘 $2$"라서 <b>세로로 곧게 선 직선</b>이에요. <b>$y=3$</b> 은 "$y$ 가 늘 $3$"이라서 <b>가로로 누운 직선</b>이에요.</p>
    <p>이 둘이 만나는 곳은 점 $(2,\ 3)$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>🔁 방정식도 직선이에요</strong>
    <p>$x+y=4$ 도 직선이에요. $y$ 만 혼자 두면 $y=-x+4$ 가 되거든요. 그래서 방정식 하나는 직선 하나로 그릴 수 있어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연립방정식</b>: 식 두 개를 한꺼번에 만족하는 수를 찾는 문제</li>
      <li><b>교점</b>: 두 직선이 만나는 점</li>
      <li><b>평행</b>: 아무리 길어도 영원히 만나지 않는 나란한 관계</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>연립방정식의 답 = 두 직선이 만나는 점의 $x,\ y$</li>
      <li>$x=$ 수 는 세로선, $y=$ 수 는 가로선</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x=2$ 는 가로선이 아니라 <b>세로선</b>이에요. "$x$ 가 $2$ 인 곳이 위아래로 쭉" 있으니까요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 직선 $y=x+1$ 과 $y=2x-1$ 이 만나는 점은?</summary><div class="easy-a">만나는 곳은 $y$ 가 같으니까 $x+1=2x-1$. 양쪽에서 $x$ 를 빼면 $1=x-1$, 그래서 $x=2$. $y=2+1=3$. 답은 <b>$(2,\ 3)$</b>!</div></details>
    <details class="easy-q"><summary>② $x=4$ 와 $y=1$ 이 만나는 점은?</summary><div class="easy-a">$x$ 는 $4$, $y$ 는 $1$ 이니까 <b>$(4,\ 1)$</b>!</div></details>
  </div>
</div>`,

    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>일차함수는 "기울기"와 "절편" 두 가지만 알면 다 풀려요!</b></p>

  <div class="easy-box"><strong>🧰 도구 상자 정리</strong>
    <p>지금까지 배운 도구를 한 번 더 모아 봐요.</p>
    <ul>
      <li><b>함숫값</b>이 필요하면 → $x$ 자리에 수를 넣어요.</li>
      <li><b>기울기</b>가 필요하면 → ($y$ 가 늘어난 양) ÷ ($x$ 가 늘어난 양)</li>
      <li><b>$y$ 절편</b>이 필요하면 → $x$ 에 $0$ 을 넣어요.</li>
      <li><b>$x$ 절편</b>이 필요하면 → $y$ 에 $0$ 을 넣어요.</li>
      <li><b>식</b>을 찾을 때 → 기울기를 먼저, 그다음 점 하나를 넣어 $b$ 를 구해요.</li>
      <li><b>만나는 점</b>이 필요하면 → 두 식의 $y$ 를 같다고 놓아요.</li>
    </ul>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요: 삼각형 넓이</strong>
    <ol>
      <li>직선 $y=-x+4$ 와 두 축($x$ 축, $y$ 축)이 만들어 내는 삼각형을 생각해 봐요.</li>
      <li>$y$ 절편은 $4$ 예요. ($x=0$ 일 때 $y=4$)</li>
      <li>$x$ 절편은 $0=-x+4$ 이므로 $4$ 예요.</li>
      <li>삼각형의 밑변은 $4$, 높이도 $4$ 예요.</li>
      <li>삼각형 넓이는 밑변 × 높이 ÷ 2 니까 $4\times4\div2=8$ 이에요.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>절편</b>: 직선이 축과 만나는 곳</li>
      <li><b>기울기</b>: 직선이 가파른 정도</li>
      <li><b>좌표축</b>: 가로축($x$ 축)과 세로축($y$ 축)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$y=ax+b$ 에서 $a$ 는 기울기, $b$ 는 $y$ 절편이에요.</li>
      <li>직선과 두 축이 만드는 삼각형의 넓이는 (가로 절편의 길이) × (세로 절편의 길이) ÷ 2 예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>길이는 마이너스가 될 수 없어요. 절편이 $-1$ 이어도 삼각형의 밑변 길이는 $1$ 로 계산해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=2x-1$ 일 때 $f(3)$ 은?</summary><div class="easy-a">$2\times3-1=6-1=5$. 답은 <b>5</b>!</div></details>
    <details class="easy-q"><summary>② $y=2x+2$ 와 두 축이 만드는 삼각형의 넓이는?</summary><div class="easy-a">$y$ 절편은 $2$. $x$ 절편은 $0=2x+2$ 에서 $x=-1$, 길이는 $1$. 넓이는 $1\times2\div2=$ <b>1</b>!</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['prob'] = [
    /* 0. 경우의 수 (합의 법칙과 곱의 법칙) */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"또는"이면 더하고, "그리고(둘 다)"이면 곱해요.</b></p>
  <div class="easy-box"><strong>👕 이렇게 생각해 봐요</strong>
    <p>경우의 수는 "방법이 모두 몇 가지일까?"를 세는 거예요.</p>
    <p>티셔츠가 3벌, 바지가 2벌 있어요. 티셔츠 하나와 바지 하나를 같이 입어요. 티셔츠 1번에는 바지 2가지, 티셔츠 2번에도 바지 2가지, 티셔츠 3번에도 바지 2가지예요. 그래서 $2+2+2=6$, 곧 $3\times2=6$ 가지예요.</p>
    <p>"티셔츠 <b>그리고</b> 바지"처럼 둘 다 고르면 곱해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제를 읽고 "둘 중 하나만 고르나?" "둘 다 고르나?"를 먼저 살펴요.</li>
      <li>둘 중 하나만 고르면(또는) → 가짓수를 <b>더해요</b>.</li>
      <li>둘 다 차례로 고르면(그리고) → 가짓수를 <b>곱해요</b>.</li>
    </ol>
    <p>예) 아이스크림이 2종류, 사탕이 3종류예요. 간식으로 아이스크림 <b>또는</b> 사탕 중 하나만 고르면 $2+3=5$ 가지예요. 아이스크림 <b>그리고</b> 사탕을 하나씩 고르면 $2\times3=6$ 가지예요.</p>
    <p>예) 주사위 한 개는 눈이 6가지예요. 주사위 두 개를 던지면 $6\times6=36$ 가지예요. 동전 한 개는 앞, 뒤 2가지니까 동전 3개는 $2\times2\times2=8$ 가지예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>경우의 수</b>: 일어날 수 있는 방법이 모두 몇 가지인지 센 수</li>
      <li><b>사건</b>: 던져서 나온 결과, 예를 들어 "주사위가 짝수가 나온다"</li>
      <li><b>합의 법칙</b>: "또는"일 때 더하는 규칙</li>
      <li><b>곱의 법칙</b>: "그리고(동시에)"일 때 곱하는 규칙</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>또는 → 더하기</li>
      <li>그리고, 동시에 → 곱하기</li>
      <li>동전은 한 개에 2가지, 주사위는 한 개에 6가지</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>주사위 눈이 "3의 배수 또는 5 이상"이면 3, 6 그리고 5, 6이에요. 6이 두 번 나와요. 겹치는 건 한 번만 세어서 3, 5, 6 → 3가지예요. 겹치는 게 있으면 그냥 더하지 말고 하나씩 적어 보세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 빵 4종류, 우유 3종류 중에서 빵 하나와 우유 하나를 고르는 방법은 몇 가지일까요?</summary><div class="easy-a">"그리고"이니까 곱해요. $4\times3=12$ → <b>12가지</b></div></details>
    <details class="easy-q"><summary>② 동전 한 개와 주사위 한 개를 함께 던지면 나올 수 있는 경우는 몇 가지일까요?</summary><div class="easy-a">동전 2가지, 주사위 6가지, 곱하면 $2\times6=12$ → <b>12가지</b></div></details>
  </div>
</div>`,

    /* 1. 여러 가지 경우의 수 (줄 세우기·대표 뽑기) */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>줄 세우기는 "첫째 자리는 몇 명? 둘째 자리는 몇 명?"을 곱해요. 순서가 상관없으면 겹친 만큼 나눠요.</b></p>
  <div class="easy-box"><strong>🚸 이렇게 생각해 봐요</strong>
    <p>가, 나, 다 세 친구가 줄을 서요. 맨 앞에는 3명 중 누구든 설 수 있어요. 한 명이 앞에 서면 둘째 자리에는 남은 2명 중 한 명이 서요. 마지막 자리에는 1명이 남아요.</p>
    <p>그래서 $3\times2\times1=6$ 가지예요. 이렇게 줄어드는 수를 곱하는 걸 $3!$ ("3 팩토리얼")이라고 써요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>줄 세우기</b>: 4명을 한 줄로 세워요. $4\times3\times2\times1=24$ 가지예요.</li>
      <li><b>회장과 부회장 뽑기</b>: 4명 중 회장 1명, 부회장 1명. 회장 4명 중에서 정하고, 부회장은 남은 3명 중에서 정해요. $4\times3=12$ 가지예요. 회장과 부회장은 역할이 달라서 순서가 중요해요.</li>
      <li><b>그냥 대표 2명 뽑기</b>: 역할이 같으면 (가, 나)와 (나, 가)는 같은 두 사람이에요. 12가지에는 같은 짝이 2번씩 들어 있으니까 $12\div2=6$ 가지예요.</li>
      <li><b>이웃하게 서기</b>: 가와 나가 꼭 붙어 서야 하면 둘을 한 묶음으로 생각해요. 3명(가나, 다, 라…)으로 줄을 세운 뒤, 묶음 안에서 순서를 바꾸는 2가지를 곱해요. 예를 들어 가, 나, 다 3명에서 가와 나가 이웃하면 묶음(가나)과 다를 세우는 $2\times1=2$ 가지에 묶음 안 순서 2가지를 곱해서 $2\times2=4$ 가지예요.</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>팩토리얼($n!$)</b>: $n$부터 1까지 차례로 곱한 수. $3!=6$, $4!=24$, $5!=120$</li>
      <li><b>자격이 같다</b>: 뽑힌 사람이 하는 일이 똑같다는 뜻이에요(순서가 상관없어요).</li>
      <li><b>이웃하다</b>: 바로 옆에 붙어 선다는 뜻이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>줄 세우기 → 자리마다 남은 사람 수를 곱해요.</li>
      <li>역할이 다르면 순서가 중요, 역할이 같으면 겹친 만큼 나눠요.</li>
      <li>두 자리 수를 만들 때 십의 자리에는 0이 올 수 없어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"이웃하지 않게" 서는 경우는 (모든 경우) − (이웃하는 경우)로 구해요. 3명이 서는 모든 경우는 6가지, 가와 나가 이웃하는 경우는 4가지니까 이웃하지 않는 경우는 $6-4=2$ 가지예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 친구 5명을 한 줄로 세우는 방법은 몇 가지일까요?</summary><div class="easy-a">$5\times4\times3\times2\times1=120$ → <b>120가지</b></div></details>
    <details class="easy-q"><summary>② 5명 중에서 대표 2명(역할이 같아요)을 뽑는 방법은 몇 가지일까요?</summary><div class="easy-a">먼저 순서를 구분해서 세면 $5\times4=20$ 가지예요. 같은 짝이 2번씩 세어졌으니 $20\div2=10$ → <b>10가지</b></div></details>
  </div>
</div>`,

    /* 2. 확률의 뜻과 성질 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>확률은 "전체 중에서 내가 원하는 게 몇 개 있나?"를 분수로 나타낸 거예요.</b></p>
  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>주머니에 사탕이 5개 있어요. 빨간 사탕이 2개, 파란 사탕이 3개예요. 눈을 감고 하나를 꺼낼 때 빨간 사탕이 나올 가능성이 얼마일까요?</p>
    <p>전체 5개 중에 빨간 것이 2개니까 $\dfrac{2}{5}$ 예요. 이 숫자가 빨간 사탕이 나올 확률이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>전체 경우가 몇 가지인지 세요. (분모)</li>
      <li>내가 원하는 경우가 몇 가지인지 세요. (분자)</li>
      <li>$\dfrac{\text{원하는 경우}}{\text{전체 경우}}$ 로 쓰고, 약분할 수 있으면 약분해요.</li>
    </ol>
    <p>예) 주사위를 던져 짝수가 나올 확률: 전체 6가지(1~6), 짝수는 2, 4, 6으로 3가지. $\dfrac{3}{6}=\dfrac{1}{2}$ 이에요.</p>
    <p>예) 사탕에서 빨간 사탕이 <b>아닐</b> 확률: 파란 사탕이 3개니까 $\dfrac{3}{5}$ 이에요. 이것은 $1-\dfrac{2}{5}=\dfrac{3}{5}$ 와 같아요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>확률</b>: 어떤 일이 일어날 가능성을 0부터 1 사이의 수로 나타낸 것</li>
      <li><b>사건</b>: 우리가 궁금해하는 결과 (예: "주사위에서 짝수가 나온다")</li>
      <li><b>여사건</b>: 그 일이 <b>일어나지 않는</b> 경우</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>확률 = 원하는 경우 ÷ 전체 경우</li>
      <li>꼭 일어나는 일의 확률은 1, 절대 일어나지 않는 일의 확률은 0</li>
      <li>일어나지 않을 확률 = $1-$ (일어날 확률)</li>
      <li>"적어도 하나"는 1에서 "하나도 아닐" 확률을 빼면 쉬워요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>확률은 0보다 작거나 1보다 클 수 없어요. 계산했는데 $\dfrac{7}{5}$ 처럼 1보다 크면 어딘가 잘못 센 거예요. 또 동전을 던질 때 앞면이 나올 확률은 $\dfrac{1}{2}$ 이에요. 앞면이 3번 나왔다고 다음에 뒷면이 꼭 나오는 건 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 주사위를 한 번 던질 때 5가 나올 확률은 얼마일까요?</summary><div class="easy-a">전체 6가지 중 5는 1가지 → <b>$\dfrac{1}{6}$</b></div></details>
    <details class="easy-q"><summary>② 동전 2개를 던질 때 앞면이 2개 모두 나올 확률은 얼마일까요?</summary><div class="easy-a">전체 경우는 (앞,앞), (앞,뒤), (뒤,앞), (뒤,뒤)로 4가지예요. 원하는 경우는 (앞,앞) 1가지 → <b>$\dfrac{1}{4}$</b></div></details>
  </div>
</div>`,

    /* 3. 확률의 계산 (덧셈·곱셈·연속하여 뽑기) */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>확률도 "또는"이면 더하고, "그리고"이면 곱해요.</b></p>
  <div class="easy-box"><strong>🎲 이렇게 생각해 봐요</strong>
    <p>주사위를 던져요. 1이 나올 확률은 $\dfrac{1}{6}$, 2가 나올 확률도 $\dfrac{1}{6}$ 이에요. 1 <b>또는</b> 2가 나올 확률은 둘을 더해서 $\dfrac{1}{6}+\dfrac{1}{6}=\dfrac{2}{6}=\dfrac{1}{3}$ 이에요.</p>
    <p>이번에는 동전을 두 번 던져요. 첫 번째에 앞면이 나올 확률은 $\dfrac{1}{2}$, 두 번째에도 앞면이 나올 확률은 $\dfrac{1}{2}$ 이에요. 둘 다 앞면일 확률은 $\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}$ 이에요. 반의 반이니까 4분의 1이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>"또는"이면 확률을 <b>더해요</b>. (두 일이 동시에 일어날 수 없을 때)</li>
      <li>"그리고(둘 다)"이면 확률을 <b>곱해요</b>. (한 일이 다른 일에 영향을 주지 않을 때)</li>
      <li>"적어도 하나"는 $1-$ (하나도 아닐 확률)로 계산해요.</li>
    </ol>
    <p>예) 빨간 공 3개, 파란 공 2개가 든 주머니에서 공을 꺼내요. 꺼낸 공을 <b>다시 넣고</b> 두 번 꺼낼 때 둘 다 빨간 공일 확률: $\dfrac{3}{5}\times\dfrac{3}{5}=\dfrac{9}{25}$.</p>
    <p>예) 같은 주머니에서 꺼낸 공을 <b>다시 넣지 않고</b> 두 번 꺼낼 때 둘 다 빨간 공일 확률: 첫 번째는 $\dfrac{3}{5}$. 빨간 공이 하나 줄어서 빨간 공 2개, 전체 4개가 되었으니 두 번째는 $\dfrac{2}{4}$. 곱하면 $\dfrac{3}{5}\times\dfrac{2}{4}=\dfrac{6}{20}=\dfrac{3}{10}$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>동시에 일어날 수 없다</b>: 주사위에서 1이 나오면 2는 나올 수 없는 것처럼, 둘 중 하나만 일어난다는 뜻</li>
      <li><b>영향을 주지 않는다</b>: 첫 번째 결과가 두 번째 결과를 바꾸지 않는다는 뜻 (다시 넣고 뽑을 때)</li>
      <li><b>연속하여 뽑기</b>: 공이나 카드를 차례로 뽑는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>또는 → 더하기, 그리고 → 곱하기</li>
      <li>다시 넣으면 전체 개수가 그대로, 다시 넣지 않으면 전체 개수가 1개 줄어요.</li>
      <li>적어도 하나 → $1-$ (하나도 아닐 확률)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>공을 다시 넣지 않고 뽑을 때, 두 번째 확률의 분모를 처음과 똑같이 쓰는 실수를 많이 해요. 꺼낸 공은 주머니에 없으니까 두 번째 전체 개수는 하나 줄어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 주사위를 던져 1 또는 6이 나올 확률은 얼마일까요?</summary><div class="easy-a">$\dfrac{1}{6}+\dfrac{1}{6}=\dfrac{2}{6}=\dfrac{1}{3}$ → <b>$\dfrac{1}{3}$</b></div></details>
    <details class="easy-q"><summary>② 동전을 두 번 던질 때 적어도 한 번은 앞면이 나올 확률은 얼마일까요?</summary><div class="easy-a">반대는 "두 번 다 뒷면"이에요. 그 확률은 $\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}$. 따라서 $1-\dfrac{1}{4}=\dfrac{3}{4}$ → <b>$\dfrac{3}{4}$</b></div></details>
  </div>
</div>`,

    /* 4. 경우의 수와 확률 한눈에 정리 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문제를 읽고 "또는? 그리고? 반대?"만 고르면 계산은 쉬워져요.</b></p>
  <div class="easy-box"><strong>🧭 이렇게 생각해 봐요</strong>
    <p>길을 찾을 때 표지판을 보는 것처럼, 문제에서 말을 보고 할 일을 정해요.</p>
    <ul>
      <li>"또는, ~이거나" → <b>더해요</b></li>
      <li>"그리고, 동시에, 잇달아" → <b>곱해요</b></li>
      <li>"적어도 하나, 이웃하지 않게" → <b>(전체) − (반대)</b>를 해요</li>
    </ul>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제에서 "또는 / 그리고 / 적어도"를 찾아 동그라미 쳐요.</li>
      <li>경우의 수를 세요. 전체 경우와 원하는 경우를 따로 세요.</li>
      <li>확률이면 $\dfrac{\text{원하는 경우}}{\text{전체 경우}}$ 로 써요.</li>
      <li>마지막으로 약분하고, 답이 0과 1 사이인지 확인해요.</li>
    </ol>
    <p>예) 주사위 두 개를 던져 두 눈이 같을 확률: 전체 $6\times6=36$ 가지. 같은 눈은 (1,1), (2,2), (3,3), (4,4), (5,5), (6,6)으로 6가지. $\dfrac{6}{36}=\dfrac{1}{6}$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>약분</b>: 분자와 분모를 같은 수로 나누어 간단히 하는 것 (예: $\dfrac{6}{36}=\dfrac{1}{6}$)</li>
      <li><b>기약분수</b>: 더 이상 약분할 수 없는 분수</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>또는 → $+$, 그리고 → $\times$</li>
      <li>확률 = 원하는 경우 ÷ 전체 경우</li>
      <li>반대 사건의 확률 = $1-p$</li>
      <li>확률은 항상 0 이상 1 이하</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>경우의 수를 셀 때 순서를 구분했다면 분모도 분자도 순서를 구분해서 세어야 해요. 한쪽만 구분하면 답이 틀려요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 주사위를 던져 3의 배수가 나올 확률은 얼마일까요?</summary><div class="easy-a">3의 배수는 3, 6으로 2가지예요. $\dfrac{2}{6}=\dfrac{1}{3}$ → <b>$\dfrac{1}{3}$</b></div></details>
    <details class="easy-q"><summary>② 주사위를 던져 3의 배수가 나오지 않을 확률은 얼마일까요?</summary><div class="easy-a">반대 사건이니까 $1-\dfrac{1}{3}=\dfrac{2}{3}$ → <b>$\dfrac{2}{3}$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['pyth'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>직각삼각형에서는 짧은 두 변을 각각 제곱해서 더하면, 가장 긴 변을 제곱한 것과 같아요.</b></p>
  <div class="easy-box"><strong>🟦 이렇게 생각해 봐요</strong>
    <p>직각삼각형은 책상 모서리처럼 ㄴ자로 꺾인 모양이 있는 삼각형이에요. 이 꺾인 곳이 "직각"이에요.</p>
    <p>각 변 위에 정사각형 모양 타일을 깔아 본다고 생각해요. 짧은 두 변 위의 타일을 모두 합치면, 가장 긴 변 위의 타일 수와 딱 같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직각을 찾아요. 직각의 맞은편에 있는 변이 가장 긴 변이에요. 이 변을 <b>빗변</b>이라고 해요.</li>
      <li>짧은 두 변의 길이를 각각 제곱해요. (제곱은 같은 수를 두 번 곱하는 거예요.)</li>
      <li>두 값을 더해요. 그 값이 빗변을 제곱한 값이에요.</li>
      <li>제곱해서 그 값이 되는 수를 찾으면 빗변의 길이예요.</li>
    </ol>
    <p>예) 짧은 두 변이 $3$ 과 $4$ 일 때: $3\times3=9$, $4\times4=16$, $9+16=25$. 제곱해서 $25$ 가 되는 수는 $5$ 예요. 그래서 빗변은 $5$ 예요.</p>
    <p>이것을 식으로 쓰면 $a^2+b^2=c^2$ 이에요. ($c$ 가 빗변)</p>
  </div>
  <div class="easy-box"><strong>🔙 거꾸로도 해 봐요</strong>
    <p>빗변이 $13$, 짧은 변 하나가 $5$ 일 때 나머지 변은? 이번에는 <b>빼요</b>. $13\times13=169$, $5\times5=25$, $169-25=144$. 제곱해서 $144$ 가 되는 수는 $12$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>직각</b>: 책상 모서리 같은 꺾임($90^\circ$)</li>
      <li><b>빗변</b>: 직각의 맞은편에 있는 가장 긴 변</li>
      <li><b>제곱</b>: 같은 수를 두 번 곱하는 것. $5^2=5\times5=25$</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 빗변(가장 긴 변)이 어디인지 찾아요.</li>
      <li>빗변을 구할 때는 더하고, 짧은 변을 구할 때는 빼요.</li>
      <li>직각삼각형에서만 쓸 수 있어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3+4=7$ 이 아니에요! 먼저 각각 제곱한 다음에 더해요. 그리고 $25$ 에서 끝내지 말고, 제곱해서 $25$ 가 되는 수 $5$ 를 마지막에 꼭 찾아요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 짧은 두 변이 $6$ 과 $8$ 인 직각삼각형의 빗변은?</summary><div class="easy-a">$36+64=100$ 이고 $10\times10=100$ 이에요. <b>답: $10$</b></div></details>
    <details class="easy-q"><summary>② 빗변이 $10$, 짧은 변 하나가 $6$ 일 때 나머지 변은?</summary><div class="easy-a">$100-36=64$ 이고 $8\times8=64$ 예요. <b>답: $8$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>세 변의 길이를 알 때, 제곱해서 더해 보면 직각삼각형인지 알 수 있어요.</b></p>
  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>문틀을 짤 때 변이 $3$, $4$, $5$ 이면 모서리가 딱 직각이 돼요. 목수 아저씨들이 오래전부터 쓰는 방법이에요.</p>
    <p>문틀이 바르게 서 있으면 직각이고, 문이 찌그러지면 직각이 아니에요. 이걸 길이만 재서 확인하는 거예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>세 변 중 가장 긴 변을 골라요.</li>
      <li>짧은 두 변을 각각 제곱해서 더해요.</li>
      <li>가장 긴 변을 제곱해요.</li>
      <li>두 값을 비교해요.</li>
    </ol>
    <p>예) $3,\ 4,\ 5$: $9+16=25$, 그리고 $5\times5=25$. 같아요. 그래서 <b>직각삼각형</b>이에요.</p>
    <p>예) $5,\ 12,\ 14$: $25+144=169$, 그리고 $14\times14=196$. $169$ 가 더 작아요. 그래서 <b>둔각삼각형</b>이에요.</p>
  </div>
  <div class="easy-box"><strong>⚖️ 비교 결과 정리</strong>
    <ul>
      <li>짧은 두 변 제곱의 합 = 긴 변의 제곱 → 직각삼각형 (딱 맞아요)</li>
      <li>짧은 두 변 제곱의 합이 더 크다 → 예각삼각형 (뾰족하게 모여 있어요)</li>
      <li>짧은 두 변 제곱의 합이 더 작다 → 둔각삼각형 (활짝 벌어졌어요)</li>
    </ul>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>예각</b>: 직각보다 작은 각 (뾰족해요)</li>
      <li><b>둔각</b>: 직각보다 큰 각 (뭉툭해요)</li>
      <li><b>예각삼각형</b>: 세 각이 모두 직각보다 작은 삼각형</li>
      <li><b>둔각삼각형</b>: 한 각이 직각보다 큰 삼각형</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼭 가장 긴 변을 제곱한 값과 비교해요.</li>
      <li>같으면 직각, 짧은 두 변 쪽이 더 크면 예각, 더 작으면 둔각이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>아무 변이나 골라서 비교하면 안 돼요. 반드시 <b>가장 긴 변</b>이 빗변 자리예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 세 변이 $6,\ 8,\ 10$ 인 삼각형은?</summary><div class="easy-a">$36+64=100$, $10\times10=100$. 같아요. <b>답: 직각삼각형</b></div></details>
    <details class="easy-q"><summary>② 세 변이 $4,\ 5,\ 6$ 인 삼각형은?</summary><div class="easy-a">$16+25=41$, $6\times6=36$. $41$ 이 더 커요. <b>답: 예각삼각형</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어디서든 직각삼각형을 찾아내면, 피타고라스 정리로 길이를 구할 수 있어요.</b></p>
  <div class="easy-box"><strong>📺 이렇게 생각해 봐요</strong>
    <p>직사각형 모양의 텔레비전 화면이 있어요. 가로로 $3$, 세로로 $4$ 이면 대각선(모서리에서 맞은편 모서리까지 비스듬하게 그은 선)은 얼마일까요?</p>
    <p>대각선을 그으면 직사각형이 직각삼각형 둘로 나뉘어요. 대각선이 빗변이에요!</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>구하려는 길이가 어떤 직각삼각형의 한 변이 되도록 그림을 그려요.</li>
      <li>직각이 어디인지, 빗변이 어느 변인지 찾아요.</li>
      <li>피타고라스 정리를 써요.</li>
    </ol>
    <p>예) 가로 $3$, 세로 $4$ 인 직사각형의 대각선: $9+16=25$, 그래서 $5$ 예요.</p>
    <p>예) 한 변이 $1$ 인 정사각형의 대각선: $1+1=2$. 제곱해서 $2$ 가 되는 수를 $\sqrt2$ 라고 써요. (약 $1.41$ 이에요.)</p>
  </div>
  <div class="easy-box"><strong>📍 두 점 사이의 거리도 같아요</strong>
    <p>모눈종이 위에서 점 $(0,0)$ 에서 점 $(3,4)$ 까지의 거리를 구해요. 오른쪽으로 $3$ 칸, 위로 $4$ 칸 가면 되는데, 비스듬한 직선이 바로 직각삼각형의 빗변이에요. 그래서 $9+16=25$, 거리는 $5$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대각선</b>: 마주 보는 모서리를 비스듬하게 이은 선</li>
      <li><b>$\sqrt{2}$ (루트 2)</b>: 제곱해서 $2$ 가 되는 수</li>
      <li><b>정사각형</b>: 네 변의 길이가 같은 사각형</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>직각삼각형이 안 보이면 직접 그려 넣어요.</li>
      <li>가로 칸 수와 세로 칸 수가 직각을 낀 두 변이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>대각선 길이는 가로와 세로를 그냥 더한 게 아니에요. $3+4=7$ 이 아니라 $5$ 예요. 비스듬한 길이 더 짧은 길이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 가로 $6$, 세로 $8$ 인 직사각형의 대각선은?</summary><div class="easy-a">$36+64=100$. <b>답: $10$</b></div></details>
    <details class="easy-q"><summary>② $(0,0)$ 에서 $(5,12)$ 까지의 거리는?</summary><div class="easy-a">$25+144=169$ 이고 $13\times13=169$. <b>답: $13$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>모양이 정해진 직각삼각형은 변의 길이 비율도 정해져 있어서, 외워 두면 계산이 빨라요.</b></p>
  <div class="easy-box"><strong>📐 이렇게 생각해 봐요</strong>
    <p>삼각자는 두 종류가 있어요. 하나는 직각이고 나머지 두 각이 같은 삼각자(정사각형 반쪽)이고, 다른 하나는 $30^\circ$, $60^\circ$ 짜리 삼각자예요. 크기가 달라져도 모양이 같으면 변의 길이 비율은 똑같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직각이등변삼각형($45^\circ$ 삼각자): 짧은 두 변이 $1$ 이면 빗변은 $\sqrt2$ 예요. 비는 $1:1:\sqrt2$ 예요.</li>
      <li>$30^\circ,\ 60^\circ$ 삼각자: 가장 짧은 변이 $1$ 이면 빗변은 $2$, 나머지 변은 $\sqrt3$ 예요. 비는 $1:\sqrt3:2$ 예요.</li>
    </ol>
    <p>예) $45^\circ$ 삼각자에서 짧은 변이 $3$ 이면 빗변은 $3\sqrt2$ 예요. (비에 $3$ 을 곱해요.)</p>
    <p>예) $30^\circ,\ 60^\circ$ 삼각자에서 가장 짧은 변이 $2$ 이면 빗변은 $4$, 나머지 변은 $2\sqrt3$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🔢 변이 모두 자연수인 직각삼각형</strong>
    <p>자주 나오는 것은 $3,4,5$ 와 $5,12,13$ 이에요. 각 변에 같은 수를 곱해도 직각삼각형이에요. 예를 들어 $3,4,5$ 에 $2$ 를 곱하면 $6,8,10$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>직각이등변삼각형</b>: 직각이 있고, 두 변의 길이가 같은 삼각형</li>
      <li><b>비</b>: 두 수를 비교해서 $1:2$ 처럼 쓴 것</li>
      <li><b>자연수</b>: $1,2,3,\dots$ 처럼 세는 수</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$45^\circ$ 삼각형: $1:1:\sqrt2$</li>
      <li>$30^\circ,\ 60^\circ$ 삼각형: $1:\sqrt3:2$ (가장 짧은 변이 $1$, 빗변이 $2$)</li>
      <li>$3,4,5$ 와 $5,12,13$ 은 외워 두면 편해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$1:\sqrt3:2$ 에서 가장 긴 변은 $2$ 예요. $\sqrt3$ 는 약 $1.73$ 이라서 $2$ 보다 작아요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 짧은 두 변이 $5$ 인 직각이등변삼각형의 빗변은?</summary><div class="easy-a">비 $1:1:\sqrt2$ 에 $5$ 를 곱해요. <b>답: $5\sqrt2$</b></div></details>
    <details class="easy-q"><summary>② $30^\circ,\ 60^\circ$ 삼각형에서 가장 짧은 변이 $5$ 일 때 빗변은?</summary><div class="easy-a">비 $1:\sqrt3:2$ 에 $5$ 를 곱해요. 빗변은 $2\times5$. <b>답: $10$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['rep'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>나눗셈을 했는데 끝나지 않고 같은 숫자가 계속 되풀이되는 소수가 "순환소수"예요!</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>피자 1판을 3명이 똑같이 나누면 한 명이 $\dfrac{1}{3}$ 판이에요. 이걸 소수로 바꾸려고 $1 \div 3$ 을 해 보면 $0.333\cdots$ 이 나와요. 3이 <b>끝없이 계속</b>돼요.</p>
    <p>반대로 피자 1판을 4명이 나누면 $\dfrac{1}{4}=0.25$ 로 <b>딱 끝나요</b>.</p>
    <p>소수에는 이렇게 "끝나는 소수"와 "끝없이 이어지는 소수"가 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>분수는 <b>분자를 분모로 나누면</b> 소수가 돼요.</li>
      <li>$1 \div 4$ 를 하면 $0.25$ 예요. 나누어떨어져서 끝났어요. 이런 소수를 <b>유한소수</b>라고 해요.</li>
      <li>$1 \div 3$ 을 하면 $0.333\cdots$ 이에요. 끝이 없어요. 이런 소수를 <b>무한소수</b>라고 해요.</li>
      <li>무한소수 중에 같은 숫자 줄이 <b>계속 되풀이</b>되면 <b>순환소수</b>예요. 되풀이되는 숫자 줄을 <b>순환마디</b>라고 해요.</li>
      <li>쓰기 쉽게 <b>마디의 처음 숫자와 끝 숫자 위에 점</b>을 찍어요.</li>
    </ol>
    <p>예) $0.333\cdots=0.\dot{3}$ (마디는 3 하나라서 점이 한 개)</p>
    <p>예) $0.121212\cdots=0.\dot{1}\dot{2}$ (마디는 12, 처음 1과 끝 2 위에 점)</p>
    <p>예) $0.142857142857\cdots=0.\dot{1}4285\dot{7}$ (마디는 142857, 처음 1과 끝 7 위에만 점)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>유한소수</b>: 소수점 아래 숫자가 <b>끝나는</b> 소수. 예) $0.25$</li>
      <li><b>무한소수</b>: 소수점 아래 숫자가 <b>끝없이</b> 이어지는 소수. 예) $0.333\cdots$</li>
      <li><b>순환소수</b>: 무한소수 중에 <b>같은 숫자 줄이 되풀이</b>되는 소수</li>
      <li><b>순환마디</b>: 되풀이되는 <b>가장 짧은 숫자 줄</b>. $0.121212\cdots$ 의 순환마디는 12예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>분수를 소수로 바꿀 때는 분자 ÷ 분모를 해요.</li>
      <li>나누어떨어지면 유한소수, 계속 되풀이되면 순환소수예요.</li>
      <li>점은 마디의 맨 앞 숫자와 맨 뒤 숫자 위에만 찍어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$0.1232323\cdots$ 에서 마디는 <b>23</b>이에요. 맨 앞의 1은 한 번만 나오고 되풀이되지 않으니까 점을 찍지 않아요. 그래서 $0.1\dot{2}\dot{3}$ 이라고 써요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{5}{9}$ 를 소수로 바꾸면? (5 ÷ 9)</summary><div class="easy-a">5 ÷ 9 = 0.555⋯ 으로 5가 계속 되풀이돼요. 마디는 5 하나니까 <b>$0.\dot{5}$</b>!</div></details>
    <details class="easy-q"><summary>② $0.232323\cdots$ 을 점으로 간단히 쓰면?</summary><div class="easy-a">마디는 23이에요. 처음 2와 끝 3 위에 점을 찍어요. 답은 <b>$0.\dot{2}\dot{3}$</b>!</div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>분수를 가장 간단히 만든 뒤 분모에 2와 5만 있으면 끝나는 소수가 돼요!</b></p>

  <div class="easy-box"><strong>💰 이렇게 생각해 봐요</strong>
    <p>끝나는 소수는 $0.37=\dfrac{37}{100}$ 처럼 분모가 <b>10, 100, 1000 …</b> 인 분수로 바꿀 수 있어요.</p>
    <p>그런데 10은 $2 \times 5$ 예요. 100은 $2 \times 2 \times 5 \times 5$ 예요. 10, 100, 1000 …은 <b>2와 5로만</b> 만들어져 있어요.</p>
    <p>그러니까 분모가 2와 5로만 만들어져 있으면 분모를 10, 100 … 으로 바꿀 수 있고, 끝나는 소수가 돼요. 분모에 3이나 7이 있으면 10, 100 … 으로 바꿀 수 없어서 끝나지 않아요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>분수를 <b>약분</b>해서 더 줄일 수 없게 만들어요. (이런 분수를 <b>기약분수</b>라고 해요.)</li>
      <li>분모를 <b>곱셈으로 쪼개요</b>. (소인수분해)</li>
      <li>쪼갠 수가 <b>2와 5뿐</b>이면 끝나는 소수예요. 다른 수가 하나라도 있으면 순환소수예요.</li>
    </ol>
    <p>예) $\dfrac{3}{20}$ : 20 = $2 \times 2 \times 5$ → 2와 5뿐이에요. 끝나는 소수! 확인해 볼까요? $\dfrac{3}{20}=\dfrac{15}{100}=0.15$</p>
    <p>예) $\dfrac{1}{6}$ : 6 = $2 \times 3$ → 3이 있어요. 끝나지 않는 순환소수! ($0.1666\cdots$)</p>
    <p>예) $\dfrac{3}{12}$ : 먼저 약분하면 $\dfrac{1}{4}$ 이고 4 = $2 \times 2$ → 끝나는 소수! ($0.25$)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>약분</b>: 분모와 분자를 같은 수로 나누어 간단하게 만드는 것. $\dfrac{3}{12}=\dfrac{1}{4}$</li>
      <li><b>기약분수</b>: 더 이상 약분되지 않는 분수</li>
      <li><b>소인수분해</b>: 어떤 수를 더 쪼갤 수 없는 수들(2, 3, 5, 7 …)의 곱으로 나타내는 것. $12=2 \times 2 \times 3$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 약분해서 기약분수로 만든다.</li>
      <li>분모가 2와 5로만 이루어져 있으면 유한소수.</li>
      <li>분모에 3, 7 같은 다른 수가 있으면 순환소수.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\dfrac{3}{12}$ 은 분모 12에 3이 들어 있지만 <b>약분하면 $\dfrac{1}{4}$</b> 이라서 끝나는 소수예요. 약분을 먼저 하지 않으면 틀려요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{7}{15}$ 은 끝나는 소수일까요?</summary><div class="easy-a">더 약분되지 않아요. 15 = $3 \times 5$ 에 3이 있으니까 <b>끝나지 않는 순환소수</b>예요.</div></details>
    <details class="easy-q"><summary>② $\dfrac{6}{15}$ 은 끝나는 소수일까요?</summary><div class="easy-a">먼저 약분해요. $\dfrac{6}{15}=\dfrac{2}{5}$ 이고 분모 5는 5뿐이에요. 그래서 <b>끝나는 소수</b>예요. ($0.4$)</div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>순환소수에 10을 곱해서 빼면 끝없는 뒷부분이 사라져서 분수가 나와요!</b></p>

  <div class="easy-box"><strong>✂️ 이렇게 생각해 봐요</strong>
    <p>끝없이 이어지는 꼬리가 있는 수를 그냥은 다룰 수 없어요. 그런데 똑같은 꼬리를 가진 수 두 개를 빼면 꼬리끼리 서로 사라져요!</p>
    <p>$0.333\cdots$ 와 $3.333\cdots$ 는 꼬리가 똑같아요. 큰 수에서 작은 수를 빼면 꼬리가 없어지고 $3$ 만 남아요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 ($0.\dot{3}$ 을 분수로)</strong>
    <ol>
      <li>구하려는 수를 <b>x</b>라고 해요. $x=0.333\cdots$</li>
      <li>양쪽에 <b>10</b>을 곱해요. 소수점이 한 칸 오른쪽으로 가요. $10x=3.333\cdots$</li>
      <li>큰 식에서 작은 식을 빼요. $10x-x=3.333\cdots-0.333\cdots$</li>
      <li>꼬리가 사라져요. $9x=3$</li>
      <li>9로 나누어요. $x=\dfrac{3}{9}=\dfrac{1}{3}$</li>
    </ol>
    <p>마디가 두 자리이면 <b>100</b>을 곱해요. 예) $x=0.121212\cdots$ 이면 $100x=12.1212\cdots$ 이고 $100x-x=12$ 이므로 $99x=12$, $x=\dfrac{12}{99}=\dfrac{4}{33}$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>x</b>: 아직 모르는 수를 잠깐 부르는 이름이에요.</li>
      <li><b>양쪽(양변)</b>: 등호(=) 왼쪽과 오른쪽이에요. 양쪽에 같은 수를 곱하면 식은 그대로 맞아요.</li>
      <li><b>마디</b>: 되풀이되는 숫자 줄. 마디가 한 자리면 10을, 두 자리면 100을 곱해요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>마디가 한 자리이면 ×10, 두 자리이면 ×100을 해서 빼요.</li>
      <li>마디가 한 자리인 간단한 순환소수는 $0.\dot{5}=\dfrac{5}{9}$ 처럼 분모가 9가 돼요.</li>
      <li>마디가 두 자리이면 분모가 99가 돼요.</li>
      <li>답이 약분되면 꼭 약분해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>뺄 때는 <b>꼬리 부분이 똑같은 두 식</b>을 빼야 해요. 꼬리가 다르면 서로 사라지지 않아요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $0.\dot{6}$ 을 분수로 나타내면?</summary><div class="easy-a">$x=0.666\cdots$, $10x=6.666\cdots$. 빼면 $9x=6$ 이에요. $x=\dfrac{6}{9}=\dfrac{2}{3}$ → <b>$\dfrac{2}{3}$</b></div></details>
    <details class="easy-q"><summary>② $0.\dot{1}\dot{5}$ 를 분수로 나타내면?</summary><div class="easy-a">$x=0.1515\cdots$, $100x=15.1515\cdots$. 빼면 $99x=15$ 예요. $x=\dfrac{15}{99}=\dfrac{5}{33}$ → <b>$\dfrac{5}{33}$</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>분수로 쓸 수 있는 수는 모두 유리수이고, 끝나는 소수와 순환소수는 전부 여기에 들어가요!</b></p>

  <div class="easy-box"><strong>🎒 이렇게 생각해 봐요</strong>
    <p>"분수로 쓸 수 있는 수"를 모두 담는 큰 가방이 있다고 생각해 봐요. 이 가방의 이름이 <b>유리수</b>예요.</p>
    <p>가방 안에는 정수(5는 $\dfrac{5}{1}$), 끝나는 소수(0.25는 $\dfrac{1}{4}$), 순환소수($0.\dot{3}$은 $\dfrac{1}{3}$)가 다 들어가요.</p>
    <p>가방 밖에는 <b>끝없이 이어지는데 되풀이되지 않는 소수</b>가 있어요. 예를 들면 $3.14159\cdots$ ($\pi$) 같은 수예요. 이런 수는 분수로 쓸 수 없어요. 3학년에서 <b>무리수</b>라고 배워요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>수를 하나 정해요. 예) $0.25$</li>
      <li>분수로 바꿀 수 있는지 봐요. $0.25=\dfrac{1}{4}$ → 바꿀 수 있어요!</li>
      <li>바꿀 수 있으면 <b>유리수</b>예요.</li>
    </ol>
    <p>예) $-2=\dfrac{-2}{1}$ → 유리수 / $0.\dot{3}=\dfrac{1}{3}$ → 유리수 / $3.14159\cdots$ (되풀이 없음) → 유리수가 아니에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>유리수</b>: 분수 $\dfrac{a}{b}$ (a, b는 정수, b는 0이 아니에요) 로 쓸 수 있는 수</li>
      <li><b>정수</b>: …, −2, −1, 0, 1, 2, … 처럼 딱 떨어지는 수</li>
      <li><b>무리수</b>: 분수로 쓸 수 없는 수. 끝없이 이어지고 되풀이도 없는 소수예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정수, 유한소수, 순환소수는 모두 유리수예요.</li>
      <li>되풀이되지 않는 무한소수는 유리수가 아니에요.</li>
      <li>순환소수끼리 계산할 때는 분수로 바꾸면 쉬워요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"끝없이 이어지는 소수"라고 다 무리수는 아니에요. $0.333\cdots$ 처럼 <b>되풀이되면</b> 분수($\dfrac{1}{3}$)로 쓸 수 있어서 유리수예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $0.75$ 는 유리수일까요?</summary><div class="easy-a">$0.75=\dfrac{3}{4}$ 로 쓸 수 있어요. 그래서 <b>유리수</b>예요!</div></details>
    <details class="easy-q"><summary>② $0.\dot{7}$ 는 유리수일까요?</summary><div class="easy-a">$x=0.777\cdots$, $10x=7.777\cdots$ 빼면 $9x=7$ 이라서 $x=\dfrac{7}{9}$ 예요. 분수로 쓸 수 있으니까 <b>유리수</b>예요!</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['similar'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>닮음은 "모양은 똑같은데 크기만 다른 것"이에요!</b></p>

  <div class="easy-box"><strong>📷 이렇게 생각해 봐요</strong>
    <p>사진을 휴대폰에서 크게 늘리거나 작게 줄여 본 적 있죠? 크기는 달라져도 모양은 그대로예요. 이럴 때 두 사진은 <b>닮았다</b>고 해요.</p>
    <p>한 장은 다른 장을 <b>몇 배로 늘린 것</b>이에요. 그 "몇 배"를 알려 주는 것이 <b>닮음비</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>한 변이 1 cm 인 작은 정사각형과 한 변이 2 cm 인 큰 정사각형이 있어요. 변의 길이는 1 : 2 예요. 이것이 <b>닮음비</b>예요.</li>
      <li>넓이를 구해 봐요. 작은 것은 $1\times1=1$, 큰 것은 $2\times2=4$ 예요. 넓이의 비는 1 : 4 예요.</li>
      <li>길이가 2배가 되면 가로도 2배, 세로도 2배라서 넓이는 $2\times2=4$배가 돼요.</li>
      <li>상자(정육면체)는 가로, 세로, 높이가 모두 2배라서 부피는 $2\times2\times2=8$배가 돼요.</li>
    </ol>
    <p>예) 닮음비가 1 : 3 이면 넓이의 비는 $1\times1 : 3\times3 = 1:9$, 부피의 비는 $1\times1\times1 : 3\times3\times3 = 1:27$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>닮음</b>: 모양은 같고 크기만 다른 것</li>
      <li><b>닮음비</b>: 대응하는 변의 길이를 비교한 비 (몇 배인지)</li>
      <li><b>대응하는 변</b>: 늘리거나 줄였을 때 서로 짝이 되는 변</li>
      <li><b>대응하는 각</b>: 서로 짝이 되는 각. 닮은 도형에서는 각의 크기가 똑같아요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>닮음비가 m : n 이면 <b>길이</b>는 m : n, <b>넓이</b>는 m×m : n×n, <b>부피</b>는 m×m×m : n×n×n 이에요.</li>
      <li>닮은 도형에서 각의 크기는 변하지 않아요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>길이가 2배가 되었다고 넓이도 2배가 되는 것은 아니에요! 넓이는 <b>4배</b>, 부피는 <b>8배</b>예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 닮은 두 삼각형의 닮음비가 1 : 2 예요. 작은 삼각형의 한 변이 3 cm 이면 큰 삼각형의 대응하는 변은 몇 cm 일까요?</summary><div class="easy-a">2배로 늘렸으니 $3\times2=6$ 이에요. <b>답: 6 cm</b></div></details>
    <details class="easy-q"><summary>② 닮음비가 1 : 3 인 두 정사각형이 있어요. 작은 것의 넓이가 2 이면 큰 것의 넓이는 얼마일까요?</summary><div class="easy-a">넓이의 비는 $1:9$ 예요. 그래서 $2\times9=18$ 이에요. <b>답: 18</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형이 닮았는지는 "세 가지 방법" 중 하나만 확인하면 알 수 있어요!</b></p>

  <div class="easy-box"><strong>🔎 이렇게 생각해 봐요</strong>
    <p>두 삼각형이 닮았는지 알아보려고 모든 변과 모든 각을 다 재야 할까요? 아니에요. <b>탐정이 단서 하나로 범인을 찾듯이</b> 딱 필요한 단서만 확인하면 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 세 가지 단서 (이 중 하나면 충분해요)</strong>
    <ol>
      <li><b>SSS 닮음</b>: 세 변의 비가 모두 같아요. (S는 Side, 변이에요)</li>
      <li><b>SAS 닮음</b>: 두 변의 비가 같고, 그 두 변 <b>사이에 끼인 각</b>이 같아요. (A는 Angle, 각이에요)</li>
      <li><b>AA 닮음</b>: 두 각이 각각 같아요.</li>
    </ol>
    <p>예) 삼각형 하나는 변이 2, 3, 4 이고 다른 하나는 4, 6, 8 이에요. $2:4=3:6=4:8=1:2$ 로 세 비가 모두 같으니 <b>SSS 닮음</b>이에요.</p>
    <p>왜 AA만 되나요? 삼각형의 세 각을 더하면 항상 180° 예요. 두 각이 같으면 남은 한 각도 저절로 같아져요!</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>끼인각</b>: 두 변 사이에 있는 각 (두 변이 만나서 만든 각)</li>
      <li><b>대응</b>: 서로 짝이 되는 것</li>
      <li><b>비례식</b>: 비가 같다고 쓴 식. 예) $2:4=3:6$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>닮음 조건은 SSS, SAS, AA 세 가지예요.</li>
      <li>닮은 삼각형이면 모르는 변의 길이를 비례식으로 구할 수 있어요.</li>
      <li>공통인 각, 맞꼭지각, 평행선의 각, 직각을 먼저 찾아 보세요!</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>SAS 닮음에서 각은 꼭 두 변 <b>사이에 끼인 각</b>이어야 해요. 아무 각이나 같다고 닮음은 아니에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 삼각형 하나의 세 변이 2, 3, 4 이고 다른 하나는 6, 9, 12 예요. 닮았을까요?</summary><div class="easy-a">$2:6=1:3$, $3:9=1:3$, $4:12=1:3$ 로 모두 같아요. <b>답: 닮았어요 (SSS 닮음, 닮음비 1 : 3)</b></div></details>
    <details class="easy-q"><summary>② 한 삼각형의 두 각이 60°, 50° 이고 다른 삼각형의 두 각이 60°, 70° 예요. 닮았을까요?</summary><div class="easy-a">첫째 삼각형의 남은 각은 $180-60-50=70$°, 둘째는 $180-60-70=50$° 예요. 두 삼각형 모두 60°, 50°, 70° 가 있어요. <b>답: 닮았어요 (AA 닮음)</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형의 한 변과 평행한 줄을 그으면, 작은 삼각형은 큰 삼각형의 "축소판"이에요!</b></p>

  <div class="easy-box"><strong>🔺 이렇게 생각해 봐요</strong>
    <p>산 모양 삼각형 윗부분을 가위로 밑변과 <b>나란히</b> 잘라 보세요. 잘린 윗부분은 원래 삼각형과 모양이 똑같고 크기만 작아요. 즉, <b>닮음</b>이에요!</p>
    <p>그래서 앞에서 배운 닮음비를 그대로 쓸 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>삼각형 ABC 에서 꼭대기 A 에서 아래로 내려오며 변 AB 위에 점 D, 변 AC 위에 점 E 를 잡고 DE 를 이어요. DE 는 BC 와 평행해요.</li>
      <li>AD = 2, DB = 2 라면 AB 는 $2+2=4$ 예요. 윗부분 : 전체 = 2 : 4 = 1 : 2 예요.</li>
      <li>작은 삼각형은 큰 삼각형의 $\dfrac12$ 크기예요. BC = 10 이면 DE 는 $10\times\dfrac12=5$ 예요.</li>
    </ol>
    <p>예) AD = 3, AB = 6 이면 닮음비는 1 : 2 예요. BC = 8 이면 DE = 4 예요.</p>
  </div>

  <div class="easy-box"><strong>✂️ 윗부분 : 아랫부분 도 같은 비예요</strong>
    <p>AD : DB = AE : EC 예요. 변 AB 와 변 AC 가 <b>똑같은 비로 잘려요.</b> 예) AD = 1, DB = 2, AE = 3 이면 EC 는 $3\times2=6$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>✨ 각의 이등분선</strong>
    <p>각 A 를 반으로 나누는 선이 변 BC 와 만나는 점을 D 라고 하면, BD : DC = AB : AC 예요. 예) AB = 3, AC = 6, BC = 9 이면 BD : DC = 1 : 2 라서 BD = 3, DC = 6 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행</b>: 아무리 늘려도 만나지 않는 두 줄 (기차 선로처럼)</li>
      <li><b>이등분선</b>: 반으로 똑같이 나누는 선</li>
      <li><b>선분</b>: 두 점 사이를 곧게 이은 줄</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>DE 와 BC 가 평행하면 AD : AB = AE : AC = DE : BC 예요.</li>
      <li>AD : DB = AE : EC 도 성립해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>AD : AB (윗부분 : <b>전체</b>) 와 AD : DB (윗부분 : <b>아랫부분</b>) 은 달라요. 어느 것을 쓰는지 꼭 확인하세요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① DE 와 BC 는 평행하고 AD = 2, DB = 2, BC = 10 이에요. DE 는 얼마일까요?</summary><div class="easy-a">AB = 4 이므로 AD : AB = 1 : 2 예요. $DE=10\times\dfrac12=5$ <b>답: 5</b></div></details>
    <details class="easy-q"><summary>② DE 와 BC 는 평행하고 AD = 1, DB = 2, AE = 3 이에요. EC 는 얼마일까요?</summary><div class="easy-a">AD : DB = AE : EC 이므로 1 : 2 = 3 : EC 예요. 3 은 1 의 3배이니 $EC=2\times3=6$ <b>답: 6</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형 두 변의 가운데 점을 이으면, 나머지 변과 나란하고 길이는 딱 절반이에요!</b></p>

  <div class="easy-box"><strong>🍞 이렇게 생각해 봐요</strong>
    <p>삼각형 모양 샌드위치의 두 옆변을 각각 반으로 나눈 점(<b>중점</b>)에 칼을 대고 이어서 잘라 보세요. 자른 선은 밑변과 나란하고, 길이는 밑변의 <b>딱 절반</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>삼각형 ABC 에서 AB 의 가운데 점을 M, AC 의 가운데 점을 N 이라고 해요.</li>
      <li>M 과 N 을 이어요. 그러면 MN 은 BC 와 평행해요.</li>
      <li>MN 의 길이는 BC 의 절반이에요. BC = 10 이면 $MN=10\div2=5$ 예요.</li>
    </ol>
  </div>

  <div class="easy-box"><strong>⚖️ 무게중심 (삼각형의 균형점)</strong>
    <p>삼각형 모양 종이를 손가락 하나로 받치고 싶다면 어디를 받쳐야 할까요? 바로 <b>무게중심</b>이에요.</p>
    <p>먼저 꼭짓점과 반대편 변의 가운데 점을 이은 선을 <b>중선</b>이라고 해요. 중선은 세 개이고, 세 중선은 한 점에서 만나요. 그 점이 무게중심 G 예요.</p>
    <p>무게중심은 중선을 <b>2 : 1</b> 로 나눠요. 꼭짓점 쪽이 더 길어요. 예) 중선 AD = 9 이면 AG = $9\times\dfrac23=6$, GD = $9\times\dfrac13=3$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>중점</b>: 선분의 한가운데 점</li>
      <li><b>중선</b>: 꼭짓점과 반대편 변의 중점을 이은 선</li>
      <li><b>무게중심</b>: 세 중선이 만나는 점 (균형점)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>중점연결: 평행하고, 길이는 절반이에요.</li>
      <li>무게중심: 꼭짓점 쪽이 2, 변 쪽이 1 로 나눠요.</li>
      <li>삼각형의 넓이도 무게중심과 꼭짓점을 이으면 3등분돼요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>2 : 1 의 순서! 긴 쪽(2)은 <b>꼭짓점</b> 쪽이에요. 거꾸로 쓰면 틀려요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① AB, AC 의 중점 M, N 을 이었어요. BC = 10 이면 MN 은 얼마일까요?</summary><div class="easy-a">절반이므로 $10\div2=5$ <b>답: 5</b></div></details>
    <details class="easy-q"><summary>② G 가 무게중심이고 중선 AD = 9 이면 AG 는 얼마일까요?</summary><div class="easy-a">꼭짓점 쪽이 $\dfrac23$ 이므로 $9\times\dfrac23=6$ <b>답: 6</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>잴 수 없는 긴 길이는, 닮은 작은 모양을 만들어서 계산해요!</b></p>

  <div class="easy-box"><strong>🌳 이렇게 생각해 봐요</strong>
    <p>큰 나무의 높이를 어떻게 잴까요? 나무에 올라갈 수는 없어요. 하지만 <b>같은 시각</b>에는 막대기와 나무의 그림자가 같은 모양으로 생겨요. 막대기는 작은 나무, 나무는 큰 막대기라고 생각하면 두 삼각형은 닮음이에요!</p>
  </div>

  <div class="easy-step"><strong>👣 그림자로 높이 재기</strong>
    <ol>
      <li>막대기의 높이와 그림자 길이를 재요. 예) 높이 1 m, 그림자 2 m</li>
      <li>나무의 그림자를 재요. 예) 10 m</li>
      <li>그림자가 $10\div2=5$ 배 길어요. 그러니 높이도 5배! 나무의 높이는 $1\times5=5$ m 예요.</li>
    </ol>
  </div>

  <div class="easy-box"><strong>🗺️ 지도 읽기: 축척</strong>
    <p><b>축척</b>은 "지도에서 1 만큼이 실제로는 얼마인지"를 알려 줘요. 축척이 $\dfrac{1}{100}$ 이면 지도의 1 cm 는 실제로는 100 cm 예요.</p>
    <p>예) 축척 $\dfrac{1}{100}$ 인 그림에서 3 cm 는 실제로는 $3\times100=300$ cm = 3 m 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>축도</b>: 실제를 줄여서 그린 그림</li>
      <li><b>축척</b>: 줄인 정도. 그림의 길이 : 실제 길이</li>
      <li><b>간접 측정</b>: 직접 재지 않고 계산으로 알아내는 것</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>실제 길이 = 지도 길이 × 축척의 분모 (예: 축척 $\dfrac{1}{100}$ 이면 ×100)</li>
      <li>그림자 문제는 꼭 <b>같은 시각</b>이어야 하고, 높이끼리 : 그림자끼리 비를 맞춰요.</li>
      <li>cm, m, km 단위를 먼저 맞추세요. 100 cm = 1 m, 1000 m = 1 km</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>막대기의 높이와 나무의 <b>그림자</b>를 짝지으면 안 돼요! 높이는 높이끼리, 그림자는 그림자끼리 비교해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 축척이 $\dfrac{1}{1000}$ 인 지도에서 5 cm 는 실제로 몇 m 일까요?</summary><div class="easy-a">$5\times1000=5000$ cm 이고, 100 cm = 1 m 이므로 $5000\div100=50$ m 예요. <b>답: 50 m</b></div></details>
    <details class="easy-q"><summary>② 같은 시각에 높이 2 m 인 막대기의 그림자가 1 m 예요. 그림자가 15 m 인 건물의 높이는 몇 m 일까요?</summary><div class="easy-a">그림자가 $15\div1=15$ 배이므로 높이도 15배예요. $2\times15=30$ <b>답: 30 m</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['system'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>모르는 수가 2개일 때는 답도 "짝"으로 나와요!</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>사탕과 초콜릿을 합해서 5개 샀어요. 사탕이 몇 개고 초콜릿이 몇 개일까요?</p>
    <p>사탕 1개 + 초콜릿 4개도 되고, 사탕 2개 + 초콜릿 3개도 되고, 사탕 0개 + 초콜릿 5개도 돼요. 답이 <b>여러 개</b>죠?</p>
    <p>사탕을 $x$개, 초콜릿을 $y$개라고 하면 $x+y=5$ 예요. 이렇게 모르는 수가 2개 들어 있는 식을 <b>미지수가 2개인 일차방정식</b>이라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>식 $x+y=5$ 에서 $x$ 를 마음대로 하나 정해요. 예를 들어 $x=2$.</li>
      <li>식에 넣어 봐요: $2+y=5$.</li>
      <li>그러면 $y=3$ 이에요.</li>
      <li>이 답은 두 수를 짝으로 묶어서 $(2,\ 3)$ 이라고 써요. 앞이 $x$, 뒤가 $y$ 예요.</li>
    </ol>
    <p>예) $(1,\ 3)$ 은 $x+2y=7$ 의 답일까요? $x=1,\ y=3$ 을 넣으면 $1+2\times3=7$ 이니까 <b>맞아요!</b></p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>미지수</b>: 아직 모르는 수. 보통 $x,\ y$ 로 써요.</li>
      <li><b>일차방정식</b>: 모르는 수가 한 번만 곱해져 있는 식이에요. $x+y=5$ 는 맞고, $x\times x$ 가 나오면 아니에요.</li>
      <li><b>해</b>: 식을 맞게 만드는 답이에요.</li>
      <li><b>순서쌍</b>: $(2,\ 3)$ 처럼 순서를 지켜 짝지은 두 수예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>모르는 수가 2개인 식 하나만으로는 답이 아주 많아요.</li>
      <li>답을 쓸 때는 $(x,\ y)$ 순서대로 짝으로 써요.</li>
      <li>해인지 확인하려면 값을 식에 넣어서 맞는지 계산해 봐요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(2,\ 3)$ 과 $(3,\ 2)$ 는 <b>서로 달라요</b>. $x+2y=8$ 에 $(2,\ 3)$ 을 넣으면 $2+6=8$ 로 맞지만, $(3,\ 2)$ 는 $3+4=7$ 이라 틀려요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x+y=5$ 에서 $x=4$ 이면 $y$ 는 얼마일까요?</summary><div class="easy-a">$4+y=5$ 이니까 $y=1$. <b>답: 1</b></div></details>
    <details class="easy-q"><summary>② $(2,\ 1)$ 은 $x+2y=4$ 의 해일까요?</summary><div class="easy-a">$2+2\times1=4$ 이므로 맞아요. <b>답: 해예요</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>식이 2개 있으면 모르는 수 하나를 "없애서" 답을 찾아요!</b></p>

  <div class="easy-box"><strong>⚖️ 이렇게 생각해 봐요</strong>
    <p>두 개의 저울이 모두 평평하게 균형이 맞아 있어요. 그럼 두 저울의 왼쪽끼리 더하고 오른쪽끼리 더해도 여전히 균형이 맞아요.</p>
    <p>이 성질을 쓰면 식 두 개를 더해서 모르는 수를 하나 사라지게 할 수 있어요. 이게 <b>가감법</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 가감법: 더해서 없애기</strong>
    <ol>
      <li>두 식 $x+y=7$ 과 $x-y=1$ 이 있어요.</li>
      <li>둘을 더해요. $y$ 와 $-y$ 는 합쳐지면 $0$ 이라 사라져요. $2x=8$.</li>
      <li>그러니까 $x=4$ 예요.</li>
      <li>$x+y=7$ 에 $x=4$ 를 넣으면 $4+y=7$, $y=3$.</li>
      <li>답은 $x=4,\ y=3$. 두 식에 다 넣어 맞는지 확인해 봐요: $4+3=7$, $4-3=1$ ✓</li>
    </ol>
  </div>

  <div class="easy-step"><strong>👣 대입법: 바꿔 넣기</strong>
    <ol>
      <li>$y=x+1$ 이고 $x+y=9$ 라고 해요.</li>
      <li>$y$ 대신 $x+1$ 을 넣어요. $x+(x+1)=9$.</li>
      <li>$2x+1=9$, 그러니까 $2x=8$, $x=4$.</li>
      <li>$y=x+1=5$. 답은 $x=4,\ y=5$.</li>
    </ol>
    <p>"$y$ 는 $x+1$ 과 같다"고 했으니 $y$ 를 $x+1$ 로 바꿔 쓰는 거예요. 이게 <b>대입법</b>이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연립방정식</b>: 식 두 개를 한 묶음으로 묶어 놓은 것이에요.</li>
      <li><b>가감법</b>: 더하거나(가) 빼서(감) 모르는 수를 없애는 방법.</li>
      <li><b>대입법</b>: 한 식을 다른 식 안에 "대신 넣는" 방법.</li>
      <li><b>계수</b>: 문자 앞에 붙은 수. $3x$ 에서 계수는 3.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>모르는 수 2개를 풀려면 식도 2개가 필요해요.</li>
      <li>하나를 없애서 모르는 수가 1개인 식으로 만들어요.</li>
      <li>하나를 찾으면 다른 식에 넣어 나머지를 찾고, 마지막에 두 식에 다 넣어 확인해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x$ 의 값만 구하고 끝내면 안 돼요. 문제는 $x$ 와 $y$ 를 <b>둘 다</b> 구하라는 거예요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x+y=10$, $x-y=2$ 를 풀어 보세요.</summary><div class="easy-a">더하면 $2x=12$, $x=6$. $6+y=10$ 이니 $y=4$. <b>답: $x=6,\ y=4$</b></div></details>
    <details class="easy-q"><summary>② $y=x+1$, $x+y=9$ 대신 $y=2x$, $x+y=6$ 을 풀어 보세요.</summary><div class="easy-a">$y$ 대신 $2x$ 를 넣으면 $x+2x=6$, $3x=6$, $x=2$. $y=2\times2=4$. <b>답: $x=2,\ y=4$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려워 보이는 식은 먼저 "깔끔한 식"으로 바꾼 다음 풀어요!</b></p>

  <div class="easy-box"><strong>🧹 이렇게 생각해 봐요</strong>
    <p>방이 어질러져 있으면 먼저 치우고 나서 숙제를 하죠? 식도 마찬가지예요. 분수나 소수가 있으면 먼저 <b>정리</b>해서 자연수로 바꿔 놓고 풀면 쉬워요.</p>
    <p>양쪽에 같은 수를 곱해도 식은 그대로 맞아요. 저울 양쪽에 똑같이 2배를 해도 균형이 유지되는 것과 같아요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>분수</b>가 있을 때: $\dfrac{1}{2}x+y=5$ 의 양쪽에 분모 2를 곱해요. $x+2y=10$.</li>
      <li><b>소수</b>가 있을 때: $0.1x+0.2y=0.5$ 의 양쪽에 10을 곱해요. $x+2y=5$.</li>
      <li><b>괄호</b>가 있을 때: $2(x+1)=6$ 은 괄호 안에 2를 곱해서 풀어요. $2x+2=6$.</li>
      <li>깔끔해지면 앞에서 배운 가감법이나 대입법으로 풀어요.</li>
    </ol>
  </div>

  <div class="easy-box"><strong>🔢 답이 이상한 경우도 있어요</strong>
    <p>$x+y=3$ 과 $x+y=5$ 를 함께 보세요. 같은 $x+y$ 가 3이면서 동시에 5일 수는 없어요. 그래서 이런 연립방정식은 <b>답이 없어요</b>.</p>
    <p>$x+y=3$ 과 $2x+2y=6$ 은 사실 같은 식이에요(앞 식에 2를 곱했을 뿐). 그래서 답이 <b>무수히 많아요</b>.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>최소공배수</b>: 분모들이 모두 들어가는 가장 작은 수. 분모가 2와 3이면 6.</li>
      <li><b>분배법칙</b>: 괄호 앞의 수를 괄호 안의 모든 수에 곱하는 규칙.</li>
      <li><b>해가 없다</b>: 두 식을 동시에 만족하는 답이 하나도 없다는 뜻.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>분수·소수·괄호는 먼저 없애서 $ax+by=c$ 모양으로 만들어요.</li>
      <li>양쪽에 같은 수를 곱해도 답은 변하지 않아요.</li>
      <li>식이 같은 모양이면 답이 무수히 많고, 서로 어긋나면 답이 없어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>식 전체에 수를 곱할 때는 <b>모든 항에 곱해야</b> 해요. $\dfrac{1}{2}x+y=5$ 에 2를 곱하면 $x+2y=10$ 이에요. $y$ 와 $5$ 에 곱하는 것을 잊으면 안 돼요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $0.1x+0.2y=0.5$ 에 10을 곱하면?</summary><div class="easy-a">$x+2y=5$. <b>답: $x+2y=5$</b></div></details>
    <details class="easy-q"><summary>② $x+y=2$ 와 $2x+2y=4$ 의 답은 몇 개일까요?</summary><div class="easy-a">둘째 식은 첫째 식에 2를 곱한 것과 같으니 같은 식이에요. <b>답: 무수히 많아요</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문장으로 된 문제를 "모르는 수 2개 + 식 2개"로 바꾸면 돼요!</b></p>

  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>사과와 귤을 합해서 8개 샀어요. 사과는 한 개에 300원, 귤은 한 개에 200원이고, 모두 2100원을 냈어요. 각각 몇 개일까요?</p>
    <p>모르는 것이 사과 개수와 귤 개수, 2개예요. 말해 준 정보도 "합이 8개", "합이 2100원" 두 가지예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>모르는 것에 이름 붙이기</b>: 사과를 $x$개, 귤을 $y$개라고 해요.</li>
      <li><b>식 두 개 세우기</b>: 개수 합 $x+y=8$, 가격 합 $300x+200y=2100$.</li>
      <li>첫 식에서 $y=8-x$. 둘째 식에 넣으면 $300x+200(8-x)=2100$.</li>
      <li>$300x+1600-200x=2100$, $100x=500$, $x=5$.</li>
      <li>$y=8-5=3$. 사과 5개, 귤 3개!</li>
      <li><b>확인</b>: $5+3=8$ ✓, $300\times5+200\times3=1500+600=2100$ ✓</li>
    </ol>
    <p>예) 두 수의 합이 25, 차가 7이면 $x+y=25,\ x-y=7$. 더하면 $2x=32$, $x=16$, $y=9$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>합</b>: 더한 값. <b>차</b>: 뺀 값.</li>
      <li><b>활용 문제</b>: 말로 된 문제를 식으로 바꿔서 푸는 문제.</li>
      <li><b>검산</b>: 구한 답을 문제에 다시 넣어 맞는지 확인하는 일.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 구해야 할 것 2개를 $x,\ y$ 로 놓아요.</li>
      <li>문제에서 말한 정보 2개를 식으로 써요.</li>
      <li>풀고 나서 꼭 문제에 다시 넣어 확인해요. 사람 수나 개수는 자연수여야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x$ 가 무엇인지 적어 두지 않으면 마지막에 헷갈려요. "$x$ = 사과 개수"처럼 꼭 적어 놓고 푸세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 수의 합이 12이고 차가 4입니다. 두 수는?</summary><div class="easy-a">$x+y=12,\ x-y=4$. 더하면 $2x=16$, $x=8$, $y=4$. <b>답: 8과 4</b></div></details>
    <details class="easy-q"><summary>② 닭과 토끼가 모두 5마리이고 다리는 모두 14개입니다. 닭은 몇 마리?</summary><div class="easy-a">닭 $x$, 토끼 $y$ 라 하면 $x+y=5$, $2x+4y=14$. 첫 식의 2배는 $2x+2y=10$ 이므로 빼면 $2y=4$, $y=2$, $x=3$. <b>답: 닭 3마리</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>연립방정식은 "정리 → 하나 없애기 → 나머지 구하기 → 확인" 네 걸음이에요!</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 한 칸씩 올라가듯이 순서대로 가면 어떤 연립방정식도 풀 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 네 걸음</strong>
    <ol>
      <li><b>정리하기</b>: 괄호·분수·소수를 없애서 깔끔한 식으로 만들어요.</li>
      <li><b>하나 없애기</b>: 더하고 빼거나(가감법), 바꿔 넣어서(대입법) 모르는 수 하나를 없애요.</li>
      <li><b>나머지 구하기</b>: 찾은 값을 식에 넣어 다른 수를 구해요.</li>
      <li><b>확인하기</b>: 두 식에 다 넣어 봐서 맞는지 봐요.</li>
    </ol>
    <p>예) $x+y=5,\ x-y=1$ 이면 더해서 $2x=6$, $x=3$, $y=2$. 확인: $3+2=5$ ✓, $3-2=1$ ✓</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정리</b>: 식을 보기 좋은 모양으로 바꾸는 일.</li>
      <li><b>없앤다(소거)</b>: 모르는 수 하나가 식에서 사라지게 하는 것.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정리 → 하나 없애기 → 나머지 구하기 → 확인, 이 순서를 지켜요.</li>
      <li>식이 같은 모양이면 답이 무수히 많고, 어긋나면 답이 없어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>마지막 확인을 빼먹기 쉬워요. 계산 실수는 누구나 하니까, 두 식에 다 넣어 보면 실수를 바로 찾을 수 있어요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x+y=3,\ y=x+1$ 을 풀어 보세요.</summary><div class="easy-a">$y$ 대신 $x+1$ 을 넣으면 $x+(x+1)=3$, $2x=2$, $x=1$, $y=2$. <b>답: $x=1,\ y=2$</b></div></details>
    <details class="easy-q"><summary>② $x+y=3$, $x+y=5$ 의 답은?</summary><div class="easy-a">같은 $x+y$ 가 3이면서 5일 수 없어요. <b>답: 해가 없어요</b></div></details>
  </div>
</div>`
  ];
})();

  

/* 중2 문제 생성기 · 유리수와 순환소수
   0 순환소수의 뜻과 표현 / 1 유한소수가 되는 분수 / 2 순환소수를 분수로 / 3 유리수와 순환소수 */
(function () {
  const { r, R, pick, gcd, shuffle, F, ftex, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const P10 = n => Math.pow(10, n);
  const fx = (n, d) => `\\frac{${n}}{${d}}`;
  const fracTex = f => ftex(f);

  /* n/d (양수) 의 소수 전개: {ip, nr(순환하지 않는 부분), rp(순환마디; 유한이면 [])} */
  const dig = (n, d) => {
    const ip = Math.floor(n / d);
    let rem = n % d;
    const seen = new Map(), ds = [];
    while (rem !== 0 && !seen.has(rem)) {
      seen.set(rem, ds.length);
      rem *= 10;
      ds.push(Math.floor(rem / d));
      rem %= d;
    }
    if (rem === 0) return { ip, nr: ds, rp: [] };
    const k = seen.get(rem);
    return { ip, nr: ds.slice(0, k), rp: ds.slice(k) };
  };
  /* 소수점 아래 t 번째 자리 숫자 */
  const dg = (D, t) => {
    const k = D.nr.length, m = D.rp.length;
    if (t <= k) return D.nr[t - 1];
    if (!m) return 0;
    return D.rp[(t - k - 1) % m];
  };
  /* 점 표기 */
  const dotRep = rp => rp.length === 1 ? `\\dot{${rp[0]}}` : `\\dot{${rp[0]}}${rp.slice(1, -1).join('')}\\dot{${rp[rp.length - 1]}}`;
  const dotTex = D => D.rp.length ? `${D.ip}.${D.nr.join('')}${dotRep(D.rp)}` : (D.nr.length ? `${D.ip}.${D.nr.join('')}` : `${D.ip}`);
  /* 0.1232323… 처럼 풀어 쓴 표기 */
  const spread = D => `${D.ip}.${D.nr.join('')}${D.rp.join('').repeat(3)}\\cdots`;
  /* 10^j 를 곱한 수의 전개 */
  const shift = (D, j) => {
    const k = D.nr.length, m = D.rp.length;
    const head = [];
    for (let t = 1; t <= j; t++) head.push(dg(D, t));
    const ip = Number(String(D.ip) + head.join(''));
    if (j < k) return { ip, nr: D.nr.slice(j), rp: D.rp };
    const sh = m ? (j - k) % m : 0;
    return { ip, nr: [], rp: D.rp.slice(sh).concat(D.rp.slice(0, sh)) };
  };
  /* 소수 전개 → 기약분수 */
  const toF = D => {
    const k = D.nr.length, m = D.rp.length;
    if (!m) return F(Number(String(D.ip) + D.nr.join('')), P10(k));
    return F(shift(D, k + m).ip - shift(D, k).ip, P10(k + m) - P10(k));
  };
  const same = (A, B) => A.ip === B.ip && A.nr.join() === B.nr.join() && A.rp.join() === B.rp.join();
  /* 반드시 같은 값이어야 함을 확인 (검증용) */
  const chk = (cond, msg) => { if (!cond) throw new Error('check failed: ' + msg); };

  /* 무작위 순환소수 (k: 순환하지 않는 자리 수, m: 마디 길이) — 표준형과 일치할 때만 채택 */
  const mk = (kLo, kHi, mLo, mHi, ipMax = 0) => {
    for (let i = 0; i < 300; i++) {
      const k = R(kLo, kHi), m = R(mLo, mHi);
      const nr = Array.from({ length: k }, () => R(0, 9));
      const rp = Array.from({ length: m }, () => R(0, 9));
      if (rp.every(x => x === 0 || x === 9)) continue;
      const D = { ip: R(0, ipMax), nr, rp };
      const f = toF(D);
      const C = dig(f.n, f.d);
      if (same(C, D)) return D;
    }
    return null;
  };
  /* 순환소수 D 의 값을 분수로 바꾸는 풀이 단계 */
  const convSteps = D => {
    const k = D.nr.length, m = D.rp.length;
    const A = shift(D, k + m), B = shift(D, k);
    const num = A.ip - B.ip, den = P10(k + m) - P10(k);
    const f = F(num, den);
    const steps = [r`$x=${dotTex(D)}$ 라 놓습니다.`];
    steps.push(r`$${P10(k + m)}x=${dotTex(A)}$`);
    if (k > 0) steps.push(r`$${P10(k)}x=${dotTex(B)}$`);
    steps.push(r`두 식을 변끼리 빼면 $${den}x=${num}$ 이므로 $x=\dfrac{${num}}{${den}}=${fracTex(f)}$`);
    return { steps, f };
  };
  const isFin = (n, d) => {
    let q = d / gcd(n, d);
    while (q % 2 === 0) q /= 2;
    while (q % 5 === 0) q /= 5;
    return q === 1;
  };
  const non25 = q => { while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q; };
  const factList = n => { const o = []; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } if (n > 1) o.push([n, 1]); return o; };
  const factTex = n => factList(n).map(([p, e]) => e > 1 ? `${p}^{${e}}` : `${p}`).join('\\times ');
  const redTex = (n, d) => { const g = gcd(n, d); return `${fx(n, d)}=${fx(n / g, d / g)}`; };
  const LET = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const bigD = D => dg; // (사용하지 않음)

  /* ═════════════ 0. 순환소수의 뜻과 표현 ═════════════ */
  const S0 = {
    1: [
      () => { // 분수 → 소수, 유한/무한 구분
        const d = pick([3, 4, 6, 7, 8, 9, 11, 12, 15, 16, 20, 25]), n = R(1, d - 1);
        if (gcd(n, d) !== 1) return null;
        const D = dig(n, d), fin = !D.rp.length;
        const ans = `$${dotTex(D)}$ (${fin ? '유한소수' : '무한소수, 순환소수'})`;
        return { q: r`분수 $${fx(n, d)}$ 를 소수로 나타내고, 유한소수인지 무한소수인지 말하시오.`,
          a: sol([r`$${n}\div${d}$ 를 계산하면 $${fin ? dotTex(D) : spread(D)}$`, fin ? r`소수점 아래의 수가 끝나므로 유한소수입니다.` : r`같은 숫자가 되풀이되며 끝없이 계속되므로 무한소수(순환소수)입니다.`], ans, true) };
      },
      () => { // 순환마디 구하기
        const D = mk(0, 2, 1, 3, 3); if (!D) return null;
        return { q: r`순환소수 $${dotTex(D)}$ 의 순환마디를 구하시오.`,
          a: sol([r`$${dotTex(D)}=${spread(D)}$`, r`소수점 아래에서 되풀이되는 가장 짧은 부분이 순환마디입니다.`], D.rp.join('')) };
      },
      () => { // 풀어 쓴 소수 → 점 표기
        const D = mk(0, 2, 1, 3, 4); if (!D) return null;
        return { q: r`소수 $${spread(D)}$ 를 순환마디 양 끝의 숫자 위에 점을 찍어 간단히 나타내시오.`,
          a: sol([r`순환마디는 $${D.rp.join('')}$ 입니다.`, D.rp.length === 1 ? r`마디가 한 자리이므로 그 숫자 위에만 점을 찍습니다.` : r`마디의 첫 숫자와 마지막 숫자 위에 점을 찍습니다.`], dotTex(D)) };
      },
      () => { // 분수 → 순환소수 (점 표기)
        const d = pick([3, 6, 7, 9, 11, 12, 13, 14, 15, 18, 21, 22, 24, 27, 33, 37]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d);
        return { q: r`분수 $${fx(n, d)}$ 를 순환소수로 나타내시오. (순환마디에 점을 찍어 나타내시오.)`,
          a: sol([r`$${n}\div${d}$ 를 계산하면 $${spread(D)}$`, r`순환마디는 $${D.rp.join('')}$ 입니다.`], dotTex(D)) };
      }
    ],
    2: [
      () => { // N 번째 자리 숫자 (분수)
        const d = pick([7, 11, 13, 22, 27, 33, 37, 41]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d), N = R(20, 99), k = D.nr.length, m = D.rp.length;
        // 두 번째 방법: 나눗셈을 N 번 직접 수행
        let rem = n % d, v = 0; for (let t = 1; t <= N; t++) { rem *= 10; v = Math.floor(rem / d); rem %= d; }
        const a = dg(D, N); chk(a === v, 'digit');
        const idx = k ? `(${N}-${k})\\div${m}` : `${N}\\div${m}`;
        const q = Math.floor((N - k) / m), rr = (N - k) % m;
        return { q: r`$${fx(n, d)}$ 을 소수로 나타낼 때, 소수점 아래 ${N}번째 자리의 숫자를 구하시오.`,
          a: sol([r`$${fx(n, d)}=${dotTex(D)}$ 이고 ${k ? `처음 ${k}개는 순환하지 않으며, ` : ''}순환마디 $${D.rp.join('')}$ 는 ${m}개의 숫자로 이루어져 있습니다.`,
            r`$${idx}$ 의 몫은 ${q}, 나머지는 ${rr}${rr === 0 ? ' 이므로 순환마디의 마지막 숫자' : ' 이므로 순환마디의 ' + rr + '번째 숫자'}입니다.`], a) };
      },
      () => { // 처음 N 자리의 합
        const d = pick([7, 11, 13, 27, 33, 37]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d), N = R(20, 60), k = D.nr.length, m = D.rp.length;
        let s = 0; for (let t = 1; t <= N; t++) s += dg(D, t);
        let rem = n % d, s2 = 0; for (let t = 1; t <= N; t++) { rem *= 10; s2 += Math.floor(rem / d); rem %= d; }
        chk(s === s2, 'sum');
        const cyc = D.rp.reduce((x, y) => x + y, 0), left = N - k, c = Math.floor(left / m), rr = left % m;
        const head = D.nr.reduce((x, y) => x + y, 0);
        const tail = D.rp.slice(0, rr).reduce((x, y) => x + y, 0);
        return { q: r`$${fx(n, d)}$ 을 소수로 나타낼 때, 소수점 아래 첫째 자리부터 ${N}째 자리까지의 숫자의 합을 구하시오.`,
          a: sol([r`$${fx(n, d)}=${dotTex(D)}$ 이므로 ${k ? `처음 ${k}개의 합은 ${head}, ` : ''}순환마디 한 번의 합은 $${D.rp.join('+')}=${cyc}$ 입니다.`,
            r`${k ? `${N}-${k}=${left}` : `${N}`}개를 ${m}개씩 묶으면 ${c}묶음과 ${rr}개가 남으므로 $${head}+${cyc}\times ${c}+${tail}=${s}$`], s) };
      },
      () => { // 점 표기 소수의 N 번째 자리
        const D = mk(1, 2, 2, 3, 3); if (!D) return null;
        const N = R(15, 80), k = D.nr.length, m = D.rp.length, a = dg(D, N);
        const q = Math.floor((N - k) / m), rr = (N - k) % m;
        return { q: r`순환소수 $${dotTex(D)}$ 의 소수점 아래 ${N}번째 자리의 숫자를 구하시오.`,
          a: sol([r`$${dotTex(D)}=${spread(D)}$ 이므로 소수점 아래 ${k}자리 뒤부터 $${D.rp.join('')}$ 가 되풀이됩니다.`,
            r`${N}-${k}=${N - k}$ 를 ${m}로 나누면 몫 ${q}, 나머지 ${rr}${rr === 0 ? ' 이므로 순환마디의 마지막 숫자' : ' 이므로 순환마디의 ' + rr + '번째 숫자'}입니다.`], a) };
      },
      () => { // 순환마디 숫자의 개수와 합
        const D = mk(0, 2, 2, 4, 2); if (!D) return null;
        const m = D.rp.length, s = D.rp.reduce((x, y) => x + y, 0);
        return { q: r`순환소수 $${dotTex(D)}$ 의 순환마디를 이루는 숫자의 개수와 그 숫자들의 합을 각각 구하시오.`,
          a: sol([r`순환마디는 $${D.rp.join('')}$ 입니다.`, r`개수는 ${m}개, 합은 $${D.rp.join('+')}=${s}$`], `${m}개, ${s}`, true) };
      }
    ],
    3: [
      () => { // 특정 숫자가 나오는 횟수
        const d = pick([7, 13, 17, 19, 27, 37, 41]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d), N = R(40, 120), v = pick(D.rp);
        let cnt = 0; for (let t = 1; t <= N; t++) if (dg(D, t) === v) cnt++;
        let rem = n % d, c2 = 0; for (let t = 1; t <= N; t++) { rem *= 10; if (Math.floor(rem / d) === v) c2++; rem %= d; }
        chk(cnt === c2, 'count');
        const k = D.nr.length, m = D.rp.length, left = N - k, c = Math.floor(left / m), rr = left % m;
        const per = D.rp.filter(x => x === v).length, headCnt = D.nr.filter(x => x === v).length, tailCnt = D.rp.slice(0, rr).filter(x => x === v).length;
        return { q: r`$${fx(n, d)}$ 을 소수로 나타낼 때, 소수점 아래 첫째 자리부터 ${N}째 자리까지 숫자 ${v} 은 모두 몇 번 나타나는지 구하시오.`,
          a: sol([r`$${fx(n, d)}=${dotTex(D)}$ 이고 순환마디 $${D.rp.join('')}$ (${m}개) 에 ${v} 이 ${per}번 들어 있습니다.`,
            r`${k ? `순환하지 않는 부분에서 ${headCnt}번, ` : ''}${left}개를 ${m}개씩 묶으면 ${c}묶음과 ${rr}개가 남습니다.`,
            r`$${headCnt}+${per}\times ${c}+${tailCnt}=${cnt}$`], `${cnt}번`, true) };
      },
      () => { // 큰 N 번째 자리
        const d = pick([13, 17, 19, 23, 29, 31, 37, 41, 43, 47]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d), N = R(100, 300), k = D.nr.length, m = D.rp.length;
        let rem = n % d, v = 0; for (let t = 1; t <= N; t++) { rem *= 10; v = Math.floor(rem / d); rem %= d; }
        const a = dg(D, N); chk(a === v, 'bigdigit');
        const rr = (N - k) % m;
        return { q: r`$${fx(n, d)}$ 을 소수로 나타낼 때, 소수점 아래 ${N}번째 자리의 숫자를 구하시오.`,
          a: sol([r`나눗셈을 계산하면 $${fx(n, d)}=${dotTex(D)}$ 이고 순환마디는 $${D.rp.join('')}$ (${m}개) 입니다.`,
            r`${k ? `${N}-${k}=${N - k}` : `${N}`} 을 ${m}로 나눈 나머지는 ${rr} 입니다. ${rr === 0 ? '나머지가 0 이므로 마디의 마지막 숫자입니다.' : '따라서 마디의 ' + rr + '번째 숫자입니다.'}`], a) };
      },
      () => { // a_N 의 합 (두 자리 수 위치)
        const D = mk(1, 2, 2, 3, 2); if (!D) return null;
        const N1 = R(20, 60), N2 = R(61, 150), a = dg(D, N1), b = dg(D, N2);
        const k = D.nr.length, m = D.rp.length;
        const pos = N => { const rr = (N - k) % m; return rr === 0 ? m : rr; };
        return { q: r`순환소수 $${dotTex(D)}$ 의 소수점 아래 ${N1}번째 자리의 숫자를 $a$, ${N2}번째 자리의 숫자를 $b$ 라 할 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`순환마디는 $${D.rp.join('')}$ 이고 ${k}번째 자리 뒤부터 되풀이됩니다.`,
            r`${N1}번째: $(${N1}-${k})\div${m}$ 의 나머지로 마디의 ${pos(N1)}번째 숫자이므로 $a=${a}$`,
            r`${N2}번째: $(${N2}-${k})\div${m}$ 의 나머지로 마디의 ${pos(N2)}번째 숫자이므로 $b=${b}$`, r`$a+b=${a + b}$`], a + b) };
      },
      () => { // 처음으로 숫자 v 가 나타나는 자리 / N 자리 합 (분수)
        const d = pick([7, 13, 17, 19, 23, 29, 41]), n = R(1, d - 1);
        if (gcd(n, d) !== 1 || isFin(n, d)) return null;
        const D = dig(n, d), N = R(80, 200), k = D.nr.length, m = D.rp.length;
        let s = 0; for (let t = 1; t <= N; t++) s += dg(D, t);
        let rem = n % d, s2 = 0; for (let t = 1; t <= N; t++) { rem *= 10; s2 += Math.floor(rem / d); rem %= d; }
        chk(s === s2, 'sumbig');
        const cyc = D.rp.reduce((x, y) => x + y, 0), left = N - k, c = Math.floor(left / m), rr = left % m;
        const head = D.nr.reduce((x, y) => x + y, 0), tail = D.rp.slice(0, rr).reduce((x, y) => x + y, 0);
        return { q: r`$${fx(n, d)}$ 을 소수로 나타낼 때, 소수점 아래 첫째 자리부터 ${N}째 자리까지의 숫자를 모두 더한 값을 구하시오.`,
          a: sol([r`$${fx(n, d)}=${dotTex(D)}$, 순환마디 $${D.rp.join('')}$ 의 합은 $${cyc}$ 입니다.`,
            r`${left}개를 ${m}개씩 묶으면 ${c}묶음 ${rr}개 → $${head}+${cyc}\times ${c}+${tail}=${s}$`], s) };
      }
    ]
  };

  /* ═════════════ 1. 유한소수로 나타낼 수 있는 분수 ═════════════ */
  const listFrac = items => items.map((f, i) => `${LET[i]}. $${fx(f[0], f[1])}$`).join(' &nbsp; ');
  const S1 = {
    1: [
      () => { // 고르기
        const cnt = pick([4, 5]); const items = [];
        for (let i = 0; i < 60 && items.length < cnt; i++) {
          const d = pick([4, 6, 8, 9, 10, 12, 14, 15, 18, 20, 21, 24, 25, 28, 30, 35, 40, 45, 50]), n = R(1, 40);
          if (n % d === 0 || items.some(f => f[0] === n && f[1] === d)) continue;
          items.push([n, d]);
        }
        if (items.length < cnt) return null;
        const ok = items.map(f => isFin(f[0], f[1]));
        if (!ok.some(x => x) || ok.every(x => x)) return null;
        const steps = items.map(f => { const g = gcd(f[0], f[1]), d2 = f[1] / g, rs = non25(d2) === 1; return r`$${redTex(f[0], f[1])}$ 이고 기약분수의 분모 $${d2}=${factTex(d2) || 1}$ → ${rs ? '유한소수' : '무한소수'}`; });
        const ans = items.map((f, i) => ok[i] ? LET[i] : null).filter(Boolean).join(', ');
        return { q: r`다음 분수 중 유한소수로 나타낼 수 있는 것을 모두 고르시오.<br>${listFrac(items)}`,
          a: sol([r`기약분수로 고친 뒤 분모의 소인수를 살펴봅니다. 소인수가 2나 5뿐이면 유한소수입니다.`, ...steps], ans, true) };
      },
      () => { // 분모를 10 의 거듭제곱으로
        const a = R(0, 3), b = R(0, 3); if (a + b === 0) return null;
        const d = Math.pow(2, a) * Math.pow(5, b), n = R(1, 3 * d);
        if (gcd(n, d) !== 1 || n >= 4 * d) return null;
        const e = Math.max(a, b), mul = P10(e) / d, D = dig(n, d);
        chk(!D.rp.length, 'finite');
        return { q: r`분수 $${fx(n, d)}$ 의 분모를 $10$ 의 거듭제곱으로 고쳐서 유한소수로 나타내시오.`,
          a: sol([r`$${d}=${factTex(d)}$ 이므로 분모와 분자에 $${mul}$ 을 곱하면 분모가 $${P10(e)}$ 이 됩니다.`, r`$${fx(n, d)}=\dfrac{${n}\times ${mul}}{${d}\times ${mul}}=${fx(n * mul, P10(e))}=${dotTex(D)}$`], dotTex(D)) };
      },
      () => { // 한 분수 판단
        const d = pick([6, 8, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 35, 36, 40, 42, 45, 48, 55, 60]), n = R(1, 59);
        if (n % d === 0) return null;
        const g = gcd(n, d), d2 = d / g, fin = non25(d2) === 1;
        return { q: r`분수 $${fx(n, d)}$ 은 유한소수로 나타낼 수 있습니까, 없습니까?`,
          a: sol([r`먼저 기약분수로 고칩니다. $${redTex(n, d)}$`, r`분모 $${d2}=${factTex(d2) || 1}$ 의 소인수는 ${factList(d2).map(x => x[0]).join(', ') || '없음'} 이므로 ${fin ? '2나 5뿐입니다.' : '2나 5 이외의 소인수가 있습니다.'}`], fin ? '유한소수로 나타낼 수 있다' : '유한소수로 나타낼 수 없다', true) };
      },
      () => { // 소인수분해
        const d = pick([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 50, 60, 72, 75, 90]), n = R(1, 80);
        if (n % d === 0) return null;
        const g = gcd(n, d), d2 = d / g, ps = factList(d2).map(x => x[0]), fin = non25(d2) === 1;
        return { q: r`분수 $${fx(n, d)}$ 을 기약분수로 나타낸 뒤, 분모의 소인수를 모두 구하고 유한소수인지 말하시오.`,
          a: sol([r`$${redTex(n, d)}$`, r`분모 $${d2}=${factTex(d2) || 1}$ 의 소인수는 ${ps.join(', ') || '없음'} 입니다.`], `소인수: ${ps.join(', ') || '없음'} → ${fin ? '유한소수' : '무한소수'}`, true) };
      }
    ],
    2: [
      () => { // 가장 작은 x
        const a = R(0, 3), b = R(0, 2), q = pick([3, 7, 9, 11, 13, 21, 27, 33]);
        const N = Math.pow(2, a) * Math.pow(5, b) * q; if (N > 800 || N < 20) return null;
        let x = 1; while (!isFin(x, N)) x++;
        chk(x === q, 'minx');
        return { q: r`분수 $\dfrac{x}{${N}}$ 가 유한소수로 나타내어지도록 하는 가장 작은 자연수 $x$ 의 값을 구하시오.`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 분모에서 2, 5 이외의 인수는 $${q}=${factTex(q)}$ 입니다.`, r`이것이 약분으로 모두 없어져야 하므로 $x$ 는 $${q}$ 의 배수이어야 하고, 가장 작은 값은 $${q}$ 입니다.`], q) };
      },
      () => { // 개수
        const a = R(0, 2), b = R(0, 2), q = pick([3, 7, 9, 11, 13, 21]);
        const N = Math.pow(2, a) * Math.pow(5, b) * q, M = R(40, 150);
        let c = 0; for (let x = 1; x <= M; x++) if (isFin(x, N)) c++;
        chk(c === Math.floor(M / q), 'count');
        return { q: r`$${M}$ 이하의 자연수 $x$ 중에서 $\dfrac{x}{${N}}$ 가 유한소수로 나타내어지는 것은 모두 몇 개입니까?`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 $x$ 가 $${q}$ 의 배수이어야 유한소수가 됩니다.`, r`$${M}\div${q}=${Math.floor(M / q)}\cdots${M % q}$ 이므로 $${q}$ 의 배수는 ${Math.floor(M / q)}개입니다.`], `${c}개`, true) };
      },
      () => { // 약분되는 분수 판단 (유한/무한 분류 개수)
        const items = [];
        for (let i = 0; i < 80 && items.length < 4; i++) {
          const d = pick([6, 12, 14, 15, 18, 20, 21, 24, 28, 30, 35, 36, 40, 42, 45, 48, 60, 70, 75, 84]), n = R(2, 70);
          if (n % d === 0 || items.some(f => f[0] === n && f[1] === d)) continue; items.push([n, d]);
        }
        if (items.length < 4) return null;
        const fin = items.map(f => isFin(f[0], f[1])), cnt = fin.filter(Boolean).length;
        const steps = items.map(f => { const g = gcd(f[0], f[1]), d2 = f[1] / g; return r`$${redTex(f[0], f[1])}$ → 분모 $${d2}=${factTex(d2) || 1}$ → ${non25(d2) === 1 ? '유한소수' : '무한소수'}`; });
        return { q: r`다음 분수 중 유한소수로 나타낼 수 있는 것의 개수를 구하시오.<br>${listFrac(items)}`, a: sol(steps, `${cnt}개`, true) };
      },
      () => { // 한 자리 자연수 x
        const a = R(0, 2), b = R(0, 1), q = pick([3, 7, 9]);
        const N = Math.pow(2, a) * Math.pow(5, b) * q;
        const xs = []; for (let x = 1; x <= 9; x++) if (isFin(x, N)) xs.push(x);
        return { q: r`$\dfrac{x}{${N}}$ 가 유한소수가 되도록 하는 한 자리 자연수 $x$ 를 모두 구하시오.`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 $x$ 는 $${q}$ 의 배수이어야 합니다.`, r`한 자리 자연수 중 $${q}$ 의 배수는 ${xs.join(', ')} 입니다.`], xs.join(', '), true) };
      }
    ],
    3: [
      () => { // 두 자리 자연수 x 의 개수 + 기약분수 분모
        const a = R(1, 3), b = R(0, 1), q = pick([3, 7, 9, 11, 13, 21]);
        const N = Math.pow(2, a) * Math.pow(5, b) * q; if (N > 600) return null;
        const xs = []; for (let x = 10; x <= 99; x++) if (isFin(x, N)) xs.push(x);
        if (!xs.length) return null;
        const mx = Math.max(...xs), mn = Math.min(...xs);
        return { q: r`$\dfrac{x}{${N}}$ 가 유한소수로 나타내어지는 두 자리 자연수 $x$ 의 개수와, 그 중 가장 큰 수를 각각 구하시오.`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 $x$ 는 $${q}$ 의 배수이어야 합니다.`, r`10 이상 99 이하의 $${q}$ 의 배수는 $${mn}, \cdots, ${mx}$ 로 모두 ${xs.length}개입니다.`], `${xs.length}개, 가장 큰 수 ${mx}`, true) };
      },
      () => { // 두 분수가 모두 유한소수
        const q1 = pick([3, 7, 9, 11, 13]), q2 = pick([3, 7, 9, 11, 13].filter(x => x !== q1 && gcd(x, q1) === 1));
        const N1 = pick([2, 4, 5, 8, 10, 20]) * q1, N2 = pick([2, 4, 5, 8, 10, 20]) * q2;
        let x = 1; while (!(isFin(x, N1) && isFin(x, N2))) x++;
        chk(x === q1 * q2, 'both');
        return { q: r`두 분수 $\dfrac{x}{${N1}}$, $\dfrac{x}{${N2}}$ 가 모두 유한소수로 나타내어지도록 하는 가장 작은 자연수 $x$ 를 구하시오.`,
          a: sol([r`$${N1}=${factTex(N1)}$ 이므로 $x$ 는 $${q1}$ 의 배수, $${N2}=${factTex(N2)}$ 이므로 $x$ 는 $${q2}$ 의 배수이어야 합니다.`, r`$${q1}$ 과 $${q2}$ 의 최소공배수는 $${q1 * q2}$ 입니다.`], q1 * q2) };
      },
      () => { // 어떤 수를 곱해서 유한소수
        const d = pick([6, 12, 14, 15, 18, 21, 24, 28, 30, 33, 35, 36, 42, 45, 66, 70, 75, 84, 90]), n = R(1, 40);
        if (n % d === 0) return null;
        const g = gcd(n, d), d2 = d / g, need = non25(d2);
        if (need === 1) return null;
        let x = 1; while (!isFin(n * x, d)) x++;
        chk(x === need, 'mult');
        return { q: r`분수 $${fx(n, d)}$ 에 자연수 $x$ 를 곱하여 유한소수로 만들려고 합니다. 가장 작은 $x$ 의 값을 구하시오.`,
          a: sol([r`기약분수로 고치면 $${redTex(n, d)}$ 이고, 분모 $${d2}=${factTex(d2)}$ 에서 2, 5 이외의 인수는 $${need}$ 입니다.`, r`$x$ 가 $${need}$ 의 배수이면 약분되어 분모가 2, 5 만 남으므로 가장 작은 값은 $${need}$ 입니다.`], need) };
      },
      () => { // 기약분수의 분모가 D 인 x 의 개수
        const q = pick([3, 7, 9, 11, 13]), a = R(2, 4), N = Math.pow(2, a) * q * pick([1, 5]);
        const x0 = q * R(1, Math.floor(99 / q)); if (x0 < 10) return null;
        const D = N / gcd(x0, N);
        const xs = []; for (let x = 10; x <= 99; x++) if (isFin(x, N) && N / gcd(x, N) === D) xs.push(x);
        return { q: r`$\dfrac{x}{${N}}$ 는 $x$ 가 두 자리 자연수일 때 유한소수로 나타내어지고, 기약분수로 나타내면 분모가 $${D}$ 입니다. 이를 만족하는 $x$ 는 모두 몇 개입니까?`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 $x$ 는 $${q}$ 의 배수이어야 하고, 약분 후 분모가 $${D}$ 가 되어야 합니다.`, r`조건을 만족하는 $x$ 는 ${xs.join(', ')} 이므로 ${xs.length}개입니다.`], `${xs.length}개`, true) };
      }
    ]
  };

  /* ═════════════ 2. 순환소수를 분수로 나타내기 ═════════════ */
  const S2 = {
    1: [
      () => { // 0.\dot{a} 또는 0.\dot{a}\dot{b}
        const D = mk(0, 0, 1, 2, 0); if (!D) return null;
        const { steps, f } = convSteps(D);
        return { q: r`순환소수 $${dotTex(D)}$ 를 기약분수로 나타내시오.`, a: sol(steps, fracTex(f)) };
      },
      () => { // 0.a\dot{b}
        const D = mk(1, 1, 1, 1, 0); if (!D) return null;
        const { steps, f } = convSteps(D);
        return { q: r`순환소수 $${dotTex(D)}$ 를 기약분수로 나타내시오.`, a: sol(steps, fracTex(f)) };
      },
      () => { // 10x-x 의 값
        const D = mk(0, 0, 1, 2, 0); if (!D) return null;
        const m = D.rp.length, A = shift(D, m);
        const v = A.ip - D.ip;
        return { q: r`$x=${dotTex(D)}$ 일 때, 소수 부분이 같도록 $${P10(m)}x-x$ 를 계산하시오.`,
          a: sol([r`$${P10(m)}x=${dotTex(A)}$, $x=${dotTex(D)}$`, r`두 식을 빼면 소수 부분이 사라져 $${P10(m)}x-x=${A.ip}-${D.ip}=${v}$`], v) };
      },
      () => { // 공식 빈칸
        const D = mk(0, 0, 2, 2, 0); if (!D) return null;
        const num = Number(D.rp.join(''));
        return { q: r`$${dotTex(D)}=\dfrac{\square}{99}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`순환마디가 두 자리인 $0.\dot{a}\dot{b}$ 꼴은 $\dfrac{ab}{99}$ 입니다.`, r`$${dotTex(D)}=\dfrac{${num}}{99}$`], num) };
      }
    ],
    2: [
      () => { // 정수부분이 있거나 마디가 긴 것
        const D = mk(0, 1, 1, 3, 4); if (!D || D.ip === 0) return null;
        const { steps, f } = convSteps(D);
        return { q: r`순환소수 $${dotTex(D)}$ 를 기약분수로 나타내시오.`, a: sol(steps, fracTex(f)) };
      },
      () => { // 0.ab\dot{c} 등
        const D = mk(2, 2, 1, 2, 0); if (!D) return null;
        const { steps, f } = convSteps(D);
        return { q: r`순환소수 $${dotTex(D)}$ 를 기약분수로 나타내시오.`, a: sol(steps, fracTex(f)) };
      },
      () => { // 공식 이용
        const D = mk(1, 2, 1, 2, 0); if (!D) return null;
        const k = D.nr.length, m = D.rp.length, f = toF(D);
        const A = Number(D.nr.join('') + D.rp.join('')), B = D.nr.length ? Number(D.nr.join('')) : 0;
        const den = '9'.repeat(m) + '0'.repeat(k);
        const fn = A - B;
        chk(F(fn, Number(den)).n === f.n && F(fn, Number(den)).d === f.d, 'formula');
        return { q: r`공식을 이용하여 순환소수 $${dotTex(D)}$ 를 기약분수로 나타내시오.`,
          a: sol([r`분모는 순환마디의 숫자 수만큼 9, 순환하지 않는 숫자 수만큼 0 을 씁니다 → $${den}$`, r`분자는 (소수점 아래 순환마디까지의 수) $-$ (순환하지 않는 부분의 수) $=${A}-${B}=${fn}$`, r`$${fx(fn, Number(den))}=${fracTex(f)}$`], fracTex(f)) };
      },
      () => { // 분자 + 분모
        const D = mk(0, 2, 1, 2, 2); if (!D) return null;
        const f = toF(D);
        return { q: r`순환소수 $${dotTex(D)}$ 를 기약분수 $\dfrac{b}{a}$ 로 나타낼 때, $a+b$ 의 값을 구하시오.`,
          a: sol(convSteps(D).steps.concat([r`분모 $a=${f.d}$, 분자 $b=${f.n}$ 이므로 $a+b=${f.n + f.d}$`]), f.n + f.d) };
      }
    ],
    3: [
      () => { // 두 순환소수의 합·차·곱
        const A = mk(0, 1, 1, 2, 1), B = mk(0, 1, 1, 1, 1); if (!A || !B) return null;
        const fa = toF(A), fb = toF(B), op = pick(['+', '-', '\\times']);
        const nm = op === '+' ? 'sum' : op === '-' ? 'diff' : 'prod';
        const res = op === '+' ? F(fa.n * fb.d + fb.n * fa.d, fa.d * fb.d) : op === '-' ? F(fa.n * fb.d - fb.n * fa.d, fa.d * fb.d) : F(fa.n * fb.n, fa.d * fb.d);
        if (res.n <= 0) return null;
        chk(Math.abs(res.n / res.d - (op === '+' ? fa.n / fa.d + fb.n / fb.d : op === '-' ? fa.n / fa.d - fb.n / fb.d : (fa.n / fa.d) * (fb.n / fb.d))) < 1e-12, nm);
        return { q: r`$${dotTex(A)}${op}${dotTex(B)}$ 를 기약분수로 나타내시오.`,
          a: sol([r`각각 분수로 고칩니다. $${dotTex(A)}=${fracTex(fa)}$, $${dotTex(B)}=${fracTex(fb)}$`, r`$${fracTex(fa)}${op}${fracTex(fb)}=${fracTex(res)}$`], fracTex(res)) };
      },
      () => { // 곱해서 자연수 / 유한소수
        const D = mk(0, 2, 1, 2, 1); if (!D) return null;
        const f = toF(D), forInt = Math.random() < 0.5;
        if (f.d === 1) return null;
        const need = forInt ? f.d : non25(f.d);
        if (need === 1) return null;
        let x = 1; while (forInt ? (x * f.n) % f.d !== 0 : !isFin(x * f.n, f.d)) x++;
        chk(x === need, 'smallest');
        return { q: r`순환소수 $${dotTex(D)}$ 에 자연수 $a$ 를 곱하여 ${forInt ? '자연수' : '유한소수'}가 되게 하려고 합니다. 가장 작은 $a$ 를 구하시오.`,
          a: sol([r`$${dotTex(D)}=${fracTex(f)}$`, forInt ? r`자연수가 되려면 분모 $${f.d}$ 가 약분되어 $1$ 이 되어야 하므로 $a$ 는 $${f.d}$ 의 배수입니다.` : r`유한소수가 되려면 분모의 2, 5 이외의 인수 $${need}$ 가 약분되어야 하므로 $a$ 는 $${need}$ 의 배수입니다.`], need) };
      },
      () => { // x × v = y
        const D = mk(0, 1, 1, 2, 0); if (!D) return null;
        const f = toF(D), s = R(2, 9), x = f.d * s, y = f.n * s;
        if (x > 5000) return null;
        chk(Math.abs(x * (f.n / f.d) - y) < 1e-9, 'xv');
        return { q: r`어떤 자연수 $x$ 에 $${dotTex(D)}$ 를 곱했더니 ${y}이(가) 되었습니다. $x$ 의 값을 구하시오.`,
          a: sol([r`$${dotTex(D)}=${fracTex(f)}$ 이므로 $x\times ${fracTex(f)}=${y}$`, r`$x=${y}\div${fracTex(f)}=${y}\times ${fx(f.d, f.n)}=${x}$`], x) };
      },
      () => { // 잘못 곱한 경우 (0.\dot{a} 대신 0.a)
        const a = R(1, 8), s = R(1, 9), x = 90 * s, wrong = a * x / 10, right = a * x / 9, diff = right - wrong;
        chk(Number.isInteger(diff) && diff === a * s, 'wrongmul');
        return { q: r`어떤 수에 $0.\dot{${a}}$ 를 곱해야 할 것을 잘못하여 $0.${a}$ 를 곱했더니, 그 결과가 바르게 계산한 값보다 ${diff}만큼 작았습니다. 바르게 계산한 값을 구하시오.`,
          a: sol([r`어떤 수를 $x$ 라 하면 $x\times0.\dot{${a}}-x\times0.${a}=${diff}$`, r`$0.\dot{${a}}=\dfrac{${a}}{9}$, $0.${a}=\dfrac{${a}}{10}$ 이므로 $\left(\dfrac{${a}}{9}-\dfrac{${a}}{10}\right)x=\dfrac{${a}}{90}x=${diff}$ → $x=${x}$`, r`바르게 계산한 값은 $${x}\times\dfrac{${a}}{9}=${right}$`], right) };
      }
    ]
  };

  /* ═════════════ 3. 유리수와 순환소수의 관계 ═════════════ */
  /* 수 한 개를 만들어 {tex, f(기약분수)} 로 반환 */
  const mkNum = kind => {
    if (kind === 'int') { const v = R(-5, 6); return { tex: `${v}`, f: F(v), cls: 'int' }; }
    if (kind === 'fin') { const D = { ip: R(0, 3), nr: [R(1, 9), R(0, 9)], rp: [] }; if (D.nr[1] === 0) D.nr[1] = R(1, 9); return { tex: dotTex(D), f: toF(D), cls: 'fin' }; }
    if (kind === 'rep') { const D = mk(0, 1, 1, 2, 2); if (!D) return null; return { tex: dotTex(D), f: toF(D), cls: 'rep' }; }
    const d = pick([3, 4, 5, 6, 7, 8, 9, 12]), n = R(1, 3 * d); if (n % d === 0) return null;
    const g = gcd(n, d); return { tex: fx(n, d), f: F(n, d), cls: isFin(n, d) ? 'fin' : 'rep' };
  };
  const STM = [
    ['모든 순환소수는 유리수이다.', true, '순환소수는 분수로 나타낼 수 있으므로 유리수입니다.'],
    ['유한소수는 모두 유리수이다.', true, '유한소수는 분모가 10 의 거듭제곱인 분수로 나타낼 수 있습니다.'],
    ['정수는 유리수이다.', true, '정수 $a$ 는 $\\dfrac{a}{1}$ 로 나타낼 수 있습니다.'],
    ['$0.\\dot{9}$ 와 $1$ 은 같은 수이다.', true, '$x=0.\\dot{9}$ 라 하면 $9x=9$ 이므로 $x=1$ 입니다.'],
    ['기약분수의 분모의 소인수가 2나 5뿐이면 유한소수로 나타낼 수 있다.', true, '분모를 10 의 거듭제곱 꼴로 고칠 수 있기 때문입니다.'],
    ['$0.\\dot{3}=\\dfrac{1}{3}$ 이다.', true, '$x=0.\\dot{3}$ 이면 $10x-x=3$ 이므로 $x=\\dfrac{1}{3}$ 입니다.'],
    ['순환소수는 유리수가 아니다.', false, '순환소수는 분수로 나타낼 수 있으므로 유리수입니다.'],
    ['유한소수는 분수로 나타낼 수 없다.', false, '유한소수는 분수로 나타낼 수 있는 유리수입니다.'],
    ['분모가 3 의 배수인 기약분수는 유한소수로 나타낼 수 있다.', false, '분모에 소인수 3 이 있으면 유한소수로 나타낼 수 없습니다.'],
    ['$0.\\dot{3}<0.3$ 이다.', false, '$0.\\dot{3}=0.333\\cdots$ 이므로 $0.3$ 보다 큽니다.'],
    ['정수가 아닌 유리수는 모두 유한소수이다.', false, '$\\dfrac{1}{3}$ 처럼 순환소수인 유리수도 있습니다.'],
    ['분모가 7 인 기약분수는 모두 순환소수로 나타내어진다.', true, '분모에 2, 5 이외의 소인수 7 이 있으므로 유한소수가 될 수 없고, 무한소수이면서 순환합니다.']
  ];
  const cmpSym = (a, b) => { const v = a.n * b.d - b.n * a.d; return v > 0 ? '\\gt' : v < 0 ? '\\lt' : '='; };
  const S3 = {
    1: [
      () => { // 분류 개수
        const kinds = shuffle(['int', 'fin', 'rep', 'frac', 'frac', 'rep']).slice(0, 5);
        const items = kinds.map(mkNum); if (items.some(x => !x)) return null;
        if (new Set(items.map(x => x.tex)).size < 5) return null;
        const q = pick([['정수가 아닌 유리수', x => x.f.d !== 1], ['유한소수로 나타낼 수 있는 수', x => x.f.d === 1 || x.cls === 'fin'], ['순환소수(무한소수)로 나타내어지는 수', x => x.cls === 'rep']]);
        const ok = items.filter(x => q[1](x)); if (!ok.length || ok.length === items.length) return null;
        const steps = items.map(x => r`$${x.tex}$ → ${x.f.d === 1 ? '정수' : x.cls === 'fin' ? '유한소수' : '순환소수'}`);
        return { q: r`다음 수 중 ${q[0]}의 개수를 구하시오.<br>${items.map(x => `$${x.tex}$`).join(', ')}`, a: sol(steps, `${ok.length}개`, true) };
      },
      () => { // 옳은 문장의 개수
        const idx = shuffle(STM.map((_, i) => i)).slice(0, 3), sts = idx.map(i => STM[i]);
        const cnt = sts.filter(s => s[1]).length;
        return { q: r`다음 설명 중 옳은 것의 개수를 구하시오.<br>${sts.map((s, i) => `${LET[i]}. ${s[0]}`).join('<br>')}`,
          a: sol(sts.map((s, i) => r`${LET[i]}: ${s[1] ? '옳다' : '틀리다'}. ${s[2]}`), `${cnt}개`, true) };
      },
      () => { // 대소 비교 한 쌍
        const A = mkNum(pick(['rep', 'fin', 'frac'])), B = mkNum(pick(['rep', 'fin', 'frac']));
        if (!A || !B || A.tex === B.tex) return null;
        const sym = cmpSym(A.f, B.f);
        if (A.f.d === 1 || B.f.d === 1) return null;
        return { q: r`두 수의 크기를 비교하여 $\square$ 안에 알맞은 부등호를 쓰시오.<br>$${A.tex}\ \square\ ${B.tex}$`,
          a: sol([r`분수로 고쳐서 비교합니다. $${A.tex}=${fracTex(A.f)}$, $${B.tex}=${fracTex(B.f)}$`, r`통분하면 $${fx(A.f.n * B.f.d, A.f.d * B.f.d)}$ 와 $${fx(B.f.n * A.f.d, A.f.d * B.f.d)}$ 를 비교합니다.`], sym) };
      },
      () => { // 같은 수 확인 (0.\dot{a} 와 분수)
        const a = R(1, 8), D = { ip: 0, nr: [], rp: [a] }, f = toF(D), n2 = pick([f.n, f.n + 1, f.n]), tex = fx(n2, f.d);
        const eq = n2 === f.n; const sym = cmpSym(f, F(n2, f.d));
        return { q: r`$0.\dot{${a}}$ 와 $${tex}$ 의 크기를 비교하여 $\square$ 안에 알맞은 부등호 또는 등호를 쓰시오.`,
          a: sol([r`$0.\dot{${a}}=\dfrac{${a}}{9}=${fracTex(f)}$`, r`$${fracTex(f)}$ 와 $${fracTex(F(n2, f.d))}$ 를 비교합니다.`], sym) };
      }
    ],
    2: [
      () => { // 순환소수와 다른 수의 계산
        const A = mk(0, 1, 1, 2, 1), kind = pick(['fin', 'frac']); const B = mkNum(kind); if (!A || !B || B.f.d === 1) return null;
        const op = pick(['+', '-', '\\times']), fa = toF(A);
        const res = op === '+' ? F(fa.n * B.f.d + B.f.n * fa.d, fa.d * B.f.d) : op === '-' ? F(fa.n * B.f.d - B.f.n * fa.d, fa.d * B.f.d) : F(fa.n * B.f.n, fa.d * B.f.d);
        if (res.n <= 0) return null;
        return { q: r`$${dotTex(A)}${op}${B.tex}$ 를 기약분수로 나타내시오.`,
          a: sol([r`순환소수를 분수로 고칩니다. $${dotTex(A)}=${fracTex(fa)}$` + (B.cls === 'fin' && kind === 'fin' ? r`, $${B.tex}=${fracTex(B.f)}$` : ''), r`$${fracTex(fa)}${op}${fracTex(B.f)}=${fracTex(res)}$`], fracTex(res)) };
      },
      () => { // 세 수의 크기 순서
        const kinds = shuffle(['rep', 'fin', 'frac']);
        const items = kinds.map(mkNum); if (items.some(x => !x || x.f.d === 1)) return null;
        const v = items.map(x => x.f.n / x.f.d); if (new Set(v.map(x => x.toFixed(9))).size < 3) return null;
        const ord = items.slice().sort((a, b) => a.f.n * b.f.d - b.f.n * a.f.d);
        return { q: r`다음 세 수를 작은 것부터 차례로 쓰시오.<br>$${items.map(x => x.tex).join(',\\ ')}$`,
          a: sol([r`모두 분수로 고칩니다. ${items.map(x => `$${x.tex}=${fracTex(x.f)}$`).join(', ')}`, r`통분하여 크기를 비교합니다.`], ord.map(x => x.tex).join('\\lt ')) };
      },
      () => { // 유한소수가 되는 분수 개수 (분자 변동)
        const q = pick([3, 7, 9]), N = pick([2, 4, 5, 8, 10]) * q, M = R(30, 100);
        let c = 0; for (let x = 1; x <= M; x++) if (isFin(x, N)) c++;
        return { q: r`분수 $\dfrac{x}{${N}}$ 에서 $x$ 가 $${M}$ 이하의 자연수일 때, 이 분수가 유한소수가 되는 경우의 수를 구하시오.`,
          a: sol([r`$${N}=${factTex(N)}$ 이므로 $x$ 가 $${q}$ 의 배수이어야 합니다.`, r`$${M}$ 이하의 $${q}$ 의 배수는 ${c}개입니다.`], `${c}개`, true) };
      },
      () => { // 두 순환소수의 곱 / 몫 값 → 분수
        const a = R(1, 8), b = R(1, 8);
        const fa = F(a, 9), fb = F(b, 9), res = F(fa.n * fb.d, fa.d * fb.n);
        return { q: r`$0.\dot{${a}}\div0.\dot{${b}}$ 의 값을 기약분수로 나타내시오.`,
          a: sol([r`$0.\dot{${a}}=\dfrac{${a}}{9},\ 0.\dot{${b}}=\dfrac{${b}}{9}$`, r`$\dfrac{${a}}{9}\div\dfrac{${b}}{9}=\dfrac{${a}}{${b}}=${fracTex(res)}$`], fracTex(res)) };
      }
    ],
    3: [
      () => { // 합·차를 순환소수로 다시 나타내기
        const A = mk(0, 1, 1, 2, 0), B = mk(0, 1, 1, 1, 0); if (!A || !B) return null;
        const fa = toF(A), fb = toF(B), op = pick(['+', '-']);
        const res = op === '+' ? F(fa.n * fb.d + fb.n * fa.d, fa.d * fb.d) : F(fa.n * fb.d - fb.n * fa.d, fa.d * fb.d);
        if (res.n <= 0 || res.n / res.d >= 3) return null;
        const D = dig(res.n, res.d);
        chk(same(dig(toF(D).n, toF(D).d), D), 'roundtrip');
        return { q: r`$${dotTex(A)}${op}${dotTex(B)}$ 의 값을 소수로 나타내시오. (순환소수이면 점을 찍어 나타내시오.)`,
          a: sol([r`분수로 고칩니다. $${dotTex(A)}=${fracTex(fa)}$, $${dotTex(B)}=${fracTex(fb)}$`, r`$${fracTex(fa)}${op}${fracTex(fb)}=${fracTex(res)}$`, r`$${fracTex(res)}$ 를 소수로 나타내면 $${dotTex(D)}$`], dotTex(D)) };
      },
      () => { // 유한소수가 되게 하는 가장 작은 두 자리 / 자연수
        const D = mk(0, 1, 1, 2, 0); if (!D) return null;
        const f = toF(D); if (non25(f.d) === 1) return null;
        const need = non25(f.d); let x = need; while (x < 10) x += need;
        return { q: r`순환소수 $${dotTex(D)}$ 에 자연수 $a$ 를 곱하면 유한소수가 된다고 합니다. $a$ 가 될 수 있는 가장 작은 두 자리 자연수를 구하시오.`,
          a: sol([r`$${dotTex(D)}=${fracTex(f)}$ 이고, 분모의 2, 5 이외의 인수는 $${need}$ 입니다.`, r`$a$ 는 $${need}$ 의 배수이어야 하므로 두 자리 자연수 중 가장 작은 것은 $${x}$ 입니다.`], x) };
      },
      () => { // 어떤 수 구하기
        const D = mk(0, 1, 1, 2, 0); if (!D) return null;
        const f = toF(D), s = R(2, 8), x = f.d * s, y = f.n * s;
        if (x > 3000) return null;
        return { q: r`어떤 수에 $${dotTex(D)}$ 를 곱했더니 ${y}이(가) 되었습니다. 어떤 수를 구하시오.`,
          a: sol([r`$${dotTex(D)}=${fracTex(f)}$ 이므로 $\square\times ${fracTex(f)}=${y}$`, r`$\square=${y}\times ${fx(f.d, f.n)}=${x}$`], x) };
      },
      () => { // 잘못 계산 (순환소수 → 유한소수로 착각)
        const a = R(1, 8), s = R(1, 9), x = 90 * s, diff = a * s, right = a * x / 9;
        chk(right - a * x / 10 === diff, 'wrong2');
        return { q: r`어떤 수 $x$ 에 $0.\dot{${a}}$ 를 곱해야 하는데 $0.${a}$ 로 잘못 곱했더니 ${diff}만큼 작아졌습니다. 바르게 계산한 값을 구하시오.`,
          a: sol([r`$x\times\dfrac{${a}}{9}-x\times\dfrac{${a}}{10}=\dfrac{${a}}{90}x=${diff}$ 이므로 $x=${x}$`, r`바르게 계산한 값은 $${x}\times\dfrac{${a}}{9}=${right}$`], right) };
      }
    ]
  };

  Object.assign(window.GEN, { rep: [S0, S1, S2, S3] });
})();

  

/* 중2 문제 생성기 · 식의 계산 */
(function () {
  const { r, R, pick, nz, abs, gcd, F, fadd, fmul, ftex, sol } = window.H;

  /* ───────── 두 문자 다항식 도구 (키: "x지수,y지수" → 분수 계수) ───────── */
  const fN = c => (typeof c === 'number' ? F(c) : c);
  const P = list => {
    const m = {};
    list.forEach(([c, i, j]) => addT(m, fN(c), i || 0, j || 0));
    return m;
  };
  function addT(m, c, i, j) {
    const k = i + ',' + j;
    const v = m[k] ? fadd(m[k], c) : c;
    if (v.n === 0) delete m[k]; else m[k] = v;
  }
  const pAdd = (A, B, s = 1) => {
    const m = {};
    for (const k in A) { const [i, j] = k.split(',').map(Number); addT(m, A[k], i, j); }
    for (const k in B) { const [i, j] = k.split(',').map(Number); addT(m, fmul(B[k], F(s)), i, j); }
    return m;
  };
  const pMul = (A, B) => {
    const m = {};
    for (const a in A) for (const b in B) {
      const [i1, j1] = a.split(',').map(Number), [i2, j2] = b.split(',').map(Number);
      addT(m, fmul(A[a], B[b]), i1 + i2, j1 + j2);
    }
    return m;
  };
  const pScale = (A, c) => pMul(A, P([[c, 0, 0]]));
  const pPow = (A, n) => { let o = P([[1, 0, 0]]); for (let k = 0; k < n; k++) o = pMul(o, A); return o; };
  const terms = A => Object.keys(A).map(k => { const [i, j] = k.split(',').map(Number); return { c: A[k], i, j }; })
    .sort((a, b) => (b.i + b.j) - (a.i + a.j) || b.i - a.i);
  const pEval = (A, x, y) => terms(A).reduce((s, t) => s + (t.c.n / t.c.d) * Math.pow(x, t.i) * Math.pow(y, t.j), 0);
  /* 단항식 B 로 나누기 (지수가 음수가 되면 재시도) */
  const pDiv = (A, B) => {
    const tb = terms(B);
    if (tb.length !== 1) throw new Error('div: not mono');
    const b = tb[0];
    return terms(A).reduce((m, t) => {
      if (t.i < b.i || t.j < b.j) throw new Error('div: negative exponent');
      addT(m, fmul(t.c, F(b.c.d, b.c.n)), t.i - b.i, t.j - b.j);
      return m;
    }, {});
  };
  const near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
  const must = (c, msg) => { if (!c) throw new Error(msg || 'self-check'); };

  const vpart = (i, j, vx, vy) => (i ? (i === 1 ? vx : `${vx}^{${i}}`) : '') + (j ? (j === 1 ? vy : `${vy}^{${j}}`) : '');
  const ptex = (A, vx = 'x', vy = 'y') => {
    const ts = terms(A);
    if (!ts.length) return '0';
    let s = '';
    ts.forEach((t, k) => {
      const neg = t.c.n < 0, a = F(abs(t.c.n), t.c.d), v = vpart(t.i, t.j, vx, vy);
      const body = v === '' ? ftex(a) : ((a.n === 1 && a.d === 1) ? v : ftex(a) + v);
      s += (neg ? '-' : (k ? '+' : '')) + body;
    });
    return s;
  };
  /* 분모를 통분해 하나의 분수로 */
  const ptexFrac = (A, vx = 'x', vy = 'y') => {
    const ts = terms(A);
    if (!ts.length) return '0';
    let D = 1;
    ts.forEach(t => { D = D * t.c.d / gcd(D, t.c.d); });
    const ints = ts.map(t => t.c.n * (D / t.c.d));
    let g = D;
    ints.forEach(n => { g = gcd(g, n); });
    D /= g;
    const num = {};
    ts.forEach((t, k) => addT(num, F(ints[k] / g), t.i, t.j));
    return D === 1 ? ptex(num, vx, vy) : `\\frac{${ptex(num, vx, vy)}}{${D}}`;
  };
  const isMono = A => terms(A).length === 1;
  /* 곱셈에서 쓰는 인수: 양의 단항식은 그대로, 나머지는 괄호 */
  const pf = (A, vx, vy) => (isMono(A) && terms(A)[0].c.n > 0 ? ptex(A, vx, vy) : `(${ptex(A, vx, vy)})`);
  const mono = (c, i, j) => P([[c, i, j]]);
  const rc = (k = 5) => nz(-k, k);
  const rmono = (ck = 5, imax = 3, jmax = 3, imin = 1, jmin = 1) => mono(rc(ck), R(imin, imax), R(jmin, jmax));
  /* 일변수/이변수 무작위 다항식 */
  const rlin = (ck = 5) => P([[rc(ck), 1, 0], [R(-ck, ck), 0, 0]]);
  const rlin2 = (ck = 5) => P([[rc(ck), 1, 0], [rc(ck), 0, 1]]);
  const rquad = (ck = 4) => P([[rc(ck), 2, 0], [R(-ck, ck), 1, 0], [R(-ck, ck), 0, 0]]);
  /* 수 대입 시 보여줄 문자열 */
  const par = n => (n < 0 ? `(${n})` : `${n}`);
  const pw = (v, p) => (p === 1 ? v : `${v}^{${p}}`);
  const fpar = f => (f.n < 0 ? `\\left(${ftex(f)}\\right)` : ftex(f));
  const fval = A_ => A_; // placeholder (가독성용)
  const fEval = (A, x, y) => terms(A).reduce((s, t) => {
    let v = t.c;
    for (let k = 0; k < t.i; k++) v = fmul(v, x);
    for (let k = 0; k < t.j; k++) v = fmul(v, y);
    return fadd(s, v);
  }, F(0));

  const VARS = ['a', 'b', 'x', 'y'];

  /* ═════════ 0. 지수법칙 ═════════ */
  const S0 = {
    1: [
      () => {
        const v = pick(VARS), m = R(2, 9), n = R(2, 9);
        return { q: r`$${pw(v, m)}\times ${pw(v, n)}$ 을 간단히 하시오.`,
          a: sol([r`밑이 같은 거듭제곱의 곱셈은 지수끼리 더해요. $${pw(v, m)}\times ${pw(v, n)}=${v}^{${m}+${n}}$`], pw(v, m + n)) };
      },
      () => {
        const v = pick(VARS), m = R(2, 7), n = R(2, 7);
        return { q: r`$(${pw(v, m)})^{${n}}$ 을 간단히 하시오.`,
          a: sol([r`거듭제곱의 거듭제곱은 지수끼리 곱해요. $(${pw(v, m)})^{${n}}=${v}^{${m}\times ${n}}$`], pw(v, m * n)) };
      },
      () => {
        const v = pick(VARS), m = R(2, 9), n = R(2, 9);
        const ans = m > n ? pw(v, m - n) : m === n ? '1' : `\\frac{1}{${pw(v, n - m)}}`;
        const st = m > n ? r`지수끼리 빼요. $${pw(v, m)}\div ${pw(v, n)}=${v}^{${m}-${n}}$`
          : m === n ? r`밑과 지수가 모두 같으므로 몫은 $1$ 이에요.`
            : r`나누는 쪽의 지수가 더 크면 분수로 나타내요. $${pw(v, m)}\div ${pw(v, n)}=\dfrac{1}{${v}^{${n}-${m}}}$`;
        return { q: r`$${pw(v, m)}\div ${pw(v, n)}$ 을 간단히 하시오.`, a: sol([st], ans) };
      },
      () => {
        const n = R(2, 6);
        if (Math.random() < 0.5)
          return { q: r`$(xy)^{${n}}$ 을 간단히 하시오.`, a: sol([r`곱의 거듭제곱은 각각 거듭제곱해요. $(xy)^{${n}}=x^{${n}}y^{${n}}$`], `x^{${n}}y^{${n}}`) };
        return { q: r`$\left(\dfrac{x}{y}\right)^{${n}}$ 을 간단히 하시오.`, a: sol([r`분수의 거듭제곱은 분자, 분모를 각각 거듭제곱해요.`], `\\frac{x^{${n}}}{y^{${n}}}`) };
      },
      () => {
        const v = pick(VARS), m = R(2, 6), n = R(2, 6), t = m + n;
        if (Math.random() < 0.5)
          return { q: r`$${pw(v, m)}\times ${v}^{\square}=${pw(v, t)}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
            a: sol([r`$${m}+\square=${t}$ 이므로 $\square=${t}-${m}=${n}$`], `${n}`) };
        return { q: r`$(${v}^{\square})^{${m}}=${pw(v, m * n)}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`$\square\times ${m}=${m * n}$ 이므로 $\square=${n}$`], `${n}`) };
      }
    ],
    2: [
      () => {
        const v = pick(VARS), a = R(2, 6), b = R(2, 4), c = R(2, 4), d = R(1, a + b * c - 1), e = a + b * c - d;
        return { q: r`$${pw(v, a)}\times (${pw(v, b)})^{${c}}\div ${pw(v, d)}$ 을 간단히 하시오.`,
          a: sol([r`$(${pw(v, b)})^{${c}}=${pw(v, b * c)}$`, r`$${v}^{${a}+${b * c}-${d}}=${pw(v, e)}$`], pw(v, e)) };
      },
      () => {
        const a = R(1, 5), b = R(1, 5), c = R(2, 5);
        return { q: r`$(x^{${a}}y^{${b}})^{${c}}$ 을 간단히 하시오.`,
          a: sol([r`각 문자의 지수에 $${c}$ 를 곱해요. $x^{${a}\times ${c}}y^{${b}\times ${c}}$`], `${pw('x', a * c)}${pw('y', b * c)}`) };
      },
      () => {
        const a = R(1, 5), b = R(1, 5), c = R(2, 5);
        return { q: r`$\left(\dfrac{x^{${a}}}{y^{${b}}}\right)^{${c}}$ 을 간단히 하시오.`,
          a: sol([r`분자와 분모를 각각 $${c}$ 제곱해요.`], `\\frac{${pw('x', a * c)}}{${pw('y', b * c)}}`) };
      },
      () => {
        const base = pick([2, 3, 5]), a = R(2, 9), b = R(2, 9);
        if (Math.random() < 0.5)
          return { q: r`$${base}^{${a}}\times ${base}^{${b}}=${base}^{x}$ 일 때, $x$ 의 값을 구하시오.`, a: sol([r`지수끼리 더해요. $x=${a}+${b}$`], `${a + b}`) };
        return { q: r`$(${base}^{${a}})^{${b % 4 + 2}}=${base}^{x}$ 일 때, $x$ 의 값을 구하시오.`, a: sol([r`지수끼리 곱해요. $x=${a}\times ${b % 4 + 2}$`], `${a * (b % 4 + 2)}`) };
      },
      () => {
        const base = pick([2, 3, 5]), k = R(1, 5);
        return { q: r`$${base}^{x+${k}}=${base}^{x}\times \square$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`$${base}^{x+${k}}=${base}^{x}\times ${base}^{${k}}$ 이므로 $\square=${base}^{${k}}=${base ** k}$`], `${base ** k}`) };
      },
      () => {
        const p = pick([[4, 2], [8, 3], [16, 4], [32, 5]]), n = R(2, 7);
        return { q: r`$${p[0]}^{${n}}$ 을 $2$ 의 거듭제곱으로 나타내시오.`,
          a: sol([r`$${p[0]}=2^{${p[1]}}$ 이므로 $${p[0]}^{${n}}=(2^{${p[1]}})^{${n}}=2^{${p[1]}\times ${n}}$`], `2^{${p[1] * n}}`) };
      }
    ],
    3: [
      () => {
        const base = pick([2, 3, 5]), A = R(1, 3) === 1 ? 'a' : 'A';
        const kind = pick(['k', 'sq', 'cube', 'dbl']);
        const k = R(1, 4);
        if (kind === 'k')
          return { q: r`$${base}^{x}=${A}$ 일 때, $${base}^{x+${k}}$ 을 $${A}$ 를 사용하여 나타내시오.`,
            a: sol([r`$${base}^{x+${k}}=${base}^{x}\times ${base}^{${k}}=${A}\times ${base ** k}$`], `${base ** k}${A}`) };
        if (kind === 'sq')
          return { q: r`$${base}^{x}=${A}$ 일 때, $${base ** 2}^{x}$ 을 $${A}$ 를 사용하여 나타내시오.`,
            a: sol([r`$${base ** 2}^{x}=(${base}^{2})^{x}=(${base}^{x})^{2}=${A}^{2}$`], `${A}^{2}`) };
        if (kind === 'cube')
          return { q: r`$${base}^{x}=${A}$ 일 때, $${base ** 3}^{x}$ 을 $${A}$ 를 사용하여 나타내시오.`,
            a: sol([r`$${base ** 3}^{x}=(${base}^{3})^{x}=(${base}^{x})^{3}=${A}^{3}$`], `${A}^{3}`) };
        return { q: r`$${base}^{x}=${A}$ 일 때, $${base}^{2x+${k}}$ 을 $${A}$ 를 사용하여 나타내시오.`,
          a: sol([r`$${base}^{2x+${k}}=(${base}^{x})^{2}\times ${base}^{${k}}=${A}^{2}\times ${base ** k}$`], `${base ** k}${A}^{2}`) };
      },
      () => {
        const base = pick([[2, 2], [2, 4], [3, 3], [3, 9], [5, 5]]), n = R(2, 9);
        const k = Math.round(Math.log(base[1]) / Math.log(base[0]));
        return { q: r`$${Array(base[1]).fill(`${base[0]}^{${n}}`).join('+')}=${base[0]}^{x}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`$${base[0]}^{${n}}$ 이 ${base[1]}번 더해졌으므로 $${base[1]}\times ${base[0]}^{${n}}$`, r`$${base[1]}=${base[0]}^{${k}}$ 이므로 $${base[0]}^{${k}}\times ${base[0]}^{${n}}=${base[0]}^{${n + k}}$`], `${n + k}`) };
      },
      () => {
        const form = pick([0, 1, 2]), a = R(2, 12), b = R(a + 1, a + 7);
        let pTwo, str;
        if (form === 0) { pTwo = a; str = `2^{${a}}\\times 5^{${b}}`; }
        else if (form === 1) { pTwo = 2 * a; str = `4^{${a}}\\times 5^{${b}}`; }
        else { pTwo = 3 * Math.min(a, 5); str = `8^{${Math.min(a, 5)}}\\times 5^{${b}}`; }
        const val = (2n ** BigInt(pTwo)) * (5n ** BigInt(b));
        const digits = String(val).length;
        const k = Math.min(pTwo, b);
        const rest = pTwo >= b ? 2n ** BigInt(pTwo - b) : 5n ** BigInt(b - pTwo);
        const restTex = pTwo >= b ? (pTwo - b === 0 ? '1' : `2^{${pTwo - b}}`) : `5^{${b - pTwo}}`;
        must(String(rest * (10n ** BigInt(k))).length === digits, 'digits mismatch');
        const st = [];
        if (form === 1) st.push(r`$4^{${a}}=(2^{2})^{${a}}=2^{${2 * a}}$`);
        if (form === 2) st.push(r`$8^{${Math.min(a, 5)}}=(2^{3})^{${Math.min(a, 5)}}=2^{${pTwo}}$`);
        st.push(r`$2^{${pTwo}}\times 5^{${b}}=${restTex}\times (2\times 5)^{${k}}=${rest}\times 10^{${k}}$`);
        st.push(r`$${rest}$ 는 ${String(rest).length}자리 수이고 뒤에 $0$ 이 ${k}개 붙으므로 ${String(rest).length}+${k}=${digits}`);
        return { q: r`$${str}$ 은 몇 자리의 자연수인지 구하시오.`, a: sol(st, `${digits}\\text{자리}`) };
      },
      () => {
        const v = pick(VARS), a = R(2, 6), c = R(2, 5), d = R(1, 4), t = R(8, 20), x = t - a + d;
        return { q: r`$${pw(v, a)}\times ${v}^{\square}\div ${pw(v, d)}=${pw(v, t)}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`$${a}+\square-${d}=${t}$ 이므로 $\square=${t}-${a}+${d}=${x}$`], `${x}`) };
      },
      () => {
        const p = R(2, 5), n = R(2, 4), a = R(2, 4), b = R(1, 4);
        return { q: r`$(x^{\square}y^{${b}})^{${n}}=x^{${p * n}}y^{${b * n}}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`$\square\times ${n}=${p * n}$ 이므로 $\square=${p}$`], `${p}`) };
      }
    ]
  };

  /* ═════════ 1. 단항식의 곱셈과 나눗셈 ═════════ */
  const powSteps = (A, n) => {
    const t = terms(A)[0];
    const cs = `${t.c.d === 1 ? par(t.c.n) : `\\left(${ftex(t.c)}\\right)`}^{${n}}`;
    return r`$(${ptex(A)})^{${n}}=${cs}${vpart(t.i * n, t.j * n, 'x', 'y') ? '\\cdot ' + vpart(t.i * n, t.j * n, 'x', 'y') : ''}=${ptex(pPow(A, n))}$`;
  };
  const S1 = {
    1: [
      () => {
        const A = rmono(4, 3, 2), B = rmono(4, 3, 2), C = pMul(A, B);
        return { q: r`$${ptex(A)}\times ${pf(B)}$ 을 계산하시오.`,
          a: sol([r`계수끼리, 문자끼리 곱해요. 지수는 더해요.`, r`$${ptex(A)}\times ${pf(B)}=${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const n = R(2, 3), A = rmono(3, 2, 2), C = pPow(A, n);
        return { q: r`$(${ptex(A)})^{${n}}$ 을 계산하시오.`, a: sol([powSteps(A, n)], ptex(C)) };
      },
      () => {
        const B = rmono(5, 2, 2), C = rmono(5, 2, 2, 0, 0);
        must(terms(C)[0].i + terms(C)[0].j >= 1);
        const A = pMul(B, C), R2 = pDiv(A, B);
        must(ptex(R2) === ptex(C));
        return { q: r`$${ptex(A)}\div ${pf(B)}$ 을 계산하시오.`,
          a: sol([r`나눗셈은 계수끼리, 문자끼리 나눠요. 지수는 빼요.`, r`$${ptex(A)}\div ${pf(B)}=${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const B = rmono(4, 2, 2), C = rmono(4, 2, 2), A = pMul(B, C);
        return { q: r`$\square\times ${pf(B)}=${ptex(A)}$ 일 때, $\square$ 안에 알맞은 식을 구하시오.`,
          a: sol([r`$\square=${ptex(A)}\div ${pf(B)}$`, r`$\square=${ptex(C)}$`], ptex(C)) };
      }
    ],
    2: [
      () => {
        const A = rmono(3, 2, 2), n = R(2, 3), B = rmono(4, 2, 2, 1, 1), C = rmono(3, 3, 3);
        const D = pMul(pDiv(pPow(A, n), B), C);
        return { q: r`$(${ptex(A)})^{${n}}\div ${pf(B)}\times ${pf(C)}$ 을 계산하시오.`,
          a: sol([powSteps(A, n), r`앞에서부터 차례로 계산해요. $${ptex(pPow(A, n))}\div ${pf(B)}=${ptex(pDiv(pPow(A, n), B))}$`, r`$${ptex(pDiv(pPow(A, n), B))}\times ${pf(C)}=${ptex(D)}$`], ptex(D)) };
      },
      () => {
        const A = pMul(rmono(6, 2, 2), mono(1, 1, 1)), B = rmono(4, 2, 2), C = rmono(4, 2, 2, 1, 1);
        const E = pDiv(A, B), D = pMul(E, C);
        return { q: r`$${ptex(A)}\div ${pf(B)}\times ${pf(C)}$ 을 계산하시오.`,
          a: sol([r`$${ptex(A)}\div ${pf(B)}=${ptex(E)}$`, r`$${ptex(E)}\times ${pf(C)}=${ptex(D)}$`], ptex(D)) };
      },
      () => {
        const A = mono(F(R(1, 4), pick([2, 3, 4, 5])), 1, 1), n = 2, B = rmono(3, 1, 1, 1, 1);
        const D = pMul(pPow(A, n), B);
        return { q: r`$\left(${ptex(A)}\right)^{${n}}\times ${pf(B)}$ 을 계산하시오.`,
          a: sol([r`분수 계수도 제곱해요. $\left(${ptex(A)}\right)^{${n}}=${ptex(pPow(A, n))}$`, r`$${ptex(pPow(A, n))}\times ${pf(B)}=${ptex(D)}$`], ptex(D)) };
      },
      () => {
        const A = rmono(5, 3, 2, 1, 1), B = rmono(4, 3, 2, 1, 1);
        const kind = pick([0, 1]);
        if (kind === 0) {
          const D = pMul(A, B);
          return { q: r`가로의 길이가 $${ptex(A)}$, 세로의 길이가 $${ptex(B)}$ 인 직사각형의 넓이를 구하시오. (단, $${ptex(A)}\gt 0,\ ${ptex(B)}\gt 0$ 으로 생각합니다.)`.replace(/\(단[^)]*\)/, '').trim(),
            a: sol([r`(직사각형의 넓이) $=$ (가로) $\times$ (세로)`, r`$${pf(A)}\times ${pf(B)}=${ptex(D)}$`], ptex(D)) };
        }
        const S = pMul(A, B);
        return { q: r`넓이가 $${ptex(S)}$ 이고 가로의 길이가 $${ptex(A)}$ 인 직사각형의 세로의 길이를 구하시오.`,
          a: sol([r`(세로) $=$ (넓이) $\div$ (가로)`, r`$${ptex(S)}\div ${pf(A)}=${ptex(B)}$`], ptex(B)) };
      }
    ],
    3: [
      () => {
        const A = rmono(3, 2, 2), n = 2, B = rmono(2, 1, 1), m = 3;
        const num = pMul(pPow(A, n), mono(1, 1, 1));
        const Cc = rmono(4, 2, 2);
        const left = pDiv(pPow(A, n), pPow(B, m));
        const D = pMul(left, Cc);
        return { q: r`$(${ptex(A)})^{${n}}\div (${ptex(B)})^{${m}}\times ${pf(Cc)}$ 을 계산하시오.`,
          a: sol([r`$(${ptex(A)})^{${n}}=${ptex(pPow(A, n))},\ (${ptex(B)})^{${m}}=${ptex(pPow(B, m))}$`, r`$${ptex(pPow(A, n))}\div ${pf(pPow(B, m))}=${ptex(left)}$`, r`$${ptex(left)}\times ${pf(Cc)}=${ptex(D)}$`], ptex(D)) };
      },
      () => {
        const A = rmono(4, 3, 3, 1, 1), X = rmono(3, 2, 2), B = rmono(3, 2, 2);
        /* A ÷ □ × B = C  →  □ = A × B ÷ C */
        const C = pMul(pMul(A, B), pDiv(mono(1, 0, 0), X));
        const Cc = pDiv(pMul(A, B), X);
        const back = pMul(pDiv(A, X), B);
        must(ptex(back) === ptex(Cc), 'back');
        return { q: r`$${ptex(A)}\div \square\times ${pf(B)}=${ptex(Cc)}$ 일 때, $\square$ 안에 알맞은 식을 구하시오.`,
          a: sol([r`$\square=${ptex(A)}\times ${pf(B)}\div ${pf(Cc)}$`, r`$${ptex(pMul(A, B))}\div ${pf(Cc)}=${ptex(X)}$`], ptex(X)) };
      },
      () => {
        const c = rc(3), p = R(1, 4), b = R(1, 3), n = pick([2, 3]);
        const A = mono(c, p, b), res = pPow(A, n);
        return { q: r`$(${c === 1 ? '' : c === -1 ? '-' : c}x^{\square}y^{${b}})^{${n}}=${ptex(res)}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
          a: sol([r`$x$ 의 지수를 보면 $\square\times ${n}=${p * n}$`, r`$\square=${p}$`], `${p}`) };
      },
      () => {
        const A = rmono(5, 3, 2, 1, 1), B = rmono(5, 3, 2, 1, 1);
        const ab = terms(A)[0], bb = terms(B)[0];
        const S = pMul(pMul(A, B), mono(F(1, 2), 0, 0));
        if (Math.random() < 0.5)
          return { q: r`밑변의 길이가 $${ptex(mono(abs(ab.c.n), ab.i, ab.j))}$, 높이가 $${ptex(mono(abs(bb.c.n), bb.i, bb.j))}$ 인 삼각형의 넓이를 구하시오.`,
            a: sol([r`(삼각형의 넓이) $=\dfrac{1}{2}\times$ (밑변) $\times$ (높이)`, r`$\dfrac{1}{2}\times ${ptex(mono(abs(ab.c.n), ab.i, ab.j))}\times ${ptex(mono(abs(bb.c.n), bb.i, bb.j))}=${ptex(mono(F(abs(ab.c.n * bb.c.n), 2), ab.i + bb.i, ab.j + bb.j))}$`], ptex(mono(F(abs(ab.c.n * bb.c.n), 2), ab.i + bb.i, ab.j + bb.j))) };
        const Aa = mono(abs(ab.c.n), ab.i, ab.j), Sa = mono(F(abs(ab.c.n * bb.c.n), 2), ab.i + bb.i, ab.j + bb.j);
        const h = mono(abs(bb.c.n), bb.i, bb.j);
        must(ptex(pDiv(pScale(Sa, 2), Aa)) === ptex(h));
        return { q: r`넓이가 $${ptex(Sa)}$ 이고 밑변의 길이가 $${ptex(Aa)}$ 인 삼각형의 높이를 구하시오.`,
          a: sol([r`(높이) $=2\times$ (넓이) $\div$ (밑변)`, r`$2\times ${pf(Sa)}\div ${pf(Aa)}=${ptex(pScale(Sa, 2))}\div ${pf(Aa)}=${ptex(h)}$`], ptex(h)) };
      }
    ]
  };

  /* ═════════ 2. 다항식의 덧셈과 뺄셈 ═════════ */
  const S2 = {
    1: [
      () => {
        const A = rlin(6), B = rlin(6), s = pick([1, -1]);
        const C = pAdd(A, B, s);
        return { q: r`$(${ptex(A)})${s > 0 ? '+' : '-'}(${ptex(B)})$ 을 계산하시오.`,
          a: sol([s > 0 ? r`괄호 앞이 $+$ 이면 부호를 그대로 풀어요.` : r`괄호 앞이 $-$ 이면 괄호 안의 부호를 모두 바꿔서 풀어요.`, r`동류항끼리 모아서 계산하면 $${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const A = rlin2(5), B = rlin2(5), s = pick([1, -1]);
        const C = pAdd(A, B, s);
        return { q: r`$(${ptex(A)})${s > 0 ? '+' : '-'}(${ptex(B)})$ 을 계산하시오.`,
          a: sol([r`$x$ 가 있는 항끼리, $y$ 가 있는 항끼리 계산해요.`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const A = rlin(5), B = rlin(5), C = pAdd(A, B, -1);
        return { q: r`$${ptex(A)}-(${ptex(B)})$ 을 계산하시오.`,
          a: sol([r`$-$ 괄호는 안의 부호를 바꿔 풀어요.`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const A = rlin(5), B = rlin(5), s = pick([1, -1]);
        return { q: r`$A=${ptex(A)},\ B=${ptex(B)}$ 일 때, $A${s > 0 ? '+' : '-'}B$ 를 구하시오.`,
          a: sol([r`$A${s > 0 ? '+' : '-'}B=(${ptex(A)})${s > 0 ? '+' : '-'}(${ptex(B)})$`], ptex(pAdd(A, B, s))) };
      }
    ],
    2: [
      () => {
        const A = rquad(5), B = rquad(5), s = pick([1, -1]), C = pAdd(A, B, s);
        return { q: r`$(${ptex(A)})${s > 0 ? '+' : '-'}(${ptex(B)})$ 을 계산하시오.`,
          a: sol([s > 0 ? r`괄호를 그대로 풀고 동류항끼리 계산해요.` : r`$-$ 괄호는 부호를 모두 바꿔 풀고 동류항끼리 계산해요.`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const A = rquad(4), B = rquad(4), p = R(2, 4), q = R(2, 4), s = pick([1, -1]);
        const C = pAdd(pScale(A, p), pScale(B, q), s);
        return { q: r`$A=${ptex(A)},\ B=${ptex(B)}$ 일 때, $${p}A${s > 0 ? '+' : '-'}${q}B$ 를 구하시오.`,
          a: sol([r`$${p}A=${ptex(pScale(A, p))}$, $${q}B=${ptex(pScale(B, q))}$`, r`$${p}A${s > 0 ? '+' : '-'}${q}B=${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const A = rquad(4), B = rquad(4), p = R(2, 4), q = R(2, 4);
        const C = pAdd(pScale(A, p), pScale(B, q), -1);
        return { q: r`$${p}(${ptex(A)})-${q}(${ptex(B)})$ 을 계산하시오.`,
          a: sol([r`분배법칙으로 괄호를 풀어요. $${ptex(pScale(A, p))}-(${ptex(pScale(B, q))})$`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const a = R(1, 4), b = pick([2, 3, 4, 5]), c = R(1, 4), d = pick([2, 3, 4, 6]);
        const A = P([[F(1, b), 1, 0], [F(a, b), 0, 0]]), B = P([[F(c, d), 1, 0], [F(R(1, 4), d), 0, 0]]);
        const bt = terms(B), bc = F(c, d);
        const e = R(1, 4);
        const Bn = P([[bc, 1, 0], [F(e, d), 0, 0]]);
        const s = pick([1, -1]);
        const C = pAdd(A, Bn, s);
        return { q: r`$\dfrac{x+${a}}{${b}}${s > 0 ? '+' : '-'}\dfrac{${c}x+${e}}{${d}}$ 을 계산하시오.`,
          a: sol([r`분모 $${b}$ 와 $${d}$ 의 최소공배수로 통분해요.`, r`계산하면 $${ptexFrac(C)}$`], ptexFrac(C)) };
      }
    ],
    3: [
      () => {
        const a = rc(4), b = rc(4), c = rc(4), d = rc(4), e = R(-5, 5);
        const inner = P([[d, 1, 0], [-e, 0, 0]]);
        const mid = pAdd(P([[c, 2, 0]]), inner, -1);
        const out = pAdd(P([[a, 2, 0]]), pAdd(P([[b, 1, 0]]), mid, -1), -1);
        const num = x => a * x * x - (b * x - (c * x * x - (d * x - e)));
        must([-2, 1, 3].every(x => near(num(x), pEval(out, x, 0))), 'nested');
        return { q: r`$${expr1([[a, 'x^2']])}-\left[${expr1([[b, 'x']])}-\left\{${expr1([[c, 'x^2']])}-(${ptex(inner)})\right\}\right]$ 을 계산하시오.`,
          a: sol([r`안쪽 괄호부터 풀어요. $(${ptex(inner)})$ 앞이 $-$ 이므로 부호를 바꿔요.`, r`$\{\ \}$ 안: $${ptex(mid)}$`, r`$[\ ]$ 안: $${ptex(pAdd(P([[b, 1, 0]]), mid, -1))}$`, r`전체: $${ptex(out)}$`], ptex(out)) };
      },
      () => {
        const B = rquad(4), C = rquad(5);
        const X = pAdd(C, B, -1);
        if (Math.random() < 0.5)
          return { q: r`어떤 식에 $${ptex(B)}$ 를 더했더니 $${ptex(C)}$ 가 되었다. 어떤 식을 구하시오.`,
            a: sol([r`(어떤 식) $+(${ptex(B)})=${ptex(C)}$ 이므로`, r`(어떤 식) $=(${ptex(C)})-(${ptex(B)})=${ptex(X)}$`], ptex(X)) };
        const ok2 = pAdd(C, B, -1), right = pAdd(ok2, B, -1);
        return { q: r`어떤 식에서 $${ptex(B)}$ 를 빼야 할 것을 잘못하여 더했더니 $${ptex(C)}$ 가 되었다. 바르게 계산한 식을 구하시오.`,
          a: sol([r`(어떤 식) $=(${ptex(C)})-(${ptex(B)})=${ptex(ok2)}$`, r`바르게 계산: $(${ptex(ok2)})-(${ptex(B)})=${ptex(right)}$`], ptex(right)) };
      },
      () => {
        const a = pick([2, 3, 4, 5]), b = pick([2, 3, 4, 6]), c = R(1, 4), d = R(1, 5), e = R(1, 5), f = R(-4, 4);
        const A = P([[F(c, a), 1, 0], [F(d, a), 0, 0]]), B = P([[F(e, b), 1, 0], [F(f === 0 ? 1 : f, b), 0, 0]]);
        const C = pAdd(A, B, -1);
        const ft = f === 0 ? 1 : f;
        return { q: r`$\dfrac{${c}x+${d}}{${a}}-\dfrac{${e}x${ft < 0 ? '-' : '+'}${abs(ft)}}{${b}}$ 을 계산하시오.`,
          a: sol([r`분모 $${a}$ 와 $${b}$ 의 최소공배수로 통분하고, $-$ 뒤의 분자는 괄호로 묶어 부호를 바꿔요.`, r`$${ptexFrac(C)}$`], ptexFrac(C)) };
      },
      () => {
        const A = rquad(3), B = rquad(3), p = R(2, 4), q = R(1, p), s = R(2, 4);
        const C = pAdd(pScale(A, p), pAdd(pScale(A, q), pScale(B, s), -1), -1);
        const D = pAdd(pScale(A, p - q), pScale(B, s));
        must(ptex(C) === ptex(D));
        return { q: r`$A=${ptex(A)},\ B=${ptex(B)}$ 일 때, $${p}A-(${q}A-${s}B)$ 를 구하시오.`,
          a: sol([r`먼저 문자 식을 간단히 해요. $${p}A-(${q}A-${s}B)=${p - q === 1 ? '' : p - q}A+${s}B$`, r`$A$, $B$ 를 대입하면 $${ptex(D)}$`], ptex(D)) };
      }
    ]
  };
  function expr1(list) { return window.H.expr(list); }

  /* ═════════ 3. 다항식과 단항식의 곱셈·나눗셈, 혼합 계산 ═════════ */
  const rpoly2 = (ck = 4) => P([[rc(ck), 2, 0], [rc(ck), 0, 1]]);
  const S3 = {
    1: [
      () => {
        const m = rmono(4, 1, 1, 0, 0), Pq = rlin(5), s = pick([0, 1]);
        if (!terms(m).length || (terms(m)[0].i + terms(m)[0].j) < 1) throw new Error('retry');
        const C = pMul(m, Pq);
        return { q: s ? r`$(${ptex(Pq)})${pf(m)}$ 을 계산하시오.` : r`$${ptex(m)}(${ptex(Pq)})$ 을 계산하시오.`,
          a: sol([r`분배법칙으로 단항식을 각 항에 곱해요.`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const m = rmono(4, 2, 1, 1, 0), Q = rlin(4);
        const A = pMul(m, Q);
        return { q: r`$(${ptex(A)})\div ${pf(m)}$ 을 계산하시오.`,
          a: sol([r`다항식의 각 항을 단항식으로 나눠요.`, r`$${ptex(pDiv(A, m))}$`], ptex(pDiv(A, m))) };
      },
      () => {
        const m = rmono(3, 1, 1), Q = rlin2(4);
        const C = pMul(m, Q);
        return { q: r`$${ptex(m)}(${ptex(Q)})$ 을 계산하시오.`,
          a: sol([r`$${ptex(m)}\times ${pf(P([[Q['1,0'] || F(0), 1, 0]]))}+${ptex(m)}\times ${pf(P([[Q['0,1'] || F(0), 0, 1]]))}$`, r`$${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const m = rmono(4, 2, 1, 1, 1), Q = rquad(3), A = pMul(m, Q);
        return { q: r`$(${ptex(A)})\div ${pf(m)}$ 을 계산하시오.`,
          a: sol([r`각 항을 $${ptex(m)}$ 로 나눠요.`, r`$${ptex(pDiv(A, m))}$`], ptex(pDiv(A, m))) };
      }
    ],
    2: [
      () => {
        const m1 = rmono(3, 1, 0, 1, 0), m2 = rmono(3, 1, 0, 1, 0), P1 = rlin(4), P2 = rlin(4), s = pick([1, -1]);
        const C = pAdd(pMul(m1, P1), pMul(m2, P2), s);
        return { q: r`$${ptex(m1)}(${ptex(P1)})${s > 0 ? '+' : '-'}${pf(m2)}(${ptex(P2)})$ 을 계산하시오.`.replace(`-${pf(m2)}`, s < 0 ? `-${pf(m2)}` : `-${pf(m2)}`),
          a: sol([r`각각 분배법칙으로 전개해요. $${ptex(pMul(m1, P1))}$ 과 $${ptex(pMul(m2, P2))}$`, r`동류항끼리 계산하면 $${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const m1 = rmono(3, 2, 1, 1, 0), m2 = rmono(3, 1, 1, 1, 1), Q1 = rlin(3), Q2 = rlin(3), s = pick([1, -1]);
        const A1 = pMul(m1, Q1), A2 = pMul(m2, Q2);
        const C = pAdd(pDiv(A1, m1), pDiv(A2, m2), s);
        return { q: r`$(${ptex(A1)})\div ${pf(m1)}${s > 0 ? '+' : '-'}(${ptex(A2)})\div ${pf(m2)}$ 을 계산하시오.`,
          a: sol([r`$(${ptex(A1)})\div ${pf(m1)}=${ptex(Q1)}$`, r`$(${ptex(A2)})\div ${pf(m2)}=${ptex(Q2)}$`, r`$(${ptex(Q1)})${s > 0 ? '+' : '-'}(${ptex(Q2)})=${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const m = rmono(2, 1, 1, 1, 1), Q = rlin(3), A = pMul(m, Q);
        const B = rmono(3, 1, 0, 1, 0), P2 = rlin(3);
        const C = pAdd(pMul(B, P2), pDiv(A, m), 1);
        return { q: r`$${ptex(B)}(${ptex(P2)})+(${ptex(A)})\div ${pf(m)}$ 을 계산하시오.`,
          a: sol([r`곱셈과 나눗셈을 먼저 계산해요. $${ptex(pMul(B, P2))}$ 와 $${ptex(Q)}$`, r`더하면 $${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const w = rmono(3, 1, 1, 1, 0), h = rlin(4);
        const tw = terms(w)[0];
        const wp = mono(abs(tw.c.n), tw.i, tw.j);
        const hp = P([[R(1, 4), 1, 0], [R(1, 5), 0, 0]]);
        const S = pMul(wp, hp);
        if (Math.random() < 0.5)
          return { q: r`가로의 길이가 $${ptex(wp)}$, 세로의 길이가 $${ptex(hp)}$ 인 직사각형의 넓이를 구하시오.`,
            a: sol([r`(넓이) $=$ (가로) $\times$ (세로) $=${pf(wp)}(${ptex(hp)})$`, r`$${ptex(S)}$`], ptex(S)) };
        return { q: r`넓이가 $${ptex(S)}$ 이고 가로의 길이가 $${ptex(wp)}$ 인 직사각형의 세로의 길이를 구하시오.`,
          a: sol([r`(세로) $=$ (넓이) $\div$ (가로) $=(${ptex(S)})\div ${pf(wp)}$`, r`$${ptex(hp)}$`], ptex(hp)) };
      }
    ],
    3: [
      () => {
        const m1 = rmono(3, 2, 1, 1, 0), m2 = rmono(3, 1, 1, 1, 1), m3 = rmono(2, 1, 0, 1, 0);
        const Q1 = rlin(3), Q2 = rlin(3), P3 = rlin(3), k = R(2, 3);
        const A1 = pMul(m1, Q1), A2 = pMul(m2, Q2);
        const C = pAdd(pAdd(pDiv(A1, m1), pDiv(A2, m2), -1), pScale(pMul(m3, P3), k), 1);
        return { q: r`$(${ptex(A1)})\div ${pf(m1)}-(${ptex(A2)})\div ${pf(m2)}+${k}${pf(m3)}(${ptex(P3)})$ 을 계산하시오.`,
          a: sol([r`$(${ptex(A1)})\div ${pf(m1)}=${ptex(Q1)}$`, r`$(${ptex(A2)})\div ${pf(m2)}=${ptex(Q2)}$`, r`$${k}${pf(m3)}(${ptex(P3)})=${ptex(pScale(pMul(m3, P3), k))}$`, r`모두 더하고 빼면 $${ptex(C)}$`], ptex(C)) };
      },
      () => {
        const m = rmono(3, 1, 1, 0, 0), Q = rlin(4), kind = pick([0, 1, 2]);
        if (terms(m)[0].i + terms(m)[0].j < 1) throw new Error('retry');
        const A = pMul(m, Q);
        if (kind === 0)
          return { q: r`어떤 식에 $${ptex(m)}$ 를 곱했더니 $${ptex(A)}$ 가 되었다. 어떤 식을 구하시오.`,
            a: sol([r`(어떤 식) $=(${ptex(A)})\div ${pf(m)}$`, r`$${ptex(Q)}$`], ptex(Q)) };
        if (kind === 1)
          return { q: r`어떤 식을 $${ptex(m)}$ 로 나누었더니 $${ptex(Q)}$ 가 되었다. 어떤 식을 구하시오.`,
            a: sol([r`(어떤 식) $=(${ptex(Q)})\times ${pf(m)}$`, r`$${ptex(A)}$`], ptex(A)) };
        const right = pMul(A, m);
        return { q: r`어떤 식에 $${ptex(m)}$ 를 곱해야 할 것을 잘못하여 나누었더니 $${ptex(Q)}$ 가 되었다. 바르게 계산한 식을 구하시오.`,
          a: sol([r`(어떤 식) $=(${ptex(Q)})\times ${pf(m)}=${ptex(A)}$`, r`바르게 계산: $(${ptex(A)})\times ${pf(m)}=${ptex(right)}$`], ptex(right)) };
      },
      () => {
        const m = rmono(4, 2, 1, 1, 0), Q = rlin(4);
        if (terms(m)[0].i + terms(m)[0].j < 1) throw new Error('retry');
        const A = pMul(m, Q);
        return { q: r`$(${ptex(A)})\div \square=${ptex(Q)}$ 일 때, $\square$ 안에 알맞은 식을 구하시오.`,
          a: sol([r`$\square=(${ptex(A)})\div (${ptex(Q)})$ 이고, $${ptex(A)}=${pf(m)}(${ptex(Q)})$ 이므로`, r`$\square=${ptex(m)}$`], ptex(m)) };
      },
      () => {
        const m = rmono(3, 1, 1, 1, 1), Q = P([[rc(3), 1, 0], [rc(3), 0, 1]]), n = R(2, 3);
        const A = pMul(m, Q), p = R(1, 3);
        const D = pAdd(pDiv(A, m), pMul(P([[p, 1, 0]]), P([[1, 0, 0]])), 1);
        return { q: r`$(${ptex(A)})\div ${pf(m)}+${p === 1 ? '' : p}x$ 를 계산하시오.`,
          a: sol([r`$(${ptex(A)})\div ${pf(m)}=${ptex(Q)}$`, r`$(${ptex(Q)})+${p === 1 ? '' : p}x=${ptex(D)}$`], ptex(D)) };
      }
    ]
  };

  /* ═════════ 4. 식의 값과 등식의 변형 ═════════ */
  const S4 = {
    1: [
      () => {
        const a = rc(5), b = rc(5), x = R(-4, 4), y = R(-4, 4);
        const e = P([[a, 1, 0], [b, 0, 1]]);
        const v = a * x + b * y;
        return { q: r`$x=${x},\ y=${y}$ 일 때, $${ptex(e)}$ 의 값을 구하시오.`,
          a: sol([r`$x$ 와 $y$ 에 값을 대입해요. 음수는 괄호를 씌워요.`, r`$${a === 1 ? '' : a === -1 ? '-' : par(a)}\times ${par(x)}${b < 0 ? '+' : '+'}${par(b)}\times ${par(y)}=${v}$`].map((s, i) => (i === 1 ? r`$${par(a)}\times ${par(x)}+${par(b)}\times ${par(y)}=${v}$` : s)), `${v}`) };
      },
      () => {
        const a = rc(4), b = R(-6, 6), x = R(-4, 4);
        const e = P([[a, 2, 0], [b, 1, 0]]);
        const v = a * x * x + b * x;
        return { q: r`$x=${x}$ 일 때, $${ptex(e)}$ 의 값을 구하시오.`,
          a: sol([r`$${par(a)}\times ${par(x)}^2+${par(b)}\times ${par(x)}=${a * x * x}${v - a * x * x < 0 ? '' : '+'}${v - a * x * x}=${v}$`], `${v}`) };
      },
      () => {
        const k = rc(9), a = rc(4);
        const T = pick([0, 1, 2]);
        if (T === 0)
          return { q: r`$x+y=${k}$ 를 $y$ 에 대하여 푸시오.`, a: sol([r`$x$ 를 우변으로 이항해요.`], `y=${ptex(P([[-1, 1, 0], [k, 0, 0]]))}`) };
        if (T === 1)
          return { q: r`$${a === 1 ? '' : a === -1 ? '-' : a}x+y=${k}$ 를 $y$ 에 대하여 푸시오.`, a: sol([r`$${ptex(P([[a, 1, 0]]))}$ 를 우변으로 이항해요.`], `y=${ptex(P([[-a, 1, 0], [k, 0, 0]]))}`) };
        const m = R(2, 6);
        return { q: r`$y=${m}x$ 를 $x$ 에 대하여 푸시오.`, a: sol([r`양변을 $${m}$ 로 나누어요.`], `x=\\frac{y}{${m}}`) };
      },
      () => {
        const a = rc(4), b = R(-6, 6), c = rc(3), d = R(-5, 5);
        /* y = a x + b 일 때, c x + d y 를 x 로 나타내기 */
        const Y = P([[a, 1, 0], [b, 0, 0]]);
        const e = pAdd(P([[c, 1, 0]]), pScale(Y, d));
        const X = (x) => c * x + d * (a * x + b);
        must([-2, 3].every(x => near(X(x), pEval(e, x, 0))));
        return { q: r`$y=${ptex(Y)}$ 일 때, $${ptex(P([[c, 1, 0], [d, 0, 1]]))}$ 을 $x$ 에 대한 식으로 나타내시오.`,
          a: sol([r`$y$ 자리에 $${ptex(Y)}$ 를 대입해요. $${ptex(P([[c, 1, 0]]))}${d < 0 ? '-' : '+'}${abs(d) === 1 ? '' : abs(d)}(${ptex(Y)})$`, r`$${ptex(e)}$`], ptex(e)) };
      }
    ],
    2: [
      () => {
        const x = F(R(-3, 3), pick([1, 2, 3])), y = F(R(-3, 3), pick([1, 2, 3]));
        const m = rmono(3, 1, 1, 1, 1), Q = rlin2(3), A = pMul(m, Q);
        const sx = fEval(P([[1, 1, 0]]), x, y), sy = y;
        if (x.n === 0 || y.n === 0) throw new Error('retry');
        const Qs = pDiv(A, m);
        const v = fEval(Qs, x, y);
        const orig = ((pEval(A, x.n / x.d, y.n / y.d)) / pEval(m, x.n / x.d, y.n / y.d));
        must(near(orig, v.n / v.d), 'val');
        return { q: r`$x=${ftex(x)},\ y=${ftex(y)}$ 일 때, $(${ptex(A)})\div ${pf(m)}$ 의 값을 구하시오.`,
          a: sol([r`먼저 식을 간단히 해요. $(${ptex(A)})\div ${pf(m)}=${ptex(Qs)}$`, r`$x=${ftex(x)},\ y=${ftex(y)}$ 를 대입하면 $${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const a = R(1, 5), b = rc(5), c = R(-9, 9);
        /* a x + b y = c  → y 에 대하여 */
        const Y = P([[F(-a, b), 1, 0], [F(c, b), 0, 0]]);
        const X0 = R(-3, 3), Y0 = c - a * X0;
        must(near(pEval(Y, X0, 0) * b, Y0), 'solve');
        return { q: r`$${ptex(P([[a, 1, 0], [b, 0, 1]]))}=${c}$ 를 $y$ 에 대하여 푸시오.`,
          a: sol([r`$y$ 가 없는 항을 우변으로 이항해요. $${b < 0 ? '-' : ''}${abs(b) === 1 ? '' : abs(b)}y=${ptex(P([[-a, 1, 0], [c, 0, 0]]))}$`, r`양변을 $${b}$ 로 나누면 $y=${ptexFrac(Y)}$`], `y=${ptexFrac(Y)}`) };
      },
      () => {
        const T = pick([0, 1, 2, 3]);
        if (T === 0) return { q: r`$S=\dfrac{1}{2}(a+b)h$ 를 $h$ 에 대하여 푸시오.`, a: sol([r`양변에 $2$ 를 곱하면 $2S=(a+b)h$`, r`양변을 $a+b$ 로 나누면 $h=\dfrac{2S}{a+b}$`], `h=\\frac{2S}{a+b}`) };
        if (T === 1) { const k = R(2, 5); return { q: r`$l=${k}(a+b)$ 를 $b$ 에 대하여 푸시오.`, a: sol([r`양변을 $${k}$ 로 나누면 $\dfrac{l}{${k}}=a+b$`, r`$a$ 를 이항하면 $b=\dfrac{l}{${k}}-a$`], `b=\\frac{l}{${k}}-a`) }; }
        if (T === 2) { const p = R(2, 5), q = R(1, 9); return { q: r`$y=${p}x+${q}$ 를 $x$ 에 대하여 푸시오.`, a: sol([r`$${q}$ 를 이항하면 $${p}x=y-${q}$`, r`양변을 $${p}$ 로 나누면 $x=\dfrac{y-${q}}{${p}}$`], `x=\\frac{y-${q}}{${p}}`) }; }
        const p = pick([3, 5, 9]), q = R(1, 5);
        return { q: r`$V=\dfrac{1}{3}Sh$ 를 $S$ 에 대하여 푸시오.`, a: sol([r`양변에 $3$ 을 곱하면 $3V=Sh$`, r`양변을 $h$ 로 나누면 $S=\dfrac{3V}{h}$`], `S=\\frac{3V}{h}`) };
      },
      () => {
        const A = rlin2(4), B = rlin2(4), p = R(2, 4), q = R(2, 4);
        const C = pAdd(pScale(A, p), pScale(B, q), -1);
        return { q: r`$A=${ptex(A)},\ B=${ptex(B)}$ 일 때, $${p}A-${q}B$ 를 $x$, $y$ 에 대한 식으로 나타내시오.`,
          a: sol([r`$${p}A=${ptex(pScale(A, p))}$, $${q}B=${ptex(pScale(B, q))}$`, r`$${p}A-${q}B=${ptex(C)}$`], ptex(C)) };
      }
    ],
    3: [
      () => {
        const p = rc(3), q = R(-4, 4), r1 = rc(3), s = R(-4, 4), a = rc(3), b = rc(3);
        /* x = p t + q, y = r1 t + s 일 때 a x + b y 를 t 로 */
        const X = P([[p, 1, 0], [q, 0, 0]]), Y = P([[r1, 1, 0], [s, 0, 0]]);
        const e = pAdd(pScale(X, a), pScale(Y, b));
        must([-2, 1, 4].every(t => near(a * (p * t + q) + b * (r1 * t + s), pEval(e, t, 0))));
        return { q: r`$x=${ptex(X, 't')},\ y=${ptex(Y, 't')}$ 일 때, $${ptex(P([[a, 1, 0], [b, 0, 1]]))}$ 을 $t$ 에 대한 식으로 나타내시오.`,
          a: sol([r`$x$, $y$ 에 각각 대입해요. $${a === 1 ? '' : a === -1 ? '-' : par(a)}(${ptex(X, 't')})${b < 0 ? '' : '+'}${b === 1 ? '' : b === -1 ? '-' : par(b)}(${ptex(Y, 't')})$`.replace('(', '(').replace(/^([^$]*\$)(\()/, '$1$2'), r`전개하여 정리하면 $${ptex(e, 't')}$`], ptex(e, 't')) };
      },
      () => {
        const a = pick([2, 3, 4, 5, 6]), b = pick([2, 3, 4, 5, 6]);
        if (a === b) throw new Error('retry');
        const Y = P([[F(-b, a), 1, 0], [b, 0, 0]]);
        must(near(pEval(Y, a, 0), 0) && near(pEval(Y, 0, 0), b));
        return { q: r`$\dfrac{x}{${a}}+\dfrac{y}{${b}}=1$ 을 $y$ 에 대하여 푸시오.`,
          a: sol([r`양변에 $${a * b}$ 를 곱하면 $${b}x+${a}y=${a * b}$`, r`$${a}y=${a * b}-${b}x$ 이므로 $y=${ptexFrac(Y)}$`], `y=${ptexFrac(Y)}`) };
      },
      () => {
        const x = F(R(-3, 3), pick([2, 3])), y = F(R(1, 3), pick([2, 3, 4]));
        if (x.n === 0) throw new Error('retry');
        const m = rmono(2, 1, 1, 1, 1), Q = P([[rc(3), 1, 0], [rc(3), 0, 1]]), A = pMul(m, Q);
        const Qs = pDiv(A, m), v = fEval(Qs, x, y);
        const orig = pEval(A, x.n / x.d, y.n / y.d) / pEval(m, x.n / x.d, y.n / y.d);
        must(near(orig, v.n / v.d), 'val3');
        return { q: r`$x=${ftex(x)},\ y=${ftex(y)}$ 일 때, $(${ptex(A)})\div ${pf(m)}$ 의 값을 구하시오.`,
          a: sol([r`먼저 식을 간단히 해요. $(${ptex(A)})\div ${pf(m)}=${ptex(Qs)}$`, r`대입하면 $${ptex(Qs)}=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const p = rc(3), q = R(-3, 3), r1 = rc(3), s = rc(3), t = R(-3, 3);
        /* a = p b + q,  c = r1 a + s b + t  → c 를 b 로 */
        const Aa = P([[p, 1, 0], [q, 0, 0]]);
        const C = pAdd(pAdd(pScale(Aa, r1), P([[s, 1, 0]])), P([[t, 0, 0]]));
        must([-2, 0, 3].every(b => near(r1 * (p * b + q) + s * b + t, pEval(C, b, 0))));
        return { q: r`$a=${ptex(Aa, 'b')},\ c=${ptex(P([[r1, 1, 0], [s, 0, 1]]), 'a', 'b')}${t < 0 ? '-' : '+'}${abs(t) || 0}$ 일 때, $c$ 를 $b$ 에 대한 식으로 나타내시오.`.replace(/\+0\$/, '$'),
          a: sol([r`$c$ 의 식에 $a=${ptex(Aa, 'b')}$ 를 대입해요.`, r`정리하면 $c=${ptex(C, 'b')}$`], `c=${ptex(C, 'b')}`) };
      }
    ]
  };

  Object.assign(window.GEN, { expo: [S0, S1, S2, S3, S4] });
})();

  

/* 중2 문제 생성기 · 일차부등식
   0 부등식과 그 해, 부등식의 성질 / 1 일차부등식의 풀이 / 2 일차부등식의 활용
   (모든 정답은 코드로 계산하고, 내부 점검(경계·표본점 대입)에 어긋나면 예외를 던져 다시 뽑습니다) */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, fadd, fsub, fmul, fdiv, ftex, lin, par, sg, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const OP = { '<': r`\lt`, '>': r`\gt`, '≤': r`\le`, '≥': r`\ge` };
  const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  const OPS = ['<', '>', '≤', '≥'];
  const NUM = ['①', '②', '③', '④', '⑤'];
  const sgn = f => f.n > 0 ? 1 : f.n < 0 ? -1 : 0;
  const holds = (op, s) => op === '<' ? s < 0 : op === '>' ? s > 0 : op === '≤' ? s <= 0 : s >= 0;
  const cmpF = (l, rr, op) => holds(op, sgn(fsub(l, rr)));
  const cmpN = (l, rr, op) => holds(op, l < rr ? -1 : l > rr ? 1 : 0);
  const fl = f => Math.floor(f.n / f.d);
  const ce = f => Math.ceil(f.n / f.d);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const nzr = (lo, hi, ex = []) => { let v; do { v = R(lo, hi); } while (v === 0 || ex.includes(v)); return v; };
  const mk = (k, c) => ({ k: F(k), c: F(c) });
  const scale = (L, M) => ({ k: fmul(L.k, F(M)), c: fmul(L.c, F(M)) });
  const evL = (L, x) => fadd(fmul(L.k, x), L.c);
  const pstr = (m, e) => m === 1 ? `(${e})` : m === -1 ? `-(${e})` : `${m}(${e})`;

  /* 일차식 k x + c (k, c 는 분수) 의 TeX */
  const ltx = (k, c) => {
    let s = '';
    if (k.n !== 0) {
      const a = F(abs(k.n), k.d);
      s += (k.n < 0 ? '-' : '') + ((a.n === 1 && a.d === 1) ? '' : ftex(a)) + 'x';
    }
    if (c.n !== 0) {
      const a = F(abs(c.n), c.d);
      s += (c.n < 0 ? '-' : (s ? '+' : '')) + ftex(a);
    }
    return s || '0';
  };

  /* L op R 의 풀이: (k)x op' m/k */
  const solveL = (L, Rr, op) => {
    const k = fsub(L.k, Rr.k), m = fsub(Rr.c, L.c);
    if (k.n === 0) throw new Error('k=0');
    return { k, m, s: fdiv(m, k), op2: k.n < 0 ? FLIP[op] : op };
  };
  const ansX = (s, op2) => `x ${OP[op2]} ${ftex(s)}`;
  /* 내부 점검: 경계 근처의 점을 원래 부등식에 대입 */
  const check = (L, Rr, op, sl) => {
    const pts = [sl.s, fadd(sl.s, F(1)), fsub(sl.s, F(1)), fadd(sl.s, F(1, 7)), fsub(sl.s, F(1, 7)), fadd(sl.s, F(5)), fsub(sl.s, F(5))];
    for (const p of pts) {
      if (cmpF(evL(L, p), evL(Rr, p), op) !== cmpF(p, sl.s, sl.op2)) throw new Error('ineq mismatch');
    }
  };
  const solveSteps = (op, sl) => {
    const st = [r`$x$ 가 들어 있는 항은 좌변으로, 수는 우변으로 이항하여 정리하면 $${ltx(sl.k, F(0))} ${OP[op]} ${ftex(sl.m)}$`];
    if (!(sl.k.n === 1 && sl.k.d === 1)) {
      st.push(sl.k.n < 0
        ? r`양변을 음수 $${ftex(sl.k)}$ 로 나누므로 <strong>부등호의 방향이 바뀝니다.</strong> $${ansX(sl.s, sl.op2)}$`
        : r`양변을 $${ftex(sl.k)}$ 로 나눕니다. $${ansX(sl.s, sl.op2)}$`);
    }
    return st;
  };
  /* 정수 계수의 L op R 을 풀어 {q, a} 로 */
  const solveInt = (Ltx, Rtx, L, Rr, op, pre = [], title = '일차부등식') => {
    const sl = solveL(L, Rr, op);
    check(L, Rr, op, sl);
    return { q: r`${title} $${Ltx} ${OP[op]} ${Rtx}$ 을 푸시오.`, a: sol([...pre, ...solveSteps(op, sl)], ansX(sl.s, sl.op2)) };
  };
  /* 해의 방향 (수직선 설명) */
  const lineWords = (s, op2) => {
    const filled = (op2 === '≤' || op2 === '≥');
    const dir = (op2 === '>' || op2 === '≥') ? '오른쪽(수가 커지는 쪽)' : '왼쪽(수가 작아지는 쪽)';
    return `수직선 위의 ${ftex(s) === '' ? '' : ''}점 $${ftex(s)}$ 에서 ${filled ? '속이 찬 점(●)' : '속이 빈 점(○)'}으로 표시하고 ${dir}으로 향하는 화살표를 그립니다`;
  };

  /* 정수 조건: 가장 작은/큰 정수 */
  const extremeInt = (s, op2) => {
    if (op2 === '>') return { kind: '작은', v: fl(s) + 1 };
    if (op2 === '≥') return { kind: '작은', v: ce(s) };
    if (op2 === '<') return { kind: '큰', v: ce(s) - 1 };
    return { kind: '큰', v: fl(s) };
  };

  /* ═════════════ 0. 부등식과 그 해, 부등식의 성질 ═════════════ */
  /* 부등식 a x + b op c 의 해 판별 */
  const candPick = () => { const st = R(-5, 1); return [0, 1, 2, 3, 4].map(i => st + i); };
  const S0 = {
    1: [
      () => { // 주어진 값 중 해인 것
        const a = nzr(-5, 5), b = nzr(-8, 8), c = R(-8, 8), op = pick(OPS), cand = candPick();
        const val = v => a * v + b;
        const good = cand.filter(v => cmpN(val(v), c, op));
        if (good.length < 1 || good.length > 4) throw new Error('count');
        const lines = cand.map(v => r`$x=${v}$ 일 때 $${a}\times ${par(v)}${sg(b)}=${val(v)}$ 이므로 $${val(v)} ${OP[op]} ${c}$ 는 ${cmpN(val(v), c, op) ? '<strong>참</strong>' : '거짓'}`);
        return { q: r`$x$ 의 값이 $${cand.join(',\\ ')}$ 일 때, 부등식 $${lin(a, b)} ${OP[op]} ${c}$ 의 해인 것을 모두 구하시오.`,
          a: sol(lines, r`x=${good.join(',\\ ')}`) };
      },
      () => { // 부등호 빈칸 (더하기·빼기·양수 곱)
        const op0 = pick(OPS), kind = pick(['add', 'mulp', 'divp']);
        let A, B, why;
        if (kind === 'add') { const k = nz(-9, 9); A = `a${sg(k)}`; B = `b${sg(k)}`; why = r`양변에 같은 수를 더하거나 빼도 부등호의 방향은 그대로입니다.`; }
        else if (kind === 'mulp') { const m = R(2, 9); A = `${m}a`; B = `${m}b`; why = r`양변에 같은 양수를 곱해도 부등호의 방향은 그대로입니다.`; }
        else { const m = R(2, 9); A = r`\dfrac{a}{${m}}`; B = r`\dfrac{b}{${m}}`; why = r`양변을 같은 양수로 나누어도 부등호의 방향은 그대로입니다.`; }
        return { q: r`$a ${OP[op0]} b$ 일 때, 다음 □ 안에 알맞은 부등호를 쓰시오.<br>$${A}$ □ $${B}$`, a: sol([why], OP[op0]) };
      },
      () => { // 문장 → 부등식 (한 번 계산)
        const a = R(2, 9), b = R(1, 9), c = R(1, 30), tp = pick([0, 1, 2, 3]);
        const [op, suf] = pick([['≥', '이상이다'], ['≤', '이하이다'], ['>', '보다 크다'], ['<', '보다 작다']]);
        const tail = (op === '≥' || op === '≤') ? `${c} ${suf}` : `${c}${suf}`;
        const T = [
          [`$x$ 의 ${a}배에 ${b}를 더한 수는`, lin(a, b)],
          [`$x$ 의 ${a}배에서 ${b}를 뺀 수는`, lin(a, -b)],
          [`$x$ 에서 ${b}를 뺀 수의 ${a}배는`, `${a}(x-${b})`],
          [`${b}에서 $x$ 의 ${a}배를 뺀 수는`, lin(-a, b)],
        ][tp];
        return { q: r`다음 문장을 부등식으로 나타내시오.<br>${T[0]} ${tail}.`,
          a: sol([r`"${KOR_[op]}" 는 $${OP[op]}$ 로 나타냅니다.`], `${T[1]} ${OP[op]} ${c}`) };
      }
    ],
    2: [
      () => { // 두 변 모두 x 가 있는 부등식의 해 판별
        const a = nzr(-4, 4), c = nzr(-4, 4, [a]), b = R(-7, 7), d = R(-7, 7), op = pick(OPS), cand = candPick();
        const good = cand.filter(v => cmpN(a * v + b, c * v + d, op));
        if (good.length < 1 || good.length > 4) throw new Error('count');
        const lines = cand.map(v => r`$x=${v}$ 일 때 좌변 $=${a * v + b}$, 우변 $=${c * v + d}$ 이므로 $${a * v + b} ${OP[op]} ${c * v + d}$ 는 ${cmpN(a * v + b, c * v + d, op) ? '<strong>참</strong>' : '거짓'}`);
        return { q: r`$x$ 의 값이 $${cand.join(',\\ ')}$ 일 때, 부등식 $${lin(a, b)} ${OP[op]} ${lin(c, d)}$ 의 해인 것을 모두 구하시오.`,
          a: sol(lines, r`x=${good.join(',\\ ')}`) };
      },
      () => { // 부등호 빈칸 (음수 곱·나눗셈, 일차식)
        const op0 = pick(OPS), c = nzr(-6, 6, [1]), k = nz(-9, 9);
        const A = lin(c, k, 'a'), B = lin(c, k, 'b');
        const res = c < 0 ? FLIP[op0] : op0;
        return { q: r`$a ${OP[op0]} b$ 일 때, 다음 □ 안에 알맞은 부등호를 쓰시오.<br>$${A}$ □ $${B}$`,
          a: sol([r`$a ${OP[op0]} b$ 의 양변에 $${c}$ 를 곱하면 ${c < 0 ? '음수를 곱했으므로 <strong>부등호의 방향이 바뀌어</strong> ' : '양수를 곱했으므로 부등호의 방향은 그대로이고 '}$${c}a ${OP[res]} ${c}b$`, r`양변에 ${k}를 더하면 $${A} ${OP[res]} ${B}$`], OP[res]) };
      },
      () => { // 옳은 것 고르기
        const op0 = pick(['<', '>']);
        const kinds = shuffle([
          { A: k => `a${sg(k)}`, B: k => `b${sg(k)}`, fl: false },
          { A: (k, m) => `${m}a`, B: (k, m) => `${m}b`, fl: false },
          { A: (k, m) => `-${m}a`, B: (k, m) => `-${m}b`, fl: true },
          { A: (k, m) => r`\dfrac{a}{${m}}`, B: (k, m) => r`\dfrac{b}{${m}}`, fl: false },
          { A: (k, m) => r`-\dfrac{a}{${m}}`, B: (k, m) => r`-\dfrac{b}{${m}}`, fl: true },
          { A: k => `${k > 0 ? k : -k}-a`, B: k => `${k > 0 ? k : -k}-b`, fl: true },
        ]).slice(0, 4);
        const items = kinds.map(kd => {
          const k = nz(-6, 6), m = R(2, 7);
          const real = kd.fl ? FLIP[op0] : op0, claim = Math.random() < 0.5 ? real : FLIP[real];
          return { tex: `${kd.A(k, m)} ${OP[claim]} ${kd.B(k, m)}`, ok: claim === real };
        });
        const nt = items.filter(x => x.ok).length;
        if (nt < 1 || nt > 3) throw new Error('mix');
        const good = items.map((x, i) => x.ok ? NUM[i] : null).filter(Boolean);
        return { q: r`$a ${OP[op0]} b$ 일 때, 다음 중 옳은 것을 모두 고르시오.<br>${items.map((x, i) => `${NUM[i]} $${x.tex}$`).join('<br>')}`,
          a: sol(items.map((x, i) => r`${NUM[i]} 는 ${x.ok ? '옳습니다' : '틀렸습니다'}. (양변에 더하기·빼기는 방향 그대로, 음수를 곱하거나 나누면 방향이 바뀝니다.)`), good.join(', '), true) };
      },
      () => { // 문장 → 부등식 (양변에 x)
        const a = R(2, 6), b = R(1, 9), c = R(1, 5), d = R(1, 9), op = pick(OPS);
        const same = a === c; if (same) throw new Error('same');
        const word = { '≥': '크거나 같다', '≤': '작거나 같다', '>': '크다', '<': '작다' }[op];
        return { q: r`다음 문장을 부등식으로 나타내시오.<br>$x$ 의 ${a}배에 ${b}를 더한 수는 $x$ 의 ${c}배에서 ${d}를 뺀 수보다 ${word}.`,
          a: sol([r`왼쪽은 $${lin(a, b)}$, 비교하는 수는 $${lin(c, -d)}$ 입니다.`], `${lin(a, b)} ${OP[op]} ${lin(c, -d)}`) };
      },
      () => { // 범위에서 식의 범위
        const xl = R(-6, 1), xh = xl + R(2, 7), s1 = pick(['<', '≤']), s2 = pick(['<', '≤']), a = nzr(-4, 4, [1]), b = R(-6, 6);
        const yl = a * xl + b, yh = a * xh + b;
        const lo = a > 0 ? yl : yh, hi = a > 0 ? yh : yl, sLo = a > 0 ? s1 : s2, sHi = a > 0 ? s2 : s1;
        for (const t of [xl + 0.5, xh - 0.5, (xl + xh) / 2]) { const y = a * t + b; if (!(y > lo - 1e-9 && y < hi + 1e-9)) throw new Error('rng'); }
        return { q: r`$${xl} ${OP[s1]} x ${OP[s2]} ${xh}$ 일 때, $${lin(a, b)}$ 의 값의 범위를 구하시오.`,
          a: sol([r`각 변에 $${a}$ 를 곱하면 $${a * xl} ${a > 0 ? OP[s1] : OP[FLIP[s1]]} ${a}x ${a > 0 ? OP[s2] : OP[FLIP[s2]]} ${a * xh}$${a < 0 ? ' (음수를 곱했으므로 부등호의 방향이 바뀝니다)' : ''}`, r`각 변에 ${b}를 더하면 $${lo} ${OP[sLo]} ${lin(a, b)} ${OP[sHi]} ${hi}$`], `${lo} ${OP[sLo]} ${lin(a, b)} ${OP[sHi]} ${hi}`) };
      }
    ],
    3: [
      () => { // 분수 계수 식의 범위
        const p = pick([2, 3, 4, 5]), xl = p * R(-4, 1), xh = xl + p * R(2, 5), s1 = pick(['<', '≤']), s2 = pick(['<', '≤']);
        const a = pick([1, -1]), b = R(-5, 5);
        const yl = F(a * xl, p), yh = F(a * xh, p);
        const lo = fadd(a > 0 ? yl : yh, F(b)), hi = fadd(a > 0 ? yh : yl, F(b)), sLo = a > 0 ? s1 : s2, sHi = a > 0 ? s2 : s1;
        const expr = `${a < 0 ? '-' : ''}\\dfrac{x}{${p}}${b === 0 ? '' : sg(b)}`;
        return { q: r`$${xl} ${OP[s1]} x ${OP[s2]} ${xh}$ 일 때, $${expr}$ 의 값의 범위를 구하시오.`,
          a: sol([r`각 변을 $${p}$ 로 나누면 $${ftex(F(xl, p))} ${OP[s1]} \dfrac{x}{${p}} ${OP[s2]} ${ftex(F(xh, p))}$`, a < 0 ? r`각 변에 $-1$ 을 곱하면 부등호의 방향이 바뀌어 $${ftex(F(-xh, p))} ${OP[FLIP[s2]]} -\dfrac{x}{${p}} ${OP[FLIP[s1]]} ${ftex(F(-xl, p))}$` : r`그대로 두고`, b === 0 ? r`더할 수가 없으므로 그대로입니다.` : r`각 변에 ${b}를 더하면 됩니다.`], `${ftex(lo)} ${OP[sLo]} ${expr} ${OP[sHi]} ${ftex(hi)}`) };
      },
      () => { // 범위의 정수 개수
        const xl = R(-6, 1), xh = xl + R(2, 7), s1 = pick(['<', '≤']), s2 = pick(['<', '≤']), a = nzr(-5, 5, [1, -1]), b = R(-6, 6);
        const yl = a * xl + b, yh = a * xh + b;
        const lo = a > 0 ? yl : yh, hi = a > 0 ? yh : yl, sLo = a > 0 ? s1 : s2, sHi = a > 0 ? s2 : s1;
        let cnt = 0; for (let n = lo; n <= hi; n++) { if ((sLo === '<' ? n > lo : n >= lo) && (sHi === '<' ? n < hi : n <= hi)) cnt++; }
        return { q: r`$${xl} ${OP[s1]} x ${OP[s2]} ${xh}$ 일 때, $${lin(a, b)}$ 의 값이 될 수 있는 정수의 개수를 구하시오.`,
          a: sol([r`각 변에 $${a}$ 를 곱하고 ${b}를 더하면 $${lo} ${OP[sLo]} ${lin(a, b)} ${OP[sHi]} ${hi}$ (${a < 0 ? '음수를 곱했으므로 부등호의 방향이 바뀜' : '부등호의 방향 그대로'})`, r`이 범위에 들어가는 정수는 $${sLo === '<' ? lo + 1 : lo}$ 부터 $${sHi === '<' ? hi - 1 : hi}$ 까지입니다.`], `${cnt}개`, true) };
      },
      () => { // 항상 성립하는지(부호 조건) 판단
        const pairsOf = cls => {
          const out = [];
          for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) {
            if (a === 0 || b === 0 || a >= b) continue;
            if (cls === 1 && !(b < 0)) continue;
            if (cls === 2 && !(a > 0)) continue;
            if (cls === 3 && !(a < 0 && b > 0)) continue;
            out.push([a, b]);
          }
          return out;
        };
        const cls = pick([1, 2, 3]), cond = ['', r`a \lt b \lt 0`, r`0 \lt a \lt b`, r`a \lt 0 \lt b`][cls];
        const base = [
          { t: [r`a^2`, r`b^2`], f: (a, b) => [a * a, b * b] },
          { t: [r`ab`, '0'], f: (a, b) => [a * b, 0] },
          { t: [r`a+b`, '0'], f: (a, b) => [a + b, 0] },
          { t: [r`a-b`, '0'], f: (a, b) => [a - b, 0] },
          { t: [r`\dfrac{1}{a}`, r`\dfrac{1}{b}`], f: (a, b) => [1 / a, 1 / b] },
          { t: [r`a^3`, r`b^3`], f: (a, b) => [a ** 3, b ** 3] },
          { t: [r`-a`, r`-b`], f: (a, b) => [-a, -b] },
          { t: [r`a^2`, r`ab`], f: (a, b) => [a * a, a * b] },
        ];
        const prs = pairsOf(cls);
        const items = shuffle(base).slice(0, 4).map(bs => {
          const op = pick(['<', '>']);
          const ok = prs.every(([a, b]) => { const [l, rr] = bs.f(a, b); return cmpN(l, rr, op); });
          return { tex: `${bs.t[0]} ${OP[op]} ${bs.t[1]}`, ok };
        });
        const nt = items.filter(x => x.ok).length;
        if (nt < 1 || nt > 3) throw new Error('mix');
        const good = items.map((x, i) => x.ok ? NUM[i] : null).filter(Boolean);
        const ex = cls === 1 ? [-3, -2] : cls === 2 ? [2, 3] : [-2, 3];
        return { q: r`$${cond}$ 일 때, 다음 중 항상 옳은 것을 모두 고르시오.<br>${items.map((x, i) => `${NUM[i]} $${x.tex}$`).join('<br>')}`,
          a: sol([r`$a=${ex[0]},\ b=${ex[1]}$ 처럼 조건에 맞는 값을 직접 넣어 보면 판단하기 쉽습니다.`, ...items.map((x, i) => r`${NUM[i]} 는 ${x.ok ? '항상 옳습니다' : '항상 옳지는 않습니다'}.`)], good.join(', '), true) };
      },
      () => { // 문자 계수 a<0 일 때 ... (부등식 성질 응용)
        const op0 = pick(OPS), c = nzr(-5, 5, [1, -1]), k = nz(-8, 8), d = nz(-8, 8);
        const op1 = c < 0 ? FLIP[op0] : op0;
        return { q: r`$a ${OP[op0]} b$ 일 때, $${lin(c, k, 'a')}$ 와 $${lin(c, k, 'b')}$ 의 크기를 비교하여 $${lin(c, k, 'a')} \ \square\ ${lin(c, k, 'b')}$ 의 □ 안에 알맞은 부등호를 쓰시오.`,
          a: sol([r`양변에 $${c}$ 를 곱하면 $${c}a ${OP[op1]} ${c}b$ (${c < 0 ? '음수를 곱했으므로 부등호의 방향이 바뀜' : '양수이므로 방향 그대로'})`, r`양변에 $${k}$ 를 더해도 방향은 그대로입니다.`], OP[op1]) };
      }
    ]
  };
  const KOR_ = { '≥': '이상', '≤': '이하', '>': '보다 크다', '<': '보다 작다' };

  /* ═════════════ 1. 일차부등식의 풀이 ═════════════ */
  /* 해가 정수가 되도록 계수 만들기 */
  const intPair = () => {
    const x0 = R(-6, 6), a = nzr(-6, 6), c = nzr(-6, 6, [a]), b = R(-9, 9), d = a * x0 + b - c * x0;
    return { a, b, c, d };
  };
  const S1 = {
    1: [
      () => { // x + b op c
        const b = nz(-12, 12), c = R(-12, 12), op = pick(OPS);
        return solveInt(lin(1, b), `${c}`, mk(1, b), mk(0, c), op);
      },
      () => { // a x op c
        const a = nzr(-8, 8, [1, -1]), x0 = R(-6, 6), c = a * x0 + (Math.random() < 0.5 ? 0 : R(1, abs(a) - 1) * pick([1, -1])), op = pick(OPS);
        return solveInt(lin(a, 0), `${c}`, mk(a, 0), mk(0, c), op);
      },
      () => { // a x + b op c
        const a = nzr(-6, 6, [1, -1]), x0 = R(-6, 6), b = nz(-9, 9), c = a * x0 + b, op = pick(OPS);
        return solveInt(lin(a, b), `${c}`, mk(a, b), mk(0, c), op);
      },
      () => { // 수직선 표시
        const a = nzr(-5, 5), x0 = R(-6, 6), b = nz(-9, 9), c = a * x0 + b, op = pick(OPS);
        const L = mk(a, b), Rr = mk(0, c), sl = solveL(L, Rr, op); check(L, Rr, op, sl);
        return { q: r`일차부등식 $${lin(a, b)} ${OP[op]} ${c}$ 의 해를 수직선 위에 나타낼 때, 점의 종류(○ 또는 ●)와 화살표의 방향을 말하시오.`,
          a: sol([...solveSteps(op, sl), r`해가 $${ansX(sl.s, sl.op2)}$ 이므로 $${ftex(sl.s)}$ 는 ${(sl.op2 === '≤' || sl.op2 === '≥') ? '해에 포함되므로 속이 찬 점(●)' : '해에 포함되지 않으므로 속이 빈 점(○)'}으로 나타냅니다.`], `${(sl.op2 === '≤' || sl.op2 === '≥') ? '●' : '○'}, ${(sl.op2 === '>' || sl.op2 === '≥') ? '오른쪽' : '왼쪽'} 화살표`, true) };
      }
    ],
    2: [
      () => { // a x + b op c x + d
        const { a, b, c, d } = intPair(), op = pick(OPS);
        return solveInt(lin(a, b), lin(c, d), mk(a, b), mk(c, d), op);
      },
      () => { // a(x+b) op c
        const a = nzr(-5, 5, [1, -1]), b = nz(-5, 5), x0 = R(-5, 5), c = a * (x0 + b) + pick([0, 0, 1, -1]), op = pick(OPS);
        const L = mk(a, a * b), Rr = mk(0, c);
        return solveInt(pstr(a, lin(1, b)), `${c}`, L, Rr, op, [r`괄호를 풀면 $${lin(a, a * b)} ${OP[op]} ${c}$`]);
      },
      () => { // a(x+b) op c(x+d)
        const a = nzr(-4, 4, [1, -1]), c = nzr(-4, 4, [a, 1, -1]), b = nz(-5, 5), d = nz(-5, 5), op = pick(OPS);
        return solveInt(pstr(a, lin(1, b)), pstr(c, lin(1, d)), mk(a, a * b), mk(c, c * d), op, [r`양변의 괄호를 풀면 $${lin(a, a * b)} ${OP[op]} ${lin(c, c * d)}$`]);
      },
      () => { // 가장 작은/큰 정수 해
        const { a, b, c, d } = intPair(), op = pick(OPS);
        const L = mk(a, b), Rr = mk(c, d), sl = solveL(L, Rr, op); check(L, Rr, op, sl);
        if (sl.s.d === 1 && Math.random() < 0.5) throw new Error('prefer fraction');
        const e = extremeInt(sl.s, sl.op2);
        for (let t = -60; t <= 60; t++) { // 완전탐색 점검
          const ok = cmpF(evL(L, F(t)), evL(Rr, F(t)), op);
          if (e.kind === '작은' && t < e.v && ok) throw new Error('bf');
          if (e.kind === '큰' && t > e.v && ok) throw new Error('bf');
        }
        return { q: r`부등식 $${lin(a, b)} ${OP[op]} ${lin(c, d)}$ 을 만족하는 정수 $x$ 중 가장 ${e.kind} 값을 구하시오.`,
          a: sol([...solveSteps(op, sl), r`$${ansX(sl.s, sl.op2)}$ 를 만족하는 정수 중 가장 ${e.kind} 값은 $${e.v}$ 입니다.`], `${e.v}`) };
      },
      () => { // 수직선 설명
        const { a, b, c, d } = intPair(), op = pick(OPS);
        const L = mk(a, b), Rr = mk(c, d), sl = solveL(L, Rr, op); check(L, Rr, op, sl);
        return { q: r`일차부등식 $${lin(a, b)} ${OP[op]} ${lin(c, d)}$ 의 해를 수직선 위에 나타낼 때, 점의 종류(○ 또는 ●)와 화살표의 방향을 말하시오.`,
          a: sol([...solveSteps(op, sl)], `${(sl.op2 === '≤' || sl.op2 === '≥') ? '●' : '○'}, ${(sl.op2 === '>' || sl.op2 === '≥') ? '오른쪽' : '왼쪽'} 화살표`, true) };
      }
    ],
    3: [
      () => { // 분수 계수
        const p = pick([2, 3, 4, 5, 6]), q = pick([2, 3, 4, 6].filter(v => v !== p)), a1 = nzr(-3, 4), a2 = nzr(-3, 4), b1 = nz(-6, 6), b2 = nz(-6, 6), s2 = pick([1, -1]);
        const e = R(-4, 4), rk = pick([0, 0, 1, -1]), op = pick(OPS);
        const L = { k: fadd(F(a1, p), F(s2 * a2, q)), c: fadd(F(b1, p), F(s2 * b2, q)) }, Rr = mk(rk, e);
        const M = lcm(p, q), LL = scale(L, M), RR = scale(Rr, M);
        const Ltx = r`\dfrac{${lin(a1, b1)}}{${p}} ${s2 > 0 ? '+' : '-'} \dfrac{${lin(a2, b2)}}{${q}}`, Rtx = lin(rk, e);
        const pre = [r`양변에 분모 $${p}$, $${q}$ 의 최소공배수 $${M}$ 를 곱해 분모를 없애면 $${pstr(M / p, lin(a1, b1))}${s2 > 0 ? '+' : '-'}${pstr(M / q, lin(a2, b2))} ${OP[op]} ${pstr(M, Rtx)}$ 이고, 괄호를 풀어 정리하면 $${ltx(LL.k, LL.c)} ${OP[op]} ${ltx(RR.k, RR.c)}$`];
        const sl = solveL(LL, RR, op); check(L, Rr, op, sl);
        return { q: r`일차부등식 $${Ltx} ${OP[op]} ${Rtx}$ 을 푸시오.`, a: sol([...pre, ...solveSteps(op, sl)], ansX(sl.s, sl.op2)) };
      },
      () => { // 소수 계수
        const k1 = R(1, 9), c1 = nz(-9, 9), k2 = R(1, 9), c2 = nz(-9, 9), op = pick(OPS);
        if (k1 === k2) throw new Error('same');
        const dec = n => `${n < 0 ? '-' : ''}${(abs(n) / 10).toString()}`;
        const decL = (k, c) => `${dec(k)}x${c < 0 ? '-' : '+'}${(abs(c) / 10).toString()}`;
        const L = { k: F(k1, 10), c: F(c1, 10) }, Rr = { k: F(k2, 10), c: F(c2, 10) };
        const LL = scale(L, 10), RR = scale(Rr, 10), sl = solveL(LL, RR, op); check(L, Rr, op, sl);
        return { q: r`일차부등식 $${decL(k1, c1)} ${OP[op]} ${decL(k2, c2)}$ 을 푸시오.`,
          a: sol([r`양변에 $10$ 을 곱해 계수를 정수로 만들면 $${ltx(LL.k, LL.c)} ${OP[op]} ${ltx(RR.k, RR.c)}$`, ...solveSteps(op, sl)], ansX(sl.s, sl.op2)) };
      },
      () => { // 분수 = 괄호
        const p = pick([2, 3, 4, 5]), a = nzr(-8, 8), b = nzr(-4, 4), c = nz(-4, 4), op = pick(OPS);
        const L = { k: F(1, p), c: F(-a, p) }, Rr = mk(b, b * c);
        const M = p, LL = scale(L, M), RR = scale(Rr, M);
        const sl = solveL(LL, RR, op); check(L, Rr, op, sl);
        return { q: r`일차부등식 $\dfrac{${lin(1, -a)}}{${p}} ${OP[op]} ${pstr(b, lin(1, c))}$ 을 푸시오.`,
          a: sol([r`양변에 $${p}$ 를 곱하고 괄호를 풀면 $${ltx(LL.k, LL.c)} ${OP[op]} ${ltx(RR.k, RR.c)}$`, ...solveSteps(op, sl)], ansX(sl.s, sl.op2)) };
      },
      () => { // 해가 주어질 때 상수 구하기
        const a = nzr(-5, 5), t = nz(-6, 6), b = nz(-9, 9), c = a * t + b, op = pick(OPS), op2 = a < 0 ? FLIP[op] : op;
        return { q: r`일차부등식 $ax${sg(b)} ${OP[op]} ${c}$ 의 해가 $x ${OP[op2]} ${t}$ 일 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`이항하면 $ax ${OP[op]} ${c - b}$`, a < 0 ? r`해의 부등호가 처음과 반대 방향이므로 $a$ 는 음수입니다. 양변을 $a$ 로 나누면 $x ${OP[op2]} \dfrac{${c - b}}{a}$`
            : r`해의 부등호가 처음과 같은 방향이므로 $a$ 는 양수입니다. 양변을 $a$ 로 나누면 $x ${OP[op2]} \dfrac{${c - b}}{a}$`, r`$\dfrac{${c - b}}{a}=${t}$ 이므로 $a=${a}$`], `a=${a}`) };
      },
      () => { // 문자 계수 부등식 (a<0 또는 a>0)
        const neg = Math.random() < 0.5, op = pick(OPS), b = nz(-9, 9);
        const res = neg ? FLIP[op] : op, bt = b < 0 ? `-\\dfrac{${-b}}{a}` : `\\dfrac{${b}}{a}`;
        for (const av of (neg ? [-1, -2, -3] : [1, 2, 3])) { // 표본 점검
          const x = F(b, av); for (const p of [x, fadd(x, F(1)), fsub(x, F(1))]) if (cmpF(fmul(F(av), p), F(b), op) !== cmpF(p, x, res)) throw new Error('chk');
        }
        return { q: r`$a ${OP[neg ? '<' : '>']} 0$ 일 때, 부등식 $ax ${OP[op]} ${b}$ 를 푸시오.`,
          a: sol([r`$a$ 는 ${neg ? '음수' : '양수'}이므로 양변을 $a$ 로 나눌 때 부등호의 방향이 ${neg ? '<strong>바뀝니다.</strong>' : '그대로입니다.'}`], `x ${OP[res]} ${bt}`) };
      }
    ]
  };

  /* ═════════════ 2. 일차부등식의 활용 ═════════════ */
  const S2 = {
    1: [
      () => { // 어떤 정수 문제
        const a = R(2, 9), b = R(1, 12), sgn1 = pick([1, -1]), c = R(1, 40), op = pick(OPS);
        const L = mk(a, sgn1 * b), Rr = mk(0, c), sl = solveL(L, Rr, op); check(L, Rr, op, sl);
        const e = extremeInt(sl.s, sl.op2);
        const word = { '≥': '이상', '≤': '이하', '>': '보다 크다', '<': '보다 작다' }[op];
        const verb = sgn1 > 0 ? `에 ${b}를 더한 수` : `에서 ${b}를 뺀 수`;
        const tail = (op === '≥' || op === '≤') ? `${c} ${word}이다` : `${c}${word}`;
        for (let t = -80; t <= 80; t++) { const ok = cmpN(a * t + sgn1 * b, c, op); if (e.kind === '작은' && t < e.v && ok) throw new Error('bf'); if (e.kind === '큰' && t > e.v && ok) throw new Error('bf'); }
        return { q: r`어떤 정수 $x$ 의 ${a}배${verb}가 ${tail}. 이를 만족하는 가장 ${e.kind} 정수 $x$ 를 구하시오.`,
          a: sol([r`부등식을 세우면 $${lin(a, sgn1 * b)} ${OP[op]} ${c}$`, ...solveSteps(op, sl), r`가장 ${e.kind} 정수는 $${e.v}$ 입니다.`], `${e.v}`) };
      },
      () => { // 최대 개수 (예산)
        const p = pick([300, 500, 600, 700, 800, 1200, 1500]), M = p * R(3, 12) + (Math.random() < 0.7 ? R(1, p - 1) : 0), n = Math.floor(M / p);
        const item = pick(['연필', '공책', '지우개', '사탕', '과자']);
        return { q: r`한 개에 ${p}원인 ${item}을 $x$ 개 사려고 합니다. ${M}원으로 살 수 있는 ${item}은 최대 몇 개입니까?`,
          a: sol([r`$${p}x \le ${M}$ 이므로 $x \le \dfrac{${M}}{${p}}=${ftex(F(M, p))}$`, r`$x$ 는 자연수이므로 가장 큰 $x$ 는 $${n}$ 입니다.`], `${n}개`, true) };
      },
      () => { // 자연수 해의 개수
        const a = R(2, 7), b = R(-8, 8), op = pick(['<', '≤']), x0 = R(2, 9), c = a * x0 + b + pick([0, 1, 2]);
        const L = mk(a, b), Rr = mk(0, c), sl = solveL(L, Rr, op); check(L, Rr, op, sl);
        let cnt = 0; for (let t = 1; t <= 200; t++) if (cmpN(a * t + b, c, op)) cnt++;
        if (cnt < 1 || cnt > 12) throw new Error('count');
        return { q: r`부등식 $${lin(a, b)} ${OP[op]} ${c}$ 을 만족하는 자연수 $x$ 의 개수를 구하시오.`,
          a: sol([...solveSteps(op, sl), r`이를 만족하는 자연수는 $1$ 부터 $${cnt}$ 까지이므로 모두 ${cnt}개입니다.`], `${cnt}개`, true) };
      }
    ],
    2: [
      () => { // 상자 + 개수
        const p = pick([400, 500, 600, 800, 900]), q = pick([1000, 1500, 2000, 2500, 3000]), M = q + p * R(4, 14) + (Math.random() < 0.7 ? R(1, p - 1) : 0), n = Math.floor((M - q) / p);
        const item = pick(['과자', '초콜릿', '쿠키', '사과']);
        return { q: r`한 개에 ${p}원인 ${item}을 $x$ 개 사서 ${q}원짜리 상자에 담으려고 합니다. 전체 금액을 ${M}원 이하로 하려면 ${item}을 최대 몇 개까지 살 수 있습니까?`,
          a: sol([r`$${p}x+${q} \le ${M}$ 이므로 $${p}x \le ${M - q}$`, r`$x \le ${ftex(F(M - q, p))}$ 에서 $x$ 는 자연수이므로 최댓값은 $${n}$ 입니다.`], `${n}개`, true) };
      },
      () => { // 평균
        const cnt = pick([3, 4, 5]), sc = Array.from({ length: cnt }, () => R(55, 100)), m = R(70, 92), s = sc.reduce((u, v) => u + v, 0);
        const need = m * (cnt + 1) - s;
        if (need > 100 || need < 40) throw new Error('rng');
        for (let t = 0; t <= 100; t++) if ((s + t) / (cnt + 1) >= m && t < need) throw new Error('bf');
        return { q: r`시험에서 ${cnt}번의 점수가 각각 ${sc.join('점, ')}점이었습니다. ${cnt + 1}번째 시험까지의 평균이 ${m}점 이상이 되려면 ${cnt + 1}번째 시험에서 최소 몇 점을 받아야 합니까?`,
          a: sol([r`${cnt + 1}번째 점수를 $x$ 점이라 하면 $\dfrac{${sc.join('+')}+x}{${cnt + 1}} \ge ${m}$`, r`양변에 ${cnt + 1}을 곱하면 $${s}+x \ge ${m * (cnt + 1)}$ 이므로 $x \ge ${need}$`], `${need}점`, true) };
      },
      () => { // 직사각형 둘레
        const k = R(3, 12), xm = R(4, 15), L = 2 * (xm + k);
        return { q: r`세로의 길이가 ${k} cm 인 직사각형의 둘레의 길이를 ${L} cm 이하로 하려고 합니다. 가로의 길이는 최대 몇 cm 까지 가능합니까?`,
          a: sol([r`가로를 $x$ cm 라 하면 $2(x+${k}) \le ${L}$`, r`$x+${k} \le ${L / 2}$ 이므로 $x \le ${xm}$`], `${xm} cm`, true) };
      },
      () => { // 직사각형 넓이
        const k = R(3, 9), xm = R(3, 12), A = k * xm;
        return { q: r`세로의 길이가 ${k} cm 인 직사각형의 넓이를 ${A} cm² 이상으로 하려고 합니다. 가로의 길이는 최소 몇 cm 이어야 합니까?`,
          a: sol([r`가로를 $x$ cm 라 하면 $${k}x \ge ${A}$`, r`양변을 ${k}로 나누면 $x \ge ${xm}$`], `${xm} cm`, true) };
      },
      () => { // 요금 비교 (분당)
        const q = pick([20, 30, 40]), P = pick([2000, 3000, 4000, 5000]), rr = q + pick([10, 20, 25, 30]), n = Math.floor(P / (rr - q)) + 1;
        for (let t = 0; t <= 600; t++) { const ok = P + q * t < rr * t; if (ok && t < n) throw new Error('bf'); }
        return { q: r`A 요금제는 기본요금 ${P}원에 1분당 ${q}원이고, B 요금제는 기본요금 없이 1분당 ${rr}원입니다. A 요금제가 더 유리하려면 통화 시간이 몇 분 보다 길어야 하는지 구하시오. (정수 분 중 가장 작은 값)`,
          a: sol([r`통화 시간을 $x$ 분이라 하면 $${P}+${q}x \lt ${rr}x$`, r`$${P} \lt ${rr - q}x$ 이므로 $x \gt ${ftex(F(P, rr - q))}$`, r`이를 만족하는 가장 작은 정수는 $${n}$ 입니다.`], `${n}분`, true) };
      }
    ],
    3: [
      () => { // 거리·속력·시간
        const spd = pick([[3, 5], [4, 6], [3, 6], [2, 4], [4, 5], [5, 10]]), a = Math.min(...spd), b = Math.max(...spd);
        const Dm = lcm(a, b) * R(1, 3), x0 = R(1, Dm - 1), T = fadd(F(x0, a), F(Dm - x0, b));
        const slow = Math.random() < 0.5; // 처음 x km 를 느린 속도로
        const sa = slow ? a : b, sb = slow ? b : a;
        const Tx = fadd(F(x0, sa), F(Dm - x0, sb));
        // x/sa + (D-x)/sb <= Tx  → slow: x <= x0 (최대) / fast: x >= x0 (최소)
        for (let t = 0; t <= Dm; t++) { const ok = sgn(fsub(fadd(F(t, sa), F(Dm - t, sb)), Tx)) <= 0; if (slow && t > x0 && ok) throw new Error('bf'); if (!slow && t < x0 && ok) throw new Error('bf'); }
        const kind = slow ? '최대' : '최소';
        return { q: r`${Dm} km 를 가는 데 처음 $x$ km 는 시속 ${sa} km 로, 나머지는 시속 ${sb} km 로 갔더니 ${slow ? '' : '걸린 시간이 '}전체 ${ftex(Tx)} 시간 이내에 도착했습니다. 처음에 시속 ${sa} km 로 간 거리 $x$ 의 ${kind}값은 몇 km 입니까?${slow ? '' : ' (단, 시속 ' + sa + ' km 로 간 거리가 이만큼 이상이어야 한다는 뜻입니다)'}`,
          a: sol([r`(시간)=(거리)÷(속력) 이므로 $\dfrac{x}{${sa}}+\dfrac{${Dm}-x}{${sb}} \le ${ftex(Tx)}$`, r`양변에 ${lcm(sa, sb)}을 곱하면 $${lcm(sa, sb) / sa}x+${lcm(sa, sb) / sb}(${Dm}-x) \le ${ftex(fmul(Tx, F(lcm(sa, sb))))}$`, r`정리하면 $x ${slow ? OP['≤'] : OP['≥']} ${x0}$ 입니다.`], `${x0} km`, true) };
      },
      () => { // 정가·이익
        const base = pick([10000, 20000, 25000, 40000, 50000]), pRate = pick([20, 30, 40, 50]), x0 = pick([5, 10, 15, 20, 25]);
        const priceN = base * (100 + pRate), gainN = priceN * (100 - x0);
        if (gainN % 10000 !== 0) throw new Error('int');
        const gain = gainN / 10000 - base;
        if (gain <= 0) throw new Error('gain');
        for (let t = 0; t <= 100; t++) { const ok = base * (100 + pRate) * (100 - t) / 10000 - base >= gain - 1e-9; if (ok && t > x0) throw new Error('bf'); }
        return { q: r`원가가 ${base}원인 상품에 ${pRate}%의 이익을 붙여 정가를 정했습니다. 이 상품을 정가에서 $x$ % 할인하여 팔아도 ${gain}원 이상의 이익이 남게 하려면 $x$ 의 최댓값은 얼마입니까?`,
          a: sol([r`정가는 $${base}\times\dfrac{${100 + pRate}}{100}=${base * (100 + pRate) / 100}$ (원)`, r`할인한 가격은 $${base * (100 + pRate) / 100}\left(1-\dfrac{x}{100}\right)$ 이므로 $${base * (100 + pRate) / 100}\left(1-\dfrac{x}{100}\right)-${base} \ge ${gain}$`, r`정리하면 $x \le ${x0}$ 이므로 최댓값은 ${x0}% 입니다.`], `${x0}%`, true) };
      },
      () => { // 연속하는 정수
        const k = pick([3, 4]), N = R(40, 120), kind = pick(['정수', '짝수', '홀수']);
        const step = kind === '정수' ? 1 : 2;
        // 가장 작은 수 x : k 개 합 = k x + step*(k(k-1)/2)
        const add = step * k * (k - 1) / 2;
        let best = null;
        for (let t = -50; t <= 200; t++) {
          if (kind === '짝수' && t % 2 !== 0) continue;
          if (kind === '홀수' && ((t % 2) + 2) % 2 !== 1) continue;
          if (k * t + add >= N) { best = t; break; }
        }
        if (best === null || best < 1) throw new Error('rng');
        const lst = Array.from({ length: k }, (_, i) => i === 0 ? 'x' : (kind === '정수' ? `x+${i}` : `x+${2 * i}`)).join(', ');
        return { q: r`연속하는 ${k}개의 ${kind === '정수' ? '자연수' : kind === '짝수' ? '짝수' : '홀수'}의 합이 ${N} 이상일 때, 가장 작은 수가 될 수 있는 수 중 가장 작은 값을 구하시오.`,
          a: sol([r`가장 작은 수를 $x$ 라 하면 연속하는 수는 $${lst}$ 이므로 합은 $${lin(k, add)}$`, r`$${lin(k, add)} \ge ${N}$ 이므로 $x \ge ${ftex(F(N - add, k))}$`, `이를 만족하는 ${kind === '정수' ? '자연수' : kind} 중 가장 작은 것은 $${best}$ 입니다.`], `${best}`) };
      },
      () => { // 자연수 해가 정확히 n 개일 때 상수의 범위
        const a = R(2, 5), b = nz(-6, 6), n = R(2, 5);
        const lo = a * n + b, hi = a * (n + 1) + b;
        for (const c of [lo - 1, lo, lo + 1, hi - 1, hi]) {
          let cnt = 0; for (let t = 1; t <= 100; t++) if (a * t + b <= c) cnt++;
          if ((c >= lo && c < hi) !== (cnt === n)) throw new Error('chk');
        }
        return { q: r`부등식 $${lin(a, b)} \le c$ 를 만족하는 자연수 $x$ 가 정확히 ${n}개일 때, 상수 $c$ 의 값의 범위를 구하시오.`,
          a: sol([r`$${a}x \le c${sg(-b)}$ 이므로 $x \le \dfrac{c${sg(-b)}}{${a}}$`, r`자연수 해가 $1,2,\cdots,${n}$ 로 ${n}개이려면 $${n} \le \dfrac{c${sg(-b)}}{${a}} \lt ${n + 1}$`, r`각 변에 ${a}를 곱하고 ${b}를 더하면 $${lo} \le c \lt ${hi}$`], `${lo} \\le c \\lt ${hi}`) };
      },
      () => { // 상점 비교 (배송비)
        const p = pick([1500, 2000, 2500, 3000]), q = p - pick([300, 400, 500]), s = pick([2000, 3000, 4000, 5000]);
        const n = Math.floor(s / (p - q)) + 1;
        for (let t = 0; t <= 300; t++) { const ok = q * t + s < p * t; if (ok && t < n) throw new Error('bf'); }
        return { q: r`A 가게에서는 어떤 물건이 한 개에 ${p}원이고, B 가게에서는 같은 물건이 한 개에 ${q}원이지만 배송비 ${s}원이 따로 듭니다. 물건을 몇 개 이상 살 때 B 가게가 더 유리합니까?`,
          a: sol([r`물건을 $x$ 개 산다고 하면 $${q}x+${s} \lt ${p}x$`, r`$${s} \lt ${p - q}x$ 이므로 $x \gt ${ftex(F(s, p - q))}$`, r`이를 만족하는 가장 작은 자연수는 $${n}$ 이므로 ${n}개 이상일 때 B 가게가 유리합니다.`], `${n}개 이상`, true) };
      }
    ]
  };

  Object.assign(window.GEN, { ineq: [S0, S1, S2] });
})();

  

/* 중2 문제 생성기 · 연립일차방정식
   0 미지수가 2개인 일차방정식  1 연립방정식의 풀이  2 복잡한 연립방정식·해의 개수  3 연립방정식의 활용
   모든 문제는 정수 해를 먼저 정하고 거꾸로 만들며, 만든 뒤에 해를 대입해 다시 검증합니다(틀리면 throw → makePool 이 다시 뽑음). */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, ftex, expr, par, sg, lineY, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const lcm = (a, b) => a / gcd(a, b) * b;
  const termY = b => b === 1 ? '+y' : b === -1 ? '-y' : (b > 0 ? `+${b}y` : `${b}y`);
  const lt = (a, b, c) => `${expr([[a, 'x'], [b, 'y']])}=${c}`;        // ax+by=c
  const sys = (e1, e2) => '\\begin{cases}' + e1 + '\\\\' + e2 + '\\end{cases}';
  const sysABC = (a1, b1, c1, a2, b2, c2) => sys(lt(a1, b1, c1), lt(a2, b2, c2));
  const chk = (A, B, C, p, q) => { if (A * p + B * q !== C) throw new Error('self-check failed'); };
  const dec = n => (n < 0 ? '-' : '') + (abs(n) / 10).toString();
  const T = s => '$' + s + '$';

  /* 정수 해를 갖는 연립방정식의 풀이 단계 (가감법) */
  const elimSteps = (a1, b1, c1, a2, b2, c2, p, q) => {
    const D = a1 * b2 - a2 * b1;
    if (D === 0) throw new Error('D=0');
    if (c1 * b2 - c2 * b1 !== D * p || a1 * c2 - a2 * c1 !== D * q) throw new Error('not integer solution');
    chk(a1, b1, c1, p, q); chk(a2, b2, c2, p, q);
    const s = [];
    if (b1 + b2 === 0) s.push(r`①+②를 하면 $y$ 가 없어져요. $${expr([[a1 + a2, 'x']])}=${c1 + c2}$ 이므로 $x=${p}$`);
    else if (b1 === b2) s.push(r`①−②를 하면 $y$ 가 없어져요. $${expr([[a1 - a2, 'x']])}=${c1 - c2}$ 이므로 $x=${p}$`);
    else s.push(r`①$\times ${par(b2)}$ −②$\times ${par(b1)}$ 를 하면 $y$ 의 계수가 같아져 $y$ 가 없어져요. $${expr([[D, 'x']])}=${c1 * b2 - c2 * b1}$ 이므로 $x=${p}$`);
    s.push(r`$x=${p}$ 를 ①에 대입하면 $${a1}\times ${par(p)}${termY(b1)}=${c1}$, $${expr([[b1, 'y']])}=${c1 - a1 * p}$ 이므로 $y=${q}$`);
    return s;
  };
  const ansXY = (p, q) => `x=${p},\\ y=${q}`;

  /* a1x+b1y=c1, a2x+b2y=c2 를 정수 해 (p,q) 로 만든다 (D≠0, 계수 0 없음) */
  const mkCoef = (p, q, lo = -5, hi = 5) => {
    for (let t = 0; t < 200; t++) {
      const a1 = nz(lo, hi), b1 = nz(lo, hi), a2 = nz(lo, hi), b2 = nz(lo, hi);
      if (a1 * b2 - a2 * b1 === 0) continue;
      if (a1 === a2 && b1 === b2) continue;
      return [a1, b1, a1 * p + b1 * q, a2, b2, a2 * p + b2 * q];
    }
    throw new Error('mkCoef');
  };
  const pq = (lo = -6, hi = 6) => { let p, q; do { p = R(lo, hi); q = R(lo, hi); } while (p === 0 || q === 0 || p === q); return [p, q]; };

  /* ═════════════ 0. 미지수가 2개인 일차방정식과 그 해 ═════════════ */
  const S0 = {
    1: [
      () => { // 주어진 순서쌍 중 해인 것
        const a = nz(-4, 4), b = nz(-4, 4), [p, q] = pq(-5, 5), c = a * p + b * q;
        const cands = [[p, q]];
        let guard = 0;
        while (cands.length < 4 && guard++ < 100) {
          const x = R(-5, 5), y = R(-5, 5);
          if (a * x + b * y !== c && !cands.some(z => z[0] === x && z[1] === y)) cands.push([x, y]);
        }
        if (cands.length < 4) throw new Error('cands');
        const lst = shuffle(cands);
        const names = ['①', '②', '③', '④'];
        return { q: r`다음 중 일차방정식 $${lt(a, b, c)}$ 의 해인 것을 구하시오.<br>${lst.map((z, i) => `${names[i]} $(${z[0]},\\ ${z[1]})$`).join('&nbsp;&nbsp; ')}`,
          a: sol(lst.map((z, i) => `${names[i]} $${a}\\times ${par(z[0])}${sg(b)}\\times ${par(z[1])}=${a * z[0] + b * z[1]}$` + (a * z[0] + b * z[1] === c ? ' → 해입니다.' : ' → 해가 아닙니다.')),
            `$(${p},\\ ${q})$ ${names[lst.findIndex(z => z[0] === p && z[1] === q)]}`, true) };
      },
      () => { // x = t 일 때 y
        const a = nz(-5, 5), b = pick([1, -1, 2, -2, 3, -3, 4]), t = nz(-4, 4), y = nz(-5, 5), c = a * t + b * y;
        return { q: r`일차방정식 $${lt(a, b, c)}$ 에서 $x=${t}$ 일 때, $y$ 의 값을 구하시오.`,
          a: sol([r`$x=${t}$ 를 대입하면 $${a}\times ${par(t)}${termY(b)}=${c}$`, r`$${expr([[b, 'y']])}=${c - a * t}$ 이므로 $y=${y}$`], y) };
      },
      () => { // 자연수 해
        const k = R(2, 4), n = R(8, 22), sols = [];
        for (let y = 1; n - k * y >= 1; y++) sols.push([n - k * y, y]);
        if (sols.length < 2 || sols.length > 6) throw new Error('count');
        return { q: r`$x,\ y$ 가 자연수일 때, 일차방정식 $x${termY(k)}=${n}$ 의 해를 모두 구하시오. (순서쌍 $(x,\ y)$ 로 나타내시오.)`,
          a: sol([r`$y=1,\ 2,\ 3,\ \cdots$ 를 차례로 대입하여 $x$ 가 자연수가 되는 경우를 찾아요.`, ...sols.map(([x, y]) => r`$y=${y}$ 이면 $x=${n}-${k * y}=${x}$`)], sols.map(z => `(${z[0]},\\ ${z[1]})`).join(',\\ ')) };
      },
      () => { // 해가 주어질 때 상수항
        const a = nz(-5, 5), b = nz(-5, 5), [p, q] = pq(-4, 4), k = a * p + b * q;
        return { q: r`순서쌍 $(${p},\ ${q})$ 가 일차방정식 $${expr([[a, 'x'], [b, 'y']])}=k$ 의 해일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${p},\ y=${q}$ 를 대입하면 $k=${a}\times ${par(p)}${sg(b)}\times ${par(q)}$`], k) };
      },
      () => { // y 를 x 로 나타내기 (b=±1)
        const a = nz(-6, 6), b = pick([1, -1]), c = nz(-9, 9);
        const m = F(-a * b, 1), n = F(c * b, 1); // y = (c - a x)/b
        return { q: r`일차방정식 $${lt(a, b, c)}$ 을 $y$ 에 대하여 풀어 $y=(x$ 에 대한 식$)$ 으로 나타내시오.`,
          a: sol([r`$x$ 항을 이항하면 $${expr([[b, 'y']])}=${expr([[-a, 'x'], [c, '']])}$`, b === -1 ? r`양변에 $-1$ 을 곱하면` : r`$y$ 의 계수가 $1$ 이므로 그대로 둡니다.`], lineY(m, n)) };
      }
    ],
    2: [
      () => { // 해가 주어질 때 계수
        const k = nz(-5, 5), b = nz(-5, 5), [p, q] = pq(-4, 4), c = k * p + b * q;
        return { q: r`순서쌍 $(${p},\ ${q})$ 가 일차방정식 $kx${termY(b)}=${c}$ 의 해일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${p},\ y=${q}$ 를 대입하면 $${p === 1 ? '' : p === -1 ? '-' : p}k${sg(b * q)}=${c}$`, r`$${expr([[p, 'k']])}=${c - b * q}$ 이므로 $k=${k}$`], k) };
      },
      () => { // 자연수 해의 개수
        const a = R(2, 5), b = R(2, 5);
        if (gcd(a, b) !== 1) throw new Error('gcd');
        const c = R(20, 50), sols = [];
        for (let y = 1; c - b * y >= a; y++) if ((c - b * y) % a === 0) sols.push([(c - b * y) / a, y]);
        if (sols.length < 2) throw new Error('few');
        return { q: r`$x,\ y$ 가 자연수일 때, 일차방정식 $${lt(a, b, c)}$ 의 해의 개수를 구하시오.`,
          a: sol([r`$y$ 에 $1,\ 2,\ 3,\ \cdots$ 을 대입하여 $x$ 가 자연수인 경우만 찾아요.`, `해: ${sols.map(z => `$(${z[0]},\\ ${z[1]})$`).join(', ')}`], `${sols.length}\\text{ 개}`) };
      },
      () => { // 미지수가 2개인 일차방정식이 되기 위한 조건
        const m1 = R(-4, 4), m2 = R(-4, 4);
        if (m1 === m2) throw new Error('same');
        const c = nz(-6, 6), fk = (m) => (m === 0 ? 'k' : m > 0 ? `k-${m}` : `k+${-m}`);
        return { q: r`$(${fk(m1)})x+(${fk(m2)})y=${c}$ 이 미지수가 $2$ 개인 일차방정식이 되기 위한 상수 $k$ 의 조건을 구하시오.`,
          a: sol([r`$x$ 의 계수와 $y$ 의 계수가 모두 $0$ 이 아니어야 해요.`, r`$${fk(m1)}\ne0$ 이므로 $k\ne${m1}$, $${fk(m2)}\ne0$ 이므로 $k\ne${m2}$`], r`k\ne${m1},\ k\ne${m2}`) };
      },
      () => { // x=y 인 해
        const a = nz(-5, 5), b = nz(-5, 5), t = nz(-6, 6);
        if (a + b === 0) throw new Error('zero');
        const c = (a + b) * t;
        return { q: r`일차방정식 $${lt(a, b, c)}$ 의 해 중에서 $x$ 와 $y$ 의 값이 같은 해를 구하시오.`,
          a: sol([r`$y=x$ 를 대입하면 $${a}x${termY(b).replace('y', 'x')}=${c}$`, r`$${expr([[a + b, 'x']])}=${c}$ 이므로 $x=${t}$, $y=${t}$`], `(${t},\\ ${t})`) };
      },
      () => { // y 를 x 로 나타내기 (일반)
        const a = nz(-6, 6), b = pick([2, 3, 4, 5, -2, -3, -4, -5]), c = nz(-9, 9);
        const m = F(-a, b), n = F(c, b);
        return { q: r`일차방정식 $${lt(a, b, c)}$ 을 $y$ 에 대하여 풀어 $y=(x$ 에 대한 식$)$ 으로 나타내시오.`,
          a: sol([r`$x$ 항을 이항하면 $${expr([[b, 'y']])}=${expr([[-a, 'x'], [c, '']])}$`, r`양변을 $${b}$ 로 나누면`], lineY(m, n)) };
      },
      () => { // 점이 주어질 때 상수 (두 개의 해)
        const a = nz(-4, 4), b = nz(-4, 4), c = nz(-9, 9), t = nz(-3, 3);
        if (b === 0) throw new Error('b');
        const num = c - a * t;
        if (num % b !== 0) throw new Error('int');
        const y = num / b;
        return { q: r`일차방정식 $${lt(a, b, c)}$ 의 해 $(${t},\ k)$ 에서 $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${t}$, $y=k$ 를 대입하면 $${a}\times ${par(t)}${b === 1 ? '+k' : b === -1 ? '-k' : (b > 0 ? `+${b}k` : `${b}k`)}=${c}$`, r`$${expr([[b, 'k']])}=${num}$ 이므로 $k=${y}$`], y) };
      }
    ],
    3: [
      () => { // 두 해가 주어질 때 계수
        const a = nz(-4, 4), b = nz(-4, 4), p1 = R(-4, 4), q1 = R(-4, 4), t = nz(-2, 2), c = a * p1 + b * q1;
        if (c === 0) throw new Error('c0');
        const p2 = p1 + b * t, q2 = q1 - a * t;
        if (abs(p2) > 12 || abs(q2) > 12) throw new Error('big');
        return { q: r`일차방정식 $ax+by=${c}$ 의 해가 $(${p1},\ ${q1})$ 과 $(${p2},\ ${q2})$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          a: sol([r`두 해를 각각 대입하면 $${p1 === 1 ? '' : p1 === -1 ? '-' : p1}a${termY(q1).replace('y', 'b')}=${c}$ …①`, r`$${p2 === 1 ? '' : p2 === -1 ? '-' : p2}a${termY(q2).replace('y', 'b')}=${c}$ …②`,
            ...elimSteps(p1, q1, c, p2, q2, c, a, b).map(s => s.replace(/x/g, 'a').replace(/y/g, 'b'))], `a=${a},\\ b=${b}`) };
      },
      () => { // 자연수 해에서 x+y 최댓값
        const a = R(2, 6), b = R(2, 6);
        if (gcd(a, b) !== 1) throw new Error('gcd');
        const c = R(30, 70), sols = [];
        for (let y = 1; c - b * y >= a; y++) if ((c - b * y) % a === 0) sols.push([(c - b * y) / a, y]);
        if (sols.length < 3) throw new Error('few');
        const best = Math.max(...sols.map(z => z[0] + z[1]));
        return { q: r`$x,\ y$ 가 자연수일 때, 일차방정식 $${lt(a, b, c)}$ 의 해 $(x,\ y)$ 중에서 $x+y$ 의 값이 가장 큰 것의 $x+y$ 의 값을 구하시오.`,
          a: sol([`해를 모두 구하면 ${sols.map(z => `$(${z[0]},\\ ${z[1]})$`).join(', ')}`, `각각의 $x+y$ 는 ${sols.map(z => `$${z[0] + z[1]}$`).join(', ')}`], best) };
      },
      () => { // x+y=s 인 해
        const a = nz(-5, 5), b = nz(-5, 5), [p, q] = pq(-6, 6);
        if (a === b) throw new Error('a=b');
        const c = a * p + b * q, s = p + q;
        return { q: r`일차방정식 $${lt(a, b, c)}$ 의 해 $(x,\ y)$ 중에서 $x+y=${s}$ 를 만족시키는 것을 구하시오.`,
          a: sol([r`$y=${s}-x$ 를 대입하면 $${a}x${sg(b)}(${s}-x)=${c}$`, r`$${expr([[a - b, 'x']])}=${c - b * s}$ 이므로 $x=${p}$, $y=${s}-${par(p)}=${q}$`], `(${p},\\ ${q})`) };
      },
      () => { // 문자 포함 식에서 y 를 x 로 나타낸 뒤 조건
        const a = R(2, 5), b = R(2, 5), c = R(10, 40);
        if (gcd(a, b) !== 1) throw new Error('gcd');
        const sols = [];
        for (let x = 1; a * x < c; x++) if ((c - a * x) % b === 0) sols.push([x, (c - a * x) / b]);
        if (sols.length < 2) throw new Error('few');
        const idx = R(0, sols.length - 1), tgt = sols[idx];
        return { q: r`$x,\ y$ 가 자연수일 때, 일차방정식 $${lt(a, b, c)}$ 을 만족하는 $x$ 중에서 $y=${tgt[1]}$ 인 $x$ 의 값을 구하시오.`,
          a: sol([r`$y=${tgt[1]}$ 를 대입하면 $${expr([[a, 'x']])}${sg(b * tgt[1])}=${c}$`, r`$${expr([[a, 'x']])}=${c - b * tgt[1]}$ 이므로 $x=${tgt[0]}$`], tgt[0]) };
      }
    ]
  };

  /* ═════════════ 1. 연립방정식의 풀이 ═════════════ */
  const S1 = {
    1: [
      () => { // 더하거나 빼서 한 문자 없애기
        const [p, q] = pq(-6, 6), b1 = nz(-4, 4), a1 = nz(-4, 4), a2 = nz(-4, 4), sgn = pick([1, -1]);
        const b2 = sgn * b1;
        if (a1 * b2 - a2 * b1 === 0 || (a1 === a2 && b1 === b2)) throw new Error('D');
        const c1 = a1 * p + b1 * q, c2 = a2 * p + b2 * q;
        return { q: r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 을 푸시오.`, a: sol(elimSteps(a1, b1, c1, a2, b2, c2, p, q), ansXY(p, q)) };
      },
      () => { // 대입법 y = mx + n
        const [p, q] = pq(-5, 5), m = nz(-3, 3), n = q - m * p, a2 = nz(-4, 4), b2 = nz(-4, 4);
        const c2 = a2 * p + b2 * q;
        if (a2 + b2 * m === 0 || n === 0) throw new Error('bad');
        const e1 = `y=${expr([[m, 'x'], [n, '']])}`;
        return { q: r`연립방정식 $${sys(e1, lt(a2, b2, c2))}$ 을 푸시오.`,
          a: sol([r`첫째 식을 둘째 식에 대입합니다. $${a2}x${sg(b2)}(${expr([[m, 'x'], [n, '']])})=${c2}$`, r`정리하면 $${expr([[a2 + b2 * m, 'x']])}=${c2 - b2 * n}$ 이므로 $x=${p}$`, r`$y=${m}\times ${par(p)}${sg(n)}=${q}$`], ansXY(p, q)) };
      },
      () => { // 일반 가감법
        const [p, q] = pq(-5, 5), [a1, b1, c1, a2, b2, c2] = mkCoef(p, q, -4, 4);
        return { q: r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 을 푸시오.`, a: sol(elimSteps(a1, b1, c1, a2, b2, c2, p, q), ansXY(p, q)) };
      },
      () => { // x = ... 꼴 대입
        const [p, q] = pq(-5, 5), m = nz(-3, 3), n = p - m * q, a2 = nz(-4, 4), b2 = nz(-4, 4), c2 = a2 * p + b2 * q;
        if (a2 * m + b2 === 0 || n === 0) throw new Error('bad');
        return { q: r`연립방정식 $${sys(`x=${expr([[m, 'y'], [n, '']])}`, lt(a2, b2, c2))}$ 을 푸시오.`,
          a: sol([r`첫째 식을 둘째 식에 대입합니다. $${a2}(${expr([[m, 'y'], [n, '']])})${termY(b2)}=${c2}$`, r`정리하면 $${expr([[a2 * m + b2, 'y']])}=${c2 - a2 * n}$ 이므로 $y=${q}$`, r`$x=${m}\times ${par(q)}${sg(n)}=${p}$`], ansXY(p, q)) };
      }
    ],
    2: [
      () => { // 일반 + x+y, x-y, xy 값
        const [p, q] = pq(-6, 6), [a1, b1, c1, a2, b2, c2] = mkCoef(p, q, -5, 5);
        const kind = pick(['x+y', 'x-y', 'xy']);
        const v = kind === 'x+y' ? p + q : kind === 'x-y' ? p - q : p * q;
        const lab = kind === 'xy' ? 'xy' : kind;
        return { q: r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 의 해가 $x=a,\ y=b$ 일 때, $${kind === 'xy' ? 'ab' : kind.replace('x', 'a').replace('y', 'b')}$ 의 값을 구하시오.`,
          a: sol([...elimSteps(a1, b1, c1, a2, b2, c2, p, q), r`따라서 $a=${p},\ b=${q}$ 이므로 $${kind === 'xy' ? `ab=${p}\\times ${par(q)}` : kind === 'x+y' ? `a+b=${p}${sg(q)}` : `a-b=${p}-${par(q)}`}=${v}$`], v) };
      },
      () => { // 해가 주어질 때 두 상수
        const [p, q] = pq(-4, 4), a = nz(-4, 4), b = nz(-4, 4), m = nz(-4, 4), n = nz(-4, 4);
        const c1 = a * p + m * q, c2 = n * p + b * q; // ax+my=c1, nx+by=c2
        return { q: r`연립방정식 $${sys(`ax${termY(m)}=${c1}`, `${expr([[n, 'x']])}+by=${c2}`.replace('+-', '-'))}$ 의 해가 $x=${p},\ y=${q}$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          a: sol([r`$x=${p},\ y=${q}$ 를 첫째 식에 대입하면 $${p === 1 ? '' : p === -1 ? '-' : p}a${sg(m * q)}=${c1}$ 이므로 $a=${a}$`, r`둘째 식에 대입하면 $${n}\times ${par(p)}${q === 1 ? '+b' : q === -1 ? '-b' : (q > 0 ? `+${q}b` : `${q}b`)}=${c2}$ 이므로 $b=${b}$`], `a=${a},\\ b=${b}`) };
      },
      () => { // 두 연립방정식의 해가 같을 때
        const [p, q] = pq(-4, 4), [a1, b1, c1, a2, b2, c2] = mkCoef(p, q, -4, 4), k = nz(-4, 4), l = nz(-4, 4);
        const u1 = k * p - q, u2 = p + l * q;
        return { q: r`두 연립방정식 $${sys(lt(a1, b1, c1), `kx-y=${u1}`)}$, $${sys(lt(a2, b2, c2), `x${termY(l)}=${u2}`)}$ 의 해가 서로 같을 때, 상수 $k,\ l$ 의 값을 구하시오.`,
          a: sol([r`$k,\ l$ 이 없는 두 식으로 연립방정식을 풀어요. $${sysABC(a1, b1, c1, a2, b2, c2)}$`, ...elimSteps(a1, b1, c1, a2, b2, c2, p, q), r`$x=${p},\ y=${q}$ 를 $kx-y=${u1}$ 에 대입하면 $k=${k}$`, r`$x${termY(l)}=${u2}$ 에 대입하면 $l=${l}$`], `k=${k},\\ l=${l}`) };
      },
      () => { // 세 번째 식도 같은 해
        const [p, q] = pq(-4, 4), [a1, b1, c1, a2, b2, c2] = mkCoef(p, q, -4, 4), k = nz(-4, 4), m = nz(-4, 4);
        const n = k * p + m * q;
        return { q: r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 의 해가 일차방정식 $kx${termY(m)}=${n}$ 의 해이기도 할 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([...elimSteps(a1, b1, c1, a2, b2, c2, p, q), r`해 $x=${p},\ y=${q}$ 를 $kx${termY(m)}=${n}$ 에 대입하면 $${p === 1 ? '' : p === -1 ? '-' : p}k${sg(m * q)}=${n}$`, r`$${expr([[p, 'k']])}=${n - m * q}$ 이므로 $k=${k}$`], k) };
      }
    ],
    3: [
      () => { // 비례식 x:y = m:n
        const m = R(1, 5), n = R(1, 5);
        if (m === n || gcd(m, n) !== 1) throw new Error('ratio');
        const t = R(1, 4), p = m * t, q = n * t, a = nz(-4, 4), b = nz(-4, 4), c = a * p + b * q;
        if (a * m + b * n === 0) throw new Error('zero');
        return { q: r`연립방정식 $${sys(`x:y=${m}:${n}`, lt(a, b, c))}$ 을 푸시오.`,
          a: sol([r`비례식 $x:y=${m}:${n}$ 에서 $${n}x=${m}y$ 이므로 $x=${m}t,\ y=${n}t$ 로 놓아요.`, r`$${a}\times ${m}t${sg(b)}\times ${n}t=${c}$ 에서 $${expr([[a * m + b * n, 't']])}=${c}$ 이므로 $t=${t}$`, r`$x=${m}\times ${t}=${p},\ y=${n}\times ${t}=${q}$`], ansXY(p, q)) };
      },
      () => { // 대칭형 ax+by, bx+ay : x+y, x-y
        const a = nz(-5, 5), b = nz(-5, 5), [p, q] = pq(-6, 6);
        if (a === b || a + b === 0) throw new Error('sym');
        const c1 = a * p + b * q, c2 = b * p + a * q, kind = pick(['x+y', 'x-y']);
        const v = kind === 'x+y' ? p + q : p - q;
        return { q: r`연립방정식 $${sys(lt(a, b, c1), lt(b, a, c2))}$ 에서 $${kind}$ 의 값을 구하시오.`,
          a: sol(kind === 'x+y'
            ? [r`①+②를 하면 $${expr([[a + b, 'x'], [a + b, 'y']])}=${c1 + c2}$`, r`양변을 $${a + b}$ 로 나누면 $x+y=${(c1 + c2) / (a + b)}$`]
            : [r`①−②를 하면 $${expr([[a - b, 'x'], [b - a, 'y']])}=${c1 - c2}$`, r`양변을 $${a - b}$ 로 나누면 $x-y=${(c1 - c2) / (a - b)}$`], v) };
      },
      () => { // a x + b y = c1, b x - a y = c2 (해 주어짐)
        const a = nz(-4, 4), b = nz(-4, 4), [p, q] = pq(-4, 4);
        const c1 = a * p + b * q, c2 = b * p - a * q;
        return { q: r`연립방정식 $${sys(`ax${termY(b).replace('y', 'y').replace(/^(\+|-)?(\d*)y$/, (m0, s, d) => m0)}=${c1}`.replace(/^ax[+-]?\d*y/, `ax${b === 1 ? '+' : b === -1 ? '-' : (b > 0 ? '+' + b : b)}y`), `bx-ay=${c2}`).replace(`ax${b > 0 ? '+' + b : b}y`, `ax+by`)}$ 의 해가 $x=${p},\ y=${q}$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`.replace(/ax[+-]?\d*y=/, 'ax+by='),
          a: sol([r`$x=${p},\ y=${q}$ 를 대입하면 $${sys(`${p === 1 ? '' : p === -1 ? '-' : p}a${q === 1 ? '+b' : q === -1 ? '-b' : (q > 0 ? `+${q}b` : `${q}b`)}=${c1}`, `${p === 1 ? '' : p === -1 ? '-' : p}b${q === 1 ? '-a' : q === -1 ? '+a' : (-q > 0 ? `+${-q}a` : `${-q}a`)}=${c2}`)}$`,
            r`첫째 식 $\times ${p}$ + 둘째 식 $\times ${q}$ 를 하면 ($b$ 의 계수는 $${p * q}$, $${-p * q}$ 로 없어져요) $${expr([[p * p + q * q, 'a']])}=${c1 * p + c2 * q}$ 이므로 $a=${a}$`.replace('+ 둘째', '+ 둘째'), r`$b=${b}$`], `a=${a},\\ b=${b}`) };
      },
      () => { // 연립방정식의 해의 합·차를 이용: x+y=s, x-y=d 에서 다른 식
        const [p, q] = pq(-6, 6), s = p + q, d = p - q, a = nz(-4, 4), b = nz(-4, 4);
        return { q: r`$x+y=${s},\ x-y=${d}$ 일 때, $${expr([[a, 'x'], [b, 'y']])}$ 의 값을 구하시오.`,
          a: sol([r`두 식을 더하면 $2x=${s + d}$ 이므로 $x=${p}$`, r`$y=${s}-${par(p)}=${q}$`, r`$${a}\times ${par(p)}${sg(b)}\times ${par(q)}=${a * p + b * q}$`], a * p + b * q) };
      }
    ]
  };

  /* ═════════════ 2. 복잡한 연립방정식 · 해의 개수 ═════════════ */
  // 괄호가 있는 식 한 개: 정리한 계수 A,B 와 화면에 보일 식
  const parenEq = (p, q) => {
    const kind = pick([1, 2, 3, 4]);
    let tex, A, B, K;
    const a = nz(-4, 4), m = nz(-3, 3), n = nz(-4, 4), k = nz(-9, 9);
    if (kind === 1) { tex = `${a}(x${termY(m)})`; A = a; B = a * m; K = 0; }
    else if (kind === 2) { tex = `${a}(x${termY(m)})${sg(k)}`; A = a; B = a * m; K = k; }
    else if (kind === 3) { const b = R(1, 4); tex = `${expr([[a, 'x']])}-${b}(y${sg(m)})`; A = a; B = -b; K = -b * m; }
    else { tex = `${a}(x${sg(m)})${termY(n)}`; A = a; B = n; K = a * m; }
    if (A === 0 || B === 0) throw new Error('zero');
    const rhs = A * p + B * q + K;
    return { tex: `${tex}=${rhs}`, A, B, C: A * p + B * q, how: r`괄호를 풀어 정리하면 $${lt(A, B, A * p + B * q)}$` };
  };
  const plainEq = (p, q, lo = -5, hi = 5) => {
    const a = nz(lo, hi), b = nz(lo, hi);
    return { tex: lt(a, b, a * p + b * q), A: a, B: b, C: a * p + b * q, how: '' };
  };
  const fracEq = (p, q) => {
    const d1 = R(2, 6), d2 = R(2, 6), m1 = R(1, 3), m2 = R(1, 3), s = pick([1, -1]);
    const L = lcm(d1, d2), A = m1 * L / d1, B = s * m2 * L / d2;
    const numX = m => m === 1 ? 'x' : `${m}x`, numY = m => m === 1 ? 'y' : `${m}y`;
    // 해를 d 의 배수로 만들어 우변이 정수가 되도록
    const val = (m1 * p) / d1 + s * (m2 * q) / d2;
    if (!Number.isInteger(val) || A === 0 || B === 0) throw new Error('nonint');
    return { tex: r`\frac{${numX(m1)}}{${d1}}${s > 0 ? '+' : '-'}\frac{${numY(m2)}}{${d2}}=${val}`, A, B, C: L * val, how: r`양변에 $${L}$ 을 곱하면 $${lt(A, B, L * val)}$` };
  };
  const decEq = (p, q) => {
    const a = R(1, 19), b = R(1, 19), s = pick([1, -1]);
    const c10 = a * p + s * b * q;
    return { tex: `${dec(a)}x${s > 0 ? '+' : '-'}${dec(b)}y=${dec(c10)}`, A: a, B: s * b, C: c10, how: r`양변에 $10$ 을 곱하면 $${lt(a, s * b, c10)}$` };
  };
  const finish = (e1, e2, p, q, intro) => {
    const steps = [];
    [e1, e2].forEach((e, i) => { if (e.how) steps.push(`${['①', '②'][i]} ${e.how}`); });
    if (e1.how || e2.how) steps.push(r`정리한 연립방정식 $${sysABC(e1.A, e1.B, e1.C, e2.A, e2.B, e2.C)}$ 을 풀어요.`);
    steps.push(...elimSteps(e1.A, e1.B, e1.C, e2.A, e2.B, e2.C, p, q));
    return steps;
  };
  const sysFrom = (mk1, mk2, p, q) => {
    for (let t = 0; t < 100; t++) {
      try {
        const e1 = mk1(p, q), e2 = mk2(p, q);
        if (e1.A * e2.B - e2.A * e1.B === 0) continue;
        return [e1, e2];
      } catch (e) { /* 다시 */ }
    }
    throw new Error('sysFrom');
  };

  const S2 = {
    1: [
      () => { // 괄호
        const [p, q] = pq(-5, 5), [e1, e2] = sysFrom(parenEq, plainEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 분수 계수
        const [p, q] = pq(-12, 12), [e1, e2] = sysFrom(fracEq, plainEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 소수 계수
        const [p, q] = pq(-6, 6), [e1, e2] = sysFrom(decEq, plainEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 괄호 + 괄호
        const [p, q] = pq(-5, 5), [e1, e2] = sysFrom(parenEq, parenEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      }
    ],
    2: [
      () => { // A=B=C
        const [p, q] = pq(-5, 5);
        for (let t = 0; t < 100; t++) {
          const a1 = nz(-4, 4), b1 = nz(-4, 4), a2 = nz(-4, 4), c = a1 * p + b1 * q;
          if ((c - a2 * p) % q !== 0) continue;
          const b2 = (c - a2 * p) / q;
          if (b2 === 0 || a1 * b2 - a2 * b1 === 0) continue;
          return { q: r`방정식 $${expr([[a1, 'x'], [b1, 'y']])}=${expr([[a2, 'x'], [b2, 'y']])}=${c}$ 을 푸시오.`,
            a: sol([r`$A=B=C$ 꼴은 $\begin{cases}A=C\\B=C\end{cases}$ 로 바꾸어 풀어요.`, r`$${sysABC(a1, b1, c, a2, b2, c)}$`, ...elimSteps(a1, b1, c, a2, b2, c, p, q)], ansXY(p, q)) };
        }
        throw new Error('abc');
      },
      () => { // 분수 + 분수
        const [p, q] = pq(-12, 12), [e1, e2] = sysFrom(fracEq, fracEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 소수 + 괄호
        const [p, q] = pq(-5, 5), [e1, e2] = sysFrom(decEq, parenEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 소수 + 분수
        const [p, q] = pq(-10, 10), [e1, e2] = sysFrom(decEq, fracEq, p, q);
        return { q: r`연립방정식 $${sys(e1.tex, e2.tex)}$ 을 푸시오.`, a: sol(finish(e1, e2, p, q), ansXY(p, q)) };
      },
      () => { // 해의 개수 판별 (한 개 / 없다 / 무수히 많다)
        const kind = pick(['one', 'none', 'inf']);
        const a1 = nz(-4, 4), b1 = nz(-4, 4), c1 = nz(-9, 9), k = nz(-3, 3);
        let a2, b2, c2, ans, why;
        if (kind === 'inf') { a2 = k * a1; b2 = k * b1; c2 = k * c1; ans = '해가 무수히 많다'; why = r`$x,\ y$ 의 계수와 상수항의 비가 모두 같으므로 두 식은 같은 직선이에요. ($\frac{${a1}}{${a2}}=\frac{${b1}}{${b2}}=\frac{${c1}}{${c2}}$)`; }
        else if (kind === 'none') { a2 = k * a1; b2 = k * b1; do { c2 = nz(-9, 9); } while (c2 === k * c1); ans = '해가 없다'; why = r`$x,\ y$ 의 계수의 비는 같지만 상수항의 비는 달라요. 평행한 두 직선이므로 만나지 않아요.`; }
        else { do { a2 = nz(-4, 4); b2 = nz(-4, 4); } while (a1 * b2 - a2 * b1 === 0); c2 = nz(-9, 9); ans = '해가 한 개이다'; why = r`$x$ 의 계수의 비와 $y$ 의 계수의 비가 달라요. ($${a1}\times ${par(b2)}-${par(a2)}\times ${par(b1)}\ne0$)`; }
        return { q: r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 의 해는 어떻게 되는지 (해가 한 개이다 / 해가 없다 / 해가 무수히 많다) 중에서 답하시오.`,
          a: sol([why], ans, true) };
      }
    ],
    3: [
      () => { // 해가 무수히 많을 조건 (계수 한 개)
        const a1 = nz(-4, 4), b1 = nz(-4, 4), c1 = nz(-6, 6), k = pick([-3, -2, 2, 3]), t = pick(['a', 'b', 'c']);
        const A2 = k * a1, B2 = k * b1, C2 = k * c1;
        const shown = (v, nm) => t === nm ? nm : v;
        const e2 = `${t === 'a' ? 'a' : A2}x${t === 'b' ? '+by'.replace('+', B2 > 0 ? '+' : '') : termY(B2)}=${t === 'c' ? 'c' : C2}`.replace(/^(-?\d*)x/, (m0) => m0);
        const e2tex = (t === 'a' ? 'a' : (A2 === 1 ? '' : A2 === -1 ? '-' : A2)) + 'x' + (t === 'b' ? '+by' : termY(B2)) + '=' + (t === 'c' ? 'c' : C2);
        const val = t === 'a' ? A2 : t === 'b' ? B2 : C2;
        return { q: r`연립방정식 $${sys(lt(a1, b1, c1), e2tex)}$ 의 해가 무수히 많을 때, 상수 $${t}$ 의 값을 구하시오.`,
          a: sol([r`해가 무수히 많으려면 두 식이 같은 식이어야 해요. 둘째 식은 첫째 식의 $${k}$ 배예요.`, r`첫째 식의 양변에 $${k}$ 를 곱하면 $${lt(A2, B2, C2)}$`, r`따라서 $${t}=${val}$`], val) };
      },
      () => { // 해가 없을 조건
        const a1 = nz(-4, 4), b1 = nz(-4, 4), c1 = nz(-6, 6), k = pick([-3, -2, 2, 3]);
        let c2; do { c2 = nz(-12, 12); } while (c2 === k * c1);
        const A2 = k * a1, B2 = k * b1;
        const e2 = `ax${termY(B2)}=${c2}`;
        return { q: r`연립방정식 $${sys(lt(a1, b1, c1), e2)}$ 의 해가 없을 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`해가 없으려면 $x,\ y$ 의 계수의 비는 같고 상수항의 비만 달라야 해요.`, r`$\dfrac{a}{${a1}}=\dfrac{${B2}}{${b1}}=${k}$ 이므로 $a=${A2}$`, r`이때 $\dfrac{${c2}}{${c1}}\ne${k}$ 이므로 정말 해가 없어요.`], A2) };
      },
      () => { // 두 문자 동시: 해가 무수히 많을 때
        const a1 = nz(-4, 4), a = nz(-4, 4), c1 = nz(-5, 5), k = pick([-3, -2, 2, 3]);
        const bx = k * a1, ny = k * a, m = k * c1;
        const e1 = `${a1 === 1 ? '' : a1 === -1 ? '-' : a1}x+ay=${c1}`.replace('+ay', '+ay'), e2 = `bx${termY(ny)}=${m}`;
        return { q: r`연립방정식 $${sys(e1, e2)}$ 의 해가 무수히 많을 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          a: sol([r`상수항의 비가 $\dfrac{${m}}{${c1}}=${k}$ 이므로 둘째 식은 첫째 식의 $${k}$ 배예요.`, r`$y$ 의 계수: $${ny}=${k}\times a$ 이므로 $a=${a}$`, r`$x$ 의 계수: $b=${k}\times ${par(a1)}=${bx}$`], `a=${a},\\ b=${bx}`) };
      },
      () => { // 해가 없을 때 두 문자 중 하나 + 조건
        const a1 = nz(-4, 4), b1 = nz(-4, 4), c1 = nz(-5, 5), k = pick([-3, -2, 2, 3]);
        let c2; do { c2 = nz(-12, 12); } while (c2 === k * c1);
        const A2 = k * a1, B2 = k * b1;
        const e1 = `${a1 === 1 ? '' : a1 === -1 ? '-' : a1}x${termY(b1)}=${c1}`, e2 = `${A2 === 1 ? '' : A2 === -1 ? '-' : A2}x+ay=${c2}`;
        return { q: r`연립방정식 $${sys(e1, e2)}$ 의 해가 없을 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$x$ 의 계수의 비는 $\dfrac{${A2}}{${a1}}=${k}$ 이므로 $y$ 의 계수의 비도 $${k}$ 이어야 해요.`, r`$a=${k}\times ${par(b1)}=${B2}$`, r`상수항의 비 $\dfrac{${c2}}{${c1}}\ne${k}$ 이므로 조건에 맞아요.`], B2) };
      }
    ]
  };

  /* ═════════════ 3. 연립방정식의 활용 ═════════════ */
  // 활용 풀이: 문장 → 식 → 풀이
  const wsol = (intro, a1, b1, c1, a2, b2, c2, p, q, ans, mid) => sol([intro, r`연립방정식 $${sysABC(a1, b1, c1, a2, b2, c2)}$ 을 세워요.`, ...(mid ? [mid] : []), ...elimSteps(a1, b1, c1, a2, b2, c2, p, q)], ans, true);
  const ITEMS = [['연필', '자루'], ['공책', '권'], ['지우개', '개'], ['볼펜', '자루'], ['사탕', '개'], ['과자', '봉지'], ['빵', '개'], ['주스', '병']];

  const S3 = {
    1: [
      () => { // 합과 차
        const y = R(3, 30), x = y + R(2, 20);
        if ((x + y) % 2 !== (x - y) % 2) throw new Error('par');
        return { q: `두 수의 합은 ${x + y}이고 차는 ${x - y}이다. 두 수를 구하시오.`,
          a: wsol(r`큰 수를 $x$, 작은 수를 $y$ 라 해요.`, 1, 1, x + y, 1, -1, x - y, x, y, `큰 수: ${x}, 작은 수: ${y}`) };
      },
      () => { // 가격
        const [i1, i2] = shuffle(ITEMS).slice(0, 2), pr1 = R(2, 15) * 100, pr2 = R(2, 15) * 100;
        let m1, n1, m2, n2;
        for (let t = 0; t < 100; t++) { m1 = R(1, 6); n1 = R(1, 6); m2 = R(1, 6); n2 = R(1, 6); if (m1 * n2 - m2 * n1 !== 0) break; }
        if (m1 * n2 - m2 * n1 === 0 || pr1 === pr2) throw new Error('D');
        const c1 = m1 * pr1 + n1 * pr2, c2 = m2 * pr1 + n2 * pr2;
        return { q: `${i1[0]} ${m1}${i1[1]}와 ${i2[0]} ${n1}${i2[1]}를 사면 ${c1}원이고, ${i1[0]} ${m2}${i1[1]}와 ${i2[0]} ${n2}${i2[1]}를 사면 ${c2}원이다. ${i1[0]} 한 ${i1[1]}와 ${i2[0]} 한 ${i2[1]}의 가격을 각각 구하시오.`,
          a: wsol(`${i1[0]} 한 ${i1[1]}의 가격을 $x$ 원, ${i2[0]} 한 ${i2[1]}의 가격을 $y$ 원이라 해요.`, m1, n1, c1, m2, n2, c2, pr1, pr2, `${i1[0]} 한 ${i1[1]}: ${pr1}원, ${i2[0]} 한 ${i2[1]}: ${pr2}원`) };
      },
      () => { // 다리 수
        const [A, B] = pick([['닭', '소'], ['오리', '염소'], ['닭', '돼지']]), x = R(3, 20), y = R(3, 20), n = x + y, L = 2 * x + 4 * y;
        return { q: `농장에 ${A}와 ${B}가 모두 ${n}마리 있고, 다리의 수는 모두 ${L}개이다. ${A}와 ${B}는 각각 몇 마리인지 구하시오.`,
          a: wsol(`${A}를 $x$ 마리, ${B}를 $y$ 마리라 하면 ${A}는 다리가 2개, ${B}는 다리가 4개예요.`, 1, 1, n, 2, 4, L, x, y, `${A} ${x}마리, ${B} ${y}마리`) };
      },
      () => { // 입장료
        const x = R(2, 12), y = R(2, 12), a = R(2, 9) * 1000, b = R(1, a / 1000 - 1) * 1000 || 1000;
        if (a === b) throw new Error('same');
        return { q: `어른 ${x}명과 어린이 ${y}명이 입장하는 데 입장료가 모두 ${a * x + b * y}원이다. 어른 1명의 입장료가 ${a}원일 때, 이 사람들 중 어린이 한 명의 입장료는 얼마인지 구하시오. (어른과 어린이는 모두 ${x + y}명이다.)`.replace(/ \(어른과.*$/, ''),
          a: sol([r`어린이 한 명의 입장료를 $b$ 원이라 하면 $${a}\times ${x}+b\times ${y}=${a * x + b * y}$`, r`$${a * x}+${y}b=${a * x + b * y}$ 에서 $${y}b=${b * y}$ 이므로 $b=${b}$`], `${b}원`, true) };
      },
      () => { // 한 수가 다른 수의 k 배보다 m 크다
        const y = R(3, 20), k = R(2, 4), m = R(1, 9), x = k * y + m;
        return { q: `두 수의 합은 ${x + y}이고, 큰 수는 작은 수의 ${k}배보다 ${m}만큼 크다. 두 수를 구하시오.`,
          a: wsol(r`큰 수를 $x$, 작은 수를 $y$ 라 해요. 큰 수 $=$ 작은 수 $\times ${k}+${m}$ 이에요.`, 1, 1, x + y, 1, -k, m, x, y, `큰 수: ${x}, 작은 수: ${y}`) };
      }
    ],
    2: [
      () => { // 나이
        const s = R(8, 16), m = R(2, 4), k = R(1, 6), f = m * (s + k) - k;
        if (f - s < 20 || f > 55) throw new Error('age');
        return { q: `현재 아버지와 아들의 나이의 합은 ${f + s}세이다. ${k}년 후에 아버지의 나이는 아들의 나이의 ${m}배가 된다고 할 때, 현재 아버지와 아들의 나이를 각각 구하시오.`,
          a: wsol(`현재 아버지의 나이를 $x$ 세, 아들의 나이를 $y$ 세라 해요. ${k}년 후에는 각각 $x+${k}$, $y+${k}$ 세예요.`, 1, 1, f + s, 1, -m, m * k - k, f, s, `아버지 ${f}세, 아들 ${s}세`, r`$x+${k}=${m}(y+${k})$ 를 정리하면 $x-${m}y=${m * k - k}$`) };
      },
      () => { // 걷기·뛰기 (분수 방정식 → 정수)
        const v1 = pick([3, 4, 5, 6]), v2 = pick([8, 10, 12, 15]), t1 = R(1, 3), t2 = R(1, 3);
        const x = v1 * t1, y = v2 * t2, d = x + y, t = t1 + t2;
        const L = lcm(v1, v2);
        return { q: `집에서 도서관까지 가는 데, 처음에는 시속 ${v1} km로 걷다가 나머지는 시속 ${v2} km로 뛰어서 모두 ${d} km를 ${t}시간 만에 갔다. 걸은 거리와 뛴 거리를 각각 구하시오.`,
          a: wsol(`걸은 거리를 $x$ km, 뛴 거리를 $y$ km라 해요. (시간) $=$ (거리) $\\div$ (속력) 이에요.`, 1, 1, d, L / v1, L / v2, L * t, x, y, `걸은 거리 ${x} km, 뛴 거리 ${y} km`, r`$x+y=${d}$, $\dfrac{x}{${v1}}+\dfrac{y}{${v2}}=${t}$ 의 둘째 식 양변에 $${L}$ 을 곱하면 $${expr([[L / v1, 'x'], [L / v2, 'y']])}=${L * t}$`) };
      },
      () => { // 점수
        const n = R(10, 25), x = R(n - 8, n - 2), y = n - x, a = pick([4, 5, 10]), b = R(1, 3);
        const S = a * x - b * y;
        return { q: `${n}문제로 이루어진 시험에서 한 문제를 맞히면 ${a}점을 얻고 틀리면 ${b}점을 잃는다. 모든 문제에 답하여 ${S}점을 얻었을 때, 맞힌 문제와 틀린 문제의 수를 각각 구하시오.`,
          a: wsol(`맞힌 문제를 $x$ 개, 틀린 문제를 $y$ 개라 해요.`, 1, 1, n, a, -b, S, x, y, `맞힌 문제 ${x}개, 틀린 문제 ${y}개`) };
      },
      () => { // 증감 퍼센트
        const x = R(2, 10) * 20, y = R(2, 10) * 20, a = pick([5, 10, 20, 25]), b = pick([5, 10, 20, 25]);
        const dlt = (a * x - b * y) / 100;
        if (!Number.isInteger(dlt) || x + y < 100) throw new Error('int');
        const kind = dlt > 0 ? `${dlt}명 증가` : dlt < 0 ? `${-dlt}명 감소` : '변화가 없었다';
        if (dlt === 0) throw new Error('zero');
        return { q: `작년 어느 학교의 전체 학생 수는 ${x + y}명이었다. 올해는 작년에 비해 남학생이 ${a}% 증가하고 여학생이 ${b}% 감소하여 전체 학생 수는 ${kind}했다. 작년의 남학생 수와 여학생 수를 각각 구하시오.`.replace('변화가 없었다했다', '변화가 없었다').replace('명 증가했다', '명 증가했다'),
          a: wsol(`작년의 남학생 수를 $x$ 명, 여학생 수를 $y$ 명이라 해요.`, 1, 1, x + y, a, -b, 100 * dlt, x, y, `남학생 ${x}명, 여학생 ${y}명`, r`$\dfrac{${a}}{100}x-\dfrac{${b}}{100}y=${dlt}$ 의 양변에 $100$ 을 곱하면 $${expr([[a, 'x'], [-b, 'y']])}=${100 * dlt}$`) };
      },
      () => { // 바퀴 수
        const x = R(3, 15), y = R(3, 15), n = x + y, W = 2 * x + 3 * y;
        return { q: `두발자전거와 세발자전거가 모두 ${n}대 있다. 바퀴의 수가 모두 ${W}개일 때, 두발자전거와 세발자전거는 각각 몇 대인지 구하시오.`,
          a: wsol(`두발자전거를 $x$ 대, 세발자전거를 $y$ 대라 해요. 바퀴는 각각 2개, 3개예요.`, 1, 1, n, 2, 3, W, x, y, `두발자전거 ${x}대, 세발자전거 ${y}대`) };
      },
      () => { // 기울어진 합·차 응용: 두 수의 관계
        const y = R(5, 25), x = R(5, 25), k = R(2, 4), m = R(1, 9);
        const c1 = x + k * y, c2 = x - y - m + (m);
        if (x === y) throw new Error('same');
        return { q: `두 수 $x,\\ y$ 가 있다. $x$ 와 $y$ 의 ${k}배의 합이 ${c1}이고, $x$ 에서 $y$ 를 뺀 값이 ${x - y}이다. 두 수 $x,\\ y$ 를 구하시오.`.replace(/\$/g, ''),
          a: wsol(r`두 수를 $x,\ y$ 라 해요.`, 1, k, c1, 1, -1, x - y, x, y, `x=${x}, y=${y}`) };
      }
    ],
    3: [
      () => { // 두 자리 자연수
        const kind = pick([1, 2, 3]);
        if (kind === 1) {
          const x = R(1, 7), y = R(x + 1, 9), s = x + y, d = 9 * (y - x);
          return { q: `십의 자리 숫자와 일의 자리 숫자의 합이 ${s}인 두 자리 자연수가 있다. 이 수의 십의 자리 숫자와 일의 자리 숫자를 바꾼 수는 처음 수보다 ${d}만큼 크다. 처음 수를 구하시오.`,
            a: wsol(`처음 수의 십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$ 라 하면 처음 수는 $10x+y$, 바꾼 수는 $10y+x$ 예요.`, 1, 1, s, -9, 9, d, x, y, `${10 * x + y}`, r`$10y+x=10x+y+${d}$ 를 정리하면 $-9x+9y=${d}$`) };
        }
        if (kind === 2) {
          const y = R(1, 4), k = R(2, 3), x = k * y;
          if (x > 9) throw new Error('digit');
          const S = 11 * (x + y);
          return { q: `십의 자리 숫자가 일의 자리 숫자의 ${k}배인 두 자리 자연수가 있다. 이 수와 십의 자리 숫자와 일의 자리 숫자를 바꾼 수의 합이 ${S}일 때, 처음 수를 구하시오.`,
            a: wsol(`처음 수의 십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$ 라 해요. 처음 수는 $10x+y$, 바꾼 수는 $10y+x$ 예요.`, 1, -k, 0, 11, 11, S, x, y, `${10 * x + y}`, r`$(10x+y)+(10y+x)=${S}$ 를 정리하면 $11x+11y=${S}$`) };
        }
        const x = R(2, 8), y = R(0, 9), k = R(2, 8);
        throw new Error('skip');
      },
      () => { // 같은 방향 / 반대 방향으로 만나기
        const xs = R(60, 120), ys = R(30, xs - 10);
        const s = xs + ys, d = xs - ys, g = gcd(s, d), f = R(1, 2);
        const t2 = (d / g) * f, t1 = (s / g) * f, L = s * t2;
        if (L !== d * t1 || L > 6000) throw new Error('L');
        return { q: `둘레의 길이가 ${L} m인 호수 둘레를 두 사람 A, B가 같은 지점에서 동시에 출발하여 돌고 있다. 같은 방향으로 돌면 ${t1}분 후에 처음 만나고, 반대 방향으로 돌면 ${t2}분 후에 처음 만난다. A가 B보다 빠르다고 할 때, A, B의 속력(분속)을 각각 구하시오.`,
          a: wsol(`A의 속력을 분속 $x$ m, B의 속력을 분속 $y$ m라 해요. 반대 방향이면 두 사람이 간 거리의 합이 호수 둘레, 같은 방향이면 두 사람이 간 거리의 차가 호수 둘레예요.`, 1, 1, s, 1, -1, d, xs, ys, `A: 분속 ${xs} m, B: 분속 ${ys} m`, r`$${t2}(x+y)=${L}$ 에서 $x+y=${s}$, $${t1}(x-y)=${L}$ 에서 $x-y=${d}$`) };
      },
      () => { // 소금물
        const a = pick([2, 3, 4, 5, 6, 8, 10]), b = pick([12, 14, 15, 16, 18, 20]), x = R(1, 6) * 50, y = R(1, 6) * 50, Z = x + y;
        const num = a * x + b * y;
        if (num % Z !== 0) throw new Error('c');
        const c = num / Z;
        return { q: `${a}%의 소금물과 ${b}%의 소금물을 섞어서 ${c}%의 소금물 ${Z} g을 만들려고 한다. ${a}%의 소금물과 ${b}%의 소금물은 각각 몇 g 섞어야 하는지 구하시오.`,
          a: wsol(`${a}%의 소금물을 $x$ g, ${b}%의 소금물을 $y$ g 섞는다고 해요. (소금의 양) $=$ (소금물의 양) $\\times$ (농도) 예요.`, 1, 1, Z, a, b, c * Z, x, y, `${a}%의 소금물 ${x} g, ${b}%의 소금물 ${y} g`, r`소금의 양: $\dfrac{${a}}{100}x+\dfrac{${b}}{100}y=\dfrac{${c}}{100}\times ${Z}$ 의 양변에 $100$ 을 곱하면 $${expr([[a, 'x'], [b, 'y']])}=${c * Z}$`) };
      },
      () => { // 배와 강물
        const u = R(8, 20), v = R(1, u - 3), d0 = lcm(u - v, u + v), m = R(1, 2);
        const d = d0 * m;
        if (d > 200) throw new Error('d');
        const t1 = d / (u - v), t2 = d / (u + v);
        return { q: `어떤 배가 ${d} km 떨어진 두 지점 사이를 강을 따라 내려갈 때는 ${t2}시간, 거슬러 올라갈 때는 ${t1}시간이 걸린다. 이 배의 정지한 물에서의 속력과 강물의 속력(시속)을 각각 구하시오.`,
          a: wsol(`정지한 물에서의 배의 속력을 시속 $x$ km, 강물의 속력을 시속 $y$ km라 하면 내려갈 때 속력은 $x+y$, 올라갈 때 속력은 $x-y$ 예요.`, 1, 1, d / t2, 1, -1, d / t1, u, v, `배의 속력: 시속 ${u} km, 강물의 속력: 시속 ${v} km`, r`(거리) $=$ (속력) $\times$ (시간) 이므로 $x+y=${d}\div${t2}=${d / t2}$, $x-y=${d}\div${t1}=${d / t1}$`) };
      },
      () => { // 합과 비율 (일정한 비로 나누기 + 합)
        const x = R(2, 9) * 10, y = R(2, 9) * 10, m = R(2, 4), n = R(1, 3);
        if (x === y) throw new Error('same');
        const S = x + y, E = m * x - n * y;
        return { q: `두 수 $x,\\ y$ 에 대하여 $x+y=${S}$ 이고 $x$ 의 ${m}배에서 $y$ 의 ${n}배를 뺀 값이 ${E}이다. 이때 $x-y$ 의 값을 구하시오.`.replace(/\$/g, ''),
          a: wsol(r`두 수를 $x,\ y$ 라 해요.`, 1, 1, S, m, -n, E, x, y, `x-y=${x - y}`, null) };
      }
    ]
  };

  Object.assign(window.GEN, { system: [S0, S1, S2, S3] });
})();

  

/* 중2 문제 생성기 · 일차함수 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, lineY, expr, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const chk = c => { if (!c) throw new Error('self-check failed'); };
  const eqF = (a, b) => a.n === b.n && a.d === b.d;
  const neg = f => F(-f.n, f.d);
  const pf = f => (f.n < 0 ? `(${ftex(f)})` : ftex(f));
  const addT = f => (f.n < 0 ? '-' : '+') + ftex(F(abs(f.n), f.d));
  const addZ = f => (f.n === 0 ? '' : addT(f));
  const pt = (x, y) => `(${ftex(x)},\\ ${ftex(y)})`;
  const ev = (m, b, x) => fadd(fmul(m, x), b);
  const L = (m, b) => lineY(m, b);                 // y=...
  const rhs = (m, b) => lineY(m, b).slice(2);      // ... (y= 뒤)
  const mInt = () => F(nz(-5, 5));
  const mAny = () => (Math.random() < 0.55 ? F(nz(-5, 5)) : F(nz(-5, 5), pick([2, 3, 4])));
  const mFrac = () => { let m; do { m = F(nz(-7, 7), pick([2, 3, 4, 5])); } while (m.d === 1); return m; };
  const bI = () => F(nz(-9, 9));
  const polyEq = (A, B, C) => `${expr([[A, 'x'], [B, 'y']])}=${C}`;      // Ax+By=C
  const fx = n => F(n);
  const ABS = f => F(abs(f.n), f.d);
  const lineThrough = (x1, y1, x2, y2) => {      // x1≠x2
    const m = fdiv(fsub(y2, y1), fsub(x2, x1));
    const b = fsub(y1, fmul(m, x1));
    return { m, b };
  };
  /* 사분면 (a≠0, b≠0) 에서 지나지 않는 사분면 번호 */
  const missingQ = (m, b) => (m.n > 0 ? (b.n > 0 ? 4 : 2) : (b.n > 0 ? 3 : 1));
  const passesQ = (m, b, q) => {
    const xs = [-40, -20, -10, -5, -3, -2, -1, -0.5, -0.1, 0.1, 0.5, 1, 2, 3, 5, 10, 20, 40];
    const mv = m.n / m.d, bv = b.n / b.d;
    return xs.some(x => {
      const y = mv * x + bv;
      return (q === 1 && x > 0 && y > 0) || (q === 2 && x < 0 && y > 0) || (q === 3 && x < 0 && y < 0) || (q === 4 && x > 0 && y < 0);
    });
  };

  /* ════════════ 0. 함수의 뜻과 함숫값, 일차함수의 뜻 ════════════ */
  const S0 = {
    1: [
      () => {
        const m = mInt(), b = bI(), k = nz(-6, 6), K = fx(k), v = ev(m, b, K);
        return { q: r`일차함수 $f(x)=${rhs(m, b)}$ 에서 $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$x$ 대신 $${k}$ 를 넣어요. $f(${k})=${ftex(m)}\times ${pf(K)}${addZ(b)}=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const m = mInt(), k = nz(-6, 6), K = fx(k), v = fmul(m, K);
        return { q: r`함수 $f(x)=${rhs(m, F(0))}$ 에서 $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$f(${k})=${ftex(m)}\times ${pf(K)}=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const items = [];
        const mk = () => {
          const a = nz(-5, 5), b = nz(-9, 9), c = nz(-9, 9), k = R(2, 6);
          const lin = [
            [r`y=${rhs(F(a), F(b))}`, true],
            [r`${polyEq(a, 1, c)}`, true],
            [r`y=${a}(x${b > 0 ? '-' : '+'}${abs(b)})`, true],
          ];
          const non = [
            [r`y=${c}`, false],
            [r`y=${expr([[a, 'x^2'], [b, 'x']])}`, false],
            [r`y=\dfrac{${k}}{x}`, false],
            [r`xy=${k}`, false],
            [r`y=${expr([[a, 'x^2'], [c, '']])}`, false],
          ];
          return { lin, non };
        };
        const { lin, non } = mk();
        const nL = R(1, 3);
        const pool = shuffle(lin).slice(0, nL).concat(shuffle(non).slice(0, 5 - nL));
        const sh = shuffle(pool);
        const cnt = sh.filter(p => p[1]).length;
        const labels = ['①', '②', '③', '④', '⑤'];
        return { q: `다음 중 $y$ 가 $x$ 의 일차함수인 것은 모두 몇 개인지 구하시오.<br>${sh.map((p, i) => `${labels[i]} $${p[0]}$`).join('&nbsp;&nbsp; ')}`,
          a: sol(sh.map((p, i) => `${labels[i]} $${p[0]}$ → ${p[1] ? '$y=ax+b\\ (a\\ne0)$ 꼴이므로 <b>일차함수 O</b>' : '일차함수 아님 ×'}`), `${cnt}`, true) };
      },
      () => {
        const m = mInt(), k = nz(-6, 6), K = fx(k), v = fmul(m, K);
        chk(k !== 0);
        return { q: r`함수 $y=f(x)$ 가 $f(x)=ax$ 이고 $f(${k})=${ftex(v)}$ 일 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$f(${k})=a\times ${pf(K)}=${ftex(v)}$ 이므로 $a=${ftex(v)}\div ${pf(K)}=${ftex(m)}$`], ftex(m)) };
      },
    ],
    2: [
      () => {
        const a = F(nz(-4, 4)), b = bI(), p = nz(-3, 3), s = nz(-3, 3);
        let q = p, r2 = s; if (q === r2) r2 = q + 2;
        const t = R(-5, 5);
        const fq = ev(a, b, fx(q)), fr = ev(a, b, fx(r2));
        const aa = fdiv(fsub(fr, fq), fsub(fx(r2), fx(q))), bb = fsub(fq, fmul(aa, fx(q)));
        chk(eqF(aa, a) && eqF(bb, b));
        const v = ev(a, b, fx(t));
        return { q: r`일차함수 $f(x)=ax+b$ 에서 $f(${q})=${ftex(fq)},\ f(${r2})=${ftex(fr)}$ 일 때, $f(${t})$ 의 값을 구하시오.`,
          a: sol([r`기울기 $a=\dfrac{f(${r2})-f(${q})}{${r2}-${pf(fx(q))}}=\dfrac{${ftex(fr)}-${pf(fq)}}{${ftex(fsub(fx(r2), fx(q)))}}=${ftex(a)}$`,
            r`$f(${q})=${ftex(a)}\times ${pf(fx(q))}+b=${ftex(fq)}$ 에서 $b=${ftex(b)}$`,
            r`$f(x)=${rhs(a, b)}$ 이므로 $f(${t})=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const p = nz(-5, 5), c = nz(-9, 9);
        const x0 = F(-c, p);            // m 이 x0 이면 일차 아님
        return { q: r`함수 $y=(${p}m${c > 0 ? '+' : '-'}${abs(c)})x+3$ 이 $x$ 에 대한 일차함수가 되도록 하는 상수 $m$ 의 조건을 구하시오.`,
          a: sol([r`일차함수가 되려면 $x$ 의 계수가 $0$ 이 아니어야 해요. $${p}m${c > 0 ? '+' : '-'}${abs(c)}\ne0$`, r`$${p}m\ne ${-c}$ 이므로 $m\ne ${ftex(x0)}$`], r`m\ne ${ftex(x0)}`) };
      },
      () => {
        const a = F(nz(-4, 4)), b = bI(), p = nz(-4, 4);
        const fp = ev(a, b, fx(p)), f1 = ev(a, b, fx(1));
        let s = nz(-4, 4); if (s === p) s += 1;
        const fs = ev(a, b, fx(s));
        return { q: r`일차함수 $f(x)=ax+b$ 에서 $f(${p})=${ftex(fp)},\ f(${s})=${ftex(fs)}$ 일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`두 식을 이용해 $a=\dfrac{${ftex(fs)}-${pf(fp)}}{${ftex(fx(s - p))}}=${ftex(a)}$`, r`$b=f(${p})-a\times ${pf(fx(p))}=${ftex(b)}$`, r`$a+b=${ftex(fadd(a, b))}$ ($=f(1)=${ftex(f1)}$)`], ftex(fadd(a, b))) };
      },
      () => {
        const m = mInt(), k1 = nz(-5, 5);
        let k2 = nz(-5, 5); if (k2 === k1) k2 += 1;
        const b = bI(), v = fmul(m, fx(k1 - k2));
        return { q: r`일차함수 $f(x)=${rhs(m, b)}$ 에서 $f(${k1})-f(${k2})$ 의 값을 구하시오.`,
          a: sol([r`$f(${k1})=${ftex(ev(m, b, fx(k1)))},\ f(${k2})=${ftex(ev(m, b, fx(k2)))}$`, r`$f(${k1})-f(${k2})=${ftex(v)}$ (기울기 $\times$ $x$ 의 변화량)`], ftex(v)) };
      },
    ],
    3: [
      () => {
        const p = nz(-4, 4), q = bI(), u = pick([2, 3, -2, -3]), v = nz(-4, 4);
        const A = p * u, B = p * v + q.n;
        const t = nz(-4, 4);
        const ans = p * t + q.n;
        return { q: r`일차함수 $f(x)$ 에 대하여 $f(${u}x${v > 0 ? '+' : '-'}${abs(v)})=${expr([[A, 'x'], [B, '']])}$ 일 때, $f(${t})$ 의 값을 구하시오.`,
          a: sol([r`$f(x)=ax+b$ 라 하면 $f(${u}x${v > 0 ? '+' : '-'}${abs(v)})=${u}ax+${v >= 0 ? v : '(' + v + ')'}a+b$`,
            r`$x$ 의 계수: $${u}a=${A}$ 이므로 $a=${p}$. 상수항: $${v >= 0 ? v : '(' + v + ')'}a+b=${B}$ 이므로 $b=${q.n}$`,
            r`$f(x)=${expr([[p, 'x'], [q.n, '']])}$ 이므로 $f(${t})=${ans}$`], `${ans}`) };
      },
      () => {
        const a = pick([1, 2, 3, 4]), b = nz(-6, 6);
        const cx = a * a, d = a * b + b;
        chk(cx * 0 + d === (a + 1) * b);
        return { q: r`일차함수 $f(x)=ax+b$ ($a>0$, $b$ 는 상수) 에서 $f(f(x))=${expr([[cx, 'x'], [d, '']])}$ 일 때, $f(1)$ 의 값을 구하시오.`,
          a: sol([r`$f(f(x))=a(ax+b)+b=a^2x+ab+b$`, r`$a^2=${cx}$, $a>0$ 이므로 $a=${a}$`, r`$ab+b=(a+1)b=${d}$ 이므로 $b=${b}$`, r`$f(x)=${expr([[a, 'x'], [b, '']])}$ 이므로 $f(1)=${a + b}$`], `${a + b}`) };
      },
      () => {
        const a = mFrac(), b = bI();
        const dx = a.d * pick([1, 2]), dy = fmul(a, fx(dx));
        const p = nz(-4, 4), fp = ev(a, b, fx(p)), t = nz(-5, 5);
        const v = ev(a, b, fx(t));
        return { q: r`일차함수 $y=f(x)$ 에서 $x$ 의 값이 ${dx}만큼 증가할 때 $y$ 의 값은 ${ftex(dy)}만큼 증가하고, $f(${p})=${ftex(fp)}$ 이다. $f(${t})$ 의 값을 구하시오.`,
          a: sol([r`(기울기) $=\dfrac{y\text{의 증가량}}{x\text{의 증가량}}=\dfrac{${ftex(dy)}}{${dx}}=${ftex(a)}$`, r`$f(x)=${ftex(a)}x+b$ 에 $x=${p}$ 를 넣으면 $b=${ftex(b)}$`, r`$f(${t})=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const a = F(nz(-4, 4)), b = bI(), p = nz(-3, 3);
        let s = nz(-3, 3); if (s === p) s += 2;
        const fp = ev(a, b, fx(p)), fs = ev(a, b, fx(s));
        const t = nz(-3, 3), u = nz(-3, 3);
        const val = fadd(ev(a, b, fx(t)), ev(a, b, fx(u)));
        return { q: r`일차함수 $f(x)=ax+b$ 에서 $f(${p})=${ftex(fp)},\ f(${s})=${ftex(fs)}$ 일 때, $f(${t})+f(${u})$ 의 값을 구하시오.`,
          a: sol([r`$a=\dfrac{${ftex(fs)}-${pf(fp)}}{${s - p}}=${ftex(a)}$, $b=${ftex(b)}$`, r`$f(x)=${rhs(a, b)}$ 이므로 $f(${t})=${ftex(ev(a, b, fx(t)))}$, $f(${u})=${ftex(ev(a, b, fx(u)))}$`, r`합은 $${ftex(val)}$`], ftex(val)) };
      },
    ],
  };

  /* ════════════ 1. 일차함수 y=ax+b 의 그래프 ════════════ */
  const S1 = {
    1: [
      () => {
        const m = mAny(), b = bI(), t = pick(['기울기', 'x절편', 'y절편']);
        const ans = t === '기울기' ? m : t === 'y절편' ? b : fdiv(neg(b), m);
        const how = t === '기울기' ? r`$x$ 의 계수가 기울기예요.` : t === 'y절편' ? r`$x=0$ 일 때의 $y$ 값, 즉 상수항이에요.` : r`$y=0$ 을 넣으면 $0=${ftex(m)}x${addT(b)}$ 이므로 $x=${ftex(ans)}$`;
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프의 ${t}${t === '기울기' ? '를' : '을'} 구하시오.`,
          a: sol([how], ftex(ans)) };
      },
      () => {
        const m = mInt(), b = bI(), p = nz(-5, 5), k = ev(m, b, fx(p));
        return { q: r`일차함수 $y=${rhs(m, b)}$ 의 그래프가 점 $(${p},\ k)$ 를 지날 때, $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${p}$ 를 대입하면 $k=${ftex(m)}\times ${pf(fx(p))}${addZ(b)}=${ftex(k)}$`], ftex(k)) };
      },
      () => {
        const m = mAny(), b = bI(), dx = m.d * R(1, 3), dy = fmul(m, fx(dx));
        return { q: r`일차함수 $${L(m, b)}$ 에서 $x$ 의 값이 ${dx}만큼 증가할 때, $y$ 의 값의 증가량을 구하시오.`,
          a: sol([r`(증가량) $=$ (기울기) $\times$ ($x$ 의 증가량) $=${ftex(m)}\times ${dx}=${ftex(dy)}$`], ftex(dy)) };
      },
      () => {
        const m = mAny(), b = bI();
        const up = m.n > 0;
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프는 $x$ 의 값이 커질 때 $y$ 의 값이 증가하는지 감소하는지 쓰시오.`,
          a: sol([r`기울기가 $${ftex(m)}$ 으로 ${up ? '양수' : '음수'}이므로 그래프는 오른쪽 ${up ? '위' : '아래'}로 향해요.`], up ? '증가한다' : '감소한다', true) };
      },
      () => {
        const m = mInt(), b = bI(), p = nz(-5, 5), K = ev(m, b, fx(p));
        const kn = R(1, 6);
        const bb = F(kn);
        // 점 (p, y) 위: y절편 미지수
        const q2 = ev(m, bb, fx(p));
        return { q: r`일차함수 $y=${expr([[m.n, 'x'], [0, '']])}+k$ 의 그래프가 점 $(${p},\ ${ftex(q2)})$ 를 지날 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`점의 좌표를 대입하면 $${ftex(q2)}=${ftex(m)}\times ${pf(fx(p))}+k$`, r`$k=${ftex(q2)}-${pf(fmul(m, fx(p)))}=${kn}$`], `${kn}`) };
      },
    ],
    2: [
      () => {
        const m = mAny(), b = bI(), k = nz(-6, 6);
        const nb = fadd(b, fx(k));
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $y$ 축의 방향으로 ${k}만큼 평행이동한 그래프의 식을 구하시오.`,
          a: sol([r`$y$ 축 방향으로 ${k}만큼 평행이동하면 상수항에 ${k}를 더해요.`, r`$y=${ftex(m)}x${addZ(b)}${k > 0 ? '+' : '-'}${abs(k)}$`], L(m, nb), false) };
      },
      () => {
        const m = mInt(), b = bI(), p = nz(-4, 4);
        const nb = fsub(b, fmul(m, fx(p)));
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $x$ 축의 방향으로 ${p}만큼 평행이동한 그래프의 식을 구하시오.`,
          a: sol([r`$x$ 축 방향으로 ${p}만큼 이동하면 $x$ 대신 $x${p > 0 ? '-' : '+'}${abs(p)}$ 를 넣어요.`, r`$y=${ftex(m)}(x${p > 0 ? '-' : '+'}${abs(p)})${addZ(b)}$`, r`전개하면 $${L(m, nb)}$`], L(m, nb)) };
      },
      () => {
        const m = mInt(), b = bI(), k = nz(-6, 6);
        const p = nz(-4, 4), q = ev(m, fadd(b, fx(k)), fx(p));
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $y$ 축의 방향으로 $k$ 만큼 평행이동한 그래프가 점 $(${p},\ ${ftex(q)})$ 를 지날 때, $k$ 의 값을 구하시오.`,
          a: sol([r`평행이동한 그래프의 식은 $y=${ftex(m)}x${addZ(b)}+k$`, r`점 $(${p},\ ${ftex(q)})$ 를 대입하면 $${ftex(q)}=${ftex(ev(m, b, fx(p)))}+k$`, r`$k=${k}$`], `${k}`) };
      },
      () => {
        const m = mInt(), b = bI();
        const mq = missingQ(m, b);
        for (const qq of [1, 2, 3, 4]) chk(passesQ(m, b, qq) === (qq !== mq));
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프가 지나지 <b>않는</b> 사분면을 쓰시오.`,
          a: sol([r`기울기는 ${m.n > 0 ? '양수' : '음수'}, $y$ 절편은 ${b.n > 0 ? '양수' : '음수'}예요. 그래프는 오른쪽 ${m.n > 0 ? '위' : '아래'}로 향하고 $y$ 축과 ${b.n > 0 ? '위쪽' : '아래쪽'}에서 만나요.`], `제${mq}사분면`, true) };
      },
    ],
    3: [
      () => {
        const m = mAny(), b = bI();
        const xi = fdiv(neg(b), m);
        const area = fmul(F(1, 2), fmul(ABS(b), ABS(xi)));
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프와 $x$ 축, $y$ 축으로 둘러싸인 삼각형의 넓이를 구하시오.`,
          a: sol([r`$x$ 절편 $=${ftex(xi)}$, $y$ 절편 $=${ftex(b)}$`, r`(넓이) $=\dfrac12\times ${ftex(ABS(xi))}\times ${ftex(ABS(b))}=${ftex(area)}$`], ftex(area)) };
      },
      () => {
        const m = mInt(), b = bI(), k = nz(-6, 6);
        const nb = fadd(b, fx(k)), xi = fdiv(neg(nb), m);
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $y$ 축의 방향으로 ${k}만큼 평행이동한 그래프의 $x$ 절편을 구하시오.`,
          a: sol([r`평행이동한 식: $${L(m, nb)}$`, r`$y=0$ 을 넣으면 $0=${ftex(m)}x${addZ(nb)}$ 이므로 $x=${ftex(xi)}$`], ftex(xi)) };
      },
      () => {
        const miss = pick([1, 2, 3, 4]);
        const pass = [1, 2, 3, 4].filter(q => q !== miss);
        const res = { 1: [-1, -1], 2: [1, -1], 3: [-1, 1], 4: [1, 1] }[miss];
        const m = F(res[0]), b = F(res[1]);
        for (const qq of [1, 2, 3, 4]) chk(passesQ(m, b, qq) === (qq !== miss));
        const sa = res[0] > 0 ? 'a\\gt 0' : 'a\\lt 0', sb = res[1] > 0 ? 'b\\gt 0' : 'b\\lt 0';
        return { q: r`일차함수 $y=ax+b$ 의 그래프가 제${pass[0]}, ${pass[1]}, ${pass[2]}사분면을 지날 때, $a,\ b$ 의 부호를 구하시오.`,
          a: sol([r`지나지 않는 사분면은 제${miss}사분면 하나예요. 그래프가 오른쪽 ${res[0] > 0 ? '위' : '아래'}로 향하므로 $a$ 는 ${res[0] > 0 ? '양수' : '음수'}, $y$ 축과 ${res[1] > 0 ? '위' : '아래'}쪽에서 만나므로 $b$ 는 ${res[1] > 0 ? '양수' : '음수'}`], `${sa},\\ ${sb}`) };
      },
      () => {
        const p = nz(-6, 6), q = nz(-6, 6);          // x절편 p, y절편 q
        const a = fdiv(neg(fx(q)), fx(p));
        const val = fadd(a, fx(q));
        return { q: r`일차함수 $y=ax+b$ 의 그래프의 $x$ 절편이 ${p}, $y$ 절편이 ${q}일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`$y$ 절편이 ${q}이므로 $b=${q}$`, r`$x$ 절편이 ${p}이므로 $0=a\times ${pf(fx(p))}+${q}$ 에서 $a=${ftex(a)}$`, r`$a+b=${ftex(val)}$`], ftex(val)) };
      },
    ],
  };

  /* ════════════ 2. 일차함수의 식 구하기 ════════════ */
  const S2 = {
    1: [
      () => {
        const m = mInt(), p = nz(-5, 5), q = nz(-8, 8);
        const b = fsub(fx(q), fmul(m, fx(p)));
        chk(eqF(ev(m, b, fx(p)), fx(q)));
        return { q: r`기울기가 ${ftex(m)}이고 점 $(${p},\ ${q})$ 를 지나는 일차함수의 식을 구하시오.`,
          a: sol([r`$y=${ftex(m)}x+b$ 에 $x=${p},\ y=${q}$ 를 대입하면 $${q}=${ftex(m)}\times ${pf(fx(p))}+b$`, r`$b=${ftex(b)}$`], L(m, b)) };
      },
      () => {
        const m = mInt(), b = bI();
        const x1 = nz(-4, 4); let x2 = nz(-4, 4); if (x1 === x2) x2 += 2;
        const y1 = ev(m, b, fx(x1)), y2 = ev(m, b, fx(x2));
        return { q: r`두 점 $(${x1},\ ${ftex(y1)})$, $(${x2},\ ${ftex(y2)})$ 를 지나는 일차함수의 식을 구하시오.`,
          a: sol([r`(기울기) $=\dfrac{${ftex(y2)}-${pf(y1)}}{${x2}-${pf(fx(x1))}}=${ftex(m)}$`, r`$y=${ftex(m)}x+b$ 에 $(${x1},\ ${ftex(y1)})$ 를 대입하면 $b=${ftex(b)}$`], L(m, b)) };
      },
      () => {
        const m = mInt(), b = bI();
        return { q: r`기울기가 ${ftex(m)}이고 $y$ 절편이 ${ftex(b)}인 일차함수의 식을 구하시오.`,
          a: sol([r`$y=(\text{기울기})x+(y\text{ 절편})$ 에 넣으면 돼요.`], L(m, b)) };
      },
      () => {
        const p = nz(-6, 6), q = nz(-6, 6);
        const m = fdiv(neg(fx(q)), fx(p));
        return { q: r`$x$ 절편이 ${p}, $y$ 절편이 ${q}인 일차함수의 식을 구하시오.`,
          a: sol([r`두 점 $(${p},\ 0)$, $(0,\ ${q})$ 를 지나요. (기울기) $=\dfrac{${q}-0}{0-${pf(fx(p))}}=${ftex(m)}$`, r`$y$ 절편이 ${q}이므로 식은 $${L(m, fx(q))}$`], L(m, fx(q))) };
      },
    ],
    2: [
      () => {
        const m = mAny(), p = nz(-6, 6);
        const b = fmul(neg(m), fx(p));
        chk(eqF(ev(m, b, fx(p)), F(0)));
        return { q: r`기울기가 ${ftex(m)}이고 $x$ 절편이 ${p}인 일차함수의 식을 구하시오.`,
          a: sol([r`$x$ 절편이 ${p}이므로 점 $(${p},\ 0)$ 을 지나요. $0=${ftex(m)}\times ${pf(fx(p))}+b$`, r`$b=${ftex(b)}$`], L(m, b)) };
      },
      () => {
        const m = mFrac(), b = bI();
        const x1 = m.d * nz(-2, 2); let x2 = x1 + m.d * pick([1, 2, 3]); if (x2 === x1) x2 += m.d;
        const y1 = ev(m, b, fx(x1)), y2 = ev(m, b, fx(x2));
        const got = lineThrough(fx(x1), y1, fx(x2), y2);
        chk(eqF(got.m, m) && eqF(got.b, b));
        return { q: r`두 점 $(${x1},\ ${ftex(y1)})$, $(${x2},\ ${ftex(y2)})$ 를 지나는 일차함수의 식을 구하시오.`,
          a: sol([r`(기울기) $=\dfrac{${ftex(y2)}-${pf(y1)}}{${x2}-${pf(fx(x1))}}=${ftex(m)}$`, r`$y=${ftex(m)}x+b$ 에 $(${x2},\ ${ftex(y2)})$ 를 대입하면 $b=${ftex(b)}$`], L(m, b)) };
      },
      () => {
        const m = mAny(), c = bI(), p = nz(-5, 5), q = nz(-8, 8);
        const b = fsub(fx(q), fmul(m, fx(p)));
        return { q: r`일차함수 $${L(m, c)}$ 의 그래프와 평행하고 점 $(${p},\ ${q})$ 를 지나는 직선의 식을 구하시오.`,
          a: sol([r`평행한 직선은 기울기가 같아요. 기울기는 $${ftex(m)}$`, r`$y=${ftex(m)}x+b$ 에 $(${p},\ ${q})$ 를 대입하면 $b=${ftex(b)}$`], L(m, b)) };
      },
      () => {
        const m = mAny(); const dx = m.d * R(1, 2), dy = fmul(m, fx(dx));
        const p = nz(-4, 4), q = nz(-6, 6), b = fsub(fx(q), fmul(m, fx(p)));
        return { q: r`$x$ 의 값이 ${dx}만큼 증가할 때 $y$ 의 값은 ${ftex(dy)}만큼 ${dy.n > 0 ? '증가' : '감소'}하고, 점 $(${p},\ ${q})$ 를 지나는 일차함수의 식을 구하시오.`,
          a: sol([r`(기울기) $=\dfrac{${ftex(dy)}}{${dx}}=${ftex(m)}$`, r`$y=${ftex(m)}x+b$ 에 $(${p},\ ${q})$ 를 대입하면 $b=${ftex(b)}$`], L(m, b)) };
      },
    ],
    3: [
      () => {
        const m = mInt(), b = bI();
        const x1 = nz(-3, 3); let x2 = nz(-3, 3); if (x2 === x1) x2 += 2;
        let x3 = nz(-4, 4); if (x3 === x1 || x3 === x2) x3 += 5;
        const k = ev(m, b, fx(x3));
        return { q: r`세 점 $(${x1},\ ${ftex(ev(m, b, fx(x1)))})$, $(${x2},\ ${ftex(ev(m, b, fx(x2)))})$, $(${x3},\ k)$ 가 한 직선 위에 있을 때, $k$ 의 값을 구하시오.`,
          a: sol([r`앞의 두 점을 지나는 직선의 기울기는 $${ftex(m)}$, 식은 $${L(m, b)}$`, r`$x=${x3}$ 을 대입하면 $k=${ftex(k)}$`], ftex(k)) };
      },
      () => {
        const p = nz(-5, 5), r1 = nz(-5, 5), s = nz(-8, 8);
        if (p === r1) throw new Error('retry');
        const m = fdiv(fx(s), fsub(fx(r1), fx(p)));
        const b = fmul(neg(m), fx(p));
        const t = nz(-4, 4);
        return { q: r`$x$ 절편이 ${p}이고 점 $(${r1},\ ${s})$ 를 지나는 직선이 점 $(${t},\ k)$ 를 지날 때, $k$ 의 값을 구하시오.`,
          a: sol([r`(기울기) $=\dfrac{${s}-0}{${r1}-${pf(fx(p))}}=${ftex(m)}$`, r`식은 $${L(m, b)}$ 이므로 $x=${t}$ 일 때 $k=${ftex(ev(m, b, fx(t)))}$`], ftex(ev(m, b, fx(t)))) };
      },
      () => {
        const m = mInt(), b = bI(), b2 = bI();
        if (eqF(b, b2)) throw new Error('retry');
        const x1 = nz(-3, 3); let x2 = nz(-3, 3); if (x2 === x1) x2 += 2;
        const k = fsub(b2, b);
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $y$ 축의 방향으로 $k$ 만큼 평행이동하면 두 점 $(${x1},\ ${ftex(ev(m, b2, fx(x1)))})$, $(${x2},\ ${ftex(ev(m, b2, fx(x2)))})$ 를 지나는 직선과 겹쳐진다. $k$ 의 값을 구하시오.`,
          a: sol([r`두 점을 지나는 직선의 기울기는 $${ftex(m)}$ 이고 식은 $${L(m, b2)}$`, r`평행이동한 식은 $y=${ftex(m)}x${addZ(b)}+k$ 이므로 상수항을 비교하면 $${ftex(b)}+k=${ftex(b2)}$`, r`$k=${ftex(k)}$`], ftex(k)) };
      },
      () => {
        const m = mAny(), b = bI(), c = bI();
        const p = nz(-4, 4), q = ev(m, c, fx(p));
        const n2 = fsub(c, b);
        return { q: r`일차함수 $${L(m, b)}$ 의 그래프를 $y$ 축의 방향으로 평행이동한 그래프가 점 $(${p},\ ${ftex(q)})$ 를 지난다. 평행이동한 그래프의 식을 구하시오.`,
          a: sol([r`평행이동해도 기울기는 $${ftex(m)}$ 으로 같아요. $y=${ftex(m)}x+b'$ 에 점을 대입하면 $${ftex(q)}=${ftex(fmul(m, fx(p)))}+b'$`, r`$b'=${ftex(c)}$ 이므로 $y$ 축 방향으로 $${ftex(n2)}$ 만큼 이동한 거예요.`], L(m, c)) };
      },
    ],
  };

  /* ════════════ 3. 일차함수와 일차방정식, 활용 ════════════ */
  const S3 = {
    1: [
      () => {
        const A = nz(-6, 6), B = nz(-6, 6), C = nz(-9, 9);
        const m = F(-A, B), b = F(C, B);
        const t = pick(['기울기', 'y절편', 'x절편']);
        if (t === 'x절편' && A === 0) throw new Error('retry');
        const ans = t === '기울기' ? m : t === 'y절편' ? b : F(C, A);
        const eq = r`${polyEq(A, B, C)}`;
        return { q: r`일차방정식 $${eq}$ 의 그래프에서 ${t}${t === '기울기' ? '를' : '을'} 구하시오.`,
          a: sol([r`$y$ 에 대해 풀면 $${L(m, b)}$`, t === 'x절편' ? r`$y=0$ 이면 $${A}x=${C}$ 이므로 $x=${ftex(ans)}$` : r`${t}은(는) $${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const A = nz(-5, 5), B = nz(-5, 5), p = nz(-5, 5), q = nz(-5, 5);
        const C = A * p + B * q;
        return { q: r`일차방정식 $${expr([[A, 'x'], [B, 'y']])}=k$ 의 그래프가 점 $(${p},\ ${q})$ 를 지날 때, $k$ 의 값을 구하시오.`,
          a: sol([r`$x=${p},\ y=${q}$ 를 대입하면 $k=${A}\times ${pf(fx(p))}+${pf(fx(B))}\times ${pf(fx(q))}=${C}$`], `${C}`) };
      },
      () => {
        const p = nz(-6, 6); let r1 = nz(-6, 6); if (r1 === p) r1 += 3;
        const q = nz(-6, 6);
        const horiz = Math.random() < 0.5;
        if (horiz) return { q: r`두 점 $(${p},\ ${q})$, $(${r1},\ ${q})$ 를 지나는 직선의 방정식을 구하시오.`,
          a: sol([r`두 점의 $y$ 좌표가 ${q}로 같으므로 $x$ 축에 평행한 직선이에요.`], `y=${q}`) };
        return { q: r`두 점 $(${q},\ ${p})$, $(${q},\ ${r1})$ 를 지나는 직선의 방정식을 구하시오.`,
          a: sol([r`두 점의 $x$ 좌표가 ${q}로 같으므로 $y$ 축에 평행한 직선이에요.`], `x=${q}`) };
      },
      () => {
        const A = nz(-6, 6), B = nz(-6, 6), C = nz(-9, 9);
        const m = F(-A, B), b = F(C, B);
        return { q: r`일차방정식 $${polyEq(A, B, C)}$ 을 $y=ax+b$ 꼴로 나타내시오.`,
          a: sol([r`$${expr([[B, 'y']])}=${expr([[-A, 'x'], [C, '']])}$`, r`양변을 $${B}$ 로 나누면 $${L(m, b)}$`], L(m, b)) };
      },
    ],
    2: [
      () => {
        const x0 = nz(-5, 5), y0 = nz(-5, 5);
        let a1, b1, a2, b2;
        do { a1 = nz(-4, 4); b1 = nz(-4, 4); a2 = nz(-4, 4); b2 = nz(-4, 4); } while (a1 * b2 - a2 * b1 === 0);
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        chk(a1 * x0 + b1 * y0 === c1 && a2 * x0 + b2 * y0 === c2);
        return { q: r`두 일차방정식 $${polyEq(a1, b1, c1)}$, $${polyEq(a2, b2, c2)}$ 의 그래프의 교점의 좌표를 구하시오.`,
          a: sol([r`두 그래프의 교점의 좌표는 연립방정식 $\begin{cases}${polyEq(a1, b1, c1)}\\ ${polyEq(a2, b2, c2)}\end{cases}$ 의 해와 같아요.`, r`연립방정식을 풀면 $x=${x0},\ y=${y0}$`], `(${x0},\\ ${y0})`) };
      },
      () => {
        const a = nz(-4, 4), b = nz(-4, 4), c = nz(-8, 8), t = pick([2, 3, -2, -3]);
        const d = t * c + nz(1, 5) * pick([1, -1]);
        chk(d !== t * c);
        return { q: r`연립방정식 $\begin{cases}${polyEq(a, b, c)}\\ ${t * a}x+ky=${d}\end{cases}$ 의 해가 없을 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`해가 없으려면 두 직선이 평행해야 해요. 기울기가 같고 $y$ 절편이 달라야 해요.`, r`$x$ 의 계수가 ${t}배이므로 $y$ 의 계수도 ${t}배여야 해요. $k=${t}\times ${pf(fx(b))}=${t * b}$`, r`이때 상수항은 $${t}\times ${pf(fx(c))}=${t * c}\ne ${d}$ 이므로 평행(해 없음)이에요.`], `${t * b}`) };
      },
      () => {
        const T0 = R(15, 30), d = R(3, 8), h = R(2, 7);
        const v = T0 - d * h;
        return { q: r`지면의 기온이 ${T0}℃이고, 높이가 $1\text{ km}$ 높아질 때마다 기온이 ${d}℃씩 낮아진다고 한다. 높이가 $x\text{ km}$ 인 곳의 기온을 $y$℃라 할 때, 높이가 ${h}km 인 곳의 기온을 구하시오.`,
          a: sol([r`$y=${T0}-${d}x$`, r`$x=${h}$ 를 대입하면 $y=${T0}-${d}\times ${h}=${v}$`], `${v}℃`, true) };
      },
      () => {
        const L0 = R(8, 20), c = R(2, 6) / 2, w = R(2, 10);
        const cF = F(Math.round(c * 2), 2);
        const v = fadd(fx(L0), fmul(cF, fx(w)));
        return { q: r`길이가 ${L0}cm 인 용수철에 $1\text{ g}$ 짜리 추를 하나 달 때마다 용수철이 ${ftex(cF)}cm 씩 늘어난다. 추를 $x$ 개 달았을 때의 용수철의 길이를 $y\text{ cm}$ 라 할 때, 추 ${w}개를 달았을 때의 길이를 구하시오.`,
          a: sol([r`$y=${L0}+${ftex(cF)}x$`, r`$x=${w}$ 를 대입하면 $y=${ftex(v)}$`], `${v.n / v.d}cm`, true) };
      },
    ],
    3: [
      () => {
        const x0 = nz(-5, 5);
        let m1 = nz(-4, 4), m2 = nz(-4, 4);
        while (m2 === m1) m2 = nz(-4, 4);
        const b1 = nz(-8, 8);
        const b2 = b1 + (m1 - m2) * x0;
        if (b1 === b2) throw new Error('retry');
        const area = fmul(F(1, 2), fx(abs(b1 - b2) * abs(x0)));
        return { q: r`두 일차함수 $y=${expr([[m1, 'x'], [b1, '']])}$, $y=${expr([[m2, 'x'], [b2, '']])}$ 의 그래프와 $y$ 축으로 둘러싸인 삼각형의 넓이를 구하시오.`,
          a: sol([r`교점의 $x$ 좌표: $${expr([[m1, 'x'], [b1, '']])}=${expr([[m2, 'x'], [b2, '']])}$ 에서 $x=${x0}$`, r`$y$ 축 위의 두 점은 $(0,\ ${b1}),\ (0,\ ${b2})$ 이므로 밑변의 길이는 $${abs(b1 - b2)}$, 높이는 교점의 $x$ 좌표의 절댓값 $${abs(x0)}$`, r`(넓이) $=\dfrac12\times ${abs(b1 - b2)}\times ${abs(x0)}=${ftex(area)}$`], ftex(area)) };
      },
      () => {
        const a = R(1, 3), b = R(1, 3); if (a === b) throw new Error('retry');
        const x0 = R(3, 9), A = (a * x0 + R(2, 8)) ;
        const B = A - a * x0 + b * x0;
        chk(A - a * x0 === B - b * x0 && A - a * x0 > 0);
        return { q: r`길이가 ${A}cm 인 양초는 1분에 ${a}cm 씩, 길이가 ${B}cm 인 양초는 1분에 ${b}cm 씩 탄다. 두 양초에 동시에 불을 붙일 때, 몇 분 후에 두 양초의 길이가 같아지는지 구하시오.`,
          a: sol([r`$x$ 분 후의 길이: 첫째 $y=${A}-${a}x$, 둘째 $y=${B}-${b}x$`, r`$${A}-${a}x=${B}-${b}x$ 에서 $${B - A}=${b - a}x$ 이므로 $x=${x0}$`], `${x0}분 후`, true) };
      },
      () => {
        const p = nz(-4, 4), q = nz(-5, 5);
        const c1 = nz(-5, 5);
        const a = fdiv(fsub(fx(q), fx(c1)), fx(p));
        // 직선 y=ax+c1 이 (p,q) 지남, x+by=c2 도 지남
        const b2 = nz(-3, 3), c2 = p + b2 * q;
        const sum = fadd(a, fx(b2));
        return { q: r`두 직선 $y=ax${c1 > 0 ? '+' : '-'}${abs(c1)}$, $x+by=${c2}$ 의 교점의 좌표가 $(${p},\ ${q})$ 일 때, 상수 $a,\ b$ 에 대하여 $a+b$ 의 값을 구하시오.`,
          a: sol([r`$y=ax${c1 > 0 ? '+' : '-'}${abs(c1)}$ 에 $(${p},\ ${q})$ 를 대입하면 $${q}=${p}a${c1 > 0 ? '+' : '-'}${abs(c1)}$ 이므로 $a=${ftex(a)}$`, r`$x+by=${c2}$ 에 대입하면 $${p}+${pf(fx(q))}b=${c2}$ 이므로 $b=${b2}$`, r`$a+b=${ftex(sum)}$`], ftex(sum)) };
      },
      () => {
        const x0 = nz(-4, 4), y0 = nz(-4, 4), s = x0 + y0, d = x0 - y0;
        const m = nz(-3, 3), k = y0 - m * x0;
        return { q: r`세 직선 $x+y=${s}$, $x-y=${d}$, $y=${m}x+k$ 가 한 점에서 만날 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`앞의 두 직선의 교점은 연립방정식을 풀어 $(${x0},\ ${y0})$`, r`세 번째 직선도 이 점을 지나므로 $${y0}=${m}\times ${pf(fx(x0))}+k$`, r`$k=${k}$`], `${k}`) };
      },
    ],
  };

  Object.assign(window.GEN, { linfunc: [S0, S1, S2, S3] });
})();

  

/* 중2 문제 생성기 · 삼각형과 사각형의 성질 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, ftex, sol } = window.H;

  /* ───── 공통 도구 ───── */
  const D2R = Math.PI / 180;
  const deg = x => `${x}^\\circ`;
  const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
  const must = (c, m) => { if (!c) throw new Error(m || 'check'); };
  const sub = (P, Q) => [P[0] - Q[0], P[1] - Q[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
  const angAt = (P, Q, S) => { const u = sub(P, Q), v = sub(S, Q); return Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (len(u) * len(v))))) / D2R; };
  const fromAngles = (A, B, C) => { const a = Math.sin(A * D2R), c = Math.sin(C * D2R); return { B: [0, 0], C: [a, 0], A: [c * Math.cos(B * D2R), c * Math.sin(B * D2R)] }; };
  const fromSides = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] }; };
  const distLine = (P, Q1, Q2) => { const u = sub(Q2, Q1), v = sub(P, Q1); return Math.abs(u[0] * v[1] - u[1] * v[0]) / len(u); };
  const incenter = (T, a, b, c) => { const { A, B, C } = T, s = a + b + c; return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s]; };
  const circum = T => {
    const { A, B, C } = T, d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    const a2 = A[0] ** 2 + A[1] ** 2, b2 = B[0] ** 2 + B[1] ** 2, c2 = C[0] ** 2 + C[1] ** 2;
    return [(a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d, (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d];
  };
  /* 피타고라스 수 (a<b<c) */
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  const triple = (maxC = 60) => {
    for (;;) {
      const [a, b, c] = pick(TRI), k = R(1, 4);
      if (c * k <= maxC) return [a * k, b * k, c * k];
    }
  };
  const NAMES = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['D', 'E', 'F']];

  /* ═════════════════ 0. 이등변삼각형의 성질 ═════════════════ */
  const S0 = {
    1: [
      () => {
        const x = 2 * R(10, 70), b = (180 - x) / 2;
        const T = fromAngles(x, b, b); must(near(angAt(T.A, T.B, T.C), b));
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle A=${deg(x)}$ 일 때, $\angle B$ 의 크기를 구하시오.`,
          a: sol([r`이등변삼각형의 두 밑각은 크기가 같아요. $\angle B=\angle C$`, r`$\angle B+\angle C=180^\circ-${deg(x)}=${deg(180 - x)}$ 이므로 $\angle B=${deg(180 - x)}\div2$`], deg(b)) };
      },
      () => {
        const y = R(20, 80), x = 180 - 2 * y;
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle B=${deg(y)}$ 일 때, $\angle A$ 의 크기를 구하시오.`,
          a: sol([r`$AB=AC$ 이므로 $\angle C=\angle B=${deg(y)}$`, r`$\angle A=180^\circ-${deg(y)}\times2=${deg(x)}$`], deg(x)) };
      },
      () => {
        const m = R(2, 15);
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 꼭지각 $A$ 의 이등분선이 변 $BC$ 와 만나는 점을 $D$ 라 하자. $BC=${2 * m}\text{ cm}$ 일 때, $BD$ 의 길이와 $\angle ADB$ 의 크기를 차례로 구하시오.`,
          a: sol([r`이등변삼각형에서 꼭지각의 이등분선은 밑변을 수직이등분해요.`, r`$BD=\dfrac12BC=${m}\text{ cm}$, $\angle ADB=90^\circ$`], r`${m}\text{ cm},\ 90^\circ`) };
      },
      () => {
        const y = pick([20, 25, 30, 35, 40, 45, 50, 55, 65, 70, 75, 80]), a = R(3, 20), [P, Q, S] = pick(NAMES);
        return { q: r`삼각형 $${P}${Q}${S}$ 에서 $\angle ${Q}=\angle ${S}=${deg(y)}$ 이고 $${P}${Q}=${a}\text{ cm}$ 일 때, $${P}${S}$ 의 길이를 구하시오.`,
          a: sol([r`두 내각의 크기가 같으면 그 두 각을 양 끝으로 하는 변이 아닌, 두 각의 맞은편 변의 길이가 같아요.`, r`$\angle ${Q}=\angle ${S}$ 이므로 $${P}${Q}=${P}${S}$`], r`${a}\text{ cm}`) };
      },
      () => {
        const y = pick([20, 25, 30, 35, 40, 45, 50, 55, 65, 70, 75, 80]), t = R(0, 2);
        const L = ['A', 'B', 'C'], other = L.filter((_, i) => i !== t), ang = L[t];
        const [u, v] = other;
        const rest = L.filter(k => k !== u && k !== v)[0];
        return { q: r`삼각형 $ABC$ 에서 $\angle ${u}=\angle ${v}=${deg(y)}$ 일 때, 길이가 같은 두 변을 구하시오.`,
          a: sol([r`크기가 같은 두 각 $\angle ${u},\ \angle ${v}$ 의 맞은편 변이 같아요.`, r`$\angle ${u}$ 의 맞은편은 $${v}${rest}$, $\angle ${v}$ 의 맞은편은 $${u}${rest}$`], r`${[v, rest].sort().join('')}=${[u, rest].sort().join('')}`) };
      },
      () => {
        const a = R(4, 20), P = R(2 * a + 1 - a + 3, 4 * a), bc = P - 2 * a;
        must(bc > 0 && bc < 2 * a);
        return { q: r`$AB=AC=${a}\text{ cm}$ 인 이등변삼각형 $ABC$ 의 둘레의 길이가 $${P}\text{ cm}$ 일 때, $BC$ 의 길이를 구하시오.`,
          a: sol([r`둘레 $=AB+AC+BC$ 이므로 $BC=${P}-${a}-${a}$`], r`${bc}\text{ cm}`) };
      }
    ],
    2: [
      () => {
        const x = 2 * R(5, 29), c = (180 - x) / 2; must(c > x);
        const T = fromAngles(x, c, c), { A, B, C } = T;
        const s = -2 * dot(sub(C, B), sub(A, C)) / (len(sub(A, C)) ** 2), D = [C[0] + s * (A[0] - C[0]), C[1] + s * (A[1] - C[1])];
        must(near(angAt(A, B, D), c - x, 1e-5), 'abd');
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle A=${deg(x)}$ 이다. 변 $AC$ 위에 $BC=BD$ 가 되도록 점 $D$ 를 잡을 때, $\angle ABD$ 의 크기를 구하시오.`,
          a: sol([r`$\angle ABC=\angle C=(180^\circ-${deg(x)})\div2=${deg(c)}$`, r`$BC=BD$ 이므로 $\angle BDC=\angle C=${deg(c)}$, 따라서 $\angle DBC=180^\circ-${deg(c)}\times2=${deg(x)}$`, r`$\angle ABD=\angle ABC-\angle DBC=${deg(c)}-${deg(x)}$`], deg(c - x)) };
      },
      () => {
        const y = 2 * R(20, 80);
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $BA$ 의 연장선 위에 점 $E$ 를 잡았더니 $\angle CAE=${deg(y)}$ 이었다. $\angle B$ 의 크기를 구하시오.`,
          a: sol([r`삼각형의 외각은 이웃하지 않는 두 내각의 합과 같아요. $\angle CAE=\angle B+\angle C$`, r`$\angle B=\angle C$ 이므로 $\angle B=${deg(y)}\div2$`], deg(y / 2)) };
      },
      () => {
        const z = R(91, 170);
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $BC$ 의 연장선 위에 점 $D$ 를 잡았더니 $\angle ACD=${deg(z)}$ 이었다. $\angle A$ 의 크기를 구하시오.`,
          a: sol([r`$\angle ACB=180^\circ-${deg(z)}=${deg(180 - z)}$`, r`$\angle B=\angle ACB=${deg(180 - z)}$ 이므로 $\angle A=180^\circ-${deg(180 - z)}\times2$`], deg(2 * z - 180)) };
      },
      () => {
        const [m0, h0] = (() => { const [a, b, c] = triple(); return [a, b, c]; })();
        for (;;) {
          const [a, b, c] = triple(), sw = Math.random() < .5, m = sw ? a : b, h = sw ? b : a;
          const T = { B: [-m, 0], C: [m, 0], A: [0, h] };
          must(near(len(sub(T.A, T.B)), c));
          return { q: r`$AB=AC=${c}\text{ cm}$, $BC=${2 * m}\text{ cm}$ 인 이등변삼각형 $ABC$ 의 넓이를 구하시오.`,
            a: sol([r`꼭짓점 $A$ 에서 $BC$ 에 내린 수선의 발을 $H$ 라 하면 $BH=${m}\text{ cm}$`, r`$AH=\sqrt{${c}^2-${m}^2}=${h}\text{ cm}$`, r`넓이 $=\dfrac12\times${2 * m}\times${h}$`], r`${m * h}\text{ cm}^2`) };
        }
      },
      () => {
        const x = 4 * R(5, 35), b = (180 - x) / 2, v = x + b / 2;
        const T = fromAngles(x, b, b), { A, B, C } = T, ab = len(sub(A, B)), bc = len(sub(B, C));
        const t = ab / (ab + bc), D = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];
        must(near(angAt(B, D, C), v, 1e-5), 'bdc');
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle A=${deg(x)}$ 이다. $\angle B$ 의 이등분선이 변 $AC$ 와 만나는 점을 $D$ 라 할 때, $\angle BDC$ 의 크기를 구하시오.`,
          a: sol([r`$\angle B=(180^\circ-${deg(x)})\div2=${deg(b)}$ 이므로 $\angle ABD=${deg(b)}\div2=${deg(b / 2)}$`, r`$\angle BDC$ 는 $\triangle ABD$ 의 외각이므로 $\angle A+\angle ABD=${deg(x)}+${deg(b / 2)}$`], deg(v)) };
      }
    ],
    3: [
      () => {
        const x = 2 * R(31, 75), b = (180 - x) / 2; must(x > b);
        const T = fromAngles(x, b, b), { A, B, C } = T, t = (A[0] ** 2 + A[1] ** 2) / (2 * A[0]), D = [t, 0];
        must(near(angAt(D, A, C), x - b, 1e-5), 'dac');
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle A=${deg(x)}$ 이다. 변 $BC$ 위에 $AD=BD$ 가 되도록 점 $D$ 를 잡을 때, $\angle DAC$ 의 크기를 구하시오.`,
          a: sol([r`$\angle B=(180^\circ-${deg(x)})\div2=${deg(b)}$`, r`$AD=BD$ 이므로 $\angle BAD=\angle B=${deg(b)}$`, r`$\angle DAC=\angle A-\angle BAD=${deg(x)}-${deg(b)}$`], deg(x - b)) };
      },
      () => {
        const b = R(20, 80), [P, Q] = [0, 1];
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle B=${deg(b)}$ 이다. $BA$ 의 연장선 위의 점 $E$ 에 대하여 $\angle CAE$ 의 이등분선을 $AD$ 라 할 때, $\angle DAC$ 의 크기를 구하고 $AD$ 와 $BC$ 의 위치 관계를 말하시오.`,
          a: sol([r`$\angle CAE=\angle B+\angle C=${deg(2 * b)}$`, r`$AD$ 는 이등분선이므로 $\angle DAC=\angle EAD=${deg(b)}$`, r`$\angle EAD=\angle B$ (동위각) 이므로 $AD\parallel BC$`], r`$${b}^\circ$, 평행하다`, true) };
      },
      () => {
        const [a, b, c] = triple(), sw = Math.random() < .5, m = sw ? a : b, h = sw ? b : a;
        const A = [0, h], B = [-m, 0], C = [m, 0], p = R(-m + 1, m - 1) + .37, P = [p, 0];
        const bh = distLine(B, A, C);
        must(near(distLine(P, A, B) + distLine(P, A, C), bh, 1e-9), 'pd');
        const val = F(2 * m * h, c);
        return { q: r`$AB=AC=${c}\text{ cm}$, $BC=${2 * m}\text{ cm}$ 인 이등변삼각형 $ABC$ 의 변 $BC$ 위의 한 점 $P$ 에서 $AB$, $AC$ 에 내린 수선의 발을 각각 $D$, $E$ 라 할 때, $PD+PE$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ABC$ 의 넓이 $=\dfrac12\times${2 * m}\times${h}=${m * h}$`, r`$\triangle ABC=\triangle ABP+\triangle APC=\dfrac12\times${c}\times PD+\dfrac12\times${c}\times PE=\dfrac{${c}}{2}(PD+PE)$`, r`$PD+PE=\dfrac{2\times${m * h}}{${c}}$`], r`${ftex(val)}\text{ cm}`) };
      },
      () => {
        let x; do { x = R(20, 150); } while (x === 60 || x === 90);
        const base = x < 90, v = 180 - 2 * x;
        return { q: r`이등변삼각형의 한 내각의 크기가 $${deg(x)}$ 일 때, 꼭지각의 크기가 될 수 있는 값을 모두 구하시오.`,
          a: base ? sol([r`(i) $${deg(x)}$ 가 꼭지각인 경우: 꼭지각 $=${deg(x)}$`, r`(ii) $${deg(x)}$ 가 밑각인 경우: 꼭지각 $=180^\circ-${deg(x)}\times2=${deg(v)}$`], r`${deg(x)},\ ${deg(v)}`)
            : sol([r`$${deg(x)}$ 가 밑각이면 두 밑각의 합이 $${deg(2 * x)}$ 로 $180^\circ$ 이상이 되어 삼각형이 만들어지지 않아요.`, r`따라서 $${deg(x)}$ 는 꼭지각이어야 해요.`], deg(x)) };
      },
      () => {
        const b = R(30, 75), A = 180 - 2 * b, x = 2 * R(2, Math.floor((A - 1) / 2));
        must(x < A && x % 2 === 0);
        const T = fromAngles(A, b, b), P = T.A, Bp = T.B, Cp = T.C;
        const ab = len(sub(P, Bp)), bd = ab * Math.sin(x * D2R) / Math.sin((180 - b - x) * D2R), D = [bd, 0];
        must(near(angAt(Bp, P, D), x, 1e-6));
        const ad = len(sub(P, D)), E = [P[0] + (Cp[0] - P[0]) * ad / len(sub(Cp, P)), P[1] + (Cp[1] - P[1]) * ad / len(sub(Cp, P))];
        must(near(angAt(E, D, Cp), x / 2, 1e-5), 'edc');
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 에서 $\angle B=${deg(b)}$ 이다. 변 $BC$ 위의 점 $D$ 와 변 $AC$ 위의 점 $E$ 가 $AD=AE$ 를 만족하고 $\angle BAD=${deg(x)}$ 일 때, $\angle EDC$ 의 크기를 구하시오.`,
          a: sol([r`$\angle ADE=\angle AED=\angle a$ 라 하자. $\angle ADC=\angle B+\angle BAD=${deg(b)}+${deg(x)}$ (외각)`, r`$\angle AED=\angle C+\angle EDC$ (외각) 이므로 $\angle a=${deg(b)}+\angle EDC$`, r`$\angle ADC=\angle a+\angle EDC$ 에서 $${deg(b + x)}=${deg(b)}+2\angle EDC$, 즉 $2\angle EDC=${deg(x)}$`], deg(x / 2)) };
      }
    ]
  };

  /* ═════════════════ 1. 직각삼각형의 합동 조건 ═════════════════ */
  const S1 = {
    1: [
      () => {
        const [a, b, c] = triple(40), x = R(15, 75), kind = R(0, 4), [P, Q, S] = pick(NAMES.slice(0, 2)), [P2, Q2, S2] = P === 'A' ? ['D', 'E', 'F'] : ['S', 'T', 'U'];
        const head = r`$\triangle ${P}${Q}${S}$ 와 $\triangle ${P2}${Q2}${S2}$ 에서 $\angle ${S}=\angle ${S2}=90^\circ$ 이고`;
        const tail = r`일 때, 두 삼각형이 합동이 되는 조건을 쓰시오. (합동이 되지 않으면 ‘합동이 아니다’)`;
        if (kind === 0) return { q: `${head} ${r`$${P}${Q}=${P2}${Q2}=${c}\text{ cm}$, $\angle ${P}=\angle ${P2}=${deg(x)}$`} ${tail}`, a: sol([r`$\angle ${S}=90^\circ$ 이므로 $${P}${Q}$ 가 빗변이에요. 빗변의 길이와 한 예각의 크기가 각각 같아요.`], 'RHA 합동', true) };
        if (kind === 1) return { q: `${head} ${r`$${P}${Q}=${P2}${Q2}=${c}\text{ cm}$, $${Q}${S}=${Q2}${S2}=${a}\text{ cm}$`} ${tail}`, a: sol([r`빗변 $${P}${Q}$ 의 길이와 다른 한 변의 길이가 각각 같아요.`], 'RHS 합동', true) };
        if (kind === 2) return { q: `${head} ${r`$${P}${S}=${P2}${S2}=${b}\text{ cm}$, $${Q}${S}=${Q2}${S2}=${a}\text{ cm}$`} ${tail}`, a: sol([r`직각을 낀 두 변의 길이가 각각 같으므로 SAS 합동이에요. (빗변이 주어지지 않아 RHS 는 아니에요.)`], 'SAS 합동', true) };
        if (kind === 3) return { q: `${head} ${r`$\angle ${P}=\angle ${P2}=${deg(x)}$, $\angle ${Q}=\angle ${Q2}=${deg(90 - x)}$`} ${tail}`, a: sol([r`세 각의 크기가 각각 같지만 길이에 대한 조건이 없어요. 모양만 같은 닮은 삼각형이므로 합동이라고 할 수 없어요.`], '합동이 아니다', true) };
        return { q: `${head} ${r`$${P}${S}=${P2}${S2}=${b}\text{ cm}$, $\angle ${P}=\angle ${P2}=${deg(x)}$`} ${tail}`, a: sol([r`직각이 아닌 한 변과 그 양 끝각($\angle ${P}$, $\angle ${S}=90^\circ$)이 같으므로 ASA 합동이에요.`], 'ASA 합동', true) };
      },
      () => {
        const [P, Q, S] = pick(NAMES), t = R(0, 1), tt = ['RHA', 'RHS'][t];
        return { q: r`직각삼각형의 합동 조건 ${tt} 에 대한 설명이다. 빈칸에 알맞은 말을 차례로 쓰시오. (삼각형 $${P}${Q}${S}$, $\angle ${S}=90^\circ$)<br>${t === 0 ? '(    ) 의 길이와 한 (    ) 의 크기가 각각 같다.' : '(    ) 의 길이와 다른 한 (    ) 의 길이가 각각 같다.'}`,
          a: sol([t === 0 ? r`RHA 는 Right angle, Hypotenuse, Angle 의 약자로 빗변과 한 예각이 같을 때예요.` : r`RHS 는 Right angle, Hypotenuse, Side 의 약자로 빗변과 다른 한 변이 같을 때예요.`], t === 0 ? '빗변, 예각' : '빗변, 변', true) };
      },
      () => {
        const [a, b, c] = triple(50), swap = Math.random() < .5;
        const one = swap ? a : b, other = swap ? b : a;
        return { q: r`$\triangle ABC\equiv\triangle DEF$ 이고 $\angle C=\angle F=90^\circ$, $AB=DE=${c}\text{ cm}$, $AC=DF=${one}\text{ cm}$ 이다. $EF$ 의 길이를 구하시오.`,
          a: sol([r`빗변과 다른 한 변이 같으므로 RHS 합동이고, $EF=BC$ 예요.`, r`$BC=\sqrt{${c}^2-${one}^2}=\sqrt{${c * c - one * one}}=${other}$`], r`${other}\text{ cm}`) };
      },
      () => {
        const x = R(15, 75), y = R(15, 75), [P, Q, S] = pick(NAMES.slice(0, 2));
        const [P2, Q2, S2] = P === 'A' ? ['D', 'E', 'F'] : ['S', 'T', 'U'];
        return { q: r`$\triangle ${P}${Q}${S}\equiv\triangle ${P2}${Q2}${S2}$ (RHA 합동) 이고 $\angle ${S}=\angle ${S2}=90^\circ$, $\angle ${P}=${deg(x)}$ 이다. $\angle ${Q2}$ 의 크기를 구하시오.`,
          a: sol([r`합동인 도형의 대응각은 크기가 같아요. $\angle ${Q2}=\angle ${Q}$`, r`$\angle ${Q}=180^\circ-90^\circ-${deg(x)}$`], deg(90 - x)) };
      }
    ],
    2: [
      () => {
        const [a, b, c] = triple(50), sw = Math.random() < .5, oa = sw ? a : b, pa = sw ? b : a;
        const A = [oa, 0], P = [oa, pa];
        must(near(len(P), c));
        return { q: r`$\angle XOY$ 의 이등분선 위의 한 점 $P$ 에서 두 변 $OX$, $OY$ 에 내린 수선의 발을 각각 $A$, $B$ 라 하자. $OP=${c}\text{ cm}$, $OA=${oa}\text{ cm}$ 일 때, $PB$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle OPA\equiv\triangle OPB$ (RHA 합동) 이므로 $PB=PA$`, r`$PA=\sqrt{${c}^2-${oa}^2}=\sqrt{${c * c - oa * oa}}=${pa}$`], r`${pa}\text{ cm}`) };
      },
      () => {
        const [a, b, c] = triple(50), sw = Math.random() < .5, ae = sw ? a : b, h = sw ? b : a;
        const A = [0, 0], B = [c, 0], C = [ae, h], len2 = len(C);
        must(near(len2, c));
        const D = (() => { const u = [C[0] / c, C[1] / c], t = dot(sub(B, A), u); return [t * u[0], t * u[1]]; })();
        must(near(len(sub(B, D)), h, 1e-9), 'bd');
        return { q: r`$AB=AC=${c}\text{ cm}$ 인 이등변삼각형 $ABC$ 에서 $C$ 에서 $AB$ 에 내린 수선의 발을 $E$, $B$ 에서 $AC$ 에 내린 수선의 발을 $D$ 라 하자. $AE=${ae}\text{ cm}$ 일 때, $BD$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ABD\equiv\triangle ACE$ (RHA 합동: $\angle A$ 공통, $AB=AC$) 이므로 $BD=CE$`, r`$CE=\sqrt{${c}^2-${ae}^2}=\sqrt{${c * c - ae * ae}}=${h}$`], r`${h}\text{ cm}`) };
      },
      () => {
        const p = R(2, 12), q = R(2, 12);
        if (p === q) throw new Error('same');
        const A = [0, 0], Bp = [q, p], Cp = [-p, q];
        must(near(dot(sub(Bp, A), sub(Cp, A)), 0) && near(len(Bp), len(Cp)));
        return { q: r`$\angle A=90^\circ$, $AB=AC$ 인 직각이등변삼각형 $ABC$ 의 꼭짓점 $A$ 를 지나는 직선 $l$ 이 있다. $B$, $C$ 에서 $l$ 에 내린 수선의 발을 각각 $D$, $E$ 라 하고 $BD=${p}\text{ cm}$, $CE=${q}\text{ cm}$ 일 때, $DE$ 의 길이를 구하시오. (단, $B$, $C$ 는 $l$ 의 같은 쪽에 있다.)`,
          a: sol([r`$\triangle ABD\equiv\triangle CAE$ (RHA 합동) 이므로 $AD=CE=${q}$, $AE=BD=${p}$`, r`$DE=AD+AE=${q}+${p}$`], r`${p + q}\text{ cm}`) };
      },
      () => {
        const x = R(10, 40), [P, Q, S] = ['A', 'B', 'C'];
        const bc = 2 * R(3, 15);
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 의 꼭짓점 $A$ 에서 $BC$ 에 내린 수선의 발을 $D$ 라 하자. $\angle BAD=${deg(x)}$, $BC=${bc}\text{ cm}$ 일 때, $\angle B$ 의 크기와 $BD$ 의 길이를 차례로 구하시오.`,
          a: sol([r`$\triangle ABD\equiv\triangle ACD$ (RHS 합동) 이므로 $BD=CD=${bc}\div2=${bc / 2}$, $\angle BAD=\angle CAD$`, r`$\triangle ABD$ 에서 $\angle B=180^\circ-90^\circ-${deg(x)}=${deg(90 - x)}$`], r`${deg(90 - x)},\ ${bc / 2}\text{ cm}`) };
      }
    ],
    3: [
      () => {
        const [a, b, c] = triple(60), s = b, t = a, must1 = b > a;
        const sw = Math.random() < .5, S = sw ? b : a, Tt = sw ? a : b;
        const B = [0, 0], A = [0, S], E = [Tt, 0], Fp = [S, Tt];
        must(near(len(sub(A, E)), c) && near(len(sub(B, Fp)), c));
        must(near(dot(sub(E, A), sub(Fp, B)), 0, 1e-9));
        return { q: r`한 변의 길이가 $${S}\text{ cm}$ 인 정사각형 $ABCD$ 에서 변 $BC$ 위의 점 $E$ 와 변 $CD$ 위의 점 $F$ 가 $BE=CF=${Tt}\text{ cm}$ 를 만족한다. $AE$ 와 $BF$ 의 교점을 $G$ 라 할 때, $BF$ 의 길이와 $\angle AGB$ 의 크기를 차례로 구하시오.`,
          a: sol([r`$\triangle ABE\equiv\triangle BCF$ (SAS 합동) 이므로 $AE=BF$, $\angle BAE=\angle CBF$`, r`$AE=\sqrt{${S}^2+${Tt}^2}=\sqrt{${S * S + Tt * Tt}}=${c}$ 이므로 $BF=${c}$`, r`$\angle ABG+\angle BAG=\angle ABG+\angle CBF=\angle ABC=90^\circ$ 이므로 $\angle AGB=180^\circ-90^\circ=90^\circ$`], r`${c}\text{ cm},\ 90^\circ`) };
      },
      () => {
        const [a, b, c] = triple(60), sw = Math.random() < .5, bc = sw ? a : b, ac = sw ? b : a;
        const d = F(bc * ac, bc + c);
        const C = [0, 0], B = [bc, 0], A = [0, ac], D = [0, bc * ac / (bc + c)];
        must(near(distLine(D, A, B), D[1], 1e-9), 'dist');
        const area = F(c * bc * ac, 2 * (bc + c));
        return { q: r`$\angle C=90^\circ$, $AB=${c}\text{ cm}$, $BC=${bc}\text{ cm}$, $CA=${ac}\text{ cm}$ 인 직각삼각형 $ABC$ 에서 $\angle B$ 의 이등분선이 변 $AC$ 와 만나는 점을 $D$ 라 하자. $\triangle ABD$ 의 넓이를 구하시오.`,
          a: sol([r`$D$ 에서 $AB$ 에 내린 수선의 발을 $E$ 라 하면 $\triangle BCD\equiv\triangle BED$ (RHA 합동) 이므로 $DE=DC$, $BE=BC=${bc}$`, r`$AE=${c}-${bc}=${c - bc}$, $DC=x$ 라 하면 $AD=${ac}-x$ 이고 $\triangle ADE$ 에서 $(${ac}-x)^2=${c - bc}^2+x^2$`, r`$x=${ftex(d)}$ 이므로 $DE=${ftex(d)}$`, r`$\triangle ABD=\dfrac12\times${c}\times DE=\dfrac12\times${c}\times${ftex(d)}$`], r`${ftex(area)}\text{ cm}^2`) };
      },
      () => {
        const p = R(2, 14), q = R(2, 14);
        if (p === q) throw new Error('same');
        const Bp = [q, p], Dp = [q, 0], Ep = [-p, 0], Cp = [-p, q];
        const pts = [Bp, Dp, Ep, Cp];
        let s = 0; for (let i = 0; i < 4; i++) { const u = pts[i], v = pts[(i + 1) % 4]; s += u[0] * v[1] - v[0] * u[1]; }
        must(near(Math.abs(s) / 2, (p + q) ** 2 / 2, 1e-9));
        return { q: r`$\angle A=90^\circ$, $AB=AC$ 인 직각이등변삼각형 $ABC$ 의 꼭짓점 $A$ 를 지나는 직선 $l$ 에 $B$, $C$ 에서 내린 수선의 발을 각각 $D$, $E$ 라 하자. $BD=${p}\text{ cm}$, $CE=${q}\text{ cm}$ 일 때, 사다리꼴 $BDEC$ 의 넓이를 구하시오. (단, $B$, $C$ 는 $l$ 의 같은 쪽에 있다.)`,
          a: sol([r`$\triangle ABD\equiv\triangle CAE$ (RHA 합동) 이므로 $AD=CE=${q}$, $AE=BD=${p}$, $DE=${p + q}$`, r`사다리꼴의 윗변·아랫변은 $BD=${p}$, $CE=${q}$, 높이는 $DE=${p + q}$`, r`넓이 $=\dfrac12\times(${p}+${q})\times${p + q}$`], r`${ftex(F((p + q) ** 2, 2))}\text{ cm}^2`) };
      },
      () => {
        const a = 2 * R(2, 20), x = 2 * R(10, 40), d = R(2, 4);
        return { q: r`$AB=AC$ 인 이등변삼각형 $ABC$ 의 변 $BC$ 위의 점 $D$ 에서 $AB$, $AC$ 에 내린 수선의 발을 각각 $E$, $F$ 라 하자. $DE=DF$ 이고 $BC=${a}\text{ cm}$, $\angle A=${deg(x)}$ 일 때, $BD$ 의 길이와 $\angle BAD$ 의 크기를 차례로 구하시오.`,
          a: sol([r`$\triangle AED\equiv\triangle AFD$ (RHS 합동: $AD$ 는 공통, $DE=DF$) 이므로 $\angle EAD=\angle FAD$ 즉 $AD$ 는 $\angle A$ 의 이등분선이에요.`, r`이등변삼각형에서 꼭지각의 이등분선은 밑변을 이등분하므로 $BD=${a}\div2=${a / 2}$`, r`$\angle BAD=${deg(x)}\div2=${deg(x / 2)}$`], r`${a / 2}\text{ cm},\ ${deg(x / 2)}`) };
      }
    ]
  };

  /* ═════════════════ 2. 삼각형의 외심과 내심 ═════════════════ */
  const S2 = {
    1: [
      () => {
        const R0 = R(2, 15), [P, Q] = [0, 1];
        return { q: r`삼각형 $ABC$ 의 외심을 $O$ 라 하자. $OA=${R0}\text{ cm}$ 일 때, $OB+OC$ 의 길이를 구하시오.`,
          a: sol([r`외심 $O$ 는 세 꼭짓점에서 같은 거리에 있어요. $OA=OB=OC$`, r`$OB+OC=${R0}+${R0}$`], r`${2 * R0}\text{ cm}`) };
      },
      () => {
        const c = 2 * R(3, 25);
        return { q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 의 빗변 $AB$ 의 길이가 $${c}\text{ cm}$ 일 때, 외접원의 반지름의 길이를 구하시오.`,
          a: sol([r`직각삼각형의 외심은 빗변의 중점이에요.`, r`외접원의 반지름 $=\dfrac12AB=${c}\div2$`], r`${c / 2}\text{ cm}`) };
      },
      () => {
        const x = R(10, 30), y = R(10, 30), z = 90 - x - y;
        must(z > 0);
        return { q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하자. $\angle IBC=${deg(y)}$, $\angle ICA=${deg(z)}$ 일 때, $\angle IAB$ 의 크기를 구하시오.`,
          a: sol([r`내심은 세 각의 이등분선의 교점이므로 $\angle IAB=\angle IAC$, $\angle IBA=\angle IBC$, $\angle ICA=\angle ICB$`, r`$\angle IAB+\angle IBC+\angle ICA=90^\circ$ (세 내각의 합의 절반)`, r`$\angle IAB=90^\circ-${deg(y)}-${deg(z)}$`], deg(x)) };
      },
      () => {
        const d = R(2, 12), [P, Q] = [0, 1];
        return { q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하고, $I$ 에서 세 변 $BC$, $CA$, $AB$ 에 내린 수선의 발을 각각 $D$, $E$, $F$ 라 하자. $ID=${d}\text{ cm}$ 일 때, $IE+IF$ 의 길이를 구하시오.`,
          a: sol([r`내심은 세 변에서 같은 거리에 있어요. $ID=IE=IF$ (내접원의 반지름)`, r`$IE+IF=${d}+${d}$`], r`${2 * d}\text{ cm}`) };
      },
      () => {
        const x = 2 * R(10, 40), [P, Q] = [0, 1];
        return { q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하자. $\angle A=${deg(x)}$ 일 때, $\angle IAB$ 의 크기를 구하시오.`,
          a: sol([r`$AI$ 는 $\angle A$ 의 이등분선이에요.`, r`$\angle IAB=${deg(x)}\div2$`], deg(x / 2)) };
      }
    ],
    2: [
      () => {
        const A = R(40, 80), B = R(40, 80), C = 180 - A - B;
        must(C > 40 && C < 85 && A < 90 && B < 90);
        const T = fromAngles(A, B, C), O = circum(T);
        must(near(angAt(T.B, O, T.C), 2 * A, 1e-5), 'boc');
        return { q: r`삼각형 $ABC$ 의 외심을 $O$ 라 하자. $\angle A=${deg(A)}$ 일 때, $\angle BOC$ 의 크기를 구하시오.`,
          a: sol([r`원에서 한 호에 대한 중심각의 크기는 원주각의 $2$ 배예요. 외심 $O$ 는 외접원의 중심이에요.`, r`$\angle BOC=2\angle A=2\times${deg(A)}$`], deg(2 * A)) };
      },
      () => {
        const p = R(10, 35), q = R(10, 35), z = 90 - p - q;
        must(z > 5);
        return { q: r`삼각형 $ABC$ 의 외심을 $O$ 라 하자. $\angle OAB=${deg(p)}$, $\angle OBC=${deg(q)}$ 일 때, $\angle OCA$ 의 크기를 구하시오.`,
          a: sol([r`$OA=OB=OC$ 이므로 삼각형 $OAB$, $OBC$, $OCA$ 는 모두 이등변삼각형이에요. 그래서 $\angle OAB=\angle OBA$, $\angle OBC=\angle OCB$, $\angle OCA=\angle OAC$`, r`$\triangle ABC$ 의 내각의 합에서 $2(\angle OAB+\angle OBC+\angle OCA)=180^\circ$ 이므로 $\angle OAB+\angle OBC+\angle OCA=90^\circ$`, r`$\angle OCA=90^\circ-${deg(p)}-${deg(q)}$`], deg(z)) };
      },
      () => {
        const A = 2 * R(15, 40), B = R(40, 80), C = 180 - A - B;
        must(C > 30);
        const [a, b, c] = [Math.sin(A * D2R), Math.sin(B * D2R), Math.sin(C * D2R)], T = fromAngles(A, B, C), I = incenter(T, a, b, c);
        must(near(angAt(T.B, I, T.C), 90 + A / 2, 1e-5), 'bic');
        return { q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하자. $\angle A=${deg(A)}$ 일 때, $\angle BIC$ 의 크기를 구하시오.`,
          a: sol([r`$\angle IBC+\angle ICB=\dfrac12(\angle B+\angle C)=\dfrac12(180^\circ-${deg(A)})=${deg((180 - A) / 2)}$`, r`$\angle BIC=180^\circ-${deg((180 - A) / 2)}$`], deg(90 + A / 2)) };
      },
      () => {
        const [a, b, c] = triple(50), sw = Math.random() < .5, p = sw ? a : b, q = sw ? b : a;
        const rr = (p + q - c) / 2;
        must(Number.isInteger(rr));
        const T = { C: [0, 0], B: [p, 0], A: [0, q] }, I = incenter(T, p, q, c);
        must(near(I[0], rr) && near(I[1], rr), 'in');
        return { q: r`$\angle C=90^\circ$, $BC=${p}\text{ cm}$, $CA=${q}\text{ cm}$, $AB=${c}\text{ cm}$ 인 직각삼각형 $ABC$ 의 내접원의 반지름의 길이를 구하시오.`,
          a: sol([r`직각삼각형의 내접원 반지름 $r=\dfrac{(\text{직각을 낀 두 변의 합})-(\text{빗변})}{2}$`, r`$r=\dfrac{${p}+${q}-${c}}{2}$`], r`${rr}\text{ cm}`) };
      },
      () => {
        const rr = R(2, 9), s = R(3, 12) * 2 + R(0, 1) * 0, per = 2 * R(8, 30);
        const area = F(rr * per, 2);
        return { q: r`삼각형 $ABC$ 의 내접원의 반지름의 길이가 $${rr}\text{ cm}$ 이고 삼각형의 둘레의 길이가 $${per}\text{ cm}$ 일 때, 삼각형 $ABC$ 의 넓이를 구하시오.`,
          a: sol([r`내심에서 세 꼭짓점으로 선분을 그으면 삼각형이 세 개로 나뉘고, 각 삼각형의 높이는 내접원의 반지름 $r$ 이에요.`, r`$S=\dfrac12r(a+b+c)=\dfrac12\times${rr}\times${per}$`], r`${ftex(area)}\text{ cm}^2`) };
      },
      () => {
        const y = 2 * R(10, 40), z = 2 * R(10, 40), w = 180 - y - z;
        must(w > 20);
        return { q: r`삼각형 $ABC$ 의 내심을 $I$ 라 하자. $\angle B=${deg(y)}$, $\angle C=${deg(z)}$ 일 때, $\angle BIC$ 의 크기를 구하시오.`,
          a: sol([r`$\angle A=180^\circ-${deg(y)}-${deg(z)}=${deg(w)}$`, r`$\angle BIC=90^\circ+\dfrac12\angle A=90^\circ+${deg(w / 2)}$`], deg(90 + w / 2)) };
      }
    ],
    3: [
      () => {
        const sides = () => { for (;;) { const a = R(4, 20), b = R(4, 20), c = R(4, 20); if (a + b > c && a + c > b && b + c > a && (b + c - a) % 2 === 0) return [a, b, c]; } };
        const [a, b, c] = sides(), ad = (b + c - a) / 2;
        const T = fromSides(a, b, c), I = incenter(T, a, b, c);
        must(near(len(sub(T.A, T.B)), c));
        const t = ((I[0] - T.A[0]) * (T.B[0] - T.A[0]) + (I[1] - T.A[1]) * (T.B[1] - T.A[1])) / c;
        must(near(t, ad, 1e-9), 'tang');
        return { q: r`삼각형 $ABC$ 의 내접원이 변 $AB$, $BC$, $CA$ 와 만나는 점을 각각 $D$, $E$, $F$ 라 하자. $AB=${c}\text{ cm}$, $BC=${a}\text{ cm}$, $CA=${b}\text{ cm}$ 일 때, $AD$ 의 길이를 구하시오.`,
          a: sol([r`원 밖의 한 점에서 그은 두 접선의 길이는 같아요. $AD=AF=x$, $BD=BE=y$, $CE=CF=z$ 라 하면`, r`$x+y=${c}$, $y+z=${a}$, $z+x=${b}$`, r`세 식을 모두 더하면 $2(x+y+z)=${a + b + c}$ 이므로 $x+y+z=${(a + b + c) / 2}$, $x=${(a + b + c) / 2}-${a}$`], r`${ad}\text{ cm}`) };
      },
      () => {
        const [a, b, c] = triple(50), sw = Math.random() < .5, p = sw ? a : b, q = sw ? b : a;
        const rr = (p + q - c) / 2, RR = c / 2;
        must(Number.isInteger(rr));
        const T = { C: [0, 0], B: [p, 0], A: [0, q] }, O = circum(T);
        must(near(len(sub(O, T.A)), c / 2, 1e-9));
        const tot = F(RR * RR + rr * rr);
        return { q: r`$\angle C=90^\circ$, $BC=${p}\text{ cm}$, $CA=${q}\text{ cm}$, $AB=${c}\text{ cm}$ 인 직각삼각형 $ABC$ 의 외접원과 내접원의 넓이의 합을 구하시오.`,
          a: sol([r`외접원의 반지름 $R=\dfrac12AB=${ftex(F(c, 2))}$`, r`내접원의 반지름 $r=\dfrac{${p}+${q}-${c}}{2}=${rr}$`, r`넓이의 합 $=\pi R^2+\pi r^2=\pi\left(${ftex(F(c * c, 4))}+${rr * rr}\right)$`], r`${ftex(tot)}\pi\text{ cm}^2`) };
      },
      () => {
        const k = R(1, 6), a = 6 * k;
        const Rr = 2 * k, rr = k;
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정삼각형의 외접원의 반지름과 내접원의 반지름의 길이의 합을 구하시오. (단, 외심과 내심은 일치한다.)`,
          a: sol([r`정삼각형의 높이는 $\dfrac{\sqrt3}{2}\times${a}=${3 * k}\sqrt3$ 이에요.`, r`외심(=내심)은 무게중심이므로 높이를 $2:1$ 로 나눠요. 외접원의 반지름 $R=\dfrac23\times${3 * k}\sqrt3=${Rr}\sqrt3$, 내접원의 반지름 $r=\dfrac13\times${3 * k}\sqrt3=${rr === 1 ? '' : rr}\sqrt3$`, r`$R+r=${3 * k}\sqrt3$`], r`${3 * k}\sqrt{3}\text{ cm}`) };
      },
      () => {
        const sides = () => { for (;;) { const a = R(6, 20), b = R(6, 20), c = R(6, 20); if (a + b > c && a + c > b && b + c > a) return [a, b, c]; } };
        const [a, b, c] = sides();
        const T = fromSides(a, b, c), I = incenter(T, a, b, c), { A, B, C } = T;
        /* 내심 I 를 지나 BC 에 평행한 직선이 AB, AC 와 만나는 점 D, E */
        const ty = I[1], s = (A[1] - ty) / A[1], D = [A[0] + (B[0] - A[0]) * (1 - s * 0 - (ty / A[1]) * 0) * 0, 0];
        const fD = (A[1] - ty) / A[1];
        const Dp = [A[0] + (B[0] - A[0]) * fD, ty], Ep = [A[0] + (C[0] - A[0]) * fD, ty];
        const per = len(sub(A, Dp)) + len(sub(Dp, Ep)) + len(sub(Ep, A));
        must(near(per, c + b, 1e-9), 'per');
        return { q: r`삼각형 $ABC$ 의 내심 $I$ 를 지나고 $BC$ 에 평행한 직선이 $AB$, $AC$ 와 만나는 점을 각각 $D$, $E$ 라 하자. $AB=${c}\text{ cm}$, $AC=${b}\text{ cm}$, $BC=${a}\text{ cm}$ 일 때, $\triangle ADE$ 의 둘레의 길이를 구하시오.`,
          a: sol([r`$DE\parallel BC$ 이므로 $\angle DIB=\angle IBC=\angle IBD$ (엇각, 이등분선) 에서 $DB=DI$`, r`같은 방법으로 $EC=EI$ 이므로 $DE=DI+IE=DB+EC$`, r`$\triangle ADE$ 의 둘레 $=AD+DE+EA=AD+DB+EC+EA=AB+AC=${c}+${b}$`], r`${b + c}\text{ cm}`) };
      }
    ]
  };

  /* ═════════════════ 3. 평행사변형의 성질과 조건 ═════════════════ */
  const { lin } = window.H;
  const para = (a, b, th) => { const A = [0, 0], B = [a, 0], D = [b * Math.cos(th * D2R), b * Math.sin(th * D2R)]; return { A, B, D, C: [B[0] + D[0], B[1] + D[1]] }; };
  const COND = [
    ['두 쌍의 대변이 각각 평행하다', true, '이것이 평행사변형의 정의예요.'],
    ['두 쌍의 대변의 길이가 각각 같다', true, '평행사변형이 되는 조건이에요.'],
    ['두 쌍의 대각의 크기가 각각 같다', true, '평행사변형이 되는 조건이에요.'],
    ['두 대각선이 서로 다른 것을 이등분한다', true, '평행사변형이 되는 조건이에요.'],
    ['한 쌍의 대변이 평행하고 그 길이가 같다', true, '평행사변형이 되는 조건이에요.'],
    ['한 쌍의 대변이 평행하고 다른 한 쌍의 대변의 길이가 같다', false, '등변사다리꼴이 반례예요. (평행한 대변과 길이가 같은 다른 대변)'],
    ['두 대각선의 길이가 같다', false, '등변사다리꼴이 반례예요. 대각선의 길이만 같아서는 안 돼요.'],
    ['이웃하는 두 변의 길이가 같다', false, '연(鳶) 모양의 사각형이 반례예요.'],
    ['한 쌍의 대변의 길이가 같다', false, '한 쌍의 대변의 길이만 같아서는 평행사변형이 안 돼요.'],
    ['두 대각선이 서로 수직이다', false, '연 모양의 사각형이 반례예요.']
  ];
  const S3 = {
    1: [
      () => {
        const x = R(40, 140), t = pick(['B', 'C', 'D']), v = t === 'C' ? x : 180 - x;
        const P = para(R(3, 9), R(3, 9), x);
        must(near(angAt(P.D, P.A, P.B), x) && near(angAt(P.A, P.B, P.C), 180 - x) && near(angAt(P.B, P.C, P.D), x));
        return { q: r`평행사변형 $ABCD$ 에서 $\angle A=${deg(x)}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol(t === 'C' ? [r`평행사변형에서 두 쌍의 대각의 크기는 각각 같아요. $\angle C=\angle A$`] : [r`평행사변형에서 이웃하는 두 각의 크기의 합은 $180^\circ$ 예요.`, r`$\angle ${t === 'B' ? 'A+\\angle B' : 'A+\\angle D'}=180^\circ$ 이므로 $\angle ${t}=180^\circ-${deg(x)}$`], deg(v)) };
      },
      () => {
        const a = R(3, 20), b = R(3, 20), th = R(40, 120), P = para(a, b, th);
        must(near(len(sub(P.B, P.A)) + len(sub(P.C, P.B)) + len(sub(P.D, P.C)) + len(sub(P.A, P.D)), 2 * (a + b)));
        return { q: r`평행사변형 $ABCD$ 에서 $AB=${a}\text{ cm}$, $BC=${b}\text{ cm}$ 일 때, 평행사변형의 둘레의 길이를 구하시오.`,
          a: sol([r`평행사변형에서 두 쌍의 대변의 길이는 각각 같아요. $CD=AB=${a}\text{ cm}$, $DA=BC=${b}\text{ cm}$`, r`둘레 $=2\times(${a}+${b})=${2 * (a + b)}\text{ (cm)}$`], r`${2 * (a + b)}\text{ cm}`) };
      },
      () => {
        const m = R(2, 15), n = R(2, 15), t = pick(['AO', 'BO', 'CO', 'DO']), v = (t === 'AO' || t === 'CO') ? m : n;
        return { q: r`평행사변형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $AC=${2 * m}\text{ cm}$, $BD=${2 * n}\text{ cm}$ 일 때, $${t}$ 의 길이를 구하시오.`,
          a: sol([r`평행사변형의 두 대각선은 서로 다른 것을 이등분해요.`, (t === 'AO' || t === 'CO') ? r`$${t}=\dfrac12AC=\dfrac12\times${2 * m}$` : r`$${t}=\dfrac12BD=\dfrac12\times${2 * n}$`], r`${v}\text{ cm}`) };
      },
      () => {
        const [txt, ok, why] = pick(COND);
        return { q: r`사각형 $ABCD$ 가 다음 조건을 만족할 때, 이 사각형은 항상 평행사변형이라고 할 수 있는지 답하시오.<br>조건: ${txt}`,
          a: sol([ok ? r`평행사변형이 되는 조건 중 하나이므로 항상 평행사변형이에요. ${why}` : r`항상 평행사변형이 되는 것은 아니에요. ${why}`], ok ? '예 (항상 평행사변형이다)' : '아니요 (평행사변형이 아닐 수 있다)', true) };
      }
    ],
    2: [
      () => {
        const pairs = []; for (let m = 1; m <= 17; m++) for (let n = 1; n <= 17; n++) if (m !== n && gcd(m, n) === 1 && 180 % (m + n) === 0) pairs.push([m, n]);
        const [m, n] = pick(pairs), A = 180 * m / (m + n), B = 180 - A, t = pick(['A', 'B', 'C', 'D']), v = (t === 'A' || t === 'C') ? A : B;
        return { q: r`평행사변형 $ABCD$ 에서 $\angle A:\angle B=${m}:${n}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol([r`$\angle A+\angle B=180^\circ$ 이므로 $\angle A=180^\circ\times\dfrac{${m}}{${m + n}}=${deg(A)}$, $\angle B=${deg(B)}$`, r`마주 보는 두 각은 크기가 같으므로 $\angle C=\angle A$, $\angle D=\angle B$`], deg(v)) };
      },
      () => {
        const x0 = R(1, 9);
        let p, q, s, rr;
        do { p = R(1, 5); rr = R(1, 5); q = R(0, 8); s = p * x0 + q - rr * x0; } while (p === rr || s < -9 || s > 12 || rr * x0 + s <= 0);
        const t = pick(['AO', 'BO']), u = t === 'AO' ? 'CO' : 'DO', v = p * x0 + q;
        must(near(v, rr * x0 + s));
        return { q: r`평행사변형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $${t}=${lin(p, q)}\text{ cm}$, $${u}=${lin(rr, s)}\text{ cm}$ 일 때, $x$ 의 값과 $${t}$ 의 길이를 구하시오.`,
          a: sol([r`두 대각선은 서로 다른 것을 이등분하므로 $${t}=${u}$`, r`$${lin(p, q)}=${lin(rr, s)}$ 에서 $${lin(p - rr, 0)}=${s - q}$, $x=${x0}$`, r`$${t}=${p}\times${x0}${q ? '+' + q : ''}=${v}$`], r`$x=${x0},\ ${t}=${v}\text{ cm}$`, true) };
      },
      () => {
        const a = R(3, 12), b = a + R(1, 10), th = R(40, 130), P = para(a, b, th);
        /* ∠A 의 이등분선이 변 BC 와 만나는 점 E : BE = AB */
        const u = [1, 0], w = [Math.cos(th * D2R), Math.sin(th * D2R)], d = [u[0] + w[0], u[1] + w[1]];
        /* A + s d = B + t w */
        const det = d[0] * (-w[1]) - d[1] * (-w[0]), s = ((P.B[0]) * (-w[1]) - (P.B[1]) * (-w[0])) / det, tt = (d[0] * P.B[1] - d[1] * P.B[0]) / det;
        must(near(tt, a, 1e-9), 'BE');
        return { q: r`평행사변형 $ABCD$ 에서 $AB=${a}\text{ cm}$, $BC=${b}\text{ cm}$ 이다. $\angle A$ 의 이등분선이 변 $BC$ 와 만나는 점을 $E$ 라 할 때, $EC$ 의 길이를 구하시오.`,
          a: sol([r`$AD\parallel BC$ 이므로 $\angle DAE=\angle AEB$ (엇각)`, r`$\angle BAE=\angle DAE$ 이므로 $\angle BAE=\angle AEB$, 따라서 $\triangle ABE$ 는 이등변삼각형이에요. $BE=AB=${a}\text{ cm}$`, r`$EC=BC-BE=${b}-${a}=${b - a}\text{ (cm)}$`], r`${b - a}\text{ cm}`) };
      },
      () => {
        const a = R(3, 20), h = R(2, 15), mode = pick([0, 1]);
        if (mode === 0) return { q: r`평행사변형 $ABCD$ 에서 밑변 $BC=${a}\text{ cm}$ 이고 높이가 $${h}\text{ cm}$ 일 때, 평행사변형의 넓이를 구하시오.`,
          a: sol([r`(평행사변형의 넓이) $=$ (밑변의 길이) $\times$ (높이)`, r`$${a}\times${h}=${a * h}\text{ (cm}^2\text{)}$`], r`${a * h}\text{ cm}^2`) };
        return { q: r`넓이가 $${a * h}\text{ cm}^2$ 이고 밑변의 길이가 $${a}\text{ cm}$ 인 평행사변형의 높이를 구하시오.`,
          a: sol([r`(높이) $=$ (넓이) $\div$ (밑변의 길이) $=${a * h}\div${a}$`], r`${h}\text{ cm}`) };
      },
      () => {
        const k = R(3, 30), t = pick([0, 1]);
        if (t === 0) return { q: r`평행사변형 $ABCD$ 의 넓이가 $${4 * k}\text{ cm}^2$ 이고 두 대각선의 교점이 $O$ 일 때, $\triangle ABO$ 의 넓이를 구하시오.`,
          a: sol([r`평행사변형은 두 대각선에 의해 넓이가 같은 네 삼각형으로 나뉘어요.`, r`$\triangle ABO=\dfrac14\times${4 * k}=${k}\text{ (cm}^2\text{)}$`], r`${k}\text{ cm}^2`) };
        return { q: r`평행사변형 $ABCD$ 의 넓이가 $${4 * k}\text{ cm}^2$ 일 때, $\triangle ABC$ 의 넓이를 구하시오.`,
          a: sol([r`대각선 $AC$ 는 평행사변형을 합동인 두 삼각형으로 나눠요.`, r`$\triangle ABC=\dfrac12\times${4 * k}=${2 * k}\text{ (cm}^2\text{)}$`], r`${2 * k}\text{ cm}^2`) };
      }
    ],
    3: [
      () => {
        const b = R(6, 20), a = R(1, b - 2), th = R(40, 130), P = para(b, R(3, 9), th);
        const O = [(P.A[0] + P.C[0]) / 2, (P.A[1] + P.C[1]) / 2], E = [a, 0];
        const k = (P.D[1] - E[1]) / (O[1] - E[1]), F = [E[0] + (O[0] - E[0]) * k, P.D[1]];
        must(near(len(sub(F, P.D)), b - a, 1e-9), 'DF');
        return { q: r`평행사변형 $ABCD$ 의 두 대각선의 교점 $O$ 를 지나는 직선이 변 $AB$, $CD$ 와 만나는 점을 각각 $E$, $F$ 라 하자. $AB=${b}\text{ cm}$, $AE=${a}\text{ cm}$ 일 때, $DF$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle AOE$ 와 $\triangle COF$ 에서 $AO=CO$, $\angle AOE=\angle COF$ (맞꼭지각), $\angle OAE=\angle OCF$ (엇각)`, r`따라서 $\triangle AOE\equiv\triangle COF$ (ASA 합동) 이므로 $CF=AE=${a}\text{ cm}$`, r`$DF=CD-CF=${b}-${a}=${b - a}\text{ (cm)}$`], r`${b - a}\text{ cm}`) };
      },
      () => {
        const M = R(12, 40), s1 = R(3, M - 3), s2 = R(3, M - 3), t = pick(['PCD', 'PDA']);
        const v = t === 'PCD' ? M - s1 : M - s2;
        return { q: r`넓이가 $${2 * M}\text{ cm}^2$ 인 평행사변형 $ABCD$ 의 내부에 한 점 $P$ 가 있다. $\triangle PAB=${s1}\text{ cm}^2$, $\triangle PBC=${s2}\text{ cm}^2$ 일 때, $\triangle ${t}$ 의 넓이를 구하시오.`,
          a: sol([r`평행사변형 내부의 한 점 $P$ 에 대하여 $\triangle PAB+\triangle PCD=\triangle PBC+\triangle PDA=\dfrac12\times(\text{평행사변형의 넓이})=${M}\text{ cm}^2$`, t === 'PCD' ? r`$\triangle PCD=${M}-${s1}=${v}\text{ (cm}^2\text{)}$` : r`$\triangle PDA=${M}-${s2}=${v}\text{ (cm}^2\text{)}$`], r`${v}\text{ cm}^2`) };
      },
      () => {
        const x = 2 * R(20, 70), t = pick(['PAB', 'PBA']), th = 180 - x, P = para(R(4, 9), R(4, 9), th);
        const A = P.A, B = P.B, u1 = [1, 0], w1 = [Math.cos(th * D2R), Math.sin(th * D2R)];
        must(near(angAt(P.D, P.A, P.B), th) && near(angAt(P.A, P.B, P.C), 180 - th));
        const v = t === 'PAB' ? (180 - x) / 2 : x / 2;
        return { q: r`평행사변형 $ABCD$ 에서 $\angle D=${deg(x)}$ 이다. $\angle A$ 의 이등분선과 $\angle B$ 의 이등분선이 만나는 점을 $P$ 라 할 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol([r`$\angle A=180^\circ-\angle D=${deg(180 - x)}$, $\angle B=\angle D=${deg(x)}$`, r`$\angle PAB=\dfrac12\angle A=${deg((180 - x) / 2)}$, $\angle PBA=\dfrac12\angle B=${deg(x / 2)}$`, r`$\angle APB=180^\circ-(${deg((180 - x) / 2)}+${deg(x / 2)})=90^\circ$ 도 확인할 수 있어요.`], deg(v)) };
      },
      () => {
        const x0 = R(1, 9);
        let p, q, s, rr;
        do { p = R(1, 6); rr = R(1, 6); q = R(0, 9); s = p * x0 + q - rr * x0; } while (p === rr || s < -9 || s > 12 || rr * x0 + s <= 0);
        const mode = pick([0, 1]), v = p * x0 + q;
        if (mode === 0) return { q: r`사각형 $ABCD$ 에서 $AB\parallel DC$ 이고 $AB=${lin(p, q)}\text{ cm}$, $DC=${lin(rr, s)}\text{ cm}$ 이다. 이 사각형이 평행사변형이 되도록 하는 $x$ 의 값을 구하시오.`,
          a: sol([r`한 쌍의 대변이 평행하고 그 길이가 같으면 평행사변형이에요. 따라서 $AB=DC$`, r`$${lin(p, q)}=${lin(rr, s)}$ 에서 $${lin(p - rr, 0)}=${s - q}$, $x=${x0}$`], `${x0}`) };
        return { q: r`사각형 $ABCD$ 에서 $\angle A=(${lin(p, q)})^\circ$, $\angle C=(${lin(rr, s)})^\circ$ 이고 $\angle B=\angle D$ 이다. 이 사각형이 평행사변형이 되도록 하는 $x$ 의 값을 구하시오.`,
          a: sol([r`두 쌍의 대각의 크기가 각각 같으면 평행사변형이에요. $\angle B=\angle D$ 이므로 $\angle A=\angle C$ 이면 돼요.`, r`$${lin(p, q)}=${lin(rr, s)}$ 에서 $${lin(p - rr, 0)}=${s - q}$, $x=${x0}$`], `${x0}`) };
      }
    ]
  };

  /* ═════════════════ 4. 여러 가지 사각형 ═════════════════ */
  const RELS = [
    ['직사각형 ABCD 에서 두 대각선의 길이가 같다', true, '직사각형의 성질이에요.'],
    ['직사각형 ABCD 의 두 대각선은 서로 수직이다', false, '두 대각선이 수직인 것은 마름모의 성질이에요.'],
    ['마름모 ABCD 의 두 대각선은 서로 수직이다', true, '마름모의 성질이에요.'],
    ['마름모 ABCD 의 두 대각선의 길이는 항상 같다', false, '길이가 같은 것은 직사각형의 성질이에요. 정사각형일 때만 마름모의 대각선 길이가 같아요.'],
    ['정사각형 ABCD 의 두 대각선은 길이가 같고 서로 수직이다', true, '정사각형은 직사각형이면서 마름모예요.'],
    ['등변사다리꼴 ABCD 의 두 대각선의 길이는 같다', true, '등변사다리꼴의 성질이에요.'],
    ['등변사다리꼴 ABCD 의 두 대각선은 서로 다른 것을 이등분한다', false, '일반적인 등변사다리꼴은 평행사변형이 아니므로 대각선이 서로를 이등분하지 않아요.'],
    ['평행사변형 ABCD 에서 AC=BD 이면 직사각형이다', true, '대각선의 길이가 같은 평행사변형은 직사각형이에요.'],
    ['평행사변형 ABCD 에서 AC⊥BD 이면 마름모이다', true, '대각선이 수직인 평행사변형은 마름모예요.'],
    ['평행사변형 ABCD 에서 AB=BC 이면 마름모이다', true, '이웃하는 두 변의 길이가 같은 평행사변형은 마름모예요.'],
    ['평행사변형 ABCD 에서 ∠A=90° 이면 직사각형이다', true, '한 내각이 직각인 평행사변형은 직사각형이에요.'],
    ['직사각형 ABCD 에서 AB=BC 이면 정사각형이다', true, '이웃하는 두 변의 길이가 같은 직사각형은 정사각형이에요.'],
    ['마름모 ABCD 에서 ∠A=90° 이면 정사각형이다', true, '한 내각이 직각인 마름모는 정사각형이에요.'],
    ['대각선이 서로 수직인 사각형은 항상 마름모이다', false, '연 모양의 사각형이 반례예요.'],
    ['대각선의 길이가 같은 사각형은 항상 직사각형이다', false, '등변사다리꼴이 반례예요.'],
    ['직사각형은 항상 마름모이다', false, '직사각형은 네 변의 길이가 같지 않을 수 있어요.']
  ];
  const NAMEQ = [
    ['네 변의 길이가 모두 같은 평행사변형', '마름모'], ['네 내각의 크기가 모두 같은 사각형', '직사각형'],
    ['네 변의 길이가 모두 같고 네 내각의 크기가 모두 같은 사각형', '정사각형'], ['평행한 대변이 한 쌍뿐이고 밑변의 양 끝 각의 크기가 같은 사각형', '등변사다리꼴'],
    ['두 쌍의 대변이 각각 평행하고 한 내각이 직각인 사각형', '직사각형'], ['두 대각선이 서로 수직이등분하고 길이가 같은 사각형', '정사각형'],
    ['한 쌍의 대변만 평행한 사각형', '사다리꼴'], ['두 대각선이 서로 수직이등분하는 사각형', '마름모']
  ];
  const S4 = {
    1: [
      () => {
        const m = R(2, 15), t = pick(['OB', 'BD', 'OD']), v = t === 'BD' ? 2 * m : m;
        return { q: r`직사각형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $AC=${2 * m}\text{ cm}$ 일 때, $${t}$ 의 길이를 구하시오.`,
          a: sol([r`직사각형의 두 대각선은 길이가 같고 서로 다른 것을 이등분해요. $BD=AC=${2 * m}\text{ cm}$`, t === 'BD' ? r`$BD=${2 * m}\text{ cm}$` : r`$${t}=\dfrac12BD=\dfrac12\times${2 * m}=${m}\text{ (cm)}$`], r`${v}\text{ cm}`) };
      },
      () => {
        const x = R(40, 140), s = R(3, 20), t = pick(['B', 'C', 'D', 'perim']);
        if (t === 'perim') return { q: r`마름모 $ABCD$ 의 한 변의 길이가 $${s}\text{ cm}$ 일 때, 둘레의 길이를 구하시오.`,
          a: sol([r`마름모는 네 변의 길이가 모두 같아요.`, r`$4\times${s}=${4 * s}\text{ (cm)}$`], r`${4 * s}\text{ cm}`) };
        const v = t === 'C' ? x : 180 - x;
        return { q: r`마름모 $ABCD$ 에서 $\angle A=${deg(x)}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol([r`마름모는 평행사변형이므로 마주 보는 각의 크기는 같고 이웃하는 두 각의 크기의 합은 $180^\circ$ 예요.`, t === 'C' ? r`$\angle C=\angle A=${deg(x)}$` : r`$\angle ${t}=180^\circ-${deg(x)}=${deg(180 - x)}$`], deg(v)) };
      },
      () => {
        const m = R(2, 15), t = pick(['BO', 'BD']);
        return { q: r`정사각형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $AC=${2 * m}\text{ cm}$ 일 때, $${t}$ 의 길이와 $\angle AOB$ 의 크기를 차례로 구하시오.`,
          a: sol([r`정사각형의 두 대각선은 길이가 같고, 서로 다른 것을 수직이등분해요.`, t === 'BO' ? r`$BO=\dfrac12BD=\dfrac12\times${2 * m}=${m}\text{ (cm)}$, $\angle AOB=90^\circ$` : r`$BD=AC=${2 * m}\text{ cm}$, $\angle AOB=90^\circ$`], r`$${t === 'BO' ? m : 2 * m}\text{ cm},\ 90^\circ$`, true) };
      },
      () => {
        const [d, n] = pick(NAMEQ);
        return { q: r`다음 설명에 알맞은 사각형의 이름을 구하시오.<br>${d}`,
          a: sol([r`성질을 하나씩 떠올려 알맞은 사각형을 찾아요.`], n, true) };
      },
      () => {
        const x = R(50, 130), t = pick(['C', 'A', 'D']), v = t === 'C' ? x : 180 - x;
        return { q: r`$AD\parallel BC$ 이고 $AB=DC$ 인 등변사다리꼴 $ABCD$ 에서 $\angle B=${deg(x)}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol([r`등변사다리꼴에서 밑변의 양 끝 각의 크기는 같아요. $\angle C=\angle B=${deg(x)}$`, r`$AD\parallel BC$ 이므로 $\angle A+\angle B=180^\circ$, $\angle D+\angle C=180^\circ$`, t === 'C' ? r`$\angle C=${deg(x)}$` : r`$\angle ${t}=180^\circ-${deg(x)}=${deg(180 - x)}$`], deg(v)) };
      }
    ],
    2: [
      () => {
        const p = R(2, 15) * 2, q = R(2, 20);
        return { q: r`두 대각선의 길이가 $${p}\text{ cm}$, $${q}\text{ cm}$ 인 마름모의 넓이를 구하시오.`,
          a: sol([r`(마름모의 넓이) $=\dfrac12\times$ (한 대각선의 길이) $\times$ (다른 대각선의 길이)`, r`$\dfrac12\times${p}\times${q}=${p * q / 2}\text{ (cm}^2\text{)}$`], r`${p * q / 2}\text{ cm}^2`) };
      },
      () => {
        const k = R(2, 15), s = pick(['변', '둘레']), c = R(3, 25);
        if (s === '변') return { q: r`마름모 $ABCD$ 의 둘레의 길이가 $${4 * c}\text{ cm}$ 일 때, 한 변의 길이를 구하시오.`,
          a: sol([r`마름모는 네 변의 길이가 모두 같으므로 한 변의 길이는 둘레의 $\dfrac14$ 이에요.`, r`$${4 * c}\div4=${c}\text{ (cm)}$`], r`${c}\text{ cm}`) };
        const a = R(3, 20), b = R(3, 20), t = R(2, 20);
        return { q: r`$AD\parallel BC$, $AB=DC=${t}\text{ cm}$ 인 등변사다리꼴 $ABCD$ 에서 $AD=${a}\text{ cm}$, $BC=${a + b}\text{ cm}$ 일 때, 둘레의 길이를 구하시오.`,
          a: sol([r`(둘레) $=AB+BC+CD+DA$`, r`$${t}+${a + b}+${t}+${a}=${2 * t + 2 * a + b}\text{ (cm)}$`], r`${2 * t + 2 * a + b}\text{ cm}`) };
      },
      () => {
        const [txt, ok, why] = pick(RELS);
        return { q: r`다음 설명이 옳은지 옳지 않은지 답하시오.<br>${txt}`,
          a: sol([why], ok ? '옳다' : '옳지 않다', true) };
      },
      () => {
        const x0 = R(1, 9);
        let p, q, s, rr;
        do { p = R(1, 6); rr = R(1, 6); q = R(0, 9); s = p * x0 + q - rr * x0; } while (p === rr || s < -9 || s > 12 || rr * x0 + s <= 0);
        const v = p * x0 + q;
        return { q: r`$AD\parallel BC$, $AB=DC$ 인 등변사다리꼴 $ABCD$ 에서 $AC=${lin(p, q)}\text{ cm}$, $BD=${lin(rr, s)}\text{ cm}$ 일 때, $x$ 의 값과 $AC$ 의 길이를 구하시오.`,
          a: sol([r`등변사다리꼴의 두 대각선의 길이는 같아요. $AC=BD$`, r`$${lin(p, q)}=${lin(rr, s)}$ 에서 $${lin(p - rr, 0)}=${s - q}$, $x=${x0}$`, r`$AC=${p}\times${x0}${q ? '+' + q : ''}=${v}\text{ (cm)}$`], r`$x=${x0},\ AC=${v}\text{ cm}$`, true) };
      },
      () => {
        const x = 2 * R(20, 70), t = pick(['OAB', 'OAD']), v = t === 'OAB' ? (180 - x) / 2 : x / 2;
        return { q: r`직사각형 $ABCD$ 의 두 대각선의 교점을 $O$ 라 하자. $\angle AOB=${deg(x)}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol([r`$OA=OB$ 이므로 $\triangle OAB$ 는 이등변삼각형이에요. $\angle OAB=\dfrac{180^\circ-${deg(x)}}{2}=${deg((180 - x) / 2)}$`, r`$\angle DAB=90^\circ$ 이므로 $\angle OAD=90^\circ-${deg((180 - x) / 2)}=${deg(x / 2)}$`], deg(v)) };
      },
      () => {
        const w = R(3, 20), P = R(w + 2, w + 20), h = P - w;
        return { q: r`둘레의 길이가 $${2 * P}\text{ cm}$ 이고 가로의 길이가 $${w}\text{ cm}$ 인 직사각형의 넓이를 구하시오.`,
          a: sol([r`(가로)$+$(세로) $=${2 * P}\div2=${P}\text{ cm}$ 이므로 세로의 길이는 $${P}-${w}=${h}\text{ cm}$`, r`(넓이) $=${w}\times${h}=${w * h}\text{ (cm}^2\text{)}$`], r`${w * h}\text{ cm}^2`) };
      }
    ],
    3: [
      () => {
        const x = 2 * R(20, 70), t = pick(['ABD', 'BAC']), v = t === 'ABD' ? (180 - x) / 2 : x / 2;
        const side = 5, th = x, A = [0, 0], B = [side, 0], D = [side * Math.cos(th * D2R), side * Math.sin(th * D2R)], C = [B[0] + D[0], B[1] + D[1]];
        must(near(angAt(A, B, D), (180 - x) / 2) && near(angAt(B, A, C), x / 2), 'rhombus');
        return { q: r`마름모 $ABCD$ 에서 $\angle A=${deg(x)}$ 일 때, $\angle ${t}$ 의 크기를 구하시오.`,
          a: sol(t === 'ABD' ? [r`$AB=AD$ 이므로 $\triangle ABD$ 는 이등변삼각형이에요.`, r`$\angle ABD=\dfrac{180^\circ-${deg(x)}}{2}=${deg(v)}$`] : [r`마름모의 대각선 $AC$ 는 $\angle A$ 를 이등분해요.`, r`$\angle BAC=\dfrac12\times${deg(x)}=${deg(v)}$`], deg(v)) };
      },
      () => {
        const a = R(3, 25);
        return { q: r`마름모 $ABCD$ 에서 $AB=AC=${a}\text{ cm}$ 일 때, $\angle ABC$ 의 크기와 마름모의 둘레의 길이를 차례로 구하시오.`,
          a: sol([r`마름모이므로 $AB=BC$. 그런데 $AB=AC$ 이므로 $AB=BC=CA$, 즉 $\triangle ABC$ 는 정삼각형이에요. $\angle ABC=60^\circ$`, r`둘레 $=4\times${a}=${4 * a}\text{ (cm)}$`], r`$60^\circ,\ ${4 * a}\text{ cm}$`, true) };
      },
      () => {
        const type = pick(['rect', 'iso', 'rho', 'para']), d = 2 * R(3, 20);
        if (type === 'rect' || type === 'iso') {
          const nm = type === 'rect' ? '직사각형' : '등변사다리꼴';
          return { q: r`${nm} $ABCD$ 의 네 변의 중점을 차례로 $E$, $F$, $G$, $H$ 라 하자. $AC=${d}\text{ cm}$ 일 때, 사각형 $EFGH$ 의 둘레의 길이를 구하시오.`,
            a: sol([r`삼각형의 두 변의 중점을 연결한 선분의 길이는 나머지 한 변의 $\dfrac12$ 이므로 $EF=HG=\dfrac12AC$, $FG=EH=\dfrac12BD$`, r`${nm}의 두 대각선의 길이는 같으므로 $BD=AC=${d}\text{ cm}$ 이고, $EFGH$ 는 네 변의 길이가 모두 $${d / 2}\text{ cm}$ 인 마름모예요.`, r`둘레 $=4\times${d / 2}=${2 * d}\text{ (cm)}$`], r`${2 * d}\text{ cm}`) };
        }
        const q2 = 2 * R(3, 20);
        return { q: r`${type === 'rho' ? '마름모' : '평행사변형'} $ABCD$ 의 네 변의 중점을 차례로 $E$, $F$, $G$, $H$ 라 하자. $AC=${d}\text{ cm}$, $BD=${q2}\text{ cm}$ 일 때, 사각형 $EFGH$ 의 둘레의 길이를 구하시오.`,
          a: sol([r`중점연결 정리에 의해 $EF=HG=\dfrac12AC=${d / 2}\text{ cm}$, $FG=EH=\dfrac12BD=${q2 / 2}\text{ cm}$`, r`둘레 $=2\times(${d / 2}+${q2 / 2})=${d + q2}\text{ (cm)}$`], r`${d + q2}\text{ cm}`) };
      },
      () => {
        const x = R(10, 80), s = R(5, 12), e = s * Math.tan(x * D2R);
        const A = [0, 0], B = [s, 0], C = [s, s], D = [0, s], E = [s, e], F = [s - e, s];
        must(near(angAt(A, B, F), 90 - x, 1e-7), 'sq');
        return { q: r`정사각형 $ABCD$ 의 변 $BC$, $CD$ 위에 각각 점 $E$, $F$ 를 $BE=CF$ 가 되도록 잡았다. $\angle BAE=${deg(x)}$ 일 때, $\angle ABF$ 의 크기를 구하시오.`,
          a: sol([r`$\triangle ABE$ 와 $\triangle BCF$ 에서 $AB=BC$, $\angle ABE=\angle BCF=90^\circ$, $BE=CF$ 이므로 $\triangle ABE\equiv\triangle BCF$ (SAS 합동)`, r`따라서 $\angle BAE=\angle CBF=${deg(x)}$`, r`$\angle ABF=\angle ABC-\angle CBF=90^\circ-${deg(x)}=${deg(90 - x)}$`], deg(90 - x)) };
      }
    ]
  };

  Object.assign(window.GEN, { figure: [S0, S1, S2, S3, S4] });
})();

  

/* 중2 문제 생성기 ⑦ 도형의 닮음 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, sol, ftex, F } = window.H;

  const ov = s => `\\overline{${s}}`;
  const cm = v => `${v}\\text{ cm}`;
  const mm = v => `${v}\\text{ m}`;
  const sq = n => n * n;
  const cube = n => n * n * n;
  const near = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
  const must = (a, b) => { if (!near(a, b)) throw new Error('check mismatch ' + a + ' vs ' + b); };

  /* 서로소인 자연수 쌍 m<n */
  const coprimePair = (hi = 9) => { for (;;) { const m = R(1, hi - 1), n = R(m + 1, hi); if (gcd(m, n) === 1) return [m, n]; } };
  /* 변의 길이가 삼각형이 되는 세 수 */
  const triSides = (lo = 3, hi = 9) => { for (;;) { const s = [R(lo, hi), R(lo, hi), R(lo, hi)]; const [a, b, c] = s.slice().sort((x, y) => x - y); if (a + b > c && !(a === b && b === c)) return s; } };

  /* 좌표 도구 (검증용) */
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const area = pts => { let s = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(s) / 2; };
  const inter = (p1, p2, p3, p4) => { // 직선 p1p2 와 p3p4 의 교점
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  };
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const frTex = (n, d) => ftex(F(n, d));

  /* ═════════════════ 0. 닮음의 뜻과 성질 ═════════════════ */
  const ALWAYS = [['정삼각형', 1], ['정사각형', 1], ['원', 1], ['구', 1], ['직각이등변삼각형', 1], ['정오각형', 1], ['정육면체', 1], ['중심각의 크기가 같은 두 부채꼴', 1], ['정팔각형', 1], ['이등변삼각형', 0], ['직사각형', 0], ['마름모', 0], ['평행사변형', 0], ['직육면체', 0], ['사다리꼴', 0], ['직각삼각형', 0]];

  const S0 = {
    1: [
      () => {
        const [m, n] = coprimePair(9), k = R(2, 9), askBig = Math.random() < 0.5;
        const given = askBig ? m * k : n * k, ans = askBig ? n * k : m * k;
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 도형 $A$, $B$ 가 있다. 도형 $A$ 의 한 변의 길이가 $${cm(askBig ? m * k : n * k)}$ 일 때, 이에 대응하는 도형 $B$ 의 변의 길이를 구하시오.`.replace(/./g, c => c).replace('A$ 의 한 변', 'A$ 의 한 변'),
          a: sol([r`닮은 도형에서 대응하는 변의 길이의 비는 닮음비와 같아요.`, askBig ? r`$${m}:${n}=${given}:x$ 에서 $x=${given}\times\dfrac{${n}}{${m}}=${ans}$` : r`$${m}:${n}=${given}:x$ 에서 $x=${given}\times\dfrac{${n}}{${m}}=${F(given * n, m).n}/${F(given * n, m).d}$`], `${askBig ? ans : ftex(F(given * n, m))}\\text{ cm}`) };
      },
      () => {
        const [m, n] = coprimePair(9);
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 평면도형의 넓이의 비를 가장 간단한 자연수의 비로 나타내시오.`,
          a: sol([r`닮음비가 $m:n$ 이면 넓이의 비는 $m^2:n^2$ 이에요.`, r`$${m}^2:${n}^2=${sq(m)}:${sq(n)}$`], `${sq(m)}:${sq(n)}`) };
      },
      () => {
        const [m, n] = coprimePair(7);
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 입체도형의 부피의 비를 가장 간단한 자연수의 비로 나타내시오.`,
          a: sol([r`닮음비가 $m:n$ 이면 부피의 비는 $m^3:n^3$ 이에요.`, r`$${m}^3:${n}^3=${cube(m)}:${cube(n)}$`], `${cube(m)}:${cube(n)}`) };
      },
      () => {
        const [m, n] = coprimePair(9);
        return { q: r`닮은 두 평면도형의 넓이의 비가 $${sq(m)}:${sq(n)}$ 일 때, 닮음비를 가장 간단한 자연수의 비로 나타내시오.`,
          a: sol([r`넓이의 비는 닮음비의 제곱이므로 $${sq(m)}=${m}^2,\ ${sq(n)}=${n}^2$ 이에요.`, r`닮음비는 $${m}:${n}$`], `${m}:${n}`) };
      },
      () => {
        const a = R(30, 80), b = R(30, 80);
        if (a + b >= 170) return null;
        const [x, y, z] = pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['K', 'L', 'M']]), [x2, y2, z2] = pick([['D', 'E', 'F'], ['S', 'T', 'U'], ['X', 'Y', 'Z']]);
        return { q: r`$\triangle ${x}${y}${z}\backsim\triangle ${x2}${y2}${z2}$ 이고 $\angle ${x}=${a}^\circ,\ \angle ${y}=${b}^\circ$ 일 때, $\angle ${z2}$ 의 크기를 구하시오.`,
          a: sol([r`닮은 도형에서 대응각의 크기는 같아요. $\angle ${z}=\angle ${z2}$`, r`$\angle ${z}=180^\circ-${a}^\circ-${b}^\circ=${180 - a - b}^\circ$`], `${180 - a - b}^\circ`) };
      },
      () => {
        const items = shuffle(ALWAYS).slice(0, 5), cnt = items.filter(x => x[1]).length;
        const names = items.map(x => x[0]);
        return { q: r`다음 중 항상 닮은 도형인 것(같은 종류의 두 도형이 항상 닮음인 것)은 모두 몇 개인지 구하시오.<br>${names.join(', ')}`,
          a: sol([r`항상 닮음인 것: 정다각형끼리(변의 수가 같을 때), 원, 구, 정육면체, 직각이등변삼각형, 중심각이 같은 부채꼴 등이에요.`, `해당하는 것: ${items.filter(x => x[1]).map(x => x[0]).join(', ') || '없음'}`], `${cnt}개`, true) };
      }
    ],
    2: [
      () => {
        const [m, n] = coprimePair(6), t = R(1, 5), k = R(1, 6);
        return { q: r`닮은 두 삼각형 $A$, $B$ 의 넓이가 각각 $${cm2(sq(m) * t)}$, $${cm2(sq(n) * t)}$ 이다. 삼각형 $A$ 의 한 변의 길이가 $${cm(m * k)}$ 일 때, 이에 대응하는 삼각형 $B$ 의 변의 길이를 구하시오.`,
          a: sol([r`넓이의 비는 $${sq(m) * t}:${sq(n) * t}=${sq(m)}:${sq(n)}=${m}^2:${n}^2$ 이므로 닮음비는 $${m}:${n}$ 이에요.`, r`$${m}:${n}=${m * k}:x$ 에서 $x=${n * k}$`], `${n * k}\\text{ cm}`) };
      },
      () => {
        const [m, n] = coprimePair(6), t = R(1, 6);
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 입체도형 $A$, $B$ 가 있다. $A$ 의 겉넓이가 $${cm2(sq(m) * t)}$ 일 때, $B$ 의 겉넓이를 구하시오.`,
          a: sol([r`겉넓이의 비는 $${m}^2:${n}^2=${sq(m)}:${sq(n)}$ 이에요.`, r`$${sq(m)}:${sq(n)}=${sq(m) * t}:x$ 에서 $x=${sq(n) * t}$`], `${sq(n) * t}\\text{ cm}^2`) };
      },
      () => {
        const [m, n] = coprimePair(5), t = R(1, 5);
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 입체도형 $A$, $B$ 가 있다. $A$ 의 부피가 $${cm3(cube(m) * t)}$ 일 때, $B$ 의 부피를 구하시오.`,
          a: sol([r`부피의 비는 $${m}^3:${n}^3=${cube(m)}:${cube(n)}$ 이에요.`, r`$${cube(m)}:${cube(n)}=${cube(m) * t}:x$ 에서 $x=${cube(n) * t}$`], `${cube(n) * t}\\text{ cm}^3`) };
      },
      () => {
        const [m, n] = coprimePair(7), k = R(2, 5);
        return { q: r`반지름의 길이가 각각 $${cm(m * k)}$, $${cm(n * k)}$ 인 두 원의 넓이의 비를 가장 간단한 자연수의 비로 나타내시오.`,
          a: sol([r`모든 원은 닮은 도형이고, 닮음비는 반지름의 비와 같아요. $${m * k}:${n * k}=${m}:${n}$`, r`넓이의 비는 $${m}^2:${n}^2=${sq(m)}:${sq(n)}$`], `${sq(m)}:${sq(n)}`) };
      },
      () => {
        const [m, n] = coprimePair(5), t = R(1, 4), k = R(1, 5);
        return { q: r`높이가 각각 $${cm(m * k)}$, $${cm(n * k)}$ 인 닮은 두 원뿔 $A$, $B$ 가 있다. $A$ 의 부피가 $${cm3(cube(m) * t)}\pi$ 일 때, $B$ 의 부피를 구하시오.`.replace('\\pi', '\\pi'),
          a: sol([r`닮음비는 높이의 비 $${m * k}:${n * k}=${m}:${n}$ 이에요.`, r`부피의 비는 $${cube(m)}:${cube(n)}$ 이므로 $${cube(m)}:${cube(n)}=${cube(m) * t}\pi:x$`, r`$x=${cube(n) * t}\pi$`], `${cube(n) * t}\\pi\\text{ cm}^3`) };
      }
    ],
    3: [
      () => {
        const [m, n] = coprimePair(6), askVol = Math.random() < 0.5;
        if (askVol) {
          const t = R(1, 5);
          return { q: r`닮은 두 입체도형 $A$, $B$ 의 겉넓이의 비가 $${sq(m)}:${sq(n)}$ 이다. $A$ 의 부피가 $${cm3(cube(m) * t)}$ 일 때, $B$ 의 부피를 구하시오.`,
            a: sol([r`겉넓이의 비가 $${m}^2:${n}^2$ 이므로 닮음비는 $${m}:${n}$ 이에요.`, r`부피의 비는 $${m}^3:${n}^3=${cube(m)}:${cube(n)}$`, r`$${cube(m)}:${cube(n)}=${cube(m) * t}:x$ 에서 $x=${cube(n) * t}$`], `${cube(n) * t}\\text{ cm}^3`) };
        }
        return { q: r`닮은 두 입체도형의 겉넓이의 비가 $${sq(m)}:${sq(n)}$ 일 때, 부피의 비를 가장 간단한 자연수의 비로 나타내시오.`,
          a: sol([r`겉넓이의 비 $${sq(m)}:${sq(n)}=${m}^2:${n}^2$ 이므로 닮음비는 $${m}:${n}$ 이에요.`, r`부피의 비는 $${m}^3:${n}^3=${cube(m)}:${cube(n)}$`], `${cube(m)}:${cube(n)}`) };
      },
      () => {
        const [m, n] = coprimePair(6), t = R(1, 6), sum = Math.random() < 0.5;
        const A = sq(m) * t, B = sq(n) * t;
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 도형 $A$, $B$ 의 넓이의 ${sum ? '합' : '차'}가 $${cm2(sum ? A + B : B - A)}$ 일 때, 작은 도형의 넓이를 구하시오.`,
          a: sol([r`넓이의 비는 $${sq(m)}:${sq(n)}$ 이므로 작은 도형의 넓이를 $${sq(m)}a$, 큰 도형의 넓이를 $${sq(n)}a$ 라 해요.`, r`${sum ? `$${sq(m)}a+${sq(n)}a=${sq(m) + sq(n)}a=${A + B}$` : `$${sq(n)}a-${sq(m)}a=${sq(n) - sq(m)}a=${B - A}$`} 에서 $a=${t}$`, r`작은 도형의 넓이는 $${sq(m)}\times ${t}=${A}$`], `${A}\\text{ cm}^2`) };
      },
      () => {
        const [m, n] = coprimePair(5), t = R(1, 4), what = pick(['fill', 'rest', 'height']);
        const V = cube(n) * t, w = cube(m) * t;
        if (what === 'fill') return { q: r`높이가 $${cm(n * 2)}$ 인 원뿔 모양의 빈 용기에 꼭짓점이 아래로 가도록 놓고 물을 높이 $${cm(m * 2)}$ 까지 채웠다. 이 용기에 가득 채울 수 있는 물의 부피가 $${cm3(V)}$ 일 때, 지금 들어 있는 물의 부피를 구하시오.`,
          a: sol([r`물이 담긴 부분도 원뿔이고 용기와 닮음이에요. 닮음비는 높이의 비 $${m * 2}:${n * 2}=${m}:${n}$`, r`부피의 비는 $${cube(m)}:${cube(n)}$ 이므로 $${cube(m)}:${cube(n)}=x:${V}$`, r`$x=${w}$`], `${w}\\text{ cm}^3`) };
        if (what === 'rest') return { q: r`높이가 $${cm(n * 2)}$ 인 원뿔 모양의 빈 용기에 꼭짓점이 아래로 가도록 놓고 물을 높이 $${cm(m * 2)}$ 까지 채웠다. 이 용기에 가득 채울 수 있는 물의 부피가 $${cm3(V)}$ 일 때, 물을 더 채워야 하는 양을 구하시오.`,
          a: sol([r`닮음비는 높이의 비 $${m}:${n}$, 부피의 비는 $${cube(m)}:${cube(n)}$ 이에요.`, r`지금 들어 있는 물의 부피는 $${w}$`, r`더 채워야 하는 양은 $${V}-${w}=${V - w}$`], `${V - w}\\text{ cm}^3`) };
        return { q: r`원뿔 모양의 용기에 꼭짓점이 아래로 가도록 놓고 물을 채웠다. 용기에 가득 채웠을 때의 부피가 $${cm3(V)}$, 현재 들어 있는 물의 부피가 $${cm3(w)}$ 이고 용기의 높이가 $${cm(n * 3)}$ 일 때, 현재 물의 높이를 구하시오.`,
          a: sol([r`물의 부피와 용기의 부피의 비 $${w}:${V}=${cube(m)}:${cube(n)}$ 이므로 닮음비는 $${m}:${n}$ 이에요.`, r`물의 높이를 $h$ 라 하면 $h:${n * 3}=${m}:${n}$ 에서 $h=${m * 3}$`], `${m * 3}\\text{ cm}`) };
      },
      () => {
        const [m, n] = coprimePair(5), t = R(1, 5), s = R(1, 4);
        return { q: r`닮은 두 삼각형 $A$, $B$ 의 둘레의 길이가 각각 $${cm(m * t)}$, $${cm(n * t)}$ 이다. $A$ 의 넓이가 $${cm2(sq(m) * s)}$ 일 때, $B$ 의 넓이를 구하시오.`,
          a: sol([r`둘레의 비는 닮음비와 같으므로 닮음비는 $${m * t}:${n * t}=${m}:${n}$ 이에요.`, r`넓이의 비는 $${sq(m)}:${sq(n)}$ 이므로 $${sq(m)}:${sq(n)}=${sq(m) * s}:x$`, r`$x=${sq(n) * s}$`], `${sq(n) * s}\\text{ cm}^2`) };
      }
    ]
  };
  function cm2(v) { return `${v}\\text{ cm}^2`; }
  function cm3(v) { return `${v}\\text{ cm}^3`; }

  /* ═════════════════ 1. 삼각형의 닮음 조건과 활용 ═════════════════ */
  const S1 = {
    1: [
      () => {
        const [a, b, c] = triSides(3, 9), k = R(2, 4);
        return { q: r`$\triangle ABC$ 에서 $AB=${a},\ BC=${b},\ CA=${c}$ 이고, $\triangle DEF$ 에서 $DE=${a * k},\ EF=${b * k},\ FD=${c * k}$ 이다. 두 삼각형이 닮음이 되는 조건을 쓰시오. (SSS, SAS, AA 중에서)`,
          a: sol([r`세 쌍의 대응변의 길이의 비가 $${a}:${a * k}=${b}:${b * k}=${c}:${c * k}=1:${k}$ 로 모두 같아요.`], 'SSS 닮음', true) };
      },
      () => {
        const [a, b] = [R(3, 9), R(3, 9)], k = R(2, 4), x = R(35, 85);
        return { q: r`$\triangle ABC$ 에서 $AB=${a},\ AC=${b},\ \angle A=${x}^\circ$ 이고, $\triangle DEF$ 에서 $DE=${a * k},\ DF=${b * k},\ \angle D=${x}^\circ$ 이다. 두 삼각형이 닮음이 되는 조건을 쓰시오. (SSS, SAS, AA 중에서)`,
          a: sol([r`두 쌍의 대응변의 길이의 비가 $${a}:${a * k}=${b}:${b * k}=1:${k}$ 로 같고, 그 끼인각 $\angle A=\angle D=${x}^\circ$ 도 같아요.`], 'SAS 닮음', true) };
      },
      () => {
        const x = R(30, 80), y = R(30, 80);
        if (x === y || x + y > 160) return null;
        return { q: r`$\triangle ABC$ 에서 $\angle A=${x}^\circ,\ \angle B=${y}^\circ$ 이고, $\triangle DEF$ 에서 $\angle D=${x}^\circ,\ \angle E=${y}^\circ$ 이다. 두 삼각형이 닮음이 되는 조건을 쓰시오. (SSS, SAS, AA 중에서)`,
          a: sol([r`두 쌍의 대응각의 크기가 각각 같아요.`], 'AA 닮음', true) };
      },
      () => {
        const [a, b] = [R(3, 9), R(3, 9)], k = R(2, 5);
        return { q: r`$\triangle ABC\backsim\triangle DEF$ (SSS 닮음) 이고 $AB=${a},\ BC=${b},\ DE=${a * k}$ 일 때, $EF$ 의 길이를 구하시오.`,
          a: sol([r`대응변의 길이의 비가 일정해요. $AB:DE=BC:EF$`, r`$${a}:${a * k}=${b}:x$ 에서 $x=${b * k}$`], b * k) };
      },
      () => {
        const x = R(30, 85), y = R(30, 85);
        if (x + y >= 170) return null;
        return { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 $\angle A=\angle D=${x}^\circ,\ \angle B=\angle E=${y}^\circ$ 일 때, $\angle F$ 의 크기를 구하시오.`,
          a: sol([r`AA 닮음이므로 $\triangle ABC\backsim\triangle DEF$ 이고 $\angle C=\angle F$ 예요.`, r`$\angle C=180^\circ-${x}^\circ-${y}^\circ=${180 - x - y}^\circ$`], `${180 - x - y}^\circ`) };
      }
    ],
    2: [
      () => {
        const u = R(1, 3), v = R(1, 3), w = R(1, 4);
        const BH = u * v * v, HC = u * w * w, AH = u * v * w;
        return { q: r`$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 의 꼭짓점 $A$ 에서 빗변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $BH=${BH},\ HC=${HC}$ 일 때, $AH$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle HBA\backsim\triangle HAC$ (AA 닮음) 이므로 $AH^2=BH\times HC$ 예요.`, r`$AH^2=${BH}\times ${HC}=${BH * HC}$`, r`$AH=${AH}$`], AH) };
      },
      () => {
        const m = R(1, 4), s = R(1, 3), t = R(s + 1, 5);
        const BH = m * s * s, BC = m * t * t, AB = m * s * t;
        return { q: r`$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 의 꼭짓점 $A$ 에서 빗변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $BH=${BH},\ BC=${BC}$ 일 때, $AB$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ABC\backsim\triangle HBA$ (AA 닮음) 이므로 $AB^2=BH\times BC$ 예요.`, r`$AB^2=${BH}\times ${BC}=${BH * BC}$`, r`$AB=${AB}$`], AB) };
      },
      () => {
        const [m, n] = coprimePair(7), k = R(1, 4), j = R(1, 4), s = R(1, 4);
        return { q: r`삼각형 $ABC$ 의 변 $AB$, $AC$ 위에 각각 점 $D$, $E$ 가 있다. $AD=${m * k},\ AB=${n * k},\ AE=${m * j},\ AC=${n * j},\ BC=${n * s}$ 일 때, $DE$ 의 길이를 구하시오.`,
          a: sol([r`$AD:AB=${m * k}:${n * k}=${m}:${n}$, $AE:AC=${m * j}:${n * j}=${m}:${n}$ 이고 $\angle A$ 는 공통이에요.`, r`$\triangle ADE\backsim\triangle ABC$ (SAS 닮음) 이고 닮음비는 $${m}:${n}$ 이에요.`, r`$DE:BC=${m}:${n}$ 에서 $DE=${m * s}$`], m * s) };
      },
      () => {
        const m = R(1, 4), s = R(1, 3), t = R(s + 1, 5), ask = pick(['AC', 'AB']);
        const AD = m * s * s, AB = m * t * t, AC = m * s * t;
        if (ask === 'AC') return { q: r`삼각형 $ABC$ 의 변 $AB$ 위의 점 $D$ 에 대하여 $\angle ACD=\angle ABC$ 이다. $AD=${AD},\ AB=${AB}$ 일 때, $AC$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ACD\backsim\triangle ABC$ (AA 닮음) 이므로 $AC:AB=AD:AC$, 즉 $AC^2=AD\times AB$ 예요.`, r`$AC^2=${AD}\times ${AB}=${AD * AB}$`, r`$AC=${AC}$`], AC) };
        return { q: r`삼각형 $ABC$ 의 변 $AB$ 위의 점 $D$ 에 대하여 $\angle ACD=\angle ABC$ 이다. $AD=${AD},\ AC=${AC}$ 일 때, $AB$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ACD\backsim\triangle ABC$ (AA 닮음) 이므로 $AC^2=AD\times AB$ 예요.`, r`$${AC}^2=${AD}\times AB$ 에서 $AB=${AC * AC}\div${AD}=${AB}$`], AB) };
      },
      () => {
        const [m, n] = coprimePair(6), k = R(1, 5), t = R(1, 5);
        return { q: r`$\triangle ABC\backsim\triangle DEF$ 이고 $AB=${m * k},\ DE=${n * k}$ 이다. $\triangle ABC$ 의 넓이가 $${cm2(sq(m) * t)}$ 일 때, $\triangle DEF$ 의 넓이를 구하시오.`,
          a: sol([r`닮음비는 $AB:DE=${m * k}:${n * k}=${m}:${n}$ 이에요.`, r`넓이의 비는 $${sq(m)}:${sq(n)}$ 이므로 $${sq(m)}:${sq(n)}=${sq(m) * t}:x$`, r`$x=${sq(n) * t}$`], `${sq(n) * t}\\text{ cm}^2`) };
      }
    ],
    3: [
      () => {
        const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
        const w = pick(['AH', 'BH', 'CH']);
        const A = [0, 0], B = [a, 0], C = [0, b];
        const H = inter(B, C, A, [A[0] + b, A[1] + a]); // AH ⟂ BC (BC 방향벡터 (-a, b) 에 수직 (b, a))
        const num = w === 'AH' ? a * b : w === 'BH' ? a * a : b * b;
        const val = w === 'AH' ? dist(A, H) : w === 'BH' ? dist(B, H) : dist(C, H);
        must(val, num / c);
        const how = w === 'AH' ? r`$AH\times BC=AB\times AC$ (넓이를 두 가지로 표현) 에서 $AH=\dfrac{${a}\times ${b}}{${c}}$` : w === 'BH' ? r`$AB^2=BH\times BC$ 에서 $BH=\dfrac{${a}^2}{${c}}$` : r`$AC^2=CH\times BC$ 에서 $CH=\dfrac{${b}^2}{${c}}$`;
        return { q: r`$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 에서 $AB=${a},\ AC=${b},\ BC=${c}$ 이고, 꼭짓점 $A$ 에서 빗변 $BC$ 에 내린 수선의 발을 $H$ 라 할 때, $${w}$ 의 길이를 구하시오.`,
          a: sol([r`닮음(AA)을 이용하면 $AB^2=BH\times BC,\ AC^2=CH\times BC,\ AH^2=BH\times CH$ 가 성립해요.`, how], frTex(num, c)) };
      },
      () => {
        const a = R(2, 8), b = R(2, 8), k = R(1, 5), ask = pick(['AO', 'OC']);
        const AC = (a + b) * k, A = [1, 4], D = [1 + a, 4], Bp = [0, 0], Cp = [b, 0];
        const O = inter(A, Cp, D, Bp);
        const AO = dist(A, O) / dist(A, Cp) * AC;
        must(AO, AC * a / (a + b));
        return { q: r`사다리꼴 $ABCD$ 에서 $AD\parallel BC$ 이고 $AD=${a},\ BC=${b}$ 이다. 대각선 $AC$ 와 $BD$ 의 교점을 $O$ 라 하고 $AC=${AC}$ 일 때, $${ask}$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle OAD\backsim\triangle OCB$ (AA 닮음, 엇각) 이므로 $AO:CO=AD:CB=${a}:${b}$ 예요.`, ask === 'AO' ? r`$AO=${AC}\times\dfrac{${a}}{${a + b}}=${a * k}$` : r`$CO=${AC}\times\dfrac{${b}}{${a + b}}=${b * k}$`], ask === 'AO' ? a * k : b * k) };
      },
      () => {
        const x = R(1, 9), a = R(1, 4), p = R(2, 6), s = R(2, 6), ratio = F(p, s); // AB=x+a, DE=p, BC=q, EF=s : (x+a)/p = q/s
        const A = x + a, q = A * s / p;
        if (!Number.isInteger(q)) return null;
        return { q: r`$\triangle ABC\backsim\triangle DEF$ 이고 $AB=x+${a},\ BC=${q},\ DE=${p},\ EF=${s}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`대응변의 길이의 비가 같으므로 $AB:DE=BC:EF$ 예요.`, r`$(x+${a}):${p}=${q}:${s}$ 에서 $${s}(x+${a})=${p * q}$`, r`$x+${a}=${p * q / s}$ 이므로 $x=${x}$`], x) };
      },
      () => {
        const [m, n] = coprimePair(6), t = R(1, 6);
        return { q: r`닮음비가 $${m}:${n}$ 인 두 닮은 삼각형 $ABC$, $DEF$ 의 넓이의 차가 $${cm2((sq(n) - sq(m)) * t)}$ 일 때, $\triangle ABC$ 의 넓이를 구하시오. (단, $\triangle ABC$ 가 더 작다.)`,
          a: sol([r`넓이의 비는 $${sq(m)}:${sq(n)}$ 이므로 $\triangle ABC=${sq(m)}a,\ \triangle DEF=${sq(n)}a$ 라 해요.`, r`$${sq(n)}a-${sq(m)}a=${sq(n) - sq(m)}a=${(sq(n) - sq(m)) * t}$ 에서 $a=${t}$`, r`$\triangle ABC=${sq(m)}\times ${t}=${sq(m) * t}$`], `${sq(m) * t}\\text{ cm}^2`) };
      },
      () => {
        const h = R(2, 12), p = R(1, h * h), pp = pick([1, 2, 3, 4, 6, 8, 9, 12].filter(d => (h * h) % d === 0));
        const HC = h * h / pp;
        return { q: r`$\angle A=90^\circ$ 인 직각삼각형 $ABC$ 의 꼭짓점 $A$ 에서 빗변 $BC$ 에 내린 수선의 발을 $H$ 라 하자. $AH=${h},\ BH=${pp}$ 일 때, $CH$ 의 길이를 구하시오.`,
          a: sol([r`$AH^2=BH\times CH$ 예요.`, r`$${h}^2=${pp}\times CH$ 에서 $CH=${h * h}\div${pp}=${HC}$`], HC) };
      }
    ]
  };

  /* ═════════════════ 2. 평행선과 선분의 길이의 비 ═════════════════ */
  const S2 = {
    1: [
      () => {
        const a = R(2, 9), b = R(2, 9), k = R(1, 4), ask = pick(['EC', 'AE', 'DB']);
        const AE = a * k, EC = b * k;
        const given = ask === 'EC' ? r`$AD=${a},\ DB=${b},\ AE=${AE}$` : ask === 'AE' ? r`$AD=${a},\ DB=${b},\ EC=${EC}$` : r`$AD=${a},\ AE=${AE},\ EC=${EC}$`;
        const ans = ask === 'EC' ? EC : ask === 'AE' ? AE : b;
        return { q: r`삼각형 $ABC$ 에서 $DE\parallel BC$ 이고 점 $D$, $E$ 는 각각 변 $AB$, $AC$ 위에 있다. ${given} 일 때, $${ask}$ 의 길이를 구하시오.`,
          a: sol([r`$DE\parallel BC$ 이면 $AD:DB=AE:EC$ 예요.`, ask === 'EC' ? r`$${a}:${b}=${AE}:x$ 에서 $x=${EC}$` : ask === 'AE' ? r`$${a}:${b}=x:${EC}$ 에서 $x=${AE}$` : r`$${a}:x=${AE}:${EC}$ 에서 $x=${b}$`], ans) };
      },
      () => {
        const a = R(1, 8), b = R(1, 8), s = R(1, 5);
        return { q: r`삼각형 $ABC$ 에서 $DE\parallel BC$ 이고 점 $D$, $E$ 는 각각 변 $AB$, $AC$ 위에 있다. $AD=${a},\ DB=${b},\ BC=${(a + b) * s}$ 일 때, $DE$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ADE\backsim\triangle ABC$ 이므로 $AD:AB=DE:BC$ 예요. $AB=AD+DB=${a + b}$`, r`$${a}:${a + b}=x:${(a + b) * s}$ 에서 $x=${a * s}$`], a * s) };
      },
      () => {
        const a = R(2, 9), b = R(2, 9), par = Math.random() < 0.5, k = R(2, 4);
        let c = a * k, d = b * k;
        if (!par) { d += pick([1, 2, 3]); }
        const isPar = a * d === b * c;
        return { q: r`삼각형 $ABC$ 의 변 $AB$, $AC$ 위에 각각 점 $D$, $E$ 가 있다. $AD=${a},\ DB=${b},\ AE=${c},\ EC=${d}$ 일 때, $DE$ 와 $BC$ 는 평행한지 쓰시오. ('평행하다' 또는 '평행하지 않다')`,
          a: sol([r`$AD:DB=${a}:${b}$, $AE:EC=${c}:${d}$ 를 비교해요.`, isPar ? r`$${a}:${b}=${c}:${d}$ 로 같으므로 $DE\parallel BC$ 예요.` : r`$${a}:${b}\ne ${c}:${d}$ 이므로 $DE$ 와 $BC$ 는 평행하지 않아요.`], isPar ? '평행하다' : '평행하지 않다', true) };
      }
    ],
    2: [
      () => {
        const b = R(3, 9), c = R(3, 9), k = R(1, 5), ask = pick(['BD', 'DC']);
        if (b === c) return null;
        const BD = c * k, DC = b * k;
        return { q: r`삼각형 $ABC$ 에서 $AD$ 는 $\angle A$ 의 이등분선이고 점 $D$ 는 변 $BC$ 위에 있다. $AB=${c},\ AC=${b},\ BC=${(b + c) * k}$ 일 때, $${ask}$ 의 길이를 구하시오.`,
          a: sol([r`각의 이등분선의 성질: $AB:AC=BD:DC$ 예요. $${c}:${b}=BD:DC$`, r`$BC=${(b + c) * k}$ 를 $${c}:${b}$ 로 나누면 $BD=${(b + c) * k}\times\dfrac{${c}}{${b + c}}=${BD}$, $DC=${DC}$`], ask === 'BD' ? BD : DC) };
      },
      () => {
        const [m, n] = coprimePair(6), k = R(1, 4), j = R(1, 5);
        return { q: r`삼각형 $ABC$ 에서 $AD$ 는 $\angle A$ 의 이등분선이고 점 $D$ 는 변 $BC$ 위에 있다. $BD=${m * k},\ DC=${n * k},\ AB=${m * j}$ 일 때, $AC$ 의 길이를 구하시오.`,
          a: sol([r`각의 이등분선의 성질: $AB:AC=BD:DC$ 예요.`, r`$${m * j}:AC=${m * k}:${n * k}=${m}:${n}$ 에서 $AC=${n * j}$`], n * j) };
      },
      () => {
        const [m, n] = coprimePair(7), k = R(1, 4), j = R(1, 4);
        return { q: r`세 직선 $l,\ m,\ n$ 이 서로 평행하고, 두 직선 $p,\ q$ 가 이 평행선들과 만난다. 직선 $p$ 위에서 $a=${m * k},\ b=${n * k}$ 이고, 직선 $q$ 위에서 $c=${m * j}$ 일 때, $d$ 의 길이를 구하시오. ($a:b=c:d$)`,
          a: sol([r`평행한 세 직선이 다른 두 직선과 만날 때 대응하는 선분의 길이의 비는 같아요. $a:b=c:d$`, r`$${m * k}:${n * k}=${m * j}:d$ 에서 $d=${n * j}$`], n * j) };
      },
      () => {
        for (let t = 0; t < 40; t++) {
          const a = R(2, 10), b = R(a + 1, 14), [m, n] = coprimePair(5);
          const num = n * a + m * b;
          if (num % (m + n) !== 0) continue;
          const A = [2, 4], D = [2 + a, 4], B = [0, 0], C = [b, 0];
          const E = lerp(A, B, n / (m + n)), Fp = lerp(D, C, n / (m + n));
          must(dist(E, Fp), num / (m + n));
          return { q: r`사다리꼴 $ABCD$ 에서 $AD\parallel BC,\ AD=${a},\ BC=${b}$ 이다. 변 $AB$, $DC$ 위의 점 $E$, $F$ 에 대하여 $EF\parallel BC$ 이고 $AE:EB=${m}:${n}$ 일 때, $EF$ 의 길이를 구하시오.`,
            a: sol([r`점 $A$ 를 지나 $DC$ 에 평행한 선분을 그어 $EF$, $BC$ 와 만나는 점을 각각 $P$, $Q$ 라 하면 $\triangle ABQ$ 에서 $EP\parallel BQ$ 예요.`, r`$EP:BQ=AE:AB=${m}:${m + n}$, $BQ=BC-AD=${b - a}$ 이므로 $EP=${b - a}\times\dfrac{${m}}{${m + n}}=${frTex((b - a) * m, m + n)}$`, r`$EF=AD+EP=${a}+${frTex((b - a) * m, m + n)}=${frTex(num / (m + n) * 1, 1)}$`], num / (m + n)) };
        }
        return null;
      },
      () => {
        const [m, n] = coprimePair(6), t = R(1, 5);
        return { q: r`삼각형 $ABC$ 에서 $DE\parallel BC$ 이고 점 $D$, $E$ 는 각각 변 $AB$, $AC$ 위에 있다. $AD:DB=${m}:${n}$ 이고 $\triangle ADE$ 의 넓이가 $${cm2(sq(m) * t)}$ 일 때, 사다리꼴 $DBCE$ 의 넓이를 구하시오.`,
          a: sol([r`$AD:AB=${m}:${m + n}$ 이므로 $\triangle ADE$ 와 $\triangle ABC$ 의 넓이의 비는 $${sq(m)}:${sq(m + n)}$ 예요.`, r`$\triangle ABC=${sq(m + n) * t}$ 이므로 사다리꼴 $DBCE=${sq(m + n) * t}-${sq(m) * t}=${(sq(m + n) - sq(m)) * t}$`], `${(sq(m + n) - sq(m)) * t}\\text{ cm}^2`) };
      }
    ],
    3: [
      () => {
        for (let tr = 0; tr < 60; tr++) {
          const a = R(2, 12), b = R(2, 12);
          if (a === b || (2 * a * b) % (a + b) !== 0) continue;
          const A = [1, 5], D = [1 + a, 5], B = [0, 0], C = [b, 0];
          const O = inter(A, C, D, B);
          const P = inter([0, O[1]], [1, O[1]], A, B), Q = inter([0, O[1]], [1, O[1]], D, C);
          must(dist(P, Q), 2 * a * b / (a + b));
          return { q: r`사다리꼴 $ABCD$ 에서 $AD\parallel BC,\ AD=${a},\ BC=${b}$ 이다. 두 대각선의 교점 $O$ 를 지나 $BC$ 에 평행한 직선이 $AB$, $DC$ 와 만나는 점을 각각 $P$, $Q$ 라 할 때, $PQ$ 의 길이를 구하시오.`,
            a: sol([r`$\triangle OAD\backsim\triangle OCB$ 이므로 $AO:OC=${a}:${b}$ 이고, $AO:AC=${a}:${a + b}$ 예요.`, r`$\triangle ABC$ 에서 $PO\parallel BC$ 이므로 $PO=${b}\times\dfrac{${a}}{${a + b}}$, 같은 방법으로 $OQ=${b}\times\dfrac{${a}}{${a + b}}$ 예요. 따라서 $PQ=2\times\dfrac{${a * b}}{${a + b}}=\dfrac{${2 * a * b}}{${a + b}}$`, r`$=${2 * a * b / (a + b)}$`], 2 * a * b / (a + b)) };
        }
        return null;
      },
      () => {
        const [m, n] = coprimePair(7), k = R(1, 4), t = R(1, 6), ask = pick(['ABD', 'ACD']);
        const S = (m + n) * t, ABD = m * t, ACD = n * t;
        return { q: r`삼각형 $ABC$ 에서 $AD$ 는 $\angle A$ 의 이등분선이고 점 $D$ 는 변 $BC$ 위에 있다. $AB=${m * k},\ AC=${n * k}$ 이고 $\triangle ABC$ 의 넓이가 $${cm2(S)}$ 일 때, $\triangle ${ask}$ 의 넓이를 구하시오.`,
          a: sol([r`각의 이등분선의 성질로 $BD:DC=AB:AC=${m}:${n}$ 이에요.`, r`높이가 같은 두 삼각형 $ABD$, $ACD$ 의 넓이의 비는 밑변의 비와 같으므로 $\triangle ABD:\triangle ACD=${m}:${n}$`, ask === 'ABD' ? r`$\triangle ABD=${S}\times\dfrac{${m}}{${m + n}}=${ABD}$` : r`$\triangle ACD=${S}\times\dfrac{${n}}{${m + n}}=${ACD}$`], `${ask === 'ABD' ? ABD : ACD}\\text{ cm}^2`) };
      },
      () => {
        const [m, n] = coprimePair(7), t = R(1, 5), k = R(1, 4);
        return { q: r`삼각형 $ABC$ 에서 $DE\parallel BC$ 이고 점 $D$, $E$ 는 각각 변 $AB$, $AC$ 위에 있다. $\triangle ADE$ 의 넓이는 $${cm2(sq(m) * t)}$, 사다리꼴 $DBCE$ 의 넓이는 $${cm2((sq(n) - sq(m)) * t)}$ 이고 $BC=${n * k}$ 일 때, $DE$ 의 길이를 구하시오.`,
          a: sol([r`$\triangle ABC=${sq(m) * t}+${(sq(n) - sq(m)) * t}=${sq(n) * t}$ 이므로 $\triangle ADE:\triangle ABC=${sq(m)}:${sq(n)}$ 이에요.`, r`닮음비는 $${m}:${n}$ 이므로 $DE:BC=${m}:${n}$`, r`$DE=${n * k}\times\dfrac{${m}}{${n}}=${m * k}$`], m * k) };
      },
      () => {
        const [m, n] = coprimePair(6), k = R(1, 4), a = R(1, 5);
        const AD = m * k, x = AD - a;
        if (x < 1) return null;
        const j = R(1, 4);
        return { q: r`삼각형 $ABC$ 에서 $DE\parallel BC$ 이고 점 $D$, $E$ 는 각각 변 $AB$, $AC$ 위에 있다. $AD=x+${a},\ DB=${n * k},\ AE=${m * j},\ EC=${n * j}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`$AD:DB=AE:EC$ 이므로 $(x+${a}):${n * k}=${m * j}:${n * j}=${m}:${n}$ 예요.`, r`$${n}(x+${a})=${m * n * k}$ 에서 $x+${a}=${m * k}$`, r`$x=${x}$`], x) };
      }
    ]
  };

  /* ═════════════════ 3. 중점연결 정리와 무게중심 ═════════════════ */
  const REG = [
    { t: r`$\triangle GBD$`, p: (A, B, C, G, D, E, Fp) => [G, B, D], f: [1, 6] },
    { t: r`$\triangle GBC$`, p: (A, B, C, G) => [G, B, C], f: [1, 3] },
    { t: r`$\triangle ABD$`, p: (A, B, C, G, D) => [A, B, D], f: [1, 2] },
    { t: r`사각형 $AFGE$`, p: (A, B, C, G, D, E, Fp) => [A, Fp, G, E], f: [1, 3] },
    { t: r`사각형 $BDGF$`, p: (A, B, C, G, D, E, Fp) => [B, D, G, Fp], f: [1, 3] },
    { t: r`$\triangle AFG$`, p: (A, B, C, G, D, E, Fp) => [A, Fp, G], f: [1, 6] },
    { t: r`사각형 $CEGD$`, p: (A, B, C, G, D, E, Fp) => [C, E, G, D], f: [1, 3] },
    { t: r`$\triangle AGC$`, p: (A, B, C, G) => [A, G, C], f: [1, 3] }
  ];

  const S3 = {
    1: [
      () => {
        const a = R(2, 20), kind = pick(['half', 'dbl']);
        return kind === 'half'
          ? { q: r`삼각형 $ABC$ 에서 두 변 $AB$, $AC$ 의 중점을 각각 $M$, $N$ 이라 하자. $BC=${2 * a}$ 일 때, $MN$ 의 길이를 구하시오.`, a: sol([r`삼각형의 두 변의 중점을 연결한 선분은 나머지 한 변과 평행하고, 그 길이는 나머지 한 변의 $\dfrac12$ 이에요.`, r`$MN=\dfrac12\times ${2 * a}=${a}$`], a) }
          : { q: r`삼각형 $ABC$ 에서 두 변 $AB$, $AC$ 의 중점을 각각 $M$, $N$ 이라 하자. $MN=${a}$ 일 때, $BC$ 의 길이를 구하시오.`, a: sol([r`중점연결 정리: $MN\parallel BC,\ MN=\dfrac12BC$ 예요.`, r`$BC=2\times ${a}=${2 * a}$`], 2 * a) };
      },
      () => {
        const k = R(1, 9), ask = pick(['AG', 'GD', 'AD']);
        const given = ask === 'AG' ? r`$AD=${3 * k}$` : ask === 'GD' ? r`$AG=${2 * k}$` : r`$GD=${k}$`;
        const ans = ask === 'AG' ? 2 * k : ask === 'GD' ? k : 3 * k;
        return { q: r`삼각형 $ABC$ 의 무게중심을 $G$, 변 $BC$ 의 중점을 $D$ 라 하자. ${given} 일 때, $${ask}$ 의 길이를 구하시오.`,
          a: sol([r`무게중심은 중선을 꼭짓점으로부터 $2:1$ 로 나눠요. 즉 $AG:GD=2:1$ 이고 $AG=\dfrac23AD,\ GD=\dfrac13AD$ 예요.`, ask === 'AG' ? r`$AG=\dfrac23\times ${3 * k}=${2 * k}$` : ask === 'GD' ? r`$AD=${2 * k}\times\dfrac32=${3 * k}$ 이므로 $GD=\dfrac13\times ${3 * k}=${k}$` : r`$GD=${k}$ 이므로 $AD=3\times ${k}=${3 * k}$`], ans) };
      },
      () => {
        const [a, b, c] = triSides(2, 9).map(v => v * 2);
        return { q: r`삼각형 $ABC$ 의 세 변 $AB,\ BC,\ CA$ 의 중점을 각각 $D,\ E,\ F$ 라 하자. $AB=${a},\ BC=${b},\ CA=${c}$ 일 때, $\triangle DEF$ 의 둘레의 길이를 구하시오.`,
          a: sol([r`중점연결 정리에서 $DE=\dfrac12AC,\ EF=\dfrac12AB,\ FD=\dfrac12BC$ 예요.`, r`$\triangle DEF$ 의 둘레 $=\dfrac12(${a}+${b}+${c})=${(a + b + c) / 2}$`], (a + b + c) / 2) };
      }
    ],
    2: [
      () => {
        for (;;) {
          const g = pick(REG), t = R(1, 8), S = 6 * t;
          const A = [0, 6], B = [-3, 0], C = [5, 0], Dm = mid(B, C), E = mid(A, C), Fp = mid(A, B), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
          const ar = area(g.p(A, B, C, G, Dm, E, Fp)) / area([A, B, C]);
          must(ar, g.f[0] / g.f[1]);
          return { q: r`삼각형 $ABC$ 의 넓이가 $${cm2(S)}$ 이다. 세 변 $BC,\ CA,\ AB$ 의 중점을 각각 $D,\ E,\ F$ 라 하고, 세 중선의 교점(무게중심)을 $G$ 라 할 때, ${g.t} 의 넓이를 구하시오.`,
            a: sol([r`무게중심 $G$ 를 지나는 세 중선은 삼각형을 넓이가 같은 $6$ 개의 작은 삼각형으로 나눠요. 한 조각의 넓이는 $${S}\div6=${t}$`, r`${g.t} 는 $${g.f[0] * 6 / g.f[1]}$ 조각이므로 $${t}\times ${g.f[0] * 6 / g.f[1]}=${t * g.f[0] * 6 / g.f[1]}$`], `${t * g.f[0] * 6 / g.f[1]}\\text{ cm}^2`) };
        }
      },
      () => {
        const a = R(4, 20), b = R(4, 20);
        return { q: r`사각형 $ABCD$ 의 각 변 $AB,\ BC,\ CD,\ DA$ 의 중점을 각각 $E,\ F,\ G,\ H$ 라 하자. 대각선 $AC=${a},\ BD=${b}$ 일 때, 사각형 $EFGH$ 의 둘레의 길이를 구하시오.`,
          a: sol([r`삼각형 $ABC$ 에서 $EF=\dfrac12AC$, 삼각형 $ACD$ 에서 $HG=\dfrac12AC$ 예요. 마찬가지로 $FG=EH=\dfrac12BD$ 예요.`, r`둘레 $=AC+BD=${a}+${b}=${a + b}$`], a + b) };
      },
      () => {
        const x = R(1, 9), a = R(1, 6), c = pick([1, 3, 4, 5, 6]);
        const d = 2 * x + 2 * a - c * x; // c x + d = 2(x + a)
        if (d === 0) return null;
        return { q: r`삼각형 $ABC$ 에서 두 변 $AB$, $AC$ 의 중점을 각각 $M$, $N$ 이라 하자. $MN=x+${a},\ BC=${cat(c, d)}$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`중점연결 정리에서 $BC=2MN$ 이에요.`, r`$${cat(c, d)}=2(x+${a})=2x+${2 * a}$`, r`$${c === 2 ? '' : (c - 2 === 1 ? '' : c - 2)}x=${2 * a - d}$ 이므로 $x=${x}$`], x) };
      },
      () => {
        const a = R(2, 12), b = R(2, 12), ask = pick(['MN', 'BC']);
        if (a === b) return null;
        const MN = F(a + b, 2);
        return ask === 'MN'
          ? { q: r`사다리꼴 $ABCD$ 에서 $AD\parallel BC,\ AD=${a},\ BC=${b}$ 이다. 두 변 $AB$, $DC$ 의 중점을 각각 $M$, $N$ 이라 할 때, $MN$ 의 길이를 구하시오.`, a: sol([r`사다리꼴의 두 비평행한 변의 중점을 잇는 선분의 길이는 두 밑변의 길이의 합의 $\dfrac12$ 예요. $MN=\dfrac12(AD+BC)$`, r`$MN=\dfrac12(${a}+${b})=${ftex(MN)}$`], ftex(MN)) }
          : { q: r`사다리꼴 $ABCD$ 에서 $AD\parallel BC,\ AD=${a}$ 이다. 두 변 $AB$, $DC$ 의 중점을 각각 $M$, $N$ 이라 하고 $MN=${ftex(MN)}$ 일 때, $BC$ 의 길이를 구하시오.`, a: sol([r`$MN=\dfrac12(AD+BC)$ 예요.`, r`$${ftex(MN)}=\dfrac12(${a}+BC)$ 에서 $${a}+BC=${a + b}$`, r`$BC=${b}$`], b) };
      }
    ],
    3: [
      () => {
        const k = R(1, 8), S = R(1, 6) * 9, what = pick(['DE', 'ADE', 'DBCE']);
        const A = [0, 9], B = [-3, 0], C = [6, 0], G = [(A[0] + B[0] + C[0]) / 3, 3];
        const D = lerp(A, B, 2 / 3), E = lerp(A, C, 2 / 3);
        must(dist(D, E), dist(B, C) * 2 / 3);
        if (what === 'DE') return { q: r`삼각형 $ABC$ 의 무게중심 $G$ 를 지나고 $BC$ 에 평행한 직선이 변 $AB$, $AC$ 와 만나는 점을 각각 $D$, $E$ 라 하자. $BC=${3 * k}$ 일 때, $DE$ 의 길이를 구하시오.`,
          a: sol([r`$BC$ 의 중점을 $M$ 이라 하면 $AG:GM=2:1$ 이므로 $AG:AM=2:3$ 이에요.`, r`$\triangle ADE\backsim\triangle ABC$ 이고 닮음비가 $2:3$ 이므로 $DE=\dfrac23BC=\dfrac23\times ${3 * k}=${2 * k}$`], 2 * k) };
        const ade = 4 * S / 9, tr = 5 * S / 9;
        return { q: r`삼각형 $ABC$ 의 무게중심 $G$ 를 지나고 $BC$ 에 평행한 직선이 변 $AB$, $AC$ 와 만나는 점을 각각 $D$, $E$ 라 하자. $\triangle ABC$ 의 넓이가 $${cm2(S)}$ 일 때, ${what === 'ADE' ? r`$\triangle ADE$` : '사각형 $DBCE$'} 의 넓이를 구하시오.`,
          a: sol([r`$AG:AM=2:3$ 이므로 $\triangle ADE$ 와 $\triangle ABC$ 의 닮음비는 $2:3$, 넓이의 비는 $4:9$ 예요.`, what === 'ADE' ? r`$\triangle ADE=${S}\times\dfrac49=${ade}$` : r`$\triangle ADE=${ade}$ 이므로 사각형 $DBCE=${S}-${ade}=${tr}$`], `${what === 'ADE' ? ade : tr}\\text{ cm}^2`) };
      },
      () => {
        const k = R(1, 9), ask = pick(['BP', 'PD']);
        const A = [0, 0], B = [4, 1], D = [1, 3], C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]];
        const M = mid(B, C), P = inter(A, M, B, D);
        must(dist(B, P) / dist(B, D), 1 / 3);
        return { q: r`평행사변형 $ABCD$ 에서 변 $BC$ 의 중점을 $M$ 이라 하고, $AM$ 과 대각선 $BD$ 의 교점을 $P$ 라 하자. $BD=${3 * k}$ 일 때, $${ask}$ 의 길이를 구하시오.`,
          a: sol([r`두 대각선의 교점을 $O$ 라 하면 $O$ 는 $AC$, $BD$ 의 중점이에요. $\triangle ABC$ 에서 $AM$, $BO$ 는 모두 중선이므로 $P$ 는 $\triangle ABC$ 의 무게중심이에요.`, r`$BP=\dfrac23BO=\dfrac23\times\dfrac12BD=\dfrac13BD$ 이므로 $BP=${k}$, $PD=BD-BP=${2 * k}$`], ask === 'BP' ? k : 2 * k) };
      },
      () => {
        const k = R(1, 9);
        const A = [0, 6], B = [-4, 0], C = [6, 0], D = mid(B, C), E = mid(A, D), Fp = inter(B, E, A, C);
        must(dist(A, Fp) / dist(A, C), 1 / 3);
        return { q: r`삼각형 $ABC$ 에서 변 $BC$ 의 중점을 $D$, 선분 $AD$ 의 중점을 $E$ 라 하고, 직선 $BE$ 와 변 $AC$ 의 교점을 $F$ 라 하자. $AC=${3 * k}$ 일 때, $AF$ 의 길이를 구하시오.`,
          a: sol([r`점 $D$ 에서 $BF$ 에 평행한 선분을 그어 $AC$ 와 만나는 점을 $G$ 라 해요. $\triangle CBF$ 에서 $D$ 가 $BC$ 의 중점이므로 $FG=GC$ 예요.`, r`$\triangle ADG$ 에서 $E$ 가 $AD$ 의 중점이고 $EF\parallel DG$ 이므로 $AF=FG$ 예요.`, r`따라서 $AF=FG=GC$ 이고 $AF=\dfrac13AC=${k}$`], k) };
      },
      () => {
        const g = pick(REG.filter(x => x.f[1] === 3)), g2 = pick(REG.filter(x => x.f[1] === 6)), t = R(1, 6), S = 6 * t;
        const A = [0, 6], B = [-3, 0], C = [5, 0], Dm = mid(B, C), E = mid(A, C), Fp = mid(A, B), G = [(A[0] + B[0] + C[0]) / 3, 2];
        const fa = area(g.p(A, B, C, G, Dm, E, Fp)) + area(g2.p(A, B, C, G, Dm, E, Fp));
        must(fa / area([A, B, C]), 1 / 3 + 1 / 6);
        return { q: r`삼각형 $ABC$ 의 넓이가 $${cm2(S)}$ 이다. 세 변 $BC,\ CA,\ AB$ 의 중점을 각각 $D,\ E,\ F$ 라 하고 세 중선의 교점을 $G$ 라 할 때, ${g.t} 와 ${g2.t} 의 넓이의 합을 구하시오.`,
          a: sol([r`세 중선은 삼각형을 넓이가 같은 $6$ 개의 조각으로 나눠요. 한 조각은 $${S}\div6=${t}$`, r`${g.t} 는 $2$ 조각, ${g2.t} 는 $1$ 조각이므로 합은 $3\times ${t}=${3 * t}$`], `${3 * t}\\text{ cm}^2`) };
      }
    ]
  };

  /* ═════════════════ 4. 닮음의 활용 ═════════════════ */
  const SCALES = [1000, 2000, 5000, 10000, 20000, 25000, 50000];
  const S4 = {
    1: [
      () => {
        const N = pick(SCALES), x = R(2, 12);
        const m = x * N / 100;
        return { q: r`축척이 $1:${N}$ 인 지도에서 길이가 $${cm(x)}$ 인 거리는 실제로 몇 $\text{m}$ 인지 구하시오.`,
          a: sol([r`축척 $1:${N}$ 은 지도에서 $1\text{ cm}$ 가 실제 $${N}\text{ cm}$ 라는 뜻이에요.`, r`실제 거리 $=${x}\times ${N}=${x * N}\text{ cm}=${m}\text{ m}$`], mm(m)) };
      },
      () => {
        const N = pick(SCALES), x = R(2, 12);
        const m = x * N / 100;
        return { q: r`실제 거리가 $${mm(m)}$ 인 두 지점을 축척이 $1:${N}$ 인 지도에 나타내면 지도에서의 거리는 몇 $\text{cm}$ 인지 구하시오.`,
          a: sol([r`실제 거리 $${m}\text{ m}=${m * 100}\text{ cm}$ 예요.`, r`지도에서의 거리 $=${m * 100}\div${N}=${x}\text{ cm}$`], cm(x)) };
      },
      () => {
        const s = R(1, 5) * 2, h = R(2, 6), k = R(2, 6), S = s * k;
        const H = h * k;
        return { q: r`같은 시각에 높이가 $${mm(h)}$ 인 막대의 그림자의 길이가 $${mm(s)}$ 일 때, 그림자의 길이가 $${mm(S)}$ 인 나무의 높이를 구하시오. (단, 모두 지면에 수직이다.)`.replace(/\$\$/g, '$$'),
          a: sol([r`같은 시각에는 햇빛이 비치는 각이 같으므로 막대와 나무는 닮은 직각삼각형을 만들어요.`, r`$${h}:${s}=x:${S}$ 에서 $x=${S}\times\dfrac{${h}}{${s}}=${H}$`], mm(H)) };
      }
    ],
    2: [
      () => {
        const a = R(2, 9), b = R(2, 9), k = R(1, 6), d = R(2, 9) * b;
        if (a === b) return null;
        const AB = a * d / b;
        if (!Number.isInteger(AB)) return null;
        // 점 C 에서 직선 AD, BE 가 만나고 AB ∥ DE, CB=a, CE=b, DE=d
        return { q: r`강 양쪽의 두 지점 $A$, $B$ 사이의 거리를 구하려고 한다. 점 $C$ 에서 직선 $AD$ 와 $BE$ 가 만나고 $AB\parallel DE$ 이며, $CB=${mm(a)},\ CE=${mm(b)},\ DE=${mm(d)}$ 일 때, $AB$ 의 거리를 구하시오.`,
          a: sol([r`$AB\parallel DE$ 이므로 $\triangle CAB\backsim\triangle CDE$ (AA 닮음) 예요.`, r`$CB:CE=AB:DE$ 에서 $${a}:${b}=AB:${d}$`, r`$AB=${d}\times\dfrac{${a}}{${b}}=${AB}$`], mm(AB)) };
      },
      () => {
        const N = pick([1000, 2000, 5000, 10000]), x = R(2, 15);
        const A = x * N * N / 10000;
        return { q: r`축척이 $1:${N}$ 인 지도에서 넓이가 $${cm2(x)}$ 인 땅의 실제 넓이는 몇 $\text{m}^2$ 인지 구하시오.`,
          a: sol([r`길이의 비가 $1:${N}$ 이므로 넓이의 비는 $1:${N}^2$ 이에요.`, r`실제 넓이 $=${x}\times ${N}^2=${x * N * N}\text{ cm}^2=${A}\text{ m}^2$ ($1\text{ m}^2=10000\text{ cm}^2$)`], `${A}\\text{ m}^2`) };
      },
      () => {
        const s = R(1, 4) * 3, h = R(2, 5) * 2, k = R(2, 5), t = R(1, 5);
        const H = h * (k * s) / s;
        return { q: r`햇빛이 비치는 어떤 시각에 키가 $${mm(h)}$ 인 막대의 그림자가 $${mm(s)}$ 였다. 같은 시각에 나무의 그림자는 $${mm(k * s)}$ 였다. 나무의 높이는 얼마인지 구하시오.`,
          a: sol([r`막대와 나무가 만드는 직각삼각형은 닮음이에요.`, r`$${h}:x=${s}:${k * s}$ 에서 $x=${h}\times ${k * s}\div${s}=${H}$`], mm(H)) };
      }
    ],
    3: [
      () => {
        for (let tr = 0; tr < 60; tr++) {
          const H = R(4, 9), h = R(1, H - 1), d = R(2, 24);
          if ((h * d) % (H - h) !== 0) continue;
          const x = h * d / (H - h);
          // 검증: 가로등 꼭대기 (0,H), 사람 머리 (d,h), 그림자 끝 (d+x,0)
          must((H - h) / (d + x - d), H / (d + x) * 0 + (H - h) / x);
          must(H / (d + x), h / x);
          return { q: r`높이가 $${mm(H)}$ 인 가로등으로부터 $${mm(d)}$ 떨어진 곳에 키가 $${mm(h)}$ 인 사람이 서 있다. 이 사람의 그림자의 길이를 구하시오. (단, 사람과 가로등은 지면에 수직이다.)`,
            a: sol([r`그림자의 길이를 $x$ 라 하면 가로등과 그 그림자 끝, 사람과 그 그림자 끝이 만드는 두 직각삼각형은 닮음이에요.`, r`$${H}:${h}=(${d}+x):x$ 에서 $${H}x=${h}(${d}+x)$`, r`$${H - h}x=${h * d}$ 이므로 $x=${x}$`], mm(x)) };
        }
        return null;
      },
      () => {
        const a = R(2, 12), b = R(2, 12);
        if (a === b) return null;
        const A = [0, a], Bp = [0, 0], C = [8, 0], D = [8, b], P = inter(A, C, Bp, D);
        must(P[1], a * b / (a + b));
        return { q: r`지면에 수직으로 서 있는 두 기둥 $AB$, $CD$ 의 높이가 각각 $${mm(a)}$, $${mm(b)}$ 이다. 두 점 $A$ 와 $D$, $B$ 와 $C$ 를 줄로 연결했을 때 두 줄이 만나는 점 $P$ 에서 지면 $BD$ 에 이르는 높이를 구하시오. (단, 점 $B$, $D$ 는 지면 위에 있다.)`.replace('CD', 'CD'),
          a: sol([r`기둥 $AB$ 의 높이를 $a=${a}$, $CD$ 의 높이를 $b=${b}$ 라 하고, $P$ 에서 지면에 내린 수선의 발을 $H$ 라 해요. $BH:BD=PH:CD$ 와 $DH:DB=PH:AB$ 에서 $\dfrac{PH}{${b}}+\dfrac{PH}{${a}}=1$ 이에요.`, r`$PH\left(\dfrac1${b}+\dfrac1${a}\right)=1$ 이므로 $PH=\dfrac{${a}\times ${b}}{${a}+${b}}=${frTex(a * b, a + b)}$`], mm(frTex(a * b, a + b)).replace(/^.*$/, frTex(a * b, a + b) + '\\text{ m}')) };
      },
      () => {
        const N1 = pick(SCALES), N2 = pick(SCALES), x = R(2, 20);
        if (N1 <= N2) return null;
        if ((x * N1) % N2 !== 0) return null;
        const y = x * N1 / N2;
        return { q: r`축척이 $1:${N1}$ 인 지도에서 두 지점 사이의 거리가 $${cm(x)}$ 이다. 같은 두 지점을 축척이 $1:${N2}$ 인 지도에 나타내면 거리는 몇 $\text{cm}$ 인지 구하시오.`,
          a: sol([r`실제 거리 $=${x}\times ${N1}=${x * N1}\text{ cm}$ 예요.`, r`축척이 $1:${N2}$ 인 지도에서는 $${x * N1}\div${N2}=${y}\text{ cm}$`], cm(y)) };
      },
      () => {
        const N = pick([1000, 2000, 5000, 10000]), x = R(2, 15);
        const A = x * N * N / 10000;
        return { q: r`실제 넓이가 $${A}\text{ m}^2$ 인 공원을 축척이 $1:${N}$ 인 지도에 나타내면 지도에서의 넓이는 몇 $\text{cm}^2$ 인지 구하시오.`,
          a: sol([r`$${A}\text{ m}^2=${A * 10000}\text{ cm}^2$ 예요.`, r`넓이의 비가 $1:${N}^2$ 이므로 지도에서의 넓이는 $${A * 10000}\div${N}^2=${x}\text{ cm}^2$`], `${x}\\text{ cm}^2`) };
      }
    ]
  };

  Object.assign(window.GEN, { similar: [S0, S1, S2, S3, S4] });
})();

  

/* 중2 문제 생성기 · 피타고라스 정리
   - 모든 답은 정수 · 근호(√) · 분수로 정확하게 계산하고, 별도의 부동소수점 계산으로 다시 검산합니다(어긋나면 throw → makePool 이 다시 뽑음). */
(function () {
  const { r, R, pick, shuffle, F, ftex, gcd, sq, sqT, isSq, sol } = window.H;

  /* ───────── 도구 ───────── */
  const close = (x, y) => Math.abs(x - y) < 1e-9 * Math.max(1, Math.abs(y));
  const ck = (x, y) => { if (!close(x, y)) throw new Error('numeric mismatch ' + x + ' vs ' + y); };
  /* n 의 제곱근 (TeX) 과 수치 */
  const rt = n => sqT(n);
  const rtv = n => Math.sqrt(n);
  /* 계수(분수) × √m 꼴 */
  const rs = (f, m) => {
    const c = f.d === 1 ? (f.n === 1 ? '' : `${f.n}`) : ftex(f);
    const body = m === 1 ? (c === '' ? '1' : c) : (c === '' ? `\\sqrt{${m}}` : `${c}\\sqrt{${m}}`);
    return body;
  };
  const cm = s => `${s}\\text{ cm}`;
  const cm2 = s => `${s}\\text{ cm}^2`;

  /* 피타고라스 수 (빗변 ≤ 85) */
  const TRI = [];
  for (let a = 3; a <= 80; a++) for (let b = a + 1; b <= 84; b++) {
    const c2 = a * a + b * b, c = Math.round(Math.sqrt(c2));
    if (c * c === c2 && c <= 85) TRI.push([a, b, c]);
  }
  const PRIM = TRI.filter(([a, b]) => gcd(a, b) === 1);
  const SMALL = TRI.filter(t => t[2] <= 30);
  const tri = (pool = TRI) => { const t = pick(pool); return Math.random() < 0.5 ? t : [t[1], t[0], t[2]]; };
  const NAMES = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['X', 'Y', 'Z']];
  const nm = () => pick(NAMES);
  /* 같은 빗변을 가진 서로 다른 피타고라스 수 쌍 (사다리 문제용) */
  const SAMEH = (() => {
    const m = {}; TRI.forEach(([a, b, c]) => { (m[c] = m[c] || []).push([a, b]); });
    const out = [];
    Object.keys(m).forEach(c => { const L = m[c]; for (let i = 0; i < L.length; i++) for (let j = 0; j < L.length; j++) if (i !== j) out.push([+c, L[i], L[j]]); });
    return out;
  })();

  /* ═════════════ 0. 피타고라스 정리 ═════════════ */
  const S0 = {
    1: [
      () => { /* 빗변 구하기 (피타고라스 수) */
        const [a, b, c] = tri(SMALL), [A, B, C] = nm();
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${C}}=${a}\text{ cm}$, $\overline{${B}${C}}=${b}\text{ cm}$ 일 때, $\overline{${A}${B}}$ 의 길이를 구하시오.`,
          a: sol([r`빗변은 $\overline{${A}${B}}$ 이므로 $\overline{${A}${B}}^2=${a}^2+${b}^2=${a * a}+${b * b}=${c * c}$`, r`$\overline{${A}${B}}\gt 0$ 이므로 $\overline{${A}${B}}=${c}$`], cm(c)) };
      },
      () => { /* 한 변 구하기 (피타고라스 수) */
        const [a, b, c] = tri(SMALL), [A, B, C] = nm();
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${B}}=${c}\text{ cm}$, $\overline{${A}${C}}=${a}\text{ cm}$ 일 때, $\overline{${B}${C}}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{${B}${C}}^2=${c}^2-${a}^2=${c * c}-${a * a}=${b * b}$`, r`$\overline{${B}${C}}\gt 0$ 이므로 $\overline{${B}${C}}=${b}$`], cm(b)) };
      },
      () => { /* 빗변 구하기 (근호) */
        const a = R(1, 9), b = R(1, 9);
        const s = a * a + b * b;
        ck(rtv(s), Math.hypot(a, b));
        return { q: r`직각을 낀 두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 직각삼각형의 빗변의 길이를 구하시오.`,
          a: sol([r`빗변의 길이를 $x$ 라 하면 $x^2=${a}^2+${b}^2=${s}$`, r`$x\gt 0$ 이므로 $x=${rt(s)}$`], cm(rt(s))) };
      },
      () => { /* 정사각형 넓이 */
        const a = R(2, 12), b = R(2, 12), [A, B, C] = nm();
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 의 두 변 $\overline{${A}${C}}$, $\overline{${B}${C}}$ 를 한 변으로 하는 정사각형의 넓이가 각각 $${a * a}\text{ cm}^2$, $${b * b}\text{ cm}^2$ 일 때, 빗변 $\overline{${A}${B}}$ 를 한 변으로 하는 정사각형의 넓이를 구하시오.`,
          a: sol([r`(두 정사각형의 넓이의 합) $=$ (빗변 위의 정사각형의 넓이) 이므로`, r`$${a * a}+${b * b}=${a * a + b * b}$`], cm2(a * a + b * b)) };
      }
    ],
    2: [
      () => { /* 둘레 */
        const [a, b, c] = tri(PRIM.concat(SMALL)), [A, B, C] = nm();
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${C}}=${a}\text{ cm}$, $\overline{${B}${C}}=${b}\text{ cm}$ 일 때, 이 삼각형의 둘레의 길이를 구하시오.`,
          a: sol([r`$\overline{${A}${B}}^2=${a}^2+${b}^2=${c * c}$ 이므로 $\overline{${A}${B}}=${c}$`, r`(둘레) $=${a}+${b}+${c}=${a + b + c}$`], cm(a + b + c)) };
      },
      () => { /* 빗변과 한 변 → 넓이 */
        const [a, b, c] = tri(PRIM.concat(SMALL)), [A, B, C] = nm();
        const area = F(a * b, 2);
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${B}}=${c}\text{ cm}$, $\overline{${B}${C}}=${b}\text{ cm}$ 일 때, 이 삼각형의 넓이를 구하시오.`,
          a: sol([r`$\overline{${A}${C}}^2=${c}^2-${b}^2=${c * c - b * b}$ 이므로 $\overline{${A}${C}}=${a}$`, r`(넓이) $=\frac12\times ${a}\times ${b}=${ftex(area)}$`], cm2(ftex(area))) };
      },
      () => { /* 빗변 길이 (근호, 두 변 모두 큰 수) */
        const a = R(3, 15), b = R(3, 15);
        const s = a * a + b * b;
        ck(rtv(s), Math.hypot(a, b));
        const { k, m } = sq(s);
        return { q: r`직각을 낀 두 변의 길이가 $${a}$, $${b}$ 인 직각삼각형의 빗변의 길이를 구하시오.`,
          a: sol([r`$x^2=${a}^2+${b}^2=${a * a}+${b * b}=${s}$`, m === 1 || k === 1 ? r`$x\gt 0$ 이므로 $x=${rt(s)}$` : r`$x\gt 0$ 이므로 $x=\sqrt{${s}}=${k}\sqrt{${m}}$ ($\sqrt{${s}}$ 에서 제곱수 $${k * k}$ 를 밖으로 꺼냅니다.)`], rt(s)) };
      },
      () => { /* 세 정사각형: 한 변 길이 구하기 */
        const a = R(2, 10), c = R(a + 1, a + 9), [A, B, C] = nm();
        const b2 = c * c - a * a;
        ck(rtv(b2), Math.sqrt(c * c - a * a));
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 의 세 변 위에 정사각형을 그렸더니 빗변 $\overline{${A}${B}}$ 위의 정사각형의 넓이는 $${c * c}\text{ cm}^2$, $\overline{${A}${C}}$ 위의 정사각형의 넓이는 $${a * a}\text{ cm}^2$ 였다. $\overline{${B}${C}}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{${B}${C}}^2=${c * c}-${a * a}=${b2}$ (빗변 위의 정사각형의 넓이 $-$ 다른 한 정사각형의 넓이)`, r`$\overline{${B}${C}}\gt 0$ 이므로 $\overline{${B}${C}}=${rt(b2)}$`], cm(rt(b2))) };
      },
      () => { /* x, x+d, x+2d */
        const d = R(1, 4), x = 4 * d;
        return { q: r`세 변의 길이가 $x-${d}$, $x$, $x+${d}$ 인 삼각형이 빗변의 길이가 $x+${d}$ 인 직각삼각형일 때, $x$ 의 값을 구하시오. (단, $x\gt ${d}$)`,
          a: sol([r`$(x+${d})^2=(x-${d})^2+x^2$ 을 정리하면 $x^2-${4 * d}x=0$, 즉 $x(x-${4 * d})=0$`, r`$x\gt ${d}$ 이므로 $x=${x}$ (세 변은 $${x - d},\ ${x},\ ${x + d}$)`], `${x}`) };
      }
    ],
    3: [
      () => { /* 빗변에 내린 수선의 길이 */
        const [a, b, c] = tri(PRIM.concat(SMALL)), [A, B, C] = nm();
        const h = F(a * b, c);
        ck(a * b / c, h.n / h.d);
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${C}}=${a}\text{ cm}$, $\overline{${B}${C}}=${b}\text{ cm}$ 일 때, 꼭짓점 $${C}$ 에서 빗변 $\overline{${A}${B}}$ 에 내린 수선의 길이를 구하시오.`,
          a: sol([r`$\overline{${A}${B}}=\sqrt{${a}^2+${b}^2}=${c}$`, r`삼각형의 넓이를 두 가지로 나타내면 $\frac12\times ${a}\times ${b}=\frac12\times ${c}\times h$`, r`$h=\dfrac{${a * b}}{${c}}=${ftex(h)}$`], cm(ftex(h))) };
      },
      () => { /* 둘레와 빗변 → 넓이 */
        const [a, b, c] = tri(PRIM.concat(SMALL)), [A, B, C] = nm();
        const sum = a + b, prod = (sum * sum - c * c) / 2;
        ck(prod, a * b);
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 의 빗변 $\overline{${A}${B}}$ 의 길이가 $${c}\text{ cm}$ 이고 둘레의 길이가 $${a + b + c}\text{ cm}$ 일 때, 이 삼각형의 넓이를 구하시오.`,
          a: sol([r`$\overline{${A}${C}}=a,\ \overline{${B}${C}}=b$ 라 하면 $a+b=${a + b + c}-${c}=${sum}$, $a^2+b^2=${c * c}$`, r`$ab=\dfrac{(a+b)^2-(a^2+b^2)}{2}=\dfrac{${sum * sum}-${c * c}}{2}=${prod}$`, r`(넓이) $=\frac12ab=${ftex(F(prod, 2))}$`], cm2(ftex(F(prod, 2)))) };
      },
      () => { /* 변의 비 */
        const [a, b, c] = pick(PRIM.filter(t => t[2] <= 41)), k = R(2, 6);
        const [A, B, C] = nm();
        return { q: r`$\angle ${C}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${C}}:\overline{${B}${C}}=${a}:${b}$ 이고 $\overline{${A}${B}}=${c * k}\text{ cm}$ 일 때, 이 삼각형의 넓이를 구하시오.`,
          a: sol([r`$\overline{${A}${C}}=${a}k,\ \overline{${B}${C}}=${b}k$ 라 하면 $(${a}k)^2+(${b}k)^2=${c * k}^2$`, r`$${c * c}k^2=${c * c * k * k}$ 이므로 $k=${k}$ ($k\gt 0$), 두 변은 $${a * k},\ ${b * k}$`, r`(넓이) $=\frac12\times ${a * k}\times ${b * k}=${a * b * k * k / 2}$`], cm2(a * b * k * k / 2)) };
      },
      () => { /* 반원의 넓이 (히포크라테스) */
        const [a, b, c] = tri(PRIM.concat(SMALL)), [A, B, C] = nm();
        const s1 = F(a * a, 8), s2 = F(b * b, 8), s3 = F(c * c, 8);
        ck(a * a / 8 + b * b / 8, c * c / 8);
        return { q: r`$\angle ${A}=90^\circ$ 인 직각삼각형 $${A}${B}${C}$ 에서 $\overline{${A}${B}}=${a}\text{ cm}$, $\overline{${A}${C}}=${b}\text{ cm}$ 일 때, 세 변 $\overline{${A}${B}}$, $\overline{${A}${C}}$, $\overline{${B}${C}}$ 를 각각 지름으로 하는 반원의 넓이를 구하여, 빗변을 지름으로 하는 반원의 넓이를 쓰시오.`,
          a: sol([r`$\overline{${B}${C}}=\sqrt{${a}^2+${b}^2}=${c}$`, r`반원의 넓이는 $\frac12\pi\left(\frac{d}{2}\right)^2=\frac{\pi d^2}{8}$ 이므로 $\overline{${A}${B}}$, $\overline{${A}${C}}$ 위의 반원은 각각 $${ftex(s1)}\pi,\ ${ftex(s2)}\pi$`, r`빗변 위의 반원은 $\dfrac{${c * c}}{8}\pi=${ftex(s3)}\pi$ ($=${ftex(s1)}\pi+${ftex(s2)}\pi$)`], cm2(`${ftex(s3)}\\pi`)) };
      },
      () => { /* 직각이등변삼각형 */
        const k = R(2, 12), hypFirst = Math.random() < 0.5;
        if (hypFirst) {
          ck(k * Math.SQRT2, Math.hypot(k, k));
          return { q: r`직각이등변삼각형의 직각을 낀 변의 길이가 $${k}\text{ cm}$ 일 때, 빗변의 길이를 구하시오.`,
            a: sol([r`빗변을 $x$ 라 하면 $x^2=${k}^2+${k}^2=${2 * k * k}$`, r`$x\gt 0$ 이므로 $x=${k}\sqrt2$`], cm(`${k}\\sqrt2`)) };
        }
        const s = k * k * 2;
        return { q: r`직각이등변삼각형의 빗변의 길이가 $${k}\sqrt2\text{ cm}$ 일 때, 직각을 낀 한 변의 길이를 구하시오.`,
          a: sol([r`직각을 낀 변을 $x$ 라 하면 $x^2+x^2=(${k}\sqrt2)^2=${s}$`, r`$2x^2=${s}$ 이므로 $x^2=${k * k}$, $x=${k}$`], cm(k)) };
      }
    ]
  };

  /* ═════════════ 1. 직각삼각형이 되는 조건 ═════════════ */
  const kind = (a, b, c) => { /* c 가 가장 긴 변 */
    const l = a * a + b * b;
    return c * c === l ? '직각삼각형' : (c * c < l ? '예각삼각형' : '둔각삼각형');
  };
  const sort3 = t => t.slice().sort((x, y) => x - y);
  const S1 = {
    1: [
      () => { /* 직각삼각형인가? */
        let t;
        if (Math.random() < 0.5) { const [a, b, c] = tri(SMALL); t = [a, b, c]; }
        else { const [a, b, c] = tri(SMALL); t = [a, b, c + pick([-2, -1, 1, 2])]; }
        t = sort3(t);
        if (t[0] + t[1] <= t[2] || t[0] < 1) return null;
        const [a, b, c] = t, ok = a * a + b * b === c * c;
        return { q: r`세 변의 길이가 $${shuffle(t).join(',\\ ')}$ 인 삼각형은 직각삼각형인지 판별하시오.`,
          a: sol([r`가장 긴 변은 $${c}$ 이므로 $${a}^2+${b}^2=${a * a + b * b}$, $${c}^2=${c * c}$`, ok ? r`$${a}^2+${b}^2=${c}^2$ 이므로 직각삼각형이 됩니다.` : r`$${a}^2+${b}^2\ne ${c}^2$ 이므로 직각삼각형이 아닙니다.`], ok ? '직각삼각형이다' : '직각삼각형이 아니다', true) };
      },
      () => { /* 네 보기에서 고르기 */
        const [a, b, c] = tri(SMALL);
        const sets = [[a, b, c]];
        let guard = 0;
        while (sets.length < 4 && guard++ < 200) {
          const [p, q2, s] = tri(SMALL);
          const fake = sort3([p, q2, s + pick([-1, 1, 2])]);
          if (fake[0] + fake[1] > fake[2] && fake[0] * fake[0] + fake[1] * fake[1] !== fake[2] * fake[2] && !sets.some(x => x.join() === fake.join())) sets.push(fake);
        }
        if (sets.length < 4) return null;
        const order = shuffle([0, 1, 2, 3]);
        const lbl = ['①', '②', '③', '④'];
        const right = order.indexOf(0);
        const txt = order.map((i, j) => `${lbl[j]} $${sort3(sets[i]).join(',\\ ')}$`).join(' ');
        return { q: `다음 중 세 변의 길이로 직각삼각형을 만들 수 있는 것을 고르시오.<br>${txt}`,
          a: sol(order.map((i, j) => { const [x, y, z] = sort3(sets[i]); return r`${lbl[j]} $${x}^2+${y}^2=${x * x + y * y}$, $${z}^2=${z * z}$ → ${x * x + y * y === z * z ? '같다 (직각삼각형)' : '다르다'}`; }), lbl[right], true) };
      },
      () => { /* 직각이 되는 각 */
        const [a, b, c] = tri(SMALL), [A, B, C] = nm();
        const w = shuffle([[A + B, a], [B + C, b], [C + A, c]]);
        return { q: r`삼각형 $${A}${B}${C}$ 에서 $\overline{${w[0][0]}}=${w[0][1]}$, $\overline{${w[1][0]}}=${w[1][1]}$, $\overline{${w[2][0]}}=${w[2][1]}$ 일 때, 크기가 $90^\circ$ 인 각은 어느 꼭짓점의 각인지 쓰시오.`,
          a: (() => {
            const long = w.reduce((m, x) => (x[1] > m[1] ? x : m));
            const other = [A + B, B + C, C + A].find(s => s !== long[0]);
            const rest = [A, B, C].filter(v => !long[0].includes(v))[0];
            return sol([r`가장 긴 변은 $\overline{${long[0]}}=${long[1]}$ 이고 $${a}^2+${b}^2=${c}^2$ 이므로 이 변이 빗변입니다.`, r`직각은 빗변의 맞은편 꼭짓점의 각입니다.`], `\\angle ${rest}`);
          })() };
      }
    ],
    2: [
      () => { /* 예각 / 직각 / 둔각 */
        let t;
        do { t = sort3([R(3, 15), R(3, 15), R(3, 15)]); } while (t[0] + t[1] <= t[2] || t[0] === t[2]);
        const [a, b, c] = t, kd = kind(a, b, c);
        return { q: r`세 변의 길이가 $${shuffle(t).join(',\\ ')}$ 인 삼각형은 예각삼각형, 직각삼각형, 둔각삼각형 중 어느 것인지 쓰시오.`,
          a: sol([r`삼각형이 만들어지는 조건: $${a}+${b}=${a + b}\gt ${c}$ (가장 긴 변보다 나머지 두 변의 합이 큽니다.)`, r`$${a}^2+${b}^2=${a * a + b * b}$ 와 $${c}^2=${c * c}$ 를 비교합니다.`, kd === '직각삼각형' ? r`같으므로 직각삼각형` : (kd === '예각삼각형' ? r`$${c}^2\lt ${a}^2+${b}^2$ 이므로 예각삼각형` : r`$${c}^2\gt ${a}^2+${b}^2$ 이므로 둔각삼각형`)], kd, true) };
      },
      () => { /* 직각이 되는 x (두 경우) */
        const [a, b, c] = pick(SMALL);
        const d = b * b - a * a;
        if (d <= 0 || isSq(d)) return null;
        return { q: r`세 변의 길이가 $${a}$, $${b}$, $x$ 인 삼각형이 직각삼각형일 때, 가능한 $x$ 의 값을 모두 구하시오. (단, $x\gt 0$)`,
          a: sol([r`① $x$ 가 빗변인 경우: $x^2=${a}^2+${b}^2=${a * a + b * b}$, $x=${rt(a * a + b * b)}$`, r`② $${b}$ 가 빗변인 경우: $x^2=${b}^2-${a}^2=${d}$, $x=${rt(d)}$`], `${rt(a * a + b * b)}\\ \\text{ 또는 }\\ ${rt(d)}`) };
      },
      () => { /* 정수 x: 직각삼각형이 되는 경우 (한 값만 정수) */
        const [a, b, c] = pick(SMALL);
        const d = b * b - a * a;
        if (d <= 0 || isSq(d)) return null;
        return { q: r`세 변의 길이가 $${a}$, $${b}$, $x$ 인 삼각형이 직각삼각형이 되도록 하는 자연수 $x$ 의 값을 구하시오.`,
          a: sol([r`$x$ 가 빗변이면 $x^2=${a * a + b * b}$ 이므로 $x=${rt(a * a + b * b)}$`, r`$${b}$ 가 빗변이면 $x^2=${d}$ 이므로 $x=${rt(d)}$ 이 값은 자연수가 아닙니다.`, isSq(a * a + b * b) ? r`따라서 자연수 $x=${c}$` : r`가능한 값이 없는지 확인합니다.`], `${c}`) };
      }
    ],
    3: [
      () => { /* x 가 가장 긴 변: 둔각삼각형이 되는 자연수 x 의 개수 */
        const a = R(3, 9), b = R(a, a + 5);
        const lo = Math.floor(Math.sqrt(a * a + b * b)) + 1, hi = a + b - 1;
        const list = []; for (let x = Math.max(b, 1); x <= hi; x++) if (x * x > a * a + b * b && x < a + b) list.push(x);
        if (list.length === 0) return null;
        return { q: r`세 변의 길이가 $${a}$, $${b}$, $x$ 인 삼각형이 둔각삼각형이 되도록 하는 자연수 $x$ 의 개수를 구하시오. (단, $x$ 가 가장 긴 변의 길이이다.)`,
          a: sol([r`삼각형이 되려면 $x\lt ${a}+${b}=${a + b}$`, r`둔각삼각형이 되려면 $x^2\gt ${a}^2+${b}^2=${a * a + b * b}$, 즉 $x\gt \sqrt{${a * a + b * b}}$ ($\approx ${(Math.sqrt(a * a + b * b)).toFixed(2)}$)`, r`따라서 $x=${list.join(',\\ ')}$ 의 ${list.length}개`], `${list.length}`) };
      },
      () => { /* 예각삼각형이 되는 자연수 x 의 개수 (x 가 가장 긴 변) */
        const a = R(4, 10), b = R(a, a + 6);
        const list = []; for (let x = b; x < a + b; x++) if (x * x < a * a + b * b) list.push(x);
        if (list.length === 0) return null;
        return { q: r`세 변의 길이가 $${a}$, $${b}$, $x$ 인 삼각형이 예각삼각형이 되도록 하는 자연수 $x$ 의 값의 합을 구하시오. (단, $x\ge ${b}$, 즉 $x$ 가 가장 긴 변의 길이이다.)`,
          a: sol([r`삼각형 조건: $x\lt ${a + b}$`, r`예각삼각형 조건: $x^2\lt ${a}^2+${b}^2=${a * a + b * b}$`, r`$${b}\le x$ 이고 $x^2\lt ${a * a + b * b}$ 인 자연수는 $${list.join(',\\ ')}$`, r`합은 $${list.join('+')}=${list.reduce((s, v) => s + v, 0)}$`], `${list.reduce((s, v) => s + v, 0)}`) };
      },
      () => { /* n, n+1, n+k */
        const k = pick([2, 3, 4]);
        const list = []; for (let n = 1; n <= 80; n++) if (n + n + 1 > n + k && n * n + (n + 1) * (n + 1) < (n + k) * (n + k)) list.push(n);
        if (!list.length) return null;
        return { q: r`세 변의 길이가 $n$, $n+1$, $n+${k}$ 인 삼각형이 둔각삼각형이 되도록 하는 자연수 $n$ 의 값을 모두 구하시오.`,
          a: sol([r`삼각형 조건: $n+(n+1)\gt n+${k}$ 이므로 $n\gt ${k - 1}$`, r`둔각삼각형 조건: $n^2+(n+1)^2\lt (n+${k})^2$ 를 정리하면 $n^2-${2 * k - 2}n-${k * k - 1}\lt 0$`, r`이를 만족하는 자연수 중 $n\gt ${k - 1}$ 인 것은 $${list.join(',\\ ')}$`], list.join(',\\ ')) };
      },
      () => { /* 직각삼각형 되는 연속 정수/등차 변 */
        const d = R(1, 5), n = 4 * d;
        return { q: r`세 변의 길이가 $x$, $x+${d}$, $x+${2 * d}$ 인 직각삼각형의 넓이를 구하시오.`,
          a: sol([r`빗변이 $x+${2 * d}$ 이므로 $(x+${2 * d})^2=x^2+(x+${d})^2$`, r`정리하면 $x^2-${2 * d}x-${3 * d * d}=0$, $(x-${3 * d})(x+${d})=0$, $x\gt 0$ 이므로 $x=${3 * d}$`, r`세 변은 $${3 * d},\ ${4 * d},\ ${5 * d}$ 이므로 넓이는 $\frac12\times ${3 * d}\times ${4 * d}=${6 * d * d}$`], `${6 * d * d}`) };
      }
    ]
  };

  /* ═════════════ 2. 피타고라스 정리의 활용 ═════════════ */
  const BOX = [[1, 2, 2, 3], [2, 3, 6, 7], [4, 4, 7, 9], [2, 10, 11, 15], [1, 4, 8, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [4, 8, 8, 12]];
  const S2 = {
    1: [
      () => { /* 직사각형 대각선 */
        const a = R(2, 12), b = R(2, 12), s = a * a + b * b;
        ck(rtv(s), Math.hypot(a, b));
        return { q: r`가로의 길이가 $${a}\text{ cm}$, 세로의 길이가 $${b}\text{ cm}$ 인 직사각형의 대각선의 길이를 구하시오.`,
          a: sol([r`대각선의 길이를 $x$ 라 하면 $x^2=${a}^2+${b}^2=${s}$`, r`$x\gt 0$ 이므로 $x=${rt(s)}$`], cm(rt(s))) };
      },
      () => { /* 정사각형 대각선 */
        const a = R(2, 14);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정사각형의 대각선의 길이를 구하시오.`,
          a: sol([r`대각선의 길이를 $x$ 라 하면 $x^2=${a}^2+${a}^2=${2 * a * a}$`, r`$x\gt 0$ 이므로 $x=${a}\sqrt2$`], cm(`${a}\\sqrt2`)) };
      },
      () => { /* 정삼각형 높이 */
        const a = 2 * R(1, 10);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정삼각형의 높이를 구하시오.`,
          a: sol([r`높이를 $h$ 라 하면 꼭짓점에서 밑변에 내린 수선은 밑변을 이등분하므로 $h^2+${a / 2}^2=${a}^2$`, r`$h^2=${a * a}-${a * a / 4}=${a * a * 3 / 4}$, $h=${rt(a * a * 3 / 4)}$`], cm(rt(a * a * 3 / 4))) };
      },
      () => { /* 직사각형 한 변 */
        const [a, b, c] = tri(SMALL);
        return { q: r`대각선의 길이가 $${c}\text{ cm}$ 이고 가로의 길이가 $${a}\text{ cm}$ 인 직사각형의 세로의 길이를 구하시오.`,
          a: sol([r`세로를 $x$ 라 하면 $${a}^2+x^2=${c}^2$`, r`$x^2=${c * c}-${a * a}=${b * b}$, $x=${b}$ ($x\gt 0$)`], cm(b)) };
      },
      () => { /* 두 점 사이의 거리 */
        const x1 = R(-6, 6), y1 = R(-6, 6), x2 = R(-6, 6), y2 = R(-6, 6);
        const dx = x2 - x1, dy = y2 - y1, s = dx * dx + dy * dy;
        if (s === 0 || (dx === 0 && dy === 0)) return null;
        ck(rtv(s), Math.hypot(dx, dy));
        return { q: r`좌표평면 위의 두 점 $A(${x1},\ ${y1})$, $B(${x2},\ ${y2})$ 사이의 거리를 구하시오.`,
          a: sol([r`가로 방향의 거리 $|${x2}-(${x1})|=${Math.abs(dx)}$, 세로 방향의 거리 $|${y2}-(${y1})|=${Math.abs(dy)}$`, r`$\overline{AB}^2=${dx * dx}+${dy * dy}=${s}$ 이므로 $\overline{AB}=${rt(s)}$`], rt(s)) };
      }
    ],
    2: [
      () => { /* 정삼각형의 넓이 */
        const a = R(2, 12);
        const area = F(a * a, 4);
        ck(Math.sqrt(3) / 4 * a * a, (area.n / area.d) * Math.sqrt(3));
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정삼각형의 넓이를 구하시오.`,
          a: sol([r`높이는 $h=\dfrac{\sqrt3}{2}\times ${a}=${a % 2 === 0 ? `${a / 2}\\sqrt3` : `\\frac{${a}\\sqrt3}{2}`}$`, r`(넓이) $=\frac12\times ${a}\times h=${rs(area, 3)}$`], cm2(rs(area, 3))) };
      },
      () => { /* 이등변삼각형 (피타고라스 수) */
        const [b, h, c] = tri(SMALL.filter(t => t[2] <= 26));
        return { q: r`길이가 같은 두 변의 길이가 $${c}\text{ cm}$, 밑변의 길이가 $${2 * b}\text{ cm}$ 인 이등변삼각형의 높이와 넓이를 차례로 구하시오.`,
          a: sol([r`꼭짓점에서 밑변에 수선을 그으면 밑변이 이등분되므로 $h^2+${b}^2=${c}^2$`, r`$h^2=${c * c - b * b}$ 이므로 $h=${h}$`, r`(넓이) $=\frac12\times ${2 * b}\times ${h}=${b * h}$`], r`높이 ${h} cm, 넓이 ${b * h} cm$^2$`, true) };
      },
      () => { /* 이등변삼각형 (근호) */
        const b = R(1, 6), c = R(b + 1, b + 8);
        const h2 = c * c - b * b;
        if (isSq(h2)) return null;
        const { k, m } = sq(h2);
        return { q: r`길이가 같은 두 변의 길이가 $${c}\text{ cm}$, 밑변의 길이가 $${2 * b}\text{ cm}$ 인 이등변삼각형의 높이와 넓이를 차례로 구하시오.`,
          a: sol([r`밑변의 절반 $${b}$ 와 높이 $h$ 에 대해 $h^2+${b}^2=${c}^2$`, r`$h^2=${h2}$ 이므로 $h=${rt(h2)}$`, r`(넓이) $=\frac12\times ${2 * b}\times ${rt(h2)}=${b === 1 ? '' : b}${rt(h2)}$`], r`높이 $${rt(h2)}$ cm, 넓이 $${b === 1 ? '' : b}${rt(h2)}$ cm$^2$`, true) };
      },
      () => { /* 직육면체 대각선 */
        const [a, b, c, d] = pick(BOX);
        const [p, q2, s] = shuffle([a, b, c]);
        return { q: r`가로, 세로, 높이가 각각 $${p}\text{ cm}$, $${q2}\text{ cm}$, $${s}\text{ cm}$ 인 직육면체의 대각선의 길이를 구하시오.`,
          a: sol([r`직육면체의 대각선의 길이는 $\sqrt{(\text{가로})^2+(\text{세로})^2+(\text{높이})^2}$ 이므로`, r`$\sqrt{${p}^2+${q2}^2+${s}^2}=\sqrt{${p * p + q2 * q2 + s * s}}=${d}$`], cm(d)) };
      },
      () => { /* 정육면체 대각선 */
        const a = R(2, 10);
        return { q: r`한 모서리의 길이가 $${a}\text{ cm}$ 인 정육면체의 대각선의 길이를 구하시오.`,
          a: sol([r`밑면의 대각선 $=${a}\sqrt2$, 이것과 높이 $${a}$ 가 직각을 이루므로`, r`$\sqrt{(${a}\sqrt2)^2+${a}^2}=\sqrt{${3 * a * a}}=${a}\sqrt3$`], cm(`${a}\\sqrt3`)) };
      }
    ],
    3: [
      () => { /* 정사각형 대각선 → 넓이 */
        const d = R(3, 16);
        const area = F(d * d, 2);
        return { q: r`대각선의 길이가 $${d}\text{ cm}$ 인 정사각형의 넓이를 구하시오.`,
          a: sol([r`한 변을 $x$ 라 하면 $x^2+x^2=${d}^2=${d * d}$`, r`$2x^2=${d * d}$ 이므로 (넓이) $=x^2=${ftex(area)}$`], cm2(ftex(area))) };
      },
      () => { /* 직사각형 대각선과 한 변 → 둘레 / 넓이 */
        const [a, b, c] = tri(SMALL);
        const kd = Math.random() < 0.5;
        return { q: r`대각선의 길이가 $${c}\text{ cm}$ 이고 한 변의 길이가 $${a}\text{ cm}$ 인 직사각형의 ${kd ? '둘레의 길이' : '넓이'}를 구하시오.`,
          a: sol([r`다른 한 변을 $x$ 라 하면 $x^2=${c}^2-${a}^2=${b * b}$ 이므로 $x=${b}$`, kd ? r`(둘레) $=2\times(${a}+${b})=${2 * (a + b)}$` : r`(넓이) $=${a}\times ${b}=${a * b}$`], kd ? cm(2 * (a + b)) : cm2(a * b)) };
      },
      () => { /* 정삼각형 높이 → 넓이 */
        const k = R(1, 9);
        return { q: r`높이가 $${k === 1 ? '' : k}\sqrt3\text{ cm}$ 인 정삼각형의 넓이를 구하시오.`,
          a: sol([r`한 변을 $a$ 라 하면 높이는 $\dfrac{\sqrt3}{2}a=${k === 1 ? '' : k}\sqrt3$ 이므로 $a=${2 * k}$`, r`(넓이) $=\dfrac{\sqrt3}{4}a^2=\dfrac{\sqrt3}{4}\times ${4 * k * k}=${k * k === 1 ? '' : k * k}\sqrt3$`], cm2(`${k * k === 1 ? '' : k * k}\\sqrt3`)) };
      },
      () => { /* 정육면체 대각선 → 부피 */
        const k = R(2, 8);
        return { q: r`대각선의 길이가 $${k}\sqrt3\text{ cm}$ 인 정육면체의 부피를 구하시오.`,
          a: sol([r`한 모서리를 $a$ 라 하면 대각선은 $\sqrt3\,a$ 이므로 $\sqrt3\,a=${k}\sqrt3$, $a=${k}$`, r`(부피) $=${k}^3=${k ** 3}$`], `${k ** 3}\\text{ cm}^3`) };
      },
      () => { /* 직육면체 겉면 최단거리 */
        const a = R(2, 9), b = R(2, 9), c = R(2, 9);
        const cand = [(a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a];
        const m = Math.min(...cand);
        ck(rtv(m), Math.sqrt(Math.min((a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a)));
        return { q: r`가로, 세로, 높이가 각각 $${a}\text{ cm}$, $${b}\text{ cm}$, $${c}\text{ cm}$ 인 직육면체의 한 꼭짓점 $A$ 에서 겉면을 따라 가장 멀리 있는 꼭짓점 $G$ 까지 가는 최단거리를 구하시오.`,
          a: sol([r`겉면을 펼쳐 $A$, $G$ 를 선분으로 이으면 최단거리가 됩니다. 펼치는 방법은 세 가지입니다.`, r`$\sqrt{(${a}+${b})^2+${c}^2}=\sqrt{${cand[0]}},\ \sqrt{(${a}+${c})^2+${b}^2}=\sqrt{${cand[1]}},\ \sqrt{(${b}+${c})^2+${a}^2}=\sqrt{${cand[2]}}$`, r`가장 짧은 것은 $\sqrt{${m}}$ 이므로 $${rt(m)}$`], cm(rt(m))) };
      },
      () => { /* 등변사다리꼴의 높이와 넓이 */
        const [x, h, c] = tri(SMALL.filter(t => t[2] <= 26)), up = R(2, 9), down = up + 2 * x;
        return { q: r`윗변의 길이가 $${up}\text{ cm}$, 아랫변의 길이가 $${down}\text{ cm}$, 두 다리의 길이가 모두 $${c}\text{ cm}$ 인 등변사다리꼴의 넓이를 구하시오.`,
          a: sol([r`윗변의 양 끝에서 아랫변에 수선을 그으면 아랫변은 $(${down}-${up})\div2=${x}$ 씩 남습니다.`, r`높이 $h$: $h^2=${c}^2-${x}^2=${c * c - x * x}$ 이므로 $h=${h}$`, r`(넓이) $=\frac12\times(${up}+${down})\times ${h}=${(up + down) * h / 2}$`], cm2((up + down) * h / 2)) };
      },
      () => { /* 사다리 */
        const [L, [h1, b1], [h2, b2]] = (() => { const t = pick(SAMEH); return [t[0], t[1], t[2]]; })();
        if (h1 <= h2) return null;
        return { q: r`길이가 $${L}\text{ m}$ 인 사다리를 벽에 기대어 놓았더니 사다리의 윗부분은 바닥에서 $${h1}\text{ m}$ 높이에 닿았다. 사다리의 윗부분이 $${h1 - h2}\text{ m}$ 만큼 미끄러져 내려왔을 때, 사다리의 아랫부분은 처음보다 몇 m 더 벽에서 멀어졌는지 구하시오.`,
          a: sol([r`처음: 아랫부분과 벽 사이의 거리 $=\sqrt{${L}^2-${h1}^2}=${b1}$`, r`내려온 후 높이 $${h1}-${h1 - h2}=${h2}$: 거리 $=\sqrt{${L}^2-${h2}^2}=${b2}$`, r`멀어진 거리 $=${b2}-${b1}=${b2 - b1}$`], b2 - b1 > 0 ? `${b2 - b1}\\text{ m}` : `${b2 - b1}\\text{ m}`) };
      }
    ]
  };

  Object.assign(window.GEN, { pyth: [S0, S1, S2] });
})();

  

/* 중2 문제 생성기 ⑨ 경우의 수와 확률 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, fadd, fmul, sol, fact, P, C } = window.H;

  /* ───────── 공통 도구 ───────── */
  const tx = f => f.d === 1 ? `${f.n}` : `\\dfrac{${f.n}}{${f.d}}`;
  const eqN = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w); };
  const isPrime = x => x > 1 && Array.from({ length: x - 2 }, (_, i) => i + 2).every(d => x % d !== 0);
  const D6 = [1, 2, 3, 4, 5, 6];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const L = xs => xs.join(', ');
  const perms = (arr, k) => {
    if (k === 0) return [[]];
    const out = [];
    arr.forEach((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)], k - 1).forEach(p => out.push([x, ...p])));
    return out;
  };
  const combs = (arr, k) => {
    if (k === 0) return [[]];
    const out = [];
    arr.forEach((x, i) => combs(arr.slice(i + 1), k - 1).forEach(c => out.push([x, ...c])));
    return out;
  };
  const num = ds => ds.reduce((s, d) => s * 10 + d, 0);
  const NM = ['민수', '지아', '서준', '하윤', '도윤', '서연', '예준', '지우'];
  const nmList = n => NM.slice(0, n);

  /* 주사위 한 개의 사건들 */
  const EVT = [
    { t: '짝수', f: x => x % 2 === 0 }, { t: '홀수', f: x => x % 2 === 1 }, { t: '소수', f: isPrime },
    { t: '3의 배수', f: x => x % 3 === 0 }, { t: '2의 배수', f: x => x % 2 === 0 },
    { t: '4의 배수', f: x => x % 4 === 0 }, { t: '5의 배수', f: x => x % 5 === 0 }, { t: '6의 약수', f: x => 6 % x === 0 }
  ];
  const evtAll = () => {
    const out = EVT.map(e => ({ ...e }));
    for (let m = 2; m <= 6; m++) {
      out.push({ t: `${m} 이상`, f: x => x >= m });
      out.push({ t: `${m} 이하`, f: x => x <= m });
      out.push({ t: `${m} 미만`, f: x => x < m });
      out.push({ t: `${m} 초과`, f: x => x > m });
    }
    return out.filter(e => D6.filter(e.f).length > 0 && D6.filter(e.f).length < 6);
  };
  const EVTS = evtAll();
  const evOf = e => D6.filter(e.f);

  /* 서로 다른 주사위 2개 조건 */
  const PAIR = [
    { t: s => `두 눈의 합이 ${s}`, mk: s => (x, y) => x + y === s, par: range(3, 11) },
    { t: d => `두 눈의 차(큰 수 − 작은 수)가 ${d}`, mk: d => (x, y) => abs(x - y) === d, par: [1, 2, 3, 4] },
    { t: k => `두 눈의 합이 ${k}의 배수`, mk: k => (x, y) => (x + y) % k === 0, par: [3, 4, 5] },
    { t: k => `두 눈의 곱이 ${k}의 배수`, mk: k => (x, y) => (x * y) % k === 0, par: [3, 4, 5, 6, 8, 9, 10, 12] }
  ];
  const pairs36 = () => { const o = []; D6.forEach(x => D6.forEach(y => o.push([x, y]))); return o; };
  const PR36 = pairs36();

  /* 주머니 공 */
  const COLS = ['빨간', '파란', '노란', '흰', '검은', '초록'];

  /* ═════════════════ 0. 경우의 수 ═════════════════ */
  const S0 = {
    1: [
      () => { const e = pick(EVTS), o = evOf(e);
        return { q: r`주사위 한 개를 던질 때, 나오는 눈의 수가 ${e.t}인 경우의 수를 구하시오.`,
          a: sol([r`${e.t}인 눈은 $${L(o)}$ 입니다.`, r`따라서 경우의 수는 $${o.length}$ 가지`], o.length) }; },
      () => { const a = R(2, 8), b = R(2, 8), [x, y] = pick([['버스', '지하철'], ['기차', '비행기'], ['빵', '떡'], ['동화책', '만화책'], ['자전거 길', '걷는 길']]);
        return { q: r`어떤 장소까지 가는 ${x}이(가) ${a}가지, ${y}이(가) ${b}가지 있다. ${x} 또는 ${y} 중 한 가지만 이용하여 가는 방법은 모두 몇 가지인지 구하시오.`,
          a: sol([r`동시에 일어나지 않는 두 사건이므로 합의 법칙을 씁니다.`, r`$${a}+${b}=${a + b}$`], a + b) }; },
      () => { const a = R(2, 7), b = R(2, 7), [x, y] = pick([['티셔츠', '바지'], ['모자', '신발'], ['필통', '공책'], ['아이스크림', '과자'], ['상의', '치마']]);
        return { q: r`${x}이(가) ${a}종류, ${y}이(가) ${b}종류 있다. ${x} 한 가지와 ${y} 한 가지를 짝지어 고르는 방법은 모두 몇 가지인지 구하시오.`,
          a: sol([r`두 사건이 동시에 일어나므로 곱의 법칙을 씁니다.`, r`$${a}\times ${b}=${a * b}$`], a * b) }; },
      () => { const n = R(1, 5);
        if (Math.random() < 0.5) return { q: r`서로 다른 동전 ${n}개를 동시에 던질 때, 나오는 모든 경우의 수를 구하시오.`,
          a: sol([r`동전 한 개에서 나오는 면은 앞, 뒤 $2$ 가지입니다.`, r`$${Array(n).fill(2).join('\\times ')}=${2 ** n}$`], 2 ** n) };
        const m = R(1, 3);
        return { q: r`동전 한 개와 주사위 ${m}개를 동시에 던질 때, 나오는 모든 경우의 수를 구하시오.`,
          a: sol([r`동전은 $2$ 가지, 주사위 한 개는 $6$ 가지입니다.`, r`$2\times ${Array(m).fill(6).join('\\times ')}=${2 * 6 ** m}$`], 2 * 6 ** m) }; }
    ],
    2: [
      () => { const t = pick(PAIR.slice(0, 2)), p = pick(t.par), f = t.mk(p), ws = PR36.filter(([x, y]) => f(x, y));
        if (!ws.length) return null;
        return { q: r`서로 다른 주사위 두 개를 동시에 던질 때, ${t.t(p)}인 경우의 수를 구하시오.`,
          a: sol([r`조건에 맞는 $(x,\ y)$ 를 모두 찾습니다. ${ws.map(w => `$(${w})$`).join(', ')}`, r`따라서 $${ws.length}$ 가지`], ws.length) }; },
      () => { const a = R(1, 3), b = R(1, 2);
        return { q: r`서로 다른 동전 ${a}개와 서로 다른 주사위 ${b}개를 동시에 던질 때, 일어나는 모든 경우의 수를 구하시오.`,
          a: sol([r`동전은 한 개당 $2$ 가지, 주사위는 한 개당 $6$ 가지이므로 곱의 법칙을 씁니다.`, r`$2^{${a}}\times 6^{${b}}=${2 ** a}\times ${6 ** b}=${2 ** a * 6 ** b}$`], 2 ** a * 6 ** b) }; },
      () => { const a = R(2, 5), b = R(2, 5), c = R(1, 4);
        return { q: r`A 지점에서 B 지점으로 가는 길이 ${a}가지, B 지점에서 C 지점으로 가는 길이 ${b}가지 있고, A 지점에서 C 지점으로 바로 가는 길이 ${c}가지 있다. A 지점에서 C 지점으로 가는 방법은 모두 몇 가지인지 구하시오. (같은 지점을 두 번 지나지 않는다.)`,
          a: sol([r`B 를 거쳐 가는 방법은 곱의 법칙으로 $${a}\times ${b}=${a * b}$ 가지`, r`바로 가는 방법과는 동시에 일어나지 않으므로 합의 법칙으로 $${a * b}+${c}=${a * b + c}$`], a * b + c) }; },
      () => { const a = R(2, 5), b = R(2, 4), c = R(2, 4);
        return { q: r`음식점에서 주 요리 ${a}가지, 사이드 ${b}가지, 음료 ${c}가지 중 각각 한 가지씩 골라 세트를 만들려고 한다. 만들 수 있는 세트는 모두 몇 가지인지 구하시오.`,
          a: sol([r`세 가지를 모두 고르므로 곱의 법칙을 씁니다.`, r`$${a}\times ${b}\times ${c}=${a * b * c}$`], a * b * c) }; },
      () => { const e1 = pick(EVTS), e2 = pick(EVTS), c1 = evOf(e1), c2 = evOf(e2);
        const cnt = PR36.filter(([x, y]) => e1.f(x) && e2.f(y)).length; eqN(cnt, c1.length * c2.length, 'mul');
        return { q: r`주사위 한 개를 두 번 던질 때, 첫 번째에는 ${e1.t}, 두 번째에는 ${e2.t}의 눈이 나오는 경우의 수를 구하시오.`,
          a: sol([r`첫 번째: $${L(c1)}$ → $${c1.length}$ 가지`, r`두 번째: $${L(c2)}$ → $${c2.length}$ 가지`, r`곱의 법칙: $${c1.length}\times ${c2.length}=${cnt}$`], cnt) }; }
    ],
    3: [
      () => { const k = pick([3, 4, 5, 6, 8, 9, 10, 12]);
        const ws = PR36.filter(([x, y]) => (x * y) % k === 0);
        return { q: r`서로 다른 주사위 두 개를 동시에 던질 때, 나오는 두 눈의 수의 곱이 ${k}의 배수인 경우의 수를 구하시오.`,
          a: sol([r`곱이 ${k}의 배수가 되는 $(x,\ y)$ 를 빠짐없이 센다.`, r`$x$ 가 $1,2,\cdots,6$ 일 때 가능한 $y$ 의 개수를 더하면 ${D6.map(x => D6.filter(y => (x * y) % k === 0).length).join('+')}`, r`합은 $${ws.length}$ 가지`], ws.length) }; },
      () => { const [a, b] = pick([[1, 2], [2, 3], [1, 3], [3, 2], [2, 1], [1, 4], [4, 1], [3, 1]]), n = R(a + b + 3, 15);
        const ws = PR36.filter(([x, y]) => a * x + b * y === n);
        if (ws.length < 1) return null;
        return { q: r`서로 다른 주사위 두 개를 던져 나온 눈의 수를 각각 $x,\ y$ 라 할 때, 방정식 $${a === 1 ? '' : a}x+${b === 1 ? '' : b}y=${n}$ 을 만족시키는 순서쌍 $(x,\ y)$ 의 개수를 구하시오.`,
          a: sol([r`$x=1,2,\cdots,6$ 을 차례로 대입해서 $y$ 가 $1$ 이상 $6$ 이하의 자연수가 되는 경우를 찾는다.`, r`${ws.map(w => `$(${w})$`).join(', ')}`, r`따라서 $${ws.length}$ 개`], ws.length) }; },
      () => { const vs = [500, 100, 50], cn = [R(1, 3), R(2, 5), R(2, 6)];
        const T = pick([600, 650, 700, 750, 800, 850, 900, 950, 1000, 1100, 1200]);
        let ways = 0; const lst = [];
        for (let i = 0; i <= cn[0]; i++) for (let j = 0; j <= cn[1]; j++) for (let k = 0; k <= cn[2]; k++)
          if (vs[0] * i + vs[1] * j + vs[2] * k === T) { ways++; lst.push(`(${i},${j},${k})`); }
        if (ways < 2) return null;
        return { q: r`500원짜리 동전 ${cn[0]}개, 100원짜리 동전 ${cn[1]}개, 50원짜리 동전 ${cn[2]}개가 있다. 이 동전들로 거스름돈 없이 정확히 ${T}원을 지불하는 방법은 모두 몇 가지인지 구하시오. (사용하지 않는 동전이 있어도 된다.)`,
          a: sol([r`$(500원,\ 100원,\ 50원)$ 의 개수를 순서쌍으로 나타내면 ${lst.map(s => `$${s}$`).join(', ')}`, r`따라서 $${ways}$ 가지`], ways) }; },
      () => { const n = R(5, 9), cards = range(1, n);
        const ws = perms(cards, 2).filter(([x, y]) => (x + y) % 2 === 0);
        const ev = cards.filter(x => x % 2 === 0).length, od = n - ev;
        eqN(ws.length, ev * (ev - 1) + od * (od - 1), 'sumEven');
        return { q: r`$1$ 부터 $${n}$ 까지의 자연수가 하나씩 적힌 ${n}장의 카드에서 서로 다른 두 장을 차례로 뽑을 때, 두 수의 합이 짝수인 경우의 수를 구하시오.`,
          a: sol([r`합이 짝수가 되려면 (짝수, 짝수) 또는 (홀수, 홀수) 이어야 합니다.`, r`짝수 카드 ${ev}장, 홀수 카드 ${od}장이므로 $${ev}\times ${ev - 1}+${od}\times ${od - 1}=${ws.length}$`], ws.length) }; },
      () => { const kinds = [['x<y', (x, y) => x < y, 'x가 y보다 작은'], ['x>y', (x, y) => x > y, 'x가 y보다 큰'], ['x=y', (x, y) => x === y, 'x와 y가 같은'], ['소수', (x, y) => isPrime(x + y), '두 눈의 합이 소수인'], ['3의 배수', (x, y) => (x + y) % 3 === 0, '두 눈의 합이 3의 배수인'], ['x+y≥9', (x, y) => x + y >= 9, '두 눈의 합이 9 이상인']];
        const k = pick(kinds), ws = PR36.filter(([x, y]) => k[1](x, y));
        return { q: r`서로 다른 주사위 두 개를 던져 나온 눈의 수를 각각 $x,\ y$ 라 할 때, ${k[2]} 경우의 수를 구하시오.`,
          a: sol([r`$x$ 의 값에 따라 가능한 $y$ 의 개수를 센다: $${D6.map(x => D6.filter(y => k[1](x, y)).length).join('+')}$`, r`합은 $${ws.length}$ 가지`], ws.length) }; }
    ]
  };

  /* ═════════════════ 1. 여러 가지 경우의 수 ═════════════════ */
  const S1 = {
    1: [
      () => { const n = R(3, 6);
        return { q: r`${n}명의 학생을 한 줄로 세우는 방법은 모두 몇 가지인지 구하시오.`,
          a: sol([r`서로 다른 ${n}명을 일렬로 세우는 경우: $${range(1, n).reverse().join('\\times ')}=${fact(n)}$`], fact(n)) }; },
      () => { const n = R(3, 7), cards = range(1, n);
        const cnt = perms(cards, 2).length; eqN(cnt, n * (n - 1), 'two');
        return { q: r`$1$ 부터 $${n}$ 까지의 숫자가 하나씩 적힌 ${n}장의 카드 중에서 서로 다른 두 장을 뽑아 만들 수 있는 두 자리 자연수의 개수를 구하시오.`,
          a: sol([r`십의 자리에 올 수 있는 숫자: ${n}가지`, r`일의 자리: 십의 자리에 쓴 숫자를 뺀 ${n - 1}가지`, r`$${n}\times ${n - 1}=${cnt}$`], cnt) }; },
      () => { const n = R(4, 10);
        return { q: r`${n}명의 후보 중에서 회장 1명, 부회장 1명을 뽑는 경우의 수를 구하시오.`,
          a: sol([r`회장과 부회장은 자격이 다르므로 순서가 있습니다.`, r`$${n}\times ${n - 1}=${n * (n - 1)}$`], n * (n - 1)) }; },
      () => { const n = R(4, 10);
        return { q: r`${n}명의 후보 중에서 대표 2명을 뽑는 경우의 수를 구하시오. (2명의 자격은 같다.)`,
          a: sol([r`자격이 같으므로 뽑힌 두 사람의 순서는 상관없습니다.`, r`자격이 다른 경우 $${n}\times ${n - 1}=${n * (n - 1)}$ 에서 순서만 다른 $2$ 가지씩 묶이므로 $${n * (n - 1)}\div 2=${n * (n - 1) / 2}$`], n * (n - 1) / 2) }; }
    ],
    2: [
      () => { const n = R(4, 6), k = pick([2, 3]);
        const names = range(0, n - 1).map(i => 'ABCDEF'[i]);
        const grp = names.slice(0, k);
        const ws = perms(names, n).filter(p => { const idx = grp.map(g => p.indexOf(g)).sort((a, b) => a - b); return idx[k - 1] - idx[0] === k - 1; });
        const f = fact(k) * fact(n - k + 1); eqN(ws.length, f, 'adj');
        return { q: r`${names.join(', ')} ${n}명이 한 줄로 설 때, ${grp.join(', ')}가 서로 이웃하여 서는 경우의 수를 구하시오.`,
          a: sol([r`이웃하는 ${k}명을 한 묶음으로 보고 $(${n - k}+1)=${n - k + 1}$ 명을 세우면 $${fact(n - k + 1)}$ 가지`, r`묶음 안에서 ${k}명이 자리를 바꾸는 방법은 $${fact(k)}$ 가지`, r`$${fact(n - k + 1)}\times ${fact(k)}=${f}$`], f) }; },
      () => { const n = R(3, 7), cards = range(0, n);
        const ws = perms(cards, 2).filter(([a]) => a !== 0);
        eqN(ws.length, n * n, 'zero2');
        return { q: r`$0$ 부터 $${n}$ 까지의 숫자가 하나씩 적힌 ${n + 1}장의 카드 중에서 서로 다른 두 장을 뽑아 만들 수 있는 두 자리 자연수의 개수를 구하시오.`,
          a: sol([r`십의 자리에는 $0$ 이 올 수 없으므로 ${n}가지`, r`일의 자리에는 십의 자리에 쓴 숫자를 뺀 나머지 ${n}가지`, r`$${n}\times ${n}=${n * n}$`], n * n) }; },
      () => { const n = R(4, 9);
        if (Math.random() < 0.5) return { q: r`${n}명 중에서 회장, 부회장, 총무를 각각 1명씩 뽑는 경우의 수를 구하시오.`,
          a: sol([r`자격이 모두 다르므로 순서가 있습니다.`, r`$${n}\times ${n - 1}\times ${n - 2}=${P(n, 3)}$`], P(n, 3)) };
        return { q: r`${n}명 중에서 대표 3명을 뽑는 경우의 수를 구하시오. (3명의 자격은 같다.)`,
          a: sol([r`자격이 다르면 $${n}\times ${n - 1}\times ${n - 2}=${P(n, 3)}$ 가지`, r`자격이 같으면 같은 세 사람이 $3\times 2\times 1=6$ 가지씩 중복되므로 $${P(n, 3)}\div 6=${C(n, 3)}$`], C(n, 3)) }; },
      () => { const n = R(4, 6), end = pick(['맨 앞', '맨 뒤']);
        return { q: r`${n}명이 한 줄로 설 때, 특정한 한 사람이 ${end}에 서는 경우의 수를 구하시오.`,
          a: sol([r`그 사람의 자리는 ${end}으로 정해져 있으므로 나머지 ${n - 1}명을 세웁니다.`, r`$${range(1, n - 1).reverse().join('\\times ')}=${fact(n - 1)}$`], fact(n - 1)) }; },
      () => { const n = R(4, 7);
        return { q: r`$1$ 부터 $${n}$ 까지의 숫자가 하나씩 적힌 ${n}장의 카드 중에서 서로 다른 세 장을 뽑아 만들 수 있는 세 자리 자연수의 개수를 구하시오.`,
          a: sol([r`백의 자리 ${n}가지, 십의 자리 ${n - 1}가지, 일의 자리 ${n - 2}가지`, r`$${n}\times ${n - 1}\times ${n - 2}=${P(n, 3)}$`], P(n, 3)) }; }
    ],
    3: [
      () => { const ds = shuffle(range(1, 6)).slice(0, R(3, 4)).concat([0]).sort((a, b) => a - b), kind = pick(['짝수', '홀수']);
        const ws = perms(ds, 3).filter(p => p[0] !== 0 && (kind === '짝수' ? p[2] % 2 === 0 : p[2] % 2 === 1));
        return { q: r`숫자 $${L(ds)}$ 가 하나씩 적힌 ${ds.length}장의 카드 중에서 서로 다른 세 장을 뽑아 세 자리 정수를 만들 때, ${kind}의 개수를 구하시오.`,
          a: sol([r`일의 자리를 먼저 정하고, 백의 자리에는 $0$ 이 올 수 없음에 주의하여 센다.`, r`일의 자리가 $0$ 인 경우와 아닌 경우로 나누어 더하면 $${ws.length}$ 개입니다.`], ws.length) }; },
      () => { const n = R(4, 6), names = range(0, n - 1).map(i => 'ABCDEF'[i]);
        const ws = perms(names, n).filter(p => abs(p.indexOf('A') - p.indexOf('B')) !== 1);
        const f = fact(n) - 2 * fact(n - 1); eqN(ws.length, f, 'nonadj');
        return { q: r`${names.join(', ')} ${n}명이 한 줄로 설 때, A와 B가 이웃하지 않게 서는 경우의 수를 구하시오.`,
          a: sol([r`전체 경우의 수: $${n}!=${fact(n)}$`, r`A와 B가 이웃하는 경우: $2\times ${n - 1}!=${2 * fact(n - 1)}$`, r`이웃하지 않는 경우 $=$ 전체 $-$ 이웃하는 경우 $=${fact(n)}-${2 * fact(n - 1)}=${f}$`], f) }; },
      () => { const t = pick(['ends', 'alt']);
        if (t === 'ends') { const n = R(4, 7);
          return { q: r`${n}명이 한 줄로 설 때, 특정한 두 사람 A, B가 양 끝에 서는 경우의 수를 구하시오.`,
            a: sol([r`A, B가 양 끝에 서는 방법: $2$ 가지 (A가 앞 또는 B가 앞)`, r`나머지 ${n - 2}명을 가운데에 세우는 방법: $${fact(n - 2)}$ 가지`, r`$2\times ${fact(n - 2)}=${2 * fact(n - 2)}$`], 2 * fact(n - 2)) }; }
        const [a, b] = pick([[2, 2], [3, 3], [3, 2], [4, 3]]);
        const f = (a === b ? 2 : 1) * fact(a) * fact(b);
        return { q: r`남학생 ${a}명과 여학생 ${b}명이 한 줄로 설 때, 남학생과 여학생이 번갈아 서는 경우의 수를 구하시오.`,
          a: sol([a === b ? r`맨 앞에 남학생이 서는 경우와 여학생이 서는 경우 $2$ 가지로 나뉩니다.` : r`사람이 더 많은 쪽(남학생)이 맨 앞과 맨 뒤에 서야 합니다.`, r`남학생끼리 $${a}!=${fact(a)}$, 여학생끼리 $${b}!=${fact(b)}$`, r`${a === b ? `$2\\times ${fact(a)}\\times ${fact(b)}=${f}$` : `$${fact(a)}\\times ${fact(b)}=${f}$`}`], f) }; },
      () => { const n = R(5, 8), k = R(20, 50), cards = range(1, n);
        const ws = perms(cards, 2).map(p => p[0] * 10 + p[1]);
        const kind = pick(['보다 큰', '보다 작은']), cnt = ws.filter(x => kind === '보다 큰' ? x > k : x < k).length;
        if (cnt < 2) return null;
        return { q: r`$1$ 부터 $${n}$ 까지의 숫자가 하나씩 적힌 ${n}장의 카드 중에서 서로 다른 두 장을 뽑아 두 자리 자연수를 만들 때, ${k}${kind} 수의 개수를 구하시오.`,
          a: sol([r`십의 자리 숫자에 따라 나누어 센다.`, r`${range(1, n).map(t => `십의 자리가 $${t}$ 일 때 ${ws.filter(x => Math.floor(x / 10) === t && (kind === '보다 큰' ? x > k : x < k)).length}개`).join(', ')}`, r`합은 $${cnt}$ 개`], cnt) }; },
      () => { const a = R(3, 6), b = R(2, 5), n = a + b;
        if (Math.random() < 0.5) return { q: r`남학생 ${a}명, 여학생 ${b}명 중에서 남학생 1명, 여학생 1명을 대표로 뽑는 경우의 수를 구하시오.`,
          a: sol([r`곱의 법칙: $${a}\times ${b}=${a * b}$`], a * b) };
        const people = [...range(1, a).map(i => 'M' + i), ...range(1, b).map(i => 'W' + i)];
        const cnt = combs(people, 2).filter(c => c.some(x => x[0] === 'W')).length; eqN(cnt, C(n, 2) - C(a, 2), 'atleast');
        return { q: r`남학생 ${a}명, 여학생 ${b}명 중에서 대표 2명을 뽑을 때, 적어도 한 명은 여학생인 경우의 수를 구하시오.`,
          a: sol([r`전체: $${n}$ 명 중 $2$ 명 → $\dfrac{${n}\times ${n - 1}}{2}=${C(n, 2)}$`, r`여학생이 한 명도 없는 경우(남학생만): $\dfrac{${a}\times ${a - 1}}{2}=${C(a, 2)}$`, r`$${C(n, 2)}-${C(a, 2)}=${cnt}$`], cnt) }; }
    ]
  };

  /* ═════════════════ 2. 확률의 뜻과 성질 ═════════════════ */
  const S2 = {
    1: [
      () => { const e = pick(EVTS.concat(EVTS, EVTS, EVTS, EVTS)), o = evOf(e), p = F(o.length, 6);
        return { q: r`주사위 한 개를 던질 때, 나오는 눈의 수가 ${e.t}일 확률을 구하시오.`,
          a: sol([r`모든 경우의 수는 $6$, ${e.t}인 눈은 $${L(o)}$ 이므로 $${o.length}$ 가지`, r`확률 $=\dfrac{${o.length}}{6}=${tx(p)}$`], tx(p)) }; },
      () => { const a = R(1, 6), b = R(1, 6), c = R(0, 4), cs = shuffle(COLS).slice(0, c ? 3 : 2), n = a + b + c, tg = R(0, 2);
        const cnts = c ? [a, b, c] : [a, b], i = Math.min(tg, cnts.length - 1), p = F(cnts[i], n);
        return { q: r`주머니에 ${cs.map((x, j) => `${x} 공 ${cnts[j]}개`).join(', ')}가 들어 있다. 이 주머니에서 공 한 개를 꺼낼 때, ${cs[i]} 공일 확률을 구하시오.`,
          a: sol([r`전체 공의 개수: ${cnts.join('+')}$=${n}$`, r`${cs[i]} 공의 개수: ${cnts[i]}`, r`확률 $=\dfrac{${cnts[i]}}{${n}}=${tx(p)}$`], tx(p)) }; },
      () => { const n = R(2, 3), k = R(0, n), cnt = C(n, k), p = F(cnt, 2 ** n);
        const outs = range(0, 2 ** n - 1).map(m => range(0, n - 1).filter(b => (m >> b) & 1).length); eqN(outs.filter(x => x === k).length, cnt, 'coin');
        return { q: r`서로 다른 동전 ${n}개를 동시에 던질 때, 앞면이 ${k}개 나올 확률을 구하시오.`,
          a: sol([r`모든 경우의 수는 $2^{${n}}=${2 ** n}$`, r`앞면이 ${k}개 나오는 경우는 $${cnt}$ 가지`, r`확률 $=\dfrac{${cnt}}{${2 ** n}}=${tx(p)}$`], tx(p)) }; },
      () => { const d = R(5, 12), m = R(1, d - 1), p = F(m, d), q = F(d - m, d), t = pick(['일어나지 않을', '일어나지 않는']);
        if (Math.random() < 0.5) return { q: r`사건 A가 일어날 확률이 $${tx(p)}$ 일 때, 사건 A가 ${t} 확률을 구하시오.`,
          a: sol([r`(어떤 사건이 일어나지 않을 확률) $=1-$ (그 사건이 일어날 확률)`, r`$1-${tx(p)}=${tx(q)}$`], tx(q)) };
        const x = pick([['주사위 한 개를 던질 때 7 이상의 눈이 나올', 0], ['주사위 한 개를 던질 때 6 이하의 눈이 나올', 1], ['동전 한 개를 던질 때 앞면 또는 뒷면이 나올', 1], ['주사위 한 개를 던질 때 0이 나올', 0]]);
        return { q: r`${x[0]} 확률을 구하시오.`,
          a: sol([x[1] === 1 ? r`반드시 일어나는 사건의 확률은 $1$ 입니다.` : r`절대로 일어날 수 없는 사건의 확률은 $0$ 입니다.`], x[1]) }; }
    ],
    2: [
      () => { const n = R(2, 5), p = F(1, 2 ** n), q = F(2 ** n - 1, 2 ** n);
        return { q: r`서로 다른 동전 ${n}개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구하시오.`,
          a: sol([r`(적어도 한 개는 앞면) $=1-$ (모두 뒷면)`, r`모두 뒷면일 확률은 $\left(\dfrac12\right)^{${n}}=${tx(p)}$`, r`$1-${tx(p)}=${tx(q)}$`], tx(q)) }; },
      () => { const s = R(2, 12), ws = PR36.filter(([x, y]) => x + y === s), p = F(ws.length, 36);
        return { q: r`서로 다른 주사위 두 개를 동시에 던질 때, 나오는 두 눈의 합이 ${s}일 확률을 구하시오.`,
          a: sol([r`모든 경우의 수: $6\times 6=36$`, r`합이 ${s}인 경우: ${ws.map(w => `$(${w})$`).join(', ')} → $${ws.length}$ 가지`, r`확률 $=\dfrac{${ws.length}}{36}=${tx(p)}$`], tx(p)) }; },
      () => { const n = R(5, 12), m = R(1, 4), p = F(m, n), q = F(n - m, n);
        if (Math.random() < 0.5) return { q: r`제비 ${n}개 중 ${m}개가 당첨 제비이다. 이 중 한 개를 뽑을 때, 당첨 제비일 확률을 구하시오.`,
          a: sol([r`$\dfrac{(\text{당첨 제비 수})}{(\text{전체 제비 수})}=\dfrac{${m}}{${n}}=${tx(p)}$`], tx(p)) };
        return { q: r`제비 ${n}개 중 ${m}개가 당첨 제비이다. 이 중 한 개를 뽑을 때, 당첨 제비가 아닐 확률을 구하시오.`,
          a: sol([r`당첨일 확률은 $${tx(p)}$ 이므로, 당첨이 아닐 확률은 $1-${tx(p)}=${tx(q)}$`, r`(직접 구하면 $\dfrac{${n - m}}{${n}}$)`], tx(q)) }; },
      () => { const n = R(10, 20), t = pick([['소수', isPrime], ['3의 배수', x => x % 3 === 0], ['4의 배수', x => x % 4 === 0], ['5의 배수', x => x % 5 === 0], ['짝수', x => x % 2 === 0]]);
        const ws = range(1, n).filter(t[1]), p = F(ws.length, n);
        return { q: r`$1$ 부터 $${n}$ 까지의 자연수가 하나씩 적힌 ${n}장의 카드 중에서 한 장을 뽑을 때, 카드에 적힌 수가 ${t[0]}일 확률을 구하시오.`,
          a: sol([r`${t[0]}인 수: $${L(ws)}$ → $${ws.length}$ 개`, r`확률 $=\dfrac{${ws.length}}{${n}}=${tx(p)}$`], tx(p)) }; },
      () => { const kinds = [['서로 다른 눈이 나올', (x, y) => x !== y], ['같은 눈이 나올', (x, y) => x === y], ['두 눈의 합이 8 이상일', (x, y) => x + y >= 8], ['두 눈의 곱이 짝수일', (x, y) => (x * y) % 2 === 0]];
        const k = pick(kinds), c = PR36.filter(([x, y]) => k[1](x, y)).length, p = F(c, 36);
        return { q: r`서로 다른 주사위 두 개를 동시에 던질 때, ${k[0]} 확률을 구하시오.`,
          a: sol([r`모든 경우의 수: $36$`, r`조건에 맞는 경우의 수: $${c}$`, r`확률 $=\dfrac{${c}}{36}=${tx(p)}$`], tx(p)) }; }
    ],
    3: [
      () => { const k = pick([3, 4, 5, 6, 8, 9, 10, 12]), c = PR36.filter(([x, y]) => (x * y) % k === 0).length, p = F(c, 36);
        return { q: r`서로 다른 주사위 두 개를 동시에 던질 때, 나오는 두 눈의 수의 곱이 ${k}의 배수일 확률을 구하시오.`,
          a: sol([r`모든 경우의 수는 $36$`, r`곱이 ${k}의 배수인 경우는 $${c}$ 가지`, r`확률 $=\dfrac{${c}}{36}=${tx(p)}$`], tx(p)) }; },
      () => { const n = R(5, 9), kind = pick(['홀수', '짝수', 'k']), cards = range(1, n);
        const k = R(2, n - 1) * 10 + R(1, n), all = perms(cards, 2).map(p => p[0] * 10 + p[1]);
        const f = kind === '홀수' ? x => x % 2 === 1 : kind === '짝수' ? x => x % 2 === 0 : x => x >= k;
        const c = all.filter(f).length, p = F(c, all.length);
        const label = kind === 'k' ? `${k} 이상인` : `${kind}인`;
        return { q: r`$1$ 부터 $${n}$ 까지의 자연수가 하나씩 적힌 ${n}장의 카드 중에서 서로 다른 두 장을 차례로 뽑아 두 자리 자연수를 만들 때, 그 수가 ${label} 확률을 구하시오.`,
          a: sol([r`모든 경우의 수: $${n}\times ${n - 1}=${all.length}$`, r`조건에 맞는 경우의 수: $${c}$`, r`확률 $=\dfrac{${c}}{${all.length}}=${tx(p)}$`], tx(p)) }; },
      () => { const [a, b] = pick([[1, 2], [2, 3], [1, 3], [3, 2], [2, 1], [1, 4]]), n = R(a + b + 3, 15);
        const c = PR36.filter(([x, y]) => a * x + b * y === n).length;
        if (c < 1) return null;
        const p = F(c, 36);
        return { q: r`서로 다른 주사위 두 개를 던져 나온 눈의 수를 각각 $x,\ y$ 라 할 때, 방정식 $${a === 1 ? '' : a}x+${b === 1 ? '' : b}y=${n}$ 을 만족시킬 확률을 구하시오.`,
          a: sol([r`모든 경우의 수는 $36$`, r`방정식을 만족시키는 순서쌍 $(x,\ y)$ 는 ${PR36.filter(([x, y]) => a * x + b * y === n).map(w => `$(${w})$`).join(', ')}`, r`확률 $=\dfrac{${c}}{36}=${tx(p)}$`], tx(p)) }; },
      () => { const a = R(3, 6), b = R(2, 5), n = a + b;
        const people = [...range(1, a).map(i => 'M' + i), ...range(1, b).map(i => 'W' + i)];
        const all = combs(people, 2), c = all.filter(x => x.some(t => t[0] === 'W')).length, p = F(c, all.length);
        eqN(all.length, C(n, 2), 'all'); eqN(c, C(n, 2) - C(a, 2), 'ale');
        return { q: r`남학생 ${a}명, 여학생 ${b}명 중에서 대표 2명을 뽑을 때, 적어도 한 명은 여학생일 확률을 구하시오.`,
          a: sol([r`(적어도 한 명은 여학생) $=1-$ (모두 남학생)`, r`모두 남학생일 확률: $\dfrac{${C(a, 2)}}{${C(n, 2)}}=${tx(F(C(a, 2), C(n, 2)))}$`, r`$1-${tx(F(C(a, 2), C(n, 2)))}=${tx(p)}$`], tx(p)) }; },
      () => { const kinds = [['두 눈의 합이 소수일', (x, y) => isPrime(x + y)], ['두 눈의 합이 3의 배수일', (x, y) => (x + y) % 3 === 0], ['첫 번째 눈이 두 번째 눈보다 클', (x, y) => x > y], ['두 눈의 차가 2 이상일', (x, y) => abs(x - y) >= 2]];
        const k = pick(kinds), c = PR36.filter(([x, y]) => k[1](x, y)).length, p = F(c, 36);
        return { q: r`주사위 한 개를 두 번 던질 때, ${k[0]} 확률을 구하시오.`,
          a: sol([r`모든 경우의 수는 $6\times 6=36$`, r`조건에 맞는 경우: $${c}$ 가지`, r`확률 $=\dfrac{${c}}{36}=${tx(p)}$`], tx(p)) }; }
    ]
  };

  /* ═════════════════ 3. 확률의 계산 ═════════════════ */
  const FRS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
  const fo = f => F(f[0], f[1]);
  /* 독립인 두 사건의 확률 (분수 확률을 가중치로 하는 전수 계산) */
  const indep = (p, q, f) => { let s = F(0); [[1, p], [0, F(1).n === 1 ? F(1, 1) : p]].forEach(() => 0);
    const pp = [F(1).n && fadd(F(1), F(-1)), p];
    const P1 = [fadd(F(1), F(-p.n, p.d)), p], Q1 = [fadd(F(1), F(-q.n, q.d)), q];
    [0, 1].forEach(a => [0, 1].forEach(b => { if (f(a, b)) s = fadd(s, fmul(P1[a], Q1[b])); }));
    return s; };

  const S3 = {
    1: [
      () => { const a = R(1, 5), b = R(1, 5), c = R(1, 5), cs = shuffle(COLS).slice(0, 3), n = a + b + c, p = F(a + b, n);
        return { q: r`주머니에 ${cs[0]} 공 ${a}개, ${cs[1]} 공 ${b}개, ${cs[2]} 공 ${c}개가 들어 있다. 공 한 개를 꺼낼 때, ${cs[0]} 공 또는 ${cs[1]} 공일 확률을 구하시오.`,
          a: sol([r`${cs[0]} 공일 확률 $\dfrac{${a}}{${n}}$, ${cs[1]} 공일 확률 $\dfrac{${b}}{${n}}$`, r`두 사건은 동시에 일어나지 않으므로 확률을 더합니다.`, r`$\dfrac{${a}}{${n}}+\dfrac{${b}}{${n}}=${tx(p)}$`], tx(p)) }; },
      () => { const a = R(1, 2), b = R(5, 6), c = a + (7 - b), p = F(c, 6);
        return { q: r`주사위 한 개를 던질 때, 나오는 눈의 수가 ${a} 이하이거나 ${b} 이상일 확률을 구하시오.`,
          a: sol([r`${a} 이하일 확률 $\dfrac{${a}}{6}$, ${b} 이상일 확률 $\dfrac{${7 - b}}{6}$ (동시에 일어나지 않는 사건)`, r`$\dfrac{${a}}{6}+\dfrac{${7 - b}}{6}=${tx(p)}$`], tx(p)) }; },
      () => { const n = R(2, 5), p = F(1, 2 ** n);
        return { q: r`서로 다른 동전 ${n}개를 동시에 던질 때, 모두 앞면이 나올 확률을 구하시오.`,
          a: sol([r`동전 한 개가 앞면일 확률은 $\dfrac12$ 이고, 각 동전은 서로 영향을 주지 않으므로 곱합니다.`, r`$${Array(n).fill('\\dfrac12').join('\\times ')}=${tx(p)}$`], tx(p)) }; },
      () => { const e1 = pick(EVTS), e2 = pick(EVTS), p1 = F(evOf(e1).length, 6), p2 = F(evOf(e2).length, 6), p = fmul(p1, p2);
        const c = PR36.filter(([x, y]) => e1.f(x) && e2.f(y)).length; eqF(p, F(c, 36), 'mulp');
        return { q: r`주사위 한 개를 두 번 던질 때, 첫 번째에는 ${e1.t}, 두 번째에는 ${e2.t}의 눈이 나올 확률을 구하시오.`,
          a: sol([r`첫 번째 ${e1.t}일 확률 $${tx(p1)}$, 두 번째 ${e2.t}일 확률 $${tx(p2)}$`, r`서로 영향을 주지 않으므로 $${tx(p1)}\times ${tx(p2)}=${tx(p)}$`], tx(p)) }; },
      () => { const p = fo(pick(FRS)), q = fo(pick(FRS));
        const both = indep(p, q, (a, b) => a && b); eqF(both, fmul(p, q), 'both');
        return { q: r`A가 과녁을 명중시킬 확률은 $${tx(p)}$, B가 명중시킬 확률은 $${tx(q)}$ 이다. 두 사람이 각각 한 번씩 쏠 때, 둘 다 명중시킬 확률을 구하시오.`,
          a: sol([r`두 사건은 서로 영향을 주지 않으므로 확률을 곱합니다.`, r`$${tx(p)}\times ${tx(q)}=${tx(both)}$`], tx(both)) }; }
    ],
    2: [
      () => { const a = R(1, 6), b = R(1, 6), n = a + b, p0 = F(a, n), p = fmul(p0, p0);
        const balls = [...range(1, a).map(() => 'R'), ...range(1, b).map(() => 'B')];
        let cnt = 0; balls.forEach(x => balls.forEach(y => { if (x === 'R' && y === 'R') cnt++; })); eqF(p, F(cnt, n * n), 'repl');
        return { q: r`빨간 공 ${a}개, 파란 공 ${b}개가 들어 있는 주머니에서 공 한 개를 꺼내 색을 확인하고 다시 넣은 뒤, 다시 한 개를 꺼낼 때, 두 번 모두 빨간 공일 확률을 구하시오.`,
          a: sol([r`다시 넣으므로 두 번째에도 전체는 $${n}$ 개`, r`$\dfrac{${a}}{${n}}\times\dfrac{${a}}{${n}}=${tx(p)}$`], tx(p)) }; },
      () => { const a = R(2, 6), b = R(1, 5), n = a + b, p = fmul(F(a, n), F(a - 1, n - 1));
        const balls = [...range(1, a).map(() => 'R'), ...range(1, b).map(() => 'B')];
        const all = perms(range(0, n - 1), 2), cnt = all.filter(([i, j]) => balls[i] === 'R' && balls[j] === 'R').length; eqF(p, F(cnt, all.length), 'norepl');
        return { q: r`빨간 공 ${a}개, 파란 공 ${b}개가 들어 있는 주머니에서 공을 한 개씩 두 번 연속하여 꺼낼 때(꺼낸 공은 다시 넣지 않는다), 두 번 모두 빨간 공일 확률을 구하시오.`,
          a: sol([r`첫 번째: $\dfrac{${a}}{${n}}$`, r`꺼낸 공을 넣지 않으므로 두 번째는 전체 $${n - 1}$ 개 중 빨간 공 $${a - 1}$ 개`, r`$\dfrac{${a}}{${n}}\times\dfrac{${a - 1}}{${n - 1}}=${tx(p)}$`], tx(p)) }; },
      () => { const n = R(5, 10), m = R(2, 4), p = fmul(F(m, n), F(m - 1, n - 1));
        return { q: r`제비 ${n}개 중 ${m}개가 당첨 제비이다. A, B 두 사람이 차례로 제비를 한 개씩 뽑을 때(뽑은 제비는 다시 넣지 않는다), 두 사람 모두 당첨될 확률을 구하시오.`,
          a: sol([r`A가 당첨될 확률: $\dfrac{${m}}{${n}}$`, r`A가 당첨된 뒤 B가 당첨될 확률: $\dfrac{${m - 1}}{${n - 1}}$`, r`$\dfrac{${m}}{${n}}\times\dfrac{${m - 1}}{${n - 1}}=${tx(p)}$`], tx(p)) }; },
      () => { const pr = pick([['비', 'p'], ['눈', 'p']]), p = fo(pick(FRS)), q = F(p.d - p.n, p.d);
        const day = R(2, 3), pn = p, pk = [fmul(pn, fadd(F(1), F(-pn.n, pn.d)))];
        const both = fmul(q, q);
        return { q: r`어느 날 비가 올 확률이 $${tx(p)}$ 이다. 이틀 연속으로 비가 오지 않을 확률을 구하시오. (두 날의 날씨는 서로 영향을 주지 않는다고 한다.)`,
          a: sol([r`비가 오지 않을 확률: $1-${tx(p)}=${tx(q)}$`, r`$${tx(q)}\times ${tx(q)}=${tx(both)}$`], tx(both)) }; },
      () => { const kinds = [[r`두 사람이 가위바위보를 한 번 할 때 비길 확률`, F(1, 3), r`가위바위보에서 나올 수 있는 경우는 $3\times 3=9$ 가지이고, 비기는 경우는 $3$ 가지입니다. $\dfrac{3}{9}`], [r`두 사람이 가위바위보를 한 번 할 때, A가 이길 확률`, F(1, 3), r`A가 이기는 경우는 $3$ 가지이므로 $\dfrac{3}{9}`]];
        const k = pick(kinds);
        return { q: r`${k[0]}을 구하시오.`, a: sol([r`${k[2]}=${tx(k[1])}$`], tx(k[1])) }; },
      () => { const a = R(1, 3), p = F(a, 6), e = pick(EVTS), p2 = F(evOf(e).length, 6), c = F(1, 2), pr = fmul(c, p2);
        return { q: r`동전 한 개와 주사위 한 개를 동시에 던질 때, 동전은 앞면이 나오고 주사위는 ${e.t}의 눈이 나올 확률을 구하시오.`,
          a: sol([r`동전이 앞면일 확률 $\dfrac12$, 주사위가 ${e.t}일 확률 $${tx(p2)}$`, r`$\dfrac12\times ${tx(p2)}=${tx(pr)}$`], tx(pr)) }; }
    ],
    3: [
      () => { const p = fo(pick(FRS)), q = fo(pick(FRS)), none = fmul(fadd(F(1), F(-p.n, p.d)), fadd(F(1), F(-q.n, q.d))), ans = fadd(F(1), F(-none.n, none.d));
        eqF(ans, indep(p, q, (a, b) => a || b), 'atleast1');
        return { q: r`A가 문제를 맞힐 확률은 $${tx(p)}$, B가 맞힐 확률은 $${tx(q)}$ 이다. 두 사람이 각각 한 문제씩 풀 때, 적어도 한 사람은 맞힐 확률을 구하시오.`,
          a: sol([r`(적어도 한 사람은 맞힘) $=1-$ (둘 다 못 맞힘)`, r`둘 다 못 맞힐 확률: $\left(1-${tx(p)}\right)\times\left(1-${tx(q)}\right)=${tx(none)}$`, r`$1-${tx(none)}=${tx(ans)}$`], tx(ans)) }; },
      () => { const a = R(2, 5), b = R(2, 5), n = a + b;
        const rep = fmul(F(a, n), F(a, n)), non = fmul(F(a, n), F(a - 1, n - 1)), diff = fadd(rep, F(-non.n, non.d));
        return { q: r`빨간 공 ${a}개, 파란 공 ${b}개가 들어 있는 주머니에서 공을 두 번 연속하여 꺼낼 때, 두 번 모두 빨간 공이 나올 확률을 (가) 꺼낸 공을 다시 넣는 경우, (나) 다시 넣지 않는 경우로 각각 구했다. (가)와 (나)의 확률의 차를 구하시오.`,
          a: sol([r`(가) $\dfrac{${a}}{${n}}\times\dfrac{${a}}{${n}}=${tx(rep)}$`, r`(나) $\dfrac{${a}}{${n}}\times\dfrac{${a - 1}}{${n - 1}}=${tx(non)}$`, r`차: $${tx(rep)}-${tx(non)}=${tx(diff)}$`], tx(diff)) }; },
      () => { const n = R(5, 9), a = R(3, n - 1), p = fmul(fmul(F(a, n), F(a - 1, n - 1)), F(a - 2, n - 2));
        const balls = range(0, n - 1), all = perms(balls, 3), cnt = all.filter(t => t.every(i => i < a)).length; eqF(p, F(cnt, all.length), 'tri');
        return { q: r`빨간 공 ${a}개, 파란 공 ${n - a}개가 들어 있는 주머니에서 공을 한 개씩 세 번 연속하여 꺼낼 때(꺼낸 공은 다시 넣지 않는다), 세 번 모두 빨간 공일 확률을 구하시오.`,
          a: sol([r`$\dfrac{${a}}{${n}}\times\dfrac{${a - 1}}{${n - 1}}\times\dfrac{${a - 2}}{${n - 2}}=${tx(p)}$`], tx(p)) }; },
      () => { const p = fo(pick(FRS)), q = fo(pick(FRS)), s = fo(pick(FRS)), ans = fmul(fmul(p, q), s);
        return { q: r`서로 영향을 주지 않는 세 사건 A, B, C가 일어날 확률이 각각 $${tx(p)},\ ${tx(q)},\ ${tx(s)}$ 일 때, 세 사건이 모두 일어날 확률을 구하시오.`,
          a: sol([r`독립인 사건이므로 확률을 곱합니다.`, r`$${tx(p)}\times ${tx(q)}\times ${tx(s)}=${tx(ans)}$`], tx(ans)) }; },
      () => { const [k, m] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [2, 4], [4, 6], [3, 6]]);
        const A = D6.filter(x => x % k === 0), B = D6.filter(x => x % m === 0), both = A.filter(x => B.includes(x)), un = D6.filter(x => x % k === 0 || x % m === 0);
        eqN(un.length, A.length + B.length - both.length, 'union');
        const p = F(un.length, 6);
        return { q: r`주사위 한 개를 던질 때, 나오는 눈의 수가 ${k}의 배수이거나 ${m}의 배수일 확률을 구하시오.`,
          a: sol([r`${k}의 배수: $${L(A)}$, ${m}의 배수: $${L(B)}$` + (both.length ? r`, 둘 다에 속하는 눈: $${L(both)}$` : ''), both.length ? r`겹치는 눈이 있으므로 한 번만 세면 $${L(un)}$ → $${un.length}$ 가지` : r`겹치는 눈이 없으므로 $${A.length}+${B.length}=${un.length}$ 가지`, r`확률 $=\dfrac{${un.length}}{6}=${tx(p)}$`], tx(p)) }; },
      () => { const p = fo(pick(FRS)), n = R(2, 3), q = F(p.d - p.n, p.d), pn = fmul(q, q), ans = fadd(F(1), F(-pn.n, pn.d));
        const all = n === 2 ? ans : null;
        return { q: r`어떤 선수가 슛을 성공할 확률이 $${tx(p)}$ 이다. 이 선수가 슛을 두 번 던질 때, 적어도 한 번은 성공할 확률을 구하시오.`,
          a: sol([r`(적어도 한 번 성공) $=1-$ (두 번 모두 실패)`, r`실패할 확률: $1-${tx(p)}=${tx(q)}$ 이므로 두 번 모두 실패할 확률은 $${tx(q)}\times ${tx(q)}=${tx(pn)}$`, r`$1-${tx(pn)}=${tx(ans)}$`], tx(ans)) }; }
    ]
  };

  Object.assign(window.GEN, { prob: [S0, S1, S2, S3] });
})();
