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
  const COUNTRY_BLOC_PRESETS = {
    hungary: [
      { name: 'United Opposition Pact', members: ['TISZA', 'DK', 'MKKP', 'MOMENTUM', 'MSZP', 'JOBBIK', 'LMP'], discipline: 0.94 },
      { name: 'Democratic Left–Liberal Bloc', members: ['MSZP', 'SZDSZ', 'DK', 'LMP', 'MOMENTUM'], discipline: 0.96 },
      { name: 'National Right Pact', members: ['FIDESZ', 'KDNP', 'MDF', 'FKGP', 'MIHAZANK'], discipline: 0.95 },
      { name: '1990 Christian-Conservative Bloc', members: ['MDF', 'FKGP', 'KDNP'], discipline: 0.94 },
    ],
    budapest: [
      { name: 'Progressive City Pact', members: ['dk', 'mkkp', 'tisza'], discipline: 0.94 },
      { name: 'Urban Reform Alliance', members: ['tisza', 'vitezy_list', 'mkkp'], discipline: 0.95 },
      { name: 'Mayoral Joint Front (Karácsony + Vitézy)', members: ['karacsony', 'vitezy'], discipline: 0.90 },
    ],
    eu: [
      { name: 'Pro-EU Centrist Alliance', members: ['EPP', 'SD', 'RENEW'], discipline: 0.95 },
      { name: 'Progressive Green–Left Bloc', members: ['SD', 'GREENS', 'LEFT'], discipline: 0.95 },
      { name: 'Sovereigntist & National Right Bloc', members: ['ECR', 'PFE', 'ESN'], discipline: 0.94 },
    ],
    germany: [
      { name: 'CDU/CSU Joint National List', members: ['CDU', 'CSU'], discipline: 0.99 },
      { name: 'Red–Green Alliance (SPD + Grüne)', members: ['SPD', 'GRUNE'], discipline: 0.95 },
      { name: 'Left Front (Die Linke + BSW)', members: ['LINKE', 'BSW'], discipline: 0.92 },
      { name: 'Bourgeois Centre-Right Pact (CDU + CSU + FDP + FW)', members: ['CDU', 'CSU', 'FDP', 'FW'], discipline: 0.93 },
    ],
    france: [
      { name: 'Nouveau Front Populaire (Left Bloc)', members: ['lfi', 'ps', 'eco', 'pcf', 'melenchon', 'glucksmann', 'tondelier', 'roussel'], discipline: 0.94 },
      { name: 'Ensemble (Presidential Centre Bloc)', members: ['ren', 'hor', 'modem', 'philippe', 'attal'], discipline: 0.95 },
      { name: 'Union des Droites (RN + UDR + Reconquête)', members: ['rn', 'udr', 'rec', 'zemmour', 'nda'], discipline: 0.94 },
      { name: 'Republican Right–Centre Pact', members: ['lr', 'hor', 'ren', 'retailleau', 'philippe'], discipline: 0.92 },
    ],
    uk: [
      { name: 'Progressive Alliance (Lab + Lib Dem + Green)', members: ['lab', 'ld', 'green'], discipline: 0.93 },
      { name: 'Unite the Right Pact (Conservative + Reform UK)', members: ['con', 'ref'], discipline: 0.94 },
      { name: 'Celtic & Progressive Pact (SNP + Plaid + Green)', members: ['snp', 'pc', 'green'], discipline: 0.95 },
      { name: 'NI Unionist Pact (DUP + UUP + TUV)', members: ['dup', 'uup', 'tuv'], discipline: 0.95 },
    ],
    usa: [
      { name: 'Progressive–Independent Fusion', members: ['D', 'I', 'MAMDANI'], discipline: 0.95 },
      { name: 'NYC Anti-Mamdani Fusion Ticket', members: ['CUOMO', 'SLIWA', 'ADAMS'], discipline: 0.90 },
    ],
    canada: [
      { name: 'Progressive Stand-Down Pact (Liberal + NDP + Green)', members: ['LPC', 'NDP', 'GPC'], discipline: 0.93 },
      { name: 'United Right Pact (Conservative + PPC)', members: ['CPC', 'PPC'], discipline: 0.94 },
    ],
    denmark: [
      { name: 'Rød Blok (Red–Green Electoral Alliance)', members: ['A', 'SF', 'O_RED', 'ALT', 'B'], discipline: 0.96 },
      { name: 'Blå Blok (Liberal–Conservative Pact)', members: ['V', 'I', 'C', 'AE', 'O_DPP', 'H'], discipline: 0.95 },
      { name: 'SVM Centrist Pact', members: ['A', 'V', 'M'], discipline: 0.94 },
    ],
    italy: [
      { name: 'Campo Largo (Full Progressive Alliance)', members: ['PD', 'M5S', 'AVS', 'PE'], discipline: 0.94 },
      { name: 'Terzo Polo + +Europa Liberal List', members: ['AZIV', 'PE'], discipline: 0.96 },
      { name: 'Centrodestra Unito Joint List', members: ['FDI', 'LEGA', 'FI', 'NM'], discipline: 0.97 },
    ],
    spain: [
      { name: 'Frente Amplio de Izquierdas (PSOE + Sumar + Podemos)', members: ['PSOE', 'SUMAR', 'PODEMOS'], discipline: 0.95 },
      { name: 'España Suma (PP + Vox Joint Lists)', members: ['PP', 'VOX'], discipline: 0.94 },
      { name: 'Plurinational Left Pact (ERC + Bildu + BNG)', members: ['ERC', 'BILDU', 'BNG'], discipline: 0.97 },
    ],
    israel: [
      { name: 'Centrist–Zionist Joint List (Yashar + Yesh Atid + Blue & White)', members: ['YASHAR', 'YA', 'NU'], discipline: 0.96 },
      { name: 'Joint Arab List (Hadash + Ra\'am + Balad)', members: ['HADASH', 'RAAM', 'BALAD'], discipline: 0.96 },
      { name: 'National–Religious Bloc (Likud + RZ + Otzma)', members: ['LIKUD', 'RZ', 'OY'], discipline: 0.97 },
      { name: 'Haredi Torah Bloc (Shas + UTJ)', members: ['SHAS', 'UTJ'], discipline: 0.99 },
    ],
    poland: [
      { name: 'October 15 Democratic Joint List (KO + TD + Lewica)', members: ['KO', 'TD', 'LEWICA', 'TRZASKOWSKI', 'HOLOWNIA', 'BIEJAT'], discipline: 0.95 },
      { name: 'National Right Pact (PiS + Konfederacja)', members: ['PIS', 'KONF', 'NAWROCKI', 'MENTZEN'], discipline: 0.92 },
      { name: 'United Left (Lewica + Razem)', members: ['LEWICA', 'BIEJAT', 'ZANDBERG'], discipline: 0.96 },
    ],
    ukraine: [
      { name: 'Pro-European Reform Pact (SN + Holos + PES)', members: ['SN', 'HOLOS', 'PES', 'ZELENSKY', 'POROSHENKO'], discipline: 0.93 },
      { name: 'National Democratic Bloc (PES + Batkivshchyna + Holos)', members: ['PES', 'BAT', 'HOLOS', 'POROSHENKO', 'TYMOSHENKO'], discipline: 0.92 },
    ],
    russia: [
      { name: 'Democratic Liberal Pact (Yabloko + SPS)', members: ['YABLOKO', 'SPS', 'YAVLINSKY', 'MITROKHIN', 'NAVALNY'], discipline: 0.95 },
      { name: 'Left–Patriotic Front (KPRF + Rodina)', members: ['KPRF', 'RODINA', 'ZYUGANOV', 'MELNIKOV'], discipline: 0.94 },
    ],
  };

  const blocStore = {}; // scopeKey -> [{ id, name, members, discipline, enabled }]
  const blocCtx = {};   // countryId -> { scopeKey, parties, values, onChange, hostEl }

  function getScopeKey(cid, parties) {
    const c = cid || ES.activeCountryId || 'hungary';
    const sig = (parties || []).map((p) => p.id).filter(Boolean).slice(0, 6).join(',');
    return sig ? `${c}::${sig}` : (blocCtx[c] ? blocCtx[c].scopeKey : c);
  }

  const blocs = (ES.blocs = {
    getList(cid, parties) {
      const c = cid || ES.activeCountryId || 'hungary';
      const key = parties ? getScopeKey(c, parties) : (blocCtx[c] ? blocCtx[c].scopeKey : c);
      if (!blocStore[key]) blocStore[key] = [];
      return blocStore[key];
    },

    getActive(cid, keySet) {
      const list = this.getList(cid);
      return list
        .filter((b) => b.enabled && Array.isArray(b.members) && b.members.length >= 2)
        .map((b) => {
          const present = keySet ? b.members.filter((m) => keySet.has(m)) : b.members.slice();
          return { ...b, present };
        })
        .filter((b) => b.present.length >= 2);
    },

    blocForParty(pid, cid) {
      if (!pid) return null;
      const list = this.getList(cid);
      return list.find((b) => b.enabled && b.members.length >= 2 && b.members.includes(pid)) || null;
    },

    addBloc(cid, name, members, discipline = 0.95) {
      const c = cid || ES.activeCountryId || 'hungary';
      const list = this.getList(c);
      const cleanMembers = Array.from(new Set(members)).filter(Boolean);
      if (cleanMembers.length < 2) return null;
      // Remove selected parties from any existing bloc so a party is only in one bloc at a time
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
      const entry = {
        id: 'bloc_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        name: autoName,
        members: cleanMembers,
        discipline: Math.max(0.7, Math.min(1, +discipline || 0.95)),
        enabled: true,
      };
      list.push(entry);
      this.notify(c);
      return entry;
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
        this.renderCard(c);
        if (typeof ctx.onChange === 'function') ctx.onChange();
      }
    },

    /**
     * Pool member votes into each active bloc's lead party.
     * Returns { votes, activeBlocs, leadMap } without mutating voteObj.
     */
    poolVotes(voteObj, cid) {
      const out = { ...voteObj };
      if (!voteObj || typeof voteObj !== 'object') return { votes: out, activeBlocs: [], leadMap: {} };
      const keys = new Set(Object.keys(voteObj));
      const activeBlocs = this.getActive(cid, keys);
      if (!activeBlocs.length) return { votes: out, activeBlocs: [], leadMap: {} };

      const leadMap = {};
      activeBlocs.forEach((b) => {
        // Lead party is the member with highest vote in voteObj (tie-broken by b.present order)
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
     * Check whether party `pid` clears an electoral threshold when active blocs are accounted for.
     * `tiers` can be a number (e.g. 5.0) or array for multi-party joint lists (e.g. [5, 10, 15] in Hungary or [5, 8] in Poland).
     */
    qualifies(pid, rawVotePctObj, baseThreshold, tiers, cid) {
      const keys = new Set(Object.keys(rawVotePctObj || {}));
      const activeBlocs = this.getActive(cid, keys);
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
     * Split pooled seats won by bloc lead parties back across bloc members proportionally.
     */
    splitSeats(allocObj, rawWeightObj, cid) {
      const out = { ...allocObj };
      if (!allocObj || !rawWeightObj) return out;
      const keys = new Set([...Object.keys(allocObj), ...Object.keys(rawWeightObj)]);
      const activeBlocs = this.getActive(cid, keys);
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
     * Pools allied parties' local shares and deterministically nominates a bloc partner
     * proportional to local vote strength.
     */
    argmax(localObj, seedIdx = 0, cid) {
      if (!localObj) return null;
      const { votes: pooled, leadMap } = this.poolVotes(localObj, cid);
      const winKey = ES.util.argmax(pooled);
      if (!winKey || !leadMap[winKey]) return winKey;
      const info = leadMap[winKey];
      const members = info.members;
      let tot = 0;
      members.forEach((m) => (tot += Math.max(0, +localObj[m] || 0)));
      if (tot <= 0) return info.lead;
      // Deterministic golden-ratio roll across constituencies so partners split seats cleanly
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

      hostEl.innerHTML = '';
      const activeCount = list.filter((b) => b.enabled && b.members.filter((m) => pIds.has(m)).length >= 2).length;

      const headRight = activeCount
        ? el('div', { class: 'row', style: { gap: '6px' } }, [
            el('span', { class: 'badge', text: `${activeCount} active bloc${activeCount > 1 ? 's' : ''}` }),
            el('button', {
              class: 'btn btn-xs',
              text: 'Clear All',
              onclick: () => {
                ES.sfx.click(480);
                this.clearAll(c);
              },
            }),
          ])
        : el('span', { class: 'badge out', text: 'Parties running separately' });

      hostEl.appendChild(
        el('header', { class: 'card-head' }, [
          el('h3', { text: '🔗 Electoral Coalitions & Joint Blocs' }),
          headRight,
        ])
      );

      const body = el('div', { class: 'card-body bloc-card-body' });
      body.appendChild(
        el('p', {
          class: 'muted small',
          style: { margin: '0 0 10px' },
          text: 'Combine 2 or more parties into a pre-election alliance (joint list & unified constituency candidates, like blocs in France).',
        })
      );

      // 1. Country-tailored 1-click presets matching at least 2 parties in the active scenario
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
              text: '+ ' + pr.name,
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
                  this.addBloc(c, pr.name, pr.validMembers, pr.discipline);
                }
              },
            })
          );
        });
        body.appendChild(prRow);
      }

      // 2. Active Blocs list
      if (list.length > 0) {
        const activeWrap = el('div', { class: 'bloc-active-list' });
        list.forEach((b) => {
          const valid = b.members.filter((m) => pIds.has(m));
          if (valid.length < 2) return;
          const rawCombined = valid.reduce((acc, m) => acc + (+values[m] || 0), 0);
          const effCombined = valid.reduce((acc, m, idx) => acc + (+values[m] || 0) * (idx === 0 ? 1 : b.discipline), 0);
          const discLabel = el('span', { class: 'bloc-disc-val', text: `${Math.round(b.discipline * 100)}%` });

          const discSlider = el('input', {
            type: 'range',
            min: 70,
            max: 100,
            step: 1,
            value: Math.round(b.discipline * 100),
            style: { '--c': (pMap[valid[0]] && pMap[valid[0]].color) || 'var(--accent)' },
            oninput: (e) => {
              b.discipline = (+e.target.value || 95) / 100;
              discLabel.textContent = `${Math.round(b.discipline * 100)}%`;
              if (typeof ctx.onChange === 'function') ctx.onChange();
            },
          });

          activeWrap.appendChild(
            el('div', { class: 'bloc-item' + (b.enabled ? '' : ' off') }, [
              el('div', { class: 'bloc-item-top' }, [
                el('label', { class: 'check bloc-item-title' }, [
                  el('input', {
                    type: 'checkbox',
                    checked: b.enabled,
                    onchange: (e) => {
                      b.enabled = e.target.checked;
                      this.notify(c);
                    },
                  }),
                  el('span', { text: b.name }),
                ]),
                el('div', { class: 'row', style: { gap: '6px' } }, [
                  el('span', {
                    class: 'bloc-pct-pill',
                    title: `Raw sum: ${fmt(rawCombined, 1)}% · Effective disciplined vote: ${fmt(effCombined, 1)}%`,
                    text: `${fmt(effCombined, 1)}% joint`,
                  }),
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
              el(
                'div',
                { class: 'bloc-members-row' },
                valid.map((m) => {
                  const mp = pMap[m];
                  return el('span', { class: 'bloc-member-pill' }, [
                    ES.partyLogo(mp, { size: 'sm', countryId: c }),
                    el('span', { text: `${mp.short || mp.name} (${fmt(values[m] || 0, 1)}%)` }),
                  ]);
                })
              ),
              el('div', { class: 'bloc-disc-row' }, [
                el('span', { class: 'muted small', text: 'Voter transfer discipline:' }),
                discSlider,
                discLabel,
              ]),
            ])
          );
        });
        body.appendChild(activeWrap);
      }

      // 3. Interactive Custom Bloc Builder (pick 2+ parties -> Form Electoral Bloc)
      const selected = new Set();
      const customBox = el('details', { class: 'bloc-custom-details' });
      customBox.appendChild(
        el('summary', { class: 'bloc-custom-summary', text: '➕ Create a Custom Multi-Party Electoral Coalition' })
      );
      const customInner = el('div', { class: 'bloc-custom-inner' });
      const chipsWrap = el('div', { class: 'bloc-party-picker' });
      const nameInput = el('input', {
        type: 'text',
        class: 'codex-input',
        placeholder: 'Alliance name (optional, e.g. United Reform Bloc)',
        style: { flex: '1', minWidth: '180px' },
      });
      const createBtn = el('button', {
        class: 'btn btn-primary btn-xs',
        type: 'button',
        text: 'Form Electoral Bloc (0 selected)',
        disabled: true,
      });

      function syncBtn() {
        createBtn.textContent =
          selected.size >= 2 ? `Form Electoral Bloc (${selected.size} parties)` : `Select at least 2 parties (${selected.size}/2)`;
        createBtn.disabled = selected.size < 2;
      }

      parties.forEach((p) => {
        if (!p.id || p.id === 'IND' || p.id === 'other' || p.id === 'NI' || p.id === 'speaker') return;
        const chip = el(
          'button',
          {
            type: 'button',
            class: 'bloc-pick-chip',
            style: { '--c': p.color },
            onclick: () => {
              ES.sfx.click(540);
              if (selected.has(p.id)) selected.delete(p.id);
              else selected.add(p.id);
              chip.classList.toggle('on', selected.has(p.id));
              syncBtn();
            },
          },
          [ES.partyLogo(p, { size: 'sm', countryId: c }), el('span', { text: p.short || p.name })]
        );
        chipsWrap.appendChild(chip);
      });

      createBtn.addEventListener('click', () => {
        if (selected.size < 2) return;
        ES.sfx.fanfare();
        this.addBloc(c, nameInput.value, Array.from(selected), 0.95);
      });

      customInner.appendChild(chipsWrap);
      customInner.appendChild(el('div', { class: 'row', style: { gap: '8px', marginTop: '8px' } }, [nameInput, createBtn]));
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
  /* 3. Structured Results Table Model (Fixes clipping & visual clutter)   */
  /* --------------------------------------------------------------------- */
  function extractNumeric(val) {
    if (typeof val === 'number') return val;
    if (val === undefined || val === null) return 0;
    const stripped = String(val).replace(/<[^>]*>/g, ' ').trim();
    const m = stripped.match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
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
    const seatCol = cols.find((c) => c.key === 'seats' || /seat|deput|mep|mp|senat|rep|del|knesset|mandat/i.test(c.label));
    const voteCol = cols.find((c) => c.key === 'votes' || /vote|%|list %|r1|ballot/i.test(c.label));

    const seatNums = rows.map((r) => (seatCol ? extractNumeric(r[seatCol.key]) : extractNumeric(r.seats)));
    const voteNums = rows.map((r) => (voteCol ? extractNumeric(r[voteCol.key]) : extractNumeric(r.votes)));
    const totalSeatsSum = seatNums.reduce((a, b) => a + Math.max(0, b), 0);
    const maxSeats = Math.max(1, ...seatNums);
    const maxVotes = Math.max(1, ...voteNums);
    const partiesWithSeats = seatCol ? seatNums.filter((n) => n > 0).length : rows.filter((r) => !r.dim).length;

    // 1. KPI Summary Strip above table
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
            el('div', { class: 'results-kpi-lbl', text: '1st Place / Leading' }),
            el('div', { class: 'results-kpi-main' }, [
              ES.partyLogo(top.r, { size: 'sm', countryId: cid }),
              el('span', { text: top.r.short || top.r.name }),
            ]),
            el('div', { class: 'results-kpi-sub muted', text: subMetric }),
          ])
        );
      }

      if (top && second) {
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
        const maj = Math.floor(totalSeatsSum / 2) + 1;
        kpis.appendChild(
          el('div', { class: 'results-kpi' }, [
            el('div', { class: 'results-kpi-lbl', text: 'Chamber & Majority' }),
            el('div', { class: 'results-kpi-val', text: `${Math.round(totalSeatsSum)} seats` }),
            el('div', { class: 'results-kpi-sub muted', text: `${maj} needed for majority · ${partiesWithSeats} winning seats` }),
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

      const activeBlocs = blocs.getList(cid).filter((b) => b.enabled && b.members.length >= 2);
      if (activeBlocs.length > 0) {
        kpis.appendChild(
          el('div', { class: 'results-kpi' }, [
            el('div', { class: 'results-kpi-lbl', text: 'Electoral Coalitions' }),
            el('div', { class: 'results-kpi-val', text: `${activeBlocs.length} active bloc${activeBlocs.length > 1 ? 's' : ''}` }),
            el('div', { class: 'results-kpi-sub muted', text: activeBlocs.map((b) => b.name).join(' · ') }),
          ])
        );
      }

      outer.appendChild(kpis);
    }

    // 2. Scroll-safe, cleanly structured multi-column table
    const hasAnyIdeology = rows.some((r) => !!ES.getIdeology(r));
    const scrollWrap = el('div', { class: 'results-table-wrap' });
    const t = el('table', { class: 'results results-structured' });

    const headCells = [el('th', { class: 'col-party', text: opts.nameLabel || 'Party & Leader' })];
    if (hasAnyIdeology && opts.compact !== true) {
      headCells.push(el('th', { class: 'col-ideo', text: 'Political Spectrum' }));
    }
    cols.forEach((c) => headCells.push(el('th', { class: 'num', text: c.label })));
    t.appendChild(el('thead', {}, el('tr', {}, headCells)));

    const tb = el('tbody');
    rows.forEach((r, idx) => {
      const ideo = ES.getIdeology(r);
      const badge = ideo ? ES.ideologyBadge(ideo) : null;
      const effId = r.id || (ideo && ideo.id);
      const memberBloc = effId ? blocs.blocForParty(effId, cid) : null;

      const partyCell = el('td', { class: 'col-party' }, [
        el('div', { class: 'res-party-media' }, [
          ES.partyLogo(r, { countryId: cid }),
          el('div', { class: 'res-party-text' }, [
            el('div', { class: 'res-party-title-line' }, [
              el('span', { class: 'rname', text: r.name }),
              memberBloc ? el('span', { class: 'res-bloc-tag', text: '🔗 ' + memberBloc.name }) : null,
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

      tb.appendChild(el('tr', { class: r.dim ? 'dim' : '' }, trCells));
    });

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
      card.dataset.esRole = 'seats';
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
        div.dataset.esRole = 'seats';
      }
    });

    // Refine roles by actual rendered contents inside cards
    let standaloneResults = false;
    root.querySelectorAll('.card').forEach((card) => {
      if (card.classList.contains('bloc-builder-card')) {
        card.dataset.esRole = 'sim-left';
        return;
      }
      const hasHemi = !!card.querySelector('svg.hemicycle');
      const hasSliders = !!card.querySelector('.sliders');
      const hasMap = !!card.querySelector('.map-wrap, .tilegrid, .fr-matrix, .uk-cand-card');
      const hasTable = !!card.querySelector('table.results');

      if (hasHemi) {
        card.dataset.esRole = 'seats';
        // Hide any nested results-model inside a seats card (mirrored to Results tab instead!)
        card.querySelectorAll('.results-model').forEach((rm) => rm.classList.add('es-portal-hidden'));
      } else if (hasTable && !hasMap && !hasSliders) {
        card.dataset.esRole = 'results';
        standaloneResults = true;
      } else if (hasMap) {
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
    const { parties, total, majority } = wsState.lastHemicycleData;
    const active = (parties || []).filter((p) => (p.seats || 0) > 0).sort((a, b) => b.seats - a.seats);
    wsState.simBanner.innerHTML = '';
    if (!active.length || total <= 0) return;

    const cid = ES.activeCountryId || 'hungary';
    const topChips = el(
      'div',
      { class: 'sim-preview-chips' },
      active.slice(0, 7).map((p) =>
        el('span', { class: 'sim-preview-chip', style: { '--c': p.color } }, [
          ES.partyLogo(p, { size: 'sm', countryId: cid }),
          el('strong', { text: p.short || p.name }),
          el('span', { class: 'sim-preview-seats', style: { background: p.color, color: textOn(p.color) }, text: String(p.seats) }),
        ])
      )
    );

    const bar = el('div', { class: 'sim-preview-bar' });
    active.forEach((p) => {
      bar.appendChild(
        el('div', {
          class: 'sim-preview-seg',
          style: { width: `${((p.seats / total) * 100).toFixed(2)}%`, background: p.color },
          title: `${p.name}: ${p.seats} / ${total}`,
        })
      );
    });
    bar.appendChild(el('div', { class: 'majline', style: { left: `${((majority / total) * 100).toFixed(2)}%` } }));

    wsState.simBanner.appendChild(
      el('div', { class: 'sim-preview-head' }, [
        el('div', { class: 'sim-preview-title' }, [
          el('span', { text: '🏛️ Live Seat Projection' }),
          el('span', { class: 'muted small', text: `Majority: ${majority} of ${total}` }),
        ]),
        el('div', { class: 'row', style: { gap: '8px' } }, [
          el('button', {
            type: 'button',
            class: 'btn btn-xs',
            text: 'View Parliamentary Seats →',
            onclick: () => workspace.setTab('seats'),
          }),
          el('button', {
            type: 'button',
            class: 'btn btn-xs',
            text: 'Build Coalition →',
            onclick: () => workspace.setTab('coalition'),
          }),
        ]),
      ])
    );
    wsState.simBanner.appendChild(bar);
    wsState.simBanner.appendChild(topChips);
  }

  function updateCoalitionHemicycle(chosenSet) {
    if (!wsState.coalitionHemiBox || !wsState.lastHemicycleData) return;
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
      subtitle: `Majority threshold: ${majority} seats`,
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
      if (tabId === 'seats' && wsState.lastHemicycleData) {
        return `${wsState.lastHemicycleData.total} seats`;
      }
      if (tabId === 'sim') {
        const n = blocs.getList(cid).filter((b) => b.enabled && b.members.length >= 2).length;
        return n > 0 ? `${n} bloc${n > 1 ? 's' : ''}` : 'Interactive';
      }
      if (tabId === 'results' && wsState.lastResultsRows) {
        return `${wsState.lastResultsRows.length} entries`;
      }
      if (tabId === 'coalition' && activeCoalitionCtx && activeCoalitionCtx.countryId === cid) {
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
      const cur = VIEW_TABS.find((t) => t.id === wsState.activeTab) || VIEW_TABS[0];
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
      VIEW_TABS.forEach((t) => {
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

    mountCountry(app, countryModule) {
      const isNewCountry = wsState.countryId !== countryModule.id;
      wsState.countryId = countryModule.id;
      if (isNewCountry) wsState.activeTab = 'seats';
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
      const active = (parties || []).filter((p) => (p.seats || 0) > 0);
      const total = opts.total || active.reduce((a, p) => a + (p.seats || 0), 0);
      const majority = opts.majority || Math.floor(total / 2) + 1;
      wsState.lastHemicycleData = { parties: clone(parties || []), total, majority };
      updateSimPreviewBanner();

      // If no standalone results table exists (e.g. USA Presidential EC or France Pres), populate extraResultsHost!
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
      // Mirror into extraResultsHost when resultsTable was embedded inside a hemicycle card (e.g. USA primary/midterm/nyc)
      setTimeout(() => {
        if (!wsState.moduleRoot || !domEl.isConnected) return;
        const parentCard = domEl.closest('.card');
        if (parentCard && parentCard.querySelector('svg.hemicycle') && wsState.extraResultsHost) {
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
