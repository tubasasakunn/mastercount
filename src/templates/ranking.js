/**
 * ランキングページのHTMLを生成
 * @param {Array} rankings - ランキングデータ
 * @param {Array} timeseriesData - 時系列データ
 * @returns {string}
 */
export function createRankingPage(rankings, timeseriesData) {
  // グラフデータの準備
  const users = [...new Set(timeseriesData.map(d => d.name))];
  const chartData = [];
  
  // 日付範囲の取得
  const dates = timeseriesData.map(d => new Date(d.date).toISOString().split('T')[0]);
  const minDate = new Date(Math.min(...dates.map(d => new Date(d))));
  const maxDate = new Date(Math.max(...dates.map(d => new Date(d))));

  // ユーザーごとの最新のカウント値を保持
  const lastKnownCounts = {};
  
  // 日付でグループ化
  const groupedByDate = {};
  timeseriesData.forEach(d => {
    const date = new Date(d.date).toISOString().split('T')[0];
    if (!groupedByDate[date]) {
      groupedByDate[date] = {};
    }
    groupedByDate[date][d.name] = d.count;
    lastKnownCounts[d.name] = d.count;
  });
  
  // すべての日付に対してデータポイントを生成
  const currentDate = new Date(minDate);
  while (currentDate <= maxDate) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const dataPoint = { date: dateStr };
    
    users.forEach(user => {
      if (groupedByDate[dateStr] && groupedByDate[dateStr][user] !== undefined) {
        // その日のデータが存在する場合
        dataPoint[user] = groupedByDate[dateStr][user];
        lastKnownCounts[user] = groupedByDate[dateStr][user];
      } else {
        // データが存在しない場合は直前の値を使用
        dataPoint[user] = lastKnownCounts[user] || null;
      }
    });
    
    chartData.push(dataPoint);
    currentDate.setDate(currentDate.getDate() + 1);
  };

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
          <h1>カウントランキング</h1>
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
          // チャートデータの準備
          const chartData = ${JSON.stringify(chartData)};
          const users = ${JSON.stringify(users)};
          
          // カラーパレット
          const colors = [
            '#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd',
            '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'
          ];

          // データセットの作成
          const datasets = users.map((user, index) => ({
            label: user,
            data: chartData.map(d => d[user]),
            borderColor: colors[index % colors.length],
            tension: 0.4,
            fill: false,
            pointRadius: 0
          }));

          // チャートの作成
          new Chart(document.getElementById('timeChart'), {
            type: 'line',
            data: {
              labels: chartData.map(d => {
                const date = new Date(d.date);
                return \`\${date.getMonth() + 1}/\${date.getDate()}\`;
              }),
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
                      const date = new Date(chartData[context[0].dataIndex].date);
                      return \`\${date.getFullYear()}年\${date.getMonth() + 1}月\${date.getDate()}日\`;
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
        </script>
      </body>
    </html>
  `;
}