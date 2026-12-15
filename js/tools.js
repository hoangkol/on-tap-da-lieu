import { LESSONS, DIFF_DIAG_TABLES, QUICK_REGIMENS } from './lessons.js?v=20261215a';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const HANIFIN_MAJOR = [
  'Ngứa',
  'Hình thái và vị trí tổn thương điển hình (trẻ nhỏ: mặt/mặt duỗi; trẻ lớn & người lớn: lichen hóa nếp gấp)',
  'Viêm da mạn tính tái phát',
  'Tiền sử cá nhân hoặc gia đình có bệnh cơ địa (hen phế quản, viêm mũi dị ứng, viêm da cơ địa)'
];

const HANIFIN_MINOR = [
  'Khô da', 'Vảy cá thông thường', 'Phản ứng da tức thì', 'Tuổi phát bệnh sớm',
  'Tăng IgE huyết thanh', 'Dễ nhiễm trùng da', 'Viêm da bàn tay bàn chân không đặc hiệu',
  'Chàm núm vú', 'Viêm môi', 'Viêm kết mạc tái phát', 'Nếp dưới mi mắt Dennie–Morgan',
  'Giác mạc hình chóp', 'Đục thủy tinh thể dưới màng bọc trước', 'Thâm quanh mắt',
  'Ban đỏ / ban xanh ở mặt', 'Vảy phấn alba', 'Nếp lằn cổ trước',
  'Ngứa khi ra mồ hôi', 'Không chịu được len và chất hòa tan mỡ', 'Dày sừng quanh nang lông',
  'Dị ứng thức ăn', 'Tiến triển chịu ảnh hưởng yếu tố môi trường & tinh thần', 'Da vẽ nổi'
];

