/* =========================================================================
   USA – Multi-Election Sandbox (Map-First Presidential Electoral College,
   50-State Dem & GOP Primaries, 2026 Senate & House Midterms, 2025 NYC Mayor,
   & 74 Real U.S. Politicians Roster)
   ========================================================================= */
(function () {
  'use strict';
  const { el, fmt, normalize } = ES.util;
  const ui = ES.ui;

  const DEM = '#2e6fd8', GOP = '#d8343b', IND = '#d97706', TOSS = '#8a8f99';
  const COLORS = { D: DEM, R: GOP, I: IND, T: TOSS };

  /* --------------------------------------------------------------------- */
  /* Comprehensive Roster of 74 Real U.S. Politicians                      */
  /* --------------------------------------------------------------------- */
  const CANDIDATES = {
    D: [
      // 2028 Contenders & Governors
      { id: 'newsom', short: 'Newsom', name: 'Gavin Newsom', home: 'California', code: 'CA', tag: 'Gov. of California', group: 'Governors & 2028 Contenders', wing: 'Mainstream Liberal', color: '#2563eb' },
      { id: 'harris', short: 'Harris', name: 'Kamala Harris', home: 'California', code: 'CA', tag: '49th Vice President', group: 'Governors & 2028 Contenders', wing: 'Establishment Liberal', color: '#1d4ed8' },
      { id: 'shapiro', short: 'Shapiro', name: 'Josh Shapiro', home: 'Pennsylvania', code: 'PA', tag: 'Gov. of Pennsylvania', group: 'Governors & 2028 Contenders', wing: 'Pragmatic Moderate', color: '#0284c7' },
      { id: 'whitmer', short: 'Whitmer', name: 'Gretchen Whitmer', home: 'Michigan', code: 'MI', tag: 'Gov. of Michigan', group: 'Governors & 2028 Contenders', wing: 'Midwest Moderate', color: '#0369a1' },
      { id: 'beshear', short: 'Beshear', name: 'Andy Beshear', home: 'Kentucky', code: 'KY', tag: 'Gov. of Kentucky', group: 'Governors & 2028 Contenders', wing: 'Centrist Democrat', color: '#0d9488' },
      { id: 'moore', short: 'Moore', name: 'Wes Moore', home: 'Maryland', code: 'MD', tag: 'Gov. of Maryland', group: 'Governors & 2028 Contenders', wing: 'Mainstream Liberal', color: '#0891b2' },
      { id: 'pritzker', short: 'Pritzker', name: 'J.B. Pritzker', home: 'Illinois', code: 'IL', tag: 'Gov. of Illinois', group: 'Governors & 2028 Contenders', wing: 'Progressive-Liberal', color: '#1e40af' },
      { id: 'walz', short: 'Walz', name: 'Tim Walz', home: 'Minnesota', code: 'MN', tag: 'Gov. of Minnesota / 2024 VP Nominee', group: 'Governors & 2028 Contenders', wing: 'Farmer-Labor Liberal', color: '#059669' },
      { id: 'polis', short: 'Polis', name: 'Jared Polis', home: 'Colorado', code: 'CO', tag: 'Gov. of Colorado', group: 'Governors & 2028 Contenders', wing: 'Libertarian-Leaning Dem', color: '#0ea5e9' },
      { id: 'cooper', short: 'Cooper', name: 'Roy Cooper', home: 'North Carolina', code: 'NC', tag: 'Former Gov. of North Carolina', group: 'Governors & 2028 Contenders', wing: 'Southern Moderate', color: '#2563eb' },

      // U.S. Senators, House & Cabinet
      { id: 'buttigieg', short: 'Buttigieg', name: 'Pete Buttigieg', home: 'Michigan', code: 'MI', tag: 'Former Sec. of Transportation', group: 'U.S. Senators, House & Cabinet', wing: 'Pragmatic Liberal', color: '#0284c7' },
      { id: 'aoc', short: 'AOC', name: 'Alexandria Ocasio-Cortez', home: 'New York', code: 'NY', tag: 'U.S. Representative (NY-14)', group: 'U.S. Senators, House & Cabinet', wing: 'Democratic Socialist', color: '#e11d48' },
      { id: 'kelly', short: 'Kelly', name: 'Mark Kelly', home: 'Arizona', code: 'AZ', tag: 'U.S. Senator from Arizona', group: 'U.S. Senators, House & Cabinet', wing: 'Border-State Moderate', color: '#0369a1' },
      { id: 'warnock', short: 'Warnock', name: 'Raphael Warnock', home: 'Georgia', code: 'GA', tag: 'U.S. Senator from Georgia', group: 'U.S. Senators, House & Cabinet', wing: 'Social Gospel Liberal', color: '#1d4ed8' },
      { id: 'ossoff', short: 'Ossoff', name: 'Jon Ossoff', home: 'Georgia', code: 'GA', tag: 'U.S. Senator from Georgia', group: 'U.S. Senators, House & Cabinet', wing: 'Reform Liberal', color: '#2563eb' },
      { id: 'klobuchar', short: 'Klobuchar', name: 'Amy Klobuchar', home: 'Minnesota', code: 'MN', tag: 'U.S. Senator from Minnesota', group: 'U.S. Senators, House & Cabinet', wing: 'Midwest Moderate', color: '#0d9488' },
      { id: 'booker', short: 'Booker', name: 'Cory Booker', home: 'New Jersey', code: 'NJ', tag: 'U.S. Senator from New Jersey', group: 'U.S. Senators, House & Cabinet', wing: 'Mainstream Liberal', color: '#0284c7' },
      { id: 'warren', short: 'Warren', name: 'Elizabeth Warren', home: 'Massachusetts', code: 'MA', tag: 'U.S. Senator from Massachusetts', group: 'U.S. Senators, House & Cabinet', wing: 'Progressive', color: '#059669' },
      { id: 'sanders', short: 'Sanders', name: 'Bernie Sanders', home: 'Vermont', code: 'VT', tag: 'U.S. Senator from Vermont', group: 'U.S. Senators, House & Cabinet', wing: 'Democratic Socialist', color: '#16a34a' },
      { id: 'gallego', short: 'Gallego', name: 'Ruben Gallego', home: 'Arizona', code: 'AZ', tag: 'U.S. Senator from Arizona', group: 'U.S. Senators, House & Cabinet', wing: 'Pragmatic Democrat', color: '#0284c7' },
      { id: 'slotkin', short: 'Slotkin', name: 'Elissa Slotkin', home: 'Michigan', code: 'MI', tag: 'U.S. Senator from Michigan', group: 'U.S. Senators, House & Cabinet', wing: 'National-Security Moderate', color: '#0369a1' },
      { id: 'fetterman', short: 'Fetterman', name: 'John Fetterman', home: 'Pennsylvania', code: 'PA', tag: 'U.S. Senator from Pennsylvania', group: 'U.S. Senators, House & Cabinet', wing: 'Blue-Collar Populist', color: '#0f766e' },
      { id: 'jeffries', short: 'Jeffries', name: 'Hakeem Jeffries', home: 'New York', code: 'NY', tag: 'House Democratic Leader', group: 'U.S. Senators, House & Cabinet', wing: 'Establishment Liberal', color: '#1e40af' },
      { id: 'khanna', short: 'Khanna', name: 'Ro Khanna', home: 'California', code: 'CA', tag: 'U.S. Representative (CA-17)', group: 'U.S. Senators, House & Cabinet', wing: 'Progressive Capitalism', color: '#059669' },

      // Former Presidents & National Figures
      { id: 'biden', short: 'Biden', name: 'Joe Biden', home: 'Delaware', code: 'DE', tag: '46th U.S. President', group: 'Presidents & National Figures', wing: 'Traditional Democrat', color: '#1d4ed8' },
      { id: 'barack_obama', short: 'B. Obama', name: 'Barack Obama', home: 'Illinois', code: 'IL', tag: '44th U.S. President', group: 'Presidents & National Figures', wing: 'Charismatic Liberal', color: '#2563eb' },
      { id: 'michelle_obama', short: 'M. Obama', name: 'Michelle Obama', home: 'Illinois', code: 'IL', tag: 'Former First Lady', group: 'Presidents & National Figures', wing: 'Mainstream Liberal', color: '#0284c7' },
      { id: 'clinton', short: 'H. Clinton', name: 'Hillary Clinton', home: 'New York', code: 'NY', tag: 'Former Sec. of State / 2016 Nominee', group: 'Presidents & National Figures', wing: 'Establishment Liberal', color: '#1e3a8a' },
      { id: 'bill_clinton', short: 'B. Clinton', name: 'Bill Clinton', home: 'Arkansas', code: 'AR', tag: '42nd U.S. President', group: 'Presidents & National Figures', wing: 'New Democrat Centrist', color: '#0369a1' },
      { id: 'gore', short: 'Gore', name: 'Al Gore', home: 'Tennessee', code: 'TN', tag: '45th Vice President / 2000 Nominee', group: 'Presidents & National Figures', wing: 'Environmental Liberal', color: '#059669' },
      { id: 'kerry', short: 'Kerry', name: 'John Kerry', home: 'Massachusetts', code: 'MA', tag: 'Former Sec. of State / 2004 Nominee', group: 'Presidents & National Figures', wing: 'Internationalist Liberal', color: '#1d4ed8' },
    ],

    R: [
      // Administration & 2028 Contenders
      { id: 'vance', short: 'Vance', name: 'J.D. Vance', home: 'Ohio', code: 'OH', tag: '50th Vice President of the U.S.', group: 'Administration & 2028 Contenders', wing: 'National Conservative', color: '#b91c1c' },
      { id: 'trump', short: 'Trump', name: 'Donald Trump', home: 'Florida', code: 'FL', tag: '45th & 47th U.S. President', group: 'Administration & 2028 Contenders', wing: 'America First Populist', color: '#dc2626' },
      { id: 'rubio', short: 'Rubio', name: 'Marco Rubio', home: 'Florida', code: 'FL', tag: 'U.S. Secretary of State', group: 'Administration & 2028 Contenders', wing: 'Mainstream Conservative', color: '#e11d48' },
      { id: 'desantis', short: 'DeSantis', name: 'Ron DeSantis', home: 'Florida', code: 'FL', tag: 'Gov. of Florida', group: 'Administration & 2028 Contenders', wing: 'Hardline Conservative', color: '#ea580c' },
      { id: 'haley', short: 'Haley', name: 'Nikki Haley', home: 'South Carolina', code: 'SC', tag: 'Former UN Ambassador & Gov. of SC', group: 'Administration & 2028 Contenders', wing: 'Reaganite Conservative', color: '#0284c7' },
      { id: 'youngkin', short: 'Youngkin', name: 'Glenn Youngkin', home: 'Virginia', code: 'VA', tag: 'Former Gov. of Virginia', group: 'Administration & 2028 Contenders', wing: 'Suburban Conservative', color: '#dc2626' },
      { id: 'kemp', short: 'Kemp', name: 'Brian Kemp', home: 'Georgia', code: 'GA', tag: 'Gov. of Georgia', group: 'Administration & 2028 Contenders', wing: 'Traditional Conservative', color: '#991b1b' },
      { id: 'abbott', short: 'Abbott', name: 'Greg Abbott', home: 'Texas', code: 'TX', tag: 'Gov. of Texas', group: 'Administration & 2028 Contenders', wing: 'Border Conservative', color: '#7f1d1d' },
      { id: 'burgum', short: 'Burgum', name: 'Doug Burgum', home: 'North Dakota', code: 'ND', tag: 'Sec. of the Interior / Former Gov.', group: 'Administration & 2028 Contenders', wing: 'Business Conservative', color: '#b45309' },
      { id: 'noem', short: 'Noem', name: 'Kristi Noem', home: 'South Dakota', code: 'SD', tag: 'Sec. of Homeland Security / Former Gov.', group: 'Administration & 2028 Contenders', wing: 'Right-Populist', color: '#be123c' },
      { id: 'huckabee_sanders', short: 'H. Sanders', name: 'Sarah Huckabee Sanders', home: 'Arkansas', code: 'AR', tag: 'Gov. of Arkansas', group: 'Administration & 2028 Contenders', wing: 'Populist Conservative', color: '#b91c1c' },
      { id: 'sununu', short: 'Sununu', name: 'Chris Sununu', home: 'New Hampshire', code: 'NH', tag: 'Former Gov. of New Hampshire', group: 'Administration & 2028 Contenders', wing: 'Moderate Republican', color: '#0284c7' },
      { id: 'ramaswamy', short: 'Ramaswamy', name: 'Vivek Ramaswamy', home: 'Ohio', code: 'OH', tag: 'Entrepreneur / 2024 Candidate', group: 'Administration & 2028 Contenders', wing: 'National-Libertarian', color: '#d97706' },
      { id: 'tulsi', short: 'Gabbard', name: 'Tulsi Gabbard', home: 'Hawaii', code: 'HI', tag: 'Director of National Intelligence', group: 'Administration & 2028 Contenders', wing: 'Non-Interventionist Populist', color: '#c2410c' },

      // U.S. Senators & Congressional Leaders
      { id: 'cruz', short: 'Cruz', name: 'Ted Cruz', home: 'Texas', code: 'TX', tag: 'U.S. Senator from Texas', group: 'U.S. Senators & House Leaders', wing: 'Constitutional Conservative', color: '#991b1b' },
      { id: 'scott_tim', short: 'T. Scott', name: 'Tim Scott', home: 'South Carolina', code: 'SC', tag: 'U.S. Senator from South Carolina', group: 'U.S. Senators & House Leaders', wing: 'Opportunity Conservative', color: '#dc2626' },
      { id: 'hawley', short: 'Hawley', name: 'Josh Hawley', home: 'Missouri', code: 'MO', tag: 'U.S. Senator from Missouri', group: 'U.S. Senators & House Leaders', wing: 'Economic Nationalist', color: '#b91c1c' },
      { id: 'cotton', short: 'Cotton', name: 'Tom Cotton', home: 'Arkansas', code: 'AR', tag: 'U.S. Senator from Arkansas', group: 'U.S. Senators & House Leaders', wing: 'Defense Hawk Conservative', color: '#7f1d1d' },
      { id: 'paul', short: 'R. Paul', name: 'Rand Paul', home: 'Kentucky', code: 'KY', tag: 'U.S. Senator from Kentucky', group: 'U.S. Senators & House Leaders', wing: 'Libertarian Conservative', color: '#d97706' },
      { id: 'thune', short: 'Thune', name: 'John Thune', home: 'South Dakota', code: 'SD', tag: 'Senate Majority Leader', group: 'U.S. Senators & House Leaders', wing: 'Institutional Conservative', color: '#b91c1c' },
      { id: 'johnson_mike', short: 'M. Johnson', name: 'Mike Johnson', home: 'Louisiana', code: 'LA', tag: '56th Speaker of the House', group: 'U.S. Senators & House Leaders', wing: 'Social Conservative', color: '#991b1b' },
      { id: 'stefanik', short: 'Stefanik', name: 'Elise Stefanik', home: 'New York', code: 'NY', tag: 'U.S. Representative (NY-21)', group: 'U.S. Senators & House Leaders', wing: 'America First GOP', color: '#e11d48' },
      { id: 'murkowski', short: 'Murkowski', name: 'Lisa Murkowski', home: 'Alaska', code: 'AK', tag: 'U.S. Senator from Alaska', group: 'U.S. Senators & House Leaders', wing: 'Centrist Republican', color: '#0d9488' },

      // Past Nominees, Presidents & National Figures
      { id: 'pence', short: 'Pence', name: 'Mike Pence', home: 'Indiana', code: 'IN', tag: '48th Vice President', group: 'Presidents, Nominees & National Figures', wing: 'Traditional Social Conservative', color: '#991b1b' },
      { id: 'bush_gw', short: 'G.W. Bush', name: 'George W. Bush', home: 'Texas', code: 'TX', tag: '43rd U.S. President', group: 'Presidents, Nominees & National Figures', wing: 'Compassionate Conservative', color: '#dc2626' },
      { id: 'jeb_bush', short: 'J. Bush', name: 'Jeb Bush', home: 'Florida', code: 'FL', tag: 'Former Gov. of Florida', group: 'Presidents, Nominees & National Figures', wing: 'Establishment Conservative', color: '#b91c1c' },
      { id: 'romney', short: 'Romney', name: 'Mitt Romney', home: 'Utah', code: 'UT', tag: '2012 Nominee / Former U.S. Senator', group: 'Presidents, Nominees & National Figures', wing: 'Moderate Conservative', color: '#0284c7' },
      { id: 'ryan', short: 'P. Ryan', name: 'Paul Ryan', home: 'Wisconsin', code: 'WI', tag: '54th Speaker of the House', group: 'Presidents, Nominees & National Figures', wing: 'Fiscal Conservative', color: '#b91c1c' },
      { id: 'christie', short: 'Christie', name: 'Chris Christie', home: 'New Jersey', code: 'NJ', tag: 'Former Gov. of New Jersey', group: 'Presidents, Nominees & National Figures', wing: 'Pragmatic Moderate GOP', color: '#0369a1' },
      { id: 'cheney_liz', short: 'L. Cheney', name: 'Liz Cheney', home: 'Wyoming', code: 'WY', tag: 'Former U.S. Representative (WY)', group: 'Presidents, Nominees & National Figures', wing: 'Constitutional Hawk', color: '#0284c7' },
      { id: 'carlson', short: 'Carlson', name: 'Tucker Carlson', home: 'Maine', code: 'ME', tag: 'Political Commentator', group: 'Presidents, Nominees & National Figures', wing: 'National-Populist', color: '#ca8a04' },
    ],

    I: [
      { id: 'rfk_jr', short: 'RFK Jr.', name: 'Robert F. Kennedy Jr.', home: 'New York', code: 'NY', tag: 'Independent / Former 2024 Candidate', group: 'Independents & Reformers', wing: 'Populist Independent', partyLabel: 'Independent', color: '#d97706' },
      { id: 'manchin', short: 'Manchin', name: 'Joe Manchin', home: 'West Virginia', code: 'WV', tag: 'Former U.S. Senator (WV-Ind)', group: 'Independents & Reformers', wing: 'Centrist Independent', partyLabel: 'Independent', color: '#d97706' },
      { id: 'cuban', short: 'Cuban', name: 'Mark Cuban', home: 'Texas', code: 'TX', tag: 'Entrepreneur & Civic Independent', group: 'Independents & Reformers', wing: 'Business Centrist', partyLabel: 'Independent', color: '#0284c7' },
      { id: 'yang', short: 'Yang', name: 'Andrew Yang', home: 'New York', code: 'NY', tag: 'Forward Party Founder', group: 'Independents & Reformers', wing: 'Reform Centrist', partyLabel: 'Forward Party', color: '#0891b2' },
      { id: 'bloomberg', short: 'Bloomberg', name: 'Michael Bloomberg', home: 'New York', code: 'NY', tag: 'Former Mayor of New York City', group: 'Independents & Reformers', wing: 'Technocratic Centrist', partyLabel: 'Independent', color: '#0369a1' },
      { id: 'ventura', short: 'Ventura', name: 'Jesse Ventura', home: 'Minnesota', code: 'MN', tag: 'Former Gov. of Minnesota', group: 'Independents & Reformers', wing: 'Reform Independent', partyLabel: 'Reform / Ind', color: '#ca8a04' },
      { id: 'perot', short: 'Perot', name: 'Ross Perot', home: 'Texas', code: 'TX', tag: '1992 & 1996 Reform / Independent', group: 'Independents & Reformers', wing: 'Fiscal Reform Populist', partyLabel: 'Reform Party', color: '#d97706' },
      { id: 'stein', short: 'Stein', name: 'Jill Stein', home: 'Massachusetts', code: 'MA', tag: 'Green Party Presidential Nominee', group: 'Green & Progressive Left', wing: 'Eco-Socialist', partyLabel: 'Green Party', color: '#16a34a' },
      { id: 'west', short: 'West', name: 'Cornel West', home: 'California', code: 'CA', tag: 'Independent Progressive Scholar', group: 'Green & Progressive Left', wing: 'Social Democratic', partyLabel: 'Justice for All', color: '#059669' },
      { id: 'nader', short: 'Nader', name: 'Ralph Nader', home: 'Connecticut', code: 'CT', tag: 'Consumer Advocate / 2000 Nominee', group: 'Green & Progressive Left', wing: 'Civic Progressive', partyLabel: 'Green / Ind', color: '#15803d' },
      { id: 'oliver', short: 'Oliver', name: 'Chase Oliver', home: 'Georgia', code: 'GA', tag: '2024 Libertarian Presidential Nominee', group: 'Libertarian Party', wing: 'Classical Libertarian', partyLabel: 'Libertarian', color: '#eab308' },
      { id: 'johnson_gary', short: 'G. Johnson', name: 'Gary Johnson', home: 'New Mexico', code: 'NM', tag: 'Former Gov. of NM / 2016 Libertarian', group: 'Libertarian Party', wing: 'Pragmatic Libertarian', partyLabel: 'Libertarian', color: '#ca8a04' },
    ],
  };

  /* --------------------------------------------------------------------- */
  /* 50 States + D.C. + 5 Congressional Districts (538 Electoral Votes)    */
  /* --------------------------------------------------------------------- */
  const STATES = {
    '01': ['AL', 'Alabama', 9], '02': ['AK', 'Alaska', 3], '04': ['AZ', 'Arizona', 11], '05': ['AR', 'Arkansas', 6],
    '06': ['CA', 'California', 54], '08': ['CO', 'Colorado', 10], '09': ['CT', 'Connecticut', 7], '10': ['DE', 'Delaware', 3],
    '11': ['DC', 'District of Columbia', 3], '12': ['FL', 'Florida', 30], '13': ['GA', 'Georgia', 16], '15': ['HI', 'Hawaii', 4],
    '16': ['ID', 'Idaho', 4], '17': ['IL', 'Illinois', 19], '18': ['IN', 'Indiana', 11], '19': ['IA', 'Iowa', 6],
    '20': ['KS', 'Kansas', 6], '21': ['KY', 'Kentucky', 8], '22': ['LA', 'Louisiana', 8], '23': ['ME', 'Maine (at-large)', 2],
    '24': ['MD', 'Maryland', 10], '25': ['MA', 'Massachusetts', 11], '26': ['MI', 'Michigan', 15], '27': ['MN', 'Minnesota', 10],
    '28': ['MS', 'Mississippi', 6], '29': ['MO', 'Missouri', 10], '30': ['MT', 'Montana', 4], '31': ['NE', 'Nebraska (at-large)', 2],
    '32': ['NV', 'Nevada', 6], '33': ['NH', 'New Hampshire', 4], '34': ['NJ', 'New Jersey', 14], '35': ['NM', 'New Mexico', 5],
    '36': ['NY', 'New York', 28], '37': ['NC', 'North Carolina', 16], '38': ['ND', 'North Dakota', 3], '39': ['OH', 'Ohio', 17],
    '40': ['OK', 'Oklahoma', 7], '41': ['OR', 'Oregon', 8], '42': ['PA', 'Pennsylvania', 19], '44': ['RI', 'Rhode Island', 4],
    '45': ['SC', 'South Carolina', 9], '46': ['SD', 'South Dakota', 3], '47': ['TN', 'Tennessee', 11], '48': ['TX', 'Texas', 40],
    '49': ['UT', 'Utah', 6], '50': ['VT', 'Vermont', 3], '51': ['VA', 'Virginia', 13], '53': ['WA', 'Washington', 12],
    '54': ['WV', 'West Virginia', 4], '55': ['WI', 'Wisconsin', 10], '56': ['WY', 'Wyoming', 3],
  };
  const DISTRICTS = [
    { id: 'ME1', name: "Maine's 1st district", ev: 1 },
    { id: 'ME2', name: "Maine's 2nd district", ev: 1 },
    { id: 'NE1', name: "Nebraska's 1st district", ev: 1 },
    { id: 'NE2', name: "Nebraska's 2nd district", ev: 1 },
    { id: 'NE3', name: "Nebraska's 3rd district", ev: 1 },
  ];
  const SMALL = ['VT', 'NH', 'MA', 'RI', 'CT', 'NJ', 'DE', 'MD', 'DC'];
  const UNITS = {};
  Object.values(STATES).forEach(([p, n, ev]) => (UNITS[p] = { id: p, name: n, ev }));
  DISTRICTS.forEach((d) => (UNITS[d.id] = d));

  // 2024 state baseline D-R margin (positive = Democratic margin, negative = Republican margin)
  const STATE_LEAN = {
    AL: -30.5, AK: -13.1, AZ: -5.5, AR: -31.0, CA: 20.2, CO: 11.0, CT: 14.5, DE: 14.7,
    DC: 83.8, FL: -13.1, GA: -2.2, HI: 23.1, ID: -36.5, IL: 10.9, IN: -18.9, IA: -13.2,
    KS: -16.1, KY: -30.5, LA: -22.0, ME: 6.9, ME1: 19.8, ME2: -9.0, MD: 28.5, MA: 25.2,
    MI: -1.4, MN: 4.2, MS: -22.9, MO: -18.4, MT: -19.9, NE: -20.5, NE1: -13.5, NE2: 4.6,
    NE3: -52.0, NV: -3.1, NH: 2.8, NJ: 5.9, NM: 6.0, NY: 12.6, NC: -3.2, ND: -36.7,
    OH: -11.2, OK: -34.3, OR: 14.1, PA: -1.7, RI: 13.8, SC: -17.9, SD: -29.2, TN: -29.7,
    TX: -13.7, UT: -21.5, VT: 31.5, VA: 5.7, WA: 18.2, WV: -42.0, WI: -0.9, WY: -45.8,
  };

  const DEM_2024 = ['CA', 'CO', 'CT', 'DE', 'DC', 'HI', 'IL', 'ME', 'ME1', 'MD', 'MA', 'MN', 'NH', 'NJ', 'NM', 'NY', 'OR', 'RI', 'VT', 'VA', 'WA', 'NE2'];
  const DEM_2020 = DEM_2024.concat(['AZ', 'GA', 'MI', 'NV', 'PA', 'WI']);
  const DEM_2016 = ['CA', 'CO', 'CT', 'DE', 'DC', 'HI', 'IL', 'ME', 'ME1', 'MD', 'MA', 'MN', 'NV', 'NH', 'NJ', 'NM', 'NY', 'OR', 'RI', 'VT', 'VA', 'WA'];
  const DEM_2008 = DEM_2020.concat(['FL', 'IA', 'IN', 'NC', 'OH', 'ME2']);
  const SWING = ['AZ', 'GA', 'MI', 'NV', 'NC', 'PA', 'WI', 'NE2', 'ME2', 'MN', 'NH', 'VA'];

  const NYC_GENERAL = [
    { id: 'MAMDANI', short: 'Mamdani (D)', name: 'Zohran Mamdani (Democratic / WFP)', leader: 'Zohran Mamdani', color: '#2e6fd8', base: 50.8 },
    { id: 'CUOMO', short: 'Cuomo (Ind)', name: 'Andrew Cuomo (Fight and Deliver / Ind)', leader: 'Andrew Cuomo', color: '#f97316', base: 41.3 },
    { id: 'SLIWA', short: 'Sliwa (R)', name: 'Curtis Sliwa (Republican)', leader: 'Curtis Sliwa', color: '#d8343b', base: 7.0 },
    { id: 'ADAMS', short: 'Adams (Ind)', name: 'Eric Adams (Independent)', leader: 'Eric Adams', color: '#64748b', base: 0.9 },
  ];

  const DEFAULT_DEM_PRIMARY_IDS = ['newsom', 'harris', 'shapiro', 'whitmer', 'buttigieg', 'aoc', 'beshear', 'moore', 'pritzker', 'sanders'];
  const DEFAULT_DEM_PRIMARY_PCTS = { newsom: 20.0, harris: 19.0, shapiro: 14.0, whitmer: 12.0, buttigieg: 10.0, aoc: 9.0, beshear: 5.5, moore: 4.5, pritzker: 3.5, sanders: 2.5 };

  const DEFAULT_GOP_PRIMARY_IDS = ['vance', 'desantis', 'rubio', 'haley', 'ramaswamy', 'youngkin', 'kemp', 'cruz', 'scott_tim', 'tulsi'];
  const DEFAULT_GOP_PRIMARY_PCTS = { vance: 34.0, desantis: 15.0, rubio: 12.0, haley: 10.0, ramaswamy: 8.0, youngkin: 6.0, kemp: 5.0, cruz: 4.0, scott_tim: 3.5, tulsi: 2.5 };

  function preset(name) {
    const s = {};
    Object.keys(UNITS).forEach((k) => {
      if (name === 'blank') s[k] = 'T';
      else if (name === '2020') s[k] = DEM_2020.includes(k) ? 'D' : 'R';
      else if (name === '2016') s[k] = DEM_2016.includes(k) ? 'D' : 'R';
      else if (name === '2008') s[k] = DEM_2008.includes(k) ? 'D' : 'R';
      else s[k] = DEM_2024.includes(k) ? 'D' : 'R';
      if (name === 'swing' && SWING.includes(k)) s[k] = 'T';
    });
    return s;
  }

  function cand(party, id) {
    const list = CANDIDATES[party] || [];
    return list.find((c) => c.id === id) || list[0];
  }

  let state = null;
  function initState() {
    const nyc = {}, demP = {}, gopP = {};
    NYC_GENERAL.forEach((c) => (nyc[c.id] = c.base));
    CANDIDATES.D.forEach((c) => (demP[c.id] = DEFAULT_DEM_PRIMARY_PCTS[c.id] || 4.0));
    CANDIDATES.R.forEach((c) => (gopP[c.id] = DEFAULT_GOP_PRIMARY_PCTS[c.id] || 4.0));
    state = {
      mode: 'pres',
      map: preset('2024'),
      brush: 'cycle',
      D: { p: 'newsom', vp: 'shapiro' },
      R: { p: 'vance', vp: 'rubio' },
      I: { enabled: false, p: 'rfk_jr', vp: 'manchin' },
      natVote: { D: 49.0, R: 49.5, I: 1.5 },
      autoProjectFromPop: false,
      demPrimaryIds: DEFAULT_DEM_PRIMARY_IDS.slice(),
      gopPrimaryIds: DEFAULT_GOP_PRIMARY_IDS.slice(),
      primOverridesD: {},
      primOverridesR: {},
      nyc,
      demP,
      gopP,
      midtermVote: { D: 48.8, R: 47.2, I: 4.0 },
      nycOverrides: {},
    };
  }

  function computeProjectedStateMargins() {
    const norm = normalize(
      state.I.enabled
        ? { D: state.natVote.D, R: state.natVote.R, I: state.natVote.I }
        : { D: state.natVote.D, R: state.natVote.R },
      100
    );
    // 2024 national popular vote baseline was R+1.5 (D 48.3%, R 49.8%)
    const natMarginDR = (norm.D || 0) - (norm.R || 0);
    const swingFrom2024 = natMarginDR - -1.5;

    const dPres = cand('D', state.D.p);
    const dVp = state.D.vp ? cand('D', state.D.vp) : null;
    const rPres = cand('R', state.R.p);
    const rVp = state.R.vp ? cand('R', state.R.vp) : null;
    const iPres = state.I.enabled ? cand('I', state.I.p) : null;
    const iVp = state.I.enabled && state.I.vp ? cand('I', state.I.vp) : null;

    const margins = {};
    Object.keys(UNITS).forEach((uid) => {
      const baseState = uid.startsWith('ME') ? (uid === 'ME' ? 'ME' : uid) : uid.startsWith('NE') ? (uid === 'NE' ? 'NE' : uid) : uid;
      const stateCode2 = uid.slice(0, 2);
      let m = (STATE_LEAN[baseState] !== undefined ? STATE_LEAN[baseState] : 0) + swingFrom2024;
      if (dPres && dPres.code === stateCode2) m += 2.6;
      if (dVp && dVp.code === stateCode2) m += 1.3;
      if (rPres && rPres.code === stateCode2) m -= 2.6;
      if (rVp && rVp.code === stateCode2) m -= 1.3;

      let indShare = state.I.enabled ? norm.I || 0 : 0;
      if (state.I.enabled) {
        if (iPres && iPres.code === stateCode2) indShare += 8.5;
        if (iVp && iVp.code === stateCode2) indShare += 4.0;
      }
      const rem = Math.max(0, 100 - indShare);
      const dPct = Math.max(0, Math.min(100, rem / 2 + m / 2));
      const rPct = Math.max(0, Math.min(100, rem - dPct));

      let winner = 'T';
      if (state.I.enabled && indShare > dPct && indShare > rPct) winner = 'I';
      else if (Math.abs(dPct - rPct) < 0.35) winner = 'T';
      else winner = dPct > rPct ? 'D' : 'R';

      margins[uid] = { marginDR: dPct - rPct, dPct, rPct, iPct: indShare, winner };
    });
    return { margins, norm };
  }

  function buildGroupedSelect(list, currentVal, onChange, includeTbd = false) {
    const sel = el('select', { class: 'es-select us-ticket-select' });
    if (includeTbd) {
      const noneOpt = el('option', { value: '', text: '— None / TBD —' });
      if (!currentVal) noneOpt.selected = true;
      sel.appendChild(noneOpt);
    }
    const groups = new Map();
    list.forEach((c) => {
      const g = c.group || 'Candidates';
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(c);
    });
    groups.forEach((items, gName) => {
      const og = el('optgroup', { label: gName });
      items.forEach((c) => {
        const opt = el('option', {
          value: c.id,
          text: `${c.name} (${c.code}) — ${c.tag}`,
        });
        if (String(c.id) === String(currentVal)) opt.selected = true;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
    sel.addEventListener('change', () => {
      ES.sfx && ES.sfx.click(500);
      onChange(sel.value);
    });
    return sel;
  }

  function openPoliticianBrowserModal(onApplied) {
    let filterParty = 'ALL';
    let query = '';

    ui.modal(
      '🇺🇸 U.S. Politicians Roster — Pick Presidential & VP Tickets',
      (body, close) => {
        const topControls = el('div', { class: 'row', style: { justifyContent: 'space-between', gap: '10px', marginBottom: '12px' } });
        const seg = ui.segmented(
          [
            { value: 'ALL', label: `All (${CANDIDATES.D.length + CANDIDATES.R.length + CANDIDATES.I.length})` },
            { value: 'D', label: `Democrats (${CANDIDATES.D.length})` },
            { value: 'R', label: `Republicans (${CANDIDATES.R.length})` },
            { value: 'I', label: `Independents & 3rd Party (${CANDIDATES.I.length})` },
          ],
          filterParty,
          (v) => {
            filterParty = v;
            renderGrid();
          }
        );
        const searchIn = el('input', {
          type: 'search',
          class: 'codex-input',
          placeholder: 'Search by politician name, state (e.g. Pennsylvania, TX), or office…',
          style: { flex: '1', minWidth: '240px', padding: '8px 12px' },
          oninput: (e) => {
            query = e.target.value.trim().toLowerCase();
            renderGrid();
          },
        });
        topControls.appendChild(seg);
        topControls.appendChild(searchIn);
        body.appendChild(topControls);

        const gridHost = el('div', { class: 'us-roster-modal-grid' });
        body.appendChild(gridHost);

        function renderGrid() {
          gridHost.innerHTML = '';
          const pools =
            filterParty === 'ALL'
              ? [
                  ...CANDIDATES.D.map((c) => ({ ...c, partyKey: 'D' })),
                  ...CANDIDATES.R.map((c) => ({ ...c, partyKey: 'R' })),
                  ...CANDIDATES.I.map((c) => ({ ...c, partyKey: 'I' })),
                ]
              : (CANDIDATES[filterParty] || []).map((c) => ({ ...c, partyKey: filterParty }));

          const matches = pools.filter((c) => {
            if (!query) return true;
            const hay = `${c.name} ${c.home} ${c.code} ${c.tag} ${c.wing || ''} ${c.group || ''}`.toLowerCase();
            return hay.includes(query);
          });

          if (!matches.length) {
            gridHost.appendChild(el('p', { class: 'muted', text: 'No U.S. politicians match that filter.' }));
            return;
          }

          matches.forEach((c) => {
            const pk = c.partyKey;
            const pCol = pk === 'D' ? DEM : pk === 'R' ? GOP : c.color || IND;
            const isPres =
              (pk === 'D' && state.D.p === c.id) ||
              (pk === 'R' && state.R.p === c.id) ||
              (pk === 'I' && state.I.enabled && state.I.p === c.id);
            const isVp =
              (pk === 'D' && state.D.vp === c.id) ||
              (pk === 'R' && state.R.vp === c.id) ||
              (pk === 'I' && state.I.enabled && state.I.vp === c.id);

            const logoObj =
              pk === 'I'
                ? { id: 'I', short: 'IND', name: c.partyLabel || 'Independent', color: pCol }
                : { id: c.id, short: pk === 'D' ? 'DEM' : 'GOP', name: c.name, color: pCol };

            gridHost.appendChild(
              el(
                'div',
                {
                  class: 'us-roster-card' + (isPres || isVp ? ' is-picked' : ''),
                  style: { '--c': pCol },
                },
                [
                  el('div', { class: 'us-roster-card-top' }, [
                    ES.partyLogo(logoObj, { countryId: 'usa' }),
                    el('div', { style: { flex: '1', minWidth: '0' } }, [
                      el('div', { class: 'us-roster-name-row' }, [
                        el('strong', { text: c.name }),
                        el('span', { class: 'us-state-pill', text: c.code }),
                      ]),
                      el('div', { class: 'muted small', text: `${c.tag} · ${c.home}` }),
                      c.wing ? el('div', { class: 'us-wing-tag', style: { color: pCol }, text: c.wing }) : null,
                    ]),
                  ]),
                  el('div', { class: 'row', style: { gap: '6px', marginTop: 'auto' } }, [
                    el('button', {
                      type: 'button',
                      class: 'btn btn-xs' + (isPres ? ' btn-primary' : ''),
                      text: isPres ? '✓ Presidential Nominee' : 'Pick for President',
                      onclick: () => {
                        if (pk === 'I') state.I.enabled = true;
                        state[pk].p = c.id;
                        if (state[pk].vp === c.id) {
                          const alt = CANDIDATES[pk].find((x) => x.id !== c.id);
                          state[pk].vp = alt ? alt.id : '';
                        }
                        if (state.autoProjectFromPop) applyProjectedMap();
                        onApplied();
                        close();
                      },
                    }),
                    el('button', {
                      type: 'button',
                      class: 'btn btn-xs' + (isVp ? ' active' : ''),
                      text: isVp ? '✓ VP Running Mate' : 'Pick for VP',
                      onclick: () => {
                        if (pk === 'I') state.I.enabled = true;
                        if (state[pk].p === c.id) {
                          const alt = CANDIDATES[pk].find((x) => x.id !== c.id);
                          if (alt) state[pk].p = alt.id;
                        }
                        state[pk].vp = c.id;
                        if (state.autoProjectFromPop) applyProjectedMap();
                        onApplied();
                        close();
                      },
                    }),
                  ]),
                ]
              )
            );
          });
        }

        renderGrid();
      },
      { wide: true }
    );
  }

  function applyProjectedMap() {
    const { margins } = computeProjectedStateMargins();
    Object.keys(UNITS).forEach((uid) => {
      state.map[uid] = margins[uid].winner;
    });
  }

  function render(root) {
    if (!state) initState();
    const L = ui.layout();
    root.appendChild(L.root);

    const modeCard = ui.card('United States Election Mode');
    modeCard.card.dataset.esFixedRole = 'context';
    L.left.appendChild(modeCard.card);
    modeCard.body.appendChild(
      ui.segmented(
        [
          { value: 'pres', label: '🇺🇸 Presidential EC' },
          { value: 'prim_dem', label: '🫏 Dem Primary' },
          { value: 'prim_gop', label: '🐘 GOP Primary' },
          { value: 'mid2026_senate', label: '🏛️ 2026 Senate' },
          { value: 'mid2026_house', label: '🏛️ 2026 House' },
          { value: 'nyc2025', label: '🗽 2025 NYC Mayor' },
        ],
        state.mode,
        (v) => {
          state.mode = v;
          rebuild();
        }
      )
    );

    if (state.mode === 'nyc2025') {
      renderNYC(L);
      return;
    }
    if (state.mode === 'prim_dem' || state.mode === 'prim_gop') {
      renderPrimary(L, state.mode === 'prim_dem' ? 'D' : 'R');
      return;
    }
    if (state.mode === 'mid2026_senate' || state.mode === 'mid2026_house') {
      renderMidterm(L, state.mode === 'mid2026_senate' ? 'senate' : 'house');
      return;
    }

    /* ------------------------------------------------------------------- */
    /* MODE 1: U.S. PRESIDENTIAL ELECTION (MAP-FIRST, 538 ELECTORAL VOTES) */
    /* ------------------------------------------------------------------- */
    const totalPoliticians = CANDIDATES.D.length + CANDIDATES.R.length + CANDIDATES.I.length;
    const tkHeadRight = el('div', { class: 'row', style: { gap: '8px' } }, [
      el('label', { class: 'check small', style: { fontWeight: '600' } }, [
        el('input', {
          type: 'checkbox',
          checked: state.I.enabled,
          onchange: (e) => {
            state.I.enabled = e.target.checked;
            if (!state.I.enabled) {
              Object.keys(UNITS).forEach((k) => {
                if (state.map[k] === 'I') state.map[k] = DEM_2024.includes(k) ? 'D' : 'R';
              });
              if (state.brush === 'I') state.brush = 'cycle';
            }
            rebuild();
          },
        }),
        'Include 3rd-Party / Independent Ticket',
      ]),
      el('button', {
        type: 'button',
        class: 'btn btn-xs btn-primary',
        text: `🔎 Browse All ${totalPoliticians} Politicians…`,
        onclick: () => openPoliticianBrowserModal(() => rebuild()),
      }),
    ]);

    const tk = ui.card('Presidential & Vice-Presidential Tickets — Pick U.S. Politicians', 'us-tickets-card', tkHeadRight);
    tk.card.dataset.esFixedRole = 'pres-controls';
    L.left.appendChild(tk.card);

    function ticketCard(party) {
      const list = CANDIDATES[party];
      const selP = cand(party, state[party].p);
      const selVp = state[party].vp ? cand(party, state[party].vp) : null;
      const col = party === 'D' ? DEM : party === 'R' ? GOP : selP.color || IND;
      const partyTitle =
        party === 'D' ? 'Democratic Ticket' : party === 'R' ? 'Republican Ticket' : `${selP.partyLabel || 'Independent'} Ticket`;
      const logoObj =
        party === 'I'
          ? { id: 'I', short: 'IND', name: partyTitle, color: col }
          : { id: party, short: party === 'D' ? 'DEM' : 'GOP', color: col, name: partyTitle };

      const pSel = buildGroupedSelect(list, state[party].p, (v) => {
        state[party].p = v;
        if (state[party].vp === v) {
          const alt = list.find((c) => c.id !== v);
          state[party].vp = alt ? alt.id : '';
        }
        if (state.autoProjectFromPop) applyProjectedMap();
        rebuild();
      });

      const vpList = list.filter((c) => c.id !== state[party].p);
      const vSel = buildGroupedSelect(
        vpList,
        state[party].vp,
        (v) => {
          state[party].vp = v;
          if (state.autoProjectFromPop) applyProjectedMap();
          rebuild();
        },
        true
      );

      return el('div', { class: 'us-ticket-box', style: { '--c': col } }, [
        el('div', { class: 'us-ticket-head' }, [
          ES.partyLogo(logoObj, { countryId: 'usa' }),
          el('div', { style: { flex: '1', minWidth: '0' } }, [
            el('div', { class: 'pname', style: { color: col }, text: partyTitle }),
            el('div', {
              class: 'muted small',
              text: `${selP.tag} (${selP.home})${selVp ? ` · VP from ${selVp.home}` : ''}`,
            }),
          ]),
        ]),
        el('div', { class: 'us-ticket-fields' }, [
          el('label', { class: 'us-ticket-field' }, [el('span', { class: 'muted small', text: 'Presidential Nominee' }), pSel]),
          el('label', { class: 'us-ticket-field' }, [el('span', { class: 'muted small', text: 'VP Running Mate' }), vSel]),
        ]),
      ]);
    }

    const ticketsGrid = el('div', { class: 'us-tickets-grid' + (state.I.enabled ? ' has-third' : '') }, [
      ticketCard('D'),
      ticketCard('R'),
      state.I.enabled ? ticketCard('I') : null,
    ]);
    tk.body.appendChild(ticketsGrid);

    // Quick Scenario & Matchup Projection Bar inside Ticket & Map Context Card
    const scenarioRow = el('div', { class: 'row', style: { gap: '7px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--line)' } }, [
      el('span', { class: 'muted small', style: { fontWeight: '700' }, text: 'Map Scenarios:' }),
      el('button', {
        type: 'button',
        class: 'btn btn-xs btn-primary',
        text: '⚡ Project Ticket Matchup (Home-State Boost)',
        title: 'Project all 538 electoral votes using national vote share + Presidential & VP home-state boosts',
        onclick: () => {
          applyProjectedMap();
          update();
        },
      }),
      el('button', { type: 'button', class: 'btn btn-xs', text: '2024 Result (Trump 312)', onclick: () => { state.map = preset('2024'); update(); } }),
      el('button', { type: 'button', class: 'btn btn-xs', text: '2020 Result (Biden 306)', onclick: () => { state.map = preset('2020'); update(); } }),
      el('button', { type: 'button', class: 'btn btn-xs', text: '2016 Result (Trump 306)', onclick: () => { state.map = preset('2016'); update(); } }),
      el('button', { type: 'button', class: 'btn btn-xs', text: '2008 Landslide (Obama 365)', onclick: () => { state.map = preset('2008'); update(); } }),
      el('button', { type: 'button', class: 'btn btn-xs', text: '12 Battlegrounds Toss-up', onclick: () => { state.map = preset('swing'); update(); } }),
      el('button', { type: 'button', class: 'btn btn-xs', text: 'Blank Map', onclick: () => { state.map = preset('blank'); update(); } }),
    ]);
    tk.body.appendChild(scenarioRow);

    // National Popular Vote & Swing Simulator Card (shown in Election sim tab on the left next to the Map!)
    const popParties = [
      {
        id: 'D',
        short: cand('D', state.D.p).short,
        name: `${cand('D', state.D.p).name} (Democratic)`,
        leader: state.D.vp ? `VP: ${cand('D', state.D.vp).name}` : 'Democratic Ticket',
        color: DEM,
      },
      {
        id: 'R',
        short: cand('R', state.R.p).short,
        name: `${cand('R', state.R.p).name} (Republican)`,
        leader: state.R.vp ? `VP: ${cand('R', state.R.vp).name}` : 'Republican Ticket',
        color: GOP,
      },
      ...(state.I.enabled
        ? [
            {
              id: 'I',
              short: cand('I', state.I.p).short,
              name: `${cand('I', state.I.p).name} (${cand('I', state.I.p).partyLabel || 'Independent'})`,
              leader: state.I.vp ? `VP: ${cand('I', state.I.vp).name}` : 'Independent Ticket',
              color: cand('I', state.I.p).color || IND,
            },
          ]
        : []),
    ];
    const popCard = ui.card('National Popular Vote & Swing Simulator (%)');
    popCard.card.dataset.esFixedRole = 'sim-left';
    L.left.appendChild(popCard.card);
    popCard.body.appendChild(
      el('p', {
        class: 'muted small',
        style: { margin: '0 0 10px' },
        text: 'Adjust national popular vote percentages to project state-by-state shifts (factoring in each nominee’s home state), or click any state directly on the map.',
      })
    );
    const popSliders = ui.sliders(popParties, state.natVote, {
      max: 68,
      step: 0.1,
      onChange: () => {
        applyProjectedMap();
        update();
      },
    });
    popCard.body.appendChild(popSliders.el);

    // Electoral College Scoreboard Card (shown right above the U.S. Map on the Presidential map view)
    const totHeadBtn = el('button', {
      type: 'button',
      class: 'btn btn-xs btn-primary',
      text: '🔎 Pick Tickets (74 U.S. Politicians)…',
      title: 'Browse and select Presidential & VP nominees from 74 real U.S. politicians',
      onclick: () => openPoliticianBrowserModal(() => rebuild()),
    });
    const tot = ui.card('Electoral College Scoreboard (538 Electors · 270 to Win)', '', totHeadBtn);
    tot.card.dataset.esFixedRole = 'pres-hero';
    L.right.appendChild(tot.card);
    const totBody = el('div');
    tot.body.appendChild(totBody);

    // Interactive U.S. Electoral College Map (shown on BOTH Presidential map view AND Election sim view!)
    const mp = ui.card('U.S. Electoral College Map – Click Any State or District to Flip Winner');
    mp.card.dataset.esFixedRole = 'pres-map';
    L.right.appendChild(mp.card);
    const toolbar = el('div', { class: 'map-toolbar' });
    const brushes = [
      { v: 'cycle', label: state.I.enabled ? 'Click to cycle D → R → Ind → Toss-up' : 'Click to cycle D → R → Toss-up', c: '#fff' },
      { v: 'D', label: `Paint ${cand('D', state.D.p).short} (D)`, c: DEM },
      { v: 'R', label: `Paint ${cand('R', state.R.p).short} (R)`, c: GOP },
      ...(state.I.enabled ? [{ v: 'I', label: `Paint ${cand('I', state.I.p).short} (Ind)`, c: cand('I', state.I.p).color || IND }] : []),
      { v: 'T', label: 'Paint Toss-up', c: TOSS },
    ];
    brushes.forEach((b) => {
      const chip = el(
        'button',
        { class: 'paint-chip' + (state.brush === b.v ? ' active' : ''), style: { '--c': b.c } },
        [b.v !== 'cycle' ? el('span', { class: 'swatch', style: { background: b.c } }) : null, b.label]
      );
      chip.addEventListener('click', () => {
        state.brush = b.v;
        toolbar.querySelectorAll('.paint-chip').forEach((x) => x.classList.remove('active'));
        chip.classList.add('active');
      });
      toolbar.appendChild(chip);
    });
    mp.body.appendChild(toolbar);
    const mapWrap = el('div', { class: 'map-wrap' });
    mp.body.appendChild(mapWrap);

    // Standalone Results Card for the Results tab
    const resCard = ui.card('U.S. Presidential Electoral College & Popular Vote Breakdown');
    resCard.card.dataset.esFixedRole = 'results';
    L.right.appendChild(resCard.card);
    const resBox = el('div');
    resCard.body.appendChild(resBox);

    const tip = ui.tooltip();
    const svg = d3.select(mapWrap).append('svg').attr('viewBox', '0 0 1060 620');
    const geo = topojson.feature(GEO_US, GEO_US.objects.states);
    const path = d3.geoPath();

    function click(id) {
      const cur = state.map[id];
      if (state.brush === 'cycle') {
        const order = state.I.enabled ? ['D', 'R', 'I', 'T'] : ['D', 'R', 'T'];
        state.map[id] = order[(order.indexOf(cur) + 1) % order.length];
      } else {
        state.map[id] = state.brush;
      }
      if (ES.sfx) ES.sfx.click(520);
      update();
    }

    function hover(e, id) {
      const u = UNITS[id];
      const w = state.map[id];
      const dC = cand('D', state.D.p);
      const rC = cand('R', state.R.p);
      const iC = cand('I', state.I.p);
      const wLabel =
        w === 'D'
          ? `${dC.name} (Democratic)`
          : w === 'R'
          ? `${rC.name} (Republican)`
          : w === 'I'
          ? `${iC.name} (${iC.partyLabel || 'Independent'})`
          : 'Toss-up / Undecided';
      const wCol = w === 'I' ? iC.color || IND : COLORS[w];
      const code2 = id.slice(0, 2);
      const homeNotes = [];
      if (dC.code === code2) homeNotes.push(`🏠 Home state of ${dC.name}`);
      if (state.D.vp && cand('D', state.D.vp).code === code2) homeNotes.push(`🏠 Home state of VP ${cand('D', state.D.vp).name}`);
      if (rC.code === code2) homeNotes.push(`🏠 Home state of ${rC.name}`);
      if (state.R.vp && cand('R', state.R.vp).code === code2) homeNotes.push(`🏠 Home state of VP ${cand('R', state.R.vp).name}`);
      const homeHtml = homeNotes.length ? `<br><small style="color:#fde047">${homeNotes.join(' · ')}</small>` : '';
      tip.show(
        e,
        `<b>${u.name}</b> · <b>${u.ev}</b> electoral vote${u.ev > 1 ? 's' : ''}<br><span style="color:${wCol};font-weight:700">■ ${wLabel}</span>${homeHtml}`
      );
    }
    const bind = (sel, idFn) =>
      sel
        .on('click', (e, d) => click(idFn(d)))
        .on('mouseenter', (e, d) => hover(e, idFn(d)))
        .on('mousemove', (e) => tip.move(e))
        .on('mouseleave', () => tip.hide());

    const statePaths = svg
      .append('g')
      .selectAll('path')
      .data(geo.features.filter((f) => STATES[f.id]))
      .join('path')
      .attr('class', 'unit')
      .attr('d', path);
    bind(statePaths, (d) => STATES[d.id][0]);

    svg
      .append('g')
      .selectAll('text')
      .data(geo.features.filter((f) => STATES[f.id] && !SMALL.includes(STATES[f.id][0])))
      .join('text')
      .attr('transform', (d) => {
        const c = path.centroid(d);
        const adj = { FL: [12, 0], LA: [-8, 0], MI: [10, 18], ID: [0, 15], CA: [-6, 0], KY: [6, 2] }[STATES[d.id][0]] || [0, 0];
        return `translate(${c[0] + adj[0]},${c[1] + adj[1]})`;
      })
      .text((d) => STATES[d.id][0] + ' ' + STATES[d.id][2]);

    const boxes = SMALL.map((p) => UNITS[p]).concat(DISTRICTS);
    const bx = 985, by0 = 150, bh = 24;
    const boxG = svg
      .append('g')
      .selectAll('g')
      .data(boxes)
      .join('g')
      .attr('transform', (d, i) => `translate(${bx},${by0 + i * (bh + 4)})`);
    const boxRects = boxG.append('rect').attr('class', 'unit').attr('width', 66).attr('height', bh).attr('rx', 4);
    bind(boxRects, (d) => d.id);
    boxG.append('text').attr('x', 33).attr('y', bh / 2 + 1).text((d) => `${d.id} ${d.ev}`);

    function totals() {
      const t = { D: 0, R: 0, I: 0, T: 0 };
      const statesWon = { D: 0, R: 0, I: 0, T: 0 };
      for (const k in UNITS) {
        const w = state.map[k] || 'T';
        t[w] = (t[w] || 0) + UNITS[k].ev;
        statesWon[w] = (statesWon[w] || 0) + 1;
      }
      return { t, statesWon };
    }

    function update() {
      const iCand = cand('I', state.I.p);
      const colMap = { D: DEM, R: GOP, I: iCand.color || IND, T: TOSS };
      statePaths.attr('fill', (d) => colMap[state.map[STATES[d.id][0]]] || TOSS);
      boxRects.attr('fill', (d) => colMap[state.map[d.id]] || TOSS);

      const { t, statesWon } = totals();
      const dC = cand('D', state.D.p);
      const rC = cand('R', state.R.p);
      const dVp = state.D.vp ? cand('D', state.D.vp).name : 'TBD';
      const rVp = state.R.vp ? cand('R', state.R.vp).name : 'TBD';
      const iVp = state.I.vp ? cand('I', state.I.vp).name : 'TBD';
      const winner = t.D >= 270 ? 'D' : t.R >= 270 ? 'R' : t.I >= 270 ? 'I' : null;

      totBody.innerHTML = '';
      const cards = el('div', { class: 'cands' });
      const ticketEntries = [
        ['D', dC, dVp, 'Democratic', DEM],
        ['R', rC, rVp, 'Republican', GOP],
        ...(state.I.enabled ? [['I', iCand, iVp, iCand.partyLabel || 'Independent', colMap.I]] : []),
      ];

      ticketEntries.forEach(([p, cObj, vp, pn, col]) => {
        const logoObj =
          p === 'I'
            ? { id: 'I', short: 'IND', color: col, name: pn }
            : { id: p, short: p === 'D' ? 'DEM' : 'GOP', color: col, name: pn };
        cards.appendChild(
          el('div', { class: 'cand' + (winner === p ? ' win' : ''), style: { '--c': col } }, [
            el('div', { class: 'cand-top' }, [
              ES.partyLogo(logoObj, { size: 'lg', countryId: 'usa' }),
              el('div', {}, [
                el('div', { class: 'cname', text: cObj.name }),
                el('div', { class: 'cparty', text: `${pn} (${cObj.code}) · VP: ${vp}` }),
              ]),
            ]),
            el('div', { class: 'cval', style: { color: col }, text: `${t[p]} EV` }),
            el('div', { class: 'row', style: { gap: '6px' } }, [
              winner === p
                ? el('span', { class: 'badge', text: '★ ELECTED PRESIDENT (≥270 EV)' })
                : el('span', { class: 'muted small', text: `${statesWon[p]} states/districts · ${Math.max(0, 270 - t[p])} EV to 270` }),
            ]),
          ])
        );
      });
      totBody.appendChild(cards);

      const barParties = [
        { id: 'D', short: dC.short, name: `${dC.name} (Democratic)`, color: DEM, seats: t.D },
        ...(state.I.enabled && t.I > 0
          ? [{ id: 'I', short: iCand.short, name: `${iCand.name} (${iCand.partyLabel || 'Ind'})`, color: colMap.I, seats: t.I }]
          : []),
        ...(t.T > 0 ? [{ id: 'T', short: 'Toss-up', name: 'Toss-up', color: TOSS, seats: t.T }] : []),
        { id: 'R', short: rC.short, name: `${rC.name} (Republican)`, color: GOP, seats: t.R },
      ];
      totBody.appendChild(
        ui.seatBar(barParties, 538, 270, {
          label: winner
            ? `${winner === 'D' ? dC.name : winner === 'R' ? rC.name : iCand.name} wins the White House (${t[winner]} / 538 Electoral Votes)`
            : `Contingent / Undecided Electoral College (${t.T} Toss-up EV · 270 needed to win)`,
          unit: 'EV',
        })
      );

      const normPop = normalize(
        state.I.enabled
          ? { D: state.natVote.D, R: state.natVote.R, I: state.natVote.I }
          : { D: state.natVote.D, R: state.natVote.R },
        100
      );

      const resultRows = [
        {
          id: 'D',
          short: dC.short,
          name: `${dC.name} (Democratic)`,
          leader: `VP Running Mate: ${dVp} · Home: ${dC.home}`,
          color: DEM,
          votes: normPop.D || 0,
          statesCount: statesWon.D,
          seats: t.D,
        },
        {
          id: 'R',
          short: rC.short,
          name: `${rC.name} (Republican)`,
          leader: `VP Running Mate: ${rVp} · Home: ${rC.home}`,
          color: GOP,
          votes: normPop.R || 0,
          statesCount: statesWon.R,
          seats: t.R,
        },
        ...(state.I.enabled
          ? [
              {
                id: 'I',
                short: iCand.short,
                name: `${iCand.name} (${iCand.partyLabel || 'Independent'})`,
                leader: `VP Running Mate: ${iVp} · Home: ${iCand.home}`,
                color: colMap.I,
                votes: normPop.I || 0,
                statesCount: statesWon.I,
                seats: t.I,
                dim: t.I === 0 && (normPop.I || 0) < 1,
              },
            ]
          : []),
        ...(t.T > 0
          ? [
              {
                id: 'T',
                short: 'Toss-up',
                name: 'Toss-up / Uncalled States',
                leader: `${statesWon.T} states or districts unallocated`,
                color: TOSS,
                votes: 0,
                statesCount: statesWon.T,
                seats: t.T,
              },
            ]
          : []),
      ].sort((a, b) => b.seats - a.seats || b.votes - a.votes);

      resBox.innerHTML = '';
      resBox.appendChild(
        ui.resultsTable(resultRows, {
          nameLabel: 'Presidential Ticket',
          columns: [
            { key: 'votes', label: 'Popular Vote %', fmt: (v, r) => (r.id === 'T' ? '—' : `${fmt(v, 1)}%`) },
            { key: 'statesCount', label: 'States / Districts' },
            {
              key: 'seats',
              label: 'Electoral Votes (538)',
              fmt: (v) => `<b>${v}</b> <span class="muted small">(${fmt(((+v || 0) / 538) * 100, 1)}%)</span>`,
            },
          ],
        })
      );

      // Register Map-First Presidential Mode with workspace (NO parliamentary hemicycle!)
      if (ES.workspace && ES.workspace.setPresidentialProjection) {
        ES.workspace.setPresidentialProjection({
          candidates: resultRows.filter((r) => r.id !== 'T'),
          total: 538,
          majority: 270,
          unit: 'EV',
          badge: '538 EV',
          mapLabel: 'Presidential map',
          mapDesc: 'Interactive 538-Elector U.S. map, candidate picker & 270-to-win scoreboard',
        });
      }
    }

    update();

    /* ------------------------------------------------------------------- */
    /* MODE 2 & 3: DEM & GOP PRESIDENTIAL PRIMARIES (50-STATE PRIMARY MAP) */
    /* ------------------------------------------------------------------- */
    function renderPrimary(L, party) {
      const isDem = party === 'D';
      const fullRoster = CANDIDATES[party];
      const activeIds = isDem ? state.demPrimaryIds : state.gopPrimaryIds;
      const overrides = isDem ? state.primOverridesD : state.primOverridesR;
      const allVals = isDem ? state.demP : state.gopP;
      const totalDel = isDem ? 3934 : 2429;
      const majDel = Math.floor(totalDel / 2) + 1;

      const PRIMARY_PALETTE = [
        '#2563eb', '#e11d48', '#059669', '#d97706', '#0284c7',
        '#dc2626', '#0d9488', '#ca8a04', '#1d4ed8', '#be123c',
        '#15803d', '#b45309',
      ];
      const list = activeIds
        .map((id, idx) => {
          const c = fullRoster.find((x) => x.id === id);
          if (!c) return null;
          return {
            ...c,
            leader: `${c.tag} (${c.home})`,
            color: PRIMARY_PALETTE[idx % PRIMARY_PALETTE.length],
          };
        })
        .filter(Boolean);

      const vals = {};
      list.forEach((c) => (vals[c.id] = Math.max(0, +allVals[c.id] || 4.0)));

      // Candidate Roster Customizer Card (pick from all 31 Democrats / 31 Republicans!)
      const pickCard = ui.card(
        `Pick ${isDem ? 'Democratic' : 'Republican'} Primary Field (${list.length} of ${fullRoster.length} Politicians Active)`
      );
      pickCard.card.dataset.esFixedRole = 'pres-controls';
      L.left.appendChild(pickCard.card);
      const chipsWrap = el('div', { class: 'bloc-party-picker' });
      fullRoster.forEach((c) => {
        const on = activeIds.includes(c.id);
        const chip = el(
          'button',
          {
            type: 'button',
            class: 'bloc-pick-chip' + (on ? ' on' : ''),
            style: { '--c': isDem ? DEM : GOP },
            title: `${c.name} — ${c.tag} (${c.home})`,
            onclick: () => {
              if (on && activeIds.length <= 2) return;
              if (ES.sfx) ES.sfx.click(540);
              if (on) {
                const idx = activeIds.indexOf(c.id);
                if (idx >= 0) activeIds.splice(idx, 1);
              } else {
                activeIds.push(c.id);
                if (!allVals[c.id]) allVals[c.id] = 6.0;
              }
              rebuild();
            },
          },
          [
            ES.partyLogo({ id: c.id, short: isDem ? 'DEM' : 'GOP', name: c.name, color: isDem ? DEM : GOP }, { size: 'sm', countryId: 'usa' }),
            el('span', { text: `${c.short} (${c.code})` }),
          ]
        );
        chipsWrap.appendChild(chip);
      });
      pickCard.body.appendChild(
        el('p', {
          class: 'muted small',
          style: { margin: '0 0 8px' },
          text: `Click any U.S. politician below to add or remove them from the ${isDem ? 'Democratic' : 'Republican'} presidential primary race:`,
        })
      );
      pickCard.body.appendChild(chipsWrap);

      const slCard = ui.card(isDem ? 'Democratic Presidential Primary Vote (%)' : 'Republican Presidential Primary Vote (%)');
      slCard.card.dataset.esFixedRole = 'sim-left';
      L.left.appendChild(slCard.card);
      const sl = ui.sliders(list, vals, {
        max: 65,
        step: 0.5,
        onChange: (v) => {
          Object.assign(allVals, v);
          updPrim();
        },
      });
      slCard.body.appendChild(sl.el);

      const heroCard = ui.card(
        `${isDem ? 'Democratic' : 'Republican'} National Convention Delegates (${totalDel} Total · ${majDel} to Win Nomination)`
      );
      heroCard.card.dataset.esFixedRole = 'pres-hero';
      L.right.appendChild(heroCard.card);
      const candsDiv = el('div'), barDiv = el('div');
      heroCard.body.appendChild(candsDiv);
      heroCard.body.appendChild(barDiv);

      const mapCard = ui.card(
        `${isDem ? 'Democratic' : 'Republican'} 50-State Primary Map (Home-State Boosts Active · Click State to Flip Winner)`,
        '',
        Object.keys(overrides).length > 0
          ? el('button', {
              type: 'button',
              class: 'btn btn-xs',
              text: 'Reset State Overrides',
              onclick: () => {
                Object.keys(overrides).forEach((k) => delete overrides[k]);
                updPrim();
              },
            })
          : null
      );
      mapCard.card.dataset.esFixedRole = 'pres-map';
      L.right.appendChild(mapCard.card);
      const pMapWrap = el('div', { class: 'map-wrap' });
      mapCard.body.appendChild(pMapWrap);

      const tblCard = ui.card(`${isDem ? 'Democratic' : 'Republican'} Primary Candidate & Delegate Results`);
      tblCard.card.dataset.esFixedRole = 'results';
      L.right.appendChild(tblCard.card);
      const tblDiv = el('div');
      tblCard.body.appendChild(tblDiv);

      const pTip = ui.tooltip();
      const pSvg = d3.select(pMapWrap).append('svg').attr('viewBox', '0 0 1060 620');
      const pGeo = topojson.feature(GEO_US, GEO_US.objects.states);
      const pPath = d3.geoPath();
      const pPaths = pSvg
        .append('g')
        .selectAll('path')
        .data(pGeo.features.filter((f) => STATES[f.id]))
        .join('path')
        .attr('class', 'unit')
        .attr('d', pPath);

      pSvg
        .append('g')
        .selectAll('text')
        .data(pGeo.features.filter((f) => STATES[f.id] && !SMALL.includes(STATES[f.id][0])))
        .join('text')
        .attr('transform', (d) => {
          const c = pPath.centroid(d);
          const adj = { FL: [12, 0], LA: [-8, 0], MI: [10, 18], ID: [0, 15], CA: [-6, 0], KY: [6, 2] }[STATES[d.id][0]] || [0, 0];
          return `translate(${c[0] + adj[0]},${c[1] + adj[1]})`;
        })
        .text((d) => STATES[d.id][0]);

      let stateWinners = {};
      pPaths
        .on('click', (e, d) => {
          const stCode = STATES[d.id][0];
          const ids = list.map((x) => x.id);
          const cur = overrides[stCode] || (stateWinners[stCode] && stateWinners[stCode].id) || ids[0];
          overrides[stCode] = ids[(ids.indexOf(cur) + 1) % ids.length];
          if (ES.sfx) ES.sfx.click(520);
          updPrim();
        })
        .on('mouseenter', (e, d) => {
          const [stCode, stName] = STATES[d.id];
          const w = stateWinners[stCode];
          if (!w) return;
          pTip.show(
            e,
            `<b>${stName} (${stCode})</b><br><span style="color:${w.color};font-weight:700">■ ${w.name}</span>${w.code === stCode ? ' · 🏠 Home State' : ''}<br><small>Click to cycle state primary winner</small>`
          );
        })
        .on('mousemove', (e) => pTip.move(e))
        .on('mouseleave', () => pTip.hide());

      function updPrim() {
        const norm = normalize(vals, 100);
        // Compute state-by-state primary winners (home-state favorite-son boost + deterministic regional variance)
        stateWinners = {};
        const statesWonCount = {};
        list.forEach((c) => (statesWonCount[c.id] = 0));

        Object.values(STATES).forEach(([stCode], sIdx) => {
          if (overrides[stCode] && list.some((x) => x.id === overrides[stCode])) {
            const w = list.find((x) => x.id === overrides[stCode]);
            stateWinners[stCode] = w;
            statesWonCount[w.id]++;
            return;
          }
          let best = list[0], bestScore = -1;
          list.forEach((c, cIdx) => {
            const baseV = norm[c.id] || 0;
            const homeMult = c.code === stCode ? 1.55 : 1.0;
            const regJitter = 0.9 + (((sIdx * 7 + cIdx * 13) % 11) / 50);
            const sc = baseV * homeMult * regJitter;
            if (sc > bestScore) {
              bestScore = sc;
              best = c;
            }
          });
          stateWinners[stCode] = best;
          statesWonCount[best.id]++;
        });

        pPaths.attr('fill', (d) => (stateWinners[STATES[d.id][0]] || list[0]).color);

        const qual = {};
        list.forEach((c) => {
          if ((norm[c.id] || 0) >= (isDem ? 10.0 : 5.0)) {
            qual[c.id] = Math.pow(norm[c.id], isDem ? 1.12 : 1.38) + statesWonCount[c.id] * 0.45;
          }
        });
        if (!Object.keys(qual).length && list[0]) qual[list[0].id] = 1;

        const delAlloc = ES.methods.largestRemainder(qual, totalDel, 'hare');
        const rows = list
          .map((c) => ({
            ...c,
            votes: norm[c.id] || 0,
            statesCount: statesWonCount[c.id] || 0,
            seats: delAlloc[c.id] || 0,
            dim: (delAlloc[c.id] || 0) === 0,
          }))
          .sort((a, b) => b.seats - a.seats || b.votes - a.votes);

        // Top 3 Primary Candidate Cards + Nomination Delegate Bar
        candsDiv.innerHTML = '';
        const topCards = el('div', { class: 'cands' });
        rows.slice(0, 3).forEach((r, idx) => {
          const clinched = r.seats >= majDel;
          topCards.appendChild(
            el('div', { class: 'cand' + (clinched ? ' win' : ''), style: { '--c': r.color } }, [
              el('div', { class: 'cand-top' }, [
                ES.partyLogo({ id: r.id, short: isDem ? 'DEM' : 'GOP', color: r.color, name: r.name }, { size: 'lg', countryId: 'usa' }),
                el('div', {}, [
                  el('div', { class: 'cname', text: r.name }),
                  el('div', { class: 'cparty', text: `${r.tag} (${r.code}) · ${fmt(r.votes, 1)}%` }),
                ]),
              ]),
              el('div', { class: 'cval', style: { color: r.color }, text: `${r.seats} del.` }),
              el('div', { class: 'row', style: { gap: '6px' } }, [
                clinched
                  ? el('span', { class: 'badge', text: '★ CLINCHES NOMINATION' })
                  : el('span', { class: 'muted small', text: `${r.statesCount} states won${idx === 0 ? ' · Plurality Leader' : ''}` }),
                idx === 0
                  ? el('button', {
                      type: 'button',
                      class: 'btn btn-xs',
                      text: `Send to General Election →`,
                      onclick: () => {
                        state[party].p = r.id;
                        if (rows[1] && rows[1].id !== r.id) state[party].vp = rows[1].id;
                        state.mode = 'pres';
                        rebuild();
                      },
                    })
                  : null,
              ]),
            ])
          );
        });
        candsDiv.appendChild(topCards);

        barDiv.innerHTML = '';
        barDiv.appendChild(
          ui.seatBar(rows, totalDel, majDel, {
            label:
              rows[0] && rows[0].seats >= majDel
                ? `${rows[0].name} clinches first-ballot nomination (${rows[0].seats} / ${totalDel} delegates)`
                : `Contested / Brokered Convention (${majDel} pledged delegates required for 1st-ballot nomination)`,
            unit: 'delegates',
          })
        );

        tblDiv.innerHTML = '';
        tblDiv.appendChild(
          ui.resultsTable(rows, {
            nameLabel: 'Primary Candidate',
            columns: [
              { key: 'votes', label: 'Primary Vote %', fmt: (v) => fmt(v, 1) + '%' },
              { key: 'statesCount', label: 'States Won' },
              { key: 'seats', label: `Pledged Delegates (${totalDel})`, fmt: (v) => `<b>${v}</b>` },
            ],
          })
        );

        if (ES.workspace && ES.workspace.setPresidentialProjection) {
          ES.workspace.setPresidentialProjection({
            candidates: rows,
            total: totalDel,
            majority: majDel,
            unit: 'delegates',
            badge: `${totalDel} del.`,
            mapLabel: 'Primary map',
            mapDesc: `50-State ${isDem ? 'Democratic' : 'Republican'} primary map & convention delegate scoreboard`,
          });
        }
      }
      updPrim();
    }

    /* ------------------------------------------------------------------- */
    /* MODE 4 & 5: 2026 SENATE & HOUSE MIDTERMS (LEGISLATIVE CHAMBERS)     */
    /* ------------------------------------------------------------------- */
    function renderMidterm(L, chamber) {
      const isSen = chamber === 'senate';
      const totalS = isSen ? 100 : 435;
      const majS = isSen ? 51 : 218;
      const midParties = [
        { id: 'D', short: 'DEM', name: 'Democratic Party', leader: isSen ? 'Chuck Schumer' : 'Hakeem Jeffries', color: DEM },
        { id: 'R', short: 'GOP', name: 'Republican Party', leader: isSen ? 'John Thune' : 'Mike Johnson', color: GOP },
        { id: 'I', short: 'IND', name: 'Independents / Third Party', leader: 'Bernie Sanders & Angus King', color: IND },
      ];

      const slCard = ui.card(`2026 ${isSen ? 'U.S. Senate' : 'U.S. House'} Generic Ballot (%)`);
      L.left.appendChild(slCard.card);
      const sl = ui.sliders(midParties, state.midtermVote, { max: 65, step: 0.1, onChange: () => updMid() });
      slCard.body.appendChild(sl.el);

      const hcCard = ui.card(
        isSen
          ? '120th United States Senate – 2026 Midterm (100 Senators · 51 Majority)'
          : '120th U.S. House of Representatives – 2026 Midterm (435 Seats · 218 Majority)'
      );
      L.right.appendChild(hcCard.card);
      const hcDiv = el('div'), barDiv = el('div'), tblDiv = el('div', { style: { marginTop: '12px' } });
      hcCard.body.appendChild(hcDiv);
      hcCard.body.appendChild(barDiv);
      hcCard.body.appendChild(tblDiv);

      function updMid() {
        const norm = normalize(state.midtermVote, 100);
        const marginD = (norm.D || 0) - (norm.R || 0);
        let dSeats, rSeats, iSeats;
        if (isSen) {
          iSeats = 2;
          dSeats = Math.max(38, Math.min(60, Math.round(46 + marginD * 0.75)));
          rSeats = 100 - dSeats - iSeats;
        } else {
          iSeats = 0;
          dSeats = Math.max(165, Math.min(275, Math.round(215 + marginD * 4.2)));
          rSeats = 435 - dSeats;
        }
        const rows = [
          { ...midParties[0], votes: norm.D, seats: dSeats },
          { ...midParties[2], votes: norm.I, seats: iSeats },
          { ...midParties[1], votes: norm.R, seats: rSeats },
        ];
        ES.hemicycle(hcDiv, rows, {
          total: totalS,
          majority: majS,
          centerLabel: dSeats + iSeats >= majS ? 'DEM' : 'GOP',
          subtitle: `Majority: ${majS}`,
        });
        barDiv.innerHTML = '';
        barDiv.appendChild(ui.seatBar(rows, totalS, majS, { label: `${majS} seats required for chamber control`, unit: 'seats' }));
        tblDiv.innerHTML = '';
        tblDiv.appendChild(
          ui.resultsTable(rows, {
            nameLabel: 'Caucus & Leader',
            columns: [
              { key: 'votes', label: 'National Ballot %', fmt: (v) => fmt(v, 1) + '%' },
              { key: 'seats', label: isSen ? 'Senators (100)' : 'Representatives (435)', fmt: (v) => `<b>${v}</b>` },
            ],
          })
        );
      }
      updMid();
    }

    /* ------------------------------------------------------------------- */
    /* MODE 6: 2025 NEW YORK CITY MAYORAL ELECTION (MAP-FIRST EXECUTIVE)   */
    /* ------------------------------------------------------------------- */
    function renderNYC(L) {
      const slCard = ui.card('2025 New York City Mayoral Election (Nov 4, 2025)');
      slCard.card.dataset.esFixedRole = 'sim-left';
      L.left.appendChild(slCard.card);
      const sl = ui.sliders(NYC_GENERAL, state.nyc, { max: 75, step: 0.1, onChange: () => updNYC() });
      slCard.body.appendChild(sl.el);

      const heroCard = ui.card('2025 New York City Mayor-Elect & Citywide Vote Share');
      heroCard.card.dataset.esFixedRole = 'pres-hero';
      L.right.appendChild(heroCard.card);
      const heroDiv = el('div');
      heroCard.body.appendChild(heroDiv);

      const mapCard = ui.card('New York City 5 Boroughs Map (Click Borough to Flip Winner)');
      mapCard.card.dataset.esFixedRole = 'pres-map';
      L.right.appendChild(mapCard.card);
      const mapWrap = el('div', { class: 'map-wrap' });
      mapCard.body.appendChild(mapWrap);

      const tblCard = ui.card('2025 NYC Mayoral Detailed Candidate Breakdown');
      tblCard.card.dataset.esFixedRole = 'results';
      L.right.appendChild(tblCard.card);
      const tblDiv = el('div');
      tblCard.body.appendChild(tblDiv);

      const tip = ui.tooltip();
      const svg = d3.select(mapWrap).append('svg').attr('viewBox', '0 0 460 360');
      const proj = d3.geoMercator().fitExtent([[18, 18], [442, 342]], window.GEO_NYC);
      const path = d3.geoPath(proj);

      const bPaths = svg
        .append('g')
        .selectAll('path')
        .data(window.GEO_NYC.features)
        .join('path')
        .attr('class', 'unit')
        .attr('d', path)
        .on('click', (e, d) => {
          const bid = d.properties.id;
          const ids = NYC_GENERAL.map((x) => x.id);
          const cur = state.nycOverrides[bid] || ids[0];
          state.nycOverrides[bid] = ids[(ids.indexOf(cur) + 1) % ids.length];
          updNYC();
        })
        .on('mouseenter', (e, d) => tip.show(e, `<b>${d.properties.name}</b><br>Click to flip borough winner`))
        .on('mousemove', (e) => tip.move(e))
        .on('mouseleave', () => tip.hide());

      svg
        .append('g')
        .selectAll('text')
        .data(window.GEO_NYC.features)
        .join('text')
        .attr('transform', (d) => `translate(${path.centroid(d)})`)
        .text((d) => d.properties.code);

      function updNYC() {
        const norm = normalize(state.nyc, 100);
        bPaths.attr('fill', (d) => {
          const bid = d.properties.id;
          if (state.nycOverrides[bid]) return NYC_GENERAL.find((c) => c.id === state.nycOverrides[bid]).color;
          if (bid === 'NYC-STI' && norm.SLIWA > 5.0) return '#d8343b';
          return NYC_GENERAL.slice().sort((a, b) => (norm[b.id] || 0) - (norm[a.id] || 0))[0].color;
        });
        const sorted = NYC_GENERAL.map((c) => ({ ...c, votes: norm[c.id] || 0, seats: Math.round((norm[c.id] || 0) * 10) / 10 })).sort(
          (a, b) => b.votes - a.votes
        );

        heroDiv.innerHTML = '';
        const cards = el('div', { class: 'cands' });
        sorted.slice(0, 2).forEach((c, idx) => {
          cards.appendChild(
            el('div', { class: 'cand' + (idx === 0 ? ' win' : ''), style: { '--c': c.color } }, [
              el('div', { class: 'cand-top' }, [
                ES.partyLogo(c, { size: 'lg', countryId: 'usa' }),
                el('div', {}, [
                  el('div', { class: 'cname', text: c.leader }),
                  el('div', { class: 'cparty', text: c.name }),
                ]),
              ]),
              el('div', { class: 'cval', style: { color: c.color }, text: `${fmt(c.votes, 1)}%` }),
              idx === 0
                ? el('span', { class: 'badge', text: '★ ELECTED MAYOR OF NYC' })
                : el('span', { class: 'badge out', text: 'RUNNER-UP' }),
            ])
          );
        });
        heroDiv.appendChild(cards);
        heroDiv.appendChild(
          ui.seatBar(
            sorted.map((c) => ({ ...c, seats: c.votes })),
            100,
            50,
            { label: `Mayor-Elect: ${sorted[0].leader} (${fmt(sorted[0].votes, 2)}% citywide vote)`, unit: '%' }
          )
        );

        tblDiv.innerHTML = '';
        tblDiv.appendChild(
          ui.resultsTable(sorted, {
            nameLabel: 'NYC Mayoral Candidate',
            columns: [{ key: 'votes', label: 'Citywide Vote %', fmt: (v) => `<b>${fmt(v, 2)}%</b>` }],
          })
        );

        if (ES.workspace && ES.workspace.setPresidentialProjection) {
          ES.workspace.setPresidentialProjection({
            candidates: sorted,
            total: 100,
            majority: 50,
            unit: '%',
            badge: '5 Boroughs',
            mapLabel: 'Mayoral map',
            mapDesc: 'Interactive NYC 5-boroughs map & citywide candidate scoreboard',
          });
        }
      }
      updNYC();
    }

    function rebuild() {
      root.innerHTML = '';
      render(root);
    }
  }

  ES.register({
    id: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    title: 'United States – Presidential Map, Primaries, 2026 Midterms & NYC Mayor',
    subtitle: 'Electoral College Map (538 EV · 74 U.S. Politicians) · 50-State Dem & GOP Primaries · 2026 Senate & House',
    render,
  });
})();
