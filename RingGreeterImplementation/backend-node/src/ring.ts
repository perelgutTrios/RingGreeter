import { RingApi, RingCamera } from 'ring-client-api';
import { cfg } from './config.js';

let api: RingApi | null = null;

export async function getRingApi() {
  if (!api) {
    api = new RingApi({ refreshToken: cfg.ringRefreshToken });
  }
  return api;
}

export async function getSnapshotForLatestEvent(camera?: RingCamera): Promise<Buffer | null> {
  const api = await getRingApi();
  const cams = await api.getCameras();
  const cam = camera ?? cams[0];
  if (!cam) return null;
  try {
    const buf = await cam.getSnapshot();
    return buf;
  } catch (e) {
    console.error('snapshot failed', e);
    return null;
  }
}
