import { epochMs } from "~/design/epoch";
import { type Scene, draw, sizeOf } from "./scenes";
import { FPS, beeps } from "./video";

// What HA sends back for a WebRTC offer.
export type OfferEvent =
  | { type: "session"; session_id: string }
  | { type: "answer"; answer: string }
  | { type: "candidate"; candidate: RTCIceCandidateInit }
  | { type: "error"; code: string; message: string };

const connections = new Map<string, RTCPeerConnection>();
let count = 0;

export const addCandidate = async (session: string, candidate: RTCIceCandidateInit) =>
  connections.get(session)?.addIceCandidate(candidate);

// The live picture and sound of a scene.
const record = (scene: Scene) => {
  const [width, height] = sizeOf(scene);
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  const ctx = canvas.getContext("2d")!;
  const now = () => Temporal.Now.instant().epochMilliseconds;
  const paint = () => draw(ctx, width, height, scene, now(), []);
  paint();
  const timer = setInterval(paint, 1000 / FPS);
  const audio = new AudioContext();
  const sound = audio.createBufferSource();
  const start = epochMs(now());
  sound.buffer = beeps(scene, { start, end: epochMs(start + 1000) });
  sound.loop = true;
  const speaker = audio.createMediaStreamDestination();
  sound.connect(speaker);
  sound.start();
  const [video] = canvas.captureStream(FPS).getVideoTracks() as [MediaStreamTrack];
  return {
    tracks: [video, ...speaker.stream.getTracks()],
    stop: () => {
      clearInterval(timer);
      void audio.close();
    },
  };
};

// Streams a scene to a WebRTC player on this page. Returns a function that ends the stream.
export const answerOffer = async (
  scene: Scene,
  offer: string,
  callback: (event: OfferEvent) => void,
): Promise<() => void> => {
  const session = `session${++count}`;
  const connection = new RTCPeerConnection();
  const { tracks, stop } = record(scene);
  connections.set(session, connection);
  connection.onicecandidate = ({ candidate }) => {
    if (candidate) callback({ type: "candidate", candidate: candidate.toJSON() });
  };
  const answer = async () => {
    await connection.setRemoteDescription({ type: "offer", sdp: offer });
    const stream = new MediaStream(tracks);
    const [video] = tracks.map((track) => connection.addTrack(track, stream));
    callback({ type: "session", session_id: session });
    await connection.setLocalDescription();
    // Browsers shrink the picture of a new connection otherwise.
    const parameters = video!.getParameters();
    parameters.degradationPreference = "maintain-resolution";
    await video!.setParameters(parameters);
    callback({ type: "answer", answer: connection.localDescription!.sdp });
  };
  // HA answers once the subscription is there.
  setTimeout(() => {
    answer().catch((err: unknown) => {
      // The player can leave while it connects.
      if (connections.has(session)) throw err;
    });
  });
  return () => {
    connections.delete(session);
    connection.close();
    stop();
  };
};
