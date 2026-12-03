(function () {
  const S = window.SCHEDULE_DATA;
  const T = window.TIPS_DATA;

  const state = {
    tab: 'schedule',
    ttMode: 'week',
    weekOffset: 0,
    exploreSub: 'momKids',
    hotelSub: 'hotel',
    diningArea: '전체',
    packCat: '전체',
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
    return String(str || '').replace(/[&<>"']/g, (m) => ({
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

  function toMinutes(hhmm) {
    const [h, m] = String(hhmm || '07:00').split(':').map(Number);
    return h * 60 + (m || 0);
  }

  function renderEventModal(ev) {
    const badge = ev.type === 'confirmed'
      ? '<span class="badge badge-confirmed">확정·예약</span>'
      : ev.type === 'dad'
        ? '<span class="badge badge-info">아빠 학회</span>'
        : ev.type === 'event'
          ? '<span class="badge badge-event">🎆 특별 이벤트</span>'
          : '<span class="badge badge-open">빈 시간 · 추천</span>';

    openModal(`
      <div class="card-header">
        <div>
          ${badge}
          <h3 style="margin:5px 0 2px;font-size:18px;">${esc(ev.title)}</h3>
        </div>
        <button class="btn-sm" id="modal-close-btn">✕ 닫기</button>
      </div>
      ${ev.img ? `<img class="modal-hero-img" src="${esc(ev.img)}" alt="${esc(ev.title)}" onerror="this.style.display='none'">` : ''}
      <div class="modal-kv-grid">
        <div class="modal-kv"><span class="modal-kv-label">🕒 시간</span>${esc(ev.date)} · ${esc(ev.time)}</div>
        <div class="modal-kv"><span class="modal-kv-label">👥 대상</span>${esc(ev.whoLabel || '온 가족')}</div>
        <div class="modal-kv"><span class="modal-kv-label">📍 장소</span>${esc(ev.place)}</div>
        <div class="modal-kv"><span class="modal-kv-label">🎫 예약/상태</span>${esc(ev.booking || '확인')}</div>
      </div>
      ${(ev.points && ev.points.length) ? `
        <div class="modal-sec">
          <div class="modal-sec-title">✅ 핵심 안내</div>
          <ul class="modal-list">${ev.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${(ev.bring && ev.bring.length) ? `
        <div class="modal-sec">
          <div class="modal-sec-title">🎒 챙길 것</div>
          <ul class="modal-list">${ev.bring.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${(ev.tips && ev.tips.length) ? `
        <div class="modal-sec">
          <div class="modal-sec-title">💡 동선·꿀팁</div>
          <ul class="modal-list">${ev.tips.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${(ev.warn && ev.warn.length) ? `
        <div class="modal-sec modal-sec-warn">
          <div class="modal-sec-title">⚠️ 꼭 주의할 점</div>
          <ul class="modal-list">${ev.warn.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        ${ev.mapUrl ? `<a class="btn-sm btn-primary-sm" href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Google 지도 길찾기 ↗</a>` : ''}
      </div>
    `);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  }

  function renderInfoModal(item) {
    openModal(`
      <div class="card-header">
        <div>
          ${item.badge ? `<span class="badge badge-info">${esc(item.badge)}</span>` : ''}
          <h3 style="margin:5px 0 2px;font-size:18px;">${esc(item.title || item.name)}</h3>
        </div>
        <button class="btn-sm" id="modal-close-btn">✕ 닫기</button>
      </div>
      ${item.img ? `<img class="modal-hero-img" src="${esc(item.img)}" alt="${esc(item.title || item.name)}" onerror="this.style.display='none'">` : ''}
      ${(item.hours || item.when || item.fee) ? `
        <div class="modal-kv-grid">
          ${(item.hours || item.when) ? `<div class="modal-kv"><span class="modal-kv-label">🕒 운영/일정</span>${esc(item.hours || item.when)}</div>` : ''}
          ${item.fee ? `<div class="modal-kv"><span class="modal-kv-label">💵 요금</span>${esc(item.fee)}</div>` : ''}
        </div>
      ` : ''}
      ${(item.bullets && item.bullets.length) ? `
        <div class="modal-sec">
          <div class="modal-sec-title">📌 한눈에 요약</div>
          <ul class="modal-list">${item.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${(item.details && item.details.length) ? `
        <div class="modal-sec ${item.warn ? 'modal-sec-warn' : ''}">
          <div class="modal-sec-title">${item.warn ? '⚠️ 상세 주의사항' : '💡 상세 가이드 & 팁'}</div>
          <ul class="modal-list">${item.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        ${item.mapUrl ? `<a class="btn-sm btn-primary-sm" href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Google 지도 보기 ↗</a>` : ''}
      </div>
    `);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  }

  function renderSchedule() {
    const weekRanges = [
      { label: '12/14–12/17', start: 0, end: 4 },
      { label: '12/18–12/21', start: 4, end: 8 },
      { label: '12/22–12/25', start: 8, end: 12 },
      { label: '12/26–12/27', start: 12, end: 14 }
    ];
    const curWeek = weekRanges[state.weekOffset];
    const visibleDays = state.ttMode === 'full' ? S.days : S.days.slice(curWeek.start, curWeek.end);

    let html = `
      <div class="tt-controls">
        <div class="seg-group">
          <button class="seg-btn ${state.ttMode === 'week' ? 'active' : ''}" data-tt="week">주간 달력</button>
          <button class="seg-btn ${state.ttMode === 'full' ? 'active' : ''}" data-tt="full">14일 전체</button>
          <button class="seg-btn ${state.ttMode === 'list' ? 'active' : ''}" data-tt="list">리스트</button>
        </div>
        ${state.ttMode === 'week' ? `
          <div class="week-nav">
            <button class="nav-btn" id="wk-prev" ${state.weekOffset === 0 ? 'disabled' : ''}>◀</button>
            <span style="font-size:12.5px;font-weight:800;">${curWeek.label}</span>
            <button class="nav-btn" id="wk-next" ${state.weekOffset === weekRanges.length - 1 ? 'disabled' : ''}>▶</button>
          </div>
        ` : ''}
      </div>
    `;

    if (state.ttMode === 'list') {
      html += S.days.map((day) => {
        const dayEvs = S.events.filter((e) => e.date === day.date);
        return `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">${esc(day.label)} <span style="font-weight:500;color:var(--text-muted);">· ${esc(day.sub)}</span></h3>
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
      const pxPerHour = 37;
      const startMinBase = 7 * 60;
      const endMinMax = 21 * 60;
      const totalHeight = hours.length * pxPerHour;
      const colMin = state.ttMode === 'full' ? '122px' : 'minmax(108px, 1fr)';
      const gridCols = `44px repeat(${visibleDays.length}, ${colMin})`;

      html += `<div class="timetable-wrap"><div class="tt-grid" style="grid-template-columns:${gridCols};">`;
      html += `<div class="tt-head">시간</div>`;
      visibleDays.forEach((d) => {
        html += `<div class="tt-head ${d.isOpenDay ? 'is-open-day' : ''}">${esc(d.label)}<div style="font-size:10px;font-weight:500;">${esc(d.sub)}</div></div>`;
      });

      html += `<div class="tt-time-axis" style="height:${totalHeight}px;">${hours.map((h) => `<div class="tt-hour-label">${String(h).padStart(2, '0')}:00</div>`).join('')}</div>`;
      visibleDays.forEach((d) => {
        const timedEvs = S.events
          .filter((e) => e.date === d.date)
          .map((e) => {
            const s = Math.max(startMinBase, toMinutes(e.start));
            const en = Math.min(endMinMax, Math.max(s + 50, toMinutes(e.end)));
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
          const heightPx = Math.max(30, ((item.en - item.s) / 60) * pxPerHour - 2);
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
      <div class="card-meta" style="margin-top:6px;">일정 블록을 누르면 예약정보·준비물·주의사항·지도가 크게 열립니다.</div>`;
    }

    mainEl.innerHTML = html;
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

  function renderMediaCards(list, keyPrefix) {
    return list.map((item, idx) => `
      <div class="card card-clickable" data-info-key="${keyPrefix}" data-info-idx="${idx}">
        <div class="media-card">
          ${item.img ? `<img class="media-thumb" src="${esc(item.img)}" alt="${esc(item.title || item.name)}" loading="lazy" onerror="this.style.display='none'">` : ''}
          <div class="media-body">
            <div class="badge-row">
              ${item.badge ? `<span class="badge badge-info">${esc(item.badge)}</span>` : ''}
              ${item.area ? `<span class="badge badge-open">${esc(item.area)}</span>` : ''}
            </div>
            <h3 class="card-title">${esc(item.title || item.name)}</h3>
            <div class="card-meta">🕒 ${esc(item.hours || item.when || '')}</div>
            <ul class="bullet-mini">
              ${(item.bullets || []).map((b) => `<li>• ${esc(b)}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="card-footer">
          <span style="color:var(--primary);">자세히 보기 (팁·요금) →</span>
          ${item.mapUrl ? `<a href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">🗺️ 지도 ↗</a>` : ''}
        </div>
      </div>
    `).join('');
  }

  function bindInfoCards(mapObj) {
    mainEl.querySelectorAll('[data-info-key]').forEach((el) => {
      el.addEventListener('click', () => {
        const arr = mapObj[el.dataset.infoKey];
        const item = arr && arr[Number(el.dataset.infoIdx)];
        if (item) renderInfoModal(item);
      });
    });
  }

  function renderExplore() {
    let content = '';
    if (state.exploreSub === 'momKids') {
      content = `
        <div class="banner-warn" style="background:var(--primary-soft);border-color:#bae6fd;color:#0c4a6e;">
          <strong>👩‍👧‍👦 12/15(화)–18(금) 학회 기간 전용:</strong> 아빠 없이 숙소 도보권·단거리로 만 5세·만 2세와 편하게 다녀올 곳(우천 시 실내 포함)입니다.
        </div>
        ${renderMediaCards(T.momKids, 'momKids')}
      `;
    } else if (state.exploreSub === 'familyCourses') {
      content = `
        <div class="banner-warn">
          <strong>⚠️ 연휴 휴무 체크:</strong> 12/25(금)은 대부분 유료 관광지 휴무 → <strong>카일루아 비치·마카푸우 등대</strong> 추천!
        </div>
        ${renderMediaCards(T.familyCourses, 'familyCourses')}
      `;
    } else {
      content = renderMediaCards(T.events, 'events');
    }

    mainEl.innerHTML = `
      <div class="sub-tabs">
        <button class="sub-tab-btn ${state.exploreSub === 'momKids' ? 'active' : ''}" data-esub="momKids">👩‍👧‍👦 학회(엄마+아이)</button>
        <button class="sub-tab-btn ${state.exploreSub === 'familyCourses' ? 'active' : ''}" data-esub="familyCourses">🗺️ 가족 추천코스</button>
        <button class="sub-tab-btn ${state.exploreSub === 'events' ? 'active' : ''}" data-esub="events">🎄 12월 행사</button>
      </div>
      ${content}
    `;
    mainEl.querySelectorAll('[data-esub]').forEach((b) => b.addEventListener('click', () => {
      state.exploreSub = b.dataset.esub; render();
    }));
    bindInfoCards({ momKids: T.momKids, familyCourses: T.familyCourses, events: T.events });
  }

  function renderDining() {
    const areas = ['전체', '와이키키·카파훌루', '알라모아나·카카아코', '다이아몬드헤드·동부', '노스쇼어·PCC 방면'];
    const list = state.diningArea === '전체'
      ? T.restaurants
      : T.restaurants.filter((r) => r.area === state.diningArea);

    mainEl.innerHTML = `
      <div class="card">
        <h3 class="card-title">🧮 세금(4.712%) + 팁 간편 계산기</h3>
        <div class="calc-grid">
          <div>
            <label style="font-size:11.5px;font-weight:700;">메뉴 금액 ($)</label>
            <input type="number" id="calc-amt" class="calc-input" value="60" min="0">
          </div>
          <div>
            <label style="font-size:11.5px;font-weight:700;">팁 비율 (%)</label>
            <input type="number" id="calc-tip" class="calc-input" value="18" min="0" max="30">
          </div>
        </div>
        <div id="calc-out" style="margin-top:8px;font-size:13.5px;font-weight:800;color:var(--primary);"></div>
      </div>
      <div class="chip-row">
        ${areas.map((a) => `<button class="chip ${state.diningArea === a ? 'active' : ''}" data-area="${a}">${a}</button>`).join('')}
      </div>
      ${renderMediaCards(list, 'restaurants')}
    `;

    const amtEl = document.getElementById('calc-amt');
    const tipEl = document.getElementById('calc-tip');
    const outEl = document.getElementById('calc-out');
    function updateCalc() {
      const a = Math.max(0, parseFloat(amtEl.value) || 0);
      const t = Math.max(0, parseFloat(tipEl.value) || 0);
      const tax = a * 0.04712;
      const tip = a * (t / 100);
      outEl.textContent = `세금 $${tax.toFixed(2)} + 팁 $${tip.toFixed(2)} = 총 $${(a + tax + tip).toFixed(2)}`;
    }
    amtEl.addEventListener('input', updateCalc);
    tipEl.addEventListener('input', updateCalc);
    updateCalc();

    mainEl.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => {
      state.diningArea = b.dataset.area; render();
    }));
    bindInfoCards({ restaurants: list });
  }

  function renderDriving() {
    mainEl.innerHTML = `
      ${renderMediaCards(T.drivingCards, 'drivingCards')}
      <h2 class="section-title">🅿️ 2026 주요 주차 요금 & 주의</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>장소</th><th>요금</th><th>핵심 주의사항</th></tr></thead>
          <tbody>
            ${T.parkingTable.map((p) => `
              <tr>
                <td><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(p.place)}</strong></a></td>
                <td>${esc(p.fee)}</td>
                <td>${esc(p.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    bindInfoCards({ drivingCards: T.drivingCards });
  }

  function renderHotelPacking() {
    let content = '';
    if (state.hotelSub === 'hotel') {
      content = renderMediaCards(T.hotelInfo, 'hotelInfo');
    } else if (state.hotelSub === 'phrases') {
      content = `
        <div class="card-meta" style="margin-bottom:8px;">프런트·직원에게 직접 말하기 부담스러울 때 <strong>'크게 보기'</strong>를 눌러 화면을 보여주세요.</div>
        ${T.phrases.map((p, idx) => `
          <div class="phrase-card">
            <div class="phrase-ko">💬 ${esc(p.ko)}</div>
            <div class="phrase-en">${esc(p.en)}</div>
            <div class="phrase-actions">
              <button class="btn-sm btn-primary-sm" data-copy="${idx}">복사하기</button>
              <button class="btn-sm" data-big="${idx}">크게 보기</button>
            </div>
          </div>
        `).join('')}
      `;
    } else {
      const cats = ['전체', '서류·차량', '물놀이', '날씨·아이·기내', '숙소·바베큐', '현지 마트 구매'];
      const totalCnt = T.packing.length;
      const doneCnt = T.packing.filter((i) => state.checks[i.id]).length;
      const pct = Math.round((doneCnt / totalCnt) * 100);
      const list = state.packCat === '전체' ? T.packing : T.packing.filter((i) => i.cat === state.packCat);

      content = `
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🎒 준비물·꿀템 체크 (${doneCnt} / ${totalCnt})</h3>
            <span class="badge badge-confirmed">${pct}% 완료</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <div class="card-meta">만 5세·만 2세(30개월), 2510호 풀키친·6층 바베큐, 12월 날씨 기준</div>
        </div>
        <div class="chip-row">
          ${cats.map((c) => `<button class="chip ${state.packCat === c ? 'active' : ''}" data-pcat="${c}">${c}</button>`).join('')}
        </div>
        ${list.map((item) => {
          const done = !!state.checks[item.id];
          return `
            <label class="check-item ${done ? 'done' : ''}">
              <input type="checkbox" data-chk="${item.id}" ${done ? 'checked' : ''}>
              <div style="flex:1;">
                <div class="check-text" style="font-weight:700;font-size:13.5px;"><span class="badge badge-info" style="margin-right:4px;">${esc(item.cat)}</span>${esc(item.text)}</div>
                <div class="card-meta" style="margin-top:3px;">${esc(item.note)}</div>
                ${item.img ? `<img src="${esc(item.img)}" alt="${esc(item.text)}" loading="lazy" style="width:100%;max-height:110px;object-fit:cover;border-radius:8px;margin-top:6px;" onerror="this.style.display='none'">` : ''}
              </div>
            </label>
          `;
        }).join('')}
      `;
    }

    mainEl.innerHTML = `
      <div class="sub-tabs">
        <button class="sub-tab-btn ${state.hotelSub === 'hotel' ? 'active' : ''}" data-hsub="hotel">🏨 숙소 2510호</button>
        <button class="sub-tab-btn ${state.hotelSub === 'phrases' ? 'active' : ''}" data-hsub="phrases">🗣️ 영어카드</button>
        <button class="sub-tab-btn ${state.hotelSub === 'packing' ? 'active' : ''}" data-hsub="packing">🎒 준비물·꿀템</button>
      </div>
      ${content}
    `;

    mainEl.querySelectorAll('[data-hsub]').forEach((b) => b.addEventListener('click', () => {
      state.hotelSub = b.dataset.hsub; render();
    }));
    bindInfoCards({ hotelInfo: T.hotelInfo });
    mainEl.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      copyText(T.phrases[Number(b.dataset.copy)].en);
    }));
    mainEl.querySelectorAll('[data-big]').forEach((b) => b.addEventListener('click', () => {
      const p = T.phrases[Number(b.dataset.big)];
      openModal(`
        <div class="card-header">
          <span class="badge badge-info">${esc(p.ko)}</span>
          <button class="btn-sm" id="modal-close-btn">✕ 닫기</button>
        </div>
        <div class="modal-big-text">${esc(p.en)}</div>
        <button class="btn-sm btn-primary-sm" id="modal-copy-btn">문장 복사하기</button>
      `);
      document.getElementById('modal-close-btn').addEventListener('click', closeModal);
      document.getElementById('modal-copy-btn').addEventListener('click', () => copyText(p.en));
    }));
    mainEl.querySelectorAll('[data-pcat]').forEach((b) => b.addEventListener('click', () => {
      state.packCat = b.dataset.pcat; render();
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
      if ((e.title + e.place + e.date + (e.points || []).join(' ')).toLowerCase().includes(kw)) {
        hits.push({ cat: `일정 · ${e.date}`, title: e.title, desc: `${e.time} · ${e.place}`, ev: e });
      }
    });
    [
      ['학회(엄마+아이)', T.momKids],
      ['가족 추천코스', T.familyCourses],
      ['12월 행사', T.events],
      ['식당', T.restaurants],
      ['렌트·운전', T.drivingCards],
      ['숙소 2510호', T.hotelInfo]
    ].forEach(([label, arr]) => {
      arr.forEach((item) => {
        const hay = (item.title || item.name || '') + ' ' + (item.area || '') + ' ' + (item.bullets || []).join(' ') + ' ' + (item.details || []).join(' ');
        if (hay.toLowerCase().includes(kw)) {
          hits.push({ cat: label, title: item.title || item.name, desc: (item.bullets || [])[0] || '', info: item });
        }
      });
    });
    T.packing.forEach((p) => {
      if ((p.text + p.note + p.cat).toLowerCase().includes(kw)) {
        hits.push({ cat: `준비물 · ${p.cat}`, title: p.text, desc: p.note });
      }
    });

    if (!hits.length) {
      mainEl.innerHTML = `<div class="card"><div class="card-title">"${esc(q)}" 검색 결과가 없습니다.</div><div class="card-meta">예: 불꽃놀이, 주유, 바베큐, 동물원, 우동, 카시트, 선크림</div></div>`;
      return;
    }

    mainEl.innerHTML = `
      <div class="card-meta" style="margin-bottom:8px;">검색 결과 ${hits.length}건</div>
      ${hits.map((h, idx) => `
        <div class="card card-clickable" data-hit-idx="${idx}">
          <span class="badge badge-info" style="margin-bottom:4px;">${esc(h.cat)}</span>
          <h3 class="card-title">${esc(h.title)}</h3>
          <div class="card-meta" style="margin-top:3px;">${esc(h.desc)}</div>
        </div>
      `).join('')}
    `;
    mainEl.querySelectorAll('[data-hit-idx]').forEach((el) => el.addEventListener('click', () => {
      const h = hits[Number(el.dataset.hitIdx)];
      if (h.ev) renderEventModal(h.ev);
      else if (h.info) renderInfoModal(h.info);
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
    else if (state.tab === 'events') renderExplore();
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
