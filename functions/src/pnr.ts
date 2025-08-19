export interface Journey {
  trainNumber: string;
  coach: string;
  seat: string;
  upcomingStations: { id: string; etaMinutes: number }[];
}

const MOCK_PNRS: Record<string, Journey> = {
  '1234567890': {
    trainNumber: '12345',
    coach: 'S1',
    seat: '21',
    upcomingStations: [
      { id: 'NDLS', etaMinutes: 30 },
      { id: 'CNB', etaMinutes: 120 }
    ]
  }
};

export function getJourneyByPNR(pnr: string): Journey {
  return MOCK_PNRS[pnr] || {
    trainNumber: '00000',
    coach: 'S1',
    seat: '00',
    upcomingStations: []
  };
}
