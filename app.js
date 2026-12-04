(function () {
  const S = window.SCHEDULE_DATA;
  const T = window.TIPS_DATA;

  const state = {
    tab: 'schedule',
    calMode: 'grid',
    activeDate: '12/14',
    exploreSub: 'familyCourses',
    guideSub: 'domesticPkg',
    guideOpen: { 'dp-hana': true, 'gb-lp': true, 'gt-trafalgar': true },
    driveSub: 'hertz',
    hotelSub: 'hotel',
    shopSub: 'instant',
    shopInstantCat: '전체',
    shopGrocCat: '전체',
    shopGiftCat: '전체',
    shopDealCat: '전체',
    diningArea: '전체',
    packCat: '전체',
    diningChipScroll: 0,
    packChipScroll: 0,
    dateJumpScroll: 0,
    stripScrolls: {},
    checks: {}
  };

  try {
    const saved = localStorage.getItem('hawaii2026_checks');
    if (saved) state.checks = JSON.parse(saved);
  } catch (e) {}

  const shell = document.getElementById('app-shell');
  const sheetBg = document.getElementById('sheet-bg');
  const sheetBody = document.getElementById('sheet-body');
  const toastEl = document.getElementById('toast');


  function bindStripScroll(el, key) {
    if (!el) return;
    if (typeof state.stripScrolls[key] === 'number') {
      el.scrollLeft = state.stripScrolls[key];
    }
    el.addEventListener('scroll', () => {
      state.stripScrolls[key] = el.scrollLeft;
    }, { passive: true });
  }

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

  function openSheet(html) {
    sheetBody.innerHTML = `<div class="sheet-handle"></div>${html}`;
    sheetBg.classList.add('open');
  }

  function closeSheet() {
    sheetBg.classList.remove('open');
  }

  sheetBg.addEventListener('click', (e) => {
    if (e.target === sheetBg) closeSheet();
  });

  function copyText(text, label) {
    const msg = label || '클립보드에 복사했습니다';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  function toMinutes(hhmm) {
    const [h, m] = String(hhmm || '07:00').split(':').map(Number);
    return h * 60 + (m || 0);
  }

  function openPassWallet() {
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div>
          <span class="tag palm">확정 예약 & 퀵 주소</span>
          <h3 style="margin:4px 0 0;font-size:18px;">예약 패스 지갑</h3>
        </div>
        <button class="btn" id="sheet-close">닫기</button>
      </div>
      ${S.quickPass.map((p, i) => `
        <div class="e-card" style="padding:11px 12px;margin-bottom:8px;">
          <div style="font-size:11.5px;font-weight:800;color:var(--ocean);">${esc(p.label)}</div>
          <div style="font-size:14px;font-weight:700;margin-top:2px;">${esc(p.value)}</div>
          ${p.sub ? `<div class="e-sub">${esc(p.sub)}</div>` : ''}
          ${p.copy ? `<button class="btn soft" data-pcopy="${i}" style="margin-top:7px;">영문 주소 복사: ${esc(p.copy)}</button>` : ''}
        </div>
      `).join('')}
      <div class="sec-box warn">
        <div class="sec-head">긴급 연락처</div>
        <ul class="sec-list">
          <li>미국 긴급 신고 (경찰·구급·소방): <strong>911</strong></li>
          <li>Aston Waikiki Sunset 프런트: <strong>(808) 922-0511</strong></li>
        </ul>
      </div>
    `);
    document.getElementById('sheet-close').addEventListener('click', closeSheet);
    sheetBody.querySelectorAll('[data-pcopy]').forEach((b) => b.addEventListener('click', () => {
      copyText(S.quickPass[Number(b.dataset.pcopy)].copy, '영문 주소를 복사했습니다');
    }));
  }

  function openSearchSheet() {
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:17px;">전체 통합 검색</h3>
        <button class="btn" id="sheet-close">닫기</button>
      </div>
      <input type="search" id="modal-search-inp" class="inp" placeholder="어린이집, 코스트코, 람부탄, 딘앤델루카, 올루카이, 세포라, 스왑밋..." autocomplete="off">
      <div id="modal-search-res" style="margin-top:10px;"></div>
    `);
    document.getElementById('sheet-close').addEventListener('click', closeSheet);
    const inp = document.getElementById('modal-search-inp');
    const res = document.getElementById('modal-search-res');
    setTimeout(() => inp.focus(), 60);

    function runSearch() {
      const kw = inp.value.trim().toLowerCase();
      if (!kw) {
        res.innerHTML = '<div class="e-sub">일정, 명소, 식당, 쇼핑(간편식·식재료·선물·득템), 운전·주차, 안전 꿀팁, 숙소, 영어카드, 준비물을 한 번에 검색합니다.</div>';
        return;
      }
      const hits = [];
      S.events.forEach((e) => {
        if ((e.title + e.place + e.date + (e.points || []).join(' ')).toLowerCase().includes(kw)) {
          hits.push({ cat: `일정 · ${e.date}`, title: e.title, sub: `${e.time} · ${e.place}`, action: () => renderEventModal(e) });
        }
      });
      const shop = T.shopping || {};
      [
        ['학회(엄마+아이)', T.momKids || []],
        ['가족 코스', T.familyCourses || []],
        ['12월 행사', T.events || []],
        ['맛집', T.restaurants || []],
        ['Hertz·운전', T.drivingCards || []],
        ['안전·꿀팁', T.safetyTips || []],
        ['숙소 2510호', T.hotelInfo || []],
        ['쇼핑 · 간편식', shop.instant || []],
        ['쇼핑 · 과일·식재료', shop.groceries || []],
        ['쇼핑 · 선물', shop.gifts || []],
        ['쇼핑 · 득템', shop.mustBuys || []]
      ].forEach(([label, arr]) => {
        arr.forEach((it) => {
          const tblTxt = (it.table && it.table.rows) ? it.table.rows.map((r) => r.join(' ')).join(' ') : '';
          const hay = (it.title || it.name || '') + ' ' + (it.area || '') + ' ' + (it.group || '') + ' ' + (it.review || '') + ' ' + (it.bullets || []).join(' ') + ' ' + (it.details || []).join(' ') + ' ' + tblTxt;
          if (hay.toLowerCase().includes(kw)) {
            hits.push({ cat: label, title: it.title || it.name, sub: (it.bullets || [])[0] || '', action: () => renderInfoModal(it) });
          }
        });
      });
      T.parkingTable.forEach((p) => {
        if ((p.place + p.fee + p.note).toLowerCase().includes(kw)) {
          hits.push({ cat: '주차요금', title: p.place, sub: `${p.fee} · ${p.note}`, action: () => { closeSheet(); state.tab = 'driving'; state.driveSub = 'parking'; render(); } });
        }
      });
      T.phrases.forEach((p) => {
        if ((p.ko + p.en).toLowerCase().includes(kw)) {
          hits.push({ cat: '영어카드', title: p.ko, sub: p.en, action: () => openPhraseBig(p) });
        }
      });
      T.packing.forEach((p) => {
        if ((p.text + p.note + p.cat).toLowerCase().includes(kw)) {
          hits.push({ cat: `준비물 · ${p.cat}`, title: p.text, sub: p.note, action: () => { closeSheet(); state.tab = 'hotel'; state.hotelSub = 'packing'; render(); } });
        }
      });

      if (!hits.length) {
        res.innerHTML = `<div class="e-card"><div class="e-title">"${esc(inp.value)}" 검색 결과 없음</div></div>`;
        return;
      }
      res.innerHTML = `<div class="e-sub" style="margin-bottom:6px;">검색 결과 ${hits.length}건</div>` + hits.map((h, i) => `
        <div class="e-card clickable" data-sh="${i}" style="padding:10px 12px;margin-bottom:7px;">
          <span class="tag">${esc(h.cat)}</span>
          <div class="e-title" style="margin-top:3px;font-size:14px;">${esc(h.title)}</div>
          <div class="e-sub">${esc(h.sub)}</div>
        </div>
      `).join('');
      res.querySelectorAll('[data-sh]').forEach((el) => el.addEventListener('click', () => hits[Number(el.dataset.sh)].action()));
    }
    inp.addEventListener('input', runSearch);
    runSearch();
  }

  function openPhraseBig(p) {
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="tag">${esc(p.ko)}</span>
        <button class="btn" id="sheet-close">닫기</button>
      </div>
      <div class="big-phrase">${esc(p.en)}</div>
      <button class="btn ocean" id="sheet-copy">영어 문장 복사하기</button>
    `);
    document.getElementById('sheet-close').addEventListener('click', closeSheet);
    document.getElementById('sheet-copy').addEventListener('click', () => copyText(p.en, '영어 문장을 복사했습니다'));
  }

  const EV_STATUS = {
    confirmed: { label: '확정', icon: '✅', modalTag: '<span class="tag palm">✅ 확정 일정</span>' },
    dad: { label: '학회', icon: '🎓', modalTag: '<span class="tag">🎓 아빠 학회 확정</span>' },
    event: { label: '이벤트', icon: '🎆', modalTag: '<span class="tag plum">🎆 특별 이벤트</span>' },
    recommended: { label: '추천', icon: '💡', modalTag: '<span class="tag muted">💡 추천 · 고려중</span>' },
    open: { label: '자유', icon: '🌿', modalTag: '<span class="tag muted">🌿 자유 · 휴식</span>' }
  };

  function renderEventModal(ev) {
    const st = EV_STATUS[ev.type] || EV_STATUS.open;
    const tagMap = {
      confirmed: st.modalTag,
      dad: st.modalTag,
      event: st.modalTag,
      recommended: st.modalTag,
      open: st.modalTag
    };
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          ${tagMap[ev.type] || ''}
          <h3 style="margin:5px 0 0;font-size:18px;letter-spacing:-0.02em;">${esc(ev.title)}</h3>
        </div>
        <button class="btn" id="sheet-close">닫기</button>
      </div>
      ${ev.img ? `<img class="sheet-img" src="${esc(ev.img)}" alt="${esc(ev.title)}" onerror="this.style.display='none'">` : ''}
      <div class="kv-grid">
        <div class="kv"><small>일시</small>${esc(ev.date)} · ${esc(ev.time)}</div>
        <div class="kv"><small>대상</small>${esc(ev.whoLabel || '온 가족')}</div>
        <div class="kv"><small>장소</small>${esc(ev.place)}</div>
        <div class="kv"><small>상태/예약</small>${esc(ev.booking || '확인')}</div>
      </div>
      ${(ev.points && ev.points.length) ? `<div class="sec-box"><div class="sec-head">핵심 안내</div><ul class="sec-list">${ev.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${(ev.bring && ev.bring.length) ? `<div class="sec-box"><div class="sec-head">챙길 것</div><ul class="sec-list">${ev.bring.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${(ev.tips && ev.tips.length) ? `<div class="sec-box"><div class="sec-head">동선 · 실전 팁</div><ul class="sec-list">${ev.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${(ev.warn && ev.warn.length) ? `<div class="sec-box warn"><div class="sec-head">꼭 주의할 점</div><ul class="sec-list">${ev.warn.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${(() => {
        const refs = (ev.exploreRefs || []).map((r) => {
          const list = (window.TIPS_DATA && window.TIPS_DATA[r.sub]) || [];
          const found = list.find((it) => (it.title || it.name) === r.title);
          return found ? { ref: r, item: found } : null;
        }).filter(Boolean);
        if (!refs.length) return '';
        return `
          <div class="sec-box exp-link-box">
            <div class="sec-head">탐험 상세 가이드 바로가기</div>
            <div class="exp-link-list">
              ${refs.map((x, ri) => `
                <button type="button" class="exp-link-btn" data-exp-ref="${ri}">
                  <span class="exp-link-main">
                    <strong>${esc(x.ref.label || x.item.title)}</strong>
                    <small>${esc(x.item.badge || '')}${x.item.gallery && x.item.gallery.length ? ' · 사진 ' + x.item.gallery.length + '장' : ''}</small>
                  </span>
                  <span class="exp-link-arr">보기 →</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      })()}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        ${ev.mapUrl ? `<a class="btn ocean" href="${esc(ev.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 길찾기 ↗</a>` : ''}
        ${ev.jumpTab ? `<button class="btn soft" id="sheet-jump">${esc(ev.jumpTab.label)} →</button>` : ''}
      </div>
    `);
    document.getElementById('sheet-close').addEventListener('click', closeSheet);
    document.querySelectorAll('[data-exp-ref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const refs = (ev.exploreRefs || []).map((r) => {
          const list = (window.TIPS_DATA && window.TIPS_DATA[r.sub]) || [];
          const found = list.find((it) => (it.title || it.name) === r.title);
          return found ? { ref: r, item: found } : null;
        }).filter(Boolean);
        const picked = refs[Number(btn.dataset.expRef)];
        if (picked) renderInfoModal(picked.item, { fromEvent: ev, sub: picked.ref.sub });
      });
    });
    const jmp = document.getElementById('sheet-jump');
    if (jmp && ev.jumpTab) {
      jmp.addEventListener('click', () => {
        closeSheet();
        state.tab = ev.jumpTab.tab;
        if (ev.jumpTab.sub && state.tab === 'explore') state.exploreSub = ev.jumpTab.sub;
        if (ev.jumpTab.sub && state.tab === 'driving') state.driveSub = ev.jumpTab.sub;
        if (ev.jumpTab.sub && state.tab === 'hotel') state.hotelSub = ev.jumpTab.sub;
        if (ev.jumpTab.sub && state.tab === 'shopping') state.shopSub = ev.jumpTab.sub;
        if (ev.jumpTab.area && state.tab === 'dining') state.diningArea = ev.jumpTab.area;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function renderInfoModal(item, opts) {
    const fromEvent = opts && opts.fromEvent;
    const fromSub = opts && opts.sub;
    openSheet(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          ${item.badge ? `<span class="tag ${item.warn ? 'coral' : ''}">${esc(item.badge)}</span>` : ''}
          <h3 style="margin:5px 0 0;font-size:18px;letter-spacing:-0.02em;">${esc(item.title || item.name)}</h3>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          ${fromEvent ? '<button class="btn soft" id="sheet-back-ev">← 일정</button>' : ''}
          <button class="btn" id="sheet-close">닫기</button>
        </div>
      </div>
      ${item.img ? `<img class="sheet-img" src="${esc(item.img)}" alt="${esc(item.title || item.name)}" onerror="this.style.display='none'">` : ''}
      ${(item.hours || item.when || item.fee) ? `
        <div class="kv-grid">
          ${(item.hours || item.when) ? `<div class="kv"><small>운영 / 일정</small>${esc(item.hours || item.when)}</div>` : ''}
          ${item.fee ? `<div class="kv"><small>요금 / 가격</small>${esc(item.fee)}</div>` : ''}
        </div>
      ` : ''}
      ${(item.bullets && item.bullets.length) ? `<div class="sec-box"><div class="sec-head">핵심 포인트</div><ul class="sec-list">${item.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>` : ''}
      ${(item.table && item.table.rows && item.table.rows.length) ? `<div class="sec-box"><div class="sec-head">${esc(item.table.title || '품목별 상세 가격 & 가이드')} (← 좌우 스크롤)</div><div class="tbl-wrap"><table><thead><tr>${item.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${item.table.rows.map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${esc(c)}</strong>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>` : ''}
      ${(item.details && item.details.length) ? `<div class="sec-box ${item.warn ? 'warn' : ''}"><div class="sec-head">${item.warn ? '상세 주의사항' : '상세 가이드'}</div><ul class="sec-list">${item.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}
      ${item.review ? `<div class="sec-box" style="background:rgba(13,148,136,0.06);border-left:3px solid var(--ocean,#0d9488);"><div class="sec-head">추천 이유 · 한줄 후기</div><div style="font-size:13px;line-height:1.55;">${esc(item.review)}</div></div>` : ''}${(item.gallery && item.gallery.length) ? `<div class="sec-box"><div class="sec-head">참고 사진 (${item.gallery.length}장 · 좌우 스와이프)</div><div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:6px;">${item.gallery.map((g, idx) => `<div style="flex:0 0 86%;scroll-snap-align:start;border-radius:10px;overflow:hidden;border:1px solid rgba(0,0,0,0.08);background:#fff;"><img src="${esc(g.src)}" alt="${esc(g.cap || item.title || item.name)}" style="width:100%;height:190px;object-fit:cover;display:block;" onerror="this.style.display='none'"><div style="padding:8px 10px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;font-size:12px;line-height:1.4;color:#334155;"><span>${esc(g.cap || '')}</span><span style="flex-shrink:0;color:#64748b;font-weight:600;">${idx + 1} / ${item.gallery.length}</span></div></div>`).join('')}</div></div>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        ${item.mapUrl ? `<a class="btn ocean" href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer">Google 지도 열기 ↗</a>` : ''}
        ${fromSub ? `<button class="btn soft" id="sheet-go-explore">탐험 탭에서 보기 →</button>` : ''}
      </div>
    `);
    document.getElementById('sheet-close').addEventListener('click', closeSheet);
    const backBtn = document.getElementById('sheet-back-ev');
    if (backBtn && fromEvent) {
      backBtn.addEventListener('click', () => renderEventModal(fromEvent));
    }
    const goExpBtn = document.getElementById('sheet-go-explore');
    if (goExpBtn && fromSub) {
      goExpBtn.addEventListener('click', () => {
        closeSheet();
        state.tab = 'explore';
        state.exploreSub = fromSub;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function renderSchedule() {
    let html = `
      <div class="cal-toolbar">
        <div class="date-jump-strip" id="date-jump-strip">
          ${S.days.map((d, idx) => `
            <button class="date-pill ${d.isOpenDay ? 'open-day' : ''} ${state.activeDate === d.date ? 'active' : ''}" data-jidx="${idx}" data-jdate="${d.date}">
              ${d.short}일<span>${d.dow}</span>
            </button>
          `).join('')}
        </div>
        <div class="mode-switch">
          <button class="mode-btn ${state.calMode === 'grid' ? 'active' : ''}" data-cmode="grid">달력</button>
          <button class="mode-btn ${state.calMode === 'list' ? 'active' : ''}" data-cmode="list">목록</button>
        </div>
      </div>
      <div class="cal-legend">
        <span class="leg-item confirmed">✅ 확정</span>
        <span class="leg-item dad">🎓 학회</span>
        <span class="leg-item event">🎆 이벤트</span>
        <span class="leg-item recommended">💡 추천(고려)</span>
        <span class="leg-item open">🌿 자유·휴식</span>
      </div>
    `;

    if (state.calMode === 'list') {
      html += S.days.map((day) => {
        const dayEvs = S.events.filter((e) => e.date === day.date);
        return `
          <div class="e-card" id="list-day-${day.short}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h3 class="e-title">${esc(day.label)} <span style="font-weight:500;color:var(--ink-2);font-size:13px;">· ${esc(day.sub)}</span></h3>
              ${day.isOpenDay ? '<span class="tag muted">추천 구성일</span>' : ''}
            </div>
            ${dayEvs.map((ev) => {
              const st = EV_STATUS[ev.type] || EV_STATUS.open;
              return `
                <button class="list-ev-btn ${ev.type}" data-ev-id="${ev.id}">
                  <div class="ev-meta-row">
                    <span class="ev-badge ${ev.type}">${st.icon} ${st.label}</span>
                    <span class="ev-time">${esc(ev.time)} · ${esc(ev.place)}</span>
                  </div>
                  <div class="ev-title" style="font-size:13.5px;">${esc(ev.title)}</div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }).join('');
    } else {
      const hours = [];
      for (let h = 7; h <= 20; h++) hours.push(h);
      const pxPerHour = 42;
      const startMinBase = 7 * 60;
      const endMinMax = 21 * 60;
      const totalHeight = hours.length * pxPerHour;

      html += `
        <div class="h-cal-wrap" id="h-cal-wrap">
          <div class="h-cal-inner">
            <div class="h-time-col">
              <div class="h-time-corner">시간</div>
              ${hours.map((h) => `<div class="h-hour-mark">${String(h).padStart(2, '0')}:00</div>`).join('')}
            </div>
            ${S.days.map((d, dIdx) => {
              const timedEvs = S.events
                .filter((e) => e.date === d.date)
                .map((e) => {
                  const s = Math.max(startMinBase, toMinutes(e.start));
                  const en = Math.min(endMinMax, Math.max(s + 55, toMinutes(e.end)));
                  return { ev: e, s, en };
                });

              const blocks = timedEvs.map((item, idx) => {
                const overlaps = timedEvs.filter((other, oIdx) => oIdx !== idx && item.s < other.en && other.s < item.en);
                let leftCss = 'left:3px;right:3px;';
                if (overlaps.length > 0) {
                  const firstIdx = timedEvs.findIndex((other) => item.s < other.en && other.s < item.en);
                  leftCss = idx === firstIdx
                    ? 'left:3px;width:calc(50% - 4px);'
                    : 'left:calc(50% + 1px);width:calc(50% - 4px);';
                }
                const topPx = ((item.s - startMinBase) / 60) * pxPerHour + 1;
                const heightPx = Math.max(41, ((item.en - item.s) / 60) * pxPerHour - 2);
                const st = EV_STATUS[item.ev.type] || EV_STATUS.open;
                return `
                  <button class="ev-box ${item.ev.type}" data-ev-id="${item.ev.id}" style="top:${topPx.toFixed(1)}px;height:${heightPx.toFixed(1)}px;${leftCss}">
                    <span class="ev-badge ${item.ev.type}">${st.icon} ${st.label}</span>
                    <span class="ev-time">${esc(item.ev.time)}</span>
                    <span class="ev-title">${esc(item.ev.title)}</span>
                  </button>
                `;
              }).join('');

              return `
                <div class="h-day-col-wrap" data-col-idx="${dIdx}">
                  <div class="h-day-head ${d.isOpenDay ? 'open-day' : ''}">
                    ${esc(d.label)}<small>${esc(d.sub)}</small>
                  </div>
                  <div class="h-day-track" style="height:${totalHeight}px;">${blocks}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div class="cal-hint">
          <span>← 좌우로 밀어 14일 전체 확인</span>
          <span>블록 탭 → 상세·지도</span>
        </div>
      `;
    }

    shell.innerHTML = html;

    const jStrip = document.getElementById('date-jump-strip');
    if (jStrip) {
      jStrip.scrollLeft = state.dateJumpScroll;
      jStrip.addEventListener('scroll', () => { state.dateJumpScroll = jStrip.scrollLeft; });
    }

    shell.querySelectorAll('[data-cmode]').forEach((b) => b.addEventListener('click', () => {
      if (jStrip) state.dateJumpScroll = jStrip.scrollLeft;
      state.calMode = b.dataset.cmode; render();
    }));

    shell.querySelectorAll('[data-jidx]').forEach((b) => b.addEventListener('click', () => {
      const idx = Number(b.dataset.jidx);
      state.activeDate = b.dataset.jdate;
      shell.querySelectorAll('[data-jidx]').forEach((p) => p.classList.toggle('active', p === b));
      if (state.calMode === 'grid') {
        const wrap = document.getElementById('h-cal-wrap');
        if (wrap) wrap.scrollTo({ left: idx * 116, behavior: 'smooth' });
      } else {
        const target = document.getElementById('list-day-' + S.days[idx].short);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }));

    shell.querySelectorAll('[data-ev-id]').forEach((b) => b.addEventListener('click', () => {
      const ev = S.events.find((x) => x.id === b.dataset.evId);
      if (ev) renderEventModal(ev);
    }));
  }

  function renderCards(list, key) {
    return list.map((item, idx) => `
      <div class="e-card clickable" data-ckey="${key}" data-cidx="${idx}">
        <div class="e-media">
          ${item.img
            ? `<img class="e-thumb" src="${esc(item.img)}" alt="${esc(item.title || item.name)}" loading="lazy" onerror="this.style.display='none'">`
            : item.emblem
              ? `<div class="e-emblem ${item.warn ? 'warn' : ''}">${esc(item.emblem)}</div>`
              : ''}
          <div class="e-body">
            <div class="tag-row">
              ${item.badge ? `<span class="tag ${item.warn ? 'coral' : ''}">${esc(item.badge)}</span>` : ''}
              ${item.area ? `<span class="tag sand">${esc(item.area)}</span>` : ''}
            </div>
            <h3 class="e-title">${esc(item.title || item.name)}</h3>
            ${(item.hours || item.when) ? `<div class="e-sub">${esc(item.hours || item.when)}</div>` : ''}
            <ul class="e-bullets">
              ${(item.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          ${item.review ? `<div style="margin-top:8px;padding:7px 9px;background:rgba(13,148,136,0.07);border-left:3px solid var(--ocean,#0d9488);border-radius:6px;font-size:12px;line-height:1.45;"><strong>추천 이유 · 후기:</strong> ${esc(item.review)}</div>` : ''}
          </div>
        </div>
        <div class="e-foot">
          <span style="color:var(--ocean);">자세히 보기 →</span>
          ${item.mapUrl ? `<a href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">Google 지도 ↗</a>` : ''}
        </div>
      </div>
    `).join('');
  }

  function bindCards(mapObj) {
    shell.querySelectorAll('[data-ckey]').forEach((el) => el.addEventListener('click', () => {
      const item = mapObj[el.dataset.ckey][Number(el.dataset.cidx)];
      if (item) renderInfoModal(item);
    }));
  }

  function renderGuideAccordion(items) {
    const badgeLabel = { stop: '하차', drive: '차창', opt: '선택·자유' };
    const allOpen = items.length > 0 && items.every((it) => state.guideOpen[it.id]);
    return `
      <div class="gb-ctrl-row">
        <span class="gb-count">총 ${items.length}개 코스 · 탭하면 세로 타임라인 펼침</span>
        <button type="button" class="gb-all-btn" data-gb-toggle-all="${allOpen ? 'close' : 'open'}">${allOpen ? '모두 접기 ▲' : '모두 펼치기 ▼'}</button>
      </div>
      ${items.map((it) => {
        const isOpen = !!state.guideOpen[it.id];
        return `
          <div class="gb-acc ${isOpen ? 'open' : ''}" id="gb-card-${it.id}">
            <button type="button" class="gb-acc-head" data-gb-id="${it.id}" aria-expanded="${isOpen}">
              <div class="gb-head-top">
                <span class="gb-tag">${esc(it.tag)}</span>
                <span class="gb-caret">${isOpen ? '▲' : '▼'}</span>
              </div>
              <div class="gb-head-title">${esc(it.title)}</div>
              <div class="gb-head-meta">${esc(it.meta)}</div>
              <div class="gb-head-sum">${esc(it.summary)}</div>
            </button>
            ${isOpen ? `
              <div class="gb-acc-body">
                <div class="gb-tl">
                  ${it.steps.map((st) => `
                    <div class="gb-step">
                      <span class="gb-dot ${st.badge || 'stop'}"></span>
                      <div class="gb-step-top">
                        <span class="gb-step-time">${esc(st.time)}</span>
                        ${st.zone ? `<span class="gb-zone">${esc(st.zone)}</span>` : ''}
                        ${st.badge ? `<span class="gb-sbadge ${st.badge}">${badgeLabel[st.badge] || st.badge}</span>` : ''}
                      </div>
                      <div class="gb-step-place">${esc(st.place)}</div>
                      ${st.desc ? `<div class="gb-step-desc">${esc(st.desc)}</div>` : ''}
                    </div>
                  `).join('')}
                </div>
                ${it.kidsList && it.kidsList.length ? `
                  <div class="gb-kids-box">
                    <div class="gb-kids-head">Frommer's 공식 어린이 추천 15선</div>
                    <div class="gb-kids-chips">${it.kidsList.map((k) => `<span class="gb-kchip">${esc(k)}</span>`).join('')}</div>
                  </div>
                ` : ''}
                ${it.note ? `<div class="gb-note">${esc(it.note)}</div>` : ''}
                <div class="gb-foot-row">
                  <div class="gb-src-row">
                    ${(it.sources || []).map((s) => `<a class="gb-src-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join('')}
                  </div>
                  <button type="button" class="gb-close-foot" data-gb-close="${it.id}">접기 ▲</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    `;
  }

  function renderGuidebookBody() {
    const G = window.GUIDEBOOK_DATA;
    if (!G) return '<div class="e-card">가이드북 데이터를 불러오는 중입니다.</div>';
    const sub = state.guideSub || 'domesticPkg';
    const chips = [
      { id: 'domesticPkg', label: '국내 패키지 (10)' },
      { id: 'globalBooks', label: '해외 가이드북 (6)' },
      { id: 'domesticBooks', label: '국내 가이드북 (10)' },
      { id: 'globalTours', label: '글로벌 투어 (6)' },
      { id: 'crossCompare', label: '교차 비교' }
    ];

    const renderSum = (box) => box ? `
      <div class="gb-sum-card">
        <div class="gb-sum-head">📌 ${esc(box.title)}</div>
        <ul class="gb-sum-list">${box.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
    ` : '';

    let content = '';
    if (sub === 'domesticPkg') {
      const ot = G.domesticPkg.optionsTable;
      content = `
        ${renderSum(G.domesticPkg.summaryBox)}
        ${renderGuideAccordion(G.domesticPkg.items)}
        <div class="e-card" style="padding:12px;">
          <h3 class="e-title" style="font-size:14.5px;margin-bottom:8px;">${esc(ot.title)}</h3>
          <div class="tbl-wrap">
            <table>
              <thead><tr>${ot.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${ot.rows.map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${esc(c)}</strong>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      `;
    } else if (sub === 'globalBooks') {
      content = `
        ${renderSum(G.globalBooks.summaryBox)}
        ${renderGuideAccordion(G.globalBooks.items)}
      `;
    } else if (sub === 'domesticBooks') {
      const D = G.domesticBooks;
      content = `
        ${renderSum(D.summaryBox)}
        <div class="e-card" style="padding:12px;">
          <h3 class="e-title" style="font-size:14.5px;margin-bottom:6px;">국내 가이드북 권역 나누기 3가지 패턴</h3>
          ${D.patterns.map((p) => `<div class="gb-pat"><strong>${esc(p.name)}</strong><div>${esc(p.desc)}</div></div>`).join('')}
        </div>
        <div class="gb-sec-label">최신 개정판 5종 (2024–2026)</div>
        ${D.latest.map((b) => `
          <div class="e-card" style="padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <h3 class="e-title" style="font-size:14.5px;">${esc(b.title)}</h3>
                <div class="e-sub">${esc(b.pub)}</div>
              </div>
              <a class="gb-src-link" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">공식/서점 ↗</a>
            </div>
            <div class="gb-kids-chips" style="margin-top:8px;">
              ${b.zones.map((z) => `<span class="gb-zone">${esc(z)}</span>`).join('')}
            </div>
            <div class="gb-step-desc" style="margin-top:8px;">${esc(b.courses)}</div>
          </div>
        `).join('')}
        <div class="gb-sec-label">스테디셀러 5종 (2018–2022)</div>
        <div class="e-card" style="padding:12px;">
          <div class="tbl-wrap">
            <table>
              <thead><tr><th>도서명</th><th>권역 구분</th><th>확인된 코스 목차</th></tr></thead>
              <tbody>
                ${D.steady.map((b) => `
                  <tr>
                    <td><strong><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--ocean);text-decoration:none;">${esc(b.title)} ↗</a></strong><br><small style="color:var(--ink-3);">${esc(b.pub)}</small></td>
                    <td>${esc(b.zones)}</td>
                    <td>${esc(b.courses)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (sub === 'globalTours') {
      const ct = G.globalTours.compareTable;
      content = `
        ${renderSum(G.globalTours.summaryBox)}
        ${renderGuideAccordion(G.globalTours.items)}
        <div class="e-card" style="padding:12px;">
          <h3 class="e-title" style="font-size:14.5px;margin-bottom:8px;">${esc(ct.title)}</h3>
          <div class="tbl-wrap">
            <table>
              <thead><tr>${ct.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${ct.rows.map((r) => `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<strong>${esc(c)}</strong>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      const C = G.crossCompare;
      content = `
        ${renderSum(C.summaryBox)}
        <div class="gb-sec-label">패키지·가이드북엔 많지만 우리 일정엔 없는 곳 (${C.othersHaveWeSkip.length})</div>
        ${C.othersHaveWeSkip.map((x) => `
          <div class="e-card gb-cmp skip" style="padding:11px 13px;">
            <h3 class="e-title" style="font-size:14px;">${esc(x.place)}</h3>
            <div class="gb-cmp-where">${esc(x.where)}</div>
            <div class="gb-step-desc" style="margin-top:5px;">${esc(x.note)}</div>
          </div>
        `).join('')}
        <div class="gb-sec-label">우리 일정엔 있지만 패키지·일부 가이드북엔 드문 곳 (${C.weHaveOthersRare.length})</div>
        ${C.weHaveOthersRare.map((x) => `
          <div class="e-card gb-cmp pick" style="padding:11px 13px;">
            <h3 class="e-title" style="font-size:14px;">${esc(x.place)}</h3>
            <div class="gb-cmp-where">${esc(x.where)}</div>
            <div class="gb-step-desc" style="margin-top:5px;">${esc(x.note)}</div>
          </div>
        `).join('')}
      `;
    }

    return `
      <div class="gb-subbar" id="gb-subbar">
        ${chips.map((c) => `<button type="button" class="chip-btn ${sub === c.id ? 'active' : ''}" data-gsub="${c.id}">${c.label}</button>`).join('')}
      </div>
      ${content}
    `;
  }

  function renderExplore() {
    let body = '';
    if (state.exploreSub === 'momKids') {
      body = `
        <div class="notice-strip"><strong>학회 기간(12/15–18) 전용:</strong> 아빠 없이 숙소 도보권·단거리로 만 5세·만 2세와 편하게 다녀올 곳(우천 시 실내 포함)입니다.</div>
        ${renderCards(T.momKids, 'momKids')}
      `;
    } else if (state.exploreSub === 'familyCourses') {
      body = `
        <div class="notice-strip warn"><strong>12/25 성탄절 체크:</strong> 유료 관광지는 대부분 휴무입니다. 성탄절 당일은 <strong>카일루아 비치·마카푸우 등대</strong>를 추천합니다.</div>
        ${renderCards(T.familyCourses, 'familyCourses')}
      `;
    } else if (state.exploreSub === 'guidebook') {
      body = renderGuidebookBody();
    } else {
      body = renderCards(T.events, 'events');
    }

    shell.innerHTML = `
      <div class="seg-bar cols-4">
        <button class="seg-item ${state.exploreSub === 'familyCourses' ? 'active' : ''}" data-esub="familyCourses">가족 코스 (${T.familyCourses.length})</button>
        <button class="seg-item ${state.exploreSub === 'momKids' ? 'active' : ''}" data-esub="momKids">학회 기간 (${T.momKids.length})</button>
        <button class="seg-item ${state.exploreSub === 'events' ? 'active' : ''}" data-esub="events">12월 행사</button>
        <button class="seg-item ${state.exploreSub === 'guidebook' ? 'active' : ''}" data-esub="guidebook">가이드북</button>
      </div>
      ${body}
    `;
    shell.querySelectorAll('[data-esub]').forEach((b) => b.addEventListener('click', () => {
      state.exploreSub = b.dataset.esub; render();
    }));
    if (state.exploreSub === 'guidebook') {
      const gbBar = document.getElementById('gb-subbar');
      bindStripScroll(gbBar, 'gbSubbar');
      shell.querySelectorAll('[data-gsub]').forEach((b) => b.addEventListener('click', () => {
        if (gbBar) state.stripScrolls.gbSubbar = gbBar.scrollLeft;
        state.guideSub = b.dataset.gsub; render();
      }));
      shell.querySelectorAll('[data-gb-id]').forEach((b) => b.addEventListener('click', () => {
        if (gbBar) state.stripScrolls.gbSubbar = gbBar.scrollLeft;
        const id = b.dataset.gbId;
        state.guideOpen[id] = !state.guideOpen[id];
        render();
      }));
      shell.querySelectorAll('[data-gb-close]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.gbClose;
        state.guideOpen[id] = false;
        render();
        const card = document.getElementById('gb-card-' + id);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }));
      const toggleAllBtn = shell.querySelector('[data-gb-toggle-all]');
      if (toggleAllBtn && window.GUIDEBOOK_DATA) {
        toggleAllBtn.addEventListener('click', () => {
          const G = window.GUIDEBOOK_DATA;
          const list = (G[state.guideSub] && G[state.guideSub].items) || [];
          const openFlag = toggleAllBtn.dataset.gbToggleAll === 'open';
          list.forEach((it) => { state.guideOpen[it.id] = openFlag; });
          render();
        });
      }
    } else {
      bindCards({ momKids: T.momKids, familyCourses: T.familyCourses, events: T.events });
    }
  }

  function renderDining() {
    const areas = ['전체', '와이키키·카파훌루', '알라모아나·카카아코', '다이아몬드헤드·동부', '노스쇼어·PCC 방면'];
    const list = state.diningArea === '전체' ? T.restaurants : T.restaurants.filter((r) => r.area === state.diningArea);

    shell.innerHTML = `
      <div class="e-card" style="padding:11px 13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 class="e-title" style="font-size:14px;">오아후 세금(4.712%) + 팁 계산기</h3>
          <span class="tag palm" id="calc-total">$73.63</span>
        </div>
        <div class="calc-row">
          <input type="number" id="calc-amt" class="inp" value="60" min="0" placeholder="메뉴 금액 ($)">
          <input type="number" id="calc-tip" class="inp" value="18" min="0" max="30" placeholder="팁 (%)">
        </div>
        <div id="calc-detail" class="e-sub" style="margin-top:6px;"></div>
      </div>
      <div class="chip-strip" id="dining-chips">
        ${areas.map((a) => `<button class="chip-btn ${state.diningArea === a ? 'active' : ''}" data-area="${a}">${a}</button>`).join('')}
      </div>
      ${renderCards(list, 'restaurants')}
    `;

    const amtEl = document.getElementById('calc-amt');
    const tipEl = document.getElementById('calc-tip');
    const totEl = document.getElementById('calc-total');
    const detEl = document.getElementById('calc-detail');
    function calc() {
      const a = Math.max(0, parseFloat(amtEl.value) || 0);
      const t = Math.max(0, parseFloat(tipEl.value) || 0);
      const tax = a * 0.04712;
      const tip = a * (t / 100);
      totEl.textContent = `총 $${(a + tax + tip).toFixed(2)}`;
      detEl.textContent = `세전 $${a.toFixed(2)} + 세금(4.712%) $${tax.toFixed(2)} + 팁(${t}%) $${tip.toFixed(2)}`;
    }
    amtEl.addEventListener('input', calc);
    tipEl.addEventListener('input', calc);
    calc();

    const dStrip = document.getElementById('dining-chips');
    if (dStrip) {
      dStrip.scrollLeft = state.diningChipScroll;
      dStrip.addEventListener('scroll', () => { state.diningChipScroll = dStrip.scrollLeft; });
    }

    shell.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => {
      if (dStrip) state.diningChipScroll = dStrip.scrollLeft;
      state.diningArea = b.dataset.area; render();
    }));
    bindCards({ restaurants: list });
  }

  function renderDriving() {
    let body = '';
    if (state.driveSub === 'hertz') {
      body = renderCards(T.drivingCards, 'drivingCards');
    } else if (state.driveSub === 'parking') {
      body = `
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>장소</th><th>2026 요금</th><th>핵심 주의사항</th></tr></thead>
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
    } else {
      body = renderCards(T.safetyTips, 'safetyTips');
    }

    shell.innerHTML = `
      <div class="seg-bar">
        <button class="seg-item ${state.driveSub === 'hertz' ? 'active' : ''}" data-dsub="hertz">Hertz·주유·법규</button>
        <button class="seg-item ${state.driveSub === 'parking' ? 'active' : ''}" data-dsub="parking">주차 요금표</button>
        <button class="seg-item ${state.driveSub === 'safety' ? 'active' : ''}" data-dsub="safety">안전·12월 꿀팁</button>
      </div>
      ${body}
    `;
    shell.querySelectorAll('[data-dsub]').forEach((b) => b.addEventListener('click', () => {
      state.driveSub = b.dataset.dsub; render();
    }));
    bindCards({ drivingCards: T.drivingCards, safetyTips: T.safetyTips });
  }

  function renderHotel() {
    let body = '';
    if (state.hotelSub === 'hotel') {
      body = `
        <div class="e-card" style="background:var(--ocean-soft);border-color:var(--ocean-border);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <div style="font-size:11.5px;font-weight:800;color:var(--ocean);">Aston Waikiki Sunset · 2510호</div>
              <div style="font-size:13.5px;font-weight:700;margin-top:2px;">229 Paoakalani Ave, Honolulu, HI 96815</div>
            </div>
            <button class="btn ocean" id="copy-hotel-addr">주소 복사</button>
          </div>
        </div>
        ${renderCards(T.hotelInfo, 'hotelInfo')}
      `;
    } else if (state.hotelSub === 'phrases') {
      body = `
        <div class="notice-strip">프런트·직원에게 직접 말하기 부담스러울 때 <strong>크게 보기</strong>를 눌러 화면을 그대로 보여주세요.</div>
        ${T.phrases.map((p, i) => `
          <div class="e-card">
            <div style="font-size:12.5px;font-weight:800;color:var(--ocean);">${esc(p.ko)}</div>
            <div class="phrase-box">${esc(p.en)}</div>
            <div style="display:flex;gap:8px;">
              <button class="btn ocean" data-pcopy="${i}">복사하기</button>
              <button class="btn" data-pbig="${i}">크게 보기</button>
            </div>
          </div>
        `).join('')}
      `;
    } else {
      const cats = ['전체', '서류·차량', '물놀이', '날씨·아이·기내', '숙소·바베큐', '현지 마트 구매'];
      const total = T.packing.length;
      const done = T.packing.filter((i) => state.checks[i.id]).length;
      const pct = Math.round((done / total) * 100);
      const list = state.packCat === '전체' ? T.packing : T.packing.filter((i) => i.cat === state.packCat);

      body = `
        <div class="e-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 class="e-title">준비물·꿀템 체크 (${done} / ${total})</h3>
            <span class="tag palm">${pct}%</span>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%;"></div></div>
          <div class="e-sub">만 5세·만 2세(30개월), 2510호 풀키친·6층 바베큐, 12월 날씨 맞춤</div>
        </div>
        <div class="chip-strip" id="pack-chips">
          ${cats.map((c) => `<button class="chip-btn ${state.packCat === c ? 'active' : ''}" data-pcat="${c}">${c}</button>`).join('')}
        </div>
        ${list.map((item) => {
          const isDone = !!state.checks[item.id];
          return `
            <label class="chk-card ${isDone ? 'done' : ''}">
              <input type="checkbox" data-chk="${item.id}" ${isDone ? 'checked' : ''}>
              <div style="flex:1;">
                <div class="chk-title" style="font-size:13.5px;font-weight:700;"><span class="tag" style="margin-right:5px;">${esc(item.cat)}</span>${esc(item.text)}</div>
                <div class="e-sub" style="margin-top:3px;">${esc(item.note)}</div>
              </div>
            </label>
          `;
        }).join('')}
      `;
    }

    shell.innerHTML = `
      <div class="seg-bar">
        <button class="seg-item ${state.hotelSub === 'hotel' ? 'active' : ''}" data-hsub="hotel">2510호 가이드</button>
        <button class="seg-item ${state.hotelSub === 'phrases' ? 'active' : ''}" data-hsub="phrases">영어 카드 (${T.phrases.length})</button>
        <button class="seg-item ${state.hotelSub === 'packing' ? 'active' : ''}" data-hsub="packing">준비물 (${T.packing.length})</button>
      </div>
      ${body}
    `;

    shell.querySelectorAll('[data-hsub]').forEach((b) => b.addEventListener('click', () => {
      state.hotelSub = b.dataset.hsub; render();
    }));
    const cAddr = document.getElementById('copy-hotel-addr');
    if (cAddr) cAddr.addEventListener('click', () => copyText('229 Paoakalani Ave, Honolulu, HI 96815', '숙소 영문 주소를 복사했습니다'));
    bindCards({ hotelInfo: T.hotelInfo });
    shell.querySelectorAll('[data-pcopy]').forEach((b) => b.addEventListener('click', () => copyText(T.phrases[Number(b.dataset.pcopy)].en, '영어 문장을 복사했습니다')));
    shell.querySelectorAll('[data-pbig]').forEach((b) => b.addEventListener('click', () => openPhraseBig(T.phrases[Number(b.dataset.pbig)])));

    const pStrip = document.getElementById('pack-chips');
    if (pStrip) {
      pStrip.scrollLeft = state.packChipScroll;
      pStrip.addEventListener('scroll', () => { state.packChipScroll = pStrip.scrollLeft; });
    }
    shell.querySelectorAll('[data-pcat]').forEach((b) => b.addEventListener('click', () => {
      if (pStrip) state.packChipScroll = pStrip.scrollLeft;
      state.packCat = b.dataset.pcat; render();
    }));
    shell.querySelectorAll('[data-chk]').forEach((c) => c.addEventListener('change', () => {
      if (pStrip) state.packChipScroll = pStrip.scrollLeft;
      state.checks[c.dataset.chk] = c.checked;
      try { localStorage.setItem('hawaii2026_checks', JSON.stringify(state.checks)); } catch (e) {}
      render();
    }));
  }

  function renderShopping() {
    const shop = T.shopping || {};
    const instantAll = shop.instant || [];
    const groceriesAll = shop.groceries || [];
    const gifts = shop.gifts || [];
    const mustBuys = shop.mustBuys || [];

    const instantCats = ['전체', '코스트코', '로컬·유기농 마트', '한·일식·도보권'];
    const grocCats = ['전체', '하와이 과일', 'BBQ·풀키친·마트'];
    const giftCats = ['전체', '대상별', '과자·초콜릿', '커피·주류·소스', '검역·면세'];
    const dealCats = ['전체', '가족 추억 기념', '하와이 한정', '아울렛·뷰티·마트'];

    const instantList = state.shopInstantCat === '전체'
      ? instantAll
      : instantAll.filter((x) => x.group === state.shopInstantCat);
    const grocList = state.shopGrocCat === '전체'
      ? groceriesAll
      : groceriesAll.filter((x) => x.group === state.shopGrocCat);
    const giftList = state.shopGiftCat === '전체'
      ? gifts
      : gifts.filter((x) => x.group === state.shopGiftCat);
    const dealList = state.shopDealCat === '전체'
      ? mustBuys
      : mustBuys.filter((x) => x.group === state.shopDealCat);

    let body = '';
    if (state.shopSub === 'instant') {
      body = `
        <div class="notice-strip"><strong>2510호 풀키친 맞춤:</strong> 각 카드를 탭하면 <strong>품목별 2026 가격·조리법·만 5세/2세 적합도 전체 표</strong>와 다중 사진을 볼 수 있습니다.</div>
        <div class="chip-strip" id="shop-strip-instant">
          ${instantCats.map((c) => `<button class="chip-btn ${state.shopInstantCat === c ? 'active' : ''}" data-sicat="${c}">${c}</button>`).join('')}
        </div>
        ${renderCards(instantList, 'instant')}
      `;
    } else if (state.shopSub === 'groceries') {
      body = `
        <div class="notice-strip warn"><strong>12/25 성탄절 장보기 주의:</strong> 코스트코·타깃·푸드랜드·홀푸드·니지야 휴무! 12/24 오후 5시 전 완료, 당일은 <strong>돈키호테(08–22)·세이프웨이</strong>를 이용하세요.</div>
        <div class="chip-strip" id="shop-strip-groceries">
          ${grocCats.map((c) => `<button class="chip-btn ${state.shopGrocCat === c ? 'active' : ''}" data-sgcat="${c}">${c}</button>`).join('')}
        </div>
        ${renderCards(grocList, 'groceries')}
      `;
    } else if (state.shopSub === 'gifts') {
      body = `
        <div class="notice-strip"><strong>처치 곤란 0% 실용·미식 선물:</strong> 받는 사람이 100% 소비·활용하는 선물만 엄선했습니다. <strong>Everything Bagel(양귀비 씨)·생과일·육포 반입 금지!</strong></div>
        <div class="chip-strip" id="shop-strip-gifts">
          ${giftCats.map((c) => `<button class="chip-btn ${state.shopGiftCat === c ? 'active' : ''}" data-sgiftcat="${c}">${c}</button>`).join('')}
        </div>
        ${renderCards(giftList, 'gifts')}
      `;
    } else {
      body = `
        <div class="notice-strip"><strong>우리 가족 추억 기념 + 저세율(4.712%) 실속 득템:</strong> 2026 각인 오너먼트·그림책부터 와이켈레·세포라·올루카이·폐점 7대 주의까지 총정리했습니다.</div>
        <div class="chip-strip" id="shop-strip-deals">
          ${dealCats.map((c) => `<button class="chip-btn ${state.shopDealCat === c ? 'active' : ''}" data-sdealcat="${c}">${c}</button>`).join('')}
        </div>
        ${renderCards(dealList, 'mustBuys')}
      `;
    }

    shell.innerHTML = `
      <div class="seg-bar cols-4">
        <button class="seg-item ${state.shopSub === 'instant' ? 'active' : ''}" data-ssub="instant">간편식 (${instantAll.length})</button>
        <button class="seg-item ${state.shopSub === 'groceries' ? 'active' : ''}" data-ssub="groceries">과일·재료 (${groceriesAll.length})</button>
        <button class="seg-item ${state.shopSub === 'gifts' ? 'active' : ''}" data-ssub="gifts">선물 (${gifts.length})</button>
        <button class="seg-item ${state.shopSub === 'mustBuys' ? 'active' : ''}" data-ssub="mustBuys">득템 (${mustBuys.length})</button>
      </div>
      ${body}
    `;
    const shopStripId = state.shopSub === 'instant' ? 'shop-strip-instant'
      : state.shopSub === 'groceries' ? 'shop-strip-groceries'
      : state.shopSub === 'gifts' ? 'shop-strip-gifts' : 'shop-strip-deals';
    const shopStripEl = document.getElementById(shopStripId);
    bindStripScroll(shopStripEl, shopStripId);
    shell.querySelectorAll('[data-ssub]').forEach((b) => b.addEventListener('click', () => {
      state.shopSub = b.dataset.ssub; render();
    }));
    shell.querySelectorAll('[data-sicat]').forEach((b) => b.addEventListener('click', () => {
      if (shopStripEl) state.stripScrolls[shopStripId] = shopStripEl.scrollLeft;
      state.shopInstantCat = b.dataset.sicat; render();
    }));
    shell.querySelectorAll('[data-sgcat]').forEach((b) => b.addEventListener('click', () => {
      if (shopStripEl) state.stripScrolls[shopStripId] = shopStripEl.scrollLeft;
      state.shopGrocCat = b.dataset.sgcat; render();
    }));
    shell.querySelectorAll('[data-sgiftcat]').forEach((b) => b.addEventListener('click', () => {
      if (shopStripEl) state.stripScrolls[shopStripId] = shopStripEl.scrollLeft;
      state.shopGiftCat = b.dataset.sgiftcat; render();
    }));
    shell.querySelectorAll('[data-sdealcat]').forEach((b) => b.addEventListener('click', () => {
      if (shopStripEl) state.stripScrolls[shopStripId] = shopStripEl.scrollLeft;
      state.shopDealCat = b.dataset.sdealcat; render();
    }));
    bindCards({ instant: instantList, groceries: grocList, gifts: giftList, mustBuys: dealList });
  }

  function render() {
    document.querySelectorAll('.bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === state.tab);
    });
    if (state.tab === 'schedule') renderSchedule();
    else if (state.tab === 'explore') renderExplore();
    else if (state.tab === 'dining') renderDining();
    else if (state.tab === 'driving') renderDriving();
    else if (state.tab === 'shopping') renderShopping();
    else renderHotel();
  }

  document.querySelectorAll('.bnav-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.tab = b.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.getElementById('btn-pass').addEventListener('click', openPassWallet);
  document.getElementById('btn-search').addEventListener('click', openSearchSheet);

  render();
})();