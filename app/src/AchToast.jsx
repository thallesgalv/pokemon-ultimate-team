// Aviso de conquista desbloqueada, igual em todas as telas. Os campos v.ach* vêm do installAchToasts (ach-toast.js).
// Conquista de insígnia mostra a própria insígnia; as outras, o troféu.
import React from 'react';
import { S } from './dc.js';

export function AchToast({ v }) {
  if (!v.achOn) return null;
  return (
    <div role="status" className={String(v.achCls ?? "ach-toast")} style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}>
      {v.achBadge
        ? <img src={v.achBadge} width="34" height="34" alt="" style={S("flex-shrink: 0; margin: -4px; object-fit: contain; image-rendering: pixelated")} />
        : <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg>}
      <span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}<span role="img" aria-label={String(v.achRewardAria ?? "")} style={S("display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: #B57EDC")}>{v.achReward}<span aria-hidden="true" style={S("width: 9px; height: 9px; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span></span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div>
  );
}
