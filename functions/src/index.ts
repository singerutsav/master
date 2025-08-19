import * as functions from 'firebase-functions';
import { getJourneyByPNR } from './pnr';

export const api = {
  getJourneyByPNR: functions.https.onRequest(async (req, res) => {
    const pnr = req.query.pnr as string;
    const data = getJourneyByPNR(pnr);
    res.json(data);
  })
};
