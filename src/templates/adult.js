/**
 * アダルトページ共通スタイル
 */
function getCommonStyles() {
  return `
    * {
      box-sizing: border-box;
    }
    body {
      font-family: sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 10px;
    }
    .nav-button {
      display: inline-block;
      padding: 16px 32px;
      background-color: #00b900;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      min-width: 200px;
      transition: background-color 0.2s;
    }
    .nav-button:hover {
      background-color: #009900;
    }
    .back-link {
      display: inline-block;
      padding: 8px 16px;
      color: #00b900;
      text-decoration: none;
      font-size: 14px;
    }
    .back-link:hover {
      text-decoration: underline;
    }
    .search-box {
      width: 100%;
      max-width: 500px;
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
    }
    .search-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
    }
    .search-input:focus {
      outline: none;
      border-color: #00b900;
    }
    .search-button {
      padding: 12px 24px;
      background-color: #00b900;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      cursor: pointer;
    }
    .search-button:hover {
      background-color: #009900;
    }
    .search-result {
      width: 100%;
      max-width: 600px;
      background-color: white;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: none;
    }
    .search-result.active {
      display: block;
    }
    .search-result-title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 15px;
      color: #333;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .search-result-section {
      margin-bottom: 15px;
    }
    .search-result-section-title {
      font-size: 14px;
      font-weight: bold;
      color: #666;
      margin-bottom: 8px;
    }
    .tab-buttons {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .tab-btn {
      padding: 10px 20px;
      border: 2px solid #00b900;
      background-color: white;
      color: #00b900;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: bold;
      transition: all 0.2s;
    }
    .tab-btn.active {
      background-color: #00b900;
      color: white;
    }
    .tab-btn:hover {
      background-color: #00b900;
      color: white;
    }
    .tab-content {
      display: none;
      width: 100%;
    }
    .tab-content.active {
      display: block;
    }
    .filter-buttons {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: 10px;
    }
    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #00b900;
      background-color: white;
      color: #00b900;
      border-radius: 20px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    .filter-btn.active {
      background-color: #00b900;
      color: white;
    }
    .filter-btn:hover {
      background-color: #00b900;
      color: white;
    }
    .category-section {
      width: 100%;
      max-width: 600px;
      margin-bottom: 10px;
    }
    .category-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 12px 15px;
      background-color: white;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.2s;
    }
    .category-header:hover {
      background-color: #f0f0f0;
    }
    .category-header.active {
      background-color: #00b900;
      color: white;
      border-radius: 8px 8px 0 0;
    }
    .category-arrow {
      transition: transform 0.2s;
    }
    .category-header.active .category-arrow {
      transform: rotate(180deg);
    }
    .category-content {
      display: none;
      background-color: white;
      padding: 15px;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .category-content.active {
      display: block;
    }
    .category-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 10px 0;
      border-bottom: 2px solid #00b900;
      margin-bottom: 10px;
    }
    .keyword-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .keyword-chip {
      display: inline-block;
      padding: 8px 14px;
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .keyword-chip:hover {
      background-color: #00b900;
      color: white;
      border-color: #00b900;
    }
    .keyword-chip.selected {
      background-color: #00b900;
      color: white;
      border-color: #00b900;
    }
    .person-chip {
      display: inline-block;
      padding: 8px 14px;
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .person-chip:hover {
      background-color: #ff6b6b;
      color: white;
      border-color: #ff6b6b;
    }
    .person-chip.selected {
      background-color: #ff6b6b;
      color: white;
      border-color: #ff6b6b;
    }
    .person-section {
      width: 100%;
      max-width: 600px;
      margin-bottom: 20px;
    }
    .person-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 10px 0;
      border-bottom: 2px solid #ff6b6b;
      margin-bottom: 10px;
    }
    .keyword-accordion {
      width: 100%;
      background-color: white;
      border-radius: 8px;
      padding: 15px;
      margin-top: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: none;
    }
    .keyword-accordion.active {
      display: block;
    }
    .keyword-accordion-title {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 12px;
      color: #333;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .keyword-accordion-section {
      margin-bottom: 12px;
    }
    .keyword-accordion-section-title {
      font-size: 13px;
      font-weight: bold;
      color: #666;
      margin-bottom: 6px;
    }
    .site-link {
      display: block;
      padding: 10px 12px;
      margin: 5px 0;
      background-color: #f0f0f0;
      color: #333;
      text-decoration: none;
      border-radius: 6px;
      font-size: 14px;
    }
    .site-link:hover {
      background-color: #00b900;
      color: white;
    }
    .site-link-en {
      color: #666;
      font-size: 12px;
    }
    .type-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 11px;
      margin-left: 6px;
    }
    .type-video {
      background-color: #e3f2fd;
      color: #1976d2;
    }
    .type-manga {
      background-color: #fce4ec;
      color: #c2185b;
    }
    .section-title {
      width: 100%;
      max-width: 600px;
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin: 20px 0 10px;
      padding-bottom: 10px;
      border-bottom: 2px solid #00b900;
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 15px;
      width: 100%;
      max-width: 600px;
    }
    .site-card {
      display: block;
      background-color: white;
      border-radius: 8px;
      padding: 16px;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .site-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
    .site-card-name {
      font-weight: bold;
      font-size: 16px;
      color: #00b900;
      margin-bottom: 8px;
    }
    .site-card-desc {
      font-size: 13px;
      color: #666;
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: #999;
      padding: 0;
    }
    .close-btn:hover {
      color: #333;
    }
    @media (max-width: 480px) {
      .nav-button {
        width: 100%;
        max-width: 280px;
      }
      .filter-btn {
        padding: 6px 12px;
        font-size: 12px;
      }
      .search-box {
        flex-direction: column;
      }
      .search-button {
        width: 100%;
      }
      .tab-btn {
        padding: 8px 16px;
        font-size: 13px;
      }
    }
  `;
}

