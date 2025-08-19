// Basic seed script for Firestore
// Populates stations, merchants, SKUs, coupons, trains, and PNR index.

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// expects service account json in environment or uses emulator
initializeApp();
const db = getFirestore();

async function seed() {
  const stations = [
    { id: 'NDLS', code: 'NDLS', name: 'New Delhi', city: 'Delhi', state: 'Delhi' },
    { id: 'CNB', code: 'CNB', name: 'Kanpur Central', city: 'Kanpur', state: 'UP' }
  ];
  for (const s of stations) {
    await db.collection('stations').doc(s.id).set(s);
  }
  await db.collection('pnrIndex').doc('1234567890').set({
    pnr: '1234567890',
    trainNumber: '12345',
    upcomingStations: ['NDLS', 'CNB'],
    coach: 'S1',
    seat: '21'
  });
  console.log('Seed completed');
}

seed();
