/**
 * ランキングページのHTMLを生成
 * @param {Array} rankings - 今年のランキングデータ
 * @param {Array} timeseriesData - 時系列データ
 * @param {Object|null} lastYearChampion - 前年の1位
 * @param {Array} lastYearSamePeriodRankings - 前年同期間のランキング
 * @param {number} currentYear - 今年
 * @param {number} lastYear - 前年
 * @param {Array} lastYearChampionTimeseries - 前年1位の時系列データ
 * @returns {string}
 */
export function createRankingPage(rankings, timeseriesData, lastYearChampion, lastYearSamePeriodRankings, currentYear, lastYear, lastYearChampionTimeseries) {
  // ユーザー一覧の取得
  const users = [...new Set(timeseriesData.map(d => d.name))];
  
  const scriptContent = `
    // データの準備
    const users = ${JSON.stringify(users)};
    const timeseriesData = ${JSON.stringify(timeseriesData)};
    const lastYearChampionTimeseries = ${JSON.stringify(lastYearChampionTimeseries || [])};
    const lastYearChampion = ${JSON.stringify(lastYearChampion)};
    const currentYear = ${currentYear};
    const lastYear = ${lastYear};

    // 日付をJSTに変換する関数
    function toJSTDate(dateStr) {
      const date = new Date(dateStr);
      return new Date(date.getTime() + (9 * 60 * 60 * 1000)); // UTC+9
    }

    // 1/1からの日数を計算（0始まり）
    function getDayOfYear(date) {
      const year = date.getUTCFullYear();
      const start = new Date(Date.UTC(year, 0, 1));
      return Math.floor((date - start) / (24 * 60 * 60 * 1000));
    }

    // 今日のJST日付を取得
    const todayJST = toJSTDate(new Date());
    const todayDayOfYear = getDayOfYear(todayJST);

    // 1/1から今日までのラベルを生成
    const labels = [];
    for (let i = 0; i <= todayDayOfYear; i++) {
      const d = new Date(Date.UTC(currentYear, 0, 1 + i));
      labels.push(\`\${d.getUTCMonth() + 1}/\${d.getUTCDate()}\`);
    }

    // ユーザーごとに日別の最大カウントを集計
    const userDayData = {};
    users.forEach(user => {
      userDayData[user] = new Array(todayDayOfYear + 1).fill(null);
    });

    timeseriesData.forEach(d => {
      const jstDate = toJSTDate(d.date);
      const dayIndex = getDayOfYear(jstDate);
      if (dayIndex >= 0 && dayIndex <= todayDayOfYear) {
        if (userDayData[d.name][dayIndex] === null || d.yearCount > userDayData[d.name][dayIndex]) {
          userDayData[d.name][dayIndex] = d.yearCount;
        }
      }
    });

    // 前の値で埋める
    users.forEach(user => {
      let lastValue = null;
      for (let i = 0; i <= todayDayOfYear; i++) {
        if (userDayData[user][i] !== null) {
          lastValue = userDayData[user][i];
        } else {
          userDayData[user][i] = lastValue;
        }
      }
    });

    // 前年1位のデータを処理（日付を今年にマッピング）
    let lastYearChampionData = null;
    if (lastYearChampionTimeseries.length > 0 && lastYearChampion) {
      lastYearChampionData = new Array(todayDayOfYear + 1).fill(null);
      lastYearChampionTimeseries.forEach(d => {
        const jstDate = toJSTDate(d.date);
        // 前年の日付から日数を計算（前年の1/1基準）
        const lastYearStart = new Date(Date.UTC(lastYear, 0, 1));
        const dayIndex = Math.floor((jstDate - lastYearStart) / (24 * 60 * 60 * 1000));
        if (dayIndex >= 0 && dayIndex <= todayDayOfYear) {
          if (lastYearChampionData[dayIndex] === null || d.yearCount > lastYearChampionData[dayIndex]) {
            lastYearChampionData[dayIndex] = d.yearCount;
          }
        }
      });
      // 前の値で埋める
      let lastValue = null;
      for (let i = 0; i <= todayDayOfYear; i++) {
        if (lastYearChampionData[i] !== null) {
          lastValue = lastYearChampionData[i];
        } else {
          lastYearChampionData[i] = lastValue;
        }
      }
    }

    // カラーパレット
    const colors = [
      '#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd',
      '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'
    ];

    // データセットの作成
    const datasets = users.map((user, index) => ({
      label: user,
      data: userDayData[user],
      borderColor: colors[index % colors.length],
      tension: 0.4,
      fill: false,
      pointRadius: 0
    }));

    // 前年1位のデータセットを追加
    if (lastYearChampionData && lastYearChampion) {
      datasets.push({
        label: \`\${lastYear}年 \${lastYearChampion.name}\`,
        data: lastYearChampionData,
        borderColor: '#888888',
        borderDash: [5, 5],
        tension: 0.4,
        fill: false,
        pointRadius: 0
      });
    }

    // チャートの作成
    new Chart(document.getElementById('timeChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          tooltip: {
            callbacks: {
              title: (context) => {
                return labels[context[0].dataIndex];
              }
            }
          },
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: '#f0f0f0'
            }
          }
        }
      }
    });
  `;

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>マスターランキング</title>
        <style>
          body {
            font-family: sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }
          .ranking-table {
            width: 100%;
            border-collapse: collapse;
            background-color: white;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
            overflow: hidden;
          }
          .ranking-table th,
          .ranking-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #eee;
          }
          .ranking-table th {
            background-color: #f8f8f8;
            font-weight: bold;
          }
          .ranking-table tr:last-child td {
            border-bottom: none;
          }
          .rank-1, .rank-2, .rank-3 {
            font-weight: bold;
          }
          .rank-1 {
            background-color: #fff5e6;
          }
          .rank-2 {
            background-color: #f8f8f8;
          }
          .rank-3 {
            background-color: #fff8f3;
          }
          .back-button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #00b900;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin-bottom: 20px;
          }
          .user-link {
            color: #00b900;
            text-decoration: none;
          }
          .user-link:hover {
            text-decoration: underline;
          }
          .champion-banner {
            width: 100%;
            padding: 16px 20px;
            background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
            border-radius: 8px;
            text-align: center;
            font-size: 18px;
            color: #333;
            box-shadow: 0 2px 8px rgba(255, 215, 0, 0.3);
          }
          .comparison-title {
            margin-top: 40px;
            font-size: 18px;
            color: #666;
          }
          .comparison-table {
            opacity: 0.8;
          }
          @media (max-width: 480px) {
            .ranking-table th,
            .ranking-table td {
              padding: 8px;
              font-size: 14px;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/" class="back-button">戻る</a>

          ${lastYearChampion ? `
          <div class="champion-banner">
            🏆 ${lastYear}年のマスター: <strong>${lastYearChampion.name}</strong>（${lastYearChampion.count}回）
          </div>
          ` : ''}

          <h1>${currentYear}年 カウントランキング</h1>
          <table class="ranking-table">
            <thead>
              <tr>
                <th>順位</th>
                <th>名前</th>
                <th>カウント数</th>
              </tr>
            </thead>
            <tbody>
              ${rankings.map((user, index) => `
                <tr class="rank-${index + 1}">
                  <td>${index + 1}</td>
                  <td><a href="/user/${user.userId}" class="user-link">${user.name}</a></td>
                  <td>${user.count}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          ${lastYearSamePeriodRankings && lastYearSamePeriodRankings.length > 0 ? `
          <h2 class="comparison-title">${lastYear}年 同期間ランキング（参考）</h2>
          <table class="ranking-table comparison-table">
            <thead>
              <tr>
                <th>順位</th>
                <th>名前</th>
                <th>カウント数</th>
              </tr>
            </thead>
            <tbody>
              ${lastYearSamePeriodRankings.map((user, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td><a href="/user/${user.userId}" class="user-link">${user.name}</a></td>
                  <td>${user.count}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          ` : ''}
        </div>

        <div id="chart-container" class="mt-8" style="height: 400px; width: 100%;">
          <h2 class="text-xl font-bold mb-4">カウント推移</h2>
          <div style="height: 400px; position: relative;">
            <canvas id="timeChart"></canvas>
          </div>
        </div>

        <!-- Chart.jsの読み込み -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
        
        <script>
          ${scriptContent}
        </script>
      </body>
    </html>
  `;
}