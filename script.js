document.getElementById('calcBtn').addEventListener('click', () => {
  const weight = parseFloat(document.getElementById('weight').value);
  const targetWeight = parseFloat(document.getElementById('targetWeight').value);
  const height = parseFloat(document.getElementById('height').value);
  const activity = parseFloat(document.getElementById('activity').value);

  if (isNaN(weight) || isNaN(targetWeight) || isNaN(height) || !activity) {
    alert("すべての項目を正しく入力してください。");
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  const bmr = 22 * targetWeight;
  const tdee = bmr * activity;

  const protein = Math.round((tdee * 0.2) / 4);
  const fat = Math.round((tdee * 0.25) / 9);
  const carb = Math.round((tdee * 0.55) / 4);

  document.getElementById('result').innerHTML = `
    <p>BMI：<strong>${bmi}</strong></p>
    <p>目標摂取カロリー：<strong>${Math.round(tdee)} kcal</strong></p>
    <p>たんぱく質：<strong>${protein} g</strong>　脂質：<strong>${fat} g</strong>　炭水化物：<strong>${carb} g</strong></p>
  `;

  updateChart(protein, fat, carb);
  recommendMeal(protein, fat, carb);
});

let chart;
function updateChart(p, f, c) {
  const ctx = document.getElementById('pfcChart').getContext('2d');
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Protein', 'Fat', 'Carb'],
      datasets: [{
        data: [p, f, c],
        backgroundColor: ['#00aaff', '#ffaa00', '#66cc66'],
        borderWidth: 2
      }]
    },
    options: {
      plugins: { legend: { position: 'bottom' } },
      cutout: '70%'
    }
  });
}

