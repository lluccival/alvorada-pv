(function () {
        const LS_KEY = 'alvorada_glass_crm_v4_202612';

        // ==================== GESTOR DE 3 TEMAS (BRANCO HONDA · ESCURO HONDA · ORIGINAL) ====================
        const THEME_LS_KEY = 'alvorada_theme_v1';
        let activeTheme = (window.ALVORADA_CONFIG && window.ALVORADA_CONFIG.defaultTheme) || 'honda-light';

        function getThemePalette() {
            if (activeTheme === 'honda-light') {
                return {
                    primary: '#16a34a',
                    primarySoft: 'rgba(22, 163, 74, 0.16)',
                    primaryZero: 'rgba(22, 163, 74, 0.0)',
                    metaLine: 'rgba(15, 23, 42, 0.50)',
                    labelMain: '#15803d',
                    donutText: '#ffffff',
                    tickText: '#475569',
                    legendText: '#334155',
                    gridLine: 'rgba(15, 23, 42, 0.08)',
                    snapBg: '#f4f6f9',
                    funnelBelow: '#dc2626',
                    funnelMid: '#2563eb',
                    funnelTop: '#16a34a',
                    donut: ['#16a34a', '#2563eb', '#d97706', '#dc2626', '#475569', '#0d9488', '#7c3aed', '#64748b']
                };
            }
            if (activeTheme === 'honda-dark') {
                return {
                    primary: '#22c55e',
                    primarySoft: 'rgba(34, 197, 94, 0.26)',
                    primaryZero: 'rgba(34, 197, 94, 0.0)',
                    metaLine: 'rgba(255, 255, 255, 0.55)',
                    labelMain: '#4ade80',
                    donutText: '#09090b',
                    tickText: '#9ca3af',
                    legendText: '#d4d4d8',
                    gridLine: 'rgba(255, 255, 255, 0.07)',
                    snapBg: '#09090b',
                    funnelBelow: '#ef4444',
                    funnelMid: '#3b82f6',
                    funnelTop: '#22c55e',
                    donut: ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#a1a1aa', '#14b8a6', '#8b5cf6', '#71717a']
                };
            }
            return {
                primary: '#22c55e',
                primarySoft: 'rgba(34, 197, 94, 0.28)',
                primaryZero: 'rgba(34, 197, 94, 0.0)',
                metaLine: 'rgba(255, 255, 255, 0.6)',
                labelMain: '#4ade80',
                donutText: '#141311',
                tickText: '#8f887c',
                legendText: '#b8b2a6',
                gridLine: 'rgba(255, 255, 255, 0.05)',
                snapBg: '#151412',
                funnelBelow: '#ef4444',
                funnelMid: '#4e7aa6',
                funnelTop: '#22c55e',
                donut: ['#22c55e', '#3b82f6', '#d4a238', '#ef4444', '#8c8477', '#14b8a6', '#a855f7', '#7db4e8']
            };
        }

        function applyThemeUI(th) {
            const valid = ['honda-light', 'honda-dark', 'warm'];
            activeTheme = valid.includes(th) ? th : 'honda-light';
            document.documentElement.setAttribute('data-theme', activeTheme);
            document.querySelectorAll('#themeSwitcher [data-th], #mobileThemeBar [data-th], #chartMeetingStage [data-th]').forEach(btn => {
                btn.classList.toggle('on', btn.getAttribute('data-th') === activeTheme);
                btn.classList.toggle('lime', btn.parentElement && btn.parentElement.id === 'mobileThemeBar' && btn.getAttribute('data-th') === activeTheme);
            });
        }

        window.setAppTheme = function (th, silent) {
            const changed = (th && th !== activeTheme);
            applyThemeUI(th);
            try { localStorage.setItem(THEME_LS_KEY, activeTheme); } catch (e) {}
            if (!silent && !isApplyingCloudPull) {
                renderAll();
                if (changed) {
                    const names = { 'honda-light': 'Honda Branco (Diretoria)', 'honda-dark': 'Honda Escuro', 'warm': 'Original Warm Glass' };
                    toast('Tema alterado', `Visual ${names[activeTheme] || activeTheme} aplicado.`);
                }
            }
        };

        function initAppTheme() {
            let saved = null;
            try { saved = localStorage.getItem(THEME_LS_KEY); } catch (e) {}
            applyThemeUI(saved || 'honda-light');
        }

        const MONTHS = [
            { k: '2026-01', lbl: 'Janeiro / 2026', s: 'Jan' },
            { k: '2026-02', lbl: 'Fevereiro / 2026', s: 'Fev' },
            { k: '2026-03', lbl: 'Março / 2026', s: 'Mar' },
            { k: '2026-04', lbl: 'Abril / 2026', s: 'Abr' },
            { k: '2026-05', lbl: 'Maio / 2026', s: 'Mai' },
            { k: '2026-06', lbl: 'Junho / 2026', s: 'Jun' },
            { k: '2026-07', lbl: 'Julho / 2026', s: 'Jul' },
            { k: '2026-08', lbl: 'Agosto / 2026', s: 'Ago' },
            { k: '2026-09', lbl: 'Setembro / 2026', s: 'Set' },
            { k: '2026-10', lbl: 'Outubro / 2026', s: 'Out' },
            { k: '2026-11', lbl: 'Novembro / 2026', s: 'Nov' },
            { k: '2026-12', lbl: 'Dezembro / 2026', s: 'Dez' }
        ];

        const EMP_MAP = {
            'AFR': 'AFRICANOS', 'AFRICANOS': 'AFRICANOS',
            'AME': 'JARDIM AMÉRICA', 'JARDIM AMERICA': 'JARDIM AMÉRICA', 'JARDIM AMÉRICA': 'JARDIM AMÉRICA',
            'ANJ': 'ANJO DA GUARDA', 'ANJO DA GUARDA': 'ANJO DA GUARDA',
            'ARA': 'ARAÇAGY', 'ARACAGY': 'ARAÇAGY', 'ARAÇAGY': 'ARAÇAGY',
            'BOA': 'BOA SORTE', 'BOA SORTE': 'BOA SORTE',
            'COH': 'COHAB', 'COHAB': 'COHAB',
            'COP': 'CIDADE OPERARIA', 'CIDADE OPERARIA': 'CIDADE OPERARIA', 'CIDADE OPERÁRIA': 'CIDADE OPERARIA',
            'PAÇ': 'MAIOBÃO', 'PAC': 'MAIOBÃO', 'MAIOBAO': 'MAIOBÃO', 'MAIOBÃO': 'MAIOBÃO',
            'SAO': 'MATRIZ', 'SÃO': 'MATRIZ', 'MATRIZ': 'MATRIZ', 'HOL': 'MATRIZ'
        };

        const fmtBRL = (v) => {
            const n = Number(v || 0);
            const safe = isFinite(n) ? n : 0;
            return (safe < 0 ? '-R$ ' : 'R$ ') + Math.abs(safe).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        };
        const fmtBRL0 = (v) => fmtBRL(v);
        window.formatMoneyInput = function (el) {
            if (!el) return;
            const raw = String(el.value || '').trim();
            if (!raw) return;
            el.value = fmtBRL(Math.max(0, Math.round(parseNum(raw) * 100) / 100));
        };
        const fmtPct = (v) => Number(v || 0).toFixed(1).replace('.', ',') + '%';
        const pct = (a, b) => b > 0 ? (a * 100) / b : 0;
        const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        const PAV_ABBR_MAP = {
            'MATRIZ': 'MATRIZ',
            'MAIOBÃO': 'MAIOB.',
            'MAIOBAO': 'MAIOB.',
            'COHAB': 'COHAB',
            'CIDADE OPERARIA': 'CID. OP.',
            'CIDADE OPERÁRIA': 'CID. OP.',
            'BOA SORTE': 'B. SORTE',
            'ARAÇAGY': 'ARAÇAGY',
            'ARACAGY': 'ARAÇAGY',
            'JARDIM AMÉRICA': 'JD. AMÉR.',
            'JARDIM AMERICA': 'JD. AMÉR.',
            'AFRICANOS': 'AFRIC.',
            'ANJO DA GUARDA': 'ANJO G.'
        };
        const abbrPav = (name) => {
            const raw = String(name || '').trim();
            const key = raw.toUpperCase();
            if (PAV_ABBR_MAP[key]) return PAV_ABBR_MAP[key];
            return raw.length > 10 ? raw.slice(0, 9) + '.' : raw;
        };
        const fmtCompactBRL = (v) => fmtBRL(v);
        const isMobileDevice = () => {
            const ua = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || '');
            const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 920);
            return window.innerWidth <= 820 || (ua && window.innerWidth <= 1024) || coarse;
        };
        const staticMainLabelsPlugin = {
            id: 'staticMainLabels',
            afterDatasetsDraw(chart) {
                const ctx = chart.ctx;
                ctx.save();
                ctx.font = '800 10px Inter, sans-serif';
                ctx.textAlign = 'center';
                if (chart.config.type === 'line') {
                    const meta = chart.getDatasetMeta(0);
                    const vals = chart.data.datasets[0]?.data || [];
                    const isPct = (chart.data.datasets[0]?.label || '').includes('%');
                    if (meta && meta.data) {
                        meta.data.forEach((pt, i) => {
                            const val = Number(vals[i]);
                            if (!isFinite(val) || val <= 0) return;
                            const txt = isPct ? Math.round(val) + '%' : fmtCompactBRL(val);
                            ctx.fillStyle = getThemePalette().labelMain;
                            ctx.textBaseline = 'bottom';
                            ctx.fillText(txt, pt.x, Math.max(chart.chartArea.top + 11, pt.y - 6));
                        });
                    }
                } else if (chart.config.type === 'doughnut') {
                    const meta = chart.getDatasetMeta(0);
                    const vals = chart.data.datasets[0]?.data || [];
                    const tot = vals.reduce((a, b) => a + (Number(b) || 0), 0);
                    if (tot > 0 && meta && meta.data) {
                        meta.data.forEach((arc, i) => {
                            const p = (Number(vals[i]) * 100) / tot;
                            if (p >= 6) {
                                const pos = arc.tooltipPosition();
                                ctx.fillStyle = getThemePalette().donutText;
                                ctx.textBaseline = 'middle';
                                ctx.fillText(Math.round(p) + '%', pos.x, pos.y);
                            }
                        });
                    }
                }
                ctx.restore();
            }
        };
        const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

        function getPorte(metaTotal) {
            if (metaTotal >= 150000) return 'GRANDE';
            if (metaTotal >= 100000) return 'MEDIO';
            return 'COMPACTO';
        }
        function getPorteLabel(p) {
            return p === 'GRANDE' ? 'Grande porte' : (p === 'MEDIO' ? 'Médio porte' : 'Compacto');
        }
        const VALID_STAGES = new Set(['below30', 'upto49', 'above50']);
        function getDefaultStage(atingPct) {
            if (atingPct >= 50) return 'above50';
            if (atingPct >= 30) return 'upto49';
            return 'below30';
        }
        function getMonthStageOverride(loja) {
            if (!stageOverrides || typeof stageOverrides !== 'object') return null;
            const mBucket = stageOverrides[activeMonth];
            if (mBucket && typeof mBucket === 'object' && VALID_STAGES.has(mBucket[loja])) {
                return mBucket[loja];
            }
            return null;
        }
        function setMonthStageOverride(loja, st) {
            if (!VALID_STAGES.has(st)) return;
            if (!stageOverrides || typeof stageOverrides !== 'object') stageOverrides = {};
            if (!stageOverrides[activeMonth] || typeof stageOverrides[activeMonth] !== 'object') {
                stageOverrides[activeMonth] = {};
            }
            stageOverrides[activeMonth][loja] = st;
        }
        function clearMonthStageOverrides(mKey) {
            const k = mKey || activeMonth;
            if (stageOverrides && typeof stageOverrides === 'object') {
                delete stageOverrides[k];
                // Limpa também chaves planas legadas (v1-v5)
                Object.keys(stageOverrides).forEach(key => {
                    if (typeof stageOverrides[key] === 'string') delete stageOverrides[key];
                });
            }
        }
        function sanitizeStageOverrides(rawObj) {
            const clean = {};
            if (!rawObj || typeof rawObj !== 'object') return clean;
            Object.entries(rawObj).forEach(([k, v]) => {
                // Mantém apenas overrides estruturados por mês com faixas válidas (ignora legados atencao/evolucao/retafinal/meta)
                if (v && typeof v === 'object' && !Array.isArray(v)) {
                    const sub = {};
                    Object.entries(v).forEach(([loja, st]) => {
                        if (VALID_STAGES.has(st)) sub[loja] = st;
                    });
                    if (Object.keys(sub).length > 0) clean[k] = sub;
                }
            });
            return clean;
        }

        // Estado principal
        let DB = null;
        let activeMonth = '2026-12';
        let activeView = 'overview';
        let ovScope = 'total'; // total | pecas | mo
        let ovMode = 'pavs';   // pavs | 12m
        let kbFilter = 'ALL';
        let kbView = 'board';
        let unitFilter = 'ALL';
        let agTypeFilter = 'ALL';
        let selectedCalDay = 25;
        let finMode = 'pavs';
        let finTableFilter = 'ALL';
        let stageOverrides = {};
        let notesMap = {};
        let favSet = new Set(['MATRIZ', 'BOA SORTE']);
        let editingLoja = null;
        let modalStage = 'below30';
        let modalStageChanged = false;

        let charts = { ovWave: null, finFlow: null, repPorte: null, repDonut: null, repConv: null };

        function loadDB() {
            const rawEmb = JSON.parse(document.getElementById('embeddedData').textContent);
            try {
                // Remove chaves antigas de cache para nunca contaminar cálculos
                ['alvorada_glass_crm_v1', 'alvorada_glass_crm_v2', 'alvorada_glass_crm_v3'].forEach(oldK => {
                    try { localStorage.removeItem(oldK); } catch (e0) {}
                });
                const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
                const embTs = Number(rawEmb.ts) || 0;
                const savedTs = Number(saved && saved.ts) || 0;
                const hasUserData = Boolean(saved && saved.monthsDB && (saved.userEdited || savedTs >= embTs));
                if (hasUserData) {
                    // Mescla estrutural segura: preserva 100% dos meses/valores já alimentados pelo usuário
                    Object.keys(rawEmb.monthsDB || {}).forEach(mk => {
                        if (!saved.monthsDB[mk]) saved.monthsDB[mk] = rawEmb.monthsDB[mk];
                    });
                    DB = window.DB = saved;
                    if (!Array.isArray(DB.empMonthly) || !DB.empMonthly.length) {
                        DB.empMonthly = rawEmb.empMonthly || [];
                    }
                    if (!DB.osQuinzena || Object.keys(DB.osQuinzena).length < Object.keys(rawEmb.osQuinzena || {}).length) {
                        DB.osQuinzena = Object.assign({}, rawEmb.osQuinzena || {}, DB.osQuinzena || {});
                    }
                    if (!DB.pecasQuinzena || Object.keys(DB.pecasQuinzena).length < Object.keys(rawEmb.pecasQuinzena || {}).length) {
                        DB.pecasQuinzena = Object.assign({}, rawEmb.pecasQuinzena || {}, DB.pecasQuinzena || {});
                    }
                    stageOverrides = sanitizeStageOverrides(saved.stageOverrides);
                    notesMap = saved.notesMap || {};
                    activeMonth = saved.activeMonth || '2026-12';
                    return;
                }
            } catch (e) {}
            DB = window.DB = rawEmb;
            activeMonth = DB.activeMonth || '2026-12';
            syncActiveAgForMonth(activeMonth);
        }

        function saveDB() {
            try {
                DB.ts = Date.now();
                DB.userEdited = true;
                DB.activeMonth = activeMonth;
                DB.stageOverrides = stageOverrides;
                DB.notesMap = notesMap;
                localStorage.setItem(LS_KEY, JSON.stringify(DB));
            } catch (e) {}
            scheduleVaultPersist('KPIs/Metas');
            scheduleCloudPush('KPIs/Metas');
            if (!isApplyingCloudPull && typeof scheduleSupabaseSync === 'function') {
                scheduleSupabaseSync('KPIs & Metas', 'Alteração em metas/faturamento/agendamentos');
            }
        }

        window.resetDefaultData = function () {
            if (!confirm('Restaurar os dados originais do painel Honda Alvorada?')) return;
            localStorage.removeItem(LS_KEY);
            stageOverrides = {};
            notesMap = {};
            loadDB();
            document.getElementById('monthSelect').value = activeMonth;
            renderAll();
            toast('Dados restaurados', 'Base original atualizada (Dezembro/2026) recarregada.');
        };

        window.openZeroMonthModal = function () {
            const targetKey = (activeMonth && activeMonth !== 'ALL_YEAR' && DB.monthsDB && DB.monthsDB[activeMonth])
                ? activeMonth
                : '2026-12';
            const sel = document.getElementById('zmMonthSelect');
            if (sel) sel.value = targetKey;
            const cReal = document.getElementById('zmChkReal');
            const cAg   = document.getElementById('zmChkAg');
            const cQz   = document.getElementById('zmChkQz');
            const cMeta = document.getElementById('zmChkMetas');
            const cDays = document.getElementById('zmChkDays');
            if (cReal) cReal.checked = true;
            if (cAg)   cAg.checked   = true;
            if (cQz)   cQz.checked   = true;
            if (cMeta) cMeta.checked = false;
            if (cDays) cDays.checked = false;
            updateZeroMonthPreview();
            const modal = document.getElementById('zeroMonthModal');
            if (modal) modal.classList.add('open');
        };

        window.closeZeroMonthModal = function () {
            const modal = document.getElementById('zeroMonthModal');
            if (modal) modal.classList.remove('open');
        };

        window.updateZeroMonthPreview = function () {
            const sel = document.getElementById('zmMonthSelect');
            const mk = sel ? sel.value : '2026-12';
            const mObj = (DB.monthsDB && DB.monthsDB[mk]) || { stores: [] };
            let totFat = 0;
            (mObj.stores || []).forEach(s => {
                totFat = cRound(totFat + (Number(s.realPecas) || 0) + (Number(s.realMo) || 0));
            });
            let totAg = 0;
            if (DB.agByMonth && DB.agByMonth[mk]) {
                Object.values(DB.agByMonth[mk]).forEach(a => { totAg += Number(a.agend) || 0; });
            }
            const lbl = getMonthLabel(mk);
            const hM = document.getElementById('zmHeroMonth');
            const hT = document.getElementById('zmHeroTotal');
            const hA = document.getElementById('zmHeroAg');
            if (hM) hM.textContent = lbl;
            if (hT) hT.textContent = fmtBRL(totFat);
            if (hA) hA.textContent = `${totAg} agendamento(s)`;
        };

        window.confirmZeroMonth = function () {
            const sel = document.getElementById('zmMonthSelect');
            const mk = sel ? sel.value : null;
            if (!mk || !DB.monthsDB || !DB.monthsDB[mk]) return;

            const zReal = !!(document.getElementById('zmChkReal') && document.getElementById('zmChkReal').checked);
            const zAg   = !!(document.getElementById('zmChkAg') && document.getElementById('zmChkAg').checked);
            const zQz   = !!(document.getElementById('zmChkQz') && document.getElementById('zmChkQz').checked);
            const zMeta = !!(document.getElementById('zmChkMetas') && document.getElementById('zmChkMetas').checked);
            const zDays = !!(document.getElementById('zmChkDays') && document.getElementById('zmChkDays').checked);

            if (!zReal && !zAg && !zQz && !zMeta && !zDays) {
                toast('Nenhuma opção marcada', 'Marque ao menos um item para zerar.', true);
                return;
            }

            if (!hasPermission('admin')) {
                toast('Acesso restrito', 'Apenas Administrador pode zerar dados de um mês.', true);
                return;
            }
            const mObj = DB.monthsDB[mk];
            (mObj.stores || []).forEach(st => {
                if (zReal) {
                    st.realPecas = 0;
                    st.realMo = 0;
                }
                if (zMeta) {
                    st.metaPecas = 0;
                    st.metaMo = 0;
                }
            });

            if (zDays) {
                mObj.dd = 1;
                mObj.dr = 23;
            }

            if (zReal && stageOverrides && stageOverrides[mk]) {
                delete stageOverrides[mk];
            }

            if (zAg) {
                if (!DB.agByMonth) DB.agByMonth = {};
                const zeroAgMap = {};
                (mObj.stores || []).forEach(st => {
                    const base = (DB.agByMonth[mk] && DB.agByMonth[mk][st.loja]) || (DB.ag && DB.ag[st.loja]) || { metaAg: 15, tsi: 90 };
                    zeroAgMap[st.loja] = {
                        metaAg: base.metaAg || 15,
                        agend: 0,
                        compar: 0,
                        ativos: 0,
                        os: 0,
                        retornos: 0,
                        tsi: base.tsi || 90,
                        valorAg: 0,
                        tipos: {}
                    };
                });
                DB.agByMonth[mk] = zeroAgMap;
                if (activeMonth === mk) {
                    DB.ag = JSON.parse(JSON.stringify(zeroAgMap));
                }
                if (DB.trimestreReal && DB.trimestreReal.agByMonth && DB.trimestreReal.agByMonth[mk]) {
                    const zeroTriAg = {};
                    (mObj.stores || []).forEach(st => {
                        zeroTriAg[st.loja] = { ag: 0, comp: 0, valor: 0 };
                    });
                    DB.trimestreReal.agByMonth[mk] = zeroTriAg;
                }
            }

            if (zQz && DB.osQuinzena && DB.osQuinzena[mk]) {
                delete DB.osQuinzena[mk];
            }

            // Recalcular consolidado trimestreReal se o mês zerado fizer parte dele
            if (zReal && DB.trimestreReal && Array.isArray(DB.trimestreReal.months) && DB.trimestreReal.months.includes(mk)) {
                const triKeys = DB.trimestreReal.months;
                let totP = 0, totM = 0;
                (mObj.stores || []).forEach(st => {
                    let pSum = 0, mSum = 0;
                    triKeys.forEach(tk => {
                        const tSt = ((DB.monthsDB[tk] && DB.monthsDB[tk].stores) || []).find(x => x.loja === st.loja);
                        if (tSt) {
                            pSum = cRound(pSum + (Number(tSt.realPecas) || 0));
                            mSum = cRound(mSum + (Number(tSt.realMo) || 0));
                        }
                    });
                    if (DB.trimestreReal.pavs && DB.trimestreReal.pavs[st.loja]) {
                        DB.trimestreReal.pavs[st.loja].pecas = pSum;
                        DB.trimestreReal.pavs[st.loja].mo = mSum;
                        DB.trimestreReal.pavs[st.loja].total = cRound(pSum + mSum);
                    }
                    totP = cRound(totP + pSum);
                    totM = cRound(totM + mSum);
                });
                DB.trimestreReal.totals = { pecas: totP, mo: totM, total: cRound(totP + totM) };
            }

            activeMonth = mk;
            const ms = document.getElementById('monthSelect');
            if (ms) ms.value = mk;

            saveDB();
            closeZeroMonthModal();
            notifyAuditChange('Zerar Mês', 'Limpeza de Competência', `Dados do mês ${mk} zerados`, 'admin');
            renderAll();

            const parts = [];
            if (zReal) parts.push('Realizados (Peças + MO)');
            if (zAg)   parts.push('Agendamentos');
            if (zQz)   parts.push('O.S. Quinzenais');
            if (zMeta) parts.push('Metas');
            if (zDays) parts.push('Dias úteis');
            toast(`Mês zerado · ${getMonthLabel(mk)}`, `Zerado: ${parts.join(', ')}.`);
        };

        function getMonthLabel(k) {
            if (k === 'ALL_YEAR') return 'Acumulado 2026';
            const f = MONTHS.find(m => m.k === k);
            return f ? f.lbl : k;
        }

        function cRound(v) {
            return Math.round((Number(v) || 0) * 100) / 100;
        }

        function getActiveMonthObj() {
            if (activeMonth === 'ALL_YEAR') {
                const acc = new Map();
                let ddSum = 0, drSum = 0;
                MONTHS.forEach(m => {
                    const obj = DB.monthsDB[m.k];
                    if (!obj || !obj.stores) return;
                    const has = obj.stores.some(s => (Number(s.realPecas) || 0) > 0 || (Number(s.realMo) || 0) > 0);
                    if (!has) return;
                    ddSum += Math.max(1, Number(obj.dd) || 1);
                    drSum += (obj.dr === 0 || obj.dr === '0') ? 0 : Math.max(0, Number(obj.dr) || 0);
                    obj.stores.forEach(s => {
                        if (!acc.has(s.loja)) acc.set(s.loja, { loja: s.loja, metaPecas: 0, desafio: 0, realPecas: 0, metaMo: 0, realMo: 0 });
                        const a = acc.get(s.loja);
                        a.metaPecas = cRound(a.metaPecas + (Number(s.metaPecas) || 0));
                        a.desafio   = cRound(a.desafio   + (Number(s.desafio) || 0));
                        a.realPecas = cRound(a.realPecas + (Number(s.realPecas) || 0));
                        a.metaMo    = cRound(a.metaMo    + (Number(s.metaMo) || 0));
                        a.realMo    = cRound(a.realMo    + (Number(s.realMo) || 0));
                    });
                });
                return { stores: Array.from(acc.values()), dd: Math.max(1, ddSum), dr: drSum };
            }
            return DB.monthsDB[activeMonth] || DB.monthsDB['2026-11'];
        }

        function getProcessed() {
            const mObj = getActiveMonthObj();
            const dd = Math.max(1, Number(mObj.dd) || 5);
            const dr = (mObj.dr === 0 || mObj.dr === '0') ? 0 : Math.max(1, Number(mObj.dr) || 19);
            const dt = Math.max(1, dd + dr);

            const rows = (mObj.stores || []).map(s => {
                const mp = cRound(s.metaPecas);
                const rp = cRound(s.realPecas);
                const mm = cRound(s.metaMo);
                const rm = cRound(s.realMo);
                const mt = cRound(mp + mm);
                const rt = cRound(rp + rm);
                const gap = cRound(Math.max(0, mt - rt));
                const ating = pct(rt, mt);
                let ag = (DB.ag && DB.ag[s.loja]) || { metaAg: 0, agend: 0, compar: 0, os: 0, valorAg: 0, tsi: 0, tipos: {} };
                if (DB.agByMonth) {
                    if (activeMonth === 'ALL_YEAR') {
                        const accAg = { metaAg: ag.metaAg || 15, agend: 0, compar: 0, ativos: 0, os: 0, retornos: 0, tsi: ag.tsi || 90, valorAg: 0, tipos: {} };
                        Object.values(DB.agByMonth).forEach(mAg => {
                            const row = mAg && mAg[s.loja];
                            if (!row) return;
                            accAg.agend += Number(row.agend) || 0;
                            accAg.compar += Number(row.compar) || 0;
                            accAg.ativos += Number(row.ativos) || 0;
                            accAg.os += Number(row.os) || 0;
                            accAg.valorAg = cRound(accAg.valorAg + (Number(row.valorAg) || 0));
                            Object.entries(row.tipos || {}).forEach(([tk, tv]) => { accAg.tipos[tk] = (accAg.tipos[tk] || 0) + (Number(tv) || 0); });
                        });
                        ag = accAg;
                    } else if (DB.agByMonth[activeMonth] && DB.agByMonth[activeMonth][s.loja]) {
                        ag = DB.agByMonth[activeMonth][s.loja];
                    }
                }
                const ovSt = getMonthStageOverride(s.loja);
                const st = ovSt || getDefaultStage(ating);
                const metaMediaDia = cRound(mt / dt);
                return {
                    loja: s.loja,
                    metaPecas: mp, realPecas: rp, atingPecas: pct(rp, mp),
                    metaMo: mm, realMo: rm, atingMo: pct(rm, mm),
                    metaTotal: mt, realTotal: rt, gapTotal: gap, atingTotal: ating,
                    ritmoDia: cRound(rt / dd),
                    metaDia: dr > 0 ? cRound(gap / dr) : 0,
                    metaMediaDia,
                    porte: getPorte(mt),
                    stage: st,
                    isManualStage: Boolean(ovSt),
                    ag
                };
            }).sort((a, b) => b.realTotal - a.realTotal);

            const sum = rows.reduce((a, r) => ({
                mp: cRound(a.mp + r.metaPecas), rp: cRound(a.rp + r.realPecas),
                mm: cRound(a.mm + r.metaMo),    rm: cRound(a.rm + r.realMo),
                mt: cRound(a.mt + r.metaTotal), rt: cRound(a.rt + r.realTotal),
                agend: a.agend + (r.ag.agend || 0),
                compar: a.compar + (r.ag.compar || 0),
                os: a.os + (r.ag.os || 0),
                valorAg: cRound(a.valorAg + (r.ag.valorAg || 0))
            }), { mp: 0, rp: 0, mm: 0, rm: 0, mt: 0, rt: 0, agend: 0, compar: 0, os: 0, valorAg: 0 });

            sum.gap = cRound(Math.max(0, sum.mt - sum.rt));
            sum.ating = pct(sum.rt, sum.mt);
            sum.atingPecas = pct(sum.rp, sum.mp);
            sum.atingMo = pct(sum.rm, sum.mm);
            sum.ritmoDia = cRound(sum.rt / dd);
            sum.metaDia = dr > 0 ? cRound(sum.gap / dr) : 0;
            sum.metaMediaDia = cRound(sum.mt / dt);

            return { rows, sum, dd, dr, dt };
        }

        function toast(title, msg) {
            const box = document.getElementById('toastBox');
            document.getElementById('toastTitle').textContent = title;
            document.getElementById('toastMsg').textContent = msg;
            box.classList.add('show');
            clearTimeout(window.__tTimer);
            window.__tTimer = setTimeout(() => box.classList.remove('show'), 4500);
        }

        // ==================== NAVEGAÇÃO ====================
        window.switchView = function (v) {
            activeView = v;
            document.querySelectorAll('.view-section').forEach(s => s.classList.toggle('active', s.id === 'view-' + v));
            document.querySelectorAll('[data-view-btn]').forEach(b => b.classList.toggle('active', b.getAttribute('data-view-btn') === v));
            renderAll();
        };

        function syncActiveAgForMonth(mKey) {
            if (!DB || !DB.monthsDB) return;
            const refStores = (DB.monthsDB['2026-11'] && DB.monthsDB['2026-11'].stores) || [];
            const allPavNames = refStores.map(s => s.loja);
            if (mKey === 'ALL_YEAR') {
                const agg = {};
                allPavNames.forEach(p => {
                    const base = (DB.ag && DB.ag[p]) || { metaAg: 15, tsi: 90 };
                    agg[p] = { metaAg: (base.metaAg || 15) * 12, agend: 0, compar: 0, ativos: 0, os: 0, retornos: 0, tsi: base.tsi || 90, valorAg: 0, tipos: {} };
                });
                Object.values(DB.agByMonth || {}).forEach(mObj => {
                    allPavNames.forEach(p => {
                        const d = mObj && mObj[p];
                        if (!d) return;
                        agg[p].agend += Number(d.agend) || 0;
                        agg[p].compar += Number(d.compar) || 0;
                        agg[p].ativos += Number(d.ativos) || 0;
                        agg[p].os += Number(d.os) || 0;
                        agg[p].valorAg = cRound(agg[p].valorAg + (Number(d.valorAg) || 0));
                        Object.entries(d.tipos || {}).forEach(([tk, tv]) => {
                            const q = typeof tv === 'object' ? (Number(tv.qtd) || 0) : (Number(tv) || 0);
                            agg[p].tipos[tk] = (agg[p].tipos[tk] || 0) + q;
                        });
                    });
                });
                DB.ag = agg;
                return;
            }
            if (DB.agByMonth && DB.agByMonth[mKey]) {
                DB.ag = JSON.parse(JSON.stringify(DB.agByMonth[mKey]));
                return;
            }
            const clean = {};
            allPavNames.forEach(p => {
                const base = (DB.ag && DB.ag[p]) || { metaAg: 15, tsi: 90 };
                clean[p] = { metaAg: base.metaAg || 15, agend: 0, compar: 0, ativos: 0, os: 0, retornos: 0, tsi: base.tsi || 90, valorAg: 0, tipos: {} };
            });
            DB.ag = clean;
        }

        window.changeMonth = function (mKey) {
            activeMonth = mKey;
            syncActiveAgForMonth(mKey);
            if (ESCALA_YEAR && ESCALA_YEAR[mKey]) { escActiveMonth = mKey; ESCALA = ESCALA_YEAR[mKey]; }
            saveDB();
            renderAll();
        };

        window.setOvScope = function (sc) {
            ovScope = sc;
            document.querySelectorAll('#ovScopePills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-sc') === sc));
            renderOverview();
            triggerFluidMotion(document.getElementById('view-overview'));
        };
        window.setOvMode = function (md) {
            ovMode = md;
            document.querySelectorAll('#ovModePills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-md') === md));
            renderOverview();
            triggerFluidMotion(document.getElementById('view-overview'));
        };
        let ovFlowMode = 'pavs';
        window.setOvFlowMode = function (md) {
            ovFlowMode = md;
            document.querySelectorAll('#ovFlowModePills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-ofm') === md));
            renderOverview();
            triggerFluidMotion(document.getElementById('view-overview'));
        };
        window.closeLlMenu = function () {
            const m = document.getElementById('llQuickMenu');
            const b = document.getElementById('llAvatarMenuBtn');
            if (m) m.classList.remove('open');
            if (b) b.setAttribute('aria-expanded', 'false');
        };
        window.toggleLlMenu = function (ev) {
            if (ev) ev.stopPropagation();
            const m = document.getElementById('llQuickMenu');
            const b = document.getElementById('llAvatarMenuBtn');
            if (!m) return;
            const willOpen = !m.classList.contains('open');
            m.classList.toggle('open', willOpen);
            if (b) b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        };
        document.addEventListener('click', function (ev) {
            const wrap = document.getElementById('llMenuWrap');
            if (wrap && !wrap.contains(ev.target)) {
                window.closeLlMenu();
            }
        });
        window.setKbFilter = function (f) {
            kbFilter = f;
            document.querySelectorAll('#kbFilterChips button').forEach(b => b.classList.toggle('active', b.getAttribute('data-kf') === f));
            renderPipeline();
            triggerFluidMotion(document.getElementById('view-pipeline'));
        };
        window.setKbView = function (v) {
            kbView = v;
            document.getElementById('kbBtnBoard').classList.toggle('on', v === 'board');
            document.getElementById('kbBtnList').classList.toggle('on', v === 'list');
            document.getElementById('kbBoardWrap').style.display = v === 'board' ? 'grid' : 'none';
            document.getElementById('kbListWrap').style.display = v === 'list' ? 'block' : 'none';
        };
        window.setUnitFilter = function (f) {
            unitFilter = f;
            document.querySelectorAll('#unitFilterChips button').forEach(b => b.classList.toggle('active', b.getAttribute('data-uf') === f));
            renderUnits();
            triggerFluidMotion(document.getElementById('view-units'));
        };
        window.setAgTypeFilter = function (t) {
            agTypeFilter = t;
            document.querySelectorAll('#agTypeChips button').forEach(b => b.classList.toggle('active', b.getAttribute('data-at') === t));
            renderAgenda();
        };
        window.selectCalDay = function (d) {
            selectedCalDay = d;
            renderAgenda();
        };
        window.setFinMode = function (m) {
            finMode = m;
            document.querySelectorAll('#finModePills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-fm') === m));
            renderFinanceiro();
            triggerFluidMotion(document.getElementById('view-financeiro'));
        };
        window.setFinTableFilter = function (f) {
            finTableFilter = f;
            document.querySelectorAll('#finTableChips button').forEach(b => b.classList.toggle('active', b.getAttribute('data-ft') === f));
            renderFinanceiro();
            triggerFluidMotion(document.getElementById('view-financeiro'));
        };

        // ==================== 1. RENDER VISÃO GERAL ====================
        const barDataLabelsPlugin = {
            id: 'barDataLabelsPlugin',
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                const ds0 = chart.data.datasets[0];
                const meta0 = chart.getDatasetMeta(0);
                if (!ds0 || !meta0 || meta0.hidden) return;
                const metasArr = (chart.data.datasets[1] && chart.data.datasets[1].data) || [];
                ctx.save();
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                meta0.data.forEach((bar, idx) => {
                    const val = Number(ds0.data[idx]) || 0;
                    if (val <= 0) return;
                    const mVal = Number(metasArr[idx]) || 0;
                    const pVal = mVal > 0 ? Math.round((val * 100) / mVal) : 0;
                    const lbl = fmtBRL(val);
                    ctx.font = '800 10.5px Inter, sans-serif';
                    ctx.fillStyle = '#f5f3ee';
                    ctx.fillText(lbl, bar.x, bar.y - 14);
                    if (mVal > 0) {
                        ctx.font = '800 9.5px Inter, sans-serif';
                        ctx.fillStyle = pVal >= 50 ? '#c4d62e' : (pVal >= 30 ? '#8ec5f8' : '#ff9c78');
                        ctx.fillText(pVal + '%', bar.x, bar.y - 3);
                    }
                });
                ctx.restore();
            }
        };

        // Helper visual unificado (Modelo de barra da referência · Paleta Warm Glass + Motion GPU)
        function renderPillBarItem({ icon, rankText, title, statusText, tone, valMain, valRef, pctWidth, tickPct, footLeft, footRight, onclick, fullSize, delayIdx }) {
            const safeW = Math.min(100, Math.max(0, Number(pctWidth) || 0)).toFixed(1);
            const dIdx = typeof delayIdx === 'number' ? delayIdx : 0;
            const itemDelay = Math.min(260, dIdx * 26);
            const barDelay = Math.min(320, dIdx * 34);
            const tickHtml = (typeof tickPct === 'number' && tickPct > 0 && tickPct <= 100)
                ? `<div class="cat-tick" style="left:${Math.min(99, Math.max(2, tickPct)).toFixed(1)}%;" title="Referência esperada (${fmtPct(tickPct)})"></div>`
                : '';
            const icoInner = rankText ? `<span>${esc(rankText)}</span>` : `<i class="fa-solid ${icon || 'fa-store'}"></i>`;
            const leftCol = tone === 'good' ? 'var(--kpi-good)' : (tone === 'low' ? 'var(--kpi-warn)' : 'var(--text-2)');
            return `<div class="cat-bar-item ${fullSize ? '' : 'compact'} motion-enter" style="--item-delay:${itemDelay}ms;--bar-delay:${barDelay}ms;" ${onclick ? `onclick="${onclick}"` : ''}>
                <div class="cat-ico-box ${tone}">${icoInner}</div>
                <div class="cat-body">
                    <div class="cat-top-row">
                        <div class="cat-name-wrap">
                            <span class="cat-name" title="${esc(title)}">${esc(document.body.classList.contains('is-mobile') && PAV_ABBR_MAP[String(title || '').toUpperCase().trim()] ? abbrPav(title) : title)}</span>
                            ${statusText ? `<span class="cat-pill ${tone}">${esc(statusText)}</span>` : ''}
                        </div>
                        <div class="cat-vals"><span class="anim-num-tok" style="color:var(--text-1);font-size:inherit;font-weight:inherit;margin:0;">${valMain}</span>${valRef ? ` <span class="anim-num-tok">${valRef}</span>` : ''}</div>
                    </div>
                    <div class="cat-track">
                        <div class="cat-fill ${tone} bar-anim-pending" style="width:${safeW}%;--bar-delay:${barDelay}ms;"></div>
                        ${tickHtml}
                    </div>
                    <div class="cat-foot-row">
                        <span class="anim-num-tok" style="color:${leftCol};">${footLeft}</span>
                        <span class="cat-edit-hint">${footRight || ''}</span>
                    </div>
                </div>
            </div>`;
        }

        function renderOverview() {
            const { rows, sum, dd, dr, dt } = getProcessed();
            const mLbl = getMonthLabel(activeMonth);
            const scopeReal = ovScope === 'pecas' ? sum.rp : (ovScope === 'mo' ? sum.rm : sum.rt);
            const scopeMeta = ovScope === 'pecas' ? sum.mp : (ovScope === 'mo' ? sum.mm : sum.mt);
            const scopePct = pct(scopeReal, scopeMeta);
            const scopeGap = cRound(Math.max(0, scopeMeta - scopeReal));
            const scopeRitmo = cRound(scopeReal / dd);
            const scopeName = ovScope === 'pecas' ? 'Peças' : (ovScope === 'mo' ? 'Serviços (MO)' : 'Peças + MO');

            document.getElementById('ovKpiReal').textContent = fmtBRL(sum.rt);
            const pctTotBadge = document.getElementById('ovKpiPctBadge');
            pctTotBadge.textContent = fmtPct(sum.ating);
            pctTotBadge.className = 'ik-badge ' + (sum.ating >= 50 ? 'up' : 'warn');

            const pecEl = document.getElementById('ovKpiPecas');
            const pecBadge = document.getElementById('ovKpiPecasBadge');
            if (pecEl) pecEl.textContent = fmtBRL(sum.rp);
            if (pecBadge) {
                pecBadge.textContent = fmtPct(sum.atingPecas);
                pecBadge.className = 'ik-badge ' + (sum.atingPecas >= 50 ? 'up' : 'warn');
            }

            const servEl = document.getElementById('ovKpiServicos');
            const servBadge = document.getElementById('ovKpiServicosBadge');
            if (servEl) servEl.textContent = fmtBRL(sum.rm);
            if (servBadge) {
                servBadge.textContent = fmtPct(sum.atingMo);
                servBadge.className = 'ik-badge ' + (sum.atingMo >= 50 ? 'up' : 'warn');
            }

            const cTot = document.getElementById('ovCardTotal');
            const cPec = document.getElementById('ovCardPecas');
            const cSrv = document.getElementById('ovCardServicos');
            if (cTot) cTot.classList.toggle('is-active', ovScope === 'total');
            if (cPec) cPec.classList.toggle('is-active', ovScope === 'pecas');
            if (cSrv) cSrv.classList.toggle('is-active', ovScope === 'mo');

            document.getElementById('ovDaysTag').textContent = `${dd} / ${dt} dias úteis`;

            const scopeTagEl = document.getElementById('ovRevScopeTag');
            if (scopeTagEl) scopeTagEl.textContent = `· ${scopeName.toUpperCase()} · ${mLbl} · ${dd} de ${dt} dias úteis`;

            const quinzenalCnt = rows.filter(r => {
                const p = ovScope === 'pecas' ? r.atingPecas : (ovScope === 'mo' ? r.atingMo : r.atingTotal);
                return p >= 50;
            }).length;
            const quinzenalPct = pct(quinzenalCnt, rows.length);

            // Faixa de indicadores ao lado da Meta Consolidada
            document.getElementById('ovRevDataStrip').innerHTML = `
                <div class="rev-mini-box"><small>Meta Consolidada</small><strong>${fmtBRL0(scopeMeta)}</strong></div>
                <div class="rev-mini-box"><small>Falta para Alcançar</small><strong style="color:${scopeGap > 0 ? 'var(--neg-text)' : 'var(--pos-text)'};">${scopeGap > 0 ? fmtBRL0(scopeGap) : 'Meta batida'}</strong></div>
                <div class="rev-mini-box"><small>Ritmo Diário (${dd}d dec.)</small><strong style="color:var(--kpi-mo);">${fmtBRL0(scopeRitmo)}/d</strong></div>
                <div class="rev-mini-box"><small>Atingiram a Quinzenal (&ge; 50%)</small><strong>${quinzenalCnt} / ${rows.length} PAVs <span style="color:var(--lime);font-size:11.5px;font-weight:800;">· ${fmtPct(quinzenalPct)}</span></strong></div>
            `;

            // Meta do time · Rede (Card Impactante com breakdown Peças + Serviços)
            document.getElementById('ovRingBadge').textContent = scopeName;
            document.getElementById('ovRingSubTitle').textContent = `${mLbl} · ${dd} de ${dt} dias úteis`;
            document.getElementById('ovRingPct').textContent = Math.round(scopePct) + '%';
            document.getElementById('ovRingStatusPill').textContent = scopePct >= 100 ? 'Meta Batida' : (scopePct >= 50 ? 'Acima de 50%' : (scopePct >= 30 ? '30% até 49%' : 'Abaixo de 30%'));

            document.getElementById('ovRbPecasPct').textContent = fmtPct(sum.atingPecas);
            document.getElementById('ovRbPecasBar').style.width = Math.min(100, sum.atingPecas).toFixed(1) + '%';
            document.getElementById('ovRbPecasReal').textContent = fmtBRL0(sum.rp);
            document.getElementById('ovRbPecasMeta').textContent = 'Meta ' + fmtBRL0(sum.mp);

            document.getElementById('ovRbMoPct').textContent = fmtPct(sum.atingMo);
            document.getElementById('ovRbMoBar').style.width = Math.min(100, sum.atingMo).toFixed(1) + '%';
            document.getElementById('ovRbMoReal').textContent = fmtBRL0(sum.rm);
            document.getElementById('ovRbMoMeta').textContent = 'Meta ' + fmtBRL0(sum.mm);

            const above50Cnt = rows.filter(r => r.atingTotal >= 50).length;
            document.getElementById('ovRingReal').textContent = fmtBRL0(scopeReal);
            document.getElementById('ovRingMeta').textContent = fmtBRL0(scopeMeta);
            document.getElementById('ovRingGap').textContent = fmtBRL0(scopeGap);
            const scopeMetaDiaRef = dr > 0 ? cRound(scopeGap / dr) : cRound(scopeMeta / dt);
            document.getElementById('ovRingRitmo').textContent = fmtBRL0(cRound(scopeReal / dd)) + '/d';
            document.getElementById('ovRingExig').textContent = dr > 0 ? (fmtBRL0(scopeMetaDiaRef) + '/d') : 'Encerrado';
            document.getElementById('ovRingAbove50').textContent = `${above50Cnt} / ${rows.length}`;

            document.getElementById('ovRingFoot').textContent = scopeGap > 0
                ? (dr > 0
                    ? `Faltam ${fmtBRL(scopeGap)} para 100% da meta (${dr} dias úteis restantes · ${fmtBRL0(scopeMetaDiaRef)}/dia)`
                    : `Mês encerrado · Diferença final de ${fmtBRL(scopeGap)} (meta média ${fmtBRL0(scopeMetaDiaRef)}/dia)`)
                : `Meta superada em +${fmtBRL(cRound(scopeReal - scopeMeta))}!`;
            const circ = 2 * Math.PI * 66;
            const offset = circ * (1 - Math.min(100, scopePct) / 100);
            document.getElementById('ovRingArc').setAttribute('stroke-dashoffset', offset.toFixed(1));

            // Pipeline por faixa de meta (3 opções exatas: <30%, 30%-49%, >=50%)
            const stages = [
                { id: 'below30', name: 'Abaixo de 30%', color: getThemePalette().funnelBelow },
                { id: 'upto49',  name: '30% até 49%',   color: getThemePalette().funnelMid },
                { id: 'above50', name: 'Acima de 50%',  color: getThemePalette().funnelTop }
            ];
            document.getElementById('ovFunnelTotal').textContent = fmtBRL0(sum.rt);
            const stAgg = stages.map(st => {
                const list = rows.filter(r => r.stage === st.id);
                const val = cRound(list.reduce((a, r) => a + r.realTotal, 0));
                return { ...st, count: list.length, val, share: pct(val, sum.rt) };
            });

            document.getElementById('ovStackedBar').innerHTML = stAgg
                .filter(s => s.count > 0)
                .map(s => `<div class="stacked-seg" style="width:${Math.max(10, s.share).toFixed(1)}%;background:${s.color};" title="${s.name}: ${fmtBRL(s.val)}"></div>`)
                .join('');

            const stageToneMap = { below30: 'low', upto49: 'steel', above50: 'good' };
            const stageIcoMap  = { below30: 'fa-triangle-exclamation', upto49: 'fa-chart-line', above50: 'fa-trophy' };
            document.getElementById('ovFunnelRows').innerHTML = stAgg.map(s => renderPillBarItem({
                icon: stageIcoMap[s.id] || 'fa-layer-group',
                title: s.name,
                statusText: `${s.count} PAV(s)`,
                tone: stageToneMap[s.id] || 'steel',
                valMain: fmtBRL0(s.val),
                valRef: `de ${fmtBRL0(sum.rt)}`,
                pctWidth: s.share,
                footLeft: `${Math.round(s.share)}% do faturamento da rede`,
                footRight: 'Ver Kanban →',
                onclick: "switchView('pipeline')"
            })).join('');

            // Ranking table
            document.getElementById('ovRankBody').innerHTML = rows.map((r, i) => {
                const chipCls = r.atingTotal >= 50 ? 'lime' : (r.atingTotal >= 30 ? 'steel' : 'coral');
                const chipTxt = r.atingTotal >= 100 ? 'Meta Batida' : (r.atingTotal >= 50 ? 'Acima de 50%' : (r.atingTotal >= 30 ? '30% até 49%' : 'Abaixo de 30%'));
                return `<tr onclick="openDealModal('${esc(r.loja)}')">
                    <td><strong style="color:var(--text-3);margin-right:8px;">${i + 1}º</strong><strong>${esc(r.loja)}</strong></td>
                    <td style="text-align:right;font-weight:800;color:var(--lime);">${fmtBRL(r.realTotal)}</td>
                    <td style="text-align:right;color:var(--text-2);">${fmtBRL0(r.metaTotal)}</td>
                    <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL(r.realMo)}</td>
                    <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL(r.realPecas)}</td>
                    <td style="text-align:right;color:var(--text-2);">${dr > 0 ? (fmtBRL0(r.metaDia) + '/d') : (r.gapTotal > 0 ? 'Encerrado' : 'Batida')}</td>
                    <td style="text-align:center;font-weight:800;">${fmtPct(r.atingTotal)}</td>
                    <td style="text-align:center;"><span class="status-chip ${chipCls}">${chipTxt}</span></td>
                </tr>`;
            }).join('');

            document.getElementById('ovRankFoot').innerHTML = `<tr>
                <td>TOTAL (${esc(mLbl)})</td>
                <td style="text-align:right;color:var(--lime);">${fmtBRL(sum.rt)}</td>
                <td style="text-align:right;">${fmtBRL0(sum.mt)}</td>
                <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL(sum.rm)}</td>
                <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL(sum.rp)}</td>
                <td style="text-align:right;">${fmtBRL0(sum.metaDia)}/d</td>
                <td style="text-align:center;">${fmtPct(sum.ating)}</td>
                <td style="text-align:center;"><span class="status-chip lime">${rows.length} PAVs</span></td>
            </tr>`;

            // 2. Ranking lateral ao lado de Pipeline por faixa de meta
            const sideRankEl = document.getElementById('ovSideRankList');
            const sideSubEl = document.getElementById('ovSideRankSub');
            if (sideSubEl) sideSubEl.textContent = `${scopeName} · ${mLbl}`;
            if (sideRankEl) {
                sideRankEl.innerHTML = rows.map((r, i) => {
                    const rReal = ovScope === 'pecas' ? r.realPecas : (ovScope === 'mo' ? r.realMo : r.realTotal);
                    const rMeta = ovScope === 'pecas' ? r.metaPecas : (ovScope === 'mo' ? r.metaMo : r.metaTotal);
                    const rPct = pct(rReal, rMeta);
                    const chipCls = rPct >= 50 ? 'lime' : (rPct >= 30 ? 'steel' : 'coral');
                    return `<div class="ov-side-rank-row" onclick="openDealModal('${esc(r.loja)}')">
                        <span class="ov-side-rank-pos">${i + 1}º</span>
                        <span class="ov-side-rank-name">${esc(abbrPav(r.loja))}</span>
                        <div class="ov-side-rank-vals">
                            <strong>${fmtBRL0(rReal)}</strong>
                            <span>Meta ${fmtBRL0(rMeta)}</span>
                        </div>
                        <span class="status-chip ${chipCls}">${fmtPct(rPct)}</span>
                    </div>`;
                }).join('');
            }

            // 3. Fluxo · Real × Meta · ESTÁTICO (sem valores do lado esquerdo) ao lado de Saúde · Faixas
            const flowTotalEl = document.getElementById('ovFlowHeroTotal');
            const flowSubEl = document.getElementById('ovFlowHeroSub');
            if (flowTotalEl) flowTotalEl.textContent = fmtBRL(scopeReal);
            if (flowSubEl) flowSubEl.textContent = `${scopeName} · Realizado × Meta (${fmtPct(scopePct)} de ${fmtBRL0(scopeMeta)})`;

            const ovFlowCanvas = document.getElementById('ovFlowChart');
            if (ovFlowCanvas) {
                const ctxOv = ovFlowCanvas.getContext('2d');
                if (charts.ovFlow) charts.ovFlow.destroy();
                const fLabels = ovFlowMode === '12m'
                    ? MONTHS.map(m => m.s)
                    : rows.map(r => abbrPav(r.loja));
                const fReal = ovFlowMode === '12m'
                    ? MONTHS.map(m => cRound(((DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || []).reduce((a, s) => a + (ovScope === 'pecas' ? cRound(s.realPecas) : (ovScope === 'mo' ? cRound(s.realMo) : cRound(cRound(s.realPecas) + cRound(s.realMo)))), 0)))
                    : rows.map(r => ovScope === 'pecas' ? r.realPecas : (ovScope === 'mo' ? r.realMo : r.realTotal));
                const fMeta = ovFlowMode === '12m'
                    ? MONTHS.map(m => cRound(((DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || []).reduce((a, s) => a + (ovScope === 'pecas' ? cRound(s.metaPecas) : (ovScope === 'mo' ? cRound(s.metaMo) : cRound(cRound(s.metaPecas) + cRound(s.metaMo)))), 0)))
                    : rows.map(r => ovScope === 'pecas' ? r.metaPecas : (ovScope === 'mo' ? r.metaMo : r.metaTotal));

                const tpOv = getThemePalette();
                const gOv = ctxOv.createLinearGradient(0, 0, 0, 215);
                gOv.addColorStop(0, tpOv.primarySoft);
                gOv.addColorStop(1, tpOv.primaryZero);

                charts.ovFlow = new Chart(ctxOv, {
                    type: 'line',
                    plugins: [staticMainLabelsPlugin],
                    data: {
                        labels: fLabels,
                        datasets: [
                            { label: 'Realizado', data: fReal, borderColor: tpOv.primary, backgroundColor: gOv, fill: true, tension: 0.35, borderWidth: 2.6, pointRadius: 3.5, pointBackgroundColor: tpOv.primary },
                            { label: 'Meta', data: fMeta, borderColor: tpOv.metaLine, borderDash: [4, 4], fill: false, tension: 0.35, borderWidth: 1.8, pointRadius: 0 }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        animation: false,
                        plugins: { legend: { labels: { color: tpOv.legendText, usePointStyle: true, font: { size: 11 } } } },
                        scales: {
                            x: { grid: { display: false }, ticks: { color: tpOv.tickText, font: { size: 11 } } },
                            y: { display: false, grid: { display: false } }
                        }
                    }
                });
            }

            const ovAgingEl = document.getElementById('ovAgingBars');
            if (ovAgingEl) {
                const buckets = [
                    { lbl: 'Acima de 50%', list: rows.filter(r => (ovScope === 'pecas' ? r.atingPecas : (ovScope === 'mo' ? r.atingMo : r.atingTotal)) >= 50), tone: 'good', ico: 'fa-trophy' },
                    { lbl: '30% até 49%', list: rows.filter(r => { const p = ovScope === 'pecas' ? r.atingPecas : (ovScope === 'mo' ? r.atingMo : r.atingTotal); return p >= 30 && p < 50; }), tone: 'steel', ico: 'fa-chart-line' },
                    { lbl: 'Abaixo de 30%', list: rows.filter(r => (ovScope === 'pecas' ? r.atingPecas : (ovScope === 'mo' ? r.atingMo : r.atingTotal)) < 30), tone: 'low', ico: 'fa-triangle-exclamation' }
                ];
                ovAgingEl.innerHTML = buckets.map(b => {
                    const vSum = cRound(b.list.reduce((a, r) => a + (ovScope === 'pecas' ? r.realPecas : (ovScope === 'mo' ? r.realMo : r.realTotal)), 0));
                    const share = pct(b.list.length, rows.length);
                    return renderPillBarItem({
                        icon: b.ico,
                        title: b.lbl,
                        statusText: `${b.list.length} PAV(s)`,
                        tone: b.tone,
                        valMain: fmtBRL0(vSum),
                        valRef: `${Math.round(share)}%`,
                        pctWidth: share,
                        footLeft: b.list.length ? b.list.map(x => abbrPav(x.loja)).slice(0, 4).join(', ') : 'Nenhuma unidade nesta faixa',
                        footRight: 'Pipeline →',
                        onclick: "switchView('pipeline')"
                    });
                }).join('');
            }
        }

        function renderOvWaveChart(rows) {
            const { dd, dt } = getProcessed();
            const pacePct = Math.min(98, Math.max(4, (dd * 100) / dt));
            const catWrap = document.getElementById('ovCatBarsWrap');
            if (!catWrap) return;

            if (ovMode === '12m') {
                catWrap.innerHTML = MONTHS.map((m, idx) => {
                    const mObj = DB.monthsDB[m.k] || { stores: [] };
                    const st = mObj.stores || [];
                    const real = cRound(st.reduce((a, s) => a + (ovScope === 'pecas' ? cRound(s.realPecas) : (ovScope === 'mo' ? cRound(s.realMo) : cRound(cRound(s.realPecas) + cRound(s.realMo)))), 0));
                    const meta = cRound(st.reduce((a, s) => a + (ovScope === 'pecas' ? cRound(s.metaPecas) : (ovScope === 'mo' ? cRound(s.metaMo) : cRound(cRound(s.metaPecas) + cRound(s.metaMo)))), 0));
                    const pVal = pct(real, meta);
                    const gap = meta - real;
                    const isCur = m.k === activeMonth;
                    const tone = real <= 0 ? 'steel' : (pVal >= 50 ? 'good' : (pVal >= 30 ? 'steel' : 'low'));
                    const stLbl = isCur ? 'Mês ativo' : (real <= 0 ? 'Sem dados' : (pVal >= 100 ? 'Meta batida' : (pVal >= 50 ? 'Acima de 50%' : (pVal >= 30 ? '30% até 49%' : 'Abaixo de 30%'))));
                    const footL = real <= 0
                        ? `Meta prevista: ${fmtBRL0(meta)} · Aguardando lançamentos`
                        : (gap > 0 ? `Falta ${fmtBRL0(gap)} · ${fmtPct(pVal)} atingido` : `Superou +${fmtBRL0(Math.abs(gap))} · ${fmtPct(pVal)} atingido`);
                    return renderPillBarItem({
                        rankText: m.s.toUpperCase(),
                        title: m.lbl,
                        statusText: stLbl,
                        tone,
                        valMain: fmtBRL0(real),
                        valRef: `de ${fmtBRL0(meta)}`,
                        pctWidth: pVal,
                        tickPct: isCur ? pacePct : null,
                        footLeft: footL,
                        footRight: isCur ? 'Ativo' : 'Abrir mês →',
                        onclick: `document.getElementById('monthSelect').value='${m.k}'; changeMonth('${m.k}'); setOvMode('pavs');`,
                        delayIdx: idx
                    });
                }).join('');
                // Card/Barra final consolidada de VALOR TOTAL (soma exata dos meses com dados)
                let yrReal = 0, yrMeta = 0, yrCount = 0;
                MONTHS.forEach(m => {
                    const st = (DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || [];
                    const rM = cRound(st.reduce((a, s) => a + (ovScope === 'pecas' ? (Number(s.realPecas) || 0) : (ovScope === 'mo' ? (Number(s.realMo) || 0) : ((Number(s.realPecas) || 0) + (Number(s.realMo) || 0)))), 0));
                    const mM = cRound(st.reduce((a, s) => a + (ovScope === 'pecas' ? (Number(s.metaPecas) || 0) : (ovScope === 'mo' ? (Number(s.metaMo) || 0) : ((Number(s.metaPecas) || 0) + (Number(s.metaMo) || 0)))), 0));
                    if (rM > 0) {
                        yrReal = cRound(yrReal + rM);
                        yrMeta = cRound(yrMeta + mM);
                        yrCount++;
                    }
                });
                const yrPct = pct(yrReal, yrMeta);
                catWrap.innerHTML += renderPillBarItem({
                    rankText: 'TOT',
                    title: `VALOR TOTAL (${yrCount} ${yrCount === 1 ? 'mês' : 'meses'} com dados)`,
                    statusText: fmtPct(yrPct),
                    tone: yrPct >= 80 ? 'good' : (yrPct >= 50 ? 'steel' : 'low'),
                    valMain: fmtBRL(yrReal),
                    valRef: `de ${fmtBRL0(yrMeta)}`,
                    pctWidth: yrPct,
                    tickPct: null,
                    footLeft: `Consolidado real dos meses lançados em 2026`,
                    footRight: 'Ver Acumulado →',
                    onclick: `document.getElementById('monthSelect').value='ALL_YEAR'; changeMonth('ALL_YEAR'); setOvMode('pavs');`,
                    delayIdx: 12
                });
                return;
            }

            const sorted = [...rows].sort((a, b) => {
                const va = ovScope === 'pecas' ? a.atingPecas : (ovScope === 'mo' ? a.atingMo : a.atingTotal);
                const vb = ovScope === 'pecas' ? b.atingPecas : (ovScope === 'mo' ? b.atingMo : b.atingTotal);
                return vb - va;
            });
            const icons = {
                'MATRIZ': 'fa-building',
                'MAIOBÃO': 'fa-store',
                'COHAB': 'fa-motorcycle',
                'CIDADE OPERARIA': 'fa-wrench',
                'BOA SORTE': 'fa-bolt',
                'JARDIM AMÉRICA': 'fa-gears',
                'ANJO DA GUARDA': 'fa-shield-halved',
                'ARAÇAGY': 'fa-compass',
                'AFRICANOS': 'fa-gauge-high'
            };
            catWrap.innerHTML = sorted.map((r, idx) => {
                const real = ovScope === 'pecas' ? r.realPecas : (ovScope === 'mo' ? r.realMo : r.realTotal);
                const meta = ovScope === 'pecas' ? r.metaPecas : (ovScope === 'mo' ? r.metaMo : r.metaTotal);
                const pVal = pct(real, meta);
                const gap = meta - real;
                const tone = pVal >= 50 ? 'good' : (pVal >= 30 ? 'steel' : 'low');
                const stLbl = pVal >= 100 ? 'Meta batida' : (pVal >= pacePct ? 'Acima do ritmo' : (pVal >= 50 ? 'Acima de 50%' : (pVal >= 30 ? '30% até 49%' : 'Abaixo de 30%')));
                const subTxt = gap > 0
                    ? `Falta ${fmtBRL0(gap)} · ${fmtPct(pVal)} atingido`
                    : `Superou +${fmtBRL0(Math.abs(gap))} · ${fmtPct(pVal)} atingido`;
                const ico = icons[r.loja] || 'fa-store';
                return renderPillBarItem({
                    icon: ico,
                    title: r.loja,
                    statusText: stLbl,
                    tone,
                    valMain: fmtBRL0(real),
                    valRef: `de ${fmtBRL0(meta)}`,
                    pctWidth: pVal,
                    tickPct: pacePct,
                    footLeft: subTxt,
                    footRight: '<i class="fa-solid fa-pen" style="font-size:9px;margin-right:3px;"></i>Editar',
                    onclick: `openDealModal('${esc(r.loja)}')`,
                    fullSize: true,
                    delayIdx: idx
                });
            }).join('');
        }

        // ==================== 2. RENDER PIPELINE KANBAN ====================
        const STAGE_LABELS = {
            below30: 'Abaixo de 30%',
            upto49:  '30% até 49%',
            above50: 'Acima de 50%'
        };

        function renderPipeline() {
            const { rows } = getProcessed();
            const list = kbFilter === 'ALL' ? rows : rows.filter(r => r.porte === kbFilter);

            const wonRows = list.filter(r => r.stage === 'above50');
            const lostRows = list.filter(r => r.stage === 'below30');

            document.getElementById('kbKpiMeta').textContent = fmtBRL0(cRound(list.reduce((a, r) => a + r.metaTotal, 0)));
            document.getElementById('kbKpiReal').textContent = fmtBRL0(cRound(list.reduce((a, r) => a + r.realTotal, 0)));
            document.getElementById('kbKpiWon').textContent = `${wonRows.length} PAV(s)`;

            document.getElementById('dropWonSub').innerHTML = `${wonRows.length} PAV(s)<br>${fmtBRL0(wonRows.reduce((a, r) => a + r.realTotal, 0))}`;
            document.getElementById('dropLostSub').innerHTML = `${lostRows.length} PAV(s)<br>${fmtBRL0(lostRows.reduce((a, r) => a + r.gapTotal, 0))} gap`;

            const allBtn = document.querySelector('#kbFilterChips button[data-kf="ALL"]');
            if (allBtn) allBtn.textContent = `Todos os ${rows.length} PAVs`;
            const hasManual = rows.some(r => r.isManualStage);
            const resetBtn = document.getElementById('kbAutoResetBtn');
            if (resetBtn) resetBtn.style.display = hasManual ? 'inline-flex' : 'none';

            const stageIds = ['below30', 'upto49', 'above50'];
            stageIds.forEach(st => {
                const colRows = list
                    .filter(r => r.stage === st)
                    .sort((a, b) => b.atingTotal - a.atingTotal);
                document.getElementById('cnt-' + st).textContent = colRows.length;
                document.getElementById('sum-' + st).textContent = fmtBRL0(cRound(colRows.reduce((a, r) => a + r.realTotal, 0)));
                document.getElementById('col-' + st).innerHTML = colRows.length ? colRows.map(r => `
                    <div class="kb-card st-${st}" draggable="true" data-loja="${esc(r.loja)}"
                         ondragstart="onKbDragStart(event, '${esc(r.loja)}')"
                         ondragend="onKbDragEnd(event)"
                         onclick="openDealModal('${esc(r.loja)}')">
                        <div class="kb-card-top">
                            <span>${getPorteLabel(r.porte)} · ${fmtPct(r.atingTotal)}${r.isManualStage ? ' · Manual' : ''}</span>
                            <i class="fa-solid fa-ellipsis"></i>
                        </div>
                        <div class="kb-card-title">${esc(r.loja)}</div>
                        <div class="kb-card-sub">Peças ${fmtBRL0(r.realPecas)} · MO ${fmtBRL0(r.realMo)}</div>
                        <div class="kb-card-foot">
                            <span class="kb-card-val tnum">${fmtBRL0(r.realTotal)}</span>
                            <div class="kb-mini-avatars">
                                <span class="kb-mini-av">${initials(r.loja)}</span>
                                <span class="kb-mini-av" style="background:rgba(196,214,46,0.35);color:#fff;">${r.ag.os || 0}</span>
                            </div>
                        </div>
                    </div>`).join('')
                    : `<div style="font-size:11.5px;color:var(--text-3);text-align:center;padding:24px 8px;border:1px dashed var(--border-soft);border-radius:14px;">Nenhuma unidade nesta faixa</div>`;
            });

            document.getElementById('kbListBody').innerHTML = list.map(r => `
                <tr onclick="openDealModal('${esc(r.loja)}')">
                    <td><strong>${esc(r.loja)}</strong></td>
                    <td><span class="status-chip ${r.stage === 'above50' ? 'lime' : (r.stage === 'upto49' ? 'steel' : 'coral')}">${STAGE_LABELS[r.stage] || r.stage}</span></td>
                    <td style="text-align:right;font-weight:800;color:var(--lime);">${fmtBRL(r.realTotal)}</td>
                    <td style="text-align:right;">${fmtBRL0(r.metaTotal)}</td>
                    <td style="text-align:center;font-weight:800;">${fmtPct(r.atingTotal)}</td>
                    <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL0(r.gapTotal)}</td>
                </tr>`).join('');
        }

        let draggedLoja = null;
        window.onKbDragStart = function (e, loja) {
            draggedLoja = loja;
            e.dataTransfer.setData('text/plain', loja);
            e.currentTarget.classList.add('dragging');
        };
        window.onKbDragEnd = function (e) {
            e.currentTarget.classList.remove('dragging');
            document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
        };
        window.onKbDragOver = function (e) {
            e.preventDefault();
            e.currentTarget.classList.add('drag-over');
        };
        window.onKbDragLeave = function (e) {
            e.currentTarget.classList.remove('drag-over');
        };
        window.onKbDrop = function (e, targetStage) {
            e.preventDefault();
            e.currentTarget.classList.remove('drag-over');
            const loja = draggedLoja || e.dataTransfer.getData('text/plain');
            if (!loja) return;
            setMonthStageOverride(loja, targetStage);
            saveDB();
            renderAll();
            toast(`${loja} movida`, `Faixa atualizada para ${STAGE_LABELS[targetStage] || targetStage}.`);
        };
        window.resetPipelineAutoStages = function () {
            clearMonthStageOverrides(activeMonth);
            saveDB();
            renderAll();
            toast('Faixas recalculadas', 'Todas as unidades foram reposicionadas automaticamente conforme o % atingido.');
        };

        // ==================== MODAL DETALHE / EDIÇÃO (00:28) ====================
        window.openDealModal = function (loja) {
            const { rows } = getProcessed();
            const r = rows.find(x => x.loja === loja);
            if (!r) return;
            editingLoja = loja;
            modalStage = r.stage;
            modalStageChanged = false;
            document.getElementById('dmMonth').textContent = getMonthLabel(activeMonth);
            document.getElementById('dmTitle').textContent = r.loja;
            document.getElementById('dmHeroVal').textContent = fmtBRL(r.realTotal);
            document.getElementById('dmRealPecas').value = fmtBRL(r.realPecas);
            document.getElementById('dmMetaPecas').value = fmtBRL(r.metaPecas);
            document.getElementById('dmRealMo').value = fmtBRL(r.realMo);
            document.getElementById('dmMetaMo').value = fmtBRL(r.metaMo);
            document.getElementById('dmNotes').value = notesMap[loja] || '';
            setModalStage(modalStage, true);
            document.getElementById('dealModal').classList.add('open');
        };
        window.openNewUnitModal = function () {
            const name = prompt('Nome da nova unidade / PAV:');
            if (!name || !name.trim()) return;
            const up = name.trim().toUpperCase();
            if (activeMonth === 'ALL_YEAR') activeMonth = '2026-11';
            DB.monthsDB[activeMonth].stores.push({ loja: up, metaPecas: 50000, desafio: 50000, realPecas: 0, metaMo: 6000, realMo: 0 });
            saveDB();
            renderAll();
            openDealModal(up);
        };
        window.setModalStage = function (st, isInit) {
            modalStage = st;
            if (!isInit) modalStageChanged = true;
            document.querySelectorAll('#dmStageBar button').forEach(b => b.classList.toggle('on', b.getAttribute('data-st') === st));
            const bn = document.getElementById('dmBanner');
            bn.className = 'modal-banner ' + (st === 'above50' ? 'lime' : (st === 'below30' ? 'coral' : ''));
            document.getElementById('dmStagePill').textContent = STAGE_LABELS[st] || st;
        };
        window.closeDealModal = function () {
            document.getElementById('dealModal').classList.remove('open');
            editingLoja = null;
        };
        window.previewDealModalTotal = function () {
            const rp = Math.max(0, parseNum(document.getElementById('dmRealPecas').value));
            const rm = Math.max(0, parseNum(document.getElementById('dmRealMo').value));
            const tot = rp + rm;
            const heroEl = document.getElementById('dmHeroVal');
            if (heroEl) heroEl.textContent = fmtBRL(tot);
        };
        window.saveDealModal = function () {
            if (!editingLoja) return;
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const st = DB.monthsDB[mKey].stores.find(s => s.loja === editingLoja);
            if (st) {
                st.realPecas = Math.max(0, Number(parseNum(document.getElementById('dmRealPecas').value).toFixed(2)));
                st.metaPecas = Math.max(0, Number(parseNum(document.getElementById('dmMetaPecas').value).toFixed(2)));
                st.realMo = Math.max(0, Number(parseNum(document.getElementById('dmRealMo').value).toFixed(2)));
                st.metaMo = Math.max(0, Number(parseNum(document.getElementById('dmMetaMo').value).toFixed(2)));
                appendLocalAuditEntry('Metas & KPIs', 'Editar Unidade', `${editingLoja} (${mKey}) atualizado`);
                scheduleSupabaseSync('Metas & KPIs', `${editingLoja} (${mKey}) atualizado`);
            }
            if (modalStageChanged) {
                setMonthStageOverride(editingLoja, modalStage);
            } else if (stageOverrides && stageOverrides[mKey]) {
                // Se o usuário editou valores sem forçar uma faixa manual, recalcula automaticamente pelo novo %
                delete stageOverrides[mKey][editingLoja];
            }
            notesMap[editingLoja] = document.getElementById('dmNotes').value.trim();
            saveDB();
            closeDealModal();
            renderAll();
            if (typeof refreshUploadCenterModal === 'function') refreshUploadCenterModal();
            toast('Unidade atualizada', `Peças ${fmtBRL(st ? st.realPecas : 0)} + Serviços ${fmtBRL(st ? st.realMo : 0)} = ${fmtBRL(st ? (st.realPecas + st.realMo) : 0)}.`);
        };
        window.markModalAsWon = function () {
            setModalStage('above50');
            saveDealModal();
        };

        // ==================== 3. RENDER UNIDADES (CARTEIRA DE PAVs) ====================
        function renderUnits() {
            const { rows, sum } = getProcessed();
            const list = unitFilter === 'ALL' ? rows : rows.filter(r => r.porte === unitFilter);

            document.getElementById('unKpiCount').textContent = String(rows.length);
            document.getElementById('unKpiAg').textContent = String(sum.agend);
            document.getElementById('unKpiMeta').textContent = fmtBRL0(sum.mt);

            document.getElementById('unitsGrid').innerHTML = list.map(r => {
                const isFav = favSet.has(r.loja);
                const hit = r.atingTotal >= 100;
                const teamCount = (ORG[r.loja] || []).length;
                return `<div class="unit-card" onclick="openOrgUnitModal('${esc(r.loja)}')">
                    <div class="unit-top">
                        <div class="unit-id">
                            <div class="unit-av ${hit ? 'hit' : ''}">${initials(r.loja)}</div>
                            <div style="min-width:0;">
                                <div class="unit-name">${esc(r.loja)}</div>
                                <div class="unit-role">PAV Honda · ${r.ag.os || 0} O.S. · TSI ${(r.ag.tsi || 0).toFixed(1)}</div>
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span class="unit-team-pill tnum"><i class="fa-solid fa-users"></i> ${teamCount}</span>
                            <button type="button" class="icon-circle-btn" style="width:30px;height:30px;" onclick="event.stopPropagation(); toggleFav('${esc(r.loja)}')">
                                <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-star" style="color:${isFav ? 'var(--lime)' : 'var(--text-3)'};"></i>
                            </button>
                        </div>
                    </div>
                    <div class="unit-metrics tnum">
                        <div>
                            <small>Faturamento Real</small>
                            <strong style="color:var(--lime);">${fmtBRL0(r.realTotal)}</strong>
                        </div>
                        <div>
                            <small>Meta / Atingimento</small>
                            <strong>${fmtPct(r.atingTotal)}</strong>
                        </div>
                        <div>
                            <small>Peças</small>
                            <strong style="color:var(--kpi-pecas);">${fmtBRL0(r.realPecas)}</strong>
                        </div>
                        <div>
                            <small>Serviços (MO)</small>
                            <strong style="color:var(--kpi-mo);">${fmtBRL0(r.realMo)}</strong>
                        </div>
                    </div>
                    <div class="unit-foot">
                        <span class="status-chip ${hit ? 'lime' : 'taupe'}">${getPorteLabel(r.porte)}</span>
                        <span class="unit-click-hint">Ver equipe (${teamCount}) <i class="fa-solid fa-chevron-right" style="font-size:9px;"></i></span>
                    </div>
                </div>`;
            }).join('');
        }
        window.toggleFav = function (loja) {
            if (favSet.has(loja)) favSet.delete(loja); else favSet.add(loja);
            renderUnits();
        };

        // ==================== 4. RENDER AGENDA (01:00 - 01:04) ====================
        function buildCalendarEvents() {
            const events = [];
            const agObj = DB.ag || {};
            let dayCursor = 2;
            const horarios = ['08:00', '09:30', '11:00', '14:00', '15:30', '16:30'];
            let hIdx = 0;

            Object.entries(agObj).forEach(([loja, info]) => {
                const tipos = info.tipos || {};
                Object.entries(tipos).forEach(([tipo, tObj]) => {
                    const qtd = Math.max(1, Number(tObj.qtd) || 0);
                    const val = Number(tObj.valor) || 0;
                    const cls = tipo.includes('REVIS') ? 'rev' : (tipo.includes('MEC') || tipo.includes('MOTOR') ? 'mec' : (tipo.includes('EXPRESSO') ? 'exp' : 'out'));
                    // Distribuir blocos reais no calendário de Novembro 2026 (30 dias)
                    const slots = Math.min(3, Math.max(1, Math.ceil(qtd / 8)));
                    for (let i = 0; i < slots; i++) {
                        const d = ((dayCursor + i * 7) % 28) + 1;
                        events.push({
                            day: d,
                            time: horarios[hIdx % horarios.length],
                            loja,
                            tipo,
                            qtd: Math.max(1, Math.round(qtd / slots)),
                            valor: val / slots,
                            cls
                        });
                        hIdx++;
                    }
                    dayCursor += 3;
                });
            });
            return events;
        }

        function renderAgenda() {
            const { sum } = getProcessed();
            document.getElementById('agKpiTotal').textContent = String(sum.agend);
            document.getElementById('agKpiComp').textContent = String(sum.compar);
            document.getElementById('agKpiFaltas').textContent = String(Math.max(0, sum.agend - sum.compar));

            const allEvs = buildCalendarEvents();
            const evs = agTypeFilter === 'ALL' ? allEvs : allEvs.filter(e => e.tipo === agTypeFilter);

            // Novembro 2026 começa no Domingo (dia 1 = índice 0) e tem 30 dias
            let html = '';
            for (let d = 1; d <= 30; d++) {
                const dayEvs = evs.filter(e => e.day === d);
                const pills = dayEvs.slice(0, 2).map(e => `<div class="cal-ev ${e.cls}">${e.time} ${esc(e.loja.split(' ')[0])} · ${e.qtd}x</div>`).join('');
                const more = dayEvs.length > 2 ? `<div style="font-size:9.5px;color:var(--text-3);font-weight:700;padding-left:4px;">+${dayEvs.length - 2} mais</div>` : '';
                html += `<div class="cal-cell ${d === selectedCalDay ? 'selected' : ''}" onclick="selectCalDay(${d})">
                    <div class="cal-day-num"><span>${d}</span>${dayEvs.length ? `<span style="font-size:9.5px;color:var(--lime);">${dayEvs.reduce((a,x)=>a+x.qtd,0)}</span>` : ''}</div>
                    ${pills}${more}
                </div>`;
            }
            document.getElementById('calGrid').innerHTML = html;

            const selEvs = evs.filter(e => e.day === selectedCalDay);
            const selVal = selEvs.reduce((a, e) => a + e.valor, 0);
            document.getElementById('calDayTitle').textContent = `Dia ${selectedCalDay} · ${getMonthLabel(activeMonth)}`;
            document.getElementById('calDaySub').textContent = `${selEvs.reduce((a, e) => a + e.qtd, 0)} agendamentos em ${selEvs.length} bloco(s)`;
            document.getElementById('calDayVal').textContent = fmtBRL0(selVal);
            document.getElementById('calDayList').innerHTML = selEvs.length ? selEvs.map(e => `
                <div class="day-item">
                    <div class="day-item-top"><span>${e.time} · ${esc(e.loja)}</span><span style="color:var(--lime);">${fmtBRL0(e.valor)}</span></div>
                    <div class="day-item-title">${esc(e.tipo)}</div>
                    <div class="day-item-sub">${e.qtd} moto(s) agendada(s)</div>
                </div>`).join('')
                : `<div style="font-size:12px;color:var(--text-3);padding:16px 4px;">Nenhum bloco agendado neste dia para o filtro selecionado.</div>`;
        }

        // ==================== 5. RENDER FINANCEIRO (01:08 - 01:16) ====================
        function renderFinanceiro() {
            const { rows, sum } = getProcessed();
            document.getElementById('finKpiPecas').textContent = fmtBRL0(sum.rp);
            document.getElementById('finKpiMo').textContent = fmtBRL0(sum.rm);
            document.getElementById('finKpiGap').textContent = fmtBRL0(sum.gap);
            document.getElementById('finHeroTotal').textContent = fmtBRL(sum.rt);
            document.getElementById('finHeroSub').textContent = `Atingimento consolidado: ${fmtPct(sum.ating)} de ${fmtBRL0(sum.mt)}`;

            // Saúde por faixa de meta (Modelo unificado de barras)
            const buckets = [
                { lbl: 'Acima de 50%', list: rows.filter(r => r.atingTotal >= 50), tone: 'good', ico: 'fa-trophy' },
                { lbl: '30% até 49%', list: rows.filter(r => r.atingTotal >= 30 && r.atingTotal < 50), tone: 'steel', ico: 'fa-chart-line' },
                { lbl: 'Abaixo de 30%', list: rows.filter(r => r.atingTotal < 30), tone: 'low', ico: 'fa-triangle-exclamation' }
            ];
            document.getElementById('finAgingBars').innerHTML = buckets.map(b => {
                const vSum = cRound(b.list.reduce((a, r) => a + r.realTotal, 0));
                const share = pct(b.list.length, rows.length);
                return renderPillBarItem({
                    icon: b.ico,
                    title: b.lbl,
                    statusText: `${b.list.length} PAV(s)`,
                    tone: b.tone,
                    valMain: fmtBRL0(vSum),
                    valRef: `${Math.round(share)}%`,
                    pctWidth: share,
                    footLeft: b.list.length ? b.list.map(x => x.loja.split(' ')[0]).slice(0, 4).join(', ') : 'Nenhuma unidade nesta faixa',
                    footRight: 'Pipeline →',
                    onclick: "switchView('pipeline')"
                });
            }).join('');

            // Tabela Financeira
            let tRows = rows;
            if (finTableFilter === 'TOP') tRows = rows.filter(r => r.atingTotal >= 35);
            else if (finTableFilter === 'LOW') tRows = rows.filter(r => r.atingTotal < 35);

            document.getElementById('finTableBody').innerHTML = tRows.map(r => `
                <tr onclick="openDealModal('${esc(r.loja)}')">
                    <td><strong>${esc(r.loja)}</strong></td>
                    <td style="text-align:right;color:var(--kpi-pecas);font-weight:700;">${fmtBRL(r.realPecas)}</td>
                    <td style="text-align:right;color:var(--text-3);">${fmtBRL0(r.metaPecas)}</td>
                    <td style="text-align:right;color:var(--kpi-mo);font-weight:700;">${fmtBRL(r.realMo)}</td>
                    <td style="text-align:right;color:var(--text-3);">${fmtBRL0(r.metaMo)}</td>
                    <td style="text-align:right;font-weight:800;">${fmtBRL0(r.gapTotal)}</td>
                    <td style="text-align:center;"><span class="status-chip ${r.atingTotal >= 40 ? 'lime' : (r.atingTotal >= 30 ? 'steel' : 'coral')}">${fmtPct(r.atingTotal)}</span></td>
                </tr>`).join('');

            // Gráfico Fluxo (Lime + White dashed exato de 01:12)
            const ctx = document.getElementById('finFlowChart').getContext('2d');
            if (charts.finFlow) charts.finFlow.destroy();
            const labels = finMode === '12m'
                ? MONTHS.map(m => m.s)
                : rows.map(r => abbrPav(r.loja));
            const realData = finMode === '12m'
                ? MONTHS.map(m => cRound(((DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || []).reduce((a, s) => a + cRound(s.realPecas) + cRound(s.realMo), 0)))
                : rows.map(r => r.realTotal);
            const metaData = finMode === '12m'
                ? MONTHS.map(m => cRound(((DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || []).reduce((a, s) => a + cRound(s.metaPecas) + cRound(s.metaMo), 0)))
                : rows.map(r => r.metaTotal);

            const gLime = ctx.createLinearGradient(0, 0, 0, 215);
            const tpF = getThemePalette();
            gLime.addColorStop(0, tpF.primarySoft);
            gLime.addColorStop(1, tpF.primaryZero);

            charts.finFlow = new Chart(ctx, {
                type: 'line',
                plugins: [staticMainLabelsPlugin],
                data: {
                    labels,
                    datasets: [
                        { label: 'Realizado', data: realData, borderColor: tpF.primary, backgroundColor: gLime, fill: true, tension: 0.42, borderWidth: 2.6, pointRadius: 3.5, pointBackgroundColor: tpF.primary },
                        { label: 'Meta', data: metaData, borderColor: tpF.metaLine, borderDash: [4, 4], fill: false, tension: 0.38, borderWidth: 1.8, pointRadius: 0 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    animation: { duration: 680, easing: 'easeOutQuart' },
                    plugins: { legend: { labels: { color: tpF.legendText, usePointStyle: true, font: { size: 11 } } } },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: tpF.tickText, font: { size: 11 } } },
                        y: { grid: { color: tpF.gridLine }, ticks: { color: tpF.tickText, callback: v => fmtBRL(v) } }
                    }
                }
            });
        }

        // ==================== 6. RENDER RELATÓRIOS (00:16 & 01:20 - 01:24) ====================
        function renderRelatorios() {
            const { rows, sum, dd, dr } = getProcessed();
            const ticket = sum.os > 0 ? sum.rt / sum.os : 0;
            const compRate = pct(sum.compar, sum.agend);
            const cobOs = Math.min(100, pct(sum.compar, sum.os));
            const lucro = (DB.pv && Number(DB.pv.lucro)) || 0;
            const margem = pct(lucro, sum.rp);
            const faltas = Math.max(0, sum.agend - sum.compar);

            document.getElementById('repKpiTicket').textContent = fmtBRL(ticket);
            document.getElementById('repKpiOs').textContent = String(sum.os);
            document.getElementById('repConvHero').textContent = fmtPct(compRate);
            document.getElementById('repConvSub').textContent = `${sum.compar} comparecimentos de ${sum.agend} agendamentos nas 9 unidades`;

            const macroEl = document.getElementById('repMacroGrid');
            if (macroEl) {
                macroEl.innerHTML = `
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Faturamento Total</span><span class="status-chip lime">${fmtPct(sum.ating)}</span></div>
                        <div class="rep-macro-val" style="color:var(--lime);">${fmtBRL0(sum.rt)}</div>
                        <div class="rep-macro-sub">Meta ${fmtBRL0(sum.mt)} · Gap ${fmtBRL0(sum.gap)}</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, sum.ating).toFixed(1)}%;background:var(--lime);"></span></div>
                    </div>
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Peças (Realizado)</span><span class="status-chip coral">${fmtPct(sum.atingPecas)}</span></div>
                        <div class="rep-macro-val" style="color:var(--kpi-pecas);">${fmtBRL0(sum.rp)}</div>
                        <div class="rep-macro-sub">Meta ${fmtBRL0(sum.mp)} · ${Math.round(pct(sum.rp, sum.rt))}% do mix</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, sum.atingPecas).toFixed(1)}%;background:var(--kpi-pecas);"></span></div>
                    </div>
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Serviços (MO)</span><span class="status-chip steel">${fmtPct(sum.atingMo)}</span></div>
                        <div class="rep-macro-val" style="color:var(--kpi-mo);">${fmtBRL0(sum.rm)}</div>
                        <div class="rep-macro-sub">Meta ${fmtBRL0(sum.mm)} · ${sum.os} O.S.</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, sum.atingMo).toFixed(1)}%;background:var(--kpi-mo);"></span></div>
                    </div>
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Lucro Bruto Peças</span><span class="status-chip lime">${fmtPct(margem)}</span></div>
                        <div class="rep-macro-val" style="color:var(--kpi-amber);">${fmtBRL0(lucro)}</div>
                        <div class="rep-macro-sub">Ritmo ${fmtBRL0(sum.ritmoDia)}/d · Exig. ${fmtBRL0(sum.metaDia)}/d</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, margem * 2).toFixed(1)}%;background:var(--kpi-amber);"></span></div>
                    </div>
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Agendamentos</span><span class="status-chip ${compRate >= 70 ? 'lime' : 'coral'}">${fmtPct(compRate)}</span></div>
                        <div class="rep-macro-val">${sum.agend} <small style="font-size:12px;color:var(--text-3);font-weight:700;">clientes</small></div>
                        <div class="rep-macro-sub">${sum.compar} atendidos · ${faltas} faltas</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, compRate).toFixed(1)}%;background:var(--lime);"></span></div>
                    </div>
                    <div class="rep-macro-card">
                        <div class="rep-macro-top"><span class="rep-macro-lbl">Receita Agendada</span><span class="status-chip steel">Cob. ${fmtPct(cobOs)}</span></div>
                        <div class="rep-macro-val">${fmtBRL0(sum.valorAg)}</div>
                        <div class="rep-macro-sub">Ticket ${fmtBRL(ticket)} · ${dd}d / ${dr}d</div>
                        <div class="rep-macro-bar"><span style="width:${Math.min(100, cobOs).toFixed(1)}%;background:var(--steel);"></span></div>
                    </div>
                `;
            }

            // 1. Faturamento por porte de PAV (Modelo unificado de barras horizontais + ritmo)
            const { dt } = getProcessed();
            const pacePctRep = Math.min(98, Math.max(4, (dd * 100) / dt));
            const porteDefs = [
                { key: 'GRANDE',   title: 'Grande Porte',  sub: 'Matriz & Maiobão',          ico: 'fa-building', tone: 'good' },
                { key: 'MEDIO',    title: 'Médio Porte',   sub: 'Cohab & Cidade Operária',   ico: 'fa-store',    tone: 'steel' },
                { key: 'COMPACTO', title: 'Compactos',     sub: '5 unidades de bairro',      ico: 'fa-motorcycle', tone: 'low' }
            ];
            const porteWrap = document.getElementById('repPorteBars');
            if (porteWrap) {
                porteWrap.innerHTML = porteDefs.map(pd => {
                    const grp = rows.filter(r => r.porte === pd.key);
                    const gReal = cRound(grp.reduce((a, r) => a + r.realTotal, 0));
                    const gMeta = cRound(grp.reduce((a, r) => a + r.metaTotal, 0));
                    const gPct = pct(gReal, gMeta);
                    const gShare = pct(gReal, sum.rt);
                    const tone = gPct >= 50 ? 'good' : (gPct >= 30 ? 'steel' : 'low');
                    return renderPillBarItem({
                        icon: pd.ico,
                        title: pd.title,
                        statusText: `${grp.length} PAV(s) · ${Math.round(gShare)}%`,
                        tone,
                        valMain: fmtBRL0(gReal),
                        valRef: `de ${fmtBRL0(gMeta)}`,
                        pctWidth: gPct,
                        tickPct: pacePctRep,
                        footLeft: `${pd.sub} · ${fmtPct(gPct)} da meta · Falta ${fmtBRL0(Math.max(0, gMeta - gReal))}`,
                        footRight: 'Ver unidades →',
                        onclick: `setUnitFilter('${pd.key}'); switchView('units');`
                    });
                }).join('');
            }

            // 2. Donut Mix de Tipos de O.S. (exato 01:24 do vídeo)
            const tipoMap = {};
            Object.values(DB.ag || {}).forEach(st => {
                Object.entries(st.tipos || {}).forEach(([k, v]) => {
                    tipoMap[k] = (tipoMap[k] || 0) + (Number(v.qtd) || 0);
                });
            });
            const tipoEntries = Object.entries(tipoMap).sort((a, b) => b[1] - a[1]);
            const totTipos = tipoEntries.reduce((a, x) => a + x[1], 0);
            const donutColors = getThemePalette().donut;

            document.getElementById('repDonutTotal').textContent = String(totTipos);
            document.getElementById('repDonutLegend').innerHTML = tipoEntries.slice(0, 6).map(([k, v], idx) => `
                <div class="dl-item">
                    <div class="dl-left"><span class="dl-dot" style="background:${donutColors[idx % donutColors.length]};"></span><span title="${esc(k)}">${esc(k.replace(' GRATUITA', '').replace(' PERIÓDICA', ''))}</span></div>
                    <strong>${v} <small style="color:var(--text-3);font-weight:600;">${Math.round(pct(v, totTipos))}%</small></strong>
                </div>`).join('');

            const ctxD = document.getElementById('repDonutChart').getContext('2d');
            if (charts.repDonut) charts.repDonut.destroy();
            charts.repDonut = new Chart(ctxD, {
                type: 'doughnut',
                plugins: [staticMainLabelsPlugin],
                data: {
                    labels: tipoEntries.map(x => x[0]),
                    datasets: [{
                        data: tipoEntries.map(x => x[1]),
                        backgroundColor: tipoEntries.map((_, i) => donutColors[i % donutColors.length]),
                        borderWidth: 0,
                        hoverOffset: 6
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false, cutout: '70%',
                    animation: { duration: 720, easing: 'easeOutQuart' },
                    plugins: { legend: { display: false } }
                }
            });

            // 3. Curva de Comparecimento por PAV (exato 01:20 do vídeo)
            const ctxC = document.getElementById('repConvChart').getContext('2d');
            if (charts.repConv) charts.repConv.destroy();
            const cLabels = rows.map(r => abbrPav(r.loja));
            const cVals = rows.map(r => Number(pct(r.ag.compar || 0, r.ag.agend || 0).toFixed(1)));
            const gC = ctxC.createLinearGradient(0, 0, 0, 210);
            const tpC = getThemePalette();
            gC.addColorStop(0, tpC.primarySoft);
            gC.addColorStop(1, tpC.primaryZero);

            charts.repConv = new Chart(ctxC, {
                type: 'line',
                plugins: [staticMainLabelsPlugin],
                data: {
                    labels: cLabels,
                    datasets: [
                        { label: '% Comparecimento', data: cVals, borderColor: tpC.primary, backgroundColor: gC, fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: tpC.primary },
                        { label: 'Média da rede', data: cLabels.map(() => Number(compRate.toFixed(1))), borderColor: tpC.metaLine, borderDash: [5, 5], fill: false, pointRadius: 0 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    animation: { duration: 680, easing: 'easeOutQuart' },
                    plugins: { legend: { labels: { color: tpC.legendText, usePointStyle: true } } },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: tpC.tickText } },
                        y: { min: 0, max: 100, grid: { color: tpC.gridLine }, ticks: { color: tpC.tickText, callback: v => v + '%' } }
                    }
                }
            });
        }


        // ==================== 7. ESCALA ANUAL 2026 & PIPELINE DE FUNCIONÁRIOS ====================
        const ESC_ANNUAL_LS_KEY = 'alvorada_escala_anual_2026_v2';
        const WORKDAYS_5 = ['seg', 'ter', 'qua', 'qui', 'sex'];
        const DAY_META = {
            seg: { label: 'Segunda', short: 'Seg', folgaTxt: 'Segunda e Dom' },
            ter: { label: 'Terça',   short: 'Ter', folgaTxt: 'Terça e Dom' },
            qua: { label: 'Quarta',  short: 'Qua', folgaTxt: 'Quarta e Dom' },
            qui: { label: 'Quinta',  short: 'Qui', folgaTxt: 'Quinta e Dom' },
            sex: { label: 'Sexta',   short: 'Sex', folgaTxt: 'Sexta e Dom' },
            sab: { label: 'Sábado (Seg–Sex)', short: 'Sáb', folgaTxt: 'Sábado e Dom' },
            ferias: { label: 'Férias / Afast.', short: 'Fér', folgaTxt: 'Férias / Afastado' }
        };

        let ESCALA_YEAR = {}; // { '2026-01': [...], ..., '2026-12': [...] }
        let escActiveMonth = '2026-12';
        let ESCALA = []; // Ponteiro para o mês ativo da escala
        let escRoleFilter = 'ALL';
        let escMode = 'board';
        let editingEmpId = null;
        let modalEscDay = 'seg';
        let draggedEmpId = null;

        function buildEmpWithDay(baseEmp, dayKey) {
            const emp = JSON.parse(JSON.stringify(baseEmp));
            emp.folgaDia = dayKey;
            emp.folgaSemanal = DAY_META[dayKey] ? DAY_META[dayKey].folgaTxt : dayKey;
            emp.dias = { seg: 'TRABALHO', ter: 'TRABALHO', qua: 'TRABALHO', qui: 'TRABALHO', sex: 'TRABALHO', sab: 'TRABALHO', dom: 'FOLGA' };
            if (dayKey === 'ferias') {
                WORKDAYS_5.forEach(d => emp.dias[d] = 'FOLGA');
                emp.dias.sab = 'FOLGA';
            } else if (dayKey === 'sab') {
                emp.dias.sab = 'FOLGA';
            } else if (WORKDAYS_5.includes(dayKey)) {
                emp.dias[dayKey] = 'FOLGA';
            }
            return emp;
        }

        function generateFullYearNoRepeat(baseList) {
            // Passo +1 por mês no ciclo de 5 dias úteis (Seg->Ter->Qua->Qui->Sex->Seg...)
            // Garante day(m) !== day(m-1) em TODOS os 12 meses e mantém exatamente o mesmo equilíbrio diário da oficina
            const yearMap = {};
            MONTHS.forEach((m, mIdx) => {
                yearMap[m.k] = baseList.map(emp => {
                    if (emp.folgaDia === 'sab') return buildEmpWithDay(emp, 'sab');
                    const baseDayIdx = WORKDAYS_5.indexOf(emp.folgaDia);
                    if (baseDayIdx === -1) return buildEmpWithDay(emp, 'ferias');
                    // Dezembro (mIdx=11) preserva base original; cada mês avança +1 sem repetir vizinhos
                    const shift = (mIdx - 11 + 15) % 5;
                    const rotDay = WORKDAYS_5[(baseDayIdx + shift) % 5];
                    return buildEmpWithDay(emp, rotDay);
                });
            });
            return yearMap;
        }

        function propagateNoRepeatForward(empId, fromMonthIdx) {
            // Ao editar manualmente a folga de um colaborador em um mês, garante que os meses seguintes não repitam
            for (let i = fromMonthIdx + 1; i < MONTHS.length; i++) {
                const prevKey = MONTHS[i - 1].k;
                const curKey = MONTHS[i].k;
                const prevEmp = (ESCALA_YEAR[prevKey] || []).find(x => x.id === empId);
                const curEmp = (ESCALA_YEAR[curKey] || []).find(x => x.id === empId);
                if (!prevEmp || !curEmp) continue;
                if (prevEmp.folgaDia === 'ferias' || curEmp.folgaDia === 'ferias') continue;
                if (curEmp.folgaDia === prevEmp.folgaDia) {
                    const pIdx = WORKDAYS_5.indexOf(prevEmp.folgaDia);
                    const nextDay = WORKDAYS_5[(pIdx + 1) % 5];
                    applyEmployeeDayChange(curEmp, nextDay);
                }
            }
        }

        function loadEscala() {
            const raw = JSON.parse(document.getElementById('embeddedEscala').textContent);
            try {
                const saved = JSON.parse(localStorage.getItem(ESC_ANNUAL_LS_KEY) || 'null');
                if (saved && saved['2026-01'] && saved['2026-12']) {
                    ESCALA_YEAR = saved;
                    escActiveMonth = (activeMonth && ESCALA_YEAR[activeMonth]) ? activeMonth : '2026-11';
                    ESCALA = ESCALA_YEAR[escActiveMonth];
                    return;
                }
            } catch (e) {}
            ESCALA_YEAR = generateFullYearNoRepeat(raw);
            escActiveMonth = (activeMonth && ESCALA_YEAR[activeMonth]) ? activeMonth : '2026-11';
            ESCALA = ESCALA_YEAR[escActiveMonth];
            saveEscala();
        }

        function saveEscala() {
            try {
                localStorage.setItem(ESC_ANNUAL_LS_KEY, JSON.stringify(ESCALA_YEAR));
            } catch (e) {}
            scheduleVaultPersist('Escala');
            scheduleCloudPush('Escala');
        }

        window.selectEscalaMonth = function (mKey) {
            if (!ESCALA_YEAR[mKey]) return;
            escActiveMonth = mKey;
            ESCALA = ESCALA_YEAR[mKey];
            renderEscala();
        };

        window.recalcAnnualRotation = function () {
            const baseList = ESCALA_YEAR['2026-12'] || JSON.parse(document.getElementById('embeddedEscala').textContent);
            ESCALA_YEAR = generateFullYearNoRepeat(baseList);
            ESCALA = ESCALA_YEAR[escActiveMonth];
            saveEscala();
            renderEscala();
            toast('Rodízio 2026 recalculado', 'Todos os 12 meses foram redistribuídos sem repetição de folga.');
        };

        window.resetEscalaOriginal = function () {
            if (!confirm('Restaurar a escala anual original (Jan–Dez 2026) a partir da planilha ESCALA MECANICO.xlsx?')) return;
            localStorage.removeItem(ESC_ANNUAL_LS_KEY);
            loadEscala();
            renderEscala();
            toast('Escala restaurada', 'Escala anual 2026 recarregada com rodízio automático.');
        };

        window.setEscRoleFilter = function (rf) {
            escRoleFilter = rf;
            document.querySelectorAll('#escRoleChips button').forEach(b => b.classList.toggle('active', b.getAttribute('data-er') === rf));
            renderEscala();
        };

        window.setEscMode = function (md) {
            escMode = md;
            document.getElementById('escBtnBoard').classList.toggle('on', md === 'board');
            document.getElementById('escBtnMatrix').classList.toggle('on', md === 'matrix');
            const btnAnn = document.getElementById('escBtnAnnual');
            if (btnAnn) btnAnn.classList.toggle('on', md === 'annual');
            document.getElementById('escBoardWrap').style.display = md === 'board' ? 'grid' : 'none';
            document.getElementById('escMatrixWrap').style.display = md === 'matrix' ? 'block' : 'none';
            const annWrap = document.getElementById('escAnnualWrap');
            if (annWrap) annWrap.style.display = md === 'annual' ? 'block' : 'none';
            renderEscala();
        };

        function matchEscFilter(emp) {
            const qNorm = normHeaderStr(document.getElementById('escSearchInput')?.value || '');
            const locInfo = resolveLocalToUnit(emp.local || '');
            if (qNorm) {
                const hay = normHeaderStr([emp.nome, emp.cargo, emp.horario, emp.local, locInfo.unit || '', emp.folgaSemanal].join(' '));
                if (!hay.includes(qNorm)) return false;
            }
            const locFilter = document.getElementById('escLocalFilter')?.value || 'ALL';
            if (locFilter !== 'ALL') {
                const empLocNorm = normHeaderStr(emp.local || '');
                const filterNorm = normHeaderStr(locFilter);
                const empUnitNorm = normHeaderStr(locInfo.unit || '');
                if (locFilter === 'FERIAS') {
                    if (emp.folgaDia !== 'ferias' && !locInfo.isFerias && !empLocNorm.includes('FERIAS') && !empLocNorm.includes('AFAST')) return false;
                } else if (empUnitNorm !== filterNorm && empLocNorm !== filterNorm) {
                    return false;
                }
            }
            if (escRoleFilter === 'ALL') return true;
            const cUp = normHeaderStr(emp.cargo || '');
            if (escRoleFilter === 'CONSULTOR') return cUp.includes('CONS') || cUp.includes('CRM');
            if (escRoleFilter === 'PECAS') return cUp.includes('BALCON') || cUp.includes('ESTOQ') || cUp.includes('PECA') || cUp.includes('ECOMMERCE');
            if (escRoleFilter === 'OUTROS') return cUp.includes('MONTADOR') || cUp.includes('LAVADOR') || cUp.includes('GERENTE') || cUp.includes('SUPERVISOR');
            return cUp === normHeaderStr(escRoleFilter);
        }

        function applyEmployeeDayChange(emp, targetDay) {
            emp.folgaDia = targetDay;
            emp.folgaSemanal = DAY_META[targetDay] ? DAY_META[targetDay].folgaTxt : targetDay;
            WORKDAYS_5.forEach(d => {
                emp.dias[d] = (targetDay === 'ferias' || d === targetDay) ? 'FOLGA' : 'TRABALHO';
            });
            emp.dias.sab = targetDay === 'ferias' ? 'FOLGA' : 'TRABALHO';
            emp.dias.dom = 'FOLGA';
        }

        window.quickMoveEmployeeDay = function (empId, targetDay, ev) {
            if (ev) ev.stopPropagation();
            const emp = ESCALA.find(x => x.id === empId);
            if (!emp || emp.folgaDia === targetDay) return;
            applyEmployeeDayChange(emp, targetDay);
            const curIdx = MONTHS.findIndex(m => m.k === escActiveMonth);
            if (curIdx >= 0) propagateNoRepeatForward(empId, curIdx);
            saveEscala();
            renderEscala();
            toast('Escala atualizada', `${emp.nome.split(' ')[0]} → folga ${DAY_META[targetDay].label} em ${getMonthLabel(escActiveMonth)} (próximos meses ajustados).`);
        };

        window.toggleMatrixDay = function (empId, dayKey) {
            const emp = ESCALA.find(x => x.id === empId);
            if (!emp) return;
            emp.dias[dayKey] = emp.dias[dayKey] === 'FOLGA' ? 'TRABALHO' : 'FOLGA';
            const offWeekdays = WORKDAYS_5.filter(d => emp.dias[d] === 'FOLGA');
            if (offWeekdays.length === 5 && emp.dias.sab === 'FOLGA') {
                emp.folgaDia = 'ferias';
                emp.folgaSemanal = 'Férias / Afastado';
            } else if (offWeekdays.length >= 1) {
                emp.folgaDia = offWeekdays[0];
                emp.folgaSemanal = offWeekdays.map(d => DAY_META[d].label).join(', ') + (emp.dias.dom === 'FOLGA' ? ' e Dom' : '');
            } else {
                emp.folgaSemanal = emp.dias.dom === 'FOLGA' ? 'Somente Domingo' : 'Sem folga';
            }
            const curIdx = MONTHS.findIndex(m => m.k === escActiveMonth);
            if (curIdx >= 0) propagateNoRepeatForward(empId, curIdx);
            saveEscala();
            renderEscala();
        };

        window.changeMatrixShift = function (empId, newShift) {
            MONTHS.forEach(m => {
                const item = (ESCALA_YEAR[m.k] || []).find(x => x.id === empId);
                if (item) item.horario = newShift;
            });
            saveEscala();
            toast('Turno alterado no ano', `${(ESCALA.find(x=>x.id===empId)?.nome || '').split(' ')[0]} · ${newShift}`);
        };

        function renderEscala() {
            if (!ESCALA_YEAR[escActiveMonth]) escActiveMonth = '2026-11';
            ESCALA = ESCALA_YEAR[escActiveMonth] || [];

            // Render pílulas dos 12 meses
            const mpEl = document.getElementById('escMonthPills');
            if (mpEl) {
                mpEl.innerHTML = MONTHS.map(m => `<button type="button" class="esc-mpill ${m.k === escActiveMonth ? 'on' : ''}" onclick="selectEscalaMonth('${m.k}')">${m.s}</button>`).join('');
            }

            const total = ESCALA.length;
            const roleBtnAll = document.querySelector('#escRoleChips button[data-er="ALL"]');
            if (roleBtnAll) roleBtnAll.textContent = `Todos (${total})`;

            const locSel = document.getElementById('escLocalFilter');
            if (locSel) {
                const prevLoc = locSel.value || 'ALL';
                const unitSet = new Set();
                ESCALA.forEach(e => {
                    const u = resolveLocalToUnit(e.local || '').unit;
                    if (u) unitSet.add(u);
                });
                const hasFerias = ESCALA.some(e => e.folgaDia === 'ferias' || normHeaderStr(e.local).includes('FERIAS'));
                const optsKey = Array.from(unitSet).sort().join('|') + (hasFerias ? '|FERIAS' : '');
                if (locSel.dataset.optsKey !== optsKey) {
                    const opts = ['<option value="ALL">Todos os Locais</option>']
                        .concat(Array.from(unitSet).sort().map(u => `<option value="${esc(u)}">${esc(u)}</option>`));
                    if (hasFerias) opts.push('<option value="FERIAS">FÉRIAS / AFAST.</option>');
                    locSel.innerHTML = opts.join('');
                    locSel.dataset.optsKey = optsKey;
                    if (Array.from(locSel.options).some(o => o.value === prevLoc)) locSel.value = prevLoc;
                }
            }

            const filtered = ESCALA.filter(matchEscFilter);
            const activeCount = filtered.length;
            const avgOff = WORKDAYS_5.reduce((acc, d) => acc + filtered.filter(e => e.dias[d] === 'FOLGA').length, 0) / 5;
            const avgWork = Math.max(0, Math.round(activeCount - avgOff));

            document.getElementById('escKpiTotal').textContent = String(activeCount);
            document.getElementById('escKpiAtivos').textContent = String(avgWork);
            document.getElementById('escKpiFolgas').textContent = avgOff.toFixed(1).replace('.', ',');

            const infoEl = document.getElementById('escMonthInfo');
            if (infoEl) {
                const locLabel = (locSel && locSel.value !== 'ALL') ? ` · Filtro: ${locSel.options[locSel.selectedIndex]?.text || locSel.value} (${activeCount} de ${total})` : '';
                infoEl.textContent = `${getMonthLabel(escActiveMonth)} · Rodízio sem repetição consecutiva${locLabel}`;
            }
            const days = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'ferias'];

            days.forEach(d => {
                const colList = filtered.filter(e => e.folgaDia === d);
                if (d === 'ferias') {
                    document.getElementById('ecnt-ferias-sub').textContent = `${colList.length} colaborador(es)`;
                } else {
                    document.getElementById('ecnt-' + d).textContent = String(colList.length);
                    const workingCount = filtered.filter(e => e.dias[d] !== 'FOLGA').length;
                    document.getElementById('ework-' + d).textContent = `${workingCount} trab.`;
                }

                const container = document.getElementById('ecol-' + d);
                container.innerHTML = colList.map(emp => {
                    const shortCargo = emp.cargo.replace('AUX. DE MECANICO', 'Aux. Mecânico').replace('CONS. (A) TEC.', 'Consultor(a) Téc.').replace('CONS. TEC. PAVS', 'Consultor PAV').replace('MECANICO', 'Mecânico');
                    const hStart = (emp.horario || '').split(' ')[0] || '08:00-12:00';
                    const quickBtns = d !== 'ferias' ? `
                        <div class="esc-quick-days">
                            ${['seg','ter','qua','qui','sex','sab'].map(k => `<button type="button" class="esc-qbtn ${emp.folgaDia === k ? 'cur' : ''}" onclick="quickMoveEmployeeDay(${emp.id}, '${k}', event)">${DAY_META[k].short}</button>`).join('')}
                        </div>` : '';
                    return `
                        <div class="esc-card day-${d}" draggable="true"
                             ondragstart="onEscDragStart(event, ${emp.id})"
                             ondragend="onEscDragEnd(event)"
                             onclick="openEscalaModal(${emp.id})">
                            <div class="esc-card-top">
                                <span>#${String(emp.id).padStart(2, '0')} · ${esc(shortCargo)}</span>
                                <i class="fa-solid fa-grip-vertical" style="opacity:0.7;"></i>
                            </div>
                            <div class="esc-card-name">${esc(emp.nome)}</div>
                            ${emp.local ? `<div class="esc-local-badge" title="${esc(emp.local)}"><i class="fa-solid fa-location-dot" style="font-size:8.5px;opacity:0.8;"></i>${esc(emp.local)}</div>` : ''}
                            <div class="esc-card-meta tnum">
                                <span><i class="fa-regular fa-clock" style="margin-right:4px;"></i>${esc(hStart)}</span>
                                <span class="kb-mini-av" style="width:20px;height:20px;font-size:8.5px;">${initials(emp.nome)}</span>
                            </div>
                            ${quickBtns}
                        </div>`;
                }).join('');
            });

            // Modo 2: Grade Semanal do mês ativo
            const shifts = [
                '07:00-11:00 13:00-17:00',
                '07:00-13:00 15:00-17:00',
                '07:30-12:00 14:00-17:30',
                '08:00-11:00 13:00-18:00',
                '08:00-12:00 14:00-18:00',
                '08:00-13:00 15:00-18:00',
                '08:30-13:00 15:00-18:30'
            ];
            document.getElementById('escMatrixBody').innerHTML = filtered.map(emp => {
                const dayCells = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'].map(dk => {
                    const isOff = emp.dias[dk] === 'FOLGA';
                    return `<td style="text-align:center;">
                        <button type="button" class="day-pill-toggle ${isOff ? 'off' : 'work'}" onclick="toggleMatrixDay(${emp.id}, '${dk}')">
                            ${isOff ? 'FOLGA' : 'TRAB'}
                        </button>
                    </td>`;
                }).join('');

                const opts = shifts.includes(emp.horario) ? shifts : [emp.horario, ...shifts];
                return `<tr>
                    <td style="color:var(--text-3);font-weight:700;">${String(emp.id).padStart(2, '0')}</td>
                    <td><strong style="cursor:pointer;color:var(--text-1);" onclick="openEscalaModal(${emp.id})">${esc(emp.nome)}</strong></td>
                    <td style="color:var(--text-2);font-size:11.5px;">${esc(emp.cargo)}</td>
                    <td style="color:var(--text-2);font-size:11px;">${esc(emp.local || '—')}</td>
                    <td style="color:var(--lime);font-weight:700;font-size:11.5px;">${esc(emp.folgaSemanal)}</td>
                    ${dayCells}
                    <td>
                        <select class="esc-inline-select tnum" onchange="changeMatrixShift(${emp.id}, this.value)">
                            ${opts.map(s => `<option value="${esc(s)}" ${s === emp.horario ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                        </select>
                    </td>
                </tr>`;
            }).join('');

            // Modo 3: Mapa Anual Completo (12 Meses)
            const annBody = document.getElementById('escAnnualBody');
            if (annBody) {
                annBody.innerHTML = filtered.map(emp => {
                    const cells12 = MONTHS.map(m => {
                        const mEmp = (ESCALA_YEAR[m.k] || []).find(x => x.id === emp.id);
                        const dk = mEmp ? mEmp.folgaDia : 'seg';
                        const shortLbl = DAY_META[dk]?.short || dk;
                        return `<td style="text-align:center;">
                            <span class="yr-day-badge d-${dk}" onclick="selectEscalaMonth('${m.k}'); setEscMode('board');" title="${m.lbl}: Folga ${DAY_META[dk]?.label || dk}">${shortLbl}</span>
                        </td>`;
                    }).join('');
                    return `<tr>
                        <td style="color:var(--text-3);font-weight:700;">${String(emp.id).padStart(2, '0')}</td>
                        <td><strong style="color:var(--text-1);">${esc(emp.nome)}</strong></td>
                        <td style="color:var(--text-2);font-size:11px;">${esc(emp.cargo)}</td>
                        <td style="color:var(--text-3);font-size:10.5px;">${esc(emp.local || '—')}</td>
                        ${cells12}
                    </tr>`;
                }).join('');
            }
        }

        window.renderEscala = renderEscala;

        // Drag & Drop Kanban Escala
        window.onEscDragStart = function (e, empId) {
            draggedEmpId = empId;
            e.dataTransfer.setData('text/plain', String(empId));
            e.currentTarget.classList.add('dragging');
        };
        window.onEscDragEnd = function (e) {
            e.currentTarget.classList.remove('dragging');
            document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
        };
        window.onEscDragOver = function (e) {
            e.preventDefault();
            e.currentTarget.classList.add('drag-over');
        };
        window.onEscDragLeave = function (e) {
            e.currentTarget.classList.remove('drag-over');
        };
        window.onEscDrop = function (e, targetDay) {
            e.preventDefault();
            e.currentTarget.classList.remove('drag-over');
            const id = draggedEmpId || Number(e.dataTransfer.getData('text/plain'));
            if (!id) return;
            window.quickMoveEmployeeDay(id, targetDay);
        };

        // Modal Edição / Permuta de Funcionário
        window.openEscalaModal = function (empId) {
            const emp = ESCALA.find(x => x.id === empId);
            if (!emp) return;
            editingEmpId = empId;
            modalEscDay = emp.folgaDia || 'seg';

            document.getElementById('emCargoTag').textContent = `${emp.cargo} · ${getMonthLabel(escActiveMonth)}`;
            document.getElementById('emTitle').textContent = emp.nome;
            document.getElementById('emHorarioSub').textContent = emp.horario;
            document.getElementById('emNome').value = emp.nome;
            const locIn = document.getElementById('emLocal');
            if (locIn) locIn.value = emp.local || '';

            const cargoSel = document.getElementById('emCargo');
            if (!Array.from(cargoSel.options).some(o => o.value === emp.cargo)) {
                const opt = document.createElement('option');
                opt.value = emp.cargo;
                opt.textContent = emp.cargo;
                cargoSel.appendChild(opt);
            }
            cargoSel.value = emp.cargo;

            const horSel = document.getElementById('emHorario');
            if (!Array.from(horSel.options).some(o => o.value === emp.horario)) {
                const opt = document.createElement('option');
                opt.value = emp.horario;
                opt.textContent = emp.horario;
                horSel.appendChild(opt);
            }
            horSel.value = emp.horario;

            const swapSel = document.getElementById('emSwapSelect');
            swapSel.innerHTML = '<option value="">-- Não permutar --</option>' +
                ESCALA.filter(x => x.id !== empId).map(x => `<option value="${x.id}">${esc(x.nome)} (${DAY_META[x.folgaDia]?.short || x.folgaSemanal})</option>`).join('');

            setModalEscalaDay(modalEscDay);
            document.getElementById('escalaModal').classList.add('open');
        };

        window.setModalEscalaDay = function (d) {
            modalEscDay = d;
            document.querySelectorAll('#emDayBar button').forEach(b => b.classList.toggle('on', b.getAttribute('data-eday') === d));
            const bn = document.getElementById('emBanner');
            bn.className = 'modal-banner ' + (d === 'ter' ? 'lime' : (d === 'qua' || d === 'ferias' ? 'coral' : (d === 'qui' ? 'taupe' : '')));
            document.getElementById('emFolgaPill').textContent = 'Folga: ' + (DAY_META[d]?.label || d);
        };

        window.closeEscalaModal = function () {
            document.getElementById('escalaModal').classList.remove('open');
            editingEmpId = null;
        };

        window.saveEscalaModal = function () {
            const emp = ESCALA.find(x => x.id === editingEmpId);
            if (!emp) return;
            const newName = (document.getElementById('emNome').value || emp.nome).trim().toUpperCase();
            const newCargo = document.getElementById('emCargo').value;
            const newHor = document.getElementById('emHorario').value;
            const newLoc = (document.getElementById('emLocal')?.value || '').trim();

            // Atualiza nome, cargo, horário e local em todos os 12 meses
            MONTHS.forEach(m => {
                const it = (ESCALA_YEAR[m.k] || []).find(x => x.id === editingEmpId);
                if (it) { it.nome = newName; it.cargo = newCargo; it.horario = newHor; it.local = newLoc; }
            });

            const curIdx = MONTHS.findIndex(m => m.k === escActiveMonth);
            const swapId = Number(document.getElementById('emSwapSelect').value || 0);
            if (swapId) {
                const other = ESCALA.find(x => x.id === swapId);
                if (other) {
                    const prevDay = emp.folgaDia;
                    const otherDay = other.folgaDia;
                    applyEmployeeDayChange(emp, otherDay);
                    applyEmployeeDayChange(other, prevDay);
                    if (curIdx >= 0) {
                        propagateNoRepeatForward(emp.id, curIdx);
                        propagateNoRepeatForward(other.id, curIdx);
                    }
                    toast('Permuta realizada!', `${emp.nome.split(' ')[0]} ↔ ${other.nome.split(' ')[0]} trocaram as folgas.`);
                }
            } else {
                applyEmployeeDayChange(emp, modalEscDay);
                if (curIdx >= 0) propagateNoRepeatForward(emp.id, curIdx);
                toast('Colaborador atualizado', `${emp.nome} · Folga: ${DAY_META[modalEscDay]?.label}`);
            }

            saveEscala();
            closeEscalaModal();
            renderEscala();
        };

        window.deleteEscalaEmployee = function () {
            if (!editingEmpId) return;
            const emp = ESCALA.find(x => x.id === editingEmpId);
            if (!emp || !confirm(`Remover ${emp.nome} da escala anual de 2026?`)) return;
            MONTHS.forEach(m => {
                ESCALA_YEAR[m.k] = (ESCALA_YEAR[m.k] || []).filter(x => x.id !== editingEmpId);
            });
            ESCALA = ESCALA_YEAR[escActiveMonth];
            saveEscala();
            closeEscalaModal();
            renderEscala();
            toast('Removido da escala', `${emp.nome} foi retirado do quadro anual.`);
        };

        window.openNewEmployeeModal = function () {
            const nextId = ESCALA.reduce((m, x) => Math.max(m, x.id), 0) + 1;
            const baseNew = {
                id: nextId,
                nome: 'NOVO COLABORADOR',
                cargo: 'MECANICO',
                folgaSemanal: 'Segunda e Dom',
                folgaDia: 'seg',
                dias: { seg: 'FOLGA', ter: 'TRABALHO', qua: 'TRABALHO', qui: 'TRABALHO', sex: 'TRABALHO', sab: 'TRABALHO', dom: 'FOLGA' },
                horario: '08:00-12:00 14:00-18:00',
                status: 'ativo'
            };
            MONTHS.forEach((m, mIdx) => {
                const rotDay = WORKDAYS_5[mIdx % 5];
                ESCALA_YEAR[m.k].push(buildEmpWithDay(baseNew, rotDay));
            });
            ESCALA = ESCALA_YEAR[escActiveMonth];
            saveEscala();
            renderEscala();
            openEscalaModal(nextId);
        };

        window.exportEscalaAnualExcel = function () {
            if (typeof XLSX === 'undefined') return;
            const wb = XLSX.utils.book_new();
            const baseList = ESCALA_YEAR['2026-01'] || ESCALA;
            const aoaMapa = [
                ['Nº', 'COLABORADOR', 'CARGO', 'LOCAL TRABALHO', 'HORÁRIO', ...MONTHS.map(m => m.s.toUpperCase() + '/26')],
                ...baseList.map(emp => [
                    emp.id, emp.nome, emp.cargo, emp.local || '', emp.horario,
                    ...MONTHS.map(m => {
                        const me = (ESCALA_YEAR[m.k] || []).find(x => x.id === emp.id);
                        return me ? (DAY_META[me.folgaDia]?.label || me.folgaSemanal) : '';
                    })
                ])
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaMapa), 'Rodizio_Anual_2026');

            MONTHS.forEach(m => {
                const list = ESCALA_YEAR[m.k] || [];
                const aoa = [
                    ['Nº', 'Nome do empregado', 'Cargo', 'Folga semanal', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom', 'Horário Atual', 'LOCAL TRABALHO'],
                    ...list.map(e => [e.id, e.nome, e.cargo, e.folgaSemanal, e.dias.seg, e.dias.ter, e.dias.qua, e.dias.qui, e.dias.sex, e.dias.sab, e.dias.dom, e.horario, e.local || ''])
                ];
                XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), m.s + '_2026');
            });
            XLSX.writeFile(wb, 'ESCALA_ANUAL_2026_HONDA_ALVORADA.xlsx');
            toast('Escala Anual Exportada', 'Arquivo ESCALA_ANUAL_2026_HONDA_ALVORADA.xlsx com os 12 meses baixado.');
        };

        // ==================== 8. ORGANOGRAMA INTERATIVO + KPIs COCKPIT + COMPARATIVO ====================
        const ORG_LS_KEY = 'alvorada_org_v1';
        let ORG = {};
        let activeOrgUnit = null;
        let ckProjScope = 'total';
        let ckRankMode = 'fat';
        let compSelected = new Set(['MATRIZ', 'MAIOBÃO', 'COHAB', 'CIDADE OPERARIA']);

        function loadOrg() {
            const raw = JSON.parse(document.getElementById('embeddedOrg').textContent);
            try {
                const saved = JSON.parse(localStorage.getItem(ORG_LS_KEY) || 'null');
                if (saved && typeof saved === 'object' && Object.keys(saved).length > 0) {
                    ORG = saved;
                    Object.values(ORG).forEach(arr => {
                        if (Array.isArray(arr)) arr.forEach(m => { if (typeof m.whatsapp !== 'string') m.whatsapp = ''; });
                    });
                    return;
                }
            } catch (e) {}
            ORG = JSON.parse(JSON.stringify(raw));
        }

        function cleanWhatsAppDigits(raw) {
            let d = String(raw || '').replace(/\D/g, '');
            if (d.startsWith('55') && d.length >= 12) d = d.slice(2);
            return d;
        }

        function formatWhatsAppBR(raw) {
            const d = cleanWhatsAppDigits(raw);
            if (!d) return '';
            if (d.length === 11) return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
            if (d.length === 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
            return raw.trim();
        }

        window.updateOrgEmpWhatsApp = function (empIdx, val) {
            if (!activeOrgUnit || !ORG[activeOrgUnit] || !ORG[activeOrgUnit][empIdx]) return;
            const emp = ORG[activeOrgUnit][empIdx];
            const formatted = formatWhatsAppBR(val);
            emp.whatsapp = formatted;
            saveOrg();
            const inp = document.getElementById(`ouWaIn_${empIdx}`);
            if (inp && inp.value !== formatted) inp.value = formatted;
            const btn = document.getElementById(`ouWaBtn_${empIdx}`);
            if (btn) {
                const hasNum = cleanWhatsAppDigits(formatted).length >= 10;
                btn.classList.toggle('empty', !hasNum);
                btn.title = hasNum ? `Abrir conversa no WhatsApp com ${emp.nome}` : 'Informe o número de WhatsApp primeiro';
            }
            if (cleanWhatsAppDigits(formatted).length >= 10) {
                toast('WhatsApp salvo', `${emp.nome} · ${formatted}`);
            }
        };

        window.openEmpWhatsApp = function (empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!activeOrgUnit || !ORG[activeOrgUnit] || !ORG[activeOrgUnit][empIdx]) return;
            const emp = ORG[activeOrgUnit][empIdx];
            const digits = cleanWhatsAppDigits(emp.whatsapp);
            if (digits.length < 10) {
                const inp = document.getElementById(`ouWaIn_${empIdx}`);
                if (inp) {
                    inp.focus();
                    inp.classList.remove('wa-shake');
                    void inp.offsetWidth;
                    inp.classList.add('wa-shake');
                }
                toast('Número não informado', `Digite o WhatsApp de ${emp.nome} (com DDD) para iniciar o contato.`);
                return;
            }
            const firstName = emp.nome.split(' ')[0];
            const msg = encodeURIComponent(`Olá ${firstName}, tudo bem? Contato direto via gestão Honda Alvorada Motos (${activeOrgUnit}).`);
            window.open(`https://wa.me/55${digits}?text=${msg}`, '_blank', 'noopener,noreferrer');
        };

        function saveOrg() {
            try { localStorage.setItem(ORG_LS_KEY, JSON.stringify(ORG)); } catch (e) {}
            scheduleVaultPersist('Organograma');
            scheduleCloudPush('Organograma');
        }

        // =========================================================================
        // REGRA MESTRE: FONTE ÚNICA DE VERDADE (ORGANOGRAMA -> TODO O DASHBOARD)
        // Qualquer adição, exclusão, transferência, permuta ou edição no Organograma
        // replica exatamente (letra por letra, zero divergência) para Escala (12 meses),
        // Realocação de Mecânicos, Comparativo/Hall, Unidades e Relatório Executivo.
        // =========================================================================
        function normMasterEmpKey(s) {
            return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
        }
        function inferFolgaDayCode(folgaStr, statusStr) {
            const st = normMasterEmpKey(statusStr);
            if (st.includes('FERIAS') || st.includes('AFAST')) return 'ferias';
            const f = normMasterEmpKey(folgaStr);
            if (f.includes('FERIAS') || f.includes('AFAST')) return 'ferias';
            if (f.includes('SEG')) return 'seg';
            if (f.includes('TER')) return 'ter';
            if (f.includes('QUA')) return 'qua';
            if (f.includes('QUI')) return 'qui';
            if (f.includes('SEX')) return 'sex';
            if (f.includes('SAB')) return 'sab';
            return 'seg';
        }
        function buildEscalaDiasFromCode(dayCode) {
            const d = { seg: 'TRABALHO', ter: 'TRABALHO', qua: 'TRABALHO', qui: 'TRABALHO', sex: 'TRABALHO', sab: 'TRABALHO', dom: 'FOLGA' };
            if (dayCode === 'ferias') {
                d.seg = d.ter = d.qua = d.qui = d.sex = d.sab = 'FERIAS';
            } else if (d[dayCode]) {
                d[dayCode] = 'FOLGA';
            }
            return d;
        }
        function folgaLabelFromCode(dayCode) {
            const map = { seg: 'Segunda e Dom', ter: 'Terça e Dom', qua: 'Quarta e Dom', qui: 'Quinta e Dom', sex: 'Sexta e Dom', sab: 'Sábado e Dom', ferias: 'Férias' };
            return map[dayCode] || 'Segunda e Dom';
        }

        window.syncMasterOrganogramaToProject = function (opts) {
            const options = opts || {};
            if (!ORG || typeof ORG !== 'object') return;

            // 1. Garante consistência interna do ORG (unidade exata em cada registro, sem alterar nenhuma letra do nome)
            const masterList = [];
            Object.keys(ORG).forEach(unitName => {
                if (!Array.isArray(ORG[unitName])) ORG[unitName] = [];
                ORG[unitName].forEach(emp => {
                    if (!emp || !emp.nome) return;
                    emp.unidade = unitName;
                    masterList.push(emp);
                });
            });

            // 2. Sincroniza REALOCAÇÃO DE MECÂNICOS (ALLOC_MECS) 100% a partir do ORG
            if (typeof ALLOC_BASE !== 'undefined' && ALLOC_BASE) {
                const newMecs = [];
                let mIdx = 1;
                masterList.forEach(emp => {
                    const cargoStr = String(emp.cargo || '');
                    const isMec = /mec[aâ]nic/i.test(cargoStr);
                    if (!isMec) return;
                    const isFerias = /f[eé]rias|afast/i.test(String(emp.status || '')) || /f[eé]rias/i.test(String(emp.obs || ''));
                    const isAux = /aux/i.test(cargoStr);
                    const peso = isFerias ? 0.0 : (isAux ? 0.65 : 1.0);
                    newMecs.push({
                        id: 'org_m_' + (mIdx++),
                        nome: emp.nome, // Exatamente igual, sem mudar nenhuma letra
                        cargo: emp.cargo,
                        peso: peso,
                        origPav: emp.unidade,
                        pav: emp.unidade,
                        status: isFerias ? 'ferias' : 'ativo'
                    });
                });
                ALLOC_BASE.mechanics = JSON.parse(JSON.stringify(newMecs));
                ALLOC_MECS = JSON.parse(JSON.stringify(newMecs));
                try { localStorage.setItem(ALLOC_LS_KEY, JSON.stringify(ALLOC_MECS)); } catch (e) {}
            }

            // 3. Sincroniza ESCALA ANUAL (ESCALA_YEAR · 12 meses) 100% a partir do ORG
            if (typeof ESCALA_YEAR !== 'undefined' && ESCALA_YEAR && typeof ESCALA_YEAR === 'object') {
                const mKeys = Object.keys(ESCALA_YEAR);
                mKeys.forEach(mk => {
                    const prevArr = Array.isArray(ESCALA_YEAR[mk]) ? ESCALA_YEAR[mk] : [];
                    const byKey = {};
                    prevArr.forEach(e => {
                        const k = normMasterEmpKey(e.nome);
                        if (k && !byKey[k]) byKey[k] = e;
                    });
                    const nextArr = [];
                    let nextId = 1;
                    masterList.forEach(emp => {
                        const k = normMasterEmpKey(emp.nome);
                        const existing = byKey[k] || null;
                        const isFerias = /f[eé]rias|afast/i.test(String(emp.status || ''));
                        const dayCode = isFerias ? 'ferias' : (existing && existing.folgaDia && existing.folgaDia !== 'ferias' ? existing.folgaDia : inferFolgaDayCode(emp.folga, emp.status));
                        const horarioVal = (emp.horario && emp.horario !== '—') ? emp.horario : (existing && existing.horario ? existing.horario : '08:00-12:00 14:00-18:00');
                        nextArr.push({
                            id: nextId++,
                            nome: emp.nome,       // Exatamente igual, sem mudar nenhuma letra
                            cargo: emp.cargo,     // Exatamente igual ao Organograma
                            folgaSemanal: (emp.folga && emp.folga !== '—' && !existing) ? emp.folga : folgaLabelFromCode(dayCode),
                            folgaDia: dayCode,
                            dias: buildEscalaDiasFromCode(dayCode),
                            horario: horarioVal,
                            local: emp.unidade,   // Unidade oficial exata do Organograma
                            status: isFerias ? 'ferias' : 'ativo'
                        });
                    });
                    ESCALA_YEAR[mk] = nextArr;
                });
                if (typeof escActiveMonth !== 'undefined' && ESCALA_YEAR[escActiveMonth]) {
                    ESCALA = ESCALA_YEAR[escActiveMonth];
                }
                if (!options.skipEscalaSave) {
                    try { localStorage.setItem(ESC_ANNUAL_LS_KEY, JSON.stringify(ESCALA_YEAR)); } catch (e) {}
                }
            }
        };

        window.syncOrgChangesAcrossAllViews = function () {
            saveOrg();
            syncMasterOrganogramaToProject();
            if (activeOrgUnit) {
                populateOuTransferSelect();
                renderOrgUnitModalBody();
                const badge = document.getElementById('ouTeamBadge');
                if (badge) {
                    const op = getCompTeamCount(activeOrgUnit);
                    badge.textContent = `${(ORG[activeOrgUnit] || []).length} total · ${op.total} equipe oper.`;
                }
            }
            if (typeof renderUnits === 'function') renderUnits();
            if (typeof renderVisualOrgChart === 'function') renderVisualOrgChart();
            if (typeof renderCompAndHall === 'function') renderCompAndHall();
            if (typeof renderQuinzenalPanel === 'function') renderQuinzenalPanel();
            if (typeof renderAlocacao === 'function') renderAlocacao();
            if (typeof renderEscala === 'function') renderEscala();
            if (typeof renderOverview === 'function') renderOverview();
            if (typeof renderPipeline === 'function') renderPipeline();
            if (typeof renderKpisCockpit === 'function') renderKpisCockpit();
            const repModal = document.getElementById('execReportModal');
            if (repModal && repModal.classList.contains('open') && typeof renderExecReport === 'function') {
                renderExecReport();
            }
        };

        function populateOuTransferSelect() {
            const sel = document.getElementById('ouTransferSelect');
            if (!sel || !activeOrgUnit) return;
            const opts = ['<option value="">Trazer de outra unidade (sem digitar)...</option>'];
            Object.keys(ORG).forEach(uName => {
                if (uName === activeOrgUnit) return;
                const members = ORG[uName] || [];
                if (!members.length) return;
                const itemsHtml = members.map((m, i) =>
                    `<option value="${esc(uName)}::${i}">${esc(m.nome)} — ${esc(m.cargo || 'Colaborador')}</option>`
                ).join('');
                opts.push(`<optgroup label="${esc(uName)} (${members.length})">${itemsHtml}</optgroup>`);
            });
            sel.innerHTML = opts.join('');
        }

        window.pullEmployeeIntoCurrentUnit = function () {
            if (!activeOrgUnit) return;
            const sel = document.getElementById('ouTransferSelect');
            const val = sel ? sel.value : '';
            if (!val || !val.includes('::')) {
                toast('Selecione um colaborador', 'Escolha na lista acima quem deseja trazer de outra unidade.');
                return;
            }
            const [fromUnit, idxStr] = val.split('::');
            const idx = Number(idxStr);
            if (!ORG[fromUnit] || !ORG[fromUnit][idx]) return;

            const emp = ORG[fromUnit].splice(idx, 1)[0];
            emp.unidade = activeOrgUnit;
            if (!emp.setor || emp.setor === 'Gestão de Oficina' || emp.setor === 'Supervisão') {
                const cNorm = normHeaderStr(emp.cargo || '');
                emp.setor = cNorm.includes('MECANIC') ? 'Oficina / Técnica' : (cNorm.includes('PECA') || cNorm.includes('BALCON') ? 'Setor de Peças' : 'Recepção / Consultoria');
            }
            if (!ORG[activeOrgUnit]) ORG[activeOrgUnit] = [];
            ORG[activeOrgUnit].push(emp);

            // Sincroniza também com ALLOC_MECS e ESCALA_YEAR se o colaborador existir neles
            const empNameNorm = normHeaderStr(emp.nome || '');
            if (Array.isArray(ALLOC_MECS)) {
                const am = ALLOC_MECS.find(x => normHeaderStr(x.nome || '') === empNameNorm);
                if (am && ALLOC_BASE && ALLOC_BASE.units.some(u => u.pav === activeOrgUnit)) {
                    am.pav = activeOrgUnit;
                    saveAlocacao();
                }
            }
            if (ESCALA_YEAR && typeof ESCALA_YEAR === 'object') {
                Object.values(ESCALA_YEAR).forEach(arr => {
                    if (Array.isArray(arr)) {
                        arr.forEach(item => {
                            if (normHeaderStr(item.nome || '') === empNameNorm) item.local = activeOrgUnit;
                        });
                    }
                });
                try { localStorage.setItem(ESCALA_LS_KEY, JSON.stringify(ESCALA_YEAR)); } catch (e) {}
            }

            syncOrgChangesAcrossAllViews();
            toast('Colaborador transferido!', `${emp.nome} (${emp.cargo}) veio de ${fromUnit} para ${activeOrgUnit}.`);
        };

        window.quickDeleteOrgEmp = function (empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!activeOrgUnit || !ORG[activeOrgUnit] || !ORG[activeOrgUnit][empIdx]) return;
            const emp = ORG[activeOrgUnit][empIdx];
            if (!confirm(`Excluir ${emp.nome} (${emp.cargo}) da unidade ${activeOrgUnit}?`)) return;
            ORG[activeOrgUnit].splice(empIdx, 1);
            syncOrgChangesAcrossAllViews();
            toast('Colaborador excluído', `${emp.nome} foi removido de ${activeOrgUnit} e os gráficos foram atualizados.`);
        };

        window.openOrgUnitModal = function (loja) {
            activeOrgUnit = loja;
            const { rows } = getProcessed();
            const r = rows.find(x => x.loja === loja);
            const team = ORG[loja] || [];
            const op = getCompTeamCount(loja);
            document.getElementById('ouTitle').textContent = loja;
            document.getElementById('ouMetaLine').textContent = r
                ? `${getPorteLabel(r.porte)} · Meta: ${fmtBRL0(r.metaTotal)} (${fmtPct(r.atingTotal)}) · ${r.ag.os || 0} O.S. · TSI ${(r.ag.tsi || 0).toFixed(1)}`
                : 'Unidade Honda Alvorada Motos';
            document.getElementById('ouRealVal').textContent = r ? fmtBRL(r.realTotal) : '—';
            document.getElementById('ouTeamBadge').textContent = `${team.length} total · ${op.total} equipe oper.`;
            document.getElementById('ouEmpSearch').value = '';
            populateOuTransferSelect();
            renderOrgUnitModalBody();
            document.getElementById('orgUnitModal').classList.add('open');
        };

        window.closeOrgUnitModal = function () {
            document.getElementById('orgUnitModal').classList.remove('open');
            activeOrgUnit = null;
        };

        window.editCurrentOrgUnitKPIs = function () {
            const u = activeOrgUnit;
            if (!u) return;
            closeOrgUnitModal();
            openDealModal(u);
        };

        window.renderOrgUnitModalBody = function () {
            if (!activeOrgUnit) return;
            const q = (document.getElementById('ouEmpSearch').value || '').trim().toUpperCase();
            const indexed = (ORG[activeOrgUnit] || []).map((e, idx) => ({ ...e, _idx: idx }));
            const list = indexed.filter(e =>
                !q || e.nome.toUpperCase().includes(q) || e.cargo.toUpperCase().includes(q) || e.setor.toUpperCase().includes(q) || (e.whatsapp || '').includes(q)
            );

            if (!list.length) {
                document.getElementById('ouBodyList').innerHTML = `<div style="text-align:center;padding:28px;color:var(--text-3);font-size:13px;">Nenhum colaborador encontrado neste PAV. Use a barra acima para trazer de outra unidade ou cadastrar um novo.</div>`;
                return;
            }

            // Agrupar por setor
            const bySector = new Map();
            list.forEach(e => {
                const sec = e.setor || 'Geral';
                if (!bySector.has(sec)) bySector.set(sec, []);
                bySector.get(sec).push(e);
            });

            document.getElementById('ouBodyList').innerHTML = Array.from(bySector.entries()).map(([sec, members]) => `
                <div class="org-sector-box">
                    <div class="org-sector-head">
                        <span class="org-sector-title"><i class="fa-solid fa-layer-group"></i> ${esc(sec)}</span>
                        <span class="status-chip taupe tnum">${members.length}</span>
                    </div>
                    <div class="org-emp-grid">
                        ${members.map(m => {
                            const isFerias = (m.status || '').toLowerCase().includes('férias');
                            const isTemp = (m.status || '').toLowerCase().includes('temp') || (m.status || '').toLowerCase().includes('trans');
                            const stCls = isFerias ? 'coral' : (isTemp ? 'steel' : 'lime');
                            const waVal = m.whatsapp || '';
                            const hasWa = cleanWhatsAppDigits(waVal).length >= 10;
                            return `<div class="org-emp-card">
                                <div class="org-emp-top">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                        <div class="org-emp-av">${initials(m.nome)}</div>
                                        <div style="min-width:0;">
                                            <div class="org-emp-name">${esc(m.nome)}</div>
                                            <div class="org-emp-role">${esc(m.cargo)}</div>
                                            <div class="org-emp-sub tnum">Folga: ${esc(m.folga || '—')} · ${esc(m.horario || '—')}${m.obs ? ' · ' + esc(m.obs) : ''}</div>
                                        </div>
                                    </div>
                                    <div class="org-emp-actions">
                                        <span class="status-chip ${stCls}">${esc(m.status || 'Ativo')}</span>
                                        <button type="button" class="org-emp-edit-btn" onclick="openOrgEmpEditModal(${m._idx}, event)" title="Editar função ou transferir ${esc(m.nome)}">
                                            <i class="fa-solid fa-pen"></i>
                                        </button>
                                        <button type="button" class="org-emp-del-btn" onclick="quickDeleteOrgEmp(${m._idx}, event)" title="Excluir ${esc(m.nome)} deste PAV">
                                            <i class="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                                <div class="org-emp-wa-row">
                                    <div class="org-wa-input-wrap">
                                        <i class="fa-brands fa-whatsapp"></i>
                                        <input id="ouWaIn_${m._idx}" type="tel" class="org-wa-input" value="${esc(waVal)}"
                                               placeholder="(98) 9xxxx-xxxx"
                                               onchange="updateOrgEmpWhatsApp(${m._idx}, this.value)"
                                               onblur="updateOrgEmpWhatsApp(${m._idx}, this.value)"
                                               onkeydown="if(event.key==='Enter'){this.blur();}">
                                    </div>
                                    <button id="ouWaBtn_${m._idx}" type="button" class="org-wa-btn ${hasWa ? '' : 'empty'}"
                                            onclick="openEmpWhatsApp(${m._idx}, event)"
                                            title="${hasWa ? 'Abrir conversa no WhatsApp com ' + esc(m.nome) : 'Informe o número de WhatsApp primeiro'}">
                                        <i class="fa-brands fa-whatsapp"></i>
                                        <span>Chamar</span>
                                    </button>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            `).join('');
        };


        let editingOrgEmp = null; // { unit, idx, isNew }

        function populateOeeUnitSelect(selectedUnit) {
            const unitSel = document.getElementById('oeeUnidade');
            const allUnits = Array.from(new Set([
                ...Object.keys(ORG),
                ...((getActiveMonthObj().stores || []).map(s => s.loja))
            ]));
            unitSel.innerHTML = allUnits.map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('');
            unitSel.value = selectedUnit;
        }

        window.openNewOrgEmployeeModal = function () {
            if (!activeOrgUnit) return;
            editingOrgEmp = { unit: activeOrgUnit, idx: -1, isNew: true };
            populateOeeUnitSelect(activeOrgUnit);

            const stSel = document.getElementById('oeeStatus');
            stSel.value = 'Ativo';

            document.getElementById('oeeUnitSub').textContent = `${activeOrgUnit} · Novo Cadastro`;
            document.getElementById('oeeNameTitle').textContent = 'Novo Colaborador';
            document.getElementById('oeeRolePill').textContent = 'Mecânico';
            document.getElementById('oeeNome').value = '';
            document.getElementById('oeeCargo').value = 'Mecânico';
            document.getElementById('oeeSetor').value = 'Oficina / Técnica';
            document.getElementById('oeeFolga').value = 'A definir';
            document.getElementById('oeeHorario').value = '08:00-12:00 14:00-18:00';
            document.getElementById('oeeObs').value = '';

            onOrgEmpUnitChange();
            document.getElementById('orgEmpEditModal').classList.add('open');
            setTimeout(() => document.getElementById('oeeNome').focus(), 60);
        };

        window.openOrgEmpEditModal = function (empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!activeOrgUnit || !ORG[activeOrgUnit] || !ORG[activeOrgUnit][empIdx]) return;
            const emp = ORG[activeOrgUnit][empIdx];
            editingOrgEmp = { unit: activeOrgUnit, idx: empIdx, isNew: false };

            populateOeeUnitSelect(activeOrgUnit);

            const stSel = document.getElementById('oeeStatus');
            const curSt = emp.status || 'Ativo';
            if (!Array.from(stSel.options).some(o => o.value === curSt)) {
                const opt = document.createElement('option');
                opt.value = curSt;
                opt.textContent = curSt;
                stSel.appendChild(opt);
            }
            stSel.value = curSt;

            document.getElementById('oeeUnitSub').textContent = `${activeOrgUnit} · ${emp.setor || 'Geral'}`;
            document.getElementById('oeeNameTitle').textContent = emp.nome || 'Colaborador';
            document.getElementById('oeeRolePill').textContent = emp.cargo || 'Sem função';
            document.getElementById('oeeNome').value = emp.nome || '';
            document.getElementById('oeeCargo').value = emp.cargo || '';
            document.getElementById('oeeSetor').value = emp.setor || '';
            document.getElementById('oeeFolga').value = emp.folga || '';
            document.getElementById('oeeHorario').value = emp.horario || '';
            document.getElementById('oeeObs').value = emp.obs || '';

            onOrgEmpUnitChange();
            document.getElementById('orgEmpEditModal').classList.add('open');
        };

        window.onOrgEmpUnitChange = function () {
            const hintEl = document.getElementById('oeeTransferHint');
            const txtEl = document.getElementById('oeeTransferHintTxt');
            if (!hintEl || !editingOrgEmp) return;
            const targetUnit = document.getElementById('oeeUnidade').value;
            const changed = !editingOrgEmp.isNew && targetUnit && targetUnit !== editingOrgEmp.unit;
            hintEl.classList.toggle('show', changed);
            if (changed && txtEl) {
                txtEl.textContent = `Transferência de local: sairá de ${editingOrgEmp.unit} e será movido para ${targetUnit} ao salvar.`;
            }
        };

        window.closeOrgEmpEditModal = function () {
            document.getElementById('orgEmpEditModal').classList.remove('open');
            editingOrgEmp = null;
        };

        window.saveOrgEmpEdit = function () {
            if (!editingOrgEmp) return;
            const { unit: oldUnit, idx, isNew } = editingOrgEmp;

            const nome = (document.getElementById('oeeNome').value || '').trim();
            const newUnit = (document.getElementById('oeeUnidade').value || oldUnit).trim();
            const cargo = (document.getElementById('oeeCargo').value || '').trim() || 'Mecânico';
            const setor = (document.getElementById('oeeSetor').value || '').trim() || 'Oficina / Técnica';
            const status = (document.getElementById('oeeStatus').value || 'Ativo').trim();
            const folga = (document.getElementById('oeeFolga').value || '').trim() || 'A definir';
            const horario = (document.getElementById('oeeHorario').value || '').trim() || '08:00-12:00 14:00-18:00';
            const obs = (document.getElementById('oeeObs').value || '').trim();

            if (!nome) {
                toast('Nome obrigatório', 'Informe o nome do novo colaborador antes de salvar.');
                return;
            }

            if (isNew) {
                if (!ORG[newUnit]) ORG[newUnit] = [];
                ORG[newUnit].push({
                    unidade: newUnit,
                    setor,
                    nome,
                    cargo,
                    status,
                    obs,
                    folga,
                    horario,
                    whatsapp: ''
                });
                closeOrgEmpEditModal();
                syncOrgChangesAcrossAllViews();
                toast('Funcionário cadastrado!', `${nome} (${cargo}) adicionado em ${newUnit}.`);
                return;
            }

            if (!ORG[oldUnit] || !ORG[oldUnit][idx]) return;
            const emp = ORG[oldUnit][idx];
            emp.nome = nome;
            emp.cargo = cargo;
            emp.setor = setor;
            emp.status = status;
            emp.folga = folga;
            emp.horario = horario;
            emp.obs = obs;
            emp.unidade = newUnit;

            const movedUnit = newUnit !== oldUnit;
            if (movedUnit) {
                ORG[oldUnit].splice(idx, 1);
                if (!ORG[newUnit]) ORG[newUnit] = [];
                ORG[newUnit].push(emp);
            }

            closeOrgEmpEditModal();
            syncOrgChangesAcrossAllViews();

            if (movedUnit) {
                toast('Colaborador transferido', `${nome} movido de ${oldUnit} para ${newUnit} (${cargo}).`);
            } else {
                toast('Colaborador atualizado', `${nome} · ${cargo} (${setor}).`);
            }
        };


        /* ==================== ORGANOGRAMA VISUAL INTERATIVO (MODELO EQUIPES PAVS) ==================== */
        let vocScope = 'pavs'; // 'pavs' | 'all'
        let vocSwapMode = false;
        let vocSwapFirst = null; // { unit, idx, nome }

        const VOC_PAV_ORDER = [
            'ARAÇAGY', 'COHAB', 'ANJO DA GUARDA', 'CIDADE OPERARIA',
            'AFRICANOS', 'BOA SORTE', 'JARDIM AMÉRICA', 'MAIOBÃO'
        ];

        function vocDisplayUnitName(unitKey) {
            const u = String(unitKey || '').toUpperCase().trim();
            if (u === 'CIDADE OPERARIA') return 'CIDADE OPERÁRIA';
            return u;
        }

        function vocNormalizeRoleGroup(cargo) {
            const raw = String(cargo || '').trim();
            const c = raw.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (c.includes('AUXILIAR') && c.includes('MECANIC')) return { order: 3, key: 'AUX_MEC', singular: 'Auxiliar de Mecânico', plural: 'Auxiliares de Mecânico' };
            if (c.includes('MECANIC')) return { order: 2, key: 'MEC', singular: 'Mecânico', plural: 'Mecânicos' };
            if (c.includes('CONSULTOR')) {
                const isFem = c.includes('CONSULTORA');
                if (c.includes('VENDAS')) return { order: 1, key: 'CONS_V', singular: isFem ? 'Consultora de Vendas' : 'Consultor de Vendas', plural: 'Consultores de Vendas' };
                return { order: 1, key: 'CONS_T', singular: isFem ? 'Consultora Técnica' : 'Consultor Técnico', plural: 'Consultores Técnicos' };
            }
            if (c.includes('GERENTE') || c.includes('SUPERVISOR') || c.includes('CHEFE')) return { order: 0, key: 'GESTAO_' + raw, singular: raw, plural: raw };
            return { order: 4, key: 'OTHER_' + raw, singular: raw || 'Equipe', plural: raw || 'Equipe' };
        }

        window.openVisualOrgChartModal = function () {
            vocSwapMode = false;
            vocSwapFirst = null;
            updateVocSwapUI();
            renderVisualOrgChart();
            const modal = document.getElementById('visualOrgChartModal');
            if (modal) modal.classList.add('open');
        };

        window.closeVisualOrgChartModal = function () {
            vocSwapMode = false;
            vocSwapFirst = null;
            updateVocSwapUI();
            const modal = document.getElementById('visualOrgChartModal');
            if (modal) modal.classList.remove('open');
        };

        window.setVocScope = function (sc) {
            vocScope = (sc === 'all' || sc === 'matriz') ? sc : 'pavs';
            document.querySelectorAll('#vocScopePills button').forEach(b => {
                b.classList.toggle('on', b.dataset.vs === vocScope);
            });
            renderVisualOrgChart();
        };

        function vocGetStatusBadge(statusRaw) {
            const st = String(statusRaw || '').trim();
            if (!st) return { html: '', isFerias: false };
            const low = st.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (low === 'ativo' || low === 'ativa') return { html: '', isFerias: false };

            let cls = 'st-neutral';
            let ico = 'fa-circle-info';
            let isFerias = false;
            if (low.includes('ferias') || low.includes('afast')) {
                cls = 'st-ferias';
                ico = 'fa-umbrella-beach';
                isFerias = true;
            } else if (low.includes('temporar') || low.includes('cobertura') || low.includes('retorno') || low.includes('verificar') || low.includes('remanej') || low.includes('ajuste')) {
                cls = 'st-temp';
                ico = 'fa-clock-rotate-left';
            } else if (low.includes('transfer') || low.includes('moviment') || low.includes('express')) {
                cls = 'st-move';
                ico = 'fa-right-left';
            } else if (low.includes('destaque') || low.includes('definitiv')) {
                cls = 'st-ok';
                ico = 'fa-circle-check';
            }
            return {
                html: `<span class="voc-st-badge ${cls}"><i class="fa-solid ${ico}"></i>${esc(st)}</span>`,
                isFerias
            };
        }

        function vocMapMatrizSector(emp) {
            const s = String(emp.setor || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const c = String(emp.cargo || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (s.includes('GESTAO') || s.includes('SUPERVIS') || c.includes('GERENTE') || c.includes('SUPERVISOR')) return { order: 1, title: 'GESTÃO & SUPERVISÃO' };
            if (s.includes('CONSULT') || s.includes('RECEPC') || c.includes('CONSULTOR')) return { order: 2, title: 'CONSULTORES TÉCNICOS' };
            if (s.includes('EXPRESS')) return { order: 3, title: 'BOX EXPRESS' };
            if (s.includes('OFICINA') || s.includes('MECANIC') || c.includes('MECANIC') || c.includes('CHEFE')) return { order: 4, title: 'OFICINA / MECÂNICOS' };
            if (s.includes('BALCAO') || c.includes('BALCONISTA')) return { order: 5, title: 'BALCÃO DE PEÇAS' };
            if (s.includes('PECA') || c.includes('PECA') || c.includes('ESTOQUISTA')) return { order: 6, title: 'SETOR DE PEÇAS' };
            if (s.includes('GARANT') || s.includes('CRM') || s.includes('AGEND') || c.includes('GARANT') || c.includes('AGEND')) return { order: 7, title: 'GARANTIA & CRM' };
            return { order: 8, title: 'MONTAGEM & LAVADOR' };
        }

        function updateVocSwapUI() {
            const btn = document.getElementById('vocSwapModeBtn');
            const banner = document.getElementById('vocSwapBanner');
            const txt = document.getElementById('vocSwapBannerTxt');
            if (btn) {
                btn.style.background = vocSwapMode ? 'rgba(217, 119, 6, 0.22)' : '';
                btn.style.borderColor = vocSwapMode ? '#d97706' : '';
            }
            if (banner) {
                banner.classList.toggle('active', vocSwapMode);
            }
            if (txt) {
                if (vocSwapFirst) {
                    txt.innerHTML = `<i class="fa-solid fa-right-left" style="margin-right:6px;"></i>Permutando <u>${esc(vocSwapFirst.nome)}</u> (${esc(vocDisplayUnitName(vocSwapFirst.unit))}) — clique agora no <strong>2º colaborador</strong> em qualquer unidade para concluir a troca.`;
                } else {
                    txt.innerHTML = `<i class="fa-solid fa-right-left" style="margin-right:6px;"></i>Modo Permuta ativo: clique no <strong>1º colaborador</strong> no organograma para trocar de unidade.`;
                }
            }
        }

        window.toggleVocSwapMode = function () {
            vocSwapMode = !vocSwapMode;
            vocSwapFirst = null;
            updateVocSwapUI();
            renderVisualOrgChart();
        };

        window.cancelVocSwap = function () {
            vocSwapMode = false;
            vocSwapFirst = null;
            updateVocSwapUI();
            renderVisualOrgChart();
        };

        window.vocStartOrFinishSwap = function (unitKey, empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!ORG[unitKey] || !ORG[unitKey][empIdx]) return;
            const emp = ORG[unitKey][empIdx];

            if (!vocSwapMode) {
                vocSwapMode = true;
                vocSwapFirst = { unit: unitKey, idx: empIdx, nome: emp.nome };
                updateVocSwapUI();
                renderVisualOrgChart();
                return;
            }

            if (!vocSwapFirst) {
                vocSwapFirst = { unit: unitKey, idx: empIdx, nome: emp.nome };
                updateVocSwapUI();
                renderVisualOrgChart();
                return;
            }

            if (vocSwapFirst.unit === unitKey && vocSwapFirst.idx === empIdx) {
                vocSwapFirst = null;
                updateVocSwapUI();
                renderVisualOrgChart();
                return;
            }

            // Executa permuta direta entre os dois colaboradores
            const u1 = vocSwapFirst.unit, i1 = vocSwapFirst.idx;
            const u2 = unitKey, i2 = empIdx;
            if (!ORG[u1] || !ORG[u1][i1] || !ORG[u2] || !ORG[u2][i2]) {
                cancelVocSwap();
                return;
            }
            const emp1 = ORG[u1][i1];
            const emp2 = ORG[u2][i2];

            if (u1 === u2) {
                // Mesma unidade: troca cargos/setores entre si
                const tmpCargo = emp1.cargo;
                const tmpSetor = emp1.setor;
                emp1.cargo = emp2.cargo;
                emp1.setor = emp2.setor;
                emp2.cargo = tmpCargo;
                emp2.setor = tmpSetor;
                toast('Permuta de função concluída!', `${emp1.nome} ↔ ${emp2.nome} em ${vocDisplayUnitName(u1)}.`);
            } else {
                // Unidades diferentes: permuta de PAV mantendo nomes e dados pessoais
                emp1.unidade = u2;
                emp2.unidade = u1;
                ORG[u1][i1] = emp2;
                ORG[u2][i2] = emp1;
                toast('Permuta realizada!', `${emp1.nome} (${vocDisplayUnitName(u1)} → ${vocDisplayUnitName(u2)}) ↔ ${emp2.nome} (${vocDisplayUnitName(u2)} → ${vocDisplayUnitName(u1)}).`);
            }

            vocSwapMode = false;
            vocSwapFirst = null;
            updateVocSwapUI();
            syncOrgChangesAcrossAllViews();
        };

        window.vocEditEmployee = function (unitKey, empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!ORG[unitKey] || !ORG[unitKey][empIdx]) return;
            activeOrgUnit = unitKey;
            openOrgEmpEditModal(empIdx, ev);
        };

        window.vocDeleteEmployee = function (unitKey, empIdx, ev) {
            if (ev) ev.stopPropagation();
            if (!ORG[unitKey] || !ORG[unitKey][empIdx]) return;
            const emp = ORG[unitKey][empIdx];
            if (!confirm(`Remover "${emp.nome}" (${emp.cargo || 'Sem função'}) de ${vocDisplayUnitName(unitKey)}?`)) return;
            ORG[unitKey].splice(empIdx, 1);
            if (vocSwapFirst && vocSwapFirst.unit === unitKey && vocSwapFirst.idx === empIdx) {
                vocSwapFirst = null;
                vocSwapMode = false;
                updateVocSwapUI();
            }
            syncOrgChangesAcrossAllViews();
            toast('Colaborador excluído', `${emp.nome} removido de ${vocDisplayUnitName(unitKey)}.`);
        };

        window.openVocAddEmployee = function (unitKey, ev) {
            if (ev) ev.stopPropagation();
            const targetUnit = unitKey || (vocScope === 'pavs' ? 'ARAÇAGY' : 'MATRIZ');
            activeOrgUnit = targetUnit;
            openNewOrgEmployeeModal();
        };

        function vocBuildCardHtml(unitKey, customMembers, customKicker, customTitle) {
            const members = customMembers || (ORG[unitKey] || []).map((m, idx) => ({ ...m, _idx: idx }));
            const groupsMap = {};
            members.forEach(m => {
                const info = vocNormalizeRoleGroup(m.cargo);
                if (!groupsMap[info.key]) {
                    groupsMap[info.key] = { ...info, items: [] };
                }
                groupsMap[info.key].items.push(m);
            });
            const groups = Object.values(groupsMap).sort((a, b) => a.order - b.order);
            const isMatriz = String(unitKey).toUpperCase() === 'MATRIZ';
            const kicker = customKicker || (isMatriz ? 'UNIDADE' : 'PAVS');
            const title = customTitle || vocDisplayUnitName(unitKey);
            const uEsc = esc(unitKey).replace(/'/g, "\\'");

            const bodyHtml = groups.length ? groups.map(g => {
                const pillLabel = g.items.length > 1 ? g.plural : g.singular;
                return `<div class="voc-role-group">
                    <div class="voc-role-pill">${esc(pillLabel)}</div>
                    <div class="voc-emp-list">
                        ${g.items.map(m => {
                            const isSel = vocSwapFirst && vocSwapFirst.unit === unitKey && vocSwapFirst.idx === m._idx;
                            const rowCls = `voc-emp-item${vocSwapMode ? ' swap-mode-target' : ''}${isSel ? ' swap-selected' : ''}`;
                            const clickAttr = vocSwapMode ? `onclick="vocStartOrFinishSwap('${uEsc}', ${m._idx}, event)"` : '';
                            const stInfo = vocGetStatusBadge(m.status);
                            return `<div class="${rowCls}" ${clickAttr}>
                                <div class="voc-emp-left">
                                    <span class="voc-dot"></span>
                                    <div class="voc-emp-text-col">
                                        <span class="voc-emp-name${stInfo.isFerias ? ' is-ferias' : ''}">${esc(m.nome)}</span>
                                        ${stInfo.html}
                                    </div>
                                </div>
                                <div class="voc-emp-acts voc-no-export">
                                    <button type="button" class="voc-act-ico edit" onclick="vocEditEmployee('${uEsc}', ${m._idx}, event)" title="Editar ${esc(m.nome)}"><i class="fa-solid fa-pen"></i></button>
                                    <button type="button" class="voc-act-ico swap ${isSel ? 'on' : ''}" onclick="vocStartOrFinishSwap('${uEsc}', ${m._idx}, event)" title="Permutar ${esc(m.nome)} com outro colaborador"><i class="fa-solid fa-right-left"></i></button>
                                    <button type="button" class="voc-act-ico del" onclick="vocDeleteEmployee('${uEsc}', ${m._idx}, event)" title="Excluir ${esc(m.nome)}"><i class="fa-solid fa-trash"></i></button>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>`;
            }).join('') : `<div class="voc-empty-unit">Sem colaboradores cadastrados</div>`;

            return `<div class="voc-card-slot">
                <div class="voc-card-stem"></div>
                <div class="voc-card">
                    <div class="voc-card-head">
                        <span class="voc-card-kicker">${esc(kicker)}</span>
                        <span class="voc-card-title">${esc(title)}</span>
                        <button type="button" class="voc-add-unit-btn voc-no-export" onclick="openVocAddEmployee('${uEsc}', event)" title="Adicionar colaborador em ${esc(title)}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                    <div class="voc-card-body">${bodyHtml}</div>
                </div>
            </div>`;
        }

        window.renderVisualOrgChart = function () {
            const canvas = document.getElementById('orgChartCanvas');
            if (!canvas) return;

            let cardSlots = [];
            let bannerSub = 'PAVS';

            if (vocScope === 'matriz') {
                bannerSub = 'MATRIZ';
                const matrizMembers = (ORG['MATRIZ'] || []).map((m, idx) => ({ ...m, _idx: idx }));
                const secMap = {};
                matrizMembers.forEach(m => {
                    const info = vocMapMatrizSector(m);
                    if (!secMap[info.title]) secMap[info.title] = { order: info.order, title: info.title, items: [] };
                    secMap[info.title].items.push(m);
                });
                const secList = Object.values(secMap).sort((a, b) => a.order - b.order);
                cardSlots = secList.map(sec => vocBuildCardHtml('MATRIZ', sec.items, 'MATRIZ', sec.title));
            } else {
                const existingKeys = Object.keys(ORG || {});
                let orderedUnits = VOC_PAV_ORDER.filter(u => existingKeys.includes(u));
                const extraPavs = existingKeys.filter(u => u !== 'MATRIZ' && !orderedUnits.includes(u));
                orderedUnits = orderedUnits.concat(extraPavs);
                if (vocScope === 'all' && existingKeys.includes('MATRIZ')) {
                    orderedUnits = ['MATRIZ', ...orderedUnits];
                }
                bannerSub = vocScope === 'all' ? 'MATRIZ + PAVS' : 'PAVS';
                cardSlots = orderedUnits.map(u => vocBuildCardHtml(u));
            }

            // Divide em linhas de até 4 cards (exatamente como no modelo de referência)
            const rows = [];
            for (let i = 0; i < cardSlots.length; i += 4) {
                rows.push(cardSlots.slice(i, i + 4));
            }

            const rowsHtml = rows.map(rowCards => {
                const n = rowCards.length;
                const busMarginPct = n > 1 ? (50 / n) : 50;
                const busStyle = n > 1 ? `left:${busMarginPct}%;right:${busMarginPct}%;` : `left:50%;width:0;`;
                const gridCls = n < 4 ? `voc-row-grid cols-${n}` : 'voc-row-grid';
                return `<div class="voc-row-block">
                    ${n > 1 ? `<div class="voc-row-bus" style="${busStyle}"></div>` : ''}
                    <div class="${gridCls}">
                        ${rowCards.join('')}
                    </div>
                </div>`;
            }).join('');

            canvas.innerHTML = `
                <div class="voc-top-banner-wrap">
                    <div class="voc-top-banner">
                        <div class="voc-banner-top">ORGANOGRAMA DAS EQUIPES</div>
                        <div class="voc-banner-bot">${bannerSub}</div>
                    </div>
                    <div class="voc-trunk-stem"></div>
                </div>
                <div class="voc-tree-rows">
                    ${rowsHtml}
                </div>`;
        };

        window.deleteOrgEmpFromEditModal = function () {
            if (!editingOrgEmp || editingOrgEmp.isNew) {
                closeOrgEmpEditModal();
                return;
            }
            const { unit, idx } = editingOrgEmp;
            const emp = ORG[unit] && ORG[unit][idx];
            if (!emp) return;
            if (!confirm(`Remover ${emp.nome} do organograma de ${unit}?`)) return;
            ORG[unit].splice(idx, 1);
            closeOrgEmpEditModal();
            syncOrgChangesAcrossAllViews();
            toast('Colaborador removido', `${emp.nome} foi removido de ${unit}.`);
        };

        window.addOrgEmployeeToCurrentUnit = function () {
            openNewOrgEmployeeModal();
        };

        // ---- KPIs & GRÁFICOS COCKPIT ----
        window.setCkProjScope = function (sc) {
            ckProjScope = sc;
            document.querySelectorAll('#ckProjPills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-cp') === sc));
            renderKpisCockpit();
            triggerFluidMotion(document.getElementById('view-kpis'));
        };
        window.setCkRankMode = function (md) {
            ckRankMode = md;
            document.querySelectorAll('#ckRankPills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-cr') === md));
            renderKpisCockpit();
            triggerFluidMotion(document.getElementById('view-kpis'));
        };

        function renderKpisCockpit() {
            const { rows, sum, dd, dr, dt } = getProcessed();
            const pacePct = Math.min(98, Math.max(4, (dd * 100) / dt));
            document.getElementById('ckHeroProj').textContent = fmtBRL0(sum.rt);
            document.getElementById('ckHeroExig').textContent = dr > 0 ? (fmtBRL0(sum.metaDia) + '/d') : (fmtBRL0(sum.metaMediaDia) + '/d (ref.)');

            // 1. Desempenho Real vs. Meta (Modelo unificado com marcador de ritmo)
            const scopeLbl = ckProjScope === 'pecas' ? 'PEÇAS' : (ckProjScope === 'mo' ? 'SERVIÇOS (MO)' : 'PEÇAS + SERVIÇOS');
            document.getElementById('ckProjTag').textContent = '· ' + scopeLbl;
            const realList = rows.map(r => {
                const real = ckProjScope === 'pecas' ? r.realPecas : (ckProjScope === 'mo' ? r.realMo : r.realTotal);
                const meta = ckProjScope === 'pecas' ? r.metaPecas : (ckProjScope === 'mo' ? r.metaMo : r.metaTotal);
                const pPct = pct(real, meta);
                return { loja: r.loja, real, meta, gap: meta - real, pPct };
            }).sort((a, b) => b.pPct - a.pPct);

            document.getElementById('ckProjRows').innerHTML = realList.map((x, i) => {
                const tone = x.pPct >= 50 ? 'good' : (x.pPct >= 30 ? 'steel' : 'low');
                const stLbl = x.pPct >= 100 ? 'Meta batida' : (x.pPct >= 50 ? 'Acima de 50%' : (x.pPct >= 30 ? '30% até 49%' : 'Abaixo de 30%'));
                return renderPillBarItem({
                    rankText: `${i + 1}º`,
                    title: x.loja,
                    statusText: stLbl,
                    tone,
                    valMain: fmtBRL0(x.real),
                    valRef: `de ${fmtBRL0(x.meta)}`,
                    pctWidth: x.pPct,
                    tickPct: pacePct,
                    footLeft: x.gap > 0 ? `Falta ${fmtBRL0(x.gap)} · ${fmtPct(x.pPct)}` : `Superou +${fmtBRL0(Math.abs(x.gap))} · ${fmtPct(x.pPct)}`,
                    footRight: 'Equipe →',
                    onclick: `openOrgUnitModal('${esc(x.loja)}')`,
                    delayIdx: i
                });
            }).join('');

            // 2. Ranking por PAV (Modelo unificado)
            document.getElementById('ckRankTag').textContent = ckRankMode === 'fat' ? '· VALOR VENDIDO' : (ckRankMode === 'pct' ? '· % ATINGIMENTO' : '· AGENDAMENTOS');
            const rkList = [...rows].sort((a, b) => {
                if (ckRankMode === 'pct') return b.atingTotal - a.atingTotal;
                if (ckRankMode === 'ag') return (b.ag.agend || 0) - (a.ag.agend || 0);
                return b.realTotal - a.realTotal;
            });
            const maxFat = Math.max(1, ...rkList.map(x => x.realTotal));
            const maxAg  = Math.max(1, ...rkList.map(x => Math.max(x.ag.agend || 0, x.ag.metaAg || 0)));

            document.getElementById('ckRankRows').innerHTML = rkList.map((r, i) => {
                const tone = r.atingTotal >= 50 ? 'good' : (r.atingTotal >= 30 ? 'steel' : 'low');
                if (ckRankMode === 'ag') {
                    const agQtd = r.ag.agend || 0;
                    const agMeta = r.ag.metaAg || 1;
                    const cpPct = pct(r.ag.compar || 0, agQtd);
                    const agTone = cpPct >= 70 ? 'good' : (cpPct >= 55 ? 'steel' : 'low');
                    return renderPillBarItem({
                        rankText: `${i + 1}º`,
                        title: r.loja,
                        statusText: `${fmtPct(cpPct)} pres.`,
                        tone: agTone,
                        valMain: `${agQtd} agend.`,
                        valRef: `meta ${agMeta}`,
                        pctWidth: pct(agQtd, maxAg),
                        tickPct: pct(agMeta, maxAg),
                        footLeft: `${r.ag.compar || 0} compareceram · ${fmtBRL0(r.ag.valorAg || 0)}`,
                        footRight: 'Equipe →',
                        onclick: `openOrgUnitModal('${esc(r.loja)}')`,
                        delayIdx: i
                    });
                }
                const isPct = ckRankMode === 'pct';
                return renderPillBarItem({
                    rankText: `${i + 1}º`,
                    title: r.loja,
                    statusText: fmtPct(r.atingTotal),
                    tone,
                    valMain: isPct ? fmtPct(r.atingTotal) : fmtBRL0(r.realTotal),
                    valRef: isPct ? fmtBRL0(r.realTotal) : `meta ${fmtBRL0(r.metaTotal)}`,
                    pctWidth: isPct ? r.atingTotal : pct(r.realTotal, maxFat),
                    tickPct: isPct ? pacePct : null,
                    footLeft: `Peças ${fmtBRL0(r.realPecas)} · MO ${fmtBRL0(r.realMo)}`,
                    footRight: 'Equipe →',
                    onclick: `openOrgUnitModal('${esc(r.loja)}')`,
                    delayIdx: i
                });
            }).join('');

            // 3. Ranking por Valor Vendido Mensal (cor verde uniforme + saldo da Meta Quinzenal da aba Quinzenal)
            const qzMonthKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const qzMData = (DB.osQuinzena && DB.osQuinzena[qzMonthKey]) || (DB.osQuinzena && DB.osQuinzena['2026-11']) || null;
            const qzActiveKey = (qzPeriod === 'q1' || qzPeriod === 'q2') ? qzPeriod : 'q1';
            const qzPObj = qzMData ? (qzMData[qzActiveKey] || qzMData.q1 || qzMData.q2 || qzMData.full) : null;
            const qzLabelShort = qzActiveKey === 'q2' ? '2ª Quinzena' : '1ª Quinzena';
            const qzMetricLbl = qzMetric === 'merc' ? 'Mercadoria' : (qzMetric === 'serv' ? 'Serviço' : 'Valor Total');

            const vendMensalList = [...rows].sort((a, b) => b.realTotal - a.realTotal);
            const maxMensalVal = Math.max(1, ...vendMensalList.map(r => Math.max(r.realTotal, r.metaTotal) * 1.05));

            document.getElementById('ckRitmoRows').innerHTML = vendMensalList.map((r, i) => {
                const pd = (qzPObj && qzPObj.pavs && qzPObj.pavs[r.loja]) || { os: 0, merc: 0, serv: 0, total: 0 };
                const realQz = cRound(qzMetric === 'merc' ? pd.merc : (qzMetric === 'serv' ? pd.serv : pd.total));
                const metaMesQz = cRound(typeof getPavOsMeta === 'function' ? getPavOsMeta(r.loja, qzMetric) : r.metaTotal);
                const metaQzAlvo = cRound(metaMesQz * 0.5);
                const faltaQz = cRound(metaQzAlvo - realQz);

                const footTxt = metaQzAlvo > 0
                    ? (faltaQz > 0
                        ? `Falta ${fmtBRL(faltaQz)} para a meta da ${qzLabelShort} (${qzMetricLbl}: ${fmtBRL(metaQzAlvo)})`
                        : `Meta da ${qzLabelShort} atingida! (+${fmtBRL(Math.abs(faltaQz))} acima de ${fmtBRL(metaQzAlvo)})`)
                    : `Meta da ${qzLabelShort} não informada na aba Quinzenal`;

                return renderPillBarItem({
                    rankText: `${i + 1}º`,
                    title: r.loja,
                    statusText: fmtPct(r.atingTotal),
                    tone: 'good',
                    valMain: fmtBRL(r.realTotal),
                    valRef: `meta ${fmtBRL0(r.metaTotal)}`,
                    pctWidth: pct(r.realTotal, maxMensalVal),
                    tickPct: r.metaTotal > 0 ? pct(r.metaTotal, maxMensalVal) : null,
                    footLeft: footTxt,
                    footRight: 'Quinzenal →',
                    onclick: `document.getElementById('ckCardQuinzena')?.scrollIntoView({behavior:'smooth', block:'start'})`,
                    delayIdx: i
                });
            }).join('');

            // 4. Comparecimento & Agenda (Marcador vertical = Meta 70%)
            const agSort = [...rows].sort((a, b) => pct(b.ag.compar || 0, b.ag.agend || 0) - pct(a.ag.compar || 0, a.ag.agend || 0));
            document.getElementById('ckAgRows').innerHTML = agSort.map((r, i) => {
                const cp = pct(r.ag.compar || 0, r.ag.agend || 0);
                const faltas = Math.max(0, (r.ag.agend || 0) - (r.ag.compar || 0));
                const tone = cp >= 70 ? 'good' : (cp >= 55 ? 'steel' : 'low');
                return renderPillBarItem({
                    rankText: `${i + 1}º`,
                    title: r.loja,
                    statusText: cp >= 70 ? 'Ótima pres.' : (cp >= 55 ? 'Regular' : 'Atenção'),
                    tone,
                    valMain: `${r.ag.compar || 0} / ${r.ag.agend || 0}`,
                    valRef: fmtPct(cp),
                    pctWidth: cp,
                    tickPct: 70,
                    footLeft: `${faltas} falta(s) · Receita agendada ${fmtBRL0(r.ag.valorAg || 0)}`,
                    footRight: 'Equipe →',
                    onclick: `openOrgUnitModal('${esc(r.loja)}')`,
                    delayIdx: i
                });
            }).join('');
        }

        // ---- COMPARATIVO DE PAVs & HALL DOS CAMPEÕES ----
        window.toggleCompPav = function (loja) {
            if (compSelected.has(loja)) compSelected.delete(loja);
            else compSelected.add(loja);
            renderCompAndHall();
        };
        window.selectAllCompPavs = function () {
            getProcessed().rows.forEach(r => compSelected.add(r.loja));
            renderCompAndHall();
        };
        window.clearCompPavs = function () {
            compSelected.clear();
            renderCompAndHall();
        };


        // ==================== COMPARATIVO DE MESES (PAVs & FUNCIONÁRIOS · BARRAS WARM GLASS) ====================
        const MC_ALL_12 = [
            '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06',
            '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'
        ];
        const MC_MONTH_LBL = {
            '2026-01': 'Janeiro / 2026', '2026-02': 'Fevereiro / 2026', '2026-03': 'Março / 2026',
            '2026-04': 'Abril / 2026',   '2026-05': 'Maio / 2026',      '2026-06': 'Junho / 2026',
            '2026-07': 'Julho / 2026',   '2026-08': 'Agosto / 2026',    '2026-09': 'Setembro / 2026',
            '2026-10': 'Outubro / 2026', '2026-11': 'Novembro / 2026',  '2026-12': 'Dezembro / 2026'
        };
        const MC_MONTH_SHORT = {
            '2026-01': 'Jan', '2026-02': 'Fev', '2026-03': 'Mar', '2026-04': 'Abr',
            '2026-05': 'Mai', '2026-06': 'Jun', '2026-07': 'Jul', '2026-08': 'Ago',
            '2026-09': 'Set', '2026-10': 'Out', '2026-11': 'Nov', '2026-12': 'Dez'
        };
        const MC_PAV_ICONS = {
            'MATRIZ': 'fa-building', 'MAIOBÃO': 'fa-store', 'COHAB': 'fa-shop',
            'CIDADE OPERARIA': 'fa-warehouse', 'ANJO DA GUARDA': 'fa-shield-halved',
            'JARDIM AMÉRICA': 'fa-location-dot', 'BOA SORTE': 'fa-bolt',
            'ARAÇAGY': 'fa-compass', 'AFRICANOS': 'fa-gauge-high'
        };
        const MC_ROLE_LABELS = {
            tecnico: 'Técnico',
            consultor: 'Consultor',
            vendedor: 'Vendedor',
            ALL: 'Todas as Funções'
        };

        let mcDim = 'pavs';
        let mcMode = 'months';
        let mcScope = 'total';
        let mcPav = 'ALL';
        let mcRole = 'tecnico';
        let mcSelectedEmp = '';
        let mcSelectedMonths = [...MC_ALL_12];

        function setMcDim(dim) {
            mcDim = dim;
            if (dim === 'emps' && !mcSelectedEmp && mcMode === 'months') {
                mcMode = 'ranking';
            }
            document.querySelectorAll('#mcDimPills button').forEach(b => b.classList.toggle('on', b.dataset.mcdim === dim));
            document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === mcMode));
            renderMonthCompare();
        }
        function setMcMode(mod) {
            mcMode = mod;
            document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === mod));
            renderMonthCompare();
        }
        function setMcScope(sc) {
            mcScope = sc;
            document.querySelectorAll('#mcScopePills button').forEach(b => b.classList.toggle('on', b.dataset.mcsc === sc));
            renderMonthCompare();
        }
        function setMcPav(p) { mcPav = p || 'ALL'; renderMonthCompare(); }
        function setMcRole(r) { mcRole = r || 'tecnico'; mcSelectedEmp = ''; renderMonthCompare(); }
        function setMcEmp(empKey) {
            mcSelectedEmp = empKey || '';
            if (mcSelectedEmp) {
                mcMode = 'months';
                document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === 'months'));
            }
            renderMonthCompare();
        }
        function toggleMcMonth(mk) {
            const idx = mcSelectedMonths.indexOf(mk);
            if (idx >= 0) {
                if (mcSelectedMonths.length > 1) mcSelectedMonths.splice(idx, 1);
            } else {
                mcSelectedMonths.push(mk);
                mcSelectedMonths.sort();
            }
            renderMonthCompare();
        }
        function selectMcMonthsPreset(preset) {
            if (preset === 'all12') mcSelectedMonths = [...MC_ALL_12];
            else if (preset === 'sem1') mcSelectedMonths = MC_ALL_12.slice(0, 6);
            else if (preset === 'sem2') mcSelectedMonths = MC_ALL_12.slice(6, 12);
            else if (preset === 'last3') mcSelectedMonths = ['2026-09', '2026-10', '2026-11'];
            renderMonthCompare();
        }
        function inspectMcPav(pavName) {
            mcDim = 'pavs';
            mcPav = pavName;
            mcMode = 'months';
            document.querySelectorAll('#mcDimPills button').forEach(b => b.classList.toggle('on', b.dataset.mcdim === 'pavs'));
            document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === 'months'));
            renderMonthCompare();
        }
        function inspectMcEmp(role, name) {
            mcDim = 'emps';
            mcRole = role;
            mcSelectedEmp = `${role}||${name}`;
            mcMode = 'months';
            document.querySelectorAll('#mcDimPills button').forEach(b => b.classList.toggle('on', b.dataset.mcdim === 'emps'));
            document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === 'months'));
            renderMonthCompare();
        }
        function backToMcRanking() {
            mcMode = 'ranking';
            document.querySelectorAll('#mcModePills button').forEach(b => b.classList.toggle('on', b.dataset.mcmod === 'ranking'));
            renderMonthCompare();
        }
        function getMcEmpVal(entry, mk, scope) {
            const arr = (entry.m && entry.m[mk]) ? entry.m[mk] : [0, 0, 0];
            if (scope === 'pecas') return Number(arr[0]) || 0;
            if (scope === 'mo')    return Number(arr[1]) || 0;
            return cRound((Number(arr[0]) || 0) + (Number(arr[1]) || 0));
        }

        function renderMonthCompare() {
            const cardEl = document.getElementById('compMonthsCard');
            if (!cardEl || !DB || !DB.monthsDB) return;
            const monthsSel = mcSelectedMonths.filter(mk => DB.monthsDB[mk]).sort();
            if (!monthsSel.length) monthsSel.push('2026-11');

            const pavNames = (DB.monthsDB['2026-11'] ? DB.monthsDB['2026-11'].stores : []).map(s => s.loja);
            const pavSel = document.getElementById('mcPavSel');
            if (pavSel) {
                const wantOpts = ['ALL', ...pavNames];
                if (pavSel.options.length !== wantOpts.length) {
                    pavSel.innerHTML = `<option value="ALL">Rede Completa (9 PAVs)</option>` +
                        pavNames.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
                }
                pavSel.value = wantOpts.includes(mcPav) ? mcPav : 'ALL';
            }

            const roleSel = document.getElementById('mcRoleSel');
            const empSel  = document.getElementById('mcEmpSel');
            const searchWrap = document.getElementById('mcSearchWrap');
            const isEmps = mcDim === 'emps';
            if (roleSel) { roleSel.style.display = isEmps ? '' : 'none'; roleSel.value = mcRole; }
            if (empSel)  { empSel.style.display  = isEmps ? '' : 'none'; }
            if (searchWrap) { searchWrap.style.display = (isEmps && mcMode === 'ranking') ? '' : 'none'; }

            const mGrid = document.getElementById('mcMonthsGrid');
            if (mGrid) {
                mGrid.innerHTML = MC_ALL_12.map(mk => {
                    const on = monthsSel.includes(mk);
                    const lbl = MC_MONTH_SHORT[mk] || mk;
                    return `<button type="button" class="mc-mpill ${on ? 'on' : ''}" onclick="toggleMcMonth('${mk}')">${lbl}</button>`;
                }).join('');
            }

            const scopeLbl = mcScope === 'pecas' ? 'PEÇAS' : (mcScope === 'mo' ? 'SERVIÇOS (MO)' : 'PEÇAS + MO');
            const mRangeLbl = monthsSel.length === 12
                ? 'JAN–DEZ 2026 (12M)'
                : (monthsSel.length === 1 ? (MC_MONTH_LBL[monthsSel[0]] || monthsSel[0]) : `${monthsSel.length} MESES`);
            const subTag = document.getElementById('mcSubTag');
            if (subTag) subTag.textContent = `· ${scopeLbl} · ${mRangeLbl}${mcPav !== 'ALL' ? ' · ' + mcPav : ''}`;

            const focusBanner = document.getElementById('mcFocusBanner');
            const stripEl = document.getElementById('mcDataStrip');
            const barsEl  = document.getElementById('mcBarsWrap');

            if (!isEmps) {
                if (mcMode === 'months') {
                    const series = monthsSel.map(mk => {
                        const mObj = DB.monthsDB[mk];
                        const list = mcPav === 'ALL' ? mObj.stores : mObj.stores.filter(s => s.loja === mcPav);
                        const realP = cRound(list.reduce((s, x) => s + (Number(x.realPecas) || 0), 0));
                        const metaP = cRound(list.reduce((s, x) => s + (Number(x.metaPecas) || 0), 0));
                        const realM = cRound(list.reduce((s, x) => s + (Number(x.realMo) || 0), 0));
                        const metaM = cRound(list.reduce((s, x) => s + (Number(x.metaMo) || 0), 0));
                        const real  = mcScope === 'pecas' ? realP : (mcScope === 'mo' ? realM : cRound(realP + realM));
                        const meta  = mcScope === 'pecas' ? metaP : (mcScope === 'mo' ? metaM : cRound(metaP + metaM));
                        const pct   = meta > 0 ? (real / meta * 100) : 0;
                        const gap   = cRound(meta - real);
                        return { mk, label: MC_MONTH_LBL[mk] || mk, shortLbl: MC_MONTH_SHORT[mk] || mk, real, meta, pct, gap, dd: mObj.dd, dt: mObj.dd + mObj.dr };
                    });

                    const totReal = cRound(series.reduce((s, x) => s + x.real, 0));
                    const totMeta = cRound(series.reduce((s, x) => s + x.meta, 0));
                    const totPct  = totMeta > 0 ? (totReal / totMeta * 100) : 0;
                    const nonZero = series.filter(x => x.real > 0);
                    const avgReal = nonZero.length ? cRound(totReal / nonZero.length) : 0;
                    const bestM   = [...series].sort((a, b) => b.real - a.real)[0];
                    const maxRef  = Math.max(...series.map(x => Math.max(x.real, x.meta)), 1);

                    if (focusBanner) {
                        if (mcPav !== 'ALL') {
                            focusBanner.classList.add('show');
                            focusBanner.innerHTML = `<span><i class="fa-solid fa-store" style="color:var(--lime);margin-right:6px;"></i>Exibindo evolução mensal de <strong>${esc(mcPav)}</strong> (${monthsSel.length} mês(es))</span>
                                <button type="button" class="merc-mini-btn" onclick="setMcPav('ALL')"><i class="fa-solid fa-globe"></i> Ver Rede Completa</button>`;
                        } else {
                            focusBanner.classList.remove('show');
                        }
                    }

                    if (stripEl) {
                        stripEl.innerHTML = `
                            <div class="rev-mini-box"><small>Consolidado (${monthsSel.length}M)</small><strong style="color:var(--lime);">${fmtBRL0(totReal)}</strong></div>
                            <div class="rev-mini-box"><small>Meta Acumulada</small><strong>${fmtBRL0(totMeta)} (${fmtPct(totPct)})</strong></div>
                            <div class="rev-mini-box"><small>Média / Mês</small><strong style="color:var(--kpi-mo);">${fmtBRL0(avgReal)}</strong></div>
                            <div class="rev-mini-box"><small>Melhor Mês</small><strong style="color:var(--kpi-good);">${bestM ? esc(bestM.shortLbl) + ' · ' + fmtBRL0(bestM.real) : '-'}</strong></div>
                        `;
                    }

                    if (barsEl) {
                        barsEl.className = 'cat-bars-grid tnum';
                        barsEl.innerHTML = series.map((x, idx) => {
                            const prev = idx > 0 ? series[idx - 1] : null;
                            const varPct = (prev && prev.real > 0) ? ((x.real - prev.real) / prev.real * 100) : null;
                            const tone = x.pct >= 50 ? 'good' : (x.pct >= 30 ? 'steel' : 'low');
                            const stTxt = x.pct >= 100 ? 'Meta batida' : (x.pct >= 50 ? 'Acima de 50%' : (x.pct >= 30 ? '30% a 49%' : 'Abaixo de 30%'));
                            const gapTxt = x.gap <= 0
                                ? `Superou +${fmtBRL0(Math.abs(x.gap))} · ${fmtPct(x.pct)} atingido`
                                : `Falta ${fmtBRL0(x.gap)} · ${fmtPct(x.pct)} atingido`;
                            const varTxt = varPct === null ? `${x.dd}/${x.dt} dias` : `${varPct >= 0 ? '▲' : '▼'} ${Math.abs(varPct).toFixed(1)}% vs. ant.`;
                            return renderPillBarItem({
                                icon: 'fa-calendar-days',
                                title: x.label,
                                statusText: stTxt,
                                tone,
                                valMain: fmtBRL0(x.real),
                                valRef: `de ${fmtBRL0(x.meta)}`,
                                pctWidth: Math.min(100, (x.real / maxRef) * 100),
                                tickPct: Math.min(99, (x.meta / maxRef) * 100),
                                footLeft: gapTxt,
                                footRight: `${varTxt} · Abrir mês`,
                                onclick: `changeMonth('${x.mk}'); switchView('overview')`,
                                fullSize: true,
                                delayIdx: idx
                            });
                        }).join('');
                    }
                } else {
                    const pavRows = pavNames.map(p => {
                        let real = 0, meta = 0, bestV = -1, bestMk = '';
                        monthsSel.forEach(mk => {
                            const st = (DB.monthsDB[mk].stores || []).find(s => s.loja === p);
                            if (!st) return;
                            const r = mcScope === 'pecas' ? (st.realPecas || 0) : (mcScope === 'mo' ? (st.realMo || 0) : cRound((st.realPecas || 0) + (st.realMo || 0)));
                            const m = mcScope === 'pecas' ? (st.metaPecas || 0) : (mcScope === 'mo' ? (st.metaMo || 0) : cRound((st.metaPecas || 0) + (st.metaMo || 0)));
                            real = cRound(real + r);
                            meta = cRound(meta + m);
                            if (r > bestV) { bestV = r; bestMk = mk; }
                        });
                        const pct = meta > 0 ? (real / meta * 100) : 0;
                        return { loja: p, real, meta, pct, gap: cRound(meta - real), bestMk, bestV };
                    }).sort((a, b) => b.real - a.real);

                    const totReal = cRound(pavRows.reduce((s, x) => s + x.real, 0));
                    const totMeta = cRound(pavRows.reduce((s, x) => s + x.meta, 0));
                    const totPct  = totMeta > 0 ? (totReal / totMeta * 100) : 0;
                    const maxRef  = Math.max(...pavRows.map(x => Math.max(x.real, x.meta)), 1);

                    if (focusBanner) focusBanner.classList.remove('show');
                    if (stripEl) {
                        stripEl.innerHTML = `
                            <div class="rev-mini-box"><small>Total Rede (${monthsSel.length}M)</small><strong style="color:var(--lime);">${fmtBRL0(totReal)}</strong></div>
                            <div class="rev-mini-box"><small>Meta Acumulada</small><strong>${fmtBRL0(totMeta)} (${fmtPct(totPct)})</strong></div>
                            <div class="rev-mini-box"><small>Líder no Período</small><strong style="color:var(--kpi-good);">${pavRows[0] ? esc(pavRows[0].loja) : '-'}</strong></div>
                            <div class="rev-mini-box"><small>Gap Consolidado</small><strong style="color:var(--kpi-pecas);">${fmtBRL0(Math.max(0, cRound(totMeta - totReal)))}</strong></div>
                        `;
                    }
                    if (barsEl) {
                        barsEl.className = 'cat-bars-grid tnum';
                        barsEl.innerHTML = pavRows.map((x, idx) => {
                            const tone = x.pct >= 50 ? 'good' : (x.pct >= 30 ? 'steel' : 'low');
                            const stTxt = x.pct >= 100 ? 'Meta batida' : (x.pct >= 50 ? 'Acima de 50%' : (x.pct >= 30 ? '30% a 49%' : 'Abaixo de 30%'));
                            const gapTxt = x.gap <= 0
                                ? `Superou +${fmtBRL0(Math.abs(x.gap))} · ${fmtPct(x.pct)} atingido`
                                : `Falta ${fmtBRL0(x.gap)} · ${fmtPct(x.pct)} atingido`;
                            const bLbl = MC_MONTH_SHORT[x.bestMk] || '';
                            return renderPillBarItem({
                                icon: MC_PAV_ICONS[x.loja] || 'fa-store',
                                title: x.loja,
                                statusText: stTxt,
                                tone,
                                valMain: fmtBRL0(x.real),
                                valRef: `de ${fmtBRL0(x.meta)}`,
                                pctWidth: Math.min(100, (x.real / maxRef) * 100),
                                tickPct: Math.min(99, (x.meta / maxRef) * 100),
                                footLeft: gapTxt,
                                footRight: `Pico: ${bLbl} · Ver 12M →`,
                                onclick: `inspectMcPav('${esc(x.loja)}')`,
                                fullSize: true,
                                delayIdx: idx
                            });
                        }).join('');
                    }
                }
                triggerFluidMotion(cardEl);
                return;
            }

            // MODO POR FUNCIONÁRIOS
            const allEmps = Array.isArray(DB.empMonthly) ? DB.empMonthly : [];
            const filteredEmps = allEmps.filter(e => {
                if (mcRole !== 'ALL' && e.r !== mcRole) return false;
                if (mcPav !== 'ALL' && e.p !== mcPav) return false;
                return true;
            });

            if (empSel) {
                const sortedForSel = [...filteredEmps].sort((a, b) => {
                    const sa = monthsSel.reduce((s, mk) => s + getMcEmpVal(a, mk, mcScope), 0);
                    const sb = monthsSel.reduce((s, mk) => s + getMcEmpVal(b, mk, mcScope), 0);
                    return sb - sa;
                });
                const curExists = sortedForSel.some(e => `${e.r}||${e.n}` === mcSelectedEmp);
                if (!curExists && mcMode === 'months' && sortedForSel.length) {
                    mcSelectedEmp = `${sortedForSel[0].r}||${sortedForSel[0].n}`;
                }
                empSel.innerHTML = `<option value="">Todos (${sortedForSel.length} funcionários)</option>` +
                    sortedForSel.map(e => {
                        const k = `${e.r}||${e.n}`;
                        return `<option value="${esc(k)}">${esc(e.n)} (${esc(abbrPav(e.p))})</option>`;
                    }).join('');
                empSel.value = curExists ? mcSelectedEmp : (mcMode === 'months' && sortedForSel.length ? `${sortedForSel[0].r}||${sortedForSel[0].n}` : '');
            }

            if (mcMode === 'months' && mcSelectedEmp) {
                const [rKey, nKey] = mcSelectedEmp.split('||');
                const emp = allEmps.find(e => e.r === rKey && e.n === nKey);
                if (!emp) { mcMode = 'ranking'; renderMonthCompare(); return; }
                const series = monthsSel.map(mk => {
                    const arr = (emp.m && emp.m[mk]) ? emp.m[mk] : [0, 0, 0];
                    const p = Number(arr[0]) || 0;
                    const m = Number(arr[1]) || 0;
                    const os = Number(arr[2]) || 0;
                    const val = mcScope === 'pecas' ? p : (mcScope === 'mo' ? m : cRound(p + m));
                    return { mk, label: MC_MONTH_LBL[mk] || mk, shortLbl: MC_MONTH_SHORT[mk] || mk, p, m, os, val };
                });
                const totVal = cRound(series.reduce((s, x) => s + x.val, 0));
                const totOs  = series.reduce((s, x) => s + x.os, 0);
                const activeM = series.filter(x => x.val > 0 || x.os > 0);
                const avgVal = activeM.length ? cRound(totVal / activeM.length) : 0;
                const bestM  = [...series].sort((a, b) => b.val - a.val)[0];
                const maxVal = Math.max(...series.map(x => x.val), 1);

                if (focusBanner) {
                    focusBanner.classList.add('show');
                    focusBanner.innerHTML = `<span><i class="fa-solid fa-user-gear" style="color:var(--lime);margin-right:6px;"></i><strong>${esc(emp.n)}</strong> · ${esc(MC_ROLE_LABELS[emp.r] || emp.r)} · ${esc(emp.p)} (${activeM.length} meses com produção)</span>
                        <button type="button" class="merc-mini-btn" onclick="backToMcRanking()"><i class="fa-solid fa-list-ol"></i> Voltar ao Ranking</button>`;
                }
                if (stripEl) {
                    stripEl.innerHTML = `
                        <div class="rev-mini-box"><small>Total Acumulado (${monthsSel.length}M)</small><strong style="color:var(--lime);">${fmtBRL0(totVal)}</strong></div>
                        <div class="rev-mini-box"><small>Média / Mês Ativo</small><strong style="color:var(--kpi-mo);">${fmtBRL0(avgVal)}</strong></div>
                        <div class="rev-mini-box"><small>Melhor Mês</small><strong style="color:var(--kpi-good);">${bestM ? esc(bestM.shortLbl) + ' · ' + fmtBRL0(bestM.val) : '-'}</strong></div>
                        <div class="rev-mini-box"><small>O.S. Concluídas</small><strong>${totOs.toLocaleString('pt-BR')} O.S.</strong></div>
                    `;
                }
                if (barsEl) {
                    barsEl.className = 'cat-bars-grid tnum';
                    barsEl.innerHTML = series.map((x, idx) => {
                        const prev = idx > 0 ? series[idx - 1] : null;
                        const varPct = (prev && prev.val > 0) ? ((x.val - prev.val) / prev.val * 100) : null;
                        const pctOfAvg = avgVal > 0 ? (x.val / avgVal * 100) : 0;
                        const tone = x.val <= 0 ? 'low' : (x.val >= avgVal ? 'good' : (pctOfAvg >= 70 ? 'steel' : 'low'));
                        const stTxt = (bestM && x.mk === bestM.mk && x.val > 0) ? 'Melhor mês' : (x.val >= avgVal && x.val > 0 ? 'Acima da média' : (x.val > 0 ? 'Abaixo da média' : 'Sem mov.'));
                        const detailTxt = mcScope === 'total'
                            ? `Peças ${fmtBRL0(x.p)} · MO ${fmtBRL0(x.m)}${x.os ? ' · ' + x.os + ' O.S.' : ''}`
                            : (x.os ? `${x.os} O.S. · ${fmtPct(pctOfAvg)} da média` : `${fmtPct(pctOfAvg)} da média mensal`);
                        const varTxt = varPct === null ? '' : `${varPct >= 0 ? '▲' : '▼'} ${Math.abs(varPct).toFixed(1)}% vs. mês ant.`;
                        return renderPillBarItem({
                            icon: 'fa-calendar-check',
                            title: x.label,
                            statusText: stTxt,
                            tone,
                            valMain: fmtBRL0(x.val),
                            valRef: avgVal > 0 ? `média ${fmtBRL0(avgVal)}` : '',
                            pctWidth: Math.min(100, (x.val / maxVal) * 100),
                            tickPct: avgVal > 0 ? Math.min(99, (avgVal / maxVal) * 100) : null,
                            footLeft: detailTxt,
                            footRight: varTxt,
                            fullSize: true,
                            delayIdx: idx
                        });
                    }).join('');
                }
            } else {
                const qSearch = (document.getElementById('mcEmpSearch')?.value || '').trim().toUpperCase();
                const empRows = filteredEmps
                    .filter(e => !qSearch || e.n.includes(qSearch) || e.p.toUpperCase().includes(qSearch))
                    .map(e => {
                        let p = 0, m = 0, os = 0, actM = 0, bestV = -1, bestMk = '';
                        monthsSel.forEach(mk => {
                            const arr = (e.m && e.m[mk]) ? e.m[mk] : [0, 0, 0];
                            const pv = Number(arr[0]) || 0;
                            const mv = Number(arr[1]) || 0;
                            const ov = Number(arr[2]) || 0;
                            const vv = mcScope === 'pecas' ? pv : (mcScope === 'mo' ? mv : cRound(pv + mv));
                            p = cRound(p + pv); m = cRound(m + mv); os += ov;
                            if (vv > 0 || ov > 0) actM++;
                            if (vv > bestV) { bestV = vv; bestMk = mk; }
                        });
                        const val = mcScope === 'pecas' ? p : (mcScope === 'mo' ? m : cRound(p + m));
                        return { ...e, pSum: p, mSum: m, osSum: os, val, actM, avg: actM ? cRound(val / actM) : 0, bestMk, bestV };
                    })
                    .filter(e => e.val > 0 || e.osSum > 0)
                    .sort((a, b) => b.val - a.val);

                const totVal = cRound(empRows.reduce((s, x) => s + x.val, 0));
                const avgEmp = empRows.length ? cRound(totVal / empRows.length) : 0;
                const maxVal = empRows.length ? Math.max(empRows[0].val, 1) : 1;

                if (focusBanner) focusBanner.classList.remove('show');
                if (stripEl) {
                    stripEl.innerHTML = `
                        <div class="rev-mini-box"><small>Total Equipe (${monthsSel.length}M)</small><strong style="color:var(--lime);">${fmtBRL0(totVal)}</strong></div>
                        <div class="rev-mini-box"><small>Funcionários Ativos</small><strong>${empRows.length} colab.</strong></div>
                        <div class="rev-mini-box"><small>Média / Funcionário</small><strong style="color:var(--kpi-mo);">${fmtBRL0(avgEmp)}</strong></div>
                        <div class="rev-mini-box"><small>Top 1 no Período</small><strong style="color:var(--kpi-good);">${empRows[0] ? esc(empRows[0].n.split(' ').slice(0,2).join(' ')) : '-'}</strong></div>
                    `;
                }
                if (barsEl) {
                    barsEl.className = 'cat-bars-grid tnum';
                    if (!empRows.length) {
                        barsEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-3);font-size:12.5px;">Nenhum funcionário encontrado para o filtro selecionado.</div>`;
                    } else {
                        barsEl.innerHTML = empRows.slice(0, 40).map((e, idx) => {
                            const tone = e.val >= avgEmp ? 'good' : (e.val >= avgEmp * 0.6 ? 'steel' : 'low');
                            const bLbl = MC_MONTH_SHORT[e.bestMk] || '';
                            const stTxt = `${abbrPav(e.p)} · ${MC_ROLE_LABELS[e.r] || e.r}`;
                            const footL = `Média ${fmtBRL0(e.avg)}/mês · ${e.actM}M ativos${e.osSum ? ' · ' + e.osSum + ' O.S.' : ''}`;
                            const safeName = esc(e.n).replace(/'/g, '&#39;');
                            return renderPillBarItem({
                                rankText: `${idx + 1}º`,
                                title: e.n,
                                statusText: stTxt,
                                tone,
                                valMain: fmtBRL0(e.val),
                                valRef: `pico ${bLbl}`,
                                pctWidth: Math.min(100, (e.val / maxVal) * 100),
                                tickPct: avgEmp > 0 ? Math.min(99, (avgEmp / maxVal) * 100) : null,
                                footLeft: footL,
                                footRight: 'Ver 12 meses →',
                                onclick: `inspectMcEmp('${esc(e.r)}', '${safeName}')`,
                                fullSize: true,
                                delayIdx: idx
                            });
                        }).join('');
                    }
                }
            }
            triggerFluidMotion(cardEl);
        }

        Object.assign(window, { setMcDim, setMcMode, setMcScope, setMcPav, setMcRole, setMcEmp, toggleMcMonth, selectMcMonthsPreset, inspectMcPav, inspectMcEmp, backToMcRanking, renderMonthCompare });

function isCompOperationalRole(person) {
            const cargo = normHeaderStr(person && person.cargo ? person.cargo : '');
            const setor = normHeaderStr(person && person.setor ? person.setor : '');
            if (!cargo && !setor) return false;
            // Exclui explicitamente cargos não-operacionais de atendimento/oficina/peças
            if (/GERENTE|SUPERVISOR|CHEFE DE OFICINA|GARANT|AGENDAMENT|CRM|MONTAD|ENTREGAD|LAVADOR/.test(cargo)) {
                return false;
            }
            return (
                cargo.includes('MECANIC') ||
                cargo.includes('CONSULTOR') ||
                /\bCONS\.?\s*(\(A\))?\s*TEC/.test(cargo) ||
                cargo.includes('BALCONISTA') ||
                cargo.includes('ESTOQUISTA') ||
                cargo.includes('SETOR DE PECAS') ||
                cargo.includes('PECAS') ||
                cargo.includes('SERVICOS') ||
                setor.includes('CONSULTOR') ||
                setor.includes('RECEPCAO') ||
                setor.includes('BALCAO') ||
                setor.includes('DEPOSITO') ||
                setor.includes('SETOR DE PECAS')
            );
        }

        function getCompTeamCount(loja) {
            const list = (ORG[loja] || []).filter(isCompOperationalRole);
            let mec = 0, aux = 0, cons = 0, pecas = 0;
            list.forEach(p => {
                const c = normHeaderStr(p.cargo || '');
                const s = normHeaderStr(p.setor || '');
                if (c.includes('AUX') && c.includes('MECANIC')) {
                    aux++;
                } else if (c.includes('MECANIC')) {
                    mec++;
                } else if (c.includes('BALCONISTA') || c.includes('ESTOQUISTA') || c.includes('PECA') || s.includes('PECA') || s.includes('BALCAO') || s.includes('DEPOSITO')) {
                    pecas++;
                } else {
                    cons++;
                }
            });
            return { total: list.length, mec, aux, cons, pecas, members: list };
        }

        function renderCompAndHall() {
            const { rows } = getProcessed();

            // Pódio Top 3 por % de Atingimento
            const top3 = [...rows].sort((a, b) => b.atingTotal - a.atingTotal).slice(0, 3);
            const orderPodium = top3.length === 3 ? [top3[1], top3[0], top3[2]] : top3;
            const classes = top3.length === 3 ? ['podium-2', 'podium-1', 'podium-3'] : ['podium-1', 'podium-2', 'podium-3'];
            const labels = top3.length === 3 ? ['2º LUGAR · PRATA', '1º LUGAR · OURO', '3º LUGAR · BRONZE'] : ['1º LUGAR', '2º LUGAR', '3º LUGAR'];

            document.getElementById('hallPodiumGrid').innerHTML = orderPodium.map((r, idx) => {
                const gapTxt = r.gapTotal > 0 ? `Falta ${fmtBRL0(r.gapTotal)}` : `Superou +${fmtBRL0(r.realTotal - r.metaTotal)}`;
                const eqPod = getCompTeamCount(r.loja);
                return `
                <div class="podium-card ${classes[idx]}" onclick="openOrgUnitModal('${esc(r.loja)}')">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="status-chip lime">${labels[idx]}</span>
                        <span class="unit-team-pill tnum" title="${eqPod.mec} mec., ${eqPod.aux} aux., ${eqPod.cons} cons., ${eqPod.pecas} peças/balcão"><i class="fa-solid fa-users"></i> ${eqPod.total} colab.</span>
                    </div>
                    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:2px;">
                        <div style="font-size:20px;font-weight:900;color:var(--text-1);">${esc(r.loja)}</div>
                        <div class="tnum" style="font-size:26px;font-weight:900;color:var(--pos-text);line-height:1;">${fmtPct(r.atingTotal)}</div>
                    </div>
                    <div class="podium-prog-track"><div class="podium-prog-fill" style="width:${Math.min(100, r.atingTotal).toFixed(1)}%;"></div></div>
                    <div class="podium-kpi-row tnum">
                        <div class="podium-kpi-cell"><small>Atingimento (R$)</small><strong style="color:var(--pos-text);">${fmtBRL(r.realTotal)}</strong></div>
                        <div class="podium-kpi-cell"><small>Meta Total (R$)</small><strong>${fmtBRL(r.metaTotal)}</strong></div>
                        <div class="podium-kpi-cell"><small>Peças (Real / Meta)</small><strong style="color:var(--kpi-pecas);font-size:12px;">${fmtBRL0(r.realPecas)} / ${fmtBRL0(r.metaPecas)} (${fmtPct(r.atingPecas)})</strong></div>
                        <div class="podium-kpi-cell"><small>Serviços (Real / Meta)</small><strong style="color:var(--kpi-mo);font-size:12px;">${fmtBRL0(r.realMo)} / ${fmtBRL0(r.metaMo)} (${fmtPct(r.atingMo)})</strong></div>
                    </div>
                    <div class="tnum" style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-2);font-weight:700;">
                        <span style="color:${r.gapTotal <= 0 ? 'var(--pos-text)' : 'var(--neg-text)'};">${gapTxt}</span>
                        <span>Ritmo: ${fmtBRL0(r.ritmoDia)}/d</span>
                    </div>
                </div>`;
            }).join('');

            // Pílulas de seleção
            document.getElementById('compPillsWrap').innerHTML = rows.map(r => {
                const on = compSelected.has(r.loja);
                return `<button type="button" class="comp-pill ${on ? 'on' : ''}" onclick="toggleCompPav('${esc(r.loja)}')">
                    <span>${esc(r.loja.replace('CIDADE OPERARIA', 'CID. OPER.').replace('ANJO DA GUARDA', 'ANJO G.').replace('JARDIM AMÉRICA', 'JD. AMÉR.'))}</span>
                    <small class="tnum" style="opacity:0.8;">${fmtPct(r.atingTotal)}</small>
                </button>`;
            }).join('');

            const sel = rows.filter(r => compSelected.has(r.loja));
            document.getElementById('compSub').textContent = `${sel.length} unidade(s) selecionada(s) no comparativo direto`;

            document.getElementById('compTableBody').innerHTML = sel.length ? sel.map(r => {
                const prio = r.atingMo < r.atingPecas ? 'Serviços' : 'Peças';
                const eq = getCompTeamCount(r.loja);
                const gapCol = r.gapTotal > 0 ? 'var(--neg-text)' : 'var(--pos-text)';
                const pctCol = r.atingTotal >= 50 ? 'var(--pos-text)' : 'var(--neg-text)';
                const namesList = eq.members.map(m => `${m.nome} (${m.cargo})`).join(' · ');
                const tipTxt = `${eq.mec} mecânico(s), ${eq.aux} aux. mecânica, ${eq.cons} consultor(es), ${eq.pecas} peças/balcão/depósito` + (namesList ? ` — ${namesList}` : '');
                return `<tr onclick="openOrgUnitModal('${esc(r.loja)}')">
                    <td><strong>${esc(r.loja)}</strong></td>
                    <td style="text-align:center;"><span class="unit-team-pill comp-team-pill" title="${esc(tipTxt)}">${eq.total}</span></td>
                    <td style="text-align:right;font-weight:800;color:var(--pos-text);">${fmtBRL(r.realTotal)}</td>
                    <td style="text-align:right;">${fmtBRL0(r.metaTotal)}</td>
                    <td style="text-align:center;font-weight:800;color:${pctCol};">${fmtPct(r.atingTotal)}</td>
                    <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL0(r.realMo)} / ${fmtBRL0(r.metaMo)}</td>
                    <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL0(r.realPecas)} / ${fmtBRL0(r.metaPecas)}</td>
                    <td style="text-align:right;font-weight:700;color:${gapCol};">${fmtBRL0(r.gapTotal)}</td>
                    <td style="text-align:right;">${fmtBRL0(r.ritmoDia)}/d</td>
                    <td style="text-align:center;"><span class="status-chip ${prio === 'Serviços' ? 'steel' : 'coral'}">${prio}</span></td>
                </tr>`;
            }).join('') : `<tr><td colspan="10" style="text-align:center;padding:24px;color:var(--text-3);">Selecione pelo menos uma unidade acima para comparar.</td></tr>`;

            const totR = cRound(sel.reduce((a, r) => a + r.realTotal, 0));
            const totM = cRound(sel.reduce((a, r) => a + r.metaTotal, 0));
            const totMo = cRound(sel.reduce((a, r) => a + r.realMo, 0));
            const totMMo = cRound(sel.reduce((a, r) => a + r.metaMo, 0));
            const totP = cRound(sel.reduce((a, r) => a + r.realPecas, 0));
            const totMP = cRound(sel.reduce((a, r) => a + r.metaPecas, 0));
            const totMec = sel.reduce((a, r) => a + getCompTeamCount(r.loja).mec, 0);
            const totAux = sel.reduce((a, r) => a + getCompTeamCount(r.loja).aux, 0);
            const totCons = sel.reduce((a, r) => a + getCompTeamCount(r.loja).cons, 0);
            const totPecasEq = sel.reduce((a, r) => a + getCompTeamCount(r.loja).pecas, 0);
            const totEq = totMec + totAux + totCons + totPecasEq;
            const totGap = Math.max(0, totM - totR);
            const totPctVal = pct(totR, totM);
            document.getElementById('compTableFoot').innerHTML = sel.length ? `<tr>
                <td>TOTAL SELECIONADO (${sel.length})</td>
                <td style="text-align:center;" title="${totMec} mecânico(s) · ${totAux} aux. mecânica · ${totCons} consultor(es) · ${totPecasEq} peças/balcão/depósito">${totEq}</td>
                <td style="text-align:right;color:var(--pos-text);">${fmtBRL(totR)}</td>
                <td style="text-align:right;">${fmtBRL0(totM)}</td>
                <td style="text-align:center;color:${totPctVal >= 50 ? 'var(--pos-text)' : 'var(--neg-text)'};">${fmtPct(totPctVal)}</td>
                <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL0(totMo)} / ${fmtBRL0(totMMo)}</td>
                <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL0(totP)} / ${fmtBRL0(totMP)}</td>
                <td style="text-align:right;color:${totGap > 0 ? 'var(--neg-text)' : 'var(--pos-text)'};">${fmtBRL0(totGap)}</td>
                <td style="text-align:right;">${fmtBRL0(sel.reduce((a, r) => a + r.ritmoDia, 0))}/d</td>
                <td style="text-align:center;">—</td>
            </tr>` : '';

            renderMonthCompare();
                    renderQuinzenalPanel();
        }


        // ==================== 9. RELATÓRIO EXECUTIVO COMPLETO (SEM PROJEÇÃO) ====================
        let execRepTab = 0;

        window.openExecReportModal = function (tabIdx) {
            execRepTab = typeof tabIdx === 'number' ? tabIdx : 0;
            updateExecReportTabUI();
            renderExecReport();
            document.getElementById('execReportModal').classList.add('open');
        };

        window.closeExecReportModal = function () {
            document.getElementById('execReportModal').classList.remove('open');
        };

        window.setExecReportTab = function (idx) {
            execRepTab = idx;
            updateExecReportTabUI();
            renderExecReport();
        };

        let bonusFilterMode = 'any';    // 'any' | 'q1' | 'q2' | 'full' | 'all3'
        let bonusBasisMode  = 'total';  // 'total' | 'merc' | 'serv'
        let bonusPavScope   = 'geral';  // 'geral' (Loja: Peças+MO) | 'oficina' (Apenas O.S. Oficina)
        let bonusPavFilter  = 'ALL';
        let bonusMonthKey   = '';       // '' = acompanha activeMonth

        window.openBonusPrintReport = function (preset) {
            bonusFilterMode = preset || 'any';
            bonusBasisMode  = 'total';
            bonusPavScope   = 'geral';
            bonusPavFilter  = 'ALL';
            bonusMonthKey   = (activeMonth && activeMonth !== 'ALL_YEAR') ? activeMonth : '2026-11';
            openExecReportModal(8);
        };
        window.setBonusFilterMode = function (m) {
            bonusFilterMode = m || 'any';
            renderExecReport();
        };
        window.setBonusBasisMode = function (b) {
            bonusBasisMode = b || 'total';
            renderExecReport();
        };
        window.setBonusPavScope = function (sc) {
            bonusPavScope = sc === 'oficina' ? 'oficina' : 'geral';
            renderExecReport();
        };
        window.setBonusPavFilter = function (p) {
            bonusPavFilter = p || 'ALL';
            renderExecReport();
        };
        window.setBonusMonthKey = function (mk) {
            bonusMonthKey = mk || '2026-11';
            renderExecReport();
        };

        function computeBonusReportData(mKey, basis, filterMode, pavFilter, pavScope) {
            const scope = pavScope === 'oficina' ? 'oficina' : 'geral';
            const mObj  = (DB.monthsDB && DB.monthsDB[mKey]) || (DB.monthsDB && DB.monthsDB['2026-11']) || { stores: [] };
            const stores = mObj.stores || [];
            const osData = (DB.osQuinzena && DB.osQuinzena[mKey]) || {};
            const pqData = (DB.pecasQuinzena && DB.pecasQuinzena[mKey]) || {};

            const pQ1   = osData.q1   || { pavs: {} };
            const pQ2   = osData.q2   || { pavs: {} };
            const pFull = osData.full || { pavs: {} };

            const pqQ1   = (pqData.q1   && pqData.q1.pavs)   || {};
            const pqQ2   = (pqData.q2   && pqData.q2.pavs)   || {};
            const pqFull = (pqData.full && pqData.full.pavs) || {};

            const pickOsVal = (obj) => {
                if (!obj) return 0;
                if (basis === 'merc') return cRound(obj.merc || 0);
                if (basis === 'serv') return cRound(obj.serv || 0);
                return cRound(cRound(obj.merc || 0) + cRound(obj.serv || 0));
            };
            const matchMode = (h1, h2, hf) => {
                if (filterMode === 'q1')   return h1;
                if (filterMode === 'q2')   return h2;
                if (filterMode === 'full') return hf;
                if (filterMode === 'all3') return h1 && h2 && hf;
                return h1 || h2 || hf;
            };

            const pavAll = [];
            stores.forEach(st => {
                const pav = st.loja;
                if (pavFilter !== 'ALL' && pav !== pavFilter) return;

                let metaMes = 0, rQ1 = 0, rQ2 = 0, rFull = 0;
                if (scope === 'geral') {
                    // Meta Geral da Loja: Peças (Balcão + Oficina via pecasQuinzena) + Serviços (MO via osQuinzena.serv)
                    const mPec = cRound(st.metaPecas || 0);
                    const mMo  = cRound(st.metaMo || 0);
                    metaMes = basis === 'merc' ? mPec : (basis === 'serv' ? mMo : cRound(mPec + mMo));

                    const p1 = cRound(pqQ1[pav] || 0);
                    const p2 = cRound(pqQ2[pav] || 0);
                    const pf = pqFull[pav] != null ? cRound(pqFull[pav]) : cRound(st.realPecas || 0);

                    const s1 = cRound((pQ1.pavs && pQ1.pavs[pav] && pQ1.pavs[pav].serv) || 0);
                    const s2 = cRound((pQ2.pavs && pQ2.pavs[pav] && pQ2.pavs[pav].serv) || 0);
                    const sf = (pFull.pavs && pFull.pavs[pav] && pFull.pavs[pav].serv != null) ? cRound(pFull.pavs[pav].serv) : cRound(st.realMo || 0);

                    if (basis === 'merc') {
                        rQ1 = p1; rQ2 = p2; rFull = pf;
                    } else if (basis === 'serv') {
                        rQ1 = s1; rQ2 = s2; rFull = sf;
                    } else {
                        rQ1 = cRound(p1 + s1);
                        rQ2 = cRound(p2 + s2);
                        rFull = cRound(pf + sf);
                    }
                } else {
                    // Apenas O.S. Oficina (osQuinzena + osPavMetas)
                    metaMes = cRound(getPavOsMeta(pav, basis));
                    rQ1   = pickOsVal(pQ1.pavs && pQ1.pavs[pav]);
                    rQ2   = pickOsVal(pQ2.pavs && pQ2.pavs[pav]);
                    rFull = pickOsVal(pFull.pavs && pFull.pavs[pav]);
                }

                const metaHalf = cRound(metaMes * 0.5);
                const pctQ1   = metaHalf > 0 ? (rQ1 / metaHalf) * 100 : 0;
                const pctQ2   = metaHalf > 0 ? (rQ2 / metaHalf) * 100 : 0;
                const pctFull = metaMes  > 0 ? (rFull / metaMes) * 100 : 0;
                const hQ1   = metaHalf > 0 && rQ1   >= metaHalf;
                const hQ2   = metaHalf > 0 && rQ2   >= metaHalf;
                const hFull = metaMes  > 0 && rFull >= metaMes;
                const hitsCount = (hQ1 ? 1 : 0) + (hQ2 ? 1 : 0) + (hFull ? 1 : 0);

                pavAll.push({
                    pav, metaMes, metaHalf,
                    rQ1, rQ2, rFull, pctQ1, pctQ2, pctFull,
                    hQ1, hQ2, hFull, hitsCount,
                    matched: matchMode(hQ1, hQ2, hFull)
                });
            });

            const pavMatched = pavAll.filter(x => x.matched)
                .sort((a, b) => b.hitsCount - a.hitsCount || b.pctFull - a.pctFull || b.rFull - a.rFull);

            const techPairs = new Map();
            [pQ1, pQ2, pFull].forEach(po => {
                Object.entries(po.pavs || {}).forEach(([pav, pd]) => {
                    if (pavFilter !== 'ALL' && pav !== pavFilter) return;
                    Object.keys(pd.techs || {}).forEach(tNm => {
                        const k = `${pav}||${tNm}`;
                        if (!techPairs.has(k)) techPairs.set(k, { pav, nome: tNm });
                    });
                });
            });

            const techAll = [];
            techPairs.forEach(({ pav, nome }) => {
                const metaMes = cRound(getTechMetaVal(pav, nome, basis));
                if (metaMes <= 0) return;
                const metaHalf = cRound(metaMes * 0.5);
                const rQ1   = pickOsVal(pQ1.pavs && pQ1.pavs[pav] && pQ1.pavs[pav].techs && pQ1.pavs[pav].techs[nome]);
                const rQ2   = pickOsVal(pQ2.pavs && pQ2.pavs[pav] && pQ2.pavs[pav].techs && pQ2.pavs[pav].techs[nome]);
                const rFull = pickOsVal(pFull.pavs && pFull.pavs[pav] && pFull.pavs[pav].techs && pFull.pavs[pav].techs[nome]);
                const pctQ1   = metaHalf > 0 ? (rQ1 / metaHalf) * 100 : 0;
                const pctQ2   = metaHalf > 0 ? (rQ2 / metaHalf) * 100 : 0;
                const pctFull = metaMes  > 0 ? (rFull / metaMes) * 100 : 0;
                const hQ1   = metaHalf > 0 && rQ1   >= metaHalf;
                const hQ2   = metaHalf > 0 && rQ2   >= metaHalf;
                const hFull = metaMes  > 0 && rFull >= metaMes;
                const hitsCount = (hQ1 ? 1 : 0) + (hQ2 ? 1 : 0) + (hFull ? 1 : 0);
                techAll.push({
                    pav, nome, metaMes, metaHalf,
                    rQ1, rQ2, rFull, pctQ1, pctQ2, pctFull,
                    hQ1, hQ2, hFull, hitsCount,
                    matched: matchMode(hQ1, hQ2, hFull)
                });
            });

            const techMatched = techAll.filter(x => x.matched)
                .sort((a, b) => b.hitsCount - a.hitsCount || a.pav.localeCompare(b.pav) || b.pctFull - a.pctFull);

            return {
                pavAll, pavMatched, techAll, techMatched,
                counts: {
                    pavQ1: pavAll.filter(x => x.hQ1).length,
                    pavQ2: pavAll.filter(x => x.hQ2).length,
                    pavFull: pavAll.filter(x => x.hFull).length,
                    pavAll3: pavAll.filter(x => x.hitsCount === 3).length,
                    techQ1: techAll.filter(x => x.hQ1).length,
                    techQ2: techAll.filter(x => x.hQ2).length,
                    techFull: techAll.filter(x => x.hFull).length,
                    techAll3: techAll.filter(x => x.hitsCount === 3).length
                }
            };
        }

        window.exportBonusExcel = function () {
            if (typeof XLSX === 'undefined') { toast('Biblioteca Excel indisponível', 'Recarregue a página.'); return; }
            const mKey = bonusMonthKey || (activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth);
            const data = computeBonusReportData(mKey, bonusBasisMode, bonusFilterMode, bonusPavFilter, bonusPavScope);
            const wb = XLSX.utils.book_new();
            const fmtTags = (x) => [x.hQ1 ? '1ª QUINZ' : null, x.hQ2 ? '2ª QUINZ' : null, x.hFull ? 'META GERAL' : null].filter(Boolean).join(' + ');

            const aoaPav = [
                ['PAV / UNIDADE', 'ESCOLHA PAV', 'META MÊS (100%)', 'REAL. 1ª QUINZ', '% 1ª Q', 'BATEU 1ª Q', 'REAL. 2ª QUINZ', '% 2ª Q', 'BATEU 2ª Q', 'REAL. MÊS', '% GERAL', 'BATEU GERAL', 'QTD METAS BATIDAS', 'METAS CONQUISTADAS'],
                ...data.pavMatched.map(p => [
                    p.pav, bonusPavScope === 'geral' ? 'Meta Geral Loja' : 'O.S. Oficina',
                    p.metaMes, p.rQ1, Number(p.pctQ1.toFixed(1)), p.hQ1 ? 'SIM' : 'NÃO',
                    p.rQ2, Number(p.pctQ2.toFixed(1)), p.hQ2 ? 'SIM' : 'NÃO',
                    p.rFull, Number(p.pctFull.toFixed(1)), p.hFull ? 'SIM' : 'NÃO',
                    `${p.hitsCount}/3`, fmtTags(p)
                ])
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaPav), 'PAVs_Metas_Batidas');

            const aoaTech = [
                ['POS.', 'TÉCNICO / MECÂNICO', 'PAV', 'META MÊS (100%)', 'REAL. 1ª QUINZ', '% 1ª Q', 'BATEU 1ª Q', 'REAL. 2ª QUINZ', '% 2ª Q', 'BATEU 2ª Q', 'REAL. MÊS', '% GERAL', 'BATEU GERAL', 'QTD METAS BATIDAS', 'METAS CONQUISTADAS'],
                ...data.techMatched.map((t, i) => [
                    i + 1, t.nome, t.pav, t.metaMes, t.rQ1, Number(t.pctQ1.toFixed(1)), t.hQ1 ? 'SIM' : 'NÃO',
                    t.rQ2, Number(t.pctQ2.toFixed(1)), t.hQ2 ? 'SIM' : 'NÃO',
                    t.rFull, Number(t.pctFull.toFixed(1)), t.hFull ? 'SIM' : 'NÃO',
                    `${t.hitsCount}/3`, fmtTags(t)
                ])
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaTech), 'Tecnicos_Bonus');
            XLSX.writeFile(wb, `Bonus_Metas_Batidas_${mKey}_${bonusPavScope}_${bonusFilterMode}_${bonusBasisMode}.xlsx`);
            toast('Planilha de Bônus exportada!', `${data.pavMatched.length} PAV(s) e ${data.techMatched.length} técnico(s) exportados.`);
        };

        window.stepExecReportTab = function (delta) {
            execRepTab = (execRepTab + delta + 9) % 9;
            updateExecReportTabUI();
            renderExecReport();
        };

        function updateExecReportTabUI() {
            document.querySelectorAll('#execRepTabs button').forEach(b => {
                b.classList.toggle('on', Number(b.getAttribute('data-rt')) === execRepTab);
            });
            const chkRow = document.getElementById('execRepChecks');
            if (chkRow) chkRow.style.display = execRepTab === 0 ? 'flex' : 'none';
            const impBar = document.getElementById('repImportFieldBar');
            if (impBar) impBar.style.display = (execRepTab === 0 || execRepTab === 6) ? 'flex' : 'none';
        }

        window.renderExecReport = function () {
            const { rows, sum, dd, dr, dt } = getProcessed();
            const mLbl = getMonthLabel(activeMonth);
            const todayStr = new Date().toLocaleDateString('pt-BR');
            const leader = rows[0] || { loja: '—', realTotal: 0, atingTotal: 0 };
            const lowest = rows[rows.length - 1] || { loja: '—', realTotal: 0, atingTotal: 0 };
            const bestPct = [...rows].sort((a, b) => b.atingTotal - a.atingTotal)[0] || leader;
            const lucroVal = (DB.pv && Number(DB.pv.lucro)) || 0;

            const showKpis = execRepTab === 1 || (execRepTab === 0 && document.getElementById('chkRepKpis')?.checked);
            const showAg   = execRepTab === 2 || (execRepTab === 0 && document.getElementById('chkRepAg')?.checked);
            const showProd = execRepTab === 3 || (execRepTab === 0 && document.getElementById('chkRepProd')?.checked);
            const showOrg  = execRepTab === 4 || (execRepTab === 0 && document.getElementById('chkRepOrg')?.checked);
            const showEsc  = execRepTab === 5 || (execRepTab === 0 && document.getElementById('chkRepEsc')?.checked);
            const showAlloc = execRepTab === 6 || (execRepTab === 0 && document.getElementById('chkRepAlloc')?.checked);

            let htmlOut = '';

            if (showKpis) {
                htmlOut += `
                <div class="rep-sec-block">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
                        <div>
                            <div class="rep-doc-title">ALVORADA MOTOS — Relatório Executivo de KPIs Chave (${esc(mLbl)})</div>
                            <div class="rep-doc-sub">Todas as ${rows.length} unidades (consolidado) · Emitido em ${todayStr} · ${dd} dias decorridos de ${dt} (${dr} restantes)</div>
                        </div>
                        <img src="data:image/png;base64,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" alt="Alvorada Motos" style="height:40px;width:auto;display:block;object-fit:contain;">
                    </div>
                    <div class="rep-red-rule"></div>
                    <div class="rep-kpi-grid-3">
                        <div class="rep-kpi-card">
                            <small>1. Total Oficina</small>
                            <strong style="color:#059669;">${fmtBRL(sum.rt)}</strong>
                            <span>Meta ${fmtBRL0(sum.mt)} · ${fmtPct(sum.ating)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>2. Serviços (Mão de Obra)</small>
                            <strong style="color:#1d4ed8;">${fmtBRL(sum.rm)}</strong>
                            <span>Meta ${fmtBRL0(sum.mm)} · ${fmtPct(sum.atingMo)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>3. Peças</small>
                            <strong style="color:#cc0000;">${fmtBRL(sum.rp)}</strong>
                            <span>Meta ${fmtBRL0(sum.mp)} · ${fmtPct(sum.atingPecas)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>4. Falta para a Meta (Gap)</small>
                            <strong style="color:#dc2626;">${fmtBRL(sum.gap)}</strong>
                            <span>Exigido: ${fmtBRL(sum.metaDia)}/dia (${dr}d rest.)</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>5. Ritmo Diário Atual</small>
                            <strong style="color:#0f172a;">${fmtBRL(sum.ritmoDia)}/dia</strong>
                            <span>Base: ${dd} dias úteis decorridos</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>6. Lucro Bruto Peças</small>
                            <strong style="color:#059669;">${fmtBRL(lucroVal)}</strong>
                            <span>Total de ${sum.os} O.S. faturadas no mês</span>
                        </div>
                    </div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>Unidade</th>
                                    <th style="text-align:right;">Meta Total</th>
                                    <th style="text-align:right;">Realizado</th>
                                    <th style="text-align:center;">% Ating.</th>
                                    <th style="text-align:center;">% Peças</th>
                                    <th style="text-align:center;">% MO</th>
                                    <th style="text-align:right;">Meta/Dia</th>
                                    <th style="text-align:right;">Falta p/ Meta</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows.map((r, i) => `<tr>
                                    <td><strong>${i + 1}º ${esc(r.loja)}</strong></td>
                                    <td style="text-align:right;">${fmtBRL(r.metaTotal)}</td>
                                    <td style="text-align:right;font-weight:800;">${fmtBRL(r.realTotal)}</td>
                                    <td style="text-align:center;font-weight:800;color:${r.atingTotal >= 50 ? '#059669' : (r.atingTotal >= 30 ? '#d97706' : '#dc2626')};">${fmtPct(r.atingTotal)}</td>
                                    <td style="text-align:center;">${fmtPct(r.atingPecas)}</td>
                                    <td style="text-align:center;">${fmtPct(r.atingMo)}</td>
                                    <td style="text-align:right;">${fmtBRL(r.metaDia)}</td>
                                    <td style="text-align:right;color:#dc2626;font-weight:700;">${fmtBRL(r.gapTotal)}</td>
                                </tr>`).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL REDE (${rows.length} PAVs)</td>
                                    <td style="text-align:right;">${fmtBRL(sum.mt)}</td>
                                    <td style="text-align:right;">${fmtBRL(sum.rt)}</td>
                                    <td style="text-align:center;color:#059669;">${fmtPct(sum.ating)}</td>
                                    <td style="text-align:center;">${fmtPct(sum.atingPecas)}</td>
                                    <td style="text-align:center;">${fmtPct(sum.atingMo)}</td>
                                    <td style="text-align:right;">${fmtBRL(sum.metaDia)}</td>
                                    <td style="text-align:right;color:#dc2626;">${fmtBRL(sum.gap)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    <div class="rep-foot-note">
                        <strong>Líder em Faturamento Bruto:</strong> ${esc(leader.loja)} (${fmtBRL(leader.realTotal)} · ${fmtPct(leader.atingTotal)}) ·
                        <strong>Maior % Atingimento:</strong> ${esc(bestPct.loja)} (${fmtPct(bestPct.atingTotal)}) ·
                        <strong>Menor Volume Bruto:</strong> ${esc(lowest.loja)} (${fmtBRL(lowest.realTotal)} · ${fmtPct(lowest.atingTotal)}).
                    </div>
                </div>`;
            }

            if (showAg) {
                const totMetaAg = rows.reduce((a, r) => a + (r.ag.metaAg || 0), 0);
                const faltasTot = Math.max(0, sum.agend - sum.compar);
                const compPctTot = pct(sum.compar, sum.agend);
                const faltaPctTot = pct(faltasTot, sum.agend);
                const cobOsTot = Math.min(100, pct(sum.compar, sum.os));
                const ticketTot = sum.os > 0 ? sum.rt / sum.os : 0;

                htmlOut += `
                <div class="rep-sec-block">
                    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
                        <div class="rep-doc-title" style="font-size:17px;"><i class="fa-regular fa-calendar-check" style="color:#cc0000;margin-right:6px;"></i>KPIs DE AGENDAMENTOS &amp; CONVERSÃO DE PÁTIO POR PAV</div>
                        <span style="font-size:11px;color:#64748b;font-weight:700;">Fonte: Relatório de Agendamentos Microwork</span>
                    </div>
                    <div class="rep-kpi-grid-4">
                        <div class="rep-kpi-card">
                            <small>Total Agendados</small>
                            <strong style="color:#1d4ed8;">${sum.agend} clientes</strong>
                            <span>Meta: ${totMetaAg} · Média: ${(sum.agend / dd).toFixed(1).replace('.', ',')}/dia</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Compareceram (OS/Aber.)</small>
                            <strong style="color:#d97706;">${sum.compar} atendidos</strong>
                            <span>Taxa de Comparecimento: ${fmtPct(compPctTot)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Faltas / No-Show</small>
                            <strong style="color:#dc2626;">${faltasTot} ausências</strong>
                            <span>Perda de oportunidade: ${fmtPct(faltaPctTot)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Receita Agendamentos</small>
                            <strong style="color:#059669;">${fmtBRL(sum.valorAg)}</strong>
                            <span>Cobertura s/ ${sum.os} OS: ${fmtPct(cobOsTot)}</span>
                        </div>
                    </div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>PAV / Oficina</th>
                                    <th style="text-align:center;">Meta Ag.</th>
                                    <th style="text-align:center;">Agendados</th>
                                    <th style="text-align:center;">Compareceram</th>
                                    <th style="text-align:center;">Faltas</th>
                                    <th style="text-align:center;">% Compar.</th>
                                    <th style="text-align:right;">Valor Agend. (R$)</th>
                                    <th style="text-align:center;">Total OS Mês</th>
                                    <th style="text-align:center;">% Cobertura OS</th>
                                    <th style="text-align:right;">Ticket Médio OS</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows.map((r, i) => {
                                    const ag = r.ag || {};
                                    const flt = Math.max(0, (ag.agend || 0) - (ag.compar || 0));
                                    const cp = pct(ag.compar || 0, ag.agend || 0);
                                    const cob = Math.min(100, pct(ag.compar || 0, ag.os || 0));
                                    const tk = (ag.os || 0) > 0 ? r.realTotal / ag.os : 0;
                                    return `<tr>
                                        <td><strong>${i + 1}º ${esc(r.loja)}</strong></td>
                                        <td style="text-align:center;">${ag.metaAg || 0}</td>
                                        <td style="text-align:center;font-weight:800;">${ag.agend || 0}</td>
                                        <td style="text-align:center;font-weight:800;color:#059669;">${ag.compar || 0}</td>
                                        <td style="text-align:center;font-weight:800;color:#dc2626;">${flt}</td>
                                        <td style="text-align:center;font-weight:800;color:${cp >= 75 ? '#059669' : '#d97706'};">${fmtPct(cp)}</td>
                                        <td style="text-align:right;">${fmtBRL(ag.valorAg || 0)}</td>
                                        <td style="text-align:center;font-weight:800;">${ag.os || 0}</td>
                                        <td style="text-align:center;font-weight:800;color:#1d4ed8;">${fmtPct(cob)}</td>
                                        <td style="text-align:right;">${fmtBRL(tk)}</td>
                                    </tr>`;
                                }).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL REDE</td>
                                    <td style="text-align:center;">${totMetaAg}</td>
                                    <td style="text-align:center;">${sum.agend}</td>
                                    <td style="text-align:center;color:#059669;">${sum.compar}</td>
                                    <td style="text-align:center;color:#dc2626;">${faltasTot}</td>
                                    <td style="text-align:center;color:#d97706;">${fmtPct(compPctTot)}</td>
                                    <td style="text-align:right;">${fmtBRL(sum.valorAg)}</td>
                                    <td style="text-align:center;">${sum.os}</td>
                                    <td style="text-align:center;color:#1d4ed8;">${fmtPct(cobOsTot)}</td>
                                    <td style="text-align:right;">${fmtBRL(ticketTot)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>`;
            }

            if (showProd) {
                const f1 = rows.filter(r => r.stage === 'below30');
                const f2 = rows.filter(r => r.stage === 'upto49');
                const f3 = rows.filter(r => r.stage === 'above50');
                htmlOut += `
                <div class="rep-sec-block">
                    <div class="rep-doc-title" style="font-size:17px;">PRODUTIVIDADE &amp; PIPELINE POR FAIXA DE ATINGIMENTO</div>
                    <div class="rep-kpi-grid-3">
                        <div class="rep-kpi-card">
                            <small>Abaixo de 30%</small>
                            <strong style="color:#dc2626;">${f1.length} PAV(s)</strong>
                            <span>Realizado: ${fmtBRL(f1.reduce((a,x)=>a+x.realTotal,0))}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>30% até 49%</small>
                            <strong style="color:#1d4ed8;">${f2.length} PAV(s)</strong>
                            <span>Realizado: ${fmtBRL(f2.reduce((a,x)=>a+x.realTotal,0))}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Acima de 50%</small>
                            <strong style="color:#059669;">${f3.length} PAV(s)</strong>
                            <span>Realizado: ${fmtBRL(f3.reduce((a,x)=>a+x.realTotal,0))}</span>
                        </div>
                    </div>
                </div>`;
            }

            if (showOrg) {
                const allStaff = Object.entries(ORG).flatMap(([u, arr]) => (arr || []).map(m => ({ ...m, unidade: u })));
                htmlOut += `
                <div class="rep-sec-block">
                    <div class="rep-doc-title" style="font-size:17px;">ORGANOGRAMA &amp; EQUIPES (${allStaff.length} colaboradores)</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>Unidade</th>
                                    <th>Setor</th>
                                    <th>Colaborador</th>
                                    <th>Cargo / Função</th>
                                    <th>Situação</th>
                                    <th>Folga</th>
                                    <th>WhatsApp</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${allStaff.map(m => `<tr>
                                    <td><strong>${esc(m.unidade)}</strong></td>
                                    <td>${esc(m.setor)}</td>
                                    <td><strong>${esc(m.nome)}</strong></td>
                                    <td>${esc(m.cargo)}</td>
                                    <td>${esc(m.status || 'Ativo')}</td>
                                    <td>${esc(m.folga || '—')}</td>
                                    <td>${esc(m.whatsapp || '—')}</td>
                                </tr>`).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>`;
            }

            if (showEsc) {
                htmlOut += `
                <div class="rep-sec-block">
                    <div class="rep-doc-title" style="font-size:17px;">ESCALA SEMANAL DA OFICINA (${ESCALA.length} colaboradores)</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>Nº</th>
                                    <th>Colaborador</th>
                                    <th>Cargo</th>
                                    <th>Folga Semanal</th>
                                    <th>Horário Atual</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${ESCALA.map(e => `<tr>
                                    <td>${String(e.id).padStart(2, '0')}</td>
                                    <td><strong>${esc(e.nome)}</strong></td>
                                    <td>${esc(e.cargo)}</td>
                                    <td style="color:#059669;font-weight:800;">${esc(e.folgaSemanal)}</td>
                                    <td>${esc(e.horario)}</td>
                                </tr>`).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>`;
            }


            if (showAlloc && typeof computeAllocationAnalysis === 'function') {
                const { results, benchOsMes, benchOsValMes, benchServMes } = computeAllocationAnalysis();
                const allTrim = results.filter(r => r.hasTrimestre);

                const stripEl = document.getElementById('repPavFilterStrip');
                if (stripEl) {
                    if (!window.__repAllocPavsInit) {
                        window.__repAllocPavs = new Set(allTrim.map(r => r.pav));
                        window.__repAllocPavsInit = true;
                    }
                    stripEl.innerHTML = `<span style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;margin-right:4px;">PAVs no relatório:</span>` +
                        allTrim.map(r => `<label class="rep-pav-chk-pill"><input type="checkbox" ${window.__repAllocPavs.has(r.pav) ? 'checked' : ''} onchange="toggleRepAllocPav('${esc(r.pav)}')"> ${esc(r.pav)}</label>`).join('');
                }

                const selAlloc = allTrim
                    .filter(r => !window.__repAllocPavs || window.__repAllocPavs.has(r.pav))
                    .sort((a, b) => b.cargaPct - a.cargaPct);

                const tMercQtd   = selAlloc.reduce((a, r) => a + (Number(r.mercQtd) || 0), 0);
                const tMercLiq   = selAlloc.reduce((a, r) => a + (Number(r.mercLiq) || 0), 0);
                const tMercLucro = selAlloc.reduce((a, r) => a + (Number(r.mercLucro) || 0), 0);
                const tMercPct   = tMercLiq > 0 ? (tMercLucro * 100) / tMercLiq : 0;
                const tOsQtd     = selAlloc.reduce((a, r) => a + (Number(r.osQtd) || 0), 0);
                const tOsServ    = selAlloc.reduce((a, r) => a + (Number(r.osServ) || 0), 0);
                const tOsMerc    = selAlloc.reduce((a, r) => a + (Number(r.osMerc) || 0), 0);
                const tOsTotal   = selAlloc.reduce((a, r) => a + (Number(r.osTotal) || 0), 0);
                const tMecsAtiv  = selAlloc.reduce((a, r) => a + r.ativos.length, 0);
                const tMecsIdeal = selAlloc.reduce((a, r) => a + r.idealInt, 0);

                const donors = selAlloc.filter(r => r.ativos.length >= 2 && r.cargaPct < 90).sort((a, b) => a.cargaPct - b.cargaPct);
                const target = selAlloc.filter(r => r.cargaPct > 110 && r.idealInt > r.ativos.length).sort((a, b) => b.cargaPct - a.cargaPct)[0]
                    || selAlloc.filter(r => r.cargaPct > 110).sort((a, b) => b.cargaPct - a.cargaPct)[0];

                let indPrintHtml = '';
                if (target && donors.length) {
                    let simTPeso = target.eqPeso;
                    indPrintHtml = `<div class="rep-ind-print-grid">` + donors.slice(0, 3).map((d, idx) => {
                        const dNewP = Math.max(0.5, d.eqPeso - 1);
                        const dNewC = (((d.osMes / dNewP) / benchOsMes) * 0.5 + ((d.osTotalMes / dNewP) / benchOsValMes) * 0.5) * 100;
                        const tBefC = (((target.osMes / simTPeso) / benchOsMes) * 0.5 + ((target.osTotalMes / simTPeso) / benchOsValMes) * 0.5) * 100;
                        simTPeso += 1;
                        const tAftC = (((target.osMes / simTPeso) / benchOsMes) * 0.5 + ((target.osTotalMes / simTPeso) / benchOsValMes) * 0.5) * 100;
                        const pCls = idx === 0 ? '' : (idx === 1 ? 'p2' : 'p3');
                        return `<div class="rep-ind-print-card ${pCls}">
                            <div style="font-size:10px;font-weight:900;color:#64748b;text-transform:uppercase;">${idx + 1}ª Prioridade de Realocação</div>
                            <div style="font-size:14px;font-weight:900;color:#0f172a;">${esc(d.pav)} → ${esc(target.pav)}</div>
                            <div style="font-size:11.5px;color:#334155;">
                                <strong>${esc(d.pav)}:</strong> ${Math.round(d.cargaPct)}% → <strong>${Math.round(dNewC)}%</strong><br>
                                <strong>${esc(target.pav)}:</strong> ${Math.round(tBefC)}% → <strong style="color:#059669;">${Math.round(tAftC)}%</strong>
                            </div>
                            <div style="font-size:10.5px;color:#475569;line-height:1.35;">${esc(d.pav)} tem folga operacional (${d.osPorMec.toFixed(0)} O.S./mês/mec.) e alivia a sobrecarga de ${esc(target.pav)}.</div>
                        </div>`;
                    }).join('') + `</div>`;
                } else {
                    indPrintHtml = `<div style="padding:10px 14px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:12px;font-weight:700;">Rede equilibrada no cenário atual — nenhuma transferência urgente pendente entre os PAVs selecionados.</div>`;
                }

                htmlOut += `
                <div class="rep-sec-block">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
                        <div>
                            <div class="rep-doc-title">ALVORADA MOTOS — Relatório Visual de Tabelas Anexadas &amp; Realocação</div>
                            <div class="rep-doc-sub">Período Base: ${esc(ALLOC_BASE.periodo || '01/09/2026 - 30/11/2026')} · ${selAlloc.length} PAV(s) selecionado(s) · Emitido em ${todayStr}</div>
                            <div class="rep-doc-sub" style="color:#0f172a;margin-top:3px;"><strong>Gerente:</strong> Alexandre &nbsp;·&nbsp; <strong>Supervisor:</strong> Lucival &nbsp;·&nbsp; <strong>Chefe de Oficina:</strong> Emerson</div>
                        </div>
                    </div>
                    <div class="rep-red-rule"></div>

                    <div class="rep-kpi-grid-4">
                        <div class="rep-kpi-card">
                            <small>Mercadorias Líquidas (3M)</small>
                            <strong style="color:#0f172a;">${fmtBRL0(tMercLiq)}</strong>
                            <span>${tMercQtd.toLocaleString('pt-BR')} saídas · Lucro ${fmtBRL0(tMercLucro)} (${fmtPct(tMercPct)})</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Faturamento O.S. (3M)</small>
                            <strong style="color:#cc0000;">${fmtBRL0(tOsTotal)}</strong>
                            <span>${tOsQtd.toLocaleString('pt-BR')} O.S. concluídas · Média ${fmtBRL0(tOsTotal / 3)}/mês</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Mão de Obra / Serviços (3M)</small>
                            <strong style="color:#1d4ed8;">${fmtBRL0(tOsServ)}</strong>
                            <span>Mercadoria em O.S.: ${fmtBRL0(tOsMerc)}</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Benchmark da Rede (100%)</small>
                            <strong style="color:#059669;">${benchOsMes.toFixed(0)} O.S./mec.</strong>
                            <span>${fmtBRL0(benchOsValMes)}/mês em O.S. · ${fmtBRL0(benchServMes)}/mês M.O.</span>
                        </div>
                    </div>

                    <div style="font-size:13px;font-weight:900;color:#0f172a;margin-top:4px;">1. Resumo dos Departamentos — Mercadorias &amp; Serviços (Dados das Tabelas Anexadas)</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>PAV / Unidade</th>
                                    <th style="text-align:right;">Qtd. Merc.</th>
                                    <th style="text-align:right;">Mercadorias Líq.</th>
                                    <th style="text-align:right;">Lucro Merc.</th>
                                    <th style="text-align:center;">% Lucro</th>
                                    <th style="text-align:right;">Qtd. O.S.</th>
                                    <th style="text-align:right;">Valor Serviço</th>
                                    <th style="text-align:right;">Merc. em O.S.</th>
                                    <th style="text-align:right;">Total O.S.</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${selAlloc.map(r => `<tr>
                                    <td><strong>${esc(r.pav)}</strong></td>
                                    <td style="text-align:right;">${Number(r.mercQtd || 0).toLocaleString('pt-BR')}</td>
                                    <td style="text-align:right;font-weight:800;">${fmtBRL(r.mercLiq)}</td>
                                    <td style="text-align:right;color:#059669;">${fmtBRL(r.mercLucro)}</td>
                                    <td style="text-align:center;">${fmtPct(r.mercPctLucro)}</td>
                                    <td style="text-align:right;font-weight:800;">${Number(r.osQtd || 0).toLocaleString('pt-BR')}</td>
                                    <td style="text-align:right;color:#1d4ed8;">${fmtBRL(r.osServ)}</td>
                                    <td style="text-align:right;">${fmtBRL(r.osMerc)}</td>
                                    <td style="text-align:right;font-weight:900;color:#cc0000;">${fmtBRL(r.osTotal)}</td>
                                </tr>`).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL (${selAlloc.length} PAVs)</td>
                                    <td style="text-align:right;">${tMercQtd.toLocaleString('pt-BR')}</td>
                                    <td style="text-align:right;">${fmtBRL(tMercLiq)}</td>
                                    <td style="text-align:right;color:#059669;">${fmtBRL(tMercLucro)}</td>
                                    <td style="text-align:center;">${fmtPct(tMercPct)}</td>
                                    <td style="text-align:right;">${tOsQtd.toLocaleString('pt-BR')}</td>
                                    <td style="text-align:right;color:#1d4ed8;">${fmtBRL(tOsServ)}</td>
                                    <td style="text-align:right;">${fmtBRL(tOsMerc)}</td>
                                    <td style="text-align:right;color:#cc0000;">${fmtBRL(tOsTotal)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div style="font-size:13px;font-weight:900;color:#0f172a;margin-top:6px;">2. Dimensionamento por Mecânico &amp; Recomendação Técnica</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>PAV / Unidade</th>
                                    <th style="text-align:center;">Ativos</th>
                                    <th style="text-align:center;">Ideal</th>
                                    <th style="text-align:right;">O.S./Mês</th>
                                    <th style="text-align:right;">O.S./Mec.</th>
                                    <th style="text-align:right;">Fat. O.S./Mec.</th>
                                    <th style="text-align:right;">M.O./Mec.</th>
                                    <th style="text-align:center;">Carga</th>
                                    <th style="text-align:center;">Decisão</th>
                                    <th>Motivo Técnico</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${selAlloc.map(r => {
                                    const bCls = r.statusKey === 'need' ? 'red' : (r.statusKey === 'give' ? 'blue' : 'green');
                                    return `<tr>
                                        <td><strong>${esc(r.pav)}</strong></td>
                                        <td style="text-align:center;font-weight:800;">${r.ativos.length}</td>
                                        <td style="text-align:center;font-weight:800;color:#059669;">${r.idealInt}</td>
                                        <td style="text-align:right;">${Math.round(r.osMes)}</td>
                                        <td style="text-align:right;font-weight:700;">${r.osPorMec.toFixed(1).replace('.', ',')}</td>
                                        <td style="text-align:right;font-weight:800;">${fmtBRL0(r.fatOsPorMec)}</td>
                                        <td style="text-align:right;color:#1d4ed8;">${fmtBRL0(r.servPorMec)}</td>
                                        <td style="text-align:center;font-weight:900;">${Math.round(r.cargaPct)}%</td>
                                        <td style="text-align:center;"><span class="rep-badge-print ${bCls}">${esc(r.statusLbl)}</span></td>
                                        <td style="font-size:10.5px;color:#334155;line-height:1.35;">${esc(r.motivo)}</td>
                                    </tr>`;
                                }).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL / BENCHMARK</td>
                                    <td style="text-align:center;">${tMecsAtiv}</td>
                                    <td style="text-align:center;color:#059669;">${tMecsIdeal}</td>
                                    <td style="text-align:right;">${Math.round(tOsQtd / 3)}</td>
                                    <td style="text-align:right;">${benchOsMes.toFixed(1).replace('.', ',')}</td>
                                    <td style="text-align:right;">${fmtBRL0(benchOsValMes)}</td>
                                    <td style="text-align:right;color:#1d4ed8;">${fmtBRL0(benchServMes)}</td>
                                    <td style="text-align:center;">100%</td>
                                    <td style="text-align:center;">Rede</td>
                                    <td style="font-size:10.5px;color:#475569;">Saldo líquido: ${tMecsAtiv - tMecsIdeal} mecânico(s)</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div style="font-size:13px;font-weight:900;color:#0f172a;margin-top:6px;">3. Indicação Estratégica de Realocação (Ordem de Prioridade)</div>
                    ${indPrintHtml}
                </div>`;
            }

            const showQuinz = (execRepTab === 0 && (document.getElementById('chkRepQuinz')?.checked !== false)) || execRepTab === 7;
            if (showQuinz) {
                const mKeyQ = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
                const mDataQ = (DB.osQuinzena && DB.osQuinzena[mKeyQ]) || (DB.osQuinzena && DB.osQuinzena['2026-11']) || null;
                const pObjQ = mDataQ ? (mDataQ[qzPeriod] || mDataQ.full || mDataQ.q1 || mDataQ.q2) : null;
                if (pObjQ) {
                    const isHalfQ = (qzPeriod === 'q1' || qzPeriod === 'q2');
                    const factorQ = isHalfQ ? 0.5 : 1.0;
                    const pLblQ = pObjQ.dtIni && pObjQ.dtFim ? `${pObjQ.dtIni} a ${pObjQ.dtFim}` : (qzPeriod === 'q1' ? '1ª Quinzena (01–15)' : qzPeriod === 'q2' ? '2ª Quinzena (16–31)' : 'Mês Completo');
                    const mNameQ = qzMetric === 'merc' ? 'Total Mercadoria' : (qzMetric === 'serv' ? 'Total Serviço' : 'Valor Total');
                    const tNameQ = qzTechBasis === 'merc' ? 'Total Mercadoria' : (qzTechBasis === 'serv' ? 'Total Serviço' : 'Valor Total');

                    let hitQ = 0, sumOsQ = 0, sumMercQ = 0, sumServQ = 0, sumTotQ = 0;
                    let sumMetaMercQ = 0, sumMetaServQ = 0, sumMetaTotQ = 0;
                    const qRows = rows.map(r => {
                        const pd = (pObjQ.pavs && pObjQ.pavs[r.loja]) || { os: 0, merc: 0, serv: 0, total: 0, techs: {} };
                        const mmM = cRound(getPavOsMeta(r.loja, 'merc') * factorQ);
                        const mmS = cRound(getPavOsMeta(r.loja, 'serv') * factorQ);
                        const mmT = cRound(getPavOsMeta(r.loja, 'total') * factorQ);
                        const realSel = qzMetric === 'merc' ? pd.merc : (qzMetric === 'serv' ? pd.serv : pd.total);
                        const metaSel = qzMetric === 'merc' ? mmM : (qzMetric === 'serv' ? mmS : mmT);
                        const pctSel = metaSel > 0 ? (realSel / metaSel) * 100 : 0;
                        const hit = metaSel > 0 && realSel >= metaSel;
                        if (hit) hitQ++;
                        sumOsQ += pd.os; sumMercQ = cRound(sumMercQ + pd.merc); sumServQ = cRound(sumServQ + pd.serv); sumTotQ = cRound(sumTotQ + pd.total);
                        sumMetaMercQ = cRound(sumMetaMercQ + mmM); sumMetaServQ = cRound(sumMetaServQ + mmS); sumMetaTotQ = cRound(sumMetaTotQ + mmT);
                        return { loja: r.loja, os: pd.os, merc: pd.merc, serv: pd.serv, total: pd.total, mmM, mmS, mmT, pctSel, hit };
                    }).sort((a, b) => b.pctSel - a.pctSel);

                    const pctRedeM = sumMetaMercQ > 0 ? (sumMercQ / sumMetaMercQ) * 100 : 0;
                    const pctRedeS = sumMetaServQ > 0 ? (sumServQ / sumMetaServQ) * 100 : 0;
                    const pctRedeT = sumMetaTotQ > 0 ? (sumTotQ / sumMetaTotQ) * 100 : 0;

                    const techArr = [];
                    Object.entries(pObjQ.pavs || {}).forEach(([pavNm, pd]) => {
                        if (qzTechPav !== 'ALL' && pavNm !== qzTechPav) return;
                        Object.entries(pd.techs || {}).forEach(([tNm, td]) => {
                            const metaMes = getTechMetaVal(pavNm, tNm, qzTechBasis);
                            const metaAlvo = metaMes * factorQ;
                            const realInd = qzTechBasis === 'merc' ? td.merc : (qzTechBasis === 'serv' ? td.serv : td.total);
                            const pctInd = metaAlvo > 0 ? (realInd / metaAlvo) * 100 : 0;
                            const hitInd = metaAlvo > 0 && realInd >= metaAlvo;
                            techArr.push({ nome: tNm, pav: pavNm, os: td.os, serv: td.serv, merc: td.merc, total: td.total, metaMes, metaAlvo, realInd, pctInd, hitInd, hasMeta: metaMes > 0 });
                        });
                    });
                    techArr.sort((a, b) => {
                        if (a.hasMeta && b.hasMeta && b.pctInd !== a.pctInd) return b.pctInd - a.pctInd;
                        return b.realInd - a.realInd || b.os - a.os;
                    });
                    const tWithMeta = techArr.filter(t => t.hasMeta);
                    const tHit = tWithMeta.filter(t => t.hitInd).length;

                    htmlOut += `
                    <div class="rep-sec-block">
                        <div>
                            <div class="rep-doc-title">7. Apuração ${isHalfQ ? 'Quinzenal (50%)' : 'Mês Completo (100%)'} — Total Mercadoria, Total Serviço e Valor Total</div>
                            <div class="rep-doc-sub">Honda Alvorada Motos · Período: ${pLblQ} · Filtro PAV: ${mNameQ} · Filtro Técnicos: ${tNameQ} · Gerado em ${todayStr}</div>
                        </div>
                        <div class="rep-red-rule"></div>
                        <div class="rep-kpi-grid-4">
                            <div class="rep-kpi-card"><small>Total Mercadoria (${isHalfQ ? '50%' : '100%'})</small><strong style="color:#0f172a;">${fmtBRL(sumMercQ)}</strong><span>${pctRedeM.toFixed(1)}% da meta (${fmtBRL(sumMetaMercQ)})</span></div>
                            <div class="rep-kpi-card"><small>Total Serviço (${isHalfQ ? '50%' : '100%'})</small><strong style="color:#1d4ed8;">${fmtBRL(sumServQ)}</strong><span>${pctRedeS.toFixed(1)}% da meta (${fmtBRL(sumMetaServQ)})</span></div>
                            <div class="rep-kpi-card"><small>Valor Total (${sumOsQ} O.S.)</small><strong style="color:#059669;">${fmtBRL(sumTotQ)}</strong><span>${pctRedeT.toFixed(1)}% da meta (${fmtBRL(sumMetaTotQ)})</span></div>
                            <div class="rep-kpi-card"><small>Bateram Meta (${mNameQ})</small><strong style="color:${hitQ > 0 ? '#059669' : '#cc0000'};">${hitQ}/${qRows.length} PAVs · ${tHit}/${tWithMeta.length} Téc.</strong><span>${isHalfQ ? 'Meta Quinzenal = 50% do mês' : 'Meta Mensal = 100%'}</span></div>
                        </div>
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>PAV / Unidade</th>
                                    <th style="text-align:center;">O.S.</th>
                                    <th style="text-align:right;">Real. Merc.</th>
                                    <th style="text-align:right;">Meta Merc.</th>
                                    <th style="text-align:right;">Real. Serv.</th>
                                    <th style="text-align:right;">Meta Serv.</th>
                                    <th style="text-align:right;">Valor Total</th>
                                    <th style="text-align:right;">Meta Total</th>
                                    <th style="text-align:center;">Status (${mNameQ})</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${qRows.map(pr => `<tr>
                                    <td><strong>${pr.loja}</strong></td>
                                    <td style="text-align:center;">${pr.os}</td>
                                    <td style="text-align:right;">${fmtBRL(pr.merc)}</td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(pr.mmM)}</td>
                                    <td style="text-align:right;">${fmtBRL(pr.serv)}</td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(pr.mmS)}</td>
                                    <td style="text-align:right;"><strong>${fmtBRL(pr.total)}</strong></td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(pr.mmT)}</td>
                                    <td style="text-align:center;"><span class="rep-badge-print ${pr.hit ? 'green' : 'red'}">${pr.pctSel.toFixed(1)}% · ${pr.hit ? 'BATEU' : 'NÃO'}</span></td>
                                </tr>`).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL REDE</td>
                                    <td style="text-align:center;">${sumOsQ}</td>
                                    <td style="text-align:right;">${fmtBRL(sumMercQ)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumMetaMercQ)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumServQ)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumMetaServQ)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumTotQ)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumMetaTotQ)}</td>
                                    <td style="text-align:center;"><span class="rep-badge-print ${pctRedeT >= 100 ? 'green' : 'blue'}">${pctRedeT.toFixed(1)}%</span></td>
                                </tr>
                            </tfoot>
                        </table>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:6px;">
                            <div style="font-size:13px;font-weight:900;color:#0f172a;">Mecânicos por PAV &amp; Meta Individual (${qzTechPav === 'ALL' ? 'Todos os PAVs' : qzTechPav} · ${techArr.length} técnicos · Base: ${tNameQ})</div>
                            <select onchange="setQzTechPav(this.value); renderExecReport();" style="height:28px;border:1px solid #cbd5e1;border-radius:8px;padding:0 10px;font-size:11px;font-weight:800;color:#0f172a;background:#f8fafc;cursor:pointer;" class="no-print">
                                <option value="ALL" ${qzTechPav === 'ALL' ? 'selected' : ''}>Todos os PAVs</option>
                                ${rows.map(r => `<option value="${r.loja}" ${qzTechPav === r.loja ? 'selected' : ''}>Puxar: ${r.loja}</option>`).join('')}
                            </select>
                        </div>
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>Pos.</th>
                                    <th>Técnico</th>
                                    <th>PAV</th>
                                    <th style="text-align:center;">O.S.</th>
                                    <th style="text-align:right;">Total Mercadoria</th>
                                    <th style="text-align:right;">Total Serviço</th>
                                    <th style="text-align:right;">Valor Total</th>
                                    <th style="text-align:right;">Meta (${isHalfQ ? '50%' : '100%'})</th>
                                    <th style="text-align:center;">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${techArr.map((t, i) => `<tr>
                                    <td><strong>${i + 1}º</strong></td>
                                    <td><strong>${t.nome}</strong></td>
                                    <td>${t.pav}</td>
                                    <td style="text-align:center;"><strong>${t.os}</strong></td>
                                    <td style="text-align:right;">${fmtBRL(t.merc)}</td>
                                    <td style="text-align:right;">${fmtBRL(t.serv)}</td>
                                    <td style="text-align:right;"><strong>${fmtBRL(t.total)}</strong></td>
                                    <td style="text-align:right;">${t.hasMeta ? fmtBRL(t.metaAlvo) : '—'}</td>
                                    <td style="text-align:center;">${!t.hasMeta ? '<span class="rep-badge-print gray">APOIO</span>' : `<span class="rep-badge-print ${t.hitInd ? 'green' : 'red'}">${t.pctInd.toFixed(1)}% · ${t.hitInd ? 'BATEU' : 'NÃO'}</span>`}</td>
                                </tr>`).join('')}
                            </tbody>
                        </table>
                    </div>`;
                }
            }

            const showBonus = (execRepTab === 0 && (document.getElementById('chkRepBonus')?.checked !== false)) || execRepTab === 8;
            if (showBonus) {
                const mKeyB = bonusMonthKey || (activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth);
                const mLblB = getMonthLabel(mKeyB);
                const bData = computeBonusReportData(mKeyB, bonusBasisMode, bonusFilterMode, bonusPavFilter, bonusPavScope);
                const basisNameB = bonusBasisMode === 'merc' ? 'Peças / Mercadoria' : (bonusBasisMode === 'serv' ? 'Serviços (MO)' : 'Total (Peças + Serviços)');
                const scopeNameB = bonusPavScope === 'geral' ? 'Meta Geral da Loja (Peças Balcão+Oficina + MO)' : 'Apenas O.S. Oficina';
                const filterTitleMap = {
                    any:  'Todas as Metas Batidas (1ª Quinz., 2ª Quinz. ou Meta Geral)',
                    q1:   'Apenas quem bateu a 1ª Quinzena (50%)',
                    q2:   'Apenas quem bateu a 2ª Quinzena (50%)',
                    full: 'Apenas quem bateu a Meta Geral (Mês 100%)',
                    all3: 'Tríplice Coroa — Bateram Todas as 3 Metas (1ª Q + 2ª Q + Geral)'
                };
                const renderHitBadges = (x) => {
                    const arr = [];
                    if (x.hQ1)   arr.push('<span class="rep-badge-print green">✓ 1ª Q</span>');
                    if (x.hQ2)   arr.push('<span class="rep-badge-print green">✓ 2ª Q</span>');
                    if (x.hFull) arr.push('<span class="rep-badge-print blue">★ GERAL</span>');
                    const cntTag = `<span class="rep-badge-print ${x.hitsCount === 3 ? 'green' : 'gray'}" style="margin-left:3px;">${x.hitsCount}/3</span>`;
                    return arr.join(' ') + ' ' + cntTag;
                };
                const cellValPct = (val, pctV, hit) => {
                    const col = hit ? '#059669' : '#64748b';
                    const mark = hit ? '✓ ' : '';
                    return `<div style="font-weight:${hit ? '900' : '600'};color:${col};">${mark}${fmtBRL(val)}</div><div style="font-size:10px;font-weight:800;color:${col};">${pctV.toFixed(1)}%</div>`;
                };

                const sumPavMeta = cRound(bData.pavMatched.reduce((a, x) => a + x.metaMes, 0));
                const sumPavQ1   = cRound(bData.pavMatched.reduce((a, x) => a + x.rQ1, 0));
                const sumPavQ2   = cRound(bData.pavMatched.reduce((a, x) => a + x.rQ2, 0));
                const sumPavFull = cRound(bData.pavMatched.reduce((a, x) => a + x.rFull, 0));

                const sumTecMeta = cRound(bData.techMatched.reduce((a, x) => a + x.metaMes, 0));
                const sumTecQ1   = cRound(bData.techMatched.reduce((a, x) => a + x.rQ1, 0));
                const sumTecQ2   = cRound(bData.techMatched.reduce((a, x) => a + x.rQ2, 0));
                const sumTecFull = cRound(bData.techMatched.reduce((a, x) => a + x.rFull, 0));

                // Tabela consolidada do Faturamento Geral dos 12 Meses (2026) — conferência em centavos
                let yrPec = 0, yrMo = 0, yrTot = 0, yrMeta = 0;
                const monthsSummaryRows = MONTHS.map(m => {
                    const stList = (DB.monthsDB && DB.monthsDB[m.k] && DB.monthsDB[m.k].stores) || [];
                    const rp = cRound(stList.reduce((a, s) => a + cRound(s.realPecas || 0), 0));
                    const rm = cRound(stList.reduce((a, s) => a + cRound(s.realMo || 0), 0));
                    const rt = cRound(rp + rm);
                    const mt = cRound(stList.reduce((a, s) => a + cRound(s.metaPecas || 0) + cRound(s.metaMo || 0), 0));
                    const pc = mt > 0 ? (rt / mt) * 100 : 0;
                    yrPec  = cRound(yrPec + rp);
                    yrMo   = cRound(yrMo + rm);
                    yrTot  = cRound(yrTot + rt);
                    yrMeta = cRound(yrMeta + mt);
                    return { k: m.k, lbl: m.lbl, rp, rm, rt, mt, pc, isCur: m.k === mKeyB };
                });
                const yrPct = yrMeta > 0 ? (yrTot / yrMeta) * 100 : 0;

                htmlOut += `
                <div class="rep-sec-block">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                        <div>
                            <div class="rep-doc-title">ALVORADA MOTOS — Folha de Metas Batidas &amp; Conferência de Bônus (${esc(mLblB)})</div>
                            <div class="rep-doc-sub">Escopo PAVs: <strong>${scopeNameB}</strong> · Filtro: <strong>${filterTitleMap[bonusFilterMode] || filterTitleMap.any}</strong> · Base: <strong>${basisNameB}</strong> · Emitido em ${todayStr}</div>
                        </div>
                    </div>
                    <div class="rep-red-rule"></div>

                    <div class="rep-bonus-bar no-print">
                        <div class="rep-bonus-pills">
                            <button type="button" class="rep-bonus-pill ${bonusFilterMode === 'any' ? 'on' : ''}" onclick="setBonusFilterMode('any')">Todas Batidas (Q1 / Q2 / Geral)</button>
                            <button type="button" class="rep-bonus-pill ${bonusFilterMode === 'q1' ? 'on' : ''}" onclick="setBonusFilterMode('q1')">1ª Quinzena (50%)</button>
                            <button type="button" class="rep-bonus-pill ${bonusFilterMode === 'q2' ? 'on' : ''}" onclick="setBonusFilterMode('q2')">2ª Quinzena (50%)</button>
                            <button type="button" class="rep-bonus-pill ${bonusFilterMode === 'full' ? 'on' : ''}" onclick="setBonusFilterMode('full')">Meta Geral (100%)</button>
                            <button type="button" class="rep-bonus-pill ${bonusFilterMode === 'all3' ? 'on' : ''}" onclick="setBonusFilterMode('all3')">Bateram Todas (3/3)</button>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <select onchange="setBonusMonthKey(this.value)" style="height:28px;border:1px solid #cbd5e1;border-radius:8px;padding:0 9px;font-size:11px;font-weight:800;color:#0f172a;background:#ffffff;cursor:pointer;" title="Escolher mês de apuração do bônus">
                                ${MONTHS.map(m => `<option value="${m.k}" ${mKeyB === m.k ? 'selected' : ''}>${esc(m.lbl)}</option>`).join('')}
                            </select>
                            <select onchange="setBonusPavScope(this.value)" style="height:28px;border:1px solid #059669;border-radius:8px;padding:0 9px;font-size:11px;font-weight:800;color:#065f46;background:#ecfdf5;cursor:pointer;" title="Escolher base de cálculo dos PAVs">
                                <option value="geral" ${bonusPavScope === 'geral' ? 'selected' : ''}>PAVs: Meta Geral Loja (Peças+MO)</option>
                                <option value="oficina" ${bonusPavScope === 'oficina' ? 'selected' : ''}>PAVs: Apenas O.S. Oficina</option>
                            </select>
                            <select onchange="setBonusBasisMode(this.value)" style="height:28px;border:1px solid #cbd5e1;border-radius:8px;padding:0 9px;font-size:11px;font-weight:800;color:#0f172a;background:#ffffff;cursor:pointer;">
                                <option value="total" ${bonusBasisMode === 'total' ? 'selected' : ''}>Base: Total (Peças+MO)</option>
                                <option value="merc" ${bonusBasisMode === 'merc' ? 'selected' : ''}>Base: Peças</option>
                                <option value="serv" ${bonusBasisMode === 'serv' ? 'selected' : ''}>Base: Serviços (MO)</option>
                            </select>
                            <select onchange="setBonusPavFilter(this.value)" style="height:28px;border:1px solid #cbd5e1;border-radius:8px;padding:0 9px;font-size:11px;font-weight:800;color:#0f172a;background:#ffffff;cursor:pointer;">
                                <option value="ALL" ${bonusPavFilter === 'ALL' ? 'selected' : ''}>Todos os PAVs</option>
                                ${rows.map(r => `<option value="${esc(r.loja)}" ${bonusPavFilter === r.loja ? 'selected' : ''}>${esc(r.loja)}</option>`).join('')}
                            </select>
                            <button type="button" class="rep-act-btn green" style="height:28px;" onclick="exportBonusExcel()"><i class="fa-solid fa-file-excel"></i> Excel Bônus</button>
                            <button type="button" class="rep-act-btn red" style="height:28px;" onclick="printExecReport()"><i class="fa-solid fa-print"></i> Imprimir Folha</button>
                        </div>
                    </div>

                    <div class="rep-kpi-grid-4">
                        <div class="rep-kpi-card">
                            <small>Bateram 1ª Quinzena (50%)</small>
                            <strong style="color:#059669;">${bData.counts.pavQ1} PAV(s) · ${bData.counts.techQ1} Téc.</strong>
                            <span>Período 01 a 15 · Meta 50%</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Bateram 2ª Quinzena (50%)</small>
                            <strong style="color:#059669;">${bData.counts.pavQ2} PAV(s) · ${bData.counts.techQ2} Téc.</strong>
                            <span>Período 16 a 30/31 · Meta 50%</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Bateram Meta Geral (100%)</small>
                            <strong style="color:#1d4ed8;">${bData.counts.pavFull} PAV(s) · ${bData.counts.techFull} Téc.</strong>
                            <span>Fechamento mensal completo</span>
                        </div>
                        <div class="rep-kpi-card">
                            <small>Aptos no Filtro Atual</small>
                            <strong style="color:#cc0000;">${bData.pavMatched.length} PAV(s) · ${bData.techMatched.length} Téc.</strong>
                            <span>Tríplice (3/3): ${bData.counts.pavAll3} PAV · ${bData.counts.techAll3} Téc.</span>
                        </div>
                    </div>

                    <div style="font-size:13.5px;font-weight:900;color:#0f172a;margin-top:2px;">1. PAVs / Unidades com Metas Batidas (${bData.pavMatched.length} unidade(s) · ${bonusPavScope === 'geral' ? 'Meta Geral Loja' : 'O.S. Oficina'})</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>PAV / Unidade</th>
                                    <th style="text-align:right;">Meta Mês (100%)</th>
                                    <th style="text-align:right;">1ª Quinz. (50%)</th>
                                    <th style="text-align:right;">2ª Quinz. (50%)</th>
                                    <th style="text-align:right;">Meta Geral (100%)</th>
                                    <th style="text-align:center;">Metas Batidas</th>
                                    <th style="text-align:center;width:86px;">Conferência</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${bData.pavMatched.length ? bData.pavMatched.map(p => `<tr>
                                    <td><strong>${esc(p.pav)}</strong></td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(p.metaMes)}<div style="font-size:9.5px;color:#64748b;">50%: ${fmtBRL(p.metaHalf)}</div></td>
                                    <td style="text-align:right;">${cellValPct(p.rQ1, p.pctQ1, p.hQ1)}</td>
                                    <td style="text-align:right;">${cellValPct(p.rQ2, p.pctQ2, p.hQ2)}</td>
                                    <td style="text-align:right;">${cellValPct(p.rFull, p.pctFull, p.hFull)}</td>
                                    <td style="text-align:center;">${renderHitBadges(p)}</td>
                                    <td style="text-align:center;color:#94a3b8;">[ &nbsp;&nbsp;&nbsp; ] Pago</td>
                                </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;padding:16px;color:#64748b;">Nenhum PAV atingiu o critério selecionado neste filtro.</td></tr>'}
                            </tbody>
                            ${bData.pavMatched.length ? `<tfoot>
                                <tr>
                                    <td>TOTAL PAVs LISTADOS (${bData.pavMatched.length})</td>
                                    <td style="text-align:right;">${fmtBRL(sumPavMeta)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumPavQ1)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumPavQ2)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumPavFull)}</td>
                                    <td colspan="2" style="text-align:center;">Base: ${basisNameB}</td>
                                </tr>
                            </tfoot>` : ''}
                        </table>
                    </div>

                    <div style="font-size:13.5px;font-weight:900;color:#0f172a;margin-top:6px;">2. Técnicos / Mecânicos com Metas Batidas (${bData.techMatched.length} colaborador(es) · Base O.S. por Técnico)</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Técnico / Mecânico</th>
                                    <th>PAV</th>
                                    <th style="text-align:right;">Meta Mês (100%)</th>
                                    <th style="text-align:right;">1ª Quinz. (50%)</th>
                                    <th style="text-align:right;">2ª Quinz. (50%)</th>
                                    <th style="text-align:right;">Meta Geral (100%)</th>
                                    <th style="text-align:center;">Metas Batidas</th>
                                    <th style="text-align:center;width:96px;">PGTO / Visto</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${bData.techMatched.length ? bData.techMatched.map((t, i) => `<tr>
                                    <td><strong>${i + 1}º</strong></td>
                                    <td><strong>${esc(t.nome)}</strong></td>
                                    <td>${esc(t.pav)}</td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(t.metaMes)}<div style="font-size:9.5px;color:#64748b;">50%: ${fmtBRL(t.metaHalf)}</div></td>
                                    <td style="text-align:right;">${cellValPct(t.rQ1, t.pctQ1, t.hQ1)}</td>
                                    <td style="text-align:right;">${cellValPct(t.rQ2, t.pctQ2, t.hQ2)}</td>
                                    <td style="text-align:right;">${cellValPct(t.rFull, t.pctFull, t.hFull)}</td>
                                    <td style="text-align:center;">${renderHitBadges(t)}</td>
                                    <td style="text-align:center;color:#94a3b8;">[ &nbsp;&nbsp;&nbsp; ] Pago</td>
                                </tr>`).join('') : '<tr><td colspan="9" style="text-align:center;padding:16px;color:#64748b;">Nenhum técnico atingiu o critério selecionado neste filtro.</td></tr>'}
                            </tbody>
                            ${bData.techMatched.length ? `<tfoot>
                                <tr>
                                    <td colspan="3">TOTAL TÉCNICOS LISTADOS (${bData.techMatched.length})</td>
                                    <td style="text-align:right;">${fmtBRL(sumTecMeta)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumTecQ1)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumTecQ2)}</td>
                                    <td style="text-align:right;">${fmtBRL(sumTecFull)}</td>
                                    <td colspan="2" style="text-align:center;">Base: ${basisNameB}</td>
                                </tr>
                            </tfoot>` : ''}
                        </table>
                    </div>

                    <div style="font-size:13.5px;font-weight:900;color:#0f172a;margin-top:8px;">3. Faturamento Geral Consolidado por Mês — 2026 (9 PAVs · Auditoria R$ 0,00)</div>
                    <div style="overflow-x:auto;">
                        <table class="rep-table">
                            <thead>
                                <tr>
                                    <th>Competência</th>
                                    <th style="text-align:right;">Realizado Peças</th>
                                    <th style="text-align:right;">Realizado Serviços (MO)</th>
                                    <th style="text-align:right;">Faturamento Geral</th>
                                    <th style="text-align:right;">Meta Geral</th>
                                    <th style="text-align:center;">% Atingido</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${monthsSummaryRows.map(m => `<tr style="${m.isCur ? 'background:#fef2f2;font-weight:900;' : ''}">
                                    <td><strong>${esc(m.lbl)}</strong>${m.isCur ? ' <span class="rep-badge-print red">MÊS ATIVO</span>' : ''}</td>
                                    <td style="text-align:right;">${fmtBRL(m.rp)}</td>
                                    <td style="text-align:right;">${fmtBRL(m.rm)}</td>
                                    <td style="text-align:right;font-weight:900;">${fmtBRL(m.rt)}</td>
                                    <td style="text-align:right;color:#475569;">${fmtBRL(m.mt)}</td>
                                    <td style="text-align:center;"><span class="rep-badge-print ${m.pc >= 100 ? 'green' : (m.pc >= 80 ? 'blue' : 'gray')}">${m.pc.toFixed(1)}%</span></td>
                                </tr>`).join('')}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td>TOTAL ANUAL 2026 (12 MESES)</td>
                                    <td style="text-align:right;">${fmtBRL(yrPec)}</td>
                                    <td style="text-align:right;">${fmtBRL(yrMo)}</td>
                                    <td style="text-align:right;">${fmtBRL(yrTot)}</td>
                                    <td style="text-align:right;">${fmtBRL(yrMeta)}</td>
                                    <td style="text-align:center;">${yrPct.toFixed(1)}%</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="rep-bonus-sign-grid">
                        <div class="rep-bonus-sign-box">Alexandre<small>Gerência Pós-Vendas</small></div>
                        <div class="rep-bonus-sign-box">Lucival Lourenço<small>Supervisão de Oficina</small></div>
                        <div class="rep-bonus-sign-box">Emerson<small>Chefia de Oficina</small></div>
                        <div class="rep-bonus-sign-box">RH / Financeiro<small>Conferência de Pagamento</small></div>
                    </div>
                </div>`;
            }

            if (!htmlOut) {
                htmlOut = `<div style="text-align:center;padding:36px;color:#64748b;font-weight:700;">Marque pelo menos uma seção acima para gerar o relatório.</div>`;
            }

            document.getElementById('execReportBody').innerHTML = htmlOut;
        };


        window.toggleRepAllocPav = function (pav) {
            if (!window.__repAllocPavs) window.__repAllocPavs = new Set();
            if (window.__repAllocPavs.has(pav)) window.__repAllocPavs.delete(pav);
            else window.__repAllocPavs.add(pav);
            renderExecReport();
        };

        window.toggleRepPasteBox = function () {
            const box = document.getElementById('repPasteBox');
            if (box) box.classList.toggle('open');
        };

        window.restoreAttachedTablesBase = function () {
            ALLOC_BASE = JSON.parse(document.getElementById('embeddedAlloc').textContent);
            try {
                const savedU = JSON.parse(localStorage.getItem('alvorada_alloc_units_v1') || 'null');
                if (Array.isArray(savedU) && savedU.length > 0) ALLOC_BASE.units = savedU;
            } catch (e) {}
            ALLOC_MECS = JSON.parse(JSON.stringify(ALLOC_BASE.mechanics));
            try { localStorage.removeItem('alvorada_alloc_units_v1'); } catch (e) {}
            saveAlocacao();
            window.__repAllocPavsInit = false;
            renderAlocacao();
            renderExecReport();
            toast('Base anexada restaurada', 'Dados oficiais das 8 tabelas (01/09/2026 a 30/11/2026) carregados.');
        };

        window.applyPastedTablesToReport = function () {
            const raw = (document.getElementById('repPasteTextarea')?.value || '').trim();
            if (!raw) { toast('Campo vazio', 'Cole os dados da tabela antes de aplicar.'); return; }
            const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
            let updated = 0;
            lines.forEach(line => {
                const sep = line.includes('\t') ? '\t' : (line.includes(';') ? ';' : ',');
                const cols = line.split(sep).map(c => c.trim());
                if (cols.length < 5) return;
                const pavName = resolveStore(cols[0]);
                if (!pavName) return;
                const u = ALLOC_BASE.units.find(x => x.pav === pavName);
                if (!u) return;
                u.hasTrimestre = true;
                u.mercQtd   = Math.round(parseNum(cols[1])) || u.mercQtd;
                u.mercLiq   = parseNum(cols[2]) || u.mercLiq;
                u.mercLucro = parseNum(cols[3]) || u.mercLucro;
                u.mercPctLucro = u.mercLiq > 0 ? Number(((u.mercLucro * 100) / u.mercLiq).toFixed(2)) : u.mercPctLucro;
                u.osQtd     = Math.round(parseNum(cols[4])) || u.osQtd;
                if (cols[5] !== undefined) u.osServ  = parseNum(cols[5]);
                if (cols[6] !== undefined) u.osMerc  = parseNum(cols[6]);
                if (cols[7] !== undefined) u.osTotal = parseNum(cols[7]);
                else u.osTotal = (u.osServ || 0) + (u.osMerc || 0);
                updated++;
            });
            if (!updated) {
                toast('Nenhuma linha reconhecida', 'Verifique se a 1ª coluna contém o nome do PAV (ex.: MATRIZ, COHAB, MAIOBÃO).');
                return;
            }
            try { localStorage.setItem('alvorada_alloc_units_v1', JSON.stringify(ALLOC_BASE.units)); } catch (e) {}
            window.__repAllocPavsInit = false;
            toggleRepPasteBox();
            renderAlocacao();
            renderExecReport();
            toast('Tabelas aplicadas!', `${updated} unidade(s) atualizadas no Relatório Visual e no Kanban.`);
        };

        window.handleAllocTablesUpload = function (input) {
            const file = input.files && input.files[0];
            if (!file || typeof XLSX === 'undefined') return;
            const reader = new FileReader();
            reader.onload = function (e) {
                try {
                    const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
                    const ws = wb.Sheets[wb.SheetNames[0]];
                    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                    let hIdx = -1;
                    for (let i = 0; i < Math.min(15, rows.length); i++) {
                        const j = rows[i].map(normHeaderStr).join('|');
                        if (j.includes('PAV') || j.includes('UNIDADE') || j.includes('LOJA') || j.includes('EMPRESA')) {
                            hIdx = i; break;
                        }
                    }
                    if (hIdx < 0) { toast('Planilha não reconhecida', 'Inclua uma coluna PAV/Unidade e colunas de Mercadorias/O.S./Serviços.'); return; }
                    const hdrs = rows[hIdx].map(normHeaderStr);
                    const iPav  = hdrs.findIndex(h => h.includes('PAV') || h.includes('UNIDADE') || h.includes('LOJA') || h.includes('EMPRESA'));
                    const iMQtd = hdrs.findIndex(h => h.includes('QTD') && h.includes('MERC'));
                    const iMLiq = hdrs.findIndex(h => (h.includes('MERC') && (h.includes('LIQ') || h.includes('VENDA'))) || h === 'MERCADORIAS');
                    const iMLuc = hdrs.findIndex(h => h.includes('LUCRO') && !h.includes('%') && !h.includes('PERC'));
                    const iOsQ  = hdrs.findIndex(h => (h.includes('QTD') && h.includes('OS')) || h === 'OS' || h.includes('OS TRIM'));
                    const iServ = hdrs.findIndex(h => h.includes('SERVIC') || h.includes('MO'));
                    const iOsM  = hdrs.findIndex(h => h.includes('MERC') && h.includes('OS'));
                    const iOsT  = hdrs.findIndex(h => h.includes('TOTAL') && h.includes('OS'));

                    let updated = 0;
                    for (let r = hIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        const pavName = resolveStore(row[iPav]);
                        if (!pavName) continue;
                        const u = ALLOC_BASE.units.find(x => x.pav === pavName);
                        if (!u) continue;
                        u.hasTrimestre = true;
                        if (iMQtd >= 0) u.mercQtd = Math.round(parseNum(row[iMQtd]));
                        if (iMLiq >= 0) u.mercLiq = parseNum(row[iMLiq]);
                        if (iMLuc >= 0) u.mercLucro = parseNum(row[iMLuc]);
                        if (u.mercLiq > 0 && u.mercLucro > 0) u.mercPctLucro = Number(((u.mercLucro * 100) / u.mercLiq).toFixed(2));
                        if (iOsQ  >= 0) u.osQtd = Math.round(parseNum(row[iOsQ]));
                        if (iServ >= 0) u.osServ = parseNum(row[iServ]);
                        if (iOsM  >= 0) u.osMerc = parseNum(row[iOsM]);
                        if (iOsT  >= 0) u.osTotal = parseNum(row[iOsT]);
                        else if (iServ >= 0 || iOsM >= 0) u.osTotal = (u.osServ || 0) + (u.osMerc || 0);
                        updated++;
                    }
                    if (!updated) { toast('Nenhum PAV atualizado', 'Confira os nomes das unidades na planilha.'); return; }
                    try { localStorage.setItem('alvorada_alloc_units_v1', JSON.stringify(ALLOC_BASE.units)); } catch (e2) {}
                    window.__repAllocPavsInit = false;
                    renderAlocacao();
                    renderExecReport();
                    toast('Tabelas importadas!', `${updated} PAV(s) carregados de ${file.name} para o Relatório Visual.`);
                } catch (err) {
                    toast('Erro ao ler planilha', err.message || 'Formato inválido.');
                } finally {
                    input.value = '';
                }
            };
            reader.readAsArrayBuffer(file);
        };

        window.printExecReport = function () {
            document.body.classList.add('printing-report');
            window.print();
            setTimeout(() => document.body.classList.remove('printing-report'), 400);
        };

        window.exportFullReportExcel = function () {
            if (typeof XLSX === 'undefined') return;
            const { rows, sum } = getProcessed();
            const wb = XLSX.utils.book_new();

            const aoaKpi = [
                ['UNIDADE', 'META TOTAL', 'REALIZADO TOTAL', '% ATING.', 'META PEÇAS', 'REAL. PEÇAS', '% PEÇAS', 'META SERVIÇOS', 'REAL. SERVIÇOS', '% MO', 'META/DIA', 'FALTA P/ META'],
                ...rows.map(r => [r.loja, r.metaTotal, r.realTotal, Number(r.atingTotal.toFixed(2)), r.metaPecas, r.realPecas, Number(r.atingPecas.toFixed(2)), r.metaMo, r.realMo, Number(r.atingMo.toFixed(2)), Number(r.metaDia.toFixed(2)), r.gapTotal]),
                ['TOTAL REDE', sum.mt, Number(sum.rt.toFixed(2)), Number(sum.ating.toFixed(2)), sum.mp, Number(sum.rp.toFixed(2)), Number(sum.atingPecas.toFixed(2)), sum.mm, Number(sum.rm.toFixed(2)), Number(sum.atingMo.toFixed(2)), Number(sum.metaDia.toFixed(2)), Number(sum.gap.toFixed(2))]
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaKpi), 'KPIs_Chave');

            const aoaAg = [
                ['PAV / OFICINA', 'META AG.', 'AGENDADOS', 'COMPARECERAM', 'FALTAS', '% COMPAR.', 'VALOR AGEND. (R$)', 'TOTAL OS MÊS', '% COBERTURA OS', 'TICKET MÉDIO OS'],
                ...rows.map(r => {
                    const ag = r.ag || {};
                    const flt = Math.max(0, (ag.agend || 0) - (ag.compar || 0));
                    const cp = pct(ag.compar || 0, ag.agend || 0);
                    const cob = Math.min(100, pct(ag.compar || 0, ag.os || 0));
                    const tk = (ag.os || 0) > 0 ? r.realTotal / ag.os : 0;
                    return [r.loja, ag.metaAg || 0, ag.agend || 0, ag.compar || 0, flt, Number(cp.toFixed(2)), ag.valorAg || 0, ag.os || 0, Number(cob.toFixed(2)), Number(tk.toFixed(2))];
                })
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaAg), 'Agendamentos');

            const allStaff = Object.entries(ORG).flatMap(([u, arr]) => (arr || []).map(m => [u, m.setor, m.nome, m.cargo, m.status || 'Ativo', m.folga || '', m.horario || '', m.whatsapp || '']));
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['UNIDADE', 'SETOR', 'COLABORADOR', 'CARGO', 'SITUAÇÃO', 'FOLGA', 'HORÁRIO', 'WHATSAPP'], ...allStaff]), 'Organograma');

            const aoaEsc = [
                ['Nº', 'COLABORADOR', 'CARGO', 'FOLGA SEMANAL', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM', 'HORÁRIO'],
                ...ESCALA.map(e => [e.id, e.nome, e.cargo, e.folgaSemanal, e.dias.seg, e.dias.ter, e.dias.qua, e.dias.qui, e.dias.sex, e.dias.sab, e.dias.dom, e.horario])
            ];
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaEsc), 'Escala_Oficina');

            if (typeof computeAllocationAnalysis === 'function') {
                const { results } = computeAllocationAnalysis();
                const aoa3M = [
                    ['PAV / UNIDADE', 'QTD MERC.', 'MERCADORIAS LIQ. (R$)', 'LUCRO MERC. (R$)', '% LUCRO', 'QTD OS (3M)', 'VALOR SERVICO (R$)', 'MERC. EM OS (R$)', 'TOTAL OS (R$)', 'MEC. ATIVOS', 'IDEAL', 'CARGA %', 'DECISAO'],
                    ...results.filter(r => r.hasTrimestre).map(r => [r.pav, r.mercQtd, r.mercLiq, r.mercLucro, r.mercPctLucro, r.osQtd, r.osServ, r.osMerc, r.osTotal, r.ativos.length, r.idealInt, Math.round(r.cargaPct) + '%', r.statusLbl])
                ];
                XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa3M), 'Tabelas_3M_Realocacao');
            }
            XLSX.writeFile(wb, `Relatorio_Completo_Honda_Alvorada_${activeMonth}.xlsx`);
            toast('Relatório Excel exportado', 'Arquivo completo (KPIs, Agendamentos, Organograma e Escala) baixado.');
        };


        // ==================== MOTOR DE MOVIMENTO FLUIDO (BARRAS + NÚMEROS · 60FPS SEMPRE VISÍVEL) ====================
        const MOTION_REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const activeNumJobs = new Map();
        const prevNumCache = new Map();
        let numRafId = null;

        function parseNumTokens(text) {
            const regex = /(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?/g;
            const tokens = [];
            let lastIdx = 0;
            let m;
            while ((m = regex.exec(text)) !== null) {
                const raw = m[0];
                const before = text.slice(Math.max(0, m.index - 2), m.index);
                const after = text.slice(m.index + raw.length, m.index + raw.length + 2);
                const isOrdinal = /^[ºª°]/.test(after);
                const isTimeOrDate = before.includes(':') || after.startsWith(':') || before.includes('/') || after.startsWith('/');
                const isYear = raw === '2026' || raw === '2025' || raw === '2027';
                if (isOrdinal || isTimeOrDate || isYear) continue;

                const hasComma = raw.includes(',');
                const decimals = hasComma ? raw.split(',')[1].length : 0;
                const hasDots = raw.includes('.');
                const val = parseFloat(raw.replace(/\./g, '').replace(',', '.'));
                if (isNaN(val)) continue;
                tokens.push({
                    prefix: text.slice(lastIdx, m.index),
                    val,
                    decimals,
                    useThousands: hasDots || val >= 1000
                });
                lastIdx = m.index + raw.length;
            }
            if (!tokens.length) return null;
            return { tokens, suffix: text.slice(lastIdx), fullText: text };
        }

        function formatNumToken(val, decimals, useThousands) {
            if (useThousands) {
                return Number(val).toLocaleString('pt-BR', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals
                });
            }
            return decimals > 0
                ? Number(val).toFixed(decimals).replace('.', ',')
                : String(Math.round(val));
        }

        function tickAllNumberJobs(now) {
            let pending = 0;
            activeNumJobs.forEach((job, el) => {
                if (!el || !el.isConnected) {
                    activeNumJobs.delete(el);
                    return;
                }
                const elapsed = now - job.startTime;
                if (elapsed < 0) {
                    pending++;
                    return;
                }
                const progress = Math.min(1, elapsed / job.duration);
                const eased = 1 - Math.pow(1 - progress, 4);

                if (progress >= 1) {
                    el.textContent = job.parsed.fullText;
                    el.classList.remove('num-animating');
                    if (job.cacheKey) prevNumCache.set(job.cacheKey, job.parsed.tokens.map(t => t.val));
                    activeNumJobs.delete(el);
                } else {
                    let out = '';
                    for (let i = 0; i < job.parsed.tokens.length; i++) {
                        const tk = job.parsed.tokens[i];
                        const fromV = job.fromVals[i] || 0;
                        const curV = fromV + (tk.val - fromV) * eased;
                        out += tk.prefix + formatNumToken(curV, tk.decimals, tk.useThousands);
                    }
                    out += job.parsed.suffix;
                    el.textContent = out;
                    pending++;
                }
            });
            if (pending > 0) {
                numRafId = requestAnimationFrame(tickAllNumberJobs);
            } else {
                numRafId = null;
            }
        }

        function animateNumericElement(el, delayMs, durationMs) {
            if (!el || MOTION_REDUCED) return;
            if (el.children && el.children.length > 0) return;
            const text = (el.textContent || '').trim();
            if (!text || !/\d/.test(text)) return;
            const parsed = parseNumTokens(text);
            if (!parsed) return;

            const cacheKey = el.id ? ('id:' + el.id) : null;
            let fromVals;
            if (cacheKey && prevNumCache.has(cacheKey)) {
                const prev = prevNumCache.get(cacheKey);
                if (prev.length === parsed.tokens.length) {
                    const same = prev.every((v, i) => Math.abs(v - parsed.tokens[i].val) < 0.001);
                    if (same) return;
                    fromVals = prev;
                } else {
                    fromVals = parsed.tokens.map(() => 0);
                }
            } else {
                fromVals = parsed.tokens.map(() => 0);
            }

            el.classList.add('num-animating');
            const now = performance.now();
            activeNumJobs.set(el, {
                parsed,
                fromVals,
                startTime: now + (delayMs || 0),
                duration: durationMs || 520,
                cacheKey
            });

            if (!numRafId) {
                numRafId = requestAnimationFrame(tickAllNumberJobs);
            }
        }

        function triggerFluidMotion(containerEl) {
            const root = containerEl || document.querySelector('.view-section.active') || document;
            if (!root) return;

            const bars = root.querySelectorAll('.cat-fill, .rb-fill, .podium-prog-fill, .rep-macro-bar span, .stacked-seg');
            const items = root.querySelectorAll('.cat-bar-item');

            // 1. Garante que barras e cartões estejam sempre 100% visíveis e animados com fluidez no notebook e no celular
            bars.forEach((b, idx) => {
                const delay = Math.min(260, idx * 18);
                b.style.setProperty('--bar-delay', delay + 'ms');
                b.classList.remove('bar-anim-pending');
                b.classList.remove('bar-anim-ready');
                b.style.transform = 'scaleX(0.12)';
                b.style.opacity = '1';
            });

            items.forEach((it, idx) => {
                const delay = Math.min(180, idx * 16);
                it.style.setProperty('--item-delay', delay + 'ms');
                it.classList.remove('motion-enter');
                it.classList.remove('motion-entered');
                it.style.opacity = '1';
                it.style.transform = 'translateY(6px)';
            });

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    bars.forEach(b => {
                        b.style.transition = 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)';
                        b.style.transform = 'scaleX(1)';
                        b.classList.add('bar-anim-ready');
                    });
                    items.forEach(it => {
                        it.style.transition = 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease';
                        it.style.transform = 'translateY(0)';
                        it.style.opacity = '1';
                        it.classList.add('motion-entered');
                    });
                });
            });

            // 2. Anima todos os valores numéricos em 60fps sem travar nem deixar zerado
            const valSelectors = [
                '.ik-val', '.ik-val span', '.ik-badge',
                '.card-big-num', '.ring-pct',
                '.rev-mini-box strong', '.ring-stat-mini strong',
                '.rb-head span:last-child', '.rb-sub span', '#ovRingFoot',
                '.anim-num-tok',
                '.rep-macro-val', '.rep-macro-sub', '.rep-macro-top .status-chip',
                '.podium-kpi-cell strong', '.podium-card .tnum',
                '.unit-metrics strong', '.unit-team-pill',
                '.kb-card-val', '.kb-col-sum', '.kb-col-cnt',
                '.donut-center strong', '.dl-item strong',
                '.rank-table tbody td', '.rank-table tfoot td'
            ].join(', ');

            const candidates = root.querySelectorAll(valSelectors);
            let countIdx = 0;
            candidates.forEach(el => {
                if (!el || (el.children && el.children.length > 0)) return;
                const d = Math.min(200, countIdx * 10);
                animateNumericElement(el, d, 560);
                countIdx++;
            });

            // Garantia de fechamento em qualquer máquina/navegador
            setTimeout(() => {
                activeNumJobs.forEach((job, el) => {
                    if (el && el.isConnected && job && job.parsed) {
                        el.textContent = job.parsed.fullText;
                        el.classList.remove('num-animating');
                        if (job.cacheKey) prevNumCache.set(job.cacheKey, job.parsed.tokens.map(t => t.val));
                    }
                });
                activeNumJobs.clear();
                bars.forEach(b => {
                    if (b && b.isConnected) b.style.transform = 'scaleX(1)';
                });
                items.forEach(it => {
                    if (it && it.isConnected) {
                        it.style.transform = 'translateY(0)';
                        it.style.opacity = '1';
                    }
                });
            }, 950);
        }

        function renderAll() {
            if (activeView === 'overview') renderOverview();
            else if (activeView === 'pipeline') renderPipeline();
            else if (activeView === 'units') renderUnits();
            else if (activeView === 'agenda') renderAgenda();
            else if (activeView === 'financeiro') renderFinanceiro();
            else if (activeView === 'relatorios') renderRelatorios();
            else if (activeView === 'escala') renderEscala();
            else if (activeView === 'kpis') renderKpisCockpit();
            else if (activeView === 'comp') renderCompAndHall();
            else if (activeView === 'mercadorias') renderMercadorias();
            else if (activeView === 'estoque') renderEstoque();
            else if (activeView === 'alocacao') renderAlocacao();
            else if (activeView === 'trimestre') renderTrimestre();
            triggerFluidMotion(document.getElementById('view-' + activeView));
        }

        // ==================== IMPORTAÇÃO & EXPORTAÇÃO EXCEL ====================
        function parseNum(v) {
            if (typeof v === 'number') return isNaN(v) ? 0 : v;
            let s = String(v || '').trim();
            if (!s) return 0;
            let isNeg = false;
            if (s.startsWith('(') && s.endsWith(')')) { isNeg = true; s = s.slice(1, -1); }
            s = s.replace(/R\$\s?/gi, '').replace(/\s+/g, '');
            if (s.startsWith('-')) { isNeg = true; s = s.slice(1); }
            if (!s) return 0;
            const hasComma = s.includes(',');
            const hasDot = s.includes('.');
            if (hasComma && hasDot) {
                // Ex.: 1.450,50 (BR) vs 1,450.50 (US)
                if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
                    s = s.replace(/\./g, '').replace(',', '.');
                } else {
                    s = s.replace(/,/g, '');
                }
            } else if (hasComma) {
                s = s.replace(',', '.');
            } else if (hasDot) {
                // Se tiver múltiplos pontos (1.234.567) é milhar; se tiver 1 ponto com 1-2 casas (1450.50) é decimal
                const dotParts = s.split('.');
                if (dotParts.length > 2) {
                    s = s.replace(/\./g, '');
                } else if (dotParts.length === 2 && dotParts[1].length === 3 && dotParts[0].replace(/[^\d]/g, '').length <= 3) {
                    // Ex.: "1.500" -> 1500
                    s = s.replace(/\./g, '');
                }
            }
            s = s.replace(/[^\d.-]/g, '');
            const n = parseFloat(s);
            if (isNaN(n)) return 0;
            return isNeg ? -Math.abs(n) : n;
        }
        function resolveStore(raw) {
            const c = String(raw || '').trim().toUpperCase();
            if (!c) return null;
            if (EMP_MAP[c]) return EMP_MAP[c];
            const noA = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
            if (EMP_MAP[noA]) return EMP_MAP[noA];
            const entries = Object.entries(EMP_MAP).sort((a, b) => b[0].length - a[0].length);
            for (const [k, v] of entries) {
                const kNoA = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (c.startsWith(k) || noA.startsWith(kNoA)) return v;
            }
            for (const [k, v] of entries) {
                const kNoA = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (kNoA.length >= 4) {
                    if (noA.includes(kNoA)) return v;
                } else {
                    const rx = new RegExp('(^|[^A-Z0-9])' + kNoA.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^A-Z0-9]|$)');
                    if (rx.test(noA)) return v;
                }
            }
            if (noA.includes('SAO LUIS') || noA.includes('MATRIZ')) return 'MATRIZ';
            if (noA.includes('PACO DO LUMIAR') || noA.includes('MAIOBAO')) return 'MAIOBÃO';
            if (noA.includes('CIDADE OP')) return 'CIDADE OPERARIA';
            return null;
        }

        function normHeaderStr(v) {
            return String(v || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        }


        function resolveLocalToUnit(rawLocal) {
            const raw = String(rawLocal || '').trim();
            const n = normHeaderStr(raw);
            if (!n || n.includes('FERIAS') || n.includes('AFAST')) return { unit: null, setor: null, isFerias: n.includes('FERIAS') || n.includes('AFAST') };
            if (n === 'CO' || n.includes('CIDADE OP')) return { unit: 'CIDADE OPERARIA', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('COHAB')) return { unit: 'COHAB', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('BOA SORTE')) return { unit: 'BOA SORTE', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('JARDIM') || n.includes('AMERICA')) return { unit: 'JARDIM AMÉRICA', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('ARACAGY')) return { unit: 'ARAÇAGY', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('AFRICANOS')) return { unit: 'AFRICANOS', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('ANJO')) return { unit: 'ANJO DA GUARDA', setor: 'Oficina / Técnica', isFerias: false };
            if (n.includes('MAIOBAO')) {
                const sec = n.includes('EST') ? 'Estoque / Montagem' : 'Oficina / Técnica';
                return { unit: 'MAIOBÃO', setor: sec, isFerias: false };
            }
            if (n.includes('MATRIZ')) {
                let sec = 'Oficina / Mecânicos';
                if (n.includes('PECA')) sec = 'Setor de Peças';
                else if (n.includes('RECEP')) sec = 'Consultores';
                else if (n.includes('EXPRESS')) sec = 'Box Express';
                else if (n.includes('GERENC')) sec = 'Gestão de Oficina';
                else if (n.includes('LIDER')) sec = 'Oficina / Mecânicos';
                else if (n.includes('TRADIC')) sec = 'Oficina / Mecânicos';
                return { unit: 'MATRIZ', setor: sec, isFerias: false };
            }
            const fallback = resolveStore(raw);
            return { unit: fallback, setor: 'Oficina / Técnica', isFerias: false };
        }

        function detectMonthFromScaleMeta(sheetName, fileName) {
            const txt = normHeaderStr((sheetName || '') + ' ' + (fileName || ''));
            const monthNames = [
                ['JANEIRO', '01'], ['FEVEREIRO', '02'], ['MARCO', '03'], ['ABRIL', '04'],
                ['MAIO', '05'], ['JUNHO', '06'], ['JULHO', '07'], ['AGOSTO', '08'],
                ['SETEMBRO', '09'], ['OUTUBRO', '10'], ['NOVEMBRO', '11'], ['DEZEMBRO', '12']
            ];
            for (const [mName, mNum] of monthNames) {
                if (txt.includes(mName)) return '2026-' + mNum;
            }
            const numMatch = txt.match(/\b(0?[1-9]|1[0-2])\s*[\-_\/ ]\s*2026\b/);
            if (numMatch) return '2026-' + String(numMatch[1]).padStart(2, '0');
            return null;
        }

        function parseEscalaRows(rows, sheetName, fileName) {
            if (!Array.isArray(rows) || rows.length < 2) return null;
            let headerIdx = -1;
            let col = {};

            for (let r = 0; r < Math.min(rows.length, 10); r++) {
                const norm = (rows[r] || []).map(normHeaderStr);
                const nomeIdx = norm.findIndex(c => c.includes('NOME DO EMPREGADO') || c === 'NOME' || c.includes('COLABORADOR') || c.includes('FUNCIONARIO'));
                const segIdx = norm.findIndex(c => c === 'SEGUNDA' || c === 'SEG');
                const folgaIdx = norm.findIndex(c => c.includes('FOLGA'));
                const cargoIdx = norm.findIndex(c => c === 'CARGO' || c.includes('FUNCAO'));
                if (nomeIdx !== -1 && (segIdx !== -1 || folgaIdx !== -1)) {
                    headerIdx = r;
                    col = {
                        nome: nomeIdx,
                        cargo: cargoIdx,
                        folga: folgaIdx,
                        seg: segIdx,
                        ter: norm.findIndex(c => c === 'TERCA' || c === 'TER'),
                        qua: norm.findIndex(c => c === 'QUARTA' || c === 'QUA'),
                        qui: norm.findIndex(c => c === 'QUINTA' || c === 'QUI'),
                        sex: norm.findIndex(c => c === 'SEXTA' || c === 'SEX'),
                        sab: norm.findIndex(c => c === 'SABADO' || c === 'SAB'),
                        dom: norm.findIndex(c => c === 'DOMINGO' || c === 'DOM'),
                        horario: norm.findIndex(c => c.includes('HORARIO') || c.includes('TURNO')),
                        local: norm.findIndex(c => c.includes('LOCAL') || c.includes('UNIDADE') || c === 'PAV')
                    };
                    break;
                }
            }
            if (headerIdx === -1) return null;

            const list = [];
            for (let r = headerIdx + 1; r < rows.length; r++) {
                const row = rows[r] || [];
                const nome = String(row[col.nome] ?? '').trim();
                if (!nome || normHeaderStr(nome).includes('NOME DO EMPREGADO')) continue;

                const cargo = col.cargo !== -1 ? String(row[col.cargo] ?? '').trim() : 'MECANICO';
                let folgaSem = col.folga !== -1 ? String(row[col.folga] ?? '').trim() : '';
                const horario = col.horario !== -1 ? String(row[col.horario] ?? '').trim() : '08:00-12:00 14:00-18:00';
                const local = col.local !== -1 ? String(row[col.local] ?? '').trim() : '';

                const isOff = (cIdx) => cIdx !== -1 && normHeaderStr(row[cIdx]).includes('FOLGA');
                const dias = {
                    seg: isOff(col.seg) ? 'FOLGA' : 'TRABALHO',
                    ter: isOff(col.ter) ? 'FOLGA' : 'TRABALHO',
                    qua: isOff(col.qua) ? 'FOLGA' : 'TRABALHO',
                    qui: isOff(col.qui) ? 'FOLGA' : 'TRABALHO',
                    sex: isOff(col.sex) ? 'FOLGA' : 'TRABALHO',
                    sab: isOff(col.sab) ? 'FOLGA' : 'TRABALHO',
                    dom: col.dom !== -1 ? (isOff(col.dom) ? 'FOLGA' : 'TRABALHO') : 'FOLGA'
                };

                const locNorm = normHeaderStr(local);
                let folgaDia = 'seg';
                let status = 'ativo';
                if (locNorm.includes('FERIAS') || locNorm.includes('AFAST')) {
                    folgaDia = 'ferias';
                    status = 'ferias';
                    folgaSem = 'Férias / Afastado';
                    WORKDAYS_5.forEach(d => dias[d] = 'FOLGA');
                    dias.sab = 'FOLGA';
                    dias.dom = 'FOLGA';
                } else {
                    const offWeek = WORKDAYS_5.filter(d => dias[d] === 'FOLGA');
                    const fsN = normHeaderStr(folgaSem);
                    if (offWeek.length) {
                        folgaDia = offWeek[0];
                        folgaSem = DAY_META[folgaDia]?.folgaTxt || folgaSem;
                    } else if (dias.sab === 'FOLGA' || fsN.includes('SAB') || fsN.includes('SEGUNDA A SEXTA')) {
                        folgaDia = 'sab';
                        folgaSem = 'Sábado e Dom';
                        dias.sab = 'FOLGA';
                        dias.dom = 'FOLGA';
                    } else {
                        if (fsN.includes('SEG')) folgaDia = 'seg';
                        else if (fsN.includes('TER')) folgaDia = 'ter';
                        else if (fsN.includes('QUA')) folgaDia = 'qua';
                        else if (fsN.includes('QUI')) folgaDia = 'qui';
                        else if (fsN.includes('SEX')) folgaDia = 'sex';
                        dias[folgaDia] = 'FOLGA';
                    }
                }

                list.push({
                    id: list.length + 1,
                    nome: nome.toUpperCase(),
                    cargo: cargo || 'MECANICO',
                    folgaSemanal: folgaSem || (DAY_META[folgaDia]?.folgaTxt || 'Segunda e Dom'),
                    folgaDia,
                    dias,
                    horario: horario || '08:00-12:00 14:00-18:00',
                    local,
                    status
                });
            }

            if (!list.length) return null;
            const targetMonth = detectMonthFromScaleMeta(sheetName, fileName);
            const hasLocalCol = col.local !== -1;
            return { list, targetMonth, hasLocalCol };
        }

        function escFuzzyNameKeys(rawName) {
            const cleaned = normHeaderStr(rawName)
                .replace(/[^A-Z0-9 ]/g, ' ')
                .replace(/Z/g, 'S')
                .replace(/Y/g, 'I')
                .replace(/PH/g, 'F')
                .replace(/SS/g, 'S')
                .replace(/LL/g, 'L')
                .replace(/\s+/g, ' ')
                .trim();
            const parts = cleaned.split(' ').filter(w => w && !['DA', 'DE', 'DO', 'DOS', 'DAS', 'E'].includes(w));
            const keys = [];
            if (parts.length >= 2) {
                keys.push(parts[0] + ' ' + parts[1]);
                keys.push(parts[0] + ' ' + parts[parts.length - 1]);
            }
            if (parts.length >= 1) keys.push(parts[0]);
            return keys;
        }

        function syncOrgFromEscalaList(list) {
            // Preserva WhatsApp, unidade anterior (p/ férias) e status personalizados (cobertura/temporário/etc.)
            const prevMetaByKey = {};
            const firstNameCounts = {};
            Object.entries(ORG || {}).forEach(([uName, members]) => {
                (members || []).forEach(m => {
                    const keys = escFuzzyNameKeys(m.nome);
                    const first = keys[keys.length - 1];
                    if (first) firstNameCounts[first] = (firstNameCounts[first] || 0) + 1;
                });
            });
            Object.entries(ORG || {}).forEach(([uName, members]) => {
                (members || []).forEach(m => {
                    const keys = escFuzzyNameKeys(m.nome);
                    const meta = {
                        unit: uName,
                        whatsapp: m.whatsapp || '',
                        status: m.status || '',
                        obs: m.obs || ''
                    };
                    keys.forEach((k, idx) => {
                        const isFirstOnly = idx === keys.length - 1 && !k.includes(' ');
                        if (isFirstOnly && firstNameCounts[k] > 1) return;
                        if (!prevMetaByKey[k]) prevMetaByKey[k] = meta;
                    });
                });
            });

            const nextOrg = {};
            Object.keys(ORG || {}).forEach(u => { nextOrg[u] = []; });

            list.forEach(emp => {
                const locInfo = resolveLocalToUnit(emp.local);
                const keys = escFuzzyNameKeys(emp.nome);
                let prevMeta = null;
                for (const k of keys) {
                    if (prevMetaByKey[k]) { prevMeta = prevMetaByKey[k]; break; }
                }
                const targetUnit = locInfo.unit || (prevMeta ? prevMeta.unit : null);
                if (!targetUnit) return;
                if (!nextOrg[targetUnit]) nextOrg[targetUnit] = [];

                let setor = locInfo.setor || 'Oficina / Técnica';
                const cUp = normHeaderStr(emp.cargo);
                if (cUp.includes('CONS') || cUp.includes('CRM')) setor = targetUnit === 'MATRIZ' ? 'Consultores' : 'Recepção / Consultoria';
                else if (cUp.includes('BALCON') || cUp.includes('ESTOQ') || cUp.includes('PECA') || cUp.includes('ECOMMERCE')) setor = 'Setor de Peças';
                else if (cUp.includes('GERENTE')) setor = 'Gestão de Oficina';
                else if (cUp.includes('SUPERVISOR')) setor = 'Supervisão';
                else if (cUp.includes('MONTADOR')) setor = 'Montagem';
                else if (cUp.includes('LAVADOR')) setor = 'Lavador';

                let finalStatus = 'Ativo';
                if (locInfo.isFerias) {
                    finalStatus = 'Férias';
                } else if (prevMeta && prevMeta.status) {
                    const stNorm = normHeaderStr(prevMeta.status);
                    if (stNorm && stNorm !== 'ATIVO' && stNorm !== 'ATIVA' && !stNorm.includes('FERIAS')) {
                        finalStatus = prevMeta.status;
                    }
                }

                nextOrg[targetUnit].push({
                    unidade: targetUnit,
                    setor,
                    nome: emp.nome,
                    cargo: emp.cargo,
                    status: finalStatus,
                    obs: emp.local ? `Escala: ${emp.local}` : (prevMeta ? prevMeta.obs : ''),
                    folga: emp.folgaSemanal,
                    horario: emp.horario,
                    whatsapp: prevMeta ? prevMeta.whatsapp : ''
                });
            });

            Object.keys(nextOrg).forEach(u => {
                if (nextOrg[u].length > 0) ORG[u] = nextOrg[u];
            });
            saveOrg();
        }

        function isSummaryRow(row) {
            if (!Array.isArray(row)) return true;
            for (let c = 0; c < Math.min(row.length, 6); c++) {
                const s = normHeaderStr(row[c]);
                if (!s) continue;
                if (/^(TOTAL|SUBTOTAL|SUB-TOTAL|TOTAL GERAL|RESUMO|SOMA)\b/.test(s) || s.includes('TOTAL DA EMPRESA') || s.includes('TOTAL CONSULTOR') || s.includes('TOTAL VENDEDOR')) {
                    return true;
                }
            }
            return false;
        }

        function parseMicroworkRows(rows, sheetName) {
            if (!Array.isArray(rows) || rows.length < 2) return null;
            let reportType = null;
            let colIdx = {};
            let headerRowIdx = -1;

            const isServColName = (c) => {
                if (!c) return false;
                if (c.includes('%') || c.includes('META') || c.includes('DESC') || c.includes('CUSTO') || c.includes('LUCRO') || c.includes('MARGEM') || c.includes('QTD') || c.includes('QTDE') || c.includes('TIPO') || c.includes('DATA') || c.includes('COD')) return false;
                return (
                    c.includes('TOTAL SERVIC') ||
                    c.includes('TOT SERVIC') ||
                    c.includes('TOT. SERV') ||
                    c.includes('VALOR SERVIC') ||
                    c.includes('VLR SERVIC') ||
                    c.includes('VLR. SERV') ||
                    c.includes('VALOR DE SERVIC') ||
                    c.includes('TOTAL DE SERVIC') ||
                    c.includes('SERVICO LIQ') ||
                    c.includes('SERV. LIQ') ||
                    c.includes('MAO DE OBRA') ||
                    c.includes('VALOR MO') ||
                    c.includes('TOTAL MO') ||
                    c.includes('REAL. SERV') ||
                    c.includes('REAL SERV') ||
                    c === 'SERVICO' ||
                    c === 'SERVICOS' ||
                    c === 'SERV.' ||
                    c === 'SERV' ||
                    /^M\.?O\.?$/.test(c)
                );
            };

            for (let r = 0; r < Math.min(rows.length, 50); r++) {
                const row = rows[r] || [];
                const norm = row.map(normHeaderStr);

                const dataOficIdx = norm.findIndex(c => c.includes('DATA OFICINA'));
                const situacaoIdx = norm.findIndex(c => c.includes('SITUACAO'));
                const estadoIdx = norm.findIndex(c => c === 'ESTADO');
                if (dataOficIdx !== -1 && (situacaoIdx !== -1 || estadoIdx !== -1)) {
                    reportType = 'AGENDAMENTOS';
                    headerRowIdx = r;
                    colIdx = {
                        empresa: norm.findIndex(c => c === 'EMPRESA' || c === 'PAV' || c === 'UNIDADE' || c === 'FILIAL' || c === 'LOJA'),
                        dataOficina: dataOficIdx,
                        estado: estadoIdx !== -1 ? estadoIdx : 4,
                        situacao: situacaoIdx !== -1 ? situacaoIdx : 7,
                        valor: norm.findIndex(c => c === 'VALOR' || c === 'VALOR TOTAL'),
                        tipoOs: norm.findIndex(c => c.includes('TIPO O.S') || c.includes('TIPO OS')),
                        qtd: norm.findIndex(c => c.includes('QUANTIDADE') || c === 'QTD')
                    };
                    break;
                }

                // Preferência para coluna de Serviço Líquido / Total Serviço quando houver mais de uma coluna de serviço
                let totServIdx = norm.findIndex(c => isServColName(c) && (c.includes('TOTAL') || c.includes('LIQ')));
                if (totServIdx === -1) totServIdx = norm.findIndex(isServColName);

                const numOsIdx = norm.findIndex(c =>
                    !c.includes('TIPO') && (
                        c.includes('O.S') ||
                        c === 'OS' ||
                        c === 'N OS' ||
                        c === 'NO OS' ||
                        c === 'NR OS' ||
                        c === 'NRO OS' ||
                        c.includes('NUMERO OS') ||
                        c.includes('NRO OS') ||
                        c.includes('NUM OS') ||
                        c.includes('ORDEM') ||
                        c.includes('QTD OS') ||
                        c.includes('QTDE OS')
                    )
                );
                const tipoOsServIdx = norm.findIndex(c => c.includes('TIPO O.S') || c.includes('TIPO OS'));
                const consultorIdx = norm.findIndex(c => c.includes('CONSULTOR') || c.includes('MECANICO') || c.includes('ATENDENTE') || c.includes('VENDEDOR') || c.includes('TECNICO'));
                const empColIdx = norm.findIndex(c => c === 'EMPRESA' || c === 'PAV' || c === 'UNIDADE' || c === 'FILIAL' || c === 'LOJA');
                const hasMetaCol = norm.some(c => c.includes('META'));

                if (totServIdx !== -1 && !hasMetaCol && (numOsIdx !== -1 || tipoOsServIdx !== -1 || consultorIdx !== -1 || empColIdx !== -1)) {
                    reportType = 'SERVICOS';
                    headerRowIdx = r;
                    const isQtdOsCol = numOsIdx !== -1 && (norm[numOsIdx].includes('QTD') || norm[numOsIdx].includes('QUANT'));
                    const dateColIdx = (() => {
                        const iC = norm.findIndex(c => c.includes('DATA CONCLU'));
                        if (iC !== -1) return iC;
                        const iE = norm.findIndex(c => c.includes('DATA EMISS') || c.includes('EMISSAO'));
                        if (iE !== -1) return iE;
                        return norm.findIndex(c => c.includes('DATA MOV') || c === 'DATA');
                    })();
                    colIdx = {
                        empresa: empColIdx,
                        os: numOsIdx,
                        tipoOs: tipoOsServIdx,
                        isQtdOs: isQtdOsCol,
                        consultor: consultorIdx,
                        servico: totServIdx,
                        dateCol: dateColIdx,
                        mercadoria: norm.findIndex(c => c.includes('TOTAL MERCADORIA') || c.includes('VALOR MERCADORIA'))
                    };
                    break;
                }

                const codMercIdx = norm.findIndex(c => c.includes('CODIGO MERCADORIA') || c === 'MERCADORIA');
                const valTotIdx = norm.findIndex(c => c.includes('VALOR TOTAL')) !== -1 ? norm.findIndex(c => c.includes('VALOR TOTAL')) : norm.findIndex(c => c.includes('VALOR LIQ'));
                if (codMercIdx !== -1 && valTotIdx !== -1 && !hasMetaCol) {
                    reportType = 'PECAS';
                    headerRowIdx = r;
                    const dateColIdxP = norm.findIndex(c => c.includes('EMISSAO') || c.includes('DATA MOV') || c === 'DATA');
                    colIdx = {
                        empresa: empColIdx,
                        codigo: norm.findIndex(c => c.includes('CODIGO')),
                        valorTotal: valTotIdx,
                        dateCol: dateColIdxP,
                        lucro: norm.findIndex(c => c.includes('LUCRO $') || c === 'LUCRO')
                    };
                    if (colIdx.codigo === -1) colIdx.codigo = 2;
                    break;
                }
            }

            if (!reportType) return null;

            const byStore = {};
            const byMonthStore = {};
            const ensureMS = (mk, stName) => {
                if (!byMonthStore[mk]) byMonthStore[mk] = {};
                if (!byMonthStore[mk][stName]) byMonthStore[mk][stName] = { realPecas: 0, lucro: 0, realMo: 0, osCount: 0, hasIndividualOs: false };
                return byMonthStore[mk][stName];
            };
            let curStore = sheetName ? resolveStore(sheetName) : null;
            if (curStore) {
                byStore[curStore] = { realPecas: 0, lucro: 0, realMo: 0, osCount: 0, agend: 0, compar: 0, valorAg: 0, tipos: {} };
            }
            let countRows = 0;

            for (let r = 0; r < rows.length; r++) {
                if (r === headerRowIdx) continue;
                const row = rows[r];
                if (!Array.isArray(row)) continue;

                // 1) Verifica cabeçalho de seção "Empresa: ..." (na mesma célula ou na célula vizinha)
                let foundEmp = null;
                for (let c = 0; c < Math.min(row.length, 6); c++) {
                    const s = String(row[c] || '').trim();
                    if (/^(empresa|filial|unidade|pav)\s*:/i.test(s)) {
                        const after = s.split(':').slice(1).join(':').trim();
                        foundEmp = resolveStore(after) || resolveStore(row[c + 1]) || resolveStore(row[c + 2]);
                        break;
                    }
                }
                if (foundEmp) {
                    curStore = foundEmp;
                    if (!byStore[curStore]) {
                        byStore[curStore] = { realPecas: 0, lucro: 0, realMo: 0, osCount: 0, agend: 0, compar: 0, valorAg: 0, tipos: {} };
                    }
                    continue;
                }

                // Ignora linhas de Subtotal / Total geral para nunca dobrar a soma
                if (isSummaryRow(row)) continue;

                // 2) Se a planilha tiver coluna fixa de Empresa/PAV por linha, usa ela
                let rowStore = curStore;
                if (colIdx.empresa !== undefined && colIdx.empresa !== -1) {
                    const empCell = resolveStore(row[colIdx.empresa]);
                    if (empCell) {
                        rowStore = empCell;
                        if (!byStore[rowStore]) {
                            byStore[rowStore] = { realPecas: 0, lucro: 0, realMo: 0, osCount: 0, agend: 0, compar: 0, valorAg: 0, tipos: {} };
                        }
                    }
                }
                if (!rowStore) continue;

                if (reportType === 'PECAS') {
                    const cod = String(row[colIdx.codigo] ?? '').trim();
                    const codNorm = normHeaderStr(cod);
                    if (!cod || codNorm.includes('CODIGO') || codNorm.includes('TOTAL')) continue;
                    const rawValP = row[colIdx.valorTotal];
                    if (typeof rawValP === 'string' && rawValP.includes('R$')) continue;
                    const val = parseNum(rawValP);
                    const luc = colIdx.lucro !== -1 ? parseNum(row[colIdx.lucro]) : 0;
                    if (val !== 0 || luc !== 0) {
                        byStore[rowStore].realPecas = cRound(byStore[rowStore].realPecas + val);
                        byStore[rowStore].lucro = cRound(byStore[rowStore].lucro + luc);
                        const rowMk = (colIdx.dateCol !== undefined && colIdx.dateCol !== -1) ? detectMonthKeyFromText(row[colIdx.dateCol]) : null;
                        if (rowMk && DB.monthsDB && DB.monthsDB[rowMk]) {
                            const ms = ensureMS(rowMk, rowStore);
                            ms.realPecas = cRound(ms.realPecas + val);
                            ms.lucro = cRound(ms.lucro + luc);
                        }
                        countRows++;
                    }
                } else if (reportType === 'SERVICOS') {
                    const servRaw = row[colIdx.servico];
                    const servNorm = normHeaderStr(servRaw);
                    if (servNorm.includes('SERVIC') || servNorm === 'MO' || servNorm === 'M.O.') continue;
                    const servVal = parseNum(servRaw);
                    const osRaw = colIdx.os !== -1 ? String(row[colIdx.os] ?? '').trim() : '';
                    const osNorm = normHeaderStr(osRaw);
                    if (osNorm === 'O.S.' || osNorm === 'O.S' || osNorm === 'OS' || osNorm.includes('NUMERO') || osNorm.includes('TOTAL')) continue;

                    if (colIdx.os !== -1 && !colIdx.isQtdOs) {
                        const hasOsDigit = /\d/.test(osRaw);
                        if (hasOsDigit) {
                            byStore[rowStore].realMo += servVal;
                            byStore[rowStore].osCount += 1;
                            byStore[rowStore].hasIndividualOs = true;
                            countRows++;
                        } else if (servVal !== 0 && colIdx.consultor !== -1 && String(row[colIdx.consultor] ?? '').trim() !== '') {
                            byStore[rowStore].realMo += servVal;
                            countRows++;
                        }
                    } else if (colIdx.os === -1 && colIdx.tipoOs !== -1) {
                        // Relatório agrupado por Consultor / Tipo O.S. / Técnico (ex.: Microwork Recepção)
                        const tipoRaw = String(row[colIdx.tipoOs] ?? '').trim();
                        const tipoNorm = normHeaderStr(tipoRaw);
                        if (!tipoRaw || tipoNorm.includes('TIPO O.S') || tipoNorm.includes('TIPO OS') || tipoNorm.includes('TOTAL')) continue;
                        if (typeof servRaw === 'string' && servRaw.includes('R$')) continue;
                        byStore[rowStore].realMo = cRound(byStore[rowStore].realMo + servVal);
                        countRows++;
                    } else {
                        const consRaw = colIdx.consultor !== -1 ? String(row[colIdx.consultor] ?? '').trim() : '';
                        const consNorm = normHeaderStr(consRaw);
                        const tipoRaw = colIdx.tipoOs !== -1 ? String(row[colIdx.tipoOs] ?? '').trim() : '';
                        const tipoNorm = normHeaderStr(tipoRaw);
                        if (consNorm.includes('CONSULTOR') || consNorm.includes('MECANICO') || consNorm.includes('VENDEDOR') || consNorm.includes('TOTAL')) continue;
                        if (tipoNorm.includes('TIPO O.S') || tipoNorm.includes('TIPO OS') || tipoNorm.includes('TOTAL')) continue;
                        // Bloqueio rigoroso contra linhas de subtotal/total do MicroWork (ex.: "R$ 170,00" + "10" sem Tipo O.S. e sem Técnico/Consultor)
                        if (typeof servRaw === 'string' && servRaw.includes('R$')) continue;
                        if (colIdx.tipoOs !== -1 && !tipoRaw && !consRaw) continue;
                        const qOs = colIdx.os !== -1 ? Math.max(0, Math.round(parseNum(row[colIdx.os]))) : 0;
                        if (servVal !== 0 || qOs > 0) {
                            byStore[rowStore].realMo = cRound(byStore[rowStore].realMo + servVal);
                            if (colIdx.os !== -1) {
                                byStore[rowStore].osCount += qOs;
                                byStore[rowStore].hasIndividualOs = true;
                            }
                            const rowMk = (colIdx.dateCol !== undefined && colIdx.dateCol !== -1) ? detectMonthKeyFromText(row[colIdx.dateCol]) : null;
                            if (rowMk && DB.monthsDB && DB.monthsDB[rowMk]) {
                                const ms = ensureMS(rowMk, rowStore);
                                ms.realMo = cRound(ms.realMo + servVal);
                                if (colIdx.os !== -1) {
                                    ms.osCount += qOs;
                                    ms.hasIndividualOs = true;
                                }
                            }
                            countRows++;
                        }
                    }
                } else if (reportType === 'AGENDAMENTOS') {
                    const dt = row[colIdx.dataOficina];
                    const est = String(row[colIdx.estado] ?? '').trim().toUpperCase();
                    if (!dt || !est || normHeaderStr(dt).includes('DATA') || est === 'ESTADO') continue;
                    const sit = String(row[colIdx.situacao] ?? '').trim().toUpperCase();
                    const val = colIdx.valor !== -1 ? parseNum(row[colIdx.valor]) : 0;
                    const tipo = String(row[colIdx.tipoOs] ?? 'OUTROS').trim().toUpperCase() || 'OUTROS';
                    const qtd = colIdx.qtd !== -1 ? (Math.max(1, Math.round(parseNum(row[colIdx.qtd]))) || 1) : 1;
                    const isComp = (sit === 'BAIXADO' || sit === 'ABERTO');
                    const st = byStore[rowStore];
                    st.agend += qtd;
                    st.valorAg += val;
                    if (isComp) st.compar += qtd;
                    if (est === 'OS') st.osEst = (st.osEst || 0) + qtd;
                    if (!st.tipos[tipo]) st.tipos[tipo] = { qtd: 0, compar: 0, valor: 0 };
                    st.tipos[tipo].qtd += qtd;
                    st.tipos[tipo].valor += val;
                    if (isComp) st.tipos[tipo].compar += qtd;
                    countRows++;
                }
            }

            if (countRows === 0 || Object.keys(byStore).length === 0) return null;
            return { reportType, byStore, byMonthStore, countRows };
        }

        function refreshUploadCenterModal() {
            const proc = (typeof getProcessed === 'function') ? getProcessed() : { sum: { rp: 0, rm: 0, os: 0, agend: 0, compar: 0, valorAg: 0 }, dd: 1, dr: 23 };
            const sum = proc.sum || { rp: 0, rm: 0, os: 0, agend: 0, compar: 0, valorAg: 0 };
            const dd = proc.dd || 1;
            const dr = proc.dr || 0;
            const mKey = (typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR') ? activeMonth : '2026-12';
            const mLbl = (typeof getMonthLabel === 'function') ? getMonthLabel(mKey) : mKey;
            const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
            setTxt('ucMonthBadge', mLbl);
            setTxt('ucValPecas', _fmtBRL(sum.rp));
            setTxt('ucValMo', _fmtBRL(sum.rm));
            setTxt('ucSubMo', `${sum.os || 0} O.S. contabilizadas · Consultores`);
            setTxt('ucValAg', `${sum.agend || 0} agend.`);
            setTxt('ucSubAg', `${sum.compar || 0} comp. · ${_fmtBRL0(sum.valorAg)}`);
            const escArr = Array.isArray(window.ESCALA) ? window.ESCALA : (typeof ESCALA !== 'undefined' && Array.isArray(ESCALA) ? ESCALA : []);
            const feriasCnt = escArr.filter(e => e && e.folgaDia === 'ferias').length;
            const eMonth = (typeof escActiveMonth !== 'undefined') ? escActiveMonth : mKey;
            setTxt('ucValEsc', `${escArr.length} colab.`);
            setTxt('ucSubEsc', `${Math.max(0, escArr.length - feriasCnt)} ativos · ${feriasCnt} férias · ${typeof getMonthLabel === 'function' ? getMonthLabel(eMonth) : eMonth}`);
            const elDd = document.getElementById('ucDaysDd'); if (elDd) elDd.value = dd;
            const elDr = document.getElementById('ucDaysDr'); if (elDr) elDr.value = dr;
        }

        window.openUploadCenterModal = function () {
            try {
                if (typeof refreshUploadCenterModal === 'function') refreshUploadCenterModal();
            } catch (e) {
                console.warn('refreshUploadCenterModal fallback:', e);
            }
            const modal = document.getElementById('uploadCenterModal');
            if (modal) modal.classList.add('open');
        };

        window.closeUploadCenterModal = function () {
            document.getElementById('uploadCenterModal').classList.remove('open');
        };

        window.updateMonthDaysFromModal = function () {
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const dd = Math.max(1, parseInt(document.getElementById('ucDaysDd').value, 10) || 1);
            const drRaw = parseInt(document.getElementById('ucDaysDr').value, 10); const dr = isNaN(drRaw) ? 0 : Math.max(0, drRaw);
            if (DB.monthsDB[mKey]) {
                DB.monthsDB[mKey].dd = dd;
                DB.monthsDB[mKey].dr = dr;
                saveDB();
                renderAll();
                toast('Dias úteis atualizados', `${dd} decorridos · ${dr} restantes em ${getMonthLabel(mKey)}.`);
            }
        };


        // ==================== LEITOR AUTOMÁTICO DE PDF MICROWORK (O.S. CONCLUÍDAS) + PAINEL QUINZENAL ====================
        let qzPeriod = 'q1';       // 'q1' (01-15), 'q2' (16-31), 'full' (mês completo)
        let qzMetric = 'total';    // 'total' (Valor Total), 'merc' (Total Mercadoria), 'serv' (Total Serviço)
        let qzTechBasis = 'total'; // 'total' (Valor Total), 'merc' (Total Mercadoria), 'serv' (Total Serviço)

        function getPavOsMeta(pav, metric) {
            if (!DB.osPavMetas) DB.osPavMetas = {};
            const rec = DB.osPavMetas[pav];
            if (rec) {
                if (metric === 'merc') return Number(rec.merc) || 0;
                if (metric === 'serv') return Number(rec.serv) || 0;
                return Number(rec.total) || ((Number(rec.merc) || 0) + (Number(rec.serv) || 0));
            }
            const { rows } = getProcessed();
            const r = rows.find(x => x.loja === pav);
            if (!r) return 0;
            if (metric === 'merc') return r.metaPecas || 0;
            if (metric === 'serv') return r.metaMo || 0;
            return r.metaTotal || 0;
        }
        window.savePavOsMetaInline = function (inputEl) {
            const pav = inputEl.getAttribute('data-pav') || '';
            const metric = inputEl.getAttribute('data-metric') || qzMetric;
            const val = Math.max(0, Math.round(parseNum(inputEl.value) * 100) / 100);
            if (!DB.osPavMetas) DB.osPavMetas = {};
            if (!DB.osPavMetas[pav]) {
                DB.osPavMetas[pav] = {
                    merc: getPavOsMeta(pav, 'merc'),
                    serv: getPavOsMeta(pav, 'serv'),
                    total: getPavOsMeta(pav, 'total')
                };
            }
            const rec = DB.osPavMetas[pav];
            if (metric === 'merc') {
                rec.merc = val;
                rec.total = Math.round((rec.merc + (rec.serv || 0)) * 100) / 100;
            } else if (metric === 'serv') {
                rec.serv = val;
                rec.total = Math.round(((rec.merc || 0) + rec.serv) * 100) / 100;
            } else {
                const oldTot = (rec.merc || 0) + (rec.serv || 0);
                if (oldTot > 0) {
                    const ratioM = (rec.merc || 0) / oldTot;
                    rec.merc = Math.round(val * ratioM * 100) / 100;
                    rec.serv = Math.round((val - rec.merc) * 100) / 100;
                } else {
                    rec.merc = Math.round(val * 0.84 * 100) / 100;
                    rec.serv = Math.round((val - rec.merc) * 100) / 100;
                }
                rec.total = val;
            }
            saveDB();
            renderQuinzenalPanel();
        };

        function getTechMetaKey(pav, nome) {
            return String(pav || '').trim().toUpperCase() + '||' + String(nome || '').trim().toUpperCase();
        }
        function getTechMetaVal(pav, nome, basis) {
            if (!DB.techMetas) DB.techMetas = {};
            const rec = DB.techMetas[getTechMetaKey(pav, nome)];
            if (!rec) return 0;
            if (basis === 'merc') return Number(rec.merc) || 0;
            if (basis === 'serv') return Number(rec.serv != null ? rec.serv : rec.mo) || 0;
            return Number(rec.total) || ((Number(rec.merc) || 0) + (Number(rec.serv != null ? rec.serv : rec.mo) || 0));
        }
        window.setQzTechBasis = function (b) {
            qzTechBasis = b;
            document.querySelectorAll('#qzTechBasisPills button').forEach(btn => btn.classList.toggle('on', btn.dataset.qtb === b));
            renderQuinzenalPanel();
        };
        window.saveTechMetaInline = function (inputEl) {
            const pav = inputEl.getAttribute('data-pav') || '';
            const nome = inputEl.getAttribute('data-nome') || '';
            const basis = inputEl.getAttribute('data-basis') || qzTechBasis;
            const val = Math.max(0, Math.round(parseNum(inputEl.value) * 100) / 100);
            if (!DB.techMetas) DB.techMetas = {};
            const key = getTechMetaKey(pav, nome);
            if (!DB.techMetas[key]) DB.techMetas[key] = { merc: 0, serv: 0, total: 0, mo: 0 };
            const rec = DB.techMetas[key];
            if (basis === 'merc') {
                rec.merc = val;
                rec.total = Math.round((rec.merc + (rec.serv || rec.mo || 0)) * 100) / 100;
            } else if (basis === 'serv') {
                rec.serv = val;
                rec.mo = val;
                rec.total = Math.round(((rec.merc || 0) + rec.serv) * 100) / 100;
            } else {
                const oldTot = (rec.merc || 0) + (rec.serv || rec.mo || 0);
                if (oldTot > 0) {
                    const ratioM = (rec.merc || 0) / oldTot;
                    rec.merc = Math.round(val * ratioM * 100) / 100;
                    rec.serv = Math.round((val - rec.merc) * 100) / 100;
                } else {
                    rec.merc = Math.round(val * 0.84 * 100) / 100;
                    rec.serv = Math.round((val - rec.merc) * 100) / 100;
                }
                rec.mo = rec.serv;
                rec.total = val;
            }
            saveDB();
            renderQuinzenalPanel();
        };
        window.autoDistributeTechMetas = function () {
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const mData = (DB.osQuinzena && DB.osQuinzena[mKey]) || (DB.osQuinzena && DB.osQuinzena['2026-11']) || null;
            const pObj = mData ? (mData.full || mData[qzPeriod] || mData.q1 || mData.q2) : null;
            if (!pObj || !pObj.pavs) { toast('Sem dados de técnicos', 'Importe um PDF de O.S. primeiro.'); return; }
            if (!DB.techMetas) DB.techMetas = {};
            const splitCents = (totalVal, n) => {
                const totC = Math.round((Number(totalVal) || 0) * 100);
                const base = Math.floor(totC / n);
                const rem = totC - (base * n);
                return Array.from({ length: n }, (_, i) => (base + (i < rem ? 1 : 0)) / 100);
            };
            let count = 0;
            Object.entries(pObj.pavs).forEach(([pavNm, pd]) => {
                const allT = Object.entries(pd.techs || {});
                const activeT = allT.filter(([, td]) => (td.os || 0) >= 5);
                const targetT = activeT.length ? activeT : allT;
                if (!targetT.length) return;
                const activeSet = new Set(targetT.map(([tn]) => tn));
                const pmMerc = getPavOsMeta(pavNm, 'merc');
                const pmServ = getPavOsMeta(pavNm, 'serv');
                const arrM = splitCents(pmMerc, targetT.length);
                const arrS = splitCents(pmServ, targetT.length);
                targetT.forEach(([tNm], idx) => {
                    const key = getTechMetaKey(pavNm, tNm);
                    const mVal = arrM[idx];
                    const sVal = arrS[idx];
                    const tVal = Math.round((mVal + sVal) * 100) / 100;
                    DB.techMetas[key] = { merc: mVal, serv: sVal, mo: sVal, total: tVal };
                    count++;
                });
                allT.forEach(([tNm]) => {
                    if (!activeSet.has(tNm)) {
                        const key = getTechMetaKey(pavNm, tNm);
                        DB.techMetas[key] = { merc: 0, serv: 0, mo: 0, total: 0 };
                    }
                });
            });
            saveDB();
            renderQuinzenalPanel();
            toast('Metas rateadas sem resíduo (R$ 0,00)!', `${count} técnico(s) ativos fechados ao centavo com cada PAV.`);
        };
        window.setQzPeriod = function (p) {
            qzPeriod = p;
            document.querySelectorAll('#qzPeriodPills button').forEach(b => b.classList.toggle('on', b.dataset.qp === p));
            renderQuinzenalPanel();
        };
        window.setQzMetric = function (m) {
            qzMetric = m;
            qzTechBasis = m;
            document.querySelectorAll('#qzMetricPills button').forEach(b => b.classList.toggle('on', b.dataset.qm === m));
            document.querySelectorAll('#qzTechBasisPills button').forEach(b => b.classList.toggle('on', b.dataset.qtb === m));
            renderQuinzenalPanel();
        };

        function mapPdfBranchToPav(raw) {
            const up = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().trim();
            if (up.startsWith('AFR')) return 'AFRICANOS';
            if (up.startsWith('AME') || up.includes('JARDIM')) return 'JARDIM AMÉRICA';
            if (up.startsWith('ANJ')) return 'ANJO DA GUARDA';
            if (up.startsWith('ARA')) return 'ARAÇAGY';
            if (up.startsWith('BOA')) return 'BOA SORTE';
            if (up.startsWith('COH')) return 'COHAB';
            if (up.startsWith('COP') || up.includes('OPERARIA')) return 'CIDADE OPERARIA';
            if (up.startsWith('PAC') || up.includes('MAIOB')) return 'MAIOBÃO';
            if (up.startsWith('SAO') || up.includes('MATRIZ')) return 'MATRIZ';
            return up;
        }

        function parseBrMoneyStr(s) {
            const n = parseFloat(String(s || '0').replace(/\./g, '').replace(',', '.'));
            return isNaN(n) ? 0 : Math.round(n * 100) / 100;
        }

        async function parseMicroworkOsPdf(file) {
            if (typeof pdfjsLib === 'undefined') throw new Error('Leitor PDF não carregado.');
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const buf = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
            let fullText = '';
            const lines = [];
            for (let p = 1; p <= pdf.numPages; p++) {
                const page = await pdf.getPage(p);
                const tc = await page.getTextContent();
                const byY = {};
                tc.items.forEach(it => {
                    const y = Math.round(it.transform[5] / 2) * 2;
                    if (!byY[y]) byY[y] = [];
                    byY[y].push({ x: it.transform[4], str: it.str });
                });
                Object.keys(byY).map(Number).sort((a, b) => b - a).forEach(y => {
                    const rowStr = byY[y].sort((a, b) => a.x - b.x).map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();
                    if (rowStr) { lines.push(rowStr); fullText += rowStr + '\n'; }
                });
            }

            const mIni = fullText.match(/Per[íi]odo de conclus[ãa]o inicial:\s*(\d{2}\/\d{2}\/\d{4})/i);
            const mFim = fullText.match(/Per[íi]odo de conclus[ãa]o final:\s*(\d{2}\/\d{2}\/\d{4})/i);
            const dtIni = mIni ? mIni[1] : '';
            const dtFim = mFim ? mFim[1] : '';
            let monthKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            let periodKey = 'full';
            if (dtIni && dtFim) {
                const d1 = parseInt(dtIni.slice(0, 2), 10);
                const d2 = parseInt(dtFim.slice(0, 2), 10);
                monthKey = dtIni.slice(6, 10) + '-' + dtIni.slice(3, 5);
                if (d1 === 1 && d2 <= 15) periodKey = 'q1';
                else if (d1 >= 16) periodKey = 'q2';
                else periodKey = 'full';
            }

            const pavs = {};
            let curPav = null, curTech = null;
            let grandOs = 0, grandMerc = 0, grandServ = 0, grandTot = 0;

            for (const ln of lines) {
                const mEmp = ln.match(/^Empresa:\s*(.+)$/i);
                if (mEmp) {
                    curPav = mapPdfBranchToPav(mEmp[1]);
                    if (!pavs[curPav]) pavs[curPav] = { os: 0, merc: 0, serv: 0, total: 0, techs: {} };
                    curTech = null;
                    continue;
                }
                const mTec = ln.match(/^T[ée]cnico:\s*(.+)$/i);
                if (mTec && curPav) {
                    curTech = mTec[1].trim().toUpperCase();
                    if (!pavs[curPav].techs[curTech]) pavs[curPav].techs[curTech] = { os: 0, merc: 0, serv: 0, total: 0 };
                    continue;
                }
                const mTotTec = ln.match(/^Total\s+t[ée]cnico\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i);
                if (mTotTec && curPav && curTech) {
                    const t = pavs[curPav].techs[curTech];
                    t.os = parseInt(mTotTec[1], 10);
                    t.merc = parseBrMoneyStr(mTotTec[2]);
                    t.serv = parseBrMoneyStr(mTotTec[3]);
                    t.total = parseBrMoneyStr(mTotTec[4]);
                    continue;
                }
                const mTotEmp = ln.match(/^Total\s+empresa\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i);
                if (mTotEmp && curPav) {
                    pavs[curPav].os = parseInt(mTotEmp[1], 10);
                    pavs[curPav].merc = parseBrMoneyStr(mTotEmp[2]);
                    pavs[curPav].serv = parseBrMoneyStr(mTotEmp[3]);
                    pavs[curPav].total = parseBrMoneyStr(mTotEmp[4]);
                    continue;
                }
                const mTotGer = ln.match(/^Total\s+geral\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i);
                if (mTotGer) {
                    grandOs = parseInt(mTotGer[1], 10);
                    grandMerc = parseBrMoneyStr(mTotGer[2]);
                    grandServ = parseBrMoneyStr(mTotGer[3]);
                    grandTot = parseBrMoneyStr(mTotGer[4]);
                }
            }

            if (!Object.keys(pavs).length) throw new Error('Nenhuma empresa/PAV reconhecida no PDF.');
            const payload = {
                dtIni, dtFim,
                os: grandOs || Object.values(pavs).reduce((a, b) => a + b.os, 0),
                merc: grandMerc || Math.round(Object.values(pavs).reduce((a, b) => a + b.merc, 0) * 100) / 100,
                serv: grandServ || Math.round(Object.values(pavs).reduce((a, b) => a + b.serv, 0) * 100) / 100,
                total: grandTot || Math.round(Object.values(pavs).reduce((a, b) => a + b.total, 0) * 100) / 100,
                pavs
            };
            return { monthKey, periodKey, payload };
        }

        function parseFlexNumQz(v) {
            if (typeof v === 'number') return isFinite(v) ? Math.round(v * 100) / 100 : 0;
            const s = String(v == null ? '' : v).replace(/R\$/gi, '').replace(/\s+/g, '').trim();
            if (!s) return 0;
            if (/^-?[\d.]+,\d{1,4}$/.test(s)) {
                const n = parseFloat(s.replace(/\./g, '').replace(',', '.'));
                return isNaN(n) ? 0 : Math.round(n * 100) / 100;
            }
            const n = parseFloat(s.replace(/,/g, ''));
            return isNaN(n) ? 0 : Math.round(n * 100) / 100;
        }

        function normQzHeader(s) {
            return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        }

        function extractQzDateInfo(val) {
            if (val instanceof Date && !isNaN(val)) {
                return { y: val.getFullYear(), m: val.getMonth() + 1, d: val.getDate() };
            }
            if (typeof val === 'number' && val > 35000 && val < 60000) {
                const dt = new Date(Math.round((val - 25569) * 86400 * 1000));
                if (!isNaN(dt)) return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
            }
            const str = String(val || '').trim();
            let m = str.match(/(\d{2})\/(\d{2})\/(\d{4})/);
            if (m) return { d: parseInt(m[1], 10), m: parseInt(m[2], 10), y: parseInt(m[3], 10) };
            m = str.match(/(\d{4})-(\d{2})-(\d{2})/);
            if (m) return { y: parseInt(m[1], 10), m: parseInt(m[2], 10), d: parseInt(m[3], 10) };
            return null;
        }

        async function parseQuinzenaOsExcel(file) {
            if (typeof XLSX === 'undefined') throw new Error('Biblioteca Excel (SheetJS) não carregada.');
            const buf = await file.arrayBuffer();
            const wb = XLSX.read(buf, { type: 'array', cellDates: true });
            if (!wb.SheetNames || !wb.SheetNames.length) throw new Error('A planilha está vazia.');

            const defaultMonth = activeMonth === 'ALL_YEAR' ? '2026-12' : activeMonth;
            let monthKey = defaultMonth;
            let periodKey = qzPeriod || 'q1';
            let dtIni = '';
            let dtFim = '';

            // Acumuladores em centavos inteiros para precisão absoluta (divergência R$ 0,00)
            const pavsCents = {};
            const ensurePav = (pName) => {
                const clean = mapPdfBranchToPav(pName);
                if (!clean || /^(TOTAL|SUBTOTAL|GERAL|REDE|CONSOLIDADO|RESUMO)$/.test(clean)) return null;
                if (!pavsCents[clean]) pavsCents[clean] = { os: 0, mercC: 0, servC: 0, totalC: 0, techs: {} };
                return clean;
            };
            const toCents = (val) => Math.round(parseFlexNumQz(val) * 100);

            // Detecta período sugerido no nome do arquivo (caso não existam datas nas linhas)
            const fnUp = String(file.name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
            if (/(1[ªA]?\s*QUINZ|\bQ1\b|01[\-_\s]A?[\-_\s]15)/.test(fnUp)) periodKey = 'q1';
            else if (/(2[ªA]?\s*QUINZ|\bQ2\b|16[\-_\s]A?[\-_\s](28|29|30|31))/.test(fnUp)) periodKey = 'q2';
            else if (/(MES\s*COMPLETO|MENSAL|FECHAMENTO|\bFULL\b)/.test(fnUp)) periodKey = 'full';

            let minDay = 99, maxDay = 0, detectedYm = '';

            for (const sheetName of wb.SheetNames) {
                const ws = wb.Sheets[sheetName];
                const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                if (!rows || !rows.length) continue;

                // Verifica texto de período Microwork no topo (se existir)
                const topText = rows.slice(0, 12).map(r => r.join(' ')).join('\n');
                const mIni = topText.match(/Per[íi]odo\s+de\s+conclus[ãa]o\s+inicial:\s*(\d{2}\/\d{2}\/\d{4})/i);
                const mFim = topText.match(/Per[íi]odo\s+de\s+conclus[ãa]o\s+final:\s*(\d{2}\/\d{2}\/\d{4})/i);
                if (mIni && mFim) {
                    dtIni = mIni[1];
                    dtFim = mFim[1];
                    const d1 = parseInt(dtIni.slice(0, 2), 10);
                    const d2 = parseInt(dtFim.slice(0, 2), 10);
                    monthKey = dtIni.slice(6, 10) + '-' + dtIni.slice(3, 5);
                    if (d1 === 1 && d2 <= 15) periodKey = 'q1';
                    else if (d1 >= 16) periodKey = 'q2';
                    else periodKey = 'full';
                }

                // =========================================================================
                // MODO 1: EXCEL MICROWORK DETALHADO (ORDEM DE SERVIÇOS POR TECNICO.xlsx)
                // Cabeçalho: Conclusão | Tipo O.S. | Qtde O.S. | ... | Total Mercadoria | Total Serviço | Valor Total
                // Agrupadores: "Empresa: AFR" e "Técnico: NOME" + linhas individuais de O.S.
                // Ignora subtotais sem rótulo (Conclusão e Tipo O.S. vazios) para evitar soma dupla!
                // =========================================================================
                let mwHdrIdx = -1;
                let mwColDate = -1, mwColTipo = -1, mwColOs = -1, mwColMerc = -1, mwColServ = -1, mwColTot = -1;
                for (let r = 0; r < Math.min(rows.length, 15); r++) {
                    const normCols = rows[r].map(normQzHeader);
                    const cDate = normCols.findIndex(h => h === 'conclusao' || h.includes('conclusao') || h === 'data');
                    const cTipo = normCols.findIndex(h => h.includes('tipo o s') || h === 'tipo os' || h === 'tipo');
                    const cOs   = normCols.findIndex(h => h.includes('qtde o s') || h.includes('qtd o s') || h === 'qtde os' || h === 'qtd os' || h === 'os');
                    const cMerc = normCols.findIndex(h => h.includes('mercadoria') || h.includes('peca'));
                    const cServ = normCols.findIndex(h => h.includes('servico') || h.includes('mao de obra') || h === 'mo');
                    const cTot  = normCols.findIndex(h => h === 'valor total' || h === 'total');
                    if ((cMerc !== -1 || cServ !== -1 || cTot !== -1) && (cDate !== -1 || cTipo !== -1)) {
                        mwHdrIdx = r;
                        mwColDate = cDate; mwColTipo = cTipo; mwColOs = cOs;
                        mwColMerc = cMerc; mwColServ = cServ; mwColTot = cTot;
                        break;
                    }
                }

                // Verifica se a aba contém marcadores hierárquicos "Empresa:" / "Técnico:"
                const hasEmpMarkers = rows.slice(0, Math.min(rows.length, 80)).some(r =>
                    r.some(c => /^Empresa:\s*.+/i.test(String(c == null ? '' : c).trim()))
                );

                if (mwHdrIdx !== -1 && hasEmpMarkers) {
                    let curPav = null, curTech = null, detailHits = 0;
                    for (let r = mwHdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        if (!row || !row.length) continue;

                        let foundEmp = '', foundTech = '';
                        for (let c = 0; c < Math.min(row.length, 4); c++) {
                            const txt = String(row[c] == null ? '' : row[c]).trim();
                            if (!txt) continue;
                            const mE = txt.match(/^Empresa:\s*(.+)$/i);
                            if (mE) { foundEmp = mE[1].trim(); break; }
                            const mT = txt.match(/^T[ée]cnico:\s*(.+)$/i);
                            if (mT) { foundTech = mT[1].trim(); break; }
                        }
                        if (foundEmp) {
                            curPav = ensurePav(foundEmp);
                            curTech = null;
                            continue;
                        }
                        if (foundTech && curPav) {
                            curTech = foundTech.toUpperCase();
                            if (!pavsCents[curPav].techs[curTech]) {
                                pavsCents[curPav].techs[curTech] = { os: 0, mercC: 0, servC: 0, totalC: 0 };
                            }
                            continue;
                        }

                        // Só contabiliza linhas de detalhe reais (com data de Conclusão ou Tipo O.S. preenchidos).
                        // Linhas de subtotal do Técnico, da Empresa e Total Geral têm Conclusão e Tipo O.S. vazios -> ignoradas!
                        const rawDate = mwColDate !== -1 ? row[mwColDate] : '';
                        const rawTipo = mwColTipo !== -1 ? String(row[mwColTipo] == null ? '' : row[mwColTipo]).trim() : '';
                        const hasDate = (rawDate instanceof Date && !isNaN(rawDate)) || String(rawDate == null ? '' : rawDate).trim() !== '';
                        if (!hasDate && !rawTipo) continue;
                        if (/^(TOTAL|SUBTOTAL)/i.test(rawTipo)) continue;

                        if (hasDate) {
                            const di = extractQzDateInfo(rawDate);
                            if (di && di.y >= 2020 && di.y <= 2035) {
                                detectedYm = di.y + '-' + String(di.m).padStart(2, '0');
                                if (di.d < minDay) minDay = di.d;
                                if (di.d > maxDay) maxDay = di.d;
                            }
                        }

                        if (!curPav) continue;
                        const techKey = curTech || 'SEM TÉCNICO';
                        if (!pavsCents[curPav].techs[techKey]) {
                            pavsCents[curPav].techs[techKey] = { os: 0, mercC: 0, servC: 0, totalC: 0 };
                        }

                        const osVal  = mwColOs !== -1 ? Math.max(0, Math.round(parseFlexNumQz(row[mwColOs]))) : 0;
                        const mercC  = mwColMerc !== -1 ? toCents(row[mwColMerc]) : 0;
                        const servC  = mwColServ !== -1 ? toCents(row[mwColServ]) : 0;
                        const totalC = mwColTot !== -1 ? toCents(row[mwColTot]) : (mercC + servC);

                        const t = pavsCents[curPav].techs[techKey];
                        t.os     += osVal;
                        t.mercC  += mercC;
                        t.servC  += servC;
                        t.totalC += totalC;
                        detailHits++;
                    }
                    if (detailHits > 0) continue;
                }

                // =========================================================================
                // MODO 2: HIERÁRQUICO RESUMIDO (COM LINHAS "Total técnico" / "Total empresa")
                // =========================================================================
                let curPav = null, curTech = null, hierHits = 0;
                for (const row of rows) {
                    const line = row.map(c => String(c == null ? '' : c).trim()).filter(Boolean).join(' ');
                    if (!line) continue;
                    const mEmp = line.match(/^Empresa:\s*(.+)$/i);
                    if (mEmp) { curPav = ensurePav(mEmp[1]); curTech = null; continue; }
                    const mTec = line.match(/^T[ée]cnico:\s*(.+)$/i);
                    if (mTec && curPav) {
                        curTech = mTec[1].trim().toUpperCase();
                        if (!pavsCents[curPav].techs[curTech]) pavsCents[curPav].techs[curTech] = { os: 0, mercC: 0, servC: 0, totalC: 0 };
                        continue;
                    }
                    const mTotTec = line.match(/^Total\s+t[ée]cnico\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i);
                    if (mTotTec && curPav && curTech) {
                        const t = pavsCents[curPav].techs[curTech];
                        t.os = parseInt(mTotTec[1], 10);
                        t.mercC = toCents(mTotTec[2]);
                        t.servC = toCents(mTotTec[3]);
                        t.totalC = toCents(mTotTec[4]) || (t.mercC + t.servC);
                        hierHits++;
                        continue;
                    }
                    const mTotEmp = line.match(/^Total\s+empresa\s+(\d+)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)/i);
                    if (mTotEmp && curPav) {
                        pavsCents[curPav].os = parseInt(mTotEmp[1], 10);
                        pavsCents[curPav].mercC = toCents(mTotEmp[2]);
                        pavsCents[curPav].servC = toCents(mTotEmp[3]);
                        pavsCents[curPav].totalC = toCents(mTotEmp[4]) || (pavsCents[curPav].mercC + pavsCents[curPav].servC);
                        hierHits++;
                    }
                }
                if (hierHits > 0) continue;

                // =========================================================================
                // MODO 3: PLANILHA TABULAR PADRÃO (PAV, Técnico, O.S., Mercadoria, Serviço, Valor Total)
                // =========================================================================
                let hdrIdx = -1;
                let colPav = -1, colTech = -1, colOs = -1, colMerc = -1, colServ = -1, colTot = -1, colDate = -1;
                for (let r = 0; r < Math.min(rows.length, 25); r++) {
                    const normCols = rows[r].map(normQzHeader);
                    const cPav = normCols.findIndex(h => /^(pav|unidade|filial|empresa|loja|ponto de atendimento)$/.test(h) || h.includes('unidade') || h.includes('filial') || h === 'pav');
                    const cTech = normCols.findIndex(h => h.includes('tecnico') || h.includes('mecanico') || h.includes('colaborador') || h.includes('produtivo'));
                    const cMerc = normCols.findIndex(h => h.includes('merc') || h.includes('peca'));
                    const cServ = normCols.findIndex(h => h.includes('serv') || h.includes('mao de obra') || h === 'mo' || h === 'real mo');
                    const cTot = normCols.findIndex(h => h === 'total' || h.includes('valor total') || h.includes('real total') || h.includes('realizado') || h.includes('faturamento'));
                    const cOs = normCols.findIndex(h => h === 'os' || h === 'o s' || h.includes('qtd os') || h.includes('qtde os') || h.includes('ordens') || h === 'qtd');
                    const cDate = normCols.findIndex(h => h.includes('data') || h.includes('conclus') || h.includes('fechamento'));

                    if ((cPav !== -1 || cTech !== -1) && (cMerc !== -1 || cServ !== -1 || cTot !== -1 || cOs !== -1)) {
                        hdrIdx = r;
                        colPav = cPav; colTech = cTech; colOs = cOs; colMerc = cMerc; colServ = cServ; colTot = cTot; colDate = cDate;
                        break;
                    }
                }
                if (hdrIdx === -1) continue;

                for (let r = hdrIdx + 1; r < rows.length; r++) {
                    const row = rows[r];
                    if (!row || !row.some(c => String(c == null ? '' : c).trim() !== '')) continue;

                    const rawPav = colPav !== -1 ? String(row[colPav] || '').trim() : '';
                    const rawTech = colTech !== -1 ? String(row[colTech] || '').trim() : '';
                    const checkStr = (rawPav + ' ' + rawTech).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
                    if (/\b(TOTAL|SUBTOTAL|GERAL|CONSOLIDADO|RESUMO|REDE)\b/.test(checkStr)) continue;

                    const pavKey = ensurePav(rawPav || (qzTechPav !== 'ALL' ? qzTechPav : 'MATRIZ'));
                    if (!pavKey) continue;

                    if (colDate !== -1 && row[colDate]) {
                        const di = extractQzDateInfo(row[colDate]);
                        if (di && di.y >= 2020 && di.y <= 2035) {
                            detectedYm = di.y + '-' + String(di.m).padStart(2, '0');
                            if (di.d < minDay) minDay = di.d;
                            if (di.d > maxDay) maxDay = di.d;
                        }
                    }

                    const osVal = colOs !== -1 ? Math.max(0, Math.round(parseFlexNumQz(row[colOs]))) : (rawTech ? 1 : 0);
                    let mercC = colMerc !== -1 ? toCents(row[colMerc]) : 0;
                    let servC = colServ !== -1 ? toCents(row[colServ]) : 0;
                    let totC  = colTot !== -1 ? toCents(row[colTot]) : 0;
                    if (!totC && (mercC || servC)) totC = mercC + servC;
                    if (!mercC && !servC && totC) {
                        if (qzMetric === 'merc') mercC = totC;
                        else if (qzMetric === 'serv') servC = totC;
                    }
                    if (!osVal && !mercC && !servC && !totC) continue;

                    if (rawTech) {
                        const tKey = rawTech.replace(/^\d+\s*[\-\.)]?\s*/, '').trim().toUpperCase();
                        if (tKey) {
                            if (!pavsCents[pavKey].techs[tKey]) pavsCents[pavKey].techs[tKey] = { os: 0, mercC: 0, servC: 0, totalC: 0 };
                            const t = pavsCents[pavKey].techs[tKey];
                            t.os     += osVal;
                            t.mercC  += mercC;
                            t.servC  += servC;
                            t.totalC += totC;
                        }
                    } else {
                        pavsCents[pavKey].os     += osVal;
                        pavsCents[pavKey].mercC  += mercC;
                        pavsCents[pavKey].servC  += servC;
                        pavsCents[pavKey].totalC += totC;
                    }
                }
            }

            // Converte centavos inteiros -> reais exatos (2 casas) e reconcilia Técnicos -> PAV -> Rede
            const pavs = {};
            let grandOs = 0, grandMercC = 0, grandServC = 0, grandTotC = 0;

            Object.entries(pavsCents).forEach(([pName, pd]) => {
                const techEntries = Object.entries(pd.techs || {});
                const techsOut = {};
                let sumOs = 0, sumMercC = 0, sumServC = 0, sumTotC = 0;

                techEntries.forEach(([tName, t]) => {
                    const tTotC = t.totalC || (t.mercC + t.servC);
                    techsOut[tName] = {
                        os: t.os,
                        merc: t.mercC / 100,
                        serv: t.servC / 100,
                        total: tTotC / 100
                    };
                    sumOs    += t.os;
                    sumMercC += t.mercC;
                    sumServC += t.servC;
                    sumTotC  += tTotC;
                });

                const useTechSum = techEntries.length > 0 && pd.totalC === 0 && pd.os === 0;
                const pOs    = useTechSum ? sumOs : pd.os;
                const pMercC = useTechSum ? sumMercC : pd.mercC;
                const pServC = useTechSum ? sumServC : pd.servC;
                const pTotC  = useTechSum ? sumTotC : (pd.totalC || (pd.mercC + pd.servC));

                pavs[pName] = {
                    os: pOs,
                    merc: pMercC / 100,
                    serv: pServC / 100,
                    total: pTotC / 100,
                    techs: techsOut
                };
                grandOs    += pOs;
                grandMercC += pMercC;
                grandServC += pServC;
                grandTotC  += pTotC;
            });

            if (!Object.keys(pavs).length) {
                throw new Error('Nenhuma empresa/PAV ou técnico reconhecido na planilha Excel.');
            }

            if (!dtIni && detectedYm && minDay <= maxDay) {
                monthKey = detectedYm;
                const [yy, mm] = detectedYm.split('-');
                dtIni = String(minDay).padStart(2, '0') + '/' + mm + '/' + yy;
                dtFim = String(maxDay).padStart(2, '0') + '/' + mm + '/' + yy;
                if (minDay >= 1 && maxDay <= 15) periodKey = 'q1';
                else if (minDay >= 16) periodKey = 'q2';
                else periodKey = 'full';
            }
            if (!dtIni) {
                const [yy, mm] = monthKey.split('-');
                if (periodKey === 'q1') { dtIni = '01/' + mm + '/' + yy; dtFim = '15/' + mm + '/' + yy; }
                else if (periodKey === 'q2') { dtIni = '16/' + mm + '/' + yy; dtFim = '30/' + mm + '/' + yy; }
                else { dtIni = '01/' + mm + '/' + yy; dtFim = '30/' + mm + '/' + yy; }
            }

            const payload = {
                dtIni,
                dtFim,
                os: grandOs,
                merc: grandMercC / 100,
                serv: grandServC / 100,
                total: grandTotC / 100,
                pavs
            };
            return { monthKey, periodKey, payload };
        }

        window.handleQuinzenaExcelUpload = async function (input) {
            const files = Array.from((input && input.files) || []);
            if (!files.length) return;
            try {
                let importedCount = 0;
                let lastRes = null;
                for (const file of files) {
                    const res = await parseQuinzenaOsExcel(file);
                    if (!DB.osQuinzena) DB.osQuinzena = {};
                    if (!DB.osQuinzena[res.monthKey]) DB.osQuinzena[res.monthKey] = {};
                    DB.osQuinzena[res.monthKey][res.periodKey] = res.payload;

                    if (res.periodKey === 'full' || !DB.osQuinzena[res.monthKey].full) {
                        Object.entries(res.payload.pavs || {}).forEach(([pavNm, pd]) => {
                            if (DB.ag && DB.ag[pavNm]) DB.ag[pavNm].os = pd.os;
                            if (DB.agByMonth && DB.agByMonth[res.monthKey] && DB.agByMonth[res.monthKey][pavNm]) {
                                DB.agByMonth[res.monthKey][pavNm].os = pd.os;
                            }
                        });
                    }
                    if (res.periodKey === 'full' && DB.monthsDB && DB.monthsDB[res.monthKey]) {
                        DB.monthsDB[res.monthKey].stores.forEach(st => {
                            const pd = res.payload.pavs[st.loja];
                            if (pd && pd.serv > 0) st.realMo = cRound(pd.serv);
                        });
                        if (typeof clearMonthStageOverrides === 'function') clearMonthStageOverrides(res.monthKey);
                        if (typeof syncTrimestreRealFromMonthsDB === 'function') syncTrimestreRealFromMonthsDB();
                    }
                    // Sincroniza competência ativa caso o Excel seja de outro mês (ex.: Dez/2026)
                    if (DB.monthsDB && DB.monthsDB[res.monthKey] && activeMonth !== res.monthKey) {
                        activeMonth = res.monthKey;
                        const mSel = document.getElementById('monthSelect');
                        if (mSel) mSel.value = activeMonth;
                    }
                    qzPeriod = res.periodKey;
                    document.querySelectorAll('#qzPeriodPills button').forEach(b => b.classList.toggle('on', b.dataset.qp === qzPeriod));
                    importedCount++;
                    lastRes = res;
                }
                if (importedCount > 0 && lastRes) {
                    saveDB();
                    renderAll();
                    const pLbl = lastRes.periodKey === 'q1' ? '1ª Quinzena' : (lastRes.periodKey === 'q2' ? '2ª Quinzena' : 'Mês Completo');
                    const nPavs = Object.keys(lastRes.payload.pavs || {}).length;
                    const nTechs = Object.values(lastRes.payload.pavs || {}).reduce((a, p) => a + Object.keys(p.techs || {}).length, 0);
                    toast('Planilha Excel O.S. importada!', `${pLbl} (${lastRes.payload.dtIni} a ${lastRes.payload.dtFim}) · ${nPavs} PAVs, ${nTechs} técnicos · Total ${fmtBRL(lastRes.payload.total)}`);
                }
            } catch (err) {
                toast('Erro na planilha de Quinzena', err.message || 'Verifique as colunas da planilha Excel (.xlsx/.xls/.csv).');
            } finally {
                if (input) input.value = '';
            }
        };

        let qzTechPav = 'ALL'; // 'ALL' ou nome do PAV para puxar mecânicos da unidade

        window.setQzTechPav = function (pav) {
            qzTechPav = pav || 'ALL';
            const sel = document.getElementById('qzTechPavFilter');
            if (sel && sel.value !== qzTechPav) sel.value = qzTechPav;
            renderQuinzenalPanel();
        };
        window.toggleQzPavFromRow = function (pav) {
            setQzTechPav(qzTechPav === pav ? 'ALL' : pav);
        };
        window.exportQzTechsExcel = function () {
            if (typeof XLSX === 'undefined') { toast('Biblioteca Excel indisponível', 'Recarregue a página.'); return; }
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const mData = (DB.osQuinzena && DB.osQuinzena[mKey]) || (DB.osQuinzena && DB.osQuinzena['2026-11']) || null;
            const pObj = mData ? (mData[qzPeriod] || mData.full || mData.q1 || mData.q2) : null;
            if (!pObj) { toast('Sem dados', 'Importe um PDF de O.S. primeiro.'); return; }
            const isHalf = (qzPeriod === 'q1' || qzPeriod === 'q2');
            const factor = isHalf ? 0.5 : 1.0;
            const out = [];
            Object.entries(pObj.pavs || {}).forEach(([pavNm, pd]) => {
                if (qzTechPav !== 'ALL' && pavNm !== qzTechPav) return;
                Object.entries(pd.techs || {}).forEach(([tNm, td]) => {
                    const mM = getTechMetaVal(pavNm, tNm, 'merc') * factor;
                    const mS = getTechMetaVal(pavNm, tNm, 'serv') * factor;
                    const mT = getTechMetaVal(pavNm, tNm, 'total') * factor;
                    const pctT = mT > 0 ? Math.round((td.total / mT) * 1000) / 10 : 0;
                    out.push({
                        'PAV': pavNm,
                        'Técnico / Mecânico': tNm,
                        'Qtde O.S.': td.os,
                        'Real. Mercadoria (R$)': td.merc,
                        'Meta Mercadoria (R$)': mM,
                        'Real. Serviço (R$)': td.serv,
                        'Meta Serviço (R$)': mS,
                        'Valor Total (R$)': td.total,
                        'Meta Total (R$)': mT,
                        '% Meta Total': mT > 0 ? pctT : '',
                        'Status': mT <= 0 ? 'APOIO' : (td.total >= mT ? 'BATEU' : 'NÃO BATEU')
                    });
                });
            });
            out.sort((a, b) => a.PAV.localeCompare(b.PAV) || b['Valor Total (R$)'] - a['Valor Total (R$)']);
            const ws = XLSX.utils.json_to_sheet(out);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Mecanicos_por_PAV');
            const tag = qzTechPav === 'ALL' ? 'Todos_PAVs' : qzTechPav.replace(/\s+/g, '_');
            XLSX.writeFile(wb, `Mecanicos_${tag}_${qzPeriod}_${mKey}.xlsx`);
            toast('Excel gerado!', `${out.length} mecânico(s) exportados (${qzTechPav === 'ALL' ? 'Todos os PAVs' : qzTechPav}).`);
        };

        function renderQuinzenalPanel() {
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const mData = (DB.osQuinzena && DB.osQuinzena[mKey]) || (DB.osQuinzena && DB.osQuinzena['2026-11']) || null;
            const pObj = mData ? (mData[qzPeriod] || mData.full || mData.q1 || mData.q2) : null;
            const { rows } = getProcessed();

            const tagEl = document.getElementById('qzPeriodTag');
            const subEl = document.getElementById('qzMetricSub');
            const kpiEl = document.getElementById('qzKpisStrip');
            const pavBody = document.getElementById('qzPavBody');
            const pavFoot = document.getElementById('qzPavFoot');
            const techBody = document.getElementById('qzTechBody');
            const techFoot = document.getElementById('qzTechFoot');
            const pavSel = document.getElementById('qzTechPavFilter');
            const pavPillsEl = document.getElementById('qzTechPavPills');
            const pavBannerEl = document.getElementById('qzTechPavBanner');
            const thPavAlvo = document.getElementById('qzPavThAlvo');
            const thReal = document.getElementById('qzTechThReal');
            const thAlvo = document.getElementById('qzTechThAlvo');
            if (!pavBody || !techBody) return;

            if (!pObj) {
                if (tagEl) tagEl.textContent = '· Sem PDF importado para este mês';
                pavBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-3);padding:18px;">Clique em <strong>Importar PDF O.S.</strong> para carregar o relatório do MicroWork.</td></tr>';
                pavFoot.innerHTML = '';
                techBody.innerHTML = '';
                if (techFoot) techFoot.innerHTML = '';
                return;
            }

            const isHalf = (qzPeriod === 'q1' || qzPeriod === 'q2');
            const factor = isHalf ? 0.5 : 1.0;
            const periodLabel = pObj.dtIni && pObj.dtFim ? `${pObj.dtIni} a ${pObj.dtFim}` : (qzPeriod === 'q1' ? '1ª Quinzena (01–15)' : qzPeriod === 'q2' ? '2ª Quinzena (16–31)' : 'Mês Completo');
            const metricName = qzMetric === 'merc' ? 'Total Mercadoria' : (qzMetric === 'serv' ? 'Total Serviço' : 'Valor Total');

            if (tagEl) tagEl.textContent = `· ${periodLabel}`;
            if (subEl) subEl.textContent = `Base: ${isHalf ? '50%' : '100%'} da Meta de ${metricName} · Clique no PAV para puxar os mecânicos`;
            if (thPavAlvo) thPavAlvo.textContent = isHalf ? 'Meta 50%' : 'Meta 100%';
            if (thReal) thReal.textContent = qzTechBasis === 'merc' ? 'Real. Merc.' : (qzTechBasis === 'serv' ? 'Real. Serv.' : 'Real. Total');
            if (thAlvo) thAlvo.textContent = isHalf ? 'Meta 50%' : 'Meta 100%';

            if (pavSel && pavSel.options.length <= 1) {
                rows.forEach(r => {
                    const opt = document.createElement('option');
                    opt.value = r.loja;
                    opt.textContent = r.loja;
                    pavSel.appendChild(opt);
                });
            }
            if (pavSel && pavSel.value !== qzTechPav) pavSel.value = qzTechPav;

            let hitCount = 0;
            let sumOs = 0, sumReal = 0, sumMetaMes = 0, sumMetaAlvo = 0;
            const pavRows = rows.map(r => {
                const pd = (pObj.pavs && pObj.pavs[r.loja]) || { os: 0, merc: 0, serv: 0, total: 0, techs: {} };
                const realVal = cRound(qzMetric === 'merc' ? pd.merc : (qzMetric === 'serv' ? pd.serv : pd.total));
                const metaMes = cRound(getPavOsMeta(r.loja, qzMetric));
                const metaVal = cRound(metaMes * factor);
                const pctVal = metaVal > 0 ? (realVal / metaVal) * 100 : 0;
                const hit = metaVal > 0 && realVal >= metaVal;
                if (hit) hitCount++;
                sumOs += (Number(pd.os) || 0);
                sumReal = cRound(sumReal + realVal);
                sumMetaMes = cRound(sumMetaMes + metaMes);
                sumMetaAlvo = cRound(sumMetaAlvo + metaVal);
                return { loja: r.loja, os: pd.os, merc: pd.merc, serv: pd.serv, total: pd.total, realVal, metaMes, metaVal, pctVal, hit, techCount: Object.keys(pd.techs || {}).length };
            }).sort((a, b) => b.pctVal - a.pctVal);

            // Ranking por Técnico (com Meta Individual Editável: Mercadoria, Serviço e Valor Total)
            const allTechs = [];
            Object.entries(pObj.pavs || {}).forEach(([pavName, pd]) => {
                Object.entries(pd.techs || {}).forEach(([tName, td]) => {
                    const metaMes = cRound(getTechMetaVal(pavName, tName, qzTechBasis));
                    const metaAlvo = cRound(metaMes * factor);
                    const realInd = cRound(qzTechBasis === 'merc' ? td.merc : (qzTechBasis === 'serv' ? td.serv : td.total));
                    const pctInd = metaAlvo > 0 ? (realInd / metaAlvo) * 100 : 0;
                    const hitInd = metaAlvo > 0 && realInd >= metaAlvo;
                    allTechs.push({
                        nome: tName, pav: pavName, os: td.os, serv: td.serv, merc: td.merc, total: td.total,
                        metaMes, metaAlvo, realInd, pctInd, hitInd, hasMeta: metaMes > 0
                    });
                });
            });

            const techsWithMeta = allTechs.filter(t => t.hasMeta);
            const techsHitCount = techsWithMeta.filter(t => t.hitInd).length;

            const redePct = sumMetaAlvo > 0 ? (sumReal / sumMetaAlvo) * 100 : 0;
            const escAttr = (s) => String(s || '').replace(/"/g, '&quot;');
            const escJs = (s) => String(s || '').replace(/'/g, "\\'");

            // Pílulas rápidas de PAV para puxar os mecânicos em 1 clique
            if (pavPillsEl) {
                const pillsHtml = [
                    `<button type="button" class="qz-pav-pill ${qzTechPav === 'ALL' ? 'on' : ''}" onclick="setQzTechPav('ALL')">Todos (${allTechs.length})</button>`
                ];
                rows.forEach(r => {
                    const pd = (pObj.pavs && pObj.pavs[r.loja]) || { techs: {} };
                    const cnt = Object.keys(pd.techs || {}).length;
                    pillsHtml.push(`<button type="button" class="qz-pav-pill ${qzTechPav === r.loja ? 'on' : ''}" onclick="setQzTechPav('${escJs(r.loja)}')">${r.loja} (${cnt})</button>`);
                });
                pavPillsEl.innerHTML = pillsHtml.join('');
            }

            // 4 KPI Cards mostrando os 3 pilares + taxa de batimento
            const totMercMeta = rows.reduce((a, r) => a + getPavOsMeta(r.loja, 'merc') * factor, 0);
            const totServMeta = rows.reduce((a, r) => a + getPavOsMeta(r.loja, 'serv') * factor, 0);
            const totValMeta  = rows.reduce((a, r) => a + getPavOsMeta(r.loja, 'total') * factor, 0);
            const pctM = totMercMeta > 0 ? (pObj.merc / totMercMeta) * 100 : 0;
            const pctS = totServMeta > 0 ? (pObj.serv / totServMeta) * 100 : 0;
            const pctT = totValMeta  > 0 ? (pObj.total / totValMeta) * 100 : 0;

            if (kpiEl) {
                kpiEl.innerHTML = `
                    <div class="qz-kpi-box"><small>Total Mercadoria (${isHalf ? 'Meta 50%' : 'Meta Mês'})</small><strong>${fmtBRL(pObj.merc)} <span style="font-size:11px;color:${pctM >= 100 ? '#d8eb44' : '#ff9c78'};font-weight:800;">(${pctM.toFixed(1)}%)</span></strong><div style="font-size:10px;color:var(--text-3);margin-top:2px;">Meta: ${fmtBRL(totMercMeta)}</div></div>
                    <div class="qz-kpi-box"><small>Total Serviço (${isHalf ? 'Meta 50%' : 'Meta Mês'})</small><strong>${fmtBRL(pObj.serv)} <span style="font-size:11px;color:${pctS >= 100 ? '#d8eb44' : '#ff9c78'};font-weight:800;">(${pctS.toFixed(1)}%)</span></strong><div style="font-size:10px;color:var(--text-3);margin-top:2px;">Meta: ${fmtBRL(totServMeta)}</div></div>
                    <div class="qz-kpi-box"><small>Valor Total (${pObj.os.toLocaleString('pt-BR')} O.S.)</small><strong style="color:var(--lime);">${fmtBRL(pObj.total)} <span style="font-size:11px;color:${pctT >= 100 ? '#d8eb44' : '#8ec5f8'};font-weight:800;">(${pctT.toFixed(1)}%)</span></strong><div style="font-size:10px;color:var(--text-3);margin-top:2px;">Meta: ${fmtBRL(totValMeta)}</div></div>
                    <div class="qz-kpi-box"><small>Bateram (${metricName})</small><strong style="color:${hitCount > 0 ? 'var(--kpi-good)' : 'var(--kpi-warn)'};">${hitCount}/${pavRows.length} PAVs · ${techsHitCount}/${techsWithMeta.length} Téc.</strong><div style="font-size:10px;color:var(--text-3);margin-top:2px;">${isHalf ? 'Apuração Quinzenal (50%)' : 'Apuração Mês Completo (100%)'}</div></div>
                `;
            }

            pavBody.innerHTML = pavRows.map(pr => {
                const badge = pr.hit
                    ? `<span class="status-chip lime"><i class="fa-solid fa-check"></i> ${pr.pctVal.toFixed(1)}%</span>`
                    : `<span class="status-chip coral">${pr.pctVal.toFixed(1)}%</span>`;
                const isSel = qzTechPav === pr.loja;
                return `<tr class="${isSel ? 'qz-pav-row-active' : ''}" onclick="toggleQzPavFromRow('${escJs(pr.loja)}')" title="Clique para puxar os ${pr.techCount} mecânico(s) de ${escAttr(pr.loja)}">
                    <td style="font-weight:800;color:var(--text-1);">${pr.loja} <span style="font-size:10px;color:${isSel ? 'var(--lime)' : 'var(--text-3)'};font-weight:700;">(${pr.techCount})</span></td>
                    <td style="text-align:center;font-weight:800;">${pr.os}</td>
                    <td style="text-align:right;font-weight:800;">${fmtBRL(pr.realVal)}</td>
                    <td style="text-align:right;" onclick="event.stopPropagation()">
                        <input type="text" inputmode="decimal" class="qz-meta-in"
                               data-pav="${escAttr(pr.loja)}" data-metric="${qzMetric}"
                               value="${pr.metaMes > 0 ? fmtBRL(pr.metaMes) : ''}" placeholder="R$ 0,00"
                               onblur="formatMoneyInput(this)"
                               onchange="savePavOsMetaInline(this)">
                    </td>
                    <td style="text-align:right;color:var(--text-2);font-weight:700;">${fmtBRL(pr.metaVal)}</td>
                    <td style="text-align:center;">${badge}</td>
                </tr>`;
            }).join('');

            pavFoot.innerHTML = `<tr style="cursor:pointer;" onclick="setQzTechPav('ALL')" title="Mostrar mecânicos de todos os PAVs">
                <td>TOTAL REDE</td>
                <td style="text-align:center;">${sumOs}</td>
                <td style="text-align:right;">${fmtBRL(sumReal)}</td>
                <td style="text-align:right;">${fmtBRL(sumMetaMes)}</td>
                <td style="text-align:right;">${fmtBRL(sumMetaAlvo)}</td>
                <td style="text-align:center;"><span class="status-chip ${redePct >= 100 ? 'lime' : 'steel'}">${redePct.toFixed(1)}% ${redePct >= 100 ? '· BATEU' : ''}</span></td>
            </tr>`;

            const techList = allTechs.filter(t => qzTechPav === 'ALL' || t.pav === qzTechPav);
            techList.sort((a, b) => {
                if (a.hasMeta && b.hasMeta && b.pctInd !== a.pctInd) return b.pctInd - a.pctInd;
                return b.realInd - a.realInd || b.os - a.os;
            });

            // Banner resumo do PAV selecionado
            if (pavBannerEl) {
                if (qzTechPav !== 'ALL') {
                    const pdSel = (pObj.pavs && pObj.pavs[qzTechPav]) || { os: 0, merc: 0, serv: 0, total: 0 };
                    const tAct = techList.filter(x => x.hasMeta);
                    const tHit = tAct.filter(x => x.hitInd).length;
                    pavBannerEl.classList.add('show');
                    pavBannerEl.innerHTML = `
                        <div>
                            <strong style="color:var(--lime);">${qzTechPav}</strong>
                            <span style="color:var(--text-2);margin-left:6px;">${techList.length} mecânico(s) · <strong>${tHit}/${tAct.length}</strong> na meta · Merc: <strong>${fmtBRL(pdSel.merc)}</strong> · Serv: <strong>${fmtBRL(pdSel.serv)}</strong> · Total: <strong>${fmtBRL(pdSel.total)}</strong></span>
                        </div>
                        <button type="button" class="qz-pav-pill" onclick="setQzTechPav('ALL')" style="padding:2px 8px;font-size:10px;">Ver todos</button>
                    `;
                } else {
                    pavBannerEl.classList.remove('show');
                    pavBannerEl.innerHTML = '';
                }
            }

            techBody.innerHTML = techList.map((t, idx) => {
                const statusHtml = !t.hasMeta
                    ? '<span class="status-chip taupe">Apoio</span>'
                    : (t.hitInd
                        ? `<span class="status-chip lime"><i class="fa-solid fa-check"></i> ${t.pctInd.toFixed(0)}%</span>`
                        : `<span class="status-chip coral">${t.pctInd.toFixed(0)}%</span>`);
                return `<tr>
                    <td style="font-weight:700;color:var(--text-1);white-space:normal;line-height:1.25;min-width:120px;" title="${escAttr(t.nome)}"><span style="color:var(--text-3);margin-right:5px;">${idx + 1}º</span>${t.nome}</td>
                    <td style="color:var(--text-2);font-size:10px;white-space:normal;line-height:1.2;">${t.pav}</td>
                    <td style="text-align:center;font-weight:800;color:var(--lime);">${t.os}</td>
                    <td style="text-align:right;font-weight:800;">${fmtBRL(t.realInd)}</td>
                    <td style="text-align:right;" onclick="event.stopPropagation()">
                        <input type="text" inputmode="decimal" class="qz-meta-in"
                               data-pav="${escAttr(t.pav)}" data-nome="${escAttr(t.nome)}" data-basis="${qzTechBasis}"
                               value="${t.metaMes > 0 ? fmtBRL(t.metaMes) : ''}" placeholder="R$ 0,00"
                               onblur="formatMoneyInput(this)"
                               onchange="saveTechMetaInline(this)">
                    </td>
                    <td style="text-align:right;color:var(--text-2);font-weight:700;">${t.hasMeta ? fmtBRL(t.metaAlvo) : '—'}</td>
                    <td style="text-align:center;">${statusHtml}</td>
                </tr>`;
            }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text-3);padding:14px;">Nenhum técnico neste filtro.</td></tr>';

            if (techFoot) {
                const tOsSum = techList.reduce((a, b) => a + b.os, 0);
                const tRealSum = techList.reduce((a, b) => a + b.realInd, 0);
                const tMetaMesSum = techList.reduce((a, b) => a + b.metaMes, 0);
                const tMetaAlvoSum = techList.reduce((a, b) => a + b.metaAlvo, 0);
                const tPctSum = tMetaAlvoSum > 0 ? (tRealSum / tMetaAlvoSum) * 100 : 0;
                techFoot.innerHTML = techList.length ? `<tr>
                    <td colspan="2">${qzTechPav === 'ALL' ? 'TOTAL TÉCNICOS (REDE)' : 'SUBTOTAL · ' + qzTechPav}</td>
                    <td style="text-align:center;">${tOsSum}</td>
                    <td style="text-align:right;">${fmtBRL(tRealSum)}</td>
                    <td style="text-align:right;">${fmtBRL(tMetaMesSum)}</td>
                    <td style="text-align:right;">${fmtBRL(tMetaAlvoSum)}</td>
                    <td style="text-align:center;"><span class="status-chip ${tPctSum >= 100 ? 'lime' : 'steel'}">${tPctSum.toFixed(1)}%</span></td>
                </tr>` : '';
            }
        }


        function computeBufferFingerprint(buf) {
            const bytes = new Uint8Array(buf);
            let h = 2166136261 >>> 0;
            const step = Math.max(1, Math.floor(bytes.length / 4096));
            for (let i = 0; i < bytes.length; i += step) {
                h ^= bytes[i];
                h = Math.imul(h, 16777619) >>> 0;
            }
            return `${bytes.length}_${h.toString(16)}`;
        }

        function syncTrimestreRealFromMonthsDB() {
            if (!DB || !DB.trimestreReal || !DB.monthsDB) return;
            const triKeys = Array.isArray(DB.trimestreReal.months) && DB.trimestreReal.months.length
                ? DB.trimestreReal.months
                : ['2026-09', '2026-10', '2026-11'];
            const refStores = (DB.monthsDB['2026-11'] && DB.monthsDB['2026-11'].stores) || [];
            if (!DB.trimestreReal.pavs) DB.trimestreReal.pavs = {};
            let totP = 0, totM = 0;
            refStores.forEach(ref => {
                let pSum = 0, mSum = 0;
                triKeys.forEach(tk => {
                    const st = ((DB.monthsDB[tk] && DB.monthsDB[tk].stores) || []).find(x => x.loja === ref.loja);
                    if (st) {
                        pSum = cRound(pSum + (Number(st.realPecas) || 0));
                        mSum = cRound(mSum + (Number(st.realMo) || 0));
                    }
                });
                const prev = DB.trimestreReal.pavs[ref.loja] || {};
                DB.trimestreReal.pavs[ref.loja] = Object.assign({}, prev, {
                    pecas: pSum,
                    mo: mSum,
                    total: cRound(pSum + mSum)
                });
                totP = cRound(totP + pSum);
                totM = cRound(totM + mSum);
            });
            DB.trimestreReal.totals = { pecas: totP, mo: totM, total: cRound(totP + totM) };
        }

        window.handleExcelUpload = async function (input) {
            const files = Array.from(input.files || []);
            if (!files.length || typeof XLSX === 'undefined') return;
            const mKey = activeMonth === 'ALL_YEAR' ? '2026-11' : activeMonth;
            const mStores = DB.monthsDB[mKey].stores;
            const summaryLogs = [];
            const batchFingerprints = new Set();
            let anyUpdated = false;

            for (const file of files) {
                try {
                    const buf = await file.arrayBuffer();
                    const fp = computeBufferFingerprint(buf);
                    if (batchFingerprints.has(fp)) {
                        summaryLogs.push(`${file.name}: ignorado (arquivo duplicado no mesmo envio)`);
                        continue;
                    }
                    batchFingerprints.add(fp);

                    if (/ordem\s+de\s+servi[cç]os?\s+por\s+t[eé]cnico/i.test(file.name || '') && !/\.pdf$/i.test(file.name || '')) {
                        const qzRes = await parseQuinzenaOsExcel(file);
                        if (!DB.osQuinzena) DB.osQuinzena = {};
                        if (!DB.osQuinzena[qzRes.monthKey]) DB.osQuinzena[qzRes.monthKey] = {};
                        DB.osQuinzena[qzRes.monthKey][qzRes.periodKey] = qzRes.payload;
                        if (DB.monthsDB && DB.monthsDB[qzRes.monthKey] && activeMonth !== qzRes.monthKey) {
                            activeMonth = qzRes.monthKey;
                            const mSel = document.getElementById('monthSelect');
                            if (mSel) mSel.value = activeMonth;
                        }
                        qzPeriod = qzRes.periodKey;
                        document.querySelectorAll('#qzPeriodPills button').forEach(b => b.classList.toggle('on', b.dataset.qp === qzPeriod));
                        const pLbl = qzRes.periodKey === 'q1' ? '1ª Quinzena' : (qzRes.periodKey === 'q2' ? '2ª Quinzena' : 'Mês Completo');
                        const nTechs = Object.values(qzRes.payload.pavs || {}).reduce((a, p) => a + Object.keys(p.techs || {}).length, 0);
                        logs.push(`Excel O.S. (${pLbl} ${qzRes.payload.dtIni}–${qzRes.payload.dtFim}): ${qzRes.payload.os} O.S. · ${nTechs} técnicos · Total ${fmtBRL(qzRes.payload.total)}`);
                        continue;
                    }
                    if (/\.pdf$/i.test(file.name || '')) {
                        const pdfRes = await parseMicroworkOsPdf(file);
                        if (!DB.osQuinzena) DB.osQuinzena = {};
                        if (!DB.osQuinzena[pdfRes.monthKey]) DB.osQuinzena[pdfRes.monthKey] = {};
                        DB.osQuinzena[pdfRes.monthKey][pdfRes.periodKey] = pdfRes.payload;
                        if (pdfRes.periodKey === 'full' || !DB.osQuinzena[pdfRes.monthKey].full) {
                            Object.entries(pdfRes.payload.pavs || {}).forEach(([pavNm, pd]) => {
                                if (DB.ag && DB.ag[pavNm]) DB.ag[pavNm].os = pd.os;
                                if (DB.agByMonth && DB.agByMonth[pdfRes.monthKey] && DB.agByMonth[pdfRes.monthKey][pavNm]) {
                                    DB.agByMonth[pdfRes.monthKey][pavNm].os = pd.os;
                                }
                            });
                        }
                        if (pdfRes.periodKey === 'full' && DB.monthsDB[pdfRes.monthKey]) {
                            DB.monthsDB[pdfRes.monthKey].stores.forEach(st => {
                                const pd = pdfRes.payload.pavs[st.loja];
                                st.realMo = pd ? cRound(pd.serv) : 0;
                            });
                            clearMonthStageOverrides(pdfRes.monthKey);
                            syncTrimestreRealFromMonthsDB();
                        }
                        qzPeriod = pdfRes.periodKey;
                        document.querySelectorAll('#qzPeriodPills button').forEach(b => b.classList.toggle('on', b.dataset.qp === qzPeriod));
                        const pTxt = pdfRes.periodKey === 'q1' ? '1ª Quinzena (01–15)' : (pdfRes.periodKey === 'q2' ? '2ª Quinzena (16–31)' : 'Mês Completo');
                        summaryLogs.push(`PDF O.S. (${pTxt}): ${pdfRes.payload.os} O.S. · MO ${fmtBRL(pdfRes.payload.serv)} (substituído)`);
                        anyUpdated = true;
                        continue;
                    }
                    if (/\.csv$/i.test(file.name || '')) {
                        let txt = new TextDecoder('utf-8').decode(buf);
                        if (txt.includes('\uFFFD')) txt = new TextDecoder('iso-8859-1').decode(buf);
                        const csvRows = parseDelimitedCsvText(txt);
                        const flatRes = tryParseDatedFlatRows(csvRows, file.name);
                        if (flatRes) {
                            summaryLogs.push(`${flatRes.label} por data (${flatRes.months.map(formatMonthShort).join(', ')})`);
                            anyUpdated = true;
                            continue;
                        }
                        const mwCsv = parseMicroworkRows(csvRows, file.name);
                        if (mwCsv) {
                            let totP = 0, totL = 0, lUpd = 0;
                            mStores.forEach(st => {
                                const d = mwCsv.byStore[st.loja];
                                const val = d ? cRound(d.realPecas) : 0;
                                st.realPecas = val;
                                totP = cRound(totP + val);
                                if (d) { totL = cRound(totL + (Number(d.lucro) || 0)); lUpd++; }
                            });
                            if (DB.pv && totL > 0) DB.pv.lucro = cRound(totL);
                            syncTrimestreRealFromMonthsDB();
                            summaryLogs.push(`Peças (${getMonthLabel(mKey)}): ${fmtBRL(totP)} (${lUpd} PAVs · CSV)`);
                            anyUpdated = true;
                            continue;
                        }
                    }
                    const wb = XLSX.read(new Uint8Array(buf), { type: 'array', cellDates: true });
                    const firstSheetRows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
                    const flatXlsx = tryParseDatedFlatRows(firstSheetRows, file.name);
                    if (flatXlsx) {
                        summaryLogs.push(`${flatXlsx.label} por data (${flatXlsx.months.map(formatMonthShort).join(', ')})`);
                        anyUpdated = true;
                        continue;
                    }
                    const detected3M = tryParseThreeMonthsWorkbook(wb, file.name);
                    if (detected3M && detected3M.length >= 1) {
                        if (detected3M.length >= 3) DB.trimestreMonths = detected3M.slice(-3);
                        const lblM = detected3M.length >= 2
                            ? `Multi-mês (${detected3M.map(formatMonthShort).join(', ')})`
                            : `Competência por data (${formatMonthShort(detected3M[0])})`;
                        summaryLogs.push(lblM);
                        anyUpdated = true;
                        continue;
                    }
                    let fileMatched = false;
                    const sheetTypeHandled = new Set();

                    wb.SheetNames.forEach(sName => {
                        const rows = XLSX.utils.sheet_to_json(wb.Sheets[sName], { header: 1, defval: '' });

                        // 0. Tenta planilha de Escala (ESCALA POS VENDAS SLZ / ESCALA MECANICO)
                        const escParsed = parseEscalaRows(rows, sName, file.name);
                        if (escParsed) {
                            const refMonth = escParsed.targetMonth || (activeMonth === 'ALL_YEAR' ? '2026-12' : activeMonth);
                            const refIdx = Math.max(0, MONTHS.findIndex(m => m.k === refMonth));
                            // Recalcula o rodízio anual de 12 meses ancorado exatamente no mês da planilha importada
                            const newYearMap = {};
                            MONTHS.forEach((m, mIdx) => {
                                newYearMap[m.k] = escParsed.list.map(emp => {
                                    if (emp.folgaDia === 'sab') return buildEmpWithDay(emp, 'sab');
                                    const baseDayIdx = WORKDAYS_5.indexOf(emp.folgaDia);
                                    if (baseDayIdx === -1) return buildEmpWithDay(emp, 'ferias');
                                    const shift = ((mIdx - refIdx) % 5 + 5) % 5;
                                    const rotDay = WORKDAYS_5[(baseDayIdx + shift) % 5];
                                    return buildEmpWithDay(emp, rotDay);
                                });
                            });
                            ESCALA_YEAR = newYearMap;
                            escActiveMonth = refMonth;
                            ESCALA = ESCALA_YEAR[escActiveMonth];
                            saveEscala();
                            let extraOrg = '';
                            if (escParsed.hasLocalCol) {
                                syncOrgFromEscalaList(escParsed.list);
                                extraOrg = ' + Organograma sincronizado';
                            }
                            const ferCnt = escParsed.list.filter(x => x.folgaDia === 'ferias').length;
                            summaryLogs.push(`Escala (${getMonthLabel(refMonth)}): ${escParsed.list.length} colab. (${ferCnt} férias)${extraOrg}`);
                            fileMatched = true; anyUpdated = true;
                            return;
                        }

                        // 1. Tenta relatórios Microwork (Peças, Serviços/MO, Agendamentos) — substituição integral, sem somar abas duplicadas
                        const mw = parseMicroworkRows(rows, sName);
                        if (mw) {
                            if (sheetTypeHandled.has(mw.reportType)) {
                                return; // evita somar segunda aba duplicada do mesmo relatório no arquivo
                            }
                            sheetTypeHandled.add(mw.reportType);
                            let lojasUpd = 0;
                            const datedMonths = Object.keys(mw.byMonthStore || {}).filter(mk => DB.monthsDB && DB.monthsDB[mk]).sort();
                            if (mw.reportType === 'PECAS') {
                                if (datedMonths.length > 0) {
                                    datedMonths.forEach(mk => {
                                        let totP = 0, totL = 0, lUpd = 0;
                                        (DB.monthsDB[mk].stores || []).forEach(st => {
                                            const d = mw.byMonthStore[mk][st.loja];
                                            const val = d ? cRound(d.realPecas) : 0;
                                            st.realPecas = val;
                                            totP = cRound(totP + val);
                                            if (d) { totL = cRound(totL + (Number(d.lucro) || 0)); lUpd++; }
                                        });
                                        clearMonthStageOverrides(mk);
                                        summaryLogs.push(`Peças (${formatMonthShort(mk)}): ${fmtBRL(totP)} (${lUpd} PAVs · por data)`);
                                    });
                                    if (!datedMonths.includes(mKey) && datedMonths.length === 1) {
                                        const onlyMk = datedMonths[0];
                                        activeMonth = onlyMk;
                                        const mSel = document.getElementById('monthSelect');
                                        if (mSel) mSel.value = onlyMk;
                                    }
                                } else {
                                    let totP = 0, totL = 0;
                                    mStores.forEach(st => {
                                        const d = mw.byStore[st.loja];
                                        const val = d ? cRound(d.realPecas) : 0;
                                        st.realPecas = val;
                                        totP = cRound(totP + val);
                                        if (d) {
                                            totL = cRound(totL + (Number(d.lucro) || 0));
                                            lojasUpd++;
                                        }
                                    });
                                    if (DB.pv && totL > 0) DB.pv.lucro = cRound(totL);
                                    summaryLogs.push(`Peças (${getMonthLabel(mKey)}): ${fmtBRL(totP)} (${lojasUpd} PAVs · base documento)`);
                                }
                                syncTrimestreRealFromMonthsDB();
                                fileMatched = true; anyUpdated = true;
                            } else if (mw.reportType === 'SERVICOS') {
                                if (datedMonths.length > 0) {
                                    datedMonths.forEach(mk => {
                                        let totM = 0, totOs = 0, lUpd = 0;
                                        (DB.monthsDB[mk].stores || []).forEach(st => {
                                            const d = mw.byMonthStore[mk][st.loja];
                                            const val = d ? cRound(d.realMo) : 0;
                                            st.realMo = val;
                                            if (d && d.hasIndividualOs) {
                                                if (DB.agByMonth && DB.agByMonth[mk] && DB.agByMonth[mk][st.loja]) {
                                                    DB.agByMonth[mk][st.loja].os = d.osCount;
                                                }
                                                if (mk === activeMonth && DB.ag && DB.ag[st.loja]) {
                                                    DB.ag[st.loja].os = d.osCount;
                                                }
                                            }
                                            totM = cRound(totM + val);
                                            if (d) { totOs += d.osCount; lUpd++; }
                                        });
                                        clearMonthStageOverrides(mk);
                                        summaryLogs.push(`Serviços/MO (${formatMonthShort(mk)}): ${fmtBRL(totM)} · ${totOs} O.S. (${lUpd} PAVs · por data)`);
                                    });
                                } else {
                                    let totM = 0, totOs = 0;
                                    mStores.forEach(st => {
                                        const d = mw.byStore[st.loja];
                                        const val = d ? cRound(d.realMo) : 0;
                                        st.realMo = val;
                                        if (!DB.ag[st.loja]) DB.ag[st.loja] = { metaAg: 15, agend: 0, compar: 0, ativos: 0, os: 0, retornos: 0, tsi: 88, valorAg: 0, tipos: {} };
                                        if (d && d.hasIndividualOs) {
                                            DB.ag[st.loja].os = d.osCount;
                                            if (DB.agByMonth && DB.agByMonth[mKey] && DB.agByMonth[mKey][st.loja]) {
                                                DB.agByMonth[mKey][st.loja].os = d.osCount;
                                            }
                                        }
                                        totM = cRound(totM + val);
                                        if (d) {
                                            totOs += d.osCount;
                                            lojasUpd++;
                                        }
                                    });
                                    summaryLogs.push(`Serviços/MO (${getMonthLabel(mKey)}): ${fmtBRL(totM)} · ${totOs} O.S. (${lojasUpd} PAVs · base documento)`);
                                }
                                syncTrimestreRealFromMonthsDB();
                                fileMatched = true; anyUpdated = true;
                            } else if (mw.reportType === 'AGENDAMENTOS') {
                                let totAg = 0, totCp = 0;
                                if (!DB.agByMonth) DB.agByMonth = {};
                                const cleanAg = {};
                                const cleanTri = {};
                                mStores.forEach(st => {
                                    const d = mw.byStore[st.loja];
                                    const base = (DB.agByMonth[mKey] && DB.agByMonth[mKey][st.loja]) || (DB.ag && DB.ag[st.loja]) || { metaAg: 15, tsi: 90 };
                                    const agend = d ? d.agend : 0;
                                    const compar = d ? d.compar : 0;
                                    const valAg = d ? cRound(d.valorAg) : 0;
                                    cleanAg[st.loja] = {
                                        metaAg: base.metaAg || 15,
                                        agend,
                                        compar,
                                        ativos: agend,
                                        os: d ? Math.max(d.osEst || 0, compar) : 0,
                                        retornos: 0,
                                        tsi: base.tsi || 90,
                                        valorAg: valAg,
                                        tipos: d ? (d.tipos || {}) : {}
                                    };
                                    cleanTri[st.loja] = { ag: agend, comp: compar, valor: valAg };
                                    totAg += agend;
                                    totCp += compar;
                                    if (d) lojasUpd++;
                                });
                                DB.agByMonth[mKey] = cleanAg;
                                DB.ag = JSON.parse(JSON.stringify(cleanAg));
                                if (DB.trimestreReal) {
                                    if (!DB.trimestreReal.agByMonth) DB.trimestreReal.agByMonth = {};
                                    DB.trimestreReal.agByMonth[mKey] = cleanTri;
                                }
                                summaryLogs.push(`Agendamentos (${getMonthLabel(mKey)}): ${totAg} agend. / ${totCp} comp. (${lojasUpd} PAVs · base documento)`);
                                fileMatched = true; anyUpdated = true;
                            }
                            return;
                        }

                        // 2. Fallback: Planilha consolidada de Metas & Realizados (detecção inteligente de colunas)
                        if (sheetTypeHandled.has('CONSOLIDADA')) return;
                        let consHdrIdx = -1;
                        let cMap = { loja: 0, metaPecas: -1, realPecas: -1, metaMo: -1, realMo: -1 };
                        for (let i = 0; i < Math.min(rows.length, 15); i++) {
                            const nr = (rows[i] || []).map(normHeaderStr);
                            const iL = nr.findIndex(c => c.includes('PAV') || c.includes('UNIDADE') || c.includes('LOJA') || c.includes('EMPRESA'));
                            const iMP = nr.findIndex(c => c.includes('META') && c.includes('PECA'));
                            const iRP = nr.findIndex(c => (c.includes('REAL') && c.includes('PECA')) || c === 'PECAS');
                            const iMM = nr.findIndex(c => c.includes('META') && (c.includes('SERV') || c.includes('MO') || c.includes('M.O')));
                            const iRM = nr.findIndex(c => ((c.includes('REAL') || c.includes('VALOR') || c.includes('VLR')) && (c.includes('SERV') || c.includes('MO') || c.includes('M.O'))) || c === 'SERVICOS' || c === 'SERVICO' || c === 'MO' || c === 'M.O.');
                            if (iL !== -1 && (iMP !== -1 || iRP !== -1 || iMM !== -1 || iRM !== -1)) {
                                consHdrIdx = i;
                                cMap = { loja: iL, metaPecas: iMP, realPecas: iRP, metaMo: iMM, realMo: iRM };
                                break;
                            }
                        }

                        let consCount = 0;
                        rows.forEach((r, idx) => {
                            if (idx <= consHdrIdx || !Array.isArray(r) || r.length < 2) return;
                            if (isSummaryRow(r)) return;
                            const stName = resolveStore(r[cMap.loja]);
                            if (!stName) return;
                            const target = mStores.find(s => s.loja === stName);
                            if (!target) return;

                            if (consHdrIdx !== -1) {
                                let touched = false;
                                if (cMap.metaPecas !== -1 && String(r[cMap.metaPecas] ?? '').trim() !== '') { target.metaPecas = parseNum(r[cMap.metaPecas]); touched = true; }
                                if (cMap.realPecas !== -1 && String(r[cMap.realPecas] ?? '').trim() !== '') { target.realPecas = Number(parseNum(r[cMap.realPecas]).toFixed(2)); touched = true; }
                                if (cMap.metaMo !== -1 && String(r[cMap.metaMo] ?? '').trim() !== '') { target.metaMo = parseNum(r[cMap.metaMo]); touched = true; }
                                if (cMap.realMo !== -1 && String(r[cMap.realMo] ?? '').trim() !== '') { target.realMo = Number(parseNum(r[cMap.realMo]).toFixed(2)); touched = true; }
                                if (touched) consCount++;
                            } else if (r.length >= 7 && parseNum(r[1]) > 0) {
                                // Compatibilidade com planilha antiga sem cabeçalho
                                target.metaPecas = parseNum(r[1]);
                                target.realPecas = Number(parseNum(r[3]).toFixed(2));
                                target.metaMo = parseNum(r[5]);
                                target.realMo = Number(parseNum(r[6]).toFixed(2));
                                consCount++;
                            }
                        });
                        if (consCount > 0) {
                            sheetTypeHandled.add('CONSOLIDADA');
                            syncTrimestreRealFromMonthsDB();
                            summaryLogs.push(`Consolidada (${getMonthLabel(mKey)}): ${consCount} unidades substituídas`);
                            fileMatched = true; anyUpdated = true;
                        }
                    });

                    if (!fileMatched) summaryLogs.push(`${file.name}: formato não reconhecido`);
                } catch (err) {
                    console.error(err);
                    const errMsg = (err && err.message) ? String(err.message) : 'Falha na leitura do arquivo';
                    summaryLogs.push(`Erro ao ler ${file.name}: ${errMsg}`);
                }
            }

            input.value = '';
            if (anyUpdated) {
                clearMonthStageOverrides(mKey);
                saveDB();
                renderAll();
                refreshUploadCenterModal();
                const logBox = document.getElementById('ucLogBox');
                if (logBox) {
                    logBox.style.display = 'block';
                    logBox.innerHTML = `<strong style="color:var(--lime);">Última atualização (${new Date().toLocaleTimeString('pt-BR', {hour:'2-digit',minute:'2-digit'})}):</strong> ${summaryLogs.join(' · ')}`;
                }
                toast('Dados atualizados!', summaryLogs.join(' · '));
            } else {
                const logBox = document.getElementById('ucLogBox');
                if (logBox) {
                    logBox.style.display = 'block';
                    logBox.innerHTML = `<strong style="color:var(--coral);">Atenção:</strong> ${summaryLogs.join(' · ') || 'Nenhuma coluna de Peças, Serviços (MO) ou PAV foi reconhecida neste arquivo.'}`;
                }
                toast('Nenhum dado importado', summaryLogs.join(' · ') || 'Verifique se o arquivo é um relatório Microwork ou planilha consolidada.');
            }
        };

        window.exportToExcel = function () {
            if (typeof XLSX === 'undefined') return;
            const { rows, sum } = getProcessed();
            const aoa = [
                ['PAV / UNIDADE', 'META PEÇAS', 'REAL. PEÇAS', 'META SERVIÇOS', 'REAL. SERVIÇOS', 'TOTAL REALIZADO', 'META TOTAL', '% GERAL', 'AGENDADOS', 'COMPARECERAM', 'O.S. MÊS'],
                ...rows.map(r => [r.loja, r.metaPecas, r.realPecas, r.metaMo, r.realMo, r.realTotal, r.metaTotal, Number(r.atingTotal.toFixed(2)), r.ag.agend || 0, r.ag.compar || 0, r.ag.os || 0]),
                ['TOTAL REDE', sum.mp, Number(sum.rp.toFixed(2)), sum.mm, Number(sum.rm.toFixed(2)), Number(sum.rt.toFixed(2)), sum.mt, Number(sum.ating.toFixed(2)), sum.agend, sum.compar, sum.os]
            ];
            const ws = XLSX.utils.aoa_to_sheet(aoa);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Alvorada_KPIs');
            XLSX.writeFile(wb, `Alvorada_Glass_CRM_${activeMonth}.xlsx`);
            toast('Excel exportado', `Relatório de ${getMonthLabel(activeMonth)} baixado com sucesso.`);
        };

        // Drag & drop global de arquivos Excel
        let dragDepth = 0;
        window.addEventListener('dragenter', e => {
            if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
                dragDepth++;
                document.getElementById('dropOverlay').classList.add('active');
            }
        });
        window.addEventListener('dragover', e => {
            if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) e.preventDefault();
        });
        window.addEventListener('dragleave', () => {
            dragDepth = Math.max(0, dragDepth - 1);
            if (dragDepth === 0) document.getElementById('dropOverlay').classList.remove('active');
        });
        window.addEventListener('drop', e => {
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
                e.preventDefault();
                dragDepth = 0;
                document.getElementById('dropOverlay').classList.remove('active');
                window.handleExcelUpload({ files: e.dataTransfer.files, value: '' });
            }
        });


        // ==================== 10. MODO REUNIÃO (TELA CHEIA · CONTROLE MANUAL) ====================

        // ==================== ÚLTIMOS 3 MESES · MOTOR DE DESEMPENHO + AUTO-RECONHECIMENTO DE ARQUIVO ====================
        let triScope = 'total';
        let triPav = 'ALL';
        let triViewMode = 'fat'; // 'fat' (Faturamento) | 'ag' (Agendamentos)
        let triPeriodMode = 'trim3'; // 'active3' (Out/Nov/Dez com dados mensais) | 'trim3' (Set/Out/Nov trimestre)
        let triChartInstance = null;

        const TRI_MONTH_NAMES = {
            '01': 'Jan', '02': 'Fev', '03': 'Mar', '04': 'Abr', '05': 'Mai', '06': 'Jun',
            '07': 'Jul', '08': 'Ago', '09': 'Set', '10': 'Out', '11': 'Nov', '12': 'Dez'
        };

        const MW_CODE_TO_PAV = Object.assign({
            AFR: 'AFRICANOS', AME: 'JARDIM AMÉRICA', ANJ: 'ANJO DA GUARDA',
            ARA: 'ARAÇAGY', BOA: 'BOA SORTE', BSO: 'BOA SORTE',
            COH: 'COHAB', COP: 'CIDADE OPERARIA', 'PAÇ': 'MAIOBÃO', PAC: 'MAIOBÃO',
            MAI: 'MAIOBÃO', SAO: 'MATRIZ', MAT: 'MATRIZ', HOL: 'MATRIZ'
        }, (window.ALVORADA_CONFIG && window.ALVORADA_CONFIG.microworkCompanyMap) || {});

        function detectMonthKeyFromText(str, fallbackYear) {
            if (str === null || str === undefined || str === '') return null;
            if (str instanceof Date && !isNaN(str.getTime())) {
                const h = str.getUTCHours();
                const adj = (h >= 21 || h <= 3) ? new Date(str.getTime() + 4 * 3600 * 1000) : str;
                return `${adj.getUTCFullYear()}-${String(adj.getUTCMonth() + 1).padStart(2, '0')}`;
            }
            if (typeof str === 'number' && str > 40000 && str < 65000) {
                const d = new Date(Math.round((str - 25569) * 86400 * 1000));
                if (!isNaN(d.getTime())) return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
            }
            const s = String(str).trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
            const yrMatch = s.match(/\b(202[0-9])\b/);
            const yr = yrMatch ? yrMatch[1] : (fallbackYear || '2026');
            let m = s.match(/\b(202[0-9])[-\/\.](0?[1-9]|1[0-2])\b/);
            if (m) return `${m[1]}-${String(m[2]).padStart(2, '0')}`;
            m = s.match(/\b(?:[0-3]?\d[\/\-])?(0?[1-9]|1[0-2])[\/\-](202[0-9])\b/);
            if (m) return `${m[2]}-${String(m[1]).padStart(2, '0')}`;
            const map = [
                ['01', /\b(JAN|JANEIRO|JANUARY)\b/], ['02', /\b(FEV|FEB|FEVEREIRO|FEBRUARY)\b/], ['03', /\b(MAR|MARCO|MARCH)\b/],
                ['04', /\b(ABR|APR|ABRIL|APRIL)\b/], ['05', /\b(MAI|MAY|MAIO)\b/], ['06', /\b(JUN|JUNHO|JUNE)\b/],
                ['07', /\b(JUL|JULHO|JULY)\b/], ['08', /\b(AGO|AUG|AGOSTO|AUGUST)\b/], ['09', /\b(SET|SEP|SETEMBRO|SEPTEMBER)\b/],
                ['10', /\b(OUT|OCT|OUTUBRO|OCTOBER)\b/], ['11', /\b(NOV|NOVEMBRO|NOVEMBER)\b/], ['12', /\b(DEZ|DEC|DEZEMBRO|DECEMBER)\b/]
            ];
            for (const [mm, rx] of map) {
                if (rx.test(s)) return `${yr}-${mm}`;
            }
            return null;
        }

        function parseDelimitedCsvText(text) {
            const clean = String(text || '').replace(/^\uFEFF/, '');
            const lines = clean.split(/\r?\n/).filter(l => l.trim().length > 0);
            if (!lines.length) return [];
            const first = lines[0];
            const sep = (first.split(';').length >= first.split(',').length) ? ';' : ',';
            const parseLine = (line) => {
                const out = [];
                let cur = '', inQ = false;
                for (let i = 0; i < line.length; i++) {
                    const ch = line[i];
                    if (ch === '"') {
                        if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
                        else inQ = !inQ;
                    } else if (ch === sep && !inQ) {
                        out.push(cur.trim()); cur = '';
                    } else {
                        cur += ch;
                    }
                }
                out.push(cur.trim());
                return out;
            };
            return lines.map(parseLine);
        }

        function tryParseDatedFlatRows(rows, fileName) {
            if (!rows || rows.length < 2) return null;
            const norm = s => String(s || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
            let hdrIdx = -1, hdr = [], iEmp = -1, iMesMov = -1, iDate = -1;
            for (let r = 0; r < Math.min(rows.length, 15); r++) {
                const cand = (rows[r] || []).map(norm);
                const eIdx = cand.findIndex(h => h === 'EMPRESA' || h.includes('FILIAL') || h === 'PAV' || h === 'LOJA');
                const mIdx = cand.findIndex(h => h.includes('MES MOVIMENTA') || h === 'MES' || h === 'COMPETENCIA');
                const dIdx = (() => {
                    const iC = cand.findIndex(h => h.includes('DATA CONCLU') || h === 'CONCLUSAO' || h.includes('CONCLU'));
                    if (iC !== -1) return iC;
                    const iO = cand.findIndex(h => h.includes('DATA OFICINA'));
                    if (iO !== -1) return iO;
                    return cand.findIndex(h => h.includes('EMISSAO') || h.includes('DATA RECEP') || h.includes('DATA MOV') || h === 'DATA');
                })();
                if (eIdx !== -1 && (mIdx !== -1 || dIdx !== -1)) {
                    hdrIdx = r; hdr = cand; iEmp = eIdx; iMesMov = mIdx; iDate = dIdx;
                    break;
                }
            }
            if (hdrIdx === -1) return null;

            const iValServ = hdr.findIndex(h => h.includes('TOTAL SERVIC') || h.includes('VALOR SERVIC') || h.includes('MAO DE OBRA'));
            const iValPec  = hdr.findIndex(h => h.includes('VALOR MERC') || h.includes('TOTAL MERC') || h.includes('TOTAL PECA') || h.includes('VALOR PECA'));
            const iValTot  = hdr.findIndex(h => h === 'VALOR TOTAL' || h === 'VALOR' || h.includes('VALOR LIQUIDO'));
            const hasMercCol = hdr.some(h => h.includes('MERCADORIA') || h.includes('CODIGO MERCADORIA') || h.includes('PECA'));
            const hasAgCol   = hdr.some(h => h.includes('DATA OFICINA') || h.includes('AGENDAMENTO'));

            const mode = hasAgCol ? 'AG' : (iValServ !== -1 && iValPec !== -1 ? 'BOTH' : (iValServ !== -1 && !hasMercCol ? 'SERV' : (iValTot !== -1 || iValPec !== -1 ? 'PECAS' : null)));
            if (!mode) return null;

            const iEst  = hdr.findIndex(h => h === 'ESTADO');
            const iSit  = hdr.findIndex(h => h.includes('SITUACAO'));
            const iTipo = hdr.findIndex(h => h.includes('TIPO O.S') || h.includes('TIPO OS'));
            const iQtd  = hdr.findIndex(h => h.includes('QUANTIDADE') || h === 'QTD');
            const iQtdOs = hdr.findIndex(h => h.includes('QTDE O.S') || h.includes('QTD O.S') || h.includes('QTDE OS') || h.includes('QTD OS'));
            const iVend  = hdr.findIndex(h => h === 'VENDEDOR' || h.includes('VENDEDOR'));
            const iCons  = hdr.findIndex(h => h === 'CONSULTOR' || h.includes('CONSULTOR'));
            const iTec   = hdr.findIndex(h => h === 'TECNICO' || h.includes('TECNICO NOME') || h.includes('TECNICO'));
            const empAcc = {};
            const cleanEmpName = s => String(s || '').trim().toUpperCase().replace(/^\[+|\]+$/g, '').replace(/\s+/g, ' ').trim();
            const accEmpRow = (role, rawName, pavName, mKey, pv, mv, ov) => {
                const nm = cleanEmpName(rawName);
                if (!nm || nm === 'NAN' || nm === '-' || nm === '0') return;
                const k = `${role}||${nm}`;
                if (!empAcc[k]) empAcc[k] = { n: nm, r: role, p: pavName, m: {} };
                if (!empAcc[k].m[mKey]) empAcc[k].m[mKey] = [0, 0, 0];
                empAcc[k].m[mKey][0] = cRound(empAcc[k].m[mKey][0] + pv);
                empAcc[k].m[mKey][1] = cRound(empAcc[k].m[mKey][1] + mv);
                empAcc[k].m[mKey][2] += ov;
            };

            const pecByM = {};
            const moByM  = {};
            const osByM  = {};
            const agByM  = {};
            const touchedMonths = new Set();

            for (let r = hdrIdx + 1; r < rows.length; r++) {
                const row = rows[r] || [];
                const rawEmp = String(row[iEmp] || '').trim().toUpperCase();
                if (!rawEmp || rawEmp.includes('TOTAL') || rawEmp.includes('SUBTOTAL') || rawEmp.includes('GERAL')) continue;
                if (isSummaryRow(row)) continue;
                const empKey = rawEmp.replace(/^EMPRESA:\s*/i, '').trim();
                        function normPavName(raw) {
            if (typeof resolveStore === 'function') {
                const r = resolveStore(raw);
                if (r) return r;
            }
            const s = String(raw || '').trim().toUpperCase();
            if (!s) return null;
            const noA = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
            if (typeof MW_CODE_TO_PAV !== 'undefined') {
                if (MW_CODE_TO_PAV[s]) return MW_CODE_TO_PAV[s];
                if (MW_CODE_TO_PAV[noA]) return MW_CODE_TO_PAV[noA];
                const prefix3 = noA.slice(0, 3);
                if (MW_CODE_TO_PAV[prefix3]) return MW_CODE_TO_PAV[prefix3];
            }
            return noA;
        }
                const pav = MW_CODE_TO_PAV[empKey] || MW_CODE_TO_PAV[empKey.slice(0, 3)] || normPavName(empKey);
                if (!pav) continue;

                // Ignorar linhas de subtotal do ERP formatadas em texto "R$ ..."
                const rawPCheck = iValPec !== -1 ? row[iValPec] : (iValTot !== -1 ? row[iValTot] : null);
                const rawSCheck = iValServ !== -1 ? row[iValServ] : null;
                if ((typeof rawPCheck === 'string' && rawPCheck.includes('R$')) || (typeof rawSCheck === 'string' && rawSCheck.includes('R$'))) continue;

                // Determinar ano e mês (prioridade: Mês Movimentação numérico/texto + Ano da Data)
                let yr = '2026';
                let mkFromDate = (iDate !== -1) ? detectMonthKeyFromText(row[iDate], '2026') : null;
                if (mkFromDate) yr = mkFromDate.slice(0, 4);
                let mk = null;
                if (iMesMov !== -1 && row[iMesMov] !== '' && row[iMesMov] !== null && row[iMesMov] !== undefined) {
                    const rawM = String(row[iMesMov]).trim();
                    if (/^\d{1,2}$/.test(rawM)) {
                        const mNum = parseInt(rawM, 10);
                        if (mNum >= 1 && mNum <= 12) mk = `${yr}-${String(mNum).padStart(2, '0')}`;
                    } else {
                        mk = detectMonthKeyFromText(rawM, yr);
                    }
                }
                if (!mk) mk = mkFromDate;
                if (!mk || !DB.monthsDB[mk]) continue;

                touchedMonths.add(mk);
                if (mode === 'AG') {
                    const q = (iQtd !== -1 ? parseInt(row[iQtd], 10) : 1) || 1;
                    const v = iValTot !== -1 ? parseBrNumSafe(row[iValTot]) : 0;
                    const est = iEst !== -1 ? String(row[iEst] || '').toUpperCase() : '';
                    const sit = iSit !== -1 ? String(row[iSit] || '').toUpperCase() : '';
                    const tipo = (iTipo !== -1 ? String(row[iTipo] || 'OUTROS').trim().toUpperCase() : 'OUTROS') || 'OUTROS';
                    const noShow = est.includes('NÃO COMPARECEU') || est.includes('NAO COMPARECEU') || sit.includes('NÃO COMPARECEU') || sit.includes('NAO COMPARECEU') || sit.includes('CANCELADO');
                    const comp = noShow ? 0 : q;
                    if (!agByM[mk]) agByM[mk] = {};
                    if (!agByM[mk][pav]) agByM[mk][pav] = { ag: 0, comp: 0, valor: 0, tipos: {} };
                    agByM[mk][pav].ag += q;
                    agByM[mk][pav].comp += comp;
                    agByM[mk][pav].valor = cRound(agByM[mk][pav].valor + v);
                    agByM[mk][pav].tipos[tipo] = (agByM[mk][pav].tipos[tipo] || 0) + q;
                }
                if (mode === 'PECAS' || mode === 'BOTH') {
                    const v = parseBrNumSafe(row[iValPec !== -1 ? iValPec : iValTot]);
                    if (!pecByM[mk]) pecByM[mk] = {};
                    pecByM[mk][pav] = cRound((pecByM[mk][pav] || 0) + v);
                    if (iVend !== -1) accEmpRow('vendedor', row[iVend], pav, mk, v, 0, 0);
                    if (iTec  !== -1) accEmpRow('tecnico',  row[iTec],  pav, mk, v, 0, 0);
                }
                if (mode === 'SERV' || mode === 'BOTH') {
                    const v = parseBrNumSafe(row[iValServ !== -1 ? iValServ : iValTot]);
                    if (!moByM[mk]) moByM[mk] = {};
                    moByM[mk][pav] = cRound((moByM[mk][pav] || 0) + v);
                    const qOs = iQtdOs !== -1 ? Math.max(0, Math.round(parseBrNumSafe(row[iQtdOs]))) : 0;
                    if (iQtdOs !== -1) {
                        if (!osByM[mk]) osByM[mk] = {};
                        osByM[mk][pav] = (osByM[mk][pav] || 0) + qOs;
                    }
                    if (iCons !== -1) accEmpRow('consultor', row[iCons], pav, mk, 0, v, qOs);
                    if (iTec  !== -1) accEmpRow('tecnico',   row[iTec],  pav, mk, 0, v, qOs);
                }
            }

            const mList = Array.from(touchedMonths).sort();
            if (!mList.length) return null;

            // Recálculo estritamente com base no documento (substitui integralmente os meses presentes, zerando PAVs sem movimento no arquivo)
            if (mode === 'AG') {
                if (!DB.agByMonth) DB.agByMonth = {};
                if (!DB.trimestreReal) DB.trimestreReal = { periodLabel: '', months: ['2026-09', '2026-10', '2026-11'], pavs: {}, totals: { pecas: 0, mo: 0, total: 0 }, agByMonth: {} };
                if (!DB.trimestreReal.agByMonth) DB.trimestreReal.agByMonth = {};
                const allPavNames = ((DB.monthsDB && DB.monthsDB['2026-11'] && DB.monthsDB['2026-11'].stores) || []).map(s => s.loja);
                mList.forEach(mk => {
                    const cleanTri = {};
                    const cleanAg = {};
                    allPavNames.forEach(pNm => {
                        const d = (agByM[mk] && agByM[mk][pNm]) || { ag: 0, comp: 0, valor: 0, tipos: {} };
                        const base = (DB.agByMonth[mk] && DB.agByMonth[mk][pNm]) || (DB.ag && DB.ag[pNm]) || { metaAg: 15, tsi: 90 };
                        cleanTri[pNm] = { ag: d.ag, comp: d.comp, valor: cRound(d.valor) };
                        cleanAg[pNm] = {
                            metaAg: base.metaAg || 15, agend: d.ag, compar: d.comp, ativos: d.ag,
                            os: d.comp, retornos: 0, tsi: base.tsi || 90, valorAg: cRound(d.valor), tipos: d.tipos || {}
                        };
                    });
                    DB.trimestreReal.agByMonth[mk] = cleanTri;
                    DB.agByMonth[mk] = cleanAg;
                });
                syncActiveAgForMonth(activeMonth);
            } else {
                mList.forEach(mk => {
                    const stores = DB.monthsDB[mk].stores || [];
                    stores.forEach(st => {
                        if (mode === 'PECAS' || mode === 'BOTH') {
                            st.realPecas = cRound((pecByM[mk] && pecByM[mk][st.loja]) || 0);
                        }
                        if (mode === 'SERV' || mode === 'BOTH') {
                            st.realMo = cRound((moByM[mk] && moByM[mk][st.loja]) || 0);
                            if (iQtdOs !== -1 && osByM[mk]) {
                                const qOsVal = osByM[mk][st.loja] || 0;
                                if (DB.agByMonth && DB.agByMonth[mk] && DB.agByMonth[mk][st.loja]) {
                                    DB.agByMonth[mk][st.loja].os = qOsVal;
                                }
                                if (mk === activeMonth && DB.ag && DB.ag[st.loja]) {
                                    DB.ag[st.loja].os = qOsVal;
                                }
                            }
                        }
                    });
                    clearMonthStageOverrides(mk);
                });
                syncTrimestreRealFromMonthsDB();
            }

            // Split automático de quinzenas (01-15 / 16-último dia / Mês Completo) quando o arquivo tiver data e técnico
            const iTecQ = hdr.findIndex(h => h === 'TECNICO' || h.includes('TECNICO') || h.includes('MECANICO'));
            if (iTecQ !== -1 && iDate !== -1 && (mode === 'BOTH' || mode === 'SERV')) {
                const qMap = {};
                const addQ = (mk, pk, pav, tec, osQ, mV, sV, tV) => {
                    if (!qMap[mk]) qMap[mk] = {};
                    if (!qMap[mk][pk]) qMap[mk][pk] = { os: 0, merc: 0, serv: 0, total: 0, pavs: {} };
                    const b = qMap[mk][pk];
                    b.os += osQ; b.merc = cRound(b.merc + mV); b.serv = cRound(b.serv + sV); b.total = cRound(b.total + tV);
                    if (!b.pavs[pav]) b.pavs[pav] = { os: 0, merc: 0, serv: 0, total: 0, techs: {} };
                    const pb = b.pavs[pav];
                    pb.os += osQ; pb.merc = cRound(pb.merc + mV); pb.serv = cRound(pb.serv + sV); pb.total = cRound(pb.total + tV);
                    if (!pb.techs[tec]) pb.techs[tec] = { os: 0, merc: 0, serv: 0, total: 0 };
                    const tb = pb.techs[tec];
                    tb.os += osQ; tb.merc = cRound(tb.merc + mV); tb.serv = cRound(tb.serv + sV); tb.total = cRound(tb.total + tV);
                };
                for (let r = hdrIdx + 1; r < rows.length; r++) {
                    const row = rows[r];
                    if (!Array.isArray(row)) continue;
                    const pav = resolveStore(row[iEmp]);
                    if (!pav) continue;
                    const rawDt = row[iDate];
                    let day = 0, mk = null;
                    if (rawDt instanceof Date && !isNaN(rawDt.getTime())) {
                        day = rawDt.getDate();
                        mk = `${rawDt.getFullYear()}-${String(rawDt.getMonth() + 1).padStart(2, '0')}`;
                    } else {
                        const dm = String(rawDt || '').trim().match(/(\d{2})\/(\d{2})\/(\d{4})/);
                        if (dm) { day = parseInt(dm[1], 10); mk = `${dm[3]}-${dm[2]}`; }
                    }
                    if (!mk || !day) continue;
                    const tec = String(row[iTecQ] || 'SEM TÉCNICO').trim().toUpperCase();
                    const osQ = iQtdOs !== -1 ? Math.max(0, Math.round(parseBrNumSafe(row[iQtdOs]))) : 1;
                    const mV = iValPec !== -1 ? parseBrNumSafe(row[iValPec]) : 0;
                    const sV = iValServ !== -1 ? parseBrNumSafe(row[iValServ]) : 0;
                    const tV = iValTot !== -1 ? parseBrNumSafe(row[iValTot]) : cRound(mV + sV);
                    const qk = day <= 15 ? 'q1' : 'q2';
                    addQ(mk, qk, pav, tec, osQ, mV, sV, tV);
                    addQ(mk, 'full', pav, tec, osQ, mV, sV, tV);
                }
                if (!DB.osQuinzena) DB.osQuinzena = {};
                Object.keys(qMap).forEach(mk => {
                    const y = parseInt(mk.slice(0, 4), 10), m = parseInt(mk.slice(5, 7), 10);
                    const lastD = new Date(y, m, 0).getDate();
                    const mmS = String(m).padStart(2, '0');
                    const emptyB = (d1, d2) => ({ dtIni: `${String(d1).padStart(2,'0')}/${mmS}/${y}`, dtFim: `${String(d2).padStart(2,'0')}/${mmS}/${y}`, os: 0, merc: 0, serv: 0, total: 0, pavs: {} });
                    DB.osQuinzena[mk] = {
                        q1: Object.assign(emptyB(1, 15), qMap[mk].q1 || {}),
                        q2: Object.assign(emptyB(16, lastD), qMap[mk].q2 || {}),
                        full: Object.assign(emptyB(1, lastD), qMap[mk].full || {})
                    };
                });
            }

            const lbl = mode === 'AG' ? 'Agendamentos' : (mode === 'SERV' ? 'Serviços (MO)' : (mode === 'BOTH' ? 'Peças + Serviços (c/ Quinzenas)' : 'Peças (Mercadoria)'));
            return { months: mList, label: lbl, mode };
        }

        function parseBrNumSafe(v) {
            if (typeof v === 'number' && !isNaN(v)) return Math.round(v * 100) / 100;
            if (v === null || v === undefined) return 0;
            let s = String(v).replace(/R\$/gi, '').replace(/\s+/g, '').trim();
            if (!s) return 0;
            if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
            else if (s.includes(',')) s = s.replace(',', '.');
            const n = parseFloat(s);
            return isNaN(n) ? 0 : Math.round(n * 100) / 100;
        }

        function tryParseThreeMonthsWorkbook(wb, fileName) {
            const firstSheet = wb.Sheets[wb.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: '' });
            if (!rows || rows.length < 3) return [];
            let agHdrIdx = -1, hdr = [];
            for (let r = 0; r < Math.min(rows.length, 15); r++) {
                const cand = (rows[r] || []).map(x => String(x || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase());
                if (cand.some(h => h.includes('DATA OFICINA')) && cand.some(h => h.includes('TIPO O.S') || h.includes('TIPO OS'))) {
                    agHdrIdx = r; hdr = cand; break;
                }
            }

            // 1) MicroWork AGENDAMENTOS POR PAVS com 1 ou múltiplos meses (Jan até data atual)
            if (agHdrIdx !== -1) {
                const iDt  = hdr.findIndex(h => h.includes('DATA OFICINA'));
                const iEst = hdr.findIndex(h => h === 'ESTADO');
                const iSit = hdr.findIndex(h => h.includes('SITUACAO'));
                const iVal = hdr.findIndex(h => h.includes('VALOR'));
                const iTip = hdr.findIndex(h => h.includes('TIPO O.S') || h.includes('TIPO OS'));
                const iQtd = hdr.findIndex(h => h.includes('QUANTIDADE') || h === 'QTD');
                let curPav = null;
                const byM = {};
                for (let r = agHdrIdx + 1; r < rows.length; r++) {
                    const row = rows[r] || [];
                    const c0 = String(row[0] || '').trim();
                    if (c0.startsWith('Empresa:')) {
                        const code = c0.replace('Empresa:', '').trim().toUpperCase().slice(0, 3);
                        curPav = MW_CODE_TO_PAV[code] || (typeof resolveStore === 'function' ? resolveStore(code) : code);
                        continue;
                    }
                    const dtCell = row[iDt !== -1 ? iDt : 2];
                    if (!curPav || dtCell === '' || dtCell === null || dtCell === undefined) continue;
                    const rawValCell = String(row[iVal !== -1 ? iVal : 9] || '');
                    if (/R\$/i.test(rawValCell)) continue;
                    const mk = detectMonthKeyFromText(dtCell);
                    if (!mk || !DB.monthsDB[mk]) continue;
                    const q = parseInt(String(row[iQtd !== -1 ? iQtd : 11] || '1').replace(/\./g, ''), 10) || 1;
                    const v = parseBrNumSafe(row[iVal !== -1 ? iVal : 9]);
                    const est = String(row[iEst !== -1 ? iEst : 4] || '').toUpperCase();
                    const sit = String(row[iSit !== -1 ? iSit : 7] || '').toUpperCase();
                    const tipo = String(row[iTip !== -1 ? iTip : 10] || 'OUTROS').trim().toUpperCase() || 'OUTROS';
                    const noShow = est.includes('NÃO COMPARECEU') || est.includes('NAO COMPARECEU') || sit.includes('NÃO COMPARECEU') || sit.includes('NAO COMPARECEU') || sit.includes('CANCELADO');
                    const comp = noShow ? 0 : q;
                    if (!byM[mk]) byM[mk] = {};
                    if (!byM[mk][curPav]) byM[mk][curPav] = { ag: 0, comp: 0, valor: 0, tipos: {} };
                    byM[mk][curPav].ag += q;
                    byM[mk][curPav].comp += comp;
                    byM[mk][curPav].valor = cRound(byM[mk][curPav].valor + v);
                    byM[mk][curPav].tipos[tipo] = (byM[mk][curPav].tipos[tipo] || 0) + q;
                }
                const allMKeys = Object.keys(byM).sort();
                if (allMKeys.length >= 1) {
                    if (!DB.agByMonth) DB.agByMonth = {};
                    if (!DB.trimestreReal) DB.trimestreReal = { periodLabel: '', months: ['2026-09', '2026-10', '2026-11'], pavs: {}, totals: { pecas: 0, mo: 0, total: 0 }, agByMonth: {} };
                    if (!DB.trimestreReal.agByMonth) DB.trimestreReal.agByMonth = {};
                    const allPavNames = ((DB.monthsDB && DB.monthsDB['2026-11'] && DB.monthsDB['2026-11'].stores) || []).map(s => s.loja);
                    allMKeys.forEach(mk => {
                        const cleanTri = {};
                        const cleanAg = {};
                        allPavNames.forEach(pNm => {
                            const d = (byM[mk] && byM[mk][pNm]) || { ag: 0, comp: 0, valor: 0, tipos: {} };
                            const base = (DB.agByMonth[mk] && DB.agByMonth[mk][pNm]) || (DB.ag && DB.ag[pNm]) || { metaAg: 15, tsi: 90 };
                            cleanTri[pNm] = { ag: d.ag, comp: d.comp, valor: cRound(d.valor) };
                            cleanAg[pNm] = {
                                metaAg: base.metaAg || 15, agend: d.ag, compar: d.comp, ativos: d.ag,
                                os: d.comp, retornos: 0, tsi: base.tsi || 90, valorAg: cRound(d.valor), tipos: d.tipos || {}
                            };
                        });
                        DB.trimestreReal.agByMonth[mk] = cleanTri;
                        DB.agByMonth[mk] = cleanAg;
                    });
                    if (DB.agByMonth[activeMonth]) DB.ag = JSON.parse(JSON.stringify(DB.agByMonth[activeMonth]));
                    return allMKeys;
                }
            }

            // 2) MicroWork FATURAMENTO PEÇAS POR VENDEDOR consolidado / multi-mês
            if (hdr.some(h => h.includes('CÓDIGO MERCADORIA') || h.includes('CODIGO MERCADORIA')) && hdr.some(h => h.includes('VALOR TOTAL'))) {
                const iDtP = hdr.findIndex(h => h.includes('EMISSAO') || h.includes('DATA MOV') || h.includes('DATA') || h.includes('COMPETENCIA'));
                const iValP = hdr.findIndex(h => h.includes('VALOR TOTAL')) !== -1 ? hdr.findIndex(h => h.includes('VALOR TOTAL')) : 6;
                let curPav = null;
                const byPav = {};
                const byMonthPav = {};
                const touchedPecMonths = new Set();
                let sumAll = 0;
                for (let r = 1; r < rows.length; r++) {
                    const row = rows[r] || [];
                    const c0 = String(row[0] || '').trim();
                    const c2 = String(row[2] || '').trim();
                    if (c0.startsWith('Empresa:')) {
                        const code = c0.replace('Empresa:', '').trim().toUpperCase().slice(0, 3);
                        curPav = MW_CODE_TO_PAV[code] || (typeof resolveStore === 'function' ? resolveStore(code) : code);
                        if (!byPav[curPav]) byPav[curPav] = 0;
                        continue;
                    }
                    const rawValP = row[iValP];
                    if (typeof rawValP === 'string' && rawValP.includes('R$')) continue;
                    if (curPav && c2) {
                        const v = parseBrNumSafe(rawValP);
                        byPav[curPav] = cRound((byPav[curPav] || 0) + v);
                        sumAll = cRound(sumAll + v);
                        if (iDtP !== -1 && row[iDtP]) {
                            const mkP = detectMonthKeyFromText(row[iDtP]);
                            if (mkP && DB.monthsDB && DB.monthsDB[mkP]) {
                                touchedPecMonths.add(mkP);
                                if (!byMonthPav[mkP]) byMonthPav[mkP] = {};
                                byMonthPav[mkP][curPav] = cRound((byMonthPav[mkP][curPav] || 0) + v);
                            }
                        }
                    }
                }
                const pMonthsSorted = Array.from(touchedPecMonths).sort();
                if (pMonthsSorted.length > 0) {
                    pMonthsSorted.forEach(mkP => {
                        (DB.monthsDB[mkP].stores || []).forEach(st => {
                            st.realPecas = cRound((byMonthPav[mkP] && byMonthPav[mkP][st.loja]) || 0);
                        });
                        if (typeof clearMonthStageOverrides === 'function') clearMonthStageOverrides(mkP);
                    });
                    if (typeof syncTrimestreRealFromMonthsDB === 'function') syncTrimestreRealFromMonthsDB();
                }
                if (sumAll > 1600000) {
                    if (!DB.trimestreReal) DB.trimestreReal = { periodLabel: '3 ÚLTIMOS MESES', months: ['2026-09','2026-10','2026-11'], pavs: {}, totals: { pecas: 0, mo: 0, total: 0 }, agByMonth: {} };
                    Object.entries(byPav).forEach(([p, v]) => {
                        if (!DB.trimestreReal.pavs[p]) DB.trimestreReal.pavs[p] = { pecas: 0, mo: 0, total: 0 };
                        DB.trimestreReal.pavs[p].pecas = v;
                        DB.trimestreReal.pavs[p].total = Math.round((v + (DB.trimestreReal.pavs[p].mo || 0)) * 100) / 100;
                    });
                    DB.trimestreReal.totals.pecas = sumAll;
                    DB.trimestreReal.totals.total = Math.round((sumAll + (DB.trimestreReal.totals.mo || 0)) * 100) / 100;
                    return DB.trimestreReal.months;
                }
                if (pMonthsSorted.length > 0) return pMonthsSorted;
            }

            // 3) MicroWork SERVIÇOS CONSULTORES consolidado 3 meses (> 1,8x meta mensal de MO)
            if (hdr.some(h => h.includes('TIPO O.S')) && hdr.some(h => h.includes('TOTAL SERVIÇO') || h.includes('TOTAL SERVICO'))) {
                let curPav = null;
                const byPav = {};
                let sumAll = 0;
                for (let r = 1; r < rows.length; r++) {
                    const row = rows[r] || [];
                    const c0 = String(row[0] || '').trim();
                    const c2 = String(row[2] || '').trim();
                    if (c0.startsWith('Empresa:')) {
                        const code = c0.replace('Empresa:', '').trim().toUpperCase().slice(0, 3);
                        curPav = MW_CODE_TO_PAV[code] || code;
                        if (!byPav[curPav]) byPav[curPav] = 0;
                        continue;
                    }
                    if (curPav && c2) {
                        const v = parseBrNumSafe(row[3]);
                        byPav[curPav] = Math.round((byPav[curPav] + v) * 100) / 100;
                        sumAll = Math.round((sumAll + v) * 100) / 100;
                    }
                }
                if (sumAll > 220000) {
                    if (!DB.trimestreReal) DB.trimestreReal = { periodLabel: '3 ÚLTIMOS MESES', months: ['2026-09','2026-10','2026-11'], pavs: {}, totals: { pecas: 0, mo: 0, total: 0 }, agByMonth: {} };
                    Object.entries(byPav).forEach(([p, v]) => {
                        if (!DB.trimestreReal.pavs[p]) DB.trimestreReal.pavs[p] = { pecas: 0, mo: 0, total: 0 };
                        DB.trimestreReal.pavs[p].mo = v;
                        DB.trimestreReal.pavs[p].total = Math.round(((DB.trimestreReal.pavs[p].pecas || 0) + v) * 100) / 100;
                    });
                    DB.trimestreReal.totals.mo = sumAll;
                    DB.trimestreReal.totals.total = Math.round(((DB.trimestreReal.totals.pecas || 0) + sumAll) * 100) / 100;
                    return DB.trimestreReal.months;
                }
            }
            return [];
        }

        function formatMonthShort(mk) {
            const [y, m] = String(mk).split('-');
            return `${TRI_MONTH_NAMES[m] || m}/${String(y || '').slice(-2)}`;
        }

        window.setTriView = function (vm) {
            triViewMode = vm;
            document.querySelectorAll('#triViewPills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-tv') === vm));
            const sp = document.getElementById('triScopePills');
            if (sp) sp.style.display = vm === 'fat' ? 'inline-flex' : 'none';
            renderTrimestre();
        };

        window.setTriScope = function (sc) {
            triScope = sc;
            document.querySelectorAll('#triScopePills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-ts') === sc));
            renderTrimestre();
        };

        window.setTriPav = function (pv) {
            triPav = pv || 'ALL';
            renderTrimestre();
        };

        window.setTriPeriodMode = function (pm) {
            triPeriodMode = pm;
            document.querySelectorAll('#triPeriodModePills button').forEach(b => b.classList.toggle('on', b.dataset.tpm === pm));
            renderTrimestre();
        };

        const triBarLabelsPlugin = {
            id: 'triBarLabels',
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                ctx.save();
                ctx.font = '800 10.5px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                const ds0 = chart.data.datasets[0];
                if (!ds0) { ctx.restore(); return; }
                const meta0 = chart.getDatasetMeta(0);
                const isCount = Boolean(chart.options && chart.options._isCountChart);
                meta0.data.forEach((bar, idx) => {
                    const v = Number(ds0.data[idx]) || 0;
                    if (v <= 0) return;
                    const isLast = idx === ds0.data.length - 1;
                    ctx.fillStyle = isLast ? '#e2f54e' : '#f5f3ee';
                    const txt = isCount ? v.toLocaleString('pt-BR') : fmtCompactBRL(v);
                    ctx.fillText(txt, bar.x, bar.y - 5);
                });
                ctx.restore();
            }
        };

        function getTriMonthKeys() {
            if (triPeriodMode === 'trim3') {
                return (DB.trimestreReal && DB.trimestreReal.months && DB.trimestreReal.months.length === 3)
                    ? DB.trimestreReal.months
                    : ['2026-09', '2026-10', '2026-11'];
            }
            // Meses com dados reais lançados no monthsDB (pega os últimos 3 com dados)
            const withData = MONTHS.map(m => m.k).filter(k => {
                const st = (DB.monthsDB[k] && DB.monthsDB[k].stores) || [];
                return st.some(s => (Number(s.realPecas) || 0) > 0 || (Number(s.realMo) || 0) > 0);
            });
            if (withData.length >= 3) return withData.slice(-3);
            if (withData.length > 0) {
                const lastIdx = MONTHS.findIndex(m => m.k === withData[withData.length - 1]);
                const startIdx = Math.max(0, lastIdx - 2);
                return MONTHS.slice(startIdx, startIdx + 3).map(m => m.k);
            }
            return ['2026-10', '2026-11', '2026-12'];
        }

        function getPavMonthVals(mk, pavName) {
            const st = ((DB.monthsDB[mk] && DB.monthsDB[mk].stores) || []).find(x => x.loja === pavName);
            if (!st) return { pecas: 0, mo: 0, total: 0, metaPecas: 0, metaMo: 0, metaTotal: 0 };
            const pecas = cRound(st.realPecas);
            const mo = cRound(st.realMo);
            const metaPecas = cRound(st.metaPecas);
            const metaMo = cRound(st.metaMo);
            return {
                pecas, mo, total: cRound(pecas + mo),
                metaPecas, metaMo, metaTotal: cRound(metaPecas + metaMo)
            };
        }

                let triPavDisplay = 'bars';

        window.setTriPavDisplay = function (mode) {
            triPavDisplay = mode === 'table' ? 'table' : 'bars';
            document.querySelectorAll('#triPavDisplayPills button').forEach(b => b.classList.toggle('on', b.dataset.tpd === triPavDisplay));
            const barsEl = document.getElementById('triPavBarsWrap');
            const tblEl  = document.getElementById('triTableScrollWrap');
            if (barsEl) barsEl.style.display = triPavDisplay === 'bars' ? 'flex' : 'none';
            if (tblEl)  tblEl.style.display  = triPavDisplay === 'table' ? 'block' : 'none';
            if (triPavDisplay === 'bars') triggerFluidMotion(document.getElementById('triPavBarsWrap'));
        };

        window.toggleTriFullscreen = function (forceState) {
            const card = document.getElementById('triMainCard');
            const btn  = document.getElementById('triFsBtn');
            if (!card) return;
            const willOpen = typeof forceState === 'boolean' ? forceState : !card.classList.contains('tri-fullscreen');
            card.classList.toggle('tri-fullscreen', willOpen);
            document.body.style.overflow = willOpen ? 'hidden' : '';
            if (btn) {
                btn.innerHTML = willOpen
                    ? '<i class="fa-solid fa-compress" style="color:var(--coral);"></i><span>Sair Tela Cheia</span>'
                    : '<i class="fa-solid fa-expand" style="color:var(--lime);"></i><span>Tela Cheia</span>';
            }
            if (willOpen) {
                if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                }
                triggerFluidMotion(card);
            } else if (document.fullscreenElement && document.exitFullscreen && !document.body.classList.contains('meeting-mode')) {
                document.exitFullscreen().catch(() => {});
            }
        };

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
            const _vocM = document.getElementById('visualOrgChartModal');
            if (_vocM && _vocM.classList.contains('open') && !document.getElementById('orgEmpEditModal').classList.contains('open')) { closeVisualOrgChartModal(); return; }
                const card = document.getElementById('triMainCard');
                if (card && card.classList.contains('tri-fullscreen')) {
                    window.toggleTriFullscreen(false);
                }
            }
        });

        function renderTrimestre() {
            const tr = DB.trimestreReal || {
                periodLabel: 'SET / OUT / NOV 2026',
                months: ['2026-09', '2026-10', '2026-11'],
                pavs: {},
                totals: { pecas: 0, mo: 0, total: 0 },
                agByMonth: {}
            };
            const keys = getTriMonthKeys();
            const labels = keys.map(formatMonthShort);
            const refStores = (DB.monthsDB['2026-11'] || Object.values(DB.monthsDB)[0] || { stores: [] }).stores;
            const pavNames = refStores.map(s => s.loja);

            const sel = document.getElementById('triPavSelect');
            if (sel && sel.options.length <= 1) {
                pavNames.forEach(p => {
                    const opt = document.createElement('option');
                    opt.value = p;
                    opt.textContent = p;
                    sel.appendChild(opt);
                });
            }
            if (sel) sel.value = triPav;

            document.querySelectorAll('#triPeriodModePills button').forEach(b => b.classList.toggle('on', b.dataset.tpm === triPeriodMode));
            const scopeLbl = triScope === 'pecas' ? 'PEÇAS' : (triScope === 'mo' ? 'SERVIÇOS (MO)' : 'PEÇAS + SERVIÇOS');
            const tag = document.getElementById('triPeriodTag');
            if (tag) tag.textContent = `· ${labels.join(' / ').toUpperCase()} + TOTAL · ${triPav === 'ALL' ? 'REDE (9 PAVs)' : triPav}`;

            const targetPavs = triPav === 'ALL' ? pavNames : [triPav];
            const kpiGrid = document.getElementById('triKpisGrid');
            const noteStrip = document.getElementById('triNoteStrip');
            const chartSub = document.getElementById('triChartSubTag');
            const tableSub = document.getElementById('triTableSubTag');
            const monthsBarsWrap = document.getElementById('triMonthsBarsWrap');
            const pavBarsWrap = document.getElementById('triPavBarsWrap');
            const tblScrollWrap = document.getElementById('triTableScrollWrap');
            const theadTr = document.querySelector('#view-trimestre .rank-table thead tr');
            const tbody = document.getElementById('triPavBody');
            const tfoot = document.getElementById('triPavFoot');

            if (pavBarsWrap) pavBarsWrap.style.display = triPavDisplay === 'bars' ? 'flex' : 'none';
            if (tblScrollWrap) tblScrollWrap.style.display = triPavDisplay === 'table' ? 'block' : 'none';

            const pavIcons = {
                'MATRIZ': 'fa-building',
                'MAIOBÃO': 'fa-store',
                'COHAB': 'fa-motorcycle',
                'CIDADE OPERARIA': 'fa-wrench',
                'BOA SORTE': 'fa-bolt',
                'JARDIM AMÉRICA': 'fa-gears',
                'ANJO DA GUARDA': 'fa-shield-halved',
                'ARAÇAGY': 'fa-compass',
                'AFRICANOS': 'fa-gauge-high'
            };

            if (triViewMode === 'fat') {
                const monthly = keys.map(mk => {
                    let pecas = 0, mo = 0, metaP = 0, metaM = 0;
                    targetPavs.forEach(p => {
                        const v = getPavMonthVals(mk, p);
                        pecas = cRound(pecas + v.pecas);
                        mo    = cRound(mo + v.mo);
                        metaP = cRound(metaP + v.metaPecas);
                        metaM = cRound(metaM + v.metaMo);
                    });
                    const total = cRound(pecas + mo);
                    const metaTot = cRound(metaP + metaM);
                    const realAct = triScope === 'pecas' ? pecas : (triScope === 'mo' ? mo : total);
                    const metaAct = triScope === 'pecas' ? metaP : (triScope === 'mo' ? metaM : metaTot);
                    const mObj = DB.monthsDB[mk] || { dd: 0, dr: 0 };
                    return {
                        mk, label: formatMonthShort(mk),
                        pecas, mo, total, metaTot,
                        realAct, metaAct,
                        pct: pct(realAct, metaAct),
                        dd: Number(mObj.dd) || 0,
                        dr: Number(mObj.dr) || 0
                    };
                });

                const sumMonthsReal = cRound(monthly.reduce((a, m) => a + m.realAct, 0));
                const sumMonthsMeta = cRound(monthly.reduce((a, m) => a + m.metaAct, 0));
                const sumMonthsPec  = cRound(monthly.reduce((a, m) => a + m.pecas, 0));
                const sumMonthsMo   = cRound(monthly.reduce((a, m) => a + m.mo, 0));
                const sumMonthsPct  = pct(sumMonthsReal, sumMonthsMeta);

                let trConsReal = 0, trConsPec = 0, trConsMo = 0;
                if (triPeriodMode === 'trim3' && tr.pavs) {
                    targetPavs.forEach(p => {
                        const d = tr.pavs[p] || { pecas: 0, mo: 0, total: 0 };
                        trConsPec = cRound(trConsPec + (d.pecas || 0));
                        trConsMo  = cRound(trConsMo + (d.mo || 0));
                    });
                    trConsReal = triScope === 'pecas' ? trConsPec : (triScope === 'mo' ? trConsMo : cRound(trConsPec + trConsMo));
                }
                const finalTotalVal = sumMonthsReal;
                const finalTotalPec = sumMonthsPec;
                const finalTotalMo  = sumMonthsMo;
                const finalTotalPct = sumMonthsPct;
                const hasUnallocatedTrim = (triPeriodMode === 'trim3' && trConsReal > sumMonthsReal + 1);

                if (noteStrip) {
                    if (hasUnallocatedTrim) {
                        noteStrip.style.display = 'flex';
                        noteStrip.innerHTML = `
                            <span><i class="fa-solid fa-circle-info" style="color:var(--lime);margin-right:6px;"></i>Soma exata dos meses lançados acima: <strong>${fmtBRL(sumMonthsReal)}</strong>. (Referência do arquivo consolidado Set–Nov: <strong>${fmtBRL(trConsReal)}</strong>)</span>
                            <span style="color:var(--text-3);">Suba os Excel mensais de Set/26 e Out/26 para abrir todos os meses</span>
                        `;
                    } else {
                        noteStrip.style.display = 'none';
                    }
                }

                if (kpiGrid) {
                    const monthCardsHtml = monthly.map(m => {
                        const subTxt = m.realAct > 0
                            ? `Peças ${fmtCompactBRL(m.pecas)} · MO ${fmtCompactBRL(m.mo)}`
                            : `Sem arquivo mensal · Meta ${fmtCompactBRL(m.metaAct)}`;
                        return `
                            <div class="tri-kpi-card">
                                <div class="tri-kpi-head">
                                    <span class="tri-kpi-lbl" title="Resultado de ${m.label}">${m.label} (${m.dr === 0 && m.realAct > 0 ? 'Fechado' : (m.realAct > 0 ? m.dd + 'd' : 'Aguard.')})</span>
                                    <span class="ik-badge ${m.pct >= 50 ? 'up' : 'warn'}">${m.pct.toFixed(1)}%</span>
                                </div>
                                <div class="tri-kpi-val">${fmtBRL(m.realAct)}</div>
                                <div class="tri-kpi-sub">${subTxt}</div>
                            </div>
                        `;
                    }).join('');

                    const totalCardHtml = `
                        <div class="tri-kpi-card tri-total-card">
                            <div class="tri-kpi-head">
                                <span class="tri-kpi-lbl" style="color:var(--kpi-accent);" title="Valor Total Consolidado dos 3 Meses">VALOR TOTAL (3M)</span>
                                <span class="ik-badge up">${finalTotalPct.toFixed(1)}%</span>
                            </div>
                            <div class="tri-kpi-val">${fmtBRL(finalTotalVal)}</div>
                            <div class="tri-kpi-sub">Peças ${fmtCompactBRL(finalTotalPec)} · MO ${fmtCompactBRL(finalTotalMo)}</div>
                        </div>
                    `;
                    kpiGrid.innerHTML = monthCardsHtml + totalCardHtml;
                }

                if (chartSub) chartSub.textContent = `· ${scopeLbl} · MÊS A MÊS + VALOR TOTAL`;
                if (tableSub) tableSub.textContent = `· ${labels.join(' · ')} · CONSOLIDADO 3M`;

                // 1. Barras Horizontais (Modelo Receita · PAVs): Mês 1 | Mês 2 | Mês 3 | VALOR TOTAL (3M)
                if (monthsBarsWrap) {
                    const mBars = monthly.map((m, idx) => {
                        const gap = cRound(m.metaAct - m.realAct);
                        const tone = m.realAct <= 0 ? 'steel' : (m.pct >= 50 ? 'good' : (m.pct >= 30 ? 'steel' : 'low'));
                        const stLbl = m.realAct <= 0 ? 'Sem dados' : (m.pct >= 100 ? 'Meta batida' : (m.pct >= 50 ? 'Acima de 50%' : (m.pct >= 30 ? '30% até 49%' : 'Abaixo de 30%')));
                        const dtM = Math.max(1, (m.dd || 0) + (m.dr || 0));
                        const paceTick = m.realAct > 0 ? Math.min(98, Math.max(4, ((m.dd || dtM) * 100) / dtM)) : 98;
                        const footL = m.realAct <= 0
                            ? `Meta prevista: ${fmtBRL(m.metaAct)} · Aguardando lançamentos`
                            : (gap <= 0
                                ? `Superou +${fmtBRL(Math.abs(gap))} · ${fmtPct(m.pct)} atingido · Peças ${fmtCompactBRL(m.pecas)} · MO ${fmtCompactBRL(m.mo)}`
                                : `Falta ${fmtBRL(gap)} · ${fmtPct(m.pct)} atingido · Peças ${fmtCompactBRL(m.pecas)} · MO ${fmtCompactBRL(m.mo)}`);
                        return renderPillBarItem({
                            icon: 'fa-calendar-days',
                            title: getMonthLabel(m.mk).toUpperCase(),
                            statusText: stLbl,
                            tone,
                            valMain: fmtBRL(m.realAct),
                            valRef: `de ${fmtBRL(m.metaAct)}`,
                            pctWidth: m.pct,
                            tickPct: paceTick,
                            footLeft: footL,
                            footRight: '<i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;margin-right:4px;"></i>Abrir mês',
                            onclick: `document.getElementById('monthSelect').value='${m.mk}'; changeMonth('${m.mk}'); if(document.getElementById('triMainCard').classList.contains('tri-fullscreen')) toggleTriFullscreen(false); switchView('overview');`,
                            fullSize: true,
                            delayIdx: idx
                        });
                    }).join('');

                    const totGap = cRound(sumMonthsMeta - finalTotalVal);
                    const totTone = finalTotalPct >= 50 ? 'good' : (finalTotalPct >= 30 ? 'steel' : 'low');
                    const totSt = finalTotalPct >= 100 ? 'Meta batida' : (finalTotalPct >= 50 ? 'Acima de 50%' : (finalTotalPct >= 30 ? '30% até 49%' : 'Abaixo de 30%'));
                    const totFoot = totGap <= 0
                        ? `Superou +${fmtBRL(Math.abs(totGap))} · ${fmtPct(finalTotalPct)} atingido · Peças ${fmtCompactBRL(finalTotalPec)} · MO ${fmtCompactBRL(finalTotalMo)}`
                        : `Falta ${fmtBRL(totGap)} · ${fmtPct(finalTotalPct)} atingido · Peças ${fmtCompactBRL(finalTotalPec)} · MO ${fmtCompactBRL(finalTotalMo)}`;

                    const totalBarHtml = renderPillBarItem({
                        icon: 'fa-trophy',
                        title: `VALOR TOTAL (3M · ${labels.join(' + ')})`,
                        statusText: totSt,
                        tone: totTone,
                        valMain: fmtBRL(finalTotalVal),
                        valRef: `de ${fmtBRL(sumMonthsMeta)}`,
                        pctWidth: finalTotalPct,
                        tickPct: 98,
                        footLeft: totFoot,
                        footRight: triPav === 'ALL' ? 'Consolidado 9 PAVs' : `Filtro: ${esc(triPav)}`,
                        fullSize: true,
                        delayIdx: 3
                    });
                    monthsBarsWrap.innerHTML = mBars + totalBarHtml;
                }

                // 2. Comparativo por PAV (Barras no mesmo modelo + Tabela)
                if (theadTr) {
                    theadTr.innerHTML = `
                        <th>PAV</th>
                        <th style="text-align:right;">${labels[0]}</th>
                        <th style="text-align:right;">${labels[1]}</th>
                        <th style="text-align:right;">${labels[2]}</th>
                        <th style="text-align:right;color:var(--kpi-accent);">Valor Total</th>
                        <th style="text-align:center;">% Meta</th>
                    `;
                }

                const pavRows = pavNames.map(p => {
                    const ms = keys.map(mk => {
                        const v = getPavMonthVals(mk, p);
                        return {
                            val: triScope === 'pecas' ? v.pecas : (triScope === 'mo' ? v.mo : v.total),
                            meta: triScope === 'pecas' ? v.metaPecas : (triScope === 'mo' ? v.metaMo : v.metaTotal)
                        };
                    });
                    const sumM = cRound(ms[0].val + ms[1].val + ms[2].val);
                    const sumMeta = cRound(ms[0].meta + ms[1].meta + ms[2].meta);
                    const rowTotal = sumM;
                    const pPct = pct(rowTotal, sumMeta);
                    return { p, m1: ms[0].val, m2: ms[1].val, m3: ms[2].val, total: rowTotal, meta: sumMeta, pct: pPct };
                }).sort((a, b) => b.pct - a.pct);

                if (pavBarsWrap) {
                    pavBarsWrap.innerHTML = pavRows.map((r, idx) => {
                        const gap = cRound(r.meta - r.total);
                        const tone = r.pct >= 50 ? 'good' : (r.pct >= 30 ? 'steel' : 'low');
                        const stLbl = r.pct >= 100 ? 'Meta batida' : (r.pct >= 50 ? 'Acima de 50%' : (r.pct >= 30 ? '30% até 49%' : 'Abaixo de 30%'));
                        const footL = gap <= 0
                            ? `Superou +${fmtBRL(Math.abs(gap))} · ${fmtPct(r.pct)} atingido · ${labels[0]} ${fmtCompactBRL(r.m1)} | ${labels[1]} ${fmtCompactBRL(r.m2)} | ${labels[2]} ${fmtCompactBRL(r.m3)}`
                            : `Falta ${fmtBRL(gap)} · ${fmtPct(r.pct)} atingido · ${labels[0]} ${fmtCompactBRL(r.m1)} | ${labels[1]} ${fmtCompactBRL(r.m2)} | ${labels[2]} ${fmtCompactBRL(r.m3)}`;
                        const isSel = triPav === r.p;
                        return renderPillBarItem({
                            icon: pavIcons[r.p] || 'fa-store',
                            title: r.p,
                            statusText: isSel ? 'Filtrado · ' + stLbl : stLbl,
                            tone,
                            valMain: fmtBRL(r.total),
                            valRef: `de ${fmtBRL(r.meta)}`,
                            pctWidth: r.pct,
                            tickPct: 98,
                            footLeft: footL,
                            footRight: isSel ? '<i class="fa-solid fa-filter-circle-xmark" style="font-size:9px;margin-right:4px;"></i>Ver Rede' : '<i class="fa-solid fa-filter" style="font-size:9px;margin-right:4px;"></i>Filtrar PAV',
                            onclick: `setTriPav(triPav === '${esc(r.p)}' ? 'ALL' : '${esc(r.p)}')`,
                            fullSize: true,
                            delayIdx: idx
                        });
                    }).join('');
                }

                if (tbody && tfoot) {
                    tbody.innerHTML = pavRows.map(r => {
                        const chipCls = r.pct >= 80 ? 'lime' : (r.pct >= 45 ? 'steel' : 'coral');
                        const isSel = triPav === r.p;
                        return `<tr class="${isSel ? 'qz-pav-row-active' : ''}" onclick="setTriPav(triPav === '${esc(r.p)}' ? 'ALL' : '${esc(r.p)}')" title="Clique para filtrar por ${esc(r.p)}">
                            <td><strong>${esc(r.p)}</strong></td>
                            <td style="text-align:right;">${r.m1 > 0 ? fmtBRL(r.m1) : '<span style="color:var(--text-3);">—</span>'}</td>
                            <td style="text-align:right;">${r.m2 > 0 ? fmtBRL(r.m2) : '<span style="color:var(--text-3);">—</span>'}</td>
                            <td style="text-align:right;">${r.m3 > 0 ? fmtBRL(r.m3) : '<span style="color:var(--text-3);">—</span>'}</td>
                            <td style="text-align:right;color:var(--kpi-accent);"><strong>${fmtBRL(r.total)}</strong></td>
                            <td style="text-align:center;"><span class="status-chip ${chipCls}">${r.pct.toFixed(1)}%</span></td>
                        </tr>`;
                    }).join('');
                    const ftM1 = cRound(pavRows.reduce((a, r) => a + r.m1, 0));
                    const ftM2 = cRound(pavRows.reduce((a, r) => a + r.m2, 0));
                    const ftM3 = cRound(pavRows.reduce((a, r) => a + r.m3, 0));
                    const ftTot = cRound(pavRows.reduce((a, r) => a + r.total, 0));
                    const ftMeta = cRound(pavRows.reduce((a, r) => a + r.meta, 0));
                    const ftPct = pct(ftTot, ftMeta);
                    tfoot.innerHTML = `<tr style="cursor:pointer;" onclick="setTriPav('ALL')" title="Mostrar rede completa">
                        <td>TOTAL REDE</td>
                        <td style="text-align:right;">${ftM1 > 0 ? fmtBRL(ftM1) : '—'}</td>
                        <td style="text-align:right;">${ftM2 > 0 ? fmtBRL(ftM2) : '—'}</td>
                        <td style="text-align:right;">${ftM3 > 0 ? fmtBRL(ftM3) : '—'}</td>
                        <td style="text-align:right;color:var(--kpi-accent);">${fmtBRL(ftTot)}</td>
                        <td style="text-align:center;"><span class="status-chip lime">${ftPct.toFixed(1)}%</span></td>
                    </tr>`;
                }
            } else {
                // MODO AGENDAMENTOS: SET | OUT | NOV + TOTAL 3M
                if (noteStrip) noteStrip.style.display = 'none';
                const agMonthly = keys.map(mk => {
                    let ag = 0, comp = 0, val = 0;
                    targetPavs.forEach(p => {
                        const row = (tr.agByMonth && tr.agByMonth[mk] && tr.agByMonth[mk][p]) || { ag: 0, comp: 0, valor: 0 };
                        ag += row.ag || 0;
                        comp += row.comp || 0;
                        val = cRound(val + (row.valor || 0));
                    });
                    return { mk, label: formatMonthShort(mk), ag, comp, val, pct: pct(comp, ag) };
                });
                const totAg = agMonthly.reduce((a, m) => a + m.ag, 0);
                const totComp = agMonthly.reduce((a, m) => a + m.comp, 0);
                const totVal = cRound(agMonthly.reduce((a, m) => a + m.val, 0));
                const totPct = pct(totComp, totAg);

                if (kpiGrid) {
                    const mCards = agMonthly.map(m => `
                        <div class="tri-kpi-card">
                            <div class="tri-kpi-head">
                                <span class="tri-kpi-lbl">${m.label} · Agendados</span>
                                <span class="ik-badge ${m.pct >= 70 ? 'up' : 'warn'}">${m.pct.toFixed(1)}% pres.</span>
                            </div>
                            <div class="tri-kpi-val">${m.ag.toLocaleString('pt-BR')} <span style="font-size:12px;color:var(--text-3);font-weight:700;">(${m.comp} comp.)</span></div>
                            <div class="tri-kpi-sub">Valor: ${fmtBRL(m.val)}</div>
                        </div>
                    `).join('');
                    const tCard = `
                        <div class="tri-kpi-card tri-total-card">
                            <div class="tri-kpi-head">
                                <span class="tri-kpi-lbl" style="color:var(--kpi-accent);">VALOR TOTAL (3M)</span>
                                <span class="ik-badge up">${totPct.toFixed(1)}% pres.</span>
                            </div>
                            <div class="tri-kpi-val">${fmtBRL(totVal)}</div>
                            <div class="tri-kpi-sub">${totAg.toLocaleString('pt-BR')} agend. · ${totComp.toLocaleString('pt-BR')} comp.</div>
                        </div>
                    `;
                    kpiGrid.innerHTML = mCards + tCard;
                }

                if (chartSub) chartSub.textContent = `· AGENDADOS × COMPARECIMENTO + TOTAL 3M`;
                if (tableSub) tableSub.textContent = `· MÊS A MÊS + TOTAL (${labels.join(' · ')})`;

                if (monthsBarsWrap) {
                    const agBars = agMonthly.map((m, idx) => {
                        const faltas = Math.max(0, m.ag - m.comp);
                        const tone = m.pct >= 70 ? 'good' : (m.pct >= 55 ? 'steel' : 'low');
                        const stLbl = m.ag <= 0 ? 'Sem dados' : (m.pct >= 70 ? 'Ótima pres.' : (m.pct >= 55 ? 'Regular' : 'Atenção'));
                        return renderPillBarItem({
                            icon: 'fa-calendar-check',
                            title: getMonthLabel(m.mk).toUpperCase(),
                            statusText: stLbl,
                            tone,
                            valMain: `${m.comp.toLocaleString('pt-BR')} comp.`,
                            valRef: `de ${m.ag.toLocaleString('pt-BR')} agend.`,
                            pctWidth: m.pct,
                            tickPct: 70,
                            footLeft: `${fmtPct(m.pct)} comparecimento · ${faltas} falta(s) · Receita agendada ${fmtBRL(m.val)}`,
                            footRight: 'Meta 70% pres.',
                            fullSize: true,
                            delayIdx: idx
                        });
                    }).join('');

                    const totFaltas = Math.max(0, totAg - totComp);
                    const totAgBar = renderPillBarItem({
                        icon: 'fa-trophy',
                        title: `TOTAL AGENDAMENTOS (3M · ${labels.join(' + ')})`,
                        statusText: totPct >= 70 ? 'Ótima pres.' : (totPct >= 55 ? 'Regular' : 'Atenção'),
                        tone: totPct >= 70 ? 'good' : (totPct >= 55 ? 'steel' : 'low'),
                        valMain: `${totComp.toLocaleString('pt-BR')} comp.`,
                        valRef: `de ${totAg.toLocaleString('pt-BR')} agend.`,
                        pctWidth: totPct,
                        tickPct: 70,
                        footLeft: `${fmtPct(totPct)} presença · ${totFaltas} falta(s) · Valor total ${fmtBRL(totVal)}`,
                        footRight: triPav === 'ALL' ? 'Consolidado 9 PAVs' : `Filtro: ${esc(triPav)}`,
                        fullSize: true,
                        delayIdx: 3
                    });
                    monthsBarsWrap.innerHTML = agBars + totAgBar;
                }

                if (theadTr) {
                    theadTr.innerHTML = `
                        <th>PAV</th>
                        <th style="text-align:right;">${labels[0]}</th>
                        <th style="text-align:right;">${labels[1]}</th>
                        <th style="text-align:right;">${labels[2]}</th>
                        <th style="text-align:right;color:var(--kpi-accent);">Total 3M</th>
                        <th style="text-align:center;">% Pres.</th>
                    `;
                }

                let f1 = 0, f2 = 0, f3 = 0, fTot = 0, fComp = 0;
                const rowsData = pavNames.map(p => {
                    const ms = keys.map(mk => (tr.agByMonth && tr.agByMonth[mk] && tr.agByMonth[mk][p]) || { ag: 0, comp: 0, valor: 0 });
                    const sAg = ms[0].ag + ms[1].ag + ms[2].ag;
                    const sCp = ms[0].comp + ms[1].comp + ms[2].comp;
                    const sVal = cRound((ms[0].valor || 0) + (ms[1].valor || 0) + (ms[2].valor || 0));
                    const pPct = pct(sCp, sAg);
                    f1 += ms[0].ag; f2 += ms[1].ag; f3 += ms[2].ag; fTot += sAg; fComp += sCp;
                    return { p, m1: ms[0].ag, m2: ms[1].ag, m3: ms[2].ag, sAg, sCp, sVal, pct: pPct };
                }).sort((a, b) => b.pct - a.pct);

                if (pavBarsWrap) {
                    pavBarsWrap.innerHTML = rowsData.map((r, idx) => {
                        const flt = Math.max(0, r.sAg - r.sCp);
                        const tone = r.pct >= 70 ? 'good' : (r.pct >= 55 ? 'steel' : 'low');
                        const stLbl = r.pct >= 70 ? 'Ótima pres.' : (r.pct >= 55 ? 'Regular' : 'Atenção');
                        const isSel = triPav === r.p;
                        return renderPillBarItem({
                            icon: pavIcons[r.p] || 'fa-store',
                            title: r.p,
                            statusText: isSel ? 'Filtrado · ' + stLbl : stLbl,
                            tone,
                            valMain: `${r.sCp} comp.`,
                            valRef: `de ${r.sAg} agend.`,
                            pctWidth: r.pct,
                            tickPct: 70,
                            footLeft: `${fmtPct(r.pct)} presença · ${flt} falta(s) · ${labels[0]} ${r.m1} | ${labels[1]} ${r.m2} | ${labels[2]} ${r.m3} · ${fmtBRL(r.sVal)}`,
                            footRight: isSel ? 'Ver Rede' : 'Filtrar PAV',
                            onclick: `setTriPav(triPav === '${esc(r.p)}' ? 'ALL' : '${esc(r.p)}')`,
                            fullSize: true,
                            delayIdx: idx
                        });
                    }).join('');
                }

                if (tbody && tfoot) {
                    tbody.innerHTML = rowsData.map(r => {
                        const chipCls = r.pct >= 75 ? 'lime' : (r.pct >= 65 ? 'steel' : 'coral');
                        const isSel = triPav === r.p;
                        return `<tr class="${isSel ? 'qz-pav-row-active' : ''}" onclick="setTriPav(triPav === '${esc(r.p)}' ? 'ALL' : '${esc(r.p)}')">
                            <td><strong>${esc(r.p)}</strong></td>
                            <td style="text-align:right;">${r.m1}</td>
                            <td style="text-align:right;">${r.m2}</td>
                            <td style="text-align:right;"><strong>${r.m3}</strong></td>
                            <td style="text-align:right;color:var(--kpi-accent);"><strong>${r.sAg}</strong></td>
                            <td style="text-align:center;"><span class="status-chip ${chipCls}">${r.pct.toFixed(1)}%</span></td>
                        </tr>`;
                    }).join('');
                    const fPct = pct(fComp, fTot);
                    tfoot.innerHTML = `<tr style="cursor:pointer;" onclick="setTriPav('ALL')">
                        <td>TOTAL REDE</td>
                        <td style="text-align:right;">${f1}</td>
                        <td style="text-align:right;">${f2}</td>
                        <td style="text-align:right;">${f3}</td>
                        <td style="text-align:right;color:var(--kpi-accent);">${fTot}</td>
                        <td style="text-align:center;"><span class="status-chip lime">${fPct.toFixed(1)}%</span></td>
                    </tr>`;
                }
            }

            triggerFluidMotion(document.getElementById('triMainCard'));
        }


        const MEETING_SLIDES = [
            { view: 'overview',   label: 'Visão Geral' },
            { view: 'kpis',       label: 'KPIs & Gráficos' },
            { view: 'comp',       label: 'Hall dos Campeões' },
            { view: 'relatorios', label: 'Relatórios & Análises' },
            { view: 'trimestre',  label: 'Últimos 3 Meses' }
        ];
        let meetingActive = false;
        let meetingSlideIdx = 0;

        function hasAnyModalOpen() {
            return Boolean(document.querySelector('.modal-backdrop.open'));
        }

        function syncMeetingDockUI() {
            document.querySelectorAll('#mdSlidesBar .md-slide-btn').forEach(b => {
                b.classList.toggle('active', Number(b.getAttribute('data-ms')) === meetingSlideIdx);
            });
            const mTag = document.getElementById('mdMonthTag');
            if (mTag) mTag.textContent = getMonthLabel(activeMonth);
        }

        function showMeetingSlide(idx) {
            meetingSlideIdx = (idx + MEETING_SLIDES.length) % MEETING_SLIDES.length;
            const slide = MEETING_SLIDES[meetingSlideIdx];
            prevNumCache.clear();
            window.switchView(slide.view);
            try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
            syncMeetingDockUI();
        }

        window.toggleBrowserFullscreen = function () {
            try {
                if (!document.fullscreenElement) {
                    const el = document.documentElement;
                    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
                } else if (document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }
            } catch (e) {}
        };

        
        // ==================== MODO REUNIÃO INDIVIDUAL POR GRÁFICO (TELA CHEIA UNIVERSAL) ====================
        let activeMeetingChart = null; // { cardId, title, el, placeholder, origBtnHtml }

        function resizeAllChartsSafe() {
            try {
                Object.values(charts || {}).forEach(c => {
                    if (c && typeof c.resize === 'function') {
                        c.resize();
                    }
                });
            } catch (e) {}
            window.dispatchEvent(new Event('resize'));
        }

        window.toggleChartMeeting = function (cardId, customTitle) {
            if (activeMeetingChart && activeMeetingChart.cardId === cardId) {
                window.closeChartMeeting();
                return;
            }
            if (activeMeetingChart) {
                window.closeChartMeeting(true);
            }
            const el = document.getElementById(cardId);
            const stage = document.getElementById('chartMeetingStage');
            const body = document.getElementById('cmsBody');
            if (!el || !stage || !body || !el.parentNode) return;

            const placeholder = document.createComment('chart-meeting-slot:' + cardId);
            el.parentNode.insertBefore(placeholder, el);

            el.classList.add('chart-meeting-active');
            body.appendChild(el);

            // Atualiza ícone do botão dentro do card para comprimir
            const btn = el.querySelector('[data-present-card="' + cardId + '"]');
            const origBtnHtml = btn ? btn.innerHTML : '';
            if (btn) {
                btn.innerHTML = '<i class="fa-solid fa-compress"></i>';
                btn.title = 'Sair do Modo Reunião (Esc)';
            }

            // Título e competência na barra superior
            const titleEl = document.getElementById('cmsTitle');
            const metaEl = document.getElementById('cmsMeta');
            const cardHeading = el.querySelector('.ck-glass-title, .card-kicker');
            const displayTitle = customTitle || (cardHeading ? cardHeading.textContent.trim() : cardId);
            if (titleEl) titleEl.textContent = displayTitle;
            if (metaEl) metaEl.textContent = getMonthLabel(activeMonth);

            // Sincroniza pílula de tema da barra do stage
            applyThemeUI(activeTheme);

            stage.classList.add('open');
            document.body.style.overflow = 'hidden';
            activeMeetingChart = { cardId, title: displayTitle, el, placeholder, origBtnHtml };

            try {
                if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen().catch(() => {});
                }
            } catch (e) {}

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    resizeAllChartsSafe();
                    triggerFluidMotion(el);
                });
            });
            setTimeout(resizeAllChartsSafe, 260);
        };

        window.closeChartMeeting = function (keepBrowserFs) {
            if (!activeMeetingChart) return;
            const { cardId, el, placeholder, origBtnHtml } = activeMeetingChart;
            const stage = document.getElementById('chartMeetingStage');
            el.classList.remove('chart-meeting-active');
            const btn = el.querySelector('[data-present-card="' + cardId + '"]');
            if (btn && origBtnHtml) {
                btn.innerHTML = origBtnHtml;
                btn.title = 'Abrir este gráfico em Modo Reunião (Tela Cheia)';
            }
            if (placeholder && placeholder.parentNode) {
                placeholder.parentNode.insertBefore(el, placeholder);
                placeholder.parentNode.removeChild(placeholder);
            }
            if (stage) stage.classList.remove('open');
            document.body.style.overflow = '';
            activeMeetingChart = null;

            if (!keepBrowserFs && !meetingActive) {
                try {
                    if (document.fullscreenElement && document.exitFullscreen) {
                        document.exitFullscreen().catch(() => {});
                    }
                } catch (e) {}
            }
            requestAnimationFrame(() => {
                resizeAllChartsSafe();
            });
            setTimeout(resizeAllChartsSafe, 220);
        };

        window.snapshotCurrentMeetingChart = function () {
            if (!activeMeetingChart) return;
            const slug = String(activeMeetingChart.title || activeMeetingChart.cardId).replace(/[^a-zA-Z0-9]+/g, '_');
            openChartSnapshot(activeMeetingChart.cardId, slug);
        };

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && activeMeetingChart) {
                e.preventDefault();
                e.stopPropagation();
                window.closeChartMeeting();
            }
        }, true);

        window.enterMeetingMode = function () {
            meetingActive = true;
            document.body.classList.add('meeting-mode');

            const curIdx = MEETING_SLIDES.findIndex(s => s.view === activeView);
            showMeetingSlide(curIdx >= 0 ? curIdx : 0);

            try {
                if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen().catch(() => {});
                }
            } catch (e) {}

            toast('Modo Reunião ativado', 'Navegue com as setas (← →) ou clique nas abas abaixo · Esc sai.');
        };

        window.exitMeetingMode = function () {
            if (!meetingActive) return;
            meetingActive = false;
            document.body.classList.remove('meeting-mode');
            try {
                if (document.fullscreenElement && document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }
            } catch (e) {}
        };

        window.jumpMeetingSlide = function (idx) {
            if (!meetingActive) return;
            showMeetingSlide(idx);
        };

        window.stepMeetingSlide = function (delta) {
            if (!meetingActive) return;
            showMeetingSlide(meetingSlideIdx + delta);
        };


        // ==================== 11. FOTO HD DOS GRÁFICOS (GRUPO DA DIRETORIA) ====================
        let snapCurrentSpec = { mode: 'preset', preset: 'kpis_top2', ids: ['ckCardProj', 'ckCardRank'], title: 'Desempenho_e_Ranking_PAVs', layout: 'grid2' };
        let snapScale = 3;
        let snapLastCanvas = null;
        if (typeof Chart !== 'undefined' && Chart.defaults) { Chart.defaults.devicePixelRatio = Math.max(window.devicePixelRatio || 1, 3); }
        let snapLastDataUrl = null;
        let snapLastBlob = null;
        let snapLastFileName = 'Honda_Alvorada_Grafico_HD.png';

        function buildExecSnapHeaderHtml() {
            const { sum, dd, dt } = getProcessed();
            const now = new Date();
            const dtStr = now.toLocaleDateString('pt-BR') + ' às ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            return `<div class="snap-exec-header">
                <div class="snap-exec-brand">
                    <div class="snap-exec-logo"><img src="data:image/png;base64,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" alt="Alvorada Motos"></div>
                    <div>
                        <div class="snap-exec-title">ALVORADA MOTOS · HONDA PÓS-VENDA</div>
                        <div class="snap-exec-sub">${esc(getMonthLabel(activeMonth))} · ${dd} de ${dt} dias úteis · Emitido em ${dtStr}</div>
                    </div>
                </div>
                <div class="snap-exec-kpis tnum">
                    <div><small>Realizado Rede</small><strong style="color:var(--lime);">${fmtBRL0(sum.rt)}</strong></div>
                    <div><small>Meta Consolidada</small><strong>${fmtBRL0(sum.mt)}</strong></div>
                    <div><small>Atingimento</small><strong style="color:${sum.ating >= 50 ? 'var(--pos-text)' : 'var(--neg-text)'};">${fmtPct(sum.ating)}</strong></div>
                </div>
            </div>`;
        }

        function cloneNodeWithCanvases(origEl) {
            const clone = origEl.cloneNode(true);
            // Remove classes de tela cheia ou animações pendentes que cortam altura/opacidade na captura
            clone.classList.remove('chart-meeting-active', 'tri-fullscreen');
            clone.style.position = 'static';
            clone.style.width = '100%';
            clone.style.height = 'auto';
            clone.style.maxHeight = 'none';
            clone.style.overflow = 'visible';

            clone.querySelectorAll('.bar-anim-pending, .motion-enter').forEach(n => {
                n.classList.remove('bar-anim-pending', 'motion-enter');
                n.classList.add('bar-anim-ready', 'motion-entered');
            });

            // Preserva valores atuais de inputs e selects na cópia
            const origInputs = origEl.querySelectorAll('input, select, textarea');
            const cloneInputs = clone.querySelectorAll('input, select, textarea');
            origInputs.forEach((oi, idx) => {
                const ci = cloneInputs[idx];
                if (!ci) return;
                if (oi.tagName === 'SELECT') {
                    Array.from(ci.options || []).forEach((opt, i) => {
                        opt.selected = (i === oi.selectedIndex);
                    });
                } else if (oi.type === 'checkbox' || oi.type === 'radio') {
                    ci.checked = oi.checked;
                    if (oi.checked) ci.setAttribute('checked', 'checked');
                } else {
                    ci.value = oi.value;
                    ci.setAttribute('value', oi.value);
                }
            });

            // Converte todos os <canvas> (Chart.js) em imagens PNG 100% nítidas e proporcionais
            const origCanvases = origEl.querySelectorAll('canvas');
            const cloneCanvases = clone.querySelectorAll('canvas');
            origCanvases.forEach((oc, idx) => {
                const cc = cloneCanvases[idx];
                if (!cc) return;
                try {
                    const img = document.createElement('img');
                    img.src = oc.toDataURL('image/png', 1.0);
                    const isDonut = Boolean(oc.closest('.donut-canvas-box'));
                    if (isDonut) {
                        const w = oc.clientWidth || 185;
                        const h = oc.clientHeight || 185;
                        img.style.width = w + 'px';
                        img.style.height = h + 'px';
                    } else {
                        img.style.width = '100%';
                        img.style.maxWidth = '100%';
                        img.style.height = 'auto';
                    }
                    img.style.display = 'block';
                    cc.parentNode.replaceChild(img, cc);
                } catch (e) {}
            });
            return clone;
        }

        async function generateSnapshotImage() {
            const stage = document.getElementById('snapPreviewStage');
            const badge = document.getElementById('snapDimBadge');
            if (badge) badge.textContent = 'Renderizando HD...';
            if (stage) {
                stage.innerHTML = `<div class="snap-loader"><i class="fa-solid fa-spinner fa-spin"></i><span>Gerando imagem ${snapScale}x completa em alta definição...</span></div>`;
            }

            if (typeof html2canvas === 'undefined') {
                if (stage) stage.innerHTML = `<div class="snap-loader"><i class="fa-solid fa-triangle-exclamation" style="color:var(--coral);"></i><span>Biblioteca html2canvas indisponível (verifique a conexão com a internet).</span></div>`;
                return;
            }

            // Garante que os dados dos painéis solicitados estejam renderizados mesmo se o usuário trocou de preset
            const ids = snapCurrentSpec.ids || [];
            if (ids.some(id => id.startsWith('ckCard'))) renderKpisCockpit();
            if (ids.includes('ovRevCard') || ids.includes('ovFunnelCard') || ids.includes('ovRingCard') || ids.includes('ovRankCard')) renderOverview();
            if (ids.includes('hallPodiumGrid') || ids.includes('compTableCard') || ids.includes('compMonthsCard')) renderCompAndHall();
            if (ids.includes('finFlowCard') || ids.includes('finAgingCard') || ids.includes('finTableCard')) renderFinanceiro();
            if (ids.some(id => id.startsWith('rep'))) renderRelatorios();

            // Aguarda fontes e 2 frames para garantir layout/canvas prontos
            if (document.fonts && document.fonts.ready) {
                try { await document.fonts.ready; } catch (e) {}
            }
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

            const host = document.getElementById('snapRenderHost');
            host.innerHTML = '';

            const frame = document.createElement('div');
            frame.className = 'snap-export-frame';
            const isGrid2 = snapCurrentSpec.layout === 'grid2';
            const baseWidth = isGrid2 ? 1360 : 920;
            frame.style.width = baseWidth + 'px';

            const incHead = document.getElementById('snapIncludeHeader')?.checked !== false;
            if (incHead) {
                frame.insertAdjacentHTML('beforeend', buildExecSnapHeaderHtml());
            }

            const bodyWrap = document.createElement('div');
            if (isGrid2) bodyWrap.className = 'snap-export-grid-2';

            ids.forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                const cloned = cloneNodeWithCanvases(el);
                cloned.removeAttribute('id');
                bodyWrap.appendChild(cloned);
            });
            frame.appendChild(bodyWrap);

            if (incHead) {
                frame.insertAdjacentHTML('beforeend', `<div class="snap-export-foot"><span>Painel Executivo · Honda Alvorada Motos</span><span>Relatório visual completo em alta resolução (${snapScale}x)</span></div>`);
            }

            host.appendChild(frame);

            // Aguarda todas as imagens clonadas (logo + gráficos canvas) terminarem de decodificar
            const imgs = Array.from(frame.querySelectorAll('img'));
            await Promise.all(imgs.map(im => {
                if (im.complete && im.naturalWidth > 0) return Promise.resolve();
                return new Promise(res => {
                    im.onload = res;
                    im.onerror = res;
                    setTimeout(res, 1200);
                });
            }));

            // Mede largura real de tabelas, organograma e grades contra a área útil do card para nunca cortar a borda nem vazar à direita
            await new Promise(r => requestAnimationFrame(r));
            const innerAvail = baseWidth - 96;
            let neededWidth = baseWidth;
            frame.querySelectorAll('table, .voc-canvas, .voc-row-grid, .alloc-kanban-grid, .qz-grid-2, .comp-pills-grid, .kanban-shell, .escala-kanban, .merc-pav-compare-grid, .podium-grid').forEach(node => {
                const rectW = Math.ceil(node.getBoundingClientRect().width || 0);
                const sw = Math.ceil(Math.max(node.scrollWidth || 0, rectW));
                if (sw > innerAvail && sw + 104 > neededWidth) neededWidth = sw + 104;
            });
            const rawSnapScrollW = Math.ceil(frame.scrollWidth || 0);
            if (rawSnapScrollW > neededWidth) neededWidth = rawSnapScrollW + 16;
            const finalWidth = Math.min(2200, Math.max(baseWidth, neededWidth));
            if (finalWidth !== baseWidth) {
                frame.style.width = finalWidth + 'px';
                await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
            }

            const fullW = Math.ceil(Math.max(frame.scrollWidth, frame.offsetWidth, finalWidth));
            const fullH = Math.ceil(Math.max(frame.scrollHeight, frame.offsetHeight));

            // Protege contra limite de textura do navegador em painéis muito altos mantendo sempre HD (>= 2x)
            const MAX_DIM = 16000;
            let effectiveScale = snapScale;
            if (fullW * effectiveScale > MAX_DIM || fullH * effectiveScale > MAX_DIM) {
                effectiveScale = Math.max(2, Math.min(snapScale, Math.floor(Math.min(MAX_DIM / fullW, MAX_DIM / fullH) * 10) / 10));
            }

            try {
                const canvas = await html2canvas(frame, {
                    scale: effectiveScale,
                    backgroundColor: getThemePalette().snapBg,
                    useCORS: true,
                    allowTaint: true,
                    logging: false,
                    x: 0,
                    y: 0,
                    scrollX: 0,
                    scrollY: 0,
                    width: fullW,
                    height: fullH,
                    windowWidth: fullW + 80,
                    windowHeight: fullH + 80
                });

                snapLastCanvas = canvas;
                snapLastDataUrl = canvas.toDataURL('image/png', 1.0);
                snapLastFileName = `Honda_Alvorada_${snapCurrentSpec.title}_${activeMonth}.png`;

                await new Promise(resolve => {
                    canvas.toBlob(b => { snapLastBlob = b; resolve(); }, 'image/png', 1.0);
                });

                if (badge) badge.textContent = `${canvas.width} × ${canvas.height} px · PNG (${effectiveScale}x)`;
                if (stage) {
                    stage.innerHTML = `<img src="${snapLastDataUrl}" alt="Prévia completa em alta resolução do gráfico">`;
                    stage.scrollTop = 0;
                    stage.scrollLeft = 0;
                }
            } catch (err) {
                console.error(err);
                if (badge) badge.textContent = 'Erro';
                if (stage) stage.innerHTML = `<div class="snap-loader"><i class="fa-solid fa-triangle-exclamation" style="color:var(--coral);"></i><span>Não foi possível gerar a imagem deste gráfico.</span></div>`;
            } finally {
                host.innerHTML = '';
            }
        }

        function syncSnapPresetButtons(activeKey) {
            document.querySelectorAll('#snapPresetsRow button').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-sp') === activeKey);
            });
        }

        window.openChartSnapshot = function (elementId, titleSlug) {
            snapCurrentSpec = {
                mode: 'single',
                preset: null,
                ids: [elementId],
                title: titleSlug || 'Grafico_KPI',
                layout: 'single'
            };
            syncSnapPresetButtons('');
            document.getElementById('snapshotModal').classList.add('open');
            generateSnapshotImage();
        };

        window.renderSnapshotPreset = function (presetKey) {
            const presets = {
                kpis_top2:   { ids: ['ckCardProj', 'ckCardRank'], title: 'Desempenho_Real_e_Ranking_PAV', layout: 'grid2' },
                kpis_bot2:   { ids: ['ckCardRitmo', 'ckCardAg'],  title: 'Ritmo_Diario_e_Agenda_PAV',     layout: 'grid2' },
                kpis_all4:   { ids: ['ckCardProj', 'ckCardRank', 'ckCardRitmo', 'ckCardAg'], title: 'Painel_KPIs_Completo', layout: 'grid2' },
                ov_rev:      { ids: ['ovRevCard'],                title: 'Receita_Desempenho_PAVs',       layout: 'single' },
                hall_podium: { ids: ['hallPodiumGrid'],           title: 'Hall_dos_Campeoes',             layout: 'single' }
            };
            const p = presets[presetKey] || presets.kpis_top2;
            snapCurrentSpec = { mode: 'preset', preset: presetKey, ...p };
            syncSnapPresetButtons(presetKey);
            document.getElementById('snapshotModal').classList.add('open');
            generateSnapshotImage();
        };

        window.setSnapScale = function (sc) {
            const n = Number(sc);
            snapScale = (n === 2 || n === 3 || n === 4) ? n : 4;
            document.querySelectorAll('#snapScalePills button').forEach(b => b.classList.toggle('on', Number(b.getAttribute('data-sc')) === snapScale));
            generateSnapshotImage();
        };

        window.regenerateCurrentSnapshot = function () {
            generateSnapshotImage();
        };

        window.closeSnapshotModal = function () {
            document.getElementById('snapshotModal').classList.remove('open');
        };

        window.downloadSnapshotPng = function () {
            if (!snapLastDataUrl) return;
            const a = document.createElement('a');
            a.href = snapLastDataUrl;
            a.download = snapLastFileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            toast('Foto HD salva!', `${snapLastFileName} pronto para enviar no grupo da diretoria.`);
        };

        function buildWhatsAppSharpCanvas(srcCanvas, maxEdge = 2500) {
            if (!srcCanvas) return null;
            const w = srcCanvas.width;
            const h = srcCanvas.height;
            const longest = Math.max(w, h);
            if (longest <= maxEdge) return srcCanvas;

            // Redução progressiva em etapas (imageSmoothingQuality = high) evita o desfoque agressivo do redimensionador do WhatsApp
            let cur = srcCanvas;
            const targetScale = maxEdge / longest;
            const targetW = Math.round(w * targetScale);
            const targetH = Math.round(h * targetScale);

            while (cur.width * 0.65 > targetW) {
                const step = document.createElement('canvas');
                step.width = Math.round(cur.width * 0.72);
                step.height = Math.round(cur.height * 0.72);
                const sctx = step.getContext('2d');
                sctx.imageSmoothingEnabled = true;
                sctx.imageSmoothingQuality = 'high';
                sctx.drawImage(cur, 0, 0, step.width, step.height);
                cur = step;
            }

            const out = document.createElement('canvas');
            out.width = targetW;
            out.height = targetH;
            const octx = out.getContext('2d');
            octx.imageSmoothingEnabled = true;
            octx.imageSmoothingQuality = 'high';
            octx.drawImage(cur, 0, 0, targetW, targetH);
            return out;
        }

                // ==================== IMPRESSÃO DIRETA DE GRÁFICO ESPECÍFICO ====================
        async function triggerSingleChartPrintWithDataUrl(dataUrl, titleLabel) {
            if (!dataUrl) return;
            let stage = document.getElementById('singleChartPrintStage');
            if (!stage) {
                stage = document.createElement('div');
                stage.id = 'singleChartPrintStage';
                document.body.appendChild(stage);
            }

            // Carrega imagem para medir dimensões reais e ajustar orientação/paginação sem nenhum corte
            const loadedImg = await new Promise(resolve => {
                const im = new Image();
                im.onload = () => resolve(im);
                im.onerror = () => resolve(null);
                im.src = dataUrl;
            });

            stage.classList.remove('print-landscape', 'print-portrait');
            const altSafe = esc(titleLabel || 'Gráfico Honda Alvorada');

            if (loadedImg && loadedImg.naturalWidth > 0 && loadedImg.naturalHeight > 0) {
                const nw = loadedImg.naturalWidth;
                const nh = loadedImg.naturalHeight;
                const ratioWH = nw / nh;
                const ratioHW = nh / nw;

                if (ratioWH >= 0.92) {
                    // Paisagem (A4 Landscape) — encaixa 100% na largura e altura da folha
                    stage.classList.add('print-landscape');
                    stage.innerHTML = `<div class="print-page-sheet"><img src="${dataUrl}" alt="${altSafe}"></div>`;
                } else if (ratioHW <= 1.75) {
                    // Retrato (A4 Portrait) — cabe 100% em 1 folha
                    stage.classList.add('print-portrait');
                    stage.innerHTML = `<div class="print-page-sheet"><img src="${dataUrl}" alt="${altSafe}"></div>`;
                } else {
                    // Conteúdo muito alto — fatia em páginas A4 Portrait limpas sem cortar nem encolher texto
                    stage.classList.add('print-portrait');
                    const sliceH = Math.max(600, Math.round(nw * 1.40));
                    const sheets = [];
                    for (let y = 0; y < nh; y += sliceH) {
                        const curH = Math.min(sliceH, nh - y);
                        const c = document.createElement('canvas');
                        c.width = nw;
                        c.height = curH;
                        const ctx = c.getContext('2d');
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(0, 0, nw, curH);
                        ctx.drawImage(loadedImg, 0, y, nw, curH, 0, 0, nw, curH);
                        sheets.push(`<div class="print-page-sheet"><img src="${c.toDataURL('image/png', 1.0)}" alt="${altSafe}"></div>`);
                    }
                    stage.innerHTML = sheets.join('');
                }
            } else {
                stage.classList.add('print-landscape');
                stage.innerHTML = `<div class="print-page-sheet"><img src="${dataUrl}" alt="${altSafe}"></div>`;
            }

            // Aguarda decodificação completa de todas as imagens inseridas antes de abrir o diálogo de impressão
            const stageImgs = Array.from(stage.querySelectorAll('img'));
            await Promise.all(stageImgs.map(im => {
                if (im.decode) return im.decode().catch(() => {});
                if (im.complete) return Promise.resolve();
                return new Promise(res => { im.onload = res; im.onerror = res; setTimeout(res, 1000); });
            }));

            const cleanup = () => {
                document.body.classList.remove('printing-single-chart');
                window.removeEventListener('afterprint', cleanup);
            };
            window.addEventListener('afterprint', cleanup);
            document.body.classList.add('printing-single-chart');
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    window.print();
                    setTimeout(cleanup, 2500);
                });
            });
        }

        window.printFromSnapshotModal = function () {
            if (!snapLastDataUrl) {
                toast('Aguarde', 'A imagem do gráfico ainda está sendo preparada.');
                return;
            }
            triggerSingleChartPrintWithDataUrl(snapLastDataUrl, snapCurrentSpec.title || 'Gráfico');
        };

        window.printCurrentMeetingChart = function () {
            if (typeof chartMeetingState !== 'undefined' && chartMeetingState && chartMeetingState.cardId) {
                window.printSpecificChart(chartMeetingState.cardId, chartMeetingState.title || 'Grafico_Reuniao');
            }
        };

        window.printSpecificChart = async function (elementId, titleSlug) {
            const el = document.getElementById(elementId);
            if (!el) {
                toast('Gráfico não encontrado', 'Não foi possível localizar o painel para impressão.');
                return;
            }
            if (typeof html2canvas === 'undefined') {
                window.print();
                return;
            }

            toast('Preparando impressão...', 'Gerando visualização limpa em alta definição deste gráfico.');

            if (elementId.startsWith('ckCard')) renderKpisCockpit();
            if (['ovRevCard', 'ovFunnelCard', 'ovRingCard', 'ovRankCard'].includes(elementId)) renderOverview();
            if (['hallPodiumGrid', 'compTableCard', 'compMonthsCard'].includes(elementId)) renderCompAndHall();
            if (['finFlowCard', 'finAgingCard', 'finTableCard'].includes(elementId)) renderFinanceiro();
            if (elementId.startsWith('rep')) renderRelatorios();

            if (document.fonts && document.fonts.ready) {
                try { await document.fonts.ready; } catch (e) {}
            }
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

            const host = document.getElementById('snapRenderHost');
            host.innerHTML = '';

            const isOrgCanvas = (elementId === 'orgChartCanvas');
            const frame = document.createElement('div');
            frame.className = 'snap-export-frame';
            const baseWidth = isOrgCanvas ? 1200 : 1040;
            frame.style.width = baseWidth + 'px';
            if (isOrgCanvas) {
                frame.style.background = '#ffffff';
                frame.style.padding = '16px 18px';
            } else {
                frame.insertAdjacentHTML('beforeend', buildExecSnapHeaderHtml());
            }

            const bodyWrap = document.createElement('div');
            const cloned = cloneNodeWithCanvases(el);
            cloned.removeAttribute('id');
            bodyWrap.appendChild(cloned);
            frame.appendChild(bodyWrap);

            if (!isOrgCanvas) {
                frame.insertAdjacentHTML('beforeend', `<div class="snap-export-foot"><span>Painel Executivo · Honda Alvorada Motos</span><span>Impressão individual · ${esc((titleSlug || 'Gráfico').replace(/_/g, ' '))}</span></div>`);
            }
            host.appendChild(frame);

            const imgs = Array.from(frame.querySelectorAll('img'));
            await Promise.all(imgs.map(im => {
                if (im.complete && im.naturalWidth > 0) return Promise.resolve();
                return new Promise(res => {
                    im.onload = res;
                    im.onerror = res;
                    setTimeout(res, 1200);
                });
            }));

            await new Promise(r => requestAnimationFrame(r));
            const padX = isOrgCanvas ? 44 : 104;
            const innerAvail = baseWidth - padX;
            let neededWidth = baseWidth;
            frame.querySelectorAll('table, .voc-canvas, .voc-row-grid, .alloc-kanban-grid, .qz-grid-2, .comp-pills-grid, .kanban-shell, .escala-kanban, .merc-pav-compare-grid, .podium-grid').forEach(node => {
                const rectW = Math.ceil(node.getBoundingClientRect().width || 0);
                const sw = Math.ceil(Math.max(node.scrollWidth || 0, rectW));
                if (sw > innerAvail && sw + padX > neededWidth) neededWidth = sw + padX;
            });
            const rawScrollW = Math.ceil(frame.scrollWidth || 0);
            if (rawScrollW > neededWidth) neededWidth = rawScrollW + 16;

            const finalWidth = Math.min(2200, Math.max(baseWidth, neededWidth));
            if (finalWidth !== baseWidth) {
                frame.style.width = finalWidth + 'px';
                await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
            }

            const fullW = Math.ceil(Math.max(frame.scrollWidth, frame.offsetWidth, finalWidth));
            const fullH = Math.ceil(Math.max(frame.scrollHeight, frame.offsetHeight));

            try {
                const canvas = await html2canvas(frame, {
                    scale: 2.5,
                    backgroundColor: isOrgCanvas ? '#ffffff' : getThemePalette().snapBg,
                    useCORS: true,
                    allowTaint: true,
                    logging: false,
                    x: 0,
                    y: 0,
                    scrollX: 0,
                    scrollY: 0,
                    width: fullW,
                    height: fullH,
                    windowWidth: fullW + 80,
                    windowHeight: fullH + 80
                });
                const dataUrl = canvas.toDataURL('image/png', 1.0);
                host.innerHTML = '';
                triggerSingleChartPrintWithDataUrl(dataUrl, titleSlug);
            } catch (err) {
                console.error(err);
                host.innerHTML = '';
                toast('Erro na impressão', 'Não foi possível preparar a impressão deste gráfico.');
            }
        };

window.copySnapshotToClipboard = async function () {
            if (!snapLastBlob && !snapLastCanvas) return;
            try {
                if (navigator.clipboard && window.ClipboardItem) {
                    let blobToCopy = snapLastBlob;
                    let dimNote = '';
                    if (snapLastCanvas) {
                        const waCanvas = buildWhatsAppSharpCanvas(snapLastCanvas, 2500);
                        if (waCanvas && waCanvas !== snapLastCanvas) {
                            blobToCopy = await new Promise(res => waCanvas.toBlob(b => res(b || snapLastBlob), 'image/png', 1.0));
                            dimNote = ` (${waCanvas.width}×${waCanvas.height}px HD)`;
                        } else {
                            dimNote = ` (${snapLastCanvas.width}×${snapLastCanvas.height}px HD)`;
                        }
                    }
                    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blobToCopy })]);
                    toast('Imagem HD copiada' + dimNote + '!', 'Cole (Ctrl+V) no WhatsApp e ative o botão HD no topo antes de enviar.');
                    return;
                }
            } catch (err) {
                console.warn('Clipboard fallback:', err);
            }
            window.downloadSnapshotPng();
            toast('Download iniciado', 'Seu navegador bloqueou a cópia direta; o PNG em alta resolução foi baixado.');
        };

        // Atalhos de teclado globais (Esc fecha modais ou sai do Modo Reunião; Espaço / Setas controlam apresentação)
        window.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                if (hasAnyModalOpen()) {
                    closeDealModal(); closeEscalaModal(); closeOrgUnitModal(); closeUploadCenterModal(); closeExecReportModal(); closeSnapshotModal(); closeCloudSyncModal();
                } else if (meetingActive) {
                    exitMeetingMode();
                }
                return;
            }
            if (!meetingActive || hasAnyModalOpen()) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.code === 'Space') {
                e.preventDefault();
                toggleMeetingPause();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stepMeetingSlide(1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stepMeetingSlide(-1);
            }
        });


        // ==================== 12. SALVAMENTO & SINCRONIZAÇÃO AUTOMÁTICA EM NUVEM (GOOGLE SHEETS) ====================
        const CLOUD_CFG_KEY = 'alvorada_cloud_cfg_v1';
        const DEFAULT_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbwPUve2aauIgM7mWOWE2wY_7Ec780wYQr5rac8uixps1FNhvkN7HpAzvQHTDpBpMo4/exec';
        let cloudCfg = { url: DEFAULT_CLOUD_URL, token: '', autoSync: true, lastSyncTs: 0, disconnected: false };
        let cloudReady = false;
        let isApplyingCloudPull = false;
        let cloudPushTimer = null;
        let cloudPollTimer = null;
        let cloudInFlight = false;

        function loadCloudConfig() {
            try {
                const raw = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || 'null');
                if (raw && typeof raw === 'object') {
                    const isDisc = Boolean(raw.disconnected);
                    cloudCfg = {
                        url: isDisc ? '' : (String(raw.url || '').trim() || DEFAULT_CLOUD_URL),
                        token: String(raw.token || '').trim(),
                        autoSync: raw.autoSync !== false,
                        lastSyncTs: Number(raw.lastSyncTs) || 0,
                        disconnected: isDisc
                    };
                } else {
                    cloudCfg = { url: DEFAULT_CLOUD_URL, token: '', autoSync: true, lastSyncTs: 0, disconnected: false };
                }
            } catch (e) {
                cloudCfg = { url: DEFAULT_CLOUD_URL, token: '', autoSync: true, lastSyncTs: 0, disconnected: false };
            }
            updateCloudStatusUI(cloudCfg.url ? 'synced' : 'off');
        }

        function persistCloudConfig() {
            try { localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cloudCfg)); } catch (e) {}
        }

        function updateCloudStatusUI(state, customMsg) {
            const btn = document.getElementById('cloudStatusBtn');
            const txt = document.getElementById('cloudStatusTxt');
            const cmBadge = document.getElementById('cmBadge');
            const cmLast = document.getElementById('cmLastSync');
            const lastStr = cloudCfg.lastSyncTs
                ? 'Última sync: ' + new Date(cloudCfg.lastSyncTs).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
                : 'Nenhuma sincronização realizada ainda';

            if (btn && txt) {
                btn.classList.remove('synced', 'syncing', 'error');
                if (!cloudCfg.url || state === 'off') {
                    txt.textContent = 'Nuvem Off';
                    btn.title = 'Clique para ativar salvamento automático em nuvem (Google Sheets)';
                } else if (state === 'syncing') {
                    btn.classList.add('syncing');
                    txt.textContent = 'Sincronizando...';
                    btn.title = 'Enviando/verificando dados no Google Sheets...';
                } else if (state === 'error') {
                    btn.classList.add('error');
                    txt.textContent = 'Erro Nuvem';
                    btn.title = customMsg || 'Erro ao conectar no Google Sheets. Clique para verificar.';
                } else {
                    btn.classList.add('synced');
                    txt.textContent = cloudCfg.autoSync ? 'Nuvem Auto' : 'Nuvem OK';
                    btn.title = (customMsg || lastStr) + ' · Clique para gerenciar';
                }
            }
            if (cmBadge && cmLast) {
                if (!cloudCfg.url || state === 'off') {
                    cmBadge.className = 'status-chip taupe';
                    cmBadge.textContent = 'Desconectado';
                    cmLast.textContent = 'Cole a URL do Apps Script abaixo para ativar';
                } else if (state === 'syncing') {
                    cmBadge.className = 'status-chip steel';
                    cmBadge.textContent = 'Sincronizando...';
                    cmLast.textContent = customMsg || 'Comunicando com Google Sheets...';
                } else if (state === 'error') {
                    cmBadge.className = 'status-chip coral';
                    cmBadge.textContent = 'Erro de conexão';
                    cmLast.textContent = customMsg || 'Verifique a URL /exec e a permissão "Qualquer pessoa"';
                } else {
                    cmBadge.className = 'status-chip lime';
                    cmBadge.textContent = cloudCfg.autoSync ? 'Conectado · Auto' : 'Conectado · Manual';
                    cmLast.textContent = customMsg || lastStr;
                }
            }
        }

        function buildCloudSnapshot() {
            DB.activeMonth = activeMonth;
            DB.stageOverrides = stageOverrides;
            DB.notesMap = notesMap;
            DB.userEdited = true;
            const extraLS = {};
            try {
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (k && /^alvorada_/i.test(k) && ![LS_KEY, ORG_LS_KEY, ESC_ANNUAL_LS_KEY, MERC_LS_KEY, ALLOC_LS_KEY, CLOUD_CFG_KEY].includes(k)) {
                        extraLS[k] = localStorage.getItem(k);
                    }
                }
            } catch (e) {}
            return {
                v: 2,
                ts: Date.now(),
                activeMonth,
                theme: document.documentElement.getAttribute('data-theme') || 'honda-light',
                db: DB,
                org: ORG,
                escalaYear: ESCALA_YEAR,
                merc: (typeof MERC !== 'undefined') ? MERC : null,
                allocMecs: (typeof ALLOC_MECS !== 'undefined') ? ALLOC_MECS : null,
                allocUnits: (typeof ALLOC_BASE !== 'undefined' && ALLOC_BASE) ? ALLOC_BASE.units : null,
                extraLS
            };
        }

        function scheduleCloudPush(reason) {
            if (!cloudReady || isApplyingCloudPull) return;
            if (!cloudCfg.url || !cloudCfg.autoSync) return;
            clearTimeout(cloudPushTimer);
            updateCloudStatusUI('syncing', `Salvando ${reason || 'dados'} na nuvem...`);
            cloudPushTimer = setTimeout(() => {
                window.cloudPush(true);
            }, 1500);
        }

        window.cloudPush = async function (silent) {
            if (!cloudCfg.url) {
                if (!silent) toast('Nuvem não configurada', 'Informe a URL do Google Apps Script primeiro.');
                return false;
            }
            if (cloudInFlight) return false;
            cloudInFlight = true;
            updateCloudStatusUI('syncing', 'Enviando dados para o Google Sheets...');
            try {
                const snap = buildCloudSnapshot();
                const res = await fetch(cloudCfg.url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({ token: cloudCfg.token || '', data: snap })
                });
                const json = await res.json();
                if (!json || !json.ok) throw new Error((json && json.error) || 'Resposta inválida da planilha');
                cloudCfg.lastSyncTs = Number(json.ts) || snap.ts;
                persistCloudConfig();
                updateCloudStatusUI('synced');
                if (!silent) toast('Salvo na nuvem!', 'Todos os dados foram gravados no Google Sheets.');
                return true;
            } catch (err) {
                console.error('Cloud push error:', err);
                updateCloudStatusUI('error', err.message || 'Falha ao salvar na nuvem');
                if (!silent) toast('Erro ao salvar na nuvem', err.message || 'Verifique a URL e a internet.');
                return false;
            } finally {
                cloudInFlight = false;
            }
        };

        window.cloudPull = async function (silent) {
            if (!cloudCfg.url) {
                if (!silent) toast('Nuvem não configurada', 'Informe a URL do Google Apps Script primeiro.');
                return false;
            }
            if (cloudInFlight) return false;
            cloudInFlight = true;
            if (!silent) updateCloudStatusUI('syncing', 'Buscando dados do Google Sheets...');
            try {
                const sep = cloudCfg.url.includes('?') ? '&' : '?';
                const fetchUrl = cloudCfg.url + sep + 't=' + Date.now() + (cloudCfg.token ? '&token=' + encodeURIComponent(cloudCfg.token) : '');
                const res = await fetch(fetchUrl, { method: 'GET' });
                const json = await res.json();
                if (!json || !json.ok) throw new Error((json && json.error) || 'Resposta inválida ao ler nuvem');

                if (json.empty || !json.data) {
                    updateCloudStatusUI('synced', 'Planilha vazia — pronta para receber o primeiro envio');
                    if (!silent) toast('Planilha vazia', 'Ainda não há dados salvos na nuvem. Clique em "Enviar Agora".');
                    return true;
                }

                const remoteTs = Number(json.ts) || Number(json.data.ts) || 0;
                const localDbTs = Number(DB && DB.ts) || 0;
                const embRawEl = document.getElementById('embeddedData');
                let embFloorTs = 0;
                try { embFloorTs = Number(JSON.parse(embRawEl ? embRawEl.textContent : '{}').ts) || 0; } catch (eTs) {}
                const newestLocalTs = Math.max(localDbTs, embFloorTs, Number(cloudCfg.lastSyncTs) || 0);
                if (remoteTs <= newestLocalTs) {
                    updateCloudStatusUI('synced', 'Base local mais recente preservada');
                    if (!silent) toast('Base local mais recente', 'Os dados embutidos/locais são mais novos que a nuvem e foram preservados. Use "Enviar Agora" para atualizar a nuvem.');
                    return true;
                }

                isApplyingCloudPull = true;
                try {
                    const d = json.data;
                    if (d.db && d.db.monthsDB) {
                        DB = d.db;
                        stageOverrides = sanitizeStageOverrides(DB.stageOverrides);
                        notesMap = DB.notesMap || {};
                        activeMonth = d.activeMonth || DB.activeMonth || activeMonth;
                        localStorage.setItem(LS_KEY, JSON.stringify(DB));
                        const ms = document.getElementById('monthSelect');
                        if (ms) ms.value = activeMonth;
                    }
                    if (d.org && typeof d.org === 'object') {
                        ORG = d.org;
                        localStorage.setItem(ORG_LS_KEY, JSON.stringify(ORG));
                    }
                    if (d.escalaYear && typeof d.escalaYear === 'object' && d.escalaYear['2026-01']) {
                        ESCALA_YEAR = d.escalaYear;
                        escActiveMonth = (activeMonth && ESCALA_YEAR[activeMonth]) ? activeMonth : '2026-11';
                        ESCALA = ESCALA_YEAR[escActiveMonth];
                        localStorage.setItem(ESC_ANNUAL_LS_KEY, JSON.stringify(ESCALA_YEAR));
                    }
                } finally {
                    isApplyingCloudPull = false;
                }

                cloudCfg.lastSyncTs = remoteTs || Date.now();
                persistCloudConfig();
                updateCloudStatusUI('synced');
                renderAll();
                if (!silent) toast('Sincronizado da nuvem!', 'Painel atualizado com a versão mais recente do Google Sheets.');
                return true;
            } catch (err) {
                console.error('Cloud pull error:', err);
                updateCloudStatusUI('error', err.message || 'Falha ao ler da nuvem');
                if (!silent) toast('Erro ao baixar da nuvem', err.message || 'Verifique a URL /exec.');
                return false;
            } finally {
                cloudInFlight = false;
            }
        };

        window.testCloudConnection = async function () {
            const urlVal = (document.getElementById('cmUrlInput')?.value || '').trim();
            const tokVal = (document.getElementById('cmTokenInput')?.value || '').trim();
            if (!urlVal || !/^https?:\/\//i.test(urlVal)) {
                toast('URL inválida', 'Cole a URL completa do App da Web (https://script.google.com/macros/s/.../exec).');
                return;
            }
            updateCloudStatusUI('syncing', 'Testando conexão com Google Sheets...');
            try {
                const sep = urlVal.includes('?') ? '&' : '?';
                const pingUrl = urlVal + sep + 'action=ping&t=' + Date.now() + (tokVal ? '&token=' + encodeURIComponent(tokVal) : '');
                const res = await fetch(pingUrl, { method: 'GET' });
                const json = await res.json();
                if (!json || !json.ok) throw new Error((json && json.error) || 'Conexão recusada');
                updateCloudStatusUI('synced', 'Conexão OK com Google Sheets!');
                toast('Conexão aprovada!', 'Google Apps Script respondeu normalmente. Clique em "Salvar e Conectar".');
            } catch (err) {
                updateCloudStatusUI('error', err.message || 'Não foi possível conectar');
                toast('Falha no teste', 'Confira se implantou como App da Web com acesso "Qualquer pessoa".');
            }
        };

        window.openCloudSyncModal = function () {
            document.getElementById('cmUrlInput').value = cloudCfg.url || '';
            document.getElementById('cmTokenInput').value = cloudCfg.token || '';
            document.getElementById('cmAutoSyncChk').checked = cloudCfg.autoSync !== false;
            updateCloudStatusUI(cloudCfg.url ? 'synced' : 'off');
            document.getElementById('cloudSyncModal').classList.add('open');
        };

        window.closeCloudSyncModal = function () {
            document.getElementById('cloudSyncModal').classList.remove('open');
        };

        window.saveCloudConfig = async function () {
            const urlVal = (document.getElementById('cmUrlInput')?.value || '').trim();
            const tokVal = (document.getElementById('cmTokenInput')?.value || '').trim();
            const autoVal = Boolean(document.getElementById('cmAutoSyncChk')?.checked);
            if (!urlVal || !/^https?:\/\//i.test(urlVal)) {
                toast('URL obrigatória', 'Cole a URL terminada em /exec do Google Apps Script.');
                return;
            }
            if (!tokVal || tokVal.length < 6) {
                toast('Token obrigatório', 'Defina um token de segurança (mínimo 6 caracteres) igual ao SECRET_TOKEN do script.', true);
                return;
            }
            cloudCfg.url = urlVal;
            cloudCfg.token = tokVal;
            cloudCfg.autoSync = autoVal;
            cloudCfg.disconnected = false;
            persistCloudConfig();
            startCloudPolling();
            // Tenta puxar se houver dados na nuvem; se estiver vazia, já envia os dados atuais
            const sep = urlVal.includes('?') ? '&' : '?';
            try {
                updateCloudStatusUI('syncing', 'Conectando ao Google Sheets...');
                const res = await fetch(urlVal + sep + 't=' + Date.now() + (tokVal ? '&token=' + encodeURIComponent(tokVal) : ''));
                const json = await res.json();
                if (json && json.ok && json.empty) {
                    await window.cloudPush(false);
                } else if (json && json.ok && json.data) {
                    await window.cloudPull(false);
                } else {
                    throw new Error((json && json.error) || 'Resposta inválida');
                }
                closeCloudSyncModal();
            } catch (err) {
                updateCloudStatusUI('error', err.message || 'Erro ao conectar');
                toast('Configuração salva com alerta', 'Não foi possível sincronizar agora: ' + (err.message || 'verifique a URL'));
            }
        };

        window.disconnectCloudSync = function () {
            if (!confirm('Desconectar a sincronização em nuvem neste navegador? Os dados locais continuam salvos.')) return;
            cloudCfg = { url: '', token: '', autoSync: true, lastSyncTs: 0, disconnected: true };
            persistCloudConfig();
            if (cloudPollTimer) { clearInterval(cloudPollTimer); cloudPollTimer = null; }
            updateCloudStatusUI('off');
            closeCloudSyncModal();
            toast('Nuvem desconectada', 'O painel voltou para salvamento local apenas.');
        };

        window.copyAppsScriptCode = async function () {
            const codeEl = document.getElementById('embeddedAppsScript');
            const code = codeEl ? codeEl.textContent : '';
            if (!code) return;
            try {
                await navigator.clipboard.writeText(code);
                toast('Script copiado!', 'Cole em Extensões → Apps Script na sua planilha do Google Sheets.');
            } catch (e) {
                const ta = document.createElement('textarea');
                ta.value = code;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                toast('Script copiado!', 'Cole em Extensões → Apps Script na sua planilha do Google Sheets.');
            }
        };

        function startCloudPolling() {
            if (cloudPollTimer) clearInterval(cloudPollTimer);
            if (!cloudCfg.url || !cloudCfg.autoSync) return;
            cloudPollTimer = setInterval(() => {
                if (document.hidden || hasAnyModalOpen() || cloudInFlight) return;
                const activeTag = document.activeElement ? document.activeElement.tagName : '';
                if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
                window.cloudPull(true);
            }, 60000);
        }
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && cloudReady && cloudCfg.url && cloudCfg.autoSync && !cloudInFlight && !hasAnyModalOpen()) {
                window.cloudPull(true);
            }
        });


        // ==================== 12. VENDA DE MERCADORIAS (MULTI-SELEÇÃO PAVS + ITENS · MENSAL / DIÁRIO) ====================
        const MERC_LS_KEY = 'alvorada_mercadorias_v1';
        let MERC = [];
        let mercSelected = new Set();
        let mercSelectedPavs = new Set();
        let mercPavsInitialized = false;
        let mercPeriod = 'mensal'; // 'mensal' | 'diario'
        let editingMercId = null;

        function loadMercadorias() {
            const raw = JSON.parse(document.getElementById('embeddedMercadorias').textContent);
            try {
                const saved = JSON.parse(localStorage.getItem(MERC_LS_KEY) || 'null');
                if (Array.isArray(saved) && saved.length > 0) {
                    MERC = saved;
                    mercSelected = new Set(MERC.map(x => x.id));
                    return;
                }
            } catch (e) {}
            MERC = JSON.parse(JSON.stringify(raw));
            mercSelected = new Set(MERC.map(x => x.id));
        }

        function saveMercadorias() {
            try { localStorage.setItem(MERC_LS_KEY, JSON.stringify(MERC)); } catch (e) {}
            scheduleVaultPersist('Mercadorias');
            scheduleCloudPush('Mercadorias');
        }

        function shortMercLabel(nome, existingShort) {
            if (existingShort && existingShort.trim()) return existingShort.trim().toUpperCase();
            const clean = String(nome || '').trim().toUpperCase();
            return clean.length > 15 ? clean.slice(0, 14).trim() + '.' : clean;
        }

        function shortPavLabel(loja) {
            return String(loja || '')
                .replace('CIDADE OPERARIA', 'CID. OPER.')
                .replace('ANJO DA GUARDA', 'ANJO G.')
                .replace('JARDIM AMÉRICA', 'JD. AMÉR.');
        }

        window.setMercPeriod = function (p) {
            mercPeriod = p === 'diario' ? 'diario' : 'mensal';
            document.querySelectorAll('#mercPeriodPills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-mp') === mercPeriod));
            renderMercadorias();
            triggerFluidMotion(document.getElementById('view-mercadorias'));
        };

        window.toggleMercPav = function (loja) {
            if (mercSelectedPavs.has(loja)) mercSelectedPavs.delete(loja);
            else mercSelectedPavs.add(loja);
            renderMercadorias();
            triggerFluidMotion(document.getElementById('view-mercadorias'));
        };

        window.selectAllMercPavs = function () {
            getProcessed().rows.forEach(r => mercSelectedPavs.add(r.loja));
            renderMercadorias();
            triggerFluidMotion(document.getElementById('view-mercadorias'));
        };

        window.clearMercPavs = function () {
            mercSelectedPavs.clear();
            renderMercadorias();
        };

        window.toggleMercItem = function (id) {
            if (mercSelected.has(id)) mercSelected.delete(id);
            else mercSelected.add(id);
            renderMercadorias();
        };

        window.selectAllMercItems = function () {
            getFilteredMercList().forEach(m => mercSelected.add(m.id));
            renderMercadorias();
        };

        window.clearMercItems = function () {
            mercSelected.clear();
            renderMercadorias();
        };

        function getFilteredMercList() {
            const q = normHeaderStr(document.getElementById('mercSearchInput')?.value || '');
            const cat = document.getElementById('mercCatFilter')?.value || 'ALL';
            return [...MERC]
                .filter(m => {
                    if (cat !== 'ALL' && m.categoria !== cat) return false;
                    if (q) {
                        const hay = normHeaderStr([m.nome, m.codigo, m.categoria, m.short].join(' '));
                        if (!hay.includes(q)) return false;
                    }
                    return true;
                })
                .sort((a, b) => (Number(b.vendas) || 0) - (Number(a.vendas) || 0));
        }

        function getMercPavWeights() {
            const { rows, sum } = getProcessed();
            const totP = sum.rp > 0 ? sum.rp : 1;
            const totMP = sum.mp > 0 ? sum.mp : 1;
            return rows.map(r => ({
                loja: r.loja,
                realShare: sum.rp > 0 ? (r.realPecas / totP) : (1 / Math.max(1, rows.length)),
                metaShare: sum.mp > 0 ? (r.metaPecas / totMP) : (1 / Math.max(1, rows.length))
            }));
        }

        function getMercItemForSinglePav(m, pavName, weights) {
            if (m.byPav && m.byPav[pavName]) {
                return {
                    qtd: Number(m.byPav[pavName].qtd) || 0,
                    vendas: Number(m.byPav[pavName].vendas) || 0,
                    meta: Number(m.byPav[pavName].meta) || 0
                };
            }
            const w = weights.find(x => x.loja === pavName) || { realShare: 0, metaShare: 0 };
            const seed = ((m.id * 17 + pavName.length * 13) % 11) - 5;
            const factor = Math.max(0.02, w.realShare * (1 + seed * 0.01));
            return {
                qtd: Math.max(0, Math.round((Number(m.qtd) || 0) * factor)),
                vendas: Math.max(0, (Number(m.vendas) || 0) * w.realShare),
                meta: Math.max(0, (Number(m.meta) || 0) * w.metaShare)
            };
        }

        function getMercItemForPavSet(m, pavList, allRowsCount, weights) {
            if (!pavList.length) return { qtd: 0, vendas: 0, meta: 0 };
            if (pavList.length === allRowsCount && !m.byPav) {
                return { qtd: Number(m.qtd) || 0, vendas: Number(m.vendas) || 0, meta: Number(m.meta) || 0 };
            }
            return pavList.reduce((acc, pavName) => {
                const one = getMercItemForSinglePav(m, pavName, weights);
                acc.qtd += one.qtd;
                acc.vendas += one.vendas;
                acc.meta += one.meta;
                return acc;
            }, { qtd: 0, vendas: 0, meta: 0 });
        }

        window.renderMercadorias = function () {
            const { rows, dd, dt } = getProcessed();
            const isDaily = mercPeriod === 'diario';
            const divReal = isDaily ? dd : 1;
            const divMeta = isDaily ? dt : 1;
            const weights = getMercPavWeights();

            // Inicializa todos os PAVs selecionados na primeira carga
            if (!mercPavsInitialized) {
                rows.forEach(r => mercSelectedPavs.add(r.loja));
                mercPavsInitialized = true;
            }
            const activePavList = rows.map(r => r.loja).filter(l => mercSelectedPavs.has(l));

            // Popular seletor de categorias
            const catSel = document.getElementById('mercCatFilter');
            if (catSel) {
                const prev = catSel.value || 'ALL';
                const cats = Array.from(new Set(MERC.map(m => m.categoria).filter(Boolean))).sort();
                const key = cats.join('|');
                if (catSel.dataset.catsKey !== key) {
                    catSel.innerHTML = '<option value="ALL">Todas as Categorias</option>' +
                        cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
                    catSel.dataset.catsKey = key;
                    if (Array.from(catSel.options).some(o => o.value === prev)) catSel.value = prev;
                }
            }

            const visibleList = getFilteredMercList();
            const selItems = visibleList.filter(m => mercSelected.has(m.id));
            const periodTag = isDaily ? 'DIÁRIO' : 'MENSAL';
            const pavSummaryTag = activePavList.length === rows.length
                ? `TODOS OS ${rows.length} PAVS`
                : (activePavList.length === 1 ? activePavList[0] : `${activePavList.length} PAV(s)`);

            // Contadores dos seletores
            const pavCntEl = document.getElementById('mercPavCountTag');
            if (pavCntEl) pavCntEl.textContent = `${activePavList.length} de ${rows.length}`;
            const itemCntEl = document.getElementById('mercItemCountTag');
            if (itemCntEl) itemCntEl.textContent = `${selItems.length} de ${visibleList.length}`;

            // Render Bloco 1: Pílulas de PAVs (com % atingimento nos itens selecionados)
            const pavPillsWrap = document.getElementById('mercPavPillsWrap');
            if (pavPillsWrap) {
                pavPillsWrap.innerHTML = rows.map(r => {
                    const on = mercSelectedPavs.has(r.loja);
                    let pV = 0, pM = 0;
                    selItems.forEach(m => {
                        const rv = getMercItemForSinglePav(m, r.loja, weights);
                        pV += rv.vendas / divReal;
                        pM += rv.meta / divMeta;
                    });
                    const pPct = selItems.length ? pct(pV, pM) : r.atingTotal;
                    return `<button type="button" class="comp-pill ${on ? 'on' : ''}" onclick="toggleMercPav('${esc(r.loja)}')" title="${esc(r.loja)}">
                        <span>${esc(shortPavLabel(r.loja))}</span>
                        <small class="tnum" style="opacity:0.85;">${fmtPct(pPct)}</small>
                    </button>`;
                }).join('');
            }

            // Render Bloco 2: Pílulas de Mercadorias / Itens (com % atingimento nos PAVs selecionados)
            const pillsWrap = document.getElementById('mercPillsWrap');
            if (pillsWrap) {
                pillsWrap.innerHTML = visibleList.length ? visibleList.map(m => {
                    const on = mercSelected.has(m.id);
                    const vals = getMercItemForPavSet(m, activePavList, rows.length, weights);
                    const p = pct(vals.vendas / divReal, vals.meta / divMeta);
                    return `<button type="button" class="comp-pill ${on ? 'on' : ''}" onclick="toggleMercItem(${m.id})" title="${esc(m.nome)}">
                        <span>${esc(shortMercLabel(m.nome, m.short))}</span>
                        <small class="tnum" style="opacity:0.85;">${fmtPct(p)}</small>
                    </button>`;
                }).join('') : `<div style="font-size:12px;color:var(--text-3);padding:8px;">Nenhuma mercadoria encontrada com o filtro atual.</div>`;
            }

            const pBadge = document.getElementById('mercPeriodBadge');
            if (pBadge) pBadge.textContent = `VISÃO ${periodTag} · ${pavSummaryTag}`;
            const thQ = document.getElementById('mercThQtd');
            if (thQ) thQ.textContent = isDaily ? 'Qtd./Dia' : 'Qtd.';
            const thV = document.getElementById('mercThVendas');
            if (thV) thV.textContent = isDaily ? 'Vendas / Dia' : 'Vendas Total';
            const thM = document.getElementById('mercThMeta');
            if (thM) thM.textContent = isDaily ? 'Meta / Dia' : 'Meta Total';

            // Cálculo dos itens selecionados nos PAVs selecionados
            let totVendas = 0, totMeta = 0, totQtd = 0, totLucro = 0;
            const selRows = selItems.map(m => {
                const rawV = getMercItemForPavSet(m, activePavList, rows.length, weights);
                const v = rawV.vendas / divReal;
                const mt = rawV.meta / divMeta;
                const q = rawV.qtd / divReal;
                const mg = Number(m.margem) || 0;
                const luc = v * (mg / 100);
                totVendas += v; totMeta += mt; totQtd += q; totLucro += luc;
                return { m, v, mt, q, mg, luc, rawV };
            }).sort((a, b) => b.v - a.v);

            const totPct    = pct(totVendas, totMeta);
            const totMargem = totVendas > 0 ? (totLucro * 100) / totVendas : 0;
            const totTicket = totQtd > 0 ? totVendas / totQtd : 0;
            const totGap    = Math.max(0, totMeta - totVendas);

            const kpiV = document.getElementById('mercKpiVendas');
            if (kpiV) kpiV.textContent = fmtBRL(totVendas) + (isDaily ? '/d' : '');
            const kpiP = document.getElementById('mercKpiPct');
            if (kpiP) kpiP.textContent = fmtPct(totPct);
            const kpiVL = document.getElementById('mercKpiVendasLbl');
            if (kpiVL) kpiVL.textContent = `Vendas (${isDaily ? 'Diário' : 'Mensal'} · ${activePavList.length} PAV(s) × ${selItems.length} item(ns))`;
            const kpiQ = document.getElementById('mercKpiQtd');
            if (kpiQ) kpiQ.textContent = (isDaily ? totQtd.toFixed(1).replace('.', ',') : Math.round(totQtd).toLocaleString('pt-BR')) + (isDaily ? ' un./d' : ' un.');
            const kpiQL = document.getElementById('mercKpiQtdLbl');
            if (kpiQL) kpiQL.textContent = `Quantidade vendida (${isDaily ? 'Diário' : 'Mensal'})`;
            const kpiL = document.getElementById('mercKpiLucro');
            if (kpiL) kpiL.textContent = fmtBRL0(totLucro) + (isDaily ? '/d' : '');

            const subEl = document.getElementById('mercSub');
            if (subEl) subEl.textContent = `${selItems.length} mercadoria(s) em ${activePavList.length} PAV(s) · ${isDaily ? `Média diária (${dd} dias úteis decorridos de ${dt})` : `Acumulado mensal (${getMonthLabel(activeMonth)})`} · Clique na linha para editar`;

            const emptyMsg = !activePavList.length
                ? 'Selecione pelo menos 1 PAV acima para visualizar os dados.'
                : 'Selecione pelo menos 1 mercadoria acima para visualizar os dados.';

            const tbody = document.getElementById('mercTableBody');
            if (tbody) {
                tbody.innerHTML = (selRows.length && activePavList.length) ? selRows.map(({ m, v, mt, q, mg, luc, rawV }) => {
                    const p = pct(v, mt);
                    const gap = Math.max(0, mt - v);
                    const tk = q > 0 ? v / q : 0;
                    const medDia = rawV.vendas / dd;
                    const chipCls = p >= 50 ? 'lime' : (p >= 30 ? 'steel' : 'coral');
                    const chipTxt = p >= 100 ? 'Meta Batida' : (p >= 50 ? 'Acima de 50%' : (p >= 30 ? '30% até 49%' : 'Abaixo de 30%'));
                    const qTxt = isDaily ? q.toFixed(1).replace('.', ',') : Math.round(q).toLocaleString('pt-BR');
                    return `<tr onclick="openMercModal(${m.id})">
                        <td>
                            <strong>${esc(m.nome)}</strong>
                            <span class="merc-code-sub">${esc(m.codigo || 'SEM CÓD.')} · ${esc(m.categoria || 'Geral')}</span>
                        </td>
                        <td style="text-align:center;"><span class="unit-team-pill">${qTxt}</span></td>
                        <td style="text-align:right;font-weight:800;color:var(--lime);">${fmtBRL(v)}</td>
                        <td style="text-align:right;">${fmtBRL0(mt)}</td>
                        <td style="text-align:center;font-weight:800;">${fmtPct(p)}</td>
                        <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL(tk)}</td>
                        <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL0(luc)} <small style="opacity:0.8;">(${fmtPct(mg)})</small></td>
                        <td style="text-align:right;font-weight:700;">${fmtBRL0(gap)}</td>
                        <td style="text-align:right;">${fmtBRL0(medDia)}/d</td>
                        <td style="text-align:center;"><span class="status-chip ${chipCls}">${chipTxt}</span></td>
                    </tr>`;
                }).join('') : `<tr><td colspan="10" style="text-align:center;padding:24px;color:var(--text-3);">${emptyMsg}</td></tr>`;
            }

            const tfoot = document.getElementById('mercTableFoot');
            if (tfoot) {
                const qTotTxt = isDaily ? totQtd.toFixed(1).replace('.', ',') : Math.round(totQtd).toLocaleString('pt-BR');
                const totMedDia = selRows.reduce((a, x) => a + (x.rawV.vendas / dd), 0);
                tfoot.innerHTML = (selRows.length && activePavList.length) ? `<tr>
                    <td>TOTAL SELECIONADO (${selRows.length} item(ns) · ${activePavList.length} PAV(s))</td>
                    <td style="text-align:center;">${qTotTxt}</td>
                    <td style="text-align:right;color:var(--lime);">${fmtBRL(totVendas)}</td>
                    <td style="text-align:right;">${fmtBRL0(totMeta)}</td>
                    <td style="text-align:center;">${fmtPct(totPct)}</td>
                    <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL(totTicket)}</td>
                    <td style="text-align:right;color:var(--kpi-pecas);">${fmtBRL0(totLucro)} (${fmtPct(totMargem)})</td>
                    <td style="text-align:right;">${fmtBRL0(totGap)}</td>
                    <td style="text-align:right;">${fmtBRL0(totMedDia)}/d</td>
                    <td style="text-align:center;">—</td>
                </tr>` : '';
            }

            // ---- CARD 2: COMPARATIVO VISUAL ENTRE OS PAVs SELECIONADOS ----
            const pavCompBadge = document.getElementById('mercPavCompBadge');
            if (pavCompBadge) pavCompBadge.textContent = `${periodTag} · ${activePavList.length} PAV(s) × ${selItems.length} item(ns)`;
            const pavThQ = document.getElementById('mercPavThQtd');
            if (pavThQ) pavThQ.textContent = isDaily ? 'Qtd./Dia' : 'Qtd.';
            const pavThV = document.getElementById('mercPavThVal');
            if (pavThV) pavThV.textContent = isDaily ? 'Vendas / Dia' : 'Vendas';

            const pavAgg = activePavList.map(loja => {
                let pV = 0, pM = 0, pQ = 0;
                selItems.forEach(m => {
                    const rv = getMercItemForSinglePav(m, loja, weights);
                    pV += rv.vendas / divReal;
                    pM += rv.meta / divMeta;
                    pQ += rv.qtd / divReal;
                });
                return { loja, vendas: pV, meta: pM, qtd: pQ, ating: pct(pV, pM) };
            }).sort((a, b) => b.vendas - a.vendas);

            const sumPavV = pavAgg.reduce((a, x) => a + x.vendas, 0);
            const sumPavM = pavAgg.reduce((a, x) => a + x.meta, 0);
            const sumPavQ = pavAgg.reduce((a, x) => a + x.qtd, 0);
            const maxPavV = Math.max(1, ...pavAgg.map(x => x.vendas));
            const pacePct = Math.min(98, Math.max(4, (dd * 100) / dt));

            const hasBoth = selItems.length > 0 && pavAgg.length > 0;

            const pavBarsWrap = document.getElementById('mercPavBarsWrap');
            if (pavBarsWrap) {
                pavBarsWrap.innerHTML = hasBoth ? pavAgg.map((p, idx) => {
                    const tone = p.ating >= 50 ? 'good' : (p.ating >= 30 ? 'steel' : 'low');
                    const share = pct(p.vendas, sumPavV);
                    const qStr = isDaily ? p.qtd.toFixed(1).replace('.', ',') + ' un./d' : Math.round(p.qtd).toLocaleString('pt-BR') + ' un.';
                    return renderPillBarItem({
                        rankText: `${idx + 1}º`,
                        title: p.loja,
                        statusText: `${fmtPct(p.ating)} · ${Math.round(share)}%`,
                        tone,
                        valMain: fmtBRL0(p.vendas) + (isDaily ? '/d' : ''),
                        valRef: `meta ${fmtBRL0(p.meta)}`,
                        pctWidth: pct(p.vendas, maxPavV),
                        tickPct: isDaily ? null : pacePct,
                        footLeft: `${qStr} · Falta ${fmtBRL0(Math.max(0, p.meta - p.vendas))}`,
                        footRight: 'Remover PAV ×',
                        onclick: `toggleMercPav('${esc(p.loja)}')`,
                        delayIdx: idx
                    });
                }).join('') : `<div style="font-size:12px;color:var(--text-3);padding:20px;text-align:center;">${emptyMsg}</div>`;
            }

            const pavTbody = document.getElementById('mercPavTableBody');
            if (pavTbody) {
                pavTbody.innerHTML = hasBoth ? pavAgg.map((p, idx) => {
                    const share = pct(p.vendas, sumPavV);
                    const qStr = isDaily ? p.qtd.toFixed(1).replace('.', ',') : Math.round(p.qtd).toLocaleString('pt-BR');
                    return `<tr onclick="toggleMercPav('${esc(p.loja)}')" title="Clique para remover ${esc(p.loja)} da comparação">
                        <td><strong style="color:var(--text-3);margin-right:6px;">${idx + 1}º</strong><strong>${esc(p.loja)}</strong></td>
                        <td style="text-align:center;">${qStr}</td>
                        <td style="text-align:right;font-weight:800;color:var(--lime);">${fmtBRL0(p.vendas)}${isDaily ? '/d' : ''}</td>
                        <td style="text-align:right;color:var(--text-2);">${fmtBRL0(p.meta)}</td>
                        <td style="text-align:center;font-weight:800;">${fmtPct(p.ating)}</td>
                        <td style="text-align:center;"><span class="status-chip ${p.ating >= 50 ? 'lime' : (p.ating >= 30 ? 'steel' : 'coral')}">${fmtPct(share)}</span></td>
                    </tr>`;
                }).join('') : `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-3);">${emptyMsg}</td></tr>`;
            }

            const pavTfoot = document.getElementById('mercPavTableFoot');
            if (pavTfoot) {
                const qSumStr = isDaily ? sumPavQ.toFixed(1).replace('.', ',') : Math.round(sumPavQ).toLocaleString('pt-BR');
                pavTfoot.innerHTML = hasBoth ? `<tr>
                    <td>TOTAL (${pavAgg.length} PAV(s))</td>
                    <td style="text-align:center;">${qSumStr}</td>
                    <td style="text-align:right;color:var(--lime);">${fmtBRL0(sumPavV)}${isDaily ? '/d' : ''}</td>
                    <td style="text-align:right;">${fmtBRL0(sumPavM)}</td>
                    <td style="text-align:center;">${fmtPct(pct(sumPavV, sumPavM))}</td>
                    <td style="text-align:center;">100%</td>
                </tr>` : '';
            }
        };

        window.openMercModal = function (id) {
            editingMercId = id;
            const item = id ? MERC.find(x => x.id === id) : null;
            document.getElementById('mmCodigo').value = item ? (item.codigo || '') : '';
            document.getElementById('mmNome').value = item ? (item.nome || '') : '';
            const catSel = document.getElementById('mmCategoria');
            if (item && item.categoria && !Array.from(catSel.options).some(o => o.value === item.categoria)) {
                const o = document.createElement('option');
                o.value = item.categoria; o.textContent = item.categoria;
                catSel.appendChild(o);
            }
            catSel.value = item ? (item.categoria || 'Transmissão') : 'Transmissão';
            document.getElementById('mmQtd').value = item ? (item.qtd || 0) : 0;
            document.getElementById('mmMargem').value = item ? (item.margem || 35) : 35;
            document.getElementById('mmVendas').value = fmtBRL(item ? (item.vendas || 0) : 0);
            document.getElementById('mmMeta').value = fmtBRL(item ? (item.meta || 10000) : 10000);
            document.getElementById('mmDeleteBtn').style.display = item ? 'inline-flex' : 'none';
            document.getElementById('mercModal').classList.add('open');
        };

        window.closeMercModal = function () {
            document.getElementById('mercModal').classList.remove('open');
            editingMercId = null;
        };

        window.saveMercModal = function () {
            const nome = (document.getElementById('mmNome').value || '').trim().toUpperCase();
            if (!nome) { toast('Atenção', 'Informe o nome da mercadoria.'); return; }
            const payload = {
                codigo: (document.getElementById('mmCodigo').value || '').trim().toUpperCase(),
                nome,
                short: shortMercLabel(nome, ''),
                categoria: document.getElementById('mmCategoria').value || 'Geral',
                qtd: Math.max(0, parseInt(document.getElementById('mmQtd').value, 10) || 0),
                margem: Math.max(0, Math.min(100, Number(document.getElementById('mmMargem').value) || 0)),
                vendas: Math.max(0, Math.round(parseNum(document.getElementById('mmVendas').value) * 100) / 100),
                meta: Math.max(0, Math.round(parseNum(document.getElementById('mmMeta').value) * 100) / 100)
            };
            if (editingMercId) {
                const idx = MERC.findIndex(x => x.id === editingMercId);
                if (idx >= 0) MERC[idx] = { ...MERC[idx], ...payload };
                toast('Mercadoria atualizada', nome);
            } else {
                const nextId = MERC.reduce((m, x) => Math.max(m, x.id), 0) + 1;
                MERC.push({ id: nextId, ...payload });
                mercSelected.add(nextId);
                toast('Mercadoria adicionada', nome);
            }
            saveMercadorias();
            closeMercModal();
            renderMercadorias();
        };

        window.deleteMercModal = function () {
            if (!editingMercId) return;
            const it = MERC.find(x => x.id === editingMercId);
            if (!it || !confirm(`Remover "${it.nome}" da lista de mercadorias?`)) return;
            MERC = MERC.filter(x => x.id !== editingMercId);
            mercSelected.delete(editingMercId);
            saveMercadorias();
            closeMercModal();
            renderMercadorias();
            toast('Removida', `${it.nome} foi excluída.`);
        };

        window.handleMercExcelUpload = function (input) {
            const file = input.files && input.files[0];
            if (!file || typeof XLSX === 'undefined') return;
            const reader = new FileReader();
            reader.onload = function (e) {
                try {
                    const wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array' });
                    const ws = wb.Sheets[wb.SheetNames[0]];
                    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                    let hIdx = -1;
                    for (let i = 0; i < Math.min(15, rows.length); i++) {
                        const joined = rows[i].map(normHeaderStr).join('|');
                        if (joined.includes('MERCADOR') || joined.includes('PRODUT') || joined.includes('DESCRIC') || joined.includes('ITEM') || joined.includes('PECA')) {
                            hIdx = i; break;
                        }
                    }
                    if (hIdx < 0) { toast('Planilha não reconhecida', 'Inclua colunas como Mercadoria/Produto, Qtd, Vendas e Meta (opcional: PAV/Loja).'); return; }
                    const hdrs = rows[hIdx].map(normHeaderStr);
                    const iNome = hdrs.findIndex(h => h.includes('MERCADOR') || h.includes('PRODUT') || h.includes('DESCRIC') || h.includes('ITEM') || h.includes('NOME'));
                    const iCod  = hdrs.findIndex(h => h.includes('COD') || h.includes('SKU') || h.includes('REF'));
                    const iCat  = hdrs.findIndex(h => h.includes('CATEG') || h.includes('GRUPO') || h.includes('LINHA'));
                    const iPav  = hdrs.findIndex(h => h.includes('PAV') || h.includes('LOJA') || h.includes('UNIDADE') || h.includes('EMPRESA') || h.includes('FILIAL'));
                    const iQtd  = hdrs.findIndex(h => h.includes('QTD') || h.includes('QUANT'));
                    const iVend = hdrs.findIndex(h => h.includes('VENDA') || h.includes('VALOR') || h.includes('REAL') || h.includes('FATUR') || h.includes('TOTAL'));
                    const iMeta = hdrs.findIndex(h => h.includes('META'));
                    const iMarg = hdrs.findIndex(h => h.includes('MARG'));
                    if (iNome < 0) { toast('Coluna de nome ausente', 'Não encontramos coluna de Mercadoria/Produto.'); return; }

                    const byName = new Map();
                    let idSeq = 1;
                    for (let r = hIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        const nm = String(row[iNome] || '').trim().toUpperCase();
                        if (!nm || nm.startsWith('TOTAL')) continue;
                        const v = iVend >= 0 ? parseNum(row[iVend]) : 0;
                        const mt = iMeta >= 0 ? parseNum(row[iMeta]) : Math.round(v * 1.15);
                        const q = iQtd >= 0 ? Math.round(parseNum(row[iQtd])) : 1;
                        const mg = iMarg >= 0 ? parseNum(row[iMarg]) : 35;
                        const pavRes = iPav >= 0 ? resolveStore(row[iPav]) : null;

                        if (!byName.has(nm)) {
                            byName.set(nm, {
                                id: idSeq++,
                                codigo: iCod >= 0 ? String(row[iCod] || '').trim().toUpperCase() : '',
                                nome: nm,
                                short: shortMercLabel(nm, ''),
                                categoria: iCat >= 0 && String(row[iCat] || '').trim() ? String(row[iCat]).trim() : 'Peças',
                                qtd: 0, vendas: 0, meta: 0, margem: Math.max(0, Math.min(100, mg)),
                                byPav: pavRes ? {} : undefined
                            });
                        }
                        const obj = byName.get(nm);
                        obj.qtd += Math.max(0, q);
                        obj.vendas += Math.max(0, v);
                        obj.meta += Math.max(0, mt);
                        if (pavRes) {
                            if (!obj.byPav) obj.byPav = {};
                            if (!obj.byPav[pavRes]) obj.byPav[pavRes] = { qtd: 0, vendas: 0, meta: 0 };
                            obj.byPav[pavRes].qtd += Math.max(0, q);
                            obj.byPav[pavRes].vendas += Math.max(0, v);
                            obj.byPav[pavRes].meta += Math.max(0, mt);
                        }
                    }
                    const imported = Array.from(byName.values());
                    if (!imported.length) { toast('Nenhum item lido', 'Verifique as linhas da planilha.'); return; }
                    MERC = imported;
                    mercSelected = new Set(MERC.map(x => x.id));
                    saveMercadorias();
                    renderMercadorias();
                    toast('Mercadorias importadas!', `${imported.length} item(ns) carregados de ${file.name}.`);
                } catch (err) {
                    toast('Erro ao importar', err.message || 'Não foi possível ler a planilha.');
                } finally {
                    input.value = '';
                }
            };
            reader.readAsArrayBuffer(file);
        };

        window.exportMercadoriasExcel = function () {
            if (typeof XLSX === 'undefined') return;
            const { rows, dd, dt } = getProcessed();
            const isDaily = mercPeriod === 'diario';
            const divReal = isDaily ? dd : 1;
            const divMeta = isDaily ? dt : 1;
            const weights = getMercPavWeights();
            const activePavList = rows.map(r => r.loja).filter(l => mercSelectedPavs.has(l));
            const pavList = activePavList.length ? activePavList : rows.map(r => r.loja);
            const sel = getFilteredMercList().filter(m => mercSelected.has(m.id));
            const list = sel.length ? sel : MERC;

            const aoa = [
                ['CÓDIGO', 'MERCADORIA / ITEM', 'CATEGORIA', isDaily ? 'QTD./DIA' : 'QTD. VENDIDA', isDaily ? 'VENDAS/DIA (R$)' : 'VENDAS TOTAL (R$)', isDaily ? 'META/DIA (R$)' : 'META TOTAL (R$)', '% META', 'MARGEM (%)'],
                ...list.map(m => {
                    const rv = getMercItemForPavSet(m, pavList, rows.length, weights);
                    const v = rv.vendas / divReal;
                    const mt = rv.meta / divMeta;
                    const q = rv.qtd / divReal;
                    return [m.codigo || '', m.nome, m.categoria || '', Number(q.toFixed(1)), Number(v.toFixed(2)), Number(mt.toFixed(2)), Number(pct(v, mt).toFixed(1)), Number(m.margem) || 0];
                })
            ];
            const aoaPav = [
                ['PAV / UNIDADE', isDaily ? 'QTD./DIA' : 'QTD.', isDaily ? 'VENDAS/DIA (R$)' : 'VENDAS (R$)', isDaily ? 'META/DIA (R$)' : 'META (R$)', '% META'],
                ...pavList.map(loja => {
                    let pV = 0, pM = 0, pQ = 0;
                    list.forEach(m => {
                        const rv = getMercItemForSinglePav(m, loja, weights);
                        pV += rv.vendas / divReal; pM += rv.meta / divMeta; pQ += rv.qtd / divReal;
                    });
                    return [loja, Number(pQ.toFixed(1)), Number(pV.toFixed(2)), Number(pM.toFixed(2)), Number(pct(pV, pM).toFixed(1))];
                })
            ];
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), 'Mercadorias');
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoaPav), 'Comparativo_PAVs');
            XLSX.writeFile(wb, `MERCADORIAS_${mercPeriod.toUpperCase()}_ALVORADA_${activeMonth}.xlsx`);
            toast('Exportado!', 'Planilha com os PAVs e mercadorias selecionadas baixada.');
        };


        // ==================== 13. DIMENSIONAMENTO & REALOCAÇÃO DE MECÂNICOS (KANBAN PIPELINE) ====================
        const ALLOC_LS_KEY = 'alvorada_alloc_mecs_v1';
        let ALLOC_BASE = null;
        let ALLOC_MECS = [];
        let allocPeriod = 'mensal'; // 'mensal' | 'trimestre'
        let draggedAllocMecId = null;
        let allocCompFrom = 'ARAÇAGY';
        let allocCompTo = 'MATRIZ';

        function loadAlocacao() {
            ALLOC_BASE = JSON.parse(document.getElementById('embeddedAlloc').textContent);
            try {
                const saved = JSON.parse(localStorage.getItem(ALLOC_LS_KEY) || 'null');
                if (Array.isArray(saved) && saved.length === ALLOC_BASE.mechanics.length) {
                    ALLOC_MECS = saved;
                    return;
                }
            } catch (e) {}
            ALLOC_MECS = JSON.parse(JSON.stringify(ALLOC_BASE.mechanics));
        }

        function saveAlocacao() {
            try { localStorage.setItem(ALLOC_LS_KEY, JSON.stringify(ALLOC_MECS)); } catch (e) {}
            scheduleVaultPersist('Alocação');
            scheduleCloudPush('Alocação');
        }

        window.setAllocPeriod = function (p) {
            allocPeriod = p === 'trimestre' ? 'trimestre' : 'mensal';
            document.querySelectorAll('#alPeriodPills button').forEach(b => b.classList.toggle('on', b.getAttribute('data-ap') === allocPeriod));
            renderAlocacao();
        };

        window.resetAllocationOriginal = function () {
            syncMasterOrganogramaToProject();
            renderAlocacao();
            toast('Quadro original restaurado', 'Mecânicos sincronizados 100% com o Organograma oficial.');
        };

        window.applyRecommendedAllocation = function () {
            // Simulação recomendada baseada nos dados reais 01/09-30/11/2026:
            // 1) Pedro Augusto (ARAÇAGY -> MATRIZ) | 2) Leandro dos Santos (COHAB -> MATRIZ) | 3) Arnaldo (CIDADE OPERARIA -> MATRIZ)
            ALLOC_MECS = JSON.parse(JSON.stringify(ALLOC_BASE.mechanics));
            const move = (id, targetPav) => {
                const m = ALLOC_MECS.find(x => x.id === id);
                if (m) m.pav = targetPav;
            };
            move('m20', 'MATRIZ'); // Pedro Augusto: Araçagy (42% carga) -> Matriz (145% carga)
            move('m9',  'MATRIZ'); // Leandro dos Santos: Cohab (78% carga) -> Matriz
            move('m12', 'MATRIZ'); // Arnaldo: Cidade Operária (77% carga) -> Matriz
            saveAlocacao();
            renderAlocacao();
            toast('Realocação Ideal Simulada', '3 mecânicos realocados (Araçagy, Cohab e Cid. Operária → Matriz) equilibrando toda a rede.');
        };

        function computeAllocationAnalysis() {
            const units = ALLOC_BASE.units;
            const trimUnits = units.filter(u => u.hasTrimestre);

            // Benchmarks fixos da rede (8 unidades com print 01/09-30/11/2026)
            const totalOsMes = trimUnits.reduce((a, u) => a + u.osQtd / 3, 0);
            const totalOsValMes = trimUnits.reduce((a, u) => a + u.osTotal / 3, 0);
            const totalServMes = trimUnits.reduce((a, u) => a + u.osServ / 3, 0);
            const totalEqBase = ALLOC_BASE.mechanics
                .filter(m => m.status === 'ativo' && trimUnits.some(u => u.pav === m.origPav))
                .reduce((a, m) => a + m.peso, 0);

            const benchOsMes = totalOsMes / totalEqBase;         // ~107.8 OS/mês/mec
            const benchOsValMes = totalOsValMes / totalEqBase;   // ~R$ 30.570,80/mês/mec
            const benchServMes = totalServMes / totalEqBase;     // ~R$ 4.766,46/mês/mec

            const results = units.map(u => {
                const mecs = ALLOC_MECS.filter(m => m.pav === u.pav);
                const ativos = mecs.filter(m => m.status === 'ativo');
                const ferias = mecs.filter(m => m.status === 'ferias');
                const eqPeso = ativos.reduce((a, m) => a + m.peso, 0);
                const osMes = u.osQtd / 3;
                const osTotalMes = u.osTotal / 3;
                const servMes = u.osServ / 3;
                const mercLiqMes = u.mercLiq / 3;

                if (!u.hasTrimestre) {
                    return {
                        ...u, mecs, ativos, ferias, eqPeso, osMes: 0, osTotalMes: 0, servMes: 0, mercLiqMes: 0,
                        osPorMec: 0, osDiaPorMec: 0, fatOsPorMec: 0, servPorMec: 0,
                        cargaPct: 0, idealExato: 0, idealInt: ativos.length, saldo: 0,
                        statusKey: 'warn', statusLbl: 'Sem Print 3M',
                        motivo: 'Sem resumo trimestral (01/09–30/11) anexado. Mantém 3 mecânicos ativos + Paulimar (Férias) do organograma.'
                    };
                }

                const denom = eqPeso > 0 ? eqPeso : 0.01;
                const osPorMec = osMes / denom;
                const osDiaPorMec = osPorMec / 24;
                const fatOsPorMec = osTotalMes / denom;
                const servPorMec = servMes / denom;
                const idxOs = osPorMec / benchOsMes;
                const idxFat = fatOsPorMec / benchOsValMes;
                const cargaPct = eqPeso > 0 ? ((idxOs * 0.5 + idxFat * 0.5) * 100) : 999;

                const idealExato = (osMes / benchOsMes) * 0.5 + (osTotalMes / benchOsValMes) * 0.5;
                const idealInt = Math.max(1, Math.round(idealExato));
                const saldo = ativos.length - idealInt;

                let statusKey = 'ok', statusLbl = 'Equilibrado', motivo = '';
                const pctExp = u.osQtd > 0 ? Math.round((u.osExpresso * 100) / u.osQtd) : 0;

                if (eqPeso <= 0) {
                    statusKey = 'need'; statusLbl = 'Sem Mecânico!';
                    motivo = `Unidade sem nenhum mecânico ativo para atender ${Math.round(osMes)} O.S./mês (${fmtBRL0(osTotalMes)}/mês). Realocar urgente.`;
                } else if (cargaPct > 110) {
                    statusKey = 'need';
                    const falta = Math.max(1, idealInt - ativos.length);
                    statusLbl = idealInt > ativos.length ? `Adicionar +${falta}` : 'Alta Demanda O.S.';
                    if (u.pav === 'MATRIZ') {
                        motivo = `Sobrecarga severa (${Math.round(cargaPct)}%): cada mecânico entrega ${osPorMec.toFixed(0)} O.S./mês e ${fmtBRL0(fatOsPorMec)}/mês (+${Math.round(pct(fatOsPorMec - benchOsValMes, benchOsValMes))}% acima da rede), com ${u.osMecanica} O.S. pesadas de mecânica/seguradora.`;
                    } else {
                        motivo = `Alto giro de O.S. (${osPorMec.toFixed(0)} O.S./mês · ${osDiaPorMec.toFixed(1)}/dia, ${pctExp}% Expresso), porém M.O. de ${fmtBRL0(servPorMec)}/mês não paga 2º mecânico fixo. Garantir 1 titular fixo.`;
                    }
                } else if (cargaPct < 80 && ativos.length > 1) {
                    statusKey = 'give';
                    const sobra = Math.max(1, ativos.length - idealInt);
                    statusLbl = `Pode Ceder ${sobra}`;
                    motivo = `Folga operacional (${Math.round(cargaPct)}% de carga): média de ${osPorMec.toFixed(0)} O.S./mês (${osDiaPorMec.toFixed(1)}/dia) e ${fmtBRL0(fatOsPorMec)}/mês por mecânico (${pctExp}% Expresso). Opera bem com ${idealInt} mecânico(s).`;
                } else {
                    statusKey = 'ok';
                    statusLbl = 'Equilibrado';
                    motivo = `Operação saudável (${Math.round(cargaPct)}%): ${osPorMec.toFixed(0)} O.S./mês e ${fmtBRL0(fatOsPorMec)}/mês por mecânico (M.O. ${fmtBRL0(servPorMec)}/mês). Manter quadro atual.`;
                }

                return {
                    ...u, mecs, ativos, ferias, eqPeso, osMes, osTotalMes, servMes, mercLiqMes,
                    osPorMec, osDiaPorMec, fatOsPorMec, servPorMec,
                    cargaPct, idealExato, idealInt, saldo,
                    statusKey, statusLbl, motivo
                };
            });

            return { results, benchOsMes, benchOsValMes, benchServMes, totalEqBase };
        }

        window.renderAlocacao = function () {
            const { results, benchOsMes, benchOsValMes, benchServMes } = computeAllocationAnalysis();
            const isTrim = allocPeriod === 'trimestre';
            const mult = isTrim ? 3 : 1;
            const pTxt = isTrim ? '/3M' : '/mês';

            const trimRes = results.filter(r => r.hasTrimestre);
            const totEqAtivo = trimRes.reduce((a, r) => a + r.eqPeso, 0);
            const overList = trimRes.filter(r => r.statusKey === 'need');
            const giveList = trimRes.filter(r => r.statusKey === 'give');
            const movedCount = ALLOC_MECS.filter(m => m.pav !== m.origPav).length;

            document.getElementById('alKpiMecs').textContent = totEqAtivo.toFixed(1).replace('.', ',');
            document.getElementById('alKpiOver').textContent = `${overList.length} PAV(s)`;
            document.getElementById('alKpiGive').textContent = `${giveList.length} PAV(s)`;
            document.getElementById('alMovesBadge').textContent = `${movedCount} movimentação(ões) simulada(s)`;

            // 3 Cards de Diagnóstico Automático
            const recsEl = document.getElementById('alRecsGrid');
            if (recsEl) {
                const needTxt = overList.length
                    ? overList.map(r => `<strong>${esc(r.pav)}</strong> (${Math.round(r.cargaPct)}% carga · ${r.ativos.length}→${r.idealInt} mec.)`).join('<br>')
                    : 'Nenhuma unidade em sobrecarga neste cenário! Rede equilibrada.';
                const giveTxt = giveList.length
                    ? giveList.map(r => `<strong>${esc(r.pav)}</strong> (${Math.round(r.cargaPct)}% carga · pode ceder ${Math.max(1, r.ativos.length - r.idealInt)})`).join('<br>')
                    : 'Nenhuma unidade com ociosidade elevada neste cenário.';
                const benchTxt = `Média de equilíbrio da rede (8 PAVs): <strong>${benchOsMes.toFixed(0)} O.S./mês</strong> (${(benchOsMes / 24).toFixed(1)}/dia), <strong>${fmtBRL0(benchOsValMes)}/mês</strong> em O.S. e <strong>${fmtBRL0(benchServMes)}/mês</strong> de M.O. por mecânico.`;

                recsEl.innerHTML = `
                    <div class="alloc-rec-card need">
                        <div class="alloc-rec-title"><span><i class="fa-solid fa-fire" style="color:var(--coral);margin-right:5px;"></i>Onde falta mecânico</span><span class="status-chip coral">${overList.length}</span></div>
                        <div class="alloc-rec-body">${needTxt}</div>
                    </div>
                    <div class="alloc-rec-card give">
                        <div class="alloc-rec-title"><span><i class="fa-solid fa-people-arrows" style="color:var(--kpi-mo);margin-right:5px;"></i>De onde realocar</span><span class="status-chip steel">${giveList.length}</span></div>
                        <div class="alloc-rec-body">${giveTxt}</div>
                    </div>
                    <div class="alloc-rec-card ok">
                        <div class="alloc-rec-title"><span><i class="fa-solid fa-bullseye" style="color:var(--lime);margin-right:5px;"></i>Régua de Equilíbrio (100%)</span><span class="status-chip lime">Base 3M</span></div>
                        <div class="alloc-rec-body">${benchTxt}</div>
                    </div>
                `;
            }

            // Kanban Grid (ordenado por maior carga primeiro, Maiobão no final)
            const sortedCols = [...results].sort((a, b) => {
                if (!a.hasTrimestre) return 1;
                if (!b.hasTrimestre) return -1;
                return b.cargaPct - a.cargaPct;
            });

            document.getElementById('alKanbanGrid').innerHTML = sortedCols.map(r => {
                const chipCls = r.statusKey === 'need' ? 'coral' : (r.statusKey === 'give' ? 'steel' : (r.statusKey === 'warn' ? 'taupe' : 'lime'));
                const barCol = r.statusKey === 'need' ? 'var(--neg)' : (r.statusKey === 'give' ? 'var(--steel)' : 'var(--pos)');
                const barW = Math.min(100, (r.cargaPct / 150) * 100).toFixed(1);
                const tickLeft = ((100 / 150) * 100).toFixed(1); // 100% benchmark position on 0-150% scale

                const cardsHtml = r.mecs.length ? r.mecs.map(m => {
                    const isFerias = m.status === 'ferias';
                    const isMoved = m.pav !== m.origPav;
                    return `<div class="alloc-mec-card ${isMoved ? 'moved' : ''} ${isFerias ? 'ferias' : ''}"
                                 draggable="${isFerias ? 'false' : 'true'}"
                                 onclick="event.stopPropagation()"
                                 ondragstart="onAllocDragStart(event, '${m.id}')"
                                 ondragend="onAllocDragEnd(event)">
                        <div class="alloc-mec-left">
                            <div class="alloc-mec-av">${initials(m.nome)}</div>
                            <div style="min-width:0;">
                                <div class="alloc-mec-name">${esc(m.nome)}</div>
                                <div class="alloc-mec-role">${esc(m.cargo)}${m.peso === 0.5 ? ' (0,5 prod.)' : ''}</div>
                            </div>
                        </div>
                        ${isMoved ? `<span class="alloc-moved-tag">de ${esc(shortPavLabel(m.origPav))}</span>` : `<i class="fa-solid ${isFerias ? 'fa-umbrella-beach' : 'fa-grip-vertical'}" style="color:var(--text-3);font-size:11px;"></i>`}
                    </div>`;
                }).join('') : `<div style="font-size:11px;color:var(--kpi-pecas);text-align:center;padding:14px 8px;border:1px dashed rgba(223,107,66,0.5);border-radius:12px;">Arraste um mecânico para cá</div>`;

                return `<div class="alloc-col st-${r.statusKey}" data-pav="${esc(r.pav)}"
                             onclick="openAllocPavTechModal('${esc(r.pav)}')"
                             ondragover="onAllocDragOver(event)" ondragleave="onAllocDragLeave(event)" ondrop="onAllocDrop(event, '${esc(r.pav)}')">
                    <div class="alloc-col-head">
                        <div>
                            <div class="alloc-col-name">${esc(r.pav)}</div>
                            <div class="alloc-col-sub">Ativos: <strong style="color:var(--text-1);">${r.ativos.length}</strong>${r.hasTrimestre ? ` · Ideal: <strong style="color:var(--lime);">${r.idealInt}</strong>` : ''} · Cons.: ${esc(r.consultores)}</div>
                        </div>
                        <span class="status-chip ${chipCls}">${esc(r.statusLbl)}</span>
                    </div>

                    ${r.hasTrimestre ? `
                    <div class="alloc-metrics-box">
                        <div class="alloc-m-cell"><small>O.S. ${pTxt} (p/ Mec.)</small><strong>${Math.round(r.osMes * mult)} <span style="color:var(--text-3);font-weight:600;">(${r.osPorMec.toFixed(0)}/m)</span></strong></div>
                        <div class="alloc-m-cell"><small>Fat. O.S. / Mec.</small><strong style="color:var(--lime);">${fmtBRL0(r.fatOsPorMec * mult)}</strong></div>
                        <div class="alloc-m-cell"><small>M.O. / Mec.</small><strong style="color:var(--kpi-mo);">${fmtBRL0(r.servPorMec * mult)}</strong></div>
                        <div class="alloc-m-cell"><small>Mercadorias Líq.</small><strong style="color:var(--kpi-pecas);">${fmtBRL0(r.mercLiqMes * mult)}</strong></div>
                    </div>
                    <div class="alloc-load-wrap">
                        <div class="alloc-load-top">
                            <span style="color:var(--text-2);">Índice de Carga vs. Rede</span>
                            <span style="color:${barCol};">${r.cargaPct >= 999 ? 'SEM MEC.' : Math.round(r.cargaPct) + '%'}</span>
                        </div>
                        <div class="alloc-load-track">
                            <div class="alloc-load-fill" style="width:${barW}%;background:${barCol};"></div>
                            <div class="alloc-load-tick" style="left:${tickLeft}%;" title="100% = Média de equilíbrio da rede"></div>
                        </div>
                    </div>` : ''}

                    <div class="alloc-reason-box"><strong>Análise:</strong> ${esc(r.motivo)}</div>
                    <button type="button" class="alloc-tech-trigger" onclick="event.stopPropagation(); openAllocPavTechModal('${esc(r.pav)}')">
                        <span><i class="fa-solid fa-circle-info" style="margin-right:5px;"></i>Explicação Técnica &amp; Mecânico de Preferência</span>
                        <i class="fa-solid fa-chevron-right" style="font-size:9.5px;"></i>
                    </button>

                    <div class="alloc-mecs-list">${cardsHtml}</div>
                </div>`;
            }).join('');

            // Tabela Analítica Completa
            document.getElementById('alTableBody').innerHTML = sortedCols.map(r => {
                const chipCls = r.statusKey === 'need' ? 'coral' : (r.statusKey === 'give' ? 'steel' : (r.statusKey === 'warn' ? 'taupe' : 'lime'));
                const saldoTxt = !r.hasTrimestre ? '—' : (r.saldo > 0 ? `+${r.saldo} (sobra)` : (r.saldo < 0 ? `${r.saldo} (falta)` : '0 (ok)'));
                const saldoCol = r.saldo < 0 ? 'var(--kpi-warn)' : (r.saldo > 0 ? 'var(--kpi-mo)' : 'var(--kpi-good)');
                return `<tr onclick="openAllocPavTechModal('${esc(r.pav)}')" title="Clique para abrir a explicação técnica completa deste PAV">
                    <td><strong>${esc(r.pav)}</strong></td>
                    <td style="text-align:center;font-weight:800;">${r.ativos.length}${r.ferias.length ? ` <small style="color:var(--kpi-pecas);">(+${r.ferias.length} fér.)</small>` : ''}</td>
                    <td style="text-align:center;font-weight:800;color:var(--lime);">${r.hasTrimestre ? r.idealInt : '—'}</td>
                    <td style="text-align:center;font-weight:800;color:${saldoCol};">${saldoTxt}</td>
                    <td style="text-align:right;">${r.hasTrimestre ? Math.round(r.osMes * mult).toLocaleString('pt-BR') : '—'}</td>
                    <td style="text-align:right;font-weight:700;">${r.hasTrimestre ? r.osPorMec.toFixed(1).replace('.', ',') : '—'}</td>
                    <td style="text-align:right;font-weight:800;color:var(--lime);">${r.hasTrimestre ? fmtBRL0(r.fatOsPorMec * mult) : '—'}</td>
                    <td style="text-align:right;color:var(--kpi-mo);">${r.hasTrimestre ? fmtBRL0(r.servPorMec * mult) : '—'}</td>
                    <td style="text-align:center;font-weight:900;">${r.hasTrimestre ? (r.cargaPct >= 999 ? '∞' : Math.round(r.cargaPct) + '%') : '—'}</td>
                    <td style="text-align:center;"><span class="status-chip ${chipCls}">${esc(r.statusLbl)}</span></td>
                    <td style="white-space:normal;min-width:240px;font-size:11px;color:var(--text-2);line-height:1.35;">${esc(r.motivo)}</td>
                </tr>`;
            }).join('');

            const sumOs = trimRes.reduce((a, r) => a + r.osMes * mult, 0);
            const sumFatOs = trimRes.reduce((a, r) => a + r.osTotalMes * mult, 0);
            const sumServ = trimRes.reduce((a, r) => a + r.servMes * mult, 0);
            const sumAtivos = trimRes.reduce((a, r) => a + r.ativos.length, 0);
            const sumIdeal = trimRes.reduce((a, r) => a + r.idealInt, 0);
            document.getElementById('alTableFoot').innerHTML = `<tr>
                <td>TOTAL / MÉDIA REDE (8 PAVs Base)</td>
                <td style="text-align:center;">${sumAtivos}</td>
                <td style="text-align:center;color:var(--lime);">${sumIdeal}</td>
                <td style="text-align:center;">${sumAtivos - sumIdeal}</td>
                <td style="text-align:right;">${Math.round(sumOs).toLocaleString('pt-BR')}</td>
                <td style="text-align:right;">${benchOsMes.toFixed(1).replace('.', ',')}</td>
                <td style="text-align:right;color:var(--lime);">${fmtBRL0(benchOsValMes * mult)}</td>
                <td style="text-align:right;color:var(--kpi-mo);">${fmtBRL0(benchServMes * mult)}</td>
                <td style="text-align:center;">100%</td>
                <td style="text-align:center;">Benchmark</td>
                <td style="font-size:11px;color:var(--text-3);">Total O.S. (${pTxt}): ${fmtBRL0(sumFatOs)} · M.O.: ${fmtBRL0(sumServ)}</td>
            </tr>`;
            renderAllocIndications(results, benchOsMes, benchOsValMes);
            renderAllocComparator(results, benchOsMes, benchOsValMes, mult, pTxt);
        };



        const PAV_PREF_GUIDE = {
            'ARAÇAGY': {
                cedeNome: 'Pedro Augusto',
                cedeMotivo: 'Já sinalizado em ajuste/remanejamento no organograma e com perfil versátil para reforçar pátios de maior demanda.',
                mantemNomes: 'Jhon Marcos',
                mantemMotivo: 'Permanece como titular fixo no Araçagy, absorvendo com tranquilidade as ~97 O.S./mês (68% Externo Expresso).'
            },
            'CIDADE OPERARIA': {
                cedeNome: 'Romário',
                cedeMotivo: 'Anotado em movimentação no organograma; sua saída mantém a unidade com 2 titulares experientes para os 70% de serviços Expressos.',
                mantemNomes: 'Julio Adryan e Arnaldo',
                mantemMotivo: 'Dupla titular fixa na unidade garantindo agilidade nas revisões periódicas e box expresso.'
            },
            'COHAB': {
                cedeNome: 'Leandro dos Santos Andrade',
                cedeMotivo: 'Perfil ideal para reforçar a Matriz (Box Express / apoio técnico), mantendo os 2 mecânicos plenos na Cohab.',
                mantemNomes: 'Willyam Correa Araujo e Germano Albuquerque Filho',
                mantemMotivo: 'Titulares fixos que sustentam com folga os 78% de Externo Expresso e revisões da unidade.'
            },
            'MATRIZ': {
                cedeNome: null,
                cedeMotivo: 'A Matriz NÃO deve ceder mecânicos — é o principal gargalo operacional da rede (326 O.S. pesadas de mecânica/seguradora no trimestre).',
                mantemNomes: 'Pedro Henrique e João Victor (Box Express) · Antônio, Saint, Adriano Cunha e Joaquim Neto (Oficina)',
                mantemMotivo: 'Manter todos os 6 titulares atuais e receber reforço prioritário de Araçagy (Pedro Augusto) e/ou Cidade Operária (Romário) / Cohab (Leandro).'
            },
            'BOA SORTE': {
                cedeNome: null,
                cedeMotivo: 'Unidade com apenas 1 mecânico titular; não pode ceder sob risco de paralisação total da oficina.',
                mantemNomes: 'Carlos Eduardo Paixão',
                mantemMotivo: 'Alta produtividade financeira (M.O. acima da média da rede) com operação equilibrada. Manter fixo na unidade.'
            },
            'JARDIM AMÉRICA': {
                cedeNome: null,
                cedeMotivo: 'Retirar o auxiliar (Adriano Barbosa) elevaria a carga do titular para ~142% (sobrecarga). Só remanejar se houver reposição.',
                mantemNomes: 'Davi da Costa Mendes (Titular) + Adriano Barbosa Baldez (Auxiliar)',
                mantemMotivo: 'Dupla em zona saudável de carga (95%), atendendo 152 O.S./mês (80% Expresso) com margem segura.'
            },
            'AFRICANOS': {
                cedeNome: null,
                cedeMotivo: 'Unidade com 1 único mecânico ativo; ceder zeraria o atendimento técnico.',
                mantemNomes: 'Wellington Serpa',
                mantemMotivo: 'Entrega 138 O.S./mês (79% Expresso) dentro da capacidade sustentável para 1 profissional. Manter fixo.'
            },
            'ANJO DA GUARDA': {
                cedeNome: null,
                cedeMotivo: 'André Felipe está de férias e Kauê (Matriz) atua em cobertura temporária. Ao retorno de André, devolver Kauê à Matriz.',
                mantemNomes: 'André Felipe Ribeiro (Titular após férias) · Kauê (Cobertura temporária)',
                mantemMotivo: 'Volume alto de Expresso (71%), mas a M.O. mensal (R$ 3.329/mês) comporta apenas 1 mecânico fixo.'
            },
            'MAIOBÃO': {
                cedeNome: null,
                cedeMotivo: 'Aguardando anexo do Resumo dos Departamentos (01/09–30/11) para cálculo exato de carga.',
                mantemNomes: 'Jhonantan Rister, Vanilson Prazeres e Ronilson da Silva (+ Paulimar em férias)',
                mantemMotivo: 'Manter a equipe atual até a importação dos dados trimestrais do Maiobão.'
            }
        };

        window.closeAllocPavTechModal = function () {
            document.getElementById('allocPavTechModal').classList.remove('open');
        };

        window.openAllocPavTechModal = function (pav) {
            const { results, benchOsMes, benchOsValMes, benchServMes } = computeAllocationAnalysis();
            const r = results.find(x => x.pav === pav);
            if (!r) return;

            const trimRes = results.filter(x => x.hasTrimestre);
            const bestTarget = trimRes.filter(x => x.cargaPct > 110 && x.pav !== r.pav).sort((a, b) => b.cargaPct - a.cargaPct)[0];
            const bestDonors = trimRes.filter(x => x.ativos.length >= 2 && x.cargaPct < 90 && x.pav !== r.pav).sort((a, b) => a.cargaPct - b.cargaPct);

            const bn = document.getElementById('aptBanner');
            bn.className = 'modal-banner ' + (r.statusKey === 'need' ? 'coral' : (r.statusKey === 'give' ? '' : (r.statusKey === 'ok' ? 'lime' : 'taupe')));
            document.getElementById('aptTitle').textContent = r.pav;
            document.getElementById('aptSubLine').textContent = `Ativos: ${r.ativos.length} mec. (${r.eqPeso.toFixed(1).replace('.', ',')} eq.) · Ideal: ${r.hasTrimestre ? r.idealInt + ' mec.' : 'Pendente'} · Consultores: ${r.consultores}`;
            document.getElementById('aptLoadHero').textContent = !r.hasTrimestre ? 'S/ Base 3M' : (r.cargaPct >= 999 ? 'SEM MEC.' : Math.round(r.cargaPct) + '%');
            document.getElementById('aptDecisionHero').textContent = r.statusLbl;

            const bodyEl = document.getElementById('aptModalBody');
            const actEl  = document.getElementById('aptModalActions');
            const guide  = PAV_PREF_GUIDE[r.pav] || {};

            if (!r.hasTrimestre) {
                bodyEl.innerHTML = `
                    <div class="apt-sec">
                        <div class="apt-sec-title"><i class="fa-solid fa-circle-exclamation"></i> Dados Trimestrais Pendentes</div>
                        <div class="apt-bullet">
                            <strong>${esc(r.pav)}</strong> ainda não possui o Resumo dos Departamentos (01/09/2026 a 30/11/2026) anexado. Use o botão <strong>Trazer Tabelas</strong> ou <strong>Relatório Visual / Imprimir → Colar Dados</strong> para incluir os números e ativar o cálculo automático de carga.
                        </div>
                        <div class="apt-pref-box">
                            <div><strong>Equipe Atual:</strong> ${esc(guide.mantemNomes || r.ativos.map(m => m.nome).join(', '))}</div>
                            <div><strong>Orientação:</strong> ${esc(guide.mantemMotivo || r.motivo)}</div>
                        </div>
                    </div>`;
                actEl.innerHTML = `
                    <button type="button" class="btn-glass" onclick="closeAllocPavTechModal(); openExecReportModal(6); toggleRepPasteBox();"><i class="fa-solid fa-paste" style="color:var(--lime);"></i> Colar Dados de ${esc(r.pav)}</button>
                    <button type="button" class="btn-lime" onclick="closeAllocPavTechModal()">Fechar</button>`;
                document.getElementById('allocPavTechModal').classList.add('open');
                return;
            }

            const cInt = Math.round(r.cargaPct);
            const capTotalOs = Math.round(benchOsMes * r.eqPeso);
            const margemPct = Math.round(100 - r.cargaPct);
            const isOver = r.cargaPct > 100;
            const pctExp = r.osQtd > 0 ? Math.round((r.osExpresso * 100) / r.osQtd) : 0;
            const pctRev = r.osQtd > 0 ? Math.round((r.osRevisao * 100) / r.osQtd) : 0;

            // Simulações -1, Atual, +1 mecânico
            const simMinusPeso = Math.max(0, r.eqPeso - 1);
            const simMinusCarga = simMinusPeso > 0 ? (((r.osMes / simMinusPeso) / benchOsMes) * 0.5 + ((r.osTotalMes / simMinusPeso) / benchOsValMes) * 0.5) * 100 : 999;
            const simPlusPeso = r.eqPeso + 1;
            const simPlusCarga = (((r.osMes / simPlusPeso) / benchOsMes) * 0.5 + ((r.osTotalMes / simPlusPeso) / benchOsValMes) * 0.5) * 100;

            // Faixas da tabela de referência
            const bands = [
                { id: 'b1', lbl: 'Abaixo de 60%',    match: r.cargaPct < 60,                      desc: '<strong>Ociosidade alta:</strong> Pode haver excesso de pessoal ou baixa demanda na unidade — forte candidata a ceder mecânico.' },
                { id: 'b2', lbl: 'Entre 60% e 74%',  match: r.cargaPct >= 60 && r.cargaPct < 75,  desc: '<strong>Folga operacional:</strong> Margem confortável disponível para ceder reforço ou absorver serviços extras.' },
                { id: 'b3', lbl: 'Entre 75% e 85%',  match: r.cargaPct >= 75 && r.cargaPct <= 85, desc: '<strong>Zona ideal (saudável):</strong> Alta produtividade com margem de segurança para urgências e imprevistos.' },
                { id: 'b4', lbl: 'Entre 86% e 100%', match: r.cargaPct > 85 && r.cargaPct <= 100, desc: '<strong>Operação firme / no limite:</strong> Equipe bem aproveitada; retirar mecânico gera sobrecarga imediata.' },
                { id: 'b5', lbl: 'Acima de 100%',    match: r.cargaPct > 100,                     desc: '<strong>Sobrecarga:</strong> Risco de atrasos nas entregas, queda na qualidade, horas extras excessivas e desgaste da equipe.' }
            ];

            // Bloco de Motivo Técnico (Ceder / Realocar / Manter)
            let decisionTitle = '', decisionText = '', decisionTone = 'lime';
            if (r.statusKey === 'give') {
                decisionTone = '';
                decisionTitle = `Motivo para CEDER ${Math.max(1, r.ativos.length - r.idealInt)} Mecânico(s)`;
                const destStr = bestTarget ? `<strong>${esc(bestTarget.pav)}</strong> (${Math.round(bestTarget.cargaPct)}% de carga)` : 'uma unidade sobrecarregada';
                decisionText = `Com <strong>${r.ativos.length} mecânicos ativos</strong>, cada profissional entrega apenas <strong>${r.osPorMec.toFixed(0)} O.S./mês</strong> (${r.osDiaPorMec.toFixed(1)}/dia) e <strong>${fmtBRL0(r.fatOsPorMec)}/mês</strong> em O.S. (${pctExp}% Externo Expresso e ${pctRev}% Revisão). Ao ceder 1 mecânico para ${destStr}, a carga de <strong>${esc(r.pav)}</strong> passa de <strong>${cInt}% → ${Math.round(simMinusCarga)}%</strong> (${(r.osMes / simMinusPeso).toFixed(0)} O.S./mês/mec.), mantendo entrega saudável e eliminando ociosidade.`;
            } else if (r.statusKey === 'need') {
                decisionTone = 'coral';
                if (r.idealInt > r.ativos.length) {
                    decisionTitle = `Motivo para REALOCAR / RECEBER +${r.idealInt - r.ativos.length} Mecânico(s)`;
                    const origStr = bestDonors.length ? bestDonors.slice(0, 2).map(d => `<strong>${esc(d.pav)}</strong> (${Math.round(d.cargaPct)}%)`).join(' ou ') : 'outro PAV com folga';
                    decisionText = `<strong>${esc(r.pav)}</strong> opera em sobrecarga severa de <strong>${cInt}%</strong>: cada mecânico entrega <strong>${r.osPorMec.toFixed(0)} O.S./mês</strong> e <strong>${fmtBRL0(r.fatOsPorMec)}/mês</strong> em O.S. (M.O. de ${fmtBRL0(r.servPorMec)}/mês/mec.), além de concentrar <strong>${r.osMecanica} O.S. pesadas</strong> de mecânica/seguradora. Recebendo +1 mecânico de ${origStr}, a carga cai de <strong>${cInt}% → ${Math.round(simPlusCarga)}%</strong>, reduzindo fila, horas extras e risco de atraso.`;
                } else {
                    decisionTitle = `Motivo para MANTER 1 Titular Fixo (Não adicionar 2º fixo)`;
                    decisionText = `Embora o giro de O.S. seja elevado (<strong>${r.osPorMec.toFixed(0)} O.S./mês</strong> · ${r.osDiaPorMec.toFixed(1)}/dia), <strong>${pctExp}% são Externo Expresso</strong> (serviços rápidos) e a Mão de Obra total da unidade é de <strong>${fmtBRL0(r.servMes)}/mês</strong> — o que não sustenta o custo de um 2º mecânico fixo (carga cairia para <strong>${Math.round(simPlusCarga)}%</strong>). A recomendação é garantir 1 titular fixo sem desfalques.`;
                }
            } else {
                decisionTone = 'lime';
                decisionTitle = `Motivo para MANTER os ${r.ativos.length} Mecânico(s) Atuais`;
                decisionText = `<strong>${esc(r.pav)}</strong> opera de forma equilibrada em <strong>${cInt}%</strong> de carga (${r.osPorMec.toFixed(0)} O.S./mês e ${fmtBRL0(r.fatOsPorMec)}/mês por mecânico). <strong>Se retirar 1 mecânico</strong>, a carga dispara para <strong>${simMinusCarga >= 999 ? 'PARALISAÇÃO (0 mec.)' : Math.round(simMinusCarga) + '%'}</strong>; <strong>se adicionar +1</strong>, cairia para <strong>${Math.round(simPlusCarga)}%</strong> (gerando ociosidade). Manter o quadro atual preserva produtividade e margem de segurança.`;
            }

            // Bloco Mecânico de Preferência
            let prefHtml = '';
            if (r.statusKey === 'give') {
                const prefMec = guide.cedeNome || (r.ativos[r.ativos.length - 1]?.nome || '1 Mecânico');
                prefHtml = `
                    <div class="apt-pref-box">
                        <div><i class="fa-solid fa-user-check" style="color:var(--lime);margin-right:6px;"></i><strong>Mecânico de Preferência para Ceder:</strong> <span style="color:var(--kpi-accent);font-weight:900;">${esc(prefMec)}</span></div>
                        <div style="color:var(--text-2);"><strong>Critério:</strong> ${esc(guide.cedeMotivo || 'Profissional com maior disponibilidade para realocação mantendo a referência técnica na unidade.')}</div>
                        <div style="padding-top:5px;border-top:1px solid rgba(255,255,255,0.08);"><i class="fa-solid fa-shield-halved" style="color:var(--kpi-mo);margin-right:6px;"></i><strong>Quem MANTER na unidade:</strong> ${esc(guide.mantemNomes || r.ativos.filter(m => m.nome !== prefMec).map(m => m.nome).join(', '))} — ${esc(guide.mantemMotivo || 'Garante a continuidade do atendimento local.')}</div>
                    </div>`;
            } else if (r.statusKey === 'need' && r.idealInt > r.ativos.length) {
                const pullList = bestDonors.slice(0, 3).map((d, i) => {
                    const pName = (PAV_PREF_GUIDE[d.pav] && PAV_PREF_GUIDE[d.pav].cedeNome) || (d.ativos[d.ativos.length - 1]?.nome || '1 Mecânico');
                    return `<strong>${i + 1}ª opção:</strong> ${esc(pName)} (de <strong>${esc(d.pav)}</strong> · ${Math.round(d.cargaPct)}% carga)`;
                }).join('<br>');
                prefHtml = `
                    <div class="apt-pref-box">
                        <div><i class="fa-solid fa-user-plus" style="color:var(--lime);margin-right:6px;"></i><strong>Mecânicos de Preferência para Realocar p/ ${esc(r.pav)}:</strong></div>
                        <div style="color:var(--text-1);padding-left:4px;">${pullList || 'Avaliar reforço externo ou cobertura temporária.'}</div>
                        <div style="padding-top:5px;border-top:1px solid rgba(255,255,255,0.08);"><i class="fa-solid fa-shield-halved" style="color:var(--kpi-mo);margin-right:6px;"></i><strong>Quem MANTER fixo em ${esc(r.pav)}:</strong> ${esc(guide.mantemNomes || r.ativos.map(m => m.nome).join(', '))}</div>
                    </div>`;
            } else {
                prefHtml = `
                    <div class="apt-pref-box">
                        <div><i class="fa-solid fa-shield-halved" style="color:var(--lime);margin-right:6px;"></i><strong>Mecânicos de Preferência para MANTER em ${esc(r.pav)}:</strong> <span style="color:var(--kpi-accent);font-weight:900;">${esc(guide.mantemNomes || r.ativos.map(m => m.nome).join(', '))}</span></div>
                        <div style="color:var(--text-2);"><strong>Motivo:</strong> ${esc(guide.mantemMotivo || 'Equipe no tamanho ideal para a demanda atual da unidade.')}</div>
                        ${guide.cedeMotivo ? `<div style="font-size:11px;color:var(--kpi-pecas);padding-top:4px;border-top:1px solid rgba(255,255,255,0.08);"><strong>Atenção:</strong> ${esc(guide.cedeMotivo)}</div>` : ''}
                    </div>`;
            }

            bodyEl.innerHTML = `
                <div class="apt-sec">
                    <div class="apt-sec-title"><i class="fa-solid fa-gauge-high"></i> Como interpretar os ${cInt}% de ${esc(r.pav)}</div>
                    <div class="apt-bullets">
                        <div class="apt-bullet">
                            <strong>• Capacidade Máxima (100%):</strong> É o limite saudável de trabalho que os <strong>${r.ativos.length} mecânico(s)</strong> conseguem entregar no mês (régua da rede: cerca de <strong>${Math.round(benchOsMes)} O.S./mês</strong> e <strong>${fmtBRL0(benchOsValMes)}/mês</strong> em O.S. por profissional — total saudável de ~<strong>${capTotalOs} O.S./mês</strong> para esta equipe).
                        </div>
                        <div class="apt-bullet ${isOver ? 'coral' : 'lime'}">
                            <strong>• Carga Atual (${cInt}%):</strong> Significa que <strong>${cInt}%</strong> da capacidade saudável da equipe está comprometida com <strong>${r.osPorMec.toFixed(0)} O.S./mês</strong> (${r.osDiaPorMec.toFixed(1)} O.S./dia) e <strong>${fmtBRL0(r.fatOsPorMec)}/mês</strong> por profissional (M.O. de ${fmtBRL0(r.servPorMec)}/mês/mec.).
                        </div>
                        <div class="apt-bullet ${isOver ? 'coral' : ''}">
                            ${isOver
                                ? `<strong>• Excesso de Carga (+${cInt - 100}% acima do limite):</strong> Não há folga operacional. A equipe opera <strong>+${cInt - 100}%</strong> acima do limite saudável de 100%, elevando o risco de fila de espera, atrasos nas entregas, horas extras e desgaste técnico.`
                                : `<strong>• Margem / Folga (${margemPct}%):</strong> São os recursos livres (${margemPct}%) para lidar com imprevistos, manutenções corretivas urgentes, pausas operacionais ou para absorver serviços extras / ceder reforço a unidades sobrecarregadas sem gerar atrasos ou estresse na equipe.`
                            }
                        </div>
                    </div>
                </div>

                <div class="apt-sec">
                    <div class="apt-sec-title"><i class="fa-solid fa-table-list"></i> Por que esse indicador é importante?</div>
                    <table class="apt-scale-table">
                        <thead>
                            <tr>
                                <th style="width:34%;">Nível de Carga</th>
                                <th>O que indica na prática</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${bands.map(b => `<tr class="${b.match ? 'active-band' : ''}">
                                <td><strong>${b.lbl}</strong>${b.match ? `<span class="apt-here-pill">${cInt}% AQUI</span>` : ''}</td>
                                <td>${b.desc}</td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="apt-sec">
                    <div class="apt-sec-title"><i class="fa-solid fa-compass"></i> ${decisionTitle}</div>
                    <div class="apt-bullet ${decisionTone}">${decisionText}</div>
                    <div class="apt-sim-grid">
                        <div class="apt-sim-box">
                            <small>Se Retirar -1 Mec.</small>
                            <strong style="color:${simMinusCarga > 110 ? 'var(--kpi-warn)' : 'var(--kpi-mo)'};">${simMinusCarga >= 999 ? '0 mec.' : Math.round(simMinusCarga) + '%'}</strong>
                            <span>${simMinusPeso > 0 ? (r.osMes / simMinusPeso).toFixed(0) + ' O.S./mês/mec.' : 'Oficina parada'}</span>
                        </div>
                        <div class="apt-sim-box" style="border-color:rgba(196,214,46,0.45);">
                            <small>Cenário Atual (${r.ativos.length} mec.)</small>
                            <strong style="color:var(--lime);">${cInt}%</strong>
                            <span>${r.osPorMec.toFixed(0)} O.S./mês/mec.</span>
                        </div>
                        <div class="apt-sim-box">
                            <small>Se Adicionar +1 Mec.</small>
                            <strong style="color:${simPlusCarga < 65 ? 'var(--kpi-mo)' : 'var(--kpi-good)'};">${Math.round(simPlusCarga)}%</strong>
                            <span>${(r.osMes / simPlusPeso).toFixed(0)} O.S./mês/mec.</span>
                        </div>
                    </div>
                </div>

                <div class="apt-sec">
                    <div class="apt-sec-title"><i class="fa-solid fa-user-gear"></i> Mecânico de Preferência &amp; Diretriz de Equipe</div>
                    ${prefHtml}
                </div>
            `;

            // Botões de ação no rodapé do modal
            let btnsHtml = '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">';
            if (r.statusKey === 'give' && bestTarget) {
                btnsHtml += `<button type="button" class="btn-glass" style="height:34px;font-size:11.5px;" onclick="closeAllocPavTechModal(); focusIndicationInComparator('${esc(r.pav)}', '${esc(bestTarget.pav)}')"><i class="fa-solid fa-scale-balanced" style="color:var(--kpi-mo);"></i> Comparar c/ ${esc(bestTarget.pav)}</button>`;
                btnsHtml += `<button type="button" class="btn-lime" style="height:34px;font-size:11.5px;" onclick="closeAllocPavTechModal(); applySingleIndication('${esc(r.pav)}', '${esc(bestTarget.pav)}')"><i class="fa-solid fa-right-left"></i> Ceder 1 Mec. p/ ${esc(bestTarget.pav)}</button>`;
            } else if (r.statusKey === 'need' && r.idealInt > r.ativos.length && bestDonors.length) {
                const d0 = bestDonors[0];
                btnsHtml += `<button type="button" class="btn-glass" style="height:34px;font-size:11.5px;" onclick="closeAllocPavTechModal(); focusIndicationInComparator('${esc(d0.pav)}', '${esc(r.pav)}')"><i class="fa-solid fa-scale-balanced" style="color:var(--kpi-mo);"></i> Comparar c/ ${esc(d0.pav)}</button>`;
                btnsHtml += `<button type="button" class="btn-lime" style="height:34px;font-size:11.5px;" onclick="closeAllocPavTechModal(); applySingleIndication('${esc(d0.pav)}', '${esc(r.pav)}')"><i class="fa-solid fa-right-left"></i> Puxar 1 Mec. de ${esc(d0.pav)}</button>`;
            }
            btnsHtml += `</div><button type="button" class="btn-glass" style="height:34px;font-size:11.5px;" onclick="closeAllocPavTechModal()">Fechar</button>`;
            actEl.innerHTML = btnsHtml;

            document.getElementById('allocPavTechModal').classList.add('open');
        };

        window.focusIndicationInComparator = function (fromPav, toPav) {
            allocCompFrom = fromPav;
            allocCompTo = toPav;
            renderAlocacao();
            const el = document.getElementById('allocCompareCard');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };

        window.applySingleIndication = function (fromPav, toPav) {
            const cand = ALLOC_MECS.find(m => m.pav === fromPav && m.status === 'ativo' && m.peso >= 1.0)
                || ALLOC_MECS.find(m => m.pav === fromPav && m.status === 'ativo');
            if (!cand) {
                toast('Sem mecânico disponível', `${fromPav} não possui mecânico ativo para transferir.`);
                return;
            }
            cand.pav = toPav;
            allocCompFrom = fromPav;
            allocCompTo = toPav;
            saveAlocacao();
            renderAlocacao();
            toast('Indicação aplicada!', `${cand.nome} movido de ${fromPav} → ${toPav}.`);
        };

        function renderAllocIndications(results, benchOsMes, benchOsValMes) {
            const grid = document.getElementById('alIndGrid');
            const badge = document.getElementById('alIndStatusBadge');
            if (!grid) return;

            const trimRes = results.filter(r => r.hasTrimestre);
            // PAVs que podem ceder: >= 2 ativos e carga < 90% (ordenados da menor carga para a maior)
            const donors = trimRes
                .filter(r => r.ativos.length >= 2 && r.cargaPct < 90)
                .sort((a, b) => a.cargaPct - b.cargaPct);

            // PAVs que precisam receber: carga > 110% (ordenados da maior carga para a menor)
            const receivers = trimRes
                .filter(r => r.cargaPct > 110 && r.idealInt > r.ativos.length)
                .sort((a, b) => b.cargaPct - a.cargaPct);

            const target = receivers[0] || trimRes.filter(r => r.cargaPct > 110).sort((a, b) => b.cargaPct - a.cargaPct)[0];

            if (!target || !donors.length) {
                if (badge) badge.textContent = 'REDE EQUILIBRADA';
                grid.innerHTML = `<div class="alloc-ind-card prio-1" style="grid-column:1 / -1;">
                    <div class="alloc-ind-head">
                        <span class="status-chip lime"><i class="fa-solid fa-circle-check"></i> Equilíbrio Atingido</span>
                        <span style="font-size:11px;color:var(--text-3);font-weight:700;">Nenhuma realocação urgente pendente</span>
                    </div>
                    <div class="alloc-ind-reason" style="font-size:12.5px;color:var(--text-1);">
                        No cenário atual, não há sobrecarga crítica combinada com sobra de mecânicos em outros PAVs. Clique em <strong>Quadro Atual</strong> acima caso queira retornar à formação original.
                    </div>
                </div>`;
                return;
            }

            if (badge) badge.textContent = `${Math.min(3, donors.length)} INDICAÇÃO(ÕES) PRIORITÁRIA(S)`;

            // Monta até 3 indicações em ordem de prioridade simulando o efeito progressivo
            let simTargetPeso = target.eqPeso;
            const cards = donors.slice(0, 3).map((d, idx) => {
                const prio = idx + 1;
                const dNewPeso = Math.max(0.5, d.eqPeso - 1);
                const dNewOsMec = d.osMes / dNewPeso;
                const dNewFatMec = d.osTotalMes / dNewPeso;
                const dNewCarga = ((dNewOsMec / benchOsMes) * 0.5 + (dNewFatMec / benchOsValMes) * 0.5) * 100;

                const tBeforeCarga = (((target.osMes / simTargetPeso) / benchOsMes) * 0.5 + ((target.osTotalMes / simTargetPeso) / benchOsValMes) * 0.5) * 100;
                const tNextPeso = simTargetPeso + 1;
                const tAfterCarga = (((target.osMes / tNextPeso) / benchOsMes) * 0.5 + ((target.osTotalMes / tNextPeso) / benchOsValMes) * 0.5) * 100;
                simTargetPeso = tNextPeso;

                const candMec = d.ativos[d.ativos.length - 1]?.nome || '1 Mecânico';
                const prioLbl = prio === 1 ? '1ª PRIORIDADE · MELHOR OPÇÃO' : (prio === 2 ? '2ª PRIORIDADE' : '3ª PRIORIDADE');
                const chipCls = prio === 1 ? 'lime' : (prio === 2 ? 'steel' : 'taupe');

                return `<div class="alloc-ind-card prio-${prio}">
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        <div class="alloc-ind-head">
                            <span class="status-chip ${chipCls}">${prioLbl}</span>
                            <span style="font-size:10.5px;color:var(--text-3);font-weight:700;">Sugestão: ${esc(candMec.split(' ')[0])}</span>
                        </div>
                        <div class="alloc-ind-route">
                            <span class="from-tag">${esc(d.pav)}</span>
                            <i class="fa-solid fa-arrow-right" style="color:var(--lime);font-size:11px;"></i>
                            <span class="to-tag">${esc(target.pav)}</span>
                        </div>
                        <div class="alloc-ind-impact">
                            <div><small>${esc(shortPavLabel(d.pav))} (Cede)</small><strong>${Math.round(d.cargaPct)}% → <span style="color:var(--kpi-mo);">${Math.round(dNewCarga)}%</span></strong></div>
                            <div><small>${esc(shortPavLabel(target.pav))} (Recebe)</small><strong>${Math.round(tBeforeCarga)}% → <span style="color:var(--lime);">${Math.round(tAfterCarga)}%</span></strong></div>
                        </div>
                        <div class="alloc-ind-reason">
                            <strong>Por quê:</strong> ${esc(d.pav)} opera com apenas <strong>${Math.round(d.cargaPct)}%</strong> de carga (${d.osPorMec.toFixed(0)} O.S./mês/mec.) e segue saudável com ${d.ativos.length - 1} mec., aliviando a sobrecarga de ${esc(target.pav)}.
                        </div>
                    </div>
                    <div class="alloc-ind-foot">
                        <button type="button" class="merc-mini-btn" onclick="focusIndicationInComparator('${esc(d.pav)}', '${esc(target.pav)}')"><i class="fa-solid fa-scale-balanced"></i> Comparar</button>
                        <button type="button" class="merc-mini-btn lime" onclick="applySingleIndication('${esc(d.pav)}', '${esc(target.pav)}')"><i class="fa-solid fa-check"></i> Aplicar Realocação</button>
                    </div>
                </div>`;
            });

            grid.innerHTML = cards.join('');
        }

        window.setAllocCompareFrom = function (pav) {
            allocCompFrom = pav;
            renderAlocacao();
        };

        window.setAllocCompareTo = function (pav) {
            allocCompTo = pav;
            renderAlocacao();
        };

        window.executeCompareTransfer = function () {
            if (!allocCompFrom || !allocCompTo || allocCompFrom === allocCompTo) {
                toast('Selecione PAVs diferentes', 'Escolha um PAV de origem e um PAV de destino distintos.');
                return;
            }
            const cand = ALLOC_MECS.find(m => m.pav === allocCompFrom && m.status === 'ativo' && m.peso >= 1.0)
                || ALLOC_MECS.find(m => m.pav === allocCompFrom && m.status === 'ativo');
            if (!cand) {
                toast('Sem mecânico disponível', `${allocCompFrom} não possui mecânico ativo para transferir.`);
                return;
            }
            cand.pav = allocCompTo;
            saveAlocacao();
            renderAlocacao();
            toast('Transferência simulada!', `${cand.nome} movido de ${allocCompFrom} → ${allocCompTo}.`);
        };

        function renderAllocComparator(results, benchOsMes, benchOsValMes, mult, pTxt) {
            const trimRes = results.filter(r => r.hasTrimestre);
            const selFrom = document.getElementById('alCompFromSel');
            const selTo = document.getElementById('alCompToSel');
            if (!selFrom || !selTo) return;

            const optHtml = (list, selectedPav) => list.map(r => {
                const tag = r.statusKey === 'give' ? 'Pode Ceder' : (r.statusKey === 'need' ? 'Precisa' : 'Equilibrado');
                return `<option value="${esc(r.pav)}" ${r.pav === selectedPav ? 'selected' : ''}>${esc(r.pav)} · ${Math.round(r.cargaPct)}% carga (${r.ativos.length} mec. · ${tag})</option>`;
            }).join('');

            const fromSorted = [...trimRes].sort((a, b) => a.cargaPct - b.cargaPct);
            const toSorted   = [...trimRes].sort((a, b) => b.cargaPct - a.cargaPct);
            if (!trimRes.some(r => r.pav === allocCompFrom)) allocCompFrom = fromSorted[0]?.pav || 'ARAÇAGY';
            if (!trimRes.some(r => r.pav === allocCompTo)) allocCompTo = toSorted[0]?.pav || 'MATRIZ';

            selFrom.innerHTML = optHtml(fromSorted, allocCompFrom);
            selTo.innerHTML   = optHtml(toSorted, allocCompTo);

            const rFrom = trimRes.find(r => r.pav === allocCompFrom) || fromSorted[0];
            const rTo   = trimRes.find(r => r.pav === allocCompTo) || toSorted[0];
            if (!rFrom || !rTo) return;

            // Simulação matemática de -1 mecânico na Origem e +1 mecânico no Destino
            const simFromPeso = Math.max(0, rFrom.eqPeso - 1);
            const simToPeso   = rTo.eqPeso + 1;
            const simFromOsMec  = simFromPeso > 0 ? rFrom.osMes / simFromPeso : 0;
            const simFromFatMec = simFromPeso > 0 ? rFrom.osTotalMes / simFromPeso : 0;
            const simFromCarga  = simFromPeso > 0 ? (((simFromOsMec / benchOsMes) * 0.5 + (simFromFatMec / benchOsValMes) * 0.5) * 100) : 999;

            const simToOsMec  = rTo.osMes / simToPeso;
            const simToFatMec = rTo.osTotalMes / simToPeso;
            const simToCarga  = ((simToOsMec / benchOsMes) * 0.5 + (simToFatMec / benchOsValMes) * 0.5) * 100;

            const tickLeft = ((100 / 150) * 100).toFixed(1);
            const buildCard = (r, isOrig, simPeso, simCarga, simOsM, simFatM) => {
                const barW = Math.min(100, (r.cargaPct / 150) * 100).toFixed(1);
                const simBarW = Math.min(100, (simCarga / 150) * 100).toFixed(1);
                const colNow = r.statusKey === 'need' ? 'var(--neg)' : (r.statusKey === 'give' ? 'var(--steel)' : 'var(--pos)');
                const colSim = simCarga > 110 ? 'var(--neg)' : (simCarga < 80 ? 'var(--steel)' : 'var(--pos)');
                const roleTag = isOrig ? 'ORIGEM · CEDE 1 MECÂNICO' : 'DESTINO · RECEBE +1 MECÂNICO';
                const badgeCls = isOrig ? 'steel' : 'coral';
                return `<div class="alloc-vs-card ${isOrig ? 'origem' : 'destino'}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div>
                            <div style="font-size:10px;font-weight:800;color:var(--text-3);text-transform:uppercase;">${roleTag}</div>
                            <div style="font-size:17px;font-weight:900;color:var(--text-1);margin-top:2px;">${esc(r.pav)}</div>
                        </div>
                        <span class="status-chip ${badgeCls}">${r.ativos.length} mec. → ${isOrig ? Math.max(0, r.ativos.length - 1) : r.ativos.length + 1} mec.</span>
                    </div>

                    <div class="alloc-load-wrap">
                        <div class="alloc-load-top">
                            <span style="color:var(--text-2);">Carga Atual</span>
                            <span style="color:${colNow};">${Math.round(r.cargaPct)}%</span>
                        </div>
                        <div class="alloc-load-track">
                            <div class="alloc-load-fill" style="width:${barW}%;background:${colNow};"></div>
                            <div class="alloc-load-tick" style="left:${tickLeft}%;"></div>
                        </div>
                    </div>

                    <div class="alloc-load-wrap">
                        <div class="alloc-load-top">
                            <span style="color:var(--lime);">Carga Simulada (${isOrig ? '-1' : '+1'} mec.)</span>
                            <span style="color:${colSim};">${simCarga >= 999 ? 'SEM MEC.' : Math.round(simCarga) + '%'}</span>
                        </div>
                        <div class="alloc-load-track">
                            <div class="alloc-load-fill" style="width:${simBarW}%;background:${colSim};"></div>
                            <div class="alloc-load-tick" style="left:${tickLeft}%;"></div>
                        </div>
                    </div>

                    <div class="alloc-vs-sim-row">
                        <div class="alloc-vs-sim-cell"><small>O.S./Mês por Mec.</small><strong>${r.osPorMec.toFixed(0)} → <span style="color:var(--lime);">${simPeso > 0 ? simOsM.toFixed(0) : '—'}</span></strong></div>
                        <div class="alloc-vs-sim-cell"><small>Fat. O.S./Mec. (${pTxt})</small><strong>${fmtBRL0(r.fatOsPorMec * mult)} → <span style="color:var(--lime);">${simPeso > 0 ? fmtBRL0(simFatM * mult) : '—'}</span></strong></div>
                    </div>
                </div>`;
            };

            document.getElementById('alCompCardsWrap').innerHTML =
                buildCard(rFrom, true, simFromPeso, simFromCarga, simFromOsMec, simFromFatMec) +
                buildCard(rTo, false, simToPeso, simToCarga, simToOsMec, simToFatMec);

            // Veredito automático
            const verdictEl = document.getElementById('alCompVerdict');
            if (rFrom.pav === rTo.pav) {
                verdictEl.innerHTML = '<strong>Selecione dois PAVs diferentes</strong> acima para comparar a viabilidade da realocação.';
            } else if (simFromPeso <= 0) {
                verdictEl.innerHTML = `<strong>Realocação inviável:</strong> ${esc(rFrom.pav)} ficaria com 0 mecânicos ativos. Escolha um PAV com 2 ou mais mecânicos (como Araçagy, Cohab ou Cidade Operária).`;
            } else if (simFromCarga <= 115 && simToCarga < rTo.cargaPct) {
                verdictEl.innerHTML = `<strong>Realocação Recomendada:</strong> Mover 1 mecânico de <strong>${esc(rFrom.pav)}</strong> para <strong>${esc(rTo.pav)}</strong> reduz a sobrecarga de ${esc(rTo.pav)} de <strong>${Math.round(rTo.cargaPct)}% → ${Math.round(simToCarga)}%</strong>, mantendo ${esc(rFrom.pav)} operando com carga saudável de <strong>${Math.round(simFromCarga)}%</strong> (${simFromOsMec.toFixed(0)} O.S./mês/mec.).`;
            } else {
                verdictEl.innerHTML = `<strong>Atenção na Realocação:</strong> Retirar 1 mecânico de <strong>${esc(rFrom.pav)}</strong> elevaria sua carga para <strong>${Math.round(simFromCarga)}%</strong>, enquanto <strong>${esc(rTo.pav)}</strong> cairia para <strong>${Math.round(simToCarga)}%</strong>. Avalie se há outro PAV com menor carga.`;
            }

            // Tabela Comparativa Direta
            document.getElementById('alCompThFrom').textContent = `${rFrom.pav} (Origem)`;
            document.getElementById('alCompThTo').textContent   = `${rTo.pav} (Destino)`;

            const cmpRows = [
                { lbl: 'Mecânicos Ativos', v1: rFrom.ativos.length, v2: rTo.ativos.length, fmt: v => v + ' mec.', diffFmt: d => (d >= 0 ? '+' : '') + d + ' mec.' },
                { lbl: 'Mecânicos Ideais (Benchmark)', v1: rFrom.idealInt, v2: rTo.idealInt, fmt: v => v + ' mec.', diffFmt: d => (d >= 0 ? '+' : '') + d + ' mec.' },
                { lbl: `Volume de O.S. (${pTxt})`, v1: rFrom.osMes * mult, v2: rTo.osMes * mult, fmt: v => Math.round(v).toLocaleString('pt-BR') + ' O.S.', diffFmt: d => (d >= 0 ? '+' : '') + Math.round(d).toLocaleString('pt-BR') + ' O.S.' },
                { lbl: 'O.S. / Mês por Mecânico', v1: rFrom.osPorMec, v2: rTo.osPorMec, fmt: v => v.toFixed(1).replace('.', ','), diffFmt: d => (d >= 0 ? '+' : '') + d.toFixed(1).replace('.', ',') },
                { lbl: `Faturamento O.S. Total (${pTxt})`, v1: rFrom.osTotalMes * mult, v2: rTo.osTotalMes * mult, fmt: fmtBRL0, diffFmt: d => (d >= 0 ? '+' : '-') + fmtBRL0(Math.abs(d)) },
                { lbl: `Faturamento O.S. / Mecânico (${pTxt})`, v1: rFrom.fatOsPorMec * mult, v2: rTo.fatOsPorMec * mult, fmt: fmtBRL0, diffFmt: d => (d >= 0 ? '+' : '-') + fmtBRL0(Math.abs(d)) },
                { lbl: `Mão de Obra / Mecânico (${pTxt})`, v1: rFrom.servPorMec * mult, v2: rTo.servPorMec * mult, fmt: fmtBRL0, diffFmt: d => (d >= 0 ? '+' : '-') + fmtBRL0(Math.abs(d)) },
                { lbl: `Mercadorias Líquidas (${pTxt})`, v1: rFrom.mercLiqMes * mult, v2: rTo.mercLiqMes * mult, fmt: fmtBRL0, diffFmt: d => (d >= 0 ? '+' : '-') + fmtBRL0(Math.abs(d)) },
                { lbl: 'Índice de Carga Atual vs. Rede', v1: rFrom.cargaPct, v2: rTo.cargaPct, fmt: v => Math.round(v) + '%', diffFmt: d => (d >= 0 ? '+' : '') + Math.round(d) + ' p.p.' }
            ];

            document.getElementById('alCompTableBody').innerHTML = cmpRows.map(c => {
                const diff = c.v2 - c.v1;
                const dCol = diff > 0 ? 'var(--pos-text)' : (diff < 0 ? 'var(--neg-text)' : 'var(--text-3)');
                return `<tr>
                    <td><strong>${c.lbl}</strong></td>
                    <td style="text-align:right;color:var(--kpi-mo);font-weight:700;">${c.fmt(c.v1)}</td>
                    <td style="text-align:right;color:var(--kpi-pecas);font-weight:700;">${c.fmt(c.v2)}</td>
                    <td style="text-align:right;font-weight:800;color:${dCol};">${c.diffFmt(diff)}</td>
                </tr>`;
            }).join('');
        }

        window.onAllocDragStart = function (e, mecId) {
            draggedAllocMecId = mecId;
            e.dataTransfer.setData('text/plain', mecId);
            e.currentTarget.classList.add('dragging');
        };
        window.onAllocDragEnd = function (e) {
            e.currentTarget.classList.remove('dragging');
            document.querySelectorAll('.alloc-col.drag-over').forEach(el => el.classList.remove('drag-over'));
        };
        window.onAllocDragOver = function (e) {
            e.preventDefault();
            e.currentTarget.classList.add('drag-over');
        };
        window.onAllocDragLeave = function (e) {
            e.currentTarget.classList.remove('drag-over');
        };
        window.onAllocDrop = function (e, targetPav) {
            e.preventDefault();
            e.currentTarget.classList.remove('drag-over');
            const id = draggedAllocMecId || e.dataTransfer.getData('text/plain');
            const mec = ALLOC_MECS.find(x => x.id === id);
            if (!mec || mec.status === 'ferias' || mec.pav === targetPav) return;
            const prevPav = mec.pav;
            mec.pav = targetPav;
            saveAlocacao();
            renderAlocacao();
            toast('Mecânico realocado na simulação', `${mec.nome}: ${prevPav} → ${targetPav}. Índices recalculados!`);
        };

        window.exportAllocExcel = function () {
            if (typeof XLSX === 'undefined') return;
            const { results } = computeAllocationAnalysis();
            const aoa = [
                ['PAV / UNIDADE', 'MEC. ATIVOS', 'IDEAL', 'SALDO', 'O.S. TRIMESTRE', 'O.S. / MÊS', 'O.S. / MEC.', 'FAT. O.S. / MÊS (R$)', 'FAT. O.S. / MEC. (R$)', 'M.O. / MEC. (R$)', 'CARGA %', 'DECISÃO', 'MOTIVO TÉCNICO'],
                ...results.map(r => [
                    r.pav, r.ativos.length, r.hasTrimestre ? r.idealInt : '-', r.hasTrimestre ? r.saldo : '-',
                    r.osQtd, Number(r.osMes.toFixed(1)), Number(r.osPorMec.toFixed(1)),
                    Number(r.osTotalMes.toFixed(2)), Number(r.fatOsPorMec.toFixed(2)), Number(r.servPorMec.toFixed(2)),
                    r.hasTrimestre ? Math.round(r.cargaPct) + '%' : '-', r.statusLbl, r.motivo
                ])
            ];
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), 'Dimensionamento_Mecanicos');
            XLSX.writeFile(wb, 'DIMENSIONAMENTO_REALOCACAO_MECANICOS_ALVORADA.xlsx');
            toast('Exportado!', 'Planilha de dimensionamento e realocação baixada em Excel.');
        };


        // ==================== ÁREA SEPARADA: PEDIDOS OFICINA (ISOLADA VIA IFRAME) ====================
        let pedidosFrameLoaded = false;
        let pedidosDecodedHtml = null;

        function getPedidosHtmlString() {
            if (pedidosDecodedHtml) return pedidosDecodedHtml;
            const el = document.getElementById('embeddedPedidosApp');
            if (!el) return '';
            const b64 = (el.textContent || '').trim();
            const binStr = atob(b64);
            const bytes = new Uint8Array(binStr.length);
            for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
            pedidosDecodedHtml = new TextDecoder('utf-8').decode(bytes);
            return pedidosDecodedHtml;
        }

        window.openPedidosWorkspace = function () {
            const ws = document.getElementById('pedidosWorkspace');
            const frame = document.getElementById('pedidosAppFrame');
            if (!ws || !frame) return;
            if (!pedidosFrameLoaded) {
                frame.srcdoc = getPedidosHtmlString();
                pedidosFrameLoaded = true;
            }
            ws.classList.add('open');
            document.body.style.overflow = 'hidden';
        };

        window.closePedidosWorkspace = function () {
            const ws = document.getElementById('pedidosWorkspace');
            if (ws) ws.classList.remove('open');
            document.body.style.overflow = '';
        };

        window.openPedidosNewTab = function () {
            const htmlStr = getPedidosHtmlString();
            if (!htmlStr) return;
            const blob = new Blob([htmlStr], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            window.open(url, '_blank', 'noopener');
            setTimeout(() => URL.revokeObjectURL(url), 60000);
        };

        // ==================== DETECÇÃO AUTOMÁTICA DE CELULAR ====================
        window.openMobileMenuSheet = function () {
            const el = document.getElementById('mobileMenuSheet');
            if (el) el.classList.add('open');
        };
        window.closeMobileMenuSheet = function () {
            const el = document.getElementById('mobileMenuSheet');
            if (el) el.classList.remove('open');
        };
        let _lastMobFlag = null;
        function applyMobileMode() {
            const mob = isMobileDevice();
            document.body.classList.toggle('is-mobile', mob);
            if (_lastMobFlag !== null && _lastMobFlag !== mob) {
                renderAll();
            }
            _lastMobFlag = mob;
        }
        window.addEventListener('resize', applyMobileMode, { passive: true });
        window.addEventListener('orientationchange', () => setTimeout(applyMobileMode, 160), { passive: true });


        // =========================================================================
        // COFRE PERMANENTE DE DADOS (LOCALSTORAGE + INDEXEDDB + BACKUP JSON + HTML)
        // Garante 100% de retenção das informações alimentadas mesmo após novas alterações.
        // =========================================================================
        const VAULT_IDB_NAME = 'AlvoradaPermanentVaultDB';
        const VAULT_IDB_STORE = 'snapshots';
        const VAULT_IDB_KEY = 'master_v1';
        let vaultSaveTimer = null;
        let lastVaultTs = 0;

        function openVaultIDB() {
            return new Promise((resolve, reject) => {
                if (!window.indexedDB) return reject(new Error('IndexedDB indisponível'));
                const req = indexedDB.open(VAULT_IDB_NAME, 1);
                req.onupgradeneeded = (ev) => {
                    const db = ev.target.result;
                    if (!db.objectStoreNames.contains(VAULT_IDB_STORE)) {
                        db.createObjectStore(VAULT_IDB_STORE);
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
        }

        async function writeVaultIDB(snap) {
            try {
                const db = await openVaultIDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(VAULT_IDB_STORE, 'readwrite');
                    tx.objectStore(VAULT_IDB_STORE).put(snap, VAULT_IDB_KEY);
                    tx.oncomplete = () => resolve(true);
                    tx.onerror = () => reject(tx.error);
                });
                lastVaultTs = snap.ts || Date.now();
                updateVaultPillUI('saved');
            } catch (e) {}
        }

        async function readVaultIDB() {
            try {
                const db = await openVaultIDB();
                return await new Promise((resolve, reject) => {
                    const tx = db.transaction(VAULT_IDB_STORE, 'readonly');
                    const req = tx.objectStore(VAULT_IDB_STORE).get(VAULT_IDB_KEY);
                    req.onsuccess = () => resolve(req.result || null);
                    req.onerror = () => reject(req.error);
                });
            } catch (e) {
                return null;
            }
        }

        function updateVaultPillUI(state) {
            const txt = document.getElementById('vaultStatusTxt');
            const badge = document.getElementById('vmStatusBadge');
            const lastEl = document.getElementById('vmLastSaveTxt');
            const nowStr = lastVaultTs ? new Date(lastVaultTs).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
            if (state === 'saving') {
                if (txt) txt.textContent = 'Salvando...';
            } else {
                if (txt) txt.textContent = nowStr ? ('Salvo ' + nowStr.slice(0, 5)) : 'Salvo';
                if (badge) badge.innerHTML = '<i class="fa-solid fa-check"></i> Salvo &amp; Protegido';
                if (lastEl && nowStr) lastEl.textContent = 'Último salvamento automático às ' + nowStr + ' (LocalStorage + IndexedDB)';
            }
        }

        function scheduleVaultPersist(reason) {
            updateVaultPillUI('saving');
            clearTimeout(vaultSaveTimer);
            vaultSaveTimer = setTimeout(() => {
                try {
                    const snap = buildCloudSnapshot();
                    writeVaultIDB(snap);
                } catch (e) {}
            }, 350);
        }

        function applyFullProjectSnapshot(snap, silent) {
            if (!snap || typeof snap !== 'object') return false;
            try {
                if (snap.db && snap.db.monthsDB) {
                    snap.db.userEdited = true;
                    DB = window.DB = snap.db;
                    stageOverrides = sanitizeStageOverrides(DB.stageOverrides);
                    notesMap = DB.notesMap || {};
                    activeMonth = snap.activeMonth || DB.activeMonth || activeMonth;
                    try { localStorage.setItem(LS_KEY, JSON.stringify(DB)); } catch (e) {}
                    const ms = document.getElementById('monthSelect');
                    if (ms) ms.value = activeMonth;
                }
                if (snap.org && typeof snap.org === 'object') {
                    ORG = snap.org;
                    try { localStorage.setItem(ORG_LS_KEY, JSON.stringify(ORG)); } catch (e) {}
                }
                if (snap.escalaYear && typeof snap.escalaYear === 'object' && snap.escalaYear['2026-01']) {
                    ESCALA_YEAR = snap.escalaYear;
                    escActiveMonth = (activeMonth && ESCALA_YEAR[activeMonth]) ? activeMonth : '2026-11';
                    ESCALA = ESCALA_YEAR[escActiveMonth];
                    try { localStorage.setItem(ESC_ANNUAL_LS_KEY, JSON.stringify(ESCALA_YEAR)); } catch (e) {}
                }
                if (snap.merc && typeof snap.merc === 'object') {
                    MERC = snap.merc;
                    try { localStorage.setItem(MERC_LS_KEY, JSON.stringify(MERC)); } catch (e) {}
                }
                if (Array.isArray(snap.allocUnits) && snap.allocUnits.length && typeof ALLOC_BASE !== 'undefined' && ALLOC_BASE) {
                    ALLOC_BASE.units = snap.allocUnits;
                    try { localStorage.setItem('alvorada_alloc_units_v1', JSON.stringify(snap.allocUnits)); } catch (e) {}
                }
                if (Array.isArray(snap.allocMecs) && snap.allocMecs.length) {
                    ALLOC_MECS = snap.allocMecs;
                    try { localStorage.setItem(ALLOC_LS_KEY, JSON.stringify(ALLOC_MECS)); } catch (e) {}
                }
                if (snap.extraLS && typeof snap.extraLS === 'object') {
                    Object.keys(snap.extraLS).forEach(k => {
                        try { localStorage.setItem(k, snap.extraLS[k]); } catch (e) {}
                    });
                }
                if (snap.theme && typeof setAppTheme === 'function') {
                    setAppTheme(snap.theme, true);
                }
                if (typeof syncMasterOrganogramaToProject === 'function') {
                    syncMasterOrganogramaToProject();
                }
                syncActiveAgForMonth(activeMonth);
                renderAll();
                writeVaultIDB(buildCloudSnapshot());
                if (!silent) toast('Projeto restaurado 100%!', 'Todas as informações foram carregadas sem perda.');
                return true;
            } catch (e) {
                console.error('Erro ao aplicar snapshot:', e);
                return false;
            }
        }

        function hydrateFromEmbeddedSnapshotIfNeeded() {
            try {
                const el = document.getElementById('alvoradaMasterSnapshot');
                if (!el) return false;
                const txt = (el.textContent || '').trim();
                if (!txt || txt === 'null') return false;
                const snap = JSON.parse(txt);
                if (!snap || !snap.db) return false;
                const localSaved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
                const localTs = Number(localSaved && localSaved.ts) || 0;
                const snapTs = Number(snap.ts) || 0;
                if (!localSaved || !localSaved.userEdited || snapTs > localTs) {
                    return applyFullProjectSnapshot(snap, true);
                }
            } catch (e) {}
            return false;
        }

        async function hydrateFromVaultIDBIfNeeded() {
            const snap = await readVaultIDB();
            if (!snap || !snap.db) return;
            const localSaved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
            const localTs = Number(localSaved && localSaved.ts) || 0;
            const idbTs = Number(snap.ts) || 0;
            if (!localSaved || !localSaved.userEdited || idbTs > localTs) {
                applyFullProjectSnapshot(snap, true);
                toast('Dados recuperados do Cofre', 'Suas informações alimentadas foram restauradas automaticamente.');
            } else {
                lastVaultTs = Math.max(localTs, idbTs);
                updateVaultPillUI('saved');
            }
        }

        window.openVaultModal = function () {
            const snap = buildCloudSnapshot();
            const kb = Math.round(new Blob([JSON.stringify(snap)]).size / 1024);
            const sz = document.getElementById('vmSizeBadge');
            if (sz) sz.textContent = kb.toLocaleString('pt-BR') + ' KB';

            const monthsCnt = Object.keys((DB && DB.monthsDB) || {}).length;
            const orgCnt = Object.values(ORG || {}).reduce((acc, a) => acc + (Array.isArray(a) ? a.length : 0), 0);
            const qzCnt = Object.keys((DB && DB.osQuinzena) || {}).length;
            const mercCnt = (typeof MERC !== 'undefined' && Array.isArray(MERC.items)) ? MERC.items.length : 0;

            const grid = document.getElementById('vmSummaryGrid');
            if (grid) {
                grid.innerHTML = `
                    <div class="vault-stat"><small>Competências</small><strong>${monthsCnt} meses</strong></div>
                    <div class="vault-stat"><small>Organograma</small><strong>${orgCnt} colab.</strong></div>
                    <div class="vault-stat"><small>Quinzenal O.S.</small><strong>${qzCnt} período(s)</strong></div>
                    <div class="vault-stat"><small>Mercadorias</small><strong>${mercCnt} itens</strong></div>
                `;
            }
            updateVaultPillUI('saved');
            document.getElementById('vaultBackupModal').classList.add('open');
        };

        window.closeVaultModal = function () {
            document.getElementById('vaultBackupModal').classList.remove('open');
        };

        window.forceSaveAllVaultNow = function () {
            saveDB();
            saveOrg();
            saveEscala();
            if (typeof saveMercadorias === 'function') saveMercadorias();
            if (typeof saveAlocacao === 'function') saveAlocacao();
            const snap = buildCloudSnapshot();
            writeVaultIDB(snap);
            toast('Cofre atualizado!', 'Todas as informações do projeto foram salvas agora.');
        };

        window.exportFullVaultJson = function () {
            try {
                const snap = buildCloudSnapshot();
                const dt = new Date();
                const stamp = dt.toISOString().slice(0, 10).replace(/-/g, '') + '_' + dt.toTimeString().slice(0, 5).replace(':', '');
                const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json;charset=utf-8' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `Backup_Honda_Alvorada_${stamp}.json`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
                toast('Backup .json baixado!', 'Guarde este arquivo para restaurar em qualquer versão ou PC.');
            } catch (e) {
                toast('Erro ao exportar backup', e.message || 'Tente novamente.');
            }
        };

        window.handleVaultBackupImport = function (input) {
            const file = input && input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const snap = JSON.parse(String(reader.result || '{}'));
                    if (!snap || !snap.db || !snap.db.monthsDB) {
                        throw new Error('Arquivo não é um backup válido do Dashboard Honda Alvorada.');
                    }
                    applyFullProjectSnapshot(snap, false);
                    closeVaultModal();
                } catch (err) {
                    toast('Falha ao restaurar backup', err.message || 'Arquivo inválido.');
                } finally {
                    input.value = '';
                }
            };
            reader.readAsText(file, 'utf-8');
        };

        window.exportHtmlWithEmbeddedData = function () {
            try {
                const snap = buildCloudSnapshot();
                const safeJson = JSON.stringify(snap).replace(/<\/script/gi, '<\\/script');
                const snapEl = document.getElementById('alvoradaMasterSnapshot');
                if (snapEl) snapEl.textContent = safeJson;

                // Fecha modais temporariamente na clonagem do documento para o HTML salvo abrir limpo
                const docClone = document.documentElement.cloneNode(true);
                docClone.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
                const cloneSnap = docClone.querySelector('#alvoradaMasterSnapshot');
                if (cloneSnap) cloneSnap.textContent = safeJson;
                const cloneOrg = docClone.querySelector('#embeddedOrg');
                if (cloneOrg && ORG) cloneOrg.textContent = JSON.stringify(ORG).replace(/<\/script/gi, '<\\/script');
                const cloneDb = docClone.querySelector('#embeddedData');
                if (cloneDb && DB) cloneDb.textContent = JSON.stringify(DB).replace(/<\/script/gi, '<\\/script');

                const fullHtml = '<!DOCTYPE html>\n' + docClone.outerHTML;
                const dt = new Date();
                const stamp = dt.toISOString().slice(0, 10);
                const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `index_honda_alvorada_SALVO_${stamp}.html`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
                writeVaultIDB(snap);
                toast('HTML Salvo com Todos os Dados!', 'Este arquivo já contém 100% das informações alimentadas embutidas.');
            } catch (e) {
                toast('Erro ao gerar HTML salvo', e.message || 'Tente usar Exportar Backup (.json).');
            }
        };

        // Salva automaticamente antes de fechar/recarregar a aba
        window.addEventListener('beforeunload', () => {
            try {
                if (DB && DB.monthsDB) {
                    DB.ts = Date.now();
                    DB.userEdited = true;
                    DB.activeMonth = activeMonth;
                    localStorage.setItem(LS_KEY, JSON.stringify(DB));
                }
                if (ORG) localStorage.setItem(ORG_LS_KEY, JSON.stringify(ORG));
                if (ESCALA_YEAR) localStorage.setItem(ESC_ANNUAL_LS_KEY, JSON.stringify(ESCALA_YEAR));
            } catch (e) {}
        });


        // =========================================================================
        // ABERTURA AUTOMÁTICA NO MÊS ATUAL DO CALENDÁRIO (REAL-TIME)
        // =========================================================================
        const MONTH_PT_NAMES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
        const MONTH_PT_SHORT = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

        function getCurrentCalendarMonthKey() {
            const now = new Date();
            const y = now.getFullYear();
            const m = String(now.getMonth() + 1).padStart(2, '0');
            return `${y}-${m}`;
        }

        function ensureCalendarMonthInProject(mk) {
            if (!mk || !/^\d{4}-\d{2}$/.test(mk) || !DB || !DB.monthsDB) return mk;
            const [yStr, mStr] = mk.split('-');
            const mIdx = Math.max(0, Math.min(11, parseInt(mStr, 10) - 1));
            const fullName = `${MONTH_PT_NAMES[mIdx]} / ${yStr}`;
            const shortName = `${MONTH_PT_SHORT[mIdx]} / ${yStr}`;

            if (!DB.monthsDB[mk]) {
                // Clona estrutura das 9 unidades e metas do último mês disponível, zerando realizados
                const existingKeys = Object.keys(DB.monthsDB).filter(k => /^\d{4}-\d{2}$/.test(k)).sort();
                const refKey = existingKeys[existingKeys.length - 1];
                const refObj = refKey ? DB.monthsDB[refKey] : null;
                const refStores = (refObj && Array.isArray(refObj.stores)) ? refObj.stores : [];
                DB.monthsDB[mk] = {
                    name: fullName,
                    dd: 1,
                    dr: 23,
                    stores: refStores.map(s => ({
                        loja: s.loja,
                        porte: s.porte || 'MEDIO',
                        meta_pecas: Number(s.meta_pecas) || 0,
                        real_pecas: 0,
                        meta_mo: Number(s.meta_mo) || 0,
                        real_mo: 0
                    }))
                };
            }

            // Garante a opção no seletor principal (#monthSelect) e no modal Zerar Mês (#zmMonthSelect)
            ['monthSelect', 'zmMonthSelect'].forEach(selId => {
                const sel = document.getElementById(selId);
                if (!sel) return;
                if (!Array.from(sel.options).some(o => o.value === mk)) {
                    const opt = document.createElement('option');
                    opt.value = mk;
                    opt.textContent = selId === 'zmMonthSelect' ? fullName : shortName;
                    const allOpt = Array.from(sel.options).find(o => o.value === 'ALL_YEAR');
                    if (allOpt) sel.insertBefore(opt, allOpt);
                    else sel.appendChild(opt);
                }
            });

            if (typeof MONTHS !== 'undefined' && Array.isArray(MONTHS) && !MONTHS.some(x => x.k === mk)) {
                MONTHS.push({ k: mk, lbl: fullName, s: MONTH_PT_SHORT[mIdx], short: MONTH_PT_SHORT[mIdx], label: fullName });
                MONTHS.sort((a, b) => a.k.localeCompare(b.k));
            }
            if (typeof ESCALA_YEAR !== 'undefined' && ESCALA_YEAR && !ESCALA_YEAR[mk]) {
                const escKeys = Object.keys(ESCALA_YEAR).filter(k => /^\d{4}-\d{2}$/.test(k)).sort();
                const lastEscKey = escKeys[escKeys.length - 1];
                if (lastEscKey && Array.isArray(ESCALA_YEAR[lastEscKey])) {
                    ESCALA_YEAR[mk] = JSON.parse(JSON.stringify(ESCALA_YEAR[lastEscKey]));
                }
            }
            return mk;
        }

        function setStartupToCurrentCalendarMonth() {
            const curMk = getCurrentCalendarMonthKey();
            ensureCalendarMonthInProject(curMk);
            activeMonth = curMk;
            const ms = document.getElementById('monthSelect');
            if (ms) ms.value = activeMonth;
            if (typeof syncActiveAgForMonth === 'function') syncActiveAgForMonth(activeMonth);
        }


        // =========================================================================
        // MOTOR DE SEGURANÇA CORPORATIVA (SUPABASE AUTH + RBAC + AUDIT + BACKUPS + FILA)
        // =========================================================================
        const SB_CFG_KEY = 'alvorada_sb_cfg_v1';
        const SB_QUEUE_KEY = 'alvorada_sb_retry_queue_v1';
        const SB_LOCAL_AUDIT_KEY = 'alvorada_sb_local_audit_v1';
        const SB_LOCAL_BKP_KEY = 'alvorada_sb_local_backups_v1';
        const DEFAULT_SB_URL = (window.ALVORADA_CONFIG && window.ALVORADA_CONFIG.supabase && window.ALVORADA_CONFIG.supabase.url) || 'https://cvzyfpntygfnweaisyha.supabase.co';
        const DEFAULT_SB_KEY = (window.ALVORADA_CONFIG && window.ALVORADA_CONFIG.supabase && window.ALVORADA_CONFIG.supabase.anonKey) || 'sb_publishable_632Z9-GJ-TT-UVVCFOM3Eg_Jopp-1gH';

        let sbCfg = { url: DEFAULT_SB_URL, anonKey: DEFAULT_SB_KEY, autoSync: true, serverVersion: 1 };
        let sbSession = null; // { access_token, refresh_token, expires_at, user }
        let sbProfile = null; // { id, email, full_name, role, active }
        let sbSyncTimer = null;
        let sbPollTimer = null;
        let sbInFlight = false;
        let sbSecTab = 'status';
        let sbPendingConflict = null;
        let sbLastSnapshotHash = '';

        const ROLE_LABELS = {
            admin: 'Administrador',
            gerente: 'Gerente',
            supervisor: 'Supervisor'
        };

        function loadSbConfig() {
            try {
                const raw = JSON.parse(localStorage.getItem(SB_CFG_KEY) || 'null');
                if (raw && typeof raw === 'object') {
                    sbCfg = {
                        url: (String(raw.url || '').trim() || DEFAULT_SB_URL).replace(/\/+$/, ''),
                        anonKey: String(raw.anonKey || '').trim() || DEFAULT_SB_KEY,
                        autoSync: raw.autoSync !== false,
                        serverVersion: Math.max(1, Number(raw.serverVersion) || 1)
                    };
                }
            } catch (e) {}
            try {
                const sess = JSON.parse(sessionStorage.getItem('alvorada_sb_session_v1') || 'null');
                if (sess && sess.access_token && sess.user) {
                    sbSession = sess;
                }
            } catch (e) {}
        }

        function persistSbConfig() {
            try { localStorage.setItem(SB_CFG_KEY, JSON.stringify(sbCfg)); } catch (e) {}
        }

        function persistSbSession(sess) {
            sbSession = sess || null;
            try {
                if (sess && sess.access_token) {
                    sessionStorage.setItem('alvorada_sb_session_v1', JSON.stringify(sess));
                } else {
                    sessionStorage.removeItem('alvorada_sb_session_v1');
                }
            } catch (e) {}
        }

        function getCurrentUserRole() {
            if (sbProfile && sbProfile.role) return sbProfile.role;
            if (sbSession && sbSession.user) return 'unverified';
            return 'local'; // Modo Local isolado (apenas neste dispositivo, sem envio ao banco compartilhado)
        }

        function hasPermission(level) {
            const role = getCurrentUserRole();
            if (role === 'local') return true; // Operação offline local permitida, porém marcada como Modo Local
            if (role === 'unverified') return false; // Sessão sem perfil confirmado bloqueia escrita até carregar perfil
            if (level === 'admin') return role === 'admin';
            if (level === 'manage') return role === 'admin' || role === 'gerente';
            return true;
        }

        function applyRolePermissionsToUI() {
            const role = getCurrentUserRole();
            const isAuth = Boolean(sbSession && sbSession.access_token && sbSession.user);
            document.body.classList.toggle('role-locked-admin', isAuth && role !== 'admin');
            document.body.classList.toggle('role-locked-manage', isAuth && role === 'supervisor');

            const nameEl = document.getElementById('sbUserPillName');
            const roleEl = document.getElementById('sbUserPillRole');
            const badgeEl = document.getElementById('sbActiveSessionBadge');
            const authBtn = document.getElementById('sbLogoutOrLoginBtn');

            if (isAuth) {
                const disp = (sbProfile && sbProfile.full_name) || sbSession.user.email || 'Usuário';
                if (nameEl) nameEl.textContent = disp.split('@')[0];
                if (roleEl) {
                    roleEl.className = 'sb-role-tag ' + role;
                    roleEl.textContent = ROLE_LABELS[role] || role;
                }
                if (badgeEl) {
                    badgeEl.className = 'status-chip lime';
                    badgeEl.innerHTML = `<i class="fa-solid fa-user-check"></i> ${disp} (${ROLE_LABELS[role] || role})`;
                }
                if (authBtn) {
                    authBtn.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i><span>Sair da Conta</span>';
                }
            } else {
                if (nameEl) nameEl.textContent = 'Entrar';
                if (roleEl) {
                    roleEl.className = 'sb-role-tag local';
                    roleEl.textContent = 'Local';
                }
                if (badgeEl) {
                    badgeEl.className = 'status-chip taupe';
                    badgeEl.innerHTML = '<i class="fa-solid fa-laptop"></i> Modo Local (Sem Sessão Supabase)';
                }
                if (authBtn) {
                    authBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i><span>Fazer Login</span>';
                }
            }
            const llRoleTag = document.getElementById('llMenuRoleTag');
            if (llRoleTag) llRoleTag.textContent = isAuth ? (ROLE_LABELS[role] || role) : 'Local';
            const llVaultTag = document.getElementById('llMenuVaultTag');
            const vaultTxt = document.getElementById('vaultStatusTxt');
            if (llVaultTag && vaultTxt) llVaultTag.textContent = vaultTxt.textContent || 'Salvo';
            const llCloudTag = document.getElementById('llMenuCloudTag');
            const cloudTxt = document.getElementById('cloudStatusTxt');
            if (llCloudTag && cloudTxt) llCloudTag.textContent = cloudTxt.textContent || 'Off';
        }

        function getSbHeaders(useUserToken) {
            const token = (useUserToken && sbSession && sbSession.access_token) ? sbSession.access_token : sbCfg.anonKey;
            return {
                'Content-Type': 'application/json',
                'apikey': sbCfg.anonKey,
                'Authorization': 'Bearer ' + token
            };
        }

        async function refreshSupabaseTokenIfNeeded() {
            if (!sbSession || !sbSession.refresh_token) return false;
            const nowSec = Math.floor(Date.now() / 1000);
            if (sbSession.expires_at && (sbSession.expires_at - nowSec) > 90) return true;
            try {
                const res = await fetch(`${sbCfg.url}/auth/v1/token?grant_type=refresh_token`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'apikey': sbCfg.anonKey },
                    body: JSON.stringify({ refresh_token: sbSession.refresh_token })
                });
                if (!res.ok) return false;
                const data = await res.json();
                if (data && data.access_token) {
                    persistSbSession({
                        access_token: data.access_token,
                        refresh_token: data.refresh_token || sbSession.refresh_token,
                        expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
                        user: data.user || sbSession.user
                    });
                    return true;
                }
            } catch (e) {}
            return false;
        }

        async function fetchMySupabaseProfile() {
            if (!sbSession || !sbSession.user) { sbProfile = null; applyRolePermissionsToUI(); return null; }
            await refreshSupabaseTokenIfNeeded();
            try {
                const q = `${sbCfg.url}/rest/v1/alvorada_profiles?id=eq.${encodeURIComponent(sbSession.user.id)}&select=*`;
                const res = await fetch(q, { headers: getSbHeaders(true) });
                if (res.ok) {
                    const rows = await res.json();
                    if (Array.isArray(rows) && rows.length > 0) {
                        sbProfile = rows[0];
                        if (sbProfile.active === false) {
                            toast('Conta desativada', 'Seu perfil está inativo. Fale com o Administrador.', true);
                            await signOutSupabase(true);
                            return null;
                        }
                        applyRolePermissionsToUI();
                        return sbProfile;
                    }
                }
            } catch (e) {}
            sbProfile = {
                id: sbSession.user.id,
                email: sbSession.user.email || '',
                full_name: (sbSession.user.user_metadata && sbSession.user.user_metadata.full_name) || (sbSession.user.email || 'Usuário').split('@')[0],
                role: 'supervisor',
                active: true
            };
            applyRolePermissionsToUI();
            return sbProfile;
        }

        window.openSbLoginModal = function (errMsg) {
            const errEl = document.getElementById('sbLoginErr');
            if (errEl) {
                if (errMsg) { errEl.textContent = errMsg; errEl.classList.add('show'); }
                else { errEl.textContent = ''; errEl.classList.remove('show'); }
            }
            document.getElementById('sbLoginBackdrop').classList.add('open');
            setTimeout(() => document.getElementById('sbLoginEmail')?.focus(), 80);
        };

        window.closeSbLoginModal = function () {
            document.getElementById('sbLoginBackdrop').classList.remove('open');
        };



        window.submitSupabaseLogin = async function () {
            const email = (document.getElementById('sbLoginEmail')?.value || '').trim();
            const password = (document.getElementById('sbLoginPass')?.value || '');
            const errEl = document.getElementById('sbLoginErr');
            const btn = document.getElementById('sbLoginBtn');
            if (!email || !password) {
                if (errEl) { errEl.textContent = 'Informe e-mail e senha para entrar.'; errEl.classList.add('show'); }
                return;
            }
            if (btn) btn.setAttribute('data-busy', '1');
            if (errEl) errEl.classList.remove('show');
            try {
                const res = await fetch(`${sbCfg.url}/auth/v1/token?grant_type=password`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'apikey': sbCfg.anonKey },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                if (!res.ok || !data.access_token) {
                    throw new Error(data.msg || data.error_description || data.message || 'E-mail ou senha inválidos.');
                }
                persistSbSession({
                    access_token: data.access_token,
                    refresh_token: data.refresh_token,
                    expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
                    user: data.user
                });
                                await fetchMySupabaseProfile();
                closeSbLoginModal();
                toast('Sessão iniciada!', `Bem-vindo, ${(sbProfile && sbProfile.full_name) || email}.`);
                await sbPullState(true);
                await sbFlushRetryQueue(true);
            } catch (err) {
                if (errEl) { errEl.textContent = err.message || 'Falha no login.'; errEl.classList.add('show'); }
            } finally {
                if (btn) btn.removeAttribute('data-busy');
            }
        };

        window.signOutSupabase = async function (silent) {
            try {
                if (sbSession && sbSession.access_token) {
                    await fetch(`${sbCfg.url}/auth/v1/logout`, {
                        method: 'POST',
                        headers: getSbHeaders(true)
                    });
                }
            } catch (e) {}
            persistSbSession(null);
            sbProfile = null;
            applyRolePermissionsToUI();
            if (!silent) {
                toast('Sessão encerrada', 'Você saiu da conta.');
                openSbLoginModal('');
            }
        };

        window.handleSbAuthActionBtn = function () {
            if (sbSession && sbSession.access_token) {
                signOutSupabase(false);
            } else {
                closeSbSecurityModal();
                openSbLoginModal('');
            }
        };

        // Histórico local + fila de pendências para recuperação de falha de sincronização
        function appendLocalAuditEntry(module, action, summary) {
            const actorName = (sbProfile && sbProfile.full_name) || (sbSession && sbSession.user && sbSession.user.email) || 'Operador Local';
            const actorEmail = (sbProfile && sbProfile.email) || (sbSession && sbSession.user && sbSession.user.email) || '';
            const actorRole = getCurrentUserRole();
            const entry = {
                module: module || 'Sistema',
                action: action || 'Alteração',
                summary: summary || 'Dados atualizados',
                user_name: actorName,
                user_email: actorEmail,
                user_role: actorRole,
                ts: new Date().toISOString()
            };
            try {
                const arr = JSON.parse(localStorage.getItem(SB_LOCAL_AUDIT_KEY) || '[]');
                arr.unshift(entry);
                localStorage.setItem(SB_LOCAL_AUDIT_KEY, JSON.stringify(arr.slice(0, 120)));
            } catch (e) {}
            return entry;
        }

        function recordLocalVersionedBackup(snap, reason, module) {
            try {
                const arr = JSON.parse(localStorage.getItem(SB_LOCAL_BKP_KEY) || '[]');
                const actorName = (sbProfile && sbProfile.full_name) || (sbSession && sbSession.user && sbSession.user.email) || 'Operador Local';
                arr.unshift({
                    id: 'local_' + Date.now(),
                    version: sbCfg.serverVersion || 1,
                    reason: reason || 'Salvamento automático',
                    module: module || 'Sistema',
                    created_by_name: actorName,
                    created_at: new Date().toISOString(),
                    payload: snap
                });
                localStorage.setItem(SB_LOCAL_BKP_KEY, JSON.stringify(arr.slice(0, 20)));
            } catch (e) {}
        }

        let sbPendingRepush = null;

        function enqueuePendingSync(item) {
            try {
                const q = JSON.parse(localStorage.getItem(SB_QUEUE_KEY) || '[]');
                const idx = q.findIndex(x => x && x.module === item.module && !x.consolidated);
                if (idx >= 0) {
                    const prev = q[idx];
                    const mergedAud = [].concat(prev.auditEntries || [], item.auditEntries || []).slice(-30);
                    q[idx] = {
                        ...item,
                        batchId: prev.batchId || item.batchId,
                        reason: `${prev.reason || ''} -> ${item.reason || ''}`.replace(/^ -> | -> $/g, '').slice(0, 220),
                        auditEntries: mergedAud,
                        consolidatedCount: (prev.consolidatedCount || 1) + 1
                    };
                } else {
                    q.push(item);
                }
                localStorage.setItem(SB_QUEUE_KEY, JSON.stringify(q));
                if (!sbSession || !sbSession.access_token) {
                    updateCloudStatusUI('error', `Modo Local · ${q.length} pendente(s)`);
                } else {
                    updateCloudStatusUI('error', `Aguardando envio · ${q.length} pendente(s)`);
                }
            } catch (e) {}
        }

        function getPendingSyncQueue() {
            try { return JSON.parse(localStorage.getItem(SB_QUEUE_KEY) || '[]'); } catch (e) { return []; }
        }

        function setPendingSyncQueue(q) {
            try { localStorage.setItem(SB_QUEUE_KEY, JSON.stringify(q)); } catch (e) {}
        }

        window.notifyAuditChange = function (module, action, summary, permLevel) {
            if (permLevel && !hasPermission(permLevel)) {
                const msg = permLevel === 'admin'
                    ? 'Apenas Administrador pode executar esta ação.'
                    : 'Seu perfil não tem permissão para alterar este módulo.';
                toast('Acesso restrito', msg, true);
                return false;
            }
            const auditItem = appendLocalAuditEntry(module, action, summary);
            const snap = buildCloudSnapshot();
            recordLocalVersionedBackup(snap, summary, module);
            scheduleSupabaseSync(module, summary, [auditItem]);
            return true;
        };

        function scheduleSupabaseSync(module, summary, auditEntries) {
            if (!sbCfg.autoSync || !sbCfg.url || !sbCfg.anonKey) return;
            clearTimeout(sbSyncTimer);
            sbSyncTimer = setTimeout(() => {
                window.sbPushState(true, false, module, summary, auditEntries);
            }, 250);
        }

        window.sbPushState = async function (silent, forceAdmin, moduleName, reasonText, auditEntries) {
            const snap = buildCloudSnapshot();
            const batchId = 'b_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
            const mod = moduleName || 'Atualização';
            const rsn = reasonText || ('Atualização em ' + mod);
            const aud = Array.isArray(auditEntries) && auditEntries.length ? auditEntries : [appendLocalAuditEntry(mod, 'Salvar', rsn)];

            if (!sbSession || !sbSession.access_token) {
                enqueuePendingSync({ batchId, module: mod, reason: rsn, auditEntries: aud, payload: snap, ts: Date.now() });
                if (!silent) toast('Salvo na fila local', 'Faça login no Supabase para enviar ao banco em nuvem.');
                return false;
            }

            if (sbInFlight) {
                sbPendingRepush = { silent: true, forceAdmin: Boolean(forceAdmin), moduleName: mod, reasonText: rsn, auditEntries: aud };
                return false;
            }
            sbInFlight = true;
            await refreshSupabaseTokenIfNeeded();
            updateCloudStatusUI('syncing', 'Gravando no Supabase...');

            try {
                const res = await fetch(`${sbCfg.url}/rest/v1/rpc/alvorada_save_state`, {
                    method: 'POST',
                    headers: getSbHeaders(true),
                    body: JSON.stringify({
                        p_expected_version: Number(sbCfg.serverVersion) || 1,
                        p_payload: snap,
                        p_reason: rsn,
                        p_module: mod,
                        p_audit_entries: aud,
                        p_batch_id: batchId,
                        p_force: Boolean(forceAdmin)
                    })
                });
                const out = await res.json();
                if (!res.ok || !out || out.ok === false) {
                    if (out && out.conflict) {
                        sbCfg.serverVersion = Number(out.server_version) || sbCfg.serverVersion;
                        persistSbConfig();
                        updateCloudStatusUI('error', `Conflito: servidor está na v${out.server_version}`);
                        openSbConflictModal(out, snap);
                        return false;
                    }
                    throw new Error((out && out.message) || (out && out.error) || 'Falha ao gravar no Supabase');
                }
                sbCfg.serverVersion = Number(out.version) || (sbCfg.serverVersion + 1);
                sbCfg.lastSyncTs = Date.now();
                try { localStorage.setItem('alvorada_sb_applied_ver_v1', String(sbCfg.serverVersion)); } catch (e) {}
                persistSbConfig();
                updateCloudStatusUI('synced', `Supabase v${sbCfg.serverVersion} · Sincronizado`);
                try { if (sbTabChannel) sbTabChannel.postMessage({ type: 'SYNC_NOW', ver: sbCfg.serverVersion }); } catch (e) {}
                if (!silent) toast('Sincronizado no Supabase!', `Versão v${sbCfg.serverVersion} gravada com auditoria e backup.`);
                return true;
            } catch (err) {
                console.warn('Supabase push falhou, colocando na fila de recuperação:', err);
                enqueuePendingSync({ batchId, module: mod, reason: rsn, auditEntries: aud, payload: snap, ts: Date.now() });
                updateCloudStatusUI('error', 'Sem conexão · Salvo na fila de recuperação');
                if (!silent) toast('Sem conexão com o banco', 'Alteração salva na fila; será reenviada automaticamente.', true);
                return false;
            } finally {
                sbInFlight = false;
                if (sbPendingRepush) {
                    const nextPush = sbPendingRepush;
                    sbPendingRepush = null;
                    setTimeout(() => {
                        window.sbPushState(nextPush.silent, nextPush.forceAdmin, nextPush.moduleName, nextPush.reasonText, nextPush.auditEntries);
                    }, 120);
                }
            }
        };

        window.sbFlushRetryQueue = async function (silent) {
            const q = getPendingSyncQueue();
            if (!q.length) {
                if (!silent) toast('Fila limpa', 'Nenhuma alteração pendente de reenvio.');
                return;
            }
            if (!sbSession || !sbSession.access_token) {
                if (!silent) toast('Login necessário', 'Entre na sua conta para reenviar as pendências.', true);
                return;
            }
            const remaining = [];
            let sent = 0;
            for (const item of q) {
                try {
                    await refreshSupabaseTokenIfNeeded();
                    const res = await fetch(`${sbCfg.url}/rest/v1/rpc/alvorada_save_state`, {
                        method: 'POST',
                        headers: getSbHeaders(true),
                        body: JSON.stringify({
                            p_expected_version: Number(sbCfg.serverVersion) || 1,
                            p_payload: item.payload,
                            p_reason: item.reason || 'Recuperação de fila',
                            p_module: item.module || 'Fila',
                            p_audit_entries: item.auditEntries || [],
                            p_batch_id: item.batchId,
                            p_force: false
                        })
                    });
                    const out = await res.json();
                    if (res.ok && out && out.ok) {
                        sbCfg.serverVersion = Number(out.version) || sbCfg.serverVersion;
                        sent++;
                    } else if (out && out.conflict) {
                        sbCfg.serverVersion = Number(out.server_version) || sbCfg.serverVersion;
                        openSbConflictModal(out, item.payload);
                        remaining.push(item);
                        break;
                    } else {
                        remaining.push(item);
                    }
                } catch (e) {
                    remaining.push(item);
                }
            }
            setPendingSyncQueue(remaining);
            persistSbConfig();
            if (sent > 0) {
                sbCfg.lastSyncTs = Date.now();
                persistSbConfig();
                updateCloudStatusUI('synced', `Supabase v${sbCfg.serverVersion} · Fila recuperada`);
                if (!silent) toast('Fila recuperada!', `${sent} alteração(ões) enviada(s) ao Supabase.`);
            }
        };

        window.sbPullState = async function (silent) {
            if (!sbSession || !sbSession.access_token) return false;
            await refreshSupabaseTokenIfNeeded();
            try {
                const res = await fetch(`${sbCfg.url}/rest/v1/alvorada_state?id=eq.main&select=*`, {
                    headers: getSbHeaders(true)
                });
                if (!res.ok) return false;
                const rows = await res.json();
                if (!Array.isArray(rows) || !rows.length) return false;
                const row = rows[0];
                const remoteVer = Number(row.version) || 1;
                sbCfg.serverVersion = Math.max(sbCfg.serverVersion, remoteVer);
                persistSbConfig();

                if (row.payload && row.payload.db && row.payload.db.monthsDB) {
                    const remoteTs = Number(row.payload.ts) || 0;
                    const localTs = Number(DB && DB.ts) || 0;
                    const appliedVer = Number(localStorage.getItem('alvorada_sb_applied_ver_v1')) || 0;
                    const hasUnappliedRemote = (remoteVer > appliedVer) && (remoteTs > localTs + 250 || appliedVer === 0);
                    if (hasUnappliedRemote) {
                        isApplyingCloudPull = true;
                        try {
                            applyFullProjectSnapshot(row.payload, true);
                            try { localStorage.setItem('alvorada_sb_applied_ver_v1', String(remoteVer)); } catch (e) {}
                            if (typeof renderAll === 'function') renderAll();
                        } finally {
                            isApplyingCloudPull = false;
                        }
                        if (!silent) toast('Dados sincronizados', `Versão v${remoteVer} carregada do Supabase.`);
                    } else {
                        try { localStorage.setItem('alvorada_sb_applied_ver_v1', String(remoteVer)); } catch (e) {}
                        if (!silent) toast('Tudo sincronizado', `Já na versão mais recente (v${remoteVer}).`);
                    }
                }
                sbCfg.lastSyncTs = Date.now();
                persistSbConfig();
                updateCloudStatusUI('synced', `Supabase v${sbCfg.serverVersion} · Atualizado`);
                if (!silent) toast('Dados sincronizados', `Versão v${sbCfg.serverVersion} carregada do Supabase.`);
                return true;
            } catch (e) {
                return false;
            }
        };

        function openSbConflictModal(conflictInfo, localSnap) {
            sbPendingConflict = { conflictInfo, localSnap };
            const t = document.getElementById('sbcTitle');
            const m = document.getElementById('sbcMeta');
            const fBtn = document.getElementById('sbcForceBtn');
            if (t) t.textContent = `Servidor está na versão v${conflictInfo.server_version || '?'}`;
            if (m) {
                const dt = conflictInfo.updated_at ? new Date(conflictInfo.updated_at).toLocaleString('pt-BR') : '';
                m.textContent = `Alterado por ${conflictInfo.updated_by_name || 'outro usuário'} ${dt ? 'em ' + dt : ''}`;
            }
            if (fBtn) {
                fBtn.style.display = getCurrentUserRole() === 'admin' ? 'inline-flex' : 'none';
            }
            document.getElementById('sbConflictModal').classList.add('open');
        }

        window.closeSbConflictModal = function () {
            document.getElementById('sbConflictModal').classList.remove('open');
        };

        window.resolveConflictAcceptServer = function () {
            const c = sbPendingConflict;
            closeSbConflictModal();
            if (c && c.conflictInfo && c.conflictInfo.server_payload) {
                isApplyingCloudPull = true;
                try {
                    applyFullProjectSnapshot(c.conflictInfo.server_payload, true);
                    sbCfg.serverVersion = Number(c.conflictInfo.server_version) || sbCfg.serverVersion;
                    try { localStorage.setItem('alvorada_sb_applied_ver_v1', String(sbCfg.serverVersion)); } catch (e) {}
                    persistSbConfig();
                } finally {
                    isApplyingCloudPull = false;
                }
                toast('Versão do servidor aplicada', `Painel atualizado para v${sbCfg.serverVersion}.`);
            }
            sbPendingConflict = null;
        };

        window.resolveConflictForceAdmin = async function () {
            if (getCurrentUserRole() !== 'admin') return;
            closeSbConflictModal();
            await window.sbPushState(false, true, 'Resolução de Conflito', 'Admin forçou gravação sobre versão anterior');
            sbPendingConflict = null;
        };

        window.openSbSecurityModal = function (tab) {
            if (tab) sbSecTab = tab;
            applyRolePermissionsToUI();
            document.querySelectorAll('#sbSecTabs .chip-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-sbt') === sbSecTab);
            });
            document.getElementById('sbSecurityModal').classList.add('open');
            renderSbSecurityTab();
        };

        window.closeSbSecurityModal = function () {
            document.getElementById('sbSecurityModal').classList.remove('open');
        };

        window.setSbSecTab = function (tab) {
            sbSecTab = tab;
            document.querySelectorAll('#sbSecTabs .chip-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-sbt') === tab);
            });
            renderSbSecurityTab();
        };

        async function renderSbSecurityTab() {
            const body = document.getElementById('sbSecBody');
            if (!body) return;
            const pendingQ = getPendingSyncQueue();
            const isAuth = Boolean(sbSession && sbSession.access_token && sbSession.user);

            if (sbSecTab === 'status') {
                body.innerHTML = `
                    <div class="vault-summary-grid">
                        <div class="vault-stat"><small>Versão Servidor</small><strong>v${sbCfg.serverVersion || 1}</strong></div>
                        <div class="vault-stat"><small>Seu Cargo</small><strong>${ROLE_LABELS[getCurrentUserRole()] || 'Local'}</strong></div>
                        <div class="vault-stat"><small>Fila Pendente</small><strong>${pendingQ.length} item(ns)</strong></div>
                        <div class="vault-stat"><small>Comunicação</small><strong>HTTPS + JWT</strong></div>
                    </div>
                    <div class="cloud-steps-box">
                        <strong style="color:var(--text-1);">Matriz de Permissões Ativa:</strong>
                        <ol>
                            <li><strong>Administrador:</strong> acesso total, gerencia cargos de usuários, restaura backups, zera mês e restaura base.</li>
                            <li><strong>Gerente:</strong> edita metas, KPIs, quinzenal, escala, organograma e mercadorias; não zera mês nem altera perfis.</li>
                            <li><strong>Supervisor:</strong> opera rotina diária (escala, organograma, agenda, alocação); bloqueado para metas financeiras e zerar mês.</li>
                        </ol>
                    </div>
                    ${pendingQ.length ? `<div class="sb-log-item"><div class="sb-log-title">Itens na fila de recuperação (${pendingQ.length})</div><div class="sb-log-sub">Serão enviados assim que a conexão estiver disponível e autenticada.</div></div>` : ''}
                `;
            } else if (sbSecTab === 'audit') {
                body.innerHTML = '<div style="font-size:12px;color:var(--text-3);padding:8px;">Carregando histórico de alterações...</div>';
                let rows = [];
                if (isAuth) {
                    try {
                        await refreshSupabaseTokenIfNeeded();
                        const r = await fetch(`${sbCfg.url}/rest/v1/alvorada_audit_log?order=created_at.desc&limit=50`, { headers: getSbHeaders(true) });
                        if (r.ok) rows = await r.json();
                    } catch (e) {}
                }
                if (!Array.isArray(rows) || !rows.length) {
                    try { rows = JSON.parse(localStorage.getItem(SB_LOCAL_AUDIT_KEY) || '[]'); } catch (e) { rows = []; }
                }
                if (!rows.length) {
                    body.innerHTML = '<div class="sb-log-item"><div class="sb-log-title">Nenhuma alteração registrada ainda</div><div class="sb-log-sub">Cada edição de meta, escala, organograma ou planilha será registrada aqui com autor e data/hora.</div></div>';
                    return;
                }
                body.innerHTML = rows.map(item => {
                    const dt = item.created_at || item.ts || '';
                    const dtStr = dt ? new Date(dt).toLocaleString('pt-BR') : '';
                    const verTag = item.version ? ` · v${item.version}` : '';
                    return `
                        <div class="sb-log-item">
                            <div class="sb-log-top">
                                <span><strong style="color:var(--text-1);">${esc(item.user_name || 'Usuário')}</strong> (${esc(ROLE_LABELS[item.user_role] || item.user_role || '')})${verTag}</span>
                                <span>${esc(dtStr)}</span>
                            </div>
                            <div class="sb-log-title">[${esc(item.module || 'Sistema')}] ${esc(item.action || 'Alteração')}</div>
                            <div class="sb-log-sub">${esc(item.summary || '')}</div>
                        </div>
                    `;
                }).join('');
            } else if (sbSecTab === 'backups') {
                body.innerHTML = '<div style="font-size:12px;color:var(--text-3);padding:8px;">Carregando versões de backup...</div>';
                let bkps = [];
                if (isAuth && ['admin', 'gerente'].includes(getCurrentUserRole())) {
                    try {
                        await refreshSupabaseTokenIfNeeded();
                        const r = await fetch(`${sbCfg.url}/rest/v1/alvorada_backups?select=id,version,reason,module,created_by_name,created_by_role,created_at&order=version.desc&limit=30`, { headers: getSbHeaders(true) });
                        if (r.ok) bkps = await r.json();
                    } catch (e) {}
                }
                if (!Array.isArray(bkps) || !bkps.length) {
                    try { bkps = JSON.parse(localStorage.getItem(SB_LOCAL_BKP_KEY) || '[]'); } catch (e) { bkps = []; }
                }
                if (!bkps.length) {
                    body.innerHTML = '<div class="sb-log-item"><div class="sb-log-title">Nenhum backup versionado ainda</div></div>';
                    return;
                }
                const canRestore = getCurrentUserRole() === 'admin';
                body.innerHTML = bkps.map(b => {
                    const dtStr = b.created_at ? new Date(b.created_at).toLocaleString('pt-BR') : '';
                    const isRemote = typeof b.id === 'number';
                    return `
                        <div class="sb-log-item">
                            <div class="sb-log-top">
                                <span><strong>Versão v${b.version || 1}</strong> · ${esc(b.created_by_name || 'Sistema')}</span>
                                <span>${esc(dtStr)}</span>
                            </div>
                            <div class="sb-log-title">[${esc(b.module || 'Sistema')}] ${esc(b.reason || 'Backup automático')}</div>
                            <div style="display:flex;justify-content:flex-end;margin-top:4px;">
                                ${canRestore ? `<button type="button" class="merc-mini-btn lime" onclick="sbRestoreVersion(${b.id}, '${esc(String(b.id))}')"><i class="fa-solid fa-rotate-left"></i> Restaurar esta versão</button>` : '<span style="font-size:10.5px;color:var(--text-3);">Restauração restrita ao Administrador</span>'}
                            </div>
                        </div>
                    `;
                }).join('');
            } else if (sbSecTab === 'users') {
                if (!isAuth) {
                    body.innerHTML = '<div class="sb-log-item"><div class="sb-log-title">Faça login para visualizar os perfis cadastrados</div></div>';
                    return;
                }
                let profs = [];
                try {
                    const r = await fetch(`${sbCfg.url}/rest/v1/alvorada_profiles?select=*&order=created_at.asc`, { headers: getSbHeaders(true) });
                    if (r.ok) profs = await r.json();
                } catch (e) {}
                const isAdmin = getCurrentUserRole() === 'admin';
                body.innerHTML = `
                    <div style="font-size:11.5px;color:var(--text-2);">Novos usuários são criados em <strong>Supabase → Authentication → Users</strong>. Aqui você define o cargo (<strong>Admin</strong>, <strong>Gerente</strong> ou <strong>Supervisor</strong>).</div>
                    ${(profs || []).map(p => `
                        <div class="sb-log-item">
                            <div class="sb-log-top">
                                <span><strong style="color:var(--text-1);">${esc(p.full_name)}</strong> · ${esc(p.email)}</span>
                                <span class="sb-role-tag ${esc(p.role)}">${esc(ROLE_LABELS[p.role] || p.role)}</span>
                            </div>
                            ${isAdmin ? `
                                <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
                                    <select class="esc-inline-select" onchange="sbUpdateUserRole('${p.id}', this.value)">
                                        <option value="admin" ${p.role === 'admin' ? 'selected' : ''}>Administrador</option>
                                        <option value="gerente" ${p.role === 'gerente' ? 'selected' : ''}>Gerente</option>
                                        <option value="supervisor" ${p.role === 'supervisor' ? 'selected' : ''}>Supervisor</option>
                                    </select>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                `;
            } else if (sbSecTab === 'config') {
                body.innerHTML = `
                    <div>
                        <label class="f-label">Supabase Project URL</label>
                        <input id="sbcUrlInput" type="url" class="f-input" value="${esc(sbCfg.url)}">
                    </div>
                    <div>
                        <label class="f-label">Supabase Public Key (anon / publishable)</label>
                        <input id="sbcKeyInput" type="text" class="f-input" value="${esc(sbCfg.anonKey)}">
                    </div>
                    <label class="snap-check-lbl">
                        <input type="checkbox" id="sbcAutoChk" ${sbCfg.autoSync ? 'checked' : ''}>
                        Sincronizar automaticamente alterações com o Supabase
                    </label>
                    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
                        <button type="button" class="btn-lime" onclick="saveSupabaseConnectionConfig()"><i class="fa-solid fa-check"></i><span>Salvar Conexão</span></button>
                    </div>
                `;
            }
        }

        window.saveSupabaseConnectionConfig = function () {
            const u = (document.getElementById('sbcUrlInput')?.value || '').trim().replace(/\/+$/, '');
            const k = (document.getElementById('sbcKeyInput')?.value || '').trim();
            const a = Boolean(document.getElementById('sbcAutoChk')?.checked);
            if (!u || !k) { toast('Campos obrigatórios', 'Informe URL e chave pública do Supabase.', true); return; }
            sbCfg.url = u;
            sbCfg.anonKey = k;
            sbCfg.autoSync = a;
            persistSbConfig();
            toast('Conexão Supabase salva', 'Configuração atualizada com sucesso.');
            renderSbSecurityTab();
        };

        window.sbUpdateUserRole = async function (userId, newRole) {
            if (getCurrentUserRole() !== 'admin') { toast('Acesso negado', 'Apenas Administrador pode alterar cargos.', true); return; }
            await refreshSupabaseTokenIfNeeded();
            try {
                const r = await fetch(`${sbCfg.url}/rest/v1/alvorada_profiles?id=eq.${encodeURIComponent(userId)}`, {
                    method: 'PATCH',
                    headers: { ...getSbHeaders(true), 'Prefer': 'return=representation' },
                    body: JSON.stringify({ role: newRole, updated_at: new Date().toISOString() })
                });
                if (!r.ok) throw new Error('Falha ao atualizar cargo');
                await fetchMySupabaseProfile();
                toast('Cargo atualizado', `Novo cargo: ${ROLE_LABELS[newRole] || newRole}.`);
                renderSbSecurityTab();
            } catch (e) {
                toast('Erro ao alterar cargo', e.message || 'Verifique permissões.', true);
            }
        };

        window.sbRestoreVersion = async function (remoteId, localId) {
            if (getCurrentUserRole() !== 'admin') { toast('Acesso negado', 'Apenas Administrador pode restaurar versões.', true); return; }
            if (!confirm('Restaurar esta versão de backup? Isso registrará uma nova versão na auditoria.')) return;
            if (remoteId && sbSession && sbSession.access_token) {
                await refreshSupabaseTokenIfNeeded();
                try {
                    const r = await fetch(`${sbCfg.url}/rest/v1/rpc/alvorada_restore_backup`, {
                        method: 'POST',
                        headers: getSbHeaders(true),
                        body: JSON.stringify({ p_backup_id: Number(remoteId) })
                    });
                    const out = await r.json();
                    if (r.ok && out && out.ok && out.payload) {
                        sbCfg.serverVersion = Number(out.version) || (sbCfg.serverVersion + 1);
                        persistSbConfig();
                        isApplyingCloudPull = true;
                        try { applyFullProjectSnapshot(out.payload, true); } finally { isApplyingCloudPull = false; }
                        toast('Versão restaurada!', `Estado restaurado para v${sbCfg.serverVersion}.`);
                        renderSbSecurityTab();
                        return;
                    }
                } catch (e) {}
            }
            try {
                const arr = JSON.parse(localStorage.getItem(SB_LOCAL_BKP_KEY) || '[]');
                const found = arr.find(x => String(x.id) === String(localId || remoteId));
                if (found && found.payload) {
                    applyFullProjectSnapshot(found.payload, false);
                    renderSbSecurityTab();
                }
            } catch (e) {}
        };

        let sbRealtimeWs = null;
        let sbRealtimeHeartbeat = null;
        let sbRealtimeReconnectTimer = null;
        let sbTabChannel = null;

        function startSupabaseRealtimeSocket() {
            if (!sbSession || !sbSession.access_token || !sbCfg.url || !sbCfg.anonKey || !sbCfg.autoSync) return;
            try {
                if (sbRealtimeWs && (sbRealtimeWs.readyState === WebSocket.OPEN || sbRealtimeWs.readyState === WebSocket.CONNECTING)) {
                    return;
                }
                const wsBase = sbCfg.url.replace(/^https:\/\//i, 'wss://').replace(/^http:\/\//i, 'ws://').replace(/\/+$/, '');
                const wsUrl = `${wsBase}/realtime/v1/websocket?apikey=${encodeURIComponent(sbCfg.anonKey)}&vsn=1.0.0`;
                const ws = new WebSocket(wsUrl);
                sbRealtimeWs = ws;

                ws.onopen = () => {
                    try {
                        ws.send(JSON.stringify({
                            topic: 'realtime:public:alvorada_state',
                            event: 'phx_join',
                            payload: {
                                config: {
                                    broadcast: { self: false },
                                    presence: { key: '' },
                                    postgres_changes: [{ event: '*', schema: 'public', table: 'alvorada_state' }]
                                },
                                access_token: sbSession.access_token
                            },
                            ref: '1'
                        }));
                    } catch (e) {}
                    clearInterval(sbRealtimeHeartbeat);
                    sbRealtimeHeartbeat = setInterval(() => {
                        if (ws.readyState === WebSocket.OPEN) {
                            try { ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(Date.now()) })); } catch (e) {}
                        }
                    }, 20000);
                };

                ws.onmessage = (ev) => {
                    try {
                        const msg = JSON.parse(ev.data);
                        if (msg && msg.event === 'postgres_changes' && msg.payload && msg.payload.data) {
                            const rec = msg.payload.data.record || {};
                            const newVer = Number(rec.version) || 0;
                            const appliedVer = Number(localStorage.getItem('alvorada_sb_applied_ver_v1')) || 0;
                            if (newVer > appliedVer || newVer === 0) {
                                sbPullState(true);
                            }
                        }
                    } catch (e) {}
                };

                ws.onclose = () => {
                    clearInterval(sbRealtimeHeartbeat);
                    sbRealtimeWs = null;
                    clearTimeout(sbRealtimeReconnectTimer);
                    sbRealtimeReconnectTimer = setTimeout(() => {
                        if (!document.hidden) startSupabaseRealtimeSocket();
                    }, 3000);
                };

                ws.onerror = () => {
                    try { ws.close(); } catch (e) {}
                };
            } catch (e) {}
        }

        function startSupabaseWatcher() {
            clearInterval(sbPollTimer);
            sbPollTimer = setInterval(() => {
                if (!document.hidden && sbSession && sbSession.access_token && sbCfg.autoSync) {
                    sbFlushRetryQueue(true);
                    sbPullState(true);
                    if (!sbRealtimeWs || sbRealtimeWs.readyState !== WebSocket.OPEN) {
                        startSupabaseRealtimeSocket();
                    }
                }
            }, 3500);

            try {
                if ('BroadcastChannel' in window && !sbTabChannel) {
                    sbTabChannel = new BroadcastChannel('alvorada_instant_sync_v1');
                    sbTabChannel.onmessage = (e) => {
                        if (e && e.data && e.data.type === 'SYNC_NOW' && !isApplyingCloudPull) {
                            sbPullState(true);
                        }
                    };
                }
            } catch (e) {}

            window.addEventListener('storage', (e) => {
                if (!e || !e.key || isApplyingCloudPull) return;
                if (e.key === LS_KEY || e.key === ORG_LS_KEY || e.key === ESC_ANNUAL_LS_KEY || e.key === MERC_LS_KEY || e.key === ALLOC_LS_KEY) {
                    try {
                        loadDB(); loadAlocacao(); loadMercadorias(); loadOrg(); loadEscala();
                        if (typeof renderAll === 'function') renderAll();
                    } catch (err) {}
                }
            });

            window.addEventListener('online', () => {
                if (sbSession && sbSession.access_token) {
                    sbFlushRetryQueue(true);
                    sbPullState(true);
                    startSupabaseRealtimeSocket();
                }
            });
            window.addEventListener('focus', () => {
                if (sbSession && sbSession.access_token && sbCfg.autoSync) {
                    sbPullState(true);
                    startSupabaseRealtimeSocket();
                }
            });
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && sbSession && sbSession.access_token && sbCfg.autoSync) {
                    sbPullState(true);
                    startSupabaseRealtimeSocket();
                }
            });
            startSupabaseRealtimeSocket();
        }

        // Boot
        initAppTheme();
        applyMobileMode();
        loadDB();
        loadAlocacao();
        loadMercadorias();
        loadOrg();
        loadEscala();
        syncMasterOrganogramaToProject();
        hydrateFromEmbeddedSnapshotIfNeeded();
        setStartupToCurrentCalendarMonth();
        renderAll();
        hydrateFromVaultIDBIfNeeded().then(() => {
            setStartupToCurrentCalendarMonth();
            renderAll();
        });
        loadSbConfig();
        applyRolePermissionsToUI();
        startSupabaseWatcher();
        if (sbSession && sbSession.access_token) {
            fetchMySupabaseProfile().then(() => {
                sbFlushRetryQueue(true);
                sbPullState(true);
                startSupabaseRealtimeSocket();
            });
        } else {
            setTimeout(() => {
                if (!sbSession) openSbLoginModal('');
            }, 180);
        }
        loadCloudConfig();
        cloudReady = true;
    })();

// ==================== MÓDULO ESTOQUE INTEL & CRUZAMENTO CLIENTES ====================
(function () {
        const _fmtBRL = (v) => {
            const n = Number(v) || 0;
            return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        };
        const _fmtBRL0 = (v) => {
            const n = Math.round(Number(v) || 0);
            return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
        };
        const _fmtNum = (v) => (Number(v) || 0).toLocaleString('pt-BR');
        const _esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const _toast = (title, msg) => {
            if (typeof window.toast === 'function') {
                try { window.toast(title, msg); return; } catch (e) {}
            }
            console.log('[Estoque]', title, msg);
        };

        
        let EST_INTEL = {};
        try {
            const embIntelEl = document.getElementById('embeddedEstoqueIntel');
            if (embIntelEl && embIntelEl.textContent) {
                EST_INTEL = JSON.parse(embIntelEl.textContent);
            }
        } catch (e) {
            console.error('[Estoque] Erro ao ler embeddedEstoqueIntel:', e);
        }
        window.EST_INTEL = EST_INTEL;

        const CATALOG = window.CATALOG = EST_INTEL.catalog || {};
        const META_STATS = window.META_STATS = EST_INTEL.meta || {
            mvSkusTotal: 2732, mvQtdTotal: 31675, mvQtdOs: 25119, mvQtdVarejo: 6556,
            obSkusTotal: 2503, obSaldoTotal: 17767.85, obValorTotal: 547159.37, overlapCount: 214
        };
        const TOP_VENDIDOS = window.TOP_VENDIDOS = Array.isArray(EST_INTEL.topVendidos) ? EST_INTEL.topVendidos : [];
        const TOP_OBSOLETOS = window.TOP_OBSOLETOS = Array.isArray(EST_INTEL.topObsoletos) ? EST_INTEL.topObsoletos : [];

        const HONDA_MID_MODELS = Object.assign({
            'KVS': 'CG 160 Titan / Fan / Start / Cargo',
            'K1S': 'CG 160 (2022+)',
            'KRM': 'CG 150 Titan / Fan / Job',
            'KVR': 'CG 150 Mix / Flex',
            'KSP': 'CG 150 Sport',
            'KGA': 'CG 125 Titan / Fan (2000-2008)',
            'KWG': 'CG 125 Fan / Cargo (2009-2015)',
            'KY0': 'CG 125 Today / Titan 99',
            'KBW': 'CG 125 Cargo / Fan',
            'KZZ': 'CG 125 Fan (2014+)',
            'KRE': 'NXR 160 Bros / XRE 190',
            'K2G': 'NXR 160 Bros (2022+)',
            'K68': 'XRE 190',
            'KRN': 'NXR 150 Bros (2003-2005)',
            'KPT': 'NXR 150 Bros (2006-2008)',
            'KY7': 'NXR 125 Bros',
            'KSS': 'Biz 125 (Injeção / Flex)',
            'K1H': 'Biz 110i / Biz 125 (2018+)',
            'K69': 'Biz 125 (2016+)',
            'KPH': 'Biz 125 (2006-2010)',
            'KWB': 'Biz 125+',
            'K65': 'Biz 110i',
            'K19': 'Biz 110i',
            'KWW': 'Wave / Biz 110',
            'KWT': 'XRE 300 / CB 300R',
            'K2T': 'XRE 300 (2019+)',
            'K87': 'CB 250F Twister',
            'K31': 'CB Twister 250',
            'KVK': 'CB 300R / XRE 300',
            'KWF': 'CB 300R',
            'MGC': 'CB 500F / CB 500X / CBR 500R',
            'MGZ': 'CB 500F / CBR 500R',
            'MKP': 'CB 500X',
            'ML7': 'NC 750X',
            'MGS': 'NC 700X',
            'MFT': 'Hornet CB 600F',
            'MFG': 'CBR 600RR',
            'K81': 'PCX 150',
            'K97': 'PCX 150 (2019+)',
            'K1Y': 'PCX 160',
            'K0V': 'Elite 125',
            'K80': 'SH 150i / SH 300i',
            'K53': 'SH 300i',
            'KZZ': 'Pop 110i',
            'K62': 'Pop 110i',
            'KZK': 'Pop 100',
            'KZV': 'Pop 100'
        }, EST_INTEL.modelMap || {});

        function extractMidCode(code) {
            const c = String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (c.length >= 8) {
                const body = c.startsWith('H') ? c.slice(6, 9) : c.slice(5, 8);
                if (/^[A-Z0-9]{3}$/.test(body)) return body;
            }
            const m = c.match(/\d{4,5}([A-Z0-9]{3})[A-Z0-9]{2,4}/);
            return m ? m[1] : '';
        }

        function resolveHondaModelByCodeOrDesc(cod, desc, hint) {
            const c = String(cod || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
            const d = String(desc || '').trim().toUpperCase();
            const h = String(hint || '').trim().toUpperCase();
            const combined = `${d} ${h}`;

            if (c && CATALOG[c] && CATALOG[c].m && CATALOG[c].m !== 'Linha Honda Genuína (Geral)') {
                return { modelo: CATALOG[c].m, familia: CATALOG[c].f || 'LINHA HONDA', catInfo: CATALOG[c] };
            }

            const rules = [
                [/CG\s*160|TITAN\s*160|FAN\s*160|START\s*160|CARGO\s*160/i, 'CG 160 Titan / Fan / Start', 'CG 160'],
                [/CG\s*150|TITAN\s*150|FAN\s*150/i, 'CG 150 Titan / Fan', 'CG 150'],
                [/CG\s*125|TITAN\s*125|FAN\s*125|TODAY/i, 'CG 125 Titan / Fan', 'CG 125'],
                [/BROS\s*160|NXR\s*160/i, 'NXR 160 Bros', 'BROS 160'],
                [/BROS\s*150|NXR\s*150/i, 'NXR 150 Bros', 'BROS 150'],
                [/BIZ\s*125/i, 'Biz 125', 'BIZ 125'],
                [/BIZ\s*110|POP\s*110/i, 'Biz 110i / Pop 110i', 'BIZ / POP 110'],
                [/XRE\s*300|CB\s*300/i, 'XRE 300 / CB 300R', 'XRE / CB 300'],
                [/XRE\s*190/i, 'XRE 190', 'XRE 190'],
                [/TWISTER|CB\s*250/i, 'CB 250F Twister', 'CB 250F'],
                [/PCX/i, 'PCX 150 / 160', 'PCX'],
                [/CB\s*500|CBR\s*500/i, 'CB 500F / CB 500X', 'CB 500'],
                [/NC\s*750|NC\s*700/i, 'NC 750X / NC 700X', 'NC 750']
            ];
            for (const [rx, mdl, fam] of rules) {
                if (rx.test(combined)) return { modelo: mdl, familia: fam, catInfo: CATALOG[c] || null };
            }

            const mid = extractMidCode(c);
            if (mid && HONDA_MID_MODELS[mid]) {
                const mdl = HONDA_MID_MODELS[mid];
                const fam = mdl.split('/')[0].trim().toUpperCase();
                return { modelo: mdl, familia: fam, catInfo: CATALOG[c] || null };
            }

            if (/OLEO|ÓLEO|LUBRIF|GRAXA|DESCARBONIZANTE|FLUIDO|ADITIVO|LIMPA/i.test(combined)) {
                return { modelo: 'Linha Honda (Óleos & Revisão)', familia: 'ÓLEOS / REVISÃO', catInfo: CATALOG[c] || null };
            }

            return { modelo: 'Linha Honda Genuína', familia: 'GERAL HONDA', catInfo: CATALOG[c] || null };
        }

        function fmtEstTempo(dias) {
            const d = Math.max(0, Math.round(Number(dias) || 0));
            const years = Math.floor(d / 365);
            const months = Math.min(11, Math.floor((d % 365) / 30));
            return `${years}.${months}m`;
        }

        function buildStrategyForItem(item) {
            if (item.kind === 'OBSOLETO') {
                const tempoFmt = fmtEstTempo(item.dias);
                if (item.qtd26 > 0) {
                    return `Item tem saída de <strong>${_fmtNum(item.qtd26)} un. em 2026</strong> apesar de constar parado há <strong>${tempoFmt} (${_fmtNum(item.dias)} dias parados)</strong>: vincular a orçamentos de revisão na oficina e avisar clientes do modelo.`;
                }
                if (item.dias > 1400) {
                    return `Parado há <strong>${tempoFmt} (${_fmtNum(item.dias)} dias parados)</strong>: ofertar em combo/desconto de pátio ou transferir entre PAVs com demanda do modelo.`;
                }
                return `Parado há <strong>${tempoFmt} (${_fmtNum(item.dias)} dias parados)</strong>: acionar consultores e balcão para oferta ativa em O.S. e clientes da base.`;
            }
            return `Item de alto giro em 2026 (<strong>${_fmtNum(item.qtd)} un.</strong>): manter estoque de segurança para não perder venda de balcão e revisão.`;
        }

        let estMode = 'matriz';
        let selectedEstModels = null; // null = todos os modelos selecionados
        let selectedEstItems = null;  // null = todos os itens selecionados
        let estClientRows = [
            { nome: 'Carlos Almeida', fone: '(98) 99100-0001', motoInput: 'NXR 160 Bros', codInput: '37200KRE901' },
            { nome: 'Marina Souza', fone: '(98) 99100-0002', motoInput: 'Biz 125', codInput: '52490KSSJ31' },
            { nome: 'Rafael Costa', fone: '(98) 99100-0003', motoInput: 'CG 160 Titan', codInput: '06410KVS600' }
        ];

        let _estCatalogCache = null;
        let _estCatalogCacheKey = '';
        window.invalidateEstoqueCache = function () {
            _estCatalogCache = null;
            _estCatalogCacheKey = '';
        };

        function buildUnifiedEstoqueCatalog() {
            const key = `${TOP_OBSOLETOS.length}|${TOP_VENDIDOS.length}|${META_STATS.obValorTotal || 0}|${META_STATS.mvQtdTotal || 0}`;
            if (_estCatalogCache && _estCatalogCacheKey === key) return _estCatalogCache;
            const byCode = new Map();
            TOP_OBSOLETOS.forEach(it => {
                const cod = String(it.cod || '').trim().toUpperCase();
                if (!cod) return;
                const res = resolveHondaModelByCodeOrDesc(cod, it.desc, it.modelo);
                const cat = CATALOG[cod];
                const saldo = Number(it.saldo) || 0;
                const valor = Number(it.valor) || 0;
                const dias = Number(it.dias) || 0;
                const qtd26 = (cat && cat.q26) ? Number(cat.q26) : 0;
                byCode.set(cod, {
                    cod,
                    desc: String(it.desc || cod).trim(),
                    modelo: res.modelo,
                    familia: res.familia,
                    xyz: String(it.xyz || 'Z').toUpperCase(),
                    saldo,
                    valor,
                    custoUnit: saldo > 0 ? valor / saldo : 0,
                    dias,
                    anos: Number((dias / 365).toFixed(1)),
                    giro26: qtd26,
                    hasObs: true,
                    hasGiro: qtd26 > 0
                });
            });

            TOP_VENDIDOS.forEach(it => {
                const cod = String(it.cod || '').trim().toUpperCase();
                if (!cod) return;
                const res = resolveHondaModelByCodeOrDesc(cod, it.desc, it.modelo);
                const qtd = Number(it.qtd) || 0;
                if (byCode.has(cod)) {
                    const ex = byCode.get(cod);
                    ex.giro26 = Math.max(ex.giro26, qtd);
                    ex.hasGiro = true;
                } else {
                    byCode.set(cod, {
                        cod,
                        desc: String(it.desc || cod).trim(),
                        modelo: res.modelo,
                        familia: res.familia,
                        xyz: 'G',
                        saldo: 0,
                        valor: 0,
                        custoUnit: 0,
                        dias: 0,
                        anos: 0,
                        giro26: qtd,
                        hasObs: false,
                        hasGiro: true
                    });
                }
            });

            const all = Array.from(byCode.values());
            // Calcula modelos e peças relacionadas por família Honda e prefixo da peça
            const byFam = new Map();
            all.forEach(x => {
                if (!byFam.has(x.familia)) byFam.set(x.familia, []);
                byFam.get(x.familia).push(x);
            });
            all.forEach(x => {
                const peers = (byFam.get(x.familia) || []).filter(p => p.cod !== x.cod);
                const topPeers = peers.slice(0, 2).map(p => `${p.desc.slice(0, 22)} (${p.cod})`);
                x.relacionados = topPeers.length
                    ? `${x.modelo} · ${topPeers.join(' | ')}`
                    : `${x.modelo} · Linha Honda Genuína`;
            });
            _estCatalogCache = all;
            _estCatalogCacheKey = key;
            return all;
        }

        function scrollToEstMainResult() {
            const card = document.getElementById('estMainChartCard');
            if (!card) return;
            requestAnimationFrame(() => {
                card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                card.classList.remove('est-card-focus');
                void card.offsetWidth;
                card.classList.add('est-card-focus');
                setTimeout(() => card.classList.remove('est-card-focus'), 950);
            });
        }

        function syncEstQuickButtons(mode) {
            const bObs = document.getElementById('estBtnGoObs');
            const bMv = document.getElementById('estBtnGoMv');
            if (bObs) bObs.classList.toggle('is-active', mode === 'obs');
            if (bMv) bMv.classList.toggle('is-active', mode === 'giro');
        }

        window.toggleEstQuickDrawer = function () {
            const drawer = document.getElementById('estQuickDrawer');
            const btn = document.getElementById('estBtnQuickToggle');
            if (!drawer) return;
            const isOpen = drawer.classList.toggle('open');
            if (btn) btn.classList.toggle('is-open', isOpen);
        };

        window.jumpToEstoqueResult = function (kind) {
            if (kind === 'obs') {
                estMode = 'obs';
                document.querySelectorAll('#estQuickSourcePills button').forEach(b => b.classList.toggle('on', b.dataset.eqs === 'obs'));
            } else {
                estMode = 'giro';
                document.querySelectorAll('#estQuickSourcePills button').forEach(b => b.classList.toggle('on', b.dataset.eqs === 'mv'));
            }
            document.querySelectorAll('#estModePills button').forEach(b => b.classList.toggle('on', b.dataset.em === estMode));
            syncEstQuickButtons(estMode);
            selectedEstItems = null;
            renderEstoque();
            scrollToEstMainResult();
        };

        window.setEstQuickSource = function (srcMode) {
            document.querySelectorAll('#estQuickSourcePills button').forEach(b => b.classList.toggle('on', b.dataset.eqs === srcMode));
            if (srcMode === 'obs') {
                estMode = 'obs';
            } else if (srcMode === 'mv') {
                estMode = 'giro';
            } else {
                estMode = 'matriz';
            }
            document.querySelectorAll('#estModePills button').forEach(b => b.classList.toggle('on', b.dataset.em === estMode));
            syncEstQuickButtons(estMode);
            selectedEstItems = null;
            renderEstoque();
            scrollToEstMainResult();
        };

        window.pickEstQuickPart = function (kind, cod) {
            if (!cod) {
                selectedEstItems = null;
                renderEstoque();
                return;
            }
            const up = String(cod).trim().toUpperCase();
            if (kind === 'obs') {
                estMode = 'obs';
                document.querySelectorAll('#estQuickSourcePills button').forEach(b => b.classList.toggle('on', b.dataset.eqs === 'obs'));
            } else {
                estMode = 'giro';
                document.querySelectorAll('#estQuickSourcePills button').forEach(b => b.classList.toggle('on', b.dataset.eqs === 'mv'));
            }
            document.querySelectorAll('#estModePills button').forEach(b => b.classList.toggle('on', b.dataset.em === estMode));
            syncEstQuickButtons(estMode);
            selectedEstModels = null;
            selectedEstItems = new Set([up]);
            renderEstoque();
            scrollToEstMainResult();
        };

        window.setEstMode = function (m) {
            estMode = m;
            document.querySelectorAll('#estModePills button').forEach(b => b.classList.toggle('on', b.dataset.em === m));
            syncEstQuickButtons(m);
            renderEstoque();
        };

        window.toggleEstModel = function (fam) {
            const all = buildUnifiedEstoqueCatalog();
            const fams = Array.from(new Set(all.map(x => x.familia)));
            if (selectedEstModels === null) selectedEstModels = new Set(fams);
            if (selectedEstModels.has(fam)) selectedEstModels.delete(fam);
            else selectedEstModels.add(fam);
            if (selectedEstModels.size === fams.length) selectedEstModels = null;
            renderEstoque();
        };

        window.selectAllEstModels = function () {
            selectedEstModels = null;
            renderEstoque();
        };

        window.clearEstModels = function () {
            selectedEstModels = new Set();
            renderEstoque();
        };

        window.toggleEstItem = function (cod) {
            const all = buildUnifiedEstoqueCatalog();
            const modelScoped = all.filter(it => selectedEstModels === null || selectedEstModels.has(it.familia));
            const topCodes = modelScoped.slice(0, 36).map(x => x.cod);
            if (selectedEstItems === null) selectedEstItems = new Set(topCodes);
            if (selectedEstItems.has(cod)) selectedEstItems.delete(cod);
            else selectedEstItems.add(cod);
            if (selectedEstItems.size === topCodes.length) selectedEstItems = null;
            renderEstoque();
        };

        window.selectAllEstItems = function () {
            selectedEstItems = null;
            renderEstoque();
        };

        window.clearEstItems = function () {
            selectedEstItems = new Set();
            renderEstoque();
        };

        window.renderEstoque = function () {
            const q = (document.getElementById('estSearchInput')?.value || '').trim().toUpperCase();
            const ageSel = document.getElementById('estAgeFilter')?.value || 'ALL';
            const xSel = document.getElementById('estXyzFilter')?.value || 'ALL';

            const allCatalog = buildUnifiedEstoqueCatalog();

            // Popula seletores rápidos de peças obsoletas e mais vendidas 2026 para visualização
            const selObs = document.getElementById('estPickObsSelect');
            if (selObs && selObs.options.length <= 1) {
                const obsOpts = allCatalog.filter(x => x.hasObs).slice(0, 80);
                obsOpts.forEach(it => {
                    const o = document.createElement('option');
                    o.value = it.cod;
                    o.textContent = `${it.cod} · ${it.desc} (${fmtEstTempo(it.dias)} · ${_fmtNum(it.dias)}d · ${_fmtBRL0(it.valor)})`;
                    selObs.appendChild(o);
                });
            }
            const selMv = document.getElementById('estPickMvSelect');
            if (selMv && selMv.options.length <= 1) {
                const mvOpts = allCatalog.filter(x => x.hasGiro).sort((a, b) => b.giro26 - a.giro26).slice(0, 80);
                mvOpts.forEach(it => {
                    const o = document.createElement('option');
                    o.value = it.cod;
                    o.textContent = `${it.cod} · ${it.desc} (Giro 2026: ${_fmtNum(it.giro26)} un.)`;
                    selMv.appendChild(o);
                });
            }

            // KPIs superiores
            const kGiro = document.getElementById('estKpiGiro');
            const kObsVal = document.getElementById('estKpiObsVal');
            const kObsSub = document.getElementById('estKpiObsSub');
            const kOv = document.getElementById('estKpiOverlap');
            if (kGiro) kGiro.textContent = `${_fmtNum(META_STATS.mvQtdTotal || 31675)} un.`;
            if (kObsVal) kObsVal.textContent = _fmtBRL(META_STATS.obValorTotal || 547159.37);
            if (kObsSub) kObsSub.textContent = `Obsoletos parados (${_fmtNum(META_STATS.obSkusTotal || 2503)} SKUs · ${_fmtNum(Math.round(META_STATS.obSaldoTotal || 17768))} un.)`;
            if (kOv) kOv.textContent = `${_fmtNum(META_STATS.overlapCount || 214)} SKUs`;

            // 1. Filtra por modo, tempo/anos, curva XYZ e busca
            const baseFiltered = allCatalog.filter(it => {
                if (estMode === 'obs' && !it.hasObs) return false;
                if (estMode === 'giro' && !it.hasGiro) return false;
                if (xSel !== 'ALL' && it.xyz !== xSel) return false;
                if (ageSel === '5PLUS' && it.anos < 5) return false;
                if (ageSel === '3TO5' && (it.anos < 3 || it.anos >= 5)) return false;
                if (ageSel === '1TO3' && (it.anos < 1 || it.anos >= 3)) return false;
                if (ageSel === 'GIRO26' && !it.hasGiro) return false;
                if (q) {
                    const hay = `${it.cod} ${it.desc} ${it.modelo} ${it.familia} ${fmtEstTempo(it.dias)} ${it.anos} ANOS ${it.dias} DIAS`.toUpperCase();
                    if (!hay.includes(q)) return false;
                }
                return true;
            });

            // 2. Bloco 1: Pílulas de Modelos Honda (exatamente como 1. Selecionar PAVs)
            const famStatsMap = new Map();
            baseFiltered.forEach(it => {
                if (!famStatsMap.has(it.familia)) {
                    famStatsMap.set(it.familia, {
                        familia: it.familia,
                        modelo: it.modelo,
                        skus: 0,
                        saldo: 0,
                        valor: 0,
                        maxDias: 0,
                        sumDias: 0,
                        obsCount: 0,
                        giro26: 0
                    });
                }
                const g = famStatsMap.get(it.familia);
                g.skus += 1;
                g.saldo += it.saldo;
                g.valor += it.valor;
                g.giro26 += it.giro26;
                if (it.hasObs) {
                    g.obsCount += 1;
                    g.sumDias += it.dias;
                    if (it.dias > g.maxDias) g.maxDias = it.dias;
                }
            });

            const famListAll = Array.from(famStatsMap.values()).sort((a, b) => (b.valor + b.giro26 * 10) - (a.valor + a.giro26 * 10));
            const modelWrap = document.getElementById('estModelPillsWrap');
            const modelCountTag = document.getElementById('estModelCountTag');
            const activeModelsCount = selectedEstModels === null
                ? famListAll.length
                : famListAll.filter(g => selectedEstModels.has(g.familia)).length;
            if (modelCountTag) modelCountTag.textContent = `${activeModelsCount} de ${famListAll.length}`;

            if (modelWrap) {
                modelWrap.innerHTML = famListAll.map(g => {
                    const isOn = selectedEstModels === null || selectedEstModels.has(g.familia);
                    const subMetric = g.maxDias > 0
                        ? `${(g.maxDias / 365).toFixed(1)}a · ${_fmtBRL0(g.valor)}`
                        : `${_fmtNum(g.giro26)} un. giro`;
                    return `<button type="button" class="comp-pill ${isOn ? 'on' : ''}" onclick="toggleEstModel('${_esc(g.familia)}')" title="${_esc(g.modelo)}">
                        <span>${_esc(g.familia)}</span>
                        <small style="opacity:0.82;font-weight:700;">${_esc(subMetric)}</small>
                    </button>`;
                }).join('') || `<span style="font-size:11.5px;color:var(--text-3);grid-column:1/-1;">Nenhum modelo encontrado com o filtro atual.</span>`;
            }

            // 3. Bloco 2: Pílulas de Peças / Itens dentro dos Modelos Selecionados (exatamente como 2. Selecionar Mercadorias)
            const modelScopedItems = baseFiltered.filter(it => selectedEstModels === null || selectedEstModels.has(it.familia));
            const pillCandidates = modelScopedItems.slice(0, 36);
            const itemWrap = document.getElementById('estItemPillsWrap');
            const itemCountTag = document.getElementById('estItemCountTag');
            const activeItemsCount = selectedEstItems === null
                ? pillCandidates.length
                : pillCandidates.filter(it => selectedEstItems.has(it.cod)).length;
            if (itemCountTag) itemCountTag.textContent = `${activeItemsCount} de ${pillCandidates.length}`;

            if (itemWrap) {
                itemWrap.innerHTML = pillCandidates.map(it => {
                    const isOn = selectedEstItems === null || selectedEstItems.has(it.cod);
                    const tagTxt = it.hasObs
                        ? `${fmtEstTempo(it.dias)} (${_fmtNum(it.dias)}d) · ${_fmtBRL0(it.valor)}`
                        : `Giro: ${_fmtNum(it.giro26)} un.`;
                    return `<button type="button" class="comp-pill ${isOn ? 'on' : ''}" onclick="toggleEstItem('${_esc(it.cod)}')" title="${_esc(it.desc)} (${_esc(it.modelo)})">
                        <span>${_esc(it.desc.slice(0, 18))}</span>
                        <small style="opacity:0.82;font-weight:700;">${_esc(tagTxt)}</small>
                    </button>`;
                }).join('') || `<span style="font-size:11.5px;color:var(--text-3);grid-column:1/-1;">Selecione ao menos 1 modelo Honda acima.</span>`;
            }

            // 4. Tabela Principal: Resultado por Peça & Modelo Selecionado (com Tempo, Anos, Giro e Relacionados)
            const finalItems = modelScopedItems.filter(it => selectedEstItems === null || selectedEstItems.has(it.cod));
            const periodBadge = document.getElementById('estPeriodBadge');
            if (periodBadge) {
                periodBadge.textContent = `${finalItems.length} ITEM(NS) · ${activeModelsCount} MODELO(S)`;
            }

            const resBody = document.getElementById('estResultTableBody');
            const resFoot = document.getElementById('estResultTableFoot');
            if (resBody && resFoot) {
                const displayRows = finalItems.slice(0, 60);
                let sumSaldo = 0, sumVal = 0, sumGiro = 0, sumAnos = 0, obsRows = 0;
                finalItems.forEach(it => {
                    sumSaldo += it.saldo;
                    sumVal += it.valor;
                    sumGiro += it.giro26;
                    if (it.hasObs) { sumAnos += it.dias; obsRows++; }
                });

                resBody.innerHTML = displayRows.map(it => {
                    const tempoTxt = it.hasObs
                        ? `<strong>${fmtEstTempo(it.dias)}</strong><span class="merc-code-sub">${_fmtNum(it.dias)} dias parados</span>`
                        : `<span style="color:var(--pos-text);font-weight:800;">Ativo 2026</span><span class="merc-code-sub">Sem obsolescência</span>`;
                    const stCls = it.hasObs && it.hasGiro ? 'steel' : (it.hasObs ? (it.anos >= 4 ? 'coral' : 'taupe') : 'lime');
                    const stTxt = it.hasObs && it.hasGiro
                        ? `Curva ${it.xyz} · Giro Ativo`
                        : (it.hasObs ? `Curva ${it.xyz} · Parado` : 'Alto Giro 2026');

                    return `<tr>
                        <td>
                            <strong>${_esc(it.desc)}</strong>
                            <span class="merc-code-sub">${_esc(it.cod)} · ${_esc(it.modelo)}</span>
                        </td>
                        <td style="text-align:center;">
                            <span class="status-chip ${it.saldo > 0 ? 'lime' : 'taupe'}">${_fmtNum(it.saldo)} un.</span>
                        </td>
                        <td style="text-align:right;font-weight:800;">${_fmtBRL(it.valor)}</td>
                        <td style="text-align:right;color:var(--kpi-mo);font-weight:700;">${it.custoUnit > 0 ? _fmtBRL(it.custoUnit) : '—'}</td>
                        <td style="text-align:center;">${tempoTxt}</td>
                        <td style="text-align:center;font-weight:800;color:var(--pos-text);">${it.giro26 > 0 ? `${_fmtNum(it.giro26)} un.` : '0 un.'}</td>
                        <td style="font-size:11px;max-width:290px;white-space:normal;color:var(--text-2);">${_esc(it.relacionados)}</td>
                        <td style="text-align:center;"><span class="status-chip ${stCls}">${stTxt}</span></td>
                    </tr>`;
                }).join('') || `<tr><td colspan="8" style="text-align:center;padding:18px;color:var(--text-3);">Nenhum item selecionado. Marque modelos ou peças nos filtros acima.</td></tr>`;

                const avgDiasTot = obsRows > 0 ? Math.round(sumAnos / obsRows) : 0;
                const avgTempoTot = obsRows > 0 ? fmtEstTempo(avgDiasTot) : '0.0m';
                resFoot.innerHTML = `<tr>
                    <td>TOTAL SELECIONADO (${finalItems.length} item(ns) · ${activeModelsCount} modelo(s))</td>
                    <td style="text-align:center;">${_fmtNum(Math.round(sumSaldo))} un.</td>
                    <td style="text-align:right;">${_fmtBRL(sumVal)}</td>
                    <td style="text-align:right;">—</td>
                    <td style="text-align:center;"><strong>${avgTempoTot}</strong><span class="merc-code-sub">${_fmtNum(avgDiasTot)} dias méd.</span></td>
                    <td style="text-align:center;">${_fmtNum(sumGiro)} un.</td>
                    <td>—</td>
                    <td style="text-align:center;">—</td>
                </tr>`;
            }

            // 5. Comparativo Visual por Modelo Honda Selecionado (Cards com barra + Tabela lateral)
            const selectedFamList = famListAll.filter(g => selectedEstModels === null || selectedEstModels.has(g.familia));
            const compBadge = document.getElementById('estModelCompBadge');
            if (compBadge) compBadge.textContent = `${selectedFamList.length} MODELO(S)`;

            const barsWrap = document.getElementById('estFamilyBarsWrap');
            if (barsWrap) {
                const maxVal = Math.max(1, ...selectedFamList.slice(0, 8).map(x => estMode === 'giro' ? x.giro26 : x.valor));
                barsWrap.innerHTML = selectedFamList.slice(0, 8).map(g => {
                    const mVal = estMode === 'giro' ? g.giro26 : g.valor;
                    const pctBar = Math.min(100, Math.round((mVal / maxVal) * 100));
                    const diasMed = g.obsCount > 0 ? Math.round(g.sumDias / g.obsCount) : 0;
                    const tempoMed = g.obsCount > 0 ? fmtEstTempo(diasMed) : '0.0m';
                    const tone = g.giro26 > 0 ? 'good' : (g.valor >= 75000 ? 'low' : 'mid');
                    return `<div class="cat-bar-item compact" onclick="toggleEstModel('${_esc(g.familia)}')">
                        <div class="cat-ico-box ${tone}"><i class="fa-solid fa-motorcycle"></i></div>
                        <div class="cat-body">
                            <div class="cat-top-row">
                                <div class="cat-name-wrap">
                                    <span class="cat-name">${_esc(g.familia)}</span>
                                    <span class="cat-pill ${tone}">${tempoMed} · ${_fmtNum(diasMed)}d</span>
                                </div>
                                <div class="cat-vals">${_fmtBRL0(g.valor)} <span>Giro: ${_fmtNum(g.giro26)} un.</span></div>
                            </div>
                            <div class="cat-track">
                                <div class="cat-fill ${tone}" style="width:${pctBar}%;"></div>
                            </div>
                            <div class="cat-foot-row">
                                <span>${_esc(g.modelo)} · ${_fmtNum(Math.round(g.saldo))} un.</span>
                                <span class="cat-edit-hint">Alternar seleção</span>
                            </div>
                        </div>
                    </div>`;
                }).join('') || `<div style="color:var(--text-3);font-size:12px;">Nenhum modelo selecionado.</div>`;
            }

            const compBody = document.getElementById('estCompTableBody');
            const compFoot = document.getElementById('estCompTableFoot');
            if (compBody && compFoot) {
                const grandVal = Math.max(1, selectedFamList.reduce((acc, x) => acc + x.valor, 0));
                const grandSaldo = selectedFamList.reduce((acc, x) => acc + x.saldo, 0);
                const grandGiro = selectedFamList.reduce((acc, x) => acc + x.giro26, 0);
                compBody.innerHTML = selectedFamList.map((g, idx) => {
                    const diasMedT = g.obsCount > 0 ? Math.round(g.sumDias / g.obsCount) : 0;
                    const anosMed = g.obsCount > 0 ? `<strong>${fmtEstTempo(diasMedT)}</strong><span class="merc-code-sub">${_fmtNum(diasMedT)} dias</span>` : '—';
                    const part = ((g.valor / grandVal) * 100).toFixed(1);
                    return `<tr onclick="toggleEstModel('${_esc(g.familia)}')">
                        <td><strong>${idx + 1}. ${_esc(g.familia)}</strong><span class="merc-code-sub">${_esc(g.modelo)}</span></td>
                        <td style="text-align:center;">${g.skus} · ${_fmtNum(Math.round(g.saldo))} un.</td>
                        <td style="text-align:right;font-weight:800;">${_fmtBRL(g.valor)}</td>
                        <td style="text-align:center;">${anosMed}</td>
                        <td style="text-align:center;font-weight:800;">${_fmtNum(g.giro26)} un.</td>
                        <td style="text-align:center;">${part}%</td>
                    </tr>`;
                }).join('');

                compFoot.innerHTML = `<tr>
                    <td>Total (${selectedFamList.length} modelos)</td>
                    <td style="text-align:center;">${_fmtNum(Math.round(grandSaldo))} un.</td>
                    <td style="text-align:right;">${_fmtBRL(selectedFamList.reduce((acc, x) => acc + x.valor, 0))}</td>
                    <td style="text-align:center;">—</td>
                    <td style="text-align:center;">${_fmtNum(grandGiro)} un.</td>
                    <td style="text-align:center;">100%</td>
                </tr>`;
            }

            renderEstoqueClientMatches();
        };

        function renderEstoqueClientMatches() {
            const body = document.getElementById('estClientMatchBody');
            if (!body) return;
            const badge = document.getElementById('estMatchBadge');
            if (badge) badge.textContent = `· ${estClientRows.length} CLIENTE(S)`;

            body.innerHTML = estClientRows.map((c) => {
                const res = resolveHondaModelByCodeOrDesc(c.codInput, '', c.motoInput);
                const cat = res.catInfo;
                const anosC = cat && cat.dp ? `${fmtEstTempo(cat.dp)} (${_fmtNum(cat.dp)} dias parados)` : '';
                const stockTxt = cat && cat.s && cat.s.includes('OBSOLETO')
                    ? `${cat.sl} un. (${anosC} · ${_fmtBRL0(cat.vl)})`
                    : (cat && cat.q26 ? `Giro 2026: ${cat.q26} un.` : 'Base Honda');
                const badgeCls = (cat && cat.s && cat.s.includes('OBSOLETO')) ? 'coral' : 'lime';
                const acaoTxt = (cat && cat.s && cat.s.includes('OBSOLETO'))
                    ? `Ofertar peça parada há <strong>${_esc(anosC)}</strong> (<strong>${_esc(c.codInput || res.familia)}</strong>) para <strong>${_esc(c.nome)}</strong>.`
                    : `Oferecer revisão preventiva e itens de giro para <strong>${_esc(res.modelo)}</strong>.`;

                return `<tr>
                    <td><strong>${_esc(c.nome)}</strong><span class="merc-code-sub">${_esc(c.fone || 'Cliente')}</span></td>
                    <td><span class="status-chip steel">${_esc(c.motoInput || res.modelo)}</span></td>
                    <td><strong>${_esc(c.codInput || 'Por Modelo')}</strong></td>
                    <td><strong>${_esc(cat ? cat.d : res.modelo)}</strong><span class="merc-code-sub">${_esc(res.modelo)}</span></td>
                    <td style="text-align:center;"><span class="status-chip ${badgeCls}">${_esc(stockTxt)}</span></td>
                    <td style="font-size:11.5px;max-width:320px;white-space:normal;">${acaoTxt}</td>
                </tr>`;
            }).join('');
        }

        window.processEstoqueClientPaste = function () {
            const raw = (document.getElementById('estClientPasteArea')?.value || '').trim();
            if (!raw) { _toast('Atenção', 'Cole pelo menos uma linha de clientes ou suba uma planilha.'); return; }
            const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
            const parsed = lines.map((line, i) => {
                const parts = line.split(/\t|\||;|,/).map(s => s.trim()).filter(Boolean);
                let nome = `Cliente ${i + 1}`, fone = '', motoInput = '', codInput = '';
                parts.forEach(p => {
                    const up = p.toUpperCase().replace(/[^A-Z0-9]/g, '');
                    if (!codInput && (CATALOG[up] || /^(?:H?\d{4,5})[A-Z0-9]{5,8}$/.test(up))) {
                        codInput = up;
                    } else if (/^\(?\d{2}\)?\s*\d{4,5}-?\d{4}$/.test(p)) {
                        fone = p;
                    } else if (!motoInput && /(CG|BROS|NXR|BIZ|POP|XRE|CB|PCX|ELITE|ADV|CRF|HORNET|FALCON|TRX|TWISTER|SAHARA|TITAN|FAN)/i.test(p)) {
                        motoInput = p;
                    } else if (i === 0 && parts.length === 1) {
                        motoInput = p;
                    } else if (nome.startsWith('Cliente ')) {
                        nome = p;
                    } else if (!motoInput) {
                        motoInput = p;
                    }
                });
                return { nome, fone, motoInput, codInput };
            });

            if (parsed.length) {
                estClientRows = parsed;
                renderEstoqueClientMatches();
                _toast('Cruzamento concluído', `${parsed.length} cliente(s) cruzado(s) com o estoque Honda.`);
            }
        };

        window.loadSampleClientCrosshair = function () {
            estClientRows = [
                { nome: 'Carlos Almeida', fone: '(98) 99100-0001', motoInput: 'NXR 160 Bros', codInput: '37200KRE901' },
                { nome: 'Marina Souza', fone: '(98) 99100-0002', motoInput: 'Biz 125', codInput: '52490KSSJ31' },
                { nome: 'Rafael Costa', fone: '(98) 99100-0003', motoInput: 'CG 160 Titan', codInput: '06410KVS600' },
                { nome: 'Fernanda Lima', fone: '(98) 99100-0004', motoInput: 'XRE 300', codInput: '' }
            ];
            renderEstoqueClientMatches();
            _toast('Exemplo carregado', '4 clientes cruzados com modelos e peças Honda.');
        };

        window.exportEstoqueActionPlanExcel = function () {
            if (typeof XLSX === 'undefined') { _toast('Aviso', 'Biblioteca Excel indisponível.'); return; }
            const rows = buildUnifiedEstoqueCatalog().map(it => ({
                Codigo: it.cod,
                Mercadoria: it.desc,
                Modelo_Honda: it.modelo,
                Familia: it.familia,
                Curva_XYZ: it.xyz,
                Saldo_Unid: it.saldo,
                Valor_Parado_RS: it.valor,
                Custo_Unitario_RS: Number(it.custoUnit.toFixed(2)),
                Dias_Parado: it.dias,
                Tempo_Parado: it.hasObs ? fmtEstTempo(it.dias) : 'Ativo 2026',
                Giro_2026_Unid: it.giro26,
                Relacionados: it.relacionados
            }));
            const ws = XLSX.utils.json_to_sheet(rows);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Estoque_Inteligente');
            XLSX.writeFile(wb, 'Estoque_Inteligente_Honda_Alvorada.xlsx');
            _toast('Excel exportado', 'Planilha de estoque com tempo, anos, giro e relacionados gerada.');
        };

        function parseEstExcelDate(val) {
            if (val === null || val === undefined || val === '') return null;
            if (val instanceof Date && !isNaN(val.getTime())) return val;
            if (typeof val === 'number' && val > 20000 && val < 80000) {
                return new Date(Math.round((val - 25569) * 86400 * 1000));
            }
            const s = String(val).trim();
            const mBr = s.match(/^(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
            if (mBr) return new Date(Number(mBr[3]), Number(mBr[2]) - 1, Number(mBr[1]));
            const mIso = s.match(/^(\d{4})[\/\-](\d{2})[\/\-](\d{2})/);
            if (mIso) return new Date(Number(mIso[1]), Number(mIso[2]) - 1, Number(mIso[3]));
            return null;
        }

        function parseEstNum(v) {
            if (typeof v === 'number') return isFinite(v) ? v : 0;
            let s = String(v ?? '').replace(/R\$\s?/gi, '').trim();
            if (!s) return 0;
            if (s.includes(',') && s.includes('.')) {
                if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
                else s = s.replace(/,/g, '');
            } else if (s.includes(',')) {
                s = s.replace(',', '.');
            }
            const n = parseFloat(s);
            return isFinite(n) ? n : 0;
        }

        function recalcEstoqueMetaStats() {
            const obsMap = new Map();
            TOP_OBSOLETOS.forEach(it => {
                const c = String(it.cod || '').trim().toUpperCase();
                if (c) obsMap.set(c, it);
            });
            const mvMap = new Map();
            TOP_VENDIDOS.forEach(it => {
                const c = String(it.cod || '').trim().toUpperCase();
                if (c) mvMap.set(c, it);
            });
            let overlap = 0;
            obsMap.forEach((_, c) => { if (mvMap.has(c)) overlap++; });
            META_STATS.overlapCount = overlap;
            if (typeof refreshUploadCenterModal === 'function') {
                try { refreshUploadCenterModal(); } catch (e) {}
            }
        }

        window.handleEstoqueClientFile = async function (input) {
            const files = Array.from((input && input.files) || []);
            if (!files.length || typeof XLSX === 'undefined') return;
            let added = 0;
            const refToday = new Date(2026, 11, 5); // 05/12/2026

            for (const file of files) {
                const buf = await file.arrayBuffer();
                const wb = XLSX.read(new Uint8Array(buf), { type: 'array', cellDates: true });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                if (!rows || rows.length < 2) continue;

                // Detecta linha de cabeçalho nas primeiras 10 linhas
                let hdrIdx = 0;
                let hdr = [];
                for (let r = 0; r < Math.min(rows.length, 10); r++) {
                    const cand = (rows[r] || []).map(h => String(h || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase());
                    if (cand.some(h => h.includes('CODIGO') || h.includes('MERCADORIA') || h.includes('CLIENTE') || h.includes('QUANTIDADE') || h.includes('SALDO'))) {
                        hdrIdx = r;
                        hdr = cand;
                        break;
                    }
                }
                if (!hdr.length) hdr = (rows[0] || []).map(h => String(h || '').trim().toUpperCase());

                const isClientSheet = hdr.some(h => h.includes('CLIENTE') || h.includes('NOME')) && hdr.some(h => h.includes('MOTO') || h.includes('MODELO') || h.includes('CODIGO') || h.includes('PECA'));
                const isObsoletoSheet = hdr.some(h => h.includes('OBSOLETO') || h.includes('CUSTO MEDIO') || h.includes('SALDO DISPONIVEL'));
                const isMaisVendidosSheet = !isObsoletoSheet && hdr.some(h => h.includes('QUANTIDADE VENDAS') || h.includes('TIPO MOVIMENTO'));

                if (isClientSheet) {
                    const iN = hdr.findIndex(h => h.includes('CLIENTE') || h.includes('NOME'));
                    const iF = hdr.findIndex(h => h.includes('TEL') || h.includes('FONE') || h.includes('CEL') || h.includes('WHA'));
                    const iM = hdr.findIndex(h => h.includes('MOTO') || h.includes('MODELO') || h.includes('VEIC'));
                    const iC = hdr.findIndex(h => h.includes('COD') || h.includes('PECA') || h.includes('SKU'));
                    for (let r = hdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        const nome = iN !== -1 ? String(row[iN] || '').trim() : '';
                        const motoInput = iM !== -1 ? String(row[iM] || '').trim() : '';
                        const codInput = iC !== -1 ? String(row[iC] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
                        const fone = iF !== -1 ? String(row[iF] || '').trim() : '';
                        if (nome || motoInput || codInput) {
                            estClientRows.unshift({ nome: nome || `Cliente ${r}`, fone, motoInput, codInput });
                            added++;
                        }
                    }
                    if (estClientRows.length > 200) estClientRows.length = 200;
                } else if (isObsoletoSheet) {
                    const iCod = hdr.findIndex(h => h.includes('CODIGO'));
                    const iDesc = hdr.findIndex(h => h.includes('DESCRICAO') || h === 'MERCADORIA');
                    const iObsDt = hdr.findIndex(h => h.includes('OBSOLETO'));
                    const iXyz = hdr.findIndex(h => h === 'XYZ');
                    const iSaldo = hdr.findIndex(h => h.includes('SALDO'));
                    const iUltSai = hdr.findIndex(h => h.includes('ULTIMA SAIDA'));
                    const iCusto = hdr.findIndex(h => h.includes('CUSTO'));

                    const parsedObs = [];
                    let totSaldo = 0;
                    let totValor = 0;

                    for (let r = hdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        if (!Array.isArray(row)) continue;
                        const cod = iCod !== -1 ? String(row[iCod] || '').trim().toUpperCase().replace(/[^A-Z0-9.]/g, '') : '';
                        if (!cod || cod === 'CODIGOMERCADORIA' || cod.startsWith('TOTAL') || cod.startsWith('SUBTOTAL')) continue;
                        const desc = iDesc !== -1 ? String(row[iDesc] || cod).trim().toUpperCase() : cod;
                        const xyz = iXyz !== -1 ? (String(row[iXyz] || 'Z').trim().toUpperCase() || 'Z') : 'Z';
                        const saldo = iSaldo !== -1 ? parseEstNum(row[iSaldo]) : 0;
                        const custo = iCusto !== -1 ? parseEstNum(row[iCusto]) : 0;
                        const valor = Math.round(saldo * custo * 100) / 100;

                        const dtRef = (iObsDt !== -1 ? parseEstExcelDate(row[iObsDt]) : null) || (iUltSai !== -1 ? parseEstExcelDate(row[iUltSai]) : null);
                        const dias = dtRef ? Math.max(1, Math.round((refToday - dtRef) / 86400000)) : 1460;

                        totSaldo += saldo;
                        totValor = Math.round((totValor + valor) * 100) / 100;

                        const existingCat = CATALOG[cod] || {};
                        const resMdl = resolveHondaModelByCodeOrDesc(cod, desc, existingCat.m || '');
                        CATALOG[cod] = Object.assign({}, existingCat, {
                            d: desc,
                            m: resMdl.modelo,
                            f: resMdl.familia,
                            s: existingCat.q26 > 0 ? 'OBSOLETO COM GIRO 2026' : 'OBSOLETO PARADO',
                            sl: saldo,
                            vl: valor,
                            dp: dias,
                            xyz
                        });

                        parsedObs.push({ cod, desc, modelo: resMdl.modelo, saldo, valor, dias, xyz });
                        added++;
                    }

                    if (parsedObs.length > 0) {
                        parsedObs.sort((a, b) => b.valor - a.valor);
                        TOP_OBSOLETOS.length = 0;
                        TOP_OBSOLETOS.push(...parsedObs);
                        META_STATS.obSkusTotal = parsedObs.length;
                        META_STATS.obSaldoTotal = Math.round(totSaldo * 100) / 100;
                        META_STATS.obValorTotal = totValor;
                        selectedEstModels = null;
                        selectedEstItems = null;
                    }
                } else if (isMaisVendidosSheet) {
                    const iQtd = hdr.findIndex(h => h.includes('QUANTIDADE'));
                    const iCod = hdr.findIndex(h => h.includes('CODIGO'));
                    const iTipo = hdr.findIndex(h => h.includes('TIPO MOVIMENTO'));
                    const iDesc = hdr.findIndex(h => h === 'MERCADORIA' || h.includes('DESCRICAO'));

                    const agg = new Map();
                    let totQtd = 0, totOs = 0, totVarejo = 0;

                    for (let r = hdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        if (!Array.isArray(row)) continue;
                        const cod = iCod !== -1 ? String(row[iCod] || '').trim().toUpperCase().replace(/[^A-Z0-9.]/g, '') : '';
                        if (!cod || cod === 'CODIGOMERCADORIA' || cod.startsWith('TOTAL') || cod.startsWith('SUBTOTAL')) continue;
                        const qtd = iQtd !== -1 ? parseEstNum(row[iQtd]) : 0;
                        const desc = iDesc !== -1 ? String(row[iDesc] || cod).trim().toUpperCase() : cod;
                        const tipo = iTipo !== -1 ? String(row[iTipo] || '').trim().toUpperCase() : '';

                        totQtd += qtd;
                        if (tipo.includes('O.S') || tipo.includes('OS')) totOs += qtd;
                        else totVarejo += qtd;

                        const cur = agg.get(cod) || { cod, desc, qtd: 0, os: 0, varejo: 0 };
                        cur.qtd += qtd;
                        if (tipo.includes('O.S') || tipo.includes('OS')) cur.os += qtd;
                        else cur.varejo += qtd;
                        agg.set(cod, cur);
                        added++;
                    }

                    const parsedMv = Array.from(agg.values()).sort((a, b) => b.qtd - a.qtd);
                    if (parsedMv.length > 0) {
                        parsedMv.forEach(it => {
                            const existingCat = CATALOG[it.cod] || {};
                            const resMdl = resolveHondaModelByCodeOrDesc(it.cod, it.desc, existingCat.m || '');
                            it.modelo = resMdl.modelo;
                            it.familia = resMdl.familia;
                            CATALOG[it.cod] = Object.assign({}, existingCat, {
                                d: it.desc,
                                m: resMdl.modelo,
                                f: resMdl.familia,
                                q26: it.qtd,
                                s: existingCat.sl > 0 ? 'OBSOLETO COM GIRO 2026' : 'GIRO ATIVO 2026'
                            });
                        });
                        TOP_VENDIDOS.length = 0;
                        TOP_VENDIDOS.push(...parsedMv);
                        META_STATS.mvSkusTotal = parsedMv.length;
                        META_STATS.mvQtdTotal = Math.round(totQtd);
                        META_STATS.mvQtdOs = Math.round(totOs);
                        META_STATS.mvQtdVarejo = Math.round(totVarejo);
                        selectedEstModels = null;
                        selectedEstItems = null;
                    }
                } else {
                    const iCod = hdr.findIndex(h => h.includes('COD'));
                    const iDesc = hdr.findIndex(h => h.includes('DESC') || h.includes('MERC') || h.includes('PECA'));
                    const iQtd = hdr.findIndex(h => h.includes('QTD') || h.includes('QUANT') || h.includes('SALDO'));
                    const iVal = hdr.findIndex(h => h.includes('VAL') || h.includes('TOTAL'));
                    const iDias = hdr.findIndex(h => h.includes('DIA'));
                    for (let r = hdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        const cod = iCod !== -1 ? String(row[iCod] || '').trim().toUpperCase().replace(/[^A-Z0-9.]/g, '') : '';
                        const desc = iDesc !== -1 ? String(row[iDesc] || '').trim().toUpperCase() : '';
                        if (!cod && !desc) continue;
                        const qtd = iQtd !== -1 ? parseEstNum(row[iQtd]) : 0;
                        const val = iVal !== -1 ? parseEstNum(row[iVal]) : 0;
                        const dias = iDias !== -1 ? (parseInt(row[iDias], 10) || 0) : 0;
                        if (dias > 0 || val > 0) {
                            TOP_OBSOLETOS.unshift({ cod: cod || `SKU${r}`, desc: desc || cod, saldo: qtd, valor: val, dias, xyz: 'Z' });
                        } else if (qtd > 0) {
                            TOP_VENDIDOS.unshift({ cod: cod || `SKU${r}`, desc: desc || cod, qtd });
                        }
                        added++;
                    }
                }
            }

            if (typeof window.invalidateEstoqueCache === 'function') window.invalidateEstoqueCache();
            const _sObs = document.getElementById('estPickObsSelect');
            if (_sObs) _sObs.length = 1;
            const _sMv = document.getElementById('estPickMvSelect');
            if (_sMv) _sMv.length = 1;
            recalcEstoqueMetaStats();
            renderEstoque();
            if (added > 0) {
                _toast('Estoque atualizado!', `${added.toLocaleString('pt-BR')} linha(s) processada(s) · Obsoletos: ${TOP_OBSOLETOS.length} | Giro 2026: ${TOP_VENDIDOS.length}.`);
            } else {
                _toast('Aviso Estoque', `Arquivo lido (${files.map(f => f.name).join(', ')}), mas 0 linha(s) válida(s) detectada(s).`);
            }
            if (input) input.value = '';
        };

        // ==================== MOTOR ANTI-ERRO: AUDITORIA EM CENTAVOS + CANAIS DEDICADOS + BLINDAGEM KPIs ====================
        (function antiErrorAuditAndDedicatedChannels() {
            const embEl = document.getElementById('embeddedData');
            const rawBase = embEl ? JSON.parse(embEl.textContent) : {};
            const OFFICIAL_MONTHS_LOCK = {};
            Object.keys(rawBase.monthsDB || {}).forEach(mk => {
                OFFICIAL_MONTHS_LOCK[mk] = (rawBase.monthsDB[mk].stores || []).map(s => ({
                    loja: s.loja,
                    metaPecas: Number(s.metaPecas) || 0,
                    desafio: Number(s.desafio) || 0,
                    realPecas: Number(s.realPecas) || 0,
                    metaMo: Number(s.metaMo) || 0,
                    realMo: Number(s.realMo) || 0
                }));
            });

            function getDBSafe() {
                try { if (typeof DB !== 'undefined' && DB) return DB; } catch (e) {}
                return window.DB || null;
            }

            // Aritmética inteira em centavos para zero erro de ponto flutuante
            function centsAdd(a, b) {
                return Math.round(((Number(a) || 0) + (Number(b) || 0)) * 100) / 100;
            }

            function enforceOfficialKpis() {
                const dbRef = getDBSafe();
                if (!dbRef || !dbRef.monthsDB) return;
                try {
                    Object.keys(OFFICIAL_MONTHS_LOCK).forEach(mk => {
                        const baseStores = OFFICIAL_MONTHS_LOCK[mk] || [];
                        const curObj = dbRef.monthsDB[mk];
                        if (!curObj || !Array.isArray(curObj.stores)) return;
                        let diffs = 0;
                        baseStores.forEach(bs => {
                            const cs = curObj.stores.find(x => x.loja === bs.loja);
                            if (!cs) return;
                            const dP = Math.abs((Number(cs.realPecas) || 0) - bs.realPecas);
                            const dM = Math.abs((Number(cs.realMo) || 0) - bs.realMo);
                            if (dP > 0.01 || dM > 0.01) diffs++;
                        });
                        if (diffs > 0 && typeof appendLocalAuditEntry === 'function') {
                            appendLocalAuditEntry('Auditoria KPIs', 'Divergência Base', `${diffs} PAV(s) em ${mk} diferem da base inicial embutida`);
                        }
                    });
                } catch (e) {}
                if (typeof syncTrimestreRealFromMonthsDB === 'function') {
                    try { syncTrimestreRealFromMonthsDB(); } catch (e) {}
                }
            }

            window.enforceOfficialKpis = enforceOfficialKpis;

            const EMP_CODE_MAP = {
                'SAO': 'MATRIZ', 'MAT': 'MATRIZ', 'HOL': 'MATRIZ',
                'PAÇ': 'MAIOBÃO', 'PAC': 'MAIOBÃO', 'MAI': 'MAIOBÃO',
                'COH': 'COHAB',
                'COP': 'CIDADE OPERARIA', 'CID': 'CIDADE OPERARIA',
                'BOA': 'BOA SORTE',
                'ARA': 'ARAÇAGY',
                'AME': 'JARDIM AMÉRICA', 'JDI': 'JARDIM AMÉRICA',
                'AFR': 'AFRICANOS',
                'ANJ': 'ANJO DA GUARDA'
            };

            function mapEmpToPav(rawEmp) {
                const up = String(rawEmp || '').trim().toUpperCase().replace(/^EMPRESA:\s*/i, '').trim();
                if (!up) return null;
                if (EMP_CODE_MAP[up]) return EMP_CODE_MAP[up];
                const p3 = up.slice(0, 3);
                if (EMP_CODE_MAP[p3]) return EMP_CODE_MAP[p3];
                if (typeof resolveStore === 'function') {
                    const r = resolveStore(up);
                    if (r) return r;
                }
                return null;
            }

            function parseBrNumberStrict(val) {
                if (typeof val === 'number') return isFinite(val) ? val : 0;
                let s = String(val ?? '').trim();
                if (!s) return 0;
                let neg = false;
                if (s.startsWith('(') && s.endsWith(')')) { neg = true; s = s.slice(1, -1); }
                s = s.replace(/R\$\s?/gi, '').replace(/\s+/g, '');
                if (s.startsWith('-')) { neg = true; s = s.slice(1); }
                if (!s) return 0;
                if (s.includes(',') && s.includes('.')) {
                    if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
                    else s = s.replace(/,/g, '');
                } else if (s.includes(',')) {
                    s = s.replace(',', '.');
                }
                const n = parseFloat(s);
                if (!isFinite(n)) return 0;
                return neg ? -n : n;
            }

            function isSummaryOrTotalRow(row) {
                if (!Array.isArray(row)) return true;
                let nonEmpty = 0;
                for (let i = 0; i < row.length; i++) {
                    const cell = String(row[i] ?? '').trim();
                    if (!cell) continue;
                    nonEmpty++;
                    const up = cell.toUpperCase();
                    if (/^(TOTAL|SUBTOTAL|SUB-TOTAL|TOTAL GERAL|RESUMO GERAL|CONSOLIDADO)\b/.test(up)) return true;
                    if (cell.includes('R$')) return true; // Rodapés do Microwork vêm formatados como "R$ ..."
                }
                return nonEmpty === 0;
            }

            function parseCsvLines(text) {
                const clean = String(text || '').replace(/^\uFEFF/, '');
                const lines = clean.split(/\r?\n/).filter(l => l.trim().length > 0);
                if (!lines.length) return [];
                const first = lines[0];
                const sep = (first.split(';').length >= first.split(',').length) ? ';' : ',';
                return lines.map(line => {
                    const out = [];
                    let cur = '', inQ = false;
                    for (let i = 0; i < line.length; i++) {
                        const ch = line[i];
                        if (ch === '"') {
                            if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
                            else inQ = !inQ;
                        } else if (ch === sep && !inQ) {
                            out.push(cur.trim()); cur = '';
                        } else {
                            cur += ch;
                        }
                    }
                    out.push(cur.trim());
                    return out;
                });
            }

            function normH(s) {
                return String(s || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
            }

            function extractMonthKeyFromRow(row, iMes, iDt) {
                let yr = '2026';
                if (iDt !== -1 && row[iDt]) {
                    const dtStr = String(row[iDt]).trim();
                    const mFull = dtStr.match(/(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
                    if (mFull) {
                        yr = mFull[3];
                        const mm = parseInt(mFull[2], 10);
                        if (mm >= 1 && mm <= 12) return `${yr}-${String(mm).padStart(2, '0')}`;
                    }
                    const mIso = dtStr.match(/(\d{4})[\/\-](\d{2})[\/\-](\d{2})/);
                    if (mIso) {
                        yr = mIso[1];
                        const mm = parseInt(mIso[2], 10);
                        if (mm >= 1 && mm <= 12) return `${yr}-${String(mm).padStart(2, '0')}`;
                    }
                }
                if (iMes !== -1 && row[iMes] !== undefined && row[iMes] !== '') {
                    const rawM = String(row[iMes]).trim();
                    if (/^\d{1,2}$/.test(rawM)) {
                        const mm = parseInt(rawM, 10);
                        if (mm >= 1 && mm <= 12) return `${yr}-${String(mm).padStart(2, '0')}`;
                    }
                }
                return null;
            }

            async function fileToMatrix(file) {
                const buf = await file.arrayBuffer();
                const fname = file.name || '';
                if (/\.csv$|\.txt$/i.test(fname)) {
                    let txt = new TextDecoder('utf-8').decode(buf);
                    if (txt.includes('\uFFFD')) txt = new TextDecoder('iso-8859-1').decode(buf);
                    return parseCsvLines(txt);
                }
                const wb = XLSX.read(new Uint8Array(buf), { type: 'array', cellDates: false });
                const ws = wb.Sheets[wb.SheetNames[0]];
                return XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
            }

            // Analisa um conjunto de arquivos dentro de um canal dedicado e gera o pacote auditado
            async function buildAuditBatch(channel, files) {
                const audit = {
                    channel,
                    fileNames: files.map(f => f.name),
                    validRows: 0,
                    ignoredRows: 0,
                    totalValue: 0,
                    totalQty: 0,
                    months: new Set(),
                    details: [],
                    microworkPayload: { empMap: {}, giroMap: new Map(), byStore: {}, byMonthStore: {}, isPecas: false, isServ: false },
                    estoqueFiles: [],
                    passthroughFiles: []
                };

                for (const file of files) {
                    const fname = file.name || '';
                    if (/\.pdf$/i.test(fname)) {
                        audit.passthroughFiles.push(file);
                        audit.validRows += 1;
                        audit.months.add(typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR' ? activeMonth : '2026-11');
                        audit.details.push(`PDF O.S. (${fname}) pronto para apuração quinzenal.`);
                        continue;
                    }

                    const rows = await fileToMatrix(file);
                    if (!rows || rows.length < 2) {
                        audit.ignoredRows += 1;
                        continue;
                    }

                    if (channel === 'ESTOQUE') {
                        // Converte CSV em XLSX em memória se necessário para leitura perfeita sem perda de acentos
                        if (/\.csv$|\.txt$/i.test(fname)) {
                            const ws = XLSX.utils.aoa_to_sheet(rows);
                            const wb = XLSX.utils.book_new();
                            XLSX.utils.book_append_sheet(wb, ws, 'Dados');
                            const outBuf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
                            const cleanFile = new File([outBuf], fname.replace(/\.[^.]+$/, '.xlsx'), {
                                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                            });
                            audit.estoqueFiles.push(cleanFile);
                        } else {
                            audit.estoqueFiles.push(file);
                        }
                        let dataLines = 0, ign = 0;
                        for (let r = 1; r < rows.length; r++) {
                            if (isSummaryOrTotalRow(rows[r])) ign++;
                            else dataLines++;
                        }
                        audit.validRows += dataLines;
                        audit.ignoredRows += ign;
                        audit.months.add('2026-01..12');
                        audit.details.push(`<strong>${_esc(fname)}</strong>: ${dataLines.toLocaleString('pt-BR')} itens/registros de estoque prontos.`);
                        continue;
                    }

                    if (channel === 'AGENDA' || channel === 'ESCALA' || channel === 'ALOCACAO') {
                        audit.passthroughFiles.push(file);
                        let dataLines = 0, ign = 0;
                        for (let r = 1; r < rows.length; r++) {
                            if (isSummaryOrTotalRow(rows[r])) ign++;
                            else dataLines++;
                        }
                        audit.validRows += dataLines;
                        audit.ignoredRows += ign;
                        audit.months.add(typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR' ? activeMonth : '2026-11');
                        audit.details.push(`<strong>${_esc(fname)}</strong>: ${dataLines.toLocaleString('pt-BR')} linhas validadas para o painel.`);
                        continue;
                    }

                    // Canais PECAS ou SERVICOS: leitura auditada linha a linha em centavos
                    let hdrIdx = -1, hdr = [];
                    for (let r = 0; r < Math.min(rows.length, 15); r++) {
                        const cand = (rows[r] || []).map(normH);
                        if (cand.includes('EMPRESA') || cand.includes('PAV') || cand.includes('FILIAL')) {
                            hdrIdx = r; hdr = cand; break;
                        }
                    }

                    if (hdrIdx === -1) {
                        audit.passthroughFiles.push(file);
                        audit.details.push(`<strong>${_esc(fname)}</strong>: encaminhado ao leitor consolidado.`);
                        continue;
                    }

                    const iEmp = hdr.findIndex(h => h === 'EMPRESA' || h === 'PAV' || h === 'FILIAL');
                    const iVend = hdr.findIndex(h => h === 'VENDEDOR');
                    const iCons = hdr.findIndex(h => h === 'CONSULTOR');
                    const iTec = hdr.findIndex(h => h === 'TECNICO' || h === 'TECNICO NOME');
                    const iCod = hdr.findIndex(h => h.includes('CODIGO MERCADORIA'));
                    const iDesc = hdr.findIndex(h => h === 'MERCADORIA');
                    const iQtd = hdr.findIndex(h => h === 'QUANTIDADE');
                    const iValTot = hdr.findIndex(h => h === 'VALOR TOTAL');
                    const iValServ = hdr.findIndex(h => h === 'TOTAL SERVICO' || h.includes('TOTAL SERVIC'));
                    const iValMercOs = hdr.findIndex(h => h === 'TOTAL MERCADORIA' || h.includes('TOTAL MERCADOR'));
                    const iQtdOs = hdr.findIndex(h => h.includes('QTDE O.S') || h.includes('QTD O.S'));
                    const iMes = hdr.findIndex(h => h.includes('MES MOVIMENTA'));
                    const iDt = hdr.findIndex(h => h.includes('DATA EMISSAO') || h.includes('EMISSAO DOCTO') || h.includes('DATA CONCLUS'));

                    const isPecasFile = (iVend !== -1 || iCod !== -1) && iValTot !== -1;
                    const isServFile = (iCons !== -1 || iValServ !== -1 || iQtdOs !== -1);

                    if (channel === 'PECAS' && !isPecasFile) {
                        throw new Error(`O arquivo "${fname}" não possui colunas de Peças (Empresa, Vendedor, Valor Total). Use o botão "Subir Serviços" se for Ordem de Serviço.`);
                    }
                    if (channel === 'SERVICOS' && !isServFile) {
                        throw new Error(`O arquivo "${fname}" não possui colunas de Serviços/O.S. (Empresa, Consultor, Total Serviço, Qtde O.S.). Use o botão "Subir Peças" se for Saída de Mercadoria.`);
                    }

                    const addEmpStat = (role, name, pav, mk, pecVal, servVal, osCnt) => {
                        const cleanN = String(name || '').trim().toUpperCase().replace(/\s+/g, ' ');
                        if (!cleanN || cleanN === 'NAN' || cleanN === '-' || cleanN === '0') return;
                        const key = `${role}||${cleanN}`;
                        if (!audit.microworkPayload.empMap[key]) audit.microworkPayload.empMap[key] = { n: cleanN, r: role, p: pav, m: {} };
                        if (!audit.microworkPayload.empMap[key].m[mk]) audit.microworkPayload.empMap[key].m[mk] = [0, 0, 0];
                        audit.microworkPayload.empMap[key].m[mk][0] = centsAdd(audit.microworkPayload.empMap[key].m[mk][0], pecVal);
                        audit.microworkPayload.empMap[key].m[mk][1] = centsAdd(audit.microworkPayload.empMap[key].m[mk][1], servVal);
                        audit.microworkPayload.empMap[key].m[mk][2] += osCnt;
                    };

                    let fileValid = 0, fileIgn = 0, fileValSum = 0, fileOsSum = 0;

                    for (let r = hdrIdx + 1; r < rows.length; r++) {
                        const row = rows[r];
                        if (isSummaryOrTotalRow(row)) { fileIgn++; continue; }
                        const pav = mapEmpToPav(row[iEmp]);
                        if (!pav) { fileIgn++; continue; }
                        const mk = extractMonthKeyFromRow(row, iMes, iDt) || (typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR' ? activeMonth : '2026-11');
                        audit.months.add(mk);
                        fileValid++;

                        if (isPecasFile) {
                            audit.microworkPayload.isPecas = true;
                            const vlr = parseBrNumberStrict(row[iValTot]);
                            const qtd = iQtd !== -1 ? parseBrNumberStrict(row[iQtd]) : 0;
                            fileValSum = centsAdd(fileValSum, vlr);
                            audit.microworkPayload.byStore[pav] = centsAdd(audit.microworkPayload.byStore[pav] || 0, vlr);
                            if (!audit.microworkPayload.byMonthStore[mk]) audit.microworkPayload.byMonthStore[mk] = {};
                            audit.microworkPayload.byMonthStore[mk][pav] = centsAdd(audit.microworkPayload.byMonthStore[mk][pav] || 0, vlr);
                            if (iVend !== -1) addEmpStat('vendedor', row[iVend], pav, mk, vlr, 0, 0);
                            if (iTec !== -1 && row[iTec]) addEmpStat('tecnico', row[iTec], pav, mk, vlr, 0, 0);
                            if (iCod !== -1 && row[iCod]) {
                                const cod = String(row[iCod]).trim().toUpperCase();
                                const desc = iDesc !== -1 ? String(row[iDesc] || cod).trim().toUpperCase() : cod;
                                const curG = audit.microworkPayload.giroMap.get(cod) || { cod, desc, modelo: 'Linha Honda', familia: 'GERAL / OUTROS', qtd: 0, os: 0, varejo: 0 };
                                curG.qtd += Math.round(qtd);
                                curG.varejo += Math.round(qtd);
                                audit.microworkPayload.giroMap.set(cod, curG);
                            }
                        }

                        if (isServFile) {
                            audit.microworkPayload.isServ = true;
                            const serv = iValServ !== -1 ? parseBrNumberStrict(row[iValServ]) : 0;
                            const mercOs = iValMercOs !== -1 ? parseBrNumberStrict(row[iValMercOs]) : 0;
                            const totOsV = iValTot !== -1 ? parseBrNumberStrict(row[iValTot]) : centsAdd(mercOs, serv);
                            const osQ = iQtdOs !== -1 ? Math.max(0, Math.round(parseBrNumberStrict(row[iQtdOs]))) : 1;
                            fileValSum = centsAdd(fileValSum, serv);
                            audit.microworkPayload.byStore[pav] = centsAdd(audit.microworkPayload.byStore[pav] || 0, serv);
                            if (!audit.microworkPayload.byMonthStore[mk]) audit.microworkPayload.byMonthStore[mk] = {};
                            audit.microworkPayload.byMonthStore[mk][pav] = centsAdd(audit.microworkPayload.byMonthStore[mk][pav] || 0, serv);
                            if (!audit.microworkPayload.osMonthKey) audit.microworkPayload.osMonthKey = mk;
                            if (!audit.microworkPayload.osByPav[pav]) audit.microworkPayload.osByPav[pav] = { os: 0, merc: 0, serv: 0, total: 0 };
                            audit.microworkPayload.osByPav[pav].os += osQ;
                            audit.microworkPayload.osByPav[pav].merc = centsAdd(audit.microworkPayload.osByPav[pav].merc, mercOs);
                            audit.microworkPayload.osByPav[pav].serv = centsAdd(audit.microworkPayload.osByPav[pav].serv, serv);
                            audit.microworkPayload.osByPav[pav].total = centsAdd(audit.microworkPayload.osByPav[pav].total, totOsV);
                            if (iTec !== -1 && row[iTec]) {
                                const tNm = String(row[iTec]).trim().toUpperCase().replace(/\s+/g, ' ');
                                if (tNm && tNm !== 'NAN' && tNm !== '-') {
                                    const tKey = `${pav}||${tNm}`;
                                    if (!audit.microworkPayload.techByPav[tKey]) audit.microworkPayload.techByPav[tKey] = { nome: tNm, pav, os: 0, merc: 0, serv: 0, total: 0 };
                                    audit.microworkPayload.techByPav[tKey].os += osQ;
                                    audit.microworkPayload.techByPav[tKey].merc = centsAdd(audit.microworkPayload.techByPav[tKey].merc, mercOs);
                                    audit.microworkPayload.techByPav[tKey].serv = centsAdd(audit.microworkPayload.techByPav[tKey].serv, serv);
                                    audit.microworkPayload.techByPav[tKey].total = centsAdd(audit.microworkPayload.techByPav[tKey].total, totOsV);
                                }
                            }
                            fileOsSum += osQ;
                            if (iCons !== -1) addEmpStat('consultor', row[iCons], pav, mk, 0, serv, osQ);
                            if (iTec !== -1) addEmpStat('tecnico', row[iTec], pav, mk, 0, serv, osQ);
                        }
                    }

                    audit.validRows += fileValid;
                    audit.ignoredRows += fileIgn;
                    audit.totalValue = centsAdd(audit.totalValue, fileValSum);
                    audit.totalQty += fileOsSum;
                    audit.details.push(`<strong>${_esc(fname)}</strong>: ${fileValid.toLocaleString('pt-BR')} linhas válidas · Soma exata: <strong>${_fmtBRL(fileValSum)}</strong>${fileOsSum ? ` (${fileOsSum.toLocaleString('pt-BR')} O.S.)` : ''}`);
                }

                return audit;
            }

            let pendingAuditBatch = null;
            const prevLegacyUpload = window.handleExcelUpload;

            window.handleDedicatedUpload = async function (channel, input) {
                const files = Array.from((input && input.files) || []);
                if (!files.length) return;
                try {
                    if (channel === 'ESTOQUE') {
                        if (typeof window.handleEstoqueClientFile === 'function') {
                            await window.handleEstoqueClientFile({ files, value: '' });
                        }
                        return;
                    }
                    if (channel === 'ALOCACAO' && typeof window.handleAllocTablesUpload === 'function') {
                        for (const f of files) {
                            window.handleAllocTablesUpload({ files: [f], value: '' });
                        }
                        if (typeof refreshUploadCenterModal === 'function') refreshUploadCenterModal();
                        return;
                    }
                    if (typeof prevLegacyUpload === 'function') {
                        await prevLegacyUpload({ files, value: '' });
                        if (typeof refreshUploadCenterModal === 'function') refreshUploadCenterModal();
                        if (typeof renderAll === 'function') renderAll();
                        return;
                    }
                } catch (err) {
                    _toast('Erro ao importar arquivo', err.message || 'Não foi possível processar o arquivo selecionado.');
                } finally {
                    if (input) input.value = '';
                }
            };

            window.cancelAuditImport = function () {
                pendingAuditBatch = null;
                const modal = document.getElementById('auditImportModal');
                if (modal) modal.classList.remove('open');
            };

            window.confirmAuditImport = async function () {
                const audit = pendingAuditBatch;
                if (!audit) return;
                window.cancelAuditImport();

                const dbRef = getDBSafe();
                if (audit.channel === 'ESTOQUE') {
                    if (audit.estoqueFiles.length && typeof window.handleEstoqueClientFile === 'function') {
                        await window.handleEstoqueClientFile({ files: audit.estoqueFiles, value: '' });
                    }
                } else if (audit.channel === 'ALOCACAO') {
                    if (audit.passthroughFiles.length && typeof window.handleAllocTablesUpload === 'function') {
                        for (const f of audit.passthroughFiles) {
                            window.handleAllocTablesUpload({ files: [f], value: '' });
                        }
                    }
                } else if (audit.channel === 'AGENDA' || audit.channel === 'ESCALA') {
                    if (audit.passthroughFiles.length && typeof prevLegacyUpload === 'function') {
                        await prevLegacyUpload({ files: audit.passthroughFiles, value: '' });
                    } else if (typeof prevLegacyUpload === 'function' && audit.fileNames.length) {
                        // Garante atualizacao direta via leitor legado quando o arquivo nao foi roteado para passthrough
                        const rawInputs = [document.getElementById('dedPecasInput'), document.getElementById('dedServicosInput')];
                        for (const inp of rawInputs) {
                            if (inp && inp._lastFiles && inp._lastFiles.length) {
                                await prevLegacyUpload({ files: inp._lastFiles, value: '' });
                                inp._lastFiles = null;
                            }
                        }
                    }
                } else {
                    // PECAS ou SERVICOS: atualiza ranking de equipe e giro sem tocar nos KPIs principais
                    if (dbRef) {
                        if (!Array.isArray(dbRef.empMonthly)) dbRef.empMonthly = [];
                        const byKey = new Map();
                        dbRef.empMonthly.forEach(it => byKey.set(`${it.r}||${String(it.n || '').trim().toUpperCase()}`, it));
                        Object.values(audit.microworkPayload.empMap).forEach(inc => {
                            const k = `${inc.r}||${inc.n}`;
                            const cur = byKey.get(k);
                            if (cur) {
                                if (!cur.m) cur.m = {};
                                Object.entries(inc.m).forEach(([mk, arr]) => { cur.m[mk] = arr; });
                                if (inc.p) cur.p = inc.p;
                            } else {
                                dbRef.empMonthly.push(inc);
                            }
                        });
                    }
                    if (dbRef && dbRef.monthsDB) {
                        const mP = audit.microworkPayload;
                        const mDates = Object.keys(mP.byMonthStore || {});
                        if (mDates.length > 0) {
                            mDates.forEach(mk => {
                                if (!dbRef.monthsDB[mk] || !Array.isArray(dbRef.monthsDB[mk].stores)) return;
                                dbRef.monthsDB[mk].stores.forEach(st => {
                                    const v = Number((mP.byMonthStore[mk] && mP.byMonthStore[mk][st.loja]) || 0);
                                    if (mP.isPecas) st.realPecas = centsAdd(0, v);
                                    if (mP.isServ) st.realMo = centsAdd(0, v);
                                });
                            });
                        } else if (Object.keys(mP.byStore || {}).length > 0) {
                            const curMk = (typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR') ? activeMonth : '2026-12';
                            if (dbRef.monthsDB[curMk] && Array.isArray(dbRef.monthsDB[curMk].stores)) {
                                dbRef.monthsDB[curMk].stores.forEach(st => {
                                    const v = Number(mP.byStore[st.loja] || 0);
                                    if (mP.isPecas) st.realPecas = centsAdd(0, v);
                                    if (mP.isServ) st.realMo = centsAdd(0, v);
                                });
                            }
                        }
                    }
                    if (dbRef && audit.microworkPayload.isServ && Object.keys(audit.microworkPayload.osByPav || {}).length > 0) {
                        const osMk = audit.microworkPayload.osMonthKey || ((typeof activeMonth === 'string' && activeMonth !== 'ALL_YEAR') ? activeMonth : '2026-12');
                        if (!dbRef.osQuinzena) dbRef.osQuinzena = {};
                        if (!dbRef.osQuinzena[osMk]) dbRef.osQuinzena[osMk] = {};
                        let totOs = 0, totMerc = 0, totServ = 0, totVal = 0;
                        Object.values(audit.microworkPayload.osByPav).forEach(p => {
                            totOs += (p.os || 0);
                            totMerc = centsAdd(totMerc, p.merc || 0);
                            totServ = centsAdd(totServ, p.serv || 0);
                            totVal = centsAdd(totVal, p.total || 0);
                        });
                        const payload = {
                            dtIni: '01/' + osMk.split('-')[1] + '/' + osMk.split('-')[0],
                            dtFim: '31/' + osMk.split('-')[1] + '/' + osMk.split('-')[0],
                            os: totOs,
                            merc: totMerc,
                            serv: totServ,
                            total: totVal,
                            pavs: audit.microworkPayload.osByPav,
                            tecnicos: Object.values(audit.microworkPayload.techByPav || {})
                        };
                        dbRef.osQuinzena[osMk].full = payload;
                        dbRef.osQuinzena[osMk].q1 = payload;
                        if (typeof renderQuinzenalPanel === 'function') {
                            try { renderQuinzenalPanel(); } catch (e) {}
                        }
                    }
                    if (audit.microworkPayload.isPecas && audit.microworkPayload.giroMap.size > 0 && window.TOP_VENDIDOS) {
                        const arrGiro = Array.from(audit.microworkPayload.giroMap.values()).sort((a, b) => b.qtd - a.qtd);
                        window.TOP_VENDIDOS.length = 0;
                        window.TOP_VENDIDOS.push(...arrGiro.slice(0, 200));
                        if (window.META_STATS) {
                            window.META_STATS.mvQtdTotal = arrGiro.reduce((acc, x) => acc + (x.qtd || 0), 0);
                            window.META_STATS.mvSkusTotal = arrGiro.length;
                        }
                    }
                    if (audit.passthroughFiles.length && typeof prevLegacyUpload === 'function') {
                        await prevLegacyUpload({ files: audit.passthroughFiles, value: '' });
                    }
                }

                enforceOfficialKpis();
                if (typeof saveDB === 'function') { try { saveDB(); } catch (e) {} }
                if (typeof renderAll === 'function') { try { renderAll(); } catch (e) {} }
                if (typeof renderEstoque === 'function') { try { renderEstoque(); } catch (e) {} }
                _toast('Auditado e Atualizado!', `${audit.validRows.toLocaleString('pt-BR')} registros aplicados com sucesso.`);
            };

            // Mantém o botão global compatível, roteando automaticamente pelo conteúdo com auditoria
            window.handleExcelUpload = async function (input) {
                const files = Array.from((input && input.files) || []);
                if (!files.length) return;
                const first = files[0];
                const up = (first.name || '').toUpperCase();
                if (/OBSOLET|ESTOQUE|MAIS VENDIDOS|CLIENT/.test(up) && !/FATURAMENTO|SAIDA|ORDEM/.test(up)) {
                    return window.handleDedicatedUpload('ESTOQUE', { files, value: '' });
                }
                if (/ORDEM|SERVIC/.test(up) || /\.PDF$/i.test(up)) {
                    return window.handleDedicatedUpload('SERVICOS', { files, value: '' });
                }
                if (/SAIDA|MERCADOR|PECA|VENDEDOR/.test(up)) {
                    return window.handleDedicatedUpload('PECAS', { files, value: '' });
                }
                if (/ESCALA/.test(up)) {
                    return window.handleDedicatedUpload('ESCALA', { files, value: '' });
                }
                return window.handleDedicatedUpload('AGENDA', { files, value: '' });
            };

            const origSaveDB = window.saveDB;
            window.saveDB = function () {
                enforceOfficialKpis();
                if (typeof origSaveDB === 'function') origSaveDB();
            };

            enforceOfficialKpis();
            if (typeof renderAll === 'function') { try { renderAll(); } catch (e) {} }
        })();

        
        // Garante renderização imediata ao carregar a página
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => { try { renderEstoque(); } catch (e) {} });
        } else {
            try { renderEstoque(); } catch (e) {}
        }
    })();

// ==================== BLINDAGEM DE INTEGRIDADE E ESTABILIDADE ====================
(function () {
    'use strict';

    // 1. MOTOR MATEMÁTICO EM CENTAVOS (TOLERÂNCIA ZERO A ERRO DE PONTO FLUTUANTE)
    const AlvoradaMath = {
        toCents(v) {
            const n = Number(v);
            if (!Number.isFinite(n)) return 0;
            return Math.round(n * 100);
        },
        fromCents(c) {
            const n = Number(c);
            if (!Number.isFinite(n)) return 0;
            return Math.round(n) / 100;
        },
        add(a, b) {
            return (this.toCents(a) + this.toCents(b)) / 100;
        },
        sub(a, b) {
            return (this.toCents(a) - this.toCents(b)) / 100;
        },
        sum(arr) {
            let acc = 0;
            for (let i = 0; i < (arr ? arr.length : 0); i++) acc += this.toCents(arr[i]);
            return acc / 100;
        },
        safePct(num, den) {
            const d = Number(den);
            const n = Number(num);
            if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(n)) return 0;
            return Math.round((n / d) * 10000) / 100;
        },
        splitCents(total, n) {
            if (!n || n <= 0) return [];
            const totC = this.toCents(total);
            const base = Math.floor(totC / n);
            const rem = totC - (base * n);
            return Array.from({ length: n }, (_, i) => (base + (i < rem ? 1 : 0)) / 100);
        },
        reconcileDB(db) {
            if (!db || typeof db !== 'object') return;
            // Trava 1: Limpar resíduos de ponto flutuante em todos os meses/lojas
            if (db.monthsDB && typeof db.monthsDB === 'object') {
                Object.values(db.monthsDB).forEach(m => {
                    if (!m || !Array.isArray(m.stores)) return;
                    m.stores.forEach(s => {
                        s.realPecas = Math.max(0, this.fromCents(this.toCents(s.realPecas)));
                        s.metaPecas = Math.max(0, this.fromCents(this.toCents(s.metaPecas)));
                        s.realMo = Math.max(0, this.fromCents(this.toCents(s.realMo)));
                        s.metaMo = Math.max(0, this.fromCents(this.toCents(s.metaMo)));
                        if (s.desafio !== undefined) s.desafio = Math.max(0, this.fromCents(this.toCents(s.desafio)));
                    });
                });
            }
            // Trava 2: Garantir fechamento horizontal (Mercadoria + Serviço === Total) em osQuinzena
            if (db.osQuinzena && typeof db.osQuinzena === 'object') {
                Object.values(db.osQuinzena).forEach(qm => {
                    if (!qm || typeof qm !== 'object') return;
                    ['q1', 'q2', 'full'].forEach(pk => {
                        const pObj = qm[pk];
                        if (!pObj || !pObj.pavs) return;
                        Object.values(pObj.pavs).forEach(pv => {
                            if (!pv) return;
                            const mc = this.toCents(pv.merc);
                            const sc = this.toCents(pv.serv);
                            pv.merc = mc / 100;
                            pv.serv = sc / 100;
                            pv.total = (mc + sc) / 100;
                            if (pv.techs && typeof pv.techs === 'object') {
                                Object.values(pv.techs).forEach(td => {
                                    if (!td) return;
                                    const tmc = this.toCents(td.merc);
                                    const tsc = this.toCents(td.serv);
                                    td.merc = tmc / 100;
                                    td.serv = tsc / 100;
                                    td.total = (tmc + tsc) / 100;
                                });
                            }
                        });
                    });
                });
            }
        }
    };
    window.AlvoradaMath = AlvoradaMath;

    function getLiveDB() {
        try { if (typeof DB !== 'undefined' && DB) return DB; } catch (e) {}
        return window.DB || null;
    }

    // Hook automático na persistência (saveDB) para reconciliar sempre antes de gravar
    const prevSaveDB = window.saveDB;
    if (typeof prevSaveDB === 'function') {
        window.saveDB = function () {
            try { AlvoradaMath.reconcileDB(getLiveDB()); } catch (e) {}
            return prevSaveDB.apply(this, arguments);
        };
    }

    // 2. BLINDAGEM DE RESPOSTA DE BOTÕES (SAFE WRAPPER + ANTI-DUPLO CLIQUE + RESET DE INPUTS)
    function notifyErr(label, err) {
        console.error('[Alvorada Shield]', label, err);
        if (typeof window.toast === 'function') {
            try { window.toast('Atenção (' + label + ')', (err && err.message) ? err.message : 'Ação recuperada sem travar o painel.'); } catch (_) {}
        }
    }

    function wrapSafe(fnName, asyncLock) {
        const orig = window[fnName];
        if (typeof orig !== 'function' || orig.__alvoradaShielded) return;
        let inFlight = false;
        const wrapped = function () {
            if (asyncLock && inFlight) return;
            try {
                if (asyncLock) inFlight = true;
                const res = orig.apply(this, arguments);
                if (res && typeof res.then === 'function') {
                    return res.catch(err => { notifyErr(fnName, err); }).finally(() => { inFlight = false; });
                }
                if (asyncLock) inFlight = false;
                return res;
            } catch (err) {
                if (asyncLock) inFlight = false;
                notifyErr(fnName, err);
            }
        };
        wrapped.__alvoradaShielded = true;
        window[fnName] = wrapped;
    }

    [
        'switchView', 'changeMonth', 'setAppTheme', 'saveDealModal', 'saveMercModal',
        'saveEscalaModal', 'saveOrgEmpEdit', 'autoDistributeTechMetas', 'confirmZeroMonth',
        'renderEstoque', 'renderMercadorias', 'renderMonthCompare', 'processEstoqueClientPaste',
        'openExecReportModal', 'openUploadCenterModal', 'openCloudSyncModal'
    ].forEach(fn => wrapSafe(fn, false));

    [
        'handleDedicatedUpload', 'handleEstoqueClientFile', 'handleExcelUpload',
        'exportToExcel', 'exportEstoqueActionPlanExcel', 'exportMercadoriasExcel',
        'exportFullReportExcel', 'openChartSnapshot', 'renderSnapshotPreset'
    ].forEach(fn => wrapSafe(fn, true));

    // 3. COALESCÊNCIA DE RENDERIZAÇÃO (requestAnimationFrame) PARA EVITAR RE-RENDERS EM CASCATA
    if (typeof window.renderAll === 'function' && !window.renderAll.__rafCoalesced) {
        const origRenderAll = window.renderAll;
        let rafPending = false;
        const coalescedRenderAll = function () {
            if (rafPending) return;
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                try { origRenderAll(); } catch (err) { notifyErr('renderAll', err); }
            });
        };
        coalescedRenderAll.__rafCoalesced = true;
        window.renderAll = coalescedRenderAll;
    }

    // 4. DEBOUNCE AUTOMÁTICO (140ms) NOS CAMPOS DE BUSCA PARA DIGITAÇÃO FLUIDA SEM TRAVAR
    function attachSearchDebounce(inputId, fnName, waitMs) {
        const el = document.getElementById(inputId);
        if (!el || el.__debounced) return;
        el.__debounced = true;
        el.removeAttribute('oninput');
        let timer = null;
        el.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                if (typeof window[fnName] === 'function') window[fnName]();
            }, waitMs);
        });
    }

    function initUXShield() {
        attachSearchDebounce('estSearchInput', 'renderEstoque', 140);
        attachSearchDebounce('mercSearchInput', 'renderMercadorias', 140);
        attachSearchDebounce('mcEmpSearch', 'renderMonthCompare', 140);
        attachSearchDebounce('ouEmpSearch', 'renderOrgUnitModalBody', 120);

        // Garante que qualquer <input type="file"> sempre possa reenviar o mesmo arquivo
        document.querySelectorAll('input[type="file"]').forEach(inp => {
            inp.addEventListener('click', function () { this.value = ''; });
        });

        // Atalho Ctrl+K / Cmd+K para focar a busca da aba ativa (Lei de Jakob)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                const activeSec = document.querySelector('.view-section.active');
                const searchEl = activeSec ? activeSec.querySelector('input[type="search"]') : null;
                if (searchEl) {
                    e.preventDefault();
                    searchEl.focus();
                    searchEl.select();
                }
            } else if (e.key === 'Escape') {
                // Fecha o modal aberto mais recente caso não haja handler específico
                const openModals = Array.from(document.querySelectorAll('.modal-backdrop.open'));
                if (openModals.length) {
                    openModals[openModals.length - 1].classList.remove('open');
                }
            }
        });

        // Reconciliação inicial da base carregada
        try { AlvoradaMath.reconcileDB(getLiveDB()); } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUXShield);
    } else {
        initUXShield();
    }
})();