export function renderDermatologyTools(container, openImageModal) {
  let activeSubTab = 'summaries';

  container.innerHTML = `
    <div class="tools-shell">
      <div class="tools-subnav" role="tablist" aria-label="Công cụ ôn tập Da liễu">
        <button class="seg-btn is-active" data-tool-tab="summaries" type="button">Tóm tắt 12 Bài &amp; Sơ đồ</button>
        <button class="seg-btn" data-tool-tab="diff" type="button">Bảng Phân biệt &amp; Phác đồ</button>
        <button class="seg-btn" data-tool-tab="calculators" type="button">Công cụ Lâm sàng (PASI · Hanifin)</button>
      </div>
      <div id="toolSubPanel"></div>
    </div>
  `;

  const subPanel = container.querySelector('#toolSubPanel');

  function renderSubTab() {
    container.querySelectorAll('[data-tool-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.toolTab === activeSubTab);
    });

    if (activeSubTab === 'summaries') {
      renderSummaries();
    } else if (activeSubTab === 'diff') {
      renderDiffAndRegimens();
    } else {
      renderClinicalCalculators();
    }
  }

  function renderSummaries() {
    subPanel.innerHTML = `
      <div class="summary-filter-row">
        <input type="search" id="summarySearchInput" class="text-input" placeholder="Lọc nhanh theo tên bài hoặc từ khóa (vd: Koebner, Mitsuda, Brocq, Acyclovir...)">
      </div>
      <div class="summary-grid" id="summaryGrid"></div>
    `;

    const input = subPanel.querySelector('#summarySearchInput');
    const grid = subPanel.querySelector('#summaryGrid');

    function drawCards(query = '') {
      const q = query.trim().toLowerCase();
      const filtered = LESSONS.filter((l) => {
        if (!q) return true;
        const hay = [l.code, l.title, l.shortDesc, ...l.objectives, ...l.keyPoints].join(' ').toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state">Không tìm thấy nội dung phù hợp với "${escapeHtml(query)}".</div>`;
        return;
      }

      grid.innerHTML = filtered.map((l) => `
        <article class="summary-card">
          <div class="summary-card-head">
            <span class="badge badge-lesson">${escapeHtml(l.code)}</span>
            <h3>${escapeHtml(l.title)}</h3>
          </div>
          <p class="summary-desc">${escapeHtml(l.shortDesc)}</p>
          <div class="summary-block">
            <div class="summary-label">Điểm cốt lõi cần nhớ</div>
            <ul class="summary-list">
              ${l.keyPoints.map((kp) => `<li>${escapeHtml(kp)}</li>`).join('')}
            </ul>
          </div>
          ${l.images && l.images.length ? `
            <div class="summary-block">
              <div class="summary-label">Sơ đồ &amp; Hình ảnh giáo trình (${l.images.length})</div>
              <div class="thumb-grid">
                ${l.images.map((img) => `
                  <button class="thumb-btn" type="button" data-zoom-src="${escapeHtml(img.src)}" data-zoom-cap="${escapeHtml(img.caption)}">
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" loading="lazy">
                    <span>${escapeHtml(img.caption)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </article>
      `).join('');

      grid.querySelectorAll('[data-zoom-src]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (openImageModal) {
            openImageModal(btn.dataset.zoomSrc, btn.dataset.zoomCap);
          }
        });
      });
    }

    drawCards();
    input.addEventListener('input', () => drawCards(input.value));
  }

  function renderDiffAndRegimens() {
    subPanel.innerHTML = `
      <div class="diff-stack">
        <section class="card-panel">
          <h3 class="panel-title">Phác đồ điều trị nhanh các bệnh trọng tâm</h3>
          <div class="regimen-grid">
            ${QUICK_REGIMENS.map((r) => `
              <div class="regimen-card">
                <div class="regimen-title">${escapeHtml(r.disease)}</div>
                <div class="regimen-row"><strong>Ưu tiên 1:</strong> ${escapeHtml(r.firstLine)}</div>
                <div class="regimen-row"><strong>Thay thế / Bậc sau:</strong> ${escapeHtml(r.alternatives)}</div>
                <div class="regimen-note">${escapeHtml(r.notes)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        ${DIFF_DIAG_TABLES.map((tbl) => `
          <section class="card-panel">
            <h3 class="panel-title">${escapeHtml(tbl.title)}</h3>
            <div class="table-scroll">
              <table class="clinical-table">
                <thead>
                  <tr>${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${tbl.rows.map((row) => `
                    <tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        `).join('')}
      </div>
    `;
  }

  function renderClinicalCalculators() {
    subPanel.innerHTML = `
      <div class="calc-grid">
        <!-- 1. PASI CALCULATOR -->
        <section class="card-panel">
          <div class="panel-head-row">
            <div>
              <h3 class="panel-title">1. Tính chỉ số độ nặng Vảy nến (PASI)</h3>
              <p class="muted-text">Công thức: PASI = 0.1(E+I+D)A<sub>đầu</sub> + 0.2(E+I+D)A<sub>tay</sub> + 0.3(E+I+D)A<sub>thân</sub> + 0.4(E+I+D)A<sub>chân</sub></p>
            </div>
            <button class="btn-subtle btn-sm" id="resetPasiBtn" type="button">Đặt lại</button>
          </div>
          <div class="table-scroll">
            <table class="clinical-table pasi-table">
              <thead>
                <tr>
                  <th>Vùng cơ thể</th>
                  <th>Đỏ da (E: 0–4)</th>
                  <th>Dày / Thâm nhiễm (I: 0–4)</th>
                  <th>Tróc vảy (D: 0–4)</th>
                  <th>Diện tích (A: 0–6)</th>
                </tr>
              </thead>
              <tbody>
                ${[
                  { key: 'head', label: 'Đầu – Cổ (10%)' },
                  { key: 'arms', label: 'Chi trên (20%)' },
                  { key: 'trunk', label: 'Thân mình (30%)' },
                  { key: 'legs', label: 'Chi dưới (40%)' }
                ].map((r) => `
                  <tr>
                    <td><strong>${r.label}</strong></td>
                    <td><input type="number" class="num-input pasi-in" data-region="${r.key}" data-metric="e" min="0" max="4" value="2"></td>
                    <td><input type="number" class="num-input pasi-in" data-region="${r.key}" data-metric="i" min="0" max="4" value="2"></td>
                    <td><input type="number" class="num-input pasi-in" data-region="${r.key}" data-metric="d" min="0" max="4" value="2"></td>
                    <td>
                      <select class="select-input select-sm pasi-in" data-region="${r.key}" data-metric="a">
                        <option value="0">0 (0%)</option>
                        <option value="1">1 (&lt;10%)</option>
                        <option value="2" selected>2 (10–29%)</option>
                        <option value="3">3 (30–49%)</option>
                        <option value="4">4 (50–69%)</option>
                        <option value="5">5 (70–89%)</option>
                        <option value="6">6 (90–100%)</option>
                      </select>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="calc-result-box" id="pasiResultBox"></div>
        </section>

        <!-- 2. HANIFIN & RAJKA CHECKER -->
        <section class="card-panel">
          <div class="panel-head-row">
            <div>
              <h3 class="panel-title">2. Bộ tiêu chuẩn Hanifin &amp; Rajka (Viêm da cơ địa)</h3>
              <p class="muted-text">Chẩn đoán xác định khi có ít nhất <strong>3 tiêu chuẩn chính</strong> và <strong>3 tiêu chuẩn phụ</strong>.</p>
            </div>
            <button class="btn-subtle btn-sm" id="resetHanifinBtn" type="button">Bỏ chọn</button>
          </div>
          <div class="calc-result-box" id="hanifinResultBox"></div>
          <div class="hanifin-cols">
            <div>
              <div class="summary-label">4 Tiêu chuẩn chính</div>
              <div class="check-list">
                ${HANIFIN_MAJOR.map((m, idx) => `
                  <label class="check-item">
                    <input type="checkbox" class="hanifin-major" value="${idx}">
                    <span>${escapeHtml(m)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            <div>
              <div class="summary-label">23 Tiêu chuẩn phụ</div>
              <div class="check-list check-list-scroll">
                ${HANIFIN_MINOR.map((m, idx) => `
                  <label class="check-item">
                    <input type="checkbox" class="hanifin-minor" value="${idx}">
                    <span>${escapeHtml(m)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- 3. SYPHILIS & LEPROSY QUICK LOOKUP -->
        <section class="card-panel">
          <h3 class="panel-title">3. Tra cứu nhanh Cận lâm sàng Giang mai &amp; Phân loại Phong</h3>
          <div class="lookup-grid">
            <div class="lookup-box">
              <label class="field-label" for="syphilisTimeSelect">Thời gian xuất hiện Săng giang mai (Bài 11):</label>
              <select id="syphilisTimeSelect" class="select-input">
                <option value="lt5">Săng xuất hiện &lt; 5 ngày</option>
                <option value="lt7">Săng xuất hiện 5 – 7 ngày</option>
                <option value="gt14">Săng xuất hiện &gt; 14 ngày</option>
                <option value="stage2">Giang mai thời kỳ II (&gt; 45 ngày)</option>
              </select>
              <div class="lookup-out" id="syphilisLookupOut"></div>
            </div>

            <div class="lookup-box">
              <label class="field-label" for="leprosyTypeSelect">Chọn thể Phong theo Ridley–Jopling (Bài 10):</label>
              <select id="leprosyTypeSelect" class="select-input">
                <option value="I">I – Phong bất định</option>
                <option value="TT">TT – Phong củ</option>
                <option value="BT">BT – Phong trung gian gần củ</option>
                <option value="BB">BB – Phong trung gian</option>
                <option value="BL">BL – Phong trung gian gần u</option>
                <option value="LL">LL – Phong u</option>
              </select>
              <div class="lookup-out" id="leprosyLookupOut"></div>
            </div>
          </div>
        </section>
      </div>
    `;

    function updatePasi() {
      const weights = { head: 0.1, arms: 0.2, trunk: 0.3, legs: 0.4 };
      let total = 0;
      for (const [reg, w] of Object.entries(weights)) {
        const e = Math.min(4, Math.max(0, Number(subPanel.querySelector(`[data-region="${reg}"][data-metric="e"]`).value) || 0));
        const i = Math.min(4, Math.max(0, Number(subPanel.querySelector(`[data-region="${reg}"][data-metric="i"]`).value) || 0));
        const d = Math.min(4, Math.max(0, Number(subPanel.querySelector(`[data-region="${reg}"][data-metric="d"]`).value) || 0));
        const a = Math.min(6, Math.max(0, Number(subPanel.querySelector(`[data-region="${reg}"][data-metric="a"]`).value) || 0));
        total += w * (e + i + d) * a;
      }
      const score = total.toFixed(1);
      let sev = 'Nhẹ (PASI ≤ 10)';
      let badge = 'is-good';
      let plan = 'Ưu tiên điều trị tại chỗ (Corticosteroid, Calcipotriol, Acid salicylic, dưỡng ẩm).';
      if (total > 12) {
        sev = 'Nặng (PASI > 12)';
        badge = 'is-bad';
        plan = 'Chỉ định Quang trị liệu (NB-UVB / PUVA), Thuốc hệ thống (MTX, Ciclosporin, Acitretin) hoặc Thuốc sinh học.';
      } else if (total > 10) {
        sev = 'Trung bình – Nặng (PASI > 10)';
        badge = 'is-warn';
        plan = 'Nếu kèm DLQI ≥ 10 được xếp mức độ nặng; cân nhắc quang trị liệu hoặc điều trị toàn thân.';
      }
      subPanel.querySelector('#pasiResultBox').innerHTML = `
        <div class="result-score-row">
          <span class="result-num">PASI = <strong>${score}</strong> / 72</span>
          <span class="result-badge ${badge}">${sev}</span>
        </div>
        <div class="result-note">${plan}</div>
      `;
    }

    function updateHanifin() {
      const maj = subPanel.querySelectorAll('.hanifin-major:checked').length;
      const min = subPanel.querySelectorAll('.hanifin-minor:checked').length;
      const ok = maj >= 3 && min >= 3;
      subPanel.querySelector('#hanifinResultBox').innerHTML = `
        <div class="result-score-row">
          <span class="result-num">Chính: <strong>${maj}/4</strong> · Phụ: <strong>${min}/23</strong></span>
          <span class="result-badge ${ok ? 'is-good' : 'is-warn'}">${ok ? 'Đủ tiêu chuẩn chẩn đoán Viêm da cơ địa' : 'Chưa đủ tiêu chuẩn (cần ≥3 chính & ≥3 phụ)'}</span>
        </div>
      `;
    }

    function updateSyphilis() {
      const v = subPanel.querySelector('#syphilisTimeSelect').value;
      const map = {
        lt5: 'Chỉ định <strong>FTA-abs</strong> (dương sớm nhất 3–5 ngày sau săng) + soi KHV nền đen dịch săng.',
        lt7: 'Chỉ định <strong>FTA-abs</strong> và <strong>TPHA</strong> + soi KHV nền đen dịch săng.',
        gt14: 'Có thể làm <strong>VDRL / RPR</strong> (định lượng theo dõi điều trị) phối hợp FTA-abs / TPHA.',
        stage2: 'Phản ứng huyết thanh <strong>dương tính 100%</strong> (trừ đồng nhiễm HIV có thể âm tính giả — cần soi trực tiếp mảng niêm mạc).'
      };
      subPanel.querySelector('#syphilisLookupOut').innerHTML = map[v];
    }

    function updateLeprosy() {
      const v = subPanel.querySelector('#leprosyTypeSelect').value;
      const map = {
        I: '<strong>Madrid:</strong> I · <strong>WHO:</strong> PB (nếu không thấy VK). <strong>MDT:</strong> Rifampicin 600 mg/tháng + DDS 100 mg/ngày × 6 tháng.',
        TT: '<strong>Madrid:</strong> T · <strong>WHO:</strong> PB. <strong>Mitsuda:</strong> (+) mạnh, GPB hình nang đặc hiệu. <strong>MDT:</strong> 6 tháng.',
        BT: '<strong>Madrid:</strong> B/T · <strong>WHO:</strong> PB (nếu không thấy VK và không lan tỏa/vệ tinh/đối xứng; ngược lại xếp MB 24 tháng).',
        BB: '<strong>Madrid:</strong> B · <strong>WHO:</strong> MB. Dễ xảy ra phản ứng loại 1. <strong>MDT:</strong> Phác đồ 4 thuốc × 24 tháng.',
        BL: '<strong>Madrid:</strong> B · <strong>WHO:</strong> MB. 25% có thể gặp phản ứng loại 2 (ENL). <strong>MDT:</strong> Phác đồ 4 thuốc × 24 tháng.',
        LL: '<strong>Madrid:</strong> L · <strong>WHO:</strong> MB. Mitsuda (-), tế bào bọt Virchow, 50% có ENL. <strong>MDT:</strong> Phác đồ 4 thuốc × 24 tháng (hoặc đến khi BI = 0).'
      };
      subPanel.querySelector('#leprosyLookupOut').innerHTML = map[v];
    }

    subPanel.querySelectorAll('.pasi-in').forEach((el) => el.addEventListener('input', updatePasi));
    subPanel.querySelector('#resetPasiBtn').addEventListener('click', () => {
      subPanel.querySelectorAll('.pasi-in').forEach((el) => { el.value = el.tagName === 'SELECT' ? '0' : '0'; });
      updatePasi();
    });

    subPanel.querySelectorAll('.hanifin-major, .hanifin-minor').forEach((el) => el.addEventListener('change', updateHanifin));
    subPanel.querySelector('#resetHanifinBtn').addEventListener('click', () => {
      subPanel.querySelectorAll('.hanifin-major, .hanifin-minor').forEach((el) => { el.checked = false; });
      updateHanifin();
    });

    subPanel.querySelector('#syphilisTimeSelect').addEventListener('change', updateSyphilis);
    subPanel.querySelector('#leprosyTypeSelect').addEventListener('change', updateLeprosy);

    updatePasi();
    updateHanifin();
    updateSyphilis();
    updateLeprosy();
  }

  container.querySelectorAll('[data-tool-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubTab = btn.dataset.toolTab;
      renderSubTab();
    });
  });

  renderSubTab();
}
