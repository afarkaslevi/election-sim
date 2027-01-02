/* =========================================================================
   Election Simulator – Spacious 5-View Workspace, Electoral Coalitions
   (Pre-Election Blocs), Structured Results Model & Cabinet Builder
   ========================================================================= */
(function () {
  'use strict';

  const ES = (window.ES = window.ES || {});
  const { el, fmt, fmtInt, sum, clone, textOn } = ES.util;

  /* --------------------------------------------------------------------- */
  /* 1. Pre-Election Electoral Coalitions / Joint Blocs Engine (ES.blocs)  */
  /* --------------------------------------------------------------------- */
  const BLOC_COLORS = [
    '#2563eb', // Royal Blue
    '#e11d48', // Crimson Rose
    '#059669', // Emerald Green
    '#d97706', // Warm Amber
    '#0284c7', // Ocean Cyan
    '#dc2626', // Scarlet Red
    '#0d9488', // Deep Teal
    '#1d4ed8', // Cobalt Blue
  ];

  const BLOC_MODES = [
    { value: 'full', short: 'Joint Pact', label: 'Full Joint Pact (List + Constituencies)' },
    { value: 'smc', short: 'District Pact', label: 'Constituency Stand-Down Pact Only' },
    { value: 'list', short: 'Joint List', label: 'Joint Proportional List Only' },
  ];

  const COUNTRY_BLOC_PRESETS = {
    hungary: [
      { name: 'United Opposition Pact', members: ['TISZA', 'DK', 'MKKP', 'MOMENTUM', 'MSZP', 'JOBBIK', 'LMP'], discipline: 0.94, color: '#0284c7' },
      { name: 'Democratic Left–Liberal Bloc', members: ['MSZP', 'SZDSZ', 'DK', 'LMP', 'MOMENTUM'], discipline: 0.96, color: '#e11d48' },
      { name: 'National Right Pact', members: ['FIDESZ', 'KDNP', 'MDF', 'FKGP', 'MIHAZANK'], discipline: 0.95, color: '#d97706' },
      { name: '1990 Christian-Conservative Bloc', members: ['MDF', 'FKGP', 'KDNP'], discipline: 0.94, color: '#059669' },
    ],
    budapest: [
      { name: 'Progressive City Pact', members: ['dk', 'mkkp', 'tisza'], discipline: 0.94, color: '#0284c7' },
      { name: 'Urban Reform Alliance', members: ['tisza', 'vitezy_list', 'mkkp'], discipline: 0.95, color: '#0d9488' },
      { name: 'Mayoral Joint Front (Karácsony + Vitézy)', members: ['karacsony', 'vitezy'], discipline: 0.90, color: '#059669' },
    ],
    eu: [
      { name: 'Pro-EU Centrist Alliance', members: ['EPP', 'SD', 'RENEW'], discipline: 0.95, color: '#2563eb' },
      { name: 'Progressive Green–Left Bloc', members: ['SD', 'GREENS', 'LEFT'], discipline: 0.95, color: '#e11d48' },
      { name: 'Sovereigntist & National Right Bloc', members: ['ECR', 'PFE', 'ESN'], discipline: 0.94, color: '#1d4ed8' },
    ],
    germany: [
      { name: 'CDU/CSU Union Joint List', members: ['CDU', 'CSU'], discipline: 0.99, color: '#2563eb' },
      { name: 'Red–Green Alliance (SPD + Grüne)', members: ['SPD', 'GRUNE'], discipline: 0.95, color: '#e11d48' },
      { name: 'Left Front (Die Linke + BSW)', members: ['LINKE', 'BSW'], discipline: 0.92, color: '#dc2626' },
      { name: 'Bourgeois Centre-Right Pact', members: ['CDU', 'CSU', 'FDP', 'FW'], discipline: 0.93, color: '#0284c7' },
    ],
    france: [
      { name: 'Nouveau Front Populaire (Left Bloc)', members: ['lfi', 'ps', 'eco', 'pcf', 'melenchon', 'glucksmann', 'tondelier', 'roussel'], discipline: 0.94, color: '#e11d48' },
      { name: 'Ensemble (Presidential Centre Bloc)', members: ['ren', 'hor', 'modem', 'philippe', 'attal'], discipline: 0.95, color: '#d97706' },
      { name: 'Union des Droites (RN + UDR + R!)', members: ['rn', 'udr', 'rec', 'zemmour', 'nda'], discipline: 0.94, color: '#1d4ed8' },
      { name: 'Republican Right–Centre Pact', members: ['lr', 'hor', 'ren', 'retailleau', 'philippe'], discipline: 0.92, color: '#0284c7' },
    ],
    uk: [
      { name: 'Progressive Alliance (Lab + LD + Green)', members: ['lab', 'ld', 'green'], discipline: 0.93, color: '#e11d48', mode: 'smc' },
      { name: 'Unite the Right Pact (Con + Reform UK)', members: ['con', 'ref'], discipline: 0.94, color: '#0284c7', mode: 'smc' },
      { name: 'Celtic & Green Pact (SNP + PC + Green)', members: ['snp', 'pc', 'green'], discipline: 0.95, color: '#059669', mode: 'smc' },
      { name: 'NI Unionist Pact (DUP + UUP + TUV)', members: ['dup', 'uup', 'tuv'], discipline: 0.95, color: '#d97706', mode: 'smc' },
    ],
    usa: [
      { name: 'Progressive–Independent Fusion', members: ['D', 'I', 'MAMDANI'], discipline: 0.95, color: '#2563eb' },
      { name: 'NYC Anti-Mamdani Fusion Ticket', members: ['CUOMO', 'SLIWA', 'ADAMS'], discipline: 0.90, color: '#d97706' },
    ],
    canada: [
      { name: 'Progressive Stand-Down Pact (LPC + NDP + GPC)', members: ['LPC', 'NDP', 'GPC'], discipline: 0.93, color: '#e11d48', mode: 'smc' },
      { name: 'United Right Pact (CPC + PPC)', members: ['CPC', 'PPC'], discipline: 0.94, color: '#2563eb', mode: 'smc' },
    ],
    denmark: [
      { name: 'Rød Blok (Red–Green Alliance)', members: ['A', 'SF', 'O_RED', 'ALT', 'B'], discipline: 0.96, color: '#e11d48' },
      { name: 'Blå Blok (Liberal–Conservative Pact)', members: ['V', 'I', 'C', 'AE', 'O_DPP', 'H'], discipline: 0.95, color: '#2563eb' },
      { name: 'SVM Centrist Pact', members: ['A', 'V', 'M'], discipline: 0.94, color: '#0d9488' },
    ],
    italy: [
      { name: 'Campo Largo (Progressive Bloc)', members: ['PD', 'M5S', 'AVS', 'PE'], discipline: 0.94, color: '#e11d48' },
      { name: 'Terzo Polo + +Europa Liberal List', members: ['AZIV', 'PE'], discipline: 0.96, color: '#0284c7' },
      { name: 'Centrodestra Unito Joint List', members: ['FDI', 'LEGA', 'FI', 'NM'], discipline: 0.97, color: '#2563eb' },
    ],
    spain: [
      { name: 'Bloque de Izquierdas (PSOE + Sumar + Podemos)', members: ['PSOE', 'SUMAR', 'PODEMOS'], discipline: 0.95, color: '#e11d48' },
      { name: 'España Suma (PP + Vox Pact)', members: ['PP', 'VOX'], discipline: 0.94, color: '#2563eb' },
      { name: 'Plurinational Left Pact (ERC + Bildu + BNG)', members: ['ERC', 'BILDU', 'BNG'], discipline: 0.97, color: '#059669' },
    ],
    israel: [
      { name: 'Centrist–Democratic Bloc (Yashar + YA + NU)', members: ['YASHAR', 'YA', 'NU'], discipline: 0.96, color: '#0284c7' },
      { name: 'Joint Arab List (Hadash + Ra\'am + Balad)', members: ['HADASH', 'RAAM', 'BALAD'], discipline: 0.96, color: '#059669' },
      { name: 'National–Religious Bloc (Likud + RZ + Otzma)', members: ['LIKUD', 'RZ', 'OY'], discipline: 0.97, color: '#2563eb' },
      { name: 'Haredi Torah Bloc (Shas + UTJ)', members: ['SHAS', 'UTJ'], discipline: 0.99, color: '#d97706' },
    ],
    poland: [
      { name: 'October 15 Democratic Pact (KO + TD + Lewica)', members: ['KO', 'TD', 'LEWICA', 'TRZASKOWSKI', 'HOLOWNIA', 'BIEJAT'], discipline: 0.95, color: '#0284c7' },
      { name: 'National Right Pact (PiS + Konfederacja)', members: ['PIS', 'KONF', 'NAWROCKI', 'MENTZEN'], discipline: 0.92, color: '#2563eb' },
      { name: 'United Left (Lewica + Razem)', members: ['LEWICA', 'BIEJAT', 'ZANDBERG'], discipline: 0.96, color: '#e11d48' },
    ],
    ukraine: [
      { name: 'Pro-European Reform Pact (SN + Holos + PES)', members: ['SN', 'HOLOS', 'PES', 'ZELENSKY', 'POROSHENKO'], discipline: 0.93, color: '#059669' },
      { name: 'National Democratic Bloc (PES + Batkivshchyna + Holos)', members: ['PES', 'BAT', 'HOLOS', 'POROSHENKO', 'TYMOSHENKO'], discipline: 0.92, color: '#2563eb' },
    ],
    russia: [
      { name: 'Democratic Liberal Pact (Yabloko + SPS)', members: ['YABLOKO', 'SPS', 'YAVLINSKY', 'MITROKHIN', 'NAVALNY'], discipline: 0.95, color: '#059669' },
      { name: 'Left–Patriotic Front (KPRF + Rodina)', members: ['KPRF', 'RODINA', 'ZYUGANOV', 'MELNIKOV'], discipline: 0.94, color: '#dc2626' },
    ],
  };

  // 1-Click Full Multi-Bloc System Scenarios (sets up 2–3 competing blocs simultaneously)
  const COUNTRY_MULTIBLOC_SYSTEMS = {
    hungary: [
      {
        label: '⚡ Two-Bloc System (National Right vs. United Opposition)',
        blocs: [
          { name: 'United Opposition Bloc', members: ['TISZA', 'DK', 'MKKP', 'MOMENTUM', 'MSZP', 'JOBBIK', 'LMP', 'SZDSZ'], discipline: 0.94, color: '#0284c7' },
          { name: 'National Right Bloc', members: ['FIDESZ', 'KDNP', 'MDF', 'FKGP', 'MIHAZANK'], discipline: 0.95, color: '#d97706' },
        ],
      },
    ],
    denmark: [
      {
        label: '⚡ Classic Rød Blok vs. Blå Blok',
        blocs: [
          { name: 'Rød Blok (Red–Green)', members: ['A', 'SF', 'O_RED', 'ALT', 'B'], discipline: 0.96, color: '#e11d48' },
          { name: 'Blå Blok (Blue Right)', members: ['V', 'I', 'C', 'AE', 'O_DPP', 'H'], discipline: 0.95, color: '#2563eb' },
        ],
      },
    ],
    germany: [
      {
        label: '⚡ Two-Camp Polarization (Red–Green vs. Bourgeois Right)',
        blocs: [
          { name: 'Red–Green Camp', members: ['SPD', 'GRUNE'], discipline: 0.95, color: '#e11d48' },
          { name: 'Bourgeois Centre-Right Bloc', members: ['CDU', 'CSU', 'FDP', 'FW'], discipline: 0.95, color: '#2563eb' },
        ],
      },
    ],
    uk: [
      {
        label: '⚡ Two-Bloc Stand-Down (Progressive Pact vs. Unite the Right)',
        blocs: [
          { name: 'Progressive Alliance', members: ['lab', 'ld', 'green'], discipline: 0.93, color: '#e11d48', mode: 'smc' },
          { name: 'Unite the Right Pact', members: ['con', 'ref'], discipline: 0.94, color: '#0284c7', mode: 'smc' },
        ],
      },
    ],
    france: [
      {
        label: '⚡ Tripolar 3-Bloc System (NFP vs. Ensemble vs. National Right)',
        blocs: [
          { name: 'Nouveau Front Populaire', members: ['lfi', 'ps', 'eco', 'pcf', 'melenchon', 'glucksmann', 'tondelier', 'roussel'], discipline: 0.94, color: '#e11d48' },
          { name: 'Ensemble (Centre)', members: ['ren', 'hor', 'modem', 'philippe', 'attal'], discipline: 0.95, color: '#d97706' },
          { name: 'Union des Droites', members: ['rn', 'udr', 'rec', 'zemmour', 'nda'], discipline: 0.95, color: '#1d4ed8' },
        ],
      },
    ],
    italy: [
      {
        label: '⚡ Bipolar System (Campo Largo vs. Centrodestra)',
        blocs: [
          { name: 'Campo Largo (Progressives)', members: ['PD', 'M5S', 'AVS', 'PE'], discipline: 0.94, color: '#e11d48' },
          { name: 'Centrodestra Unito', members: ['FDI', 'LEGA', 'FI', 'NM'], discipline: 0.97, color: '#2563eb' },
        ],
      },
    ],
    spain: [
      {
        label: '⚡ Two-Bloc System (Izquierdas vs. Derechas)',
        blocs: [
          { name: 'Bloque de Izquierdas', members: ['PSOE', 'SUMAR', 'PODEMOS'], discipline: 0.95, color: '#e11d48' },
          { name: 'Bloque de Derechas', members: ['PP', 'VOX'], discipline: 0.94, color: '#2563eb' },
        ],
      },
    ],
    israel: [
      {
        label: '⚡ Two-Camp System (National–Haredi vs. Democratic–Centrist)',
        blocs: [
          { name: 'National–Religious & Haredi Camp', members: ['LIKUD', 'SHAS', 'UTJ', 'RZ', 'OY'], discipline: 0.97, color: '#2563eb' },
          { name: 'Centrist–Democratic Camp', members: ['YASHAR', 'YA', 'NU', 'DEM'], discipline: 0.95, color: '#0284c7' },
        ],
      },
    ],
    poland: [
      {
        label: '⚡ Two-Bloc System (October 15 Democratic Pact vs. National Right)',
        blocs: [
          { name: 'Democratic Coalition Bloc', members: ['KO', 'TD', 'LEWICA', 'TRZASKOWSKI', 'HOLOWNIA', 'BIEJAT'], discipline: 0.95, color: '#0284c7' },
          { name: 'National Right Bloc', members: ['PIS', 'KONF', 'NAWROCKI', 'MENTZEN'], discipline: 0.92, color: '#2563eb' },
        ],
      },
    ],
    eu: [
      {
        label: '⚡ Three-Bloc Euro-Parliament (Left–Green vs. Grand Centre vs. Right)',
        blocs: [
          { name: 'Green–Left Progressive Bloc', members: ['GREENS', 'LEFT'], discipline: 0.95, color: '#059669' },
          { name: 'Pro-EU Grand Centre', members: ['EPP', 'SD', 'RENEW'], discipline: 0.95, color: '#2563eb' },
          { name: 'Sovereigntist Right Bloc', members: ['ECR', 'PFE', 'ESN'], discipline: 0.94, color: '#d97706' },
        ],
      },
    ],
    canada: [
      {
        label: '⚡ Two-Bloc Stand-Down (Progressive Pact vs. United Right)',
        blocs: [
          { name: 'Progressive Pact', members: ['LPC', 'NDP', 'GPC'], discipline: 0.93, color: '#e11d48', mode: 'smc' },
          { name: 'United Right Pact', members: ['CPC', 'PPC'], discipline: 0.94, color: '#2563eb', mode: 'smc' },
        ],
      },
    ],
  };

  const blocStore = {};   // scopeKey -> [{ id, name, members, discipline, enabled, color, mode }]
  const nativeStore = {}; // countryId -> [{ id, name, members, discipline, enabled, color, mode, nativeMath: true }]
  const blocCtx = {};     // countryId -> { scopeKey, parties, values, onChange, hostEl, sliderCard }

  function getScopeKey(cid, parties) {
    const c = cid || ES.activeCountryId || 'hungary';
    const sig = (parties || []).map((p) => p.id).filter(Boolean).slice(0, 6).join(',');
    return sig ? `${c}::${sig}` : (blocCtx[c] ? blocCtx[c].scopeKey : c);
  }

  function pickNextBlocColor(existingList, fallbackColor) {
    const used = new Set((existingList || []).map((b) => (b.color || '').toLowerCase()));
    if (fallbackColor && !used.has(fallbackColor.toLowerCase())) return fallbackColor;
    for (const col of BLOC_COLORS) {
      if (!used.has(col.toLowerCase())) return col;
    }
    return BLOC_COLORS[(existingList ? existingList.length : 0) % BLOC_COLORS.length];
  }

  function cleanStr(s) {
    return String(s || '').trim().toLowerCase();
  }

  const blocs = (ES.blocs = {
    COLORS: BLOC_COLORS,
    MODES: BLOC_MODES,

    getList(cid, parties) {
      const c = cid || ES.activeCountryId || 'hungary';
      const key = parties ? getScopeKey(c, parties) : (blocCtx[c] ? blocCtx[c].scopeKey : c);
      if (!blocStore[key]) blocStore[key] = [];
      return blocStore[key];
    },

    /**
     * Register built-in country-level alliances (e.g. France NFP/Ensemble/RN-UDR or Italy Centrodestra/Centrosinistra)
     * whose vote pooling is computed natively by the country module, so Parliament, Results, and Coalition views
     * highlight them automatically without double-pooling their votes.
     */
    setNativeBlocs(cid, list) {
      const c = cid || ES.activeCountryId || 'hungary';
      nativeStore[c] = (list || [])
        .filter((b) => b && Array.isArray(b.members) && b.members.length >= 2 && b.enabled !== false)
        .map((b, idx) => ({
          id: b.id || `native_${c}_${idx}`,
          name: b.name,
          members: Array.from(new Set(b.members)).filter(Boolean),
          discipline: b.discipline || 0.96,
          color: b.color || BLOC_COLORS[idx % BLOC_COLORS.length],
          mode: b.mode || 'full',
          enabled: true,
          nativeMath: true,
        }));
      if (blocCtx[c] && blocCtx[c].hostEl && blocCtx[c].hostEl.isConnected) {
        this.renderCard(c);
      }
    },

    getNativeBlocs(cid) {
      const c = cid || ES.activeCountryId || 'hungary';
      return nativeStore[c] || [];
    },

    /**
     * Resolve any party or results-table row object (even when `id` was omitted in country rows)
     * to its canonical party `id` for the given country.
     */
    resolvePartyId(partyOrId, cid) {
      if (!partyOrId) return null;
      if (typeof partyOrId === 'string') return partyOrId;
      if (partyOrId.id) return partyOrId.id;

      const c = cid || ES.activeCountryId || 'hungary';
      const candidates = [];
      if (blocCtx[c] && Array.isArray(blocCtx[c].parties)) candidates.push(...blocCtx[c].parties);
      if (wsState && wsState.lastHemicycleData && Array.isArray(wsState.lastHemicycleData.parties)) {
        candidates.push(...wsState.lastHemicycleData.parties);
      }

      const targetName = cleanStr(partyOrId.name);
      const targetShort = cleanStr(partyOrId.short);
      const targetBase = targetName.split(' (')[0].split(' – ')[0].trim();
      const shortBase = targetShort.split(' (')[0].split(' – ')[0].trim();
      const targetLeader = cleanStr(partyOrId.leader);

      for (const p of candidates) {
        if (!p || !p.id) continue;
        const pid = cleanStr(p.id);
        const pName = cleanStr(p.name);
        const pShort = cleanStr(p.short);
        if (
          (targetShort && (targetShort === pShort || targetShort === pid || targetShort === pName)) ||
          (shortBase && (shortBase === pShort || shortBase === pid || shortBase === pName)) ||
          (targetName && (targetName === pName || targetName === pShort || targetName === pid)) ||
          (targetBase && (targetBase === pName || targetBase === pShort))
        ) {
          return p.id;
        }
        // Check if leader field contains "(Full Party Name)" as in italy.js
        if (pName && targetLeader && targetLeader.includes(`(${pName})`)) {
          return p.id;
        }
      }

      const ideo = ES.getIdeology ? ES.getIdeology(partyOrId) : null;
      if (ideo && ideo.id) return ideo.id;
      return null;
    },

    /**
     * Active user-created blocs used by electoral math hooks (excludes nativeMath blocs).
     */
    getActive(cid, keySet, stage = null) {
      const list = this.getList(cid);
      return list
        .filter((b) => {
          if (!b.enabled || !Array.isArray(b.members) || b.members.length < 2) return false;
          const m = b.mode || 'full';
          if (stage === 'list' && m === 'smc') return false;
          if (stage === 'smc' && m === 'list') return false;
          return true;
        })
        .map((b, idx) => {
          const present = keySet ? b.members.filter((m) => keySet.has(m)) : b.members.slice();
          return {
            ...b,
            color: b.color || BLOC_COLORS[idx % BLOC_COLORS.length],
            mode: b.mode || 'full',
            present,
          };
        })
        .filter((b) => b.present.length >= 2);
    },

    /**
     * Unified active blocs for visual highlighting across Parliamentary seats, Results, and Coalition Builder.
     * Merges user-created blocs with active native country blocs (user blocs take precedence on member overlap).
     */
    getDisplayBlocs(cid, partyListOrSet) {
      const c = cid || ES.activeCountryId || 'hungary';
      let keySet = null;
      if (partyListOrSet instanceof Set) {
        keySet = partyListOrSet;
      } else if (Array.isArray(partyListOrSet)) {
        keySet = new Set(partyListOrSet.map((p) => this.resolvePartyId(p, c)).filter(Boolean));
      }

      const userAct = this.getList(c).filter((b) => b.enabled && Array.isArray(b.members) && b.members.length >= 2);
      const claimed = new Set();
      userAct.forEach((b) => b.members.forEach((m) => claimed.add(m)));

      const combined = userAct.map((b, idx) => ({
        ...b,
        color: b.color || BLOC_COLORS[idx % BLOC_COLORS.length],
        mode: b.mode || 'full',
        nativeMath: false,
      }));

      (nativeStore[c] || []).forEach((nb, nIdx) => {
        if (!nb.enabled) return;
        const freeMembers = nb.members.filter((m) => !claimed.has(m));
        if (freeMembers.length >= 2) {
          combined.push({
            ...nb,
            members: freeMembers,
            color: nb.color || BLOC_COLORS[(combined.length + nIdx) % BLOC_COLORS.length],
            mode: nb.mode || 'full',
            nativeMath: true,
          });
        }
      });

      return combined
        .map((b) => {
          const present = keySet ? b.members.filter((m) => keySet.has(m)) : b.members.slice();
          return { ...b, present };
        })
        .filter((b) => (keySet ? b.present.length >= 2 : b.members.length >= 2));
    },

    blocForParty(pid, cid) {
      const resolved = this.resolvePartyId(pid, cid);
      if (!resolved) return null;
      const list = this.getList(cid);
      return list.find((b) => b.enabled && b.members.length >= 2 && b.members.includes(resolved)) || null;
    },

    getDisplayBlocForParty(partyOrId, cid) {
      const resolved = this.resolvePartyId(partyOrId, cid);
      if (!resolved) return null;
      const all = this.getDisplayBlocs(cid);
      return all.find((b) => b.members.includes(resolved)) || null;
    },

    /**
     * Order an array of party objects so members of any active display bloc sit contiguously
     * while preserving each party's own color/logo/seats and overall left-to-right ideological order.
     */
    orderPartiesByBloc(parties, cid) {
      if (!Array.isArray(parties) || parties.length <= 2) return (parties || []).slice();
      const c = cid || ES.activeCountryId || 'hungary';
      const dispBlocs = this.getDisplayBlocs(c, parties);
      if (!dispBlocs.length) return parties.slice();

      const pToBloc = new Map();
      dispBlocs.forEach((b) => {
        b.present.forEach((pid) => pToBloc.set(pid, b));
      });

      // Group contiguous units: each bloc becomes one unit positioned at the seat-weighted average index of its members
      const blocBuckets = new Map();
      parties.forEach((p, idx) => {
        const pid = this.resolvePartyId(p, c);
        const b = pid ? pToBloc.get(pid) : null;
        if (b) {
          if (!blocBuckets.has(b.id)) {
            blocBuckets.set(b.id, { bloc: b, items: [], weightSum: 0, weightedIdx: 0, firstIdx: idx });
          }
          const bucket = blocBuckets.get(b.id);
          const w = Math.max(1, +p.seats || 1);
          bucket.items.push(p);
          bucket.weightSum += w;
          bucket.weightedIdx += idx * w;
        }
      });

      const units = [];
      const emittedBlocs = new Set();
      parties.forEach((p, idx) => {
        const pid = this.resolvePartyId(p, c);
        const b = pid ? pToBloc.get(pid) : null;
        if (!b) {
          units.push({ pos: idx, items: [p] });
        } else if (!emittedBlocs.has(b.id)) {
          emittedBlocs.add(b.id);
          const bucket = blocBuckets.get(b.id);
          const avgPos = bucket.weightSum > 0 ? bucket.weightedIdx / bucket.weightSum : bucket.firstIdx;
          units.push({ pos: avgPos, items: bucket.items });
        }
      });

      units.sort((a, b) => a.pos - b.pos);
      const ordered = [];
      units.forEach((u) => ordered.push(...u.items));
      return ordered;
    },

    addBloc(cid, name, members, discipline = 0.95, opts = {}) {
      const c = cid || ES.activeCountryId || 'hungary';
      const list = this.getList(c);
      const cleanMembers = Array.from(new Set(members)).filter(Boolean);
      if (cleanMembers.length < 2) return null;
      // Remove selected parties from any existing user bloc so a party is only in one bloc at a time
      for (let i = list.length - 1; i >= 0; i--) {
        list[i].members = list[i].members.filter((m) => !cleanMembers.includes(m));
        if (list[i].members.length < 2) list.splice(i, 1);
      }
      const ctx = blocCtx[c];
      const pMap = {};
      if (ctx && ctx.parties) ctx.parties.forEach((p) => (pMap[p.id] = p));
      const autoName =
        (name && name.trim()) ||
        cleanMembers.map((id) => (pMap[id] ? pMap[id].short || pMap[id].name.split(' ')[0] : id)).join(' + ') + ' Bloc';
      const chosenColor = pickNextBlocColor(list, opts.color);
      const entry = {
        id: 'bloc_' + Date.now() + '_' + Math.floor(Math.random() * 9999),
        name: autoName,
        members: cleanMembers,
        discipline: Math.max(0.7, Math.min(1, +discipline || 0.95)),
        color: chosenColor,
        mode: opts.mode || 'full',
        enabled: true,
      };
      list.push(entry);
      if (!opts.silent) this.notify(c);
      return entry;
    },

    applySystemPreset(cid, blocDefs) {
      const c = cid || ES.activeCountryId || 'hungary';
      const ctx = blocCtx[c];
      const pIds = ctx && ctx.parties ? new Set(ctx.parties.map((p) => p.id)) : null;
      const list = this.getList(c);
      list.length = 0;
      (blocDefs || []).forEach((def) => {
        const valid = pIds ? def.members.filter((m) => pIds.has(m)) : def.members.slice();
        if (valid.length >= 2) {
          this.addBloc(c, def.name, valid, def.discipline, {
            color: def.color,
            mode: def.mode || 'full',
            silent: true,
          });
        }
      });
      this.notify(c);
    },

    removeBloc(cid, blocId) {
      const c = cid || ES.activeCountryId || 'hungary';
      const list = this.getList(c);
      const idx = list.findIndex((b) => b.id === blocId);
      if (idx >= 0) {
        list.splice(idx, 1);
        this.notify(c);
      }
    },

    clearAll(cid) {
      const c = cid || ES.activeCountryId || 'hungary';
      const list = this.getList(c);
      list.length = 0;
      this.notify(c);
    },

    notify(cid) {
      const c = cid || ES.activeCountryId || 'hungary';
      const ctx = blocCtx[c];
      if (ctx) {
        if (typeof ctx.onChange === 'function') ctx.onChange();
        this.renderCard(c);
      }
    },

    /**
     * Pool member votes into each active bloc's lead party.
     * `stage`: 'list' (default) or 'smc' (single-member constituency).
     * Returns { votes, activeBlocs, leadMap } without mutating voteObj.
     */
    poolVotes(voteObj, cid, stage = 'list') {
      const out = { ...voteObj };
      if (!voteObj || typeof voteObj !== 'object') return { votes: out, activeBlocs: [], leadMap: {} };
      const keys = new Set(Object.keys(voteObj));
      const activeBlocs = this.getActive(cid, keys, stage);
      if (!activeBlocs.length) return { votes: out, activeBlocs: [], leadMap: {} };

      const leadMap = {};
      activeBlocs.forEach((b) => {
        let lead = b.present[0];
        let bestV = +voteObj[lead] || 0;
        b.present.forEach((m) => {
          const v = +voteObj[m] || 0;
          if (v > bestV) {
            bestV = v;
            lead = m;
          }
        });
        let combined = +voteObj[lead] || 0;
        const weights = { [lead]: Math.max(0.001, +voteObj[lead] || 0) };
        b.present.forEach((m) => {
          if (m === lead) return;
          const contrib = (+voteObj[m] || 0) * b.discipline;
          combined += contrib;
          weights[m] = Math.max(0.001, contrib);
          out[m] = 0;
        });
        out[lead] = combined;
        leadMap[lead] = { bloc: b, lead, members: b.present, weights, combined };
      });
      return { votes: out, activeBlocs, leadMap };
    },

    /**
     * Check whether party `pid` clears a proportional list threshold when active blocs are accounted for.
     */
    qualifies(pid, rawVotePctObj, baseThreshold, tiers, cid) {
      const keys = new Set(Object.keys(rawVotePctObj || {}));
      const activeBlocs = this.getActive(cid, keys, 'list');
      for (const b of activeBlocs) {
        if (b.present.includes(pid)) {
          let combined = 0;
          b.present.forEach((m, idx) => {
            combined += (+rawVotePctObj[m] || 0) * (idx === 0 ? 1 : b.discipline);
          });
          let req = baseThreshold;
          if (Array.isArray(tiers) && tiers.length) {
            const k = Math.min(b.present.length, tiers.length) - 1;
            req = tiers[Math.max(0, k)];
          }
          return combined >= req && combined > 0;
        }
      }
      const v = +rawVotePctObj[pid] || 0;
      return v >= baseThreshold && v > 0;
    },

    /**
     * Split pooled list seats won by bloc lead parties back across bloc members proportionally.
     */
    splitSeats(allocObj, rawWeightObj, cid) {
      const out = { ...allocObj };
      if (!allocObj || !rawWeightObj) return out;
      const keys = new Set([...Object.keys(allocObj), ...Object.keys(rawWeightObj)]);
      const activeBlocs = this.getActive(cid, keys, 'list');
      if (!activeBlocs.length) return out;

      activeBlocs.forEach((b) => {
        let blocSeats = 0;
        const weights = {};
        let wSum = 0;
        b.present.forEach((m) => {
          blocSeats += +allocObj[m] || 0;
          const w = Math.max(0, +rawWeightObj[m] || 0);
          weights[m] = w;
          wSum += w;
        });
        if (blocSeats <= 0) {
          b.present.forEach((m) => (out[m] = 0));
          return;
        }
        if (wSum <= 0) {
          b.present.forEach((m, i) => (out[m] = i === 0 ? blocSeats : 0));
          return;
        }
        const sub = ES.methods.rawLargestRemainder(weights, blocSeats, 'hare');
        b.present.forEach((m) => (out[m] = sub[m] || 0));
      });
      return out;
    },

    /**
     * Single-member constituency / district winner with pre-election joint candidates.
     */
    argmax(localObj, seedIdx = 0, cid) {
      if (!localObj) return null;
      const { votes: pooled, leadMap } = this.poolVotes(localObj, cid, 'smc');
      const winKey = ES.util.argmax(pooled);
      if (!winKey || !leadMap[winKey]) return winKey;
      const info = leadMap[winKey];
      const members = info.members;
      let tot = 0;
      members.forEach((m) => (tot += Math.max(0, +localObj[m] || 0)));
      if (tot <= 0) return info.lead;
      const roll = ((Math.abs(+seedIdx || 0) + 1) * 0.618033988749895) % 1;
      let acc = 0;
      for (const m of members) {
        acc += Math.max(0, +localObj[m] || 0) / tot;
        if (roll <= acc) return m;
      }
      return info.lead;
    },

    bindContext({ countryId, parties, values, onChange, sliderCard }) {
      const c = countryId || ES.activeCountryId || 'hungary';
      if (!parties || parties.length < 2) return;
      const scopeKey = getScopeKey(c, parties);
      let hostEl = blocCtx[c] && blocCtx[c].hostEl;
      if (!hostEl || !hostEl.isConnected) {
        hostEl = el('section', { class: 'card bloc-builder-card', 'data-es-role': 'sim-left' });
      }
      blocCtx[c] = { scopeKey, parties, values, onChange, hostEl, sliderCard };
      if (sliderCard && sliderCard.parentNode && hostEl.parentNode !== sliderCard.parentNode) {
        sliderCard.parentNode.insertBefore(hostEl, sliderCard);
      }
      this.renderCard(c);
    },

    renderCard(cid) {
      const c = cid || ES.activeCountryId || 'hungary';
      const ctx = blocCtx[c];
      if (!ctx || !ctx.hostEl) return;
      const { parties, values, hostEl } = ctx;
      const list = this.getList(c, parties);
      const pIds = new Set(parties.map((p) => p.id));
      const pMap = {};
      parties.forEach((p) => (pMap[p.id] = p));

      // Live seat map from most recent hemicycle projection (if available)
      const seatMap = {};
      let chamberTotal = 0;
      let chamberMaj = 0;
      if (wsState && wsState.lastHemicycleData && wsState.countryId === c) {
        chamberTotal = wsState.lastHemicycleData.total || 0;
        chamberMaj = wsState.lastHemicycleData.majority || 0;
        (wsState.lastHemicycleData.parties || []).forEach((hp) => {
          if (hp && hp.id) seatMap[hp.id] = +hp.seats || 0;
        });
      }

      hostEl.innerHTML = '';
      const dispBlocs = this.getDisplayBlocs(c, pIds);
      const userActiveCount = list.filter((b) => b.enabled && b.members.filter((m) => pIds.has(m)).length >= 2).length;

      const headRight =
        dispBlocs.length > 0
          ? el('div', { class: 'row', style: { gap: '6px' } }, [
              el('span', {
                class: 'badge',
                text: `${dispBlocs.length} active bloc${dispBlocs.length > 1 ? 's' : ''}`,
              }),
              userActiveCount > 0
                ? el('button', {
                    class: 'btn btn-xs',
                    type: 'button',
                    text: 'Clear Custom',
                    onclick: () => {
                      ES.sfx.click(480);
                      this.clearAll(c);
                    },
                  })
                : null,
            ])
          : el('span', { class: 'badge out', text: 'Parties running separately' });

      hostEl.appendChild(
        el('header', { class: 'card-head' }, [
          el('h3', { text: '🔗 Electoral Blocs & Pre-Election Alliances' }),
          headRight,
        ])
      );

      const body = el('div', { class: 'card-body bloc-card-body' });
      body.appendChild(
        el('p', {
          class: 'muted small',
          style: { margin: '0 0 10px' },
          text: 'Group 2 or more parties into an electoral bloc (joint list, constituency pact, or full alliance). Blocs are highlighted across Parliament, Results, and Coalition building while keeping member parties distinct.',
        })
      );

      // Show native country alliances if active (e.g. France NFP/Ensemble/RN-UDR or Italy Rosatellum)
      const nativeActive = dispBlocs.filter((b) => b.nativeMath);
      if (nativeActive.length > 0) {
        const natStrip = el('div', { class: 'bloc-native-strip' }, [
          el('div', { class: 'bloc-native-head' }, [
            el('span', { class: 'bloc-native-kicker', text: '🏛️ Official System Alliances Active' }),
            el('span', { class: 'muted small', text: 'Highlighted in Parliament, Results & Coalition tabs' }),
          ]),
          el(
            'div',
            { class: 'bloc-native-pills' },
            nativeActive.map((nb) => {
              const bSeats = nb.present.reduce((a, m) => a + (seatMap[m] || 0), 0);
              return el('span', { class: 'bloc-native-pill', style: { '--bloc-c': nb.color } }, [
                el('span', { class: 'bloc-color-dot', style: { background: nb.color } }),
                el('strong', { text: nb.name }),
                el('span', {
                  class: 'muted small',
                  text:
                    nb.present.map((m) => (pMap[m] ? pMap[m].short || pMap[m].name : m)).join(' + ') +
                    (chamberTotal > 0 ? ` · ${bSeats} seats` : ''),
                }),
              ]);
            })
          ),
        ]);
        body.appendChild(natStrip);
      }

      // 1a. Multi-Bloc System Scenarios (1-click polarized setups)
      const sysPresets = (COUNTRY_MULTIBLOC_SYSTEMS[c] || []).filter((sp) =>
        sp.blocs.filter((bd) => bd.members.filter((m) => pIds.has(m)).length >= 2).length >= 2
      );
      if (sysPresets.length) {
        const sysRow = el('div', { class: 'bloc-system-presets' });
        sysPresets.forEach((sp) => {
          sysRow.appendChild(
            el('button', {
              class: 'btn btn-xs bloc-sys-btn',
              type: 'button',
              text: sp.label,
              title: 'Configure all competing electoral blocs in one click',
              onclick: () => {
                ES.sfx.fanfare();
                this.applySystemPreset(c, sp.blocs);
              },
            })
          );
        });
        body.appendChild(sysRow);
      }

      // 1b. Single-Bloc 1-Click Presets
      const presets = (COUNTRY_BLOC_PRESETS[c] || [])
        .map((pr) => ({ ...pr, validMembers: pr.members.filter((m) => pIds.has(m)) }))
        .filter((pr) => pr.validMembers.length >= 2);

      if (presets.length) {
        const prRow = el('div', { class: 'bloc-presets' });
        presets.forEach((pr) => {
          const isOn = list.some(
            (b) =>
              b.enabled &&
              b.members.length === pr.validMembers.length &&
              pr.validMembers.every((m) => b.members.includes(m))
          );
          prRow.appendChild(
            el('button', {
              class: 'btn btn-xs' + (isOn ? ' active' : ''),
              type: 'button',
              text: (isOn ? '✓ ' : '+ ') + pr.name,
              onclick: () => {
                ES.sfx.click(580);
                if (isOn) {
                  const found = list.find(
                    (b) =>
                      b.members.length === pr.validMembers.length &&
                      pr.validMembers.every((m) => b.members.includes(m))
                  );
                  if (found) this.removeBloc(c, found.id);
                } else {
                  this.addBloc(c, pr.name, pr.validMembers, pr.discipline, {
                    color: pr.color,
                    mode: pr.mode || 'full',
                  });
                }
              },
            })
          );
        });
        body.appendChild(prRow);
      }

      // 2. Active Custom Blocs list with color picker, editable name, strategy mode, add/remove party & live seats
      const claimedUserIds = new Set();
      list.forEach((b) => b.members.forEach((m) => claimedUserIds.add(m)));

      if (list.length > 0) {
        const activeWrap = el('div', { class: 'bloc-active-list' });
        list.forEach((b, bIdx) => {
          if (!b.color) b.color = BLOC_COLORS[bIdx % BLOC_COLORS.length];
          if (!b.mode) b.mode = 'full';

          const valid = b.members.filter((m) => pIds.has(m));
          if (valid.length < 2) return;
          const rawCombined = valid.reduce((acc, m) => acc + (+values[m] || 0), 0);
          const effCombined = valid.reduce((acc, m, idx) => acc + (+values[m] || 0) * (idx === 0 ? 1 : b.discipline), 0);
          const blocSeats = valid.reduce((acc, m) => acc + (seatMap[m] || 0), 0);
          const discLabel = el('span', { class: 'bloc-disc-val', text: `${Math.round(b.discipline * 100)}%` });

          const discSlider = el('input', {
            type: 'range',
            min: 70,
            max: 100,
            step: 1,
            value: Math.round(b.discipline * 100),
            style: { '--c': b.color },
            oninput: (e) => {
              b.discipline = (+e.target.value || 95) / 100;
              discLabel.textContent = `${Math.round(b.discipline * 100)}%`;
              if (typeof ctx.onChange === 'function') ctx.onChange();
            },
            onchange: () => this.renderCard(c),
          });

          // Editable bloc title
          const titleInput = el('input', {
            type: 'text',
            class: 'bloc-title-input',
            value: b.name,
            'aria-label': 'Bloc name',
            title: 'Click to rename electoral bloc',
            onchange: (e) => {
              const v = e.target.value.trim();
              if (v) {
                b.name = v;
                this.notify(c);
              } else {
                e.target.value = b.name;
              }
            },
          });

          // Compact color swatches popover/strip
          const swatchStrip = el(
            'div',
            { class: 'bloc-swatches', title: 'Bloc highlight color' },
            BLOC_COLORS.map((col) =>
              el('button', {
                type: 'button',
                class: 'bloc-swatch-btn' + (b.color.toLowerCase() === col.toLowerCase() ? ' active' : ''),
                style: { background: col },
                'aria-label': `Set bloc color ${col}`,
                onclick: () => {
                  ES.sfx.click(560);
                  b.color = col;
                  this.notify(c);
                },
              })
            )
          );

          // Pact strategy mode select
          const modeSelect = el(
            'select',
            {
              class: 'bloc-mode-select',
              'aria-label': 'Electoral pact strategy',
              onchange: (e) => {
                ES.sfx.click(520);
                b.mode = e.target.value;
                this.notify(c);
              },
            },
            BLOC_MODES.map((mo) => {
              const opt = el('option', { value: mo.value, text: mo.label });
              if (mo.value === b.mode) opt.selected = true;
              return opt;
            })
          );

          // Member pills with inline remove button (when >= 3 members) + "+ Add party" dropdown
          const memberNodes = valid.map((m) => {
            const mp = pMap[m];
            const mSeats = chamberTotal > 0 ? ` · ${seatMap[m] || 0}s` : '';
            return el('span', { class: 'bloc-member-pill', style: { '--p-c': mp.color } }, [
              ES.partyLogo(mp, { size: 'sm', countryId: c }),
              el('span', { text: `${mp.short || mp.name} (${fmt(values[m] || 0, 1)}%${mSeats})` }),
              valid.length > 2
                ? el('button', {
                    type: 'button',
                    class: 'bloc-member-rm',
                    text: '×',
                    title: `Remove ${mp.short || mp.name} from bloc`,
                    onclick: () => {
                      ES.sfx.click(460);
                      b.members = b.members.filter((id) => id !== m);
                      this.notify(c);
                    },
                  })
                : null,
            ]);
          });

          const unalignedForAdd = parties.filter(
            (p) =>
              p.id &&
              p.id !== 'IND' &&
              p.id !== 'other' &&
              p.id !== 'NI' &&
              p.id !== 'speaker' &&
              !valid.includes(p.id)
          );
          if (unalignedForAdd.length > 0) {
            const addSel = el(
              'select',
              {
                class: 'bloc-add-member-select',
                'aria-label': 'Add party to bloc',
                onchange: (e) => {
                  const newId = e.target.value;
                  if (!newId) return;
                  ES.sfx.click(600);
                  // Remove from any other bloc first
                  list.forEach((ob) => {
                    if (ob.id !== b.id) ob.members = ob.members.filter((id) => id !== newId);
                  });
                  for (let i = list.length - 1; i >= 0; i--) {
                    if (list[i].id !== b.id && list[i].members.length < 2) list.splice(i, 1);
                  }
                  if (!b.members.includes(newId)) b.members.push(newId);
                  this.notify(c);
                },
              },
              [
                el('option', { value: '', text: '+ Add party…' }),
                ...unalignedForAdd.map((up) =>
                  el('option', {
                    value: up.id,
                    text: `${up.short || up.name} (${fmt(values[up.id] || 0, 1)}%)`,
                  })
                ),
              ]
            );
            memberNodes.push(addSel);
          }

          const hasMaj = chamberMaj > 0 && blocSeats >= chamberMaj;

          activeWrap.appendChild(
            el(
              'div',
              {
                class: 'bloc-item' + (b.enabled ? '' : ' off'),
                style: { '--bloc-c': b.color },
              },
              [
                el('div', { class: 'bloc-item-top' }, [
                  el('div', { class: 'bloc-item-title-wrap' }, [
                    el('input', {
                      type: 'checkbox',
                      checked: b.enabled,
                      title: 'Enable or pause electoral bloc',
                      onchange: (e) => {
                        b.enabled = e.target.checked;
                        this.notify(c);
                      },
                    }),
                    el('span', { class: 'bloc-color-dot', style: { background: b.color } }),
                    titleInput,
                  ]),
                  el('div', { class: 'row', style: { gap: '6px' } }, [
                    el('span', {
                      class: 'bloc-pct-pill',
                      style: { '--bloc-c': b.color },
                      title: `Raw sum: ${fmt(rawCombined, 1)}% · Effective disciplined vote: ${fmt(effCombined, 1)}%`,
                      text: `${fmt(effCombined, 1)}% vote`,
                    }),
                    chamberTotal > 0
                      ? el('span', {
                          class: 'bloc-seat-pill' + (hasMaj ? ' is-maj' : ''),
                          style: { background: b.color, color: textOn(b.color) },
                          text: `${blocSeats} seats${hasMaj ? ' ★' : ''}`,
                          title: hasMaj
                            ? `Bloc holds a parliamentary majority (${blocSeats} / ${chamberTotal})`
                            : `${blocSeats} of ${chamberTotal} projected seats`,
                        })
                      : null,
                    el('button', {
                      class: 'btn btn-xs btn-icon',
                      type: 'button',
                      text: '✕',
                      title: 'Dissolve electoral bloc',
                      onclick: () => {
                        ES.sfx.click(480);
                        this.removeBloc(c, b.id);
                      },
                    }),
                  ]),
                ]),
                el('div', { class: 'bloc-meta-bar' }, [modeSelect, swatchStrip]),
                el('div', { class: 'bloc-members-row' }, memberNodes),
                el('div', { class: 'bloc-disc-row' }, [
                  el('span', { class: 'muted small', text: 'Voter transfer discipline:' }),
                  discSlider,
                  discLabel,
                ]),
              ]
            )
          );
        });
        body.appendChild(activeWrap);
      }

      // 3. Interactive Custom Bloc Builder (pick 2+ parties -> Form Electoral Bloc)
      const selected = new Set();
      let chosenCustomColor = pickNextBlocColor(list);
      let chosenCustomMode = 'full';

      const customBox = el('details', { class: 'bloc-custom-details', open: list.length === 0 && nativeActive.length === 0 });
      customBox.appendChild(
        el('summary', { class: 'bloc-custom-summary', text: '➕ Create a Custom Multi-Party Electoral Bloc' })
      );
      const customInner = el('div', { class: 'bloc-custom-inner' });
      const chipsWrap = el('div', { class: 'bloc-party-picker' });
      const nameInput = el('input', {
        type: 'text',
        class: 'codex-input',
        placeholder: 'Bloc name (optional, e.g. United Reform Bloc)',
        style: { flex: '1', minWidth: '180px' },
      });
      const customModeSel = el(
        'select',
        {
          class: 'bloc-mode-select',
          'aria-label': 'New bloc strategy',
          onchange: (e) => {
            chosenCustomMode = e.target.value;
          },
        },
        BLOC_MODES.map((mo) => el('option', { value: mo.value, text: mo.short + ' — ' + mo.label.split(' (')[0] }))
      );

      const customSwatches = el(
        'div',
        { class: 'bloc-swatches' },
        BLOC_COLORS.map((col) => {
          const sb = el('button', {
            type: 'button',
            class: 'bloc-swatch-btn' + (col.toLowerCase() === chosenCustomColor.toLowerCase() ? ' active' : ''),
            style: { background: col },
            'aria-label': `Pick color ${col}`,
            onclick: () => {
              chosenCustomColor = col;
              customSwatches.querySelectorAll('.bloc-swatch-btn').forEach((x) => x.classList.remove('active'));
              sb.classList.add('active');
            },
          });
          return sb;
        })
      );

      const createBtn = el('button', {
        class: 'btn btn-primary btn-xs',
        type: 'button',
        text: 'Select at least 2 parties (0/2)',
        disabled: true,
      });

      function syncBtn() {
        if (selected.size >= 2) {
          const sumPct = Array.from(selected).reduce((a, id) => a + (+values[id] || 0), 0);
          createBtn.textContent = `Form Electoral Bloc (${selected.size} parties · ${fmt(sumPct, 1)}%)`;
          createBtn.disabled = false;
        } else {
          createBtn.textContent = `Select at least 2 parties (${selected.size}/2)`;
          createBtn.disabled = true;
        }
      }

      parties.forEach((p) => {
        if (!p.id || p.id === 'IND' || p.id === 'other' || p.id === 'NI' || p.id === 'speaker') return;
        const inExisting = this.getDisplayBlocForParty(p.id, c);
        const chip = el(
          'button',
          {
            type: 'button',
            class: 'bloc-pick-chip' + (inExisting ? ' has-bloc' : ''),
            style: { '--c': p.color, '--bloc-c': inExisting ? inExisting.color : p.color },
            title: inExisting ? `Currently in ${inExisting.name}` : `Add ${p.name}`,
            onclick: () => {
              ES.sfx.click(540);
              if (selected.has(p.id)) selected.delete(p.id);
              else selected.add(p.id);
              chip.classList.toggle('on', selected.has(p.id));
              syncBtn();
            },
          },
          [
            ES.partyLogo(p, { size: 'sm', countryId: c }),
            el('span', { text: p.short || p.name }),
            el('span', { class: 'muted small', text: `${fmt(values[p.id] || 0, 1)}%` }),
          ]
        );
        chipsWrap.appendChild(chip);
      });

      createBtn.addEventListener('click', () => {
        if (selected.size < 2) return;
        ES.sfx.fanfare();
        this.addBloc(c, nameInput.value, Array.from(selected), 0.95, {
          color: chosenCustomColor,
          mode: chosenCustomMode,
        });
      });

      customInner.appendChild(chipsWrap);
      customInner.appendChild(
        el('div', { class: 'row', style: { gap: '8px', marginTop: '10px', justifyContent: 'space-between' } }, [
          customModeSel,
          customSwatches,
        ])
      );
      customInner.appendChild(
        el('div', { class: 'row', style: { gap: '8px', marginTop: '8px' } }, [nameInput, createBtn])
      );
      customBox.appendChild(customInner);
      body.appendChild(customBox);

      hostEl.appendChild(body);
    },
  });

  /* --------------------------------------------------------------------- */
  /* 2. Cabinet Building Engine & UI (ES.cabinet)                          */
  /*    Strictly assigns ministries ONLY among governing coalition parties */
  /* --------------------------------------------------------------------- */
  const DEFAULT_CABINETS = {
    hungary: [
      ['Prime Minister (Miniszterelnök)', 'head'],
      ['Deputy Prime Minister', 'senior'],
      ['Minister of the Prime Minister’s Office', 'senior'],
      ['Minister of Finance & National Economy', 'senior'],
      ['Minister of Foreign Affairs & Trade', 'senior'],
      ['Minister of the Interior', 'senior'],
      ['Minister of Defence', 'ministry'],
      ['Minister of Justice', 'ministry'],
      ['Minister of Construction & Transport', 'ministry'],
      ['Minister of Health', 'ministry'],
      ['Minister of Culture, Education & Innovation', 'ministry'],
      ['Minister of Energy & Environment', 'ministry'],
      ['Minister of Agriculture', 'ministry'],
      ['Minister of European Union Affairs', 'ministry'],
    ],
    budapest: [
      ['Lord Mayor of Budapest (Főpolgármester)', 'head'],
      ['General Deputy Mayor', 'senior'],
      ['Deputy Mayor for Finance & Budget', 'senior'],
      ['Deputy Mayor for Transport & Urban Mobility (BKK)', 'senior'],
      ['Deputy Mayor for Climate, Green Areas & Environment', 'ministry'],
      ['Deputy Mayor for Housing & Social Policy', 'ministry'],
      ['Deputy Mayor for Culture, Tourism & Heritage', 'ministry'],
      ['Deputy Mayor for Smart City & Transparency', 'ministry'],
    ],
    eu: [
      ['President of the European Commission', 'head'],
      ['High Representative for Foreign Affairs & Security', 'senior'],
      ['Exec. Vice-President for Clean, Just & Competitive Transition', 'senior'],
      ['Exec. Vice-President for Tech Sovereignty, Security & Democracy', 'senior'],
      ['Exec. Vice-President for Prosperity & Industrial Strategy', 'senior'],
      ['Commissioner for Economy, Trade & Productivity', 'ministry'],
      ['Commissioner for Budget, Anti-Fraud & Public Administration', 'ministry'],
      ['Commissioner for Defence & Space', 'ministry'],
      ['Commissioner for Justice, Rule of Law & Democracy', 'ministry'],
      ['Commissioner for Internal Affairs & Migration', 'ministry'],
      ['Commissioner for Climate, Net Zero & Clean Growth', 'ministry'],
      ['Commissioner for Agriculture & Food', 'ministry'],
      ['Commissioner for Enlargement', 'ministry'],
    ],
    germany: [
      ['Federal Chancellor (Bundeskanzler)', 'head'],
      ['Vice-Chancellor', 'senior'],
      ['Federal Minister of Finance', 'senior'],
      ['Federal Minister for Foreign Affairs', 'senior'],
      ['Federal Minister of the Interior', 'senior'],
      ['Federal Minister of Defence', 'senior'],
      ['Federal Minister for Economic Affairs & Climate Action', 'senior'],
      ['Federal Minister of Justice', 'ministry'],
      ['Federal Minister of Labour & Social Affairs', 'ministry'],
      ['Federal Minister of Health', 'ministry'],
      ['Federal Minister for Digital & Transport', 'ministry'],
      ['Federal Minister of Education & Research', 'ministry'],
      ['Federal Minister of Food & Agriculture', 'ministry'],
      ['Federal Minister for Family Affairs & Youth', 'ministry'],
    ],
    france: [
      ['Prime Minister (Premier ministre)', 'head'],
      ['Minister of the Economy, Finance & Industry', 'senior'],
      ['Minister of the Interior', 'senior'],
      ['Minister for Europe & Foreign Affairs', 'senior'],
      ['Minister of the Armed Forces', 'senior'],
      ['Keeper of the Seals, Minister of Justice', 'senior'],
      ['Minister of National Education & Higher Education', 'ministry'],
      ['Minister of Ecological Transition & Energy', 'ministry'],
      ['Minister of Labour, Health & Solidarities', 'ministry'],
      ['Minister of Culture', 'ministry'],
      ['Minister of Agriculture & Food Sovereignty', 'ministry'],
      ['Minister of Transport & Housing', 'ministry'],
    ],
    uk: [
      ['Prime Minister & First Lord of the Treasury', 'head'],
      ['Deputy Prime Minister', 'senior'],
      ['Chancellor of the Exchequer', 'senior'],
      ['Foreign Secretary', 'senior'],
      ['Home Secretary', 'senior'],
      ['Secretary of State for Defence', 'senior'],
      ['Lord Chancellor & Secretary of State for Justice', 'ministry'],
      ['Secretary of State for Health & Social Care', 'ministry'],
      ['Secretary of State for Education', 'ministry'],
      ['Secretary of State for Energy Security & Net Zero', 'ministry'],
      ['Secretary of State for Business & Trade', 'ministry'],
      ['Secretary of State for Transport', 'ministry'],
      ['Secretary of State for Work & Pensions', 'ministry'],
      ['Secretary of State for Environment, Food & Rural Affairs', 'ministry'],
    ],
    usa: [
      ['President / Head of Administration', 'head'],
      ['Vice President', 'senior'],
      ['Secretary of State', 'senior'],
      ['Secretary of the Treasury', 'senior'],
      ['Secretary of Defense', 'senior'],
      ['Attorney General (Department of Justice)', 'senior'],
      ['Secretary of Homeland Security', 'ministry'],
      ['Secretary of Health & Human Services', 'ministry'],
      ['Secretary of Commerce', 'ministry'],
      ['Secretary of Labor', 'ministry'],
      ['Secretary of the Interior', 'ministry'],
      ['Secretary of Energy', 'ministry'],
      ['Secretary of Transportation', 'ministry'],
      ['Secretary of Education', 'ministry'],
    ],
    default: [
      ['Prime Minister', 'head'],
      ['Deputy Prime Minister', 'senior'],
      ['Minister of Finance', 'senior'],
      ['Minister of Foreign Affairs', 'senior'],
      ['Minister of the Interior', 'senior'],
      ['Minister of Defence', 'senior'],
      ['Minister of Justice', 'ministry'],
      ['Minister of Economy, Trade & Industry', 'ministry'],
      ['Minister of Health', 'ministry'],
      ['Minister of Education & Science', 'ministry'],
      ['Minister of Environment, Climate & Energy', 'ministry'],
      ['Minister of Transport & Infrastructure', 'ministry'],
      ['Minister of Agriculture', 'ministry'],
      ['Minister of Labour & Social Welfare', 'ministry'],
    ],
  };

  function loadCabinetStorage() {
    try {
      const raw = localStorage.getItem('es_cabinets_v1');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {};
  }
  const cabinetStore = loadCabinetStorage();
  function saveCabinetStorage() {
    try {
      localStorage.setItem('es_cabinets_v1', JSON.stringify(cabinetStore));
    } catch (e) {}
  }

  function defaultMinistriesFor(cid) {
    const tpl = DEFAULT_CABINETS[cid] || DEFAULT_CABINETS.default;
    return tpl.map(([title, tier], i) => ({
      id: 'm_' + i + '_' + Math.random().toString(36).slice(2, 6),
      title,
      tier,
      partyId: null,
      minister: '',
    }));
  }

  // Active coalition state pushed by ui.coalition (or single-winner fallback)
  let activeCoalitionCtx = null;

  const cabinet = (ES.cabinet = {
    getState(cid) {
      const c = cid || ES.activeCountryId || 'hungary';
      if (!cabinetStore[c] || !Array.isArray(cabinetStore[c].ministries) || !cabinetStore[c].ministries.length) {
        cabinetStore[c] = { ministries: defaultMinistriesFor(c), initializedFor: null };
      }
      return cabinetStore[c];
    },

    autoAllocate(cid, coalParties) {
      const st = this.getState(cid);
      const list = st.ministries;
      if (!coalParties || !coalParties.length || !list.length) return;
      const sorted = coalParties.slice().sort((a, b) => (b.seats || 1) - (a.seats || 1));

      // Use D'Hondt to compute exact target ministry counts per coalition party
      const weights = {};
      sorted.forEach((p) => (weights[p.id] = Math.max(1, p.seats || 1)));
      const quotas = ES.methods.rawDhondt(weights, list.length);

      // Assign sequentially by highest current quotient so top ministries alternate fairly
      const counts = {};
      sorted.forEach((p) => (counts[p.id] = 0));
      list.forEach((m, idx) => {
        if (idx === 0) {
          // Head of Government goes to the leading coalition party
          m.partyId = sorted[0].id;
          counts[sorted[0].id]++;
          if (!m.minister && sorted[0].leader && sorted[0].leader !== 'Various') {
            m.minister = sorted[0].leader.split('/')[0].trim();
          }
          return;
        }
        let pick = sorted[0].id;
        let bestQ = -1;
        sorted.forEach((p) => {
          if (counts[p.id] >= (quotas[p.id] || 0) && sorted.some((q) => counts[q.id] < (quotas[q.id] || 0))) return;
          const q = weights[p.id] / (counts[p.id] + 1);
          if (q > bestQ) {
            bestQ = q;
            pick = p.id;
          }
        });
        m.partyId = pick;
        counts[pick]++;
      });
      st.initializedFor = sorted.map((p) => p.id).join(',');
      saveCabinetStorage();
    },

    sanitizeForCoalition(cid, coalParties) {
      const st = this.getState(cid);
      const allowed = new Set((coalParties || []).map((p) => p.id));
      let anyValid = false;
      st.ministries.forEach((m) => {
        if (m.partyId && !allowed.has(m.partyId)) {
          m.partyId = null;
        }
        if (m.partyId && allowed.has(m.partyId)) anyValid = true;
      });
      // If none assigned yet and coalition has >=1 party, auto-allocate proportionally as a helpful starting point
      if (!anyValid && coalParties && coalParties.length > 0) {
        this.autoAllocate(cid, coalParties);
      } else {
        saveCabinetStorage();
      }
    },

    render(host) {
      if (!host) return;
      host.innerHTML = '';
      const cid = ES.activeCountryId || 'hungary';
      const ctx = activeCoalitionCtx && activeCoalitionCtx.countryId === cid ? activeCoalitionCtx : null;
      const coalParties = ctx ? ctx.coalitionParties : [];
      const totalChamber = ctx ? ctx.total : 0;
      const majChamber = ctx ? ctx.majority : 0;
      const coalSeats = coalParties.reduce((a, p) => a + (p.seats || 0), 0);

      this.sanitizeForCoalition(cid, coalParties);
      const st = this.getState(cid);
      const ministries = st.ministries;

      // 1. Top Card: Coalition Status & Cabinet Portfolio Balance
      const summaryCard = ES.ui.card(
        '💼 Cabinet Building & Ministry Allocation',
        'cabinet-summary-card',
        el('div', { class: 'row', style: { gap: '8px' } }, [
          coalParties.length > 0
            ? el('button', {
                class: 'btn btn-xs btn-primary',
                type: 'button',
                text: '⚡ Auto-Allocate Proportionally',
                title: 'Distribute ministries proportionally to each coalition partner’s parliamentary seats (D’Hondt)',
                onclick: () => {
                  ES.sfx.fanfare();
                  this.autoAllocate(cid, coalParties);
                  this.render(host);
                  ES.workspace && ES.workspace.refreshDropdownBadge();
                },
              })
            : null,
          el('button', {
            class: 'btn btn-xs',
            type: 'button',
            text: '↺ Reset Default Ministries',
            onclick: () => {
              ES.sfx.click(500);
              cabinetStore[cid] = { ministries: defaultMinistriesFor(cid), initializedFor: null };
              this.sanitizeForCoalition(cid, coalParties);
              this.render(host);
              ES.workspace && ES.workspace.refreshDropdownBadge();
            },
          }),
        ])
      );

      if (!coalParties.length) {
        summaryCard.body.appendChild(
          el('div', { class: 'cabinet-empty-notice' }, [
            el('div', { style: { fontSize: '26px' }, text: '🤝' }),
            el('div', { style: { flex: '1' } }, [
              el('h4', { style: { margin: '0 0 4px', fontSize: '15px' }, text: 'No Governing Coalition Selected Yet' }),
              el('p', {
                class: 'muted',
                style: { margin: 0 },
                text: 'Only parties inside your governing coalition can receive cabinet ministries. Select one or more governing parties in Coalition building first.',
              }),
            ]),
            el('button', {
              class: 'btn btn-primary',
              type: 'button',
              text: 'Go to Coalition Building →',
              onclick: () => ES.workspace && ES.workspace.setTab('coalition'),
            }),
          ])
        );
        host.appendChild(summaryCard.card);
        return;
      }

      // Portfolio balance tracker across coalition partners
      const assignedByParty = {};
      coalParties.forEach((p) => (assignedByParty[p.id] = 0));
      let totalAssigned = 0;
      ministries.forEach((m) => {
        if (m.partyId && assignedByParty[m.partyId] !== undefined) {
          assignedByParty[m.partyId]++;
          totalAssigned++;
        }
      });

      const isMaj = majChamber > 0 ? coalSeats >= majChamber : true;
      summaryCard.body.appendChild(
        el('div', { class: 'cabinet-status-strip' }, [
          el('div', {}, [
            el('span', { class: isMaj ? 'ok' : 'no', text: isMaj ? '✔ Majority Government' : '⚠ Minority Government' }),
            totalChamber > 0
              ? el('span', {
                  class: 'muted',
                  text: ` · ${coalSeats} / ${totalChamber} seats (${majChamber} for majority) · ${totalAssigned} / ${ministries.length} ministries assigned`,
                })
              : el('span', { class: 'muted', text: ` · ${totalAssigned} / ${ministries.length} ministries assigned` }),
          ]),
          el('button', {
            class: 'btn btn-xs',
            type: 'button',
            text: '✎ Edit Governing Coalition',
            onclick: () => ES.workspace && ES.workspace.setTab('coalition'),
          }),
        ])
      );

      const partnerGrid = el('div', { class: 'cabinet-partner-grid' });
      coalParties.forEach((p) => {
        const mCount = assignedByParty[p.id] || 0;
        const cabPct = ministries.length > 0 ? (mCount / ministries.length) * 100 : 0;
        const seatPct = coalSeats > 0 ? ((p.seats || 0) / coalSeats) * 100 : 100 / coalParties.length;
        const diff = cabPct - seatPct;
        const balText =
          Math.abs(diff) <= 7
            ? 'Balanced share'
            : diff > 7
            ? `+${fmt(diff, 0)}% over seat weight`
            : `${fmt(diff, 0)}% under seat weight`;
        partnerGrid.appendChild(
          el('div', { class: 'cabinet-partner-card', style: { '--c': p.color } }, [
            el('div', { class: 'cabinet-partner-top' }, [
              ES.partyLogo(p, { countryId: cid }),
              el('div', { style: { flex: '1', minWidth: '0' } }, [
                el('div', { class: 'pname', text: p.short || p.name }),
                el('div', { class: 'muted small', text: `${p.seats || 0} seats (${fmt(seatPct, 1)}% of coalition)` }),
              ]),
              el('div', { class: 'cabinet-partner-count', style: { color: p.color }, text: `${mCount}` }),
            ]),
            el('div', { class: 'cabinet-mini-bar' }, [
              el('div', { style: { width: `${Math.min(100, cabPct)}%`, background: p.color } }),
            ]),
            el('div', { class: 'cabinet-partner-foot muted small' }, [
              el('span', { text: `${fmt(cabPct, 0)}% of cabinet (${mCount}/${ministries.length})` }),
              el('span', { text: balText }),
            ]),
          ])
        );
      });
      summaryCard.body.appendChild(partnerGrid);

      // Add New Ministry Bar
      const newTitleIn = el('input', {
        type: 'text',
        class: 'codex-input',
        placeholder: 'New position or ministry name (e.g. Minister of Digital Affairs & AI)…',
        style: { flex: '1', minWidth: '220px', padding: '8px 12px', fontSize: '13px' },
      });
      const newTierSel = ES.ui.select(
        [
          { value: 'ministry', label: 'Ministry' },
          { value: 'senior', label: 'Senior / Key Portfolio' },
          { value: 'head', label: 'Head of Government' },
        ],
        'ministry',
        () => {}
      );
      const newPartySel = ES.ui.select(
        coalParties.map((p) => ({ value: p.id, label: p.short || p.name })),
        coalParties[0].id,
        () => {}
      );
      const addBtn = el('button', {
        class: 'btn btn-primary',
        type: 'button',
        text: '+ Add Cabinet Position',
        onclick: () => {
          const title = newTitleIn.value.trim();
          if (!title) {
            newTitleIn.focus();
            return;
          }
          ES.sfx.click(620);
          ministries.push({
            id: 'm_' + Date.now(),
            title,
            tier: newTierSel.value,
            partyId: newPartySel.value || coalParties[0].id,
            minister: '',
          });
          newTitleIn.value = '';
          saveCabinetStorage();
          this.render(host);
          ES.workspace && ES.workspace.refreshDropdownBadge();
        },
      });
      newTitleIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addBtn.click();
      });

      summaryCard.body.appendChild(
        el('div', { class: 'cabinet-add-bar' }, [
          newTitleIn,
          newTierSel,
          newPartySel,
          addBtn,
        ])
      );

      host.appendChild(summaryCard.card);

      // 2. Ministries Grid (Modify title, assign coalition party, optional minister name, delete)
      const pById = Object.fromEntries(coalParties.map((p) => [p.id, p]));
      const listGrid = el('div', { class: 'cabinet-ministries-grid' });

      ministries.forEach((m, idx) => {
        const assignedP = m.partyId ? pById[m.partyId] : null;
        const accent = assignedP ? assignedP.color : 'var(--line)';
        const tierLabel = m.tier === 'head' ? 'Head of Gov' : m.tier === 'senior' ? 'Key Portfolio' : 'Ministry';

        const titleInput = el('input', {
          type: 'text',
          class: 'cabinet-title-input',
          value: m.title,
          'aria-label': 'Ministry title',
          title: 'Click to rename this cabinet position',
          onchange: () => {
            m.title = titleInput.value.trim() || m.title;
            titleInput.value = m.title;
            saveCabinetStorage();
          },
        });

        const ministerInput = el('input', {
          type: 'text',
          class: 'cabinet-minister-input',
          value: m.minister || '',
          placeholder: 'Optional minister name…',
          onchange: () => {
            m.minister = ministerInput.value.trim();
            saveCabinetStorage();
          },
        });

        // Coalition-only party pills (with official circular logos!)
        const partyPills = el('div', { class: 'cabinet-party-pills' });
        coalParties.forEach((cp) => {
          const isSel = m.partyId === cp.id;
          const btn = el(
            'button',
            {
              type: 'button',
              class: 'cabinet-party-pill' + (isSel ? ' on' : ''),
              style: { '--c': cp.color },
              title: `Assign ${m.title} to ${cp.name}`,
              onclick: () => {
                ES.sfx.click(560);
                m.partyId = isSel ? null : cp.id;
                saveCabinetStorage();
                this.render(host);
              },
            },
            [ES.partyLogo(cp, { size: 'sm', countryId: cid }), el('span', { text: cp.short || cp.name })]
          );
          partyPills.appendChild(btn);
        });

        listGrid.appendChild(
          el('div', { class: 'cabinet-card' + (m.tier === 'head' ? ' is-head' : ''), style: { '--c': accent } }, [
            el('div', { class: 'cabinet-card-top' }, [
              assignedP
                ? ES.partyLogo(assignedP, { countryId: cid })
                : el('span', { class: 'party-logo', style: { background: 'var(--bg2)', color: 'var(--muted)' }, text: '—' }),
              el('div', { class: 'cabinet-card-title-wrap' }, [
                el('div', { class: 'cabinet-tier-row' }, [
                  el('span', { class: 'cabinet-tier-badge tier-' + (m.tier || 'ministry'), text: tierLabel }),
                  assignedP
                    ? el('span', { class: 'cabinet-assigned-name', style: { color: assignedP.color }, text: assignedP.short || assignedP.name })
                    : el('span', { class: 'muted small', text: 'Unassigned' }),
                ]),
                titleInput,
              ]),
              el('button', {
                type: 'button',
                class: 'btn btn-xs btn-icon cabinet-del-btn',
                text: '✕',
                title: 'Remove this cabinet position',
                onclick: () => {
                  ES.sfx.click(460);
                  ministries.splice(idx, 1);
                  saveCabinetStorage();
                  this.render(host);
                  ES.workspace && ES.workspace.refreshDropdownBadge();
                },
              }),
            ]),
            partyPills,
            ministerInput,
          ])
        );
      });

      host.appendChild(listGrid);
    },
  });

  /* --------------------------------------------------------------------- */
  /* 3. Structured Results & Extended Electoral Bloc Results Model         */
  /* --------------------------------------------------------------------- */
  let resultsGroupingMode = 'grouped'; // 'grouped' | 'ranked'

  function extractNumeric(val) {
    if (typeof val === 'number') return val;
    if (val === undefined || val === null) return 0;
    const stripped = String(val).replace(/<[^>]*>/g, ' ').trim();
    const m = stripped.match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }

  function modeShortLabel(bloc) {
    if (!bloc) return '';
    if (bloc.nativeMath) return 'Official Alliance';
    if (bloc.mode === 'smc') return 'District Pact';
    if (bloc.mode === 'list') return 'Joint List';
    return 'Joint Pact';
  }

  ES.renderStructuredResults = function (rows, opts = {}) {
    const cols = opts.columns || [
      { key: 'votes', label: 'Votes', fmt: (v) => (v === undefined ? '–' : fmt(v) + '%') },
      { key: 'seats', label: 'Seats' },
    ];
    const cid = ES.activeCountryId || 'hungary';
    const outer = el('div', { class: 'results-model' });

    // Determine primary seat & vote totals for visual bars & KPI cards
    const hasVotes = cols.some((c) => c.key === 'votes' || /vote|%|pct|r1/i.test(c.label));
    const seatCol = cols.find((c) => c.key === 'seats' || /seat|deput|mep|mp|senat|rep|del|knesset|mandat|electoral votes/i.test(c.label));
    const voteCol = cols.find((c) => c.key === 'votes' || /vote|%|list %|r1|ballot/i.test(c.label));

    const seatNums = rows.map((r) => (seatCol ? extractNumeric(r[seatCol.key]) : extractNumeric(r.seats)));
    const voteNums = rows.map((r) => (voteCol ? extractNumeric(r[voteCol.key]) : extractNumeric(r.votes)));
    const totalSeatsSum = seatNums.reduce((a, b) => a + Math.max(0, b), 0);
    const totalVotesSum = voteNums.reduce((a, b) => a + Math.max(0, b), 0);
    const maxSeats = Math.max(1, ...seatNums);
    const maxVotes = Math.max(1, ...voteNums);
    const partiesWithSeats = seatCol ? seatNums.filter((n) => n > 0).length : rows.filter((r) => !r.dim).length;
    const majThreshold = seatCol && totalSeatsSum > 0 ? Math.floor(totalSeatsSum / 2) + 1 : 0;

    // Resolve each row's active Electoral Bloc (supports both custom & native blocs, even when row.id was omitted)
    const rowMeta = rows.map((r, idx) => {
      const ideo = ES.getIdeology(r);
      const pid = blocs.resolvePartyId(r, cid) || (ideo && ideo.id) || null;
      const memberBloc = blocs.getDisplayBlocForParty(pid || r, cid);
      return {
        r,
        idx,
        pid,
        ideo,
        seats: Math.max(0, seatNums[idx] || 0),
        votes: Math.max(0, voteNums[idx] || 0),
        bloc: memberBloc,
      };
    });

    // Aggregate Extended Bloc Summaries
    const blocBucketMap = new Map();
    const unalignedItems = [];
    rowMeta.forEach((item) => {
      if (item.bloc) {
        if (!blocBucketMap.has(item.bloc.id)) {
          blocBucketMap.set(item.bloc.id, {
            bloc: item.bloc,
            items: [],
            combinedSeats: 0,
            combinedVotes: 0,
          });
        }
        const bEntry = blocBucketMap.get(item.bloc.id);
        bEntry.items.push(item);
        bEntry.combinedSeats += item.seats;
        bEntry.combinedVotes += item.votes;
      } else {
        unalignedItems.push(item);
      }
    });

    const blocSummaries = Array.from(blocBucketMap.values())
      .filter((bs) => bs.items.length >= 2 || (bs.items.length === 1 && bs.bloc.members.length >= 2))
      .map((bs) => {
        bs.items.sort((a, b) => b.seats - a.seats || b.votes - a.votes);
        const scored = bs.items.filter((x) => x.ideo && typeof x.ideo.score === 'number');
        let avgScore = null;
        let span = 0;
        if (scored.length > 0) {
          const weights = scored.map((x) => (bs.combinedSeats > 0 ? Math.max(0.2, x.seats) : Math.max(0.2, x.votes || 1)));
          const wTot = weights.reduce((a, b) => a + b, 0);
          avgScore = wTot > 0 ? scored.reduce((a, x, i) => a + x.ideo.score * weights[i], 0) / wTot : scored[0].ideo.score;
          const scVals = scored.map((x) => +x.ideo.score);
          span = Math.max(...scVals) - Math.min(...scVals);
        }
        return { ...bs, avgScore, span };
      })
      .sort((a, b) => b.combinedSeats - a.combinedSeats || b.combinedVotes - a.combinedVotes);

    const hasActiveBlocs = blocSummaries.length > 0;

    // 1. KPI Summary Strip above tables
    if (rows.length >= 2 && opts.compact !== true) {
      const rankedIdx = rows
        .map((r, i) => ({ r, i, s: seatCol ? seatNums[i] : voteNums[i], v: voteNums[i] }))
        .sort((a, b) => b.s - a.s || b.v - a.v);
      const top = rankedIdx[0];
      const second = rankedIdx[1];
      const kpis = el('div', { class: 'results-kpis' });

      if (top) {
        const subMetric =
          seatCol && totalSeatsSum > 0
            ? `${top.s} seats (${fmt((top.s / totalSeatsSum) * 100, 1)}%)`
            : hasVotes
            ? `${fmt(top.v, 1)}% vote`
            : '';
        kpis.appendChild(
          el('div', { class: 'results-kpi', style: { '--c': top.r.color || 'var(--accent)' } }, [
            el('div', { class: 'results-kpi-lbl', text: '1st Party / Candidate' }),
            el('div', { class: 'results-kpi-main' }, [
              ES.partyLogo(top.r, { size: 'sm', countryId: cid }),
              el('span', { text: top.r.short || top.r.name }),
            ]),
            el('div', { class: 'results-kpi-sub muted', text: subMetric }),
          ])
        );
      }

      if (hasActiveBlocs) {
        const topBloc = blocSummaries[0];
        const blocMaj = majThreshold > 0 && topBloc.combinedSeats >= majThreshold;
        const bSub =
          seatCol && totalSeatsSum > 0
            ? `${Math.round(topBloc.combinedSeats)} seats (${fmt((topBloc.combinedSeats / totalSeatsSum) * 100, 1)}%)${hasVotes ? ` · ${fmt(topBloc.combinedVotes, 1)}% vote` : ''}${blocMaj ? ' · ★ Majority' : ''}`
            : `${fmt(topBloc.combinedVotes, 1)}% combined vote · ${topBloc.items.length} parties`;
        kpis.appendChild(
          el('div', { class: 'results-kpi results-kpi-bloc', style: { '--bloc-c': topBloc.bloc.color } }, [
            el('div', { class: 'results-kpi-lbl', text: `1st Electoral Bloc (${blocSummaries.length} active)` }),
            el('div', { class: 'results-kpi-main' }, [
              el('span', { class: 'bloc-color-dot', style: { background: topBloc.bloc.color } }),
              el('span', { text: topBloc.bloc.name }),
            ]),
            el('div', { class: 'results-kpi-sub muted', text: bSub }),
          ])
        );
      } else if (top && second) {
        const leadVal = seatCol && totalSeatsSum > 0 ? `+${Math.round(top.s - second.s)} seats` : `+${fmt(top.v - second.v, 1)} pts`;
        kpis.appendChild(
          el('div', { class: 'results-kpi' }, [
            el('div', { class: 'results-kpi-lbl', text: 'Lead Over 2nd Place' }),
            el('div', { class: 'results-kpi-val', text: leadVal }),
            el('div', { class: 'results-kpi-sub muted', text: `vs. ${second.r.short || second.r.name}` }),
          ])
        );
      }

      if (seatCol && totalSeatsSum > 0) {
        kpis.appendChild(
          el('div', { class: 'results-kpi' }, [
            el('div', { class: 'results-kpi-lbl', text: 'Chamber & Majority' }),
            el('div', { class: 'results-kpi-val', text: `${Math.round(totalSeatsSum)} seats` }),
            el('div', { class: 'results-kpi-sub muted', text: `${majThreshold} needed for majority · ${partiesWithSeats} winning seats` }),
          ])
        );
      } else {
        kpis.appendChild(
          el('div', { class: 'results-kpi' }, [
            el('div', { class: 'results-kpi-lbl', text: 'Contest Field' }),
            el('div', { class: 'results-kpi-val', text: `${rows.length} entries` }),
            el('div', { class: 'results-kpi-sub muted', text: `${partiesWithSeats} active in breakdown` }),
          ])
        );
      }

      outer.appendChild(kpis);
    }

    const hasAnyIdeology = rows.some((r) => !!ES.getIdeology(r));

    // 2. Extended Electoral Bloc Results Section (when >= 1 bloc is active)
    if (opts.compact !== true) {
      if (hasActiveBlocs) {
        const blocPanel = el('div', { class: 'bloc-results-panel' });
        const unalignedSeats = unalignedItems.reduce((a, x) => a + x.seats, 0);
        const unalignedVotes = unalignedItems.reduce((a, x) => a + x.votes, 0);
        const useSeatsMetric = !!(seatCol && totalSeatsSum > 0);
        const totalMetric = useSeatsMetric ? totalSeatsSum : Math.max(1, totalVotesSum || 100);
        const maxBlocMetric = Math.max(
          1,
          ...blocSummaries.map((b) => (useSeatsMetric ? b.combinedSeats : b.combinedVotes)),
          useSeatsMetric ? unalignedSeats : unalignedVotes
        );

        blocPanel.appendChild(
          el('div', { class: 'bloc-results-head' }, [
            el('div', { class: 'bloc-results-title' }, [
              el('span', { class: 'bloc-results-icon', text: '🔗' }),
              el('div', {}, [
                el('h4', { text: 'Extended Electoral Bloc Results' }),
                el('p', {
                  class: 'muted small',
                  text: useSeatsMetric
                    ? `Combined bloc seats, vote share & internal party balance (${majThreshold} seats for majority)`
                    : 'Combined electoral bloc vote shares & internal party balance',
                }),
              ]),
            ]),
            el('div', { class: 'row', style: { gap: '8px' } }, [
              el('span', {
                class: 'badge',
                text: `${blocSummaries.length} Electoral Bloc${blocSummaries.length > 1 ? 's' : ''}`,
              }),
              el('button', {
                type: 'button',
                class: 'btn btn-xs',
                text: '✎ Edit Blocs →',
                onclick: () => ES.workspace && ES.workspace.setTab('sim'),
              }),
            ]),
          ])
        );

        // Visual Stacked Bloc Comparison Bar
        const compWrap = el('div', { class: 'bloc-comp-wrap' });
        const compBar = el('div', { class: 'bloc-comp-bar' });
        blocSummaries.forEach((bs) => {
          const val = useSeatsMetric ? bs.combinedSeats : bs.combinedVotes;
          if (val <= 0) return;
          const pctW = (val / totalMetric) * 100;
          const labelTxt =
            pctW >= 11
              ? `${bs.bloc.name.split(' (')[0]} · ${useSeatsMetric ? Math.round(val) : fmt(val, 1) + '%'}`
              : pctW >= 5.5
              ? `${useSeatsMetric ? Math.round(val) : fmt(val, 0) + '%'}`
              : '';
          compBar.appendChild(
            el(
              'div',
              {
                class: 'bloc-comp-seg',
                style: {
                  width: `${pctW.toFixed(2)}%`,
                  background: bs.bloc.color,
                  color: textOn(bs.bloc.color),
                },
                title: `${bs.bloc.name}: ${useSeatsMetric ? `${Math.round(bs.combinedSeats)} seats (${fmt(pctW, 1)}%)` : `${fmt(bs.combinedVotes, 1)}%`}`,
              },
              labelTxt ? [el('span', { text: labelTxt })] : []
            )
          );
        });
        const unalignedMetric = useSeatsMetric ? unalignedSeats : unalignedVotes;
        if (unalignedMetric > 0) {
          const uPct = (unalignedMetric / totalMetric) * 100;
          compBar.appendChild(
            el(
              'div',
              {
                class: 'bloc-comp-seg is-unaligned',
                style: { width: `${uPct.toFixed(2)}%` },
                title: `Unaligned / Separate Parties: ${useSeatsMetric ? `${Math.round(unalignedSeats)} seats (${fmt(uPct, 1)}%)` : `${fmt(unalignedVotes, 1)}%`}`,
              },
              uPct >= 10
                ? [el('span', { text: `Unaligned · ${useSeatsMetric ? Math.round(unalignedSeats) : fmt(unalignedVotes, 1) + '%'}` })]
                : []
            )
          );
        }
        const majLinePct = useSeatsMetric ? (majThreshold / totalSeatsSum) * 100 : 50;
        compBar.appendChild(
          el('div', {
            class: 'majline',
            style: { left: `${Math.min(100, majLinePct).toFixed(2)}%` },
            title: useSeatsMetric ? `Majority: ${majThreshold} seats` : '50% Majority mark',
          })
        );
        compWrap.appendChild(compBar);
        blocPanel.appendChild(compWrap);

        // Structured Bloc Breakdown Table
        const bTableWrap = el('div', { class: 'results-table-wrap bloc-table-wrap' });
        const bt = el('table', { class: 'results results-structured bloc-results-table' });
        const bHead = [el('th', { class: 'col-party', text: 'Electoral Bloc & Member Parties' })];
        if (hasAnyIdeology) bHead.push(el('th', { class: 'col-ideo', text: 'Bloc Orientation' }));
        if (hasVotes) bHead.push(el('th', { class: 'num', text: 'Combined Vote' }));
        if (seatCol) bHead.push(el('th', { class: 'num', text: 'Combined Seats' }));
        bHead.push(el('th', { class: 'col-split', text: 'Internal Party Balance' }));
        bt.appendChild(el('thead', {}, el('tr', {}, bHead)));

        const bTbody = el('tbody');
        blocSummaries.forEach((bs, bRank) => {
          const isMajBloc = majThreshold > 0 && bs.combinedSeats >= majThreshold;
          const seatShare = totalSeatsSum > 0 ? (bs.combinedSeats / totalSeatsSum) * 100 : 0;
          const blocMetric = useSeatsMetric ? bs.combinedSeats : bs.combinedVotes;
          const barPct = Math.max(0, Math.min(100, (blocMetric / maxBlocMetric) * 100));

          const memberPills = el(
            'div',
            { class: 'bloc-res-members' },
            bs.items.map((item) => {
              const valStr =
                seatCol && totalSeatsSum > 0
                  ? `${Math.round(item.seats)}`
                  : hasVotes
                  ? `${fmt(item.votes, 1)}%`
                  : '';
              return el(
                'span',
                {
                  class: 'bloc-res-member-chip' + (item.r.dim ? ' dim' : ''),
                  style: { '--p-c': item.r.color || '#64748b' },
                  title: `${item.r.name}: ${seatCol ? `${Math.round(item.seats)} seats` : ''}${hasVotes ? ` (${fmt(item.votes, 1)}%)` : ''}`,
                },
                [
                  ES.partyLogo(item.r, { size: 'sm', countryId: cid }),
                  el('span', { text: item.r.short || item.r.name }),
                  valStr
                    ? el('strong', {
                        class: 'bloc-res-member-val',
                        style: { background: item.r.color || '#64748b', color: textOn(item.r.color || '#64748b') },
                        text: valStr,
                      })
                    : null,
                ]
              );
            })
          );

          const cells = [
            el('td', { class: 'col-party' }, [
              el('div', { class: 'bloc-res-title-row' }, [
                el('span', { class: 'bloc-color-bar', style: { background: bs.bloc.color } }),
                el('span', { class: 'rname', text: bs.bloc.name }),
                el('span', { class: 'bloc-mode-pill', text: modeShortLabel(bs.bloc) }),
                isMajBloc
                  ? el('span', { class: 'bloc-status-pill is-maj', text: '★ Majority Bloc' })
                  : bRank === 0
                  ? el('span', { class: 'bloc-status-pill is-lead', style: { '--bloc-c': bs.bloc.color }, text: '1st Bloc' })
                  : null,
              ]),
              memberPills,
            ]),
          ];

          if (hasAnyIdeology) {
            const fakeIdeo =
              bs.avgScore !== null && ES.scoreToLabel
                ? { pos: ES.scoreToLabel(bs.avgScore), score: bs.avgScore }
                : null;
            cells.push(
              el('td', { class: 'col-ideo' }, [
                fakeIdeo && ES.ideologyBadge
                  ? ES.ideologyBadge(fakeIdeo)
                  : el('span', { class: 'muted small', text: '—' }),
                bs.avgScore !== null
                  ? el('div', {
                      class: 'res-ideo-tags',
                      text: `${bs.items.length} allied parties · Ideological span ${bs.span.toFixed(1)}`,
                    })
                  : null,
              ])
            );
          }

          if (hasVotes) {
            const vPctBar = Math.max(0, Math.min(100, (bs.combinedVotes / Math.max(1, totalVotesSum || 100)) * 100));
            cells.push(
              el('td', { class: 'num' }, [
                el('div', { class: 'res-num-val', html: `<b>${fmt(bs.combinedVotes, 1)}%</b>` }),
                !seatCol && vPctBar > 0
                  ? el('div', { class: 'res-micro-bar' }, [
                      el('div', { style: { width: `${vPctBar.toFixed(1)}%`, background: bs.bloc.color } }),
                    ])
                  : null,
              ])
            );
          }

          if (seatCol) {
            cells.push(
              el('td', { class: 'num' }, [
                el('div', {
                  class: 'res-num-val',
                  html: `<b>${Math.round(bs.combinedSeats)}</b> <span class="muted small">(${fmt(seatShare, 1)}%)</span>`,
                }),
                barPct > 0
                  ? el('div', { class: 'res-micro-bar' }, [
                      el('div', { style: { width: `${barPct.toFixed(1)}%`, background: bs.bloc.color } }),
                    ])
                  : null,
              ])
            );
          }

          // Internal party split bar
          const splitDenom = useSeatsMetric
            ? bs.combinedSeats || bs.combinedVotes || bs.items.length
            : bs.combinedVotes || bs.items.length;
          const splitBar = el('div', { class: 'bloc-split-bar' });
          bs.items.forEach((item) => {
            const rawW =
              useSeatsMetric && bs.combinedSeats > 0
                ? item.seats
                : bs.combinedVotes > 0
                ? item.votes
                : 1;
            if (rawW <= 0) return;
            const wPct = (rawW / Math.max(0.001, splitDenom)) * 100;
            splitBar.appendChild(
              el('div', {
                class: 'bloc-split-seg',
                style: { width: `${wPct.toFixed(1)}%`, background: item.r.color || '#64748b' },
                title: `${item.r.short || item.r.name}: ${fmt(wPct, 1)}% of bloc`,
              })
            );
          });
          const leadItem = bs.items[0];
          const leadShare =
            leadItem && splitDenom > 0
              ? ((useSeatsMetric && bs.combinedSeats > 0 ? leadItem.seats : leadItem.votes || 1) / splitDenom) * 100
              : 0;

          cells.push(
            el('td', { class: 'col-split' }, [
              splitBar,
              leadItem
                ? el('div', {
                    class: 'muted small bloc-split-caption',
                    text: `Led by ${leadItem.r.short || leadItem.r.name} (${fmt(leadShare, 0)}% of bloc)`,
                  })
                : null,
            ])
          );

          bTbody.appendChild(
            el('tr', { class: 'bloc-summary-row', style: { '--bloc-c': bs.bloc.color } }, cells)
          );
        });

        // Unaligned summary row (when non-bloc parties exist with votes or seats)
        if (unalignedItems.length > 0 && (unalignedSeats > 0 || unalignedVotes > 0)) {
          const uSeatShare = totalSeatsSum > 0 ? (unalignedSeats / totalSeatsSum) * 100 : 0;
          const uBarPct = Math.max(0, Math.min(100, (unalignedMetric / maxBlocMetric) * 100));
          const uActive = unalignedItems.filter((x) => !x.r.dim || x.seats > 0 || x.votes >= 1).slice(0, 6);
          const uCells = [
            el('td', { class: 'col-party' }, [
              el('div', { class: 'bloc-res-title-row' }, [
                el('span', { class: 'bloc-color-bar is-unaligned' }),
                el('span', { class: 'rname muted', text: 'Unaligned / Running Separately' }),
                el('span', {
                  class: 'bloc-mode-pill',
                  text: `${unalignedItems.length} ${unalignedItems.length === 1 ? 'party' : 'parties'}`,
                }),
              ]),
              uActive.length
                ? el(
                    'div',
                    { class: 'bloc-res-members' },
                    uActive.map((item) =>
                      el('span', { class: 'bloc-res-member-chip', style: { '--p-c': item.r.color || '#64748b' } }, [
                        ES.partyLogo(item.r, { size: 'sm', countryId: cid }),
                        el('span', { text: item.r.short || item.r.name }),
                      ])
                    )
                  )
                : null,
            ]),
          ];
          if (hasAnyIdeology) {
            uCells.push(el('td', { class: 'col-ideo' }, [el('span', { class: 'muted small', text: 'Non-allied lists' })]));
          }
          if (hasVotes) {
            uCells.push(
              el('td', { class: 'num' }, [
                el('div', { class: 'res-num-val muted', html: `<b>${fmt(unalignedVotes, 1)}%</b>` }),
              ])
            );
          }
          if (seatCol) {
            uCells.push(
              el('td', { class: 'num' }, [
                el('div', {
                  class: 'res-num-val muted',
                  html: `<b>${Math.round(unalignedSeats)}</b> <span class="muted small">(${fmt(uSeatShare, 1)}%)</span>`,
                }),
                uBarPct > 0
                  ? el('div', { class: 'res-micro-bar' }, [
                      el('div', { style: { width: `${uBarPct.toFixed(1)}%`, background: 'var(--muted)' } }),
                    ])
                  : null,
              ])
            );
          }
          const uSplit = el('div', { class: 'bloc-split-bar' });
          const uDenom = (useSeatsMetric ? unalignedSeats : unalignedVotes) || 1;
          unalignedItems.forEach((item) => {
            const v = useSeatsMetric ? item.seats : item.votes;
            if (v <= 0) return;
            uSplit.appendChild(
              el('div', {
                class: 'bloc-split-seg',
                style: { width: `${((v / uDenom) * 100).toFixed(1)}%`, background: item.r.color || '#94a3b8' },
                title: `${item.r.short || item.r.name}`,
              })
            );
          });
          uCells.push(
            el('td', { class: 'col-split' }, [
              uSplit,
              el('div', { class: 'muted small bloc-split-caption', text: 'Contesting independently' }),
            ])
          );
          bTbody.appendChild(el('tr', { class: 'bloc-summary-row is-unaligned' }, uCells));
        }

        bt.appendChild(bTbody);
        bTableWrap.appendChild(bt);
        blocPanel.appendChild(bTableWrap);
        outer.appendChild(blocPanel);
      } else if (rows.length >= 3) {
        // Subtle 1-line hint when no blocs are active yet
        outer.appendChild(
          el('div', { class: 'bloc-empty-hint' }, [
            el('span', {
              class: 'muted small',
              text: '🔗 Parties are contesting separately. Form an electoral bloc in Election sim to see extended bloc results here.',
            }),
            el('button', {
              type: 'button',
              class: 'btn btn-xs',
              text: 'Configure Electoral Blocs →',
              onclick: () => ES.workspace && ES.workspace.setTab('sim'),
            }),
          ])
        );
      }
    }

    // 3. Scroll-safe Individual Party Breakdown Table (supports Grouped by Bloc & All Parties Ranked)
    const scrollWrap = el('div', { class: 'results-table-wrap' });
    const t = el('table', { class: 'results results-structured' });

    const headCells = [el('th', { class: 'col-party', text: opts.nameLabel || 'Party & Leader' })];
    if (hasAnyIdeology && opts.compact !== true) {
      headCells.push(el('th', { class: 'col-ideo', text: 'Political Spectrum' }));
    }
    cols.forEach((c) => headCells.push(el('th', { class: 'num', text: c.label })));
    const totalColCount = headCells.length;
    t.appendChild(el('thead', {}, el('tr', {}, headCells)));

    const tb = el('tbody');
    const summaryByBlocId = new Map(blocSummaries.map((bs) => [bs.bloc.id, bs]));

    function buildPartyTr(item) {
      const { r, idx, ideo, bloc: memberBloc, seats, votes } = item;
      const badge = ideo ? ES.ideologyBadge(ideo) : null;
      const bs = memberBloc ? summaryByBlocId.get(memberBloc.id) : null;
      let shareTag = '';
      if (bs) {
        if (seatCol && bs.combinedSeats > 0 && seats > 0) {
          shareTag = ` · ${fmt((seats / bs.combinedSeats) * 100, 0)}% of bloc`;
        } else if (hasVotes && bs.combinedVotes > 0 && votes > 0) {
          shareTag = ` · ${fmt((votes / bs.combinedVotes) * 100, 0)}% of bloc`;
        }
      }

      const partyCell = el('td', { class: 'col-party' }, [
        el('div', { class: 'res-party-media' }, [
          ES.partyLogo(r, { countryId: cid }),
          el('div', { class: 'res-party-text' }, [
            el('div', { class: 'res-party-title-line' }, [
              el('span', { class: 'rname', text: r.name }),
              memberBloc
                ? el('span', {
                    class: 'res-bloc-tag',
                    style: { '--bloc-c': memberBloc.color },
                    text: `🔗 ${memberBloc.name}${shareTag}`,
                  })
                : null,
            ]),
            r.leader ? el('div', { class: 'rleader-clean', text: r.leader }) : null,
          ]),
        ]),
      ]);

      const trCells = [partyCell];

      if (hasAnyIdeology && opts.compact !== true) {
        trCells.push(
          el('td', { class: 'col-ideo' }, [
            badge || el('span', { class: 'muted small', text: '—' }),
            ideo && ideo.tags ? el('div', { class: 'res-ideo-tags', text: ideo.tags, title: ideo.tags }) : null,
          ])
        );
      }

      cols.forEach((c) => {
        const rawHtml = String(c.fmt ? c.fmt(r[c.key], r) : r[c.key] === undefined ? '–' : r[c.key]);
        const isPrimarySeat = seatCol && c.key === seatCol.key;
        const isPrimaryVote = !seatCol && voteCol && c.key === voteCol.key;
        let barPct = 0;
        if (isPrimarySeat && maxSeats > 0) barPct = Math.max(0, Math.min(100, (seatNums[idx] / maxSeats) * 100));
        else if (isPrimaryVote && maxVotes > 0) barPct = Math.max(0, Math.min(100, (voteNums[idx] / maxVotes) * 100));

        const td = el('td', { class: 'num' }, [
          el('div', { class: 'res-num-val', html: rawHtml }),
          (isPrimarySeat || isPrimaryVote) && barPct > 0
            ? el('div', { class: 'res-micro-bar' }, [
                el('div', { style: { width: `${barPct.toFixed(1)}%`, background: r.color || 'var(--accent)' } }),
              ])
            : null,
        ]);
        trCells.push(td);
      });

      const cls = [r.dim ? 'dim' : '', memberBloc ? 'in-bloc' : ''].filter(Boolean).join(' ');
      return el(
        'tr',
        {
          class: cls,
          style: memberBloc ? { '--bloc-c': memberBloc.color } : undefined,
        },
        trCells
      );
    }

    function renderPartyRows(mode) {
      tb.innerHTML = '';
      if (hasActiveBlocs && opts.compact !== true && mode === 'grouped') {
        blocSummaries.forEach((bs) => {
          const seatShare = totalSeatsSum > 0 ? (bs.combinedSeats / totalSeatsSum) * 100 : 0;
          const rightMetrics = [];
          if (hasVotes) rightMetrics.push(`${fmt(bs.combinedVotes, 1)}% vote`);
          if (seatCol) rightMetrics.push(`${Math.round(bs.combinedSeats)} seats (${fmt(seatShare, 1)}%)`);
          tb.appendChild(
            el(
              'tr',
              { class: 'res-bloc-group-row', style: { '--bloc-c': bs.bloc.color } },
              [
                el('td', { colspan: totalColCount }, [
                  el('div', { class: 'res-bloc-group-inner' }, [
                    el('div', { class: 'res-bloc-group-left' }, [
                      el('span', { class: 'bloc-color-dot', style: { background: bs.bloc.color } }),
                      el('strong', { text: bs.bloc.name }),
                      el('span', { class: 'muted small', text: `${bs.items.length} allied parties` }),
                    ]),
                    el('div', { class: 'res-bloc-group-right', text: rightMetrics.join(' · ') }),
                  ]),
                ]),
              ]
            )
          );
          bs.items.forEach((item) => tb.appendChild(buildPartyTr(item)));
        });

        if (unalignedItems.length > 0) {
          const uSeats = unalignedItems.reduce((a, x) => a + x.seats, 0);
          const uVotes = unalignedItems.reduce((a, x) => a + x.votes, 0);
          const uMetrics = [];
          if (hasVotes) uMetrics.push(`${fmt(uVotes, 1)}% vote`);
          if (seatCol) uMetrics.push(`${Math.round(uSeats)} seats`);
          tb.appendChild(
            el('tr', { class: 'res-bloc-group-row is-unaligned' }, [
              el('td', { colspan: totalColCount }, [
                el('div', { class: 'res-bloc-group-inner' }, [
                  el('div', { class: 'res-bloc-group-left' }, [
                    el('span', { class: 'bloc-color-dot', style: { background: 'var(--muted)' } }),
                    el('strong', { text: 'Unaligned / Running Separately' }),
                    el('span', {
                      class: 'muted small',
                      text: `${unalignedItems.length} ${unalignedItems.length === 1 ? 'party' : 'parties'}`,
                    }),
                  ]),
                  el('div', { class: 'res-bloc-group-right muted', text: uMetrics.join(' · ') }),
                ]),
              ]),
            ])
          );
          unalignedItems.forEach((item) => tb.appendChild(buildPartyTr(item)));
        }
      } else {
        rowMeta.forEach((item) => tb.appendChild(buildPartyTr(item)));
      }
    }

    if (hasActiveBlocs && opts.compact !== true) {
      const btnGrouped = el('button', {
        type: 'button',
        class: resultsGroupingMode === 'grouped' ? 'active' : '',
        text: '🔗 Grouped by Bloc',
      });
      const btnRanked = el('button', {
        type: 'button',
        class: resultsGroupingMode === 'ranked' ? 'active' : '',
        text: '📋 All Parties Ranked',
      });
      btnGrouped.addEventListener('click', () => {
        ES.sfx.click(540);
        resultsGroupingMode = 'grouped';
        btnGrouped.classList.add('active');
        btnRanked.classList.remove('active');
        renderPartyRows('grouped');
      });
      btnRanked.addEventListener('click', () => {
        ES.sfx.click(540);
        resultsGroupingMode = 'ranked';
        btnRanked.classList.add('active');
        btnGrouped.classList.remove('active');
        renderPartyRows('ranked');
      });

      outer.appendChild(
        el('div', { class: 'results-subhead' }, [
          el('div', { class: 'results-subhead-title' }, [
            el('strong', { text: 'Individual Party Breakdown' }),
            el('span', { class: 'muted small', text: 'Each party remains differentiated with its own vote & seat count' }),
          ]),
          el('div', { class: 'segmented results-group-toggle' }, [btnGrouped, btnRanked]),
        ])
      );
    }

    renderPartyRows(resultsGroupingMode);
    t.appendChild(tb);
    scrollWrap.appendChild(t);
    outer.appendChild(scrollWrap);
    return outer;
  };

  /* --------------------------------------------------------------------- */
  /* 4. 5-Option Dropdown Workspace Manager (ES.workspace)                 */
  /* --------------------------------------------------------------------- */
  const VIEW_TABS = [
    {
      id: 'seats',
      icon: '🏛️',
      label: 'Parliamentary seats',
      desc: 'Hemicycle chamber visualization, majority bar & leading parties',
    },
    {
      id: 'sim',
      icon: '🗳️',
      label: 'Election sim',
      desc: 'Adjust vote %, paint the map & form pre-election coalitions',
    },
    {
      id: 'results',
      icon: '📊',
      label: 'Results',
      desc: 'Structured vote & seat breakdown table and historical comparison',
    },
    {
      id: 'coalition',
      icon: '🤝',
      label: 'Coalition building',
      desc: 'Form a governing majority coalition & test ideological cohesion',
    },
    {
      id: 'cabinet',
      icon: '💼',
      label: 'Cabinet building',
      desc: 'Assign, edit or create cabinet ministries among coalition parties',
    },
  ];

  let wsState = {
    activeTab: 'seats',
    countryId: null,
    isPresidential: false,
    presMeta: null,
    wrap: null,
    moduleRoot: null,
    simBanner: null,
    extraResultsHost: null,
    coalitionStage: null,
    coalitionHemiCard: null,
    coalitionHemiBox: null,
    coalitionStudioHost: null,
    cabinetStage: null,
    ddBtnLabel: null,
    ddBtnIcon: null,
    ddBtnBadge: null,
    ddMenu: null,
    ddRoot: null,
    lastHemicycleData: null,
    lastResultsRows: null,
    hasModuleCoalition: false,
    hasStandaloneResultsCard: false,
  };

  function getTabMeta(tab) {
    if (tab.id === 'seats' && wsState.isPresidential) {
      return {
        ...tab,
        icon: '🗺️',
        label: (wsState.presMeta && wsState.presMeta.mapLabel) || 'Presidential map',
        desc:
          (wsState.presMeta && wsState.presMeta.mapDesc) ||
          'Interactive electoral map, candidate scoreboard & victory threshold',
      };
    }
    return tab;
  }

  function classifyCardByTitle(card, rawTitle) {
    const t = String(rawTitle || '').toLowerCase();
    if (!t) return;
    if (
      t.includes('election year') ||
      t.includes('election mode') ||
      t.includes('opinion polls & scenarios') ||
      t.includes('election scenarios') ||
      t.includes('scenarios & presets') ||
      t.includes('scenarios & candidate field') ||
      t.includes('presets & actions') ||
      t.includes('rosatellum coalitions & 2022 scenarios') ||
      t.includes('contest stages & voting body') ||
      t.includes('starting maps & scenarios')
    ) {
      card.dataset.esRole = 'context';
    } else if (t.includes('electoral college (538') || t.includes('presidential outcome & second round')) {
      card.dataset.esRole = wsState.isPresidential ? 'pres-hero' : 'seats';
    } else if (t.includes('first round (premier tour)')) {
      card.dataset.esRole = 'results';
    } else if (t.includes('coalition') && !t.includes('rosatellum')) {
      card.dataset.esRole = 'coalition-shell';
    } else if (
      t.includes('map') ||
      t.includes('cartogram') ||
      t.includes('constituencies') ||
      t.includes('kerületek') ||
      t.includes('voivodeships') ||
      t.includes('oblasts') ||
      t.includes('all 27 eu countries') ||
      t.includes('vote-transfer matrix') ||
      t.includes('leadership candidates') ||
      t.includes('ideological factions & candidate transfers')
    ) {
      card.dataset.esRole = 'sim-right';
    } else if (
      t.includes('breakdown') ||
      t.includes('national results') ||
      t.includes('folketing results') ||
      t.includes('knesset results') ||
      t.includes('election results') ||
      t.includes('seats by political group') ||
      t.includes('detailed results')
    ) {
      card.dataset.esRole = 'results';
    } else {
      card.dataset.esRole = 'sim-left';
    }
  }

  function organizeDom() {
    if (!wsState.moduleRoot) return;
    const root = wsState.moduleRoot;

    // Mode bar in France & standalone .cands summary boxes (e.g. UK)
    root.querySelectorAll('.fr-mode-bar').forEach((elBar) => {
      elBar.dataset.esRole = 'context';
    });
    root.querySelectorAll('.col > div').forEach((div) => {
      if (!div.classList.contains('card') && !div.classList.contains('grid2') && div.querySelector('.cands')) {
        div.dataset.esRole = wsState.isPresidential ? 'pres-hero' : 'seats';
      }
    });

    // Refine roles by actual rendered contents inside cards
    let standaloneResults = false;
    root.querySelectorAll('.card').forEach((card) => {
      if (card.classList.contains('bloc-builder-card')) {
        card.dataset.esRole = 'sim-left';
        return;
      }
      if (card.dataset.esFixedRole) {
        card.dataset.esRole = card.dataset.esFixedRole;
        if (card.dataset.esRole === 'results') standaloneResults = true;
        return;
      }
      const hasHemi = !!card.querySelector('svg.hemicycle');
      const hasSliders = !!card.querySelector('.sliders');
      const hasGeoMap = !!card.querySelector('.map-wrap');
      const hasOtherSimRight = !!card.querySelector('.tilegrid, .fr-matrix, .uk-cand-card');
      const hasTable = !!card.querySelector('table.results');
      const hasScoreboard = !!card.querySelector('.cands, .seatbar');

      if (wsState.isPresidential) {
        if (hasGeoMap && !hasSliders) {
          card.dataset.esRole = 'pres-map';
        } else if (hasOtherSimRight) {
          card.dataset.esRole = 'sim-right';
        } else if (hasTable && !hasGeoMap && !hasSliders && !hasScoreboard) {
          card.dataset.esRole = 'results';
          standaloneResults = true;
        } else if (hasScoreboard && !hasSliders && !hasGeoMap) {
          card.dataset.esRole = 'pres-hero';
          card.querySelectorAll('.results-model').forEach((rm) => rm.classList.add('es-portal-hidden'));
        } else if (hasSliders) {
          card.dataset.esRole = 'sim-left';
        } else if (!card.dataset.esRole) {
          const h3 = card.querySelector('.card-head h3');
          classifyCardByTitle(card, h3 ? h3.textContent : '');
          if (card.dataset.esRole === 'results') standaloneResults = true;
        } else if (card.dataset.esRole === 'results') {
          standaloneResults = true;
        }
        return;
      }

      if (hasHemi) {
        card.dataset.esRole = 'seats';
        // Hide any nested results-model inside a seats card (mirrored to Results tab instead!)
        card.querySelectorAll('.results-model').forEach((rm) => rm.classList.add('es-portal-hidden'));
      } else if (hasTable && !hasGeoMap && !hasOtherSimRight && !hasSliders) {
        card.dataset.esRole = 'results';
        standaloneResults = true;
      } else if (hasGeoMap || hasOtherSimRight) {
        card.dataset.esRole = 'sim-right';
      } else if (hasSliders) {
        card.dataset.esRole = 'sim-left';
      } else if (!card.dataset.esRole) {
        const h3 = card.querySelector('.card-head h3');
        classifyCardByTitle(card, h3 ? h3.textContent : '');
        if (card.dataset.esRole === 'results') standaloneResults = true;
      } else if (card.dataset.esRole === 'results') {
        standaloneResults = true;
      }
    });

    wsState.hasStandaloneResultsCard = standaloneResults;
    if (wsState.extraResultsHost) {
      wsState.extraResultsHost.hidden = standaloneResults || !wsState.extraResultsHost.childElementCount;
    }

    // Highlight bloc alignment on any top .cands > .cand leading-party summary cards
    const cid = ES.activeCountryId || 'hungary';
    root.querySelectorAll('.cands .cand').forEach((candEl) => {
      candEl.querySelectorAll('.cand-bloc-pill').forEach((n) => n.remove());
      candEl.classList.remove('in-bloc');
      candEl.style.removeProperty('--bloc-c');
      const nameEl = candEl.querySelector('.cname, strong, b');
      const subEl = candEl.querySelector('.cparty, .muted');
      const probe = {
        name: nameEl ? nameEl.textContent.trim() : '',
        short: subEl ? subEl.textContent.split('·')[0].trim() : '',
      };
      const mb = blocs.getDisplayBlocForParty(probe, cid);
      if (mb) {
        candEl.classList.add('in-bloc');
        candEl.style.setProperty('--bloc-c', mb.color);
        const pill = el('div', {
          class: 'cand-bloc-pill',
          style: { '--bloc-c': mb.color },
          text: `🔗 ${mb.name}`,
        });
        candEl.appendChild(pill);
      }
    });

    // If current mode has no module-provided ui.coalition (e.g. Presidential modes), render fallback Governing Administration coalition
    if (!wsState.hasModuleCoalition && wsState.lastHemicycleData) {
      renderFallbackCoalition();
    }
    workspace.refreshDropdownBadge();
  }

  function renderFallbackCoalition() {
    if (!wsState.coalitionStudioHost || !wsState.lastHemicycleData) return;
    const { parties, total, majority } = wsState.lastHemicycleData;
    const valid = (parties || []).filter((p) => (p.seats || 0) > 0 && p.name !== 'Toss-up');
    if (!valid.length) return;
    wsState.coalitionStudioHost.innerHTML = '';
    const card = ES.ui.card('🤝 Governing Majority & Administration Coalition');
    card.body.appendChild(
      el('p', {
        class: 'muted small',
        style: { margin: '0 0 10px' },
        text: 'Select the governing party (and any coalition or bipartisan partners) eligible to hold ministries in Cabinet building.',
      })
    );
    card.body.appendChild(
      ES.ui.coalition(valid, total, majority, {
        key: 'fallback_' + (ES.activeCountryId || 'c') + '_' + total,
        _isFallback: true,
      })
    );
    wsState.coalitionStudioHost.appendChild(card.card);
  }

  function updateSimPreviewBanner() {
    if (!wsState.simBanner || !wsState.lastHemicycleData) return;
    const { parties, total, majority, unit } = wsState.lastHemicycleData;
    const isPres = !!wsState.isPresidential;
    const effUnit = unit || (isPres ? '%' : 'seats');
    const cid = ES.activeCountryId || 'hungary';
    const rawActive = (parties || []).filter((p) => (p.seats || 0) > 0 || (isPres && (p.votes || 0) > 0));
    const rankedActive = rawActive
      .slice()
      .sort((a, b) => (b.seats || 0) - (a.seats || 0) || (b.votes || 0) - (a.votes || 0));
    const barParties = blocs.orderPartiesByBloc(rawActive, cid);
    wsState.simBanner.innerHTML = '';
    if (!rankedActive.length || total <= 0) return;

    const dispBlocs = blocs.getDisplayBlocs(cid, barParties);
    const fmtChipMetric = (p) => {
      if (!isPres) return String(p.seats);
      if (effUnit === '%') return `${fmt(p.votes !== undefined ? p.votes : p.seats, 1)}%`;
      if (effUnit === 'EV') return `${p.seats} EV`;
      return String(p.seats);
    };

    const topChips = el(
      'div',
      { class: 'sim-preview-chips' },
      rankedActive.slice(0, 8).map((p) => {
        const mb = blocs.getDisplayBlocForParty(p, cid);
        return el(
          'span',
          {
            class: 'sim-preview-chip' + (mb ? ' in-bloc' : ''),
            style: mb ? { '--c': p.color, '--bloc-c': mb.color } : { '--c': p.color },
            title: mb ? `${p.name} · Bloc: ${mb.name}` : p.name,
          },
          [
            mb ? el('span', { class: 'bloc-color-dot', style: { background: mb.color } }) : null,
            ES.partyLogo(p, { size: 'sm', countryId: cid }),
            el('strong', { text: p.short || p.name }),
            el('span', {
              class: 'sim-preview-seats',
              style: { background: p.color, color: textOn(p.color) },
              text: fmtChipMetric(p),
            }),
          ]
        );
      })
    );

    const barStack = el('div', { class: 'sim-preview-bar-stack' });
    if (dispBlocs.length > 0) {
      const track = el('div', { class: 'seatbar-bloc-track is-compact' });
      let i = 0;
      while (i < barParties.length) {
        const mb = blocs.getDisplayBlocForParty(barParties[i], cid);
        if (mb) {
          let bSeats = 0;
          while (i < barParties.length) {
            const nb = blocs.getDisplayBlocForParty(barParties[i], cid);
            if (!nb || nb.id !== mb.id) break;
            bSeats += barParties[i].seats || 0;
            i++;
          }
          const wPct = (bSeats / total) * 100;
          track.appendChild(
            el(
              'div',
              {
                class: 'seatbar-bloc-span',
                style: { width: `${wPct.toFixed(2)}%`, '--bloc-c': mb.color },
                title: `${mb.name}: ${bSeats} (${fmt(wPct, 1)}%)`,
              },
              wPct >= 10 ? [el('span', { text: `🔗 ${mb.name.split(' (')[0]} · ${effUnit === '%' ? fmt(wPct, 1) + '%' : bSeats}` })] : []
            )
          );
        } else {
          const wPct = ((barParties[i].seats || 0) / total) * 100;
          track.appendChild(el('div', { class: 'seatbar-bloc-gap', style: { width: `${wPct.toFixed(2)}%` } }));
          i++;
        }
      }
      barStack.appendChild(track);
    }

    const bar = el('div', { class: 'sim-preview-bar' });
    barParties.forEach((p) => {
      const val = p.seats || 0;
      bar.appendChild(
        el('div', {
          class: 'sim-preview-seg',
          style: { width: `${((val / total) * 100).toFixed(2)}%`, background: p.color },
          title: `${p.name}: ${fmtChipMetric(p)}`,
        })
      );
    });
    bar.appendChild(el('div', { class: 'majline', style: { left: `${((majority / total) * 100).toFixed(2)}%` } }));
    barStack.appendChild(bar);

    const mapBtnLabel = isPres
      ? `View ${(wsState.presMeta && wsState.presMeta.mapLabel) || 'Presidential map'} →`
      : 'View Parliamentary Seats →';
    const subMetricTxt = isPres
      ? effUnit === '%'
        ? 'Victory threshold: >50.0%'
        : `To win: ${majority} of ${total} ${effUnit}`
      : `Majority: ${majority} of ${total}`;

    wsState.simBanner.appendChild(
      el('div', { class: 'sim-preview-head' }, [
        el('div', { class: 'sim-preview-title' }, [
          el('span', { text: isPres ? '🗺️ Live Presidential Projection' : '🏛️ Live Seat Projection' }),
          el('span', { class: 'muted small', text: subMetricTxt }),
          dispBlocs.length > 0
            ? el('span', {
                class: 'badge',
                text: `${dispBlocs.length} bloc${dispBlocs.length > 1 ? 's' : ''} highlighted`,
              })
            : null,
        ]),
        el('div', { class: 'row', style: { gap: '8px' } }, [
          el('button', {
            type: 'button',
            class: 'btn btn-xs',
            text: mapBtnLabel,
            onclick: () => workspace.setTab('seats'),
          }),
          el('button', {
            type: 'button',
            class: 'btn btn-xs',
            text: dispBlocs.length > 0 ? 'Extended Bloc Results →' : 'Detailed Results →',
            onclick: () => workspace.setTab('results'),
          }),
          !isPres
            ? el('button', {
                type: 'button',
                class: 'btn btn-xs',
                text: 'Build Coalition →',
                onclick: () => workspace.setTab('coalition'),
              })
            : el('button', {
                type: 'button',
                class: 'btn btn-xs',
                text: 'Build Cabinet →',
                onclick: () => workspace.setTab('cabinet'),
              }),
        ]),
      ])
    );
    wsState.simBanner.appendChild(barStack);
    wsState.simBanner.appendChild(topChips);
  }

  function updateCoalitionHemicycle(chosenSet) {
    if (!wsState.coalitionHemiBox || !wsState.lastHemicycleData) return;
    if (wsState.isPresidential) {
      if (wsState.coalitionHemiCard) wsState.coalitionHemiCard.card.hidden = true;
      return;
    }
    const { parties, total, majority } = wsState.lastHemicycleData;
    const active = (parties || []).filter((p) => (p.seats || 0) > 0);
    if (!active.length) {
      if (wsState.coalitionHemiCard) wsState.coalitionHemiCard.card.hidden = true;
      return;
    }
    if (wsState.coalitionHemiCard) wsState.coalitionHemiCard.card.hidden = false;
    const selSeats = chosenSet
      ? active.filter((p) => chosenSet.has(p.id)).reduce((a, p) => a + (p.seats || 0), 0)
      : 0;
    ES.hemicycle(wsState.coalitionHemiBox, active, {
      total,
      majority,
      centerLabel: chosenSet ? `${selSeats} / ${total}` : `${total}`,
      subtitle: `Majority: ${majority}`,
      showSpectrum: false,
      _internalPreview: true,
    });
    if (chosenSet && selSeats > 0 && chosenSet.size < active.length) {
      const svg = wsState.coalitionHemiBox.querySelector('svg.hemicycle');
      if (svg) {
        svg.classList.add('has-coalition');
        svg.querySelectorAll('circle[data-party]').forEach((c) => {
          c.classList.toggle('coal-on', chosenSet.has(c.getAttribute('data-party')));
        });
      }
    }
  }

  const workspace = (ES.workspace = {
    TABS: VIEW_TABS,

    buildDropdown() {
      const ddRoot = el('div', { class: 'view-dropdown' });
      const ddBtnIcon = el('span', { class: 'view-dd-icon', text: '🏛️' });
      const ddBtnLabel = el('span', { class: 'view-dd-label', text: 'Parliamentary seats' });
      const ddBtnBadge = el('span', { class: 'view-dd-badge', text: '' });
      const ddChevron = el('span', { class: 'view-dd-chevron', text: '▾' });

      const trigger = el(
        'button',
        {
          type: 'button',
          class: 'view-dd-btn',
          'aria-haspopup': 'listbox',
          'aria-expanded': 'false',
          title: 'Choose simulator view',
        },
        [
          el('span', { class: 'view-dd-kicker', text: 'View' }),
          ddBtnIcon,
          ddBtnLabel,
          ddBtnBadge,
          ddChevron,
        ]
      );

      const menu = el('div', { class: 'view-dd-menu', role: 'listbox', hidden: true });

      function closeMenu() {
        menu.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        ddRoot.classList.remove('open');
      }
      function toggleMenu() {
        ES.sfx.click(540);
        const willOpen = menu.hidden;
        if (willOpen) {
          workspace.refreshDropdownMenu();
          menu.hidden = false;
          trigger.setAttribute('aria-expanded', 'true');
          ddRoot.classList.add('open');
        } else {
          closeMenu();
        }
      }

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
      });

      document.addEventListener('click', (e) => {
        if (!menu.hidden && !ddRoot.contains(e.target)) closeMenu();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) closeMenu();
      });

      ddRoot.appendChild(trigger);
      ddRoot.appendChild(menu);

      wsState.ddRoot = ddRoot;
      wsState.ddBtnIcon = ddBtnIcon;
      wsState.ddBtnLabel = ddBtnLabel;
      wsState.ddBtnBadge = ddBtnBadge;
      wsState.ddMenu = menu;
      this.syncDropdownButton();
      return ddRoot;
    },

    getBadgeForTab(tabId) {
      const cid = ES.activeCountryId || 'hungary';
      const nBlocs = blocs.getDisplayBlocs(cid).length;
      if (tabId === 'seats') {
        if (wsState.isPresidential) {
          if (wsState.presMeta && wsState.presMeta.badge) return wsState.presMeta.badge;
          if (wsState.lastHemicycleData && wsState.lastHemicycleData.unit === 'EV') {
            return `${wsState.lastHemicycleData.total} EV`;
          }
          return 'Map';
        }
        if (wsState.lastHemicycleData) {
          return nBlocs > 0
            ? `${wsState.lastHemicycleData.total} seats · ${nBlocs} bloc${nBlocs > 1 ? 's' : ''}`
            : `${wsState.lastHemicycleData.total} seats`;
        }
      }
      if (tabId === 'sim') {
        return nBlocs > 0 ? `${nBlocs} bloc${nBlocs > 1 ? 's' : ''}` : 'Interactive';
      }
      if (tabId === 'results' && wsState.lastResultsRows) {
        return nBlocs > 0
          ? `${nBlocs} bloc${nBlocs > 1 ? 's' : ''} · ${wsState.lastResultsRows.length} entries`
          : `${wsState.lastResultsRows.length} entries`;
      }
      if (tabId === 'coalition' && activeCoalitionCtx && activeCoalitionCtx.countryId === cid) {
        if (wsState.isPresidential) {
          return `${activeCoalitionCtx.coalitionParties.length} in admin`;
        }
        const s = activeCoalitionCtx.coalitionParties.reduce((a, p) => a + (p.seats || 0), 0);
        return activeCoalitionCtx.total ? `${s} / ${activeCoalitionCtx.total}` : `${activeCoalitionCtx.coalitionParties.length} parties`;
      }
      if (tabId === 'cabinet') {
        const st = cabinet.getState(cid);
        return `${st.ministries.length} posts`;
      }
      return '';
    },

    syncDropdownButton() {
      const rawCur = VIEW_TABS.find((t) => t.id === wsState.activeTab) || VIEW_TABS[0];
      const cur = getTabMeta(rawCur);
      if (wsState.ddBtnIcon) wsState.ddBtnIcon.textContent = cur.icon;
      if (wsState.ddBtnLabel) wsState.ddBtnLabel.textContent = cur.label;
      this.refreshDropdownBadge();
    },

    refreshDropdownBadge() {
      if (!wsState.ddBtnBadge) return;
      const b = this.getBadgeForTab(wsState.activeTab);
      wsState.ddBtnBadge.textContent = b;
      wsState.ddBtnBadge.hidden = !b;
    },

    refreshDropdownMenu() {
      if (!wsState.ddMenu) return;
      wsState.ddMenu.innerHTML = '';
      VIEW_TABS.forEach((rawTab) => {
        const t = getTabMeta(rawTab);
        const isAct = t.id === wsState.activeTab;
        const badgeTxt = this.getBadgeForTab(t.id);
        const opt = el(
          'button',
          {
            type: 'button',
            role: 'option',
            'aria-selected': isAct ? 'true' : 'false',
            class: 'view-dd-option' + (isAct ? ' active' : ''),
            onclick: () => {
              ES.sfx.click(580);
              wsState.ddMenu.hidden = true;
              wsState.ddRoot.classList.remove('open');
              this.setTab(t.id);
            },
          },
          [
            el('span', { class: 'view-dd-opt-icon', text: t.icon }),
            el('span', { class: 'view-dd-opt-text' }, [
              el('span', { class: 'view-dd-opt-title' }, [
                el('span', { text: t.label }),
                badgeTxt ? el('span', { class: 'view-dd-opt-badge', text: badgeTxt }) : null,
              ]),
              el('span', { class: 'view-dd-opt-desc', text: t.desc }),
            ]),
            el('span', { class: 'view-dd-opt-check', text: isAct ? '✓' : '' }),
          ]
        );
        wsState.ddMenu.appendChild(opt);
      });
    },

    setTab(tabId) {
      const valid = VIEW_TABS.find((t) => t.id === tabId) ? tabId : 'seats';
      wsState.activeTab = valid;
      if (wsState.wrap) wsState.wrap.dataset.activeTab = valid;
      this.syncDropdownButton();
      if (valid === 'cabinet' && wsState.cabinetStage) {
        cabinet.render(wsState.cabinetStage);
      }
      if (valid === 'coalition' && activeCoalitionCtx) {
        updateCoalitionHemicycle(new Set(activeCoalitionCtx.coalitionParties.map((p) => p.id)));
      }
    },

    /**
     * Activate map-first Presidential / Executive mode (hides parliamentary seat hemicycles,
     * switches the main view tab to "Presidential map", and displays the electoral map directly).
     */
    setPresidentialProjection(opts = {}) {
      const {
        candidates = [],
        total = 100,
        majority = 50,
        unit = '%',
        badge = '',
        mapLabel = 'Presidential map',
        mapDesc = 'Interactive electoral map, candidate scoreboard & victory threshold',
      } = opts;

      wsState.isPresidential = true;
      wsState.presMeta = { unit, badge, mapLabel, mapDesc };
      if (wsState.wrap) wsState.wrap.classList.add('is-presidential');
      if (wsState.coalitionHemiCard) wsState.coalitionHemiCard.card.hidden = true;

      const normalized = (candidates || []).map((c) => ({
        ...c,
        seats: c.seats !== undefined ? c.seats : Math.round((+c.votes || 0) * 10) / 10,
      }));
      wsState.lastHemicycleData = {
        parties: clone(normalized),
        total,
        majority,
        unit,
        isPresidential: true,
      };
      updateSimPreviewBanner();
      this.syncDropdownButton();

      const cid = ES.activeCountryId || 'hungary';
      if (blocCtx[cid] && blocCtx[cid].hostEl && !blocCtx[cid].hostEl.contains(document.activeElement)) {
        blocs.renderCard(cid);
      }

      const active = normalized.filter((p) => (p.seats || 0) > 0 || (p.votes || 0) > 0);
      setTimeout(() => {
        organizeDom();
        if (!wsState.hasStandaloneResultsCard && wsState.extraResultsHost && !wsState.lastResultsRows && active.length) {
          wsState.extraResultsHost.innerHTML = '';
          const c = ES.ui.card('📊 Presidential Election Breakdown');
          const cols = [];
          if (active.some((x) => x.votes !== undefined)) {
            cols.push({ key: 'votes', label: 'Vote Share %', fmt: (v) => (v === undefined ? '–' : `<b>${fmt(v, 2)}%</b>`) });
          }
          if (unit !== '%') {
            cols.push({
              key: 'seats',
              label: unit === 'EV' ? `Electoral Votes (${total})` : `${unit} (${total})`,
              fmt: (v) => `<b>${v}</b> <span class="muted small">(${fmt(((+v || 0) / Math.max(1, total)) * 100, 1)}%)</span>`,
            });
          }
          c.body.appendChild(
            ES.renderStructuredResults(
              active.slice().sort((a, b) => (b.seats || 0) - (a.seats || 0) || (b.votes || 0) - (a.votes || 0)),
              { nameLabel: 'Candidate & Party', columns: cols }
            )
          );
          wsState.extraResultsHost.appendChild(c.card);
          wsState.extraResultsHost.hidden = false;
        }
      }, 0);
    },

    mountCountry(app, countryModule) {
      const isNewCountry = wsState.countryId !== countryModule.id;
      wsState.countryId = countryModule.id;
      if (isNewCountry) wsState.activeTab = 'seats';
      wsState.isPresidential = false;
      wsState.presMeta = null;
      wsState.lastHemicycleData = null;
      wsState.lastResultsRows = null;
      wsState.hasModuleCoalition = false;
      wsState.hasStandaloneResultsCard = false;

      const wrap = el('div', { class: 'es-workspace', 'data-active-tab': wsState.activeTab });
      const simBanner = el('div', { class: 'sim-preview-banner card' });
      const moduleRoot = el('div', { class: 'country-body' });
      const extraResultsHost = el('div', { class: 'extra-results-stage', hidden: true });

      const coalitionHemiCard = ES.ui.card('🏛️ Governing Coalition vs. Opposition Seats', 'coal-hemi-card');
      const coalitionHemiBox = el('div', { class: 'coal-hemi-box' });
      coalitionHemiCard.body.appendChild(coalitionHemiBox);
      const coalitionStudioHost = el('div', { class: 'coal-studio-host' });
      const coalitionStage = el('div', { class: 'coalition-stage' }, [coalitionHemiCard.card, coalitionStudioHost]);

      const cabinetStage = el('div', { class: 'cabinet-stage' });

      wrap.appendChild(simBanner);
      wrap.appendChild(moduleRoot);
      wrap.appendChild(extraResultsHost);
      wrap.appendChild(coalitionStage);
      wrap.appendChild(cabinetStage);
      app.appendChild(wrap);

      wsState.wrap = wrap;
      wsState.simBanner = simBanner;
      wsState.moduleRoot = moduleRoot;
      wsState.extraResultsHost = extraResultsHost;
      wsState.coalitionStage = coalitionStage;
      wsState.coalitionHemiCard = coalitionHemiCard;
      wsState.coalitionHemiBox = coalitionHemiBox;
      wsState.coalitionStudioHost = coalitionStudioHost;
      wsState.cabinetStage = cabinetStage;

      // Observe moduleRoot for internal re-renders (year switches, mode switches, presets)
      let scheduled = false;
      const scheduleOrganize = () => {
        if (scheduled) return;
        scheduled = true;
        Promise.resolve().then(() => {
          scheduled = false;
          organizeDom();
        });
      };
      const obs = new MutationObserver((muts) => {
        for (const m of muts) {
          if (m.target === moduleRoot || m.target.classList.contains('col') || m.target.classList.contains('layout')) {
            wsState.hasModuleCoalition = wsState.hasModuleCoalition && !!wsState.coalitionStudioHost.childElementCount;
            scheduleOrganize();
            break;
          }
        }
      });
      obs.observe(moduleRoot, { childList: true, subtree: true });

      this.syncDropdownButton();
      return {
        moduleRoot,
        afterRender: () => {
          organizeDom();
          if (wsState.activeTab === 'cabinet') cabinet.render(cabinetStage);
        },
      };
    },

    onCardCreated(cardObj, title) {
      if (cardObj && cardObj.card && title) {
        if (cardObj.card.classList.contains('coal-hemi-card') || cardObj.card.classList.contains('cabinet-summary-card')) return;
        classifyCardByTitle(cardObj.card, title);
      }
    },

    onHemicycleRendered(container, parties, opts) {
      if (opts && opts._internalPreview) return;
      if (!wsState.moduleRoot || !wsState.moduleRoot.contains(container)) return;
      wsState.isPresidential = false;
      wsState.presMeta = null;
      if (wsState.wrap) wsState.wrap.classList.remove('is-presidential');
      const active = (parties || []).filter((p) => (p.seats || 0) > 0);
      const total = opts.total || active.reduce((a, p) => a + (p.seats || 0), 0);
      const majority = opts.majority || Math.floor(total / 2) + 1;
      wsState.lastHemicycleData = { parties: clone(parties || []), total, majority };
      updateSimPreviewBanner();
      this.syncDropdownButton();
      const cid = ES.activeCountryId || 'hungary';
      if (blocCtx[cid] && blocCtx[cid].hostEl && !blocCtx[cid].hostEl.contains(document.activeElement)) {
        blocs.renderCard(cid);
      }

      // If no standalone results table exists, populate extraResultsHost!
      setTimeout(() => {
        if (!wsState.hasStandaloneResultsCard && wsState.extraResultsHost && !wsState.lastResultsRows && active.length) {
          wsState.extraResultsHost.innerHTML = '';
          const c = ES.ui.card('📊 Detailed Seat & Vote Breakdown');
          c.body.appendChild(
            ES.renderStructuredResults(
              active.slice().sort((a, b) => (b.seats || 0) - (a.seats || 0)),
              {
                nameLabel: 'Party / Candidate',
                columns: [
                  ...(active.some((x) => x.votes !== undefined)
                    ? [{ key: 'votes', label: 'Vote %', fmt: (v) => (v === undefined ? '–' : fmt(v, 1) + '%') }]
                    : []),
                  {
                    key: 'seats',
                    label: total === 538 ? 'Electoral Votes (538)' : `Seats (${total})`,
                    fmt: (v) => `<b>${v}</b> <span class="muted small">(${fmt(((+v || 0) / Math.max(1, total)) * 100, 1)}%)</span>`,
                  },
                ],
              }
            )
          );
          wsState.extraResultsHost.appendChild(c.card);
          wsState.extraResultsHost.hidden = false;
        }
      }, 0);
    },

    onResultsTableCreated(rows, opts, domEl) {
      wsState.lastResultsRows = rows;
      // Mirror into extraResultsHost when resultsTable was embedded inside a seats/pres-hero card
      setTimeout(() => {
        if (!wsState.moduleRoot || !domEl.isConnected) return;
        const parentCard = domEl.closest('.card');
        if (
          parentCard &&
          (parentCard.querySelector('svg.hemicycle') || parentCard.dataset.esRole === 'pres-hero') &&
          wsState.extraResultsHost
        ) {
          domEl.classList.add('es-portal-hidden');
          wsState.extraResultsHost.innerHTML = '';
          const h3 = parentCard.querySelector('.card-head h3');
          const c = ES.ui.card((h3 ? h3.textContent.split('–')[0].trim() : 'Election') + ' – Detailed Results Breakdown');
          c.body.appendChild(ES.renderStructuredResults(rows, opts));
          wsState.extraResultsHost.appendChild(c.card);
          wsState.extraResultsHost.hidden = false;
        }
        this.refreshDropdownBadge();
      }, 0);
    },

    onSlidersCreated(parties, values, opts, rootEl) {
      setTimeout(() => {
        if (!wsState.moduleRoot || !wsState.moduleRoot.contains(rootEl)) return;
        // Bind Electoral Coalitions to the primary party vote slider card
        const card = rootEl.closest('.card');
        if (!card || parties.length < 2) return;
        // Avoid binding secondary sub-sliders if a main national slider already bound on the same pass, unless Budapest Assembly list
        const h3 = card.querySelector('.card-head h3');
        const title = h3 ? h3.textContent.toLowerCase() : '';
        if (title.includes('lord mayor') && ES.activeCountryId === 'budapest') return;
        blocs.bindContext({
          countryId: ES.activeCountryId,
          parties,
          values,
          onChange: () => opts.onChange && opts.onChange(values),
          sliderCard: card,
        });
      }, 0);
    },

    mountCoalitionStudio(studioEl, opts = {}) {
      if (!opts._isFallback) {
        wsState.hasModuleCoalition = true;
        if (wsState.coalitionStudioHost) {
          wsState.coalitionStudioHost.innerHTML = '';
          wsState.coalitionStudioHost.appendChild(studioEl);
        }
        // Return lightweight hidden placeholder so caller's appendChild succeeds cleanly
        const ph = el('span', { class: 'es-portal-hidden', hidden: true });
        return ph;
      }
      return studioEl;
    },

    onCoalitionUpdated({ parties, selectedParties, chosenSet, total, majority }) {
      const cid = ES.activeCountryId || 'hungary';
      activeCoalitionCtx = {
        countryId: cid,
        allParties: parties,
        coalitionParties: selectedParties,
        total,
        majority,
      };
      updateCoalitionHemicycle(chosenSet);
      this.refreshDropdownBadge();
      if (wsState.activeTab === 'cabinet' && wsState.cabinetStage) {
        cabinet.render(wsState.cabinetStage);
      }
    },
  });
})();