/* 🍽 すべてのメニューを統合 */
const mealDatabase = {
  highProtein: [
    { name: "ツナサラダ", img: "https://images.unsplash.com/photo-1604909052743-94e838986d24?q=80&w=2080&auto=format&fit=crop", p: 35, f: 12, c: 8 },
    { name: "サラダチキン", img: "https://as1.ftcdn.net/v2/jpg/04/71/81/48/1000_F_471814804_lyOquBcJ7PPYTaLJGRqmnT036W4bSKxS.jpg", p: 40, f: 5, c: 2 },
    { name: "牛ヒレステーキ", img: "https://images.unsplash.com/photo-1628497622880-896ed64d6034?q=80&w=2070&auto=format&fit=crop", p: 45, f: 8, c: 0 },
    { name: "プロテインパンケーキ", img: "https://images.unsplash.com/photo-1588765907995-47867ce30312?q=80&w=1974&auto=format&fit=crop", p: 25, f: 6, c: 20 }
  ],
  balanced: [
    { name: "鮭のムニエル", img: "https://images.unsplash.com/photo-1707576517985-a2e912cca325?q=80&w=2070&auto=format&fit=crop", p: 30, f: 22, c: 25 },
    { name: "カレーライス", img: "https://images.unsplash.com/photo-1668236534990-73c4ed23043c?q=80&w=2070&auto=format&fit=crop", p: 30, f: 20, c: 60 },
    { name: "煮込みハンバーグ", img: "https://as1.ftcdn.net/v2/jpg/05/68/64/48/1000_F_568644882_XkDofWasRkaICUcQkvQRdXt0lfJjMmYo.jpg", p: 32, f: 18, c: 28 },
    { name: "焼き魚定食", img: "https://as1.ftcdn.net/v2/jpg/03/72/82/98/1000_F_372829898_c7YAjb8smFHeD5nnLZJOJ3KuUiqyR5Ct.jpg", p: 35, f: 18, c: 40 },
    { name: "タコライス", img: "https://as1.ftcdn.net/v2/jpg/03/19/46/54/1000_F_319465404_QWXecCxRhSpNlyvGU9jBg3OvKBHFXwio.jpg", p: 28, f: 15, c: 55 },
    { name: "親子丼", img: "https://as1.ftcdn.net/v2/jpg/02/25/99/48/1000_F_225994882_qZGYolIVXlUMIrkHQ68JAGlGJ0obchYJ.jpg", p: 32, f: 15, c: 55 },
    { name: "味噌汁付き定食", img: "https://as2.ftcdn.net/v2/jpg/03/45/18/41/1000_F_345184184_4ClGvtWtbalhI7x7PKz8ZztOoAltCKF6.jpg", p: 30, f: 15, c: 45 }
  ],
  carb: [
    { name: "うどん", img: "https://as2.ftcdn.net/v2/jpg/01/73/79/89/1000_F_173798904_KeGe3DR2vfD6BFgT68rvIm5D7hrlFdZQ.jpg", p: 10, f: 3, c: 65 },
    { name: "チャーハン", img: "https://as1.ftcdn.net/v2/jpg/04/14/30/28/1000_F_414302806_3gGyX12EpfjPjdCHjyDRTD85fN21gmEa.jpg", p: 15, f: 12, c: 70 },
    { name: "フレンチトースト", img: "https://as2.ftcdn.net/v2/jpg/03/97/41/17/1000_F_397411784_u9iqpzfgrTqDFR1paRAIDolUC3B4kqOU.jpg", p: 18, f: 14, c: 58 },
    { name: "焼きそば", img: "https://as2.ftcdn.net/v2/jpg/02/90/84/17/1000_F_290841710_LU9WD3srr07hC79TRoESTfPalSSI5LNH.jpg", p: 20, f: 9, c: 65 },
    { name: "カルボナーラ", img: "https://as2.ftcdn.net/v2/jpg/04/22/36/21/1000_F_422362135_X8IOtvjB0w86yVjRMyXnQTxB791bgg03.jpg", p: 24, f: 22, c: 55 }
  ],
  light: [
    { name: "雑炊", img: "https://as2.ftcdn.net/v2/jpg/02/54/92/39/1000_F_254923944_5xtLx4JwyNgbbBdccsbOOUD7nJkoOwqK.jpg", p: 18, f: 5, c: 30 },
    { name: "スープボウル", img: "https://as2.ftcdn.net/v2/jpg/04/09/29/05/1000_F_409290545_TQNL7lEpi9mVRkM7Axcxu4U9q9aukmi4.jpg", p: 15, f: 8, c: 25 },
    { name: "野菜スティック＆ディップ", img: "https://images.unsplash.com/photo-1689343118020-21f3655f807a?q=80&w=1974&auto=format&fit=crop", p: 6, f: 4, c: 8 },
    { name: "こんにゃく麺", img: "https://as2.ftcdn.net/v2/jpg/05/28/20/01/1000_F_528200116_fbyexv1yKbnwAtxF09eFPNQIVbn1VA9f.jpg", p: 7, f: 2, c: 10 },
    { name: "オートミールボウル", img: "https://as2.ftcdn.net/v2/jpg/02/09/66/15/1000_F_209661508_RWTfCRdPYLc84I4ErK65N251rCHyKqXc.jpg", p: 15, f: 6, c: 32 },
    { name: "豆腐とわかめの味噌汁", img: "https://as2.ftcdn.net/v2/jpg/03/11/83/47/1000_F_311834770_FPnUgrlLOtLiX6gX7S742ydMhNvkonet.jpg", p: 9, f: 4, c: 6 },
    { name: "トマトスープ", img: "https://as1.ftcdn.net/v2/jpg/03/13/37/04/1000_F_313370458_zjngH8ZmBxeeZgTTGcfgNGd3Zf0HKYoA.jpg", p: 8, f: 4, c: 10 }
  ]
};

function recommendMeal(protein, fat, carb) {
  let category = "balanced";
  if (protein > carb) category = "highProtein";
  else if (carb > protein * 1.5) category = "carb";
  else if (protein < 50 && fat < 40 && carb < 150) category = "light";

  const meals = mealDatabase[category];
  const randomMeal = meals[Math.floor(Math.random() * meals.length)];

  document.getElementById('meal').innerHTML = `
    <h3>おすすめの食事：${randomMeal.name}</h3>
    <img src="${randomMeal.img}" alt="${randomMeal.name}" class="meal-img">
    <p style="margin-top:10px;">P：${randomMeal.p}g　F：${randomMeal.f}g　C：${randomMeal.c}g</p>
  `;
}
