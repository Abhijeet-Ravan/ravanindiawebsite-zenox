"use client";

import { useEffect } from "react";
import {
  BENCHMARK_CHART_OPTIONS,
  BENCHMARK_CONFIG,
  BENCHMARK_STATS,
} from "../../../LandingData";

function BenchCharts() {
  useEffect(() => {
    const BC = BENCHMARK_CONFIG.COLORS;
    const BN = BENCHMARK_CONFIG.NAMES;
    const SD = BENCHMARK_STATS.SPEED;
    const ED = BENCHMARK_STATS.EMOTION;
    const CD = BENCHMARK_STATS.COST;
    class BChart {
      constructor(cid, data, opts) {
        this.canvas = document.getElementById(cid);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        this.data = data;
        this.opts = opts;
        this.dpr = window.devicePixelRatio || 1;
        this.hovIdx = -1;
        this.points = [];
        this.handleResize = () => this.resize();
        this.resize();
        window.addEventListener("resize", this.handleResize);
      }
      resize() {
        const r = this.canvas.parentElement.getBoundingClientRect();
        this.w = r.width;
        this.h = r.height;
        this.canvas.width = this.w * this.dpr;
        this.canvas.height = this.h * this.dpr;
        this.canvas.style.width = this.w + "px";
        this.canvas.style.height = this.h + "px";
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        this.pad = { t: 36, r: 36, b: 46, l: 56 };
        this.pw = this.w - this.pad.l - this.pad.r;
        this.ph = this.h - this.pad.t - this.pad.b;
        this.draw(1);
      }
      toPixel(d) {
        const o = this.opts;
        let nx = o.invertX
          ? 1 - (d.x - o.xMin) / (o.xMax - o.xMin)
          : (d.x - o.xMin) / (o.xMax - o.xMin);
        let ny = 1 - (d.y - o.yMin) / (o.yMax - o.yMin);
        return {
          px: this.pad.l + nx * this.pw,
          py: this.pad.t + ny * this.ph,
          r: d.r,
        };
      }
      draw(progress) {
        const c = this.ctx,
          p = this.pad,
          o = this.opts;
        c.clearRect(0, 0, this.w, this.h);
        c.strokeStyle = "rgba(255,240,220,.03)";
        c.lineWidth = 1;
        c.setLineDash([3, 4]);
        for (let i = 0; i <= (o.yTicks || 5); i++) {
          const y = p.t + (this.ph / (o.yTicks || 5)) * i;
          c.beginPath();
          c.moveTo(p.l, y);
          c.lineTo(p.l + this.pw, y);
          c.stroke();
          const v = o.yMax - ((o.yMax - o.yMin) / (o.yTicks || 5)) * i;
          c.fillStyle = "#3d3830";
          c.font = '10px "JetBrains Mono"';
          c.textAlign = "right";
          c.fillText(o.yFmt ? o.yFmt(v) : v, p.l - 8, y + 3);
        }
        const xT =
          this.w < 280
            ? 2
            : this.w < 420
              ? Math.min(o.xTicks || 5, 3)
              : this.w < 560
                ? Math.min(o.xTicks || 5, 4)
                : o.xTicks || 5;
        for (let i = 0; i <= xT; i++) {
          const x = p.l + (this.pw / xT) * i;
          c.beginPath();
          c.moveTo(x, p.t);
          c.lineTo(x, p.t + this.ph);
          c.stroke();
          let v = o.invertX
            ? o.xMax - ((o.xMax - o.xMin) / xT) * i
            : o.xMin + ((o.xMax - o.xMin) / xT) * i;
          c.fillStyle = "#3d3830";
          c.textAlign = "center";
          c.fillText(o.xFmt ? o.xFmt(v) : v, x, p.t + this.ph + 18);
        }
        c.setLineDash([]);
        c.fillStyle = "#746b60";
        c.font = '9px "JetBrains Mono"';
        c.textAlign = "center";
        c.fillText(o.xLabel || "", p.l + this.pw / 2, this.h - 2);
        c.save();
        c.translate(10, p.t + this.ph / 2);
        c.rotate(-Math.PI / 2);
        c.fillText(o.yLabel || "", 0, 0);
        c.restore();
        this.points = [];
        this.data.forEach((d, i) => {
          const pt = this.toPixel(d),
            r = pt.r * Math.min(progress, 1),
            col = BC[d.id],
            hov = i === this.hovIdx,
            dr = hov ? r * 1.3 : r;
          const g = c.createRadialGradient(
            pt.px,
            pt.py,
            0,
            pt.px,
            pt.py,
            dr * 2.5,
          );
          g.addColorStop(0, col + "30");
          g.addColorStop(1, "transparent");
          c.fillStyle = g;
          c.beginPath();
          c.arc(pt.px, pt.py, dr * 2.5, 0, Math.PI * 2);
          c.fill();
          c.beginPath();
          c.arc(pt.px, pt.py, dr, 0, Math.PI * 2);
          c.fillStyle = col + (hov ? "ee" : "cc");
          c.fill();
          c.strokeStyle = col;
          c.lineWidth = hov ? 2.5 : 1.5;
          c.stroke();
          if (d.id === "agni") {
            c.strokeStyle = col + "40";
            c.lineWidth = 1;
            c.setLineDash([2, 3]);
            c.beginPath();
            c.arc(pt.px, pt.py, dr + 6, 0, Math.PI * 2);
            c.stroke();
            c.setLineDash([]);
          }
          c.font = `${hov ? "600" : "400"} 11px "DM Sans"`;
          c.fillStyle = hov ? col : "#b5ab9d";
          c.textAlign = "left";
          c.fillText(BN[d.id], pt.px + dr + 8, pt.py + 4);
          this.points.push({ ...pt, idx: i, data: d });
        });
      }
    }
    const btt = document.getElementById("benchTT"),
      bttN = document.getElementById("bttName"),
      bttR = document.getElementById("bttRows");
    const bcharts = {};
    const cleanupHandlers = [];
    function bLegend(id, data) {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = data
        .map(
          (d) =>
            `<div class="bench-legend-item"><div class="bench-legend-dot" style="background:${BC[d.id]}"></div>${BN[d.id]}</div>`,
        )
        .join("");
    }
    function bInit(id, data, opts) {
      const ch = new BChart("bc-" + id, data, opts);
      if (!ch.canvas) return;
      bcharts[id] = ch;
      bLegend("bl-" + id, data);
      let st = null;
      function anim(ts) {
        if (!st) st = ts;
        const p = Math.min((ts - st) / 800, 1);
        ch.draw(1 - Math.pow(1 - p, 3));
        if (p < 1) requestAnimationFrame(anim);
      }
      requestAnimationFrame(anim);
      const handleMouseMove = (e) => {
        const rect = ch.canvas.getBoundingClientRect(),
          mx = e.clientX - rect.left,
          my = e.clientY - rect.top;
        let f = -1;
        ch.points.forEach((pt, i) => {
          const dx = mx - pt.px,
            dy = my - pt.py;
          if (Math.sqrt(dx * dx + dy * dy) < pt.r + 10) f = i;
        });
        ch.hovIdx = f;
        ch.draw(1);
        if (f >= 0) {
          const d = ch.data[f];
          bttN.textContent = BN[d.id];
          bttN.style.color = BC[d.id];
          bttR.innerHTML = Object.entries(d.tip)
            .map(
              ([k, v]) =>
                `<div class="btt-row"><span>${k}</span><span class="btt-val">${v}</span></div>`,
            )
            .join("");
          btt.style.left =
            Math.min(e.clientX - rect.left + 16, ch.w - 220) + "px";
          btt.style.top = Math.max(e.clientY - rect.top - 80, 10) + "px";
          btt.classList.add("btt-show");
        } else {
          btt.classList.remove("btt-show");
        }
      };
      const handleMouseLeave = () => {
        ch.hovIdx = -1;
        ch.draw(1);
        btt.classList.remove("btt-show");
      };
      ch.canvas.addEventListener("mousemove", handleMouseMove);
      ch.canvas.addEventListener("mouseleave", handleMouseLeave);
      cleanupHandlers.push(() => {
        ch.canvas.removeEventListener("mousemove", handleMouseMove);
        ch.canvas.removeEventListener("mouseleave", handleMouseLeave);
        window.removeEventListener("resize", ch.handleResize);
      });
    }
    bInit("speed", SD, BENCHMARK_CHART_OPTIONS.speed);
    bInit("emotion", ED, BENCHMARK_CHART_OPTIONS.emotion);
    bInit("cost", CD, BENCHMARK_CHART_OPTIONS.cost);

    document.querySelectorAll(".bench-tab").forEach((tab) => {
      const handleTabClick = () => {
        const id = tab.dataset.bp?.replace("bp-", "");
        window.setTimeout(() => {
          if (id && bcharts[id]) bcharts[id].resize();
        }, 0);
      };
      tab.addEventListener("click", handleTabClick);
      cleanupHandlers.push(() =>
        tab.removeEventListener("click", handleTabClick),
      );
    });

    return () => cleanupHandlers.forEach((cleanup) => cleanup());
  }, []);
  return null;
}

export default BenchCharts;
