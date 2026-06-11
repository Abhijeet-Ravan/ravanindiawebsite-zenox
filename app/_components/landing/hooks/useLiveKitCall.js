import { useEffect, useRef, useState } from "react";
import { LIVEKIT_API } from "../../LandingData";

function loadLiveKitClient() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window is not available"));
  }

  if (window.LivekitClient) {
    return Promise.resolve(window.LivekitClient);
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      "script[data-livekit-client]",
    );

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => {
          if (window.LivekitClient) {
            resolve(window.LivekitClient);
          } else {
            reject(
              new Error("LiveKit loaded but window.LivekitClient missing"),
            );
          }
        },
        { once: true },
      );

      existingScript.addEventListener(
        "error",
        () => reject(new Error("LiveKit failed to load")),
        { once: true },
      );

      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/npm/livekit-client@2.9.1/dist/livekit-client.umd.js";
    script.async = true;
    script.dataset.livekitClient = "true";

    script.onload = () => {
      if (window.LivekitClient) {
        resolve(window.LivekitClient);
      } else {
        reject(new Error("LiveKit loaded but window.LivekitClient missing"));
      }
    };

    script.onerror = () => reject(new Error("LiveKit failed to load"));

    document.head.appendChild(script);
  });
}

export function useLiveKitCall({
  cfg,
  onClose,
  onConnected,
  audioClassName,
  endedCloseDelayMs,
  lockBodyScroll = true,
}) {
  const [status, setStatus] = useState("connecting");
  const [muted, setMuted] = useState(false);
  const roomRef = useRef(null);

  useEffect(() => {
    let aborted = false;
    if (lockBodyScroll) {
      document.body.style.overflow = "hidden";
    }

    async function connect() {
      if (!cfg?.agent_code) {
        setStatus("error");
        return;
      }

      try {
        const res = await fetch(LIVEKIT_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agent_code: cfg.agent_code,
            provider: "thunderemotionlite",
            schema_name: cfg.schema_name,
          }),
        });

        if (aborted) return;

        const data = await res.json().catch(() => null);

        if (aborted) return;

        if (
          !res.ok ||
          !data?.success ||
          !data.response?.token ||
          !data.response?.url
        ) {
          console.error("Room creation failed:", {
            status: res.status,
            statusText: res.statusText,
            data,
            agentCode: cfg.agent_code,
            schemaName: cfg.schema_name,
          });

          throw new Error(data?.message || "Room failed");
        }

        const { token, url } = data.response;

        const LC = await loadLiveKitClient();

        if (aborted) return;

        const room = new LC.Room({
          adaptiveStream: true,
          dynacast: true,
        });

        room.on(LC.RoomEvent.TrackSubscribed, (track) => {
          if (track.kind === "audio") {
            const el = track.attach();
            el.className = audioClassName;
            document.body.appendChild(el);
          }
        });

        room.on(LC.RoomEvent.TrackUnsubscribed, (track) => {
          track.detach().forEach((el) => el.remove());
        });

        room.on(LC.RoomEvent.Disconnected, () => {
          roomRef.current = null;
          setStatus("ended");
          setMuted(false);

          document
            .querySelectorAll(`audio.${audioClassName}`)
            .forEach((el) => el.remove());

          setTimeout(onClose, endedCloseDelayMs);
        });

        await room.connect(url, token);

        if (aborted) {
          room.disconnect();
          return;
        }

        await room.localParticipant.setMicrophoneEnabled(true);

        if (aborted) {
          room.disconnect();
          return;
        }

        roomRef.current = room;
        onConnected?.();
        setStatus("connected");
      } catch (error) {
        console.error("Specialized LiveKit connection failed:", error);

        if (!aborted) {
          setStatus("error");
        }
      }
    }

    connect();

    return () => {
      aborted = true;

      if (roomRef.current) {
        try {
          roomRef.current.disconnect();
        } catch {}

        roomRef.current = null;
      }

      document
        .querySelectorAll(`audio.${audioClassName}`)
        .forEach((el) => el.remove());

      if (lockBodyScroll) {
        document.body.style.overflow = "";
      }
    };
  }, [
    audioClassName,
    cfg,
    endedCloseDelayMs,
    lockBodyScroll,
    onClose,
    onConnected,
  ]);

  function endCall() {
    if (roomRef.current) {
      try {
        roomRef.current.disconnect();
      } catch {}

      roomRef.current = null;
    }

    document
      .querySelectorAll(`audio.${audioClassName}`)
      .forEach((el) => el.remove());

    onClose();
  }

  function toggleMute() {
    if (!roomRef.current) return;

    const next = !muted;

    try {
      roomRef.current.localParticipant.setMicrophoneEnabled(!next);
    } catch {}

    setMuted(next);
  }

  return { status, muted, endCall, toggleMute };
}
