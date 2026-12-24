// Shared by the VWA action lab and the embedded d0/d4 contact sheet.
// The caller owns the playback clock (including hitstop and preview repeats).
const actionReviewTimeline = {
  compile(clip) {
    const { frameCount, frameDurationsMs, perFrame, activePeakFrame } = clip;
    if (!frameCount || frameDurationsMs?.length !== frameCount || perFrame?.length !== frameCount ||
        !Number.isInteger(activePeakFrame) || activePeakFrame < 0 || activePeakFrame >= frameCount) {
      throw new Error('V6 帧数或峰值帧无效');
    }
    const edges = [0];
    frameDurationsMs.forEach((ms, i) => {
      const pose = perFrame[i];
      if (!Number.isFinite(ms) || ms <= 0 || pose?.durationMs !== ms || pose.f !== i ||
          ![pose.elbowR, pose.elbowL, pose.rootOffsetX, pose.airLiftMm].every(Number.isFinite)) {
        throw new Error('V6 帧数据无效 f' + i);
      }
      edges.push(edges[i] + ms);
    });
    const durationMs = edges[frameCount];
    return {
      edges, durationMs, perFrame, activePeakFrame,
      peakStart: edges[activePeakFrame], peakEnd: edges[activePeakFrame + 1],
      frameAt(elapsedMs, loop = clip.loop) {
        // Seconds accumulated at 60 Hz can land just below an exact ms boundary.
        const ms = Math.max(0, Math.round(elapsedMs * 1e6) / 1e6);
        const time = loop ? ms % durationMs : ms;
        for (let f = 0; f < frameCount - 1; f++) {
          if (time < edges[f + 1]) return f;
        }
        return frameCount - 1;
      },
    };
  },
  elbowWarning(pose) {
    return [pose.elbowR, pose.elbowL].some(angle => angle < 25 || angle > 162);
  },
  elbowLabel(pose) {
    return `右肘 ${pose.elbowR}° · 左肘 ${pose.elbowL}°${this.elbowWarning(pose) ? ' ⚠ 超出 25°–162°' : ''}`;
  },
};
