"use client";

import { useEffect } from "react";
import { DEMO_WIDGET_CONFIG } from "../../../LandingData";

function DemoWidgetScript() {
  useEffect(() => {
    const { API_URL, PAYLOAD, VIDEO_URL, DAILY_LIMIT, LS_COUNT, LS_DATE } =
      DEMO_WIDGET_CONFIG;

    const el = (id) => document.getElementById(id);
    const orbContainer = el("orbContainer"),
      loadingRing = el("loadingRing"),
      videoContainer = el("videoContainer"),
      agentVideo = el("agentVideo"),
      tapText = el("tapText"),
      tagline = el("tagline"),
      liveBadge = el("liveBadge"),
      endCallBtn = el("endCallBtn"),
      muteBtn = el("muteBtn"),
      callControls = el("callControls"),
      statusText = el("statusText"),
      widgetCard = el("widgetCard"),
      audioCanvas = el("audioCanvas"),
      audioRing = el("audioRing"),
      demoTrialBadge = el("demoTrialBadge"),
      demoLimitOverlay = el("demoLimitOverlay");
    let room = null,
      isConnected = false,
      isConnecting = false,
      audioCtx = null,
      analyser = null,
      animFrameId = null,
      isMuted = false,
      hasRemoteVideo = false;

    /* ── Rate limiting helpers ── */
    function todayStr() {
      return new Date().toISOString().slice(0, 10);
    }
    function getUsed() {
      if (localStorage.getItem(LS_DATE) !== todayStr()) return 0;
      return parseInt(localStorage.getItem(LS_COUNT) || "0", 10);
    }
    function recordUsage() {
      const used = getUsed() + 1;
      localStorage.setItem(LS_DATE, todayStr());
      localStorage.setItem(LS_COUNT, String(used));
      return used;
    }
    function syncTrialBadge() {
      const used = getUsed();
      const remaining = Math.max(0, DAILY_LIMIT - used);
      if (demoTrialBadge) {
        demoTrialBadge.textContent =
          remaining > 0
            ? `${remaining}/${DAILY_LIMIT} free tests left`
            : "Daily limit reached";
        demoTrialBadge.classList.toggle(
          "trial-low",
          remaining <= 2 && remaining > 0,
        );
        demoTrialBadge.classList.toggle("trial-done", remaining === 0);
      }
    }
    function showLimitBlocked() {
      demoLimitOverlay?.classList.add("visible");
      widgetCard?.classList.add("demo-blocked");
      if (tapText) tapText.style.display = "none";
      if (tagline) tagline.style.display = "none";
    }
    function isBlocked() {
      return getUsed() >= DAILY_LIMIT;
    }

    /* ── Init badge on load ── */
    syncTrialBadge();
    if (isBlocked()) showLimitBlocked();
    function setStatus(msg) {
      if (!statusText) return;
      statusText.textContent = msg;
      statusText.classList.toggle("visible", !!msg);
    }
    function initAudioVisualizer(audioTrack) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const stream = new MediaStream([audioTrack.mediaStreamTrack]);
        const source = audioCtx.createMediaStreamSource(stream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        const bufferLength = analyser.frequencyBinCount,
          dataArray = new Uint8Array(bufferLength);
        const size = 244;
        audioCanvas.width = size;
        audioCanvas.height = size;
        const ctx = audioCanvas.getContext("2d");
        audioRing.classList.add("active");
        function drawRing() {
          animFrameId = requestAnimationFrame(drawRing);
          analyser.getByteFrequencyData(dataArray);
          ctx.clearRect(0, 0, size, size);
          const cx = size / 2,
            cy = size / 2,
            radius = size / 2 - 10;
          for (let i = 0; i < bufferLength; i++) {
            const angle = (i / bufferLength) * Math.PI * 2 - Math.PI / 2,
              val = dataArray[i] / 255;
            const barH = val * 18 + 2;
            const x1 = cx + Math.cos(angle) * radius,
              y1 = cy + Math.sin(angle) * radius;
            const x2 = cx + Math.cos(angle) * (radius + barH),
              y2 = cy + Math.sin(angle) * (radius + barH);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `rgba(232,83,30,${0.3 + val * 0.3})`;
            ctx.lineWidth = 2;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }
        drawRing();
      } catch (e) {}
    }
    function stopAudioVisualizer() {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (audioCtx) {
        audioCtx.close();
        audioCtx = null;
      }
      audioRing?.classList.remove("active");
    }
    function loadLiveKitClient() {
      if (window.LivekitClient) return Promise.resolve(window.LivekitClient);

      return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(
          "script[data-livekit-client]",
        );

        if (existingScript) {
          existingScript.addEventListener(
            "load",
            () => resolve(window.LivekitClient),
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
            reject(new Error("LiveKit failed to load"));
          }
        };
        script.onerror = () => reject(new Error("LiveKit failed to load"));
        document.head.appendChild(script);
      });
    }
    async function connectToRoom() {
      if (isConnecting || isConnected) return;
      if (isBlocked()) {
        showLimitBlocked();
        return;
      }
      const usedAfter = recordUsage();
      syncTrialBadge();
      if (usedAfter >= DAILY_LIMIT) {
        /* last test — will show blocked after this call ends */
      }
      isConnecting = true;
      loadingRing?.classList.add("active");
      if (tapText) tapText.textContent = "connecting...";
      if (tagline) tagline.style.opacity = "0.4";
      setStatus("Creating room...");
      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(PAYLOAD),
        });
        const data = await res.json();
        if (!data.success || !data.response?.token)
          throw new Error(data.message || "Failed");
        const { token, url } = data.response;
        setStatus("Connecting...");
        const LC = await loadLiveKitClient();
        room = new LC.Room({ adaptiveStream: true, dynacast: true });
        room.on(LC.RoomEvent.TrackSubscribed, (track) => {
          if (track.kind === "video") {
            hasRemoteVideo = true;
            agentVideo.removeAttribute("src");
            agentVideo.load();
            track.attach(agentVideo);
            agentVideo.muted = false;
            videoContainer?.classList.add("active");
          }
          if (track.kind === "audio") {
            const ae = track.attach();
            document.body.appendChild(ae);
            initAudioVisualizer(track);
          }
        });
        room.on(LC.RoomEvent.TrackUnsubscribed, (track) => {
          track.detach().forEach((el) => el.remove());
        });
        room.on(LC.RoomEvent.Disconnected, handleDisconnect);
        room.on(LC.RoomEvent.ParticipantConnected, () => setStatus(""));
        await room.connect(url, token);
        try {
          await room.localParticipant.setMicrophoneEnabled(true);
        } catch (e) {
          setStatus("Mic access needed");
        }
        if (agentVideo && !hasRemoteVideo) {
          agentVideo.src = VIDEO_URL;
          agentVideo.muted = true;
          agentVideo.play().catch(() => {});
        }
        videoContainer?.classList.add("active");
        isConnected = true;
        isConnecting = false;
        loadingRing?.classList.remove("active");
        widgetCard?.classList.add("connected");
        if (tapText) tapText.textContent = "speaking...";
        if (tagline) tagline.style.opacity = "0";
        liveBadge?.classList.add("visible");
        callControls?.classList.add("visible");
        setStatus("");
      } catch (err) {
        isConnecting = false;
        loadingRing?.classList.remove("active");
        if (tapText) tapText.textContent = "tap to talk";
        if (tagline) tagline.style.opacity = "1";
        setStatus("Connection failed. Tap to retry.");
        setTimeout(() => setStatus(""), 3000);
      }
    }
    function handleDisconnect() {
      if (room) {
        room.disconnect();
        room = null;
      }
      stopAudioVisualizer();
      isConnected = false;
      isConnecting = false;
      hasRemoteVideo = false;
      videoContainer?.classList.remove("active");
      if (agentVideo) {
        agentVideo.srcObject = null;
        agentVideo.src = "";
      }
      widgetCard?.classList.remove("connected");
      liveBadge?.classList.remove("visible");
      callControls?.classList.remove("visible");
      muteBtn?.classList.remove("muted");
      isMuted = false;
      if (tapText) tapText.textContent = "tap to talk";
      if (tagline) tagline.style.opacity = "1";
      setStatus("");
      document.querySelectorAll("audio").forEach((el) => el.remove());
      if (isBlocked()) {
        setTimeout(showLimitBlocked, 600);
      }
    }
    const handleOrbClick = () => {
      if (!isConnected) connectToRoom();
    };
    const handleVideoTimeUpdate = () => {
      if (agentVideo.src.includes(VIDEO_URL) && agentVideo.duration) {
        if (agentVideo.currentTime > agentVideo.duration - 0.2) {
          agentVideo.currentTime = Math.max(0, agentVideo.duration - 0.5);
          agentVideo.play().catch(() => {});
        }
      }
    };
    const handleEndClick = (e) => {
      e.stopPropagation();
      handleDisconnect();
    };
    const handleMuteClick = (e) => {
      e.stopPropagation();
      if (!isConnected || !room) return;
      isMuted = !isMuted;
      muteBtn.classList.toggle("muted", isMuted);
      try {
        room.localParticipant.setMicrophoneEnabled(!isMuted);
        if (tapText) tapText.textContent = isMuted ? "muted" : "speaking...";
      } catch (e) {}
    };

    orbContainer?.addEventListener("click", handleOrbClick);
    agentVideo?.addEventListener("timeupdate", handleVideoTimeUpdate);
    endCallBtn?.addEventListener("click", handleEndClick);
    muteBtn?.addEventListener("click", handleMuteClick);

    return () => {
      orbContainer?.removeEventListener("click", handleOrbClick);
      agentVideo?.removeEventListener("timeupdate", handleVideoTimeUpdate);
      endCallBtn?.removeEventListener("click", handleEndClick);
      muteBtn?.removeEventListener("click", handleMuteClick);
      handleDisconnect();
    };
  }, []);
  return null;
}

/* ─── Benchmark Charts ────────────────────────────────────────── */

export default DemoWidgetScript;
