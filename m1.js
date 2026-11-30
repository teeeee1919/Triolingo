/* m1 학년 데이터 */
/* 중1 수학 콘텐츠 - 단원별 파일(content-m1/*.js)을 모읍니다 */
window.__UNITS_M1 = window.__UNITS_M1 || [];

  

/* 중1 수학 콘텐츠 - 단원별 파일(content-m1/*.js)을 모읍니다 */
window.__UNITS_M1 = window.__UNITS_M1 || [];

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'prime', no: 1, part: '수와 연산', title: '소인수분해',
    summary: '소수와 합성수, 거듭제곱, 소인수분해, 최대공약수와 최소공배수',
    sections: [
      /* ───────── 0. 소수와 합성수, 거듭제곱 ───────── */
      {
        title: '소수와 합성수, 거듭제곱',
        body: r`
<p class="lead-line">자연수는 약수의 개수로 "소수 · 합성수 · 1" 세 부류로 나눌 수 있어요. 같은 수를 여러 번 곱한 것은 거듭제곱으로 짧게 써요.</p>

<div class="def"><strong class="label">약수와 배수 (복습)</strong>
<p>자연수 $a$ 가 자연수 $b$ 로 나누어떨어질 때, $b$ 를 $a$ 의 <strong>약수</strong>, $a$ 를 $b$ 의 <strong>배수</strong>라 해요.</p>
<ul>
<li>$12\div3=4$ 로 나누어떨어지니까 $3$ 은 $12$ 의 약수, $12$ 는 $3$ 의 배수예요.</li>
<li>$12$ 의 약수: $1,\ 2,\ 3,\ 4,\ 6,\ 12$ (곱해서 $12$ 가 되는 짝을 찾으면 빠짐없이 구할 수 있어요: $1\times12,\ 2\times6,\ 3\times4$)</li>
<li>모든 자연수는 $1$ 과 자기 자신을 약수로 가져요. 배수는 끝없이 많아요.</li>
</ul>
</div>

<div class="def"><strong class="label">소수 · 합성수</strong>
<p><strong>소수</strong>: 약수가 <strong>1과 자기 자신뿐</strong>인 수, 즉 약수가 정확히 2개인 $1$ 보다 큰 자연수. 예) $2,\ 3,\ 5,\ 7,\ 11,\ 13$</p>
<p><strong>합성수</strong>: 약수가 <strong>3개 이상</strong>인 자연수. 예) $4,\ 6,\ 8,\ 9,\ 10,\ 12$</p>
<p><strong>$1$ 은 소수도 합성수도 아니에요.</strong> 약수가 $1$ 하나뿐이라서 두 부류 어디에도 들어가지 않아요.</p>
</div>

<div class="formula">
$$\text{자연수}=\{1\}\ \cup\ \text{소수}\ \cup\ \text{합성수}$$
</div>

<div class="why"><strong class="label">왜 1은 소수가 아닐까?</strong>
<p>나중에 배울 "소인수분해는 딱 한 가지로 나온다"는 약속이 깨지기 때문이에요. 만약 $1$ 이 소수라면 $6=2\times3=1\times2\times3=1\times1\times2\times3$ 처럼 끝없이 여러 방법이 생겨 버려요. 그래서 수학자들이 "$1$ 은 소수가 아니다"라고 약속했어요.</p>
</div>

<div class="def"><strong class="label">소수를 찾는 방법: 에라토스테네스의 체</strong>
<p>옛 그리스의 에라토스테네스가 만든 방법이에요. 체로 쳐서 소수만 남겨요.</p>
<ol>
<li>$1$ 을 지워요. (소수가 아니니까)</li>
<li>$2$ 는 남기고, $2$ 의 배수(4, 6, 8, …)를 모두 지워요.</li>
<li>남은 수 중 다음 수 $3$ 은 남기고, $3$ 의 배수를 모두 지워요.</li>
<li>다음으로 남은 수 $5$ 를 남기고 $5$ 의 배수를, 그다음 $7$ 을 남기고 $7$ 의 배수를 지워요. 이 과정을 반복해요.</li>
</ol>
<p>$100$ 이하의 소수는 모두 <strong>25개</strong>예요.</p>
<p>$2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47,\ 53,\ 59,\ 61,\ 67,\ 71,\ 73,\ 79,\ 83,\ 89,\ 97$</p>
</div>

<ul>
<li>$2$ 는 <strong>유일한 짝수 소수</strong>예요. (다른 짝수는 모두 $2$ 도 약수로 가져서 합성수)</li>
<li>소수는 무수히 많아요. 한 자리 소수는 $2,3,5,7$ 네 개뿐이에요.</li>
<li>$n$ 이 소수인지 확인하려면 $n$ 보다 작은 수로 다 나눠 볼 필요 없이, <strong>작은 소수(2, 3, 5, 7, …)로 차례로 나눠 보면</strong> 돼요. 어느 하나로 나누어떨어지면 합성수예요.</li>
</ul>

<div class="def"><strong class="label">거듭제곱</strong>
<p>같은 수나 문자를 여러 번 곱할 때 곱한 개수를 오른쪽 위에 작게 써서 나타내요.</p>
<div class="formula">$$\underbrace{a\times a\times\cdots\times a}_{n\text{개}}=a^{n}$$</div>
<ul>
<li>$a^n$ 을 "$a$ 의 $n$ 제곱"이라 읽어요. $a$ 는 <strong>밑</strong>, $n$ 은 <strong>지수</strong>예요.</li>
<li>$2\times2\times2=2^3$ (밑 $2$, 지수 $3$). 값은 $8$.</li>
<li>$a^1=a$ 로 생각해요. (지수 $1$ 은 쓰지 않아요.)</li>
<li>$2^3$ 은 $2\times3$ 이 아니에요! $2\times2\times2$ 예요. ($2\times3=6$ 이지만 $2^3=8$)</li>
</ul>
<p>서로 다른 수가 섞이면 같은 것끼리 묶어서 써요: $2\times2\times3\times3\times3=2^2\times3^3$.</p>
<p>분수의 거듭제곱은 분자, 분모에 각각 지수를 붙여요: $\left(\dfrac{2}{3}\right)^3=\dfrac{2\times2\times2}{3\times3\times3}=\dfrac{8}{27}$.</p>
</div>

<div class="ex"><strong class="label">예시 1 (소수와 합성수 구별)</strong>
<p class="exq">$51,\ 53,\ 57,\ 91,\ 97$ 중 소수를 모두 고르시오.</p>
<div class="exa">
<p>작은 소수 $2,3,5,7$ 로 차례로 나눠 봐요.</p>
<p>$51$: $5+1=6$ 이라 $3$ 으로 나누어떨어져요. $51=3\times17$ 이므로 합성수.</p>
<p>$53$: $2,3,5,7$ 로 모두 나누어떨어지지 않아요. ($53=7\times7+4$) 소수.</p>
<p>$57$: $5+7=12$ 라 $3$ 의 배수예요. $57=3\times19$ 이므로 합성수.</p>
<p>$91$: $7\times13=91$ 이므로 합성수. (소수처럼 보이지만 아니에요!)</p>
<p>$97$: $2,3,5,7$ 로 모두 나누어떨어지지 않아요. 소수.</p>
<p><strong>답: $53,\ 97$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (범위 안의 소수 세기)</strong>
<p class="exq">$20$ 이상 $50$ 이하의 자연수 중 소수는 모두 몇 개인가요?</p>
<div class="exa">
<p>$20$ 부터 $50$ 까지 소수를 차례로 찾아요.</p>
<p>$23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47$</p>
<p>세어 보면 $7$ 개예요. (짝수는 모두 제외, $5$ 로 끝나는 수도 제외하면 후보가 적어요.)</p>
<p><strong>답: $7$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (거듭제곱으로 나타내기와 값 구하기)</strong>
<p class="exq">(1) $2\times2\times5\times5\times5$ 를 거듭제곱으로 나타내시오. (2) $2^3\times3^2$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) $2$ 가 $2$ 번, $5$ 가 $3$ 번 곱해졌으니 $2^2\times5^3$.</p>
<p>(2) $2^3=2\times2\times2=8$, $3^2=3\times3=9$ 이므로 $8\times9=72$.</p>
<p><strong>답: (1) $2^2\times5^3$ (2) $72$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (두 소수의 합)</strong>
<p class="exq">두 소수 $a,\ b$ 의 합이 $21$ 일 때, $a\times b$ 의 값을 구하시오.</p>
<div class="exa">
<p>두 수의 합이 <strong>홀수</strong>이므로 (짝수) + (홀수) 여야 해요. 홀수 + 홀수 = 짝수니까요.</p>
<p>소수 중 짝수는 $2$ 뿐이므로 한 수는 $2$, 다른 수는 $21-2=19$ 이고 $19$ 는 소수예요. ✔</p>
<p>$a\times b=2\times19=38$</p>
<p><strong>답: $38$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (거듭제곱의 일의 자리 숫자)</strong>
<p class="exq">$3^{37}$ 의 일의 자리 숫자를 구하시오.</p>
<div class="exa">
<p>$3$ 을 거듭제곱해 일의 자리만 적어 봐요.</p>
<p>$3^1=3,\ 3^2=9,\ 3^3=27\to7,\ 3^4=81\to1,\ 3^5=243\to3,\ \cdots$</p>
<p>일의 자리는 $3,\ 9,\ 7,\ 1$ 이 <strong>$4$ 개 주기</strong>로 반복돼요.</p>
<p>$37=4\times9+1$ 이므로 지수를 $4$ 로 나눈 나머지는 $1$ → 주기의 첫 번째인 $3$.</p>
<p><strong>답: $3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (자릿수 구하기)</strong>
<p class="exq">$2^5\times5^7$ 은 몇 자리 자연수인가요?</p>
<div class="exa">
<p>$2\times5=10$ 을 이용해요. $2^5\times5^7=2^5\times5^5\times5^2=(2\times5)^5\times5^2=10^5\times25$.</p>
<p>$25\times10^5=2500000$ 이고, 숫자를 세면 $7$ 자리예요.</p>
<p><strong>답: $7$ 자리</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$1$ 을 소수라고 생각하는 실수. $1$ 은 소수도 합성수도 아니에요.</li>
<li>$2$ 를 소수가 아니라고 생각하거나, 소수는 모두 홀수라고 생각하는 실수. $2$ 는 유일한 짝수 소수예요.</li>
<li>$2^3=2\times3=6$ 으로 계산하는 실수. 밑을 지수만큼 <strong>거듭 곱하는</strong> 거예요. $2^3=8$.</li>
<li>$91,\ 51,\ 57,\ 87$ 같은 "소수처럼 보이는 합성수"를 소수로 착각하는 실수. $3$ 의 배수 판별(각 자리 숫자의 합이 $3$ 의 배수)과 $7$ 로 나눠 보기를 꼭 해 보세요.</li>
<li>$(-2)^2$ 와 $-2^2$ 는 달라요. (중1 정수 단원에서 다시 배워요.)</li>
</ul>
</div>`,
        tip: r`
<p><strong>소수 빨리 판별하기</strong></p>
<ul>
<li>끝자리가 $0,2,4,5,6,8$ 이면 ($2$ 와 $5$ 자신은 제외) 소수가 아니에요.</li>
<li>각 자리 숫자의 합이 $3$ 의 배수이면 $3$ 의 배수 → 합성수. ($51\to5+1=6$)</li>
<li>두 자리 수는 $2,3,5,7$ 네 개로만 나눠 보면 충분해요. (두 자리 합성수는 반드시 이 넷 중 하나로 나누어떨어져요. $11^2=121$ 부터 세 자리예요.)</li>
<li>$7\times7=49,\ 7\times11=77,\ 7\times13=91$ 은 외워 두면 편해요.</li>
</ul>
<p><strong>거듭제곱 일의 자리 주기</strong></p>
<div class="formula">$$\begin{array}{c|c}\text{일의 자리가 같은 수의 거듭제곱}&\text{일의 자리 반복}\\\hline 2&2,4,8,6\ (4\text{개씩})\\ 3&3,9,7,1\ (4\text{개씩})\\ 7&7,9,3,1\ (4\text{개씩})\\ 4,\,9&4,6\ /\ 9,1\ (2\text{개씩})\\ 0,1,5,6&\text{항상 같음}\end{array}$$</div>
<p>지수를 주기(4 또는 2)로 나눈 <strong>나머지</strong>만 보세요. 나머지가 $0$ 이면 주기의 마지막 값이에요.</p>
<p><strong>$2^a\times5^b$ 의 자릿수</strong>: $2$ 와 $5$ 를 짝지어 $10$ 으로 만들고 남은 것을 곱한 뒤 $0$ 의 개수를 더해요.</p>`
      },

      /* ───────── 1. 소인수분해 ───────── */
      {
        title: '소인수분해',
        body: r`
<p class="lead-line">합성수를 소수만의 곱으로 쪼개는 것이 소인수분해예요. 이걸 알면 약수를 한 번에 구하고 약수의 개수도 계산할 수 있어요.</p>

<div class="def"><strong class="label">인수 · 소인수 · 소인수분해</strong>
<ul>
<li><strong>인수</strong>: 어떤 수를 곱으로 나타낼 때 곱해진 각각의 수. ($12=3\times4$ 에서 $3,4$) 자연수일 때 인수는 약수와 같아요.</li>
<li><strong>소인수</strong>: 인수 중 소수인 것. ($12$ 의 소인수는 $2,3$)</li>
<li><strong>소인수분해</strong>: 자연수를 소인수만의 곱으로 나타내는 것.</li>
</ul>
<div class="formula">$$12=2\times2\times3=2^2\times3$$</div>
<p>소인수분해한 결과는 <strong>순서만 달라질 뿐 항상 똑같아요</strong>. (그래서 "소인수분해의 유일성"이라 해요.) 소인수는 작은 수부터 쓰고, 같은 소인수는 거듭제곱으로 묶어요.</p>
</div>

<div class="def"><strong class="label">소인수분해하는 두 가지 방법</strong>
<p><strong>① 가지치기(인수 나무)</strong>: 합성수를 두 수의 곱으로 쪼개고, 소수가 나올 때까지 계속 쪼개요.</p>
<svg viewBox="0 0 280 170" width="280" height="170" style="max-width:100%" fill="none" stroke="currentColor" stroke-width="1.6" font-family="sans-serif" font-size="15" text-anchor="middle">
<line x1="140" y1="22" x2="70" y2="62"/><line x1="140" y1="22" x2="210" y2="62"/>
<line x1="210" y1="80" x2="170" y2="118"/><line x1="210" y1="80" x2="250" y2="118"/>
<line x1="250" y1="136" x2="225" y2="165"/><line x1="250" y1="136" x2="275" y2="165"/>
<g fill="currentColor" stroke="none"><text x="140" y="18">60</text><text x="62" y="75">2</text><text x="210" y="76">30</text><text x="165" y="132">2</text><text x="250" y="132">15</text><text x="222" y="165">3</text><text x="275" y="165">5</text></g>
</svg>
<p>$60=2\times30=2\times2\times15=2\times2\times3\times5=2^2\times3\times5$</p>
<p><strong>② 나눗셈 사다리</strong>: 소수로 나누어떨어지는 동안 나누고, 몫이 $1$ 이 될 때까지 계속해요. 나눈 소수들을 곱하면 돼요.</p>
<p>$60\div2=30,\ 30\div2=15,\ 15\div3=5,\ 5\div5=1$ → $60=2\times2\times3\times5=2^2\times3\times5$</p>
</div>

<div class="def"><strong class="label">약수 구하기와 약수의 개수</strong>
<p>$N=a^p\times b^q$ 처럼 소인수분해되면 $N$ 의 약수는 "$a$ 의 거듭제곱 하나 × $b$ 의 거듭제곱 하나"의 꼴이에요.</p>
<div class="formula">$$N=a^{p}\times b^{q}\ \Longrightarrow\ \text{약수의 개수}=(p+1)\times(q+1)$$
$$N=a^{p}\times b^{q}\times c^{s}\ \Longrightarrow\ (p+1)(q+1)(s+1)\text{ 개}$$</div>
<p>예) $36=2^2\times3^2$ 의 약수는 $(2^0,2^1,2^2)$ 중 하나와 $(3^0,3^1,3^2)$ 중 하나를 곱한 것이에요.</p>
<table>
<tr><th>×</th><th>$3^0=1$</th><th>$3^1$</th><th>$3^2$</th></tr>
<tr><th>$2^0=1$</th><td>1</td><td>3</td><td>9</td></tr>
<tr><th>$2^1$</th><td>2</td><td>6</td><td>18</td></tr>
<tr><th>$2^2$</th><td>4</td><td>12</td><td>36</td></tr>
</table>
<p>$36$ 의 약수: $1,2,3,4,6,9,12,18,36$ → $(2+1)\times(2+1)=9$ 개.</p>
</div>

<div class="why"><strong class="label">왜 (지수 + 1)을 곱할까?</strong>
<p>$2$ 는 "$0$ 번, $1$ 번, $2$ 번"을 곱해 넣을 수 있어서 선택지가 $2+1=3$ 가지, $3$ 도 같은 방식으로 $3$ 가지예요. 옷(상의 3종류) × 바지(3종류)처럼 두 선택을 동시에 하면 $3\times3=9$ 가지 조합이 나와요. <strong>$0$ 번 곱하는 경우($=1$)도 선택지</strong>라서 지수에 $1$ 을 더해요.</p>
</div>

<div class="def"><strong class="label">약수의 개수와 관련된 성질</strong>
<ul>
<li><strong>제곱수</strong>(어떤 자연수의 제곱)는 소인수분해했을 때 <strong>모든 지수가 짝수</strong>예요. ($36=2^2\times3^2$) 이때 $(\text{짝수}+1)$ 은 모두 홀수라서 <strong>약수의 개수가 홀수</strong>예요. 거꾸로 약수의 개수가 홀수이면 제곱수예요.</li>
<li>어떤 수에 곱하거나 나눠서 제곱수를 만들려면, 지수가 <strong>홀수인 소인수</strong>만 짝수로 맞춰 주면 돼요.</li>
<li>약수 중 <strong>홀수</strong>는 $2$ 를 뺀 나머지 부분의 약수들이에요. 짝수 약수 $=$ 전체 $-$ 홀수 약수.</li>
<li>약수 중 $3$ 의 배수의 개수는 $3$ 을 하나 빼고 남은 수의 약수 개수와 같아요. ($3\times(\cdots)$ 꼴이니까)</li>
<li>약수가 $k$ 개인 가장 작은 수는 $(\text{지수}+1)$ 들의 곱이 $k$ 가 되게 하고, 작은 소수에 큰 지수를 주면 돼요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (소인수분해와 소인수)</strong>
<p class="exq">$360$ 을 소인수분해하고 소인수를 모두 구하시오.</p>
<div class="exa">
<p>나눗셈 사다리로 나눠요. $360\div2=180,\ 180\div2=90,\ 90\div2=45,\ 45\div3=15,\ 15\div3=5,\ 5\div5=1$.</p>
<p>$360=2\times2\times2\times3\times3\times5=2^3\times3^2\times5$</p>
<p>소인수는 소인수분해에 나오는 서로 다른 소수예요.</p>
<p><strong>답: $360=2^3\times3^2\times5$, 소인수는 $2,\ 3,\ 5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (약수의 개수와 약수 구하기)</strong>
<p class="exq">(1) $360$ 의 약수의 개수를 구하시오. (2) $36$ 의 약수를 모두 구하시오.</p>
<div class="exa">
<p>(1) $360=2^3\times3^2\times5^1$ 이므로 $(3+1)(2+1)(1+1)=4\times3\times2=24$ 개.</p>
<p>(2) $36=2^2\times3^2$. 위 표처럼 곱해 보면 $1,2,3,4,6,9,12,18,36$ ($9$ 개, $(2+1)(2+1)=9$ 와 일치).</p>
<p><strong>답: (1) $24$ 개 (2) $1,2,3,4,6,9,12,18,36$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (곱해서 제곱수 만들기)</strong>
<p class="exq">$72$ 에 가능한 한 작은 자연수 $x$ 를 곱하여 어떤 자연수의 제곱이 되게 하려고 해요. $x$ 를 구하시오.</p>
<div class="exa">
<p>$72=2^3\times3^2$ 이에요. 제곱수가 되려면 모든 지수가 짝수여야 해요.</p>
<p>$3^2$ 은 이미 짝수, $2^3$ 은 홀수라서 $2$ 를 하나 더 곱해야 해요. 그래서 $x=2$.</p>
<p>확인: $72\times2=144=12^2$ ✔</p>
<p><strong>답: $x=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (나누어서 제곱수 만들기)</strong>
<p class="exq">$54$ 를 가능한 한 작은 자연수로 나누어 어떤 자연수의 제곱이 되게 하려고 해요. 나누는 수를 구하시오.</p>
<div class="exa">
<p>$54=2\times3^3$. 지수가 홀수인 소인수는 $2$ ($1$ 제곱)와 $3$ ($3$ 제곱)예요.</p>
<p>$2$ 와 $3$ 을 한 번씩 나누면 $2^0\times3^2=9$ 로 모든 지수가 짝수가 돼요. 나누는 수는 $2\times3=6$.</p>
<p>확인: $54\div6=9=3^2$ ✔</p>
<p><strong>답: $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (약수 중 짝수 · 3의 배수 개수)</strong>
<p class="exq">$60$ 의 약수 중 (1) 짝수 (2) $3$ 의 배수는 각각 몇 개인가요?</p>
<div class="exa">
<p>$60=2^2\times3\times5$, 약수는 전체 $(2+1)(1+1)(1+1)=12$ 개.</p>
<p>(1) 홀수 약수는 $2$ 를 쓰지 않은 약수, 즉 $3\times5=15$ 의 약수 $1,3,5,15$ → $4$ 개. 짝수 약수는 $12-4=8$ 개.</p>
<p>(2) $3$ 의 배수인 약수는 $3\times(20\text{의 약수})$ 꼴이에요. $20=2^2\times5$ 의 약수는 $(2+1)(1+1)=6$ 개이므로 $6$ 개. ($3,6,12,15,30,60$)</p>
<p><strong>답: (1) $8$ 개 (2) $6$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (약수의 개수로 지수 구하기)</strong>
<p class="exq">$2^x\times3$ 의 약수의 개수가 $8$ 개일 때, 자연수 $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>약수의 개수는 $(x+1)\times(1+1)=2(x+1)$ 이에요.</p>
<p>$2(x+1)=8$ 이므로 $x+1=4$, $x=3$.</p>
<p>확인: $2^3\times3=24$ 의 약수는 $1,2,3,4,6,8,12,24$ 로 $8$ 개 ✔</p>
<p><strong>답: $3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (약수가 홀수 개인 수)</strong>
<p class="exq">$1$ 이상 $50$ 이하의 자연수 중 약수의 개수가 홀수인 수는 모두 몇 개인가요?</p>
<div class="exa">
<p>약수의 개수가 홀수인 수는 <strong>제곱수</strong>예요.</p>
<p>$50$ 이하의 제곱수: $1,4,9,16,25,36,49$ ($1^2$ 부터 $7^2$ 까지)</p>
<p><strong>답: $7$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (약수가 k개인 가장 작은 수)</strong>
<p class="exq">약수가 $6$ 개인 자연수 중 가장 작은 수를 구하시오.</p>
<div class="exa">
<p>$6=6\times1=3\times2$ 로 나눠 생각해요.</p>
<p>$6=5+1$ → $p^5$ 꼴, 가장 작은 것은 $2^5=32$.</p>
<p>$6=(2+1)(1+1)$ → $p^2\times q$ 꼴, 작은 소수에 큰 지수를 주면 $2^2\times3=12$.</p>
<p>$12\lt32$ 이므로 $12$. (약수: $1,2,3,4,6,12$ ✔)</p>
<p><strong>답: $12$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$12=3\times4$ 에서 멈추기. $4$ 는 소수가 아니라서 $12=2^2\times3$ 까지 계속 쪼개야 해요.</li>
<li>약수의 개수를 $(p)(q)$ 로 계산하기. 반드시 <strong>지수 $+1$</strong> 을 곱해요. ($2^3\times3^2\to4\times3=12$)</li>
<li>소인수와 약수 혼동하기. $12$ 의 약수는 $6$ 개, 소인수는 $2,3$ 두 개뿐이에요.</li>
<li>지수 $1$ 인 소인수의 $+1$ 을 빠뜨리기. $2^2\times3$ 의 약수의 개수는 $3\times2=6$ 이에요. ($3\times1$ 이 아니에요.)</li>
<li>제곱수 만들 때 "곱해야 할 수"와 "나눠야 할 수"를 헷갈리기. 곱하면 지수가 <strong>늘어서</strong> 짝수가 되고, 나누면 지수가 <strong>줄어서</strong> 짝수가 돼요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>소인수분해 빨리 하기</strong></p>
<ul>
<li>끝자리가 $0$ 이면 $10=2\times5$ 를 먼저 빼요. ($360=36\times10$)</li>
<li>$2$ 로 나누어떨어지는 동안 계속 $2$ 로, 그다음 $3$ 으로, $5$ 로, $7$ 로 순서대로 시도해요.</li>
<li>외워 두면 좋은 수: $24=2^3\times3,\ 36=2^2\times3^2,\ 48=2^4\times3,\ 60=2^2\times3\times5,\ 72=2^3\times3^2,\ 100=2^2\times5^2$</li>
</ul>
<p><strong>약수의 개수는 "지수에 1 더해 곱하기"</strong>. 약수를 하나하나 쓰는 것보다 훨씬 빨라요. 확인만 하고 싶을 때만 직접 구해 보세요.</p>
<p><strong>제곱수 만들기</strong>: 소인수분해 → 지수가 홀수인 소인수만 골라 곱하거나 나누기. 곱할 수와 나눌 수는 <strong>같아요</strong>. ($72$ 는 $2$, $54$ 는 $6$)</p>`
      },

      /* ───────── 2. 최대공약수와 최소공배수 ───────── */
      {
        title: '최대공약수와 최소공배수',
        body: r`
<p class="lead-line">두 수의 공통 약수 중 가장 큰 수가 최대공약수, 공통 배수 중 가장 작은 수가 최소공배수예요. 소인수분해하면 둘 다 한 번에 구할 수 있어요.</p>

<div class="def"><strong class="label">공약수 · 최대공약수</strong>
<ul>
<li><strong>공약수</strong>: 두 개 이상의 자연수에 공통인 약수.</li>
<li><strong>최대공약수</strong> (GCD): 공약수 중 가장 큰 수.</li>
<li>공약수는 모두 <strong>최대공약수의 약수</strong>예요.</li>
</ul>
<p>$24$ 의 약수: $1,2,3,4,6,8,12,24$, $36$ 의 약수: $1,2,3,4,6,9,12,18,36$</p>
<p>공약수: $1,2,3,4,6,12$ → 최대공약수는 $12$. 공약수 $1,2,3,4,6,12$ 는 모두 $12$ 의 약수예요.</p>
</div>

<div class="def"><strong class="label">공배수 · 최소공배수</strong>
<ul>
<li><strong>공배수</strong>: 두 개 이상의 자연수에 공통인 배수.</li>
<li><strong>최소공배수</strong> (LCM): 공배수 중 가장 작은 수.</li>
<li>공배수는 모두 <strong>최소공배수의 배수</strong>예요. 공배수는 끝없이 많아요.</li>
</ul>
<p>$4$ 의 배수: $4,8,12,16,20,24,\cdots$, $6$ 의 배수: $6,12,18,24,\cdots$ → 공배수 $12,24,36,\cdots$, 최소공배수는 $12$.</p>
</div>

<div class="def"><strong class="label">서로소</strong>
<p>최대공약수가 $1$ 인 두 자연수를 <strong>서로소</strong>라 해요. (공약수가 $1$ 뿐이라는 뜻)</p>
<ul>
<li>$8$ 과 $15$: 공약수가 $1$ 뿐 → 서로소. (둘 다 소수가 아니어도 돼요!)</li>
<li>서로 다른 두 소수는 항상 서로소. 연속한 두 자연수도 항상 서로소.</li>
<li>$1$ 은 모든 자연수와 서로소.</li>
</ul>
</div>

<div class="def"><strong class="label">소인수분해로 구하기</strong>
<div class="formula">$$\text{최대공약수}=\text{공통인 소인수의 \textbf{작은} 지수만 곱}$$
$$\text{최소공배수}=\text{모든 소인수를 \textbf{큰} 지수로 곱}$$</div>
<p>예) $A=2^3\times3^2\times5,\ B=2^2\times3^3$</p>
<table>
<tr><th></th><th>$2$</th><th>$3$</th><th>$5$</th></tr>
<tr><th>$A$</th><td>$2^3$</td><td>$3^2$</td><td>$5^1$</td></tr>
<tr><th>$B$</th><td>$2^2$</td><td>$3^3$</td><td>(없음 $=5^0$)</td></tr>
<tr><th>최대공약수 (작은 지수)</th><td>$2^2$</td><td>$3^2$</td><td>$5^0$</td></tr>
<tr><th>최소공배수 (큰 지수)</th><td>$2^3$</td><td>$3^3$</td><td>$5^1$</td></tr>
</table>
<p>최대공약수 $=2^2\times3^2=36$, 최소공배수 $=2^3\times3^3\times5=1080$</p>
<p>세 수도 같은 방법이에요. 공통인 소인수를 <strong>세 수 모두</strong> 가지고 있어야 최대공약수에 들어가요.</p>
</div>

<div class="def"><strong class="label">나눗셈 방법 (공약수로 나누기)</strong>
<p>두 수를 공약수로 계속 나누고, 더 이상 공약수가 없을 때까지 해요. 나눈 수를 곱하면 <strong>최대공약수</strong>, 나눈 수와 마지막 몫을 모두 곱하면 <strong>최소공배수</strong>예요.</p>
<p>$24,\ 36$ → $2$ 로 나누면 $12,\ 18$ → $2$ 로 나누면 $6,\ 9$ → $3$ 으로 나누면 $2,\ 3$ (서로소, 끝).</p>
<p>최대공약수 $=2\times2\times3=12$, 최소공배수 $=2\times2\times3\times2\times3=72$.</p>
</div>

<div class="def"><strong class="label">최대공약수와 최소공배수의 관계</strong>
<p>두 자연수 $A,\ B$ 의 최대공약수를 $G$ 라 하면 $A=G\times a,\ B=G\times b$ ($a,\ b$ 는 서로소)로 쓸 수 있고, 최소공배수는 $L=G\times a\times b$ 예요.</p>
<div class="formula">$$A\times B=G\times L$$</div>
<p>예) $24\times36=864$, $12\times72=864$ ✔. 두 수의 곱과 (최대공약수)×(최소공배수)는 같아요.</p>
</div>

<div class="why"><strong class="label">왜 A×B = G×L 일까?</strong>
<p>$A\times B=(Ga)\times(Gb)=G\times(Gab)=G\times L$ 이에요. 곱 $A\times B$ 에서 공통으로 겹쳐서 곱해진 부분이 $G$ 한 번이라서, 겹침을 한 번 빼 주면 최소공배수가 돼요.</p>
</div>

<div class="def"><strong class="label">공배수·공약수의 개수 세기</strong>
<ul>
<li>두 수의 공배수 중 $N$ 이하인 수의 개수 $=N\div L$ 의 <strong>몫</strong>. (최소공배수 $L$ 의 배수를 세는 거예요.)</li>
<li>두 수의 공약수의 개수 $=$ 최대공약수의 약수의 개수.</li>
<li>두 자리 공배수의 개수는 $99$ 이하 개수에서 $9$ 이하 개수를 빼요.</li>
<li>$N$ 이하 자연수 중 $M$ 과 서로소인 수는 $M$ 의 소인수의 배수가 <strong>아닌</strong> 수예요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (소인수분해로 구하기)</strong>
<p class="exq">$2^3\times3^2\times5$ 와 $2^2\times3^3$ 의 최대공약수와 최소공배수를 구하시오.</p>
<div class="exa">
<p>소인수 $2$: 지수 $3$, $2$ → 최대공약수엔 $2^2$, 최소공배수엔 $2^3$.</p>
<p>소인수 $3$: 지수 $2$, $3$ → $3^2$, $3^3$.</p>
<p>소인수 $5$: 한 수에만 있어요. 최대공약수엔 넣지 않고, 최소공배수엔 $5$ 를 넣어요.</p>
<p>최대공약수 $=2^2\times3^2=36$, 최소공배수 $=2^3\times3^3\times5=1080$</p>
<p><strong>답: 최대공약수 $2^2\times3^2$ $(=36)$, 최소공배수 $2^3\times3^3\times5$ $(=1080)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (두 수·세 수)</strong>
<p class="exq">(1) $24$ 와 $36$ 의 최대공약수와 최소공배수 (2) $12,\ 18,\ 30$ 의 최대공약수와 최소공배수를 구하시오.</p>
<div class="exa">
<p>(1) $24=2^3\times3$, $36=2^2\times3^2$. 최대공약수 $2^2\times3=12$, 최소공배수 $2^3\times3^2=72$.</p>
<p>(2) $12=2^2\times3$, $18=2\times3^2$, $30=2\times3\times5$.</p>
<p>세 수에 모두 있는 소인수는 $2,3$. 작은 지수: $2^1,\ 3^1$ → 최대공약수 $6$.</p>
<p>모든 소인수의 큰 지수: $2^2,\ 3^2,\ 5^1$ → 최소공배수 $4\times9\times5=180$.</p>
<p><strong>답: (1) $12,\ 72$ (2) $6,\ 180$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (공약수와 공배수 나열)</strong>
<p class="exq">$12$ 와 $18$ 의 공약수를 모두 구하고, 공배수 중 가장 작은 세 개를 구하시오.</p>
<div class="exa">
<p>$12=2^2\times3$, $18=2\times3^2$ → 최대공약수 $2\times3=6$. 공약수는 $6$ 의 약수예요: $1,2,3,6$.</p>
<p>최소공배수 $2^2\times3^2=36$. 공배수는 $36$ 의 배수예요: $36,\ 72,\ 108$.</p>
<p><strong>답: 공약수 $1,2,3,6$ / 공배수 $36,72,108$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (서로소 판별)</strong>
<p class="exq">다음 중 두 수가 서로소인 것은? (가) $8,\ 15$ (나) $21,\ 35$ (다) $14,\ 25$ (라) $18,\ 27$</p>
<div class="exa">
<p>(가) $8=2^3,\ 15=3\times5$ → 공통 소인수 없음 → 최대공약수 $1$. 서로소 ✔</p>
<p>(나) $21=3\times7,\ 35=5\times7$ → 최대공약수 $7$. 서로소 아님.</p>
<p>(다) $14=2\times7,\ 25=5^2$ → 최대공약수 $1$. 서로소 ✔</p>
<p>(라) $18=2\times3^2,\ 27=3^3$ → 최대공약수 $9$. 서로소 아님.</p>
<p><strong>답: (가), (다)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (곱의 관계 이용)</strong>
<p class="exq">두 자연수의 최대공약수가 $6$, 최소공배수가 $72$ 이고 한 수가 $18$ 일 때, 다른 수를 구하시오.</p>
<div class="exa">
<p>$A\times B=G\times L$ 이므로 $18\times B=6\times72=432$.</p>
<p>$B=432\div18=24$.</p>
<p>확인: $18=2\times3^2,\ 24=2^3\times3$ → 최대공약수 $2\times3=6$ ✔, 최소공배수 $2^3\times3^2=72$ ✔</p>
<p><strong>답: $24$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (지수 미지수)</strong>
<p class="exq">$A=2^x\times3^2$, $B=2^3\times3^y$ 의 최대공약수가 $2^2\times3$ 일 때, 자연수 $x,\ y$ 를 구하시오.</p>
<div class="exa">
<p>소인수 $2$ 의 지수: $x$ 와 $3$ 중 작은 것이 $2$ 이고 $3$ 은 $2$ 가 아니므로 $x=2$.</p>
<p>소인수 $3$ 의 지수: $2$ 와 $y$ 중 작은 것이 $1$ → $2$ 는 $1$ 이 아니므로 $y=1$.</p>
<p>확인: $A=2^2\times3^2,\ B=2^3\times3$ → 최대공약수 $2^2\times3$ ✔</p>
<p><strong>답: $x=2,\ y=1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (공배수의 개수 세기)</strong>
<p class="exq">$6$ 과 $8$ 의 공배수 중 (1) $100$ 이하인 수는 몇 개인가요? (2) 두 자리 자연수는 몇 개인가요?</p>
<div class="exa">
<p>$6=2\times3,\ 8=2^3$ → 최소공배수 $2^3\times3=24$. 공배수는 $24$ 의 배수예요.</p>
<p>(1) $100\div24=4\cdots4$ → 몫이 $4$. ($24,48,72,96$)</p>
<p>(2) 두 자리 수는 $10$ 이상 $99$ 이하. $99\div24=4\cdots3$ 이라 $4$ 개, $9$ 이하는 $0$ 개. ($24,48,72,96$)</p>
<p><strong>답: (1) $4$ 개 (2) $4$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (서로소인 수의 개수)</strong>
<p class="exq">$1$ 이상 $30$ 이하의 자연수 중 $30$ 과 서로소인 수는 모두 몇 개인가요?</p>
<div class="exa">
<p>$30=2\times3\times5$. $30$ 과 서로소이려면 $2,3,5$ 의 배수가 아니어야 해요.</p>
<p>조건에 맞는 수를 차례로 찾으면 $1,7,11,13,17,19,23,29$.</p>
<p><strong>답: $8$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>최대공약수는 <strong>작은</strong> 지수, 최소공배수는 <strong>큰</strong> 지수를 쓰는데 반대로 쓰는 실수.</li>
<li>한쪽에만 있는 소인수를 최대공약수에 넣는 실수. 최대공약수에는 <strong>공통인</strong> 소인수만 들어가요. (최소공배수에는 한쪽에만 있어도 넣어요.)</li>
<li>서로소를 "소수끼리"로 오해하는 실수. $8$ 과 $15$ 처럼 합성수끼리도 서로소가 될 수 있어요.</li>
<li>세 수의 최대공약수를 구할 때 두 수에만 공통인 소인수를 넣는 실수. 세 수 <strong>모두</strong>에 있어야 해요.</li>
<li>공배수 개수를 셀 때 "$N\div L$ 의 몫"이 아니라 나머지를 쓰는 실수.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"작은 지수는 최대공약수, 큰 지수는 최소공배수"</strong>로 외우세요. 최대공약수는 "공통"이라 가진 것 중 모자란 쪽에 맞추고, 최소공배수는 "모두 포함"이라 많은 쪽에 맞춰요.</p>
<p>두 수의 최대공약수를 빨리 구하고 싶으면 <strong>유클리드 호제법</strong>도 좋아요. 큰 수를 작은 수로 나눈 나머지로 바꿔 가며 $0$ 이 될 때까지 해요. ($36,24\to24,12\to12,0$ → 답 $12$)</p>
<p>최소공배수는 <strong>(두 수의 곱) $\div$ (최대공약수)</strong> 로도 구할 수 있어요. $24\times36\div12=72$.</p>
<p>$30$ 이하에서 $M$ 과 서로소인 수를 셀 땐 "$M$ 의 소인수의 배수를 지우고 남은 수"를 세면 쉬워요.</p>`
      },

      /* ───────── 3. 최대공약수·최소공배수의 활용 ───────── */
      {
        title: '최대공약수·최소공배수의 활용',
        body: r`
<p class="lead-line">문장제는 "무엇을 구하는가"를 읽고 최대공약수인지 최소공배수인지 정하면 반이 끝나요.</p>

<div class="def"><strong class="label">어느 것을 써야 할까? (키워드)</strong>
<table>
<tr><th>최대공약수 (나누기)</th><th>최소공배수 (모이기)</th></tr>
<tr><td>똑같이 나누어 준다, <strong>가능한 한 많이</strong> / <strong>가장 큰</strong> 정사각형·정육면체</td><td><strong>동시에</strong> 출발/시작, <strong>다시</strong> 만나는 / 같은 곳에 모이는 때</td></tr>
<tr><td>간격을 같게 나무를 심되 <strong>가장 적게</strong></td><td>톱니바퀴가 처음 맞물린 자리에서 <strong>다시</strong> 같은 톱니와 맞물릴 때</td></tr>
<tr><td>(나누어떨어지는) 가장 큰 수, 약수</td><td><strong>가장 작은</strong> 수 중에서 나누어떨어지는 수, 배수</td></tr>
</table>
<p>외우는 법: 쪼개는 문제는 약수 → 최대공약수, 반복되는 문제는 배수 → 최소공배수.</p>
</div>

<div class="def"><strong class="label">대표 유형 정리</strong>
<ul>
<li><strong>똑같이 나누어 주기</strong>: 연필 $a$ 자루, 지우개 $b$ 개를 되도록 많은 학생에게 똑같이 → 학생 수 $=$ $a,\ b$ 의 최대공약수. 한 사람이 받는 몫은 각각 $a\div G,\ b\div G$.</li>
<li><strong>정사각형 타일</strong>: 가로 $a$, 세로 $b$ 의 직사각형을 크기가 같은 정사각형으로 채울 때 한 변의 길이 $=$ 최대공약수. 필요한 타일 수 $=\dfrac{a}{G}\times\dfrac{b}{G}$.</li>
<li><strong>직육면체를 정육면체로</strong>: 가로·세로·높이의 최대공약수 $G$ 가 정육면체 한 모서리의 최대 길이. 개수 $=\dfrac{a}{G}\times\dfrac{b}{G}\times\dfrac{c}{G}$.</li>
<li><strong>나무 심기</strong>: 둘레 $2(a+b)$ 에 일정한 간격으로 심되 가장 적게 → 간격 $=$ 최대공약수, 나무 수 $=$ 둘레 $\div$ 간격.</li>
<li><strong>동시에 출발·다시 만나기</strong>: 걸리는 시간 $=$ 주기들의 최소공배수.</li>
<li><strong>톱니바퀴</strong>: 처음 맞물린 두 톱니가 다시 맞물릴 때까지 돌아간 톱니 수 $=$ 최소공배수. A 의 회전수 $=L\div(\text{A의 톱니 수})$.</li>
<li><strong>나머지가 같은 수</strong>: $a,\ b$ 로 나누어 나머지가 모두 $r$ → $L\times k+r$ ($L$ 은 $a,b$ 의 최소공배수). 가장 작은 수는 $L+r$.</li>
<li><strong>부족한 수가 같을 때</strong>: 어떤 수에 $k$ 를 더하면 $a,\ b$ 로 나누어떨어짐 → 어떤 수 $+k$ 가 공배수이므로, 가장 작은 수는 $L-k$.</li>
<li><strong>분수에 곱해서 자연수 만들기</strong>: 기약분수 $\dfrac{p}{q},\ \dfrac{s}{t}$ 에 곱해 자연수가 되려면 곱하는 수가 분모 $q,\ t$ 의 공배수여야 해요. 가장 작은 수는 $q,\ t$ 의 최소공배수. (분자와 분모가 서로소라서 분자는 상관없어요.)</li>
</ul>
</div>

<div class="why"><strong class="label">왜 L×k + r 일까?</strong>
<p>$a,\ b$ 로 나누어 나머지가 $r$ 이라면, 그 수에서 $r$ 을 뺀 수는 $a,\ b$ 로 나누어떨어져요. 즉 공배수 $L\times k$ 가 돼요. 그래서 처음 수는 (공배수) $+r$ 이에요. 가장 작은 수는 $k=1$ 일 때 $L+r$ (단, 나머지 $r$ 은 $a,\ b$ 보다 작아야 하니까 $r\lt a,\ b$ 중 작은 쪽).</p>
</div>

<div class="ex"><strong class="label">예시 1 (정사각형 타일)</strong>
<p class="exq">가로 $24$ cm, 세로 $36$ cm 인 직사각형 모양의 벽을 크기가 같은 정사각형 타일로 빈틈없이 채우려고 해요. 타일의 한 변이 가장 클 때 한 변의 길이와 필요한 타일 수를 구하시오.</p>
<div class="exa">
<p>"가장 큰 정사각형"이라 <strong>최대공약수</strong>예요. $24=2^3\times3,\ 36=2^2\times3^2$ → 최대공약수 $12$.</p>
<p>한 변이 $12$ cm. 가로는 $24\div12=2$ 장, 세로는 $36\div12=3$ 장 → $2\times3=6$ 장.</p>
<p><strong>답: $12$ cm, $6$ 장</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (똑같이 나누어 주기)</strong>
<p class="exq">연필 $48$ 자루와 지우개 $36$ 개를 되도록 많은 학생에게 똑같이 나누어 주려고 해요. 학생 수와 한 학생이 받는 연필·지우개 수를 구하시오.</p>
<div class="exa">
<p>$48=2^4\times3,\ 36=2^2\times3^2$ → 최대공약수 $2^2\times3=12$ → 학생 $12$ 명.</p>
<p>연필은 $48\div12=4$ 자루, 지우개는 $36\div12=3$ 개씩.</p>
<p><strong>답: $12$ 명, 연필 $4$ 자루와 지우개 $3$ 개씩</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (다시 동시에 출발)</strong>
<p class="exq">A 버스는 $12$ 분마다, B 버스는 $18$ 분마다 출발한다. 오전 $6$ 시에 동시에 출발했다면 다음에 동시에 출발하는 시각은?</p>
<div class="exa">
<p>"다시 동시에" → <strong>최소공배수</strong>. $12=2^2\times3,\ 18=2\times3^2$ → 최소공배수 $2^2\times3^2=36$ 분.</p>
<p>오전 $6$ 시 $+36$ 분 $=$ 오전 $6$ 시 $36$ 분.</p>
<p><strong>답: 오전 $6$ 시 $36$ 분</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (톱니바퀴)</strong>
<p class="exq">톱니가 $24$ 개인 A 와 $36$ 개인 B 가 맞물려 돌아가요. 두 톱니바퀴가 처음 맞물린 자리에서 다시 맞물리려면 각각 몇 바퀴 돌아야 하나요?</p>
<div class="exa">
<p>다시 같은 자리에서 맞물리려면 돌아간 톱니 수가 $24,\ 36$ 의 공배수. 가장 작은 경우는 최소공배수 $72$ 개.</p>
<p>A: $72\div24=3$ 바퀴, B: $72\div36=2$ 바퀴.</p>
<p><strong>답: A $3$ 바퀴, B $2$ 바퀴</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (나머지가 같은 수)</strong>
<p class="exq">$4$ 로 나누어도 $6$ 으로 나누어도 나머지가 $3$ 인 가장 작은 자연수를 구하시오.</p>
<div class="exa">
<p>구하는 수에서 $3$ 을 빼면 $4$ 와 $6$ 의 공배수예요. $4,6$ 의 최소공배수는 $12$.</p>
<p>가장 작은 수는 $12+3=15$.</p>
<p>확인: $15\div4=3\cdots3$ ✔, $15\div6=2\cdots3$ ✔ (나머지 $3$ 은 나누는 수 $4,\ 6$ 보다 작아서 가능해요. $3$ 자신은 몫이 $0$ 이라 보통 제외해요.)</p>
<p><strong>답: $15$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (직육면체를 정육면체로)</strong>
<p class="exq">가로, 세로, 높이가 각각 $12$ cm, $18$ cm, $24$ cm 인 직육면체를 가능한 한 큰 정육면체로 빈틈없이 자르려고 해요. 한 모서리의 길이와 정육면체의 개수를 구하시오.</p>
<div class="exa">
<p>$12=2^2\times3,\ 18=2\times3^2,\ 24=2^3\times3$ → 최대공약수 $2\times3=6$.</p>
<p>가로 $12\div6=2$, 세로 $18\div6=3$, 높이 $24\div6=4$ → $2\times3\times4=24$ 개.</p>
<p><strong>답: $6$ cm, $24$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (분수에 곱해서 자연수)</strong>
<p class="exq">$\dfrac{5}{12}$ 와 $\dfrac{7}{18}$ 의 어느 것에 곱해도 자연수가 되는 가장 작은 자연수를 구하시오.</p>
<div class="exa">
<p>$\dfrac{5}{12}\times n$ 이 자연수이려면 $n$ 이 $12$ 의 배수여야 해요. ($5$ 와 $12$ 는 서로소)</p>
<p>$\dfrac{7}{18}\times n$ 이 자연수이려면 $n$ 이 $18$ 의 배수. 그래서 $n$ 은 $12,\ 18$ 의 공배수.</p>
<p>최소공배수 $36$. 확인: $\dfrac{5}{12}\times36=15,\ \dfrac{7}{18}\times36=14$ ✔</p>
<p><strong>답: $36$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (둘레에 나무 심기)</strong>
<p class="exq">가로 $36$ m, 세로 $24$ m 인 직사각형 모양의 땅의 둘레에 일정한 간격으로 나무를 심으려고 해요. 네 모퉁이에 반드시 심고 나무를 가장 적게 심으려면 간격과 나무 수는?</p>
<div class="exa">
<p>가장 적게 심으려면 간격이 가장 커야 하고, 간격은 가로 $36$ 과 세로 $24$ 를 모두 나누어야 해요 → 최대공약수 $12$ m.</p>
<p>둘레 $=2\times(36+24)=120$ m, 나무 수 $=120\div12=10$ 그루.</p>
<p><strong>답: 간격 $12$ m, $10$ 그루</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>최대공약수와 최소공배수를 거꾸로 선택하는 실수. "나누기·쪼개기 → 최대공약수", "동시에 다시 → 최소공배수"를 꼭 구분하세요.</li>
<li>답에 단위를 빠뜨리거나, 개수를 구하는데 길이를 쓰는 실수. 한 변의 길이와 타일의 <strong>개수</strong>는 별개예요.</li>
<li>나머지 문제에서 $L$ 만 답으로 쓰기. 가장 작은 수는 $L+r$ 이에요.</li>
<li>분수 문제에서 분자까지 공배수에 넣기. 기약분수라면 <strong>분모만</strong> 보면 돼요.</li>
<li>둘레 문제에서 변의 길이 합을 한 변씩만 더하는 실수. 둘레는 $2\times(\text{가로}+\text{세로})$.</li>
</ul>
</div>`,
        tip: r`
<p><strong>문제를 읽고 5초 안에 정하기</strong></p>
<ul>
<li>"가장 큰", "가능한 한 많이 / 크게 나누어" → <strong>최대공약수</strong></li>
<li>"다시 동시에", "처음으로 만나는", "가장 작은 몇 배" → <strong>최소공배수</strong></li>
</ul>
<p>정사각형 타일 개수: $(\text{가로}\div G)\times(\text{세로}\div G)$ 로 바로 계산.</p>
<p>시각·날짜는 마지막에 꼭 한 번 더 읽어요. "며칠 후", "몇 시 몇 분" 같은 단위 계산에서 자주 틀려요.</p>
<p>검산은 간단해요. 구한 수로 직접 나눠 나머지가 $0$ 인지, 개수를 곱해서 전체가 나오는지 확인하세요. ($6\times12\times\ldots$)</p>`
      }
    ],
    examples: [
      {
        q: r`$180$ 을 소인수분해하고 약수의 개수를 구하시오.`,
        a: r`<p>$180\div2=90,\ 90\div2=45,\ 45\div3=15,\ 15\div3=5,\ 5\div5=1$</p>
<p>$180=2^2\times3^2\times5$</p>
<p>약수의 개수 $=(2+1)(2+1)(1+1)=3\times3\times2=18$ 개</p>
<p><strong>답: $2^2\times3^2\times5$, $18$ 개</strong></p>`
      },
      {
        q: r`$2^4\times3^2\times5$ 의 약수 중 $3$ 의 배수는 모두 몇 개인가요?`,
        a: r`<p>$3$ 의 배수인 약수는 $3\times(2^4\times3\times5\text{의 약수})$ 꼴이에요.</p>
<p>$2^4\times3\times5$ 의 약수는 $(4+1)(1+1)(1+1)=20$ 개이므로 $20$ 개예요.</p>
<p>다른 방법: 전체 약수 $(4+1)(2+1)(1+1)=30$ 개에서 $3$ 의 배수가 아닌 것, 즉 $2^4\times5$ 의 약수 $(4+1)(1+1)=10$ 개를 빼면 $20$ 개.</p>
<p><strong>답: $20$ 개</strong></p>`
      },
      {
        q: r`$84$ 에 가능한 한 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 한다. 곱할 수와 그때의 제곱수를 구하시오.`,
        a: r`<p>$84=2^2\times3\times7$. 지수가 홀수인 소인수는 $3$ 과 $7$.</p>
<p>곱할 수는 $3\times7=21$, $84\times21=1764=2^2\times3^2\times7^2=42^2$.</p>
<p><strong>답: $21$, $1764\ (=42^2)$</strong></p>`
      },
      {
        q: r`두 자연수 $A,\ B$ 의 최대공약수가 $8$, 최소공배수가 $240$ 이고 $A+B=88$ 일 때, $A,\ B$ 를 구하시오. (단, $A\lt B$)`,
        a: r`<p>$A=8a,\ B=8b$ ($a,\ b$ 는 서로소), 최소공배수 $8ab=240$ → $ab=30$.</p>
<p>$A+B=8(a+b)=88$ 이므로 $a+b=11$. $ab=30$ 이고 $a+b=11$ 인 서로소인 두 수는 $5,\ 6$ 이에요. ($1+30=31,\ 2+15=17,\ 3+10=13$ 은 안 돼요.)</p>
<p>$A=8\times5=40,\ B=8\times6=48$. 확인: 최대공약수 $8$, 최소공배수 $240$, 합 $88$ ✔</p>
<p><strong>답: $A=40,\ B=48$</strong></p>`
      },
      {
        q: r`세 버스가 각각 $6$ 분, $8$ 분, $12$ 분마다 출발한다. 오전 $9$ 시에 세 버스가 동시에 출발했다면, 다음에 세 버스가 동시에 출발하는 시각을 구하시오.`,
        a: r`<p>세 수 $6,\ 8,\ 12$ 의 최소공배수를 구해요. $6=2\times3,\ 8=2^3,\ 12=2^2\times3$ → $2^3\times3=24$.</p>
<p>$24$ 분 후이므로 오전 $9$ 시 $24$ 분.</p>
<p><strong>답: 오전 $9$ 시 $24$ 분</strong></p>`
      },
      {
        q: r`$5$ 로 나누어도 $7$ 로 나누어도 나머지가 $2$ 인 두 자리 자연수를 모두 구하시오.`,
        a: r`<p>$5$ 와 $7$ 은 서로소라서 최소공배수는 $35$.</p>
<p>구하는 수는 $35k+2$ 꼴이에요. $k=1$ 일 때 $37$, $k=2$ 일 때 $72$, $k=3$ 일 때 $107$ (세 자리).</p>
<p>확인: $37=5\times7+2$, $72=5\times14+2=7\times10+2$ ✔</p>
<p><strong>답: $37,\ 72$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'rational', no: 2, part: '수와 연산', title: '정수와 유리수',
    summary: '양수·음수, 정수와 유리수, 절댓값, 덧셈·뺄셈, 곱셈·나눗셈, 혼합 계산',
    sections: [
      /* ───────── 0. 정수와 유리수, 수직선·절댓값·대소 ───────── */
      {
        title: '정수와 유리수, 수직선과 절댓값',
        body: r`
<p class="lead-line">0보다 작은 수까지 포함해서 수의 범위를 넓히고, 수직선 위에서 수를 비교하는 방법을 배워요.</p>

<div class="def"><strong class="label">양수와 음수</strong>
<p>서로 반대되는 성질을 가진 양을 나타낼 때 쓰는 수예요.</p>
<ul>
<li><strong>양수</strong>: $0$ 보다 큰 수. 부호 $+$ (플러스)를 붙여요. $+3,\ +\frac{1}{2},\ +2.5$ ($+$ 는 생략할 수 있어요)</li>
<li><strong>음수</strong>: $0$ 보다 작은 수. 부호 $-$ (마이너스)를 붙여요. $-3,\ -\frac{1}{2},\ -2.5$ ($-$ 는 생략하면 안 돼요!)</li>
<li>$0$ 은 양수도 음수도 아니에요.</li>
</ul>
<p>일상 예: 영상 $5$ ℃ $\to+5$, 영하 $3$ ℃ $\to-3$ / 해발 $100$ m $\to+100$, 해저 $50$ m $\to-50$ / 수입 $+$, 지출 $-$ / 증가 $+$, 감소 $-$ / 지하 $2$ 층 $\to-2$.</p>
</div>

<div class="def"><strong class="label">정수 · 유리수</strong>
<ul>
<li><strong>양의 정수</strong>: $1,\ 2,\ 3,\ \cdots$ (= 자연수)</li>
<li><strong>음의 정수</strong>: $-1,\ -2,\ -3,\ \cdots$</li>
<li><strong>정수</strong>: 양의 정수, $0$, 음의 정수를 모두 합한 수.</li>
<li><strong>유리수</strong>: 분수 $\dfrac{a}{b}$ ($a,\ b$ 는 정수, $b\ne0$) 꼴로 나타낼 수 있는 수. 정수도 $3=\dfrac{3}{1}$ 처럼 쓸 수 있으니 유리수예요.</li>
<li><strong>정수가 아닌 유리수</strong>: $\dfrac{1}{2},\ -\dfrac{5}{3},\ 0.75,\ -2.5$ 등. 소수는 분수로 바꿀 수 있어요. ($0.75=\dfrac{3}{4}$)</li>
</ul>
</div>

<table>
<tr><th colspan="3">유리수</th></tr>
<tr><td>정수<br>(양의 정수·0·음의 정수)</td><td colspan="2">정수가 아닌 유리수<br>(양의 유리수·음의 유리수 중 정수 아닌 것)</td></tr>
</table>

<div class="def"><strong class="label">수직선</strong>
<p>직선 위에 기준이 되는 점 <strong>원점</strong>(0을 나타내는 점)을 잡고, 오른쪽에 양수, 왼쪽에 음수를 나타낸 직선이에요. 온도계를 눕혀 놓은 모양이에요.</p>
<svg viewBox="0 0 400 80" width="400" height="80" style="max-width:100%" fill="none" stroke="currentColor" stroke-width="1.6" font-family="sans-serif" font-size="14" text-anchor="middle">
<line x1="10" y1="40" x2="390" y2="40"/>
<polygon points="390,40 380,36 380,44" fill="currentColor"/>
<g stroke-width="1.4"><line x1="40" y1="34" x2="40" y2="46"/><line x1="100" y1="34" x2="100" y2="46"/><line x1="160" y1="34" x2="160" y2="46"/><line x1="220" y1="34" x2="220" y2="46"/><line x1="280" y1="34" x2="280" y2="46"/><line x1="340" y1="34" x2="340" y2="46"/></g>
<g fill="currentColor" stroke="none"><text x="40" y="66">-3</text><text x="100" y="66">-2</text><text x="160" y="66">-1</text><text x="220" y="66">0</text><text x="280" y="66">1</text><text x="340" y="66">2</text>
<circle cx="130" cy="40" r="4"/><text x="130" y="26">-1.5</text><circle cx="310" cy="40" r="4"/><text x="310" y="26">1.5</text></g>
</svg>
<ul>
<li>오른쪽으로 갈수록 수가 커지고, 왼쪽으로 갈수록 수가 작아져요.</li>
<li>분수와 소수도 수직선에 나타낼 수 있어요. $-1.5$ 는 $-1$ 과 $-2$ 의 한가운데예요.</li>
</ul>

<div class="def"><strong class="label">절댓값</strong>
<p>수직선 위에서 어떤 수를 나타내는 점과 <strong>원점 사이의 거리</strong>를 그 수의 절댓값이라 하고, $|a|$ 로 나타내요.</p>
<div class="formula">$$|+3|=3,\quad |-3|=3,\quad |0|=0,\quad \left|-\tfrac{5}{2}\right|=\tfrac{5}{2}$$</div>
<ul>
<li>양수의 절댓값은 그 수 자신, 음수의 절댓값은 부호 $-$ 를 뗀 수, $0$ 의 절댓값은 $0$ 이에요.</li>
<li>절댓값은 거리라서 <strong>항상 $0$ 이상</strong>이에요. $|a|\ge0$.</li>
<li>절댓값이 같은 두 수는 원점에서 같은 거리에 있어요. 절댓값이 $a$ ($a\gt0$) 인 수는 $+a,\ -a$ 두 개예요.</li>
</ul>
</div>

<div class="def"><strong class="label">수의 대소 관계</strong>
<ul>
<li>(양수) $\gt0\gt$ (음수). 양수는 모든 음수보다 커요.</li>
<li>양수끼리는 <strong>절댓값이 큰 수가 더 커요</strong>.</li>
<li>음수끼리는 <strong>절댓값이 큰 수가 더 작아요</strong>. $-5\lt-2$ (온도로 $-5$ ℃ 가 더 추워요.)</li>
<li>분수끼리는 통분해서, 분수와 소수는 한쪽 형태로 통일해서 비교해요.</li>
</ul>
<p><strong>부등호 읽기</strong>: $a\gt b$ ($a$ 는 $b$ 보다 크다, $a$ 초과), $a\lt b$ ($a$ 는 $b$ 보다 작다, 미만), $a\ge b$ ($a$ 는 $b$ 보다 크거나 같다, 이상), $a\le b$ (작거나 같다, 이하).</p>
<p>$-2\lt x\le3$ 은 "$x$ 는 $-2$ 보다 크고 $3$ 보다 작거나 같다"는 뜻으로, 정수 $x$ 는 $-1,0,1,2,3$ 이에요.</p>
</div>

<div class="def"><strong class="label">수직선에서의 거리와 한가운데 점</strong>
<ul>
<li>두 점 $a,\ b$ 사이의 거리 $=$ 큰 수 $-$ 작은 수. 예) $-3$ 과 $5$ 사이의 거리는 $5-(-3)=8$.</li>
<li>두 수가 서로 다른 부호이면 절댓값을 더한 것과 같아요. $|-3|+|5|=8$.</li>
<li>두 점의 <strong>한가운데 점</strong>: $\dfrac{a+b}{2}$. 두 점으로부터 같은 거리에 있는 점이에요.</li>
<li>점 $a$ 에서 거리가 $d$ 인 점은 $a+d$ 와 $a-d$ 두 개예요.</li>
<li>절댓값이 같고 서로 다른 두 수가 거리 $d$ 에 있다면 각각 $+\dfrac{d}{2},\ -\dfrac{d}{2}$.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (수의 분류)</strong>
<p class="exq">다음 수 $-3,\ 0,\ \dfrac{4}{2},\ -2.5,\ \dfrac{7}{3},\ +5$ 중 (1) 정수 (2) 자연수 (3) 음의 유리수 (4) 정수가 아닌 유리수 의 개수를 각각 구하시오.</p>
<div class="exa">
<p>먼저 약분할 수 있는 건 약분해요. $\dfrac{4}{2}=2$ 는 정수예요.</p>
<p>(1) 정수: $-3,\ 0,\ \dfrac{4}{2}\ (=2),\ +5$ → $4$ 개</p>
<p>(2) 자연수(양의 정수): $\dfrac{4}{2}\ (=2),\ +5$ → $2$ 개</p>
<p>(3) 음의 유리수: $-3,\ -2.5$ → $2$ 개</p>
<p>(4) 정수가 아닌 유리수: $-2.5,\ \dfrac{7}{3}$ → $2$ 개</p>
<p><strong>답: (1) $4$ 개 (2) $2$ 개 (3) $2$ 개 (4) $2$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (절댓값)</strong>
<p class="exq">$\left|-\dfrac{7}{2}\right|,\ |3|,\ |0|$ 의 값을 각각 구하고, 절댓값이 $6$ 인 수를 모두 구하시오.</p>
<div class="exa">
<p>$\left|-\dfrac{7}{2}\right|=\dfrac{7}{2}$ (부호를 떼요), $|3|=3$, $|0|=0$.</p>
<p>절댓값이 $6$ 이면 원점에서 거리가 $6$ 이므로 $+6$ 과 $-6$.</p>
<p><strong>답: $\dfrac{7}{2},\ 3,\ 0$ / $6,\ -6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (두 점 사이의 거리, 한가운데 점)</strong>
<p class="exq">수직선 위에서 $-3$ 과 $5$ 를 나타내는 두 점 사이의 거리와, 두 점의 한가운데 점이 나타내는 수를 구하시오.</p>
<div class="exa">
<p>거리 $=5-(-3)=8$.</p>
<p>한가운데 점 $=\dfrac{-3+5}{2}=\dfrac{2}{2}=1$. (확인: $-3$ 에서 $4$, $5$ 에서 $4$ 떨어져 있어요.)</p>
<p><strong>답: 거리 $8$, 한가운데 $1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (분수의 대소 비교)</strong>
<p class="exq">$-\dfrac{3}{4}$ 과 $-\dfrac{2}{3}$ 중 더 큰 수를 구하시오.</p>
<div class="exa">
<p>음수끼리는 절댓값을 비교한 뒤 거꾸로 생각해요. 절댓값 $\dfrac{3}{4}$ 과 $\dfrac{2}{3}$ 를 통분하면 $\dfrac{9}{12}$ 와 $\dfrac{8}{12}$.</p>
<p>$\dfrac{9}{12}\gt\dfrac{8}{12}$ 이므로 $-\dfrac{3}{4}\lt-\dfrac{2}{3}$.</p>
<p><strong>답: $-\dfrac{2}{3}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (작은 수부터 나열)</strong>
<p class="exq">$-\dfrac{5}{2},\ 1.5,\ -3,\ 0,\ \dfrac{1}{2}$ 을 작은 수부터 차례로 나열하시오.</p>
<div class="exa">
<p>분수를 소수로 바꿔요. $-\dfrac{5}{2}=-2.5,\ \dfrac{1}{2}=0.5$.</p>
<p>음수: $-3,\ -2.5$ (절댓값이 큰 $-3$ 이 더 작아요), $0$, 양수: $0.5,\ 1.5$.</p>
<p><strong>답: $-3\lt-\dfrac{5}{2}\lt0\lt\dfrac{1}{2}\lt1.5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (조건에 맞는 정수의 개수)</strong>
<p class="exq">$|x|\lt3.5$ 를 만족하는 정수 $x$ 는 모두 몇 개인가요?</p>
<div class="exa">
<p>$|x|\lt3.5$ 는 원점에서의 거리가 $3.5$ 보다 작다는 뜻이에요. 즉 $-3.5\lt x\lt3.5$.</p>
<p>정수는 $-3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3$ 으로 $7$ 개예요.</p>
<p><strong>답: $7$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (절댓값 조건과 최댓값·최솟값)</strong>
<p class="exq">$|a|=3,\ |b|=5$ 일 때 $a-b$ 의 최댓값과 최솟값을 구하시오.</p>
<div class="exa">
<p>$a=3$ 또는 $-3$, $b=5$ 또는 $-5$. 가능한 $a-b$ 를 모두 구해요.</p>
<p>$3-5=-2,\ 3-(-5)=8,\ -3-5=-8,\ -3-(-5)=2$.</p>
<p>최댓값 $8$ ($a=3,\ b=-5$), 최솟값 $-8$ ($a=-3,\ b=5$).</p>
<p><strong>답: 최댓값 $8$, 최솟값 $-8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (거리가 정해진 점)</strong>
<p class="exq">수직선 위에서 $-1$ 을 나타내는 점으로부터 거리가 $4$ 인 점이 나타내는 수를 모두 구하시오.</p>
<div class="exa">
<p>$-1$ 에서 오른쪽으로 $4$: $-1+4=3$, 왼쪽으로 $4$: $-1-4=-5$.</p>
<p><strong>답: $3,\ -5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"$-5$ 가 $-2$ 보다 크다"는 실수. 음수끼리는 절댓값이 큰 쪽이 <strong>더 작아요</strong>. ($-5\lt-2$)</li>
<li>$|-3|=-3$ 이라고 쓰는 실수. 절댓값은 거리라서 $0$ 이상이에요. $|-3|=3$.</li>
<li>$\dfrac{4}{2}$ 같은 분수를 정수가 아니라고 생각하는 실수. 약분해서 정수가 되면 정수예요.</li>
<li>$0$ 을 양수로 분류하는 실수. $0$ 은 양수도 음수도 아니에요. 정수이지만 자연수는 아니에요.</li>
<li>"$x\lt3$" 에서 $3$ 을 포함시키는 실수. $\lt$ 는 포함하지 않고, $\le$ 는 포함해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>대소 비교 한 줄 요약</strong>: 음수 $\lt$ $0$ $\lt$ 양수. 음수끼리는 부호만 떼고 비교한 뒤 <strong>결과를 뒤집어요</strong>.</p>
<p><strong>수직선 그리기</strong>: 문제가 복잡하면 직접 수직선을 그려서 점을 찍어 보세요. 거리·한가운데·범위 문제가 한눈에 보여요.</p>
<p><strong>$|x|\lt a$ 문제</strong>는 "$-a\lt x\lt a$" 로 바꾸면 세기 쉬워요. 정수 개수는 $a$ 가 정수가 아닐 때 ($-\lfloor a\rfloor$ 부터 $\lfloor a\rfloor$ 까지) $2\times(\text{정수 부분})+1$ 개예요. ($|x|\lt3.5\to2\times3+1=7$)</p>
<p><strong>$|a|,\ |b|$ 가 주어진 문제</strong>: 가능한 부호 조합을 표로 모두 적어서 확인하면 실수가 없어요.</p>`
      },

      /* ───────── 1. 덧셈과 뺄셈 ───────── */
      {
        title: '정수와 유리수의 덧셈과 뺄셈',
        body: r`
<p class="lead-line">덧셈은 "수직선 위에서 이동", 뺄셈은 "빼는 수의 부호를 바꿔서 더하기"로 생각하면 쉬워요.</p>

<div class="def"><strong class="label">덧셈 규칙</strong>
<ul>
<li><strong>부호가 같은 두 수의 합</strong>: 절댓값은 더하고, 공통 부호를 그대로 붙여요.
<div class="formula">$$(+3)+(+5)=+(3+5)=+8,\qquad(-3)+(-5)=-(3+5)=-8$$</div></li>
<li><strong>부호가 다른 두 수의 합</strong>: 절댓값이 큰 수에서 작은 수를 빼고, 절댓값이 큰 수의 부호를 붙여요.
<div class="formula">$$(+5)+(-8)=-(8-5)=-3,\qquad(+8)+(-5)=+(8-5)=+3$$</div></li>
<li>어떤 수와 $0$ 의 합은 그 수 자신. 절댓값이 같고 부호가 반대인 두 수의 합은 $0$. $(+4)+(-4)=0$</li>
</ul>
<p>수직선에서는 더하는 수가 양수면 오른쪽, 음수면 왼쪽으로 이동하는 거예요. $(+5)+(-8)$: $+5$ 에서 왼쪽으로 $8$ → $-3$.</p>
</div>

<div class="def"><strong class="label">뺄셈 규칙</strong>
<p>뺄셈은 <strong>빼는 수의 부호를 바꾸어 더하는 것</strong>과 같아요.</p>
<div class="formula">$$a-b=a+(-b),\qquad a-(-b)=a+b$$</div>
<ul>
<li>$(+2)-(+9)=(+2)+(-9)=-7$</li>
<li>$(-3)-(-7)=(-3)+(+7)=+4$</li>
<li>$(-3)-(+7)=(-3)+(-7)=-10$</li>
</ul>
</div>

<div class="why"><strong class="label">왜 빼는 수의 부호를 바꿀까?</strong>
<p>$5-3=2$ 이고 $5+(-3)=2$ 로 같아요. "$3$ 을 빼는 것"과 "$-3$ 을 더하는 것"은 똑같이 $3$ 만큼 줄어드는 일이에요. 반대로 $-(-3)$ 은 "빚 $3$ 을 없애 주는 것"이라 오히려 $3$ 이 늘어서 $+3$ 과 같아요. 그래서 $a-(-b)=a+b$ 예요.</p>
</div>

<div class="def"><strong class="label">덧셈의 계산 법칙</strong>
<ul>
<li><strong>교환법칙</strong>: $a+b=b+a$</li>
<li><strong>결합법칙</strong>: $(a+b)+c=a+(b+c)$</li>
</ul>
<p>이 법칙들 덕분에 순서를 바꿔 계산하기 편한 것끼리 묶을 수 있어요. 예) $2.7+(-3.8)+1.3=(2.7+1.3)+(-3.8)=4.0-3.8=0.2$. 뺄셈은 교환·결합법칙이 성립하지 않으니 먼저 덧셈으로 바꾼 뒤 법칙을 써요.</p>
</div>

<div class="def"><strong class="label">괄호 없이 쓰기</strong>
<p>덧셈 기호와 괄호를 생략해서 식을 간단히 쓸 수 있어요.</p>
<div class="formula">$$(+3)+(-5)-(-2)=3-5+2$$</div>
<p>양수는 $+$ 를 떼고 $+$ 로 이어서, 음수는 $-$ 로 이어서 써요. 계산은 <strong>양수끼리 모으고 음수끼리 모아서</strong> 더한 뒤 합쳐요. $-3+7-5-2+4$: 양수 $7+4=11$, 음수 $3+5+2=10$ → $11-10=1$.</p>
</div>

<div class="def"><strong class="label">분수와 소수의 덧셈·뺄셈</strong>
<ul>
<li>분수는 <strong>통분</strong>하고 분자끼리 계산해요. 소수는 자릿수를 맞춰서 계산해요.</li>
<li>분수와 소수가 섞이면 한쪽으로 통일해요. 소수 $0.5=\dfrac{1}{2}$, $1.2=\dfrac{6}{5}$ 처럼 분수로 바꾸거나, 분수를 소수로 바꿔요.</li>
</ul>
<div class="formula">$$\left(-\tfrac{1}{2}\right)+\left(+\tfrac{3}{4}\right)=-\tfrac{2}{4}+\tfrac{3}{4}=+\tfrac{1}{4}$$</div>
</div>

<div class="def"><strong class="label">□ 구하기와 부호 바꾸기</strong>
<ul>
<li>$a+\square=b\ \Rightarrow\ \square=b-a$</li>
<li>$a-\square=b\ \Rightarrow\ \square=a-b$</li>
<li>$\square-a=b\ \Rightarrow\ \square=b+a$</li>
</ul>
<p>"어떤 수에 $a$ 를 더했더니 $b$" → 어떤 수 $=b-a$. "어떤 수에서 $a$ 를 뺐더니 $b$" → 어떤 수 $=b+a$.</p>
</div>

<div class="ex"><strong class="label">예시 1 (같은 부호, 다른 부호의 덧셈)</strong>
<p class="exq">(1) $(-4)+(-7)$ (2) $(+5)+(-8)$ (3) $(-9)+(+6)$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 부호가 같으므로 절댓값을 더하고 $-$ 를 붙여요. $-(4+7)=-11$.</p>
<p>(2) 부호가 달라요. 절댓값이 큰 쪽은 $-8$ 이므로 $-(8-5)=-3$.</p>
<p>(3) 절댓값이 큰 쪽은 $-9$ 이므로 $-(9-6)=-3$.</p>
<p><strong>답: (1) $-11$ (2) $-3$ (3) $-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (뺄셈)</strong>
<p class="exq">(1) $(-3)-(-7)$ (2) $(+2)-(+9)$ (3) $(-5)-(+4)$ 를 계산하시오.</p>
<div class="exa">
<p>(1) $(-3)+(+7)=+4$.</p>
<p>(2) $(+2)+(-9)=-7$.</p>
<p>(3) $(-5)+(-4)=-9$.</p>
<p><strong>답: (1) $4$ (2) $-7$ (3) $-9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (분수)</strong>
<p class="exq">(1) $\left(-\dfrac{1}{2}\right)+\left(+\dfrac{3}{4}\right)$ (2) $\left(-\dfrac{2}{3}\right)-\left(-\dfrac{1}{6}\right)$ 를 계산하시오.</p>
<div class="exa">
<p>(1) 통분: $-\dfrac{2}{4}+\dfrac{3}{4}=\dfrac{1}{4}$.</p>
<p>(2) 뺄셈을 덧셈으로: $-\dfrac{2}{3}+\dfrac{1}{6}=-\dfrac{4}{6}+\dfrac{1}{6}=-\dfrac{3}{6}=-\dfrac{1}{2}$.</p>
<p><strong>답: (1) $\dfrac{1}{4}$ (2) $-\dfrac{1}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (소수)</strong>
<p class="exq">(1) $(-1.2)+(+3.5)$ (2) $(-0.7)-(+1.8)$ 를 계산하시오.</p>
<div class="exa">
<p>(1) 부호가 달라요. $3.5-1.2=2.3$, 큰 쪽이 $+3.5$ 이므로 $+2.3$.</p>
<p>(2) $(-0.7)+(-1.8)=-(0.7+1.8)=-2.5$.</p>
<p><strong>답: (1) $2.3$ (2) $-2.5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (괄호를 없애고 한꺼번에)</strong>
<p class="exq">$(-3)+(+7)-(+5)-(+2)+(+4)$ 를 계산하시오.</p>
<div class="exa">
<p>괄호를 없애면 $-3+7-5-2+4$.</p>
<p>양수끼리: $7+4=11$, 음수끼리: $-3-5-2=-10$.</p>
<p>$11+(-10)=1$.</p>
<p><strong>답: $1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (□ 구하기)</strong>
<p class="exq">(1) $(-4)+\square=3$ (2) $5-\square=-2$ 에서 $\square$ 안의 수를 구하시오.</p>
<div class="exa">
<p>(1) $\square=3-(-4)=3+4=7$.</p>
<p>(2) $\square=5-(-2)=5+2=7$.</p>
<p>확인: $(-4)+7=3$ ✔, $5-7=-2$ ✔</p>
<p><strong>답: (1) $7$ (2) $7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (어떤 수 구하기)</strong>
<p class="exq">어떤 수에 $-6$ 을 더했더니 $-1$ 이 되었다. 어떤 수를 구하시오.</p>
<div class="exa">
<p>(어떤 수) $+(-6)=-1$ 이므로 (어떤 수) $=-1-(-6)=-1+6=5$.</p>
<p>확인: $5+(-6)=-1$ ✔</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (기온 변화)</strong>
<p class="exq">새벽 기온이 $-3$ ℃ 였다. 낮에 $8$ ℃ 오르고, 저녁에 $5$ ℃ 내렸다면 저녁 기온은?</p>
<div class="exa">
<p>오르면 $+$, 내리면 $-$ 이므로 $-3+8-5$.</p>
<p>$-3+8=5$, $5-5=0$.</p>
<p><strong>답: $0$ ℃</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (골라서 합·차의 최댓값, 최솟값)</strong>
<p class="exq">네 수 $-4,\ 3,\ -7,\ 6$ 중 서로 다른 두 수를 골라 더할 때 가장 큰 값과 가장 작은 값을 구하시오.</p>
<div class="exa">
<p>합이 가장 크려면 가장 큰 두 수: $6+3=9$.</p>
<p>합이 가장 작으려면 가장 작은 두 수: $-7+(-4)=-11$.</p>
<p><strong>답: 최댓값 $9$, 최솟값 $-11$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(-3)-(-7)$ 을 $-3-7=-10$ 으로 계산하는 실수. 빼는 수 $-7$ 의 부호가 바뀌어 $+7$ 이 돼요. 답은 $4$.</li>
<li>부호가 다른 두 수를 더할 때 절댓값을 더하는 실수. 이때는 <strong>큰 절댓값에서 작은 절댓값을 빼요</strong>.</li>
<li>답의 부호를 잘못 정하는 실수. 절댓값이 <strong>큰 쪽의 부호</strong>를 따라요.</li>
<li>분수 덧셈에서 분모끼리 더하는 실수. 통분 후 <strong>분자만</strong> 계산해요.</li>
<li>뺄셈에 교환법칙을 쓰는 실수. $3-5\ne5-3$.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"같으면 더하고 부호 유지, 다르면 빼고 큰 쪽 부호"</strong> 를 입으로 외우면서 계산하세요.</p>
<p><strong>뺄셈은 무조건 덧셈으로 바꾸고 시작</strong>: $-(-b)\to+b$, $-(+b)\to-b$. 부호 두 개가 이어지면 "같은 부호 → +, 다른 부호 → −".</p>
<p><strong>양수·음수 모으기</strong>: 항이 많을 땐 양수끼리 / 음수끼리 따로 합을 구한 뒤 마지막에 합치면 실수가 확 줄어요.</p>
<p><strong>소수끼리 더해서 정수가 되는 짝</strong>(예: $2.7+1.3=4$)을 먼저 묶으면 계산이 쉬워요.</p>
<p><strong>수직선으로 검산</strong>: 큰 수에서 시작하는 점을 찍고 이동을 상상해 보세요.</p>`
      },

      /* ───────── 2. 곱셈과 나눗셈 ───────── */
      {
        title: '정수와 유리수의 곱셈과 나눗셈',
        body: r`
<p class="lead-line">곱셈·나눗셈은 "부호는 부호끼리, 숫자는 숫자끼리" 따로 계산하면 돼요. 나눗셈은 역수를 곱하는 것과 같아요.</p>

<div class="def"><strong class="label">곱셈의 부호 규칙</strong>
<div class="formula">$$(+)\times(+)=(+),\quad(-)\times(-)=(+),\quad(+)\times(-)=(-),\quad(-)\times(+)=(-)$$</div>
<ul>
<li>부호가 <strong>같으면 $+$</strong>, <strong>다르면 $-$</strong>. 절댓값은 곱해요.</li>
<li>$(-4)\times(+6)=-24,\quad(-5)\times(-3)=+15$</li>
<li>어떤 수에 $0$ 을 곱하면 항상 $0$ 이에요.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 (−)×(−)=(+) 일까?</strong>
<p>$3\times(-2)=-6,\ 2\times(-2)=-4,\ 1\times(-2)=-2,\ 0\times(-2)=0$ 처럼 앞 수가 $1$ 씩 줄 때 결과는 $2$ 씩 늘어나요. 이 규칙을 계속 이어 가면 $(-1)\times(-2)=+2,\ (-2)\times(-2)=+4$ 가 돼요. 수의 규칙이 끊기지 않으려면 (음수)×(음수)는 양수여야 해요.</p>
</div>

<div class="def"><strong class="label">여러 수의 곱</strong>
<p>음수의 개수를 세어요.</p>
<ul>
<li>음수가 <strong>짝수 개</strong> → 곱은 양수</li>
<li>음수가 <strong>홀수 개</strong> → 곱은 음수</li>
</ul>
<p>그다음 절댓값을 모두 곱해요. $(-2)\times3\times(-4)\times(-1)$: 음수 $3$ 개(홀수) → 음수, $2\times3\times4\times1=24$ → $-24$.</p>
</div>

<div class="def"><strong class="label">곱셈의 계산 법칙</strong>
<ul>
<li><strong>교환법칙</strong>: $a\times b=b\times a$</li>
<li><strong>결합법칙</strong>: $(a\times b)\times c=a\times(b\times c)$</li>
<li><strong>분배법칙</strong>: $a\times(b+c)=a\times b+a\times c$</li>
</ul>
<p>분배법칙으로 복잡한 계산을 쉽게 바꿀 수 있어요. 예) $(-7)\times98=(-7)\times(100-2)=-700+14=-686$.</p>
</div>

<div class="def"><strong class="label">거듭제곱의 부호</strong>
<ul>
<li>음수의 <strong>짝수 제곱</strong>은 양수, <strong>홀수 제곱</strong>은 음수. $(-2)^3=-8,\ (-3)^2=9$.</li>
<li>$(-1)^{\text{짝수}}=1,\ (-1)^{\text{홀수}}=-1$.</li>
<li>괄호 유무가 중요해요: $(-3)^2=(-3)\times(-3)=9$ 이지만 $-3^2=-(3\times3)=-9$.</li>
</ul>
</div>

<div class="def"><strong class="label">나눗셈과 역수</strong>
<ul>
<li>두 수의 곱이 $1$ 일 때 한 수를 다른 수의 <strong>역수</strong>라 해요. $\dfrac{3}{5}$ 의 역수는 $\dfrac{5}{3}$. 음수의 역수는 부호가 같아요. $-\dfrac{3}{5}$ 의 역수는 $-\dfrac{5}{3}$.</li>
<li>정수 $n$ 의 역수는 $\dfrac{1}{n}$. $0$ 은 역수가 없어요. $0.4$ 는 $\dfrac{2}{5}$ 이므로 역수는 $\dfrac{5}{2}$.</li>
<li>나눗셈 부호 규칙은 곱셈과 같아요. 같으면 $+$, 다르면 $-$. $(-12)\div(+3)=-4,\ (-18)\div(-6)=+3$.</li>
<li>분수의 나눗셈: <strong>나누는 수의 역수를 곱해요</strong>. $a\div b=a\times\dfrac{1}{b}$.</li>
<li>$0$ 을 어떤 수($0$ 이 아닌)로 나누면 $0$, <strong>$0$ 으로 나누는 것은 생각하지 않아요</strong>.</li>
</ul>
</div>

<div class="def"><strong class="label">부호 조건이 있는 문제</strong>
<p>"$|a|=3,\ |b|=5,\ a\times b\lt0,\ a\gt b$" 같은 조건이 나오면 다음과 같이 해요.</p>
<ul>
<li>$a\times b\lt0$ → $a,\ b$ 는 부호가 달라요. ($a=\pm3,\ b=\pm5$ 에서 서로 반대 부호)</li>
<li>$a\gt b$ → 둘 중 큰 쪽 $a$ 가 양수, $b$ 가 음수. 그래서 $a=3,\ b=-5$.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (곱셈과 나눗셈의 부호)</strong>
<p class="exq">(1) $(-4)\times(+6)$ (2) $(-5)\times(-3)$ (3) $(-12)\div(+3)$ (4) $(-18)\div(-6)$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 부호 다름 → $-$, $4\times6=24$ → $-24$.</p>
<p>(2) 부호 같음 → $+$, $5\times3=15$.</p>
<p>(3) 부호 다름 → $-$, $12\div3=4$ → $-4$.</p>
<p>(4) 부호 같음 → $+$, $18\div6=3$.</p>
<p><strong>답: (1) $-24$ (2) $15$ (3) $-4$ (4) $3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (여러 수의 곱)</strong>
<p class="exq">$(-2)\times3\times(-4)\times(-1)$ 을 계산하시오.</p>
<div class="exa">
<p>음수가 $-2,\ -4,\ -1$ 로 $3$ 개(홀수)이므로 결과는 음수.</p>
<p>절댓값의 곱 $2\times3\times4\times1=24$.</p>
<p><strong>답: $-24$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (거듭제곱)</strong>
<p class="exq">$(-2)^3,\ (-3)^2,\ -3^2,\ (-1)^{101}$ 의 값을 각각 구하시오.</p>
<div class="exa">
<p>$(-2)^3=(-2)\times(-2)\times(-2)=-8$ (음수 $3$ 개).</p>
<p>$(-3)^2=9$.</p>
<p>$-3^2=-(3\times3)=-9$ (밑이 $3$, 앞의 $-$ 는 따로).</p>
<p>$(-1)^{101}=-1$ (지수가 홀수).</p>
<p><strong>답: $-8,\ 9,\ -9,\ -1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (분수의 곱셈·나눗셈)</strong>
<p class="exq">(1) $\left(-\dfrac{3}{4}\right)\times\dfrac{8}{9}$ (2) $\left(-\dfrac{5}{6}\right)\div\left(-\dfrac{10}{9}\right)$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 부호 다름 → $-$. 약분하며 곱해요. $\dfrac{3}{4}\times\dfrac{8}{9}=\dfrac{3\times8}{4\times9}=\dfrac{24}{36}=\dfrac{2}{3}$ → $-\dfrac{2}{3}$.</p>
<p>(2) 나누는 수의 역수를 곱해요. $\left(-\dfrac{5}{6}\right)\times\left(-\dfrac{9}{10}\right)$, 부호 같음 → $+$, $\dfrac{5\times9}{6\times10}=\dfrac{45}{60}=\dfrac{3}{4}$.</p>
<p><strong>답: (1) $-\dfrac{2}{3}$ (2) $\dfrac{3}{4}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (역수)</strong>
<p class="exq">$-\dfrac{3}{5},\ 0.4,\ -7$ 의 역수를 각각 구하시오.</p>
<div class="exa">
<p>$-\dfrac{3}{5}$ 의 역수는 분자와 분모를 바꿔요: $-\dfrac{5}{3}$.</p>
<p>$0.4=\dfrac{2}{5}$ → 역수는 $\dfrac{5}{2}$.</p>
<p>$-7=-\dfrac{7}{1}$ → 역수는 $-\dfrac{1}{7}$.</p>
<p><strong>답: $-\dfrac{5}{3},\ \dfrac{5}{2},\ -\dfrac{1}{7}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (분배법칙)</strong>
<p class="exq">(1) $(-7)\times98$ (2) $\left(\dfrac{1}{3}-\dfrac{1}{4}\right)\times(-12)$ 를 분배법칙을 이용해 계산하시오.</p>
<div class="exa">
<p>(1) $98=100-2$ 이므로 $(-7)\times100-(-7)\times2=-700+14=-686$.</p>
<p>(2) $\dfrac{1}{3}\times(-12)-\dfrac{1}{4}\times(-12)=-4-(-3)=-4+3=-1$.</p>
<p>(통분해서 $\dfrac{1}{12}\times(-12)=-1$ 로 해도 같아요.)</p>
<p><strong>답: (1) $-686$ (2) $-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (조건으로 부호 정하기)</strong>
<p class="exq">$|a|=3,\ |b|=5$ 이고 $a\times b\lt0,\ a\gt b$ 일 때, $a-b$ 의 값을 구하시오.</p>
<div class="exa">
<p>$a\times b\lt0$ 이므로 $a,\ b$ 는 부호가 달라요. $a\gt b$ 이므로 $a$ 는 양수, $b$ 는 음수.</p>
<p>그래서 $a=3,\ b=-5$.</p>
<p>$a-b=3-(-5)=8$.</p>
<p><strong>답: $8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (곱해서 나온 값에서 어떤 수 찾기)</strong>
<p class="exq">어떤 수에 $-\dfrac{3}{4}$ 을 곱했더니 $6$ 이 되었다. 어떤 수를 구하시오.</p>
<div class="exa">
<p>(어떤 수) $\times\left(-\dfrac{3}{4}\right)=6$ 이므로 (어떤 수) $=6\div\left(-\dfrac{3}{4}\right)$.</p>
<p>역수를 곱해요: $6\times\left(-\dfrac{4}{3}\right)=-8$.</p>
<p>확인: $(-8)\times\left(-\dfrac{3}{4}\right)=6$ ✔</p>
<p><strong>답: $-8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 ((-1)의 거듭제곱 활용)</strong>
<p class="exq">(1) $(-1)\times(-2)\times(-3)\times(-4)\times(-5)$ (2) $(-1)^1+(-1)^2+(-1)^3+\cdots+(-1)^{10}$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) 음수가 $5$ 개(홀수) → 음수. $1\times2\times3\times4\times5=120$ → $-120$.</p>
<p>(2) $(-1)^1=-1,\ (-1)^2=1,\ \cdots$ 이므로 $-1,\ +1$ 이 번갈아 나오고, $10$ 개의 합은 $(-1+1)$ 이 $5$ 쌍이라 $0$.</p>
<p><strong>답: (1) $-120$ (2) $0$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(-3)^2=-9$ 라고 쓰는 실수. 괄호 안의 $-3$ 을 두 번 곱하므로 $+9$ 예요. 괄호가 없는 $-3^2$ 만 $-9$.</li>
<li>$(-)\times(-)=(-)$ 라고 기억하는 실수. 부호가 <strong>같으면 +</strong>.</li>
<li>나눗셈에서 나누는 수가 아닌 <strong>나누어지는 수</strong>를 뒤집는 실수. 뒤집는 건 나누는 수(뒤에 오는 수)예요.</li>
<li>음수의 역수에서 부호를 바꾸는 실수. 역수는 부호가 같아요. $-\dfrac{3}{5}\to-\dfrac{5}{3}$.</li>
<li>$0$ 으로 나누기. 어떤 수도 $0$ 으로 나눌 수 없어요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>부호 먼저, 숫자는 나중에</strong>: 음수 개수를 세서 부호를 정한 뒤 절댓값만 곱하면 암산이 빨라요.</p>
<p><strong>곱셈 전에 약분</strong>: 분수 곱은 곱하기 전에 대각선 약분을 먼저 하세요. $\dfrac{3}{4}\times\dfrac{8}{9}$ 에서 $3$ 과 $9$, $4$ 와 $8$ 을 약분하면 $\dfrac{1}{1}\times\dfrac{2}{3}$.</p>
<p><strong>$99,\ 98,\ 101$ 같은 수는 분배법칙</strong>: $(-7)\times98=-7\times(100-2)$. 큰 수를 $100$ 으로 바꾸면 암산으로 풀려요.</p>
<p><strong>$(-1)^n$ 만 기억</strong>: 짝수 → $1$, 홀수 → $-1$. 합이면 쌍을 지어 $0$ 이 되는 패턴을 찾아보세요.</p>
<p><strong>나눗셈 = 곱셈</strong>: 헷갈리면 $\div$ 를 $\times$ 로 바꾸고 바로 뒤의 수만 역수로 바꿔요.</p>`
      },

      /* ───────── 3. 혼합 계산 ───────── */
      {
        title: '혼합 계산과 응용',
        body: r`
<p class="lead-line">덧셈·뺄셈·곱셈·나눗셈·거듭제곱·괄호가 섞인 식은 정해진 순서대로 차근차근 계산하면 돼요.</p>

<div class="def"><strong class="label">혼합 계산의 순서</strong>
<ol>
<li><strong>거듭제곱</strong>을 먼저 계산해요.</li>
<li><strong>괄호</strong> 안을 계산해요. 소괄호 $(\ )$ → 중괄호 $\{\ \}$ → 대괄호 $[\ ]$ 순서로 안쪽부터.</li>
<li><strong>곱셈·나눗셈</strong>을 앞에서부터 차례로.</li>
<li><strong>덧셈·뺄셈</strong>을 앞에서부터 차례로.</li>
</ol>
<p>곱셈과 나눗셈은 같은 순위라서 <strong>앞에서부터</strong> 차례로 해요. ($8\div2\times4=4\times4=16$, $8\div(2\times4)=1$ 과 달라요.)</p>
</div>

<div class="def"><strong class="label">조심할 점</strong>
<ul>
<li>음수의 거듭제곱: $(-2)^2=4,\ -2^2=-4$.</li>
<li>괄호 앞이 $-$ 이면 괄호를 풀 때 안의 모든 부호가 바뀌어요. $-(a-b)=-a+b$.</li>
<li>분수·소수가 섞이면 한쪽으로 통일해요. $\div0.6$ 은 $\div\dfrac{3}{5}$ 로 바꿔서 $\times\dfrac{5}{3}$.</li>
<li>분배법칙으로 괄호를 풀면 편한 경우가 많아요. $12\times\left(\dfrac{1}{3}-\dfrac{1}{4}\right)=4-3=1$.</li>
</ul>
</div>

<div class="def"><strong class="label">약속한 연산 기호</strong>
<p>문제에서 새로운 연산을 정의해 주는 경우가 있어요. 정의를 <strong>그대로 대입</strong>하면 돼요.</p>
<p>예) $a\star b=2a-3b$ 라 하면 $(-2)\star4=2\times(-2)-3\times4=-4-12=-16$. 괄호가 있으면 안쪽부터 해요: $(2\star1)\star3$ 에서 $2\star1=4-3=1$, $1\star3=2-9=-7$.</p>
</div>

<div class="def"><strong class="label">"잘못 계산한" 문제</strong>
<p>잘못한 계산을 거꾸로 풀어 처음 수를 구하고, 그 수로 바르게 다시 계산하는 유형이에요. <strong>① 잘못된 식 세우기 → ② 어떤 수 구하기 → ③ 바른 식으로 계산</strong>.</p>
</div>

<div class="ex"><strong class="label">예시 1 (곱셈·나눗셈 먼저)</strong>
<p class="exq">(1) $3+4\times(-2)$ (2) $(5-8)\times(-3)$ 을 계산하시오.</p>
<div class="exa">
<p>(1) 곱셈 먼저: $4\times(-2)=-8$. $3+(-8)=-5$.</p>
<p>(2) 괄호 먼저: $5-8=-3$. $(-3)\times(-3)=9$.</p>
<p><strong>답: (1) $-5$ (2) $9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (거듭제곱이 있는 식)</strong>
<p class="exq">$(-3)^2\div9-2\times(-4)$ 를 계산하시오.</p>
<div class="exa">
<p>거듭제곱: $(-3)^2=9$ → $9\div9-2\times(-4)$.</p>
<p>곱셈·나눗셈: $9\div9=1,\ 2\times(-4)=-8$ → $1-(-8)$.</p>
<p>덧셈·뺄셈: $1+8=9$.</p>
<p><strong>답: $9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (중첩된 괄호)</strong>
<p class="exq">$10-\{6-(5-2)\times4\}$ 를 계산하시오.</p>
<div class="exa">
<p>가장 안쪽 소괄호: $5-2=3$ → $10-\{6-3\times4\}$.</p>
<p>중괄호 안에서 곱셈 먼저: $3\times4=12$ → $10-\{6-12\}=10-(-6)$.</p>
<p>$10+6=16$.</p>
<p><strong>답: $16$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (분수의 혼합 계산)</strong>
<p class="exq">$\left(\dfrac{1}{2}-\dfrac{3}{4}\right)\div\left(-\dfrac{1}{4}\right)+3$ 을 계산하시오.</p>
<div class="exa">
<p>괄호 안: $\dfrac{1}{2}-\dfrac{3}{4}=\dfrac{2}{4}-\dfrac{3}{4}=-\dfrac{1}{4}$.</p>
<p>$\left(-\dfrac{1}{4}\right)\div\left(-\dfrac{1}{4}\right)=1$.</p>
<p>$1+3=4$.</p>
<p><strong>답: $4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (소수가 섞인 계산)</strong>
<p class="exq">$0.5\times(-4)+(-3)\div0.6$ 을 계산하시오.</p>
<div class="exa">
<p>$0.5\times(-4)=-2$.</p>
<p>$(-3)\div0.6=-\dfrac{3}{0.6}=-5$. (또는 $0.6=\dfrac{3}{5}$ 이므로 $(-3)\times\dfrac{5}{3}=-5$)</p>
<p>$-2+(-5)=-7$.</p>
<p><strong>답: $-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (약속한 연산)</strong>
<p class="exq">두 수 $a,\ b$ 에 대하여 $a\star b=2a-3b$ 라 약속할 때, (1) $(-2)\star4$ (2) $(2\star1)\star3$ 의 값을 구하시오.</p>
<div class="exa">
<p>(1) $a=-2,\ b=4$ 를 대입: $2\times(-2)-3\times4=-4-12=-16$.</p>
<p>(2) 괄호 안 먼저: $2\star1=2\times2-3\times1=4-3=1$. 다음으로 $1\star3=2\times1-3\times3=2-9=-7$.</p>
<p><strong>답: (1) $-16$ (2) $-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (잘못 계산한 문제)</strong>
<p class="exq">어떤 수에 $-\dfrac{3}{2}$ 을 곱해야 할 것을 잘못하여 더했더니 $\dfrac{5}{2}$ 가 되었다. 바르게 계산한 값을 구하시오.</p>
<div class="exa">
<p>① 잘못한 식: (어떤 수) $+\left(-\dfrac{3}{2}\right)=\dfrac{5}{2}$.</p>
<p>② (어떤 수) $=\dfrac{5}{2}+\dfrac{3}{2}=\dfrac{8}{2}=4$.</p>
<p>③ 바른 계산: $4\times\left(-\dfrac{3}{2}\right)=-6$.</p>
<p><strong>답: $-6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (대괄호까지 있는 식)</strong>
<p class="exq">$\left[-2^2+\{5-(-3)\times2\}\right]\div7$ 을 계산하시오.</p>
<div class="exa">
<p>$-2^2=-4$ (밑은 $2$, 앞의 $-$ 는 따로).</p>
<p>중괄호 안: $5-(-3)\times2=5-(-6)=11$.</p>
<p>대괄호: $-4+11=7$. 나눗셈: $7\div7=1$.</p>
<p><strong>답: $1$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>왼쪽에서부터 무조건 계산하는 실수. $3+4\times(-2)$ 를 $(3+4)\times(-2)$ 로 계산하면 틀려요. 곱셈이 먼저예요.</li>
<li>$-2^2$ 를 $4$ 로 계산하는 실수. 밑은 $2$ 이고 앞의 $-$ 는 거듭제곱 결과에 붙어요. $-4$.</li>
<li>괄호 앞 $-$ 를 풀 때 첫 항 부호만 바꾸는 실수. $-(3-5)=-3+5$.</li>
<li>곱셈과 나눗셈이 이어질 때 뒤를 먼저 계산하는 실수. 앞에서부터 차례로!</li>
<li>"잘못 계산한 값"으로 끝내 버리는 실수. 어떤 수를 구한 뒤 <strong>바른 식으로 다시</strong> 계산해야 해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>계산 순서 표어</strong>: "거-괄-곱나-덧뺄" (거듭제곱 → 괄호 → 곱셈·나눗셈 → 덧셈·뺄셈).</p>
<p><strong>한 줄에 한 걸음</strong>: 한 줄에 한 단계씩만 쓰면서 풀면 부호 실수가 확 줄어요. 암산하고 싶어도 부호 계산은 꼭 적어요.</p>
<p><strong>부호를 먼저 정리</strong>: 곱셈·나눗셈이 여러 개 이어질 땐 음수 개수로 전체 부호를 정하고 숫자만 계산해요.</p>
<p><strong>괄호가 복잡하면 색연필로 안쪽부터 묶어 가며</strong> 풀어요. 소괄호 → 중괄호 → 대괄호.</p>
<p><strong>분수와 소수가 섞이면 분수로 통일</strong>하는 편이 정확해요. ($0.5=\dfrac{1}{2}$, $0.6=\dfrac{3}{5}$ 등 자주 쓰는 소수는 외워 두세요.)</p>`
      }
    ],
    examples: [
      {
        q: r`$-\dfrac{3}{2},\ 0.5,\ -2,\ 1$ 을 작은 수부터 차례로 나열하시오.`,
        a: r`<p>$-\dfrac{3}{2}=-1.5$ 로 바꿔 비교해요.</p>
<p>음수: $-2,\ -1.5$ 중 절댓값이 큰 $-2$ 가 더 작아요. 양수: $0.5,\ 1$.</p>
<p><strong>답: $-2\lt-\dfrac{3}{2}\lt0.5\lt1$</strong></p>`
      },
      {
        q: r`수직선 위에서 $-3$ 과 $9$ 를 나타내는 두 점의 한가운데에 있는 점이 나타내는 수와, 두 점 사이의 거리를 구하시오.`,
        a: r`<p>한가운데 수 $=\dfrac{-3+9}{2}=3$.</p>
<p>거리 $=9-(-3)=12$. (한가운데 점은 양쪽에서 $6$ 씩 떨어져 있어요.)</p>
<p><strong>답: $3,\ 12$</strong></p>`
      },
      {
        q: r`$-7+4-(-5)-2$ 를 계산하시오.`,
        a: r`<p>괄호를 풀어요. $-(-5)=+5$ 이므로 $-7+4+5-2$.</p>
<p>양수끼리: $4+5=9$, 음수끼리: $-7-2=-9$.</p>
<p>$9+(-9)=0$.</p>
<p><strong>답: $0$</strong></p>`
      },
      {
        q: r`$\left(-\dfrac{2}{3}\right)\times\dfrac{9}{4}\div\left(-\dfrac{3}{2}\right)$ 을 계산하시오.`,
        a: r`<p>앞에서부터 계산해요. $\left(-\dfrac{2}{3}\right)\times\dfrac{9}{4}=-\dfrac{18}{12}=-\dfrac{3}{2}$.</p>
<p>$\left(-\dfrac{3}{2}\right)\div\left(-\dfrac{3}{2}\right)=1$.</p>
<p><strong>답: $1$</strong></p>`
      },
      {
        q: r`$3-\left[2\times\{-4+(-2)^2\}-5\right]$ 를 계산하시오.`,
        a: r`<p>가장 안쪽: $(-2)^2=4$ → $\{-4+4\}=0$.</p>
<p>대괄호 안: $2\times0-5=-5$.</p>
<p>$3-(-5)=3+5=8$.</p>
<p><strong>답: $8$</strong></p>`
      },
      {
        q: r`$|a|=4,\ |b|=7$ 이고 $a\lt b$, $a\times b\lt0$ 일 때, $a+b$ 의 값을 구하시오.`,
        a: r`<p>$a\times b\lt0$ 이므로 $a,\ b$ 는 부호가 달라요. $a\lt b$ 이므로 $a$ 가 음수, $b$ 가 양수.</p>
<p>$a=-4,\ b=7$.</p>
<p>$a+b=-4+7=3$.</p>
<p><strong>답: $3$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'literal', no: 3, part: '문자와 식', title: '문자와 식',
    summary: '문자의 사용, 식의 값, 다항식의 용어, 일차식의 계산',
    sections: [
      /* ───────── 0. 문자의 사용과 식 세우기 ───────── */
      {
        title: '문자의 사용과 식 세우기',
        body: r`
<p class="lead-line">숫자 대신 <strong>문자</strong>를 쓰면, 값이 변하는 상황도 식 한 줄로 쓸 수 있어요. 문자는 "무엇이든 담을 수 있는 상자"라고 생각하세요.</p>

<div class="def"><strong class="label">개념 ① 왜 문자를 쓸까?</strong>
<p>연필 한 자루가 $500$원일 때 가격은 이렇게 변해요.</p>
<ul>
<li>1자루: $500\times1=500$(원)</li>
<li>2자루: $500\times2=1000$(원)</li>
<li>3자루: $500\times3=1500$(원)</li>
</ul>
<p>자루 수가 바뀔 때마다 새로 쓰기 귀찮죠? 자루 수를 문자 $x$ 로 놓으면 <strong>$500\times x$ (원)</strong> 한 줄로 모든 경우를 나타낼 수 있어요. 이렇게 값이 정해지지 않았거나 변하는 수를 나타내는 것이 <strong>문자</strong>이고, 문자를 사용해 만든 식을 <strong>문자를 사용한 식</strong>이라고 해요.</p>
<p>보통 $a,\ b,\ x,\ y$ 같은 알파벳을 쓰지만, 어떤 문자를 써도 상관없어요.</p>
</div>

<div class="def"><strong class="label">개념 ② 곱셈 기호 $\times$ 의 생략</strong>
<p>문자가 들어간 식에서는 곱셈 기호 $\times$ 를 <strong>생략</strong>해서 간단하게 써요. 다섯 가지 규칙을 기억하세요.</p>
<ol>
<li><strong>(수) $\times$ (문자)</strong>: 곱셈 기호를 생략하고 <strong>수를 문자 앞에</strong> 써요.<br>$a\times3=3a$ &nbsp;/&nbsp; $x\times(-5)=-5x$</li>
<li><strong>1 또는 $-1$ 과 문자의 곱</strong>: $1$ 은 생략해요.<br>$1\times a=a$ &nbsp;/&nbsp; $(-1)\times a=-a$<br>(단, <strong>$0.1\times a$ 는 $0.1a$</strong> 로 써요. $0.1$ 에서는 $1$ 을 생략하면 안 돼요!)</li>
<li><strong>(문자) $\times$ (문자)</strong>: 곱셈 기호를 생략하고 보통 <strong>알파벳 순서</strong>로 써요.<br>$b\times a\times c=abc$</li>
<li><strong>같은 문자의 곱</strong>: <strong>거듭제곱</strong>으로 나타내요.<br>$a\times a=a^2$ &nbsp;/&nbsp; $x\times x\times y=x^2y$</li>
<li><strong>괄호가 있는 식과 수의 곱</strong>: 수를 괄호 앞에 쓰고 곱셈 기호를 생략해요.<br>$(x+y)\times3=3(x+y)$</li>
</ol>
</div>

<div class="def"><strong class="label">개념 ③ 나눗셈 기호 $\div$ 의 생략</strong>
<p>나눗셈은 <strong>분수 꼴</strong>로 쓰거나, <strong>나누는 수의 역수를 곱하는 것</strong>으로 바꿔서 나타내요.</p>
<div class="formula">$$a\div3=\frac{a}{3}=\frac13a,\qquad (x+1)\div5=\frac{x+1}{5}$$</div>
<p>곱셈과 나눗셈이 섞여 있을 땐 <strong>앞에서부터 차례로</strong> 계산해요.</p>
<div class="formula">$$a\div b\times c=\frac{a}{b}\times c=\frac{ac}{b}$$
$$a\div(b\times c)=\frac{a}{bc}$$</div>
<p>$\div$ 뒤에 괄호가 있으면 <strong>괄호 안 전체가 분모</strong>에 가요.</p>
</div>

<div class="why"><strong class="label">왜 이렇게 쓸까?</strong>
<p>$\times$ 를 그대로 두면 $x$ 와 헷갈리기 쉬워요. $3\times x$ 를 $3x$ 로 쓰면 훨씬 깔끔하죠. 그래서 수학자들이 "수를 앞에, 문자는 알파벳순"이라는 약속을 정했어요. 약속이기 때문에 같은 식은 누가 써도 같은 모양이 돼요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (곱셈 기호 생략)</strong>
<p class="exq">다음 식을 곱셈 기호를 생략해서 나타내세요. (1) $a\times(-4)$ (2) $y\times x\times3$ (3) $b\times b\times a$ (4) $(a-2)\times5$</p>
<div class="exa">
<p>(1) 수를 문자 앞에 쓰고 $\times$ 를 생략해요: $a\times(-4)=-4a$</p>
<p>(2) 수가 맨 앞, 문자는 알파벳순이에요: $y\times x\times3=3xy$</p>
<p>(3) 같은 문자는 거듭제곱으로 써요: $b\times b\times a=b^2\times a=ab^2$ (알파벳순으로 $a$ 먼저)</p>
<p>(4) 수를 괄호 앞에 써요: $(a-2)\times5=5(a-2)$</p>
<p><strong>답: (1) $-4a$ (2) $3xy$ (3) $ab^2$ (4) $5(a-2)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (나눗셈 기호 생략)</strong>
<p class="exq">다음 식을 기호 $\times,\ \div$ 를 생략해서 나타내세요. (1) $x\div5$ (2) $a\div4\times b$ (3) $x\div(y\times3)$ (4) $(a+b)\div(-2)$</p>
<div class="exa">
<p>(1) $x\div5=\dfrac{x}{5}$</p>
<p>(2) 앞에서부터 차례로: $a\div4=\dfrac a4$, 여기에 $b$ 를 곱하면 $\dfrac{ab}{4}$</p>
<p>(3) 괄호 안의 $y\times3=3y$ 가 통째로 분모: $\dfrac{x}{3y}$</p>
<p>(4) $-2$ 로 나누면 $\dfrac{a+b}{-2}$, 분모를 양수로 쓰면 $-\dfrac{a+b}{2}$</p>
<p><strong>답: (1) $\dfrac x5$ (2) $\dfrac{ab}{4}$ (3) $\dfrac{x}{3y}$ (4) $-\dfrac{a+b}{2}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (복합 생략)</strong>
<p class="exq">$x\times x\times(-2)\times y$ 를 간단히 나타내세요.</p>
<div class="exa">
<p>① 부호와 수를 맨 앞으로: $-2$</p>
<p>② 같은 문자는 거듭제곱: $x\times x=x^2$</p>
<p>③ 알파벳순으로 문자를 연결: $x^2y$</p>
<p>따라서 $-2x^2y$ 예요.</p>
<p><strong>답: $-2x^2y$</strong></p>
</div></div>

<div class="def"><strong class="label">개념 ④ 문장을 식으로 나타내기</strong>
<p>다음 "자주 쓰는 표현"은 외워 두면 편해요.</p>
<table>
<tr><th>상황</th><th>식</th></tr>
<tr><td>한 개 $a$ 원인 물건 $n$ 개의 값</td><td>$an$ 원</td></tr>
<tr><td>가로 $a$, 세로 $b$ 인 직사각형의 넓이 / 둘레</td><td>$ab$ / $2(a+b)$</td></tr>
<tr><td>시속 $a$ km 로 $t$ 시간 동안 간 거리</td><td>$at$ km (거리 $=$ 속력 $\times$ 시간)</td></tr>
<tr><td>거리 $d$ km 를 시속 $v$ km 로 가는 데 걸린 시간</td><td>$\dfrac dv$ 시간</td></tr>
<tr><td>$a$ 점, $b$ 점, $c$ 점의 평균</td><td>$\dfrac{a+b+c}{3}$ 점</td></tr>
<tr><td>정가 $x$ 원에서 $p\%$ 할인한 값</td><td>$x\left(1-\dfrac{p}{100}\right)$ 원</td></tr>
<tr><td>십의 자리 숫자 $a$, 일의 자리 숫자 $b$ 인 두 자리 수</td><td>$10a+b$</td></tr>
<tr><td>$a$ 의 $3$ 배보다 $2$ 큰 수</td><td>$3a+2$</td></tr>
<tr><td>$a$ 를 $3$ 으로 나눈 몫이 $q$, 나머지가 $r$ 인 수</td><td>$a=3q+r$</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 4 (단위가 있는 식)</strong>
<p class="exq">한 개에 $700$원인 빵 $x$ 개와 한 개에 $1200$원인 우유 $3$ 개를 샀을 때, 지불해야 할 금액을 식으로 나타내세요.</p>
<div class="exa">
<p>빵 값 $=700\times x=700x$(원)</p>
<p>우유 값 $=1200\times3=3600$(원)</p>
<p>합하면 $700x+3600$(원)이에요. 단위 '원'을 꼭 써 주세요.</p>
<p><strong>답: $(700x+3600)$원</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (평균과 할인)</strong>
<p class="exq">(1) 수학 시험에서 $a$ 점, $b$ 점, $c$ 점을 받았을 때 세 점수의 평균을 식으로 나타내세요. (2) 정가가 $x$ 원인 옷을 $20\%$ 할인해서 판매할 때 판매 가격을 식으로 나타내세요.</p>
<div class="exa">
<p>(1) 평균 $=\dfrac{\text{(점수의 합)}}{\text{(과목 수)}}=\dfrac{a+b+c}{3}$(점)</p>
<p>(2) $20\%$ 할인이면 정가의 $100-20=80\%$ 를 내는 것이므로 $x\times\dfrac{80}{100}=0.8x$(원)</p>
<p><strong>답: (1) $\dfrac{a+b+c}{3}$점 (2) $0.8x$원</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (속력·시간·거리)</strong>
<p class="exq">시속 $x$ km 로 $30$분 동안 걸었을 때 이동한 거리를 식으로 나타내세요.</p>
<div class="exa">
<p>속력의 단위가 '시간'이므로 $30$분을 시간으로 바꿔야 해요. $30$분 $=\dfrac{30}{60}=\dfrac12$(시간)</p>
<p>(거리) $=$ (속력) $\times$ (시간) $=x\times\dfrac12=\dfrac x2$(km)</p>
<p><strong>답: $\dfrac x2$ km</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (규칙 찾기: 성냥개비)</strong>
<p class="exq">성냥개비로 정삼각형을 한 줄로 이어 붙여 만든다고 해요. 정삼각형 $1$ 개는 $3$ 개, $2$ 개는 $5$ 개, $3$ 개는 $7$ 개의 성냥개비가 필요해요. 정삼각형 $n$ 개를 만들 때 필요한 성냥개비 수를 $n$ 으로 나타내고, $n=10$ 일 때의 값을 구하세요.</p>
<div class="exa">
<p>① 개수를 나열해요: $3,\ 5,\ 7,\ \cdots$ 매번 $2$ 개씩 늘어나요.</p>
<p>② 처음 $3$ 개에서 시작해 $(n-1)$ 번 $2$ 개씩 더하는 셈이므로 $3+2(n-1)=2n+1$(개)</p>
<p>③ 검산: $n=1\Rightarrow3,\ n=2\Rightarrow5,\ n=3\Rightarrow7$ ✓</p>
<p>④ $n=10$ 이면 $2\times10+1=21$(개)</p>
<p><strong>답: $(2n+1)$개, $n=10$ 일 때 $21$개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (식의 의미 해석)</strong>
<p class="exq">한 권에 $a$ 원인 공책 $5$ 권을 사고 $10000$원을 냈을 때, 식 $10000-5a$ 가 나타내는 것은 무엇인가요?</p>
<div class="exa">
<p>$5a$ 는 공책 $5$ 권의 값이에요. 낸 돈 $10000$원에서 물건값을 뺀 값이니까 <strong>거스름돈</strong>이에요.</p>
<p><strong>답: 거스름돈(원)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$x\times3$ 을 $x3$ 으로 쓰기 ✗ → 수를 앞에: $3x$ ✓</li>
<li>$1\times a$ 를 $1a$ 로 쓰기 ✗ → $a$ ✓ ($1$ 은 생략). 그런데 $0.1a$ 의 $0.1$ 은 생략하면 안 돼요.</li>
<li>$a\div3\times b$ 를 $\dfrac{a}{3b}$ 로 쓰기 ✗ → 앞에서부터 차례로: $\dfrac{ab}{3}$ ✓</li>
<li>$(x+y)\times2$ 를 $x+y2$ 나 $x+2y$ 로 쓰기 ✗ → $2(x+y)$ ✓ (괄호를 지우지 마세요)</li>
<li>단위를 빼먹거나, 분과 시간 단위를 섞어 쓰기 (예: 시속 $x$ km 에 $30$ 을 곱하면 틀려요)</li>
</ul>
</div>`,
        tip: r`
<p><strong>식 세우기 3단계</strong>: ① 무엇을 문자로 놓을지 정한다 → ② 숫자를 넣어서 먼저 계산해 본다(예: 3개면?) → ③ 그 숫자 자리를 문자로 바꾼다.</p>
<div class="formula">$$500\times3\ \longrightarrow\ 500\times x=500x$$</div>
<p>식이 맞는지 의심될 때는 문자에 <strong>쉬운 수($1$ 이나 $2$)를 넣어서</strong> 문장의 뜻과 맞는지 확인하세요.</p>
<ul>
<li>기호 생략 순서: <strong>부호 → 수 → 알파벳순 문자 → 거듭제곱 정리</strong></li>
<li>나눗셈이 섞이면 <strong>분수의 분자·분모</strong>를 먼저 나눠서 생각해요.</li>
<li>성냥개비 규칙은 <strong>처음 개수 + (늘어나는 개수) $\times$ (n−1)</strong> 꼴로 시작하면 실수가 적어요.</li>
</ul>`
      },

      /* ───────── 1. 식의 값 ───────── */
      {
        title: '식의 값',
        body: r`
<p class="lead-line">문자에 구체적인 수를 <strong>대입</strong>해서 계산한 결과가 <strong>식의 값</strong>이에요. 규칙은 단 하나, "문자 자리에 수를 그대로 끼워 넣기"!</p>

<div class="def"><strong class="label">개념</strong>
<p>문자를 사용한 식에서 문자 대신 어떤 수를 넣는 것을 <strong>대입한다</strong>고 해요. 대입해서 계산한 결과를 그 <strong>식의 값</strong>이라고 부르고요.</p>
<div class="formula">$$x=3\ \text{일 때}\quad 2x+1=2\times3+1=7$$</div>
<p>"$x=3$ 일 때 $2x+1$ 의 값은 $7$" 이라고 말해요.</p>
</div>

<div class="def"><strong class="label">대입하는 방법 (순서)</strong>
<ol>
<li>생략된 곱셈 기호 $\times$ 를 <strong>다시 살려요</strong>. ($2x\to2\times x$)</li>
<li>문자 자리에 수를 넣어요. <strong>음수는 반드시 괄호</strong>를 쳐서 넣어요.</li>
<li>거듭제곱 → 곱셈·나눗셈 → 덧셈·뺄셈 순서로 계산해요.</li>
</ol>
<div class="formula">$$a=-2\ \text{일 때}\quad 3a+5=3\times(-2)+5=-6+5=-1$$</div>
</div>

<div class="why"><strong class="label">왜 음수에는 괄호를 칠까?</strong>
<p>$a=-2$ 일 때 $a^2$ 은 $-2^2$ 가 아니라 $(-2)^2=4$ 예요. $-2^2$ 은 "2의 제곱 앞에 마이너스"라서 $-4$ 가 되거든요. 괄호가 없으면 부호가 지수에 영향을 안 받는다고 읽혀서 값이 달라져요. 그래서 <strong>음수는 꼭 괄호</strong>로 감싸서 넣어요.</p>
<p>식 $-a^2$ 도 마찬가지로 $a=-2$ 이면 $-(-2)^2=-4$ 예요. 지수 계산이 먼저이고, 그다음 앞의 마이너스가 붙어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (기본)</strong>
<p class="exq">$a=4$ 일 때, $3a-7$ 의 값을 구하세요.</p>
<div class="exa">
<p>$3a-7=3\times4-7=12-7=5$</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (음수 대입)</strong>
<p class="exq">$a=-3$ 일 때, $2a+5$ 와 $-a^2$ 와 $(-a)^2$ 의 값을 각각 구하세요.</p>
<div class="exa">
<p>$2a+5=2\times(-3)+5=-6+5=-1$</p>
<p>$-a^2=-(-3)^2=-9$ &nbsp; (제곱 먼저: $(-3)^2=9$, 그 앞에 마이너스)</p>
<p>$(-a)^2=\{-(-3)\}^2=3^2=9$</p>
<p><strong>답: $-1,\ -9,\ 9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (문자가 두 개)</strong>
<p class="exq">$x=2,\ y=-1$ 일 때, $3x-2y+xy$ 의 값을 구하세요.</p>
<div class="exa">
<p>$3x-2y+xy=3\times2-2\times(-1)+2\times(-1)$</p>
<p>$=6+2-2=6$</p>
<p><strong>답: $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (분수와 나눗셈)</strong>
<p class="exq">(1) $x=-3$ 일 때 $\dfrac{6}{x}$ 의 값 (2) $x=\dfrac12$ 일 때 $4x-1$ 의 값 (3) $a=\dfrac13,\ b=\dfrac12$ 일 때 $\dfrac1a+\dfrac1b$ 의 값을 구하세요.</p>
<div class="exa">
<p>(1) $\dfrac{6}{-3}=-2$</p>
<p>(2) $4\times\dfrac12-1=2-1=1$</p>
<p>(3) $\dfrac1a=1\div\dfrac13=3$, $\dfrac1b=1\div\dfrac12=2$ 이므로 $3+2=5$ (분수의 역수는 분모·분자를 뒤집어요.)</p>
<p><strong>답: (1) $-2$ (2) $1$ (3) $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (실생활 활용)</strong>
<p class="exq">기온이 $x\ ^{\circ}\text{C}$ 일 때 소리의 속력은 초속 $(331+0.6x)$ m 라고 해요. 기온이 $20\ ^{\circ}\text{C}$ 일 때의 소리의 속력을 구하세요.</p>
<div class="exa">
<p>$x=20$ 을 대입해요. $331+0.6\times20=331+12=343$</p>
<p><strong>답: 초속 $343$ m</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (식을 먼저 정리하기)</strong>
<p class="exq">$a=-2,\ b=3$ 일 때, $2a-3b+ab$ 의 값을 구하세요.</p>
<div class="exa">
<p>$2a-3b+ab=2\times(-2)-3\times3+(-2)\times3$</p>
<p>$=-4-9-6=-19$</p>
<p><strong>답: $-19$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>음수를 괄호 없이 대입: $a=-2$ 일 때 $a^2\to-2^2=-4$ ✗ → $(-2)^2=4$ ✓</li>
<li>$2a$ 에서 $a=3$ 을 대입하고 $23$ 이라고 읽기 ✗ → $2\times3=6$ ✓ (생략된 곱셈 기호를 살려서)</li>
<li>$-a$ 에 $a=-5$ 대입: $-(-5)=5$ ✓ (마이너스가 두 번이면 플러스)</li>
<li>분수에 대입할 때 곱셈과 나눗셈 순서가 뒤바뀌기: $\dfrac{6}{x}$ 는 $6\div x$ 예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>대입 전에 식부터 간단히!</strong> 동류항이 있으면 먼저 정리한 뒤 대입하면 계산이 훨씬 줄어요.</p>
<div class="formula">$$x=-2\text{일 때 }\ 3x+5-x+1=2x+6=2\times(-2)+6=2$$</div>
<ul>
<li>음수는 <strong>"괄호 + 부호"</strong> 로 통째로 넣기. 같은 부호가 연속되면 괄호 속에서 정리: $-(-3)=+3$.</li>
<li>분수가 대입 값일 때는 <strong>분모와 겹치는 약분</strong>을 먼저 찾으세요. 예: $12\times\dfrac13=4$.</li>
<li>검산 요령: 답이 너무 크거나 부호가 이상하면 대입한 수와 부호를 다시 확인해요.</li>
</ul>`
      },

      /* ───────── 2. 다항식의 용어 ───────── */
      {
        title: '다항식의 용어 (항·계수·차수·일차식)',
        body: r`
<p class="lead-line">식을 뜯어서 부르는 이름이 있어요. <strong>항, 계수, 상수항, 차수, 다항식, 단항식, 일차식</strong>. 이 용어를 알아야 문제를 정확히 읽을 수 있어요.</p>

<div class="def"><strong class="label">개념 ① 항, 계수, 상수항</strong>
<p>식 $3x^2-5x+7$ 을 뜯어 볼게요. $+$ 로 이어진 덩어리가 <strong>항</strong>이에요. (빼기는 "$-5x$ 를 더한다"로 생각해요.)</p>
<table>
<tr><th>항</th><th>$3x^2$</th><th>$-5x$</th><th>$7$</th></tr>
<tr><td>이름</td><td>$x^2$ 의 항</td><td>$x$ 의 항</td><td>상수항</td></tr>
<tr><td>계수</td><td>$3$</td><td>$-5$</td><td>—</td></tr>
<tr><td>차수</td><td>$2$</td><td>$1$</td><td>$0$</td></tr>
</table>
<ul>
<li><strong>항</strong>: 수 또는 문자의 곱으로 이루어진 식의 한 덩어리. (이 식은 항이 $3$ 개)</li>
<li><strong>계수</strong>: 문자가 있는 항에서 <strong>문자 앞의 수</strong>. $x^2$ 의 계수는 $3$, $x$ 의 계수는 $-5$. 부호를 포함해요!</li>
<li><strong>상수항</strong>: 문자 없이 <strong>수만 있는 항</strong>. 여기서는 $7$.</li>
<li><strong>차수</strong>: 항에서 <strong>곱해진 문자의 개수</strong>(지수). $3x^2$ 의 차수는 $2$, $-5x$ 의 차수는 $1$.</li>
</ul>
<p>$x$ 만 써 있으면 계수는 $1$, $-x$ 이면 계수는 $-1$ 이에요. ($1$ 을 생략했을 뿐!)</p>
</div>

<div class="def"><strong class="label">개념 ② 단항식과 다항식, 식의 차수</strong>
<ul>
<li><strong>단항식</strong>: 항이 <strong>하나</strong>뿐인 식. 예: $5x,\ -3a^2,\ 7$</li>
<li><strong>다항식</strong>: <strong>항이 한 개 이상</strong>의 합으로 이루어진 식. 단항식도 다항식에 포함되고, 보통은 항이 둘 이상인 식을 말해요. 예: $x+3,\ 2x^2-x+1$</li>
<li><strong>다항식의 차수</strong>: 각 항의 차수 중 <strong>가장 큰 값</strong>. $2x^3-x+4$ 의 차수는 $3$.</li>
</ul>
<p>문자가 분모에 들어간 $\dfrac1x$ 같은 식은 다항식이 <strong>아니에요</strong>.</p>
</div>

<div class="def"><strong class="label">개념 ③ 일차식</strong>
<p><strong>일차식</strong>은 차수가 $1$ 인 다항식이에요. $ax+b$ ($a\ne0$) 꼴이라고 기억하세요.</p>
<div class="formula">$$\text{일차식 예: } 2x-1,\ \ -x+5,\ \ \tfrac12a,\ \ 3x$$</div>
<p>$5$ 처럼 문자가 없는 수만의 식은 차수가 $0$ 이라 일차식이 아니에요. $x^2+x$ 는 차수가 $2$ 라 이차식이에요.</p>
</div>

<div class="why"><strong class="label">정리한 뒤에 차수를 봐요</strong>
<p>$x^2-x^2+x$ 처럼 겉보기에는 $x^2$ 이 있어도, 정리하면 $x$ 하나만 남아요. 그러면 차수는 $1$ 이라서 <strong>일차식</strong>이에요. 차수는 <strong>식을 간단히 정리한 후</strong> 판단해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (항의 개수와 용어)</strong>
<p class="exq">다항식 $4x^2-6x+1$ 에서 (1) 항의 개수 (2) $x^2$ 의 계수 (3) $x$ 의 계수 (4) 상수항 (5) 다항식의 차수를 각각 구하세요.</p>
<div class="exa">
<p>항은 $4x^2,\ -6x,\ 1$ 이므로</p>
<p>(1) $3$ 개 (2) $4$ (3) $-6$ (부호 포함) (4) $1$ (5) 가장 큰 항의 차수 $2$</p>
<p><strong>답: (1) $3$ (2) $4$ (3) $-6$ (4) $1$ (5) $2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (계수와 상수항의 합)</strong>
<p class="exq">다항식 $-2x^2+5x-3$ 에서 $x^2$ 의 계수와 상수항의 합을 구하세요.</p>
<div class="exa">
<p>$x^2$ 의 계수는 $-2$, 상수항은 $-3$ 이므로 합은 $(-2)+(-3)=-5$</p>
<p><strong>답: $-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (일차식 판별)</strong>
<p class="exq">다음 중 $x$ 에 대한 일차식을 모두 고르세요. ① $2x-1$ ② $x^2+x$ ③ $5$ ④ $\dfrac{x}{3}$ ⑤ $\dfrac1x+2$ ⑥ $x^2-x^2+x$</p>
<div class="exa">
<p>① 차수 $1$ ✓</p>
<p>② 차수 $2$ ✗</p>
<p>③ 문자가 없어 차수 $0$ ✗</p>
<p>④ $\dfrac13x$ 이므로 차수 $1$, 분모에 문자는 없어요 ✓</p>
<p>⑤ 분모에 문자가 있어 다항식이 아니에요 ✗</p>
<p>⑥ 정리하면 $x$ 가 되므로 차수 $1$ ✓</p>
<p><strong>답: ①, ④, ⑥</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (일차식이 되는 조건)</strong>
<p class="exq">$(a-4)x^2+(b+2)x+1$ 이 $x$ 에 대한 일차식이 되도록 하는 $a,\ b$ 의 조건을 구하세요.</p>
<div class="exa">
<p>일차식이려면 <strong>$x^2$ 항이 없어져야</strong> 해요: $a-4=0\Rightarrow a=4$</p>
<p>그리고 <strong>$x$ 의 항은 남아 있어야</strong> 해요: $b+2\ne0\Rightarrow b\ne-2$</p>
<p><strong>답: $a=4,\ b\ne-2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (일차식 만들기)</strong>
<p class="exq">$x$ 의 계수가 $-3$, 상수항이 $5$ 인 $x$ 에 대한 일차식을 쓰세요.</p>
<div class="exa">
<p>$ax+b$ 꼴에서 $a=-3,\ b=5$ 이므로 $-3x+5$ 예요.</p>
<p><strong>답: $-3x+5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (동류항이 있는 식의 항 개수)</strong>
<p class="exq">다항식 $3x-2+x+5$ 를 정리하기 전과 정리한 후의 항의 개수를 각각 구하세요.</p>
<div class="exa">
<p>정리 전: $3x,\ -2,\ x,\ 5$ → $4$ 개</p>
<p>정리 후: $4x+3$ → $2$ 개</p>
<p><strong>답: 정리 전 $4$ 개, 정리 후 $2$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>계수에서 부호를 빼먹기: $-5x$ 의 계수는 $5$ ✗ → $-5$ ✓</li>
<li>$x$ 의 계수를 $0$ 이라고 생각하기: $x$ 의 계수는 $1$ 이에요. ($-x$ 의 계수는 $-1$)</li>
<li>상수 $5$ 를 일차식으로 착각하기: 문자가 없으면 차수 $0$ 이에요.</li>
<li>"항의 개수"를 셀 때 $-$ 를 항 밖으로 빼기: $x-3$ 은 항이 $x,\ -3$ 의 $2$ 개예요.</li>
<li>정리하기 전의 $x^2$ 을 보고 이차식이라고 단정하기: 정리해서 사라지면 일차식일 수 있어요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>용어 한눈에 보기</strong></p>
<div class="formula">$$\underbrace{3x^2}_{\text{항}}\ \underbrace{-5x}_{\text{항}}\ \underbrace{+7}_{\text{상수항}}\qquad \text{계수: }3,\ -5\qquad \text{차수: }2$$</div>
<ul>
<li><strong>항은 부호까지 한 덩어리</strong>로 보세요. ($-5x$ 는 부호가 따라 붙은 하나의 항)</li>
<li>일차식 판별 3단계: ① 분모에 문자가 있나? ② 동류항을 정리해도 $x^2$ 이 남나? ③ $x$ 항이 있나?</li>
<li>"이 식이 $x$ 에 대한 일차식이 되려면"은 거의 항상 <strong>$x^2$ 의 계수 $=0$ 이고 $x$ 의 계수 $\ne0$</strong> 이라는 뜻이에요.</li>
</ul>`
      },

      /* ───────── 3. 일차식의 계산 ───────── */
      {
        title: '일차식의 계산',
        body: r`
<p class="lead-line">핵심은 두 가지예요. <strong>① 동류항끼리만 더하고 빼기, ② 분배법칙으로 괄호 풀기.</strong></p>

<div class="def"><strong class="label">개념 ① 동류항</strong>
<p><strong>동류항</strong>은 <strong>문자와 차수가 모두 같은 항</strong>이에요. 계수는 달라도 돼요.</p>
<ul>
<li>$3x$ 와 $-5x$ → 동류항 ✓ (문자 $x$, 차수 $1$)</li>
<li>$2x$ 와 $2y$ → 문자가 달라서 ✗</li>
<li>$x$ 와 $x^2$ → 차수가 달라서 ✗</li>
<li>$4$ 와 $-7$ → 상수항끼리는 동류항 ✓</li>
</ul>
<p>동류항은 <strong>"과일 가게의 같은 과일"</strong>이에요. 사과 3개와 사과 5개는 합쳐 사과 8개로 쓸 수 있지만, 사과 3개와 귤 5개를 합치면 "사과 3개, 귤 5개"일 뿐이에요.</p>
<div class="formula">$$3x+5x=(3+5)x=8x,\qquad 7a-2a=5a$$</div>
</div>

<div class="def"><strong class="label">개념 ② 일차식과 수의 곱셈·나눗셈</strong>
<p><strong>분배법칙</strong>: 괄호 밖의 수를 괄호 안 <strong>모든 항</strong>에 곱해요.</p>
<div class="formula">$$k(ax+b)=kax+kb$$
$$(ax+b)\div k=(ax+b)\times\frac1k=\frac akx+\frac bk$$</div>
<p>음수를 곱하거나 나누면 <strong>모든 항의 부호가 바뀌는 것</strong>에 주의하세요.</p>
</div>

<div class="def"><strong class="label">개념 ③ 일차식의 덧셈과 뺄셈</strong>
<ul>
<li><strong>덧셈</strong> $(+)$: 괄호를 그대로 풀고, 동류항끼리 모아 계산해요.</li>
<li><strong>뺄셈</strong> $(-)$: 괄호 앞이 $-$ 이면 <strong>괄호 안 모든 항의 부호를 반대로</strong> 바꿔서 풀어요.</li>
</ul>
<div class="formula">$$(2x+3)+(x-5)=3x-2$$
$$(2x+3)-(x-5)=2x+3-x+5=x+8$$</div>
</div>

<div class="def"><strong class="label">개념 ④ 분수 꼴의 일차식</strong>
<p>$\dfrac{2x+1}{3}$ 은 $\dfrac23x+\dfrac13$ 이에요. 분모가 다른 두 식을 더할 땐 <strong>통분</strong>해서 분자끼리 정리해요.</p>
<div class="formula">$$\frac{A}{p}+\frac{B}{q}=\frac{qA+pB}{pq}$$</div>
</div>

<div class="why"><strong class="label">왜 괄호 앞의 $-$ 는 부호를 바꿀까?</strong>
<p>$-(x-5)$ 는 $(-1)\times(x-5)$ 예요. 분배법칙으로 $(-1)\times x+(-1)\times(-5)=-x+5$ 가 되죠. 즉 모든 항에 $-1$ 을 곱하니 부호가 전부 반대가 돼요. 실제로 수에서도 $10-(3-2)=10-1=9$ 이고, $10-3+2=9$ 로 같으니까 확인해 볼 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (동류항의 덧셈·뺄셈)</strong>
<p class="exq">$4x-7+2x+3-x$ 를 계산하세요.</p>
<div class="exa">
<p>$x$ 항끼리: $4x+2x-x=5x$</p>
<p>상수항끼리: $-7+3=-4$</p>
<p>합치면 $5x-4$</p>
<p><strong>답: $5x-4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (수 $\times$ 일차식)</strong>
<p class="exq">(1) $3(2x-5)$ (2) $-4(x+2)$ (3) $(6x-9)\div3$ (4) $(4x-6)\div(-2)$ 를 계산하세요.</p>
<div class="exa">
<p>(1) $3\times2x-3\times5=6x-15$</p>
<p>(2) $-4\times x-4\times2=-4x-8$</p>
<p>(3) $\dfrac{6x}{3}-\dfrac93=2x-3$</p>
<p>(4) $\dfrac{4x}{-2}-\dfrac{6}{-2}=-2x+3$</p>
<p><strong>답: (1) $6x-15$ (2) $-4x-8$ (3) $2x-3$ (4) $-2x+3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (괄호가 있는 덧셈·뺄셈)</strong>
<p class="exq">(1) $(3x+2)+(2x-6)$ (2) $(5x-1)-(2x-4)$ 를 계산하세요.</p>
<div class="exa">
<p>(1) 괄호를 풀면 $3x+2+2x-6=5x-4$</p>
<p>(2) 뺄셈은 부호를 바꿔서 $5x-1-2x+4=3x+3$</p>
<p><strong>답: (1) $5x-4$ (2) $3x+3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (분배 후 합치기)</strong>
<p class="exq">$2(3x-1)-3(x-4)$ 를 계산하세요.</p>
<div class="exa">
<p>① 각각 분배: $2(3x-1)=6x-2$, $-3(x-4)=-3x+12$</p>
<p>② 합치기: $6x-2-3x+12=3x+10$</p>
<p><strong>답: $3x+10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (분수 꼴)</strong>
<p class="exq">$\dfrac{x-3}{2}-\dfrac{2x+1}{3}$ 을 계산하세요.</p>
<div class="exa">
<p>분모 $2$ 와 $3$ 의 최소공배수 $6$ 으로 통분해요.</p>
<p>$\dfrac{3(x-3)}{6}-\dfrac{2(2x+1)}{6}=\dfrac{3x-9-4x-2}{6}$</p>
<p>$=\dfrac{-x-11}{6}=-\dfrac16x-\dfrac{11}6$</p>
<p><strong>답: $\dfrac{-x-11}{6}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (중첩 괄호)</strong>
<p class="exq">$3x-\{2-(x+4)\}+2x$ 를 계산하세요.</p>
<div class="exa">
<p>안쪽 괄호부터 풀어요. $2-(x+4)=2-x-4=-x-2$</p>
<p>그러면 $3x-\{-x-2\}+2x=3x+x+2+2x$</p>
<p>$=6x+2$</p>
<p><strong>답: $6x+2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (바르게 계산한 식)</strong>
<p class="exq">어떤 식에서 $2x+3$ 을 빼야 할 것을 잘못하여 더했더니 $5x+1$ 이 되었어요. 바르게 계산한 식을 구하세요.</p>
<div class="exa">
<p>어떤 식을 $A$ 라 하면 잘못된 계산: $A+(2x+3)=5x+1$</p>
<p>$A=(5x+1)-(2x+3)=3x-2$</p>
<p>바른 계산: $A-(2x+3)=(3x-2)-(2x+3)=x-5$</p>
<p><strong>답: $x-5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (□ 구하기)</strong>
<p class="exq">$(4x+7)-(\square)=x+2$ 일 때 $\square$ 에 알맞은 식을 구하세요.</p>
<div class="exa">
<p>$\square=(4x+7)-(x+2)=4x+7-x-2=3x+5$</p>
<p>검산: $(4x+7)-(3x+5)=x+2$ ✓</p>
<p><strong>답: $3x+5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>괄호 앞에 $-$ 가 있을 때 <strong>첫 항만</strong> 부호를 바꾸기: $-(x-5)=-x-5$ ✗ → $-x+5$ ✓</li>
<li>분배할 때 <strong>상수항에 곱하는 것을 빼먹기</strong>: $3(x+2)=3x+2$ ✗ → $3x+6$ ✓</li>
<li>문자와 차수가 다른 항을 합치기: $2x+3x^2=5x^3$ ✗ (동류항이 아니에요)</li>
<li>$x+x=x^2$ 으로 계산하기 ✗ → $x+x=2x$ ✓ (더하기는 계수만 더해요)</li>
<li>음수로 나눌 때 한쪽 항만 부호를 바꾸기: $(4x-6)\div(-2)=-2x-3$ ✗ → $-2x+3$ ✓</li>
</ul>
</div>`,
        tip: r`
<p><strong>분수 일차식의 계산은 통분 → 분자 전개 → 정리</strong> 순서로!</p>
<ul>
<li>빼기 괄호는 <strong>"부호 전부 반대"</strong> 라고 소리 내어 읽으며 푸세요.</li>
<li>$(ax+b)\div k$ 는 $\dfrac{a}{k}x+\dfrac bk$ 로 항마다 따로 나눠도 되고, 분수 $\dfrac{ax+b}{k}$ 로 남겨도 됩니다.</li>
<li>분수 계수를 가진 식에 수를 곱할 땐 <strong>분모와 약분</strong>부터: $6\left(\dfrac{x}{2}-\dfrac13\right)=3x-2$.</li>
<li>중첩 괄호는 <strong>소괄호 $(\ )$ → 중괄호 $\{\ \}$ → 대괄호 $[\ ]$</strong> 순서로 안쪽부터 풀어요.</li>
<li>답이 맞는지 확인하려면 <strong>$x=1$ 같은 쉬운 수를 원래 식과 답에 각각 넣어</strong> 같은 값이 나오는지 보세요.</li>
</ul>`
      },

      /* ───────── 4. (추가) 도형과 규칙에 쓰이는 문자식 ───────── */
      {
        title: '도형·규칙에 쓰이는 문자식',
        body: r`
<p class="lead-line">길이를 문자로 놓으면, 도형의 <strong>둘레와 넓이</strong>도 문자식으로 나타낼 수 있어요. 식을 세운 뒤 값을 대입해 구해요.</p>

<div class="def"><strong class="label">자주 쓰는 도형 공식</strong>
<div class="formula">$$\text{직사각형: 넓이 }ab,\ \ \text{둘레 }2(a+b)$$
$$\text{정사각형: 넓이 }a^2,\ \ \text{둘레 }4a$$
$$\text{삼각형: 넓이 }\frac12ah\ (\text{밑변 }a,\ \text{높이 }h)$$
$$\text{사다리꼴: 넓이 }\frac12(a+b)h\ (\text{윗변 }a,\ \text{아랫변 }b)$$</div>
<p>변의 길이가 문자인 도형이라도 <strong>공식에 문자를 그대로 대입</strong>하면 돼요.</p>
</div>

<div class="def"><strong class="label">규칙 찾기</strong>
<p>도형이나 수가 일정하게 늘어나는 규칙은 <strong>"처음 값 + 늘어나는 양 $\times$ (번호 $-1$)"</strong> 로 식을 세울 수 있어요. 예를 들어 $4,\ 7,\ 10,\ 13,\ \cdots$ 는 처음이 $4$, 매번 $3$ 씩 늘어나므로 $n$ 번째 수는 $4+3(n-1)=3n+1$ 이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (둘레)</strong>
<p class="exq">가로가 $(x+3)$ cm, 세로가 $5$ cm 인 직사각형의 둘레를 $x$ 로 나타내고, $x=2$ 일 때의 값을 구하세요.</p>
<div class="exa">
<p>둘레 $=2\times(\text{가로}+\text{세로})=2\{(x+3)+5\}=2(x+8)=2x+16$(cm)</p>
<p>$x=2$ 이면 $2\times2+16=20$(cm)</p>
<p><strong>답: $(2x+16)$ cm, $x=2$ 일 때 $20$ cm</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (사다리꼴의 넓이)</strong>
<p class="exq">윗변이 $x$ cm, 아랫변이 $(x+4)$ cm, 높이가 $6$ cm 인 사다리꼴의 넓이를 $x$ 로 나타내세요.</p>
<div class="exa">
<p>$\dfrac12\{x+(x+4)\}\times6=3(2x+4)=6x+12$(cm$^2$)</p>
<p><strong>답: $(6x+12)$ cm$^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (정사각형 성냥개비 규칙)</strong>
<p class="exq">성냥개비로 정사각형을 한 줄로 이어 붙여요. 정사각형 $1$ 개: $4$ 개, $2$ 개: $7$ 개, $3$ 개: $10$ 개가 필요해요. 정사각형 $n$ 개를 만들 때 필요한 성냥개비 수와, $n=10$ 일 때의 값을 구하세요.</p>
<div class="exa">
<p>$4,\ 7,\ 10,\ \cdots$ 처음이 $4$, 매번 $3$ 개씩 늘어요.</p>
<p>$4+3(n-1)=3n+1$(개)</p>
<p>$n=10$ 이면 $3\times10+1=31$(개)</p>
<p><strong>답: $(3n+1)$개, $n=10$ 일 때 $31$개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>둘레를 구하면서 괄호 안 가로, 세로를 더한 뒤 $2$ 를 곱하는 것을 빼먹기</li>
<li>삼각형·사다리꼴의 넓이에서 $\dfrac12$ 을 빼먹기</li>
<li>규칙에서 $n-1$ 을 $n$ 으로 써서 처음 값이 틀어지기 → 검산으로 $n=1$ 일 때 처음 값이 맞는지 꼭 확인!</li>
</ul>
</div>`,
        tip: r`
<p>규칙 식은 항상 <strong>$n=1,\ 2,\ 3$ 을 대입해서 처음 개수와 맞는지 확인</strong>하세요. 맞으면 거의 확실해요!</p>
<p>도형이 복잡하면 <strong>작은 도형으로 나눠서 넓이를 더하는</strong> 방법이 가장 안전해요.</p>`
      }
    ],
    examples: [
      {
        q: r`$a=-2,\ b=3$ 일 때, $2a-3b+ab$ 의 값을 구하시오.`,
        a: r`<p>음수는 괄호를 쳐서 대입해요.</p>
<p>$2\times(-2)-3\times3+(-2)\times3=-4-9-6=-19$</p>
<p><strong>답: $-19$</strong></p>`
      },
      {
        q: r`$3(2x-1)-2(x-4)$ 를 계산하시오.`,
        a: r`<p>분배법칙으로 괄호를 풀어요.</p>
<p>$6x-3-2x+8=4x+5$</p>
<p><strong>답: $4x+5$</strong></p>`
      },
      {
        q: r`$(a-4)x^2+(b+2)x+1$ 이 $x$ 에 대한 일차식이 되도록 하는 $a,\ b$ 의 조건을 구하시오.`,
        a: r`<p>$x^2$ 의 계수가 $0$ 이어야 해요: $a-4=0\Rightarrow a=4$</p>
<p>$x$ 의 계수는 $0$ 이 아니어야 해요: $b+2\ne0\Rightarrow b\ne-2$</p>
<p><strong>답: $a=4,\ b\ne-2$</strong></p>`
      },
      {
        q: r`정사각형 모양으로 성냥개비를 한 줄로 이어 붙일 때, 정사각형이 $1$ 개이면 $4$ 개, $2$ 개이면 $7$ 개, $3$ 개이면 $10$ 개가 필요하다. 정사각형 $n$ 개를 만드는 데 필요한 성냥개비의 수를 $n$ 으로 나타내고, $n=20$ 일 때의 값을 구하시오.`,
        a: r`<p>$4+3(n-1)=3n+1$(개)</p>
<p>$n=20$ 이면 $3\times20+1=61$(개)</p>
<p><strong>답: $(3n+1)$개, $61$개</strong></p>`
      },
      {
        q: r`어떤 식에 $2x+3$ 을 더해야 할 것을 잘못하여 뺐더니 $5x+1$ 이 되었다. 바르게 계산한 식을 구하시오.`,
        a: r`<p>어떤 식을 $A$ 라 하면 $A-(2x+3)=5x+1$ 이에요.</p>
<p>$A=(5x+1)+(2x+3)=7x+4$</p>
<p>바른 계산: $A+(2x+3)=(7x+4)+(2x+3)=9x+7$</p>
<p><strong>답: $9x+7$</strong></p>`
      },
      {
        q: r`$\dfrac{x-3}{2}-\dfrac{2x+1}{3}$ 을 계산하시오.`,
        a: r`<p>통분해요: $\dfrac{3(x-3)-2(2x+1)}{6}$</p>
<p>분자를 정리하면 $3x-9-4x-2=-x-11$</p>
<p><strong>답: $\dfrac{-x-11}{6}$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'linear', no: 4, part: '문자와 식', title: '일차방정식',
    summary: '방정식과 항등식, 일차방정식의 풀이, 분수·소수 계수, 활용',
    sections: [
      /* ───────── 0. 방정식과 항등식, 등식의 성질 ───────── */
      {
        title: '방정식과 항등식, 등식의 성질',
        body: r`
<p class="lead-line">방정식은 <strong>"$x$ 가 얼마일 때 양쪽이 같아질까?"</strong> 를 묻는 식이에요. 양쪽이 균형을 이루는 <strong>천칭저울</strong>을 떠올리면 이해가 쉬워요.</p>

<div class="def"><strong class="label">개념 ① 등식</strong>
<p><strong>등식</strong>은 등호 $=$ 를 사용해서 두 식이 같음을 나타낸 식이에요. 등호의 왼쪽을 <strong>좌변</strong>, 오른쪽을 <strong>우변</strong>, 양쪽을 합쳐 <strong>양변</strong>이라고 불러요.</p>
<div class="formula">$$\underbrace{2x+3}_{\text{좌변}}=\underbrace{9}_{\text{우변}}$$</div>
<p>$3+4=7$ 처럼 문자가 없는 등식도 있어요. 등식은 참일 수도 있고 거짓일 수도 있어요. ($3+4=8$ 도 등식이지만 거짓)</p>
</div>

<div class="def"><strong class="label">개념 ② 방정식과 해</strong>
<ul>
<li><strong>방정식</strong>: 미지수(모르는 수 $x$) 의 값에 따라 <strong>참이 되기도 하고 거짓이 되기도 하는 등식</strong>.</li>
<li><strong>해(근)</strong>: 방정식을 <strong>참이 되게 하는 $x$ 의 값</strong>.</li>
<li><strong>방정식을 푼다</strong>: 해를 구하는 것.</li>
</ul>
<p>예) $2x+3=9$ 는 $x=3$ 일 때 $2\times3+3=9$ 로 참, $x=1$ 일 때 $5=9$ 로 거짓. 그래서 해는 $x=3$.</p>
</div>

<div class="def"><strong class="label">개념 ③ 항등식</strong>
<p><strong>항등식</strong>은 $x$ 에 <strong>어떤 값을 넣어도 항상 참</strong>인 등식이에요.</p>
<div class="formula">$$2(x+1)=2x+2,\qquad x+3=3+x$$</div>
<p>정리하면 양변이 완전히 똑같아지는 식이에요. 항등식은 해가 무수히 많아요.</p>
<p>그 반대로 <strong>어떤 $x$ 를 넣어도 거짓</strong>인 식(예: $x+1=x+2$)은 <strong>해가 없는</strong> 방정식이에요.</p>
</div>

<div class="def"><strong class="label">개념 ④ 등식의 성질 (천칭저울의 법칙)</strong>
<svg viewBox="0 0 340 150" width="100%" style="max-width:340px;display:block;margin:8px auto" role="img" aria-label="양쪽 균형이 맞는 천칭저울: 왼쪽 x 더하기 3, 오른쪽 7">
<line x1="170" y1="30" x2="170" y2="132" stroke="currentColor" stroke-width="3"/>
<line x1="100" y1="132" x2="240" y2="132" stroke="currentColor" stroke-width="3"/>
<line x1="60" y1="30" x2="280" y2="30" stroke="currentColor" stroke-width="3"/>
<line x1="60" y1="30" x2="35" y2="82" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="30" x2="85" y2="82" stroke="currentColor" stroke-width="1.5"/>
<line x1="28" y1="82" x2="92" y2="82" stroke="currentColor" stroke-width="3"/>
<line x1="280" y1="30" x2="255" y2="82" stroke="currentColor" stroke-width="1.5"/>
<line x1="280" y1="30" x2="305" y2="82" stroke="currentColor" stroke-width="1.5"/>
<line x1="248" y1="82" x2="312" y2="82" stroke="currentColor" stroke-width="3"/>
<text x="60" y="72" text-anchor="middle" font-size="16" fill="currentColor">x+3</text>
<text x="280" y="72" text-anchor="middle" font-size="16" fill="currentColor">7</text>
<text x="170" y="20" text-anchor="middle" font-size="12" fill="currentColor">균형 (=)</text>
</svg>
<p>양쪽에 똑같은 일을 하면 균형은 깨지지 않아요. 이것이 <strong>등식의 성질</strong>이에요.</p>
<div class="formula">$$a=b\ \Rightarrow\ a+c=b+c$$
$$a=b\ \Rightarrow\ a-c=b-c$$
$$a=b\ \Rightarrow\ ac=bc$$
$$a=b\ \Rightarrow\ \frac ac=\frac bc\quad(c\ne0)$$</div>
<ul>
<li>양변에 <strong>같은 수를 더해도</strong> 등식은 성립해요.</li>
<li>양변에서 <strong>같은 수를 빼도</strong> 성립해요.</li>
<li>양변에 <strong>같은 수를 곱해도</strong> 성립해요.</li>
<li>양변을 <strong>$0$ 이 아닌 같은 수로 나눠도</strong> 성립해요. ($0$ 으로 나누기는 안 돼요!)</li>
</ul>
</div>

<div class="def"><strong class="label">개념 ⑤ 이항과 일차방정식</strong>
<p><strong>이항</strong>은 등식의 성질을 이용해 <strong>한 변에 있는 항을 부호를 바꿔서 다른 변으로 옮기는 것</strong>이에요.</p>
<div class="formula">$$x+5=12\ \Rightarrow\ x=12-5$$</div>
<p>우변의 모든 항을 좌변으로 이항해서 정리했을 때 <strong>$ax+b=0$ ($a\ne0$)</strong> 꼴이 되는 방정식을 <strong>일차방정식</strong>이라고 해요.</p>
<ul>
<li>$3x-6=0$ ✓ 일차방정식</li>
<li>$x^2+x=x^2+2$ : 정리하면 $x-2=0$ ✓ 일차방정식 ($x^2$ 이 사라져요)</li>
<li>$x+3=3+x$ : 정리하면 $0=0$ → <strong>항등식</strong> (일차방정식 아님)</li>
<li>$2x+5=2x+3$ : 정리하면 $2=0$ (거짓) → <strong>해가 없음</strong> (일차방정식 아님)</li>
</ul>
</div>

<div class="why"><strong class="label">왜 이항하면 부호가 바뀔까?</strong>
<p>$x+5=12$ 의 양변에서 $5$ 를 빼면 $x+5-5=12-5$, 즉 $x=12-5$ 가 돼요. 좌변의 $+5$ 가 사라지고 우변에 $-5$ 가 생긴 거죠. 그래서 "항이 반대편으로 건너가면 부호가 바뀐다"라고 편하게 말하는 거예요.</p>
</div>

<div class="def"><strong class="label">개념 ⑥ 항등식의 조건</strong>
<p>$ax+b=cx+d$ 가 $x$ 에 대한 항등식이 되려면 <strong>양변의 $x$ 의 계수끼리, 상수항끼리 같아야</strong> 해요.</p>
<div class="formula">$$ax+b=cx+d\ \text{가 항등식}\iff a=c,\ \ b=d$$</div>
<p>해가 <strong>없으려면</strong> $a=c$ 이면서 $b\ne d$ 여야 하고, 일차방정식이려면 $a\ne c$ 여야 해요. (정리하면 $(a-c)x=d-b$)</p>
</div>

<div class="ex"><strong class="label">예시 1 (해 고르기)</strong>
<p class="exq">$x=-1$ 이 해인 방정식을 모두 고르세요. ① $3x+2=-1$ ② $2x-1=1$ ③ $4-x=5$</p>
<div class="exa">
<p>$x=-1$ 을 넣어 양변이 같은지 확인해요.</p>
<p>① $3\times(-1)+2=-1$ → 우변 $-1$ 과 같아요 ✓</p>
<p>② $2\times(-1)-1=-3$ → 우변 $1$ 과 달라요 ✗</p>
<p>③ $4-(-1)=5$ → 우변 $5$ 와 같아요 ✓</p>
<p><strong>답: ①, ③</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (등식의 성질 이용)</strong>
<p class="exq">등식의 성질을 이용해 $x+5=12$ 를 풀어 보세요. 또 $3x=15$ 를 풀어 보세요.</p>
<div class="exa">
<p>$x+5=12$: 양변에서 $5$ 를 빼면 $x=7$</p>
<p>$3x=15$: 양변을 $3$ 으로 나누면 $x=5$</p>
<p>검산: $7+5=12$ ✓, $3\times5=15$ ✓</p>
<p><strong>답: $x=7$, $x=5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (항등식 고르기)</strong>
<p class="exq">다음 중 항등식인 것을 고르세요. ① $3x+1=x+7$ ② $2(x-1)=2x-2$ ③ $x+4=x+5$</p>
<div class="exa">
<p>① 정리: $2x=6$ → 해가 $x=3$ 하나뿐, 일차방정식</p>
<p>② 우변과 좌변이 $2x-2$ 로 똑같아요 → <strong>항등식</strong></p>
<p>③ 정리: $4=5$ (거짓) → 해가 없어요</p>
<p><strong>답: ②</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (항등식이 되는 상수)</strong>
<p class="exq">$(a-2)x+3=5x+b$ 가 $x$ 에 대한 항등식일 때, $a,\ b$ 의 값을 구하세요.</p>
<div class="exa">
<p>항등식이면 $x$ 의 계수끼리, 상수항끼리 같아요.</p>
<p>$a-2=5\Rightarrow a=7$ , $b=3$</p>
<p>검산: $a=7$ 이면 $5x+3=5x+3$ ✓</p>
<p><strong>답: $a=7,\ b=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (일차방정식이 될 조건)</strong>
<p class="exq">$(a-3)x+4=7$ 이 $x$ 에 대한 일차방정식이 되기 위한 $a$ 의 조건을 구하세요.</p>
<div class="exa">
<p>$x$ 의 계수 $a-3$ 이 $0$ 이면 $0\times x+4=7$ 이 되어 $x$ 가 사라져요.</p>
<p>일차방정식이려면 $a-3\ne0$ 이어야 해요.</p>
<p><strong>답: $a\ne3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (해가 없을 조건)</strong>
<p class="exq">$(a-1)x+5=2x+3$ 의 해가 없을 때, $a$ 의 값을 구하세요.</p>
<div class="exa">
<p>$(a-1-2)x=3-5$, 즉 $(a-3)x=-2$ 로 정리돼요.</p>
<p>해가 없으려면 $x$ 의 계수 $a-3=0$ 이어야 해요 (그러면 $0\times x=-2$ 라서 거짓). 그래서 $a=3$</p>
<p>검산: $a=3$ 이면 $2x+5=2x+3$ → $5=3$ (거짓) ✓ 해가 없음</p>
<p><strong>답: $a=3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>이항할 때 부호를 안 바꾸기: $x+5=12\Rightarrow x=12+5$ ✗ → $x=12-5$ ✓</li>
<li>항등식과 방정식을 구분하지 않기: 방정식은 <strong>특정한 값에서만</strong> 참, 항등식은 <strong>모든 값에서</strong> 참.</li>
<li>양변을 $0$ 으로 나누기. 문자가 들어 있는 수로 나눌 땐 그 수가 $0$ 이 아닌지 확인해야 해요.</li>
<li>해를 검산할 때 <strong>원래 식</strong>이 아니라 이미 변형한 식에 넣어 보기</li>
</ul>
</div>`,
        tip: r`
<p><strong>검산은 "해를 원래 식에 넣어서 좌변 $=$ 우변" 확인!</strong> 어떤 풀이를 썼든 이 한 번으로 실수를 잡을 수 있어요.</p>
<ul>
<li>항등식 문제는 <strong>"계수끼리, 상수끼리 같다"</strong> 한 줄이면 끝!</li>
<li>해가 없음 / 해가 무수히 많음은 <strong>$(\text{계수})\times x=(\text{수})$</strong> 꼴로 정리해서 판단해요.<br>$0\times x=0$ → 항등식, $0\times x=\text{(0이 아닌 수)}$ → 해 없음</li>
<li>식 안의 $x^2$ 같은 항이 양변에서 사라지는지 먼저 보세요. 사라지면 일차방정식이 돼요.</li>
</ul>`
      },

      /* ───────── 1. 일차방정식의 풀이 (이항·괄호) ───────── */
      {
        title: '일차방정식의 풀이 (이항·괄호)',
        body: r`
<p class="lead-line">일차방정식은 <strong>"$x$ 는 왼쪽, 숫자는 오른쪽"</strong>으로 정리한 다음 계수로 나누면 끝이에요. 순서만 외우면 모든 문제가 같은 틀로 풀려요.</p>

<div class="def"><strong class="label">풀이 6단계</strong>
<ol>
<li><strong>괄호가 있으면 분배법칙으로 푼다.</strong></li>
<li>(분수·소수가 있으면 계수를 정수로 바꾼다. → 다음 단원)</li>
<li><strong>$x$ 항은 좌변으로, 상수항은 우변으로 이항한다.</strong></li>
<li><strong>동류항을 정리해</strong> $ax=b$ 꼴로 만든다.</li>
<li><strong>양변을 $a$ 로 나눈다</strong> ($a\ne0$): $x=\dfrac ba$.</li>
<li><strong>검산한다</strong>: 원래 식에 넣어 양변이 같은지 확인.</li>
</ol>
</div>

<div class="why"><strong class="label">왜 이 순서일까?</strong>
<p>목표는 "$x=\square$" 꼴을 만드는 거예요. 천칭저울에서 $x$ 가 든 상자를 한쪽 접시에 모으고(이항), 남은 숫자를 한쪽에 모아서(정리), $x$ 상자 하나의 무게를 구하는(나눗셈) 과정이에요. 괄호는 안에 무엇이 들었는지 모르면 정리할 수 없으니 먼저 풀어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (이항)</strong>
<p class="exq">$3x-7=2x+5$ 를 푸세요.</p>
<div class="exa">
<p>$x$ 항은 좌변, 상수항은 우변으로 이항해요. $3x-2x=5+7$</p>
<p>정리하면 $x=12$</p>
<p>검산: 좌변 $3\times12-7=29$, 우변 $2\times12+5=29$ ✓</p>
<p><strong>답: $x=12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (괄호 풀기)</strong>
<p class="exq">$2(x-3)=x+4$ 를 푸세요.</p>
<div class="exa">
<p>괄호를 풀면 $2x-6=x+4$</p>
<p>이항: $2x-x=4+6$ → $x=10$</p>
<p>검산: 좌변 $2\times(10-3)=14$, 우변 $10+4=14$ ✓</p>
<p><strong>답: $x=10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (괄호가 두 번)</strong>
<p class="exq">$5(x+2)-3(2x-1)=4$ 를 푸세요.</p>
<div class="exa">
<p>괄호를 풀어요: $5x+10-6x+3=4$</p>
<p>좌변 동류항 정리: $-x+13=4$</p>
<p>이항: $-x=4-13=-9$ → 양변에 $-1$ 을 곱해서 $x=9$</p>
<p>검산: $5\times(9+2)-3\times(18-1)=55-51=4$ ✓</p>
<p><strong>답: $x=9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (음수 계수)</strong>
<p class="exq">$-3(x-2)=2x+11$ 을 푸세요.</p>
<div class="exa">
<p>괄호를 풀면 $-3x+6=2x+11$ ($-3$ 을 상수항 $-2$ 에도 곱했어요)</p>
<p>이항: $-3x-2x=11-6$ → $-5x=5$</p>
<p>양변을 $-5$ 로 나누면 $x=-1$</p>
<p>검산: 좌변 $-3\times(-1-2)=9$, 우변 $2\times(-1)+11=9$ ✓</p>
<p><strong>답: $x=-1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (같은 항이 약분되는 경우)</strong>
<p class="exq">$4x-3(x+2)=-1$ 을 푸세요.</p>
<div class="exa">
<p>$4x-3x-6=-1$ → $x-6=-1$ → $x=5$</p>
<p>검산: $4\times5-3\times7=20-21=-1$ ✓</p>
<p><strong>답: $x=5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (두 방정식의 해가 같을 때)</strong>
<p class="exq">두 방정식 $2x+a=x+5$ 와 $3x-1=8$ 의 해가 같을 때, 상수 $a$ 의 값을 구하세요.</p>
<div class="exa">
<p>해를 알 수 있는 쪽부터 풀어요. $3x-1=8\Rightarrow3x=9\Rightarrow x=3$</p>
<p>$x=3$ 을 다른 식에 넣어요. $2\times3+a=3+5$ → $6+a=8$</p>
<p>$a=2$</p>
<p>검산: $2x+2=x+5$ 를 풀면 $x=3$ ✓</p>
<p><strong>답: $a=2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (해에서 상수 구하기)</strong>
<p class="exq">방정식 $2x+m=5x-1$ 의 해가 $x=2$ 일 때, 상수 $m$ 의 값을 구하세요.</p>
<div class="exa">
<p>$x=2$ 를 방정식에 넣으면 $2\times2+m=5\times2-1$ → $4+m=9$</p>
<p>$m=5$</p>
<p>검산: $2x+5=5x-1$ 에서 $6=3x$, $x=2$ ✓</p>
<p><strong>답: $m=5$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>괄호 앞에 음수가 있는데 <strong>첫 항에만</strong> 곱하기: $-3(x-2)=-3x-6$ ✗ → $-3x+6$ ✓</li>
<li>이항 후 $-5x=5$ 에서 $x=5$ 로 쓰기 ✗ → 계수 $-5$ 로 나눠서 $x=-1$ ✓</li>
<li>$3x=12$ 에서 $x=12-3$ 으로 계산하기 ✗ → 곱해진 수는 <strong>나눠야</strong> 해요. $x=12\div3=4$ ✓</li>
<li>이항하기 전에 동류항을 정리하다 항을 빠뜨리기. 하나씩 줄을 바꿔서 차분히 써 보세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>계수가 음수일 때는 양변에 $-1$ 을 곱해서</strong> $x$ 의 계수를 양수로 만들면 실수가 줄어요.</p>
<div class="formula">$$-x=-9\ \Rightarrow\ x=9,\qquad -5x=5\ \Rightarrow\ x=-1$$</div>
<ul>
<li>식을 풀 때 <strong>등호를 세로로 맞춰 쓰면</strong> 한 줄씩 변하는 과정이 보여서 실수가 줄어요.</li>
<li>$x$ 항이 양변에 있으면 <strong>계수가 큰 쪽의 $x$ 항을 그대로 두는 쪽</strong>으로 이항하면 음수 계수가 덜 나와요.</li>
<li>해가 소수나 분수여도 놀라지 마세요. $x=\dfrac{b}{a}$ 가 기약분수가 되도록 약분만 해 주면 돼요.</li>
</ul>`
      },

      /* ───────── 2. 분수·소수 계수, 비례식 ───────── */
      {
        title: '분수·소수 계수의 방정식과 비례식',
        body: r`
<p class="lead-line">분수나 소수가 있으면 계산이 까다로워요. 그럴 땐 <strong>양변에 적당한 수를 곱해서 계수를 모두 정수로</strong> 바꿔 주면 간단해져요.</p>

<div class="def"><strong class="label">개념 ① 분수가 있는 방정식</strong>
<p>양변에 <strong>분모들의 최소공배수</strong>를 곱해 분모를 없애요. 이때 <strong>정수인 항에도 빠짐없이</strong> 곱해야 해요.</p>
<div class="formula">$$\frac x2+\frac x3=5\ \xrightarrow{\ \times6\ }\ 3x+2x=30$$</div>
</div>

<div class="def"><strong class="label">개념 ② 소수가 있는 방정식</strong>
<p>양변에 $10,\ 100,\ 1000$ 을 곱해서 소수를 정수로 만들어요. 소수점 아래 자릿수가 가장 많은 쪽에 맞춰요.</p>
<div class="formula">$$0.3x-0.5=0.1x+0.7\ \xrightarrow{\ \times10\ }\ 3x-5=x+7$$</div>
</div>

<div class="def"><strong class="label">개념 ③ 비례식을 포함한 방정식</strong>
<p>비례식 $a:b=c:d$ 에서 바깥쪽 두 항(<strong>외항</strong>) $a,\ d$ 의 곱과 안쪽 두 항(<strong>내항</strong>) $b,\ c$ 의 곱은 같아요.</p>
<div class="formula">$$a:b=c:d\ \Rightarrow\ ad=bc$$</div>
</div>

<div class="why"><strong class="label">왜 "외항의 곱 $=$ 내항의 곱"일까?</strong>
<p>$a:b=c:d$ 는 $\dfrac ab=\dfrac cd$ 와 같은 말이에요. 양변에 $bd$ 를 곱하면 $\dfrac ab\times bd=\dfrac cd\times bd$ 에서 $ad=bc$ 가 나와요. 비례식은 결국 분수 방정식이라서 같은 방법이 통해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (분수 계수)</strong>
<p class="exq">$\dfrac x2+\dfrac x3=5$ 를 푸세요.</p>
<div class="exa">
<p>$2$ 와 $3$ 의 최소공배수는 $6$. 양변에 $6$ 을 곱해요.</p>
<p>$6\times\dfrac x2+6\times\dfrac x3=6\times5$ → $3x+2x=30$ → $5x=30$ → $x=6$</p>
<p>검산: $\dfrac62+\dfrac63=3+2=5$ ✓</p>
<p><strong>답: $x=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (정수항에도 곱하기)</strong>
<p class="exq">$\dfrac{x+1}{2}=\dfrac{x-1}{3}+1$ 을 푸세요.</p>
<div class="exa">
<p>양변에 $6$ 을 곱해요. 우변의 $1$ 에도 곱해야 해요! $3(x+1)=2(x-1)+6$</p>
<p>괄호를 풀면 $3x+3=2x-2+6=2x+4$</p>
<p>이항: $3x-2x=4-3$ → $x=1$</p>
<p>검산: 좌변 $\dfrac22=1$, 우변 $\dfrac03+1=1$ ✓</p>
<p><strong>답: $x=1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (소수 계수)</strong>
<p class="exq">$0.3x-0.5=0.1x+0.7$ 을 푸세요.</p>
<div class="exa">
<p>소수 첫째 자리까지 있으므로 양변에 $10$ 을 곱해요. $3x-5=x+7$</p>
<p>$3x-x=7+5$ → $2x=12$ → $x=6$</p>
<p>검산: 좌변 $0.3\times6-0.5=1.8-0.5=1.3$, 우변 $0.1\times6+0.7=1.3$ ✓</p>
<p><strong>답: $x=6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (소수 둘째 자리)</strong>
<p class="exq">$0.25x-0.1=0.15x+0.3$ 을 푸세요.</p>
<div class="exa">
<p>소수 둘째 자리까지 있으므로 양변에 $100$ 을 곱해요. $25x-10=15x+30$</p>
<p>$10x=40$ → $x=4$</p>
<p>검산: 좌변 $0.25\times4-0.1=0.9$, 우변 $0.15\times4+0.3=0.9$ ✓</p>
<p><strong>답: $x=4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (소수와 분수가 섞인 경우)</strong>
<p class="exq">$0.3x-\dfrac12=\dfrac x5$ 를 푸세요.</p>
<div class="exa">
<p>$0.3x=\dfrac{3}{10}x$ 이므로 분모의 최소공배수는 $10$. 양변에 $10$ 을 곱해요.</p>
<p>$3x-5=2x$ → $x=5$</p>
<p>검산: 좌변 $0.3\times5-0.5=1$, 우변 $\dfrac55=1$ ✓</p>
<p><strong>답: $x=5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (비례식)</strong>
<p class="exq">(1) $x:6=4:3$ 을 푸세요. (2) $(x+2):5=(x+1):4$ 를 푸세요.</p>
<div class="exa">
<p>(1) 외항의 곱 $=$ 내항의 곱: $3x=24$ → $x=8$</p>
<p>(2) $4(x+2)=5(x+1)$ → $4x+8=5x+5$ → $x=3$</p>
<p>검산 (2): $5:5=4:4$ ✓</p>
<p><strong>답: (1) $x=8$ (2) $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (비율이 같다는 조건)</strong>
<p class="exq">$(x+1):(x-1)=3:1$ 일 때 $x$ 의 값을 구하세요.</p>
<div class="exa">
<p>외항의 곱 $=$ 내항의 곱: $(x+1)\times1=3(x-1)$</p>
<p>$x+1=3x-3$ → $4=2x$ → $x=2$</p>
<p>검산: $3:1=3:1$ ✓</p>
<p><strong>답: $x=2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>분모를 없애려고 곱할 때 <strong>정수 항에는 곱하지 않기</strong>: $\dfrac{x+1}{2}=\dfrac{x-1}{3}+1$ 에서 $3(x+1)=2(x-1)+1$ ✗ → $+6$ ✓</li>
<li>분자가 두 항일 때 <strong>괄호</strong>를 안 치기: $6\times\dfrac{x-1}{3}=2x-1$ ✗ → $2(x-1)$ ✓</li>
<li>소수와 정수가 섞였을 때 소수에만 $10$ 곱하고 정수에는 곱하지 않기</li>
<li>비례식에서 외항·내항을 헷갈려 <strong>대각선이 아닌 위치</strong>끼리 곱하기</li>
</ul>
</div>`,
        tip: r`
<p><strong>분모가 여러 개면 최소공배수!</strong> 최소공배수를 곱하면 한 번에 모든 분모가 사라져요. (너무 큰 수를 곱해도 정답은 같지만 계산이 힘들어져요.)</p>
<ul>
<li>소수 → 분수가 쉽게 보이면(예: $0.5=\dfrac12$) 분수로 바꿔서 같은 분모를 만들어도 좋아요.</li>
<li>$(x+a)/p=(cx+d)/q$ 꼴은 <strong>가위질(교차곱)</strong>: $q(x+a)=p(cx+d)$ 로 바로 정리해도 같은 결과예요.</li>
<li>분수 방정식에서 계산이 틀리지 않았는지 확인하는 가장 빠른 방법은 <strong>$x$ 를 원래 식에 넣어 양변이 같은지 보는 것</strong>이에요.</li>
</ul>`
      },

      /* ───────── 3. 일차방정식의 활용 ───────── */
      {
        title: '일차방정식의 활용',
        body: r`
<p class="lead-line">문장으로 된 문제를 <strong>식으로 번역</strong>하는 것이 핵심이에요. "구하려는 것을 $x$ 로 놓고, 같은 것 두 개를 찾아서 $=$ 로 연결"하세요.</p>

<div class="def"><strong class="label">풀이 5단계</strong>
<ol>
<li><strong>미지수 정하기</strong>: 구하려는 것을 $x$ 로 놓는다. (단위를 같이 생각하기)</li>
<li><strong>방정식 세우기</strong>: 문제에서 <strong>같은 양을 두 가지로 나타내</strong> 등호로 연결한다.</li>
<li><strong>방정식 풀기</strong>.</li>
<li><strong>검토하기</strong>: 구한 해가 문제의 조건(자연수, 양수, 정수 등)에 맞는지 확인한다.</li>
<li><strong>답 쓰기</strong>: 단위와 함께.</li>
</ol>
</div>

<div class="def"><strong class="label">자주 나오는 관계식</strong>
<table>
<tr><th>유형</th><th>핵심 관계</th></tr>
<tr><td>어떤 수</td><td>"어떤 수의 3배에서 5를 뺀 수" $\Rightarrow 3x-5$</td></tr>
<tr><td>물건값</td><td>(단가) $\times$ (개수) 의 합 $=$ 전체 금액</td></tr>
<tr><td>나이</td><td>$x$ 년 후: (현재 나이) $+\ x$</td></tr>
<tr><td>과부족</td><td>학생 수 $x$ 에 대해 (나누어 준 수) $+$ 남은 수 $=$ 전체</td></tr>
<tr><td>도형</td><td>둘레·넓이 공식</td></tr>
<tr><td>거리·속력·시간</td><td>$\text{거리}=\text{속력}\times\text{시간},\ \text{시간}=\dfrac{\text{거리}}{\text{속력}}$</td></tr>
<tr><td>일의 양</td><td>전체 일의 양을 $1$ 로 놓고 하루에 하는 일의 양을 분수로</td></tr>
<tr><td>원가·정가</td><td>정가 $=$ 원가 $\times\left(1+\dfrac{p}{100}\right)$, 할인가 $=$ 정가 $\times\left(1-\dfrac{q}{100}\right)$</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 1 (어떤 수)</strong>
<p class="exq">어떤 수의 $3$ 배에서 $5$ 를 뺀 값이 $16$ 이에요. 어떤 수를 구하세요.</p>
<div class="exa">
<p>어떤 수를 $x$ 라 하면 $3x-5=16$</p>
<p>$3x=21$ → $x=7$</p>
<p>검산: $3\times7-5=16$ ✓</p>
<p><strong>답: $7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (물건값)</strong>
<p class="exq">한 자루에 $500$ 원인 연필 $x$ 자루와 한 개에 $300$ 원인 지우개 $4$ 개를 샀더니 모두 $3700$ 원이었어요. 연필은 몇 자루를 샀나요?</p>
<div class="exa">
<p>$500x+300\times4=3700$ → $500x+1200=3700$</p>
<p>$500x=2500$ → $x=5$</p>
<p>검산: $500\times5+1200=3700$ ✓</p>
<p><strong>답: $5$ 자루</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (나이)</strong>
<p class="exq">현재 아버지의 나이는 $42$ 세, 아들의 나이는 $12$ 세예요. 몇 년 후에 아버지의 나이가 아들의 나이의 $3$ 배가 될까요?</p>
<div class="exa">
<p>$x$ 년 후라 하면 아버지 $42+x$, 아들 $12+x$ 이므로 $42+x=3(12+x)$</p>
<p>$42+x=36+3x$ → $6=2x$ → $x=3$</p>
<p>검산: $3$ 년 후 아버지 $45$ 세, 아들 $15$ 세 → $45=3\times15$ ✓</p>
<p><strong>답: $3$ 년 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (과부족)</strong>
<p class="exq">학생들에게 공책을 $3$ 권씩 나누어 주면 $8$ 권이 남고, $5$ 권씩 나누어 주면 $4$ 권이 부족해요. 학생 수를 구하세요.</p>
<div class="exa">
<p>학생 수를 $x$ 명이라 하고, 전체 공책 수를 두 가지로 나타내요.</p>
<p>$3x+8=5x-4$ (남으면 더하고, 부족하면 빼요)</p>
<p>$12=2x$ → $x=6$</p>
<p>검산: 공책 $3\times6+8=26$ 권, $5\times6-4=26$ 권 ✓</p>
<p><strong>답: $6$ 명</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (도형)</strong>
<p class="exq">가로의 길이가 세로의 길이보다 $4$ cm 더 긴 직사각형의 둘레의 길이가 $36$ cm 일 때, 가로의 길이를 구하세요.</p>
<div class="exa">
<p>세로를 $x$ cm 라 하면 가로는 $(x+4)$ cm. 둘레: $2\{x+(x+4)\}=36$</p>
<p>$2(2x+4)=36$ → $4x+8=36$ → $x=7$</p>
<p>세로 $7$ cm, 가로는 $7+4=11$ cm. 검산: $2(7+11)=36$ ✓</p>
<p><strong>답: $11$ cm</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (같은 개수)</strong>
<p class="exq">한 개에 $300$ 원인 과자와 한 개에 $200$ 원인 사탕을 같은 개수만큼 샀더니 $2500$ 원이었어요. 과자는 몇 개 샀나요?</p>
<div class="exa">
<p>같은 개수를 $x$ 라 하면 $300x+200x=2500$ → $500x=2500$ → $x=5$</p>
<p><strong>답: $5$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (속력: 왕복)</strong>
<p class="exq">등산을 하는데 올라갈 때는 시속 $2$ km, 내려올 때는 같은 길을 시속 $3$ km 로 걸어서 모두 $5$ 시간이 걸렸어요. 올라간 거리를 구하세요.</p>
<div class="exa">
<p>올라간 거리를 $x$ km 라 하면 시간 $=\dfrac{\text{거리}}{\text{속력}}$ 이므로</p>
<p>올라갈 때 $\dfrac x2$ 시간, 내려올 때 $\dfrac x3$ 시간 → $\dfrac x2+\dfrac x3=5$</p>
<p>양변에 $6$ 을 곱하면 $3x+2x=30$ → $x=6$</p>
<p>검산: $\dfrac62+\dfrac63=3+2=5$ ✓</p>
<p><strong>답: $6$ km</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (일의 양)</strong>
<p class="exq">어떤 일을 하는 데 갑은 $6$ 일, 을은 $3$ 일이 걸려요. 두 사람이 함께 하면 며칠이 걸리나요?</p>
<div class="exa">
<p>전체 일의 양을 $1$ 이라 하면 하루에 갑은 $\dfrac16$, 을은 $\dfrac13$ 만큼 해요.</p>
<p>함께 $x$ 일 걸린다고 하면 $\left(\dfrac16+\dfrac13\right)x=1$ → $\dfrac12x=1$ → $x=2$</p>
<p><strong>답: $2$ 일</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (원가·정가)</strong>
<p class="exq">원가가 $x$ 원인 물건에 $30\%$ 의 이익을 붙여 정가를 정하고, 정가에서 $2000$ 원을 할인하여 팔았더니 원가의 $10\%$ 의 이익이 생겼어요. 원가를 구하세요.</p>
<div class="exa">
<p>정가 $=x\left(1+\dfrac{30}{100}\right)=1.3x$ (원)</p>
<p>판매 가격 $=1.3x-2000$, 이것이 원가의 $1.1$ 배이므로 $1.3x-2000=1.1x$</p>
<p>$0.2x=2000$ → $x=10000$</p>
<p>검산: 정가 $13000$ 원, 판매 $11000$ 원 $=10000\times1.1$ ✓</p>
<p><strong>답: $10000$ 원</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (마주 보고 출발)</strong>
<p class="exq">$840$ m 떨어진 두 지점에서 철수와 영희가 서로 마주 보고 동시에 출발해요. 철수는 분속 $60$ m, 영희는 분속 $80$ m 로 걸을 때, 두 사람은 몇 분 후에 만나나요?</p>
<div class="exa">
<p>만날 때까지 $x$ 분이 걸린다고 하면 철수가 간 거리 $60x$, 영희가 간 거리 $80x$.</p>
<p>둘이 간 거리의 합이 $840$ m 이므로 $60x+80x=840$ → $140x=840$ → $x=6$</p>
<p>검산: $60\times6+80\times6=360+480=840$ ✓</p>
<p><strong>답: $6$ 분 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 11 (따라잡기)</strong>
<p class="exq">동생이 분속 $50$ m 로 집을 출발한 지 $10$ 분 후에 형이 같은 길을 분속 $75$ m 로 따라갔어요. 형이 출발한 지 몇 분 후에 동생을 만날까요?</p>
<div class="exa">
<p>형이 출발한 지 $x$ 분 후에 만난다고 하면 형이 간 거리는 $75x$, 동생은 $(x+10)$ 분 동안 걸었으니 $50(x+10)$.</p>
<p>같은 지점에서 만나므로 $75x=50(x+10)$ → $75x=50x+500$ → $25x=500$ → $x=20$</p>
<p>검산: 형 $75\times20=1500$ m, 동생 $50\times30=1500$ m ✓</p>
<p><strong>답: $20$ 분 후</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>미지수를 정할 때 <strong>무엇을 $x$ 로 놓았는지 쓰지 않아서</strong> 답을 구할 때 헷갈리기 (예: $x$ 가 세로인데 가로를 답으로 쓰기)</li>
<li>속력·시간·거리의 <strong>단위 통일</strong>을 하지 않기: 분과 시간, m 와 km 를 섞지 마세요.</li>
<li>과부족에서 <strong>남을 때와 부족할 때의 부호</strong>를 반대로 쓰기</li>
<li>구한 해가 <strong>자연수가 아닌데도</strong> (예: $2.5$ 명) 답으로 쓰기. 검토 단계를 빼먹지 마세요.</li>
<li>비율($\%$)을 소수로 바꿀 때 실수하기: $30\%=0.3$, $5\%=0.05$</li>
</ul>
</div>`,
        tip: r`
<p><strong>"같은 것 두 개 찾기"</strong>가 방정식의 열쇠예요.</p>
<ul>
<li>과부족: <strong>전체 개수를 두 방법으로</strong> 나타내기</li>
<li>마주 보고 출발: <strong>간 거리의 합 $=$ 전체 거리</strong></li>
<li>따라잡기: <strong>두 사람이 간 거리 $=$ 같다</strong></li>
<li>왕복: <strong>가는 시간 $+$ 오는 시간 $=$ 전체 시간</strong>, 또는 거리가 같다</li>
<li>일의 양: <strong>(한 사람이 하루에 하는 일의 양) $\times$ (일한 날수) 의 합 $=1$</strong></li>
</ul>
<p>표를 그려서 정리하면 식 세우기가 훨씬 쉬워져요.</p>
<table>
<tr><th></th><th>속력</th><th>시간</th><th>거리</th></tr>
<tr><td>형</td><td>$75$</td><td>$x$</td><td>$75x$</td></tr>
<tr><td>동생</td><td>$50$</td><td>$x+10$</td><td>$50(x+10)$</td></tr>
</table>`
      },

      /* ───────── 4. (추가) 일차방정식 풀이 총정리 ───────── */
      {
        title: '일차방정식 문제 유형 총정리',
        body: r`
<p class="lead-line">어떤 모양의 방정식이 나와도 <strong>"괄호 → 분수·소수 → 이항 → 정리 → 나누기 → 검산"</strong> 이 6단계로 풀 수 있어요.</p>

<div class="def"><strong class="label">유형별 첫 걸음</strong>
<table>
<tr><th>보이는 모양</th><th>첫 걸음</th></tr>
<tr><td>괄호가 있다</td><td>분배법칙으로 푼다 (음수는 모든 항 부호 변경)</td></tr>
<tr><td>분수가 있다</td><td>분모들의 최소공배수를 양변에 곱한다</td></tr>
<tr><td>소수가 있다</td><td>$10,\ 100$ 을 곱한다</td></tr>
<tr><td>비례식이다</td><td>외항의 곱 $=$ 내항의 곱</td></tr>
<tr><td>정리했더니 $0=0$</td><td>항등식 (해가 무수히 많다)</td></tr>
<tr><td>정리했더니 $0=(\text{0이 아닌 수})$</td><td>해가 없다</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 1 (한꺼번에 나오는 유형)</strong>
<p class="exq">$\dfrac{2(x-1)}{3}-0.5x=1$ 을 푸세요.</p>
<div class="exa">
<p>$0.5x=\dfrac x2$ 이고 분모의 최소공배수는 $6$. 양변에 $6$ 을 곱해요.</p>
<p>$4(x-1)-3x=6$ → $4x-4-3x=6$ → $x-4=6$ → $x=10$</p>
<p>검산: $\dfrac{2\times9}{3}-0.5\times10=6-5=1$ ✓</p>
<p><strong>답: $x=10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (정리 후 판단)</strong>
<p class="exq">$3(x+2)=3x+6$ 의 해를 구하세요.</p>
<div class="exa">
<p>좌변: $3x+6$. 우변과 똑같아요. 즉 항등식이에요.</p>
<p>$x$ 에 어떤 수를 넣어도 항상 참이므로 해가 무수히 많아요.</p>
<p><strong>답: 해가 무수히 많다 (항등식)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (해가 없는 경우)</strong>
<p class="exq">$2(x-1)=2x+3$ 의 해를 구하세요.</p>
<div class="exa">
<p>$2x-2=2x+3$ → $-2=3$ (거짓)</p>
<p><strong>답: 해가 없다</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$0=0$ 이 나왔는데 "$x=0$" 이라고 답하기 → 항등식이에요.</li>
<li>$-2=3$ 같은 모순이 나왔는데 계산 실수로 여기고 계속 다시 풀기 → 이건 "해가 없음"일 수 있어요.</li>
</ul>
</div>`,
        tip: r`
<p>풀이가 끝나면 <strong>마지막 줄에 답을 $x=\square$ 꼴</strong>로 쓰고, <strong>검산 한 줄</strong>을 꼭 적는 습관을 들이세요.</p>`
      }
    ],
    examples: [
      {
        q: r`$3x-7=2x+5$ 를 푸시오.`,
        a: r`<p>$x$ 항을 좌변으로, 상수항을 우변으로 이항해요: $3x-2x=5+7$</p>
<p>$x=12$</p>
<p>검산: $3\times12-7=29,\ 2\times12+5=29$ ✓</p>
<p><strong>답: $x=12$</strong></p>`
      },
      {
        q: r`$5(x+2)-3(2x-1)=4$ 를 푸시오.`,
        a: r`<p>괄호를 풀면 $5x+10-6x+3=4$ → $-x+13=4$</p>
<p>$-x=-9$ → $x=9$</p>
<p>검산: $5\times11-3\times17=55-51=4$ ✓</p>
<p><strong>답: $x=9$</strong></p>`
      },
      {
        q: r`$\dfrac{x+1}{2}=\dfrac{x-1}{3}+1$ 을 푸시오.`,
        a: r`<p>양변에 $6$ 을 곱해요: $3(x+1)=2(x-1)+6$</p>
<p>$3x+3=2x+4$ → $x=1$</p>
<p>검산: 좌변 $1$, 우변 $0+1=1$ ✓</p>
<p><strong>답: $x=1$</strong></p>`
      },
      {
        q: r`$0.3x-0.5=0.1x+0.7$ 을 푸시오.`,
        a: r`<p>양변에 $10$ 을 곱하면 $3x-5=x+7$</p>
<p>$2x=12$ → $x=6$</p>
<p><strong>답: $x=6$</strong></p>`
      },
      {
        q: r`학생들에게 공책을 $3$ 권씩 나누어 주면 $8$ 권이 남고, $5$ 권씩 나누어 주면 $4$ 권이 부족하다. 학생 수를 구하시오.`,
        a: r`<p>학생 수를 $x$ 명이라 하면 $3x+8=5x-4$</p>
<p>$12=2x$ → $x=6$</p>
<p>검산: 공책 수 $26$ 권으로 같아요 ✓</p>
<p><strong>답: $6$ 명</strong></p>`
      },
      {
        q: r`동생이 분속 $50$ m 로 집을 출발한 지 $10$ 분 후에 형이 같은 길을 분속 $75$ m 로 따라갔다. 형이 출발한 지 몇 분 후에 동생을 만나는가?`,
        a: r`<p>형이 출발한 지 $x$ 분 후에 만난다고 하면 $75x=50(x+10)$</p>
<p>$25x=500$ → $x=20$</p>
<p>검산: 형 $1500$ m, 동생 $50\times30=1500$ m ✓</p>
<p><strong>답: $20$ 분 후</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'coordinate', no: 5, part: '좌표평면과 그래프', title: '좌표평면과 그래프',
    summary: '순서쌍과 좌표평면, 그래프 읽기, 정비례 y=ax 와 반비례 y=a/x',
    sections: [
      /* ───────── 0. 순서쌍과 좌표평면 ───────── */
      {
        title: '순서쌍과 좌표평면',
        body: r`
<p class="lead-line">좌표는 "주소"예요. $x$ 좌표(가로)를 먼저, $y$ 좌표(세로)를 나중에 쓴 $(x,\ y)$ 만 알면 평면 위의 어떤 점도 정확히 찾을 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p>영화관에서 "C열 7번"이라고 하면 좌석이 딱 한 곳으로 정해지죠? 평면 위의 점도 두 수를 짝지어 위치를 말할 수 있어요.</p>
<ul>
<li><strong>순서쌍</strong>: 순서를 생각해서 두 수를 짝지어 $(a,\ b)$ 로 나타낸 것. 순서가 중요해서 $(2,\ 5)$ 와 $(5,\ 2)$ 는 서로 <strong>다른</strong> 점이에요.</li>
<li><strong>좌표축</strong>: 가로로 놓인 수직선을 <strong>$x$ 축</strong>, 세로로 놓인 수직선을 <strong>$y$ 축</strong>이라 하고, 두 축이 만나는 점을 <strong>원점</strong> $O$ 라 해요. 원점의 좌표는 $(0,\ 0)$ 이에요.</li>
<li><strong>좌표평면</strong>: 좌표축이 그려져 있는 평면.</li>
<li><strong>점의 좌표</strong>: 점 $P$ 에서 $x$ 축에 수직으로 내린 선이 가리키는 수 $a$ 를 $x$ 좌표, $y$ 축에 수직으로 내린 선이 가리키는 수 $b$ 를 $y$ 좌표라 하고, $P(a,\ b)$ 로 써요.</li>
</ul>
</div>

<div class="def"><strong class="label">사분면</strong>
<p>좌표축은 좌표평면을 <strong>네 부분</strong>으로 나눠요. 오른쪽 위부터 반시계 방향으로 제1, 2, 3, 4 사분면이라 불러요. <strong>좌표축 위의 점은 어느 사분면에도 속하지 않아요.</strong></p>
</div>

<svg viewBox="0 0 240 220" width="260" role="img" aria-label="네 사분면과 각 사분면에서 x, y 좌표의 부호" style="display:block;margin:10px auto;color:inherit">
<line x1="10" y1="110" x2="230" y2="110" stroke="currentColor" stroke-width="1.6"/>
<line x1="120" y1="10" x2="120" y2="210" stroke="currentColor" stroke-width="1.6"/>
<polygon points="230,110 222,106 222,114" fill="currentColor"/>
<polygon points="120,10 116,18 124,18" fill="currentColor"/>
<text x="232" y="126" font-size="13" fill="currentColor">x</text>
<text x="126" y="16" font-size="13" fill="currentColor">y</text>
<text x="106" y="124" font-size="12" fill="currentColor">O</text>
<text x="170" y="60" font-size="13" text-anchor="middle" fill="currentColor">제1사분면</text>
<text x="170" y="78" font-size="12" text-anchor="middle" fill="currentColor">(+, +)</text>
<text x="70" y="60" font-size="13" text-anchor="middle" fill="currentColor">제2사분면</text>
<text x="70" y="78" font-size="12" text-anchor="middle" fill="currentColor">(−, +)</text>
<text x="70" y="160" font-size="13" text-anchor="middle" fill="currentColor">제3사분면</text>
<text x="70" y="178" font-size="12" text-anchor="middle" fill="currentColor">(−, −)</text>
<text x="170" y="160" font-size="13" text-anchor="middle" fill="currentColor">제4사분면</text>
<text x="170" y="178" font-size="12" text-anchor="middle" fill="currentColor">(+, −)</text>
</svg>

<div class="formula">
$$\text{제1사분면: } x\gt0,\ y\gt0\qquad \text{제2사분면: } x\lt0,\ y\gt0$$
$$\text{제3사분면: } x\lt0,\ y\lt0\qquad \text{제4사분면: } x\gt0,\ y\lt0$$
$$x\text{ 축 위의 점: } (a,\ 0)\qquad y\text{ 축 위의 점: } (0,\ b)$$
</div>
<ul>
<li>$x$ 축 위의 점은 높이가 $0$ 이라 $y$ 좌표가 $0$, $y$ 축 위의 점은 $x$ 좌표가 $0$ 이에요. 헷갈리면 "$x$ 축 위에 있으면 $y=0$" 이라고 외우세요.</li>
</ul>

<div class="def"><strong class="label">대칭이동</strong>
<p>점을 "거울"에 비춘 점의 좌표는 규칙이 아주 간단해요. <strong>바뀌는 것만</strong> 부호가 바뀌어요.</p>
<table>
<tr><th>대칭의 기준</th><th>점 $(a,\ b)$ 의 대칭점</th><th>바뀌는 것</th></tr>
<tr><td>$x$ 축</td><td>$(a,\ -b)$</td><td>$y$ 좌표의 부호</td></tr>
<tr><td>$y$ 축</td><td>$(-a,\ b)$</td><td>$x$ 좌표의 부호</td></tr>
<tr><td>원점</td><td>$(-a,\ -b)$</td><td>둘 다</td></tr>
</table>
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$x$ 축을 거울이라고 생각해 봐요. 거울에 비친 점은 거울에서 같은 거리만큼 반대쪽에 있어요. 그러니 가로 위치($x$ 좌표)는 그대로이고, 세로 위치만 위아래가 뒤집혀서 $y$ 좌표의 부호가 바뀌어요. 원점에 대한 대칭은 $x$ 축 대칭을 한 뒤 $y$ 축 대칭을 또 한 것과 같아서 두 부호가 모두 바뀌고요.</p>
</div>

<div class="def"><strong class="label">거리와 넓이 구하기</strong>
<ul>
<li>두 점의 $y$ 좌표가 같으면 (가로 선) 거리 $=|x\text{ 좌표의 차}|$, $x$ 좌표가 같으면 (세로 선) 거리 $=|y\text{ 좌표의 차}|$.</li>
<li>점 $(a,\ b)$ 에서 <strong>$x$ 축까지의 거리는 $|b|$</strong>, <strong>$y$ 축까지의 거리는 $|a|$</strong> 예요. (축까지의 거리는 "<em>다른 쪽</em>" 좌표의 절댓값!)</li>
<li>변이 좌표축에 평행한 도형은 <strong>가로·세로 길이</strong>를 좌표의 차로 구해서 넓이 공식을 쓰면 돼요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (사분면 찾기)</strong>
<p class="exq">점 $(3,\ -2)$ 는 제몇 사분면 위의 점인가요?</p>
<div class="exa">
<p>$x=3\gt0$, $y=-2\lt0$ 이므로 부호가 $(+,\ -)$ 예요.</p>
<p><strong>답: 제4사분면</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (축 위의 점)</strong>
<p class="exq">점 $(0,\ -5)$ 는 어느 축 위의 점인가요?</p>
<div class="exa">
<p>$x$ 좌표가 $0$ 이면 옆으로 움직이지 않고 세로로만 이동한 점이므로 $y$ 축 위에 있어요.</p>
<p><strong>답: $y$ 축 (어느 사분면에도 속하지 않아요)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (대칭이동)</strong>
<p class="exq">점 $P(-4,\ 3)$ 을 $x$ 축, $y$ 축, 원점에 대하여 대칭이동한 점의 좌표를 각각 구하세요.</p>
<div class="exa">
<p>$x$ 축 대칭: $y$ 좌표의 부호만 바꿔요 → $(-4,\ -3)$</p>
<p>$y$ 축 대칭: $x$ 좌표의 부호만 바꿔요 → $(4,\ 3)$</p>
<p>원점 대칭: 둘 다 바꿔요 → $(4,\ -3)$</p>
<p><strong>답: $(-4,\ -3)$, $(4,\ 3)$, $(4,\ -3)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (문자의 부호로 사분면 찾기)</strong>
<p class="exq">$a\gt0,\ b\lt0$ 일 때, 점 $(-a,\ ab)$ 는 제몇 사분면 위의 점인가요?</p>
<div class="exa">
<p>$a\gt0$ 이므로 $-a\lt0$ 이에요. 그리고 (양수)$\times$(음수)는 음수라서 $ab\lt0$ 이에요.</p>
<p>점의 부호는 $(-,\ -)$ 이므로 제3사분면이에요.</p>
<p><strong>답: 제3사분면</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (대칭이동에서 미지수 구하기)</strong>
<p class="exq">점 $(a,\ -2)$ 를 $y$ 축에 대하여 대칭이동한 점이 $(5,\ b)$ 일 때, $a+b$ 의 값을 구하세요.</p>
<div class="exa">
<p>$y$ 축 대칭은 $x$ 좌표의 부호만 바꾸므로 $(a,\ -2)\to(-a,\ -2)$ 예요.</p>
<p>$(-a,\ -2)=(5,\ b)$ 이므로 $-a=5$, 즉 $a=-5$ 이고 $b=-2$ 예요.</p>
<p>$a+b=-5+(-2)=-7$</p>
<p><strong>답: $-7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (거리)</strong>
<p class="exq">두 점 $A(-3,\ 2)$, $B(4,\ 2)$ 사이의 거리와, 점 $C(-6,\ 4)$ 에서 $x$ 축, $y$ 축까지의 거리를 각각 구하세요.</p>
<div class="exa">
<p>두 점의 $y$ 좌표가 같으므로 $x$ 좌표의 차를 구해요. $|-3-4|=7$</p>
<p>점 $C$ 에서 $x$ 축까지의 거리는 $|y\text{ 좌표}|=|4|=4$, $y$ 축까지의 거리는 $|x\text{ 좌표}|=|-6|=6$ 이에요.</p>
<p><strong>답: $\overline{AB}=7$, $x$ 축까지 $4$, $y$ 축까지 $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (직사각형의 꼭짓점)</strong>
<p class="exq">세 점 $A(-2,\ 1)$, $B(3,\ 1)$, $C(3,\ 4)$ 를 꼭짓점으로 하고 변이 좌표축에 평행한 직사각형 $ABCD$ 의 꼭짓점 $D$ 의 좌표를 구하세요.</p>
<div class="exa">
<p>$A$ 와 $B$ 의 $y$ 좌표가 같아서 $\overline{AB}$ 는 가로 변이고, $B$ 와 $C$ 의 $x$ 좌표가 같아서 $\overline{BC}$ 는 세로 변이에요.</p>
<p>$D$ 는 $A$ 와 같은 $x$ 좌표($-2$), $C$ 와 같은 $y$ 좌표($4$)를 가져요.</p>
<p><strong>답: $D(-2,\ 4)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (삼각형의 넓이)</strong>
<p class="exq">세 점 $A(1,\ 1)$, $B(5,\ 1)$, $C(3,\ 6)$ 을 꼭짓점으로 하는 삼각형 $ABC$ 의 넓이를 구하세요.</p>
<div class="exa">
<p>$A$ 와 $B$ 의 $y$ 좌표가 같으니 $\overline{AB}$ 를 밑변으로 잡으면 길이는 $|1-5|=4$ 예요.</p>
<p>높이는 $C$ 에서 직선 $AB$ 까지의 거리 $|6-1|=5$ 예요.</p>
<p>넓이 $=\dfrac12\times4\times5=10$</p>
<p><strong>답: $10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (사다리꼴의 넓이)</strong>
<p class="exq">네 점 $A(-1,\ 0)$, $B(5,\ 0)$, $C(4,\ 3)$, $D(0,\ 3)$ 을 꼭짓점으로 하는 사각형 $ABCD$ 의 넓이를 구하세요.</p>
<div class="exa">
<p>$\overline{AB}$ 와 $\overline{DC}$ 는 $x$ 축에 평행해요. 아랫변 $\overline{AB}=|-1-5|=6$, 윗변 $\overline{DC}=|0-4|=4$ 이에요.</p>
<p>높이는 두 변의 $y$ 좌표의 차 $3-0=3$ 이에요.</p>
<p>넓이 $=\dfrac12\times(6+4)\times3=15$</p>
<p><strong>답: $15$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$(a,\ b)$ 의 순서를 바꿔 쓰는 것. <strong>$x$ 먼저, $y$ 나중</strong>이에요. ("가로로 먼저 가고 세로로 올라간다.")</li>
<li>축 위의 점을 사분면에 넣는 것. $(3,\ 0)$ 은 $x$ 축 위의 점이지 제1사분면이 아니에요.</li>
<li>거리를 구할 때 부호를 그대로 빼서 음수가 나오는 것. 거리는 <strong>절댓값</strong>(항상 $0$ 이상)이에요.</li>
<li>"$x$ 축까지의 거리"를 $x$ 좌표로 착각하는 것. $x$ 축까지의 거리는 <strong>$y$ 좌표의 절댓값</strong>이에요.</li>
<li>$x$ 축 대칭과 $y$ 축 대칭의 부호를 거꾸로 바꾸는 것.</li>
</ul>
</div>`,
        tip: r`
<p><strong>대칭이동은 "무엇이 변하지 않는지" 부터 보세요.</strong> $x$ 축에 대한 대칭에서는 점이 위아래로만 뒤집히니 $x$ 좌표는 그대로예요. $y$ 축 대칭은 좌우로 뒤집히니 $y$ 좌표가 그대로예요.</p>
<p><strong>사분면 문제에서 문자의 부호가 주어지면</strong> 좌표의 부호를 표로 적어 보세요. 예를 들어 $a\gt0,\ b\lt0$ 이면 $a\to+$, $b\to-$, $-a\to-$, $-b\to+$, $ab\to-$, $\dfrac{a}{b}\to-$ 처럼 한 줄씩 정리하면 실수가 없어요.</p>
<p><strong>도형의 넓이</strong>는 좌표를 보고 "축에 평행한 변"을 먼저 찾으세요. 그 변을 밑변으로 잡으면 높이는 나머지 점의 좌표 차로 바로 나와요.</p>
<p><strong>두 번 대칭이동</strong>은 한 번에 정리할 수 있어요. $x$ 축 대칭 후 $y$ 축 대칭 $=$ 원점 대칭, 같은 축으로 두 번 대칭하면 제자리로 돌아와요.</p>`
      },

      /* ───────── 1. 그래프의 해석 ───────── */
      {
        title: '그래프의 해석',
        body: r`
<p class="lead-line">그래프는 "그림으로 쓴 표"예요. 가로축은 보통 시간, 세로축은 거리나 양이고, <strong>선이 오르면 늘어나고, 평평하면 변화 없음, 내려가면 줄어든다</strong>고 읽으면 돼요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>변수</strong>: $x$, $y$ 처럼 여러 가지로 변하는 값을 나타내는 문자.</li>
<li>두 변수 $x$, $y$ 의 관계는 <strong>표, 순서쌍, 식, 그래프</strong>로 나타낼 수 있어요. 예를 들어 "시간 $x$ 분 동안 걸은 거리 $y$ m"가 $(0,\ 0),\ (1,\ 60),\ (2,\ 120)$ 이면 $x$ 가 $1$ 늘 때마다 $y$ 는 $60$ 씩 늘어요.</li>
<li><strong>그래프</strong>: 순서쌍 $(x,\ y)$ 를 좌표평면 위에 점으로 나타낸 것을 모두 모은 그림.</li>
</ul>
</div>

<div class="def"><strong class="label">그래프 읽는 법</strong>
<table>
<tr><th>그래프의 모양</th><th>뜻</th></tr>
<tr><td>오른쪽 위로 올라가는 선</td><td>시간이 지나면서 값이 <strong>증가</strong> (멀어진다, 물이 찬다)</td></tr>
<tr><td>$x$ 축에 평행한 선 (수평)</td><td>값이 <strong>변하지 않음</strong> (멈춰 있다, 쉬는 중)</td></tr>
<tr><td>오른쪽 아래로 내려가는 선</td><td>값이 <strong>감소</strong> (돌아온다, 물이 빠진다)</td></tr>
<tr><td>더 가파른 선</td><td>변하는 속도가 <strong>더 빠르다</strong> (속력이 크다)</td></tr>
</table>
</div>

<svg viewBox="0 0 260 170" width="300" role="img" aria-label="집에서 도서관까지 걸어가 쉬고 돌아오는 거리-시간 그래프" style="display:block;margin:10px auto;color:inherit">
<line x1="35" y1="140" x2="250" y2="140" stroke="currentColor" stroke-width="1.5"/>
<line x1="35" y1="140" x2="35" y2="12" stroke="currentColor" stroke-width="1.5"/>
<polyline points="35,140 80,50 150,50 195,140" fill="none" stroke="currentColor" stroke-width="2.4"/>
<line x1="35" y1="50" x2="80" y2="50" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<text x="30" y="54" font-size="11" text-anchor="end" fill="currentColor">300</text>
<text x="80" y="155" font-size="11" text-anchor="middle" fill="currentColor">5</text>
<text x="150" y="155" font-size="11" text-anchor="middle" fill="currentColor">15</text>
<text x="195" y="155" font-size="11" text-anchor="middle" fill="currentColor">18</text>
<text x="252" y="156" font-size="11" fill="currentColor">시간(분)</text>
<text x="40" y="12" font-size="11" fill="currentColor">거리(m)</text>
<text x="46" y="92" font-size="11" fill="currentColor">걸어감</text>
<text x="98" y="42" font-size="11" fill="currentColor">쉬는 중</text>
<text x="175" y="92" font-size="11" fill="currentColor">돌아옴</text>
</svg>

<div class="formula">
$$\text{속력}=\dfrac{\text{거리}}{\text{시간}}\qquad \text{평균 속력}=\dfrac{\text{전체 이동 거리}}{\text{전체 걸린 시간}}$$
$$\text{(일정하게 변하는 양)}=\text{처음 값}+\text{(1 단위당 변화량)}\times x$$
</div>
<ul>
<li>그래프에서 <strong>$x$ 가 $1$ 늘어날 때 $y$ 가 변하는 양</strong>은 속력(거리-시간 그래프), 물이 차는 빠르기(물의 양-시간 그래프)를 뜻해요.</li>
<li>쉬는 동안은 시간만 가고 거리는 그대로이므로 <strong>평균 속력을 구할 때 쉬는 시간도 전체 시간에 포함</strong>해요.</li>
</ul>

<div class="why"><strong class="label">왜 평평한 선이 "쉬는 중"일까?</strong>
<p>가로축이 시간, 세로축이 집에서부터의 거리라면, 시간이 흘러도($x$ 가 커져도) 거리($y$)가 그대로라는 건 제자리에 서 있다는 뜻이에요. 그래서 시간 축에 평행한 구간은 "멈춤"이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (표·순서쌍 읽기)</strong>
<p class="exq">시간 $x$ 시간과 걸은 거리 $y$ km 의 관계가 순서쌍 $(0,\ 0),\ (1,\ 3),\ (2,\ 6),\ (3,\ 9)$ 로 나타나 있어요. $x=2$ 일 때 $y$ 의 값과, $y=9$ 일 때 $x$ 의 값을 구하세요.</p>
<div class="exa">
<p>$x=2$ 인 순서쌍은 $(2,\ 6)$ 이므로 $y=6$.</p>
<p>$y=9$ 인 순서쌍은 $(3,\ 9)$ 이므로 $x=3$.</p>
<p><strong>답: $y=6$, $x=3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (물통에 물 채우기)</strong>
<p class="exq">처음에 $4\text{ L}$ 의 물이 들어 있는 물통에 매분 $3\text{ L}$ 씩 일정하게 물을 넣어요. $x$ 분 후 물의 양을 $y\text{ L}$ 라 할 때, $x=5$ 일 때 $y$ 의 값과, 물의 양이 $31\text{ L}$ 가 되는 때는 물을 넣은 지 몇 분 후인지 구하세요.</p>
<div class="exa">
<p>식: $y=4+3x$ (처음 양 $+$ 1분당 증가량 $\times$ 시간)</p>
<p>$x=5$ 이면 $y=4+3\times5=19$</p>
<p>$y=31$ 이면 $4+3x=31$, $3x=27$, $x=9$</p>
<p><strong>답: $19\text{ L}$, $9$ 분 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (도서관 다녀오기)</strong>
<p class="exq">집에서 분속 $60\text{ m}$ 로 걸어 $300\text{ m}$ 떨어진 도서관에 가서 $10$ 분을 머문 뒤, 분속 $100\text{ m}$ 로 같은 길을 걸어 집에 돌아왔어요. 집에서 출발한 지 몇 분 후에 집에 도착하나요?</p>
<div class="exa">
<p>가는 데 걸린 시간: $300\div60=5$ (분)</p>
<p>머문 시간: $10$ 분 (그래프에서 평평한 구간)</p>
<p>돌아오는 데 걸린 시간: $300\div100=3$ (분)</p>
<p>합: $5+10+3=18$</p>
<p><strong>답: $18$ 분 후</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (그래프에서 변화량 구하기)</strong>
<p class="exq">그래프가 두 점 $(2,\ 5)$, $(5,\ 14)$ 를 지나는 직선일 때, $x$ 가 $1$ 늘어날 때마다 $y$ 는 얼마씩 변하나요?</p>
<div class="exa">
<p>$x$ 는 $5-2=3$ 늘었고, $y$ 는 $14-5=9$ 늘었어요.</p>
<p>$x$ 가 $1$ 늘 때 $y$ 의 변화량 $=9\div3=3$</p>
<p><strong>답: $3$ 씩 증가</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (평균 속력)</strong>
<p class="exq">분속 $60\text{ m}$ 로 $4$ 분 걷고, 이어서 분속 $120\text{ m}$ 로 $2$ 분 걸었어요. 출발해서 $6$ 분 동안의 평균 속력은 분속 몇 m 인가요?</p>
<div class="exa">
<p>이동 거리: $60\times4+120\times2=240+240=480\text{ (m)}$</p>
<p>걸린 시간: $4+2=6$ (분)</p>
<p>평균 속력 $=480\div6=80$</p>
<p><strong>답: 분속 $80\text{ m}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (쉬는 시간이 있는 그래프)</strong>
<p class="exq">형은 분속 $50\text{ m}$ 로 먼저 출발했고, 동생은 $6$ 분 뒤에 같은 곳에서 같은 방향으로 분속 $80\text{ m}$ 로 따라가요. 동생이 형을 따라잡는 것은 동생이 출발한 지 몇 분 후인가요?</p>
<div class="exa">
<p>동생이 출발할 때 형은 이미 $50\times6=300\text{ (m)}$ 앞서 있어요.</p>
<p>1분마다 동생이 형보다 $80-50=30\text{ (m)}$ 씩 더 가까워져요.</p>
<p>따라잡는 시간 $=300\div30=10$ (분)</p>
<p><strong>답: $10$ 분 후</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>평평한 구간을 "계속 가고 있다"고 읽는 것. 평평하면 <strong>거리가 변하지 않으니 멈춰 있는 거예요</strong>.</li>
<li>평균 속력을 "속력들의 평균"으로 구하는 것. 평균 속력은 <strong>전체 거리 $\div$ 전체 시간</strong>이에요. (예시 5에서 $(60+120)\div2=90$ 이 아니에요.)</li>
<li>쉬는 시간을 빼고 시간을 계산하는 것.</li>
<li>가로축·세로축이 무엇을 나타내는지 확인하지 않고 읽는 것. 항상 축의 이름과 단위부터 보세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>그래프 문제는 "꺾이는 점"의 좌표를 먼저 읽으세요.</strong> 꺾이는 점 사이는 모두 직선이라서, 구간마다 (거리 변화)$\div$(시간 변화)로 속력을 바로 구할 수 있어요.</p>
<p><strong>"일정하게 변한다"</strong>는 말이 나오면 식 $y=(\text{처음 값})+(\text{변화량})\times x$ 로 바꾸세요. 물이 줄어들면 변화량이 음수예요.</p>
<p><strong>따라잡기 문제</strong>는 "처음 간격 $\div$ 속력 차이"예요. 마주 보고 가며 만날 때는 "처음 간격 $\div$ 속력의 합"이고요.</p>`
      },

      /* ───────── 2. 정비례 y=ax ───────── */
      {
        title: '정비례 y=ax',
        body: r`
<p class="lead-line">$x$ 가 $2$ 배, $3$ 배가 되면 $y$ 도 $2$ 배, $3$ 배가 되는 관계가 <strong>정비례</strong>예요. 식은 $y=ax$ ($a\ne0$), 그래프는 <strong>원점을 지나는 직선</strong>이에요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$x$ 의 값이 $2$ 배, $3$ 배, $4$ 배, $\cdots$ 가 될 때 $y$ 의 값도 $2$ 배, $3$ 배, $4$ 배, $\cdots$ 가 되는 관계를 "$y$ 는 $x$ 에 <strong>정비례</strong>한다"고 해요.</p>
<p>예) 한 개에 $500$ 원짜리 사탕 $x$ 개의 값 $y$ 원: $y=500x$. 사탕을 2배 사면 값도 2배죠.</p>
<ul>
<li>정비례 관계의 식은 $y=ax$ ($a$ 는 $0$ 이 아닌 상수)이고, $a$ 를 <strong>비례상수</strong>라 해요.</li>
<li>$\dfrac{y}{x}=a$ 로 일정해요. (그래서 $x\ne0$ 일 때 $y\div x$ 가 항상 같아요.)</li>
</ul>
</div>

<div class="formula">
$$y=ax\ (a\ne0)\qquad \Longleftrightarrow\qquad \dfrac{y}{x}=a\ (\text{일정})$$
$$\text{그래프가 점 }(p,\ q)\text{ 를 지나면 } a=\dfrac{q}{p}$$
</div>

<div class="def"><strong class="label">정비례 y=ax 의 그래프</strong>
<ul>
<li>항상 <strong>원점 $(0,\ 0)$ 을 지나는 직선</strong>이에요. ($x=0$ 이면 $y=0$)</li>
<li>$a\gt0$ 이면 <strong>제1사분면과 제3사분면</strong>을 지나고, 오른쪽 위로 올라가요. ($x$ 가 커지면 $y$ 도 커져요.)</li>
<li>$a\lt0$ 이면 <strong>제2사분면과 제4사분면</strong>을 지나고, 오른쪽 아래로 내려가요. ($x$ 가 커지면 $y$ 는 작아져요.)</li>
<li><strong>$|a|$ 가 클수록 $y$ 축에 가깝고 가팔라요.</strong> $|a|$ 가 작을수록 $x$ 축에 가까워요.</li>
</ul>
</div>

<svg viewBox="0 0 250 220" width="280" role="img" aria-label="정비례 y=2x, y=x, y=-x 의 그래프" style="display:block;margin:10px auto;color:inherit">
<line x1="10" y1="110" x2="240" y2="110" stroke="currentColor" stroke-width="1.4"/>
<line x1="125" y1="8" x2="125" y2="212" stroke="currentColor" stroke-width="1.4"/>
<line x1="150" y1="10" x2="100" y2="210" stroke="currentColor" stroke-width="2.2"/>
<line x1="35" y1="210" x2="215" y2="30" stroke="currentColor" stroke-width="2.2" stroke-dasharray="6 3"/>
<line x1="35" y1="30" x2="215" y2="190" stroke="currentColor" stroke-width="2.2" stroke-dasharray="2 3"/>
<text x="242" y="124" font-size="12" fill="currentColor">x</text>
<text x="130" y="16" font-size="12" fill="currentColor">y</text>
<text x="153" y="22" font-size="12" fill="currentColor">y=2x</text>
<text x="196" y="40" font-size="12" fill="currentColor">y=x</text>
<text x="38" y="26" font-size="12" fill="currentColor">y=−x</text>
</svg>

<div class="why"><strong class="label">왜 직선이고 원점을 지날까?</strong>
<p>$y=ax$ 에서 $x$ 가 $1$ 늘 때마다 $y$ 는 항상 $a$ 씩 변해요. 일정하게 변하니까 점들이 한 줄(직선)로 늘어서요. 그리고 $x=0$ 을 넣으면 $y=a\times0=0$ 이라 $(0,\ 0)$ 을 지나요.</p>
<p>$|a|$ 가 클수록 $x$ 가 $1$ 늘 때 $y$ 가 많이 변하니까 더 가파르고($y$ 축에 가깝고), $|a|$ 가 작으면 완만해서 $x$ 축에 가까워요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (식 구하기)</strong>
<p class="exq">$y$ 가 $x$ 에 정비례하고, $x=3$ 일 때 $y=12$ 예요. $y$ 를 $x$ 에 대한 식으로 나타내세요.</p>
<div class="exa">
<p>$y=ax$ 에 $x=3$, $y=12$ 를 넣으면 $12=3a$, 즉 $a=4$.</p>
<p><strong>답: $y=4x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (값 구하기)</strong>
<p class="exq">정비례 관계 $y=-2x$ 에서 $x=5$ 일 때와 $x=-3$ 일 때 $y$ 의 값을 각각 구하세요.</p>
<div class="exa">
<p>$x=5$: $y=-2\times5=-10$</p>
<p>$x=-3$: $y=-2\times(-3)=6$</p>
<p><strong>답: $-10$, $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (그래프 위의 점으로 a 구하기)</strong>
<p class="exq">정비례 관계 $y=ax$ 의 그래프가 점 $(4,\ -12)$ 를 지날 때, 상수 $a$ 의 값을 구하세요.</p>
<div class="exa">
<p>그래프가 그 점을 지나면 좌표가 식을 만족해요. $-12=a\times4$ 이므로 $a=-3$.</p>
<p><strong>답: $-3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (그래프의 모양)</strong>
<p class="exq">정비례 관계 $y=-\dfrac23x$ 의 그래프가 지나는 사분면을 모두 쓰고, $x$ 의 값이 커질 때 $y$ 의 값이 커지는지 작아지는지 말하세요.</p>
<div class="exa">
<p>$a=-\dfrac23\lt0$ 이므로 제2사분면과 제4사분면을 지나요.</p>
<p>오른쪽 아래로 내려가는 직선이라서 $x$ 가 커지면 $y$ 는 작아져요.</p>
<p><strong>답: 제2, 4사분면 / $y$ 는 작아진다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (어느 그래프가 x 축에 가까울까)</strong>
<p class="exq">세 정비례 관계 $y=2x$, $y=-3x$, $y=\dfrac12x$ 의 그래프 중 $x$ 축에 가장 가까운 것은 어느 것인가요?</p>
<div class="exa">
<p>비례상수의 절댓값을 비교해요: $|2|=2$, $|-3|=3$, $\left|\dfrac12\right|=\dfrac12$</p>
<p>절댓값이 가장 작은 것이 $x$ 축에 가장 가까워요.</p>
<p><strong>답: $y=\dfrac12x$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (비례 관계를 이용한 활용)</strong>
<p class="exq">철사의 길이 $x\text{ cm}$ 와 무게 $y\text{ g}$ 은 정비례해요. 길이 $5\text{ cm}$ 의 무게가 $20\text{ g}$ 일 때, 길이 $12\text{ cm}$ 의 무게는 몇 g 인가요?</p>
<div class="exa">
<p>$y=ax$ 에 $x=5$, $y=20$: $a=20\div5=4$ 이므로 $y=4x$.</p>
<p>$x=12$ 이면 $y=4\times12=48$.</p>
<p><strong>답: $48\text{ g}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (두 그래프와 직선으로 둘러싸인 삼각형)</strong>
<p class="exq">두 정비례 관계 $y=3x$, $y=x$ 의 그래프와 직선 $x=4$ 로 둘러싸인 삼각형의 넓이를 구하세요.</p>
<div class="exa">
<p>세 꼭짓점은 원점 $(0,\ 0)$, $x=4$ 일 때의 $(4,\ 12)$ 와 $(4,\ 4)$ 예요.</p>
<p>직선 $x=4$ 위의 변의 길이: $12-4=8$ (밑변), 높이: 원점에서 이 직선까지 거리 $4$.</p>
<p>넓이 $=\dfrac12\times8\times4=16$</p>
<p><strong>답: $16$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (두 점을 지나는 그래프)</strong>
<p class="exq">정비례 관계 $y=ax$ 의 그래프가 두 점 $(2,\ 6)$, $(5,\ b)$ 를 지날 때, $a+b$ 의 값을 구하세요.</p>
<div class="exa">
<p>$(2,\ 6)$ 에서 $a=6\div2=3$, 식은 $y=3x$.</p>
<p>$(5,\ b)$ 에서 $b=3\times5=15$.</p>
<p>$a+b=3+15=18$</p>
<p><strong>답: $18$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (정비례 고르기)</strong>
<p class="exq">다음 중 $y$ 가 $x$ 에 정비례하는 것을 모두 고르세요. ① $y=2x+1$ ② $y=\dfrac{x}{3}$ ③ $y=\dfrac{5}{x}$ ④ $y=-4x$</p>
<div class="exa">
<p>$y=ax$ 꼴인지 확인해요. ①은 $+1$ 이 붙어서 아니에요(원점을 지나지 않아요). ②는 $y=\dfrac13x$ 로 $a=\dfrac13$, 정비례. ③은 $y=\dfrac5x$ 라서 반비례. ④는 $a=-4$, 정비례.</p>
<p><strong>답: ②, ④</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y=2x+1$ 처럼 상수항이 붙은 식을 정비례로 착각하는 것. 정비례는 $x=0$ 일 때 $y=0$ 이어야 해요.</li>
<li>"$x$ 가 늘면 $y$ 도 는다"만 보고 정비례라고 하는 것. 정비례는 <strong>같은 배수로</strong> 변해야 해요.</li>
<li>비례상수의 부호를 놓치는 것. $a\lt0$ 이면 그래프는 제2·4사분면, 값은 줄어요.</li>
<li>$|a|$ 가 클수록 $x$ 축에 가깝다고 생각하는 것. 반대로 $y$ 축에 가까워요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"비" 한 줄로 끝내기</strong>: 정비례는 $\dfrac{y}{x}=a$ 가 일정하니, 모르는 값은 $\dfrac{y_1}{x_1}=\dfrac{y_2}{x_2}$ 로 한 번에 구해요. 예) $x=6\to y=15$ 일 때 $x=10$ 이면 $y=\dfrac{15}{6}\times10=25$.</p>
<p><strong>점 하나만 알면 식이 나와요.</strong> 원점은 이미 지나니까 점 $(p,\ q)$ 한 개로 $a=\dfrac qp$ 가 결정돼요.</p>
<p><strong>그래프 모양은 $a$ 만 보면 돼요.</strong> 부호 → 어느 사분면, 절댓값 → 가파른 정도.</p>
<p><strong>두 그래프 사이의 삼각형</strong> ($y=ax$, $y=bx$, $x=k$)의 넓이는 공식 $\dfrac12|a-b|k^2$ 으로 바로 구해요. (예시 7: $\dfrac12\times2\times16=16$)</p>`
      },

      /* ───────── 3. 반비례 y=a/x ───────── */
      {
        title: '반비례 y=a/x',
        body: r`
<p class="lead-line">$x$ 가 $2$ 배, $3$ 배가 되면 $y$ 는 $\dfrac12$ 배, $\dfrac13$ 배가 되는 관계가 <strong>반비례</strong>예요. 식은 $y=\dfrac ax$ ($a\ne0$), $x$ 와 $y$ 를 곱하면 항상 $a$ 예요.</p>

<div class="def"><strong class="label">개념</strong>
<p>$x$ 의 값이 $2$ 배, $3$ 배, $\cdots$ 가 될 때 $y$ 의 값이 $\dfrac12$ 배, $\dfrac13$ 배, $\cdots$ 가 되는 관계를 "$y$ 는 $x$ 에 <strong>반비례</strong>한다"고 해요.</p>
<p>예) 거리 $24\text{ km}$ 를 시속 $x\text{ km}$ 로 가는 데 $y$ 시간 걸린다면 $y=\dfrac{24}{x}$. 속력을 2배로 하면 시간은 절반이죠.</p>
<ul>
<li>식: $y=\dfrac ax$ ($a\ne0$). $a$ 는 비례상수이고, $xy=a$ 로 <strong>곱이 일정</strong>해요.</li>
</ul>
</div>

<div class="formula">
$$y=\dfrac ax\ (a\ne0)\qquad \Longleftrightarrow\qquad xy=a\ (\text{일정})$$
$$\text{그래프가 점 }(p,\ q)\text{ 를 지나면 } a=pq$$
</div>

<div class="def"><strong class="label">반비례 y=a/x 의 그래프</strong>
<ul>
<li>두 개의 <strong>매끄러운 곡선</strong>(쌍곡선)이고, 원점을 지나지 않아요. ($x=0$ 은 분모가 $0$ 이라 값이 없어요.)</li>
<li>$a\gt0$ 이면 <strong>제1사분면과 제3사분면</strong>, $a\lt0$ 이면 <strong>제2사분면과 제4사분면</strong>에 있어요.</li>
<li>각 사분면에서 $x$ 가 커지면 $y$ 는 $0$ 에 가까워지지만 <strong>축과 만나지는 않아요</strong>.</li>
<li>$|a|$ 가 클수록 원점에서 더 멀리 떨어져 있어요.</li>
<li>그래프는 원점에 대하여 대칭이에요. 점 $(p,\ q)$ 가 있으면 $(-p,\ -q)$ 도 있어요.</li>
</ul>
</div>

<svg viewBox="0 0 250 220" width="280" role="img" aria-label="반비례 y=4/x 의 그래프 (제1, 3사분면 곡선)" style="display:block;margin:10px auto;color:inherit">
<line x1="10" y1="110" x2="240" y2="110" stroke="currentColor" stroke-width="1.4"/>
<line x1="125" y1="8" x2="125" y2="212" stroke="currentColor" stroke-width="1.4"/>
<path d="M 133,12 Q 137,92 150,98 Q 165,105 235,107" fill="none" stroke="currentColor" stroke-width="2.4"/>
<path d="M 117,208 Q 113,128 100,122 Q 85,115 15,113" fill="none" stroke="currentColor" stroke-width="2.4"/>
<text x="242" y="124" font-size="12" fill="currentColor">x</text>
<text x="130" y="16" font-size="12" fill="currentColor">y</text>
<text x="175" y="70" font-size="12" fill="currentColor">y = a/x (a&gt;0)</text>
</svg>

<div class="why"><strong class="label">왜 x 와 y 의 곱이 일정할까?</strong>
<p>$y=\dfrac ax$ 의 양변에 $x$ 를 곱하면 $xy=a$ 예요. 그러니 $x$ 가 $2$ 배가 되면 곱이 그대로이려면 $y$ 는 $\dfrac12$ 배가 되어야 하죠.</p>
<p>또 그래프 위의 점 $P(p,\ q)$ 에서 두 축에 내린 수선과 두 축이 만드는 <strong>직사각형의 넓이는 가로 $|p|$ $\times$ 세로 $|q|$ $=|pq|=|a|$</strong> 로 점의 위치와 상관없이 항상 같아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (식 구하기)</strong>
<p class="exq">$y$ 가 $x$ 에 반비례하고 $x=3$ 일 때 $y=8$ 이에요. $y$ 를 $x$ 에 대한 식으로 나타내세요.</p>
<div class="exa">
<p>$a=xy=3\times8=24$ 이므로 $y=\dfrac{24}{x}$.</p>
<p><strong>답: $y=\dfrac{24}{x}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (값 구하기)</strong>
<p class="exq">반비례 관계 $y=-\dfrac{12}{x}$ 에서 $x=4$ 일 때와 $x=-6$ 일 때 $y$ 의 값을 구하세요.</p>
<div class="exa">
<p>$x=4$: $y=-\dfrac{12}{4}=-3$</p>
<p>$x=-6$: $y=-\dfrac{12}{-6}=2$</p>
<p><strong>답: $-3$, $2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (그래프 위의 점으로 a 구하기)</strong>
<p class="exq">반비례 관계 $y=\dfrac ax$ 의 그래프가 점 $(-3,\ -4)$ 를 지날 때 $a$ 의 값을 구하세요.</p>
<div class="exa">
<p>$a=xy=(-3)\times(-4)=12$</p>
<p><strong>답: $12$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (그래프의 모양)</strong>
<p class="exq">반비례 관계 $y=-\dfrac6x$ 의 그래프가 지나는 사분면을 모두 쓰세요.</p>
<div class="exa">
<p>$a=-6\lt0$ 이므로 제2사분면과 제4사분면을 지나요.</p>
<p><strong>답: 제2, 4사분면</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (그래프 위의 점의 개수)</strong>
<p class="exq">반비례 관계 $y=\dfrac{12}{x}$ 의 그래프 위의 점 중에서 $x$ 좌표와 $y$ 좌표가 모두 자연수인 점은 모두 몇 개인가요? 모두 정수인 점은요?</p>
<div class="exa">
<p>$xy=12$ 이므로 $x$ 는 $12$ 의 약수예요. $12$ 의 약수는 $1,\ 2,\ 3,\ 4,\ 6,\ 12$ 로 $6$ 개.</p>
<p>점: $(1,\ 12),\ (2,\ 6),\ (3,\ 4),\ (4,\ 3),\ (6,\ 2),\ (12,\ 1)$</p>
<p>정수까지 넓히면 음수 약수도 가능하므로 $6\times2=12$ 개예요.</p>
<p><strong>답: 자연수인 점 $6$ 개, 정수인 점 $12$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (톱니바퀴)</strong>
<p class="exq">톱니가 $24$ 개인 톱니바퀴 $A$ 가 $1$ 분에 $10$ 번 회전해요. $A$ 와 맞물려 도는 톱니가 $15$ 개인 톱니바퀴 $B$ 는 $1$ 분에 몇 번 회전하나요?</p>
<div class="exa">
<p>맞물려 돌면 (톱니 수)$\times$(회전수)가 같아요. 톱니가 적을수록 더 많이 돌아서 반비례해요.</p>
<p>$24\times10=15\times y$, $240=15y$, $y=16$</p>
<p><strong>답: $16$ 번</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (속력과 시간)</strong>
<p class="exq">$24\text{ km}$ 떨어진 곳을 가는데, 시속 $x\text{ km}$ 로 가면 $y$ 시간이 걸려요. 시속 $8\text{ km}$ 일 때 걸리는 시간과, $6$ 시간 걸리려면 시속 몇 km 로 가야 하는지 구하세요.</p>
<div class="exa">
<p>$y=\dfrac{24}{x}$ ($xy=24$)</p>
<p>$x=8$: $y=24\div8=3$ (시간)</p>
<p>$y=6$: $x=24\div6=4$ (km/h)</p>
<p><strong>답: $3$ 시간, 시속 $4\text{ km}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (직사각형의 넓이로 a 구하기)</strong>
<p class="exq">반비례 관계 $y=\dfrac ax$ 의 그래프가 제1사분면에서 점 $P$ 를 지나요. $P$ 에서 $x$ 축, $y$ 축에 내린 수선의 발을 각각 $A,\ B$ 라 하고 원점을 $O$ 라 할 때, 직사각형 $OAPB$ 의 넓이가 $6$ 이면 $a$ 의 값은?</p>
<div class="exa">
<p>$P(p,\ q)$ 라 하면 $OA=p$, $OB=q$ 이므로 직사각형의 넓이는 $pq$ 예요.</p>
<p>$P$ 는 그래프 위의 점이라 $pq=a$ 이므로 $a=6$.</p>
<p><strong>답: $6$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (비례 관계가 바뀔 때)</strong>
<p class="exq">반비례 관계에서 $x$ 의 값이 $2$ 에서 $6$ 으로 바뀔 때, 처음 $y$ 의 값이 $9$ 였다면 바뀐 $y$ 의 값은?</p>
<div class="exa">
<p>$a=xy=2\times9=18$ 이므로 $y=\dfrac{18}{x}$.</p>
<p>$x=6$ 이면 $y=18\div6=3$.</p>
<p><strong>답: $3$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$y=\dfrac ax$ 의 그래프를 직선으로 그리는 것. 반비례 그래프는 <strong>곡선</strong>이고 축에 닿지 않아요.</li>
<li>반비례를 "$x$ 가 늘면 $y$ 가 줄어든다"만으로 판단하는 것. $y=10-x$ 도 줄어들지만 반비례가 아니에요. <strong>곱이 일정</strong>해야 해요.</li>
<li>$a=\dfrac yx$ 로 구하는 것. 반비례는 $a=\boldsymbol{xy}$ 예요.</li>
<li>점의 개수를 셀 때 음수 약수를 빠뜨리는 것. "정수"인 점이면 부호가 같은 쌍을 제3사분면에서도 세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>정비례는 나누고, 반비례는 곱해요.</strong> 정비례 $\to\dfrac yx=a$, 반비례 $\to xy=a$. 표에 있는 한 쌍으로 $a$ 를 구하고 나머지를 계산하세요.</p>
<p><strong>"한 사분면 안에서 $x$ 가 커지면 $y$ 는 작아진다"</strong>가 $a\gt0$ 인 반비례의 특징이에요. ($a\lt0$ 이면 한 사분면 안에서 $y$ 의 절댓값이 작아지면서 $0$ 에 다가가요.)</p>
<p><strong>식을 세우는 말 신호</strong>: "하루에 일하는 양을 늘리면 걸리는 날이 줄어든다", "속력을 높이면 시간이 줄어든다" → $xy=$ (전체 일의 양, 전체 거리) 로 일정.</p>
<p><strong>정수인 점 세기</strong>는 $|a|$ 의 약수 개수로: 자연수인 점은 (약수 개수), 정수인 점은 그 $2$ 배.</p>`
      },

      /* ───────── 4. 정비례·반비례 종합 (생성기 없음) ───────── */
      {
        title: '정비례·반비례 종합과 활용',
        body: r`
<p class="lead-line">두 관계를 비교하고, 한 문제 안에서 함께 쓰는 연습을 해요. 포인트는 <strong>"나누면 일정(정비례) / 곱하면 일정(반비례)"</strong> 이에요.</p>

<div class="def"><strong class="label">정비례와 반비례 한눈에 비교</strong>
<table>
<tr><th></th><th>정비례 $y=ax$</th><th>반비례 $y=\dfrac ax$</th></tr>
<tr><td>$x$ 가 2배면 $y$ 는</td><td>2배</td><td>$\dfrac12$ 배</td></tr>
<tr><td>일정한 값</td><td>$\dfrac yx=a$</td><td>$xy=a$</td></tr>
<tr><td>그래프</td><td>원점을 지나는 직선</td><td>원점을 지나지 않는 한 쌍의 곡선</td></tr>
<tr><td>$a\gt0$</td><td>제1·3사분면</td><td>제1·3사분면</td></tr>
<tr><td>$a\lt0$</td><td>제2·4사분면</td><td>제2·4사분면</td></tr>
<tr><td>대표 상황</td><td>(단가)$\times$(개수)</td><td>(전체 일)$\div$(인원), (거리)$\div$(속력)</td></tr>
</table>
</div>

<div class="ex"><strong class="label">예시 1 (정비례와 반비례의 교점)</strong>
<p class="exq">정비례 관계 $y=2x$ 의 그래프와 반비례 관계 $y=\dfrac bx$ 의 그래프가 점 $(3,\ q)$ 에서 만나요. $b+q$ 의 값을 구하세요.</p>
<div class="exa">
<p>점 $(3,\ q)$ 는 $y=2x$ 위의 점이므로 $q=2\times3=6$.</p>
<p>또 $y=\dfrac bx$ 위의 점이므로 $b=3\times6=18$.</p>
<p>$b+q=18+6=24$</p>
<p><strong>답: $24$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (일의 양)</strong>
<p class="exq">$6$ 명이 하면 $10$ 일 걸리는 일을 $x$ 명이 하면 $y$ 일이 걸린다고 해요. $y$ 를 $x$ 에 대한 식으로 나타내고, $15$ 명이 하면 며칠 걸리는지 구하세요. (모두 같은 속도로 일해요.)</p>
<div class="exa">
<p>전체 일의 양은 일정하므로 $xy=6\times10=60$, 즉 $y=\dfrac{60}{x}$.</p>
<p>$x=15$ 이면 $y=60\div15=4$.</p>
<p><strong>답: $y=\dfrac{60}{x}$, $4$ 일</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (두 관계가 섞인 문제)</strong>
<p class="exq">한 개에 $300$ 원인 지우개 $x$ 개의 값을 $y$ 원이라 하고, $1200$ 원으로 한 개에 $z$ 원인 연필을 산 개수를 $w$ 라 해요. $y$ 와 $x$, $w$ 와 $z$ 의 관계는 각각 무엇인가요?</p>
<div class="exa">
<p>$y=300x$: $\dfrac yx=300$ 일정 → <strong>정비례</strong></p>
<p>$zw=1200$: $z$ 가 커질수록 $w$ 는 작아지고 곱이 일정 → $w=\dfrac{1200}{z}$, <strong>반비례</strong></p>
<p><strong>답: $y$ 는 $x$ 에 정비례, $w$ 는 $z$ 에 반비례</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"단가가 일정한 물건의 총액"을 반비례로 착각하는 것. 개수가 늘면 총액도 늘어요 → 정비례.</li>
<li>"전체 일이 일정한데 사람이 늘면"에서 정비례를 쓰는 것. 사람이 늘면 날 수는 줄어요 → 반비례.</li>
</ul>
</div>`,
        tip: r`
<p><strong>식을 세우기 전에 "2배가 되면 어떻게 될까?"</strong> 를 한 번 상상해 보세요. 같은 배로 늘면 정비례, 반대로 줄면 반비례예요.</p>
<p><strong>교점 문제</strong>: 한 그래프에서 점의 좌표를 먼저 구하고, 그 점을 다른 식에 넣어 상수를 구하는 순서로 풀어요.</p>`
      }
    ],
    examples: [
      {
        q: r`점 $P(-4,\ 3)$ 을 $x$ 축에 대하여 대칭이동한 점을 $Q$, 점 $Q$ 를 원점에 대하여 대칭이동한 점을 $R$ 이라 할 때, 점 $R$ 의 좌표를 구하시오.`,
        a: r`<p>$x$ 축 대칭: $P(-4,\ 3)\to Q(-4,\ -3)$</p>
<p>원점 대칭: 두 좌표의 부호를 모두 바꿔요. $Q(-4,\ -3)\to R(4,\ 3)$</p>
<p><strong>답: $R(4,\ 3)$</strong></p>`
      },
      {
        q: r`네 점 $A(-2,\ 0)$, $B(4,\ 0)$, $C(3,\ 3)$, $D(-1,\ 3)$ 을 꼭짓점으로 하는 사각형의 넓이를 구하시오.`,
        a: r`<p>아랫변 $\overline{AB}=|-2-4|=6$, 윗변 $\overline{DC}=|-1-3|=4$, 높이 $3$ 이에요.</p>
<p>사다리꼴의 넓이 $=\dfrac12\times(6+4)\times3=15$</p>
<p><strong>답: $15$</strong></p>`
      },
      {
        q: r`분속 $80\text{ m}$ 로 $5$ 분 걸어 도서관에 도착해 $10$ 분 머문 뒤, 분속 $100\text{ m}$ 로 같은 길로 돌아왔어요. 출발한 지 몇 분 후에 집에 도착하나요?`,
        a: r`<p>도서관까지 거리: $80\times5=400\text{ (m)}$</p>
<p>돌아오는 시간: $400\div100=4$ (분)</p>
<p>전체 시간: $5+10+4=19$ (분)</p>
<p><strong>답: $19$ 분 후</strong></p>`
      },
      {
        q: r`$y$ 가 $x$ 에 정비례하고 $x=6$ 일 때 $y=15$ 예요. $x=10$ 일 때 $y$ 의 값을 구하시오.`,
        a: r`<p>$a=15\div6=\dfrac52$ 이므로 $y=\dfrac52x$.</p>
<p>$x=10$ 이면 $y=\dfrac52\times10=25$.</p>
<p><strong>답: $25$</strong></p>`
      },
      {
        q: r`반비례 관계 $y=\dfrac ax$ 의 그래프가 점 $(2,\ -9)$ 를 지날 때, $x=-3$ 에 대응하는 $y$ 의 값을 구하시오.`,
        a: r`<p>$a=xy=2\times(-9)=-18$ 이므로 $y=-\dfrac{18}{x}$.</p>
<p>$x=-3$ 이면 $y=-\dfrac{18}{-3}=6$.</p>
<p><strong>답: $6$</strong></p>`
      },
      {
        q: r`정비례 관계 $y=ax$ 의 그래프가 점 $(3,\ -6)$ 을 지나고, 반비례 관계 $y=\dfrac bx$ 의 그래프가 점 $(-2,\ 5)$ 를 지날 때, $a+b$ 의 값을 구하시오.`,
        a: r`<p>$a=\dfrac{-6}{3}=-2$, $b=(-2)\times5=-10$.</p>
<p>$a+b=-2+(-10)=-12$</p>
<p><strong>답: $-12$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'basic', no: 6, part: '기하', title: '기본 도형',
    summary: '점·선·면·각, 점·직선·평면의 위치 관계, 평행선의 성질',
    sections: [
      /* ───────── 0. 점·선·면·각 ───────── */
      {
        title: '점·선·면·각',
        body: r`
<p class="lead-line">도형의 가장 기본 재료는 <strong>점 → 선 → 면</strong>이에요. 점이 움직이면 선, 선이 움직이면 면이 되고, 이 재료들이 만나는 곳이 교점과 교선이에요.</p>

<div class="def"><strong class="label">점, 선, 면과 교점·교선</strong>
<ul>
<li><strong>점</strong>은 위치만 있고 크기가 없어요. <strong>선</strong>은 점이 움직인 자취, <strong>면</strong>은 선이 움직인 자취예요.</li>
<li>선에는 <strong>직선</strong>과 <strong>곡선</strong>, 면에는 <strong>평면</strong>과 <strong>곡면</strong>이 있어요.</li>
<li><strong>교점</strong>: 선과 선, 또는 선과 면이 만나서 생기는 <strong>점</strong>. (입체도형에서는 <strong>꼭짓점</strong>이 교점이에요.)</li>
<li><strong>교선</strong>: 면과 면이 만나서 생기는 <strong>선</strong>. (입체도형에서는 <strong>모서리</strong>가 교선이에요.)</li>
</ul>
<table>
<tr><th>입체도형</th><th>교점(꼭짓점)</th><th>교선(모서리)</th></tr>
<tr><td>$n$ 각기둥</td><td>$2n$</td><td>$3n$</td></tr>
<tr><td>$n$ 각뿔</td><td>$n+1$</td><td>$2n$</td></tr>
<tr><td>$n$ 각뿔대</td><td>$2n$</td><td>$3n$</td></tr>
</table>
</div>

<div class="def"><strong class="label">직선, 반직선, 선분</strong>
<table>
<tr><th>이름</th><th>기호</th><th>뜻</th></tr>
<tr><td>직선 $AB$</td><td>$\overleftrightarrow{AB}$</td><td>두 점 $A$, $B$ 를 지나며 양쪽으로 끝없이 뻗은 선</td></tr>
<tr><td>반직선 $AB$</td><td>$\overrightarrow{AB}$</td><td>$A$ 에서 시작하여 $B$ 쪽으로만 끝없이 뻗은 선</td></tr>
<tr><td>선분 $AB$</td><td>$\overline{AB}$</td><td>직선 $AB$ 위의 $A$ 에서 $B$ 까지의 부분</td></tr>
</table>
<ul>
<li>$\overleftrightarrow{AB}=\overleftrightarrow{BA}$, $\overline{AB}=\overline{BA}$ 이지만 <strong>$\overrightarrow{AB}\ne\overrightarrow{BA}$</strong> (시작점과 방향이 달라요).</li>
<li><strong>두 점 사이의 거리</strong>는 두 점을 이은 선분 $\overline{AB}$ 의 길이이고, 이것이 가장 짧은 경로예요.</li>
<li><strong>중점</strong>: 선분을 이등분하는 점 $M$. $\overline{AM}=\overline{MB}=\dfrac12\overline{AB}$.</li>
</ul>
</div>

<div class="formula">
$$\text{점 }n\text{ 개 (어느 세 점도 한 직선 위에 있지 않음): 직선 }\dfrac{n(n-1)}{2}\text{ 개, 선분 }\dfrac{n(n-1)}{2}\text{ 개, 반직선 }n(n-1)\text{ 개}$$
$$\text{직선 }n\text{ 개 (어느 둘도 평행하지 않고 어느 세 직선도 한 점에서 만나지 않음): 교점 }\dfrac{n(n-1)}{2}\text{ 개}$$
</div>

<div class="why"><strong class="label">왜 이런 식이 나올까?</strong>
<p>점 $n$ 개 중 두 점을 고르는 방법은 $n\times(n-1)$ 가지인데, $\{A,\ B\}$ 와 $\{B,\ A\}$ 는 같은 직선이므로 $2$ 로 나눠요. 반직선은 $\overrightarrow{AB}$ 와 $\overrightarrow{BA}$ 가 서로 다르니까 나누지 않고 $n(n-1)$ 개예요.</p>
<p>한 직선 위에 $k$ 개의 점이 있으면 그 $k$ 개 중 두 점을 이어서 얻는 $\dfrac{k(k-1)}{2}$ 개는 사실 <strong>같은 직선 하나</strong>예요. 그래서 직선의 수는 $\dfrac{n(n-1)}{2}-\dfrac{k(k-1)}{2}+1$. 직선의 교점도 마찬가지로, 서로 평행한 직선 $k$ 개는 서로 만나지 않으므로 $\dfrac{k(k-1)}{2}$ 개를 빼요.</p>
</div>

<div class="def"><strong class="label">각</strong>
<ul>
<li><strong>각</strong> $\angle AOB$: 한 점 $O$ 에서 시작하는 두 반직선 $OA$, $OB$ 가 이루는 도형. $O$ 는 꼭짓점이에요.</li>
<li>크기에 따라: <strong>예각</strong>($0^\circ$ 보다 크고 $90^\circ$ 보다 작은 각), <strong>직각</strong>($90^\circ$), <strong>둔각</strong>($90^\circ$ 보다 크고 $180^\circ$ 보다 작은 각), <strong>평각</strong>($180^\circ$, 일직선).</li>
<li><strong>여각</strong>: 두 각의 합이 $90^\circ$ 일 때 서로 여각. $x$ 의 여각 $=90^\circ-x$.</li>
<li><strong>보각</strong>: 두 각의 합이 $180^\circ$ 일 때 서로 보각. $x$ 의 보각 $=180^\circ-x$.</li>
<li><strong>맞꼭지각</strong>: 두 직선이 한 점에서 만날 때 생기는 네 각 중 서로 마주 보는 두 각. <strong>맞꼭지각의 크기는 같아요.</strong></li>
</ul>
</div>

<svg viewBox="0 0 220 150" width="250" role="img" aria-label="두 직선이 만나 생기는 맞꼭지각 a, b, c, d" style="display:block;margin:10px auto;color:inherit">
<line x1="20" y1="120" x2="200" y2="30" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="35" x2="190" y2="115" stroke="currentColor" stroke-width="2"/>
<text x="107" y="55" font-size="13" text-anchor="middle" fill="currentColor">a</text>
<text x="107" y="105" font-size="13" text-anchor="middle" fill="currentColor">c</text>
<text x="150" y="80" font-size="13" text-anchor="middle" fill="currentColor">b</text>
<text x="66" y="80" font-size="13" text-anchor="middle" fill="currentColor">d</text>
<text x="110" y="142" font-size="11" text-anchor="middle" fill="currentColor">a 와 c, b 와 d 는 맞꼭지각 (크기가 같음)</text>
</svg>

<div class="why"><strong class="label">왜 맞꼭지각은 같을까?</strong>
<p>위 그림에서 $\angle a+\angle b=180^\circ$ (평각)이고, $\angle b+\angle c=180^\circ$ (평각)이에요. 두 식에서 $\angle b$ 를 지우면 $\angle a=\angle c$ 가 돼요. $\angle b$ 와 $\angle d$ 도 같은 방법으로 같다는 것을 알 수 있어요.</p>
</div>

<div class="def"><strong class="label">직선 위의 각, 그리고 한 점에서 생긴 각</strong>
<ul>
<li>한 직선 위의 한 점에서 이웃한 여러 각의 합은 <strong>$180^\circ$</strong> 예요.</li>
<li>한 점에서 모든 방향의 각을 한 바퀴 합하면 <strong>$360^\circ$</strong> 예요.</li>
<li>세 직선이 한 점에서 만나 생긴 <strong>여섯 개의 각</strong>은, 이웃한 세 각의 합이 $180^\circ$ (마주 보는 각은 맞꼭지각)이에요.</li>
</ul>
</div>

<div class="def"><strong class="label">수직과 수직이등분선</strong>
<ul>
<li>두 직선이 이루는 각이 직각이면 <strong>서로 수직</strong>이고, $AB\perp CD$ 로 써요. 이때 한 직선을 다른 직선의 <strong>수선</strong>이라 해요.</li>
<li>직선 $l$ 밖의 점 $P$ 에서 $l$ 에 수선을 그을 때 만나는 점 $H$ 를 <strong>수선의 발</strong>이라 하고, 선분 $PH$ 의 길이를 <strong>점 $P$ 와 직선 $l$ 사이의 거리</strong>라고 해요. (가장 짧은 거리!)</li>
<li>선분 $AB$ 의 중점 $M$ 을 지나면서 $AB$ 에 수직인 직선을 선분 $AB$ 의 <strong>수직이등분선</strong>이라 해요. 이 직선 위의 모든 점은 $A$ 와 $B$ 에서 같은 거리에 있어요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (교점과 교선의 개수)</strong>
<p class="exq">칠각기둥의 교점의 개수와 교선의 개수를 구하세요. 또 오각뿔의 교점과 교선의 개수도 구하세요.</p>
<div class="exa">
<p>교점은 <strong>꼭짓점</strong>, 교선은 <strong>모서리</strong>예요.</p>
<p>칠각기둥: 꼭짓점 $7\times2=14$, 모서리 $7\times3=21$.</p>
<p>오각뿔: 꼭짓점 $5+1=6$, 모서리 $5\times2=10$.</p>
<p><strong>답: 칠각기둥 교점 $14$, 교선 $21$ / 오각뿔 교점 $6$, 교선 $10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (점으로 만드는 직선·반직선·선분)</strong>
<p class="exq">한 평면 위에 어느 세 점도 한 직선 위에 있지 않은 점이 $6$ 개 있어요. 이 중 두 점을 이어서 만들 수 있는 서로 다른 직선, 선분, 반직선은 각각 몇 개인가요?</p>
<div class="exa">
<p>직선: $\dfrac{6\times5}{2}=15$ (개)</p>
<p>선분: 직선과 같은 방법으로 $15$ (개)</p>
<p>반직선: 두 점 $A$, $B$ 마다 $\overrightarrow{AB}$, $\overrightarrow{BA}$ 두 개이므로 $6\times5=30$ (개)</p>
<p><strong>답: 직선 $15$ 개, 선분 $15$ 개, 반직선 $30$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (한 직선 위에 있는 점이 포함된 경우)</strong>
<p class="exq">한 평면 위에 점 $7$ 개가 있고, 이 중 $4$ 개는 한 직선 위에 있으며 나머지 점들은 어느 세 점도 한 직선 위에 있지 않아요. 두 점을 이어서 만들 수 있는 서로 다른 직선은 모두 몇 개인가요?</p>
<div class="exa">
<p>어느 세 점도 한 직선 위에 없다고 할 때는 $\dfrac{7\times6}{2}=21$ 개.</p>
<p>그런데 한 직선 위의 $4$ 개 점에서는 $\dfrac{4\times3}{2}=6$ 개가 모두 같은 직선 하나예요. $6$ 개를 $1$ 개로 줄이니 $21-6+1$.</p>
<p>$21-6+1=16$</p>
<p><strong>답: $16$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (중점의 길이)</strong>
<p class="exq">선분 $AB$ 의 중점을 $M$, 선분 $MB$ 의 중점을 $N$ 이라 해요. $\overline{AB}=18\text{ cm}$ 일 때 $\overline{AN}$ 의 길이를 구하세요.</p>
<div class="exa">
<p>$\overline{MB}=\dfrac12\times18=9$.</p>
<p>$N$ 은 $\overline{MB}$ 의 중점이라 $\overline{MN}=\dfrac12\times9=4.5$.</p>
<p>$\overline{AN}=\overline{AM}+\overline{MN}=9+4.5=13.5$ (또는 $\overline{AB}\times\dfrac34$)</p>
<p><strong>답: $13.5\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (비례와 두 중점 사이의 길이)</strong>
<p class="exq">선분 $AB$ 위의 점 $C$ 에 대하여 $\overline{AC}:\overline{CB}=2:3$ 이고, $M$ 은 $\overline{AC}$ 의 중점, $N$ 은 $\overline{CB}$ 의 중점이에요. $\overline{AB}=20\text{ cm}$ 일 때 $\overline{MN}$ 의 길이를 구하세요.</p>
<div class="exa">
<p>$\overline{AC}=20\times\dfrac25=8$, $\overline{CB}=20\times\dfrac35=12$.</p>
<p>$\overline{MC}=\dfrac12\overline{AC}=4$, $\overline{CN}=\dfrac12\overline{CB}=6$.</p>
<p>$\overline{MN}=\overline{MC}+\overline{CN}=4+6=10$</p>
<p>(비율을 몰라도 $\overline{MN}=\dfrac12(\overline{AC}+\overline{CB})=\dfrac12\overline{AB}$ 로 항상 $10$ 이에요.)</p>
<p><strong>답: $10\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (여각과 보각)</strong>
<p class="exq">$35^\circ$ 의 여각과 보각의 크기를 각각 구하세요.</p>
<div class="exa">
<p>여각: $90^\circ-35^\circ=55^\circ$</p>
<p>보각: $180^\circ-35^\circ=145^\circ$</p>
<p><strong>답: $55^\circ$, $145^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (직선 위의 각에서 x 구하기)</strong>
<p class="exq">한 직선 위의 한 점에서 이웃한 세 각의 크기가 $(x+10)^\circ$, $(2x-5)^\circ$, $(3x+25)^\circ$ 일 때, $x$ 의 값을 구하세요.</p>
<div class="exa">
<p>세 각의 합이 평각 $180^\circ$ 이므로 $(x+10)+(2x-5)+(3x+25)=180$.</p>
<p>$6x+30=180$, $6x=150$, $x=25$.</p>
<p>확인: $35^\circ+45^\circ+100^\circ=180^\circ$ ✓</p>
<p><strong>답: $x=25$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (세 직선이 한 점에서 만날 때)</strong>
<p class="exq">세 직선이 한 점 $O$ 에서 만나 여섯 개의 각이 생겼어요. 이웃한 세 각의 크기가 $(2x+10)^\circ$, $(3x-5)^\circ$, $(x+25)^\circ$ 일 때, $x$ 의 값을 구하세요.</p>
<div class="exa">
<p>세 각 $+$ 그 맞꼭지각 세 개가 한 바퀴($360^\circ$)이고, 맞꼭지각은 같으므로 이웃한 세 각의 합은 $180^\circ$ 예요.</p>
<p>$(2x+10)+(3x-5)+(x+25)=180$, $6x+30=180$, $x=25$.</p>
<p>세 각은 $60^\circ$, $70^\circ$, $50^\circ$ 로 합이 $180^\circ$ ✓</p>
<p><strong>답: $x=25$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (직선의 교점의 개수)</strong>
<p class="exq">한 평면 위에 서로 다른 직선 $5$ 개가 있어요. 이 중 $2$ 개만 서로 평행하고 나머지는 어느 둘도 평행하지 않으며 어느 세 직선도 한 점에서 만나지 않을 때, 교점은 모두 몇 개인가요?</p>
<div class="exa">
<p>평행한 것이 없다면 $\dfrac{5\times4}{2}=10$ 개.</p>
<p>평행한 두 직선은 만나지 않으니 $\dfrac{2\times1}{2}=1$ 개를 빼요. $10-1=9$.</p>
<p><strong>답: $9$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (시계의 각)</strong>
<p class="exq">시계가 $4$ 시 $20$ 분을 가리킬 때, 시침과 분침이 이루는 각(작은 쪽)의 크기를 구하세요.</p>
<div class="exa">
<p>시침은 $1$ 시간에 $30^\circ$, $1$ 분에 $0.5^\circ$ 움직여요. $12$ 시 기준 $30\times4+0.5\times20=130^\circ$.</p>
<p>분침은 $1$ 분에 $6^\circ$ 움직여요. $6\times20=120^\circ$.</p>
<p>두 각의 차: $130^\circ-120^\circ=10^\circ$ (작은 쪽 각)</p>
<p><strong>답: $10^\circ$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>$\overrightarrow{AB}$ 와 $\overrightarrow{BA}$ 를 같은 반직선으로 세는 것. 시작점이 달라서 <strong>서로 달라요</strong>.</li>
<li>한 직선 위에 3점 이상이 있는데도 $\dfrac{n(n-1)}{2}$ 를 그대로 쓰는 것. 같은 직선이 여러 번 세어져요.</li>
<li>여각($90^\circ$)과 보각($180^\circ$)을 헷갈리는 것. "여(어)섯" 아니고 "여각 $=90$": 여각은 <strong>작은 직각 짝꿍</strong>이에요.</li>
<li>시계 문제에서 시침이 정각에만 움직인다고 생각하는 것. 시침도 $1$ 분에 $0.5^\circ$ 씩 움직여요.</li>
<li>교점 = 꼭짓점, 교선 = 모서리를 거꾸로 외우는 것. 점은 점끼리(교점-꼭짓점), 선은 선끼리(교선-모서리).</li>
</ul>
</div>`,
        tip: r`
<p><strong>"여각은 $90$, 보각은 $180$"</strong> — 여각의 "여"는 "<strong>여</strong>기 직각($90^\circ$)", 보각의 "보"는 "<strong>보</strong>통 일직선($180^\circ$)"으로 묶어 외워 보세요.</p>
<p><strong>각 구하기는 방정식으로!</strong> "한 직선 위"이면 합이 $180$, "한 점에서 한 바퀴"이면 합이 $360$. 식을 세워 한 번에 풀면 돼요.</p>
<p><strong>직선·교점 개수</strong>는 공식 $\dfrac{n(n-1)}{2}$ 하나로 시작해서 "겹치는 것"만 보정하세요. 평행한 $k$ 개가 있으면 $-\dfrac{k(k-1)}{2}$, 한 직선 위에 $k$ 점이면 $-\dfrac{k(k-1)}{2}+1$.</p>
<p><strong>시계의 각</strong>: $|30h-5.5m|$ 로 바로 구해요. ($h$ 시 $m$ 분, $180^\circ$ 를 넘으면 $360^\circ$ 에서 빼요.) 예) $4$ 시 $20$ 분: $|120-110|=10^\circ$.</p>`
      },

      /* ───────── 1. 위치 관계 ───────── */
      {
        title: '위치 관계',
        body: r`
<p class="lead-line">점·직선·평면이 서로 "만나나? 안 만나나? 평행한가? 꼬였나?" 를 구분하는 것이 핵심이에요. 특히 공간에서는 <strong>꼬인 위치</strong>가 새로 등장해요.</p>

<div class="def"><strong class="label">점과 직선, 점과 평면</strong>
<ul>
<li>점 $A$ 가 직선 $l$ 위에 <strong>있다</strong>(직선이 점을 지난다), 또는 직선 $l$ 위에 <strong>있지 않다</strong>(직선 밖에 있다).</li>
<li>점이 평면 위에 있을 수도 있고, 평면 밖에 있을 수도 있어요.</li>
</ul>
</div>

<div class="def"><strong class="label">평면에서 두 직선의 위치 관계</strong>
<ul>
<li><strong>한 점에서 만난다</strong> (교점이 $1$ 개)</li>
<li><strong>평행하다</strong>: 만나지 않는다. $l\parallel m$ 로 써요. (평행한 두 직선은 어디까지 늘려도 만나지 않아요.)</li>
<li><strong>일치한다</strong>: 두 직선이 완전히 겹친다.</li>
</ul>
</div>

<div class="def"><strong class="label">공간에서 두 직선의 위치 관계</strong>
<ul>
<li><strong>한 점에서 만난다</strong></li>
<li><strong>평행하다</strong></li>
<li><strong>꼬인 위치에 있다</strong>: <strong>만나지도 않고 평행하지도 않은</strong> 관계. 꼬인 위치에 있는 두 직선은 <strong>한 평면 위에 있지 않아요</strong>.</li>
</ul>
<p>한 평면 위에 있는 두 직선은 만나거나 평행하기만 하니, "꼬인 위치"는 공간에서만 생겨요.</p>
</div>

<div class="def"><strong class="label">직선과 평면의 위치 관계</strong>
<ul>
<li><strong>포함된다</strong>: 직선이 평면 위에 완전히 놓여 있다.</li>
<li><strong>한 점에서 만난다</strong>: 직선이 평면을 뚫고 지나간다. (특히 평면 위의 모든 직선에 수직이면 <strong>수직</strong>)</li>
<li><strong>평행하다</strong>: 직선과 평면이 만나지 않는다.</li>
</ul>
</div>

<div class="def"><strong class="label">두 평면의 위치 관계</strong>
<ul>
<li><strong>한 직선에서 만난다</strong>: 그 직선이 <strong>교선</strong>. (두 평면이 직각이면 <strong>수직</strong>)</li>
<li><strong>평행하다</strong>: 만나지 않는다. 일치하는 경우는 같은 평면이에요.</li>
</ul>
</div>

<svg viewBox="0 0 230 160" width="260" role="img" aria-label="직육면체 ABCD-EFGH. 모서리 AB 와 꼬인 위치에 있는 모서리 CG" style="display:block;margin:10px auto;color:inherit">
<polygon points="40,50 140,50 140,130 40,130" fill="none" stroke="currentColor" stroke-width="2"/>
<polygon points="80,20 180,20 180,100 80,100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.8"/>
<line x1="40" y1="50" x2="80" y2="20" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="50" x2="180" y2="20" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="130" x2="180" y2="100" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="130" x2="80" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.8"/>
<text x="26" y="56" font-size="12" fill="currentColor">E</text>
<text x="144" y="62" font-size="12" fill="currentColor">F</text>
<text x="184" y="22" font-size="12" fill="currentColor">G</text>
<text x="68" y="16" font-size="12" fill="currentColor">H</text>
<text x="26" y="142" font-size="12" fill="currentColor">A</text>
<text x="144" y="144" font-size="12" fill="currentColor">B</text>
<text x="184" y="108" font-size="12" fill="currentColor">C</text>
<text x="68" y="108" font-size="12" fill="currentColor">D</text>
<text x="115" y="155" font-size="11" text-anchor="middle" fill="currentColor">직육면체 ABCD-EFGH (앞면 ABFE)</text>
</svg>

<div class="def"><strong class="label">직육면체 ABCD-EFGH 로 연습하기 (밑면 ABCD, 윗면 EFGH, 옆 모서리 AE, BF, CG, DH)</strong>
<p>모서리 $\overline{AB}$ 를 기준으로 나머지 $11$ 개의 모서리를 나눠 보면:</p>
<table>
<tr><th>관계</th><th>모서리</th><th>개수</th></tr>
<tr><td>평행</td><td>$\overline{CD},\ \overline{EF},\ \overline{GH}$</td><td>$3$</td></tr>
<tr><td>한 점에서 만남</td><td>$\overline{BC},\ \overline{DA},\ \overline{AE},\ \overline{BF}$</td><td>$4$</td></tr>
<tr><td>꼬인 위치</td><td>$\overline{CG},\ \overline{DH},\ \overline{FG},\ \overline{HE}$</td><td>$4$</td></tr>
</table>
<p>합: $3+4+4=11$ ✓ (자기 자신은 제외)</p>
<p>모서리 $\overline{AB}$ 와 면의 관계: 포함된 면 <strong>$ABCD,\ ABFE$</strong> ($2$ 개), 평행한 면 <strong>$CDHG,\ EFGH$</strong> ($2$ 개), 한 점에서 만나는 면 <strong>$BCGF,\ DAEH$</strong> ($2$ 개).</p>
<p>면 $ABCD$ 와 평행한 면은 $EFGH$ ($1$ 개), 수직으로 만나는 면은 나머지 $4$ 개예요.</p>
</div>

<div class="why"><strong class="label">왜 이렇게 세면 될까?</strong>
<p>직육면체의 한 꼭짓점에서는 모서리가 $3$ 개 만나요. 기준 모서리 $\overline{AB}$ 의 양 끝($A$, $B$)에서 만나는 모서리는 각각 $2$ 개씩 모두 $4$ 개(<strong>만남</strong>)이고, 같은 방향으로 평행한 모서리는 $3$ 개, 나머지 $4$ 개가 꼬인 위치예요. 같은 구조가 모든 모서리에 똑같이 적용되니까 직육면체에서 쌍의 개수는 평행한 쌍 $12\times3\div2=18$, 만나는 쌍 $12\times4\div2=24$, 꼬인 쌍 $12\times4\div2=24$ 예요. ($18+24+24=66=\dfrac{12\times11}{2}$ ✓)</p>
</div>

<div class="ex"><strong class="label">예시 1 (직육면체에서 모서리 세기)</strong>
<p class="exq">직육면체 $ABCD-EFGH$ 에서 모서리 $\overline{AB}$ 와 꼬인 위치에 있는 모서리를 모두 구하세요.</p>
<div class="exa">
<p>$\overline{AB}$ 와 만나는 모서리는 $A$ 또는 $B$ 를 지나는 $\overline{BC},\ \overline{DA},\ \overline{AE},\ \overline{BF}$, 평행한 모서리는 $\overline{CD},\ \overline{EF},\ \overline{GH}$ 예요.</p>
<p>남은 것: $\overline{CG},\ \overline{DH},\ \overline{FG},\ \overline{HE}$. 만나지도 않고 평행하지도 않으므로 꼬인 위치예요.</p>
<p><strong>답: $\overline{CG},\ \overline{DH},\ \overline{FG},\ \overline{HE}$ ($4$ 개)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (모서리와 면의 위치 관계)</strong>
<p class="exq">직육면체 $ABCD-EFGH$ 에서 모서리 $\overline{AE}$ 와 평행한 면, 모서리 $\overline{AE}$ 를 포함한 면의 개수를 각각 구하세요.</p>
<div class="exa">
<p>$\overline{AE}$ 는 옆 모서리라서 포함된 면은 $ABFE$, $DAEH$ 로 $2$ 개예요.</p>
<p>평행한 면은 $\overline{AE}$ 가 지나지 않는 면 중 만나지 않는 $BCGF$, $CDHG$ 로 $2$ 개예요.</p>
<p>(한 점에서 만나는 면은 $ABCD$, $EFGH$ 로 $2$ 개)</p>
<p><strong>답: 평행한 면 $2$ 개, 포함한 면 $2$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (삼각기둥에서 꼬인 위치)</strong>
<p class="exq">삼각기둥 $ABC-DEF$ (밑면 $ABC$, 윗면 $DEF$, 옆 모서리 $\overline{AD},\ \overline{BE},\ \overline{CF}$) 에서 모서리 $\overline{AB}$ 와 꼬인 위치에 있는 모서리의 개수를 구하세요.</p>
<div class="exa">
<p>$\overline{AB}$ 와 만나는 모서리: $\overline{BC},\ \overline{CA},\ \overline{AD},\ \overline{BE}$ ($4$ 개). 평행한 모서리: $\overline{DE}$ ($1$ 개).</p>
<p>전체 모서리는 $9$ 개이고 자기 자신을 빼면 $8$ 개이므로 꼬인 위치는 $8-4-1=3$ 개예요. 구체적으로 $\overline{EF},\ \overline{FD},\ \overline{CF}$ 예요.</p>
<p><strong>답: $3$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (사각뿔에서 위치 관계)</strong>
<p class="exq">사각뿔 $P-ABCD$ (밑면 $ABCD$ 는 직사각형) 에서 모서리 $\overline{AB}$ 와 꼬인 위치에 있는 모서리를 구하세요.</p>
<div class="exa">
<p>$\overline{AB}$ 와 만나는 모서리: $\overline{BC},\ \overline{DA},\ \overline{PA},\ \overline{PB}$. 평행한 모서리: $\overline{CD}$.</p>
<p>남은 모서리 $\overline{PC},\ \overline{PD}$ 는 만나지도 평행하지도 않아요.</p>
<p><strong>답: $\overline{PC},\ \overline{PD}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (두 조건을 동시에 만족하는 모서리)</strong>
<p class="exq">직육면체 $ABCD-EFGH$ 에서 모서리 $\overline{AB}$ 와 꼬인 위치에 있고, 동시에 면 $ABCD$ 와 평행한 모서리를 모두 구하세요.</p>
<div class="exa">
<p>$\overline{AB}$ 와 꼬인 모서리: $\overline{CG},\ \overline{DH},\ \overline{FG},\ \overline{HE}$.</p>
<p>면 $ABCD$ 와 평행한 모서리는 윗면 $EFGH$ 에 있는 모서리들이에요. 위 네 개 중에서는 $\overline{FG},\ \overline{HE}$.</p>
<p>($\overline{CG},\ \overline{DH}$ 는 면 $ABCD$ 와 한 점에서 만나요.)</p>
<p><strong>답: $\overline{FG},\ \overline{HE}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (옳은 설명의 개수)</strong>
<p class="exq">다음 중 옳은 것을 모두 고르세요. (모두 공간에 있는 서로 다른 직선·평면)<br>① 한 평면에 평행한 두 직선은 서로 평행하다.<br>② 평행한 두 직선은 만나지 않는다.<br>③ 만나지 않는 두 직선은 평행하다.<br>④ 한 직선에 수직인 두 직선은 평행하다.<br>⑤ 평행한 두 평면은 만나지 않는다.</p>
<div class="exa">
<p>① 거짓: 같은 평면에 평행하더라도 두 직선이 서로 꼬인 위치일 수 있어요.</p>
<p>② 참: 평행의 정의.</p>
<p>③ 거짓: 공간에서는 만나지 않아도 <strong>꼬인 위치</strong>일 수 있어요.</p>
<p>④ 거짓: 한 직선에 수직인 직선은 여러 방향으로 돌아가며 만들 수 있어서 평행하지 않을 수 있어요. (평면에서는 참)</p>
<p>⑤ 참: 평행의 정의.</p>
<p><strong>답: ②, ⑤ (옳은 것은 $2$ 개)</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (쌍의 개수)</strong>
<p class="exq">직육면체의 $12$ 개 모서리 중 서로 꼬인 위치에 있는 모서리의 쌍은 모두 몇 쌍인가요? (순서가 다른 쌍은 같은 쌍으로 셉니다.)</p>
<div class="exa">
<p>각 모서리와 꼬인 위치에 있는 모서리는 $4$ 개씩이에요.</p>
<p>$12\times4=48$ 인데, 한 쌍을 두 번(양쪽에서) 센 것이므로 $2$ 로 나눠요.</p>
<p>$48\div2=24$</p>
<p><strong>답: $24$ 쌍</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"만나지 않으면 평행"이라고 말하는 것. <strong>공간에서는 꼬인 위치</strong>도 있어요.</li>
<li>꼬인 위치를 센다면서 평행한 것을 같이 세는 것. 만남, 평행, 꼬임을 따로 센 다음 합이 (전체 $-1$) 인지 확인하세요.</li>
<li>입체도형이 직육면체가 아닌데 직육면체의 규칙을 그대로 쓰는 것. 삼각기둥이나 사각뿔은 꼭짓점에서 만나는 모서리 수가 달라요.</li>
<li>모서리가 "포함된다"와 "한 점에서 만난다"를 혼동하는 것. 선분의 <strong>양 끝점이 모두</strong> 면 위에 있으면 포함이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>세 칸 표 전략</strong>: 기준 모서리를 정하고 나머지를 <strong>"만남 / 평행 / 꼬임"</strong> 세 칸에 나눠 적어요. 합이 (전체 모서리 $-1$) 이면 빠진 게 없는 거예요.</p>
<p><strong>꼬인 위치 찾는 순서</strong>: ① 같은 꼭짓점을 가진 모서리 → 만남. ② 같은 방향으로 나란한 모서리 → 평행. ③ 남은 것 → 꼬임. (같은 평면 위에 있지 않아요)</p>
<p><strong>직육면체 암기용</strong>: 한 모서리당 평행 $3$, 만남 $4$, 꼬임 $4$. 면과의 관계는 포함 $2$, 평행 $2$, 한 점에서 만남 $2$. 면 하나당 평행한 면 $1$, 수직인 면 $4$.</p>
<p><strong>"참/거짓" 문제</strong>는 반례 하나만 찾으면 거짓이에요. 직육면체 안에서 직접 확인해 보세요.</p>`
      },

      /* ───────── 2. 평행선의 성질 ───────── */
      {
        title: '평행선의 성질',
        body: r`
<p class="lead-line">두 직선이 평행하면 <strong>동위각과 엇각의 크기가 같고, 동측내각의 합은 $180^\circ$</strong> 예요. 거꾸로, 동위각이나 엇각이 같으면 두 직선은 평행해요.</p>

<div class="def"><strong class="label">동위각과 엇각</strong>
<p>두 직선 $l$, $m$ 이 다른 한 직선과 만나면 $8$ 개의 각이 생겨요.</p>
<ul>
<li><strong>동위각</strong>: 같은 위치에 있는 두 각 (위쪽 왼쪽끼리, 아래쪽 오른쪽끼리 등)</li>
<li><strong>엇각</strong>: 두 직선 안쪽에서 <strong>엇갈린</strong> 위치에 있는 두 각 (Z 모양)</li>
<li><strong>동측내각</strong>: 두 직선 안쪽에서 <strong>같은 쪽</strong>에 있는 두 각 (ㄷ 모양, 합이 $180^\circ$)</li>
</ul>
</div>

<svg viewBox="0 0 240 190" width="270" role="img" aria-label="평행한 두 직선 l, m 과 한 직선이 만나서 생긴 8개의 각 a~h" style="display:block;margin:10px auto;color:inherit">
<line x1="15" y1="55" x2="225" y2="55" stroke="currentColor" stroke-width="2"/>
<line x1="15" y1="135" x2="225" y2="135" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="8" x2="88" y2="182" stroke="currentColor" stroke-width="2"/>
<text x="20" y="48" font-size="12" fill="currentColor">l</text>
<text x="20" y="128" font-size="12" fill="currentColor">m</text>
<text x="122" y="46" font-size="12" fill="currentColor">a</text>
<text x="146" y="46" font-size="12" fill="currentColor">b</text>
<text x="116" y="72" font-size="12" fill="currentColor">c</text>
<text x="144" y="72" font-size="12" fill="currentColor">d</text>
<text x="70" y="126" font-size="12" fill="currentColor">e</text>
<text x="98" y="126" font-size="12" fill="currentColor">f</text>
<text x="66" y="152" font-size="12" fill="currentColor">g</text>
<text x="96" y="152" font-size="12" fill="currentColor">h</text>
</svg>

<div class="formula">
$$l\parallel m\ \Longrightarrow\ \text{동위각 }(a=e,\ b=f,\ c=g,\ d=h)\text{ 은 같다}$$
$$l\parallel m\ \Longrightarrow\ \text{엇각 }(c=f,\ d=e)\text{ 은 같다}$$
$$l\parallel m\ \Longrightarrow\ \text{동측내각의 합 }(c+e=180^\circ,\ d+f=180^\circ)$$
$$\text{동위각(또는 엇각)이 같으면 }l\parallel m$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>동위각이 같다</strong>: $l\parallel m$ 이면 한 직선을 평행이동하는 것처럼 $l$ 위의 각을 $m$ 위로 그대로 옮길 수 있어서, 같은 위치의 각(동위각)은 같아요.</p>
<p><strong>엇각이 같다</strong>: 위 그림에서 $\angle c$ 와 $\angle b$ 는 맞꼭지각이라 같고, $\angle b$ 와 $\angle f$ 는 동위각이라 같아요. 그러니 $\angle c=\angle f$ (엇각) 예요.</p>
<p><strong>동측내각의 합이 $180^\circ$</strong>: $\angle e$ 의 동위각이 $\angle a$ 이고 $\angle a+\angle c=180^\circ$ (일직선) 이니까 $\angle c+\angle e=180^\circ$ 예요.</p>
</div>

<div class="def"><strong class="label">꺾인 선과 보조선</strong>
<p>평행한 두 직선 사이에서 선이 꺾이는 점 $P$ 가 있으면, <strong>$P$ 를 지나 두 직선에 평행한 보조선</strong>을 그어요. 그러면 엇각이 생겨서</p>
<div class="formula">
$$\angle APB=\angle a+\angle b$$
</div>
<p>(보조선 위쪽 각 $=l$ 쪽 엇각, 아래쪽 각 $=m$ 쪽 엇각)</p>
</div>

<div class="def"><strong class="label">삼각형과 평행선</strong>
<p>삼각형 $ABC$ 의 꼭짓점 $A$ 를 지나고 $\overline{BC}$ 에 평행한 직선을 그으면, 엇각을 이용해 $\angle B+\angle A+\angle C=180^\circ$ (삼각형의 내각의 합)을 바로 설명할 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (동위각, 엇각, 동측내각)</strong>
<p class="exq">$l\parallel m$ 이고 $\angle a=70^\circ$ 일 때, $\angle a$ 의 동위각, 엇각, 동측내각의 크기를 각각 구하세요.</p>
<div class="exa">
<p>동위각 $=$ 엇각 $=\angle a=70^\circ$ (평행선에서 같아요).</p>
<p>동측내각은 합이 $180^\circ$ 이므로 $180^\circ-70^\circ=110^\circ$.</p>
<p><strong>답: 동위각 $70^\circ$, 엇각 $70^\circ$, 동측내각 $110^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (동측내각)</strong>
<p class="exq">$l\parallel m$ 이고 두 직선과 한 직선이 만나서 생긴 두 동측내각 중 한 각이 $115^\circ$ 일 때, 다른 한 각의 크기를 구하세요.</p>
<div class="exa">
<p>동측내각의 합은 $180^\circ$ 이므로 $180^\circ-115^\circ=65^\circ$.</p>
<p><strong>답: $65^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (평행 판별)</strong>
<p class="exq">두 직선 $l$, $m$ 이 다른 한 직선과 만나서 생긴 동위각이 각각 $75^\circ$, $75^\circ$ 이면 평행한가요? 엇각이 각각 $80^\circ$, $85^\circ$ 이면요?</p>
<div class="exa">
<p>동위각이 같으므로 $l\parallel m$ <strong>평행</strong>해요.</p>
<p>엇각이 $80^\circ\ne85^\circ$ 로 다르므로 <strong>평행하지 않아요</strong>.</p>
<p><strong>답: 평행하다 / 평행하지 않다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (방정식으로 x 구하기: 엇각)</strong>
<p class="exq">$l\parallel m$ 이고 엇각인 $\angle a=(2x+10)^\circ$, $\angle b=(3x-20)^\circ$ 일 때, $x$ 의 값과 $\angle a$ 의 크기를 구하세요.</p>
<div class="exa">
<p>엇각은 같으므로 $2x+10=3x-20$, $30=x$.</p>
<p>$\angle a=2\times30+10=70^\circ$ (확인: $\angle b=3\times30-20=70^\circ$ ✓)</p>
<p><strong>답: $x=30$, $\angle a=70^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (방정식으로 x 구하기: 동측내각)</strong>
<p class="exq">$l\parallel m$ 이고 동측내각인 $\angle a=(x+40)^\circ$, $\angle b=(2x+20)^\circ$ 일 때, $\angle a$ 의 크기를 구하세요.</p>
<div class="exa">
<p>동측내각의 합이 $180^\circ$ 이므로 $(x+40)+(2x+20)=180$.</p>
<p>$3x+60=180$, $3x=120$, $x=40$.</p>
<p>$\angle a=40+40=80^\circ$ (그리고 $\angle b=100^\circ$, 합 $180^\circ$ ✓)</p>
<p><strong>답: $80^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (꺾인 선)</strong>
<p class="exq">$l\parallel m$ 이고 두 직선 사이의 점 $P$ 에서 꺾인 $\angle APB=85^\circ$ 예요. 점 $P$ 를 지나 $l$ 에 평행한 직선을 그었을 때 $l$ 쪽의 엇각이 $35^\circ$ 이면, $m$ 쪽의 엇각은 몇 도인가요?</p>
<div class="exa">
<p>$\angle APB$ 는 보조선으로 위·아래 두 각으로 나뉘고, 각각은 $l$ 쪽 엇각, $m$ 쪽 엇각과 같아요.</p>
<p>$35^\circ+\angle b=85^\circ$ 이므로 $\angle b=50^\circ$.</p>
<p><strong>답: $50^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (삼각형과 평행선)</strong>
<p class="exq">삼각형 $ABC$ 에서 꼭짓점 $A$ 를 지나고 $\overline{BC}$ 에 평행한 직선 위에 점 $D$ ($B$ 쪽), $E$ ($C$ 쪽)를 잡았어요. $\angle DAB=50^\circ$, $\angle EAC=60^\circ$ 일 때 $\angle BAC$ 의 크기를 구하세요.</p>
<div class="exa">
<p>$\angle DAB$ 와 $\angle ABC$ 는 엇각이라 $\angle ABC=50^\circ$, $\angle EAC$ 와 $\angle ACB$ 도 엇각이라 $\angle ACB=60^\circ$.</p>
<p>$D,\ A,\ E$ 가 한 직선 위에 있으므로 $50^\circ+\angle BAC+60^\circ=180^\circ$, $\angle BAC=70^\circ$.</p>
<p>(삼각형 내각의 합 $50+60+70=180$ ✓)</p>
<p><strong>답: $70^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (여러 각을 따라가며 구하기)</strong>
<p class="exq">$l\parallel m$ 이고 $\angle a=65^\circ$ 예요. $\angle b$ 는 $\angle a$ 의 엇각이고, $\angle c$ 는 $\angle b$ 와 합이 $180^\circ$ 인 이웃한 각일 때, $\angle c$ 의 크기를 구하세요.</p>
<div class="exa">
<p>$\angle b=\angle a=65^\circ$ (엇각).</p>
<p>$\angle c=180^\circ-65^\circ=115^\circ$.</p>
<p><strong>답: $115^\circ$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>두 직선이 평행하다는 조건 없이</strong> 동위각·엇각이 같다고 쓰는 것. 평행하지 않으면 같지 않아요.</li>
<li>동측내각을 "크기가 같다"로 쓰는 것. 같은 게 아니라 <strong>합이 $180^\circ$</strong> 예요.</li>
<li>엇각을 바깥쪽에서 찾는 것. 엇각은 두 직선 <strong>사이(안쪽)</strong>에서 엇갈린 각이에요.</li>
<li>꺾인 선 문제에서 보조선 없이 풀려는 것. 꺾인 점을 지나는 평행선을 그어 보세요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>글자 모양으로 찾기</strong>: 동위각은 <strong>F</strong> 모양, 엇각은 <strong>Z</strong> 모양, 동측내각은 <strong>ㄷ(C)</strong> 모양이에요. Z는 같고(엇각), F도 같고(동위각), C는 합이 $180^\circ$ 예요.</p>
<p><strong>각 문제의 필승 순서</strong>: ① 평행선 표시 확인 → ② 모르는 각과 가까운 아는 각을 찾기 → ③ 맞꼭지각 / 동위각 / 엇각으로 옮기기 → ④ 일직선이면 $180^\circ$ 로 마무리.</p>
<p><strong>꺾인 점 $P$ 가 여러 개</strong>이면 각 꺾인 점마다 보조선을 긋거나, "왼쪽으로 꺾인 각의 합 $=$ 오른쪽으로 꺾인 각의 합"을 써요.</p>
<p><strong>식으로 풀 때</strong>: 엇각·동위각이면 "$=$", 동측내각이면 "$+\ \cdots=180$" 으로 식을 세우세요.</p>`
      },

      /* ───────── 3. 수직과 거리 (생성기 없음) ───────── */
      {
        title: '수직과 거리',
        body: r`
<p class="lead-line">"가장 짧은 거리"는 언제나 <strong>수직으로 내린 선</strong>이에요. 점과 직선 사이의 거리, 평행선 사이의 거리가 모두 이 아이디어예요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li>직선 $l$ 밖의 한 점 $P$ 에서 $l$ 에 내린 수선의 발 $H$ 까지의 거리 $\overline{PH}$ 가 <strong>점 $P$ 와 직선 $l$ 사이의 거리</strong>. 점 $P$ 에서 $l$ 위의 다른 점까지의 거리는 모두 이보다 길어요.</li>
<li>평행한 두 직선 사이의 거리는 한 직선 위의 아무 점에서 다른 직선에 내린 수선의 길이로, 어디서 재도 항상 같아요.</li>
<li>선분 $AB$ 의 수직이등분선 위의 점은 $A$, $B$ 에서 <strong>같은 거리</strong>에 있어요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1</strong>
<p class="exq">직각삼각형 $ABC$ ($\angle B=90^\circ$) 에서 $\overline{AB}=6$, $\overline{BC}=8$, $\overline{AC}=10$ 일 때, 점 $B$ 와 직선 $AC$ 사이의 거리를 구하세요.</p>
<div class="exa">
<p>삼각형의 넓이를 두 가지로 구해요. $\dfrac12\times6\times8=24$.</p>
<p>점 $B$ 에서 $\overline{AC}$ 에 내린 수선의 길이를 $h$ 라 하면 넓이는 $\dfrac12\times10\times h=5h$.</p>
<p>$5h=24$, $h=\dfrac{24}{5}=4.8$</p>
<p><strong>답: $4.8$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">좌표평면에서 점 $P(3,\ 5)$ 와 $x$ 축 사이의 거리를 구하세요.</p>
<div class="exa">
<p>$x$ 축에 내린 수선의 발은 $(3,\ 0)$ 이고, 거리는 $y$ 좌표의 절댓값 $|5|=5$ 예요.</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3</strong>
<p class="exq">선분 $AB$ 의 수직이등분선 위의 점 $P$ 에서 $\overline{PA}=7\text{ cm}$ 일 때, $\overline{PB}$ 의 길이를 구하세요.</p>
<div class="exa">
<p>수직이등분선 위의 점은 두 끝점에서 같은 거리에 있으므로 $\overline{PB}=\overline{PA}=7\text{ cm}$.</p>
<p><strong>답: $7\text{ cm}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>점과 직선 사이의 거리를 비스듬한 선분으로 재는 것. 반드시 <strong>수직으로</strong> 내린 선분이에요.</li>
<li>수직이등분선과 이등분선을 혼동하는 것. 수직이등분선은 <strong>수직 + 이등분(중점을 지남)</strong> 둘 다 만족해요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>삼각형의 넓이를 두 방법으로 구하면</strong> 직각삼각형의 빗변에 내린 수선의 길이 (예: $\dfrac{ab}{c}$)도 쉽게 구해요.</p>
<p><strong>좌표평면에서</strong> $x$ 축까지의 거리는 $|y|$, $y$ 축까지의 거리는 $|x|$ 예요.</p>`
      }
    ],
    examples: [
      {
        q: r`한 평면 위에 서로 다른 점 $6$ 개가 있고 이 중 $3$ 개가 한 직선 위에 있을 때, 두 점을 이어서 만들 수 있는 서로 다른 직선은 모두 몇 개인지 구하시오. (나머지 세 점은 어느 세 점도 한 직선 위에 있지 않아요.)`,
        a: r`<p>일반적인 경우의 직선 수: $\dfrac{6\times5}{2}=15$.</p>
<p>한 직선 위의 $3$ 점에서는 $\dfrac{3\times2}{2}=3$ 개가 모두 같은 직선이므로 $3$ 개를 $1$ 개로 줄여요.</p>
<p>$15-3+1=13$</p>
<p><strong>답: $13$ 개</strong></p>`
      },
      {
        q: r`선분 $AB$ 의 중점을 $M$, 선분 $MB$ 의 중점을 $N$ 이라 하자. $\overline{AB}=24\text{ cm}$ 일 때 $\overline{AN}$ 의 길이를 구하시오.`,
        a: r`<p>$\overline{AM}=\overline{MB}=12$, $\overline{MN}=\dfrac12\overline{MB}=6$.</p>
<p>$\overline{AN}=12+6=18$</p>
<p><strong>답: $18\text{ cm}$</strong></p>`
      },
      {
        q: r`한 직선 위의 한 점에서 이웃한 세 각의 크기가 $(2x+10)^\circ$, $(x+20)^\circ$, $(3x-6)^\circ$ 일 때, $x$ 의 값을 구하시오.`,
        a: r`<p>세 각의 합이 $180^\circ$ 이므로 $(2x+10)+(x+20)+(3x-6)=180$.</p>
<p>$6x+24=180$, $6x=156$, $x=26$.</p>
<p>확인: $62^\circ+46^\circ+72^\circ=180^\circ$ ✓</p>
<p><strong>답: $x=26$</strong></p>`
      },
      {
        q: r`직육면체 $ABCD-EFGH$ 에서 모서리 $\overline{AB}$ 와 평행한 모서리의 개수와 꼬인 위치에 있는 모서리의 개수의 합을 구하시오.`,
        a: r`<p>평행한 모서리: $\overline{CD},\ \overline{EF},\ \overline{GH}$ ($3$ 개). 꼬인 위치에 있는 모서리: $\overline{CG},\ \overline{DH},\ \overline{FG},\ \overline{HE}$ ($4$ 개).</p>
<p>합: $3+4=7$</p>
<p><strong>답: $7$</strong></p>`
      },
      {
        q: r`$l\parallel m$ 이고 두 직선 사이의 점 $P$ 에서 꺾인 $\angle APB=100^\circ$ 이다. 점 $P$ 를 지나 $l$ 에 평행한 직선을 그을 때 $l$ 쪽의 엇각이 $40^\circ$ 이면 $m$ 쪽의 엇각의 크기를 구하시오.`,
        a: r`<p>$\angle APB=(l\text{ 쪽 엇각})+(m\text{ 쪽 엇각})$ 이므로 $100^\circ=40^\circ+x$.</p>
<p>$x=60^\circ$</p>
<p><strong>답: $60^\circ$</strong></p>`
      },
      {
        q: r`$l\parallel m$ 이고 동측내각인 $\angle a=(3x+10)^\circ$, $\angle b=(2x+30)^\circ$ 일 때, $\angle a$ 의 크기를 구하시오.`,
        a: r`<p>동측내각의 합이 $180^\circ$ 이므로 $(3x+10)+(2x+30)=180$, $5x+40=180$, $x=28$.</p>
<p>$\angle a=3\times28+10=94^\circ$ (그리고 $\angle b=86^\circ$, 합 $180^\circ$ ✓)</p>
<p><strong>답: $94^\circ$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'congruence', no: 7, part: '기하', title: '작도와 합동',
    summary: '눈금 없는 자와 컴퍼스로 그리기, 삼각형이 만들어질 조건, 삼각형의 합동 조건(SSS·SAS·ASA)',
    sections: [
      /* ───────── 0. 작도 ───────── */
      {
        title: '작도',
        body: r`
<p class="lead-line">눈금 없는 자와 컴퍼스, 딱 두 가지 도구만으로 길이와 각을 똑같이 옮기고 반으로 나눌 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>작도</strong>란 <strong>눈금 없는 자</strong>와 <strong>컴퍼스</strong>만을 사용하여 도형을 그리는 것입니다.</p>
<ul>
<li><strong>눈금 없는 자</strong>: 두 점을 이어 선분이나 직선을 긋거나, 선분을 길게 늘일 때만 써요. <strong>길이를 재면 안 됩니다.</strong></li>
<li><strong>컴퍼스</strong>: 원이나 호를 그리거나, 어떤 선분의 길이를 다른 곳으로 <strong>옮길 때</strong> 써요.</li>
</ul>
<p>"각도기와 눈금자로 재서 그리면 되잖아?" 싶지만, 작도는 <strong>재지 않고도 정확하게</strong> 그릴 수 있다는 것을 보여 주는 약속이에요. 고대 그리스 사람들이 이 규칙으로 기하학을 만들었답니다.</p>
</div>

<div class="def"><strong class="label">① 길이가 같은 선분의 작도</strong>
<p>선분 $AB$ 와 길이가 같은 선분 $PQ$ 를 직선 $l$ 위에 그려 볼게요.</p>
<ol>
<li>자로 직선 $l$ 을 긋고, 그 위에 점 $P$ 를 잡습니다.</li>
<li>컴퍼스를 벌려 $A$ 와 $B$ 에 맞춰 <strong>$\overline{AB}$ 의 길이</strong>를 잽니다.</li>
<li>컴퍼스의 바늘을 $P$ 에 꽂고 원을 그려 직선 $l$ 과 만나는 점을 $Q$ 라 합니다.</li>
</ol>
<p>그러면 $\overline{PQ}=\overline{AB}$ 입니다. (컴퍼스를 벌린 폭이 그대로 길이가 돼요.)</p>
</div>

<div class="def"><strong class="label">② 크기가 같은 각의 작도</strong>
<p>$\angle XOY$ 와 크기가 같은 각을 반직선 $O'X'$ 를 한 변으로 해서 그려 볼게요.</p>
<ol>
<li>$O$ 를 중심으로 원을 그려 $\overrightarrow{OX}$, $\overrightarrow{OY}$ 와 만나는 점을 각각 $A$, $B$ 라 합니다.</li>
<li>$O'$ 를 중심으로 <strong>같은 반지름</strong>의 원을 그려 $\overrightarrow{O'X'}$ 와 만나는 점을 $A'$ 라 합니다.</li>
<li>컴퍼스로 $\overline{AB}$ 의 길이를 재어, $A'$ 를 중심으로 그 반지름의 원을 그려 앞의 원과 만나는 점을 $B'$ 라 합니다.</li>
<li>$\overrightarrow{O'B'}$ 를 그으면 $\angle X'O'B'=\angle XOY$ 입니다.</li>
</ol>
</div>

<div class="why"><strong class="label">왜 각이 같아질까?</strong>
<p>$\triangle OAB$ 와 $\triangle O'A'B'$ 를 보세요. $\overline{OA}=\overline{O'A'}$ (같은 반지름), $\overline{OB}=\overline{O'B'}$ (같은 반지름), $\overline{AB}=\overline{A'B'}$ (컴퍼스로 옮긴 길이)예요. <strong>세 변의 길이가 각각 같은 두 삼각형</strong>은 완전히 똑같은 모양(합동)이라서 대응하는 각도 같아요. 이 원리는 이 단원 마지막의 "SSS 합동"에서 자세히 배워요.</p>
</div>

<div class="def"><strong class="label">③ 각의 이등분선의 작도</strong>
<p>$\angle XOY$ 를 똑같이 둘로 나누는 반직선을 그려요.</p>
<ol>
<li>$O$ 를 중심으로 하는 원을 그려 $\overrightarrow{OX}$, $\overrightarrow{OY}$ 와의 교점을 $A$, $B$ 라 합니다.</li>
<li>$A$ 와 $B$ 를 각각 중심으로 하고 <strong>반지름이 같은</strong> 두 원을 그려 만나는 점을 $P$ 라 합니다.</li>
<li>$\overrightarrow{OP}$ 를 그으면 $\angle XOP=\angle POY$ 입니다.</li>
</ol>
</div>

<!--SVG:bisector-->

<div class="why"><strong class="label">왜 반으로 나뉠까?</strong>
<p>$\triangle OAP$ 와 $\triangle OBP$ 에서 $\overline{OA}=\overline{OB}$ (처음 원의 반지름), $\overline{AP}=\overline{BP}$ (같은 반지름의 두 원), $\overline{OP}$ 는 공통이에요. 세 변이 각각 같으니 합동이고, 따라서 $\angle AOP=\angle BOP$ 입니다.</p>
</div>

<div class="def"><strong class="label">④ 선분의 수직이등분선의 작도</strong>
<p>선분 $AB$ 의 <strong>중점</strong> $M$ 을 지나고 $AB$ 에 <strong>수직</strong>인 직선을 그려요.</p>
<ol>
<li>$A$, $B$ 를 각각 중심으로 하고 반지름이 <strong>같고 $\overline{AB}$ 의 절반보다 긴</strong> 두 원을 그려 두 점 $P$, $Q$ 에서 만나게 합니다.</li>
<li>직선 $PQ$ 를 긋고 $\overline{AB}$ 와 만나는 점을 $M$ 이라 합니다.</li>
</ol>
<p>그러면 $\overline{AM}=\overline{MB}$ 이고 $PQ\perp AB$ 입니다.</p>
</div>

<!--SVG:perp-->

<div class="formula">
$$\text{수직이등분선 위의 점 }P\text{ 에 대하여}\quad \overline{PA}=\overline{PB}$$
</div>
<p>수직이등분선 위에 있는 점은 선분 양 끝점에서 <strong>같은 거리</strong>에 있어요. (두 원의 반지름이 같기 때문이에요!)</p>

<div class="def"><strong class="label">⑤ 정삼각형의 작도</strong>
<p>선분 $AB$ 를 긋고, $A$ 와 $B$ 를 각각 중심으로 하고 반지름이 $\overline{AB}$ 인 원을 그려 교점 $C$ 를 잡아요. $\overline{AC}=\overline{AB}$, $\overline{BC}=\overline{AB}$ 이므로 세 변이 모두 같은 <strong>정삼각형</strong> $ABC$ 가 됩니다. 따라서 $\angle CAB=60^\circ$ 예요. 이 방법으로 <strong>$60^\circ$ 를 작도</strong>할 수 있고, 이등분하면 $30^\circ$, 다시 이등분하면 $15^\circ$ 도 만들 수 있어요.</p>
</div>

<div class="def"><strong class="label">⑥ 평행선의 작도</strong>
<p>직선 $l$ 밖의 점 $P$ 를 지나고 $l$ 에 평행한 직선을 그리는 방법이에요.</p>
<ol>
<li>점 $P$ 를 지나는 직선을 그어 $l$ 과 만나는 점을 $Q$ 라 합니다.</li>
<li>위의 "크기가 같은 각의 작도"로 점 $P$ 에서 <strong>동위각</strong>이 같도록 직선을 그립니다.</li>
</ol>
<p>두 직선이 한 직선과 만나서 생기는 <strong>동위각의 크기가 같으면 두 직선은 평행</strong>해요. (반대로 두 직선이 평행하면 동위각의 크기는 같아요.)</p>
<div class="formula">$$l\parallel m\iff\text{동위각의 크기가 같다}\iff\text{엇각의 크기가 같다}$$</div>
</div>

<div class="def"><strong class="label">작도를 활용한 계산 규칙</strong>
<ul>
<li>선분을 이어 붙이면 길이가 더해지고, 같은 점에서 반대 방향으로 옮기면 길이가 빼져요.</li>
<li>각의 이등분선을 한 번 작도하면 각이 절반이 되고, $n$ 번 연속하면 $\dfrac{1}{2^n}$ 이 돼요.</li>
</ul>
<div class="formula">$$\text{각의 이등분선을 }n\text{ 번 작도}\Rightarrow\ \text{처음 각}\times\left(\tfrac12\right)^n$$</div>
</div>

<div class="ex"><strong class="label">예시 1 (각의 이등분선)</strong>
<p class="exq">$\angle XOY=70^\circ$ 일 때, 각의 이등분선 $\overrightarrow{OZ}$ 를 작도하였다. $\angle XOZ$ 의 크기를 구하시오.</p>
<div class="exa">
<p>각의 이등분선은 각을 똑같이 둘로 나누므로 $\angle XOZ=\angle ZOY$ 입니다.</p>
<p>$70^\circ\div2=35^\circ$</p>
<p><strong>답: $35^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (수직이등분선과 중점)</strong>
<p class="exq">선분 $\overline{AB}=14\text{ cm}$ 의 수직이등분선을 작도하여 $\overline{AB}$ 와 만나는 점을 $M$ 이라 하였다. $\overline{AM}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>수직이등분선은 선분의 중점 $M$ 을 지나므로 $\overline{AM}=\overline{MB}=\dfrac12\overline{AB}$ 입니다.</p>
<p>$14\div2=7$</p>
<p><strong>답: $7\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (수직이등분선 위의 점)</strong>
<p class="exq">선분 $AB$ 의 수직이등분선 위의 한 점 $P$ 에 대하여 $\overline{PA}=9\text{ cm}$ 이다. $\overline{PB}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>수직이등분선 위의 점은 선분의 양 끝점에서 같은 거리에 있어요. 따라서 $\overline{PB}=\overline{PA}$.</p>
<p><strong>답: $9\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (이등분선 연속 작도)</strong>
<p class="exq">$120^\circ$ 인 각에 대하여 각의 이등분선을 연속으로 $3$ 번 작도하였다. 마지막에 얻은 각 중 하나의 크기를 구하시오.</p>
<div class="exa">
<p>한 번 작도할 때마다 절반이 됩니다: $120^\circ\to60^\circ\to30^\circ\to15^\circ$.</p>
<p>식으로는 $120^\circ\times\left(\frac12\right)^3=120^\circ\div8=15^\circ$.</p>
<p><strong>답: $15^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (정삼각형의 작도)</strong>
<p class="exq">선분 $\overline{AB}=8\text{ cm}$ 에서 점 $A$ 와 점 $B$ 를 각각 중심으로 하고 반지름이 $8\text{ cm}$ 인 원을 그려 두 원의 교점 중 하나를 $C$ 라 하였다. 삼각형 $ABC$ 의 둘레와 $\angle CAB$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\overline{AC}=\overline{BC}=8$ (원의 반지름), $\overline{AB}=8$ 이므로 세 변이 모두 같은 정삼각형입니다.</p>
<p>둘레 $=8\times3=24\text{ cm}$. 정삼각형의 세 각은 같고 합이 $180^\circ$ 이므로 $\angle CAB=180^\circ\div3=60^\circ$.</p>
<p><strong>답: $24\text{ cm}$, $60^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (선분 옮기기)</strong>
<p class="exq">반직선 $PX$ 위에 $\overline{PQ}=9\text{ cm}$ 가 되도록 점 $Q$ 를 잡고, $Q$ 에서 (가) 같은 방향으로, (나) $P$ 쪽으로 $\overline{QR}=4\text{ cm}$ 가 되도록 점 $R$ 을 작도하였다. 각각 $\overline{PR}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>(가) $P,Q,R$ 가 같은 방향으로 놓이므로 길이를 더합니다: $9+4=13$.</p>
<p>(나) $R$ 이 $P$ 쪽으로 돌아오므로 길이를 뺍니다: $9-4=5$.</p>
<p><strong>답: (가) $13\text{ cm}$, (나) $5\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (이등분선 두 번 이어서)</strong>
<p class="exq">$\angle AOB=96^\circ$ 이다. $\overrightarrow{OC}$ 는 $\angle AOB$ 의 이등분선이고 $\overrightarrow{OD}$ 는 $\angle COB$ 의 이등분선일 때, $\angle DOB$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\angle COB=96^\circ\div2=48^\circ$.</p>
<p>$\angle DOB=48^\circ\div2=24^\circ$.</p>
<p><strong>답: $24^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (각을 이어 붙이거나 겹치기)</strong>
<p class="exq">작도한 $40^\circ$ 인 각과 $55^\circ$ 인 각을 (가) 이어 붙인 각, (나) 겹쳐서 큰 각에서 작은 각을 뺀 각의 크기를 각각 구하시오.</p>
<div class="exa">
<p>(가) $40^\circ+55^\circ=95^\circ$</p>
<p>(나) $55^\circ-40^\circ=15^\circ$</p>
<p><strong>답: (가) $95^\circ$, (나) $15^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (수직이등분선과 방정식)</strong>
<p class="exq">선분 $AB$ 의 수직이등분선 위의 한 점 $P$ 에 대하여 $\overline{PA}=(3x-4)\text{ cm}$, $\overline{PB}=(x+8)\text{ cm}$ 이다. $x$ 의 값과 $\overline{PA}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>수직이등분선 위의 점이므로 $\overline{PA}=\overline{PB}$: $3x-4=x+8$.</p>
<p>$2x=12$ 이므로 $x=6$.</p>
<p>$\overline{PA}=3\times6-4=14$ (확인: $\overline{PB}=6+8=14$ ✓)</p>
<p><strong>답: $x=6$, $14\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (평행선의 작도와 동위각)</strong>
<p class="exq">직선 $l$ 과 $m$ 이 평행하고, 한 직선과 만나서 생긴 동위각의 크기가 각각 $(2x+10)^\circ$, $(3x-20)^\circ$ 이다. $x$ 의 값과 이 동위각의 크기를 구하시오.</p>
<div class="exa">
<p>평행선에서 동위각의 크기는 같으므로 $2x+10=3x-20$.</p>
<p>이항하면 $30=x$, 즉 $x=30$.</p>
<p>동위각 $=2\times30+10=70^\circ$ (확인: $3\times30-20=70$ ✓)</p>
<p><strong>답: $x=30$, $70^\circ$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>눈금 있는 자로 길이를 재거나 각도기로 각을 재서 그리면 <strong>작도가 아니에요.</strong> 자로는 선을 긋기만 합니다.</li>
<li>각의 이등분선·수직이등분선에서 $A$, $B$ 를 중심으로 하는 두 원의 <strong>반지름은 반드시 같아야</strong> 해요.</li>
<li>수직이등분선을 작도할 때 반지름이 $\overline{AB}$ 의 절반보다 짧으면 두 원이 만나지 못해요.</li>
<li>각의 이등분선을 $n$ 번 작도할 때 $\frac{n}{2}$ 배가 아니라 $\left(\frac12\right)^n$ 배예요. ($3$ 번이면 $\frac18$)</li>
<li>점 $P$ 가 수직이등분선 위에 있어도 $\overline{PA}=\overline{AB}$ 인 것은 아니에요. $\overline{PA}=\overline{PB}$ 입니다.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>작도는 "원 → 교점 → 연결"</strong> 한 패턴이에요. 컴퍼스로 원(호)을 그려 교점을 만들고, 그 교점들을 자로 이어요. 문제에서 "작도 순서"를 물으면 이 흐름대로 정리하세요.</p>
<p><strong>특별한 각 만들기</strong>: 정삼각형으로 $60^\circ$ → 이등분해서 $30^\circ$, $15^\circ$. 두 각을 이어 붙여 $60^\circ+30^\circ=90^\circ$, $90^\circ+15^\circ=105^\circ$ 도 작도할 수 있어요.</p>
<p><strong>$180^\circ$ 에서 시작</strong>: 일직선(평각) $180^\circ$ 를 이등분하면 $90^\circ$ — 수직이 돼요. 이게 수직이등분선의 아이디어입니다.</p>
<p>이등분선 문제는 <strong>나눠 가며 계산</strong>하세요. 예: $\angle AOB=x$ 에서 이등분 세 번 하면 $\dfrac{x}{2},\ \dfrac{x}{4},\ \dfrac{x}{8}$ 이니 남는 각은 $x-\dfrac{x}{8}=\dfrac{7x}{8}$ 처럼 쓸 수 있어요.</p>`
      },

      /* ───────── 1. 삼각형의 작도와 결정 조건 ───────── */
      {
        title: '삼각형의 작도와 결정 조건',
        body: r`
<p class="lead-line">삼각형을 "단 하나"로 정하려면 무엇을 알아야 할까요? 그리고 세 길이가 아무렇게나 주어져도 삼각형이 만들어질까요?</p>

<div class="def"><strong class="label">개념 ― 삼각형의 변과 각의 이름</strong>
<p>삼각형 $ABC$ 에서 꼭짓점 $A$ 의 <strong>대변</strong>은 $\overline{BC}$, 꼭짓점 $B$ 의 대변은 $\overline{CA}$, 꼭짓점 $C$ 의 대변은 $\overline{AB}$ 예요. 대변은 그 꼭짓점의 <strong>맞은편 변</strong>이에요. 한 변을 양쪽에서 끼고 있는 두 각을 그 변의 <strong>양 끝각</strong>, 두 변 사이에 있는 각을 그 두 변의 <strong>끼인각</strong>이라 해요.</p>
<ul>
<li>$\overline{AB}$ 의 양 끝각: $\angle A$, $\angle B$</li>
<li>$\overline{AB}$ 와 $\overline{BC}$ 의 끼인각: $\angle B$</li>
</ul>
</div>

<div class="def"><strong class="label">삼각형이 만들어질 조건</strong>
<p>세 변의 길이 $a,\ b,\ c$ 가 주어졌을 때, <strong>가장 긴 변의 길이가 나머지 두 변의 길이의 합보다 작아야</strong> 삼각형이 만들어집니다.</p>
<div class="formula">$$\text{(가장 긴 변)}\ \lt\ \text{(나머지 두 변의 합)}$$</div>
<p>예를 들어 $3,\ 5,\ 7$ 은 $7\lt3+5=8$ 이라 삼각형이 돼요. 하지만 $3,\ 4,\ 8$ 은 $3+4=7\lt8$ 이라 삼각형이 안 돼요.</p>
</div>

<!--SVG:sticks-->

<div class="why"><strong class="label">왜 그럴까?</strong>
<p>"두 점 사이를 잇는 가장 짧은 길은 직선"이에요. 점 $B$ 에서 $C$ 로 바로 가는 길 $\overline{BC}$ 보다, $A$ 를 거쳐 가는 길 $\overline{BA}+\overline{AC}$ 가 항상 더 길어요. 그래서 한 변은 나머지 두 변의 합보다 짧아야 해요. 만약 합이 <strong>같으면</strong> 두 변이 일직선으로 눕혀져 삼각형이 아니라 선분이 되어 버려요. (예: $5,5,10$)</p>
<p>또 가장 긴 변만 확인하면 충분해요. 가장 긴 변이 조건을 만족하면 나머지 변은 자동으로 만족하니까요.</p>
</div>

<div class="def"><strong class="label">나머지 한 변의 범위</strong>
<p>두 변의 길이가 $a,\ b$ 인 삼각형에서 나머지 한 변의 길이 $x$ 는</p>
<div class="formula">$$|a-b|\ \lt\ x\ \lt\ a+b$$</div>
<p>($x$ 가 가장 긴 변일 때는 $x\lt a+b$, $a$ 나 $b$ 가 가장 긴 변일 때는 $x\gt|a-b|$ 로 나와요.) 이 범위의 <strong>자연수</strong>는 $|a-b|+1$ 부터 $a+b-1$ 까지이므로, 개수는 $2\times(\text{작은 변})-1$ 개예요.</p>
</div>

<div class="def"><strong class="label">삼각형의 작도 방법 (3가지)</strong>
<ol>
<li><strong>세 변</strong>이 주어질 때: $\overline{BC}$ 를 그리고, $B$ 에서 반지름 $c$, $C$ 에서 반지름 $b$ 인 원을 그려 만나는 점을 $A$ 로 합니다.</li>
<li><strong>두 변과 그 끼인각</strong>이 주어질 때: 각 $B$ 를 작도하고 두 변 $\overline{BA}$, $\overline{BC}$ 의 길이를 옮겨 $A$, $C$ 를 잡은 뒤 $\overline{AC}$ 를 잇습니다.</li>
<li><strong>한 변과 그 양 끝각</strong>이 주어질 때: 변 $\overline{BC}$ 를 그리고, $B$ 와 $C$ 에서 각을 옮겨 만나는 점을 $A$ 로 합니다.</li>
</ol>
</div>

<div class="def"><strong class="label">삼각형이 하나로 결정되는 조건</strong>
<p>"결정된다"는 것은 주어진 조건으로 그릴 수 있는 삼각형이 <strong>모양과 크기가 모두 같은 단 하나</strong>(서로 합동)라는 뜻이에요.</p>
<table>
<tr><th>조건</th><th>결정?</th><th>이유</th></tr>
<tr><td>세 변의 길이 (SSS)</td><td>○ (삼각형 조건 만족 시)</td><td>작도 방법 1</td></tr>
<tr><td>두 변과 그 끼인각 (SAS)</td><td>○</td><td>작도 방법 2</td></tr>
<tr><td>한 변과 그 양 끝각 (ASA)</td><td>○ (두 각의 합이 $180^\circ$ 미만)</td><td>작도 방법 3</td></tr>
<tr><td>한 변과 두 각 (끼지 않는 각 포함, AAS)</td><td>○ (두 각의 합이 $180^\circ$ 미만)</td><td>나머지 한 각을 알 수 있어 ASA 와 같아져요</td></tr>
<tr><td>두 변과 끼인각이 아닌 각 (SSA)</td><td>✕</td><td>삼각형이 두 개 그려질 수 있어요</td></tr>
<tr><td>세 각 (AAA)</td><td>✕</td><td>모양만 같고 크기가 다른 삼각형이 무수히 많아요</td></tr>
</table>
</div>

<div class="why"><strong class="label">왜 두 변과 끼인각이 "아닌" 각은 안 될까?</strong>
<p>$\overline{AB}=5$, $\overline{BC}=4$, $\angle A=30^\circ$ 를 생각해 봐요. 점 $B$ 에서 반지름 $4$ 로 원을 그리면, $A$ 에서 $30^\circ$ 방향으로 뻗은 반직선과 <strong>두 곳에서</strong> 만날 수 있어요. 그래서 서로 다른 삼각형이 두 개 생겨요. 끼인각이면 변의 길이가 모두 정해져 그런 일이 없어요.</p>
<p>세 각만 주면 어떨까요? 작은 삼각형 모양을 복사기로 크게 확대하면 각은 그대로인데 크기만 달라지죠. 그래서 크기를 정하는 <strong>변의 길이가 최소 하나는 필요</strong>해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (삼각형이 되는 세 길이)</strong>
<p class="exq">세 변의 길이가 $3\text{ cm}$, $5\text{ cm}$, $7\text{ cm}$ 인 삼각형을 작도할 수 있는지 답하시오.</p>
<div class="exa">
<p>가장 긴 변은 $7$. 나머지 두 변의 합은 $3+5=8$.</p>
<p>$7\lt8$ 이므로 삼각형이 만들어져요.</p>
<p><strong>답: 작도할 수 있다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2</strong>
<p class="exq">세 변의 길이가 $4\text{ cm}$, $6\text{ cm}$, $11\text{ cm}$ 인 삼각형을 작도할 수 있는지 답하시오.</p>
<div class="exa">
<p>가장 긴 변 $11$, 나머지 합 $4+6=10$.</p>
<p>$11\gt10$ 이므로 두 변이 끝까지 닿지 못해요.</p>
<p><strong>답: 작도할 수 없다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (같을 때도 안 돼요)</strong>
<p class="exq">길이가 각각 $5,\ 5,\ 10$ (단위: cm) 인 세 막대로 삼각형을 만들 수 있는지 답하시오.</p>
<div class="exa">
<p>가장 긴 변 $10$, 나머지 합 $5+5=10$. 같아요.</p>
<p>합이 같으면 두 막대를 일직선으로 놓은 것과 같아서 삼각형이 되지 않아요.</p>
<p><strong>답: 만들 수 없다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (나머지 한 변의 범위)</strong>
<p class="exq">두 변의 길이가 $6\text{ cm}$, $10\text{ cm}$ 인 삼각형에서 나머지 한 변의 길이가 될 수 있는 자연수는 모두 몇 개인지 구하시오.</p>
<div class="exa">
<p>나머지 한 변을 $x$ 라 하면 $|6-10|\lt x\lt6+10$, 즉 $4\lt x\lt16$.</p>
<p>자연수는 $5,6,\cdots,15$ 이므로 $15-5+1=11$ (개). (공식: $2\times6-1=11$ ✓)</p>
<p><strong>답: $11$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (조건 판단: SSA)</strong>
<p class="exq">삼각형 $ABC$ 에서 $\overline{AB}=5\text{ cm},\ \overline{BC}=7\text{ cm},\ \angle A=40^\circ$ 가 주어졌을 때, 삼각형이 하나로 결정되는지 답하시오.</p>
<div class="exa">
<p>$\angle A$ 는 $\overline{AB}$ 와 $\overline{BC}$ 의 <strong>끼인각이 아니에요</strong>. ($\overline{AB}$, $\overline{BC}$ 의 끼인각은 $\angle B$ 입니다.)</p>
<p>따라서 서로 다른 삼각형이 만들어질 수 있어 하나로 결정되지 않아요.</p>
<p><strong>답: 결정되지 않는다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (조건 판단: ASA / AAA)</strong>
<p class="exq">(가) $\overline{AB}=6\text{ cm},\ \angle A=50^\circ,\ \angle B=70^\circ$, (나) $\angle A=50^\circ,\ \angle B=70^\circ,\ \angle C=60^\circ$ 가 각각 주어졌을 때, 삼각형이 하나로 결정되는 것의 개수를 구하시오.</p>
<div class="exa">
<p>(가) $\overline{AB}$ 와 그 양 끝각 $\angle A,\angle B$ 가 주어졌고 $50^\circ+70^\circ=120^\circ\lt180^\circ$ → 결정된다 (ASA).</p>
<p>(나) 세 각만 알면 크기를 정할 수 없어요 → 결정되지 않는다.</p>
<p><strong>답: $1$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (둘레와 가장 긴 변)</strong>
<p class="exq">둘레의 길이가 $20\text{ cm}$ 인 삼각형에서 가장 긴 변의 길이가 될 수 있는 가장 큰 정수(cm)를 구하시오.</p>
<div class="exa">
<p>가장 긴 변을 $c$ 라 하면 나머지 두 변의 합은 $20-c$ 이고, $c\lt20-c$ 에서 $c\lt10$.</p>
<p>가장 큰 정수는 $9$. (실제로 $9,\ 6,\ 5$ 처럼 $9\lt6+5$ 인 삼각형이 있어요.)</p>
<p><strong>답: $9$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (연속하는 길이)</strong>
<p class="exq">세 변의 길이가 $x,\ x+3,\ x+6$ 인 삼각형이 만들어지도록 하는 가장 작은 자연수 $x$ 를 구하시오.</p>
<div class="exa">
<p>가장 긴 변은 $x+6$. 조건: $x+6\lt x+(x+3)$.</p>
<p>정리하면 $6\lt x+3$, 즉 $x\gt3$.</p>
<p>가장 작은 자연수는 $x=4$. 확인: $4,\ 7,\ 10$ 에서 $10\lt4+7=11$ ✓ ($x=3$ 이면 $3,6,9$ 로 $9=3+6$ 이라 안 돼요.)</p>
<p><strong>답: $4$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (자연수 변의 삼각형 세어 보기)</strong>
<p class="exq">둘레의 길이가 $12\text{ cm}$ 이고 세 변의 길이가 모두 자연수인 삼각형은, 합동인 것을 같은 것으로 볼 때 모두 몇 가지인가?</p>
<div class="exa">
<p>세 변을 $a\le b\le c$ 라 하면 $a+b+c=12$ 이고 $c\lt6$ (가장 긴 변이 둘레의 절반 미만). 가장 긴 변은 $c\le5$.</p>
<p>$c=5$: $a+b=7$, $a\le b\le5$ → $(2,5,5),\ (3,4,5)$</p>
<p>$c=4$: $a+b=8$, $a\le b\le4$ → $(4,4,4)$</p>
<p>$c\le3$ 이면 $a+b+c\le9\lt12$ 이라 불가능.</p>
<p><strong>답: $3$ 가지</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (막대 고르기)</strong>
<p class="exq">길이가 각각 $2,\ 3,\ 5,\ 6,\ 8$ (단위: cm) 인 $5$ 개의 막대가 있다. 이 중 서로 다른 $3$ 개를 골라 삼각형을 만들 때, 만들 수 있는 삼각형의 개수를 구하시오.</p>
<div class="exa">
<p>작은 것부터 $p\lt q\lt s$ 로 골라 $p+q\gt s$ 인지 확인해요.</p>
<p>$(2,3,5)$ ✕ · $(2,3,6)$ ✕ · $(2,3,8)$ ✕</p>
<p>$(2,5,6)$ ✕ ($7\gt6$ ✓ → ○), 다시 확인: $2+5=7\gt6$ 이므로 ○</p>
<p>$(2,5,8)$ ✕ · $(2,6,8)$ ✕ ($2+6=8$)</p>
<p>$(3,5,6)$ ○ · $(3,5,8)$ ✕ ($3+5=8$) · $(3,6,8)$ ○ · $(5,6,8)$ ○</p>
<p>○ 인 것: $(2,5,6),\ (3,5,6),\ (3,6,8),\ (5,6,8)$ → $4$ 개</p>
<p><strong>답: $4$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"가장 긴 변 $\lt$ 나머지 합" 에서 <strong>등호를 넣으면 안 돼요.</strong> 같을 때는 삼각형이 만들어지지 않습니다.</li>
<li>가장 긴 변이 아닌 변을 골라 비교하면 안 돼요. 꼭 <strong>가장 긴 변</strong>과 비교하세요.</li>
<li>"두 변과 한 각"이 주어졌어도 그 각이 <strong>끼인각</strong>이 아니면 결정되지 않아요 (SSA).</li>
<li>"한 변과 두 각"에서 두 각의 합이 $180^\circ$ 이상이면 삼각형 자체가 없어요.</li>
<li>세 <strong>각</strong>(AAA)을 안다고 삼각형이 결정되는 것은 아니에요.</li>
<li>범위 문제에서 "자연수의 개수"를 셀 때 양 끝 값은 포함하지 않는 점을 놓치기 쉬워요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>삼각형 조건 한 줄 요약</strong>: 가장 큰 수 $\lt$ 나머지 둘의 합. 세 수를 크기순으로 쓰고 <strong>두 작은 수를 더해서 큰 수와 비교</strong>하면 끝!</p>
<p>자연수 변의 개수 공식: 두 변이 $a,b$ 일 때 나머지 변이 될 수 있는 자연수는 $|a-b|+1$ 부터 $a+b-1$ 까지 → <strong>$2\times(\text{작은 변})-1$ 개</strong>. 예: $6,10\to11$ 개.</p>
<p>둘레가 $P$ 일 때 가장 긴 변은 항상 $\dfrac P2$ 미만. 가장 큰 정수는 $P$ 가 짝수면 $\dfrac P2-1$, 홀수면 $\dfrac{P-1}{2}$ 이에요.</p>
<p>결정 조건 암기법: <strong>"변변변 / 변각변 / 각변각"</strong> (SSS, SAS, ASA) 세 가지만 외우세요. "변변각(끼지 않음)"과 "각각각"은 ✕.</p>`
      },

      /* ───────── 2. 도형의 합동 ───────── */
      {
        title: '도형의 합동',
        body: r`
<p class="lead-line">모양과 크기가 똑같아서 포개었을 때 완전히 겹쳐지는 두 도형을 "합동"이라고 해요. 삼각형은 딱 세 가지만 확인하면 합동을 알 수 있어요.</p>

<div class="def"><strong class="label">개념 ― 합동과 대응</strong>
<p>한 도형을 옮기거나 뒤집어서 다른 도형에 <strong>완전히 포갤 수 있을 때</strong> 두 도형은 <strong>합동</strong>이라 하고, 기호 $\equiv$ 로 나타내요. 예: $\triangle ABC\equiv\triangle DEF$</p>
<p>포개었을 때 서로 겹쳐지는 점, 변, 각을 각각 <strong>대응점</strong>, <strong>대응변</strong>, <strong>대응각</strong>이라 해요. 합동인 두 도형에서는</p>
<ul>
<li><strong>대응변의 길이가 서로 같고</strong></li>
<li><strong>대응각의 크기가 서로 같아요.</strong></li>
</ul>
<p>그래서 넓이와 둘레도 같아요. (거꾸로, 넓이가 같다고 합동인 것은 아니에요. 가로 $2$, 세로 $6$ 인 직사각형과 가로 $3$, 세로 $4$ 인 직사각형은 넓이가 $12$ 로 같지만 모양이 달라요.)</p>
<p><strong>합동을 기호로 쓸 때는 대응하는 꼭짓점을 같은 순서로 써요.</strong> $\triangle ABC\equiv\triangle QRP$ 는 $A\leftrightarrow Q$, $B\leftrightarrow R$, $C\leftrightarrow P$ 라는 뜻이에요.</p>
</div>

<div class="formula">
$$\triangle ABC\equiv\triangle DEF\ \Longrightarrow\ \overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \overline{CA}=\overline{FD},\quad \angle A=\angle D,\ \angle B=\angle E,\ \angle C=\angle F$$
</div>

<div class="def"><strong class="label">삼각형의 합동 조건 (3가지)</strong>
<p>두 삼각형은 아래 중 하나가 성립하면 합동이에요.</p>
<ol>
<li><strong>SSS 합동</strong>: 세 쌍의 대응변의 길이가 각각 같다.</li>
<li><strong>SAS 합동</strong>: 두 쌍의 대응변의 길이가 각각 같고, 그 <strong>끼인각</strong>의 크기가 같다.</li>
<li><strong>ASA 합동</strong>: 한 쌍의 대응변의 길이가 같고, 그 <strong>양 끝각</strong>의 크기가 각각 같다.</li>
</ol>
<p>S는 변(Side), A는 각(Angle)의 첫 글자예요. 이 세 가지는 앞 단원에서 배운 "삼각형이 하나로 결정되는 조건"과 똑같아요! 하나로 결정된다는 것이 곧 합동이라는 뜻이니까요.</p>
</div>

<!--SVG:congruent-->

<div class="why"><strong class="label">왜 SSA, AAA 는 안 될까?</strong>
<ul>
<li><strong>SSA</strong>(두 변과 끼인각이 아닌 각): 삼각형이 두 가지로 그려질 수 있어서 합동이라고 장담할 수 없어요.</li>
<li><strong>AAA</strong>(세 각): 모양은 같지만 크기가 다를 수 있어요. 작은 삼각형을 확대한 것을 떠올리면 돼요.</li>
<li><strong>AAS</strong>(한 변과 끼지 않는 각 두 개)는 나머지 한 각이 $180^\circ$ 에서 두 각을 빼서 정해지므로 결국 ASA 와 같아져서 합동이에요.</li>
</ul>
</div>

<div class="def"><strong class="label">"더 필요한 조건" 찾기</strong>
<p>$\overline{AB}=\overline{DE}$, $\angle B=\angle E$ 가 이미 주어졌을 때</p>
<ul>
<li>SAS 합동이 되려면 → $\angle B$ 를 끼고 있는 다른 변인 <strong>$\overline{BC}=\overline{EF}$</strong></li>
<li>ASA 합동이 되려면 → $\overline{AB}$ 의 다른 쪽 끝각인 <strong>$\angle A=\angle D$</strong></li>
</ul>
<p>$\angle A=\angle D$, $\overline{AB}=\overline{DE}$ 가 주어졌다면 SAS 가 되기 위해서는 $\angle A$ 를 끼고 있는 다른 변 <strong>$\overline{AC}=\overline{DF}$</strong> 가 필요해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (대응 찾기)</strong>
<p class="exq">$\triangle ABC\equiv\triangle QRP$ 일 때, 변 $\overline{AB}$ 에 대응하는 변과 $\angle C$ 에 대응하는 각을 구하시오.</p>
<div class="exa">
<p>꼭짓점이 쓰인 순서대로 대응해요: $A\leftrightarrow Q$, $B\leftrightarrow R$, $C\leftrightarrow P$.</p>
<p>$\overline{AB}$ 는 $A,B$ 에 대응하는 $Q,R$ 를 이은 $\overline{QR}$. $\angle C$ 는 $C$ 에 대응하는 $P$ 의 각 $\angle P$.</p>
<p><strong>답: $\overline{QR}$, $\angle P$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (대응변의 길이)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\overline{AB}=7\text{ cm}$, $\overline{BC}=9\text{ cm}$, $\overline{CA}=5\text{ cm}$ 일 때, $\overline{DE}$, $\overline{EF}$, $\overline{FD}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>합동이면 대응변의 길이가 같아요. $\overline{DE}=\overline{AB}=7$, $\overline{EF}=\overline{BC}=9$, $\overline{FD}=\overline{CA}=5$.</p>
<p><strong>답: $7\text{ cm}$, $9\text{ cm}$, $5\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (대응각의 크기)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\angle A=50^\circ$, $\angle B=60^\circ$ 일 때, $\angle F$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\angle C=180^\circ-50^\circ-60^\circ=70^\circ$.</p>
<p>$\angle F$ 는 $\angle C$ 의 대응각이므로 $\angle F=70^\circ$.</p>
<p><strong>답: $70^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (합동 조건 말하기)</strong>
<p class="exq">$\triangle ABC$ 와 $\triangle DEF$ 에서 $\overline{AB}=\overline{DE}$, $\overline{BC}=\overline{EF}$, $\angle B=\angle E$ 가 성립한다. 어떤 합동 조건인가?</p>
<div class="exa">
<p>두 변 $\overline{AB},\overline{BC}$ 의 길이가 같고, 그 두 변의 끼인각 $\angle B$ 가 같아요.</p>
<p><strong>답: SAS 합동</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (반드시 합동일까?)</strong>
<p class="exq">$\triangle ABC$ 와 $\triangle DEF$ 에서 (가) $\angle A=\angle D,\ \angle B=\angle E,\ \angle C=\angle F$, (나) $\overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \angle A=\angle D$ 일 때 각각 반드시 합동인지 답하시오.</p>
<div class="exa">
<p>(가) 세 각만 같음(AAA) → 합동이라고 할 수 없어요.</p>
<p>(나) $\angle A$ 는 $\overline{AB}$ 와 $\overline{BC}$ 의 끼인각이 아니에요(SSA) → 합동이라고 할 수 없어요.</p>
<p><strong>답: (가) 합동이라고 할 수 없다, (나) 합동이라고 할 수 없다</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (더 필요한 조건)</strong>
<p class="exq">$\triangle ABC$ 와 $\triangle DEF$ 에서 $\overline{AB}=\overline{DE}$, $\angle B=\angle E$ 일 때, 두 삼각형이 SAS 합동이 되기 위해 더 필요한 조건을 하나 쓰시오.</p>
<div class="exa">
<p>$\angle B$ 가 끼인각이 되려면 $\angle B$ 를 끼고 있는 다른 변도 같아야 해요.</p>
<p><strong>답: $\overline{BC}=\overline{EF}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (합동과 방정식)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\overline{AB}=(3x+2)\text{ cm}$, $\overline{DE}=(5x-6)\text{ cm}$ 이다. $x$ 의 값과 $\overline{AB}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>대응변은 길이가 같으므로 $3x+2=5x-6$.</p>
<p>$8=2x$ 이므로 $x=4$.</p>
<p>$\overline{AB}=3\times4+2=14$ (확인: $5\times4-6=14$ ✓)</p>
<p><strong>답: $x=4$, $14\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (둘레와 비)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\triangle ABC$ 의 세 변의 길이의 비가 $\overline{AB}:\overline{BC}:\overline{CA}=3:4:5$ 이며 둘레의 길이는 $36\text{ cm}$ 이다. $\overline{DE}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>합동이므로 $\overline{DE}=\overline{AB}$.</p>
<p>$\overline{AB}=36\times\dfrac{3}{3+4+5}=36\times\dfrac{3}{12}=9$.</p>
<p><strong>답: $9\text{ cm}$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>합동을 기호로 쓸 때 <strong>꼭짓점의 순서를 대응에 맞게</strong> 써야 해요. $\triangle ABC\equiv\triangle DFE$ 와 $\triangle ABC\equiv\triangle DEF$ 는 전혀 다른 말이에요.</li>
<li>SAS 에서 각은 <strong>끼인각</strong>이어야 해요. 두 변 중 하나의 끝에 있는 각이 아니라 두 변 사이에 있는 각이에요.</li>
<li>ASA 에서 변은 두 각의 <strong>사이에 있는 변</strong>이어야 해요. (끼지 않았다면 두 각으로 나머지 각을 구해 ASA 로 바꿀 수 있어요.)</li>
<li>넓이가 같거나 각이 같다는 이유만으로 합동이라고 하면 안 돼요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>합동 조건 고르는 순서</strong>: 먼저 같은 <strong>변</strong>이 몇 쌍인지 세요. 세 쌍이면 SSS, 두 쌍이면 그 사이에 같은 각이 있는지(SAS), 한 쌍이면 그 양 끝에 같은 각 두 개가 있는지(ASA) 확인하세요.</p>
<p>공통인 변(두 삼각형이 함께 쓰는 변)은 <strong>"공통"</strong>이라고 쓰고 길이가 같은 변으로 셉니다. 증명 문제의 숨은 조건이에요!</p>
<p>크기가 같은 각을 찾을 때는 <strong>맞꼭지각</strong>, <strong>평행선의 동위각·엇각</strong>, <strong>정삼각형의 $60^\circ$</strong>, <strong>정사각형의 $90^\circ$</strong> 를 먼저 떠올리세요.</p>
<p>합동이면 대응변·대응각이 모두 같으니, <strong>한 번 합동을 증명하면 나머지 모든 값이 따라와요.</strong></p>`
      },

      /* ───────── 3. (추가) 합동의 활용과 증명 ───────── */
      {
        title: '합동의 활용과 증명 쓰는 법',
        body: r`
<p class="lead-line">합동을 이용하면 "직접 재기 어려운 길이와 각"도 구할 수 있어요. 증명은 <strong>같은 것을 찾아 줄 세우기</strong>예요.</p>

<div class="def"><strong class="label">증명 쓰는 틀</strong>
<p>서술형에서는 아래 순서로 쓰면 돼요.</p>
<ol>
<li>"$\triangle ABE$ 와 $\triangle BCF$ 에서" 로 시작해서 합동이라고 보일 두 삼각형을 밝혀요.</li>
<li>같은 변과 각을 <strong>① ② ③</strong> 으로 번호를 매겨 나열하고, 근거(가정, 공통, 정사각형의 성질 등)를 써요.</li>
<li>"따라서 ∼ 합동" 이라고 쓰고 합동 조건(SSS, SAS, ASA)을 말해요.</li>
<li>합동이므로 대응각(대응변)이 같다고 쓰고 구하려는 값을 계산해요.</li>
</ol>
</div>

<div class="ex"><strong class="label">예시 1 (정사각형)</strong>
<p class="exq">정사각형 $ABCD$ 에서 변 $BC$ 위의 점 $E$, 변 $CD$ 위의 점 $F$ 가 $\overline{BE}=\overline{CF}$ 를 만족한다. 두 선분 $\overline{AE},\ \overline{BF}$ 의 교점을 $P$ 라 하고 $\angle BAE=25^\circ$ 일 때, $\angle BPE$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\triangle ABE$ 와 $\triangle BCF$ 에서 ① $\overline{AB}=\overline{BC}$ (정사각형의 변), ② $\angle ABE=\angle BCF=90^\circ$, ③ $\overline{BE}=\overline{CF}$ → <strong>SAS 합동</strong>.</p>
<p>따라서 $\angle CBF=\angle BAE=25^\circ$ (대응각).</p>
<p>$\triangle ABE$ 에서 $\angle AEB=90^\circ-25^\circ=65^\circ$ 이므로, $\triangle PBE$ 에서 $\angle PBE=25^\circ$, $\angle PEB=65^\circ$.</p>
<p>$\angle BPE=180^\circ-25^\circ-65^\circ=90^\circ$.</p>
<p><strong>답: $90^\circ$</strong> (즉 $AE\perp BF$)</p>
</div></div>

<div class="ex"><strong class="label">예시 2 (정삼각형)</strong>
<p class="exq">정삼각형 $ABC$ 의 변 $BC$ 위의 점 $D$, 변 $CA$ 위의 점 $E$ 가 $\overline{BD}=\overline{CE}$ 를 만족한다. 두 선분 $\overline{AD},\ \overline{BE}$ 의 교점을 $P$ 라 하고 $\angle BAD=20^\circ$ 일 때, $\angle CBE$ 와 $\angle APE$ 의 크기를 차례로 구하시오.</p>
<div class="exa">
<p>$\triangle ABD$ 와 $\triangle BCE$ 에서 ① $\overline{AB}=\overline{BC}$ ② $\angle ABD=\angle BCE=60^\circ$ ③ $\overline{BD}=\overline{CE}$ → SAS 합동.</p>
<p>따라서 $\angle CBE=\angle BAD=20^\circ$.</p>
<p>$\triangle ABP$ 에서 $\angle PAB=20^\circ$, $\angle PBA=\angle ABC-\angle CBE=60^\circ-20^\circ=40^\circ$.</p>
<p>$\angle APE$ 는 $\triangle ABP$ 의 한 외각이므로 이웃하지 않는 두 내각의 합 $20^\circ+40^\circ=60^\circ$.</p>
<p><strong>답: $20^\circ$, $60^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (SSS 로 확인)</strong>
<p class="exq">$\triangle ABC$ 에서 $\overline{AB}=5,\ \overline{BC}=7,\ \overline{CA}=9$ 이고 $\triangle DEF$ 에서 $\overline{DE}=5,\ \overline{EF}=7,\ \overline{FD}=9$ 일 때, 두 삼각형이 합동인지 답하고, $\angle B=80^\circ$ 이면 $\angle E$ 를 구하시오.</p>
<div class="exa">
<p>세 쌍의 대응변이 각각 같으므로 <strong>SSS 합동</strong>입니다.</p>
<p>$\angle B$ 와 $\angle E$ 는 대응각이므로 $\angle E=80^\circ$.</p>
<p><strong>답: 합동이다, $80^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (각을 구하는 합동 활용)</strong>
<p class="exq">$\triangle ABC\equiv\triangle DEF$ 이고 $\angle A=45^\circ$, $\angle B=65^\circ$ 일 때, $\angle E$, $\angle F$ 의 크기를 구하시오.</p>
<div class="exa">
<p>$\angle D=\angle A=45^\circ$, $\angle E=\angle B=65^\circ$.</p>
<p>$\angle F=180^\circ-45^\circ-65^\circ=70^\circ$ (또는 $\angle C=70^\circ$ 의 대응각).</p>
<p><strong>답: $\angle E=65^\circ$, $\angle F=70^\circ$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>증명에서 "그림에서 같아 보인다"는 근거가 아니에요. 반드시 <strong>주어진 조건이나 성질</strong>을 근거로 써야 해요.</li>
<li>합동이 증명되기 전에 대응각이 같다고 쓰면 안 돼요. 순서는 <strong>합동 → 대응각·대응변</strong>이에요.</li>
</ul>
</div>
`,
        tip: r`
<p>도형이 겹쳐 있어서 복잡하면 <strong>합동일 것 같은 두 삼각형을 따로 그려</strong> 변과 각에 표시하세요. 같은 변엔 같은 표시(｜, ‖), 같은 각엔 같은 호를 그려요.</p>
<p>정사각형·정삼각형 문제는 <strong>변의 길이가 모두 같고 각이 일정</strong>하다는 점이 합동의 핵심 재료예요.</p>`
      }
    ],
    examples: [
      {
        q: r`$\angle XOY=84^\circ$ 의 이등분선을 작도하고, 다시 $\angle XOZ$ 의 이등분선을 작도하였다. 마지막에 생긴 작은 각의 크기를 구하시오.`,
        a: r`<p>첫 번째 이등분: $84^\circ\div2=42^\circ$.</p><p>두 번째 이등분: $42^\circ\div2=21^\circ$.</p><p><strong>답: $21^\circ$</strong></p>`
      },
      {
        q: r`세 변의 길이가 $7,\ 8,\ 15$ (단위: cm) 인 삼각형을 작도할 수 있는지 답하시오.`,
        a: r`<p>가장 긴 변 $15$, 나머지 합 $7+8=15$. 같으므로 삼각형이 만들어지지 않아요.</p><p><strong>답: 작도할 수 없다</strong></p>`
      },
      {
        q: r`두 변의 길이가 $4\text{ cm}$, $9\text{ cm}$ 인 삼각형에서 나머지 한 변의 길이가 될 수 있는 자연수 중 가장 큰 값과 가장 작은 값의 합을 구하시오.`,
        a: r`<p>$|4-9|\lt x\lt4+9$, 즉 $5\lt x\lt13$. 자연수는 $6,7,\cdots,12$.</p><p>가장 작은 값 $6$, 가장 큰 값 $12$, 합 $=18$.</p><p><strong>답: $18$</strong></p>`
      },
      {
        q: r`삼각형 $ABC$ 에서 $\overline{AB}=6\text{ cm}$, $\overline{BC}=8\text{ cm}$, $\angle B=60^\circ$ 가 주어질 때 삼각형이 하나로 결정되는지 답하시오.`,
        a: r`<p>$\angle B$ 는 두 변 $\overline{AB}$, $\overline{BC}$ 의 끼인각이므로 SAS 조건이에요.</p><p><strong>답: 결정된다</strong></p>`
      },
      {
        q: r`$\triangle ABC\equiv\triangle DEF$ 이고 $\angle B=(2x+10)^\circ$, $\angle E=(3x-15)^\circ$ 일 때 $x$ 의 값과 $\angle B$ 의 크기를 구하시오.`,
        a: r`<p>대응각이므로 $2x+10=3x-15$, $x=25$.</p><p>$\angle B=2\times25+10=60^\circ$ (확인: $3\times25-15=60$ ✓)</p><p><strong>답: $x=25$, $60^\circ$</strong></p>`
      },
      {
        q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 $\overline{AB}=\overline{DE}$, $\angle A=\angle D$ 일 때, ASA 합동이 되기 위해 더 필요한 조건을 하나 쓰시오.`,
        a: r`<p>$\overline{AB}$ 의 양 끝각은 $\angle A$, $\angle B$ 예요. $\angle A=\angle D$ 는 이미 있으니 다른 끝각이 필요해요.</p><p><strong>답: $\angle B=\angle E$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'plane', no: 8, part: '기하', title: '평면도형',
    summary: '다각형의 내각·외각·대각선, 원과 부채꼴(호의 길이와 넓이), 평면도형의 둘레와 넓이',
    sections: [
      /* ───────── 0. 다각형 ───────── */
      {
        title: '다각형',
        body: r`
<p class="lead-line">다각형은 "삼각형 몇 개로 쪼개지나?"만 알면 끝! 내각의 합은 $180^\circ\times(n-2)$, 외각의 합은 언제나 $360^\circ$ 예요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>다각형</strong>은 선분으로만 둘러싸인 평면도형이에요. 변이 $3$ 개면 삼각형, $4$ 개면 사각형, $n$ 개면 <strong>$n$ 각형</strong>이라고 불러요.</p>
<ul>
<li><strong>내각</strong>: 다각형의 안쪽에서 이웃한 두 변이 이루는 각.</li>
<li><strong>외각</strong>: 한 변을 길게 늘였을 때, 그 연장선과 이웃한 변이 이루는 바깥쪽 각.</li>
<li>한 꼭짓점에서 <strong>(내각) + (외각) $=180^\circ$</strong> 예요. 두 각이 합쳐서 일직선(평각)이 되기 때문이죠.</li>
<li><strong>대각선</strong>: 이웃하지 않는 두 꼭짓점을 이은 선분.</li>
<li><strong>정다각형</strong>: 모든 변의 길이가 같고, 모든 내각의 크기가 같은 다각형. (정삼각형, 정사각형, 정오각형 …)</li>
</ul>
</div>

<div class="def"><strong class="label">대각선의 개수</strong>
<p>$n$ 각형의 한 꼭짓점에서는 <strong>자기 자신과 이웃한 두 꼭짓점</strong>으로는 대각선을 그을 수 없어요. 그래서</p>
<div class="formula">
$$\text{한 꼭짓점에서 그을 수 있는 대각선의 수}=n-3$$
$$\text{그 대각선으로 나누어지는 삼각형의 수}=n-2$$
$$\text{대각선의 총 개수}=\dfrac{n(n-3)}{2}$$
</div>
<p>총 개수에서 $2$ 로 나누는 이유는, 대각선 $AC$ 를 $A$ 에서도 세고 $C$ 에서도 세어서 <strong>모든 대각선을 두 번씩</strong> 셌기 때문이에요.</p>
</div>

<svg viewBox="0 0 200 170" width="220" role="img" aria-label="오각형의 한 꼭짓점에서 대각선 2개를 그어 삼각형 3개로 나눈 그림" style="display:block;margin:10px auto;color:inherit">
<polygon points="100,15 166.6,63.4 141.2,141.6 58.8,141.6 33.4,63.4" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="100" y1="15" x2="141.2" y2="141.6" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="100" y1="15" x2="58.8" y2="141.6" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="100" y="10" font-size="13" text-anchor="middle" fill="currentColor">A</text>
<text x="174" y="66" font-size="13" fill="currentColor">B</text>
<text x="146" y="157" font-size="13" fill="currentColor">C</text>
<text x="48" y="157" font-size="13" fill="currentColor">D</text>
<text x="18" y="66" font-size="13" fill="currentColor">E</text>
<text x="100" y="168" font-size="12" text-anchor="middle" fill="currentColor">오각형: 대각선 2개, 삼각형 3개</text>
</svg>

<div class="formula">
$$\text{n각형의 내각의 크기의 합}=180^\circ\times(n-2)$$
$$\text{다각형의 외각의 크기의 합}=360^\circ\ (\text{항상!})$$
$$\text{정}n\text{각형의 한 외각}=\dfrac{360^\circ}{n},\qquad \text{정}n\text{각형의 한 내각}=180^\circ-\dfrac{360^\circ}{n}=\dfrac{180^\circ\times(n-2)}{n}$$
</div>

<div class="why"><strong class="label">왜 그럴까?</strong>
<p><strong>내각의 합</strong>: 한 꼭짓점에서 대각선을 모두 그으면 $n$ 각형이 $(n-2)$ 개의 삼각형으로 나뉘어요. 삼각형 한 개의 내각의 합은 $180^\circ$ 니까 전체는 $180^\circ\times(n-2)$ 예요. 사각형은 삼각형 $2$ 개라서 $360^\circ$, 오각형은 삼각형 $3$ 개라서 $540^\circ$ 가 되죠.</p>
<p><strong>외각의 합 $360^\circ$</strong>: 모든 꼭짓점에서 (내각 + 외각) $=180^\circ$ 이므로 합하면 $180^\circ\times n$. 여기서 내각의 합 $180^\circ\times(n-2)$ 를 빼면 외각의 합은 $180^\circ\times n-180^\circ\times(n-2)=360^\circ$ 예요. 다각형의 둘레를 한 바퀴 걸으면서 방향을 틀 때, 틀어진 각을 모두 더하면 제자리로 돌아오니 딱 한 바퀴($360^\circ$)가 되는 거예요. 변이 몇 개든 똑같아요!</p>
</div>

<div class="ex"><strong class="label">예시 1 (내각의 합과 대각선)</strong>
<p class="exq">칠각형의 내각의 크기의 합, 한 꼭짓점에서 그을 수 있는 대각선의 개수, 대각선의 총 개수를 구하시오.</p>
<div class="exa">
<p>$n=7$ 이에요.</p>
<p>내각의 합 $=180^\circ\times(7-2)=180^\circ\times5=900^\circ$</p>
<p>한 꼭짓점에서 그을 수 있는 대각선 $=7-3=4$ 개 (나누어지는 삼각형은 $7-2=5$ 개)</p>
<p>총 대각선 $=\dfrac{7\times4}{2}=14$ 개</p>
<p><strong>답: $900^\circ$, $4$ 개, $14$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (정다각형의 한 각)</strong>
<p class="exq">정팔각형의 한 외각과 한 내각의 크기를 각각 구하시오.</p>
<div class="exa">
<p>정다각형의 외각은 모두 같고 합이 $360^\circ$ 이므로 한 외각 $=360^\circ\div8=45^\circ$</p>
<p>한 내각 $=180^\circ-45^\circ=135^\circ$</p>
<p>(검사: 내각의 합 $180^\circ\times6=1080^\circ$, $1080^\circ\div8=135^\circ$ ✓)</p>
<p><strong>답: 한 외각 $45^\circ$, 한 내각 $135^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (몇 각형인지 거꾸로 구하기 ①)</strong>
<p class="exq">내각의 크기의 합이 $1440^\circ$ 인 다각형은 몇 각형인가?</p>
<div class="exa">
<p>$180^\circ\times(n-2)=1440^\circ$ 에서 $n-2=1440\div180=8$</p>
<p>$n=10$</p>
<p><strong>답: 십각형</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (몇 각형인지 거꾸로 구하기 ②)</strong>
<p class="exq">대각선의 총 개수가 $27$ 개인 다각형은 몇 각형인가?</p>
<div class="exa">
<p>$\dfrac{n(n-3)}{2}=27$ 에서 $n(n-3)=54$</p>
<p>연속한 차이가 $3$ 인 두 수의 곱이 $54$ 인 것을 찾아요. $9\times6=54$ 이므로 $n=9$.</p>
<p>(확인: $\dfrac{9\times6}{2}=27$ ✓)</p>
<p><strong>답: 구각형</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (한 각 구하기)</strong>
<p class="exq">오각형의 네 내각의 크기가 $100^\circ,\ 110^\circ,\ 120^\circ,\ 90^\circ$ 일 때 나머지 한 내각의 크기를 구하시오.</p>
<div class="exa">
<p>오각형의 내각의 합 $=180^\circ\times3=540^\circ$</p>
<p>나머지 한 각 $=540^\circ-(100^\circ+110^\circ+120^\circ+90^\circ)=540^\circ-420^\circ=120^\circ$</p>
<p><strong>답: $120^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (외각으로 구하기)</strong>
<p class="exq">사각형의 외각 중 세 개가 $70^\circ,\ 80^\circ,\ 90^\circ$ 일 때 나머지 한 외각의 크기를 구하시오.</p>
<div class="exa">
<p>외각의 합은 항상 $360^\circ$ 예요.</p>
<p>나머지 한 외각 $=360^\circ-(70^\circ+80^\circ+90^\circ)=120^\circ$</p>
<p><strong>답: $120^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (한 각으로 정다각형 알아내기)</strong>
<p class="exq">한 내각의 크기가 $150^\circ$ 인 정다각형은 정몇각형인가?</p>
<div class="exa">
<p>한 외각 $=180^\circ-150^\circ=30^\circ$</p>
<p>변의 수 $=360^\circ\div30^\circ=12$</p>
<p><strong>답: 정십이각형</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (비가 주어진 경우)</strong>
<p class="exq">어떤 정다각형의 한 내각과 한 외각의 크기의 비가 $5:1$ 일 때, 이 정다각형은 정몇각형인가?</p>
<div class="exa">
<p>한 내각과 한 외각의 합은 $180^\circ$ 이므로 한 외각 $=180^\circ\times\dfrac{1}{5+1}=30^\circ$</p>
<p>변의 수 $=360^\circ\div30^\circ=12$</p>
<p><strong>답: 정십이각형</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (문자가 들어간 내각)</strong>
<p class="exq">사각형의 네 내각의 크기가 $x^\circ,\ (x+20)^\circ,\ (2x-10)^\circ,\ (x+50)^\circ$ 일 때, $x$ 의 값을 구하시오.</p>
<div class="exa">
<p>사각형의 내각의 합은 $180^\circ\times2=360^\circ$ 예요.</p>
<p>$x+(x+20)+(2x-10)+(x+50)=360$ 에서 $5x+60=360$</p>
<p>$5x=300$ 이므로 $x=60$</p>
<p>(확인: $60,\ 80,\ 110,\ 110$ 의 합 $=360$ ✓)</p>
<p><strong>답: $60$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (대각선으로 내각의 합 구하기)</strong>
<p class="exq">한 꼭짓점에서 그을 수 있는 대각선의 개수가 $9$ 개인 다각형의 내각의 크기의 합을 구하시오.</p>
<div class="exa">
<p>$n-3=9$ 이므로 $n=12$ (십이각형)</p>
<p>내각의 합 $=180^\circ\times(12-2)=1800^\circ$</p>
<p><strong>답: $1800^\circ$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>내각의 합 공식에서 $180^\circ\times n$ 이나 $180^\circ\times(n-1)$ 로 쓰는 실수! 삼각형 개수는 <strong>$n-2$</strong> 예요. (삼각형 $n=3$ 이면 $1$ 개)</li>
<li>외각의 합은 변의 수와 상관없이 항상 $360^\circ$ 예요. "오각형이니까 $540^\circ$" 가 아니에요. $540^\circ$ 는 오각형의 <strong>내각</strong>의 합이에요.</li>
<li>한 꼭짓점에서 그을 수 있는 대각선은 $n-3$ 개이지 $n-2$ 개가 아니에요. $n-2$ 는 <strong>삼각형</strong>의 개수입니다.</li>
<li>대각선의 총 개수에서 $2$ 로 나누는 것을 빼먹으면 두 배가 돼요.</li>
<li>"정다각형의 한 내각"은 내각의 합을 $n$ 으로 나눈 것이에요. 합 자체가 아니에요.</li>
<li>내각과 외각의 합이 $180^\circ$ 라는 것은 <strong>한 꼭짓점에서</strong>의 이야기예요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>정다각형은 외각부터!</strong> 한 외각 $=360^\circ\div n$ 이 가장 쉬워요. 그다음 $180^\circ-$ (외각) 으로 내각을 구하세요. 반대로 "정몇각형?" 문제도 외각을 먼저 구하면 $n=360^\circ\div(\text{한 외각})$ 으로 바로 풀려요.</p>
<table>
<tr><th>정다각형</th><th>한 외각</th><th>한 내각</th></tr>
<tr><td>정삼각형</td><td>$120^\circ$</td><td>$60^\circ$</td></tr>
<tr><td>정사각형</td><td>$90^\circ$</td><td>$90^\circ$</td></tr>
<tr><td>정오각형</td><td>$72^\circ$</td><td>$108^\circ$</td></tr>
<tr><td>정육각형</td><td>$60^\circ$</td><td>$120^\circ$</td></tr>
<tr><td>정팔각형</td><td>$45^\circ$</td><td>$135^\circ$</td></tr>
<tr><td>정십각형</td><td>$36^\circ$</td><td>$144^\circ$</td></tr>
<tr><td>정십이각형</td><td>$30^\circ$</td><td>$150^\circ$</td></tr>
</table>
<p><strong>대각선 개수 외우기</strong>: 사각형 $2$, 오각형 $5$, 육각형 $9$, 칠각형 $14$, 팔각형 $20$, 구각형 $27$, 십각형 $35$. 하나 늘 때마다 $3, 4, 5, 6, 7, 8$ 씩 늘어나요.</p>
<p><strong>거꾸로 구하기 요령</strong>: $n(n-3)=2\times(\text{대각선 수})$ 에서 $n$ 과 $n-3$ 은 차이가 $3$ 인 두 수예요. $10\times7,\ 9\times6,\ 8\times5,\ 7\times4,\ 6\times3$ 처럼 차이 $3$ 인 곱을 떠올리면 금방 찾아요.</p>`
      },

      /* ───────── 1. 원과 부채꼴 ───────── */
      {
        title: '원과 부채꼴',
        body: r`
<p class="lead-line">부채꼴은 "피자 한 조각"! 조각이 원의 몇 분의 몇인지($\dfrac{x}{360}$)만 구하면 호의 길이도 넓이도 그만큼만 가져오면 돼요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>원</strong>: 한 점(중심)에서 같은 거리에 있는 점들을 이은 곡선이에요. 중심에서 원 위의 점까지의 거리가 <strong>반지름</strong>, 중심을 지나는 현이 <strong>지름</strong>(반지름의 $2$ 배).</li>
<li><strong>호 $AB$</strong> ($\overset{\frown}{AB}$): 원 위의 두 점 $A$, $B$ 사이의 원의 일부(곡선 부분).</li>
<li><strong>현 $AB$</strong> ($\overline{AB}$): 원 위의 두 점 $A$, $B$ 를 곧게 이은 선분.</li>
<li><strong>부채꼴 $AOB$</strong>: 두 반지름 $OA$, $OB$ 와 호 $AB$ 로 둘러싸인 도형. 이때 $\angle AOB$ 를 호 $AB$ 에 대한 <strong>중심각</strong>이라고 해요.</li>
<li><strong>활꼴</strong>: 호와 현으로 둘러싸인 도형.</li>
</ul>
</div>

<svg viewBox="0 0 200 130" width="240" role="img" aria-label="중심각 60도인 부채꼴 AOB와 현 AB" style="display:block;margin:10px auto;color:inherit">
<path d="M 40 110 L 120 110 A 80 80 0 0 0 80 40.7 Z" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="120" y1="110" x2="80" y2="40.7" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="26" y="118" font-size="13" fill="currentColor">O</text>
<text x="124" y="118" font-size="13" fill="currentColor">A</text>
<text x="76" y="34" font-size="13" fill="currentColor">B</text>
<text x="62" y="104" font-size="11" fill="currentColor">x°</text>
<text x="112" y="62" font-size="11" fill="currentColor">호 AB</text>
<text x="70" y="84" font-size="11" fill="currentColor">부채꼴</text>
</svg>

<div class="def"><strong class="label">원의 둘레와 넓이</strong>
<p>반지름이 $r$ 인 원에서</p>
<div class="formula">
$$\text{둘레}\ l=2\pi r,\qquad \text{넓이}\ S=\pi r^2$$
</div>
<p>$\pi$(파이, 원주율)는 (원의 둘레) $\div$ (지름) 이에요. 약 $3.14159\cdots$ 로 끝없이 계속되는 수여서, 답에는 $\pi$ 를 그대로 써요. 예: 반지름 $3$ 이면 둘레 $6\pi$, 넓이 $9\pi$.</p>
</div>

<div class="def"><strong class="label">부채꼴의 호의 길이와 넓이</strong>
<p>반지름이 $r$, 중심각의 크기가 $x^\circ$ 인 부채꼴은 원의 $\dfrac{x}{360}$ 만큼이에요. 그래서</p>
<div class="formula">
$$\text{호의 길이}\ l=2\pi r\times\dfrac{x}{360}$$
$$\text{부채꼴의 넓이}\ S=\pi r^2\times\dfrac{x}{360}=\dfrac12 rl$$
</div>
<p><strong>부채꼴의 둘레</strong>는 호의 길이만이 아니에요! (호의 길이) $+$ (반지름) $\times2$ 예요. 곧은 두 반지름도 둘레에 들어가거든요.</p>
</div>

<div class="why"><strong class="label">왜 $S=\dfrac12 rl$ 일까?</strong>
<p>부채꼴 넓이 $=\pi r^2\times\dfrac{x}{360}$ 이고, 호의 길이 $l=2\pi r\times\dfrac{x}{360}$ 이에요. 그러면 $\pi r\times\dfrac{x}{360}=\dfrac{l}{2}$ 이므로 $S=r\times\pi r\times\dfrac{x}{360}=r\times\dfrac{l}{2}=\dfrac12 rl$ 이 돼요. 이 식은 "삼각형의 넓이 $=\dfrac12\times(\text{밑변})\times(\text{높이})$" 와 닮았죠? 부채꼴을 아주 얇게 잘라 이으면 밑변이 $l$, 높이가 $r$ 인 삼각형처럼 보이기 때문이에요. 중심각 대신 <strong>호의 길이</strong>가 주어졌을 때 편리해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (원의 둘레와 넓이)</strong>
<p class="exq">지름이 $14\text{ cm}$ 인 원의 둘레와 넓이를 구하시오.</p>
<div class="exa">
<p>반지름 $=14\div2=7\text{ cm}$ (지름이 주어졌을 때 반지름으로 바꾸는 것이 첫걸음이에요)</p>
<p>둘레 $=2\pi\times7=14\pi$, 넓이 $=\pi\times7^2=49\pi$</p>
<p><strong>답: $14\pi\text{ cm}$, $49\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (호의 길이와 넓이)</strong>
<p class="exq">반지름이 $9\text{ cm}$ 이고 중심각의 크기가 $120^\circ$ 인 부채꼴의 호의 길이와 넓이를 구하시오.</p>
<div class="exa">
<p>$\dfrac{120}{360}=\dfrac13$ 이므로 원의 $\dfrac13$ 이에요.</p>
<p>호의 길이 $=2\pi\times9\times\dfrac13=6\pi$</p>
<p>넓이 $=\pi\times9^2\times\dfrac13=27\pi$</p>
<p>(검사: $\dfrac12 rl=\dfrac12\times9\times6\pi=27\pi$ ✓)</p>
<p><strong>답: $6\pi\text{ cm}$, $27\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (중심각 거꾸로 구하기)</strong>
<p class="exq">반지름이 $10\text{ cm}$ 이고 호의 길이가 $4\pi\text{ cm}$ 인 부채꼴의 중심각의 크기를 구하시오.</p>
<div class="exa">
<p>$2\pi\times10\times\dfrac{x}{360}=4\pi$ 에서 $20\pi\times\dfrac{x}{360}=4\pi$</p>
<p>양변을 $\pi$ 로 나누면 $\dfrac{20x}{360}=4$ 이므로 $x=4\times18=72$</p>
<p>(확인: 원의 $\dfrac{72}{360}=\dfrac15$ 이고 원의 둘레 $20\pi$ 의 $\dfrac15$ 는 $4\pi$ ✓)</p>
<p><strong>답: $72^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (부채꼴의 둘레)</strong>
<p class="exq">반지름이 $6\text{ cm}$ 이고 중심각이 $60^\circ$ 인 부채꼴의 둘레의 길이를 구하시오.</p>
<div class="exa">
<p>호의 길이 $=2\pi\times6\times\dfrac{60}{360}=2\pi$</p>
<p>둘레 $=$ (호) $+$ (반지름 $2$ 개) $=2\pi+6\times2=2\pi+12$</p>
<p><strong>답: $(2\pi+12)\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 ($S=\tfrac12 rl$ 이용)</strong>
<p class="exq">반지름이 $8\text{ cm}$ 이고 호의 길이가 $5\pi\text{ cm}$ 인 부채꼴의 넓이를 구하시오.</p>
<div class="exa">
<p>중심각을 구하지 않고 바로 $S=\dfrac12 rl$ 을 써요.</p>
<p>$S=\dfrac12\times8\times5\pi=20\pi$</p>
<p><strong>답: $20\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (넓이로 반지름 구하기)</strong>
<p class="exq">중심각이 $90^\circ$ 이고 넓이가 $25\pi\text{ cm}^2$ 인 부채꼴의 반지름의 길이를 구하시오.</p>
<div class="exa">
<p>$\pi r^2\times\dfrac{90}{360}=25\pi$ 에서 $\dfrac{\pi r^2}{4}=25\pi$</p>
<p>$r^2=100$ 이고 $r\gt0$ 이므로 $r=10$</p>
<p><strong>답: $10\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (비례 관계)</strong>
<p class="exq">같은 원에서 중심각이 $40^\circ$ 인 부채꼴의 호의 길이가 $5\pi\text{ cm}$ 일 때, 중심각이 $120^\circ$ 인 부채꼴의 호의 길이를 구하시오.</p>
<div class="exa">
<p>같은 원에서 호의 길이는 중심각의 크기에 <strong>정비례</strong>해요. $40^\circ\to120^\circ$ 로 $3$ 배가 되었으니 호의 길이도 $3$ 배예요.</p>
<p>$5\pi\times3=15\pi$</p>
<p><strong>답: $15\pi\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (띠 모양의 넓이, 심화)</strong>
<p class="exq">중심이 같고 반지름이 $4\text{ cm}$, $7\text{ cm}$ 인 두 원에서 중심각이 $90^\circ$ 인 두 부채꼴 사이의 부분(띠 모양)의 넓이를 구하시오.</p>
<div class="exa">
<p>(큰 부채꼴) $-$ (작은 부채꼴) 이에요.</p>
<p>$\pi\times7^2\times\dfrac14-\pi\times4^2\times\dfrac14=\dfrac{49\pi-16\pi}{4}=\dfrac{33\pi}{4}$</p>
<p><strong>답: $\dfrac{33}{4}\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (활꼴의 넓이, 심화)</strong>
<p class="exq">반지름이 $6\text{ cm}$ 인 원에서 중심각이 $90^\circ$ 인 부채꼴 $OAB$ 가 있다. 현 $AB$ 와 호 $AB$ 로 둘러싸인 활꼴의 넓이를 구하시오.</p>
<div class="exa">
<p>활꼴 $=$ 부채꼴 $-$ 삼각형 $OAB$</p>
<p>부채꼴 $=\pi\times6^2\times\dfrac14=9\pi$</p>
<p>삼각형 $OAB$ 는 $\overline{OA}=\overline{OB}=6$ 인 직각삼각형이므로 $\dfrac12\times6\times6=18$</p>
<p><strong>답: $(9\pi-18)\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (넓이의 배수)</strong>
<p class="exq">반지름이 $4\text{ cm}$ 인 원과 반지름이 $12\text{ cm}$ 인 원이 있다. 큰 원의 넓이는 작은 원의 넓이의 몇 배인가?</p>
<div class="exa">
<p>작은 원 $=16\pi$, 큰 원 $=144\pi$ 이므로 $144\pi\div16\pi=9$</p>
<p>반지름이 $3$ 배가 되면 넓이는 $3^2=9$ 배가 돼요.</p>
<p><strong>답: $9$ 배</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>지름을 반지름으로 착각</strong>하기. "지름이 $10$" 이면 반지름은 $5$ 예요. 공식에는 반드시 반지름 $r$ 을 넣어요.</li>
<li>넓이 단위는 $\text{cm}^2$, 길이 단위는 $\text{cm}$! 둘레와 넓이의 단위를 섞지 마세요.</li>
<li><strong>부채꼴의 둘레</strong>에 반지름 $2$ 개를 빼먹는 실수. 둘레 $=$ 호 $+2r$.</li>
<li>$\pi$ 에 $3.14$ 를 곱해 소수로 바꾸는 실수. 문제에서 따로 말이 없으면 $\pi$ 를 그대로 쓴 $12\pi$ 꼴이 정답이에요.</li>
<li>$\dfrac{x}{360}$ 대신 $\dfrac{x}{180}$ 이나 $\dfrac{x}{100}$ 으로 나누는 실수. 원 한 바퀴는 $360^\circ$ 예요.</li>
<li>호의 길이는 중심각에 비례하지만, <strong>현의 길이는 비례하지 않아요.</strong> (아래 "추가 개념"에서 자세히 배워요)</li>
</ul>
</div>
`,
        tip: r`
<p><strong>분수부터 만들자!</strong> 부채꼴 문제는 먼저 $\dfrac{x}{360}$ 을 약분해서 "원의 몇 분의 몇"인지 정해요. $90^\circ=\dfrac14$, $60^\circ=\dfrac16$, $120^\circ=\dfrac13$, $180^\circ=\dfrac12$, $45^\circ=\dfrac18$, $30^\circ=\dfrac1{12}$. 그다음 원의 둘레($2\pi r$)나 넓이($\pi r^2$)에 그 분수를 곱하면 끝이에요.</p>
<p><strong>$\pi$ 는 문자처럼</strong> 다뤄요. $3\pi+5\pi=8\pi$, $2\times6\pi=12\pi$. $\pi$ 의 값을 계산할 필요가 없으니 오히려 쉬워요.</p>
<p><strong>선택 공식</strong>: 중심각이 주어졌으면 $\dfrac{x}{360}$ 공식, 호의 길이가 주어졌으면 $S=\dfrac12 rl$. 이 한 줄이 계산 시간을 확 줄여 줘요.</p>
<p><strong>역으로 구할 때</strong>는 양변의 $\pi$ 를 먼저 지워서 식을 간단하게 만드세요. 예: $2\pi\times10\times\dfrac{x}{360}=4\pi \Rightarrow 20\times\dfrac{x}{360}=4$.</p>`
      },

      /* ───────── 2. 평면도형의 둘레와 넓이 활용 ───────── */
      {
        title: '평면도형의 둘레와 넓이 활용',
        body: r`
<p class="lead-line">모양이 복잡해도 걱정 마세요. "더하고 빼기"와 "합쳐서 원 한 개 만들기"로 거의 다 풀려요.</p>

<div class="def"><strong class="label">기본 도형의 넓이 공식 (복습)</strong>
<div class="formula">
$$\text{직사각형}=(\text{가로})\times(\text{세로})\qquad \text{평행사변형}=(\text{밑변})\times(\text{높이})$$
$$\text{삼각형}=\dfrac12\times(\text{밑변})\times(\text{높이})\qquad \text{사다리꼴}=\dfrac12\times\{(\text{윗변})+(\text{아랫변})\}\times(\text{높이})$$
$$\text{마름모}=\dfrac12\times(\text{한 대각선})\times(\text{다른 대각선})\qquad \text{원}=\pi r^2,\ \text{반원}=\dfrac12\pi r^2,\ \text{사분원}=\dfrac14\pi r^2$$
</div>
<p><strong>사분원</strong>은 중심각이 $90^\circ$ 인 부채꼴로 원의 $\dfrac14$ 이고, <strong>반원</strong>은 원의 $\dfrac12$ 예요. 반원의 둘레는 <strong>(원의 둘레의 절반) + (지름)</strong> 임을 기억하세요. 곧은 지름 부분도 둘레에 들어가요.</p>
</div>

<div class="def"><strong class="label">복잡한 도형을 푸는 세 가지 전략</strong>
<ul>
<li><strong>더하기</strong>: 도형을 간단한 도형 여러 개로 나누어 각각 구해 더해요.</li>
<li><strong>빼기</strong>: 큰 도형에서 필요 없는 부분을 빼요. (색칠한 부분 $=$ 전체 $-$ 안쪽)</li>
<li><strong>옮기기·합치기</strong>: 같은 모양의 조각(반원 두 개, 사분원 네 개 등)을 합쳐서 <strong>원 한 개</strong>로 만들어요. 모양을 옮겨서 구하기 쉬운 도형으로 바꿔요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (기본 도형 넓이)</strong>
<p class="exq">(1) 밑변 $10\text{ cm}$, 높이 $7\text{ cm}$ 인 삼각형 (2) 윗변 $6\text{ cm}$, 아랫변 $10\text{ cm}$, 높이 $5\text{ cm}$ 인 사다리꼴 (3) 두 대각선이 $8\text{ cm}$, $12\text{ cm}$ 인 마름모의 넓이를 각각 구하시오.</p>
<div class="exa">
<p>(1) $\dfrac12\times10\times7=35$</p>
<p>(2) $\dfrac12\times(6+10)\times5=\dfrac12\times16\times5=40$</p>
<p>(3) $\dfrac12\times8\times12=48$</p>
<p><strong>답: (1) $35\text{ cm}^2$ (2) $40\text{ cm}^2$ (3) $48\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (반원의 넓이와 둘레)</strong>
<p class="exq">반지름이 $5\text{ cm}$ 인 반원의 넓이와 둘레의 길이를 구하시오.</p>
<div class="exa">
<p>넓이 $=\dfrac12\times\pi\times5^2=\dfrac{25}{2}\pi$</p>
<p>둘레 $=$ (원의 둘레의 절반) $+$ (지름) $=\pi\times5+10=5\pi+10$ &nbsp;($2\pi r\div2=\pi r$)</p>
<p><strong>답: 넓이 $\dfrac{25}{2}\pi\text{ cm}^2$, 둘레 $(5\pi+10)\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (정사각형에서 사분원 빼기)</strong>
<p class="exq">한 변의 길이가 $8\text{ cm}$ 인 정사각형 $ABCD$ 에서 꼭짓점 $A$ 를 중심으로 하고 반지름이 $8\text{ cm}$ 인 사분원을 그렸다. 정사각형에서 사분원을 뺀 부분의 넓이를 구하시오.</p>
<div class="exa">
<p>정사각형 $=8^2=64$</p>
<p>사분원 $=\dfrac14\times\pi\times8^2=16\pi$</p>
<p>색칠한 부분 $=64-16\pi$</p>
<p><strong>답: $(64-16\pi)\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (트랙 모양)</strong>
<p class="exq">가로가 $10\text{ cm}$, 세로가 $6\text{ cm}$ 인 직사각형의 세로 변 양쪽에 지름이 $6\text{ cm}$ 인 반원을 붙여 만든 트랙 모양의 둘레의 길이와 넓이를 구하시오.</p>
<div class="exa">
<p>반원의 지름이 $6$ 이므로 반지름은 $3$ 이에요. 두 반원을 합치면 <strong>반지름 $3$ 인 원 하나</strong>가 돼요.</p>
<p>둘레 $=$ (가로 변 $2$ 개) $+$ (원 하나의 둘레) $=2\times10+2\pi\times3=20+6\pi$</p>
<p>넓이 $=$ (직사각형) $+$ (원 하나) $=10\times6+\pi\times3^2=60+9\pi$</p>
<p><strong>답: 둘레 $(20+6\pi)\text{ cm}$, 넓이 $(60+9\pi)\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (큰 원에서 작은 원 빼기)</strong>
<p class="exq">지름이 $10\text{ cm}$ 인 큰 원 안에 지름이 각각 $4\text{ cm}$, $6\text{ cm}$ 인 두 원이 큰 원의 지름 위에 놓여 있다. 큰 원에서 두 작은 원을 뺀 부분의 넓이를 구하시오.</p>
<div class="exa">
<p>큰 원의 반지름 $5$, 작은 원의 반지름 $2$, $3$ (그리고 $4+6=10$ 이라서 딱 맞게 들어가요).</p>
<p>큰 원 $=25\pi$, 작은 원 $=4\pi,\ 9\pi$</p>
<p>색칠한 부분 $=25\pi-4\pi-9\pi=12\pi$</p>
<p><strong>답: $12\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (끈의 길이)</strong>
<p class="exq">반지름이 $2\text{ cm}$ 인 원 모양의 통 $3$ 개를 한 줄로 나란히 세워 끈으로 한 바퀴 둘러 묶었다. 끈의 최소 길이를 구하시오. (매듭의 길이는 생각하지 않는다)</p>
<div class="exa">
<p>끈은 <strong>곧은 부분</strong>과 <strong>휘어진 부분</strong>으로 나눠 생각해요.</p>
<p>곧은 부분: 위, 아래 두 줄이고 한 줄의 길이는 중심 사이 거리 $2\times(\text{지름})=2\times4=8$. 두 줄이므로 $16$.</p>
<p>휘어진 부분: 양 끝 통에서 각각 반 바퀴씩이니 모으면 한 바퀴. $2\pi\times2=4\pi$</p>
<p>끈의 길이 $=16+4\pi$</p>
<p><strong>답: $(16+4\pi)\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (정사각형과 내접원)</strong>
<p class="exq">한 변의 길이가 $12\text{ cm}$ 인 정사각형 안에 지름이 $12\text{ cm}$ 인 원이 꼭 맞게 들어 있다. 정사각형에서 원을 뺀 부분의 넓이와 원의 둘레를 구하시오.</p>
<div class="exa">
<p>원의 반지름 $=6$</p>
<p>정사각형 $-$ 원 $=144-36\pi$</p>
<p>원의 둘레 $=2\pi\times6=12\pi$</p>
<p><strong>답: $(144-36\pi)\text{ cm}^2$, $12\pi\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (원에 내접하는 정사각형, 심화)</strong>
<p class="exq">반지름이 $6\text{ cm}$ 인 원에 내접하는 정사각형이 있다. 원에서 정사각형을 뺀 부분의 넓이를 구하시오. (정사각형의 대각선은 원의 지름)</p>
<div class="exa">
<p>정사각형의 대각선의 길이는 원의 지름 $12$ 예요. 정사각형은 마름모이기도 하므로 넓이 $=\dfrac12\times12\times12=72$</p>
<p>원의 넓이 $=36\pi$</p>
<p>색칠한 부분 $=36\pi-72$</p>
<p><strong>답: $(36\pi-72)\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (사분원 네 개 합치기, 심화)</strong>
<p class="exq">한 변의 길이가 $10\text{ cm}$ 인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름이 $5\text{ cm}$ 인 사분원 $4$ 개를 정사각형 안에 그렸다. 정사각형에서 사분원들을 뺀 부분의 넓이를 구하시오.</p>
<div class="exa">
<p>사분원 $4$ 개를 합치면 반지름 $5$ 인 원 $1$ 개와 같아요: $\pi\times5^2=25\pi$</p>
<p>정사각형 $=10^2=100$</p>
<p>색칠한 부분 $=100-25\pi$</p>
<p><strong>답: $(100-25\pi)\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 10 (히포크라테스의 달, 심화)</strong>
<p class="exq">$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AC}=6\text{ cm}$, $\overline{BC}=8\text{ cm}$, $\overline{AB}=10\text{ cm}$ 이다. 세 변을 각각 지름으로 하는 반원을 그렸을 때 (두 작은 반원은 삼각형 바깥쪽, 큰 반원은 $C$ 를 지나도록 삼각형 쪽), 두 달 모양의 넓이의 합을 구하시오.</p>
<div class="exa">
<p>(두 달 모양) $=$ (작은 반원 둘) $+$ (삼각형) $-$ (큰 반원)</p>
<p>작은 반원 둘 $=\dfrac12\pi\times3^2+\dfrac12\pi\times4^2=\dfrac{25}{2}\pi$, 큰 반원 $=\dfrac12\pi\times5^2=\dfrac{25}{2}\pi$</p>
<p>두 값이 같아서 서로 사라져요! (피타고라스 정리 $6^2+8^2=10^2$ 때문이에요. 중2에서 배워요.) 남는 것은 삼각형의 넓이뿐이에요.</p>
<p>삼각형 $=\dfrac12\times6\times8=24$</p>
<p><strong>답: $24\text{ cm}^2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>둘레와 넓이 문제를 구별하지 못하는 실수. 둘레는 <strong>바깥 테두리의 길이</strong>, 넓이는 <strong>안쪽 면의 크기</strong>예요.</li>
<li>반원의 둘레에서 <strong>지름(곧은 부분)</strong>을 빼먹는 실수. 반원의 둘레 $=\pi r+2r$.</li>
<li>색칠한 부분의 둘레에서 <strong>안쪽 경계선</strong>까지 넣어야 하는지 헷갈리는 실수. 색칠한 부분을 둘러싼 모든 선(바깥 테두리와 구멍의 테두리)이 둘레예요.</li>
<li>트랙·띠 모양에서 반원 두 개를 따로 계산하다 틀리기. 두 반원을 <strong>합치면 원 한 개</strong>임을 이용하세요.</li>
<li>삼각형 넓이의 $\dfrac12$ 를 빼먹기, 사다리꼴 넓이에서 윗변과 아랫변을 더하는 것을 빼먹기.</li>
<li>$\pi$ 가 들어간 항과 수만 있는 항을 합쳐 버리기. $64-16\pi$ 를 $48\pi$ 라고 쓰면 안 돼요. 다른 종류의 항이라서 더 이상 합쳐지지 않아요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>"반원 + 반원 = 원" 합체!</strong> 지름이 같은 반원 두 개나 사분원 네 개는 합치면 원 한 개가 돼요. 하나씩 계산하지 말고 합쳐서 한 번에 구하면 계산이 훨씬 짧아져요.</p>
<p><strong>색칠 문제 3단계</strong>: ① 큰 도형 넓이 ② 빼거나 더할 도형 넓이 ③ 계산. 먼저 "무엇에서 무엇을 뺄까?"를 한 줄로 적고 시작하세요.</p>
<p><strong>끈 문제</strong>: 원 모양 통을 끈으로 묶으면 $\ \text{(끈)}=\text{(곧은 부분)}+\text{(휘어진 부분)}$ 이고, 휘어진 부분은 모두 합치면 <strong>원 한 개의 둘레</strong>가 돼요. 곧은 부분은 중심 사이의 거리(= 지름 $\times$ 간격 수)만 따지면 돼요.</p>
<p><strong>마름모 공식 활용</strong>: 원에 내접하는 정사각형은 대각선이 지름이므로 넓이 $=\dfrac12\times(\text{지름})^2$ 로 바로 구할 수 있어요. 지름 $d$ 이면 $\dfrac{d^2}{2}$.</p>`
      },

      /* ───────── 3. (추가) 부채꼴의 호·현·중심각 ───────── */
      {
        title: '호, 현, 중심각의 관계',
        body: r`
<p class="lead-line">같은 원에서 중심각이 같으면 호도, 현도, 부채꼴 넓이도 같아요. 하지만 호의 길이와 넓이는 중심각에 비례하고, <strong>현의 길이는 비례하지 않아요!</strong></p>

<div class="def"><strong class="label">개념</strong>
<p>한 원(또는 합동인 원)에서 다음이 성립해요.</p>
<ul>
<li>중심각의 크기가 같은 두 부채꼴은 <strong>호의 길이도, 넓이도, 현의 길이도 같아요.</strong></li>
<li>부채꼴의 <strong>호의 길이와 넓이</strong>는 중심각의 크기에 <strong>정비례</strong>해요. 중심각이 $2$ 배, $3$ 배가 되면 호의 길이와 넓이도 $2$ 배, $3$ 배가 돼요.</li>
<li>하지만 <strong>현의 길이는 중심각의 크기에 정비례하지 않아요.</strong> 중심각이 $2$ 배가 되어도 현의 길이는 $2$ 배보다 작아요.</li>
</ul>
<div class="formula">
$$\angle AOB=\angle COD\ \Longleftrightarrow\ \overset{\frown}{AB}=\overset{\frown}{CD}\ \Longleftrightarrow\ \overline{AB}=\overline{CD}$$
$$\angle AOB:\angle COD=\overset{\frown}{AB}:\overset{\frown}{CD}=(\text{부채꼴 }AOB\text{의 넓이}):(\text{부채꼴 }COD\text{의 넓이})$$
</div>
</div>

<div class="why"><strong class="label">왜 현은 비례하지 않을까?</strong>
<p>중심각이 $60^\circ$ 일 때와 $120^\circ$ 일 때를 비교해 봐요. 호의 길이는 중심각이 $2$ 배가 되면 정확히 $2$ 배예요. 하지만 현은 두 점을 <strong>곧게</strong> 이은 선분이라 호보다 짧아요. 중심각이 $120^\circ$ 인 현 $AC$ 와, $60^\circ$ 인 현 $AB$, $BC$ 를 비교하면 삼각형에서 $\overline{AC}\lt\overline{AB}+\overline{BC}$ (한 변은 나머지 두 변의 합보다 짧다) 이므로 $\overline{AC}\lt2\overline{AB}$ 가 돼요. 즉 중심각이 $2$ 배인 현은 $2$ 배보다 짧아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (호의 길이 비례)</strong>
<p class="exq">같은 원에서 중심각이 $45^\circ$ 인 부채꼴의 호의 길이가 $6\text{ cm}$ 일 때, 중심각이 $135^\circ$ 인 부채꼴의 호의 길이를 구하시오.</p>
<div class="exa">
<p>$135^\circ=45^\circ\times3$ 이므로 호의 길이도 $3$ 배예요.</p>
<p>$6\times3=18$</p>
<p><strong>답: $18\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (넓이 비례)</strong>
<p class="exq">같은 원에서 중심각이 $60^\circ$ 인 부채꼴의 넓이가 $12\pi\text{ cm}^2$ 일 때, 중심각이 $180^\circ$ 인 부채꼴의 넓이를 구하시오.</p>
<div class="exa">
<p>$180^\circ=60^\circ\times3$ 이므로 넓이도 $3$ 배예요.</p>
<p>$12\pi\times3=36\pi$ (원 전체는 $6$ 배인 $72\pi$ 이고 반원은 그 절반이에요.)</p>
<p><strong>답: $36\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (현의 길이는 같다)</strong>
<p class="exq">한 원에서 $\angle AOB=\angle COD=50^\circ$ 이고 $\overline{AB}=7\text{ cm}$ 일 때, $\overline{CD}$ 의 길이를 구하시오.</p>
<div class="exa">
<p>중심각이 같으면 현의 길이도 같아요. (두 이등변삼각형 $OAB$, $OCD$ 가 합동이기 때문이에요.)</p>
<p>$\overline{CD}=\overline{AB}=7$</p>
<p><strong>답: $7\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (함정 문제)</strong>
<p class="exq">한 원에서 중심각이 $40^\circ$ 인 현 $AB$ 의 길이가 $4\text{ cm}$ 일 때, 중심각이 $80^\circ$ 인 현 $CD$ 의 길이가 $8\text{ cm}$ 라고 할 수 있는지 답하시오.</p>
<div class="exa">
<p>현의 길이는 중심각에 정비례하지 않아요. 호의 길이라면 $8\text{ cm}$ 가 되겠지만, 현은 $8\text{ cm}$ 보다 짧아요.</p>
<p><strong>답: 없다 ($8\text{ cm}$ 보다 짧다)</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"호가 $2$ 배면 현도 $2$ 배"라고 생각하는 것. 현은 비례하지 않아요!</li>
<li>중심각이 같은 것과 호의 길이가 같은 것은 <strong>같은 원</strong>(또는 합동인 원)일 때만 성립해요. 반지름이 다른 두 원에서는 중심각이 같아도 호의 길이가 달라요.</li>
<li>부채꼴의 호·넓이 비례는 쓰면서 정작 $x$ 를 빼먹기. 중심각의 비를 먼저 정리하세요.</li>
</ul>
</div>
`,
        tip: r`
<p><strong>비례식으로 정리</strong>: $\angle AOB:\angle COD=\overset{\frown}{AB}:\overset{\frown}{CD}$ 에서 아는 세 값을 넣고 모르는 값을 구해요. 내항의 곱 $=$ 외항의 곱을 이용하면 빨라요.</p>
<p><strong>"호, 넓이 O / 현 X"</strong> 라고 외우세요. 비례하는 것은 호의 길이와 부채꼴의 넓이 두 가지뿐이에요.</p>`
      }
    ],
    examples: [
      {
        q: r`정십이각형의 한 내각의 크기와 대각선의 총 개수를 구하시오.`,
        a: r`<p>한 외각 $=360^\circ\div12=30^\circ$, 한 내각 $=180^\circ-30^\circ=150^\circ$</p><p>대각선의 총 개수 $=\dfrac{12\times9}{2}=54$</p><p><strong>답: $150^\circ$, $54$ 개</strong></p>`
      },
      {
        q: r`내각의 크기의 합이 $1260^\circ$ 인 다각형은 몇 각형이며, 이 다각형의 대각선은 모두 몇 개인가?`,
        a: r`<p>$180^\circ\times(n-2)=1260^\circ$ 에서 $n-2=7$, $n=9$ (구각형)</p><p>대각선의 총 개수 $=\dfrac{9\times6}{2}=27$</p><p><strong>답: 구각형, $27$ 개</strong></p>`
      },
      {
        q: r`반지름이 $12\text{ cm}$ 이고 중심각이 $150^\circ$ 인 부채꼴의 호의 길이와 넓이를 구하시오.`,
        a: r`<p>호의 길이 $=2\pi\times12\times\dfrac{150}{360}=10\pi$</p><p>넓이 $=\dfrac12\times12\times10\pi=60\pi$ (또는 $\pi\times12^2\times\dfrac{150}{360}=60\pi$)</p><p><strong>답: $10\pi\text{ cm}$, $60\pi\text{ cm}^2$</strong></p>`
      },
      {
        q: r`반지름이 $9\text{ cm}$ 이고 중심각이 $40^\circ$ 인 부채꼴의 둘레의 길이를 구하시오.`,
        a: r`<p>호의 길이 $=2\pi\times9\times\dfrac{40}{360}=2\pi$</p><p>둘레 $=2\pi+9\times2=2\pi+18$</p><p><strong>답: $(2\pi+18)\text{ cm}$</strong></p>`
      },
      {
        q: r`가로가 $14\text{ cm}$, 세로가 $8\text{ cm}$ 인 직사각형의 세로 변 양쪽에 지름이 $8\text{ cm}$ 인 반원을 붙여 만든 트랙 모양의 둘레의 길이와 넓이를 구하시오.`,
        a: r`<p>반원 두 개를 합치면 반지름 $4$ 인 원 한 개예요.</p><p>둘레 $=2\times14+2\pi\times4=28+8\pi$</p><p>넓이 $=14\times8+\pi\times4^2=112+16\pi$</p><p><strong>답: $(28+8\pi)\text{ cm}$, $(112+16\pi)\text{ cm}^2$</strong></p>`
      },
      {
        q: r`한 변의 길이가 $20\text{ cm}$ 인 정사각형 안에 반지름이 $10\text{ cm}$ 인 사분원 $4$ 개를 네 꼭짓점을 중심으로 그렸다. 정사각형에서 사분원들을 뺀 부분의 넓이를 구하시오.`,
        a: r`<p>사분원 $4$ 개를 합치면 반지름 $10$ 인 원 한 개: $\pi\times10^2=100\pi$</p><p>정사각형 $=20^2=400$</p><p>색칠한 부분 $=400-100\pi$</p><p><strong>답: $(400-100\pi)\text{ cm}^2$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'solid', no: 9, part: '기하', title: '입체도형',
    summary: '다면체와 정다면체, 회전체와 그 단면, 기둥·뿔·구의 겉넓이와 부피',
    sections: [
      /* ───────── 0. 다면체 ───────── */
      {
        title: '다면체',
        body: r`
<p class="lead-line">다면체는 "평평한 면으로만 둘러싸인 입체"예요. 각기둥·각뿔·각뿔대는 밑면이 $n$ 각형이라는 것만 알면 면·모서리·꼭짓점의 개수를 공식 없이도 바로 셀 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>다면체</strong>는 여러 개의 평면(다각형)으로만 둘러싸인 입체도형이에요. 주사위, 벽돌, 피라미드 모양이 모두 다면체예요. (공이나 컵처럼 곡면이 있으면 다면체가 아니에요.)</p>
<ul>
<li><strong>면</strong>: 다면체를 둘러싼 다각형.</li>
<li><strong>모서리</strong>: 면과 면이 만나는 선분.</li>
<li><strong>꼭짓점</strong>: 모서리와 모서리가 만나는 점.</li>
<li><strong>$n$ 면체</strong>: 면이 $n$ 개인 다면체. 면이 $4$ 개면 사면체, $5$ 개면 오면체, $6$ 개면 육면체라고 불러요.</li>
</ul>
</div>

<div class="def"><strong class="label">각기둥 · 각뿔 · 각뿔대</strong>
<ul>
<li><strong>각기둥</strong>: 서로 평행하고 합동인 두 다각형(<strong>밑면</strong>)과 그 사이를 이은 직사각형(<strong>옆면</strong>)으로 이루어진 다면체. 밑면이 $n$ 각형이면 $n$ 각기둥.</li>
<li><strong>각뿔</strong>: 밑면은 다각형 $1$ 개, 옆면은 모두 삼각형이고 한 점(<strong>꼭짓점</strong>, 뿔의 꼭대기)에 모이는 다면체.</li>
<li><strong>각뿔대</strong>: 각뿔을 밑면에 평행한 평면으로 잘라 위쪽의 작은 뿔을 떼어 낸 아랫부분. 밑면이 $2$ 개(크기는 달라요), 옆면은 모두 사다리꼴.</li>
</ul>
</div>

<svg viewBox="0 0 160 140" width="190" role="img" aria-label="삼각기둥: 밑면 삼각형 두 개와 옆면 직사각형 세 개" style="display:block;margin:10px auto;color:inherit">
<polygon points="30,115 110,115 70,95" fill="none" stroke="currentColor" stroke-width="2"/>
<polygon points="30,45 110,45 70,25" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="45" x2="30" y2="115" stroke="currentColor" stroke-width="2"/>
<line x1="110" y1="45" x2="110" y2="115" stroke="currentColor" stroke-width="2"/>
<line x1="70" y1="25" x2="70" y2="95" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="80" y="135" font-size="12" text-anchor="middle" fill="currentColor">삼각기둥: 꼭짓점 6, 모서리 9, 면 5</text>
</svg>

<div class="formula">
<table>
<tr><th>입체</th><th>밑면</th><th>옆면의 모양</th><th>면의 수</th><th>모서리의 수</th><th>꼭짓점의 수</th></tr>
<tr><td>$n$ 각기둥</td><td>$2$ 개 ($n$ 각형)</td><td>직사각형 $n$ 개</td><td>$n+2$</td><td>$3n$</td><td>$2n$</td></tr>
<tr><td>$n$ 각뿔</td><td>$1$ 개 ($n$ 각형)</td><td>삼각형 $n$ 개</td><td>$n+1$</td><td>$2n$</td><td>$n+1$</td></tr>
<tr><td>$n$ 각뿔대</td><td>$2$ 개 ($n$ 각형)</td><td>사다리꼴 $n$ 개</td><td>$n+2$</td><td>$3n$</td><td>$2n$</td></tr>
</table>
</div>
<p>외울 필요 없이 만드는 방법만 기억하면 돼요.</p>
<ul>
<li><strong>면</strong> = 밑면 + 옆면 ($n$ 개). 기둥·뿔대는 밑면이 $2$ 개, 뿔은 $1$ 개.</li>
<li><strong>모서리</strong> = (위 밑면의 변 $n$) + (아래 밑면의 변 $n$) + (옆으로 세운 모서리 $n$) $=3n$. 뿔은 밑면의 변 $n$ + 꼭대기로 올라가는 모서리 $n$ $=2n$.</li>
<li><strong>꼭짓점</strong> = 기둥·뿔대는 위·아래 $n$ 개씩 $=2n$, 뿔은 밑면 $n$ 개 + 꼭대기 $1$ 개 $=n+1$.</li>
</ul>

<div class="def"><strong class="label">정다면체</strong>
<p><strong>정다면체</strong>는 ① 모든 면이 합동인 <strong>정다각형</strong>이고 ② 각 꼭짓점에 모인 면의 개수가 <strong>모두 같은</strong> 다면체예요. 이 조건을 만족하는 정다면체는 놀랍게도 <strong>단 $5$ 가지</strong>뿐이에요.</p>
<table>
<tr><th>이름</th><th>면의 모양</th><th>한 꼭짓점에 모인 면</th><th>면</th><th>모서리</th><th>꼭짓점</th></tr>
<tr><td>정사면체</td><td>정삼각형</td><td>$3$ 개</td><td>$4$</td><td>$6$</td><td>$4$</td></tr>
<tr><td>정육면체</td><td>정사각형</td><td>$3$ 개</td><td>$6$</td><td>$12$</td><td>$8$</td></tr>
<tr><td>정팔면체</td><td>정삼각형</td><td>$4$ 개</td><td>$8$</td><td>$12$</td><td>$6$</td></tr>
<tr><td>정십이면체</td><td>정오각형</td><td>$3$ 개</td><td>$12$</td><td>$30$</td><td>$20$</td></tr>
<tr><td>정이십면체</td><td>정삼각형</td><td>$5$ 개</td><td>$20$</td><td>$30$</td><td>$12$</td></tr>
</table>
</div>

<div class="why"><strong class="label">왜 정다면체는 5가지뿐일까?</strong>
<p>입체의 한 꼭짓점에는 <strong>면이 $3$ 개 이상</strong> 모여야 하고, 그 면들의 각의 합은 <strong>$360^\circ$ 보다 작아야</strong> 해요. ($360^\circ$ 이면 납작한 평면이 되어 버려요.)</p>
<ul>
<li>정삼각형(한 각 $60^\circ$): $3$ 개 $=180^\circ$, $4$ 개 $=240^\circ$, $5$ 개 $=300^\circ$ 는 가능! $6$ 개는 $360^\circ$ 라서 불가능 → 정사면체, 정팔면체, 정이십면체</li>
<li>정사각형(한 각 $90^\circ$): $3$ 개 $=270^\circ$ 가능, $4$ 개는 $360^\circ$ 불가 → 정육면체</li>
<li>정오각형(한 각 $108^\circ$): $3$ 개 $=324^\circ$ 가능, $4$ 개는 $432^\circ$ 불가 → 정십이면체</li>
<li>정육각형(한 각 $120^\circ$): $3$ 개만 모여도 $360^\circ$ → 불가능</li>
</ul>
<p>그래서 모두 합쳐 $3+1+1=5$ 가지가 돼요.</p>
</div>

<div class="def"><strong class="label">오일러의 공식</strong>
<p>구멍이 뚫리지 않은 다면체에서는 <strong>(꼭짓점의 수) $-$ (모서리의 수) $+$ (면의 수) $=2$</strong> 가 항상 성립해요.</p>
<div class="formula">
$$v-e+f=2$$
</div>
<p>삼각기둥: $6-9+5=2$ ✓ &nbsp;/&nbsp; 정육면체: $8-12+6=2$ ✓ &nbsp;/&nbsp; 사각뿔: $5-8+5=2$ ✓. 세 개만 알면 나머지 하나를 구할 수 있어요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (각기둥의 면·모서리·꼭짓점)</strong>
<p class="exq">육각기둥의 면, 모서리, 꼭짓점의 개수를 구하시오.</p>
<div class="exa">
<p>밑면이 육각형이므로 $n=6$ 이에요.</p>
<p>면: 밑면 $2$ 개 + 옆면 $6$ 개 $=6+2=8$ (개)</p>
<p>모서리: $3\times6=18$ (개) &nbsp;(위 $6$ + 아래 $6$ + 옆 $6$)</p>
<p>꼭짓점: $2\times6=12$ (개)</p>
<p>(검사: $12-18+8=2$ ✓)</p>
<p><strong>답: 면 $8$ 개, 모서리 $18$ 개, 꼭짓점 $12$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (면의 수로 거꾸로 이름 찾기)</strong>
<p class="exq">면이 $9$ 개인 각뿔의 이름과 모서리의 개수를 구하시오.</p>
<div class="exa">
<p>$n$ 각뿔의 면의 수는 $n+1$ 이므로 $n+1=9$, $n=8$.</p>
<p>밑면이 팔각형이므로 <strong>팔각뿔</strong>이에요.</p>
<p>모서리는 $2\times8=16$ (개)</p>
<p><strong>답: 팔각뿔, $16$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (각뿔대와 오일러의 공식)</strong>
<p class="exq">오각뿔대의 면, 모서리, 꼭짓점의 개수를 구하고 오일러의 공식이 성립하는지 확인하시오.</p>
<div class="exa">
<p>$n=5$: 면 $=5+2=7$, 모서리 $=3\times5=15$, 꼭짓점 $=2\times5=10$</p>
<p>$v-e+f=10-15+7=2$ ✓ 성립해요.</p>
<p><strong>답: 면 $7$ 개, 모서리 $15$ 개, 꼭짓점 $10$ 개, 오일러의 공식 성립</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (오일러의 공식으로 모서리 구하기)</strong>
<p class="exq">어떤 다면체의 면이 $12$ 개, 꼭짓점이 $20$ 개일 때 모서리의 개수를 구하시오.</p>
<div class="exa">
<p>오일러의 공식 $v-e+f=2$ 에 대입하면 $20-e+12=2$.</p>
<p>$e=20+12-2=30$ (개)</p>
<p>(참고: 면이 $12$ 개이고 꼭짓점이 $20$ 개인 정다면체는 정십이면체이고 모서리는 $30$ 개예요.)</p>
<p><strong>답: $30$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (합이 주어진 경우)</strong>
<p class="exq">면의 수, 모서리의 수, 꼭짓점의 수를 모두 더한 값이 $38$ 인 각기둥은 몇 각기둥인가?</p>
<div class="exa">
<p>$n$ 각기둥: 면 $n+2$, 모서리 $3n$, 꼭짓점 $2n$ 이므로 합은 $(n+2)+3n+2n=6n+2$.</p>
<p>$6n+2=38$ 에서 $6n=36$, $n=6$.</p>
<p>(각뿔이라면 합이 $(n+1)+2n+(n+1)=4n+2$ 가 돼요.)</p>
<p><strong>답: 육각기둥</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (두 다면체 연결하기)</strong>
<p class="exq">삼각기둥의 면의 개수와 같은 꼭짓점의 개수를 갖는 각뿔의 모서리의 개수와, 삼각기둥의 모서리의 개수의 합을 구하시오.</p>
<div class="exa">
<p>삼각기둥의 면은 $3+2=5$ 개, 모서리는 $3\times3=9$ 개.</p>
<p>$m$ 각뿔의 꼭짓점은 $m+1$ 개이므로 $m+1=5$, $m=4$ (사각뿔). 사각뿔의 모서리는 $2\times4=8$ 개.</p>
<p>$8+9=17$ (개)</p>
<p><strong>답: $17$ 개</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>각뿔의 면의 수를 $n+2$ 로 세는 실수. 뿔은 밑면이 <strong>하나</strong>라서 $n+1$ 이에요.</li>
<li>각뿔의 꼭짓점을 $n$ 개로만 세는 실수. 꼭대기 점 $1$ 개를 더해서 $n+1$.</li>
<li>"삼각뿔대의 옆면은 삼각형"이라고 착각하기. 뿔대의 옆면은 <strong>사다리꼴</strong>이에요.</li>
<li>정다면체의 조건 하나만 보고 판단하기. "면이 모두 정삼각형"이어도 한 꼭짓점에 모인 면의 수가 다르면 정다면체가 아니에요. (정삼각형인 정다면체는 $3, 4, 5$ 개씩 모이는 세 종류!)</li>
<li>$v-e+f=2$ 에서 부호를 틀리는 실수. <strong>꼭짓점 $-$ 모서리 $+$ 면</strong> (모서리만 빼기).</li>
</ul>
</div>`,
        tip: r`
<p><strong>정다면체 표는 규칙으로 외워요.</strong></p>
<ul>
<li>면이 $4, 6, 8, 12, 20$ → 사면체, 육면체, 팔면체, 십이면체, 이십면체.</li>
<li>모서리는 $6,\ 12,\ 12,\ 30,\ 30$. 정육면체↔정팔면체, 정십이면체↔정이십면체는 <strong>모서리 수가 같고 면과 꼭짓점의 수가 서로 바뀌어</strong> 있어요. (정육면체: 면 $6$, 꼭짓점 $8$ / 정팔면체: 면 $8$, 꼭짓점 $6$)</li>
<li>정사면체는 혼자 면 $4$, 꼭짓점 $4$ (자기 자신과 짝).</li>
</ul>
<p><strong>세어 볼 땐 밑면부터!</strong> "밑면이 몇 각형인가?"를 먼저 결정하면 $n$ 만 나오고, 표의 $n+2,\ 3n,\ 2n$ (기둥·뿔대)과 $n+1,\ 2n,\ n+1$ (뿔)으로 바로 끝나요.</p>
<p><strong>검산은 오일러로</strong>: 구한 세 개수를 $v-e+f$ 에 넣어서 $2$ 가 되는지 보면 틀린 계산을 바로 잡아낼 수 있어요.</p>`
      },

      /* ───────── 1. 회전체 ───────── */
      {
        title: '회전체',
        body: r`
<p class="lead-line">평면도형을 한 직선(축)을 중심으로 빙글 돌리면 입체가 만들어져요. 도자기를 물레로 빚는 모양을 떠올리면 쉬워요!</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>회전체</strong>: 평면도형을 한 직선을 축으로 $1$ 회전(한 바퀴)시켜 만든 입체도형.</li>
<li><strong>회전축</strong>: 도는 기준이 되는 직선.</li>
<li><strong>모선</strong>: 회전체의 옆면(곡면)을 만드는 선분. 원뿔의 <strong>모선</strong>은 꼭짓점에서 밑면 둘레의 한 점까지의 선분이에요.</li>
</ul>
</div>

<div class="formula">
<table>
<tr><th>돌리는 평면도형</th><th>축</th><th>만들어지는 회전체</th></tr>
<tr><td>직사각형</td><td>한 변</td><td><strong>원기둥</strong></td></tr>
<tr><td>직각삼각형</td><td>직각을 낀 한 변</td><td><strong>원뿔</strong></td></tr>
<tr><td>직각사다리꼴</td><td>밑변에 수직인 변</td><td><strong>원뿔대</strong></td></tr>
<tr><td>반원</td><td>지름</td><td><strong>구</strong></td></tr>
<tr><td>원</td><td>지름</td><td><strong>구</strong></td></tr>
</table>
</div>

<svg viewBox="0 0 280 150" width="300" role="img" aria-label="직사각형을 한 변을 축으로 회전하면 원기둥이 된다" style="display:block;margin:10px auto;color:inherit">
<rect x="30" y="30" width="30" height="80" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="20" x2="30" y2="120" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/>
<text x="30" y="135" font-size="12" text-anchor="middle" fill="currentColor">축</text>
<text x="105" y="75" font-size="22" text-anchor="middle" fill="currentColor">→</text>
<ellipse cx="190" cy="35" rx="40" ry="12" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M150,35 L150,110 A40,12 0 0 0 230,110 L230,35" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M150,110 A40,12 0 0 1 230,110" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="190" y1="25" x2="190" y2="122" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 3"/>
<text x="190" y="142" font-size="12" text-anchor="middle" fill="currentColor">원기둥</text>
</svg>

<div class="def"><strong class="label">회전체를 잘랐을 때의 단면</strong>
<ul>
<li><strong>회전축에 수직인 평면</strong>으로 자르면 단면은 항상 <strong>원</strong>이에요. (자르는 위치에 따라 크기만 달라져요.) 원기둥은 어디를 잘라도 같은 크기의 원!</li>
<li><strong>회전축을 포함하는 평면</strong>으로 자르면 단면은 회전축을 기준으로 <strong>선대칭도형</strong>이 돼요.</li>
</ul>
<table>
<tr><th>회전체</th><th>축에 수직으로 자른 단면</th><th>축을 포함하여 자른 단면</th></tr>
<tr><td>원기둥</td><td>원 (크기 모두 같음)</td><td>직사각형</td></tr>
<tr><td>원뿔</td><td>원 (꼭짓점에서 멀수록 큼)</td><td>이등변삼각형</td></tr>
<tr><td>원뿔대</td><td>원 (크기가 달라짐)</td><td>(등변)사다리꼴</td></tr>
<tr><td>구</td><td>원</td><td>원 (가장 큰 원)</td></tr>
</table>
</div>

<div class="def"><strong class="label">구의 단면</strong>
<p>구는 <strong>어떤 평면으로 잘라도 단면이 원</strong>이에요. 구의 중심을 지나게 자르면 단면이 가장 크고(반지름이 구의 반지름과 같아요), 중심에서 멀어질수록 작아져요.</p>
<p>구의 반지름이 $R$, 자르는 평면이 중심에서 $d$ 만큼 떨어져 있으면, 직각삼각형(피타고라스 정리)으로 단면인 원의 반지름은</p>
<div class="formula">
$$\text{단면의 반지름}=\sqrt{R^2-d^2}$$
</div>
</div>

<div class="why"><strong class="label">왜 $\sqrt{R^2-d^2}$ 일까?</strong>
<p>구의 중심 $O$, 단면의 중심 $H$, 단면 원 위의 한 점 $P$ 를 이으면 $OH\perp HP$ 인 직각삼각형이 생겨요. 빗변 $OP$ 는 구의 반지름 $R$, 한 변 $OH=d$ 이므로 $HP^2=R^2-d^2$ 이에요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (회전체의 이름)</strong>
<p class="exq">다음 평면도형을 직선 $l$ 을 축으로 $1$ 회전시킬 때 생기는 입체도형의 이름을 쓰시오. (1) 직각삼각형, 직각을 낀 한 변이 축 (2) 반원, 지름이 축 (3) 직각사다리꼴, 수직인 변이 축</p>
<div class="exa">
<p>(1) 빗변이 모선이 되는 뾰족한 모양 → 원뿔</p>
<p>(2) 반원이 돌며 공 모양 → 구</p>
<p>(3) 윗부분이 잘린 원뿔 → 원뿔대</p>
<p><strong>답: (1) 원뿔 (2) 구 (3) 원뿔대</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (원기둥의 단면)</strong>
<p class="exq">밑면의 반지름이 $5\text{ cm}$, 높이가 $8\text{ cm}$ 인 원기둥을 (1) 회전축을 포함하는 평면으로 자를 때, (2) 회전축에 수직인 평면으로 자를 때 생기는 단면의 넓이를 각각 구하시오.</p>
<div class="exa">
<p>(1) 단면은 가로 $2\times5=10$, 세로 $8$ 인 직사각형이에요. 넓이 $=10\times8=80\ (\text{cm}^2)$</p>
<p>(2) 단면은 밑면과 합동인 원이에요. 넓이 $=\pi\times5^2=25\pi\ (\text{cm}^2)$</p>
<p><strong>답: (1) $80\text{ cm}^2$ (2) $25\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (원뿔의 단면)</strong>
<p class="exq">밑변의 길이가 $10\text{ cm}$, 높이가 $6\text{ cm}$ 인 이등변삼각형의 높이를 축으로 $1$ 회전시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이를 구하시오.</p>
<div class="exa">
<p>이등변삼각형의 높이를 축으로 돌리면 <strong>원뿔</strong>이 되고, 회전축을 포함한 단면은 처음의 이등변삼각형과 같아요.</p>
<p>넓이 $=\dfrac12\times10\times6=30\ (\text{cm}^2)$</p>
<p><strong>답: $30\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (구의 단면)</strong>
<p class="exq">반지름이 $13\text{ cm}$ 인 구를 중심에서 $5\text{ cm}$ 떨어진 평면으로 자를 때 생기는 단면의 넓이와 둘레의 길이를 구하시오.</p>
<div class="exa">
<p>단면인 원의 반지름 $=\sqrt{13^2-5^2}=\sqrt{144}=12\ (\text{cm})$ &nbsp;($5,12,13$ 직각삼각형!)</p>
<p>넓이 $=\pi\times12^2=144\pi$, 둘레 $=2\pi\times12=24\pi$</p>
<p><strong>답: 넓이 $144\pi\text{ cm}^2$, 둘레 $24\pi\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (축을 바꾸면?)</strong>
<p class="exq">가로 $3\text{ cm}$, 세로 $5\text{ cm}$ 인 직사각형을 (가) 가로를 축으로, (나) 세로를 축으로 $1$ 회전시킨 두 회전체의 부피의 차를 구하시오. (원기둥의 부피 $V=\pi r^2h$)</p>
<div class="exa">
<p>(가) 가로($3$)가 축이면 높이 $3$, 반지름은 세로 $5$: $V=\pi\times5^2\times3=75\pi$</p>
<p>(나) 세로($5$)가 축이면 높이 $5$, 반지름은 가로 $3$: $V=\pi\times3^2\times5=45\pi$</p>
<p>차 $=75\pi-45\pi=30\pi$</p>
<p><strong>답: $30\pi\text{ cm}^3$</strong> (축이 짧은 쪽이 반지름이 커져서 더 뚱뚱한 원기둥이 돼요.)</p>
</div></div>

<div class="ex"><strong class="label">예시 6 (직각삼각형을 두 가지로 돌리기)</strong>
<p class="exq">직각을 낀 두 변의 길이가 $3\text{ cm}$, $4\text{ cm}$ 인 직각삼각형을 각각의 변을 축으로 $1$ 회전시킬 때 생기는 두 원뿔의 부피의 차를 구하시오. (원뿔의 부피 $V=\dfrac13\pi r^2h$)</p>
<div class="exa">
<p>길이 $3$ 인 변이 축: 반지름 $4$, 높이 $3$ → $V=\dfrac13\pi\times4^2\times3=16\pi$</p>
<p>길이 $4$ 인 변이 축: 반지름 $3$, 높이 $4$ → $V=\dfrac13\pi\times3^2\times4=12\pi$</p>
<p>차 $=16\pi-12\pi=4\pi$</p>
<p><strong>답: $4\pi\text{ cm}^3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (반원을 돌리면)</strong>
<p class="exq">반지름이 $3\text{ cm}$ 인 반원을 지름을 축으로 $1$ 회전시킨 회전체의 부피와, 이 회전체를 회전축에 수직으로 자른 가장 큰 단면의 넓이의 합을 구하시오. (구의 부피 $V=\dfrac43\pi r^3$)</p>
<div class="exa">
<p>회전체는 반지름이 $3$ 인 구예요. 부피 $=\dfrac43\pi\times3^3=36\pi$</p>
<p>가장 큰 단면은 중심을 지나는 단면으로 반지름 $3$ 인 원이므로 넓이 $=\pi\times3^2=9\pi$</p>
<p>합 $=36\pi+9\pi=45\pi$</p>
<p><strong>답: 부피 $36\pi\text{ cm}^3$, 단면의 넓이 $9\pi\text{ cm}^2$ → 값의 합 $45\pi$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"회전체의 단면은 모두 원"이라고 일반화하기. <strong>축에 수직</strong>일 때만 원이고, 축을 포함하면 직사각형·삼각형·사다리꼴이에요.</li>
<li>원뿔을 축을 포함해 자른 단면을 <strong>정삼각형</strong>이라고 쓰기. 정삼각형이 아니라 <strong>이등변삼각형</strong>이에요. (모선의 길이와 밑면의 지름이 같을 때만 정삼각형)</li>
<li>직사각형을 가로로 돌릴지 세로로 돌릴지 헷갈려 반지름과 높이를 서로 바꿔 쓰기. <strong>축으로 쓴 변이 높이</strong>, 나머지 변이 반지름이에요.</li>
<li>구의 단면에서 반지름을 $R-d$ 로 계산하기. 꼭 피타고라스 정리 $\sqrt{R^2-d^2}$ 를 써요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"축에 수직 → 원, 축을 포함 → 선대칭"</strong> 이 두 문장이면 단면 문제는 끝이에요. 그림이 없으면 머릿속에서 원기둥을 눕혀서 세로로 반 가르는 장면을 떠올려 보세요 (직사각형).</p>
<p><strong>구의 단면 자주 나오는 숫자</strong>: $(R,d,\text{단면 반지름})$ 이 $(5,3,4),\ (13,5,12),\ (10,6,8),\ (15,9,12),\ (17,8,15),\ (25,7,24)$ 처럼 피타고라스 수로 떨어져요. 이 조합을 알면 루트 계산을 안 해도 돼요.</p>
<p><strong>부피를 비교할 땐 $\pi$ 는 그대로 두기</strong>: $75\pi$ 와 $45\pi$ 의 차는 $\pi$ 를 곱하지 않고 $30\pi$ 로 쓰면 계산 실수가 줄어요.</p>`
      },

      /* ───────── 2. 입체도형의 겉넓이와 부피 ───────── */
      {
        title: '입체도형의 겉넓이와 부피',
        body: r`
<p class="lead-line">겉넓이는 "껍질을 펼친 넓이", 부피는 "안을 채우는 양"이에요. 기둥은 (밑넓이)$\times$(높이), 뿔은 그것의 $\frac13$, 구는 $\frac43\pi r^3$ — 세 가지 흐름만 잡으면 돼요.</p>

<div class="def"><strong class="label">겉넓이와 부피란?</strong>
<ul>
<li><strong>겉넓이</strong>: 입체도형의 겉면 전체의 넓이 $=$ (밑넓이)$\times$(밑면의 수) $+$ (옆넓이). 전개도(펼친 그림)의 넓이와 같아요.</li>
<li><strong>부피</strong>: 입체도형이 차지하는 공간의 크기. 단위는 $\text{cm}^3$ 같은 세제곱 단위예요.</li>
</ul>
</div>

<div class="formula">
$$\text{기둥: }V=Sh,\qquad \text{겉넓이}=2S+(\text{밑면의 둘레})\times h$$
$$\text{뿔: }V=\dfrac13Sh,\qquad \text{겉넓이}=S+(\text{옆넓이})$$
$$\text{구: }V=\dfrac43\pi r^3,\qquad \text{겉넓이}=4\pi r^2$$
</div>
<p>($S$ 는 밑넓이, $h$ 는 높이)</p>

<div class="def"><strong class="label">기둥</strong>
<ul>
<li><strong>직육면체</strong> (가로 $a$, 세로 $b$, 높이 $c$): $V=abc$, 겉넓이 $=2(ab+bc+ca)$</li>
<li><strong>정육면체</strong> (한 모서리 $a$): $V=a^3$, 겉넓이 $=6a^2$</li>
<li><strong>원기둥</strong> (반지름 $r$, 높이 $h$): $V=\pi r^2h$, 겉넓이 $=2\pi r^2+2\pi rh$ &nbsp;(옆면을 펼치면 가로 $2\pi r$, 세로 $h$ 인 직사각형)</li>
</ul>
</div>

<div class="def"><strong class="label">뿔</strong>
<ul>
<li><strong>각뿔</strong>: $V=\dfrac13\times(\text{밑넓이})\times(\text{높이})$, 겉넓이 $=$ (밑넓이) $+$ (옆면 삼각형 넓이의 합)</li>
<li><strong>원뿔</strong> (반지름 $r$, 높이 $h$, 모선 $l$): $V=\dfrac13\pi r^2h$, 겉넓이 $=\pi r^2+\pi rl$ &nbsp;(옆넓이 $=\pi rl$)</li>
<li>원뿔은 $r,\ h,\ l$ 사이에 피타고라스 정리 $l^2=r^2+h^2$ 가 성립해요.</li>
</ul>
</div>

<div class="why"><strong class="label">왜 뿔은 $\frac13$ 일까?</strong>
<p>밑면과 높이가 같은 기둥 모양 그릇과 뿔 모양 그릇이 있을 때, 뿔 그릇에 물을 가득 채워 기둥 그릇에 옮겨 부으면 <strong>딱 $3$ 번</strong> 부어야 기둥이 가득 차요. 그래서 뿔의 부피는 기둥의 $\dfrac13$ 이에요.</p>
</div>

<div class="def"><strong class="label">원뿔의 전개도</strong>
<p>원뿔을 펼치면 <strong>밑면(원)</strong>과 <strong>옆면(부채꼴)</strong>이 나와요. 부채꼴의 반지름은 모선의 길이 $l$ 이고, 부채꼴의 호의 길이는 밑면인 원의 둘레 $2\pi r$ 와 같아요. 부채꼴의 중심각을 $x^\circ$ 라 하면</p>
<div class="formula">
$$2\pi l\times\dfrac{x}{360}=2\pi r\quad\Longrightarrow\quad x=360\times\dfrac{r}{l}$$
</div>
<p>부채꼴의 넓이는 $\dfrac12\times l\times(\text{호의 길이})=\dfrac12\times l\times2\pi r=\pi rl$ 로 옆넓이 공식이 나와요.</p>
</div>

<div class="def"><strong class="label">구와 반구</strong>
<ul>
<li>구: $V=\dfrac43\pi r^3$, 겉넓이 $S=4\pi r^2$ (구의 겉넓이는 가장 큰 단면인 원의 넓이의 $4$ 배!)</li>
<li>반구: $V=\dfrac23\pi r^3$, 겉넓이 $=$ (곡면) $2\pi r^2$ $+$ (평평한 단면) $\pi r^2$ $=3\pi r^2$</li>
</ul>
</div>

<div class="def"><strong class="label">원뿔대</strong>
<p>원뿔대의 부피는 <strong>(큰 원뿔) $-$ (작은 원뿔)</strong> 로 구해요. 잘라 낸 작은 원뿔은 큰 원뿔과 모양이 같은(닮은) 원뿔이라, 반지름과 높이의 비를 이용하면 돼요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (직육면체)</strong>
<p class="exq">가로 $3\text{ cm}$, 세로 $4\text{ cm}$, 높이 $5\text{ cm}$ 인 직육면체의 부피와 겉넓이를 구하시오.</p>
<div class="exa">
<p>부피 $=3\times4\times5=60$</p>
<p>겉넓이 $=2(3\times4+4\times5+5\times3)=2(12+20+15)=2\times47=94$</p>
<p><strong>답: 부피 $60\text{ cm}^3$, 겉넓이 $94\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (원기둥)</strong>
<p class="exq">밑면의 반지름이 $3\text{ cm}$, 높이가 $5\text{ cm}$ 인 원기둥의 부피와 겉넓이를 구하시오.</p>
<div class="exa">
<p>부피 $=\pi\times3^2\times5=45\pi$</p>
<p>밑넓이 $2$ 개 $=2\times\pi\times3^2=18\pi$, 옆넓이 $=2\pi\times3\times5=30\pi$</p>
<p>겉넓이 $=18\pi+30\pi=48\pi$</p>
<p><strong>답: 부피 $45\pi\text{ cm}^3$, 겉넓이 $48\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (사각뿔의 부피)</strong>
<p class="exq">밑면이 한 변의 길이가 $6\text{ cm}$ 인 정사각형이고 높이가 $9\text{ cm}$ 인 사각뿔의 부피를 구하시오.</p>
<div class="exa">
<p>밑넓이 $=6\times6=36$</p>
<p>$V=\dfrac13\times36\times9=108$</p>
<p><strong>답: $108\text{ cm}^3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (원뿔의 부피와 겉넓이)</strong>
<p class="exq">밑면의 반지름이 $3\text{ cm}$, 모선의 길이가 $5\text{ cm}$ 인 원뿔의 부피와 겉넓이를 구하시오.</p>
<div class="exa">
<p>높이는 피타고라스 정리로: $h=\sqrt{5^2-3^2}=\sqrt{16}=4$</p>
<p>부피 $V=\dfrac13\pi\times3^2\times4=12\pi$</p>
<p>밑넓이 $=\pi\times3^2=9\pi$, 옆넓이 $=\pi\times3\times5=15\pi$ → 겉넓이 $=24\pi$</p>
<p><strong>답: 부피 $12\pi\text{ cm}^3$, 겉넓이 $24\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (원뿔의 전개도)</strong>
<p class="exq">밑면의 반지름이 $4\text{ cm}$, 모선의 길이가 $10\text{ cm}$ 인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기를 구하시오.</p>
<div class="exa">
<p>부채꼴의 호의 길이 $=$ 밑면의 둘레 $=2\pi\times4=8\pi$</p>
<p>중심각을 $x^\circ$ 라 하면 $2\pi\times10\times\dfrac{x}{360}=8\pi$ → $x=\dfrac{8\times360}{20}=144$</p>
<p>(공식으로: $x=360\times\dfrac{4}{10}=144$)</p>
<p><strong>답: $144^\circ$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (구와 반구)</strong>
<p class="exq">반지름이 $6\text{ cm}$ 인 구의 부피와 겉넓이, 그리고 같은 반지름의 반구의 부피와 겉넓이를 구하시오.</p>
<div class="exa">
<p>구의 부피 $=\dfrac43\pi\times6^3=\dfrac43\pi\times216=288\pi$</p>
<p>구의 겉넓이 $=4\pi\times6^2=144\pi$</p>
<p>반구의 부피 $=288\pi\div2=144\pi$</p>
<p>반구의 겉넓이 $=$ 곡면 $\dfrac12\times144\pi=72\pi$ $+$ 단면 $\pi\times6^2=36\pi$ $=108\pi$ &nbsp;($=3\pi r^2=3\pi\times36$ ✓)</p>
<p><strong>답: 구 $288\pi\text{ cm}^3,\ 144\pi\text{ cm}^2$ / 반구 $144\pi\text{ cm}^3,\ 108\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (원뿔대의 부피)</strong>
<p class="exq">밑면의 반지름이 $6\text{ cm}$, 높이가 $12\text{ cm}$ 인 큰 원뿔에서, 꼭짓점에서 $6\text{ cm}$ 높이를 이루는 윗부분(반지름 $3\text{ cm}$, 높이 $6\text{ cm}$ 인 작은 원뿔)을 잘라 낸 원뿔대의 부피를 구하시오.</p>
<div class="exa">
<p>큰 원뿔 $=\dfrac13\pi\times6^2\times12=144\pi$</p>
<p>작은 원뿔 $=\dfrac13\pi\times3^2\times6=18\pi$</p>
<p>원뿔대 $=144\pi-18\pi=126\pi$</p>
<p><strong>답: $126\pi\text{ cm}^3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (물에 구슬을 넣으면)</strong>
<p class="exq">밑면의 반지름이 $6\text{ cm}$ 인 원기둥 모양의 그릇에 물이 $10\text{ cm}$ 높이로 들어 있다. 반지름이 $3\text{ cm}$ 인 쇠구슬을 완전히 잠기도록 넣으면 물의 높이는 몇 $\text{cm}$ 가 되는가?</p>
<div class="exa">
<p>구슬의 부피 $=\dfrac43\pi\times3^3=36\pi$. 이만큼 물의 부피가 늘어나요.</p>
<p>올라간 높이를 $x$ 라 하면 $\pi\times6^2\times x=36\pi$ → $x=1$</p>
<p>물의 높이 $=10+1=11$</p>
<p><strong>답: $11\text{ cm}$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 9 (구가 원기둥에 꼭 맞을 때)</strong>
<p class="exq">반지름이 $3\text{ cm}$ 인 구가 원기둥 안에 꼭 맞게 들어 있다. 원기둥의 부피에서 구의 부피를 뺀 값을 구하시오.</p>
<div class="exa">
<p>원기둥은 반지름 $3$, 높이 $6$ (구의 지름). 부피 $=\pi\times3^2\times6=54\pi$</p>
<p>구의 부피 $=\dfrac43\pi\times27=36\pi$</p>
<p>차 $=54\pi-36\pi=18\pi$</p>
<p><strong>답: $18\pi\text{ cm}^3$</strong> (구 : 원기둥 $=36\pi:54\pi=2:3$)</p>
</div></div>

<div class="ex"><strong class="label">예시 10 (부피로 거꾸로)</strong>
<p class="exq">부피가 $27\text{ cm}^3$ 인 정육면체의 겉넓이를 구하시오.</p>
<div class="exa">
<p>한 모서리를 $x$ 라 하면 $x^3=27$ → $x=3$.</p>
<p>겉넓이 $=6\times3^2=54$</p>
<p><strong>답: $54\text{ cm}^2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>뿔의 부피에서 $\dfrac13$ 을 빠뜨리기. 뿔은 반드시 $\dfrac13$!</li>
<li>원뿔의 높이 $h$ 와 모선 $l$ 을 헷갈리기. 부피는 <strong>높이</strong>, 옆넓이는 <strong>모선</strong>을 써요. 모선만 주어지면 $h=\sqrt{l^2-r^2}$ 로 먼저 구해요.</li>
<li>원기둥 겉넓이에서 밑넓이를 $1$ 개만 세기. 밑면은 위·아래 <strong>$2$ 개</strong>예요.</li>
<li>반구의 겉넓이를 $2\pi r^2$ 로만 쓰기. 평평한 단면 $\pi r^2$ 까지 더해서 $3\pi r^2$.</li>
<li>지름이 주어졌는데 그대로 $r$ 에 넣기. 반지름 $=$ 지름 $\div2$.</li>
<li>구슬을 넣을 때 "구슬의 부피 $=$ 늘어난 물의 부피"를 잊고 구슬이 차지하는 높이를 그대로 더하기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>$\pi$ 는 숫자 뒤에 그대로 붙여 두세요.</strong> $\pi\times3^2\times5=45\pi$ 처럼 $\pi$ 는 마지막에 쓰면 되고, 곱셈·덧셈은 숫자끼리만 계산해요.</p>
<p><strong>원뿔 : 구 : 원기둥 $=1:2:3$.</strong> 반지름 $r$ 이고 높이가 $2r$ (구의 지름과 같음)일 때 원뿔 $\dfrac23\pi r^3$, 구 $\dfrac43\pi r^3$, 원기둥 $2\pi r^3$. 분모를 $3$ 으로 맞추면 $2:4:6=1:2:3$ 이에요.</p>
<p><strong>원뿔의 $(r,h,l)$ 은 피타고라스 수로 자주 나와요</strong>: $(3,4,5),\ (6,8,10),\ (5,12,13),\ (8,15,17)$. $h$ 가 $3$ 의 배수이면 $\dfrac13$ 이 깔끔히 약분돼서 계산이 쉬워요.</p>
<p><strong>전개도 중심각 $x=360\times\dfrac{r}{l}$</strong> 하나만 기억하세요. 모선이 밑면 반지름의 $2$ 배이면 $x=180^\circ$ (반원), $3$ 배이면 $120^\circ$ 예요.</p>
<p><strong>구의 부피·겉넓이 헷갈리지 않기</strong>: 겉넓이는 넓이라서 $r$ 이 <strong>2번</strong>($4\pi r^2$), 부피는 공간이라서 $r$ 이 <strong>3번</strong>($\dfrac43\pi r^3$) 곱해져요. 지름이 주어지면 꼭 반으로 나눈 뒤 넣으세요.</p>`
      },

      /* ───────── 3. (추가) 부피와 겉넓이 활용 ───────── */
      {
        title: '입체도형의 활용 (합성 입체와 비교)',
        body: r`
<p class="lead-line">두 개 이상의 입체를 붙이거나 파낸 도형도 "기본 도형의 부피를 더하고 빼기"로 풀 수 있어요. 겉넓이는 "겉으로 드러난 면만" 세는 것이 핵심이에요.</p>

<div class="def"><strong class="label">합성 입체의 부피와 겉넓이</strong>
<ul>
<li><strong>부피</strong>: 붙인 것은 더하고, 파낸 것은 빼요.</li>
<li><strong>겉넓이</strong>: 붙인 곳(접착면)은 겉으로 드러나지 않으므로 <strong>세지 않아요</strong>. 겉으로 보이는 면만 모두 더해요.</li>
</ul>
</div>

<div class="ex"><strong class="label">예시 1 (반구 위에 원뿔)</strong>
<p class="exq">밑면의 반지름이 $3\text{ cm}$ 인 반구 위에, 밑면이 반구의 평평한 면과 꼭 맞는 원뿔(모선의 길이 $5\text{ cm}$)을 붙인 입체의 겉넓이를 구하시오.</p>
<div class="exa">
<p>원뿔의 밑면과 반구의 평평한 면은 붙어 있으므로 겉넓이에서 빠져요.</p>
<p>원뿔의 옆넓이 $=\pi\times3\times5=15\pi$</p>
<p>반구의 곡면 $=\dfrac12\times4\pi\times3^2=18\pi$</p>
<p>겉넓이 $=15\pi+18\pi=33\pi$</p>
<p><strong>답: $33\pi\text{ cm}^2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (원기둥에서 원기둥을 파내기)</strong>
<p class="exq">밑면의 반지름이 $4\text{ cm}$, 높이가 $10\text{ cm}$ 인 원기둥에서 가운데를 반지름 $2\text{ cm}$ 인 원기둥 모양으로 완전히 뚫어 파냈을 때 남은 입체의 부피를 구하시오.</p>
<div class="exa">
<p>큰 원기둥 $=\pi\times4^2\times10=160\pi$</p>
<p>뚫은 원기둥 $=\pi\times2^2\times10=40\pi$</p>
<p>남은 부피 $=160\pi-40\pi=120\pi$</p>
<p><strong>답: $120\pi\text{ cm}^3$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (정육면체를 쌓기)</strong>
<p class="exq">한 모서리의 길이가 $2\text{ cm}$ 인 정육면체 $3$ 개를 한 줄로 붙여서 만든 직육면체의 겉넓이를 구하시오.</p>
<div class="exa">
<p>만들어진 직육면체는 가로 $6$, 세로 $2$, 높이 $2$ 예요.</p>
<p>겉넓이 $=2(6\times2+2\times2+2\times6)=2(12+4+12)=56$</p>
<p>(검사: 따로 $6\times4\times3=72$ 에서 붙은 면 $4$ 개 $\times$ $4\ \text{cm}^2=16$ 을 빼면 $56$ ✓)</p>
<p><strong>답: $56\text{ cm}^2$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>합성 입체의 겉넓이를 구할 때 접착면을 빼지 않기.</li>
<li>구멍을 뚫은 입체의 겉넓이를 구할 때 구멍 안쪽 면(옆면)을 빠뜨리기. 구멍 안쪽도 겉면이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>합성 입체 풀이 3단계</strong>: ① 어떤 기본 입체들로 이루어졌는지 쪼개기 → ② 각 입체의 부피(또는 겉넓이)를 구하기 → ③ 붙은 면은 빼고(겉넓이), 파낸 것은 빼기(부피).</p>
<p>겉넓이는 접착면을 세다 헷갈리면, 위·앞·옆에서 본 모양을 각각 세어 <strong>(위+아래) $+$ (앞+뒤) $+$ (좌+우)</strong> 로 구하는 방법도 있어요.</p>`
      }
    ],
    examples: [
      {
        q: r`칠각기둥과 칠각뿔의 모서리의 개수의 차를 구하시오.`,
        a: r`<p>칠각기둥: $3\times7=21$ (개), 칠각뿔: $2\times7=14$ (개)</p><p>차 $=21-14=7$</p><p><strong>답: $7$ 개</strong></p>`
      },
      {
        q: r`면의 개수와 꼭짓점의 개수의 합이 $14$ 인 다면체의 모서리의 개수를 구하시오. (오일러의 공식이 성립한다.)`,
        a: r`<p>$v-e+f=2$ 에서 $e=v+f-2$ 이므로 $e=14-2=12$</p><p>(예: 정육면체는 면 $6$, 꼭짓점 $8$ 로 합이 $14$, 모서리 $12$ 개 ✓)</p><p><strong>답: $12$ 개</strong></p>`
      },
      {
        q: r`반지름이 $10\text{ cm}$ 인 구를 중심에서 $6\text{ cm}$ 떨어진 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,
        a: r`<p>단면의 반지름 $=\sqrt{10^2-6^2}=\sqrt{64}=8$</p><p>넓이 $=\pi\times8^2=64\pi$</p><p><strong>답: $64\pi\text{ cm}^2$</strong></p>`
      },
      {
        q: r`밑면의 반지름이 $4\text{ cm}$, 높이가 $9\text{ cm}$ 인 원뿔의 부피를 구하시오.`,
        a: r`<p>$V=\dfrac13\pi\times4^2\times9=\dfrac13\pi\times144=48\pi$</p><p><strong>답: $48\pi\text{ cm}^3$</strong></p>`
      },
      {
        q: r`지름의 길이가 $12\text{ cm}$ 인 구의 부피와 겉넓이를 구하시오.`,
        a: r`<p>반지름 $=12\div2=6$</p><p>부피 $=\dfrac43\pi\times6^3=288\pi$, 겉넓이 $=4\pi\times6^2=144\pi$</p><p><strong>답: 부피 $288\pi\text{ cm}^3$, 겉넓이 $144\pi\text{ cm}^2$</strong></p>`
      },
      {
        q: r`밑면의 반지름이 $9\text{ cm}$, 모선의 길이가 $15\text{ cm}$ 인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기와 원뿔의 겉넓이를 구하시오.`,
        a: r`<p>중심각 $=360^\circ\times\dfrac{9}{15}=216^\circ$</p><p>겉넓이 $=\pi\times9^2+\pi\times9\times15=81\pi+135\pi=216\pi$</p><p><strong>답: 중심각 $216^\circ$, 겉넓이 $216\pi\text{ cm}^2$</strong></p>`
      }
    ]
  });
})();

  

(function () {
  const r = String.raw;
  (window.__UNITS_M1 = window.__UNITS_M1 || []).push({
    id: 'statistics', no: 10, part: '통계', title: '통계',
    summary: '줄기와 잎 그림, 도수분포표, 히스토그램과 도수분포다각형, 상대도수, 대푯값',
    sections: [
      /* ───────── 0. 줄기와 잎 그림 ───────── */
      {
        title: '줄기와 잎 그림',
        body: r`
<p class="lead-line">줄기와 잎 그림은 자료를 "십의 자리(줄기)"와 "일의 자리(잎)"로 나누어 적은 그림이에요. 자료의 원래 값이 그대로 남아 있어서 가장 큰 값, 가장 작은 값, 평균까지 한눈에 구할 수 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>변량</strong>: 키, 점수, 몸무게처럼 조사한 자료의 값.</li>
<li><strong>줄기</strong>: 변량을 둘로 나눌 때 앞쪽 수(주로 십의 자리 이상).</li>
<li><strong>잎</strong>: 변량을 둘로 나눌 때 뒤쪽 수(주로 일의 자리).</li>
<li><strong>줄기와 잎 그림</strong>: 줄기는 세로선 왼쪽에 크기순으로, 잎은 오른쪽에 크기순으로 적은 그림.</li>
</ul>
</div>

<div class="def"><strong class="label">그리는 방법</strong>
<ol>
<li>변량을 줄기와 잎으로 나눠요. 예) $73\to$ 줄기 $7$, 잎 $3$</li>
<li>줄기를 작은 수부터 세로로 적고 세로선을 그어요. <strong>같은 줄기는 한 번만</strong> 써요.</li>
<li>각 줄기의 오른쪽에 잎을 작은 수부터 차례로 적어요. <strong>같은 잎은 중복해서 모두</strong> 써요.</li>
<li>"$5\,|\,2$ 는 $52$ 점"처럼 <strong>읽는 방법(범례)</strong>을 꼭 적어요.</li>
</ol>
</div>

<div class="formula">
<table>
<tr><th>줄기</th><th>잎</th></tr>
<tr><td>5</td><td>2 5 8</td></tr>
<tr><td>6</td><td>0 3 4 7 9</td></tr>
<tr><td>7</td><td>1 1 5 6 8 9</td></tr>
<tr><td>8</td><td>0 2 4 7</td></tr>
<tr><td>9</td><td>3 6</td></tr>
</table>
<p>($5\,|\,2$ 는 $52$ 점) — 학생 $20$ 명의 수학 수행평가 점수</p>
</div>

<div class="def"><strong class="label">그림에서 알 수 있는 것</strong>
<ul>
<li><strong>전체 자료의 수</strong> = 잎의 개수를 모두 센 값 ($3+5+6+4+2=20$)</li>
<li><strong>가장 큰 값 / 가장 작은 값</strong> = 맨 아래 줄기의 가장 오른쪽 잎 / 맨 위 줄기의 가장 왼쪽 잎 ($96$ / $52$)</li>
<li><strong>잎이 가장 많은 줄기</strong> = 자료가 가장 많이 몰려 있는 구간 (줄기 $7$, 잎 $6$ 개)</li>
<li><strong>어떤 값 이상(이하)인 자료의 수</strong> = 해당하는 잎을 세어요.</li>
<li><strong>$k$ 번째로 큰(작은) 값</strong> = 끝(처음)부터 $k$ 번째 잎을 읽어요.</li>
<li><strong>평균</strong> = (변량의 총합) $\div$ (자료의 수)</li>
</ul>
</div>

<div class="why"><strong class="label">왜 줄기와 잎 그림을 쓸까?</strong>
<p>도수분포표나 막대그래프는 구간으로 묶으면서 <strong>원래 값이 사라져요</strong>. 하지만 줄기와 잎 그림은 자료를 크기순으로 정리하면서도 <strong>모든 값을 그대로 보여 줘서</strong> 자료의 분포와 정확한 값을 동시에 알 수 있어요. 가로로 눕히면 막대그래프(히스토그램)처럼 보이기도 해요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (자료의 수, 최대·최소, 범위)</strong>
<p class="exq">위의 줄기와 잎 그림에서 전체 학생 수, 가장 높은 점수와 가장 낮은 점수, 그리고 두 점수의 차를 구하시오.</p>
<div class="exa">
<p>잎의 개수: $3+5+6+4+2=20$ (명)</p>
<p>가장 큰 값: 줄기 $9$ 의 마지막 잎 $6$ → $96$ 점 / 가장 작은 값: 줄기 $5$ 의 첫 잎 $2$ → $52$ 점</p>
<p>차 $=96-52=44$ (점)</p>
<p><strong>답: $20$ 명, 최고 $96$ 점, 최저 $52$ 점, 차 $44$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (잎이 가장 많은 줄기 · 줄기별 개수)</strong>
<p class="exq">잎이 가장 많은 줄기와, 줄기가 $8$ 인 자료의 개수를 구하시오.</p>
<div class="exa">
<p>줄기별 잎의 수: $5\to3,\ 6\to5,\ 7\to6,\ 8\to4,\ 9\to2$</p>
<p>가장 많은 줄기는 $7$, 줄기 $8$ 의 잎은 $0,2,4,7$ 로 $4$ 개예요.</p>
<p><strong>답: 줄기 $7$, $4$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (이상인 자료의 비율)</strong>
<p class="exq">$80$ 점 이상인 학생은 전체의 몇 $\%$ 인가?</p>
<div class="exa">
<p>$80$ 점 이상은 줄기 $8$ 의 $4$ 개 + 줄기 $9$ 의 $2$ 개 $=6$ (명)</p>
<p>$\dfrac{6}{20}\times100=30\ (\%)$</p>
<p><strong>답: $30\%$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (k번째 큰 값, 차)</strong>
<p class="exq">$2$ 번째로 높은 점수와 $2$ 번째로 낮은 점수의 차를 구하시오.</p>
<div class="exa">
<p>높은 점수부터: $96,\ 93,\ \cdots$ → $2$ 번째로 높은 점수는 $93$</p>
<p>낮은 점수부터: $52,\ 55,\ \cdots$ → $2$ 번째로 낮은 점수는 $55$</p>
<p>차 $=93-55=38$</p>
<p><strong>답: $38$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (평균)</strong>
<p class="exq">전체 학생의 평균 점수를 구하시오.</p>
<div class="exa">
<p>모든 변량의 합을 구해요. 줄기별로 먼저 더하면:</p>
<p>줄기 $5$: $52+55+58=165$</p>
<p>줄기 $6$: $60+63+64+67+69=323$</p>
<p>줄기 $7$: $71+71+75+76+78+79=450$</p>
<p>줄기 $8$: $80+82+84+87=333$</p>
<p>줄기 $9$: $93+96=189$</p>
<p>총합 $=165+323+450+333+189=1460$, 평균 $=1460\div20=73$ (점)</p>
<p><strong>답: $73$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (가려진 잎의 개수)</strong>
<p class="exq">학생 $20$ 명의 기록을 줄기와 잎 그림으로 나타냈는데 줄기 $7$ 의 잎이 가려졌다. 보이는 잎이 줄기 $5$ 에 $3$ 개, 줄기 $6$ 에 $5$ 개, 줄기 $8$ 에 $4$ 개, 줄기 $9$ 에 $2$ 개일 때 가려진 잎은 몇 개인가?</p>
<div class="exa">
<p>보이는 잎: $3+5+4+2=14$ (개)</p>
<p>가려진 잎 $=20-14=6$ (개)</p>
<p><strong>답: $6$ 개</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (모든 값이 같이 변할 때 평균)</strong>
<p class="exq">위 학생들이 재시험을 보아 모든 학생의 점수가 $5$ 점씩 올랐다면 새로운 평균은?</p>
<div class="exa">
<p>모든 변량에 $5$ 를 더하면 합이 $5\times20=100$ 늘어나고, 평균도 $\dfrac{100}{20}=5$ 만큼 올라요.</p>
<p>새 평균 $=73+5=78$ (점)</p>
<p><strong>답: $78$ 점</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>같은 값이 여러 개일 때 잎을 한 번만 쓰기. 두 학생이 $71$ 점이면 줄기 $7$ 에 잎 $1$ 을 <strong>두 번</strong> 써요.</li>
<li>범례(예: $5\,|\,2$ 는 $52$ 점)를 빼먹기. 줄기·잎이 어느 자리인지 알 수 없어요.</li>
<li>줄기를 연속해서 적지 않기. 자료가 없는 줄기도 빈칸으로 두고 줄기는 이어서 적어야 해요.</li>
<li>잎을 크기순으로 쓰지 않기. 순위(몇 번째로 큰 값) 문제가 틀려져요.</li>
<li>가려진 잎을 구할 때 "줄기의 수"를 개수로 착각하기. 개수는 <strong>잎의 수</strong>예요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>평균은 가평균으로 쉽게!</strong> 값들이 $70$ 근처에 모여 있으면 각 값에서 $70$ 을 빼서 더한 뒤 자료의 수로 나눠 평균에 더해요. 위 자료의 경우 $70$ 을 기준으로 한 차이의 합은 $1460-70\times20=60$, 평균은 $70+\dfrac{60}{20}=73$ 이에요.</p>
<p><strong>"이상 / 이하 / 초과 / 미만"</strong>: 이상·이하는 그 값을 <strong>포함</strong>, 초과·미만은 <strong>포함하지 않아요</strong>. 줄기와 잎 그림에서 개수를 셀 때 경계 값을 포함하는지 꼭 확인하세요.</p>
<p><strong>비율(%)은 분수로</strong>: (해당 개수) $\div$ (전체 개수) $\times100$. 자료의 수가 $20,\ 25,\ 40,\ 50$ 이면 $100$ 으로 나누어떨어져서 계산이 깔끔해져요.</p>`
      },

      /* ───────── 1. 도수분포표 ───────── */
      {
        title: '도수분포표',
        body: r`
<p class="lead-line">자료가 너무 많아서 하나하나 보기 힘들 때는 "구간별로 몇 명인지"만 세어 표로 정리해요. 이 표가 도수분포표예요.</p>

<div class="def"><strong class="label">용어</strong>
<ul>
<li><strong>계급</strong>: 변량을 일정한 간격으로 나눈 구간. 예) $60$ 점 이상 $70$ 점 미만</li>
<li><strong>계급의 크기</strong>: 구간의 너비 (양 끝 값의 차). 예) $70-60=10$</li>
<li><strong>계급의 개수</strong>: 구간의 수</li>
<li><strong>도수</strong>: 각 계급에 속하는 자료의 개수 (몇 명인지)</li>
<li><strong>계급값</strong>: 계급을 대표하는 값 = 그 계급의 <strong>가운데 값</strong></li>
<li><strong>도수분포표</strong>: 계급과 도수를 표로 나타낸 것</li>
</ul>
<div class="formula">
$$\text{계급값}=\dfrac{(\text{계급의 양 끝 값의 합})}{2}$$
</div>
</div>

<div class="def"><strong class="label">도수분포표 만드는 방법</strong>
<ol>
<li>자료의 <strong>가장 큰 값과 가장 작은 값</strong>을 찾아요. (범위)</li>
<li><strong>계급의 크기</strong>를 정해요. (보통 $5$, $10$ 처럼 깔끔한 수)</li>
<li>가장 작은 값이 들어가도록 첫 계급을 정하고, 일정한 크기로 계급을 이어서 만들어요.</li>
<li>각 계급에 속하는 자료의 개수를 <strong>세어요</strong>. 세다가 놓치지 않도록 <strong>바를 정(正) 자 표시</strong>(tally)를 쓰면 편해요.</li>
<li>도수의 합이 전체 자료의 수와 같은지 <strong>검산</strong>해요.</li>
</ol>
</div>

<div class="formula">
<table>
<tr><th>계급 (점)</th><th>도수 (명)</th><th>계급값</th></tr>
<tr><td>40 이상 ~ 50 미만</td><td>3</td><td>45</td></tr>
<tr><td>50 이상 ~ 60 미만</td><td>6</td><td>55</td></tr>
<tr><td>60 이상 ~ 70 미만</td><td>9</td><td>65</td></tr>
<tr><td>70 이상 ~ 80 미만</td><td>5</td><td>75</td></tr>
<tr><td>80 이상 ~ 90 미만</td><td>2</td><td>85</td></tr>
<tr><td>합계</td><td>25</td><td></td></tr>
</table>
<p>계급의 크기 $=10$ 점, 계급의 개수 $=5$ 개</p>
</div>

<div class="def"><strong class="label">도수분포표에서 평균 구하기</strong>
<p>도수분포표에서는 원래 값을 모르므로 <strong>각 계급의 모든 변량이 계급값과 같다</strong>고 보고 평균을 구해요.</p>
<div class="formula">
$$\text{평균}=\dfrac{\sum(\text{계급값}\times\text{도수})}{(\text{도수의 총합})}$$
</div>
</div>

<div class="why"><strong class="label">왜 계급값을 쓸까?</strong>
<p>$60$ 이상 $70$ 미만 계급의 $9$ 명은 점수가 제각각이지만, 정확한 점수를 모르니 "중간쯤인 $65$ 점"이라고 대표값으로 삼는 거예요. 그래서 평균은 <strong>실제 평균과 조금 다를 수 있어요</strong>.</p>
</div>

<div class="ex"><strong class="label">예시 1 (계급의 크기·개수·계급값)</strong>
<p class="exq">위 도수분포표에서 계급의 크기, 계급의 개수, 세 번째 계급의 계급값을 구하시오.</p>
<div class="exa">
<p>계급의 크기 $=50-40=10$ (점)</p>
<p>계급은 $40\sim50,\ 50\sim60,\ 60\sim70,\ 70\sim80,\ 80\sim90$ 으로 $5$ 개</p>
<p>세 번째 계급 $60$ 이상 $70$ 미만의 계급값 $=\dfrac{60+70}{2}=65$</p>
<p><strong>답: 계급의 크기 $10$ 점, 계급의 개수 $5$ 개, 계급값 $65$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (자료에서 도수 세기)</strong>
<p class="exq">학생 $15$ 명의 점수가 다음과 같다. 계급의 크기를 $10$ 점으로 하여 $60$ 점 이상 $70$ 점 미만인 계급의 도수를 구하시오.<br>$42,\ 47,\ 55,\ 58,\ 61,\ 63,\ 64,\ 67,\ 68,\ 72,\ 75,\ 77,\ 81,\ 88,\ 90$</p>
<div class="exa">
<p>$60$ 이상 $70$ 미만인 점수를 찾아요: $61,\ 63,\ 64,\ 67,\ 68$</p>
<p>모두 $5$ 개예요. (참고: $40$대 $2$, $50$대 $2$, $60$대 $5$, $70$대 $3$, $80$대 $2$, $90$대 $1$ → 합 $15$ ✓)</p>
<p><strong>답: $5$ 명</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (모르는 도수 구하기)</strong>
<p class="exq">총 $30$ 명을 조사한 도수분포표에서 도수가 차례로 $4,\ 7,\ A,\ 9,\ 3$ 일 때 $A$ 를 구하시오.</p>
<div class="exa">
<p>도수의 합은 전체와 같아요: $4+7+A+9+3=30$</p>
<p>$23+A=30$ 이므로 $A=7$</p>
<p><strong>답: $A=7$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (이상인 인원 · 비율)</strong>
<p class="exq">위의 도수분포표(합계 $25$ 명)에서 $70$ 점 이상인 학생은 몇 명이며 전체의 몇 $\%$ 인가?</p>
<div class="exa">
<p>$70\sim80$ 계급 $5$ 명 + $80\sim90$ 계급 $2$ 명 $=7$ (명)</p>
<p>$\dfrac{7}{25}\times100=28\ (\%)$</p>
<p><strong>답: $7$ 명, $28\%$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (도수가 가장 큰 계급의 계급값)</strong>
<p class="exq">도수가 가장 큰 계급과 그 계급의 계급값을 구하시오.</p>
<div class="exa">
<p>도수 $3,6,9,5,2$ 중 가장 큰 것은 $9$ → $60$ 점 이상 $70$ 점 미만</p>
<p>계급값 $=\dfrac{60+70}{2}=65$</p>
<p><strong>답: $60$ 이상 $70$ 미만, 계급값 $65$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (평균)</strong>
<p class="exq">위 도수분포표에서 계급값을 이용하여 평균을 구하시오.</p>
<div class="exa">
<p>(계급값)$\times$(도수): $45\times3=135,\ 55\times6=330,\ 65\times9=585,\ 75\times5=375,\ 85\times2=170$</p>
<p>합 $=135+330+585+375+170=1595$</p>
<p>평균 $=\dfrac{1595}{25}=63.8$ (점)</p>
<p><strong>답: $63.8$ 점</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (높은 순서로 몇 번째가 속한 계급)</strong>
<p class="exq">위 도수분포표에서 점수가 높은 순서로 $3$ 번째인 학생이 속한 계급을 구하시오.</p>
<div class="exa">
<p>높은 계급부터 도수를 더해요. $80\sim90$: $2$ 명 (누적 $2$) → 아직 $3$ 번째에 못 미쳐요.</p>
<p>$70\sim80$: $5$ 명 (누적 $7$) → $3\sim7$ 번째가 이 계급이에요.</p>
<p><strong>답: $70$ 점 이상 $80$ 점 미만</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (도수끼리 몇 배)</strong>
<p class="exq">$60$ 점 이상 $70$ 점 미만 계급의 도수는 $80$ 점 이상 $90$ 점 미만 계급의 도수의 몇 배인가?</p>
<div class="exa">
<p>$9\div2=4.5$ (배)</p>
<p><strong>답: $4.5$ 배</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li><strong>경계값 처리</strong>: $60$ 점은 "$50$ 이상 $60$ 미만"이 아니라 "$60$ 이상 $70$ 미만" 계급에 들어가요. "이상 ~ 미만"에서 아래 값은 포함, 위 값은 제외!</li>
<li>계급의 크기를 "계급의 개수"와 혼동하기.</li>
<li>계급값을 구할 때 양 끝 값의 합을 $2$ 로 나누지 않고 끝 값 하나를 쓰기.</li>
<li>평균을 구할 때 <strong>(계급값) $\times$ (도수)</strong> 대신 그냥 계급값들만 더해 계급의 수로 나누기. 인원수가 다르면 가중해야 해요.</li>
<li>도수의 합을 검산하지 않아 하나를 빼먹기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>계급값은 첫 값에 크기의 절반을 더한 것</strong>: $60$ 이상 $70$ 미만이면 $60+5=65$. 계급의 크기가 $10$ 이면 $\dfrac{10}{2}=5$ 를 더하면 끝!</p>
<p><strong>계급값은 등차수열</strong>처럼 일정하게 늘어나요: $45,\ 55,\ 65,\ 75,\ 85$ (계급의 크기만큼씩). 하나만 구하면 나머지는 더하기만 하면 돼요.</p>
<p><strong>평균은 가평균으로</strong>: 계급값 $65$ 를 기준으로 각 계급값과의 차 $(-20,-10,0,+10,+20)$ 에 도수를 곱해 더하면 $-60-60+0+50+40=-30$. 평균 $=65+\dfrac{-30}{25}=63.8$. 큰 곱셈을 피할 수 있어요.</p>
<p><strong>"몇 배"</strong> 문제는 $\dfrac{\text{구하는 도수}}{\text{기준 도수}}$ 로 쓰세요. "$A$ 는 $B$ 의 몇 배" → $A\div B$.</p>`
      },

      /* ───────── 2. 히스토그램과 도수분포다각형 ───────── */
      {
        title: '히스토그램과 도수분포다각형',
        body: r`
<p class="lead-line">도수분포표를 그림으로 바꾸면 분포가 한눈에 보여요. 히스토그램은 "막대 모양", 도수분포다각형은 "꺾은선 모양"이에요.</p>

<div class="def"><strong class="label">히스토그램</strong>
<p>도수분포표를 그래프로 나타낸 것. 가로축에는 <strong>계급</strong>, 세로축에는 <strong>도수</strong>를 놓고 각 계급의 크기를 가로, 도수를 세로로 하는 <strong>직사각형</strong>을 서로 붙여 그려요.</p>
<ul>
<li>직사각형의 수 = 계급의 개수</li>
<li>직사각형의 가로 = 계급의 크기, 세로(높이) = 도수</li>
<li>막대그래프와 달리 직사각형 사이에 <strong>간격이 없어요</strong>. (연속된 구간이기 때문)</li>
</ul>
</div>

<div class="def"><strong class="label">도수분포다각형</strong>
<p>히스토그램의 각 직사각형의 <strong>윗변의 가운데 점(계급값, 도수)</strong>을 선분으로 이어 만든 다각형 모양의 그래프. 양 끝에는 도수가 $0$ 인 계급이 하나씩 더 있다고 생각하고 가로축 위의 점과도 이어요.</p>
<ul>
<li>그래프 위의 점의 개수 = (계급의 개수) $+2$</li>
<li>여러 자료를 한 그림에 겹쳐 그려 비교하기 쉬워요.</li>
</ul>
</div>

<svg viewBox="0 0 310 195" width="330" role="img" aria-label="도수분포표를 나타낸 히스토그램과 도수분포다각형" style="display:block;margin:10px auto;color:inherit">
<line x1="40" y1="165" x2="290" y2="165" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="165" x2="40" y2="24" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="123" width="44" height="42" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
<text x="62" y="119" font-size="11" text-anchor="middle" fill="currentColor">3</text>
<rect x="84" y="81" width="44" height="84" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
<text x="106" y="77" font-size="11" text-anchor="middle" fill="currentColor">6</text>
<rect x="128" y="39" width="44" height="126" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
<text x="150" y="35" font-size="11" text-anchor="middle" fill="currentColor">9</text>
<rect x="172" y="95" width="44" height="70" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
<text x="194" y="91" font-size="11" text-anchor="middle" fill="currentColor">5</text>
<rect x="216" y="137" width="44" height="28" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
<text x="238" y="133" font-size="11" text-anchor="middle" fill="currentColor">2</text>
<text x="40" y="179" font-size="11" text-anchor="middle" fill="currentColor">40</text>
<text x="84" y="179" font-size="11" text-anchor="middle" fill="currentColor">50</text>
<text x="128" y="179" font-size="11" text-anchor="middle" fill="currentColor">60</text>
<text x="172" y="179" font-size="11" text-anchor="middle" fill="currentColor">70</text>
<text x="216" y="179" font-size="11" text-anchor="middle" fill="currentColor">80</text>
<text x="260" y="179" font-size="11" text-anchor="middle" fill="currentColor">90</text>
<polyline points="18,165 62,123 106,81 150,39 194,95 238,137 282,165" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3"/>
<text x="165" y="193" font-size="11" text-anchor="middle" fill="currentColor">점수(점) — 점선이 도수분포다각형</text>
</svg>

<div class="formula">
$$\text{직사각형 하나의 넓이}=(\text{계급의 크기})\times(\text{도수})$$
$$\text{히스토그램의 직사각형의 넓이의 합}=(\text{계급의 크기})\times(\text{도수의 총합})$$
$$\text{도수분포다각형과 가로축으로 둘러싸인 넓이}=\text{히스토그램의 넓이의 합}$$
</div>

<div class="why"><strong class="label">왜 두 넓이가 같을까?</strong>
<p>도수분포다각형은 직사각형의 윗변 가운데 점들을 이은 선이에요. 각 직사각형에서 선 위로 튀어나온 삼각형과 선 아래로 비는 삼각형이 <strong>합동</strong>이라 서로 채워져요. 그래서 다각형의 넓이와 히스토그램의 넓이가 같아요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (읽기)</strong>
<p class="exq">위의 그림에서 직사각형은 몇 개이고, 가장 높은 직사각형이 나타내는 계급과 각 직사각형의 가로의 길이를 구하시오.</p>
<div class="exa">
<p>계급이 $5$ 개이므로 직사각형은 $5$ 개.</p>
<p>가장 높은 직사각형은 도수 $9$ → $60$ 점 이상 $70$ 점 미만 계급.</p>
<p>가로의 길이는 계급의 크기 $10$ 점.</p>
<p><strong>답: $5$ 개, $60$ 이상 $70$ 미만, 가로 $10$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (도수분포다각형의 점)</strong>
<p class="exq">$70$ 점 이상 $80$ 점 미만 계급에 해당하는 도수분포다각형의 점의 좌표를 (계급값, 도수)로 쓰시오.</p>
<div class="exa">
<p>계급값 $=\dfrac{70+80}{2}=75$, 도수 $=5$ → $(75,\ 5)$</p>
<p><strong>답: $(75,\ 5)$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (직사각형의 넓이의 합)</strong>
<p class="exq">위 히스토그램에서 직사각형의 넓이의 합을 구하시오.</p>
<div class="exa">
<p>(계급의 크기) $\times$ (도수의 총합) $=10\times25=250$</p>
<p>(하나씩 더해도 $10\times3+10\times6+10\times9+10\times5+10\times2=250$ ✓)</p>
<p><strong>답: $250$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (두 직사각형의 넓이의 비)</strong>
<p class="exq">$60$ 이상 $70$ 미만 직사각형과 $80$ 이상 $90$ 미만 직사각형의 넓이의 비를 구하시오.</p>
<div class="exa">
<p>가로가 같으므로 넓이의 비 $=$ 도수의 비 $=9:2$</p>
<p><strong>답: $9:2$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (도수분포다각형의 점 개수와 넓이)</strong>
<p class="exq">양 끝에 도수가 $0$ 인 계급을 하나씩 추가하여 그린 도수분포다각형 위의 점은 모두 몇 개이며, 이 다각형과 가로축으로 둘러싸인 넓이는?</p>
<div class="exa">
<p>점의 개수 $=5+2=7$ (개)</p>
<p>넓이 $=$ 히스토그램의 넓이의 합 $=10\times25=250$</p>
<p><strong>답: $7$ 개, 넓이 $250$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (일부 넓이의 비율)</strong>
<p class="exq">$70$ 점 이상인 계급의 직사각형의 넓이의 합은 전체 직사각형의 넓이의 합의 몇 $\%$ 인가?</p>
<div class="exa">
<p>$70$ 점 이상의 직사각형 넓이의 합 $=10\times(5+2)=70$, 전체 $=250$</p>
<p>$\dfrac{70}{250}\times100=28\ (\%)$ (도수의 비율 $\dfrac{7}{25}=28\%$ 와 같아요.)</p>
<p><strong>답: $28\%$</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>히스토그램의 높이를 <strong>계급값</strong>으로 읽기. 높이는 도수예요.</li>
<li>도수분포다각형의 점을 직사각형의 <strong>모서리</strong>에 찍기. 윗변의 <strong>가운데</strong>(계급값)예요.</li>
<li>점의 개수를 계급의 개수로만 세기. 양 끝에 도수가 $0$ 인 점 $2$ 개를 더해서 (계급의 개수) $+2$ 예요.</li>
<li>넓이를 "도수의 합"으로만 답하기. <strong>계급의 크기를 곱해야</strong> 해요.</li>
<li>막대그래프처럼 막대 사이를 띄우기.</li>
</ul>
</div>`,
        tip: r`
<p><strong>"넓이 = 계급의 크기 × 도수"</strong>. 계급의 크기가 같으니 두 직사각형의 넓이의 비는 그냥 <strong>도수의 비</strong>, 부분 넓이가 전체에서 차지하는 비율은 <strong>도수의 비율</strong>과 같아요. 긴 곱셈 없이 도수만 계산하세요.</p>
<p><strong>점 세기</strong>: 도수분포다각형은 (계급의 개수) $+2$ 개의 점으로 이루어져 있어요. 계급이 $6$ 개면 점은 $8$ 개!</p>
<p><strong>비교</strong>: 두 도수분포다각형을 겹쳐 그렸을 때 <strong>오른쪽으로 치우친 쪽</strong>이 변량이 더 큰(점수가 높은) 집단이에요. 단, 자료의 총수가 다르면 상대도수로 비교해야 해요(다음 시간).</p>`
      },

      /* ───────── 3. 상대도수 ───────── */
      {
        title: '상대도수',
        body: r`
<p class="lead-line">상대도수는 "전체 중에서 얼마나 차지하는가"를 나타내는 비율이에요. 인원수가 다른 두 집단을 공평하게 비교할 때 꼭 필요해요.</p>

<div class="def"><strong class="label">개념</strong>
<p><strong>상대도수</strong> $=\dfrac{(\text{그 계급의 도수})}{(\text{도수의 총합})}$</p>
<ul>
<li>각 계급의 상대도수는 $0$ 이상 $1$ 이하예요.</li>
<li><strong>상대도수의 총합은 항상 $1$</strong> 이에요.</li>
<li>상대도수에 $100$ 을 곱하면 <strong>백분율(%)</strong>이 돼요.</li>
<li><strong>상대도수의 분포표</strong>: 도수분포표에 상대도수 칸을 추가한 표.</li>
</ul>
<div class="formula">
$$(\text{상대도수})=\dfrac{(\text{도수})}{(\text{도수의 총합})}$$
$$(\text{도수})=(\text{상대도수})\times(\text{도수의 총합})$$
$$(\text{도수의 총합})=\dfrac{(\text{도수})}{(\text{상대도수})}$$
</div>
</div>

<div class="formula">
<table>
<tr><th>계급 (점)</th><th>도수 (명)</th><th>상대도수</th></tr>
<tr><td>40 이상 ~ 50 미만</td><td>3</td><td>0.12</td></tr>
<tr><td>50 이상 ~ 60 미만</td><td>6</td><td>0.24</td></tr>
<tr><td>60 이상 ~ 70 미만</td><td>9</td><td>0.36</td></tr>
<tr><td>70 이상 ~ 80 미만</td><td>5</td><td>0.20</td></tr>
<tr><td>80 이상 ~ 90 미만</td><td>2</td><td>0.08</td></tr>
<tr><td>합계</td><td>25</td><td>1</td></tr>
</table>
</div>

<div class="why"><strong class="label">왜 상대도수로 비교할까?</strong>
<p>A반은 $30$ 명 중 $12$ 명, B반은 $50$ 명 중 $15$ 명이 합격했다고 해요. 합격자 수만 보면 B반이 더 많지만 <strong>반 전체 인원이 달라서</strong> 공평하지 않아요. 비율로 보면 A반은 $\dfrac{12}{30}=0.4$, B반은 $\dfrac{15}{50}=0.3$ 이라 A반이 더 높아요. 이렇게 <strong>전체의 수가 다른 두 집단을 비교할 때</strong> 상대도수를 써요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (상대도수 구하기)</strong>
<p class="exq">위 도수분포표에서 $60$ 점 이상 $70$ 점 미만 계급의 상대도수를 구하시오.</p>
<div class="exa">
<p>$\dfrac{9}{25}=0.36$</p>
<p><strong>답: $0.36$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (백분율로)</strong>
<p class="exq">$70$ 점 이상인 학생은 전체의 몇 $\%$ 인가? (상대도수를 이용)</p>
<div class="exa">
<p>$70$ 점 이상 계급의 상대도수의 합 $=0.20+0.08=0.28$</p>
<p>$0.28\times100=28\ (\%)$</p>
<p><strong>답: $28\%$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (도수 구하기)</strong>
<p class="exq">도수의 총합이 $40$ 이고 어떤 계급의 상대도수가 $0.35$ 일 때 이 계급의 도수를 구하시오.</p>
<div class="exa">
<p>(도수) $=$ (상대도수) $\times$ (도수의 총합) $=0.35\times40=14$</p>
<p><strong>답: $14$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 4 (도수의 총합 구하기)</strong>
<p class="exq">어떤 계급의 도수가 $12$ 이고 상대도수가 $0.3$ 일 때 도수의 총합을 구하시오.</p>
<div class="exa">
<p>(도수의 총합) $=\dfrac{12}{0.3}=40$</p>
<p><strong>답: $40$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 5 (총합이 1임을 이용)</strong>
<p class="exq">네 계급의 상대도수가 $0.14,\ 0.26,\ 0.30,\ 0.12$ 일 때 나머지 한 계급의 상대도수를 구하시오.</p>
<div class="exa">
<p>합 $=0.14+0.26+0.30+0.12=0.82$</p>
<p>나머지 $=1-0.82=0.18$</p>
<p><strong>답: $0.18$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 6 (총합을 이용해 다른 계급의 상대도수)</strong>
<p class="exq">어떤 계급의 도수가 $12$ 이고 상대도수가 $0.15$ 이다. 도수가 $20$ 인 다른 계급의 상대도수를 구하시오.</p>
<div class="exa">
<p>도수의 총합 $=\dfrac{12}{0.15}=80$</p>
<p>도수가 $20$ 인 계급의 상대도수 $=\dfrac{20}{80}=0.25$</p>
<p><strong>답: $0.25$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 7 (두 집단 비교)</strong>
<p class="exq">수학 점수가 $80$ 점 이상인 학생이 A반은 $30$ 명 중 $12$ 명, B반은 $50$ 명 중 $15$ 명이다. 어느 반의 비율이 더 높으며 그 상대도수의 차는 얼마인가?</p>
<div class="exa">
<p>A반: $\dfrac{12}{30}=0.4$, B반: $\dfrac{15}{50}=0.3$</p>
<p>A반이 더 높고, 차는 $0.4-0.3=0.1$</p>
<p><strong>답: A반, $0.1$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 8 (상대도수로 학생 수 비교)</strong>
<p class="exq">A집단(총 $40$ 명)에서 어떤 계급의 상대도수는 $0.25$, B집단(총 $20$ 명)에서 같은 계급의 상대도수는 $0.4$ 이다. 이 계급에 속한 학생은 어느 집단이 몇 명 더 많은가?</p>
<div class="exa">
<p>A집단: $0.25\times40=10$ (명), B집단: $0.4\times20=8$ (명)</p>
<p>$10-8=2$</p>
<p><strong>답: A집단이 $2$ 명 더 많다</strong> (상대도수는 B가 더 크지만 학생 수는 A가 더 많아요!)</p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>"상대도수가 크면 학생 수도 많다"고 생각하기. 상대도수는 <strong>비율</strong>이라서 총 인원이 다르면 도수는 달라질 수 있어요.</li>
<li>상대도수를 구할 때 분모에 <strong>그 계급의 도수</strong>를 쓰기. 분모는 <strong>도수의 총합</strong>이에요.</li>
<li>상대도수의 총합이 $1$ 이 아닌데 그냥 넘어가기. 반올림 때문이 아니라면 어딘가 틀린 거예요.</li>
<li>백분율로 바꿀 때 $100$ 을 곱하지 않기. $0.28\to28\%$.</li>
</ul>
</div>`,
        tip: r`
<p><strong>삼각형 기억법</strong>: 도수 = 상대도수 $\times$ 총합. 세 값 중 두 개를 알면 나머지를 구해요. 위에 "도수", 아래에 "상대도수 · 총합" 을 놓고 가리고 싶은 것을 손으로 가리면 식이 나와요.</p>
<p><strong>$0.25,\ 0.2,\ 0.5$ 는 분수로 바꿔 계산</strong>: $0.25=\dfrac14$, $0.2=\dfrac15$, $0.5=\dfrac12$, $0.4=\dfrac25$. 총합을 구할 때 편해요.</p>
<p><strong>상대도수의 합 $=1$</strong> 을 이용하면 계산 하나를 줄일 수 있어요. 마지막 계급은 $1$ 에서 나머지를 빼면 돼요.</p>
<p><strong>비교할 때는 "비율"인지 "개수"인지</strong> 문제를 먼저 확인하세요. "비율이 더 높은 쪽"은 상대도수, "몇 명 더 많은지"는 상대도수 $\times$ 총합으로 도수를 구해서 비교해요.</p>`
      },

      /* ───────── 4. (추가) 대푯값 ───────── */
      {
        title: '대푯값: 평균, 중앙값, 최빈값',
        body: r`
<p class="lead-line">자료 전체를 한 숫자로 대표해서 말하고 싶을 때 쓰는 값이 대푯값이에요. 대표적으로 평균, 중앙값, 최빈값이 있어요.</p>

<div class="def"><strong class="label">개념</strong>
<ul>
<li><strong>평균</strong> $=\dfrac{(\text{변량의 총합})}{(\text{변량의 개수})}$</li>
<li><strong>중앙값</strong>: 변량을 크기순으로 늘어놓았을 때 <strong>가운데에 있는 값</strong>. 변량의 개수가 홀수면 가운데 값 하나, <strong>짝수면 가운데 두 값의 평균</strong>.</li>
<li><strong>최빈값</strong>: 자료에서 <strong>가장 많이 나타나는 값</strong> (여러 개일 수도 있어요).</li>
</ul>
</div>

<div class="why"><strong class="label">어떤 대푯값이 좋을까?</strong>
<p>한 학생의 점수만 아주 크거나 작아도 <strong>평균은 크게 변해요</strong>. 이런 극단적인 값이 있을 땐 중앙값이 더 믿을 만해요. 신발 가게에서 가장 많이 팔리는 치수를 알고 싶다면 최빈값이 필요하고요.</p>
</div>

<div class="ex"><strong class="label">예시 1 (홀수 개)</strong>
<p class="exq">$3,\ 5,\ 5,\ 7,\ 9$ 의 평균, 중앙값, 최빈값을 구하시오.</p>
<div class="exa">
<p>평균 $=\dfrac{3+5+5+7+9}{5}=\dfrac{29}{5}=5.8$</p>
<p>중앙값: 이미 크기순이고 $3$ 번째 값 $=5$</p>
<p>최빈값: $5$ 가 $2$ 번으로 가장 많아요.</p>
<p><strong>답: 평균 $5.8$, 중앙값 $5$, 최빈값 $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 2 (짝수 개)</strong>
<p class="exq">$2,\ 4,\ 6,\ 10$ 의 중앙값을 구하시오.</p>
<div class="exa">
<p>변량이 $4$ 개(짝수)이므로 가운데 두 값 $4,\ 6$ 의 평균을 구해요.</p>
<p>$\dfrac{4+6}{2}=5$</p>
<p><strong>답: $5$</strong></p>
</div></div>

<div class="ex"><strong class="label">예시 3 (극단적인 값의 영향)</strong>
<p class="exq">$4,\ 5,\ 6,\ 7,\ 8$ 에 $50$ 을 추가한 자료에서 평균과 중앙값은 각각 어떻게 변하는가?</p>
<div class="exa">
<p>처음: 평균 $=\dfrac{30}{5}=6$, 중앙값 $=6$</p>
<p>추가 후: $4,5,6,7,8,50$ → 평균 $=\dfrac{80}{6}\approx13.3$, 중앙값 $=\dfrac{6+7}{2}=6.5$</p>
<p><strong>답: 평균은 $6$ 에서 약 $13.3$ 으로 크게 변하고, 중앙값은 $6$ 에서 $6.5$ 로 조금만 변해요.</strong></p>
</div></div>

<div class="warn"><strong class="label">자주 하는 실수</strong>
<ul>
<li>중앙값을 구할 때 <strong>크기순으로 정렬하지 않기</strong>.</li>
<li>변량이 짝수 개일 때 가운데 두 값 중 하나만 고르기. 두 값의 <strong>평균</strong>을 구해요.</li>
<li>최빈값을 "가장 큰 값"으로 착각하기. 가장 <strong>많이 나온</strong> 값이에요.</li>
</ul>
</div>`,
        tip: r`
<p><strong>중앙값 위치 찾기</strong>: 변량이 $n$ 개일 때 $n$ 이 홀수면 $\dfrac{n+1}{2}$ 번째 값, $n$ 이 짝수면 $\dfrac{n}{2}$ 번째와 $\left(\dfrac{n}{2}+1\right)$ 번째 값의 평균이에요.</p>
<p><strong>평균이 정수가 아니어도 걱정 마세요</strong>: 평균은 분수나 소수가 될 수 있어요. 반올림 지시가 없으면 분수나 소수로 그대로 써요.</p>`
      }
    ],
    examples: [
      {
        q: r`줄기 $4$ 에 잎 $1,\ 5,\ 7$, 줄기 $5$ 에 잎 $0,\ 3,\ 3,\ 8$ 인 줄기와 잎 그림이 있다. 자료의 수와 평균을 구하시오. ($4\,|\,1$ 은 $41$ 점)`,
        a: r`<p>자료의 수 $=3+4=7$</p><p>변량: $41,\ 45,\ 47,\ 50,\ 53,\ 53,\ 58$ → 합 $=347$</p><p>평균 $=\dfrac{347}{7}\approx49.6$ (점)</p><p><strong>답: $7$ 명, 평균 약 $49.6$ 점</strong></p>`
      },
      {
        q: r`도수분포표에서 계급의 크기가 $5$ 이고 어떤 계급이 $20$ 이상 $25$ 미만일 때, 이 계급의 계급값을 구하시오.`,
        a: r`<p>계급값 $=\dfrac{20+25}{2}=22.5$</p><p><strong>답: $22.5$</strong></p>`
      },
      {
        q: r`도수의 총합이 $50$ 이고 어떤 계급의 도수가 $15$ 일 때 이 계급의 상대도수와 백분율을 구하시오.`,
        a: r`<p>상대도수 $=\dfrac{15}{50}=0.3$, 백분율 $=0.3\times100=30\%$</p><p><strong>답: $0.3$, $30\%$</strong></p>`
      },
      {
        q: r`계급의 크기가 $10$ 이고 도수의 총합이 $40$ 인 히스토그램에서 직사각형의 넓이의 합과, 이 자료의 도수분포다각형과 가로축으로 둘러싸인 넓이를 구하시오.`,
        a: r`<p>직사각형의 넓이의 합 $=10\times40=400$</p><p>도수분포다각형과 가로축으로 둘러싸인 넓이도 같아요: $400$</p><p><strong>답: 모두 $400$</strong></p>`
      },
      {
        q: r`A반(총 $25$ 명)에서 어떤 계급의 도수가 $5$ 명, B반(총 $40$ 명)에서 같은 계급의 도수가 $10$ 명이다. 어느 반의 상대도수가 더 큰가?`,
        a: r`<p>A반: $\dfrac{5}{25}=0.2$, B반: $\dfrac{10}{40}=0.25$</p><p><strong>답: B반</strong> (학생 수의 비율이 더 커요)</p>`
      },
      {
        q: r`$6,\ 9,\ 9,\ 12,\ 14$ 에서 평균, 중앙값, 최빈값을 구하시오.`,
        a: r`<p>평균 $=\dfrac{6+9+9+12+14}{5}=\dfrac{50}{5}=10$, 중앙값 $=9$, 최빈값 $=9$</p><p><strong>답: $10,\ 9,\ 9$</strong></p>`
      }
    ]
  });
})();

  

window.MATH_MIDDLE1 = { gradeName: '중1', units: window.__UNITS_M1.slice().sort(function (a, b) { return a.no - b.no; }) };

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['basic'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>점이 모여 선이 되고, 선이 모여 면이 되고, 두 선(면)이 만나는 곳에 교점·교선이 생겨요.</b></p>
  <div class="easy-box"><strong>🧊 이렇게 생각해 봐요</strong>
    <p>주사위를 떠올려 봐요. 뾰족한 <b>모서리 끝</b>이 점(꼭짓점)이고, 두 면이 만나는 <b>길쭉한 줄</b>이 모서리(선)이고, 납작한 <b>겉면</b>이 면이에요.</p>
    <p>연필 끝으로 종이에 콕 찍으면 점, 그 연필을 쭉 끌면 선, 선을 옆으로 쭉 밀면 넓은 면이 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>선분</b>: 두 점 사이를 곧게 이은 줄. 끝이 있어요. 자로 그은 줄과 같아요.</li>
      <li><b>반직선</b>: 한쪽 끝은 있고 다른 쪽은 끝없이 가요. 손전등 빛처럼요.</li>
      <li><b>직선</b>: 양쪽 모두 끝없이 가요.</li>
      <li><b>각</b>: 한 점에서 시작한 두 줄이 벌어진 정도예요. 문을 조금 열면 작은 각, 활짝 열면 큰 각이에요.</li>
    </ol>
    <p>예) 점이 4개 있고 어느 세 점도 한 줄에 없어요. 점 하나에서 다른 점으로 가는 줄은 3개씩이라 $4\times3=12$, 그런데 A에서 B로 가는 줄과 B에서 A로 가는 줄은 같은 줄이라 $12\div2=6$. 그래서 직선은 <b>6개</b>예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>교점</b>: 선과 선이 만나는 곳의 점. 길이 만나는 사거리 같은 곳이에요.</li>
      <li><b>교선</b>: 면과 면이 만나는 곳의 선. 책상 모서리 줄이에요.</li>
      <li><b>중점</b>: 선분의 한가운데 점.</li>
      <li><b>예각</b>: 직각보다 작은 뾰족한 각. <b>직각</b>: 책 모서리 각($90^\circ$). <b>둔각</b>: 직각보다 큰 넓적한 각. <b>평각</b>: 일직선($180^\circ$).</li>
      <li><b>맞꼭지각</b>: 두 줄이 X로 만날 때 서로 마주 보는 각. 둘은 크기가 같아요.</li>
      <li><b>여각</b>: 합이 $90^\circ$ 가 되는 짝. <b>보각</b>: 합이 $180^\circ$ 가 되는 짝.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>점 → 선 → 면 순서로 커져요.</li>
      <li>선분은 끝이 있고, 반직선은 한쪽만, 직선은 양쪽 다 끝없어요.</li>
      <li>X자로 만나면 마주 보는 각(맞꼭지각)은 같아요.</li>
      <li>$90^\circ$ 까지 남은 것이 여각, $180^\circ$ 까지 남은 것이 보각이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>반직선은 <b>어디서 시작하는지</b>가 중요해요. A에서 B쪽으로 가는 반직선과 B에서 A쪽으로 가는 반직선은 서로 달라요. 반대로 선분 AB와 선분 BA는 같아요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $30^\circ$ 의 여각과 보각은 얼마일까요?</summary><div class="easy-a">여각: $90-30=60$, 보각: $180-30=150$. <b>답: 여각 $60^\circ$, 보각 $150^\circ$</b></div></details>
    <details class="easy-q"><summary>② X자로 만난 두 직선에서 한 각이 $50^\circ$ 이면, 마주 보는 각은?</summary><div class="easy-a">마주 보는 각(맞꼭지각)은 같으니까 <b>$50^\circ$</b> 예요.</div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 개가 "만나는지, 안 만나는지, 평행인지, 꼬였는지"를 구분하는 거예요.</b></p>
  <div class="easy-box"><strong>🛤️ 이렇게 생각해 봐요</strong>
    <p>기찻길의 두 레일은 아무리 가도 만나지 않아요. 이것이 <b>평행</b>이에요. 사거리에서 두 길은 한 곳에서 <b>만나요</b>.</p>
    <p>그런데 다리 위를 지나는 도로와 그 아래를 지나는 도로는 어떨까요? 서로 만나지도 않는데, 방향이 달라서 평행도 아니에요. 이렇게 <b>입체(공간)에서만</b> 생기는 관계가 <b>꼬인 위치</b>예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>종이 위(평면)에서 두 직선은 <b>만나거나 평행</b>, 둘 중 하나예요. 꼬일 수 없어요.</li>
      <li>공간에서 두 직선은 <b>만난다 / 평행 / 꼬인 위치</b> 셋 중 하나예요.</li>
      <li>직선과 평면은 <b>평면 안에 있다 / 한 점에서 뚫고 간다 / 평행</b> 셋 중 하나예요.</li>
      <li>평면과 평면은 <b>한 직선에서 만난다 / 평행</b>이에요. 벽과 바닥은 한 줄(모서리)에서 만나고, 바닥과 천장은 평행해요.</li>
    </ol>
    <p>예) 상자의 아래 앞 모서리와 위 뒤 모서리는 만나지도 않고 나란하지도 않아요. 그래서 <b>꼬인 위치</b>예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평행</b>: 나란히 가서 끝까지 안 만나는 것.</li>
      <li><b>꼬인 위치</b>: 만나지도 않고 평행도 아닌 사이. 한 장의 종이 위에 같이 올릴 수 없어요.</li>
      <li><b>포함된다</b>: 선이 평면 위에 완전히 놓여 있는 것.</li>
      <li><b>수직</b>: 서로 직각($90^\circ$)으로 만나는 것.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼬인 위치는 <b>공간</b>에서만 생겨요.</li>
      <li>꼬인 두 직선은 한 평면 위에 있지 않아요.</li>
      <li>평면에서는 만나거나 평행뿐이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"만나지 않으면 다 평행"이 아니에요. 공간에서는 만나지 않아도 평행이 아닐 수 있어요. 그게 꼬인 위치예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 한 장의 종이 위에서 두 직선이 꼬인 위치에 있을 수 있나요?</summary><div class="easy-a">없어요. 종이 위(평면)에서는 만나거나 평행뿐이에요. <b>답: 없다</b></div></details>
    <details class="easy-q"><summary>② 교실 바닥과 천장의 위치 관계는?</summary><div class="easy-a">서로 만나지 않으니 <b>평행</b>이에요.</div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>나란한 두 줄을 다른 줄이 가로지르면, 같은 자리에 있는 각은 크기가 똑같아요.</b></p>
  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>줄이 두 개 나란히 있고(예: 노트의 가로줄 두 개), 그 위로 사선 하나를 쭉 그어 봐요. 위 줄과 사선이 만나는 곳의 각을 그대로 들어서 아래 줄과 사선이 만나는 곳으로 옮기면 딱 맞아요. 두 줄이 같은 방향이기 때문이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>나란한 두 줄 위에 사선을 그으면 각이 8개 생겨요.</li>
      <li><b>동위각</b>: 위 줄에서의 위치와 아래 줄에서의 위치가 똑같은 두 각. 크기가 같아요.</li>
      <li><b>엇각</b>: 두 줄 안쪽에서 알파벳 Z 모양으로 엇갈린 두 각. 크기가 같아요.</li>
      <li><b>동측내각</b>: 안쪽에서 같은 편에 있는 두 각. 합이 $180^\circ$ 예요.</li>
    </ol>
    <p>예) 한 각이 $70^\circ$ 이면 그 동위각도 $70^\circ$, 엇각도 $70^\circ$, 동측내각은 $180-70=110$ 이니까 $110^\circ$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>동위각</b>: "같은 위치"에 있는 각.</li>
      <li><b>엇각</b>: "엇갈린" 위치(Z 모양)의 각.</li>
      <li><b>동측내각</b>: "같은 쪽, 안쪽"의 각.</li>
      <li><b>보조선</b>: 문제를 풀기 쉽게 내가 덧붙여 긋는 도움 줄.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>두 줄이 평행하면 동위각 = 엇각이에요.</li>
      <li>동측내각 두 개를 더하면 $180^\circ$ 예요.</li>
      <li>거꾸로, 동위각이 같으면 두 줄은 평행해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>줄이 평행할 때만 이 성질이 맞아요. 평행이 아니면 동위각이 같지 않아요. 또 엇각은 같은데 동측내각은 <b>합이 $180^\circ$</b> 이지 같은 게 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 평행선에서 동측내각 하나가 $115^\circ$ 이면 다른 하나는?</summary><div class="easy-a">합이 $180$ 이니까 $180-115=65$. <b>답: $65^\circ$</b></div></details>
    <details class="easy-q"><summary>② 평행선에서 엇각 하나가 $40^\circ$ 이면 다른 엇각은?</summary><div class="easy-a">엇각은 같으니까 <b>$40^\circ$</b> 예요.</div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>가장 짧은 길은 곧게, 수직으로 가는 길이에요.</b></p>
  <div class="easy-box"><strong>🏊 이렇게 생각해 봐요</strong>
    <p>수영장 가장자리 선에서 멀리 떨어진 곳에 내가 서 있어요. 가장자리까지 가장 빨리 가려면 어떻게 가야 할까요? 비스듬히 가면 돌아가는 길이고, <b>똑바로(수직으로) 가는 길</b>이 제일 짧아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>점에서 직선을 향해 직각이 되도록 줄을 그어요.</li>
      <li>그 줄이 직선과 닿는 점이 <b>수선의 발</b>이에요.</li>
      <li>점에서 수선의 발까지의 길이가 <b>점과 직선 사이의 거리</b>예요.</li>
    </ol>
    <p>예) 좌표에서 점 $(3,\ 5)$ 에서 가로축(x축)까지 똑바로 내려가면 높이 5만큼이에요. 그래서 거리는 $5$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>수직</b>: 직각으로 만나는 것.</li>
      <li><b>수선</b>: 수직으로 그은 선.</li>
      <li><b>수선의 발</b>: 수선이 직선과 만나는 점.</li>
      <li><b>수직이등분선</b>: 선분의 가운데(중점)를 지나며 직각으로 만나는 선.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>거리는 항상 <b>수직으로</b> 재요.</li>
      <li>평행한 두 줄 사이의 거리는 어디서 재도 같아요(기찻길 폭처럼).</li>
      <li>선분의 수직이등분선 위의 점은 양 끝점까지 거리가 같아요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>비스듬한 선으로 재면 안 돼요. 또 "이등분"만 하는 선은 수직이 아닐 수 있어요. 수직이등분선은 <b>수직이면서 가운데를 지나는</b> 선이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 점 $(4,\ 7)$ 에서 x축까지의 거리는?</summary><div class="easy-a">x축까지 똑바로 내려가면 높이 7. <b>답: 7</b></div></details>
    <details class="easy-q"><summary>② 선분 AB의 수직이등분선 위 점 P에서 PA가 7 cm 이면 PB는?</summary><div class="easy-a">수직이등분선 위의 점은 양 끝에서 거리가 같아요. <b>답: 7 cm</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['congruence'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>작도는 눈금 없는 자와 컴퍼스만으로 그림을 그리는 놀이예요. 길이를 재지 않아도 똑같은 길이와 똑같은 각을 만들 수 있어요.</b></p>
  <div class="easy-box"><strong>✏️ 이렇게 생각해 봐요</strong>
    <p>도구가 딱 두 개뿐인 그림 대회라고 생각해 봐요. 자는 줄만 그을 수 있고 숫자는 못 읽어요. 컴퍼스는 동그라미를 그리고, 벌린 폭을 그대로 다른 곳에 옮길 수 있어요.</p>
    <p>컴퍼스를 벌린 폭은 <b>끈의 길이</b>와 같아요. 바늘 꽂은 곳에서 끈을 한 바퀴 돌리면 원이 돼요. 원 위의 점은 모두 가운데에서 거리가 같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (각을 반으로 나누기)</strong>
    <ol>
      <li>각의 뾰족한 점 $O$ 에 컴퍼스 바늘을 꽂고 원을 그려요. 각의 두 변과 만나는 점이 $A$, $B$ 예요.</li>
      <li>$A$ 에 바늘을 꽂고 원을 그려요. 컴퍼스 폭은 그대로 두고 $B$ 에서도 원을 그려요.</li>
      <li>두 원이 만나는 점 $P$ 와 $O$ 를 자로 이어요.</li>
    </ol>
    <p>예) $70^\circ$ 인 각은 이렇게 하면 $35^\circ$ 두 개로 나뉘어요. ($70\div2=35$)</p>
  </div>
  <div class="easy-step"><strong>📏 선분을 반으로 나누기 (수직이등분선)</strong>
    <ol>
      <li>선분의 양 끝 $A$, $B$ 에서 같은 폭으로 원을 그려요. 폭은 선분 길이의 반보다 길어야 해요.</li>
      <li>두 원이 만나는 두 점을 자로 이어요.</li>
      <li>이은 선이 선분과 만나는 곳이 정확히 가운데(중점)예요.</li>
    </ol>
    <p>예) 선분이 $14\text{ cm}$ 이면 가운데까지는 $7\text{ cm}$ 예요. ($14\div2=7$)</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>작도</b>: 눈금 없는 자와 컴퍼스로만 그리기</li>
      <li><b>컴퍼스</b>: 원을 그리고 길이를 옮기는 도구</li>
      <li><b>이등분선</b>: 똑같이 둘로 나누는 선</li>
      <li><b>중점</b>: 선분의 한가운데 점</li>
      <li><b>수직</b>: 직각(ㄴ자 모양, $90^\circ$)으로 만나는 것</li>
      <li><b>평행</b>: 아무리 늘려도 만나지 않는 두 직선, 기찻길처럼 나란한 선</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>작도에서는 자로 길이를 재면 안 돼요.</li>
      <li>컴퍼스 폭이 곧 길이예요. 원 위의 점은 중심에서 거리가 모두 같아요.</li>
      <li>각의 이등분선을 한 번 그리면 각이 반이 돼요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>자는 줄을 긋는 데만 써요. 자의 눈금으로 길이를 재면 작도가 아니에요. 길이를 옮길 때는 꼭 컴퍼스를 써요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $120^\circ$ 인 각의 이등분선을 한 번 그리면 한 쪽 각은 몇 도일까요?</summary><div class="easy-a">반으로 나누니까 $120\div2=60$. <b>답: $60^\circ$</b></div></details>
    <details class="easy-q"><summary>② 선분 $AB=10\text{ cm}$ 의 수직이등분선이 $AB$ 와 만나는 점을 $M$ 이라 하면 $AM$ 은 얼마일까요?</summary><div class="easy-a">$M$ 은 가운데 점이에요. $10\div2=5$. <b>답: $5\text{ cm}$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>막대 세 개로 삼각형을 만들려면, 가장 긴 막대가 나머지 두 막대를 합한 것보다 짧아야 해요.</b></p>
  <div class="easy-box"><strong>🥢 이렇게 생각해 봐요</strong>
    <p>젓가락 세 개로 삼각형을 만든다고 해 봐요. 짧은 젓가락 두 개를 이어 붙인 길이가 긴 젓가락보다 짧으면, 양 끝이 닿지 못해서 삼각형이 안 돼요.</p>
    <p>두 젓가락을 합한 길이가 딱 같으면 일직선으로 눕기만 해요. 삼각형이 아니에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>세 길이 중 가장 긴 것을 골라요.</li>
      <li>나머지 두 개를 더해요.</li>
      <li>더한 값이 가장 긴 것보다 크면 삼각형이 돼요. 같거나 작으면 안 돼요.</li>
    </ol>
    <p>예) $3,\ 5,\ 7$ → 가장 긴 것은 $7$, $3+5=8$. $8$ 은 $7$ 보다 크니까 삼각형이 돼요 ⭕</p>
    <p>예) $3,\ 4,\ 8$ → 가장 긴 것은 $8$, $3+4=7$. $7$ 은 $8$ 보다 작으니까 삼각형이 안 돼요 ❌</p>
  </div>
  <div class="easy-step"><strong>🔎 삼각형이 딱 하나로 정해지는 경우</strong>
    <p>"이것만 알면 똑같은 삼각형을 그릴 수 있다"는 경우를 찾아봐요.</p>
    <ol>
      <li><b>세 변의 길이</b>를 알 때 ⭕</li>
      <li><b>두 변과 그 사이에 낀 각</b>을 알 때 ⭕</li>
      <li><b>한 변과 그 양쪽 끝의 각 두 개</b>를 알 때 ⭕</li>
    </ol>
    <p>반대로 <b>세 각만</b> 알면 ❌ 예요. 작은 삼각형을 복사기로 크게 확대하면 각은 그대로인데 크기가 달라지거든요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대변</b>: 어떤 꼭짓점의 맞은편에 있는 변</li>
      <li><b>끼인각</b>: 두 변 사이에 끼어 있는 각</li>
      <li><b>양 끝각</b>: 한 변의 양쪽 끝에 있는 두 각</li>
      <li><b>결정된다</b>: 그릴 수 있는 삼각형이 딱 하나(똑같은 모양과 크기)뿐이라는 뜻</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>가장 긴 변은 나머지 두 변의 합보다 작아야 삼각형이 돼요.</li>
      <li>세 변, 두 변과 끼인각, 한 변과 양 끝각이면 삼각형이 하나로 정해져요.</li>
      <li>세 각만으로는 크기를 알 수 없어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>합이 <b>같을 때</b>도 삼각형이 안 돼요. 예를 들어 $5,\ 5,\ 10$ 은 $5+5=10$ 이라서 일직선이 돼요. 꼭 합이 더 커야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $4\text{ cm}$, $6\text{ cm}$, $9\text{ cm}$ 로 삼각형을 만들 수 있을까요?</summary><div class="easy-a">가장 긴 것은 $9$. $4+6=10$. $10$ 은 $9$ 보다 크니까 만들 수 있어요. <b>답: 만들 수 있다</b></div></details>
    <details class="easy-q"><summary>② $2\text{ cm}$, $3\text{ cm}$, $5\text{ cm}$ 로는요?</summary><div class="easy-a">가장 긴 것은 $5$. $2+3=5$. 합이 같으니 일직선이 돼요. <b>답: 만들 수 없다</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>합동은 모양도 크기도 똑같아서 포개면 딱 겹치는 두 도형이에요.</b></p>
  <div class="easy-box"><strong>🍪 이렇게 생각해 봐요</strong>
    <p>같은 틀로 찍어 낸 쿠키 두 개를 떠올려 봐요. 하나를 들어서 다른 하나 위에 올리면 빈틈없이 겹쳐요. 이런 두 도형이 <b>합동</b>이에요.</p>
    <p>뒤집어서 겹쳐도 괜찮아요. 합동이면 변의 길이도 같고 각의 크기도 같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 삼각형이 합동인지 확인하는 세 가지 방법</strong>
    <ol>
      <li><b>SSS</b>: 세 변의 길이가 각각 같아요. (변 Side 세 개)</li>
      <li><b>SAS</b>: 두 변의 길이와 그 사이에 낀 각이 같아요. (변, 각, 변)</li>
      <li><b>ASA</b>: 한 변의 길이와 그 양쪽 끝 각 두 개가 같아요. (각, 변, 각)</li>
    </ol>
    <p>예) 두 삼각형 모두 세 변이 $5,\ 7,\ 9$ 이면 SSS 합동이에요.</p>
  </div>
  <div class="easy-step"><strong>🔗 짝 찾기 (대응)</strong>
    <p>$\triangle ABC\equiv\triangle QRP$ 라고 쓰면 글자를 순서대로 짝지어요.</p>
    <p>$A$ 는 $Q$, $B$ 는 $R$, $C$ 는 $P$ 와 짝이에요. 그래서 $\overline{AB}$ 의 짝은 $\overline{QR}$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>합동</b>: 모양과 크기가 똑같아서 포개면 완전히 겹치는 것 (기호 $\equiv$)</li>
      <li><b>대응</b>: 겹쳤을 때 서로 짝이 되는 것 (대응변, 대응각)</li>
      <li><b>S</b>: 변(Side)의 첫 글자, <b>A</b>: 각(Angle)의 첫 글자</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>합동이면 짝이 되는 변의 길이와 각의 크기가 모두 같아요.</li>
      <li>삼각형의 합동 조건은 SSS, SAS, ASA 세 가지예요.</li>
      <li>합동을 쓸 때는 짝이 되는 글자를 같은 순서로 써요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>SAS 의 각은 <b>두 변 사이에 낀 각</b>이어야 해요. 낀 각이 아니면 합동이라고 할 수 없어요. 또 세 각만 같아도 크기가 다를 수 있으니 합동이 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\triangle ABC\equiv\triangle DEF$ 이고 $\overline{AB}=7\text{ cm}$ 이면 $\overline{DE}$ 는 얼마일까요?</summary><div class="easy-a">$A$ 는 $D$, $B$ 는 $E$ 와 짝이라서 $\overline{AB}$ 와 $\overline{DE}$ 는 같아요. <b>답: $7\text{ cm}$</b></div></details>
    <details class="easy-q"><summary>② 두 삼각형에서 한 변의 길이와 그 양쪽 끝 각이 각각 같아요. 어떤 합동 조건일까요?</summary><div class="easy-a">변 하나와 양 끝 각 두 개이니까 각, 변, 각이에요. <b>답: ASA 합동</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>합동인 삼각형을 찾으면 모르는 각이나 길이를 짝꿍에게서 가져올 수 있어요.</b></p>
  <div class="easy-box"><strong>👯 이렇게 생각해 봐요</strong>
    <p>쌍둥이는 키도 같고 발 크기도 같아요. 한 명의 발 크기를 알면 다른 한 명도 알 수 있죠. 합동인 두 삼각형도 쌍둥이예요. 한쪽의 각을 알면 짝이 되는 각도 같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (증명 쓰기)</strong>
    <ol>
      <li>합동이라고 보이는 두 삼각형을 정해요. "△ABE 와 △BCF 에서"라고 써요.</li>
      <li>같은 변과 각을 ①, ②, ③ 으로 번호를 붙여 적어요. 왜 같은지 이유도 써요.</li>
      <li>"그래서 SAS 합동이다"처럼 합동 조건을 써요.</li>
      <li>합동이니까 짝 각(짝 변)이 같다고 쓰고, 구하려는 값을 계산해요.</li>
    </ol>
    <p>예) 정사각형은 네 변이 같고 네 각이 모두 $90^\circ$ 이에요. 이것을 이유로 쓰면 돼요.</p>
  </div>
  <div class="easy-step"><strong>🔺 정삼각형은 이렇게 써요</strong>
    <p>정삼각형은 세 변이 같고 세 각이 모두 $60^\circ$ 예요. 두 삼각형이 합동이 되는 이유로 이 사실을 많이 써요.</p>
    <p>예) $\angle BAD=20^\circ$ 이고 두 삼각형이 합동이면 짝 각 $\angle CBE$ 도 $20^\circ$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>증명</b>: "왜 그런지"를 이유를 대면서 차례대로 설명하는 것</li>
      <li><b>공통</b>: 두 삼각형이 함께 가지고 있는 같은 변이나 각</li>
      <li><b>대응각</b>: 합동일 때 짝이 되는 각</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 합동인 삼각형을 찾아요.</li>
      <li>합동이면 짝이 되는 변과 각이 같아요.</li>
      <li>같은 이유는 하나씩 번호를 붙여 써요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>합동을 말하기 전에 같은 것이 세 가지(SSS, SAS, ASA 중 하나)가 되는지 먼저 확인해요. 눈으로 보기에 같아 보인다고 합동이라고 하면 안 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\triangle ABC$ 와 $\triangle DEF$ 의 세 변이 각각 $5,\ 7,\ 9$ 로 같고 $\angle B=80^\circ$ 이면 $\angle E$ 는 몇 도일까요?</summary><div class="easy-a">세 변이 같으니 SSS 합동이에요. $\angle B$ 와 $\angle E$ 는 짝이니까 같아요. <b>답: $80^\circ$</b></div></details>
    <details class="easy-q"><summary>② 정삼각형의 한 각은 몇 도일까요?</summary><div class="easy-a">세 각이 같고 합이 $180^\circ$ 이니까 $180\div3=60$. <b>답: $60^\circ$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['coordinate'] = [
    /* 0. 순서쌍과 좌표평면 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>숫자 두 개만 말하면 종이 위의 어떤 점이든 "주소"로 찾을 수 있어요!</b></p>

  <div class="easy-box"><strong>🎬 이렇게 생각해 봐요</strong>
    <p>영화관 표에 "C열 7번"이라고 적혀 있으면 내 자리를 딱 찾을 수 있죠? 열과 번호, <b>두 가지</b>를 알면 되니까요.</p>
    <p>수학에서도 점의 자리를 <b>두 수</b>로 말해요. 첫 번째 수는 "옆으로 몇 칸", 두 번째 수는 "위로 몇 칸"이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>종이에 가로줄 하나, 세로줄 하나를 그려서 십자(+) 모양을 만들어요. 가로줄은 <b>$x$ 축</b>, 세로줄은 <b>$y$ 축</b>이에요.</li>
      <li>두 줄이 만나는 가운데 점이 <b>원점</b>이에요. 출발점이죠. 주소는 $(0,\ 0)$.</li>
      <li>점 $(3,\ 2)$ 를 찍어 봐요. 원점에서 <b>오른쪽으로 3칸</b> 가고, 거기서 <b>위로 2칸</b> 올라가요.</li>
      <li>점 $(-3,\ 2)$ 는? 마이너스는 반대 방향이에요. <b>왼쪽으로 3칸</b>, 위로 2칸!</li>
    </ol>
    <p>예) $(2,\ -1)$ 은 오른쪽으로 2칸, <b>아래로</b> 1칸 가면 돼요.</p>
  </div>

  <div class="easy-box"><strong>🍰 네 칸으로 나누기 (사분면)</strong>
    <p>십자 모양 때문에 종이가 <b>네 칸</b>으로 나뉘어요. 오른쪽 위가 1번, 그다음 <b>시계 반대 방향</b>으로 2번(왼쪽 위), 3번(왼쪽 아래), 4번(오른쪽 아래)이에요.</p>
    <p>칸마다 점수판처럼 부호가 달라요. 오른쪽·위는 <b>+</b>, 왼쪽·아래는 <b>−</b>예요.</p>
    <ul>
      <li>1번 칸: 오른쪽, 위 → $(+,\ +)$</li>
      <li>2번 칸: 왼쪽, 위 → $(-,\ +)$</li>
      <li>3번 칸: 왼쪽, 아래 → $(-,\ -)$</li>
      <li>4번 칸: 오른쪽, 아래 → $(+,\ -)$</li>
    </ul>
  </div>

  <div class="easy-box"><strong>🪞 거울에 비추면?</strong>
    <p>점 $(4,\ 3)$ 을 <b>$x$ 축(가로줄)</b> 거울에 비춰 봐요. 위에 있던 점이 아래로 뒤집혀서 $(4,\ -3)$. 옆으로는 안 움직이고 <b>위아래만</b> 바뀌니까 $y$ 의 부호만 바뀌어요.</p>
    <p><b>$y$ 축(세로줄)</b> 거울이면 좌우가 바뀌어서 $(-4,\ 3)$. <b>원점</b>에 대해서는 둘 다 바뀌어서 $(-4,\ -3)$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>순서쌍</b>: 순서가 있는 두 수 묶음 $(a,\ b)$. 앞이 옆(가로), 뒤가 위(세로). 순서가 바뀌면 다른 점이에요.</li>
      <li><b>좌표</b>: 점의 주소가 되는 그 두 수.</li>
      <li><b>$x$ 축, $y$ 축</b>: 가로 기준줄, 세로 기준줄.</li>
      <li><b>원점</b>: 두 줄이 만나는 가운데 출발점 $(0,\ 0)$.</li>
      <li><b>좌표평면</b>: 이런 줄이 그려진 종이.</li>
      <li><b>사분면</b>: 네 칸으로 나눈 한 칸 한 칸. (사 = 4)</li>
      <li><b>대칭이동</b>: 거울에 비친 것처럼 뒤집어 옮기는 것.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$(x,\ y)$ 는 <b>옆으로 먼저, 위로 나중</b>.</li>
      <li>$x$ 축 위의 점은 높이가 0이라서 $(a,\ 0)$, $y$ 축 위의 점은 $(0,\ b)$.</li>
      <li>줄(축) 위에 있는 점은 <b>어느 칸에도 속하지 않아요</b>.</li>
      <li>점에서 $x$ 축까지의 거리는 <b>위아래 수(두 번째 수)</b>의 크기예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(2,\ 5)$ 와 $(5,\ 2)$ 는 <b>다른 점</b>이에요. 영화관에서 "C열 7번"과 "7열 C번"이 다른 것처럼요. 그리고 $(3,\ 0)$ 은 줄 위에 있어서 1번 칸이 <b>아니에요</b>.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 점 $(3,\ -2)$ 는 몇 번 칸에 있을까요?</summary><div class="easy-a">오른쪽(+), 아래(−) 이니까 오른쪽 아래, <b>제4사분면</b>이에요.</div></details>
    <details class="easy-q"><summary>② 점 $(-4,\ 3)$ 을 $x$ 축 거울에 비춘 점은?</summary><div class="easy-a">위아래만 바뀌니까 두 번째 수의 부호만 바꿔요. 답은 <b>$(-4,\ -3)$</b>!</div></details>
  </div>
</div>`,

    /* 1. 그래프의 해석 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>그래프는 "시간이 지나면 어떻게 변했나"를 그림으로 보여 주는 이야기책이에요!</b></p>

  <div class="easy-box"><strong>🚶 이렇게 생각해 봐요</strong>
    <p>집에서 도서관까지 걸어간 일을 그림으로 그려 봐요. 가로는 <b>시간</b>, 세로는 <b>집에서 얼마나 멀리 왔나</b>예요.</p>
    <ul>
      <li>걸어가는 동안은 점점 멀어지니까 선이 <b>위로 올라가요</b>.</li>
      <li>도서관에서 앉아 있으면 시간은 가는데 거리는 그대로예요. 그래서 선이 <b>옆으로 평평</b>해요.</li>
      <li>집에 돌아올 때는 점점 가까워지니까 선이 <b>아래로 내려와요</b>.</li>
    </ul>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 가로축과 세로축이 <b>무엇을 뜻하는지</b> 읽어요.</li>
      <li>선이 꺾이는 곳의 점을 찾아서 값을 읽어요.</li>
      <li>꺾이는 점과 점 사이는 곧은 선이니까, 한 구간씩 이야기를 붙여요: 올라간다 → 걸어간다, 평평하다 → 쉰다, 내려간다 → 돌아온다.</li>
    </ol>
    <p>예) 분속 60 m 로 5분 걸으면 $60\times5=300$ m 를 가요. 10분 쉬고, 분속 100 m 로 돌아오면 $300\div100=3$ 분. 전부 합치면 $5+10+3=18$ 분이에요.</p>
  </div>

  <div class="easy-box"><strong>🧮 일정하게 늘어나는 것</strong>
    <p>처음에 물이 4 L 있는 물통에 1분마다 3 L 씩 넣어요. 1분 뒤 7 L, 2분 뒤 10 L, 3분 뒤 13 L … 이렇게 같은 양씩 늘어나요.</p>
    <p>말로 쓰면 <b>"처음 양 + 1분에 늘어나는 양 × 시간"</b>이에요. 식으로는 $y=4+3x$. 5분 뒤에는 $4+3\times5=19$ L 가 돼요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>변수</b>: 이리저리 바뀌는 값을 담는 이름. $x$, $y$ 같은 글자예요. (시간, 거리처럼요)</li>
      <li><b>그래프</b>: 두 값의 관계를 점과 선으로 그린 그림.</li>
      <li><b>속력</b>: 1분(또는 1시간) 동안 가는 거리. 분속 60 m 는 1분에 60 m 가는 빠르기.</li>
      <li><b>평균 속력</b>: 쉬는 시간까지 모두 합쳐서, 전체 거리를 전체 시간으로 나눈 값.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>올라가는 선은 늘어나는 것, 평평한 선은 그대로, 내려가는 선은 줄어드는 것.</li>
      <li>선이 더 가파를수록 더 빨리 변해요.</li>
      <li>평균 속력은 <b>전체 거리 ÷ 전체 시간</b>이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>평평한 선은 "계속 가는 중"이 아니라 <b>멈춰 있는 거예요</b>. 그리고 평균 속력을 구할 때는 쉰 시간도 <b>시간에 넣어야</b> 해요. 속력 두 개를 그냥 더해서 반으로 나누면 틀려요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 분속 60 m 로 4분, 이어서 분속 120 m 로 2분 걸었어요. 평균 속력은?</summary><div class="easy-a">간 거리: $60\times4=240$, $120\times2=240$ 이라 합이 480 m. 걸린 시간은 $4+2=6$ 분. $480\div6=80$ 이니까 <b>분속 80 m</b>!</div></details>
    <details class="easy-q"><summary>② 형이 분속 50 m 로 먼저 출발하고 6분 뒤 동생이 분속 80 m 로 따라가요. 동생은 출발 몇 분 뒤에 형을 따라잡을까요?</summary><div class="easy-a">동생이 출발할 때 형은 $50\times6=300$ m 앞에 있어요. 1분마다 $80-50=30$ m 씩 가까워지니까 $300\div30=10$ 이에요. 답은 <b>10분 뒤</b>!</div></details>
  </div>
</div>`,

    /* 2. 정비례 */
    r`
<div class="easy-box-wrap"></div>
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>하나가 2배, 3배 되면 다른 하나도 똑같이 2배, 3배 되는 사이를 "정비례"라고 해요!</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>사탕 한 개가 500원이에요. 1개면 500원, 2개면 1000원, 3개면 1500원이죠? 개수가 2배가 되면 값도 <b>2배</b>, 3배가 되면 값도 <b>3배</b>가 돼요. 이런 짝꿍 사이를 <b>정비례</b>라고 불러요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>표를 만들어요: 개수 1, 2, 3 → 값 500, 1000, 1500.</li>
      <li>값을 개수로 나눠 봐요: $500\div1=500$, $1000\div2=500$, $1500\div3=500$. 항상 <b>같은 수</b>가 나와요!</li>
      <li>이 항상 같은 수(500)를 <b>비례상수</b> $a$ 라고 해요.</li>
      <li>그러면 식은 $y=ax$ 예요. 사탕은 $y=500x$.</li>
    </ol>
    <p>예) $x=3$ 일 때 $y=12$ 라면 $a=12\div3=4$ 이니까 식은 $y=4x$ 예요.</p>
  </div>

  <div class="easy-box"><strong>📈 그래프는 어떻게 생겼을까?</strong>
    <p>정비례 그래프는 항상 <b>원점을 지나는 곧은 선</b>이에요. 개수가 0개면 값도 0원이니까요.</p>
    <ul>
      <li>$a$ 가 <b>+</b> 이면 오른쪽 위로 올라가는 선 (1번 칸, 3번 칸을 지나요).</li>
      <li>$a$ 가 <b>−</b> 이면 오른쪽 아래로 내려가는 선 (2번 칸, 4번 칸을 지나요).</li>
      <li>$a$ 의 크기가 클수록 선이 더 <b>가파르고</b> 세로줄($y$ 축)에 가까워요.</li>
    </ul>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정비례</b>: 한쪽이 몇 배가 되면 다른 쪽도 같은 배가 되는 사이.</li>
      <li><b>비례상수</b>: $y\div x$ 를 하면 늘 나오는 같은 수 $a$.</li>
      <li><b>원점을 지난다</b>: 그래프가 가운데 출발점 $(0,\ 0)$ 을 통과한다는 뜻.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>식은 $y=ax$. 나누면 늘 같아요: $y\div x=a$.</li>
      <li>그래프는 원점을 지나는 직선.</li>
      <li>그래프가 점 $(p,\ q)$ 를 지나면 $a=q\div p$.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=2x+1$ 은 정비례가 <b>아니에요</b>. $x=0$ 일 때 $y=1$ 이라서 0이 안 되거든요. 그냥 "같이 커진다"만으로는 안 되고, <b>같은 배로</b> 커져야 정비례예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=-2x$ 에서 $x=5$ 일 때 $y$ 는?</summary><div class="easy-a">$-2$ 에 5를 곱해요. $-2\times5=-10$. 답은 <b>$-10$</b>!</div></details>
    <details class="easy-q"><summary>② 철사 5 cm 의 무게가 20 g 이에요. 12 cm 의 무게는? (길이와 무게는 정비례)</summary><div class="easy-a">1 cm 당 무게는 $20\div5=4$ g. 12 cm 면 $4\times12=48$. 답은 <b>48 g</b>!</div></details>
  </div>
</div>`,

    /* 3. 반비례 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>하나가 2배 되면 다른 하나는 반(절반)이 되는 사이를 "반비례"라고 해요!</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>피자 12조각을 친구들이 똑같이 나눠 먹어요. 2명이면 한 명이 6조각, 3명이면 4조각, 4명이면 3조각, 6명이면 2조각이에요.</p>
    <p>사람이 늘어날수록 한 사람 몫은 <b>줄어들죠</b>. 사람이 2배가 되면 몫은 <b>절반</b>이 돼요. 이런 사이가 <b>반비례</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>표를 만들어요: 사람 2, 3, 4 → 몫 6, 4, 3.</li>
      <li>이번에는 <b>곱해</b> 봐요: $2\times6=12$, $3\times4=12$, $4\times3=12$. 항상 <b>12</b>예요!</li>
      <li>이 늘 같은 곱이 $a$ 예요. 식은 $y=\dfrac{a}{x}$. 피자는 $y=\dfrac{12}{x}$.</li>
    </ol>
    <p>예) $x=3$ 일 때 $y=8$ 이면 $a=3\times8=24$ 이니까 $y=\dfrac{24}{x}$ 예요.</p>
  </div>

  <div class="easy-box"><strong>📈 그래프는 어떻게 생겼을까?</strong>
    <p>반비례 그래프는 곧은 선이 아니라 <b>부드러운 곡선 두 개</b>예요.</p>
    <ul>
      <li>$x$ 가 아주 커지면 $y$ 는 0에 가까워지지만, <b>0이 되지는 않아요</b>. 피자를 아무리 많은 사람이 나눠도 몫이 완전히 0은 아니니까요.</li>
      <li>0으로는 나눌 수 없어서 그래프가 <b>원점을 지나지 않고</b>, 두 줄(축)에 닿지도 않아요.</li>
      <li>$a$ 가 + 이면 1번 칸과 3번 칸, − 이면 2번 칸과 4번 칸에 있어요.</li>
    </ul>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>반비례</b>: 한쪽이 몇 배가 되면 다른 쪽은 그만큼 나눠져서 줄어드는 사이.</li>
      <li><b>곱이 일정하다</b>: $x\times y$ 를 하면 언제나 같은 수가 나온다는 뜻.</li>
      <li><b>곡선</b>: 곧지 않고 휘어진 선.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정비례는 <b>나눠서</b> 늘 같고, 반비례는 <b>곱해서</b> 늘 같아요.</li>
      <li>식은 $y=\dfrac{a}{x}$, 그리고 $a=x\times y$.</li>
      <li>그래프는 원점을 지나지 않는 두 개의 곡선.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"하나가 커지면 하나가 작아진다"만으로는 반비례가 아니에요. $y=10-x$ 도 줄어들지만 곱이 일정하지 않아요. <b>곱이 늘 같아야</b> 반비례예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=\dfrac{12}{x}$ 에서 $x=4$ 일 때 $y$ 는?</summary><div class="easy-a">12를 4로 나눠요. $12\div4=3$. 답은 <b>3</b>!</div></details>
    <details class="easy-q"><summary>② 24 km 를 시속 8 km 로 가면 몇 시간 걸릴까요? (속력과 시간은 반비례)</summary><div class="easy-a">곱이 24 로 일정하니까 $8\times y=24$. $y=24\div8=3$. 답은 <b>3시간</b>!</div></details>
  </div>
</div>`,

    /* 4. 종합과 활용 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>2배가 되면 같이 2배가 되나(정비례), 반으로 줄어드나(반비례)를 상상해 보면 돼요!</b></p>

  <div class="easy-box"><strong>🛒 이렇게 생각해 봐요</strong>
    <p>한 개에 300원인 지우개를 사요. 2개를 사면 600원, 4개를 사면 1200원. 개수가 2배가 되면 값도 2배죠? → <b>정비례</b>예요.</p>
    <p>이번에는 1200원으로 연필을 사요. 한 자루가 300원이면 4자루, 600원이면 2자루. 연필 값이 2배가 되면 살 수 있는 개수는 절반이죠? → <b>반비례</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제를 읽고 "하나를 2배로 하면 다른 하나는 어떻게 될까?" 하고 상상해요.</li>
      <li>같이 2배가 되면 정비례 → $y=ax$, $a=y\div x$.</li>
      <li>반으로 줄면 반비례 → $y=\dfrac{a}{x}$, $a=x\times y$.</li>
      <li>한 쌍의 값으로 $a$ 를 구한 다음, 나머지를 계산해요.</li>
    </ol>
    <p>예) 6명이 하면 10일 걸리는 일이 있어요. 사람이 늘면 날 수가 줄어드니 반비례. 전체 일의 양은 $6\times10=60$. 15명이면 $60\div15=4$ 일이에요.</p>
  </div>

  <div class="easy-box"><strong>⚖️ 한눈에 비교</strong>
    <ul>
      <li><b>정비례</b>: 2배 → 2배 / 나누면 늘 같다 / 원점을 지나는 직선</li>
      <li><b>반비례</b>: 2배 → 절반 / 곱하면 늘 같다 / 원점을 지나지 않는 곡선 두 개</li>
    </ul>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>교점</b>: 두 그래프가 서로 만나는 점. 그 점은 두 식에 <b>모두</b> 들어맞아요.</li>
      <li><b>단가</b>: 한 개의 값.</li>
      <li><b>전체 일의 양</b>: 일을 끝내려면 필요한 전체 몫. 사람이 몇 명이든 이 값은 그대로예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>개수가 늘면 값도 늘어요: 정비례.</li>
      <li>사람이 늘면 걸리는 날이 줄어요: 반비례.</li>
      <li>두 그래프가 만나는 점은 한쪽 식에서 좌표를 먼저 구한 다음 다른 식에 넣어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"사람이 늘면 일이 빨리 끝난다"는 반비례예요. 사람이 늘어서 날 수도 늘어나는 게 아니에요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=2x$ 와 $y=\dfrac{b}{x}$ 가 점 $(3,\ q)$ 에서 만나요. $q$ 와 $b$ 는?</summary><div class="easy-a">$y=2x$ 에 $x=3$ 을 넣으면 $q=6$. 점 $(3,\ 6)$ 을 반비례 식에 넣으면 $b=3\times6=18$. 답은 <b>$q=6$, $b=18$</b>!</div></details>
    <details class="easy-q"><summary>② 연필 한 자루가 200원일 때 1000원으로 몇 자루를 살 수 있을까요? 한 자루가 500원이면요?</summary><div class="easy-a">$1000\div200=5$ 자루, $1000\div500=2$ 자루. 값이 오르니 개수가 줄었죠? 곱이 1000 으로 일정한 <b>반비례</b>예요.</div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['linear'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>방정식은 "빈 상자 안에 숫자가 얼마여야 양쪽이 똑같아질까?"를 맞히는 수수께끼예요!</b></p>

  <div class="easy-box"><strong>⚖️ 이렇게 생각해 봐요</strong>
    <p>양팔저울을 떠올려 보세요. 왼쪽 접시와 오른쪽 접시의 무게가 같으면 저울이 평평해요. 이때 가운데 있는 "="가 바로 "양쪽이 같아요"라는 뜻이에요.</p>
    <p>모르는 수를 <b>$x$</b>라는 빈 상자로 나타내요. 예를 들어 $x+3=7$은 "상자 안의 수에 3을 더했더니 7이 됐어요. 상자 안에는 뭐가 들었을까?"라는 질문이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>저울 왼쪽에 상자 $x$와 구슬 3개, 오른쪽에 구슬 7개가 있어요.</li>
      <li>양쪽에서 구슬을 <b>똑같이 3개씩</b> 빼 봐요. 저울은 그대로 평평해요.</li>
      <li>왼쪽에는 상자 $x$만 남고, 오른쪽에는 구슬 4개가 남아요.</li>
      <li>그러니까 $x=4$예요!</li>
    </ol>
    <p>예) $x+3=7$ → 양쪽에서 3을 빼요 → $x=7-3=4$. 확인: $4+3=7$ ✓</p>
    <p>곱하기도 똑같아요. $2x=10$은 "상자 2개가 10이에요"라는 말이니까, 양쪽을 <b>똑같이 2로 나누면</b> $x=5$예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>등식</b>: "="로 양쪽이 같다고 쓴 식</li>
      <li><b>방정식</b>: 모르는 수 $x$가 들어 있는 등식. $x$가 얼마일 때만 맞아요.</li>
      <li><b>해(근)</b>: 저울을 평평하게 만드는 $x$의 값, 즉 수수께끼의 정답</li>
      <li><b>항등식</b>: $x$에 아무 수를 넣어도 늘 맞는 식. 예) $x+1=1+x$</li>
      <li><b>좌변, 우변</b>: "="의 왼쪽, 오른쪽</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>저울의 양쪽에 <b>똑같은 일</b>을 하면 저울은 계속 평평해요.</li>
      <li>같은 수를 더하기, 빼기, 곱하기, 나누기 모두 괜찮아요.</li>
      <li>단, <b>0으로 나누는 것</b>만은 안 돼요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>한쪽에만 3을 더하면 저울이 기울어요! 꼭 <b>양쪽 모두</b>에 똑같이 해야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x+5=9$ 일 때 $x$는?</summary><div class="easy-a">양쪽에서 5를 빼요. $x=9-5=4$. 답: <b>4</b></div></details>
    <details class="easy-q"><summary>② $3x=12$ 일 때 $x$는?</summary><div class="easy-a">양쪽을 3으로 나눠요. $x=12\div3=4$. 답: <b>4</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>$x$는 한쪽 접시로, 숫자는 반대쪽 접시로 모으면 정답이 보여요!</b></p>

  <div class="easy-box"><strong>🧺 이렇게 생각해 봐요</strong>
    <p>방 정리를 떠올려 보세요. 장난감은 장난감 상자에, 책은 책꽂이에 모아 두면 깔끔하죠? 방정식도 똑같아요. <b>$x$가 든 것은 왼쪽</b>, <b>숫자만 있는 것은 오른쪽</b>으로 모아요.</p>
    <p>물건을 반대쪽으로 옮길 때는 <b>부호를 바꿔요</b>. +였으면 −로, −였으면 +로요. 이것을 <b>이항</b>이라고 해요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>괄호가 있으면 먼저 풀어요. 괄호 앞의 수를 안의 모든 항에 곱해요.</li>
      <li>$x$가 있는 항은 왼쪽으로, 숫자만 있는 항은 오른쪽으로 옮겨요. (옮기면 부호가 바뀌어요)</li>
      <li>같은 종류끼리 더하고 빼요.</li>
      <li>$x$ 앞의 수로 양쪽을 나눠요.</li>
      <li>원래 식에 넣어서 맞는지 확인해요.</li>
    </ol>
    <p>예) $3x-2=x+6$</p>
    <p>$x$를 왼쪽으로: $3x-x-2=6$ → $2x-2=6$</p>
    <p>$-2$를 오른쪽으로: $2x=6+2=8$</p>
    <p>2로 나누기: $x=4$</p>
    <p>확인: 왼쪽 $3\times4-2=10$, 오른쪽 $4+6=10$ ✓</p>
    <p>괄호 예) $2(x+1)=10$ → $2x+2=10$ → $2x=8$ → $x=4$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>이항</b>: 항을 "=" 건너편으로 옮기는 것. 옮기면 부호가 바뀌어요.</li>
      <li><b>항</b>: 더하기(+)나 빼기(−)로 나뉜 덩어리 하나. $3x-2$에는 항이 $3x$와 $-2$ 두 개 있어요.</li>
      <li><b>분배법칙</b>: 괄호 앞의 수를 괄호 안 모두에게 나눠 곱하는 규칙</li>
      <li><b>일차방정식</b>: $x$가 한 번만 곱해진(제곱 등이 없는) 방정식</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>건너가면 부호가 바뀐다: $+\to-$, $-\to+$</li>
      <li>괄호는 안의 <b>모든 항</b>에 곱해요.</li>
      <li>마지막에는 꼭 확인(검산)해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$2(x+1)$을 $2x+1$로 쓰면 안 돼요. 2는 $x$와 1 <b>둘 다</b>에 곱해져서 $2x+2$예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2x+3=11$ 일 때 $x$는?</summary><div class="easy-a">3을 오른쪽으로: $2x=11-3=8$. 2로 나누면 $x=4$. 답: <b>4</b></div></details>
    <details class="easy-q"><summary>② $3(x-1)=12$ 일 때 $x$는?</summary><div class="easy-a">괄호 풀기: $3x-3=12$. $-3$을 오른쪽으로: $3x=15$. 3으로 나누면 $x=5$. 확인: $3\times4=12$ ✓. 답: <b>5</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>분수나 소수가 어려우면, 양쪽에 같은 수를 곱해서 모두 자연수로 바꿔요!</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>피자를 6조각으로 나눴다고 해 봐요. "반 판"은 3조각이고 "삼분의 일 판"은 2조각이에요. 피자 한 판이 6조각이라는 걸 알면 분수 대신 <b>조각 수</b>로 말할 수 있어서 훨씬 쉬워져요.</p>
    <p>방정식도 똑같아요. 분모가 2와 3이면 양쪽에 <b>6</b>(2와 3이 모두 들어가는 수)을 곱해서 분모를 없애요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>분수가 있으면 분모들이 모두 들어가는 수(최소공배수)를 찾아요.</li>
      <li>그 수를 <b>모든 항</b>에 곱해요. (숫자만 있는 항도 빠뜨리면 안 돼요)</li>
      <li>소수가 있으면 10이나 100을 곱해서 소수점을 없애요.</li>
      <li>이제 보통 방정식처럼 풀어요.</li>
    </ol>
    <p>분수 예) $\dfrac{x}{2}+\dfrac{x}{3}=5$ → 양쪽에 6을 곱해요 → $3x+2x=30$ → $5x=30$ → $x=6$. 확인: $3+2=5$ ✓</p>
    <p>소수 예) $0.5x=2$ → 양쪽에 10을 곱해요 → $5x=20$ → $x=4$. 확인: $0.5\times4=2$ ✓</p>
    <p>비례식 예) $x:3=4:6$ → "바깥끼리 곱 = 안쪽끼리 곱" → $6x=3\times4=12$ → $x=2$. 확인: $2:3$과 $4:6$은 둘 다 같은 비율이에요 ✓</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>최소공배수</b>: 여러 수가 모두 들어가는 가장 작은 수. 2와 3은 6이에요.</li>
      <li><b>비례식</b>: 두 비율이 같다고 쓴 식. 예) $1:2=2:4$</li>
      <li><b>외항</b>: 비례식에서 바깥쪽 두 수, <b>내항</b>: 안쪽 두 수</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>곱할 때는 양쪽의 <b>모든 항</b>에 곱해요.</li>
      <li>비례식: 바깥끼리 곱한 값 = 안쪽끼리 곱한 값</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\dfrac{x}{2}+1=3$에서 6을 곱할 때, 분수 항에만 곱하고 1과 3에는 곱하지 않으면 틀려요. 모든 항에 똑같이 곱해야 저울이 평평해요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{x}{2}=3$ 일 때 $x$는?</summary><div class="easy-a">양쪽에 2를 곱해요. $x=6$. 확인: $6\div2=3$ ✓. 답: <b>6</b></div></details>
    <details class="easy-q"><summary>② $x:2=6:4$ 일 때 $x$는?</summary><div class="easy-a">바깥끼리 곱 = 안쪽끼리 곱: $4x=2\times6=12$. $x=3$. 확인: $3:2$와 $6:4$는 같은 비율이에요 ✓. 답: <b>3</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>이야기로 된 문제를 "$x$ 상자가 있는 식"으로 번역해서 풀어요!</b></p>

  <div class="easy-box"><strong>🛒 이렇게 생각해 봐요</strong>
    <p>문방구에서 연필을 샀어요. 연필 한 자루는 500원이고, 몇 자루 샀는지는 몰라요. 그럼 <b>산 자루 수를 $x$</b>라고 하면 연필값은 $500\times x$원이에요.</p>
    <p>이야기에서 "같다"를 찾으면 그게 바로 "="예요. "모두 2000원이었어요"처럼요!</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>구하고 싶은 것을 $x$라고 해요.</li>
      <li>이야기에서 "같은 것 두 가지"를 찾아 "="로 이어서 식을 세워요.</li>
      <li>방정식을 풀어요.</li>
      <li>답이 이야기에 맞는지 확인해요. (사람 수가 −3이면 이상하죠?)</li>
      <li>단위(개, 원, 살)를 붙여서 답을 써요.</li>
    </ol>
    <p>예 1) 연필 한 자루는 500원이에요. 연필 $x$자루와 300원짜리 지우개 1개를 샀더니 모두 2300원이었어요.</p>
    <p>식: $500x+300=2300$ → $500x=2000$ → $x=4$. 답: <b>4자루</b>. 확인: $500\times4+300=2300$ ✓</p>
    <p>예 2) 지금 아빠는 36살, 아들은 6살이에요. 몇 년 뒤에 아빠 나이가 아들의 3배가 될까요?</p>
    <p>$x$년 뒤: 아빠 $36+x$, 아들 $6+x$. 식: $36+x=3(6+x)$ → $36+x=18+3x$ → $18=2x$ → $x=9$. 답: <b>9년 뒤</b>. 확인: 아빠 45살, 아들 15살, $15\times3=45$ ✓</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>미지수</b>: 아직 모르는 수. 보통 $x$로 써요.</li>
      <li><b>검토</b>: 답이 이야기에 맞는지 다시 살펴보기</li>
      <li><b>거리·속력·시간</b>: 거리 = 속력 × 시간 (시속 4km로 2시간 가면 8km)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>구하는 것을 $x$로 놓아요.</li>
      <li>"같다", "모두", "합이" 같은 말에서 "="를 찾아요.</li>
      <li>마지막에 답이 이야기에 맞는지, 단위를 붙였는지 확인해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>나이는 "$x$년 뒤"에 <b>모두 똑같이 $x$살씩</b> 늘어요. 아빠만 늘고 아들은 그대로라고 생각하면 안 돼요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 어떤 수의 2배에 3을 더하면 11이에요. 어떤 수는?</summary><div class="easy-a">어떤 수를 $x$라 하면 $2x+3=11$. $2x=8$, $x=4$. 확인: $2\times4+3=11$ ✓. 답: <b>4</b></div></details>
    <details class="easy-q"><summary>② 사탕 한 개가 200원이에요. 사탕 $x$개를 사고 1000원을 냈더니 거스름돈이 200원이었어요. 몇 개일까요?</summary><div class="easy-a">사탕값 = 1000 − 200 = 800원. $200x=800$, $x=4$. 답: <b>4개</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어떤 방정식이든 "괄호 → 분수·소수 → 옮기기 → 나누기 → 확인" 순서대로 하면 풀려요!</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 오를 때 한 칸씩 순서대로 올라가면 꼭대기에 도착하죠? 방정식도 정해진 순서가 있어요. 순서만 지키면 어떤 문제도 풀려요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>괄호</b>가 보이면 먼저 풀어요.</li>
      <li><b>분수·소수</b>가 보이면 양쪽에 같은 수를 곱해서 없애요.</li>
      <li>$x$는 왼쪽, 숫자는 오른쪽으로 <b>옮겨요</b>.</li>
      <li>$x$ 앞의 수로 <b>나눠요</b>.</li>
      <li>원래 식에 넣어서 <b>확인</b>해요.</li>
    </ol>
    <p>예) $3(x+2)=3x+6$. 괄호를 풀면 $3x+6=3x+6$이에요. 양쪽이 똑같아요! $x$에 어떤 수를 넣어도 맞으니까 <b>항등식</b>이에요.</p>
    <p>예) $x+1=x+2$. 양쪽에서 $x$를 빼면 $1=2$가 돼요. 말이 안 되죠? 그래서 <b>답이 없어요</b>.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>항등식</b>: 정리했더니 양쪽이 똑같아진 식. 어떤 $x$를 넣어도 맞아요.</li>
      <li><b>해가 없다</b>: 어떤 $x$를 넣어도 맞지 않는 식</li>
      <li><b>검산</b>: 구한 답을 원래 식에 넣어 맞는지 확인하기</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정리했더니 $0=0$처럼 늘 맞으면 → 해가 무수히 많아요.</li>
      <li>정리했더니 $0=5$처럼 틀린 말이 되면 → 해가 없어요.</li>
      <li>그 밖에는 $x=$ 어떤 수로 딱 하나가 나와요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"$0=5$"가 나왔다고 $x=0$이라고 쓰면 안 돼요. 이건 "답이 없다"는 신호예요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2(x+1)=2x+5$ 의 해는?</summary><div class="easy-a">괄호를 풀면 $2x+2=2x+5$. 양쪽에서 $2x$를 빼면 $2=5$. 틀린 말이니까 <b>해가 없어요</b>.</div></details>
    <details class="easy-q"><summary>② $\dfrac{x}{2}+1=4$ 의 해는?</summary><div class="easy-a">양쪽에 2를 곱해요: $x+2=8$. $x=6$. 확인: $6\div2+1=4$ ✓. 답: <b>6</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['literal'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>문자는 "아직 몇 개인지 모르는 수"를 담아 두는 빈 상자예요!</b></p>

  <div class="easy-box"><strong>✏️ 이렇게 생각해 봐요</strong>
    <p>연필 한 자루는 500원이에요. 1자루면 500원, 2자루면 1000원, 3자루면 1500원이죠.</p>
    <p>그런데 몇 자루를 살지 아직 모른다면? 자루 수를 <b>빈 상자 $x$</b>라고 놓고 <b>$500\times x$원</b>이라고 쓰면 돼요. 상자에 3을 넣으면 1500원, 5를 넣으면 2500원이 되는 거예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>곱하기 기호는 지워요.</b> $\times$ 를 쓰면 알파벳 $x$ 와 닮아서 헷갈리니까요.</li>
      <li><b>수를 문자 앞에 써요.</b> $x\times3$ 은 $3x$ 라고 써요.</li>
      <li><b>같은 문자를 두 번 곱하면 작은 숫자 2를 위에 써요.</b> $a\times a=a^2$</li>
      <li><b>나누기는 분수로 써요.</b> $a\div3=\dfrac{a}{3}$</li>
    </ol>
    <p>예) 사과 한 개가 300원이에요. 사과 $x$ 개의 값은? $300\times x$ 에서 곱하기를 지우면 <b>$300x$원</b>이에요. 사과를 4개 사면 $300\times4=1200$원이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>문자</b>: $a$, $x$ 처럼 수 대신 쓰는 알파벳. 값이 바뀔 수 있는 "수 상자"예요.</li>
      <li><b>식</b>: 수와 문자를 +, −, ×, ÷ 로 이어서 쓴 것</li>
      <li><b>생략</b>: 쓰지 않고 줄이는 것</li>
      <li><b>거듭제곱</b>: 같은 수를 여러 번 곱한 것. $a^2=a\times a$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>문자는 아직 모르는 수(또는 바뀌는 수)를 대신해요.</li>
      <li>$3\times x$ 는 $3x$, $1\times a$ 는 $a$ 라고 써요. (1은 안 써요)</li>
      <li>$a\div4$ 는 $\dfrac{a}{4}$ 라고 써요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x\times3$ 을 $x3$ 이라고 쓰면 안 돼요. 수가 앞이에요: $3x$. 또 $(x+2)\times5$ 는 괄호를 지우지 말고 $5(x+2)$ 라고 써요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y\times4$ 를 곱하기 기호 없이 쓰면?</summary><div class="easy-a">수를 문자 앞에 써요. <b>답: $4y$</b></div></details>
    <details class="easy-q"><summary>② 한 개에 800원인 빵을 $n$ 개 샀어요. 값은 얼마일까요?</summary><div class="easy-a">$800\times n$ 에서 곱하기를 지워요. <b>답: $800n$원</b> (3개면 $800\times3=2400$원)</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>식의 값은 문자 상자에 진짜 숫자를 넣어서 계산한 결과예요!</b></p>

  <div class="easy-box"><strong>🎁 이렇게 생각해 봐요</strong>
    <p>자판기를 떠올려 보세요. 500원짜리 동전을 넣으면 음료수가 나오죠? 식은 자판기이고, 문자 자리에 넣는 숫자는 동전이에요. 넣은 숫자에 따라 결과가 나와요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>식에서 문자를 찾아요.</li>
      <li>그 문자 자리에 주어진 수를 <b>그대로 바꿔 써요</b>. (이것을 <b>대입</b>이라고 해요.)</li>
      <li>곱하기 기호 $\times$ 를 다시 살려서 계산해요.</li>
      <li>곱하기·나누기를 먼저, 더하기·빼기를 나중에 해요.</li>
    </ol>
    <p>예) $3x+2$ 에서 $x=4$ 일 때: $3\times4+2=12+2=\mathbf{14}$ 예요.</p>
    <p>예) $2a$ 에서 $a=-3$ 이면: 음수는 괄호를 씌워서 $2\times(-3)=-6$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대입</b>: 문자 자리에 수를 넣는 것</li>
      <li><b>식의 값</b>: 수를 넣어서 계산해 나온 답</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>문자 자리에 수를 넣고 계산하면 돼요.</li>
      <li>음수를 넣을 때는 꼭 괄호를 씌워요: $a=-2$ 이면 $(-2)$.</li>
      <li>$a^2$ 는 $a$ 를 두 번 곱해요. $a=3$ 이면 $3\times3=9$.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3x$ 에 $x=4$ 를 넣을 때 "34"라고 쓰면 안 돼요! $3x$ 는 $3\times x$ 라서 $3\times4=12$ 예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2x+1$ 에서 $x=5$ 일 때 식의 값은?</summary><div class="easy-a">$2\times5+1=10+1=11$ <b>답: 11</b></div></details>
    <details class="easy-q"><summary>② $a^2$ 에서 $a=-3$ 일 때 식의 값은?</summary><div class="easy-a">$(-3)\times(-3)=9$ (음수끼리 곱하면 양수예요.) <b>답: 9</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>식은 "조각"들이 더하기로 이어진 것이고, 조각마다 이름이 있어요!</b></p>

  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>레고 기차를 떠올려 보세요. 기차는 여러 칸이 이어져 있죠? $3x+5$ 도 <b>$3x$ 칸</b>과 <b>$5$ 칸</b>이 + 로 이어진 기차예요. 이 한 칸 한 칸을 <b>항</b>이라고 불러요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>식을 + 기준으로 칸칸이 나눠요. $4x-7$ 은 $4x$ 와 $-7$ 두 칸이에요. (빼기는 "음수를 더한 것"으로 봐요.)</li>
      <li>문자가 붙은 칸에서 <b>문자 앞의 수</b>가 계수예요. $4x$ 의 계수는 4.</li>
      <li>문자가 없는 칸(그냥 수)은 <b>상수항</b>이에요. $-7$ 이 상수항.</li>
      <li>문자가 곱해진 개수가 <b>차수</b>예요. $x$ 는 1개, $x^2$ 은 2개.</li>
    </ol>
    <p>예) $2x-5$ 에서 항은 $2x$, $-5$. $x$ 의 계수는 2, 상수항은 $-5$ 이고 문자는 1개씩이라 <b>일차식</b>이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>항</b>: 식을 + 로 이은 한 칸 한 칸</li>
      <li><b>계수</b>: 문자에 곱해진 수. $5x$ 에서 5</li>
      <li><b>상수항</b>: 문자가 없는 항 (늘 같은 값이라 "상수")</li>
      <li><b>차수</b>: 문자를 몇 번 곱했나. $x^3$ 이면 3</li>
      <li><b>일차식</b>: 가장 높은 차수가 1인 식. $x+2$, $3x-1$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>항은 + 로 이어진 칸이에요.</li>
      <li>계수는 문자 앞의 수, 상수항은 수만 있는 칸이에요.</li>
      <li>$x$ 만 있으면 계수는 1, $-x$ 이면 계수는 $-1$ 이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$x^2+1$ 은 일차식이 아니에요! 가장 높은 차수가 2라서 이차식이에요. 또 $\dfrac{1}{x}$ 처럼 문자가 분모에 있는 것도 일차식이 아니에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $5x+3$ 에서 $x$ 의 계수와 상수항은?</summary><div class="easy-a">문자 앞의 수가 5, 수만 있는 칸이 3. <b>답: 계수 5, 상수항 3</b></div></details>
    <details class="easy-q"><summary>② $x^2-4$ 와 $2x-4$ 중 일차식은?</summary><div class="easy-a">$x^2-4$ 는 차수가 2, $2x-4$ 는 차수가 1이에요. <b>답: $2x-4$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 종류끼리만 모아서 더하고 빼요. 사과는 사과끼리, 배는 배끼리!</b></p>

  <div class="easy-box"><strong>🍎 이렇게 생각해 봐요</strong>
    <p>사과 3개와 사과 2개를 합치면 사과 5개예요. 그런데 사과 3개와 배 2개를 합치면 "사과 3개, 배 2개"이지 "5개의 무언가"라고 하긴 어렵죠?</p>
    <p>$x$ 를 사과라고 생각해 봐요. $3x+2x=5x$ (사과 5개). 하지만 $3x+2$ 는 사과 3개와 그냥 숫자 2라서 더 합칠 수 없어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>같은 문자</b>가 붙은 항끼리 한 묶음, <b>수만 있는 항</b>끼리 한 묶음으로 나눠요. 이런 같은 종류를 <b>동류항</b>이라고 해요.</li>
      <li>같은 묶음 안에서는 앞의 수(계수)끼리만 더하거나 빼요.</li>
      <li>괄호 앞에 수가 있으면 괄호 안의 <b>모든 항에</b> 그 수를 곱해요.</li>
      <li>괄호 앞에 마이너스가 있으면 괄호 안의 부호가 모두 거꾸로 바뀌어요.</li>
    </ol>
    <p>예) $(3x+2)+(2x+4)$ : $x$ 끼리 $3x+2x=5x$, 수끼리 $2+4=6$ 이라 <b>$5x+6$</b> 이에요.</p>
    <p>예) $2(x+3)=2\times x+2\times3=2x+6$ 이에요.</p>
    <p>예) $(5x+1)-(2x+3)$ : 빼는 괄호 안의 부호를 바꾸면 $5x+1-2x-3$ 이고, $x$ 끼리 $3x$, 수끼리 $-2$ 라서 <b>$3x-2$</b> 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>동류항</b>: 문자와 차수가 같은 항(같은 종류). $3x$ 와 $-5x$ 는 동류항. 수만 있는 항끼리도 동류항이에요.</li>
      <li><b>분배</b>: 괄호 앞의 수를 괄호 안 모두에게 나눠 주기</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>같은 종류(동류항)끼리만 계산해요.</li>
      <li>$3x+2x=5x$ 처럼 문자는 그대로 두고 앞의 수만 계산해요.</li>
      <li>괄호 앞의 마이너스는 괄호 안의 부호를 모두 바꿔요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3x+2$ 를 $5x$ 라고 하면 안 돼요! 종류가 달라서 합칠 수 없어요. 또 $2(x+3)$ 을 $2x+3$ 으로 쓰면 틀려요. 3에도 2를 곱해야 해서 $2x+6$ 이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $4x+3x$ 는?</summary><div class="easy-a">같은 종류니까 $4+3=7$ <b>답: $7x$</b></div></details>
    <details class="easy-q"><summary>② $3(x+2)$ 를 풀어 쓰면?</summary><div class="easy-a">$3\times x=3x$, $3\times2=6$ <b>답: $3x+6$</b></div></details>
    <details class="easy-q"><summary>③ $(4x+5)-(x+2)$ 는?</summary><div class="easy-a">$4x+5-x-2$ 에서 $x$ 끼리 $3x$, 수끼리 $3$ <b>답: $3x+3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>도형의 길이나 규칙을 문자로 쓰면, 모르는 크기도 식 한 줄로 말할 수 있어요!</b></p>

  <div class="easy-box"><strong>🟦 이렇게 생각해 봐요</strong>
    <p>네모난 공책의 가로가 $a$ cm, 세로가 $b$ cm 라고 해 봐요. 공책 둘레를 한 바퀴 걸으면 가로 두 번, 세로 두 번 걷죠? 그래서 둘레는 $a+b+a+b$, 줄여서 <b>$2(a+b)$</b> 예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>직사각형 넓이</b> = 가로 × 세로 $=ab$</li>
      <li><b>정사각형 넓이</b> = 한 변 × 한 변 $=a^2$</li>
      <li><b>삼각형 넓이</b> = 밑변 × 높이 ÷ 2 $=\dfrac{1}{2}ah$</li>
      <li>식을 세운 뒤, 문자에 숫자를 넣으면 진짜 크기가 나와요.</li>
    </ol>
    <p>예) 가로 $(x+3)$ cm, 세로 5 cm 직사각형의 둘레는 $2\times\{(x+3)+5\}=2x+16$ (cm) 이에요. $x=2$ 이면 $2\times2+16=20$ cm.</p>
    <p>예) 규칙 찾기: 3, 5, 7, 9, … 는 처음에 3이고 번호가 하나 커질 때마다 2씩 늘어요. $n$ 번째 수는 $2n+1$ 이에요. ($n=1$ 이면 3, $n=2$ 이면 5 ✓)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>둘레</b>: 도형 가장자리를 한 바퀴 돌았을 때의 길이</li>
      <li><b>넓이</b>: 도형 안쪽이 차지하는 땅의 크기</li>
      <li><b>밑변·높이</b>: 삼각형의 바닥 변과, 그 변에서 꼭대기까지 똑바로 잰 길이</li>
      <li><b>규칙</b>: 일정하게 변하는 약속</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>직사각형 둘레 $2(a+b)$, 넓이 $ab$</li>
      <li>삼각형 넓이는 "밑변 × 높이 ÷ 2"</li>
      <li>규칙은 "처음 수 + 늘어나는 수 × (번호 − 1)" 로 써요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>둘레와 넓이를 섞지 마세요. 둘레는 "길이(cm)", 넓이는 "땅의 크기(cm²)"예요. 삼각형 넓이에서 ÷ 2 를 빼먹는 실수도 많아요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 한 변이 $a$ cm 인 정사각형의 둘레는?</summary><div class="easy-a">변이 4개라서 $a+a+a+a$ <b>답: $4a$ cm</b></div></details>
    <details class="easy-q"><summary>② 밑변 6 cm, 높이 $h$ cm 인 삼각형의 넓이는?</summary><div class="easy-a">$\dfrac{1}{2}\times6\times h=3h$ <b>답: $3h$ cm²</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['plane'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>다각형은 "삼각형 몇 개로 나눌 수 있나?"를 세면 각의 합을 알 수 있어요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>삼각형, 사각형, 오각형처럼 <b>직선으로만 둘러싸인 모양</b>이 다각형이에요. 둥근 부분이 하나라도 있으면 다각형이 아니에요.</p>
    <p>종이로 오각형을 오렸다고 해 봐요. 한 꼭짓점에서 다른 꼭짓점으로 줄을 그으면 삼각형 조각으로 나뉘어요. 삼각형 하나의 세 각을 모으면 $180^\circ$ 라는 건 이미 알죠? 그러니까 <b>삼각형이 몇 개 나왔는지만 세면</b> 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>변이 몇 개인지 세요. 이 수를 $n$ 이라고 해요. (육각형이면 $n=6$)</li>
      <li>한 꼭짓점에서 줄을 그어 삼각형으로 나누면 삼각형은 $n-2$ 개예요. $6-2=4$ 개.</li>
      <li>삼각형 하나가 $180^\circ$ 이니까 $180^\circ\times4=720^\circ$. 이것이 육각형의 안쪽 각(내각)을 다 더한 값이에요.</li>
      <li>바깥쪽 각(외각)을 한 바퀴 돌며 다 더하면 <b>언제나 $360^\circ$</b> 예요. 제자리에서 한 바퀴 빙 도는 것과 같아요.</li>
    </ol>
    <p>예) 정오각형은 변과 각이 모두 같아요. 외각 한 개는 $360\div5=72$ 이니까 $72^\circ$, 내각 한 개는 $180-72=108$ 이니까 $108^\circ$ 예요. (확인: $108\times5=540=180\times3$ ✔)</p>
    <p>대각선의 수: 육각형의 한 꼭짓점에서 줄을 그을 수 있는 곳은 자기와 양옆을 뺀 $6-3=3$ 개. 꼭짓점이 6개이니 $6\times3=18$. 같은 줄을 두 번씩 셌으니 $18\div2=9$ 개예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>다각형</b>: 직선으로만 둘러싸인 모양.</li>
      <li><b>내각</b>: 도형 안쪽에 있는 각.</li>
      <li><b>외각</b>: 한 변을 길게 늘였을 때 바깥쪽에 생기는 각. 내각과 외각을 더하면 $180^\circ$.</li>
      <li><b>대각선</b>: 이웃하지 않은 두 꼭짓점을 곧게 이은 줄.</li>
      <li><b>정다각형</b>: 변의 길이도, 각의 크기도 모두 같은 다각형.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>내각의 합 $=180^\circ\times(n-2)$</li>
      <li>외각의 합 $=360^\circ$ (몇 각형이든 똑같아요)</li>
      <li>대각선의 수 $=n\times(n-3)\div2$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>외각의 합은 변이 많아져도 늘지 않고 항상 $360^\circ$ 예요. 늘어나는 것은 내각의 합이에요. 그리고 대각선은 <b>양옆 꼭짓점으로는 못 그어요</b>. 그래서 $n$ 이 아니라 $n-3$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 팔각형의 내각의 합은?</summary><div class="easy-a">$8-2=6$ 개의 삼각형이 나와요. $180\times6=1080$. <b>답 $1080^\circ$</b></div></details>
    <details class="easy-q"><summary>② 한 꼭짓점에서 그은 대각선으로 사각형을 나누면 삼각형이 몇 개? 대각선은 총 몇 개?</summary><div class="easy-a">삼각형은 $4-2=2$ 개. 대각선은 $4\times1\div2=2$ 개. <b>답 삼각형 2개, 대각선 2개</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>부채꼴은 피자 한 조각이에요. 피자 전체의 몇 분의 몇인지만 알면 길이도 넓이도 그만큼만 구하면 돼요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>동그란 피자를 떠올려 봐요. 가운데 점이 <b>중심</b>, 가운데서 가장자리까지의 거리가 <b>반지름</b>이에요. 가운데를 지나 끝에서 끝까지 가면 <b>지름</b>이고, 지름은 반지름의 2배예요.</p>
    <p>피자 한 조각의 뾰족한 끝 각이 <b>중심각</b>이에요. 피자 한 판을 한 바퀴 돌면 $360^\circ$ 이니까, 중심각이 $90^\circ$ 인 조각은 전체의 $\dfrac{90}{360}=\dfrac14$ 이에요. 네 조각이 모이면 한 판!</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 원 전체를 구해요. 둘레는 $2\times\pi\times(\text{반지름})$, 넓이는 $\pi\times(\text{반지름})\times(\text{반지름})$ 이에요.</li>
      <li>중심각이 $360^\circ$ 중 얼마인지 분수로 나타내요.</li>
      <li>그 분수만큼만 곱해요.</li>
    </ol>
    <p>예) 반지름이 $4$ 이고 중심각이 $90^\circ$ 인 부채꼴이에요.</p>
    <p>원의 둘레 $=2\times\pi\times4=8\pi$. 조각은 $\dfrac14$ 이니까 호의 길이 $=8\pi\times\dfrac14=2\pi$.</p>
    <p>원의 넓이 $=\pi\times4\times4=16\pi$. 부채꼴의 넓이 $=16\pi\times\dfrac14=4\pi$.</p>
    <p>부채꼴 둘레는 호 $2\pi$ 에 곧은 반지름 두 개($4+4$)를 더해서 $2\pi+8$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>원주율 $\pi$</b>: (원의 둘레) $\div$ (지름) 의 값. 약 $3.14$ 인데 끝없이 이어져서 그냥 $\pi$ 라고 써요.</li>
      <li><b>호</b>: 원의 둘레 중 한 토막(곡선). 피자의 빵 가장자리 부분이에요.</li>
      <li><b>현</b>: 원 위의 두 점을 곧게 이은 줄.</li>
      <li><b>부채꼴</b>: 두 반지름과 호로 둘러싸인 모양. 피자 한 조각.</li>
      <li><b>활꼴</b>: 호와 현으로 둘러싸인 모양.</li>
      <li><b>중심각</b>: 부채꼴의 가운데 점에서 벌어진 각.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>원의 둘레 $=2\pi r$, 넓이 $=\pi r^2$ ($r$ 은 반지름)</li>
      <li>부채꼴은 원의 $\dfrac{\text{중심각}}{360}$ 만큼이에요.</li>
      <li>호의 길이도 넓이도 같은 분수를 곱해서 구해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>부채꼴의 <b>둘레</b>는 호만이 아니에요. 곧은 반지름 두 줄도 함께 더해야 해요. 또 지름이 주어졌는데 반지름으로 착각하지 않게 반으로 나누는 것을 잊지 마세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 반지름 $3$ 인 원의 둘레와 넓이는?</summary><div class="easy-a">둘레 $2\times\pi\times3=6\pi$, 넓이 $\pi\times3\times3=9\pi$. <b>답 $6\pi$, $9\pi$</b></div></details>
    <details class="easy-q"><summary>② 반지름 $6$, 중심각 $60^\circ$ 인 부채꼴의 호의 길이와 넓이는?</summary><div class="easy-a">$60\div360=\dfrac16$. 원의 둘레 $12\pi$ 의 $\dfrac16$ 은 $2\pi$. 원의 넓이 $36\pi$ 의 $\dfrac16$ 은 $6\pi$. <b>답 호 $2\pi$, 넓이 $6\pi$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려운 모양은 "나눠서 더하기", "큰 것에서 빼기"로 풀면 돼요.</b></p>
  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>퍼즐을 풀 듯이 해요. 복잡한 모양은 우리가 아는 네모, 세모, 동그라미 조각으로 잘라 볼 수 있어요. 아니면 큰 종이에서 구멍 난 부분을 도려낸 것으로 생각해도 돼요. 쿠키 틀로 반죽을 찍어 내면 남은 반죽이 얼마인지 구하는 것과 같아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직사각형 $=$ 가로 $\times$ 세로.</li>
      <li>삼각형 $=$ 밑변 $\times$ 높이 $\div2$. (같은 사각형의 반쪽이니까요)</li>
      <li>반원은 원의 반, 사분원은 원의 $\dfrac14$ 이에요.</li>
      <li>복잡하면 <b>더하기</b>로 나누거나 <b>빼기</b>로 도려내요.</li>
    </ol>
    <p>예 1) 밑변 $8$, 높이 $5$ 인 삼각형: $8\times5\div2=20$.</p>
    <p>예 2) 반지름 $2$ 인 반원: 원의 넓이 $\pi\times2\times2=4\pi$ 의 반이니까 $2\pi$. 둘레는 둥근 부분 (원 둘레 $4\pi$ 의 반) $=2\pi$ 에 곧은 지름 $4$ 를 더해서 $2\pi+4$.</p>
    <p>예 3) 한 변이 $4$ 인 정사각형 안에 반지름 $2$ 인 원이 꼭 맞게 들어 있어요. 원 밖 부분의 넓이는 $16-4\pi$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>사분원</b>: 원을 네 조각으로 똑같이 나눈 한 조각 (중심각 $90^\circ$).</li>
      <li><b>반원</b>: 원의 절반.</li>
      <li><b>색칠한 부분</b>: 문제에서 넓이를 구하라고 한 부분.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>삼각형 넓이는 사각형의 반이에요.</li>
      <li>반원의 둘레는 둥근 부분 $+$ 지름이에요. 지름을 빼먹지 마세요.</li>
      <li>더하기, 빼기, 옮겨서 합치기 세 가지 방법을 기억해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p><b>둘레</b>는 도형 가장자리를 한 바퀴 도는 길이(cm)이고, <b>넓이</b>는 안쪽 면의 크기($\text{cm}^2$)예요. 둘은 서로 다른 것이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 윗변 $4$, 아랫변 $6$, 높이 $3$ 인 사다리꼴의 넓이는?</summary><div class="easy-a">$(4+6)\times3\div2=30\div2=15$. <b>답 $15$</b></div></details>
    <details class="easy-q"><summary>② 반지름 $4$ 인 사분원의 넓이는?</summary><div class="easy-a">원의 넓이 $\pi\times4\times4=16\pi$ 의 $\dfrac14$ 이니까 $4\pi$. <b>답 $4\pi$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 원에서 피자 조각의 각이 2배, 3배면 호의 길이와 넓이도 2배, 3배예요. 하지만 현은 그렇지 않아요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>같은 크기의 피자에서 조각 각도가 똑같으면 조각 크기도 똑같아요. 각도가 2배인 조각은 빵 가장자리 길이도, 치즈 넓이도 2배예요.</p>
    <p>그런데 <b>현</b>은 두 끝을 곧게 이은 줄이에요. 휘어진 길(호)보다 지름길이라서, 각이 2배가 되어도 현은 2배가 안 되고 그보다 짧아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 조각의 중심각을 비교해서 몇 배인지 구해요.</li>
      <li>호의 길이와 넓이에도 같은 배수를 곱해요.</li>
      <li>현의 길이는 배수로 구하지 않아요.</li>
    </ol>
    <p>예) 중심각 $30^\circ$ 인 조각의 호가 $4$ 이면, $90^\circ$ 는 $30^\circ$ 의 $3$ 배이니까 호는 $4\times3=12$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정비례</b>: 한쪽이 2배, 3배가 되면 다른 쪽도 2배, 3배가 되는 관계.</li>
      <li><b>중심각</b>: 원의 가운데에서 벌어진 각.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>중심각이 같으면 호도, 현도, 넓이도 같아요.</li>
      <li>호의 길이와 넓이는 중심각에 정비례해요.</li>
      <li>현의 길이는 정비례하지 않아요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"중심각이 3배이면 현도 3배"라고 하면 틀려요. 호와 넓이만 정비례해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 같은 원에서 중심각 $40^\circ$ 인 부채꼴의 넓이가 $5\pi$ 일 때, $120^\circ$ 인 부채꼴의 넓이는?</summary><div class="easy-a">$120\div40=3$ 배이니까 $5\pi\times3=15\pi$. <b>답 $15\pi$</b></div></details>
    <details class="easy-q"><summary>② 중심각이 $50^\circ$ 인 부채꼴의 호가 $10$ 이면, 중심각 $150^\circ$ 의 호는?</summary><div class="easy-a">$150\div50=3$ 배이니까 $10\times3=30$. <b>답 $30$</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['prime'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>소수는 "1과 자기 자신으로만 나누어지는 수"예요!</b></p>
  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>사탕 6개를 친구들에게 똑같이 나누어 줄 수 있어요. 1명, 2명, 3명, 6명에게요. 그런데 사탕 7개는 1명 또는 7명에게만 똑같이 나눌 수 있어요.</p>
    <p>이렇게 <b>나누기 어려운 수</b>가 바로 <b>소수</b>예요. 7은 소수이고, 6은 소수가 아니에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 그 수를 나누어떨어지게 하는 수(약수)를 모두 찾아요.</li>
      <li>약수가 <b>딱 2개</b>(1과 자기 자신)이면 <b>소수</b>예요.</li>
      <li>약수가 <b>3개 이상</b>이면 <b>합성수</b>예요.</li>
      <li>1은 약수가 1 하나뿐이라서 소수도 합성수도 아니에요.</li>
    </ol>
    <p>예) 9의 약수는 1, 3, 9 → 3개이니까 합성수예요. 11의 약수는 1, 11 → 2개이니까 소수예요.</p>
  </div>
  <div class="easy-step"><strong>✖️ 거듭제곱은 "같은 수 여러 번 곱하기"</strong>
    <p>$2\times2\times2$ 를 쓰기 귀찮으니까 $2^3$ 이라고 짧게 써요. 아래에 작게 쓴 3은 "3번 곱했다"는 뜻이에요.</p>
    <p>예) $3^2=3\times3=9$, $2^4=2\times2\times2\times2=16$</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>약수</b>: 어떤 수를 딱 나누어떨어지게 하는 수. 6의 약수는 1, 2, 3, 6.</li>
      <li><b>배수</b>: 어떤 수를 1배, 2배, 3배 … 한 수. 3의 배수는 3, 6, 9, 12 …</li>
      <li><b>소수</b>: 약수가 1과 자기 자신, 딱 2개인 수.</li>
      <li><b>합성수</b>: 약수가 3개 이상인 수.</li>
      <li><b>거듭제곱</b>: 같은 수를 여러 번 곱한 것.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>소수: 2, 3, 5, 7, 11, 13 …</li>
      <li>합성수: 4, 6, 8, 9, 10, 12 …</li>
      <li>1은 소수도 합성수도 아니에요.</li>
      <li>$2^3$ 은 $2\times3$ 이 아니라 $2\times2\times2$ 예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>2는 짝수이지만 소수예요! 약수가 1과 2뿐이니까요. 그리고 $2^3=6$ 이 아니라 $8$ 이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 15는 소수일까요, 합성수일까요?</summary><div class="easy-a">15의 약수는 1, 3, 5, 15로 4개예요. 3개 이상이니까 <b>합성수</b>예요.</div></details>
    <details class="easy-q"><summary>② $2^3\times3$ 은 얼마일까요?</summary><div class="easy-a">$2^3=2\times2\times2=8$, 그리고 $8\times3=24$. <b>답: 24</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>소인수분해는 어떤 수를 "소수만 곱한 모양"으로 쪼개는 거예요!</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>레고 집을 가장 작은 블록으로 분해하는 것과 같아요. 수도 더 이상 쪼갤 수 없는 블록, 즉 <b>소수</b>로 분해할 수 있어요.</p>
    <p>예를 들어 12는 $2\times2\times3$ 이라는 블록으로 이루어져 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 나눗셈 사다리로 따라 해 봐요 (12)</strong>
    <ol>
      <li>12를 나눌 수 있는 가장 작은 소수 2로 나눠요. $12\div2=6$</li>
      <li>6도 2로 나눠요. $6\div2=3$</li>
      <li>3은 소수예요. 3으로 나누면 $3\div3=1$. 1이 되면 끝!</li>
      <li>나눈 수를 전부 곱해요: $2\times2\times3$</li>
    </ol>
    <p>같은 수가 여러 번이면 거듭제곱으로 줄여요: $2\times2\times3=2^2\times3$</p>
  </div>
  <div class="easy-box"><strong>💡 약수 개수 세는 요령</strong>
    <p>$12=2^2\times3$ 에서 2의 지수는 2, 3의 지수는 1이에요. 각각에 1을 더해서 곱해요. $(2+1)\times(1+1)=6$. 12의 약수는 6개예요. (1, 2, 3, 4, 6, 12)</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>인수</b>: 곱셈에 쓰인 각각의 수. $12=3\times4$ 에서 3과 4.</li>
      <li><b>소인수</b>: 인수 중에서 소수인 것. 12의 소인수는 2와 3.</li>
      <li><b>소인수분해</b>: 소인수들만의 곱으로 나타내기.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>소수가 나올 때까지 계속 쪼개요.</li>
      <li>결과는 어떻게 쪼개도 똑같아요.</li>
      <li>같은 소수가 여러 개면 거듭제곱으로 써요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$12=3\times4$ 에서 멈추면 안 돼요! 4는 소수가 아니라서 더 쪼개야 해요. 그리고 지수는 곱한 횟수이므로 $2^2=4$ 이지 $2\times2$ 를 "2"라고 쓰는 게 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 20을 소인수분해해 보세요.</summary><div class="easy-a">$20\div2=10$, $10\div2=5$, $5\div5=1$. 그래서 $20=2\times2\times5=2^2\times5$. <b>답: $2^2\times5$</b></div></details>
    <details class="easy-q"><summary>② 18의 약수는 몇 개일까요?</summary><div class="easy-a">$18=2\times3^2$. 지수는 1, 2이니까 $(1+1)\times(2+1)=6$. <b>답: 6개</b> (1, 2, 3, 6, 9, 18)</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>최대공약수는 "함께 나누는 가장 큰 수", 최소공배수는 "함께 만나는 가장 작은 수"예요!</b></p>
  <div class="easy-box"><strong>🍪 이렇게 생각해 봐요</strong>
    <p>쿠키 12개와 초콜릿 18개를 친구들에게 똑같이 나눠 주려고 해요. 가장 많은 친구에게 나눠 주려면 몇 명일까요? 12와 18을 둘 다 나누는 가장 큰 수인 <b>6명</b>이에요. 이것이 <b>최대공약수</b>예요.</p>
    <p>또 4분마다 오는 버스와 6분마다 오는 버스가 있어요. 함께 출발한 뒤 처음 다시 같이 출발하는 때는 <b>12분 뒤</b>예요. 이것이 <b>최소공배수</b>예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (12와 18)</strong>
    <ol>
      <li>12의 약수: 1, 2, 3, 4, 6, 12</li>
      <li>18의 약수: 1, 2, 3, 6, 9, 18</li>
      <li>둘에 다 있는 수: 1, 2, 3, 6 → 가장 큰 수는 <b>6</b> (최대공약수)</li>
      <li>12의 배수: 12, 24, 36 … / 18의 배수: 18, 36 … → 처음 같은 수는 <b>36</b> (최소공배수)</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>공약수</b>: 공통인 약수. "공"은 "함께"라는 뜻이에요.</li>
      <li><b>최대공약수</b>: 공약수 중 가장 큰 수.</li>
      <li><b>공배수</b>: 공통인 배수.</li>
      <li><b>최소공배수</b>: 공배수 중 가장 작은 수.</li>
      <li><b>서로소</b>: 공통인 약수가 1뿐인 두 수. 예) 8과 9.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>최대공약수는 약수 중에서, 최소공배수는 배수 중에서 찾아요.</li>
      <li>최대공약수는 두 수보다 작거나 같고, 최소공배수는 크거나 같아요.</li>
      <li>8과 9처럼 둘 다 소수가 아니어도 서로소일 수 있어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"최대"는 가장 큰 것, "최소"는 가장 작은 것. 약수는 "나누는 수"라서 작고, 배수는 "늘어나는 수"라서 커져요. 둘을 서로 바꾸지 마세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 8과 12의 최대공약수는?</summary><div class="easy-a">8의 약수: 1, 2, 4, 8. 12의 약수: 1, 2, 3, 4, 6, 12. 공통: 1, 2, 4. <b>답: 4</b></div></details>
    <details class="easy-q"><summary>② 3과 5의 최소공배수는?</summary><div class="easy-a">3의 배수: 3, 6, 9, 12, 15. 5의 배수: 5, 10, 15. 처음 같은 수는 <b>15</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"똑같이 나누기"는 최대공약수, "다시 만나기"는 최소공배수예요!</b></p>
  <div class="easy-box"><strong>🔍 이렇게 생각해 봐요</strong>
    <p>문장 문제는 낱말이 힌트예요.</p>
    <p>🍎 <b>똑같이 나누어 준다, 가장 크게 자른다</b> → 쪼개기이니까 <b>최대공약수</b></p>
    <p>🚌 <b>동시에 출발해서 다시 만난다</b> → 반복이니까 <b>최소공배수</b></p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제에서 구하는 것이 "나누기"인지 "다시 만나기"인지 정해요.</li>
      <li>주어진 수들의 최대공약수 또는 최소공배수를 구해요.</li>
      <li>답에 단위(명, 개, 분 등)를 붙여요.</li>
    </ol>
    <p>예) 사과 12개, 배 18개를 가능한 한 많은 친구에게 똑같이 나눠요. 나누기이니까 최대공약수 6 → <b>6명</b>. 한 명은 사과 2개, 배 3개를 받아요.</p>
    <p>예) 4분마다, 6분마다 오는 버스가 지금 함께 왔어요. 다시 함께 오는 건 최소공배수 12 → <b>12분 뒤</b>.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정사각형</b>: 네 변의 길이가 모두 같은 도형.</li>
      <li><b>톱니바퀴</b>: 가장자리에 톱니가 있는 바퀴. 맞물려 함께 돌아요.</li>
      <li><b>동시에</b>: 같은 때에.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>가능한 한 많이 나누기, 가장 큰 정사각형 → 최대공약수</li>
      <li>동시에 출발해서 다시 만나기, 톱니바퀴가 다시 맞물리기 → 최소공배수</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>답이 두 수보다 작아야 하면 최대공약수, 두 수보다 커야 하면 최소공배수일 가능성이 커요. 구한 답이 말이 되는지 꼭 확인해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 연필 8자루와 지우개 12개를 가능한 한 많은 친구에게 똑같이 나눠요. 몇 명에게 나눌 수 있나요?</summary><div class="easy-a">똑같이 나누기이니까 8과 12의 최대공약수 4. <b>답: 4명</b></div></details>
    <details class="easy-q"><summary>② 3분마다, 4분마다 울리는 알람이 지금 함께 울렸어요. 몇 분 뒤에 다시 함께 울릴까요?</summary><div class="easy-a">다시 만나기이니까 3과 4의 최소공배수 12. <b>답: 12분 뒤</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['rational'] = window.EASY['rational'] || [];
  window.EASY['rational'][0] = r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>수에는 "얼마나 있나"뿐 아니라 "0보다 위냐 아래냐"도 있어요!</b></p>

  <div class="easy-box"><strong>🌡️ 이렇게 생각해 봐요</strong>
    <p>겨울 아침 온도계를 떠올려 보세요. 0도보다 따뜻하면 <b>+3도</b>, 0도보다 추우면 <b>−3도</b>라고 말하죠?</p>
    <p>"−3"처럼 <b>0보다 작은 수</b>를 <b>음수</b>라고 불러요. 그리고 "+3"처럼 <b>0보다 큰 수</b>는 <b>양수</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>줄 하나를 그리고 가운데에 <b>0</b>을 써요.</li>
      <li>오른쪽으로 갈수록 커져요: 1, 2, 3 … (양수)</li>
      <li>왼쪽으로 갈수록 작아져요: −1, −2, −3 … (음수)</li>
      <li>이 줄을 <b>수직선</b>이라고 불러요. 수직선에서는 <b>오른쪽에 있는 수가 항상 더 커요!</b></li>
    </ol>
    <p>예) $-5$ 와 $-2$ 중에 누가 더 클까요? 수직선에서 $-2$가 더 오른쪽에 있으니까 <b>$-2$가 더 커요.</b> (−5도보다 −2도가 덜 춥죠!)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정수</b>: …, −2, −1, 0, 1, 2, … 처럼 <b>딱 떨어지는 수</b> (소수나 분수가 아닌 수)</li>
      <li><b>유리수</b>: $\dfrac{1}{2}$, $-0.5$ 처럼 <b>분수로 쓸 수 있는 수</b>. 정수도 $\dfrac{3}{1}$ 처럼 쓸 수 있으니 유리수예요.</li>
      <li><b>절댓값</b>: 0에서 그 수까지 <b>몇 칸 떨어져 있나</b>. 방향은 상관없고 <b>거리</b>만 세요. $|-3|=3$, $|3|=3$.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>음수는 0보다 작고, 양수는 0보다 커요.</li>
      <li>수직선에서는 오른쪽이 더 큰 수예요.</li>
      <li>절댓값은 "0에서 얼마나 멀리?"예요. 그래서 절대 음수가 되지 않아요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"$-100$"이 "$-1$"보다 숫자는 크지만, 수로는 <b>더 작아요</b>. 100도 추운 것이 1도 추운 것보다 더 춥잖아요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $-4$ 와 $-7$ 중 더 큰 수는?</summary><div class="easy-a">수직선에서 오른쪽에 있는 수가 커요. $-4$가 $-7$보다 오른쪽이니까 <b>$-4$</b>!</div></details>
    <details class="easy-q"><summary>② $|-6|$ 은 얼마일까요?</summary><div class="easy-a">0에서 $-6$까지는 6칸 떨어져 있어요. 답은 <b>6</b>!</div></details>
  </div>
</div>`;

  window.EASY['rational'][1] = r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>더하기는 "앞으로 가기", 빼기는 "방향 바꿔서 더하기"예요!</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>엘리베이터를 떠올려 보세요. 1층이 0이에요. 지하는 음수, 위층은 양수예요.</p>
    <p>"+" 는 <b>올라가기</b>, "−" 는 <b>내려가기</b>라고 생각하면 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (더하기)</strong>
    <ol>
      <li>같은 방향끼리는 <b>숫자를 더하고</b> 방향을 그대로 써요.</li>
      <li>다른 방향이면 <b>큰 숫자에서 작은 숫자를 빼고</b>, 큰 숫자 쪽 방향을 써요.</li>
    </ol>
    <p>예) $(-4)+(-3)$: 둘 다 내려가요. 4칸 + 3칸 = 7칸 내려가니까 <b>$-7$</b>.</p>
    <p>예) $3+(-5)$: 3칸 올라갔다가 5칸 내려가요. 5−3=2, 내려가는 쪽이 더 많으니까 <b>$-2$</b>.</p>
  </div>

  <div class="easy-step"><strong>👣 빼기는 이렇게 해요</strong>
    <ol>
      <li>빼기 기호를 <b>더하기</b>로 바꿔요.</li>
      <li>빼는 수의 부호를 <b>반대로</b> 바꿔요.</li>
      <li>이제 위에서 배운 더하기를 해요.</li>
    </ol>
    <p>예) $2-5$ → $2+(-5)$ → 2칸 올라갔다 5칸 내려가요 → <b>$-3$</b>.</p>
    <p>예) $3-(-2)$ → $3+(+2)$ → <b>$5$</b>. (빚 2만 원을 없애 주면 내 돈이 늘어나요!)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부호</b>: 수 앞에 붙는 + 와 − 표시</li>
      <li><b>절댓값</b>: 0에서 떨어진 거리 (부호를 떼고 숫자만 본 것)</li>
      <li><b>교환법칙</b>: 더하는 순서를 바꿔도 답이 같다는 약속. $2+3=3+2$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>부호가 같으면 숫자는 더하고, 부호는 그대로예요.</li>
      <li>부호가 다르면 숫자는 빼고, 큰 쪽 부호를 써요.</li>
      <li>빼기는 "부호를 바꿔서 더하기"로 바꿔요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$-3-2$ 는 $-1$ 이 아니에요! 3칸 내려가고 또 2칸 내려가니까 <b>$-5$</b>예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(-2)+(-6)$ 은?</summary><div class="easy-a">둘 다 내려가요. 2+6=8 이니까 <b>$-8$</b>!</div></details>
    <details class="easy-q"><summary>② $5-(-3)$ 은?</summary><div class="easy-a">빼기를 더하기로, $-3$ 을 $+3$ 으로 바꿔요. $5+3=$ <b>8</b>!</div></details>
  </div>
</div>`;

  window.EASY['rational'][2] = r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>숫자는 평소처럼 계산하고, 부호는 "같으면 +, 다르면 −"예요!</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>곱하기는 "같은 수를 여러 번 더하기"예요. 3×4 는 3을 4번 더한 거예요.</p>
    <p>부호는 친구 사이 같아요. <b>같은 편(같은 부호)끼리 만나면 +</b>(좋은 일), <b>다른 편끼리 만나면 −</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>먼저 부호를 정해요. 같으면 +, 다르면 −.</li>
      <li>그다음 부호를 뗀 숫자끼리 곱해요.</li>
      <li>정한 부호를 앞에 붙여요.</li>
    </ol>
    <p>예) $(-3)\times4$: 부호가 달라요 → −. 3×4=12 → <b>$-12$</b>.</p>
    <p>예) $(-2)\times(-5)$: 부호가 같아요 → +. 2×5=10 → <b>$10$</b>.</p>
    <p>나눗셈도 똑같아요. $12\div(-4)=-3$, $(-18)\div(-6)=3$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>역수</b>: 곱해서 1이 되는 수. 2의 역수는 $\dfrac{1}{2}$ 예요.</li>
      <li><b>나눗셈</b>: 역수를 곱하는 것과 같아요. $6\div2=6\times\dfrac{1}{2}$</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>부호가 같으면 +, 다르면 −.</li>
      <li>어떤 수에 0을 곱하면 항상 0이에요.</li>
      <li>음수가 짝수 개면 +, 홀수 개면 −.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>더하기에서는 $(-2)+(-3)=-5$ 였지만, 곱하기에서는 $(-2)\times(-3)=+6$ 이에요. 더하기와 곱하기의 부호 규칙은 달라요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $(-6)\times(-2)$ 는?</summary><div class="easy-a">부호가 같아요 → +. 6×2=12 → <b>12</b>!</div></details>
    <details class="easy-q"><summary>② $(-20)\div4$ 는?</summary><div class="easy-a">부호가 달라요 → −. 20÷4=5 → <b>$-5$</b>!</div></details>
  </div>
</div>`;

  window.EASY['rational'][3] = r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>섞인 식은 "순서 규칙"대로 한 칸씩 계산하면 돼요!</b></p>

  <div class="easy-box"><strong>🚦 이렇게 생각해 봐요</strong>
    <p>횡단보도에서 신호 순서를 지키듯, 계산에도 먼저 하는 순서가 있어요. 순서를 안 지키면 답이 달라져요.</p>
    <p>예를 들어 $2+3\times4$ 에서 앞에서부터 하면 20, 곱하기 먼저 하면 14예요. 맞는 답은 <b>14</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 계산 순서</strong>
    <ol>
      <li><b>괄호</b> 안을 먼저 해요.</li>
      <li><b>곱하기·나누기</b>를 앞에서부터 해요.</li>
      <li><b>더하기·빼기</b>를 앞에서부터 해요.</li>
    </ol>
    <p>예) $2+3\times4$ → 곱하기 먼저 → $2+12=14$.</p>
    <p>예) $(2+3)\times4$ → 괄호 먼저 → $5\times4=20$.</p>
    <p>예) $10-2\times(-3)$ → $2\times(-3)=-6$ → $10-(-6)=10+6=16$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>거듭제곱</b>: 같은 수를 여러 번 곱한 것. $2^3=2\times2\times2=8$</li>
      <li><b>혼합 계산</b>: 더하기·빼기·곱하기·나누기가 한 식에 섞인 계산</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서예요.</li>
      <li>거듭제곱이 있으면 곱셈보다 먼저 해요.</li>
      <li>한 줄씩 천천히 풀어 쓰면 실수가 줄어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$(-2)^2$ 은 $(-2)\times(-2)=4$ 이고, $-2^2$ 은 2×2=4 에 −를 붙인 <b>$-4$</b> 예요. 괄호가 있느냐 없느냐가 달라요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $5+2\times3$ 은?</summary><div class="easy-a">곱하기 먼저: 2×3=6. 5+6=<b>11</b>!</div></details>
    <details class="easy-q"><summary>② $(7-9)\times(-4)$ 는?</summary><div class="easy-a">괄호 먼저: 7−9=−2. $(-2)\times(-4)=$ <b>8</b>!</div></details>
  </div>
</div>`;
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['solid'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>다면체는 "평평한 면"만으로 둘러싸인 입체예요. 주사위처럼요!</b></p>

  <div class="easy-box"><strong>🎲 이렇게 생각해 봐요</strong>
    <p>주사위, 벽돌, 이집트 피라미드를 떠올려 보세요. 모두 <b>평평한 종이를 붙여 만든 상자</b> 같죠? 이렇게 <b>평평한 면으로만</b> 둘러싸인 입체를 <b>다면체</b>라고 해요.</p>
    <p>공이나 컵은 둥근 부분이 있어서 다면체가 아니에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (삼각기둥 세어 보기)</strong>
    <ol>
      <li>삼각기둥은 <b>위 삼각형 1개</b>와 <b>아래 삼각형 1개</b>가 있어요. (밑면 2개)</li>
      <li>옆은 <b>직사각형 3개</b>가 둘러싸요. 그래서 면은 $2+3=5$개예요.</li>
      <li>꼭짓점(뾰족한 점)은 위 3개 + 아래 3개 $=6$개예요.</li>
      <li>모서리(선)는 위 3개 + 아래 3개 + 옆으로 선 것 3개 $=9$개예요.</li>
    </ol>
    <p>예) 오각기둥이면 밑면이 오각형이라 위 5, 아래 5예요. 면은 $2+5=7$개, 꼭짓점은 $5+5=10$개, 모서리는 $5+5+5=15$개예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>면</b>: 입체를 둘러싼 평평한 조각</li>
      <li><b>모서리</b>: 면과 면이 만나는 선</li>
      <li><b>꼭짓점</b>: 모서리와 모서리가 만나는 뾰족한 점</li>
      <li><b>각기둥</b>: 위아래가 똑같은 모양이고 옆이 네모난 기둥 (예: 휴지 상자)</li>
      <li><b>각뿔</b>: 바닥은 하나이고 위쪽이 한 점으로 뾰족하게 모이는 모양 (예: 피라미드)</li>
      <li><b>각뿔대</b>: 뿔의 뾰족한 꼭대기를 싹둑 잘라 낸 아랫부분 (예: 양동이 모양)</li>
      <li><b>정다면체</b>: 모든 면이 똑같은 정다각형이고, 모든 꼭짓점에 같은 수의 면이 모이는 특별한 다면체 (딱 5가지뿐이에요)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>기둥은 밑면이 2개, 뿔은 밑면이 1개예요.</li>
      <li>밑면이 $n$각형이면 각기둥은 면 $n+2$, 모서리 $3n$, 꼭짓점 $2n$개예요.</li>
      <li>각뿔은 면 $n+1$, 모서리 $2n$, 꼭짓점 $n+1$개예요.</li>
      <li>검산법: (꼭짓점) − (모서리) + (면) $=2$ 가 되면 맞게 센 거예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>뿔은 꼭대기 점도 꼭짓점이에요. 사각뿔의 꼭짓점은 4개가 아니라 <b>5개</b>예요. 그리고 뿔대의 옆면은 삼각형이 아니라 <b>사다리꼴</b>이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 사각뿔의 면은 몇 개일까요?</summary><div class="easy-a">밑면 1개 + 옆면(삼각형) 4개 $=5$개예요. <b>답 5개</b></div></details>
    <details class="easy-q"><summary>② 육각기둥의 꼭짓점은 몇 개일까요?</summary><div class="easy-a">위 6개 + 아래 6개 $=12$개예요. <b>답 12개</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>납작한 도형을 막대기 둘레로 빙글빙글 돌리면 입체가 생겨요!</b></p>

  <div class="easy-box"><strong>🏺 이렇게 생각해 봐요</strong>
    <p>도자기를 만드는 물레나 팽이를 떠올려 보세요. 빙글빙글 돌면 둥근 모양이 되죠? 이렇게 <b>평평한 도형을 한 직선(막대기)을 중심으로 한 바퀴 돌려서</b> 만든 입체를 <b>회전체</b>라고 해요.</p>
    <p>돌 때 기준이 되는 막대기를 <b>회전축</b>이라고 불러요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>직사각형을 한 변을 축으로 돌리면 → <b>원기둥</b> (깡통 모양)</li>
      <li>직각삼각형을 직각 옆의 한 변을 축으로 돌리면 → <b>원뿔</b> (아이스크림 콘 모양)</li>
      <li>사다리꼴을 수직인 변을 축으로 돌리면 → <b>원뿔대</b> (컵 모양)</li>
      <li>반원을 지름을 축으로 돌리면 → <b>구</b> (공 모양)</li>
    </ol>
    <p>예) 깡통을 눕혀서 칼로 반듯하게 자르면 단면(자른 면)이 어떤 모양일까요? 축에 수직으로 자르면 <b>동그라미</b>, 축을 따라 길게 자르면 <b>직사각형</b>이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>회전</b>: 빙글 도는 것</li>
      <li><b>회전축</b>: 돌 때 중심이 되는 직선</li>
      <li><b>단면</b>: 입체를 칼로 자를 때 보이는 면</li>
      <li><b>모선</b>: 옆의 둥근 면을 만드는 선분 (원뿔에서는 꼭대기에서 바닥 가장자리까지 비스듬한 선)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>축에 수직으로 자르면 단면은 항상 원이에요.</li>
      <li>축을 포함해서 자르면 단면은 좌우가 똑같은 모양이에요. (원기둥은 직사각형, 원뿔은 이등변삼각형, 원뿔대는 사다리꼴)</li>
      <li>구는 어느 방향으로 잘라도 단면이 원이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>자르는 방향이 달라지면 단면도 달라져요. "축에 수직"인지 "축을 포함"인지 먼저 확인하세요. 원뿔은 축에 수직으로 자르면 원이지만, 축을 포함하면 삼각형이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 반원을 지름을 축으로 돌리면 무엇이 될까요?</summary><div class="easy-a">공 모양이 돼요. <b>답 구</b></div></details>
    <details class="easy-q"><summary>② 원뿔을 축에 수직으로 자르면 단면은 어떤 모양일까요?</summary><div class="easy-a">동그라미예요. 꼭대기에서 멀수록 큰 원이 돼요. <b>답 원</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>겉넓이는 "겉을 싸는 포장지의 넓이", 부피는 "안에 가득 채우는 물의 양"이에요.</b></p>

  <div class="easy-box"><strong>🎁 이렇게 생각해 봐요</strong>
    <p>선물 상자를 포장지로 싼다고 해 봐요. 포장지가 얼마나 필요한지가 <b>겉넓이</b>예요. 그 상자 안에 쌓기나무를 가득 채우면 몇 개가 들어갈까요? 그 개수가 <b>부피</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (직육면체)</strong>
    <ol>
      <li>가로 3, 세로 4, 높이 2인 상자예요.</li>
      <li>바닥에 쌓기나무가 $3\times4=12$개 깔려요. 이게 <b>밑넓이</b>예요.</li>
      <li>그걸 높이 2층만큼 쌓으면 $12\times2=24$개예요. 부피는 24예요.</li>
    </ol>
    <p>이것이 기둥의 부피 공식 <b>(밑넓이) × (높이)</b>예요. 원기둥도 같아요. 밑면이 원이라서 밑넓이가 $\pi\times r\times r$ 일 뿐이에요.</p>
    <p>뿔은 같은 밑면, 같은 높이의 기둥의 <b>딱 $\dfrac13$</b>이에요. 뿔 모양 그릇에 물을 가득 담아 기둥 모양 그릇에 3번 부으면 가득 차요. 예) 밑넓이 6, 높이 3인 뿔: $\dfrac13\times6\times3=6$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>밑넓이</b>: 바닥 면의 넓이</li>
      <li><b>옆넓이</b>: 옆면을 쭉 펼친 넓이</li>
      <li><b>전개도</b>: 입체를 가위로 잘라 평평하게 펼친 그림</li>
      <li><b>구</b>: 공 모양. 부피 $\dfrac43\pi r^3$, 겉넓이 $4\pi r^2$ (r은 반지름)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>기둥의 부피 = 밑넓이 × 높이</li>
      <li>뿔의 부피 = 밑넓이 × 높이 × $\dfrac13$</li>
      <li>기둥의 겉넓이 = 밑넓이 × 2 + 옆넓이</li>
      <li>원기둥의 옆면을 펼치면 직사각형이고, 가로는 밑면 원의 둘레 $2\pi r$ 예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>뿔의 부피에서 $\dfrac13$ 을 빼먹기 쉬워요. 그리고 단위가 달라요. 겉넓이는 $\text{cm}^2$ (제곱), 부피는 $\text{cm}^3$ (세제곱)이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 가로 2, 세로 3, 높이 4인 직육면체의 부피는?</summary><div class="easy-a">$2\times3\times4=24$ <b>답 24</b></div></details>
    <details class="easy-q"><summary>② 밑면이 한 변 3인 정사각형이고 높이가 4인 사각뿔의 부피는?</summary><div class="easy-a">밑넓이 $3\times3=9$. $\dfrac13\times9\times4=12$ <b>답 12</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>복잡한 모양은 쉬운 모양으로 쪼개서 더하거나 빼요!</b></p>

  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>레고 블록 두 개를 붙이면 전체 크기는 둘을 <b>더한 것</b>이에요. 치즈에 구멍을 뚫으면 <b>뺀 것</b>이고요. 부피는 이렇게 더하고 빼면 돼요.</p>
    <p>하지만 겉넓이는 달라요. 블록을 붙이면 붙은 면은 안으로 숨어서 <b>겉에서 안 보이니까 세지 않아요.</b></p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>한 모서리가 2인 정육면체 2개를 붙여요.</li>
      <li>정육면체 하나의 부피는 $2\times2\times2=8$ 이니까 전체 부피는 $8+8=16$ 이에요.</li>
      <li>겉넓이: 정육면체 하나의 겉은 6면 × 넓이 4 $=24$ 예요. 두 개면 48인데, 붙은 면 2개(넓이 4씩)는 안 보여요. $48-8=40$ 이에요.</li>
    </ol>
    <p>예) 한 모서리가 5인 정육면체(부피 125)에 가로·세로 1, 높이 5로 구멍을 뚫으면 $125-5=120$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>합성 입체</b>: 두 개 이상의 입체를 붙이거나 파내서 만든 입체</li>
      <li><b>접착면</b>: 두 입체가 붙은 면 (겉에서 보이지 않아요)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>부피: 붙이면 더하고, 파내면 빼요.</li>
      <li>겉넓이: 겉에서 보이는 면만 더해요.</li>
      <li>구멍을 뚫으면 구멍 안쪽 벽도 겉면이에요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>겉넓이를 구할 때 붙은 면을 빼먹지 않고 그냥 다 더하면 틀려요. 그리고 구멍 안쪽 면을 세는 것도 잊지 마세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 부피가 10인 상자와 부피가 6인 상자를 붙이면 전체 부피는?</summary><div class="easy-a">$10+6=16$ <b>답 16</b></div></details>
    <details class="easy-q"><summary>② 부피가 50인 덩어리에서 부피 8만큼 파내면 남는 부피는?</summary><div class="easy-a">$50-8=42$ <b>답 42</b></div></details>
  </div>
</div>`
  ];
})();

  

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['statistics'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>점수를 "앞의 숫자(줄기)"와 "뒤의 숫자(잎)"로 쪼개서 나무처럼 정리한 그림이에요!</b></p>

  <div class="easy-box"><strong>🌳 이렇게 생각해 봐요</strong>
    <p>나무에는 굵은 <b>줄기</b>가 있고, 줄기에 <b>잎</b>이 달려 있죠? 점수를 이렇게 나눠요.</p>
    <p>$63$ 점이면 앞의 숫자 $6$ 은 줄기, 뒤의 숫자 $3$ 은 잎이에요. 같은 줄기(예: 60점대)에 달린 잎들을 한 줄에 모아 적어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>점수가 $52,\ 55,\ 63,\ 67,\ 61$ 이라고 해 봐요.</li>
      <li>줄기(십의 자리)를 위에서 아래로 써요: $5$, $6$</li>
      <li>줄기 $5$ 옆에는 잎 $2,\ 5$ 를 작은 수부터 써요.</li>
      <li>줄기 $6$ 옆에는 잎 $1,\ 3,\ 7$ 을 작은 수부터 써요.</li>
      <li>마지막에 읽는 방법을 꼭 적어요: "$6\,|\,3$ 은 $63$ 점"</li>
    </ol>
    <p>예) 같은 점수가 두 명이면 잎을 <b>두 번</b> 써요. 71점이 두 명이면 줄기 $7$ 옆에 $1\ 1$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>변량</b>: 조사해서 얻은 값 하나하나 (점수, 키 같은 것)</li>
      <li><b>줄기</b>: 점수의 앞부분 (십의 자리 숫자)</li>
      <li><b>잎</b>: 점수의 뒷부분 (일의 자리 숫자)</li>
      <li><b>평균</b>: 전부 더한 다음 사람 수로 나눈 값. 모두에게 똑같이 나눠 주면 한 명이 받는 양이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>잎의 개수를 모두 세면 전체 사람 수예요.</li>
      <li>잎은 작은 수부터 차례로, 같은 값도 빠짐없이 써요.</li>
      <li>그림 아래에 "읽는 방법"을 꼭 적어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>사람 수는 <b>줄기의 개수가 아니라 잎의 개수</b>예요. 줄기는 그냥 점수대(50점대, 60점대)를 알려 주는 이름표예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 줄기 $7$ 에 잎이 $1,\ 4,\ 4$ 이면 어떤 점수들일까요?</summary><div class="easy-a">줄기 7 + 잎 1 → 71, 줄기 7 + 잎 4 → 74 (두 번). 점수는 <b>71, 74, 74</b>점, 모두 3명이에요.</div></details>
    <details class="easy-q"><summary>② 줄기 5 에 잎 3개, 줄기 6 에 잎 4개, 줄기 7 에 잎 2개이면 전체는 몇 명?</summary><div class="easy-a">잎을 모두 세요: 3+4+2=<b>9명</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>점수를 "10점씩 칸"으로 나누고, 칸마다 몇 명인지 세어 적은 표예요!</b></p>

  <div class="easy-box"><strong>🏫 이렇게 생각해 봐요</strong>
    <p>학교에서 반 친구 $20$ 명의 점수를 모두 적으면 너무 길어요. 그래서 "40점대 몇 명, 50점대 몇 명…"처럼 <b>칸으로 묶어서 사람 수만</b> 세요. 그러면 한눈에 보기 쉬워요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>점수를 칸으로 나눠요: $40$ 이상 $50$ 미만, $50$ 이상 $60$ 미만, …</li>
      <li>점수를 하나씩 보면서 어느 칸에 들어가는지 확인해요.</li>
      <li>칸마다 사람 수를 세어 적어요. 이 사람 수가 <b>도수</b>예요.</li>
      <li>도수를 모두 더해서 전체 사람 수와 같은지 확인해요.</li>
    </ol>
    <p>예) 점수가 $42,\ 55,\ 58,\ 61,\ 63$ 이면 40점대 1명, 50점대 2명, 60점대 2명이에요. 합: $1+2+2=5$ (명) ✓</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>계급</b>: 점수를 묶은 칸 (예: 60점 이상 70점 미만)</li>
      <li><b>계급의 크기</b>: 칸 하나의 너비. $70-60=10$ 이면 크기는 $10$ 이에요.</li>
      <li><b>도수</b>: 그 칸에 들어간 사람 수</li>
      <li><b>계급값</b>: 칸의 한가운데 값. 60~70 칸이면 $\dfrac{60+70}{2}=65$ 예요.</li>
      <li><b>이상 / 미만</b>: 이상은 그 수를 <b>포함</b>, 미만은 그 수를 <b>포함하지 않아요</b>. (70점은 60 이상 70 미만 칸이 아니라 70 이상 칸이에요.)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>도수를 모두 더하면 전체 사람 수와 같아야 해요.</li>
      <li>계급의 크기는 모든 칸이 똑같아요.</li>
      <li>계급값은 칸의 가운데 = (양 끝 값의 합) ÷ 2</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"계급의 개수"는 칸이 몇 개인지이고, "도수"는 그 칸 안에 사람이 몇 명인지예요. 칸의 수와 사람 수는 달라요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 80 이상 90 미만 칸의 계급값은?</summary><div class="easy-a">(80+90)÷2=170÷2=<b>85</b>!</div></details>
    <details class="easy-q"><summary>② 전체 30명이고 도수가 $5,\ 8,\ 10,\ A$ 일 때 $A$ 는?</summary><div class="easy-a">5+8+10=23, 30−23=<b>7</b>. 그래서 A는 7명이에요.</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>도수분포표의 사람 수를 "막대 높이"로 그린 그림이 히스토그램, 막대 윗부분을 점으로 이어 만든 선이 도수분포다각형이에요!</b></p>

  <div class="easy-box"><strong>📊 이렇게 생각해 봐요</strong>
    <p>블록을 쌓는다고 생각해 봐요. 60점대 칸에 친구가 $9$ 명이면 블록을 $9$ 개 높이로 쌓아요. 칸마다 블록 탑을 옆으로 붙여 놓으면 <b>히스토그램</b>이에요.</p>
    <p>그다음 탑 윗면의 <b>가운데</b>에 점을 찍고 점들을 선으로 이으면 <b>도수분포다각형</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>가로 줄에는 점수 칸(계급), 세로 줄에는 사람 수(도수)를 써요.</li>
      <li>칸마다 사람 수만큼 높이의 막대를 그려요. 막대 사이는 <b>붙여서</b> 그려요.</li>
      <li>각 막대 윗변의 가운데(=계급값 자리)에 점을 찍어요.</li>
      <li>점들을 선으로 이어요. 양 끝에는 도수가 $0$ 인 칸이 하나씩 더 있다고 보고 가로줄까지 이어 줘요.</li>
    </ol>
    <p>예) 도수가 $3,\ 6,\ 9,\ 5,\ 2$ 이면 막대 높이는 3칸, 6칸, 9칸, 5칸, 2칸이에요. 가장 높은 막대는 9칸이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>히스토그램</b>: 막대를 붙여서 그린 그래프</li>
      <li><b>도수분포다각형</b>: 막대 윗부분 가운데 점들을 이은 꺾은선 그래프</li>
      <li><b>다각형</b>: 선으로 둘러싸인 모양. 여러 개의 꺾이는 선이라는 뜻이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>막대가 높을수록 그 칸에 사람이 많아요.</li>
      <li>히스토그램은 막대를 붙이고, 다각형은 가운데 점을 이어요.</li>
      <li>막대 높이를 모두 더하면 전체 사람 수예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>막대그래프는 막대 사이가 떨어져 있지만, 히스토그램은 막대가 <b>딱 붙어 있어요</b>. 점수 칸이 끊기지 않고 이어지기 때문이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 막대 높이가 $2,\ 5,\ 7,\ 4,\ 2$ 이면 전체 몇 명일까요?</summary><div class="easy-a">2+5=7, 7+7=14, 14+4=18, 18+2=<b>20명</b>!</div></details>
    <details class="easy-q"><summary>② 위 그림에서 가장 사람이 많은 칸은 몇 번째 칸?</summary><div class="easy-a">가장 높은 막대인 7명 칸이에요. <b>세 번째 칸</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>상대도수는 "전체 중에서 몇 분의 몇이야?"를 나타내는 수예요!</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>피자가 $10$ 조각인데 내가 $2$ 조각을 먹었어요. 전체의 $\dfrac{2}{10}=0.2$ 를 먹은 거예요. 이 $0.2$ 가 바로 상대도수와 같은 생각이에요.</p>
    <p>반이 다르면 학생 수도 달라서 사람 수만 보면 공평하지 않아요. 이때 "전체 중 몇 분의 몇"으로 바꾸면 공평하게 비교할 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>그 칸의 사람 수(도수)를 찾아요.</li>
      <li>전체 사람 수를 찾아요.</li>
      <li>(칸의 사람 수) ÷ (전체 사람 수) 를 계산해요.</li>
    </ol>
    <p>예) 전체 $20$ 명 중 $60$ 점대가 $5$ 명이면 $5\div20=0.25$ 예요. 백분율로는 $0.25\times100=25\%$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>상대도수</b>: (그 칸의 도수) ÷ (전체 도수)</li>
      <li><b>백분율(%)</b>: 전체를 $100$ 으로 봤을 때의 크기. $0.25$ 는 $25\%$ 예요.</li>
      <li><b>비교</b>: 두 가지를 견주어 보는 것</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>상대도수를 모두 더하면 항상 $1$ 이에요. (전체 = 피자 한 판!)</li>
      <li>상대도수 $\times100$ 이 백분율이에요.</li>
      <li>사람 수가 다른 두 집단은 상대도수로 비교해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$A$ 반은 $6$ 명, $B$ 반은 $8$ 명이라고 B반이 더 많다고 할 수는 없어요. A반이 $20$ 명, B반이 $40$ 명이면 $\dfrac{6}{20}=0.3$ 이고 $\dfrac{8}{40}=0.2$ 라서 A반 비율이 더 높아요. <b>전체 수가 다르면 상대도수로 비교해요.</b></p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 전체 $40$ 명 중 어떤 칸이 $10$ 명이면 상대도수는?</summary><div class="easy-a">10÷40=<b>0.25</b> (25%)!</div></details>
    <details class="easy-q"><summary>② 상대도수가 $0.1,\ 0.3,\ 0.4,\ A$ 일 때 $A$ 는?</summary><div class="easy-a">합이 1이어야 해요. 0.1+0.3+0.4=0.8, 1−0.8=<b>0.2</b>!</div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>대푯값은 "여러 숫자를 대표하는 숫자 하나"예요! 평균, 중앙값, 최빈값 세 가지가 있어요.</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>친구 $3$ 명이 사탕을 $2$ 개, $4$ 개, $6$ 개 가지고 있어요. 모두 모아서 똑같이 나누면 몇 개씩일까요? $2+4+6=12$ 개를 $3$ 명이 나누니까 $4$ 개씩이에요. 이 $4$ 가 <b>평균</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>평균</b>: 모두 더하고 개수로 나눠요. $2,\ 4,\ 6$ → $12\div3=4$</li>
      <li><b>중앙값</b>: 작은 수부터 줄을 세우고 <b>한가운데</b> 있는 수. $2,\ 4,\ 6$ 의 가운데는 $4$</li>
      <li>개수가 짝수이면 가운데 두 수를 더해서 $2$ 로 나눠요. $2,\ 4,\ 6,\ 8$ → $\dfrac{4+6}{2}=5$</li>
      <li><b>최빈값</b>: 가장 많이 나온 수. $1,\ 3,\ 3,\ 5$ 에서는 $3$ 이 두 번이라 최빈값은 $3$</li>
    </ol>
    <p>예) $1,\ 2,\ 2,\ 3,\ 12$ → 평균 $=\dfrac{20}{5}=4$, 중앙값 $=2$, 최빈값 $=2$. 큰 수 $12$ 때문에 평균만 커졌어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>대푯값</b>: 자료 전체를 대표하는 값</li>
      <li><b>평균</b>: 전부 더하고 개수로 나눈 값</li>
      <li><b>중앙값</b>: 크기 순서로 놓았을 때 한가운데 값</li>
      <li><b>최빈값</b>: 가장 많이 나온 값 (자주 나온 값)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>중앙값은 <b>먼저 크기순으로 줄을 세워야</b> 해요.</li>
      <li>개수가 짝수이면 가운데 두 수의 평균이에요.</li>
      <li>최빈값은 여러 개일 수도 있고, 모두 한 번씩이면 없어요.</li>
      <li>아주 큰 값이나 아주 작은 값이 있으면 평균이 크게 변해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$7,\ 1,\ 5$ 의 중앙값을 $1$ 이라고 하면 안 돼요! 먼저 $1,\ 5,\ 7$ 로 줄을 세워야 해요. 그러면 가운데는 $5$ 예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3,\ 5,\ 7,\ 9$ 의 평균과 중앙값은?</summary><div class="easy-a">평균: 3+5+7+9=24, 24÷4=<b>6</b>. 중앙값: 가운데 두 수 5, 7 → (5+7)÷2=<b>6</b>!</div></details>
    <details class="easy-q"><summary>② $2,\ 4,\ 4,\ 6,\ 4,\ 8$ 의 최빈값은?</summary><div class="easy-a">4가 세 번 나왔어요. 최빈값은 <b>4</b>!</div></details>
  </div>
</div>`
  ];
})();

  

/* 중1 문제 생성기 ① 소인수분해 · 정수와 유리수 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, fadd, fsub, fmul, fdiv, ftex, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const primesIn = (a, b) => { const o = []; for (let i = a; i <= b; i++) if (isPrime(i)) o.push(i); return o; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const factor = n => { const o = []; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } if (n > 1) o.push([n, 1]); return o; };
  const pw = (p, e) => e === 1 ? `${p}` : `${p}^{${e}}`;
  const ftx = n => factor(n).map(([p, e]) => pw(p, e)).join('\\times ');
  const ftxList = fl => fl.filter(([, e]) => e > 0).map(([p, e]) => pw(p, e)).join('\\times ') || '1';
  const divisors = n => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
  const tau = n => factor(n).reduce((s, [, e]) => s * (e + 1), 1);
  const modpow = (b, e, m) => Number((BigInt(b) ** BigInt(e)) % BigInt(m));
  const sqfree = n => factor(n).reduce((s, [p, e]) => s * (e % 2 ? p : 1), 1);
  const lcmAll = a => a.reduce(lcm, 1);
  const gcdAll = a => a.reduce(gcd, 0);
  const join = a => a.join(',\\ ');
  const sgn = n => n < 0 ? `-${-n}` : `${n}`;                 // 부호 있는 정수 표기
  const sp = n => n < 0 ? `(-${-n})` : `(+${n})`;              // (+3) (-3)
  const pp = n => n < 0 ? `(${n})` : `${n}`;                   // 음수만 괄호
  const fp = f => f.n < 0 ? `(${ftex(f)})` : ftex(f);          // 분수 괄호
  const fsp = f => f.n < 0 ? `(${ftex(f)})` : `(+${ftex(f)})`;
  const dec = k => { const s = (abs(k) / 10).toFixed(1); return (k < 0 ? '-' : '') + s; };  // 십분의 k → 소수
  const dsp = k => k < 0 ? `(-${(abs(k) / 10).toFixed(1)})` : `(+${(k / 10).toFixed(1)})`;
  const dp = k => k < 0 ? `(${dec(k)})` : dec(k);
  const fr = (n, d) => F(n, d);
  const FP = f => f.n < 0 ? `-\\frac{${-f.n}}{${f.d}}` : `\\frac{${f.n}}{${f.d}}`; // 항상 분수꼴(약분 후 정수면 정수)

  /* 약수·배수 값 → 소인수분해 풀이 문장 */
  const factLine = n => r`$${n}=${ftx(n)}$`;

  /* ═════════════════ 1. 소인수분해 ═════════════════ */

  /* ───── 0. 소수와 합성수, 거듭제곱 ───── */
  const A0 = {
    1: [
      () => {
        const pr = pick(primesIn(2, 61));
        const comps = shuffle([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27, 28, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 77, 81, 91].filter(x => x !== pr)).slice(0, 3);
        const nums = shuffle([pr, ...comps]);
        return { q: r`다음 네 수 $${join(nums)}$ 중 소수인 것을 구하시오.`,
          a: sol([r`소수는 약수가 $1$ 과 자기 자신뿐인 수입니다.`, ...comps.map(c => { const d = divisors(c).filter(x => x > 1 && x < c)[0]; return r`$${c}=${d}\times${c / d}$ 이므로 합성수`; }), r`$${pr}$ 의 약수는 $1,\ ${pr}$ 뿐입니다.`], pr) };
      },
      () => {
        const a = R(1, 20), b = a + R(10, 25), ps = primesIn(a, b);
        return { q: r`$${a}$ 이상 $${b}$ 이하의 자연수 중 소수는 모두 몇 개인지 구하시오.`,
          a: sol([r`소수를 차례로 찾으면 $${join(ps)}$`], ps.length) };
      },
      () => {
        const [p, q] = distinct(2, 7, 2, true), e1 = R(2, 5), e2 = R(2, 4);
        const t = (x, e) => Array(e).fill(x).join('\\times ');
        return { q: r`$${t(p, e1)}\times ${t(q, e2)}$ 을 거듭제곱을 사용하여 나타내시오.`,
          a: sol([r`같은 수를 곱한 횟수를 지수로 씁니다. $${p}$ 를 ${e1}번, $${q}$ 를 ${e2}번 곱했습니다.`], `${pw(p, e1)}\\times ${pw(q, e2)}`) };
      },
      () => {
        const b = pick([2, 3, 4, 5, 6]), e = R(2, 4), v = b ** e;
        return { q: r`$${b}^{${e}}$ 의 값을 구하시오.`,
          a: sol([r`$${b}^{${e}}=${Array(e).fill(b).join('\\times ')}=${v}$`], v) };
      },
      () => {
        const a = R(1, 4), b = R(1, 3), c = R(1, 2), v = 2 ** a * 3 ** b * 5 ** c;
        return { q: r`$2^{${a}}\times3^{${b}}\times5^{${c}}$ 의 값을 구하시오.`,
          a: sol([r`$2^{${a}}=${2 ** a},\ 3^{${b}}=${3 ** b},\ 5^{${c}}=${5 ** c}$ 이므로 곱하면 $${2 ** a}\times${3 ** b}\times${5 ** c}=${v}$`], v) };
      }
    ],
    2: [
      () => {
        const b = pick([2, 3, 7, 8]), n = R(11, 99), d = modpow(b, n, 10);
        const cyc = []; for (let i = 1; i <= 4; i++) cyc.push(modpow(b, i, 10));
        return { q: r`$${b}^{${n}}$ 의 일의 자리 숫자를 구하시오.`,
          a: sol([r`$${b}$ 를 거듭제곱하면 일의 자리 숫자가 $${join(cyc)}$ 순서로 $4$ 개씩 반복됩니다.`, r`$${n}\div4$ 의 나머지는 $${n % 4}$ 이므로 ${n % 4 === 0 ? '네 번째' : `${n % 4}번째`} 숫자입니다.`], d) };
      },
      () => {
        const a = R(20, 50), b = a + R(15, 30), ps = primesIn(a, b);
        return { q: r`$${a}$ 이상 $${b}$ 이하의 자연수 중 소수는 모두 몇 개인지 구하시오.`,
          a: sol([r`소수를 차례로 찾으면 $${join(ps)}$`], ps.length) };
      },
      () => {
        const n = 2 * R(6, 20); let c = 0; const ps = [];
        for (const p of primesIn(2, n)) if (p <= n - p && isPrime(n - p)) { c++; ps.push(`${n}=${p}+${n - p}`); }
        return { q: r`$${n}$ 을 두 소수의 합으로 나타내는 방법은 모두 몇 가지인지 구하시오. (단, $3+5$ 와 $5+3$ 은 같은 방법으로 본다.)`,
          a: sol([r`가능한 경우: $${ps.join(',\\ ')}$`], c) };
      },
      () => {
        const n = R(30, 200), p = primesIn(2, n).pop();
        return { q: r`$${n}$ 이하의 자연수 중 가장 큰 소수를 구하시오.`,
          a: sol([r`$${n}$ 부터 아래로 내려가며 소수인지 확인합니다.`], p) };
      },
      () => {
        const [p, q] = pick([[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5], [1, 4], [4, 5], [2, 7], [3, 7]]), n = R(2, 4);
        return { q: r`$\left(\dfrac{${p}}{${q}}\right)^{${n}}$ 의 값을 구하시오.`,
          a: sol([r`분자와 분모를 각각 거듭제곱합니다. $\dfrac{${p}^{${n}}}{${q}^{${n}}}=\dfrac{${p ** n}}{${q ** n}}$`], FP(F(p ** n, q ** n))) };
      }
    ],
    3: [
      () => {
        const N = pick([9, 11, 15, 17, 21, 23, 29, 31, 33, 37, 41, 43, 47, 51, 53, 57, 59, 63, 67, 71, 73, 77, 81, 83, 87, 91, 95, 97, 99, 101].filter(x => isPrime(x - 2)));
        return { q: r`두 소수 $a,\ b$ 의 합이 $${N}$ 일 때, $a\times b$ 의 값을 구하시오.`,
          a: sol([r`합 $${N}$ 이 홀수이므로 두 소수 중 하나는 짝수입니다. 짝수인 소수는 $2$ 뿐이므로 한 수는 $2$ 입니다.`, r`다른 수는 $${N}-2=${N - 2}$ (소수), 따라서 $2\times${N - 2}=${2 * (N - 2)}$`], 2 * (N - 2)) };
      },
      () => {
        const n = R(20, 80), c = n - 1 - primesIn(2, n).length;
        return { q: r`$${n}$ 이하의 자연수 중 합성수는 모두 몇 개인지 구하시오.`,
          a: sol([r`$1$ 은 소수도 합성수도 아닙니다. $2$ 부터 $${n}$ 까지는 $${n - 1}$ 개이고, 소수가 $${primesIn(2, n).length}$ 개이므로`, r`합성수 $=${n - 1}-${primesIn(2, n).length}=${c}$`], c) };
      },
      () => {
        const [p, q] = distinct(0, 5, 2).map(i => [2, 3, 4, 7, 8, 9][i]), a = R(20, 99), b = R(20, 99), v = (modpow(p, a, 10) + modpow(q, b, 10)) % 10;
        return { q: r`$${p}^{${a}}+${q}^{${b}}$ 의 일의 자리 숫자를 구하시오.`,
          a: sol([r`$${p}^{${a}}$ 의 일의 자리 숫자는 $${modpow(p, a, 10)}$, $${q}^{${b}}$ 의 일의 자리 숫자는 $${modpow(q, b, 10)}$ (각각 규칙적으로 반복됩니다.)`, r`일의 자리끼리 더하면 $${modpow(p, a, 10) + modpow(q, b, 10)}$ 이므로 일의 자리는 $${v}$`], v) };
      },
      () => {
        const a = R(6, 14), b = R(2, a - 2), v = String(2n ** BigInt(a) * 5n ** BigInt(b)).length;
        return { q: r`$2^{${a}}\times5^{${b}}$ 은 몇 자리 자연수인지 구하시오.`,
          a: sol([r`$2^{${a}}\times5^{${b}}=2^{${a - b}}\times(2\times5)^{${b}}=${2 ** (a - b)}\times10^{${b}}$`, r`$${2 ** (a - b)}$ 는 ${String(2 ** (a - b)).length}자리 수이고 뒤에 $0$ 이 ${b}개 붙으므로 ${String(2 ** (a - b)).length}+${b}`], v) };
      },
      () => {
        const n = R(20, 100), c = primesIn(2, n).length - 1;
        return { q: r`$${n}$ 이하의 소수 중 홀수인 것은 모두 몇 개인지 구하시오.`,
          a: sol([r`소수는 $${join(primesIn(2, n))}$ 이고, 이 중 짝수인 소수는 $2$ 뿐입니다.`], c) };
      }
    ]
  };

  /* ───── 1. 소인수분해 ───── */
  const mkNum = (maxN, minN, ps) => { for (;;) { const k = R(2, 3); let n = 1; for (let i = 0; i < k + R(0, 2); i++) n *= pick(ps); if (n >= minN && n <= maxN && !isPrime(n)) return n; } };
  const A1 = {
    1: [
      () => { const n = mkNum(300, 12, [2, 3, 5, 7]);
        return { q: r`$${n}$ 을 소인수분해하시오.`, a: sol([r`작은 소수부터 차례로 나눕니다.`, ...(() => { const o = []; let m = n; for (const [p, e] of factor(n)) for (let i = 0; i < e; i++) { o.push(r`$${m}\div${p}=${m / p}$`); m /= p; } return o; })()], ftx(n)) }; },
      () => { const n = mkNum(300, 12, [2, 3, 5, 7, 11]);
        return { q: r`$${n}$ 의 소인수를 모두 구하시오.`, a: sol([factLine(n), r`소인수는 소인수분해에서 나타난 소수입니다.`], join(factor(n).map(x => x[0]))) }; },
      () => { const p = pick([2, 3, 5]), q = pick([3, 5, 7].filter(x => x !== p)), a = R(1, 4), b = R(1, 3), n = p ** a * q ** b;
        return { q: r`$${n}$ 의 약수의 개수를 구하시오.`, a: sol([factLine(n), r`약수의 개수는 (각 지수 $+1$) 의 곱: $(${a}+1)\times(${b}+1)=${(a + 1) * (b + 1)}$`], (a + 1) * (b + 1)) }; },
      () => { const a = R(1, 5), b = R(1, 4), n = 2 ** a * 3 ** b;
        return { q: r`$${n}$ 을 소인수분해하면 $2^{a}\times3^{b}$ 이다. 자연수 $a,\ b$ 에 대하여 $a+b$ 의 값을 구하시오.`,
          a: sol([r`$${n}=2^{${a}}\times3^{${b}}$ 이므로 $a=${a},\ b=${b}$`], a + b) }; },
      () => { const n = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60]), ds = divisors(n);
        return { q: r`$${n}$ 의 약수를 모두 구하시오.`, a: sol([factLine(n), r`곱해서 $${n}$ 이 되는 수끼리 짝지으면 $${divisors(n).filter(d => d * d <= n).map(d => `${d}\\times${n / d}`).join(',\\ ')}$`], join(ds)) }; }
    ],
    2: [
      () => { const e = [R(1, 4), R(1, 3), R(1, 2)], v = 2 ** e[0] * 3 ** e[1] * 5 ** e[2], form = R(0, 1);
        const t = tau(v);
        return form ? { q: r`$2^{${e[0]}}\times3^{${e[1]}}\times5^{${e[2]}}$ 의 약수의 개수를 구하시오.`, a: sol([r`$(${e[0]}+1)\times(${e[1]}+1)\times(${e[2]}+1)=${t}$`], t) }
          : { q: r`$${v}$ 의 약수의 개수를 구하시오.`, a: sol([factLine(v), r`$(${e[0]}+1)\times(${e[1]}+1)\times(${e[2]}+1)=${t}$`], t) }; },
      () => { let n; do { n = R(8, 200); } while (isSq(n));
        const s = sqfree(n);
        return { q: r`$${n}$ 에 가능한 한 작은 자연수 $x$ 를 곱하여 어떤 자연수의 제곱이 되게 하려고 한다. $x$ 의 값을 구하시오.`,
          a: sol([factLine(n), r`제곱수가 되려면 모든 소수의 지수가 짝수여야 합니다. 지수가 홀수인 소수를 한 번씩 더 곱하면 되므로 $x=${s}$`, r`확인: $${n}\times${s}=${n * s}=${Math.round(Math.sqrt(n * s))}^2$`], s) }; },
      () => { let n; do { n = R(100, 999); } while (isPrime(n));
        const t = tau(n);
        return { q: r`$${n}$ 의 약수의 개수를 구하시오.`, a: sol([factLine(n), r`약수의 개수 $=${factor(n).map(([, e]) => `(${e}+1)`).join('\\times')}=${t}$`], t) }; },
      () => { const a = R(1, 4), b = R(1, 3), p = pick([3, 5, 7]), n = 2 ** a * p ** b, odd = R(0, 1);
        const c = divisors(n).filter(d => (d % 2 === 1) === !!odd).length;
        return { q: r`$${n}$ 의 약수 중 ${odd ? '홀수' : '짝수'}는 모두 몇 개인지 구하시오.`,
          a: sol([factLine(n), odd ? r`홀수인 약수는 $2$ 를 포함하지 않는 약수이므로 $${pw(p, b)}$ 의 약수와 같습니다: $${b}+1=${c}$` : r`전체 약수 $(${a}+1)(${b}+1)=${(a + 1) * (b + 1)}$ 에서 홀수인 약수 $${b + 1}$ 개를 빼면 $${c}$`], c) }; },
      () => { const a = R(1, 3), b = R(1, 3), c = R(1, 2), n = 2 ** a * 3 ** b * 5 ** c, cnt = divisors(n).filter(d => d % 3 === 0).length;
        return { q: r`$${n}$ 의 약수 중 $3$ 의 배수는 모두 몇 개인지 구하시오.`,
          a: sol([factLine(n), r`$3$ 의 배수인 약수는 $3$ 이 적어도 한 번 곱해진 약수입니다. $3$ 의 지수를 $1\sim${b}$ 중에서 고르면 $${b}$ 가지, 나머지는 $(${a}+1)(${c}+1)=${(a + 1) * (c + 1)}$ 가지`, r`$${b}\times${(a + 1) * (c + 1)}=${cnt}$`], cnt) }; }
    ],
    3: [
      () => { const k = pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24]); let n = 1; while (tau(n) !== k) n++;
        return { q: r`약수의 개수가 $${k}$ 개인 자연수 중 가장 작은 수를 구하시오.`,
          a: sol([r`약수의 개수 $${k}$ 를 곱셈으로 나타내면 가능한 지수 조합을 따져 볼 수 있습니다. 작은 소수에 큰 지수를 줄수록 수가 작아집니다.`, r`가장 작은 수는 $${ftx(n)}=${n}$ (약수 $${tau(n)}$ 개)`], n) }; },
      () => { const k = pick([3, 4, 6, 8, 9, 10, 12]), lo = pick([10, 20, 30]), hi = pick([60, 80, 99]), big = R(0, 1);
        const c = []; for (let n = lo; n <= hi; n++) if (tau(n) === k) c.push(n);
        if (!c.length) return null;
        const v = big ? Math.max(...c) : Math.min(...c);
        return { q: r`$${lo}$ 이상 $${hi}$ 이하의 자연수 중 약수가 $${k}$ 개인 수 가운데 가장 ${big ? '큰' : '작은'} 수를 구하시오.`,
          a: sol([r`조건에 맞는 수는 $${join(c)}$`], v) }; },
      () => { const p = pick([3, 5, 7]), x = R(2, 9), type = R(0, 1);
        if (type) { const q2 = pick([3, 5, 7]), pe = R(1, 3), n = 2 ** x * q2 ** pe, k = tau(n);
          return { q: r`$2^{x}\times${pw(q2, pe)}$ 의 약수의 개수가 $${k}$ 개일 때, 자연수 $x$ 의 값을 구하시오.`, a: sol([r`약수의 개수는 $(x+1)\times(${pe}+1)=${k}$`, r`$x+1=${k / (pe + 1)}$ 이므로 $x=${x}$`], x) }; }
        const k = 2 * (x + 1);
        return { q: r`$2^{x}\times${p}$ 의 약수의 개수가 $${k}$ 개일 때, 자연수 $x$ 의 값을 구하시오.`, a: sol([r`약수의 개수는 $(x+1)\times(1+1)=${k}$`, r`$x+1=${k / 2}$ 이므로 $x=${x}$`], x) }; },
      () => { const N = R(30, 300), c = Math.floor(Math.sqrt(N)); let b = 0; for (let n = 1; n <= N; n++) if (tau(n) % 2 === 1) b++;
        return { q: r`$1$ 이상 $${N}$ 이하의 자연수 중 약수의 개수가 홀수인 수는 모두 몇 개인지 구하시오.`,
          a: sol([r`약수의 개수가 홀수인 수는 제곱수입니다. (약수가 짝을 이루지 못하는 약수가 있기 때문)`, r`$${N}$ 이하의 제곱수: $1^2,\ 2^2,\ \cdots,\ ${c}^2$ 이므로 $${b}$ 개`], b) }; },
      () => { const a = pick([2, 4, 5, 6, 8]), b = pick([1, 2, 3, 4, 5]), c = pick([1, 2, 3]), n = 2 ** a * 3 ** b * 5 ** c; let best = 1;
        for (let d = 1; d * d <= n; d++) if (n % (d * d) === 0) best = d * d;
        return { q: r`$${n}$ 의 약수 중 가장 큰 제곱수를 구하시오.`,
          a: sol([r`$${n}=2^{${a}}\times3^{${b}}\times5^{${c}}$`, r`제곱수가 되려면 지수가 모두 짝수여야 하므로 각 지수를 짝수로 내립니다: $2^{${a - a % 2}}\times3^{${b - b % 2}}\times5^{${c - c % 2}}=${best}$`], best) }; }
    ]
  };
  function isSq(n) { const s = Math.round(Math.sqrt(n)); return s * s === n; }

  /* ───── 2. 최대공약수와 최소공배수 ───── */
  const pairNums = (lo, hi) => { for (;;) { const g = R(2, 8), a = g * R(1, 8), b = g * R(1, 8); if (a !== b && a >= lo && b >= lo && a <= hi && b <= hi) return [a, b]; } };
  const gcdSteps = (nums, kind) => {
    const fs = nums.map(n => `$${n}=${ftx(n)}$`);
    const ps = [...new Set(nums.flatMap(n => factor(n).map(x => x[0])))].sort((a, b) => a - b);
    const ex = n => Object.fromEntries(factor(n));
    const cmb = ps.map(p => { const es = nums.map(n => ex(n)[p] || 0); return [p, kind === 'g' ? Math.min(...es) : Math.max(...es)]; });
    const val = cmb.reduce((s, [p, e]) => s * p ** e, 1);
    return [fs.join(',\\ '), r`${kind === 'g' ? '공통인 소수의 지수 중 작은 쪽' : '모든 소수의 지수 중 큰 쪽'}을 택해 곱합니다. $${ftxList(cmb)}=${val}$`, val];
  };
  const A2 = {
    1: [
      () => { const [a, b] = pairNums(6, 60), k = pick(['g', 'l']), [s1, s2, v] = gcdSteps([a, b], k);
        return { q: r`$${a}$ 와 $${b}$ 의 ${k === 'g' ? '최대공약수' : '최소공배수'}를 구하시오.`, a: sol([s1, s2], v) }; },
      () => { const [p, q, s] = [2, 3, 5], e = () => [R(0, 3), R(0, 3), R(0, 2)];
        let x, y; do { x = e(); y = e(); } while (x.every((v, i) => v === y[i]) || Math.min(...x.map((v, i) => Math.min(v, y[i]))) < 0 || x.map((v, i) => Math.min(v, y[i])).every(v => v === 0));
        const f = o => ftxList([[2, o[0]], [3, o[1]], [5, o[2]]]), k = pick(['g', 'l']);
        const m = x.map((v, i) => k === 'g' ? Math.min(v, y[i]) : Math.max(v, y[i])), val = m[0] === undefined ? 1 : 2 ** m[0] * 3 ** m[1] * 5 ** m[2];
        return { q: r`$${f(x)}$ 와 $${f(y)}$ 의 ${k === 'g' ? '최대공약수' : '최소공배수'}를 소인수분해한 꼴로 나타내시오.`,
          a: sol([r`소수별로 지수를 비교합니다. ${k === 'g' ? '작은 쪽' : '큰 쪽'}을 택하면 (2의 지수 $${m[0]}$, 3의 지수 $${m[1]}$, 5의 지수 $${m[2]}$)`], `${ftxList([[2, m[0]], [3, m[1]], [5, m[2]]])}=${val}`) }; },
      () => { const cands = [[8, 15], [9, 14], [12, 35], [10, 21], [16, 27], [6, 25], [14, 15], [18, 35], [20, 27], [22, 35]], bad = [[12, 18], [14, 21], [15, 25], [8, 20], [9, 27], [16, 24], [18, 30], [10, 35], [21, 28]];
        const good = pick(cands), others = shuffle(bad).slice(0, 3), all = shuffle([good, ...others]);
        return { q: r`다음 중 두 수가 서로소인 것을 고르시오. ${all.map(([a, b]) => `$(${a},\\ ${b})$`).join(', ')}`,
          a: sol(all.map(([a, b]) => r`$(${a},\ ${b})$ 의 최대공약수는 $${gcd(a, b)}$`), `(${good[0]},\\ ${good[1]})`) }; },
      () => { const [a, b] = pairNums(8, 40), g = gcd(a, b);
        return { q: r`$${a}$ 와 $${b}$ 의 공약수를 모두 구하시오.`, a: sol([r`공약수는 최대공약수의 약수입니다. 최대공약수는 $${g}$ 이므로`], join(divisors(g))) }; },
      () => { const [a, b] = pairNums(4, 24), l = lcm(a, b);
        return { q: r`$${a}$ 와 $${b}$ 의 공배수 중 가장 작은 수부터 세 개를 구하시오.`, a: sol([r`공배수는 최소공배수의 배수입니다. 최소공배수는 $${l}$ 이므로`], `${l},\\ ${2 * l},\\ ${3 * l}`) }; }
    ],
    2: [
      () => { for (;;) { const g = pick([2, 3, 4, 5, 6]), n = [g * R(1, 6), g * R(1, 6), g * R(1, 6)]; if (new Set(n).size < 3) continue; const k = pick(['g', 'l']), [s1, s2, v] = gcdSteps(n, k); if (v > 400) continue;
        return { q: r`세 수 $${n.join(',\\ ')}$ 의 ${k === 'g' ? '최대공약수' : '최소공배수'}를 구하시오.`, a: sol([s1, s2], v) }; } },
      () => { const e = () => [R(0, 3), R(0, 2), R(0, 2), R(0, 2)], f = o => ftxList([[2, o[0]], [3, o[1]], [5, o[2]], [7, o[3]]]);
        const x = e(), y = e(), m = x.map((v, i) => Math.max(v, y[i])), val = 2 ** m[0] * 3 ** m[1] * 5 ** m[2] * 7 ** m[3];
        if (m.every(v => v === 0) || x.every((v, i) => v === y[i])) return null;
        return { q: r`$${f(x)}$ 와 $${f(y)}$ 의 최소공배수를 소인수분해한 꼴로 나타내시오.`, a: sol([r`소수별로 지수가 큰 쪽을 택합니다.`], `${f(m)}=${val}`) }; },
      () => { const g = R(2, 9), m = R(2, 7), n = R(2, 7); if (m === n || gcd(m, n) !== 1) return null; const A = g * m, B = g * n, l = g * m * n;
        return { q: r`두 자연수 $A,\ B$ 의 최대공약수가 $${g}$, 최소공배수가 $${l}$ 이다. $A=${A}$ 일 때, $B$ 의 값을 구하시오.`,
          a: sol([r`(두 수의 곱) $=$ (최대공약수) $\times$ (최소공배수) 이므로 $${A}\times B=${g}\times${l}$`, r`$B=${g * l}\div${A}=${B}$`], B) }; },
      () => { const [a, b] = pairNums(6, 60), c = tau(gcd(a, b));
        return { q: r`$${a}$ 와 $${b}$ 의 공약수는 모두 몇 개인지 구하시오.`, a: sol([r`공약수는 최대공약수 $${gcd(a, b)}$ 의 약수와 같습니다.`, r`$${gcd(a, b)}=${ftx(gcd(a, b))}$ 이므로 약수는 $${c}$ 개`], c) }; },
      () => { const [a, b] = pairNums(4, 18), l = lcm(a, b), N = R(60, 300), c = Math.floor(N / l);
        return { q: r`$${a}$ 와 $${b}$ 의 공배수 중 $${N}$ 이하인 수는 모두 몇 개인지 구하시오.`, a: sol([r`최소공배수는 $${l}$ 이고 공배수는 그 배수입니다. $${N}\div${l}=${c}\cdots${N - c * l}$`], c) }; }
    ],
    3: [
      () => { for (;;) { const g = R(2, 8), m = R(1, 9), n = R(m + 1, 12); if (gcd(m, n) !== 1) continue; const A = g * m, B = g * n, l = g * m * n, S = A + B;
        return { q: r`두 자연수의 최대공약수가 $${g}$, 최소공배수가 $${l}$ 이고 두 수의 합이 $${S}$ 일 때, 두 수 중 큰 수를 구하시오.`,
          a: sol([r`두 수를 $${g}a,\ ${g}b$ ($a,\ b$ 는 서로소) 라 하면 $${g}ab=${l}$ 에서 $ab=${m * n}$, 합에서 $a+b=${S / g}$`, r`곱이 $${m * n}$, 합이 $${m + n}$ 인 서로소는 $${m},\ ${n}$ 이므로 큰 수는 $${g}\times${n}$`], B) }; } },
      () => { const g = [R(1, 3), R(1, 3)], lm = [g[0] + R(1, 2), g[1] + R(1, 2)]; // A=2^x*3^b1, B=2^a2*3^y
        const x = g[0], y = g[1];
        const gg = 2 ** x * 3 ** y, l = 2 ** lm[0] * 3 ** lm[1];
        return { q: r`두 수 $A=2^{x}\times3^{${lm[1]}}$, $B=2^{${lm[0]}}\times3^{y}$ 의 최대공약수가 $${ftxList([[2, x], [3, y]])}$, 최소공배수가 $${ftxList([[2, lm[0]], [3, lm[1]]])}$ 일 때, 자연수 $x,\ y$ 에 대하여 $x+y$ 의 값을 구하시오.`,
          a: sol([r`$2$ 의 지수: $x$ 와 $${lm[0]}$ 중 작은 쪽이 $${x}$ 이므로 $x=${x}$ ($x\lt${lm[0]}$ 이어야 합니다.)`, r`$3$ 의 지수: ${lm[1]} 와 $y$ 중 작은 쪽이 $${y}$ 이므로 $y=${y}$`], x + y) }; },
      () => { const a = R(3, 12), b = R(3, 12); if (a === b) return null; const l = lcm(a, b), c = Math.floor(99 / l) - Math.floor(9 / l);
        return { q: r`$${a}$ 와 $${b}$ 의 공배수 중 두 자리 자연수는 모두 몇 개인지 구하시오.`, a: sol([r`최소공배수 $${l}$ 의 배수 중 $10\sim99$ 인 수를 찾습니다. $99$ 이하는 ${Math.floor(99 / l)}개, $9$ 이하는 ${Math.floor(9 / l)}개이므로`], c) }; },
      () => { const M = R(6, 36), N = R(20, 60); let c = 0; for (let i = 1; i <= N; i++) if (gcd(i, M) === 1) c++;
        return { q: r`$1$ 이상 $${N}$ 이하의 자연수 중 $${M}$ 와 서로소인 수는 모두 몇 개인지 구하시오.`,
          a: sol([r`$${M}=${ftx(M)}$ 이므로 $${join(factor(M).map(x => x[0]))}$ 의 배수가 아닌 수가 서로소입니다.`], c) }; }
    ]
  };

  /* ───── 3. 최대공약수·최소공배수의 활용 ───── */
  const A3 = {
    1: [
      () => { const g = pick([4, 6, 8, 12, 15]), a = g * R(2, 5), b = g * R(2, 5); if (a === b) return null;
        return { q: r`가로 $${a}$ cm, 세로 $${b}$ cm 인 직사각형 모양의 종이를 빈틈없이 정사각형 모양의 타일로 채우려고 한다. 가장 큰 정사각형 타일의 한 변의 길이는 몇 cm 인지 구하시오.`,
          a: sol([r`타일의 한 변은 $${a}$ 와 $${b}$ 의 공약수이고, 가장 크려면 <strong>최대공약수</strong>`, r`$\gcd(${a},\ ${b})=${gcd(a, b)}$`], gcd(a, b)) }; },
      () => { const a = pick([6, 8, 10, 12, 15, 18, 20]), b = pick([9, 12, 14, 15, 16, 24]); if (a === b) return null; const l = lcm(a, b);
        return { q: r`A 버스는 $${a}$ 분마다, B 버스는 $${b}$ 분마다 출발한다. 두 버스가 동시에 출발한 후 처음으로 다시 동시에 출발하는 것은 몇 분 후인지 구하시오.`,
          a: sol([r`동시에 출발하는 시각은 $${a}$ 와 $${b}$ 의 공배수 → 처음 다시 만나는 것은 <strong>최소공배수</strong>`, r`$${l}$ 분 후`], l) }; },
      () => { const g = pick([3, 4, 5, 6, 8]), a = g * R(3, 8), b = g * R(2, 7); if (a === b || gcd(a / g, b / g) !== 1) return null;
        return { q: r`연필 $${a}$ 자루와 지우개 $${b}$ 개를 되도록 많은 학생에게 똑같이 나누어 주려고 한다. 학생은 최대 몇 명까지 나누어 줄 수 있는지 구하시오. (단, 남는 것이 없어야 한다.)`,
          a: sol([r`학생 수는 $${a}$ 와 $${b}$ 의 공약수 → 가장 많은 것은 <strong>최대공약수</strong> $${g}$`], g) }; },
      () => { const a = pick([12, 15, 18, 20, 24, 30]), b = pick([8, 9, 10, 14, 16, 21]); if (a === b) return null; const l = lcm(a, b);
        return { q: r`$${a}$ 일마다 도서관에 가는 민수와 $${b}$ 일마다 도서관에 가는 지아가 오늘 함께 도서관에 갔다. 두 사람이 다시 함께 도서관에 가는 것은 며칠 후인지 구하시오.`,
          a: sol([r`$${a}$ 와 $${b}$ 의 최소공배수는 $${l}$`], l) }; }
    ],
    2: [
      () => { const g = pick([2, 3, 4, 5, 6, 8]), a = g * R(3, 9), b = g * R(2, 8); if (a === b) return null; const G = gcd(a, b), c = (a / G) * (b / G);
        return { q: r`가로 $${a}$ cm, 세로 $${b}$ cm 인 직사각형 모양의 종이에 가장 큰 정사각형 모양의 타일을 빈틈없이 붙이려고 한다. 필요한 타일은 모두 몇 장인지 구하시오.`,
          a: sol([r`한 변의 길이는 최대공약수 $${G}$ cm`, r`가로에 $${a}\div${G}=${a / G}$ 장, 세로에 $${b}\div${G}=${b / G}$ 장 → $${a / G}\times${b / G}=${c}$ 장`], c) }; },
      () => { const n = [pick([6, 8, 10, 12]), pick([9, 14, 15, 18]), pick([20, 21, 24, 30])]; if (new Set(n).size < 3) return null; const l = lcm(lcm(n[0], n[1]), n[2]), t0 = R(6, 11) * 60, t1 = t0 + l;
        const fmt = m => `오${m >= 12 * 60 + 60 * 12 ? '' : m < 12 * 60 ? '전' : '후'}`; // 사용 안함
        const hh = Math.floor(t1 / 60) % 24, mm = t1 % 60, ap = hh < 12 ? '오전' : '오후', h12 = hh % 12 === 0 ? 12 : hh % 12, st = Math.floor(t0 / 60);
        return { q: r`세 버스가 각각 $${n[0]}$ 분, $${n[1]}$ 분, $${n[2]}$ 분마다 출발한다. 세 버스가 오전 ${st}시에 동시에 출발했을 때, 다음에 세 버스가 처음으로 동시에 출발하는 시각을 구하시오. (분 단위까지, 예: 오후 1시 5분은 '오후 1시 5분')`,
          a: sol([r`세 수 $${n.join(',\\ ')}$ 의 최소공배수는 $${l}$ 분 $=${Math.floor(l / 60)}$ 시간 $${l % 60}$ 분`], `\\text{${ap} ${h12}시 ${mm}분}`, false) }; },
      () => { const a = pick([12, 15, 16, 18, 20, 24]), b = pick([8, 9, 10, 14, 21, 28]); if (a === b) return null; const l = lcm(a, b);
        return { q: r`톱니 수가 $${a}$ 개인 톱니바퀴 A 와 $${b}$ 개인 톱니바퀴 B 가 맞물려 돌고 있다. 두 톱니바퀴가 처음 맞물렸던 톱니에서 다시 맞물리려면 톱니바퀴 A 는 최소 몇 바퀴 회전해야 하는지 구하시오.`,
          a: sol([r`맞물린 톱니의 수가 $${a}$ 와 $${b}$ 의 최소공배수 $${l}$ 개가 될 때 처음 상태로 돌아옵니다.`, r`A 의 바퀴 수 $=${l}\div${a}=${l / a}$`], l / a) }; },
      () => { const [d1, d2] = [pick([4, 6, 8, 9, 10, 12]), pick([6, 9, 10, 14, 15, 21])]; if (d1 === d2) return null; const n1 = pick([1, 3, 5, 7].filter(x => gcd(x, d1) === 1)), n2 = pick([1, 3, 5, 7, 11].filter(x => gcd(x, d2) === 1)); let x = 1; while (!(((x * n1) % d1 === 0) && ((x * n2) % d2 === 0))) x++;
        return { q: r`$\dfrac{${n1}}{${d1}}$ 과 $\dfrac{${n2}}{${d2}}$ 의 어느 것에 곱해도 자연수가 되는 가장 작은 자연수를 구하시오.`,
          a: sol([r`두 기약분수에 곱해서 자연수가 되려면 분모 $${d1}$, $${d2}$ 의 공배수여야 합니다.`, r`최소공배수는 $${lcm(d1, d2)}$`], x) }; }
    ],
    3: [
      () => { const a = R(3, 9), b = R(3, 9); if (a === b) return null; const r0 = R(1, Math.min(a, b) - 1), l = lcm(a, b), v = l + r0;
        return { q: r`$${a}$ 로 나누어도 $${b}$ 로 나누어도 나머지가 $${r0}$ 인 가장 작은 자연수를 구하시오.`,
          a: sol([r`나머지 $${r0}$ 를 빼면 $${a}$ 와 $${b}$ 로 나누어떨어지므로 공배수입니다.`, r`최소공배수 $${l}$ 에 나머지를 더하면 $${l}+${r0}=${v}$ (단, $${r0}$ 보다 큰 수)`], v) }; },
      () => { const n = [R(2, 6), R(3, 9), R(4, 12)]; if (new Set(n).size < 3) return null; const l = lcmAll(n), k = R(1, Math.min(...n) - 1), v = l - k;
        return { q: r`어떤 자연수에 $${k}$ 를 더하면 $${n.join(',\\ ')}$ 로 모두 나누어떨어진다고 한다. 이를 만족하는 가장 작은 자연수를 구하시오.`,
          a: sol([r`$${n.join(',\\ ')}$ 의 최소공배수는 $${l}$`, r`어떤 수 $=${l}-${k}=${v}$`], v) }; },
      () => { const a = pick([3, 4, 5, 6]), b = pick([2, 3, 4, 8]), c = pick([5, 6, 9, 12]); const L = lcmAll([a, b, c]); if (new Set([a, b, c]).size < 3) return null; const nb = (L / a) * (L / b) * (L / c);
        return { q: r`가로, 세로, 높이가 각각 $${a}$ cm, $${b}$ cm, $${c}$ cm 인 직육면체 모양의 벽돌을 같은 방향으로 쌓아 가장 작은 정육면체를 만들려고 한다. 필요한 벽돌은 모두 몇 개인지 구하시오.`,
          a: sol([r`정육면체의 한 변은 $${a},\ ${b},\ ${c}$ 의 최소공배수 $${L}$ cm`, r`가로 $${L / a}$ 개, 세로 $${L / b}$ 개, 높이 $${L / c}$ 개 → $${L / a}\times${L / b}\times${L / c}=${nb}$ 개`], nb) }; },
      () => { const n = [pick([2, 3, 4]), pick([5, 6]), pick([4, 8, 10])]; if (new Set(n).size < 3) return null; const l = lcmAll(n), N = R(60, 400), c = Math.floor(N / l);
        return { q: r`세 사람이 오늘 처음 같은 곳에 모였다. 각각 $${n[0]}$ 일, $${n[1]}$ 일, $${n[2]}$ 일마다 그곳에 간다고 할 때, 오늘부터 $${N}$ 일 이내(오늘 이후)에 세 사람이 함께 모이는 것은 몇 번인지 구하시오.`,
          a: sol([r`세 수의 최소공배수 $${l}$ 일마다 모입니다. $${N}\div${l}=${c}\cdots${N - c * l}$`], c) }; },
      () => { const g = pick([2, 3, 4, 5, 6]), a = g * R(5, 12), b = g * R(4, 10); if (a === b) return null; const G = gcd(a, b), t = 2 * (a + b) / G;
        return { q: r`가로 $${a}$ m, 세로 $${b}$ m 인 직사각형 모양의 땅의 둘레에 일정한 간격으로 나무를 심으려고 한다. 네 모퉁이에는 반드시 나무를 심고 간격을 가능한 한 크게 할 때, 필요한 나무는 모두 몇 그루인지 구하시오.`,
          a: sol([r`간격은 $${a}$ 와 $${b}$ 의 최대공약수 $${G}$ m`, r`둘레 $=2\times(${a}+${b})=${2 * (a + b)}$ m 이므로 $${2 * (a + b)}\div${G}=${t}$ 그루`], t) }; }
    ]
  };

  /* ═════════════════ 2. 정수와 유리수 ═════════════════ */
  /* 수 항목: {f: 값(분수), s: 표시 TeX} */
  const mkItem = () => {
    const k = R(0, 5);
    if (k <= 1) { const n = R(-9, 9); return { f: F(n), s: `${n}` }; }
    if (k === 2) { const d = R(2, 7), n = nz(-12, 12); const f = F(n, d); return { f: f, s: FP(f) }; }
    if (k === 3) { const t = nz(-49, 49); return { f: F(t, 10), s: dec(t) }; }
    if (k === 4) { const d = R(2, 5), m = nz(-4, 4); return { f: F(m), s: `${m < 0 ? '-' : ''}\\frac{${abs(m) * d}}{${d}}` }; }
    return { f: F(R(1, 9)), s: `+${R(1, 9)}` };
  };
  const items = n => { const o = []; let t = 0; while (o.length < n && t++ < 200) { const it = mkItem(); if (it.s.startsWith('+')) { it.s = it.s.slice(1); it.f = F(Number(it.s)); } if (!o.some(x => x.f.n === it.f.n && x.f.d === it.f.d)) o.push(it); } return o; };
  const isInt = f => f.d === 1;
  const cmp = (a, b) => a.n * b.d - b.n * a.d;

  const B0 = {
    1: [
      () => { const its = items(6), k = R(0, 3);
        const test = [x => isInt(x.f), x => isInt(x.f) && x.f.n > 0, x => x.f.n < 0, x => !isInt(x.f)][k];
        const name = ['정수', '자연수', '음의 유리수', '정수가 아닌 유리수'][k];
        const hit = its.filter(test);
        return { q: r`다음 수 $${its.map(x => x.s).join(',\\ ')}$ 중 ${name}는 모두 몇 개인지 구하시오.`,
          a: sol([r`${name}: $${hit.length ? hit.map(x => x.s).join(',\\ ') : '없음'}$`, r`( 약분하여 정수가 되는 분수도 정수입니다. )`], hit.length) }; },
      () => { const it = mkItem(); if (!it) return null; const v = F(abs(it.f.n), it.f.d), shown = v.d === 1 ? `${v.n}` : (it.s.includes('.') ? (abs(it.f.n) / it.f.d).toString() : FP(v));
        return { q: r`$\left|${it.s}\right|$ 의 값을 구하시오.`, a: sol([r`절댓값은 수직선에서 원점까지의 거리이므로 부호를 떼면 됩니다.`], shown) }; },
      () => { const a = R(1, 9), b = R(1, 9);
        return { q: r`수직선 위에서 $-${a}$ 와 $${b}$ 를 나타내는 두 점 사이의 거리를 구하시오.`, a: sol([r`원점을 기준으로 왼쪽으로 $${a}$, 오른쪽으로 $${b}$ 이므로 $${a}+${b}$`], a + b) }; },
      () => { const [x, y] = items(2); if (cmp(x.f, y.f) === 0) return null; const big = R(0, 1), pick1 = (cmp(x.f, y.f) > 0) === !!big ? x : y;
        return { q: r`두 수 $${x.s}$ 와 $${y.s}$ 중 더 ${big ? '큰' : '작은'} 수를 구하시오.`, a: sol([r`음수는 0보다 작고, 음수끼리는 절댓값이 클수록 작습니다. 분수와 소수는 같은 꼴로 바꾸어 비교합니다.`], pick1.s) }; }
    ],
    2: [
      () => { const t = R(0, 1) ? R(1, 12) : null, f = t ? F(t, R(2, 6)) : F(R(1, 12)); const v = f.d === 1 ? `${f.n}` : FP(f);
        return { q: r`절댓값이 $${v}$ 인 수를 모두 구하시오.`, a: sol([r`원점으로부터의 거리가 $${v}$ 인 점은 오른쪽과 왼쪽에 하나씩 있습니다.`], `-${v},\\ ${v}`) }; },
      () => { const A = R(15, 60), a = A / 10, le = R(0, 1); let c = 0; for (let x = -10; x <= 10; x++) if (le ? abs(x) <= a : abs(x) < a) c++;
        return { q: r`$|x|${le ? '\\le' : '\\lt'}${a.toFixed(1)}$ 을 만족하는 정수 $x$ 는 모두 몇 개인지 구하시오.`, a: sol([r`절댓값이 ${a.toFixed(1)}${le ? ' 이하' : ' 보다 작은'} 정수는 원점에서의 거리가 ${a.toFixed(1)}${le ? ' 이하' : ' 미만'}인 정수입니다.`], c) }; },
      () => { const its = items(4); const sorted = its.slice().sort((x, y) => cmp(x.f, y.f)); const k = R(0, 3);
        return { q: r`네 수 $${its.map(x => x.s).join(',\\ ')}$ 를 작은 수부터 차례로 나열할 때, ${k + 1}번째 수를 구하시오.`, a: sol([r`작은 수부터 나열하면 $${sorted.map(x => x.s).join('\\lt ')}$`], sorted[k].s) }; },
      () => { const a = distinct(-9, 9, 2).sort((x, y) => x - y), f = F(a[0] + a[1], 2), v = ftex(f);
        return { q: r`수직선 위에서 $${a[0]}$ 와 $${a[1]}$ 를 나타내는 두 점의 한가운데에 있는 점이 나타내는 수를 구하시오.`, a: sol([r`두 수의 평균 $\dfrac{${a[0]}+${pp(a[1])}}{2}=\dfrac{${a[0] + a[1]}}{2}$`], v) }; },
      () => { const its = items(5), k = R(0, 1); const key = x => x.f.d === 0 ? 0 : abs(x.f.n) / x.f.d; const vals = its.map(key); if (new Set(vals).size < 5) return null; const t = k ? Math.min(...vals) : Math.max(...vals), w = its[vals.indexOf(t)];
        return { q: r`다섯 수 $${its.map(x => x.s).join(',\\ ')}$ 중 절댓값이 가장 ${k ? '작은' : '큰'} 수를 구하시오.`, a: sol([r`각 수의 절댓값: $${its.map(x => { const v = F(abs(x.f.n), x.f.d); return `|${x.s}|=${v.d === 1 ? v.n : FP(v)}`; }).join(',\\ ')}$`], w.s) }; }
    ],
    3: [
      () => { const p = R(2, 9), q = R(2, 9), k = R(0, 1);
        return k ? { q: r`$|a|=${p},\ |b|=${q}$ 일 때, $a-b$ 의 최댓값을 구하시오.`, a: sol([r`$a-b$ 가 가장 크려면 $a=${p}$ (양수), $b=-${q}$ (음수)`, r`$${p}-(-${q})=${p + q}$`], p + q) }
          : { q: r`$|a|=${p},\ |b|=${q}$ 일 때, $a-b$ 의 최솟값을 구하시오.`, a: sol([r`$a-b$ 가 가장 작으려면 $a=-${p}$, $b=${q}$`, r`$-${p}-${q}=-${p + q}$`], -(p + q)) }; },
      () => { const A = R(11, 59), B = R(11, 59), a = A / 10, b = B / 10; let c = 0; for (let x = -10; x <= 10; x++) if (x >= -a && x < b) c++;
        return { q: r`$-${a.toFixed(1)}$ 보다 크거나 같고 $${b.toFixed(1)}$ 보다 작은 정수는 모두 몇 개인지 구하시오.`, a: sol([r`조건: $-${a.toFixed(1)}\le x\lt${b.toFixed(1)}$ 인 정수 $x$ 는 $${Array.from({ length: 21 }, (_, i) => i - 10).filter(x => x >= -a && x < b).join(',\\ ')}$`], c) }; },
      () => { const a = R(-9, 9), d = R(2, 14);
        return { q: r`수직선 위에서 $${a}$ 를 나타내는 점으로부터의 거리가 $${d}$ 인 점이 나타내는 수 중 큰 수를 구하시오.`, a: sol([r`$${a}$ 에서 오른쪽으로 $${d}$, 왼쪽으로 $${d}$ 만큼 떨어진 두 점: $${a - d},\ ${a + d}$`], a + d) }; },
      () => { const d = 2 * R(2, 12);
        return { q: r`서로 다른 두 수 $a,\ b$ 의 절댓값이 같고 수직선 위에서 두 수를 나타내는 점 사이의 거리가 $${d}$ 이다. $a\gt b$ 일 때 $a$ 의 값을 구하시오.`, a: sol([r`절댓값이 같고 서로 다르면 $a$ 와 $b$ 는 부호만 반대입니다. 원점에서 같은 거리이므로 한쪽은 $${d}\div2$`], d / 2) }; }
    ]
  };

  const B1 = {
    1: [
      () => { const a = R(1, 15), b = R(1, 15), s = pick([1, -1]), t = pick([1, -1]); if (a === b) return null;
        const x = s * a, y = t * b, v = x + y, mid = x + y;
        return { q: r`$${sp(x)}+${sp(y)}$ 를 계산하시오.`, a: sol([s === t ? r`부호가 같으므로 절댓값의 합에 공통 부호를 붙입니다. $${a}+${b}=${a + b}$` : r`부호가 다르므로 절댓값의 차 $${abs(a - b)}$ 에 절댓값이 큰 수의 부호를 붙입니다.`], v) }; },
      () => { const a = R(1, 49) * pick([1, -1]), b = R(1, 49) * pick([1, -1]); if (a === b) return null; const v = (a + b) / 10;
        return { q: r`$${dsp(a)}+${dsp(b)}$ 를 계산하시오.`, a: sol([r`소수점 위치를 맞추어 정수처럼 계산한 뒤 $0.1$ 을 곱합니다. $${a}+${pp(b)}=${a + b}$`], dec(a + b)) }; },
      () => { const a = R(-15, 15), b = R(1, 15), s = R(0, 1);
        const v = s ? a - b : a + (-b);
        return { q: r`$${s ? `${a}-${b}` : `${a}+${pp(-b)}`}$ 를 계산하시오.`, a: sol([s ? r`빼기는 음수를 더하는 것과 같습니다. $${a}-${b}=${a}+(-${b})$` : r`부호가 다른 수의 합: 절댓값이 큰 쪽의 부호를 따릅니다.`], v) }; },
      () => { const a = R(1, 15) * pick([1, -1]), b = R(1, 15) * pick([1, -1]), t = R(0, 1);
        return t ? { q: r`$${sp(a)}+\square=${sp(b)}$ 에서 $\square$ 안에 알맞은 수를 구하시오.`, a: sol([r`$\square=${sp(b)}-${sp(a)}=${b}+${pp(-a)}$`], b - a) }
          : { q: r`$${sp(a)}-\square=${sp(b)}$ 에서 $\square$ 안에 알맞은 수를 구하시오.`, a: sol([r`$\square=${sp(a)}-${sp(b)}=${a}+${pp(-b)}$`], a - b) }; }
    ],
    2: [
      () => { const d1 = R(2, 9), d2 = R(2, 9), n1 = R(1, d1 * 2) * pick([1, -1]), n2 = R(1, d2 * 2) * pick([1, -1]), x = F(n1, d1), y = F(n2, d2), op = R(0, 1);
        const v = op ? fsub(x, y) : fadd(x, y);
        return { q: r`$${fp(x)}${op ? '-' : '+'}${fp(y)}$ 를 계산하시오.`, a: sol([r`통분하여 계산합니다. 분모의 최소공배수는 $${lcm(x.d, y.d)}$`, r`$${ftex(F(x.n * (lcm(x.d, y.d) / x.d), lcm(x.d, y.d)))}$ 대신 분자를 비교: $\dfrac{${x.n * (lcm(x.d, y.d) / x.d)}${op ? '-' : '+'}${pp(y.n * (lcm(x.d, y.d) / y.d))}}{${lcm(x.d, y.d)}}$`], ftex(v)) }; },
      () => { const t = [R(1, 12), R(1, 12), R(1, 12), R(1, 12)], sgs = t.map(() => pick([1, -1])), v = t.reduce((s, x, i) => s + sgs[i] * x, 0);
        const ex = t.map((x, i) => (i === 0 ? (sgs[i] < 0 ? '-' : '') : (sgs[i] < 0 ? '-' : '+')) + x).join('');
        return { q: r`$${ex}$ 를 계산하시오.`, a: sol([r`양수끼리, 음수끼리 모아서 계산합니다. 양수의 합 $${t.reduce((s, x, i) => s + (sgs[i] > 0 ? x : 0), 0)}$, 음수의 합 $-${t.reduce((s, x, i) => s + (sgs[i] < 0 ? x : 0), 0)}$`], v) }; },
      () => { const a = R(1, 15) * pick([1, -1]), b = R(1, 15) * pick([1, -1]), t = R(0, 1);
        return t ? { q: r`어떤 수에 $${a}$ 를 더했더니 $${b}$ 가 되었다. 어떤 수를 구하시오.`, a: sol([r`어떤 수를 $x$ 라 하면 $x+${pp(a)}=${b}$ 이므로 $x=${b}-${pp(a)}$`], b - a) }
          : { q: r`어떤 수에서 $${a}$ 를 뺐더니 $${b}$ 가 되었다. 어떤 수를 구하시오.`, a: sol([r`어떤 수를 $x$ 라 하면 $x-${pp(a)}=${b}$ 이므로 $x=${b}+${pp(a)}$`], a + b) }; },
      () => { const k = [R(-30, 30), R(-30, 30), R(-30, 30), R(-30, 30)].filter(x => x !== 0); if (k.length < 4) return null;
        const v = k.reduce((s, x) => s + x, 0), ex = k.map((x, i) => (i === 0 ? dec(x) : (x < 0 ? `-${dec(-x)}` : `+${dec(x)}`))).join('');
        return { q: r`$${ex}$ 를 계산하시오.`, a: sol([r`정수처럼 더한 뒤 $0.1$ 을 곱합니다: $${k.map(pp).join('+')}=${v}$`], dec(v)) }; }
    ],
    3: [
      () => { const f1 = F(nz(-9, 9), R(2, 8)), k = nz(-25, 25), f3 = F(nz(-9, 9), R(2, 8)), f2 = F(k, 10); const v = fadd(fadd(f1, f2), f3);
        const e = `${ftex(f1)}${k < 0 ? '-' + dec(-k) : '+' + dec(k)}${f3.n < 0 ? ftex(f3) : '+' + ftex(f3)}`;
        return { q: r`$${e}$ 를 계산하시오.`, a: sol([r`소수 $${dec(k)}$ 를 분수 $${ftex(f2)}$ 로 바꾸어 통분합니다.`, r`분모의 최소공배수 $${lcmAll([f1.d, f2.d, f3.d])}$`], ftex(v)) }; },
      () => { const n = distinct(-9, 9, 5), k = R(0, 2), s = n.slice().sort((a, b) => a - b);
        const [qtxt, v] = [[`가장 큰 값`, s[4] + s[3]], [`가장 작은 값`, s[0] + s[1]], [`가장 큰 값`, s[4] - s[0]]][k], what = k === 2 ? '차' : '합';
        return { q: r`수 $${n.join(',\\ ')}$ 중에서 서로 다른 두 수를 골라 ${what}을 구할 때, ${what}의 ${qtxt}을 구하시오.${k === 2 ? ' (큰 수에서 작은 수를 뺀다.)' : ''}`, a: sol([r`크기순: $${s.join(',\\ ')}$`, k === 0 ? r`가장 큰 두 수의 합: $${s[4]}+${pp(s[3])}$` : k === 1 ? r`가장 작은 두 수의 합: $${s[0]}+${pp(s[1])}$` : r`가장 큰 수에서 가장 작은 수를 뺍니다: $${s[4]}-${pp(s[0])}$`], v) }; },
      () => { const s = R(-12, 8), a = R(2, 15), b = R(2, 15), c = R(2, 15), v = s + a - b + c;
        return { q: r`어느 날 오전 $6$ 시의 기온이 $${s}$ ℃ 였다. 낮 12 시까지 $${a}$ ℃ 올랐고, 저녁 6 시까지 $${b}$ ℃ 내렸으며, 밤 12 시까지 다시 $${c}$ ℃ 올랐다. 밤 12 시의 기온은 몇 ℃ 인지 구하시오.`, a: sol([r`$${pp(s)}+${a}-${b}+${c}=${v}$`], v) }; },
      () => { const s = F(nz(-9, 9), R(2, 4)), a = F(R(1, 9), R(2, 5)), b = F(R(1, 9), R(2, 5)), v = fsub(fadd(s, a), b);
        return { q: r`수직선 위에서 $${ftex(s)}$ 를 나타내는 점에서 출발하여 오른쪽으로 $${ftex(a)}$ 만큼 이동한 뒤, 다시 왼쪽으로 $${ftex(b)}$ 만큼 이동하였다. 도착한 점이 나타내는 수를 구하시오.`, a: sol([r`오른쪽은 더하기, 왼쪽은 빼기입니다. $${fp(s)}+${ftex(a)}-${ftex(b)}$`], ftex(v)) }; }
    ]
  };

  const B2 = {
    1: [
      () => { const a = R(2, 12), b = R(2, 12), x = pick([1, -1]) * a, y = pick([1, -1]) * b, v = x * y;
        return { q: r`$${sp(x)}\times${sp(y)}$ 를 계산하시오.`, a: sol([x * y > 0 ? r`부호가 같으므로 결과는 양수: $${a}\times${b}$` : r`부호가 다르므로 결과는 음수: $-(${a}\times${b})$`], v) }; },
      () => { const q = R(2, 12), b = R(2, 9), n = q * b, x = pick([1, -1]) * n, y = pick([1, -1]) * b;
        return { q: r`$${sp(x)}\div${sp(y)}$ 를 계산하시오.`, a: sol([r`곱셈과 마찬가지로 부호가 같으면 양수, 다르면 음수입니다. 절댓값은 $${n}\div${b}=${q}$`], x / y) }; },
      () => { const a = R(2, 5), n = R(2, 4), t = R(0, 1), v = t ? -(a ** n) : (-a) ** n;
        return { q: r`$${t ? `-${a}^{${n}}` : `(-${a})^{${n}}`}$ 의 값을 구하시오.`, a: sol([t ? r`$-${a}^{${n}}$ 은 $${a}^{${n}}$ 에 마이너스를 붙인 것입니다. $-(${Array(n).fill(a).join('\\times')})$` : r`$(-${a})$ 를 $${n}$ 번 곱합니다. ${n % 2 ? '홀수 번 곱하면 음수' : '짝수 번 곱하면 양수'}`], v) }; },
      () => { const f = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], v = f[0] * f[1] * f[2], neg = f.filter(x => x < 0).length;
        return { q: r`$${f.map(sp).join('\\times')}$ 를 계산하시오.`, a: sol([r`음수가 ${neg}개이므로 결과는 ${neg % 2 ? '음수' : '양수'}`, r`절댓값의 곱: $${f.map(abs).join('\\times')}=${abs(v)}$`], v) }; }
    ],
    2: [
      () => { const x = F(nz(-8, 8), R(2, 9)), y = F(nz(-8, 8), R(2, 9)), v = fmul(x, y);
        return { q: r`$${fp(x)}\times${fp(y)}$ 를 계산하시오.`, a: sol([r`분자는 분자끼리, 분모는 분모끼리 곱하고 약분합니다.`], ftex(v)) }; },
      () => { const x = F(nz(-8, 8), R(2, 9)), y = F(nz(-8, 8), R(2, 9)), v = fdiv(x, y);
        return { q: r`$${fp(x)}\div${fp(y)}$ 를 계산하시오.`, a: sol([r`나눗셈은 역수를 곱합니다. $${fp(x)}\times${fp(fdiv(F(1), y))}$`], ftex(v)) }; },
      () => { const k = R(0, 2), f = k === 0 ? F(nz(-9, 9), R(2, 9)) : k === 1 ? F(nz(2, 9)) : F(pick([1, 2, 4, 5, 8]), 10);
        const inv = fdiv(F(1), f), shown = k === 2 ? dec(f.n * 10 / f.d * (f.n < 0 ? 1 : 1)) : ftex(f);
        const show = k === 2 ? (f.n / f.d).toString() : ftex(f);
        return { q: r`$${show}$ 의 역수를 구하시오.`, a: sol([r`곱해서 $1$ 이 되는 수가 역수입니다. ${k === 2 ? `$${show}=${ftex(f)}$ 이므로 ` : ''}분자와 분모를 바꿉니다.`], ftex(inv)) }; },
      () => { const a = R(2, 9), b = R(20, 80), c = 100 - b + 100 * R(0, 1); const t = R(0, 1), s = pick([1, -1]);
        const L = r`${sp(s * a)}\times${b}+${sp(s * a)}\times${c}`, v = s * a * (b + c);
        return { q: r`분배법칙을 이용하여 $${L}$ 을 계산하시오.`, a: sol([r`공통인수 $${sp(s * a)}$ 로 묶습니다. $${sp(s * a)}\times(${b}+${c})=${sp(s * a)}\times${b + c}$`], v) }; },
      () => { const f = [F(nz(-6, 6), R(2, 6)), F(nz(-6, 6), R(2, 6)), F(nz(-9, 9))], v = fmul(fmul(f[0], f[1]), f[2]);
        return { q: r`$${f.map(fp).join('\\times')}$ 를 계산하시오.`, a: sol([r`부호를 먼저 정하고 절댓값끼리 곱한 뒤 약분합니다.`], ftex(v)) }; }
    ],
    3: [
      () => { const p = R(2, 9), q = R(2, 9), t = R(0, 2), A = [p, -q, p, -q];
        const a = t === 0 ? p : -p, b = -q * (t === 0 ? 1 : 1); const [aa, bb] = [p, -q];
        const kind = R(0, 2);
        const val = kind === 0 ? aa - bb : kind === 1 ? aa + bb : aa * bb, nm = ['a-b', 'a+b', 'a\\times b'][kind];
        return { q: r`$|a|=${p},\ |b|=${q}$, $a\times b\lt0$, $a\gt b$ 일 때, $${nm}$ 의 값을 구하시오.`, a: sol([r`$a\times b\lt0$ 이므로 $a,\ b$ 의 부호는 다릅니다. $a\gt b$ 이므로 $a=${p}$ (양수), $b=-${q}$ (음수)`], val) }; },
      () => { const a = R(1, 15), b = R(1, 15), c = R(1, 15), v = (-1) ** a + (-1) ** b - (-1) ** c;
        return { q: r`$(-1)^{${a}}+(-1)^{${b}}-(-1)^{${c}}$ 의 값을 구하시오.`, a: sol([r`$(-1)^{\text{홀수}}=-1,\ (-1)^{\text{짝수}}=1$`, r`$(-1)^{${a}}=${(-1) ** a},\ (-1)^{${b}}=${(-1) ** b},\ (-1)^{${c}}=${(-1) ** c}$`], v) }; },
      () => { const x = F(nz(-9, 9), R(2, 6)), m = F(nz(-9, 9), R(2, 6)), v = fmul(x, m);
        return { q: r`어떤 수에 $${fp(m)}$ 를 곱했더니 $${ftex(v)}$ 가 되었다. 어떤 수를 구하시오.`, a: sol([r`어떤 수를 $x$ 라 하면 $x\times${fp(m)}=${ftex(v)}$ 이므로 $x=${ftex(v)}\div${fp(m)}$`], ftex(x)) }; },
      () => { const n = R(3, 7), f = [1, 2, 3, 4, 5, 6, 7].slice(0, n).reduce((s, x) => s * x, 1) * (-1) ** n;
        return { q: r`$(-1)\times(-2)\times(-3)\times\cdots\times(-${n})$ 의 값을 구하시오.`, a: sol([r`음수가 ${n}개이므로 부호는 ${n % 2 ? '음수' : '양수'}`, r`절댓값 $1\times2\times\cdots\times${n}=${abs(f)}$`], f) }; },
      () => { const n = R(5, 40), s = Array.from({ length: n }, (_, i) => (-1) ** (i + 1)).reduce((a, b) => a + b, 0);
        return { q: r`$(-1)^{1}+(-1)^{2}+(-1)^{3}+\cdots+(-1)^{${n}}$ 의 값을 구하시오.`, a: sol([r`$(-1)+1$ 이 한 쌍씩 $0$ 이 됩니다. $${n}$ 개이므로 ${n % 2 ? `${(n - 1) / 2}쌍과 마지막 $(-1)^{${n}}=-1$ 이 남습니다.` : `${n / 2}쌍이 모두 $0$ 입니다.`}`], s) }; }
    ]
  };

  const B3 = {
    1: [
      () => { const a = R(2, 20), b = R(2, 9), c = R(2, 9), v = a + b * (-c);
        return { q: r`$${a}+${b}\times(-${c})$ 를 계산하시오.`, a: sol([r`곱셈을 먼저 계산합니다. $${a}+(-${b * c})$`], v) }; },
      () => { const a = R(2, 15), b = R(2, 15), c = R(2, 9), v = (a - b) * (-c);
        return { q: r`$(${a}-${b})\times(-${c})$ 를 계산하시오.`, a: sol([r`괄호 안을 먼저 계산합니다. $(${a - b})\times(-${c})$`], v) }; },
      () => { const b = R(2, 9), q = R(2, 9), c = R(1, 15), v = -q + c, a = b * q;
        return { q: r`$${a}\div(-${b})+${c}$ 를 계산하시오.`, a: sol([r`나눗셈을 먼저 계산합니다. $${a}\div(-${b})=-${q}$`, r`$-${q}+${c}$`], v) }; },
      () => { const a = R(2, 5), b = R(1, 20), t = R(0, 1), v = t ? -(a ** 2) + b : (-a) ** 2 - b;
        return { q: r`$${t ? `-${a}^{2}+${b}` : `(-${a})^{2}-${b}`}$ 을 계산하시오.`, a: sol([t ? r`$-${a}^{2}$ 는 $-(${a}\times${a})=-${a * a}$ 입니다.` : r`$(-${a})^{2}=${a * a}$ 를 먼저 계산합니다.`], v) }; }
    ],
    2: [
      () => { const a = R(2, 9), d = pick(divisors(a * a).filter(x => x > 1 && x <= 20)), c = R(2, 6), e = R(2, 6), v = a * a / d - c * e;
        return { q: r`$(-${a})^{2}\div${d}-${c}\times${e}$ 를 계산하시오.`, a: sol([r`거듭제곱 $${a * a}$ → 곱셈·나눗셈을 먼저 → 마지막에 뺄셈`, r`$${a * a}\div${d}=${a * a / d},\ ${c}\times${e}=${c * e}$`], v) }; },
      () => { const a = R(2, 20), b = R(2, 20), c = R(2, 20), d = R(2, 20), e = R(2, 6), v = a - (b - (c - d) * e);
        return { q: r`$${a}-\{${b}-(${c}-${d})\times${e}\}$ 를 계산하시오.`, a: sol([r`안쪽 괄호부터: $(${c}-${d})=${c - d}$`, r`$${b}-(${c - d})\times${e}=${b - (c - d) * e}$`], v) }; },
      () => { const f = F(nz(-5, 5), R(2, 5)), g = F(R(1, 5), R(2, 5)), e = nz(-9, 9), v = fsub(fdiv(fmul(f, f), g), F(e));
        return { q: r`$\left(${ftex(f)}\right)^{2}\div${ftex(g)}-${pp(e)}$ 를 계산하시오.`, a: sol([r`$\left(${ftex(f)}\right)^{2}=${ftex(fmul(f, f))}$`, r`나눗셈은 역수의 곱으로 바꿉니다.`], ftex(v)) }; },
      () => { const a = nz(-30, 30), b = nz(-20, 20), c = pick([1, 2, 4, 5]), v = F(a * 10, 10);
        const x = F(nz(-30, 30), 10), y = R(2, 6), z = F(nz(-9, 9), 10), w = fadd(fmul(x, F(y)), fdiv(F(R(1, 3) * 3, 1), F(-5, 10)));
        const q = R(1, 4), val = fadd(fmul(x, F(y)), fdiv(F(q * 3), F(-5, 10)));
        return { q: r`$${dec(x.n * 10 / x.d)}\times${y}+${q * 3}\div(-0.5)$ 를 계산하시오.`, a: sol([r`곱셈, 나눗셈을 먼저 계산: $${dec(x.n * 10 / x.d)}\times${y}=${ftex(fmul(x, F(y)))}$, $${q * 3}\div(-0.5)=${-q * 6}$`], ftex(val)) }; }
    ],
    3: [
      () => { for (let t = 0; t < 200; t++) { const a = R(2, 5), b = R(2, 15), c = R(2, 6), d = R(2, 6), e = R(2, 7); const inner = -a * a + (b - (-c) * d); if (inner % e !== 0) continue;
        return { q: r`$\left[-${a}^{2}+\{${b}-(-${c})\times${d}\}\right]\div${e}$ 를 계산하시오.`, a: sol([r`$-${a}^{2}=-${a * a}$, $(-${c})\times${d}=-${c * d}$ 이므로 $${b}-(-${c * d})=${b + c * d}$`, r`$[-${a * a}+${b + c * d}]\div${e}=${inner}\div${e}$`], inner / e) }; } return null; },
      () => { const p = R(1, 4), q = R(1, 4), s = R(-5, 5), t = R(-5, 5), u = R(-5, 5);
        const op = (a, b) => p * a - q * b, v = op(op(s, t), u);
        return { q: r`두 수 $a,\ b$ 에 대하여 $a\star b=${p === 1 ? '' : p}a-${q === 1 ? '' : q}b$ 라 약속할 때, $(${s}\star${pp(t)})\star${pp(u)}$ 의 값을 구하시오.`, a: sol([r`괄호 안을 먼저: $${s}\star${pp(t)}=${p}\times${pp(s)}-${q}\times${pp(t)}=${op(s, t)}$`, r`$${pp(op(s, t))}\star${pp(u)}=${p}\times${pp(op(s, t))}-${q}\times${pp(u)}$`], v) }; },
      () => { const a = F(R(1, 9), R(2, 6)), b = F(R(1, 9), R(2, 6)), c = F(R(1, 9), R(2, 6)), g = nz(-6, 6); if (cmp(a, b) === 0) return null; const v = fadd(fdiv(fsub(a, b), fmul(F(-1), c)), F(g));
        return { q: r`$\left(${ftex(a)}-${ftex(b)}\right)\div\left(-${ftex(c)}\right)+${pp(g)}$ 를 계산하시오.`, a: sol([r`괄호 안: $${ftex(a)}-${ftex(b)}=${ftex(fsub(a, b))}$`, r`나눗셈은 역수를 곱하고, 마지막으로 $${pp(g)}$ 를 더합니다.`], ftex(v)) }; },
      () => { const a = (-2) ** R(2, 4), b = R(2, 5), c = R(2, 4), d = R(1, 3), e = nz(-3, 3); const t1 = a / pick([1]), v = t1 / b - (-c) * e + (-d) ** 2;
        return { q: r`$(-2)^{${Math.round(Math.log2(abs(a)))}}\div${b}-(-${c})\times${pp(e)}+(-${d})^{2}$ 을 계산하시오.`, a: sol([r`거듭제곱 → 곱셈·나눗셈 → 덧셈·뺄셈 순서`], F(a, b).d === 1 ? v : ftex(fadd(fsub(F(a, b), fmul(F(-c), F(e))), F(d * d)))) }; },
      () => { const m = F(R(1, 6), R(2, 7)), c = F(nz(-9, 9), R(1, 4)); const x = fsub(c, F(0)); const xx = fsub(c, fmul(F(-1), m)); // x + (−m) = c → x = c + m
        const xv = fadd(c, m), right = fmul(xv, fmul(F(-1), m));
        return { q: r`어떤 수에 $-${ftex(m)}$ 를 곱해야 할 것을 잘못하여 더했더니 $${ftex(c)}$ 가 되었다. 바르게 계산한 값을 구하시오.`, a: sol([r`어떤 수를 $x$ 라 하면 $x+\left(-${ftex(m)}\right)=${ftex(c)}$ 이므로 $x=${ftex(xv)}$`, r`바른 계산: $${ftex(xv)}\times\left(-${ftex(m)}\right)$`], ftex(right)) }; }
    ]
  };

  Object.assign(window.GEN, {
    prime: [A0, A1, A2, A3],
    rational: [B0, B1, B2, B3]
  });
})();

  

/* 중1 문제 생성기 ② 문자와 식 · 일차방정식 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, expr, poly, lin, par, sg, sol } = window.H;

  const NUM = ['①', '②', '③', '④', '⑤'];
  const lcm = (a, b) => a / gcd(a, b) * b;
  const lcmAll = arr => arr.reduce((p, x) => lcm(p, x), 1);
  const nzr = (a, b, exclude = []) => { let v; do { v = R(a, b); } while (v === 0 || exclude.includes(v)); return v; };

  /* 분수 계수 일차식 (a x + b) */
  const fterm = (c, m) => {
    if (c.n === 0) return null;
    const a = F(abs(c.n), c.d), neg = c.n < 0;
    return [neg, ((m && a.n === 1 && a.d === 1) ? '' : ftex(a)) + m];
  };
  const fpoly = (a, b, v = 'x') => {
    let s = '';
    for (const [c, m] of [[a, v], [b, '']]) {
      const t = fterm(c, m); if (!t) continue;
      s += (t[0] ? '-' : (s ? '+' : '')) + t[1];
    }
    return s || '0';
  };
  /* 소수(십분의 n) 표기 */
  const dec = n => { const a = abs(n); return a === 10 ? '' : String(a / 10); };
  const decN = n => String(abs(n) / 10);
  /* 소수 계수 일차식 (A/10 x + B/10) */
  const dpoly = (A, B) => {
    let s = '';
    if (A !== 0) s += (A < 0 ? '-' : '') + dec(A) + 'x';
    if (B !== 0) s += (B < 0 ? '-' : (s ? '+' : '')) + decN(B);
    return s || '0';
  };
  /* k(식) 형태 */
  const pstr = (k, inner) => k === 1 ? `(${inner})` : k === -1 ? `-(${inner})` : `${k}(${inner})`;

  /* 일차식 한 변을 쓰는 방식을 일반화: 풀이 단계 */
  const finish = (A, B) => { const f = F(B, A); return { f, t: `x=${ftex(f)}` }; };
  const solveSteps = (a1, b1, a2, b2) => {
    const A = a1 - a2, B = b2 - b1;
    const s = [];
    s.push(r`$x$ 가 있는 항은 왼쪽, 수는 오른쪽으로 이항하면 $${lin(A, 0)}=${B}$`);
    if (A !== 1) s.push(r`양변을 $x$ 의 계수 $${A}$ 로 나눕니다.`);
    return s;
  };
  const dis = (L0, L1, R0, R1) => `${lin(L0, L1)}=${lin(R0, R1)}`;

  /* ═══════════════ 문자와 식 ═══════════════ */

  /* ---- 0. 문자의 사용과 식 세우기 ---- */
  const L_0 = {
    1: [
      () => { // 곱셈·나눗셈 기호 생략
        const t = R(0, 6), k = R(2, 9), v = shuffle(['a', 'b', 'x', 'y']), p = v[0], q = v[1];
        const rule = '수와 문자의 곱에서는 곱셈 기호를 생략하고 수를 문자 앞에 씁니다.';
        const items = [
          [r`${p}\times ${k}`, `${k}${p}`, rule + ' (문자 × 수 도 수를 앞으로)'],
          [r`${p}\times(-${k})`, `-${k}${p}`, rule],
          [r`${p}\times ${q}\times ${k}`, `${k}${p}${q}`, '수는 맨 앞에, 문자는 알파벳 순서로 씁니다.'],
          [r`${p}\times ${p}\times ${q}`, `${p}^2${q}`, '같은 문자의 곱은 거듭제곱으로 나타냅니다.'],
          [r`${p}\div ${k}`, r`\frac{${p}}{${k}}`, '나눗셈 기호 ÷ 는 분수 꼴로 바꾸어 나타냅니다.'],
          [r`0.1\times ${p}`, `0.1${p}`, '소수 0.1 은 1 을 생략할 수 없습니다. (0.1a 로 씁니다.)'],
          [r`(-1)\times ${p}`, `-${p}`, r`$1$ 과 문자의 곱에서 $1$ 은 생략합니다. $(-1)\times a=-a$`],
        ];
        const [qq, aa, h] = items[t];
        return { q: r`다음 식을 곱셈 기호 $\times$, 나눗셈 기호 $\div$ 를 생략하여 나타내시오.<br>$${qq}$`, a: sol([h], aa) };
      },
      () => { // 문장 -> 식
        const t = R(0, 5), k = R(2, 9), m = R(2, 9), obj = pick(['사과', '공책', '연필', '귤', '풍선']);
        const sc = [
          [r`한 개에 ${k * 100}원인 ${obj} $x$ 개의 값`, r`$${k * 100}x$ 원`, r`(한 개의 값) $\times$ (개수) $=${k * 100}\times x$`],
          [r`가로의 길이가 $x$ cm, 세로의 길이가 ${k} cm 인 직사각형의 넓이`, r`$${k}x$ cm$^2$`, r`(가로) $\times$ (세로) $=x\times ${k}$`],
          [r`시속 ${k * 10} km 로 $x$ 시간 동안 달린 거리`, r`$${k * 10}x$ km`, r`(거리) $=$ (속력) $\times$ (시간)`],
          [r`한 변의 길이가 $x$ cm 인 정${k + 2}각형의 둘레의 길이`, r`$${k + 2}x$ cm`, r`모든 변의 길이가 같으므로 (변의 수) $\times x$`],
          [r`$x$ 의 ${k}배에 ${m}을 더한 수`, r`$${k}x+${m}$`, r`$x$ 의 ${k}배는 $${k}x$`],
          [r`$x$ 에서 ${m}을 뺀 수의 ${k}배`, r`$${k}(x-${m})$`, r`빼는 것을 먼저 하므로 괄호를 씁니다.`],
        ];
        const [s, a, h] = sc[t];
        return { q: r`다음을 문자를 사용한 식으로 나타내시오.<br>${s}`, a: sol([h], a, true) };
      },
      () => { // 단위 있는 식
        const n = R(2, 9), a = R(2, 9) * 100, t = R(0, 2);
        const sc = [
          [r`${a}원짜리 과자 $x$ 개를 사고 ${a * n}원을 냈을 때의 거스름돈`, r`$${a * n}-${a}x$ 원`],
          [r`${n}명이 각각 $x$ 원씩 내서 모은 돈`, r`$${n}x$ 원`],
          [r`길이가 $x$ m 인 끈을 ${n}등분 했을 때 한 도막의 길이`, r`$\dfrac{x}{${n}}$ m`],
        ][t];
        return { q: r`다음을 문자를 사용한 식으로 나타내시오.<br>${sc[0]}`, a: sol([r`문장을 순서대로 식으로 바꿉니다.`], sc[1], true) };
      }
    ],
    2: [
      () => { // 복합 생략
        const t = R(0, 5), k = R(2, 7), v = shuffle(['a', 'b', 'c', 'x', 'y']), p = v[0], q = v[1], w = v[2];
        const items = [
          [r`${p}\div ${q}\times ${w}`, r`\frac{${p}${w}}{${q}}`, r`앞에서부터 차례로: $${p}\div ${q}=\frac{${p}}{${q}}$, 여기에 $${w}$ 를 곱하면 $\frac{${p}${w}}{${q}}$`],
          [r`(${p}+${q})\times ${k}`, `${k}(${p}+${q})`, '괄호가 있는 식에서는 괄호를 그대로 두고 수를 앞에 씁니다.'],
          [r`(${p}-${q})\div ${k}`, r`\frac{${p}-${q}}{${k}}`, '나눗셈은 분수 꼴로 바꾸고, 분자의 식은 괄호 없이 씁니다.'],
          [r`${p}\times ${p}\times(-${k})\times ${q}`, `-${k}${p}^2${q}`, '부호와 수를 맨 앞에, 같은 문자의 곱은 거듭제곱으로 씁니다.'],
          [r`${k}\times ${p}\div ${q}`, r`\frac{${k}${p}}{${q}}`, '곱하고 나눈 결과를 분수로 나타냅니다.'],
          [r`${p}\div(${q}\times ${k})`, r`\frac{${p}}{${k}${q}}`, '괄호 안을 먼저 계산하여 분모에 씁니다.'],
        ];
        const [qq, aa, h] = items[t];
        return { q: r`다음 식을 곱셈 기호와 나눗셈 기호를 생략하여 나타내시오.<br>$${qq}$`, a: sol([h], aa) };
      },
      () => { // 평균, 할인 등
        const t = R(0, 4), p = 5 * R(1, 8), n = R(2, 5), k = R(2, 9);
        const sc = [
          [r`국어 점수가 $a$ 점, 수학 점수가 $b$ 점, 영어 점수가 ${60 + k}점일 때, 세 과목의 평균 점수`, r`$\dfrac{a+b+${60 + k}}{3}$ 점`, r`(점수의 합) $\div$ (과목 수)`],
          [r`정가가 $x$ 원인 물건을 ${p}% 할인하여 판매한 가격`, r`$${(100 - p) / 100}x$ 원`, r`(할인된 가격) $=$ (정가) $\times\left(1-\frac{${p}}{100}\right)$`],
          [r`십의 자리의 숫자가 $a$, 일의 자리의 숫자가 ${k}인 두 자리 자연수`, r`$10a+${k}$`, r`(십의 자리 숫자) $\times 10+$ (일의 자리 숫자)`],
          [r`$x$ 원의 ${p}%`, r`$\dfrac{${p}}{100}x$ 원`, r`$${p}\%=\frac{${p}}{100}$`],
          [r`한 모둠에 ${n}명씩 $x$ 개 모둠을 만들고 ${k}명이 남을 때, 전체 학생 수`, r`$${n}x+${k}$ 명`, r`(모둠 수 $\times$ 인원) $+$ (남은 학생)`],
        ][t];
        return { q: r`다음을 문자를 사용한 식으로 나타내시오.<br>${sc[0]}`, a: sol([sc[2]], sc[1], true) };
      },
      () => { // 시간, 속력
        const t = R(0, 3), a = R(2, 9), b = R(10, 55);
        const sc = [
          [r`$a$ 시간 ${b}분은 몇 분인가?`, r`$60a+${b}$ 분`, r`$1$ 시간 $=60$ 분이므로 $a$ 시간은 $60a$ 분`],
          [r`시속 $x$ km 로 ${a * 10}분 동안 걸었을 때 이동한 거리`, r`$\dfrac{${a}x}{6}$ km`, r`${a * 10}분 $=\frac{${a * 10}}{60}$ 시간 $=\frac{${a}}{6}$ 시간이므로 (거리) $=x\times\frac{${a}}{6}$`],
          [r`$x$ km 의 거리를 시속 ${a * 3} km 로 갈 때 걸리는 시간`, r`$\dfrac{x}{${a * 3}}$ 시간`, r`(시간) $=$ (거리) $\div$ (속력)`],
          [r`$a$ m 를 ${b}초 동안 달렸을 때의 속력(초속)`, r`초속 $\dfrac{a}{${b}}$ m`, r`(속력) $=$ (거리) $\div$ (시간)`],
        ][t];
        return { q: r`다음을 문자를 사용한 식으로 나타내시오.<br>${sc[0]}`, a: sol([sc[2]], sc[1], true) };
      }
    ],
    3: [
      () => { // 서술형 식 세우기
        const p = R(2, 9) * 100, q = R(2, 9), n = R(2, 6), t = R(0, 3);
        const sc = [
          [r`한 개에 ${p}원인 볼펜 $a$ 자루와 한 개에 ${p * q}원인 공책 $b$ 권을 사고 ${p * q * 10}원을 냈을 때의 거스름돈`, r`$${p * q * 10}-${p}a-${p * q}b$ 원`, '(낸 돈) $-$ (볼펜 값) $-$ (공책 값)'],
          [r`가로가 $a$ cm, 세로가 $b$ cm 인 직사각형의 가로를 ${n}배, 세로를 ${q} cm 늘렸을 때의 넓이`, r`$${n}a(b+${q})$ cm$^2$`, '새 가로는 $' + n + 'a$, 새 세로는 $b+' + q + '$'],
          [r`$a$ 개에 ${p * n}원인 귤 $b$ 개의 값`, r`$\dfrac{${p * n}b}{a}$ 원`, '귤 한 개의 값은 $\\frac{' + (p * n) + '}{a}$ 원'],
          [r`백의 자리 숫자가 $a$, 십의 자리 숫자가 $b$, 일의 자리 숫자가 ${q}인 세 자리 자연수`, r`$100a+10b+${q}$`, '각 자리 숫자에 자릿값을 곱해서 더합니다.'],
        ][t];
        return { q: r`다음을 문자를 사용한 식으로 나타내시오.<br>${sc[0]}`, a: sol([sc[2]], sc[1], true) };
      },
      () => { // 성냥개비 규칙
        const p = pick([3, 4, 5, 6]), n = R(6, 30), t = pick([0, 1]);
        const name = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형' }[p];
        const per = p - 1;
        const body = r`성냥개비로 ${name}을 한 줄로 이어 붙여 $n$ 개를 만들 때 필요한 성냥개비의 수를 $n$ 을 사용한 식으로 나타내고, $n=${n}$ 일 때의 개수를 구하시오.`;
        const f = r`${per}n+1`;
        const v = per * n + 1;
        return { q: body + (t ? r`<br>(첫 도형은 ${p}개, 이후 한 도형을 붙일 때마다 ${per}개씩 더 필요합니다.)` : ''),
          a: sol([r`처음 ${p}개에 $n-1$ 번 ${per}개씩 더하면 $${p}+${per}(n-1)=${f}$`, r`$n=${n}$ 이면 $${per}\times ${n}+1=${v}$`], r`$${f}$ ,  ${v}개`, true) };
      },
      () => { // 식 -> 문장 의미 해석
        const p = R(2, 9) * 100, q = R(2, 9) * 100, n = R(2, 9), m = R(2, 9);
        return { q: r`연필 한 자루의 값이 ${p}원, 지우개 한 개의 값이 ${q}원일 때, 연필 $${n}$ 자루와 지우개 $${m}$ 개를 사고 $a$ 원을 냈다. 거스름돈을 $a$ 를 사용한 식으로 나타내고, $a=${(p * n + q * m) + 1000}$ 일 때의 거스름돈을 구하시오.`,
          a: sol([r`거스름돈 $=a-(${p}\times ${n}+${q}\times ${m})=a-${p * n + q * m}$`, r`$a=${p * n + q * m + 1000}$ 이면 $${p * n + q * m + 1000}-${p * n + q * m}=1000$`], r`$a-${p * n + q * m}$ , 1000원`, true) };
      }
    ]
  };

  /* ---- 1. 식의 값 ---- */
  const L_1 = {
    1: [
      () => { const a = nzr(-5, 6, [0]), b = R(-9, 9), v = nz(-6, 6);
        return { q: r`$x=${v}$ 일 때, $${lin(a, b)}$ 의 값을 구하시오.`,
          a: sol([r`$x$ 에 $${v}$ 를 대입합니다. 음수는 괄호를 씁니다: $${a === 1 ? '' : a === -1 ? '-' : a}\cdot${par(v)}${b ? sg(b) : ''}$`, r`$${a * v}${b ? sg(b) : ''}=${a * v + b}$`], a * v + b) }; },
      () => { const k = R(2, 9), v = R(-5, 7);
        return { q: r`$a=${v}$ 일 때, $${k}a$ 의 값을 구하시오.`, a: sol([r`$${k}a=${k}\times ${par(v)}=${k * v}$`], k * v) }; },
      () => { const k = R(2, 9), v = R(-9, 9), b = R(1, 9), s = pick([1, -1]);
        return { q: r`$x=${v}$ 일 때, $${expr([[1, ''], [s * b, '']].slice(1).length ? [[1, '']] : [])}${''}x${s > 0 ? '+' : '-'}${b}$ 의 값을 구하시오.`.replace('x', 'x'),
          a: sol([r`$x$ 자리에 $${par(v)}$ 를 넣으면 $${par(v)}${s > 0 ? '+' : '-'}${b}=${v + s * b}$`], v + s * b) }; },
    ],
    2: [
      () => { const a = R(-4, 5), b = R(-4, 5), p = nzr(-5, 6, [1]), q = nzr(-5, 6);
        return { q: r`$a=${a},\ b=${b}$ 일 때, $${expr([[p, 'a'], [q, 'b']])}$ 의 값을 구하시오.`,
          a: sol([r`$a,\ b$ 에 각각 대입합니다: $${p}\cdot${par(a)}${sg(q)}\cdot${par(b)}$`, r`$${p * a}${sg(q * b)}=${p * a + q * b}$`], p * a + q * b) }; },
      () => { const a = R(-5, 5), b = nz(-4, 4);
        return { q: r`$a=${a},\ b=${b}$ 일 때, $ab-a+b$ 의 값을 구하시오.`,
          a: sol([r`$${par(a)}\times ${par(b)}-${par(a)}+${par(b)}=${a * b}${sg(-a)}${sg(b)}$`], a * b - a + b) }; },
      () => { const d = pick([2, 3, 4, 5]), t = nz(-4, 4), x = d * t, b = R(1, 9), k = nz(-5, 5);
        return { q: r`$x=${x}$ 일 때, $\dfrac{x}{${d}}${sg(k)}x$ 의 값을 구하시오.`.replace(r`\dfrac{x}{${d}}${sg(k)}x`, r`\dfrac{x}{${d}}${k > 0 ? '+' : '-'}${abs(k) === 1 ? '' : abs(k)}x`),
          a: sol([r`$\frac{${par(x)}}{${d}}=${t}$ 이므로 $${t}${sg(k * x)}$`], t + k * x) }; },
      () => { const a = nz(-4, 4), p = R(2, 6), k = R(2, 6);
        return { q: r`$a=${a}$ 일 때, $${p}a^2-${k}a$ 의 값을 구하시오.`,
          a: sol([r`$a^2=${par(a)}^2=${a * a}$ 이므로 $${p}\times ${a * a}-${k}\times ${par(a)}$`], p * a * a - k * a) }; },
    ],
    3: [
      () => { const x = nz(-6, -1), p = R(2, 5), q = R(2, 9);
        return { q: r`$x=${x}$ 일 때, $-x^2+${p}x-${q}$ 의 값을 구하시오.`,
          a: sol([r`$-x^2$ 은 $x^2$ 의 부호를 바꾼 것입니다. $x^2=${par(x)}^2=${x * x}$ 이므로 $-x^2=-${x * x}$`, r`$-${x * x}+${p}\times ${par(x)}-${q}=${-x * x}${sg(p * x)}-${q}$`], -x * x + p * x - q) }; },
      () => { const x = nz(-6, -1), p = R(2, 5);
        return { q: r`$x=${x}$ 일 때, $(-x)^2$ 과 $-x^2$ 의 값의 차 $(-x)^2-(-x^2)$ 를 구하시오.`,
          a: sol([r`$(-x)^2=${-x}^2=${x * x}$, $-x^2=-${par(x)}^2=-${x * x}$`, r`$${x * x}-(-${x * x})=${2 * x * x}$`], 2 * x * x) }; },
      () => { const n = pick([2, 3, 4, 5]), m = R(1, 3), a = R(1, 4) * n; // x = a/n 형태 분수
        const f = F(m * (a % n === 0 ? 1 : 1), n), k = R(2, 6), c = R(1, 9);
        const val = fsub(fmul(F(k), f), F(c)); // k*x - c, x = m/n
        const val2 = fadd(fmul(fmul(f, f), F(n * n)), F(0)); // (n x)^2
        return { q: r`$x=${ftex(f)}$ 일 때, $${k}x-${c}$ 의 값을 구하시오.`,
          a: sol([r`$${k}\times ${ftex(f)}-${c}=${ftex(fmul(F(k), f))}-${c}$`], ftex(val)) }; },
      () => { const T = 5 * R(1, 12), t = R(2, 9) ;
        const F1 = 9 * T / 5 + 32;
        return { q: r`섭씨온도 $C\,^\circ\text{C}$ 는 화씨온도 $\left(\frac{9}{5}C+32\right)^\circ\text{F}$ 와 같다. $C=${T}$ 일 때의 화씨온도를 구하시오.`,
          a: sol([r`$\frac{9}{5}\times ${T}+32=${9 * T / 5}+32$`], r`${F1}^\circ\text{F}`) }; },
      () => { const x = R(1, 9) * 5, T = R(2, 9);
        return { q: r`기온이 $x\,^\circ\text{C}$ 일 때 소리의 속력은 초속 $(331+0.6x)$ m 이다. 기온이 $${x}\,^\circ\text{C}$ 일 때 번개가 친 후 ${T}초 뒤에 천둥소리를 들었다면 번개가 친 곳까지의 거리는 몇 m 인가?`,
          a: sol([r`속력 $=331+0.6\times ${x}=${331 + 0.6 * x}$ (m/초)`, r`거리 $=$ 속력 $\times$ 시간 $=${331 + 0.6 * x}\times ${T}$`], r`${Math.round((331 + 0.6 * x) * T * 10) / 10}\text{ m}`) }; },
      () => { const a = nz(-4, 4), x = nz(-4, 4), b = R(-9, 9), v = a * x + b;
        return { q: r`$x=${x}$ 일 때, $ax${b ? sg(b) : ''}$ 의 값이 $${v}$ 이다. 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$a\times ${par(x)}${b ? sg(b) : ''}=${v}$ 이므로 $${x}a=${v - b}$`], a) }; },
    ]
  };

  /* ---- 2. 다항식의 용어 ---- */
  const rndPoly = () => { const a = nzr(-9, 9, []), b = nzr(-9, 9), c = nzr(-9, 9); const v = pick(['x', 'x', 'y', 'a']); return { a, b, c, v, s: expr([[a, `${v}^2`], [b, v], [c, '']]) }; };
  const L_2 = {
    1: [
      () => { const p = rndPoly(), t = R(0, 3), v = p.v;
        const qs = [
          [r`다항식 $${p.s}$ 에서 $${v}$ 의 계수`, p.b], [r`다항식 $${p.s}$ 에서 상수항`, p.c],
          [r`다항식 $${p.s}$ 에서 $${v}^2$ 의 계수`, p.a], [r`다항식 $${p.s}$ 의 차수`, 2]
        ][t];
        return { q: qs[0] + '를 구하시오.'.replace('를 구하시오.', t === 3 ? '를 구하시오.' : '을 구하시오.'),
          a: sol([r`다항식 $${p.s}$ 의 항은 $${p.a < 0 ? p.a : p.a}${v}^2,\ ${p.b}${v},\ ${p.c}$ 입니다.`.replace(/\$([^$]*)\$ 입니다\.$/, '$1 입니다.').replace(/^다항식 \$/, '다항식 $'), '문자 앞에 곱해진 수가 계수, 문자가 없는 항이 상수항, 차수가 가장 높은 항의 차수가 다항식의 차수입니다.'], qs[1]) }; },
      () => { const p = rndPoly();
        return { q: r`다항식 $${p.s}$ 의 항의 개수를 구하시오.`, a: sol([r`항은 덧셈 기호(+)로 이어진 각각의 부분입니다. $${p.a}${p.v}^2,\ ${p.b}${p.v},\ ${p.c}$ 의 $3$ 개입니다.`], 3) }; },
      () => { const a = nzr(-9, 9, [1, -1]), b = nzr(-9, 9), v = pick(['x', 'y', 'a']);
        return { q: r`$${v}$ 의 계수가 $${a}$, 상수항이 $${b}$ 인 일차식을 쓰시오.`, a: sol([r`$${v}$ 앞에 계수를 곱하고 상수항을 더합니다.`], lin(a, b, v)) }; },
    ],
    2: [
      () => { // 일차식 개수
        const pool = [];
        const mk = () => {
          const a = nzr(-6, 6), b = nzr(-6, 6);
          const lib = [
            [lin(a, b), true], [lin(a, b), true],
            [poly([nzr(-5, 5), 0, b]).replace(/^/, ''), false],
            [r`\frac{${abs(a)}}{x}+${abs(b)}`, false],
            [String(b), false],
            [r`\frac{${abs(a)}x}{${R(2, 5)}}${sg(b)}`, true],
            [r`${a}x^2-${a}x^2+${abs(b)}x`, false],
            [r`x\times x${sg(b)}`, false],
          ];
          return lib;
        };
        const lib = mk();
        const chosen = shuffle(lib).slice(0, 5);
        // 마지막 항목('a x^2 - a x^2 + bx')은 정리하면 일차식이지만 학교 판별은 정리 후 차수이므로 true
        const items = chosen.map(([s, ok]) => [s, s.includes('x^2-') ? true : (s.includes('x\\times x') ? false : ok)]);
        const cnt = items.filter(x => x[1]).length;
        const list = items.map((x, i) => `${NUM[i]} $${x[0]}$`).join('<br>');
        const why = items.map((x, i) => `${NUM[i]} ${x[1] ? '일차식 (정리하면 차수가 1)' : '일차식이 아님'}`).join(', ');
        return { q: r`다음 식 중 $x$ 에 대한 일차식인 것은 모두 몇 개인지 구하시오.<br>${list}`, a: sol([why], cnt, false) };
      },
      () => { // 동류항
        const k = nzr(-9, 9, [0]), m = nzr(-9, 9), n = R(2, 7);
        const base = lin(k, 0);
        const good = pick([lin(m, 0), r`\frac{${n}}{${n + 1}}x`]);
        const bads = shuffle([r`${m}y`, r`${m}x^2`, String(abs(m) + 1), r`${m}xy`]).slice(0, 3);
        const pos = R(0, 3);
        const opts = bads.slice(); opts.splice(pos, 0, good);
        return { q: r`다음 중 $${base}$ 와 동류항인 것의 번호를 쓰시오.<br>${opts.map((s, i) => `${NUM[i]} $${s}$`).join('<br>')}`,
          a: sol([r`동류항은 문자와 차수가 모두 같은 항입니다. $x$ 의 일차항은 $${good}$ 뿐입니다.`], NUM[pos], true) };
      },
      () => { const p = rndPoly();
        return { q: r`다항식 $${p.s}$ 에서 $${p.v}^2$ 의 계수와 상수항의 합을 구하시오.`, a: sol([r`$${p.v}^2$ 의 계수는 $${p.a}$, 상수항은 $${p.c}$ 입니다.`], p.a + p.c) }; },
      () => { const p = rndPoly();
        return { q: r`다항식 $${p.s}$ 에서 $${p.v}$ 의 계수를 $a$, 상수항을 $b$ 라 할 때, $a-b$ 의 값을 구하시오.`, a: sol([r`$a=${p.b},\ b=${p.c}$ 이므로 $a-b=${p.b}-${par(p.c)}$`], p.b - p.c) }; },
    ],
    3: [
      () => { const k = R(-6, 6), m = nzr(-5, 5), q = R(-9, 9), v = pick(['x', 'a'.replace('a', 'x')]);
        const a = pick(['a']);
        const coef = k === 0 ? 'a' : `a${k > 0 ? '-' : '+'}${abs(k)}`;
        return { q: r`$x$ 에 대한 식 $(${coef})x^2+${m < 0 ? '(' + m + ')' : m}x${q ? sg(q) : ''}$ 이 $x$ 에 대한 일차식이 되도록 하는 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`일차식이 되려면 $x^2$ 의 계수가 $0$ 이어야 합니다. $${coef}=0$ 에서 $a=${k}$`, r`($x$ 의 계수 $${m}\ne0$ 이므로 일차식이 맞습니다.)`], k) }; },
      () => { const a = nzr(-9, 9), b = nzr(-9, 9), c = nzr(-9, 9), t = R(0, 2);
        const s = expr([[a, 'x^2'], [b, 'x'], [c, '']]);
        const q = [
          [r`$x^2$ 의 계수를 $p$, $x$ 의 계수를 $q$, 상수항을 $s$ 라 할 때, $p+q+s$`, a + b + c],
          [r`$x^2$ 의 계수를 $p$, $x$ 의 계수를 $q$, 상수항을 $s$ 라 할 때, $p-q+s$`, a - b + c],
          [r`$x^2$ 의 계수를 $p$, $x$ 의 계수를 $q$, 상수항을 $s$ 라 할 때, $pq-s$`, a * b - c]][t];
        return { q: r`다항식 $${s}$ 에서 ${q[0]}의 값을 구하시오.`, a: sol([r`$p=${a},\ q=${b},\ s=${c}$ 을 대입합니다.`], q[1]) }; },
      () => { const n = R(2, 6), a = nzr(-5, 6), b = nzr(-5, 6);
        const f1 = F(a, n), f2 = F(b, n + 1);
        return { q: r`일차식 $${fpoly(f1, f2)}$ 에서 $x$ 의 계수와 상수항의 합을 구하시오.`,
          a: sol([r`$x$ 의 계수는 $${ftex(f1)}$, 상수항은 $${ftex(f2)}$ 입니다.`], ftex(fadd(f1, f2))) }; },
      () => { const k = R(1, 6), p = nzr(-5, 5), s = pick([1, -1]);
        return { q: r`$x$ 에 대한 식 $(a-${k})x^2+(b${s > 0 ? '+' : '-'}${p < 0 ? -p : p})x+7$ 이 일차식이 되도록 하는 $a$ 와 $b$ 의 조건을 구하시오.`.replace(`(b${s > 0 ? '+' : '-'}${p < 0 ? -p : p})`, `(b${s > 0 ? '+' : '-'}${abs(p)})`),
          a: sol([r`$x^2$ 의 계수 $a-${k}=0$ 이므로 $a=${k}$`, r`$x$ 의 계수 $b${s > 0 ? '+' : '-'}${abs(p)}\ne0$ 이므로 $b\ne${s > 0 ? -abs(p) : abs(p)}$`], r`$a=${k},\ b\ne${s > 0 ? -abs(p) : abs(p)}$`) }; },
    ]
  };

  /* ---- 3. 일차식의 계산 ---- */
  const L_3 = {
    1: [
      () => { const a = nzr(-9, 9), b = nzr(-9, 9), c = nzr(-9, 9), v = pick(['x', 'a', 'y']);
        const sum = a + b + c;
        return { q: r`다음을 계산하시오.<br>$${expr([[a, v], [b, v], [c, v]])}$`, a: sol([r`동류항끼리는 계수끼리 더합니다. $(${a})+(${b})+(${c})=${sum}$`], sum === 0 ? '0' : lin(sum, 0, v)) }; },
      () => { const k = nzr(-7, 7, [1]), a = nzr(-6, 6), b = nzr(-9, 9);
        return { q: r`다음을 계산하시오.<br>$${pstr(k, lin(a, b))}$`, a: sol([r`분배법칙: $${k}\times(${a}x)${sg(k * b)}$`], lin(k * a, k * b)) }; },
      () => { const k = nzr(-6, 6, [1]), a = nzr(-6, 6), b = nzr(-6, 6);
        return { q: r`다음을 계산하시오.<br>$(${lin(a * k, b * k)})\div ${par(k)}$`, a: sol([r`각 항을 $${k}$ 로 나눕니다. $${a * k}x\div${par(k)}=${a}x,\ ${b * k}\div${par(k)}=${b}$`], lin(a, b)) }; },
      () => { const a = nzr(-6, 6), b = nzr(-6, 6), c = nzr(-6, 6), d = nzr(-6, 6);
        return { q: r`다음을 계산하시오.<br>$(${lin(a, b)})+(${lin(c, d)})$`, a: sol([r`괄호를 풀고 동류항끼리 모읍니다: $(${a}+${par(c)})x+(${b}+${par(d)})$`], lin(a + c, b + d)) }; },
    ],
    2: [
      () => { const a = nzr(-6, 6), b = nzr(-6, 6), c = nzr(-6, 6), d = nzr(-6, 6);
        return { q: r`다음을 계산하시오.<br>$(${lin(a, b)})-(${lin(c, d)})$`, a: sol([r`뒤 괄호 앞의 $-$ 는 괄호 속 모든 항의 부호를 바꿉니다.`, r`$${lin(a, b)}${sg(-c).replace(/^([+-])/, '$1')}x${sg(-d)}$ → $(${a}-${par(c)})x+(${b}-${par(d)})$`], lin(a - c, b - d)) }; },
      () => { const k = nzr(-5, 5, [1]), m = nzr(-5, 5, [1]), a = nzr(-4, 4), b = nzr(-5, 5), c = nzr(-4, 4), d = nzr(-5, 5);
        return { q: r`다음을 계산하시오.<br>$${pstr(k, lin(a, b))}+${m < 0 ? '(' + m + ')' : m}(${lin(c, d)})$`.replace(/\+\((-\d+)\)\(/, '$1(').replace(/\+(\d+)\(/, '+$1('),
          a: sol([r`각각 분배법칙으로 괄호를 풉니다: $${lin(k * a, k * b)}$ 와 $${lin(m * c, m * d)}$`, r`동류항끼리 더합니다.`], lin(k * a + m * c, k * b + m * d)) }; },
      () => { const k = R(2, 5), m = R(2, 6), a = nzr(-5, 5), b = nzr(-5, 5);
        return { q: r`다음을 계산하시오.<br>$\dfrac{${lin(a * k, b * k)}}{${k}}\times ${m}$`, a: sol([r`분자를 ${k}로 나누면 $${lin(a, b)}$ 이므로 여기에 ${m}을 곱합니다.`], lin(a * m, b * m)) }; },
      () => { const k = R(2, 6), a = nzr(-5, 5), b = nzr(-5, 5);
        return { q: r`다음을 계산하시오.<br>$(${lin(a, b)})\div\dfrac{1}{${k}}$`, a: sol([r`$\div\frac{1}{${k}}$ 은 $\times ${k}$ 와 같습니다.`], lin(a * k, b * k)) }; },
    ],
    3: [
      () => { const p = R(2, 4), q = R(2, 5), a = nzr(-4, 5), b = nzr(-4, 5), c = nzr(-4, 5), d = nzr(-4, 5);
        const A = F(a, p), B = F(b, p), C = F(c, q), D = F(d, q);
        return { q: r`다음을 계산하시오.<br>$\dfrac{${lin(a, b)}}{${p}}+\dfrac{${lin(c, d)}}{${q}}$`,
          a: sol([r`분모 ${p}, ${q}의 최소공배수 $${lcm(p, q)}$ 로 통분합니다.`, r`계수는 $${ftex(fadd(A, C))}$, 상수항은 $${ftex(fadd(B, D))}$`], fpoly(fadd(A, C), fadd(B, D))) }; },
      () => { const p = R(2, 4), q = R(2, 5), a = nzr(-4, 5), b = nzr(-4, 5), c = nzr(-4, 5), d = nzr(-4, 5);
        const A = F(a, p), B = F(b, p), C = F(c, q), D = F(d, q);
        return { q: r`다음을 계산하시오.<br>$\dfrac{${lin(a, b)}}{${p}}-\dfrac{${lin(c, d)}}{${q}}$`,
          a: sol([r`통분하고 뒤 분수의 부호에 주의하여 뺍니다. 최소공배수는 $${lcm(p, q)}$ 입니다.`], fpoly(fsub(A, C), fsub(B, D))) }; },
      () => { const a = nzr(-5, 5), b = nzr(-5, 5), c = nzr(-5, 5), d = nzr(-5, 5), e = nzr(-5, 5), f = nzr(-5, 5);
        // 어떤 식에 (c x + d) 를 더하면 (a x + b)... 바르게 계산한 식 = A - (cx+d), A = (ax+b) - (cx+d)
        const A0 = a - c, A1 = b - d; // 어떤 식
        return { q: r`어떤 식에 $${lin(c, d)}$ 를 더해야 할 것을 잘못하여 뺐더니 $${lin(a, b)}$ 가 되었다. 바르게 계산한 식을 구하시오.`,
          a: sol([r`어떤 식을 $A$ 라 하면 $A-(${lin(c, d)})=${lin(a, b)}$ 이므로 $A=${lin(a, b)}+(${lin(c, d)})=${lin(a + c, b + d)}$`, r`바르게 계산하면 $A+(${lin(c, d)})=${lin(a + c, b + d)}+(${lin(c, d)})$`], lin(a + 2 * c, b + 2 * d)) }; },
      () => { const a = nzr(-4, 4), b = nzr(-6, 6), c = nzr(-4, 4), d = nzr(-6, 6), e = nzr(-4, 4);
        // a x - { b - (c x + d) } + e x → a x - b + c x + d + e x
        return { q: r`다음을 계산하시오.<br>$${lin(a, 0)}-\{${b}-(${lin(c, d)})\}${e < 0 ? '' : '+'}${lin(e, 0)}$`.replace(/\+-/, '-'),
          a: sol([r`안쪽 괄호부터 풉니다. $${b}-(${lin(c, d)})=${lin(-c, b - d)}$`, r`중괄호 앞이 $-$ 이므로 부호를 바꾸면 $${lin(a, 0)}${lin(c, d - b) ? '' : ''}$ 에서 $x$ 의 계수는 $${a}+${par(c)}+${par(e)}$, 상수항은 $${d - b}$`], lin(a + c + e, d - b)) }; },
      () => { const a = nzr(-4, 4), b = nzr(-5, 5), m = nzr(-4, 4), d = nzr(-5, 5), c = nzr(-4, 4), e = R(-5, 5);
        return { q: r`$(${lin(a, b)})+(\square x${sg(-d).replace(/^[+-]0$/, '')}${''})$ 의 계산 결과가 ... `, a: '' }; },
    ]
  };
  // 마지막 생성기(□ 문제)를 올바르게 교체
  L_3[3].pop();
  L_3[3].push(() => {
    const a = nzr(-5, 5), b = nzr(-6, 6), m = nzr(-5, 5), d = nzr(-6, 6);
    return { q: r`$(${lin(a, b)})+(\square\,x${d < 0 ? '-' : '+'}${abs(d)})=${lin(a + m, b + d)}$ 일 때, $\square$ 안에 알맞은 수를 구하시오.`,
      a: sol([r`$x$ 의 계수끼리: $${a}+\square=${a + m}$ 이므로 $\square=${m}$`], m) };
  });

  /* ═══════════════ 일차방정식 ═══════════════ */

  /* ---- 0. 방정식과 항등식, 등식의 성질 ---- */
  const E_0 = {
    1: [
      () => { // 해 고르기
        const k = nz(-6, 6), a = nzr(-5, 5, [1, -1]), b = R(-9, 9);
        const c = a * k + b, opts = [c];
        while (opts.length < 4) { const w = c + nz(-6, 6); if (!opts.includes(w)) opts.push(w); }
        const sh = shuffle(opts), pos = sh.indexOf(c);
        return { q: r`$x=${k}$ 가 해인 방정식을 고르시오.<br>${sh.map((v, i) => `${NUM[i]} $${lin(a, b)}=${v}$`).join('<br>')}`,
          a: sol([r`$x=${k}$ 를 좌변 $${lin(a, b)}$ 에 대입하면 $${a * k + b}$ 입니다. 우변이 $${c}$ 인 등식이 참입니다.`], NUM[pos], true) };
      },
      () => { // 항등식 고르기
        const k = nzr(-5, 6, [1]), a = nzr(-6, 6), m = nzr(-4, 4);
        const items = [[pstr(k, lin(1, a)) + '=' + lin(k, k * a), true], [pstr(k, lin(1, a)) + '=' + lin(k, k * a + m), false], [lin(k, a) + '=' + lin(k, a + m), false], [lin(1, a) + '=' + lin(2, a), false]];
        const sh = shuffle(items), pos = sh.findIndex(x => x[1]);
        return { q: r`다음 중 $x$ 의 값에 관계없이 항상 참인 등식(항등식)을 고르시오.<br>${sh.map((x, i) => `${NUM[i]} $${x[0]}$`).join('<br>')}`,
          a: sol([r`좌변을 정리해서 우변과 완전히 같아지는 것은 ${NUM[pos]} 뿐입니다.`], NUM[pos], true) };
      },
      () => { const a = nz(-9, 9), b = nz(-9, 9), t = R(0, 1);
        if (t === 0) return { q: r`등식 $x${sg(a)}=${b}$ 의 양변에 같은 수를 더하거나 빼어 $x=\square$ 꼴로 만들 때, $\square$ 에 알맞은 수를 구하시오.`, a: sol([r`양변에 $${-a}$ 를 더하면 $x=${b}${sg(-a)}$`], b - a) };
        const k = nzr(-7, 7, [1]);
        return { q: r`등식 $${lin(k, 0)}=${k * a}$ 의 양변을 $${k}$ 로 나누어 $x=\square$ 꼴로 만들 때, $\square$ 에 알맞은 수를 구하시오.`, a: sol([r`양변을 $${k}$ 로 나누면 $x=\frac{${k * a}}{${k}}$`], a) }; },
    ],
    2: [
      () => { const k = nz(-6, 6), a = nzr(-5, 5, [1, -1]), b = R(-9, 9), c = a * k + b;
        return { q: r`$x$ 에 대한 방정식 $ax${sg(b)}=${c}$ 의 해가 $x=${k}$ 일 때, 상수 $a$ 의 값을 구하시오.`.replace(`ax${sg(b)}`, b ? `ax${sg(b)}` : 'ax'),
          a: sol([r`$x=${k}$ 를 대입하면 $a\times ${par(k)}${b ? sg(b) : ''}=${c}$`, r`$${k}a=${c - b}$`], a) }; },
      () => { const a = R(-6, 6), b = R(-6, 6), c = nzr(-6, 6), d = R(-6, 6);
        const lhs = lin(1 * 0 + c, 0).length ? '' : '';
        return { q: r`$ax${sg(b)}=${lin(c, d)}$ 이 $x$ 에 대한 항등식이 되도록 하는 상수 $a,\ b$ 에 대하여 ... `.replace(/ 이 .*$/, ''), a: '' };
      },
      () => { const a = nzr(-6, 6), b = nzr(-6, 6), p = nzr(-5, 5, [1]); // a x + b = c x + d 이항
        const x0 = nz(-6, 6), c = nzr(-6, 6, [a]), d = a * x0 + b - c * x0;
        return { q: r`방정식 $${dis(a, b, c, d)}$ 를 이항하여 $\square x=\triangle$ 꼴로 정리했을 때 $\square$ 와 $\triangle$ 에 알맞은 수를 차례로 쓰시오.`,
          a: sol([r`$x$ 항은 왼쪽, 수는 오른쪽으로 이항합니다. $(${a}-${par(c)})x=${d}-${par(b)}$`], r`$\square=${a - c},\ \triangle=${d - b}$`) }; },
      () => { const x0 = nz(-8, 8), a = nzr(-5, 5, [1, -1]), b = R(-9, 9);
        return { q: r`등식의 성질을 이용하여 방정식 $${lin(a, b)}=${a * x0 + b}$ 를 푸시오.`,
          a: sol([r`양변에서 $${b}$ 를 ${b >= 0 ? '뺍니다' : '더합니다'}: $${lin(a, 0)}=${a * x0}$`, r`양변을 $${a}$ 로 나눕니다.`], r`x=${x0}`) }; },
    ],
    3: [
      () => { const p = nzr(-4, 5, [0]), q = R(-6, 6), s = nzr(-6, 6), t = R(-6, 6);
        // (a-p) x + q = s x + t 가 항등식: a - p = s , q = t
        const a = s + p;
        return { q: r`$x$ 에 대한 등식 $(a${p > 0 ? '-' : '+'}${abs(p)})x+${q}=${lin(s, t)}$ 가 $x$ 의 값에 관계없이 항상 성립할 때, 상수 $a$ 와 우변의 상수항 관계를 이용하여 $a$ 의 값을 구하시오.`.replace('+' + q + '=', (q < 0 ? '' : '+') + q + '='),
          a: sol([r`항등식이므로 $x$ 의 계수끼리 같아야 합니다. $a${p > 0 ? '-' : '+'}${abs(p)}=${s}$`], a) };
      },
      () => { const p = R(-4, 4), r1 = nzr(-5, 5), q = R(-6, 6), s = R(-6, 6);
        // (a - p) x + q = r1 x + s 해가 없다: a - p = r1, q != s
        const a = p + r1, q2 = q === s ? q + 1 : q;
        return { q: r`$x$ 에 대한 방정식 $(a${p >= 0 ? '-' : '+'}${abs(p)})x${q2 ? (q2 < 0 ? '-' + abs(q2) : '+' + q2) : ''}=${lin(r1, s)}$ 의 해가 없을 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`해가 없으려면 $x$ 의 계수는 같고 상수항은 달라야 합니다.`, r`$a${p >= 0 ? '-' : '+'}${abs(p)}=${r1}$ 이므로 $a=${a}$ (상수항 $${q2}\ne${s}$ 이므로 조건 성립)`], a) };
      },
      () => { const k = nzr(-5, 5), p = nzr(-4, 4), q = nzr(-6, 6), mm = R(-5, 5);
        // (a - k) x + p = q : 일차방정식이 되려면 a != k
        return { q: r`$x$ 에 대한 방정식 $(a${k >= 0 ? '-' : '+'}${abs(k)})x+${p < 0 ? '(' + p + ')' : p}=${q}$ 가 일차방정식이 되기 위한 상수 $a$ 의 조건을 구하시오.`.replace(`+(${p})`, p < 0 ? `${p}` : `+${p}`),
          a: sol([r`일차방정식이 되려면 $x$ 의 계수가 $0$ 이 아니어야 합니다.`, r`$a${k >= 0 ? '-' : '+'}${abs(k)}\ne0$ 이므로 $a\ne${k}$`], r`a\ne${k}`) };
      },
      () => { const x0 = nz(-4, 4), c = nzr(-5, 5), a = nzr(-5, 5, [c]), b = R(-6, 6), d = a * x0 + b - c * x0;
        return { q: r`$x$ 에 대한 방정식 $ax${b ? sg(b) : ''}=${lin(c, d)}$ 의 해가 $x=${x0}$ 일 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$x=${x0}$ 를 대입하면 $${x0}a${b ? sg(b) : ''}=${c * x0 + d}$`, r`$${x0}a=${c * x0 + d - b}$`], a) }; },
    ]
  };
  // 두 번째 생성기(응용 둘째 칸)의 임시 항목 교체: 항등식 상수 구하기
  E_0[2][1] = () => {
    const a = nzr(-6, 6), b = nzr(-6, 6);
    return { q: r`$x$ 에 대한 등식 $ax${sg(b)}=${lin(a, b)}$ ... `.replace(/ \.\.\.$/, ''), a: '' };
  };
  E_0[2][1] = () => {
    const p = nzr(-6, 6), s = nzr(-6, 6);
    const A = p, B = s;
    return { q: r`$ax+3=${lin(A, 0)}+b$ 가 $x$ 에 대한 항등식일 때, $a+b$ 의 값을 구하시오. (단, $a,\ b$ 는 상수이다.)`.replace('+3=' + lin(A, 0), '+3=' + lin(A, 0)) + r``,
      a: sol([r`$x$ 의 계수끼리: $a=${A}$, 상수항끼리: $3=b$`], A + 3) };
  };

  /* ---- 1. 일차방정식의 풀이 (이항·괄호) ---- */
  const buildEq = () => ({});
  const E_1 = {
    1: [
      () => { const t = R(0, 2), x0 = nz(-9, 9);
        if (t === 0) { const a = nzr(-9, 9);
          return { q: r`일차방정식 $x${sg(a)}=${x0 + a}$ 를 푸시오.`, a: sol([r`상수항 $${a}$ 를 이항하면 $x=${x0 + a}${sg(-a)}$`], r`x=${x0}`) }; }
        if (t === 1) { const a = nzr(-9, 9, [1]);
          return { q: r`일차방정식 $${lin(a, 0)}=${a * x0}$ 를 푸시오.`, a: sol([r`양변을 $${a}$ 로 나눕니다.`], r`x=${x0}`) }; }
        const a = nzr(-9, 9, [1, -1]), b = nzr(-9, 9);
        return { q: r`일차방정식 $${lin(a, b)}=${a * x0 + b}$ 를 푸시오.`, a: sol([r`상수항을 이항: $${lin(a, 0)}=${a * x0}$`, r`양변을 $${a}$ 로 나누면 $x=${x0}$`], r`x=${x0}`) };
      },
      () => { const x0 = R(-7, 7), a = nzr(-6, 6), c = nzr(-6, 6, [a]), b = R(-9, 9);
        const d = a * x0 + b - c * x0;
        return { q: r`일차방정식 $${dis(a, b, c, d)}$ 를 푸시오.`, a: sol(solveSteps(a, b, c, d), r`x=${x0}`) }; },
      () => { const x0 = nz(-8, 8), k = nzr(-6, 6, [1]), b = nzr(-6, 6);
        return { q: r`일차방정식 $${k}x${sg(b)}=${k * x0 + b}$ 의 해를 구하시오.`.replace(`${k}x`, lin(k, 0)), a: sol([r`$${lin(k, 0)}=${k * x0}$`], r`x=${x0}`) }; },
    ],
    2: [
      () => { const x0 = R(-6, 6), k = nzr(-5, 5, [1]), b = nzr(-6, 6), c = nzr(-5, 5, [k]);
        const d = k * (x0 + b) - c * x0;
        return { q: r`일차방정식 $${pstr(k, lin(1, b))}=${lin(c, d)}$ 를 푸시오.`,
          a: sol([r`괄호를 풀면 $${lin(k, k * b)}=${lin(c, d)}$`, ...solveSteps(k, k * b, c, d)], r`x=${x0}`) }; },
      () => { const x0 = R(-6, 6), p = nzr(-4, 4, [1]), a = nzr(-6, 6), q = nzr(-4, 4, [1, p]), b = nzr(-6, 6);
        const rr = p * (x0 + a) - q * (x0 + b);
        return { q: r`일차방정식 $${pstr(p, lin(1, a))}=${pstr(q, lin(1, b))}${rr ? sg(rr) : ''}$ 를 푸시오.`,
          a: sol([r`양쪽 괄호를 풀면 $${lin(p, p * a)}=${lin(q, q * b + rr)}$`, ...solveSteps(p, p * a, q, q * b + rr)], r`x=${x0}`) }; },
      () => { const x0 = R(-6, 6), k = nzr(-4, 4, [1]), a = nzr(-4, 4), m = nzr(-9, 9), c = nzr(-5, 5, [k * a]);
        const d = k * (a * x0 + 1) + m - c * x0;
        return { q: r`일차방정식 $${pstr(k, lin(a, 1))}${sg(m)}=${lin(c, d)}$ 를 푸시오.`,
          a: sol([r`괄호를 풀면 $${lin(k * a, k + m)}=${lin(c, d)}$`, ...solveSteps(k * a, k + m, c, d)], r`x=${x0}`) }; },
    ],
    3: [
      () => { const x0 = R(-5, 5), k1 = nzr(-4, 4, [1]), a1 = nzr(-3, 3), b1 = nzr(-5, 5), m1 = R(-6, 6), k2 = nzr(-4, 4, [1]), a2 = nzr(-3, 3, [k1 * a1 / k2]), b2 = nzr(-5, 5);
        const m2 = k1 * (a1 * x0 + b1) + m1 - k2 * (a2 * x0 + b2);
        if (k1 * a1 === k2 * a2) return E_1[3][0]();
        return { q: r`일차방정식 $${pstr(k1, lin(a1, b1))}${m1 ? sg(m1) : ''}=${pstr(k2, lin(a2, b2))}${m2 ? sg(m2) : ''}$ 를 푸시오.`,
          a: sol([r`양변의 괄호를 분배법칙으로 풉니다.`, r`$${lin(k1 * a1, k1 * b1 + m1)}=${lin(k2 * a2, k2 * b2 + m2)}$`, ...solveSteps(k1 * a1, k1 * b1 + m1, k2 * a2, k2 * b2 + m2)], r`x=${x0}`) }; },
      () => { const a = nzr(-7, 7), b = nzr(-9, 9), c = nzr(-7, 7, [a]), d = nzr(-9, 9);
        const f = F(d - b, a - c);
        return { q: r`일차방정식 $${dis(a, b, c, d)}$ 의 해를 기약분수 또는 정수로 나타내시오.`,
          a: sol(solveSteps(a, b, c, d), `x=${ftex(f)}`) }; },
      () => { const x0 = nz(-5, 5), p = nzr(-5, 5), q = nzr(-5, 5), s = R(-5, 5), a = nzr(-7, 7, [1]), m = nzr(-6, 6, [0]);
        // 두 방정식의 해가 같다: p x + q = r0 (해 x0),  a x + m = n x + s2, a를 구함
        const r0 = p * x0 + q, n = nzr(-5, 5), a2 = nzr(-5, 5, [n]), s2 = a2 * x0 + m - n * x0;
        return { q: r`두 일차방정식 $${lin(p, q)}=${r0}$ 와 $ax${sg(m)}=${lin(n, s2)}$ 의 해가 같을 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`첫 번째 방정식의 해는 $x=${x0}$ 입니다.`, r`두 번째 방정식에 $x=${x0}$ 를 대입하면 $${x0}a${sg(m)}=${n * x0 + s2}$`], a2) }; },
      () => { const x0 = R(-5, 5), a = nzr(-5, 5), b = nzr(-5, 5), c = nzr(-4, 4, [1]), k = nzr(-4, 4, [1]);
        // a(x+b) - c x = k x + d
        const d = a * (x0 + b) - c * x0 - k * x0;
        if (a - c - k === 0) return E_1[3][3]();
        return { q: r`일차방정식 $${pstr(a, lin(1, b))}${sg(-c).replace(/^\+/, '+')}x=${lin(k, d)}$ 를 푸시오.`.replace(/\$$/, '$'),
          a: sol([r`괄호를 풀고 이항하면 $(${a}${sg(-c)}${sg(-k)})x=${d}${sg(-a * b)}$`], r`x=${x0}`) }; },
    ]
  };

  /* ---- 2. 분수·소수 계수, 비례식 ---- */
  const E_2 = {
    1: [
      () => { const p = R(2, 6), t = nz(-6, 6), a = nzr(-9, 9);
        return { q: r`일차방정식 $\dfrac{x}{${p}}${sg(a)}=${t + a}$ 를 푸시오.`, a: sol([r`상수항을 이항하면 $\frac{x}{${p}}=${t}$`, r`양변에 $${p}$ 를 곱하면 $x=${p * t}$`], r`x=${p * t}`) }; },
      () => { const p = R(2, 6), q = R(1, 7), v = R(-6, 6);
        return { q: r`일차방정식 $\dfrac{x${sg(q)}}{${p}}=${v}$ 를 푸시오.`.replace(`x${sg(q)}`, lin(1, q)), a: sol([r`양변에 $${p}$ 를 곱하면 $${lin(1, q)}=${p * v}$`], r`x=${p * v - q}`) }; },
      () => { const A = nzr(-9, 9), x0 = nz(-8, 8);
        return { q: r`일차방정식 $${dec(A)}${A < 0 ? '' : ''}x=${(A * x0) / 10}$ 를 푸시오.`.replace(`$${dec(A)}x`, `$${A < 0 ? '-' : ''}${dec(A)}x`), a: sol([r`양변에 $10$ 을 곱하면 $${lin(A, 0)}=${A * x0}$`], r`x=${x0}`) }; },
      () => { const A = nzr(-9, 9, [10]), B = nzr(-9, 9), x0 = nz(-6, 6);
        return { q: r`일차방정식 $${dpoly(A, B)}=${(A * x0 + B) / 10}$ 를 푸시오.`, a: sol([r`양변에 $10$ 을 곱하면 $${lin(A, B)}=${A * x0 + B}$`, ...[r`$${lin(A, 0)}=${A * x0}$`]], r`x=${x0}`) }; },
    ],
    2: [
      () => { const p = pick([2, 3, 4, 5]), q = pick([2, 3, 4, 6]), x0 = nz(-6, 6), a = nzr(-5, 5), c = nzr(-5, 5);
        // (x+a)/p = (c x + d)/q  -> choose v: x0 + a = p v?  generalize with a to make integer
        const v = nz(-4, 4), aa = p * v - x0, d = q * v - c * x0;
        if (p === q) return E_2[2][0]();
        return { q: r`일차방정식 $\dfrac{${lin(1, aa)}}{${p}}=\dfrac{${lin(c, d)}}{${q}}$ 를 푸시오.`,
          a: sol([r`양변에 $${p}$ 와 $${q}$ 의 최소공배수 $${lcm(p, q)}$ 를 곱합니다.`, r`$${lcm(p, q) / p}(${lin(1, aa)})=${lcm(p, q) / q}(${lin(c, d)})$`, r`괄호를 풀고 정리하면 $x=${x0}$`], r`x=${x0}`) }; },
      () => { const p = pick([2, 3, 4, 5]), q = pick([2, 3, 4, 6]), L = lcm(p, q), t = nz(-4, 4), x0 = L * t;
        if (p === q) return E_2[2][1]();
        const c = x0 / p + x0 / q;
        return { q: r`일차방정식 $\dfrac{x}{${p}}+\dfrac{x}{${q}}=${c}$ 를 푸시오.`, a: sol([r`분모의 최소공배수 $${L}$ 을 양변에 곱하면 $${L / p}x+${L / q}x=${L * c}$`, r`$${L / p + L / q}x=${L * c}$`], r`x=${x0}`) }; },
      () => { const x0 = R(-6, 6), A = nzr(-9, 9), C = nzr(-9, 9, [A]), B = R(-9, 9), D = A * x0 + B - C * x0;
        return { q: r`일차방정식 $${dpoly(A, B)}=${dpoly(C, D)}$ 를 푸시오.`, a: sol([r`양변에 $10$ 을 곱하면 $${lin(A, B)}=${lin(C, D)}$`, ...solveSteps(A, B, C, D)], r`x=${x0}`) }; },
      () => { const p = pick([2, 3, 4, 5]), x0 = p * nz(-4, 4), a = nzr(-5, 5), b = nzr(-5, 5);
        // x/p - a = (b?)
        const A = nzr(-5, 5, [0]);
        const rhs = x0 / p + A * x0 + a; // x/p + A x + a  = rhs ...
        return { q: r`일차방정식 $\dfrac{x}{${p}}${A < 0 ? '-' : '+'}${abs(A) === 1 ? '' : abs(A)}x${sg(a)}=${rhs}$ 를 푸시오.`, a: sol([r`양변에 $${p}$ 를 곱하면 $x${A < 0 ? '-' : '+'}${abs(A * p) === 1 ? '' : abs(A * p)}x${sg(a * p)}=${rhs * p}$`, r`$${1 + A * p}x=${rhs * p - a * p}$`], r`x=${x0}`) }; },
    ],
    3: [
      () => { // (ax+b)/p - (cx+d)/q = e, 해가 정수
        for (let i = 0; i < 200; i++) {
          const p = pick([2, 3, 4, 5, 6]), q = pick([2, 3, 4, 5, 6]);
          if (p === q) continue;
          const x0 = R(-5, 5), a = nzr(-4, 4), b = nzr(-5, 5), c = nzr(-4, 4), d = nzr(-5, 5);
          const val = fsub(F(a * x0 + b, p), F(c * x0 + d, q));
          if (val.d !== 1) continue;
          if (F(a, p).n === F(c, q).n && F(a, p).d === F(c, q).d) continue;
          const L = lcm(p, q);
          return { q: r`일차방정식 $\dfrac{${lin(a, b)}}{${p}}-\dfrac{${lin(c, d)}}{${q}}=${val.n}$ 를 푸시오.`,
            a: sol([r`양변에 $${p}$ 와 $${q}$ 의 최소공배수 $${L}$ 을 곱합니다. 분수 전체에 곱하므로 괄호가 필요합니다.`, r`$${L / p}(${lin(a, b)})-${L / q}(${lin(c, d)})=${L * val.n}$`, r`괄호를 풀면 $${lin(a * L / p - c * L / q, b * L / p - d * L / q)}=${L * val.n}$`], r`x=${x0}`) };
        }
        return E_2[3][1]();
      },
      () => { // (x+a):(x-b) = m:n
        const x0 = R(-4, 6), m = R(1, 5), n = R(1, 6), t = nz(-3, 3);
        if (m === n) return E_2[3][1]();
        const a = m * t - x0, b = x0 - n * t;
        return { q: r`비례식 $(${lin(1, a)}):(${lin(1, -b)})=${m}:${n}$ 을 만족하는 $x$ 의 값을 구하시오.`,
          a: sol([r`비례식에서 (바깥항의 곱) $=$ (안쪽항의 곱) 이므로 $${n}(${lin(1, a)})=${m}(${lin(1, -b)})$`, r`괄호를 풀면 $${lin(n, n * a)}=${lin(m, -m * b)}$`], r`x=${x0}`) };
      },
      () => { // 소수 + 분수 혼합
        for (let i = 0; i < 300; i++) {
          const A = nzr(-9, 9, [10]), p = pick([2, 3, 4, 5]), x0 = R(-5, 5) * p, a = nzr(-5, 5);
          const val = fsub(F(A * x0, 10), F(x0 + a, p));
          const L = lcm(10, p);
          return { q: r`일차방정식 $${dec(A) ? (A < 0 ? '-' : '') + dec(A) : (A < 0 ? '-' : '')}x-\dfrac{${lin(1, a)}}{${p}}=${ftex(val)}$ 를 푸시오.`,
            a: sol([r`소수는 분수로 고쳐서 생각하고, 양변에 $10$ 과 $${p}$ 의 최소공배수 $${L}$ 을 곱합니다.`, r`$${L * A / 10}x-${L / p}(${lin(1, a)})=${ftex(fmul(F(L), val))}$`], r`x=${x0}`) };
        }
      },
      () => { // 해가 x0 일 때 상수 m
        const x0 = nz(-5, 5), p = pick([2, 3, 4]), q = pick([3, 4, 5]), t = nz(-3, 3), m = nzr(-4, 4), a = x0 - p * t;
        const b = q * t - m * x0; // (x - a')/p = (m x + b)/q  with x0 - a' = p t -> a' = x0 - p t
        return { q: r`$x$ 에 대한 방정식 $\dfrac{${lin(1, -a)}}{${p}}=\dfrac{mx${sg(b)}}{${q}}$ 의 해가 $x=${x0}$ 일 때, 상수 $m$ 의 값을 구하시오.`,
          a: sol([r`$x=${x0}$ 를 대입하면 $\frac{${x0 - a}}{${p}}=\frac{${x0}m${sg(b)}}{${q}}$, 곧 $${t}=\frac{${x0}m${sg(b)}}{${q}}$`, r`$${x0}m${sg(b)}=${q * t}$ 이므로 $${x0}m=${q * t - b}$`], m) }; },
    ]
  };

  /* ---- 3. 일차방정식의 활용 ---- */
  const E_3 = {
    1: [
      () => { const x0 = nz(-9, 15), p = R(2, 7), q = nz(-9, 9);
        return { q: r`어떤 수의 ${p}배에서 ${abs(q)}를 ${q > 0 ? '뺀' : '더한'} 값이 $${p * x0 - q}$ 이다. 어떤 수를 구하시오.`,
          a: sol([r`어떤 수를 $x$ 라 하면 $${lin(p, -q)}=${p * x0 - q}$`, r`$${p}x=${p * x0}$ 이므로 $x=${x0}$`], x0) }; },
      () => { const n = R(2, 30), t = pick([0, 1, 2]);
        const sc = [
          [r`연속하는 세 자연수의 합이 $${3 * n + 3}$ 이다. 세 수 중 가장 큰 수를 구하시오.`, r`가운데 수를 $x$ 라 하면 $(x-1)+x+(x+1)=${3 * n + 3}$ 이므로 $3x=${3 * n + 3}$, $x=${n + 1}$`, n + 2],
          [r`연속하는 세 짝수의 합이 $${3 * (2 * n)}$ 이다. 세 수 중 가장 작은 수를 구하시오.`, r`가운데 수를 $x$ 라 하면 $(x-2)+x+(x+2)=${6 * n}$ 이므로 $x=${2 * n}$`, 2 * n - 2],
          [r`연속하는 두 자연수의 합이 $${2 * n + 1}$ 이다. 두 수 중 큰 수를 구하시오.`, r`작은 수를 $x$ 라 하면 $x+(x+1)=${2 * n + 1}$ 이므로 $x=${n}$`, n + 1],
        ][t];
        return { q: sc[0], a: sol([sc[1]], sc[2]) }; },
      () => { const a = R(2, 9) * 100, b = R(2, 9) * 100, c = R(2, 6), x0 = R(2, 9);
        return { q: r`한 자루에 ${a}원인 연필 $x$ 자루와 한 개에 ${b}원인 지우개 ${c}개를 샀더니 모두 ${a * x0 + b * c}원이었다. 연필은 몇 자루 샀는가?`,
          a: sol([r`$${a}x+${b}\times ${c}=${a * x0 + b * c}$ 이므로 $${a}x=${a * x0}$`], r`${x0}자루`, true) }; },
    ],
    2: [
      () => { const x0 = R(2, 12), d = R(8, 14), n = R(2, 4);
        const m = n * (d + x0) - x0; if (m > 60 || m < d + 10) return E_3[2][0]();
        return { q: r`현재 아버지의 나이는 ${m}세, 아들의 나이는 ${d}세이다. 몇 년 후에 아버지의 나이가 아들의 나이의 ${n}배가 되는가?`.replace(/아들의 나이의 \d배/, `아들의 나이의 ${n}배`),
          a: sol([r`$x$ 년 후라 하면 $${m}+x=${n}(${d}+x)$`, r`$${m}+x=${n * d}+${n}x$ 이므로 $${n - 1}x=${m - n * d}$`.replace(/\$\$/g, '$')], r`${x0}년 후`, true) };
      },
      () => { const x0 = R(8, 30), a = R(2, 5), b = a + R(1, 3), n = R(1, 4);
        const N = a * x0 + n;
        const dd = b * x0 - N;
        if (dd <= 0) return E_3[2][1]();
        return { q: r`학생들에게 공책을 ${a}권씩 나누어 주면 ${n}권이 남고, ${b}권씩 나누어 주면 ${dd}권이 부족하다. 학생 수를 구하시오.`,
          a: sol([r`학생 수를 $x$ 라 하면 공책의 수는 $${a}x+${n}$ 이면서 $${b}x-${dd}$ 입니다.`, r`$${a}x+${n}=${b}x-${dd}$ 이므로 $${b - a}x=${n + dd}$`], r`${x0}명`, true) }; },
      () => { const y = R(3, 15), a = R(2, 12);
        const per = 2 * (2 * y + a);
        return { q: r`가로의 길이가 세로의 길이보다 ${a} cm 더 긴 직사각형의 둘레의 길이가 ${per} cm 일 때, 세로의 길이를 구하시오.`,
          a: sol([r`세로를 $x$ cm 라 하면 가로는 $(x+${a})$ cm 이고 둘레는 $2\{x+(x+${a})\}=${per}$`, r`$${4}x+${2 * a}=${per}$ 이므로 $x=${y}$`], r`${y} cm`, true) }; },
      () => { const x0 = R(2, 12), p = R(2, 6), c = R(2, 9) * 100, d = R(1, 5) * 100;
        const total = (c + d) * x0;
        return { q: r`한 개에 ${c}원인 과자와 한 개에 ${d}원인 사탕을 같은 개수만큼 샀더니 ${total}원이었다. 과자를 몇 개 샀는가?`,
          a: sol([r`과자를 $x$ 개 샀다고 하면 $${c}x+${d}x=${total}$`, r`$${c + d}x=${total}$`], r`${x0}개`, true) }; },
    ],
    3: [
      () => { const pairs = [[3, 4], [4, 6], [3, 6], [2, 3], [4, 5], [5, 6], [6, 8], [2, 4], [3, 5]], [a, b] = pick(pairs), L = lcm(a, b), k = R(1, 3), D = L * k;
        const T = D / a + D / b;
        return { q: r`등산을 하는데 올라갈 때는 시속 ${a} km 로, 내려올 때는 같은 길을 시속 ${b} km 로 걸었더니 모두 ${T}시간이 걸렸다. 올라간 거리를 구하시오.`,
          a: sol([r`올라간 거리를 $x$ km 라 하면 올라갈 때 $\frac{x}{${a}}$ 시간, 내려올 때 $\frac{x}{${b}}$ 시간이므로 $\frac{x}{${a}}+\frac{x}{${b}}=${T}$`, r`양변에 $${L}$ 을 곱하면 $${L / a}x+${L / b}x=${L * T}$, 곧 $${L / a + L / b}x=${L * T}$`], r`${D} km`, true) }; },
      () => { const pairs = [[6, 3], [12, 6], [10, 15], [12, 4], [20, 5], [30, 15], [6, 12], [15, 10], [20, 30], [4, 12], [10, 40], [24, 8]], [a, b] = pick(pairs);
        const x0 = a * b / (a + b);
        return { q: r`어떤 일을 하는 데 갑은 ${a}일, 을은 ${b}일이 걸린다. 두 사람이 함께 하면 며칠이 걸리는지 구하시오.`,
          a: sol([r`전체 일의 양을 $1$ 이라 하면 하루에 갑은 $\frac{1}{${a}}$, 을은 $\frac{1}{${b}}$ 만큼 합니다.`, r`함께 $x$ 일 걸린다면 $\left(\frac{1}{${a}}+\frac{1}{${b}}\right)x=1$`, r`양변에 $${lcm(a, b)}$ 를 곱하면 $${lcm(a, b) / a + lcm(a, b) / b}x=${lcm(a, b)}$`], r`${ftex(F(a * b, a + b))}일`, true) }; },
      () => { for (let i = 0; i < 300; i++) {
          const p = pick([10, 20, 25, 30, 40, 50]), q = pick([10, 15, 20, 25, 30]), k = R(1, 9);
          const cost = 1000 * k, sell = F((100 + p) * (100 - q) * cost, 10000), prof = fsub(sell, F(cost));
          if (sell.d !== 1 || prof.n === 0 || prof.n > 0 === false && false) continue;
          const kind = prof.n > 0 ? '이익' : '손해';
          return { q: r`어떤 물건에 원가의 ${p}%의 이익을 붙여 정가를 정하고, 정가에서 ${q}%를 할인하여 팔았더니 ${abs(prof.n)}원의 ${kind}이 생겼다. 이 물건의 원가를 구하시오.`,
            a: sol([r`원가를 $x$ 원이라 하면 정가는 $\left(1+\frac{${p}}{100}\right)x$ 원이고 판매 가격은 $\left(1+\frac{${p}}{100}\right)\left(1-\frac{${q}}{100}\right)x$ 원입니다.`, r`판매 가격에서 원가를 ${prof.n > 0 ? '뺀 것' : '뺀 것(음수)'}이 ${kind}이므로 $${ftex(F((100 + p) * (100 - q), 10000))}x-x=${prof.n}$`, r`$${ftex(F((100 + p) * (100 - q) - 10000, 10000))}x=${prof.n}$`], r`${cost}원`, true) };
        } return E_3[3][0](); },
      () => { const t = R(0, 1);
        if (t === 0) { const a = R(40, 80), b = R(40, 80), m = R(2, 9) ;
          if (a === b) return E_3[3][3]();
          const x0 = R(3, 20), D = (a + b) * x0;
          return { q: r`${D} m 떨어진 두 지점에서 철수와 영희가 서로 마주 보고 동시에 출발하여 철수는 분속 ${a} m, 영희는 분속 ${b} m 로 걸었다. 두 사람이 만나는 것은 출발한 지 몇 분 후인가?`,
            a: sol([r`$x$ 분 후에 만난다고 하면 (철수가 간 거리) $+$ (영희가 간 거리) $=$ ${D}`, r`$${a}x+${b}x=${D}$ 이므로 $${a + b}x=${D}$`], r`${x0}분 후`, true) }; }
        const bb = R(40, 70), a2 = bb + R(10, 40), tt = R(1, 6), m = (a2 - bb) * tt;
        const x0 = bb * tt / (a2 - bb) ;
        // 동생 먼저 m분 출발, 형이 따라잡는 시간 x: a2 x = bb (x + m) -> x = bb m/(a2-bb)
        const mm = (a2 - bb) * tt, xx = bb * tt;
        return { q: r`동생이 분속 ${bb} m 로 집을 출발한 지 ${mm}분 후에 형이 같은 길을 분속 ${a2} m 로 따라갔다. 형이 출발한 지 몇 분 후에 동생을 만나는가?`,
          a: sol([r`형이 출발한 지 $x$ 분 후에 만난다고 하면 형이 간 거리는 $${a2}x$ m, 동생이 간 거리는 $${bb}(x+${mm})$ m`, r`$${a2}x=${bb}(x+${mm})$ 이므로 $${a2 - bb}x=${bb * mm}$`], r`${bb * mm / (a2 - bb)}분 후`, true) }; },
    ]
  };

  Object.assign(window.GEN, {
    literal: [L_0, L_1, L_2, L_3],
    linear: [E_0, E_1, E_2, E_3]
  });
})();

  

/* 중1 문제 생성기 ③ 좌표평면과 그래프 · 기본 도형 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, ftex, par, sol } = window.H;

  const NUM = ['①', '②', '③', '④', '⑤'];
  const pt = (a, b) => r`(${a},\ ${b})`;
  const sgn = n => (n === 0 ? '' : n > 0 ? `+${n}` : `${n}`);
  const quad = (x, y) => (x > 0 && y > 0 ? '제1사분면' : x < 0 && y > 0 ? '제2사분면' : x < 0 && y < 0 ? '제3사분면' : x > 0 && y < 0 ? '제4사분면' : null);
  const sgW = v => (v > 0 ? '양수' : '음수');
  const cmp = (v, w = 0) => (v > 0 ? r`\gt` : r`\lt`);
  /* 비례 상수 a 를 가진 y=ax 꼴 */
  const propEq = f => {
    const a = F(f.n, f.d);
    const body = a.d === 1 ? (a.n === 1 ? '' : a.n === -1 ? '-' : `${a.n}`) : `${a.n < 0 ? '-' : ''}\\frac{${abs(a.n)}}{${a.d}}`;
    return `y=${body}x`;
  };
  const invEq = a => (a > 0 ? `y=\\frac{${a}}{x}` : `y=-\\frac{${-a}}{x}`);
  const divisors = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
  const choiceAns = (opts, idx) => `${NUM[idx]} ${opts[idx]}`;

  /* ═════════════════ 좌표평면과 그래프 ═════════════════ */

  /* ── 0. 순서쌍과 좌표평면 ── */
  const SIGNS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const FORMS = [['a', s => s.a], ['-a', s => -s.a], ['b', s => s.b], ['-b', s => -s.b], ['ab', s => s.a * s.b], ['-ab', s => -s.a * s.b]];

  const K0 = {
    1: [
      () => {
        const a = nz(-9, 9), b = nz(-9, 9);
        return { q: r`점 $${pt(a, b)}$ 는 제몇 사분면 위의 점인지 구하시오.`,
          a: sol([r`$x$ 좌표가 ${sgW(a)}, $y$ 좌표가 ${sgW(b)}$ 인 점입니다.`.replace('$ 인', ' 인')], quad(a, b), true) };
      },
      () => {
        const a = nz(-9, 9), b = nz(-9, 9);
        return { q: r`점 $A${pt(a, b)}$ 의 $x$ 좌표와 $y$ 좌표의 합을 구하시오.`,
          a: sol([r`$x$ 좌표는 $${a}$, $y$ 좌표는 $${b}$ 입니다.`, r`$${par(a)}+${par(b)}=${a + b}$`], a + b) };
      },
      () => {
        const k = nz(-9, 9), t = pick(['x', 'y']);
        const p = t === 'x' ? pt(k, 0) : pt(0, k);
        return { q: r`점 $${p}$ 는 어느 축 위의 점인지 구하시오.`,
          a: sol([t === 'x' ? r`$y$ 좌표가 $0$ 이므로 $x$ 축 위의 점입니다.` : r`$x$ 좌표가 $0$ 이므로 $y$ 축 위의 점입니다.`], t === 'x' ? 'x축' : 'y축', true) };
      },
      () => {
        const a = R(1, 9), b = R(1, 9), sx = pick([1, -1]), sy = pick([1, -1]);
        return { q: r`원점에서 $x$ 축의 ${sx > 0 ? '양' : '음'}의 방향으로 ${a}만큼, $y$ 축의 ${sy > 0 ? '양' : '음'}의 방향으로 ${b}만큼 이동한 점의 좌표를 구하시오.`,
          a: sol([r`$x$ 좌표는 $${sx * a}$, $y$ 좌표는 $${sy * b}$ 입니다.`], pt(sx * a, sy * b)) };
      },
      () => {
        const a = nz(-9, 9), b = nz(-9, 9), t = pick(['x축', 'y축', '원점']);
        const img = t === 'x축' ? [a, -b] : t === 'y축' ? [-a, b] : [-a, -b];
        const rule = t === 'x축' ? r`$x$ 축에 대한 대칭은 $y$ 좌표의 부호만 바뀝니다.` : t === 'y축' ? r`$y$ 축에 대한 대칭은 $x$ 좌표의 부호만 바뀝니다.` : r`원점에 대한 대칭은 $x$ 좌표, $y$ 좌표의 부호가 모두 바뀝니다.`;
        return { q: r`점 $${pt(a, b)}$ 를 ${t}에 대하여 대칭이동한 점의 좌표를 구하시오.`, a: sol([rule], pt(img[0], img[1])) };
      }
    ],
    2: [
      () => {
        const [sa, sb] = pick(SIGNS), s = { a: sa, b: sb };
        const f1 = pick(FORMS), f2 = pick(FORMS);
        const x = f1[1](s), y = f2[1](s);
        return { q: r`$a${cmp(sa)}0,\ b${cmp(sb)}0$ 일 때, 점 $(${f1[0]},\ ${f2[0]})$ 는 제몇 사분면 위의 점인지 구하시오.`,
          a: sol([r`$${f1[0]}$ 의 부호는 ${sgW(x)}, $${f2[0]}$ 의 부호는 ${sgW(y)}$ 입니다.`.replace('$ 입', ' 입')], quad(x, y), true) };
      },
      () => {
        const a = nz(-6, 6), b = nz(-6, 6), m = R(1, 3), n = R(-4, 4), k = R(-4, 4), t = pick(['x축', 'y축', '원점']);
        const px = m * a + n, py = b + k;
        if (px === 0 || py === 0) return null;
        const img = t === 'x축' ? [px, -py] : t === 'y축' ? [-px, py] : [-px, -py];
        const xf = `${m === 1 ? '' : m}a${sgn(n)}`, yf = `b${sgn(k)}`;
        const back = t === 'x축' ? r`$x$ 축 대칭은 $y$ 좌표의 부호만 바뀌므로 처음 점은 $${pt(img[0], -img[1])}$` : t === 'y축' ? r`$y$ 축 대칭은 $x$ 좌표의 부호만 바뀌므로 처음 점은 $${pt(-img[0], img[1])}$` : r`원점 대칭은 두 좌표의 부호가 모두 바뀌므로 처음 점은 $${pt(-img[0], -img[1])}$`;
        return { q: r`점 $(${xf},\ ${yf})$ 를 ${t}에 대하여 대칭이동한 점이 $${pt(img[0], img[1])}$ 일 때, $a+b$ 의 값을 구하시오.`,
          a: sol([back, r`$${m === 1 ? '' : m}a${sgn(n)}=${px}$ 에서 $a=${a}$, $b${sgn(k)}=${py}$ 에서 $b=${b}$`], a + b) };
      },
      () => {
        const a = R(-8, 8), c = R(-8, 8), b = R(-8, 8), d = R(-8, 8);
        if (a === c || b === d) return null;
        return { q: r`좌표평면 위의 세 점 $A${pt(a, b)},\ B${pt(c, b)},\ C${pt(c, d)}$ 를 세 꼭짓점으로 하고 변이 좌표축에 평행한 직사각형 $ABCD$ 의 꼭짓점 $D$ 의 좌표를 구하시오.`,
          a: sol([r`$A$ 와 $B$ 의 $y$ 좌표가 같고, $B$ 와 $C$ 의 $x$ 좌표가 같습니다.`, r`$D$ 는 $A$ 와 $x$ 좌표가 같고 $C$ 와 $y$ 좌표가 같으므로 $D${pt(a, d)}`.replace('{pt(a, d)}', pt(a, d))], pt(a, d)) };
      },
      () => {
        const a = R(-8, 8), c = R(-8, 8), b = R(-8, 8), d = R(-8, 8);
        if (a === c || b === d) return null;
        const horiz = pick([true, false]);
        if (horiz) return { q: r`두 점 $A${pt(a, b)},\ B${pt(c, b)}$ 사이의 거리를 구하시오.`, a: sol([r`$y$ 좌표가 같으므로 $x$ 좌표의 차를 구합니다.`, r`$|${par(a)}-${par(c)}|=${abs(a - c)}$`], abs(a - c)) };
        return { q: r`두 점 $A${pt(a, b)},\ B${pt(a, d)}$ 사이의 거리를 구하시오.`, a: sol([r`$x$ 좌표가 같으므로 $y$ 좌표의 차를 구합니다.`, r`$|${par(b)}-${par(d)}|=${abs(b - d)}$`], abs(b - d)) };
      },
      () => {
        const a = nz(-7, 7), b = nz(-7, 7);
        const t = pick(['x축', 'y축']);
        const d = t === 'x축' ? abs(b) : abs(a);
        return { q: r`점 $${pt(a, b)}$ 에서 ${t}까지의 거리를 구하시오.`, a: sol([t === 'x축' ? r`$x$ 축까지의 거리는 $y$ 좌표의 절댓값입니다. $|${b}|=${d}$` : r`$y$ 축까지의 거리는 $x$ 좌표의 절댓값입니다. $|${a}|=${d}$`], d) };
      }
    ],
    3: [
      () => {
        const a = R(-7, 7), c = R(-7, 7), b = R(-7, 7), e = R(-7, 7), f = R(-7, 7);
        if (a === c || e === f || f === b || e < Math.min(a, c) - 6) return null;
        const base = abs(a - c), h = abs(f - b), area = F(base * h, 2);
        return { q: r`좌표평면 위의 세 점 $A${pt(a, b)},\ B${pt(c, b)},\ C${pt(e, f)}$ 를 꼭짓점으로 하는 삼각형 $ABC$ 의 넓이를 구하시오.`,
          a: sol([r`$\overline{AB}$ 는 $x$ 축에 평행하므로 밑변의 길이는 $|${par(a)}-${par(c)}|=${base}$`, r`높이는 점 $C$ 와 직선 $AB$ 의 $y$ 좌표의 차 $|${par(f)}-${par(b)}|=${h}$`, r`넓이 $=\frac12\times${base}\times${h}$`], ftex(area)) };
      },
      () => {
        const [sa, sb] = pick(SIGNS), s = { a: sa, b: sb };
        const forms = [...FORMS, ['\\frac{a}{b}', s2 => s2.a * s2.b], ['\\frac{b}{a}', s2 => s2.a * s2.b]];
        const f1 = pick(forms), f2 = pick(forms);
        const x = f1[1](s), y = f2[1](s);
        const qn = ['제1사분면', '제2사분면', '제3사분면', '제4사분면'][[1, 2, 3, 4].findIndex(() => true)];
        const given = quad(sa, sb);
        return { q: r`점 $(a,\ b)$ 가 ${given} 위의 점일 때, 점 $(${f1[0]},\ ${f2[0]})$ 는 제몇 사분면 위의 점인지 구하시오.`,
          a: sol([r`${given}의 점이므로 $a${cmp(sa)}0,\ b${cmp(sb)}0$ 입니다.`, r`$${f1[0]}$ 의 부호는 ${sgW(x)}, $${f2[0]}$ 의 부호는 ${sgW(y)}$ 입니다.`.replace('$ 입', ' 입')], quad(x, y), true) };
      },
      () => {
        const a = nz(-8, 8), b = nz(-8, 8);
        const t1 = pick(['x축', 'y축']), t2 = pick(['x축', 'y축', '원점']);
        const ap = (t, p) => (t === 'x축' ? [p[0], -p[1]] : t === 'y축' ? [-p[0], p[1]] : [-p[0], -p[1]]);
        const Q = ap(t1, [a, b]), Rr = ap(t2, Q);
        return { q: r`점 $P${pt(a, b)}$ 를 ${t1}에 대하여 대칭이동한 점을 $Q$, 점 $Q$ 를 ${t2}${t2 === '원점' ? '에' : '에'} 대하여 대칭이동한 점을 $R$ 라 할 때, 점 $R$ 의 좌표를 구하시오.`,
          a: sol([r`$Q=${pt(Q[0], Q[1])}$`, r`$R=${pt(Rr[0], Rr[1])}$`], pt(Rr[0], Rr[1])) };
      },
      () => {
        const p1 = R(-8, 0), p2 = p1 + R(2, 8), q1 = R(-8, 0), q2 = q1 + R(2, 8), h = R(2, 8);
        const L1 = p2 - p1, L2 = q2 - q1, area = F((L1 + L2) * h, 2);
        return { q: r`좌표평면 위의 네 점 $A${pt(p1, 0)},\ B${pt(p2, 0)},\ C${pt(q2, h)},\ D${pt(q1, h)}$ 를 꼭짓점으로 하는 사각형 $ABCD$ 의 넓이를 구하시오.`,
          a: sol([r`$\overline{AB}$ 와 $\overline{DC}$ 는 모두 $x$ 축에 평행한 사다리꼴입니다.`, r`$\overline{AB}=${L1}$, $\overline{DC}=${L2}$, 높이는 $${h}$`, r`넓이 $=\frac12\times(${L1}+${L2})\times${h}$`], ftex(area)) };
      },
      () => {
        const a = nz(-6, 6), b = nz(-6, 6), c = R(1, 5), d = R(1, 5);
        const t = pick(['x축', 'y축']);
        const A = [a, b], B = t === 'x축' ? [a, -b] : [-a, b];
        const len = t === 'x축' ? 2 * abs(b) : 2 * abs(a);
        return { q: r`점 $A${pt(a, b)}$ 와 ${t}에 대하여 대칭인 점을 $B$ 라 할 때, 선분 $AB$ 의 길이를 구하시오.`,
          a: sol([r`$B=${pt(B[0], B[1])}$`, t === 'x축' ? r`$x$ 좌표가 같으므로 $|${b}-${par(-b)}|=${len}$` : r`$y$ 좌표가 같으므로 $|${a}-${par(-a)}|=${len}$`], len) };
      }
    ]
  };

  /* ── 1. 그래프의 해석 ── */
  const SIT = [
    ['일정한 속력으로 걸어가는 사람의 걸은 시간과 이동 거리', '오른쪽 위로 올라가는 직선'],
    ['일정한 비율로 물을 채우는 물통의 시간과 물의 양', '오른쪽 위로 올라가는 직선'],
    ['멈춰 서 있는 사람의 시간과 출발점으로부터의 거리', 'x축에 평행한 직선'],
    ['일정한 속력으로 집을 향해 돌아오는 사람의 시간과 집까지 남은 거리', '오른쪽 아래로 내려가는 직선'],
    ['일정한 비율로 물이 빠지는 물통의 시간과 남은 물의 양', '오른쪽 아래로 내려가는 직선'],
    ['물의 양이 변하지 않는 물통의 시간과 물의 양', 'x축에 평행한 직선']
  ];
  const K1 = {
    1: [
      () => {
        const v = pick([3, 4, 5, 6, 8, 10, 12]), t = R(2, 9);
        return { q: r`시속 $${v}\text{ km}$ 로 일정하게 걷는 사람이 $x$ 시간 동안 걸은 거리를 $y\text{ km}$ 라 할 때, $x=${t}$ 이면 $y$ 의 값은 얼마인지 구하시오.`,
          a: sol([r`$y=${v}x$ 이므로 $x=${t}$ 를 대입합니다.`, r`$y=${v}\times${t}=${v * t}$`], v * t) };
      },
      () => {
        const d0 = R(0, 5), dd = R(2, 9), n = R(4, 6), k = R(2, n - 1);
        const pts = Array.from({ length: n }, (_, i) => `(${i},\\ ${d0 + dd * i})`);
        const askY = pick([true, false]);
        if (askY) return { q: r`$x$ 와 $y$ 사이의 관계가 순서쌍 $${pts.map(p => p).join(',\\ ')}$ 로 나타나 있습니다. $x=${k}$ 일 때 $y$ 의 값을 구하시오.`, a: sol([r`순서쌍 $(${k},\ ?)$ 를 찾으면 $(${k},\ ${d0 + dd * k})$ 입니다.`], d0 + dd * k) };
        return { q: r`$x$ 와 $y$ 사이의 관계가 순서쌍 $${pts.join(',\\ ')}$ 로 나타나 있습니다. $y=${d0 + dd * k}$ 일 때 $x$ 의 값을 구하시오.`, a: sol([r`$y$ 좌표가 $${d0 + dd * k}$ 인 순서쌍은 $(${k},\ ${d0 + dd * k})$ 입니다.`], k) };
      },
      () => {
        const [s, shape] = pick(SIT), v = R(2, 9);
        const shapes = ['오른쪽 위로 올라가는 직선', '오른쪽 아래로 내려가는 직선', 'x축에 평행한 직선'];
        const opts = shapes.slice();
        return { q: r`${s}${s.endsWith('거리') || s.endsWith('양') ? '' : ''}${'(매 시간 ' + v + ' 만큼 일정하게 변합니다)'}를 그래프로 나타낼 때 알맞은 모양은 무엇인지 고르시오. (가로축: 시간)<br>① 오른쪽 위로 올라가는 직선 ② 오른쪽 아래로 내려가는 직선 ③ $x$ 축에 평행한 직선`.replace('(매 시간 ' + v + ' 만큼 일정하게 변합니다)를', ' (변화량은 매 시간 ' + v + '로 일정하거나 변화가 없습니다)을'),
          a: sol([r`시간이 지남에 따라 값이 ${shape.includes('위') ? '커지므로' : shape.includes('아래') ? '작아지므로' : '변하지 않으므로'} ${shape} 모양입니다.`], `${NUM[opts.indexOf(shape)]} ${shape}`, true) };
      },
      () => {
        const m = R(2, 7), p = R(2, 6), q = R(7, 12);
        return { q: r`그래프가 원점 $(0,\ 0)$ 과 점 $(${p},\ ${m * p})$ 를 지나는 직선일 때, $x=${q}$ 에 대응하는 $y$ 의 값을 구하시오.`,
          a: sol([r`$x$ 가 $${p}$ 일 때 $y=${m * p}$ 이므로 $y=${m}x$ 입니다.`, r`$x=${q}$ 이면 $y=${m}\times${q}=${m * q}$`], m * q) };
      }
    ],
    2: [
      () => {
        const t1 = R(2, 6), v1 = R(2, 9) * 10, t2 = t1 + R(2, 5), t3 = t2 + R(2, 6), d3 = v1 * t1 + R(1, 9) * 10 * 1 + 0;
        const d1 = v1 * t1;
        const v3 = R(2, 8) * 10, dd = v3 * (t3 - t2), tot = d1 + dd;
        const kind = pick(['stop', 'v1', 'v3', 'far']);
        const desc = r`집에서 출발하여 $${t1}$ 분 동안 일정한 속력으로 $${d1}\text{ m}$ 를 걸어가고, 출발 후 $${t2}$ 분까지는 멈춰 쉬었다가, 다시 출발 후 $${t3}$ 분까지 일정한 속력으로 걸어서 집으로부터 $${tot}\text{ m}$ 떨어진 곳에 도착했습니다.`;
        if (kind === 'stop') return { q: `${desc}<br>멈춰서 쉬는 데 걸린 시간은 몇 분인지 구하시오.`, a: sol([r`그래프가 $x$ 축에 평행한 구간은 ${t1}분부터 ${t2}분까지입니다.`, r`$${t2}-${t1}=${t2 - t1}$`], `${t2 - t1}\\text{ 분}`) };
        if (kind === 'v1') return { q: `${desc}<br>처음 걸을 때의 속력은 분속 몇 m 인지 구하시오.`, a: sol([r`(속력) $=$ (거리) $\div$ (시간) $=${d1}\div${t1}$`], `분속 ${v1}\\text{ m}`) };
        if (kind === 'v3') return { q: `${desc}<br>두 번째로 걸을 때의 속력은 분속 몇 m 인지 구하시오.`, a: sol([r`두 번째 구간의 거리는 $${tot}-${d1}=${dd}$, 시간은 $${t3}-${t2}=${t3 - t2}$`, r`$${dd}\div${t3 - t2}=${v3}$`], `분속 ${v3}\\text{ m}`) };
        return { q: `${desc}<br>출발한 지 $${t3}$ 분 동안 이동한 총 거리는 몇 m 인지 구하시오.`, a: sol([r`처음 $${d1}$, 쉬는 동안 $0$, 마지막 구간 $${dd}$`, r`$${d1}+${dd}=${tot}$`], `${tot}\\text{ m}`) };
      },
      () => {
        const y0 = R(1, 6) * 10, rr = R(2, 8) * 5, tm = R(3, 12), Y = y0 + rr * tm;
        const typ = pick(['y', 'x']);
        if (typ === 'y') return { q: r`처음에 $${y0}\text{ L}$ 의 물이 들어 있는 물통에 매분 $${rr}\text{ L}$ 씩 일정하게 물을 넣습니다. $x$ 분 후 물의 양을 $y\text{ L}$ 라 할 때, $x=${tm}$ 일 때의 $y$ 의 값을 구하시오.`, a: sol([r`$y=${y0}+${rr}x$ 입니다.`, r`$x=${tm}$ 이면 $y=${y0}+${rr}\times${tm}=${Y}$`], Y) };
        return { q: r`처음에 $${y0}\text{ L}$ 의 물이 들어 있는 물통에 매분 $${rr}\text{ L}$ 씩 일정하게 물을 넣습니다. 물의 양이 $${Y}\text{ L}$ 가 되는 것은 물을 넣기 시작한 지 몇 분 후인지 구하시오.`, a: sol([r`$y=${y0}+${rr}x$ 에서 $${Y}=${y0}+${rr}x$`, r`$${rr}x=${Y - y0}$ 이므로 $x=${tm}$`], `${tm}\\text{ 분}`) };
      },
      () => {
        const t1 = R(1, 4), t2 = t1 + R(2, 6), m = R(2, 9), d1 = R(1, 5) * m * 2;
        const slope = R(2, 9);
        const d2 = d1 + slope * (t2 - t1);
        return { q: r`그래프가 두 점 $(${t1},\ ${d1})$, $(${t2},\ ${d2})$ 를 지나는 직선일 때, $x$ 가 $1$ 늘어날 때마다 $y$ 는 얼마씩 변하는지 구하시오.`,
          a: sol([r`$x$ 의 증가량은 $${t2}-${t1}=${t2 - t1}$, $y$ 의 증가량은 $${d2}-${d1}=${d2 - d1}$`, r`$${d2 - d1}\div${t2 - t1}=${slope}$`], slope) };
      },
      () => {
        const dist = R(2, 9) * 100, v = R(2, 6) * 10;
        if (dist % v !== 0) return null;
        const wait = R(2, 10), back = R(2, 6) * 10;
        if (dist % back !== 0) return null;
        const t1 = dist / v, t3 = dist / back;
        return { q: r`분속 $${v}\text{ m}$ 로 걸어서 $${dist}\text{ m}$ 떨어진 도서관에 가서 ${wait}분 동안 머문 뒤, 분속 $${back}\text{ m}$ 로 같은 길을 되돌아왔습니다. 집을 출발하여 다시 집에 돌아올 때까지 걸린 시간은 몇 분인지 구하시오.`,
          a: sol([r`갈 때 $${dist}\div${v}=${t1}$ 분, 머문 시간 $${wait}$ 분, 올 때 $${dist}\div${back}=${t3}$ 분`, r`$${t1}+${wait}+${t3}=${t1 + wait + t3}$`], `${t1 + wait + t3}\\text{ 분}`) };
      }
    ],
    3: [
      () => {
        const va = R(2, 5) * 10, vb = va + R(1, 4) * 10, t0 = R(2, 6) * 1;
        const num = vb * t0, den = vb - va;
        if (num % den !== 0) return null;
        const x = num / den;
        return { q: r`형은 분속 $${va}\text{ m}$ 로 먼저 출발하고, 동생은 형이 출발한 지 $${t0}$ 분 후에 같은 곳에서 같은 방향으로 분속 $${vb}\text{ m}$ 로 따라갑니다. 동생이 형을 따라잡는 것은 형이 출발한 지 몇 분 후인지 구하시오.`,
          a: sol([r`형이 출발한 지 $x$ 분 후 형이 간 거리: $${va}x$`, r`동생이 간 거리: $${vb}(x-${t0})$`, r`$${va}x=${vb}(x-${t0})$ 에서 $${den}x=${num}$, $x=${x}$`], `${x}\\text{ 분 후}`) };
      },
      () => {
        const v1 = R(2, 6) * 10, t1 = R(3, 10), stay = R(2, 8), v2 = pick([20, 30, 40, 50, 60]);
        const d = v1 * t1;
        if (d % v2 !== 0) return null;
        const t3 = d / v2, tot = t1 + stay + t3;
        return { q: r`분속 $${v1}\text{ m}$ 로 ${t1}분 걸어 목적지에 도착해 ${stay}분을 머문 뒤, 분속 $${v2}\text{ m}$ 로 같은 길로 되돌아옵니다. 출발한 지 ${t1 + stay + 1}분 후 출발점으로부터의 거리가 아니라, 돌아오는 전체 여행에서 출발점에 다시 도착하는 시각(출발한 지 몇 분 후)을 구하시오.`,
          a: sol([r`목적지까지의 거리: $${v1}\times${t1}=${d}$`, r`돌아오는 시간: $${d}\div${v2}=${t3}$ 분`, r`$${t1}+${stay}+${t3}=${tot}$`], `${tot}\\text{ 분 후}`) };
      },
      () => {
        const h0 = R(1, 4) * 5, rate = R(2, 6) * 5, H = h0 + rate * R(4, 10), tcnt = (H - h0) / rate, tm = R(1, tcnt - 1);
        return { q: r`높이가 $${H}\text{ cm}$ 인 원기둥 모양의 물통에 물이 $${h0}\text{ cm}$ 높이로 들어 있습니다. 매분 물의 높이가 $${rate}\text{ cm}$ 씩 일정하게 높아지도록 물을 넣을 때, 물을 넣기 시작한 지 $${tm}$ 분 후의 물의 높이와 물통이 가득 찰 때까지 걸리는 시간의 합(수치만)을 구하시오.`,
          a: sol([r`$x$ 분 후 물의 높이 $y=${h0}+${rate}x$`, r`$x=${tm}$ 일 때 $y=${h0 + rate * tm}$`, r`가득 찰 때: $${H}=${h0}+${rate}x$ 에서 $x=${tcnt}$`, r`$${h0 + rate * tm}+${tcnt}=${h0 + rate * tm + tcnt}$`], h0 + rate * tm + tcnt) };
      },
      () => {
        const t1 = R(2, 5), v1 = R(2, 6) * 10, t2 = t1 + R(2, 5), v2 = R(2, 6) * 10, d1 = v1 * t1, d2 = d1 + v2 * (t2 - t1);
        const T = t2;
        if (d2 % T !== 0) return null;
        return { q: r`출발한 지 ${t1}분 동안 분속 $${v1}\text{ m}$ 로, 이어서 ${t2 - t1}분 동안 분속 $${v2}\text{ m}$ 로 걸었습니다. 출발해서 $${T}$ 분 동안의 평균 속력은 분속 몇 m 인지 구하시오.`,
          a: sol([r`총 이동 거리: $${v1}\times${t1}+${v2}\times${t2 - t1}=${d2}$`, r`평균 속력 $=\dfrac{\text{총 거리}}{\text{총 시간}}=\dfrac{${d2}}{${T}}=${d2 / T}$`], `분속 ${d2 / T}\\text{ m}`) };
      }
    ]
  };

  /* ── 2. 정비례 y=ax ── */
  const PROP_CTX = [
    ['철사', '무게', 'g', '길이', 'cm'], ['용수철', '매단 추의 무게', 'g', '늘어난 길이', 'mm'], ['자동차', '달린 시간', '시간', '달린 거리', 'km'],
    ['수도꼭지', '물을 받은 시간', '분', '받은 물의 양', 'L'], ['리본', '길이', 'm', '값', '원']
  ];
  const K2 = {
    1: [
      () => {
        const a = nz(-6, 6), p = R(1, 9);
        const q = a * p;
        return { q: r`$y$ 가 $x$ 에 정비례하고 $x=${p}$ 일 때 $y=${q}$ 입니다. 이 관계를 $y=ax$ 꼴의 식으로 나타내시오.`,
          a: sol([r`$y=ax$ 에 $x=${p},\ y=${q}$ 를 대입하면 $${q}=${a < 0 ? par(a) : a}\times\ ...$`.replace(/\$\{q\}.*$/, ''), r`$a=${q}\div${p}=${a}$`], propEq(F(a))) };
      },
      () => {
        const a = nz(-7, 7), k = nz(-8, 8);
        return { q: r`정비례 관계 $${propEq(F(a))}$ 에서 $x=${k}$ 일 때 $y$ 의 값을 구하시오.`,
          a: sol([r`$y=${a}x$ 에 $x=${k}$ 를 대입합니다.`, r`$y=${par(a)}\times${par(k)}=${a * k}$`], a * k) };
      },
      () => {
        const a = R(2, 9), c = R(1, 9), b = R(2, 9);
        const cands = [
          [`y=${a}x`, true], [`y=x+${c}`, false], [`y=\\frac{${b}}{x}`, false], [`y=${a + 1}x-${c}`, false], [`xy=${b}`, false], [`y=${b + 2}-x`, false]
        ];
        const good = cands[0], bad = shuffle(cands.slice(1)).slice(0, 4);
        const opts = shuffle([good, ...bad]);
        const idx = opts.findIndex(o => o[1]);
        return { q: r`다음 중 $y$ 가 $x$ 에 정비례하는 것을 고르시오.<br>${opts.map((o, i) => `${NUM[i]} $${o[0]}$`).join(' &nbsp; ')}`,
          a: sol([r`$y=ax$ ($a\ne0$) 꼴이 정비례 관계입니다. $y=x+${c}$, $y=\frac{${b}}{x}$ 등은 정비례가 아닙니다.`], `${NUM[idx]} $${opts[idx][0]}$`, true) };
      },
      () => {
        const a = nz(-6, 6), p = nz(-6, 6);
        return { q: r`정비례 관계 $y=ax$ 의 그래프가 점 $${pt(p, a * p)}$ 를 지날 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$y=ax$ 에 $x=${p},\ y=${a * p}$ 를 대입하면 $${a * p}=a\times${par(p)}$`, r`$a=${a * p}\div${par(p)}=${a}$`], a) };
      }
    ],
    2: [
      () => {
        const q = R(2, 7), p = R(q + 1, 9), g = gcd(p, q);
        if (g !== 1) return null;
        const sgn1 = pick([1, -1]), k = p * R(1, 4) * pick([1, -1]);
        const a = F(sgn1 * q, p);
        return { q: r`정비례 관계 $${propEq(a)}$ 에서 $x=${k}$ 일 때 $y$ 의 값을 구하시오.`,
          a: sol([r`$y=${ftex(a)}x$ 에 $x=${k}$ 를 대입합니다.`, r`$y=${ftex(a)}\times${par(k)}=${sgn1 * q * k / p}$`], sgn1 * q * k / p) };
      },
      () => {
        const a = F(nz(-5, 5), R(1, 4)), p = R(1, 4) * a.d, q = a.n * p / a.d;
        const r2 = R(2, 6) * a.d * pick([1, -1]);
        return { q: r`$y$ 가 $x$ 에 정비례하고 $x=${p}$ 일 때 $y=${q}$ 입니다. $x=${r2}$ 일 때 $y$ 의 값을 구하시오.`,
          a: sol([r`$y=ax$ 에 대입하면 $a=${q}\div${p}=${ftex(F(q, p))}$`, r`$y=${ftex(F(q, p))}x$ 에 $x=${r2}$ 를 대입하면 $y=${q * r2 / p}$`], q * r2 / p) };
      },
      () => {
        const a = nz(-9, 9), f = pick([F(a), F(a, R(2, 4))]);
        const eq = propEq(f);
        const pos = f.n > 0;
        return { q: r`정비례 관계 $${eq}$ 의 그래프가 지나는 사분면을 모두 쓰고, $x$ 의 값이 커질 때 $y$ 의 값이 커지는지 작아지는지 말하시오.`,
          a: sol([r`비례상수가 $${ftex(f)}$ 로 ${pos ? '양수' : '음수'}이므로 그래프는 ${pos ? '제1사분면과 제3사분면' : '제2사분면과 제4사분면'}을 지나고, 오른쪽 ${pos ? '위' : '아래'}로 향하는 직선입니다.`], `${pos ? '제1사분면, 제3사분면 / y 값은 커진다' : '제2사분면, 제4사분면 / y 값은 작아진다'}`, true) };
      },
      () => {
        const [obj, xn, xu, yn, yu] = pick(PROP_CTX), a = R(2, 9), p = R(2, 9), k = R(2, 9) * p / gcd(p, 1) + 0;
        const q = a * p, x2 = R(p + 1, p + 9), y2 = a * x2;
        return { q: r`${obj}의 ${xn}이 $x\text{ ${xu}}$ 일 때 ${yn}은 $y\text{ ${yu}}$ 이고, $y$ 는 $x$ 에 정비례합니다. ${xn}이 $${p}\text{ ${xu}}$ 일 때 ${yn}이 $${q}\text{ ${yu}}$ 이면, ${xn}이 $${x2}\text{ ${xu}}$ 일 때 ${yn}은 얼마인지 구하시오.`,
          a: sol([r`$y=ax$ 에 대입하면 $a=${q}\div${p}=${a}$`, r`$y=${a}x$ 에 $x=${x2}$ 를 대입하면 $y=${y2}$`], `${y2}\\text{ ${yu}}`) };
      }
    ],
    3: [
      () => {
        const as = shuffle([R(1, 3), R(4, 6), R(7, 9)]).map((v, i) => v * pick([1, -1]));
        const abss = as.map(abs);
        const small = Math.min(...abss);
        if (abss.filter(v => v === small).length > 1) return null;
        const idx = abss.indexOf(small);
        const names = ['A', 'B', 'C'];
        return { q: r`세 정비례 관계 $y=${as[0]}x$, $y=${as[1]}x$, $y=${as[2]}x$ 의 그래프 중 $x$ 축에 가장 가까운 것은 어느 식의 그래프인지 쓰시오.`,
          a: sol([r`비례상수의 절댓값이 작을수록 $x$ 축에 가까워집니다.`, r`$|${as[0]}|=${abss[0]},\ |${as[1]}|=${abss[1]},\ |${as[2]}|=${abss[2]}$`], `y=${as[idx]}x`) };
      },
      () => {
        const a = R(-5, 5), b = R(-5, 5), k = R(2, 8);
        if (a === b) return null;
        const base = abs(a - b) * k, area = F(base * k, 2);
        return { q: r`두 정비례 관계 $y=${a}x$, $y=${b}x$ 의 그래프와 직선 $x=${k}$ 로 둘러싸인 삼각형의 넓이를 구하시오.`,
          a: sol([r`직선 $x=${k}$ 와 만나는 점은 $(${k},\ ${a * k})$, $(${k},\ ${b * k})$ 입니다.`, r`밑변은 $|${a * k}-${par(b * k)}|=${base}$, 높이는 원점에서 직선 $x=${k}$ 까지의 거리 $${k}$`, r`넓이 $=\frac12\times${base}\times${k}$`], ftex(area)) };
      },
      () => {
        const [obj, xn, xu, yn, yu] = pick(PROP_CTX), a = R(2, 9), p = R(2, 9), q = a * p, y2 = a * R(p + 1, p + 9);
        const x2 = y2 / a;
        return { q: r`${obj}의 ${yn}은 ${xn}에 정비례합니다. ${xn}이 $${p}\text{ ${xu}}$ 일 때 ${yn}이 $${q}\text{ ${yu}}$ 라면, ${yn}이 $${y2}\text{ ${yu}}$ 일 때의 ${xn}을 구하시오.`,
          a: sol([r`$y=ax$ 에서 $a=${q}\div${p}=${a}$`, r`$${y2}=${a}x$ 이므로 $x=${y2}\div${a}=${x2}$`], `${x2}\\text{ ${xu}}`) };
      },
      () => {
        const a = R(2, 6), t = R(2, 5), p = R(1, 4), k = R(1, 3);
        const x1 = t, y1 = a * x1;
        return { q: r`정비례 관계 $y=ax$ 의 그래프가 두 점 $${pt(x1, y1)}$, $(${x1 + p},\ b)$ 를 지날 때, $a+b$ 의 값을 구하시오.`,
          a: sol([r`$a=${y1}\div${x1}=${a}$`, r`$b=${a}\times${x1 + p}=${a * (x1 + p)}$`, r`$a+b=${a}+${a * (x1 + p)}=${a + a * (x1 + p)}$`], a + a * (x1 + p)) };
      }
    ]
  };

  /* ── 3. 반비례 y=a/x ── */
  const INV_CTX = [
    ['넓이가 $${A}\\text{ cm}^2$ 로 일정한 직사각형', '가로의 길이', 'cm', '세로의 길이', 'cm'],
    ['거리가 $${A}\\text{ km}$ 인 길', '시속', 'km', '걸리는 시간', '시간'],
    ['일의 양이 $${A}$ 로 일정한 일', '사람 수', '명', '걸리는 날수', '일']
  ];
  const K3 = {
    1: [
      () => {
        const a = pick([1, -1]) * R(2, 9) * R(1, 4), p = nz(-6, 6), q = a / p;
        if (!Number.isInteger(q) || q === 0) return null;
        return { q: r`$y$ 가 $x$ 에 반비례하고 $x=${p}$ 일 때 $y=${q}$ 입니다. 이 관계를 식으로 나타내시오.`,
          a: sol([r`$xy=a$ 이므로 $a=${par(p)}\times${par(q)}=${a}$`], invEq(a)) };
      },
      () => {
        const k = pick([1, 2, 3, 4, 6]), a = pick([1, -1]) * k * R(2, 8), x = pick([1, 2, 3, 4, 6, -1, -2, -3]);
        if (a % x !== 0 || a / x === 0) return null;
        return { q: r`반비례 관계 $${invEq(a)}$ 에서 $x=${x}$ 일 때 $y$ 의 값을 구하시오.`,
          a: sol([r`$x=${x}$ 를 대입하면 $y=\dfrac{${a}}{${par(x)}}=${a / x}$`], a / x) };
      },
      () => {
        const a = R(2, 9), c = R(1, 9), b = R(2, 9);
        const cands = [[`y=\\frac{${a}}{x}`, true], [`y=${b}x`, false], [`y=x+${c}`, false], [`y=${b + 1}x-${c}`, false], [`y=\\frac{x}{${a}}`, false], [`y=${b}-x`, false]];
        const bad = shuffle(cands.slice(1)).slice(0, 4);
        const opts = shuffle([cands[0], ...bad]);
        const idx = opts.findIndex(o => o[1]);
        return { q: r`다음 중 $y$ 가 $x$ 에 반비례하는 것을 고르시오.<br>${opts.map((o, i) => `${NUM[i]} $${o[0]}$`).join(' &nbsp; ')}`,
          a: sol([r`$y=\dfrac{a}{x}$ ($a\ne0$) 꼴, 즉 $xy=a$ (일정)인 관계가 반비례입니다.`], `${NUM[idx]} $${opts[idx][0]}$`, true) };
      },
      () => {
        const p = nz(-6, 6), q = nz(-6, 6), a = p * q;
        return { q: r`반비례 관계 $y=\dfrac{a}{x}$ 의 그래프가 점 $${pt(p, q)}$ 를 지날 때, 상수 $a$ 의 값을 구하시오.`,
          a: sol([r`$a=xy=${par(p)}\times${par(q)}=${a}$`], a) };
      }
    ],
    2: [
      () => {
        const p = nz(-6, 6), q = nz(-6, 6), a = p * q, x2 = pick([1, 2, 3, 4, 6, 8, 12].filter(v => a % v === 0 && v !== abs(p))) * pick([1, -1]);
        if (!x2 || a % x2 !== 0) return null;
        return { q: r`$y$ 가 $x$ 에 반비례하고 $x=${p}$ 일 때 $y=${q}$ 입니다. $x=${x2}$ 일 때 $y$ 의 값을 구하시오.`,
          a: sol([r`$a=xy=${par(p)}\times${par(q)}=${a}$`, r`$y=\dfrac{${a}}{x}$ 에 $x=${x2}$ 를 대입하면 $y=${a / x2}$`], a / x2) };
      },
      () => {
        const a = nz(-12, 12), pos = a > 0;
        return { q: r`반비례 관계 $${invEq(a)}$ 의 그래프가 지나는 사분면을 모두 쓰시오.`,
          a: sol([r`비례상수 $${a}$ 가 ${pos ? '양수' : '음수'}이므로 ${pos ? '제1사분면과 제3사분면' : '제2사분면과 제4사분면'}을 지나는 한 쌍의 곡선입니다.`], pos ? '제1사분면, 제3사분면' : '제2사분면, 제4사분면', true) };
      },
      () => {
        const A = pick([12, 18, 20, 24, 30, 36, 48, 60]), x = pick([2, 3, 4, 5, 6, 8, 10, 12].filter(v => A % v === 0));
        const t = pick(INV_CTX), nm = t[0].replace('${A}', A);
        const [obj, xn, xu, yn, yu] = t;
        const o = obj.replace('${A}', A);
        const y = A / x;
        return { q: r`${o}에서 ${xn}이 $x\text{ ${xu}}$ 일 때 ${yn}이 $y\text{ ${yu}}$ 라 하면 $y$ 는 $x$ 에 반비례합니다. ${xn}이 $${x}\text{ ${xu}}$ 일 때 ${yn}을 구하시오.`.replace('${A}', A),
          a: sol([r`$xy=${A}$ 이므로 $y=\dfrac{${A}}{x}$`, r`$x=${x}$ 이면 $y=${A}\div${x}=${y}$`], `${y}\\text{ ${yu}}`) };
      },
      () => {
        const [obj, xn, xu, yn, yu] = pick(INV_CTX), A = pick([24, 36, 48, 60, 72]), x1 = pick([2, 3, 4, 6]), x2 = pick([8, 9, 12]);
        if (A % x1 !== 0 || A % x2 !== 0) return null;
        const k = A / x1;
        return { q: r`반비례 관계에서 $x$ 의 값이 $${x1}$ 에서 $${x2}$ 로 바뀔 때, 처음 $y$ 의 값이 $${k}$ 이었다면 바뀐 $y$ 의 값을 구하시오.`,
          a: sol([r`$a=xy=${x1}\times${k}=${A}$`, r`$y=\dfrac{${A}}{${x2}}=${A / x2}$`], A / x2) };
      }
    ],
    3: [
      () => {
        const a = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48, 60]), sign = pick([1, -1]);
        const posOnly = pick([true, false]);
        const d = divisors(a);
        const n = posOnly ? d : 2 * d;
        return { q: r`반비례 관계 $y=\dfrac{${a}}{x}$ 의 그래프 위의 점 중에서 ${posOnly ? '$x$ 좌표와 $y$ 좌표가 모두 자연수인' : '$x$ 좌표와 $y$ 좌표가 모두 정수인'} 점은 모두 몇 개인지 구하시오.`,
          a: sol([r`$xy=${a}$ 를 만족하는 ${posOnly ? '자연수' : '정수'} $x$ 는 ${a}의 약수입니다.`, r`${a}의 양의 약수는 ${d}개${posOnly ? '' : '이고, 음의 약수까지 생각하면 두 배'}입니다.`], `${n}개`, true) };
      },
      () => {
        const area = R(2, 18), a = area, sx = pick([1, -1]);
        const q = pick([1, 2, 3, 4, 6]);
        return { q: r`반비례 관계 $y=\dfrac{a}{x}$ 의 그래프가 제1사분면에서 점 $P$ 를 지납니다. 점 $P$ 에서 $x$ 축, $y$ 축에 내린 수선의 발을 각각 $A,\ B$ 라 하고 원점을 $O$ 라 할 때, 직사각형 $OAPB$ 의 넓이가 $${area}$ 이면 $a$ 의 값을 구하시오.`,
          a: sol([r`$P(p,\ q)$ 라 하면 $OA=p,\ OB=q$ 이므로 직사각형의 넓이는 $pq$ 입니다.`, r`$P$ 는 $y=\frac{a}{x}$ 위의 점이므로 $pq=a$ 입니다.`, r`따라서 $a=${area}$`], a) };
      },
      () => {
        const a = R(1, 4) * pick([1, -1]), p = pick([1, 2, 3, -1, -2, -3]);
        const q = a * p, b = p * q;
        return { q: r`정비례 관계 $y=${a === 1 ? '' : a === -1 ? '-' : a}x$ 의 그래프와 반비례 관계 $y=\dfrac{b}{x}$ 의 그래프가 점 $(${p},\ q)$ 에서 만날 때, $b+q$ 의 값을 구하시오.`,
          a: sol([r`$y=${a}x$ 에 $x=${p}$ 를 대입하면 $q=${a}\times${par(p)}=${q}$`, r`$b=xy=${par(p)}\times${par(q)}=${b}$`, r`$b+q=${b}+${par(q)}=${b + q}$`], b + q) };
      },
      () => {
        const n1 = R(2, 6) * 6, t1 = R(2, 6), n2 = pick([6, 8, 9, 12, 18, 24].filter(v => (n1 * t1) % v === 0 && v !== n1));
        if (!n2) return null;
        const v = n1 * t1 / n2;
        return { q: r`톱니가 $${n1}$ 개인 톱니바퀴 $A$ 가 $1$ 분에 $${t1}$ 번 회전합니다. $A$ 와 맞물려 돌아가는 톱니가 $${n2}$ 개인 톱니바퀴 $B$ 는 $1$ 분에 몇 번 회전하는지 구하시오.`,
          a: sol([r`(톱니 수) $\times$ (회전수) 는 일정하므로 $y=\frac{a}{x}$ 꼴입니다.`, r`$a=${n1}\times${t1}=${n1 * t1}$`, r`$B$ 의 회전수 $=${n1 * t1}\div${n2}=${v}$`], `${v}번`, true) };
      }
    ]
  };

  /* ═════════════════ 기본 도형 ═════════════════ */

  /* 입체도형 (3차원 좌표로 모서리·면의 위치 관계를 직접 계산) */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const zero = v => v[0] === 0 && v[1] === 0 && v[2] === 0;
  const mkSolid = (name, desc, V, edges, faces) => {
    const P = {};
    Object.keys(V).forEach(k => (P[k] = V[k]));
    const E = edges.split(' ').map(s => [s[0], s[1]]);
    const Fs = faces.split(' ').map(s => s.split(''));
    return { name, desc, P, E, F: Fs };
  };
  const SOLIDS = {
    cuboid: mkSolid('직육면체', r`직육면체 $ABCD-EFGH$ (밑면 $ABCD$, 윗면 $EFGH$, 옆 모서리는 $\overline{AE},\ \overline{BF},\ \overline{CG},\ \overline{DH}$)`,
      { A: [0, 0, 0], B: [3, 0, 0], C: [3, 2, 0], D: [0, 2, 0], E: [0, 0, 1], F: [3, 0, 1], G: [3, 2, 1], H: [0, 2, 1] },
      'AB BC CD DA EF FG GH HE AE BF CG DH', 'ABCD EFGH ABFE BCGF CDHG DAEH'),
    prism: mkSolid('삼각기둥', r`삼각기둥 $ABC-DEF$ (밑면 $ABC$, 윗면 $DEF$, 옆 모서리는 $\overline{AD},\ \overline{BE},\ \overline{CF}$)`,
      { A: [0, 0, 0], B: [2, 0, 0], C: [0, 2, 0], D: [0, 0, 1], E: [2, 0, 1], F: [0, 2, 1] },
      'AB BC CA DE EF FD AD BE CF', 'ABC DEF ABED BCFE CADF'),
    pyramid: mkSolid('사각뿔', r`사각뿔 $P-ABCD$ (밑면 $ABCD$ 는 직사각형, 꼭짓점 $P$)`,
      { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], P: [1, 1, 2] },
      'AB BC CD DA PA PB PC PD', 'ABCD PAB PBC PCD PDA')
  };
  const eName = e => e.join('');
  const eTex = e => `$\\overline{${e.join('')}}$`;
  const fTex = f => `$${f.join('')}$`;
  const normalOf = (S, f) => cross(sub(S.P[f[1]], S.P[f[0]]), sub(S.P[f[2]], S.P[f[0]]));
  const onPlane = (S, f, v) => dot(normalOf(S, f), sub(S.P[v], S.P[f[0]])) === 0;
  const edgeRel = (S, e1, e2) => {
    const d1 = sub(S.P[e1[1]], S.P[e1[0]]), d2 = sub(S.P[e2[1]], S.P[e2[0]]);
    const c = cross(d1, d2);
    const share = e1.some(v => e2.includes(v));
    if (zero(c)) return '평행';
    const coplanar = dot(sub(S.P[e2[0]], S.P[e1[0]]), c) === 0;
    if (coplanar && !share) throw new Error('lines meet outside vertices');
    if (share && !coplanar) throw new Error('inconsistent');
    return share ? '만남' : '꼬인';
  };
  const lineFaceRel = (S, e, f) => {
    const d = sub(S.P[e[1]], S.P[e[0]]), n = normalOf(S, f);
    const a = onPlane(S, f, e[0]), b = onPlane(S, f, e[1]);
    if (a && b) return '포함';
    if (dot(d, n) === 0) return '평행';
    if (!a && !b) throw new Error('meets plane outside vertices');
    return '만남';
  };
  const faceRel = (S, f1, f2) => {
    const n1 = normalOf(S, f1), n2 = normalOf(S, f2);
    if (zero(cross(n1, n2))) return '평행';
    return dot(n1, n2) === 0 ? '수직' : '만남';
  };
  const edgesOf = S => S.E;
  const relName = { 평행: '평행한', 만남: '한 점에서 만나는', 꼬인: '꼬인 위치에 있는' };
  const relWord = { 평행: '평행하다', 만남: '한 점에서 만난다', 꼬인: '꼬인 위치에 있다' };
  const solidKey = () => pick(['cuboid', 'cuboid', 'prism', 'pyramid']);
  const edgeList = (S, e, rel) => S.E.filter(x => eName(x) !== eName(e) && edgeRel(S, e, x) === rel);
  const listTex = arr => arr.map(eTex).join(', ');

  const L0 = {
    1: [
      () => {
        const n = R(3, 9), t = pick(['각기둥', '각뿔', '각뿔대']), w = pick(['교점', '교선']);
        const name = n === 3 ? '삼' : n === 4 ? '사' : n === 5 ? '오' : n === 6 ? '육' : n === 7 ? '칠' : n === 8 ? '팔' : '구';
        const v = t === '각뿔' ? (w === '교점' ? n + 1 : 2 * n) : (w === '교점' ? 2 * n : 3 * n);
        const why = t === '각뿔' ? (w === '교점' ? `꼭짓점 수는 $${n}+1=${v}$` : `모서리 수는 $${n}\\times2=${v}$`) : (w === '교점' ? `꼭짓점 수는 $${n}\\times2=${v}$` : `모서리 수는 $${n}\\times3=${v}$`);
        return { q: r`${name}${t}의 ${w}(${w === '교점' ? '꼭짓점' : '모서리'})의 개수를 구하시오. (면과 면이 만나는 선이 교선, 선과 선이 만나는 점이 교점입니다.)`,
          a: sol([r`입체도형에서 교점은 꼭짓점, 교선은 모서리입니다.`, why], `${v}개`, true) };
      },
      () => {
        const n = R(3, 10), k = pick(['직선', '선분', '반직선']);
        const v = k === '반직선' ? n * (n - 1) : n * (n - 1) / 2;
        const f = k === '반직선' ? r`각 점에서 다른 $${n - 1}$ 개의 점 방향으로 반직선을 그릴 수 있으므로 $${n}\times${n - 1}=${v}$` : r`$\dfrac{${n}\times${n - 1}}{2}=${v}$ (두 점을 잡으면 하나씩 정해지므로 중복을 뺍니다)`;
        return { q: r`한 평면 위에 어느 세 점도 한 직선 위에 있지 않은 $${n}$ 개의 점이 있습니다. 이 중 두 점을 이어서 만들 수 있는 서로 다른 ${k}은 모두 몇 개인지 구하시오. (반직선은 $\overrightarrow{AB}$ 와 $\overrightarrow{BA}$ 를 서로 다른 것으로 봅니다.)`,
          a: sol([f], `${v}개`, true) };
      },
      () => {
        const l = R(2, 20) * 2;
        const t = pick(['AM', 'MB']);
        return { q: r`선분 $AB$ 의 중점을 $M$ 이라 하자. $\overline{AB}=${l}\text{ cm}$ 일 때 $\overline{${t}}$ 의 길이를 구하시오.`,
          a: sol([r`중점은 선분을 이등분하므로 $\overline{AM}=\overline{MB}=\frac12\overline{AB}$`, r`$\overline{${t}}=${l}\div2=${l / 2}$`], `${l / 2}\\text{ cm}`) };
      },
      () => {
        const x = R(10, 80), t = pick(['여각', '보각']);
        const v = t === '여각' ? 90 - x : 180 - x;
        return { q: r`$${x}^\circ$ 의 ${t}의 크기를 구하시오. (두 각의 합이 ${t === '여각' ? '$90^\\circ$' : '$180^\\circ$'}일 때 서로 ${t}이라 합니다.)`.replace('$ 일', ' 일'),
          a: sol([r`$${t === '여각' ? 90 : 180}^\circ-${x}^\circ=${v}^\circ$`], `${v}^\\circ`) };
      },
      () => {
        const x = R(20, 160);
        if (x === 90) return null;
        return { q: r`두 직선이 한 점에서 만날 때 생기는 한 각이 $${x}^\circ$ 입니다. 이 각의 맞꼭지각의 크기를 구하시오.`,
          a: sol([r`맞꼭지각은 크기가 서로 같습니다.`], `${x}^\\circ`) };
      }
    ],
    2: [
      () => {
        const l = R(2, 12) * 8, t = pick(['MN', 'AN', 'NB']);
        const v = t === 'MN' ? l / 4 : t === 'AN' ? l * 3 / 4 : l / 4;
        const nb = t === 'NB' ? l / 4 : null;
        return { q: r`선분 $AB$ 의 중점을 $M$, 선분 $MB$ 의 중점을 $N$ 이라 하자. $\overline{AB}=${l}\text{ cm}$ 일 때 $\overline{${t}}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{AM}=\overline{MB}=${l / 2}$`, r`$\overline{MN}=\overline{NB}=${l / 4}$, $\overline{AN}=${l / 2}+${l / 4}=${l * 3 / 4}$`], `${v}\\text{ cm}`) };
      },
      () => {
        for (let t = 0; t < 200; t++) {
          const x = R(8, 25), ks = [R(1, 4), R(1, 4), R(1, 4)], K = ks[0] + ks[1] + ks[2];
          const c1 = R(-8, 15), c2 = R(-8, 15), c3 = 180 - K * x - c1 - c2;
          const angs = ks.map((k, i) => k * x + [c1, c2, c3][i]);
          if (abs(c3) > 40 || angs.some(v => v < 15)) continue;
          const f = (k, c) => `${k === 1 ? '' : k}x${c === 0 ? '' : c > 0 ? '+' + c : c}`;
          return { q: r`한 직선 위의 한 점에서 세 각이 이웃하여 생기고 그 크기가 각각 $(${f(ks[0], c1)})^\circ,\ (${f(ks[1], c2)})^\circ,\ (${f(ks[2], c3)})^\circ$ 입니다. $x$ 의 값을 구하시오.`,
            a: sol([r`평각은 $180^\circ$ 이므로 $(${f(ks[0], c1)})+(${f(ks[1], c2)})+(${f(ks[2], c3)})=180$`, r`$${K}x${180 - (180 - K * x) >= 0 ? '' : ''}=${K * x}$ 에서 $x=${x}$`.replace(/\$\{.*$/, ''), r`정리하면 $${K}x+${c1 + c2 + c3}=180$ 이므로 $${K}x=${180 - c1 - c2 - c3}$, $x=${x}$`], x) };
        }
        return null;
      },
      () => {
        const n = R(5, 9), k = R(3, n - 1), tot = n * (n - 1) / 2 - k * (k - 1) / 2 + 1;
        return { q: r`한 평면 위에 $${n}$ 개의 점이 있고, 이 중 $${k}$ 개는 한 직선 위에 있으며 나머지 점들은 어느 세 점도 한 직선 위에 있지 않습니다. 두 점을 이어서 만들 수 있는 서로 다른 직선은 모두 몇 개인지 구하시오.`,
          a: sol([r`어느 세 점도 한 직선 위에 없다면 $\dfrac{${n}\times${n - 1}}{2}=${n * (n - 1) / 2}$ 개`, r`한 직선 위의 $${k}$ 개에서는 $\dfrac{${k}\times${k - 1}}{2}=${k * (k - 1) / 2}$ 개가 사실 한 직선이므로 $1$ 개로 줄여야 합니다.`, r`$${n * (n - 1) / 2}-${k * (k - 1) / 2}+1=${tot}$`], `${tot}개`, true) };
      },
      () => {
        const n = R(3, 12);
        return { q: r`한 평면 위에 서로 다른 $${n}$ 개의 직선이 있고 어느 두 직선도 평행하지 않으며 어느 세 직선도 한 점에서 만나지 않을 때, 교점은 모두 몇 개인지 구하시오.`,
          a: sol([r`직선 $2$ 개마다 교점이 $1$ 개씩 생기므로 $\dfrac{${n}\times${n - 1}}{2}=${n * (n - 1) / 2}$`], `${n * (n - 1) / 2}개`, true) };
      }
    ],
    3: [
      () => {
        const h = R(1, 12), m = R(0, 59);
        let th = abs(30 * h + 0.5 * m - 6 * m) % 360;
        if (th > 180) th = 360 - th;
        const f = F(Math.round(th * 2), 2);
        return { q: r`시계가 $${h}$ 시 $${m}$ 분을 가리킬 때, 시침과 분침이 이루는 각(작은 쪽 각)의 크기를 구하시오.`,
          a: sol([r`시침은 $1$ 시간에 $30^\circ$, $1$ 분에 $0.5^\circ$ 움직이므로 $12$ 시 기준 $${30 * (h % 12)}^\circ+${m}\times0.5^\circ=${30 * (h % 12) + 0.5 * m}^\circ$`, r`분침은 $1$ 분에 $6^\circ$ 이므로 $${m}\times6^\circ=${6 * m}^\circ$`, r`두 각의 차를 구해 $180^\circ$ 보다 크면 $360^\circ$ 에서 뺍니다.`], `${ftex(f)}^\\circ`) };
      },
      () => {
        for (let t = 0; t < 200; t++) {
          const x = R(8, 22), ks = [R(1, 3), R(1, 3), R(1, 3)], K = ks[0] + ks[1] + ks[2];
          const c1 = R(-6, 12), c2 = R(-6, 12), c3 = 180 - K * x - c1 - c2;
          const angs = ks.map((k, i) => k * x + [c1, c2, c3][i]);
          if (abs(c3) > 40 || angs.some(v => v < 15)) continue;
          const f = (k, c) => `${k === 1 ? '' : k}x${c === 0 ? '' : c > 0 ? '+' + c : c}`;
          const mx = Math.max(...angs);
          return { q: r`세 직선이 한 점 $O$ 에서 만나 여섯 개의 각이 생겼습니다. 이웃한 세 각의 크기가 $(${f(ks[0], c1)})^\circ,\ (${f(ks[1], c2)})^\circ,\ (${f(ks[2], c3)})^\circ$ 일 때, 여섯 각 중 가장 큰 각의 크기를 구하시오. (이 세 각은 한 직선의 한쪽에 나란히 놓여 있습니다.)`,
            a: sol([r`세 각의 합은 평각 $180^\circ$ 이므로 $${K}x${c1 + c2 + c3 >= 0 ? '+' : ''}${c1 + c2 + c3}=180$`, r`$x=${x}$ 이므로 세 각은 $${angs[0]}^\circ,\ ${angs[1]}^\circ,\ ${angs[2]}^\circ$`, r`맞꼭지각은 크기가 같으므로 여섯 각 중 가장 큰 각은 $${mx}^\circ$`], `${mx}^\\circ`) };
        }
        return null;
      },
      () => {
        const n = R(5, 10), k = R(2, n - 2), v = n * (n - 1) / 2 - k * (k - 1) / 2;
        return { q: r`한 평면 위에 서로 다른 $${n}$ 개의 직선이 있고 그 중 $${k}$ 개는 서로 평행합니다. 나머지 직선들 사이에는 평행한 것이 없고 어느 세 직선도 한 점에서 만나지 않을 때, 교점의 개수를 구하시오.`,
          a: sol([r`평행하지 않다면 교점은 $\dfrac{${n}\times${n - 1}}{2}=${n * (n - 1) / 2}$ 개`, r`평행한 $${k}$ 개끼리는 만나지 않으므로 $\dfrac{${k}\times${k - 1}}{2}=${k * (k - 1) / 2}$ 개를 뺍니다.`, r`$${n * (n - 1) / 2}-${k * (k - 1) / 2}=${v}$`], `${v}개`, true) };
      },
      () => {
        const m = R(1, 4), nn = R(1, 4), L = (m + nn) * R(2, 8), ac = L * m / (m + nn);
        const typ = pick([0, 1]);
        if (typ === 0) return { q: r`선분 $AB$ 위의 한 점 $C$ 에 대하여 $\overline{AC}:\overline{CB}=${m}:${nn}$ 이다. $M$ 은 $\overline{AC}$ 의 중점, $N$ 은 $\overline{CB}$ 의 중점일 때, $\overline{AB}=${L}\text{ cm}$ 이면 $\overline{MN}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{MN}=\overline{MC}+\overline{CN}=\frac12\overline{AC}+\frac12\overline{CB}=\frac12\overline{AB}$`, r`$${L}\div2=${L / 2}$`], `${L / 2}\\text{ cm}`) };
        return { q: r`선분 $AB$ 위의 한 점 $C$ 에 대하여 $\overline{AC}:\overline{CB}=${m}:${nn}$ 이다. $M$ 은 $\overline{AC}$ 의 중점, $N$ 은 $\overline{CB}$ 의 중점이고 $\overline{MN}=${L / 2}\text{ cm}$ 일 때, $\overline{AC}$ 의 길이를 구하시오.`,
          a: sol([r`$\overline{MN}=\frac12\overline{AB}$ 이므로 $\overline{AB}=${L}$`, r`$\overline{AC}=${L}\times\dfrac{${m}}{${m + nn}}=${ac}$`], `${ac}\\text{ cm}`) };
      }
    ]
  };

  /* ── 1. 위치 관계 ── */
  const L1 = {
    1: [
      () => {
        const S = SOLIDS[pick(['cuboid', 'cuboid', 'prism'])], e = pick(S.E), rel = pick(['평행', '만남', '꼬인']);
        const n = edgeList(S, e, rel).length;
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 와 ${relName[rel]} 모서리의 개수를 구하시오. (모서리 ${eTex(e)} 자신은 제외합니다.)`,
          a: sol([r`${listTex(edgeList(S, e, rel))} 이므로 ${n}개입니다.`.replace(/^/, '')], `${n}개`, true) };
      },
      () => {
        const S = SOLIDS[pick(['cuboid', 'cuboid', 'prism'])], e = pick(S.E), rel = pick(['포함', '평행', '만남']);
        const L = S.F.filter(f => lineFaceRel(S, e, f) === rel);
        const word = { 포함: '포함되는', 평행: '평행한', 만남: '한 점에서 만나는' }[rel];
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 를 기준으로, 모서리 ${eTex(e)} 가 ${rel === '포함' ? '포함된 면' : rel === '평행' ? '와 평행한 면' : '와 한 점에서 만나는 면'}은 모두 몇 개인지 구하시오.`,
          a: sol([r`${L.map(fTex).join(', ')} 이므로 ${L.length}개입니다.`], `${L.length}개`, true) };
      },
      () => {
        const S = SOLIDS.cuboid, f = pick(S.F), rel = pick(['평행', '수직']);
        const L = S.F.filter(g => g.join('') !== f.join('') && faceRel(S, f, g) === rel);
        return { q: r`${S.desc}에서 면 ${fTex(f)} 와 ${rel === '평행' ? '평행한' : '수직으로 만나는'} 면은 모두 몇 개인지 구하시오.`,
          a: sol([r`${L.map(fTex).join(', ')} 이므로 ${L.length}개입니다.`], `${L.length}개`, true) };
      },
      () => {
        const S = SOLIDS.cuboid, v = pick(Object.keys(S.P));
        const n = S.E.filter(e => e.includes(v)).length;
        return { q: r`${S.desc}에서 꼭짓점 $${v}$ 에서 만나는 모서리는 모두 몇 개인지 구하시오.`,
          a: sol([r`${S.E.filter(e => e.includes(v)).map(eTex).join(', ')} 이므로 ${n}개입니다.`], `${n}개`, true) };
      }
    ],
    2: [
      () => {
        const S = SOLIDS[solidKey()], e = pick(S.E), L = edgeList(S, e, '꼬인');
        if (!L.length) return null;
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 와 꼬인 위치에 있는 모서리를 모두 구하시오.`,
          a: sol([r`꼬인 위치는 만나지도 않고 평행하지도 않은 위치입니다.`, r`${eTex(e)} 와 한 점에서 만나는 모서리: ${listTex(edgeList(S, e, '만남'))}`, r`평행한 모서리: ${edgeList(S, e, '평행').length ? listTex(edgeList(S, e, '평행')) : '없음'}`], listTex(L), true) };
      },
      () => {
        const S = SOLIDS[pick(['cuboid', 'prism'])];
        const e1 = pick(S.E);
        let e2 = pick(S.E);
        while (eName(e2) === eName(e1)) e2 = pick(S.E);
        const rel = edgeRel(S, e1, e2);
        const ans = { 평행: '평행하다', 만남: '한 점에서 만난다', 꼬인: '꼬인 위치에 있다' }[rel];
        return { q: r`${S.desc}에서 두 모서리 ${eTex(e1)}, ${eTex(e2)} 의 위치 관계를 말하시오. (평행하다 / 한 점에서 만난다 / 꼬인 위치에 있다)`,
          a: sol([r`두 모서리가 ${rel === '평행' ? '같은 방향으로 놓여 만나지 않으므로' : rel === '만남' ? '한 꼭짓점을 공유하므로' : '같은 평면 위에 있지 않으므로'} ${ans}.`], ans, true) };
      },
      () => {
        const S = SOLIDS[pick(['cuboid', 'prism'])], e = pick(S.E), f = pick(S.F);
        const rel = lineFaceRel(S, e, f);
        const ans = { 포함: '모서리가 면에 포함된다', 평행: '평행하다', 만남: '한 점에서 만난다' }[rel];
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 와 면 ${fTex(f)} 의 위치 관계를 말하시오. (포함된다 / 평행하다 / 한 점에서 만난다)`,
          a: sol([r`모서리 ${eTex(e)} 와 면 ${fTex(f)} 는 ${rel === '포함' ? '꼭짓점 두 개가 모두 면 위에 있습니다' : rel === '평행' ? '만나지 않고 같은 방향으로 놓여 있습니다' : '한 꼭짓점에서만 만납니다'}.`], ans, true) };
      },
      () => {
        const S = SOLIDS[pick(['cuboid', 'prism'])], e = pick(S.E);
        const a = edgeList(S, e, '꼬인').length, b = edgeList(S, e, '평행').length;
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 와 꼬인 위치에 있는 모서리의 개수와 평행한 모서리의 개수의 합을 구하시오.`,
          a: sol([r`꼬인 위치: ${a}개, 평행: ${b}개`, r`$${a}+${b}=${a + b}$`], a + b) };
      }
    ],
    3: [
      () => {
        const S = SOLIDS[pick(['cuboid', 'cuboid', 'prism'])], e = pick(S.E), f = pick(S.F);
        const L = S.E.filter(x => eName(x) !== eName(e) && edgeRel(S, e, x) === '꼬인' && lineFaceRel(S, x, f) === '평행');
        if (!L.length) return null;
        return { q: r`${S.desc}에서 모서리 ${eTex(e)} 와 꼬인 위치에 있고, 동시에 면 ${fTex(f)} 와 평행한 모서리를 모두 구하시오.`,
          a: sol([r`${eTex(e)} 와 꼬인 위치에 있는 모서리: ${listTex(edgeList(S, e, '꼬인'))}`, r`이 중 면 ${fTex(f)} 와 평행한 것을 고릅니다.`], listTex(L), true) };
      },
      () => {
        const bank = [
          ['한 직선에 평행한 두 직선은 서로 평행하다.', true], ['한 직선에 수직인 두 직선은 서로 평행하다.', false], ['한 평면에 평행한 두 직선은 서로 평행하다.', false],
          ['서로 꼬인 위치에 있는 두 직선은 만나지 않는다.', true], ['만나지 않는 두 직선은 평행하다.', false], ['한 평면에 평행한 서로 다른 두 평면은 서로 평행하다.', true],
          ['한 평면에 수직인 서로 다른 두 평면은 서로 평행하다.', false], ['한 직선 위에 있지 않은 한 점과 그 직선은 하나의 평면을 결정한다.', true],
          ['공간에서 서로 다른 두 직선은 한 점에서 만나거나 평행하다.', false], ['평행한 두 직선은 한 평면 위에 있다.', true], ['한 점에서 만나는 두 직선은 한 평면을 결정한다.', true],
          ['서로 다른 두 평면은 항상 만난다.', false], ['서로 다른 두 평면이 만나면 그 교선은 직선이다.', true], ['한 직선과 평행한 평면은 그 직선을 포함한다.', false],
          ['서로 꼬인 위치에 있는 두 직선은 한 평면 위에 있지 않다.', true], ['직선이 평면과 만나지 않으면 그 직선은 평면 위에 있다.', false]
        ];
        const pickN = shuffle(bank).slice(0, 5);
        const opts = pickN.map(p => p[0]);
        const cnt = pickN.filter(p => p[1]).length;
        const idxs = pickN.map((p, i) => (p[1] ? NUM[i] : null)).filter(Boolean);
        return { q: r`다음 설명 중 옳은 것의 개수를 구하시오. (직선과 평면은 모두 공간에 있고 서로 다른 것입니다.)<br>${opts.map((o, i) => `${NUM[i]} ${o}`).join('<br>')}`,
          a: sol([r`옳은 것은 ${idxs.length ? idxs.join(', ') : '없음'} 입니다.`], `${cnt}개`, true) };
      },
      () => {
        const key = pick(Object.keys(SOLIDS)), S = SOLIDS[key], rel = pick(['평행', '만남', '꼬인']);
        let c = 0;
        for (let i = 0; i < S.E.length; i++) for (let j = i + 1; j < S.E.length; j++) if (edgeRel(S, S.E[i], S.E[j]) === rel) c++;
        return { q: r`${S.desc}에서 ${relName[rel]} 모서리의 쌍은 모두 몇 쌍인지 구하시오. (순서가 다른 쌍은 같은 쌍으로 셉니다.)`,
          a: sol([r`모서리를 둘씩 짝지어 위치 관계를 하나하나 확인하면 ${relName[rel]} 쌍은 ${c}쌍입니다.`], `${c}쌍`, true) };
      },
      () => {
        const S = SOLIDS[pick(['cuboid', 'prism'])], f = pick(S.F);
        const a = S.E.filter(e => lineFaceRel(S, e, f) === '평행').length, b = S.E.filter(e => lineFaceRel(S, e, f) === '만남').length, c = S.E.filter(e => lineFaceRel(S, e, f) === '포함').length;
        return { q: r`${S.desc}에서 면 ${fTex(f)} 와 평행한 모서리의 개수와 면 ${fTex(f)} 에 포함된 모서리의 개수의 차(큰 수에서 작은 수를 뺀 값)를 구하시오.`,
          a: sol([r`평행한 모서리 ${a}개, 포함된 모서리 ${c}개`, r`$|${a}-${c}|=${abs(a - c)}$`], abs(a - c)) };
      }
    ]
  };

  /* ── 2. 평행선의 성질 ── */
  const REL = [
    { n: '동위각', eq: true, ph: '의 동위각' }, { n: '엇각', eq: true, ph: '의 엇각' }, { n: '맞꼭지각', eq: true, ph: '의 맞꼭지각' },
    { n: '동측내각(같은 쪽 안쪽에 있는 각)', eq: false, ph: '와 같은 쪽 안쪽에 있는 각(동측내각)' }, { n: '이웃한 각(합이 평각)', eq: false, ph: '와 합이 $180^\\circ$ 인 이웃한 각' }
  ];
  const linf = (k, c) => `${k === 1 ? '' : k}x${c === 0 ? '' : c > 0 ? '+' + c : c}`;
  const M2 = {
    1: [
      () => {
        const x = R(30, 150), re = pick(REL);
        if (x === 90) return null;
        const v = re.eq ? x : 180 - x;
        return { q: r`두 직선 $l,\ m$ 이 평행하고 다른 한 직선과 만난다. $\angle a=${x}^\circ$ 이고 $\angle b$ 가 $\angle a$ ${re.ph.replace('의 ', '의 ').replace('$180^\\circ$', '$180^\\circ$')}일 때 $\angle b$ 의 크기를 구하시오. ($l\parallel m$)`.replace('의 ', ' 의 ').replace('  ', ' '),
          a: sol([re.eq ? r`${re.n}은 크기가 같습니다.` : r`${re.n}은 합이 $180^\circ$ 입니다.`, re.eq ? r`$\angle b=${x}^\circ$` : r`$\angle b=180^\circ-${x}^\circ=${v}^\circ$`], `${v}^\\circ`) };
      },
      () => {
        const x = R(35, 145);
        if (x === 90) return null;
        const t = pick(['동위각', '엇각']);
        const y = pick([x, x, 180 - x, x + 10 + (x > 100 ? -20 : 0)]);
        const par1 = y === x;
        return { q: r`서로 다른 두 직선 $l,\ m$ 이 다른 한 직선과 만나서 생기는 ${t}의 크기가 각각 $${x}^\circ$, $${y}^\circ$ 입니다. 두 직선 $l,\ m$ 은 평행한가요? (평행하다 / 평행하지 않다)`,
          a: sol([r`${t}의 크기가 같으면 두 직선은 평행하고, 다르면 평행하지 않습니다.`, r`$${x}^\circ$ ${par1 ? '=' : '≠'} $${y}^\circ$`, ''].filter(Boolean), par1 ? '평행하다' : '평행하지 않다', true) };
      },
      () => {
        const x = R(30, 150);
        if (x === 90) return null;
        return { q: r`$l\parallel m$ 이고 두 직선과 한 직선이 만나서 생긴 두 동측내각 중 한 각이 $${x}^\circ$ 입니다. 다른 한 각의 크기를 구하시오.`,
          a: sol([r`동측내각의 합은 $180^\circ$ 입니다.`, r`$180^\circ-${x}^\circ=${180 - x}^\circ$`], `${180 - x}^\\circ`) };
      },
      () => {
        const x = R(25, 155);
        if (x === 90) return null;
        const k = pick(['맞꼭지각', '엇각', '동위각']);
        return { q: r`$l\parallel m$ 일 때, ${k === '맞꼭지각' ? '두 직선이 만나서 생긴' : '두 직선과 한 직선이 만나서 생긴'} $\angle a$ 의 크기가 $${x}^\circ$ 이면 $\angle a$ 의 ${k}의 크기는 몇 도인지 구하시오.`,
          a: sol([r`${k}은 크기가 같습니다.`], `${x}^\\circ`) };
      }
    ],
    2: [
      () => {
        for (let t = 0; t < 200; t++) {
          const x = R(10, 40), k1 = R(1, 4), k2 = R(1, 4), c1 = R(-10, 30), eq = pick([true, false]);
          const re = pick(eq ? REL.filter(z => z.eq) : REL.filter(z => !z.eq));
          const v1 = k1 * x + c1;
          const c2 = re.eq ? v1 - k2 * x : 180 - v1 - k2 * x;
          const v2 = k2 * x + c2;
          if (v1 <= 0 || v1 >= 180 || v2 <= 0 || v2 >= 180 || abs(c2) > 50) continue;
          return { q: r`$l\parallel m$ 이고 $\angle a=(${linf(k1, c1)})^\circ$, $\angle b=(${linf(k2, c2)})^\circ$ 이다. 두 각 $\angle a,\ \angle b$ 가 서로 ${re.n}일 때, $x$ 의 값을 구하시오.`,
            a: sol([re.eq ? r`${re.n}은 크기가 같으므로 $${linf(k1, c1)}=${linf(k2, c2)}$` : r`${re.n}은 합이 $180^\circ$ 이므로 $(${linf(k1, c1)})+(${linf(k2, c2)})=180$`, r`$x=${x}$`], x) };
        }
        return null;
      },
      () => {
        const x = R(35, 80), good = pick(['동위각', '엇각', '동측내각']);
        const forms = ['동위각', '엇각', '동측내각'];
        const items = forms.map((f, i) => {
          const isGood = f === good;
          const a = R(40, 140), b = f === '동측내각' ? (isGood ? 180 - a : a + R(5, 25)) : (isGood ? a : 180 - a + (a === 90 ? 10 : 0));
          return { f, a, b: b === a && !isGood ? b + 15 : b, isGood };
        });
        const idx = items.findIndex(i => i.isGood);
        return { q: r`다음 중 두 직선 $l,\ m$ 이 평행하다고 확실히 말할 수 있는 경우를 고르시오.<br>${items.map((it, i) => `${NUM[i]} 한 직선과 만나서 생긴 ${it.f}이 $${it.a}^\\circ,\\ ${it.b}^\\circ$`).join('<br>')}`,
          a: sol([r`동위각·엇각은 크기가 같을 때, 동측내각은 합이 $180^\circ$ 일 때 두 직선이 평행합니다.`], `${NUM[idx]} ${items[idx].f} ${items[idx].a}°, ${items[idx].b}°`, true) };
      },
      () => {
        const a = R(20, 70), b = R(20, 70);
        return { q: r`$l\parallel m$ 이고 두 직선 사이에 있는 점 $P$ 에서 꺾인 선분 $PA$ ($A$ 는 $l$ 위), $PB$ ($B$ 는 $m$ 위)가 있다. 점 $P$ 를 지나 $l$ 에 평행한 직선을 그으면 $\angle APB$ 는 $l$ 과 $PA$ 가 이루는 엇각 $${a}^\circ$ 와 $m$ 과 $PB$ 가 이루는 엇각 $${b}^\circ$ 로 나누어진다. $\angle APB$ 의 크기를 구하시오.`,
          a: sol([r`보조선으로 나뉜 두 각은 각각 엇각이므로 크기가 같습니다.`, r`$\angle APB=${a}^\circ+${b}^\circ=${a + b}^\circ$`], `${a + b}^\\circ`) };
      }
    ],
    3: [
      () => {
        for (let t = 0; t < 300; t++) {
          const x0 = R(30, 150);
          if (x0 === 90) continue;
          const steps = Array.from({ length: R(2, 3) }, () => pick(REL));
          let cur = x0, supp = 0;
          steps.forEach(s => { if (!s.eq) { cur = 180 - cur; supp++; } });
          const chain = steps.map((s, i) => `$\\angle ${['b', 'c', 'd'][i]}$ 는 $\\angle ${['a', 'b', 'c'][i]}$${s.ph}`).join(', ');
          return { q: r`$l\parallel m$ 이고 $\angle a=${x0}^\circ$ 이다. ${chain}일 때, $\angle ${['b', 'c', 'd'][steps.length - 1]}$ 의 크기를 구하시오.`,
            a: sol([r`동위각·엇각·맞꼭지각은 크기가 같고, 동측내각과 이웃한 각은 합이 $180^\circ$ 입니다.`, steps.map((s, i) => r`$\angle ${['b', 'c', 'd'][i]}$: ${s.eq ? '같은 크기' : '$180^\\circ$ 에서 빼기'}`).join(', '), r`따라서 $${cur}^\circ$`], `${cur}^\\circ`) };
        }
        return null;
      },
      () => {
        const a = R(20, 70), b = R(20, 70), pp = a + b;
        const asked = pick(['a', 'b']);
        return { q: r`$l\parallel m$ 이고 두 직선 사이의 점 $P$ 에서 꺾인 $\angle APB=${pp}^\circ$ 이다. 점 $P$ 를 지나 $l$ 에 평행한 직선을 그을 때, $l$ 쪽의 엇각이 $${asked === 'a' ? b : a}^\circ$ 이면 $m$ 쪽 엇각 $\angle${asked}$ 의 크기를 구하시오.`.replace(`$\\angle${asked}$ 의`, `(${asked}) 의`),
          a: sol([r`$\angle APB$ 는 두 엇각의 합이므로 $${pp}^\circ=${asked === 'a' ? b : a}^\circ+\angle ${asked}$`, r`$\angle ${asked}=${pp}^\circ-${asked === 'a' ? b : a}^\circ=${asked === 'a' ? a : b}^\circ$`], `${asked === 'a' ? a : b}^\\circ`) };
      },
      () => {
        const x = R(20, 80), y = R(20, 80);
        if (x + y >= 160) return null;
        return { q: r`삼각형 $ABC$ 에서 꼭짓점 $A$ 를 지나고 변 $BC$ 에 평행한 직선 위에 점 $D$ ($B$ 쪽), $E$ ($C$ 쪽)를 잡았다. $\angle DAB=${x}^\circ,\ \angle EAC=${y}^\circ$ 일 때, $\angle BAC$ 의 크기를 구하시오.`,
          a: sol([r`$\overline{DE}\parallel\overline{BC}$ 이므로 $\angle ABC=\angle DAB=${x}^\circ$, $\angle ACB=\angle EAC=${y}^\circ$ (엇각)`, r`$\angle DAE$ 는 평각이므로 $\angle BAC=180^\circ-${x}^\circ-${y}^\circ=${180 - x - y}^\circ$`], `${180 - x - y}^\\circ`) };
      },
      () => {
        for (let t = 0; t < 200; t++) {
          const x = R(10, 30), k1 = R(2, 4), k2 = R(1, 3), c1 = R(-10, 20);
          const v1 = k1 * x + c1, c2 = 180 - v1 - k2 * x, v2 = k2 * x + c2;
          if (v1 <= 0 || v1 >= 180 || v2 <= 0 || v2 >= 180 || abs(c2) > 50) continue;
          return { q: r`$l\parallel m$ 이고 $\angle a$ 와 $\angle b$ 가 동측내각이다. $\angle a=(${linf(k1, c1)})^\circ,\ \angle b=(${linf(k2, c2)})^\circ$ 일 때, $\angle a$ 의 크기를 구하시오.`,
            a: sol([r`동측내각의 합은 $180^\circ$: $(${linf(k1, c1)})+(${linf(k2, c2)})=180$`, r`$x=${x}$ 이므로 $\angle a=${k1}\times${x}${sgn(c1)}=${v1}^\circ$`], `${v1}^\\circ`) };
        }
        return null;
      }
    ]
  };

  Object.assign(window.GEN, {
    coordinate: [K0, K1, K2, K3],
    basic: [L0, L1, M2]
  });
})();

  

/* 중1 문제 생성기 ④ 작도와 합동 · 평면도형 */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, distinct, F, ftex, par, sol } = window.H;

  const deg = x => `${x}^\\circ`;
  const ov = (u, v) => `\\overline{${u}${v}}`;
  const tri = (a, b, c) => a + b > c && a + c > b && b + c > a;
  const NUM = ['①', '②', '③', '④', '⑤'];

  /* 계수 × 기호 항들을 한 식으로 (분수 계수 지원) */
  const T = list => {
    let s = '';
    for (const [f, sym] of list) {
      if (f.n === 0) continue;
      const neg = f.n < 0, a = F(abs(f.n), f.d);
      let body;
      if (sym === '') body = ftex(a);
      else if (a.d === 1) body = (a.n === 1 ? '' : a.n) + sym;
      else body = `\\frac{${a.n === 1 ? '' : a.n}${sym}}{${a.d}}`;
      s += (neg ? '-' : (s ? '+' : '')) + body;
    }
    return s || '0';
  };
  const PI = (n, d = 1) => T([[F(n, d), '\\pi']]);

  /* ax+b = cx+d 꼴 (정수해 x0) 만들기 */
  const eqPair = () => {
    for (;;) {
      const x0 = R(2, 9), p = R(2, 6), s = R(1, 5), q = R(-5, 9);
      if (p === s) continue;
      const val = p * x0 + q, t = val - s * x0;
      if (val > 0 && val < 90 && abs(t) < 30) return { x0, p, q, s, t, val };
    }
  };
  const lin = (c, d) => (c === 1 ? '' : c) + 'x' + (d === 0 ? '' : d > 0 ? `+${d}` : `${d}`);

  /* ═════════════════ 작도와 합동 ═════════════════ */

  /* ── 0. 작도 ── */
  const C0 = {
    1: [
      () => {
        const a = R(3, 15), k = pick([2, 3]);
        const w = ['PQ', 'QR', 'RS'];
        const pts = ['P', 'Q', 'R', 'S'].slice(0, k + 1);
        return { q: r`길이가 $${a}\text{ cm}$ 인 선분 $\overline{AB}$ 를 컴퍼스로 옮겨, 반직선 위에 점 ${pts.join(', ')} 를 같은 방향으로 $\overline{${pts[0]}${pts[1]}}=\overline{${pts[1]}${pts[2] || 'Q'}}=\cdots=\overline{AB}$ 가 되도록 차례로 잡았다. 선분 $\overline{${pts[0]}${pts[k]}}$ 의 길이를 구하시오.`,
          a: sol([r`컴퍼스로 길이를 옮기면 길이가 그대로 옮겨져요. $\overline{AB}$ 를 ${k}번 이어 놓은 것입니다.`, r`$${a}\times${k}=${a * k}$`], `${a * k}\\text{ cm}`) };
      },
      () => {
        const x = 2 * R(10, 85);
        return { q: r`$\angle XOY=${deg(x)}$ 일 때, 각의 이등분선 $\overrightarrow{OZ}$ 를 작도하였다. $\angle XOZ$ 의 크기를 구하시오.`,
          a: sol([r`각의 이등분선은 각을 똑같이 둘로 나누므로 $\angle XOZ=\angle ZOY=\frac{1}{2}\angle XOY$ 입니다.`, r`$${x}^\circ\div2=${x / 2}^\circ$`], deg(x / 2)) };
      },
      () => {
        const a = 2 * R(2, 12);
        return { q: r`선분 $\overline{AB}=${a}\text{ cm}$ 의 수직이등분선을 작도하여 $\overline{AB}$ 와 만나는 점을 $M$ 이라 하였다. $\overline{AM}$ 의 길이를 구하시오.`,
          a: sol([r`수직이등분선은 선분의 중점 $M$ 을 지나므로 $\overline{AM}=\frac12\overline{AB}$ 입니다.`, r`$${a}\div2=${a / 2}$`], `${a / 2}\\text{ cm}`) };
      },
      () => {
        const b = R(3, 14), t = pick([0, 1]);
        const [P1, P2] = t ? ['A', 'B'] : ['C', 'D'];
        return { q: r`선분 $${ov(P1, P2)}$ 의 수직이등분선 위의 한 점 $P$ 에 대하여 $\overline{P${P1}}=${b}\text{ cm}$ 이다. $\overline{P${P2}}$ 의 길이를 구하시오.`,
          a: sol([r`수직이등분선 위의 점은 선분의 양 끝점에서 같은 거리에 있어요.`, r`$\overline{P${P2}}=\overline{P${P1}}=${b}\text{ cm}$`], `${b}\\text{ cm}`) };
      },
      () => {
        const x = R(30, 150);
        return { q: r`$\angle A=${deg(x)}$ 인 각을 컴퍼스로 옮겨 $\angle A'$ 를 작도하였다. $\angle A'$ 의 크기를 구하시오.`,
          a: sol([r`각을 옮겨 작도하면 크기가 같은 각이 만들어져요.`], deg(x)) };
      },
      () => {
        const x = R(35, 145), t = pick([0, 1]);
        const q = t ? r`서로 다른 두 직선 $l, m$ 이 한 직선과 만날 때 동위각의 크기가 $${deg(x)}$ 로 같게 작도하였다. 이때 $l\parallel m$ 이다. 엇각의 크기를 구하시오.`
          : r`직선 $l$ 밖의 한 점 $P$ 를 지나고 $l$ 에 평행한 직선 $m$ 을 동위각 $${deg(x)}$ 를 이용해 작도하였다. 이때 엇각의 크기를 구하시오.`;
        return { q, a: sol([r`평행한 두 직선에서 동위각의 크기가 같고, 엇각의 크기도 같아요.`, r`엇각 $=${deg(x)}$ (동위각과 맞꼭지각이 같으므로)`], deg(x)) };
      }
    ],
    2: [
      () => {
        const k = R(1, 3), x = [60, 90, 120, 180][R(0, 3)] * (2 ** (k - 1)) / (k > 1 ? 1 : 1);
        const base = pick([60, 120, 180, 240]), n = R(1, 3), v = base / 2 ** n;
        if (v !== Math.floor(v) || base / 2 ** n < 5) return C0[2][0]();
        const nm = base === 60 ? '정삼각형을 작도한 뒤 한 각' : `${base}° 인 각`;
        return { q: r`${nm}에 대하여 각의 이등분선을 연속으로 ${n}번 작도하였다. 마지막에 얻은 각 중 하나의 크기를 구하시오.`,
          a: sol([r`각의 이등분선을 한 번 작도할 때마다 각의 크기가 절반이 됩니다.`, r`$${base}^\circ\times\left(\frac12\right)^{${n}}=${v}^\circ$`], deg(v)) };
      },
      () => {
        const a = R(3, 12), b = R(1, a - 1), t = pick([0, 1]);
        return t ? { q: r`반직선 $PX$ 위에 $\overline{PQ}=${a}\text{ cm}$ 가 되도록 점 $Q$ 를 잡고, $Q$ 에서 같은 방향으로 $\overline{QR}=${b}\text{ cm}$ 가 되도록 점 $R$ 을 작도하였다. $\overline{PR}$ 의 길이를 구하시오.`,
          a: sol([r`$P,Q,R$ 가 같은 방향으로 한 직선 위에 놓이므로 길이를 더합니다.`, r`$${a}+${b}=${a + b}$`], `${a + b}\\text{ cm}`) }
          : { q: r`반직선 $PX$ 위에 $\overline{PQ}=${a}\text{ cm}$ 가 되도록 점 $Q$ 를 잡고, $Q$ 에서 $P$ 쪽으로 $\overline{QR}=${b}\text{ cm}$ 가 되도록 점 $R$ 을 작도하였다. $\overline{PR}$ 의 길이를 구하시오.`,
          a: sol([r`$R$ 은 $Q$ 에서 $P$ 쪽으로 $${b}\text{ cm}$ 떨어진 점이므로 $P$ 와 $Q$ 사이에 있어요. 길이를 뺍니다.`, r`$${a}-${b}=${a - b}$`], `${a - b}\\text{ cm}`) };
      },
      () => {
        const a = R(3, 14);
        return { q: r`선분 $\overline{AB}=${a}\text{ cm}$ 에서 점 $A$ 와 점 $B$ 를 각각 중심으로 하고 반지름이 $${a}\text{ cm}$ 인 원을 그려 두 원의 교점 중 하나를 $C$ 라 하였다. 삼각형 $ABC$ 의 둘레를 구하시오.`,
          a: sol([r`$\overline{AC}=\overline{AB}=${a}$, $\overline{BC}=\overline{AB}=${a}$ 이므로 세 변의 길이가 모두 같은 정삼각형이에요.`, r`$${a}\times3=${3 * a}$`], `${3 * a}\\text{ cm}`) };
      },
      () => {
        const a = R(3, 14);
        return { q: r`선분 $\overline{AB}=${a}\text{ cm}$ 에서 점 $A$ 와 점 $B$ 를 각각 중심으로 하고 반지름이 $\overline{AB}$ 인 원을 그려 교점 $C$ 를 잡았다. $\angle CAB$ 의 크기를 구하시오.`,
          a: sol([r`$\triangle ABC$ 는 정삼각형이므로 세 각이 모두 같고, 합이 $180^\circ$ 입니다.`, r`$180^\circ\div3=60^\circ$`], deg(60)) };
      },
      () => {
        const a = pick([1, 2, 3, 4, 5, 6, 7]) * 4;
        const t = pick([0, 1]);
        return t ? { q: r`$\overline{AB}=${a}\text{ cm}$ 의 중점을 $M$, $\overline{AM}$ 의 중점을 $N$ 이라 하자. $\overline{AN}$ 의 길이를 구하시오. (수직이등분선을 두 번 작도)`,
          a: sol([r`$\overline{AM}=${a}\div2=${a / 2}$`, r`$\overline{AN}=\overline{AM}\div2=${a / 4}$`], `${a / 4}\\text{ cm}`) }
          : { q: r`$\overline{AB}=${a}\text{ cm}$ 의 중점을 $M$, $\overline{AM}$ 의 중점을 $N$ 이라 하자. $\overline{NB}$ 의 길이를 구하시오.`,
            a: sol([r`$\overline{AM}=${a / 2}$, $\overline{AN}=${a / 4}$`, r`$\overline{NB}=\overline{AB}-\overline{AN}=${a}-${a / 4}=${a * 3 / 4}$`], `${a * 3 / 4}\\text{ cm}`) };
      },
      () => {
        const x = 4 * R(5, 40);
        return { q: r`$\angle AOB=${deg(x)}$ 이다. $\overrightarrow{OC}$ 는 $\angle AOB$ 의 이등분선이고 $\overrightarrow{OD}$ 는 $\angle AOC$ 의 이등분선일 때, $\angle DOB$ 의 크기를 구하시오.`,
          a: sol([r`$\angle AOC=\angle COB=${x / 2}^\circ$`, r`$\angle AOD=\angle DOC=${x / 4}^\circ$ 이므로 $\angle DOB=\angle DOC+\angle COB$`, r`$${x / 4}^\circ+${x / 2}^\circ=${x * 3 / 4}^\circ$`], deg(x * 3 / 4)) };
      },
      () => {
        const A = pick([30, 45, 60, 90, 120]), B = pick([30, 45, 60, 90]);
        const t = pick([0, 1]);
        return { q: r`작도한 $${deg(A)}$ 인 각과 $${deg(B)}$ 인 각을 ${t ? '이어 붙여' : '겹쳐서 차를 구해'} ${t ? '새로운 각' : '각'}을 만들었다. ${t ? '이 각의 크기' : '큰 각에서 작은 각을 뺀 각의 크기'}를 구하시오.`,
          a: sol([t ? r`$${A}^\circ+${B}^\circ=${A + B}^\circ$` : r`$${Math.max(A, B)}^\circ-${Math.min(A, B)}^\circ=${abs(A - B)}^\circ$`], t ? deg(A + B) : deg(abs(A - B))) };
      }
    ],
    3: [
      () => {
        const x = 8 * R(3, 22);
        return { q: r`$\angle AOB=${deg(x)}$ 이다. $\overrightarrow{OC}$ 는 $\angle AOB$ 의 이등분선, $\overrightarrow{OD}$ 는 $\angle COB$ 의 이등분선, $\overrightarrow{OE}$ 는 $\angle DOB$ 의 이등분선일 때, $\angle AOE$ 의 크기를 구하시오.`,
          a: sol([r`$\angle COB=${x / 2}^\circ$, $\angle DOB=${x / 4}^\circ$, $\angle EOB=${x / 8}^\circ$`, r`$\angle AOE=\angle AOB-\angle EOB=${x}^\circ-${x / 8}^\circ=${x * 7 / 8}^\circ$`], deg(x * 7 / 8)) };
      },
      () => {
        const e = eqPair(), t = pick([0, 1]);
        const nm = t ? ['A', 'B'] : ['M', 'N'];
        return { q: r`선분 $${ov(nm[0], nm[1])}$ 의 수직이등분선 위의 한 점 $P$ 에 대하여 $\overline{P${nm[0]}}=(${lin(e.p, e.q)})\text{ cm}$, $\overline{P${nm[1]}}=(${lin(e.s, e.t)})\text{ cm}$ 이다. $x$ 의 값과 $\overline{P${nm[0]}}$ 의 길이를 구하시오.`,
          a: sol([r`수직이등분선 위의 점은 양 끝점에서 같은 거리에 있으므로 $${lin(e.p, e.q)}=${lin(e.s, e.t)}$`, r`$${e.p - e.s}x=${e.t - e.q}$ 에서 $x=${e.x0}$`, r`$\overline{P${nm[0]}}=${e.p}\cdot${e.x0}${e.q >= 0 ? '+' : ''}${e.q}=${e.val}$`], `x=${e.x0},\\ \\overline{P${nm[0]}}=${e.val}\\text{ cm}`) };
      },
      () => {
        const e = eqPair();
        return { q: r`$l\parallel m$ 이고 한 직선과 만나서 생긴 동위각의 크기가 각각 $(${lin(e.p, e.q)})^\circ$, $(${lin(e.s, e.t)})^\circ$ 이다. $x$ 의 값과 이 동위각의 크기를 구하시오.`,
          a: sol([r`평행선에서 동위각의 크기는 같아요: $${lin(e.p, e.q)}=${lin(e.s, e.t)}$`, r`$${e.p - e.s}x=${e.t - e.q}$ 에서 $x=${e.x0}$`, r`동위각 $=${e.p}\cdot${e.x0}${e.q >= 0 ? '+' : ''}${e.q}=${e.val}^\circ$`], `x=${e.x0},\\ ${deg(e.val)}`) };
      },
      () => {
        const a = R(3, 12), t = pick([0, 1, 2]);
        const q = [r`선분 $\overline{AB}=${a}\text{ cm}$ 에서 두 점 $A, B$ 를 각각 중심으로 하고 반지름이 $\overline{AB}$ 인 원을 그려 두 교점을 $C, D$ 라 하자. 사각형 $ACBD$ 의 둘레를 구하시오.`,
          r`선분 $\overline{AB}=${a}\text{ cm}$ 에서 두 점 $A, B$ 를 각각 중심으로 하고 반지름이 $\overline{AB}$ 인 원을 그려 두 교점을 $C, D$ 라 하자. $\angle CAD$ 의 크기를 구하시오.`,
          r`선분 $\overline{AB}=${a}\text{ cm}$ 에서 두 점 $A, B$ 를 각각 중심으로 하고 반지름이 $\overline{AB}$ 인 원을 그려 두 교점을 $C, D$ 라 하자. 사각형 $ACBD$ 에서 $\overline{AC}+\overline{CB}+\overline{BD}$ 의 값을 구하시오.`][t];
        const steps = [
          [r`$\triangle ABC$, $\triangle ABD$ 는 모두 정삼각형이라 $\overline{AC}=\overline{CB}=\overline{BD}=\overline{DA}=${a}$ (마름모)`, r`$${a}\times4=${4 * a}$`],
          [r`$\triangle ABC$ 와 $\triangle ABD$ 는 정삼각형이라 $\angle CAB=\angle BAD=60^\circ$`, r`$\angle CAD=60^\circ+60^\circ=120^\circ$`],
          [r`네 변이 모두 $${a}$ 이므로`, r`$${a}\times3=${3 * a}$`]][t];
        return { q, a: sol(steps, t === 1 ? deg(120) : `${t === 0 ? 4 * a : 3 * a}\\text{ cm}`) };
      },
      () => {
        const a = 2 * R(2, 9), t = pick([0, 1]);
        return { q: r`정삼각형 $ABC$ 의 한 변의 길이는 $${a}\text{ cm}$ 이다. $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 할 때, ${t ? r`$\overline{BD}$ 의 길이` : r`$\angle ADB$ 의 크기`}를 구하시오. (이등분선은 $\overline{BC}$ 를 수직이등분함)`,
          a: t ? sol([r`$\angle A$ 의 이등분선은 $\overline{BC}$ 의 수직이등분선이라 $D$ 는 중점입니다.`, r`$\overline{BD}=${a}\div2=${a / 2}$`], `${a / 2}\\text{ cm}`)
            : sol([r`정삼각형에서 $\angle A$ 의 이등분선은 $\overline{BC}$ 를 수직으로 이등분합니다.`], deg(90)) };
      },
      () => {
        const x = 2 * R(25, 80), y = 2 * R(20, 80);
        return { q: r`$\angle AOB=${deg(x)}$ 이고 $\angle BOC=${deg(y)}$ ($\angle AOB$ 와 $\angle BOC$ 는 겹치지 않음) 이다. $\overrightarrow{OP}$ 가 $\angle AOC$ 의 이등분선일 때 $\angle POB$ 의 크기를 구하시오. ($x\gt y$ 이면 $\overrightarrow{OP}$ 는 $\overrightarrow{OB}$ 와 $\overrightarrow{OA}$ 사이에 있다)`,
          a: sol([r`$\angle AOC=${x}^\circ+${y}^\circ=${x + y}^\circ$ 이므로 $\angle AOP=${(x + y) / 2}^\circ$`, r`$\angle POB=\left|\angle AOB-\angle AOP\right|=\left|${x}-${(x + y) / 2}\right|=${abs(x - (x + y) / 2)}^\circ$`], deg(abs(x - (x + y) / 2))) };
      }
    ]
  };

  /* ── 1. 삼각형의 작도와 결정 조건 ── */
  const mkCond = () => {
    const t = pick(['SSS', 'SAS', 'SSA', 'ASA', 'AAS', 'AAA']);
    const deg2 = () => R(20, 110);
    if (t === 'SSS') { const a = R(2, 12), b = R(2, 12), c = R(2, 12); return { text: r`$\overline{AB}=${a}\text{ cm},\ \overline{BC}=${b}\text{ cm},\ \overline{CA}=${c}\text{ cm}$`, ok: tri(a, b, c), why: tri(a, b, c) ? '세 변의 길이가 주어지고 삼각형의 조건(가장 긴 변 \\lt 나머지 두 변의 합)을 만족' : '가장 긴 변이 나머지 두 변의 합 이상이라 삼각형이 만들어지지 않음' }; }
    if (t === 'SAS') { const a = R(2, 12), b = R(2, 12), y = R(25, 140); return { text: r`$\overline{AB}=${a}\text{ cm},\ \overline{BC}=${b}\text{ cm},\ \angle B=${deg(y)}$`, ok: true, why: '두 변과 그 끼인각이 주어짐' }; }
    if (t === 'SSA') { const a = R(2, 12), b = R(2, 12), y = R(25, 140); return { text: r`$\overline{AB}=${a}\text{ cm},\ \overline{BC}=${b}\text{ cm},\ \angle A=${deg(y)}$`, ok: false, why: '주어진 각이 두 변의 끼인각이 아님' }; }
    if (t === 'ASA') { const y1 = deg2(), y2 = deg2(), a = R(2, 12); return { text: r`$\overline{AB}=${a}\text{ cm},\ \angle A=${deg(y1)},\ \angle B=${deg(y2)}$`, ok: y1 + y2 < 180, why: y1 + y2 < 180 ? '한 변과 그 양 끝각이 주어지고 두 각의 합이 180° 미만' : '두 각의 합이 180° 이상이라 삼각형이 만들어지지 않음' }; }
    if (t === 'AAS') { const y1 = deg2(), y2 = deg2(), a = R(2, 12); return { text: r`$\overline{BC}=${a}\text{ cm},\ \angle A=${deg(y1)},\ \angle B=${deg(y2)}$`, ok: y1 + y2 < 180, why: y1 + y2 < 180 ? '한 변과 두 각이 주어지면 나머지 한 각도 정해져 한 변과 양 끝각이 됨' : '두 각의 합이 180° 이상이라 삼각형이 만들어지지 않음' }; }
    const y1 = R(30, 80), y2 = R(30, 80); return { text: r`$\angle A=${deg(y1)},\ \angle B=${deg(y2)},\ \angle C=${deg(180 - y1 - y2)}$`, ok: false, why: '세 각만 알면 모양은 같아도 크기가 다른 삼각형이 무수히 많음' };
  };

  const C1 = {
    1: [
      () => {
        const a = R(2, 15), b = R(2, 15), c = pick([R(2, 15), Math.abs(a - b) + R(0, 1), a + b + R(-1, 1)]);
        if (c < 1) return C1[1][0]();
        const L = [a, b, c].sort((x, y) => x - y), ok = tri(a, b, c);
        return { q: r`세 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$, $${c}\text{ cm}$ 인 삼각형을 작도할 수 있는지 답하시오. (있으면 "작도할 수 있다", 없으면 "작도할 수 없다")`,
          a: sol([r`가장 긴 변은 $${L[2]}$ 이고, 나머지 두 변의 합은 $${L[0]}+${L[1]}=${L[0] + L[1]}$ 입니다.`, ok ? r`$${L[2]}\lt${L[0] + L[1]}$ 이므로 삼각형이 만들어져요.` : r`$${L[2]}\ge${L[0] + L[1]}$ 이므로 삼각형이 만들어지지 않아요.`], ok ? '작도할 수 있다' : '작도할 수 없다', true) };
      },
      () => {
        const a = R(3, 12), b = R(3, 12);
        const cand = shuffle([...new Set([abs(a - b), abs(a - b) + 1, a + b, a + b - 1, R(1, a + b + 3), R(1, a + b + 3)])].filter(v => v >= 1)).slice(0, 4).sort((x, y) => x - y);
        if (cand.length < 4) return C1[1][1]();
        const good = cand.map((v, i) => tri(a, b, v) ? i : -1).filter(i => i >= 0);
        return { q: r`두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 삼각형에서 나머지 한 변의 길이가 될 수 있는 것을 모두 고르시오. ${cand.map((v, i) => `${NUM[i]} ${v} cm`).join(', ')}. (없으면 "없다")`,
          a: sol([r`나머지 한 변을 $x$ 라 하면 $|${a}-${b}|\lt x\lt ${a}+${b}$, 즉 $${abs(a - b)}\lt x\lt ${a + b}$ 입니다.`, ...cand.map((v, i) => r`${NUM[i]} $${v}$: ${tri(a, b, v) ? '가능' : '불가능'}`)], good.length ? good.map(i => NUM[i]).join(', ') : '없다', true) };
      },
      () => {
        const c = mkCond();
        return { q: r`삼각형 $ABC$ 에서 ${c.text} 가 주어졌을 때, 삼각형이 하나로 결정되는지 답하시오. ("결정된다" / "결정되지 않는다")`,
          a: sol([c.why + '입니다.'], c.ok ? '결정된다' : '결정되지 않는다', true) };
      },
      () => {
        const a = R(2, 14), b = R(2, 14), c = R(2, 14);
        const L = [a, b, c].sort((x, y) => x - y), ok = tri(a, b, c);
        return { q: r`길이가 각각 $${a}, ${b}, ${c}$ (단위: cm) 인 세 막대로 삼각형을 만들 수 있는지 답하시오. ("만들 수 있다" / "만들 수 없다")`,
          a: sol([r`가장 긴 변 $${L[2]}$ 와 나머지 두 변의 합 $${L[0] + L[1]}$ 를 비교해요.`, ok ? r`$${L[2]}\lt${L[0] + L[1]}$ 이므로 만들 수 있어요.` : r`$${L[2]}\ge${L[0] + L[1]}$ 이므로 만들 수 없어요.`], ok ? '만들 수 있다' : '만들 수 없다', true) };
      }
    ],
    2: [
      () => {
        const a = R(2, 14), b = R(2, 14), lo = abs(a - b), hi = a + b, n = hi - lo - 1;
        return { q: r`두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 삼각형에서 나머지 한 변의 길이가 될 수 있는 자연수는 모두 몇 개인지 구하시오.`,
          a: sol([r`나머지 변을 $x$ 라 하면 $${lo}\lt x\lt ${hi}$ 입니다.`, r`자연수 $x=${lo + 1},\,${lo + 2},\,\cdots,\,${hi - 1}$`, r`개수는 $${hi - 1}-${lo + 1}+1=${n}$ (개)`], `${n}\\text{ 개}`) };
      },
      () => {
        const a = R(2, 14), b = R(2, 14), lo = abs(a - b), hi = a + b, t = pick([0, 1]);
        return { q: r`두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 삼각형에서 나머지 한 변의 길이가 될 수 있는 ${t ? '가장 큰' : '가장 작은'} 자연수를 구하시오.`,
          a: sol([r`$${lo}\lt x\lt ${hi}$ 입니다.`, t ? r`$x$ 가 될 수 있는 가장 큰 자연수는 $${hi - 1}$` : r`$x$ 가 될 수 있는 가장 작은 자연수는 $${lo + 1}$`], t ? hi - 1 : lo + 1) };
      },
      () => {
        const a = R(2, 14), b = R(2, 14);
        return { q: r`세 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$, $x\text{ cm}$ 인 삼각형이 만들어질 때, $x$ 의 값의 범위를 구하시오.`,
          a: sol([r`(두 변의 차) $\lt x\lt$ (두 변의 합) 이에요.`, r`$|${a}-${b}|\lt x\lt ${a}+${b}$`], r`${abs(a - b)}\lt x\lt ${a + b}`) };
      },
      () => {
        const p = R(9, 40), m = Math.floor((p - 1) / 2);
        return { q: r`둘레의 길이가 $${p}\text{ cm}$ 인 삼각형에서 가장 긴 변의 길이가 될 수 있는 가장 큰 정수 (cm)를 구하시오.`,
          a: sol([r`가장 긴 변을 $c$ 라 하면 나머지 두 변의 합은 $${p}-c$ 이고 $c\lt ${p}-c$ 이어야 해요.`, r`$2c\lt ${p}$ 에서 $c\lt ${p / 2}$`, r`이를 만족하는 가장 큰 정수는 $${m}$`], m) };
      },
      () => {
        const d = R(2, 9);
        return { q: r`세 변의 길이가 $x,\ x+${d},\ x+${2 * d}$ 인 삼각형이 만들어지도록 하는 가장 작은 자연수 $x$ 를 구하시오.`,
          a: sol([r`가장 긴 변은 $x+${2 * d}$ 이므로 $x+(x+${d})\gt x+${2 * d}$`, r`$x\gt ${d}$ 이므로 가장 작은 자연수는 $${d + 1}$`], d + 1) };
      },
      () => {
        const c = mkCond(), d = mkCond();
        const n = (c.ok ? 1 : 0) + (d.ok ? 1 : 0);
        return { q: r`삼각형 $ABC$ 에 대하여 (가) ${c.text}, (나) ${d.text} 가 각각 주어졌을 때, 삼각형이 하나로 결정되는 것의 개수를 구하시오. (가), (나) 는 서로 다른 삼각형의 조건입니다.`,
          a: sol([r`(가): ${c.why} → ${c.ok ? '결정된다' : '결정되지 않는다'}`, r`(나): ${d.why} → ${d.ok ? '결정된다' : '결정되지 않는다'}`], `${n}\\text{ 개}`) };
      }
    ],
    3: [
      () => {
        const n = pick([4, 4, 5]), pool = shuffle([...Array(14)].map((_, i) => i + 1)).slice(0, n).sort((x, y) => x - y);
        let cnt = 0;
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (pool[i] + pool[j] > pool[k]) cnt++;
        return { q: r`길이가 각각 ${pool.map(v => `$${v}\\text{ cm}$`).join(', ')} 인 ${n}개의 막대가 있다. 이 중 서로 다른 3개를 골라 삼각형을 만들 때, 만들 수 있는 삼각형의 개수를 구하시오.`,
          a: sol([r`작은 수부터 정렬되어 있으므로 세 개 $p\lt q\lt s$ 를 골랐을 때 $p+q\gt s$ 인지만 확인하면 돼요.`, r`가능한 세 쌍의 수를 모두 따져 보면 $${cnt}$ 개입니다.`], `${cnt}\\text{ 개}`) };
      },
      () => {
        const P = R(7, 16);
        let cnt = 0;
        for (let a = 1; a <= P; a++) for (let b = a; b <= P; b++) { const c = P - a - b; if (c >= b && tri(a, b, c)) cnt++; }
        return { q: r`둘레의 길이가 $${P}\text{ cm}$ 이고 세 변의 길이가 모두 자연수인 삼각형은 합동인 것을 같은 것으로 보면 모두 몇 가지인지 구하시오.`,
          a: sol([r`세 변을 $a\le b\le c$ 라 하고 $a+b+c=${P}$, $c\lt a+b$ 인 경우를 모두 찾습니다. (가장 긴 변은 $${P / 2}$ 미만)`, r`가능한 경우를 모두 찾으면 $${cnt}$ 가지입니다.`], `${cnt}\\text{ 가지}`) };
      },
      () => {
        const a = R(3, 12), b = R(3, 12), mx = Math.max(a, b), mn = Math.min(a, b);
        return { q: r`두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 삼각형의 둘레의 길이가 정수일 때, 둘레가 될 수 있는 가장 큰 값과 가장 작은 값의 합을 구하시오. (나머지 변의 길이도 정수)`,
          a: sol([r`나머지 변 $x$: $${abs(a - b)}\lt x\lt ${a + b}$, 정수이므로 $${abs(a - b) + 1}\le x\le ${a + b - 1}$`, r`둘레의 최솟값 $=${a}+${b}+${abs(a - b) + 1}=${a + b + abs(a - b) + 1}$, 최댓값 $=${a}+${b}+${a + b - 1}=${2 * (a + b) - 1}$`, r`합 $=${a + b + abs(a - b) + 1}+${2 * (a + b) - 1}=${a + b + abs(a - b) + 1 + 2 * (a + b) - 1}$`], a + b + abs(a - b) + 1 + 2 * (a + b) - 1) };
      },
      () => {
        const conds = [mkCond(), mkCond(), mkCond(), mkCond()];
        const L = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        const okIdx = conds.map((c, i) => c.ok ? i : -1).filter(i => i >= 0);
        return { q: r`삼각형 $ABC$ 에서 다음 조건 중 삼각형이 하나로 결정되는 것의 개수를 구하시오. ${conds.map((c, i) => `${L[i]}. ${c.text}`).join(' ,  ')}`,
          a: sol(conds.map((c, i) => `${L[i]}: ${c.why} → ${c.ok ? '결정된다' : '결정되지 않는다'}`), `${okIdx.length}\\text{ 개}` + (okIdx.length ? r`\ (${okIdx.map(i => L[i]).join(', ')})` : '')) };
      },
      () => {
        const a = R(2, 8), d = R(1, 4), k = R(2, 3);
        const s = [a, a + d, a + 2 * d + (k - 2)];
        const lo = Math.max(abs(s[0] - s[1]), 0);
        return { q: r`세 변의 길이가 $${s[0]}\text{ cm}$, $${s[1]}\text{ cm}$, $x\text{ cm}$ 인 삼각형이 만들어질 때, $x$ 의 값이 될 수 있는 자연수 중 가장 큰 값과 가장 작은 값의 차를 구하시오.`,
          a: sol([r`$${abs(s[0] - s[1])}\lt x\lt ${s[0] + s[1]}$`, r`가장 큰 자연수 $${s[0] + s[1] - 1}$, 가장 작은 자연수 $${lo + 1}$`, r`차 $=${s[0] + s[1] - 1}-${lo + 1}=${s[0] + s[1] - 1 - lo - 1}$`], s[0] + s[1] - 1 - lo - 1) };
      }
    ]
  };

  /* ── 2. 도형의 합동 ── */
  const SETS = [['D', 'E', 'F'], ['P', 'Q', 'R'], ['K', 'L', 'M'], ['X', 'Y', 'Z'], ['G', 'H', 'I']];
  const corr = () => {
    const S = pick(SETS), perm = shuffle([0, 1, 2]);
    const n1 = ['A', 'B', 'C'], n2 = perm.map(i => S[i]);
    return { n1, n2, name2: n2.join('') };
  };
  const side = (n, i, j) => ov(n[i], n[j]);
  const rndTri = () => {
    for (;;) {
      const a = R(3, 12), b = R(3, 12), c = R(3, 12);
      if (tri(a, b, c)) return [a, b, c]; /* AB, BC, CA */
    }
  };
  const rndAng = () => {
    for (;;) {
      const A = R(30, 100), B = R(30, 100), C = 180 - A - B;
      if (C >= 20) return [A, B, C];
    }
  };

  const C2 = {
    1: [
      () => {
        const m = corr(), i = R(0, 2), j = (i + 1) % 3, t = pick([0, 1]);
        const s1 = side(m.n1, i, j), s2 = side(m.n2, i, j);
        const sA = ov(m.n1[i], m.n1[j]);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 일 때, 변 $${s1}$ 에 대응하는 변을 구하시오.`,
          a: sol([r`합동 기호는 대응하는 꼭짓점의 순서대로 씁니다. $${m.n1.join('')}$ 와 $${m.name2}$ 를 비교하면 ${m.n1[i]}↔${m.n2[i]}, ${m.n1[j]}↔${m.n2[j]}`], s2) };
      },
      () => {
        const m = corr(), i = R(0, 2), t = pick([0, 1]);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 일 때, $\angle ${m.n1[i]}$ 에 대응하는 각을 구하시오.`,
          a: sol([r`꼭짓점을 순서대로 대응시키면 ${m.n1[i]}↔${m.n2[i]} 입니다.`], r`\angle ${m.n2[i]}`) };
      },
      () => {
        const m = corr(), L = rndTri(), i = R(0, 2), j = (i + 1) % 3;
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 이고 $${side(m.n1, i, j)}=${L[i]}\text{ cm}$ 일 때, $${side(m.n2, i, j)}$ 의 길이를 구하시오.`,
          a: sol([r`합동인 도형에서 대응변의 길이는 같아요. $${side(m.n1, i, j)}$ 와 $${side(m.n2, i, j)}$ 가 대응변입니다.`], `${L[i]}\\text{ cm}`) };
      },
      () => {
        const m = corr(), ang = rndAng(), i = R(0, 2);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 이고 $\angle ${m.n1[i]}=${deg(ang[i])}$ 일 때, $\angle ${m.n2[i]}$ 의 크기를 구하시오.`,
          a: sol([r`합동인 도형에서 대응각의 크기는 같아요.`], deg(ang[i])) };
      },
      () => {
        const L = rndTri(), t = pick([0, 1]), S = R(10, 80);
        return { q: r`$\triangle ABC\equiv\triangle DEF$ 이고 ${t ? r`$\triangle ABC$ 의 넓이가 $${S}\text{ cm}^2$` : r`$\triangle ABC$ 의 둘레가 $${L[0] + L[1] + L[2]}\text{ cm}$`} 일 때, $\triangle DEF$ 의 ${t ? '넓이' : '둘레'}를 구하시오.`,
          a: sol([r`합동인 두 도형은 모양과 크기가 같으므로 ${t ? '넓이' : '둘레'}도 같아요.`], t ? `${S}\\text{ cm}^2` : `${L[0] + L[1] + L[2]}\\text{ cm}`) };
      },
      () => {
        const t = pick(['SSS', 'SAS', 'ASA']);
        const txt = {
          SSS: r`$\overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \overline{CA}=\overline{FD}$`,
          SAS: r`$\overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \angle B=\angle E$`,
          ASA: r`$\angle A=\angle D,\ \overline{AB}=\overline{DE},\ \angle B=\angle E$`
        }[t];
        const nm = { SSS: '세 변의 길이가 각각 같음', SAS: '두 변의 길이와 그 끼인각의 크기가 같음', ASA: '한 변의 길이와 그 양 끝각의 크기가 같음' }[t];
        return { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 ${txt} 가 성립한다. 이 두 삼각형이 합동임을 보일 때 사용하는 합동 조건을 영어 약자 (SSS, SAS, ASA) 로 쓰시오.`,
          a: sol([`${nm} → ${t} 합동`], `${t}\\text{ 합동}`) };
      }
    ],
    2: [
      () => {
        const t = pick(['SSS', 'SAS', 'ASA', 'AAS', 'SSA', 'AAA']);
        const ok = ['SSS', 'SAS', 'ASA', 'AAS'].includes(t);
        const txt = {
          SSS: r`$\overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \overline{CA}=\overline{FD}$`,
          SAS: r`$\overline{AB}=\overline{DE},\ \angle B=\angle E,\ \overline{BC}=\overline{EF}$`,
          ASA: r`$\angle B=\angle E,\ \overline{BC}=\overline{EF},\ \angle C=\angle F$`,
          AAS: r`$\angle A=\angle D,\ \angle B=\angle E,\ \overline{BC}=\overline{EF}$`,
          SSA: r`$\overline{AB}=\overline{DE},\ \overline{BC}=\overline{EF},\ \angle A=\angle D$`,
          AAA: r`$\angle A=\angle D,\ \angle B=\angle E,\ \angle C=\angle F$`
        }[t];
        const why = {
          SSS: '세 변이 각각 같으므로 SSS 합동', SAS: '두 변과 그 끼인각이 같으므로 SAS 합동', ASA: '한 변과 그 양 끝각이 같으므로 ASA 합동',
          AAS: '두 각이 같으면 나머지 한 각도 같아져 한 변과 그 양 끝각이 같은 꼴(ASA 합동)', SSA: '같은 각이 두 변의 끼인각이 아니므로 합동이라고 할 수 없음',
          AAA: '세 각만 같으면 크기가 다를 수 있어 합동이라고 할 수 없음'
        }[t];
        return { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 ${txt} 일 때, 두 삼각형이 반드시 합동인지 답하시오. ("합동이다" / "합동이라고 할 수 없다")`,
          a: sol([why + '입니다.'], ok ? '합동이다' : '합동이라고 할 수 없다', true) };
      },
      () => {
        const m = corr(), ang = rndAng(), i = R(0, 2);
        const [x, y] = [0, 1, 2].filter(k => k !== i);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 이고 $\angle ${m.n1[x]}=${deg(ang[x])},\ \angle ${m.n1[y]}=${deg(ang[y])}$ 일 때, $\angle ${m.n2[i]}$ 의 크기를 구하시오.`,
          a: sol([r`$\angle ${m.n2[i]}$ 의 대응각은 $\angle ${m.n1[i]}$ 입니다.`, r`삼각형의 세 내각의 합은 $180^\circ$ 이므로 $\angle ${m.n1[i]}=180^\circ-${ang[x]}^\circ-${ang[y]}^\circ=${ang[i]}^\circ$`], deg(ang[i])) };
      },
      () => {
        const m = corr(), L = rndTri(), i = R(0, 2);
        const P = L[0] + L[1] + L[2];
        const [j, k] = [0, 1, 2].filter(v => v !== i);
        const sd = v => side(m.n1, v, (v + 1) % 3), sd2 = v => side(m.n2, v, (v + 1) % 3);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 이고 $\triangle ${m.name2}$ 의 둘레는 $${P}\text{ cm}$ 이다. $${sd2(j)}=${L[j]}\text{ cm}$, $${sd2(k)}=${L[k]}\text{ cm}$ 일 때, $${sd(i)}$ 의 길이를 구하시오.`,
          a: sol([r`둘레는 합동인 두 삼각형에서 같아요. $${sd(i)}=${sd2(i)}$ 이므로`, r`$${sd2(i)}=${P}-${L[j]}-${L[k]}=${L[i]}$`], `${L[i]}\\text{ cm}`) };
      },
      () => {
        const t = pick([0, 1, 2]);
        const q = [
          { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 $\overline{AB}=\overline{DE}$, $\angle B=\angle E$ 일 때, 두 삼각형이 SAS 합동이 되기 위해 더 필요한 조건을 하나 쓰시오.`, a: r`\overline{BC}=\overline{EF}`, s: r`$\angle B$ 는 $\overline{AB}$ 와 $\overline{BC}$ 의 끼인각이므로 $\overline{BC}=\overline{EF}$ 가 있으면 SAS 합동입니다.` },
          { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 $\overline{AB}=\overline{DE}$, $\angle B=\angle E$ 일 때, 두 삼각형이 ASA 합동이 되기 위해 더 필요한 조건을 하나 쓰시오.`, a: r`\angle A=\angle D`, s: r`$\overline{AB}$ 의 양 끝각은 $\angle A$ 와 $\angle B$ 이므로 $\angle A=\angle D$ 가 있으면 ASA 합동입니다.` },
          { q: r`$\triangle ABC$ 와 $\triangle DEF$ 에서 $\angle A=\angle D$, $\overline{AB}=\overline{DE}$ 일 때, 두 삼각형이 SAS 합동이 되기 위해 더 필요한 조건을 하나 쓰시오.`, a: r`\overline{AC}=\overline{DF}`, s: r`$\angle A$ 는 $\overline{AB}$ 와 $\overline{AC}$ 의 끼인각이므로 $\overline{AC}=\overline{DF}$ 가 있으면 SAS 합동입니다.` }
        ][t];
        return { q: q.q, a: sol([q.s], q.a) };
      },
      () => {
        const L = rndTri(), t = pick([0, 1]);
        const sc = pick([2, 3]);
        const S = [L[0], L[1], L[2]];
        return { q: r`$\triangle ABC$ 에서 $\overline{AB}=${S[0]}\text{ cm},\ \overline{BC}=${S[1]}\text{ cm},\ \overline{CA}=${S[2]}\text{ cm}$ 이고 $\triangle DEF$ 에서 $\overline{DE}=${S[0]}\text{ cm},\ \overline{EF}=${S[1]}\text{ cm},\ \overline{FD}=${S[2]}\text{ cm}$ 이다. 두 삼각형의 둘레의 합을 구하시오.`,
          a: sol([r`세 변이 각각 같으므로 SSS 합동이고 둘레가 같아요.`, r`한 삼각형의 둘레 $=${S[0]}+${S[1]}+${S[2]}=${S[0] + S[1] + S[2]}$`, r`합 $=2\times${S[0] + S[1] + S[2]}=${2 * (S[0] + S[1] + S[2])}$`], `${2 * (S[0] + S[1] + S[2])}\\text{ cm}`) };
      }
    ],
    3: [
      () => {
        const e = eqPair(), u = R(1, 4), v = R(-3, 6), m = R(2, 9);
        return { q: r`$\triangle ABC\equiv\triangle DEF$ 이고 $\overline{AB}=(${lin(e.p, e.q)})\text{ cm}$, $\overline{DE}=(${lin(e.s, e.t)})\text{ cm}$ 이다. $x$ 의 값과 $\overline{AB}$ 의 길이를 구하시오.`,
          a: sol([r`대응변의 길이가 같으므로 $${lin(e.p, e.q)}=${lin(e.s, e.t)}$`, r`$${e.p - e.s}x=${e.t - e.q}$ 에서 $x=${e.x0}$`, r`$\overline{AB}=${e.p}\cdot${e.x0}${e.q >= 0 ? '+' : ''}${e.q}=${e.val}$`], `x=${e.x0},\\ \\overline{AB}=${e.val}\\text{ cm}`) };
      },
      () => {
        const e = eqPair();
        return { q: r`$\triangle ABC\equiv\triangle DEF$ 이고 $\angle B=(${lin(e.p, e.q)})^\circ$, $\angle E=(${lin(e.s, e.t)})^\circ$ 이다. $x$ 의 값과 $\angle B$ 의 크기를 구하시오.`,
          a: sol([r`대응각의 크기가 같으므로 $${lin(e.p, e.q)}=${lin(e.s, e.t)}$`, r`$${e.p - e.s}x=${e.t - e.q}$ 에서 $x=${e.x0}$`, r`$\angle B=${e.p}\cdot${e.x0}${e.q >= 0 ? '+' : ''}${e.q}=${e.val}^\circ$`], `x=${e.x0},\\ \\angle B=${deg(e.val)}`) };
      },
      () => {
        const k = R(2, 12), y = R(30, 80), t = pick([0, 1, 2]);
        const q = [r`$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 하자. $\overline{BC}=${2 * k}\text{ cm}$ 일 때 $\overline{BD}$ 의 길이를 구하시오.`,
          r`$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 하자. $\angle ADB$ 의 크기를 구하시오.`,
          r`$\overline{AB}=\overline{AC}$ 인 이등변삼각형 $ABC$ 에서 $\angle B=${deg(y)}$ 이고 $\angle A$ 의 이등분선이 $\overline{BC}$ 와 만나는 점을 $D$ 라 할 때, $\angle BAD$ 의 크기를 구하시오.`][t];
        const a = [
          sol([r`$\triangle ABD$ 와 $\triangle ACD$ 에서 $\overline{AB}=\overline{AC}$, $\angle BAD=\angle CAD$, $\overline{AD}$ 는 공통이므로 SAS 합동이에요.`, r`따라서 $\overline{BD}=\overline{CD}=\frac12\overline{BC}=${k}$`], `${k}\\text{ cm}`),
          sol([r`$\triangle ABD\equiv\triangle ACD$ (SAS 합동) 이므로 $\angle ADB=\angle ADC$ 이고 두 각의 합이 $180^\circ$ 입니다.`, r`$\angle ADB=180^\circ\div2=90^\circ$`], deg(90)),
          sol([r`이등변삼각형의 밑각이 같으므로 $\angle C=\angle B=${y}^\circ$`, r`$\angle A=180^\circ-2\times${y}^\circ=${180 - 2 * y}^\circ$`, r`$\angle BAD=\frac12\angle A=${(180 - 2 * y) / 2}^\circ$`], deg((180 - 2 * y) / 2))][t];
        return { q, a };
      },
      () => {
        const x = R(15, 60), s = R(4, 12);
        return { q: r`정사각형 $ABCD$ 에서 변 $BC$ 위의 점 $E$, 변 $CD$ 위의 점 $F$ 가 $\overline{BE}=\overline{CF}$ 를 만족한다. 두 선분 $\overline{AE}, \overline{BF}$ 의 교점을 $P$ 라 하고 $\angle BAE=${deg(x)}$ 일 때, $\angle BPE$ 의 크기를 구하시오.`,
          a: sol([r`$\triangle ABE$ 와 $\triangle BCF$ 에서 $\overline{AB}=\overline{BC}$, $\angle ABE=\angle BCF=90^\circ$, $\overline{BE}=\overline{CF}$ 이므로 SAS 합동입니다.`, r`따라서 $\angle CBF=\angle BAE=${x}^\circ$`, r`$\triangle PBE$ 에서 $\angle PBE=${x}^\circ$, $\angle PEB=\angle AEB=90^\circ-${x}^\circ=${90 - x}^\circ$`, r`$\angle BPE=180^\circ-${x}^\circ-${90 - x}^\circ=90^\circ$`], deg(90)) };
      },
      () => {
        const x = R(10, 50);
        return { q: r`정삼각형 $ABC$ 의 변 $BC$ 위의 점 $D$, 변 $CA$ 위의 점 $E$ 가 $\overline{BD}=\overline{CE}$ 를 만족한다. 두 선분 $\overline{AD}, \overline{BE}$ 의 교점을 $P$ 라 하고 $\angle BAD=${deg(x)}$ 일 때, $\angle CBE$ 와 $\angle APE$ 의 크기를 차례로 구하시오.`,
          a: sol([r`$\triangle ABD$ 와 $\triangle BCE$ 에서 $\overline{AB}=\overline{BC}$, $\angle ABD=\angle BCE=60^\circ$, $\overline{BD}=\overline{CE}$ 이므로 SAS 합동입니다.`, r`따라서 $\angle CBE=\angle BAD=${x}^\circ$`, r`$\angle APE$ 는 $\triangle ABP$ 의 외각이므로 $\angle PAB+\angle PBA=\angle CBE+\angle PBA=\angle ABC=60^\circ$`], r`${deg(x)},\ ${deg(60)}`) };
      },
      () => {
        const L = rndTri(), m = corr();
        const P = L[0] + L[1] + L[2], d = R(1, 5);
        const t = pick([0, 1]);
        return { q: r`$\triangle ABC\equiv\triangle ${m.name2}$ 이고 $\triangle ABC$ 의 세 변의 길이의 비가 $\overline{AB}:\overline{BC}:\overline{CA}=${L[0]}:${L[1]}:${L[2]}$ 이며 둘레의 길이는 $${P * d}\text{ cm}$ 이다. $${side(m.n2, 0, 1)}$ 의 길이를 구하시오.`,
          a: sol([r`합동이므로 $${side(m.n2, 0, 1)}$ 는 $\overline{AB}$ 와 같아요.`, r`$\overline{AB}=${P * d}\times\frac{${L[0]}}{${P}}=${L[0] * d}$`], `${L[0] * d}\\text{ cm}`) };
      }
    ]
  };

  /* ═════════════════ 평면도형 ═════════════════ */

  const N360 = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45];
  const dgs = n => n * (n - 3) / 2;

  /* ── 0. 다각형 ── */
  const kname = n => ({ 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형', 7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형' }[n] || `${n}각형`);

  const D0 = {
    1: [
      () => {
        const n = R(3, 16);
        return { q: r`${kname(n)}의 내각의 크기의 합을 구하시오.`,
          a: sol([r`$n$ 각형은 한 꼭짓점에서 대각선을 그으면 $(n-2)$ 개의 삼각형으로 나뉘어요.`, r`$180^\circ\times(${n}-2)=180^\circ\times${n - 2}=${180 * (n - 2)}^\circ$`], deg(180 * (n - 2))) };
      },
      () => {
        const n = R(4, 16);
        return { q: r`${kname(n)}에서 한 꼭짓점에서 그을 수 있는 대각선의 개수와, 그 대각선으로 나누어지는 삼각형의 개수를 차례로 구하시오.`,
          a: sol([r`한 꼭짓점에서 그을 수 있는 대각선은 자기 자신과 이웃한 두 점을 뺀 $n-3=${n - 3}$ 개`, r`삼각형은 $n-2=${n - 2}$ 개`], r`${n - 3}\text{ 개},\ ${n - 2}\text{ 개}`) };
      },
      () => {
        const n = R(4, 20);
        return { q: r`${kname(n)}의 대각선의 총 개수를 구하시오.`,
          a: sol([r`대각선의 총 개수 $=\dfrac{n(n-3)}{2}$ 이에요.`, r`$\dfrac{${n}\times${n - 3}}{2}=${dgs(n)}$`], `${dgs(n)}\\text{ 개}`) };
      },
      () => {
        const n = R(3, 15), t = pick([0, 1]);
        return { q: r`${kname(n)}의 ${t ? '외각의 크기의 합' : '한 꼭짓점에서의 (내각 + 외각)의 크기'}을 구하시오.`,
          a: t ? sol([r`다각형의 외각의 크기의 합은 변의 수와 관계없이 항상 $360^\circ$ 입니다.`], deg(360)) : sol([r`한 꼭짓점에서 내각과 외각은 합쳐서 직선(평각)을 이루므로 $180^\circ$ 입니다.`], deg(180)) };
      },
      () => {
        const n = pick(N360), t = pick([0, 1]);
        return { q: r`정${kname(n)}의 한 ${t ? '외각' : '내각'}의 크기를 구하시오.`,
          a: t ? sol([r`정다각형의 외각은 모두 같고 합이 $360^\circ$ 이므로 $360^\circ\div${n}=${360 / n}^\circ$`], deg(360 / n))
            : sol([r`정다각형의 한 외각은 $360^\circ\div${n}=${360 / n}^\circ$ 이고, 내각 $=180^\circ-$ 외각`, r`$180^\circ-${360 / n}^\circ=${180 - 360 / n}^\circ$`], deg(180 - 360 / n)) };
      }
    ],
    2: [
      () => {
        const n = R(5, 20), S = 180 * (n - 2);
        return { q: r`내각의 크기의 합이 $${S}^\circ$ 인 다각형은 몇 각형인지 구하시오.`,
          a: sol([r`$180^\circ\times(n-2)=${S}^\circ$ 에서 $n-2=${S / 180}$`, r`$n=${n}$`], kname(n), true) };
      },
      () => {
        const n = R(5, 18), d = dgs(n);
        return { q: r`대각선의 총 개수가 $${d}$ 개인 다각형은 몇 각형인지 구하시오.`,
          a: sol([r`$\dfrac{n(n-3)}{2}=${d}$ 에서 $n(n-3)=${2 * d}$`, r`$${n}\times${n - 3}=${2 * d}$ 이므로 $n=${n}$`], kname(n), true) };
      },
      () => {
        const n = pick(N360.filter(v => v >= 5));
        return { q: r`한 외각의 크기가 $${360 / n}^\circ$ 인 정다각형은 정몇각형인지 구하시오.`,
          a: sol([r`외각의 합이 $360^\circ$ 이므로 변의 수 $=360^\circ\div${360 / n}^\circ=${n}$`], `정${kname(n)}`, true) };
      },
      () => {
        const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24]);
        const inn = 180 - 360 / n;
        return { q: r`한 내각의 크기가 $${inn}^\circ$ 인 정다각형은 정몇각형인지 구하시오.`,
          a: sol([r`한 외각 $=180^\circ-${inn}^\circ=${360 / n}^\circ$`, r`변의 수 $=360^\circ\div${360 / n}^\circ=${n}$`], `정${kname(n)}`, true) };
      },
      () => {
        const n = R(4, 8), ang = [];
        let s = 180 * (n - 2), rest = s;
        for (let i = 0; i < n - 1; i++) { const a = R(70, Math.min(170, 130)); ang.push(a); rest -= a; }
        if (rest < 20 || rest > 170) return D0[2][4]();
        return { q: r`${kname(n)}의 ${n - 1}개의 내각의 크기가 ${ang.map(a => `$${a}^\\circ$`).join(', ')} 일 때, 나머지 한 내각의 크기를 구하시오.`,
          a: sol([r`${kname(n)}의 내각의 합은 $180^\circ\times${n - 2}=${s}^\circ$ 입니다.`, r`나머지 한 각 $=${s}^\circ-(${ang.join('+')})^\circ=${rest}^\circ$`], deg(rest)) };
      },
      () => {
        const ext = [], n = R(3, 6);
        let rest = 360;
        for (let i = 0; i < n - 1; i++) { const a = R(30, 80); ext.push(a); rest -= a; }
        if (rest < 20 || rest > 170) return D0[2][5]();
        return { q: r`${kname(n)}의 외각 중 ${n - 1}개의 크기가 ${ext.map(a => `$${a}^\\circ$`).join(', ')} 일 때, 나머지 한 외각의 크기를 구하시오.`,
          a: sol([r`외각의 합은 $360^\circ$ 입니다.`, r`나머지 한 외각 $=360^\circ-(${ext.join('+')})^\circ=${rest}^\circ$`], deg(rest)) };
      }
    ],
    3: [
      () => {
        const n = pick(N360.filter(v => v >= 5)), inn = 180 - 360 / n, g = gcd(inn, 360 / n), A = inn / g, B = 360 / n / g;
        return { q: r`어떤 정다각형의 한 내각과 한 외각의 크기의 비가 $${A}:${B}$ 이다. 이 정다각형은 정몇각형인지 구하시오.`,
          a: sol([r`한 내각과 한 외각의 합은 $180^\circ$ 이므로 한 외각 $=180^\circ\times\frac{${B}}{${A}+${B}}=${360 / n}^\circ$`, r`변의 수 $=360^\circ\div${360 / n}^\circ=${n}$`], `정${kname(n)}`, true) };
      },
      () => {
        const k = R(2, 8), n = 2 * (k + 1);
        return { q: r`정다각형의 한 내각의 크기가 한 외각의 크기의 $${k}$ 배일 때, 이 정다각형의 변의 수를 구하시오.`,
          a: sol([r`한 외각을 $x$ 라 하면 한 내각은 $${k}x$ 이고 $x+${k}x=180^\circ$ 이므로 $x=${180 / (k + 1)}^\circ$`, r`변의 수 $=360^\circ\div${180 / (k + 1)}^\circ=${n}$`], n) };
      },
      () => {
        const n = R(5, 14), m = R(5, 14);
        return { q: r`${kname(n)}과 ${kname(m)}의 대각선의 개수를 각각 구하여 그 합을 구하시오.`,
          a: sol([r`${kname(n)}: $\dfrac{${n}\times${n - 3}}{2}=${dgs(n)}$`, r`${kname(m)}: $\dfrac{${m}\times${m - 3}}{2}=${dgs(m)}$`, r`합 $=${dgs(n)}+${dgs(m)}=${dgs(n) + dgs(m)}$`], `${dgs(n) + dgs(m)}\\text{ 개}`) };
      },
      () => {
        const k = R(4, 15), n = k + 3;
        return { q: r`한 꼭짓점에서 그을 수 있는 대각선의 개수가 $${k}$ 개인 다각형의 내각의 크기의 합을 구하시오.`,
          a: sol([r`한 꼭짓점에서 그을 수 있는 대각선은 $n-3=${k}$ 이므로 $n=${n}$`, r`내각의 합 $=180^\circ\times(${n}-2)=${180 * (n - 2)}^\circ$`], deg(180 * (n - 2))) };
      },
      () => {
        const n = R(6, 16), d = dgs(n);
        return { q: r`대각선의 총 개수가 $${d}$ 개인 다각형의 내각의 크기의 합을 구하시오.`,
          a: sol([r`$\dfrac{n(n-3)}{2}=${d}$ 에서 $n(n-3)=${2 * d}$ 이므로 $n=${n}$`, r`내각의 합 $=180^\circ\times${n - 2}=${180 * (n - 2)}^\circ$`], deg(180 * (n - 2))) };
      },
      () => {
        for (;;) {
          const n = R(4, 6), c = [], x0 = R(15, 40);
          for (let i = 0; i < n; i++) c.push(R(1, 3));
          const S = 180 * (n - 2), base = c.reduce((s, v) => s + v * x0, 0), diff = S - base;
          const ds = c.map(() => 0); ds[n - 1] = diff;
          const angs = c.map((v, i) => v * x0 + ds[i]);
          if (angs.some(a => a <= 10 || a >= 175) || abs(diff) > 60) continue;
          const sumc = c.reduce((s, v) => s + v, 0);
          const expr = c.map((v, i) => `(${v === 1 ? '' : v}x${ds[i] === 0 ? '' : ds[i] > 0 ? '+' + ds[i] : ds[i]})`).join('+');
          return { q: r`${kname(n)}의 내각의 크기가 차례로 ${c.map((v, i) => `$(${v === 1 ? '' : v}x${ds[i] === 0 ? '' : ds[i] > 0 ? '+' + ds[i] : ds[i]})^\\circ$`).join(', ')} 일 때, $x$ 의 값을 구하시오.`,
            a: sol([r`${kname(n)}의 내각의 합은 $180^\circ\times${n - 2}=${S}^\circ$ 입니다.`, r`$${expr}=${S}$ 에서 $${sumc}x${diff === 0 ? '' : diff > 0 ? '+' + diff : diff}=${S}$`, r`$${sumc}x=${base}$ 이므로 $x=${x0}$`], x0) };
        }
      }
    ]
  };

  /* ── 1. 원과 부채꼴 ── */
  const XS = [20, 30, 36, 40, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270];
  const XN = [30, 45, 60, 90, 120, 180, 270];

  const D1 = {
    1: [
      () => {
        const rr = R(2, 15), t = pick([0, 1]);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 원의 ${t ? '넓이' : '둘레의 길이'}를 구하시오.`,
          a: t ? sol([r`원의 넓이 $S=\pi r^2$`, r`$\pi\times${rr}^2=${rr * rr}\pi$`], `${rr * rr}\\pi\\text{ cm}^2`)
            : sol([r`원의 둘레 $l=2\pi r$`, r`$2\pi\times${rr}=${2 * rr}\pi$`], `${2 * rr}\\pi\\text{ cm}`) };
      },
      () => {
        const d = 2 * R(2, 12);
        return { q: r`지름의 길이가 $${d}\text{ cm}$ 인 원의 둘레와 넓이를 차례로 구하시오.`,
          a: sol([r`반지름 $=${d}\div2=${d / 2}$`, r`둘레 $=2\pi\times${d / 2}=${d}\pi$, 넓이 $=\pi\times${d / 2}^2=${d * d / 4}\pi$`], r`${d}\pi\text{ cm},\ ${d * d / 4}\pi\text{ cm}^2`) };
      },
      () => {
        const rr = R(3, 12), x = pick(XN);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 이고 중심각의 크기가 $${deg(x)}$ 인 부채꼴의 호의 길이를 구하시오.`,
          a: sol([r`호의 길이 $l=2\pi r\times\frac{x}{360}$`, r`$2\pi\times${rr}\times\frac{${x}}{360}=${PI(rr * x, 180)}$`], `${PI(rr * x, 180)}\\text{ cm}`) };
      },
      () => {
        const rr = R(3, 12), x = pick(XN);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 이고 중심각의 크기가 $${deg(x)}$ 인 부채꼴의 넓이를 구하시오.`,
          a: sol([r`부채꼴의 넓이 $S=\pi r^2\times\frac{x}{360}$`, r`$\pi\times${rr}^2\times\frac{${x}}{360}=${PI(rr * rr * x, 360)}$`], `${PI(rr * rr * x, 360)}\\text{ cm}^2`) };
      },
      () => {
        const rr = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), x = pick([90, 180, 60, 120]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원에서 중심각이 $${deg(x)}$ 인 호를 $\overset{\frown}{AB}$ 라 할 때, 원의 둘레의 길이에 대한 호의 길이의 비율(분수)과 호의 길이를 구하시오.`,
          a: sol([r`호의 길이는 중심각에 비례하므로 비율은 $\frac{${x}}{360}=\frac{${x / gcd(x, 360)}}{${360 / gcd(x, 360)}}$`, r`호의 길이 $=2\pi\times${rr}\times\frac{${x}}{360}=${PI(rr * x, 180)}$`], r`\frac{${x / gcd(x, 360)}}{${360 / gcd(x, 360)}},\ ${PI(rr * x, 180)}\text{ cm}`) };
      }
    ],
    2: [
      () => {
        const rr = R(3, 12), x = pick(XS.filter(v => v !== 360));
        const l = PI(rr * x, 180);
        return { q: r`반지름이 $${rr}\text{ cm}$ 이고 호의 길이가 $${l}\text{ cm}$ 인 부채꼴의 중심각의 크기를 구하시오.`,
          a: sol([r`$2\pi\times${rr}\times\frac{x}{360}=${l}$`, r`$x=${x}$`], deg(x)) };
      },
      () => {
        const rr = R(3, 14), l = R(2, 14), S = F(rr * l, 2);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 이고 호의 길이가 $${PI(l)}\text{ cm}$ 인 부채꼴의 넓이를 구하시오.`,
          a: sol([r`부채꼴의 넓이 $S=\frac12 rl$`, r`$\frac12\times${rr}\times${PI(l)}=${PI(S.n, S.d)}$`], `${PI(S.n, S.d)}\\text{ cm}^2`) };
      },
      () => {
        const rr = R(3, 12), x = pick(XN), y = pick([30, 60, 90, 120, 45, 135]);
        const l1 = rr * x, l2 = rr * y;
        return { q: r`같은 원에서 중심각이 $${deg(x)}$ 인 부채꼴의 호의 길이가 $${PI(l1, 180)}\text{ cm}$ 일 때, 중심각이 $${deg(y)}$ 인 부채꼴의 호의 길이를 구하시오.`,
          a: sol([r`같은 원에서 호의 길이는 중심각의 크기에 정비례해요.`, r`$${PI(l1, 180)}\times\frac{${y}}{${x}}=${PI(l2, 180)}$`], `${PI(l2, 180)}\\text{ cm}`) };
      },
      () => {
        const rr = R(3, 12), x = pick(XN);
        const l = F(rr * x, 180), per = F(2 * rr, 1);
        const tot = T([[l, '\\pi'], [per, '']]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 이고 중심각이 $${deg(x)}$ 인 부채꼴의 둘레의 길이를 구하시오.`,
          a: sol([r`부채꼴의 둘레 $=$ (호의 길이) $+$ (반지름) $\times2$`, r`호의 길이 $=${PI(rr * x, 180)}$, 반지름 $2$ 개 $=${2 * rr}$`, r`둘레 $=${tot}$`], `${tot}\\text{ cm}`) };
      },
      () => {
        const rr = R(3, 12), x = pick(XN);
        const S = rr * rr * x;
        return { q: r`넓이가 $${PI(S, 360)}\text{ cm}^2$ 이고 중심각이 $${deg(x)}$ 인 부채꼴의 반지름의 길이를 구하시오.`,
          a: sol([r`$\pi r^2\times\frac{${x}}{360}=${PI(S, 360)}$ 에서 $r^2=${rr * rr}$`, r`$r=${rr}$ ($r\gt0$)`], `${rr}\\text{ cm}`) };
      },
      () => {
        const rr = R(3, 12), S = R(2, 15), l = F(2 * S, rr);
        const x = F(360 * S * 2, 2 * rr * rr);
        return { q: r`반지름이 $${rr}\text{ cm}$ 이고 넓이가 $${PI(rr * S, 2)}\text{ cm}^2$ 인 부채꼴의 호의 길이를 구하시오.`,
          a: sol([r`$S=\frac12 rl$ 에서 $l=\frac{2S}{r}$`, r`$l=\frac{2\times${PI(rr * S, 2)}}{${rr}}=${PI(S)}$`], `${PI(S)}\\text{ cm}`) };
      }
    ],
    3: [
      () => {
        const rr = R(2, 12);
        const t = pick([0, 1]);
        if (t) {
          const c = F(rr * rr, 4);
          return { q: r`반지름이 $${rr}\text{ cm}$ 인 원에서 중심각이 $90^\circ$ 인 부채꼴 $OAB$ 에서, 현 $AB$ 와 호 $AB$ 로 둘러싸인 활꼴의 넓이를 구하시오.`,
            a: sol([r`활꼴 $=$ 부채꼴 $-$ 삼각형 $OAB$`, r`부채꼴: $\pi\times${rr}^2\times\frac14=${PI(rr * rr, 4)}$, 직각이등변삼각형 $OAB$: $\frac12\times${rr}\times${rr}=${F(rr * rr, 2).d === 1 ? F(rr * rr, 2).n : ftex(F(rr * rr, 2))}$`, r`활꼴 $=${T([[F(rr * rr, 4), '\\pi'], [F(-rr * rr, 2), '']])}$`], `${T([[F(rr * rr, 4), '\\pi'], [F(-rr * rr, 2), '']])}\\text{ cm}^2`) };
        }
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원에서 중심각이 $60^\circ$ 인 부채꼴 $OAB$ 에서, 현 $AB$ 와 호 $AB$ 로 둘러싸인 활꼴의 넓이를 구하시오.`,
          a: sol([r`$\triangle OAB$ 는 $\overline{OA}=\overline{OB}$ 이고 중심각이 $60^\circ$ 이므로 정삼각형이고 넓이는 $\frac{\sqrt3}{4}\times${rr}^2$`, r`부채꼴 $=\pi\times${rr}^2\times\frac16=${PI(rr * rr, 6)}$`, r`활꼴 $=${T([[F(rr * rr, 6), '\\pi'], [F(-rr * rr, 4), '\\sqrt3']])}$`], `${T([[F(rr * rr, 6), '\\pi'], [F(-rr * rr, 4), '\\sqrt3']])}\\text{ cm}^2`) };
      },
      () => {
        const rr = R(2, 8), d = R(1, 5), x = pick([30, 45, 60, 90, 120]);
        const big = rr + d, S = (big * big - rr * rr) * x;
        return { q: r`중심이 같고 반지름이 각각 $${rr}\text{ cm}$, $${big}\text{ cm}$ 인 두 원에서 중심각이 $${deg(x)}$ 인 두 부채꼴 사이의 부분(색칠한 띠 모양)의 넓이를 구하시오.`,
          a: sol([r`띠의 넓이 $=$ (큰 부채꼴) $-$ (작은 부채꼴)`, r`$\pi\times${big}^2\times\frac{${x}}{360}-\pi\times${rr}^2\times\frac{${x}}{360}=\pi(${big * big}-${rr * rr})\times\frac{${x}}{360}$`, r`$=${PI(S, 360)}$`], `${PI(S, 360)}\\text{ cm}^2`) };
      },
      () => {
        const rr = R(2, 8), d = R(1, 5), x = pick([30, 45, 60, 90, 120]);
        const big = rr + d, per = F((big + rr) * x, 180), edge = 2 * d;
        const s = T([[per, '\\pi'], [F(edge, 1), '']]);
        return { q: r`중심이 같고 반지름이 각각 $${rr}\text{ cm}$, $${big}\text{ cm}$ 인 두 원에서 중심각이 $${deg(x)}$ 인 두 부채꼴 사이의 부분(색칠한 띠 모양)의 둘레의 길이를 구하시오.`,
          a: sol([r`둘레는 바깥 호, 안쪽 호, 그리고 두 개의 직선 부분($${big}-${rr}=${d}$)으로 이루어져요.`, r`바깥 호 $=${PI(big * x, 180)}$, 안쪽 호 $=${PI(rr * x, 180)}$, 직선 $=${d}\times2=${edge}$`, r`합 $=${s}$`], `${s}\\text{ cm}`) };
      },
      () => {
        const rr = R(3, 10), x = pick([36, 45, 60, 72, 90, 120, 150, 180]);
        const S = F(rr * rr * x, 360), l = F(rr * x, 180);
        return { q: r`부채꼴의 반지름이 $${rr}\text{ cm}$, 호의 길이가 $${PI(rr * x, 180)}\text{ cm}$ 일 때 부채꼴의 중심각의 크기와 넓이를 차례로 구하시오.`,
          a: sol([r`$2\pi\times${rr}\times\frac{x}{360}=${PI(rr * x, 180)}$ 이므로 $x=${x}$`, r`넓이 $=\frac12 rl=\frac12\times${rr}\times${PI(rr * x, 180)}=${PI(rr * rr * x, 360)}$`], r`${deg(x)},\ ${PI(rr * rr * x, 360)}\text{ cm}^2`) };
      },
      () => {
        const rr = R(2, 9), k = pick([2, 3, 4]), x = pick(XN.filter(v => v <= 120));
        return { q: r`같은 원에서 중심각의 크기가 $${deg(x)}$ 인 부채꼴의 넓이가 $${PI(rr * rr * x, 360)}\text{ cm}^2$ 이다. 이 원에서 중심각이 $${deg(x * k)}$ 인 부채꼴의 넓이를 구하시오.`,
          a: sol([r`같은 원에서 부채꼴의 넓이는 중심각의 크기에 정비례해요. 중심각이 $${k}$ 배이므로 넓이도 $${k}$ 배입니다.`, r`$${PI(rr * rr * x, 360)}\times${k}=${PI(rr * rr * x * k, 360)}$`], `${PI(rr * rr * x * k, 360)}\\text{ cm}^2`) };
      },
      () => {
        const rr = R(2, 9), k = pick([2, 3]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원과 반지름이 $${k * rr}\text{ cm}$ 인 원이 있다. 큰 원의 넓이는 작은 원의 넓이의 몇 배인지 구하시오.`,
          a: sol([r`작은 원 $=${rr * rr}\pi$, 큰 원 $=${k * k * rr * rr}\pi$`, r`$\frac{${k * k * rr * rr}\pi}{${rr * rr}\pi}=${k * k}$`], `${k * k}\\text{ 배}`) };
      }
    ]
  };

  /* ── 2. 평면도형의 둘레와 넓이 활용 ── */
  const D2 = {
    1: [
      () => {
        const a = R(3, 15), h = R(2, 12), t = pick([0, 1, 2, 3]);
        const b = R(2, 12), c = R(3, 14);
        const q = [
          [r`밑변이 $${a}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 삼각형의 넓이를 구하시오.`, r`$\frac12\times${a}\times${h}=${F(a * h, 2).d === 1 ? F(a * h, 2).n : ftex(F(a * h, 2))}$`, `${F(a * h, 2).d === 1 ? F(a * h, 2).n : ftex(F(a * h, 2))}\\text{ cm}^2`],
          [r`윗변이 $${a}\text{ cm}$, 아랫변이 $${b}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 사다리꼴의 넓이를 구하시오.`, r`$\frac12\times(${a}+${b})\times${h}=${ftex(F((a + b) * h, 2))}$`, `${ftex(F((a + b) * h, 2))}\\text{ cm}^2`],
          [r`밑변이 $${a}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 평행사변형의 넓이를 구하시오.`, r`$${a}\times${h}=${a * h}$`, `${a * h}\\text{ cm}^2`],
          [r`두 대각선의 길이가 $${a}\text{ cm}$, $${c}\text{ cm}$ 인 마름모의 넓이를 구하시오.`, r`$\frac12\times${a}\times${c}=${ftex(F(a * c, 2))}$`, `${ftex(F(a * c, 2))}\\text{ cm}^2`]
        ][t];
        return { q: q[0], a: sol([q[1]], q[2]) };
      },
      () => {
        const rr = R(2, 12), t = pick([0, 1]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 반원의 ${t ? '넓이' : '둘레의 길이'}를 구하시오.`,
          a: t ? sol([r`반원의 넓이 $=\frac12\pi r^2=\frac12\times\pi\times${rr}^2=${PI(rr * rr, 2)}$`], `${PI(rr * rr, 2)}\\text{ cm}^2`)
            : sol([r`반원의 둘레 $=$ (원의 둘레의 절반) $+$ (지름)`, r`$\pi\times${rr}+${2 * rr}=${PI(rr)}+${2 * rr}$`], `${T([[F(rr), '\\pi'], [F(2 * rr), '']])}\\text{ cm}`) };
      },
      () => {
        const a = R(4, 16), b = R(3, 12);
        return { q: r`가로가 $${a}\text{ cm}$, 세로가 $${b}\text{ cm}$ 인 직사각형의 둘레와 넓이를 차례로 구하시오.`,
          a: sol([r`둘레 $=2\times(${a}+${b})=${2 * (a + b)}$`, r`넓이 $=${a}\times${b}=${a * b}$`], r`${2 * (a + b)}\text{ cm},\ ${a * b}\text{ cm}^2`) };
      },
      () => {
        const rr = R(2, 10);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 사분원(중심각이 $90^\circ$ 인 부채꼴)의 넓이를 구하시오.`,
          a: sol([r`사분원은 원의 $\frac14$ 입니다.`, r`$\frac14\times\pi\times${rr}^2=${PI(rr * rr, 4)}$`], `${PI(rr * rr, 4)}\\text{ cm}^2`) };
      }
    ],
    2: [
      () => {
        const a = R(2, 14);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정사각형 $ABCD$ 에서 꼭짓점 $A$ 를 중심으로 하고 반지름이 $${a}\text{ cm}$ 인 사분원을 그렸다. 정사각형에서 사분원을 뺀 부분(색칠한 부분)의 넓이를 구하시오.`,
          a: sol([r`정사각형의 넓이 $=${a}^2=${a * a}$`, r`사분원의 넓이 $=\frac14\pi\times${a}^2=${PI(a * a, 4)}$`, r`색칠한 부분 $=${a * a}-${PI(a * a, 4)}$`], `${T([[F(a * a), ''], [F(-a * a, 4), '\\pi']])}\\text{ cm}^2`) };
      },
      () => {
        const a = R(4, 20), rr = R(2, 6);
        return { q: r`가로가 $${a}\text{ cm}$, 세로가 $${2 * rr}\text{ cm}$ 인 직사각형의 가로 양 끝(세로 변)에 지름이 $${2 * rr}\text{ cm}$ 인 반원을 붙여 만든 트랙 모양의 둘레의 길이를 구하시오.`,
          a: sol([r`둘레는 직사각형의 가로 변 $2$ 개와 반원 $2$ 개(= 원 1개의 둘레)로 이루어져요.`, r`$2\times${a}+2\pi\times${rr}=${2 * a}+${PI(2 * rr)}$`], `${T([[F(2 * rr), '\\pi'], [F(2 * a), '']])}\\text{ cm}`) };
      },
      () => {
        const a = R(4, 20), rr = R(2, 6);
        return { q: r`가로가 $${a}\text{ cm}$, 세로가 $${2 * rr}\text{ cm}$ 인 직사각형의 가로 양 끝(세로 변)에 지름이 $${2 * rr}\text{ cm}$ 인 반원을 붙여 만든 트랙 모양의 넓이를 구하시오.`,
          a: sol([r`직사각형의 넓이 $=${a}\times${2 * rr}=${2 * a * rr}$`, r`두 반원을 합치면 반지름 $${rr}$ 인 원이므로 $\pi\times${rr}^2=${PI(rr * rr)}$`, r`합 $=${2 * a * rr}+${PI(rr * rr)}$`], `${T([[F(rr * rr), '\\pi'], [F(2 * a * rr), '']])}\\text{ cm}^2`) };
      },
      () => {
        const r1 = R(1, 6), r2 = R(1, 6), D = r1 + r2;
        return { q: r`지름이 $${2 * D}\text{ cm}$ 인 큰 원 안에 지름이 각각 $${2 * r1}\text{ cm}$, $${2 * r2}\text{ cm}$ 인 두 원이 안쪽으로 서로 접하고 큰 원의 지름 위에 놓여 있다. 큰 원에서 두 작은 원을 뺀 부분의 넓이를 구하시오.`,
          a: sol([r`큰 원의 반지름 $=${D}$ 이므로 넓이 $=${PI(D * D)}$`, r`작은 원의 넓이 $=${PI(r1 * r1)}$, $${PI(r2 * r2)}$`, r`$\pi(${D * D}-${r1 * r1}-${r2 * r2})=${PI(D * D - r1 * r1 - r2 * r2)}$`], `${PI(D * D - r1 * r1 - r2 * r2)}\\text{ cm}^2`) };
      },
      () => {
        const n = R(2, 4), rr = R(1, 6);
        const s = T([[F(2 * rr), '\\pi'], [F(4 * rr * (n - 1)), '']]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원 모양의 통 ${n}개를 한 줄로 나란히 세워 끈으로 한 바퀴 둘러 묶었다. 끈의 최소 길이를 구하시오. (매듭의 길이는 생각하지 않는다)`,
          a: sol([r`곧은 부분은 $2$ 줄이고 한 줄의 길이는 $(${n}-1)\times${2 * rr}=${2 * rr * (n - 1)}$ 입니다. 합 $=${4 * rr * (n - 1)}$`, r`휘어진 부분을 모으면 반지름 $${rr}$ 인 원의 둘레 $2\pi\times${rr}=${PI(2 * rr)}$`, r`끈의 길이 $=${s}$`], `${s}\\text{ cm}`) };
      }
    ],
    3: [
      () => {
        const rr = R(2, 12);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원에 내접하는 정사각형이 있다. 원에서 정사각형을 뺀 부분의 넓이를 구하시오. (정사각형의 대각선은 원의 지름)`,
          a: sol([r`정사각형의 대각선 $=${2 * rr}$ 이고 넓이 $=\frac12\times${2 * rr}\times${2 * rr}=${2 * rr * rr}$ (마름모 공식)`, r`원의 넓이 $=${PI(rr * rr)}$`, r`$${PI(rr * rr)}-${2 * rr * rr}$`], `${T([[F(rr * rr), '\\pi'], [F(-2 * rr * rr), '']])}\\text{ cm}^2`) };
      },
      () => {
        const a = 2 * R(1, 8);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름이 $${a / 2}\text{ cm}$ 인 사분원 $4$ 개를 정사각형 안에 그렸다. 정사각형에서 사분원들을 뺀 부분의 넓이를 구하시오. (사분원끼리는 겹치지 않는다)`,
          a: sol([r`사분원 $4$ 개를 합치면 반지름 $${a / 2}$ 인 원 하나와 같아요: $\pi\times${a / 2}^2=${PI(a * a, 4)}$`, r`정사각형의 넓이 $=${a * a}$`, r`$${a * a}-${PI(a * a, 4)}$`], `${T([[F(a * a), ''], [F(-a * a, 4), '\\pi']])}\\text{ cm}^2`) };
      },
      () => {
        const a = R(2, 14);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정사각형 $ABCD$ 에서 꼭짓점 $A$ 를 중심으로 반지름 $${a}\text{ cm}$ 인 사분원과, 꼭짓점 $C$ 를 중심으로 반지름 $${a}\text{ cm}$ 인 사분원을 그렸을 때 두 사분원이 겹치는 부분(렌즈 모양)의 넓이를 구하시오.`,
          a: sol([r`두 사분원의 넓이의 합 $=2\times\frac14\pi\times${a}^2=${PI(a * a, 2)}$`, r`두 사분원은 정사각형 전체를 덮고 겹치는 부분이 두 번 계산되므로 (겹친 부분) $=$ (두 사분원의 합) $-$ (정사각형)`, r`$${PI(a * a, 2)}-${a * a}$`], `${T([[F(a * a, 2), '\\pi'], [F(-a * a), '']])}\\text{ cm}^2`) };
      },
      () => {
        const tri = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
        const [p, q, h] = tri;
        return { q: r`$\angle C=90^\circ$ 인 직각삼각형 $ABC$ 에서 $\overline{AC}=${p}\text{ cm}$, $\overline{BC}=${q}\text{ cm}$, $\overline{AB}=${h}\text{ cm}$ 이다. 세 변을 각각 지름으로 하는 반원을 그리는데 $\overline{AC}, \overline{BC}$ 를 지름으로 하는 반원은 삼각형 바깥쪽에, $\overline{AB}$ 를 지름으로 하는 반원은 삼각형 쪽(꼭짓점 $C$ 를 지나도록)에 그렸다. 두 작은 반원에서 큰 반원 밖에 있는 부분(두 개의 달 모양)의 넓이의 합을 구하시오.`,
          a: sol([r`(두 달 모양) $=$ (작은 반원 둘) $+$ (삼각형) $-$ (큰 반원)`, r`작은 반원 둘 $=\frac12\pi(${p / 2})^2+\frac12\pi(${q / 2})^2=${PI(p * p + q * q, 8)}$, 큰 반원 $=\frac12\pi(${h / 2})^2=${PI(h * h, 8)}$`, r`$${p * p}+${q * q}=${h * h}$ 이므로 두 반원의 합과 큰 반원의 넓이가 같아져 삼각형의 넓이만 남아요.`, r`$\frac12\times${p}\times${q}=${p * q / 2}$`], `${p * q / 2}\\text{ cm}^2`) };
      },
      () => {
        const rr = R(1, 6), n = 3;
        const s = T([[F(2 * rr), '\\pi'], [F(6 * rr), '']]);
        return { q: r`반지름이 $${rr}\text{ cm}$ 인 원 모양의 통 세 개를 서로 접하게 삼각형 모양으로 놓고 끈으로 한 바퀴 둘러 묶었다. 끈의 최소 길이를 구하시오. (매듭의 길이는 생각하지 않는다)`,
          a: sol([r`세 원의 중심을 이으면 한 변이 $${2 * rr}$ 인 정삼각형이에요. 곧은 부분은 $3$ 개로 각각 $${2 * rr}$, 합 $${6 * rr}$`, r`휘어진 부분의 중심각의 합은 $360^\circ$ 이므로 원 한 개의 둘레 $2\pi\times${rr}=${PI(2 * rr)}$`, r`끈의 길이 $=${s}$`], `${s}\\text{ cm}`) };
      },
      () => {
        const a = 2 * R(2, 10);
        return { q: r`한 변의 길이가 $${a}\text{ cm}$ 인 정사각형 안에 지름이 $${a}\text{ cm}$ 인 원이 꼭 맞게 들어 있다. 정사각형에서 원을 뺀 부분의 넓이와 원의 둘레를 차례로 구하시오.`,
          a: sol([r`원의 반지름 $=${a / 2}$`, r`정사각형 $-$ 원 $=${a * a}-${PI(a * a, 4)}$`, r`원의 둘레 $=${PI(a)}$`], r`${T([[F(a * a), ''], [F(-a * a, 4), '\\pi']])}\text{ cm}^2,\ ${PI(a)}\text{ cm}`) };
      }
    ]
  };

  Object.assign(window.GEN, {
    congruence: [C0, C1, C2],
    plane: [D0, D1, D2]
  });
})();

  

/* 중1 문제 생성기 ⑤ 입체도형 · 통계 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const PI = (n, d = 1) => {
    const f = F(n, d);
    if (f.n === 0) return '0';
    const sign = f.n < 0 ? '-' : '';
    const a = abs(f.n);
    const c = a === 1 ? '' : a;
    return f.d === 1 ? `${sign}${c}\\pi` : `${sign}\\frac{${c}\\pi}{${f.d}}`;
  };
  const NUMK = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십', 11: '십일', 12: '십이', 13: '십삼', 14: '십사' };
  const dec = x => { let s = x.toFixed(2); s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; };
  const isNice = (num, den) => (num * 100) % den === 0; // num/den 이 소수 둘째 자리까지 딱 떨어지는가
  const txt = s => `\\text{ ${s}}`;
  const tbl = (head, rows) =>
    `<table style="border-collapse:collapse;margin:8px 0;text-align:center">` +
    `<tr>${head.map(h => `<th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">${h}</th>`).join('')}</tr>` +
    rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:4px 12px">${c}</td>`).join('')}</tr>`).join('') +
    `</table>`;
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25], [4, 3, 5], [8, 6, 10], [12, 9, 15]];

  /* ═════════════════ 1. 입체도형 ═════════════════ */

  /* 다면체 정보 */
  const POLY = {
    prism: n => ({ nm: `${NUMK[n]}각기둥`, f: n + 2, e: 3 * n, v: 2 * n, ff: `면의 수는 밑면 2개와 옆면 ${n}개를 합해 $${n}+2=${n + 2}$`, ef: `모서리의 수는 $3\\times${n}=${3 * n}$ (밑면 ${n}개씩 두 개, 옆 모서리 ${n}개)`, vf: `꼭짓점의 수는 $2\\times${n}=${2 * n}$` }),
    pyramid: n => ({ nm: `${NUMK[n]}각뿔`, f: n + 1, e: 2 * n, v: n + 1, ff: `면의 수는 밑면 1개와 옆면 ${n}개를 합해 $${n}+1=${n + 1}$`, ef: `모서리의 수는 $2\\times${n}=${2 * n}$ (밑면 ${n}개, 옆 모서리 ${n}개)`, vf: `꼭짓점의 수는 밑면 ${n}개와 꼭대기 1개를 합해 $${n}+1=${n + 1}$` }),
    frustum: n => ({ nm: `${NUMK[n]}각뿔대`, f: n + 2, e: 3 * n, v: 2 * n, ff: `면의 수는 밑면 2개와 옆면 ${n}개를 합해 $${n}+2=${n + 2}$`, ef: `모서리의 수는 $3\\times${n}=${3 * n}$`, vf: `꼭짓점의 수는 $2\\times${n}=${2 * n}$` }),
  };
  const KIND = ['prism', 'pyramid', 'frustum'];
  const QN = { f: '면', e: '모서리', v: '꼭짓점' };
  const FOR = { f: 'ff', e: 'ef', v: 'vf' };
  const PL = [
    { name: '정사면체', f: 4, e: 6, v: 4, shape: '정삼각형', k: 3 },
    { name: '정육면체', f: 6, e: 12, v: 8, shape: '정사각형', k: 3 },
    { name: '정팔면체', f: 8, e: 12, v: 6, shape: '정삼각형', k: 4 },
    { name: '정십이면체', f: 12, e: 30, v: 20, shape: '정오각형', k: 3 },
    { name: '정이십면체', f: 20, e: 30, v: 12, shape: '정삼각형', k: 5 },
  ];

  const S0 = {
    1: [
      () => {
        const t = pick(KIND), n = R(3, 9), p = POLY[t](n), q = pick(['f', 'e', 'v']);
        return { q: r`${p.nm}의 ${QN[q]}의 개수를 구하시오.`, a: sol([p[FOR[q]]], `${p[q]}${txt('개')}`) };
      },
      () => {
        const t = pick(['prism', 'pyramid']), n = R(3, 10), p = POLY[t](n);
        return { q: r`${p.f}면체인 ${t === 'prism' ? '각기둥' : '각뿔'}의 이름을 말하시오.`,
          a: sol([t === 'prism' ? `각기둥의 면의 수는 $n+2$ 이므로 $n+2=${p.f}$, $n=${n}$` : `각뿔의 면의 수는 $n+1$ 이므로 $n+1=${p.f}$, $n=${n}$`], p.nm, true) };
      },
      () => {
        const t = pick(KIND), n = R(3, 9), q = pick(['옆면', '밑면']);
        const side = { prism: '직사각형', pyramid: '삼각형', frustum: '사다리꼴' }[t];
        const nm = POLY[t](n).nm;
        return q === '옆면'
          ? { q: r`${nm}의 옆면의 모양은 어떤 도형입니까? (옆면은 몇 개입니까?)`, a: sol([`${nm}의 옆면은 ${side}이고 ${n}개입니다.`], `${side}, ${n}개`, true) }
          : { q: r`${nm}의 밑면은 몇 개이고 그 모양은 무엇입니까?`, a: sol([`${t === 'pyramid' ? '각뿔은 밑면이 1개' : '밑면이 2개'}이고 모양은 ${NUMK[n]}각형입니다.`], `${t === 'pyramid' ? 1 : 2}개, ${NUMK[n]}각형`, true) };
      },
      () => {
        const p = pick(PL), q = pick(['f', 'e', 'v']);
        return { q: r`${p.name}의 ${QN[q]}의 개수를 구하시오.`, a: sol([`${p.name}은 면이 ${p.f}개, 모서리가 ${p.e}개, 꼭짓점이 ${p.v}개입니다.`], `${p[q]}${txt('개')}`) };
      },
    ],
    2: [
      () => {
        const t = pick(KIND), n = R(3, 9), p = POLY[t](n), q1 = pick(['f', 'e', 'v']);
        const q2 = pick(['f', 'e', 'v'].filter(x => x !== q1));
        return { q: r`${QN[q1]}의 개수가 ${p[q1]}개인 ${t === 'prism' ? '각기둥' : t === 'pyramid' ? '각뿔' : '각뿔대'}의 ${QN[q2]}의 개수를 구하시오.`,
          a: sol([`${t === 'prism' ? '각기둥' : t === 'pyramid' ? '각뿔' : '각뿔대'}을 $n$ 각형 기준으로 놓고 ${QN[q1]}의 수 ${p[q1]}를 이용해 $n=${n}$ 임을 구합니다.`, `${p.nm}이므로 ${p[FOR[q2]]}`], `${p[q2]}${txt('개')}`) };
      },
      () => {
        const p = pick(PL), q = pick([['f', 'e'], ['e', 'v'], ['f', 'v'], ['v', 'f']]);
        const a = q[0], b = q[1];
        return { q: r`${QN[a]}의 개수가 ${p[a]}개인 정다면체의 ${QN[b]}의 개수를 구하시오. (정다면체의 ${QN[a]}의 수가 ${p[a]}개일 때)`,
          a: sol([`${QN[a]}이 ${p[a]}개인 정다면체는 ${p.name}입니다.`, `${p.name}의 ${QN[b]}은 ${p[b]}개`], `${p[b]}${txt('개')}`) };
      },
      () => {
        const p = pick(PL);
        return { q: r`모든 면이 ${p.shape}이고 한 꼭짓점에 모인 면이 ${p.k}개인 정다면체의 이름과 모서리의 개수를 구하시오.`,
          a: sol([`정다면체 중 면의 모양이 ${p.shape}이고 한 꼭짓점에 면이 ${p.k}개 모이는 것은 ${p.name}입니다.`, `모서리는 ${p.e}개`], `${p.name}, ${p.e}개`, true) };
      },
      () => {
        const t = pick(KIND), n = R(3, 9), p = POLY[t](n);
        return { q: r`어떤 다면체의 면의 개수가 ${p.f}개, 꼭짓점의 개수가 ${p.v}개일 때, 모서리의 개수를 구하시오. (오일러의 공식: 꼭짓점 $-$ 모서리 $+$ 면 $=2$)`,
          a: sol([`$${p.v}-e+${p.f}=2$ 이므로 $e=${p.v}+${p.f}-2$`], `${p.e}${txt('개')}`) };
      },
    ],
    3: [
      () => {
        const t = pick(KIND), n = R(3, 12), p = POLY[t](n), tot = p.f + p.e + p.v;
        const kk = t === 'prism' ? '각기둥' : t === 'pyramid' ? '각뿔' : '각뿔대';
        const co = t === 'pyramid' ? 4 : 6;
        return { q: r`${kk} 중에서 면의 개수, 모서리의 개수, 꼭짓점의 개수의 합이 ${tot}인 것은 몇 각${t === 'prism' ? '기둥' : t === 'pyramid' ? '뿔' : '뿔대'}입니까?`,
          a: sol([`$n$ 각${t === 'prism' ? '기둥' : t === 'pyramid' ? '뿔' : '뿔대'}의 (면+모서리+꼭짓점) 은 $${co}n+2$ 입니다.`, `$${co}n+2=${tot}$ 이므로 $n=${n}$`], p.nm, true) };
      },
      () => {
        if (Math.random() < 0.5) {
          const n = R(3, 8), m = n + 1, p = POLY.prism(n), s = POLY.pyramid(m);
          return { q: r`${p.nm}의 면의 개수와 어떤 각뿔의 꼭짓점의 개수가 같다고 한다. 이 각뿔의 모서리의 개수와 ${p.nm}의 모서리의 개수의 합을 구하시오.`,
            a: sol([`${p.nm}의 면의 개수는 ${p.f}, 각뿔의 꼭짓점의 개수는 $m+1$ 이므로 $m+1=${p.f}$, $m=${m}$`, `각뿔(${s.nm})의 모서리 ${s.e}개, ${p.nm}의 모서리 ${p.e}개`, `$${s.e}+${p.e}=${s.e + p.e}$`], `${s.e + p.e}${txt('개')}`) };
        }
        const n = R(3, 6), m = 2 * n - 1, p = POLY.prism(n), s = POLY.pyramid(m);
        return { q: r`${p.nm}의 꼭짓점의 개수와 어떤 각뿔의 꼭짓점의 개수가 같다고 한다. 이 각뿔의 모서리의 개수와 ${p.nm}의 모서리의 개수의 차를 구하시오.`,
          a: sol([`${p.nm}의 꼭짓점은 ${p.v}개, 각뿔의 꼭짓점은 $m+1$ 개이므로 $m+1=${p.v}$, $m=${m}$`, `각뿔(${s.nm})의 모서리 ${s.e}개, ${p.nm}의 모서리 ${p.e}개`, `$${s.e}-${p.e}=${s.e - p.e}$`], `${s.e - p.e}${txt('개')}`) };
      },
      () => {
        const t = pick(KIND), n = R(3, 12), p = POLY[t](n);
        return { q: r`어떤 다면체의 면의 개수와 꼭짓점의 개수의 합이 ${p.f + p.v}일 때 모서리의 개수를 구하시오. (이 다면체는 오일러의 공식이 성립한다.)`,
          a: sol([`오일러의 공식 $v-e+f=2$ 에서 $e=f+v-2$`, `$e=${p.f + p.v}-2=${p.e}$`], `${p.e}${txt('개')}`) };
      },
      () => {
        const [A, B] = shuffle(PL).slice(0, 2), t = pick(['f', 'e', 'v']);
        return { q: r`${A.name}의 ${QN[t]}의 개수와 ${B.name}의 ${QN[t]}의 개수의 합을 구하시오.`,
          a: sol([`${A.name}: ${A[t]}개, ${B.name}: ${B[t]}개`, `$${A[t]}+${B[t]}=${A[t] + B[t]}$`], `${A[t] + B[t]}${txt('개')}`) };
      },
      () => {
        const k = pick([6, 12, 20, 30]);
        const hit = PL.filter(p => p.e === k || p.v === k || p.f === k);
        if (!hit.length) return null;
        const key = k === 6 ? 'v' : k === 12 ? (pick(['e', 'v'])) : k === 20 ? 'v' : 'e';
        const m = PL.filter(p => p[key] === k);
        if (!m.length) return null;
        const sum = m.reduce((s, p) => s + p.f, 0);
        return { q: r`${QN[key]}의 개수가 ${k}개인 정다면체의 면의 개수를 모두 더하면 얼마입니까?`,
          a: sol([`${QN[key]}이 ${k}개인 정다면체: ${m.map(p => p.name).join(', ')}`, `면의 개수: ${m.map(p => p.f).join(' + ')}`], `${sum}`) };
      },
    ],
  };

  /* ── 1. 회전체 ── */
  const S1 = {
    1: [
      () => {
        const q = pick([
          ['직사각형을 한 변을 축으로 하여 1회전', '원기둥'],
          ['직각삼각형을 직각을 낀 한 변을 축으로 하여 1회전', '원뿔'],
          ['반원을 지름을 축으로 하여 1회전', '구'],
          ['직각사다리꼴을 수직인 변을 축으로 하여 1회전', '원뿔대'],
          ['원을 지름을 축으로 하여 1회전', '구'],
        ]);
        return { q: r`${q[0]}할 때 생기는 입체도형의 이름을 쓰시오.`, a: sol([`${q[0]}하면 ${q[1]}이 만들어집니다.`], q[1], true) };
      },
      () => {
        const q = pick([['원기둥', '직사각형'], ['원뿔', '이등변삼각형'], ['구', '원'], ['원뿔대', '사다리꼴']]);
        return { q: r`${q[0]}을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 쓰시오.`, a: sol([`${q[0]}을 회전축을 포함하는 평면으로 자르면 ${q[1]}${q[1] === '원' ? '이' : '이'} 생깁니다. (회전축에 대하여 선대칭)`], q[1], true) };
      },
      () => {
        const rr = R(2, 12), h = R(3, 15), k = pick(['축포함', '축수직']);
        return k === '축수직'
          ? { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 원기둥을 회전축에 수직인 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`, a: sol([`회전축에 수직인 단면은 밑면과 합동인 원`, `$\\pi\\times${rr}^2=${PI(rr * rr)}$`], `${PI(rr * rr)}${txt('cm')}^2`) }
          : { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 원기둥을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`, a: sol([`단면은 가로 $2r=${2 * rr}$, 세로 $h=${h}$ 인 직사각형`, `$${2 * rr}\\times${h}=${2 * rr * h}$`], `${2 * rr * h}${txt('cm')}^2`) };
      },
      () => {
        const rr = R(2, 15);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구를 어떤 평면으로 잘라도 가장 넓은 단면의 넓이를 구하시오.`, a: sol([`구의 중심을 지나는 평면으로 자를 때 단면이 가장 크고, 반지름이 $${rr}$ 인 원입니다.`, `$\\pi\\times${rr}^2=${PI(rr * rr)}$`], `${PI(rr * rr)}${txt('cm')}^2`) };
      },
    ],
    2: [
      () => {
        const a = R(2, 10), b = R(3, 14);
        return { q: r`밑변의 길이가 $${2 * a}\text{ cm}$, 높이가 $${b}\text{ cm}$ 인 이등변삼각형의 높이를 축으로 하여 1회전시킬 때 생기는 입체도형을 회전축을 포함하는 평면으로 자른 단면의 넓이를 구하시오.`,
          a: sol([`이등변삼각형의 높이를 축으로 회전하면 원뿔이 되고, 회전축을 포함한 단면은 처음의 이등변삼각형과 합동입니다.`, `$\\frac12\\times${2 * a}\\times${b}=${a * b}$`], `${a * b}${txt('cm')}^2`) };
      },
      () => {
        const a = R(2, 12), b = R(2, 12);
        if (a === b) return null;
        return { q: r`가로 $${a}\text{ cm}$, 세로 $${b}\text{ cm}$ 인 직사각형을 가로를 축으로 1회전시킬 때, 회전체를 회전축에 수직인 평면으로 자른 단면 중 가장 큰 것의 둘레를 구하시오.`,
          a: sol([`가로를 축으로 회전하면 밑면의 반지름이 $${b}$, 높이가 $${a}$ 인 원기둥`, `회전축에 수직인 단면은 반지름이 $${b}$ 인 원이므로 둘레는 $2\\pi\\times${b}=${PI(2 * b)}$`], `${PI(2 * b)}${txt('cm')}`) };
      },
      () => {
        const t = pick([[5, 3], [10, 6], [13, 5], [15, 9], [17, 8], [25, 7], [25, 15]]);
        const rr = t[0], d = t[1], s = Math.sqrt(rr * rr - d * d);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구를 중심으로부터 $${d}\text{ cm}$ 떨어진 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,
          a: sol([`단면인 원의 반지름은 피타고라스 정리에 의해 $\\sqrt{${rr}^2-${d}^2}=\\sqrt{${rr * rr - d * d}}=${s}$`, `$\\pi\\times${s}^2=${PI(s * s)}$`], `${PI(s * s)}${txt('cm')}^2`) };
      },
      () => {
        const a = R(2, 8), b = R(a + 1, 14), h = R(2, 10);
        return { q: r`윗변의 길이가 $${a}\text{ cm}$, 아랫변의 길이가 $${b}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 직각사다리꼴을 높이를 이루는 변(수직인 변)을 축으로 1회전시킨 입체도형을 회전축을 포함하는 평면으로 자른 단면의 넓이를 구하시오.`,
          a: sol([`회전체는 원뿔대이고, 단면은 윗변 $${2 * a}$, 아랫변 $${2 * b}$, 높이 $${h}$ 인 사다리꼴`, `$\\frac12\\times(${2 * a}+${2 * b})\\times${h}=${(a + b) * h}$`], `${(a + b) * h}${txt('cm')}^2`) };
      },
    ],
    3: [
      () => {
        const a = R(2, 9), b = R(2, 9);
        if (a === b) return null;
        const v1 = a * a * b, v2 = b * b * a; // x 1/3 pi
        return { q: r`직각을 낀 두 변의 길이가 $${a}\text{ cm}$, $${b}\text{ cm}$ 인 직각삼각형을 각각의 변을 축으로 하여 1회전시킬 때 생기는 두 회전체의 부피의 차를 구하시오.`,
          a: sol([`길이 $${a}$ 인 변을 축으로 하면 반지름 $${b}$, 높이 $${a}$ 인 원뿔: $\\frac13\\pi\\times${b}^2\\times${a}=${PI(v2, 3)}$`, `길이 $${b}$ 인 변을 축으로 하면 반지름 $${a}$, 높이 $${b}$ 인 원뿔: $\\frac13\\pi\\times${a}^2\\times${b}=${PI(v1, 3)}$`, `차: $${PI(abs(v1 - v2), 3)}$`], `${PI(abs(v1 - v2), 3)}${txt('cm')}^3`) };
      },
      () => {
        const a = R(2, 9), b = R(2, 9);
        if (a === b) return null;
        return { q: r`가로 $${a}\text{ cm}$, 세로 $${b}\text{ cm}$ 인 직사각형을 가로를 축으로 1회전시킬 때 생기는 회전체와 세로를 축으로 1회전시킬 때 생기는 회전체 중 부피가 더 큰 것은 어느 것이며, 두 부피의 차는 얼마입니까?`,
          a: sol([`가로를 축으로: 반지름 $${b}$, 높이 $${a}$ → $\\pi\\times${b}^2\\times${a}=${PI(b * b * a)}$`, `세로를 축으로: 반지름 $${a}$, 높이 $${b}$ → $\\pi\\times${a}^2\\times${b}=${PI(a * a * b)}$`, `차: $${PI(abs(a * a * b - b * b * a))}$`], `${b * b * a > a * a * b ? '가로를 축으로 한 것' : '세로를 축으로 한 것'}, ${PI(abs(a * a * b - b * b * a))}${txt('cm')}^3`, true) };
      },
      () => {
        const t = pick([[5, 3], [10, 6], [13, 5], [15, 9], [17, 8], [25, 7], [25, 15], [26, 10]]);
        const rr = t[0], d = t[1], s = Math.sqrt(rr * rr - d * d);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구를 중심에서 $${d}\text{ cm}$ 떨어진 평면으로 자를 때 생기는 단면의 둘레의 길이를 구하시오.`,
          a: sol([`단면인 원의 반지름: $\\sqrt{${rr}^2-${d}^2}=${s}$`, `둘레: $2\\pi\\times${s}=${PI(2 * s)}$`], `${PI(2 * s)}${txt('cm')}`) };
      },
      () => {
        const rr = R(2, 12);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 반원을 지름을 축으로 하여 1회전시킬 때 생기는 회전체의 부피와, 회전축에 수직으로 자른 가장 큰 단면의 넓이의 합을 구하시오.`,
          a: sol([`회전체는 반지름 $${rr}$ 인 구: $\\frac43\\pi\\times${rr}^3=${PI(4 * rr ** 3, 3)}$`, `가장 큰 단면은 반지름 $${rr}$ 인 원: $\\pi\\times${rr}^2=${PI(rr * rr)}$`, `합: ${PI(4 * rr ** 3, 3)}$+$${PI(rr * rr)}`], `${PI(4 * rr ** 3 + 3 * rr * rr, 3)}`) };
      },
    ],
  };

  /* ── 2. 입체도형의 겉넓이와 부피 ── */
  const S2 = {
    1: [
      () => { const S = R(4, 40), h = R(2, 15); return { q: r`밑넓이가 $${S}\text{ cm}^2$, 높이가 $${h}\text{ cm}$ 인 기둥의 부피를 구하시오.`, a: sol([`기둥의 부피 $V=$ (밑넓이) $\\times$ (높이)`, `$${S}\\times${h}=${S * h}$`], `${S * h}${txt('cm')}^3`) }; },
      () => {
        const a = R(2, 12), b = R(2, 12), c = R(2, 12);
        return pick([0, 1]) ? { q: r`가로 $${a}\text{ cm}$, 세로 $${b}\text{ cm}$, 높이 $${c}\text{ cm}$ 인 직육면체의 부피를 구하시오.`, a: sol([`$${a}\\times${b}\\times${c}=${a * b * c}$`], `${a * b * c}${txt('cm')}^3`) }
          : { q: r`가로 $${a}\text{ cm}$, 세로 $${b}\text{ cm}$, 높이 $${c}\text{ cm}$ 인 직육면체의 겉넓이를 구하시오.`, a: sol([`겉넓이 $=2(ab+bc+ca)$`, `$2(${a * b}+${b * c}+${c * a})=${2 * (a * b + b * c + c * a)}$`], `${2 * (a * b + b * c + c * a)}${txt('cm')}^2`) };
      },
      () => { const rr = R(1, 10), h = R(2, 12); return { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 원기둥의 부피를 구하시오.`, a: sol([`$V=\\pi r^2h=\\pi\\times${rr}^2\\times${h}=${PI(rr * rr * h)}$`], `${PI(rr * rr * h)}${txt('cm')}^3`) }; },
      () => {
        const rr = R(1, 12);
        return pick([0, 1]) ? { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구의 부피를 구하시오.`, a: sol([`$V=\\frac43\\pi r^3=\\frac43\\pi\\times${rr}^3$`], `${PI(4 * rr ** 3, 3)}${txt('cm')}^3`) }
          : { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구의 겉넓이를 구하시오.`, a: sol([`$S=4\\pi r^2=4\\pi\\times${rr}^2$`], `${PI(4 * rr * rr)}${txt('cm')}^2`) };
      },
      () => {
        const rr = R(1, 9), h = 3 * R(1, 6);
        return pick([0, 1]) ? { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 원뿔의 부피를 구하시오.`, a: sol([`$V=\\frac13\\pi r^2h=\\frac13\\pi\\times${rr}^2\\times${h}$`], `${PI(rr * rr * h, 3)}${txt('cm')}^3`) }
          : (() => { const a = R(2, 9); return { q: r`밑면이 한 변의 길이가 $${a}\text{ cm}$ 인 정사각형이고 높이가 $${h}\text{ cm}$ 인 사각뿔의 부피를 구하시오.`, a: sol([`$V=\\frac13Sh=\\frac13\\times${a * a}\\times${h}$`], `${a * a * h / 3}${txt('cm')}^3`) }; })();
      },
      () => { const a = R(2, 14); return { q: r`한 모서리의 길이가 $${a}\text{ cm}$ 인 정육면체의 겉넓이를 구하시오.`, a: sol([`정육면체의 면은 정사각형 6개: $6\\times${a}^2$`], `${6 * a * a}${txt('cm')}^2`) }; },
    ],
    2: [
      () => { const rr = R(1, 10), h = R(2, 14); return { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 높이가 $${h}\text{ cm}$ 인 원기둥의 겉넓이를 구하시오.`, a: sol([`밑넓이 $2\\times\\pi\\times${rr}^2=${PI(2 * rr * rr)}$`, `옆넓이 $2\\pi\\times${rr}\\times${h}=${PI(2 * rr * h)}$`, `겉넓이 $=${PI(2 * rr * rr + 2 * rr * h)}$`], `${PI(2 * rr * rr + 2 * rr * h)}${txt('cm')}^2`) }; },
      () => {
        const rr = R(2, 10), l = R(rr + 1, rr + 9);
        return { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 모선의 길이가 $${l}\text{ cm}$ 인 원뿔의 겉넓이를 구하시오.`, a: sol([`밑넓이 $\\pi\\times${rr}^2=${PI(rr * rr)}$`, `옆넓이 $\\pi r l=\\pi\\times${rr}\\times${l}=${PI(rr * l)}$`, `겉넓이 $=${PI(rr * rr + rr * l)}$`], `${PI(rr * rr + rr * l)}${txt('cm')}^2`) };
      },
      () => {
        const a = 2 * R(1, 6), b = R(2, 9), h = R(2, 12);
        return { q: r`밑면이 밑변 $${a}\text{ cm}$, 높이 $${b}\text{ cm}$ 인 삼각형이고 높이가 $${h}\text{ cm}$ 인 삼각기둥의 부피를 구하시오.`, a: sol([`밑넓이 $\\frac12\\times${a}\\times${b}=${a * b / 2}$`, `부피 $=${a * b / 2}\\times${h}=${a * b * h / 2}$`], `${a * b * h / 2}${txt('cm')}^3`) };
      },
      () => {
        const d = 2 * R(1, 9);
        return { q: r`지름의 길이가 $${d}\text{ cm}$ 인 구의 부피를 구하시오.`, a: sol([`반지름 $=${d}\\div2=${d / 2}$`, `$V=\\frac43\\pi\\times${d / 2}^3=${PI(4 * (d / 2) ** 3, 3)}$`], `${PI(4 * (d / 2) ** 3, 3)}${txt('cm')}^3`) };
      },
      () => {
        const t = pick(TRI), rr = t[0], l = t[2];
        if (!(l > rr)) return null;
        const h = Math.sqrt(l * l - rr * rr);
        if (!Number.isInteger(h)) return null;
        return { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 모선의 길이가 $${l}\text{ cm}$ 인 원뿔의 부피를 구하시오.`, a: sol([`높이 $h=\\sqrt{${l}^2-${rr}^2}=${h}$`, `$V=\\frac13\\pi\\times${rr}^2\\times${h}=${PI(rr * rr * h, 3)}$`], `${PI(rr * rr * h, 3)}${txt('cm')}^3`) };
      },
      () => {
        const rr = R(1, 9);
        return pick([0, 1]) ? { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 반구의 겉넓이를 구하시오.`, a: sol([`곡면 부분 $\\frac12\\times4\\pi\\times${rr}^2=${PI(2 * rr * rr)}$`, `밑면(단면) $\\pi\\times${rr}^2=${PI(rr * rr)}$`], `${PI(3 * rr * rr)}${txt('cm')}^2`) }
          : { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 반구의 부피를 구하시오.`, a: sol([`구의 부피의 절반: $\\frac12\\times\\frac43\\pi\\times${rr}^3$`], `${PI(2 * rr ** 3, 3)}${txt('cm')}^3`) };
      },
      () => { const a = R(2, 9); return { q: r`부피가 $${a ** 3}\text{ cm}^3$ 인 정육면체의 겉넓이를 구하시오.`, a: sol([`한 모서리의 길이를 $x$ 라 하면 $x^3=${a ** 3}$, $x=${a}$`, `겉넓이 $6\\times${a}^2=${6 * a * a}$`], `${6 * a * a}${txt('cm')}^2`) }; },
    ],
    3: [
      () => {
        const x = [[3, 5], [6, 10], [9, 15], [12, 20], [4, 5], [8, 10], [12, 15], [16, 20], [15, 25], [18, 30]], t = pick(x), rr = t[0], l = t[1];
        const th = 360 * rr / l;
        return { q: r`밑면의 반지름이 $${rr}\text{ cm}$, 모선의 길이가 $${l}\text{ cm}$ 인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기를 구하시오.`, a: sol([`부채꼴의 호의 길이 $=$ 밑면 둘레 $2\\pi\\times${rr}$`, `중심각 $x$ 는 $2\\pi\\times${l}\\times\\frac{x}{360}=2\\pi\\times${rr}$ 에서 $x=360\\times\\frac{${rr}}{${l}}=${th}$`], `${th}^\\circ`) };
      },
      () => {
        let rr, l;
        do { rr = R(2, 12); l = R(rr + 1, 20); } while (!Number.isInteger(360 * rr / l));
        const th = 360 * rr / l;
        return { q: r`모선의 길이가 $${l}\text{ cm}$ 이고 옆면의 전개도가 중심각이 $${th}^\circ$ 인 부채꼴인 원뿔의 겉넓이를 구하시오.`, a: sol([`밑면의 반지름: $2\\pi r=2\\pi\\times${l}\\times\\frac{${th}}{360}$ 에서 $r=${rr}$`, `겉넓이 $=\\pi r^2+\\pi rl=${PI(rr * rr)}+${PI(rr * l)}$`], `${PI(rr * rr + rr * l)}${txt('cm')}^2`) };
      },
      () => {
        const k = pick([2, 3]), r1 = R(1, 4), h1 = R(1, 6);
        const R2 = k * r1, h2 = k * h1, v = (R2 * R2 * h2 - r1 * r1 * h1);
        return { q: r`큰 원뿔의 밑면의 반지름이 $${R2}\text{ cm}$, 높이가 $${h2}\text{ cm}$ 이다. 이 원뿔을 밑면에 평행한 평면으로 잘라 위쪽에 밑면의 반지름이 $${r1}\text{ cm}$, 높이가 $${h1}\text{ cm}$ 인 작은 원뿔을 떼어 내었을 때 남은 원뿔대의 부피를 구하시오.`,
          a: sol([`큰 원뿔: $\\frac13\\pi\\times${R2}^2\\times${h2}=${PI(R2 * R2 * h2, 3)}$`, `작은 원뿔: $\\frac13\\pi\\times${r1}^2\\times${h1}=${PI(r1 * r1 * h1, 3)}$`, `원뿔대 $=$ (큰 원뿔) $-$ (작은 원뿔) $=${PI(v, 3)}$`], `${PI(v, 3)}${txt('cm')}^3`) };
      },
      () => {
        const rr = R(1, 9);
        return { q: r`반지름의 길이가 $${rr}\text{ cm}$ 인 구가 원기둥 안에 꼭 맞게 들어 있다. (구는 원기둥의 밑면과 옆면에 모두 접한다.) 원기둥의 부피에서 구의 부피를 뺀 값을 구하시오.`,
          a: sol([`원기둥의 밑면 반지름 $${rr}$, 높이 $${2 * rr}$ 이므로 $V_1=\\pi\\times${rr}^2\\times${2 * rr}=${PI(2 * rr ** 3)}$`, `구의 부피 $V_2=${PI(4 * rr ** 3, 3)}$`, `차: $${PI(2 * rr ** 3 - 4 * rr ** 3 / 3 === 0 ? 0 : 2 * 3 * rr ** 3 - 4 * rr ** 3, 3)}$`], `${PI(2 * rr ** 3, 3)}${txt('cm')}^3`) };
      },
      () => {
        const p = pick([[3, 3], [3, 6], [6, 6], [6, 12], [9, 9], [9, 18], [12, 12], [12, 24], [12, 16]]), rr = p[0], RR = p[1];
        const up = 4 * rr ** 3 / (3 * RR * RR), h0 = 2 * rr + R(1, 5), h1 = h0 + up;
        return { q: r`밑면의 반지름이 $${RR}\text{ cm}$ 인 원기둥 모양의 그릇에 물이 $${h0}\text{ cm}$ 높이로 들어 있다. 이 그릇에 반지름이 $${rr}\text{ cm}$ 인 쇠구슬을 완전히 잠기도록 넣을 때, 물의 높이는 몇 cm 가 됩니까?`,
          a: sol([`구슬의 부피 $=\\frac43\\pi\\times${rr}^3=${PI(4 * rr ** 3, 3)}$ 만큼 물의 부피가 늘어납니다.`, `올라간 높이 $x$: $\\pi\\times${RR}^2\\times x=${PI(4 * rr ** 3, 3)}$ 에서 $x=${up}$`, `$${h0}+${up}=${h1}$`], `${h1}${txt('cm')}`) };
      },
      () => {
        const t = pick(TRI.filter(q => q[2] > q[0] && q[1] > 0)), rr = t[0], l = t[2];
        return { q: r`밑면의 반지름이 $${rr}\text{ cm}$ 인 반구 위에 모선의 길이가 $${l}\text{ cm}$ 인 원뿔을 붙인 입체도형(원뿔의 밑면과 반구의 평평한 면이 일치)의 겉넓이를 구하시오.`,
          a: sol([`겉넓이는 원뿔의 옆넓이와 반구의 곡면 넓이의 합`, `원뿔의 옆넓이 $\\pi\\times${rr}\\times${l}=${PI(rr * l)}$`, `반구의 곡면 $\\frac12\\times4\\pi\\times${rr}^2=${PI(2 * rr * rr)}$`], `${PI(rr * l + 2 * rr * rr)}${txt('cm')}^2`) };
      },
    ],
  };

  /* ═════════════════ 2. 통계 ═════════════════ */

  /* 줄기와 잎 자료 만들기 */
  const CTX = [['학생들의 수학 수행평가 점수', '점'], ['학생들의 윗몸일으키기 기록', '회'], ['학생들의 줄넘기 기록', '회'], ['학생들의 하루 독서 시간', '분'], ['학생들의 영어 단어 시험 점수', '점'], ['학생들의 제기차기 기록', '회']];
  const genStem = n => {
    const k = R(3, 5), lo = R(1, 9 - k + 1);
    const counts = Array(k).fill(1);
    for (let i = k; i < n; i++) counts[R(0, k - 1)]++;
    const stems = [];
    for (let i = 0; i < k; i++) {
      const leaves = Array.from({ length: counts[i] }, () => R(0, 9)).sort((a, b) => a - b);
      stems.push({ s: lo + i, leaves });
    }
    return stems;
  };
  const vals = st => st.flatMap(x => x.leaves.map(l => x.s * 10 + l));
  const stemTable = (st, hide = -1) =>
    tbl(['줄기', '잎'], st.map((x, i) => [x.s, i === hide ? '(가려져 있음)' : x.leaves.join(' ')])) +
    `<p>(${st[0].s} | ${st[0].leaves[0]} 은 ${st[0].s * 10 + st[0].leaves[0]} ${st.unit || ''}을 나타냅니다.)</p>`;
  const mk = (n) => { const st = genStem(n), c = pick(CTX); st.unit = c[1]; return { st, c, v: vals(st), n }; };

  const T0 = {
    1: [
      () => {
        const d = mk(R(10, 24));
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 전체 자료의 수를 구하시오.${stemTable(d.st)}`, a: sol([`잎의 개수를 모두 세면 ${d.st.map(x => x.leaves.length).join(' + ')}`], `${d.n}${txt('명')}`) };
      },
      () => {
        const d = mk(R(10, 24)), mx = Math.max(...d.v), mn = Math.min(...d.v);
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 가장 큰 값과 가장 작은 값을 구하시오.${stemTable(d.st)}`, a: sol([`가장 큰 줄기의 가장 큰 잎: ${mx}${d.c[1]}, 가장 작은 줄기의 가장 작은 잎: ${mn}${d.c[1]}`], `${mx}${d.c[1]}, ${mn}${d.c[1]}`, true) };
      },
      () => {
        const d = mk(R(10, 24)), cnt = d.st.map(x => x.leaves.length), m = Math.max(...cnt);
        if (cnt.filter(c => c === m).length > 1) return null;
        const s = d.st[cnt.indexOf(m)].s;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 잎이 가장 많은 줄기를 구하시오.${stemTable(d.st)}`, a: sol([`줄기별 잎의 개수: ${d.st.map(x => x.s + ' → ' + x.leaves.length).join(', ')}`], `줄기 ${s}`, true) };
      },
      () => {
        const d = mk(R(10, 24)), i = R(0, d.st.length - 1);
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 줄기가 ${d.st[i].s}인 자료는 모두 몇 개입니까?${stemTable(d.st)}`, a: sol([`줄기 ${d.st[i].s}의 잎: ${d.st[i].leaves.join(', ')}`], `${d.st[i].leaves.length}${txt('개')}`) };
      },
    ],
    2: [
      () => {
        const d = mk(R(12, 25)), i = R(0, d.st.length - 2), j = R(i + 1, d.st.length - 1);
        const lo = d.st[i].s * 10, hi = d.st[j].s * 10 + 10, c = d.v.filter(x => x >= lo && x < hi).length;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. ${lo}${d.c[1]} 이상 ${hi}${d.c[1]} 미만인 자료는 모두 몇 개입니까?${stemTable(d.st)}`, a: sol([`줄기 ${d.st[i].s}부터 ${d.st[j].s}까지의 잎의 개수를 더합니다.`, d.st.slice(i, j + 1).map(x => x.leaves.length).join(' + ')], `${c}${txt('개')}`) };
      },
      () => {
        const d = mk(pick([10, 20, 25])), i = R(0, d.st.length - 2);
        const k = d.st[i + 1].s * 10, c = d.v.filter(x => x >= k).length;
        if (!isNice(c, d.n) || (c * 100) % d.n !== 0) return null;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. ${k}${d.c[1]} 이상인 자료는 전체의 몇 %입니까?${stemTable(d.st)}`, a: sol([`전체 ${d.n}명 중 ${k}${d.c[1]} 이상은 ${c}명`, `$\\frac{${c}}{${d.n}}\\times100=${c * 100 / d.n}$`], `${c * 100 / d.n}\\%`) };
      },
      () => {
        const d = mk(R(10, 22)), k = R(2, 4), sorted = d.v.slice().sort((a, b) => b - a);
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 기록이 ${k}번째로 큰 값을 구하시오.${stemTable(d.st)}`, a: sol([`큰 값부터 차례로: ${sorted.slice(0, k).join(', ')}`], `${sorted[k - 1]}${d.c[1]}`, true) };
      },
      () => {
        const d = mk(pick([10, 20, 25, 15, 12])), s = d.v.reduce((a, b) => a + b, 0);
        if (!isNice(s, d.n)) return null;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 평균을 구하시오.${stemTable(d.st)}`, a: sol([`자료 ${d.n}개의 합 $=${s}$`, `평균 $=\\frac{${s}}{${d.n}}=${dec(s / d.n)}$`], `${dec(s / d.n)}${txt(d.c[1])}`) };
      },
    ],
    3: [
      () => {
        const d = mk(R(14, 25)), i = R(0, d.st.length - 1);
        return { q: r`다음은 ${d.c[0]} ${d.n}명의 기록을 줄기와 잎 그림으로 나타낸 것인데 줄기 ${d.st[i].s}의 잎이 가려져 있다. 가려진 줄기 ${d.st[i].s}의 잎은 몇 개입니까?${stemTable(d.st, i)}`,
          a: sol([`보이는 잎의 개수: ${d.st.filter((_, k) => k !== i).map(x => x.leaves.length).join(' + ')} = ${d.n - d.st[i].leaves.length}`, `$${d.n}-${d.n - d.st[i].leaves.length}=${d.st[i].leaves.length}$`], `${d.st[i].leaves.length}${txt('개')}`) };
      },
      () => {
        const d = mk(pick([10, 20, 25])), i = R(1, d.st.length - 1), k = d.st[i].s * 10 + R(0, 9);
        const c = d.v.filter(x => x >= k).length;
        if ((c * 100) % d.n !== 0) return null;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. ${k}${d.c[1]} 이상인 학생은 전체의 몇 %입니까?${stemTable(d.st)}`, a: sol([`${k}${d.c[1]} 이상인 자료는 ${c}개 (전체 ${d.n}개)`, `$\\frac{${c}}{${d.n}}\\times100=${c * 100 / d.n}$`], `${c * 100 / d.n}\\%`) };
      },
      () => {
        const d = mk(R(10, 22)), a = R(1, 3), b = R(1, 3), sorted = d.v.slice().sort((x, y) => y - x);
        const big = sorted[a - 1], small = sorted[d.n - b];
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. ${a}번째로 큰 값과 ${b}번째로 작은 값의 차를 구하시오.${stemTable(d.st)}`, a: sol([`${a}번째로 큰 값은 ${big}, ${b}번째로 작은 값은 ${small}`, `$${big}-${small}=${big - small}$`], `${big - small}${txt(d.c[1])}`) };
      },
      () => {
        const d = mk(pick([10, 20, 25, 12, 15])), s = d.v.reduce((a, b) => a + b, 0), c = R(2, 9);
        if (!isNice(s, d.n)) return null;
        return { q: r`다음은 ${d.c[0]}를 조사하여 나타낸 줄기와 잎 그림이다. 모든 학생의 기록에 각각 ${c}${d.c[1]}씩 더하면 새로운 평균은 얼마입니까?${stemTable(d.st)}`, a: sol([`처음 평균 $=\\frac{${s}}{${d.n}}=${dec(s / d.n)}$`, `모든 값에 ${c}를 더하면 평균도 ${c}만큼 늘어납니다. $${dec(s / d.n)}+${c}$`], `${dec(s / d.n + c)}${txt(d.c[1])}`) };
      },
    ],
  };

  /* 도수분포표 자료 */
  const genDist = (n, k) => {
    const f = Array(k).fill(1);
    for (let i = k; i < n; i++) f[R(0, k - 1)]++;
    return f;
  };
  const mkTable = (n, k, w, s0) => {
    const f = genDist(n, k), cls = Array.from({ length: k }, (_, i) => [s0 + i * w, s0 + (i + 1) * w]);
    return { f, cls, w, n, s0, k };
  };
  const CTX2 = [['학생들의 수학 점수', '점', '명'], ['학생들의 키', 'cm', '명'], ['학생들의 몸무게', 'kg', '명'], ['학생들의 통학 시간', '분', '명'], ['학생들의 윗몸일으키기 기록', '회', '명']];
  const ptable = (d, unit, withRel = false, hideLast = false) =>
    tbl(['계급(' + unit + ')', '도수(명)'].concat(withRel ? ['상대도수'] : []), d.cls.map((c, i) => [`${c[0]} 이상 ~ ${c[1]} 미만`, d.f[i]].concat(withRel ? [dec(d.f[i] / d.n)] : [])).concat(hideLast ? [] : [['합계', d.n].concat(withRel ? ['1'] : [])]));
  const mkD = (opt = {}) => {
    const w = opt.w || pick([5, 10]), k = opt.k || R(4, 6), n = opt.n || pick([20, 25, 30, 40, 50]);
    const s0 = pick([30, 40, 50, 60, 140, 150, 20]) ;
    const d = mkTable(n, k, w, s0), c = pick(CTX2);
    return Object.assign(d, { c });
  };
  const meanOf = d => {
    const S2 = d.f.reduce((s, f, i) => s + (d.cls[i][0] + d.cls[i][1]) * f, 0); // 2 * 합
    return { S2, ok: (S2 * 50) % d.n === 0, val: S2 / (2 * d.n) };
  };

  const T1 = {
    1: [
      () => {
        const d = mkD(), i = R(0, d.k - 1);
        return { q: r`다음 도수분포표에서 ${i + 1}번째 계급의 계급값을 구하시오.${ptable(d, d.c[1])}`, a: sol([`(계급값) $=\\frac{(\\text{계급의 양 끝 값의 합})}{2}$`, `$\\frac{${d.cls[i][0]}+${d.cls[i][1]}}{2}=${(d.cls[i][0] + d.cls[i][1]) / 2}$`], `${(d.cls[i][0] + d.cls[i][1]) / 2}${txt(d.c[1])}`) };
      },
      () => {
        const d = mkD(), q = pick(['계급의 크기', '계급의 개수']);
        return { q: r`다음 도수분포표에서 ${q}를 구하시오.${ptable(d, d.c[1])}`, a: q === '계급의 크기' ? sol([`계급의 크기 $=$ (계급의 양 끝 값의 차) $=${d.cls[0][1]}-${d.cls[0][0]}$`], `${d.w}${txt(d.c[1])}`) : sol([`계급을 세어 봅니다.`], `${d.k}${txt('개')}`) };
      },
      () => {
        const n = R(15, 24), w = pick([5, 10]), s0 = pick([40, 50, 60]), k = 4;
        const data = Array.from({ length: n }, () => R(s0, s0 + w * k - 1)).sort((a, b) => a - b);
        const i = R(0, k - 1), lo = s0 + i * w, hi = lo + w;
        const c = data.filter(x => x >= lo && x < hi).length;
        return { q: r`다음은 ${n}명의 학생의 점수이다. ${data.join(', ')}<br>계급의 크기를 ${w}점으로 하여 도수분포표를 만들 때, ${lo}점 이상 ${hi}점 미만인 계급의 도수를 구하시오.`, a: sol([`${lo} 이상 ${hi} 미만인 점수: ${data.filter(x => x >= lo && x < hi).join(', ') || '없음'}`], `${c}${txt('명')}`) };
      },
      () => {
        const d = mkD(), i = R(0, d.k - 1);
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 계급의 도수를 구하시오.${ptable(d, d.c[1])}`, a: sol([`표에서 해당 계급의 도수를 읽습니다.`], `${d.f[i]}${txt('명')}`) };
      },
    ],
    2: [
      () => {
        const d = mkD(), i = R(0, d.k - 1);
        return { q: r`다음은 ${d.c[0]}를 조사한 도수분포표이다. 도수의 총합이 ${d.n}명일 때 ${i + 1}번째 계급의 도수 $A$ 를 구하시오.${tbl(['계급(' + d.c[1] + ')', '도수(명)'], d.cls.map((c, j) => [`${c[0]} 이상 ~ ${c[1]} 미만`, j === i ? 'A' : d.f[j]]).concat([['합계', d.n]]))}`,
          a: sol([`나머지 도수의 합 $=${d.f.filter((_, j) => j !== i).join('+')}=${d.n - d.f[i]}$`, `$A=${d.n}-${d.n - d.f[i]}=${d.f[i]}$`], `${d.f[i]}${txt('명')}`) };
      },
      () => {
        const d = mkD(), i = R(1, d.k - 1), lo = d.cls[i][0], c = d.f.slice(i).reduce((a, b) => a + b, 0);
        return { q: r`다음 도수분포표에서 ${lo}${d.c[1]} 이상인 학생은 모두 몇 명입니까?${ptable(d, d.c[1])}`, a: sol([`${lo} 이상인 계급: ${d.cls.slice(i).map(x => x[0] + '~' + x[1]).join(', ')}`, `도수를 더하면 ${d.f.slice(i).join(' + ')}`], `${c}${txt('명')}`) };
      },
      () => {
        const d = mkD(), i = d.f.indexOf(Math.max(...d.f));
        if (d.f.filter(x => x === d.f[i]).length > 1) return null;
        const m = (d.cls[i][0] + d.cls[i][1]) / 2;
        return { q: r`다음 도수분포표에서 도수가 가장 큰 계급의 계급값을 구하시오.${ptable(d, d.c[1])}`, a: sol([`도수가 가장 큰 계급은 ${d.cls[i][0]} 이상 ${d.cls[i][1]} 미만 (도수 ${d.f[i]})`, `계급값 $=\\frac{${d.cls[i][0]}+${d.cls[i][1]}}{2}=${m}$`], `${m}${txt(d.c[1])}`) };
      },
      () => {
        const d = mkD({ n: pick([10, 20, 25, 40, 50]) }), m = meanOf(d);
        if (!m.ok) return null;
        return { q: r`다음 도수분포표에서 평균을 구하시오. (계급값으로 계산한다.)${ptable(d, d.c[1])}`, a: sol([`계급값: ${d.cls.map(c => (c[0] + c[1]) / 2).join(', ')}`, `(계급값)$\\times$(도수)의 합 $=${m.S2 / 2}$`, `평균 $=\\frac{${m.S2 / 2}}{${d.n}}=${dec(m.val)}$`], `${dec(m.val)}${txt(d.c[1])}`) };
      },
    ],
    3: [
      () => {
        const d = mkD({ n: pick([10, 20, 25, 40, 50]) }), m = meanOf(d);
        if (!m.ok) return null;
        const i = R(0, d.k - 1);
        return { q: r`다음은 ${d.c[0]}를 조사한 도수분포표이다. 평균이 ${dec(m.val)}${d.c[1]}일 때, ${i + 1}번째 계급의 도수를 구하시오. (단, 다른 계급의 도수는 모두 주어져 있다.)${tbl(['계급(' + d.c[1] + ')', '도수(명)'], d.cls.map((c, j) => [`${c[0]} 이상 ~ ${c[1]} 미만`, j === i ? '□' : d.f[j]]).concat([['합계', d.n]]))}`,
          a: sol([`나머지 도수의 합 $=${d.n - d.f[i]}$ 이므로 □ $=${d.n}-${d.n - d.f[i]}=${d.f[i]}$`, `(검산) 평균 $=${dec(m.val)}$ 와 일치합니다.`], `${d.f[i]}${txt('명')}`) };
      },
      () => {
        const d = mkD(), top = R(2, 5);
        let acc = 0, idx = -1;
        for (let i = d.k - 1; i >= 0; i--) { acc += d.f[i]; if (acc >= top) { idx = i; break; } }
        if (idx < 0) return null;
        return { q: r`다음 도수분포표에서 점수가 높은 순서로 ${top}번째인 학생이 속하는 계급을 구하시오.${ptable(d, d.c[1])}`, a: sol([`높은 계급부터 도수를 더하면 ${d.f.slice(idx).reverse().join(', ')} ...`, `누적 ${acc}명이 되어 ${top}번째를 넘는 계급은 ${d.cls[idx][0]} 이상 ${d.cls[idx][1]} 미만`], `${d.cls[idx][0]}${d.c[1]} 이상 ${d.cls[idx][1]}${d.c[1]} 미만`, true) };
      },
      () => {
        const d = mkD({ n: pick([20, 25, 40, 50]) }), i = R(1, d.k - 1), c = d.f.slice(i).reduce((a, b) => a + b, 0);
        if ((c * 100) % d.n !== 0) return null;
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상인 학생은 전체의 몇 %입니까?${ptable(d, d.c[1])}`, a: sol([`${d.cls[i][0]} 이상인 학생 수: ${d.f.slice(i).join(' + ')} $=${c}$`, `$\\frac{${c}}{${d.n}}\\times100=${c * 100 / d.n}$`], `${c * 100 / d.n}\\%`) };
      },
      () => {
        const d = mkD({ n: pick([20, 30, 40, 50]) }), i = R(0, d.k - 1), j = R(0, d.k - 1);
        if (i === j) return null;
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 계급의 도수는 ${d.cls[j][0]}${d.c[1]} 이상 ${d.cls[j][1]}${d.c[1]} 미만인 계급의 도수의 몇 배입니까? (소수 둘째 자리까지)${ptable(d, d.c[1])}`, a: sol([`$\\frac{${d.f[i]}}{${d.f[j]}}$ 를 계산합니다.`], `${(d.f[i] / d.f[j]).toFixed(2)}${txt('배')}`) };
      },
    ],
  };

  /* 히스토그램과 도수분포다각형 */
  const T2 = {
    1: [
      () => {
        const d = mkD(), q = pick(['직사각형의 개수', '가로의 길이']);
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때, 직사각형은 모두 몇 개이며 각 직사각형의 가로의 길이는 얼마입니까?${ptable(d, d.c[1])}`, a: sol([`계급의 개수만큼 직사각형이 그려지고 가로의 길이는 계급의 크기와 같습니다.`], `${d.k}개, ${d.w}${d.c[1]}`, true) };
      },
      () => {
        const d = mkD(), i = d.f.indexOf(Math.max(...d.f));
        if (d.f.filter(x => x === d.f[i]).length > 1) return null;
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때 가장 높은 직사각형이 나타내는 계급을 구하시오.${ptable(d, d.c[1])}`, a: sol([`직사각형의 높이는 도수입니다. 도수가 가장 큰 계급은 ${d.cls[i][0]} 이상 ${d.cls[i][1]} 미만 (도수 ${d.f[i]})`], `${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만`, true) };
      },
      () => {
        const d = mkD(), i = R(0, d.k - 1);
        return { q: r`다음 도수분포표를 도수분포다각형으로 나타낼 때, ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 계급에 해당하는 점의 위치(가로, 세로)를 (계급값, 도수) 로 나타내시오.${ptable(d, d.c[1])}`, a: sol([`가로는 계급값 $\\frac{${d.cls[i][0]}+${d.cls[i][1]}}{2}=${(d.cls[i][0] + d.cls[i][1]) / 2}$, 세로는 도수 ${d.f[i]}`], `(${(d.cls[i][0] + d.cls[i][1]) / 2},\\ ${d.f[i]})`) };
      },
      () => {
        const d = mkD(), c = pick(['가장 낮은', '가장 높은']);
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때 ${c} 직사각형의 높이는 얼마입니까?${ptable(d, d.c[1])}`, a: sol([`직사각형의 높이는 도수와 같습니다. 도수: ${d.f.join(', ')}`], `${c === '가장 낮은' ? Math.min(...d.f) : Math.max(...d.f)}${txt('명')}`) };
      },
    ],
    2: [
      () => {
        const d = mkD();
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때, 직사각형의 넓이의 합을 구하시오.${ptable(d, d.c[1])}`, a: sol([`각 직사각형의 넓이 $=$ (계급의 크기) $\\times$ (도수)`, `합 $=$ (계급의 크기) $\\times$ (도수의 총합) $=${d.w}\\times${d.n}$`], `${d.w * d.n}`) };
      },
      () => {
        const d = mkD();
        return { q: r`다음 도수분포표를 도수분포다각형으로 나타낼 때, 양 끝에 도수가 0인 계급을 하나씩 추가하여 그리면 꺾은선이 지나는 점은 모두 몇 개입니까? 또 이 다각형과 가로축으로 둘러싸인 부분의 넓이는 얼마입니까?${ptable(d, d.c[1])}`, a: sol([`계급이 ${d.k}개이므로 양 끝에 하나씩 더하면 점은 ${d.k}+2=${d.k + 2}개`, `도수분포다각형의 넓이는 히스토그램의 넓이와 같으므로 $${d.w}\\times${d.n}=${d.w * d.n}$`], `${d.k + 2}개, ${d.w * d.n}`, true) };
      },
      () => {
        const d = mkD(), i = R(0, d.k - 1), j = R(0, d.k - 1);
        if (i === j || d.f[i] % d.f[j] !== 0 && d.f[j] % d.f[i] !== 0) { const g = gcd(d.f[i], d.f[j]); }
        const g = gcd(d.f[i], d.f[j]);
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때 ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 직사각형의 넓이와 ${d.cls[j][0]}${d.c[1]} 이상 ${d.cls[j][1]}${d.c[1]} 미만인 직사각형의 넓이의 비를 가장 간단한 자연수의 비로 나타내시오.${ptable(d, d.c[1])}`, a: sol([`가로가 같으므로 넓이의 비는 도수의 비 $${d.f[i]}:${d.f[j]}$`, `최대공약수 ${g}로 나눕니다.`], `${d.f[i] / g}:${d.f[j] / g}`) };
      },
      () => {
        const d = mkD(), i = R(1, d.k - 1), c = d.f.slice(i).reduce((a, b) => a + b, 0);
        return { q: r`다음 도수분포표를 히스토그램으로 나타낼 때 ${d.cls[i][0]}${d.c[1]} 이상인 계급의 직사각형의 넓이의 합을 구하시오.${ptable(d, d.c[1])}`, a: sol([`${d.cls[i][0]} 이상인 학생 수 $=${d.f.slice(i).join('+')}=${c}$`, `(계급의 크기) $\\times$ (도수의 합) $=${d.w}\\times${c}$`], `${d.w * c}`) };
      },
    ],
    3: [
      () => {
        const d = mkD(), i = R(0, d.k - 1);
        return { q: r`어떤 도수분포표의 계급의 크기가 ${d.w}${d.c[1]}이고 도수의 총합이 ${d.n}명이다. 이 자료를 도수분포다각형으로 나타낼 때, 양 끝에 도수가 0인 계급을 하나씩 추가하여 그린 다각형과 가로축으로 둘러싸인 부분의 넓이를 구하시오.`, a: sol([`도수분포다각형의 넓이는 히스토그램의 직사각형 넓이의 합과 같습니다.`, `$${d.w}\\times${d.n}=${d.w * d.n}$`], `${d.w * d.n}`) };
      },
      () => {
        const d = mkD({ n: pick([20, 25, 40, 50]) }), i = R(1, d.k - 1);
        const c = d.f.slice(i).reduce((a, b) => a + b, 0);
        if ((c * 100) % d.n !== 0) return null;
        return { q: r`다음 도수분포표를 히스토그램으로 나타내었다. ${d.cls[i][0]}${d.c[1]} 이상인 계급의 직사각형의 넓이의 합은 전체 직사각형의 넓이의 합의 몇 %입니까?${ptable(d, d.c[1])}`, a: sol([`계급의 크기가 같으므로 넓이의 비는 도수의 비와 같습니다.`, `$\\frac{${c}}{${d.n}}\\times100=${c * 100 / d.n}$`], `${c * 100 / d.n}\\%`) };
      },
      () => {
        const d = mkD({ n: pick([20, 25, 40, 50]) }), i = R(0, d.k - 1), j = (i + R(1, d.k - 1)) % d.k;
        return { q: r`다음 도수분포표에서 도수가 ${d.f[i]}명인 계급과 ${d.f[j]}명인 계급에 해당하는 히스토그램의 직사각형의 넓이의 차를 구하시오. (계급의 크기는 ${d.w}${d.c[1]})`, a: sol([`직사각형의 넓이 $=$ (계급의 크기) $\\times$ (도수)`, `$${d.w}\\times${d.f[i]}=${d.w * d.f[i]},\\ ${d.w}\\times${d.f[j]}=${d.w * d.f[j]}$`, `차: $${abs(d.w * d.f[i] - d.w * d.f[j])}$`], `${abs(d.w * d.f[i] - d.w * d.f[j])}`) };
      },
      () => {
        const d = mkD(), idx = R(0, d.k - 1);
        const m = d.cls.map(c => (c[0] + c[1]) / 2);
        return { q: r`다음 도수분포표를 도수분포다각형으로 나타낼 때 ${d.k}개의 점의 가로 좌표(계급값)를 차례로 구하고, 그중 도수가 가장 큰 점의 세로 좌표를 구하시오.${ptable(d, d.c[1])}`, a: sol([`계급값: ${m.join(', ')}`, `가장 높은 점의 세로 좌표는 도수의 최댓값`], `${Math.max(...d.f)}${txt('명')}`) };
      },
    ],
  };

  /* 상대도수 */
  const mkRel = (n) => {
    const d = mkD({ n: n || pick([20, 25, 40, 50]) });
    return d;
  };
  const T3 = {
    1: [
      () => {
        const d = mkRel(), i = R(0, d.k - 1);
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 계급의 상대도수를 구하시오.${ptable(d, d.c[1])}`, a: sol([`(상대도수) $=\\frac{(\\text{그 계급의 도수})}{(\\text{도수의 총합})}=\\frac{${d.f[i]}}{${d.n}}$`], `${dec(d.f[i] / d.n)}`) };
      },
      () => {
        const n = pick([20, 25, 40, 50, 100, 200]), f = R(1, Math.min(n - 1, 15));
        return { q: r`도수의 총합이 ${n}이고 어떤 계급의 도수가 ${f}일 때, 이 계급의 상대도수를 구하시오.`, a: sol([`$\\frac{${f}}{${n}}=${dec(f / n)}$`], `${dec(f / n)}`) };
      },
      () => {
        const n = pick([20, 25, 40, 50, 100, 200]), f = R(1, Math.min(n - 1, 15)), rel = f / n;
        return { q: r`도수의 총합이 ${n}이고 어떤 계급의 상대도수가 ${dec(rel)}일 때, 이 계급의 도수를 구하시오.`, a: sol([`(도수) $=$ (상대도수) $\\times$ (도수의 총합) $=${dec(rel)}\\times${n}=${f}$`], `${f}`) };
      },
      () => {
        const d = mkRel();
        return { q: r`다음 도수분포표에서 상대도수의 총합은 얼마입니까? 또 도수가 가장 큰 계급의 상대도수를 구하시오.${ptable(d, d.c[1])}`, a: sol([`상대도수의 총합은 항상 1입니다.`, `가장 큰 도수는 ${Math.max(...d.f)}, 상대도수 $=\\frac{${Math.max(...d.f)}}{${d.n}}=${dec(Math.max(...d.f) / d.n)}$`], `1, ${dec(Math.max(...d.f) / d.n)}`) };
      },
    ],
    2: [
      () => {
        const d = mkRel(), i = R(0, d.k - 1);
        return { q: r`다음은 상대도수의 분포표의 일부이다. 상대도수가 ${dec(d.f[i] / d.n)}인 계급의 도수를 구하시오. (도수의 총합 ${d.n})`, a: sol([`(도수) $=${dec(d.f[i] / d.n)}\\times${d.n}=${d.f[i]}$`], `${d.f[i]}${txt('명')}`) };
      },
      () => {
        const d = mkRel(), i = R(0, d.k - 1);
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상 ${d.cls[i][1]}${d.c[1]} 미만인 계급의 상대도수는 전체의 몇 %입니까?${ptable(d, d.c[1])}`, a: sol([`상대도수 $=\\frac{${d.f[i]}}{${d.n}}=${dec(d.f[i] / d.n)}$`, `백분율로 나타내면 $${dec(d.f[i] / d.n)}\\times100=${dec(d.f[i] / d.n * 100)}$`], `${dec(d.f[i] / d.n * 100)}\\%`) };
      },
      () => {
        const n = pick([20, 25, 40, 50, 100]), f = R(2, 12), nn = pick([2, 4, 5]) * 10;
        return { q: r`어떤 계급의 도수가 ${f}이고 상대도수가 ${dec(f / n)}일 때, 도수의 총합을 구하시오.`, a: sol([`(도수의 총합) $=\\frac{(\\text{도수})}{(\\text{상대도수})}=\\frac{${f}}{${dec(f / n)}}=${n}$`], `${n}`) };
      },
      () => {
        const d = mkRel(), i = R(0, d.k - 1);
        const others = d.f.filter((_, j) => j !== i).map(x => dec(x / d.n));
        return { q: r`어떤 자료의 상대도수의 분포표에서 한 계급을 제외한 나머지 계급의 상대도수가 ${others.join(', ')}일 때, 나머지 한 계급의 상대도수를 구하시오.`, a: sol([`상대도수의 총합은 1이므로 $1-(${others.join('+')})=${dec(d.f[i] / d.n)}$`], `${dec(d.f[i] / d.n)}`) };
      },
    ],
    3: [
      () => {
        const n1 = pick([20, 25, 40, 50]), n2 = pick([20, 25, 40, 50, 100]);
        if (n1 === n2) return null;
        const f1 = R(2, 12), f2 = R(2, 15);
        if (f1 / n1 === f2 / n2) return null;
        const nm = ['A반', 'B반'], rel = [f1 / n1, f2 / n2];
        return { q: r`수학 점수가 80점 이상인 학생이 A반은 전체 ${n1}명 중 ${f1}명, B반은 전체 ${n2}명 중 ${f2}명이다. 어느 반의 80점 이상 학생의 비율이 더 높으며 그 상대도수의 차는 얼마입니까?`, a: sol([`A반: $\\frac{${f1}}{${n1}}=${dec(rel[0])}$, B반: $\\frac{${f2}}{${n2}}=${dec(rel[1])}$`, `상대도수의 차 $=${dec(abs(rel[0] - rel[1]))}$`], `${rel[0] > rel[1] ? 'A반' : 'B반'}, ${dec(abs(rel[0] - rel[1]))}`, true) };
      },
      () => {
        const n = pick([20, 25, 40, 50, 100]), f = R(3, 15), rel = f / n, f2 = R(2, 16);
        return { q: r`어떤 도수분포표에서 한 계급의 도수가 ${f}이고 상대도수가 ${dec(rel)}이다. 도수가 ${f2}인 다른 계급의 상대도수를 구하시오.`, a: sol([`도수의 총합 $=\\frac{${f}}{${dec(rel)}}=${n}$`, `상대도수 $=\\frac{${f2}}{${n}}=${dec(f2 / n)}$`], `${dec(f2 / n)}`) };
      },
      () => {
        const d = mkRel(pick([20, 25, 40, 50])), i = R(1, d.k - 1), c = d.f.slice(i).reduce((a, b) => a + b, 0);
        return { q: r`다음 도수분포표에서 ${d.cls[i][0]}${d.c[1]} 이상인 계급의 상대도수의 합을 구하시오.${ptable(d, d.c[1])}`, a: sol([`도수의 합 $=${d.f.slice(i).join('+')}=${c}$`, `상대도수의 합 $=\\frac{${c}}{${d.n}}=${dec(c / d.n)}$`], `${dec(c / d.n)}`) };
      },
      () => {
        const n1 = pick([20, 25, 40, 50]), n2 = pick([20, 25, 40, 50, 100]);
        if (n1 === n2) return null;
        const r1 = pick([0.1, 0.2, 0.25, 0.3, 0.4]), r2 = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]);
        const f1 = r1 * n1, f2 = r2 * n2;
        if (!Number.isInteger(Math.round(f1 * 1000) / 1000) || !Number.isInteger(Math.round(f2 * 1000) / 1000)) return null;
        return { q: r`A 집단(총 ${n1}명)에서 어떤 계급의 상대도수는 ${dec(r1)}, B 집단(총 ${n2}명)에서 같은 계급의 상대도수는 ${dec(r2)}이다. 이 계급에 속한 학생 수는 어느 집단이 몇 명 더 많습니까? (같다면 '같다'라고 쓰시오.)`, a: sol([`A: $${dec(r1)}\\times${n1}=${f1}$명, B: $${dec(r2)}\\times${n2}=${f2}$명`], f1 === f2 ? '같다' : `${f1 > f2 ? 'A' : 'B'} 집단이 ${abs(f1 - f2)}명 더 많다`, true) };
      },
    ],
  };

  Object.assign(window.GEN, {
    solid: [S0, S1, S2],
    statistics: [T0, T1, T2, T3],
  });
})();

  

/* 중1: 좌표평면과 그래프 / 정비례와 반비례 단원 분리 */
(function () {
  const g = window.MATH_MIDDLE1; if (!g) return;
  const c = g.units.find(u => u.id === 'coordinate'); if (!c || c.sections.length < 5) return;
  const p = { id: 'proportion', no: c.no + 1, part: '정비례와 반비례', title: '정비례와 반비례',
    summary: '정비례 y=ax 와 반비례 y=a/x 의 뜻, 그래프, 활용',
    sections: c.sections.slice(2), examples: c.examples.slice(3) };
  g.units.forEach(u => { if (u.no > c.no) u.no += 1; });
  c.sections = c.sections.slice(0, 2); c.examples = c.examples.slice(0, 3);
  c.summary = '순서쌍과 좌표평면, 그래프 읽기';
  g.units.push(p); g.units.sort((a, b) => a.no - b.no);
  if (window.GEN && window.GEN.coordinate) { window.GEN.proportion = window.GEN.coordinate.slice(2); window.GEN.coordinate = window.GEN.coordinate.slice(0, 2); }
  if (window.EASY && window.EASY.coordinate) { window.EASY.proportion = window.EASY.coordinate.slice(2); window.EASY.coordinate = window.EASY.coordinate.slice(0, 2); }
})();
