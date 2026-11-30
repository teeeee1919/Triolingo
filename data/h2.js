/* h2 학년 데이터 */
/* 고2 수학 (대수 · 미적분Ⅰ) 콘텐츠 */
window.__UNITS_H2 = window.__UNITS_H2 || [];

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 거듭제곱근과 지수의 확장 ───────── */
  const s0 = r`<p class="lead-line">제곱을 거꾸로 하면 제곱근이듯, $n$ 제곱을 거꾸로 하면 $n$ 제곱근이에요. 그리고 "$a^{\frac{1}{n}}$ 은 $n$ 제곱근이다"라고 약속하면, 지수를 정수에서 분수·실수까지 넓힐 수 있어요.</p>
<div class="def"><strong class="label">개념 ① 거듭제곱근</strong>
<p>$n$ 이 2 이상의 정수일 때, $n$ 제곱하여 $a$ 가 되는 수, 즉 방정식 $x^{n}=a$ 의 근을 $a$ 의 <b>$n$ 제곱근</b>이라 해요. 제곱근, 세제곱근, 네제곱근, … 을 통틀어 <b>거듭제곱근</b>이라 합니다.</p>
<p>실수 범위에서 $a$ 의 $n$ 제곱근 중 실수인 것은 다음과 같아요.</p>
<table style="border-collapse:collapse;margin:8px 0;text-align:center">
<tr><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9"></th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">$a\gt 0$</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">$a=0$</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">$a\lt 0$</th></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px">$n$ 이 홀수</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$\sqrt[n]{a}$ (1개)</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$0$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$\sqrt[n]{a}$ (1개, 음수)</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px">$n$ 이 짝수</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$\sqrt[n]{a},\ -\sqrt[n]{a}$ (2개)</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$0$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">없다</td></tr>
</table>
<p>여기서 $\sqrt[n]{a}$ 는 "$a$ 의 $n$ 제곱근 중 실수인 것(양수가 있으면 양수)"을 뜻하는 기호예요. $\sqrt[2]{a}$ 는 그냥 $\sqrt{a}$ 로 씁니다.</p>
</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$x^{3}=8$ 의 그래프를 생각해 보면, $y=x^{3}$ 은 계속 증가하는 곡선이라 어떤 $a$ 를 줘도 정확히 한 번 만나요(홀수 제곱근은 항상 1개). 반면 $y=x^{4}$ 는 $y$ 축 대칭에 아래쪽이 막혀 있어서 $a\gt 0$ 이면 두 번 만나고, $a\lt 0$ 이면 한 번도 안 만나요. 짝수 제곱은 음수가 될 수 없기 때문입니다.</p></div>
<div class="formula"><b>거듭제곱근의 성질</b> ($a\gt 0,\ b\gt 0$, $m,\ n,\ p$ 는 2 이상의 정수)
$$\sqrt[n]{a}\,\sqrt[n]{b}=\sqrt[n]{ab},\qquad \frac{\sqrt[n]{a}}{\sqrt[n]{b}}=\sqrt[n]{\frac{a}{b}}$$
$$\left(\sqrt[n]{a}\right)^{m}=\sqrt[n]{a^{m}},\qquad \sqrt[m]{\sqrt[n]{a}}=\sqrt[mn]{a},\qquad \sqrt[np]{a^{mp}}=\sqrt[n]{a^{m}}$$</div>
<div class="def"><strong class="label">개념 ② 지수의 확장</strong>
<p>지수가 자연수일 때 성립하는 지수법칙 $a^{m}a^{n}=a^{m+n}$ 이 지수가 0, 음의 정수, 분수일 때도 그대로 성립하도록 다음과 같이 <b>정의</b>해요.</p>
<ul>
<li>$a\ne 0$ 일 때 $a^{0}=1$, $a^{-n}=\dfrac{1}{a^{n}}$ ($n$ 은 양의 정수)</li>
<li>$a\gt 0$ 일 때 $a^{\frac{1}{n}}=\sqrt[n]{a}$, $a^{\frac{m}{n}}=\sqrt[n]{a^{m}}=\left(\sqrt[n]{a}\right)^{m}$ ($m,\ n$ 은 정수, $n\ge 2$)</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a^{m}a^{n}=a^{m+n}$ 이 계속 성립하길 바란다고 해 봐요. $m=0$ 을 넣으면 $a^{0}a^{n}=a^{n}$ 이니 $a^{0}=1$ 이어야 해요. $m=-n$ 을 넣으면 $a^{-n}a^{n}=a^{0}=1$ 이니 $a^{-n}=\dfrac{1}{a^{n}}$ 이고요. 분수 지수도 마찬가지로, $\left(a^{\frac{1}{n}}\right)^{n}=a^{\frac{1}{n}\times n}=a$ 가 되어야 하므로 $a^{\frac{1}{n}}$ 은 "$n$ 번 곱해 $a$ 가 되는 수", 곧 $a$ 의 $n$ 제곱근이어야 해요.</p>
<p>밑을 $a\gt 0$ 으로 제한하는 이유: $(-8)^{\frac{1}{3}}$ 은 $-2$ 로 정할 수 있지만 $(-8)^{\frac{2}{6}}$ 은 $\sqrt[6]{64}=2$ 가 되어 $\frac{1}{3}=\frac{2}{6}$ 인데 값이 달라져요. 이런 모순을 피하려고 분수 지수는 밑이 양수일 때만 정의합니다.</p></div>
` + ex(1, r`$\sqrt[3]{-27}$, $\sqrt[4]{81}$ 의 값과 $-16$ 의 네제곱근 중 실수인 것의 개수를 구하시오.`, [r`$(-3)^{3}=-27$ 이므로 $\sqrt[3]{-27}=-3$`, r`$3^{4}=81$ 이므로 $\sqrt[4]{81}=3$ (양의 실수 하나)`, r`짝수 제곱근이고 $-16\lt 0$ 이므로 실수인 것은 없다.`], r`$-3,\ 3,\ 0$ 개`) +
    ex(2, r`$\sqrt[3]{\sqrt{64}}$ 와 $\sqrt[3]{4}\times\sqrt[3]{16}$ 의 값을 구하시오.`, [r`$\sqrt[3]{\sqrt{64}}=\sqrt[6]{64}=\sqrt[6]{2^{6}}=2$`, r`$\sqrt[3]{4}\times\sqrt[3]{16}=\sqrt[3]{64}=4$`], r`$2,\ 4$`) +
    ex(3, r`$16^{\frac{3}{4}}$ 과 $27^{-\frac{2}{3}}$ 의 값을 구하시오.`, [r`$16^{\frac{3}{4}}=\left(2^{4}\right)^{\frac{3}{4}}=2^{3}=8$`, r`$27^{-\frac{2}{3}}=\left(3^{3}\right)^{-\frac{2}{3}}=3^{-2}=\dfrac{1}{9}$`], r`$8,\ \dfrac{1}{9}$`) +
    warn([r`$\sqrt{16}=\pm 4$ 로 쓰면 안 돼요. 기호 $\sqrt{\ \ }$ 는 양의 제곱근 하나($4$)만 뜻해요. 제곱근 두 개는 "$\pm\sqrt{16}$" 이에요.`, r`$\sqrt[3]{-8}=-2$ 는 되지만, $(-8)^{\frac{1}{3}}$ 은 교과서에서 정의하지 않아요. 분수 지수는 밑이 양수일 때만 써요.`, r`$\sqrt[3]{a}\times\sqrt[4]{a}=\sqrt[7]{a}$ 로 합치면 안 돼요. 지수로 바꿔 $a^{\frac{1}{3}+\frac{1}{4}}=a^{\frac{7}{12}}$ 으로 계산해요.`]);
  const t0 = r`거듭제곱근 문제에서는 <b>밑을 소인수분해해서 지수 꼴로 바꾸는 것</b>이 가장 안전해요. $\sqrt[3]{16}=\sqrt[3]{2^{4}}=2^{\frac{4}{3}}$ 처럼 바꾸면 이후는 지수법칙만 쓰면 돼요. 또 $\sqrt[n]{a}$ 가 실수인지 따질 때는 "$n$ 이 짝수인가, $a$ 가 음수인가"만 보면 됩니다.`;

  /* ───────── 1. 지수법칙 ───────── */
  const s1 = r`<p class="lead-line">지수가 실수 전체로 넓어져도 지수법칙은 똑같이 쓸 수 있어요. 문제는 항상 "밑을 같게 만들고, 지수끼리 계산한다"로 풀려요.</p>
<div class="formula"><b>지수법칙</b> ($a\gt 0,\ b\gt 0$ 이고 $x,\ y$ 는 실수)
$$a^{x}a^{y}=a^{x+y},\qquad a^{x}\div a^{y}=a^{x-y}$$
$$\left(a^{x}\right)^{y}=a^{xy},\qquad (ab)^{x}=a^{x}b^{x},\qquad \left(\frac{a}{b}\right)^{x}=\frac{a^{x}}{b^{x}}$$</div>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>밑이 같을 때</b>: 곱하면 지수끼리 더하고, 나누면 지수끼리 빼요.</li>
<li><b>지수가 같을 때</b>: 밑끼리 곱하거나 나눈 뒤에 같은 지수를 붙일 수 있어요. 예: $2^{\frac{1}{3}}\times 4^{\frac{1}{3}}=8^{\frac{1}{3}}=2$</li>
<li><b>거듭제곱의 거듭제곱</b>: 지수끼리 곱해요.</li>
<li>무리수 지수도 같은 법칙이 성립해요. 예: $\left(2^{\sqrt{2}}\right)^{\sqrt{2}}=2^{2}=4$</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a^{x}a^{y}=a^{x+y}$ 가 성립하도록 지수를 확장했기 때문이에요. 정수 지수에서는 곱셈의 횟수를 세면 바로 확인돼요: $a^{3}a^{2}=(a\cdot a\cdot a)(a\cdot a)=a^{5}$. 분수 지수에서는 $2^{\frac{1}{2}}\cdot 2^{\frac{3}{2}}=\sqrt{2}\times 2\sqrt{2}=4=2^{2}=2^{\frac{1}{2}+\frac{3}{2}}$ 로 확인할 수 있어요.</p></div>
<div class="def"><strong class="label">자주 쓰는 변형: $a^{x}+a^{-x}$ 꼴</strong>
<p>$t=a^{x}+a^{-x}$ 라 하면 $a^{x}a^{-x}=1$ 이므로 다음이 성립해요.</p>
<ul>
<li>$a^{2x}+a^{-2x}=\left(a^{x}+a^{-x}\right)^{2}-2$</li>
<li>$a^{3x}+a^{-3x}=\left(a^{x}+a^{-x}\right)^{3}-3\left(a^{x}+a^{-x}\right)$</li>
<li>$\left(a^{\frac{x}{2}}+a^{-\frac{x}{2}}\right)^{2}=a^{x}+a^{-x}+2$</li>
</ul></div>
` + ex(1, r`$\sqrt{a\sqrt[3]{a}}$ 를 $a$ 의 거듭제곱 꼴로 나타내시오. ($a\gt 0$)`, [r`$\sqrt[3]{a}=a^{\frac{1}{3}}$ 이므로 $a\sqrt[3]{a}=a^{1+\frac{1}{3}}=a^{\frac{4}{3}}$`, r`$\sqrt{a^{\frac{4}{3}}}=\left(a^{\frac{4}{3}}\right)^{\frac{1}{2}}=a^{\frac{2}{3}}$`], r`$a^{\frac{2}{3}}$`) +
    ex(2, r`$2^{x}=3$ 일 때 $4^{x}+4^{-x}$ 의 값을 구하시오.`, [r`$4^{x}=\left(2^{x}\right)^{2}=9$`, r`$4^{-x}=\dfrac{1}{4^{x}}=\dfrac{1}{9}$`, r`$9+\dfrac{1}{9}=\dfrac{82}{9}$`], r`$\dfrac{82}{9}$`) +
    ex(3, r`$2^{x}+2^{-x}=3$ 일 때 $4^{x}+4^{-x}$ 와 $8^{x}+8^{-x}$ 의 값을 구하시오.`, [r`$4^{x}+4^{-x}=\left(2^{x}+2^{-x}\right)^{2}-2=9-2=7$`, r`$8^{x}+8^{-x}=\left(2^{x}+2^{-x}\right)^{3}-3\left(2^{x}+2^{-x}\right)=27-9=18$`], r`$7,\ 18$`) +
    warn([r`$a^{x}+a^{y}=a^{x+y}$ 처럼 덧셈을 지수로 합치면 안 돼요. 곱할 때만 지수를 더해요.`, r`$(a+b)^{x}=a^{x}+b^{x}$ 는 틀려요. 곱 $(ab)^{x}$ 만 나눠 쓸 수 있어요.`, r`$\left(a^{x}\right)^{y}$ 와 $a^{\left(x^{y}\right)}$ 는 달라요. $\left(2^{3}\right)^{2}=64$ 이지만 $2^{\left(3^{2}\right)}=2^{9}=512$ 예요.`]);
  const t1 = r`밑이 다르면 먼저 <b>밑을 같게</b> 만들어요. $4=2^{2}$, $8=2^{3}$, $\dfrac{1}{9}=3^{-2}$, $\sqrt{5}=5^{\frac{1}{2}}$ 처럼 바꾸는 습관이 중요해요. 또 $a^{x}+a^{-x}$ 가 주어지면 "제곱·세제곱해서 $2$ 나 $3t$ 를 빼기" 공식이 거의 항상 나와요.`;

  /* ───────── 2. 로그의 뜻과 성질 ───────── */
  const s2 = r`<p class="lead-line">로그는 "지수를 묻는 기호"예요. $2^{x}=8$ 에서 $x$ 가 얼마인지 묻는 걸 $x=\log_{2}8$ 이라고 쓰고, 읽는 말은 "2 를 밑으로 하는 8 의 로그"예요.</p>
<div class="def"><strong class="label">로그의 정의</strong>
<p>$a\gt 0,\ a\ne 1,\ N\gt 0$ 일 때 $a^{x}=N$ 을 만족하는 실수 $x$ 는 하나뿐이고, 이를 $\log_{a}N$ 이라 써요.</p>
$$a^{x}=N\iff x=\log_{a}N$$
<ul>
<li>$a$ 를 <b>밑</b>, $N$ 을 <b>진수</b>라 해요.</li>
<li><b>밑의 조건</b>: $a\gt 0,\ a\ne 1$ &nbsp;/&nbsp; <b>진수의 조건</b>: $N\gt 0$</li>
</ul></div>
<div class="why"><strong class="label">왜 조건이 필요할까?</strong>
<p>밑이 $1$ 이면 $1^{x}$ 은 항상 $1$ 이라 $N=1$ 외에는 $x$ 가 존재하지 않고, $N=1$ 일 땐 아무 $x$ 나 되어 하나로 정해지지 않아요. 밑이 $0$ 이하이면 $a^{x}$ 가 실수 전체에서 정의되지 않아요. 또 $a\gt 0$ 이면 $a^{x}$ 는 항상 양수이므로 진수 $N$ 도 양수여야 해요.</p></div>
<div class="formula"><b>로그의 기본 성질</b> ($a\gt 0,\ a\ne 1,\ M\gt 0,\ N\gt 0$)
$$\log_{a}1=0,\qquad \log_{a}a=1,\qquad a^{\log_{a}N}=N$$
$$\log_{a}MN=\log_{a}M+\log_{a}N,\qquad \log_{a}\frac{M}{N}=\log_{a}M-\log_{a}N$$
$$\log_{a}M^{k}=k\log_{a}M\quad(k\text{ 는 실수})$$</div>
<div class="why"><strong class="label">왜 그럴까? (곱셈 성질)</strong>
<p>$\log_{a}M=x,\ \log_{a}N=y$ 라 하면 $a^{x}=M,\ a^{y}=N$ 이에요. 곱하면 $MN=a^{x}a^{y}=a^{x+y}$ 이므로 $\log_{a}MN=x+y=\log_{a}M+\log_{a}N$ 이에요. 즉 <b>로그는 곱셈을 덧셈으로 바꿔 주는 도구</b>예요.</p></div>
<div class="formula"><b>밑의 변환 공식</b> ($a,\ b,\ c\gt 0,\ a\ne 1,\ c\ne 1$)
$$\log_{a}b=\frac{\log_{c}b}{\log_{c}a},\qquad \log_{a}b=\frac{1}{\log_{b}a}\ (b\ne 1),\qquad \log_{a^{m}}b^{n}=\frac{n}{m}\log_{a}b$$
$$\log_{a}b\times\log_{b}c=\log_{a}c,\qquad a^{\log_{c}b}=b^{\log_{c}a}$$</div>
<div class="why"><strong class="label">왜 그럴까? (밑의 변환)</strong>
<p>$\log_{a}b=x$ 라 하면 $a^{x}=b$ 예요. 양변에 밑이 $c$ 인 로그를 취하면 $x\log_{c}a=\log_{c}b$ 이므로 $x=\dfrac{\log_{c}b}{\log_{c}a}$ 예요.</p></div>
` + ex(1, r`$\log_{2}8$, $\log_{\frac{1}{3}}9$, $\log_{4}8$ 의 값을 구하시오.`, [r`$2^{3}=8$ 이므로 $\log_{2}8=3$`, r`$\left(\dfrac{1}{3}\right)^{x}=9$ 에서 $3^{-x}=3^{2}$ 이므로 $x=-2$`, r`$\log_{4}8=\log_{2^{2}}2^{3}=\dfrac{3}{2}\log_{2}2=\dfrac{3}{2}$`], r`$3,\ -2,\ \dfrac{3}{2}$`) +
    ex(2, r`$\log_{2}3=a,\ \log_{2}5=b$ 일 때 $\log_{2}45$ 를 $a,\ b$ 로 나타내시오.`, [r`$45=3^{2}\times 5$ 이므로 $\log_{2}45=2\log_{2}3+\log_{2}5$`], r`$2a+b$`) +
    ex(3, r`$\log_{2}3\times\log_{3}8$ 의 값을 구하시오.`, [r`$\log_{2}3\times\log_{3}8=\log_{2}8=3$ (밑의 변환)`], r`$3$`) +
    warn([r`$\log_{a}(M+N)=\log_{a}M+\log_{a}N$ 은 틀려요. 합이 아니라 <b>곱</b>이 합으로 바뀌어요.`, r`$\dfrac{\log_{a}M}{\log_{a}N}=\log_{a}M-\log_{a}N$ 도 틀려요. 이것은 밑의 변환 $\log_{N}M$ 이에요.`, r`$\log_{a}x$ 가 정의되려면 밑 $a\gt 0,\ a\ne 1$, 진수 $x\gt 0$ 이어야 해요. 방정식을 풀 때 마지막에 꼭 조건을 확인해요.`]);
  const t2 = r`로그 계산은 거의 다 "<b>진수를 소인수분해 → 성질 적용</b>"으로 끝나요. 밑이 다르면 밑의 변환 공식으로 <b>같은 밑(보통 2 나 10)</b>으로 통일하세요. $\log_{a}b\times\log_{b}a=1$ 같은 곱 형태는 약분되듯이 정리되는지 먼저 살펴보세요.`;

  /* ───────── 3. 상용로그 ───────── */
  const s3 = r`<p class="lead-line">밑이 $10$ 인 로그를 <b>상용로그</b>라 하고, 밑을 생략해 $\log N$ 이라 써요. 상용로그를 쓰면 어떤 수가 "몇 자리 수인지", "소수점 아래 몇째 자리에서 처음 0이 아닌 수가 나오는지"를 쉽게 알 수 있어요.</p>
<div class="def"><strong class="label">지표와 가수</strong>
<p>$N\gt 0$ 일 때 $\log N=n+\alpha$ ($n$ 은 정수, $0\le\alpha\lt 1$) 로 나타내면 $n$ 을 <b>지표</b>, $\alpha$ 를 <b>가수</b>라 해요.</p>
<ul>
<li>$\log 2=0.3010$ 이면 지표 $0$, 가수 $0.3010$</li>
<li>$\log 0.02=\log 2-2=-2+0.3010$ 이므로 지표 $-2$, 가수 $0.3010$ (가수는 항상 0 이상이라서 $-1.699$ 라 쓰지 않아요)</li>
</ul></div>
<div class="formula"><b>자릿수와 지표</b>
<ul>
<li>정수 $N$ 의 정수 부분이 $n+1$ 자리 수 $\iff n\le\log N\lt n+1$ (지표가 $n$)</li>
<li>$0\lt N\lt 1$ 에서 소수점 아래 $n$ 째 자리에서 처음으로 0이 아닌 숫자가 나온다 $\iff \log N$ 의 지표가 $-n$, 즉 $-n\le\log N\lt -n+1$</li>
<li>숫자의 배열이 같고 소수점 위치만 다른 수들은 <b>가수가 같다</b>: $\log 2,\ \log 20,\ \log 0.2$ 의 가수는 모두 $0.3010$</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$N$ 이 $n+1$ 자리 정수라면 $10^{n}\le N\lt 10^{n+1}$ 이에요(세 자리 수는 $100\le N\lt 1000$). 각 변에 상용로그를 취하면 $n\le\log N\lt n+1$ 이 돼요. 소수도 마찬가지로, $0.00123$ 처럼 소수점 아래 셋째 자리에서 처음 0이 아닌 수가 나오면 $10^{-3}\le N\lt 10^{-2}$ 이라서 지표가 $-3$ 이에요.</p></div>
` + ex(1, r`$\log 2=0.3010$ 일 때 $2^{30}$ 은 몇 자리 수인지 구하시오.`, [r`$\log 2^{30}=30\log 2=30\times 0.3010=9.03$`, r`지표가 $9$ 이므로 $9\le\log 2^{30}\lt 10$ 이고 $2^{30}$ 은 $10$ 자리 수이다.`], r`10자리`) +
    ex(2, r`$\log 3=0.4771$ 일 때 $\left(\dfrac{1}{2}\right)^{20}$ 은 소수점 아래 몇째 자리에서 처음으로 0이 아닌 숫자가 나타나는지 구하시오. (단, $\log 2=0.3010$)`, [r`$\log\left(\dfrac{1}{2}\right)^{20}=-20\log 2=-6.02=-7+0.98$`, r`지표가 $-7$ 이므로 소수점 아래 $7$ 째 자리에서 처음으로 0이 아닌 숫자가 나타난다.`], r`7째 자리`) +
    ex(3, r`$\log 2=0.3010$ 일 때 $\log 5$ 와 $\log 2000$ 의 값을 구하시오.`, [r`$\log 5=\log\dfrac{10}{2}=1-\log 2=0.6990$`, r`$\log 2000=\log\left(2\times 10^{3}\right)=3+0.3010=3.3010$`], r`$0.6990,\ 3.3010$`) +
    warn([r`$\log 0.02=-1.699$ 의 지표를 $-1$ 이라 하면 안 돼요. $-1.699=-2+0.301$ 이므로 지표는 $-2$, 가수는 $0.301$ 이에요.`, r`"몇 자리 수"는 <b>지표 + 1</b> 이에요. 지표가 9 이면 10자리 수예요.`, r`$\log\left(\dfrac{1}{2}\right)^{20}$ 처럼 음수일 때는 소수점 아래 자릿수가 (지표의 절댓값)째 자리예요. 지표가 $-7$ 이면 7째 자리예요.`]);
  const t3 = r`자릿수 문제는 항상 <b>① 로그를 취한다 → ② $\log N=n+\alpha$ 꼴로 만든다 → ③ 지표를 읽는다</b> 순서예요. 문제에 주어진 $\log 2,\ \log 3$ 값으로 $\log 5=1-\log 2$, $\log 6=\log 2+\log 3$, $\log 1.5=\log 3-\log 2$ 처럼 모든 값을 만들어 내는 연습을 해 두세요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'logexp', no: 1, part: '대수', title: '지수와 로그',
    summary: '거듭제곱근, 지수의 확장과 지수법칙, 로그의 뜻과 성질, 상용로그',
    sections: [
      { title: '거듭제곱근과 지수의 확장', body: s0, tip: t0 },
      { title: '지수법칙', body: s1, tip: t1 },
      { title: '로그의 뜻과 성질', body: s2, tip: t2 },
      { title: '상용로그', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`$\sqrt[3]{-8}+\sqrt[4]{16}-\sqrt{49}$ 의 값을 구하시오.`,
        a: r`<p>$\sqrt[3]{-8}=-2$, $\sqrt[4]{16}=2$, $\sqrt{49}=7$ 이므로 $-2+2-7=-7$</p><p><strong>답: $-7$</strong></p>` },
      { q: r`$27^{\frac{2}{3}}\times 16^{-\frac{3}{4}}$ 의 값을 구하시오.`,
        a: r`<p>$27^{\frac{2}{3}}=\left(3^{3}\right)^{\frac{2}{3}}=3^{2}=9$, $16^{-\frac{3}{4}}=\left(2^{4}\right)^{-\frac{3}{4}}=2^{-3}=\dfrac{1}{8}$</p><p>$9\times\dfrac{1}{8}=\dfrac{9}{8}$</p><p><strong>답: $\dfrac{9}{8}$</strong></p>` },
      { q: r`$2^{x}+2^{-x}=3$ 일 때 $8^{x}+8^{-x}$ 의 값을 구하시오.`,
        a: r`<p>$8^{x}+8^{-x}=\left(2^{x}+2^{-x}\right)^{3}-3\left(2^{x}+2^{-x}\right)=27-9=18$</p><p><strong>답: $18$</strong></p>` },
      { q: r`$\log_{2}3=a$ 일 때 $\log_{6}12$ 를 $a$ 로 나타내시오.`,
        a: r`<p>밑을 $2$ 로 바꾸면 $\log_{6}12=\dfrac{\log_{2}12}{\log_{2}6}=\dfrac{2+\log_{2}3}{1+\log_{2}3}=\dfrac{2+a}{1+a}$</p><p><strong>답: $\dfrac{a+2}{a+1}$</strong></p>` },
      { q: r`$\left(\log_{3}2+\log_{9}2\right)\left(\log_{2}3+\log_{4}3\right)$ 의 값을 구하시오.`,
        a: r`<p>$\log_{9}2=\dfrac{1}{2}\log_{3}2$, $\log_{4}3=\dfrac{1}{2}\log_{2}3$ 이므로</p><p>(주어진 식) $=\dfrac{3}{2}\log_{3}2\times\dfrac{3}{2}\log_{2}3=\dfrac{9}{4}\times\left(\log_{3}2\times\log_{2}3\right)=\dfrac{9}{4}$</p><p><strong>답: $\dfrac{9}{4}$</strong></p>` },
      { q: r`$\log 2=0.3010$ 일 때 $2^{100}$ 은 몇 자리 수인지 구하시오.`,
        a: r`<p>$\log 2^{100}=100\times 0.3010=30.10$, 지표가 $30$ 이므로 $31$ 자리 수이다.</p><p><strong>답: 31자리</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 지수함수의 그래프와 성질 ───────── */
  const s0 = r`<p class="lead-line">지수함수 $y=a^{x}$ 는 "곱하기를 계속 반복하는 변화"를 나타내는 함수예요. 밑 $a$ 가 1 보다 큰지 작은지만 보면 모양이 거의 다 정해집니다.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>지수함수</b>: $a\gt 0,\ a\ne 1$ 일 때, $y=a^{x}$ 꼴의 함수. ($a$ 를 <b>밑</b>이라 해요.)</li>
<li>정의역은 실수 전체, <b>치역은 양의 실수</b> $\{y\mid y\gt 0\}$ 입니다. 어떤 $x$ 를 넣어도 $a^{x}$ 는 항상 양수예요.</li>
<li>그래프는 항상 점 $(0,\ 1)$ 과 점 $(1,\ a)$ 를 지나요. ($a^{0}=1,\ a^{1}=a$)</li>
<li><b>점근선</b>은 $x$ 축($y=0$). 그래프가 $x$ 축에 한없이 가까워지지만 만나지는 않아요.</li>
</ul></div>
<div class="formula">$$a\gt 1:\ x\text{ 가 커지면 }y\text{ 도 커짐(증가)}\qquad 0\lt a\lt 1:\ x\text{ 가 커지면 }y\text{ 는 작아짐(감소)}$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a=2$ 이면 $x$ 가 1 늘 때마다 값이 2 배가 돼요: $\dfrac{1}{4},\ \dfrac{1}{2},\ 1,\ 2,\ 4,\ 8,\dots$ 그래서 오른쪽으로 갈수록 급격히 커지고, 왼쪽으로 갈수록 0 에 가까워질 뿐 0 이 되지는 않아요. $a=\dfrac12$ 이면 $x$ 가 1 늘 때마다 값이 절반이 되니까 감소합니다. 또 $\left(\dfrac12\right)^{x}=2^{-x}$ 이므로 $y=2^{x}$ 과 $y=\left(\dfrac12\right)^{x}$ 의 그래프는 <b>$y$ 축에 대하여 대칭</b>이에요.</p></div>
<h3>평행이동과 대칭이동</h3>
<ul>
<li>$y=a^{x-m}+n$: $y=a^{x}$ 를 $x$ 축 방향으로 $m$, $y$ 축 방향으로 $n$ 만큼 평행이동. 점근선은 $y=n$, 치역은 $\{y\mid y\gt n\}$, 점 $(m,\ n+1)$ 을 지나요.</li>
<li>$y=-a^{x}$: $x$ 축에 대하여 대칭. $y=a^{-x}$: $y$ 축에 대하여 대칭. $y=-a^{-x}$: 원점에 대하여 대칭.</li>
</ul>
<h3>대소 비교와 최대·최소</h3>
<ul>
<li>밑이 같으면 지수끼리 비교합니다. $a\gt 1$ 이면 지수가 클수록 크고, $0\lt a\lt 1$ 이면 지수가 클수록 작아요.</li>
<li>밑이 다르면 먼저 <b>밑을 같게</b> 맞춰요. (예: $4=2^{2},\ 8=2^{3}$)</li>
<li>닫힌구간 $[p,\ q]$ 에서 증가함수는 $x=p$ 에서 최솟값, $x=q$ 에서 최댓값, 감소함수는 반대예요.</li>
</ul>
` +
    ex(1, r`$2^{\frac12},\ 4^{\frac13},\ 8^{\frac14}$ 의 크기를 비교하시오.`,
      [r`밑을 2 로 같게 맞춥니다: $4^{\frac13}=2^{\frac23},\ 8^{\frac14}=2^{\frac34}$`, r`지수를 통분하면 $\dfrac12=\dfrac{6}{12},\ \dfrac23=\dfrac{8}{12},\ \dfrac34=\dfrac{9}{12}$ 이므로 $\dfrac12\lt\dfrac23\lt\dfrac34$`, r`밑 $2\gt 1$ 인 지수함수는 증가하므로 $2^{\frac12}\lt 4^{\frac13}\lt 8^{\frac14}$`],
      r`$2^{\frac12}\lt 4^{\frac13}\lt 8^{\frac14}$`) +
    ex(2, r`함수 $y=3^{x-1}+2$ 의 그래프의 점근선의 방정식과 $y$ 절편을 구하시오.`,
      [r`$y=3^{x}$ 을 $x$ 축 방향으로 1, $y$ 축 방향으로 2 만큼 평행이동한 그래프이므로 점근선은 $y=2$`, r`$x=0$ 을 대입하면 $y=3^{-1}+2=\dfrac13+2=\dfrac73$`],
      r`점근선 $y=2$, $y$ 절편 $\dfrac73$`) +
    ex(3, r`$-2\le x\le 3$ 에서 함수 $y=\left(\dfrac12\right)^{x}$ 의 최댓값과 최솟값을 구하시오.`,
      [r`밑 $\dfrac12$ 이 1 보다 작으므로 감소함수예요.`, r`최댓값은 $x=-2$ 일 때 $\left(\dfrac12\right)^{-2}=4$, 최솟값은 $x=3$ 일 때 $\left(\dfrac12\right)^{3}=\dfrac18$`],
      r`최댓값 $4$, 최솟값 $\dfrac18$`) +
    warn([
      r`$y=a^{x}$ 에서 $a\gt 0,\ a\ne 1$ 이라는 조건을 빠뜨리지 마세요. $a=1$ 이면 그냥 상수 $y=1$ 이에요.`,
      r`$0\lt a\lt 1$ 일 때 감소함수인데 증가한다고 착각해서 대소 관계를 뒤집지 않는 실수가 많아요.`,
      r`평행이동한 함수 $y=a^{x-m}+n$ 의 치역은 $y\gt n$ 이에요. $y\gt 0$ 이라고 쓰면 틀려요.`
    ]);
  const t0 = r`지수함수 문제의 시작은 "점 $(0,\ 1)$ 과 점근선"이에요. 평행이동된 식은 $(0,1)\to(m,\ n+1)$, 점근선 $y=0\to y=n$ 으로 두 가지만 옮기면 그래프가 그려져요. 밑이 서로 다른 수를 비교할 때는 먼저 같은 밑(보통 2 나 3)으로 바꾸세요.`;

  /* ───────── 1. 로그함수의 그래프와 성질 ───────── */
  const s1 = r`<p class="lead-line">로그함수 $y=\log_a x$ 는 지수함수 $y=a^{x}$ 의 <b>역함수</b>예요. 그래서 지수함수의 성질을 "가로·세로를 바꿔" 읽으면 로그함수의 성질이 됩니다.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>로그함수</b>: $a\gt 0,\ a\ne 1$ 일 때, $y=\log_a x$ 꼴의 함수. $y=\log_a x\iff x=a^{y}$ 예요.</li>
<li>정의역은 <b>양의 실수</b> $\{x\mid x\gt 0\}$, 치역은 실수 전체입니다.</li>
<li>그래프는 항상 점 $(1,\ 0)$ 과 점 $(a,\ 1)$ 을 지나요. ($\log_a 1=0,\ \log_a a=1$)</li>
<li><b>점근선</b>은 $y$ 축($x=0$)이에요.</li>
</ul></div>
<div class="formula">$$a\gt 1:\ \text{증가함수}\qquad 0\lt a\lt 1:\ \text{감소함수}\qquad y=a^{x}\ \text{와}\ y=\log_a x\ \text{는 직선 }y=x\text{ 에 대하여 대칭}$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>역함수의 그래프는 원래 함수를 직선 $y=x$ 에 대해 접어 놓은 모양이에요. 지수함수가 지나는 점 $(0,\ 1),\ (1,\ a)$ 의 가로·세로를 바꾸면 $(1,\ 0),\ (a,\ 1)$ 이 되고, 지수함수의 치역 $y\gt 0$ 이 로그함수의 정의역 $x\gt 0$ 이 돼요. 점근선 $y=0$ 도 $x=0$ 으로 바뀌고요. 또 $y=\log_{\frac1a}x=-\log_a x$ 이므로 밑이 역수인 두 로그함수의 그래프는 $x$ 축에 대하여 대칭입니다.</p></div>
<h3>평행이동</h3>
<ul>
<li>$y=\log_a(x-m)+n$: $y=\log_a x$ 를 $x$ 축 방향으로 $m$, $y$ 축 방향으로 $n$ 만큼 평행이동. 점근선은 $x=m$, 정의역은 $\{x\mid x\gt m\}$, 점 $(m+1,\ n)$ 을 지나요.</li>
</ul>
<h3>대소 비교와 역함수</h3>
<ul>
<li>밑이 같은 로그는 진수끼리 비교: $a\gt 1$ 이면 진수가 클수록 크고, $0\lt a\lt 1$ 이면 진수가 클수록 작아요.</li>
<li>정수와 비교할 때는 $2=\log_2 4$ 처럼 정수를 로그로 바꿔 보세요.</li>
<li>지수함수의 역함수 구하기: $y=a^{x-m}+n$ 에서 $x$ 와 $y$ 를 바꾼 뒤 $y$ 에 대해 풀면 $y=m+\log_a(x-n)$ 이에요.</li>
</ul>
` +
    ex(1, r`$\log_2 3,\ \log_2 5,\ 2$ 의 크기를 비교하시오.`,
      [r`$2=\log_2 4$ 로 바꿉니다.`, r`밑 $2\gt 1$ 이므로 진수가 클수록 커요: $3\lt 4\lt 5$ 에서 $\log_2 3\lt\log_2 4\lt\log_2 5$`],
      r`$\log_2 3\lt 2\lt\log_2 5$`) +
    ex(2, r`함수 $y=\log_3(x-2)+1$ 의 정의역, 점근선, 그리고 $x=5$ 일 때의 함숫값을 구하시오.`,
      [r`진수 조건 $x-2\gt 0$ 에서 정의역은 $\{x\mid x\gt 2\}$, 점근선은 $x=2$`, r`$x=5$ 이면 $y=\log_3 3+1=1+1=2$`],
      r`정의역 $x\gt 2$, 점근선 $x=2$, 함숫값 $2$`) +
    ex(3, r`함수 $f(x)=2^{x-1}+3$ 의 역함수를 $g(x)$ 라 할 때 $g(11)$ 의 값을 구하시오.`,
      [r`$y=2^{x-1}+3$ 에서 $x$ 와 $y$ 를 바꾸면 $x=2^{y-1}+3$, 즉 $2^{y-1}=x-3$`, r`$y-1=\log_2(x-3)$ 이므로 $g(x)=1+\log_2(x-3)$`, r`$g(11)=1+\log_2 8=1+3=4$`],
      r`$4$`) +
    ex(4, r`$\dfrac14\le x\le 8$ 에서 함수 $y=\log_{\frac12}x$ 의 최댓값과 최솟값을 구하시오.`,
      [r`밑 $\dfrac12$ 은 1 보다 작으므로 감소함수예요.`, r`최댓값은 $x=\dfrac14$ 일 때 $\log_{\frac12}\dfrac14=2$, 최솟값은 $x=8$ 일 때 $\log_{\frac12}8=-3$`],
      r`최댓값 $2$, 최솟값 $-3$`) +
    warn([
      r`로그의 <b>진수 조건</b>($x\gt 0$)을 잊고 정의역을 실수 전체로 쓰는 실수가 많아요. $y=\log_a(x-m)$ 이면 $x\gt m$ 이에요.`,
      r`점 $(a,\ 1)$ 과 $(1,\ 0)$ 을 지난다는 사실을 거꾸로 외우지 마세요. 지수함수의 점 $(1,\ a),\ (0,\ 1)$ 의 가로·세로를 바꾼 거예요.`,
      r`역함수를 구한 뒤 정의역(원래 함수의 치역)을 확인하지 않는 실수. $f(x)=2^{x-1}+3$ 의 치역이 $y\gt 3$ 이니 $g$ 의 정의역은 $x\gt 3$ 이에요.`
    ]);
  const t1 = r`로그함수의 그래프는 "점근선 $x=m$ 과 점 $(m+1,\ n)$" 두 개만 잡으면 그릴 수 있어요. 밑이 1 보다 작은 로그는 $-\log_{\text{(역수)}}$ 로 바꿔 증가함수로 만들면 계산이 쉬워져요. 예: $\log_{\frac12}x=-\log_2 x$.`;

  /* ───────── 2. 지수·로그 방정식 ───────── */
  const s2 = r`<p class="lead-line">지수·로그 방정식은 결국 네 가지 모양으로 정리돼요: ① 밑을 같게 → 지수(진수) 비교, ② 치환($t=a^{x}$), ③ 치환($t=\log_a x$), ④ 진수 조건으로 해 걸러내기.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>밑이 같은 지수방정식</b>: $a^{f(x)}=a^{g(x)}\iff f(x)=g(x)$ (단, $a\gt 0,\ a\ne 1$)</li>
<li><b>밑이 같은 로그방정식</b>: $\log_a f(x)=\log_a g(x)\iff f(x)=g(x)$ (단, $f(x)\gt 0,\ g(x)\gt 0$)</li>
<li><b>치환</b>: $a^{x}=t\ (t\gt 0)$ 으로 놓으면 $a^{2x}=t^{2}$ 이므로 이차방정식이 돼요. $\log_a x=t$ 로 놓아도 마찬가지예요.</li>
</ul></div>
<div class="formula">$$\log_a A+\log_a B=\log_a AB,\qquad \log_a A-\log_a B=\log_a\frac AB,\qquad n\log_a A=\log_a A^{n}$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a\gt 0,\ a\ne 1$ 인 지수함수와 로그함수는 일대일함수예요. 출력이 같으면 입력도 같다는 뜻이라, 밑만 같게 맞추면 지수끼리(진수끼리) 같다고 쓸 수 있어요. 한편 치환할 때 $t=a^{x}$ 는 항상 양수이므로 이차방정식에서 나온 $t\le 0$ 인 해는 버려야 하고, 로그방정식은 처음 식의 진수가 양수인지 확인해야 해요(식을 하나로 합치는 과정에서 진수 조건이 사라지기 때문이에요).</p></div>
<h3>풀이 순서</h3>
<ol>
<li>식에 로그가 있으면 먼저 <b>진수 조건과 밑 조건</b>을 적는다.</li>
<li>밑을 같게 맞춘다(또는 치환할 대상을 찾는다).</li>
<li>방정식을 푼다.</li>
<li>구한 해가 진수 조건·$t\gt 0$ 조건에 맞는지 확인한다.</li>
</ol>
` +
    ex(1, r`방정식 $2^{x+1}=32$ 를 푸시오.`,
      [r`$32=2^{5}$ 이므로 $2^{x+1}=2^{5}$`, r`밑이 같으므로 $x+1=5$`],
      r`$x=4$`) +
    ex(2, r`방정식 $9^{x}-4\cdot 3^{x}+3=0$ 을 푸시오.`,
      [r`$9^{x}=(3^{x})^{2}$ 이므로 $3^{x}=t\ (t\gt 0)$ 으로 놓으면 $t^{2}-4t+3=0$`, r`$(t-1)(t-3)=0$ 에서 $t=1$ 또는 $t=3$ (둘 다 양수)`, r`$3^{x}=1$ 에서 $x=0$, $3^{x}=3$ 에서 $x=1$`],
      r`$x=0$ 또는 $x=1$`) +
    ex(3, r`방정식 $\log_3(x-1)+\log_3(x+1)=1$ 을 푸시오.`,
      [r`진수 조건: $x-1\gt 0,\ x+1\gt 0$ 에서 $x\gt 1$`, r`$\log_3(x-1)(x+1)=\log_3 3$ 이므로 $x^{2}-1=3$, $x^{2}=4$, $x=\pm 2$`, r`$x\gt 1$ 이므로 $x=-2$ 는 버립니다.`],
      r`$x=2$`) +
    ex(4, r`방정식 $(\log_2 x)^{2}-3\log_2 x+2=0$ 을 푸시오.`,
      [r`진수 조건 $x\gt 0$. $\log_2 x=t$ 로 놓으면 $t^{2}-3t+2=0$, $(t-1)(t-2)=0$`, r`$t=1$ 이면 $x=2$, $t=2$ 이면 $x=4$ (둘 다 $x\gt 0$)`],
      r`$x=2$ 또는 $x=4$`) +
    warn([
      r`로그방정식을 풀고 <b>진수 조건 확인</b>을 안 해서 가짜 해(위 예시 3 의 $x=-2$)를 답에 쓰는 실수.`,
      r`$a^{x}=t$ 로 치환한 뒤 $t$ 의 범위($t\gt 0$)를 빼먹는 실수. 이차방정식의 해가 음수이면 그 해는 버려요.`,
      r`$\log_a(A+B)$ 를 $\log_a A+\log_a B$ 로 쪼개는 실수. 합의 로그는 쪼개지지 않아요.`
    ]);
  const t2 = r`지수방정식에서 $4^{x},\ 9^{x},\ 2^{2x}$ 처럼 밑이 제곱 관계이면 십중팔구 치환 문제예요. 로그방정식은 "진수 조건 → 합치기 → 풀기 → 검산" 순서를 습관으로 만들어 두면 감점을 막을 수 있어요.`;

  /* ───────── 3. 지수·로그 부등식 ───────── */
  const s3 = r`<p class="lead-line">부등식은 방정식과 같은 방법으로 풀되, <b>밑이 1 보다 작으면 부등호 방향이 바뀐다</b>는 점 하나만 조심하면 돼요. 로그부등식은 진수 조건까지 함께 챙깁니다.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li>$a\gt 1$ 일 때: $a^{f(x)}\lt a^{g(x)}\iff f(x)\lt g(x)$ (방향 유지)</li>
<li>$0\lt a\lt 1$ 일 때: $a^{f(x)}\lt a^{g(x)}\iff f(x)\gt g(x)$ (방향 반대)</li>
<li>$a\gt 1$ 일 때: $\log_a f(x)\lt\log_a g(x)\iff 0\lt f(x)\lt g(x)$</li>
<li>$0\lt a\lt 1$ 일 때: $\log_a f(x)\lt\log_a g(x)\iff f(x)\gt g(x)\gt 0$</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a\gt 1$ 이면 지수함수·로그함수가 증가하니까, 입력의 크기 순서와 출력의 크기 순서가 같아요. $0\lt a\lt 1$ 이면 감소하니까 순서가 뒤집혀요. 예를 들어 $\left(\dfrac12\right)^{2}=\dfrac14$ 이 $\left(\dfrac12\right)^{3}=\dfrac18$ 보다 큰 것처럼, 지수가 클수록 값이 작아지거든요. 로그부등식에서는 진수가 양수여야 하므로 "작은 쪽 진수가 0 보다 크다"는 조건이 따라붙어요.</p></div>
<h3>풀이 순서</h3>
<ol>
<li>로그가 있으면 진수 조건을 먼저 적는다.</li>
<li>밑이 같도록 정리한다. (로그는 양변을 $\log_a(\ \ )$ 꼴 하나씩으로 만든다.)</li>
<li>밑이 1 보다 큰지 작은지 보고 부등호 방향을 결정한다.</li>
<li>구한 범위와 진수 조건의 <b>공통부분</b>이 답이다.</li>
</ol>
` +
    ex(1, r`부등식 $2^{x-1}\gt 8$ 을 푸시오.`,
      [r`$8=2^{3}$ 이므로 $2^{x-1}\gt 2^{3}$`, r`밑 $2\gt 1$ 이므로 방향 유지: $x-1\gt 3$`],
      r`$x\gt 4$`) +
    ex(2, r`부등식 $\left(\dfrac13\right)^{x}\ge\dfrac{1}{27}$ 을 푸시오.`,
      [r`$\dfrac1{27}=\left(\dfrac13\right)^{3}$ 이므로 $\left(\dfrac13\right)^{x}\ge\left(\dfrac13\right)^{3}$`, r`밑 $\dfrac13$ 은 1 보다 작으므로 방향 반대: $x\le 3$`],
      r`$x\le 3$`) +
    ex(3, r`부등식 $\log_2(x-1)\lt 3$ 을 푸시오.`,
      [r`진수 조건: $x-1\gt 0$, 즉 $x\gt 1$`, r`$3=\log_2 8$ 이므로 $\log_2(x-1)\lt\log_2 8$. 밑 $2\gt 1$ 이므로 $x-1\lt 8$, $x\lt 9$`, r`공통부분: $1\lt x\lt 9$`],
      r`$1\lt x\lt 9$`) +
    ex(4, r`부등식 $\log_{\frac12}(x-2)\ge -2$ 를 푸시오.`,
      [r`진수 조건: $x\gt 2$`, r`$-2=\log_{\frac12}4$ 이므로 $\log_{\frac12}(x-2)\ge\log_{\frac12}4$. 밑이 1 보다 작으므로 방향 반대: $x-2\le 4$, $x\le 6$`, r`공통부분: $2\lt x\le 6$`],
      r`$2\lt x\le 6$`) +
    ex(5, r`부등식 $4^{x}-6\cdot 2^{x}+8\lt 0$ 을 푸시오.`,
      [r`$2^{x}=t\ (t\gt 0)$ 으로 놓으면 $t^{2}-6t+8\lt 0$, $(t-2)(t-4)\lt 0$ 에서 $2\lt t\lt 4$`, r`$2\lt 2^{x}\lt 4$ 이므로 $2^{1}\lt 2^{x}\lt 2^{2}$, 밑이 2 이므로 $1\lt x\lt 2$`],
      r`$1\lt x\lt 2$`) +
    ex(6, r`부등식 $\log_2 x+\log_2(x-2)\le 3$ 을 푸시오.`,
      [r`진수 조건: $x\gt 0$ 이고 $x-2\gt 0$ 이므로 $x\gt 2$`, r`$\log_2 x(x-2)\le\log_2 8$ 이므로 $x(x-2)\le 8$, $x^{2}-2x-8\le 0$, $(x-4)(x+2)\le 0$ 에서 $-2\le x\le 4$`, r`공통부분: $2\lt x\le 4$`],
      r`$2\lt x\le 4$`) +
    warn([
      r`밑이 $\dfrac12,\ \dfrac13$ 처럼 1 보다 작은데 부등호 방향을 그대로 두는 실수가 가장 많아요.`,
      r`로그부등식에서 진수 조건과의 <b>공통부분</b>을 구하지 않고, 부등식만 풀고 끝내는 실수.`,
      r`$a^{x}=t$ 로 치환한 뒤 $t$ 의 범위로 답을 쓰고 $x$ 의 범위로 되돌리지 않는 실수. 마지막에 $x$ 로 돌아와야 해요.`
    ]);
  const t3 = r`부등식에서 가장 큰 실수 원인은 방향입니다. 풀기 전에 밑에 동그라미를 치고 "1 보다 크다/작다"를 한 번 확인하세요. 답은 항상 "푼 범위 ∩ 진수 조건"이에요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'expfn', no: 2, part: '대수', title: '지수함수와 로그함수',
    summary: '지수함수·로그함수의 그래프와 성질, 지수·로그 방정식과 부등식',
    sections: [
      { title: '지수함수의 그래프와 성질', body: s0, tip: t0 },
      { title: '로그함수의 그래프와 성질', body: s1, tip: t1 },
      { title: '지수·로그 방정식', body: s2, tip: t2 },
      { title: '지수·로그 부등식', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`함수 $f(x)=a^{x}$ 의 그래프가 점 $(2,\ 9)$ 를 지날 때 $f(-1)$ 의 값을 구하시오. (단, $a\gt 0,\ a\ne 1$)`,
        a: r`<p>$a^{2}=9$ 이고 $a\gt 0$ 이므로 $a=3$. 따라서 $f(-1)=3^{-1}=\dfrac13$</p><p><strong>답: $\dfrac13$</strong></p>` },
      { q: r`$-1\le x\le 2$ 에서 함수 $y=2^{x+1}-3$ 의 최댓값과 최솟값의 합을 구하시오.`,
        a: r`<p>밑 $2\gt 1$ 이므로 증가함수예요. 최댓값은 $x=2$ 일 때 $2^{3}-3=5$, 최솟값은 $x=-1$ 일 때 $2^{0}-3=-2$.</p><p>합은 $5+(-2)=3$</p><p><strong>답: $3$</strong></p>` },
      { q: r`함수 $y=\log_2 x$ 의 그래프를 $x$ 축의 방향으로 $3$, $y$ 축의 방향으로 $-1$ 만큼 평행이동한 그래프가 점 $(7,\ k)$ 를 지날 때 $k$ 의 값을 구하시오.`,
        a: r`<p>평행이동한 함수는 $y=\log_2(x-3)-1$ 이에요. $x=7$ 을 대입하면 $k=\log_2 4-1=2-1=1$</p><p><strong>답: $1$</strong></p>` },
      { q: r`방정식 $4^{x}-5\cdot 2^{x}+4=0$ 을 푸시오.`,
        a: r`<p>$2^{x}=t\ (t\gt 0)$ 으로 놓으면 $t^{2}-5t+4=0$, $(t-1)(t-4)=0$ 에서 $t=1$ 또는 $t=4$.</p><p>$2^{x}=1$ 에서 $x=0$, $2^{x}=4$ 에서 $x=2$</p><p><strong>답: $x=0$ 또는 $x=2$</strong></p>` },
      { q: r`방정식 $\log_2(x+1)+\log_2(x-1)=3$ 을 푸시오.`,
        a: r`<p>진수 조건: $x\gt 1$. $\log_2(x+1)(x-1)=\log_2 8$ 에서 $x^{2}-1=8$, $x^{2}=9$, $x=\pm 3$.</p><p>$x\gt 1$ 이므로 $x=3$</p><p><strong>답: $x=3$</strong></p>` },
      { q: r`부등식 $\log_{\frac12}(x-2)\ge -2$ 를 푸시오.`,
        a: r`<p>진수 조건: $x\gt 2$. $-2=\log_{\frac12}4$ 이고 밑이 1 보다 작으므로 $x-2\le 4$, 즉 $x\le 6$.</p><p>공통부분: $2\lt x\le 6$</p><p><strong>답: $2\lt x\le 6$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* 그래프 SVG: 계산된 좌표만 사용 */
  const f1 = function (v) { return (Math.round(v * 10) / 10).toString(); };
  const curve = function (fn, a, b, px, py, sx, sy, color, ymax) {
    const segs = [];
    let cur = [];
    const n = 200;
    for (let i = 0; i <= n; i++) {
      const t = a + (b - a) * i / n;
      const v = fn(t);
      if (Math.abs(v) > ymax) { if (cur.length > 1) segs.push(cur); cur = []; continue; }
      cur.push(f1(px + t * sx) + ',' + f1(py - v * sy));
    }
    if (cur.length > 1) segs.push(cur);
    return segs.map(function (s) { return '<polyline points="' + s.join(' ') + '" fill="none" stroke="' + color + '" stroke-width="2"/>'; }).join('');
  };
  const svgSinCos = function () {
    const px = 30, py = 80, sx = 280 / (2 * Math.PI), sy = 50;
    let s = '<svg viewBox="0 0 340 160" width="100%" style="max-width:420px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor">';
    s += '<g stroke="currentColor" stroke-width="1.2"><line x1="22" y1="80" x2="332" y2="80"/><line x1="30" y1="14" x2="30" y2="148"/></g>';
    s += '<g stroke="currentColor" stroke-width="0.5" opacity="0.3" stroke-dasharray="3 3"><line x1="30" y1="30" x2="310" y2="30"/><line x1="30" y1="130" x2="310" y2="130"/></g>';
    [[0.5, 'π/2'], [1, 'π'], [1.5, '3π/2'], [2, '2π']].forEach(function (p) {
      const x = f1(px + p[0] * Math.PI * sx);
      s += '<line x1="' + x + '" y1="76" x2="' + x + '" y2="84" stroke="currentColor"/><text x="' + x + '" y="96" text-anchor="middle" opacity="0.7">' + p[1] + '</text>';
    });
    s += '<text x="22" y="34" text-anchor="end" opacity="0.7">1</text><text x="22" y="134" text-anchor="end" opacity="0.7">-1</text><text x="324" y="76">x</text>';
    s += curve(Math.sin, 0, 2 * Math.PI, px, py, sx, sy, '#3b5bdb', 5);
    s += curve(Math.cos, 0, 2 * Math.PI, px, py, sx, sy, '#e8590c', 5);
    s += '<text x="78" y="22" fill="#3b5bdb" font-size="12">y=sin x</text><text x="150" y="146" fill="#e8590c" font-size="12">y=cos x</text></svg>';
    return s;
  };
  const svgTan = function () {
    const px = 170, py = 80, sx = 80, sy = 22;
    let s = '<svg viewBox="0 0 340 160" width="100%" style="max-width:420px;display:block;margin:12px auto" role="img" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor">';
    s += '<g stroke="currentColor" stroke-width="1.2"><line x1="14" y1="80" x2="332" y2="80"/><line x1="170" y1="8" x2="170" y2="152"/></g>';
    [-1, 1].forEach(function (k) {
      const x = f1(px + k * (Math.PI / 2) * sx);
      s += '<line x1="' + x + '" y1="8" x2="' + x + '" y2="152" stroke="#e03131" stroke-width="1" stroke-dasharray="4 3"/>';
      s += '<text x="' + x + '" y="96" text-anchor="middle" opacity="0.7">' + (k < 0 ? '-π/2' : 'π/2') + '</text>';
    });
    s += '<text x="324" y="76">x</text>';
    s += curve(Math.tan, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01, px, py, sx, sy, '#3b5bdb', 3.2);
    s += '<text x="196" y="22" fill="#3b5bdb" font-size="12">y=tan x</text></svg>';
    return s;
  };

  /* ───────── 0. 일반각과 호도법 ───────── */
  const s0 = r`<p class="lead-line">각을 "회전한 양"으로 생각하면 $360^\circ$ 보다 큰 각, 음수인 각도 모두 다룰 수 있어요. 그리고 각을 도($^\circ$) 대신 "호의 길이"로 재는 방법이 <b>호도법(라디안)</b>입니다.</p>
<div class="def"><strong class="label">일반각</strong>
<ul>
<li><b>시초선</b>: 각을 재기 시작하는 반직선 $OX$, <b>동경</b>: 회전해서 도착한 반직선 $OP$</li>
<li>동경이 시계 반대 방향으로 돌면 <b>양의 각</b>, 시계 방향으로 돌면 <b>음의 각</b></li>
<li>동경 $OP$ 가 나타내는 각 중 하나를 $\alpha^\circ$ 라 하면 모든 각(일반각)은 $$360^\circ\times n+\alpha^\circ\quad(n\text{은 정수})$$</li>
<li>$\theta$ 가 속한 사분면 = 동경이 놓이는 사분면. $360^\circ\times n$ 은 한 바퀴씩 더 도는 것이라 동경의 위치는 그대로예요.</li>
</ul></div>
<div class="def"><strong class="label">호도법</strong>
<ul>
<li>반지름이 $r$ 인 원에서 호의 길이가 $r$ 인 부채꼴의 중심각의 크기를 <b>1 라디안(rad)</b> 이라 해요.</li>
<li>한 바퀴는 호의 길이가 $2\pi r$ 이므로 $2\pi$ 라디안 $=360^\circ$</li>
</ul></div>
<div class="formula">$$\pi\text{ rad}=180^\circ,\qquad 1\text{ rad}=\frac{180^\circ}{\pi},\qquad 1^\circ=\frac{\pi}{180}\text{ rad}$$</div>
<table style="border-collapse:collapse;margin:8px 0;text-align:center"><tr><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">도</th><td style="border:1px solid #cbd5e1;padding:4px 10px">$30^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$45^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$60^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$90^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$120^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$135^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$150^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$180^\circ$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$360^\circ$</td></tr>
<tr><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">라디안</th><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\pi}{6}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\pi}{4}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\pi}{3}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\pi}{2}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{2\pi}{3}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{3\pi}{4}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{5\pi}{6}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\pi$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$2\pi$</td></tr></table>
<div class="why"><strong class="label">왜 라디안을 쓸까?</strong>
<p>호도법에서는 중심각 $\theta$(라디안)와 호의 길이가 단순한 비례 관계가 돼요. 반지름 $r$, 중심각 $\theta$ 인 부채꼴의 호의 길이 $l$ 은 "한 바퀴($2\pi$)에서 $\theta$ 만큼의 비율"이므로 $l=2\pi r\times\dfrac{\theta}{2\pi}=r\theta$ 이고, 넓이도 $S=\pi r^2\times\dfrac{\theta}{2\pi}=\dfrac12 r^2\theta$ 로 아주 간단해집니다. 도($^\circ$)를 쓰면 $\dfrac{\pi}{180}$ 이 계속 따라붙어요. 또 미적분에서 삼각함수를 미분할 때도 라디안이어야 식이 깔끔해져서, 수학에서는 라디안이 기본 단위예요.</p></div>
<div class="formula">$$l=r\theta,\qquad S=\frac12 r^2\theta=\frac12 rl\qquad(\theta\text{는 라디안})$$</div>
${ex(1, r`$750^\circ$ 를 $360^\circ\times n+\alpha^\circ\ (0^\circ\le\alpha^\circ\lt360^\circ)$ 꼴로 나타내고, 어느 사분면의 각인지 구하시오.`, [r`$750=360\times2+30$ 이므로 $750^\circ=360^\circ\times2+30^\circ$`, r`동경의 위치는 $30^\circ$ 와 같으므로 제 1 사분면`], r`$360^\circ\times2+30^\circ$, 제 1 사분면`)}
${ex(2, r`$\dfrac{7\pi}{6}$ 를 도로, $-135^\circ$ 를 라디안으로 나타내시오.`, [r`$\dfrac{7\pi}{6}=\dfrac{7\times180^\circ}{6}=210^\circ$`, r`$-135^\circ=-135\times\dfrac{\pi}{180}=-\dfrac{3\pi}{4}$`], r`$210^\circ,\ -\dfrac{3\pi}{4}$`)}
${ex(3, r`반지름이 $6$ 이고 중심각이 $\dfrac{\pi}{3}$ 인 부채꼴의 호의 길이와 넓이를 구하시오.`, [r`$l=r\theta=6\times\dfrac{\pi}{3}=2\pi$`, r`$S=\dfrac12 rl=\dfrac12\times6\times2\pi=6\pi$`], r`호의 길이 $2\pi$, 넓이 $6\pi$`)}
${warn([r`호도법에서 단위 "라디안"은 보통 생략해요. $\sin\dfrac{\pi}{6}$ 의 $\dfrac{\pi}{6}$ 은 $30^\circ$ 가 아니라 "$\dfrac{\pi}{6}$ 라디안($=30^\circ$)"이에요. 그래도 $\pi=180$ 을 대입해 계산하면 안 됩니다. $\pi$ 는 약 $3.14$ 인 수이면서 $180^\circ$ 를 뜻하는 기호예요.`, r`$l=r\theta$, $S=\dfrac12r^2\theta$ 는 $\theta$ 가 <b>라디안일 때만</b> 성립합니다. 도($^\circ$)로 주어지면 먼저 라디안으로 바꿔요.`, r`음의 각 $-30^\circ$ 와 $330^\circ$ 는 같은 동경(같은 사분면)이지만 <b>같은 각은 아니에요</b>. 일반각으로는 $330^\circ=-30^\circ+360^\circ$ 로 표현이 같아요.`])}`;
  const t0 = r`<p>① 일반각은 "$360^\circ\times n+\alpha$" 꼴로 쓰면 사분면 판정이 쉬워요. 큰 각이 나오면 $360$ 으로 나눠 나머지만 보세요(음수는 $360$ 을 더해 양수로).</p>
<p>② $\dfrac{\pi}{6},\ \dfrac{\pi}{4},\ \dfrac{\pi}{3},\ \dfrac{\pi}{2},\ \pi$ 는 표를 외우기보다 "$\pi=180^\circ$"에서 바로 나누어 계산하세요: $\dfrac{\pi}{3}=\dfrac{180^\circ}{3}=60^\circ$.</p>
<p>③ 부채꼴 문제는 $S=\dfrac12rl$ 이 가장 빠릅니다. 둘레가 주어지면 $2r+l$ 도 함께 떠올리세요.</p>`;

  /* ───────── 1. 삼각함수의 뜻 ───────── */
  const s1 = r`<p class="lead-line">각 $\theta$ 의 동경이 지나는 점 $P(x,\,y)$ 의 좌표를 이용해 $\sin\theta,\ \cos\theta,\ \tan\theta$ 를 정의합니다. 직각삼각형의 삼각비를 "모든 각"으로 넓힌 것이에요.</p>
<div class="def"><strong class="label">삼각함수의 정의</strong>
<p>원점 $O$ 를 중심으로 하는 원 위의 점 $P(x,\,y)$ 와 $\overline{OP}=r=\sqrt{x^2+y^2}\ (r\gt0)$, 시초선 $OX$ 에서 동경 $OP$ 까지의 각 $\theta$ 에 대하여</p></div>
<div class="formula">$$\sin\theta=\frac{y}{r},\qquad \cos\theta=\frac{x}{r},\qquad \tan\theta=\frac{y}{x}\ (x\ne0)$$</div>
<ul>
<li>$r=1$ 인 <b>단위원</b>에서는 $P(\cos\theta,\ \sin\theta)$ 입니다. 그래서 $\cos\theta$ 는 점 $P$ 의 $x$ 좌표, $\sin\theta$ 는 $y$ 좌표예요.</li>
<li>$\tan\theta$ 는 동경의 <b>기울기</b>입니다. $\theta=\dfrac{\pi}{2}+n\pi$ 일 때는 $x=0$ 이라 정의되지 않아요.</li>
<li>값의 범위: $-1\le\sin\theta\le1,\ -1\le\cos\theta\le1$, $\tan\theta$ 는 모든 실수 값.</li>
</ul>
<div class="why"><strong class="label">왜 $r$ 로 나눌까?</strong>
<p>점 $P$ 를 동경 위에서 어디에 잡든 $\dfrac{y}{r},\ \dfrac{x}{r}$ 는 닮음비 때문에 항상 같은 값이에요. 그래서 각 $\theta$ 에만 의존하는 "함수"가 됩니다. $0\lt\theta\lt\dfrac{\pi}{2}$ 에서는 직각삼각형의 (높이)/(빗변), (밑변)/(빗변), (높이)/(밑변)과 똑같아서 중학교 삼각비를 확장한 셈이죠.</p></div>
<div class="def"><strong class="label">사분면별 부호</strong>
<table style="border-collapse:collapse;margin:8px 0;text-align:center"><tr><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">사분면</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">제 1</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">제 2</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">제 3</th><th style="border:1px solid #cbd5e1;padding:4px 12px;background:#f1f5f9">제 4</th></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px">$\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px">$\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px">$\tan\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$+$</td><td style="border:1px solid #cbd5e1;padding:4px 12px">$-$</td></tr></table>
<p>$\sin$ 은 $y$ 좌표, $\cos$ 은 $x$ 좌표, $\tan$ 은 $y$ 와 $x$ 의 몫이라서 부호가 위처럼 정해집니다. 기억법: 제 1 사분면은 모두(All) +, 제 2 는 sin, 제 3 은 tan, 제 4 는 cos 만 +.</p></div>
<div class="def"><strong class="label">자주 쓰는 각의 삼각함수 값</strong>
<table style="border-collapse:collapse;margin:8px 0;text-align:center"><tr><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\theta$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$0$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\frac{\pi}{6}$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\frac{\pi}{4}$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\frac{\pi}{3}$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\frac{\pi}{2}$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\pi$</th></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$0$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac12$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\sqrt2}{2}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\sqrt3}{2}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$1$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$0$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$1$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\sqrt3}{2}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\sqrt2}{2}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac12$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$0$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-1$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\tan\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$0$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\frac{\sqrt3}{3}$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$1$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\sqrt3$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">없음</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$0$</td></tr></table>
<p>$\sin$ 값은 $0,\ \frac12,\ \frac{\sqrt2}{2},\ \frac{\sqrt3}{2},\ 1$ 로 늘어나고, $\cos$ 값은 그 반대 순서예요. 큰 각의 값은 "기준각(동경과 $x$ 축이 이루는 예각)의 값 + 사분면의 부호"로 구합니다.</p></div>
${ex(1, r`점 $P(-3,\ 4)$ 가 각 $\theta$ 의 동경 위에 있을 때 $\sin\theta,\ \cos\theta,\ \tan\theta$ 의 값을 구하시오.`, [r`$r=\sqrt{(-3)^2+4^2}=5$`, r`$\sin\theta=\dfrac{4}{5},\ \cos\theta=\dfrac{-3}{5},\ \tan\theta=\dfrac{4}{-3}$`], r`$\sin\theta=\dfrac45,\ \cos\theta=-\dfrac35,\ \tan\theta=-\dfrac43$`)}
${ex(2, r`$\sin\theta\cos\theta\lt0$ 이고 $\tan\theta\lt0$ 이면 $\theta$ 는 어느 사분면의 각인가?`, [r`$\tan\theta\lt0$ 이면 제 2 또는 제 4 사분면`, r`$\sin\theta\cos\theta\lt0$ 이면 $\sin$ 과 $\cos$ 의 부호가 달라 제 2 또는 제 4 사분면`, r`두 조건 모두 같은 말이므로 두 사분면 모두 가능 — 여기에 $\cos\theta\gt0$ 이 추가되면 제 4 사분면`], r`제 2 또는 제 4 사분면 (추가 조건 $\cos\theta\gt0$ 이면 제 4 사분면)`)}
${ex(3, r`$\sin\dfrac{7\pi}{6},\ \cos\dfrac{7\pi}{6},\ \tan\dfrac{7\pi}{6}$ 의 값을 구하시오.`, [r`$\dfrac{7\pi}{6}=\pi+\dfrac{\pi}{6}$ 이므로 제 3 사분면, 기준각은 $\dfrac{\pi}{6}$`, r`제 3 사분면에서 $\sin\lt0,\ \cos\lt0,\ \tan\gt0$`, r`$\sin=-\dfrac12,\ \cos=-\dfrac{\sqrt3}{2},\ \tan=\dfrac{\sqrt3}{3}$`], r`$-\dfrac12,\ -\dfrac{\sqrt3}{2},\ \dfrac{\sqrt3}{3}$`)}
${warn([r`$\tan\theta=\dfrac{y}{x}$ 이므로 $x=0$ 일 때(동경이 $y$ 축 위) 정의되지 않아요. $\tan\dfrac{\pi}{2}=\infty$ 라고 쓰면 안 되고 "정의되지 않는다"가 맞아요.`, r`$r$ 은 항상 양수입니다. 점 $(-3,4)$ 에서 $r=-5$ 로 두면 부호가 모두 틀려요.`, r`$\sin\theta=\dfrac{y}{r}$ 에서 분자·분모를 거꾸로 쓰지 않도록: sin 은 세로(y), cos 은 가로(x)`])}`;
  const t1 = r`<p>① 좌표가 주어지면 먼저 $r=\sqrt{x^2+y^2}$ 부터 구하세요. 세 값 모두 $r$ 이 필요합니다.</p>
<p>② 큰 각의 값은 "기준각 → 사분면 부호"의 2단계로 구하면 실수가 없어요. 예) $\cos\dfrac{5\pi}{3}$: 기준각 $\dfrac{\pi}{3}$, 제 4 사분면에서 cos 은 $+$ 이므로 $\dfrac12$.</p>
<p>③ 부호 문제(예: $\sin\theta\cos\theta\lt0$)는 두 조건에 해당하는 사분면을 각각 구해 <b>공통부분</b>을 찾으세요.</p>`;

  /* ───────── 2. 삼각함수 사이의 관계 ───────── */
  const s2 = r`<p class="lead-line">$\sin\theta,\ \cos\theta,\ \tan\theta$ 는 서로 묶여 있어서, 하나만 알면 나머지를 구할 수 있어요. 핵심은 $\sin^2\theta+\cos^2\theta=1$ 한 줄입니다.</p>
<div class="formula">$$\tan\theta=\frac{\sin\theta}{\cos\theta},\qquad \sin^2\theta+\cos^2\theta=1$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>동경 위의 점 $P(x,y)$ 에서 $\sin\theta=\dfrac yr,\ \cos\theta=\dfrac xr$ 이므로 $\dfrac{\sin\theta}{\cos\theta}=\dfrac yx=\tan\theta$ 이고, $\sin^2\theta+\cos^2\theta=\dfrac{y^2+x^2}{r^2}=\dfrac{r^2}{r^2}=1$ 입니다. 단위원 위의 점 $(\cos\theta,\sin\theta)$ 가 원 $x^2+y^2=1$ 위에 있다는 말과 똑같아요.</p></div>
<div class="def"><strong class="label">변형해서 쓰기</strong>
<ul>
<li>$\sin^2\theta=1-\cos^2\theta,\quad \cos^2\theta=1-\sin^2\theta$</li>
<li>$(\sin\theta+\cos\theta)^2=1+2\sin\theta\cos\theta$, $(\sin\theta-\cos\theta)^2=1-2\sin\theta\cos\theta$</li>
<li>$1+\tan^2\theta=\dfrac{1}{\cos^2\theta}$</li>
</ul>
<p>"하나를 알 때 나머지 구하기"는 (1) $\sin^2+\cos^2=1$ 로 제곱값을 구하고, (2) <b>사분면으로 부호를 정하는</b> 순서로 해요.</p></div>
<div class="def"><strong class="label">각의 변환 (같은 값 찾기)</strong>
<table style="border-collapse:collapse;margin:8px 0;text-align:center"><tr><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">각</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\sin$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\cos$</th><th style="border:1px solid #cbd5e1;padding:4px 10px;background:#f1f5f9">$\tan$</th></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\tan\theta$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\pi-\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\tan\theta$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\pi+\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\tan\theta$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\dfrac{\pi}{2}-\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\dfrac{1}{\tan\theta}$</td></tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 10px">$\dfrac{\pi}{2}+\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$\cos\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\sin\theta$</td><td style="border:1px solid #cbd5e1;padding:4px 10px">$-\dfrac{1}{\tan\theta}$</td></tr></table>
<p><b>외우는 법</b>: $\pi\pm\theta$ (또는 $2\pi\pm\theta$)는 함수 이름이 그대로, $\dfrac{\pi}{2}\pm\theta$ 는 sin ↔ cos 로 바뀝니다. 부호는 $\theta$ 를 "작은 예각"이라 생각하고 그 각이 놓이는 사분면의 원래 함수 부호를 따라요.</p></div>
${ex(1, r`$\theta$ 가 제 2 사분면의 각이고 $\sin\theta=\dfrac35$ 일 때 $\cos\theta,\ \tan\theta$ 의 값을 구하시오.`, [r`$\cos^2\theta=1-\sin^2\theta=1-\dfrac{9}{25}=\dfrac{16}{25}$`, r`제 2 사분면에서 $\cos\theta\lt0$ 이므로 $\cos\theta=-\dfrac45$`, r`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}=\dfrac{3/5}{-4/5}=-\dfrac34$`], r`$\cos\theta=-\dfrac45,\ \tan\theta=-\dfrac34$`)}
${ex(2, r`$\sin\theta+\cos\theta=\dfrac13$ 일 때 $\sin\theta\cos\theta$ 와 $(\sin\theta-\cos\theta)^2$ 의 값을 구하시오.`, [r`양변을 제곱: $1+2\sin\theta\cos\theta=\dfrac19$`, r`$2\sin\theta\cos\theta=-\dfrac89$ 이므로 $\sin\theta\cos\theta=-\dfrac49$`, r`$(\sin\theta-\cos\theta)^2=1-2\sin\theta\cos\theta=1+\dfrac89=\dfrac{17}{9}$`], r`$-\dfrac49,\ \dfrac{17}{9}$`)}
${ex(3, r`$\sin\left(\dfrac{\pi}{2}+\theta\right)+\cos(\pi-\theta)+\sin(\pi+\theta)-\cos(-\theta)$ 를 간단히 하시오.`, [r`$\sin\left(\dfrac{\pi}{2}+\theta\right)=\cos\theta$, $\cos(\pi-\theta)=-\cos\theta$`, r`$\sin(\pi+\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$`, r`합: $\cos\theta-\cos\theta-\sin\theta-\cos\theta=-\sin\theta-\cos\theta$`], r`$-\sin\theta-\cos\theta$`)}
${warn([r`$\sin^2\theta$ 는 $(\sin\theta)^2$ 입니다. $\sin\theta^2$ 과 혼동하지 마세요.`, r`$\sin^2\theta+\cos^2\theta=1$ 은 <b>같은 각 $\theta$</b> 일 때만 성립해요. $\sin^2\alpha+\cos^2\beta$ 는 1 이 아닙니다.`, r`제곱근을 풀 때 $\cos\theta=\pm\dfrac45$ 에서 사분면으로 부호를 정하는 걸 잊기 쉬워요.`, r`$\dfrac{\pi}{2}-\theta$ 변환에서 $\tan$ 은 $\dfrac{1}{\tan\theta}$ 이지 $\cot$ 이 아니라는 것 — 부호 없이 역수가 됩니다.`])}`;
  const t2 = r`<p>① $\sin\theta\pm\cos\theta$ 가 주어지면 <b>제곱</b>해서 $\sin\theta\cos\theta$ 를 얻는 것이 기본 유형이에요. 세제곱($\sin^3\theta+\cos^3\theta$)도 곱셈공식 $a^3+b^3=(a+b)^3-3ab(a+b)$ 로 이어집니다.</p>
<p>② 각의 변환은 "$\dfrac{\pi}{2}$ 가 들어오면 sin ↔ cos, 아니면 이름 유지 + 부호만" 으로 기억하세요.</p>
<p>③ $\tan\theta=k$ 가 주어지면 분자·분모를 $\cos\theta$ 로 나눠 $\tan$ 에 관한 식으로 바꿔서 풀 수 있어요. 예) $\dfrac{2\sin\theta+\cos\theta}{\sin\theta-\cos\theta}=\dfrac{2\tan\theta+1}{\tan\theta-1}$.</p>`;

  /* ───────── 3. 삼각함수의 그래프 ───────── */
  const s3 = r`<p class="lead-line">삼각함수의 그래프는 "같은 모양이 계속 반복"되는 물결이에요. 반복되는 길이(주기), 위아래 폭(진폭), 어디서 시작하는지(평행이동)만 읽으면 어떤 삼각함수 그래프도 해석할 수 있습니다.</p>
<div class="def"><strong class="label">주기함수</strong>
<p>함수 $f$ 가 모든 실수 $x$ 에서 $f(x+p)=f(x)$ 를 만족하는 0 이 아닌 상수 $p$ 가 있을 때 $f$ 를 <b>주기함수</b>라 하고, 이런 $p$ 중 가장 작은 양수를 <b>주기</b>라 해요.</p></div>
<div class="def"><strong class="label">$y=\sin x,\ y=\cos x$ 의 성질</strong>
<ul>
<li>정의역: 실수 전체, 치역: $-1\le y\le1$, 주기: $2\pi$</li>
<li>$y=\sin x$ 의 그래프는 원점에 대칭(홀함수: $\sin(-x)=-\sin x$)</li>
<li>$y=\cos x$ 의 그래프는 $y$ 축에 대칭(짝함수: $\cos(-x)=\cos x$)</li>
<li>$\cos x$ 의 그래프는 $\sin x$ 의 그래프를 $x$ 축 방향으로 $-\dfrac{\pi}{2}$ 만큼 평행이동한 것이에요.</li>
</ul></div>
${svgSinCos()}
<div class="def"><strong class="label">$y=\tan x$ 의 성질</strong>
<ul>
<li>정의역: $x\ne\dfrac{\pi}{2}+n\pi$ ($n$ 은 정수), 치역: 실수 전체</li>
<li>주기: $\pi$, 그래프는 원점에 대칭, 점근선: 직선 $x=\dfrac{\pi}{2}+n\pi$</li>
</ul></div>
${svgTan()}
<div class="formula">$$y=a\sin(bx+c)+d\ \ (a\ne0,\ b\gt0):\quad \text{최댓값 }|a|+d,\ \text{최솟값 }-|a|+d,\ \text{주기 }\frac{2\pi}{b}$$
$$y=a\tan(bx+c)+d:\quad \text{주기 }\frac{\pi}{b},\ \text{최댓값·최솟값 없음}$$</div>
<div class="why"><strong class="label">왜 이렇게 될까?</strong>
<p>$a$ 는 그래프를 위아래로 $|a|$ 배 늘리니까 진폭이 $|a|$ 가 되고, $d$ 는 위아래로 $d$ 만큼 옮겨요. $x$ 앞에 $b$ 가 곱해지면 그래프가 가로로 $\dfrac1b$ 배로 줄어서 주기가 $\dfrac{2\pi}{b}$ 가 됩니다. $y=\sin(bx+c)=\sin\left\{b\left(x+\dfrac cb\right)\right\}$ 이므로 $x$ 축 방향으로 $-\dfrac cb$ 만큼 평행이동해요. $b$ 부터 먼저 묶어 내는 것이 핵심이에요.</p></div>
${ex(1, r`함수 $y=2\sin(3x-\pi)+1$ 의 최댓값, 최솟값, 주기를 구하시오.`, [r`최댓값 $=|2|+1=3$, 최솟값 $=-2+1=-1$`, r`주기 $=\dfrac{2\pi}{3}$`], r`최댓값 $3$, 최솟값 $-1$, 주기 $\dfrac{2\pi}{3}$`)}
${ex(2, r`함수 $y=\tan\left(2x-\dfrac{\pi}{3}\right)$ 의 주기와 점근선의 방정식을 구하시오.`, [r`주기 $=\dfrac{\pi}{2}$`, r`$2x-\dfrac{\pi}{3}=\dfrac{\pi}{2}+n\pi$ 에서 $x=\dfrac{5\pi}{12}+\dfrac{n\pi}{2}$`], r`주기 $\dfrac{\pi}{2}$, 점근선 $x=\dfrac{5\pi}{12}+\dfrac{n\pi}{2}$ ($n$ 은 정수)`)}
${ex(3, r`$y=\cos x$ 의 그래프를 $x$ 축 방향으로 $\dfrac{\pi}{3}$ 만큼, $y$ 축 방향으로 $-2$ 만큼 평행이동한 그래프의 식과 최솟값을 구하시오.`, [r`$x$ 대신 $x-\dfrac{\pi}{3}$, $y$ 대신 $y+2$ 를 대입하면 $y+2=\cos\left(x-\dfrac{\pi}{3}\right)$`, r`$y=\cos\left(x-\dfrac{\pi}{3}\right)-2$, 최솟값은 $-1-2=-3$`], r`$y=\cos\left(x-\dfrac{\pi}{3}\right)-2$, 최솟값 $-3$`)}
${warn([r`주기를 $\dfrac{2\pi}{b}$ 로 구할 때 $b$ 는 $x$ 앞의 계수예요. $y=\sin(2x+\pi)$ 에서 $b=2$ 이고, $\pi$ 는 관계없습니다. 그러나 $y=\sin(2x+\pi)$ 를 $\sin\left\{2\left(x+\dfrac\pi2\right)\right\}$ 로 묶어야 평행이동량 $-\dfrac\pi2$ 가 나와요.`, r`$y=|\sin x|$ 의 주기는 $2\pi$ 가 아니라 $\pi$ 입니다(음수 부분이 위로 접혀 올라가요).`, r`$\tan$ 은 최댓값·최솟값이 없어요. 치역이 실수 전체입니다.`])}`;
  const t3 = r`<p>① 그래프 읽기 문제는 최댓값·최솟값에서 $a,\ d$ 를, 이웃한 두 최고점 사이의 거리(주기)에서 $b$ 를 먼저 정하고, 마지막에 지나는 점을 대입해 $c$ 를 구하세요.</p>
<p>② $y=|a\sin bx|$, $y=\sin|x|$ 같은 꼴은 그래프를 직접 그려서 주기와 대칭성을 확인하세요. 식만 보고 바로 공식을 적용하면 틀리기 쉬워요.</p>
<p>③ 대소 비교는 단위원 위에서 y좌표(sin)·x좌표(cos)의 크기로 생각하거나, 그래프를 그려서 판단하는 것이 가장 안전해요.</p>`;

  /* ───────── 4. 삼각함수 방정식과 부등식 ───────── */
  const s4 = r`<p class="lead-line">삼각함수가 들어 있는 방정식은 "$\sin x=\dfrac12$ 인 각을 모두 찾아라"가 기본이에요. 단위원이나 그래프에서 같은 높이(또는 같은 $x$ 좌표)를 갖는 각을 빠짐없이 찾는 것이 핵심입니다.</p>
<div class="def"><strong class="label">풀이 순서</strong>
<ol>
<li>식을 $\sin x=k,\ \cos x=k,\ \tan x=k$ 꼴(또는 $\sin x=t$ 로 치환한 이차식)로 정리</li>
<li>$0\le x\lt2\pi$ 범위에서 단위원(또는 그래프)을 이용해 해를 구하기</li>
<li>범위가 주어지지 않았으면 일반해: 주기를 더해 $x=\alpha+2n\pi$ 꼴로 표현</li>
</ol></div>
<ul>
<li>$\sin x=k$: 직선 $y=k$ 와 $y=\sin x$ 가 만나는 점. $0\le x\lt2\pi$ 에서 해는 보통 2 개(제 1·2 또는 제 3·4 사분면).</li>
<li>$\cos x=k$: 직선 $x=k$ 와 단위원이 만나는 점. 해는 보통 2 개(제 1·4 또는 제 2·3 사분면).</li>
<li>$\tan x=k$: 기울기 $k$ 인 동경. $0\le x\lt2\pi$ 에서 해는 2 개(제 1·3 또는 제 2·4 사분면).</li>
</ul>
<div class="why"><strong class="label">왜 치환할까?</strong>
<p>$2\sin^2x-\sin x-1=0$ 은 $\sin x=t$ 로 놓으면 $2t^2-t-1=0$ 이라는 이차방정식이에요. 단, $-1\le t\le1$ 이라는 범위가 있어서 이 범위를 벗어난 $t$ 값은 해가 되지 않습니다. $\sin^2$ 과 $\cos$ 가 섞여 있으면 $\sin^2x=1-\cos^2x$ 로 한 가지 함수로 통일해요.</p></div>
<div class="def"><strong class="label">부등식</strong>
<p>$\sin x\gt k$ 는 그래프에서 $y=\sin x$ 가 직선 $y=k$ 보다 <b>위에 있는</b> 구간을, $\cos x\gt k$ 는 단위원에서 $x$ 좌표가 $k$ 보다 큰 호의 범위를 찾으면 돼요. 방정식의 해를 먼저 구하고, 그 해들 사이 구간에서 부등호를 확인합니다.</p></div>
${ex(1, r`$0\le x\lt2\pi$ 에서 방정식 $2\sin x-1=0$ 을 푸시오.`, [r`$\sin x=\dfrac12$`, r`$\sin x=\dfrac12$ 이 되는 기준각은 $\dfrac{\pi}{6}$, $\sin$ 이 양수인 제 1·2 사분면`, r`$x=\dfrac{\pi}{6},\ \dfrac{5\pi}{6}$`], r`$x=\dfrac{\pi}{6},\ \dfrac{5\pi}{6}$`)}
${ex(2, r`$0\le x\lt2\pi$ 에서 방정식 $2\sin^2x+3\cos x-3=0$ 을 푸시오.`, [r`$\sin^2x=1-\cos^2x$ 를 대입: $2(1-\cos^2x)+3\cos x-3=0$`, r`$2\cos^2x-3\cos x+1=0$, $\cos x=t$ 라 하면 $(2t-1)(t-1)=0$`, r`$t=\dfrac12$ 또는 $t=1$ — 둘 다 $-1\le t\le1$ 을 만족`, r`$\cos x=1$ 에서 $x=0$, $\cos x=\dfrac12$ 에서 $x=\dfrac{\pi}{3},\ \dfrac{5\pi}{3}$`], r`$x=0,\ \dfrac{\pi}{3},\ \dfrac{5\pi}{3}$`)}
${ex(3, r`$0\le x\lt2\pi$ 에서 부등식 $\sin x\le-\dfrac12$ 을 푸시오.`, [r`$\sin x=-\dfrac12$ 의 해는 $x=\dfrac{7\pi}{6},\ \dfrac{11\pi}{6}$`, r`그래프에서 $y=\sin x$ 가 직선 $y=-\dfrac12$ 이하인 구간은 두 해 사이`], r`$\dfrac{7\pi}{6}\le x\le\dfrac{11\pi}{6}$`)}
${ex(4, r`$0\le x\lt2\pi$ 에서 $\tan x=\sqrt3$ 을 푸시오.`, [r`$\tan\dfrac{\pi}{3}=\sqrt3$ 이고 $\tan$ 은 주기가 $\pi$ 이므로 $\dfrac{\pi}{3}+\pi$ 도 해`], r`$x=\dfrac{\pi}{3},\ \dfrac{4\pi}{3}$`)}
${warn([r`$\sin x=\dfrac12$ 의 해를 $\dfrac{\pi}{6}$ 하나만 쓰는 실수가 가장 많아요. 범위 안에서 <b>모두</b> 찾으세요.`, r`$\sin x=t$ 치환 후 $|t|\gt1$ 인 값은 해가 없어요. 예: $\sin x=2$ 는 해가 없습니다.`, r`부등식에서 $\sin x\gt\dfrac{\sqrt3}{2}$ 의 답은 $\dfrac{\pi}{3}\lt x\lt\dfrac{2\pi}{3}$ 이지 "$\dfrac{\pi}{3}\lt x$" 가 아니에요. 두 해 사이 구간을 정확히 쓰세요.`, r`방정식 양변을 $\cos x$ 로 나누면 $\cos x=0$ 인 해를 잃어버릴 수 있어요. 인수분해로 풀면 안전합니다.`])}`;
  const t4 = r`<p>① $0\le x\lt2\pi$ 같은 범위가 있으면 단위원을 그리고 y좌표(sin) 또는 x좌표(cos)에 해당하는 점들을 표시하세요. 해의 개수를 확인할 수 있어요.</p>
<p>② 부등식은 방정식의 해 위에서 그래프의 위·아래를 판단하면 됩니다. 등호(≤, ≥) 포함 여부를 마지막에 한 번 더 확인하세요.</p>
<p>③ $\sin$ 과 $\cos$ 이 섞인 이차식은 하나의 함수로 통일하는 것이 목표입니다: $\sin^2x\to1-\cos^2x$ 또는 $\cos^2x\to1-\sin^2x$.</p>`;

  const sec = function (title, body, tip) { return { title: title, body: body, tip: tip }; };
  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'trigf', no: 3, part: '대수', title: '삼각함수',
    summary: '일반각과 호도법, 삼각함수의 뜻과 부호, 삼각함수 사이의 관계, 그래프의 주기·최대·최소, 삼각함수 방정식과 부등식',
    sections: [
      sec('일반각과 호도법', s0, t0),
      sec('삼각함수의 뜻', s1, t1),
      sec('삼각함수 사이의 관계', s2, t2),
      sec('삼각함수의 그래프', s3, t3),
      sec('삼각함수 방정식과 부등식', s4, t4)
    ],
    examples: [
      { q: r`반지름이 $6$ 이고 호의 길이가 $4\pi$ 인 부채꼴의 중심각의 크기와 넓이를 구하시오.`,
        a: r`<p>$l=r\theta$ 에서 $4\pi=6\theta$ 이므로 $\theta=\dfrac{2\pi}{3}$. 넓이 $S=\dfrac12rl=\dfrac12\times6\times4\pi=12\pi$</p><p><strong>답: 중심각 $\dfrac{2\pi}{3}$, 넓이 $12\pi$</strong></p>` },
      { q: r`$\theta$ 가 제 3 사분면의 각이고 $\tan\theta=\dfrac34$ 일 때 $\sin\theta,\ \cos\theta$ 의 값을 구하시오.`,
        a: r`<p>$1+\tan^2\theta=\dfrac{1}{\cos^2\theta}$ 에서 $\dfrac{1}{\cos^2\theta}=1+\dfrac{9}{16}=\dfrac{25}{16}$, $\cos^2\theta=\dfrac{16}{25}$. 제 3 사분면에서 $\cos\theta\lt0$ 이므로 $\cos\theta=-\dfrac45$. $\sin\theta=\tan\theta\cos\theta=\dfrac34\times\left(-\dfrac45\right)=-\dfrac35$</p><p><strong>답: $\sin\theta=-\dfrac35,\ \cos\theta=-\dfrac45$</strong></p>` },
      { q: r`$\sin\theta+\cos\theta=\dfrac13$ 일 때 $\sin\theta\cos\theta$ 의 값과 $(\sin\theta-\cos\theta)^2$ 의 값을 구하시오.`,
        a: r`<p>제곱하면 $1+2\sin\theta\cos\theta=\dfrac19$ 이므로 $\sin\theta\cos\theta=-\dfrac49$. $(\sin\theta-\cos\theta)^2=1-2\sin\theta\cos\theta=1+\dfrac89=\dfrac{17}{9}$</p><p><strong>답: $-\dfrac49,\ \dfrac{17}{9}$</strong></p>` },
      { q: r`함수 $y=3\cos\left(2x-\dfrac{\pi}{2}\right)-1$ 의 최댓값, 최솟값, 주기를 구하시오.`,
        a: r`<p>$a=3,\ b=2,\ d=-1$ 이므로 최댓값 $3-1=2$, 최솟값 $-3-1=-4$, 주기 $\dfrac{2\pi}{2}=\pi$</p><p><strong>답: 최댓값 $2$, 최솟값 $-4$, 주기 $\pi$</strong></p>` },
      { q: r`$0\le x\lt2\pi$ 에서 방정식 $2\sin^2x+3\cos x-3=0$ 의 모든 해의 합을 구하시오.`,
        a: r`<p>$\sin^2x=1-\cos^2x$ 로 바꾸면 $2\cos^2x-3\cos x+1=0$, $(2\cos x-1)(\cos x-1)=0$. $\cos x=1$ 에서 $x=0$, $\cos x=\dfrac12$ 에서 $x=\dfrac{\pi}{3},\ \dfrac{5\pi}{3}$. 합은 $0+\dfrac{\pi}{3}+\dfrac{5\pi}{3}=2\pi$</p><p><strong>답: $2\pi$</strong></p>` },
      { q: r`$0\le x\lt2\pi$ 에서 부등식 $2\cos x-1\gt0$ 을 푸시오.`,
        a: r`<p>$\cos x\gt\dfrac12$. $\cos x=\dfrac12$ 의 해는 $x=\dfrac{\pi}{3},\ \dfrac{5\pi}{3}$. 단위원에서 $x$ 좌표가 $\dfrac12$ 보다 큰 구간은 $0\le x\lt\dfrac{\pi}{3}$ 또는 $\dfrac{5\pi}{3}\lt x\lt2\pi$</p><p><strong>답: $0\le x\lt\dfrac{\pi}{3}$ 또는 $\dfrac{5\pi}{3}\lt x\lt2\pi$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 사인법칙 ───────── */
  const s0 = r`<p class="lead-line">삼각형에서 <b>"각의 사인 값"과 "그 각의 대변 길이"는 비례</b>해요. 변과 각이 섞여 있는 문제에서 가장 먼저 떠올릴 도구가 사인법칙입니다.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li>삼각형 $ABC$ 에서 $\angle A,\ \angle B,\ \angle C$ 의 대변의 길이를 각각 $a,\ b,\ c$ 라 해요. (소문자 = 대문자 꼭짓점의 맞은편 변)</li>
<li><b>외접원</b>: 세 꼭짓점을 모두 지나는 원. 그 반지름을 $R$ 이라 해요.</li>
</ul></div>
<div class="formula"><strong class="label">사인법칙</strong>
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$$</div>
<p>이 식에서 자주 쓰는 형태는 다음과 같아요.</p>
<ul>
<li>두 각과 한 변을 알 때 → 나머지 변: $b=\dfrac{a\sin B}{\sin A}$</li>
<li>한 변과 그 대각을 알 때 → 외접원의 반지름: $R=\dfrac{a}{2\sin A}$</li>
<li>변의 비 ↔ 사인의 비: $a:b:c=\sin A:\sin B:\sin C$</li>
<li>각을 변으로 바꾸기: $\sin A=\dfrac{a}{2R}$ (삼각형의 모양을 판별할 때 유용)</li>
</ul>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>꼭짓점 $C$ 에서 변 $AB$ 에 내린 수선의 길이를 $h$ 라 하면 $h=b\sin A$ 이고 $h=a\sin B$ 예요. 따라서 $b\sin A=a\sin B$, 즉 $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$ 입니다. 같은 방법을 다른 꼭짓점에도 쓰면 세 비가 모두 같아요.</p>
<p>이 공통값이 $2R$ 인 이유: 외접원의 지름 $BD$ 를 그으면 $\angle BDC=\angle A$ (같은 호에 대한 원주각) 이고 $\angle BCD=90^\circ$ 이므로 $\sin A=\dfrac{a}{2R}$ 가 돼요. (지름에 대한 원주각은 직각)</p></div>
` +
    ex(1, r`$\angle A=30^\circ,\ \angle B=45^\circ,\ a=4$ 일 때 $b$ 를 구하시오.`,
      [r`$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$ 에서 $b=\dfrac{a\sin B}{\sin A}$`, r`$b=\dfrac{4\times\frac{\sqrt2}{2}}{\frac12}=4\sqrt2$`], r`$4\sqrt2$`) +
    ex(2, r`$a=6,\ \angle A=60^\circ$ 일 때 외접원의 반지름 $R$ 을 구하시오.`,
      [r`$2R=\dfrac{a}{\sin A}=\dfrac{6}{\frac{\sqrt3}{2}}=\dfrac{12}{\sqrt3}=4\sqrt3$`, r`따라서 $R=2\sqrt3$`], r`$2\sqrt3$`) +
    ex(3, r`$\sin A:\sin B:\sin C=3:5:7$ 일 때 $a:b:c$ 를 구하시오.`,
      [r`사인법칙에서 $a:b:c=\sin A:\sin B:\sin C$ 이므로 $3:5:7$`], r`$3:5:7$`) +
    warn([
      r`<b>내각의 합</b> $A+B+C=180^\circ$ 를 잊지 마세요. 두 각을 알면 세 번째 각은 자동으로 정해져요.`,
      r`사인법칙은 <b>"각 하나와 그 대변" 한 쌍</b>이 반드시 있어야 써요. 두 변과 그 끼인각만 있을 때는 코사인법칙을 써야 해요.`,
      r`두 변과 <b>끼인각이 아닌 각</b>을 알 때는 삼각형이 2개 나오거나 안 나올 수도 있어요. $\sin$ 값이 같은 각은 $\theta$ 와 $180^\circ-\theta$ 두 가지이기 때문이에요.`
    ]);
  const t0 = r`"대변의 길이 ÷ 사인 값"은 세 쌍이 모두 같고 그 값이 $2R$ 이에요. 각이 주어지고 <b>한 쌍</b>이 완성되면 나머지는 비례식으로 해결! 특수각($30^\circ,\ 45^\circ,\ 60^\circ$)의 사인 값 $\tfrac12,\ \tfrac{\sqrt2}{2},\ \tfrac{\sqrt3}{2}$ 는 반드시 외워 두세요.`;

  /* ───────── 1. 코사인법칙 ───────── */
  const s1 = r`<p class="lead-line">두 변과 그 <b>끼인각</b>을 알면 나머지 한 변을, 세 변을 알면 각을 구할 수 있어요. 피타고라스 정리를 "직각이 아닌 삼각형"으로 확장한 것이 코사인법칙입니다.</p>
<div class="formula"><strong class="label">코사인법칙</strong>
$$a^2=b^2+c^2-2bc\cos A$$
$$b^2=c^2+a^2-2ca\cos B$$
$$c^2=a^2+b^2-2ab\cos C$$</div>
<p>각을 구할 때는 식을 변형해서 써요.</p>
$$\cos A=\frac{b^2+c^2-a^2}{2bc},\quad \cos B=\frac{c^2+a^2-b^2}{2ca},\quad \cos C=\frac{a^2+b^2-c^2}{2ab}$$
<div class="def"><strong class="label">언제 쓸까?</strong>
<ul>
<li>두 변과 그 <b>끼인각</b>을 알 때 → 나머지 한 변</li>
<li><b>세 변</b>을 모두 알 때 → 각의 크기(코사인 값)</li>
<li>$\angle A=90^\circ$ 이면 $\cos A=0$ 이라서 $a^2=b^2+c^2$ → 피타고라스 정리</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>꼭짓점 $B$ 에서 변 $AC$ 에 수선의 발 $H$ 를 내려요. $AH=c\cos A,\ BH=c\sin A$ 이고 $HC=b-c\cos A$ 예요. 직각삼각형 $BHC$ 에 피타고라스 정리를 쓰면
$$a^2=(c\sin A)^2+(b-c\cos A)^2=c^2(\sin^2A+\cos^2A)+b^2-2bc\cos A=b^2+c^2-2bc\cos A$$
이 돼요. ($\sin^2A+\cos^2A=1$)</p></div>
<div class="def"><strong class="label">각의 종류 판별</strong>
<p>가장 긴 변을 $a$ 라 할 때</p>
<ul>
<li>$a^2\lt b^2+c^2$ ⟺ $\cos A\gt 0$ ⟺ 세 각이 모두 <b>예각</b></li>
<li>$a^2=b^2+c^2$ ⟺ $\angle A=90^\circ$ (직각삼각형)</li>
<li>$a^2\gt b^2+c^2$ ⟺ $\cos A\lt 0$ ⟺ $\angle A$ 가 <b>둔각</b></li>
</ul></div>
` +
    ex(1, r`$b=3,\ c=5,\ \angle A=60^\circ$ 일 때 $a$ 를 구하시오.`,
      [r`$a^2=3^2+5^2-2\times3\times5\times\cos60^\circ=9+25-15=19$`, r`$a\gt0$ 이므로 $a=\sqrt{19}$`], r`$\sqrt{19}$`) +
    ex(2, r`세 변이 $3,\ 5,\ 7$ 인 삼각형에서 가장 큰 각의 크기를 구하시오.`,
      [r`가장 긴 변 $7$ 의 대각을 $\theta$ 라 하면 $\cos\theta=\dfrac{3^2+5^2-7^2}{2\times3\times5}=\dfrac{-15}{30}=-\dfrac12$`, r`$0^\circ\lt\theta\lt180^\circ$ 이므로 $\theta=120^\circ$`], r`$120^\circ$`) +
    ex(3, r`세 변이 $4,\ 5,\ 6$ 인 삼각형은 예각·직각·둔각삼각형 중 무엇인가?`,
      [r`가장 긴 변 $6$ 에 대해 $6^2=36$, 나머지 두 변의 제곱의 합은 $16+25=41$`, r`$36\lt41$ 이므로 가장 큰 각의 코사인 값이 양수 → 세 각이 모두 예각`], r`예각삼각형`) +
    warn([
      r`$-2bc\cos A$ 의 <b>부호</b>를 틀리기 쉬워요. 둔각이면 $\cos A\lt0$ 이므로 결과적으로 $+$ 가 되는 것에 주의하세요.`,
      r`각을 구할 때는 <b>구하려는 각의 대변</b>이 식의 맨 앞($a^2$ 자리)에 와야 해요.`,
      r`$\cos A=-\dfrac12$ 이면 $\angle A=120^\circ$ 예요. $60^\circ$ 와 헷갈리지 마세요. 삼각형의 각은 $0^\circ\sim180^\circ$ 에서 코사인 값이 하나의 각에 대응해요.`
    ]);
  const t1 = r`"끼인각 + 두 변" 또는 "세 변"이 나오면 코사인법칙! 가장 큰 각은 가장 긴 변의 대각이므로 그쪽을 먼저 계산하면 예각·둔각 판별까지 한 번에 끝나요.`;

  /* ───────── 2. 삼각형의 넓이 ───────── */
  const s2 = r`<p class="lead-line">"밑변 × 높이 ÷ 2"에서 높이를 사인으로 바꾸면, <b>높이를 따로 구하지 않고</b> 두 변과 끼인각만으로 넓이를 구할 수 있어요.</p>
<div class="formula"><strong class="label">사인을 이용한 넓이</strong>
$$S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>변 $AB=c$ 를 밑변으로 보고, $C$ 에서 내린 수선의 길이(높이)를 $h$ 라 하면 $h=b\sin A$ 예요. 따라서 $S=\dfrac12\times c\times h=\dfrac12bc\sin A$ 입니다.</p></div>
<div class="def"><strong class="label">그 밖의 넓이 공식</strong>
<ul>
<li><b>헤론의 공식</b>: $s=\dfrac{a+b+c}{2}$ 일 때 $S=\sqrt{s(s-a)(s-b)(s-c)}$ (세 변만 알 때)</li>
<li><b>외접원</b>: $S=\dfrac{abc}{4R}$ ($\sin C=\frac{c}{2R}$ 를 넣으면 나와요)</li>
<li><b>내접원</b>: 내접원의 반지름을 $r$ 이라 하면 $S=\dfrac12r(a+b+c)=rs$</li>
<li><b>평행사변형</b>: 이웃한 두 변 $a,\ b$ 와 끼인각 $\theta$ 일 때 $S=ab\sin\theta$</li>
<li><b>사각형</b>: 두 대각선의 길이 $p,\ q$ 와 그 사잇각 $\theta$ 일 때 $S=\dfrac12pq\sin\theta$</li>
</ul></div>
` +
    ex(1, r`$b=6,\ c=8,\ \angle A=30^\circ$ 인 삼각형의 넓이를 구하시오.`,
      [r`$S=\dfrac12\times6\times8\times\sin30^\circ=\dfrac12\times6\times8\times\dfrac12=12$`], r`$12$`) +
    ex(2, r`세 변이 $13,\ 14,\ 15$ 인 삼각형의 넓이를 구하시오.`,
      [r`$s=\dfrac{13+14+15}{2}=21$`, r`$S=\sqrt{21\times(21-13)\times(21-14)\times(21-15)}=\sqrt{21\times8\times7\times6}=\sqrt{7056}=84$`], r`$84$`) +
    ex(3, r`세 변이 $13,\ 14,\ 15$ 인 삼각형의 외접원의 반지름 $R$ 과 내접원의 반지름 $r$ 을 구하시오.`,
      [r`넓이 $S=84$ (예시 2)`, r`$R=\dfrac{abc}{4S}=\dfrac{13\times14\times15}{4\times84}=\dfrac{2730}{336}=\dfrac{65}{8}$`, r`$r=\dfrac{S}{s}=\dfrac{84}{21}=4$`], r`$R=\dfrac{65}{8},\ r=4$`) +
    ex(4, r`두 변의 길이가 $5,\ 8$ 이고 끼인각이 $30^\circ$ 인 평행사변형의 넓이를 구하시오.`,
      [r`$S=5\times8\times\sin30^\circ=40\times\dfrac12=20$`], r`$20$`) +
    warn([
      r`$\sin A$ 는 <b>끼인각</b>이어야 해요. $b,\ c$ 사이의 각은 $\angle A$ 입니다.`,
      r`평행사변형은 $ab\sin\theta$ 로 <b>$\frac12$ 이 없어요</b>. 삼각형 두 개의 넓이를 합친 값이기 때문이에요.`,
      r`$\sin(180^\circ-\theta)=\sin\theta$ 이므로 끼인각이 $120^\circ$ 여도 $\sin120^\circ=\dfrac{\sqrt3}{2}$ 를 그대로 대입해요.`
    ]);
  const t2 = r`넓이 문제는 "<b>두 변과 끼인각</b> → $\frac12bc\sin A$", "<b>세 변</b> → 헤론", "<b>외접원/내접원이 등장</b> → $\frac{abc}{4R},\ rs$" 로 분류하세요. 변이 $13,14,15$ 인 삼각형(넓이 $84$, $R=\frac{65}{8}$, $r=4$)은 시험에 자주 나오니 결과를 기억해 두면 유리해요.`;

  /* ───────── 3. 사인·코사인법칙의 활용 ───────── */
  const s3 = r`<p class="lead-line">두 법칙은 "삼각형의 모양 판별", "측량(거리·높이)", "중선·각의 이등분선의 길이" 같은 문제에서 짝을 이뤄 활용돼요. <b>어느 법칙을 쓸지 고르는 것</b>이 핵심입니다.</p>
<div class="def"><strong class="label">법칙 고르기</strong>
<ul>
<li>(각, 대변) 한 쌍이 있고 다른 각이나 변이 필요 → <b>사인법칙</b></li>
<li>(두 변, 끼인각) 또는 (세 변) → <b>코사인법칙</b></li>
<li>삼각형의 모양 판별: 사인법칙으로 $\sin A=\dfrac{a}{2R}$ 처럼 <b>각 → 변</b> 으로 바꾸고, 코사인법칙으로 $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$ 처럼 <b>코사인 → 변</b> 으로 바꿔 변의 관계식으로 정리</li>
</ul></div>
<div class="def"><strong class="label">측량 문제의 순서</strong>
<ol>
<li>그림을 그리고 알고 있는 각·변을 표시해요.</li>
<li>삼각형의 세 각의 합이 $180^\circ$ 임을 이용해 모르는 각을 채워요.</li>
<li>구하려는 변이 포함된 삼각형을 골라 사인법칙(또는 코사인법칙)을 써요.</li>
<li>높이는 직각삼각형으로 마무리해요. (필요하면 삼각비)</li>
</ol></div>
` +
    ex(1, r`두 지점 $A,\ B$ 사이의 거리가 $100\text{ m}$ 이고, 멀리 있는 지점 $P$ 에서 $\angle PAB=45^\circ,\ \angle PBA=105^\circ$ 이다. $PB$ 의 길이를 구하시오.`,
      [r`$\angle APB=180^\circ-45^\circ-105^\circ=30^\circ$`, r`사인법칙: $\dfrac{PB}{\sin45^\circ}=\dfrac{AB}{\sin30^\circ}$`, r`$PB=\dfrac{100\times\frac{\sqrt2}{2}}{\frac12}=100\sqrt2\text{ (m)}$`], r`$100\sqrt2\text{ m}$`) +
    ex(2, r`삼각형 $ABC$ 에서 $\sin A=2\sin B\cos C$ 가 성립할 때 어떤 삼각형인가?`,
      [r`사인법칙과 코사인법칙으로 변에 대한 식으로 바꿔요: $\dfrac{a}{2R}=2\times\dfrac{b}{2R}\times\dfrac{a^2+b^2-c^2}{2ab}$`, r`양변에 $2R$ 을 곱하면 $a=\dfrac{a^2+b^2-c^2}{a}$ → $a^2=a^2+b^2-c^2$`, r`$b^2=c^2$ 이므로 $b=c$`], r`$b=c$ 인 이등변삼각형`) +
    ex(3, r`삼각형 $ABC$ 에서 $\angle A=60^\circ,\ AB=8,\ AC=6$ 이고 $M$ 이 $BC$ 의 중점일 때 $AM$ 의 길이를 구하시오.`,
      [r`코사인법칙: $BC^2=8^2+6^2-2\times8\times6\times\dfrac12=52$ → $BC=2\sqrt{13}$, $BM=\sqrt{13}$`, r`$\cos B=\dfrac{8^2+52-6^2}{2\times8\times2\sqrt{13}}=\dfrac{80}{32\sqrt{13}}=\dfrac{5}{2\sqrt{13}}$`, r`삼각형 $ABM$ 에서 $AM^2=8^2+(\sqrt{13})^2-2\times8\times\sqrt{13}\times\dfrac{5}{2\sqrt{13}}=64+13-40=37$`], r`$AM=\sqrt{37}$`) +
    warn([
      r`그림을 그리지 않고 풀면 <b>각과 대변을 잘못 짝짓는</b> 실수가 많아요. 반드시 그리고 표시하세요.`,
      r`모양 판별에서 $a=b$ 가 나왔다고 해서 바로 "이등변"으로 끝내지 말고, 인수분해된 모든 경우($a=b$ 또는 $a^2+b^2=c^2$ 등)를 확인하세요.`,
      r`측량 문제의 답에는 <b>단위</b>($\text{m}$) 를 붙이세요.`
    ]);
  const t3 = r`모양 판별 문제는 "$\sin$ → $\dfrac{\text{변}}{2R}$, $\cos$ → $\dfrac{b^2+c^2-a^2}{2bc}$" 로 모두 변에 대한 식으로 바꾼 뒤 인수분해! 중선·각의 이등분선 길이는 "같은 각에 코사인법칙을 두 번" 쓰는 방법이 기본이에요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'trigrule', no: 4, part: '대수', title: '사인법칙과 코사인법칙',
    summary: '사인법칙·외접원, 코사인법칙, 삼각형의 넓이(헤론·내접원), 측량과 모양 판별',
    sections: [
      { title: '사인법칙', body: s0, tip: t0 },
      { title: '코사인법칙', body: s1, tip: t1 },
      { title: '삼각형의 넓이', body: s2, tip: t2 },
      { title: '사인·코사인법칙의 활용', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`삼각형 $ABC$ 에서 $a=4,\ \angle A=30^\circ,\ \angle B=45^\circ$ 일 때 $b$ 를 구하시오.`,
        a: r`<p>사인법칙: $b=\dfrac{a\sin B}{\sin A}=\dfrac{4\times\frac{\sqrt2}{2}}{\frac12}=4\sqrt2$</p><p><strong>답: $4\sqrt2$</strong></p>` },
      { q: r`삼각형 $ABC$ 에서 $BC=6,\ \angle A=60^\circ$ 일 때 외접원의 반지름을 구하시오.`,
        a: r`<p>$2R=\dfrac{6}{\sin60^\circ}=\dfrac{12}{\sqrt3}=4\sqrt3$ 이므로 $R=2\sqrt3$</p><p><strong>답: $2\sqrt3$</strong></p>` },
      { q: r`삼각형 $ABC$ 에서 $b=3,\ c=5,\ \angle A=120^\circ$ 일 때 $a$ 를 구하시오.`,
        a: r`<p>$a^2=9+25-2\times3\times5\times\cos120^\circ=34+15=49$, $a=7$</p><p><strong>답: $7$</strong></p>` },
      { q: r`삼각형 $ABC$ 에서 $\sin A:\sin B:\sin C=3:5:7$ 일 때, 가장 큰 각의 크기를 구하시오.`,
        a: r`<p>$a:b:c=3:5:7$ 이므로 $a=3k,\ b=5k,\ c=7k$ 로 놓으면 $\cos C=\dfrac{9k^2+25k^2-49k^2}{2\times3k\times5k}=-\dfrac12$</p><p><strong>답: $120^\circ$</strong></p>` },
      { q: r`세 변이 $13,\ 14,\ 15$ 인 삼각형의 넓이와 내접원의 반지름을 구하시오.`,
        a: r`<p>$s=21$, $S=\sqrt{21\times8\times7\times6}=84$. 내접원의 반지름 $r=\dfrac{S}{s}=4$</p><p><strong>답: 넓이 $84$, $r=4$</strong></p>` },
      { q: r`삼각형 $ABC$ 에서 $\sin A=2\sin B\cos C$ 일 때 이 삼각형은 어떤 삼각형인가?`,
        a: r`<p>$\sin A=\dfrac{a}{2R},\ \sin B=\dfrac{b}{2R},\ \cos C=\dfrac{a^2+b^2-c^2}{2ab}$ 를 대입하면 $a=\dfrac{a^2+b^2-c^2}{a}$, 즉 $b^2=c^2$</p><p><strong>답: $b=c$ 인 이등변삼각형</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 수열과 일반항 ───────── */
  const s0 = r`<p class="lead-line">수열은 "순서가 있는 수의 나열"이고, <b>일반항 $a_n$ 은 $n$ 번째 항을 $n$ 의 식으로 쓴 것</b>이에요. 일반항만 알면 몇 번째 항이든 바로 구할 수 있어요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>수열</b>: 수를 일정한 순서로 늘어놓은 것. 늘어놓은 각 수를 <b>항</b>이라 하고, 앞에서부터 차례로 <b>첫째항</b> $a_1$, <b>둘째항</b> $a_2$, … 라 불러요.</li>
<li><b>일반항</b> $a_n$: 수열의 $n$ 번째 항을 $n$ 에 대한 식으로 나타낸 것. 수열 전체를 $\{a_n\}$ 으로 써요.</li>
<li><b>수열의 합</b> $S_n$: 첫째항부터 $n$ 번째 항까지의 합, 즉 $S_n=a_1+a_2+\cdots+a_n$</li>
</ul></div>
<p>예를 들어 $a_n=2n+1$ 이면 $a_1=3,\ a_2=5,\ a_3=7,\ \dots$ 이고, $a_{10}=21$ 이에요. 반대로 $3,\ 5,\ 7,\ 9,\ \dots$ 를 보고 규칙을 찾아 $a_n=2n+1$ 이라고 쓰는 것이 "일반항 구하기"예요.</p>
<div class="formula"><strong class="label">$S_n$ 과 $a_n$ 의 관계</strong>
$$a_1=S_1,\qquad a_n=S_n-S_{n-1}\quad(n\ge2)$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$S_n=a_1+\cdots+a_{n-1}+a_n$ 이고 $S_{n-1}=a_1+\cdots+a_{n-1}$ 이므로, 두 식을 빼면 마지막 항 $a_n$ 만 남아요. 다만 $S_0$ 은 정의되지 않으므로 이 식은 $n\ge2$ 일 때만 쓸 수 있고, 첫째항은 따로 $a_1=S_1$ 로 구해야 해요.</p></div>
` +
    ex(1, r`$a_n=5n-3$ 일 때 $a_4$ 와, 47 이 몇 번째 항인지 구하시오.`,
      [r`$a_4=5\times4-3=17$`, r`$5n-3=47$ 에서 $5n=50$, 따라서 $n=10$`], r`$a_4=17$, 제 $10$ 항`) +
    ex(2, r`$S_n=n^{2}+2n$ 일 때 일반항 $a_n$ 을 구하시오.`,
      [r`$a_1=S_1=1+2=3$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=(n^{2}+2n)-\{(n-1)^{2}+2(n-1)\}=2n+1$`, r`$n=1$ 을 넣으면 $2\times1+1=3=a_1$ 이므로 $n=1$ 일 때도 성립해요.`], r`$a_n=2n+1$`) +
    ex(3, r`$S_n=2^{n}-1$ 일 때 일반항 $a_n$ 을 구하시오.`,
      [r`$a_1=S_1=2-1=1$`, r`$n\ge2$ 일 때 $a_n=(2^{n}-1)-(2^{n-1}-1)=2^{n-1}$`, r`$n=1$ 을 넣으면 $2^{0}=1=a_1$ 이므로 성립해요.`], r`$a_n=2^{n-1}$`) +
    warn([
      r`$a_n=S_n-S_{n-1}$ 은 <b>$n\ge2$</b> 에서만 성립해요. 첫째항 $a_1=S_1$ 을 따로 구해서 식에 맞는지 꼭 확인하세요.`,
      r`$S_n=n^{2}-4n+1$ 처럼 상수항이 있으면 $a_1=S_1$ 이 $n\ge2$ 의 식에 넣은 값과 달라져요. 이때는 $a_n$ 을 <b>두 줄로 나누어</b> 써야 해요.`,
      r`$a_n$ 은 "$n$ 번째 항", $S_n$ 은 "$n$ 번째 항까지의 합"이에요. 둘을 섞어 쓰지 마세요.`
    ]);
  const t0 = r`수열 문제에서 $S_n$ 이 주어지면 반사적으로 "$a_1=S_1$, $a_n=S_n-S_{n-1}$" 두 줄을 먼저 쓰세요. 서술형에서는 <b>$a_1$ 이 식에 맞는지 확인하는 한 줄</b>이 배점 포인트예요. 상수항이 없는 $S_n=An^{2}+Bn$ 꼴이면 항상 맞아떨어지고, 상수항 $C$ 가 있으면 $C\ne0$ 일 때 첫째항이 따로 놀아요.`;

  /* ───────── 1. 등차수열 ───────── */
  const s1 = r`<p class="lead-line">등차수열은 <b>이웃한 두 항의 차가 항상 같은 수열</b>이에요. 첫째항과 공차 두 개만 알면 모든 것이 정해져요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>등차수열</b>: 첫째항에 일정한 수 $d$ 를 차례로 더해서 만든 수열. $d$ 를 <b>공차</b>라 해요. $a_{n+1}-a_n=d$</li>
<li><b>등차중항</b>: 세 수 $a,\ b,\ c$ 가 이 순서로 등차수열이면 $b$ 는 $a$ 와 $c$ 의 등차중항이고 $2b=a+c$</li>
</ul></div>
<div class="formula"><strong class="label">일반항과 합</strong>
$$a_n=a+(n-1)d$$
$$S_n=\frac{n\{2a+(n-1)d\}}{2}=\frac{n(a+l)}{2}\quad(l\text{ 은 끝항})$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>첫째항 $a$ 에서 출발해 공차 $d$ 를 더하는데, $n$ 번째 항에 오려면 $d$ 를 $n-1$ 번 더하면 돼요. 그래서 $a_n=a+(n-1)d$ 예요.</p>
<p>합은 수열을 거꾸로 한 번 더 써서 더하는 "가우스의 방법"으로 구해요. $S_n=a+(a+d)+\cdots+l$ 과 $S_n=l+(l-d)+\cdots+a$ 를 같은 자리끼리 더하면 모든 짝이 $a+l$ 이고 $n$ 쌍이므로 $2S_n=n(a+l)$ 이에요.</p></div>
` +
    ex(1, r`제 3 항이 $7$, 제 8 항이 $22$ 인 등차수열의 첫째항과 공차를 구하시오.`,
      [r`$a_8-a_3=5d=22-7=15$ 이므로 $d=3$`, r`$a_3=a+2d=a+6=7$ 이므로 $a=1$`], r`첫째항 $1$, 공차 $3$`) +
    ex(2, r`첫째항이 $-5$, 공차가 $4$ 인 등차수열에서 처음으로 양수가 되는 항은 제 몇 항이고 그 값은?`,
      [r`$a_n=-5+4(n-1)=4n-9$`, r`$4n-9\gt0$ 에서 $n\gt\dfrac{9}{4}=2.25$, 자연수 $n$ 의 최솟값은 $3$`, r`$a_3=4\times3-9=3$`], r`제 $3$ 항, 값은 $3$`) +
    ex(3, r`수열 $3,\ 7,\ 11,\ \dots$ 의 첫째항부터 제 $20$ 항까지의 합을 구하시오.`,
      [r`첫째항 $3$, 공차 $4$ 이므로 $S_{20}=\dfrac{20\{2\times3+19\times4\}}{2}$`, r`$=10\times(6+76)=820$`], r`$820$`) +
    warn([
      r`합 공식에서 $2a+(n-1)d$ 의 <b>2</b> 를 빼먹기 쉬워요. 끝항을 알면 $\dfrac{n(a+l)}{2}$ 가 더 간단해요.`,
      r`"항의 개수"를 셀 때 끝항에서 첫째항을 뺀 뒤 공차로 나누고 <b>1 을 더해야</b> 해요. $3,\ 7,\ \dots,\ 39$ 는 $\dfrac{39-3}{4}+1=10$ 개예요.`,
      r`등차중항 식 $2b=a+c$ 는 <b>이웃한 세 항</b>일 때만 성립해요.`
    ]);
  const t1 = r`세 수가 등차수열이면 <b>$a-d,\ a,\ a+d$</b> 로 두세요. 합이 $3a$ 로 바로 정리돼서 계산이 확 줄어요. 네 수는 $a-3d,\ a-d,\ a+d,\ a+3d$ 로 놓아요. 또 $a_m+a_n=a_p+a_q$ (단 $m+n=p+q$) 성질을 알면 "$a_2+a_4$ 의 값" 같은 문제를 한 줄로 풀 수 있어요.`;

  /* ───────── 2. 등비수열 ───────── */
  const s2 = r`<p class="lead-line">등비수열은 <b>이웃한 두 항의 비가 항상 같은 수열</b>이에요. 더하는 대신 "같은 수를 곱해 가는" 수열이라 값이 훨씬 빠르게 변해요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>등비수열</b>: 첫째항에 일정한 수 $r$ 을 차례로 곱해서 만든 수열. $r$ 을 <b>공비</b>라 해요. $\dfrac{a_{n+1}}{a_n}=r$</li>
<li><b>등비중항</b>: 세 수 $a,\ b,\ c$ 가 이 순서로 등비수열이면 $b^{2}=ac$ (단, 모두 0 이 아님)</li>
</ul></div>
<div class="formula"><strong class="label">일반항과 합</strong>
$$a_n=ar^{\,n-1}$$
$$S_n=\frac{a(r^{n}-1)}{r-1}=\frac{a(1-r^{n})}{1-r}\ (r\ne1),\qquad S_n=na\ (r=1)$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>일반항은 등차수열과 같은 이유로, $r$ 을 $n-1$ 번 곱해서 $a_n=ar^{n-1}$ 이에요.</p>
<p>합은 $S_n=a+ar+\cdots+ar^{n-1}$ 의 양변에 $r$ 을 곱한 $rS_n=ar+ar^{2}+\cdots+ar^{n}$ 을 빼면, 가운데 항이 모두 사라지고 $S_n-rS_n=a-ar^{n}$ 만 남아요. 따라서 $S_n=\dfrac{a(1-r^{n})}{1-r}$ 이에요.</p></div>
` +
    ex(1, r`첫째항이 $2$, 공비가 $3$ 인 등비수열의 제 $5$ 항과 첫째항부터 제 $5$ 항까지의 합을 구하시오.`,
      [r`$a_5=2\times3^{4}=162$`, r`$S_5=\dfrac{2(3^{5}-1)}{3-1}=3^{5}-1=242$`, r`(확인: $2+6+18+54+162=242$)`], r`$a_5=162,\ S_5=242$`) +
    ex(2, r`$a_2=6,\ a_5=48$ 인 등비수열의 첫째항과 공비, 그리고 $S_6$ 을 구하시오.`,
      [r`$\dfrac{a_5}{a_2}=r^{3}=\dfrac{48}{6}=8$ 이므로 $r=2$`, r`$a_2=ar=2a=6$ 에서 $a=3$`, r`$S_6=\dfrac{3(2^{6}-1)}{2-1}=3\times63=189$`], r`$a=3,\ r=2,\ S_6=189$`) +
    ex(3, r`세 수 $x,\ 6,\ 18$ 이 이 순서로 등비수열을 이룰 때 $x$ 의 값을 구하시오.`,
      [r`등비중항 $6^{2}=18x$ 이므로 $x=\dfrac{36}{18}=2$`], r`$2$`) +
    warn([
      r`합 공식은 $r\gt1$ 이면 $\dfrac{a(r^{n}-1)}{r-1}$, $r\lt1$ 이면 $\dfrac{a(1-r^{n})}{1-r}$ 꼴이 편해요. 부호가 헷갈리면 분모 분자를 같은 순서로 맞추세요.`,
      r`$r=1$ 일 때는 분모가 0 이 되므로 공식을 쓸 수 없고 $S_n=na$ 예요.`,
      r`공비가 음수이면 항의 부호가 번갈아 나와요. $a_n=ar^{n-1}$ 에서 $r^{n-1}$ 의 부호를 꼭 확인하세요.`
    ]);
  const t2 = r`등비수열에서 항 사이의 관계를 만나면 <b>두 항을 나누어서 $r$ 을 먼저 구하세요</b>. $\dfrac{a_5}{a_2}=r^{3}$ 처럼 지수가 차이만큼 남아요. 세 수가 등비수열이면 $\dfrac{a}{r},\ a,\ ar$ 로 놓으면 곱이 $a^{3}$ 으로 바로 정리돼요. 또 등차수열의 합은 $n$ 에 대한 이차식, 등비수열의 합은 $r^{n}$ 꼴이라는 점으로 $S_n$ 만 보고 어떤 수열인지 알아볼 수 있어요.`;

  /* ───────── 3. 수열의 활용 ───────── */
  const s3 = r`<p class="lead-line">실생활과 시험 문제에서 수열은 대부분 <b>"규칙을 읽어 등차인지 등비인지 판단하고, 공식에 넣는 것"</b>으로 끝나요. 대표 유형 세 가지를 익혀 두세요.</p>
<div class="def"><strong class="label">대표 유형</strong>
<ul>
<li><b>이웃한 세 수 · 네 수</b>: 등차이면 $a-d,\ a,\ a+d$, 등비이면 $\dfrac{a}{r},\ a,\ ar$ 로 놓는다.</li>
<li><b>합이 일정 값 이상(이하)이 되는 최소 항</b>: $S_n$ 을 $n$ 의 식으로 쓰고 부등식을 푼다.</li>
<li><b>복리·적립</b>: 원금 $a$, 연이율 $x$ 의 복리이면 $n$ 년 뒤 $a(1+x)^{n}$ — 등비수열. 매년(월) 일정액을 쌓는 적립은 등비수열의 합이다.</li>
</ul></div>
<div class="formula"><strong class="label">적립의 원리합계</strong>
$$\text{매기 말 }a\text{ 원씩 }n\text{ 번 적립, 기간 이율 }x:\quad \frac{a\{(1+x)^{n}-1\}}{x}$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>마지막에 넣은 돈은 이자가 안 붙어 $a$, 그 전에 넣은 돈은 한 번 이자가 붙어 $a(1+x)$, 그 전 것은 $a(1+x)^{2}$ …, 첫 번째로 넣은 돈은 $a(1+x)^{n-1}$ 이에요. 이것들을 모두 더하면 첫째항 $a$, 공비 $1+x$ 인 등비수열의 $n$ 항까지의 합이 돼요.</p></div>
` +
    ex(1, r`합이 $15$, 곱이 $80$ 인 세 수가 이 순서로 등차수열을 이룰 때 세 수를 구하시오.`,
      [r`세 수를 $a-d,\ a,\ a+d$ 로 놓으면 합이 $3a=15$ 이므로 $a=5$`, r`곱 $(5-d)\times5\times(5+d)=5(25-d^{2})=80$ 에서 $d^{2}=9$, $d=\pm3$`, r`$d=3$ 이면 $2,\ 5,\ 8$ (※ $d=-3$ 이면 순서가 반대인 $8,\ 5,\ 2$)`], r`$2,\ 5,\ 8$`) +
    ex(2, r`합이 $14$, 곱이 $64$ 인 세 수가 이 순서로 등비수열을 이룰 때 세 수를 구하시오.`,
      [r`세 수를 $\dfrac{a}{r},\ a,\ ar$ 로 놓으면 곱 $a^{3}=64$ 이므로 $a=4$`, r`합 $4\left(\dfrac{1}{r}+1+r\right)=14$ 에서 $r+\dfrac{1}{r}=\dfrac{5}{2}$`, r`$2r^{2}-5r+2=0$, $(2r-1)(r-2)=0$ 이므로 $r=2$ 또는 $r=\dfrac{1}{2}$`, r`$r=2$ 이면 $2,\ 4,\ 8$ (※ $r=\dfrac12$ 이면 순서만 반대)`], r`$2,\ 4,\ 8$`) +
    ex(3, r`수열 $-3,\ 1,\ 5,\ \dots$ 의 첫째항부터 제 $n$ 항까지의 합이 처음으로 $100$ 이상이 되는 $n$ 을 구하시오.`,
      [r`첫째항 $-3$, 공차 $4$ 이므로 $S_n=\dfrac{n\{-6+4(n-1)\}}{2}=n(2n-5)$`, r`$n=8$ 이면 $8\times11=88\lt100$`, r`$n=9$ 이면 $9\times13=117\ge100$`], r`$n=9$`) +
    ex(4, r`매월 말 $10$ 만원씩 $12$ 개월 동안 월이율 $1\%$ 의 복리로 적립할 때 마지막 달 말의 원리합계를 구하시오. (단, $1.01^{12}=1.1268$ 로 계산)`,
      [r`$\dfrac{10\{(1.01)^{12}-1\}}{0.01}=\dfrac{10\times0.1268}{0.01}=126.8$`], r`약 $126.8$ 만원`) +
    warn([
      r`적립 문제에서 <b>"기초(매기 초) 적립"</b>인지 <b>"매기 말 적립"</b>인지 확인하세요. 매기 초에 넣으면 각 금액에 이자가 한 번씩 더 붙어서 전체에 $(1+x)$ 를 곱해야 해요.`,
      r`세 수를 $a-d,\ a,\ a+d$ 로 놓았을 때 $d$ 의 부호는 보통 순서(오름차순 여부)를 정해야 하나로 정해져요. 문제의 조건을 다시 읽으세요.`
    ]);
  const t3 = r`활용 문제는 <b>"무엇을 $a_1$ 로 둘지"</b>가 승부예요. 시간 순서대로 첫째항을 정하고, 증가하는 양이 "더하기"인지 "곱하기"인지만 판단하면 끝이에요. 복리 문제는 $(1+x)^{n}$ 값을 문제에서 주는 경우가 대부분이니 계산 대신 식 세우기에 집중하세요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'seq', no: 5, part: '대수', title: '등차수열과 등비수열',
    summary: '수열과 일반항, 등차수열(공차·합), 등비수열(공비·합), 수열의 활용(복리·적립)',
    sections: [
      { title: '수열과 일반항', body: s0, tip: t0 },
      { title: '등차수열', body: s1, tip: t1 },
      { title: '등비수열', body: s2, tip: t2 },
      { title: '수열의 활용', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`$a_n=5n-3$ 인 수열에서 $47$ 은 제 몇 항인가?`,
        a: r`<p>$5n-3=47$ 에서 $5n=50$, $n=10$</p><p><strong>답: 제 $10$ 항</strong></p>` },
      { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=n^{2}-4n$ 일 때 일반항 $a_n$ 을 구하시오.`,
        a: r`<p>$a_1=S_1=1-4=-3$</p><p>$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=(n^{2}-4n)-\{(n-1)^{2}-4(n-1)\}=2n-5$</p><p>$n=1$ 을 넣으면 $2-5=-3=a_1$ 이므로 성립합니다.</p><p><strong>답: $a_n=2n-5$</strong></p>` },
      { q: r`등차수열 $\{a_n\}$ 에서 $a_2+a_4=14,\ a_5=13$ 일 때 첫째항부터 제 $8$ 항까지의 합을 구하시오.`,
        a: r`<p>$a_2+a_4=2a_3=14$ 이므로 $a_3=7$</p><p>$a_5-a_3=2d=6$ 이므로 $d=3$, $a_1=a_3-2d=1$</p><p>$S_8=\dfrac{8(2\times1+7\times3)}{2}=4\times23=92$</p><p><strong>답: $92$</strong></p>` },
      { q: r`등비수열 $\{a_n\}$ 에서 $a_3=12,\ a_6=96$ 일 때 $S_7$ 을 구하시오.`,
        a: r`<p>$\dfrac{a_6}{a_3}=r^{3}=8$ 이므로 $r=2$</p><p>$a_3=ar^{2}=4a=12$ 이므로 $a=3$</p><p>$S_7=\dfrac{3(2^{7}-1)}{2-1}=3\times127=381$</p><p><strong>답: $381$</strong></p>` },
      { q: r`수열 $-3,\ 1,\ 5,\ \dots$ 의 첫째항부터 제 $n$ 항까지의 합이 처음으로 $100$ 이상이 되는 $n$ 을 구하시오.`,
        a: r`<p>첫째항 $-3$, 공차 $4$ 이므로 $S_n=\dfrac{n\{2(-3)+4(n-1)\}}{2}=n(2n-5)$</p><p>$n=8$ 일 때 $88$, $n=9$ 일 때 $117$ 이므로 처음으로 $100$ 이상이 되는 것은 $n=9$ 입니다.</p><p><strong>답: $9$</strong></p>` },
      { q: r`합이 $14$, 곱이 $64$ 인 서로 다른 세 수가 이 순서로 등비수열을 이룰 때, 세 수를 작은 것부터 쓰시오.`,
        a: r`<p>세 수를 $\dfrac{a}{r},\ a,\ ar$ 로 놓으면 $a^{3}=64$, $a=4$</p><p>$4\left(\dfrac1r+1+r\right)=14$ 에서 $r+\dfrac1r=\dfrac52$, $2r^{2}-5r+2=0$, $r=2$ 또는 $\dfrac12$</p><p>어느 경우든 세 수는 $2,\ 4,\ 8$ 입니다.</p><p><strong>답: $2,\ 4,\ 8$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 시그마(Σ)와 합의 성질 ───────── */
  const s0 = r`<p class="lead-line">$\sum$ 는 "더하라"는 약속 기호예요. $\sum_{k=1}^{n}a_k$ 는 $a_1+a_2+\cdots+a_n$ 을 짧게 쓴 것이고, 합의 성질(분배·상수배)과 거듭제곱의 합 공식 세 개만 알면 대부분의 합을 계산할 수 있어요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>시그마(Σ)</b>: 수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합을 $\displaystyle\sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n$ 으로 나타내요. $k$ 는 번호를 세는 문자(<b>더미 문자</b>)라서 $i$, $j$ 로 바꿔 써도 같은 뜻이에요.</li>
<li>아래 숫자는 <b>시작 번호</b>, 위 숫자는 <b>끝 번호</b>예요. 더해지는 항의 개수는 (끝 − 시작 + 1)개예요.</li>
<li>항상 첫째항부터가 아니어도 돼요: $\displaystyle\sum_{k=m}^{n}a_k=a_m+a_{m+1}+\cdots+a_n$.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까? (합의 성질)</strong>
<p>$\sum_{k=1}^{n}(a_k+b_k)=(a_1+b_1)+\cdots+(a_n+b_n)$ 에서 $a$ 들끼리, $b$ 들끼리 모아 더해도 결과가 같으니까 $\sum a_k+\sum b_k$ 가 돼요. 상수 $c$ 는 괄호로 묶어 $c(a_1+\cdots+a_n)$ 으로 빼낼 수 있고요. 반면 상수를 $n$ 번 더하면 $c$ 가 $n$ 개이므로 $nc$ 예요.</p></div>
<div class="formula">$$\sum_{k=1}^{n}(a_k\pm b_k)=\sum_{k=1}^{n}a_k\pm\sum_{k=1}^{n}b_k,\qquad \sum_{k=1}^{n}c\,a_k=c\sum_{k=1}^{n}a_k,\qquad \sum_{k=1}^{n}c=cn$$</div>
<div class="formula">$$\sum_{k=1}^{n}k=\frac{n(n+1)}{2},\quad \sum_{k=1}^{n}k^{2}=\frac{n(n+1)(2n+1)}{6},\quad \sum_{k=1}^{n}k^{3}=\left\{\frac{n(n+1)}{2}\right\}^{2}$$</div>
<div class="def"><strong class="label">합 $S_n$ 과 일반항 $a_n$ 의 관계</strong>
<p>첫째항부터 제 $n$ 항까지의 합을 $S_n$ 이라 하면</p>
<p>$$a_1=S_1,\qquad a_n=S_n-S_{n-1}\quad(n\ge 2)$$</p>
<p>$n\ge 2$ 일 때 구한 $a_n$ 의 식에 $n=1$ 을 넣어 $S_1$ 과 같으면 하나의 식으로 쓸 수 있고, 다르면 $a_1$ 을 따로 써서 <b>나누어</b> 적어요.</p></div>
` +
    ex(1, r`$\displaystyle\sum_{k=1}^{10}(2k+3)$ 의 값을 구하시오.`,
      [r`합의 성질로 분리: $2\sum_{k=1}^{10}k+\sum_{k=1}^{10}3$`, r`$\sum_{k=1}^{10}k=\dfrac{10\cdot11}{2}=55$, $\sum_{k=1}^{10}3=3\times10=30$`, r`$2\times55+30=140$`], r`$140$`) +
    ex(2, r`$\displaystyle\sum_{k=1}^{5}k^{2}$ 과 $\displaystyle\sum_{k=1}^{4}k^{3}$ 의 값을 구하시오.`,
      [r`$\sum_{k=1}^{5}k^2=\dfrac{5\cdot6\cdot11}{6}=55$ (직접 더하면 $1+4+9+16+25=55$)`, r`$\sum_{k=1}^{4}k^3=\left(\dfrac{4\cdot5}{2}\right)^2=100$ (직접 더하면 $1+8+27+64=100$)`], r`$55,\ 100$`) +
    ex(3, r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=n^{2}+2n$ 일 때, 일반항 $a_n$ 을 구하시오.`,
      [r`$a_1=S_1=1+2=3$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=(n^2+2n)-\{(n-1)^2+2(n-1)\}=2n+1$`, r`$n=1$ 을 넣으면 $2\cdot1+1=3=a_1$ 이므로 $n=1$ 에도 성립해요.`], r`$a_n=2n+1$`) +
    ex(4, r`$S_n=n^{2}+n+1$ 일 때 일반항 $a_n$ 을 구하시오.`,
      [r`$a_1=S_1=3$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=(n^2+n+1)-\{(n-1)^2+(n-1)+1\}=2n$`, r`$n=1$ 을 넣으면 $2$ 인데 $a_1=3$ 이므로 하나의 식으로 합칠 수 없어요.`], r`$a_1=3,\ a_n=2n\ (n\ge2)$`) +
    warn([r`$\sum_{k=1}^{n}c=c$ 라고 쓰기 쉬워요. 상수를 $n$ 번 더하므로 $cn$ 이에요.`, r`$\sum a_kb_k\neq\sum a_k\times\sum b_k$. 합의 성질은 <b>덧셈·뺄셈과 상수배</b>에만 써요.`, r`$\sum_{k=1}^{n}k^{2}$ 공식을 $\left(\sum k\right)^2$ 로 착각하지 마세요. $\sum k^3=\left(\sum k\right)^2$ 만 성립해요.`, r`시작 번호가 $1$ 이 아닐 때($\sum_{k=3}^{10}$ 등)는 $\sum_{k=1}^{10}-\sum_{k=1}^{2}$ 로 바꿔 계산해요.`, r`$a_n=S_n-S_{n-1}$ 은 $n\ge2$ 일 때만 성립하므로 $a_1$ 을 꼭 따로 확인해요.`]);
  const t0 = r`공식 세 개($\sum k,\ \sum k^2,\ \sum k^3$)는 외우되, 식이 $\sum(\text{다항식})$ 이면 "항별로 쪼개 → 상수는 밖으로 → 공식 대입" 순서로 풀면 실수가 줄어요. $\sum_{k=m}^{n}$ 은 "$n$ 까지의 합 − $(m-1)$ 까지의 합"으로 처리해요.`;

  /* ───────── 1. 여러 가지 수열의 합 ───────── */
  const s1 = r`<p class="lead-line">공식으로 바로 안 풀리는 합은 "항을 쪼개서 대부분 지워지게" 만들어요. 부분분수·유리화는 <b>이웃한 항끼리 소거</b>되는 합이고, 계차수열은 <b>차들의 합</b>으로 일반항을 만들어요.</p>
<div class="def"><strong class="label">개념 ① 다항식 꼴의 합</strong>
<p>일반항이 $k$ 의 다항식이면 $\sum k^3,\ \sum k^2,\ \sum k,\ \sum 1$ 을 각각 계산해서 더해요. 예) $k(k+1)=k^2+k$ 이므로 $\displaystyle\sum_{k=1}^{n}k(k+1)=\frac{n(n+1)(2n+1)}{6}+\frac{n(n+1)}{2}=\frac{n(n+1)(n+2)}{3}$.</p></div>
<div class="def"><strong class="label">개념 ② 부분분수로 쪼개는 합</strong>
<p>$$\frac{1}{k(k+1)}=\frac1k-\frac1{k+1},\qquad \frac{1}{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$$</p>
<p>이렇게 쪼개 더하면 중간 항이 <b>앞뒤로 소거</b>돼요(망원급수 모양).</p>
<p>$$\sum_{k=1}^{n}\frac{1}{k(k+1)}=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac1{n+1}\right)=1-\frac{1}{n+1}=\frac{n}{n+1}$$</p></div>
<div class="def"><strong class="label">개념 ③ 분모의 유리화로 소거되는 합</strong>
<p>$$\frac{1}{\sqrt{k}+\sqrt{k+1}}=\frac{\sqrt{k+1}-\sqrt{k}}{(k+1)-k}=\sqrt{k+1}-\sqrt{k}$$</p>
<p>그래서 $\displaystyle\sum_{k=1}^{n}\frac{1}{\sqrt k+\sqrt{k+1}}=\sqrt{n+1}-1$ 이에요.</p></div>
<div class="def"><strong class="label">개념 ④ 계차수열</strong>
<p>수열 $\{a_n\}$ 의 이웃한 두 항의 차 $b_n=a_{n+1}-a_n$ 을 <b>계차수열</b>이라 해요. $\{b_n\}$ 을 알면</p>
<p>$$a_n=a_1+\sum_{k=1}^{n-1}b_k\qquad(n\ge2)$$</p>
<p>$n=1$ 일 때도 식이 성립하는지(합이 $0$ 이 되는지) 확인해요.</p></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$a_2=a_1+b_1,\ a_3=a_2+b_2=a_1+b_1+b_2,\ \dots$ 처럼 계단을 한 칸씩 올라가는 만큼($b$) 더해 가면 $a_n$ 은 $a_1$ 에 $b_1$ 부터 $b_{n-1}$ 까지 더한 값이에요. 합의 끝 번호가 $n$ 이 아니라 $n-1$ 인 이유예요.</p></div>
` +
    ex(1, r`$\displaystyle\sum_{k=1}^{10}k(k+1)$ 의 값을 구하시오.`,
      [r`공식: $\dfrac{n(n+1)(n+2)}{3}$ 에 $n=10$ 을 대입`, r`$\dfrac{10\cdot11\cdot12}{3}=440$`], r`$440$`) +
    ex(2, r`$\displaystyle\sum_{k=1}^{9}\frac{1}{k(k+1)}$ 의 값을 구하시오.`,
      [r`$\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac1{k+1}$ 로 쪼개 더하면 $1-\dfrac1{10}$`, r`$=\dfrac{9}{10}$`], r`$\dfrac{9}{10}$`) +
    ex(3, r`$\displaystyle\sum_{k=1}^{8}\frac{1}{k(k+2)}$ 의 값을 구하시오.`,
      [r`$\dfrac{1}{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$`, r`소거하면 남는 것은 앞쪽 두 항 $1,\ \dfrac12$ 와 뒤쪽 두 항 $-\dfrac19,\ -\dfrac1{10}$`, r`$\dfrac12\left(1+\dfrac12-\dfrac19-\dfrac1{10}\right)=\dfrac12\cdot\dfrac{116}{90}=\dfrac{29}{45}$`], r`$\dfrac{29}{45}$`) +
    ex(4, r`$\displaystyle\sum_{k=1}^{15}\frac{1}{\sqrt k+\sqrt{k+1}}$ 의 값을 구하시오.`,
      [r`각 항을 유리화하면 $\sqrt{k+1}-\sqrt k$`, r`합은 $\sqrt{16}-\sqrt1=4-1=3$`], r`$3$`) +
    ex(5, r`수열 $1,\ 3,\ 7,\ 13,\ 21,\ \dots$ 의 일반항 $a_n$ 을 구하시오.`,
      [r`계차수열: $2,\ 4,\ 6,\ 8,\ \dots$ 이므로 $b_n=2n$`, r`$a_n=a_1+\sum_{k=1}^{n-1}2k=1+(n-1)n=n^2-n+1$`, r`$n=1$ 일 때 $1-1+1=1$ 로 $a_1$ 과 같아요. (확인: $a_5=25-5+1=21$)`], r`$a_n=n^2-n+1$`) +
    ex(6, r`$1+(1+2)+(1+2+3)+\cdots+(1+2+\cdots+10)$ 의 값을 구하시오.`,
      [r`제 $k$ 항은 $1+2+\cdots+k=\dfrac{k(k+1)}{2}$`, r`$\sum_{k=1}^{10}\dfrac{k(k+1)}{2}=\dfrac12\cdot440=220$`], r`$220$`) +
    warn([r`부분분수에서 $\dfrac{1}{k(k+2)}$ 는 앞에 $\dfrac12$ 를 빠뜨리기 쉬워요. 분모의 두 인수의 차($2$)로 나누어야 해요.`, r`간격이 $2$ 인 합은 남는 항이 <b>앞 두 개, 뒤 두 개</b>예요. 앞 한 개, 뒤 한 개만 남긴다고 착각하지 마세요.`, r`계차수열의 합은 $\sum_{k=1}^{n-1}$ 까지예요. 끝 번호를 $n$ 으로 쓰면 틀려요.`, r`$\sum k(k+1)$ 같은 곱 꼴은 전개해 $\sum k^2+\sum k$ 로 풀거나, 공식 $\dfrac{n(n+1)(n+2)}{3}$ 을 써요.`]);
  const t1 = r`합이 "분수 꼴"이면 먼저 부분분수, "근호 꼴"이면 유리화, "$1,\ 1+2,\ 1+2+3,\dots$ 꼴"이면 제 $k$ 항을 먼저 $k$ 의 식으로 쓰는 것이 출발점이에요. 소거 후 남는 항의 <b>개수</b>를 눈으로 세어 확인하세요.`;

  /* ───────── 2. 수열의 귀납적 정의 ───────── */
  const s2 = r`<p class="lead-line">귀납적 정의는 "첫 항 몇 개와, 앞의 항으로 다음 항을 만드는 규칙(점화식)"으로 수열을 정하는 방법이에요. 점화식의 모양을 알아보고 일반항으로 바꾸는 것이 핵심이에요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>점화식</b>: 이웃한 항들 사이의 관계식. 예) $a_{n+1}=a_n+3$</li>
<li><b>귀납적 정의</b>: 첫째항(또는 처음 몇 개 항)과 점화식으로 수열을 정하는 것. 처음 항을 알아야 수열이 하나로 정해져요.</li>
</ul></div>
<div class="formula">$$\begin{aligned}
&a_{n+1}-a_n=d\ (\text{일정}) &&\Rightarrow\ \text{등차수열},\ a_n=a_1+(n-1)d\\
&a_{n+1}=r\,a_n &&\Rightarrow\ \text{등비수열},\ a_n=a_1r^{n-1}\\
&2a_{n+1}=a_n+a_{n+2} &&\Rightarrow\ \text{등차수열}\\
&a_{n+1}^{2}=a_na_{n+2} &&\Rightarrow\ \text{등비수열}\\
&a_{n+1}-a_n=f(n) &&\Rightarrow\ a_n=a_1+\sum_{k=1}^{n-1}f(k)\ (\text{계차})
\end{aligned}$$</div>
<div class="def"><strong class="label">$a_{n+1}=p\,a_n+q$ 꼴 ($p\ne1$)</strong>
<p>$\alpha=p\alpha+q$ 를 만족하는 $\alpha=\dfrac{q}{1-p}$ 를 구해 두 식을 빼면 $a_{n+1}-\alpha=p\,(a_n-\alpha)$ 가 돼요. 즉 $\{a_n-\alpha\}$ 는 <b>공비 $p$ 인 등비수열</b>이라 $a_n=\alpha+(a_1-\alpha)p^{n-1}$ 이에요.</p></div>
` +
    ex(1, r`$a_1=2,\ a_{n+1}=a_n+3$ 으로 정의된 수열의 일반항을 구하시오.`,
      [r`차가 $3$ 으로 일정하므로 등차수열 (공차 $3$)`, r`$a_n=2+(n-1)\cdot3=3n-1$`], r`$a_n=3n-1$`) +
    ex(2, r`$a_1=3,\ a_{n+1}=2a_n$ 으로 정의된 수열의 제 $5$ 항을 구하시오.`,
      [r`공비 $2$ 인 등비수열이므로 $a_n=3\cdot2^{n-1}$`, r`$a_5=3\cdot2^{4}=48$ (확인: $3,6,12,24,48$)`], r`$48$`) +
    ex(3, r`$a_1=3,\ a_{n+1}=3a_n-4$ 의 일반항을 구하시오.`,
      [r`$\alpha=3\alpha-4$ 에서 $\alpha=2$`, r`$a_{n+1}-2=3(a_n-2)$ 이므로 $\{a_n-2\}$ 는 첫째항 $a_1-2=1$, 공비 $3$ 인 등비수열`, r`$a_n-2=3^{n-1}$, 따라서 $a_n=3^{n-1}+2$ (확인: $a_2=5,\ a_3=11$)`], r`$a_n=3^{n-1}+2$`) +
    ex(4, r`$a_1=1,\ a_2=1,\ a_{n+2}=a_n+a_{n+1}$ 일 때 $a_8$ 을 구하시오.`,
      [r`앞의 두 항을 더해 다음 항을 만들어요(피보나치 수열).`, r`$1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21$`], r`$a_8=21$`) +
    ex(5, r`$a_1=1,\ a_{n+1}=2a_n+1$ 일 때 일반항을 구하시오.`,
      [r`$\alpha=2\alpha+1$ 에서 $\alpha=-1$`, r`$a_{n+1}+1=2(a_n+1)$, 첫째항 $a_1+1=2$, 공비 $2$`, r`$a_n+1=2^{n}$ 이므로 $a_n=2^{n}-1$ (확인: $1,3,7,15,\dots$)`], r`$a_n=2^{n}-1$`) +
    warn([r`$a_{n+1}=pa_n+q$ 에서 $\{a_n\}$ 자체가 등비수열이라고 착각하지 마세요. $\alpha$ 를 빼 준 $\{a_n-\alpha\}$ 가 등비수열이에요.`, r`$a_{n+2}=a_n+a_{n+1}$ 처럼 두 항이 필요한 식은 <b>처음 두 항</b>이 주어져야 해요.`, r`계차수열로 일반항을 만들 때 $n\ge2$ 조건과 $n=1$ 확인을 잊지 마세요.`]);
  const t2 = r`점화식을 보면 먼저 "차가 일정? 비가 일정? $a_{n+1}-a_n$ 이 $n$ 의 식? $pa_n+q$ 꼴?" 네 가지 중 어디에 속하는지 분류하세요. 작은 $n$ 에 대입해 처음 4~5개 항을 적어 보면 규칙을 확인할 수 있어요.`;

  /* ───────── 3. 수학적 귀납법 ───────── */
  const s3 = r`<p class="lead-line">수학적 귀납법은 "도미노"예요. 첫 도미노를 쓰러뜨리고($n=1$ 일 때 성립), 어떤 도미노가 쓰러지면 다음 것도 쓰러진다($n=k\Rightarrow n=k+1$)는 것을 보이면, 모든 자연수 $n$ 에서 성립한다고 말할 수 있어요.</p>
<div class="def"><strong class="label">개념: 증명의 두 단계</strong>
<p>자연수 $n$ 에 대한 명제 $p(n)$ 이 모든 자연수 $n$ 에서 성립함을 보이려면</p>
<ol>
<li>$n=1$ 일 때 $p(1)$ 이 성립한다.</li>
<li>$n=k$ 일 때 $p(k)$ 가 성립한다고 <b>가정</b>하면 $n=k+1$ 일 때 $p(k+1)$ 도 성립한다.</li>
</ol>
<p>이 두 가지를 보이면 $p(1)\Rightarrow p(2)\Rightarrow p(3)\Rightarrow\cdots$ 이 이어져 모든 자연수에서 성립해요. 시작이 $n=n_0$ 인 경우(예: $n\ge5$)에는 $n=n_0$ 에서 시작해요.</p></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>1단계는 첫 도미노를 밀어 쓰러뜨리는 일이고, 2단계는 "도미노 사이 간격이 충분히 좁아서 $k$ 번째가 쓰러지면 $(k+1)$ 번째도 쓰러진다"는 보장이에요. 둘 중 하나라도 빠지면 연쇄가 시작되지 않거나 중간에 끊겨요.</p></div>
<div class="def"><strong class="label">증명의 요령</strong>
<ul>
<li>등식: $n=k$ 일 때의 식을 <b>가정으로 사용</b>해 $n=k+1$ 의 좌변을 $(\text{좌변의 }k\text{ 까지의 합})+(\text{새 항})$ 으로 고쳐요.</li>
<li>배수·약수: $n=k+1$ 의 식에서 $n=k$ 의 식이 보이도록 변형해요(예: $4^{k+1}-1=4(4^k-1)+3$).</li>
<li>부등식: 가정 부등식의 양변에 같은 수를 곱하거나 더한 뒤, 목표 부등식과 크기를 비교해요.</li>
</ul></div>
` +
    ex(1, r`모든 자연수 $n$ 에 대하여 $1+2+3+\cdots+n=\dfrac{n(n+1)}{2}$ 임을 증명하시오.`,
      [r`(i) $n=1$ 일 때: 좌변 $=1$, 우변 $=\dfrac{1\cdot2}{2}=1$ 이므로 성립해요.`, r`(ii) $n=k$ 일 때 성립한다고 가정하면 $1+2+\cdots+k=\dfrac{k(k+1)}{2}$`, r`양변에 $k+1$ 을 더하면 $1+2+\cdots+k+(k+1)=\dfrac{k(k+1)}{2}+(k+1)=\dfrac{(k+1)(k+2)}{2}$`, r`이것은 $n=k+1$ 일 때의 식이므로 성립해요. (i), (ii) 에 의해 모든 자연수 $n$ 에서 성립해요.`], r`증명 끝`) +
    ex(2, r`모든 자연수 $n$ 에 대하여 $4^{n}-1$ 은 $3$ 의 배수임을 증명하시오.`,
      [r`(i) $n=1$: $4-1=3$ 은 $3$ 의 배수예요.`, r`(ii) $n=k$ 일 때 $4^{k}-1=3m$ ($m$ 은 자연수)이라 가정하면 $4^{k}=3m+1$`, r`$4^{k+1}-1=4\cdot4^{k}-1=4(3m+1)-1=12m+3=3(4m+1)$ 이므로 $3$ 의 배수예요.`, r`(i), (ii) 에 의해 모든 자연수 $n$ 에서 성립해요.`], r`증명 끝`) +
    ex(3, r`$n\ge5$ 인 모든 자연수 $n$ 에 대하여 $2^{n}\gt n^{2}$ 임을 증명하시오.`,
      [r`(i) $n=5$: $2^5=32\gt25=5^2$ 이므로 성립해요.`, r`(ii) $n=k\ (k\ge5)$ 일 때 $2^{k}\gt k^{2}$ 이라 가정하면 $2^{k+1}=2\cdot2^{k}\gt2k^{2}$`, r`$2k^{2}-(k+1)^{2}=k^{2}-2k-1=(k-1)^{2}-2\gt0$ ($k\ge5$) 이므로 $2k^{2}\gt(k+1)^{2}$`, r`따라서 $2^{k+1}\gt(k+1)^{2}$. $n\ge5$ 인 모든 자연수에서 성립해요.`], r`증명 끝`) +
    ex(4, r`$a_1=1,\ a_{n+1}=a_n+2n+1$ 일 때 $a_n=n^{2}$ 임을 수학적 귀납법으로 보이시오.`,
      [r`(i) $n=1$: $a_1=1=1^2$ 이므로 성립해요.`, r`(ii) $a_k=k^{2}$ 이라 가정하면 $a_{k+1}=a_k+2k+1=k^{2}+2k+1=(k+1)^{2}$`, r`$n=k+1$ 에서도 성립하므로 모든 자연수 $n$ 에서 $a_n=n^2$ 이에요.`], r`증명 끝`) +
    warn([r`(i) 첫 단계를 확인하지 않고 (ii) 만 보이면 증명이 아니에요. (ii) 만 보이면 거짓인 명제도 "성립"해 보일 수 있어요.`, r`(ii) 에서 $n=k+1$ 일 때를 보일 때, 보이려는 결론을 가정으로 써 버리지 마세요. 가정은 $n=k$ 일 때뿐이에요.`, r`시작이 $n=1$ 이 아닌 명제(예: $n\ge5$)는 그 시작 번호에서 (i) 를 확인해야 해요.`, r`증명의 끝에 "(i), (ii) 에 의하여 모든 자연수 $n$ 에 대하여 성립한다"는 결론 문장을 꼭 써요.`]);
  const t3 = r`서술형은 "(i) 시작 확인 → (ii) 가정 → 변형 → 결론" 틀을 그대로 쓰면 돼요. 등식은 <b>가정한 식의 양변에 새 항을 더하기</b>, 배수는 <b>$4^{k+1}-1=4(4^k-1)+3$</b> 같은 변형이 정석이에요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'sumseq', no: 6, part: '대수', title: '수열의 합과 수학적 귀납법',
    summary: '시그마와 합의 성질, 부분분수·유리화·계차수열의 합, 점화식과 귀납적 정의, 수학적 귀납법',
    sections: [
      { title: '시그마(Σ)와 합의 성질', body: s0, tip: t0 },
      { title: '여러 가지 수열의 합', body: s1, tip: t1 },
      { title: '수열의 귀납적 정의', body: s2, tip: t2 },
      { title: '수학적 귀납법', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`$\displaystyle\sum_{k=1}^{n}(2k-1)$ 을 $n$ 의 식으로 나타내시오.`,
        a: r`<p>$2\cdot\dfrac{n(n+1)}{2}-n=n(n+1)-n=n^2$ (홀수의 합은 제곱수)</p><p><strong>답: $n^{2}$</strong></p>` },
      { q: r`$\displaystyle\sum_{k=1}^{6}(k^{2}-3k+1)$ 의 값을 구하시오.`,
        a: r`<p>$\sum k^2=91,\ \sum k=21,\ \sum 1=6$ 이므로 $91-63+6=34$</p><p><strong>답: $34$</strong></p>` },
      { q: r`$S_n=2^{n}-1$ 일 때 일반항 $a_n$ 을 구하시오.`,
        a: r`<p>$a_1=S_1=1$. $n\ge2$ 에서 $a_n=S_n-S_{n-1}=2^{n}-2^{n-1}=2^{n-1}$. $n=1$ 에서도 $2^0=1$ 로 성립.</p><p><strong>답: $a_n=2^{n-1}$</strong></p>` },
      { q: r`$\displaystyle\sum_{k=1}^{n}\frac{1}{k(k+1)}=\frac{9}{10}$ 일 때 $n$ 의 값을 구하시오.`,
        a: r`<p>$\dfrac{n}{n+1}=\dfrac{9}{10}$ 이므로 $10n=9n+9$, $n=9$</p><p><strong>답: $9$</strong></p>` },
      { q: r`$a_1=3,\ a_{n+1}=a_n+2n$ 일 때 $a_{10}$ 을 구하시오.`,
        a: r`<p>$a_{10}=3+\sum_{k=1}^{9}2k=3+2\cdot45=93$ (일반항 $a_n=n^2-n+3$, $a_{10}=100-10+3=93$)</p><p><strong>답: $93$</strong></p>` },
      { q: r`수열 $\{a_n\}$ 이 $a_1=2,\ a_{n+1}=2a_n+1$ 을 만족할 때, $a_n=3\cdot2^{n-1}-1$ 임을 수학적 귀납법으로 보이시오.`,
        a: r`<p>(i) $n=1$: $3\cdot1-1=2=a_1$ 성립.</p><p>(ii) $a_k=3\cdot2^{k-1}-1$ 이라 가정하면 $a_{k+1}=2a_k+1=2(3\cdot2^{k-1}-1)+1=3\cdot2^{k}-1$ 이므로 $n=k+1$ 에서도 성립해요.</p><p><strong>답: 증명 끝</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 함수의 극한의 뜻 ───────── */
  const s0 = r`<p class="lead-line">극한은 "$x$ 가 $a$ 에 한없이 가까워질 때, $f(x)$ 는 어떤 값에 한없이 가까워지는가?"를 묻는 개념이에요. $x=a$ 에서의 <b>함숫값</b>이 아니라 $a$ <b>근처</b>에서의 <b>행동</b>을 보는 거예요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>극한값</b>: $x$ 가 $a$ 가 아니면서 $a$ 에 한없이 가까워질 때 $f(x)$ 가 일정한 값 $L$ 에 한없이 가까워지면 $\displaystyle\lim_{x\to a}f(x)=L$ 이라 쓰고, $L$ 을 $x=a$ 에서의 <b>극한값</b>(또는 극한)이라 해요.</li>
<li><b>우극한</b> $\displaystyle\lim_{x\to a+}f(x)$: $x$ 가 $a$ 보다 큰 쪽(오른쪽)에서 $a$ 에 다가갈 때의 값</li>
<li><b>좌극한</b> $\displaystyle\lim_{x\to a-}f(x)$: $x$ 가 $a$ 보다 작은 쪽(왼쪽)에서 $a$ 에 다가갈 때의 값</li>
<li><b>발산</b>: 극한값이 존재하지 않는 경우. 값이 한없이 커지면 $\infty$ (양의 무한대), 한없이 작아지면 $-\infty$ (음의 무한대)로 발산한다고 해요.</li>
</ul></div>
<div class="formula">$$\lim_{x\to a}f(x)=L\iff \lim_{x\to a+}f(x)=\lim_{x\to a-}f(x)=L$$</div>
<p>즉 좌극한과 우극한이 <b>둘 다 존재하고 서로 같을 때만</b> 극한값이 존재해요. 둘 중 하나라도 없거나 둘이 다르면 극한은 존재하지 않아요.</p>
<div class="why"><strong class="label">왜 함숫값과 따로 생각할까?</strong>
<p>$f(x)=\dfrac{x^{2}-1}{x-1}$ 은 $x=1$ 에서 분모가 $0$ 이라 값이 정의되지 않아요. 그런데 $x$ 가 $1$ 에 가까울 때 값을 표로 만들어 보면 $x=0.9$ 일 때 $1.9$, $x=0.99$ 일 때 $1.99$, $x=1.01$ 일 때 $2.01$, $x=1.1$ 일 때 $2.1$ 이에요. $x$ 가 $1$ 에 다가갈수록 $f(x)$ 는 $2$ 에 다가가죠. 그래서 $f(1)$ 은 없어도 극한값은 $2$ 라고 말할 수 있어요. 극한은 "그 점에서의 값"이 아니라 "그 점으로 다가갈 때의 목적지"예요.</p></div>
<h3>$x\to\infty$ 일 때의 극한</h3>
<p>$x$ 가 한없이 커질 때($x\to\infty$) 또는 한없이 작아질 때($x\to-\infty$) $f(x)$ 가 어떤 값에 다가가는지도 같은 방식으로 따져요. 예를 들어 $\displaystyle\lim_{x\to\infty}\frac{1}{x}=0$, $\displaystyle\lim_{x\to-\infty}\frac{1}{x}=0$ 이고, $\displaystyle\lim_{x\to\infty}x^{2}=\infty$ 처럼 발산하는 경우도 있어요. 이때 $\infty$ 는 "수"가 아니라 "한없이 커지는 상태"를 나타내는 기호예요.</p>
${ex(1, r`$\displaystyle\lim_{x\to0}\frac{|x|}{x}$ 의 극한이 존재하는지 조사하시오.`,
    [r`$x\gt0$ 이면 $\dfrac{|x|}{x}=\dfrac{x}{x}=1$ 이므로 우극한은 $1$`, r`$x\lt0$ 이면 $\dfrac{|x|}{x}=\dfrac{-x}{x}=-1$ 이므로 좌극한은 $-1$`, r`좌극한과 우극한이 다르므로 극한은 존재하지 않아요.`], '극한이 존재하지 않는다')}
${ex(2, r`$f(x)=\begin{cases}x+2 & (x\lt1)\\ 5-2x & (x\ge1)\end{cases}$ 일 때 $\displaystyle\lim_{x\to1}f(x)$ 를 구하시오.`,
    [r`좌극한: $x\lt1$ 이므로 $\displaystyle\lim_{x\to1-}(x+2)=3$`, r`우극한: $x\gt1$ 이므로 $\displaystyle\lim_{x\to1+}(5-2x)=3$`, r`두 값이 같으므로 극한값이 존재해요.`], '$3$')}
${ex(3, r`$\displaystyle\lim_{x\to2}\frac{1}{(x-2)^{2}}$ 은 어떻게 되는가?`,
    [r`$x$ 가 $2$ 에 가까워지면 $(x-2)^{2}$ 은 양수이면서 $0$ 에 한없이 가까워져요.`, r`그래서 $\dfrac{1}{(x-2)^{2}}$ 은 한없이 커져요(좌우 모두 같은 방향).`], r`$\infty$ 로 발산`)}
${warn([r`$\displaystyle\lim_{x\to a}f(x)=f(a)$ 라고 항상 생각하는 것: $f(a)$ 가 없거나 극한값과 다를 수 있어요. 둘이 같아야 "연속"이에요(다음 단원).`, r`$x\to a$ 일 때 $x=a$ 는 <b>대입하지 않는 것</b>이 원칙이에요. "가까워지는" 것이지 "같아지는" 것이 아니에요.`, r`$\infty$ 를 수처럼 계산하는 것($\infty-\infty=0$ 등). 부정형은 반드시 식을 변형해서 풀어야 해요.`])}`;
  const t0 = r`<p>극한 문제에서 "좌극한 = 우극한"을 확인하라는 말은 <b>그래프가 끊어지거나 꺾이는 점</b>(절댓값, 구간별 함수, 가우스 기호)에서 특히 중요해요. 그래프가 주어지면 점 $(a,\ f(a))$ 의 색칠된 점·빈 점에 속지 말고 "곡선이 어느 높이로 다가가는가"만 읽으세요.</p>
<p>가우스 기호 $[x]$ 가 들어간 함수는 $x$ 가 정수일 때 좌극한과 우극한이 달라지는 경우가 많으니 정수 근처에서 먼저 따져 보세요.</p>`;

  /* ───────── 1. 극한의 성질과 계산 ───────── */
  const s1 = r`<p class="lead-line">두 함수의 극한값이 각각 존재하면, 합·차·곱·몫의 극한은 <b>극한값끼리 합·차·곱·몫</b>을 하면 돼요. 다항함수는 그냥 $a$ 를 대입하면 극한이에요.</p>
<div class="def"><strong class="label">극한의 성질</strong>
<p>$\displaystyle\lim_{x\to a}f(x)=\alpha,\ \lim_{x\to a}g(x)=\beta$ ($\alpha,\ \beta$ 는 실수)일 때</p>
<ul>
<li>$\displaystyle\lim_{x\to a}\{f(x)\pm g(x)\}=\alpha\pm\beta$ (복부호 동순)</li>
<li>$\displaystyle\lim_{x\to a}c\,f(x)=c\alpha$ ($c$ 는 상수)</li>
<li>$\displaystyle\lim_{x\to a}f(x)g(x)=\alpha\beta$</li>
<li>$\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\alpha}{\beta}$ (단, $\beta\ne0$)</li>
</ul></div>
<div class="formula">$$\lim_{x\to a}f(x)=f(a)\quad (f\text{ 가 다항함수일 때})$$</div>
<div class="why"><strong class="label">왜 이렇게 될까?</strong>
<p>$f(x)$ 가 $\alpha$ 에, $g(x)$ 가 $\beta$ 에 한없이 가까워지면 $f(x)+g(x)$ 는 $\alpha+\beta$ 에, $f(x)g(x)$ 는 $\alpha\beta$ 에 한없이 가까워지는 것이 자연스러워요. 이 성질들 덕분에 복잡한 식의 극한을 "쉬운 조각의 극한"으로 나눠 계산할 수 있어요. 나눗셈만은 분모의 극한이 $0$ 이면 쓸 수 없어서 따로 처리해야 해요(다음 개념).</p></div>
<h3>$f(x)$ 와 $g(x)$ 의 극한 조건에서 값 구하기</h3>
<p>$\displaystyle\lim_{x\to a}f(x)=2,\ \lim_{x\to a}g(x)=-3$ 처럼 극한값만 주어지면 위 성질을 그대로 써서 $\displaystyle\lim_{x\to a}\{2f(x)-g(x)\}=2\cdot2-(-3)=7$ 처럼 계산해요. 이때 "각각의 극한이 존재한다"는 조건이 꼭 필요해요.</p>
${ex(1, r`$\displaystyle\lim_{x\to2}(x^{3}-3x+4)$ 를 구하시오.`,
    [r`다항함수이므로 $x=2$ 를 대입해요.`, r`$2^{3}-3\cdot2+4=8-6+4=6$`], '$6$')}
${ex(2, r`$\displaystyle\lim_{x\to1}f(x)=3,\ \lim_{x\to1}g(x)=-2$ 일 때 $\displaystyle\lim_{x\to1}\frac{2f(x)+g(x)}{f(x)g(x)}$ 를 구하시오.`,
    [r`분자: $2\cdot3+(-2)=4$`, r`분모: $3\cdot(-2)=-6$ (분모의 극한이 $0$ 이 아니므로 가능)`, r`$\dfrac{4}{-6}=-\dfrac{2}{3}$`], r`$-\dfrac{2}{3}$`)}
${ex(3, r`$\displaystyle\lim_{x\to-1}\frac{x^{2}+3x}{x+4}$ 를 구하시오.`,
    [r`분모에 $x=-1$ 을 대입하면 $3\ne0$ 이므로 그대로 대입해도 돼요.`, r`$\dfrac{1-3}{3}=-\dfrac{2}{3}$`], r`$-\dfrac{2}{3}$`)}
${warn([r`분모의 극한이 $0$ 인데 "$\dfrac{\alpha}{0}$" 로 쓰고 끝내는 것: 분자가 $0$ 이면 부정형, $0$ 이 아니면 발산이므로 반드시 다음 단계가 필요해요.`, r`$f(x)$ 와 $g(x)$ 중 하나가 발산하는데 합·곱의 성질을 쓰는 것: 각각 수렴(극한값이 실수)해야만 성질을 쓸 수 있어요.`])}`;
  const t1 = r`<p>"$\displaystyle\lim_{x\to a}\{f(x)+g(x)\}$ 가 존재한다"고 해서 $\displaystyle\lim_{x\to a}f(x)$ 와 $\displaystyle\lim_{x\to a}g(x)$ 가 각각 존재한다고 단정하면 안 돼요. 예: $f(x)=\dfrac{1}{x},\ g(x)=-\dfrac{1}{x}$ 이면 합은 $0$ 이지만 각각은 $x\to0$ 에서 발산해요. 거꾸로, 각각이 존재하면 합은 항상 존재해요.</p>`;

  /* ───────── 2. 부정형의 극한 ───────── */
  const s2 = r`<p class="lead-line">$\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $\infty-\infty$ 꼴은 그대로는 값을 알 수 없어서 <b>부정형</b>이라 해요. 식을 바꿔서 "대입해도 되는 꼴"로 만드는 것이 핵심이에요.</p>
<div class="def"><strong class="label">유형별 해결 방법</strong>
<ul>
<li><b>$\dfrac{0}{0}$ 꼴 (다항식)</b>: 분자·분모를 <b>인수분해</b>해서 $(x-a)$ 를 약분한 뒤 대입해요.</li>
<li><b>$\dfrac{0}{0}$ 꼴 (무리식)</b>: 근호가 있는 쪽을 <b>유리화</b>(켤레식을 분자·분모에 곱함)해서 $(x-a)$ 를 약분해요.</li>
<li><b>$\dfrac{\infty}{\infty}$ 꼴</b>: 분자·분모를 분모의 <b>최고차항</b>으로 나눠요. 그러면 $\dfrac{1}{x}$ 꼴은 $0$ 으로 가요.</li>
<li><b>$\infty-\infty$ 꼴</b>: 근호가 있으면 <b>유리화</b>해서 $\dfrac{\cdot}{\infty}$ 꼴로 바꾸고, 다항식이면 최고차항으로 묶어요.</li>
</ul></div>
<div class="formula">$$\lim_{x\to\infty}\frac{a_nx^{n}+\cdots}{b_mx^{m}+\cdots}=\begin{cases}0 & (n\lt m)\\[2pt] \dfrac{a_n}{b_m} & (n=m)\\[4pt] \pm\infty & (n\gt m)\end{cases}$$</div>
<div class="why"><strong class="label">왜 약분해도 될까?</strong>
<p>극한에서 $x\to a$ 는 "$x$ 가 $a$ 에 <b>가까워지지만 $a$ 는 아니다</b>"라는 뜻이에요. 그래서 $x\ne a$, 즉 $x-a\ne0$ 이므로 $\dfrac{x-a}{x-a}=1$ 로 약분해도 돼요. 이게 $\dfrac{0}{0}$ 꼴을 푸는 열쇠예요. 또 $x$ 가 한없이 커지면 $\dfrac{1}{x},\ \dfrac{1}{x^{2}}$ 은 $0$ 에 다가가니까, 최고차항으로 나누면 남는 건 계수의 비율뿐이에요.</p></div>
${ex(1, r`$\displaystyle\lim_{x\to3}\frac{x^{2}-9}{x^{2}-5x+6}$ 를 구하시오.`,
    [r`$x=3$ 을 대입하면 $\dfrac{0}{0}$ 꼴이에요.`, r`인수분해: $\dfrac{(x-3)(x+3)}{(x-3)(x-2)}=\dfrac{x+3}{x-2}$ ($x\ne3$)`, r`$x=3$ 대입: $\dfrac{6}{1}=6$`], '$6$')}
${ex(2, r`$\displaystyle\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}$ 를 구하시오.`,
    [r`$\dfrac{0}{0}$ 꼴이므로 분자의 켤레식 $\sqrt{x+4}+2$ 를 분자·분모에 곱해요.`, r`$\dfrac{(x+4)-4}{x(\sqrt{x+4}+2)}=\dfrac{x}{x(\sqrt{x+4}+2)}=\dfrac{1}{\sqrt{x+4}+2}$`, r`$x\to0$ : $\dfrac{1}{2+2}=\dfrac{1}{4}$`], r`$\dfrac{1}{4}$`)}
${ex(3, r`$\displaystyle\lim_{x\to\infty}\frac{3x^{2}+x}{x^{2}-5}$ 를 구하시오.`,
    [r`분자·분모를 $x^{2}$ 으로 나눠요: $\dfrac{3+\frac{1}{x}}{1-\frac{5}{x^{2}}}$`, r`$x\to\infty$ 이면 $\dfrac{1}{x}\to0,\ \dfrac{5}{x^{2}}\to0$ 이므로 $\dfrac{3}{1}=3$`], '$3$')}
${ex(4, r`$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^{2}+4x}-x\right)$ 를 구하시오.`,
    [r`$\infty-\infty$ 꼴이므로 켤레식 $\sqrt{x^{2}+4x}+x$ 를 곱하고 나눠요.`, r`$\dfrac{(x^{2}+4x)-x^{2}}{\sqrt{x^{2}+4x}+x}=\dfrac{4x}{\sqrt{x^{2}+4x}+x}$`, r`분자·분모를 $x$ 로 나누면 $\dfrac{4}{\sqrt{1+\frac{4}{x}}+1}\to\dfrac{4}{1+1}=2$`], '$2$')}
${warn([r`$x\to-\infty$ 일 때 $\sqrt{x^{2}}=|x|=-x$ 임을 잊는 것: $x$ 로 나눌 때 근호 안으로 들어가면 부호가 바뀌어요.`, r`약분하기 전에 대입한 값이 $\dfrac{0}{0}$ 인지 확인하지 않고 바로 약분하는 것: 먼저 대입해서 꼴을 확인하세요.`, r`$\infty-\infty$ 를 $0$ 이라고 쓰는 것: 위의 예시 4 에서 보듯 답이 $2$ 였어요.`])}`;
  const t2 = r`<p>$\dfrac{\infty}{\infty}$ 꼴은 "<b>차수 비교</b>"만으로 즉시 답이 나와요. 분자 차수가 낮으면 $0$, 같으면 최고차항 계수의 비, 높으면 $\pm\infty$. 시간이 절약돼요.</p>
<p>$x\to-\infty$ 인 문제는 $x=-t$ ($t\to\infty$) 로 치환하면 부호 실수를 줄일 수 있어요. $\infty-\infty$ 꼴에서 무리식이면 무조건 유리화부터 떠올리세요.</p>`;

  /* ───────── 3. 극한의 활용 ───────── */
  const s3 = r`<p class="lead-line">극한값이 주어졌을 때 식 안의 <b>미정계수</b>를 구하거나, 함수의 <b>정체(차수, 인수)</b>를 알아내는 문제가 출제의 핵심이에요. 비결은 "$\dfrac{\ }{\ }$ 꼴의 극한이 실수로 수렴하는데 분모가 $0$ 으로 가면 분자도 $0$ 으로 가야 한다"는 한 문장이에요.</p>
<div class="def"><strong class="label">핵심 원리</strong>
<ul>
<li>$\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}=L$ (실수)이고 $\displaystyle\lim_{x\to a}g(x)=0$ 이면 $\displaystyle\lim_{x\to a}f(x)=0$ 이에요.</li>
<li>$\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}=L\ne0$ 이고 $\displaystyle\lim_{x\to a}f(x)=0$ 이면 $\displaystyle\lim_{x\to a}g(x)=0$ 이에요.</li>
<li>$\displaystyle\lim_{x\to\infty}\frac{f(x)}{g(x)}=L\ne0$ (다항함수)이면 $f$ 와 $g$ 의 <b>차수가 같고</b> $L$ 은 최고차항 계수의 비예요.</li>
<li>(<b>샌드위치</b> 정리) $f(x)\le h(x)\le g(x)$ 이고 $\displaystyle\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=L$ 이면 $\displaystyle\lim_{x\to a}h(x)=L$ 이에요.</li>
</ul></div>
<div class="why"><strong class="label">왜 분자도 0 이어야 할까?</strong>
<p>분모가 $0$ 으로 가는데 분자가 $0$ 이 아닌 값에 다가가면 몫은 한없이 커져 발산해요. 그런데 극한이 실수 $L$ 로 수렴한다고 했으니 분자도 반드시 $0$ 으로 가야 해요. 식으로는 $f(x)=\dfrac{f(x)}{g(x)}\cdot g(x)\to L\cdot0=0$ 이에요.</p></div>
${ex(1, r`$\displaystyle\lim_{x\to1}\frac{x^{2}+ax+b}{x-1}=3$ 일 때 상수 $a,\ b$ 에 대하여 $a+b$ 의 값을 구하시오.`,
    [r`분모가 $0$ 으로 가고 극한이 실수이므로 분자도 $0$: $1+a+b=0$, 즉 $b=-1-a$`, r`분자 $=x^{2}+ax-1-a=(x-1)(x+1+a)$ 이므로 극한 $=\displaystyle\lim_{x\to1}(x+1+a)=2+a$`, r`$2+a=3$ 에서 $a=1,\ b=-2$`], '$-1$')}
${ex(2, r`다항함수 $f(x)$ 가 $\displaystyle\lim_{x\to\infty}\frac{f(x)}{x^{2}-1}=2$ 이고 $\displaystyle\lim_{x\to0}\frac{f(x)}{x}=3$ 일 때 $f(2)$ 의 값을 구하시오.`,
    [r`첫째 조건: $f(x)$ 는 이차식이고 최고차항 계수가 $2$ 이에요. $f(x)=2x^{2}+px+q$`, r`둘째 조건: 분모가 $0$ 으로 가므로 $f(0)=0$, 즉 $q=0$`, r`$\dfrac{f(x)}{x}=2x+p\to p=3$. 그래서 $f(x)=2x^{2}+3x$`, r`$f(2)=8+6=14$`], '$14$')}
${ex(3, r`모든 실수 $x$ 에 대하여 $2-x^{2}\le f(x)\le 2+x^{2}$ 일 때 $\displaystyle\lim_{x\to0}f(x)$ 를 구하시오.`,
    [r`$\displaystyle\lim_{x\to0}(2-x^{2})=2$, $\displaystyle\lim_{x\to0}(2+x^{2})=2$ 로 양쪽 극한이 같아요.`, r`샌드위치 정리에 의해 $\displaystyle\lim_{x\to0}f(x)=2$`], '$2$')}
${warn([r`$\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}$ 의 값만 보고 $f,\ g$ 를 둘 다 $0$ 으로 가는 식이라고 단정하는 것: "분모→0 이고 극한이 실수"일 때만 분자→0 이에요.`, r`인수 $(x-a)$ 를 하나만 가진 분자를 두 개 가진 것으로 착각하는 것: 약분 후 대입한 결과가 다시 $\dfrac{0}{0}$ 인지 꼭 확인하세요.`, r`샌드위치 정리에서 두 극한값이 다른데도 쓰는 것: 양쪽이 <b>같을 때만</b> 가능해요.`])}`;
  const t3 = r`<p>미정계수 문제의 풀이 순서: <b>(1)</b> 분모가 $0$ 이 되는지 확인 → <b>(2)</b> 분자도 $0$ 이라는 조건식 세우기 → <b>(3)</b> 인수분해(또는 인수 정리)로 약분 → <b>(4)</b> 남은 식에 대입해 극한값과 비교. 이 네 단계를 기계적으로 따라가면 거의 다 풀려요.</p>
<p>$\displaystyle\lim_{x\to\infty}\frac{f(x)}{x^{n}}$ 꼴이 주어지면 "$f$ 의 차수와 최고차항 계수"를 알려주는 조건이에요. 두 조건이 함께 나오면 첫째는 형태, 둘째는 값 결정에 쓰이는 경우가 많아요.</p>`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'limit', no: 7, part: '미적분Ⅰ', title: '함수의 극한',
    summary: '좌극한·우극한, 극한의 성질, 부정형(0/0, ∞/∞, ∞−∞) 계산, 미정계수와 극한의 활용',
    sections: [
      { title: '함수의 극한의 뜻', body: s0, tip: t0 },
      { title: '극한의 성질과 계산', body: s1, tip: t1 },
      { title: '부정형의 극한', body: s2, tip: t2 },
      { title: '극한의 활용', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`$\displaystyle\lim_{x\to2}\frac{x^{2}-x-2}{x-2}$ 를 구하시오.`,
        a: r`<p>$x^{2}-x-2=(x-2)(x+1)$ 이므로 $\displaystyle\lim_{x\to2}(x+1)=3$</p><p><strong>답: $3$</strong></p>` },
      { q: r`$\displaystyle\lim_{x\to\infty}\frac{2x^{3}-x}{x^{3}+4x^{2}+1}$ 를 구하시오.`,
        a: r`<p>차수가 같으므로 최고차항 계수의 비 $\dfrac{2}{1}=2$</p><p><strong>답: $2$</strong></p>` },
      { q: r`$\displaystyle\lim_{x\to1}\frac{\sqrt{x+3}-2}{x-1}$ 를 구하시오.`,
        a: r`<p>켤레식 $\sqrt{x+3}+2$ 를 곱하면 $\dfrac{(x+3)-4}{(x-1)(\sqrt{x+3}+2)}=\dfrac{1}{\sqrt{x+3}+2}\to\dfrac{1}{4}$</p><p><strong>답: $\dfrac{1}{4}$</strong></p>` },
      { q: r`$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^{2}+6x}-x\right)$ 를 구하시오.`,
        a: r`<p>$\dfrac{6x}{\sqrt{x^{2}+6x}+x}=\dfrac{6}{\sqrt{1+\frac{6}{x}}+1}\to\dfrac{6}{2}=3$</p><p><strong>답: $3$</strong></p>` },
      { q: r`$\displaystyle\lim_{x\to2}\frac{x^{2}+ax+b}{x-2}=5$ 일 때 $a+b$ 의 값을 구하시오.`,
        a: r`<p>분자가 $x=2$ 에서 $0$: $4+2a+b=0$, $b=-4-2a$. 분자 $=(x-2)(x+2+a)$ 이므로 극한 $=4+a=5$, $a=1,\ b=-6$.</p><p><strong>답: $-5$</strong></p>` },
      { q: r`$f(x)=\begin{cases}x^{2}-1 & (x\lt1)\\ 2x+k & (x\ge1)\end{cases}$ 에서 $\displaystyle\lim_{x\to1}f(x)$ 가 존재하도록 하는 $k$ 의 값을 구하시오.`,
        a: r`<p>좌극한 $=1-1=0$, 우극한 $=2+k$ 이므로 $2+k=0$, $k=-2$.</p><p><strong>답: $-2$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 연속의 뜻 ───────── */
  const s0 = r`<p class="lead-line">그래프가 <b>"연필을 떼지 않고 한 번에 그려지는"</b> 상태를 수학적으로 말한 것이 연속이에요. 점 하나에서 끊기거나, 구멍이 뚫리거나, 점이 따로 떨어져 있으면 그 점에서 불연속입니다.</p>
<div class="def"><strong class="label">개념 — 한 점에서의 연속</strong>
<p>함수 $f(x)$ 가 $x=a$ 에서 <b>연속</b>이라는 것은 다음 세 조건을 <b>모두</b> 만족한다는 뜻이에요.</p>
<ul>
<li>(1) $x=a$ 에서 함숫값 $f(a)$ 가 정의되어 있다.</li>
<li>(2) 극한값 $\displaystyle\lim_{x\to a}f(x)$ 가 존재한다. (좌극한과 우극한이 같다)</li>
<li>(3) $\displaystyle\lim_{x\to a}f(x)=f(a)$ 이다.</li>
</ul>
<p>이 세 조건 중 하나라도 어긋나면 $x=a$ 에서 <b>불연속</b>이라 해요.</p></div>
<div class="formula"><strong class="label">한 줄 정리</strong>
$$f(x)\text{ 가 }x=a\text{ 에서 연속}\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$$</div>
<div class="why"><strong class="label">왜 세 조건이나 필요할까?</strong>
<p>"끊기지 않는다"는 것은 (1) 그 자리에 점이 실제로 찍혀 있고, (2) 왼쪽에서 다가가는 값과 오른쪽에서 다가가는 값이 같은 높이로 만나며, (3) 그 만나는 높이에 점이 정확히 찍혀 있다는 뜻이에요. 구멍이 뚫린 그래프는 (1) 이나 (3) 이, 계단처럼 점프하는 그래프는 (2) 가 깨지는 경우입니다.</p></div>
<div class="def"><strong class="label">불연속이 되는 세 가지 모습</strong>
<ul>
<li><b>함숫값이 없다</b>: 예) $f(x)=\dfrac{x^2-4}{x-2}$ 는 $x=2$ 에서 정의되지 않아요. 극한은 $4$ 이지만 점이 없는 "구멍"이에요.</li>
<li><b>극한이 없다</b>: 예) 가우스 함수 $f(x)=[x]$ 는 $x=2$ 에서 좌극한 $1$, 우극한 $2$ 로 달라서 극한이 없어요. 계단처럼 뛰어요.</li>
<li><b>극한과 함숫값이 다르다</b>: 예) $f(x)=\begin{cases}x+1 & (x\ne1)\\ 5 & (x=1)\end{cases}$ 은 $\displaystyle\lim_{x\to1}f(x)=2$ 인데 $f(1)=5$ 예요. 점 하나가 엉뚱한 곳에 찍혀 있어요.</li>
</ul></div>
<div class="def"><strong class="label">구간에서의 연속</strong>
<ul>
<li><b>열린구간 $(a,\ b)$ 에서 연속</b>: 구간 안의 모든 점에서 연속</li>
<li><b>닫힌구간 $[a,\ b]$ 에서 연속</b>: 열린구간 $(a,\ b)$ 에서 연속이고, 양 끝점에서는 한쪽 극한만 확인해요. $\displaystyle\lim_{x\to a^+}f(x)=f(a)$, $\displaystyle\lim_{x\to b^-}f(x)=f(b)$</li>
<li>예) $f(x)=\sqrt{x-1}$ 은 $x=1$ 의 왼쪽에서 정의되지 않지만, $\displaystyle\lim_{x\to1^+}\sqrt{x-1}=0=f(1)$ 이므로 구간 $[1,\ \infty)$ 에서 연속이에요.</li>
</ul></div>
` +
    ex(1, r`$f(x)=\begin{cases}\dfrac{x^2-4}{x-2} & (x\ne2)\\ k & (x=2)\end{cases}$ 가 $x=2$ 에서 연속일 때 상수 $k$ 의 값을 구하시오.`,
      [r`$x\ne2$ 일 때 $\dfrac{x^2-4}{x-2}=\dfrac{(x-2)(x+2)}{x-2}=x+2$ 이므로 $\displaystyle\lim_{x\to2}f(x)=4$`, r`연속이려면 $\displaystyle\lim_{x\to2}f(x)=f(2)=k$ 이어야 하므로 $k=4$`], r`$4$`) +
    ex(2, r`$f(x)=\begin{cases}2x+a & (x\lt1)\\ x^2+3 & (x\ge1)\end{cases}$ 이 $x=1$ 에서 연속일 때 $a$ 의 값을 구하시오.`,
      [r`좌극한: $\displaystyle\lim_{x\to1^-}(2x+a)=2+a$`, r`우극한: $\displaystyle\lim_{x\to1^+}(x^2+3)=4$, 함숫값 $f(1)=1+3=4$`, r`좌극한 $=$ 우극한 $=$ 함숫값이어야 하므로 $2+a=4$, 즉 $a=2$`], r`$a=2$`) +
    ex(3, r`$f(x)=[x]$ 는 $x=2$ 에서 연속인가요? ($[x]$ 는 $x$ 를 넘지 않는 최대 정수)`,
      [r`$x\to2^-$ 일 때 $[x]=1$ 이므로 좌극한은 $1$`, r`$x\to2^+$ 일 때 $[x]=2$ 이므로 우극한은 $2$`, r`좌극한과 우극한이 다르므로 극한이 존재하지 않아 $x=2$ 에서 불연속이에요.`], r`불연속`) +
    warn([
      r`"극한값이 존재한다"만으로는 연속이 아니에요. 극한값이 있어도 <b>함숫값과 같아야</b> 연속입니다.`,
      r`"함숫값이 있다"만으로도 연속이 아니에요. 점이 찍혀 있어도 극한과 다를 수 있어요.`,
      r`구간이 나뉜 함수(조각 함수)는 <b>이어 붙이는 점</b>에서 반드시 좌극한·우극한·함숫값 세 개를 모두 비교해야 해요.`
    ]);
  const t0 = r`연속 문제의 90% 는 "<b>좌극한 = 우극한 = 함숫값</b>"을 식으로 세우는 것으로 풀려요. 조각 함수가 나오면 경계점에서 세 값을 따로 계산해 놓고 등호로 연결하세요. 분수 꼴이면 약분으로 극한을 먼저 구하는 것이 첫 단계예요.`;

  /* ───────── 1. 연속함수의 성질 ───────── */
  const s1 = r`<p class="lead-line">연속인 함수끼리 <b>더하고, 빼고, 곱하면 또 연속</b>이에요. 그래서 다항함수는 어디서나 연속이고, 분수 꼴은 "분모가 0인 곳"만 조심하면 됩니다.</p>
<div class="def"><strong class="label">개념 — 연속함수의 사칙연산</strong>
<p>두 함수 $f(x),\ g(x)$ 가 $x=a$ 에서 연속이고 $c$ 가 상수이면 다음 함수도 $x=a$ 에서 연속이에요.</p>
<ul>
<li>$cf(x)$ (상수배)</li>
<li>$f(x)+g(x),\quad f(x)-g(x)$ (합, 차)</li>
<li>$f(x)g(x)$ (곱)</li>
<li>$\dfrac{f(x)}{g(x)}$ (몫) — 단, $g(a)\ne0$ 일 때</li>
</ul></div>
<div class="formula"><strong class="label">이유는 극한의 성질</strong>
$$\lim_{x\to a}\{f(x)+g(x)\}=f(a)+g(a)=(f+g)(a)$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$x=a$ 에서 연속이면 $\displaystyle\lim_{x\to a}f(x)=f(a),\ \lim_{x\to a}g(x)=g(a)$ 예요. 극한의 합·곱·몫 성질을 그대로 쓰면 합성한 함수의 극한이 곧 합성한 함숫값이 됩니다. 몫은 분모의 극한 $g(a)$ 가 $0$ 이 아니어야 극한 성질을 쓸 수 있기 때문에 조건이 붙어요.</p></div>
<div class="def"><strong class="label">연속인 함수들</strong>
<ul>
<li><b>다항함수</b>: 모든 실수에서 연속 (예: $x^3-2x+1$)</li>
<li><b>유리함수</b> $\dfrac{f(x)}{g(x)}$ ($f,\ g$ 는 다항식): 분모가 $0$ 이 되는 점을 뺀 모든 점에서 연속</li>
<li><b>무리함수</b> $\sqrt{f(x)}$: $f(x)\ge0$ 인 구간(정의역)에서 연속</li>
<li><b>합성함수</b>: $f$ 가 $x=a$ 에서 연속이고 $g$ 가 $f(a)$ 에서 연속이면 $g(f(x))$ 도 $x=a$ 에서 연속</li>
</ul>
<p>예) $\dfrac{x+1}{x^2-1}$ 은 $x=1,\ -1$ 에서만 정의가 안 되므로, 이 두 점을 제외한 모든 실수에서 연속이에요.</p></div>
<div class="def"><strong class="label">미정계수 구하기 — 분수 꼴의 연속</strong>
<p>$f(x)=\begin{cases}\dfrac{g(x)}{x-a} & (x\ne a)\\ k & (x=a)\end{cases}$ 이 $x=a$ 에서 연속이려면 $\displaystyle\lim_{x\to a}\dfrac{g(x)}{x-a}$ 가 유한한 값 $k$ 로 존재해야 해요. 분모가 $0$ 으로 가므로 분자도 $0$ 으로 가야 합니다. 즉 $g(a)=0$ 이고, 인수분해 $g(x)=(x-a)h(x)$ 로 약분하면 $k=h(a)$ 예요.</p></div>
` +
    ex(1, r`$f(x)=x^2+1,\ g(x)=\dfrac{1}{x-3}$ 일 때, $f(x)+g(x)$ 와 $f(x)g(x)$ 가 연속인 구간을 구하시오.`,
      [r`$f$ 는 모든 실수에서 연속, $g$ 는 $x=3$ 을 제외한 모든 실수에서 연속이에요.`, r`합과 곱 모두 두 함수가 함께 연속인 곳에서 연속이므로 $x\ne3$ 인 모든 실수에서 연속`], r`$(-\infty,\ 3),\ (3,\ \infty)$`) +
    ex(2, r`$f(x)=\begin{cases}\dfrac{x^2+ax+b}{x-1} & (x\ne1)\\ 3 & (x=1)\end{cases}$ 이 $x=1$ 에서 연속일 때 $a,\ b$ 의 값을 구하시오.`,
      [r`$x\to1$ 일 때 분모가 $0$ 이므로 극한이 존재하려면 분자도 $0$ 이어야 해요. $1+a+b=0$, 즉 $b=-a-1$`, r`분자 $=x^2+ax-a-1=(x-1)(x+a+1)$ 이므로 $\displaystyle\lim_{x\to1}f(x)=1+a+1=a+2$`, r`연속이므로 $a+2=3$, 즉 $a=1$, $b=-2$`, r`확인: $\dfrac{x^2+x-2}{x-1}=x+2\to3$ ✓`], r`$a=1,\ b=-2$`) +
    ex(3, r`$f(x)$ 가 모든 실수에서 연속이고 $(x-1)f(x)=x^2+ax-2$ 를 만족시킬 때, $a$ 와 $f(1)$ 의 값을 구하시오.`,
      [r`$x=1$ 을 대입하면 $0\times f(1)=1+a-2$ 이므로 $a=1$`, r`$(x-1)f(x)=x^2+x-2=(x-1)(x+2)$ 이므로 $x\ne1$ 에서 $f(x)=x+2$`, r`$f$ 가 $x=1$ 에서 연속이므로 $f(1)=\displaystyle\lim_{x\to1}(x+2)=3$`], r`$a=1,\ f(1)=3$`) +
    warn([
      r`몫의 연속에서 <b>분모가 $0$ 인 점</b>은 연속이 아니라 정의되지 않는 점이에요. 구간을 말할 때 그 점을 빼야 해요.`,
      r`연속함수끼리 <b>합성하는 순서</b>를 확인하세요. $g(f(x))$ 에서는 "$g$ 가 $f(a)$ 에서 연속"이어야 해요.`,
      r`$x=1$ 에서 극한이 존재하려고 "분자를 $0$ 으로 놓았다"면, 반드시 약분 후 극한값이 맞는지 <b>검산</b>하세요.`
    ]);
  const t1 = r`"모든 실수에서 연속"이라는 조건이 주어지면 <b>문제가 되는 점 하나</b>에서만 세 값(좌극한·우극한·함숫값)을 맞추면 돼요. 다항식끼리의 곱·합은 자동으로 연속이므로 따로 따지지 마세요. 분수 꼴 미정계수는 "분자도 0"이 출발점이에요.`;

  /* ───────── 2. 사잇값 정리와 최대·최소 정리 ───────── */
  const s2 = r`<p class="lead-line">연속함수는 끊기지 않으니 <b>값이 중간을 건너뛸 수 없어요</b>. 이 직관이 "방정식의 근이 있다"를 증명하는 강력한 도구, 사잇값 정리입니다.</p>
<div class="def"><strong class="label">사잇값 정리</strong>
<p>함수 $f(x)$ 가 닫힌구간 $[a,\ b]$ 에서 연속이고 $f(a)\ne f(b)$ 이면, $f(a)$ 와 $f(b)$ 사이의 임의의 값 $k$ 에 대하여
$$f(c)=k$$
인 $c$ 가 열린구간 $(a,\ b)$ 에 <b>적어도 하나</b> 존재해요.</p></div>
<div class="formula"><strong class="label">핵심 활용 — 근의 존재</strong>
$$f(x)\text{ 가 }[a,\ b]\text{ 에서 연속이고 }f(a)f(b)\lt0\ \Longrightarrow\ f(c)=0\text{ 인 }c\text{ 가 }(a,\ b)\text{ 에 존재}$$</div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$f(a)$ 가 음수이고 $f(b)$ 가 양수라면, 연속함수의 그래프는 끊기지 않고 이어져서 $x$ 축 아래에서 위로 올라가야 해요. 올라가는 도중 반드시 $x$ 축($y=0$)을 한 번은 지나갑니다. 그 점의 $x$ 좌표가 방정식 $f(x)=0$ 의 근이에요. 그래서 "<b>연속</b>"이라는 조건이 꼭 필요하고, 끊어진 함수는 $x$ 축을 건너뛸 수 있어요.</p></div>
<div class="def"><strong class="label">최대·최소 정리</strong>
<p>함수 $f(x)$ 가 닫힌구간 $[a,\ b]$ 에서 연속이면, $f(x)$ 는 이 구간에서 반드시 <b>최댓값과 최솟값</b>을 가져요.</p>
<ul>
<li>"닫힌구간"과 "연속" 두 조건이 모두 필요해요.</li>
<li>예) $f(x)=x$ 는 열린구간 $(0,\ 1)$ 에서 연속이지만 최댓값·최솟값이 없어요. (끝점이 빠졌기 때문)</li>
<li>예) $f(x)=\dfrac1x$ 는 $[-1,\ 1]$ 에서 $x=0$ 이 불연속이라 최댓값·최솟값이 없어요.</li>
</ul></div>
` +
    ex(1, r`방정식 $x^3-3x+1=0$ 이 구간 $(0,\ 1)$ 에서 실근을 가짐을 보이시오.`,
      [r`$f(x)=x^3-3x+1$ 은 다항함수이므로 모든 실수에서 연속이에요.`, r`$f(0)=1\gt0$, $f(1)=1-3+1=-1\lt0$ 이므로 $f(0)f(1)\lt0$`, r`사잇값 정리에 의해 $f(c)=0$ 인 $c$ 가 $(0,\ 1)$ 에 적어도 하나 존재해요.`], r`증명 완료`) +
    ex(2, r`방정식 $x^3-3x+1=0$ 의 서로 다른 실근이 $3$ 개임을 구간 세 개로 보이시오.`,
      [r`$f(-2)=-8+6+1=-1,\quad f(-1)=-1+3+1=3$ → $(-2,\ -1)$ 에 근`, r`$f(0)=1,\quad f(1)=-1$ → $(0,\ 1)$ 에 근`, r`$f(1)=-1,\quad f(2)=8-6+1=3$ → $(1,\ 2)$ 에 근`, r`세 구간은 서로 겹치지 않으므로 서로 다른 실근이 최소 $3$ 개이고, 삼차방정식의 근은 최대 $3$ 개이므로 정확히 $3$ 개예요.`], r`$3$ 개`) +
    ex(3, r`함수 $f(x)=x^2-4x+1$ 의 닫힌구간 $[0,\ 3]$ 에서의 최댓값과 최솟값을 구하시오.`,
      [r`$f(x)=(x-2)^2-3$ 이므로 꼭짓점은 $x=2$ 이고 $f(2)=-3$`, r`끝점: $f(0)=1,\quad f(3)=9-12+1=-2$`, r`비교하면 최댓값은 $f(0)=1$, 최솟값은 $f(2)=-3$`], r`최댓값 $1$, 최솟값 $-3$`) +
    warn([
      r`사잇값 정리는 "<b>근이 적어도 하나 있다</b>"만 알려 줘요. 정확히 하나라는 뜻이 아니에요.`,
      r`$f(a)f(b)\gt0$ 이라고 해서 근이 <b>없다</b>는 뜻은 아니에요. (그래프가 $x$ 축을 두 번 지나 같은 쪽으로 돌아올 수 있어요.)`,
      r`연속성을 확인하지 않고 사잇값 정리를 쓰면 안 돼요. 분모가 있는 함수는 구간 안에 불연속점이 없는지 꼭 보세요.`
    ]);
  const t2 = r`"방정식 $f(x)=0$ 이 $(a,\ b)$ 에서 근을 가짐을 보여라"는 문제는 <b>① 연속 확인 ② $f(a),\ f(b)$ 의 부호가 반대 ③ 사잇값 정리</b> 세 줄이면 끝이에요. 서술형에서는 ① 연속 확인을 빼먹으면 감점되니 꼭 쓰세요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'contin', no: 8, part: '미적분Ⅰ', title: '함수의 연속',
    summary: '연속의 뜻과 세 조건, 구간에서의 연속, 연속함수의 성질, 사잇값 정리, 최대·최소 정리',
    sections: [
      { title: '연속의 뜻', body: s0, tip: t0 },
      { title: '연속함수의 성질', body: s1, tip: t1 },
      { title: '사잇값 정리와 최대·최소 정리', body: s2, tip: t2 }
    ],
    examples: [
      { q: r`$f(x)=\begin{cases}\dfrac{x^2-9}{x-3} & (x\ne3)\\ k & (x=3)\end{cases}$ 이 $x=3$ 에서 연속일 때 $k$ 의 값을 구하시오.`,
        a: r`<p>$x\ne3$ 에서 $\dfrac{x^2-9}{x-3}=x+3$ 이므로 $\displaystyle\lim_{x\to3}f(x)=6$. 연속이려면 $k=6$</p><p><strong>답: $6$</strong></p>` },
      { q: r`$f(x)=\begin{cases}x^2+a & (x\lt2)\\ 3x-1 & (x\ge2)\end{cases}$ 이 모든 실수에서 연속일 때 $a$ 의 값을 구하시오.`,
        a: r`<p>$x\ne2$ 에서는 다항함수라 연속이에요. $x=2$ 에서 좌극한 $4+a$, 우극한 $3\times2-1=5$, 함숫값 $5$ 이므로 $4+a=5$, $a=1$</p><p><strong>답: $1$</strong></p>` },
      { q: r`$f(x)=\begin{cases}\dfrac{x^2+ax+b}{x-2} & (x\ne2)\\ 5 & (x=2)\end{cases}$ 이 $x=2$ 에서 연속일 때 $a+b$ 의 값을 구하시오.`,
        a: r`<p>분자가 $x=2$ 에서 $0$ 이어야 하므로 $4+2a+b=0$, $b=-2a-4$. 분자 $=(x-2)(x+a+2)$ 이므로 극한은 $a+4$. 연속이므로 $a+4=5$, $a=1$, $b=-6$</p><p>따라서 $a+b=-5$</p><p><strong>답: $-5$</strong></p>` },
      { q: r`$f(x)$ 가 모든 실수에서 연속이고 $(x-2)f(x)=x^2-ax+6$ 일 때 $a$ 와 $f(2)$ 의 값을 구하시오.`,
        a: r`<p>$x=2$ 대입: $0=4-2a+6$ 이므로 $a=5$. $x^2-5x+6=(x-2)(x-3)$ 이므로 $x\ne2$ 에서 $f(x)=x-3$. 연속이므로 $f(2)=-1$</p><p><strong>답: $a=5,\ f(2)=-1$</strong></p>` },
      { q: r`방정식 $x^3+x-3=0$ 이 열린구간 $(1,\ 2)$ 에서 적어도 하나의 실근을 가짐을 보이시오.`,
        a: r`<p>$f(x)=x^3+x-3$ 은 다항함수이므로 연속이에요. $f(1)=1+1-3=-1\lt0$, $f(2)=8+2-3=7\gt0$ 이므로 $f(1)f(2)\lt0$. 사잇값 정리에 의해 $(1,\ 2)$ 에 실근이 적어도 하나 존재해요.</p><p><strong>답: 증명 완료</strong></p>` },
      { q: r`함수 $f(x)=\dfrac{x+1}{x^2-x-6}$ 이 불연속인 $x$ 의 값을 모두 구하시오.`,
        a: r`<p>분모 $x^2-x-6=(x-3)(x+2)=0$ 에서 $x=3,\ -2$. 이 두 점에서 정의되지 않으므로 불연속이에요. 그 외의 점에서는 유리함수이므로 연속입니다.</p><p><strong>답: $x=-2,\ 3$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 평균변화율과 미분계수 ───────── */
  const s0 = r`<p class="lead-line">평균변화율은 두 점을 잇는 <b>직선의 기울기</b>, 미분계수는 두 점을 한없이 가깝게 했을 때의 기울기, 즉 <b>한 점에서의 순간 기울기</b>(접선의 기울기)예요.</p>
<div class="def"><strong class="label">개념 — 평균변화율</strong>
<p>함수 $y=f(x)$ 에서 $x$ 의 값이 $a$ 에서 $b$ 까지 변할 때, $x$ 의 증가량 $\Delta x=b-a$ 에 대한 $y$ 의 증가량 $\Delta y=f(b)-f(a)$ 의 비율을 <b>평균변화율</b>이라 해요.</p>
<div class="formula">$$\frac{\Delta y}{\Delta x}=\frac{f(b)-f(a)}{b-a}=\frac{f(a+\Delta x)-f(a)}{\Delta x}$$</div>
<p>기하학적으로는 곡선 위의 두 점 $(a,\ f(a))$, $(b,\ f(b))$ 를 지나는 <b>직선(할선)의 기울기</b>예요.</p></div>
<div class="def"><strong class="label">개념 — 미분계수(순간변화율)</strong>
<p>$x=a$ 에서의 <b>미분계수</b> $f'(a)$ 는 $\Delta x\to0$ 일 때 평균변화율의 극한값이에요.</p>
<div class="formula">$$f'(a)=\lim_{\Delta x\to0}\frac{f(a+\Delta x)-f(a)}{\Delta x}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$$</div>
<p>이 극한값이 존재하면 $f(x)$ 는 $x=a$ 에서 <b>미분가능</b>하다고 해요. $f'(a)$ 는 점 $(a,\ f(a))$ 에서의 <b>접선의 기울기</b>예요.</p></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>자동차의 평균 속력은 "(이동 거리) ÷ (걸린 시간)"이에요. 그런데 계기판이 보여 주는 속력은 "바로 이 순간"의 속력이죠. 걸린 시간을 $1$ 시간, $1$ 분, $1$ 초, … 로 한없이 줄여 가며 평균 속력을 구하면 어떤 값에 가까워지는데, 그것이 순간 속력(미분계수)이에요. 곡선 위의 두 점을 잇는 할선도 한 점을 다른 점에 가까이 붙이면 그 점에서의 접선에 가까워져요.</p></div>
<div class="def"><strong class="label">식 변형 — 시험에 자주 나오는 꼴</strong>
<p>$f'(a)$ 가 존재할 때 다음이 성립해요.</p>
<ul>
<li>$\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=f'(a)$</li>
<li>$\displaystyle\lim_{h\to0}\frac{f(a+mh)-f(a)}{h}=m\,f'(a)$ (분모의 $h$ 를 $mh$ 로 맞춰 줘요)</li>
<li>$\displaystyle\lim_{h\to0}\frac{f(a+mh)-f(a+nh)}{h}=(m-n)\,f'(a)$</li>
</ul></div>
` +
    ex(1, r`$f(x)=x^2+3x$ 에서 $x$ 의 값이 $1$ 에서 $3$ 까지 변할 때의 평균변화율을 구하시오.`,
      [r`$f(3)=9+9=18,\ f(1)=1+3=4$`, r`$\dfrac{f(3)-f(1)}{3-1}=\dfrac{18-4}{2}=7$`], '$7$') +
    ex(2, r`$f(x)=x^2-2x$ 일 때 정의에 따라 $f'(3)$ 을 구하시오.`,
      [r`$f(3)=9-6=3$, $f(3+h)=(3+h)^2-2(3+h)=3+4h+h^2$`, r`$\dfrac{f(3+h)-f(3)}{h}=\dfrac{4h+h^2}{h}=4+h$`, r`$h\to0$ 이면 $4+h\to4$`], '$f\'(3)=4$') +
    ex(3, r`$f'(1)=2$ 일 때 $\displaystyle\lim_{h\to0}\frac{f(1+2h)-f(1-h)}{h}$ 의 값을 구하시오.`,
      [r`$\dfrac{f(1+2h)-f(1-h)}{h}=\dfrac{f(1+2h)-f(1)}{h}-\dfrac{f(1-h)-f(1)}{h}$`, r`첫째 항: $\dfrac{f(1+2h)-f(1)}{h}=2\times\dfrac{f(1+2h)-f(1)}{2h}\to2f'(1)=4$`, r`둘째 항: $\dfrac{f(1-h)-f(1)}{h}=-\dfrac{f(1-h)-f(1)}{-h}\to-f'(1)=-2$`, r`따라서 $4-(-2)=6$ ($=3f'(1)$)`], '$6$') +
    ex(4, r`$\displaystyle\lim_{x\to1}\frac{x^3-1}{x-1}$ 을 미분계수로 해석하여 구하시오.`,
      [r`$f(x)=x^3$ 이면 $f(1)=1$ 이므로 주어진 식은 $\displaystyle\lim_{x\to1}\frac{f(x)-f(1)}{x-1}=f'(1)$`, r`$f'(1)$ 은 $\displaystyle\lim_{h\to0}\frac{(1+h)^3-1}{h}=\lim_{h\to0}(3+3h+h^2)=3$`], '$3$') +
    warn([r`$\dfrac{f(a+mh)-f(a)}{h}$ 에서 분모 $h$ 를 그대로 두고 답을 $f'(a)$ 로 쓰면 틀려요. 분모와 분자의 증가량이 같아야 해요. 답은 $m\,f'(a)$.`,
      r`평균변화율은 <b>구간</b>의 기울기, 미분계수는 <b>한 점</b>의 기울기예요. $f'(a)$ 와 평균변화율 $\dfrac{f(b)-f(a)}{b-a}$ 는 서로 다른 값이에요.`,
      r`$f'(a)$ 는 상수예요. $f(a)$ 를 먼저 구한 뒤 미분하면(상수의 미분) $0$ 이 되어 버려요. 먼저 $f'(x)$ 를 구하고 $a$ 를 대입하세요.`]);

  /* ───────── 1. 미분가능성과 연속 ───────── */
  const s1 = r`<p class="lead-line">미분가능하면 반드시 연속이지만, 연속이라고 해서 항상 미분가능한 것은 아니에요. 뾰족한 점(꺾인 점)에서는 연속이어도 미분계수가 없어요.</p>
<div class="def"><strong class="label">개념 — 미분가능성</strong>
<p>$x=a$ 에서 극한 $\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$ 가 존재하려면 <b>좌미분계수</b>와 <b>우미분계수</b>가 같아야 해요.</p>
<div class="formula">$$f'(a^-)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}{h}\ ,\qquad f'(a^+)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$$</div>
<p>$f'(a^-)=f'(a^+)$ 일 때 $x=a$ 에서 미분가능해요. 그래프에서는 그 점에서 접선이 하나로 정해지는 (매끈한) 모양이에요.</p></div>
<div class="def"><strong class="label">개념 — 미분가능하면 연속이다</strong>
<div class="formula">$$f(x)\text{ 가 }x=a\text{ 에서 미분가능}\ \Longrightarrow\ x=a\text{ 에서 연속}\qquad(\text{역은 성립하지 않음})$$</div></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$x\ne a$ 일 때 $f(x)-f(a)=\dfrac{f(x)-f(a)}{x-a}\times(x-a)$ 이므로 $x\to a$ 일 때 $f'(a)\times0=0$ 이 되어 $\displaystyle\lim_{x\to a}f(x)=f(a)$, 즉 연속이에요. 역이 안 되는 대표 예가 $f(x)=|x|$ 예요. $x=0$ 에서 연속이지만 $f'(0^-)=-1,\ f'(0^+)=1$ 로 달라서 미분가능하지 않아요.</p></div>
<div class="def"><strong class="label">미분가능하지 않은 모양</strong>
<ul>
<li><b>꺾인 점(뾰족한 점)</b>: 좌·우 접선의 기울기가 다름. 예) $y=|x|$ 의 $x=0$</li>
<li><b>불연속인 점</b>: 연속이 아니면 미분가능하지 않음</li>
<li><b>세로 접선</b>: 기울기가 한없이 커짐 (고등 과정에서는 미분가능하지 않다고 봐요)</li>
</ul></div>
` +
    ex(1, r`$f(x)=|x-2|$ 는 $x=2$ 에서 미분가능한가?`,
      [r`$f'(2^+)=\displaystyle\lim_{h\to0^+}\frac{|h|}{h}=1$, $f'(2^-)=\displaystyle\lim_{h\to0^-}\frac{|h|}{h}=-1$`, r`좌·우 미분계수가 다르므로 미분가능하지 않다. (연속이지만 꺾인 점)`], '미분가능하지 않다') +
    ex(2, r`$f(x)=x|x|$ 는 $x=0$ 에서 미분가능한가? 가능하면 $f'(0)$ 을 구하시오.`,
      [r`$\dfrac{f(h)-f(0)}{h}=\dfrac{h|h|}{h}=|h|$`, r`$h\to0^+$, $h\to0^-$ 모두 $|h|\to0$ 이므로 극한값이 존재`], '미분가능하며 $f\'(0)=0$') +
    ex(3, r`$f(x)=\begin{cases}x^2 & (x\le1)\\ ax+b & (x\gt1)\end{cases}$ 가 $x=1$ 에서 미분가능할 때, 상수 $a,\ b$ 의 값을 구하시오.`,
      [r`미분가능하면 연속이므로 $f(1)=1=a+b$ …①`, r`좌미분계수: $(x^2)'=2x$ 이므로 $x=1$ 에서 $2$, 우미분계수: $(ax+b)'=a$`, r`같아야 하므로 $a=2$. ①에서 $b=-1$`], '$a=2,\ b=-1$') +
    warn([r`"연속이니까 미분가능"이라고 쓰면 틀려요. 방향은 <b>미분가능 ⟹ 연속</b> 뿐이에요.`,
      r`구간을 나눈 함수에서 이어지는 점의 미분가능성을 볼 때는 반드시 <b>연속 조건 → 미분계수 일치</b> 두 식을 모두 세워야 해요. 하나만 쓰면 미지수가 부족해요.`]);

  /* ───────── 2. 도함수와 미분법 ───────── */
  const s2 = r`<p class="lead-line">$f'(a)$ 를 점마다 대응시킨 함수 $f'(x)$ 가 <b>도함수</b>예요. 다항함수는 공식 몇 개로 정의 없이도 바로 미분할 수 있어요.</p>
<div class="def"><strong class="label">개념 — 도함수</strong>
<div class="formula">$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\qquad(y',\ \frac{dy}{dx}\text{ 로도 씀})$$</div>
<p>$f$ 에서 $f'$ 를 구하는 것을 <b>미분한다</b>고 해요. 미분계수 $f'(a)$ 는 도함수 $f'(x)$ 에 $x=a$ 를 대입한 값이에요.</p></div>
<div class="formula"><strong class="label">미분법 공식 (다항함수)</strong>
<ul>
<li>$y=c\ (\text{상수})\Rightarrow y'=0$</li>
<li>$y=x^n\ (n\text{ 은 자연수})\Rightarrow y'=nx^{n-1}$</li>
<li>$(cf)'=cf'$, $\ (f\pm g)'=f'\pm g'$</li>
<li>곱의 미분법: $(fg)'=f'g+fg'$</li>
<li>$\{f(x)\}^n$ 꼴 (합성함수의 미분 중 다항식 거듭제곱): $\{f(x)^n\}'=n\{f(x)\}^{n-1}f'(x)$</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까? ($x^2$ 의 도함수)</strong>
<p>$\dfrac{(x+h)^2-x^2}{h}=\dfrac{2xh+h^2}{h}=2x+h$ 이고 $h\to0$ 이면 $2x$ 예요. 같은 방법으로 $x^3$ 은 $3x^2$, 일반적으로 $x^n$ 은 $nx^{n-1}$ 이 돼요. 곱의 미분법은 $f(x+h)g(x+h)-f(x)g(x)$ 에 $f(x+h)g(x)$ 를 더하고 빼서 묶으면 나와요.</p></div>
` +
    ex(1, r`$f(x)=x^3-3x^2+2x-5$ 의 도함수와 $f'(2)$ 를 구하시오.`,
      [r`$f'(x)=3x^2-6x+2$ (상수 $-5$ 는 미분하면 $0$)`, r`$f'(2)=12-12+2=2$`], '$f\'(x)=3x^2-6x+2,\ f\'(2)=2$') +
    ex(2, r`$y=(x^2+1)(x^3-2x)$ 를 미분하시오.`,
      [r`곱의 미분법: $y'=2x(x^3-2x)+(x^2+1)(3x^2-2)$`, r`$=2x^4-4x^2+3x^4-2x^2+3x^2-2=5x^4-3x^2-2$`, r`(검산) 전개하면 $y=x^5-x^3-2x$ 이므로 $y'=5x^4-3x^2-2$`], '$5x^4-3x^2-2$') +
    ex(3, r`$y=(2x-1)^3$ 을 미분하시오.`,
      [r`$\{f(x)^n\}'=n\{f(x)\}^{n-1}f'(x)$ 에서 $f(x)=2x-1,\ n=3$`, r`$y'=3(2x-1)^2\times2=6(2x-1)^2$`], '$6(2x-1)^2$') +
    ex(4, r`$f(x)=(x-1)(x^2+x+3)$ 일 때 $f'(1)$ 을 구하시오.`,
      [r`곱의 미분법: $f'(x)=(x^2+x+3)+(x-1)(2x+1)$`, r`$x=1$ 대입: $f'(1)=5+0=5$`], '$5$') +
    warn([r`$\{f(x)^n\}'$ 에서 안쪽 함수의 도함수 $f'(x)$ 를 곱하는 것을 빠뜨리기 쉬워요. $(2x-1)^3$ 의 도함수는 $3(2x-1)^2$ 가 아니라 $3(2x-1)^2\times2$ 예요.`,
      r`곱의 미분을 $(fg)'=f'g'$ 로 쓰면 안 돼요. 반드시 $f'g+fg'$ 예요.`,
      r`상수 $c$ 의 도함수는 $0$ 이지만, $cx$ 의 도함수는 $c$ 예요.`]);

  /* ───────── 3. 접선의 방정식 ───────── */
  const s3 = r`<p class="lead-line">접선의 기울기는 미분계수예요. "접점의 좌표 + 기울기" 두 정보만 알면 접선의 방정식이 곧바로 써져요.</p>
<div class="formula"><strong class="label">접선의 방정식</strong>
<p>곡선 $y=f(x)$ 위의 점 $(a,\ f(a))$ 에서의 접선:</p>
$$y-f(a)=f'(a)(x-a)$$
<p>이 점을 지나고 접선에 수직인 직선(<b>법선</b>)은 $f'(a)\ne0$ 일 때 $\ y-f(a)=-\dfrac{1}{f'(a)}(x-a)$</p></div>
<div class="def"><strong class="label">접선 문제의 세 가지 유형</strong>
<ul>
<li><b>① 접점이 주어진 경우</b>: $f(a)$, $f'(a)$ 를 구해 위 식에 대입</li>
<li><b>② 기울기가 주어진 경우</b> (예: 직선 $y=3x+1$ 에 평행): $f'(t)=3$ 이 되는 접점 $t$ 를 구한 뒤 ①로</li>
<li><b>③ 곡선 밖의 한 점에서 그은 접선</b>: 접점을 $(t,\ f(t))$ 로 놓고 접선 $y-f(t)=f'(t)(x-t)$ 가 그 점을 지난다는 조건으로 $t$ 를 구함</li>
</ul></div>
<div class="why"><strong class="label">왜 유형 ③은 접점부터 놓을까?</strong>
<p>곡선 밖의 점은 접점이 아니라서 그 점에서는 $f'$ 를 쓸 수 없어요. 대신 "접점 $(t,\ f(t))$ 에서의 접선이 주어진 점을 지난다"는 식을 만들면 미지수 $t$ 하나가 남고, 방정식을 풀어 접점을 찾을 수 있어요. 접점이 두 개 나오면 접선도 두 개예요.</p></div>
` +
    ex(1, r`곡선 $y=x^3-3x+1$ 위의 $x=2$ 인 점에서의 접선의 방정식을 구하시오.`,
      [r`$f(2)=8-6+1=3$, $f'(x)=3x^2-3$ 이므로 $f'(2)=9$`, r`$y-3=9(x-2)\ \Rightarrow\ y=9x-15$`], '$y=9x-15$') +
    ex(2, r`곡선 $y=x^2-x$ 에 접하고 직선 $y=3x+1$ 에 평행한 직선의 방정식을 구하시오.`,
      [r`$f'(x)=2x-1=3\ \Rightarrow\ x=2$, $f(2)=4-2=2$`, r`$y-2=3(x-2)\ \Rightarrow\ y=3x-4$`], '$y=3x-4$') +
    ex(3, r`점 $(1,\ -3)$ 에서 곡선 $y=x^2$ 에 그은 접선의 방정식을 모두 구하시오.`,
      [r`접점을 $(t,\ t^2)$ 으로 놓으면 접선: $y-t^2=2t(x-t)$`, r`$(1,\ -3)$ 을 지나므로 $-3-t^2=2t(1-t)\ \Rightarrow\ t^2-2t-3=0\ \Rightarrow\ t=3$ 또는 $t=-1$`, r`$t=3$: $y-9=6(x-3)\Rightarrow y=6x-9$`, r`$t=-1$: $y-1=-2(x+1)\Rightarrow y=-2x-1$`], '$y=6x-9$, $y=-2x-1$') +
    ex(4, r`곡선 $y=x^2$ 위의 점 $(1,\ 1)$ 에서의 법선의 방정식을 구하시오.`,
      [r`$f'(1)=2$ 이므로 법선의 기울기는 $-\dfrac12$`, r`$y-1=-\dfrac12(x-1)\ \Rightarrow\ y=-\dfrac12x+\dfrac32$`], '$y=-\dfrac12x+\dfrac32$') +
    warn([r`"점 $A$ 에서 그은 접선"과 "점 $A$ 에서의 접선"은 달라요. 앞의 것은 $A$ 가 곡선 밖(또는 위)에 있어도 되는 일반 점이고, 뒤의 것은 $A$ 가 접점이에요.`,
      r`접선의 방정식에서 $f'(a)$ 대신 $f(a)$ 를 기울기로 쓰는 실수가 잦아요. 기울기는 반드시 <b>도함수에 대입한 값</b>이에요.`]);

  const tip0 = r`$\dfrac{f(a+mh)-f(a)}{h}$ 꼴은 "분모의 계수에 맞춰 분자와 분모를 모두 $m$ 배" 해서 $m\,f'(a)$ 로 바로 쓰는 연습을 하면 빨라요. 극한식이 $\dfrac00$ 꼴이고 분자에 $f(x)-f(a)$ 가 보이면 미분계수를 먼저 의심하세요.`;
  const tip1 = r`미분가능성 문제는 "연속 → 좌·우 미분계수 일치" 순서로 두 식을 세우는 것이 정석이에요. 절댓값 함수는 구간을 나눠서 다항식으로 만든 뒤 좌·우 미분계수를 비교하세요.`;
  const tip2 = r`$(x-a)^n$ 이나 $(px+q)^n$ 꼴은 전개하지 말고 거듭제곱 미분 공식을 쓰세요. 곱의 미분법은 세 함수 $fgh$ 에서 $f'gh+fg'h+fgh'$ 로 확장돼요. 인수가 $(x-a)$ 가 있는 다항식의 $f'(a)$ 는 $(x-a)$ 를 미분하는 항만 살아남아요.`;
  const tip3 = r`접선 문제는 "접점의 $x$ 좌표를 $t$ 로 놓는다"가 만능열쇠예요. 접선이 곡선과 접할 때 중근 조건(판별식 $D=0$)을 쓰는 방법은 이차함수에서만 편리하고, 삼차 이상에서는 미분이 정석이에요.`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'deriv', no: 9, part: '미적분Ⅰ', title: '미분계수와 도함수',
    summary: '평균변화율과 미분계수, 미분가능성과 연속, 도함수와 미분법, 접선의 방정식',
    sections: [
      { title: '평균변화율과 미분계수', body: s0, tip: tip0 },
      { title: '미분가능성과 연속', body: s1, tip: tip1 },
      { title: '도함수와 미분법', body: s2, tip: tip2 },
      { title: '접선의 방정식', body: s3, tip: tip3 }
    ],
    examples: [
      { q: r`$f(x)=x^2+3x$ 에서 $x$ 가 $1$ 에서 $1+h$ 까지 변할 때의 평균변화율을 $h$ 로 나타내고, $x=1$ 에서의 미분계수를 구하시오.`,
        a: r`<p>$f(1+h)-f(1)=(1+2h+h^2)+3(1+h)-4=5h+h^2$ 이므로 평균변화율은 $\dfrac{5h+h^2}{h}=5+h$. $h\to0$ 이면 $f'(1)=5$.</p><p><strong>답: $5+h,\ f'(1)=5$</strong></p>` },
      { q: r`$f'(2)=3$ 일 때 $\displaystyle\lim_{h\to0}\frac{f(2+4h)-f(2-2h)}{h}$ 의 값을 구하시오.`,
        a: r`<p>$\dfrac{f(2+4h)-f(2)}{h}\to4f'(2)=12$, $\dfrac{f(2-2h)-f(2)}{h}\to-2f'(2)=-6$. 차를 구하면 $12-(-6)=18$ ($=6f'(2)$).</p><p><strong>답: $18$</strong></p>` },
      { q: r`$f(x)=\begin{cases}x^2+1 & (x\le1)\\ ax+b & (x\gt1)\end{cases}$ 가 $x=1$ 에서 미분가능할 때 $a+b$ 의 값을 구하시오.`,
        a: r`<p>연속: $2=a+b$. 따라서 $a+b=2$ (미분계수 조건으로 $a=2$, $b=0$ 도 구해져요).</p><p><strong>답: $2$</strong></p>` },
      { q: r`$f(x)=(x^2+1)(x^3-2x)$ 에 대하여 $f'(1)$ 의 값을 구하시오.`,
        a: r`<p>$f'(x)=2x(x^3-2x)+(x^2+1)(3x^2-2)$ 에 $x=1$ 을 대입하면 $2\times(-1)+2\times1=0$.</p><p><strong>답: $0$</strong></p>` },
      { q: r`곡선 $y=x^3-3x+1$ 위의 점 $(2,\ 3)$ 에서의 접선의 방정식을 구하시오.`,
        a: r`<p>$f'(x)=3x^2-3,\ f'(2)=9$. $y-3=9(x-2)$.</p><p><strong>답: $y=9x-15$</strong></p>` },
      { q: r`점 $(1,\ -3)$ 에서 곡선 $y=x^2$ 에 그은 접선의 방정식을 모두 구하시오.`,
        a: r`<p>접점 $(t,\ t^2)$, 접선 $y-t^2=2t(x-t)$ 가 $(1,\ -3)$ 을 지나므로 $t^2-2t-3=0$, $t=3,\ -1$.</p><p><strong>답: $y=6x-9,\ y=-2x-1$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 증가·감소와 극값 ───────── */
  const s0 = r`<p class="lead-line">도함수 $f'(x)$ 는 그래프의 <b>기울기</b>예요. 기울기가 $+$ 이면 올라가고(증가), $-$ 이면 내려가요(감소). 올라가다 내려가는 꼭대기가 <b>극대</b>, 내려가다 올라가는 골짜기가 <b>극소</b>입니다.</p>
<div class="def"><strong class="label">개념 — 증가와 감소</strong>
<p>어떤 구간에서 다음이 성립해요.</p>
<ul>
<li>$f'(x)\gt0$ 이면 $f(x)$ 는 그 구간에서 <b>증가</b>한다.</li>
<li>$f'(x)\lt0$ 이면 $f(x)$ 는 그 구간에서 <b>감소</b>한다.</li>
<li>구간 전체에서 $f'(x)\ge0$ 이면 증가(또는 상수), $f'(x)\le0$ 이면 감소(또는 상수)이다.</li>
</ul></div>
<div class="def"><strong class="label">개념 — 극대와 극소</strong>
<ul>
<li>$x=a$ 의 좌우에서 $f'(x)$ 의 부호가 $+$ 에서 $-$ 로 바뀌면 $f(a)$ 는 <b>극댓값</b></li>
<li>$x=a$ 의 좌우에서 $f'(x)$ 의 부호가 $-$ 에서 $+$ 로 바뀌면 $f(a)$ 는 <b>극솟값</b></li>
<li>극댓값과 극솟값을 합쳐 <b>극값</b>이라 해요. 극값이 되는 $x=a$ 에서는 반드시 $f'(a)=0$ 이에요.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>산을 오른다고 생각해 보세요. 오르막에서는 기울기가 $+$, 내리막에서는 $-$ 예요. 정상에서는 오르막이 끝나고 내리막이 시작되니까 기울기가 $+$ 에서 $-$ 로 바뀌고, 바로 그 순간 기울기는 $0$ 이에요. 그래서 <b>극값 후보는 $f'(x)=0$ 의 해</b>이고, 후보 앞뒤의 부호 변화를 봐서 극대인지 극소인지 판단해요.</p></div>
<div class="formula"><strong class="label">풀이 순서</strong>
<p>① $f'(x)$ 를 구한다 → ② $f'(x)=0$ 의 해를 구한다 → ③ 증감표를 만든다 → ④ 부호가 바뀌는 곳에서 극값을 읽는다.</p></div>
${ex(1, r`$f(x)=x^3-3x^2-9x+5$ 의 증가·감소 구간과 극값을 구하시오.`, [
    r`$f'(x)=3x^2-6x-9=3(x+1)(x-3)$ 이므로 $f'(x)=0$ 의 해는 $x=-1,\ 3$`,
    r`$x\lt-1$ 에서 $f'\gt0$, $-1\lt x\lt3$ 에서 $f'\lt0$, $x\gt3$ 에서 $f'\gt0$`,
    r`증가: $x\le-1,\ x\ge3$ / 감소: $-1\le x\le3$`,
    r`$f(-1)=-1-3+9+5=10$ (극대), $f(3)=27-27-27+5=-22$ (극소)`], r`극댓값 $10$ ($x=-1$), 극솟값 $-22$ ($x=3$)`)}
${ex(2, r`$f(x)=x^3+ax^2-9x+1$ 이 $x=1$ 에서 극값을 가질 때 $a$ 의 값과 그 극값을 구하시오.`, [
    r`$f'(x)=3x^2+2ax-9$ 이고 $f'(1)=0$ 이므로 $3+2a-9=0$, $a=3$`,
    r`$f'(x)=3x^2+6x-9=3(x+3)(x-1)$ 이므로 $x=1$ 의 좌우에서 $-$ 에서 $+$ 로 바뀝니다.`,
    r`$f(1)=1+3-9+1=-4$`], r`$a=3$, 극솟값 $-4$`)}
${ex(3, r`$f(x)=x^3+kx$ 가 실수 전체에서 증가하도록 하는 $k$ 의 범위를 구하시오.`, [
    r`모든 $x$ 에 대해 $f'(x)=3x^2+k\ge0$ 이어야 합니다.`,
    r`$3x^2$ 의 최솟값은 $0$ 이므로 $k\ge0$`], r`$k\ge0$`)}
${warn([
    r`$f'(a)=0$ 이면 무조건 극값이라고 착각 → 부호가 바뀌지 않으면 극값이 아니에요. 예) $f(x)=x^3$ 은 $f'(0)=0$ 이지만 극값이 없어요.`,
    r`극댓값(함숫값 $f(a)$)과 극대가 되는 $x$ 의 값($a$)을 혼동 → 질문이 "극댓값"이면 $y$ 값을 답하세요.`,
    r`증가·감소 구간에서 경계를 빼먹기 → 일반적으로 경계 점을 포함해도 돼요.`])}`;
  const t0 = r`<p><b>증감표</b>를 만드는 습관을 들이세요. $x$ 줄, $f'(x)$ 줄, $f(x)$ 줄(↗, ↘)을 그려 두면 극값과 그래프 개형이 한눈에 보여요.</p><p>삼차함수 $f(x)=ax^3+\cdots$ 에서 $f'(x)=0$ 이 서로 다른 두 실근을 가지면 극값이 2개, 중근이면 극값이 없고(항상 증가 또는 항상 감소), 허근이면 역시 극값이 없어요. $f'(x)=3ax^2+2bx+c$ 의 판별식 $\dfrac{D}{4}=b^2-3ac$ 의 부호로 판단합니다.</p>`;

  /* ───────── 1. 함수의 그래프 ───────── */
  const s1 = r`<p class="lead-line">증감표로 극값을 찾고, 그 점들을 매끄럽게 이으면 <b>그래프의 개형</b>이 돼요. 함수의 개형은 "기울기가 +/−인 구간"과 "극값의 위치"만 알면 그릴 수 있어요.</p>
<div class="def"><strong class="label">개념 — 그래프 그리는 순서</strong>
<ol>
<li>$f'(x)$ 를 구하고 $f'(x)=0$ 의 해를 찾는다.</li>
<li>증감표를 만들어 증가·감소와 극값을 확인한다.</li>
<li>극점의 좌표, $y$ 절편 $f(0)$, 가능하면 $x$ 절편을 구한다.</li>
<li>$x\to\infty$, $x\to-\infty$ 일 때의 모양(최고차항의 부호와 차수)을 확인하고 곡선을 잇는다.</li>
</ol></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>다항함수는 끊기지 않고 매끄럽기 때문에, 오르내림이 바뀌는 점(극점)만 정확히 찍으면 그 사이는 단조롭게 이어져요. 양 끝은 최고차항이 결정합니다. 예를 들어 $x^3$ 의 계수가 양수이면 오른쪽 끝은 위로, 왼쪽 끝은 아래로 가요.</p></div>
${ex(1, r`$f(x)=-x^3+3x$ 의 그래프의 개형을 그리시오(극값 중심).`, [
    r`$f'(x)=-3x^2+3=-3(x-1)(x+1)$ 이므로 $x=-1,\ 1$`,
    r`$x\lt-1$ : $f'\lt0$ (감소), $-1\lt x\lt1$ : $f'\gt0$ (증가), $x\gt1$ : $f'\lt0$ (감소)`,
    r`$f(-1)=1-3=-2$ (극소), $f(1)=-1+3=2$ (극대)`,
    r`최고차항 계수가 음수이므로 오른쪽 끝은 아래로, 왼쪽 끝은 위로 향합니다. 원점 $(0,0)$ 을 지나요.`], r`극대점 $(1,\ 2)$, 극소점 $(-1,\ -2)$ 인 "N" 을 뒤집은 모양`)}
${ex(2, r`$f(x)=x^4-4x^3$ 의 극값을 구하시오.`, [
    r`$f'(x)=4x^3-12x^2=4x^2(x-3)$ 이므로 $x=0,\ 3$`,
    r`$x=0$ 의 좌우에서 $f'\le0$ 이라 부호가 바뀌지 않으므로 극값이 아니에요.`,
    r`$x=3$ 에서 $-$ 에서 $+$ 로 바뀌므로 극소, $f(3)=81-108=-27$`], r`극솟값 $-27$ ($x=3$), 극대값 없음`)}
${warn([
    r`극점의 좌표만 찍고 양 끝의 모양을 확인하지 않기`,
    r`$f'(x)=0$ 인 점마다 극값이 있다고 단정하기(중근인 경우 주의)`])}`;
  const t1 = r`<p>그래프의 개형 문제는 "극값의 개수", "극값의 부호", "$x$ 축과의 교점 개수"를 묻는 형태로 자주 나와요. 극대값과 극소값의 <b>곱</b>이 음수이면 삼차함수는 $x$ 축과 서로 다른 세 점에서 만납니다.</p>`;

  /* ───────── 2. 최댓값과 최솟값 ───────── */
  const s2 = r`<p class="lead-line">닫힌구간 $[a,\ b]$ 에서 연속인 함수는 반드시 최댓값과 최솟값을 가져요. 후보는 <b>극값</b>과 <b>양 끝값</b>이에요. 이들을 모두 구해서 비교하면 끝!</p>
<div class="def"><strong class="label">개념 — 닫힌구간에서의 최대·최소</strong>
<ol>
<li>구간 안에서 $f'(x)=0$ 인 $x$ 를 찾는다.</li>
<li>그 $x$ 의 함숫값(극값 후보)과 양 끝 $f(a),\ f(b)$ 를 모두 구한다.</li>
<li>가장 큰 값이 최댓값, 가장 작은 값이 최솟값이다.</li>
</ol></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>구간 안에서 가장 높은 곳은 "언덕의 꼭대기(극대)"이거나 "구간 끝"이에요. 구간 안에는 이 둘 말고 가장 높을 수 있는 곳이 없기 때문에 후보를 전부 비교하면 안전해요.</p></div>
${ex(1, r`$f(x)=x^3-3x^2+1$ 의 $-1\le x\le3$ 에서의 최댓값과 최솟값을 구하시오.`, [
    r`$f'(x)=3x^2-6x=3x(x-2)$ 이므로 $x=0,\ 2$ (모두 구간 안)`,
    r`$f(-1)=-1-3+1=-3,\ f(0)=1,\ f(2)=8-12+1=-3,\ f(3)=27-27+1=1$`,
    r`가장 큰 값 $1$, 가장 작은 값 $-3$`], r`최댓값 $1$, 최솟값 $-3$`)}
${ex(2, r`한 변의 길이가 $12\text{ cm}$ 인 정사각형 종이의 네 모서리에서 한 변이 $x\text{ cm}$ 인 정사각형을 잘라내고 접어 뚜껑 없는 상자를 만들 때, 부피의 최댓값을 구하시오.`, [
    r`밑면의 한 변은 $12-2x$, 높이는 $x$ 이므로 $V(x)=x(12-2x)^2\ (0\lt x\lt6)$`,
    r`$V'(x)=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$ 이므로 $x=2$ (구간 안)`,
    r`$0\lt x\lt2$ 에서 $V'\gt0$, $2\lt x\lt6$ 에서 $V'\lt0$ 이므로 $x=2$ 에서 최대`,
    r`$V(2)=2\times8^2=128$`], r`$128\text{ cm}^3$`)}
${warn([
    r`양 끝값을 비교에서 빼먹기 → 최대·최소가 구간의 끝에서 나오는 경우가 많아요.`,
    r`극값이 구간 밖인데 포함시키기 → $f'(x)=0$ 의 해가 구간 안인지 확인하세요.`])}`;
  const t2 = r`<p>실생활 최적화 문제는 ① 변수 하나를 정하고 ② 구하려는 양을 그 변수의 함수로 쓰고 ③ <b>변수의 범위</b>를 반드시 적은 다음 ④ 미분해서 후보를 비교하는 순서로 풀어요.</p>`;

  /* ───────── 3. 방정식·부등식에의 활용 ───────── */
  const s3 = r`<p class="lead-line">방정식의 해의 개수는 "그래프와 직선의 교점의 개수"예요. $f(x)=k$ 의 실근의 개수는 곡선 $y=f(x)$ 와 수평선 $y=k$ 의 교점의 개수와 같아요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li><b>방정식 $f(x)=0$ 의 실근</b> = 곡선 $y=f(x)$ 와 $x$ 축의 교점의 $x$ 좌표</li>
<li>$f(x)=g(x)$ 꼴이면 $f(x)-g(x)=0$ 으로 옮기거나, $y=f(x)$ 와 $y=g(x)$ 의 교점으로 생각한다.</li>
<li><b>부등식 $f(x)\ge0$</b> 증명: 구간에서 $f(x)$ 의 최솟값이 $0$ 이상임을 보인다.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>방정식 $f(x)=k$ 를 풀기 어려워도, 그래프의 극값만 알면 수평선 $y=k$ 가 곡선을 몇 번 지나가는지 셀 수 있어요. 직접 근을 구하지 않고도 "몇 개인지"를 알 수 있는 것이 이 방법의 힘이에요.</p></div>
${ex(1, r`방정식 $x^3-3x^2+k=0$ 이 서로 다른 세 실근을 갖도록 하는 $k$ 의 범위를 구하시오.`, [
    r`$f(x)=x^3-3x^2$ 이라 하면 주어진 방정식은 $f(x)=-k$ 입니다.`,
    r`$f'(x)=3x(x-2)$ 이므로 $x=0$ 에서 극대 $f(0)=0$, $x=2$ 에서 극소 $f(2)=8-12=-4$`,
    r`수평선 $y=-k$ 가 곡선과 세 점에서 만나려면 $-4\lt-k\lt0$`], r`$0\lt k\lt4$`)}
${ex(2, r`$x\ge0$ 일 때 부등식 $x^3-3x+2\ge0$ 이 성립함을 보이시오.`, [
    r`$f(x)=x^3-3x+2$ 에서 $f'(x)=3x^2-3=3(x-1)(x+1)$, $x\ge0$ 에서 $x=1$ 이 후보`,
    r`$0\le x\le1$ 에서 감소, $x\ge1$ 에서 증가이므로 $x=1$ 에서 최솟값 $f(1)=1-3+2=0$`,
    r`따라서 $x\ge0$ 에서 $f(x)\ge0$ 입니다.`], r`성립한다`)}
${warn([
    r`극값에서 "같다"를 포함할지 말지 헷갈리기 → 접할 때는 근이 하나(중근)로 세어져요.`,
    r`$x$ 의 범위(예: $x\ge0$)를 빼먹고 전체에서 최솟값 구하기`])}`;
  const t3 = r`<p>삼차방정식의 세 실근 조건은 <b>(극댓값)×(극솟값)&lt;0</b> 도 자주 써요. 극값이 $0$ 이면 중근(접함)이 생긴다는 점을 기억하세요.</p>`;

  /* ───────── 4. 속도와 가속도 ───────── */
  const s4 = r`<p class="lead-line">수직선 위를 움직이는 점의 위치가 $x(t)$ 일 때, <b>속도는 위치를 $t$ 로 미분한 것</b>, <b>가속도는 속도를 $t$ 로 미분한 것</b>이에요.</p>
<div class="def"><strong class="label">개념</strong>
<ul>
<li>위치 $x=x(t)$ → 속도 $v(t)=x'(t)$ → 가속도 $a(t)=v'(t)=x''(t)$</li>
<li>$v\gt0$ 이면 양의 방향으로, $v\lt0$ 이면 음의 방향으로 움직인다.</li>
<li>$v=0$ 이고 그 전후에서 부호가 바뀌면 운동 방향이 바뀐다.</li>
<li>속력 $=|v(t)|$, 움직인 거리는 방향이 바뀌는 지점에서 나누어 더한다.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>속도는 "위치가 얼마나 빨리 변하는가"이고, 미분은 변화율이에요. 그러니 위치의 변화율이 속도, 속도의 변화율이 가속도가 되는 건 자연스러운 결과예요.</p></div>
${ex(1, r`수직선 위를 움직이는 점 P 의 시각 $t\ (t\ge0)$ 에서의 위치가 $x(t)=t^3-6t^2+9t$ 일 때, 운동 방향이 바뀌는 시각과 $t=2$ 에서의 가속도를 구하시오.`, [
    r`$v(t)=3t^2-12t+9=3(t-1)(t-3)$ 이므로 $v=0$ 인 시각은 $t=1,\ 3$ (그 전후에서 부호가 바뀜)`,
    r`$a(t)=6t-12$ 이므로 $a(2)=0$`], r`방향이 바뀌는 시각 $t=1,\ 3$, $t=2$ 에서 가속도 $0$`)}
${ex(2, r`위 점 P 가 $t=0$ 에서 $t=3$ 까지 움직인 거리를 구하시오.`, [
    r`$x(0)=0,\ x(1)=1-6+9=4,\ x(3)=27-54+27=0$`,
    r`$0\to4$ 로 이동 거리 $4$, $4\to0$ 으로 이동 거리 $4$`], r`$8$`)}
${ex(3, r`지면에서 위로 쏘아 올린 공의 $t$ 초 후의 높이가 $h(t)=30t-5t^2\ (\text{m})$ 일 때, 최고 높이와 땅에 닿는 순간의 속도를 구하시오.`, [
    r`$v(t)=h'(t)=30-10t$ 이므로 $v=0$ 인 $t=3$ 에서 최고점, $h(3)=90-45=45$`,
    r`땅에 닿는 시각은 $h(t)=5t(6-t)=0$ 에서 $t=6$, 속도는 $v(6)=30-60=-30$`], r`최고 높이 $45\text{ m}$, 땅에 닿을 때 속도 $-30\text{ m/s}$ (아래 방향)`)}
${warn([
    r`위치의 변화량(이동 후 위치−처음 위치)과 움직인 거리를 같게 생각하기 → 방향이 바뀌면 달라요.`,
    r`속도가 $0$ 이면 곧 멈췄다고 단정하기 → 그 순간 속도가 $0$ 일 뿐 가속도는 있을 수 있어요.`])}`;
  const t4 = r`<p>"원점을 지나는 시각", "처음 방향이 바뀌는 시각", "가속도가 $0$ 인 시각"처럼 조건을 식으로 바꾸는 연습이 중요해요. 원점을 지난다는 것은 $x(t)=0$, 멈춘다는 것은 $v(t)=0$ 이에요.</p>`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'derivapp', no: 10, part: '미적분Ⅰ', title: '도함수의 활용',
    summary: '증가·감소와 극값, 그래프의 개형, 최댓값·최솟값, 방정식·부등식, 속도와 가속도',
    sections: [
      { title: '증가·감소와 극값', body: s0, tip: t0 },
      { title: '함수의 그래프', body: s1, tip: t1 },
      { title: '최댓값과 최솟값', body: s2, tip: t2 },
      { title: '방정식·부등식에의 활용', body: s3, tip: t3 },
      { title: '속도와 가속도', body: s4, tip: t4 }
    ],
    examples: [
      { q: r`함수 $f(x)=x^3-6x^2+9x+2$ 의 극댓값과 극솟값을 구하시오.`,
        a: r`<p>$f'(x)=3x^2-12x+9=3(x-1)(x-3)$, $x=1$ 에서 $+\to-$ (극대) $f(1)=1-6+9+2=6$, $x=3$ 에서 $-\to+$ (극소) $f(3)=27-54+27+2=2$</p><p><strong>답: 극댓값 $6$, 극솟값 $2$</strong></p>` },
      { q: r`함수 $f(x)=x^3+ax^2+bx$ 가 $x=1$ 에서 극댓값 $2$ 를 가질 때 상수 $a,\ b$ 의 값을 구하시오.`,
        a: r`<p>$f'(x)=3x^2+2ax+b$ 이고 $f'(1)=0$ 이므로 $3+2a+b=0$. 또 $f(1)=2$ 이므로 $1+a+b=2$, 즉 $a+b=1$.</p><p>두 식을 빼면 $a=-4$, 이때 $b=5$.</p><p>확인: $f'(x)=3x^2-8x+5=(3x-5)(x-1)$ 이고 $x=1$ 의 좌우에서 $+\to-$ 이므로 극대가 맞습니다.</p><p><strong>답: $a=-4,\ b=5$</strong></p>` },
      { q: r`$-2\le x\le2$ 에서 $f(x)=x^3-3x$ 의 최댓값과 최솟값을 구하시오.`,
        a: r`<p>$f'(x)=3(x-1)(x+1)$, 후보 $x=\pm1$. $f(-2)=-8+6=-2,\ f(-1)=2,\ f(1)=-2,\ f(2)=2$</p><p><strong>답: 최댓값 $2$, 최솟값 $-2$</strong></p>` },
      { q: r`방정식 $x^3-3x-k=0$ 이 서로 다른 두 실근을 갖도록 하는 $k$ 의 값을 구하시오.`,
        a: r`<p>$f(x)=x^3-3x$ 의 극댓값 $f(-1)=2$, 극솟값 $f(1)=-2$. $y=k$ 가 곡선과 두 점에서 만나려면 $k=2$ 또는 $k=-2$ (접할 때)</p><p><strong>답: $k=\pm2$</strong></p>` },
      { q: r`수직선 위를 움직이는 점의 시각 $t$ 에서의 위치가 $x(t)=t^3-3t^2$ 일 때, 속도가 $0$ 이 되는 시각과 그때의 위치를 구하시오.`,
        a: r`<p>$v(t)=3t^2-6t=3t(t-2)$ 이므로 $t=0,\ 2$. $x(0)=0$, $x(2)=8-12=-4$</p><p><strong>답: $t=0$ 일 때 위치 $0$, $t=2$ 일 때 위치 $-4$</strong></p>` },
      { q: r`$x\gt0$ 일 때 $x^3-3x+2\ge0$ 이 성립함을 보이시오.`,
        a: r`<p>$f(x)=x^3-3x+2=(x-1)^2(x+2)$ 이고 $x\gt0$ 이면 $(x-1)^2\ge0,\ x+2\gt0$ 이므로 $f(x)\ge0$.</p><p><strong>답: 성립한다</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 부정적분 ───────── */
  const s0 = r`<p class="lead-line">적분은 <b>미분을 거꾸로 되돌리는 계산</b>이에요. 미분해서 $f(x)$ 가 되는 함수를 찾는 것이 부정적분이고, 그 답에는 항상 적분상수 $C$ 가 붙어요.</p>
<div class="def"><strong class="label">개념 — 부정적분</strong>
<ul>
<li>함수 $F(x)$ 를 미분했더니 $f(x)$ 가 될 때, 즉 $F'(x)=f(x)$ 일 때 $F(x)$ 를 $f(x)$ 의 <b>부정적분</b>(또는 <b>원시함수</b>)이라 해요.</li>
<li>$f(x)$ 의 부정적분 전체를 $\displaystyle\int f(x)\,dx$ 로 쓰고, 이 계산을 <b>적분한다</b>고 해요.</li>
<li>$F(x)$ 가 하나의 부정적분이면 $\displaystyle\int f(x)\,dx=F(x)+C$ ($C$ 는 <b>적분상수</b>)</li>
</ul></div>
<div class="why"><strong class="label">왜 $+C$ 가 붙을까?</strong>
<p>상수를 미분하면 $0$ 이 돼요. 그래서 $x^2$, $x^2+1$, $x^2-7$ 은 모두 미분하면 $2x$ 로 똑같아요. 미분한 결과만 보고는 원래 상수가 얼마였는지 알 수 없으니, "상수는 모르는 값"이라는 뜻으로 $C$ 를 붙여 두는 거예요.</p></div>
<div class="formula"><strong class="label">부정적분 공식</strong>
$$\int x^{n}\,dx=\frac{1}{n+1}x^{n+1}+C\quad(n\text{ 은 }0\text{ 이상의 정수}),\qquad \int k\,dx=kx+C\quad(k\text{ 는 상수})$$
$$\int\{f(x)\pm g(x)\}\,dx=\int f(x)\,dx\pm\int g(x)\,dx,\qquad \int kf(x)\,dx=k\int f(x)\,dx$$</div>
<p>거듭제곱의 <b>지수에 $1$ 을 더하고, 그 새 지수로 나눠 주면</b> 돼요. 미분은 "지수를 앞으로 내리고 $1$ 을 빼는" 계산이었으니 정확히 반대예요.</p>
<div class="def"><strong class="label">미분과 적분의 관계</strong>
<ul>
<li>$\displaystyle\frac{d}{dx}\int f(x)\,dx=f(x)$ : 적분한 뒤 미분하면 원래 함수</li>
<li>$\displaystyle\int f'(x)\,dx=f(x)+C$ : 미분한 뒤 적분하면 원래 함수에 상수만 더해진 꼴</li>
</ul></div>
` +
    ex(1, r`$\displaystyle\int(3x^2-4x+5)\,dx$ 를 구하시오.`,
      [r`항별로 적분합니다. $\displaystyle\int 3x^2dx=x^3$, $\displaystyle\int 4x\,dx=2x^2$, $\displaystyle\int 5\,dx=5x$`, r`합치면 $x^3-2x^2+5x$ 에 적분상수 $C$ 를 더합니다.`], r`$x^3-2x^2+5x+C$`) +
    ex(2, r`$\displaystyle\int(x+1)(x^2-x+1)\,dx$ 를 구하시오.`,
      [r`곱의 꼴은 적분 공식을 바로 쓸 수 없으니 <b>먼저 전개</b>해요. $(x+1)(x^2-x+1)=x^3+1$`, r`$\displaystyle\int(x^3+1)\,dx=\frac{1}{4}x^4+x+C$`], r`$\dfrac{1}{4}x^4+x+C$`) +
    ex(3, r`$f'(x)=3x^2-4x+1$ 이고 $f(0)=2$ 일 때 $f(x)$ 를 구하시오.`,
      [r`$f(x)=\displaystyle\int(3x^2-4x+1)\,dx=x^3-2x^2+x+C$`, r`$f(0)=C=2$ 이므로 $C=2$`], r`$f(x)=x^3-2x^2+x+2$`) +
    warn([r`$+C$ 를 빼먹는 실수. 부정적분의 답에는 반드시 적분상수를 써요.`, r`$\displaystyle\int(x+1)(x-2)\,dx$ 를 $\dfrac{x^2}{2}\cdot\dfrac{x^2}{2}$ 처럼 각각 적분해서 곱하면 안 돼요. 곱은 <b>전개한 뒤</b> 항별로 적분해요.`, r`$\displaystyle\int x^{n}dx$ 의 공식은 지수를 $1$ 올린 뒤 <b>올라간 지수</b>로 나눠요. $\displaystyle\int x^{3}dx=\dfrac{x^{4}}{4}$ 이지 $\dfrac{x^4}{3}$ 이 아니에요.`]);
  const t0 = r`<ul>
<li><b>전개 먼저, 적분은 나중에.</b> $(x+a)^2$, $(x+1)(x-2)$ 처럼 곱·거듭제곱 꼴은 풀어서 다항식으로 만든 뒤 적분해요.</li>
<li>$f'(x)$ 와 함숫값 한 개가 주어지면 <b>$C$ 가 하나로 정해져요.</b> "조건 한 개 = 상수 한 개"로 기억하세요.</li>
<li>적분이 맞았는지 불안하면 <b>답을 미분</b>해 보세요. 원래 식으로 돌아오면 정답이에요.</li>
</ul>`;

  /* ───────── 1. 정적분 ───────── */
  const s1 = r`<p class="lead-line">부정적분은 "함수"가 답이지만 <b>정적분은 "수" 하나가 답</b>이에요. 구간의 양 끝에 값을 넣어 뺀 값이고, 그래프 아래 넓이와 깊이 연결되어 있어요.</p>
<div class="def"><strong class="label">개념 — 정적분</strong>
<p>$f(x)$ 의 한 부정적분을 $F(x)$ 라 할 때, $a$ 에서 $b$ 까지의 <b>정적분</b>은 다음과 같이 정의해요.</p>
$$\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$$
<ul>
<li>$a$ 를 <b>아래끝</b>, $b$ 를 <b>위끝</b>이라 해요.</li>
<li>$F(x)+C$ 를 써도 $\{F(b)+C\}-\{F(a)+C\}=F(b)-F(a)$ 로 $C$ 가 사라지므로, 정적분에서는 <b>$C$ 를 쓰지 않아요.</b></li>
</ul></div>
<div class="why"><strong class="label">왜 넓이와 관계있을까?</strong>
<p>구간 $[a,\ b]$ 를 아주 가늘게 쪼개 직사각형을 모두 더하면 곡선 아래 넓이에 가까워져요. 이 합의 극한이 정적분이고, 계산해 보면 $F(b)-F(a)$ 와 같다는 것이 <b>미적분의 기본정리</b>예요. $f(x)\ge0$ 이면 $\displaystyle\int_a^b f(x)\,dx$ 는 $y=f(x)$, $x$ 축, 직선 $x=a,\ x=b$ 로 둘러싸인 도형의 넓이예요.</p></div>
<div class="formula"><strong class="label">기본 약속</strong>
$$\int_a^a f(x)\,dx=0,\qquad \int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$$</div>
<p>계산 순서는 (1) 부정적분 $F(x)$ 를 구하고 (2) 위끝 값에서 아래끝 값을 뺀다. 이 두 단계예요.</p>
` +
    ex(1, r`$\displaystyle\int_1^3(2x+1)\,dx$ 의 값을 구하시오.`,
      [r`$\displaystyle\int(2x+1)\,dx=x^2+x$ 이므로 $\Big[x^2+x\Big]_1^3$`, r`$(3^2+3)-(1^2+1)=12-2=10$`], r`$10$`) +
    ex(2, r`$\displaystyle\int_0^2(3x^2-2x+1)\,dx$ 의 값을 구하시오.`,
      [r`$\displaystyle\Big[x^3-x^2+x\Big]_0^2$`, r`$(8-4+2)-0=6$`], r`$6$`) +
    ex(3, r`$\displaystyle\int_{-1}^{2}(x^2-x)\,dx$ 의 값을 구하시오.`,
      [r`$\displaystyle\Big[\frac{x^3}{3}-\frac{x^2}{2}\Big]_{-1}^{2}$`, r`위끝: $\dfrac{8}{3}-2=\dfrac{2}{3}$, 아래끝: $-\dfrac{1}{3}-\dfrac{1}{2}=-\dfrac{5}{6}$`, r`$\dfrac{2}{3}-\left(-\dfrac{5}{6}\right)=\dfrac{4}{6}+\dfrac{5}{6}=\dfrac{9}{6}=\dfrac{3}{2}$`], r`$\dfrac{3}{2}$`) +
    warn([r`아래끝을 먼저 넣고 위끝을 빼는 실수(부호가 반대). 반드시 <b>(위끝) − (아래끝)</b> 이에요.`, r`음수를 대입할 때 괄호를 빼먹는 실수. $\left(-\dfrac{1}{3}\right)$, $(-1)^2$ 처럼 괄호를 꼭 써요.`, r`정적분의 값이 항상 넓이라고 생각하는 실수. 그래프가 $x$ 축 아래에 있으면 정적분은 <b>음수</b>가 되고, 이때 넓이는 부호를 바꾼 값이에요.`]);
  const t1 = r`<ul>
<li>$\displaystyle\Big[\ \Big]_a^b$ 안에 부정적분을 쓴 뒤 위끝·아래끝을 <b>각각 따로</b> 계산해 두면 실수가 줄어요.</li>
<li>분수가 섞이면 통분은 맨 마지막에 한 번만 해요. 위끝과 아래끝 값을 각각 먼저 구해 두세요.</li>
<li>답이 정수나 간단한 분수로 떨어지지 않으면 부정적분이나 대입을 다시 확인해 보세요.</li>
</ul>`;

  /* ───────── 2. 정적분의 성질 ───────── */
  const s2 = r`<p class="lead-line">정적분은 <b>쪼개고, 더하고, 상수배</b>할 수 있어요. 그리고 구간이 $0$ 을 기준으로 대칭이면 홀수 차수 항은 통째로 사라져 계산이 훨씬 쉬워져요.</p>
<div class="def"><strong class="label">정적분의 기본 성질</strong>
<p>$f,\ g$ 가 연속이고 $k$ 가 상수일 때</p>
<ul>
<li>$\displaystyle\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx$</li>
<li>$\displaystyle\int_a^b\{f(x)\pm g(x)\}\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx$</li>
<li>$\displaystyle\int_a^b f(x)\,dx+\int_b^c f(x)\,dx=\int_a^c f(x)\,dx$ (구간 이어 붙이기)</li>
</ul></div>
<div class="why"><strong class="label">왜 성립할까?</strong>
<p>$F(c)-F(a)=\{F(b)-F(a)\}+\{F(c)-F(b)\}$ 처럼 중간의 $F(b)$ 가 서로 지워지기 때문이에요. 길을 $a\to b$, $b\to c$ 로 나누어 가도 전체 변화량은 $a\to c$ 와 같은 이치예요.</p></div>
<div class="def"><strong class="label">대칭구간 $[-a,\ a]$ 에서의 정적분</strong>
<ul>
<li><b>짝함수</b>: $f(-x)=f(x)$ ($y$ 축 대칭, $x^2$, $x^4$, 상수) $\Rightarrow\ \displaystyle\int_{-a}^{a}f(x)\,dx=2\int_0^a f(x)\,dx$</li>
<li><b>홀함수</b>: $f(-x)=-f(x)$ (원점 대칭, $x$, $x^3$) $\Rightarrow\ \displaystyle\int_{-a}^{a}f(x)\,dx=0$</li>
</ul>
<p>다항함수는 각 항을 보면 돼요. <b>짝수 차수 항(상수항 포함)만 남기고 $2$ 배</b>, 홀수 차수 항은 버려요.</p></div>
<div class="def"><strong class="label">절댓값이 있는 정적분</strong>
<p>$\displaystyle\int_a^b|f(x)|\,dx$ 는 절댓값 안의 식이 $0$ 이 되는 점에서 구간을 나눠, 음수인 구간에서는 부호를 바꿔 적분해요.</p></div>
` +
    ex(1, r`$\displaystyle\int_{-2}^{2}(x^3+3x^2+x)\,dx$ 의 값을 구하시오.`,
      [r`$x^3$, $x$ 는 홀수 차수 항이므로 $-2$ 에서 $2$ 까지 적분하면 $0$`, r`남는 것은 $3x^2$ 뿐이므로 $2\displaystyle\int_0^2 3x^2\,dx=2\Big[x^3\Big]_0^2=2\times8=16$`], r`$16$`) +
    ex(2, r`$\displaystyle\int_0^3 f(x)\,dx=5$, $\displaystyle\int_1^3 f(x)\,dx=2$ 일 때 $\displaystyle\int_0^1 f(x)\,dx$ 의 값을 구하시오.`,
      [r`$\displaystyle\int_0^3 f(x)\,dx=\int_0^1 f(x)\,dx+\int_1^3 f(x)\,dx$ 이므로`, r`$\displaystyle\int_0^1 f(x)\,dx=5-2=3$`], r`$3$`) +
    ex(3, r`$\displaystyle\int_0^3|x-1|\,dx$ 의 값을 구하시오.`,
      [r`$x\lt1$ 이면 $|x-1|=1-x$, $x\ge1$ 이면 $|x-1|=x-1$ 이므로 $x=1$ 에서 구간을 나눠요.`, r`$\displaystyle\int_0^1(1-x)\,dx=\Big[x-\frac{x^2}{2}\Big]_0^1=\frac{1}{2}$`, r`$\displaystyle\int_1^3(x-1)\,dx=\Big[\frac{(x-1)^2}{2}\Big]_1^3=2$`, r`합하면 $\dfrac{1}{2}+2=\dfrac{5}{2}$`], r`$\dfrac{5}{2}$`) +
    warn([r`대칭구간 공식은 구간이 <b>$-a$ 에서 $a$</b> 로 0 을 기준으로 좌우 대칭일 때만 써요. $\displaystyle\int_{-1}^{3}$ 처럼 비대칭이면 쓸 수 없어요.`, r`상수항은 <b>짝수 차수($x^0$)</b>예요. 홀수 차수로 착각해서 버리지 않도록 조심해요.`, r`절댓값 안의 부호가 바뀌는 점을 확인하지 않고 $|x-1|$ 을 그대로 $x-1$ 로 적분하는 실수.`]);
  const t2 = r`<ul>
<li>대칭구간이 보이면 <b>"짝수 차수만 $2$ 배, 홀수 차수는 $0$"</b>부터 떠올리세요. 계산량이 크게 줄어요.</li>
<li>$\displaystyle\int_a^b f(x)\,dx$ 의 값이 여러 구간으로 주어진 문제는 <b>구간 이어 붙이기</b>로 모르는 조각을 구해요.</li>
<li>절댓값은 그래프를 대충 그려 <b>부호가 바뀌는 점</b>을 먼저 표시하면 실수가 없어요.</li>
</ul>`;

  /* ───────── 3. 정적분과 미분의 관계 ───────── */
  const s3 = r`<p class="lead-line">위끝이 $x$ 인 정적분을 $x$ 로 미분하면 <b>안에 있던 함수가 그대로 나와요.</b> 적분과 미분이 서로 거꾸로라는 사실을 정적분의 언어로 다시 쓴 거예요.</p>
<div class="def"><strong class="label">개념 — 위끝이 변수인 정적분</strong>
<p>$f(x)$ 가 연속일 때 $\displaystyle\int_a^x f(t)\,dt$ 는 $x$ 의 함수이고, 이것을 $x$ 로 미분하면 다음과 같아요.</p>
$$\frac{d}{dx}\int_a^x f(t)\,dt=f(x)$$
<ul>
<li>적분 안의 변수 $t$ 는 아래끝 $a$ 에서 위끝 $x$ 까지 움직이는 "껍데기 변수"예요. 어떤 문자를 써도 값은 같아요.</li>
<li>$a$ 는 상수예요. $a$ 가 어떤 값이든 미분하면 $f(x)$ 로 같아요.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$f(t)$ 의 부정적분을 $F(t)$ 라 하면 $\displaystyle\int_a^x f(t)\,dt=F(x)-F(a)$ 이고, $F(a)$ 는 상수이므로 미분하면 $0$ 이에요. 따라서 $x$ 로 미분한 결과는 $F'(x)=f(x)$ 예요.</p></div>
<div class="def"><strong class="label">자주 나오는 세 가지 유형</strong>
<ul>
<li><b>유형 1 — 적분을 미분</b>: $\displaystyle\frac{d}{dx}\int_a^x f(t)\,dt=f(x)$ 를 그대로 사용</li>
<li><b>유형 2 — 극한 꼴</b>: $\displaystyle\lim_{x\to a}\frac{1}{x-a}\int_a^x f(t)\,dt=f(a)$ ($F'(a)$ 의 정의와 같아요)</li>
<li><b>유형 3 — 정적분을 상수로 둔 식</b>: $f(x)=(\text{다항식})+\displaystyle\int_a^b f(t)\,dt$ 에서 정적분은 <b>상수</b>이므로 $\displaystyle\int_a^b f(t)\,dt=k$ 로 놓아요.</li>
</ul></div>
<div class="def"><strong class="label">$\displaystyle\int_a^x f(t)\,dt=g(x)$ 꼴의 식을 풀 때</strong>
<ul>
<li>양변을 $x$ 로 미분하면 $f(x)=g'(x)$ 를 얻어요.</li>
<li>$x=a$ 를 대입하면 $\displaystyle\int_a^a f(t)\,dt=0$ 이므로 $g(a)=0$ 이에요. 이것으로 $a$ 의 값을 구해요.</li>
</ul></div>
` +
    ex(1, r`$\displaystyle\frac{d}{dx}\int_1^x(t^3-t)\,dt$ 에서 $x=2$ 일 때의 값을 구하시오.`,
      [r`위끝이 $x$ 이므로 안의 함수에 $t=x$ 를 대입하면 $x^3-x$`, r`$x=2$ 를 넣으면 $8-2=6$`], r`$6$`) +
    ex(2, r`$\displaystyle\lim_{x\to1}\frac{1}{x-1}\int_1^x(t^2+t)\,dt$ 의 값을 구하시오.`,
      [r`$F'(t)=t^2+t$ 인 $F$ 를 잡으면 식은 $\displaystyle\lim_{x\to1}\frac{F(x)-F(1)}{x-1}=F'(1)$`, r`$F'(1)=1+1=2$`], r`$2$`) +
    ex(3, r`$f(x)=x+\displaystyle\int_0^2 f(t)\,dt$ 를 만족시키는 함수 $f(x)$ 를 구하시오.`,
      [r`$\displaystyle\int_0^2 f(t)\,dt=k$ (상수)로 놓으면 $f(x)=x+k$`, r`$k=\displaystyle\int_0^2(t+k)\,dt=\Big[\frac{t^2}{2}+kt\Big]_0^2=2+2k$ 이므로 $k=-2$`], r`$f(x)=x-2$`) +
    ex(4, r`$\displaystyle\int_a^x f(t)\,dt=x^2-4x+3$ 일 때 $f(2)$ 의 값과 상수 $a$ 의 값을 구하시오.`,
      [r`양변을 $x$ 로 미분하면 $f(x)=2x-4$ 이므로 $f(2)=0$`, r`$x=a$ 를 대입하면 좌변이 $0$ 이므로 $a^2-4a+3=0$, 즉 $(a-1)(a-3)=0$`], r`$f(2)=0,\ a=1$ 또는 $a=3$`) +
    warn([r`위끝이 $x$ 가 아니라 $2x$ 나 $x^2$ 처럼 식이면 그대로 쓰면 안 돼요. 이런 경우는 이 단원 범위를 넘으니, 먼저 적분을 계산해서 다항식으로 만든 뒤 미분해요.`, r`$f(x)=\cdots+\displaystyle\int_a^b f(t)\,dt$ 에서 정적분을 $x$ 의 함수로 착각해 미분하면 안 돼요. 위끝·아래끝이 모두 숫자이면 그 정적분은 <b>상수</b>예요.`, r`$x=a$ 를 대입하는 단계를 잊고 $a$ 를 구하지 못하는 실수.`]);
  const t3 = r`<ul>
<li>$\displaystyle\int_a^x f(t)\,dt$ 가 보이면 <b>"양변 미분"과 "$x=a$ 대입"</b> 두 가지를 세트로 기억하세요.</li>
<li>식 속에 $\displaystyle\int_0^1 f(t)\,dt$ 처럼 <b>숫자 구간</b>이 있으면 문자 $k$ 로 놓고 방정식을 세워 $k$ 부터 구해요.</li>
<li>$g(x)=\displaystyle\int_0^x f(t)\,dt$ 의 극값은 $g'(x)=f(x)=0$ 을 푼 뒤, $f(x)$ 의 부호 변화(양→음이면 극대, 음→양이면 극소)로 판단해요.</li>
</ul>`;

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'integral', no: 11, part: '미적분Ⅰ', title: '부정적분과 정적분',
    summary: '부정적분과 적분상수, 정적분의 계산과 성질(대칭구간), 정적분과 미분의 관계',
    sections: [
      { title: '부정적분', body: s0, tip: t0 },
      { title: '정적분', body: s1, tip: t1 },
      { title: '정적분의 성질', body: s2, tip: t2 },
      { title: '정적분과 미분의 관계', body: s3, tip: t3 }
    ],
    examples: [
      { q: r`$f'(x)=6x^2-2x$ 이고 $f(1)=3$ 일 때 $f(2)$ 의 값을 구하시오.`,
        a: r`<p>$f(x)=\displaystyle\int(6x^2-2x)\,dx=2x^3-x^2+C$. $f(1)=2-1+C=3$ 에서 $C=2$.</p><p>따라서 $f(x)=2x^3-x^2+2$ 이고 $f(2)=16-4+2=14$</p><p><strong>답: $14$</strong></p>` },
      { q: r`$\displaystyle\int_{-1}^{3}(x^2-2x)\,dx$ 의 값을 구하시오.`,
        a: r`<p>$\displaystyle\Big[\frac{x^3}{3}-x^2\Big]_{-1}^{3}$. 위끝: $9-9=0$, 아래끝: $-\dfrac{1}{3}-1=-\dfrac{4}{3}$</p><p>$0-\left(-\dfrac{4}{3}\right)=\dfrac{4}{3}$</p><p><strong>답: $\dfrac{4}{3}$</strong></p>` },
      { q: r`$\displaystyle\int_{-3}^{3}(x^3-2x^2+x+5)\,dx$ 의 값을 구하시오.`,
        a: r`<p>홀수 차수 항 $x^3,\ x$ 는 대칭구간에서 $0$. 짝수 차수 항 $-2x^2+5$ 만 $2$ 배.</p><p>$2\displaystyle\int_0^3(-2x^2+5)\,dx=2\Big[-\frac{2}{3}x^3+5x\Big]_0^3=2(-18+15)=-6$</p><p><strong>답: $-6$</strong></p>` },
      { q: r`$f(x)=3x^2+x\displaystyle\int_0^1 f(t)\,dt$ 를 만족시키는 $f(x)$ 를 구하시오.`,
        a: r`<p>$\displaystyle\int_0^1 f(t)\,dt=k$ 라 하면 $f(x)=3x^2+kx$.</p><p>$k=\displaystyle\int_0^1(3t^2+kt)\,dt=\Big[t^3+\frac{k}{2}t^2\Big]_0^1=1+\frac{k}{2}$ 이므로 $k=2$.</p><p><strong>답: $f(x)=3x^2+2x$</strong></p>` },
      { q: r`$g(x)=\displaystyle\int_0^x(t^2-2t)\,dt$ 의 극댓값과 극솟값을 구하시오.`,
        a: r`<p>$g'(x)=x^2-2x=x(x-2)$ 이므로 $x=0,\ 2$ 에서 $g'(x)=0$.</p><p>$g'(x)$ 의 부호는 $x\lt0$ 에서 $+$, $0\lt x\lt2$ 에서 $-$, $x\gt2$ 에서 $+$ 이므로 $x=0$ 에서 극대, $x=2$ 에서 극소.</p><p>$g(x)=\dfrac{x^3}{3}-x^2$ 이므로 $g(0)=0$, $g(2)=\dfrac{8}{3}-4=-\dfrac{4}{3}$</p><p><strong>답: 극댓값 $0$, 극솟값 $-\dfrac{4}{3}$</strong></p>` },
      { q: r`$\displaystyle\int_a^x f(t)\,dt=x^2-4x+3$ 일 때 $f(2)$ 와 양수 $a$ 의 값을 모두 구하시오.`,
        a: r`<p>양변을 미분하면 $f(x)=2x-4$ 이므로 $f(2)=0$.</p><p>$x=a$ 를 대입하면 $0=a^2-4a+3=(a-1)(a-3)$ 이므로 $a=1$ 또는 $a=3$.</p><p><strong>답: $f(2)=0$, $a=1$ 또는 $3$</strong></p>` }
    ]
  });
})();

(function () {
  const r = String.raw;
  const ex = function (n, q, steps, ans) {
    return '<div class="ex"><strong class="label">예시 ' + n + '</strong><p class="exq">' + q + '</p><div class="exa">' +
      steps.map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '<p><strong>답: ' + ans + '</strong></p></div></div>\n';
  };
  const warn = function (items) {
    return '<div class="warn"><strong class="label">자주 하는 실수</strong><ul>' + items.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>\n';
  };

  /* ───────── 0. 곡선과 x축 사이의 넓이 ───────── */
  const s0 = r`<p class="lead-line">넓이는 절대 음수가 될 수 없어요. 그래프가 $x$ 축 위에 있으면 $\int f$ 를 그대로, 아래에 있으면 부호를 바꿔서, 위아래를 오가면 <b>나눠서</b> 계산하면 돼요.</p>
<div class="def"><strong class="label">개념 — 정적분과 넓이</strong>
<p>구간 $[a,\ b]$ 에서 연속인 함수 $y=f(x)$ 의 그래프와 $x$ 축, 두 직선 $x=a,\ x=b$ 로 둘러싸인 부분의 넓이 $S$ 는 다음과 같아요.</p>
<ul>
<li>$f(x)\ge0$ 일 때: $\displaystyle S=\int_a^b f(x)\,dx$</li>
<li>$f(x)\le0$ 일 때: $\displaystyle S=-\int_a^b f(x)\,dx=\int_a^b\{-f(x)\}\,dx$</li>
<li>부호가 바뀔 때: $\displaystyle S=\int_a^b |f(x)|\,dx$ — 부호가 바뀌는 점(= $f(x)=0$ 의 근)에서 구간을 나누어 각각 계산해 더해요.</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>정적분 $\displaystyle\int_a^b f(x)\,dx$ 는 "높이 $f(x)$, 폭 $dx$ 인 가는 직사각형들을 모두 더한 것"이에요. 그래프가 $x$ 축 위에 있으면 높이가 양수라서 넓이와 같아요. 하지만 $x$ 축 아래에 있으면 높이 $f(x)$ 가 음수라서 정적분이 음수가 되어 버려요. 넓이는 양수여야 하므로 부호를 바꾸어 주는 거예요. 위·아래가 섞여 있는데 그냥 적분하면 위쪽 넓이와 아래쪽 넓이가 서로 상쇄되어 버리니까, 반드시 나누어 계산해야 해요.</p></div>
<div class="formula">$$S=\int_a^b |f(x)|\,dx\quad\Longrightarrow\quad f(x)=0\text{ 의 근에서 구간을 나눈다}$$</div>
` + ex(1, r`곡선 $y=x^{2}-2x$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{2}-2x=0$ 에서 $x=0,\ 2$ 이고, $0\le x\le2$ 에서 $y\le0$ 이에요.`, r`$\displaystyle S=-\int_0^2 (x^{2}-2x)\,dx=-\left[\dfrac{x^{3}}{3}-x^{2}\right]_0^2=-\left(\dfrac{8}{3}-4\right)=\dfrac{4}{3}$`], r`$\dfrac{4}{3}$`) +
  ex(2, r`곡선 $y=x^{3}-x$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{3}-x=x(x-1)(x+1)=0$ 에서 $x=-1,\ 0,\ 1$. $-1\le x\le0$ 에서는 $y\ge0$, $0\le x\le1$ 에서는 $y\le0$ 이에요.`, r`$\displaystyle\int_{-1}^{0}(x^{3}-x)\,dx=\left[\dfrac{x^{4}}{4}-\dfrac{x^{2}}{2}\right]_{-1}^{0}=0-\left(\dfrac14-\dfrac12\right)=\dfrac14$`, r`$\displaystyle -\int_{0}^{1}(x^{3}-x)\,dx=-\left(\dfrac14-\dfrac12\right)=\dfrac14$`, r`$S=\dfrac14+\dfrac14=\dfrac12$`], r`$\dfrac{1}{2}$`) +
  ex(3, r`곡선 $y=x^{2}-4x+3$ 과 $x$ 축 및 두 직선 $x=0,\ x=4$ 로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{2}-4x+3=(x-1)(x-3)$ 이므로 $x=1,\ 3$ 에서 부호가 바뀌어요. $[0,1]$ 에서 $\ge0$, $[1,3]$ 에서 $\le0$, $[3,4]$ 에서 $\ge0$.`, r`$F(x)=\dfrac{x^{3}}{3}-2x^{2}+3x$ 라 하면 $F(0)=0,\ F(1)=\dfrac43,\ F(3)=0,\ F(4)=\dfrac43$`, r`$S=\{F(1)-F(0)\}-\{F(3)-F(1)\}+\{F(4)-F(3)\}=\dfrac43+\dfrac43+\dfrac43=4$`], r`$4$`);
  const t0 = r`<ul>
<li>넓이 문제는 <b>먼저 그래프를 대략 그리고</b> $x$ 축 위·아래를 확인하세요. 포물선이면 "위로 볼록/아래로 볼록 + 근"만 알아도 충분해요.</li>
<li>$y=a(x-\alpha)(x-\beta)$ 와 $x$ 축 사이의 넓이는 $\dfrac{|a|}{6}(\beta-\alpha)^{3}$ 으로 바로 구할 수 있어요. (예시 1: $\dfrac16\times2^{3}=\dfrac43$)</li>
<li>대칭인 그래프(우함수)는 $\displaystyle2\int_0^a$ 로 계산량을 반으로 줄여요.</li>
</ul>` + warn([r`부호가 바뀌는 구간을 나누지 않고 $\displaystyle\int_a^b f(x)\,dx$ 하나로 계산하면 넓이가 아니라 "부호 있는 값"이 나와요.`, r`$x$ 축 아래에 있는 부분의 정적분이 음수 나왔을 때 그대로 더하면 안 되고 <b>양수로 고쳐서</b> 더해야 해요.`]);

  /* ───────── 1. 두 곡선 사이의 넓이 ───────── */
  const s1 = r`<p class="lead-line">두 곡선 사이의 넓이는 <b>"위쪽 식 − 아래쪽 식"</b> 을 적분하면 끝이에요. 교점의 $x$ 좌표가 적분 구간이 돼요.</p>
<div class="def"><strong class="label">개념 — 두 곡선 사이의 넓이</strong>
<p>구간 $[a,\ b]$ 에서 두 연속함수 $f(x),\ g(x)$ 가 $f(x)\ge g(x)$ 이면, 두 곡선과 두 직선 $x=a,\ x=b$ 로 둘러싸인 부분의 넓이는 다음과 같아요.</p>
<div class="formula">$$S=\int_a^b\{f(x)-g(x)\}\,dx$$</div>
<p>두 곡선의 위아래가 바뀌는 점이 있으면 <b>교점에서 구간을 나누어</b> $\displaystyle S=\int_a^b |f(x)-g(x)|\,dx$ 로 계산해요.</p></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>두 곡선 사이의 가는 세로 막대의 높이는 (위 곡선의 높이) − (아래 곡선의 높이) $=f(x)-g(x)$ 예요. 이것을 폭 $dx$ 로 모아 더한 것이 위 식이에요. 두 그래프를 위아래로 똑같이 평행이동해도 두 곡선 사이의 간격은 변하지 않으므로 넓이도 변하지 않는다는 점에서, 그래프 전체를 올려 $x$ 축 위로 가져와도 같은 결과가 나와요.</p></div>
<p><b>풀이 순서</b></p>
<ul>
<li>(1) $f(x)=g(x)$ 를 풀어 교점의 $x$ 좌표를 구한다.</li>
<li>(2) 각 구간에서 어느 곡선이 위인지 확인한다. (구간 안의 값을 하나 넣어 본다)</li>
<li>(3) $\{\text{위}\}-\{\text{아래}\}$ 를 적분한다.</li>
</ul>
` + ex(1, r`두 곡선 $y=x^{2},\ y=2x$ 로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{2}=2x$ 에서 $x=0,\ 2$. $0\lt x\lt2$ 에서 $2x\gt x^{2}$ 이므로 $y=2x$ 가 위예요.`, r`$\displaystyle S=\int_0^2(2x-x^{2})\,dx=\left[x^{2}-\dfrac{x^{3}}{3}\right]_0^2=4-\dfrac83=\dfrac43$`], r`$\dfrac{4}{3}$`) +
  ex(2, r`두 곡선 $y=x^{2},\ y=-x^{2}+2$ 로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{2}=-x^{2}+2$ 에서 $x^{2}=1$, 즉 $x=\pm1$. $-1\lt x\lt1$ 에서 $y=-x^{2}+2$ 가 위예요.`, r`$\displaystyle S=\int_{-1}^{1}(2-2x^{2})\,dx=2\int_0^1(2-2x^{2})\,dx=2\left[2x-\dfrac{2x^{3}}{3}\right]_0^1=2\left(2-\dfrac23\right)=\dfrac83$`], r`$\dfrac{8}{3}$`) +
  ex(3, r`곡선 $y=x^{3}$ 과 직선 $y=x$ 로 둘러싸인 부분의 넓이를 구하시오.`,
    [r`$x^{3}=x$ 에서 $x=-1,\ 0,\ 1$ 로 교점이 세 개예요. $0\lt x\lt1$ 에서는 $x\gt x^{3}$, $-1\lt x\lt0$ 에서는 $x^{3}\gt x$ 로 위아래가 바뀌어요.`, r`$\displaystyle\int_0^1(x-x^{3})\,dx=\dfrac12-\dfrac14=\dfrac14$, $\displaystyle\int_{-1}^{0}(x^{3}-x)\,dx=\dfrac14$ (원점대칭이므로 같은 값)`, r`$S=\dfrac14+\dfrac14=\dfrac12$`], r`$\dfrac{1}{2}$`);
  const t1 = r`<ul>
<li>두 곡선 사이 넓이도 포물선과 직선이면 공식 $\dfrac{|a|}{6}(\beta-\alpha)^{3}$ ($a$ 는 두 식의 차 $f-g$ 의 이차항 계수, $\alpha,\beta$ 는 교점)을 쓰면 빨라요. (예: $x^{2}$ 와 $2x$ 에서 $f-g=-x^{2}+2x$, $\dfrac16\cdot2^{3}=\dfrac43$)</li>
<li>곡선 $y=f(x)$ 와 그 역함수 $y=g(x)$ 사이의 넓이는 직선 $y=x$ 에 대하여 대칭이므로 한쪽 넓이의 2배로 구해요.</li>
<li>식이 복잡하면 $f-g$ 를 먼저 하나의 다항식으로 정리한 뒤 적분하세요.</li>
</ul>` + warn([r`위아래를 확인하지 않고 $g-f$ 로 적분하면 음수가 나와요. 음수가 나오면 위아래가 바뀐 거예요.`, r`교점이 3개 이상인데 한 번에 적분해 버리면 넓이가 서로 상쇄돼요. 교점마다 구간을 나누세요.`]);

  /* ───────── 2. 속도와 거리 ───────── */
  const s2 = r`<p class="lead-line">속도를 적분하면 <b>위치의 변화량</b>, 속력(속도의 절댓값)을 적분하면 <b>실제로 움직인 거리</b>예요. 방향을 바꾸는 순간(속도가 0)이 구간을 나누는 기준이에요.</p>
<div class="def"><strong class="label">개념 — 수직선 위의 운동</strong>
<p>수직선 위를 움직이는 점 P 의 시각 $t$ 에서의 속도를 $v(t)$, 위치를 $x(t)$ 라 하면 $x'(t)=v(t)$ 예요. 따라서 시각 $t=a$ 에서 $t=b$ 까지</p>
<ul>
<li><b>위치의 변화량</b> $=x(b)-x(a)=\displaystyle\int_a^b v(t)\,dt$ &nbsp;(방향까지 고려: 처음 위치에서 얼마나 이동했나)</li>
<li><b>움직인 거리</b> $=\displaystyle\int_a^b |v(t)|\,dt$ &nbsp;(걸은 길 전체)</li>
<li>시각 $b$ 에서의 위치 $=x(a)+\displaystyle\int_a^b v(t)\,dt$</li>
</ul></div>
<div class="why"><strong class="label">왜 그럴까?</strong>
<p>$x'(t)=v(t)$ 이므로 $v(t)$ 의 부정적분이 $x(t)$ 예요. 미적분의 기본 정리에 의해 $\displaystyle\int_a^b v(t)\,dt=x(b)-x(a)$ 이고, 이것이 위치의 변화량이에요. 앞으로 갔다가 뒤로 돌아오면 앞으로 간 만큼과 뒤로 온 만큼이 상쇄되지만, 실제로 걸은 길은 둘을 모두 더해야 하죠. 그래서 방향이 바뀌는 점($v=0$)에서 나누어 절댓값을 취한 것을 적분해요. 가속도 $a(t)$ 가 주어지면 $v(t)=v(0)+\displaystyle\int_0^t a(s)\,ds$ 로 속도를 먼저 구해요.</p></div>
` + ex(1, r`수직선 위를 움직이는 점 P 의 시각 $t$ 에서의 속도가 $v(t)=t^{2}-4t+3$ 일 때, $t=0$ 에서 $t=4$ 까지 (1) 위치의 변화량 (2) 움직인 거리를 구하시오.`,
    [r`$v(t)=(t-1)(t-3)$ 이므로 $t=1,\ 3$ 에서 방향이 바뀌어요. $V(t)=\dfrac{t^{3}}{3}-2t^{2}+3t$ 라 하면 $V(0)=0,\ V(1)=\dfrac43,\ V(3)=0,\ V(4)=\dfrac43$`, r`(1) $\displaystyle\int_0^4 v\,dt=V(4)-V(0)=\dfrac43$`, r`(2) $[0,1]$ 에서 $v\ge0$, $[1,3]$ 에서 $v\le0$, $[3,4]$ 에서 $v\ge0$ 이므로 $\dfrac43+\dfrac43+\dfrac43=4$`], r`(1) $\dfrac{4}{3}$ (2) $4$`) +
  ex(2, r`속도가 $v(t)=3t^{2}-12t+9$ 인 점 P 가 있다. $t=0$ 에서 $t=4$ 까지 점 P 가 움직인 거리와 위치의 변화량을 구하시오.`,
    [r`$v(t)=3(t-1)(t-3)$ 이므로 $t=1,\ 3$ 에서 방향이 바뀌어요. $V(t)=t^{3}-6t^{2}+9t$ 라 하면 $V(0)=0,\ V(1)=4,\ V(3)=0,\ V(4)=4$`, r`위치의 변화량 $=V(4)-V(0)=4$`, r`움직인 거리 $=\{V(1)-V(0)\}+\{V(1)-V(3)\}+\{V(4)-V(3)\}=4+4+4=12$`], r`거리 $12$, 위치의 변화량 $4$`) +
  ex(3, r`원점에서 출발한 점 P 의 속도가 $v(t)=2t-6$ 일 때, $t=5$ 에서의 위치와 $t=0$ 부터 $t=5$ 까지 움직인 거리를 구하시오.`,
    [r`$\displaystyle x(5)=0+\int_0^5(2t-6)\,dt=[t^{2}-6t]_0^5=25-30=-5$`, r`$v(t)=0$ 에서 $t=3$ 이므로 $\displaystyle\int_0^3|2t-6|\,dt+\int_3^5(2t-6)\,dt=\left|[t^{2}-6t]_0^3\right|+[t^{2}-6t]_3^5=9+\{-5-(-9)\}=9+4=13$`], r`위치 $-5$, 거리 $13$`);
  const t2 = r`<ul>
<li>"위치"를 물으면 $x(0)+\displaystyle\int_0^t v$, "움직인 거리"를 물으면 $\displaystyle\int|v|$ — <b>묻는 말</b>을 먼저 확인하세요.</li>
<li>출발점으로 돌아오는 시각은 $\displaystyle\int_0^t v\,dt=0$ 인 $t$ 예요.</li>
<li>속도 그래프가 주어지면 $x$ 축 아래·위 넓이를 따로 구해 "거리 = 모두 더하기, 변화량 = 위쪽 − 아래쪽" 으로 해결해요.</li>
</ul>` + warn([r`거리를 구하면서 $\displaystyle\int v\,dt$ 를 그대로 쓰면 방향이 바뀐 만큼 줄어들어 틀려요.`, r`처음 위치가 원점이 아닌데 변화량을 위치라고 답하는 실수가 많아요. 처음 위치를 더해야 해요.`]);

  (window.__UNITS_H2 = window.__UNITS_H2 || []).push({
    id: 'intapp', no: 12, part: '미적분Ⅰ', title: '정적분의 활용',
    summary: '곡선과 x축 사이의 넓이, 두 곡선 사이의 넓이, 속도와 거리',
    sections: [
      { title: '곡선과 x축 사이의 넓이', body: s0, tip: t0 },
      { title: '두 곡선 사이의 넓이', body: s1, tip: t1 },
      { title: '속도와 거리', body: s2, tip: t2 }
    ],
    examples: [
      { q: r`곡선 $y=-x^{2}+4$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
        a: r`<p>$-x^{2}+4=0$ 에서 $x=\pm2$. $\displaystyle\int_{-2}^{2}(4-x^{2})\,dx=2\left[4x-\dfrac{x^{3}}{3}\right]_0^2=2\left(8-\dfrac83\right)=\dfrac{32}{3}$</p><p><strong>답: $\dfrac{32}{3}$</strong></p>` },
      { q: r`곡선 $y=x^{2}-3x$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
        a: r`<p>$x(x-3)=0$ 에서 $x=0,\ 3$ 이고 이 구간에서 $y\le0$. $\displaystyle S=-\int_0^3(x^{2}-3x)\,dx=-\left[\dfrac{x^{3}}{3}-\dfrac{3x^{2}}{2}\right]_0^3=-\left(9-\dfrac{27}{2}\right)=\dfrac92$ (공식: $\dfrac16\cdot3^{3}=\dfrac92$)</p><p><strong>답: $\dfrac{9}{2}$</strong></p>` },
      { q: r`곡선 $y=x^{2}$ 과 직선 $y=2x+3$ 으로 둘러싸인 부분의 넓이를 구하시오.`,
        a: r`<p>$x^{2}=2x+3$ 에서 $(x-3)(x+1)=0$, 즉 $x=-1,\ 3$. $\displaystyle S=\int_{-1}^{3}(2x+3-x^{2})\,dx=\left[x^{2}+3x-\dfrac{x^{3}}{3}\right]_{-1}^{3}=9-\left(-\dfrac53\right)=\dfrac{32}{3}$</p><p><strong>답: $\dfrac{32}{3}$</strong></p>` },
      { q: r`두 곡선 $y=x^{2}$, $y=-x^{2}+2$ 로 둘러싸인 부분의 넓이를 구하시오.`,
        a: r`<p>교점 $x=\pm1$. $\displaystyle S=\int_{-1}^{1}(2-2x^{2})\,dx=\dfrac83$</p><p><strong>답: $\dfrac{8}{3}$</strong></p>` },
      { q: r`수직선 위를 움직이는 점 P 의 속도가 $v(t)=t^{2}-4t+3$ 일 때, $t=0$ 에서 $t=4$ 까지 움직인 거리를 구하시오.`,
        a: r`<p>$v=(t-1)(t-3)$ 이므로 $t=1,\ 3$ 에서 부호가 바뀌어요. $\displaystyle\int_0^1 v=\dfrac43,\ \int_1^3 v=-\dfrac43,\ \int_3^4 v=\dfrac43$ 이므로 거리는 $\dfrac43+\dfrac43+\dfrac43=4$</p><p><strong>답: $4$</strong></p>` },
      { q: r`원점에서 출발한 점 P 의 속도가 $v(t)=2t-6$ 이다. 점 P 가 다시 원점으로 돌아오는 시각을 구하시오. ($t\gt0$)`,
        a: r`<p>시각 $t$ 의 위치 $x(t)=\displaystyle\int_0^t(2s-6)\,ds=t^{2}-6t$. $x(t)=0$ 에서 $t(t-6)=0$, $t\gt0$ 이므로 $t=6$</p><p><strong>답: $6$</strong></p>` }
    ]
  });
})();

window.MATH_HIGH2 = { gradeName: '고2', units: window.__UNITS_H2.slice().sort(function (a, b) { return a.no - b.no; }) };

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['contin'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>연필을 떼지 않고 한 번에 쭉 그릴 수 있으면 "연속", 중간에 끊기면 "불연속"이에요.</b></p>

  <div class="easy-box"><strong>🛤️ 이렇게 생각해 봐요</strong>
    <p>기차가 달리는 철길을 떠올려 보세요. 철길이 끊기지 않고 이어져 있으면 기차는 쭉 달릴 수 있어요. 이것이 연속이에요.</p>
    <p>그런데 어떤 곳에서 철길이 뚝 끊겨 있거나, 레일 한 조각이 빠져 있거나, 갑자기 다른 높이로 올라가 있으면 기차는 못 지나가요. 이것이 불연속이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>어떤 자리 $x=2$ 에서 이어져 있는지 알아보려면 질문 세 개만 하면 돼요.</p>
    <ol>
      <li>그 자리에 점이 <b>있나요</b>? (함숫값이 있는지)</li>
      <li>왼쪽에서 걸어올 때와 오른쪽에서 걸어올 때 <b>같은 높이</b>에 도착하나요?</li>
      <li>그 높이가 그 자리의 <b>점의 높이</b>와 똑같나요?</li>
    </ol>
    <p>예) 왼쪽에서 와도 $4$, 오른쪽에서 와도 $4$ 이고, 그 자리 점도 $4$ 라면 → 세 질문이 모두 "네" 이므로 연속이에요!</p>
    <p>예) 왼쪽에서는 $1$, 오른쪽에서는 $2$ 라면 → 높이가 달라서 계단처럼 점프하는 거예요. 불연속이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>연속</b>: 끊어지지 않고 이어진 것</li>
      <li><b>불연속</b>: 어디선가 끊긴 것</li>
      <li><b>함숫값</b>: 그 자리에 실제로 찍혀 있는 점의 높이</li>
      <li><b>극한(좌극한, 우극한)</b>: 왼쪽 또는 오른쪽에서 그 자리에 다가갈 때 가까워지는 높이</li>
      <li><b>닫힌구간</b>: 양쪽 끝을 포함하는 범위. 예) $1$ 부터 $3$ 까지(1 과 3 도 포함)</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>연속이 되려면 <b>점이 있고, 왼쪽·오른쪽 높이가 같고, 점의 높이와도 같아야</b> 해요.</li>
      <li>이 세 가지 중 하나라도 틀리면 불연속이에요.</li>
      <li>구간이 두 조각으로 나뉜 함수는 <b>이어 붙이는 자리</b>가 가장 중요해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>구멍이 뻥 뚫린 그래프도 불연속이에요. 구멍 주변은 이어져 보여도, 그 자리에 점이 없기 때문이에요. "점이 있다"와 "그 점이 이어진 높이에 있다"는 서로 다른 이야기랍니다.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 왼쪽에서 와도 $5$, 오른쪽에서 와도 $5$ 인데 그 자리의 점이 $7$ 이에요. 연속일까요?</summary><div class="easy-a">왼쪽·오른쪽 높이는 $5$ 로 같지만 점의 높이 $7$ 과 달라요. 점이 엉뚱한 곳에 찍혀 있으니 <b>연속이 아니에요(불연속)</b>.</div></details>
    <details class="easy-q"><summary>② 어떤 함수가 $x=1$ 에서 왼쪽 높이는 $3$ 이고, 점 $f(1)$ 은 $k$ 예요. 오른쪽 높이도 $3$ 일 때 $k$ 가 얼마여야 연속일까요?</summary><div class="easy-a">세 높이가 모두 같아야 하므로 $k=3$ 이에요. <b>답: $3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>끊기지 않는 그래프끼리 더하거나 곱해도 끊기지 않아요. 다만 나눗셈에서 아랫부분이 $0$ 이 되는 자리만 조심하면 돼요.</b></p>

  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>끊기지 않은 줄 두 개를 이어 붙이면 더 긴 줄도 끊기지 않죠? 레고 블록 두 개를 딱 맞게 끼우면 한 덩어리가 되는 것과 같아요.</p>
    <p>그런데 나눗셈은 달라요. 케이크를 $0$ 명이 나누어 먹을 수는 없잖아요. 그래서 <b>나누는 수가 $0$ 이 되는 자리</b>에서는 그래프가 끊겨요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x^2+1$ 은 어디서나 끊기지 않는 곡선이에요. (다항식은 모두 연속)</li>
      <li>$\dfrac{1}{x-3}$ 은 아랫부분 $x-3$ 이 $0$ 이 되는 $x=3$ 에서만 문제가 생겨요.</li>
      <li>그러므로 $x^2+1$ 과 $\dfrac{1}{x-3}$ 을 더한 함수는 $x=3$ 만 빼고 모두 연속이에요.</li>
    </ol>
    <p>예) $\dfrac{x+1}{x-2}$ 은 $x=2$ 에서만 끊기고, 다른 곳은 모두 이어져 있어요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>다항함수</b>: $x^2+3x-5$ 처럼 $x$ 를 곱하고 더하기만 한 식이에요.</li>
      <li><b>유리함수</b>: 분수 꼴의 식이에요. 아랫부분에 $x$ 가 들어 있어요.</li>
      <li><b>합성함수</b>: 기계 두 대를 차례로 통과시키는 것이에요.</li>
      <li><b>미정계수</b>: 아직 모르는 숫자(문자)예요. 연속이라는 조건으로 그 값을 알아내요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>다항식은 <b>어디서나</b> 연속이에요.</li>
      <li>분수 꼴은 <b>아랫부분이 $0$ 이 되는 자리만 빼고</b> 연속이에요.</li>
      <li>분수 꼴이 이어지려면 윗부분도 $0$ 이 되어서 <b>약분</b>이 되어야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"아랫부분이 $0$ 인 자리"는 끊기는 자리일 뿐, 거기서 값을 구할 수는 없어요. 그 자리를 빼고 연속이라고 말해야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{1}{x-5}$ 은 어느 자리에서 끊길까요?</summary><div class="easy-a">아랫부분 $x-5=0$ 일 때, 즉 $x=5$ 에서 끊겨요. <b>답: $x=5$</b></div></details>
    <details class="easy-q"><summary>② $\dfrac{x^2-4}{x-2}$ 을 약분하면 무엇이 될까요?</summary><div class="easy-a">윗부분 $x^2-4=(x-2)(x+2)$ 이므로 약분하면 $x+2$ 가 돼요. 그래서 $x=2$ 자리에 점을 $4$ 로 채워 주면 이어져요. <b>답: $x+2$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>끊기지 않은 길로 땅 아래에서 땅 위로 올라가려면, 반드시 땅(높이 $0$)을 한 번은 지나가요.</b></p>

  <div class="easy-box"><strong>🏔️ 이렇게 생각해 봐요</strong>
    <p>지하 주차장(높이 $-1$)에서 계단 없이 이어진 길을 따라 옥상(높이 $3$)까지 올라간다고 해 봐요. 길이 끊기지 않았다면 <b>1층 땅바닥(높이 $0$)</b>을 꼭 한 번은 밟고 지나가겠죠?</p>
    <p>이것이 사잇값 정리예요. "끊기지 않으면, 중간의 높이는 꼭 한 번 지나간다."</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>방정식 $x^3-3x+1=0$ 의 답이 $0$ 과 $1$ 사이에 있는지 알아봐요.</p>
    <ol>
      <li>$x=0$ 을 넣어요: $0-0+1=1$ (땅 위, 양수)</li>
      <li>$x=1$ 을 넣어요: $1-3+1=-1$ (땅 아래, 음수)</li>
      <li>$1$ 에서 $-1$ 로 끊기지 않고 내려오려면 중간에 $0$ 을 지나요!</li>
      <li>그러므로 $0$ 과 $1$ 사이에 답이 숨어 있어요.</li>
    </ol>
    <p>예) $f(1)=-1,\ f(2)=3$ 이면 $1$ 과 $2$ 사이에도 답이 있어요. (음수에서 양수로 바뀌었으니까요)</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>사잇값 정리</b>: 끊기지 않은 그래프는 두 높이 사이의 모든 높이를 지나간다는 약속</li>
      <li><b>실근</b>: 방정식의 답이 되는 진짜 숫자(실수)예요.</li>
      <li><b>최댓값</b>: 가장 높이 올라간 높이, <b>최솟값</b>: 가장 낮게 내려간 높이</li>
      <li><b>닫힌구간</b>: 양 끝까지 포함하는 범위. 끝이 막혀 있어요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>두 끝에서 값의 부호가 <b>서로 반대</b>이면, 그 사이에 답이 적어도 하나 있어요.</li>
      <li>꼭 <b>끊기지 않았을 때</b>만 쓸 수 있어요.</li>
      <li>끝까지 막힌 범위에서 끊기지 않으면 <b>가장 높은 곳과 가장 낮은 곳</b>이 꼭 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>두 끝의 부호가 같다고 해서 답이 없는 것은 아니에요. 땅 아래로 내려갔다가 다시 올라올 수도 있어요. 다만 이때는 이 방법으로 답이 있다고 확신할 수 없다는 뜻이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x-2$ 라고 할 때, $x=1$ 과 $x=3$ 의 값을 보고 답이 있는 범위를 말해 보세요.</summary><div class="easy-a">$f(1)=1-2=-1$ (음수), $f(3)=3-2=1$ (양수). 부호가 달라서 $1$ 과 $3$ 사이에 답이 있어요. 실제로 $x=2$ 예요. <b>답: $1$ 과 $3$ 사이</b></div></details>
    <details class="easy-q"><summary>② 높이가 $-5$ 에서 $4$ 까지 끊기지 않고 이어져 있어요. 높이 $0$ 을 지날까요?</summary><div class="easy-a">네! $-5$ 와 $4$ 사이에 $0$ 이 들어 있으니 끊기지 않았다면 꼭 지나가요. <b>답: 지나요</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['deriv'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>미분계수는 "바로 이 순간, 이 자리에서 길이 얼마나 가파른가"를 나타내는 숫자예요.</b></p>

  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>언덕길을 올라간다고 해 봐요. 언덕 아래에서 꼭대기까지 "전체적으로" 얼마나 가파른지는 (올라간 높이) ÷ (걸어간 거리) 로 구해요. 이것이 <b>평균변화율</b>이에요.</p>
    <p>그런데 길의 한 곳, 딱 한 발짝 안에서는 얼마나 가파를까요? 한 발짝을 점점 더 짧게 줄여 가며 가파름을 재면 어떤 숫자에 가까워져요. 그 숫자가 <b>미분계수</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$f(x)=x^2$ 이라는 길에서 $x=1$ 일 때 가파름(기울기)을 재 봐요.</p>
    <ol>
      <li>$x=1$ 에서 $x=2$ 까지: 높이는 $1$ 에서 $4$ 로 $3$ 올랐고, 걸은 거리는 $1$ 이에요. 가파름은 $3\div1=3$</li>
      <li>$x=1$ 에서 $x=1.5$ 까지: 높이는 $1$ 에서 $2.25$ 로 $1.25$ 올랐고, 걸은 거리는 $0.5$ 예요. 가파름은 $1.25\div0.5=2.5$</li>
      <li>$x=1$ 에서 $x=1.1$ 까지: 높이는 $1$ 에서 $1.21$ 로 $0.21$ 올랐고, 걸은 거리는 $0.1$ 이에요. 가파름은 $0.21\div0.1=2.1$</li>
    </ol>
    <p>거리를 줄일수록 $3,\ 2.5,\ 2.1,\ \ldots$ 로 $2$ 에 가까워져요. 그래서 $x=1$ 에서의 미분계수는 $2$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>평균변화율</b>: 두 곳 사이를 이은 직선의 가파름 = (올라간 높이) ÷ (걸어간 거리)</li>
      <li><b>미분계수</b>: 한 곳에서의 가파름(순간 기울기). 기호는 $f'(a)$</li>
      <li><b>극한</b>: 한없이 가까워지는 값</li>
      <li><b>접선</b>: 곡선에 딱 한 점에서 살짝 닿는 직선</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>평균변화율은 두 점을 이은 직선의 기울기예요.</li>
      <li>미분계수는 두 점을 한없이 가깝게 했을 때의 기울기, 곧 접선의 기울기예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>평균변화율은 "구간"(여러 걸음)의 가파름이고, 미분계수는 "한 곳"(한 발짝)의 가파름이에요. 두 숫자는 보통 서로 달라요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x^2$ 에서 $x=1$ 부터 $x=3$ 까지의 평균변화율은?</summary><div class="easy-a">$f(1)=1,\ f(3)=9$ 이므로 올라간 높이 $8$, 걸은 거리 $2$. $8\div2=4$. <b>답 4</b></div></details>
    <details class="easy-q"><summary>② 평균변화율 $5+h$ 에서 $h$ 가 한없이 $0$ 에 가까워지면 미분계수는?</summary><div class="easy-a">$h$ 가 $0$ 에 가까워지면 $5+h$ 는 $5$ 에 가까워져요. <b>답 5</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>길이 매끈하면 미분할 수 있고, 뾰족하게 꺾인 곳에서는 미분할 수 없어요.</b></p>

  <div class="easy-box"><strong>✏️ 이렇게 생각해 봐요</strong>
    <p>미끄럼틀의 부드러운 곡선 위에서는 어느 곳에 서도 "이쪽으로 기울어 있어요"라고 한 가지로 말할 수 있어요.</p>
    <p>그런데 지붕 꼭대기처럼 뾰족하게 꺾인 곳은 왼쪽에서 보면 오르막, 오른쪽에서 보면 내리막이라서 "기울기가 얼마예요?"라고 한 가지로 말할 수 없어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$y=|x|$ (절댓값 그래프, 알파벳 V 모양)의 $x=0$ 에서 알아봐요.</p>
    <ol>
      <li>오른쪽($x$ 가 $0$ 보다 클 때)은 $y=x$ 라서 기울기가 $1$ 이에요.</li>
      <li>왼쪽($x$ 가 $0$ 보다 작을 때)은 $y=-x$ 라서 기울기가 $-1$ 이에요.</li>
      <li>왼쪽은 $-1$, 오른쪽은 $1$ 로 달라요. 그러니 이 점의 기울기는 하나로 정해지지 않아요. 미분할 수 없어요.</li>
    </ol>
    <p>그래도 이 그래프는 끊기지 않고 이어져 있어요. 그래서 "연속이지만 미분은 안 되는" 예예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>미분가능</b>: 그 곳에서 기울기가 한 가지로 정해진다는 뜻</li>
      <li><b>좌미분계수, 우미분계수</b>: 왼쪽에서 본 기울기, 오른쪽에서 본 기울기</li>
      <li><b>연속</b>: 끊기지 않고 이어져 있다는 뜻</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>미분할 수 있으면 반드시 연속이에요.</li>
      <li>연속이라고 해서 꼭 미분할 수 있는 건 아니에요. (뾰족한 곳이 있을 수 있어요)</li>
      <li>미분할 수 있으려면 왼쪽 기울기와 오른쪽 기울기가 같아야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"연속이면 미분가능"이라고 하면 틀려요. 방향은 "미분가능이면 연속" 한 가지뿐이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 왼쪽 기울기가 $2$, 오른쪽 기울기가 $2$ 이면 미분할 수 있을까요?</summary><div class="easy-a">두 기울기가 같으므로 (그리고 끊기지 않았다면) 미분할 수 있어요. <b>답 가능</b></div></details>
    <details class="easy-q"><summary>② 왼쪽 기울기가 $0$, 오른쪽 기울기가 $3$ 이면 미분할 수 있을까요?</summary><div class="easy-a">기울기가 달라서 뾰족하게 꺾인 점이에요. <b>답 불가능</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>미분은 규칙대로 "지수를 앞으로 내리고, 지수를 하나 줄이기"만 하면 돼요.</b></p>

  <div class="easy-box"><strong>🧮 이렇게 생각해 봐요</strong>
    <p>"도함수"는 모든 자리의 기울기를 한꺼번에 알려 주는 식이에요. 자리마다 계산하는 대신, 식 하나만 만들어 두고 숫자를 넣으면 그 자리의 기울기가 나와요.</p>
    <p>다행히 매번 어렵게 계산하지 않아도 돼요. 규칙이 정해져 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$x^3$ 을 미분해 봐요.</p>
    <ol>
      <li>오른쪽 위의 작은 숫자(지수) $3$ 을 앞으로 내려요 → $3x^3$</li>
      <li>지수를 $1$ 줄여요 → $3x^2$</li>
    </ol>
    <p>그래서 $x^3$ 의 도함수는 $3x^2$ 예요. 같은 방법으로 $x^2$ 은 $2x$, $x$ 는 $1$ 이에요.</p>
    <p>예) $x^3-3x^2+2x-5$ 를 한 항씩 미분해요. $x^3\to3x^2$, $-3x^2\to-6x$, $2x\to2$, 숫자 $-5\to0$. 합치면 $3x^2-6x+2$ 예요.</p>
    <p>그리고 $x=2$ 에서의 기울기는 $x=2$ 를 넣으면 돼요: $3\times4-6\times2+2=2$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>도함수</b>: 모든 자리의 기울기를 알려 주는 식</li>
      <li><b>미분한다</b>: 도함수를 구하는 일</li>
      <li><b>지수</b>: $x^3$ 에서 오른쪽 위에 있는 작은 숫자</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$x^n$ 을 미분하면 $nx^{n-1}$ 이에요.</li>
      <li>숫자만 있는 항은 미분하면 $0$ 이 돼요.</li>
      <li>덧셈과 뺄셈은 항마다 따로 미분해요.</li>
      <li>곱셈은 $(fg)'=f'g+fg'$ 로 "한쪽만 미분한 것"을 더해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>곱의 미분은 "각각 미분해서 곱하기"가 아니에요. 앞을 미분한 것 × 뒤 + 앞 × 뒤를 미분한 것이에요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^4$ 을 미분하면?</summary><div class="easy-a">$4$ 를 앞으로 내리고 지수를 $1$ 줄이면 $4x^3$. <b>답 $4x^3$</b></div></details>
    <details class="easy-q"><summary>② $5x^2+3x-7$ 을 미분하면?</summary><div class="easy-a">$5x^2\to10x$, $3x\to3$, $-7\to0$. <b>답 $10x+3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>접선은 곡선에 살짝 닿는 직선이고, 그 기울기가 바로 미분한 값이에요.</b></p>

  <div class="easy-box"><strong>🛹 이렇게 생각해 봐요</strong>
    <p>둥근 공 위에 자를 살짝 대 보세요. 공에 한 점에서만 닿는 곧은 자가 "접선"이에요. 이 자가 얼마나 기울어졌는지가 그 자리의 미분값이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>곡선 $y=x^2$ 의 $x=3$ 인 점에서 접선을 구해 봐요.</p>
    <ol>
      <li>그 점의 높이를 구해요: $y=3^2=9$. 점은 $(3,\ 9)$ 예요.</li>
      <li>미분해서 기울기를 구해요: $x^2\to2x$, $x=3$ 이면 $6$.</li>
      <li>"점과 기울기"로 직선을 써요: $y-9=6(x-3)$</li>
      <li>정리하면 $y=6x-9$ 예요.</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>접선</b>: 곡선에 한 점에서 닿는 직선</li>
      <li><b>접점</b>: 닿는 그 점</li>
      <li><b>법선</b>: 접점에서 접선과 직각(ㄱ자)으로 만나는 직선</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>접선의 방정식은 $y-(\text{점의 높이})=(\text{미분한 값})\times(x-\text{점의 }x)$ 예요.</li>
      <li>접선의 기울기는 미분해서 $x$ 값을 넣어 구해요.</li>
      <li>곡선 밖의 점에서 그은 접선은 접점을 $t$ 로 놓고 시작해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>기울기는 "점의 높이"가 아니라 "미분한 값"이에요. 둘을 바꿔 쓰지 않도록 조심해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=x^2$ 의 $x=1$ 인 점에서 접선의 기울기는?</summary><div class="easy-a">$x^2\to2x$, $x=1$ 이면 $2$. <b>답 2</b></div></details>
    <details class="easy-q"><summary>② $y=x^2$ 의 $x=1$ 인 점에서 접선의 방정식은?</summary><div class="easy-a">점은 $(1,\ 1)$, 기울기는 $2$ 이므로 $y-1=2(x-1)$, 즉 $y=2x-1$. <b>답 $y=2x-1$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['derivapp'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>기울기가 위쪽이면 올라가는 길, 아래쪽이면 내려가는 길이에요. 올라가다 내려가는 꼭대기가 극대, 내려가다 올라가는 골짜기가 극소예요.</b></p>
  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>등산을 떠올려 보세요. 오르막길에서는 발이 위로 가고, 내리막길에서는 아래로 가요. 산꼭대기에서는 오르막이 끝나고 내리막이 시작되죠. 그 순간 길은 평평해요.</p>
    <p>수학에서 "길이 얼마나 가파른가"가 <b>기울기</b>이고, 이것을 알려 주는 식이 $f'(x)$ 예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$f'(x)$ 를 구해요. (기울기 식)</li>
      <li>$f'(x)=0$ 인 곳을 찾아요. (평평한 곳, 꼭대기나 골짜기 후보)</li>
      <li>그 곳의 왼쪽과 오른쪽에서 기울기가 $+$ 인지 $-$ 인지 살펴봐요.</li>
      <li>$+$ 에서 $-$ 로 바뀌면 꼭대기(극대), $-$ 에서 $+$ 로 바뀌면 골짜기(극소)!</li>
    </ol>
    <p>예) $f(x)=x^2-4x$ 이면 $f'(x)=2x-4$ 이고, $2x-4=0$ 에서 $x=2$ 예요. $x=2$ 보다 왼쪽에서는 $2x-4$ 가 $-$, 오른쪽에서는 $+$ 이니까 골짜기(극소)예요. 그때 값은 $f(2)=4-8=-4$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>증가</b>: 오른쪽으로 갈수록 올라가는 것</li>
      <li><b>감소</b>: 오른쪽으로 갈수록 내려가는 것</li>
      <li><b>극대, 극댓값</b>: 주변에서 가장 높은 꼭대기와 그 높이</li>
      <li><b>극소, 극솟값</b>: 주변에서 가장 낮은 골짜기와 그 높이</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>기울기 $f'(x)$ 가 $+$ 이면 증가, $-$ 이면 감소</li>
      <li>꼭대기와 골짜기 후보는 $f'(x)=0$ 인 곳</li>
      <li>기울기의 부호가 바뀌어야 진짜 극값</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>평평한 곳($f'(x)=0$)이라고 모두 꼭대기나 골짜기는 아니에요. 계단처럼 평평했다가 계속 올라가는 곳도 있어요. 기울기의 부호가 바뀌는지 꼭 확인하세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x^2-6x$ 의 기울기 식 $f'(x)$ 와 평평한 곳의 $x$ 값은?</summary><div class="easy-a">$f'(x)=2x-6$ 이고 $2x-6=0$ 에서 $x=3$ <b>답: $x=3$</b></div></details>
    <details class="easy-q"><summary>② ①의 $f(x)$ 는 $x=3$ 에서 꼭대기일까요, 골짜기일까요?</summary><div class="easy-a">$x$ 가 $3$ 보다 작으면 $2x-6\lt0$, 크면 $2x-6\gt0$ 이므로 $-$ 에서 $+$ 로 바뀌어요. <b>답: 골짜기(극소), 값은 $f(3)=9-18=-9$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>꼭대기와 골짜기의 높이만 알면, 그 사이를 매끄럽게 이어서 그래프 모양을 그릴 수 있어요.</b></p>
  <div class="easy-box"><strong>🎢 이렇게 생각해 봐요</strong>
    <p>롤러코스터를 설계한다고 생각해 보세요. 가장 높은 곳과 가장 낮은 곳을 먼저 정하고, 그 사이를 선으로 이으면 롤러코스터 모양이 나와요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>꼭대기와 골짜기가 있는 곳을 찾아요. ($f'(x)=0$)</li>
      <li>그 곳의 높이를 구해요. (함숫값)</li>
      <li>점을 찍고, 올라가는 구간은 오른쪽 위로, 내려가는 구간은 오른쪽 아래로 이어요.</li>
    </ol>
    <p>예) $f(x)=-x^2+4x$ 이면 $f'(x)=-2x+4$ 이고 $x=2$ 에서 평평해요. 왼쪽은 올라가고 오른쪽은 내려가므로 꼭대기이고, 높이는 $f(2)=-4+8=4$ 예요. 꼭대기 $(2,\ 4)$ 인 산 모양이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>개형</b>: 대략적인 큰 모양</li>
      <li><b>증감표</b>: "올라가나, 내려가나"를 표로 정리한 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼭대기·골짜기의 위치와 높이를 먼저 찍는다</li>
      <li>그 사이는 올라가거나 내려가는 곡선으로 잇는다</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>점을 찍고 나서 그래프의 양쪽 끝이 어디로 가는지도 확인해야 해요. 점 몇 개로만 그림을 끝내면 안 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x^2-2x$ 의 가장 낮은 점의 좌표는?</summary><div class="easy-a">$f'(x)=2x-2=0$ 에서 $x=1$, $f(1)=1-2=-1$ <b>답: $(1,\ -1)$</b></div></details>
    <details class="easy-q"><summary>② $f(x)=-x^2+4x$ 의 가장 높은 점의 좌표는?</summary><div class="easy-a">$f'(x)=-2x+4=0$ 에서 $x=2$, $f(2)=-4+8=4$ <b>답: $(2,\ 4)$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>정해진 길(구간)에서 가장 높은 곳과 가장 낮은 곳은, 꼭대기·골짜기와 길의 양 끝을 전부 비교하면 찾을 수 있어요.</b></p>
  <div class="easy-box"><strong>🏃 이렇게 생각해 봐요</strong>
    <p>운동장 트랙의 한 구간만 달린다고 해 봐요. 그 구간에서 가장 높은 곳은 언덕 꼭대기일 수도 있고, 아니면 출발점이나 도착점일 수도 있어요. 그래서 모두 후보로 놓고 비교해요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>구간의 왼쪽 끝과 오른쪽 끝의 높이를 구해요.</li>
      <li>구간 안에서 평평한 곳($f'(x)=0$)의 높이도 구해요.</li>
      <li>모두 나열해서 가장 큰 값, 가장 작은 값을 골라요.</li>
    </ol>
    <p>예) $f(x)=x^2-2x$ 를 $0\le x\le3$ 에서 보면 왼쪽 끝 $f(0)=0$, 오른쪽 끝 $f(3)=9-6=3$, 평평한 곳 $x=1$ 에서 $f(1)=-1$. 그러니 가장 큰 값은 $3$, 가장 작은 값은 $-1$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>최댓값</b>: 가장 큰 값</li>
      <li><b>최솟값</b>: 가장 작은 값</li>
      <li><b>구간</b>: 정해 놓은 $x$ 의 범위</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>후보는 "구간의 양 끝"과 "구간 안의 평평한 곳"</li>
      <li>후보를 다 구한 뒤 비교</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>구간 밖에 있는 평평한 곳은 후보가 아니에요. $x$ 의 범위를 꼭 확인하세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $f(x)=x^2-2x$ 를 $0\le x\le3$ 에서 볼 때 최댓값과 최솟값은?</summary><div class="easy-a">후보: $f(0)=0$, $f(1)=-1$, $f(3)=3$ <b>답: 최댓값 $3$, 최솟값 $-1$</b></div></details>
    <details class="easy-q"><summary>② $f(x)=-x^2+4x$ 를 $0\le x\le3$ 에서 볼 때 최댓값과 최솟값은?</summary><div class="easy-a">$f'(x)=-2x+4=0$ 에서 $x=2$. 후보: $f(0)=0$, $f(2)=4$, $f(3)=-9+12=3$ <b>답: 최댓값 $4$, 최솟값 $0$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>그래프 위에 가로선을 그어 보고, 몇 번 만나는지 세면 방정식의 해가 몇 개인지 알 수 있어요.</b></p>
  <div class="easy-box"><strong>🎣 이렇게 생각해 봐요</strong>
    <p>낚싯줄(가로선)을 물결 모양 그래프 위로 던진다고 해 봐요. 줄이 그래프에 걸리는 곳이 해예요. 줄을 높이거나 낮추면 걸리는 곳의 개수가 달라져요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>방정식을 "그래프의 식 $=$ 숫자" 꼴로 바꿔요.</li>
      <li>그래프의 꼭대기와 골짜기 높이를 구해요.</li>
      <li>숫자(가로선의 높이)가 그 사이에 있을 때 몇 번 만나는지 세요.</li>
    </ol>
    <p>예) $x^2=k$ 의 해는 $y=x^2$ 그래프와 가로선 $y=k$ 의 만남이에요. $k=4$ 이면 두 곳($x=\pm2$)에서 만나요. $k=0$ 이면 꼭짓점에서 한 번만, $k=-1$ 이면 그래프가 그 높이까지 내려오지 않아서 만나지 않아요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>교점</b>: 두 선이 만나는 점</li>
      <li><b>실근</b>: 방정식의 해 중에서 보통의 수인 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>방정식의 해의 개수 = 그래프와 가로선이 만나는 점의 개수</li>
      <li>꼭대기·골짜기 높이를 알면 개수를 셀 수 있다</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>가로선이 꼭대기나 골짜기에 딱 닿기만 하면 해는 하나로 세요. 만나지 않으면 해가 없어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $x^2=9$ 는 그래프 $y=x^2$ 와 $y=9$ 가 몇 번 만나나요?</summary><div class="easy-a">$x=3,\ -3$ 이므로 두 번 <b>답: 2개</b></div></details>
    <details class="easy-q"><summary>② $x^2=-1$ 은 보통의 수 해가 있나요?</summary><div class="easy-a">$x^2$ 은 $0$ 이상이라 $-1$ 높이까지 내려오지 않아요. <b>답: 없다(0개)</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>자동차가 간 길이를 "위치", 얼마나 빨리 가는지를 "속도", 속도가 얼마나 빨리 바뀌는지를 "가속도"라고 불러요.</b></p>
  <div class="easy-box"><strong>🚗 이렇게 생각해 봐요</strong>
    <p>자동차 계기판의 속도계는 "지금 얼마나 빨리 달리고 있는가"를 알려 줘요. 가속 페달을 밟으면 속도가 점점 늘어나는데, 이 "속도가 늘어나는 정도"가 가속도예요.</p>
    <p>위치가 바뀌는 빠르기가 속도, 속도가 바뀌는 빠르기가 가속도예요. 이 "바뀌는 빠르기"를 구하는 도구가 바로 미분이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>위치의 식 $x(t)$ 를 한 번 미분하면 속도 $v(t)$</li>
      <li>속도를 한 번 더 미분하면 가속도 $a(t)$</li>
    </ol>
    <p>예) 위치가 $x(t)=t^2+2t$ 라면 속도는 $v(t)=2t+2$, 가속도는 $a(t)=2$ 예요. $t=3$ 일 때 속도는 $2\times3+2=8$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>위치</b>: 지금 어디에 있는지</li>
      <li><b>속도</b>: 위치가 바뀌는 빠르기(방향 포함)</li>
      <li><b>가속도</b>: 속도가 바뀌는 빠르기</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>위치 $\to$ 미분 $\to$ 속도 $\to$ 미분 $\to$ 가속도</li>
      <li>속도가 $0$ 이고 부호가 바뀌면 방향이 바뀐다</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"움직인 거리"와 "위치가 바뀐 양"은 달라요. 갔다가 되돌아오면 거리는 더해지지만 위치는 제자리일 수 있어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 위치가 $x(t)=3t^2$ 일 때 $t=2$ 에서 속도는?</summary><div class="easy-a">$v(t)=6t$ 이므로 $v(2)=12$ <b>답: $12$</b></div></details>
    <details class="easy-q"><summary>② 위치가 $x(t)=t^2$ 일 때 가속도는?</summary><div class="easy-a">$v(t)=2t$, $a(t)=2$ <b>답: $2$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['expfn'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 수를 계속 곱하면 값이 폭발적으로 커지거나(곱하는 수가 1 보다 클 때), 점점 작아져요(1 보다 작을 때).</b></p>
  <div class="easy-box"><strong>🦠 이렇게 생각해 봐요</strong>
    <p>세균이 한 시간마다 2 배로 늘어난다고 해 봐요. 처음에 1 마리였다면 1 시간 뒤 2 마리, 2 시간 뒤 4 마리, 3 시간 뒤 8 마리예요. 이걸 식으로 쓴 게 $y=2^{x}$ 예요. 반대로 한 시간마다 반으로 줄어드는 아이스크림이라면 $y=\left(\dfrac12\right)^{x}$ 예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=2^{x}$ 에서 $x=0$ 이면 아무것도 곱하지 않은 거라 값은 항상 $1$ 이에요.</li>
      <li>$x=1$ 이면 $2^{1}=2$, $x=2$ 이면 $2\times 2=4$, $x=3$ 이면 $8$.</li>
      <li>$x$ 가 $-1$ 이면 $\dfrac12$, $-2$ 이면 $\dfrac14$. 왼쪽으로 갈수록 0 에 가까워지지만 0 은 안 돼요.</li>
      <li>그래서 그래프는 항상 점 $(0,\ 1)$ 을 지나고, $x$ 축 바로 위를 따라 달리다가 오른쪽에서 위로 솟아올라요.</li>
    </ol>
    <p>예) $y=\left(\dfrac12\right)^{x}$ 은 $x=1$ 일 때 $\dfrac12$, $x=2$ 일 때 $\dfrac14$ 로 점점 작아져요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>밑</b>: 계속 곱하는 그 수($2^{x}$ 에서 2).</li>
      <li><b>지수</b>: 몇 번 곱하는지 알려 주는 오른쪽 위 작은 수($x$).</li>
      <li><b>점근선</b>: 그래프가 가까이 다가가지만 끝내 닿지 않는 선. 지수함수는 $x$ 축이 점근선이에요.</li>
      <li><b>치역</b>: 함수가 만들어 낼 수 있는 값들의 모임. 여기서는 0 보다 큰 수 전부예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>그래프는 항상 $(0,\ 1)$ 을 지나요.</li>
      <li>밑이 1 보다 크면 오르막, 1 보다 작으면 내리막이에요.</li>
      <li>값은 언제나 0 보다 커요(음수도 0 도 안 돼요).</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>밑이 $\dfrac12$ 처럼 1 보다 작으면 지수가 클수록 값이 <b>더 작아져요</b>. $\left(\dfrac12\right)^{3}=\dfrac18$ 은 $\left(\dfrac12\right)^{2}=\dfrac14$ 보다 작죠. 그래서 크기를 비교할 때 순서가 뒤집혀요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2^{3}$ 과 $2^{5}$ 중 어느 것이 더 클까요?</summary><div class="easy-a">$2^{3}=8$, $2^{5}=32$ 이에요. 밑이 2 로 1 보다 크니까 지수가 큰 쪽이 커요. <b>답: $2^{5}$</b></div></details>
    <details class="easy-q"><summary>② $\left(\dfrac12\right)^{2}$ 과 $\left(\dfrac12\right)^{4}$ 중 어느 것이 더 클까요?</summary><div class="easy-a">$\left(\dfrac12\right)^{2}=\dfrac14$, $\left(\dfrac12\right)^{4}=\dfrac1{16}$ 이에요. 밑이 1 보다 작으니까 지수가 작은 쪽이 더 커요. <b>답: $\left(\dfrac12\right)^{2}$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>로그는 "몇 번 곱해야 이 수가 될까?"를 묻는 거예요.</b></p>
  <div class="easy-box"><strong>🔑 이렇게 생각해 봐요</strong>
    <p>2 를 몇 번 곱하면 8 이 될까요? $2\times 2\times 2=8$ 이니까 3 번이에요. 이걸 $\log_2 8=3$ 이라고 써요. 로그는 지수함수의 "거꾸로 가기 버튼"이에요. 지수함수가 "몇 번 곱하는지 → 결과"를 알려 준다면, 로그함수는 "결과 → 몇 번 곱했는지"를 알려 줘요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\log_2 1$: 2 를 몇 번 곱해야 1 일까요? 한 번도 안 곱하면 1 이니까 $0$.</li>
      <li>$\log_2 2=1$ (한 번 곱하면 2), $\log_2 4=2$, $\log_2 8=3$.</li>
      <li>그래프는 항상 점 $(1,\ 0)$ 을 지나요. 1 은 "곱하기 0 번"의 결과니까요.</li>
      <li>0 이나 음수는 아무리 2 를 곱해도 안 나오니까, $x$ 는 반드시 0 보다 커야 해요.</li>
    </ol>
    <p>예) $\log_3 9=2$ 예요. 3 을 2 번 곱하면 9 니까요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>로그</b>: "밑을 몇 번 곱하면 이 수가 되는지" 알려 주는 수. $\log_2 8$ 은 "로그 2 의 8"이라 읽어요.</li>
      <li><b>진수</b>: 로그 안에 들어 있는 수($\log_2 8$ 에서 8). 반드시 0 보다 커야 해요.</li>
      <li><b>역함수</b>: 원래 함수가 한 일을 거꾸로 되돌리는 함수.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>그래프는 항상 $(1,\ 0)$ 을 지나요.</li>
      <li>밑이 1 보다 크면 천천히 오르는 오르막, 1 보다 작으면 내리막이에요.</li>
      <li>$y$ 축($x=0$)이 점근선이고, $x$ 는 0 보다 커야 해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\log_2(x-3)$ 이라면 괄호 안이 0 보다 커야 하니까 $x\gt 3$ 이어야 해요. 그래프도 오른쪽으로 3 칸 옮겨져 있고, 벽(점근선)이 $x=3$ 에 서 있어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\log_2 16$ 은 얼마일까요?</summary><div class="easy-a">2 를 몇 번 곱하면 16 이 될까요? $2\times 2\times 2\times 2=16$ 이니까 4 번이에요. <b>답: 4</b></div></details>
    <details class="easy-q"><summary>② $\log_3(x-1)$ 에서 $x$ 는 어떤 수여야 할까요?</summary><div class="easy-a">괄호 안이 0 보다 커야 하니까 $x-1\gt 0$, 즉 $x\gt 1$ 이에요. <b>답: $x\gt 1$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>밑을 같게 만들면 "위에 올라간 수끼리" 같다고 쓸 수 있어요. 그다음은 보통 방정식이에요.</b></p>
  <div class="easy-box"><strong>⚖️ 이렇게 생각해 봐요</strong>
    <p>$2^{x+1}=2^{5}$ 는 "2 를 몇 번 곱하면 같은 결과가 되나"를 묻는 거예요. 같은 수 2 를 곱해서 결과가 같다면 곱한 횟수도 같아야 해요. 그래서 $x+1=5$ 라고 쓸 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$2^{x+1}=32$ 를 풀어 볼게요. 먼저 32 를 2 의 거듭제곱으로 바꿔요: $32=2\times2\times2\times2\times2=2^{5}$.</li>
      <li>식이 $2^{x+1}=2^{5}$ 가 됐어요. 밑이 같으니 $x+1=5$.</li>
      <li>$x=4$ 예요. 확인: $2^{5}=32$ 맞아요!</li>
    </ol>
    <p>치환 예) $4^{x}-5\cdot 2^{x}+4=0$ 이 어려워 보이면 $2^{x}$ 를 "$t$"라는 이름표로 바꿔요. 그러면 $t\times t-5t+4=0$ 이니까 $(t-1)(t-4)=0$, $t=1$ 또는 $4$. 다시 $2^{x}=1$ 이면 $x=0$, $2^{x}=4$ 이면 $x=2$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>치환</b>: 복잡한 덩어리에 간단한 이름표($t$)를 붙여서 바꿔 쓰는 것.</li>
      <li><b>진수 조건</b>: 로그 안의 수는 0 보다 커야 한다는 규칙.</li>
      <li><b>가짜 해</b>: 계산으로 나왔지만 조건에 안 맞아서 버려야 하는 답.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>밑을 같게 → 지수(또는 진수)끼리 같다고 쓰기.</li>
      <li>$2^{x}$ 같은 덩어리는 $t$ 로 치환. 단, $t$ 는 항상 0 보다 커요.</li>
      <li>로그 방정식은 풀고 나서 진수가 0 보다 큰지 꼭 확인!</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\log_3(x-1)+\log_3(x+1)=1$ 을 풀면 $x=2$ 와 $x=-2$ 가 나와요. 그런데 $x=-2$ 를 넣으면 $x-1=-3$ 이라 로그 안이 음수가 돼요. 그래서 $x=-2$ 는 버리고 $x=2$ 만 답이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3^{x}=81$ 일 때 $x$ 는?</summary><div class="easy-a">$81=3\times3\times3\times3=3^{4}$ 이므로 $3^{x}=3^{4}$, $x=4$ 예요. <b>답: 4</b></div></details>
    <details class="easy-q"><summary>② $t^{2}-3t+2=0$ 이면 $t$ 는? (치환 후의 식이에요)</summary><div class="easy-a">$(t-1)(t-2)=0$ 이니까 $t=1$ 또는 $t=2$ 예요. <b>답: 1 또는 2</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>방정식과 똑같이 풀되, 밑이 1 보다 작으면 부등호 방향이 거꾸로 돼요.</b></p>
  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>오르막길(밑이 1 보다 큼)에서는 오른쪽으로 갈수록 높아져요. 그래서 "더 높다"를 말하면 "더 오른쪽"이에요. 내리막길(밑이 1 보다 작음)에서는 오른쪽으로 갈수록 낮아져서, "더 높다"를 말하면 "더 왼쪽"이에요. 그래서 방향이 뒤집혀요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$2^{x-1}\gt 8$ 을 풀어 봐요. 먼저 $8=2^{3}$ 이라 쓰면 $2^{x-1}\gt 2^{3}$.</li>
      <li>밑 2 는 1 보다 크니까 방향 그대로: $x-1\gt 3$, $x\gt 4$.</li>
      <li>이번엔 $\left(\dfrac13\right)^{x}\ge\dfrac1{27}$. $\dfrac1{27}=\left(\dfrac13\right)^{3}$ 이에요.</li>
      <li>밑 $\dfrac13$ 은 1 보다 작으니까 방향을 뒤집어요: $x\le 3$.</li>
    </ol>
    <p>로그 예) $\log_2(x-1)\lt 3$ 은 먼저 $x-1\gt 0$ (진수 조건). 그리고 $3=\log_2 8$ 이니까 $x-1\lt 8$. 둘을 합치면 $1\lt x\lt 9$.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부등식</b>: 두 수의 크고 작음을 나타내는 식($\lt,\ \gt,\ \le,\ \ge$).</li>
      <li><b>공통부분</b>: 두 조건을 모두 만족하는 범위(겹치는 부분).</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>밑이 1 보다 크다 → 방향 그대로.</li>
      <li>밑이 1 보다 작다 → 방향 뒤집기.</li>
      <li>로그는 진수 조건과 겹치는 범위가 답이에요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>풀기 전에 밑에 동그라미를 치고 "1 보다 큰가, 작은가?"를 꼭 물어보세요. 밑이 $\dfrac12$ 인데 방향을 안 뒤집으면 답이 완전히 틀려요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2^{x}\gt 16$ 일 때 $x$ 의 범위는?</summary><div class="easy-a">$16=2^{4}$ 이므로 $2^{x}\gt 2^{4}$. 밑 2 가 1 보다 크니까 그대로 $x\gt 4$ 예요. <b>답: $x\gt 4$</b></div></details>
    <details class="easy-q"><summary>② $\left(\dfrac12\right)^{x}\gt\dfrac14$ 일 때 $x$ 의 범위는?</summary><div class="easy-a">$\dfrac14=\left(\dfrac12\right)^{2}$ 이므로 $\left(\dfrac12\right)^{x}\gt\left(\dfrac12\right)^{2}$. 밑이 1 보다 작으니까 방향이 뒤집혀서 $x\lt 2$ 예요. <b>답: $x\lt 2$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['intapp'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>그래프와 바닥(x축) 사이에 색칠된 땅의 넓이는, 정적분으로 "작은 막대를 모두 더해서" 구해요.</b></p>

  <div class="easy-box"><strong>🏞️ 이렇게 생각해 봐요</strong>
    <p>산 모양 그래프 밑에 모래를 가득 채웠다고 해 봐요. 그 모래의 단면 넓이를 알고 싶어요.</p>
    <p>모래를 아주 얇은 세로 막대로 잘라 보면, 막대 하나의 넓이는 (높이) × (폭)이에요. 그 막대를 전부 더하면 전체 넓이가 돼요. 이렇게 막대를 끝없이 얇게 잘라 더하는 것이 바로 정적분이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>그래프를 대충 그려요. 바닥(x축) 위에 있나요, 아래에 있나요?</li>
      <li>그래프가 x축과 만나는 점을 찾아요. (식이 0이 되는 x의 값)</li>
      <li>그래프가 <b>위에</b> 있으면 정적분 값이 그대로 넓이예요.</li>
      <li>그래프가 <b>아래에</b> 있으면 정적분 값이 마이너스로 나오니까, 마이너스를 떼서 양수로 만들어요.</li>
      <li>위와 아래가 섞여 있으면 x축과 만나는 점에서 <b>잘라서</b> 따로 계산하고 더해요.</li>
    </ol>
    <p>예) $y=x^{2}-2x$ 는 $x=0$ 과 $x=2$ 에서 x축과 만나고, 그 사이에서는 x축 아래에 있어요. 정적분은 $\displaystyle\int_0^2 (x^{2}-2x)\,dx=\dfrac{8}{3}-4=-\dfrac{4}{3}$ 이에요. 넓이는 마이너스가 될 수 없으니 부호를 떼서 $\dfrac{4}{3}$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정적분</b>: 얇은 막대를 모두 더한 값이에요. 그래프 아래의 "부호 있는 넓이"라고 생각하세요.</li>
      <li><b>x축</b>: 가로로 놓인 바닥 선이에요.</li>
      <li><b>구간</b>: 어디부터 어디까지인지 정한 범위예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>넓이는 항상 0 이상이에요.</li>
      <li>x축 아래의 정적분은 마이너스! 넓이로 쓸 때는 부호를 바꿔요.</li>
      <li>위·아래가 섞이면 x축과 만나는 점에서 잘라 계산해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>위쪽 넓이 $5$ 와 아래쪽 넓이 $5$ 를 그냥 적분하면 $5+(-5)=0$ 이 되어 버려요. 하지만 땅은 분명히 있죠! 그래서 꼭 나눠서 각각 양수로 더해야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=x$ 와 x축, 그리고 $x=0$, $x=4$ 로 둘러싸인 삼각형의 넓이는? (정적분으로)</summary><div class="easy-a">$\displaystyle\int_0^4 x\,dx=\dfrac{4^{2}}{2}-0=8$. 삼각형 공식 $\dfrac12\times4\times4=8$ 과 같아요. <b>답 8</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\int_0^3 (x-3)\,dx=-\dfrac92$ 일 때, 이 그래프와 x축 사이의 넓이는?</summary><div class="easy-a">그래프가 x축 아래에 있어서 마이너스가 나왔으니 부호를 떼요. <b>답 $\dfrac92$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>두 그래프 사이의 넓이는 "위에 있는 그래프 − 아래에 있는 그래프"를 정적분하면 돼요.</b></p>

  <div class="easy-box"><strong>🥪 이렇게 생각해 봐요</strong>
    <p>샌드위치에서 위 빵의 높이가 $5$ 이고 아래 빵의 높이가 $2$ 이면, 사이에 낀 속재료의 두께는 $5-2=3$ 이에요.</p>
    <p>두 그래프 사이도 똑같아요. 자리마다 (위 높이) − (아래 높이)가 속재료의 두께이고, 그 두께를 모두 더하면 넓이가 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 식을 같다고 놓고 풀어서 <b>만나는 점</b>의 $x$ 를 찾아요. 이것이 시작과 끝이에요.</li>
      <li>그 사이에서 어느 그래프가 위인지 숫자 하나를 넣어 확인해요.</li>
      <li>(위 식) − (아래 식)을 정리해요.</li>
      <li>시작부터 끝까지 정적분해요.</li>
    </ol>
    <p>예) $y=2x$ 와 $y=x^{2}$ 를 풀어요. $x^{2}=2x$ 이면 $x=0$ 또는 $x=2$ 예요. 그 사이 $x=1$ 을 넣으면 $2x=2$, $x^{2}=1$ 이라 $y=2x$ 가 위예요.</p>
    <p>$\displaystyle\int_0^2 (2x-x^{2})\,dx=\left[x^{2}-\dfrac{x^{3}}{3}\right]_0^2=4-\dfrac{8}{3}=\dfrac{4}{3}$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>교점</b>: 두 그래프가 만나는 점이에요.</li>
      <li><b>둘러싸인 부분</b>: 두 그래프로 울타리가 쳐진 땅이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>위 − 아래를 적분해요.</li>
      <li>교점의 $x$ 값이 적분 구간이에요.</li>
      <li>교점이 3개 이상이면 구간을 나눠요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>위와 아래를 거꾸로 빼면 마이너스가 나와요. 마이너스가 나오면 순서를 바꿔 뺀 거니까 부호를 바꿔 주세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=x$ 와 $y=x^{2}$ 는 어디서 만나나요?</summary><div class="easy-a">$x=x^{2}$ 이면 $x(x-1)=0$ 이라서 $x=0$ 또는 $x=1$ 에서 만나요. <b>답 0, 1</b></div></details>
    <details class="easy-q"><summary>② 위 ①의 두 그래프 사이 넓이는?</summary><div class="easy-a">$0$ 과 $1$ 사이에서 $x$ 가 위예요. $\displaystyle\int_0^1 (x-x^{2})\,dx=\dfrac12-\dfrac13=\dfrac16$. <b>답 $\dfrac16$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>속도를 모두 더하면 "처음 자리에서 얼마나 옮겨졌나"가 되고, 속력(절댓값)을 모두 더하면 "실제로 걸은 길"이 돼요.</b></p>

  <div class="easy-box"><strong>🚶 이렇게 생각해 봐요</strong>
    <p>동네 길을 걷는다고 해 봐요. 집에서 앞으로 $5$ 걸음 갔다가 뒤로 $3$ 걸음 돌아왔어요.</p>
    <p>집에서 얼마나 떨어졌나요? $5-3=2$ 걸음이에요. 이것이 <b>위치의 변화</b>예요.</p>
    <p>그런데 실제로 걸은 걸음 수는 $5+3=8$ 걸음이에요. 이것이 <b>움직인 거리</b>예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>속도가 $0$ 이 되는 때를 찾아요. 그때 방향이 바뀌어요.</li>
      <li>위치의 변화는 속도를 그냥 정적분해요. 앞으로 간 것은 플러스, 뒤로 간 것은 마이너스라 서로 깎여요.</li>
      <li>움직인 거리는 방향이 바뀐 곳에서 나누어, 마이너스 조각은 양수로 고쳐서 더해요.</li>
    </ol>
    <p>예) 속도가 $v(t)=2t-6$ 이고 $t=0$ 에서 $t=5$ 까지를 봐요. $v=0$ 은 $t=3$ 이에요.</p>
    <p>$t=0$ 부터 $3$ 까지는 뒤로 $9$ 만큼 가요. ($\displaystyle\int_0^3 (2t-6)\,dt=-9$) 그다음 $t=3$ 부터 $5$ 까지는 앞으로 $4$ 만큼 와요. ($\displaystyle\int_3^5 (2t-6)\,dt=4$)</p>
    <p>위치의 변화: $-9+4=-5$, 움직인 거리: $9+4=13$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>속도</b>: 얼마나 빠른지에 방향까지 붙은 값이에요. 앞으로 가면 플러스, 뒤로 가면 마이너스예요.</li>
      <li><b>위치의 변화량</b>: 처음 자리와 지금 자리 사이의 차이예요.</li>
      <li><b>움직인 거리</b>: 실제로 걸은 길이를 모두 더한 것이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>위치의 변화 = 속도를 정적분한 값이에요.</li>
      <li>움직인 거리 = 속도의 절댓값을 정적분한 값이에요.</li>
      <li>방향이 바뀌는 때(속도가 $0$)에서 구간을 나눠요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"얼마나 움직였나요?"와 "처음 자리에서 얼마나 떨어졌나요?"는 달라요. 앞의 것은 걸은 길 전체이고, 뒤의 것은 시작점과 끝점 사이의 차이예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 앞으로 $7$ 걸음, 뒤로 $4$ 걸음 갔어요. 위치의 변화와 움직인 거리는?</summary><div class="easy-a">위치의 변화는 $7-4=3$, 움직인 거리는 $7+4=11$. <b>답 3, 11</b></div></details>
    <details class="easy-q"><summary>② 속도가 $v(t)=4$ 로 일정할 때 $3$ 초 동안 움직인 거리는?</summary><div class="easy-a">$\displaystyle\int_0^3 4\,dt=12$. (속도 × 시간 $=4\times3$ 과 같아요) <b>답 12</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['integral'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>부정적분은 "미분을 거꾸로 되돌리기"이고, 답 끝에 $+C$ 를 꼭 붙여요.</b></p>

  <div class="easy-box"><strong>⏪ 이렇게 생각해 봐요</strong>
    <p>영상을 거꾸로 되감기 하는 것과 같아요. 미분은 "$x^2$ 이 $2x$ 가 되는" 앞으로 가기이고, 적분은 "$2x$ 에서 $x^2$ 으로" 되감기예요.</p>
    <p>그런데 되감다 보면 한 가지 문제가 있어요. $x^2$, $x^2+1$, $x^2+100$ 은 모두 미분하면 똑같이 $2x$ 가 돼요. 그래서 "원래 더해져 있던 숫자가 뭐였는지 모르겠다"는 뜻으로 $C$ 를 붙이는 거예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$x^3$ 을 적분해 볼까요? 미분 때와 거꾸로 하면 돼요.</p>
    <ol>
      <li>지수가 $3$ 이에요. 여기에 $1$ 을 <b>더해서</b> $4$ 로 만들어요. ($x^4$)</li>
      <li>새 지수 $4$ 로 <b>나눠 줘요</b>. ($\dfrac{x^4}{4}$)</li>
      <li>마지막에 $+C$ 를 붙여요.</li>
    </ol>
    <p>예) $\displaystyle\int x^3\,dx=\dfrac{x^4}{4}+C$ → 확인: $\dfrac{x^4}{4}$ 을 미분하면 $x^3$ 이 돼요. 맞았어요!</p>
    <p>예) $\displaystyle\int 6x\,dx$ → $6\times\dfrac{x^2}{2}=3x^2$ → $3x^2+C$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>적분한다</b>: 미분을 거꾸로 해서 원래 함수를 찾는다는 뜻</li>
      <li><b>부정적분</b>: 미분했을 때 주어진 함수가 되는 함수를 모두 모아 부르는 말</li>
      <li><b>적분상수 $C$</b>: 어떤 숫자인지 모르는 상수를 대신 쓴 글자</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>지수에 $1$ 을 더하고, 그 새 지수로 나눠요.</li>
      <li>숫자 하나만 있으면 $x$ 를 붙여요. 예) $\displaystyle\int 5\,dx=5x+C$</li>
      <li>답에는 꼭 $+C$ 를 붙여요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\displaystyle\int x^3\,dx$ 는 $\dfrac{x^4}{4}$ 이에요. $4$ 로 나누는 거예요. $3$ 으로 나누지 않아요. 또 $(x+1)(x-2)$ 처럼 곱해진 모양은 먼저 풀어서 펼친 다음에 적분해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\int 2x\,dx$ 는?</summary><div class="easy-a">$x^1$ 의 지수에 $1$ 을 더해 $x^2$, 새 지수 $2$ 로 나누면 $2\times\dfrac{x^2}{2}=x^2$. 답: <b>$x^2+C$</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\int(3x^2+1)\,dx$ 는?</summary><div class="easy-a">$3x^2$ 은 $3\times\dfrac{x^3}{3}=x^3$, $1$ 은 $x$. 합치면 답: <b>$x^3+x+C$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>정적분은 "끝 값에서 시작 값을 뺀" 숫자 하나예요. 그래프 아래 넓이와 같아요.</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 올라갈 때를 생각해 보세요. 1층에서 시작해서 3층에 도착했다면, 올라간 높이는 (도착한 곳) − (출발한 곳)이에요. 정적분도 똑같아요. 적분한 식에 <b>도착점</b>의 값을 넣고, <b>출발점</b>의 값을 넣어서 뺀답니다.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$\displaystyle\int_1^3(2x+1)\,dx$ 는 "1부터 3까지 적분하기"예요.</p>
    <ol>
      <li>먼저 그냥 적분해요. $2x+1$ 은 $x^2+x$ 가 돼요. ($+C$ 는 안 써요)</li>
      <li>위의 숫자 $3$ 을 넣어요. $3^2+3=12$</li>
      <li>아래 숫자 $1$ 을 넣어요. $1^2+1=2$</li>
      <li>위에서 얻은 값 − 아래에서 얻은 값을 구해요. $12-2=10$</li>
    </ol>
    <p>예) 답은 $10$ 이에요. 숫자 하나가 나오죠? 이게 정적분이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>정적분</b>: 구간이 정해진 적분. 답이 숫자 하나</li>
      <li><b>위끝, 아래끝</b>: 적분 기호 위에 쓴 숫자(도착점)와 아래에 쓴 숫자(출발점)</li>
      <li><b>구간</b>: 어디서부터 어디까지인지 정한 범위</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정적분에서는 $+C$ 를 쓰지 않아요.</li>
      <li>반드시 <b>(위끝) − (아래끝)</b> 순서로 빼요.</li>
      <li>그래프가 $x$ 축 위에 있으면 정적분 값이 곧 넓이예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>순서를 바꿔서 (아래끝) − (위끝) 으로 빼면 답의 부호가 반대로 나와요. 또 음수를 넣을 때는 $(-1)^2=1$ 처럼 꼭 괄호를 쓰세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\int_0^2 x\,dx$ 는?</summary><div class="easy-a">$x$ 를 적분하면 $\dfrac{x^2}{2}$. 위끝 $2$: $\dfrac{4}{2}=2$, 아래끝 $0$: $0$. $2-0=$ <b>$2$</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\int_1^2 2x\,dx$ 는?</summary><div class="easy-a">$2x$ 를 적분하면 $x^2$. 위끝 $2$: $4$, 아래끝 $1$: $1$. $4-1=$ <b>$3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>정적분은 나눠서 더해도 되고, 좌우가 대칭이면 반쪽만 계산해서 2배 하면 돼요.</b></p>

  <div class="easy-box"><strong>🛣️ 이렇게 생각해 봐요</strong>
    <p>집에서 학교까지 가는 길을 "집 → 문구점 → 학교"로 나눠 가도, 한 번에 가도 전체 거리는 똑같아요. 정적분도 구간을 쪼개서 따로 구한 다음 더해도 돼요.</p>
    <p>그리고 시소를 생각해 보세요. 가운데를 기준으로 왼쪽과 오른쪽이 똑같이 생겼으면 한쪽만 알면 전체를 알 수 있어요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>(1) 쪼개서 더하기</p>
    <ol>
      <li>$0$ 부터 $3$ 까지의 값이 $5$ 이고,</li>
      <li>$1$ 부터 $3$ 까지의 값이 $2$ 라면,</li>
      <li>$0$ 부터 $1$ 까지는 $5-2=3$ 이에요.</li>
    </ol>
    <p>(2) 좌우 대칭: $-2$ 부터 $2$ 까지처럼 $0$ 을 가운데로 양쪽 숫자가 같을 때</p>
    <ol>
      <li>$x$, $x^3$ 처럼 <b>홀수</b> 번 곱한 항은 왼쪽 값과 오른쪽 값이 서로 지워져서 $0$ 이에요.</li>
      <li>$x^2$, 그냥 숫자처럼 <b>짝수</b> 번 곱한 항(숫자는 $0$ 번 곱했다고 봐요)만 남아요.</li>
      <li>남은 것은 $0$ 부터 $2$ 까지만 계산해서 $2$ 배 해요.</li>
    </ol>
    <p>예) $\displaystyle\int_{-1}^{1}(x+3)\,dx$ → $x$ 는 지워지고 $3$ 만 남아서 $2\times3\times1=6$</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>홀수 차수</b>: $x$, $x^3$, $x^5$ 처럼 지수가 홀수인 것</li>
      <li><b>짝수 차수</b>: $x^2$, $x^4$ 와 숫자(상수)처럼 지수가 짝수인 것</li>
      <li><b>대칭</b>: 가운데를 기준으로 양쪽이 똑같이 생긴 것</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>쪼개서 구한 값을 더하면 전체 값이 돼요.</li>
      <li>$-a$ 부터 $a$ 까지에서 홀수 차수 항은 $0$ 이에요.</li>
      <li>짝수 차수 항은 $0$ 부터 $a$ 까지 구해서 $2$ 배 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"반쪽만 계산해서 2배"는 $-1$ 부터 $1$ 처럼 <b>양쪽 숫자가 같을 때만</b> 써요. $-1$ 부터 $3$ 처럼 좌우가 다르면 쓸 수 없어요. 그리고 숫자(상수)는 짝수 차수라서 사라지지 않고 남아요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\int_{-1}^{1}x\,dx$ 는?</summary><div class="easy-a">$x$ 는 홀수 차수 항이고 구간이 $-1$ 부터 $1$ 로 대칭이라서 서로 지워져요. 답: <b>$0$</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\int_0^1 x\,dx=\dfrac{1}{2}$, $\displaystyle\int_1^2 x\,dx=\dfrac{3}{2}$ 일 때 $\displaystyle\int_0^2 x\,dx$ 는?</summary><div class="easy-a">쪼갠 값을 더해요. $\dfrac{1}{2}+\dfrac{3}{2}=2$. 답: <b>$2$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"위끝이 $x$ 인 적분"을 미분하면, 적분 안에 있던 식이 그대로 튀어나와요.</b></p>

  <div class="easy-box"><strong>💧 이렇게 생각해 봐요</strong>
    <p>욕조에 물을 받는다고 해 보세요. 수도꼭지에서 1분에 나오는 물의 양이 $f$ 예요. 지금까지 받은 물의 양(적분)이 시간 $x$ 에 따라 늘어나고, 그 늘어나는 속도(미분)는 바로 수도꼭지에서 나오는 양이에요.</p>
    <p>그래서 "모은 양을 다시 변화 속도로 바꾸면(미분) 처음 식이 나온다"고 기억하면 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>$\displaystyle\frac{d}{dx}\int_1^x(t^3-t)\,dt$ 를 구해 볼까요?</p>
    <ol>
      <li>위끝이 $x$ 예요. 이럴 땐 적분을 직접 계산하지 않아도 돼요.</li>
      <li>적분 안의 $t$ 자리에 $x$ 를 넣기만 하면 돼요. ($x^3-x$)</li>
      <li>끝! $x=2$ 일 때의 값은 $8-2=6$ 이에요.</li>
    </ol>
    <p>또 하나, 식에 $\displaystyle\int_0^1 f(t)\,dt$ 처럼 <b>위·아래가 모두 숫자</b>인 정적분이 있으면 그것은 그냥 "어떤 숫자 하나"예요. 그래서 $k$ 라고 이름을 붙여서 풀어요.</p>
    <p>예) $f(x)=x+k$ 로 놓고 $k=\displaystyle\int_0^2(t+k)\,dt=2+2k$ 를 풀면 $k=-2$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>$\dfrac{d}{dx}$</b>: $x$ 에 대해 미분하라는 기호</li>
      <li><b>$t$</b>: 적분 안에서 잠깐 쓰는 이름표. $x$ 와는 다른 글자일 뿐 값을 구할 때 사라져요</li>
      <li><b>상수</b>: 변하지 않는 숫자</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>위끝이 $x$ 인 적분을 미분하면, 안의 식에 $t$ 대신 $x$ 만 넣으면 돼요.</li>
      <li>위·아래가 모두 숫자인 정적분은 상수 $k$ 로 놓아요.</li>
      <li>식이 "적분 = 어떤 식" 꼴이면 양쪽을 미분해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>위·아래가 모두 숫자인 정적분은 미분하면 $0$ 이에요. 숫자를 미분하면 $0$ 이니까요. $x$ 가 위끝에 있을 때만 "식이 튀어나오는" 규칙을 써요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\frac{d}{dx}\int_0^x t^2\,dt$ 는?</summary><div class="easy-a">$t$ 자리에 $x$ 를 넣으면 돼요. 답: <b>$x^2$</b></div></details>
    <details class="easy-q"><summary>② $F(x)=\displaystyle\int_1^x 2t\,dt$ 일 때 $F'(x)$ 는?</summary><div class="easy-a">안의 식 $2t$ 에 $t$ 대신 $x$ 를 넣어요. 확인: 직접 적분하면 $F(x)=x^2-1$ 이고 미분하면 $2x$. 답: <b>$2x$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['limit'] = [
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>극한은 "가까이 가면 어디로 가고 있니?"를 묻는 거예요.</b> 그 자리에 도착했는지는 상관없어요.</p>
  <div class="easy-box"><strong>🚶 이렇게 생각해 봐요</strong>
    <p>친구 집 앞 문에 걸어가고 있다고 해 봐요. 한 걸음, 반 걸음, 반의 반 걸음… 문에 점점 가까워져요. 아직 문에 닿지 않았어도 "문으로 가고 있다"는 건 알 수 있죠? 극한은 바로 이 "가고 있는 목적지"예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x$ 가 $1$ 에 가까워지게 해 봐요: $0.9,\ 0.99,\ 1.01,\ 1.1$</li>
      <li>$x+1$ 의 값을 계산해요: $1.9,\ 1.99,\ 2.01,\ 2.1$</li>
      <li>점점 $2$ 에 가까워지죠? 그래서 $\displaystyle\lim_{x\to1}(x+1)=2$ 라고 써요.</li>
    </ol>
    <p>예) 왼쪽($0.9,\ 0.99$)에서 와도, 오른쪽($1.01,\ 1.1$)에서 와도 같은 곳 $2$ 로 가요. 이럴 때 "극한이 있다"고 해요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>극한(값)</b>: 가까이 갈 때 향하는 목적지 값</li>
      <li><b>좌극한</b>: 왼쪽에서 다가갈 때의 목적지</li>
      <li><b>우극한</b>: 오른쪽에서 다가갈 때의 목적지</li>
      <li><b>발산</b>: 목적지가 없거나, 끝없이 커지거나 작아지는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>극한은 "도착한 값"이 아니라 "가까워지는 값"이에요.</li>
      <li>왼쪽에서 오는 값과 오른쪽에서 오는 값이 <b>같아야</b> 극한이 있어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>그 자리의 값($f(1)$)이 없어도 극한은 있을 수 있어요. 반대로 그 자리의 값이 있어도 극한과 다를 수 있어요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 왼쪽에서 가면 $3$ 으로, 오른쪽에서 가면 $5$ 로 가요. 극한이 있나요?</summary><div class="easy-a">왼쪽과 오른쪽 목적지가 다르니까 <b>극한이 없어요.</b></div></details>
    <details class="easy-q"><summary>② $x$ 가 $2$ 에 가까워질 때 $x+3$ 은 어디로 갈까요?</summary><div class="easy-a">$2$ 근처의 $x$ 에 $3$ 을 더하면 $5$ 근처예요. 그래서 <b>$5$</b> 예요.</div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>목적지끼리 더하고, 빼고, 곱하면 돼요.</b> 나누기는 분모의 목적지가 $0$ 이 아닐 때만요.</p>
  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>철수는 사탕을 $3$ 개 향해 모으고 있고, 영희는 $2$ 개를 향해 모으고 있어요. 두 사람의 사탕을 합친 목적지는 $3+2=5$ 개예요. 목적지끼리 계산해도 되는 거예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$x$ 가 $2$ 에 가까워질 때 $x$ 의 목적지는 $2$ 예요.</li>
      <li>$x^{2}$ 의 목적지는 $2\times2=4$ 예요.</li>
      <li>$x^{2}+x$ 의 목적지는 $4+2=6$ 이에요.</li>
    </ol>
    <p>예) 그래서 $\displaystyle\lim_{x\to2}(x^{2}+x)=6$ 이에요. 그냥 $x=2$ 를 넣은 값과 같죠!</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>다항함수</b>: $x$ 를 몇 번 곱하고 더한 식(예: $x^{2}+3x+1$)</li>
      <li><b>대입</b>: $x$ 자리에 숫자를 넣는 것</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>다항식은 그냥 숫자를 넣으면 극한이에요.</li>
      <li>나눌 때는 아래쪽(분모)의 목적지가 $0$ 이 아니어야 해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\dfrac{4}{0}$ 처럼 $0$ 으로 나누는 모양이 나오면 바로 쓰면 안 돼요. 다음 개념에서 해결 방법을 배워요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\lim_{x\to3}(2x+1)$ 은?</summary><div class="easy-a">$x$ 에 $3$ 을 넣으면 $2\times3+1=7$. <b>$7$</b></div></details>
    <details class="easy-q"><summary>② $f(x)$ 의 목적지가 $4$, $g(x)$ 의 목적지가 $3$ 일 때 $f(x)\times g(x)$ 의 목적지는?</summary><div class="easy-a">$4\times3=12$. <b>$12$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>$\dfrac{0}{0}$ 처럼 알 수 없는 모양이 나오면, 식을 간단히 바꿔서 다시 넣어 봐요.</b></p>
  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>"피자 $0$ 판을 $0$ 명이 나눠요"는 답을 말할 수 없죠. 이럴 땐 "$0$ 이 되는 이유"를 찾아서 지워 주면 돼요. 분수에서 $\dfrac{6}{9}$ 를 $\dfrac{2}{3}$ 로 줄이는 것과 같아요. 같은 수를 위아래에서 지우는 거예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제: $\displaystyle\lim_{x\to2}\frac{x^{2}-4}{x-2}$</li>
      <li>$x=2$ 를 넣어 보면 $\dfrac{0}{0}$ 이라서 안 돼요.</li>
      <li>위쪽을 $x^{2}-4=(x-2)(x+2)$ 로 바꿔요.</li>
      <li>위아래의 $(x-2)$ 를 지우면 $x+2$ 만 남아요.</li>
      <li>이제 $x=2$ 를 넣으면 $2+2=4$ 예요.</li>
    </ol>
    <p>예) 답은 $4$ 예요. $x$ 는 $2$ 에 가까울 뿐 $2$ 가 아니니까 $(x-2)$ 를 지워도 괜찮아요.</p>
  </div>
  <div class="easy-step"><strong>🚀 $x$ 가 아주 커질 때</strong>
    <ol>
      <li>문제: $\displaystyle\lim_{x\to\infty}\frac{3x+1}{x}$</li>
      <li>위아래를 $x$ 로 나누면 $\dfrac{3+\frac{1}{x}}{1}$ 이 돼요.</li>
      <li>$x$ 가 아주 크면 $\dfrac{1}{x}$ 은 거의 $0$ 이에요. (큰 수로 $1$ 을 나누면 아주 작죠!)</li>
      <li>그래서 답은 $3$ 이에요.</li>
    </ol>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부정형</b>: 그대로는 값을 알 수 없는 모양($\dfrac{0}{0}$ 등)</li>
      <li><b>인수분해</b>: 식을 곱하기 모양으로 바꾸는 것</li>
      <li><b>유리화</b>: 루트가 있을 때 짝꿍 식을 곱해서 루트를 없애는 것</li>
      <li><b>$\infty$ (무한대)</b>: 끝없이 커지는 상태. 숫자가 아니에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\dfrac{0}{0}$ 이면 → 인수분해하거나 루트가 있으면 짝꿍 식을 곱해요.</li>
      <li>$x$ 가 아주 커지면 → 가장 큰 차수의 $x$ 로 위아래를 나눠요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\infty-\infty$ 는 $0$ 이 아니에요! 끝없이 큰 수에서 끝없이 큰 수를 빼도 얼마가 남을지는 식에 따라 달라요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\lim_{x\to3}\frac{x^{2}-9}{x-3}$ 은?</summary><div class="easy-a">$x^{2}-9=(x-3)(x+3)$ 이니까 $(x-3)$ 를 지우면 $x+3$. $x=3$ 을 넣으면 <b>$6$</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\lim_{x\to\infty}\frac{5x+2}{x}$ 은?</summary><div class="easy-a">위아래를 $x$ 로 나누면 $5+\dfrac{2}{x}$. $\dfrac{2}{x}$ 가 $0$ 에 가까우니 <b>$5$</b></div></details>
  </div>
</div>`,
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"답이 이 숫자가 되려면 식 안의 비밀 숫자가 뭘까?"를 거꾸로 찾는 퍼즐이에요.</b></p>
  <div class="easy-box"><strong>🧩 이렇게 생각해 봐요</strong>
    <p>"나눗셈의 답이 $3$ 이라는 숫자로 딱 나왔어요. 그런데 아래쪽이 $0$ 으로 가고 있어요." 이러면 위쪽도 $0$ 으로 가야 해요. 위쪽이 $0$ 이 아니면 답이 너무 커져서 숫자로 나올 수 없거든요. 이게 이 단원 퍼즐의 가장 큰 열쇠예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>문제: $\displaystyle\lim_{x\to1}\frac{x^{2}+ax+b}{x-1}=3$ 일 때 $a+b$ 는?</li>
      <li>아래($x-1$)가 $0$ 으로 가니까 위도 $0$ 이어야 해요. $x=1$ 을 넣으면 $1+a+b=0$</li>
      <li>그러면 $b=-1-a$ 예요. 위쪽을 $(x-1)(x+1+a)$ 로 바꿀 수 있어요.</li>
      <li>$(x-1)$ 를 지우면 $x+1+a$ 가 남고, $x=1$ 을 넣으면 $2+a$ 예요.</li>
      <li>$2+a=3$ 이니까 $a=1$, $b=-2$ 예요.</li>
    </ol>
    <p>예) $a+b=1+(-2)=-1$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>미정계수</b>: 아직 모르는 숫자 $a,\ b$ 같은 것</li>
      <li><b>샌드위치 정리</b>: 위 빵과 아래 빵이 같은 곳으로 가면, 가운데 속도 그곳으로 가요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>아래가 $0$ 으로 가는데 답이 숫자이면 → 위도 $0$ 으로 가요.</li>
      <li>위·아래를 인수분해해서 지운 다음 남은 식에 값을 넣어요.</li>
      <li>샌드위치: 양쪽 극한이 <b>같을 때만</b> 써요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"위가 $0$ 으로 간다"는 말은 $x$ 를 넣었을 때 위쪽이 $0$ 이 된다는 뜻이에요. 식 전체가 $0$ 이라는 말이 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\lim_{x\to2}\frac{x^{2}+ax+b}{x-2}=5$ 일 때 $a+b$ 는?</summary><div class="easy-a">위가 $0$ 이어야 해서 $4+2a+b=0$. 위쪽은 $(x-2)(x+2+a)$ 가 되고, 지운 뒤 $x=2$ 를 넣으면 $4+a=5$ 라서 $a=1$, $b=-6$. 그래서 $a+b=$ <b>$-5$</b></div></details>
    <details class="easy-q"><summary>② 모든 $x$ 에서 $2-x^{2}\le f(x)\le2+x^{2}$ 일 때, $x$ 가 $0$ 에 가까워지면 $f(x)$ 는 어디로 갈까요?</summary><div class="easy-a">위·아래 식이 모두 $2$ 로 가요. 샌드위치 가운데도 <b>$2$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['logexp'] = [
    /* 0. 거듭제곱근과 지수의 확장 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"여러 번 곱해서 이 수가 되는 원래 수"가 거듭제곱근이고, 분수 지수는 그걸 짧게 쓴 거예요.</b></p>
  <div class="easy-box"><strong>🧊 이렇게 생각해 봐요</strong>
    <p>한 변이 3인 정육면체 상자의 부피는 $3\times3\times3=27$ 이에요. 거꾸로 "부피가 27인 정육면체의 한 변은?" 하고 물으면 답은 3이죠. 이 3을 <b>27의 세제곱근</b>이라고 불러요. 기호로는 $\sqrt[3]{27}=3$ 이라고 써요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sqrt[3]{8}$ 은 "세 번 곱해서 8이 되는 수"예요.</li>
      <li>$2\times2\times2=8$ 이니까 $\sqrt[3]{8}=2$ 예요.</li>
      <li>$\sqrt[4]{81}$ 은 "네 번 곱해서 81이 되는 수"예요. $3\times3\times3\times3=81$ 이니까 3이에요.</li>
      <li>분수 지수는 "뿌리를 꺼내는 일"이에요. $8^{\frac{1}{3}}$ 은 8의 세제곱근이니까 2예요.</li>
      <li>위의 수 $\frac{2}{3}$ 의 "2"는 제곱하라는 뜻, 아래 "3"은 세제곱근이라는 뜻이에요. $8^{\frac{2}{3}}=(8^{\frac{1}{3}})^{2}=2^{2}=4$ 예요.</li>
    </ol>
    <p>예) $27^{\frac{2}{3}}$ → 27의 세제곱근은 3 → 3을 제곱하면 9. 답은 9예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>거듭제곱근</b>: 같은 수를 여러 번 곱해서 어떤 수가 되었을 때, 그 "같은 수"예요.</li>
      <li><b>지수</b>: 수 오른쪽 위에 작게 쓰는 수로, 몇 번 곱하는지를 알려 줘요.</li>
      <li><b>밑</b>: 곱해지는 수예요. $2^{3}$ 에서 2가 밑이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a^{0}=1$ (0번 곱하면 1이라고 약속해요)</li>
      <li>$a^{-2}=\dfrac{1}{a^{2}}$ (마이너스 지수는 "1 나누기"예요)</li>
      <li>분수 지수 $a^{\frac{m}{n}}$ 은 "$n$ 제곱근을 꺼내고 $m$ 번 곱하기"예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sqrt{16}$ 의 답은 4 하나뿐이에요. $-4$ 도 제곱하면 16이지만, 기호 $\sqrt{\ }$ 는 "플러스 쪽 답"만 뜻해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\sqrt[3]{64}$ 는 얼마일까요?</summary><div class="easy-a">$4\times4\times4=64$ 이니까 <b>답: 4</b></div></details>
    <details class="easy-q"><summary>② $16^{\frac{3}{4}}$ 은 얼마일까요?</summary><div class="easy-a">16의 네제곱근은 2 ($2\times2\times2\times2=16$). 2를 세 번 곱하면 $2\times2\times2=8$. <b>답: 8</b></div></details>
  </div>
</div>`,

    /* 1. 지수법칙 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>같은 수를 곱하면 "곱한 횟수"를 더하고, 나누면 빼고, 거듭 곱하면 곱하면 돼요.</b></p>
  <div class="easy-box"><strong>🧱 이렇게 생각해 봐요</strong>
    <p>$2^{3}$ 은 2를 3번 곱한 거예요. 2를 곱한 "횟수"가 지수예요. $2^{3}\times2^{2}$ 는 2를 3번 곱한 것과 2번 곱한 것을 이어 붙이니까, 2를 모두 $3+2=5$ 번 곱한 $2^{5}$ 가 돼요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li><b>곱하기</b>: $2^{3}\times2^{2}$ = $(2\times2\times2)\times(2\times2)$ = 2가 5개 = $2^{5}$ → 지수를 <b>더해요</b>.</li>
      <li><b>나누기</b>: $2^{5}\div2^{2}$ = 2가 5개에서 2개가 약분되니 3개 = $2^{3}$ → 지수를 <b>빼요</b>.</li>
      <li><b>거듭 곱하기</b>: $(2^{3})^{2}$ = $2^{3}$ 을 2번 곱함 = 2가 $3\times2=6$ 개 = $2^{6}$ → 지수를 <b>곱해요</b>.</li>
      <li><b>밑이 다르면</b> 같게 만들어요. $4=2\times2=2^{2}$ 이니까 $4^{3}=(2^{2})^{3}=2^{6}$ 이에요.</li>
    </ol>
    <p>예) $2^{x}=3$ 이면 $4^{x}=(2^{x})^{2}=3\times3=9$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>지수법칙</b>: 지수가 있는 수끼리 계산할 때 쓰는 규칙이에요.</li>
      <li><b>밑을 같게 한다</b>: $4$ 를 $2^{2}$ 처럼 바꿔서 같은 수의 거듭제곱으로 만드는 일이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a^{x}a^{y}=a^{x+y}$ (곱하면 더하기)</li>
      <li>$a^{x}\div a^{y}=a^{x-y}$ (나누면 빼기)</li>
      <li>$(a^{x})^{y}=a^{xy}$ (거듭 곱하면 곱하기)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$2^{3}+2^{2}$ 는 $2^{5}$ 가 아니에요! $8+4=12$ 인데 $2^{5}=32$ 예요. 지수를 더하는 건 <b>곱할 때</b>만이에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3^{2}\times3^{4}$ 은 $3$ 의 몇 제곱일까요?</summary><div class="easy-a">지수를 더해요. $2+4=6$ <b>답: $3^{6}$</b></div></details>
    <details class="easy-q"><summary>② $2^{x}=5$ 일 때 $4^{x}$ 는 얼마일까요?</summary><div class="easy-a">$4^{x}=(2^{2})^{x}=(2^{x})^{2}=5\times5=25$ <b>답: 25</b></div></details>
  </div>
</div>`,

    /* 2. 로그의 뜻과 성질 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>로그는 "몇 번 곱해야 이 수가 될까?"의 답이에요.</b></p>
  <div class="easy-box"><strong>🦠 이렇게 생각해 봐요</strong>
    <p>세균이 한 시간마다 2배로 늘어난다고 해요. 1마리가 8마리가 되려면 몇 시간 걸릴까요? $1\to2\to4\to8$ 이니 3시간이에요. 이 "3"을 $\log_{2}8$ 이라고 써요. "2를 몇 번 곱하면 8이 될까?"를 묻는 기호예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\log_{2}8$ → 2를 몇 번 곱하면 8? $2\times2\times2=8$ 이니 3번. 그래서 $\log_{2}8=3$.</li>
      <li>$\log_{3}9$ → 3을 몇 번 곱하면 9? 2번. 그래서 $\log_{3}9=2$.</li>
      <li>$\log_{5}5$ → 5를 한 번 곱하면 5. 그래서 $\log_{5}5=1$.</li>
      <li>$\log_{7}1$ → 7을 0번 곱하면 1. 그래서 $\log_{7}1=0$.</li>
      <li><b>곱하기는 더하기로!</b> $\log_{2}(4\times8)$ 은 $4\times8=32=2^{5}$ 이니 5예요. 그런데 $\log_{2}4=2$, $\log_{2}8=3$ 이고 $2+3=5$ 예요. 곱하기가 더하기로 바뀌었죠?</li>
    </ol>
    <p>예) $\log_{2}12-\log_{2}3=\log_{2}(12\div3)=\log_{2}4=2$ 예요. 빼기는 나누기로 돌아가요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>로그</b>: 어떤 수를 만들려면 같은 수를 몇 번 곱해야 하는지 알려 주는 수예요.</li>
      <li><b>밑</b>: 곱하는 수예요. $\log_{2}8$ 에서 아래 작은 2예요.</li>
      <li><b>진수</b>: 만들고 싶은 수예요. $\log_{2}8$ 에서 8이에요. 진수는 꼭 0보다 커야 해요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a^{x}=N$ 이면 $x=\log_{a}N$</li>
      <li>$\log_{a}MN=\log_{a}M+\log_{a}N$ (곱하기 → 더하기)</li>
      <li>$\log_{a}M^{k}=k\log_{a}M$ (지수는 앞으로 내려와요)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\log_{2}(3+5)$ 는 $\log_{2}3+\log_{2}5$ 가 아니에요. 로그 안에서 <b>곱하기</b>일 때만 밖에서 더하기가 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\log_{2}16$ 은 얼마일까요?</summary><div class="easy-a">2를 몇 번 곱하면 16? $2\times2\times2\times2=16$ 이니 4번. <b>답: 4</b></div></details>
    <details class="easy-q"><summary>② $\log_{3}2+\log_{3}\dfrac{9}{2}$ 는 얼마일까요?</summary><div class="easy-a">곱해서 합쳐요. $\log_{3}\left(2\times\dfrac{9}{2}\right)=\log_{3}9=2$ <b>답: 2</b></div></details>
  </div>
</div>`,

    /* 3. 상용로그 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>상용로그는 10을 몇 번 곱하면 되는지 알려 줘서, 숫자가 몇 자리인지 금방 알 수 있게 해 줘요.</b></p>
  <div class="easy-box"><strong>🔟 이렇게 생각해 봐요</strong>
    <p>밑이 10인 로그를 <b>상용로그</b>라 하고 $\log$ 라고만 써요. $10\to1$ 번, $100\to2$ 번, $1000\to3$ 번 곱한 거니까 $\log10=1$, $\log100=2$, $\log1000=3$ 이에요. 자리가 하나 늘 때마다 1씩 커져요. 그래서 로그의 <b>정수 부분</b>만 보면 몇 자리 수인지 알아요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\log 2=0.3010$ 이라고 문제에서 알려 줘요.</li>
      <li>$2^{10}$ 이 몇 자리인지 알고 싶어요. $\log 2^{10}=10\times0.3010=3.010$ 이에요.</li>
      <li>정수 부분이 3이에요. 정수 부분 3은 "1000 이상 10000 미만"이라는 뜻이에요. 그래서 4자리 수예요.</li>
      <li>실제로 $2^{10}=1024$ 이고 4자리예요. 맞았어요!</li>
    </ol>
    <p>규칙) 정수 부분이 $n$ 이면 $(n+1)$ 자리 수예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>상용로그</b>: 밑이 10인 로그예요.</li>
      <li><b>지표</b>: 로그 값에서 정수 부분이에요. 자릿수를 알려 줘요.</li>
      <li><b>가수</b>: 로그 값에서 0 이상 1 미만의 소수 부분이에요. 숫자 모양은 같고 소수점 위치만 다른 수들은 가수가 같아요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>정수 부분이 $n$ 이면 $(n+1)$ 자리 수</li>
      <li>$\log 5=1-\log 2$ (왜냐하면 $5=10\div2$)</li>
      <li>$\log 2$, $\log 20$, $\log 200$ 은 가수가 모두 같아요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\log$ 값이 $9.03$ 이면 <b>9자리가 아니라 10자리</b>예요. 정수 부분에 1을 더해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\log N=4.5$ 이면 $N$ 은 몇 자리 수일까요?</summary><div class="easy-a">정수 부분이 4이니 $4+1=5$ <b>답: 5자리</b></div></details>
    <details class="easy-q"><summary>② $\log 2=0.3010$ 일 때 $\log 20$ 은 얼마일까요?</summary><div class="easy-a">$20=2\times10$ 이니 $\log20=\log2+1=1.3010$ <b>답: 1.3010</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['seq'] = [
    /* 0. 수열과 일반항 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>수열은 순서대로 줄 세운 수들이고, 일반항은 "몇 번째 수든 바로 알려 주는 규칙"이에요.</b></p>
  <div class="easy-box"><strong>🚌 이렇게 생각해 봐요</strong>
    <p>버스 정류장에 번호표를 받고 줄을 서 있어요. 1번 손님, 2번 손님, 3번 손님… 이렇게 순서가 있죠? 수열도 똑같아요. 수를 <b>순서대로</b> 늘어놓은 거예요.</p>
    <p>예를 들어 $3,\ 5,\ 7,\ 9,\ \dots$ 는 "2씩 커지는 줄"이에요. 이 줄의 규칙을 식으로 쓰면 $a_n=2n+1$ 이에요. $n$ 에 순서를 넣으면 그 순서의 수가 나와요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>규칙이 $a_n=3n+1$ 이라고 해요.</li>
      <li>첫째 수는 $n=1$ 을 넣어요. $3\times1+1=4$</li>
      <li>둘째 수는 $n=2$ 를 넣어요. $3\times2+1=7$</li>
      <li>셋째 수는 $n=3$ 을 넣어요. $3\times3+1=10$</li>
      <li>열째 수도 한 번에 구해요. $3\times10+1=31$</li>
    </ol>
    <p>예) 앞에서부터 $a_1+a_2+a_3$ 처럼 더한 것을 $S_3$ 이라고 불러요. 위 수열에서 $S_3=4+7+10=21$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>수열</b>: 순서가 있는 수들의 줄이에요.</li>
      <li><b>항</b>: 줄 속의 수 하나하나예요. 첫째항, 둘째항…</li>
      <li><b>일반항 $a_n$</b>: "$n$ 번째 수는 이거야" 하고 알려 주는 식이에요.</li>
      <li><b>$S_n$</b>: 첫째 수부터 $n$ 번째 수까지 전부 더한 값이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a_n$ 은 "$n$ 번째 수 하나", $S_n$ 은 "$n$ 번째까지의 합"이에요.</li>
      <li>첫째 수는 $a_1=S_1$ 이에요.</li>
      <li>$n$ 번째 수는 "$n$ 번째까지의 합"에서 "$n-1$ 번째까지의 합"을 빼면 나와요. $a_n=S_n-S_{n-1}$ (둘째부터)</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$S_3=a_1+a_2+a_3$ 인데, $a_3$ 은 셋째 수 <b>하나</b>예요. 합과 하나를 섞으면 안 돼요. 예를 들어 합이 $S_2=5$, $S_3=9$ 이면 셋째 수는 $9-5=4$ 예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $a_n=2n-1$ 일 때 $a_6$ 은?</summary><div class="easy-a">$n=6$ 을 넣으면 $2\times6-1=11$ <b>답: 11</b></div></details>
    <details class="easy-q"><summary>② 합이 $S_2=7$, $S_3=12$ 일 때 셋째 수 $a_3$ 은?</summary><div class="easy-a">셋째 수 $=S_3-S_2=12-7=5$ <b>답: 5</b></div></details>
  </div>
</div>`,

    /* 1. 등차수열 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>등차수열은 계단처럼 "똑같은 수씩 더해 가는" 수의 줄이에요.</b></p>
  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 올라갈 때 한 칸마다 높이가 똑같죠? 첫 칸이 3이고 한 칸마다 2씩 올라가면 $3,\ 5,\ 7,\ 9,\ \dots$ 가 돼요. 이렇게 <b>같은 수를 계속 더하는 줄</b>이 등차수열이에요. 더해 주는 수를 <b>공차</b>라고 불러요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>첫째 수는 3, 공차는 2라고 해요.</li>
      <li>둘째 수는 첫째 수에 2를 한 번 더해요. $3+2=5$</li>
      <li>열째 수는 첫째 수에 2를 <b>아홉 번</b> 더해요. (열 번이 아니라 아홉 번! 첫째 수는 이미 있으니까요.)</li>
      <li>$3+9\times2=21$ 이에요. 식으로 쓰면 $a_n=a+(n-1)d$ 예요.</li>
    </ol>
    <p>예) 1부터 10까지 더하기: 맨 앞과 맨 뒤를 짝지어요. $1+10=11$, $2+9=11$, $3+8=11$ … 이런 짝이 5쌍이니까 $11\times5=55$ 예요. 식으로 쓰면 $S_n=\dfrac{n(\text{첫째 수}+\text{끝 수})}{2}$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>등차</b>: "차(뺀 값)가 같다"는 뜻이에요. 이웃한 두 수의 차가 늘 같아요.</li>
      <li><b>공차</b>: 그 "같은 차"예요. 보통 $d$ 라고 써요.</li>
      <li><b>등차중항</b>: 줄의 가운데 수예요. 세 수 $a,\ b,\ c$ 에서 $b$ 는 앞뒤의 한가운데라서 $2b=a+c$ 예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$n$ 번째 수 $=$ 첫째 수 $+$ (공차를 $n-1$ 번 더한 것)</li>
      <li>합 $=\dfrac{(\text{개수})\times(\text{첫째 수}+\text{끝 수})}{2}$</li>
      <li>세 수가 등차이면 $a-d,\ a,\ a+d$ 로 놓으면 편해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$3,\ 7,\ 11,\ \dots,\ 39$ 는 몇 개일까요? 간격이 4이고 $39-3=36$ 이니까 $36\div4=9$ 번 더한 거예요. 그런데 <b>항의 개수는 9가 아니라 10개</b>예요. 처음 수도 세어야 하니까 마지막에 1을 더해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $2,\ 5,\ 8,\ \dots$ 의 여섯째 수는?</summary><div class="easy-a">공차는 3이에요. 첫째 수 2에 3을 다섯 번 더해요. $2+5\times3=17$ <b>답: 17</b></div></details>
    <details class="easy-q"><summary>② $1+3+5+7+9$ 는?</summary><div class="easy-a">짝짓기: $1+9=10$, $3+7=10$, 가운데 5는 10의 반이에요. 개수 5, 첫째 1, 끝 9이니까 $\dfrac{5\times(1+9)}{2}=25$ <b>답: 25</b></div></details>
  </div>
</div>`,

    /* 2. 등비수열 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>등비수열은 "똑같은 수를 계속 곱해 가는" 수의 줄이에요. 점점 엄청 빨리 커지거나 작아져요.</b></p>
  <div class="easy-box"><strong>🦠 이렇게 생각해 봐요</strong>
    <p>세균이 1마리 있는데 1시간마다 2배로 늘어난다고 해요. 1마리 → 2마리 → 4마리 → 8마리 → 16마리 … 이렇게 매번 <b>2를 곱해요</b>. 곱해 주는 수를 <b>공비</b>라고 불러요. 더하는 줄(등차)보다 훨씬 빨리 커져요!</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>첫째 수는 2, 공비는 3이라고 해요.</li>
      <li>줄은 $2,\ 6,\ 18,\ 54,\ \dots$ 예요. (매번 3배)</li>
      <li>다섯째 수는 3을 <b>네 번</b> 곱해요. $2\times3\times3\times3\times3=162$</li>
      <li>식으로 쓰면 $a_n=a\times r^{\,n-1}$ 이에요.</li>
    </ol>
    <p>예) $1+2+4+8$ 은 모두 더하면 15예요. 식 $\dfrac{1\times(2^{4}-1)}{2-1}=\dfrac{15}{1}=15$ 와 똑같아요. 곱하는 횟수가 4번이라서 $2^{4}$ 가 나와요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>등비</b>: "비(나눈 값)가 같다"는 뜻이에요. 이웃한 두 수를 나누면 늘 같아요.</li>
      <li><b>공비</b>: 그 "같은 비"예요. 보통 $r$ 이라고 써요.</li>
      <li><b>등비중항</b>: 세 수 $a,\ b,\ c$ 에서 가운데 수 $b$ 는 $b\times b=a\times c$ 를 만족해요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$n$ 번째 수 $=$ 첫째 수 $\times$ (공비를 $n-1$ 번 곱한 것)</li>
      <li>합 $=\dfrac{\text{첫째 수}\times(r^{n}-1)}{r-1}$ ($r$ 이 1이 아닐 때)</li>
      <li>공비가 1이면 모든 수가 같아서 합은 $n\times$(첫째 수)예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>공비가 마이너스이면 부호가 번갈아 나와요. $1,\ -2,\ 4,\ -8,\ \dots$ 처럼요. 더하는 줄과 곱하는 줄을 섞지 마세요. 더하면 등차, 곱하면 등비예요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $3,\ 6,\ 12,\ \dots$ 의 다섯째 수는?</summary><div class="easy-a">공비는 2예요. 3에 2를 네 번 곱해요. $3\times2\times2\times2\times2=48$ <b>답: 48</b></div></details>
    <details class="easy-q"><summary>② $1+3+9$ 는 공비 3인 줄의 세 수의 합이에요. 식으로 계산하면?</summary><div class="easy-a">$\dfrac{1\times(3^{3}-1)}{3-1}=\dfrac{26}{2}=13$ (직접 더해도 $1+3+9=13$) <b>답: 13</b></div></details>
  </div>
</div>`,

    /* 3. 수열의 활용 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"더해서 늘어나면 등차, 곱해서 늘어나면 등비"라고 먼저 정하고 공식에 넣으면 끝이에요.</b></p>
  <div class="easy-box"><strong>🐷 이렇게 생각해 봐요</strong>
    <p>저금통 이야기를 해 볼게요.</p>
    <p><b>이야기 1.</b> 첫날 100원을 넣고, 다음 날부터 매일 100원씩 더 많이 넣어요. (100원, 200원, 300원…) 더해서 늘어나니까 <b>등차</b>예요.</p>
    <p><b>이야기 2.</b> 첫날 100원을 넣고, 매일 어제의 2배를 넣어요. (100원, 200원, 400원…) 곱해서 늘어나니까 <b>등비</b>예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>이야기 1에서 10일째에 넣는 돈은 $100+9\times100=1000$ 원이에요.</li>
      <li>10일 동안 넣은 돈의 합은 $\dfrac{10\times(100+1000)}{2}=5500$ 원이에요.</li>
      <li>이야기 2에서 4일째에 넣는 돈은 $100\times2\times2\times2=800$ 원이에요.</li>
      <li>4일 동안 넣은 돈의 합은 $100+200+400+800=1500$ 원이에요.</li>
    </ol>
    <p>예) 합이 15인 세 수가 등차수열이면, 가운데 수는 $15\div3=5$ 예요. 간격을 $d$ 라 하면 $5-d,\ 5,\ 5+d$. $d=1$ 이면 $4,\ 5,\ 6$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>복리</b>: 이자에도 또 이자가 붙는 방식이에요. 해마다 원금이 (1+이율)배가 돼요.</li>
      <li><b>적립</b>: 돈을 정해진 때마다 차곡차곡 넣는 거예요.</li>
      <li><b>원리합계</b>: 원금과 이자를 합친 전체 금액이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>매번 같은 수를 <b>더하면</b> 등차, 같은 수를 <b>곱하면</b> 등비예요.</li>
      <li>이자가 1년에 10%이면 원금은 해마다 1.1배가 돼요. 이것이 공비 1.1인 등비수열이에요.</li>
      <li>"처음에 무엇을 첫째 수로 놓을까"를 먼저 정하세요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>돈을 "매달 초에" 넣는지 "매달 말에" 넣는지에 따라 이자가 붙는 횟수가 달라요. 문제를 꼼꼼히 읽고, 이자가 붙는 횟수를 세어 보세요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 합이 24인 세 수가 등차수열이에요. 가운데 수는?</summary><div class="easy-a">가운데 수는 합을 3으로 나눈 값이에요. $24\div3=8$ <b>답: 8</b></div></details>
    <details class="easy-q"><summary>② 세균이 1마리에서 시작해 1시간마다 2배가 돼요. 5시간 뒤에는 몇 마리일까요?</summary><div class="easy-a">2를 다섯 번 곱해요. $1\times2\times2\times2\times2\times2=32$ <b>답: 32마리</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['sumseq'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>시그마(Σ)는 "번호를 하나씩 바꿔 가며 전부 더해라"라는 약속 기호예요.</b></p>

  <div class="easy-box"><strong>🍬 이렇게 생각해 봐요</strong>
    <p>첫째 날엔 사탕 1개, 둘째 날엔 2개, 셋째 날엔 3개… 이렇게 받는다고 해 봐요. 사흘 동안 받은 사탕은 모두 몇 개일까요? $1+2+3=6$개예요.</p>
    <p>날마다 "1+2+3+…"을 길게 쓰기 귀찮으니까 "1번부터 3번까지 더해라"를 짧게 적은 것이 Σ예요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\displaystyle\sum_{k=1}^{4}(2k+1)$ 은 "$k$ 를 1부터 4까지 바꿔 가며 $2k+1$ 을 더하라"는 뜻이에요.</li>
      <li>$k=1$ 이면 $2\times1+1=3$</li>
      <li>$k=2$ 이면 $2\times2+1=5$</li>
      <li>$k=3$ 이면 $2\times3+1=7$</li>
      <li>$k=4$ 이면 $2\times4+1=9$</li>
      <li>모두 더하면 $3+5+7+9=24$</li>
    </ol>
    <p>예) 아래 숫자는 "어디서 시작", 위 숫자는 "어디서 끝"이에요. 더하는 개수는 (끝 − 시작 + 1)개예요. 여기서는 $4-1+1=4$개!</p>
  </div>

  <div class="easy-step"><strong>🧮 빨리 더하는 비법</strong>
    <p>$1+2+3+\cdots+10$ 을 하나씩 더하지 않고, 처음과 끝을 짝지어 봐요. $1+10=11$, $2+9=11$, $3+8=11$ … 이런 짝이 5쌍 나와요. 그래서 $11\times5=55$!</p>
    <p>식으로는 $\displaystyle\sum_{k=1}^{n}k=\dfrac{n(n+1)}{2}$ 이에요. $n=10$ 이면 $\dfrac{10\times11}{2}=55$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>시그마(Σ)</b>: "합계"를 뜻하는 그리스 글자예요. 여러 개를 더하라는 기호예요.</li>
      <li><b>수열</b>: 숫자를 차례대로 줄 세운 것이에요. 예) $2,4,6,8,\dots$</li>
      <li><b>일반항 $a_n$</b>: "n번째 숫자는 무엇이다"를 알려 주는 식이에요.</li>
      <li><b>$S_n$</b>: 첫 번째 숫자부터 n번째 숫자까지 더한 값이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>Σ 는 "번호를 바꿔 가며 전부 더해라"예요.</li>
      <li>같은 수를 $n$ 번 더하면 $\displaystyle\sum_{k=1}^{n}c=cn$ 이에요. (3을 4번이면 $12$)</li>
      <li>$n$ 번째 숫자 = (지금까지의 합) − (바로 전까지의 합), 즉 $a_n=S_n-S_{n-1}$</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\displaystyle\sum_{k=1}^{4}3$ 의 답은 $3$ 이 아니라 $12$ 예요. 번호는 4개이고, 번호마다 3을 한 번씩 더하니까 $3+3+3+3=12$ 예요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\displaystyle\sum_{k=1}^{6}k$ 의 값은?</summary><div class="easy-a">$1+2+3+4+5+6=21$ (공식: $\dfrac{6\times7}{2}=21$) <b>답: 21</b></div></details>
    <details class="easy-q"><summary>② $\displaystyle\sum_{k=1}^{3}k^2$ 의 값은?</summary><div class="easy-a">$k=1,2,3$ 일 때 $1,\ 4,\ 9$ 이므로 $1+4+9=14$ <b>답: 14</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>어려운 합은 항을 둘로 쪼개서 "서로 지워지게" 만들면 쉬워져요.</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단을 3칸 올라갔다가 3칸 내려오면 제자리죠? 더하기와 빼기가 이어지면 가운데는 서로 사라지고 처음과 끝만 남아요. 이걸 <b>소거</b>라고 해요. (지우개로 지운다는 뜻이에요.)</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요 (쪼개서 지우기)</strong>
    <ol>
      <li>$\dfrac{1}{1\times2}+\dfrac{1}{2\times3}+\dfrac{1}{3\times4}$ 를 구해 봐요.</li>
      <li>$\dfrac{1}{1\times2}=1-\dfrac12$, $\dfrac{1}{2\times3}=\dfrac12-\dfrac13$, $\dfrac{1}{3\times4}=\dfrac13-\dfrac14$ 로 쪼개요.</li>
      <li>모두 쓰면 $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\left(\dfrac13-\dfrac14\right)$</li>
      <li>$-\dfrac12$ 과 $+\dfrac12$, $-\dfrac13$ 과 $+\dfrac13$ 이 서로 지워져요.</li>
      <li>남는 것은 $1-\dfrac14=\dfrac34$</li>
    </ol>
    <p>예) 직접 더해 봐도 $\dfrac12+\dfrac16+\dfrac1{12}=\dfrac{6+2+1}{12}=\dfrac34$ 로 똑같아요.</p>
  </div>

  <div class="easy-step"><strong>🔢 차이가 늘어나는 수열 (계차수열)</strong>
    <ol>
      <li>$1,\ 2,\ 4,\ 7,\ 11$ 을 봐요.</li>
      <li>이웃한 숫자의 차이는 $1,\ 2,\ 3,\ 4$ 로 하나씩 커져요.</li>
      <li>다섯 번째 숫자는 처음 수 $1$ 에 차이들을 모두 더하면 돼요: $1+(1+2+3+4)=11$</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>부분분수</b>: 분수 하나를 "두 분수의 빼기"로 쪼개는 것이에요.</li>
      <li><b>소거</b>: 더하고 빼서 서로 없어지는 것이에요.</li>
      <li><b>계차수열</b>: 이웃한 숫자들의 "차이"를 줄 세운 수열이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac1{k+1}$ 로 쪼개면 가운데가 다 지워져요.</li>
      <li>마지막에는 "맨 앞 항"과 "맨 뒤 항"만 남아요.</li>
      <li>$k(k+1)=k^2+k$ 처럼 풀어서 공식에 넣을 수도 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>지워지고 남는 항은 앞에서도, 뒤에서도 남아요. 앞의 $1$ 만 쓰고 끝내면 안 돼요. 위 예에서 $1$ 과 $-\dfrac14$ 가 둘 다 남았어요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\dfrac{1}{1\times2}+\dfrac{1}{2\times3}+\dfrac{1}{3\times4}+\dfrac{1}{4\times5}$ 의 값은?</summary><div class="easy-a">$\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\left(\dfrac13-\dfrac14\right)+\left(\dfrac14-\dfrac15\right)=1-\dfrac15=\dfrac45$ <b>답: $\dfrac45$</b></div></details>
    <details class="easy-q"><summary>② $1\times2+2\times3+3\times4$ 의 값은?</summary><div class="easy-a">$2+6+12=20$ (공식 $\dfrac{n(n+1)(n+2)}{3}$ 에 $n=3$ 을 넣어도 $\dfrac{3\times4\times5}{3}=20$) <b>답: 20</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"첫 번째 숫자는 이거, 다음 숫자는 앞의 숫자로 이렇게 만들어!"라는 규칙으로 줄을 세우는 거예요.</b></p>

  <div class="easy-box"><strong>🪜 이렇게 생각해 봐요</strong>
    <p>계단 맨 아래에서 시작해서 "한 칸 올라갈 때마다 3칸씩 더 높아진다"는 규칙만 알면 몇 번째 칸이든 높이를 알 수 있어요. 이 규칙이 <b>점화식</b>이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$a_1=2$ 이고 $a_{n+1}=a_n+3$ 이라고 해요. (다음 숫자 = 지금 숫자 + 3)</li>
      <li>$a_2=2+3=5$</li>
      <li>$a_3=5+3=8$</li>
      <li>$a_4=8+3=11$</li>
      <li>"3씩 커지는 줄"이니까 등차수열이고, 일반항은 $a_n=3n-1$ 이에요. $n=4$ 를 넣으면 $11$ 이 맞아요.</li>
    </ol>
    <p>예) "다음 숫자 = 지금 숫자 × 2" 이고 $a_1=3$ 이면 $3,\ 6,\ 12,\ 24,\ 48$ 이에요. 곱하기로 커지니까 등비수열, $a_n=3\times2^{n-1}$ 이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>점화식</b>: 이웃한 숫자들 사이의 규칙이에요. "다음 숫자는 이렇게 만들어"</li>
      <li><b>귀납적 정의</b>: 첫 숫자와 점화식으로 수열을 정하는 방법이에요.</li>
      <li><b>등차수열</b>: 더하는 수가 똑같은 줄이에요.</li>
      <li><b>등비수열</b>: 곱하는 수가 똑같은 줄이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>첫 숫자를 모르면 수열이 하나로 정해지지 않아요.</li>
      <li>$a_{n+1}=a_n+d$ 이면 등차수열, $a_{n+1}=r\,a_n$ 이면 등비수열이에요.</li>
      <li>모르는 규칙이면 앞의 몇 개를 직접 써 보며 규칙을 찾아요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$a_{n+1}$ 은 "$a$ 에 1을 더한 것"이 아니라 <b>$n+1$ 번째 숫자</b>예요. 오른쪽으로 한 칸 간 숫자라고 생각하세요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $a_1=5$, $a_{n+1}=a_n-2$ 일 때 $a_4$ 는?</summary><div class="easy-a">$5,\ 3,\ 1,\ -1$ 이므로 $a_4=-1$ <b>답: $-1$</b></div></details>
    <details class="easy-q"><summary>② $a_1=1$, $a_{n+1}=3a_n$ 일 때 $a_4$ 는?</summary><div class="easy-a">$1,\ 3,\ 9,\ 27$ 이므로 $a_4=27$ <b>답: 27</b></div></details>
  </div>
</div>`,

r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>수학적 귀납법은 "도미노 증명"이에요. 첫 도미노가 쓰러지고, 앞 도미노가 쓰러지면 다음 도미노도 꼭 쓰러진다면, 전부 쓰러져요.</b></p>

  <div class="easy-box"><strong>🁢 이렇게 생각해 봐요</strong>
    <p>도미노가 끝없이 줄지어 서 있어요. 모두 쓰러지는 것을 하나하나 확인할 수는 없죠?</p>
    <p>대신 두 가지만 확인해요. ① 첫 번째 도미노를 밀면 쓰러진다. ② 어느 도미노든 쓰러지면 바로 다음 것도 쓰러진다. 그러면 1번이 2번을, 2번이 3번을… 줄줄이 쓰러뜨리니까 모두 쓰러져요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <p>"$1+2+3+\cdots+n=\dfrac{n(n+1)}{2}$ 이 항상 맞다"를 증명해 봐요.</p>
    <ol>
      <li><b>첫 도미노:</b> $n=1$ 이면 왼쪽은 $1$, 오른쪽은 $\dfrac{1\times2}{2}=1$. 같으니까 맞아요.</li>
      <li><b>가정:</b> $n=k$ 일 때 맞다고 해요. 즉 $1+2+\cdots+k=\dfrac{k(k+1)}{2}$</li>
      <li><b>다음 도미노:</b> 양쪽에 $k+1$ 을 더해요. $\dfrac{k(k+1)}{2}+(k+1)=\dfrac{k(k+1)+2(k+1)}{2}=\dfrac{(k+1)(k+2)}{2}$</li>
      <li>이것은 $n=k+1$ 을 공식에 넣은 모양과 똑같아요. 그래서 $k$ 가 맞으면 $k+1$ 도 맞아요.</li>
      <li>첫 도미노가 맞고, 앞이 맞으면 다음도 맞으니 모든 자연수 $n$ 에서 맞아요!</li>
    </ol>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>명제</b>: 맞는지 틀리는지 가릴 수 있는 문장이에요.</li>
      <li><b>가정</b>: "이게 맞다고 치자"라고 먼저 정하는 거예요.</li>
      <li><b>자연수</b>: $1,2,3,\dots$ 처럼 세는 수예요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>꼭 두 단계: ① $n=1$ 일 때 성립 ② $n=k$ 가 성립한다고 가정하고 $n=k+1$ 도 성립함을 보이기</li>
      <li>둘 중 하나라도 빠지면 증명이 아니에요.</li>
      <li>2단계에서는 가정한 식을 꼭 이용해야 해요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>"$n=1,2,3$ 일 때 맞으니까 전부 맞다"는 증명이 아니에요. 도미노 몇 개만 쓰러뜨려 본 것뿐이에요. 반드시 "$k$ 에서 $k+1$ 로 넘어가는 것"을 보여야 해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① "$1+3+5+\cdots+(2n-1)=n^2$" 에서 첫 도미노($n=1$)가 맞는지 확인해 보세요.</summary><div class="easy-a">왼쪽은 $1$, 오른쪽은 $1^2=1$. 같으니까 맞아요. <b>답: 성립</b></div></details>
    <details class="easy-q"><summary>② ①의 식이 $n=k$ 에서 맞다고 가정할 때, $n=k+1$ 에서는 왼쪽에 무엇을 더하게 되나요? 그리고 결과는?</summary><div class="easy-a">$k+1$ 번째 홀수는 $2k+1$ 이에요. $k^2+(2k+1)=(k+1)^2$ 이므로 $n=k+1$ 에서도 맞아요. <b>답: $2k+1$ 을 더하고, 결과는 $(k+1)^2$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['trigf'] = [
    /* 0. 일반각과 호도법 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>각은 "얼마나 돌았는지"예요. 한 바퀴를 $360^\circ$ 로 재도 되고, 반지름 길이를 이용한 새 단위 "라디안"으로 재도 돼요.</b></p>
  <div class="easy-box"><strong>🎡 이렇게 생각해 봐요</strong>
    <p>놀이공원의 관람차를 떠올려 보세요. 한 바퀴 돌면 $360^\circ$ 예요. 두 바퀴 돌면 $720^\circ$, 거꾸로 돌면 마이너스(-)를 붙여요. 이렇게 "몇 바퀴든, 어느 방향이든" 돈 양으로 각을 말하는 것을 <b>일반각</b>이라고 해요.</p>
    <p>그런데 관람차가 한 바퀴 돌고 다시 같은 자리에 오면 모양은 똑같아 보여요. 그래서 $30^\circ$ 와 $390^\circ$ 는 같은 자리를 가리켜요. ($390-360=30$)</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>피자 한 판의 둘레를 줄로 재 봐요. 반지름과 길이가 같은 줄 한 가닥을 둘레에 맞춰 대면 그 부분의 각이 <b>1라디안</b>이에요.</li>
      <li>반지름 줄이 둘레에 몇 번 들어갈까요? 약 6.28번(= $2\pi$ 번)이에요. 그래서 한 바퀴는 $2\pi$ 라디안이에요.</li>
      <li>$360^\circ = 2\pi$ 이니까 반으로 나누면 $180^\circ=\pi$ 예요. 이것만 외우면 돼요.</li>
      <li>$90^\circ$ 는 $180^\circ$ 의 절반이니까 $\dfrac{\pi}{2}$, $60^\circ$ 는 $180^\circ$ 의 $\dfrac13$ 이니까 $\dfrac{\pi}{3}$ 예요.</li>
    </ol>
    <p>예) $45^\circ$ → $180^\circ$ 를 4로 나눈 것 → $\dfrac{\pi}{4}$. 거꾸로 $\dfrac{\pi}{6}$ → $180^\circ\div 6=30^\circ$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>일반각</b>: 몇 바퀴를 돌았는지, 어느 방향인지까지 담은 각이에요. 시계 반대 방향은 +, 시계 방향은 -예요.</li>
      <li><b>호도법</b>: 각을 "라디안"이라는 단위로 재는 방법이에요.</li>
      <li><b>라디안</b>: 반지름과 같은 길이의 호(둘레의 한 조각)가 만드는 각이 1라디안이에요.</li>
      <li><b>$\pi$ (파이)</b>: 원 둘레가 지름의 몇 배인지를 나타내는 수로, 약 3.14예요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$180^\circ=\pi$ 라디안 (이것 하나로 모든 변환이 돼요)</li>
      <li>$30^\circ=\dfrac{\pi}{6},\ 45^\circ=\dfrac{\pi}{4},\ 60^\circ=\dfrac{\pi}{3},\ 90^\circ=\dfrac{\pi}{2}$</li>
      <li>한 바퀴($360^\circ$)를 더하거나 빼도 같은 자리예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>라디안 값에는 "도" 표시가 없어요. $\dfrac{\pi}{3}$ 은 "$\dfrac{\pi}{3}$ 라디안"이지 "$\dfrac{\pi}{3}$ 도"가 아니에요. $\pi$ 를 3.14로 착각해서 $\pi^\circ$ 라고 쓰면 안 돼요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $120^\circ$ 를 라디안으로 바꾸면?</summary><div class="easy-a">$120^\circ$ 는 $60^\circ$ 의 2배이고 $60^\circ=\dfrac{\pi}{3}$ 이니까 $\dfrac{2\pi}{3}$ 예요. <b>답 $\dfrac{2\pi}{3}$</b></div></details>
    <details class="easy-q"><summary>② $\dfrac{3\pi}{4}$ 라디안은 몇 도일까요?</summary><div class="easy-a">$\pi=180^\circ$ 이니까 $\dfrac{3\times180^\circ}{4}=\dfrac{540^\circ}{4}=135^\circ$ 예요. <b>답 $135^\circ$</b></div></details>
  </div>
</div>`,

    /* 1. 삼각함수의 뜻 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각함수는 "각을 알려 주면 비율 하나를 알려 주는 기계"예요.</b></p>
  <div class="easy-box"><strong>🎢 이렇게 생각해 봐요</strong>
    <p>미끄럼틀이 있어요. 미끄럼틀이 땅과 이루는 각이 클수록 더 가팔라서 높이도 높아져요. "미끄럼틀 길이 중 높이는 몇 %일까?"가 바로 <b>사인(sin)</b>, "땅에서 가로로 간 거리는 몇 %일까?"가 <b>코사인(cos)</b>이에요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>반지름이 1인 원을 그리고, 가운데(원점)에서 각 $\theta$ 만큼 돌아간 곳에 점 $P$ 를 찍어요.</li>
      <li>점 $P$ 의 가로 위치가 <b>$\cos\theta$</b>, 세로 위치가 <b>$\sin\theta$</b> 예요.</li>
      <li>$\tan\theta$ 는 "세로 ÷ 가로", 즉 얼마나 가파른지를 나타내요.</li>
      <li>$\theta=90^\circ$ 이면 점 $P$ 는 맨 위 $(0,1)$ 이에요. 그래서 $\sin 90^\circ=1,\ \cos 90^\circ=0$ 이에요.</li>
    </ol>
    <p>예) $\theta=0^\circ$ → 점은 오른쪽 끝 $(1,0)$ → $\sin 0^\circ=0$, $\cos 0^\circ=1$ 이에요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>삼각함수</b>: 각 하나를 넣으면 숫자 하나가 나오는 규칙(sin, cos, tan)이에요.</li>
      <li><b>동경</b>: 원점에서 출발해 돌아간 선이에요(시계 바늘 같은 것).</li>
      <li><b>사분면</b>: 좌표평면을 십자로 잘랐을 때 생기는 네 칸이에요. 오른쪽 위가 1사분면이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\cos\theta$ = 점의 가로(x), $\sin\theta$ = 점의 세로(y)</li>
      <li>$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ (세로 ÷ 가로)</li>
      <li>$\sin 30^\circ=\dfrac12,\ \sin 45^\circ=\dfrac{\sqrt2}{2},\ \sin 60^\circ=\dfrac{\sqrt3}{2}$</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>점이 왼쪽에 있으면 가로가 마이너스라서 $\cos$ 가 음수가 돼요. 아래쪽에 있으면 $\sin$ 이 음수예요. "항상 양수"가 아니에요. 또 $90^\circ$ 에서는 가로가 0이라서 $\tan$ 을 구할 수 없어요(0으로 나눌 수 없으니까요).</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $180^\circ$ 일 때 점 $P$ 는 어디이고, $\sin 180^\circ$ 와 $\cos 180^\circ$ 는?</summary><div class="easy-a">반 바퀴 돌았으니 왼쪽 끝 $(-1,0)$ 이에요. 세로가 0이라서 $\sin 180^\circ=0$, 가로가 -1이라서 $\cos 180^\circ=-1$ 이에요. <b>답 $0,\ -1$</b></div></details>
    <details class="easy-q"><summary>② $\sin\theta=\dfrac35,\ \cos\theta=\dfrac45$ 이면 $\tan\theta$ 는?</summary><div class="easy-a">세로 ÷ 가로이니까 $\dfrac35\div\dfrac45=\dfrac35\times\dfrac54=\dfrac34$ 예요. <b>답 $\dfrac34$</b></div></details>
  </div>
</div>`,

    /* 2. 삼각함수 사이의 관계 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>sin, cos, tan 은 서로 연결되어 있어서, 하나만 알면 나머지도 구할 수 있어요.</b></p>
  <div class="easy-box"><strong>📏 이렇게 생각해 봐요</strong>
    <p>직각삼각형의 직각을 낀 두 변이 3과 4이면 빗변은 5예요. 반지름이 1인 원 위의 점은 가로와 세로로 만든 직각삼각형의 빗변이 항상 1이에요. 그래서 "가로 × 가로 + 세로 × 세로 = 1 × 1" 이 늘 성립해요. 가로가 $\cos\theta$, 세로가 $\sin\theta$ 이니까 식으로 쓰면 아래와 같아요.</p>
    <p>$$\sin^2\theta+\cos^2\theta=1$$</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sin\theta=\dfrac35$ 라고 해 봐요.</li>
      <li>$\sin^2\theta=\dfrac{9}{25}$ 이니까 $\cos^2\theta=1-\dfrac{9}{25}=\dfrac{16}{25}$ 이에요.</li>
      <li>그러면 $\cos\theta=\pm\dfrac45$ 예요. 플러스일까 마이너스일까요? 점이 오른쪽에 있으면 +, 왼쪽에 있으면 -예요. <b>몇 사분면인지 보고</b> 정해요.</li>
      <li>$\theta$ 가 1사분면이면 $\cos\theta=\dfrac45$ 예요.</li>
    </ol>
    <p>예) 1사분면에서 $\sin\theta=\dfrac35$ 이면 $\tan\theta=\dfrac{3/5}{4/5}=\dfrac34$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>$\sin^2\theta$</b>: $\sin\theta$ 를 두 번 곱한 값이에요. $(\sin\theta)\times(\sin\theta)$ 예요.</li>
      <li><b>$\pm$</b>: 플러스와 마이너스, 두 가지가 다 될 수 있다는 뜻이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sin^2\theta+\cos^2\theta=1$</li>
      <li>$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$</li>
      <li>부호(+, -)는 몇 사분면인지로 정해요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$\sin^2\theta$ 는 $\sin(\theta^2)$ 이 아니에요. "$\sin\theta$ 를 제곱한 것"이에요. 그리고 제곱을 풀 때 $\pm$ 를 빼먹으면 답이 틀려요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\cos\theta=\dfrac{5}{13}$ ($\theta$ 는 1사분면) 일 때 $\sin\theta$ 는?</summary><div class="easy-a">$\sin^2\theta=1-\dfrac{25}{169}=\dfrac{144}{169}$ 이고, 1사분면이라 +이니까 $\sin\theta=\dfrac{12}{13}$ 예요. <b>답 $\dfrac{12}{13}$</b></div></details>
    <details class="easy-q"><summary>② $\sin\theta=\dfrac{4}{5}$ ($\theta$ 는 2사분면) 일 때 $\cos\theta$ 는?</summary><div class="easy-a">$\cos^2\theta=1-\dfrac{16}{25}=\dfrac{9}{25}$ 이니까 $\cos\theta=\pm\dfrac35$ 예요. 2사분면은 점이 왼쪽에 있어서 가로가 -예요. <b>답 $-\dfrac35$</b></div></details>
  </div>
</div>`,

    /* 3. 삼각함수의 그래프 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각함수의 그래프는 같은 모양이 계속 반복되는 물결이에요.</b></p>
  <div class="easy-box"><strong>🌊 이렇게 생각해 봐요</strong>
    <p>그네를 타 봐요. 앞으로 갔다가 뒤로 갔다가 같은 움직임이 계속 반복되죠? $\sin$ 그래프가 바로 그네의 높이 변화 같아요. 한 번 왕복하는 데 걸리는 길이가 <b>주기</b>예요. $y=\sin x$ 의 주기는 $2\pi$ (한 바퀴)예요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$y=\sin x$ 는 $x=0$ 에서 0, $x=\dfrac{\pi}{2}$ 에서 맨 위 1, $x=\pi$ 에서 다시 0, $x=\dfrac{3\pi}{2}$ 에서 맨 아래 -1, $x=2\pi$ 에서 다시 0이에요.</li>
      <li>가장 높은 값은 1, 가장 낮은 값은 -1 이에요. 이 둘 사이를 오르내려요.</li>
      <li>$y=2\sin x$ 는 높이가 2배가 돼요. 최댓값 2, 최솟값 -2 예요.</li>
      <li>$y=\sin 2x$ 는 두 배로 빨리 움직여요. 한 번 왕복이 $\pi$ 로 줄어요. 주기는 $\dfrac{2\pi}{2}=\pi$ 예요.</li>
    </ol>
    <p>예) $y=3\sin 4x$ → 높이는 3, 주기는 $\dfrac{2\pi}{4}=\dfrac{\pi}{2}$ 예요.</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>주기</b>: 같은 모양이 한 번 반복되는 데 걸리는 길이예요.</li>
      <li><b>최댓값 · 최솟값</b>: 가장 큰 값, 가장 작은 값이에요.</li>
      <li><b>평행이동</b>: 그래프 모양은 그대로 두고 옆이나 위아래로 옮기는 것이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$\sin,\ \cos$ 의 주기는 $2\pi$, 값은 -1부터 1까지예요.</li>
      <li>$y=a\sin bx$ 의 최댓값은 $|a|$, 주기는 $\dfrac{2\pi}{|b|}$ 예요.</li>
      <li>$\tan$ 의 주기는 $\pi$ 예요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>$y=\sin 2x$ 의 주기를 $4\pi$ 로 착각하기 쉬워요. $x$ 앞에 숫자가 크면 <b>더 빨리</b> 반복해서 주기가 <b>짧아져요</b>. 그래서 나누기를 해야 해요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $y=2\cos 3x$ 의 최댓값과 주기는?</summary><div class="easy-a">최댓값은 앞의 숫자 2예요. 주기는 $\dfrac{2\pi}{3}$ 예요. <b>답 최댓값 2, 주기 $\dfrac{2\pi}{3}$</b></div></details>
    <details class="easy-q"><summary>② $y=\sin x+1$ 의 최댓값과 최솟값은?</summary><div class="easy-a">그래프를 위로 1만큼 올린 것이니까 $1+1=2$ 와 $-1+1=0$ 이에요. <b>답 최댓값 2, 최솟값 0</b></div></details>
  </div>
</div>`,

    /* 4. 삼각함수 방정식과 부등식 */
    r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"sin 값이 이것이 되는 각을 모두 찾아라"는 숨은 각 찾기 놀이예요.</b></p>
  <div class="easy-box"><strong>🔍 이렇게 생각해 봐요</strong>
    <p>그네 그림(그래프)에 가로줄을 하나 그어 봐요. 줄이 물결을 만나는 점마다 답이 하나씩이에요. 한 번 왕복하는 동안 보통 두 번 만나요. 그래서 답이 한 개가 아니라 여러 개일 수 있어요.</p>
  </div>
  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>$\sin x=\dfrac12$ ($0\le x\lt 2\pi$) 을 풀어 봐요.</li>
      <li>먼저 $\sin$ 이 $\dfrac12$ 인 가장 쉬운 각을 떠올려요. $30^\circ$, 즉 $\dfrac{\pi}{6}$ 이에요.</li>
      <li>원 위에서 세로(y)가 $\dfrac12$ 인 점은 두 군데예요. 오른쪽 위와 왼쪽 위예요.</li>
      <li>왼쪽 위의 각은 $180^\circ-30^\circ=150^\circ$, 즉 $\dfrac{5\pi}{6}$ 예요.</li>
    </ol>
    <p>예) 답은 $x=\dfrac{\pi}{6},\ \dfrac{5\pi}{6}$ 두 개예요. 부등식 $\sin x\gt\dfrac12$ 이면 두 점 사이, 즉 $\dfrac{\pi}{6}\lt x\lt\dfrac{5\pi}{6}$ 예요(그래프가 가로줄보다 위에 있는 구간이에요).</p>
  </div>
  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>방정식</b>: 값이 같아지는 $x$ 를 찾는 문제예요.</li>
      <li><b>부등식</b>: 크다, 작다 관계가 되는 $x$ 의 범위를 찾는 문제예요.</li>
      <li><b>범위 $0\le x\lt2\pi$</b>: 한 바퀴 안에서만 찾으라는 뜻이에요.</li>
    </ul>
  </div>
  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>먼저 쉬운 각 하나를 찾고, 원이나 그래프로 나머지 답을 찾아요.</li>
      <li>$\sin x=k$ 의 답은 보통 한 바퀴에 2개예요.</li>
      <li>부등식은 그래프가 가로줄보다 위(또는 아래)인 구간을 읽어요.</li>
    </ul>
  </div>
  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>첫 번째 답만 쓰고 멈추면 안 돼요. 범위 안에 또 다른 답이 있는지 꼭 확인해요. 그리고 범위 밖의 값(예: $2\pi$ 이상)은 답이 아니에요.</p>
  </div>
  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\cos x=\dfrac12$ ($0\le x\lt2\pi$) 의 답은?</summary><div class="easy-a">$\cos$ 은 가로 위치예요. 가로가 $\dfrac12$ 인 점은 오른쪽 위와 오른쪽 아래 두 군데예요. 각은 $60^\circ$ 와 $360^\circ-60^\circ=300^\circ$ 이니까 $\dfrac{\pi}{3}$ 과 $\dfrac{5\pi}{3}$ 이에요. <b>답 $\dfrac{\pi}{3},\ \dfrac{5\pi}{3}$</b></div></details>
    <details class="easy-q"><summary>② $\sin x=-\dfrac12$ ($0\le x\lt2\pi$) 의 답은?</summary><div class="easy-a">세로가 -$\dfrac12$ 이면 아래쪽 두 점이에요. $180^\circ+30^\circ=210^\circ$ 와 $360^\circ-30^\circ=330^\circ$ 이니까 $\dfrac{7\pi}{6}$ 과 $\dfrac{11\pi}{6}$ 이에요. <b>답 $\dfrac{7\pi}{6},\ \dfrac{11\pi}{6}$</b></div></details>
  </div>
</div>`
  ];
})();

(function () {
  const r = String.raw;
  window.EASY = window.EASY || {};
  window.EASY['trigrule'] = [
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형에서 "큰 각의 맞은편 변은 길고, 작은 각의 맞은편 변은 짧아요." 그 크기가 딱 비례한다는 약속이 사인법칙이에요.</b></p>

  <div class="easy-box"><strong>⛰️ 이렇게 생각해 봐요</strong>
    <p>삼각형 모양의 텐트를 떠올려 보세요. 입구가 크게 벌어진 쪽(큰 각)의 반대편 천은 길고, 뾰족하게 좁은 쪽(작은 각)의 반대편 천은 짧아요.</p>
    <p>이 "벌어진 정도"를 숫자로 나타낸 것이 <b>사인 값</b>이에요. 사인 값이 두 배면 맞은편 변도 두 배! 그래서 <b>변 ÷ 사인 값</b>은 세 쌍이 모두 똑같은 수가 돼요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>각 하나와 그 맞은편 변이 짝인 쌍을 찾아요. (예: $30^\circ$ 와 변 $4$)</li>
      <li>그 쌍의 "변 ÷ 사인 값"을 계산해요. $\sin30^\circ=\dfrac12$ 이니까 $4\div\dfrac12=8$</li>
      <li>구하려는 변은 맞은편 각의 사인 값에 이 $8$ 을 곱하면 돼요. 맞은편 각이 $45^\circ$ 라면 $\sin45^\circ=\dfrac{\sqrt2}{2}$ 이므로 $8\times\dfrac{\sqrt2}{2}=4\sqrt2$</li>
    </ol>
    <p>예) 변 $4$ 가 $30^\circ$ 의 맞은편, 구하려는 변이 $45^\circ$ 의 맞은편이면 답은 $4\sqrt2$ 예요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>사인($\sin$)</b>: 각이 얼마나 벌어졌는지 알려 주는 숫자예요. $30^\circ$ 는 $\dfrac12$, $45^\circ$ 는 $\dfrac{\sqrt2}{2}$, $60^\circ$ 는 $\dfrac{\sqrt3}{2}$.</li>
      <li><b>대변</b>: 어떤 각의 "맞은편" 변이에요.</li>
      <li><b>외접원</b>: 삼각형의 세 꼭짓점을 모두 지나가는 동그라미예요. 반지름은 $R$ 이라고 불러요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>"변 ÷ 맞은편 각의 사인 값"은 세 쌍이 모두 같아요.</li>
      <li>이 똑같은 값이 바로 외접원 <b>지름</b>($2R$)이에요.</li>
      <li>삼각형의 세 각을 더하면 항상 $180^\circ$ 예요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>각과 변은 꼭 <b>맞은편끼리</b> 짝을 지어요. $\angle A$ 의 짝은 변 $a$ 예요. 옆에 붙어 있는 변이 아니에요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\angle A=30^\circ$ 의 맞은편 변이 $a=5$ 일 때, $\angle B=90^\circ$ 의 맞은편 변 $b$ 는? ($\sin90^\circ=1$)</summary>
      <div class="easy-a">변 ÷ 사인 값 $=5\div\dfrac12=10$. 그러니까 $b=10\times1=10$. <b>답 10</b></div></details>
    <details class="easy-q"><summary>② $\angle A=60^\circ$ 이고 $a=6$ 일 때 외접원의 지름($2R$)은?</summary>
      <div class="easy-a">지름 $=6\div\dfrac{\sqrt3}{2}=\dfrac{12}{\sqrt3}=4\sqrt3$. <b>답 $4\sqrt3$</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>직각이 없는 삼각형에서도 쓸 수 있는 "피타고라스 정리 + 보정값"이에요.</b></p>

  <div class="easy-box"><strong>🚪 이렇게 생각해 봐요</strong>
    <p>문을 열어 보세요. 문이 닫혀 있으면 문 끝과 벽 끝 사이가 가깝고, 활짝 열수록 멀어져요. 두 변(벽과 문)의 길이는 그대로인데 <b>벌어진 각</b>만 달라지면 나머지 한 변의 길이가 달라지는 거예요.</p>
    <p>정확히 직각($90^\circ$)이면 피타고라스 정리 $a^2=b^2+c^2$ 이 딱 맞아요. 직각보다 덜 열리면 조금 짧고, 더 열리면 조금 길어요. 그 차이를 "보정값" $-2bc\cos A$ 로 맞춰 주는 게 코사인법칙이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 변과 그 사이 각을 적어요. 예) $b=3,\ c=5,\ A=60^\circ$</li>
      <li>두 변을 각각 제곱해서 더해요. $9+25=34$</li>
      <li>"두 변을 곱한 것의 2배"에 코사인 값을 곱해요. $2\times3\times5=30$, $\cos60^\circ=\dfrac12$ 이므로 $30\times\dfrac12=15$</li>
      <li>$34-15=19$. 이게 구하려는 변의 <b>제곱</b>이에요. 그러니까 $a=\sqrt{19}$</li>
    </ol>
    <p>예) 세 변을 알고 각을 구할 때는 거꾸로 해요: $\cos A=\dfrac{b^2+c^2-a^2}{2bc}$.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>끼인각</b>: 두 변 사이에 끼어 있는 각이에요. 손가락 두 개를 벌렸을 때 그 사이 각이에요.</li>
      <li><b>코사인($\cos$)</b>: 각이 클수록 작아지는 숫자예요. $60^\circ$ 는 $\dfrac12$, $90^\circ$ 는 $0$, $120^\circ$ 는 $-\dfrac12$.</li>
      <li><b>제곱</b>: 같은 수를 두 번 곱하는 것이에요. $3^2=3\times3=9$.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>$a^2=b^2+c^2-2bc\cos A$ : 구하는 변이 맨 앞, 그 맞은편 각이 코사인 안에 들어가요.</li>
      <li>직각이면 $\cos90^\circ=0$ 이라서 피타고라스 정리가 돼요.</li>
      <li>세 변을 알면 각도 구할 수 있어요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>값이 구해지면 <b>제곱근</b>(루트)을 씌워야 변의 길이가 돼요. $a^2=19$ 에서 멈추면 안 돼요!</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $b=3,\ c=4$ 이고 사이 각이 $90^\circ$ 일 때 $a$ 는?</summary>
      <div class="easy-a">$a^2=9+16-2\times3\times4\times0=25$, $a=5$. <b>답 5</b></div></details>
    <details class="easy-q"><summary>② $b=3,\ c=5,\ A=120^\circ$ 일 때 $a$ 는? ($\cos120^\circ=-\dfrac12$)</summary>
      <div class="easy-a">$a^2=9+25-2\times3\times5\times\left(-\dfrac12\right)=34+15=49$, $a=7$. <b>답 7</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>삼각형의 넓이는 "밑변 × 높이 ÷ 2"예요. 높이를 모를 땐 사인 값으로 대신 구해요.</b></p>

  <div class="easy-box"><strong>🍕 이렇게 생각해 봐요</strong>
    <p>직사각형 모양 피자를 대각선으로 자르면 똑같은 삼각형 2조각이 나와요. 그래서 삼각형 넓이는 직사각형(가로 × 세로)의 절반이에요.</p>
    <p>그런데 삼각형이 삐딱하게 서 있으면 높이(세로)를 재기 어려워요. 이때 "비스듬한 변 × 사인 값"이 높이를 대신해 줘요. 사인 값은 <b>얼마나 눕지 않고 서 있는지</b>를 나타내기 때문이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>두 변과 그 사이 각을 찾아요. 예) $6,\ 8$ 과 $30^\circ$</li>
      <li>두 변을 곱해요. $6\times8=48$</li>
      <li>사인 값을 곱해요. $\sin30^\circ=\dfrac12$ 이므로 $48\times\dfrac12=24$</li>
      <li>마지막으로 $2$ 로 나눠요. $24\div2=12$</li>
    </ol>
    <p>예) 세 변이 $13,\ 14,\ 15$ 이면 각을 몰라도 헤론의 공식으로 넓이 $84$ 가 나와요. 먼저 세 변의 합의 절반 $21$ 을 구하고, $21\times8\times7\times6=7056$ 의 제곱근 $84$ 를 구하면 돼요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>높이</b>: 밑변에서 맞은편 꼭짓점까지 "곧게" 내린 길이예요.</li>
      <li><b>내접원</b>: 삼각형 안쪽에서 세 변에 딱 닿는 동그라미예요.</li>
      <li><b>헤론의 공식</b>: 세 변의 길이만 알아도 넓이를 구하게 해 주는 공식이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>삼각형 넓이 $=\dfrac12\times$ 두 변 $\times$ 사이 각의 $\sin$ 값</li>
      <li>평행사변형은 $\dfrac12$ 이 없어요. 삼각형 2개를 합친 거라서요.</li>
      <li>세 변만 알면 헤론의 공식을 써요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>각은 두 변 <b>사이에 낀</b> 각이어야 해요. 한쪽 변 옆에만 있는 각은 쓸 수 없어요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① 두 변이 $4,\ 5$ 이고 사이 각이 $30^\circ$ 인 삼각형의 넓이는?</summary>
      <div class="easy-a">$\dfrac12\times4\times5\times\dfrac12=5$. <b>답 5</b></div></details>
    <details class="easy-q"><summary>② 변이 $3,\ 4,\ 5$ 인 삼각형의 넓이를 헤론의 공식으로 구하면? (합의 절반 $=6$)</summary>
      <div class="easy-a">$\sqrt{6\times3\times2\times1}=\sqrt{36}=6$. <b>답 6</b></div></details>
  </div>
</div>`,
r`
<div class="easy">
  <p class="easy-badge">🧒 아주 쉽게 이해하기</p>
  <p class="easy-one">한 줄로 말하면: <b>"각과 맞은편 변이 한 쌍 있으면 사인법칙, 두 변과 사이 각(또는 세 변)이 있으면 코사인법칙"을 골라서 쓰면 돼요.</b></p>

  <div class="easy-box"><strong>🏞️ 이렇게 생각해 봐요</strong>
    <p>강 건너편에 있는 나무까지의 거리를 어떻게 잴까요? 강을 건너지 않고도 재는 방법이 있어요. 이쪽 강가에서 두 곳을 정하고, 거기서 나무를 올려다보는 <b>각도</b>만 재면 돼요.</p>
    <p>이렇게 직접 못 재는 거리를 "각도 + 잴 수 있는 거리"로 계산하는 것이 측량이에요.</p>
  </div>

  <div class="easy-step"><strong>👣 하나씩 따라 해 봐요</strong>
    <ol>
      <li>그림을 그려요. 두 지점 $A,\ B$ 사이가 $100\text{ m}$, 나무 $P$ 를 보는 각이 $\angle PAB=45^\circ$, $\angle PBA=105^\circ$.</li>
      <li>세 각의 합은 $180^\circ$ 니까 $\angle APB=180^\circ-45^\circ-105^\circ=30^\circ$.</li>
      <li>알고 있는 쌍은 "$30^\circ$ 와 맞은편 변 $100$". 이 쌍의 변 ÷ 사인 값 $=100\div\dfrac12=200$.</li>
      <li>구하려는 $PB$ 는 $45^\circ$ 의 맞은편이니까 $200\times\sin45^\circ=200\times\dfrac{\sqrt2}{2}=100\sqrt2$ (m).</li>
    </ol>
    <p>예) 삼각형의 <b>모양</b>을 알아맞힐 때는 식을 모두 "변"으로 바꿔서 $b=c$ 같은 관계를 찾아요. $b=c$ 면 이등변삼각형이에요.</p>
  </div>

  <div class="easy-box words"><strong>📖 어려운 말 풀이</strong>
    <ul>
      <li><b>측량</b>: 땅이나 건물 같은 것의 거리·높이를 재는 일이에요.</li>
      <li><b>이등변삼각형</b>: 두 변의 길이가 같은 삼각형이에요.</li>
      <li><b>중점</b>: 선분의 한가운데 점이에요.</li>
    </ul>
  </div>

  <div class="easy-box remember"><strong>⭐ 꼭 기억하기</strong>
    <ul>
      <li>(각 + 맞은편 변) 한 쌍이 있으면 → 사인법칙.</li>
      <li>(두 변 + 사이 각) 또는 (세 변) → 코사인법칙.</li>
      <li>먼저 그림을 그리고, 모르는 각은 $180^\circ$ 에서 빼서 채워요.</li>
    </ul>
  </div>

  <div class="easy-box oops"><strong>⚠️ 이건 헷갈리지 마요</strong>
    <p>답에는 단위(m, cm)를 꼭 써 주세요. 그리고 숫자를 넣기 전에 "이 각의 맞은편 변이 어느 것인지" 한 번 더 확인해요.</p>
  </div>

  <div class="easy-box"><strong>🎯 직접 해 봐요</strong>
    <details class="easy-q"><summary>① $\angle A=30^\circ$, $\angle B=90^\circ$ 이고 $AB=10$ 일 때 $\angle C$ 의 크기는?</summary>
      <div class="easy-a">$180^\circ-30^\circ-90^\circ=60^\circ$. <b>답 $60^\circ$</b></div></details>
    <details class="easy-q"><summary>② 변이 $a=5,\ b=5,\ c=5$ 인 삼각형에서 $\cos A$ 는? (코사인법칙)</summary>
      <div class="easy-a">$\cos A=\dfrac{25+25-25}{2\times5\times5}=\dfrac{25}{50}=\dfrac12$. 그래서 $\angle A=60^\circ$. <b>답 $\dfrac12$</b></div></details>
  </div>
</div>`
  ];
})();

/* 고2 미적분Ⅰ · 함수의 연속 문제 생성기 (GEN.contin)
   0 연속의 뜻 / 1 연속함수의 성질 / 2 사잇값 정리와 최대·최소 정리
   level 1=기초, 2=응용, 3=심화. 모든 정답은 수치로 다시 검산하고, 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, nz, abs, F, ftex, poly, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const near = (a, b, w) => { if (!(abs(a - b) <= 1e-4 * Math.max(1, abs(b)))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eq = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const ev = (c, x) => c.reduce((s, a) => s * x + a, 0);
  const sg = n => (n < 0 ? `-${-n}` : `+${n}`);
  const par = n => (n < 0 ? `(${n})` : `${n}`);
  const term = m => (m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`);
  const cases = rows => `\\begin{cases} ${rows.map(([e, c]) => `${e} & (${c})`).join(' \\\\ ')} \\end{cases}`;
  const fv = f => f.n / f.d;
  const mk = (q, steps, ans, raw) => ({ q, a: sol(steps, ans, raw) });
  const G = window.GEN;
  G.contin = [];

  /* ═══════════════ 0. 연속의 뜻 ═══════════════ */
  const S0 = {
    1: [
      () => { // (x^2-a^2)/(x-a), f(a)=k
        const a = nz(-5, 5), k = 2 * a;
        const f = x => (x * x - a * a) / (x - a);
        near(f(a + 1e-6), k, 'lim+'); near(f(a - 1e-6), k, 'lim-');
        return mk(r`함수 $f(x)=${cases([[r`\dfrac{x^{2}-${a * a}}{x${sg(-a)}}`, `x\\ne ${a}`], ['k', `x=${a}`]])}$ 가 $x=${a}$ 에서 연속일 때, 상수 $k$ 의 값을 구하시오.`,
          [r`$x=${a}$ 에서 연속이려면 $\displaystyle\lim_{x\to ${a}}f(x)=f(${a})$ 이어야 합니다.`,
            r`$\displaystyle\lim_{x\to ${a}}\dfrac{x^{2}-${a * a}}{x${sg(-a)}}=\lim_{x\to ${a}}(x${sg(a)})=${k}$`,
            r`따라서 $k=${k}$`], `${k}`);
      },
      () => { // 일차식 두 조각
        const m = nz(-4, 4); let n = nz(-4, 4); if (n === m) n = m + 1 || 1;
        const a = R(-3, 3), t = R(-5, 5), k = (n - m) * a + t;
        eq(m * a + k, n * a + t, 'piece');
        return mk(r`함수 $f(x)=${cases([[`${term(m)}+k`, `x\\lt ${a}`], [poly([n, t]), `x\\ge ${a}`]])}$ 이 $x=${a}$ 에서 연속일 때, 상수 $k$ 의 값을 구하시오.`,
          [r`$x\to ${a}-$ 일 때 극한 $=${m}\times ${par(a)}+k$, $x\to ${a}+$ 일 때 극한 $=${n}\times ${par(a)}${sg(t)}=${n * a + t}$`,
            r`연속이려면 두 값이 같아야 하므로 $${m * a}+k=${n * a + t}$`, r`따라서 $k=${k}$`], `${k}`);
      },
      () => { // 세 조건 판별
        const kind = R(0, 2), a = R(-4, 4);
        const p = R(-5, 5);
        let q = p, s = p;
        if (kind === 1) { q = p + nz(-4, 4); s = pick([p, q]); }
        if (kind === 2) { s = p + nz(-4, 4); }
        const ok = (p === q && q === s);
        return mk(r`함수 $f(x)$ 에 대하여 $\displaystyle\lim_{x\to ${a}-}f(x)=${p},\ \lim_{x\to ${a}+}f(x)=${q},\ f(${a})=${s}$ 이다. $f(x)$ 는 $x=${a}$ 에서 연속인가? ('연속이다' 또는 '불연속이다'로 답하시오.)`,
          [r`연속의 세 조건: ① $f(${a})$ 가 정의됨 ② 극한값이 존재함(좌극한 $=$ 우극한) ③ 극한값 $=f(${a})$`,
            p !== q ? r`좌극한 $${p}$ 와 우극한 $${q}$ 가 다르므로 극한값이 존재하지 않습니다.` : (p !== s ? r`극한값 $${p}$ 가 함숫값 $f(${a})=${s}$ 와 다릅니다.` : r`극한값 $${p}$ 와 함숫값 $${s}$ 가 같습니다.`)],
          ok ? '연속이다' : '불연속이다', true);
      }
    ],
    2: [
      () => { // (x^2+px+q)/(x-a), f(a)=k
        const a = nz(-4, 4), m = nz(-5, 5), k = a + m;
        const num = [1, m - a, -a * m];
        const f = x => ev(num, x) / (x - a);
        near(f(a + 1e-6), k, 'lim+'); near(f(a - 1e-6), k, 'lim-');
        return mk(r`함수 $f(x)=${cases([[r`\dfrac{${poly(num)}}{x${sg(-a)}}`, `x\\ne ${a}`], ['k', `x=${a}`]])}$ 이 $x=${a}$ 에서 연속일 때, 상수 $k$ 의 값을 구하시오.`,
          [r`분자를 인수분해하면 $${poly(num)}=(x${sg(-a)})(x${sg(m)})$`,
            r`$\displaystyle\lim_{x\to ${a}}f(x)=\lim_{x\to ${a}}(x${sg(m)})=${a + m}$`,
            r`연속이므로 $k=${k}$`], `${k}`);
      },
      () => { // 무리식
        const s = R(1, 4), a = R(-3, 3), c = s * s - a;
        const f = x => (Math.sqrt(x + c) - s) / (x - a);
        near(f(a + 1e-6), 1 / (2 * s), 'sqrt'); near(f(a - 1e-6), 1 / (2 * s), 'sqrt-');
        const inner = c === 0 ? 'x' : `x${sg(c)}`;
        return mk(r`함수 $f(x)=${cases([[r`\dfrac{\sqrt{${inner}}-${s}}{x${sg(-a)}}`, `x\\ne ${a}`], ['k', `x=${a}`]])}$ 이 $x=${a}$ 에서 연속일 때, 상수 $k$ 의 값을 구하시오.`,
          [r`분모·분자에 $\sqrt{${inner}}+${s}$ 를 곱하면 $\dfrac{(${inner})-${s * s}}{(x${sg(-a)})(\sqrt{${inner}}+${s})}=\dfrac{1}{\sqrt{${inner}}+${s}}$`,
            r`$x\to ${a}$ 일 때 극한값 $=\dfrac{1}{\sqrt{${a + c}}+${s}}=\dfrac{1}{${2 * s}}$`,
            r`연속이므로 $k=\dfrac{1}{${2 * s}}$`], r`\dfrac{1}{${2 * s}}`);
      },
      () => { // a+b 구하기
        const c = nz(-3, 3), d = R(-4, 4), A = d - 2 * c, B = -c * c - A * c;
        eq(c * c + A * c + B, 0, 'num0'); eq(2 * c + A, d, 'lim');
        return mk(r`함수 $f(x)=${cases([[r`\dfrac{x^{2}+ax+b}{x${sg(-c)}}`, `x\\ne ${c}`], [`${d}`, `x=${c}`]])}$ 이 $x=${c}$ 에서 연속일 때, 상수 $a,\ b$ 에 대하여 $a+b$ 의 값을 구하시오.`,
          [r`$x\to ${c}$ 일 때 분모 $\to 0$ 이므로 극한이 존재하려면 분자 $\to 0$: $${c * c}${sg(c)}a+b=0$ …①`,
            r`①에서 $x^{2}+ax+b=(x${sg(-c)})(x+\alpha)$ 꼴이므로 극한값 $=${c}+\alpha=${2 * c}+a=${d}$ 에서 $a=${A}$`,
            r`①에 대입하면 $b=${B}$, 따라서 $a+b=${A + B}$`], `${A + B}`);
      }
    ],
    3: [
      () => { // 세 조각, a+b
        const p = R(-3, 0), q = p + R(1, 4), u1 = nz(-3, 3), v = nz(-3, 3), w = R(-5, 5), u3 = nz(-3, 3);
        const A = v * p + w - u1 * p, B = v * q + w - u3 * q;
        eq(u1 * p + A, v * p + w, 'p'); eq(v * q + w, u3 * q + B, 'q');
        return mk(r`함수 $f(x)=${cases([[`${term(u1)}+a`, `x\\lt ${p}`], [poly([v, w]), `${p}\\le x\\lt ${q}`], [`${term(u3)}+b`, `x\\ge ${q}`]])}$ 이 실수 전체에서 연속일 때, $a+b$ 의 값을 구하시오.`,
          [r`경계 $x=${p}$ 에서: $${u1}\times ${par(p)}+a=${v}\times ${par(p)}${sg(w)}$, 즉 $a=${A}$`,
            r`경계 $x=${q}$ 에서: $${v}\times ${par(q)}${sg(w)}=${u3}\times ${par(q)}+b$, 즉 $b=${B}$`,
            r`따라서 $a+b=${A + B}$`], `${A + B}`);
      },
      () => { // f/(x-a) 극한
        const a = nz(-4, 4), k = nz(-6, 6), ans = F(k, 2 * a);
        return mk(r`함수 $f(x)$ 가 $x=${a}$ 에서 연속이고 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)}{x${sg(-a)}}=${k}$ 일 때, $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)}{x^{2}-${a * a}}$ 의 값을 구하시오.`,
          [r`$x\to ${a}$ 일 때 분모 $\to 0$ 이고 극한이 존재하므로 $f(${a})=0$ 입니다(연속이므로 $\lim f(x)=f(${a})$).`,
            r`$\dfrac{f(x)}{x^{2}-${a * a}}=\dfrac{f(x)}{x${sg(-a)}}\times\dfrac{1}{x${sg(a)}}$`,
            r`따라서 $${k}\times\dfrac{1}{${a}${sg(a)}}=${ftex(ans)}$`], ftex(ans));
      },
      () => { // 부호 함수 × 이차함수
        const c = R(-3, 3), A = R(-5, 5), B = -c * c - A * c; let d = R(-4, 4); if (d === c) d = c + 1;
        const e = d * d + A * d + B; eq(c * c + A * c + B, 0, 'gc');
        return mk(r`함수 $f(x)=${cases([['1', `x\\ge ${c}`], ['-1', `x\\lt ${c}`]])}$ 과 이차함수 $g(x)=x^{2}+ax+b$ 에 대하여 $f(x)g(x)$ 가 실수 전체에서 연속이고 $g(${d})=${e}$ 일 때, $a+b$ 의 값을 구하시오.`,
          [r`$x=${c}$ 에서 $f(x)g(x)$ 가 연속이려면 $\lim_{x\to ${c}-}=-g(${c})$ 와 $\lim_{x\to ${c}+}=g(${c})$ 가 같아야 하므로 $g(${c})=0$`,
            r`$g(${c})=0$: $${c * c}${sg(c)}a+b=0$ …①, $g(${d})=${e}$: $${d * d}${sg(d)}a+b=${e}$ …②`,
            r`①, ②를 연립하면 $a=${A},\ b=${B}$, 따라서 $a+b=${A + B}$`], `${A + B}`);
      }
    ]
  };

  /* ═══════════════ 1. 연속함수의 성질 ═══════════════ */
  const S1 = {
    1: [
      () => { // 연속함수의 연산
        const a = R(-3, 3), p = nz(-6, 6), q = nz(-6, 6), op = R(0, 3);
        let tex, val, ans, why;
        if (op === 0) { tex = r`f(x)+g(x)`; val = p + q; ans = `${val}`; why = r`$${par(p)}+${par(q)}=${val}$`; }
        else if (op === 1) { tex = r`f(x)g(x)`; val = p * q; ans = `${val}`; why = r`$${par(p)}\times ${par(q)}=${val}$`; }
        else if (op === 2) { tex = r`2f(x)-g(x)`; val = 2 * p - q; ans = `${val}`; why = r`$2\times ${par(p)}-${par(q)}=${val}$`; }
        else { tex = r`\dfrac{f(x)}{g(x)}`; ans = ftex(F(p, q)); why = r`$\dfrac{${p}}{${par(q)}}=${ans}$`; }
        return mk(r`두 함수 $f(x),\ g(x)$ 가 $x=${a}$ 에서 연속이고 $f(${a})=${p},\ g(${a})=${q}$ 일 때, $\displaystyle\lim_{x\to ${a}}${tex}$ 의 값을 구하시오.`,
          [r`연속함수의 합·차·곱·몫(분모 $\ne 0$)은 연속이므로 극한값은 $x=${a}$ 에서의 함숫값과 같습니다.`, why], ans);
      },
      () => { // 불연속인 점
        let s = nz(-5, 5), t = nz(-5, 5); while (t === s) t = nz(-5, 5);
        let k = R(-5, 5); while (k === -s || k === -t) k = R(-5, 5);
        const lo = Math.min(s, t), hi = Math.max(s, t);
        return mk(r`함수 $f(x)=\dfrac{x${sg(k)}}{${poly([1, -(s + t), s * t])}}$ 가 정의되지 않아 연속이 아닌 $x$ 의 값을 모두 구하시오.`,
          [r`분모가 $0$ 이 되는 $x$ 에서는 함숫값이 정의되지 않습니다.`, r`$${poly([1, -(s + t), s * t])}=(x${sg(-s)})(x${sg(-t)})=0$ 에서 $x=${lo},\ ${hi}$`],
          `x=${lo},\\ x=${hi}`);
      },
      () => { // √(mx+n) 연속 범위
        const m = pick([-3, -2, -1, 1, 2, 3]), n = R(-9, 9), b = F(-n, m);
        const ineq = m > 0 ? r`x\ge ${ftex(b)}` : r`x\le ${ftex(b)}`;
        return mk(r`함수 $f(x)=\sqrt{${poly([m, n])}}$ 이 연속인 $x$ 의 범위(정의역)를 구하시오.`,
          [r`무리함수는 근호 안이 $0$ 이상인 곳(정의역)에서 연속입니다.`, r`$${poly([m, n])}\ge 0$ 을 풀면 $${ineq}$`], ineq);
      }
    ],
    2: [
      () => { // 모든 실수에서 연속이 되는 정수 k 의 최솟값
        const m = nz(-4, 4), p = nz(-5, 5), q = R(-5, 5), kmin = m * m + 1;
        let br = null; for (let k = -60; k <= 60; k++) { if (4 * m * m - 4 * k < 0) { br = k; break; } }
        eq(br, kmin, 'kmin');
        return mk(r`함수 $f(x)=\dfrac{${poly([p, q])}}{x^{2}${sg(2 * m)}x+k}$ 가 실수 전체의 집합에서 연속이 되도록 하는 정수 $k$ 의 최솟값을 구하시오.`,
          [r`분모가 모든 실수 $x$ 에서 $0$ 이 아니어야 하므로 $x^{2}${sg(2 * m)}x+k=0$ 이 실근을 갖지 않아야 합니다.`,
            r`판별식 $D/4=${m * m}-k\lt 0$ 에서 $k\gt ${m * m}$`, r`따라서 정수 $k$ 의 최솟값은 $${kmin}$`], `${kmin}`);
      },
      () => { // f(x)g(x) 가 연속이 되는 t
        const a = R(-3, 3), m1 = nz(-3, 3), m2 = nz(-3, 3), p = R(-4, 4), q = R(-4, 4);
        const J = (m2 * a + q) - (m1 * a + p); if (J === 0) throw new Error('no jump');
        return mk(r`함수 $f(x)=${cases([[poly([m1, p]), `x\\lt ${a}`], [poly([m2, q]), `x\\ge ${a}`]])}$ 과 $g(x)=x+t$ 에 대하여 $f(x)g(x)$ 가 $x=${a}$ 에서 연속이 되도록 하는 상수 $t$ 의 값을 구하시오.`,
          [r`$f$ 는 $x=${a}$ 에서 좌극한 $${m1 * a + p}$, 우극한 $${m2 * a + q}$ 로 값이 달라 불연속입니다.`,
            r`$f(x)g(x)$ 가 연속이려면 $${m1 * a + p}\times g(${a})=${m2 * a + q}\times g(${a})$ 이므로 $g(${a})=0$`,
            r`$${a}+t=0$ 에서 $t=${-a}$`], `${-a}`);
      },
      () => { // √(x^2 - ...) 정의역
        let s = R(-6, 4), t = s + R(1, 6);
        return mk(r`함수 $f(x)=\sqrt{${poly([1, -(s + t), s * t])}}$ 이 연속인 $x$ 의 범위(정의역)를 구하시오.`,
          [r`근호 안이 $0$ 이상이어야 하므로 $${poly([1, -(s + t), s * t])}\ge 0$`, r`$(x${sg(-s)})(x${sg(-t)})\ge 0$ 에서 $x\le ${s}$ 또는 $x\ge ${t}$`],
          r`x\le ${s}\ \text{ 또는 }\ x\ge ${t}`);
      }
    ],
    3: [
      () => { // f + k g 가 연속
        const a = R(-3, 3), p = R(-3, 3), c = nz(-3, 3), k = nz(-4, 4), J = -k * c; // f 의 점프 = -k c
        const q = p + J, u = R(-3, 3);
        eq(J + k * c, 0, 'jump');
        return mk(r`두 함수 $f(x)=${cases([[`x${sg(p)}`, `x\\lt ${a}`], [`x${sg(q)}`, `x\\ge ${a}`]])},\ g(x)=${cases([[`${u}`, `x\\lt ${a}`], [`${u + c}`, `x\\ge ${a}`]])}$ 에 대하여 $f(x)+kg(x)$ 가 $x=${a}$ 에서 연속이 되도록 하는 상수 $k$ 의 값을 구하시오.`,
          [r`$f$ 의 점프(우극한 $-$ 좌극한) $=(${a + q})-(${a + p})=${J}$`, r`$g$ 의 점프 $=${u + c}-${par(u)}=${c}$`,
            r`$f+kg$ 의 점프 $=${J}+${c}k=0$ 이어야 하므로 $k=${k}$`], `${k}`);
      },
      () => { // 불연속점의 개수
        const b = R(-6, 6), c = R(-6, 9), D = b * b - 4 * c; const cnt = D > 0 ? 2 : D === 0 ? 1 : 0;
        const p = nz(-4, 4), q = R(-5, 5);
        let rr = 0; for (let x = -30; x <= 30; x += 0.5) { if (abs(x * x + b * x + c) < 1e-9) rr++; }
        if (D > 0 && Math.sqrt(D) % 1 === 0 && rr !== 2 && rr !== 1) throw new Error('count');
        return mk(r`함수 $f(x)=\dfrac{${poly([p, q])}}{${poly([1, b, c])}}$ 가 불연속인 점(분모가 $0$ 이 되어 정의되지 않는 점)의 개수를 구하시오.`,
          [r`분모 $${poly([1, b, c])}=0$ 의 서로 다른 실근의 개수가 불연속인 점의 개수입니다.`, r`판별식 $D=${b}^{2}-4\times ${par(c)}=${D}$ 이므로 ` + (D > 0 ? r`서로 다른 두 실근` : D === 0 ? r`중근(실근 1개)` : r`실근 없음`)],
          `${cnt}`);
      },
      () => { // 선형 f, g(a)=0
        const a = R(-3, 3), m = nz(-3, 3), p = R(-4, 4), n = R(-3, 3), q = R(-4, 4);
        const J = (n * a + q) - (m * a + p); if (J === 0) throw new Error('no jump');
        const A = R(-5, 5), B = -a * a - A * a; let d = R(-4, 4); if (d === a) d = a + 1;
        const e = d * d + A * d + B;
        return mk(r`함수 $f(x)=${cases([[poly([m, p]), `x\\lt ${a}`], [poly([n, q]), `x\\ge ${a}`]])}$ 과 이차함수 $g(x)=x^{2}+px+q$ 에 대하여 $f(x)g(x)$ 가 실수 전체에서 연속이고 $g(${d})=${e}$ 일 때, $g(0)$ 의 값을 구하시오. (단, $p,\ q$ 는 상수)`,
          [r`$f$ 는 $x=${a}$ 에서 불연속(점프 $=${J}\ne 0$)이므로 $f(x)g(x)$ 가 연속이려면 $g(${a})=0$`,
            r`$g(x)=(x${sg(-a)})(x+\beta)$ 로 놓으면 $g(${d})=(${d}${sg(-a)})(${d}+\beta)=${e}$`,
            r`$\beta=${B === 0 ? 0 : (-B) / a}$ 이므로 $g(x)=x^{2}+${A}x${sg(B)}$ 이고 $g(0)=${B}$`], `${B}`).q && (() => {
          if (a === 0) throw new Error('a=0');
          eq(A * a + a * a + B, 0, 'ga'); eq(d * d + A * d + B, e, 'gd');
          return mk(r`함수 $f(x)=${cases([[poly([m, p]), `x\\lt ${a}`], [poly([n, q]), `x\\ge ${a}`]])}$ 과 이차함수 $g(x)=x^{2}+px+q$ 에 대하여 $f(x)g(x)$ 가 실수 전체에서 연속이고 $g(${d})=${e}$ 일 때, $g(0)$ 의 값을 구하시오. (단, $p,\ q$ 는 상수)`,
            [r`$f$ 는 $x=${a}$ 에서 불연속(점프 $=${J}\ne 0$)이므로 $f(x)g(x)$ 가 연속이려면 $g(${a})=0$`,
              r`$g(${a})=0$: $${a * a}${sg(a)}p+q=0$ …①, $g(${d})=${e}$: $${d * d}${sg(d)}p+q=${e}$ …②`,
              r`①, ②를 연립하면 $p=${A},\ q=${B}$ 이므로 $g(0)=q=${B}$`], `${B}`);
        })();
      }
    ]
  };

  /* ═══════════════ 2. 사잇값 정리와 최대·최소 정리 ═══════════════ */
  const quadMaxMin = (p, q, lo, hi) => {
    const vals = [F(lo * lo + p * lo + q), F(hi * hi + p * hi + q)];
    if (-p / 2 > lo && -p / 2 < hi) vals.push(F(4 * q - p * p, 4));
    let M = vals[0], m = vals[0];
    vals.forEach(v => { if (fv(v) > fv(M)) M = v; if (fv(v) < fv(m)) m = v; });
    return { M, m, vals };
  };
  const rootInterval = c => { // 정수 구간 (n,n+1) 에서의 부호 변화(단조 증가 가정)
    for (let n = -12; n < 12; n++) { const x = ev(c, n), y = ev(c, n + 1); if (x === 0 || y === 0) return null; if (x * y < 0) return n; }
    return null;
  };
  const S2 = {
    1: [
      () => { // x^3+ax+b
        const a = R(0, 5), b = R(-30, 30), c = [1, 0, a, b];
        const n = rootInterval(c); if (n === null) throw new Error('no interval');
        return mk(r`함수 $f(x)=${poly(c)}$ 는 실수 전체에서 연속이다. 방정식 $f(x)=0$ 이 열린구간 $(n,\ n+1)$ 에서 실근을 갖는다고 할 때, 정수 $n$ 의 값을 구하시오.`,
          [r`$f(${n})=${ev(c, n)},\ f(${n + 1})=${ev(c, n + 1)}$ 으로 부호가 서로 다릅니다.`,
            r`연속함수이므로 사잇값 정리에 의해 $(${n},\ ${n + 1})$ 에 $f(x)=0$ 인 실근이 있습니다. 따라서 $n=${n}$`], `${n}`);
      },
      () => { // 이차함수 최대·최소
        const p = R(-6, 6), q = R(-5, 5), lo = R(-4, 2), hi = lo + R(2, 5), { M, m } = quadMaxMin(p, q, lo, hi);
        const inside = -p / 2 > lo && -p / 2 < hi;
        let g = -1e9, l = 1e9; for (let x = lo; x <= hi + 1e-9; x += 0.25) { const v = x * x + p * x + q; g = Math.max(g, v); l = Math.min(l, v); }
        near(g, fv(M), 'max'); near(l, fv(m), 'min');
        return mk(r`닫힌구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${poly([1, p, q])}$ 의 최댓값과 최솟값을 구하시오.`,
          [r`$f$ 는 닫힌구간에서 연속이므로 최대·최소가 존재하고, 꼭짓점의 $x$ 좌표는 $x=${ftex(F(-p, 2))}$ 입니다.`,
            inside ? r`꼭짓점이 구간 안에 있으므로 꼭짓점과 양 끝점의 함숫값 $f(${lo})=${lo * lo + p * lo + q},\ f(${hi})=${hi * hi + p * hi + q},\ f(${ftex(F(-p, 2))})=${ftex(F(4 * q - p * p, 4))}$ 를 비교합니다.` : r`꼭짓점이 구간 밖에 있으므로 양 끝점의 함숫값 $f(${lo})=${lo * lo + p * lo + q},\ f(${hi})=${hi * hi + p * hi + q}$ 를 비교합니다.`],
          r`\text{최댓값 }${ftex(M)},\ \text{최솟값 }${ftex(m)}`);
      },
      () => { // f(x)=k 가 (a,b) 에서 반드시 실근을 갖는 정수 k 의 개수
        const a = R(-3, 2), b = a + R(1, 4); let p = R(-8, 8), q = R(-8, 8); if (abs(p - q) < 3) q = p + 4;
        const cnt = abs(p - q) - 1, lo = Math.min(p, q), hi = Math.max(p, q);
        let c2 = 0; for (let k = lo - 3; k <= hi + 3; k++) if (k > lo && k < hi) c2++;
        eq(c2, cnt, 'cnt');
        return mk(r`연속함수 $f(x)$ 가 $f(${a})=${p},\ f(${b})=${q}$ 를 만족시킨다. 방정식 $f(x)=k$ 가 열린구간 $(${a},\ ${b})$ 에서 반드시 실근을 갖는 정수 $k$ 의 개수를 구하시오.`,
          [r`사잇값 정리에 의해 $f(${a})$ 와 $f(${b})$ 사이의 모든 값 $k$ 에 대해 실근이 존재합니다.`,
            r`$${lo}\lt k\lt ${hi}$ 인 정수 $k$ 는 $${lo + 1},\ \ldots,\ ${hi - 1}$ 이므로 $${cnt}$ 개`], `${cnt}`);
      }
    ],
    2: [
      () => { // 단조 삼차함수 실근 구간
        const p = R(-3, 3), q = Math.ceil(p * p / 3) + R(0, 4), rr = R(-25, 25), c = [1, p, q, rr];
        if (4 * p * p - 12 * q > 0) throw new Error('not monotone');
        const n = rootInterval(c); if (n === null) throw new Error('no interval');
        return mk(r`함수 $f(x)=${poly(c)}$ 에 대하여 방정식 $f(x)=0$ 이 열린구간 $(n,\ n+1)$ 에서 실근을 갖는다. 정수 $n$ 의 값을 구하시오.`,
          [r`$f(${n})=${ev(c, n)},\ f(${n + 1})=${ev(c, n + 1)}$ 이므로 $f(${n})f(${n + 1})\lt 0$`,
            r`다항함수는 연속이므로 사잇값 정리에 의해 $(${n},\ ${n + 1})$ 에 실근이 있습니다. 따라서 $n=${n}$`], `${n}`);
      },
      () => { // [0,4] 에서 최솟값이 m 일 때 q
        const pp = R(1, 3), m = R(-8, 3), q = m + pp * pp;
        let l = 1e9; for (let x = 0; x <= 4 + 1e-9; x += 0.25) l = Math.min(l, x * x - 2 * pp * x + q);
        near(l, m, 'min');
        return mk(r`닫힌구간 $[0,\ 4]$ 에서 이차함수 $f(x)=x^{2}-${2 * pp}x+q$ 의 최솟값이 $${m}$ 일 때, 상수 $q$ 의 값을 구하시오.`,
          [r`$f(x)=(x-${pp})^{2}+q-${pp * pp}$ 이고 꼭짓점 $x=${pp}$ 가 구간 $[0,\ 4]$ 안에 있으므로 최솟값은 $q-${pp * pp}$`,
            r`$q-${pp * pp}=${m}$ 에서 $q=${q}$`], `${q}`);
      },
      () => { // 세 점 값 → 최소 실근 개수
        const a = R(-4, 0), b = a + R(1, 3), c = b + R(1, 3);
        const v = [nz(-8, 8), nz(-8, 8), nz(-8, 8)];
        let cnt = 0; for (let i = 0; i < 2; i++) if (v[i] * v[i + 1] < 0) cnt++;
        return mk(r`실수 전체에서 연속인 함수 $f(x)$ 가 $f(${a})=${v[0]},\ f(${b})=${v[1]},\ f(${c})=${v[2]}$ 를 만족시킬 때, 방정식 $f(x)=0$ 은 구간 $(${a},\ ${c})$ 에서 적어도 몇 개의 실근을 갖는가?`,
          [r`이웃한 두 점에서 함숫값의 부호가 서로 다르면 그 사이에 반드시 실근이 하나 이상 있습니다.`,
            r`$f(${a})f(${b})${v[0] * v[1] < 0 ? '\\lt' : '\\gt'}0,\\ f(${b})f(${c})${v[1] * v[2] < 0 ? '\\lt' : '\\gt'}0$ 이므로 적어도 $${cnt}$ 개`], `${cnt}`);
      }
    ],
    3: [
      () => { // 삼차함수 최대·최소
        let s, t; do { s = R(-4, 3); t = s + 2 * R(1, 2); } while (s === t);
        const u = (s + t) / 2, rr = R(-6, 6), c = [1, -3 * u, 3 * s * t, rr];
        const lo = s - R(1, 3), hi = t + R(1, 3);
        const cand = [lo, hi, s, t].map(x => ev(c, x)); const M = Math.max(...cand), m = Math.min(...cand);
        let g = -1e9, l = 1e9; for (let x = lo; x <= hi + 1e-9; x += 0.01) { const v = ev(c, x); g = Math.max(g, v); l = Math.min(l, v); }
        near(g, M, 'M'); near(l, m, 'm');
        return mk(r`닫힌구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${poly(c)}$ 의 최댓값과 최솟값의 합을 구하시오.`,
          [r`$f'(x)=${poly([3, -6 * u, 3 * s * t])}=3(x${sg(-s)})(x${sg(-t)})$ 이므로 극값 후보는 $x=${s},\ ${t}$`,
            r`$f(${lo})=${ev(c, lo)},\ f(${s})=${ev(c, s)},\ f(${t})=${ev(c, t)},\ f(${hi})=${ev(c, hi)}$ 를 비교하면 최댓값 $${M}$, 최솟값 $${m}$`,
            r`따라서 합은 $${M + m}$`], `${M + m}`);
      },
      () => { // f(x)=k 가 서로 다른 세 실근
        let s, t, cnt, c; for (let tr = 0; tr < 50; tr++) {
          s = R(-4, 2); t = s + 2 * R(1, 3); const u = (s + t) / 2, rr = R(-6, 6); c = [1, -3 * u, 3 * s * t, rr];
          cnt = ev(c, s) - ev(c, t) - 1; if (cnt >= 1 && cnt <= 40) break; cnt = -1;
        }
        if (cnt < 1) throw new Error('cnt');
        const rootsAt = k => { let n = 0, prev = ev(c, -30) - k; for (let x = -29.98; x <= 30; x += 0.02) { const v = ev(c, x) - k; if (prev * v < 0) n++; prev = v; } return n; };
        const hiK = ev(c, s), loK = ev(c, t);
        if (rootsAt(loK + 1) !== 3 || rootsAt(hiK - 1) !== 3 || rootsAt(loK - 1) !== 1 || rootsAt(hiK + 1) !== 1) throw new Error('roots');
        return mk(r`삼차함수 $f(x)=${poly(c)}$ 에 대하여 방정식 $f(x)=k$ 가 서로 다른 세 실근을 갖도록 하는 정수 $k$ 의 개수를 구하시오.`,
          [r`$f'(x)=3(x${sg(-s)})(x${sg(-t)})$ 이므로 $x=${s}$ 에서 극대, $x=${t}$ 에서 극소이고 극댓값 $${hiK}$, 극솟값 $${loK}$`,
            r`$y=f(x)$ 와 $y=k$ 가 세 점에서 만나려면 $${loK}\lt k\lt ${hiK}$`, r`정수 $k$ 는 $${cnt}$ 개`], `${cnt}`);
      },
      () => { // 네 점 값 → 최소 실근 개수
        const a = R(-5, -1), b = a + R(1, 3), c = b + R(1, 3), d = c + R(1, 3);
        const v = [nz(-7, 7), nz(-7, 7), nz(-7, 7), nz(-7, 7)];
        let cnt = 0; for (let i = 0; i < 3; i++) if (v[i] * v[i + 1] < 0) cnt++;
        if (cnt === 0) throw new Error('trivial');
        const sgn = (x, y) => (x * y < 0 ? '\\lt' : '\\gt');
        return mk(r`연속함수 $f(x)$ 가 $f(${a})=${v[0]},\ f(${b})=${v[1]},\ f(${c})=${v[2]},\ f(${d})=${v[3]}$ 을 만족시킬 때, 방정식 $f(x)=0$ 은 구간 $(${a},\ ${d})$ 에서 적어도 몇 개의 실근을 갖는가?`,
          [r`이웃한 점에서 $f$ 의 값의 곱을 살펴봅니다: $f(${a})f(${b})${sgn(v[0], v[1])}0,\ f(${b})f(${c})${sgn(v[1], v[2])}0,\ f(${c})f(${d})${sgn(v[2], v[3])}0$`,
            r`곱이 음수인 구간마다 실근이 하나 이상 있으므로 적어도 $${cnt}$ 개`], `${cnt}`);
      }
    ]
  };

  G.contin = [S0, S1, S2];
})();

/* 고2 미적분Ⅰ · 미분계수와 도함수 문제 생성기 (GEN.deriv)
   0 평균변화율과 미분계수 / 1 미분가능성과 연속 / 2 도함수와 미분법 / 3 접선의 방정식
   level 1=기초, 2=응용, 3=심화. 모든 정답은 수치미분 등으로 다시 검산하고, 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, ftex, poly, ev, pmul, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const pd = c => c.slice(0, -1).map((a, i) => a * (c.length - 1 - i));            // 도함수 계수 (높은 차수부터)
  const near = (a, b, w) => { if (!(abs(a - b) <= 1e-3 * Math.max(1, abs(b)))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqN = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const nd = (f, a) => (f(a + 1e-5) - f(a - 1e-5)) / 2e-5;                          // 수치미분
  const ang = v => (v < 0 ? `(${v})` : `${v}`);
  const sgnT = n => (n < 0 ? `-${-n}` : `+${n}`);
  const mk = (q, steps, ans) => ({ q, a: sol(steps, ans) });
  const rc = (deg, lo, hi) => {                                                        // 임의의 다항식 (최고차 계수 ≠ 0)
    const c = [nz(-3, 3)];
    for (let i = 1; i <= deg; i++) c.push(R(lo, hi));
    return c;
  };
  const fx = c => `f(x)=${poly(c)}`;
  const lineT = (m, n) => `y=${poly([m, n])}`;
  const cases = (up, ul, lo, ll) => `\\begin{cases}${up} & (${ul})\\\\ ${lo} & (${ll})\\end{cases}`;
  const CIRC = ['①', '②', '③', '④'];
  const fr = (a, b) => ftex(F(a, b));
  const g = window.GEN;
  g.deriv = [];

  /* ═══════════════ 0. 평균변화율과 미분계수 ═══════════════ */
  const S0 = {
    1: [
      () => {
        const c = [nz(-3, 3), R(-5, 5), R(-6, 6)], p = R(-3, 1), q = p + R(1, 4);
        const v = (ev(c, q) - ev(c, p)) / (q - p);
        eqN(v, c[0] * (p + q) + c[1], 'S0L1a');
        return mk(r`함수 $${fx(c)}$ 에서 $x=${p}$ 에서 $x=${q}$ 까지의 평균변화율을 구하시오.`,
          [r`평균변화율 $=\dfrac{f(${q})-f(${p})}{${q}-${ang(p)}}$`, r`$f(${q})=${ev(c, q)},\ f(${p})=${ev(c, p)}$ 이므로 $\dfrac{${ev(c, q)}-${ang(ev(c, p))}}{${q - p}}=${v}$`], `${v}`);
      },
      () => {
        const c = [nz(-3, 3), R(-5, 5), R(-6, 6)], a = R(-3, 3);
        const v = 2 * c[0] * a + c[1];
        near(nd(x => ev(c, x), a), v, 'S0L1b');
        return mk(r`함수 $${fx(c)}$ 에 대하여 미분계수의 정의를 이용하여 $f'(${a})$ 의 값을 구하시오.`,
          [r`$f(${a}+h)-f(${a})=h\left(${2 * c[0] * a + c[1]}+${c[0] === 1 ? '' : (c[0] === -1 ? '-' : c[0])}h\right)$`, r`$f'(${a})=\displaystyle\lim_{h\to 0}\dfrac{f(${a}+h)-f(${a})}{h}=\lim_{h\to 0}\left(${2 * c[0] * a + c[1]}+${c[0] === 1 ? '' : (c[0] === -1 ? '-' : c[0])}h\right)=${v}$`], `${v}`);
      },
      () => {
        const c = [nz(-3, 3), R(-4, 4), R(-5, 5)], a = R(-3, 3);
        const v = 2 * c[0] * a + c[1];
        near(nd(x => ev(c, x), a), v, 'S0L1c');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-f(${a})}{x-${ang(a)}}$ 의 값을 구하시오.`,
          [r`이 극한은 $x=${a}$ 에서의 미분계수 $f'(${a})$ 의 정의입니다.`, r`$f(x)-f(${a})=(x-${ang(a)})\left(${c[0] === 1 ? '' : (c[0] === -1 ? '-' : c[0])}x${sgnT(c[0] * a + c[1])}\right)$ 이므로 극한값은 $${c[0]}\cdot${ang(a)}${sgnT(c[0] * a + c[1])}=${v}$`], `${v}`);
      },
    ],
    2: [
      () => {
        const c = rc(3, -4, 4), a = R(-2, 2), k = pick([2, 3, -2, -3, 4]);
        const fp = ev(pd(c), a), v = k * fp;
        near((ev(c, a + k * 1e-6) - ev(c, a)) / 1e-6, v, 'S0L2a');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $\displaystyle\lim_{h\to 0}\dfrac{f(${a}${sgnT(k)}h)-f(${a})}{h}$ 의 값을 구하시오.`,
          [r`$f'(x)=${poly(pd(c))}$ 이므로 $f'(${a})=${fp}$`, r`$\dfrac{f(${a}+${ang(k)}h)-f(${a})}{h}=${ang(k)}\cdot\dfrac{f(${a}+${ang(k)}h)-f(${a})}{${ang(k)}h}$ 이므로 극한값은 $${ang(k)}\cdot f'(${a})=${ang(k)}\cdot ${ang(fp)}=${v}$`], `${v}`);
      },
      () => {
        const c = rc(3, -4, 4), a = R(-2, 2), m = R(1, 3), n = R(1, 3);
        const fp = ev(pd(c), a), v = (m + n) * fp;
        near((ev(c, a + m * 1e-6) - ev(c, a - n * 1e-6)) / 1e-6, v, 'S0L2b');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $\displaystyle\lim_{h\to 0}\dfrac{f(${a}+${m}h)-f(${a}-${n}h)}{h}$ 의 값을 구하시오.`,
          [r`분자에 $f(${a})$ 를 더하고 빼면 $\dfrac{f(${a}+${m}h)-f(${a})}{h}+\dfrac{f(${a})-f(${a}-${n}h)}{h}$`, r`각각의 극한은 $${m}f'(${a}),\ ${n}f'(${a})$ 이므로 합은 $${m + n}f'(${a})$. $f'(${a})=${fp}$ 이므로 $${v}$`], `${v}`);
      },
      () => {
        const A = nz(-3, 3), B = R(-5, 5), C = R(-6, 6), p = R(-4, 2) * 2 - R(0, 0), q = p + 2 * R(1, 4);
        const c = [A, B, C], avg = (ev(c, q) - ev(c, p)) / (q - p), m = (p + q) / 2;
        near(2 * A * m + B, avg, 'S0L2c');
        return mk(r`함수 $${fx(c)}$ 에서 $x=${p}$ 에서 $x=${q}$ 까지의 평균변화율과 $x=m$ 에서의 미분계수가 같을 때, $m$ 의 값을 구하시오.`,
          [r`평균변화율 $=\dfrac{f(${q})-f(${p})}{${q - p}}=${avg}$`, r`$f'(x)=${poly(pd(c))}$ 이므로 $f'(m)=${A * 2}m${sgnT(B)}=${avg}$`, r`$m=${m}$`], `${m}`);
      },
    ],
    3: [
      () => {
        const c = rc(3, -3, 3), a = nz(-2, 2);
        const fa = ev(c, a), fp = ev(pd(c), a), v = fa - a * fp;
        near((1e-6 * fa - a * (ev(c, a + 1e-6) - fa)) / 1e-6, v, 'S0L3a');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $\displaystyle\lim_{x\to ${a}}\dfrac{x\,f(${a})-${ang(a)}\,f(x)}{x-${ang(a)}}$ 의 값을 구하시오.`,
          [r`분자를 $x f(${a})-${ang(a)}f(${a})-${ang(a)}\{f(x)-f(${a})\}$ 로 바꾸면 $\dfrac{(x-${ang(a)})f(${a})}{x-${ang(a)}}-${ang(a)}\cdot\dfrac{f(x)-f(${a})}{x-${ang(a)}}$`, r`극한값은 $f(${a})-${ang(a)}f'(${a})$. $f(${a})=${fa},\ f'(${a})=${fp}$ 이므로 $${fa}-${ang(a)}\cdot ${ang(fp)}=${v}$`], `${v}`);
      },
      () => {
        const c = rc(3, -3, 3), a = nz(-2, 2);
        const fp = ev(pd(c), a), v = F(fp, 2 * a);
        near(nd(x => ev(c, x), a) / (2 * a), v.n / v.d, 'S0L3b');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-f(${a})}{x^{2}-${a * a}}$ 의 값을 구하시오.`,
          [r`$x^{2}-${a * a}=(x-${ang(a)})(x+${ang(a)})$ 이므로 $\dfrac{f(x)-f(${a})}{x-${ang(a)}}\cdot\dfrac{1}{x+${ang(a)}}$`, r`극한값은 $\dfrac{f'(${a})}{${2 * a}}$. $f'(${a})=${fp}$ 이므로 $${ftex(v)}$`], ftex(v));
      },
      () => {
        const a = R(-3, 3), b = R(-5, 5), p = 3 + 2 * a + b, q = 9 + 3 * a + b;
        const f = x => x ** 3 + a * x * x + b * x;
        near(nd(f, 1), p, 'S0L3c1'); near((f(3) - f(0)) / 3, q, 'S0L3c2');
        return mk(r`함수 $f(x)=x^{3}+ax^{2}+bx$ 에서 $x=1$ 에서의 미분계수가 $${p}$ 이고 $x=0$ 에서 $x=3$ 까지의 평균변화율이 $${q}$ 일 때, 상수 $a+b$ 의 값을 구하시오.`,
          [r`$f'(x)=3x^{2}+2ax+b$ 이므로 $f'(1)=3+2a+b=${p}$, 즉 $2a+b=${p - 3}$`, r`평균변화율 $\dfrac{f(3)-f(0)}{3}=\dfrac{27+9a+3b}{3}=9+3a+b=${q}$, 즉 $3a+b=${q - 9}$`, r`두 식을 빼면 $a=${q - 9 - (p - 3)},\ b=${p - 3 - 2 * (q - p - 6)}$`], `${a + b}`);
      },
    ],
  };

  /* ═══════════════ 1. 미분가능성과 연속 ═══════════════ */
  const S1 = {
    1: [
      () => {
        const a = R(-3, 3), t = pick(['abs', 'sq', 'xabs']), k = nz(-3, 3), m = R(-3, 3);
        let f, expr, ok;
        if (t === 'abs') { f = x => k * abs(x - a); expr = `${k === 1 ? '' : (k === -1 ? '-' : k)}|x-${ang(a)}|`; ok = false; }
        else if (t === 'sq') { f = x => k * (x - a) ** 2 + m; expr = `${k === 1 ? '' : (k === -1 ? '-' : k)}(x-${ang(a)})^{2}${sgnT(m)}`; ok = true; }
        else { f = x => (x - a) * abs(x - a); expr = `(x-${ang(a)})|x-${ang(a)}|`; ok = true; }
        const L = (f(a) - f(a - 1e-6)) / 1e-6, Rt = (f(a + 1e-6) - f(a)) / 1e-6;
        if ((abs(L - Rt) < 1e-3) !== ok) throw new Error('S1L1a');
        const st = ok ? [r`$x=${a}$ 에서 좌미분계수와 우미분계수가 모두 $0$ 으로 같습니다.`] : [r`좌미분계수는 $${-k}$, 우미분계수는 $${k}$ 로 서로 다릅니다.`];
        return mk(r`함수 $f(x)=${expr}$ 는 $x=${a}$ 에서 미분가능한지 판별하시오. (미분가능하면 $f'(${a})$ 의 값도 쓰시오.)`, st,
          ok ? r`\text{미분가능하다},\ f'(${a})=0` : r`\text{미분가능하지 않다}`);
      },
      () => {
        const a = R(-3, 3), k = nz(1, 3);
        const opts = [r`f(x)=${k === 1 ? '' : k}|x-${ang(a)}|`, r`f(x)=${k === 1 ? '' : k}(x-${ang(a)})^{2}`, r`f(x)=(x-${ang(a)})^{3}`, r`f(x)=${k + 1}x${sgnT(a)}`];
        const idx = shuffle([0, 1, 2, 3]);
        const list = idx.map(i => opts[i]);
        const ans = idx.indexOf(0);
        return mk(r`다음 함수 중 $x=${a}$ 에서 연속이지만 미분가능하지 않은 것을 고르시오.<br>${list.map((t, i) => `${CIRC[i]} $${t}$`).join('　')}`,
          [r`절댓값 기호가 있는 $f(x)=${k === 1 ? '' : k}|x-${ang(a)}|$ 는 $x=${a}$ 에서 꺾여서 좌미분계수 $${-k}$, 우미분계수 $${k}$ 가 다릅니다.`, r`나머지는 모두 다항함수이므로 미분가능합니다.`], `\\text{${CIRC[ans]}}`);
      },
      () => {
        const a = R(-3, 3), p = pick([1, 2, 3, -1, -2]), s = R(-5, 5), k = R(-6, 6);
        const kk = a * a + s - p * a;
        const f = x => (x < a ? p * x + kk : x * x + s);
        near(f(a - 1e-9), f(a), 'S1L1c');
        return mk(r`함수 $f(x)=${cases(poly([p, kk]).replace(String(kk), 'k') === '' ? '' : `${p === 1 ? '' : (p === -1 ? '-' : p)}x+k`, `x\\lt ${a}`, `x^{2}${sgnT(s)}`, `x\\ge ${a}`)}$ 가 $x=${a}$ 에서 연속일 때, 상수 $k$ 의 값을 구하시오.`,
          [r`$x=${a}$ 에서 연속이려면 $\displaystyle\lim_{x\to ${a}-}f(x)=\lim_{x\to ${a}+}f(x)=f(${a})$`, r`$${p}\cdot${ang(a)}+k=${a * a}${sgnT(s)}$ 이므로 $k=${kk}$`], `${kk}`);
      },
    ],
    2: [
      () => {
        const a = R(-3, 3), b = R(-5, 5), c = nz(-2, 2), p = 2 * c + a, q = c * c + a * c + b - p * c;
        if (p === 0) return null;
        const f = x => (x < c ? x * x + a * x + b : p * x + q);
        near(f(c - 1e-9), f(c + 1e-9), 'S1L2a1');
        near((f(c) - f(c - 1e-6)) / 1e-6, (f(c + 1e-6) - f(c)) / 1e-6, 'S1L2a2');
        return mk(r`함수 $f(x)=${cases(`x^{2}+ax+b`, `x\\lt ${c}`, poly([p, q]), `x\\ge ${c}`)}$ 가 $x=${c}$ 에서 미분가능할 때, 상수 $a+b$ 의 값을 구하시오.`,
          [r`미분가능하면 연속이므로 $${c * c}+${ang(c)}a+b=${p * c + q}$ ······ ①`, r`좌미분계수 $2\cdot ${ang(c)}+a$ 와 우미분계수 $${p}$ 가 같으므로 $a=${a}$`, r`①에 대입하면 $b=${b}$`], `${a + b}`);
      },
      () => {
        const a = R(-3, 3), b = R(-4, 4), c = -a * a - a * b;
        const f = x => (x * x + b * x + c) * abs(x - a);
        near((f(a) - f(a - 1e-6)) / 1e-6, (f(a + 1e-6) - f(a)) / 1e-6, 'S1L2b');
        return mk(r`함수 $f(x)=(x^{2}${sgnT(b).replace(/^\+1$/, '+1')}x+c)|x-${ang(a)}|$ 가 $x=${a}$ 에서 미분가능할 때, 상수 $c$ 의 값을 구하시오.`.replace(`x^{2}${sgnT(b)}x`, `x^{2}${b === 0 ? '' : (b === 1 ? '+' : (b === -1 ? '-' : sgnT(b)))}${b === 0 ? '' : 'x'}`),
          [r`$g(x)=x^{2}${b === 0 ? '' : sgnT(b) + 'x'}+c$ 라 하면 $x=${a}$ 의 좌우에서 $f(x)=\mp g(x)(x-${ang(a)})$ 이므로 좌·우미분계수는 $-g(${a}),\ g(${a})$`, r`두 값이 같으려면 $g(${a})=0$ 이어야 하므로 $${a * a}${b === 0 ? '' : sgnT(a * b)}+c=0$`], `${c}`);
      },
      () => {
        const t = pick(['2abs', '3abs', 'sq']);
        let ex, cnt, f;
        if (t === '2abs') { const a = R(-4, 4), b = a + R(1, 4); f = x => abs(x - a) + abs(x - b); ex = `|x-${ang(a)}|+|x-${ang(b)}|`; cnt = 2; }
        else if (t === '3abs') { const a = R(-4, 0), b = a + R(1, 3), c = b + R(1, 3); f = x => abs(x - a) + abs(x - b) + abs(x - c); ex = `|x-${ang(a)}|+|x-${ang(b)}|+|x-${ang(c)}|`; cnt = 3; }
        else { const a = R(-4, 3), b = a + R(1, 5); f = x => abs((x - a) * (x - b)); ex = `|(x-${ang(a)})(x-${ang(b)})|`; cnt = 2; }
        const pts = t === '2abs' ? ex.match(/-\(?-?\d+\)?/g) : null;
        const roots = [];
        for (let x = -10; x <= 10; x++) { const L = (f(x) - f(x - 1e-6)) / 1e-6, Rt = (f(x + 1e-6) - f(x)) / 1e-6; if (abs(L - Rt) > 1e-2) roots.push(x); }
        if (roots.length !== cnt) throw new Error('S1L2c ' + roots);
        return mk(r`함수 $f(x)=${ex}$ 가 미분가능하지 않은 $x$ 의 값의 개수를 구하시오.`,
          [r`절댓값 안의 식이 $0$ 이 되는 점에서 그래프가 꺾이므로 그 점에서 미분가능하지 않습니다.`, r`미분가능하지 않은 점: $x=${roots.join(',\\ ')}$`], `${cnt}`);
      },
    ],
    3: [
      () => {
        const a = R(-2, 2), b = R(-3, 3), c = nz(-2, 2);
        const R3 = x => x ** 3 + (3 * c * c * 0 + 0) * x;           // 자리 표시 (실제 식은 아래에서 구성)
        const p = 2 * a * c + b - 3 * c * c, q = a * c * c + b * c - c ** 3 - p * c;
        const f = x => (x < c ? a * x * x + b * x : x ** 3 + p * x + q);
        near(f(c - 1e-9), f(c + 1e-9), 'S1L3a1');
        near((f(c) - f(c - 1e-6)) / 1e-6, (f(c + 1e-6) - f(c)) / 1e-6, 'S1L3a2');
        return mk(r`함수 $f(x)=${cases(`ax^{2}+bx`, `x\\lt ${c}`, `x^{3}${p === 0 ? '' : (p === 1 ? '+x' : (p === -1 ? '-x' : sgnT(p) + 'x'))}${q === 0 ? '' : sgnT(q)}`, `x\\ge ${c}`)}$ 가 $x=${c}$ 에서 미분가능할 때, 상수 $a+b$ 의 값을 구하시오.`,
          [r`연속: $${a * c * c + b * c === 0 ? '' : ''}${c * c}a${sgnT(c)}b=${c ** 3 + p * c + q}$ ······ ①`, r`미분계수: $${2 * c}a+b=${3 * c * c + p}$ ······ ②`, r`①, ②를 연립하면 $a=${a},\ b=${b}$`], `${a + b}`);
      },
      () => {
        const a = R(-3, 3), m = R(-5, 5), n = nz(-4, 4), mult = pick([1, 2]);
        const v = mult === 1 ? m + n * a : 2 * a * m + a * a * n;
        const fa = m, fpa = n;
        near(mult === 1 ? fa + a * fpa : 2 * a * fa + a * a * fpa, v, 'S1L3b');
        const gname = mult === 1 ? 'x\\,f(x)' : 'x^{2}f(x)';
        return mk(r`다항함수 $f(x)$ 가 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-${ang(m)}}{x-${ang(a)}}=${n}$ 을 만족시킨다. $g(x)=${gname}$ 일 때, $g'(${a})$ 의 값을 구하시오.`,
          [r`다항함수이므로 $f(${a})=${m}$, $f'(${a})=${n}$ 입니다.`, mult === 1 ? r`$g'(x)=f(x)+x\,f'(x)$ 이므로 $g'(${a})=${m}+${ang(a)}\cdot ${ang(n)}=${v}$` : r`$g'(x)=2x\,f(x)+x^{2}f'(x)$ 이므로 $g'(${a})=2\cdot ${ang(a)}\cdot ${ang(m)}+${a * a}\cdot ${ang(n)}=${v}$`], `${v}`);
      },
      () => {
        let roots = [], mult = [];
        const pat = pick([[1, 1, 1], [2, 1, 1], [1, 2, 1], [3, 1, 1], [2, 2, 1], [1, 1, 2]]);
        const base = shuffle([-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3);
        const f = x => { let v = 1; base.forEach((b, i) => { v *= (x - b) ** pat[i]; }); return abs(v); };
        const cnt = pat.filter(m => m === 1).length;
        const bad = [];
        base.forEach(b => { const h = 1e-4, L = (f(b) - f(b - h)) / h, Rt = (f(b + h) - f(b)) / h; if (abs(L - Rt) > 0.05) bad.push(b); });
        if (bad.length !== cnt) throw new Error('S1L3c ' + bad + ' ' + cnt);
        const ex = base.map((b, i) => `(x${b < 0 ? '+' + (-b) : (b === 0 ? '' : '-' + b)})`.replace('(x)', 'x') + (pat[i] > 1 ? `^{${pat[i]}}` : '')).join('');
        return mk(r`함수 $f(x)=\left|${ex}\right|$ 가 미분가능하지 않은 $x$ 의 값의 개수를 구하시오.`,
          [r`다항식 $${ex}$ 의 근에서 그래프가 꺾이는 것은 <b>중근이 아닌</b>(근의 중복도가 $1$ 인) 근에서만이고, 중복도가 $2$ 이상이면 접하거나 부드럽게 지나므로 미분가능합니다.`, r`중복도가 $1$ 인 근: $${base.filter((b, i) => pat[i] === 1).join(',\ ')}$`], `${cnt}`);
      },
    ],
  };

  /* ═══════════════ 2. 도함수와 미분법 ═══════════════ */
  const S2 = {
    1: [
      () => {
        const c = rc(3, -6, 6), d = pd(c);
        return mk(r`함수 $${fx(c)}$ 의 도함수 $f'(x)$ 를 구하시오.`,
          [r`$(x^{n})'=nx^{n-1}$, 상수의 미분은 $0$ 임을 항마다 적용합니다.`, r`$f'(x)=${poly(d)}$`], `f'(x)=${poly(d)}`);
      },
      () => {
        const c = rc(3, -5, 5), a = R(-3, 3), d = pd(c), v = ev(d, a);
        near(nd(x => ev(c, x), a), v, 'S2L1b');
        return mk(r`함수 $${fx(c)}$ 에 대하여 $f'(${a})$ 의 값을 구하시오.`,
          [r`$f'(x)=${poly(d)}$`, r`$f'(${a})=${v}$`], `${v}`);
      },
      () => {
        const p = R(-4, 4), q = R(-4, 4), s = R(-4, 4), a = R(-2, 2);
        const c = pmul([1, p], [1, q, s]), d = pd(c), v = ev(d, a);
        near(nd(x => ev(c, x), a), v, 'S2L1c');
        const prod = (a + p) * 0 + ((1) * (a * a + q * a + s) + (a + p) * (2 * a + q));
        eqN(prod, v, 'S2L1c prod');
        return mk(r`함수 $f(x)=(x${sgnT(p)})(x^{2}${q === 0 ? '' : sgnT(q) + 'x'}${s === 0 ? '' : sgnT(s)})$ 에 대하여 $f'(${a})$ 의 값을 구하시오.`,
          [r`곱의 미분법 $\{g(x)h(x)\}'=g'(x)h(x)+g(x)h'(x)$ 를 이용합니다.`, r`$f'(x)=1\cdot(x^{2}${q === 0 ? '' : sgnT(q) + 'x'}${s === 0 ? '' : sgnT(s)})+(x${sgnT(p)})(2x${sgnT(q)})$`, r`$f'(${a})=${a * a + q * a + s}+${a + p}\cdot ${2 * a + q}=${v}$`], `${v}`);
      },
    ],
    2: [
      () => {
        const A = nz(-3, 3), B = R(-4, 4), C = nz(-3, 3), D = R(-4, 4), E = R(-4, 4), k = R(-2, 2);
        const c = pmul([A, B], [C, D, E]), d = pd(c), v = ev(d, k);
        near(nd(x => ev(c, x), k), v, 'S2L2a');
        const pr = A * ((C * k * k) + D * k + E) + (A * k + B) * (2 * C * k + D);
        eqN(pr, v, 'S2L2a prod');
        return mk(r`함수 $f(x)=(${poly([A, B])})(${poly([C, D, E])})$ 에 대하여 $f'(${k})$ 의 값을 구하시오.`,
          [r`$f'(x)=(${poly([A, B])})'(${poly([C, D, E])})+(${poly([A, B])})(${poly([C, D, E])})'$`, r`$f'(${k})=${A}\cdot ${ang(C * k * k + D * k + E)}+${ang(A * k + B)}\cdot ${ang(2 * C * k + D)}=${v}$`], `${v}`);
      },
      () => {
        const p = R(-3, 3), q = R(-3, 3), s = R(-3, 3), t = R(-3, 3), k = R(-2, 2);
        const c = pmul([1, p, q], [1, s, t]), d = pd(c), v = ev(d, k);
        near(nd(x => ev(c, x), k), v, 'S2L2b');
        const f1 = k * k + p * k + q, f2 = k * k + s * k + t, d1 = 2 * k + p, d2 = 2 * k + s;
        eqN(d1 * f2 + f1 * d2, v, 'S2L2b prod');
        return mk(r`함수 $f(x)=(${poly([1, p, q])})(${poly([1, s, t])})$ 에 대하여 $f'(${k})$ 의 값을 구하시오.`,
          [r`$f'(x)=(${poly([2, p])})(${poly([1, s, t])})+(${poly([1, p, q])})(${poly([2, s])})$`, r`$f'(${k})=${ang(d1)}\cdot ${ang(f2)}+${ang(f1)}\cdot ${ang(d2)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(-3, 3), b = R(-5, 5), p = 3 + 2 * a + b, q = 3 - 2 * a + b;
        near(nd(x => x ** 3 + a * x * x + b * x, 1), p, 'S2L2c');
        return mk(r`함수 $f(x)=x^{3}+ax^{2}+bx$ 에 대하여 $f'(1)=${p},\ f'(-1)=${q}$ 일 때, 상수 $a+b$ 의 값을 구하시오.`,
          [r`$f'(x)=3x^{2}+2ax+b$ 이므로 $f'(1)=3+2a+b=${p}$, $f'(-1)=3-2a+b=${q}$`, r`두 식을 더하면 $6+2b=${p + q}$ 에서 $b=${b}$, 빼면 $4a=${p - q}$ 에서 $a=${a}$`], `${a + b}`);
      },
    ],
    3: [
      () => {
        const a = R(-3, 3), b = R(-3, 3), c = R(-3, 3), k = R(-2, 2);
        const poly3 = pmul(pmul([1, a], [1, b]), [1, c]), v = ev(pd(poly3), k);
        near(nd(x => ev(poly3, x), k), v, 'S2L3a');
        const u = k + a, w = k + b, z = k + c;
        eqN(w * z + u * z + u * w, v, 'S2L3a prod');
        return mk(r`함수 $f(x)=(x${sgnT(a)})(x${sgnT(b)})(x${sgnT(c)})$ 에 대하여 $f'(${k})$ 의 값을 구하시오.`,
          [r`세 일차식의 곱의 미분은 $f'(x)=(x${sgnT(b)})(x${sgnT(c)})+(x${sgnT(a)})(x${sgnT(c)})+(x${sgnT(a)})(x${sgnT(b)})$`, r`$f'(${k})=${ang(w)}\cdot ${ang(z)}+${ang(u)}\cdot ${ang(z)}+${ang(u)}\cdot ${ang(w)}=${v}$`], `${v}`);
      },
      () => {
        const par = R(0, 1), p = R(-2, 1) * 2 + par, q = p + 2 * R(1, 3), cc = R(-5, 5), k = R(-2, 3);
        const a = -3 * (p + q) / 2, b = 3 * p * q;
        const f = x => x ** 3 + a * x * x + b * x + cc;
        near(nd(f, p), 0, 'S2L3b1'); near(nd(f, q), 0, 'S2L3b2');
        return mk(r`삼차함수 $f(x)=x^{3}+ax^{2}+bx+${cc}$ 에 대하여 $f'(${p})=f'(${q})=0$ 일 때, $f(${k})$ 의 값을 구하시오.`,
          [r`$f'(x)=3x^{2}+2ax+b$ 이고 $f'(x)=0$ 의 두 근이 $${p},\ ${q}$ 이므로 $f'(x)=3(x-${ang(p)})(x-${ang(q)})=3x^{2}${sgnT(-3 * (p + q))}x${sgnT(3 * p * q)}$`, r`$2a=${-3 * (p + q)},\ b=${3 * p * q}$ 이므로 $a=${a},\ b=${b}$`, r`$f(${k})=${ev([1, a, b, cc], k)}$`], `${ev([1, a, b, cc], k)}`);
      },
      () => {
        const t = R(-2, 2), b = R(-5, 5), s = 3 * t;
        const f = x => x ** 3 + s * x * x + b * x;
        const mn = b - 3 * t * t;
        let lo = 1e9; for (let x = -10; x <= 10; x += 0.001) lo = Math.min(lo, nd(f, x));
        near(lo, mn, 'S2L3c');
        return mk(r`함수 $f(x)=x^{3}${sgnT(s)}x^{2}${b === 0 ? '' : sgnT(b) + 'x'}$ 에 대하여 $f'(x)$ 의 최솟값을 구하시오.`,
          [r`$f'(x)=3x^{2}${sgnT(2 * s)}x${b === 0 ? '' : sgnT(b)}=3(x${sgnT(t)})^{2}${sgnT(b - 3 * t * t)}$`, r`$x=${-t}$ 일 때 최솟값 $${mn}$ 를 가집니다.`.replace('x=0', 'x=0')], `${mn}`);
      },
      () => {
        const kk = pick([2, 3]), a = nz(-2, 2), m = R(-4, 4), n = R(-4, 4);
        const v = kk * a ** (kk - 1) * m + a ** kk * n;
        return mk(r`다항함수 $g(x)$ 에 대하여 $g(${a})=${m},\ g'(${a})=${n}$ 이다. $f(x)=x^{${kk}}g(x)$ 일 때, $f'(${a})$ 의 값을 구하시오.`,
          [r`곱의 미분법에서 $f'(x)=${kk}x^{${kk - 1}}g(x)+x^{${kk}}g'(x)$`, r`$f'(${a})=${kk}\cdot ${ang(a)}^{${kk - 1}}\cdot ${ang(m)}+${ang(a)}^{${kk}}\cdot ${ang(n)}=${v}$`], `${v}`);
      },
    ],
  };

  /* ═══════════════ 3. 접선의 방정식 ═══════════════ */
  const S3 = {
    1: [
      () => {
        const c = rc(3, -4, 4), a = R(-2, 2), m = ev(pd(c), a);
        near(nd(x => ev(c, x), a), m, 'S3L1a');
        return mk(r`곡선 $y=${poly(c)}$ 위의 점 $(${a},\ ${ev(c, a)})$ 에서의 접선의 기울기를 구하시오.`,
          [r`접선의 기울기는 접점에서의 미분계수입니다. $y'=${poly(pd(c))}$`, r`$x=${a}$ 일 때 $y'=${m}$`], `${m}`);
      },
      () => {
        const c = rc(2 + R(0, 1), -3, 3), a = R(-2, 2), m = ev(pd(c), a), fa = ev(c, a), n = fa - m * a;
        if (m === 0) return null;
        const f = x => ev(c, x);
        near(nd(f, a), m, 'S3L1b');
        return mk(r`곡선 $y=${poly(c)}$ 위의 점 $(${a},\ ${fa})$ 에서의 접선의 방정식을 구하시오.`,
          [r`$y'=${poly(pd(c))}$ 이므로 접선의 기울기는 $y'(${a})=${m}$`, r`$y-${ang(fa)}=${ang(m)}(x-${ang(a)})$ 이므로 $${lineT(m, n)}$`], lineT(m, n));
      },
      () => {
        const A = pick([1, 2, 3]), b = R(-4, 4), c = R(-4, 4), t = R(-3, 3), m = 2 * A * t + b;
        return mk(r`곡선 $y=${poly([A, b, c])}$ 위의 점에서의 접선의 기울기가 $${m}$ 일 때, 그 접점의 $x$ 좌표를 구하시오.`,
          [r`$y'=${poly([2 * A, b])}$ 이므로 $${poly([2 * A, b])}=${m}$`, r`$x=${t}$`], `${t}`);
      },
    ],
    2: [
      () => {
        const s = R(-2, 2), p = 3 * s, q = R(-4, 4), t1 = R(-3, 3), t2 = -2 * s - t1;
        if (t1 === t2) return null;
        const f = x => x ** 3 + p * x * x + q * x, fp = x => 3 * x * x + 2 * p * x + q;
        const m = fp(t1); eqN(fp(t2), m, 'S3L2a');
        const i1 = f(t1) - t1 * fp(t1), i2 = f(t2) - t2 * fp(t2), v = i1 + i2;
        return mk(r`곡선 $y=x^{3}${sgnT(p)}x^{2}${q === 0 ? '' : sgnT(q) + 'x'}$ 에 접하고 기울기가 $${m}$ 인 직선은 두 개이다. 이 두 직선의 $y$ 절편의 합을 구하시오.`,
          [r`$y'=3x^{2}${sgnT(2 * p)}x${sgnT(q)}=${m}$ 에서 $x=${Math.min(t1, t2)}$ 또는 $x=${Math.max(t1, t2)}$`, r`접점 $x=t$ 에서의 접선의 $y$ 절편은 $f(t)-t\,f'(t)$ 이므로 $${i1}$ 와 $${i2}$`, r`합은 $${v}$`], `${v}`);
      },
      () => {
        const A = pick([1, 2]), p0 = R(-3, 2) * 2, t1 = p0 / 2 * 0 + R(-3, 3), t2 = t1 + 2 * R(1, 3);
        const p = (t1 + t2) / 2, q = A * t1 * t2;
        const slope = 2 * A * t1 * 2 * A * t2;
        eqN(slope, 4 * A * q, 'S3L2b');
        return mk(r`점 $(${p},\ ${q})$ 에서 곡선 $y=${A === 1 ? '' : A}x^{2}$ 에 그은 두 접선의 기울기의 곱을 구하시오.`,
          [r`접점을 $(t,\ ${A === 1 ? '' : A}t^{2})$ 이라 하면 접선: $y=${2 * A}t\,x-${A === 1 ? '' : A}t^{2}$`, r`점 $(${p},\ ${q})$ 를 지나므로 $${q}=${2 * A * p}t-${A === 1 ? '' : A}t^{2}$, 즉 $t^{2}${sgnT(-2 * p)}t${sgnT(q / A)}=0$ 에서 $t=${t1},\ ${t2}$`, r`기울기는 $${2 * A * t1},\ ${2 * A * t2}$ 이므로 곱은 $${slope}$`], `${slope}`);
      },
      () => {
        const A = pick([1, 2]), b = R(-4, 4), c = R(-4, 4), t = R(-3, 3), a2 = A * 2 * 0 + 0;
        const m = 2 * A * t + b, fa = A * t * t + b * t + c, n = fa - m * t;
        if (m === 0 || n === 0) return null;
        const area = F(n * n, 2 * abs(m));
        near(abs(n) * abs(n / m) / 2, area.n / area.d, 'S3L2c');
        return mk(r`곡선 $y=${poly([A, b, c])}$ 위의 점 $(${t},\ ${fa})$ 에서의 접선과 $x$ 축, $y$ 축으로 둘러싸인 삼각형의 넓이를 구하시오.`,
          [r`$y'=${poly([2 * A, b])}$ 이므로 기울기 $${m}$, 접선은 $${lineT(m, n)}$`, r`$y$ 절편 $${n}$, $x$ 절편 $${ftex(F(-n, m))}$ 이므로 넓이는 $\dfrac{1}{2}\cdot ${abs(n)}\cdot ${ftex(F(abs(n), abs(m)))}$`], ftex(area));
      },
    ],
    3: [
      () => {
        const p = R(-4, 4), q = R(-4, 4), t = R(-2, 2), s = -p - 2 * t;
        if (s === t) return null;
        const f = x => x ** 3 + p * x * x + q * x, fp = x => 3 * x * x + 2 * p * x + q;
        const L = x => fp(t) * (x - t) + f(t);
        eqN(f(s), L(s), 'S3L3a');
        return mk(r`곡선 $y=x^{3}${p === 0 ? '' : sgnT(p) + 'x^{2}'}${q === 0 ? '' : sgnT(q) + 'x'}$ 위의 점 $(${t},\ ${f(t)})$ 에서의 접선이 이 곡선과 다시 만나는 점의 $x$ 좌표를 구하시오.`,
          [r`접선과 곡선의 방정식에서 $f(x)-\{f'(${t})(x-${ang(t)})+f(${t})\}=(x-${ang(t)})^{2}(x-s)$ 꼴입니다(접점에서 중근).`, r`삼차방정식의 근과 계수의 관계에서 $${t}+${ang(t)}+s=${-p}$ 이므로 $s=${s}$`], `${s}`);
      },
      () => {
        const b = R(-4, 4), m = b + 2 * R(-3, 3), c = R(-4, 4);
        const d = b - m, n = c - d * d / 4;
        eqN(d % 2, 0, 'S3L3b');
        const lin = (m === 0 ? '' : (m === 1 ? '' : (m === -1 ? '-' : String(m))) + 'x') + (m === 0 ? '' : '+') + 'n';
        return mk(r`직선 $y=${lin}$ 이 곡선 $y=x^{2}${b === 0 ? '' : sgnT(b) + 'x'}${c === 0 ? '' : sgnT(c)}$ 에 접할 때, 상수 $n$ 의 값을 구하시오.`,
          [r`$x^{2}${b === 0 ? '' : sgnT(b) + 'x'}${c === 0 ? '' : sgnT(c)}=${lin}$ 에서 $x^{2}${d === 0 ? '' : sgnT(d) + 'x'}${c === 0 ? '' : sgnT(c)}-n=0$`, r`접하므로 판별식 $D=(${d})^{2}-4(${c}-n)=0$ 이고 $n=${n}$`], `${n}`);
      },
      () => {
        const b = R(-4, 4), c = R(-4, 4), t = R(-3, 3);
        const d = 4 * t + b, e = c - 2 * t * t;
        const f = x => x * x + b * x + c, h = x => -x * x + d * x + e;
        near(f(t), h(t), 'S3L3c1'); near(nd(f, t), nd(h, t), 'S3L3c2');
        return mk(r`두 곡선 $y=x^{2}${b === 0 ? '' : sgnT(b) + 'x'}${sgnT(c)}$, $y=-x^{2}+dx+e$ 가 $x=${t}$ 인 점에서 서로 접할 때, 상수 $d+e$ 의 값을 구하시오.`,
          [r`접점에서 함숫값이 같으므로 $${t * t + b * t + c}=${-t * t}+${ang(t)}d+e$ ······ ①`, r`접선의 기울기가 같으므로 $${2 * t + b}=${-2 * t}+d$ 에서 $d=${d}$`, r`①에 대입하면 $e=${e}$`], `${d + e}`);
      },
    ],
  };

  g.deriv = [S0, S1, S2, S3];
})();

/* 고2 미적분Ⅰ · 도함수의 활용 문제 생성기 (GEN.derivapp)
   0 증가·감소와 극값 / 1 함수의 그래프 / 2 최댓값과 최솟값 / 3 방정식·부등식에의 활용 / 4 속도와 가속도 */
(function () {
  const { r, R, pick, abs, sol, poly, fac } = window.H;
  const eq = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const ev = (c, x) => c.reduce((s, a) => s * x + a, 0);
  const dq = c => c.slice(0, -1).map((a, i) => a * (c.length - 1 - i));
  const P = c => poly(c);
  const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sgn = n => n < 0 ? `-${-n}` : `+${n}`;
  const sc = n => n === 0 ? '' : sgn(n);               // 상수항(0이면 생략)
  const cm = n => String(n);

  /* 3차함수: f'(x)=3a(x-p)(x-q), p<q, q-p 짝수 → 계수가 모두 정수 */
  const cubic = (a, p, q, d) => {
    const b = -3 * a * (p + q) / 2, c = 3 * a * p * q;
    if (!Number.isInteger(b)) throw new Error('parity');
    return [a, b, c, d];
  };
  const rndCubic = (as = [1, 2, -1, -2], pr = [-3, 1], gap = [1, 3]) => {
    const a = pick(as), p = R(pr[0], pr[1]), q = p + 2 * R(gap[0], gap[1]), d = R(-6, 6);
    const c = cubic(a, p, q, d);
    const fp = ev(c, p), fq = ev(c, q);
    // a>0: p 에서 극대, q 에서 극소 / a<0: p 에서 극소, q 에서 극대
    const mx = a > 0 ? { x: p, v: fp } : { x: q, v: fq };
    const mn = a > 0 ? { x: q, v: fq } : { x: p, v: fp };
    return { a, p, q, d, c, mx, mn };
  };
  const fprime = F => `${3 * F.a}${fac('x', F.p)}${fac('x', F.q)}`;
  const mm = (c, lo, hi) => {                         // 닫힌구간 최대·최소 (임계점은 정수)
    const d = dq(c), cand = [lo, hi];
    // d = 3a x^2 + 2b x + c0 의 정수근 탐색
    for (let x = lo; x <= hi; x++) if (ev(d, x) === 0) cand.push(x);
    const vals = [...new Set(cand)].sort((x, y) => x - y).map(x => [x, ev(c, x)]);
    const v = vals.map(t => t[1]);
    return { vals, max: Math.max(...v), min: Math.min(...v) };
  };
  const valTxt = vals => vals.map(([x, v]) => `$f(${x})=${v}$`).join(', ');
  const pq = (F) => `$f'(x)=${P(dq(F.c))}=${fprime(F)}$`;

  /* ═══════════ 0. 증가·감소와 극값 ═══════════ */
  const S0 = {
    1: [
      () => {
        const F = rndCubic(), asc = F.a < 0;
        return { q: r`함수 $f(x)=${P(F.c)}$ 이 ${asc ? '증가' : '감소'}하는 구간을 구하시오.`,
          a: sol([r`$f'(x)=${P(dq(F.c))}=${fprime(F)}$`, r`$f'(x)${asc ? '\\ge' : '\\le'} 0$ 인 $x$ 의 범위는 $${F.p}\le x\le ${F.q}$`], `${F.p}\\le x\\le ${F.q}`) };
      },
      () => {
        const F = rndCubic(), big = pick([true, false]);
        const t = big ? F.mx : F.mn;
        return { q: r`함수 $f(x)=${P(F.c)}$ 의 ${big ? '극댓값' : '극솟값'}을 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $f'(x)=0$`, r`$x=${t.x}$ 의 좌우에서 $f'(x)$ 의 부호가 ${big ? '양에서 음' : '음에서 양'}으로 바뀝니다.`, r`${big ? '극댓값' : '극솟값'} $f(${t.x})=${t.v}$`], t.v) };
      },
      () => {
        const p = R(-4, 2), q = p + R(1, 5), k = pick([1, 2, 3, -1, -2, -3]);
        const big = k > 0 ? p : q, small = k > 0 ? q : p;
        const askMax = pick([true, false]);
        return { q: r`함수 $f(x)$ 의 도함수가 $f'(x)=${k === 1 ? '' : k === -1 ? '-' : k}${fac('x', p)}${fac('x', q)}$ 일 때, $f(x)$ 가 ${askMax ? '극대' : '극소'}가 되는 $x$ 의 값을 구하시오.`,
          a: sol([r`$f'(x)=0$ 의 해는 $x=${p},\ ${q}$`, k > 0
            ? r`$x\lt ${p}$ 에서 $f'\gt0$, $${p}\lt x\lt ${q}$ 에서 $f'\lt0$, $x\gt ${q}$ 에서 $f'\gt0$ 이므로 $x=${p}$ 에서 극대, $x=${q}$ 에서 극소`
            : r`$x\lt ${p}$ 에서 $f'\lt0$, $${p}\lt x\lt ${q}$ 에서 $f'\gt0$, $x\gt ${q}$ 에서 $f'\lt0$ 이므로 $x=${p}$ 에서 극소, $x=${q}$ 에서 극대`], askMax ? big : small) };
      }
    ],
    2: [
      () => {
        const p = R(-3, 1), q = p + 2 * R(1, 3), A = -3 * (p + q) / 2, B = 3 * p * q;
        return { q: r`삼차함수 $f(x)=x^{3}+ax^{2}+bx+c$ 가 구간 $[${p},\ ${q}]$ 에서 감소하고, $x\le ${p}$, $x\ge ${q}$ 에서 증가할 때, 상수 $a+b$ 의 값을 구하시오.`,
          a: sol([r`$f'(x)=3x^{2}+2ax+b=3(x-${p < 0 ? '(' + p + ')' : p})(x-${q})$ 꼴이어야 합니다.`, r`$3(x-${p < 0 ? '(' + p + ')' : p})(x-${q})=3x^{2}${sgn(-3 * (p + q))}x${sgn(3 * p * q)}$ 와 비교하면 $2a=${-3 * (p + q)},\ b=${B}$`, r`$a=${A},\ b=${B}$ 이므로 $a+b=${A + B}$`], A + B) };
      },
      () => {
        const F = rndCubic(), diff = abs(ev(F.c, F.p) - ev(F.c, F.q));
        eq(diff, abs(F.a) * (F.q - F.p) ** 3 / 2, 'diff');
        return { q: r`삼차함수 $f(x)=${P(F.c)}$ 의 극댓값과 극솟값의 차를 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 극값을 가집니다.`, r`$f(${F.p})=${ev(F.c, F.p)},\ f(${F.q})=${ev(F.c, F.q)}$`, r`(극댓값)$-$(극솟값) $=${F.mx.v}-(${F.mn.v})=${diff}$`], diff) };
      },
      () => {
        const A = pick([-1, 1]) * R(2, 9), c0 = R(-5, 5), k = Math.ceil(A * A / 3);
        const need = A * A % 3 === 0 ? A * A / 3 : Math.ceil(A * A / 3);
        eq(k, need, 'k');
        const fa = `x^{3}${A < 0 ? '-' : '+'}${abs(A)}x^{2}+kx${sc(c0)}`;
        return { q: r`삼차함수 $f(x)=${fa}$ 가 극값을 갖지 않도록 하는 정수 $k$ 의 최솟값을 구하시오.`,
          a: sol([r`$f'(x)=3x^{2}${sgn(2 * A)}x+k$ 이고, 극값이 없으려면 $f'(x)=0$ 이 중근을 갖거나 실근이 없어야 합니다.`, r`판별식 $\dfrac{D}{4}=${A}^{2}-3k=${A * A}-3k\le0$ 이므로 $k\ge\dfrac{${A * A}}{3}$`, r`이를 만족시키는 정수 $k$ 의 최솟값은 $${k}$`], k) };
      }
    ],
    3: [
      () => {
        const p = R(-3, 1), q = p + 2 * R(1, 3), M = R(-6, 12), A = -3 * (p + q) / 2, B = 3 * p * q;
        const C = M - (p ** 3 + A * p * p + B * p), f = x => x ** 3 + A * x * x + B * x + C;
        const m = M - (q - p) ** 3 / 2;
        eq(f(q), m, 'min');
        return { q: r`삼차함수 $f(x)=x^{3}+ax^{2}+bx+c$ 가 $x=${p}$ 에서 극댓값 $${M}$ 을 갖고 $x=${q}$ 에서 극솟값을 가질 때, 극솟값을 구하시오.`,
          a: sol([r`$f'(x)=3x^{2}+2ax+b=3(x-${p < 0 ? '(' + p + ')' : p})(x-${q})$ 이므로 $a=${A},\ b=${B}$`, r`$f(${p})=${p ** 3}${sgn(A * p * p)}${sgn(B * p)}+c=${M}$ 에서 $c=${C}$`, r`극솟값 $f(${q})=${m}$`], m) };
      },
      () => {
        const k = R(1, 3), a = R(1, 3), c0 = R(-6, 6);
        const g = x => a * (x ** 4 - 2 * k * k * x * x) + c0;
        const mins = g(k), maxv = g(0);
        const ask = pick(['sum', 'min']);
        const fa = `${a === 1 ? '' : a}x^{4}-${2 * a * k * k}x^{2}${sc(c0)}`;
        const ans = ask === 'sum' ? maxv + 2 * mins : 2 * mins;
        return { q: r`사차함수 $f(x)=${fa}$ 의 ${ask === 'sum' ? '모든 극값의 합' : '극솟값의 합'}을 구하시오.`,
          a: sol([r`$f'(x)=${4 * a}x^{3}-${4 * a * k * k}x=${4 * a}x(x-${k})(x+${k})$ 이므로 $x=-${k},\ 0,\ ${k}$ 에서 $f'(x)=0$`, r`$x=0$ 에서 극대, $x=\pm ${k}$ 에서 극소이며 $f(0)=${maxv},\ f(\pm ${k})=${mins}$`, ask === 'sum' ? r`모든 극값의 합 $=${maxv}+2\times(${mins})=${ans}$` : r`극솟값의 합 $=2\times(${mins})=${ans}$`], ans) };
      },
      () => {
        const p = pick([1, 2, 3, -1, -2]), A = R(-6, 6), B = -3 * p * p - 2 * A * p;
        const f = x => x ** 3 + A * x * x + B * x, m = f(p);
        const fx = `x^{3}${A === 0 ? '' : (A < 0 ? '-' : '+') + (abs(A) === 1 ? '' : abs(A)) + 'x^{2}'}+bx`.replace('+bx', '+bx');
        const ans = 1 + A + B;
        return { q: r`함수 $f(x)=x^{3}+ax^{2}+bx$ 가 $x=${p}$ 에서 극값 $${m}$ 을 가질 때, $f(1)$ 의 값을 구하시오. (단, $a,\ b$ 는 상수)`,
          a: sol([r`$f'(x)=3x^{2}+2ax+b$ 에서 $f'(${p})=0$ 이므로 $${3 * p * p}${sgn(2 * p)}a+b=0$ … ㉠`, r`$f(${p})=${m}$ 에서 $${p ** 3}${sgn(p * p)}a${sgn(p)}b=${m}$ … ㉡`, r`㉠, ㉡ 을 연립하여 풀면 $a=${A},\ b=${B}$`, r`$f(1)=1+(${A})+(${B})=${ans}$`], ans) };
      }
    ]
  };

  /* ═══════════ 1. 함수의 그래프 ═══════════ */
  const S1 = {
    1: [
      () => {
        const F = rndCubic(), big = pick([true, false]), t = big ? F.mx : F.mn;
        return { q: r`곡선 $y=${P(F.c)}$ 의 ${big ? '극대' : '극소'}가 되는 점의 좌표를 구하시오.`,
          a: sol([r`$y'=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $y'=0$`, r`증감을 조사하면 $x=${t.x}$ 에서 ${big ? '극대' : '극소'}이고 $f(${t.x})=${t.v}$`], `(${t.x},\\ ${t.v})`) };
      },
      () => {
        const F = rndCubic();
        return { q: r`곡선 $y=${P(F.c)}$ 위에서 접선의 기울기가 $0$ 인 두 점의 $x$ 좌표의 합을 구하시오.`,
          a: sol([r`$y'=${P(dq(F.c))}=${fprime(F)}$`, r`접선의 기울기가 $0$ 이면 $y'=0$ 이므로 $x=${F.p},\ ${F.q}$`, r`합은 $${F.p}+${F.q < 0 ? '(' + F.q + ')' : F.q}=${F.p + F.q}$`], F.p + F.q) };
      },
      () => {
        const F = rndCubic(), s = F.mx.v + F.mn.v;
        return { q: r`함수 $f(x)=${P(F.c)}$ 의 극댓값과 극솟값의 합을 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 극값을 가집니다.`, r`$f(${F.p})=${ev(F.c, F.p)},\ f(${F.q})=${ev(F.c, F.q)}$`, r`합 $=${F.mx.v}+(${F.mn.v})=${s}$`], s) };
      }
    ],
    2: [
      () => {
        const a = pick([1, 2, 3]), p = R(-3, 1), q = p + 2 * R(1, 3), d = R(-6, 6), r0 = pick(rng(-2, 3).filter(x => x !== 0));
        const c = cubic(a, p, q, d), val = ev(c, r0);
        return { q: r`삼차함수 $f(x)$ 의 최고차항의 계수가 $${a}$ 이고 $x=${p},\ ${q}$ 에서 극값을 가진다. $f(0)=${d}$ 일 때, $f(${r0})$ 의 값을 구하시오.`,
          a: sol([r`$f'(x)=${3 * a}${fac('x', p)}${fac('x', q)}=${P(dq(c))}$`, r`적분하여 $f(x)=${P(c)}$ ($f(0)=${d}$ 이므로 상수항은 $${d}$)`, r`$f(${r0})=${val}$`], val) };
      },
      () => {
        const k = R(1, 3), c0 = R(-8, 8), m = R(-5, 5);
        const askMax = true; void askMax;
        const ans = m + k ** 4;
        return { q: r`사차함수 $f(x)=x^{4}-${2 * k * k}x^{2}+c$ 의 극솟값이 $${m}$ 일 때, 극댓값을 구하시오. (단, $c$ 는 상수)`,
          a: sol([r`$f'(x)=4x^{3}-${4 * k * k}x=4x(x-${k})(x+${k})$ 이므로 $x=0$ 에서 극대, $x=\pm ${k}$ 에서 극소`, r`극솟값 $f(${k})=${k ** 4}-${2 * k ** 4}+c=c-${k ** 4}=${m}$ 에서 $c=${ans}$`, r`극댓값 $f(0)=c=${ans}$`], ans + 0 * c0) };
      },
      () => {
        const j = R(1, 3), p = R(0, 2), q = p + R(1, 3), c0 = R(-5, 5);
        const f = x => 2 * j * x ** 3 - 3 * j * (p + q) * x * x + 6 * j * p * q * x + c0;
        const cf = [2 * j, -3 * j * (p + q), 6 * j * p * q, c0];
        return { q: r`함수 $f(x)$ 의 도함수 $f'(x)=${6 * j}${fac('x', p)}${fac('x', q)}$ 이고 $f(0)=${c0}$ 일 때, $f(x)$ 의 극솟값을 구하시오.`,
          a: sol([r`$f'(x)=0$ 에서 $x=${p},\ ${q}$ 이고, $x=${q}$ 의 좌우에서 $f'$ 이 음에서 양으로 바뀌므로 $x=${q}$ 에서 극소`, r`$f(x)=${P(cf)}$ ($f(0)=${c0}$)`, r`극솟값 $f(${q})=${f(q)}$`], f(q)) };
      }
    ],
    3: [
      () => {
        const k = R(2, 6), c0 = R(-5, 5), K = 4 * k ** 3;
        const fx = `x^{3}-${3 * k * k}x${sc(c0)}`;
        return { q: r`함수 $f(x)=${fx}$ 의 극댓값과 극솟값의 차가 $${K}$ 일 때, $f(x)=x^{3}-3k^{2}x${sc(c0)}$ 의 양수 $k$ 를 구하시오. (단, 위 식에서 $3k^{2}=${3 * k * k}$)`.replace(/ \(단, 위 식에서.*\)$/, ''),
          a: sol([r`$f'(x)=3x^{2}-3k^{2}=3(x-k)(x+k)$ 이므로 $x=-k$ 에서 극대, $x=k$ 에서 극소`, r`극댓값 $f(-k)=2k^{3}${sc(c0)}$, 극솟값 $f(k)=-2k^{3}${sc(c0)}$`, r`차 $=4k^{3}=${K}$ 이므로 $k^{3}=${k ** 3}$, 즉 $k=${k}$`], k) };
      },
      () => {
        const F = rndCubic([1, 2, -1, -2], [-3, 1], [1, 3]), mid = (F.p + F.q) / 2;
        eq(2 * ev(F.c, mid), ev(F.c, F.p) + ev(F.c, F.q), 'mid');
        return { q: r`삼차함수 $f(x)=${P(F.c)}$ 의 그래프에서 극대인 점과 극소인 점을 이은 선분의 중점의 $y$ 좌표를 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 극값을 갖는 점은 $(${F.p},\ ${ev(F.c, F.p)})$, $(${F.q},\ ${ev(F.c, F.q)})$`, r`중점의 $y$ 좌표 $=\dfrac{${ev(F.c, F.p)}+(${ev(F.c, F.q)})}{2}=${mid === 0 ? ev(F.c, 0) : ev(F.c, mid)}$`], ev(F.c, mid)) };
      },
      () => {
        const F = rndCubic(), sl = (ev(F.c, F.q) - ev(F.c, F.p)) / (F.q - F.p);
        eq(sl, -F.a * (F.q - F.p) ** 2 / 2, 'slope');
        return { q: r`삼차함수 $f(x)=${P(F.c)}$ 의 그래프에서 극값을 갖는 두 점을 지나는 직선의 기울기를 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 극값을 갖는 두 점은 $(${F.p},\ ${ev(F.c, F.p)})$, $(${F.q},\ ${ev(F.c, F.q)})$`, r`기울기 $=\dfrac{${ev(F.c, F.q)}-(${ev(F.c, F.p)})}{${F.q}-(${F.p})}=${sl}$`], sl) };
      }
    ]
  };

  /* ═══════════ 2. 최댓값과 최솟값 ═══════════ */
  const S2 = {
    1: [
      () => {
        const F = rndCubic(), lo = R(-4, 0), hi = lo + R(3, 6), M = mm(F.c, lo, hi), big = pick([true, false]);
        return { q: r`구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${P(F.c)}$ 의 ${big ? '최댓값' : '최솟값'}을 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $f'(x)=0$`, r`구간의 양 끝과 구간 안의 극점에서의 함숫값: ${valTxt(M.vals)}`, r`${big ? '최댓값' : '최솟값'}은 $${big ? M.max : M.min}$`], big ? M.max : M.min) };
      },
      () => {
        const t = R(1, 4), L = 6 * t;
        return { q: r`한 변의 길이가 $${L}\text{ cm}$ 인 정사각형 모양의 종이의 네 귀퉁이에서 같은 크기의 정사각형을 잘라 내고 접어서 뚜껑이 없는 상자를 만들 때, 상자의 부피의 최댓값을 구하시오.`,
          a: sol([r`잘라 내는 정사각형의 한 변을 $x$ 라 하면 $0\lt x\lt ${L / 2}$ 이고 부피 $V(x)=x(${L}-2x)^{2}$`, r`$V'(x)=(${L}-2x)(${L}-6x)=0$ 에서 $x=${t}$ ($0\lt x\lt ${L / 2}$)`, r`$x=${t}$ 에서 $V'$ 이 양에서 음으로 바뀌므로 최대이고 $V(${t})=${t}\times${L - 2 * t}^{2}=${16 * t ** 3}$`], `${16 * t ** 3}\\text{ cm}^{3}`) };
      },
      () => {
        const t = R(1, 6), S = 3 * t;
        return { q: r`두 양수 $x,\ y$ 에 대하여 $x+y=${S}$ 일 때, $x^{2}y$ 의 최댓값을 구하시오.`,
          a: sol([r`$y=${S}-x$ 이므로 $f(x)=x^{2}(${S}-x)=-x^{3}+${S}x^{2}$ ($0\lt x\lt ${S}$)`, r`$f'(x)=-3x^{2}+${2 * S}x=-3x(x-${2 * t})=0$ 에서 $x=${2 * t}$`, r`$x=${2 * t}$ 에서 극대이자 최대이고 $f(${2 * t})=${(2 * t) ** 2}\times${t}=${4 * t ** 3}$`], 4 * t ** 3) };
      }
    ],
    2: [
      () => {
        const F = rndCubic([1, -1], [-3, 1], [1, 2]), lo = R(-4, 0), hi = lo + R(3, 6);
        const M = mm(F.c, lo, hi), ans = M.max + M.min;
        return { q: r`구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${P(F.c)}$ 의 최댓값과 최솟값의 합을 구하시오.`,
          a: sol([r`$f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $f'(x)=0$`, r`함숫값: ${valTxt(M.vals)}`, r`최댓값 $${M.max}$, 최솟값 $${M.min}$ 이므로 합은 $${ans}$`], ans) };
      },
      () => {
        const F = rndCubic([1, 2, -1], [-3, 1], [1, 2]), lo = R(-4, 0), hi = lo + R(3, 6), big = pick([true, false]);
        const M0 = mm(F.c, lo, hi), tgt = R(-8, 12), k = tgt - (big ? M0.max : M0.min);
        const c2 = F.c.slice(0, 3).concat([F.c[3] + k]);
        const M = mm(c2, lo, hi);
        eq(big ? M.max : M.min, tgt, 'tgt');
        const base = F.c.slice(0, 3);
        const fx = (poly(base.concat([0])) === '0' ? '' : poly(base.concat([0]))) + '+k';
        return { q: r`구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${fx.startsWith('+') ? fx.slice(1) : fx}$ 의 ${big ? '최댓값' : '최솟값'}이 $${tgt}$ 일 때, 상수 $k$ 의 값을 구하시오.`,
          a: sol([r`$k=0$ 일 때의 $g(x)=${poly(base.concat([0]))}$ 로 놓으면 $g'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $g'(x)=0$`, r`$g$ 의 함숫값: ${valTxt(mm(base.concat([0]), lo, hi).vals)}`, r`$g$ 의 ${big ? '최댓값' : '최솟값'}은 $${big ? M0.max - F.d : M0.min - F.d}$ 이고, $f=g+k$ 이므로 ${big ? '최댓값' : '최솟값'} $${big ? M0.max - F.d : M0.min - F.d}+k=${tgt}$`, r`따라서 $k=${tgt - (big ? M0.max - F.d : M0.min - F.d)}$`], tgt - (big ? M0.max - F.d : M0.min - F.d)) };
      },
      () => {
        // 직육면체 상자 V = x(A-2x)(B-2x), 임계점이 구간 안에서 정수가 되는 (A,B) 탐색
        const opts = [];
        for (let A = 4; A <= 30; A += 2) for (let B = A; B <= 30; B += 2) {
          const D = A * A - A * B + B * B, s = Math.round(Math.sqrt(D));
          if (s * s !== D) continue;
          const num = (A + B) - s; if (num % 3 !== 0) continue;
          const x = num / 6 * 1; // x = ((A+B)-s)/6
          if (!Number.isInteger(x) || x <= 0 || x >= A / 2) continue;
          opts.push([A, B, x]);
        }
        const [A, B, x] = pick(opts), V = x * (A - 2 * x) * (B - 2 * x);
        const lo = Math.min(A, B);
        return { q: r`가로, 세로의 길이가 각각 $${A}\text{ cm}$, $${B}\text{ cm}$ 인 직사각형 모양의 종이의 네 귀퉁이에서 같은 크기의 정사각형을 잘라 내고 접어서 뚜껑이 없는 상자를 만들 때, 상자의 부피의 최댓값을 구하시오.`,
          a: sol([r`잘라 내는 정사각형의 한 변을 $x$ 라 하면 $0\lt x\lt ${lo / 2}$ 이고 $V(x)=x(${A}-2x)(${B}-2x)$`, r`$V'(x)=12x^{2}-${4 * (A + B)}x+${A * B}=0$ 의 해 중 $0\lt x\lt ${lo / 2}$ 인 것은 $x=${x}$`, r`이때 극대이자 최대이므로 $V(${x})=${x}\times${A - 2 * x}\times${B - 2 * x}=${V}$`], `${V}\\text{ cm}^{3}`) };
      }
    ],
    3: [
      () => {
        const t = R(1, 3), S = 4 * t;
        return { q: r`두 양수 $x,\ y$ 에 대하여 $x+y=${S}$ 일 때, $x^{3}y$ 의 최댓값을 구하시오.`,
          a: sol([r`$y=${S}-x$ 이므로 $f(x)=x^{3}(${S}-x)=-x^{4}+${S}x^{3}$ ($0\lt x\lt ${S}$)`, r`$f'(x)=-4x^{3}+${3 * S}x^{2}=-4x^{2}(x-${3 * t})=0$ 에서 $x=${3 * t}$`, r`$x=${3 * t}$ 에서 극대이자 최대이고 $f(${3 * t})=${(3 * t) ** 3}\times${t}=${27 * t ** 4}$`], 27 * t ** 4) };
      },
      () => {
        const s = R(1, 5), c = 3 * s * s;
        return { q: r`포물선 $y=${c}-x^{2}$ 과 $x$ 축으로 둘러싸인 부분에 내접하고, 한 변이 $x$ 축 위에 있는 직사각형의 넓이의 최댓값을 구하시오.`,
          a: sol([r`직사각형의 꼭짓점을 $(x,\ ${c}-x^{2})$, $(-x,\ ${c}-x^{2})$ ($x\gt0$) 라 하면 넓이 $S(x)=2x(${c}-x^{2})=-2x^{3}+${2 * c}x$`, r`$S'(x)=-6x^{2}+${2 * c}=0$ 에서 $x=${s}$ ($x\gt0$)`, r`$x=${s}$ 에서 극대이자 최대이고 $S(${s})=2\times${s}\times${c - s * s}=${4 * s ** 3}$`], 4 * s ** 3) };
      },
      () => {
        const F = rndCubic([1, 2, -1], [-3, 1], [1, 2]), lo = R(-4, 0), hi = lo + R(3, 6), k = R(-6, 6), ask = pick(['min', 'max']);
        const base = mm(F.c, lo, hi), tgt = (ask === 'min' ? base.max : base.min) + k;   // 주어진 값: 반대쪽 극값
        const given = ask === 'min' ? 'max' : 'min';
        const g = pick([R(-9, 9)]); void g;
        const cc = F.c.slice(0, 3);
        const fx = (poly(cc.concat([0])) || '0') + '+k';
        const M0 = mm(cc.concat([0]), lo, hi);
        const kk = (given === 'max' ? M0.max : M0.min), kval = ((ask === 'min' ? base.max : base.min) + k) - kk - 0;
        void kval;
        const kv = ((given === 'max') ? (ask === 'min' ? base.max : 0) : 0); void kv;
        // 간단하게: 최댓값(또는 최솟값)이 주어지고, 그 반대 값을 구함
        const givenVal = given === 'max' ? M0.max + k : M0.min + k, ansVal = ask === 'max' ? M0.max + k : M0.min + k;
        void tgt;
        return { q: r`구간 $[${lo},\ ${hi}]$ 에서 함수 $f(x)=${fx.startsWith('+') ? fx.slice(1) : fx}$ 의 ${given === 'max' ? '최댓값' : '최솟값'}이 $${givenVal}$ 일 때, ${ask === 'max' ? '최댓값' : '최솟값'}을 구하시오. (단, $k$ 는 상수)`,
          a: sol([r`$k=0$ 일 때의 $g(x)=${poly(cc.concat([0]))}$ 에 대해 $g'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 $g'(x)=0$`, r`$g$ 의 함숫값: ${valTxt(M0.vals)} 이므로 최댓값 $${M0.max}$, 최솟값 $${M0.min}$`, r`$f=g+k$ 이므로 ${given === 'max' ? '최댓값' : '최솟값'} $${given === 'max' ? M0.max : M0.min}+k=${givenVal}$ 에서 $k=${k}$`, r`${ask === 'max' ? '최댓값' : '최솟값'}은 $${ask === 'max' ? M0.max : M0.min}+(${k})=${ansVal}$`], ansVal) };
      }
    ]
  };

  /* ═══════════ 3. 방정식·부등식에의 활용 ═══════════ */
  const cnt = (F, k) => {           // f(x)=k 의 서로 다른 실근의 개수
    const hi = Math.max(ev(F.c, F.p), ev(F.c, F.q)), lo = Math.min(ev(F.c, F.p), ev(F.c, F.q));
    return k > hi || k < lo ? 1 : (k === hi || k === lo ? 2 : 3);
  };
  const S3 = {
    1: [
      () => {
        const F = rndCubic(), hi = Math.max(F.mx.v, F.mn.v), lo = Math.min(F.mx.v, F.mn.v);
        const k = pick([hi, lo, hi + R(1, 4), lo - R(1, 4), lo + 1, hi - 1].filter(v => true));
        const n = cnt(F, k);
        return { q: r`방정식 $${P(F.c)}=${k}$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$f(x)=${P(F.c)}$ 로 놓으면 $f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 극값을 가집니다.`, r`극댓값 $${hi}$, 극솟값 $${lo}$ 이고, 직선 $y=${k}$ 와 곡선 $y=f(x)$ 의 교점의 개수가 실근의 개수입니다.`, r`${k === hi || k === lo ? '직선이 극값의 위치를 지나므로' : k > hi || k < lo ? '직선이 두 극값의 바깥에 있으므로' : '직선이 두 극값 사이에 있으므로'} 실근은 $${n}$ 개`], n) };
      },
      () => {
        const t = R(1, 5);
        return { q: r`$x\ge0$ 일 때, 부등식 $x^{3}-${3 * t}x^{2}+k\ge0$ 이 항상 성립하도록 하는 상수 $k$ 의 최솟값을 구하시오.`,
          a: sol([r`$f(x)=x^{3}-${3 * t}x^{2}$ 이라 하면 $f'(x)=3x^{2}-${6 * t}x=3x(x-${2 * t})$`, r`$x\ge0$ 에서 $x=${2 * t}$ 일 때 최소이고 최솟값은 $f(${2 * t})=${8 * t ** 3}-${12 * t ** 3}=-${4 * t ** 3}$`, r`$f(x)+k\ge0$ 이 항상 성립하려면 $-${4 * t ** 3}+k\ge0$ 이므로 $k\ge${4 * t ** 3}$`], 4 * t ** 3) };
      },
      () => {
        const F = rndCubic(), hi = Math.max(F.mx.v, F.mn.v), lo = Math.min(F.mx.v, F.mn.v);
        const n = hi * lo > 0 ? 1 : hi * lo === 0 ? 2 : 3;
        return { q: r`방정식 $${P(F.c)}=0$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$f(x)=${P(F.c)}$ 로 놓으면 $f'(x)=${fprime(F)}$ 이므로 $x=${F.p},\ ${F.q}$ 에서 극값을 가지고 극댓값 $${hi}$, 극솟값 $${lo}$`, r`(극댓값)$\times$(극솟값) $=${hi * lo}$ ${hi * lo > 0 ? '$\\gt0$ 이므로 $x$ 축과 한 점에서 만납니다.' : hi * lo === 0 ? '$=0$ 이므로 $x$ 축에 접하는 점이 있습니다.' : '$\\lt0$ 이므로 $x$ 축과 세 점에서 만납니다.'}`, r`실근은 $${n}$ 개`], n) };
      }
    ],
    2: [
      () => {
        const F = rndCubic(), hi = Math.max(F.mx.v, F.mn.v), lo = Math.min(F.mx.v, F.mn.v);
        if (hi - lo < 3) throw new Error('narrow');
        const n = hi - lo - 1;
        return { q: r`방정식 $${P(F.c)}=k$ 가 서로 다른 세 실근을 갖도록 하는 정수 $k$ 의 개수를 구하시오.`,
          a: sol([r`$f(x)=${P(F.c)}$ 로 놓으면 $f'(x)=${fprime(F)}$ 이므로 극댓값 $${hi}$, 극솟값 $${lo}$`, r`직선 $y=k$ 가 곡선과 서로 다른 세 점에서 만나려면 $${lo}\lt k\lt ${hi}$`, r`정수 $k$ 는 $${lo + 1},\ \ldots,\ ${hi - 1}$ 이므로 $${n}$ 개`], n) };
      },
      () => {
        const F = rndCubic(), hi = Math.max(F.mx.v, F.mn.v), lo = Math.min(F.mx.v, F.mn.v);
        return { q: r`방정식 $${P(F.c)}=k$ 가 서로 다른 두 실근을 갖도록 하는 모든 실수 $k$ 의 값의 합을 구하시오.`,
          a: sol([r`$f(x)=${P(F.c)}$ 로 놓으면 $f'(x)=${fprime(F)}$ 이므로 극댓값 $${hi}$, 극솟값 $${lo}$`, r`직선 $y=k$ 가 곡선과 서로 다른 두 점에서 만나려면 $y=k$ 가 극값을 지나야 하므로 $k=${hi}$ 또는 $k=${lo}$`, r`합은 $${hi}+(${lo})=${hi + lo}$`], hi + lo) };
      },
      () => {
        const F = rndCubic(), hi = Math.max(F.mx.v, F.mn.v), lo = Math.min(F.mx.v, F.mn.v);
        return { q: r`방정식 $${P(F.c)}=k$ 가 서로 다른 두 실근을 갖도록 하는 실수 $k$ 의 값을 $\alpha,\ \beta$ 라 할 때, $\alpha\beta$ 의 값을 구하시오.`,
          a: sol([r`$f(x)=${P(F.c)}$ 로 놓으면 $f'(x)=${fprime(F)}$ 이므로 극댓값 $${hi}$, 극솟값 $${lo}$`, r`서로 다른 두 실근을 가지려면 $k$ 가 극값과 같아야 하므로 $\{\alpha,\ \beta\}=\{${lo},\ ${hi}\}$`, r`$\alpha\beta=${lo}\times(${hi})=${hi * lo}$`], hi * lo) };
      }
    ],
    3: [
      () => {
        const m = R(2, 6), c0 = R(-4, 4);
        return { q: r`방정식 $x^{3}-${3 * m * m}x+k=0$ 이 서로 다른 세 실근을 갖도록 하는 정수 $k$ 의 개수를 구하시오.${c0 === 0 ? '' : ''}`,
          a: sol([r`$f(x)=x^{3}-${3 * m * m}x$ 로 놓으면 $f'(x)=3(x-${m})(x+${m})$ 이므로 $x=-${m}$ 에서 극대, $x=${m}$ 에서 극소`, r`극댓값 $f(-${m})=${2 * m ** 3}$, 극솟값 $f(${m})=-${2 * m ** 3}$`, r`$x^{3}-${3 * m * m}x=-k$ 가 서로 다른 세 실근이려면 $-${2 * m ** 3}\lt -k\lt ${2 * m ** 3}$ 즉 $-${2 * m ** 3}\lt k\lt ${2 * m ** 3}$`, r`정수 $k$ 의 개수는 $2\times${2 * m ** 3}-1=${4 * m ** 3 - 1}$`], 4 * m ** 3 - 1) };
      },
      () => {
        const t = R(1, 4), c0 = R(1, 9);
        return { q: r`모든 실수 $x$ 에 대하여 부등식 $x^{4}-${4 * t}x^{3}+${c0}\ge k$ 가 성립하도록 하는 실수 $k$ 의 최댓값을 구하시오.`,
          a: sol([r`$f(x)=x^{4}-${4 * t}x^{3}+${c0}$ 이라 하면 $f'(x)=4x^{3}-${12 * t}x^{2}=4x^{2}(x-${3 * t})$`, r`$x=${3 * t}$ 의 좌우에서 $f'$ 이 음에서 양으로 바뀌므로 $x=${3 * t}$ 에서 최소이고 최솟값은 $f(${3 * t})=${81 * t ** 4}-${108 * t ** 4}+${c0}=${c0 - 27 * t ** 4}$`, r`$f(x)\ge k$ 가 항상 성립하려면 $k\le${c0 - 27 * t ** 4}$ 이므로 $k$ 의 최댓값은 $${c0 - 27 * t ** 4}$`], c0 - 27 * t ** 4) };
      },
      () => {
        const k = R(1, 3), c = R(-4, k ** 4 + 3);
        const n = c - k ** 4 > 0 ? 0 : c - k ** 4 === 0 ? 2 : c > 0 ? 4 : c === 0 ? 3 : 2;
        return { q: r`사차방정식 $x^{4}-${2 * k * k}x^{2}+${c < 0 ? '(' + c + ')' : c}=0$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$f(x)=x^{4}-${2 * k * k}x^{2}${sc(c)}$ 로 놓으면 $f'(x)=4x(x-${k})(x+${k})$ 이므로 $x=0$ 에서 극대 $f(0)=${c}$, $x=\pm ${k}$ 에서 극소 $f(\pm ${k})=${c - k ** 4}$`, r`곡선 $y=f(x)$ 와 $x$ 축의 교점의 개수를 극값의 부호로 판단하면 ${n === 0 ? '극솟값이 양수이므로 만나지 않습니다.' : n === 4 ? '극댓값이 양수, 극솟값이 음수이므로 네 점에서 만납니다.' : n === 3 ? '극댓값이 $0$, 극솟값이 음수이므로 세 점에서 만납니다.' : n === 2 && c - k ** 4 === 0 ? '극솟값이 $0$ 이므로 두 점에서 접합니다.' : '극댓값이 음수이므로 두 점에서 만납니다.'}`, r`실근은 $${n}$ 개`], n) };
      }
    ]
  };

  /* ═══════════ 4. 속도와 가속도 ═══════════ */
  const S4 = {
    1: [
      () => {
        const a = R(1, 3), b = R(-5, 5), c = R(-6, 6), d = R(-5, 5), t0 = R(1, 4), askA = pick([true, false]);
        const xt = [a, b, c, d];
        const ans = askA ? 6 * a * t0 + 2 * b : 3 * a * t0 * t0 + 2 * b * t0 + c;
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 일 때, $t=${t0}$ 에서의 ${askA ? '가속도' : '속도'}를 구하시오.`,
          a: sol([r`속도 $v(t)=x'(t)=${poly(dq(xt), 't')}$` + (askA ? r`, 가속도 $a(t)=v'(t)=${poly(dq(dq(xt)), 't')}$` : ''), r`$t=${t0}$ 에서 ${askA ? '가속도' : '속도'}는 $${ans}$`], ans) };
      },
      () => {
        const p = R(1, 3), q = p + 2 * R(1, 2), xt = cubic(1, p, q, 0);
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t\ (t\gt0)$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 일 때, 점 $\mathrm{P}$ 의 속도가 $0$ 이 되는 시각을 작은 것부터 쓰시오.`,
          a: sol([r`$v(t)=x'(t)=${poly(dq(xt), 't')}=3(t-${p})(t-${q})$`, r`$v(t)=0$ 에서 $t=${p}$ 또는 $t=${q}$`], `${p},\\ ${q}`) };
      },
      () => {
        const a = R(1, 3), b = R(-6, 6), c = R(-6, 6), d = R(0, 5), t0 = R(1, 4);
        const xt = [a, b, c, d], v0 = 3 * a * t0 * t0 + 2 * b * t0 + c;
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 일 때, 점 $\mathrm{P}$ 의 $t=${t0}$ 에서의 속력을 구하시오.`,
          a: sol([r`속도 $v(t)=x'(t)=${poly(dq(xt), 't')}$`, r`$v(${t0})=${v0}$ 이므로 속력은 $|v(${t0})|=${abs(v0)}$`], abs(v0)) };
      }
    ],
    2: [
      () => {
        const p = R(1, 3), q = p + 2 * R(1, 2), xt = cubic(1, p, q, 0), pos = pick([p, q]);
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t\ (t\gt0)$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 이다. 점 $\mathrm{P}$ 가 운동 방향을 바꾸는 순간 중 $t=${pos}$ 일 때의 위치를 구하시오.`,
          a: sol([r`$v(t)=x'(t)=3(t-${p})(t-${q})$ 이므로 $t=${p},\ ${q}$ 의 좌우에서 속도의 부호가 바뀝니다.`, r`$x(${pos})=${ev(xt, pos)}$`], ev(xt, pos)) };
      },
      () => {
        const al = R(1, 4) * pick([1, -1]), be = R(-6, 6), ga = R(-5, 5), a = R(0, 3), b = a + 2 * R(1, 3);
        const x = t => al * t * t + be * t + ga, avg = (x(b) - x(a)) / (b - a);
        eq(avg, al * (a + b) + be, 'avg');
        const t = (a + b) / 2;
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t$ 에서의 위치가 $x(t)=${poly([al, be, ga], 't')}$ 이다. $t=${a}$ 에서 $t=${b}$ 까지의 평균속도와 순간속도가 같아지는 시각 $t\ (${a}\lt t\lt ${b})$ 를 구하시오.`,
          a: sol([r`평균속도 $=\dfrac{x(${b})-x(${a})}{${b}-${a}}=\dfrac{${x(b)}-(${x(a)})}{${b - a}}=${avg}$`, r`순간속도 $x'(t)=${poly([2 * al, be], 't')}=${avg}$ 에서 $t=${t}$`], t) };
      },
      () => {
        const k = R(1, 8), kind = pick(['circle', 'sphere']);
        const ans = kind === 'circle' ? `${2 * k}\\pi` : `${4 * k * k}\\pi`;
        return { q: kind === 'circle'
            ? r`반지름의 길이가 $r$ 인 원의 넓이를 $S(r)$ 라 할 때, $r=${k}$ 에서 $r$ 에 대한 $S$ 의 순간변화율을 구하시오.`
            : r`반지름의 길이가 $r$ 인 구의 부피를 $V(r)$ 라 할 때, $r=${k}$ 에서 $r$ 에 대한 $V$ 의 순간변화율을 구하시오.`,
          a: sol(kind === 'circle'
            ? [r`$S(r)=\pi r^{2}$ 이므로 $S'(r)=2\pi r$`, r`$S'(${k})=${2 * k}\pi$`]
            : [r`$V(r)=\dfrac{4}{3}\pi r^{3}$ 이므로 $V'(r)=4\pi r^{2}$`, r`$V'(${k})=${4 * k * k}\pi$`], ans) };
      }
    ],
    3: [
      () => {
        const p = R(1, 3), q = p + 2 * R(1, 2), T = q + R(1, 3), xt = cubic(1, p, q, 0), X = t => ev(xt, t);
        const dist = (X(p) - X(0)) + (X(p) - X(q)) + (X(T) - X(q));
        eq(X(p) - X(0) >= 0 && X(p) - X(q) >= 0 && X(T) - X(q) >= 0, true, 'order');
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 이다. $t=0$ 에서 $t=${T}$ 까지 점 $\mathrm{P}$ 가 움직인 거리를 구하시오.`,
          a: sol([r`$v(t)=3(t-${p})(t-${q})$ 이므로 $0\lt t\lt ${p}$ 에서 $v\gt0$, $${p}\lt t\lt ${q}$ 에서 $v\lt0$, $${q}\lt t\lt ${T}$ 에서 $v\gt0$`, r`$x(0)=${X(0)},\ x(${p})=${X(p)},\ x(${q})=${X(q)},\ x(${T})=${X(T)}$`, r`움직인 거리 $=|${X(p)}-${X(0)}|+|${X(q)}-(${X(p)})|+|${X(T)}-(${X(q)})|=${dist}$`], dist) };
      },
      () => {
        const p = R(1, 3), q = p + 2 * R(1, 3), xt = cubic(1, p, q, R(-3, 3)), tm = (p + q) / 2;
        const v = t => 3 * t * t + 2 * xt[1] * t + xt[2], vmin = v(tm);
        eq(vmin, -3 * (q - p) ** 2 / 4, 'vmin');
        return { q: r`수직선 위를 움직이는 점 $\mathrm{P}$ 의 시각 $t\ (t\ge0)$ 에서의 위치가 $x(t)=${poly(xt, 't')}$ 일 때, 점 $\mathrm{P}$ 의 속도의 최솟값을 구하시오.`,
          a: sol([r`$v(t)=x'(t)=${poly(dq(xt), 't')}=3(t-${tm})^{2}${sgn(vmin)}$`, r`$t=${tm}$ 일 때 속도는 최소이고 최솟값은 $${vmin}$`], vmin) };
      },
      () => {
        const p = R(1, 3), q = p + 2 * R(1, 3), g = R(-2, 2), dl = R(-3, 3);
        const al = g - 3 * (p + q) / 2, be = dl + 3 * p * q;
        const xP = [1, al, be, 0], xQ = [g, dl, 0];
        return { q: r`수직선 위를 움직이는 두 점 $\mathrm{P},\ \mathrm{Q}$ 의 시각 $t\ (t\gt0)$ 에서의 위치가 각각 $x_{\mathrm{P}}(t)=${poly(xP, 't')}$, $x_{\mathrm{Q}}(t)=${poly(xQ, 't')}$ 이다. 두 점의 속도가 같아지는 시각을 작은 것부터 쓰시오.`,
          a: sol([r`$v_{\mathrm{P}}(t)=${poly(dq(xP), 't')}$, $v_{\mathrm{Q}}(t)=${poly(dq(xQ), 't')}$`, r`$v_{\mathrm{P}}(t)-v_{\mathrm{Q}}(t)=3t^{2}${sgn(-3 * (p + q))}t${sgn(3 * p * q)}=3(t-${p})(t-${q})=0$`, r`따라서 $t=${p}$ 또는 $t=${q}$`], `${p},\\ ${q}`) };
      }
    ]
  };

  window.GEN = window.GEN || {};
  window.GEN.derivapp = [S0, S1, S2, S3, S4];
})();

/* 고2 대수 · 지수함수와 로그함수 문제 생성기 (GEN.expfn)
   0 지수함수의 그래프와 성질 / 1 로그함수의 그래프와 성질 / 2 지수·로그 방정식 / 3 지수·로그 부등식
   GEN.expfn[section][level] = [fn, ...]   (level 1=기초, 2=응용, 3=심화) */
(function () {
  const { r, R, pick, abs, shuffle, F, fmul, fdiv, fadd, fsub, ftex, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w + ': ' + a.n + '/' + a.d + ' vs ' + b.n + '/' + b.d); };
  const eqN = (a, b, w) => { if (Math.abs(a - b) > 1e-9) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const fpow = (f, k) => {
    if (k < 0) return fpow(F(f.d, f.n), -k);
    let o = F(1); for (let i = 0; i < k; i++) o = fmul(o, f); return o;
  };
  const num = f => f.n / f.d;
  const bT = f => f.d === 1 ? '' + f.n : '\\frac{' + f.n + '}{' + f.d + '}';
  const powT = (f, e) => f.d === 1 ? f.n + '^{' + e + '}' : '\\left(' + bT(f) + '\\right)^{' + e + '}';
  const logT = (f, arg) => '\\log_{' + bT(f) + '} ' + arg;
  const sgn = n => n < 0 ? '-' + (-n) : '+' + n;           /* +3, -2 */
  const sgn0 = n => n === 0 ? '' : sgn(n);                   /* 0 이면 생략 */
  const inc = f => f.n > f.d;                                /* 밑이 1 보다 큰가 */
  const OP = { lt: '\\lt', le: '\\le', gt: '\\gt', ge: '\\ge' };
  const FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };
  const CMP = {
    lt: (a, b) => a < b, le: (a, b) => a <= b, gt: (a, b) => a > b, ge: (a, b) => a >= b,
  };
  const bases = [F(2), F(3), F(4), F(5), F(1, 2), F(1, 3), F(1, 4), F(2, 3)];
  const intBases = [F(2), F(3), F(4), F(5)];
  const smallBases = [F(2), F(3)];
  const fracBases = [F(1, 2), F(1, 3), F(1, 4)];

  /* 부등식 해 검산: 격자점(경계에 걸리지 않게 어긋나게 잡음)에서 원래 식과 정답 구간을 비교 */
  const gridCheck = (pred, ans, lo, hi, w) => {
    for (let x = lo + 0.0137; x < hi; x += 0.0311) {
      const p = pred(x), a = ans(x);
      if (p !== a) throw new Error('ineq mismatch ' + w + ' at x=' + x);
    }
  };
  /* 지수·로그 값 */
  const pw = (b, x) => Math.pow(num(b), x);
  const lg = (b, x) => Math.log(x) / Math.log(num(b));

  /* 로그부등식 log_b x (op) val  의 해 */
  const logSol = (b, op, val) => {
    /* val 은 분수(F). 반환: {t: 해 tex, f: x → bool} */
    const v = ftex(val), vn = num(val);
    if (inc(b)) {
      if (op === 'gt' || op === 'ge') return { t: 'x ' + OP[op] + ' ' + v, f: x => x > 0 && CMP[op](x, vn) };
      return { t: '0 \\lt x ' + OP[op] + ' ' + v, f: x => x > 0 && CMP[op](x, vn) };
    }
    const fo = FLIP[op];
    if (op === 'gt' || op === 'ge') return { t: '0 \\lt x ' + OP[fo] + ' ' + v, f: x => x > 0 && CMP[fo](x, vn) };
    return { t: 'x ' + OP[fo] + ' ' + v, f: x => x > 0 && CMP[fo](x, vn) };
  };

  /* ═════════════ 0. 지수함수의 그래프와 성질 ═════════════ */
  const S0 = {
    1: [
      () => {
        const a = pick(intBases), k = R(0, 4);
        const v = fpow(a, k); eqN(num(v), Math.pow(a.n, k), 'f(k)');
        return { q: r`함수 $f(x)=${a.n}^{x}$ 에 대하여 $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$f(${k})=${a.n}^{${k}}$`, k === 0 ? r`어떤 수의 $0$ 제곱은 $1$ 이므로 $${a.n}^0=1$` : r`$${a.n}^{${k}}=${v.n}$`], ftex(v)) };
      },
      () => {
        const a = pick(intBases), k = R(1, 3);
        const v = fpow(a, -k);
        return { q: r`함수 $f(x)=${a.n}^{x}$ 에 대하여 $f(-${k})$ 의 값을 구하시오.`,
          a: sol([r`$f(-${k})=${a.n}^{-${k}}=\dfrac{1}{${a.n}^{${k}}}$`, r`$=\dfrac{1}{${Math.pow(a.n, k)}}$`], ftex(v)) };
      },
      () => {
        const a = pick(fracBases), k = R(-3, 3);
        const v = fpow(a, k);
        return { q: r`함수 $f(x)=\left(\dfrac{${a.n}}{${a.d}}\right)^{x}$ 에 대하여 $f(${k})$ 의 값을 구하시오.`,
          a: sol([r`$f(${k})=\left(\dfrac{${a.n}}{${a.d}}\right)^{${k}}$`, k >= 0 ? r`분자·분모를 각각 $${k}$ 제곱합니다.` : r`지수가 음수이면 역수를 취해 양수 제곱합니다: $\left(\dfrac{${a.d}}{${a.n}}\right)^{${-k}}$`], ftex(v)) };
      },
      () => {
        const a = pick(intBases), k = R(1, 3);
        const v = Math.pow(a.n, k);
        return { q: r`지수함수 $y=a^{x}$ 의 그래프가 점 $(${k},\ ${v})$ 를 지날 때, 양수 $a$ 의 값을 구하시오.`,
          a: sol([r`$x=${k},\ y=${v}$ 를 대입하면 $a^{${k}}=${v}$`, r`$${v}=${a.n}^{${k}}$ 이므로 $a=${a.n}$ ($a>0$)`], '' + a.n) };
      },
      () => {
        const a = pick(bases), q = nzR(-5, 5);
        const tw = inc(a) ? '증가' : '감소';
        return { q: r`함수 $y=${powT(a, 'x')}${sgn(q)}$ 의 그래프의 점근선의 방정식을 구하시오.`,
          a: sol([r`$y=a^{x}+q$ 꼴의 그래프는 $x$ 축 방향으로는 한없이 커지거나 $0$ 에 가까워지므로 점근선은 $y=q$ 입니다.`, r`여기서 $q=${q}$`], 'y=' + q) };
      },
    ],
    2: [
      () => {
        const a = pick(smallBases), p = R(-3, 3), q = nzR(-4, 4), k = R(0, 3);
        const x0 = p + k, v = Math.pow(a.n, k) + q;
        const fexp = 'x' + sgn0(-p);
        return { q: r`함수 $f(x)=${a.n}^{${fexp}}${sgn(q)}$ 에 대하여 $f(${x0})$ 의 값을 구하시오.`,
          a: sol([r`$f(${x0})=${a.n}^{${x0}${sgn0(-p) === '' ? '' : '(' + sgn(-p) + ')'}}${sgn(q)}$`.replace(/\(\+/, '(+'), r`지수는 $${x0}${sgn0(-p) ? sgn(-p) : ''}=${k}$ 이므로 $${a.n}^{${k}}${sgn(q)}=${Math.pow(a.n, k)}${sgn(q)}$`], '' + v) };
      },
      () => {
        const a = pick(intBases), m = R(1, 3), n = R(1, 3);
        const v = Math.pow(a.n, m + n);
        return { q: r`$f(x)=${a.n}^{x}$ 일 때, $f(${m})\times f(${n})$ 의 값을 구하시오.`,
          a: sol([r`$f(${m})=${a.n}^{${m}},\ f(${n})=${a.n}^{${n}}$`, r`지수법칙으로 $${a.n}^{${m}}\times${a.n}^{${n}}=${a.n}^{${m + n}}=${v}$`], '' + v) };
      },
      () => {
        const a = pick(smallBases), p = R(1, 3), q = nzR(-4, 4), m = R(-2, p);
        /* y = a^{-(x-p)} + q 의 그래프 (y=a^x 를 y축 대칭 후 평행이동) */
        const e = p - m, v = fpow(a, e);
        const ans = fadd(v, F(q));
        const ev = Math.pow(a.n, p - m) + q; eqN(num(ans), ev, 'refl');
        return { q: r`함수 $y=${a.n}^{x}$ 의 그래프를 $y$ 축에 대하여 대칭이동한 뒤, $x$ 축의 방향으로 $${p}$ 만큼, $y$ 축의 방향으로 $${q}$ 만큼 평행이동한 그래프를 $y=g(x)$ 라 할 때, $g(${m})$ 의 값을 구하시오.`,
          a: sol([r`$y$ 축 대칭: $y=${a.n}^{-x}$`, r`평행이동: $g(x)=${a.n}^{-(x-${p})}${sgn(q)}$`, r`$g(${m})=${a.n}^{${p}-(${m})}${sgn(q)}=${a.n}^{${e}}${sgn(q)}$`, r`$=${ftex(v)}${sgn(q)}$`], ftex(ans)) };
      },
      () => {
        const a = pick(smallBases);
        const bs = [[2, 2], [4, 3], [8, 2], [2, 5], [4, 4], [8, 3], [2, 7], [16, 1], [16, 2], [4, 5]];
        const picks = shuffle(bs).slice(0, 3);
        const vals = picks.map(([b, e]) => Math.log2(b) * e);
        if (new Set(vals).size < 3) throw new Error('dup');
        const names = picks.map(([b, e]) => b + '^{' + e + '}');
        const order = picks.map((p, i) => ({ t: names[i], v: vals[i] })).sort((x, y) => x.v - y.v);
        return { q: r`세 수 $A=${names[0]},\ B=${names[1]},\ C=${names[2]}$ 를 작은 것부터 순서대로 쓰시오.`,
          a: sol([r`밑을 $2$ 로 통일합니다: ` + picks.map(([b, e], i) => r`$${names[i]}=2^{${vals[i]}}$`).join(', '), r`밑이 $1$ 보다 크므로 지수가 클수록 큽니다.`], order.map(o => o.t).join(' \\lt ')) };
      },
    ],
    3: [
      () => {
        const a = pick(bases), p = R(-2, 2), q = nzR(-3, 3), m = R(-2, 1), n = m + R(2, 4);
        const f = x => fadd(fpow(a, x - p), F(q));
        const lo = f(m), hi = f(n);
        const mx = inc(a) ? hi : lo, mn = inc(a) ? lo : hi;
        const sum = fadd(mx, mn);
        const ex = 'x' + sgn0(-p);
        return { q: r`$${m}\le x\le ${n}$ 에서 함수 $y=${powT(a, ex)}${sgn(q)}$ 의 최댓값을 $M$, 최솟값을 $m$ 이라 할 때 $M+m$ 의 값을 구하시오.`,
          a: sol([inc(a) ? r`밑 $${bT(a)}\gt1$ 이므로 $x$ 가 커질수록 $y$ 도 커집니다. 최솟값은 $x=${m}$, 최댓값은 $x=${n}$ 일 때입니다.` : r`밑 $0\lt${bT(a)}\lt1$ 이므로 $x$ 가 커질수록 $y$ 는 작아집니다. 최댓값은 $x=${m}$, 최솟값은 $x=${n}$ 일 때입니다.`,
            r`$M=${ftex(mx)},\ m=${ftex(mn)}$`, r`$M+m=${ftex(sum)}$`], ftex(sum)) };
      },
      () => {
        const k = R(1, 4), b = pick([2, 3]), m1 = 1, m2 = 2;
        const v1 = k * b, v2 = k * b * b;
        const ask = pick([0, 3]), ans = k * Math.pow(b, ask);
        return { q: r`함수 $f(x)=k\cdot b^{x}$ ($b\gt0,\ b\ne1$) 의 그래프가 두 점 $(${m1},\ ${v1})$, $(${m2},\ ${v2})$ 를 지날 때, $f(${ask})$ 의 값을 구하시오.`,
          a: sol([r`$kb=${v1},\ kb^{2}=${v2}$`, r`두 식을 나누면 $b=\dfrac{${v2}}{${v1}}=${b}$, $k=\dfrac{${v1}}{${b}}=${k}$`, r`$f(x)=${k}\cdot${b}^{x}$ 이므로 $f(${ask})=${k}\times${Math.pow(b, ask)}=${ans}$`], '' + ans) };
      },
      () => {
        const m = R(0, 2), n = m + R(1, 2);
        const sl = F(Math.pow(2, n) - Math.pow(2, m), n - m);
        return { q: r`곡선 $y=2^{x}$ 위의 두 점 $A(${m},\ 2^{${m}})$, $B(${n},\ 2^{${n}})$ 를 지나는 직선 $AB$ 의 기울기를 구하시오.`,
          a: sol([r`$A(${m},\ ${Math.pow(2, m)}),\ B(${n},\ ${Math.pow(2, n)})$`, r`기울기 $=\dfrac{${Math.pow(2, n)}-${Math.pow(2, m)}}{${n}-${m}}=\dfrac{${Math.pow(2, n) - Math.pow(2, m)}}{${n - m}}$`], ftex(sl)) };
      },
      () => {
        const a = pick(smallBases), k = R(1, 3), j = R(1, 3);
        /* y=a^x 위의 점 P(k, a^k), y=a^{-x}... : y=a^x 와 y축 대칭인 y=a^{-x} 위의 점 Q(-k, a^k) */
        const len = 2 * k;
        return { q: r`곡선 $y=${a.n}^{x}$ 위의 점 $P$ 의 $x$ 좌표가 $${k}$ 이다. 곡선 $y=${a.n}^{-x}$ 위의 점 $Q$ 의 $y$ 좌표가 점 $P$ 의 $y$ 좌표와 같고 $Q$ 의 $x$ 좌표가 음수일 때, 선분 $PQ$ 의 길이를 구하시오.`,
          a: sol([r`$P(${k},\ ${Math.pow(a.n, k)})$`, r`$${a.n}^{-x}=${Math.pow(a.n, k)}$ 에서 $-x=${k}$, 즉 $x=-${k}$ 이므로 $Q(-${k},\ ${Math.pow(a.n, k)})$`, r`두 점의 $y$ 좌표가 같으므로 $PQ=${k}-(-${k})=${len}$`], '' + len) };
      },
    ],
  };

  function nzR(lo, hi) { let v; do { v = R(lo, hi); } while (v === 0); return v; }

  /* ═════════════ 1. 로그함수의 그래프와 성질 ═════════════ */
  const S1 = {
    1: [
      () => {
        const a = pick([F(2), F(3), F(5), F(10)]), k = R(-2, 4);
        const v = fpow(a, k);
        return { q: r`함수 $f(x)=\log_{${a.n}} x$ 에 대하여 $f\left(${ftex(v)}\right)$ 의 값을 구하시오.`,
          a: sol([r`$f\left(${ftex(v)}\right)=\log_{${a.n}}${ftex(v)}$`, r`$${ftex(v)}=${a.n}^{${k}}$ 이므로 $\log_{${a.n}}${a.n}^{${k}}=${k}$`], '' + k) };
      },
      () => {
        const a = pick(fracBases), k = R(1, 3);
        const v = fpow(a, k);
        return { q: r`함수 $f(x)=\log_{\frac{${a.n}}{${a.d}}} x$ 에 대하여 $f\left(${ftex(v)}\right)$ 의 값을 구하시오.`,
          a: sol([r`$${ftex(v)}=\left(\dfrac{${a.n}}{${a.d}}\right)^{${k}}$ 이므로`, r`$f\left(${ftex(v)}\right)=\log_{\frac{${a.n}}{${a.d}}}\left(\dfrac{${a.n}}{${a.d}}\right)^{${k}}=${k}$`], '' + k) };
      },
      () => {
        const a = pick(intBases), k = R(1, 3);
        const v = Math.pow(a.n, k);
        return { q: r`로그함수 $y=\log_a x$ 의 그래프가 점 $(${v},\ ${k})$ 를 지날 때, $a$ 의 값을 구하시오. (단, $a\gt0,\ a\ne1$)`,
          a: sol([r`$\log_a ${v}=${k}$ 이므로 $a^{${k}}=${v}$`, r`$${v}=${a.n}^{${k}}$ 이므로 $a=${a.n}$`], '' + a.n) };
      },
      () => {
        const a = pick(bases), p = nzR(-5, 5), q = nzR(-4, 4);
        return { q: r`함수 $y=${logT(a, '(x' + sgn(-p) + ')')}${sgn(q)}$ 의 그래프의 점근선의 방정식을 구하시오.`,
          a: sol([r`$y=\log_a(x-p)+q$ 의 점근선은 $x=p$ 입니다.`, r`$x${sgn(-p)}=x-(${p})$ 이므로 $p=${p}$`], 'x=' + p) };
      },
      () => {
        const a = pick(intBases), p = R(1, 6), b = R(2, 4);
        /* a(x - p) > 0 꼴이 아니라 x-p>0, 또는 b x + c > 0 */
        const c = R(1, 9) * (Math.random() < 0.5 ? 1 : -1);
        const bound = F(-c, b);
        return { q: r`함수 $y=${logT(a, '(' + b + 'x' + sgn(c) + ')')}$ 의 정의역을 구하시오.`,
          a: sol([r`진수가 양수이어야 하므로 $${b}x${sgn(c)}\gt0$`, r`$${b}x\gt${-c}$ 이므로 $x\gt${ftex(bound)}$`], 'x\\gt ' + ftex(bound)) };
      },
    ],
    2: [
      () => {
        const a = pick(smallBases), p = nzR(-3, 3), q = nzR(-3, 3), k = R(0, 3);
        const x0 = p + Math.pow(a.n, k), y0 = q + k;
        const inner = 'x' + sgn(-p);
        return { q: r`함수 $f(x)=${logT(a, '(' + inner + ')')}${sgn(q)}$ 에 대하여 $f(${x0})$ 의 값을 구하시오.`,
          a: sol([r`$f(${x0})=\log_{${a.n}}(${x0}${sgn(-p)})${sgn(q)}=\log_{${a.n}}${Math.pow(a.n, k)}${sgn(q)}$`, r`$=${k}${sgn(q)}=${y0}$`], '' + y0) };
      },
      () => {
        const a = pick(smallBases), p = R(-3, 3), q = R(-3, 3), k = R(1, 3);
        const m = q + Math.pow(a.n, k);
        const ans = p + k;
        const e = 'x' + sgn0(-p);
        return { q: r`함수 $y=${a.n}^{${e}}${sgn(q)}$ 의 역함수를 $g(x)$ 라 할 때, $g(${m})$ 의 값을 구하시오.`,
          a: sol([r`$g(${m})=t$ 라 하면 $${a.n}^{t${sgn0(-p)}}${sgn(q)}=${m}$ (원래 함수에 $x=t$ 를 대입)`, r`$${a.n}^{t${sgn0(-p)}}=${m - q}=${a.n}^{${k}}$ 이므로 $t${sgn0(-p)}=${k}$`, r`따라서 $t=${ans}$`], '' + ans) };
      },
      () => {
        const a = pick([F(2), F(3), F(5)]), c = R(2, 3);
        /* log_a x1 < c < log_a x2 가 되도록 x1 < a^c < x2 (밑>1) */
        const lo = Math.pow(a.n, c - 1) + R(1, Math.pow(a.n, c - 1) * (a.n - 1) - 1);
        const hi = Math.pow(a.n, c) + R(1, 4) * a.n;
        const items = shuffle([
          { t: logT(a, lo), v: Math.log(lo) / Math.log(a.n) },
          { t: '' + c, v: c },
          { t: logT(a, hi), v: Math.log(hi) / Math.log(a.n) },
        ]);
        const order = items.slice().sort((x, y) => x.v - y.v);
        for (let i = 1; i < 3; i++) if (order[i].v - order[i - 1].v < 1e-6) throw new Error('tie');
        return { q: r`세 수 $${items[0].t},\ ${items[1].t},\ ${items[2].t}$ 를 작은 것부터 순서대로 쓰시오.`,
          a: sol([r`$${c}=\log_{${a.n}}${Math.pow(a.n, c)}$ 로 나타내어 진수를 비교합니다.`, r`밑 $${a.n}\gt1$ 이므로 진수가 클수록 로그의 값도 큽니다. 진수: $${lo},\ ${Math.pow(a.n, c)},\ ${hi}$`], order.map(o => o.t).join(' \\lt ')) };
      },
      () => {
        const a = pick(smallBases), i = R(1, 4), j = R(1, 4), k = R(1, 3);
        const ans = i + j - k;
        return { q: r`$f(x)=\log_{${a.n}} x$ 일 때, $f(${Math.pow(a.n, i)})+f(${Math.pow(a.n, j)})-f(${Math.pow(a.n, k)})$ 의 값을 구하시오.`,
          a: sol([r`$f(${Math.pow(a.n, i)})=${i},\ f(${Math.pow(a.n, j)})=${j},\ f(${Math.pow(a.n, k)})=${k}$`, r`$${i}+${j}-${k}=${ans}$`], '' + ans) };
      },
    ],
    3: [
      () => {
        const a = pick(smallBases), p = R(-3, 2), q = nzR(-3, 3), i = R(0, 1), j = i + R(2, 3);
        const m = p + Math.pow(a.n, i), n = p + Math.pow(a.n, j);
        const mn = i + q, mx = j + q;
        return { q: r`$${m}\le x\le ${n}$ 에서 함수 $y=\log_{${a.n}}(x${sgn(-p)})${sgn(q)}$ 의 최댓값을 $M$, 최솟값을 $m$ 이라 할 때 $M+m$ 의 값을 구하시오.`,
          a: sol([r`밑 $${a.n}\gt1$ 이므로 $x$ 가 커질수록 $y$ 도 커집니다.`, r`최솟값: $x=${m}$ 일 때 $\log_{${a.n}}${Math.pow(a.n, i)}${sgn(q)}=${mn}$`, r`최댓값: $x=${n}$ 일 때 $\log_{${a.n}}${Math.pow(a.n, j)}${sgn(q)}=${mx}$`, r`$M+m=${mx}+(${mn})=${mx + mn}$`], '' + (mx + mn)) };
      },
      () => {
        const a = pick(smallBases), k = R(1, 3), v = Math.pow(a.n, k);
        /* y=a^x 위의 점 P(k, v) 와 y=log_a x 위의 점 Q(v, k) 는 y=x 에 대칭 */
        const d = v - k;
        return { q: r`곡선 $y=${a.n}^{x}$ 위의 점 $P(${k},\ ${v})$ 와 곡선 $y=\log_{${a.n}}x$ 위의 점 $Q$ 는 직선 $y=x$ 에 대하여 대칭이다. 선분 $PQ$ 의 길이를 구하시오.`,
          a: sol([r`$y=${a.n}^{x}$ 과 $y=\log_{${a.n}}x$ 는 서로 역함수이므로 그래프가 $y=x$ 에 대하여 대칭입니다.`, r`따라서 $Q(${v},\ ${k})$`, r`$PQ=\sqrt{(${v}-${k})^{2}+(${k}-${v})^{2}}=\sqrt{2}\times${d}=${d}\sqrt{2}$`], d + '\\sqrt{2}') };
      },
      () => {
        const m = R(1, 2), n = m + R(1, 2);
        const sl = F(n - m, Math.pow(2, n) - Math.pow(2, m));
        return { q: r`곡선 $y=\log_2 x$ 위의 두 점 $A(${Math.pow(2, m)},\ ${m})$, $B(${Math.pow(2, n)},\ ${n})$ 를 지나는 직선 $AB$ 의 기울기를 구하시오.`,
          a: sol([r`기울기 $=\dfrac{${n}-${m}}{${Math.pow(2, n)}-${Math.pow(2, m)}}=\dfrac{${n - m}}{${Math.pow(2, n) - Math.pow(2, m)}}$`], ftex(sl)) };
      },
      () => {
        const a = pick(smallBases), kk = R(1, 3), q = -kk;
        const p = -Math.pow(a.n, kk);
        return { q: r`함수 $y=\log_{${a.n}}(x-p)${sgn(q)}$ 의 그래프가 원점을 지날 때, 상수 $p$ 의 값을 구하시오.`,
          a: sol([r`$x=0,\ y=0$ 을 대입하면 $0=\log_{${a.n}}(-p)${sgn(q)}$`, r`$\log_{${a.n}}(-p)=${kk}$ 이므로 $-p=${a.n}^{${kk}}=${Math.pow(a.n, kk)}$`, r`따라서 $p=${p}$`], '' + p) };
      },
    ],
  };

  /* ═════════════ 2. 지수·로그 방정식 ═════════════ */
  const S2 = {
    1: [
      () => {
        const a = pick(intBases), k = R(-3, 4);
        const v = fpow(a, k);
        return { q: r`방정식 $${a.n}^{x}=${ftex(v)}$ 을 푸시오.`,
          a: sol([r`$${ftex(v)}=${a.n}^{${k}}$ 이므로 $${a.n}^{x}=${a.n}^{${k}}$`, r`밑이 같으므로 지수를 비교하면 $x=${k}$`], 'x=' + k) };
      },
      () => {
        const a = pick(smallBases), p = nzR(-4, 4), k = R(1, 4);
        const x0 = k + p;
        return { q: r`방정식 $${a.n}^{x${sgn(-p)}}=${Math.pow(a.n, k)}$ 을 푸시오.`,
          a: sol([r`$${Math.pow(a.n, k)}=${a.n}^{${k}}$ 이므로 $x${sgn(-p)}=${k}$`, r`$x=${k}${sgn(p)}=${x0}$`], 'x=' + x0) };
      },
      () => {
        const a = pick(smallBases), k = R(-2, 4);
        const v = fpow(a, k);
        return { q: r`방정식 $\log_{${a.n}} x=${k}$ 을 푸시오.`,
          a: sol([r`로그의 정의에 의해 $x=${a.n}^{${k}}$`, r`$x=${ftex(v)}$`], 'x=' + ftex(v)) };
      },
      () => {
        const a = pick(smallBases), p = R(1, 6), k = R(1, 3);
        const x0 = Math.pow(a.n, k) - p;
        return { q: r`방정식 $\log_{${a.n}}(x+${p})=${k}$ 을 푸시오.`,
          a: sol([r`진수 조건: $x+${p}\gt0$`, r`로그의 정의에 의해 $x+${p}=${a.n}^{${k}}=${Math.pow(a.n, k)}$`, r`$x=${Math.pow(a.n, k)}-${p}=${x0}$ (진수 $${Math.pow(a.n, k)}\gt0$ 이므로 적합)`], 'x=' + x0) };
      },
    ],
    2: [
      () => {
        const a = pick(smallBases);
        let i = R(0, 2), j = R(1, 4); if (i === j) j = i + 1;
        if (i > j) { const t = i; i = j; j = t; }
        const S = Math.pow(a.n, i) + Math.pow(a.n, j), Pp = Math.pow(a.n, i + j);
        return { q: r`방정식 $${a.n}^{2x}-${S}\cdot${a.n}^{x}+${Pp}=0$ 의 모든 실근의 합을 구하시오.`,
          a: sol([r`$t=${a.n}^{x}\ (t\gt0)$ 으로 놓으면 $t^{2}-${S}t+${Pp}=0$`, r`$(t-${Math.pow(a.n, i)})(t-${Math.pow(a.n, j)})=0$ 이므로 $t=${Math.pow(a.n, i)}$ 또는 $t=${Math.pow(a.n, j)}$`, r`$${a.n}^{x}=${a.n}^{${i}}$ 또는 $${a.n}^{x}=${a.n}^{${j}}$ 이므로 $x=${i}$ 또는 $x=${j}$`, r`실근의 합: $${i}+${j}=${i + j}$`], '' + (i + j)) };
      },
      () => {
        const a = pick(smallBases);
        const i = R(0, 2), j = i + R(1, 2);
        const d = Math.pow(a.n, j) - Math.pow(a.n, i), x0 = Math.pow(a.n, i);
        return { q: r`방정식 $\log_{${a.n}}x+\log_{${a.n}}(x+${d})=${i + j}$ 를 푸시오.`,
          a: sol([r`진수 조건: $x\gt0$ 이고 $x+${d}\gt0$, 즉 $x\gt0$`, r`$\log_{${a.n}}x(x+${d})=${i + j}$ 에서 $x(x+${d})=${a.n}^{${i + j}}=${Math.pow(a.n, i + j)}$`, r`$x^{2}+${d}x-${Math.pow(a.n, i + j)}=0$, $(x-${x0})(x+${Math.pow(a.n, j)})=0$`, r`$x\gt0$ 이므로 $x=${x0}$`], 'x=' + x0) };
      },
      () => {
        const p = pick([[4, 2], [8, 3], [9, 3], [27, 3], [16, 4], [25, 5], [32, 5], [4, 5], [8, 4], [9, 5]]);
        const base = p[0], root = Math.round(Math.pow(base, 1 / (p[1] > 1 ? 1 : 1)));
        /* base^x = c 꼴: base=a^s, c=a^t → x = t/s */
        const a = pick([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [16, 2, 4], [25, 5, 2], [32, 2, 5], [81, 3, 4]]);
        const t = R(1, 8);
        const c = Math.pow(a[1], t);
        const x0 = F(t, a[2]);
        const bb = Math.pow(a[1], 1); void bb; void root;
        return { q: r`방정식 $${a[0]}^{x}=${c}$ 을 푸시오.`,
          a: sol([r`$${a[0]}=${a[1]}^{${a[2]}}$, $${c}=${a[1]}^{${t}}$ 이므로 $${a[1]}^{${a[2]}x}=${a[1]}^{${t}}$`, r`지수를 비교하면 $${a[2]}x=${t}$`], 'x=' + ftex(x0)) };
      },
      () => {
        const a = pick(smallBases), p = R(1, 5), q = R(p + 2, p + 9);
        const x0 = F(q - p, 2);
        if (!(num(x0) + p > 0 && q - num(x0) > 0)) throw new Error('domain');
        return { q: r`방정식 $\log_{${a.n}}(x+${p})=\log_{${a.n}}(${q}-x)$ 를 푸시오.`,
          a: sol([r`진수 조건: $x+${p}\gt0$, $${q}-x\gt0$ 이므로 $-${p}\lt x\lt ${q}$`, r`밑이 같으므로 진수가 같습니다: $x+${p}=${q}-x$`, r`$2x=${q - p}$ 이므로 $x=${ftex(x0)}$ (조건을 만족)`], 'x=' + ftex(x0)) };
      },
    ],
    3: [
      () => {
        const a = pick(smallBases), i = R(1, 3);
        const rhs = F(Math.pow(a.n, 2 * i) + 1, Math.pow(a.n, i));
        return { q: r`방정식 $${a.n}^{x}+${a.n}^{-x}=${ftex(rhs)}$ 의 모든 실근의 제곱의 합을 구하시오.`,
          a: sol([r`$t=${a.n}^{x}\ (t\gt0)$ 이라 하면 $t+\dfrac{1}{t}=${ftex(rhs)}$`, r`$t=${a.n}^{${i}}=${Math.pow(a.n, i)}$ 또는 $t=${a.n}^{-${i}}=\dfrac{1}{${Math.pow(a.n, i)}}$ (두 해는 서로 역수)`, r`따라서 $x=${i}$ 또는 $x=-${i}$`, r`제곱의 합: $${i * i}+${i * i}=${2 * i * i}$`], '' + 2 * i * i) };
      },
      () => {
        const a = pick(smallBases);
        let i = R(-1, 3), j = R(-1, 3); if (i === j) j = i + 1;
        const S = i + j, Pp = i * j;
        const x1 = Math.pow(a.n, i), x2 = Math.pow(a.n, j);
        const prod = fpow(a, S);
        eqF(prod, fmul(F(1, 1), fmul(i >= 0 ? F(x1) : F(1, Math.pow(a.n, -i)), j >= 0 ? F(x2) : F(1, Math.pow(a.n, -j)))), 'prod');
        const mid = Pp === 0 ? '' : sgn(Pp);
        return { q: r`방정식 $(\log_{${a.n}}x)^{2}${S === 0 ? '' : sgn(-S) + '\\log_{' + a.n + '}x'}${mid}=0$ 의 두 근의 곱을 구하시오.`,
          a: sol([r`$t=\log_{${a.n}}x$ 라 하면 $t^{2}${S === 0 ? '' : sgn(-S) + 't'}${mid}=0$`, r`$(t-${i})(t-${j})=0$ 이므로 $t=${i}$ 또는 $t=${j}$`.replace('-' + (i < 0 ? i : i), i < 0 ? '+' + (-i) : '-' + i).replace('-' + j, j < 0 ? '+' + (-j) : '-' + j), r`$x=${a.n}^{${i}}$ 또는 $x=${a.n}^{${j}}$`, r`두 근의 곱: $${a.n}^{${i}+${j}}=${a.n}^{${S}}=${ftex(prod)}$`], ftex(prod)) };
      },
      () => {
        const a = pick(smallBases), m = R(1, 2), n = R(1, 2), i = n + R(0, 2);
        const V = Math.pow(a.n, i + m) + Math.pow(a.n, i - n);
        return { q: r`방정식 $${a.n}^{x+${m}}+${a.n}^{x-${n}}=${V}$ 을 푸시오.`,
          a: sol([r`$${a.n}^{x+${m}}=${a.n}^{${m}}\cdot${a.n}^{x},\ ${a.n}^{x-${n}}=\dfrac{${a.n}^{x}}{${a.n}^{${n}}}$ 이므로 $${a.n}^{x}=t$ 라 하면 $\left(${Math.pow(a.n, m)}+\dfrac{1}{${Math.pow(a.n, n)}}\right)t=${V}$`, r`$${ftex(fadd(F(Math.pow(a.n, m)), F(1, Math.pow(a.n, n))))}\,t=${V}$ 에서 $t=${Math.pow(a.n, i)}$`, r`$${a.n}^{x}=${a.n}^{${i}}$ 이므로 $x=${i}$`], 'x=' + i) };
      },
      () => {
        const a = pick(smallBases), i = pick([-2, -1, 1, 2, 3, 4]);
        const V = F(3 * i, 2);
        return { q: r`방정식 $\log_{${a.n}}x+\log_{${Math.pow(a.n, 2)}}x=${ftex(V)}$ 을 푸시오.`,
          a: sol([r`$\log_{${Math.pow(a.n, 2)}}x=\dfrac{1}{2}\log_{${a.n}}x$ 이므로 좌변은 $\dfrac{3}{2}\log_{${a.n}}x$`, r`$\dfrac{3}{2}\log_{${a.n}}x=${ftex(V)}$ 에서 $\log_{${a.n}}x=${i}$`, r`$x=${a.n}^{${i}}=${ftex(fpow(a, i))}$`], 'x=' + ftex(fpow(a, i))) };
      },
    ],
  };

  /* ═════════════ 3. 지수·로그 부등식 ═════════════ */
  const ops = ['lt', 'le', 'gt', 'ge'];
  const S3 = {
    1: [
      () => {
        const a = pick(bases), k = R(-3, 4), op = pick(ops);
        const v = fpow(a, k);
        const fo = inc(a) ? op : FLIP[op];
        const t = 'x ' + OP[fo] + ' ' + k;
        gridCheck(x => CMP[op](pw(a, x), num(v)), x => CMP[fo](x, k), -8, 8, 'ineq1');
        return { q: r`부등식 $${powT(a, 'x')} ${OP[op]} ${ftex(v)}$ 을 푸시오.`,
          a: sol([r`$${ftex(v)}=${powT(a, k)}$ 이므로 $${powT(a, 'x')} ${OP[op]} ${powT(a, k)}$`, inc(a) ? r`밑 $${bT(a)}\gt1$ 이므로 부등호 방향이 그대로입니다: $${t}$` : r`밑 $0\lt${bT(a)}\lt1$ 이므로 부등호 방향이 바뀝니다: $${t}$`], t) };
      },
      () => {
        const a = pick(smallBases), k = R(1, 4), op = pick(ops);
        const t = 'x ' + OP[op] + ' ' + k;
        gridCheck(x => CMP[op](pw(a, x), Math.pow(a.n, k)), x => CMP[op](x, k), -6, 8, 'ineq1b');
        return { q: r`부등식 $${a.n}^{x} ${OP[op]} ${Math.pow(a.n, k)}$ 을 푸시오.`,
          a: sol([r`$${Math.pow(a.n, k)}=${a.n}^{${k}}$ 이므로 $${a.n}^{x} ${OP[op]} ${a.n}^{${k}}$`, r`밑 $${a.n}\gt1$ 이므로 $${t}$`], t) };
      },
      () => {
        const a = pick(bases), k = R(-2, 3), op = pick(ops);
        const val = fpow(a, k);
        const s = logSol(a, op, val);
        gridCheck(x => x > 0 && CMP[op](lg(a, x), k), s.f, -1, 12, 'logineq');
        return { q: r`부등식 $${logT(a, 'x')} ${OP[op]} ${k}$ 을 푸시오.`,
          a: sol([r`진수 조건: $x\gt0$`, r`$${k}=${logT(a, bT(fpow(a, k)).includes('frac') ? '' : '')}$`.replace(/.*/, r`$x$ 와 $${powT(a, k)}=${ftex(val)}$ 를 비교합니다.`), inc(a) ? r`밑이 $1$ 보다 크므로 부등호 방향은 그대로입니다.` : r`밑이 $1$ 보다 작으므로 부등호 방향이 바뀝니다.`, r`따라서 $${s.t}$`], s.t) };
      },
      () => {
        const a = pick(smallBases);
        const N = R(20, 400);
        let cnt = 0; for (let x = 1; Math.pow(a.n, x) <= N; x++) cnt++;
        const k = cnt;
        return { q: r`부등식 $${a.n}^{x}\le ${N}$ 을 만족시키는 자연수 $x$ 의 개수를 구하시오.`,
          a: sol([r`$x=1,2,3,\cdots$ 를 차례로 대입합니다. $${a.n}^{${k}}=${Math.pow(a.n, k)}\le ${N}$ 이고 $${a.n}^{${k + 1}}=${Math.pow(a.n, k + 1)}\gt ${N}$`, r`따라서 $x=1,2,\cdots,${k}$ 이므로 $${k}$ 개`], '' + k) };
      },
    ],
    2: [
      () => {
        const a = pick(bases), p = nzR(-4, 4), q = nzR(-3, 6), op = pick(ops);
        const fo = inc(a) ? op : FLIP[op];
        const lim = q - p;
        const t = 'x ' + OP[fo] + ' ' + lim;
        gridCheck(x => CMP[op](pw(a, x + p), pw(a, q)), x => CMP[fo](x, lim), -12, 12, 'ineq2a');
        return { q: r`부등식 $${powT(a, 'x' + sgn(p))} ${OP[op]} ${powT(a, q)}$ 을 푸시오.`,
          a: sol([inc(a) ? r`밑 $${bT(a)}\gt1$ 이므로 지수끼리 부등호 방향 그대로 비교: $x${sgn(p)} ${OP[op]} ${q}$` : r`밑 $0\lt${bT(a)}\lt1$ 이므로 부등호 방향을 바꾸어 비교: $x${sgn(p)} ${OP[fo]} ${q}$`, r`$x ${OP[fo]} ${q}${sgn(-p)}=${lim}$`], t) };
      },
      () => {
        const a = pick(smallBases);
        const i = R(0, 2), j = i + R(1, 2);
        const S = Math.pow(a.n, i) + Math.pow(a.n, j), Pp = Math.pow(a.n, i + j);
        gridCheck(x => { const t = Math.pow(a.n, x); return t * t - S * t + Pp < 0; }, x => x > i && x < j, -4, 8, 'ineq2b');
        return { q: r`부등식 $${a.n}^{2x}-${S}\cdot${a.n}^{x}+${Pp}\lt0$ 을 푸시오.`,
          a: sol([r`$t=${a.n}^{x}\ (t\gt0)$ 으로 놓으면 $t^{2}-${S}t+${Pp}\lt0$`, r`$(t-${Math.pow(a.n, i)})(t-${Math.pow(a.n, j)})\lt0$ 이므로 $${Math.pow(a.n, i)}\lt t\lt ${Math.pow(a.n, j)}$`, r`$${a.n}^{${i}}\lt ${a.n}^{x}\lt ${a.n}^{${j}}$ 이고 밑이 $1$ 보다 크므로 $${i}\lt x\lt ${j}$`], `${i} \\lt x \\lt ${j}`) };
      },
      () => {
        const a = pick(bases), p = R(-3, 3), k = R(-1, 2);
        const val = fpow(a, k);
        const op = pick(['lt', 'gt']);
        const lim = fadd(val, F(p));
        /* log_a(x-p) op k   (x-p>0) */
        const s = logSol(a, op, val);
        const t = (() => {
          const g = s.t;
          if (!g.startsWith('0')) return 'x ' + g.replace(/^x\s*/, '').replace(/ (-?\d.*|\\frac.*)$/, m => m).trim();
          return g;
        })();
        void t;
        /* 직접 구간 구성: u = x-p */
        let tex;
        const L = ftex(lim), P0 = '' + p;
        const incB = inc(a);
        const bigger = (op === 'gt') === incB;      /* x-p > a^k 이면 오른쪽 */
        if (incB) tex = op === 'gt' ? 'x \\gt ' + L : P0 + ' \\lt x \\lt ' + L;
        else tex = op === 'gt' ? P0 + ' \\lt x \\lt ' + L : 'x \\gt ' + L;
        void bigger;
        gridCheck(x => x - p > 0 && CMP[op](lg(a, x - p), k), x => {
          if (incB) return op === 'gt' ? x > num(lim) : (x > p && x < num(lim));
          return op === 'gt' ? (x > p && x < num(lim)) : x > num(lim);
        }, -10, 14, 'logineq2');
        return { q: r`부등식 $${logT(a, '(x' + sgn(-p) + ')')} ${OP[op]} ${k}$ 을 푸시오.`,
          a: sol([r`진수 조건: $x${sgn(-p)}\gt0$ 이므로 $x\gt ${p}$`, r`$${k}=\log_{${bT(a)}}${ftex(val)}$ 로 보고 $x${sgn(-p)}$ 와 $${ftex(val)}$ 를 비교합니다. ` + (incB ? r`밑이 $1$ 보다 크므로 부등호 방향은 그대로입니다.` : r`밑이 $1$ 보다 작으므로 부등호 방향이 바뀝니다.`), r`$x$ 의 범위를 진수 조건과 함께 정리하면 $${tex}$`], tex) };
      },
      () => {
        const a = pick(smallBases), p = R(1, 5), q = R(p + 1, p + 8);
        const lo = F(q - p, 2);
        const tex = ftex(lo) + ' \\le x \\lt ' + q;
        gridCheck(x => x + p > 0 && q - x > 0 && Math.log(x + p) >= Math.log(q - x), x => x >= num(lo) && x < q, -8, 14, 'logineq2b');
        return { q: r`부등식 $\log_{${a.n}}(x+${p})\ge\log_{${a.n}}(${q}-x)$ 을 푸시오.`,
          a: sol([r`진수 조건: $x+${p}\gt0$, $${q}-x\gt0$ 이므로 $-${p}\lt x\lt ${q}$`, r`밑 $${a.n}\gt1$ 이므로 $x+${p}\ge ${q}-x$, 즉 $x\ge ${ftex(lo)}$`, r`진수 조건과 공통 범위: $${tex}$`], tex) };
      },
    ],
    3: [
      () => {
        const a = pick(smallBases);
        let i = R(-1, 2), j = i + R(1, 3);
        const S = i + j, Pp = i * j;
        const L = ftex(fpow(a, i)), U = ftex(fpow(a, j));
        const tex = L + ' \\le x \\le ' + U;
        gridCheck(x => { if (x <= 0) return false; const t = lg(a, x); return t * t - S * t + Pp <= 0; }, x => x >= num(fpow(a, i)) && x <= num(fpow(a, j)), -1, 20, 'logquad');
        const mid = (S === 0 ? '' : sgn(-S) + '\\log_{' + a.n + '}x') + (Pp === 0 ? '' : sgn(Pp));
        return { q: r`부등식 $(\log_{${a.n}}x)^{2}${mid}\le0$ 을 푸시오.`,
          a: sol([r`진수 조건: $x\gt0$`, r`$t=\log_{${a.n}}x$ 라 하면 $t^{2}${S === 0 ? '' : sgn(-S) + 't'}${Pp === 0 ? '' : sgn(Pp)}\le0$, 즉 $(t-${i})(t-${j})\le0$ 이므로 $${i}\le t\le ${j}$`.replace('(t-' + i + ')', i < 0 ? '(t+' + (-i) + ')' : '(t-' + i + ')'), r`$${i}\le\log_{${a.n}}x\le ${j}$ 이고 밑이 $1$ 보다 크므로 $${a.n}^{${i}}\le x\le ${a.n}^{${j}}$`], tex) };
      },
      () => {
        const a = pick(smallBases);
        const i = R(0, 2), j = i + R(2, 4);
        const strict = Math.random() < 0.5;
        const S = Math.pow(a.n, i) + Math.pow(a.n, j), Pp = Math.pow(a.n, i + j);
        const cntv = strict ? j - i - 1 : j - i + 1;
        let cnt = 0;
        for (let x = -10; x <= 20; x++) { const t = Math.pow(a.n, x); const v = t * t - S * t + Pp; if (strict ? v < -1e-9 : v <= 1e-9) cnt++; }
        eqN(cnt, cntv, 'cnt');
        return { q: r`부등식 $${a.n}^{2x}-${S}\cdot${a.n}^{x}+${Pp}${strict ? '\\lt' : '\\le'}0$ 을 만족시키는 정수 $x$ 의 개수를 구하시오.`,
          a: sol([r`$t=${a.n}^{x}\ (t\gt0)$ 이라 하면 $(t-${Math.pow(a.n, i)})(t-${Math.pow(a.n, j)})${strict ? '\\lt' : '\\le'}0$`, strict ? r`$${Math.pow(a.n, i)}\lt t\lt ${Math.pow(a.n, j)}$ 이므로 $${i}\lt x\lt ${j}$` : r`$${Math.pow(a.n, i)}\le t\le ${Math.pow(a.n, j)}$ 이므로 $${i}\le x\le ${j}$`, r`정수 $x$ 는 ` + (strict ? r`$${i + 1},\ \cdots,\ ${j - 1}$` : r`$${i},\ \cdots,\ ${j}$`) + r` 이므로 $${cntv}$ 개`], '' + cntv) };
      },
      () => {
        const a = pick([F(2), F(3), F(1, 2), F(1, 3)]);
        let i = R(-2, 1), j = i + R(2, 4);
        const S = i + j, Pp = i * j;
        const incB = inc(a);
        const tex = incB ? `${i} \\lt x \\lt ${j}` : `x \\lt ${i} \\text{ 또는 } x \\gt ${j}`;
        const rhs = (S === 0 ? '' : S + 'x') ;
        /* a^{x^2} < a^{S x - P}  <=>  (밑>1) x^2 - Sx + P < 0 */
        const expr = 'Sx'; void expr; void rhs;
        const rt = (S === 0 ? '' : (S === 1 ? 'x' : S === -1 ? '-x' : S + 'x')) + (Pp === 0 ? '' : sgn(-Pp)) || '0';
        const rt2 = rt.replace(/^\+/, '');
        gridCheck(x => pw(a, x * x) < pw(a, S * x - Pp), x => incB ? (x > i && x < j) : (x < i || x > j), -8, 9, 'ineq3');
        return { q: r`부등식 $${powT(a, 'x^{2}')}\lt ${powT(a, rt2)}$ 을 푸시오.`,
          a: sol([incB ? r`밑 $${bT(a)}\gt1$ 이므로 $x^{2}\lt ${rt2}$` : r`밑 $0\lt${bT(a)}\lt1$ 이므로 부등호 방향이 바뀌어 $x^{2}\gt ${rt2}$`, r`$x^{2}${S === 0 ? '' : sgn(-S) + 'x'}${Pp === 0 ? '' : sgn(Pp)}${incB ? '\\lt' : '\\gt'}0$, 즉 $(x-${i})(x-${j})${incB ? '\\lt' : '\\gt'}0$`.replace('(x-' + i + ')', i < 0 ? '(x+' + (-i) + ')' : '(x-' + i + ')').replace('(x-' + j + ')', j < 0 ? '(x+' + (-j) + ')' : '(x-' + j + ')'), r`따라서 $${tex}$`], tex) };
      },
      () => {
        const a = pick(smallBases), i = R(0, 2), j = i + R(1, 2);
        const d = Math.pow(a.n, j) - Math.pow(a.n, i), top = Math.pow(a.n, j);
        const tex = d + ' \\lt x \\le ' + top;
        gridCheck(x => x > 0 && x - d > 0 && Math.log(x) / Math.log(a.n) + Math.log(x - d) / Math.log(a.n) <= i + j + 1e-12, x => x > d && x <= top, -2, 40, 'logsum');
        return { q: r`부등식 $\log_{${a.n}}x+\log_{${a.n}}(x-${d})\le ${i + j}$ 을 푸시오.`,
          a: sol([r`진수 조건: $x\gt0$ 이고 $x-${d}\gt0$ 이므로 $x\gt ${d}$`, r`$\log_{${a.n}}x(x-${d})\le ${i + j}$ 에서 $x(x-${d})\le ${a.n}^{${i + j}}=${Math.pow(a.n, i + j)}$`, r`$x^{2}-${d}x-${Math.pow(a.n, i + j)}\le0$, $(x-${top})(x+${Math.pow(a.n, i)})\le0$ 이므로 $-${Math.pow(a.n, i)}\le x\le ${top}$`, r`진수 조건과 공통 범위: $${tex}$`], tex) };
      },
    ],
  };

  window.GEN = window.GEN || {};
  window.GEN.expfn = [S0, S1, S2, S3];
})();

/* 고2 미적분Ⅰ · 정적분의 활용 문제 생성기 (GEN.intapp)
   0 곡선과 x축 사이의 넓이 / 1 두 곡선 사이의 넓이 / 2 속도와 거리
   level 1=기초, 2=응용, 3=심화. 모든 정답은 분수 계산(정확한 값)과 수치적분으로 두 번 검산하고, 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, nz, abs, F, fadd, fsub, fmul, ftex, poly, ev, pmul, sol } = window.H;

  /* ───────── 공통 도구 ───────── */
  const toF = v => (typeof v === 'number' ? F(v) : v);
  const fnum = f => f.n / f.d;
  const near = (a, b, w) => { if (!(abs(a - b) <= 1e-6 * Math.max(1, abs(b)))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w + ': ' + ftex(a) + ' vs ' + ftex(b)); };
  const mk = (q, steps, ans) => ({ q, a: sol(steps, ans) });
  const sgnT = n => (n < 0 ? `-${-n}` : `+${n}`);
  const ang = v => (v < 0 ? `(${v})` : `${v}`);
  const lead = k => (k === 1 ? '' : (k === -1 ? '-' : `${k}`));

  // 다항식(정수 계수, 높은 차수부터)의 부정적분(상수항 0) — 분수 계수
  const anti = c => { const n = c.length; return c.map((a, i) => F(a, n - i)).concat([F(0)]); };
  const evalA = (a, x) => { const xf = toF(x); return a.reduce((s, t) => fadd(fmul(s, xf), t), F(0)); };
  const defInt = (c, a, b) => { const A = anti(c); return fsub(evalA(A, b), evalA(A, a)); };
  const fabs = f => F(abs(f.n), f.d);
  const simpson = (c, a, b) => { const N = 2000, h = (b - a) / N; let s = ev(c, a) + ev(c, b); for (let i = 1; i < N; i++) s += ev(c, a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  // 경계점 pts(오름차순) 사이마다 |∫| 를 더한 넓이와 각 구간의 부호 있는 적분값
  const areaPts = (c, pts) => {
    let tot = F(0); const parts = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const v = defInt(c, pts[i], pts[i + 1]);
      near(fnum(v), simpson(c, pts[i], pts[i + 1]), 'simpson');
      parts.push(v); tot = fadd(tot, fabs(v));
    }
    return { tot, parts };
  };
  const fpoly = (cF, vr = 'x') => {
    const n = cF.length - 1; let s = '';
    cF.forEach((c, i) => {
      if (c.n === 0) return;
      const p = n - i, m = F(abs(c.n), c.d);
      const cs = (m.n === 1 && m.d === 1) ? '' : ftex(m);
      const body = p === 0 ? ftex(m) : cs + (p === 1 ? vr : `${vr}^{${p}}`);
      s += (c.n < 0 ? '-' : (s ? '+' : '')) + body;
    });
    return s || '0';
  };
  const intLine = (c, a, b, vr = 'x') => {
    const v = defInt(c, a, b);
    return { v, t: r`$\displaystyle\int_{${a}}^{${b}}\left(${poly(c, vr)}\right)d${vr}=\Big[${fpoly(anti(c), vr)}\Big]_{${a}}^{${b}}=${ftex(v)}$` };
  };
  const uniq = arr => [...new Set(arr)];
  const rootsPoly = rs => rs.reduce((p, x) => pmul(p, [1, -x]), [1]);
  const sc = (k, c) => c.map(a => a * k);
  const addP = (a, b) => { const n = Math.max(a.length, b.length), o = Array(n).fill(0); a.forEach((x, i) => o[n - a.length + i] += x); b.forEach((x, i) => o[n - b.length + i] += x); return o; };
  const ordMark = ['①', '②', '③', '④'];

  const g = window.GEN;

  // 구간별 적분 풀이 문장과 넓이 계산(공통): c 는 정수 계수, pts 는 경계점
  const areaSteps = (c, pts) => {
    const { tot, parts } = areaPts(c, pts);
    const steps = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const L = intLine(c, pts[i], pts[i + 1]);
      steps.push(L.t + (parts[i].n < 0 ? r` (값이 음수이므로 이 부분의 넓이는 절댓값 $${ftex(fabs(parts[i]))}$)` : (parts.length > 1 ? r` (넓이 $${ftex(parts[i])}$)` : '')));
    }
    return { tot, steps };
  };

  /* ═══════════════ 0. 곡선과 x축 사이의 넓이 ═══════════════ */
  const S0 = {
    1: [
      () => { // 위쪽에 있는 곡선 y=kx^2+m
        const k = R(1, 3), m = R(1, 6), u = R(-2, 1), v = u + R(1, 3);
        const c = [k, 0, m];
        const { tot, steps } = areaSteps(c, [u, v]);
        near(fnum(tot), simpson(c, u, v), 'S0L1a');
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축 및 두 직선 $x=${u},\ x=${v}$ 로 둘러싸인 부분의 넓이를 구하시오.`,
          [r`구간 $[${u},\ ${v}]$ 에서 $${poly(c)}\gt 0$ 이므로 넓이는 $\displaystyle\int_{${u}}^{${v}}(${poly(c)})\,dx$ 입니다.`, ...steps], ftex(tot));
      },
      () => { // 위로 볼록한 포물선과 x축
        const p = R(-3, 1), q = p + R(2, 6);
        const c = sc(-1, rootsPoly([p, q]));
        const { tot, steps } = areaSteps(c, [p, q]);
        eqF(tot, F((q - p) ** 3, 6), 'S0L1b');
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
          [r`$${poly(c)}=-(x${sgnT(-p)})(x${sgnT(-q)})$ 이므로 $x$ 축과 $x=${p},\ x=${q}$ 에서 만나고, $[${p},\ ${q}]$ 에서 $y\ge0$ 입니다.`, ...steps], ftex(tot));
      },
      () => { // y=kx^3, [0,t]
        const k = R(1, 4), t = R(1, 3);
        const c = [k, 0, 0, 0];
        const { tot, steps } = areaSteps(c, [0, t]);
        eqF(tot, F(k * t ** 4, 4), 'S0L1c');
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축 및 직선 $x=${t}$ 로 둘러싸인 부분의 넓이를 구하시오. (단, $x\ge0$)`,
          [r`$x\ge 0$ 에서 $y\ge0$ 이고, $x=0$ 에서 $x$ 축과 만나므로 구하는 넓이는 $\displaystyle\int_{0}^{${t}}${lead(k)}x^{3}\,dx$ 입니다.`, ...steps], ftex(tot));
      },
    ],
    2: [
      () => { // 삼차함수와 x축
        let rs; do { rs = [R(-3, 2), R(-3, 4), R(-3, 4)].sort((a, b) => a - b); } while (new Set(rs).size < 3 || rs[2] - rs[0] > 6);
        const a = pick([1, 1, 2, -1, -2]);
        const c = sc(a, rootsPoly(rs));
        const { tot, steps } = areaSteps(c, rs);
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축으로 둘러싸인 두 부분의 넓이의 합을 구하시오.`,
          [r`$${poly(c)}=${lead(a)}(x${sgnT(-rs[0])})(x${sgnT(-rs[1])})(x${sgnT(-rs[2])})$ 이므로 $x=${rs[0]},\ ${rs[1]},\ ${rs[2]}$ 에서 $x$ 축과 만납니다.`, r`각 구간에서 부호가 다르므로 구간을 나누어 절댓값을 취해 더합니다.`, ...steps], ftex(tot));
      },
      () => { // 이차함수, 구간 안에서 부호가 바뀜
        const p = R(-2, 1), q = p + R(1, 4), A = pick([1, 1, 2, -1]);
        const u = p - R(1, 2), v = q + R(1, 2);
        const c = sc(A, rootsPoly([p, q]));
        const { tot, steps } = areaSteps(c, [u, p, q, v]);
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축 및 두 직선 $x=${u},\ x=${v}$ 로 둘러싸인 부분의 넓이를 구하시오.`,
          [r`$${poly(c)}=${lead(A)}(x${sgnT(-p)})(x${sgnT(-q)})$ 이므로 $x=${p},\ ${q}$ 에서 부호가 바뀝니다. 구간 $[${u},\ ${v}]$ 를 $[${u},\ ${p}],\ [${p},\ ${q}],\ [${q},\ ${v}]$ 로 나눕니다.`, ...steps], ftex(tot));
      },
      () => { // y=k x (x-p)^2 , [0,p]
        const k = pick([1, 2, 3, 4, -1, -2]), p = R(1, 4);
        const c = sc(k, pmul([1, 0], pmul([1, -p], [1, -p])));
        const { tot, steps } = areaSteps(c, [0, p]);
        eqF(tot, F(abs(k) * p ** 4, 12), 'S0L2c');
        return mk(r`곡선 $y=${poly(c)}$ 와 $x$ 축으로 둘러싸인 부분의 넓이를 구하시오.`,
          [r`$${poly(c)}=${lead(k)}x(x${sgnT(-p)})^{2}$ 이므로 $x=0$ 과 $x=${p}$ 에서 $x$ 축과 만나고, 두 점 사이에서 부호가 일정합니다.`, ...steps], ftex(tot));
      },
    ],
    3: [
      () => { // 넓이가 주어졌을 때 k
        const k = R(2, 9), S = F(k ** 3, 6);
        near(fnum(S), fnum(defInt([-1, k, 0], 0, k)), 'S0L3a');
        return mk(r`곡선 $y=-x^{2}+kx$ 와 $x$ 축으로 둘러싸인 부분의 넓이가 $${ftex(S)}$ 일 때, 양수 $k$ 의 값을 구하시오.`,
          [r`$-x^{2}+kx=-x(x-k)$ 이므로 $x=0,\ x=k$ 에서 $x$ 축과 만납니다.`, r`넓이 $=\displaystyle\int_{0}^{k}(-x^{2}+kx)\,dx=\Big[-\dfrac{x^{3}}{3}+\dfrac{k}{2}x^{2}\Big]_{0}^{k}=\dfrac{k^{3}}{6}$`, r`$\dfrac{k^{3}}{6}=${ftex(S)}$ 에서 $k^{3}=${k ** 3}$ 이므로 $k=${k}$`], `${k}`);
      },
      () => { // 삼차함수 두 부분의 넓이가 같다
        const p = R(1, 4), q = 2 * p;
        const c = rootsPoly([0, p, q]);
        const parts = areaPts(c, [0, p, q]);
        eqF(fabs(parts.parts[0]), fabs(parts.parts[1]), 'S0L3b equal');
        const area = fmul(F(2), fabs(parts.parts[0]));
        eqF(area, F(p ** 4, 2), 'S0L3b');
        return mk(r`곡선 $y=x(x-${p})(x-q)$ 와 $x$ 축으로 둘러싸인 두 부분의 넓이가 서로 같도록 하는 $q\ (q\gt ${p})$ 의 값과, 이때 두 부분의 넓이의 합을 차례로 구하시오.`,
          [r`$\displaystyle\int_{0}^{q}x(x-${p})(x-q)\,dx=0$ 이어야 합니다(위·아래 넓이가 같으므로 정적분이 0).`, r`$\displaystyle\int_{0}^{q}\big(x^{3}-(${p}+q)x^{2}+${p}qx\big)dx=\dfrac{q^{3}(${2 * p}-q)}{12}=0$ 이므로 $q=${q}$`, r`$q=${q}$ 일 때 $\displaystyle\int_{0}^{${p}}(${poly(c)})\,dx=${ftex(defInt(c, 0, p))}$ 이므로 한 부분의 넓이는 $${ftex(fabs(parts.parts[0]))}$ 입니다.`, r`두 부분의 넓이의 합은 $2\times${ftex(fabs(parts.parts[0]))}=${ftex(area)}$`], `q=${q},\\ \\text{합 }${ftex(area)}`);
      },
      () => { // 넓이가 주어졌을 때 a
        const p = R(2, 6), a = R(1, 4), S = F(a * p ** 3, 6);
        const c = [-a, a * p, 0];
        eqF(fabs(defInt(c, 0, p)), S, 'S0L3c');
        return mk(r`곡선 $y=ax(x-${p})\ (a\lt 0)$ 와 $x$ 축으로 둘러싸인 부분의 넓이가 $${ftex(S)}$ 일 때, 상수 $a$ 의 값을 구하시오.`,
          [r`$y=ax(x-${p})$ 는 $x=0,\ x=${p}$ 에서 $x$ 축과 만나고, $a\lt0$ 이므로 $0\le x\le ${p}$ 에서 $y\ge0$ 입니다.`, r`넓이 $=\displaystyle\int_{0}^{${p}}(ax^{2}-${p}ax)\,dx=\Big[\dfrac{a}{3}x^{3}-\dfrac{${p}a}{2}x^{2}\Big]_{0}^{${p}}=-\dfrac{${p ** 3}a}{6}$`, r`$-\dfrac{${p ** 3}a}{6}=${ftex(S)}$ 이므로 $a=${-a}$`], `${-a}`);
      },
    ],
  };

  /* ═══════════════ 1. 두 곡선 사이의 넓이 ═══════════════ */
  // g 에 A(x-p)(x-q) 를 더한 f : f-g 의 근이 p, q 인 이차식
  const diffQuad = (gc, A, p, q) => addP(gc, sc(A, rootsPoly([p, q])));
  const S1 = {
    1: [
      () => { // 포물선과 직선
        const A = pick([1, 1, 2, -1, -2]), p = R(-3, 1), q = p + R(1, 4), m = R(-3, 3), n = R(-4, 4);
        const gc = [m, n], f = diffQuad([0, m, n], A, p, q);
        const d = sc(A, rootsPoly([p, q]));
        const { tot, steps } = areaSteps(d, [p, q]);
        eqF(tot, F(abs(A) * (q - p) ** 3, 6), 'S1L1a');
        return mk(r`곡선 $y=${poly(f)}$ 와 직선 $y=${poly(gc)}$ 로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`두 식에서 $${poly(f)}=${poly(gc)}$ 를 풀면 $${poly(d)}=0$, 즉 $x=${p},\ ${q}$ 입니다.`, r`$[${p},\ ${q}]$ 에서 (위쪽 식)−(아래쪽 식) $=${poly(d)}$ 의 부호는 일정하므로 넓이는 절댓값을 취한 정적분입니다.`, ...steps], ftex(tot));
      },
      () => { // 두 포물선
        const A = pick([1, 2, -1, -2, 3]), p = R(-3, 1), q = p + R(1, 4);
        const g2 = [R(-2, 2), R(-4, 4), R(-4, 4)];
        const f = diffQuad(g2, A, p, q);
        if (f[0] === 0) throw new Error('degenerate');
        const d = sc(A, rootsPoly([p, q]));
        const { tot, steps } = areaSteps(d, [p, q]);
        eqF(tot, F(abs(A) * (q - p) ** 3, 6), 'S1L1b');
        return mk(r`두 곡선 $y=${poly(f)}$ 와 $y=${poly(g2)}$ 로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`두 식의 차 $(${poly(f)})-(${poly(g2)})=${poly(d)}=${lead(A)}(x${sgnT(-p)})(x${sgnT(-q)})$ 이므로 교점의 $x$ 좌표는 $${p},\ ${q}$ 입니다.`, ...steps], ftex(tot));
      },
      () => { // y=x^2 과 y=mx
        const m = R(2, 8);
        const d = [-1, m, 0];
        const { tot, steps } = areaSteps(d, [0, m]);
        eqF(tot, F(m ** 3, 6), 'S1L1c');
        return mk(r`곡선 $y=x^{2}$ 과 직선 $y=${m}x$ 로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`$x^{2}=${m}x$ 에서 $x=0,\ x=${m}$ 이고, $0\le x\le ${m}$ 에서 직선이 곡선보다 위에 있습니다.`, r`(위쪽 식)−(아래쪽 식) $=${m}x-x^{2}$ 이므로`, ...steps], ftex(tot));
      },
    ],
    2: [
      () => { // 삼차함수와 직선
        let rs; do { rs = [R(-3, 2), R(-3, 3), R(-2, 4)].sort((a, b) => a - b); } while (new Set(rs).size < 3 || rs[2] - rs[0] > 6);
        const a = pick([1, 1, -1, 2]), m = R(-3, 3), n = R(-4, 4);
        const d = sc(a, rootsPoly(rs)), f = addP(d, [0, 0, m, n]);
        const { tot, steps } = areaSteps(d, rs);
        return mk(r`곡선 $y=${poly(f)}$ 와 직선 $y=${poly([m, n])}$ 로 둘러싸인 두 부분의 넓이의 합을 구하시오.`,
          [r`두 식의 차 $${poly(d)}=${lead(a)}(x${sgnT(-rs[0])})(x${sgnT(-rs[1])})(x${sgnT(-rs[2])})$ 이므로 교점의 $x$ 좌표는 $${rs[0]},\ ${rs[1]},\ ${rs[2]}$ 입니다.`, r`곡선과 직선의 위아래가 바뀌므로 구간을 나누어 (차)의 절댓값을 적분합니다.`, ...steps], ftex(tot));
      },
      () => { // 포물선과 접선
        const A = pick([1, 1, 2, -1, -2]), B = R(-4, 4), C = R(-4, 4), t = R(-2, 3);
        const fc = [A, B, C], s = 2 * A * t + B, ft = ev(fc, t), b0 = ft - s * t;
        let u = t + pick([-3, -2, -1, 1, 2, 3]);
        const useY = (t !== 0 && R(0, 1) === 1); if (useY) u = 0;
        const d = sc(A, rootsPoly([t, t]));
        const lo = Math.min(t, u), hi = Math.max(t, u);
        const { tot, steps } = areaSteps(d, [lo, hi]);
        eqF(tot, F(abs(A) * abs(u - t) ** 3, 3), 'S1L2b');
        const where = useY ? r`$y$ 축` : r`직선 $x=${u}$`;
        return mk(r`곡선 $y=${poly(fc)}$ 위의 점 $(${t},\ ${ft})$ 에서의 접선과 이 곡선 및 ${where} 으로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`$y'=${poly([2 * A, B])}$ 이므로 접선의 기울기는 $${s}$ 이고, 접선의 방정식은 $y=${poly([s, b0])}$ 입니다.`, r`(곡선)−(접선) $=${poly(d)}=${lead(A)}(x${sgnT(-t)})^{2}$ 이므로 $x=${t}$ 에서 접하고 부호가 일정합니다.`, ...steps], ftex(tot));
      },
      () => { // 두 곡선 사이, 구간 안에서 교점
        const A = pick([1, 2, -1, -2]), p = R(-2, 1), q = p + R(1, 3);
        const g2 = [R(-1, 1), R(-3, 3), R(-3, 3)], f = diffQuad(g2, A, p, q);
        if (f[0] === 0) throw new Error('degenerate');
        const u = p - R(1, 2), v = q + R(1, 2);
        const d = sc(A, rootsPoly([p, q]));
        const { tot, steps } = areaSteps(d, [u, p, q, v]);
        return mk(r`두 곡선 $y=${poly(f)}$, $y=${poly(g2)}$ 와 두 직선 $x=${u},\ x=${v}$ 로 둘러싸인 부분의 넓이를 구하시오.`,
          [r`두 식의 차 $${poly(d)}$ 의 근은 $x=${p},\ ${q}$ 이므로 두 곡선은 구간 안에서 교점 두 개를 가지며 위아래가 바뀝니다.`, r`구간 $[${u},\ ${v}]$ 를 $[${u},\ ${p}],\ [${p},\ ${q}],\ [${q},\ ${v}]$ 로 나누어 (차)의 절댓값을 적분합니다.`, ...steps], ftex(tot));
      },
    ],
    3: [
      () => { // 포물선과 두 접선 (외부의 점에서)
        const a = pick([1, 2, 3, -1, -2]), t = R(1, 4);
        const d = sc(a, rootsPoly([t, t]));
        const { tot } = areaSteps(d, [0, t]);
        const area = fmul(F(2), tot);
        eqF(area, F(2 * abs(a) * t ** 3, 3), 'S1L3a');
        const y0 = -a * t * t;
        const tang = poly([2 * a * t, y0]), tang2 = poly([-2 * a * t, y0]);
        return mk(r`점 $(0,\ ${y0})$ 에서 곡선 $y=${poly([a, 0, 0])}$ 에 그은 두 접선과 이 곡선으로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`접점의 $x$ 좌표를 $s$ 라 하면 접선은 $y=${lead(2 * a)}sx${a > 0 ? '-' : '+'}${abs(a) === 1 ? '' : abs(a)}s^{2}$ 이고, 점 $(0,\ ${y0})$ 를 지나므로 $${y0}=${a > 0 ? '-' : ''}${abs(a) === 1 ? '' : abs(a)}s^{2}$ 에서 $s^{2}=${t * t}$, 즉 $s=\pm${t}$ 입니다.`, r`두 접선은 $y=${tang}$, $y=${tang2}$ 이고 도형은 $y$ 축에 대칭입니다.`, r`$0\le x\le ${t}$ 에서 (곡선)−(접선) $=${poly(d)}$ 이므로 한쪽의 넓이는 $\displaystyle\int_{0}^{${t}}(${poly(d)})\,dx=${ftex(tot)}$`, r`대칭이므로 구하는 넓이는 $2\times ${ftex(tot)}=${ftex(area)}$`], ftex(area));
      },
      () => { // 삼차함수와 접선
        let B, t;
        do { B = R(-3, 3); t = R(-2, 2); } while (B + 3 * t === 0);
        const C = R(-4, 4), D = R(-4, 4);
        const fc = [1, B, C, D], s = 3 * t * t + 2 * B * t + C, ft = ev(fc, t), b0 = ft - s * t;
        const w = -B - 2 * t;                                  // 접선과 다시 만나는 점
        const d = rootsPoly([t, t, w]);
        const lo = Math.min(t, w), hi = Math.max(t, w);
        const { tot, steps } = areaSteps(d, [lo, hi]);
        eqF(tot, F((w - t) ** 4, 12), 'S1L3b');
        const chk = addP(d, [0, 0, s, b0]);
        for (let i = 0; i < 4; i++) if (chk[i] !== fc[i]) throw new Error('cubic mismatch');
        return mk(r`곡선 $y=${poly(fc)}$ 위의 점 $(${t},\ ${ft})$ 에서의 접선과 이 곡선으로 둘러싸인 도형의 넓이를 구하시오.`,
          [r`$y'=${poly([3, 2 * B, C])}$ 이므로 접선의 기울기는 $${s}$, 접선의 방정식은 $y=${poly([s, b0])}$ 입니다.`, r`(곡선)−(접선) $=${poly(d)}=(x${sgnT(-t)})^{2}(x${sgnT(-w)})$ 이므로 접점 $x=${t}$ 외에 $x=${w}$ 에서 다시 만납니다.`, ...steps], ftex(tot));
      },
      () => { // 직선 y=mx 와 y=x^2, 넓이로 m 구하기
        const m = R(2, 9), S = F(m ** 3, 6);
        eqF(fabs(defInt([-1, m, 0], 0, m)), S, 'S1L3c');
        return mk(r`곡선 $y=x^{2}$ 과 직선 $y=mx$ 로 둘러싸인 도형의 넓이가 $${ftex(S)}$ 일 때, 양수 $m$ 의 값을 구하시오.`,
          [r`$x^{2}=mx$ 에서 $x=0,\ x=m$ 이고, $0\le x\le m$ 에서 직선이 곡선보다 위에 있습니다.`, r`넓이 $=\displaystyle\int_{0}^{m}(mx-x^{2})\,dx=\Big[\dfrac{m}{2}x^{2}-\dfrac{x^{3}}{3}\Big]_{0}^{m}=\dfrac{m^{3}}{6}$`, r`$\dfrac{m^{3}}{6}=${ftex(S)}$ 에서 $m^{3}=${m ** 3}$ 이므로 $m=${m}$`], `${m}`);
      },
    ],
  };

  /* ═══════════════ 2. 속도와 거리 ═══════════════ */
  // 속도 v(t) (정수 계수) 에서 구간별 변위·거리
  const motion = (v, pts) => areaPts(v, pts);
  const polyT = c => poly(c, 't');
  const S2 = {
    1: [
      () => { // 속도가 일차식, 위치
        const a = R(-3, 4), b = R(-5, 6), x0 = R(-5, 5), T = R(2, 5);
        const v = [a, b];
        const disp = defInt(v, 0, T), pos = fadd(F(x0), disp);
        near(fnum(pos), x0 + a * T * T / 2 + b * T, 'S2L1a');
        return mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 속도가 $v(t)=${polyT(v)}$ 이다. $t=0$ 일 때 $P$ 의 위치가 $${x0}$ 이면, $t=${T}$ 일 때 $P$ 의 위치를 구하시오.`,
          [r`위치의 변화량 $=\displaystyle\int_{0}^{${T}}(${polyT(v)})\,dt=${ftex(disp)}$`, r`$t=${T}$ 에서의 위치 $=${x0}+(${ftex(disp)})=${ftex(pos)}$`], ftex(pos));
      },
      () => { // 항상 v>=0 인 이차식, 움직인 거리
        const k = R(1, 3), m = R(0, 4), n = R(0, 5), T = R(2, 4);
        const v = [k, m, n];
        const dist = defInt(v, 0, T);
        near(fnum(dist), simpson(v, 0, T), 'S2L1b');
        return mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t\ (t\ge0)$ 에서의 속도가 $v(t)=${polyT(v)}$ 일 때, $t=0$ 부터 $t=${T}$ 까지 점 $P$ 가 움직인 거리를 구하시오.`,
          [r`$t\ge0$ 에서 $v(t)\ge0$ 이므로 움직인 거리는 위치의 변화량과 같습니다.`, intLine(v, 0, T, 't').t], ftex(dist));
      },
      () => { // 가속도 일정
        const k = R(-4, 6), v0 = R(0, 8), T = R(2, 6);
        const vel = [k, v0];
        const vT = k * T + v0, pos = defInt(vel, 0, T);
        near(fnum(pos), v0 * T + k * T * T / 2, 'S2L1c');
        return mk(r`원점을 출발하여 수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 가속도가 $a(t)=${k}$ 이고 $t=0$ 에서의 속도가 $${v0}$ 일 때, $t=${T}$ 에서의 속도와 위치를 차례로 구하시오.`,
          [r`$v(t)=\displaystyle\int ${k}\,dt=${k}t+C$ 이고 $v(0)=${v0}$ 이므로 $v(t)=${polyT(vel)}$ 입니다.`, r`$v(${T})=${vT}$`, r`위치 $x(${T})=0+\displaystyle\int_{0}^{${T}}(${polyT(vel)})\,dt=${ftex(pos)}$`], `${vT},\ ${ftex(pos)}`);
      },
    ],
    2: [
      () => { // v=a(t-p)(t-q), 변위/거리
        const A = pick([1, 1, 2, 3, -1]), p = R(1, 3), q = p + R(1, 3), T = q + R(1, 2);
        const v = sc(A, rootsPoly([p, q]));
        const { tot, parts } = motion(v, [0, p, q, T]);
        const disp = parts.reduce((s, x) => fadd(s, x), F(0));
        eqF(disp, defInt(v, 0, T), 'S2L2a disp');
        const askDist = R(0, 1) === 1;
        const lines = [[0, p], [p, q], [q, T]].map(([a, b], i) => intLine(v, a, b, 't').t + r` (${parts[i].n < 0 ? '음수' : '양수'}, 거리 $${ftex(fabs(parts[i]))}$)`);
        const base = r`$v(t)=${polyT(v)}=${lead(A)}(t${sgnT(-p)})(t${sgnT(-q)})$ 이므로 $t=${p},\ ${q}$ 에서 속도의 부호가 바뀝니다.`;
        return askDist
          ? mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 속도가 $v(t)=${polyT(v)}$ 일 때, $t=0$ 부터 $t=${T}$ 까지 점 $P$ 가 움직인 거리를 구하시오.`, [base, r`속도의 부호가 바뀌는 시각에서 구간을 나누어 $|v(t)|$ 를 적분합니다.`, ...lines], ftex(tot))
          : mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 속도가 $v(t)=${polyT(v)}$ 일 때, $t=0$ 부터 $t=${T}$ 까지 점 $P$ 의 위치의 변화량을 구하시오.`, [r`위치의 변화량은 속도를 그대로 적분한 값입니다(부호 포함).`, intLine(v, 0, T, 't').t], ftex(disp));
      },
      () => { // 원점 통과 시각
        const p = R(1, 4), q = p + R(1, 4);
        const x = rootsPoly([0, p, q]);
        const v = [3, -2 * (p + q), p * q];
        const xv = anti(v);
        if (xv.some((c, i) => c.n !== x[i] * c.d)) throw new Error('x mismatch');
        return mk(r`원점을 출발하여 수직선 위를 움직이는 점 $P$ 의 시각 $t\ (t\gt0)$ 에서의 속도가 $v(t)=${polyT(v)}$ 일 때, 출발 후 점 $P$ 가 원점을 다시 지나는 시각을 모두 구하시오. (작은 것부터 쓰시오.)`,
          [r`위치 $x(t)=\displaystyle\int_{0}^{t}(${polyT(v)})\,dt=${polyT(x)}$ 입니다.`, r`$x(t)=0$ 에서 $t(t${sgnT(-p)})(t${sgnT(-q)})=0$ 이므로 $t\gt0$ 인 해는 $t=${p},\ ${q}$ 입니다.`], `${p},\ ${q}`);
      },
      () => { // 가속도, 초기 속도·위치
        const kk = 2 * R(1, 3), v0 = R(-4, 6), x0 = R(-5, 5), T = R(2, 4);
        const acc = [6, -kk];                                  // a(t)=6t-kk
        const vel = [3, -kk, v0], pos0 = fadd(F(x0), defInt(vel, 0, T));
        near(fnum(pos0), x0 + T ** 3 - kk * T * T / 2 + v0 * T, 'S2L2c');
        return mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 가속도가 $a(t)=${polyT(acc)}$ 이다. $t=0$ 일 때 속도가 $${v0}$, 위치가 $${x0}$ 이면 $t=${T}$ 일 때 점 $P$ 의 위치를 구하시오.`,
          [r`$v(t)=\displaystyle\int(${polyT(acc)})\,dt=${polyT([3, -kk, 0])}+C$ 이고 $v(0)=${v0}$ 이므로 $v(t)=${polyT(vel)}$ 입니다.`, r`$x(${T})=${x0}+\displaystyle\int_{0}^{${T}}(${polyT(vel)})\,dt=${x0}+(${ftex(defInt(vel, 0, T))})=${ftex(pos0)}$`], ftex(pos0));
      },
    ],
    3: [
      () => { // 두 점이 다시 만나는 시각
        const m = 2 * R(1, 4), kk = R(1, 3), q1 = R(1, 3), q0 = R(0, 4);
        const vQ = [q1, q0], d = [kk, -kk * m, 0], vP = addP(d, vQ);
        const T = 3 * m / 2;
        eqF(defInt(d, 0, T), F(0), 'S2L3a');
        const Qd = defInt(vQ, 0, T);
        return mk(r`같은 지점에서 동시에 출발하여 수직선 위를 움직이는 두 점 $P,\ Q$ 의 시각 $t$ 에서의 속도가 각각 $v_P(t)=${polyT(vP)}$, $v_Q(t)=${polyT(vQ)}$ 이다. 출발 후 두 점이 처음 다시 만나는 시각을 구하시오.`,
          [r`다시 만나려면 두 점의 위치가 같아야 하므로 $\displaystyle\int_{0}^{t}\big(v_P(s)-v_Q(s)\big)ds=0$ 입니다.`, r`$v_P(s)-v_Q(s)=${polyT(d)}$ 이므로 $\displaystyle\int_{0}^{t}(${poly(d, 's')})\,ds=${ftex(F(kk, 3))}t^{3}-${ftex(F(kk * m, 2))}t^{2}=\dfrac{${kk}t^{2}(2t-${3 * m})}{6}$`, r`$t\gt0$ 이므로 $2t-${3 * m}=0$, 즉 $t=${T}$ (이때 $Q$ 의 위치는 $${ftex(Qd)}$)`], `${T}`);
      },
      () => { // 위로 던진 물체
        const b = R(1, 5) * 2, t0 = R(2, 5), c = b * t0, T = R(t0 + 1, 2 * t0);
        const v = [-b, c];
        const H = defInt(v, 0, t0), xT = defInt(v, 0, T);
        near(fnum(H), simpson(v, 0, t0), 'S2L3b');
        const dist = fsub(fmul(F(2), H), xT);
        near(fnum(dist), abs(fnum(defInt(v, 0, t0))) + abs(fnum(defInt(v, t0, T))), 'S2L3b dist');
        return mk(r`지면에서 위로 던진 물체의 $t$ 초 후의 속도가 $v(t)=${polyT(v)}\ (\text{m/s})$ 이다. 던진 후 $${T}$ 초 동안 이 물체가 움직인 거리를 구하시오. (단위: m)`,
          [r`$v(t)=0$ 에서 $t=${t0}$ 이므로 $t=${t0}$ 에서 위로 가던 방향이 아래로 바뀝니다.`, intLine(v, 0, t0, 't').t + r` (올라간 거리)`, intLine(v, t0, T, 't').t + r` (내려온 만큼은 절댓값 $${ftex(fabs(defInt(v, t0, T)))}$)`, r`움직인 거리 $=${ftex(H)}+${ftex(fabs(defInt(v, t0, T)))}=${ftex(dist)}\ (\text{m})$`], ftex(dist));
      },
      () => { // 위치함수가 주어진 점의 총 이동거리
        let p, q;
        do { p = R(1, 4); q = R(p + 1, 7); } while ((p + q) % 2);
        const T = q + R(1, 2);
        const x = [1, -3 * (p + q) / 2, 3 * p * q, 0];
        const v = [3, -3 * (p + q), 3 * p * q];
        const xv = anti(v);
        if (xv.some((c, i) => c.n !== x[i] * c.d)) throw new Error('x mismatch');
        const { tot, parts } = motion(v, [0, p, q, T]);
        const X = t => ev(x, t);
        const chk = abs(X(p) - X(0)) + abs(X(q) - X(p)) + abs(X(T) - X(q));
        eqF(tot, F(chk), 'S2L3c');
        const segs = [[0, p], [p, q], [q, T]].map(([a, b], i) => r`$[${a},\ ${b}]$: $|x(${b})-x(${a})|=|${X(b)}-${ang(X(a))}|=${abs(X(b) - X(a))}$`);
        return mk(r`수직선 위를 움직이는 점 $P$ 의 시각 $t$ 에서의 위치가 $x(t)=${polyT(x)}$ 일 때, $t=0$ 부터 $t=${T}$ 까지 점 $P$ 가 움직인 거리를 구하시오.`,
          [r`$v(t)=x'(t)=${polyT(v)}=3(t${sgnT(-p)})(t${sgnT(-q)})$ 이므로 $t=${p},\ ${q}$ 에서 운동 방향이 바뀝니다.`, r`구간을 나누어 위치의 변화량의 절댓값을 더합니다.`, ...segs, r`움직인 거리 $=${abs(X(p) - X(0))}+${abs(X(q) - X(p))}+${abs(X(T) - X(q))}=${chk}$`], `${chk}`);
      },
    ],
  };

  g.intapp = [S0, S1, S2];
})();

/* 고2 미적분Ⅰ · 부정적분과 정적분 문제 생성기 (GEN.integral)
   0 부정적분 / 1 정적분 / 2 정적분의 성질 / 3 정적분과 미분의 관계
   level 1=기초, 2=응용, 3=심화. 정답은 수치적분 등으로 다시 검산하고, 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, nz, abs, F, fadd, fsub, fmul, fdiv, ftex, poly, ev, sol } = window.H;

  const fv = q => q.n / q.d;
  const near = (a, b, w) => { if (!(abs(a - b) <= 1e-6 * Math.max(1, abs(b)))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const num = (f, a, b) => { const n = 2000, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  const mk = (q, steps, ans) => ({ q, a: sol(steps, ans) });
  const ang = v => (v < 0 ? `(${v})` : `${v}`);
  const sgnT = n => (n < 0 ? `-${-n}` : `+${n}`);
  /* 분수 계수 다항식: 높은 차수부터의 F 배열 */
  const antiF = c => { const d = c.length; return c.map((a, i) => fdiv(F(a, 1), F(d - i, 1))).concat([F(0)]); };
  const evalF = (fs, x) => fs.reduce((s, a) => fadd(fmul(s, F(x, 1)), a), F(0));
  const ptexF = fs => {
    const dg = fs.length - 1; let s = '';
    fs.forEach((a, i) => {
      if (a.n === 0) return;
      const p = dg - i, neg = a.n < 0, aa = F(abs(a.n), a.d), one = aa.n === 1 && aa.d === 1;
      const xs = p === 0 ? '' : (p === 1 ? 'x' : `x^{${p}}`);
      const body = p === 0 ? ftex(aa) : (one ? '' : ftex(aa)) + xs;
      s += (neg ? '-' : (s ? '+' : '')) + body;
    });
    return s || '0';
  };
  const fxT = c => `f(x)=${poly(c)}`;
  const pe = (c, x) => ev(c, x);
  /* 정적분 정확값 (정수 계수 c, 구간 [a,b]) + 수치 검산 */
  const defInt = (c, a, b, w) => {
    const A = antiF(c), v = fsub(evalF(A, b), evalF(A, a));
    near(num(x => ev(c, x), a, b), fv(v), w);
    return v;
  };
  const g = window.GEN;
  g.integral = [];

  /* ═══════════════ 0. 부정적분 ═══════════════ */
  const S0 = {
    1: [
      () => {
        const a = R(1, 4), b = nz(-3, 3), c = nz(-6, 6);
        return mk(r`다음 부정적분을 구하시오. (단, $C$ 는 적분상수)\\ $\displaystyle\int(${poly([3 * a, 2 * b, c])})\,dx$`,
          [r`각 항을 $x^{n}\to\dfrac{x^{n+1}}{n+1}$ 로 적분합니다.`, r`$\displaystyle\int ${3 * a}x^{2}dx=${a}x^{3},\ \int ${ang(2 * b)}x\,dx=${b}x^{2},\ \int ${ang(c)}dx=${c}x$`],
          `${poly([a, b, c, 0])}+C`);
      },
      () => {
        const a = R(1, 3), b = nz(-3, 3), c = nz(-5, 5), k = nz(-5, 5);
        return mk(r`$F'(x)=${poly([3 * a, 2 * b, c])},\ F(0)=${k}$ 일 때, 함수 $F(x)$ 를 구하시오.`,
          [r`$F(x)=\displaystyle\int(${poly([3 * a, 2 * b, c])})\,dx=${poly([a, b, c, 0])}+C$`, r`$F(0)=C=${k}$ 이므로 $C=${k}$`], poly([a, b, c, k]));
      },
      () => {
        const n = R(2, 4), m = R(1, 4), k = m * (n + 1);
        return mk(r`부정적분 $\displaystyle\int ${k}x^{${n}}\,dx$ 를 구하시오. (단, $C$ 는 적분상수)`,
          [r`$\displaystyle\int x^{n}dx=\dfrac{x^{n+1}}{n+1}+C$ 이므로`, r`$${k}\cdot\dfrac{x^{${n + 1}}}{${n + 1}}=${m}x^{${n + 1}}$`], `${m}x^{${n + 1}}+C`);
      }
    ],
    2: [
      () => {
        const c = [nz(-4, 4), R(-5, 5), R(-6, 6)], k = R(-5, 5), t = nz(-3, 3);
        const A = antiF(c); A[A.length - 1] = F(k, 1);
        const v = evalF(A, t);
        near(num(x => ev(c, x), 0, t) + k, fv(v), 'S0L2a');
        return mk(r`$f'(x)=${poly(c)}$ 이고 $f(0)=${k}$ 일 때, $f(${t})$ 의 값을 구하시오.`,
          [r`$f(x)=\displaystyle\int(${poly(c)})\,dx=${ptexF(A.slice(0, -1).concat([F(0)]))}+C$`, r`$f(0)=${k}$ 이므로 $C=${k}$ 이고 $f(x)=${ptexF(A)}$`, r`$f(${t})=${ftex(v)}$`], ftex(v));
      },
      () => {
        const p = nz(-4, 4), q = nz(-4, 4);
        const c = [1, p + q, p * q], A = antiF(c);
        return mk(r`부정적분 $\displaystyle\int (x${sgnT(p)})(x${sgnT(q)})\,dx$ 를 구하시오. (단, $C$ 는 적분상수)`,
          [r`먼저 전개합니다: $(x${sgnT(p)})(x${sgnT(q)})=${poly(c)}$`, r`각 항을 적분하면 $${ptexF(A)}$`], `${ptexF(A)}+C`);
      },
      () => {
        const p = R(2, 4), c = [1, p, p * p], A = antiF(c);
        return mk(r`$x\ne ${p}$ 일 때, 부정적분 $\displaystyle\int\dfrac{x^{3}-${p ** 3}}{x-${p}}\,dx$ 를 구하시오. (단, $C$ 는 적분상수)`,
          [r`$x^{3}-${p ** 3}=(x-${p})(x^{2}+${p}x+${p * p})$ 이므로 피적분함수는 $x^{2}+${p}x+${p * p}$`, r`적분하면 $${ptexF(A)}$`], `${ptexF(A)}+C`);
      },
      () => {
        const a = R(1, 3), b = nz(-3, 3), c = [a * a, 2 * a * b, b * b], A = antiF(c);
        return mk(r`부정적분 $\displaystyle\int (${poly([a, b])})^{2}\,dx$ 를 구하시오. (단, $C$ 는 적분상수)`,
          [r`전개하면 $(${poly([a, b])})^{2}=${poly(c)}$`, r`각 항을 적분하면 $${ptexF(A)}$`], `${ptexF(A)}+C`);
      }
    ],
    3: [
      () => {
        const k = nz(-3, 3), m = nz(-5, 5), c0 = R(-4, 4), f = x => x ** 3 + k * x * x - m * x + c0;
        const v1 = f(1), ans = f(2);
        return mk(r`함수 $f(x)$ 가 $f'(x)=3x^{2}+2kx${sgnT(-m)}$ ($k$ 는 상수), $f(0)=${c0},\ f(1)=${v1}$ 을 만족시킬 때, $f(2)$ 의 값을 구하시오.`,
          [r`$f(x)=x^{3}+kx^{2}${sgnT(-m)}x+C$ 이고 $f(0)=C=${c0}$`, r`$f(1)=1+k${sgnT(-m)}${sgnT(c0)}=${v1}$ 에서 $k=${k}$`, r`따라서 $f(x)=x^{3}${sgnT(k)}x^{2}${sgnT(-m)}x${sgnT(c0)}$ 이므로 $f(2)=${ans}$`], `${ans}`);
      },
      () => {
        let r1 = R(-3, 2), r2 = r1 + R(1, 4); const c0 = R(-4, 4);
        const c = [3, -3 * (r1 + r2), 3 * r1 * r2], A = antiF(c); A[A.length - 1] = F(c0, 1);
        const v = evalF(A, r2);
        const fn = x => ev([1, -1.5 * (r1 + r2), 3 * r1 * r2, c0], x);
        if (!(fn(r2) <= fn(r2 - 0.01) + 1e-9 && fn(r2) <= fn(r2 + 0.01) + 1e-9)) throw new Error('min');
        near(fn(r2), fv(v), 'S0L3b');
        return mk(r`함수 $f(x)$ 가 $f'(x)=3(x${sgnT(-r1)})(x${sgnT(-r2)}),\ f(0)=${c0}$ 을 만족시킬 때, $f(x)$ 의 극솟값을 구하시오.`,
          [r`$f'(x)=0$ 에서 $x=${r1}$ 또는 $x=${r2}$ 이고, 최고차항의 계수가 양수이므로 $x=${r2}$ 에서 극소입니다.`, r`$f(x)=${ptexF(A)}$`, r`$f(${r2})=${ftex(v)}$`], ftex(v));
      },
      () => {
        const a = R(1, 3), b = nz(-4, 4), k = R(-3, 3), ca = [3 * a, 2 * b, 0];
        const C = k - (a + b), ans = -a + b + C;
        return mk(r`곡선 $y=f(x)$ 위의 점 $(x,\,f(x))$ 에서의 접선의 기울기가 $${poly(ca)}$ 이고, 이 곡선이 점 $(1,\,${k})$ 를 지날 때, $f(-1)$ 의 값을 구하시오.`,
          [r`$f'(x)=${poly(ca)}$ 이므로 $f(x)=${poly([a, b, 0, 0])}+C$`, r`$f(1)=${a + b}+C=${k}$ 에서 $C=${C}$`, r`$f(-1)=${-a}${sgnT(b)}${sgnT(C)}=${ans}$`], `${ans}`);
      }
    ]
  };

  /* ═══════════════ 1. 정적분 ═══════════════ */
  const S1 = {
    1: [
      () => {
        const c = [R(-3, 3), R(-4, 4), nz(-5, 5)], a = R(-2, 0), b = a + R(1, 3);
        const v = defInt(c, a, b, 'S1L1a'), A = antiF(c);
        return mk(r`정적분 $\displaystyle\int_{${a}}^{${b}}(${poly(c)})\,dx$ 의 값을 구하시오.`,
          [r`부정적분 $F(x)=${ptexF(A.slice(0, -1).concat([F(0)]))}$ 이므로`, r`$F(${b})-F(${a})=${ftex(evalF(A, b))}-${ftex(evalF(A, a)).replace(/^-(.*)$/, '($&)')}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const p = nz(-3, 3), q = nz(-5, 5), a = R(0, 2), b = a + R(1, 3), c = [p, q];
        const v = defInt(c, a, b, 'S1L1b');
        return mk(r`정적분 $\displaystyle\int_{${a}}^{${b}}(${poly(c)})\,dx$ 의 값을 구하시오.`,
          [r`$\displaystyle\int_{${a}}^{${b}}(${poly(c)})\,dx=\Big[${ptexF(antiF(c).slice(0, -1).concat([F(0)]))}\Big]_{${a}}^{${b}}$`, r`$=${ftex(evalF(antiF(c), b))}-${ftex(evalF(antiF(c), a)).replace(/^-(.*)$/, '($&)')}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const n = R(2, 3), m = R(1, 3), a = R(0, 1), b = a + R(1, 2), c = [m].concat(Array(n).fill(0));
        const v = defInt(c, a, b, 'S1L1c');
        return mk(r`정적분 $\displaystyle\int_{${a}}^{${b}}${m === 1 ? '' : m}x^{${n}}\,dx$ 의 값을 구하시오.`,
          [r`$\displaystyle\int x^{${n}}dx=\dfrac{x^{${n + 1}}}{${n + 1}}$ 이므로`, r`$\left[\dfrac{${m === 1 ? '' : m}x^{${n + 1}}}{${n + 1}}\right]_{${a}}^{${b}}=${ftex(v)}$`], ftex(v));
      }
    ],
    2: [
      () => {
        const p = nz(-3, 3), q = nz(-3, 3), a = R(-2, 0), b = a + R(1, 3), c = [1, p + q, p * q];
        const v = defInt(c, a, b, 'S1L2a');
        return mk(r`정적분 $\displaystyle\int_{${a}}^{${b}}(x${sgnT(p)})(x${sgnT(q)})\,dx$ 의 값을 구하시오.`,
          [r`전개하면 $(x${sgnT(p)})(x${sgnT(q)})=${poly(c)}$`, r`$\Big[${ptexF(antiF(c).slice(0, -1).concat([F(0)]))}\Big]_{${a}}^{${b}}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const k = R(1, 4), m = nz(-3, 4), N = k * k + m * k;
        return mk(r`$k\gt 0$ 일 때, $\displaystyle\int_{0}^{k}(2x${sgnT(m)})\,dx=${N}$ 을 만족시키는 상수 $k$ 의 값을 구하시오.`,
          [r`$\displaystyle\int_{0}^{k}(2x${sgnT(m)})\,dx=\Big[x^{2}${sgnT(m)}x\Big]_{0}^{k}=k^{2}${sgnT(m)}k$`, r`$k^{2}${sgnT(m)}k=${N}$ 에서 $k^{2}${sgnT(m)}k${sgnT(-N)}=0$, $k\gt 0$ 이므로 $k=${k}$`], `${k}`);
      },
      () => {
        const a = R(1, 3), b = nz(-3, 3), c = [a * a, 2 * a * b, b * b], l = R(-1, 0), u = l + R(1, 2);
        const v = defInt(c, l, u, 'S1L2c');
        return mk(r`정적분 $\displaystyle\int_{${l}}^{${u}}(${poly([a, b])})^{2}\,dx$ 의 값을 구하시오.`,
          [r`전개하면 $(${poly([a, b])})^{2}=${poly(c)}$`, r`$\Big[${ptexF(antiF(c).slice(0, -1).concat([F(0)]))}\Big]_{${l}}^{${u}}=${ftex(v)}$`], ftex(v));
      }
    ],
    3: [
      () => {
        const m = R(1, 3), n = m + R(1, 2);
        const v = fadd(F(m ** 3, 6), fsub(F(n ** 3 - m ** 3, 3), F(m * (n * n - m * m), 2)));
        near(num(x => abs(x * (x - m)), 0, n), fv(v), 'S1L3a');
        return mk(r`정적분 $\displaystyle\int_{0}^{${n}}\left|x(x-${m})\right|dx$ 의 값을 구하시오.`,
          [r`$0\le x\le ${m}$ 에서 $|x(x-${m})|=-x^{2}+${m}x$, $${m}\le x\le ${n}$ 에서 $|x(x-${m})|=x^{2}-${m}x$`,
            r`$\displaystyle\int_{0}^{${m}}(-x^{2}+${m}x)\,dx=${ftex(F(m ** 3, 6))}$`, r`$\displaystyle\int_{${m}}^{${n}}(x^{2}-${m}x)\,dx=${ftex(fsub(v, F(m ** 3, 6)))}$ 이므로 합은 $${ftex(v)}$`], ftex(v));
      },
      () => {
        const c = R(-1, 1), a = c - R(1, 3), b = c + R(1, 3);
        const v = F((c - a) ** 2 + (b - c) ** 2, 2);
        near(num(x => abs(x - c), a, b), fv(v), 'S1L3b');
        return mk(r`정적분 $\displaystyle\int_{${a}}^{${b}}\left|x${sgnT(-c)}\right|dx$ 의 값을 구하시오.`,
          [r`$x=${c}$ 를 경계로 절댓값 기호를 풀어 두 구간으로 나눕니다.`, r`$\displaystyle\int_{${a}}^{${c}}(${c}-x)\,dx=${ftex(F((c - a) ** 2, 2))},\ \int_{${c}}^{${b}}(x-${ang(c)})\,dx=${ftex(F((b - c) ** 2, 2))}$`, r`합은 $${ftex(v)}$`], ftex(v));
      },
      () => {
        const m = R(1, 3), N = 8 * m + 2, a = 3 * m;
        near(num(x => a * x * x + x, 0, 2), N, 'S1L3c');
        return mk(r`$\displaystyle\int_{0}^{2}(ax^{2}+x)\,dx=${N}$ 일 때, 상수 $a$ 의 값을 구하시오.`,
          [r`$\displaystyle\int_{0}^{2}(ax^{2}+x)\,dx=\Big[\dfrac{a}{3}x^{3}+\dfrac{1}{2}x^{2}\Big]_{0}^{2}=\dfrac{8a}{3}+2$`, r`$\dfrac{8a}{3}+2=${N}$ 에서 $a=${a}$`], `${a}`);
      }
    ]
  };

  /* ═══════════════ 2. 정적분의 성질 ═══════════════ */
  const S2 = {
    1: [
      () => {
        const p = R(1, 3), q = p + R(1, 3), s = q + R(1, 3), A = nz(-8, 9), B = nz(-8, 9);
        return mk(r`$\displaystyle\int_{${p}}^{${q}}f(x)\,dx=${A},\ \int_{${q}}^{${s}}f(x)\,dx=${B}$ 일 때, $\displaystyle\int_{${p}}^{${s}}f(x)\,dx$ 의 값을 구하시오.`,
          [r`구간을 합치는 성질 $\displaystyle\int_{a}^{b}f+\int_{b}^{c}f=\int_{a}^{c}f$ 를 이용합니다.`, r`$${A}+${ang(B)}=${A + B}$`], `${A + B}`);
      },
      () => {
        const a = R(0, 2), b = a + R(1, 3), A = nz(-6, 7), B = nz(-6, 7), p = nz(-3, 4), q = nz(-3, 4);
        const v = p * A + q * B;
        return mk(r`$\displaystyle\int_{${a}}^{${b}}f(x)\,dx=${A},\ \int_{${a}}^{${b}}g(x)\,dx=${B}$ 일 때, $\displaystyle\int_{${a}}^{${b}}\{${p === 1 ? '' : (p === -1 ? '-' : p)}f(x)${q < 0 ? '-' : '+'}${abs(q) === 1 ? '' : abs(q)}g(x)\}\,dx$ 의 값을 구하시오.`,
          [r`적분은 합·상수배를 분리할 수 있습니다: $${p}\displaystyle\int f${sgnT(q)}\int g$`, r`$${p}\cdot${ang(A)}${sgnT(q)}\cdot${ang(B)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(1, 3), b = a + R(1, 3), A = nz(-6, 7), k = nz(-3, 4), m = nz(-4, 4);
        const v = -(k * A + m * (b - a));
        return mk(r`$\displaystyle\int_{${a}}^{${b}}f(x)\,dx=${A}$ 일 때, $\displaystyle\int_{${b}}^{${a}}\{${k === 1 ? '' : (k === -1 ? '-' : k)}f(x)${sgnT(m)}\}\,dx$ 의 값을 구하시오.`,
          [r`$\displaystyle\int_{${b}}^{${a}}=-\int_{${a}}^{${b}}$ 이므로 $-\Big(${k}\cdot${ang(A)}${sgnT(m)}\cdot${b - a}\Big)$`, r`$=${v}$`], `${v}`);
      }
    ],
    2: [
      () => {
        const a = R(1, 3), b = nz(-4, 4), c = nz(-4, 4), d = nz(-5, 5);
        const v = fadd(F(2 * b * a ** 3, 3), F(2 * d * a, 1));
        near(num(x => x ** 3 + b * x * x + c * x + d, -a, a), fv(v), 'S2L2a');
        return mk(r`정적분 $\displaystyle\int_{-${a}}^{${a}}(x^{3}${sgnT(b)}x^{2}${sgnT(c)}x${sgnT(d)})\,dx$ 의 값을 구하시오.`,
          [r`홀수 차수의 항 $x^{3},\ ${c}x$ 는 $-${a}$ 부터 ${a} 까지 적분하면 $0$ 입니다.`, r`짝수 차수의 항만 남겨 $2\displaystyle\int_{0}^{${a}}(${poly([b, 0, d])})\,dx=${ftex(v)}$`], ftex(v));
      },
      () => {
        const a = R(1, 4), A = nz(-6, 8), k = nz(-3, 3), v = 2 * A;
        return mk(r`함수 $f(x)$ 는 모든 실수 $x$ 에 대하여 $f(-x)=f(x)$ 를 만족시키고 $\displaystyle\int_{-${a}}^{0}f(x)\,dx=${A}$ 이다. $\displaystyle\int_{-${a}}^{${a}}\{f(x)${k < 0 ? '-' : '+'}${abs(k) === 1 ? '' : abs(k)}x\}\,dx$ 의 값을 구하시오.`,
          [r`$f$ 는 짝함수이므로 $\displaystyle\int_{-${a}}^{${a}}f(x)\,dx=2\int_{-${a}}^{0}f(x)\,dx=${v}$`, r`$x$ 는 홀함수이므로 $\displaystyle\int_{-${a}}^{${a}}${abs(k) === 1 ? '' : abs(k)}x\,dx=0$`], `${v}`);
      },
      () => {
        const a = R(1, 3), m = nz(-4, 4), n = nz(-4, 4);
        const v = fadd(F(2 * m * a ** 3, 3), F(2 * n * a, 1));
        return mk(r`함수 $f(x)$ 는 모든 실수 $x$ 에 대하여 $f(-x)=-f(x)$ 를 만족시킨다. $\displaystyle\int_{-${a}}^{${a}}\{f(x)${sgnT(m)}x^{2}${sgnT(n)}\}\,dx$ 의 값을 구하시오.`,
          [r`$f$ 는 홀함수이므로 $\displaystyle\int_{-${a}}^{${a}}f(x)\,dx=0$`, r`$2\displaystyle\int_{0}^{${a}}(${m}x^{2}${sgnT(n)})\,dx=${ftex(v)}$`], ftex(v));
      }
    ],
    3: [
      () => {
        const p = R(2, 4), A = nz(-5, 6), m = R(2, 4);
        const v = (m + 1) * A;
        return mk(r`모든 실수 $x$ 에 대하여 $f(x+${p})=f(x)$ 이고 $\displaystyle\int_{0}^{${p}}f(x)\,dx=${A}$ 일 때, $\displaystyle\int_{-${p}}^{${m * p}}f(x)\,dx$ 의 값을 구하시오.`,
          [r`주기가 $${p}$ 이므로 길이 $${p}$ 인 구간의 적분값은 모두 $${A}$ 로 같습니다.`, r`구간 $[-${p},\ ${m * p}]$ 의 길이는 $${(m + 1) * p}$ 이므로 $${m + 1}\cdot${ang(A)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(1, 4), A = nz(-5, 6), B = nz(-5, 6), p = nz(-3, 4), q = nz(-3, 4), rr = nz(-4, 4);
        const v = 2 * p * A + 2 * a * rr;
        return mk(r`$f(x)$ 는 짝함수, $g(x)$ 는 홀함수이고 $\displaystyle\int_{0}^{${a}}f(x)\,dx=${A},\ \int_{0}^{${a}}g(x)\,dx=${B}$ 일 때, $\displaystyle\int_{-${a}}^{${a}}\{${p}f(x)${sgnT(q)}g(x)${sgnT(rr)}\}\,dx$ 의 값을 구하시오.`,
          [r`짝함수: $\displaystyle\int_{-${a}}^{${a}}f=2\int_{0}^{${a}}f=${2 * A}$, 홀함수: $\displaystyle\int_{-${a}}^{${a}}g=0$`, r`상수 $${rr}$ 의 적분은 $${rr}\cdot${2 * a}=${2 * a * rr}$`, r`$${p}\cdot${ang(2 * A)}+${q}\cdot 0${sgnT(2 * a * rr)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(1, 3);
        const v = fadd(F(2 * a ** 5, 5), F(2 * a ** 3, 3));
        near(num(x => (x * x + x) ** 2, -a, a), fv(v), 'S2L3c');
        return mk(r`정적분 $\displaystyle\int_{-${a}}^{${a}}(x^{2}+x)^{2}\,dx$ 의 값을 구하시오.`,
          [r`전개하면 $(x^{2}+x)^{2}=x^{4}+2x^{3}+x^{2}$`, r`홀수 차수의 항 $2x^{3}$ 은 $0$ 이므로 $2\displaystyle\int_{0}^{${a}}(x^{4}+x^{2})\,dx=${ftex(v)}$`], ftex(v));
      }
    ]
  };

  /* ═══════════════ 3. 정적분과 미분의 관계 ═══════════════ */
  const S3 = {
    1: [
      () => {
        const a = R(-2, 2), p = nz(-3, 3), q = nz(-4, 4), k = R(-2, 3);
        const v = k * k + p * k + q;
        return mk(r`$g(x)=\displaystyle\int_{${a}}^{x}(t^{2}${sgnT(p)}t${sgnT(q)})\,dt$ 일 때, $g'(${k})$ 의 값을 구하시오.`,
          [r`$\dfrac{d}{dx}\displaystyle\int_{a}^{x}f(t)\,dt=f(x)$ 이므로 $g'(x)=x^{2}${sgnT(p)}x${sgnT(q)}$`, r`$g'(${k})=${v}$`], `${v}`);
      },
      () => {
        const a = R(1, 3), p = nz(-3, 3), q = nz(-4, 4), k = nz(-2, 3);
        const f = t => 3 * t * t + p * t + q, v = f(k);
        return mk(r`$f(x)=\displaystyle\int_{${a}}^{x}(3t^{2}${sgnT(p)}t${sgnT(q)})\,dt$ 일 때, $f'(${k})$ 의 값을 구하시오.`,
          [r`$f'(x)=3x^{2}${sgnT(p)}x${sgnT(q)}$`, r`$f'(${k})=${v}$`], `${v}`);
      },
      () => {
        const a = R(1, 3), p = nz(-3, 3), q = nz(-4, 4), v = a * a + p * a + q;
        return mk(r`$f(x)=\displaystyle\int_{${a}}^{x}(t^{2}${sgnT(p)}t${sgnT(q)})\,dt$ 일 때, $f(${a})+f'(${a})$ 의 값을 구하시오.`,
          [r`위끝과 아래끝이 같으므로 $f(${a})=0$`, r`$f'(x)=x^{2}${sgnT(p)}x${sgnT(q)}$ 이므로 $f'(${a})=${v}$`, r`합은 $${v}$`], `${v}`);
      }
    ],
    2: [
      () => {
        const a = R(-2, 3), p = nz(-3, 3), q = nz(-4, 4), v = a * a + p * a + q;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{1}{x${sgnT(-a)}}\int_{${a}}^{x}(t^{2}${sgnT(p)}t${sgnT(q)})\,dt$ 의 값을 구하시오.`,
          [r`$F'(t)=t^{2}${sgnT(p)}t${sgnT(q)}$ 인 $F$ 에 대해 $\displaystyle\int_{${a}}^{x}f(t)\,dt=F(x)-F(${a})$`, r`극한 $=F'(${a})=f(${a})=${v}$`], `${v}`);
      },
      () => {
        const p = nz(-3, 3), q = nz(-4, 4), k = nz(-2, 3), a = R(-2, 3);
        const G = [1, p - 3 * a, q - 2 * p * a + 3 * a * a, 0];
        /* G(x)=(x-a)(x^2+px+q) 의 도함수 */
        const c3 = [1, p - a, q - a * p, -a * q];
        const dc = [3, 2 * c3[1], c3[2]];
        const v = ev(dc, k);
        near((ev(c3, k + 1e-6) - ev(c3, k - 1e-6)) / 2e-6, v, 'S3L2b');
        return mk(r`다항함수 $f(x)$ 가 $\displaystyle\int_{${a}}^{x}f(t)\,dt=${poly(c3)}$ 을 만족시킬 때, $f(${k})$ 의 값을 구하시오.`,
          [r`양변을 $x$ 에 대하여 미분하면 $f(x)=${poly(dc)}$`, r`$f(${k})=${v}$`], `${v}`);
      },
      () => {
        const a = nz(-3, 3), q = pick([2, 3, -1, -2, 4]), c = F(a, 2 * (1 - q)), v = fadd(F(2 * a, 1), fmul(F(q, 1), c));
        return mk(r`함수 $f(x)=${a === 1 ? '' : (a === -1 ? '-' : a)}x${q < 0 ? '-' : '+'}${abs(q) === 1 ? '' : abs(q)}\displaystyle\int_{0}^{1}f(t)\,dt$ 일 때, $f(2)$ 의 값을 구하시오.`,
          [r`$c=\displaystyle\int_{0}^{1}f(t)\,dt$ (상수) 로 놓으면 $f(x)=${a}x${sgnT(q)}c$`, r`$c=\displaystyle\int_{0}^{1}(${a}t${sgnT(q)}c)\,dt=${ftex(F(a, 2))}${sgnT(q)}c$ 에서 $c=${ftex(c)}$`, r`$f(2)=${2 * a}${sgnT(q)}\cdot\left(${ftex(c)}\right)=${ftex(v)}$`], ftex(v));
      }
    ],
    3: [
      () => {
        const r1 = R(-3, 1), r2 = r1 + R(1, 4);
        const c = [1, -(r1 + r2), r1 * r2], A = antiF(c), v = evalF(A, r2);
        const f = x => num(t => (t - r1) * (t - r2), 0, x);
        near(f(r2), fv(v), 'S3L3a');
        return mk(r`함수 $f(x)=\displaystyle\int_{0}^{x}(t${sgnT(-r1)})(t${sgnT(-r2)})\,dt$ 의 극솟값을 구하시오.`,
          [r`$f'(x)=(x${sgnT(-r1)})(x${sgnT(-r2)})$ 이므로 $x=${r1}$ 에서 극대, $x=${r2}$ 에서 극소입니다.`, r`$f(x)=${ptexF(A)}$`, r`극솟값 $f(${r2})=${ftex(v)}$`], ftex(v));
      },
      () => {
        const a = nz(-3, 3), p = nz(-3, 3), q = nz(-4, 4);
        const f = t => t * t + p * t + q, v = F(f(a), 2 * a);
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{1}{x^{2}-${a * a}}\int_{${a}}^{x}(t^{2}${sgnT(p)}t${sgnT(q)})\,dt$ 의 값을 구하시오.`,
          [r`$x^{2}-${a * a}=(x${sgnT(-a)})(x${sgnT(a)})$ 이므로 $\dfrac{1}{x${sgnT(a)}}\cdot\dfrac{1}{x${sgnT(-a)}}\displaystyle\int_{${a}}^{x}f(t)\,dt$ 로 나눕니다.`, r`뒤쪽 극한은 $f(${a})=${f(a)}$, 앞쪽 극한은 $\dfrac{1}{${2 * a}}$`, r`곱은 $${ftex(v)}$`], ftex(v));
      },
      () => {
        const p = nz(-3, 3), q = nz(-5, 5), k = -(1 + p + q), v = 12 + 4 * p + q;
        return mk(r`다항함수 $f(x)$ 가 $\displaystyle\int_{1}^{x}f(t)\,dt=x^{3}${sgnT(p)}x^{2}${sgnT(q)}x+k$ 를 만족시킬 때, $k+f(2)$ 의 값을 구하시오. (단, $k$ 는 상수)`,
          [r`$x=1$ 을 대입하면 좌변이 $0$ 이므로 $1${sgnT(p)}${sgnT(q)}+k=0$, $k=${k}$`, r`양변을 미분하면 $f(x)=3x^{2}${sgnT(2 * p)}x${sgnT(q)}$ 이므로 $f(2)=${v}$`, r`$k+f(2)=${k + v}$`], `${k + v}`);
      }
    ]
  };

  [S0, S1, S2, S3].forEach((S, i) => { g.integral[i] = S; });
})();

/* 고2 미적분Ⅰ · 함수의 극한 문제 생성기 (GEN.limit)
   0 함수의 극한의 뜻 / 1 극한의 성질과 계산 / 2 부정형의 극한 / 3 극한의 활용
   level 1=기초, 2=응용, 3=심화. 모든 정답은 수치(근사)로 다시 검산하고, 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, nz, abs, gcd, F, fadd, fsub, fmul, fdiv, ftex, poly, fac, sol, shuffle } = window.H;

  /* ───────── 공통 도구 ───────── */
  const ev = (c, x) => c.reduce((s, a) => s * x + a, 0);
  const near = (a, b, tol, w) => { if (!(abs(a - b) <= (tol || 1e-3) * Math.max(1, abs(b)))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const fv = f => f.n / f.d;
  const lt = (x) => (x < 0 ? `${x}` : `${x}`);
  const sgnT = (n) => (n < 0 ? `-${-n}` : `+${n}`);
  const lin = (p, q) => poly([p, q]);          // px+q
  const ang = (v) => (v < 0 ? `(${v})` : `${v}`);
  const ftexAbs = f => ftex(F(abs(f.n), f.d));
  const sqrtOf = (m, c) => (m === 0 ? 'x' : (m > 0 ? `x+${m}` : `x-${-m}`));
  const rationalAns = (n, d) => ftex(F(n, d));
  const mk = (q, steps, ans) => ({ q, a: sol(steps, ans) });
  const sqs = [1, 2, 3, 4, 5];
  const limTo = (a) => `x\\to ${a}`;
  const limStr = (to, body) => `\\lim_{${to}}${body}`;

  const G = window.GEN;
  G.limit = [];

  /* ═══════════════ 0. 함수의 극한의 뜻 ═══════════════ */
  const S0 = {
    1: [
      () => {
        const A = nz(1, 3), B = R(-5, 5), C = R(-6, 6), a = R(-3, 3);
        const c = [A, B, C], v = ev(c, a);
        near(ev(c, a + 1e-7), v, 1e-4, 'S0L1a');
        return mk(r`$\displaystyle\lim_{x\to ${a}}\left(${poly(c)}\right)$ 의 값을 구하시오.`,
          [r`다항함수는 $x$ 대신 $${a}$ 를 그대로 대입하면 극한값이 됩니다.`, r`$${A}\cdot${ang(a)}^{2}${sgnT(B)}\cdot${ang(a)}${sgnT(C)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(-3, 3), p = pick([1, 2, 3, -1, -2]), q = R(-4, 4), s = R(-3, 3);
        const rr = pick([1, -1, 2, -2, 3]);
        const fl = x => p * x + q, fr = x => rr * x + s;
        const L = fl(a), Rr = fr(a);
        const which = pick(['left', 'right']);
        const v = which === 'left' ? L : Rr;
        near(which === 'left' ? fl(a - 1e-9) : fr(a + 1e-9), v, 1e-6, 'S0L1b');
        return mk(r`함수 $f(x)=\begin{cases}${lin(p, q)} & (x\lt ${a})\\ ${lin(rr, s)} & (x\ge ${a})\end{cases}$ 에 대하여 $\displaystyle\lim_{x\to ${a}${which === 'left' ? '-' : '+'}}f(x)$ 의 값을 구하시오.`,
          [which === 'left' ? r`$x\to ${a}-$ 는 $x$ 가 $${a}$ 보다 작은 쪽에서 다가가는 것이므로 $${lin(p, q)}$ 를 사용합니다.` : r`$x\to ${a}+$ 는 $x$ 가 $${a}$ 보다 큰 쪽에서 다가가는 것이므로 $${lin(rr, s)}$ 를 사용합니다.`,
            which === 'left' ? r`$${p}\cdot${ang(a)}${sgnT(q)}=${v}$` : r`$${rr}\cdot${ang(a)}${sgnT(s)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(-2, 2), p = pick([1, 2, -1, 3]), q = R(-3, 3);
        const same = Math.random() < 0.5;
        const fl = x => p * x + q;
        const Lv = fl(a);
        const Rv = same ? Lv : Lv + nz(-3, 3);
        const s = Rv - p * a;       // 오른쪽 식 px+s
        const ok = Lv === Rv;
        return mk(r`함수 $f(x)=\begin{cases}${lin(p, q)} & (x\lt ${a})\\ ${lin(p, s)} & (x\ge ${a})\end{cases}$ 에 대하여 $x\to ${a}$ 일 때 $f(x)$ 의 극한이 존재하는지 말하시오. (존재한다 / 존재하지 않는다)`,
          [r`좌극한: $${p}\cdot${ang(a)}${sgnT(q)}=${Lv}$`, r`우극한: $${p}\cdot${ang(a)}${sgnT(s)}=${Rv}$`, ok ? '좌극한과 우극한이 같으므로 극한값이 존재합니다.' : '좌극한과 우극한이 다르므로 극한값은 존재하지 않습니다.'],
          ok ? `\\text{존재한다}\\ (${Lv})` : `\\text{존재하지 않는다}`);
      },
      () => {
        const c = nz(-5, 5), k = nz(-6, 6), n = pick([1, 2]);
        near(c + k / Math.pow(1e7, n), c, 1e-4, 'S0L1d');
        return mk(r`$\displaystyle\lim_{x\to\infty}\left(${c}${k > 0 ? '+' : '-'}\dfrac{${abs(k)}}{x${n === 2 ? '^{2}' : ''}}\right)$ 의 값을 구하시오.`,
          [r`$x\to\infty$ 이면 $\dfrac{${abs(k)}}{x${n === 2 ? '^{2}' : ''}}$ 은 $0$ 에 한없이 가까워집니다.`, r`따라서 극한값은 $${c}$`], `${c}`);
      }
    ],
    2: [
      () => {
        const a = R(-2, 2), A = pick([1, 2, -1]), B = R(-3, 3), C = R(-4, 4), p = pick([-1, -2, 3, 2]), q = R(-5, 5);
        const fl = x => A * x * x + B * x + C, fr = x => p * x + q;
        const L = fl(a), Rr = fr(a);
        near(fl(a - 1e-8), L, 1e-4, 'S0L2a'); near(fr(a + 1e-8), Rr, 1e-4, 'S0L2a2');
        return mk(r`함수 $f(x)=\begin{cases}${poly([A, B, C])} & (x\lt ${a})\\ ${lin(p, q)} & (x\gt ${a})\end{cases}$ 에 대하여 $\displaystyle\lim_{x\to ${a}-}f(x)+\lim_{x\to ${a}+}f(x)$ 의 값을 구하시오.`,
          [r`좌극한: $${A}\cdot${ang(a)}^{2}${sgnT(B)}\cdot${ang(a)}${sgnT(C)}=${L}$`, r`우극한: $${p}\cdot${ang(a)}${sgnT(q)}=${Rr}$`, r`합: $${L}+(${Rr})=${L + Rr}$`], `${L + Rr}`);
      },
      () => {
        const a = R(-3, 3), rr = pick([1, 2, -1, -2, 3]), s = R(-4, 4);
        const p = R(-3, 3) || 1;
        const target = rr * a + s;
        const q = target - p * a;
        const pq = q;
        near(p * a + pq, target, 1e-9, 'S0L2b');
        return mk(r`함수 $f(x)=\begin{cases}${p === 1 ? '' : p === -1 ? '-' : p}x+k & (x\lt ${a})\\ ${lin(rr, s)} & (x\ge ${a})\end{cases}$ 에 대하여 $x\to ${a}$ 일 때 $f(x)$ 의 극한이 존재하도록 하는 상수 $k$ 의 값을 구하시오.`,
          [r`우극한은 $${rr}\cdot${ang(a)}${sgnT(s)}=${target}$ 입니다.`, r`좌극한은 $${p}\cdot${ang(a)}+k=${p * a}+k$ 이므로 $${p * a}+k=${target}$`, r`$k=${q}$`], `${q}`);
      },
      () => {
        const a = R(-3, 3), m = nz(-4, 4), n = R(-4, 4);
        const g = x => (m * abs(x - a) + n * (x - a)) / (x - a);
        near(g(a + 1e-6) - g(a - 1e-6), 2 * m, 1e-3, 'S0L2c');
        const tail = `${m === 1 ? '' : m === -1 ? '-' : m}|x${a === 0 ? '' : a > 0 ? '-' + a : '+' + (-a)}|${n === 0 ? '' : sgnT(n) + '(x' + (a === 0 ? '' : a > 0 ? '-' + a : '+' + (-a)) + ')'}`;
        const xa = a === 0 ? 'x' : (a > 0 ? `x-${a}` : `x+${-a}`);
        const num = `${m === 1 ? '' : m === -1 ? '-' : m}|${xa}|${n === 0 ? '' : (n > 0 ? '+' : '-') + (abs(n) === 1 ? '' : abs(n)) + (a === 0 ? 'x' : '(' + xa + ')')}`;
        return mk(r`$\displaystyle\lim_{x\to ${a}+}\dfrac{${num}}{${xa}}-\lim_{x\to ${a}-}\dfrac{${num}}{${xa}}$ 의 값을 구하시오.`,
          [r`$x\gt ${a}$ 이면 $|${xa}|=${xa}$ 이므로 분수는 $${m}+(${n})=${m + n}$`, r`$x\lt ${a}$ 이면 $|${xa}|=-(${xa})$ 이므로 분수는 $-(${m})+(${n})=${-m + n}$`, r`차: $(${m + n})-(${-m + n})=${2 * m}$`], `${2 * m}`);
      }
    ],
    3: [
      () => {
        const k = pick([1, 2, 3]), a = R(-3, 3), p = nz(-3, 3), q = nz(-3, 3);
        const Lm = k * a - 1, Rm = k * a;
        const v = p * Lm + q * Rm;
        return mk(r`$[x]$ 는 $x$ 보다 크지 않은 최대의 정수이다. $\displaystyle ${p}\lim_{x\to ${a}-}[${k === 1 ? '' : k}x]${q > 0 ? '+' : '-'}${abs(q) === 1 ? '' : abs(q)}\lim_{x\to ${a}+}[${k === 1 ? '' : k}x]$ 의 값을 구하시오.`,
          [r`$x\to ${a}-$ 이면 $${k === 1 ? '' : k}x$ 는 $${k * a}$ 보다 조금 작으므로 $[${k === 1 ? '' : k}x]=${Lm}$`, r`$x\to ${a}+$ 이면 $${k === 1 ? '' : k}x$ 는 $${k * a}$ 보다 조금 크므로 $[${k === 1 ? '' : k}x]=${Rm}$`, r`$${p}\cdot(${Lm})${q > 0 ? '+' : '-'}${abs(q)}\cdot(${Rm})=${v}$`], `${v}`);
      },
      () => {
        const a1 = R(-3, 0), a2 = a1 + R(1, 3);
        const qq = nz(-3, 3), s = R(-4, 4);
        const m = qq * a2 + s, p = m - a1;
        near(a1 + p, m, 1e-9, 'S0L3b1'); near(qq * a2 + s, m, 1e-9, 'S0L3b2');
        const v = p + qq;
        return mk(r`함수 $f(x)=\begin{cases}x+p & (x\lt ${a1})\\ ${m} & (${a1}\le x\lt ${a2})\\ ${qq === 1 ? '' : qq === -1 ? '-' : qq}x${sgnT(s)} & (x\ge ${a2})\end{cases}$ 가 $x=${a1}$, $x=${a2}$ 에서 각각 극한값을 가질 때, 상수 $p,\ q$ 에 대하여... 아래의 $q$ 는 $x$ 의 계수 $${qq}$ 로 이미 주어져 있으므로 $p$ 의 값을 구하시오.`,
          [r`$x=${a1}$ 에서: 좌극한 $${a1}+p$, 우극한 $${m}$ 이 같아야 하므로 $p=${m}-(${a1})=${p}$`, r`(확인) $x=${a2}$ 에서: 좌극한 $${m}$, 우극한 $${qq}\cdot${a2}${sgnT(s)}=${m}$ 으로 같습니다.`], `${p}`);
      },
      () => {
        const a = R(-2, 2), A = pick([1, -1, 2]), B = R(-3, 3), C = R(-3, 3), p = pick([1, 2, 3, -2]), q = R(-4, 4);
        const L = A * a * a + B * a + C, Rr = p * a + q;
        const v = L * Rr;
        return mk(r`함수 $f(x)=\begin{cases}${poly([A, B, C])} & (x\lt ${a})\\ ${lin(p, q)} & (x\ge ${a})\end{cases}$ 에 대하여 $\displaystyle\lim_{x\to ${a}-}f(x)\times\lim_{x\to ${a}+}f(x)$ 의 값을 구하시오.`,
          [r`좌극한 $=${A}\cdot${ang(a)}^{2}${sgnT(B)}\cdot${ang(a)}${sgnT(C)}=${L}$`, r`우극한 $=${p}\cdot${ang(a)}${sgnT(q)}=${Rr}$`, r`곱: $${L}\times(${Rr})=${v}$`], `${v}`);
      }
    ]
  };
  G.limit[0] = S0;

  /* ═══════════════ 1. 극한의 성질과 계산 ═══════════════ */
  const S1 = {
    1: [
      () => {
        const al = R(-5, 5), be = nz(-5, 5), p = nz(-3, 3), q = nz(-3, 3), a = R(-3, 3);
        const v = p * al + q * be;
        return mk(r`$\displaystyle\lim_{x\to ${a}}f(x)=${al}$, $\displaystyle\lim_{x\to ${a}}g(x)=${be}$ 일 때, $\displaystyle\lim_{x\to ${a}}\left\{${p === 1 ? '' : p === -1 ? '-' : p}f(x)${q > 0 ? '+' : '-'}${abs(q) === 1 ? '' : abs(q)}g(x)\right\}$ 의 값을 구하시오.`,
          [r`극한의 성질: 합·차·상수배는 각각의 극한으로 계산할 수 있습니다.`, r`$${p}\cdot${ang(al)}${q > 0 ? '+' : '-'}${abs(q)}\cdot${ang(be)}=${v}$`], `${v}`);
      },
      () => {
        const al = nz(-5, 5), be = nz(-5, 5), a = R(-3, 3);
        const v = al * be;
        return mk(r`$\displaystyle\lim_{x\to ${a}}f(x)=${al}$, $\displaystyle\lim_{x\to ${a}}g(x)=${be}$ 일 때, $\displaystyle\lim_{x\to ${a}}f(x)g(x)$ 의 값을 구하시오.`,
          [r`곱의 극한은 극한의 곱입니다.`, r`$${ang(al)}\times${ang(be)}=${v}$`], `${v}`);
      },
      () => {
        const A = nz(1, 3), B = R(-4, 4), C = R(-5, 5), D = nz(1, 3), E = R(-4, 4), a = R(-3, 3);
        const num = A * a * a + B * a + C, den = D * a + E;
        if (den === 0) return null;
        const v = fmul(F(num), fdiv(F(1), F(den)));
        near(fv(F(num, den)), (A * (a + 1e-8) * (a + 1e-8) + B * (a + 1e-8) + C) / (D * (a + 1e-8) + E), 1e-4, 'S1L1c');
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{${poly([A, B, C])}}{${lin(D, E)}}$ 의 값을 구하시오.`,
          [r`분모가 $0$ 이 되지 않으므로 그대로 대입합니다.`, r`분자: $${num}$, 분모: $${den}$`, r`$\dfrac{${num}}{${den}}=${ftex(F(num, den))}$`], ftex(F(num, den)));
      }
    ],
    2: [
      () => {
        const s = nz(-6, 6), d = nz(-6, 6), a = R(-3, 3);
        if ((s + d) % 2 !== 0) return null;
        const f0 = (s + d) / 2, g0 = (s - d) / 2;
        const v = f0 * g0;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\{f(x)+g(x)\}=${s}$, $\displaystyle\lim_{x\to ${a}}\{f(x)-g(x)\}=${d}$ 일 때, $\displaystyle\lim_{x\to ${a}}f(x)g(x)$ 의 값을 구하시오.`,
          [r`$f(x)=\dfrac{(f+g)+(f-g)}{2}$ 이므로 $\displaystyle\lim f(x)=\dfrac{${s}+(${d})}{2}=${f0}$`, r`$\displaystyle\lim g(x)=\dfrac{${s}-(${d})}{2}=${g0}$`, r`$\displaystyle\lim f(x)g(x)=${ang(f0)}\times${ang(g0)}=${v}$`], `${v}`);
      },
      () => {
        const al = R(-4, 4), be = nz(-4, 4), p = nz(1, 3), q = R(-3, 3), u = nz(1, 3), w = R(-3, 3), a = R(-2, 2);
        const num = p * al + q * be, den = u * al + w * be;
        if (den === 0) return null;
        return mk(r`$\displaystyle\lim_{x\to ${a}}f(x)=${al}$, $\displaystyle\lim_{x\to ${a}}g(x)=${be}$ 일 때, $\displaystyle\lim_{x\to ${a}}\dfrac{${p === 1 ? '' : p}f(x)${q === 0 ? '' : (q > 0 ? '+' : '-') + (abs(q) === 1 ? '' : abs(q)) + 'g(x)'}}{${u === 1 ? '' : u}f(x)${w === 0 ? '' : (w > 0 ? '+' : '-') + (abs(w) === 1 ? '' : abs(w)) + 'g(x)'}}$ 의 값을 구하시오.`,
          [r`분자의 극한: $${p}\cdot${ang(al)}${sgnT(q)}\cdot${ang(be)}=${num}$`, r`분모의 극한: $${u}\cdot${ang(al)}${sgnT(w)}\cdot${ang(be)}=${den}$ (이 값이 $0$ 이 아니므로 나눌 수 있습니다.)`, r`$\dfrac{${num}}{${den}}=${ftex(F(num, den))}$`], ftex(F(num, den)));
      },
      () => {
        const c = [nz(1, 2), R(-3, 3), R(-3, 3), R(-4, 4)], a = R(-2, 2);
        const v = ev(c, a);
        const k = nz(2, 3);
        return mk(r`$\displaystyle\lim_{x\to ${a}}\left(${poly(c)}\right)^{${k === 2 ? '' : ''}}$ 에서 거듭제곱을 무시하고 괄호 안의 극한값 $\displaystyle\lim_{x\to ${a}}\left(${poly(c)}\right)$ 을 구하시오.`,
          [r`삼차 다항함수에 $x=${a}$ 를 대입합니다.`, r`$${c[0]}\cdot${ang(a)}^{3}${sgnT(c[1])}\cdot${ang(a)}^{2}${sgnT(c[2])}\cdot${ang(a)}${sgnT(c[3])}=${v}$`], `${v}`);
      }
    ],
    3: [
      () => {
        const al = nz(-4, 4), be = nz(-4, 4), a = R(-2, 2);
        const p = nz(1, 3), q = nz(-3, 3);
        const m = p * al + q * be, n = al - be;
        if (n === 0) return null;
        const v = al * be;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\{${p === 1 ? '' : p}f(x)${q > 0 ? '+' : '-'}${abs(q) === 1 ? '' : abs(q)}g(x)\}=${m}$, $\displaystyle\lim_{x\to ${a}}\{f(x)-g(x)\}=${n}$ 이고 $\displaystyle\lim_{x\to ${a}}f(x)$, $\displaystyle\lim_{x\to ${a}}g(x)$ 가 모두 수렴할 때, $\displaystyle\lim_{x\to ${a}}f(x)g(x)$ 의 값을 구하시오. (단, $\lim f$ 는 $\lim g$ 보다 $${n}$ 만큼 크고 두 값은 정수이다.)`,
          [r`$\lim f=\alpha,\ \lim g=\beta$ 라 하면 $${p}\alpha${sgnT(q)}\beta=${m}$, $\alpha-\beta=${n}$`, r`$\beta=\alpha-${ang(n)}$ 를 대입하면 $${p}\alpha${sgnT(q)}(\alpha-${ang(n)})=${m}$ 이므로 $\alpha=${al}$, $\beta=${be}$`, r`$\alpha\beta=${ang(al)}\times${ang(be)}=${v}$`], `${v}`);
      },
      () => {
        const a = R(-2, 2), A = nz(1, 2), B = R(-3, 3), C = R(-3, 3), D = nz(1, 2), E = R(-3, 3), F2 = R(-4, 4);
        const num = A * a * a + B * a + C, den = D * a * a + E * a + F2;
        if (den === 0) return null;
        const h = 1e-6;
        near((A * (a + h) ** 2 + B * (a + h) + C) / (D * (a + h) ** 2 + E * (a + h) + F2), num / den, 1e-3, 'S1L3b');
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{${poly([A, B, C])}}{${poly([D, E, F2])}}$ 의 값을 구하시오.`,
          [r`분모의 극한 $${den}$ 이 $0$ 이 아니므로 그대로 대입합니다.`, r`$\dfrac{${num}}{${den}}=${ftex(F(num, den))}$`], ftex(F(num, den)));
      },
      () => {
        const al = nz(-4, 4), be = nz(-4, 4), a = R(-2, 2), u = nz(1, 3);
        const v = al * al + u * be;
        return mk(r`$\displaystyle\lim_{x\to ${a}}f(x)=${al}$, $\displaystyle\lim_{x\to ${a}}g(x)=${be}$ 일 때, $\displaystyle\lim_{x\to ${a}}\{f(x)^{2}+${u === 1 ? '' : u}g(x)\}$ 의 값을 구하시오.`,
          [r`$\lim\{f(x)\}^{2}=(\lim f(x))^{2}=${ang(al)}^{2}=${al * al}$`, r`$\lim ${u === 1 ? '' : u}g(x)=${u * be}$`, r`합: $${al * al}+(${u * be})=${v}$`], `${v}`);
      }
    ]
  };
  G.limit[1] = S1;

  /* ═══════════════ 2. 부정형의 극한 ═══════════════ */
  /* 0/0 : (x-a)(ux+v) / (x-a)(sx+t) 꼴 */
  const quadZero = () => {
    const a = R(-4, 4), u = nz(1, 3), v = R(-4, 4), s = nz(1, 3), t = R(-4, 4);
    const dn = s * a + t;
    if (dn === 0) return null;
    return { a, u, v, s, t, num: [u, v - u * a, -v * a], den: [s, t - s * a, -t * a], ans: F(u * a + v, dn) };
  };
  const S2 = {
    1: [
      () => {
        const a = nz(-5, 5), b = nz(-5, 5);
        // (x^2 - a^2)/(x - a)
        const v = 2 * a;
        const h = 1e-5;
        near(((a + h) ** 2 - a * a) / h, v, 1e-3, 'S2L1a');
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{x^{2}-${a * a}}{x${a > 0 ? '-' + a : '+' + (-a)}}$ 의 값을 구하시오.`,
          [r`분자 $x^{2}-${a * a}=(x${a > 0 ? '-' + a : '+' + (-a)})(x${a > 0 ? '+' + a : '-' + (-a)})$ 로 인수분해합니다.`, r`$x\ne ${a}$ 이므로 약분하면 $\displaystyle\lim_{x\to ${a}}(x${a > 0 ? '+' + a : '-' + (-a)})=${a}+(${a})=${v}$`], `${v}`);
      },
      () => {
        const rt = R(-4, 4), k = R(-4, 4);
        // (x-rt)(x+k)/(x-rt)
        const c = [1, k - rt, -rt * k], v = rt + k;
        const h = 1e-6;
        near(ev(c, rt + h) / h, v, 1e-3, 'S2L1b');
        return mk(r`$\displaystyle\lim_{x\to ${rt}}\dfrac{${poly(c)}}{x${rt > 0 ? '-' + rt : rt < 0 ? '+' + (-rt) : ''}}$ 의 값을 구하시오.`,
          [r`분자를 인수분해하면 $${poly(c)}=${fac('x', rt)}${fac('x', -k)}$`, r`약분하면 $\displaystyle\lim_{x\to ${rt}}${fac('x', -k)}=${v}$`], `${v}`);
      },
      () => {
        const p = nz(1, 4), q = R(-5, 5), s = nz(1, 4), t = R(-5, 5);
        const v = fmul(F(p), fdiv(F(1), F(s)));
        near(1e7 * p + q === 0 ? 0 : (p * 1e7 + q) / (s * 1e7 + t), fv(F(p, s)), 1e-4, 'S2L1c');
        return mk(r`$\displaystyle\lim_{x\to\infty}\dfrac{${lin(p, q)}}{${lin(s, t)}}$ 의 값을 구하시오.`,
          [r`분자와 분모를 $x$ 로 나누면 $\dfrac{${p}${q === 0 ? '' : sgnT(q) + '/x'}}{${s}${t === 0 ? '' : sgnT(t) + '/x'}}$`, r`$x\to\infty$ 일 때 $\dfrac{1}{x}\to 0$ 이므로 $\dfrac{${p}}{${s}}=${ftex(F(p, s))}$`], ftex(F(p, s)));
      }
    ],
    2: [
      () => {
        const d = quadZero(); if (!d) return null;
        const h = 1e-6;
        near(ev(d.num, d.a + h) / ev(d.den, d.a + h), fv(d.ans), 1e-3, 'S2L2a');
        return mk(r`$\displaystyle\lim_{x\to ${d.a}}\dfrac{${poly(d.num)}}{${poly(d.den)}}$ 의 값을 구하시오.`,
          [r`분자·분모가 모두 $${fac('x', d.a)}$ 를 인수로 가지므로 $${fac('x', d.a)}$ 로 약분합니다.`, r`분자 $=${fac('x', d.a)}(${poly([d.u, d.v])})$, 분모 $=${fac('x', d.a)}(${poly([d.s, d.t])})$`, r`$\displaystyle\lim_{x\to ${d.a}}\dfrac{${poly([d.u, d.v])}}{${poly([d.s, d.t])}}=\dfrac{${d.u * d.a + d.v}}{${d.s * d.a + d.t}}=${ftex(d.ans)}$`], ftex(d.ans));
      },
      () => {
        const sq = pick([2, 3, 4, 5]), m = R(-3, 6);
        const x0 = sq * sq - m;           // x0 + m = sq^2
        const v = F(1, 2 * sq);
        const h = 1e-6;
        near((Math.sqrt(x0 + h + m) - sq) / h, fv(v), 1e-3, 'S2L2b');
        const xa = x0 === 0 ? 'x' : (x0 > 0 ? `x-${x0}` : `x+${-x0}`);
        return mk(r`$\displaystyle\lim_{x\to ${x0}}\dfrac{\sqrt{${m === 0 ? 'x' : m > 0 ? 'x+' + m : 'x-' + (-m)}}-${sq}}{${xa}}$ 의 값을 구하시오.`,
          [r`분자를 유리화합니다: $\dfrac{(\sqrt{${m === 0 ? 'x' : m > 0 ? 'x+' + m : 'x-' + (-m)}}-${sq})(\sqrt{${m === 0 ? 'x' : m > 0 ? 'x+' + m : 'x-' + (-m)}}+${sq})}{${xa}\,(\sqrt{${m === 0 ? 'x' : m > 0 ? 'x+' + m : 'x-' + (-m)}}+${sq})}=\dfrac{${xa}}{${xa}\,(\sqrt{${m === 0 ? 'x' : m > 0 ? 'x+' + m : 'x-' + (-m)}}+${sq})}$`, r`약분하고 $x\to ${x0}$ 를 대입하면 $\dfrac{1}{${sq}+${sq}}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const p = nz(1, 4), q = R(-4, 4), s = nz(1, 4), u = R(-4, 4), w = nz(1, 3);
        // (p x^2 + q x + ?)/(s x^2 + u x + w)  → p/s
        const c1 = R(-5, 5);
        const v = F(p, s);
        near((p * 1e7 * 1e7 + q * 1e7 + c1) / (s * 1e7 * 1e7 + u * 1e7 + w), fv(v), 1e-4, 'S2L2c');
        return mk(r`$\displaystyle\lim_{x\to\infty}\dfrac{${poly([p, q, c1])}}{${poly([s, u, w])}}$ 의 값을 구하시오.`,
          [r`분자·분모의 최고차항이 모두 $x^{2}$ 이므로 분자·분모를 $x^{2}$ 으로 나눕니다.`, r`$x\to\infty$ 이면 $\dfrac{1}{x}\to0,\ \dfrac{1}{x^{2}}\to0$ 이므로 극한값은 $\dfrac{${p}}{${s}}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const p = nz(1, 4);
        // sqrt(x^2 + p x) - x -> p/2
        const v = F(p, 2);
        const X = 1e6;
        near(Math.sqrt(X * X + p * X) - X, fv(v), 1e-3, 'S2L2d');
        return mk(r`$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^{2}+${p === 1 ? '' : p}x}-x\right)$ 의 값을 구하시오.`,
          [r`$\infty-\infty$ 꼴이므로 분자를 유리화합니다: $\dfrac{(x^{2}+${p}x)-x^{2}}{\sqrt{x^{2}+${p}x}+x}=\dfrac{${p}x}{\sqrt{x^{2}+${p}x}+x}$`, r`분자·분모를 $x$ 로 나누면 $\dfrac{${p}}{\sqrt{1+${p}/x}+1}\to\dfrac{${p}}{2}=${ftex(v)}$`], ftex(v));
      }
    ],
    3: [
      () => {
        const a = nz(-3, 3);
        // (1/x - 1/a)/(x-a) -> -1/a^2
        const v = F(-1, a * a);
        const h = 1e-5;
        near((1 / (a + h) - 1 / a) / h, fv(v), 1e-3, 'S2L3a');
        const xa = a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{\dfrac{1}{x}-\dfrac{1}{${a}}}{${xa}}$ 의 값을 구하시오.`,
          [r`분자를 통분하면 $\dfrac{1}{x}-\dfrac{1}{${a}}=\dfrac{${a}-x}{${a}x}=\dfrac{-(${xa})}{${a}x}$`, r`약분하면 $\displaystyle\lim_{x\to ${a}}\dfrac{-1}{${a}x}=\dfrac{-1}{${a}\cdot${ang(a)}}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const a = R(1, 4), b = R(1, 4);
        let c = R(1, 4), d = R(1, 4);
        if (a === c) c++;
        // sqrt(x^2 + a x + b) - sqrt(x^2 + c x + d) -> (a-c)/2
        const v = F(a - c, 2);
        const X = 1e6;
        near(Math.sqrt(X * X + a * X + b) - Math.sqrt(X * X + c * X + d), fv(v), 1e-3, 'S2L3b');
        return mk(r`$\displaystyle\lim_{x\to\infty}\left(\sqrt{${poly([1, a, b])}}-\sqrt{${poly([1, c, d])}}\right)$ 의 값을 구하시오.`,
          [r`유리화하면 분자는 $(${poly([1, a, b])})-(${poly([1, c, d])})=${poly([a - c, b - d])}$`, r`분모는 $\sqrt{${poly([1, a, b])}}+\sqrt{${poly([1, c, d])}}$ 이므로 $x$ 로 나누면 $\dfrac{${a - c}${sgnT(b - d)}/x}{\sqrt{1+\cdots}+\sqrt{1+\cdots}}\to\dfrac{${a - c}}{2}=${ftex(v)}$`], ftex(v));
      },
      () => {
        // (x^3 - a^3)/(x^2 - a^2) -> 3a/2 ... a != 0
        const a = nz(-3, 3);
        const v = F(3 * a, 2);
        const h = 1e-6;
        near(((a + h) ** 3 - a ** 3) / ((a + h) ** 2 - a * a), fv(v), 1e-3, 'S2L3c');
        const xa = a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{x^{3}-${ang(a ** 3)}}{x^{2}-${a * a}}$ 의 값을 구하시오.`,
          [r`$x^{3}-${ang(a ** 3)}=(${xa})(x^{2}${a > 0 ? '+' + a : '-' + (-a)}x+${a * a})$, $x^{2}-${a * a}=(${xa})(x${a > 0 ? '+' + a : '-' + (-a)})$`, r`약분하고 $x\to ${a}$ 를 대입하면 $\dfrac{${a * a}+${ang(a)}\cdot${ang(a)}+${a * a}}{${a}+${ang(a)}}=\dfrac{${3 * a * a}}{${2 * a}}=${ftex(v)}$`], ftex(v));
      },
      () => {
        const d = quadZero(); if (!d) return null;
        const k = nz(2, 3);
        // lim (f(x)/g(x)) * k : multiply by constant
        const v = fmul(d.ans, F(k));
        const h = 1e-6;
        near(k * ev(d.num, d.a + h) / ev(d.den, d.a + h), fv(v), 1e-3, 'S2L3d');
        return mk(r`$\displaystyle\lim_{x\to ${d.a}}\dfrac{${k}\left(${poly(d.num)}\right)}{${poly(d.den)}}$ 의 값을 구하시오.`,
          [r`분자·분모의 공통인수 $${fac('x', d.a)}$ 로 약분합니다.`, r`$\displaystyle\lim_{x\to ${d.a}}\dfrac{${k}(${poly([d.u, d.v])})}{${poly([d.s, d.t])}}=\dfrac{${k * (d.u * d.a + d.v)}}{${d.s * d.a + d.t}}=${ftex(v)}$`], ftex(v));
      }
    ]
  };
  G.limit[2] = S2;

  /* ═══════════════ 3. 극한의 활용 (미정계수 · 함수 결정) ═══════════════ */
  const S3 = {
    1: [
      () => {
        // lim (x^2 + p x + q)/(x - a) = L  → q = -a^2 - p a, L = 2a + p
        const a = R(-3, 3), p = R(-4, 4);
        const L = 2 * a + p, q = -a * a - p * a;
        const h = 1e-6;
        near((ev([1, p, q], a + h)) / h, L, 1e-3, 'S3L1a');
        const xa = a === 0 ? 'x' : a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`$\displaystyle\lim_{x\to ${a}}\dfrac{x^{2}+${ang(p)}x+q}{${xa}}=${L}$ 일 때, 상수 $q$ 의 값을 구하시오. (단, $p=${p}$)`,
          [r`$x\to ${a}$ 일 때 분모 $\to0$ 이고 극한값이 존재하므로 분자도 $\to0$ 이어야 합니다.`, r`분자에 $x=${a}$ 를 대입: $${a * a}${sgnT(p * a)}+q=0$`, r`$q=${q}$`], `${q}`);
      },
      () => {
        // lim (x^2+ax+b)/(x-c) = L → a, b
        const c = R(-3, 3), a = R(-4, 4);
        const b = -c * c - a * c, L = 2 * c + a;
        const xc = c === 0 ? 'x' : c > 0 ? `x-${c}` : `x+${-c}`;
        near(ev([1, a, b], c + 1e-6) / 1e-6, L, 1e-3, 'S3L1b');
        return mk(r`$\displaystyle\lim_{x\to ${c}}\dfrac{x^{2}+ax+b}{${xc}}=${L}$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          [r`분모 $\to0$ 이므로 분자도 $0$ 으로 가야 합니다: $${c * c}+${ang(c)}a+b=0$ 즉 $b=${-c * c}-${ang(c)}a$`, r`분자를 $(${xc})(x+m)$ 꼴로 쓰면 극한값은 $${c}+m=${L}$ 이므로 $m=${L - c}$`, r`$(${xc})(x${sgnT(L - c)})=${poly([1, L - c - c, -c * (L - c)])}$ 이므로 $a=${a},\ b=${b}$`], `a=${a},\\ b=${b}`);
      },
      () => {
        // lim_{x->inf} (a x^2 + b x + 1)/(x+?) -> finite : a = 0 , b = L
        const L = nz(-5, 5), d = R(-3, 3), c0 = R(-3, 3);
        const X = 1e7;
        near((0 * X * X + L * X + c0) / (X + d), L, 1e-4, 'S3L1c');
        return mk(r`$\displaystyle\lim_{x\to\infty}\dfrac{ax^{2}+bx${c0 === 0 ? '' : sgnT(c0)}}{x${d === 0 ? '' : sgnT(d)}}=${L}$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          [r`분모는 $1$ 차이므로, 분자의 $x^{2}$ 항이 남으면 극한이 발산합니다. 따라서 $a=0$`, r`$a=0$ 이면 $\displaystyle\lim_{x\to\infty}\dfrac{bx${c0 === 0 ? '' : sgnT(c0)}}{x${d === 0 ? '' : sgnT(d)}}=b$ 이므로 $b=${L}$`], `a=0,\\ b=${L}`);
      }
    ],
    2: [
      () => {
        // lim_{x->r} (a x + b)/(sqrt(x+m) - s) = L -> a x + b has root r
        const s = pick([2, 3]), rr = R(-3, 5);
        const m = s * s - rr;
        const a = nz(-3, 3);
        const b = -a * rr;
        const L = 2 * s * a;
        const h = 1e-6;
        near((a * (rr + h) + b) / (Math.sqrt(rr + h + m) - s), L, 1e-3, 'S3L2a');
        const xm = m === 0 ? 'x' : m > 0 ? `x+${m}` : `x-${-m}`;
        return mk(r`$\displaystyle\lim_{x\to ${rr}}\dfrac{ax+b}{\sqrt{${xm}}-${s}}=${L}$ 일 때, 상수 $a,\ b$ 의 값을 구하시오.`,
          [r`분모 $\to0$ 이므로 분자도 $0$ 으로 가야 합니다: $${rr}a+b=0$, 즉 $b=${-rr}a$`, r`분모를 유리화하면 $\dfrac{a(x-${ang(rr)})(\sqrt{${xm}}+${s})}{${xm}-${s * s}}=a(\sqrt{${xm}}+${s})\to ${2 * s}a$`, r`$${2 * s}a=${L}$ 이므로 $a=${a}$, $b=${b}$`], `a=${a},\\ b=${b}`);
      },
      () => {
        // f quadratic: lim_{x->inf} f/x^2 = alpha, f(a)=m, derivative s
        const al = pick([1, 2, 3]), a = R(-2, 2), s = R(-4, 4), m = R(-5, 5);
        const b = s - 2 * al * a, c = m - al * a * a - b * a;
        const f = x => al * x * x + b * x + c;
        const h = 1e-6;
        near((f(a + h) - f(a)) / h, s, 1e-3, 'S3L2b'); near(f(a), m, 1e-9, 'S3L2b2');
        const xa = a === 0 ? 'x' : a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`이차함수 $f(x)$ 가 $\displaystyle\lim_{x\to\infty}\dfrac{f(x)}{x^{2}}=${al}$, $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-${ang(m)}}{${xa}}=${s}$ 를 만족시킬 때, $f(0)$ 의 값을 구하시오.`,
          [r`$f(x)=${al}x^{2}+bx+c$ 로 놓습니다. ($x^{2}$ 의 계수가 $${al}$)`, r`$f(${a})=${m}$ 이어야 하고, 극한값 $${s}$ 는 $f'(${a})=${2 * al * a}+b$ 와 같으므로 $b=${b}$`, r`$f(${a})=${al * a * a}${sgnT(b * a)}+c=${m}$ 에서 $c=${c}$. 따라서 $f(0)=${c}$`], `${c}`);
      },
      () => {
        // lim_{x->a} f(x)/(x-a) = L with f(x)= (x-a)(alpha x + k): find f(t)
        const al = pick([1, 2, 3]), a = nz(-2, 2), L = R(-6, 6);
        const k = L - al * a;
        const f = x => (x - a) * (al * x + k);
        const t = pick([0, 1, 2, -1].filter(x => x !== a));
        const h = 1e-6;
        near(f(a + h) / h, L, 1e-3, 'S3L2c');
        const xa = a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`이차함수 $f(x)$ 의 $x^{2}$ 의 계수가 $${al}$ 이고 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)}{${xa}}=${L}$ 일 때, $f(${t})$ 의 값을 구하시오.`,
          [r`분모 $\to0$ 이고 극한값이 있으므로 $f(${a})=0$. 즉 $f(x)=(${xa})(${al}x+k)$ 꼴입니다.`, r`극한값: $\displaystyle\lim_{x\to ${a}}(${al}x+k)=${al * a}+k=${L}$ 이므로 $k=${k}$`, r`$f(${t})=(${t}${a > 0 ? '-' + a : '+' + (-a)})(${al}\cdot${ang(t)}${sgnT(k)})=${f(t)}$`], `${f(t)}`);
      }
    ],
    3: [
      () => {
        // f quadratic with alpha, f(a)=0 root a  and  lim_{x->b} f(x)/(x-b)=L  : roots a,b
        let a = nz(-3, 3), b = nz(-3, 3);
        if (a === b) b = a + 1 || 2;
        const al = pick([1, 2, 3, -1]);
        const f = x => al * (x - a) * (x - b);
        const L = al * (b - a);
        const h = 1e-6;
        near(f(b + h) / h, L, 1e-3, 'S3L3a');
        const xa = a > 0 ? `x-${a}` : `x+${-a}`, xb = b > 0 ? `x-${b}` : `x+${-b}`;
        const t = a + b;
        return mk(r`이차함수 $f(x)$ 가 $f(${a})=0$, $\displaystyle\lim_{x\to\infty}\dfrac{f(x)}{x^{2}}=${al}$, $\displaystyle\lim_{x\to ${b}}\dfrac{f(x)}{${xb}}=${L}$ 을 만족시킬 때, $f(${t})$ 의 값을 구하시오.`,
          [r`$f(${a})=0$ 이므로 $f(x)=${al === 1 ? '' : al === -1 ? '-' : al}(${xa})(x-k)$ 꼴입니다. ($x^{2}$ 의 계수 $${al}$)`, r`$x\to ${b}$ 에서 극한값이 있으므로 분자도 $0$ 이어야 하고 $f(${b})=0$. 따라서 $k=${b}$ 입니다.`, r`확인: $\displaystyle\lim_{x\to ${b}}${al}(${xa})=${al}\cdot(${b - a})=${L}$ ✔`, r`$f(${t})=${al}(${t - a})(${t - b})=${f(t)}$`], `${f(t)}`);
      },
      () => {
        // lim_{x->a} (f(x)-m)/(x-a)=s and lim_{x->inf} (f(x) - cubic)/..., f cubic with leading coeff
        const al = pick([1, 2]), a = R(-2, 2), m = R(-3, 3), s = R(-4, 4);
        // f(x) = al x^3 + p x^2 + q x + c with p fixed free: pick p, then q,c from m,s
        const p = R(-3, 3);
        const q = s - 3 * al * a * a - 2 * p * a;
        const c = m - (al * a ** 3 + p * a * a + q * a);
        const f = x => al * x ** 3 + p * x * x + q * x + c;
        const h = 1e-6;
        near((f(a + h) - f(a)) / h, s, 1e-3, 'S3L3b'); near(f(a), m, 1e-9, 'S3L3b2');
        const xa = a === 0 ? 'x' : a > 0 ? `x-${a}` : `x+${-a}`;
        return mk(r`삼차함수 $f(x)=${al === 1 ? '' : al}x^{3}${p === 0 ? '' : sgnT(p) + 'x^{2}'}+qx+c$ 가 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-${ang(m)}}{${xa}}=${s}$, $f(${a})=${m}$ 을 만족시킬 때, $f(0)$ 의 값을 구하시오.`,
          [r`$f(${a})=${m}$ 이고 $\displaystyle\lim_{x\to ${a}}\dfrac{f(x)-f(${a})}{x-${ang(a)}}=${s}$ 는 $f'(${a})=${s}$ 를 뜻합니다.`, r`$f'(x)=${3 * al}x^{2}${p === 0 ? '' : sgnT(2 * p) + 'x'}+q$ 이므로 $f'(${a})=${3 * al * a * a + 2 * p * a}+q=${s}$, $q=${q}$`, r`$f(${a})=${al * a ** 3 + p * a * a}${sgnT(q * a)}+c=${m}$ 에서 $c=${c}$. 따라서 $f(0)=${c}$`], `${c}`);
      },
      () => {
        // lim_{x->2} (a x + b)/(sqrt(x+7) ... ) variant with ratio: lim_{x->1}(sqrt(a x + b) - 2)/(x-1) = L
        const s = pick([2, 3]), rr = R(-2, 3), a = pick([1, 2, 3, 4]);
        // sqrt(a x + b) , a*rr + b = s^2 ; limit = a/(2s)
        const b = s * s - a * rr;
        const L = F(a, 2 * s);
        const h = 1e-6;
        near((Math.sqrt(a * (rr + h) + b) - s) / h, fv(L), 1e-3, 'S3L3c');
        const xr = rr === 0 ? 'x' : rr > 0 ? `x-${rr}` : `x+${-rr}`;
        return mk(r`$\displaystyle\lim_{x\to ${rr}}\dfrac{\sqrt{${a === 1 ? '' : a}x${sgnT(b)}}-${s}}{${xr}}$ 의 값을 구하시오.`,
          [r`분자를 유리화하면 $\dfrac{(${a === 1 ? '' : a}x${sgnT(b)})-${s * s}}{(${xr})(\sqrt{${a === 1 ? '' : a}x${sgnT(b)}}+${s})}=\dfrac{${a}(${xr})}{(${xr})(\sqrt{${a === 1 ? '' : a}x${sgnT(b)}}+${s})}$`, r`약분하고 $x\to ${rr}$ 를 대입하면 $\dfrac{${a}}{${s}+${s}}=${ftex(L)}$`], ftex(L));
      }
    ]
  };
  G.limit[3] = S3;
})();

/* 고2 대수 · 1. 지수와 로그 문제 생성기
   GEN.logexp[section][level] = [fn, ...]   (level 1=기초, 2=응용, 3=심화)
   0 거듭제곱근과 지수의 확장 / 1 지수법칙 / 2 로그의 뜻과 성질 / 3 상용로그 */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sol, isSq } = window.H;

  /* ───────── 공통 도구 ───────── */
  const par = n => n < 0 ? `(${n})` : `${n}`;
  const eqN = (a, b, w) => { if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w); };
  const rad = (n, x) => n === 2 ? `\\sqrt{${x}}` : `\\sqrt[${n}]{${x}}`;
  const fe = e => e.d === 1 ? `${e.n}` : `\\frac{${e.n}}{${e.d}}`;       // 지수용 분수
  const fnum = f => f.n / f.d;
  const ipow = (b, k) => Math.pow(b, k);
  const divisors = k => { const o = []; for (let i = 1; i <= k; i++) if (k % i === 0) o.push(i); return o; };
  const rootName = { 2: '제곱근', 3: '세제곱근', 4: '네제곱근', 5: '5제곱근', 6: '6제곱근' };
  const csub = (a, b, v) => { // a + b v (v 문자) 형태 문자열
    const parts = [];
    if (a !== 0) parts.push(`${a}`);
    if (b !== 0) parts.push((b === 1 ? '' : b === -1 ? '-' : `${b}`) + v);
    return parts.join('+').replace(/\+-/g, '-') || '0';
  };
  const lin = (a, b, v) => { // a + b v
    let s = '';
    if (a !== 0) s += `${a}`;
    if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (abs(b) === 1 ? '' : `${abs(b)}`) + v;
    return s || '0';
  };

  /* 상용로그 값(×10000 정수): 문제에 제시하는 근삿값 */
  const L2 = 3010, L3 = 4771, L7 = 8451;
  const LOGD = { 1: 0, 2: 3010, 3: 4771, 4: 6020, 5: 6990, 6: 7781, 7: 8451, 8: 9030, 9: 9542 };
  const LB = { 2: L2, 3: L3, 5: 6990, 7: L7 };
  const dec = n => { // ×10000 정수 → 소수 넷째 자리 문자열
    const neg = n < 0; const a = abs(n);
    const s = `${Math.floor(a / 10000)}.${String(a % 10000).padStart(4, '0')}`;
    return (neg ? '-' : '') + s;
  };
  const digitsExact = (b, n) => (BigInt(b) ** BigInt(n)).toString().length;
  const leadExact = (b, n) => Number((BigInt(b) ** BigInt(n)).toString()[0]);
  const leadApprox = (L, n) => {
    const f = (L * n) % 10000;
    let d = 1; for (let k = 2; k <= 9; k++) if (LOGD[k] <= f) d = k;
    return d;
  };
  const hint = bases => bases.map(b => `$\\log ${b}=${dec(LB[b])}$`).join(', ');

  /* ═════════════════════ 0. 거듭제곱근과 지수의 확장 ═════════════════════ */
  const A0 = {
    1: [
      () => {
        const n = pick([3, 5]); const b = n === 3 ? R(2, 6) : R(2, 3); const s = pick([1, -1]);
        const N = s * ipow(b, n);
        return { q: r`$${N}$ 의 ${rootName[n]} 중 실수인 것을 구하시오.`,
          a: sol([r`$n$ 이 홀수이므로 실수인 $n$제곱근은 하나뿐입니다.`, r`$${par(s * b)}^{${n}}=${N}$`], `${s * b}`) };
      },
      () => {
        const n = pick([2, 4, 6]); const b = n === 6 ? R(2, 3) : R(2, 4);
        const N = ipow(b, n);
        return { q: r`$${N}$ 의 ${rootName[n]} 중 실수인 것을 모두 구하시오.`,
          a: sol([r`$n$ 이 짝수이고 $${N}>0$ 이므로 실수인 $n$제곱근은 절댓값이 같은 두 수입니다.`, r`$(\pm ${b})^{${n}}=${N}$`], `${-b},\\ ${b}`) };
      },
      () => {
        const n = pick([3, 4, 5, 6]); const b = R(2, 5); const s = pick([1, -1]);
        const v = n % 2 ? s * b : b;
        return { q: r`$${rad(n, `(${s * b})^{${n}}`)}$ 의 값을 구하시오.`,
          a: sol([n % 2 ? r`$n$ 이 홀수이면 $\sqrt[n]{a^{n}}=a$ 입니다.` : r`$n$ 이 짝수이면 $\sqrt[n]{a^{n}}=|a|$ 입니다.`, r`$${rad(n, `(${s * b})^{${n}}`)}=${v}$`], `${v}`) };
      },
      () => {
        const c = R(2, 4), q = pick([2, 3, 4]), p = R(1, 3); const B = ipow(c, q);
        if (B > 300) return null;
        return { q: r`$${B}^{\frac{${p}}{${q}}}$ 의 값을 구하시오.`,
          a: sol([r`$${B}=${c}^{${q}}$ 이므로`, r`$${B}^{\frac{${p}}{${q}}}=(${c}^{${q}})^{\frac{${p}}{${q}}}=${c}^{${p}}=${ipow(c, p)}$`], `${ipow(c, p)}`) };
      }
    ],
    2: [
      () => {
        const n = pick([2, 3, 4]); const c = R(2, 6);
        const T = ipow(c, n); const ds = divisors(T).filter(d => d > 1 && d < T && d <= T / d);
        if (!ds.length) return null;
        const x = pick(ds), y = T / x;
        eqN(Math.pow(x, 1 / n) * Math.pow(y, 1 / n), c, 'h1');
        return { q: r`$${rad(n, x)}\times ${rad(n, y)}$ 의 값을 구하시오.`,
          a: sol([r`$\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}$ 이므로 $${rad(n, `${x}\\times ${y}`)}=${rad(n, T)}$`, r`$${T}=${c}^{${n}}$ 이므로 $${rad(n, `${c}^{${n}}`)}=${c}$`], `${c}`) };
      },
      () => {
        const m = pick([2, 3]), n = pick([2, 3]); const b = R(2, 5), k = R(1, 2);
        const t = m * n * k; const inner = n === 2 ? `\\sqrt{${b}^{${t}}}` : `\\sqrt[${n}]{${b}^{${t}}}`;
        return { q: r`$${rad(m, inner)}$ 의 값을 구하시오.`,
          a: sol([r`$\sqrt[m]{\sqrt[n]{a}}=\sqrt[mn]{a}$ 이므로 $${rad(m * n, `${b}^{${t}}`)}$`, r`$=${b}^{\frac{${t}}{${m * n}}}=${b}^{${k}}=${ipow(b, k)}$`], `${ipow(b, k)}`) };
      },
      () => {
        const c = R(2, 4), q = pick([2, 3, 4]), p = R(1, 3); const B = ipow(c, q);
        if (B > 300) return null;
        return { q: r`$${B}^{-\frac{${p}}{${q}}}$ 의 값을 구하시오.`,
          a: sol([r`$a^{-x}=\dfrac{1}{a^{x}}$ 이고 $${B}=${c}^{${q}}$ 이므로`, r`$${B}^{-\frac{${p}}{${q}}}=${c}^{-${p}}=\dfrac{1}{${ipow(c, p)}}$`], `\\dfrac{1}{${ipow(c, p)}}`) };
      },
      () => {
        const c = R(2, 4), q = pick([2, 3, 4]), p = R(1, 3), k = pick([2, 3]); const B = ipow(c, q);
        if (B > 300) return null;
        return { q: r`$${rad(q * k, `${B}^{${p * k}}`)}$ 의 값을 구하시오.`,
          a: sol([r`$${B}=${c}^{${q}}$ 이므로 $${rad(q * k, `(${c}^{${q}})^{${p * k}}`)}=${c}^{\frac{${q * p * k}}{${q * k}}}$`, r`$=${c}^{${p}}=${ipow(c, p)}$`], `${ipow(c, p)}`) };
      }
    ],
    3: [
      () => {
        for (let t = 0; t < 200; t++) {
          const m = pick([2, 3]), n = pick([2, 3]), s = R(1, 3), tt = R(1, 3);
          const e = F(s * n + tt, n * m);
          const c = pick([2, 3, 5]); const a = ipow(c, e.d);
          if (a > 1000 || ipow(c, e.n) > 100000 || e.d === 1 && false) continue;
          const v = ipow(c, e.n);
          const inner = n === 2 ? `\\sqrt{a^{${tt}}}` : `\\sqrt[${n}]{a^{${tt}}}`;
          eqN(Math.pow(Math.pow(a, s) * Math.pow(Math.pow(a, tt), 1 / n), 1 / m), v, 'i1');
          return { q: r`$a=${a}$ 일 때, $${rad(m, `a^{${s}}${inner}`)}$ 의 값을 구하시오.`,
            a: sol([r`지수로 바꾸면 $a^{${s}}\cdot a^{\frac{${tt}}{${n}}}=a^{\frac{${s * n + tt}}{${n}}}$ 이고, 이것의 $\dfrac{1}{${m}}$ 제곱이므로 $a^{${fe(e)}}$`, r`$a=${a}=${c}^{${e.d}}$ 이므로 $a^{${fe(e)}}=${c}^{${e.n}}=${v}$`], `${v}`) };
        }
        return null;
      },
      () => {
        const b = pick([2, 3, 5, 6]); const k = pick([12, 18, 24, 30, 36, 48, 60]);
        const cnt = divisors(k).filter(d => d >= 2).length;
        return { q: r`자연수 $n$ ($n\ge 2$) 에 대하여 $${rad('n', `${b}^{${k}}`)}$ 이 자연수가 되도록 하는 $n$ 의 개수를 구하시오.`,
          a: sol([r`$${rad('n', `${b}^{${k}}`)}=${b}^{\frac{${k}}{n}}$ 이므로 $n$ 이 ${k} 의 약수여야 자연수입니다.`, r`${k} 의 약수 중 2 이상인 것: ${divisors(k).filter(d => d >= 2).join(', ')}`, r`따라서 $${cnt}$ 개`], `${cnt}`) };
      },
      () => {
        const N = R(5, 12); const neg = pick([true, false]); const base = R(2, 9);
        // f(n): a 의 n제곱근 중 실수인 것의 개수 (a = ±base)
        let sum = 0; const list = [];
        for (let n = 2; n <= N; n++) { const f = neg ? (n % 2 ? 1 : 0) : (n % 2 ? 1 : 2); sum += f; list.push(f); }
        return { q: r`$2\le n\le ${N}$ 인 자연수 $n$ 에 대하여 $${neg ? `-${base}` : base}$ 의 $n$제곱근 중 실수인 것의 개수를 $f(n)$ 이라 할 때, $f(2)+f(3)+\cdots+f(${N})$ 의 값을 구하시오.`,
          a: sol([neg ? r`음수의 $n$제곱근 중 실수인 것은 $n$ 이 홀수일 때 1개, 짝수일 때 0개입니다.` : r`양수의 $n$제곱근 중 실수인 것은 $n$ 이 홀수일 때 1개, 짝수일 때 2개입니다.`, r`$f(2),\ f(3),\ \ldots,\ f(${N})$ 은 차례로 $${list.join(',\\ ')}$`, r`합은 $${sum}$`], `${sum}`) };
      },
      () => {
        const COMBOS = [[[2, 1], [3, 1], [6, 1]], [[2, 1], [4, 1], [4, 1]], [[3, 1], [3, 1], [3, 1]], [[3, 2], [3, 1]], [[4, 3], [4, 1]],
          [[6, 5], [6, 1]], [[2, 1], [2, 1]], [[2, 3], [6, 3]], [[3, 4], [3, 2]], [[4, 1], [4, 1], [4, 1], [4, 1]], [[2, 1], [3, 2], [6, 1], [3, 1]]];
        const cmb = shuffle(pick(COMBOS)); const b = R(2, 9);
        let e = F(0); cmb.forEach(([n, p]) => { e = fadd(e, F(p, n)); });
        if (e.d !== 1) return null;
        const v = ipow(b, e.n);
        const tex = cmb.map(([n, p]) => rad(n, p === 1 ? `${b}` : `${b}^{${p}}`)).join('\\times ');
        return { q: r`$${tex}$ 의 값을 구하시오.`,
          a: sol([r`지수로 바꾸면 $${cmb.map(([n, p]) => `${b}^{${fe(F(p, n))}}`).join('\\times ')}$`, r`지수끼리 더하면 $${cmb.map(([n, p]) => fe(F(p, n))).join('+')}=${e.n}$`, r`$${b}^{${e.n}}=${v}$`], `${v}`) };
      }
    ]
  };

  /* ═════════════════════ 1. 지수법칙 ═════════════════════ */
  const A1 = {
    1: [
      () => {
        for (let t = 0; t < 300; t++) {
          const b = pick([2, 3, 5, 7]); const dd = [1, 2, 3, 4];
          const mk = () => F(R(-6, 12), pick(dd));
          const e1 = mk(), e2 = mk(), e3 = mk();
          const tot = fsub(fadd(e1, e2), e3);
          if (tot.d !== 1 || tot.n < -2 || tot.n > 4) continue;
          if ([e1, e2, e3].some(e => e.n === 0)) continue;
          const v = F(1); const base = tot.n >= 0 ? F(ipow(b, tot.n)) : F(1, ipow(b, -tot.n));
          const T = x => `${b}^{${x.d === 1 ? x.n : (x.n < 0 ? '-' : '') + `\\frac{${abs(x.n)}}{${x.d}}`}}`;
          eqN(Math.pow(b, fnum(e1)) * Math.pow(b, fnum(e2)) / Math.pow(b, fnum(e3)), fnum(base), 'a1');
          return { q: r`$${T(e1)}\times ${T(e2)}\div ${T(e3)}$ 의 값을 구하시오.`,
            a: sol([r`밑이 같으므로 지수끼리 계산합니다: $${fe(e1)}+${par2(e2)}-${par2(e3)}=${tot.n}$`, r`$${b}^{${tot.n}}=${ftex(base)}$`], ftex(base)) };
        }
        return null;
      },
      () => {
        const PAIRS = [[2, 8, 4], [3, 12, 6], [2, 2, 2], [5, 5, 5], [2, 18, 6], [3, 3, 3], [8, 18, 12], [2, 32, 8], [3, 27, 9]];
        const [k1, k2, s] = pick(PAIRS); const b = pick([2, 3, 5]);
        if (ipow(b, s) > 100000) return null;
        eqN(Math.sqrt(k1) * Math.sqrt(k2), s, 'a2');
        const [x, y] = pick([[k1, k2], [k2, k1]]);
        return { q: r`$\left(${b}^{\sqrt{${x}}}\right)^{\sqrt{${y}}}$ 의 값을 구하시오.`,
          a: sol([r`$(a^{x})^{y}=a^{xy}$ 이므로 지수는 $\sqrt{${x}}\times\sqrt{${y}}=\sqrt{${x * y}}=${s}$`, r`$${b}^{${s}}=${ipow(b, s)}$`], `${ipow(b, s)}`) };
      },
      () => {
        for (let t = 0; t < 200; t++) {
          const b = pick([2, 3, 5]); const p = R(1, 4), q = R(2, 3), rr = R(-2, 5), s = R(0, 5);
          const tot = p * q + rr - s;
          if (tot < -3 || tot > 6 || rr === 0 || s === 0) continue;
          const val = tot >= 0 ? F(ipow(b, tot)) : F(1, ipow(b, -tot));
          eqN(Math.pow(Math.pow(b, p), q) * Math.pow(b, rr) / Math.pow(b, s), fnum(val), 'a3');
          return { q: r`$(${b}^{${p}})^{${q}}\times ${b}^{${rr}}\div ${b}^{${s}}$ 의 값을 구하시오.`,
            a: sol([r`$(${b}^{${p}})^{${q}}=${b}^{${p * q}}$`, r`지수를 계산하면 $${p * q}+(${rr})-${s}=${tot}$`, r`$${b}^{${tot}}=${ftex(val)}$`], ftex(val)) };
        }
        return null;
      },
      () => {
        const xs = [2, 3, 4, 5, 8, 9, 16, 25, 27, 36];
        for (let t = 0; t < 200; t++) {
          const x = pick(xs), y = pick(xs); if (x === y) continue;
          const p = pick([[2, 1], [3, 1], [1, 2], [3, 2]]);
          const prod = x * y;
          const val = Math.pow(prod, p[0] / p[1]);
          if (p[1] === 2 && !isSq(prod)) continue;
          if (!Number.isInteger(Math.round(val)) || abs(val - Math.round(val)) > 1e-9 || val > 100000 || val < 2) continue;
          const pt = p[1] === 1 ? `${p[0]}` : `\\frac{${p[0]}}{${p[1]}}`;
          eqN(Math.pow(x, p[0] / p[1]) * Math.pow(y, p[0] / p[1]), val, 'a4');
          return { q: r`$${x}^{${pt}}\times ${y}^{${pt}}$ 의 값을 구하시오.`,
            a: sol([r`지수가 같으므로 밑끼리 곱합니다: $a^{n}b^{n}=(ab)^{n}$`, r`$(${x}\times ${y})^{${pt}}=${prod}^{${pt}}=${Math.round(val)}$`], `${Math.round(val)}`) };
        }
        return null;
      }
    ],
    2: [
      () => {
        const b = pick([2, 3, 4, 5, 6, 7, 10]); const A = R(2, 9);
        const L = [
          () => ({ t: `${b}^{3x}`, v: F(ipow(A, 3)), w: r`$${b}^{3x}=(${b}^{x})^{3}=${A}^{3}$` }),
          () => ({ t: `${b}^{-2x}`, v: F(1, A * A), w: r`$${b}^{-2x}=\dfrac{1}{(${b}^{x})^{2}}=\dfrac{1}{${A}^{2}}$` }),
          () => ({ t: `${b}^{2x}+${b}^{-x}`, v: fadd(F(A * A), F(1, A)), w: r`$${b}^{2x}=${A}^{2}$, $${b}^{-x}=\dfrac{1}{${A}}$ 이므로 합은 $${A * A}+\dfrac{1}{${A}}$` }),
          () => ({ t: `\\dfrac{${b}^{2x}-1}{${b}^{x}}`, v: fsub(F(A), F(1, A)), w: r`분자를 나누면 $${b}^{x}-${b}^{-x}=${A}-\dfrac{1}{${A}}$` }),
        ];
        const o = pick(L)();
        return { q: r`$${b}^{x}=${A}$ 일 때, $${o.t}$ 의 값을 구하시오.`, a: sol([o.w], ftex(o.v)) };
      },
      () => {
        const a = pick([2, 3, 5]); const tt = pick([[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [1, 2], [1, 3], [2, 3], [3, 2]]);
        const t = F(tt[0], tt[1]); const N = fmul(t, t);
        const v1 = fadd(t, fdiv(F(1), t));
        const v2 = fdiv(fsub(N, F(1)), fadd(N, F(1)));
        const asked = pick([0, 1]);
        const ans = asked ? v2 : v1;
        eqN(fnum(asked ? v2 : v1), asked ? (fnum(N) - 1) / (fnum(N) + 1) : fnum(t) + 1 / fnum(t), 'b2');
        const qt = asked ? r`\dfrac{${a}^{x}-${a}^{-x}}{${a}^{x}+${a}^{-x}}` : r`${a}^{x}+${a}^{-x}`;
        return { q: r`$${a}^{2x}=${ftex(N)}$ 일 때, $${qt}$ 의 값을 구하시오.`,
          a: sol([r`$${a}^{x}>0$ 이고 $(${a}^{x})^{2}=${ftex(N)}$ 이므로 $${a}^{x}=${ftex(t)}$`, asked ? r`분모·분자에 $${a}^{x}$ 를 곱하면 $\dfrac{${a}^{2x}-1}{${a}^{2x}+1}=\dfrac{${ftex(N)}-1}{${ftex(N)}+1}$` : r`$${a}^{-x}=${ftex(fdiv(F(1), t))}$ 이므로 $${ftex(t)}+${ftex(fdiv(F(1), t))}$`], ftex(ans)) };
      },
      () => {
        const b = pick([2, 3, 4, 5]); const p = R(1, 3), q = R(1, 3), s = pick([-1, 1]);
        if (p === q) return null;
        // (b^{n+p} ± b^{n+q}) / b^{n}  → b^p ± b^q   (또는 분모에 b^{n-1})
        const d = R(-1, 1); const num = fadd(F(ipow(b, p) * (d >= 0 ? 1 : 1)), F(s * ipow(b, q)));
        const shift = d; // 분모 b^{n+shift}
        const val = (e => e >= 0 ? F(ipow(b, e)) : F(1, ipow(b, -e)));
        const tot = fadd(s === 1 ? val(p - shift) : val(p - shift), s === 1 ? val(q - shift) : fmul(F(-1), val(q - shift)));
        const den = shift === 0 ? `${b}^{n}` : shift > 0 ? `${b}^{n+${shift}}` : `${b}^{n-${-shift}}`;
        return { q: r`$\dfrac{${b}^{n+${p}}${s > 0 ? '+' : '-'}${b}^{n+${q}}}{${den}}$ 의 값을 구하시오.`,
          a: sol([r`분자·분모를 $${b}^{n}$ 으로 묶어 약분하면 $\dfrac{${b}^{${p}}${s > 0 ? '+' : '-'}${b}^{${q}}}{${b}^{${shift}}}$`, r`$=${b}^{${p - shift}}${s > 0 ? '+' : '-'}${b}^{${q - shift}}=${ftex(tot)}$`], ftex(tot)) };
      },
      () => {
        const ns = [2, 3, 4, 6, 12]; const picked = shuffle(ns).slice(0, 3); const bs = shuffle([2, 3, 5, 6, 7]).slice(0, 3);
        const items = picked.map((n, i) => ({ n, b: bs[i], key: Math.pow(bs[i], 12 / n), tex: rad(n, bs[i]) }));
        if (new Set(items.map(o => o.key)).size < 3) return null;
        const big = pick([true, false]);
        const sorted = items.slice().sort((x, y) => big ? y.key - x.key : x.key - y.key);
        return { q: r`세 수 $${items.map(o => o.tex).join(',\\ ')}$ 중 가장 ${big ? '큰' : '작은'} 수를 구하시오.`,
          a: sol([r`모두 $12$ 제곱하여 비교합니다: ${items.map(o => `$(${o.tex})^{12}=${o.b}^{${12 / o.n}}=${o.key}$`).join(', ')}`, `따라서 가장 ${big ? '큰' : '작은'} 수는 $${sorted[0].tex}$`], sorted[0].tex) };
      }
    ],
    3: [
      () => {
        const a = pick([2, 3, 5]); const s = R(3, 8); const v = R(0, 2);
        const L = [
          { t: `${a}^{3x}+${a}^{-3x}`, v: s * s * s - 3 * s, w: r`$(a^{x}+a^{-x})^{3}=a^{3x}+a^{-3x}+3(a^{x}+a^{-x})$ 이므로 $${s}^{3}-3\times ${s}$` },
          { t: `${a}^{2x}+${a}^{-2x}`, v: s * s - 2, w: r`$(a^{x}+a^{-x})^{2}=a^{2x}+2+a^{-2x}$ 이므로 $${s}^{2}-2$` },
          { t: `(${a}^{x}-${a}^{-x})^{2}`, v: s * s - 4, w: r`$(a^{x}-a^{-x})^{2}=(a^{x}+a^{-x})^{2}-4$ 이므로 $${s}^{2}-4$` },
        ];
        const o = pick(L);
        return { q: r`$${a}^{x}+${a}^{-x}=${s}$ 일 때, $${o.t}$ 의 값을 구하시오.`, a: sol([o.w], `${o.v}`) };
      },
      () => {
        const a = pick([2, 3, 5]); const t = R(2, 9); const ty = pick([0, 1]);
        const v = ty ? fadd(fadd(F(t), F(1)), F(1, t)) : fadd(fsub(F(t), F(1)), F(1, t));
        const qt = ty ? r`\dfrac{${a}^{3x}-${a}^{-3x}}{${a}^{x}-${a}^{-x}}` : r`\dfrac{${a}^{3x}+${a}^{-3x}}{${a}^{x}+${a}^{-x}}`;
        const st = ty ? r`$A^{3}-A^{-3}=(A-A^{-1})(A^{2}+1+A^{-2})$` : r`$A^{3}+A^{-3}=(A+A^{-1})(A^{2}-1+A^{-2})$`;
        return { q: r`$${a}^{2x}=${t}$ 일 때, $${qt}$ 의 값을 구하시오. (단, ${ty ? '$x\\ne 0$' : '$x$ 는 실수'})`,
          a: sol([r`$A=${a}^{x}$ 라 하면 ${st}`, r`약분하면 $A^{2}${ty ? '+1+' : '-1+'}A^{-2}=${t}${ty ? '+1' : '-1'}+\dfrac{1}{${t}}$`], ftex(v)) };
      },
      () => {
        const pr = pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7]]); const p = pick([2, 3, 4, 5, 6, 10, 12]); let q = pick([2, 3, 4, 6, 10, 12, 15]);
        if (p === q) return null;
        const z = F(p * q, p + q);
        return { q: r`$${pr[0]}^{x}=${pr[1]}^{y}=${pr[0] * pr[1]}^{z}$ 이고 $x=${p},\ y=${q}$ 일 때, $z$ 의 값을 구하시오. (단, $xyz\ne 0$)`,
          a: sol([r`세 식의 공통값을 $k$ 라 하면 $${pr[0]}=k^{\frac1x}$, $${pr[1]}=k^{\frac1y}$, $${pr[0] * pr[1]}=k^{\frac1z}$`, r`$${pr[0]}\times ${pr[1]}=${pr[0] * pr[1]}$ 이므로 $\dfrac1x+\dfrac1y=\dfrac1z$`, r`$\dfrac1z=\dfrac1{${p}}+\dfrac1{${q}}=\dfrac{${p + q}}{${p * q}}$ 이므로 $z=${ftex(z)}$`], `z=${ftex(z)}`) };
      },
      () => {
        const a = pick([2, 3, 5]); const b = pick([2, 3, 5]);
        if (a === b) return null;
        const A = R(2, 5), B = R(2, 4), p = R(1, 3), q = R(1, 2); const asked = pick([0, 1]);
        const v = asked ? F(ipow(A, p) * ipow(B, q)) : fdiv(F(ipow(A, p)), F(ipow(B, q)));
        const bt = (asked ? '' : '');
        return { q: r`$a^{x}=${A},\ b^{x}=${B}$ 일 때, $${asked ? `(a^{${p}}b^{${q}})^{x}` : `\\left(\\dfrac{a^{${p}}}{b^{${q}}}\\right)^{x}`}$ 의 값을 구하시오.`,
          a: sol([asked ? r`$(a^{${p}}b^{${q}})^{x}=(a^{x})^{${p}}(b^{x})^{${q}}$` : r`$\left(\dfrac{a^{${p}}}{b^{${q}}}\right)^{x}=\dfrac{(a^{x})^{${p}}}{(b^{x})^{${q}}}$`, asked ? r`$=${A}^{${p}}\times ${B}^{${q}}=${ipow(A, p) * ipow(B, q)}$` : r`$=\dfrac{${A}^{${p}}}{${B}^{${q}}}=${ftex(v)}$`], ftex(v)) };
      }
    ]
  };
  function par2(e) { return e.n < 0 ? `(${fe(e)})` : fe(e); }

  /* ═════════════════════ 2. 로그의 뜻과 성질 ═════════════════════ */
  const A2 = {
    1: [
      () => {
        const a = pick([2, 3, 5, 10, 4]); const k = R(-3, 4);
        const N = k >= 0 ? `${ipow(a, k)}` : `\\dfrac{1}{${ipow(a, -k)}}`;
        if (ipow(a, abs(k)) > 5000) return null;
        return { q: r`$\log_{${a}} ${N}$ 의 값을 구하시오.`,
          a: sol([r`$${a}^{${k}}=${N}$ 이므로 로그의 정의에 의해`, r`$\log_{${a}} ${N}=${k}$`], `${k}`) };
      },
      () => {
        const c = pick([2, 3]); const p = R(2, 3), q = R(1, 5); const B = ipow(c, p), N = ipow(c, q);
        if (B > 400 || N > 400 || N === B) return null;
        const v = F(q, p);
        return { q: r`$\log_{${B}} ${N}$ 의 값을 구하시오.`,
          a: sol([r`$${B}=${c}^{${p}},\ ${N}=${c}^{${q}}$ 이므로 $\log_{${c}^{${p}}}${c}^{${q}}=\dfrac{${q}}{${p}}\log_{${c}} ${c}$`], ftex(v)) };
      },
      () => {
        const a = R(0, 4), b = R(a + 5, a + 9);
        const mode = pick([0, 1]);
        let cnt = 0; const lst = [];
        for (let x = a - 3; x <= b + 3; x++) {
          const ok = mode === 0 ? (x - a > 0 && x - a !== 1 && b - x > 0) : ((x - a) * (b - x) > 0);
          if (ok) { cnt++; lst.push(x); }
        }
        return mode === 0
          ? { q: r`$\log_{(x-${a})}(${b}-x)$ 가 정의되도록 하는 정수 $x$ 의 개수를 구하시오.`,
              a: sol([r`밑 조건: $x-${a}>0$, $x-${a}\ne 1$ 이므로 $x>${a},\ x\ne ${a + 1}$`, r`진수 조건: $${b}-x>0$ 이므로 $x<${b}$`, r`정수 $x$: $${lst.join(',\\ ')}$ → $${cnt}$ 개`], `${cnt}`) }
          : { q: r`$\log_{2}(x-${a})(${b}-x)$ 가 정의되도록 하는 정수 $x$ 의 개수를 구하시오.`,
              a: sol([r`진수 조건: $(x-${a})(${b}-x)>0$ 이므로 $${a}<x<${b}$`, r`정수 $x$: $${lst.join(',\\ ')}$ → $${cnt}$ 개`], `${cnt}`) };
      },
      () => {
        const a = pick([2, 3, 5, 6, 10]); const k = R(1, 4);
        if (ipow(a, k) > 1500) return null;
        const T = ipow(a, k); const ds = divisors(T).filter(d => d > 1 && d < T);
        if (!ds.length) return null;
        const x = pick(ds); const y = T / x; const mode = pick([0, 1]);
        if (mode === 0) { eqN(Math.log(x) / Math.log(a) + Math.log(y) / Math.log(a), k, 'd4'); return { q: r`$\log_{${a}} ${x}+\log_{${a}} ${y}$ 의 값을 구하시오.`, a: sol([r`$\log_a x+\log_a y=\log_a xy$ 이므로 $\log_{${a}} ${x * y}$`, r`$${x * y}=${a}^{${k}}$ 이므로 $${k}$`], `${k}`) }; }
        const yy = R(2, 7); const xx = yy * T;
        eqN(Math.log(xx) / Math.log(a) - Math.log(yy) / Math.log(a), k, 'd4b');
        return { q: r`$\log_{${a}} ${xx}-\log_{${a}} ${yy}$ 의 값을 구하시오.`, a: sol([r`$\log_a x-\log_a y=\log_a\dfrac{x}{y}$ 이므로 $\log_{${a}} ${xx / yy}$`, r`$${T}=${a}^{${k}}$ 이므로 $${k}$`], `${k}`) };
      }
    ],
    2: [
      () => {
        const c = pick([2, 3, 5]); const p = pick([1, 2, 3]); const b = R(2, 7);
        const mode = pick([0, 1]);
        if (mode === 0) {
          const base = ipow(c, p); if (base > 130) return null;
          const v = ipow(b, p); eqN(Math.pow(base, Math.log(b) / Math.log(c)), v, 'e1');
          return { q: r`$${base}^{\log_{${c}} ${b}}$ 의 값을 구하시오.`, a: sol([r`$${base}=${c}^{${p}}$ 이므로 $${base}^{\log_{${c}} ${b}}=(${c}^{\log_{${c}} ${b}})^{${p}}$`, r`$a^{\log_a b}=b$ 이므로 $${b}^{${p}}=${v}$`], `${v}`) };
        }
        const base = ipow(c, p); const d = R(2, 6); const arg = ipow(d, p);
        if (p === 1 || base > 130 || arg > 300) return null;
        eqN(Math.pow(c, Math.log(arg) / Math.log(base)), d, 'e1b');
        return { q: r`$${c}^{\log_{${base}} ${arg}}$ 의 값을 구하시오.`, a: sol([r`$\log_{${base}} ${arg}=\log_{${c}^{${p}}}${d}^{${p}}=\dfrac{${p}}{${p}}\log_{${c}} ${d}=\log_{${c}} ${d}$`, r`$${c}^{\log_{${c}} ${d}}=${d}$`], `${d}`) };
      },
      () => {
        const c = pick([2, 3, 5]); const len = pick([2, 3]); const k = R(1, 4);
        if (ipow(c, k) > 700) return null;
        const mid = shuffle([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== c && x !== ipow(c, k))).slice(0, len - 1);
        const nodes = [c, ...mid, ipow(c, k)];
        let prod = 1; const tex = [];
        for (let i = 0; i < nodes.length - 1; i++) { tex.push(`\\log_{${nodes[i]}} ${nodes[i + 1]}`); prod *= Math.log(nodes[i + 1]) / Math.log(nodes[i]); }
        eqN(prod, k, 'e2');
        return { q: r`$${tex.join('\\times ')}$ 의 값을 구하시오.`,
          a: sol([r`밑 변환 공식 $\log_a b=\dfrac{\log b}{\log a}$ 를 쓰면 가운데 항이 모두 약분됩니다.`, r`$\dfrac{\log ${nodes[nodes.length - 1]}}{\log ${c}}=\log_{${c}} ${nodes[nodes.length - 1]}=${k}$`], `${k}`) };
      },
      () => {
        const i = R(0, 3), j = R(0, 2), k = R(0, 2);
        if (j + k === 0) return null;
        const N = ipow(2, i) * ipow(3, j) * ipow(5, k); if (N > 1200) return null;
        const a = R(2, 2) && Math.log2(3), b = Math.log2(5);
        eqN(Math.log2(N), i + j * a + k * b, 'e3');
        const res = lin(i, j, 'a').replace(/^0\+?/, '');
        const expr = (() => { let s = ''; if (i) s += `${i}`; if (j) s += (s ? '+' : '') + (j === 1 ? '' : j) + 'a'; if (k) s += (s ? '+' : '') + (k === 1 ? '' : k) + 'b'; return s; })();
        return { q: r`$\log_{2} 3=a,\ \log_{2} 5=b$ 일 때, $\log_{2} ${N}$ 을 $a,\ b$ 로 나타내시오.`,
          a: sol([r`$${N}=${[i ? `2^{${i}}` : '', j ? `3^{${j}}` : '', k ? `5^{${k}}` : ''].filter(Boolean).join('\\times ')}$ 이므로`, r`$\log_{2} ${N}=${[i ? `${i}\\log_{2}2` : '', j ? `${j}\\log_{2}3` : '', k ? `${k}\\log_{2}5` : ''].filter(Boolean).join('+')}$`, r`$\log_2 2=1$ 이므로 $${expr}$`], expr) };
      },
      () => {
        const x = R(2, 6), kk = pick([2, 3, 4]); const N = ipow(x, kk);
        if (N > 2000) return null;
        const mode = pick([0, 1]);
        if (mode === 0) return { q: r`$\log_{x} ${N}=${kk}$ 을 만족시키는 양수 $x\ (x\ne 1)$ 의 값을 구하시오.`, a: sol([r`로그의 정의에 의해 $x^{${kk}}=${N}$`, r`$x>0$ 이므로 $x=${x}$`], `${x}`) };
        const b = pick([2, 3, 5]); const k2 = R(-2, 3);
        const vv = k2 >= 0 ? `${ipow(b, k2)}` : `\\dfrac{1}{${ipow(b, -k2)}}`;
        return { q: r`$\log_{${b}} x=${k2}$ 을 만족시키는 $x$ 의 값을 구하시오.`, a: sol([r`로그의 정의에 의해 $x=${b}^{${k2}}$`], vv) };
      }
    ],
    3: [
      () => {
        const pick23 = () => { for (;;) { const i = R(0, 4), j = R(0, 3); const v = ipow(2, i) * ipow(3, j); if (v >= 2 && v <= 200) return { i, j, v }; } };
        for (let t = 0; t < 200; t++) {
          const p = pick23(), q = pick23(); if (p.v === q.v) continue;
          // log_p q = (q.i + q.j a)/(p.i + p.j a)  (a = log_2 3)
          if (p.i === 0 && p.j === 0) continue;
          const g = [p.i, p.j, q.i, q.j].reduce((x, y) => gcd(x, y), 0);
          if (g > 1) continue; if ((p.j === 0 && q.j === 0) || (p.i === 0 && q.i === 0)) continue;
          const a = Math.log2(3);
          eqN(Math.log(q.v) / Math.log(p.v), (q.i + q.j * a) / (p.i + p.j * a), 'f1');
          const nume = lin(q.i, q.j, 'a'), den = lin(p.i, p.j, 'a');
          return { q: r`$\log_{2} 3=a$ 일 때, $\log_{${p.v}} ${q.v}$ 을 $a$ 로 나타내시오.`,
            a: sol([r`밑을 $2$ 로 바꾸면 $\log_{${p.v}} ${q.v}=\dfrac{\log_{2} ${q.v}}{\log_{2} ${p.v}}$`, r`$\log_2 ${q.v}=${nume}$, $\log_2 ${p.v}=${den}$ 이므로`], `\\dfrac{${nume}}{${den}}`) };
        }
        return null;
      },
      () => {
        const opts = [F(2), F(3), F(4), F(1, 2), F(1, 3), F(3, 2), F(2, 3)];
        const p = pick(opts), q = pick(opts); const m = pick([1, 2, 3, 4]), n = pick([1, 2, 3, 4, 5, 6]);
        const v = fdiv(fmul(F(n), fmul(p, q)), F(m));
        return { q: r`$\log_{a} b=${ftex(p)},\ \log_{b} c=${ftex(q)}$ 일 때, $\log_{a^{${m}}} c^{${n}}$ 의 값을 구하시오. (단, $a,\,b,\,c$ 는 1 이 아닌 양수)`,
          a: sol([r`$\log_a c=\log_a b\times\log_b c=${ftex(p)}\times ${ftex(q)}=${ftex(fmul(p, q))}$`, r`$\log_{a^{${m}}}c^{${n}}=\dfrac{${n}}{${m}}\log_a c$`, r`$=\dfrac{${n}}{${m}}\times ${ftex(fmul(p, q))}=${ftex(v)}$`], ftex(v)) };
      },
      () => {
        const base = pick([2, 3]); const k = R(1, 6); const P = ipow(base, k);
        let s; for (let t = 0; t < 50; t++) { s = R(3, 40); if (s * s >= 4 * P && s * s > 4 * P + 1) break; }
        if (!(s * s > 4 * P)) return null;
        const m = pick([1, 1, 2, 3]);
        const ex = m === 1 ? `\\log_{${base}} \\alpha+\\log_{${base}} \\beta` : `\\log_{${base}} \\alpha^{${m}}+\\log_{${base}} \\beta^{${m}}`;
        return { q: r`이차방정식 $x^{2}-${s}x+${P}=0$ 의 두 근을 $\alpha,\ \beta$ 라 할 때, $${ex}$ 의 값을 구하시오.`,
          a: sol([r`근과 계수의 관계에서 $\alpha\beta=${P}$ (두 근은 모두 양수)`, m === 1 ? r`$\log_{${base}} \alpha+\log_{${base}} \beta=\log_{${base}} \alpha\beta=\log_{${base}} ${P}$` : r`$\log_{${base}} \alpha^{${m}}+\log_{${base}} \beta^{${m}}=${m}\log_{${base}} \alpha\beta=${m}\log_{${base}} ${P}$`, r`$${P}=${base}^{${k}}$ 이므로 $${m * k}$`], `${m * k}`) };
      },
      () => {
        const a = pick([2, 3]), b = pick([2, 3, 5]); const k = pick([1, 2]);
        const x = ipow(b, ipow(a, k)); if (x > 100000) return null;
        eqN(Math.log(Math.log(x) / Math.log(b)) / Math.log(a), k, 'f4');
        return { q: r`$\log_{${a}}(\log_{${b}} x)=${k}$ 을 만족시키는 $x$ 의 값을 구하시오.`,
          a: sol([r`$\log_{${b}} x=${a}^{${k}}=${ipow(a, k)}$`, r`$x=${b}^{${ipow(a, k)}}=${x}$`], `${x}`) };
      }
    ]
  };

  /* ═════════════════════ 3. 상용로그 ═════════════════════ */
  const strN = (m, k) => k >= 0 ? `${m}${'0'.repeat(k)}` : `0.${'0'.repeat(-k - 1)}${m}`;
  const A3 = {
    1: [
      () => {
        const m = R(2, 9); const k = R(-3, 4);
        const v = k * 10000 + LOGD[m];
        const hints = [2, 3, 7].filter(b => m === b || (m === 4 && b === 2) || (m === 6 && (b === 2 || b === 3)) || (m === 8 && b === 2) || (m === 9 && b === 3) || (m === 5 && b === 2));
        const h = hints.length ? hint(hints) : hint([2]);
        return { q: r`${h} 일 때, $\log ${strN(m, k)}$ 의 값을 구하시오.`,
          a: sol([r`$${strN(m, k)}=${m}\times 10^{${k}}$ 이므로 $\log ${strN(m, k)}=\log ${m}+(${k})$`, m === 1 ? '' : `$\\log ${m}=${dec(LOGD[m])}$`, r`$${dec(LOGD[m])}${k >= 0 ? '+' : '-'}${abs(k)}=${dec(v)}$`].filter(Boolean), dec(v)) };
      },
      () => {
        const k = R(1, 6), f = R(1000, 9999);
        const neg = pick([true, false]);
        if (!neg) return { q: r`$\log x=${k}.${f}$ 일 때, $x$ 는 몇 자리 정수인지 구하시오.`, a: sol([r`$\log x=${k}.${f}$ 의 지표가 $${k}$ 이므로 $10^{${k}}\le x<10^{${k + 1}}$`, r`정수 부분이 $${k}+1$ 자리`], `${k + 1}\\text{ 자리}`) };
        const val = k + f / 10000; const pos = Math.ceil(val);
        return { q: r`$\log x=-${k}.${f}$ 일 때, $x$ 를 소수로 나타내면 소수점 아래 몇째 자리에서 처음으로 0 이 아닌 숫자가 나타나는지 구하시오.`,
          a: sol([r`$\log x=-${k}.${f}=-${k + 1}+${dec(10000 - f)}$ 이므로 지표는 $-${k + 1}$`, r`$10^{-${k + 1}}\le x<10^{-${k}}$ 이므로 소수점 아래 $${pos}$ 째 자리에서 처음 0 이 아닌 숫자가 나옵니다.`], `${pos}\\text{째 자리}`) };
      },
      () => {
        const b = pick([2, 3, 7]); const n = R(10, 60);
        const d = Math.floor(n * LB[b] / 10000) + 1;
        if (d !== digitsExact(b, n)) return null;
        return { q: r`${hint([b])} 일 때, $${b}^{${n}}$ 은 몇 자리 정수인지 구하시오.`,
          a: sol([r`$\log ${b}^{${n}}=${n}\log ${b}=${n}\times ${dec(LB[b])}=${dec(n * LB[b])}$`, r`지표가 $${Math.floor(n * LB[b] / 10000)}$ 이므로 $${d}$ 자리 정수`], `${d}\\text{ 자리}`) };
      }
    ],
    2: [
      () => {
        const b = pick([2, 3, 7]); const n = R(40, 120);
        const d = Math.floor(n * LB[b] / 10000) + 1;
        if (d !== digitsExact(b, n)) return null;
        return { q: r`${hint([b])} 일 때, $${b}^{${n}}$ 은 몇 자리 정수인지 구하시오.`,
          a: sol([r`$\log ${b}^{${n}}=${n}\times ${dec(LB[b])}=${dec(n * LB[b])}$`, r`지표가 $${Math.floor(n * LB[b] / 10000)}$ 이므로 $${d}$ 자리 정수`], `${d}\\text{ 자리}`) };
      },
      () => {
        const b = pick([2, 3]); const n = R(8, 40);
        const val = n * LB[b]; const pos = Math.ceil(val / 10000);
        // 정답 검산: (1/b)^n = 10^{-val/10000}
        if (Math.ceil(n * Math.log10(b)) !== pos) return null;
        return { q: r`${hint([b])} 일 때, $\left(\dfrac{1}{${b}}\right)^{${n}}$ 을 소수로 나타내면 소수점 아래 몇째 자리에서 처음으로 0 이 아닌 숫자가 나타나는지 구하시오.`,
          a: sol([r`$\log\left(\dfrac{1}{${b}}\right)^{${n}}=-${n}\log ${b}=-${dec(val)}$`, r`$=-${Math.ceil(val / 10000)}+${dec(Math.ceil(val / 10000) * 10000 - val)}$ 이므로 지표는 $-${pos}$`, r`따라서 소수점 아래 $${pos}$ 째 자리`], `${pos}\\text{째 자리}`) };
      },
      () => {
        const a = R(2, 30), bb = R(2, 25); const bs = pick([[2, 3], [2, 7], [3, 7]]);
        const v = a * LB[bs[0]] + bb * LB[bs[1]];
        const d = Math.floor(v / 10000) + 1; const exact = (BigInt(bs[0]) ** BigInt(a) * BigInt(bs[1]) ** BigInt(bb)).toString().length;
        if (d !== exact) return null;
        return { q: r`${hint(bs)} 일 때, $${bs[0]}^{${a}}\times ${bs[1]}^{${bb}}$ 은 몇 자리 정수인지 구하시오.`,
          a: sol([r`$\log(${bs[0]}^{${a}}\times ${bs[1]}^{${bb}})=${a}\log ${bs[0]}+${bb}\log ${bs[1]}=${dec(a * LB[bs[0]])}+${dec(bb * LB[bs[1]])}=${dec(v)}$`, r`지표가 $${Math.floor(v / 10000)}$ 이므로 $${d}$ 자리 정수`], `${d}\\text{ 자리}`) };
      },
      () => {
        const k = R(1, 3), f = R(1000, 9999); const x10 = k * 10000 + f;
        const kind = pick([0, 1, 2, 3]);
        const L = [
          { t: `\\log x^{2}`, v: 2 * x10, w: r`$\log x^{2}=2\log x$` },
          { t: `\\log x^{3}`, v: 3 * x10, w: r`$\log x^{3}=3\log x$` },
          { t: `\\log\\dfrac{x}{100}`, v: x10 - 20000, w: r`$\log\dfrac{x}{100}=\log x-\log 100=\log x-2$` },
          { t: `\\log 1000x`, v: x10 + 30000, w: r`$\log 1000x=\log 1000+\log x=3+\log x$` },
        ][kind];
        return { q: r`$\log x=${k}.${f}$ 일 때, $${L.t}$ 의 값을 구하시오.`, a: sol([L.w, r`$=${dec(L.v)}$`], dec(L.v)) };
      }
    ],
    3: [
      () => {
        const b = pick([2, 3, 7]); const n = R(10, 80);
        const ld = leadApprox(LB[b], n); if (ld !== leadExact(b, n)) return null;
        const fr = (LB[b] * n) % 10000; if (!(fr > 0)) return null;
        return { q: r`$\log 2=0.3010,\ \log 3=0.4771,\ \log 7=0.8451$ 일 때, $${b}^{${n}}$ 의 최고 자리의 숫자를 구하시오.`,
          a: sol([r`$\log ${b}^{${n}}=${dec(n * LB[b])}$ 이므로 소수 부분은 $0.${String(fr).padStart(4, '0')}$`, r`$\log ${ld}\le 0.${String(fr).padStart(4, '0')}<\log ${ld + 1}$ (${ld === 9 ? '$\\log 9=0.9542$' : `$\\log ${ld}=${dec(LOGD[ld])},\\ \\log ${ld + 1}=${dec(LOGD[ld + 1])}$`}) 이므로 최고 자리의 숫자는 $${ld}$`], `${ld}`) };
      },
      () => {
        const b = pick([2, 3, 7]); const m = R(8, 30);
        const ns = []; for (let n = 1; n <= 400; n++) if (Math.floor(n * LB[b] / 10000) + 1 === m) ns.push(n);
        const exactNs = []; for (let n = Math.max(1, ns[0] - 2); n <= ns[ns.length - 1] + 2; n++) if (digitsExact(b, n) === m) exactNs.push(n);
        if (!ns.length || ns.length !== exactNs.length || ns.some((x, i) => x !== exactNs[i]) || ns.length > 5) return null;
        return { q: r`${hint([b])} 일 때, $${b}^{n}$ 이 $${m}$ 자리 정수가 되도록 하는 자연수 $n$ 을 모두 구하시오.`,
          a: sol([r`$${m - 1}\le n\log ${b}<${m}$ 이므로 $\dfrac{${m - 1}}{${dec(LB[b])}}\le n<\dfrac{${m}}{${dec(LB[b])}}$`, r`$${(((m - 1) * 10000) / LB[b]).toFixed(2)}\le n<${((m * 10000) / LB[b]).toFixed(2)}$ 를 만족시키는 자연수 $n$`], ns.join(',\\ ')) };
      },
      () => {
        const a = R(10, 40), bb = R(15, 50);
        const mn = Math.min(a, bb); const L5 = 6990; const L2x = 3010;
        const v = a * L2x + bb * L5; const d = Math.floor(v / 10000) + 1;
        const ex = (2n ** BigInt(a) * 5n ** BigInt(bb)).toString().length;
        if (d !== ex) return null;
        return { q: r`$\log 2=0.3010$ 일 때, $2^{${a}}\times 5^{${bb}}$ 은 몇 자리 정수인지 구하시오. (단, $\log 5=1-\log 2$ 를 이용하시오.)`,
          a: sol([r`$\log 5=1-0.3010=0.6990$ 이므로 $\log(2^{${a}}\times 5^{${bb}})=${a}\times 0.3010+${bb}\times 0.6990=${dec(v)}$`, r`지표가 $${Math.floor(v / 10000)}$ 이므로 $${d}$ 자리 정수`], `${d}\\text{ 자리}`) };
      },
      () => {
        const b = pick([2, 3, 7]); const n = R(10, 70);
        const ld = leadApprox(LB[b], n); if (ld !== leadExact(b, n)) return null;
        const d = Math.floor(n * LB[b] / 10000) + 1; if (d !== digitsExact(b, n)) return null;
        if ((LB[b] * n) % 10000 === 0) return null;
        return { q: r`$\log 2=0.3010,\ \log 3=0.4771,\ \log 7=0.8451$ 일 때, $${b}^{${n}}$ 의 최고 자리의 숫자와 자릿수의 합을 구하시오.`,
          a: sol([r`$\log ${b}^{${n}}=${dec(n * LB[b])}$ 이므로 지표 $${Math.floor(n * LB[b] / 10000)}$ → $${d}$ 자리`, r`소수 부분 $0.${String((LB[b] * n) % 10000).padStart(4, '0')}$ 에서 최고 자리의 숫자는 $${ld}$`, r`합은 $${ld}+${d}=${ld + d}$`], `${ld + d}`) };
      }
    ]
  };

  window.GEN = window.GEN || {};
  window.GEN.logexp = [A0, A1, A2, A3];
})();

/* 고2 대수 · 등차수열과 등비수열 문제 생성기 (GEN.seq) */
(function () {
  const { r, R, pick, nz, abs, sol, lin, poly, sg } = window.H;
  const eq = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const comma = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const T = (a, d) => lin(d, a - d, 'n');           // 등차수열의 일반항 문자열 dn+(a-d)
  const pw = (b, e) => { let v = 1; for (let i = 0; i < e; i++) v *= b; return v; };
  const par = n => n < 0 ? `(${n})` : `${n}`;

  /* ═══════════ 0. 수열과 일반항 ═══════════ */
  const S0 = {
    1: [
      () => {
        const p = nz(-6, 6), q = R(-9, 9), k = R(5, 20), v = p * k + q;
        return { q: r`수열 $\{a_n\}$ 의 일반항이 $a_n=${lin(p, q, 'n')}$ 일 때, $a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$n=${k}$ 을 대입합니다: $a_{${k}}=${par(p)}\times${k}${sg(q)}$`, r`$=${v}$`], v) };
      },
      () => {
        const c = nz(-5, 5), d = R(-6, 6), k = R(3, 9), v = k * k + c * k + d;
        return { q: r`수열 $\{a_n\}$ 의 일반항이 $a_n=${poly([1, c, d], 'n')}$ 일 때, $a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$a_{${k}}=${k}^{2}${c < 0 ? '-' : '+'}${abs(c)}\times${k}${sg(d)}$`, r`$=${v}$`], v) };
      },
      () => {
        const a = R(-8, 10), d = nz(-6, 6), k = R(8, 15);
        const t = [0, 1, 2, 3].map(i => a + i * d), v = a + (k - 1) * d;
        return { q: r`수열 $${t[0]},\ ${t[1]},\ ${t[2]},\ ${t[3]},\ \cdots$ 의 규칙을 찾아 제 ${k} 항을 구하시오.`,
          a: sol([r`항이 일정하게 $${d}$ 씩 변하므로 $a_n=${T(a, d)}$`, r`$a_{${k}}=${v}$`], v) };
      }
    ],
    2: [
      () => {
        const p = nz(-4, 5), q = R(-8, 8), k = R(3, 12);
        const a = p * (2 * k - 1) + q;
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=${poly([p, q, 0], 'n')}$ 일 때, $a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}$ 이므로 $a_{${k}}=S_{${k}}-S_{${k - 1}}$`, r`$S_{${k}}=${p * k * k + q * k},\ S_{${k - 1}}=${p * (k - 1) * (k - 1) + q * (k - 1)}$`, r`$a_{${k}}=${a}$`], a) };
      },
      () => {
        let m = R(1, 8), k = R(m + 3, m + 10);
        const s = m + k, t = m * k, cnt = k - m - 1;
        return { q: r`수열 $\{a_n\}$ 의 일반항이 $a_n=${poly([1, -s, t], 'n')}$ 일 때, 음수인 항은 모두 몇 개인지 구하시오.`,
          a: sol([r`$a_n=(n-${m})(n-${k})$ 이므로 $a_n\lt0$ 은 $${m}\lt n\lt ${k}$`, r`자연수 $n$ 은 $${m + 1},\ \cdots,\ ${k - 1}$ 이므로 $${cnt}$ 개`], cnt) };
      },
      () => {
        const p = nz(-3, 4), q = R(-6, 6), k = R(3, 10);
        const S = n => p * n * n + q * n;
        const v = S(k + 1) - S(k - 1);
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=${poly([p, q, 0], 'n')}$ 일 때, $a_{${k}}+a_{${k + 1}}$ 의 값을 구하시오.`,
          a: sol([r`$a_{${k}}+a_{${k + 1}}=(S_{${k}}-S_{${k - 1}})+(S_{${k + 1}}-S_{${k}})=S_{${k + 1}}-S_{${k - 1}}$`, r`$=${S(k + 1)}-(${S(k - 1)})=${v}$`], v) };
      }
    ],
    3: [
      () => {
        const p = R(-6, 6), q = nz(-6, 6), k = R(3, 9);
        const a1 = 1 + p + q, ak = 2 * k - 1 + p, v = a1 + ak;
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=${poly([1, p, q], 'n')}$ 일 때, $a_{1}+a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$a_1=S_1=${a1}$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=${lin(2, p - 1, 'n')}$ 이므로 $a_{${k}}=${ak}$`, r`$a_1+a_{${k}}=${v}$`], v) };
      },
      () => {
        const b = pick([2, 3, 4]), c = R(-5, 5), k = R(3, 6);
        const a1 = b + c, ak = (b - 1) * pw(b, k - 1), v = a1 + ak;
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=${b}^{n}${c === 0 ? '' : sg(c)}$ 일 때, $a_{1}+a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$a_1=S_1=${b}${sg(c)}=${a1}$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=${b}^{n}-${b}^{n-1}=${b - 1}\times${b}^{n-1}$`, r`$a_{${k}}=${b - 1}\times${b}^{${k - 1}}=${ak}$, 따라서 합은 $${v}$`], v) };
      },
      () => {
        const p = R(3, 13);
        let mn = Infinity;
        for (let n = 1; n <= 2 * p + 2; n++) mn = Math.min(mn, n * n - p * n);
        const ev = p % 2 === 0;
        eq(mn, ev ? -(p * p) / 4 : -(p * p - 1) / 4, 'min');
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=n^{2}-${p}n$ 일 때, $S_n$ 의 최솟값을 구하시오.`,
          a: sol([r`$S_n=n^{2}-${p}n=\left(n-\dfrac{${p}}{2}\right)^{2}-\dfrac{${p * p}}{4}$`, ev ? r`$n$ 은 자연수이고 $n=${p / 2}$ 일 때 최소` : r`$n$ 은 자연수이므로 $\dfrac{${p}}{2}$ 에 가장 가까운 $n=${(p - 1) / 2},\ ${(p + 1) / 2}$ 일 때 최소`, r`최솟값은 $${mn}$`], mn) };
      }
    ]
  };

  /* ═══════════ 1. 등차수열 ═══════════ */
  const S1 = {
    1: [
      () => {
        const a = R(-9, 12), d = nz(-7, 7), k = R(6, 20), v = a + (k - 1) * d;
        return { q: r`첫째항이 $${a}$, 공차가 $${d}$ 인 등차수열 $\{a_n\}$ 의 제 ${k} 항을 구하시오.`,
          a: sol([r`일반항 $a_n=${a}+(n-1)\times${par(d)}=${T(a, d)}$`, r`$a_{${k}}=${v}$`], v) };
      },
      () => {
        const a = R(-5, 10), d = nz(-6, 6), m = R(5, 15), v = a + (m - 1) * d;
        return { q: r`첫째항이 $${a}$, 공차가 $${d}$ 인 등차수열에서 $${v}$ 는 제 몇 항인지 구하시오.`,
          a: sol([r`$a_n=${T(a, d)}=${v}$ 에서 $${poly([d, 0], 'n')}=${v - a + d}$`, r`$n=${m}$ 이므로 제 $${m}$ 항`], m) };
      },
      () => {
        const a = R(1, 10), d = R(1, 5), n = R(5, 12), S = n * (2 * a + (n - 1) * d) / 2;
        eq(S, Array.from({ length: n }, (_, i) => a + i * d).reduce((x, y) => x + y, 0), 'S');
        return { q: r`첫째항이 $${a}$, 공차가 $${d}$ 인 등차수열의 첫째항부터 제 ${n} 항까지의 합을 구하시오.`,
          a: sol([r`$S_n=\dfrac{n\{2a+(n-1)d\}}{2}$ 에 대입: $S_{${n}}=\dfrac{${n}\{2\times${a}+${n - 1}\times${d}\}}{2}$`, r`$=${S}$`], S) };
      }
    ],
    2: [
      () => {
        const a = R(-6, 10), d = nz(-5, 5);
        let p = R(2, 6), q = R(p + 2, p + 7), k = R(1, 16);
        if (k === p || k === q) k += 7;
        const u = a + (p - 1) * d, v = a + (q - 1) * d, w = a + (k - 1) * d;
        return { q: r`등차수열 $\{a_n\}$ 에서 $a_{${p}}=${u},\ a_{${q}}=${v}$ 일 때, $a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`공차 $d=\dfrac{${v}-(${u})}{${q}-${p}}=${d}$`, r`$a_{${k}}=a_{${p}}+(${k}-${p})d=${u}+(${k - p})\times${par(d)}=${w}$`], w) };
      },
      () => {
        const A = R(-10, 12), d = nz(-6, 6), C = A + 2 * d, x = A + d;
        return { q: r`세 수 $${A},\ x,\ ${C}$ 가 이 순서대로 등차수열을 이룰 때, $x$ 의 값을 구하시오.`,
          a: sol([r`등차중항: $2x=${A}+(${C})$`, r`$x=${x}$`], x) };
      },
      () => {
        const a = R(-8, 12), d = nz(-5, 5), n = R(5, 14), a4 = a + 3 * d;
        const S = n * (2 * a + (n - 1) * d) / 2;
        return { q: r`공차가 $${d}$ 인 등차수열 $\{a_n\}$ 에서 $a_4=${a4}$ 일 때, 첫째항부터 제 ${n} 항까지의 합을 구하시오.`,
          a: sol([r`$a_4=a+3d$ 이므로 첫째항 $a=${a4}-3\times${par(d)}=${a}$`, r`$S_{${n}}=\dfrac{${n}\{2\times${par(a)}+${n - 1}\times${par(d)}\}}{2}=${S}$`], S) };
      }
    ],
    3: [
      () => {
        const a = R(15, 40), d = -R(2, 6);
        let best = -Infinity, bn = 0, s = 0;
        for (let n = 1; n <= 80; n++) { s += a + (n - 1) * d; if (s > best) { best = s; bn = n; } }
        const nn = Math.floor((a - d) / (-d));      // a_n >= 0 인 마지막 n
        const Sx = nn * (2 * a + (nn - 1) * d) / 2;
        eq(Sx, best, 'maxS');
        return { q: r`첫째항이 $${a}$, 공차가 $${d}$ 인 등차수열의 첫째항부터 제 $n$ 항까지의 합 $S_n$ 의 최댓값을 구하시오.`,
          a: sol([r`$a_n=${T(a, d)}\ge0$ 인 마지막 항: $n\le${(a - d) / (-d) === nn ? nn : r`\dfrac{${a - d}}{${-d}}`}$, 즉 $n=${nn}$ 까지`, r`$S_{${nn}}=\dfrac{${nn}\{2\times${a}+${nn - 1}\times${par(d)}\}}{2}=${Sx}$`], best) };
      },
      () => {
        const a = R(2, 12) * 2, m = R(3, 9);
        let p = R(3, 8), q = p + R(1, 6);
        let den = p + q - 1;
        if ((2 * a) % den !== 0) { const mult = den; const aa = mult * R(1, 4); return null; }
        const d = -(2 * a) / den;
        eq(p * (2 * a + (p - 1) * d), q * (2 * a + (q - 1) * d), 'Spq');
        return { q: r`첫째항이 $${a}$ 인 등차수열 $\{a_n\}$ 에서 첫째항부터 제 $n$ 항까지의 합 $S_n$ 에 대하여 $S_{${p}}=S_{${q}}$ 일 때, 공차 $d$ 를 구하시오.`,
          a: sol([r`$S_{${p}}=S_{${q}}$ 이므로 $2a+(${p}+${q}-1)d=0$ (두 합의 차 $a_{${p + 1}}+\cdots+a_{${q}}=0$ 에서)`, r`$d=-\dfrac{2\times${a}}{${den}}=${d}$`], d) };
      },
      () => {
        const p = R(2, 5), q = R(p + 2, p + 6), N = p + q - 1;
        const a = R(-5, 8), d = nz(-4, 4);
        const sPQ = (a + (p - 1) * d) + (a + (q - 1) * d);
        if ((N * sPQ) % 2 !== 0) return null;
        const Sv = N * sPQ / 2;
        eq(Sv, N * (2 * a + (N - 1) * d) / 2, 'SN');
        return { q: r`등차수열 $\{a_n\}$ 에서 $a_{${p}}+a_{${q}}=${sPQ}$ 일 때, 첫째항부터 제 ${N} 항까지의 합 $S_{${N}}$ 을 구하시오.`,
          a: sol([r`$${p}+${q}=${p + q}$ 이므로 $a_1+a_{${N}}=a_{${p}}+a_{${q}}=${sPQ}$`, r`$S_{${N}}=\dfrac{${N}\times(a_1+a_{${N}})}{2}=\dfrac{${N}\times${par(sPQ)}}{2}=${Sv}$`], Sv) };
      }
    ]
  };

  /* ═══════════ 2. 등비수열 ═══════════ */
  const S2 = {
    1: [
      () => {
        const a = nz(-4, 5), rr = pick([-3, -2, 2, 3, 4]), k = R(3, 7), v = a * pw(rr, k - 1);
        return { q: r`첫째항이 $${a}$, 공비가 $${rr}$ 인 등비수열 $\{a_n\}$ 의 제 ${k} 항을 구하시오.`,
          a: sol([r`$a_n=${a}\times${par(rr)}^{n-1}$`, r`$a_{${k}}=${a}\times${par(rr)}^{${k - 1}}=${v}$`], v) };
      },
      () => {
        const a = pick([1, 2, 3, 5]), rr = pick([2, 3, 4, 5]), m = R(3, 7), v = a * pw(rr, m - 1);
        return { q: r`첫째항이 $${a}$, 공비가 $${rr}$ 인 등비수열에서 $${v}$ 는 제 몇 항인지 구하시오.`,
          a: sol([r`$a_n=${a}\times${rr}^{n-1}=${v}$ 에서 $${rr}^{n-1}=${v / a}=${rr}^{${m - 1}}$`, r`$n-1=${m - 1}$ 이므로 제 $${m}$ 항`], m) };
      },
      () => {
        const a = R(1, 5), rr = pick([2, 3, 4]), n = rr === 2 ? R(4, 8) : R(3, 6);
        const S = a * (pw(rr, n) - 1) / (rr - 1);
        eq(S, Array.from({ length: n }, (_, i) => a * pw(rr, i)).reduce((x, y) => x + y, 0), 'S');
        return { q: r`첫째항이 $${a}$, 공비가 $${rr}$ 인 등비수열의 첫째항부터 제 ${n} 항까지의 합을 구하시오.`,
          a: sol([r`$S_n=\dfrac{a(r^{n}-1)}{r-1}$ 에서 $S_{${n}}=\dfrac{${a}(${rr}^{${n}}-1)}{${rr}-1}$`, r`$=\dfrac{${a}\times${pw(rr, n) - 1}}{${rr - 1}}=${S}$`], S) };
      }
    ],
    2: [
      () => {
        const a = R(1, 4), rr = pick([2, 3]);
        let p = R(1, 3), q = R(p + 2, p + 4), k = R(1, 8);
        if (k === p || k === q) k += 5;
        const u = a * pw(rr, p - 1), v = a * pw(rr, q - 1), w = a * pw(rr, k - 1);
        return { q: r`공비가 양수인 등비수열 $\{a_n\}$ 에서 $a_{${p}}=${u},\ a_{${q}}=${v}$ 일 때, $a_{${k}}$ 의 값을 구하시오.`,
          a: sol([r`$r^{${q - p}}=\dfrac{a_{${q}}}{a_{${p}}}=\dfrac{${v}}{${u}}=${v / u}$ 이고 $r\gt0$ 이므로 $r=${rr}$`, r`$a_{${k}}=${u}\times${rr}^{${k - p}}$ 에서 $a_{${k}}=${w}$`], w) };
      },
      () => {
        const m = R(1, 4), t = R(1, 3), u = R(t + 1, t + 4);
        const A = m * t * t, C = m * u * u, x = m * t * u;
        eq(x * x, A * C, 'mid');
        return { q: r`세 수 $${A},\ x,\ ${C}$ 가 이 순서대로 등비수열을 이루고 $x\gt0$ 일 때, $x$ 의 값을 구하시오.`,
          a: sol([r`등비중항: $x^{2}=${A}\times${C}=${A * C}$`, r`$x\gt0$ 이므로 $x=${x}$`], x) };
      },
      () => {
        const a = R(1, 4), rr = pick([2, 3]), n = R(4, 7), a2 = a * rr;
        const S = a * (pw(rr, n) - 1) / (rr - 1);
        return { q: r`공비가 $${rr}$ 인 등비수열 $\{a_n\}$ 에서 $a_2=${a2}$ 일 때, 첫째항부터 제 ${n} 항까지의 합을 구하시오.`,
          a: sol([r`첫째항 $a=\dfrac{${a2}}{${rr}}=${a}$`, r`$S_{${n}}=\dfrac{${a}(${rr}^{${n}}-1)}{${rr}-1}=${S}$`], S) };
      }
    ],
    3: [
      () => {
        const a = R(1, 3), rr = pick([2, 3, -2]), s = a * (1 + rr), t = a * rr * rr * (1 + rr);
        const ans = a * pw(rr, 4) * (1 + rr);
        eq(ans, s * (t / s) * (t / s), 'x');
        return { q: r`등비수열 $\{a_n\}$ 에서 $a_1+a_2=${s},\ a_3+a_4=${t}$ 일 때, $a_5+a_6$ 의 값을 구하시오.`,
          a: sol([r`$a_3+a_4=r^{2}(a_1+a_2)$ 이므로 $r^{2}=\dfrac{${t}}{${s}}=${t / s}$`, r`$a_5+a_6=r^{2}(a_3+a_4)=${t / s}\times${par(t)}=${ans}$`], ans) };
      },
      () => {
        const a = R(1, 3), rr = pick([2, 3, -2, -3]), n = R(3, 6);
        const u = a * rr, v = a * pw(rr, 4);
        const S = a * (pw(rr, n) - 1) / (rr - 1);
        eq(S, Array.from({ length: n }, (_, i) => a * pw(rr, i)).reduce((x, y) => x + y, 0), 'S');
        return { q: r`등비수열 $\{a_n\}$ 에서 $a_2=${u},\ a_5=${v}$ 일 때, 첫째항부터 제 ${n} 항까지의 합을 구하시오.`,
          a: sol([r`$r^{3}=\dfrac{a_5}{a_2}=\dfrac{${v}}{${par(u)}}=${v / u}$ 이므로 $r=${rr}$, 첫째항 $a=\dfrac{${u}}{${par(rr)}}=${a}$`, r`$S_{${n}}=\dfrac{${a}(${par(rr)}^{${n}}-1)}{${par(rr)}-1}=${S}$`], S) };
      },
      () => {
        const a = R(1, 4), rr = pick([2, 3, 4, 5]), s = a * (1 + rr + rr * rr);
        return { q: r`첫째항이 $${a}$ 인 등비수열의 첫째항부터 제 3 항까지의 합이 $${s}$ 일 때, 양수인 공비 $r$ 를 구하시오.`,
          a: sol([r`$${a}(1+r+r^{2})=${s}$ 에서 $r^{2}+r+1=${s / a}$`, r`$r^{2}+r-${s / a - 1}=0$, $(r-${rr})(r+${rr + 1})=0$`, r`$r\gt0$ 이므로 $r=${rr}$`], rr) };
      }
    ]
  };

  /* ═══════════ 3. 수열의 활용 ═══════════ */
  const compound = (a, rate, n) => { const num = a * pw(100 + rate, n), den = pw(100, n); return num % den === 0 ? num / den : null; };
  const S3 = {
    1: [
      () => {
        const a = R(2, 8), d = R(1, 4), n = R(6, 12), S = n * (2 * a + (n - 1) * d) / 2;
        return { q: r`벽돌을 맨 윗줄에 ${a}개 놓고, 한 줄 내려갈 때마다 ${d}개씩 더 놓아 ${n}줄을 쌓았습니다. 쌓은 벽돌은 모두 몇 개입니까?`,
          a: sol([r`첫째항 ${a}, 공차 ${d} 인 등차수열의 ${n} 항까지의 합`, r`$S_{${n}}=\dfrac{${n}\{2\times${a}+${n - 1}\times${d}\}}{2}=${S}$`], `${S}`) };
      },
      () => {
        const a = R(100, 500) / 100 * 100 / 100, b = R(1, 9) * 100, d = R(1, 5) * 100, n = R(7, 20), S = n * (2 * b + (n - 1) * d) / 2;
        return { q: r`첫째 날 ${comma(b)}원을 저금하고, 다음 날부터 매일 전날보다 ${comma(d)}원씩 더 저금합니다. ${n}일 동안 저금한 금액은 모두 얼마입니까?`,
          a: sol([r`첫째항 ${b}, 공차 ${d} 인 등차수열의 ${n} 항까지의 합`, r`$S_{${n}}=\dfrac{${n}\{2\times${b}+${n - 1}\times${d}\}}{2}=${S}$`], `${comma(S)}원`, true) };
      },
      () => {
        const t = pick([1, 2, 3, 4, 5]), n = R(4, 10), v = t * pw(2, n);
        return { q: r`두께가 ${t}mm 인 종이를 반으로 접을 때마다 두께가 2배가 됩니다. ${n}번 접으면 두께는 몇 mm 입니까?`,
          a: sol([r`첫째항 ${t}, 공비 2 인 등비수열이므로 ${n}번 접은 두께는 $${t}\times2^{${n}}$`, r`$=${v}$`], `${comma(v)}mm`, true) };
      }
    ],
    2: [
      () => {
        for (let t = 0; t < 50; t++) {
          const rate = pick([5, 10, 20]), n = R(2, 4), a = R(1, 9) * 10000;
          const v = compound(a, rate, n);
          if (v === null) continue;
          return { q: r`원금 ${comma(a)}원을 연이율 ${rate}% 복리로 ${n}년 동안 예금할 때, ${n}년 후의 원리합계는 얼마입니까?`,
            a: sol([r`원리합계 $=${a}\times(1+0.${rate < 10 ? '0' + rate : rate})^{${n}}=${a}\times${(100 + rate) / 100}^{${n}}$`, r`$=${v}$`], `${comma(v)}원`, true) };
        }
        return null;
      },
      () => {
        const a = R(2, 8), d = R(2, 5), n = R(5, 14), S = n * (2 * a + (n - 1) * d) / 2;
        return { q: r`극장의 첫째 줄에 ${a}석이 있고 한 줄 뒤로 갈 때마다 ${d}석씩 늘어납니다. 전체 좌석이 ${S}석일 때, 줄은 모두 몇 줄입니까?`,
          a: sol([r`$\dfrac{n\{2\times${a}+(n-1)\times${d}\}}{2}=${S}$ 에서 $${d}n^{2}${sg(2 * a - d)}n-${2 * S}=0$`, r`$n=${n}$ (음수 해는 버립니다)`], `${n}줄`, true) };
      },
      () => {
        const a = R(1, 5) * 100, b = pick([2, 3]), n = R(3, 6);
        const V = a * pw(b, n - 1) + R(1, 50);
        let m = 0, cur = a; while (cur < V) { cur *= b; m++; }
        eq(a * pw(b, m) >= V && (m === 0 || a * pw(b, m - 1) < V), true, 'min');
        return { q: r`세균 ${a}마리가 1시간마다 ${b}배로 늘어납니다. 세균이 처음으로 ${comma(V)}마리 이상이 되는 것은 몇 시간 후입니까?`,
          a: sol([r`$${a}\times${b}^{n}\ge${V}$ 를 만족하는 가장 작은 자연수 $n$ 을 찾습니다.`, r`$${a}\times${b}^{${m - 1}}=${a * pw(b, m - 1)}\lt${V}\le${a}\times${b}^{${m}}=${a * pw(b, m)}$`], `${m}시간 후`, true) };
      }
    ],
    3: [
      () => {
        for (let t = 0; t < 50; t++) {
          const n = R(2, 3), a = R(1, 9) * 10000;
          let tot = 0, ok = true;
          for (let j = 1; j <= n; j++) { const v = compound(a, 10, j); if (v === null) { ok = false; break; } tot += v; }
          if (!ok) continue;
          return { q: r`매년 초에 ${comma(a)}원씩 연이율 10% 복리로 ${n}년 동안 적립할 때, ${n}년 말의 원리합계는 얼마입니까?`,
            a: sol([r`각 적립금이 $${n}$ 년, $${n - 1}$ 년, $\cdots$, 1 년 동안 불어나므로 $${a}(1.1^{${n}}+\cdots+1.1)$`, r`$=${Array.from({ length: n }, (_, i) => comma(compound(a, 10, n - i))).join('+')}=${comma(tot)}$`], `${comma(tot)}원`, true) };
        }
        return null;
      },
      () => {
        const a = R(1, 8), d = R(2, 6), n0 = R(5, 12), v = n0 * (2 * a + (n0 - 1) * d) / 2 - R(0, 2);
        let m = 1, s = a; while (s <= v) { m++; s += a + (m - 1) * d; }
        eq(m * (2 * a + (m - 1) * d) / 2 > v, true, 'm');
        return { q: r`첫째항이 $${a}$, 공차가 $${d}$ 인 등차수열의 첫째항부터 제 $n$ 항까지의 합 $S_n$ 이 $${v}$ 보다 커지는 가장 작은 자연수 $n$ 을 구하시오.`,
          a: sol([r`$S_n=\dfrac{n\{${2 * a}+(n-1)\times${d}\}}{2}$`, r`$S_{${m - 1}}=${(m - 1) * (2 * a + (m - 2) * d) / 2}\le${v}\lt S_{${m}}=${m * (2 * a + (m - 1) * d) / 2}$`], m) };
      },
      () => {
        const a = R(1, 4), rr = pick([2, 3]), V = R(50, 400);
        let m = 0, s = 0; do { s += a * pw(rr, m); m++; } while (s <= V);
        const prev = s - a * pw(rr, m - 1);
        return { q: r`첫째항이 $${a}$, 공비가 $${rr}$ 인 등비수열의 첫째항부터 제 $n$ 항까지의 합이 $${V}$ 를 넘는 가장 작은 자연수 $n$ 을 구하시오.`,
          a: sol([r`$S_n=\dfrac{${a}(${rr}^{n}-1)}{${rr - 1}}$`, r`$S_{${m - 1}}=${prev}\le${V}\lt S_{${m}}=${s}$`], m) };
      }
    ]
  };

  window.GEN = window.GEN || {};
  window.GEN.seq = [S0, S1, S2, S3];
})();

/* 고2 대수 · 수열의 합과 수학적 귀납법 문제 생성기 (GEN.sumseq)
   0 시그마와 합의 성질 / 1 여러 가지 수열의 합 / 2 수열의 귀납적 정의 / 3 수학적 귀납법
   GEN.sumseq[section][level] = [fn, ...]   (level 1=기초, 2=응용, 3=심화) */
(function () {
  const { r, R, pick, nz, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sol, expr } = window.H;

  /* ───────── 공통 도구 ───────── */
  const eqN = (a, b, w) => { if (a !== b) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w); };
  const sumTo = (f, a, b) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
  const sumF = (f, a, b) => { let s = F(0); for (let k = a; k <= b; k++) s = fadd(s, f(k)); return s; };
  const lin = (a, b) => expr([[a, 'k'], [b, '']]);              // ak+b
  const linP = (a, b) => (b === 0 ? lin(a, 0) : `(${lin(a, b)})`);
  const cof = c => c === 1 ? '' : c === -1 ? '-' : `${c}`;
  const sgnT = c => c < 0 ? `-${-c}` : `+${c}`;
  const S1 = n => n * (n + 1) / 2;
  const S2 = n => n * (n + 1) * (2 * n + 1) / 6;
  const S3 = n => S1(n) * S1(n);
  const powSum = (p, n) => p === 1 ? S1(n) : p === 2 ? S2(n) : S3(n);
  const sig = (n, body, from) => `\\sum_{k=${from === undefined ? 1 : from}}^{${n}} ${body}`;
  const seqExpand = (f, n) => {                                  // 앞 몇 항 보여 주기
    const t = []; for (let k = 1; k <= 3; k++) t.push(f(k));
    return t.join(' + ') + ' + \\cdots + ' + f(n);
  };
  const frac = (n, d) => ftex(F(n, d));

  const G = {};

  /* ═════════ 0. 시그마(Σ)와 합의 성질 ═════════ */
  G[0] = {
    1: [
      () => { // Σ(ak+b)
        const n = R(5, 12), a = nz(-4, 6), b = R(-6, 8);
        const v = a * S1(n) + b * n;
        eqN(v, sumTo(k => a * k + b, 1, n), 'lin');
        return { q: r`$${sig(n, linP(a, b))}$ 의 값을 구하시오.`,
          a: sol([r`$\sum k=\dfrac{n(n+1)}{2}$, $\sum c=cn$ 이므로`, r`$${a}\times\dfrac{${n}\times${n + 1}}{2}${sgnT(b)}\times${n}=${a * S1(n)}${sgnT(b * n)}=${v}$`], v) };
      },
      () => { // Σ k^2, Σ k^3
        const p = pick([2, 3]), n = R(4, 10);
        const v = powSum(p, n);
        eqN(v, sumTo(k => Math.pow(k, p), 1, n), 'pow');
        const form = p === 2 ? r`\dfrac{n(n+1)(2n+1)}{6}` : r`\left\{\dfrac{n(n+1)}{2}\right\}^{2}`;
        const calc = p === 2 ? r`\dfrac{${n}\times${n + 1}\times${2 * n + 1}}{6}` : r`\left(\dfrac{${n}\times${n + 1}}{2}\right)^{2}`;
        return { q: r`$${sig(n, 'k^{' + p + '}')}$ 의 값을 구하시오.`,
          a: sol([r`$\sum_{k=1}^{n}k^{${p}}=${form}$ 에 $n=${n}$ 을 대입합니다.`, r`$${calc}=${v}$`], v) };
      },
      () => { // 합의 성질 (주어진 합으로)
        const n = pick([8, 10, 12, 15]), A = R(10, 60), B = R(5, 50), p = nz(-3, 4), q = nz(-3, 4), c = R(-5, 6);
        const v = p * A + q * B + c * n;
        return { q: r`$\sum_{k=1}^{${n}}a_k=${A},\ \sum_{k=1}^{${n}}b_k=${B}$ 일 때, $\sum_{k=1}^{${n}}(${cof(p)}a_k${q < 0 ? '-' + (q === -1 ? '' : -q) : '+' + (q === 1 ? '' : q)}b_k${c === 0 ? '' : sgnT(c)})$ 의 값을 구하시오.`,
          a: sol([r`합의 성질로 $${p}\sum a_k${sgnT(q)}\sum b_k${c === 0 ? '' : sgnT(c) + '\\times ' + n}$`, r`$=${p}\times${A}${sgnT(q)}\times${B}${c === 0 ? '' : sgnT(c * n)}=${v}$`], v) };
      }
    ],
    2: [
      () => { // Σ(k^2 + ak + b)
        const n = R(5, 10), a = nz(-4, 5), b = R(-5, 7);
        const v = S2(n) + a * S1(n) + b * n;
        eqN(v, sumTo(k => k * k + a * k + b, 1, n), 'q1');
        return { q: r`$${sig(n, '(k^{2}' + sgnT(a) + 'k' + (b === 0 ? '' : sgnT(b)) + ')')}$ 의 값을 구하시오.`,
          a: sol([r`$\sum k^{2}=${S2(n)},\ \sum k=${S1(n)},\ \sum 1=${n}$`, r`$${S2(n)}${sgnT(a * S1(n))}${b === 0 ? '' : sgnT(b * n)}=${v}$`], v) };
      },
      () => { // 시작이 1이 아닌 합
        const m = R(3, 7), n = m + R(5, 10), p = pick([1, 2]);
        const v = powSum(p, n) - powSum(p, m - 1);
        eqN(v, sumTo(k => Math.pow(k, p), m, n), 'from');
        return { q: r`$\sum_{k=${m}}^{${n}}k${p === 2 ? '^{2}' : ''}$ 의 값을 구하시오.`,
          a: sol([r`$\sum_{k=${m}}^{${n}}=\sum_{k=1}^{${n}}-\sum_{k=1}^{${m - 1}}$ 로 나눕니다.`, r`$${powSum(p, n)}-${powSum(p, m - 1)}=${v}$`], v) };
      },
      () => { // Σ(k+a)(k+b)
        const n = R(4, 9), a = R(1, 4), b = R(-3, 5);
        const v = sumTo(k => (k + a) * (k + b), 1, n);
        const lin1 = a + b, c0 = a * b;
        eqN(v, S2(n) + lin1 * S1(n) + c0 * n, 'prod');
        return { q: r`$\sum_{k=1}^{${n}}(k+${a})(k${sgnT(b)})$ 의 값을 구하시오.`,
          a: sol([r`전개하면 $(k+${a})(k${sgnT(b)})=k^{2}${sgnT(lin1)}k${c0 === 0 ? '' : sgnT(c0)}$`, r`$${S2(n)}${sgnT(lin1 * S1(n))}${c0 === 0 ? '' : sgnT(c0 * n)}=${v}$`], v) };
      },
      () => { // 합의 성질 : Σ(a_k - c)^2
        const n = pick([8, 10, 12]), A = R(10, 40), B = R(60, 200), c = R(1, 4);
        const v = B - 2 * c * A + c * c * n;
        return { q: r`$\sum_{k=1}^{${n}}a_k=${A},\ \sum_{k=1}^{${n}}a_k^{2}=${B}$ 일 때, $\sum_{k=1}^{${n}}(a_k-${c})^{2}$ 의 값을 구하시오.`,
          a: sol([r`$(a_k-${c})^{2}=a_k^{2}-${2 * c}a_k+${c * c}$ 이므로`, r`$${B}-${2 * c}\times${A}+${c * c}\times${n}=${v}$`], v) };
      }
    ],
    3: [
      () => { // S_n 으로 a_k 구하기
        const p = R(1, 3), q = R(-4, 5), n = R(5, 9);
        // S_n = p n^2 + q n  → a_n = p(2n-1)+q (n≥2)
        const Sn = m => p * m * m + q * m;
        const v = Sn(n) - Sn(n - 1);
        eqN(v, p * (2 * n - 1) + q, 'an');
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합이 $S_n=${expr([[p, 'n^{2}'], [q, 'n']])}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}$ 이므로`, r`$a_{${n}}=S_{${n}}-S_{${n - 1}}=${Sn(n)}-${Sn(n - 1)}=${v}$`], v) };
      },
      () => { // Σ(2k+1)=N 에서 n 찾기
        const n = R(6, 18), a = pick([2, 4]), b = pick([1, 3, 5]);
        const N = a * S1(n) + b * n;        // n( a(n+1)/2 + b )
        return { q: r`$\sum_{k=1}^{n}(${a}k+${b})=${N}$ 을 만족시키는 자연수 $n$ 의 값을 구하시오.`,
          a: sol([r`$\sum_{k=1}^{n}(${a}k+${b})=${a / 2}n(n+1)+${b}n=${a / 2}n^{2}+${a / 2 + b}n$`, r`$${a / 2}n^{2}+${a / 2 + b}n-${N}=0$ 에서 $n=${n}$ ($n$ 은 자연수)`], n) };
      },
      () => { // 합의 성질 + 항 사이의 관계
        const n = pick([6, 8, 10]), d = R(2, 5), A = R(20, 60), c = R(1, 3);
        // b_k = a_k + d : Σ b_k^2 계산을 위해 Σ a_k, Σ a_k^2 가 주어짐
        const B = R(80, 200);
        const v = B + 2 * d * A + d * d * n;
        return { q: r`$\sum_{k=1}^{${n}}a_k=${A},\ \sum_{k=1}^{${n}}a_k^{2}=${B}$ 이고 $b_k=a_k+${d}$ 일 때, $\sum_{k=1}^{${n}}b_k^{2}$ 의 값을 구하시오.`,
          a: sol([r`$b_k^{2}=a_k^{2}+${2 * d}a_k+${d * d}$ 이므로`, r`$\sum b_k^{2}=${B}+${2 * d}\times${A}+${d * d}\times${n}=${v}$`], v) };
      },
      () => { // 이중 시그마: Σ_{i=1}^{m} Σ_{k=1}^{i} k
        const m = R(4, 9), p = pick([1, 2]);
        const v = sumTo(i => sumTo(k => p === 1 ? k : k, 1, i) * p, 1, m);
        let chk = 0; for (let i = 1; i <= m; i++) chk += p * S1(i);
        eqN(v, chk, 'dbl');
        return { q: r`$\sum_{i=1}^{${m}}\left(\sum_{k=1}^{i}${p === 1 ? '' : p}k\right)$ 의 값을 구하시오. (단, 안쪽 합은 $k$ 에 대한 합)`,
          a: sol([r`안쪽 합은 $\sum_{k=1}^{i}${p === 1 ? '' : p}k=${p === 1 ? '' : p + '\\cdot '}\dfrac{i(i+1)}{2}$`, r`$i=1,\ 2,\ \ldots,\ ${m}$ 에 대해 더하면 $${v}$`], v) };
      }
    ]
  };

  /* ═════════ 1. 여러 가지 수열의 합 ═════════ */
  G[1] = {
    1: [
      () => { // 1·2+2·3+...+n(n+1)
        const n = R(4, 10), a = R(0, 2);
        const v = sumTo(k => k * (k + 1 + a), 1, n);
        eqN(v, S2(n) + (1 + a) * S1(n), 'kk');
        return { q: r`$1\cdot${2 + a}+2\cdot${3 + a}+3\cdot${4 + a}+\cdots+${n}\cdot${n + 1 + a}$ 의 값을 구하시오.`,
          a: sol([r`일반항은 $k(k+${1 + a})=k^{2}+${1 + a}k$ 이므로`, r`$\sum_{k=1}^{${n}}(k^{2}+${1 + a}k)=${S2(n)}+${(1 + a) * S1(n)}=${v}$`], v) };
      },
      () => { // 등비수열의 합
        const a = R(1, 4), rr = pick([2, 3]), n = R(4, 8);
        const v = a * (Math.pow(rr, n) - 1) / (rr - 1);
        eqN(v, sumTo(k => a * Math.pow(rr, k - 1), 1, n), 'geo');
        return { q: r`$${a}+${a * rr}+${a * rr * rr}+\cdots+${a * Math.pow(rr, n - 1)}$ 의 값을 구하시오.`,
          a: sol([r`첫째항 $${a}$, 공비 $${rr}$, 항의 수 $${n}$ 인 등비수열의 합입니다.`, r`$\dfrac{${a}(${rr}^{${n}}-1)}{${rr}-1}=${v}$`], v) };
      },
      () => { // 1/(k(k+1))
        const n = R(3, 12);
        const v = F(n, n + 1);
        eqF(v, sumF(k => F(1, k * (k + 1)), 1, n), 'tel1');
        return { q: r`$\sum_{k=1}^{${n}}\dfrac{1}{k(k+1)}$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{1}{k(k+1)}=\dfrac{1}{k}-\dfrac{1}{k+1}$ 로 분리하면 중간 항이 모두 약분됩니다.`, r`$1-\dfrac{1}{${n + 1}}=${ftex(v)}$`], ftex(v)) };
      },
      () => { // 계차 없이: 홀수의 합, 짝수의 합
        const n = R(5, 15), t = pick(['odd', 'even']);
        const v = t === 'odd' ? n * n : n * (n + 1);
        eqN(v, sumTo(k => t === 'odd' ? 2 * k - 1 : 2 * k, 1, n), 'oe');
        return { q: t === 'odd' ? r`처음 ${n}개의 홀수의 합 $1+3+5+\cdots+${2 * n - 1}$ 을 구하시오.` : r`처음 ${n}개의 짝수의 합 $2+4+6+\cdots+${2 * n}$ 을 구하시오.`,
          a: sol([t === 'odd' ? r`$\sum_{k=1}^{${n}}(2k-1)=2\times${S1(n)}-${n}$` : r`$\sum_{k=1}^{${n}}2k=2\times${S1(n)}$`], v) };
      }
    ],
    2: [
      () => { // 1/(k(k+2))
        const n = R(3, 10);
        const v = sumF(k => F(1, k * (k + 2)), 1, n);
        const form = fsub(F(3, 4), fadd(F(1, 2 * (n + 1)), F(1, 2 * (n + 2))));
        eqF(v, form, 'tel2');
        return { q: r`$\sum_{k=1}^{${n}}\dfrac{1}{k(k+2)}$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{1}{k(k+2)}=\dfrac{1}{2}\left(\dfrac{1}{k}-\dfrac{1}{k+2}\right)$ 로 분리하면 처음 두 항과 마지막 두 항만 남습니다.`, r`$\dfrac12\left(1+\dfrac12-\dfrac1{${n + 1}}-\dfrac1{${n + 2}}\right)=${ftex(v)}$`], ftex(v)) };
      },
      () => { // 근호 분모의 유리화
        const m = R(3, 12), n = m * m - 1;
        const v = m - 1;
        eqN(v, Math.round(sumTo(k => Math.sqrt(k + 1) - Math.sqrt(k), 1, n)), 'sqrt');
        return { q: r`$\sum_{k=1}^{${n}}\dfrac{1}{\sqrt{k+1}+\sqrt{k}}$ 의 값을 구하시오.`,
          a: sol([r`분모를 유리화하면 $\dfrac{1}{\sqrt{k+1}+\sqrt{k}}=\sqrt{k+1}-\sqrt{k}$`, r`합은 $\sqrt{${n + 1}}-\sqrt1=${m}-1=${v}$`], v) };
      },
      () => { // 1+(1+2)+(1+2+3)+...
        const n = R(4, 10);
        const v = sumTo(i => S1(i), 1, n);
        eqN(v, n * (n + 1) * (n + 2) / 6, 'tri');
        return { q: r`$1+(1+2)+(1+2+3)+\cdots+(1+2+\cdots+${n})$ 의 값을 구하시오.`,
          a: sol([r`제 $k$ 항은 $\dfrac{k(k+1)}{2}$ 이므로 합은 $\dfrac12\left(\sum k^{2}+\sum k\right)$`, r`$\dfrac12(${S2(n)}+${S1(n)})=${v}$`], v) };
      },
      () => { // 계차수열 -> a_n
        const a1 = R(1, 6), p = R(1, 3), q = R(0, 4), n = R(6, 10);
        // b_k = a_{k+1}-a_k = pk+q
        const v = a1 + sumTo(k => p * k + q, 1, n - 1);
        let t = a1; for (let k = 1; k <= n - 1; k++) t += p * k + q;
        eqN(v, t, 'diff');
        return { q: r`수열 $\{a_n\}$ 에서 $a_1=${a1}$ 이고 계차수열 $b_n=a_{n+1}-a_n=${lin(p, q).replace(/k/g, 'n')}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$a_{${n}}=a_1+\sum_{k=1}^{${n - 1}}b_k$ 이므로`, r`$${a1}+\sum_{k=1}^{${n - 1}}(${lin(p, q)})=${a1}+${p * S1(n - 1)}${sgnT(q * (n - 1))}=${v}$`], v) };
      }
    ],
    3: [
      () => { // 1/(k(k+1)(k+2))
        const n = R(3, 9);
        const v = sumF(k => F(1, k * (k + 1) * (k + 2)), 1, n);
        const form = fsub(F(1, 4), F(1, 2 * (n + 1) * (n + 2)));
        eqF(v, form, 'tel3');
        return { q: r`$\sum_{k=1}^{${n}}\dfrac{1}{k(k+1)(k+2)}$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{1}{k(k+1)(k+2)}=\dfrac12\left\{\dfrac{1}{k(k+1)}-\dfrac{1}{(k+1)(k+2)}\right\}$ 로 분리하면 중간 항이 약분됩니다.`, r`$\dfrac12\left\{\dfrac12-\dfrac{1}{${n + 1}\cdot${n + 2}}\right\}=${ftex(v)}$`], ftex(v)) };
      },
      () => { // 등차×등비 : Σ (2k-1)2^{k-1}
        const n = R(3, 7), c = pick([2, 3]);
        // Σ_{k=1}^{n} k c^{k-1}
        const v = sumTo(k => k * Math.pow(c, k - 1), 1, n);
        const form = c === 2 ? (n - 1) * Math.pow(2, n) + 1 : (2 * n - 1) * Math.pow(3, n) / 4 + 1 / 4;
        eqN(v, form, 'ar');
        return { q: r`$1+2\cdot${c}+3\cdot${c}^{2}+\cdots+${n}\cdot${c}^{${n - 1}}$ 의 값을 구하시오.`,
          a: sol([r`$S$ 와 $${c}S$ 를 한 칸 어긋나게 써서 빼면 등비수열의 합이 됩니다.`, r`$S=${c === 2 ? '(n-1)2^{n}+1' : '\\dfrac{(2n-1)3^{n}+1}{4}'}$ 에 $n=${n}$ 을 대입하면 $${v}$`], v) };
      },
      () => { // S_n 이 주어진 수열의 제곱의 합 등: a_n=2n-1 이면 Σ 1/(a_k a_{k+1})
        const n = R(3, 10), d = pick([2, 3, 4]), a1 = pick([1, 2, 3]);
        // a_k = a1 + (k-1)d, Σ 1/(a_k a_{k+1}) = (1/d)(1/a1 - 1/a_{n+1})
        const v = sumF(k => F(1, (a1 + (k - 1) * d) * (a1 + k * d)), 1, n);
        const form = fmul(F(1, d), fsub(F(1, a1), F(1, a1 + n * d)));
        eqF(v, form, 'ap');
        return { q: r`첫째항이 $${a1}$, 공차가 $${d}$ 인 등차수열 $\{a_n\}$ 에 대하여 $\sum_{k=1}^{${n}}\dfrac{1}{a_ka_{k+1}}$ 의 값을 구하시오.`,
          a: sol([r`$\dfrac{1}{a_ka_{k+1}}=\dfrac{1}{${d}}\left(\dfrac{1}{a_k}-\dfrac{1}{a_{k+1}}\right)$ (공차 $d=${d}$)`, r`$\dfrac1{${d}}\left(\dfrac1{${a1}}-\dfrac1{${a1 + n * d}}\right)=${ftex(v)}$`], ftex(v)) };
      },
      () => { // 제곱의 계차형: 1^2 + 3^2 + ... (홀수의 제곱의 합)
        const n = R(3, 9);
        const v = sumTo(k => (2 * k - 1) * (2 * k - 1), 1, n);
        eqN(v, n * (2 * n - 1) * (2 * n + 1) / 3, 'oddsq');
        return { q: r`$1^{2}+3^{2}+5^{2}+\cdots+${2 * n - 1}^{2}$ 의 값을 구하시오.`,
          a: sol([r`일반항은 $(2k-1)^{2}=4k^{2}-4k+1$ 이므로`, r`$4\times${S2(n)}-4\times${S1(n)}+${n}=${v}$`], v) };
      }
    ]
  };

  /* ═════════ 2. 수열의 귀납적 정의 ═════════ */
  const termLoop = (a1, step, n) => { let a = a1; for (let k = 1; k < n; k++) a = step(a, k); return a; };
  G[2] = {
    1: [
      () => { // a_{n+1}=a_n+d
        const a1 = R(-5, 10), d = nz(-4, 6), n = R(6, 12);
        const v = a1 + (n - 1) * d;
        eqN(v, termLoop(a1, a => a + d, n), 'ap');
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=a_n${sgnT(d)}$ 로 정의될 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`공차가 $${d}$ 인 등차수열이므로 $a_n=${a1}+(n-1)\times(${d})$`, r`$a_{${n}}=${a1}+${n - 1}\times(${d})=${v}$`], v) };
      },
      () => { // a_{n+1}=r a_n
        const a1 = nz(-3, 5), rr = pick([2, 3, -2]), n = R(4, 7);
        const v = a1 * Math.pow(rr, n - 1);
        eqN(v, termLoop(a1, a => a * rr, n), 'gp');
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=${rr < 0 ? '(' + rr + ')' : rr}a_n$ 로 정의될 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`공비가 $${rr}$ 인 등비수열이므로 $a_n=${a1}\times(${rr})^{n-1}$`, r`$a_{${n}}=${a1}\times(${rr})^{${n - 1}}=${v}$`], v) };
      },
      () => { // a_{n+1}=a_n+n
        const a1 = R(0, 5), c = pick([1, 2, 3]), n = R(5, 9);
        const v = termLoop(a1, (a, k) => a + c * k, n);
        const seq = []; let a = a1; for (let k = 1; k <= 4; k++) { seq.push(a); a += c * k; }
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=a_n+${c === 1 ? '' : c}n$ 으로 정의될 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`차례로 구하면 $a_1=${seq[0]},\ a_2=${seq[1]},\ a_3=${seq[2]},\ a_4=${seq[3]},\ \ldots$`, r`$a_{${n}}=${a1}+${c}\times(1+2+\cdots+${n - 1})=${a1}+${c * S1(n - 1)}=${v}$`], v) };
      }
    ],
    2: [
      () => { // a_{n+1} = p a_n + q 차례로
        const a1 = R(1, 4), p = pick([2, 3]), q = nz(-3, 4), n = R(4, 6);
        const v = termLoop(a1, a => p * a + q, n);
        const parts = []; let a = a1; for (let k = 1; k <= n; k++) { parts.push(a); a = p * a + q; }
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=${p}a_n${sgnT(q)}$ 로 정의될 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`차례로 구하면 $${parts.map((x, i) => 'a_{' + (i + 1) + '}=' + x).join(',\\ ')}$`], v) };
      },
      () => { // 피보나치형
        const a1 = R(1, 4), a2 = R(1, 5), n = R(6, 9), s = pick([1, -1]);
        const f = [0, a1, a2]; for (let k = 3; k <= n; k++) f[k] = f[k - 1] + s * f[k - 2] * (s === -1 ? 1 : 1);
        const v = f[n];
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_2=${a2},\ a_{n+2}=a_{n+1}${s === 1 ? '+' : '-'}a_n$ 로 정의될 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$${f.slice(1, n + 1).map((x, i) => 'a_{' + (i + 1) + '}=' + x).join(',\\ ')}$`], v) };
      },
      () => { // 등차중항 조건
        const a1 = R(1, 6), d = R(2, 5), n = R(8, 14), a = a1;
        // 2a_{n+1}=a_n+a_{n+2} -> 등차
        const v = a + (n - 1) * d;
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_2=${a1 + d},\ 2a_{n+1}=a_n+a_{n+2}$ 를 만족시킬 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$2a_{n+1}=a_n+a_{n+2}$ 는 등차중항 관계이므로 $\{a_n\}$ 은 등차수열입니다.`, r`공차 $d=${d}$ 이므로 $a_{${n}}=${a1}+${n - 1}\times${d}=${v}$`], v) };
      },
      () => { // a_{n+1}=a_n+(2n+c)
        const a1 = R(1, 5), c = R(-1, 3), n = R(6, 10);
        const v = termLoop(a1, (a, k) => a + 2 * k + c, n);
        eqN(v, a1 + (n - 1) * n + c * (n - 1), 'quad');
        return { q: r`$a_1=${a1},\ a_{n+1}=a_n+2n${c === 0 ? '' : sgnT(c)}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$a_{${n}}=a_1+\sum_{k=1}^{${n - 1}}(2k${c === 0 ? '' : sgnT(c)})$`, r`$=${a1}+${n - 1}\times${n}${c === 0 ? '' : sgnT(c * (n - 1))}=${v}$`], v) };
      }
    ],
    3: [
      () => { // a_{n+1}=2a_n+q  일반항
        const a1 = R(1, 4), q = pick([1, 2, 3]), n = R(6, 9);
        const v = termLoop(a1, a => 2 * a + q, n);
        eqN(v, (a1 + q) * Math.pow(2, n - 1) - q, 'cl');
        return { q: r`$a_1=${a1},\ a_{n+1}=2a_n+${q}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`양변에 $${q}$ 를 더하면 $a_{n+1}+${q}=2(a_n+${q})$, 즉 $\{a_n+${q}\}$ 는 첫째항 $${a1 + q}$, 공비 $2$ 인 등비수열입니다.`, r`$a_n+${q}=${a1 + q}\times2^{n-1}$ 이므로 $a_{${n}}=${a1 + q}\times${Math.pow(2, n - 1)}-${q}=${v}$`], v) };
      },
      () => { // 1/a_{n+1}=1/a_n + d
        const m = R(1, 4), d = pick([1, 2]), n = R(5, 12);
        // 1/a_n = m + (n-1)d
        let inv = m; for (let k = 1; k < n; k++) inv += d;
        const v = F(1, inv);
        return { q: r`$a_1=\dfrac{1}{${m}},\ \dfrac{1}{a_{n+1}}=\dfrac{1}{a_n}+${d}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$\left\{\dfrac{1}{a_n}\right\}$ 은 첫째항 $${m}$, 공차 $${d}$ 인 등차수열입니다.`, r`$\dfrac{1}{a_{${n}}}=${m}+${n - 1}\times${d}=${inv}$ 이므로 $a_{${n}}=${ftex(v)}$`], ftex(v)) };
      },
      () => { // a_{n+1}=a_n+1/(n(n+1))
        const a1 = R(1, 3), n = R(4, 12);
        let v = F(a1); for (let k = 1; k < n; k++) v = fadd(v, F(1, k * (k + 1)));
        const form = fsub(F(a1 + 1), F(1, n));
        eqF(v, form, 'rec');
        return { q: r`$a_1=${a1},\ a_{n+1}=a_n+\dfrac{1}{n(n+1)}$ 일 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$a_n=a_1+\sum_{k=1}^{n-1}\dfrac{1}{k(k+1)}=${a1}+\left(1-\dfrac1n\right)$`, r`$a_{${n}}=${a1 + 1}-\dfrac1{${n}}=${ftex(v)}$`], ftex(v)) };
      },
      () => { // S_n = 2 a_n - c  형태
        const c = pick([2, 3, 4]), n = R(4, 8);
        // S_n = 2a_n - c, a_1 = c, a_n = 2a_{n-1} → a_n = c 2^{n-1}
        let a = c, S = c; for (let k = 2; k <= n; k++) { a = 2 * a; S += a; }
        eqN(S, 2 * a - c, 'Sn');
        return { q: r`수열 $\{a_n\}$ 의 첫째항부터 제 $n$ 항까지의 합 $S_n$ 이 $S_n=2a_n-${c}$ 를 만족시킬 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$n=1$ 일 때 $a_1=2a_1-${c}$ 이므로 $a_1=${c}$`, r`$n\ge2$ 일 때 $a_n=S_n-S_{n-1}=2a_n-2a_{n-1}$ 에서 $a_n=2a_{n-1}$ 이므로 $a_n=${c}\times2^{n-1}$`, r`$a_{${n}}=${c}\times${Math.pow(2, n - 1)}=${a}$`], a) };
      }
    ]
  };

  /* ═════════ 3. 수학적 귀납법 ═════════ */
  const SERIES = [
    { name: '1+2+3+\\cdots+n', rhs: r`\dfrac{n(n+1)}{2}`, add: k => `${k + 1}`, addF: k => k + 1, rhsF: n => n * (n + 1) / 2, term: k => k },
    { name: '1+3+5+\\cdots+(2n-1)', rhs: 'n^{2}', add: k => `2k+1`, addF: k => 2 * k + 1, rhsF: n => n * n, term: k => 2 * k - 1 },
    { name: '1^{2}+2^{2}+\\cdots+n^{2}', rhs: r`\dfrac{n(n+1)(2n+1)}{6}`, add: k => `(k+1)^{2}`, addF: k => (k + 1) * (k + 1), rhsF: S2, term: k => k * k },
    { name: '1^{3}+2^{3}+\\cdots+n^{3}', rhs: r`\left\{\dfrac{n(n+1)}{2}\right\}^{2}`, add: k => `(k+1)^{3}`, addF: k => Math.pow(k + 1, 3), rhsF: S3, term: k => k * k * k },
    { name: '2+4+6+\\cdots+2n', rhs: 'n(n+1)', add: k => `2(k+1)`, addF: k => 2 * (k + 1), rhsF: n => n * (n + 1), term: k => 2 * k },
    { name: '1+2+2^{2}+\\cdots+2^{n-1}', rhs: '2^{n}-1', add: k => `2^{k}`, addF: k => Math.pow(2, k), rhsF: n => Math.pow(2, n) - 1, term: k => Math.pow(2, k - 1) }
  ];
  G[3] = {
    1: [
      () => { // n=k+1 일 때 더해지는 항
        const s = pick(SERIES);
        const k = R(3, 8);
        for (let n = 1; n <= 10; n++) eqN(s.rhsF(n), sumTo(s.term, 1, n), 'series ' + s.name);
        return { q: r`등식 $${s.name}=${s.rhs}$ 을 수학적 귀납법으로 증명하려고 한다. $n=k$ 일 때 성립한다고 가정하고 $n=k+1$ 일 때를 보이려면 양변에 무엇을 더해야 하는지 구하고, 그 항에 $k=${k}$ 를 대입한 값을 구하시오.`,
          a: sol([r`$n=k$ 일 때의 등식 양변에 좌변의 새로 늘어난 항 $${s.add(k)}$ 를 더합니다.`, r`$k=${k}$ 이면 $${s.addF(k)}$`], s.addF(k)) };
      },
      () => { // n=1 일 때 양변의 값
        const s = pick(SERIES);
        const n0 = pick([1, 1, 2]);
        const lhs = sumTo(s.term, 1, n0);
        eqN(lhs, s.rhsF(n0), 'base');
        return { q: r`등식 $${s.name}=${s.rhs}$ 을 수학적 귀납법으로 증명할 때, $n=${n0}$ 일 때의 (좌변)의 값을 구하시오.`,
          a: sol([r`$n=${n0}$ 을 대입하면 우변은 $${s.rhs.replace(/n/g, n0)}$ 의 값 $${s.rhsF(n0)}$`, r`좌변도 $${lhs}$ 이므로 $n=${n0}$ 일 때 성립합니다.`], lhs) };
      },
      () => { // 처음으로 성립하는 n
        const opts = [[2, 2], [2, 3], [3, 3], [4, 4], [3, 4], [5, 5]];
        const [a, b] = pick(opts);
        let n0 = null;
        for (let n = 1; n <= 40; n++) { if (Math.pow(a, n) > Math.pow(n, b)) { let ok = true; for (let m = n; m <= 40; m++) if (!(Math.pow(a, m) > Math.pow(m, b))) { ok = false; break; } if (ok) { n0 = n; break; } } }
        if (n0 === null || n0 < 2) return null;
        return { q: r`부등식 $${a}^{n}\gt n^{${b}}$ 이 성립하는 가장 작은 자연수 $n_0$ 에 대하여 $n\ge n_0$ 인 모든 자연수에서 성립한다고 한다. $n_0$ 의 값을 구하시오.`,
          a: sol([r`$n=1,2,3,\ldots$ 를 차례로 대입하여 처음으로 계속 성립하는 $n$ 을 찾습니다.`, r`$n=${n0 - 1}$ 이면 $${a}^{${n0 - 1}}=${Math.pow(a, n0 - 1)},\ ${n0 - 1}^{${b}}=${Math.pow(n0 - 1, b)}$ 로 성립하지 않고, $n=${n0}$ 부터는 $${a}^{${n0}}=${Math.pow(a, n0)}\gt${Math.pow(n0, b)}=${n0}^{${b}}$ 로 성립합니다.`], n0) };
      }
    ],
    2: [
      () => { // a^n - 1 의 배수
        const a = R(3, 9), k = R(2, 6), m = R(1, 5);
        // a^k - 1 = (a-1) m  라 가정 → a^{k+1} - 1 = (a-1)(a m + 1)
        for (let t = 1; t <= 6; t++) eqN((Math.pow(a, t + 1) - 1) , a * (Math.pow(a, t) - 1) + (a - 1), 'dv');
        return { q: r`$${a}^{n}-1$ 이 $${a - 1}$ 의 배수임을 귀납법으로 증명한다. $${a}^{k}-1=${a - 1}m$ ($m$ 은 정수) 이라 가정할 때, $${a}^{k+1}-1=${a - 1}\times(\text{식})$ 에서 (식) 을 $m$ 에 대한 식으로 쓰고, $m=${m}$ 일 때의 값을 구하시오.`,
          a: sol([r`$${a}^{k+1}-1=${a}(${a}^{k}-1)+${a - 1}=${a}\cdot${a - 1}m+${a - 1}=${a - 1}(${a}m+1)$`, r`(식) $=${a}m+1$ 이므로 $m=${m}$ 이면 $${a * m + 1}$`], a * m + 1) };
      },
      () => { // n^3+2n 은 3의 배수
        const k = R(2, 9), m = R(1, 6);
        const f = n => n * n * n + 2 * n;
        eqN(f(k + 1) - f(k), 3 * (k * k + k + 1), 'cube');
        return { q: r`$n^{3}+2n$ 이 $3$ 의 배수임을 귀납법으로 증명한다. $k^{3}+2k=3m$ 이라 가정하면 $(k+1)^{3}+2(k+1)=3\times(\text{식})$ 이다. $k=${k},\ m=${m}$ 일 때 (식) 의 값을 구하시오. (단, 식은 $m+k^{2}+k+1$ 꼴)`,
          a: sol([r`$(k+1)^{3}+2(k+1)=(k^{3}+2k)+3k^{2}+3k+3=3m+3(k^{2}+k+1)=3(m+k^{2}+k+1)$`, r`(식) $=${m}+${k * k}+${k}+1=${m + k * k + k + 1}$`], m + k * k + k + 1) };
      },
      () => { // P(k+1) 우변 값
        const s = pick(SERIES.slice(0, 4)), k = R(3, 8);
        const v = s.rhsF(k + 1);
        eqN(v, sumTo(s.term, 1, k + 1), 'rhs');
        return { q: r`등식 $${s.name}=${s.rhs}$ 의 귀납법 증명에서 $n=k+1$ 일 때의 우변은 $n=${k + 1}$ 을 대입한 식입니다. $k=${k}$ 일 때, 이 우변의 값을 구하시오.`,
          a: sol([r`$n=k+1=${k + 1}$ 을 우변 $${s.rhs}$ 에 대입합니다.`, r`값은 $${v}$ (좌변을 직접 더한 값과 같음)`], v) };
      },
      () => { // 합의 규칙: P(k)에서 P(k+1) 좌변이 늘어나는 항의 수 (기하)
        const a = R(2, 5), k = R(3, 7);
        const v = Math.pow(a, k + 1);
        return { q: r`등식 $1+${a}+${a}^{2}+\cdots+${a}^{n-1}=\dfrac{${a}^{n}-1}{${a - 1}}$ 의 귀납법 증명에서, $n=k$ 일 때의 식 양변에 $${a}^{k}$ 를 더해 $n=k+1$ 일 때를 보인다. $k=${k}$ 일 때 더하는 항 $${a}^{k}$ 의 값을 구하시오.`,
          a: sol([r`좌변에 새로 늘어나는 항은 $${a}^{k}$ 입니다.`, r`$${a}^{${k}}=${Math.pow(a, k)}$`], Math.pow(a, k)) };
      }
    ],
    3: [
      () => { // 일반항 추측 후 값
        const a1 = R(1, 4), c = R(0, 3), n = R(8, 14);
        // a_{n+1}=a_n+2n+1 → a_n = n^2 + a1 - 1
        const v = termLoop(a1, (a, k) => a + 2 * k + 1, n);
        eqN(v, n * n + a1 - 1, 'guess');
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=a_n+2n+1$ 로 정의되어 있다. $a_2,\ a_3,\ a_4$ 를 구해 일반항을 추측하고 귀납법으로 확인할 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$a_2=${a1 + 3},\ a_3=${a1 + 8},\ a_4=${a1 + 15}$ 이므로 $a_n=n^{2}+${a1 - 1}$ 로 추측됩니다.`, r`$n=k$ 일 때 성립한다고 가정하면 $a_{k+1}=k^{2}+${a1 - 1}+2k+1=(k+1)^{2}+${a1 - 1}$ 이므로 모든 $n$ 에서 성립합니다.`, r`$a_{${n}}=${n}^{2}+${a1 - 1}=${v}$`], v) };
      },
      () => { // 1/(1·2)+...  추측 → n 큰 값
        const n = R(8, 30), d = pick([1, 2]);
        // Σ 1/(k(k+d)) 대신 1/((2k-1)(2k+1)) = n/(2n+1)
        const small = []; let s = F(0);
        for (let k = 1; k <= 4; k++) { s = fadd(s, F(1, (2 * k - 1) * (2 * k + 1))); small.push(s); }
        for (let k = 1; k <= 4; k++) eqF(small[k - 1], F(k, 2 * k + 1), 'guess2');
        const v = F(n, 2 * n + 1);
        eqF(v, sumF(k => F(1, (2 * k - 1) * (2 * k + 1)), 1, n), 'guess2n');
        return { q: r`$S_n=\dfrac{1}{1\cdot3}+\dfrac{1}{3\cdot5}+\dfrac{1}{5\cdot7}+\cdots+\dfrac{1}{(2n-1)(2n+1)}$ 에 대하여 $S_1,\ S_2,\ S_3,\ S_4$ 를 구해 $S_n$ 을 추측하고 귀납법으로 증명할 때, $S_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$S_1=${frac(1, 3)},\ S_2=${frac(2, 5)},\ S_3=${frac(3, 7)},\ S_4=${frac(4, 9)}$ 이므로 $S_n=\dfrac{n}{2n+1}$ 로 추측됩니다.`, r`$n=k$ 일 때 성립하면 $S_{k+1}=\dfrac{k}{2k+1}+\dfrac{1}{(2k+1)(2k+3)}=\dfrac{k+1}{2k+3}$ 이므로 성립합니다.`, r`$S_{${n}}=${ftex(v)}$`], ftex(v)) };
      },
      () => { // 부등식 귀납법: n! > 2^n 의 n0
        const base = pick([2, 3, 4]);
        let n0 = null;
        for (let n = 1; n <= 30; n++) {
          let f = 1; for (let i = 2; i <= n; i++) f *= i;
          if (f > Math.pow(base, n)) { let ok = true; for (let m = n; m <= 30; m++) { let g = 1; for (let i = 2; i <= m; i++) g *= i; if (!(g > Math.pow(base, m))) { ok = false; break; } } if (ok) { n0 = n; break; } }
        }
        if (n0 === null) return null;
        let f0 = 1; for (let i = 2; i <= n0; i++) f0 *= i;
        return { q: r`부등식 $n!\gt${base}^{n}$ 이 $n\ge n_0$ 인 모든 자연수 $n$ 에서 성립하도록 하는 가장 작은 자연수 $n_0$ 의 값을 구하시오.`,
          a: sol([r`$n=${n0 - 1}$ 이면 성립하지 않고, $n=${n0}$ 이면 $${n0}!=${f0}\gt${Math.pow(base, n0)}=${base}^{${n0}}$ 입니다.`, r`$n=k$ ($k\ge${n0}$) 에서 성립한다고 가정하면 $(k+1)!=(k+1)k!\gt(k+1)${base}^{k}\gt${base}\cdot${base}^{k}$ 이므로 그 이후에도 성립합니다.`], n0) };
      },
      () => { // 두 정의된 수열의 부호/값: a_{n+1}=a_n+n a_n 추측 → n!
        const a1 = pick([1, 2]), n = R(5, 8);
        // a_{n+1}=(n+1) a_n → a_n = a1 n!
        let a = a1; for (let k = 1; k < n; k++) a = (k + 1) * a;
        let f = 1; for (let i = 2; i <= n; i++) f *= i;
        eqN(a, a1 * f, 'fact');
        return { q: r`수열 $\{a_n\}$ 이 $a_1=${a1},\ a_{n+1}=(n+1)a_n$ 으로 정의되어 있다. 일반항을 추측하고 귀납법으로 확인할 때, $a_{${n}}$ 의 값을 구하시오.`,
          a: sol([r`$a_2=${a1 * 2},\ a_3=${a1 * 6},\ a_4=${a1 * 24}$ 이므로 $a_n=${a1 === 1 ? '' : a1}\cdot n!$ 로 추측됩니다.`, r`$a_{k+1}=(k+1)a_k=(k+1)\cdot ${a1 === 1 ? '' : a1}k!=${a1 === 1 ? '' : a1}(k+1)!$ 이므로 성립합니다.`, r`$a_{${n}}=${a1 === 1 ? '' : a1 + '\\cdot '}${n}!=${a}$`], a) };
      }
    ]
  };

  window.GEN = window.GEN || {};
  window.GEN.sumseq = [G[0], G[1], G[2], G[3]];
})();

/* 고2 대수 · 삼각함수 문제 생성기 (GEN.trigf)
   0 일반각과 호도법  1 삼각함수의 뜻  2 삼각함수 사이의 관계  3 삼각함수의 그래프  4 삼각함수 방정식과 부등식
   level 1=기초, 2=응용, 3=심화. 모든 정답은 Math.sin/cos/tan 등으로 독립 재계산해 어긋나면 throw 합니다. */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sol, expr } = window.H;
  const RAD = d => d * Math.PI / 180;
  const near = (a, b, w) => { if (!(abs(a - b) < 1e-9)) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const eqF = (a, b, w) => { if (a.n !== b.n || a.d !== b.d) throw new Error('mismatch ' + w); };
  const fnum = f => f.n / f.d;

  /* π 의 분수 표기 */
  const piT = (n, d = 1) => {
    const f = F(n, d);
    if (f.n === 0) return '0';
    const s = f.n < 0 ? '-' : '';
    const a = abs(f.n);
    const num = (a === 1 ? '' : a) + '\\pi';
    return f.d === 1 ? s + num : `${s}\\frac{${num}}{${f.d}}`;
  };
  const piDeg = deg => piT(Math.round(deg * 2), 360);          // 7.5° 단위까지
  const quadName = q => `제 ${q} 사분면`;
  const quadOfDeg = deg => { const a = ((deg % 360) + 360) % 360; return a < 90 ? 1 : a < 180 ? 2 : a < 270 ? 3 : 4; };
  const quadOfSign = (sx, sy) => sx > 0 ? (sy > 0 ? 1 : 4) : (sy > 0 ? 2 : 3);

  /* ───── 특수각의 정확한 값: 1, √2, √3 의 유리계수 벡터 ───── */
  const Z = F(0), half = F(1, 2), third = F(1, 3), one = F(1);
  const SINREF = { 0: [Z, Z, Z], 30: [half, Z, Z], 45: [Z, half, Z], 60: [Z, Z, half], 90: [one, Z, Z] };
  const COSREF = { 0: [one, Z, Z], 30: [Z, Z, half], 45: [Z, half, Z], 60: [half, Z, Z], 90: [Z, Z, Z] };
  const TANREF = { 0: [Z, Z, Z], 30: [Z, Z, third], 45: [one, Z, Z], 60: [Z, Z, one] };
  const vadd = (u, v) => u.map((x, i) => fadd(x, v[i]));
  const vneg = u => u.map(x => F(-x.n, x.d));
  const vnum = v => fnum(v[0]) + fnum(v[1]) * Math.SQRT2 + fnum(v[2]) * Math.sqrt(3);
  const termT = (f, rt) => {
    const a = abs(f.n), s = rt === '' ? `${a}` : (a === 1 ? '' : `${a}`) + `\\sqrt{${rt}}`;
    return f.d === 1 ? s : `\\frac{${s}}{${f.d}}`;
  };
  const vtex = v => {
    let out = '';
    [['', v[0]], ['2', v[1]], ['3', v[2]]].forEach(([rt, f]) => {
      if (f.n === 0) return;
      out += (f.n < 0 ? '-' : (out ? '+' : '')) + termT(f, rt);
    });
    return out || '0';
  };
  const okAngle = d => d % 30 === 0 || d % 45 === 0;
  const refOf = d => d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
  /* fn: 'sin' | 'cos' | 'tan' ; 정의되지 않으면 null */
  const exact = (fn, deg) => {
    const d = ((deg % 360) + 360) % 360, ref = refOf(d);
    let v;
    if (fn === 'sin') { v = SINREF[ref]; if (d > 180) v = vneg(v); }
    else if (fn === 'cos') { v = COSREF[ref]; if (d > 90 && d < 270) v = vneg(v); }
    else {
      if (d === 90 || d === 270) return null;
      v = TANREF[ref]; if ((d > 90 && d < 180) || d > 270) v = vneg(v);
    }
    near(vnum(v), Math[fn](RAD(deg)), fn + ' ' + deg);
    return v;
  };
  const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  const FN_TEX = { sin: '\\sin', cos: '\\cos', tan: '\\tan' };
  const SIGN = { 1: { sin: 1, cos: 1, tan: 1 }, 2: { sin: 1, cos: -1, tan: -1 }, 3: { sin: -1, cos: -1, tan: 1 }, 4: { sin: -1, cos: 1, tan: -1 } };
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  const sgnT = (n) => n > 0 ? '+' : '-';

  /* ───── 방정식·부등식 보조 ───── */
  const SV = [   // [값, 값의 TeX, 2×값의 TeX]
    [0, '0', '0'], [0.5, '\\frac{1}{2}', '1'], [-0.5, '-\\frac{1}{2}', '-1'],
    [Math.SQRT1_2, '\\frac{\\sqrt{2}}{2}', '\\sqrt{2}'], [-Math.SQRT1_2, '-\\frac{\\sqrt{2}}{2}', '-\\sqrt{2}'],
    [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}', '\\sqrt{3}'], [-Math.sqrt(3) / 2, '-\\frac{\\sqrt{3}}{2}', '-\\sqrt{3}'],
    [1, '1', '2'], [-1, '-1', '-2'],
  ];
  const SVn = SV.filter(s => abs(s[0]) < 0.99 && s[0] !== 0);     // 부등식용(접하지 않는 값)
  const solsIn = (f, v, lo, hi) => {
    const out = [];
    for (let k = lo * 2; k < hi * 2; k++) {                       // 0.5° 간격이면 충분 (해는 7.5° 의 배수)
      const d = k / 2;
      if (d % 7.5 !== 0) continue;
      if (abs(f(d) - v) < 1e-9) out.push(d);
    }
    return out;
  };
  const listT = degs => degs.map(piDeg).join(',\\ ');
  const cmpOK = (op, a, b) => op === '>=' ? a > b - 1e-12 : op === '>' ? a > b + 1e-12 : op === '<=' ? a < b + 1e-12 : a < b - 1e-12;
  const OPT = { '>=': '\\ge', '>': '\\gt', '<=': '\\le', '<': '\\lt' };
  const ineqSet = (f, v, op, lo, hi) => {
    const b = solsIn(f, v, lo, hi).filter(x => x > lo);
    const pts = [lo, ...b, hi];
    const strict = op === '>' || op === '<';
    const segs = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const mid = (pts[i] + pts[i + 1]) / 2;
      if (cmpOK(op, f(mid), v)) segs.push([pts[i], pts[i + 1]]);
    }
    const parts = segs.map(([s, e]) => {
      const lc = s === lo ? cmpOK(op, f(lo), v) : !strict;
      const rc = e === hi ? false : !strict;
      return `${piDeg(s)}${lc ? '\\le ' : '\\lt '}x${rc ? '\\le ' : '\\lt '}${piDeg(e)}`;
    });
    if (!segs.length) throw new Error('empty ineq');
    return { segs, tex: parts.join('\\ \\text{ 또는 }\\ ') };
  };
  const sinD = d => Math.sin(RAD(d)), cosD = d => Math.cos(RAD(d)), tanD = d => Math.tan(RAD(d));

  /* ───── GEN ───── */
  window.GEN.trigf = [];

  /* ========== 0. 일반각과 호도법 ========== */
  window.GEN.trigf[0] = {
    1: [
      () => {
        const deg = 15 * R(1, 48);
        const ans = piDeg(deg);
        return { q: r`$${deg}^\circ$ 를 호도법(라디안)으로 나타내시오.`,
          a: sol([r`$1^\circ=\dfrac{\pi}{180}$ 라디안이므로 $${deg}\times\dfrac{\pi}{180}$`, r`약분하면 $${ans}$`], ans) };
      },
      () => {
        const d = pick([2, 3, 4, 5, 6, 9, 10, 12, 15, 18]), n = R(1, 3 * d);
        const deg = 180 * n / d;
        if (!Number.isInteger(deg)) throw new Error('deg');
        return { q: r`$${piT(n, d)}$ 라디안을 육십분법(도)으로 나타내시오.`,
          a: sol([r`$\pi$ 라디안 $=180^\circ$ 이므로 $\pi$ 에 $180^\circ$ 를 넣어 계산합니다.`, r`$${piT(n, d)}\to\dfrac{${n}\times180^\circ}{${d}}=${deg}^\circ$`], `${deg}^\\circ`) };
      },
      () => {
        const alpha = pick([30, 45, 60, 75, 120, 135, 150, 210, 225, 240, 300, 315, 330]);
        const k = pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4]);
        const th = 360 * k + alpha;
        const n = Math.floor(th / 360), a = th - 360 * n;
        if (a !== alpha) throw new Error('alpha');
        return { q: r`$${th}^\circ$ 를 $360^\circ\times n+\alpha^\circ\ (n$ 은 정수, $0\le\alpha\lt360)$ 꼴로 나타내시오.`,
          a: sol([r`$${th}$ 를 $360$ 으로 나눈 몫(작거나 같은 정수)이 $n$, 나머지가 $\alpha$ 입니다.`, r`$${th}=360\times(${n})+${a}$`], `360^\\circ\\times(${n})+${a}^\\circ`) };
      },
      () => {
        let th;
        do { th = R(-1500, 1500); } while (th % 90 === 0);
        const q = quadOfDeg(th), a = ((th % 360) + 360) % 360;
        return { q: r`각 $${th}^\circ$ 의 동경은 제 몇 사분면에 있는지 구하시오.`,
          a: sol([r`$${th}^\circ$ 에서 $360^\circ$ 의 배수를 빼서 $0^\circ\le\alpha\lt360^\circ$ 로 만들면 $\alpha=${a}^\circ$`, r`$${a}^\circ$ 는 ${quadName(q)}에 속합니다.`], quadName(q), true) };
      },
    ],
    2: [
      () => {
        const rr = R(2, 15), d = pick([2, 3, 4, 6]), n = R(1, 2 * d - 1);
        const ans = piT(rr * n, d);
        return { q: r`반지름의 길이가 $${rr}$, 중심각의 크기가 $${piT(n, d)}$ 라디안인 부채꼴의 호의 길이를 구하시오.`,
          a: sol([r`$l=r\theta=${rr}\times${piT(n, d)}$`, r`$=${ans}$`], ans) };
      },
      () => {
        const rr = R(2, 12), d = pick([2, 3, 4, 6]), n = R(1, 2 * d - 1);
        const S = F(rr * rr * n, 2 * d);
        const ans = piT(S.n, S.d);
        return { q: r`반지름의 길이가 $${rr}$, 중심각의 크기가 $${piT(n, d)}$ 라디안인 부채꼴의 넓이를 구하시오.`,
          a: sol([r`$S=\dfrac{1}{2}r^{2}\theta=\dfrac{1}{2}\times${rr}^{2}\times${piT(n, d)}$`, r`$=${ans}$`], ans) };
      },
      () => {
        const rr = R(3, 15), deg = pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270, 300]);
        const l = F(rr * deg, 180), S = F(rr * rr * deg, 360);
        return { q: r`반지름의 길이가 $${rr}$, 중심각의 크기가 $${deg}^\circ$ 인 부채꼴의 호의 길이 $l$ 과 넓이 $S$ 를 구하시오.`,
          a: sol([r`$${deg}^\circ=${piDeg(deg)}$ 라디안`, r`$l=r\theta=${piT(l.n, l.d)}$, $S=\dfrac{1}{2}rl=${piT(S.n, S.d)}$`], `l=${piT(l.n, l.d)},\\ S=${piT(S.n, S.d)}`) };
      },
      () => {
        const rr = R(2, 12), k = R(1, 12);
        const th = F(k, rr), S = F(rr * k, 2);
        return { q: r`반지름의 길이가 $${rr}$, 호의 길이가 $${k}\pi$ 인 부채꼴의 중심각의 크기(라디안)와 넓이를 구하시오.`,
          a: sol([r`$\theta=\dfrac{l}{r}=\dfrac{${k}\pi}{${rr}}=${piT(th.n, th.d)}$`, r`$S=\dfrac{1}{2}rl=\dfrac{1}{2}\times${rr}\times${k}\pi=${piT(S.n, S.d)}$`], `\\theta=${piT(th.n, th.d)},\\ S=${piT(S.n, S.d)}`) };
      },
    ],
    3: [
      () => {
        const P = 4 * R(2, 40), m = P / 4;
        return { q: r`둘레의 길이가 $${P}$ 인 부채꼴 중에서 넓이가 최대인 것의 넓이와, 그때의 중심각의 크기(라디안)를 구하시오.`,
          a: sol([r`반지름 $r$, 호의 길이 $l$ 이라 하면 $2r+l=${P}$, 곧 $l=${P}-2r$`, r`$S=\dfrac{1}{2}rl=\dfrac{1}{2}r(${P}-2r)=-\left(r-${m}\right)^{2}+${m * m}$`, r`$r=${m}$ 일 때 최대 $S=${m * m}$, 이때 $l=${m * 2}$ 이므로 $\theta=\dfrac{l}{r}=2$`], `S=${m * m},\\ \\theta=2`) };
      },
      () => {
        const [p, q] = pick([[1, 1], [2, 1], [3, 1], [1, 2], [3, 2], [5, 2], [4, 3], [1, 3], [2, 3], [5, 3], [3, 4]]);
        const k = R(1, 4), rr = q * k, P = k * (2 * q + p);
        const S = F(q * k * k * p, 2);
        near(0.5 * rr * rr * p / q, fnum(S), 'S');
        near(2 * rr + rr * p / q, P, 'P');
        return { q: r`중심각의 크기가 $${ftex(F(p, q))}$ 라디안이고 둘레의 길이가 $${P}$ 인 부채꼴의 넓이를 구하시오.`,
          a: sol([r`반지름을 $r$ 이라 하면 호의 길이는 $r\theta=${ftex(F(p, q))}r$ 이므로 둘레는 $2r+${ftex(F(p, q))}r=${P}$`, r`$r=${rr}$`, r`$S=\dfrac{1}{2}r^{2}\theta=\dfrac{1}{2}\times${rr}^{2}\times${ftex(F(p, q))}=${ftex(S)}$`], ftex(S)) };
      },
      () => {
        const r1 = R(2, 7), r2 = r1 + R(1, 6);
        const P = 2 * (r1 + r2), S = r1 * r2;
        const th = F(P - 2 * r1, r1);
        near(0.5 * r1 * (P - 2 * r1), S, 'S');
        return { q: r`둘레의 길이가 $${P}$, 넓이가 $${S}$ 인 부채꼴이 있다. 중심각의 크기가 $2$ 라디안보다 클 때, 이 부채꼴의 반지름의 길이와 중심각의 크기(라디안)를 구하시오.`,
          a: sol([r`반지름 $r$, 호의 길이 $l=${P}-2r$ 이므로 $\dfrac{1}{2}r(${P}-2r)=${S}$`, r`$r^{2}-${P / 2}r+${S}=0\Rightarrow (r-${r1})(r-${r2})=0$`, r`$\theta=\dfrac{l}{r}=\dfrac{${P}-2r}{r}$ 이고 $\theta\gt2$ 이면 $r\lt\dfrac{${P}}{4}$ 이므로 작은 값 $r=${r1}$`, r`$\theta=\dfrac{${P - 2 * r1}}{${r1}}=${ftex(th)}$`], `r=${r1},\\ \\theta=${ftex(th)}`) };
      },
      () => {
        let th;
        do { th = R(-3000, 3000); } while (th % 90 === 0);
        const a = ((th % 360) + 360) % 360;
        const qh = quadOfDeg(a / 2), q2 = quadOfDeg(2 * a);
        if ((2 * a) % 90 === 0) throw new Error('axis');
        const ask = pick(['half', 'dbl']);
        return ask === 'dbl'
          ? { q: r`각 $\theta=${th}^\circ$ 일 때, $2\theta$ 의 동경은 제 몇 사분면에 있는지 구하시오.`,
              a: sol([r`$2\theta=${2 * th}^\circ$ 이고 $360^\circ$ 의 배수를 빼면 $${(((2 * th) % 360) + 360) % 360}^\circ$`], quadName(q2), true) }
          : { q: r`각 $\theta=${th}^\circ$ 일 때, $\dfrac{\theta}{2}$ 의 크기를 $0^\circ\le\alpha\lt360^\circ$ 로 줄이기 전의 값 $${th / 2}^\circ$ 의 동경이 있는 사분면을 구하시오.`,
              a: sol([r`$\dfrac{\theta}{2}=${th / 2}^\circ$ 에서 $360^\circ$ 의 배수를 빼면 $${(((th / 2) % 360) + 360) % 360}^\circ$`], quadName(quadOfDeg(th / 2)), true) };
      },
    ],
  };

  /* ========== 1. 삼각함수의 뜻 ========== */
  const valQ = (fn, deg, tex) => {
    const v = exact(fn, deg);
    return v;
  };
  window.GEN.trigf[1] = {
    1: [
      () => {
        const fn = pick(['sin', 'cos', 'tan']);
        let deg;
        do { deg = pick(SPECIAL) + 360 * pick([0, 0, 1, -1]); } while (exact(fn, deg) === null);
        const v = exact(fn, deg);
        return { q: r`$${FN_TEX[fn]}\ ${deg}^\circ$ 의 값을 구하시오.`,
          a: sol([r`$${deg}^\circ$ 의 동경은 ${quadName(quadOfDeg(deg))} 또는 좌표축 위에 있고, 기준각을 이용하면`, r`$${FN_TEX[fn]}\ ${deg}^\circ=${vtex(v)}$`], vtex(v)) };
      },
      () => {
        const fn = pick(['sin', 'cos', 'tan']);
        let deg, n, d;
        do { deg = pick(SPECIAL) + 360 * pick([0, 1, -1]); } while (exact(fn, deg) === null);
        const v = exact(fn, deg);
        return { q: r`$${FN_TEX[fn]}\left(${piDeg(deg)}\right)$ 의 값을 구하시오.`,
          a: sol([r`$${piDeg(deg)}=${deg}^\circ$ 이므로`, r`$${FN_TEX[fn]}\ ${deg}^\circ=${vtex(v)}$`], vtex(v)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const sx = pick([1, -1]), sy = pick([1, -1]);
        const x = sx * pick([p, q]), y = sy * (x === sx * p ? q : p);
        const fn = pick(['sin', 'cos', 'tan']);
        const th = Math.atan2(y, x);
        const val = fn === 'sin' ? F(y, c) : fn === 'cos' ? F(x, c) : F(y, x);
        near(fnum(val), Math[fn](th), fn);
        return { q: r`원점 $O$ 와 점 $P(${x},\ ${y})$ 에 대하여 동경 $OP$ 가 나타내는 각을 $\theta$ 라 할 때, $${FN_TEX[fn]}\theta$ 의 값을 구하시오.`,
          a: sol([r`$\overline{OP}=\sqrt{(${x})^{2}+(${y})^{2}}=${c}$`, fn === 'sin' ? r`$\sin\theta=\dfrac{y}{r}=\dfrac{${y}}{${c}}$` : fn === 'cos' ? r`$\cos\theta=\dfrac{x}{r}=\dfrac{${x}}{${c}}$` : r`$\tan\theta=\dfrac{y}{x}=\dfrac{${y}}{${x}}$`], ftex(val)) };
      },
    ],
    2: [
      () => {
        const q = R(1, 4);
        const fns = shuffle(['sin', 'cos', 'tan']).slice(0, 2);
        const cond = fns.map(f => `${FN_TEX[f]}\\theta ${SIGN[q][f] > 0 ? '\\gt' : '\\lt'} 0`).join(',\\ ');
        const poss = [1, 2, 3, 4].filter(Q => fns.every(f => SIGN[Q][f] === SIGN[q][f]));
        if (poss.length !== 1) throw new Error('unique');
        return { q: r`$${cond}$ 일 때, $\theta$ 는 제 몇 사분면의 각인지 구하시오.`,
          a: sol([r`각 사분면에서 $\sin,\ \cos,\ \tan$ 의 부호는 1사분면 $(+,+,+)$, 2사분면 $(+,-,-)$, 3사분면 $(-,-,+)$, 4사분면 $(-,+,-)$ 입니다.`, r`두 조건을 모두 만족하는 곳은 ${quadName(q)}`], quadName(q), true) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const sx = pick([1, -1]);
        const a = pick([p, q]), b = a === p ? q : p;
        const m = F(b * (sx > 0 ? 1 : 1), a);               // y = (b/a)x 의 기울기 (기울기 부호는 아래에서)
        const sl = pick([1, -1]);
        const slope = F(sl * b, a);
        const x = sx * a, y = x * sl * b / a;                 // 직선 위의 점
        const fn = pick(['sin', 'cos']);
        const th = Math.atan2(y, x);
        const val = fn === 'sin' ? F(y, c) : F(x, c);
        near(fnum(val), Math[fn](th), fn);
        return { q: r`동경이 직선 $y=${ftex(slope)}x$ 위에 있고 제 ${quadOfSign(sx, Math.sign(y))} 사분면에 있는 각 $\theta$ 에 대하여 $${FN_TEX[fn]}\theta$ 의 값을 구하시오.`,
          a: sol([r`동경 위의 점 $(${x},\ ${y})$ 를 잡으면 $r=\sqrt{${x}^{2}+${y}^{2}}=${c}$`, fn === 'sin' ? r`$\sin\theta=\dfrac{${y}}{${c}}$` : r`$\cos\theta=\dfrac{${x}}{${c}}$`], ftex(val)) };
      },
      () => {
        const fn = pick(['sin', 'cos', 'tan']);
        let deg;
        do { deg = pick([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]) + 360 * R(1, 3) * pick([1, -1]); } while (exact(fn, deg) === null);
        const v = exact(fn, deg);
        const base = ((deg % 360) + 360) % 360;
        return { q: r`$${FN_TEX[fn]}\left(${piDeg(deg)}\right)$ 의 값을 구하시오.`,
          a: sol([r`$${piDeg(deg)}$ 는 $${deg}^\circ$ 이고, $360^\circ$ 의 배수를 빼면 $${base}^\circ$ 와 같은 동경입니다.`, r`$${FN_TEX[fn]}\ ${base}^\circ=${vtex(v)}$`], vtex(v)) };
      },
    ],
    3: [
      () => {
        const fs = ['sin', 'cos', 'tan'];
        let A, B, C, f1, f2, f3, v1, v2, v3;
        do {
          f1 = pick(fs); f2 = pick(fs); f3 = pick(fs);
          A = pick(SPECIAL) + 360 * R(0, 2); B = pick(SPECIAL) + 360 * R(0, 2); C = pick(SPECIAL) + 360 * R(0, 2);
          v1 = exact(f1, A); v2 = exact(f2, B); v3 = exact(f3, C);
        } while (!v1 || !v2 || !v3 || (f1 === f2 && A % 360 === B % 360));
        const sgn = pick([1, -1]);
        const total = vadd(vadd(v1, v2), sgn > 0 ? v3 : vneg(v3));
        near(vnum(total), Math[f1](RAD(A)) + Math[f2](RAD(B)) + sgn * Math[f3](RAD(C)), 'sum');
        return { q: r`$${FN_TEX[f1]}\ ${A}^\circ+${FN_TEX[f2]}\ ${B}^\circ${sgn > 0 ? '+' : '-'}${FN_TEX[f3]}\ ${C}^\circ$ 의 값을 구하시오.`,
          a: sol([r`$${FN_TEX[f1]}\ ${A}^\circ=${vtex(v1)}$, $${FN_TEX[f2]}\ ${B}^\circ=${vtex(v2)}$, $${FN_TEX[f3]}\ ${C}^\circ=${vtex(v3)}$`, r`세 값을 더하고 빼면 $${vtex(total)}$`], vtex(total)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const a = pick([p, q]), b = a === p ? q : p;
        const sx = pick([1, -1]), sy = pick([1, -1]);
        const neg = sx < 0 && sy < 0 ? false : true;
        // P(a t, b t) 의 부호를 t 로 조절: t>0 이면 같은 사분면 부호, t<0 이면 반대
        const tneg = pick([true, false]);
        const X = tneg ? -a : a, Y = tneg ? -b : b, t = tneg ? '\\lt0' : '\\gt0';
        const fn = pick(['sin', 'cos', 'tan']);
        const th = Math.atan2(Y, X);
        const val = fn === 'sin' ? F(Y, c) : fn === 'cos' ? F(X, c) : F(Y, X);
        near(fnum(val), Math[fn](th), fn);
        return { q: r`$t${t}$ 일 때, 점 $P(${a}t,\ ${b}t)$ 를 지나는 동경이 나타내는 각 $\theta$ 에 대하여 $${FN_TEX[fn]}\theta$ 의 값을 구하시오.`,
          a: sol([r`$t${t}$ 이므로 $P$ 의 좌표의 부호는 ${tneg ? '$x\\lt0,\\ y\\lt0$' : '$x\\gt0,\\ y\\gt0$'} 입니다.`, r`$r=\sqrt{(${a}t)^{2}+(${b}t)^{2}}=${c}|t|=${tneg ? '-' + c + 't' : c + 't'}$`, fn === 'sin' ? r`$\sin\theta=\dfrac{${b}t}{${tneg ? '-' + c + 't' : c + 't'}}$` : fn === 'cos' ? r`$\cos\theta=\dfrac{${a}t}{${tneg ? '-' + c + 't' : c + 't'}}$` : r`$\tan\theta=\dfrac{${b}t}{${a}t}$`], ftex(val)) };
      },
      () => {
        const q = R(1, 4);
        const prods = shuffle(['sc', 'st', 'ct']).slice(0, 2);       // sc→tan 부호, st→cos 부호, ct→sin 부호
        const signOf = { sc: SIGN[q].tan, st: SIGN[q].cos, ct: SIGN[q].sin };
        const nm = { sc: '\\sin\\theta\\cos\\theta', st: '\\sin\\theta\\tan\\theta', ct: '\\cos\\theta\\tan\\theta' };
        const cond = prods.map(k => `${nm[k]} ${signOf[k] > 0 ? '\\gt' : '\\lt'} 0`).join(',\\ ');
        const poss = [1, 2, 3, 4].filter(Q => prods.every(k => (k === 'sc' ? SIGN[Q].tan : k === 'st' ? SIGN[Q].cos : SIGN[Q].sin) === signOf[k]));
        if (poss.length !== 1) throw new Error('unique');
        return { q: r`$${cond}$ 일 때, $\theta$ 는 제 몇 사분면의 각인지 구하시오.`,
          a: sol([r`$\sin\theta\cos\theta$ 의 부호는 $\tan\theta$ 의 부호와, $\sin\theta\tan\theta=\dfrac{\sin^{2}\theta}{\cos\theta}$ 의 부호는 $\cos\theta$ 의 부호와, $\cos\theta\tan\theta=\sin\theta$ 의 부호와 같습니다.`, r`두 조건을 만족하는 사분면은 ${quadName(q)}`], quadName(q), true) };
      },
    ],
  };

  /* ========== 2. 삼각함수 사이의 관계 ========== */
  const QTXT = { 1: '제 1 사분면', 2: '제 2 사분면', 3: '제 3 사분면', 4: '제 4 사분면' };
  window.GEN.trigf[2] = {
    1: [
      () => {
        const [p, q, c] = pick(TRI);
        const a = pick([p, q]), b = a === p ? q : p;
        const Q = R(1, 4);
        const s = F(SIGN[Q].sin * a, c);                          // sin
        const co = F(SIGN[Q].cos * b, c);
        const ask = pick(['cos', 'tan']);
        const th = Math.atan2(fnum(s), fnum(co));
        near(fnum(s) ** 2 + fnum(co) ** 2, 1, 'pyth');
        const ans = ask === 'cos' ? co : fdiv(s, co);
        near(fnum(ans), Math[ask](th), ask);
        return { q: r`$\theta$ 가 ${QTXT[Q]}의 각이고 $\sin\theta=${ftex(s)}$ 일 때, $${FN_TEX[ask]}\theta$ 의 값을 구하시오.`,
          a: sol([r`$\sin^{2}\theta+\cos^{2}\theta=1$ 에서 $\cos^{2}\theta=1-\left(${ftex(s)}\right)^{2}=${ftex(fmul(co, co))}$`, r`${QTXT[Q]}에서 $\cos\theta$ 는 ${SIGN[Q].cos > 0 ? '양수' : '음수'}이므로 $\cos\theta=${ftex(co)}$`, ask === 'tan' ? r`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}=${ftex(ans)}$` : r`따라서 $\cos\theta=${ftex(co)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const a = pick([p, q]), b = a === p ? q : p;
        const Q = R(1, 4);
        const co = F(SIGN[Q].cos * a, c), s = F(SIGN[Q].sin * b, c);
        const ask = pick(['sin', 'tan']);
        const th = Math.atan2(fnum(s), fnum(co));
        const ans = ask === 'sin' ? s : fdiv(s, co);
        near(fnum(ans), Math[ask](th), ask);
        return { q: r`$\theta$ 가 ${QTXT[Q]}의 각이고 $\cos\theta=${ftex(co)}$ 일 때, $${FN_TEX[ask]}\theta$ 의 값을 구하시오.`,
          a: sol([r`$\sin^{2}\theta=1-\cos^{2}\theta=${ftex(fmul(s, s))}$`, r`${QTXT[Q]}에서 $\sin\theta$ 는 ${SIGN[Q].sin > 0 ? '양수' : '음수'}이므로 $\sin\theta=${ftex(s)}$`, ask === 'tan' ? r`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}=${ftex(ans)}$` : r`따라서 $\sin\theta=${ftex(s)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const Q = R(1, 4);
        const s = F(SIGN[Q].sin * p, c), co = F(SIGN[Q].cos * q, c);
        const t = fdiv(s, co);
        return { q: r`$\theta$ 가 ${QTXT[Q]}의 각이고 $\tan\theta=${ftex(t)}$ 일 때, $\sin\theta$ 의 값을 구하시오.`,
          a: sol([r`$1+\tan^{2}\theta=\dfrac{1}{\cos^{2}\theta}$ 이므로 $\cos^{2}\theta=\dfrac{1}{1+\left(${ftex(t)}\right)^{2}}=${ftex(fmul(co, co))}$`, r`${QTXT[Q]}에서 $\cos\theta=${ftex(co)}$`, r`$\sin\theta=\tan\theta\cos\theta=${ftex(s)}$`], ftex(s)) };
      },
    ],
    2: [
      () => {
        const [p, q, c] = pick(TRI);
        const k = F(p + q, c), sc = F(p * q, c * c);
        near((fnum(k) ** 2 - 1) / 2, fnum(sc), 'sc');
        return { q: r`$0\lt\theta\lt\dfrac{\pi}{2}$ 이고 $\sin\theta+\cos\theta=${ftex(k)}$ 일 때, $\sin\theta\cos\theta$ 의 값을 구하시오.`,
          a: sol([r`양변을 제곱하면 $\sin^{2}\theta+2\sin\theta\cos\theta+\cos^{2}\theta=${ftex(fmul(k, k))}$`, r`$1+2\sin\theta\cos\theta=${ftex(fmul(k, k))}$`, r`$\sin\theta\cos\theta=${ftex(sc)}$`], ftex(sc)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const sc = F(p * q, c * c), ans = fsub(one, fmul(F(2), sc));
        near(fnum(ans), (p - q) ** 2 / (c * c), 'sq');
        return { q: r`$\sin\theta\cos\theta=${ftex(sc)}$ 일 때, $(\sin\theta-\cos\theta)^{2}$ 의 값을 구하시오.`,
          a: sol([r`$(\sin\theta-\cos\theta)^{2}=\sin^{2}\theta+\cos^{2}\theta-2\sin\theta\cos\theta=1-2\sin\theta\cos\theta$`, r`$=1-2\times${ftex(sc)}=${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const t = pick([2, 3, 4, 5, -2, -3, -4]), u = pick([1, 2, 3]), w = pick([1, 2, 3]);
        // (u sin + cos)/(sin - w cos)?  t = tanθ 를 이용: (u t + 1)/(t - w)
        const num = F(u * t + 1), den = t - w;
        if (den === 0) throw new Error('den');
        const ans = fdiv(num, F(den));
        const th = Math.atan(t);
        near(fnum(ans), (u * Math.sin(th) + Math.cos(th)) / (Math.sin(th) - w * Math.cos(th)), 'frac');
        return { q: r`$\tan\theta=${t}$ 일 때, $\dfrac{${u === 1 ? '' : u}\sin\theta+\cos\theta}{\sin\theta${w === 1 ? '-' : '-' + w}\cos\theta}$ 의 값을 구하시오.`,
          a: sol([r`분자와 분모를 $\cos\theta$ 로 나누면 $\dfrac{${u === 1 ? '' : u}\tan\theta+1}{\tan\theta-${w}}$`, r`$\tan\theta=${t}$ 를 넣으면 $\dfrac{${u * t + 1}}{${den}}=${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const s = F(p, c), co = F(q, c);
        const theta = Math.atan2(p, q);
        const terms = [
          ['\\sin(\\pi-\\theta)', s, Math.sin(Math.PI - theta)], ['\\sin(\\pi+\\theta)', F(-p, c), Math.sin(Math.PI + theta)],
          ['\\sin\\left(\\dfrac{\\pi}{2}-\\theta\\right)', co, Math.sin(Math.PI / 2 - theta)], ['\\cos(\\pi-\\theta)', F(-q, c), Math.cos(Math.PI - theta)],
          ['\\cos(-\\theta)', co, Math.cos(-theta)], ['\\cos\\left(\\dfrac{\\pi}{2}-\\theta\\right)', s, Math.cos(Math.PI / 2 - theta)],
          ['\\sin(-\\theta)', F(-p, c), Math.sin(-theta)], ['\\cos(\\pi+\\theta)', F(-q, c), Math.cos(Math.PI + theta)],
        ];
        const t = pick(terms);
        near(fnum(t[1]), t[2], 'conv');
        return { q: r`$0\lt\theta\lt\dfrac{\pi}{2}$ 이고 $\sin\theta=${ftex(s)}$ 일 때, $${t[0]}$ 의 값을 구하시오.`,
          a: sol([r`$\cos^{2}\theta=1-\sin^{2}\theta$ 이고 $\theta$ 는 제 1 사분면의 각이므로 $\cos\theta=${ftex(co)}$`, r`삼각함수의 각 변환 공식을 쓰면 $${t[0]}=${ftex(t[1])}$`], ftex(t[1])) };
      },
    ],
    3: [
      () => {
        const [p, q, c] = pick(TRI);
        const k = F(p - q, c), sc = F(p * q, c * c);
        const ans = fmul(k, fadd(one, sc));
        near(fnum(ans), (p ** 3 - q ** 3) / c ** 3, 'cube');
        near(fnum(sc), (1 - fnum(k) ** 2) / 2, 'sc');
        return { q: r`$\sin\theta-\cos\theta=${ftex(k)}$ 일 때, $\sin^{3}\theta-\cos^{3}\theta$ 의 값을 구하시오. (단, $0\lt\theta\lt\dfrac{\pi}{2}$)`,
          a: sol([r`양변을 제곱하면 $1-2\sin\theta\cos\theta=${ftex(fmul(k, k))}$ 이므로 $\sin\theta\cos\theta=${ftex(sc)}$`, r`$\sin^{3}\theta-\cos^{3}\theta=(\sin\theta-\cos\theta)(\sin^{2}\theta+\sin\theta\cos\theta+\cos^{2}\theta)=(\sin\theta-\cos\theta)(1+\sin\theta\cos\theta)$`, r`$=${ftex(k)}\times${ftex(fadd(one, sc))}=${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const kk = F(c * c, p * q);                               // tanθ + 1/tanθ
        const ans = F(c * c + 2 * p * q, c * c);                 // (sin+cos)^2
        near(fnum(kk), Math.tan(Math.atan2(p, q)) + 1 / Math.tan(Math.atan2(p, q)), 'k');
        return { q: r`$0\lt\theta\lt\dfrac{\pi}{2}$ 이고 $\tan\theta+\dfrac{1}{\tan\theta}=${ftex(kk)}$ 일 때, $(\sin\theta+\cos\theta)^{2}$ 의 값을 구하시오.`,
          a: sol([r`$\tan\theta+\dfrac{1}{\tan\theta}=\dfrac{\sin^{2}\theta+\cos^{2}\theta}{\sin\theta\cos\theta}=\dfrac{1}{\sin\theta\cos\theta}$ 이므로 $\sin\theta\cos\theta=${ftex(F(p * q, c * c))}$`, r`$(\sin\theta+\cos\theta)^{2}=1+2\sin\theta\cos\theta=${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const s = F(p, c), co = F(q, c), th = Math.atan2(p, q);
        const A = [['\\sin(\\pi+\\theta)', F(-p, c), Math.sin(Math.PI + th)], ['\\cos\\left(\\dfrac{\\pi}{2}+\\theta\\right)', F(-p, c), Math.cos(Math.PI / 2 + th)],
          ['\\sin(\\pi-\\theta)', s, Math.sin(Math.PI - th)], ['\\cos(\\pi-\\theta)', F(-q, c), Math.cos(Math.PI - th)],
          ['\\sin\\left(\\dfrac{\\pi}{2}-\\theta\\right)', co, Math.sin(Math.PI / 2 - th)], ['\\cos(-\\theta)', co, Math.cos(-th)]];
        const [t1, t2] = shuffle(A).slice(0, 2);
        const sg = pick([1, -1]);
        const ans = sg > 0 ? fadd(t1[1], t2[1]) : fsub(t1[1], t2[1]);
        near(fnum(ans), t1[2] + sg * t2[2], 'conv2');
        return { q: r`$0\lt\theta\lt\dfrac{\pi}{2}$ 이고 $\sin\theta=${ftex(s)}$ 일 때, $${t1[0]}${sg > 0 ? '+' : '-'}${t2[0]}$ 의 값을 구하시오.`,
          a: sol([r`$\cos\theta=\sqrt{1-\sin^{2}\theta}=${ftex(co)}$`, r`$${t1[0]}=${ftex(t1[1])}$, $${t2[0]}=${ftex(t2[1])}$`, r`$${ftex(t1[1])}${sg > 0 ? '+' : '-'}\left(${ftex(t2[1])}\right)=${ftex(ans)}$`], ftex(ans)) };
      },
      () => {
        const [p, q, c] = pick(TRI);
        const Q = pick([2, 3, 4]);
        const s = F(SIGN[Q].sin * p, c), co = F(SIGN[Q].cos * q, c);
        const t = fdiv(s, co);
        const ans = fadd(s, co);
        return { q: r`$\theta$ 가 ${QTXT[Q]}의 각이고 $\tan\theta=${ftex(t)}$ 일 때, $\sin\theta+\cos\theta$ 의 값을 구하시오.`,
          a: sol([r`$\cos^{2}\theta=\dfrac{1}{1+\tan^{2}\theta}=${ftex(fmul(co, co))}$`, r`${QTXT[Q]}에서 $\cos\theta=${ftex(co)}$, $\sin\theta=\tan\theta\cos\theta=${ftex(s)}$`, r`$\sin\theta+\cos\theta=${ftex(ans)}$`], ftex(ans)) };
      },
    ],
  };

  /* ========== 3. 삼각함수의 그래프 ========== */
  const bTex = b => b.d === 1 ? (b.n === 1 ? '' : `${b.n}`) : `\\frac{${b.n}}{${b.d}}`;
  const perTex = (num, b) => { const f = fdiv(F(num), b); return piT(f.n, f.d); };       // num·π / b
  const sgnCoef = a => a === 1 ? '' : a === -1 ? '-' : `${a}`;
  const fnT3 = (a, bx, d, fn) => `y=${sgnCoef(a)}${FN_TEX[fn]}\\left(${bx}\\right)${d === 0 ? '' : (d > 0 ? '+' + d : d)}`;
  window.GEN.trigf[3] = {
    1: [
      () => {
        const a = pick([1, 2, 3, 4, 5, -1, -2, -3]), b = pick([F(1), F(2), F(3), F(4), F(1, 2), F(1, 3)]), d = pick([0, 1, -1, 2, -2, 3]);
        const fn = pick(['sin', 'cos']);
        const ask = pick(['T', 'M', 'm']);
        const T = perTex(2, b), M = abs(a) + d, m = -abs(a) + d;
        const ans = ask === 'T' ? T : ask === 'M' ? `${M}` : `${m}`;
        return { q: r`함수 $${fnT3(a, bTex(b) + 'x', d, fn)}$ 의 ${ask === 'T' ? '주기' : ask === 'M' ? '최댓값' : '최솟값'}을 구하시오.`,
          a: sol([r`$y=a${FN_TEX[fn]}(bx)+d$ 꼴에서 주기는 $\dfrac{2\pi}{|b|}$, 최댓값은 $|a|+d$, 최솟값은 $-|a|+d$ 입니다.`, r`여기서 $a=${a}$, $b=${ftex(b)}$, $d=${d}$ 이므로 ${ask === 'T' ? `주기는 $${T}$` : ask === 'M' ? `최댓값은 $${M}$` : `최솟값은 $${m}$`}`], ans) };
      },
      () => {
        const a = pick([1, 2, 3, 4, -1, -2, -3]), b = pick([F(1), F(2), F(3), F(4), F(1, 2), F(2, 3)]), d = pick([0, 1, -1, 2, -2]);
        const ask = pick(['T', 'M', 'm']);
        const T = perTex(1, b);
        const ans = ask === 'T' ? T : 'none';
        return { q: r`함수 $${fnT3(a, bTex(b) + 'x', d, 'tan')}$ 의 주기를 구하시오.`,
          a: sol([r`$y=a\tan(bx)+d$ 의 주기는 $\dfrac{\pi}{|b|}$ 입니다.`, r`$b=${ftex(b)}$ 이므로 주기는 $${T}$`], T) };
      },
      () => {
        const a = R(1, 4), p = pick([1, 2, 3, -1, -2]), q = pick([0, 1, -1, 2, -2]);
        const fn = pick(['sin', 'cos']);
        const ask = pick(['T', 'M']);
        const fx = p >= 0 ? `x-${p}` : `x+${-p}`;
        return { q: r`함수 $y=${a === 1 ? '' : a}${FN_TEX[fn]}(${fx})${q === 0 ? '' : (q > 0 ? '+' + q : q)}$ 의 ${ask === 'T' ? '주기' : '최댓값'}을 구하시오.`,
          a: sol([r`$x$ 축 방향으로 $${p}$ 만큼, $y$ 축 방향으로 $${q}$ 만큼 평행이동한 그래프이므로 주기와 진폭은 변하지 않습니다.`, ask === 'T' ? r`주기는 $2\pi$` : r`최댓값은 $${a}+(${q})=${a + q}$`], ask === 'T' ? '2\\pi' : `${a + q}`) };
      },
    ],
    2: [
      () => {
        const a = pick([2, 3, 4, -2, -3]), b = pick([2, 3, 4]), c = pick([1, -1, 2, -2]), d = pick([0, 1, -1, 2]);
        const fn = pick(['sin', 'cos']);
        const bx = `${b}x${c > 0 ? '+' : ''}${c === 1 ? '' : c === -1 ? '-' : c}${''}`;
        const exprT = `${b}x${c > 0 ? '+' + c : c}`;
        const ask = pick(['sum', 'T', 'M']);
        const T = perTex(2, F(b)), M = abs(a) + d, m = -abs(a) + d;
        return { q: r`함수 $y=${a}${FN_TEX[fn]}(${exprT})${d === 0 ? '' : (d > 0 ? '+' + d : d)}$ 의 ${ask === 'sum' ? '최댓값과 최솟값의 합' : ask === 'T' ? '주기' : '최댓값'}을 구하시오.`,
          a: sol([r`주기는 $\dfrac{2\pi}{${b}}=${T}$, 최댓값은 $|${a}|+(${d})=${M}$, 최솟값은 $-|${a}|+(${d})=${m}$`], ask === 'sum' ? `${M + m}` : ask === 'T' ? T : `${M}`) };
      },
      () => {
        const a = pick([1, 2, 3, 4, -1, -2, -3]), d = pick([0, 1, -1, 2]);
        const fn = pick(['sin', 'cos']);
        const bb = pick([1, 2, 3, 4]);
        let deg;
        do { deg = pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]); } while (exact(fn, deg) === null);
        const xDeg = deg / bb;
        const v = exact(fn, deg);
        const tot = vadd([F(0), F(0), F(0)], v.map(x => fmul(x, F(a)))); tot[0] = fadd(tot[0], F(d));
        near(vnum(tot), a * Math[fn](RAD(xDeg * bb)) + d, 'fx');
        return { q: r`함수 $f(x)=${sgnCoef(a)}${FN_TEX[fn]}\,${bb === 1 ? 'x' : bb + 'x'}${d === 0 ? '' : (d > 0 ? '+' + d : d)}$ 에 대하여 $f\left(${piDeg(xDeg)}\right)$ 의 값을 구하시오.`,
          a: sol([r`$${bb === 1 ? 'x' : bb + 'x'}=${bb === 1 ? '' : bb + '\\times'}${piDeg(xDeg)}=${piDeg(deg)}$ 이므로`, r`$f=${sgnCoef(a)}${FN_TEX[fn]}\,${piDeg(deg)}${d === 0 ? '' : (d > 0 ? '+' + d : d)}=${vtex(tot)}$`], vtex(tot)) };
      },
      () => {
        const a = R(1, 5), b = R(1, 4), c = R(-3, 3);
        const M = a + c, m = -a + c;
        const ask = pick(['abc', 'a+b+c', 'a·b']);
        const T = perTex(2, F(b));
        const ans = a + b + c;
        return { q: r`함수 $y=a\sin bx+c\ (a\gt0,\ b\gt0)$ 의 최댓값이 $${M}$, 최솟값이 $${m}$, 주기가 $${T}$ 일 때, $a+b+c$ 의 값을 구하시오.`,
          a: sol([r`$a=\dfrac{\text{최댓값}-\text{최솟값}}{2}=\dfrac{${M}-(${m})}{2}=${a}$, $c=\dfrac{\text{최댓값}+\text{최솟값}}{2}=${c}$`, r`주기가 $\dfrac{2\pi}{b}=${T}$ 이므로 $b=${b}$`, r`$a+b+c=${ans}$`], `${ans}`) };
      },
    ],
    3: [
      () => {
        const a = pick([1, 2, 3, 4]), b = pick([F(1), F(2), F(3), F(1, 2)]), c = pick([0, 1, -1, 2]);
        const fn = pick(['sin', 'cos']);
        const ask = pick(['T', 'M', 'm']);
        const T = perTex(1, b), M = a + c, m = c;
        return { q: r`함수 $y=\left|${a === 1 ? '' : a}${FN_TEX[fn]}\left(${bTex(b)}x\right)\right|${c === 0 ? '' : (c > 0 ? '+' + c : c)}$ 의 ${ask === 'T' ? '주기' : ask === 'M' ? '최댓값' : '최솟값'}을 구하시오.`,
          a: sol([r`절댓값 때문에 $x$ 축 아래쪽 그래프가 위로 접혀 올라가므로 주기가 반으로 줄어 $\dfrac{\pi}{|b|}=${T}$`, r`치역은 $${c}\le y\le ${M}$ 이므로 최댓값은 $${M}$, 최솟값은 $${m}$`], ask === 'T' ? T : ask === 'M' ? `${M}` : `${m}`) };
      },
      () => {
        const pool = [['\\sin 1', Math.sin(1)], ['\\sin 2', Math.sin(2)], ['\\sin 3', Math.sin(3)], ['\\sin 4', Math.sin(4)], ['\\cos 1', Math.cos(1)], ['\\cos 2', Math.cos(2)], ['\\cos 3', Math.cos(3)], ['\\cos 4', Math.cos(4)]];
        const three = shuffle(pool).slice(0, 3);
        const sorted = three.slice().sort((x, y) => x[1] - y[1]);
        for (let i = 0; i < 2; i++) if (sorted[i + 1][1] - sorted[i][1] < 0.02) throw new Error('close');
        return { q: r`세 수 $${three.map(x => x[0]).join(',\\ ')}$ 를 작은 것부터 순서대로 나열하시오. (각의 단위는 라디안)`,
          a: sol([r`$\pi\approx3.14$ 이므로 각 값을 사분면으로 나누어 부호와 크기를 비교합니다.`, `$${sorted.map(x => x[0] + '\\approx' + x[1].toFixed(2)).join(',\\ ')}$`], sorted.map(x => x[0]).join('\\lt ')) };
      },
      () => {
        const b = pick([1, 2, 3, 4]), c = pick([F(1, 6), F(1, 3), F(1, 2), F(2, 3), F(-1, 6), F(-1, 3), F(-1, 2)]);
        // y = tan(bx + cπ) 의 점근선 중 x>0 인 가장 작은 것
        let best = null;
        for (let k = -6; k <= 6; k++) {
          const x = fdiv(fsub(fadd(F(1, 2), F(k)), c), F(b));
          if (x.n > 0 && (!best || fnum(x) < fnum(best))) best = x;
        }
        near(b * Math.PI * fnum(best) + Math.PI * fnum(c), Math.PI / 2 + Math.round((b * fnum(best) + fnum(c) - 0.5)) * Math.PI, 'asym');
        const arg = `${b === 1 ? '' : b}x${c.n > 0 ? '+' : ''}${piT(c.n, c.d)}`;
        return { q: r`함수 $y=\tan\left(${arg}\right)$ 의 그래프의 점근선 중 $x\gt0$ 인 것 가운데 가장 작은 $x$ 의 값을 구하시오.`,
          a: sol([r`점근선은 $${b === 1 ? '' : b}x${c.n > 0 ? '+' : ''}${piT(c.n, c.d)}=\dfrac{\pi}{2}+n\pi\ (n$ 은 정수$)$ 일 때입니다.`, r`$x=\dfrac{1}{${b}}\left(\dfrac{\pi}{2}+n\pi-\left(${piT(c.n, c.d)}\right)\right)$ 에서 $x\gt0$ 이 되는 가장 작은 값은 $x=${piT(best.n, best.d)}$`], piT(best.n, best.d)) };
      },
      () => {
        const a = R(1, 4), b = R(1, 3), cc = pick([F(1, 6), F(1, 3), F(1, 2), F(1, 4)]);
        // y = a sin(b(x - pπ)) 와 평행이동·주기: 주기 2π/b
        const T = perTex(2, F(b));
        const p = cc;
        return { q: r`함수 $f(x)=${a === 1 ? '' : a}\sin\left(${b === 1 ? '' : b}\left(x-${piT(p.n, p.d)}\right)\right)$ 의 주기와 최댓값을 구하시오.`,
          a: sol([r`$x$ 축 방향 평행이동은 주기와 최댓값을 바꾸지 않습니다.`, r`주기는 $\dfrac{2\pi}{${b}}=${T}$, 최댓값은 $${a}$`], `${T},\\ ${a}`) };
      },
    ],
  };

  /* ========== 4. 삼각함수 방정식과 부등식 ========== */
  const polyS = (A, B, C, s) => expr([[A, `${s}^{2}`], [B, s], [C, '']]);
  window.GEN.trigf[4] = {
    1: [
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t, t2] = pick(SV);
        const f = fn === 'sin' ? sinD : cosD;
        const s = solsIn(f, v, 0, 360);
        if (!s.length) throw new Error('none');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${FN_TEX[fn]}\,x=${t}$ 를 푸시오.`,
          a: sol([r`단위원에서 $${FN_TEX[fn]}\,x=${t}$ 를 만족하는 각을 찾습니다.`, r`$x=${listT(s)}$`], `x=${listT(s)}`) };
      },
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t, t2] = pick(SV.filter(s => s[0] !== 0));
        const f = fn === 'sin' ? sinD : cosD;
        const s = solsIn(f, v, 0, 360);
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $2${FN_TEX[fn]}\,x=${t2}$ 의 해를 구하시오.`,
          a: sol([r`양변을 $2$ 로 나누면 $${FN_TEX[fn]}\,x=${t}$`, r`$x=${listT(s)}$`], `x=${listT(s)}`) };
      },
      () => {
        const [v, t] = pick([[1, '1'], [-1, '-1'], [Math.sqrt(3), '\\sqrt{3}'], [-Math.sqrt(3), '-\\sqrt{3}'], [Math.sqrt(3) / 3, '\\frac{\\sqrt{3}}{3}'], [-Math.sqrt(3) / 3, '-\\frac{\\sqrt{3}}{3}']]);
        const s = [];
        for (let d = 0; d < 360; d += 15) if (abs(cosD(d)) > 1e-9 && abs(tanD(d) - v) < 1e-9) s.push(d);
        if (!s.length) throw new Error('none');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $\tan x=${t}$ 를 푸시오.`,
          a: sol([r`$\tan x=${t}$ 이 되는 각은 한 주기($\pi$)마다 하나씩 있습니다.`, r`$x=${listT(s)}$`], `x=${listT(s)}`) };
      },
      () => {
        const fn = pick(['sin', 'cos']);
        const k = pick([-1.5, -1, -0.5, 0, 0.5, 1, 1.5]);
        const kt = k === 0 ? '0' : k === 1.5 ? '\\frac{3}{2}' : k === -1.5 ? '-\\frac{3}{2}' : k === 0.5 ? '\\frac{1}{2}' : k === -0.5 ? '-\\frac{1}{2}' : `${k}`;
        const f = fn === 'sin' ? sinD : cosD;
        const cnt = solsIn(f, k, 0, 360).length;
        const real = abs(k) > 1 ? 0 : (abs(k) === 1 ? 1 : 2);
        if (k === 0) { if (cnt !== 2) throw new Error('cnt0'); } else if (cnt !== real) throw new Error('cnt');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${FN_TEX[fn]}\,x=${kt}$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$y=${FN_TEX[fn]}\,x$ 의 그래프와 직선 $y=${kt}$ 의 교점의 개수를 셉니다.`, r`${abs(k) > 1 ? '$|y|\\le1$ 이므로 교점이 없습니다.' : abs(k) === 1 ? '직선이 최댓값 또는 최솟값에서 접하므로 교점은 1개입니다.' : '교점은 2개입니다.'}`], `${cnt}`, true) };
      },
    ],
    2: [
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t] = pick(SV);
        const f2 = fn === 'sin' ? (d => sinD(2 * d)) : (d => cosD(2 * d));
        const s = solsIn(f2, v, 0, 180);
        if (!s.length) throw new Error('none');
        return { q: r`$0\le x\lt\pi$ 일 때, 방정식 $${FN_TEX[fn]}\,2x=${t}$ 를 푸시오.`,
          a: sol([r`$2x=t$ 로 놓으면 $0\le t\lt2\pi$ 이고 $${FN_TEX[fn]}\,t=${t}$`, r`$t$ 를 구한 뒤 $x=\dfrac{t}{2}$ 로 돌아가면 $x=${listT(s)}$`], `x=${listT(s)}`) };
      },
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t] = pick(SV);
        const sh = pick([30, 45, 60, -30, -45, -60]);
        const f2 = fn === 'sin' ? (d => sinD(d - sh)) : (d => cosD(d - sh));
        const s = solsIn(f2, v, 0, 360);
        if (!s.length) throw new Error('none');
        const arg = `x${sh > 0 ? '-' : '+'}${piDeg(abs(sh))}`;
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${FN_TEX[fn]}\left(${arg}\right)=${t}$ 를 푸시오.`,
          a: sol([r`$t=${arg}$ 로 놓고 $${FN_TEX[fn]}\,t=${t}$ 를 풉니다. 이때 $t$ 의 범위는 $${piDeg(-sh)}\le t\lt${piDeg(360 - sh)}$`, r`구한 $t$ 에 $${piDeg(sh)}$ 를 더해 $x$ 를 구하면 $x=${listT(s)}$`], `x=${listT(s)}`) };
      },
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t] = pick(SVn);
        const op = pick(['>=', '>', '<=', '<']);
        const f = fn === 'sin' ? sinD : cosD;
        const res = ineqSet(f, v, op, 0, 360);
        return { q: r`$0\le x\lt2\pi$ 일 때, 부등식 $${FN_TEX[fn]}\,x${OPT[op]}${t}$ 를 푸시오.`,
          a: sol([r`단위원(또는 그래프)에서 $${FN_TEX[fn]}\,x=${t}$ 의 해를 먼저 구해 경계를 잡습니다.`, r`${fn === 'sin' ? '그래프가 직선 $y=' + t + '$' : '그래프가 직선 $y=' + t + '$'} 보다 ${op === '>=' || op === '>' ? '위' : '아래'}에 있는 $x$ 의 범위를 읽으면`], res.tex) };
      },
      () => {
        const fn = pick(['sin', 'cos']);
        const [v, t] = pick(SVn);
        const op = pick(['>=', '<=']);
        const f2 = fn === 'sin' ? (d => sinD(2 * d)) : (d => cosD(2 * d));
        const res = ineqSet(f2, v, op, 0, 180);
        return { q: r`$0\le x\lt\pi$ 일 때, 부등식 $${FN_TEX[fn]}\,2x${OPT[op]}${t}$ 를 푸시오.`,
          a: sol([r`$2x=t\ (0\le t\lt2\pi)$ 로 놓고 $${FN_TEX[fn]}\,t${OPT[op]}${t}$ 의 해를 구합니다.`, r`$x=\dfrac{t}{2}$ 로 되돌리면`], res.tex) };
      },
    ],
    3: [
      () => {
        const nums = [-2, -1, 0, 1, 2];
        let n1, n2;
        do { n1 = pick(nums); n2 = pick([...nums, 4]); } while (n1 === n2 && Math.random() < 0.7);
        // (2s - n1)(2s - n2) = 4 s^2 - 2(n1+n2) s + n1 n2
        let A = 4, B = -2 * (n1 + n2), C = n1 * n2;
        const g = gcd(gcd(A, abs(B)), abs(C)) || 1;
        A /= g; B /= g; C /= g;
        const fn = pick(['sin', 'cos']);
        const f = fn === 'sin' ? sinD : cosD;
        const roots = [...new Set([n1, n2])].map(n => n / 2).filter(v => abs(v) <= 1);
        let sols = [];
        roots.forEach(v => { sols = sols.concat(solsIn(f, v, 0, 360)); });
        sols = [...new Set(sols)].sort((a, b) => a - b);
        if (!sols.length) throw new Error('none');
        const eq = polyS(A, B, C, FN_TEX[fn] + '\\,x');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${eq}=0$ 을 푸시오.`,
          a: sol([r`$t=${FN_TEX[fn]}\,x$ 로 놓으면 $${polyS(A, B, C, 't')}=0$ 이고 $(2t${n1 === 0 ? '' : (-n1 > 0 ? '+' + -n1 : -n1)})(2t${n2 === 0 ? '' : (-n2 > 0 ? '+' + -n2 : -n2)})=0$ 의 상수배이므로 $t=${ftex(F(n1, 2))}$ 또는 $t=${ftex(F(n2, 2))}$`, r`$-1\le t\le1$ 인 것만 취하여 풀면 $x=${listT(sols)}$`], `x=${listT(sols)}`) };
      },
      () => {
        // a cos^2 x + b sin x + c = 0  (cos^2 = 1 - sin^2)
        const nums = [-2, -1, 0, 1, 2];
        const n1 = pick(nums), n2 = pick([...nums, 3]);
        let A = 4, B = -2 * (n1 + n2), C = n1 * n2;                // 4t^2 - 2(n1+n2) t + n1 n2 (t=sin x)
        const g = gcd(gcd(A, abs(B)), abs(C)) || 1; A /= g; B /= g; C /= g;
        const a = -A, b = B, c = C - a;                            // a(1-t^2)+bt+c = -a t^2 + b t + (a+c)
        const eq = expr([[a, '\\cos^{2}x'], [b, '\\sin x'], [c, '']]);
        const roots = [...new Set([n1, n2])].map(n => n / 2).filter(v => abs(v) <= 1);
        let sols = [];
        roots.forEach(v => { sols = sols.concat(solsIn(sinD, v, 0, 360)); });
        sols = [...new Set(sols)].sort((x, y) => x - y);
        if (!sols.length) throw new Error('none');
        near(a * (1 - 0.25) + b * 0.5 + c, A * (-1) * 0 + (-A * 0.25 + B * 0.5 + C) - 0, 'chk');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${eq}=0$ 을 푸시오.`,
          a: sol([r`$\cos^{2}x=1-\sin^{2}x$ 를 대입하고 $t=\sin x$ 로 놓으면 $${polyS(A, B, C, 't')}=0$`, r`인수분해하여 $t=${ftex(F(n1, 2))}$ 또는 $t=${ftex(F(n2, 2))}$, 이 중 $-1\le t\le1$ 인 값만 씁니다.`, r`$x=${listT(sols)}$`], `x=${listT(sols)}`) };
      },
      () => {
        // y = a cos^2 x + b sin x + c 의 최대·최소 (t = sin x ∈ [-1,1])
        const a = pick([-1, -2, 1, 2]), b = pick([-4, -2, 2, 4, -6, 6]), c = R(-3, 4);
        const A = -a, B = b, C = a + c;
        const vals = [F(A - B + C - 0 * 0), null];
        const ev = t => fadd(fadd(fmul(F(A), fmul(t, t)), fmul(F(B), t)), F(C));
        const cand = [F(-1), F(1)];
        const vert = fdiv(F(-B), F(2 * A));
        if (fnum(vert) >= -1 && fnum(vert) <= 1) cand.push(vert);
        const ys = cand.map(ev);
        const M = ys.reduce((x, y) => fnum(x) >= fnum(y) ? x : y), m = ys.reduce((x, y) => fnum(x) <= fnum(y) ? x : y);
        let bm = -1e9, bn = 1e9;
        for (let d = 0; d < 360; d += 0.25) { const y = a * cosD(d) ** 2 + b * sinD(d) + c; bm = Math.max(bm, y); bn = Math.min(bn, y); }
        if (abs(bm - fnum(M)) > 1e-3 || abs(bn - fnum(m)) > 1e-3) throw new Error('minmax');
        const eq = expr([[a, '\\cos^{2}x'], [b, '\\sin x'], [c, '']]);
        const sum = fadd(M, m);
        return { q: r`함수 $y=${eq}$ 의 최댓값과 최솟값의 합을 구하시오.`,
          a: sol([r`$\cos^{2}x=1-\sin^{2}x$ 이므로 $t=\sin x\ (-1\le t\le1)$ 로 놓으면 $y=${polyS(A, B, C, 't')}$`, r`꼭짓점의 $t$ 좌표는 $${ftex(vert)}$ 이므로 ${fnum(vert) >= -1 && fnum(vert) <= 1 ? '범위 안입니다. 꼭짓점과 양 끝 $t=\\pm1$ 에서의 값을 비교합니다.' : '범위 밖입니다. 양 끝 $t=\\pm1$ 에서의 값을 비교합니다.'}`, r`최댓값 $${ftex(M)}$, 최솟값 $${ftex(m)}$, 합은 $${ftex(sum)}$`], ftex(sum)) };
      },
      () => {
        const nums = [-2, -1, 0, 1, 2];
        const n1 = pick(nums), n2 = pick([...nums, 4]);
        let A = 4, B = -2 * (n1 + n2), C = n1 * n2;
        const g = gcd(gcd(A, abs(B)), abs(C)) || 1; A /= g; B /= g; C /= g;
        const fn = pick(['sin', 'cos']);
        const f = fn === 'sin' ? sinD : cosD;
        const roots = [...new Set([n1, n2])].map(n => n / 2).filter(v => abs(v) <= 1);
        let cnt = 0;
        roots.forEach(v => { cnt += solsIn(f, v, 0, 360).length; });
        if (!cnt) throw new Error('none');
        const eq = polyS(A, B, C, FN_TEX[fn] + '\\,x');
        return { q: r`$0\le x\lt2\pi$ 일 때, 방정식 $${eq}=0$ 의 서로 다른 실근의 개수를 구하시오.`,
          a: sol([r`$t=${FN_TEX[fn]}\,x$ 로 놓고 $${polyS(A, B, C, 't')}=0$ 의 근 중 $-1\le t\le1$ 인 값을 찾습니다: $t=${[...new Set([n1, n2])].map(n => ftex(F(n, 2))).join(',\\ ')}$`, r`각 $t$ 마다 $x$ 의 개수를 세어 더하면 $${cnt}$`], `${cnt}`) };
      },
    ],
  };
})();

/* 고2 대수 · 4. 사인법칙과 코사인법칙 문제 생성기 (GEN.trigrule)
   0 사인법칙  1 코사인법칙  2 삼각형의 넓이  3 활용
   모든 답은 {정수, 분수, 근호} 정확값으로 계산하고, 별도의 부동소수점 계산으로 검산합니다(어긋나면 throw). */
(function () {
  const { r, R, pick, abs, gcd, shuffle, F, fadd, fsub, fmul, fdiv, ftex, sq, sqT, sol } = window.H;

  /* ───────── 정확한 값: c·√m (c 는 유리수) ───────── */
  const rv = (c, m) => ({ c: typeof c === 'number' ? F(c) : c, m: m || 1 });
  const rnum = v => v.c.n / v.c.d * Math.sqrt(v.m);
  const rmul = (a, b) => { const s = sq(a.m * b.m); return { c: fmul(fmul(a.c, b.c), F(s.k)), m: s.m }; };
  const rdiv = (a, b) => { const s = sq(a.m * b.m); return { c: fmul(fdiv(a.c, b.c), F(s.k, b.m)), m: s.m }; };
  const rtex = v => {
    if (v.c.n === 0) return '0';
    if (v.m === 1) return ftex(v.c);
    const neg = v.c.n < 0, n = abs(v.c.n), d = v.c.d, sg = neg ? '-' : '';
    const rad = `\\sqrt{${v.m}}`;
    if (d === 1) return sg + (n === 1 ? rad : `${n}${rad}`);
    return `${sg}\\frac{${n === 1 ? '' : n}${rad}}{${d}}`;
  };
  const chk = (v, num, w) => { if (!(abs(rnum(v) - num) < 1e-9 * Math.max(1, abs(num)))) throw new Error('mismatch ' + w + ': ' + rnum(v) + ' vs ' + num); };
  const eqN = (a, b, w) => { if (Math.abs(a - b) > 1e-9) throw new Error('mismatch ' + w + ': ' + a + ' vs ' + b); };
  const rad = d => d * Math.PI / 180;
  const sinN = d => Math.sin(rad(d)), cosN = d => Math.cos(rad(d));

  /* 특수각의 사인·코사인 */
  const S = { 30: rv(F(1, 2), 1), 45: rv(F(1, 2), 2), 60: rv(F(1, 2), 3), 90: rv(1, 1), 120: rv(F(1, 2), 3), 135: rv(F(1, 2), 2), 150: rv(F(1, 2), 1) };
  const ANG = [30, 45, 60, 90, 120, 135, 150];
  const sinV = d => { const v = S[d]; chk(v, sinN(d), 'sin' + d); return v; };
  const D = d => `${d}^\\circ`;
  const isSqN = n => n >= 0 && Number.isInteger(Math.sqrt(n));
  const rt = n => { const s = sq(n); return rv(s.k, s.m); }; /* √n */

  const nm = { A: 'a', B: 'b', C: 'c' };
  const tri = '(단, $a,\\ b,\\ c$ 는 각각 $\\angle A,\\ \\angle B,\\ \\angle C$ 의 대변의 길이)';

  /* 정수 변 + 각 60°/120° 에서 c 가 정수가 되는 (a,b,C,c) 찾기 */
  const intCos = () => {
    for (let t = 0; t < 400; t++) {
      const a = R(2, 13), b = R(2, 13), C = pick([60, 120]);
      const c2 = C === 60 ? a * a + b * b - a * b : a * a + b * b + a * b;
      if (isSqN(c2) && a !== b) return { a, b, C, c: Math.round(Math.sqrt(c2)) };
    }
    return { a: 3, b: 5, C: 120, c: 7 };
  };
  const cosLaw = (a, b, C) => a * a + b * b - 2 * a * b * cosN(C);

  /* 정수 넓이 삼각형 목록 */
  const HERON = [[13, 14, 15], [5, 5, 6], [5, 12, 13], [9, 10, 17], [8, 15, 17], [10, 13, 13], [7, 15, 20], [6, 25, 29], [17, 17, 16], [3, 4, 5], [6, 8, 10], [9, 12, 15], [10, 10, 12], [13, 13, 24], [20, 21, 29]];
  const heron = (a, b, c) => {
    const s2 = a + b + c; /* 2s */
    const v = s2 * (s2 - 2 * a) * (s2 - 2 * b) * (s2 - 2 * c); /* 16 S² */
    const q = Math.round(Math.sqrt(v));
    if (q * q !== v || q % 4 !== 0) throw new Error('heron non-integer');
    return q / 4;
  };

  window.GEN = window.GEN || {};
  window.GEN.trigrule = [];

  /* ═════════════ 0. 사인법칙 ═════════════ */
  const sinFindSide = () => {
    for (let t = 0; t < 100; t++) {
      const A = pick(ANG), B = pick(ANG);
      if (A + B >= 180 || A === B) continue;
      const a = R(2, 12);
      const b = rdiv(rmul(rv(a), sinV(B)), sinV(A));
      chk(b, a * sinN(B) / sinN(A), 'b');
      return { q: r`삼각형 $ABC$ 에서 $\angle A=${D(A)}$, $\angle B=${D(B)}$, $a=${a}$ 일 때, $b$ 의 값을 구하시오. ${tri}`,
        a: sol([r`사인법칙: $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$`, r`$b=\dfrac{a\sin B}{\sin A}=\dfrac{${a}\times\sin ${D(B)}}{\sin ${D(A)}}$`, r`$\sin ${D(A)}=${rtex(sinV(A))},\ \sin ${D(B)}=${rtex(sinV(B))}$ 이므로 $b=${rtex(b)}$`], rtex(b)) };
    }
    return null;
  };
  const sinFindSide2 = () => {
    for (let t = 0; t < 100; t++) {
      const [x, y] = shuffle(['A', 'B', 'C']).slice(0, 2);
      const X = pick(ANG), Y = pick(ANG);
      if (X + Y >= 180 || X === Y) continue;
      const len = R(2, 12);
      const ans = rdiv(rmul(rv(len), sinV(Y)), sinV(X));
      chk(ans, len * sinN(Y) / sinN(X), 'side2');
      return { q: r`삼각형 $ABC$ 에서 $\angle ${x}=${D(X)}$, $\angle ${y}=${D(Y)}$, $${nm[x]}=${len}$ 일 때, $${nm[y]}$ 의 값을 구하시오. ${tri}`,
        a: sol([r`사인법칙: $\dfrac{${nm[x]}}{\sin ${x}}=\dfrac{${nm[y]}}{\sin ${y}}$`, r`$${nm[y]}=\dfrac{${len}\sin ${D(Y)}}{\sin ${D(X)}}=\dfrac{${len}\times ${rtex(sinV(Y))}}{${rtex(sinV(X))}}$`], rtex(ans)) };
    }
    return null;
  };
  const sinChord = () => {
    const A = pick(ANG), Rr = R(1, 9);
    const a = rmul(rv(2 * Rr), sinV(A));
    chk(a, 2 * Rr * sinN(A), 'chord');
    return { q: r`외접원의 반지름의 길이가 $${Rr}$ 인 삼각형 $ABC$ 에서 $\angle A=${D(A)}$ 일 때, $a$ 의 값을 구하시오. ${tri}`,
      a: sol([r`사인법칙: $\dfrac{a}{\sin A}=2R$ 이므로 $a=2R\sin A$`, r`$a=2\times${Rr}\times\sin ${D(A)}=${2 * Rr}\times ${rtex(sinV(A))}$`], rtex(a)) };
  };
  const sinR = () => {
    const A = pick(ANG), a = R(2, 14);
    const Rv = rdiv(rv(a), rmul(rv(2), sinV(A)));
    chk(Rv, a / (2 * sinN(A)), 'R');
    return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $\angle A=${D(A)}$ 일 때, 외접원의 반지름의 길이 $R$ 을 구하시오. ${tri}`,
      a: sol([r`사인법칙: $\dfrac{a}{\sin A}=2R$`, r`$2R=\dfrac{${a}}{\sin ${D(A)}}=\dfrac{${a}}{${rtex(sinV(A))}}$`, r`$R=\dfrac{${a}}{2\sin ${D(A)}}=${rtex(Rv)}$`], `R=${rtex(Rv)}`) };
  };
  const sinFindAngle = () => {
    for (let t = 0; t < 100; t++) {
      const A = pick([30, 45, 60]), B = pick([30, 45, 60]);
      if (A === B) continue;
      const k = R(1, 6);
      const a = rv(k * 6), b = rdiv(rmul(a, sinV(B)), sinV(A));
      chk(b, 6 * k * sinN(B) / sinN(A), 'b-ang');
      const sB = rdiv(rmul(b, sinV(A)), a); /* 되돌려서 sin B 확인 */
      chk(sB, sinN(B), 'sinB');
      return { q: r`삼각형 $ABC$ 에서 $\angle A=${D(A)}$, $a=${6 * k}$, $b=${rtex(b)}$ 이고 $\angle B$ 가 예각일 때, $\angle B$ 의 크기를 구하시오. ${tri}`,
        a: sol([r`사인법칙: $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$ 에서 $\sin B=\dfrac{b\sin A}{a}$`, r`$\sin B=\dfrac{${rtex(b)}\times ${rtex(sinV(A))}}{${6 * k}}=${rtex(sB)}$`, r`$\angle B$ 는 예각이므로 $\angle B=${D(B)}$`], D(B)) };
    }
    return null;
  };
  const sinRatio = () => {
    for (let t = 0; t < 100; t++) {
      const p = R(2, 7), q = R(2, 7);
      if (p === q || gcd(p, q) !== 1) continue;
      const k = R(1, 6), a = p * k, b = q * k;
      return { q: r`삼각형 $ABC$ 에서 $\sin A:\sin B=${p}:${q}$ 이고 $a=${a}$ 일 때, $b$ 의 값을 구하시오. ${tri}`,
        a: sol([r`사인법칙에 의해 $a:b=\sin A:\sin B=${p}:${q}$`, r`$${a}:b=${p}:${q}$ 이므로 $b=\dfrac{${a}\times ${q}}{${p}}=${b}$`], `${b}`) };
    }
    return null;
  };
  const sinAnglesRatio = () => {
    const sets = [[30, 60, 90], [30, 30, 120], [45, 45, 90], [30, 120, 30], [60, 30, 90], [90, 30, 60], [45, 90, 45], [120, 30, 30], [90, 60, 30], [60, 90, 30]];
    const ang = pick(sets), g = ang.reduce((x, y) => gcd(x, y), 180);
    const ratio = ang.map(x => x / g);
    const vals = ang.map(sinV), mi = vals.reduce((m, v) => rnum(v) < rnum(m) ? v : m, vals[0]);
    const out = vals.map((v, i) => { const q = rdiv(v, mi); chk(q, sinN(ang[i]) / rnum(mi), 'ratio'); return q; });
    return { q: r`삼각형 $ABC$ 에서 $\angle A:\angle B:\angle C=${ratio.join(':')}$ 일 때, $a:b:c$ 를 가장 간단한 비로 나타내시오. ${tri}`,
      a: sol([r`세 각의 크기는 $${D(ang[0])},\ ${D(ang[1])},\ ${D(ang[2])}$`, r`사인법칙에 의해 $a:b:c=\sin A:\sin B:\sin C=${vals.map(rtex).join(':')}$`, r`가장 작은 값으로 나누면 $${out.map(rtex).join(':')}$`], out.map(rtex).join(':')) };
  };
  const sinPerim = () => {
    for (let t = 0; t < 100; t++) {
      const p = R(1, 9), q = R(1, 9), s = R(1, 9);
      if (new Set([p, q, s]).size < 2) continue;
      const tot = p + q + s, k = R(1, 5), L = tot * k;
      const who = pick(['a', 'b', 'c']), val = (who === 'a' ? p : who === 'b' ? q : s) * k;
      return { q: r`삼각형 $ABC$ 에서 $\sin A:\sin B:\sin C=${p}:${q}:${s}$ 이고 세 변의 길이의 합이 $${L}$ 일 때, $${who}$ 의 값을 구하시오. ${tri}`,
        a: sol([r`사인법칙에 의해 $a:b:c=${p}:${q}:${s}$`, r`$a=${p}t,\ b=${q}t,\ c=${s}t$ 로 놓으면 $a+b+c=${tot}t=${L}$ 이므로 $t=${k}$`, r`$${who}=${val}$`], `${val}`) };
    }
    return null;
  };
  const sinSumR = () => {
    for (let t = 0; t < 100; t++) {
      const Rr = R(2, 9), den = 2 * Rr, L = R(3, 40);
      const s = F(L, den);
      if (s.d === 1) continue;
      return { q: r`외접원의 반지름의 길이가 $${Rr}$ 이고 세 변의 길이의 합이 $${L}$ 인 삼각형 $ABC$ 에서 $\sin A+\sin B+\sin C$ 의 값을 구하시오.`,
        a: sol([r`사인법칙: $a=2R\sin A,\ b=2R\sin B,\ c=2R\sin C$`, r`$a+b+c=2R(\sin A+\sin B+\sin C)$ 이므로 $${L}=${den}(\sin A+\sin B+\sin C)$`, r`$\sin A+\sin B+\sin C=${ftex(s)}$`], ftex(s)) };
    }
    return null;
  };
  const sinCount = () => {
    for (let t = 0; t < 200; t++) {
      const A = pick([30, 45, 60]), a = R(2, 10), b = R(2, 14);
      const s = b * sinN(A) / a;
      let cnt, why;
      if (s > 1 + 1e-9) { cnt = 0; why = r`$\sin B=\dfrac{b\sin A}{a}>1$ 이 되어 $B$ 가 존재하지 않습니다.`; }
      else if (abs(s - 1) < 1e-9) { cnt = 1; why = r`$\sin B=1$ 이므로 $B=90^\circ$ 한 가지입니다.`; }
      else {
        const B1 = Math.asin(s) * 180 / Math.PI, B2 = 180 - B1;
        const ok1 = A + B1 < 180 - 1e-9, ok2 = A + B2 < 180 - 1e-9;
        cnt = (ok1 ? 1 : 0) + (ok2 ? 1 : 0);
        why = cnt === 2 ? r`$B$ 가 예각(${B1.toFixed(1)}°)과 둔각(${B2.toFixed(1)}°) 모두 가능하고, 둘 다 $A+B\lt 180^\circ$ 이므로 삼각형이 2개입니다.`
          : r`$B$ 의 후보는 예각 ${B1.toFixed(1)}° 뿐이고, 둔각 ${B2.toFixed(1)}° 는 $A+B\ge 180^\circ$ 가 되어 안 됩니다.`;
      }
      if (cnt === 0 && t < 100) continue; /* 0개인 경우는 가끔만 */
      return { q: r`$\angle A=${D(A)}$, $a=${a}$, $b=${b}$ 인 삼각형 $ABC$ 는 모양이 몇 가지로 정해지는지(개수) 구하시오.`,
        a: sol([r`사인법칙에서 $\sin B=\dfrac{b\sin A}{a}=\dfrac{${b}\sin ${D(A)}}{${a}}\approx ${s.toFixed(3)}$`, why], `${cnt}개`, true) };
    }
    return null;
  };

  window.GEN.trigrule[0] = {
    1: [sinFindSide, sinFindSide2, sinChord, sinR],
    2: [sinR, sinFindAngle, sinRatio, sinChord, sinFindSide],
    3: [sinAnglesRatio, sinPerim, sinSumR, sinCount, sinFindAngle]
  };

  /* ═════════════ 1. 코사인법칙 ═════════════ */
  const cosFindC = () => {
    const { a, b, C, c } = intCos();
    eqN(c * c, cosLaw(a, b, C), 'c');
    const sgn = C === 60 ? '-' : '+';
    return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $\angle C=${D(C)}$ 일 때, $c$ 의 값을 구하시오. ${tri}`,
      a: sol([r`코사인법칙: $c^{2}=a^{2}+b^{2}-2ab\cos C$`, r`$c^{2}=${a * a}+${b * b}-2\times${a}\times${b}\times\cos ${D(C)}=${a * a + b * b}${sgn}${a * b}=${c * c}$`], `${c}`) };
  };
  const cosFindCsqrt = () => {
    for (let t = 0; t < 100; t++) {
      const a = R(2, 12), b = R(2, 12), C = pick([60, 120, 90]);
      const c2 = C === 60 ? a * a + b * b - a * b : C === 120 ? a * a + b * b + a * b : a * a + b * b;
      if (isSqN(c2)) continue;
      eqN(c2, cosLaw(a, b, C), 'c2');
      const mid = C === 90 ? `${a * a}+${b * b}` : `${a * a}+${b * b}${C === 60 ? '-' : '+'}${a * b}`;
      return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $\angle C=${D(C)}$ 일 때, $c$ 의 값을 구하시오. ${tri}`,
        a: sol([r`코사인법칙: $c^{2}=a^{2}+b^{2}-2ab\cos C$ (여기서 $\cos ${D(C)}=${C === 60 ? '\\frac{1}{2}' : C === 120 ? '-\\frac{1}{2}' : '0'}$)`, r`$c^{2}=${mid}=${c2}$`, r`$c\gt 0$ 이므로 $c=${sqT(c2)}$`], sqT(c2)) };
    }
    return null;
  };
  const cosFromSides = () => {
    for (let t = 0; t < 100; t++) {
      const a = R(3, 12), b = R(3, 12), c = R(3, 12);
      if (a + b <= c || b + c <= a || a + c <= b) continue;
      const which = pick(['A', 'B', 'C']);
      const [x, y, z] = which === 'A' ? [a, b, c] : which === 'B' ? [b, a, c] : [c, a, b];
      const f = F(y * y + z * z - x * x, 2 * y * z);
      eqN(f.n / f.d, (y * y + z * z - x * x) / (2 * y * z), 'cos');
      const nmX = { A: 'a', B: 'b', C: 'c' }[which];
      const [ny, nz] = which === 'A' ? ['b', 'c'] : which === 'B' ? ['a', 'c'] : ['a', 'b'];
      return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $c=${c}$ 일 때, $\cos ${which}$ 의 값을 구하시오. ${tri}`,
        a: sol([r`코사인법칙: $\cos ${which}=\dfrac{${ny}^{2}+${nz}^{2}-${nmX}^{2}}{2${ny}${nz}}$`, r`$\cos ${which}=\dfrac{${y * y}+${z * z}-${x * x}}{2\times${y}\times${z}}=\dfrac{${y * y + z * z - x * x}}{${2 * y * z}}$`], ftex(f)) };
    }
    return null;
  };
  const cosRadical = () => {
    const C = pick([45, 135, 30, 150]);
    const k = R(1, 5), b = R(1, 9);
    const isEight = C === 45 || C === 135; /* 45/135: a=k√2, 30/150: a=k√3 */
    const mm = isEight ? 2 : 3;
    const cross = isEight ? 2 * k * b : 3 * k * b;
    const plus = (C === 135 || C === 150);
    const c2 = mm * k * k + b * b + (plus ? cross : -cross);
    const a = k * Math.sqrt(mm);
    eqN(c2, a * a + b * b - 2 * a * b * cosN(C), 'cosRad');
    const sa = `${k === 1 ? '' : k}\\sqrt{${mm}}`;
    const cs = { 45: '\\frac{\\sqrt{2}}{2}', 135: '-\\frac{\\sqrt{2}}{2}', 30: '\\frac{\\sqrt{3}}{2}', 150: '-\\frac{\\sqrt{3}}{2}' }[C];
    return { q: r`삼각형 $ABC$ 에서 $a=${sa}$, $b=${b}$, $\angle C=${D(C)}$ 일 때, $c$ 의 값을 구하시오. ${tri}`,
      a: sol([r`코사인법칙: $c^{2}=a^{2}+b^{2}-2ab\cos C$, $\cos ${D(C)}=${cs}$`, r`$c^{2}=${mm * k * k}+${b * b}-2\times${sa}\times${b}\times\left(${cs}\right)=${mm * k * k + b * b}${plus ? '+' : '-'}${cross}=${c2}$`, r`$c\gt 0$ 이므로 $c=${sqT(c2)}$`], sqT(c2)) };
  };
  const cosAngle = () => {
    const { a, b, C, c } = intCos();
    const f = F(a * a + b * b - c * c, 2 * a * b);
    eqN(f.n / f.d, cosN(C), 'cosC');
    return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $c=${c}$ 일 때, $\angle C$ 의 크기를 구하시오. ${tri}`,
      a: sol([r`$\cos C=\dfrac{a^{2}+b^{2}-c^{2}}{2ab}=\dfrac{${a * a}+${b * b}-${c * c}}{2\times${a}\times${b}}=${ftex(f)}$`, r`$0^\circ\lt C\lt 180^\circ$ 이므로 $\angle C=${D(C)}$`], D(C)) };
  };
  const cosGivenCos = () => {
    for (let t = 0; t < 200; t++) {
      const a = R(2, 12), b = R(2, 12), cf = pick([F(1, 3), F(-1, 3), F(1, 4), F(-1, 4), F(2, 3), F(-2, 3), F(1, 8), F(3, 4), F(-1, 2), F(1, 2), F(5, 8)]);
      const v = fsub(F(a * a + b * b), fmul(F(2 * a * b), cf));
      if (v.d !== 1 || v.n <= 0) continue;
      eqN(v.n, a * a + b * b - 2 * a * b * cf.n / cf.d, 'cg');
      return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $\cos C=${ftex(cf)}$ 일 때, $c$ 의 값을 구하시오. ${tri}`,
        a: sol([r`$c^{2}=a^{2}+b^{2}-2ab\cos C=${a * a}+${b * b}-2\times${a}\times${b}\times\left(${ftex(cf)}\right)=${v.n}$`], sqT(v.n)) };
    }
    return null;
  };
  const cosAcute = () => {
    for (let t = 0; t < 100; t++) {
      const a = R(2, 9), b = R(a + 1, 12);
      const lo = b * b - a * a, hi = a * a + b * b;
      const num = Math.sqrt(lo), numHi = Math.sqrt(hi);
      if (num <= b - a + 1e-9 || numHi >= a + b) continue;
      return { q: r`세 변의 길이가 $${a}$, $${b}$, $x$ ($x\gt 0$) 인 삼각형이 예각삼각형이 되도록 하는 $x$ 의 값의 범위를 구하시오.`,
        a: sol([r`삼각형이 되려면 $${b - a}\lt x\lt ${a + b}$`, r`$x$ 가 가장 긴 변일 때 예각: $x^{2}\lt ${a * a}+${b * b}=${hi}$ → $x\lt ${sqT(hi)}$`, r`$${b}$ 가 가장 긴 변일 때 예각: $${b * b}\lt ${a * a}+x^{2}$ → $x\gt ${sqT(lo)}$`, r`세 조건을 모두 만족하는 범위: $${sqT(lo)}\lt x\lt ${sqT(hi)}$`], `${sqT(lo)}\\lt x\\lt ${sqT(hi)}`) };
    }
    return null;
  };
  const cosType = () => {
    for (let t = 0; t < 100; t++) {
      const k = R(1, 3), base = pick([[3, 4, 5], [5, 12, 13], [6, 8, 9], [4, 5, 6], [5, 6, 10], [4, 6, 7], [7, 8, 10], [5, 7, 8], [2, 3, 4], [6, 7, 12]]);
      const s = base.map(x => x * k).sort((x, y) => x - y);
      if (s[0] + s[1] <= s[2]) continue;
      const l = s[2] * s[2], o = s[0] * s[0] + s[1] * s[1];
      const ans = l === o ? '직각삼각형' : l < o ? '예각삼각형' : '둔각삼각형';
      return { q: r`세 변의 길이가 $${shuffle(s).join(',\\ ')}$ 인 삼각형은 예각삼각형, 직각삼각형, 둔각삼각형 중 어느 것인지 구하시오.`,
        a: sol([r`가장 긴 변은 $${s[2]}$ 이므로 $${s[2]}^{2}=${l}$, 나머지 두 변의 제곱의 합은 $${s[0]}^{2}+${s[1]}^{2}=${o}$`, r`$\cos$ (가장 큰 각) 의 부호는 $${o}-${l}=${o - l}$ 의 부호와 같습니다.`], ans, true) };
    }
    return null;
  };
  const cosMedian = () => {
    for (let t = 0; t < 600; t++) {
      const a = 2 * R(2, 8), b = R(3, 16), c = R(3, 16);
      if (a >= b + c || b >= a + c || c >= a + b) continue;
      const m2 = (2 * b * b + 2 * c * c - a * a) / 4;
      if (!Number.isInteger(m2) || !isSqN(m2) || m2 === 0) continue;
      const m = Math.round(Math.sqrt(m2));
      /* 독립 검산: 좌표로 계산 */
      const bx = -a / 2, cxx = a / 2, px = (b * b - c * c) / (2 * a) * -1; /* A 의 x 좌표: AB=c,AC=b */
      const Ax = (c * c - b * b) / (2 * (-a)) * -1; void bx; void cxx; void px; void Ax;
      const Ax2 = (c * c - b * b) / (2 * a) * 1; /* B(-a/2,0), C(a/2,0): AB²-AC² = 2a x */
      const Ay2 = c * c - (Ax2 + a / 2) * (Ax2 + a / 2);
      eqN(Ax2 * Ax2 + Ay2, m2, 'median');
      return { q: r`삼각형 $ABC$ 에서 $\overline{AB}=${c}$, $\overline{AC}=${b}$, $\overline{BC}=${a}$ 이고 $M$ 이 $\overline{BC}$ 의 중점일 때, $\overline{AM}$ 의 길이를 구하시오.`,
        a: sol([r`$\angle AMB=\theta$ 라 하면 $\angle AMC=180^\circ-\theta$. 두 삼각형 $ABM$, $ACM$ 에 코사인법칙을 쓰면`, r`$${c * c}=m^{2}+${a * a / 4}-${a}m\cos\theta,\quad ${b * b}=m^{2}+${a * a / 4}+${a}m\cos\theta$ ($m=\overline{AM}$)`, r`두 식을 더하면 $${b * b + c * c}=2m^{2}+${a * a / 2}$ 이므로 $m^{2}=${m2}$`], `${m}`) };
    }
    return null;
  };
  const cosCyc = () => {
    for (let t = 0; t < 300; t++) {
      const th = pick([60, 120]);
      const x = R(2, 9), a = R(2, 9), b = R(2, 9), c = R(2, 9);
      /* 사각형 ABCD 원에 내접: ∠A=θ, ∠C=180−θ. BD² = a²+b²−2ab cosθ = c²+x²−2cx cos(180−θ) */
      const lhs = a * a + b * b - 2 * a * b * cosN(th);
      const rhs = c * c + x * x + 2 * c * x * cosN(th);
      if (abs(lhs - rhs) > 1e-9) continue;
      if (a === b) continue;
      const sg = th === 60 ? '-' : '+', sg2 = th === 60 ? '+' : '-';
      return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $\overline{AB}=${a}$, $\overline{AD}=${b}$, $\overline{BC}=${c}$, $\angle A=${D(th)}$ 일 때, $\overline{CD}$ 의 길이를 구하시오.`,
        a: sol([r`내접사각형이므로 $\angle C=180^\circ-\angle A=${D(180 - th)}$`, r`$\triangle ABD$: $\overline{BD}^{2}=${a * a}+${b * b}${sg}${a * b}=${a * a + b * b + (th === 60 ? -a * b : a * b)}$`, r`$\triangle CBD$ ($\overline{CD}=x$): $\overline{BD}^{2}=${c * c}+x^{2}${sg2}${c}x$`, r`두 식에서 $x^{2}${sg2}${c}x${(a * a + b * b + (th === 60 ? -a * b : a * b)) - c * c > 0 ? '-' : '+'}${abs((a * a + b * b + (th === 60 ? -a * b : a * b)) - c * c)}=0$ 의 양수 해는 $x=${x}$`], `${x}`) };
    }
    return null;
  };
  /* cosCyc 는 해가 드물 수 있어 정수 해를 먼저 고르는 방식으로 다시 정의 */
  const cosCyc2 = () => {
    for (let t = 0; t < 600; t++) {
      const th = pick([60, 120]);
      const a = R(2, 9), b = R(2, 9), c = R(2, 9), x = R(2, 9);
      const bd2a = th === 60 ? a * a + b * b - a * b : a * a + b * b + a * b;
      const bd2b = th === 60 ? c * c + x * x + c * x : c * c + x * x - c * x;
      if (bd2a !== bd2b || a === b || a === c) continue;
      eqN(bd2a, cosLaw(a, b, th), 'bd'); eqN(bd2b, c * c + x * x - 2 * c * x * cosN(180 - th), 'bd2');
      const sg = th === 60 ? '-' : '+', sg2 = th === 60 ? '+' : '-';
      return { q: r`원에 내접하는 사각형 $ABCD$ 에서 $\overline{AB}=${a}$, $\overline{AD}=${b}$, $\overline{BC}=${c}$, $\angle A=${D(th)}$ 일 때, $\overline{CD}$ 의 길이를 구하시오.`,
        a: sol([r`내접사각형이므로 $\angle C=180^\circ-\angle A=${D(180 - th)}$`, r`$\triangle ABD$: $\overline{BD}^{2}=${a * a}+${b * b}${sg}${a * b}=${bd2a}$`, r`$\triangle CBD$ ($\overline{CD}=x$): $\overline{BD}^{2}=${c * c}+x^{2}${sg2}${c}x$`, r`$${c * c}+x^{2}${sg2}${c}x=${bd2a}$ 를 풀면 $x=${x}$ ($x\gt 0$)`], `${x}`) };
    }
    return null;
  };

  window.GEN.trigrule[1] = {
    1: [cosFindC, cosFindCsqrt, cosFromSides],
    2: [cosRadical, cosAngle, cosGivenCos, cosFromSides, cosFindCsqrt],
    3: [cosAcute, cosType, cosMedian, cosCyc2, cosRadical]
  };
  void cosCyc;

  /* ═════════════ 2. 삼각형의 넓이 ═════════════ */
  const areaTwoSides = () => {
    const C = pick(ANG), a = R(2, 14), b = R(2, 14);
    const v = rmul(rv(F(a * b, 2)), sinV(C));
    chk(v, a * b / 2 * sinN(C), 'area');
    return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, $\angle C=${D(C)}$ 일 때, 삼각형의 넓이를 구하시오. ${tri}`,
      a: sol([r`$S=\dfrac{1}{2}ab\sin C=\dfrac{1}{2}\times${a}\times${b}\times\sin ${D(C)}$`, r`$\sin ${D(C)}=${rtex(sinV(C))}$ 이므로 $S=${rtex(v)}$`], rtex(v)) };
  };
  const areaFindSide = () => {
    for (let t = 0; t < 100; t++) {
      const C = pick([30, 45, 60, 90, 120, 135, 150]), a = R(2, 12), b = R(2, 12);
      const Sv = rmul(rv(F(a * b, 2)), sinV(C));
      chk(Sv, a * b / 2 * sinN(C), 'areaS');
      return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $\angle C=${D(C)}$ 이고 넓이가 $${rtex(Sv)}$ 일 때, $b$ 의 값을 구하시오. ${tri}`,
        a: sol([r`$S=\dfrac{1}{2}ab\sin C$ 에서 $${rtex(Sv)}=\dfrac{1}{2}\times${a}\times b\times${rtex(sinV(C))}$`, r`$b=\dfrac{2S}{a\sin C}=${b}$`], `${b}`) };
    }
    return null;
  };
  const areaFindAngle = () => {
    for (let t = 0; t < 100; t++) {
      const C = pick([30, 45, 60]), a = R(2, 12), b = R(2, 12);
      const Sv = rmul(rv(F(a * b, 2)), sinV(C));
      const sC = rdiv(rmul(rv(2), Sv), rv(a * b));
      chk(sC, sinN(C), 'sinC');
      return { q: r`삼각형 $ABC$ 에서 $a=${a}$, $b=${b}$, 넓이가 $${rtex(Sv)}$ 이고 $\angle C$ 가 예각일 때, $\angle C$ 의 크기를 구하시오. ${tri}`,
        a: sol([r`$S=\dfrac{1}{2}ab\sin C$ 에서 $\sin C=\dfrac{2S}{ab}=\dfrac{2\times${rtex(Sv)}}{${a * b}}=${rtex(sC)}$`, r`$\angle C$ 는 예각이므로 $\angle C=${D(C)}$`], D(C)) };
    }
    return null;
  };
  const areaPara = () => {
    const th = pick([30, 45, 60, 90, 120, 135, 150]), a = R(2, 12), b = R(2, 12);
    const v = rmul(rv(a * b), sinV(th));
    chk(v, a * b * sinN(th), 'para');
    return { q: r`이웃하는 두 변의 길이가 $${a}$, $${b}$ 이고 그 끼인각의 크기가 $${D(th)}$ 인 평행사변형의 넓이를 구하시오.`,
      a: sol([r`평행사변형의 넓이는 삼각형 넓이의 2배이므로 $S=ab\sin\theta$`, r`$S=${a}\times${b}\times\sin ${D(th)}=${a * b}\times ${rtex(sinV(th))}$`], rtex(v)) };
  };
  const areaQuad = () => {
    const th = pick([30, 45, 60, 90, 120, 135, 150]), p = R(3, 14), q = R(3, 14);
    const v = rmul(rv(F(p * q, 2)), sinV(th));
    chk(v, p * q / 2 * sinN(th), 'quad');
    return { q: r`두 대각선의 길이가 $${p}$, $${q}$ 이고 두 대각선이 이루는 각의 크기가 $${D(th)}$ 인 사각형의 넓이를 구하시오.`,
      a: sol([r`사각형의 넓이 $S=\dfrac{1}{2}pq\sin\theta$`, r`$S=\dfrac{1}{2}\times${p}\times${q}\times\sin ${D(th)}$`], rtex(v)) };
  };
  const areaHeron = () => {
    const t = pick(HERON), [a, b, c] = shuffle(t);
    const Sv = heron(a, b, c);
    const s = (a + b + c) / 2;
    const alt = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    eqN(alt, Sv, 'heron');
    return { q: r`세 변의 길이가 $${a}$, $${b}$, $${c}$ 인 삼각형의 넓이를 구하시오.`,
      a: sol([r`$s=\dfrac{a+b+c}{2}=${ftex(F(a + b + c, 2))}$ 이므로 헤론의 공식에서 $S=\sqrt{s(s-a)(s-b)(s-c)}$`, r`$S=\sqrt{${ftex(F(a + b + c, 2))}\times${ftex(F(b + c - a, 2))}\times${ftex(F(a + c - b, 2))}\times${ftex(F(a + b - c, 2))}}=${Sv}$`], `${Sv}`) };
  };
  const areaHeronRad = () => {
    for (let t = 0; t < 100; t++) {
      const a = R(3, 11), b = R(3, 11), c = R(3, 11);
      if (a + b <= c || b + c <= a || a + c <= b) continue;
      const s2 = a + b + c, v16 = s2 * (s2 - 2 * a) * (s2 - 2 * b) * (s2 - 2 * c);
      if (v16 <= 0 || isSqN(v16)) continue;
      const q = sq(v16); /* S = √v16 / 4 = k√m / 4 */
      const Sv = rv(F(q.k, 4), q.m);
      chk(Sv, Math.sqrt(v16) / 4, 'heronRad');
      return { q: r`세 변의 길이가 $${a}$, $${b}$, $${c}$ 인 삼각형의 넓이를 구하시오.`,
        a: sol([r`$2s=${s2}$ 이므로 $16S^{2}=(a+b+c)(-a+b+c)(a-b+c)(a+b-c)=${s2}\times${s2 - 2 * a}\times${s2 - 2 * b}\times${s2 - 2 * c}=${v16}$`, r`$S=\dfrac{\sqrt{${v16}}}{4}=${rtex(Sv)}$`], rtex(Sv)) };
    }
    return null;
  };
  const areaIn = () => {
    const t = pick(HERON), [a, b, c] = shuffle(t), Sv = heron(a, b, c), s = F(a + b + c, 2);
    const rr = fdiv(F(Sv), s);
    eqN(rr.n / rr.d, Sv / ((a + b + c) / 2), 'r');
    return { q: r`세 변의 길이가 $${a}$, $${b}$, $${c}$ 인 삼각형의 내접원의 반지름의 길이를 구하시오.`,
      a: sol([r`헤론의 공식으로 넓이 $S=${Sv}$, $s=${ftex(s)}$`, r`$S=rs$ 이므로 $r=\dfrac{S}{s}=\dfrac{${Sv}}{${ftex(s)}}=${ftex(rr)}$`], ftex(rr)) };
  };
  const areaCirc = () => {
    const t = pick(HERON), [a, b, c] = shuffle(t), Sv = heron(a, b, c);
    const Rr = F(a * b * c, 4 * Sv);
    eqN(Rr.n / Rr.d, a * b * c / (4 * Sv), 'R');
    return { q: r`세 변의 길이가 $${a}$, $${b}$, $${c}$ 인 삼각형의 외접원의 반지름의 길이를 구하시오.`,
      a: sol([r`헤론의 공식으로 넓이 $S=${Sv}$`, r`$S=\dfrac{abc}{4R}$ 이므로 $R=\dfrac{abc}{4S}=\dfrac{${a * b * c}}{${4 * Sv}}=${ftex(Rr)}$`], ftex(Rr)) };
  };
  const areaPoly = () => {
    const n = pick([3, 4, 6, 8, 12]), Rr = R(1, 9), th = 360 / n;
    const v = rmul(rv(F(n * Rr * Rr, 2)), th === 360 ? rv(1) : sinV(th));
    chk(v, n / 2 * Rr * Rr * sinN(th), 'poly');
    return { q: r`반지름의 길이가 $${Rr}$ 인 원에 내접하는 정${n}각형의 넓이를 구하시오.`,
      a: sol([r`중심과 이웃한 두 꼭짓점을 이으면 합동인 이등변삼각형 ${n}개로 나뉘고, 꼭지각은 $\dfrac{360^\circ}{${n}}=${D(th)}$`, r`$S=${n}\times\dfrac{1}{2}\times${Rr}\times${Rr}\times\sin ${D(th)}=${ftex(F(n * Rr * Rr, 2))}\times ${rtex(sinV(th))}$`], rtex(v)) };
  };
  const areaTwoTri = () => {
    for (let t = 0; t < 100; t++) {
      const th = pick([30, 45, 60, 120, 135, 150]), a = R(2, 12), b = R(2, 12), x = R(2, 12);
      if (a === b) continue;
      const sNew = rmul(rv(F(a * x, 2)), sinV(th));
      chk(sNew, a * x / 2 * sinN(th), 'two');
      /* 이등변삼각형 ABC (AB=AC=a), 꼭지각 th, 넓이를 두 번 이용하는 유형 대신: AB=a, AC=b, 각 A=th, 넓이가 S 일 때 높이 */
      const Sv = rmul(rv(F(a * b, 2)), sinV(th));
      const h = rdiv(rmul(rv(2), Sv), rv(b)); /* AC 를 밑변으로 한 B 에서의 높이 = 2S/b */
      chk(h, a * sinN(th), 'height');
      return { q: r`삼각형 $ABC$ 에서 $\overline{AB}=${a}$, $\overline{AC}=${b}$, $\angle A=${D(th)}$ 일 때, 꼭짓점 $B$ 에서 변 $AC$ 에 내린 수선의 길이를 구하시오.`,
        a: sol([r`삼각형의 넓이 $S=\dfrac{1}{2}\times${a}\times${b}\times\sin ${D(th)}=${rtex(Sv)}$`, r`$S=\dfrac{1}{2}\times\overline{AC}\times h$ 이므로 $h=\dfrac{2S}{${b}}=${rtex(h)}$`], rtex(h)) };
    }
    return null;
  };

  window.GEN.trigrule[2] = {
    1: [areaTwoSides, areaFindSide, areaPara],
    2: [areaHeron, areaQuad, areaFindAngle, areaPara, areaTwoSides, areaHeronRad],
    3: [areaIn, areaCirc, areaPoly, areaTwoTri, areaHeronRad]
  };

  /* ═════════════ 3. 사인·코사인법칙의 활용 ═════════════ */
  const useTower1 = () => {
    const k = R(1, 12), d = 2 * k;
    const h = rv(F(d, 2), 3);
    eqN(rnum(h), d / (1 / Math.tan(rad(30)) - 1 / Math.tan(rad(60))), 'tower1');
    return { q: r`평지 위의 한 직선 위에 있는 두 지점 $A$, $B$ 에서 탑의 꼭대기를 올려다본 각의 크기가 각각 $30^\circ$, $60^\circ$ 이다. $\overline{AB}=${d}\text{ m}$ 일 때, 탑의 높이를 구하시오. (단, 두 지점과 탑의 밑은 한 직선 위에 있고 $B$ 가 탑에 더 가깝다.)`,
      a: sol([r`꼭대기를 $T$ 라 하면 $\angle TAB=30^\circ$, $\angle TBA=180^\circ-60^\circ=120^\circ$ 이므로 $\angle ATB=30^\circ$`, r`삼각형 $ATB$ 는 이등변삼각형이므로 $\overline{BT}=\overline{AB}=${d}$`, r`높이 $=\overline{BT}\sin 60^\circ=${d}\times\dfrac{\sqrt{3}}{2}$`], `${rtex(h)}\\text{ m}`) };
  };
  const useSym = () => {
    const sets = [[30, 30, 120], [45, 45, 90], [60, 60, 60], [30, 60, 90], [60, 30, 90], [30, 120, 30], [120, 30, 30], [45, 90, 45], [90, 45, 45]];
    const [A, B, P] = pick(sets), d = R(2, 14);
    const pa = rdiv(rmul(rv(d), sinV(B)), sinV(P)), pb = rdiv(rmul(rv(d), sinV(A)), sinV(P));
    const wantA = pick([true, false]);
    const want = wantA ? pa : pb;
    chk(want, d * sinN(wantA ? B : A) / sinN(P), 'sym');
    return { q: r`강 건너편의 한 지점 $P$ 가 있다. 이쪽 강가의 두 지점 $A$, $B$ 사이의 거리가 $${d}\text{ m}$ 이고 $\angle PAB=${D(A)}$, $\angle PBA=${D(B)}$ 일 때, $\overline{P${wantA ? 'A' : 'B'}}$ 의 길이를 구하시오.`,
      a: sol([r`$\angle APB=180^\circ-${D(A)}-${D(B)}=${D(P)}$`, r`사인법칙: $\dfrac{\overline{AB}}{\sin ${D(P)}}=\dfrac{\overline{P${wantA ? 'A' : 'B'}}}{\sin ${D(wantA ? B : A)}}$`, r`$\overline{P${wantA ? 'A' : 'B'}}=${rtex(want)}\text{ m}$`], `${rtex(want)}\\text{ m}`) };
  };
  const usePond = () => {
    const { a, b, C, c } = intCos();
    eqN(c * c, cosLaw(a, b, C), 'pond');
    return { q: r`연못의 양쪽 끝 $P$, $Q$ 사이의 거리를 직접 잴 수 없어서, 연못 밖의 한 지점 $O$ 에서 $\overline{OP}=${a}\text{ m}$, $\overline{OQ}=${b}\text{ m}$, $\angle POQ=${D(C)}$ 를 측정했다. $\overline{PQ}$ 의 길이를 구하시오.`,
      a: sol([r`코사인법칙: $\overline{PQ}^{2}=${a}^{2}+${b}^{2}-2\times${a}\times${b}\times\cos ${D(C)}$`, r`$\overline{PQ}^{2}=${a * a + b * b}${C === 60 ? '-' : '+'}${a * b}=${c * c}$`], `${c}\\text{ m}`) };
  };
  const useWalk = () => {
    for (let t = 0; t < 400; t++) {
      const v1 = R(2, 9), v2 = R(2, 9), tm = R(1, 6), th = pick([60, 90, 120]);
      if (v1 === v2) continue;
      const x = v1 * tm, y = v2 * tm;
      const d2 = th === 60 ? x * x + y * y - x * y : th === 90 ? x * x + y * y : x * x + y * y + x * y;
      if (!isSqN(d2)) continue;
      eqN(d2, cosLaw(x, y, th), 'walk');
      const d = Math.round(Math.sqrt(d2));
      return { q: r`두 사람 $A$, $B$ 가 같은 지점에서 동시에 출발하여 서로 $${D(th)}$ 의 각을 이루는 두 직선 방향으로 각각 분속 $${v1}\text{ m}$, $${v2}\text{ m}$ 로 걸어간다. 출발한 지 $${tm}$ 분 후 두 사람 사이의 거리를 구하시오.`,
        a: sol([r`$${tm}$ 분 후 이동 거리는 $${x}\text{ m}$, $${y}\text{ m}$`, r`코사인법칙: $d^{2}=${x}^{2}+${y}^{2}-2\times${x}\times${y}\times\cos ${D(th)}=${d2}$`], `${d}\\text{ m}`) };
    }
    return null;
  };
  const useTower2 = () => {
    const k = R(1, 12), d = 2 * k, mode = pick([0, 1]);
    const [al, be] = mode === 0 ? [30, 45] : [45, 60];
    const num = d / (1 / Math.tan(rad(al)) - 1 / Math.tan(rad(be)));
    const exact = mode === 0 ? `${k === 1 ? '' : k}(\\sqrt{3}+1)` : `${k === 1 ? '' : k}(3+\\sqrt{3})`;
    const val = mode === 0 ? k * (Math.sqrt(3) + 1) : k * (3 + Math.sqrt(3));
    eqN(val, num, 'tower2');
    const steps = mode === 0
      ? [r`탑의 높이를 $h$ 라 하면 탑 밑에서 $A$ 까지 $\dfrac{h}{\tan 30^\circ}=\sqrt{3}h$, $B$ 까지 $\dfrac{h}{\tan 45^\circ}=h$`, r`$\overline{AB}=\sqrt{3}h-h=${d}$ 이므로 $h=\dfrac{${d}}{\sqrt{3}-1}=\dfrac{${d}(\sqrt{3}+1)}{2}$`]
      : [r`탑의 높이를 $h$ 라 하면 탑 밑에서 $A$ 까지 $\dfrac{h}{\tan 45^\circ}=h$, $B$ 까지 $\dfrac{h}{\tan 60^\circ}=\dfrac{\sqrt{3}}{3}h$`, r`$\overline{AB}=h-\dfrac{\sqrt{3}}{3}h=${d}$ 이므로 $h=\dfrac{${d}}{1-\frac{\sqrt{3}}{3}}=\dfrac{${d}\times 3}{3-\sqrt{3}}=\dfrac{${d}\times 3(3+\sqrt{3})}{6}$`];
    return { q: r`평지 위의 한 직선 위에 있는 두 지점 $A$, $B$ ($B$ 가 탑에 더 가깝다)에서 탑의 꼭대기를 올려다본 각의 크기가 각각 $${D(al)}$, $${D(be)}$ 이고 $\overline{AB}=${d}\text{ m}$ 일 때, 탑의 높이를 구하시오.`,
      a: sol(steps, `${exact}\\text{ m}`) };
  };
  const useCircum = () => {
    for (let t = 0; t < 200; t++) {
      const A = pick([60, 120]), b = R(2, 10), c = R(2, 10);
      if (b === c) continue;
      const a2 = A === 60 ? b * b + c * c - b * c : b * b + c * c + b * c;
      const aV = rt(a2);
      const Rv = rdiv(aV, rmul(rv(2), sinV(A)));
      chk(Rv, Math.sqrt(a2) / (2 * sinN(A)), 'circum');
      return { q: r`삼각형 $ABC$ 에서 $b=${b}$, $c=${c}$, $\angle A=${D(A)}$ 일 때, 외접원의 반지름의 길이를 구하시오. ${tri}`,
        a: sol([r`코사인법칙: $a^{2}=${b * b}+${c * c}${A === 60 ? '-' : '+'}${b * c}=${a2}$ 이므로 $a=${sqT(a2)}$`, r`사인법칙: $2R=\dfrac{a}{\sin ${D(A)}}=\dfrac{${sqT(a2)}}{${rtex(sinV(A))}}$ 이므로 $R=${rtex(Rv)}$`], rtex(Rv)) };
    }
    return null;
  };
  const useShip = () => {
    for (let t = 0; t < 400; t++) {
      const th = pick([60, 120]), a = R(2, 12), b = R(2, 12);
      if (a === b) continue;
      const c2 = th === 60 ? a * a + b * b - a * b : a * a + b * b + a * b;
      if (!isSqN(c2)) continue;
      const c = Math.round(Math.sqrt(c2));
      const area = rmul(rv(F(a * b, 2)), sinV(th));
      chk(area, a * b / 2 * sinN(th), 'ship');
      const sinB = rdiv(rmul(rv(b), sinV(th)), rv(c));
      chk(sinB, b * sinN(th) / c, 'sinB');
      return { q: r`삼각형 모양의 땅 $ABC$ 에서 $\overline{AB}=${a}\text{ m}$, $\overline{AC}=${b}\text{ m}$, $\angle A=${D(th)}$ 일 때, $\overline{BC}$ 의 길이와 땅의 넓이를 차례로 구하시오.`,
        a: sol([r`코사인법칙: $\overline{BC}^{2}=${a * a}+${b * b}${th === 60 ? '-' : '+'}${a * b}=${c2}$ 이므로 $\overline{BC}=${c}$`, r`넓이 $S=\dfrac{1}{2}\times${a}\times${b}\times\sin ${D(th)}=${rtex(area)}$`], `\\overline{BC}=${c}\\text{ m},\\ S=${rtex(area)}\\text{ m}^{2}`) };
    }
    return null;
  };

  window.GEN.trigrule[3] = {
    1: [useTower1, useSym, usePond],
    2: [usePond, useWalk, useSym, useShip],
    3: [useTower2, useCircum, useWalk, useShip, cosCyc2]
  };
})();
