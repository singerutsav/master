export type JourneyInfo = {
  trainNumber: string;
  coach: string;
  seat: string;
  upcomingStations: { id: string; etaMinutes: number }[];
};

// Calls Firebase Cloud Function (mocked)
export async function fetchJourneyByPNR(pnr: string): Promise<JourneyInfo> {
  // In dev, return mock directly
  if (!pnr) {
    return Promise.resolve({
      trainNumber: '12345',
      coach: 'S1',
      seat: '21',
      upcomingStations: [
        { id: 'NDLS', etaMinutes: 30 },
        { id: 'CNB', etaMinutes: 120 }
      ]
    });
  }
  // TODO(real-pnr): integrate real PNR provider
  const res = await fetch(`https://us-central1-railmall-mock.cloudfunctions.net/getJourneyByPNR?pnr=${pnr}`);
  return (await res.json()) as JourneyInfo;
}
