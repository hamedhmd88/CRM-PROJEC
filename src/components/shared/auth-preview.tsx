"use client";

import { useState } from "react";
import { GripVertical, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { usePreferences } from "@/components/providers";

/** The preview is an interactive illustration; its arrangement never changes CRM data. */
export function AuthPreview() {
  const { locale } = usePreferences();
  const fa = locale === "fa-IR";
  const [rows, setRows] = useState([0, 1, 2, 3]);
  const [detailFirst, setDetailFirst] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  function move(from: number, to: number) {
    if (to < 0 || to >= rows.length || from === to) return;
    setRows(current => { const next = [...current]; const [item] = next.splice(from, 1); next.splice(to, 0, item); return next; });
  }
  const list = <div className="auth-preview-list">
    {rows.map((id, index) => <div className="auth-preview-row" key={id} draggable
      onDragStart={event => { setDrag(index); event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", String(id)); }}
      onDragOver={event => event.preventDefault()} onDragEnd={() => setDrag(null)}
      onDrop={event => { event.preventDefault();
        if (event.dataTransfer.getData("text/plain") === "detail") setDetailFirst(!detailFirst);
        else if (drag !== null) move(drag, index);
        setDrag(null); }}>
      <i /><span><b /><small /></span>
      <button type="button" className="preview-grip" aria-label={fa ? "جابه‌جایی ردیف با کلیدهای بالا و پایین" : "Move row with up and down arrow keys"}
        onKeyDown={event => { if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault(); move(index, index + (event.key === "ArrowUp" ? -1 : 1));
        } }}><GripVertical size={16} /></button>
    </div>)}
  </div>;
  const detail = <div className="auth-preview-detail" draggable
    onDragStart={event => { event.dataTransfer.setData("text/plain", "detail"); }}
    onDragOver={event => event.preventDefault()} onDrop={event => {
      event.preventDefault();
      const source = event.dataTransfer.getData("text/plain");
      if (source !== "detail" && source !== "") setDetailFirst(!detailFirst);
    }}>
    <span className="auth-preview-avatar" /><b /><small />
    <div className="auth-preview-tabs"><span /><span /><span /></div>
    <div className="auth-preview-section"><i /><span /><span /></div>
    <div className="auth-preview-section"><i /><span /><span /></div>
  </div>;
  return <aside className="auth-preview" aria-label={fa ? "پیش‌نمایش تعاملی" : "Interactive preview"}>
    <div className="auth-preview-window" data-collapsed={collapsed}>
      <div className="auth-preview-rail"><button type="button" className="preview-toggle"
        aria-label={fa ? "باز و بسته کردن نوار کناری" : "Toggle preview sidebar"} aria-expanded={!collapsed}
        onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}</button>
        {!collapsed && <><span>▤</span><span>▦</span><span>◫</span></>}
      </div>
      <div className="auth-preview-main">
        <div className="auth-preview-head"><strong>{fa ? "مخاطبان" : "Contacts"}</strong>
          <button type="button" className="preview-swap" onClick={() => setDetailFirst(!detailFirst)}>
            {fa ? "تغییر چیدمان" : "Swap panels"}</button></div>
        <div className="auth-preview-body" data-detail-first={detailFirst}>{detailFirst ? <>{detail}{list}</> : <>{list}{detail}</>}</div>
      </div>
    </div>
    <p className="auth-preview-caption">{fa ? "پیش‌نمایش تعاملی فضای کاری" : "Interactive workspace preview"}</p>
  </aside>;
}