/**
 * アダルトトップページのHTMLを生成
 * @returns {string}
 */
export function createAdultTopPage() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Ero-Hub</h1>
          <a href="/adult/keywords" class="nav-button">検索ワード一覧</a>
          <a href="/adult/sites" class="nav-button">サイト一覧</a>
        </div>
      </body>
    </html>
  `;
}

/**
 * 検索ワード一覧ページのHTMLを生成
 * @param {Array} keywords - 検索キーワード
 * @param {Array} sites - サイト一覧
 * @param {Array} performers - AV女優一覧
 * @param {Array} authors - 漫画家一覧
 * @param {Array} works - 作品名一覧
 * @param {Array} characters - キャラクター名一覧
 * @returns {string}
 */
export function createKeywordsPage(keywords, sites, performers, authors, works = [], characters = []) {
  // カテゴリでグループ化
  const categories = [
    { id: 'appearance', name: '容姿' },
    { id: 'position', name: '体位' },
    { id: 'play', name: 'プレイスタイル' },
    { id: 'oral', name: 'オーラル' },
    { id: 'movie', name: 'ムービースタイル' },
    { id: 'costume', name: 'コスチューム' },
    { id: 'situation', name: 'シチュエーション' },
    { id: 'location', name: 'ロケーション' },
    { id: 'body', name: '身体' },
    { id: 'genre', name: 'ジャンル' },
    { id: 'fetish', name: 'フェティッシュ' },
    { id: 'age', name: '年代' },
    { id: 'relationship', name: '関係性' },
    { id: 'nationality', name: '国籍・人種' },
    { id: 'tools', name: '器具・道具' },
    { id: 'other', name: 'その他' },
  ];

  const videoSites = sites.filter(s => s.type === 'video');
  const mangaSites = sites.filter(s => s.type === 'manga');

  // カテゴリごとにキーワードを表示（アコーディオンUI）
  const categorySectionsHtml = categories.map(category => {
    const categoryKeywords = keywords.filter(k => k.category === category.id);
    if (categoryKeywords.length === 0) return '';

    const keywordsHtml = categoryKeywords.map(keyword => {
      const typeBadgeClass = keyword.type === 'video' ? 'type-video' : 'type-manga';
      const typeLabel = keyword.type === 'video' ? '動画' : '漫画';
      return `
        <span class="keyword-chip"
              data-type="${keyword.type}"
              data-ja="${keyword.ja}"
              data-en="${keyword.en}"
              data-category="${category.id}"
              onclick="selectKeyword(this)">
          ${keyword.ja}
          <span class="type-badge ${typeBadgeClass}">${typeLabel}</span>
        </span>
      `;
    }).join('');

    return `
      <div class="category-section" data-category="${category.id}">
        <div class="category-header" onclick="toggleCategory('${category.id}')">
          <span>${category.name}（${categoryKeywords.length}件）</span>
          <span class="category-arrow">▼</span>
        </div>
        <div class="category-content" id="category-content-${category.id}">
          <div class="keyword-grid">
            ${keywordsHtml}
          </div>
          <div class="keyword-accordion" id="accordion-${category.id}"></div>
        </div>
      </div>
    `;
  }).join('');

  // 作品名一覧HTML（カテゴリ別アコーディオン）
  const workCategories = [
    { id: 'anime', name: 'アニメ' },
    { id: 'game', name: 'ゲーム' },
    { id: 'vtuber', name: 'VTuber' },
  ];

  const worksSectionsHtml = workCategories.map(cat => {
    const catWorks = works.filter(w => w.category === cat.id);
    if (catWorks.length === 0) return '';

    const worksHtml = catWorks.map(w => `
      <span class="person-chip"
            data-name="${w.name}"
            data-en="${w.en || ''}"
            data-type="work"
            onclick="selectWork(this)">
        ${w.name}
      </span>
    `).join('');

    return `
      <div class="category-section">
        <div class="category-header" onclick="toggleWorkCategory('${cat.id}')">
          <span>${cat.name}（${catWorks.length}件）</span>
          <span class="category-arrow">▼</span>
        </div>
        <div class="category-content" id="work-category-${cat.id}">
          <div class="keyword-grid">
            ${worksHtml}
          </div>
          <div class="keyword-accordion" id="accordion-work-${cat.id}"></div>
        </div>
      </div>
    `;
  }).join('');

  // キャラクター名一覧HTML（作品別アコーディオン）
  const charWorkNames = [...new Set(characters.map(c => c.work))];
  const charactersSectionsHtml = charWorkNames.map((workName, index) => {
    const workChars = characters.filter(c => c.work === workName);

    const charsHtml = workChars.map(c => `
      <span class="person-chip"
            data-name="${c.name}"
            data-en="${c.en || ''}"
            data-work="${c.work}"
            data-type="character"
            onclick="selectCharacter(this)">
        ${c.name}
      </span>
    `).join('');

    const safeWorkId = 'char_' + index;

    return `
      <div class="category-section">
        <div class="category-header" onclick="toggleCharCategory('${safeWorkId}')">
          <span>${workName}（${workChars.length}件）</span>
          <span class="category-arrow">▼</span>
        </div>
        <div class="category-content" id="char-category-${safeWorkId}">
          <div class="keyword-grid">
            ${charsHtml}
          </div>
          <div class="keyword-accordion" id="accordion-char-${safeWorkId}"></div>
        </div>
      </div>
    `;
  }).join('');

  // AV女優一覧HTML
  const performersHtml = performers.map(p => `
    <span class="person-chip"
          data-name="${p.name}"
          data-romaji="${p.romaji}"
          data-type="performer"
          onclick="selectPerson(this, 'video')">
      ${p.name}
    </span>
  `).join('');

  // 漫画家一覧HTML
  const authorsHtml = authors.map(a => `
    <span class="person-chip"
          data-name="${a.name}"
          data-romaji="${a.romaji}"
          data-type="author"
          onclick="selectPerson(this, 'manga')">
      ${a.name}
    </span>
  `).join('');

  // サイトデータをJSONで埋め込む
  const sitesJson = JSON.stringify({ video: videoSites, manga: mangaSites });

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>検索ワード一覧 - Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/adult" class="back-link">← 戻る</a>
          <h1>Ero-Hub</h1>

          <div class="search-box">
            <input type="text" class="search-input" id="searchInput" placeholder="検索ワードを入力...">
            <button class="search-button" onclick="searchKeyword()">検索</button>
          </div>

          <div class="search-result" id="searchResult">
            <div class="search-result-title">
              <span id="searchResultTitle"></span>
              <button class="close-btn" onclick="closeSearchResult()">×</button>
            </div>
            <div class="search-result-section">
              <div class="search-result-section-title">動画サイトで検索</div>
              <div id="videoLinks"></div>
            </div>
            <div class="search-result-section">
              <div class="search-result-section-title">漫画サイトで検索</div>
              <div id="mangaLinks"></div>
            </div>
          </div>

          <div class="tab-buttons">
            <button class="tab-btn active" data-tab="keywords" onclick="switchTab('keywords')">キーワード</button>
            <button class="tab-btn" data-tab="performers" onclick="switchTab('performers')">AV女優</button>
            <button class="tab-btn" data-tab="authors" onclick="switchTab('authors')">作者</button>
            <button class="tab-btn" data-tab="works" onclick="switchTab('works')">作品名</button>
            <button class="tab-btn" data-tab="characters" onclick="switchTab('characters')">キャラクター</button>
          </div>

          <!-- キーワードタブ -->
          <div class="tab-content active" id="tab-keywords">
            <div class="filter-buttons">
              <button class="filter-btn active" data-filter="all" onclick="filterKeywords('all')">全て</button>
              <button class="filter-btn" data-filter="video" onclick="filterKeywords('video')">動画</button>
              <button class="filter-btn" data-filter="manga" onclick="filterKeywords('manga')">漫画</button>
            </div>
            ${categorySectionsHtml}
          </div>

          <!-- AV女優タブ -->
          <div class="tab-content" id="tab-performers">
            <div class="person-section">
              <div class="person-title">AV女優一覧（${performers.length}名）</div>
              <div class="keyword-grid">
                ${performersHtml}
              </div>
              <div class="keyword-accordion" id="accordion-performers"></div>
            </div>
          </div>

          <!-- 作者タブ -->
          <div class="tab-content" id="tab-authors">
            <div class="person-section">
              <div class="person-title">漫画家・同人作家一覧（${authors.length}名）</div>
              <div class="keyword-grid">
                ${authorsHtml}
              </div>
              <div class="keyword-accordion" id="accordion-authors"></div>
            </div>
          </div>

          <!-- 作品名タブ -->
          <div class="tab-content" id="tab-works">
            ${worksSectionsHtml}
          </div>

          <!-- キャラクタータブ -->
          <div class="tab-content" id="tab-characters">
            ${charactersSectionsHtml}
          </div>
        </div>

        <script>
          const sites = ${sitesJson};

          // カテゴリアコーディオンのトグル
          function toggleCategory(categoryId) {
            const header = document.querySelector('.category-section[data-category="' + categoryId + '"] .category-header');
            const content = document.getElementById('category-content-' + categoryId);
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function toggleWorkCategory(categoryId) {
            const content = document.getElementById('work-category-' + categoryId);
            const header = content.previousElementSibling;
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function toggleCharCategory(workId) {
            const content = document.getElementById('char-category-' + workId);
            const header = content.previousElementSibling;
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function switchTab(tabName) {
            // タブボタンの切り替え
            document.querySelectorAll('.tab-btn').forEach(btn => {
              btn.classList.remove('active');
              if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
              }
            });

            // タブコンテンツの切り替え
            document.querySelectorAll('.tab-content').forEach(content => {
              content.classList.remove('active');
            });
            document.getElementById('tab-' + tabName).classList.add('active');

            // アコーディオンを閉じる
            closeAllAccordions();
          }

          function closeAllAccordions() {
            document.querySelectorAll('.keyword-accordion').forEach(acc => {
              acc.classList.remove('active');
              acc.innerHTML = '';
            });
            document.querySelectorAll('.keyword-chip.selected, .person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function generateSiteLinks(keyword, keywordEn, siteList, showEnglish) {
            let html = '';
            siteList.forEach(site => {
              const url = site.searchUrl.replace('\${search}', encodeURIComponent(keyword));
              html += '<a href="' + url + '" target="_blank" class="site-link">' + site.name + '</a>';

              if (showEnglish && site.useEnglish && keywordEn) {
                const urlEn = site.searchUrl.replace('\${search}', encodeURIComponent(keywordEn));
                html += '<a href="' + urlEn + '" target="_blank" class="site-link site-link-en">' + site.name + '（英語で検索）</a>';
              }
            });
            return html;
          }

          function searchKeyword() {
            const input = document.getElementById('searchInput').value.trim();
            if (!input) return;

            closeAllAccordions();
            showSearchResult(input);
          }

          document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
              searchKeyword();
            }
          });

          function showSearchResult(keyword) {
            const panel = document.getElementById('searchResult');
            document.getElementById('searchResultTitle').textContent = '「' + keyword + '」で検索';

            document.getElementById('videoLinks').innerHTML = generateSiteLinks(keyword, null, sites.video, false);
            document.getElementById('mangaLinks').innerHTML = generateSiteLinks(keyword, null, sites.manga, false);

            panel.classList.add('active');
          }

          function closeSearchResult() {
            document.getElementById('searchResult').classList.remove('active');
          }

          function selectKeyword(chip) {
            const ja = chip.dataset.ja;
            const en = chip.dataset.en;
            const type = chip.dataset.type;
            const categoryId = chip.dataset.category;

            closeSearchResult();
            closeAllAccordions();

            chip.classList.add('selected');

            const accordion = document.getElementById('accordion-' + categoryId);

            let html = '<div class="keyword-accordion-title"><span>「' + ja + '」で検索</span><button class="close-btn" onclick="closeAccordion(\\''+categoryId+'\\')">×</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">動画サイト</div>';
            html += generateSiteLinks(ja, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">漫画サイト</div>';
            html += generateSiteLinks(ja, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function selectPerson(chip, type) {
            const name = chip.dataset.name;
            const romaji = chip.dataset.romaji;
            const personType = chip.dataset.type;

            closeSearchResult();
            closeAllAccordions();

            chip.classList.add('selected');

            const accordionId = personType === 'performer' ? 'accordion-performers' : 'accordion-authors';
            const accordion = document.getElementById(accordionId);

            let html = '<div class="keyword-accordion-title"><span>「' + name + '」で検索</span><button class="close-btn" onclick="closePersonAccordion(\\''+personType+'\\')">×</button></div>';

            if (type === 'video') {
              html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">動画サイト</div>';
              html += generateSiteLinks(name, romaji, sites.video, true);
              html += '</div>';
            } else {
              html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">漫画サイト</div>';
              html += generateSiteLinks(name, null, sites.manga, false);
              html += '</div>';
            }

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function closeAccordion(categoryId) {
            const accordion = document.getElementById('accordion-' + categoryId);
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function closePersonAccordion(personType) {
            const accordionId = personType === 'performer' ? 'accordion-performers' : 'accordion-authors';
            const accordion = document.getElementById(accordionId);
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function selectWork(chip) {
            const name = chip.dataset.name;
            const en = chip.dataset.en;

            closeSearchResult();
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.keyword-accordion.active').forEach(a => {
              a.classList.remove('active');
              a.innerHTML = '';
            });

            chip.classList.add('selected');

            // 親カテゴリ内のアコーディオンを見つける
            const categoryContent = chip.closest('.category-content');
            const accordion = categoryContent.querySelector('.keyword-accordion');

            let html = '<div class="keyword-accordion-title"><span>「' + name + '」で検索</span><button class="close-btn" onclick="closeWorkAccordion(this)">×</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">動画サイト</div>';
            html += generateSiteLinks(name, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">漫画サイト</div>';
            html += generateSiteLinks(name, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function selectCharacter(chip) {
            const name = chip.dataset.name;
            const en = chip.dataset.en;
            const work = chip.dataset.work;

            closeSearchResult();
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.keyword-accordion.active').forEach(a => {
              a.classList.remove('active');
              a.innerHTML = '';
            });

            chip.classList.add('selected');

            // 親カテゴリ内のアコーディオンを見つける
            const categoryContent = chip.closest('.category-content');
            const accordion = categoryContent.querySelector('.keyword-accordion');

            let html = '<div class="keyword-accordion-title"><span>「' + name + '」で検索</span><button class="close-btn" onclick="closeCharAccordion(this)">×</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">動画サイト</div>';
            html += generateSiteLinks(name, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">漫画サイト</div>';
            html += generateSiteLinks(name, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function closeWorkAccordion(btn) {
            const accordion = btn.closest('.keyword-accordion');
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function closeCharAccordion(btn) {
            const accordion = btn.closest('.keyword-accordion');
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function filterKeywords(type) {
            closeAllAccordions();

            document.querySelectorAll('.filter-btn').forEach(btn => {
              btn.classList.remove('active');
              if (btn.dataset.filter === type) {
                btn.classList.add('active');
              }
            });

            document.querySelectorAll('.keyword-chip').forEach(chip => {
              if (type === 'all' || chip.dataset.type === type) {
                chip.style.display = 'inline-block';
              } else {
                chip.style.display = 'none';
              }
            });

            document.querySelectorAll('.category-section').forEach(section => {
              let hasVisible = false;
              section.querySelectorAll('.keyword-chip').forEach(chip => {
                if (chip.style.display !== 'none') hasVisible = true;
              });
              section.style.display = hasVisible ? 'block' : 'none';
            });
          }
        </script>
      </body>
    </html>
  `;
}

/**
 * サイト一覧ページのHTMLを生成
 * @param {Array} sites - サイト一覧
 * @returns {string}
 */
export function createSitesPage(sites) {
  const videoSites = sites.filter(site => site.type === 'video');
  const mangaSites = sites.filter(site => site.type === 'manga');

  const createSiteCards = (siteList) => {
    return siteList.map(site => `
      <a href="${site.homeUrl}" target="_blank" class="site-card">
        <div class="site-card-name">${site.name}</div>
        <div class="site-card-desc">${site.description}</div>
      </a>
    `).join('');
  };

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>サイト一覧 - Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/adult" class="back-link">← 戻る</a>
          <h1>Ero-Hub</h1>

          <div class="section-title">動画サイト</div>
          <div class="card-grid">
            ${createSiteCards(videoSites)}
          </div>

          <div class="section-title">漫画サイト</div>
          <div class="card-grid">
            ${createSiteCards(mangaSites)}
          </div>
        </div>
      </body>
    </html>
  `;
}
