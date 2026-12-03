(function () {
  const S = window.SCHEDULE_DATA;
  const T = window.TIPS_DATA;

  const state = {
    tab: 'schedule',
    ttMode: 'week',
    weekOffset: 0,
    whoFilter: 'all',
    diningArea: '전체',
    searchQuery: '',
    checks: {}
  };

  try {
    const saved = localStorage.getItem('hawaii2026_checks');
    if (saved) state.checks = JSON.parse(saved);
  } catch (e) {}

  const mainEl = document.getElementById('main-content');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBody = document.getElementById('modal-body');
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toastEl.style.display = 'none'; }, 1800);
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('영어 문장을 복사했습니다')).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('영어 문장을 복사했습니다'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function filterEvent(ev) {
    if (state.whoFilter === 'all') return true;
    if (state.whoFilter === 'open') return ev.type === 'open';
    if (state.whoFilter === 'dad') return ev.who === 'dad' || ev.who === 'all';
    if (state.whoFilter === 'family') return ev.who === 'family' || ev.who === 'all';
    return true;
  }

  function toMinutes(hhmm) {
    const [h, m] = String(hhmm || '07:00').split(':').map(Number);
    return h * 60 + (m || 0);
  }

  function renderEventModal(ev) {
    const badge = ev.type === 'confirmed'
      ? '<span class="badge badge-confirmed">확정·예약</span>'
      : ev.type === 'dad'
        ? '<span class="badge badge-info">아빠 학회</span>'
        : '<span class="badge badge-open">빈 시간 · 추천</span>';
    openModal(`
      <div class="card-header">
        <div>
          ${badge}
          <h3 style="margin:6px 0 2px;font-size:18px;">${esc(ev.title)}</h3>
          <div class="card-meta">${esc(ev.date)} · ${esc(ev.time)}</div>
        </div>
        <button class="btn-sm" id="modal-close-btn">닫기</button>
      </div>
      <div class="card" style="background:var(--surface-alt);margin:10px 0;">
        <div style="font-size:13px;font-weight:700;margin-bottom:4px;">장소: ${esc(ev.place)}</div>
        <div style="font-size:14px;">${esc(ev.detail)}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${ev.mapUrl ? `<a class="btn-sm btn-primary-sm" href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 길찾기 ↗</a>` : ''}
      </div>
    `);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  }

  function renderSchedule() {
    const filteredEvents = S.events.filter(filterEvent);
    const weekRanges = [
      { label: '12/14–12/17', start: 0, end: 4 },
      { label: '12/18–12/21', start: 4, end: 8 },
      { label: '12/22–12/25', start: 8, end: 12 },
      { label: '12/26–12/27', start: 12, end: 14 }
    ];
    const curWeek = weekRanges[state.weekOffset];
    const visibleDays = state.ttMode === 'full' ? S.days : S.days.slice(curWeek.start, curWeek.end);

    let html = `
      <div class="chip-row">
        ${[
          ['all', '전체'],
          ['dad', '아빠 (학회)'],
          ['family', '엄마+아이들'],
          ['open', '빈 시간만 보기']
        ].map(([k, l]) => `<button class="chip ${state.whoFilter === k ? 'active' : ''}" data-who="${k}">${l}</button>`).join('')}
      </div>
      <div class="tt-controls">
        <div class="seg-group">
          <button class="seg-btn ${state.ttMode === 'week' ? 'active' : ''}" data-tt="week">주간 달력</button>
          <button class="seg-btn ${state.ttMode === 'full' ? 'active' : ''}" data-tt="full">14일 전체</button>
          <button class="seg-btn ${state.ttMode === 'list' ? 'active' : ''}" data-tt="list">리스트</button>
        </div>
        ${state.ttMode === 'week' ? `
          <div class="week-nav">
            <button class="nav-btn" id="wk-prev" ${state.weekOffset === 0 ? 'disabled' : ''}>◀</button>
            <span style="font-size:12.5px;font-weight:700;">${curWeek.label}</span>
            <button class="nav-btn" id="wk-next" ${state.weekOffset === weekRanges.length - 1 ? 'disabled' : ''}>▶</button>
          </div>
        ` : ''}
      </div>
    `;

    if (state.ttMode === 'list') {
      html += S.days.map((day) => {
        const dayEvs = filteredEvents.filter((e) => e.date === day.date);
        if (!dayEvs.length) return '';
        return `
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${esc(day.label)} <span style="font-weight:500;color:var(--text-muted);">· ${esc(day.sub)}</span></h3>
              </div>
              ${day.isOpenDay ? '<span class="badge badge-open">빈 날</span>' : ''}
            </div>
            ${dayEvs.map((ev) => `
              <button class="tt-block ${ev.type}" data-ev-id="${ev.id}" style="margin-top:6px;">
                <span class="tt-block-time">${esc(ev.time)} · ${esc(ev.place)}</span>
                <span class="tt-block-title">${esc(ev.title)}</span>
              </button>
            `).join('')}
          </div>
        `;
      }).join('');
    } else {
      const hours = [];
      for (let h = 7; h <= 20; h++) hours.push(h);
      const pxPerHour = 44;
      const startMinBase = 7 * 60;
      const endMinMax = 21 * 60;
      const totalHeight = hours.length * pxPerHour;
      const colMin = state.ttMode === 'full' ? '125px' : 'minmax(112px, 1fr)';
      const gridCols = `48px repeat(${visibleDays.length}, ${colMin})`;

      html += `<div class="timetable-wrap"><div class="tt-grid" style="grid-template-columns:${gridCols};">`;
      html += `<div class="tt-head">시간</div>`;
      visibleDays.forEach((d) => {
        html += `<div class="tt-head ${d.isOpenDay ? 'is-open-day' : ''}">${esc(d.label)}<div style="font-size:10px;font-weight:500;">${esc(d.sub)}</div></div>`;
      });

      html += `<div class="tt-allday-label">종일</div>`;
      visibleDays.forEach((d) => {
        const allDayEvs = filteredEvents.filter((e) => e.date === d.date && e.isAllDay);
        html += `<div class="tt-allday-cell">${allDayEvs.map((ev) => `
          <button class="tt-block ${ev.type}" data-ev-id="${ev.id}">
            <span class="tt-block-title">${esc(ev.title)}</span>
          </button>
        `).join('')}</div>`;
      });

      html += `<div class="tt-time-axis" style="height:${totalHeight}px;">${hours.map((h) => `<div class="tt-hour-label">${String(h).padStart(2, '0')}:00</div>`).join('')}</div>`;
      visibleDays.forEach((d) => {
        const timedEvs = filteredEvents
          .filter((e) => e.date === d.date && !e.isAllDay)
          .map((e) => {
            const s = Math.max(startMinBase, toMinutes(e.start));
            const en = Math.min(endMinMax, Math.max(s + 45, toMinutes(e.end)));
            return { ev: e, s, en };
          });

        const blocksHtml = timedEvs.map((item, idx) => {
          const overlaps = timedEvs.filter((other, oIdx) => oIdx !== idx && item.s < other.en && other.s < item.en);
          let leftCss = 'left:3px;right:3px;';
          if (overlaps.length > 0) {
            const firstOverlapIdx = timedEvs.findIndex((other) => item.s < other.en && other.s < item.en);
            leftCss = idx === firstOverlapIdx
              ? 'left:3px;width:calc(50% - 4px);'
              : 'left:calc(50% + 1px);width:calc(50% - 4px);';
          }
          const topPx = ((item.s - startMinBase) / 60) * pxPerHour + 1;
          const heightPx = Math.max(32, ((item.en - item.s) / 60) * pxPerHour - 2);
          return `
            <button class="tt-abs-block ${item.ev.type}" data-ev-id="${item.ev.id}" style="top:${topPx.toFixed(1)}px;height:${heightPx.toFixed(1)}px;${leftCss}">
              <span class="tt-block-time">${esc(item.ev.time)}</span>
              <span class="tt-block-title">${esc(item.ev.title)}</span>
            </button>
          `;
        }).join('');

        html += `<div class="tt-day-col" style="height:${totalHeight}px;">${blocksHtml}</div>`;
      });

      html += `</div></div>
      <div class="card-meta" style="margin-top:8px;">07:00–20:00 시간대별 타임테이블입니다. 블록을 누르면 예약 정보·Google 지도가 열립니다.</div>`;
    }

    mainEl.innerHTML = html;
    mainEl.querySelectorAll('[data-who]').forEach((b) => b.addEventListener('click', () => {
      state.whoFilter = b.dataset.who; render();
    }));
    mainEl.querySelectorAll('[data-tt]').forEach((b) => b.addEventListener('click', () => {
      state.ttMode = b.dataset.tt; render();
    }));
    const prev = document.getElementById('wk-prev');
    const next = document.getElementById('wk-next');
    if (prev) prev.addEventListener('click', () => { if (state.weekOffset > 0) { state.weekOffset--; render(); } });
    if (next) next.addEventListener('click', () => { if (state.weekOffset < weekRanges.length - 1) { state.weekOffset++; render(); } });
    mainEl.querySelectorAll('[data-ev-id]').forEach((b) => b.addEventListener('click', () => {
      const ev = S.events.find((x) => x.id === b.dataset.evId);
      if (ev) renderEventModal(ev);
    }));
  }

  function renderEventsActivities() {
    let html = `
      <div class="banner-warn">
        <strong>크리스마스 연휴 핵심 주의:</strong> 12/25(금)은 코스트코·월마트·타겟·푸드랜드·하나우마 베이가 휴무이고, 12/24(목)은 대부분 조기 마감합니다. <strong>12/23(수)까지 식재료를 꼭 확보</strong>하세요.
      </div>
      <h2 class="section-title">12/14–12/27 오아후 현지 행사</h2>
      ${T.events.map((e) => `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${esc(e.title)}</h3>
              <div class="card-meta">${esc(e.when)}</div>
            </div>
            <span class="badge badge-info">행사</span>
          </div>
          <p style="margin:6px 0 8px;font-size:14px;">${esc(e.desc)}</p>
          <div style="display:flex;gap:10px;font-size:13px;font-weight:600;">
            ${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">공식/안내 보기 ↗</a>` : ''}
            ${e.mapUrl ? `<a href="${esc(e.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 ↗</a>` : ''}
          </div>
        </div>
      `).join('')}
      <h2 class="section-title">빈 시간대 맞춤 추천 코스</h2>
      ${T.activities.map((a) => `
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-open" style="margin-bottom:4px;">${esc(a.slotGroup)}</span>
              <h3 class="card-title">${esc(a.title)}</h3>
              <div class="card-meta">${esc(a.meta)}</div>
            </div>
          </div>
          <p style="margin:6px 0 8px;font-size:14px;">${esc(a.desc)}</p>
          <div style="display:flex;gap:10px;font-size:13px;font-weight:600;">
            ${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">상세·예약 안내 ↗</a>` : ''}
            ${a.mapUrl ? `<a href="${esc(a.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 ↗</a>` : ''}
          </div>
        </div>
      `).join('')}
    `;
    mainEl.innerHTML = html;
  }

  function renderDining() {
    const areas = ['전체', '와이키키·카파훌루', '알라모아나·카카아코', '노스쇼어·PCC 방면'];
    const list = state.diningArea === '전체'
      ? T.restaurants
      : T.restaurants.filter((r) => r.area === state.diningArea);

    let html = `
      <div class="card">
        <h3 class="card-title">세금(4.712%) + 팁 간편 계산기</h3>
        <div class="card-meta">오아후 주세(GET) 4.712% 전가 + 일반 식사 팁 15–20% (세전 금액 기준)</div>
        <div class="calc-grid">
          <div>
            <label style="font-size:12px;font-weight:700;">메뉴 금액 ($)</label>
            <input type="number" id="calc-amt" class="calc-input" value="60" min="0">
          </div>
          <div>
            <label style="font-size:12px;font-weight:700;">팁 비율 (%)</label>
            <input type="number" id="calc-tip" class="calc-input" value="18" min="0" max="30">
          </div>
        </div>
        <div id="calc-out" style="margin-top:8px;font-size:14px;font-weight:700;color:var(--primary);"></div>
      </div>
      <div class="chip-row">
        ${areas.map((a) => `<button class="chip ${state.diningArea === a ? 'active' : ''}" data-area="${a}">${a}</button>`).join('')}
      </div>
      ${list.map((r) => `
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-info" style="margin-bottom:4px;">${esc(r.area)}</span>
              <h3 class="card-title">${esc(r.name)}</h3>
              <div class="card-meta">${esc(r.hours)}</div>
            </div>
          </div>
          <p style="margin:6px 0 8px;font-size:14px;">${esc(r.note)}</p>
          <div style="display:flex;gap:10px;font-size:13px;font-weight:600;">
            ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">공식/상세 정보 ↗</a>` : ''}
            ${r.mapUrl ? `<a href="${esc(r.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 ↗</a>` : ''}
          </div>
        </div>
      `).join('')}
    `;
    mainEl.innerHTML = html;

    const amtEl = document.getElementById('calc-amt');
    const tipEl = document.getElementById('calc-tip');
    const outEl = document.getElementById('calc-out');
    function updateCalc() {
      const a = Math.max(0, parseFloat(amtEl.value) || 0);
      const t = Math.max(0, parseFloat(tipEl.value) || 0);
      const tax = a * 0.04712;
      const tip = a * (t / 100);
      const total = a + tax + tip;
      outEl.textContent = `세금 $${tax.toFixed(2)} + 팁 $${tip.toFixed(2)} = 총 $${total.toFixed(2)}`;
    }
    amtEl.addEventListener('input', updateCalc);
    tipEl.addEventListener('input', updateCalc);
    updateCalc();

    mainEl.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => {
      state.diningArea = b.dataset.area; render();
    }));
  }

  function renderDriving() {
    mainEl.innerHTML = `
      ${(T.drivingCards || []).map((c) => `
        <div class="${c.warn ? 'banner-warn' : 'card'}">
          <h3 class="card-title">${esc(c.title)}</h3>
          <ul class="clean-list">
            ${c.items.map((it) => `<li>${it}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
      <h2 class="section-title">2026 주요 주차 요금 & 주의</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>장소</th><th>요금</th><th>핵심 주의사항</th></tr></thead>
          <tbody>
            ${T.parkingTable.map((p) => `
              <tr>
                <td>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(p.place)}</strong></a>` : `<strong>${esc(p.place)}</strong>`}</td>
                <td>${esc(p.fee)}</td>
                <td>${esc(p.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderHotelPacking() {
    mainEl.innerHTML = `
      <h2 class="section-title">Aston Waikiki Sunset 2510호 가이드</h2>
      ${T.hotelInfo.map((h) => `
        <div class="card">
          <h3 class="card-title">${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener noreferrer">${esc(h.title)} ↗</a>` : esc(h.title)}</h3>
          <p style="margin:5px 0 0;font-size:14px;">${esc(h.desc)}</p>
        </div>
      `).join('')}
      <h2 class="section-title">프런트·직원용 원터치 영어 카드</h2>
      <div class="card-meta" style="margin-bottom:8px;">직접 말하기 부담스러울 때 '크게 보기'를 눌러 화면을 그대로 보여주세요.</div>
      ${T.phrases.map((p, idx) => `
        <div class="phrase-card">
          <div class="phrase-ko">${esc(p.ko)}</div>
          <div class="phrase-en">${esc(p.en)}</div>
          <div class="phrase-actions">
            <button class="btn-sm btn-primary-sm" data-copy="${idx}">복사하기</button>
            <button class="btn-sm" data-big="${idx}">크게 보기</button>
          </div>
        </div>
      `).join('')}
      <h2 class="section-title">4인 가족 맞춤 준비물 체크리스트</h2>
      ${T.packing.map((item) => {
        const done = !!state.checks[item.id];
        return `
          <label class="check-item ${done ? 'done' : ''}">
            <input type="checkbox" data-chk="${item.id}" ${done ? 'checked' : ''}>
            <div>
              <div class="check-text" style="font-weight:700;font-size:14px;">[${esc(item.cat)}] ${esc(item.text)}</div>
              <div class="card-meta">${esc(item.note)}</div>
            </div>
          </label>
        `;
      }).join('')}
    `;

    mainEl.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      copyText(T.phrases[Number(b.dataset.copy)].en);
    }));
    mainEl.querySelectorAll('[data-big]').forEach((b) => b.addEventListener('click', () => {
      const p = T.phrases[Number(b.dataset.big)];
      openModal(`
        <div class="card-header">
          <span class="badge badge-info">${esc(p.ko)}</span>
          <button class="btn-sm" id="modal-close-btn">닫기</button>
        </div>
        <div class="modal-big-text">${esc(p.en)}</div>
        <button class="btn-sm btn-primary-sm" id="modal-copy-btn">문장 복사하기</button>
      `);
      document.getElementById('modal-close-btn').addEventListener('click', closeModal);
      document.getElementById('modal-copy-btn').addEventListener('click', () => copyText(p.en));
    }));
    mainEl.querySelectorAll('[data-chk]').forEach((c) => c.addEventListener('change', () => {
      state.checks[c.dataset.chk] = c.checked;
      try { localStorage.setItem('hawaii2026_checks', JSON.stringify(state.checks)); } catch (e) {}
      render();
    }));
  }

  function renderSearch(q) {
    const kw = q.toLowerCase();
    const hits = [];
    S.events.forEach((e) => {
      if ((e.title + e.place + e.detail + e.date).toLowerCase().includes(kw)) {
        hits.push({ cat: `일정 · ${e.date}`, title: e.title, desc: `${e.time} · ${e.detail}`, ev: e });
      }
    });
    T.events.forEach((e) => {
      if ((e.title + e.when + e.desc).toLowerCase().includes(kw)) {
        hits.push({ cat: '오아후 행사', title: e.title, desc: `${e.when} · ${e.desc}`, url: e.url });
      }
    });
    T.activities.forEach((a) => {
      if ((a.title + a.slotGroup + a.desc).toLowerCase().includes(kw)) {
        hits.push({ cat: '추천 코스', title: a.title, desc: `${a.meta} · ${a.desc}`, url: a.url });
      }
    });
    T.restaurants.forEach((r) => {
      if ((r.name + r.area + r.note).toLowerCase().includes(kw)) {
        hits.push({ cat: `식당 · ${r.area}`, title: r.name, desc: `${r.hours} · ${r.note}`, url: r.url });
      }
    });
    T.hotelInfo.forEach((h) => {
      if ((h.title + h.desc).toLowerCase().includes(kw)) {
        hits.push({ cat: '숙소 2510호', title: h.title, desc: h.desc, url: h.url });
      }
    });
    T.phrases.forEach((p) => {
      if ((p.ko + p.en).toLowerCase().includes(kw)) {
        hits.push({ cat: '영어 카드', title: p.ko, desc: p.en });
      }
    });
    T.packing.forEach((p) => {
      if ((p.text + p.note + p.cat).toLowerCase().includes(kw)) {
        hits.push({ cat: `준비물 · ${p.cat}`, title: p.text, desc: p.note });
      }
    });

    if (!hits.length) {
      mainEl.innerHTML = `<div class="card"><div class="card-title">"${esc(q)}"에 대한 검색 결과가 없습니다.</div><div class="card-meta">예: 주유, 바베큐, 하나우마, 카시트, 우동, 12/25</div></div>`;
      return;
    }

    mainEl.innerHTML = `
      <div class="card-meta" style="margin-bottom:8px;">검색 결과 ${hits.length}건</div>
      ${hits.map((h, idx) => `
        <div class="card">
          <span class="badge badge-info" style="margin-bottom:4px;">${esc(h.cat)}</span>
          <h3 class="card-title">${esc(h.title)}</h3>
          <p style="margin:4px 0 6px;font-size:13.5px;">${esc(h.desc)}</p>
          ${h.ev ? `<button class="btn-sm btn-primary-sm" data-hit-ev="${idx}">일정 상세 보기</button>` : ''}
          ${h.url ? `<a class="btn-sm" href="${esc(h.url)}" target="_blank" rel="noopener noreferrer">출처 보기 ↗</a>` : ''}
        </div>
      `).join('')}
    `;
    mainEl.querySelectorAll('[data-hit-ev]').forEach((b) => b.addEventListener('click', () => {
      const hit = hits[Number(b.dataset.hitEv)];
      if (hit && hit.ev) renderEventModal(hit.ev);
    }));
  }

  function render() {
    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === state.tab && !state.searchQuery);
    });
    if (state.searchQuery.trim()) {
      renderSearch(state.searchQuery.trim());
      return;
    }
    if (state.tab === 'schedule') renderSchedule();
    else if (state.tab === 'events') renderEventsActivities();
    else if (state.tab === 'dining') renderDining();
    else if (state.tab === 'driving') renderDriving();
    else renderHotelPacking();
  }

  document.querySelectorAll('.nav-tab').forEach((t) => {
    t.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      searchClear.style.display = 'none';
      state.tab = t.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    searchClear.style.display = state.searchQuery ? 'block' : 'none';
    render();
  });

  searchClear.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    searchClear.style.display = 'none';
    render();
  });

  render();
})();
