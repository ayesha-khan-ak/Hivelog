import React, { createContext, useContext, useMemo, useState } from 'react';

// Shared app data, so any screen in any navigator can read/update it.
const ApiaryContext = createContext(null);

const initialHives = [
  { id: 'h1', name: 'Sidr Hive 01', location: 'Karak', breed: 'Apis mellifera', queenYear: 2025, strength: 'Strong' },
  { id: 'h2', name: 'Acacia Hive 02', location: 'Swat', breed: 'Apis mellifera', queenYear: 2024, strength: 'Medium' },
  { id: 'h3', name: 'Wild Comb 03', location: 'Abbottabad', breed: 'Apis cerana', queenYear: 2025, strength: 'Weak' },
];

const initialInspections = [
  { id: 'i1', hiveId: 'h1', date: '2026-10-02', queenSeen: true, broodFrames: 7, varroa: 1, mood: 'Calm', notes: 'Sidr flow started, adding a super soon.' },
  { id: 'i2', hiveId: 'h2', date: '2026-10-04', queenSeen: false, broodFrames: 4, varroa: 4, mood: 'Defensive', notes: 'High mite count, plan oxalic treatment.' },
  { id: 'i3', hiveId: 'h3', date: '2026-10-06', queenSeen: true, broodFrames: 2, varroa: 2, mood: 'Calm', notes: 'Small colony, consider feeding sugar syrup.' },
];

const initialHarvests = [
  { id: 'r1', hiveId: 'h1', date: '2026-09-20', kg: 8.5, type: 'Sidr (Beri)' },
  { id: 'r2', hiveId: 'h2', date: '2026-09-25', kg: 5.0, type: 'Acacia (Phulai)' },
];

export function ApiaryProvider({ children }) {
  const [hives, setHives] = useState(initialHives);
  const [inspections, setInspections] = useState(initialInspections);
  const [harvests, setHarvests] = useState(initialHarvests);

  const addHive = (hive) =>
    setHives((prev) => [...prev, { ...hive, id: 'h' + Date.now() }]);

  const addInspection = (inspection) =>
    setInspections((prev) => [{ ...inspection, id: 'i' + Date.now() }, ...prev]);

  const addHarvest = (harvest) =>
    setHarvests((prev) => [{ ...harvest, id: 'r' + Date.now() }, ...prev]);

  const getHive = (id) => hives.find((h) => h.id === id);

  // Alerts are derived from data: weak colonies and high mite counts.
  const alerts = useMemo(() => {
    const list = [];
    hives.forEach((h) => {
      if (h.strength === 'Weak') {
        list.push({ id: 'a-w-' + h.id, hiveId: h.id, level: 'warn', text: `${h.name} is a weak colony – consider feeding.` });
      }
    });
    inspections.forEach((i) => {
      if (i.varroa >= 3) {
        const hive = hives.find((h) => h.id === i.hiveId);
        list.push({ id: 'a-v-' + i.id, hiveId: i.hiveId, level: 'danger', text: `${hive?.name}: varroa ${i.varroa}/100 bees on ${i.date} – treat now.` });
      }
      if (!i.queenSeen) {
        const hive = hives.find((h) => h.id === i.hiveId);
        list.push({ id: 'a-q-' + i.id, hiveId: i.hiveId, level: 'warn', text: `${hive?.name}: queen not seen on ${i.date} – check for eggs.` });
      }
    });
    return list;
  }, [hives, inspections]);

  return (
    <ApiaryContext.Provider
      value={{ hives, inspections, harvests, alerts, addHive, addInspection, addHarvest, getHive }}
    >
      {children}
    </ApiaryContext.Provider>
  );
}

export const useApiary = () => useContext(ApiaryContext);
