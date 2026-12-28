// 28 states + 8 union territories. The API keeps its own copy of the names in
// apps/api/src/routes/partners.js — keep the two in sync.
export const INDIAN_STATES = [
  { name: 'Andhra Pradesh', group: 'State' },
  { name: 'Arunachal Pradesh', group: 'State' },
  { name: 'Assam', group: 'State' },
  { name: 'Bihar', group: 'State' },
  { name: 'Chhattisgarh', group: 'State', aliases: ['Chattisgarh'] },
  { name: 'Goa', group: 'State' },
  { name: 'Gujarat', group: 'State' },
  { name: 'Haryana', group: 'State' },
  { name: 'Himachal Pradesh', group: 'State' },
  { name: 'Jharkhand', group: 'State' },
  { name: 'Karnataka', group: 'State' },
  { name: 'Kerala', group: 'State' },
  { name: 'Madhya Pradesh', group: 'State', aliases: ['MP'] },
  { name: 'Maharashtra', group: 'State', aliases: ['Mumbai', 'Pune'] },
  { name: 'Manipur', group: 'State' },
  { name: 'Meghalaya', group: 'State' },
  { name: 'Mizoram', group: 'State' },
  { name: 'Nagaland', group: 'State' },
  { name: 'Odisha', group: 'State', aliases: ['Orissa'] },
  { name: 'Punjab', group: 'State' },
  { name: 'Rajasthan', group: 'State' },
  { name: 'Sikkim', group: 'State' },
  { name: 'Tamil Nadu', group: 'State', aliases: ['Tamilnadu', 'Chennai', 'TN'] },
  { name: 'Telangana', group: 'State', aliases: ['Hyderabad'] },
  { name: 'Tripura', group: 'State' },
  { name: 'Uttar Pradesh', group: 'State', aliases: ['UP'] },
  { name: 'Uttarakhand', group: 'State', aliases: ['Uttaranchal'] },
  { name: 'West Bengal', group: 'State', aliases: ['Kolkata', 'WB'] },
  { name: 'Andaman and Nicobar Islands', group: 'Union Territory', aliases: ['Port Blair'] },
  { name: 'Chandigarh', group: 'Union Territory' },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', group: 'Union Territory', aliases: ['Daman', 'Diu', 'Silvassa'] },
  { name: 'Delhi', group: 'Union Territory', aliases: ['New Delhi', 'NCT', 'NCR'] },
  { name: 'Jammu and Kashmir', group: 'Union Territory', aliases: ['J&K', 'Srinagar'] },
  { name: 'Ladakh', group: 'Union Territory', aliases: ['Leh'] },
  { name: 'Lakshadweep', group: 'Union Territory' },
  { name: 'Puducherry', group: 'Union Territory', aliases: ['Pondicherry', 'Pondy'] }
];

export const STATE_NAMES = INDIAN_STATES.map((state) => state.name);

const STATE_LOOKUP = new Set(STATE_NAMES.map((name) => name.toLowerCase()));

export const isIndianState = (value) =>
  STATE_LOOKUP.has(String(value || '').trim().toLowerCase());

// Best matches first: name starts with the query, then contains it, then alias.
export const searchStates = (query) => {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return INDIAN_STATES;

  const startsWith = [];
  const contains = [];
  const aliasMatch = [];

  for (const state of INDIAN_STATES) {
    const name = state.name.toLowerCase();
    if (name.startsWith(q)) startsWith.push(state);
    else if (name.includes(q)) contains.push(state);
    else if ((state.aliases || []).some((alias) => alias.toLowerCase().includes(q)))
      aliasMatch.push(state);
  }

  return [...startsWith, ...contains, ...aliasMatch];
};
