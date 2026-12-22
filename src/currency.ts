/** Canonical resource and power icons. These match the top HUD bar exactly. */

export type PayKind = "iron" | "crystal" | "rare" | "watts";

export const CURRENCY_SVG: Record<PayKind, string> = {
  iron: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 15.6 7.4 8.2h9.2l3.2 7.4-3.4 4.2H7.6z" fill="#c4a574"/><path d="M7.6 8.4h8.8l1.8 4.2H5.8z" fill="#e8d3a8"/><path d="M8.4 13.2h7.2v3.4H8.4z" fill="#8d7350"/><path d="M10.2 9.4h3.6v1.6h-3.6z" fill="#fff4dc"/></svg>`,
  crystal: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4 19.2 9.2 12 21.6 4.8 9.2z" fill="#7c3aed"/><path d="M12 4.2 17.4 9.4 12 19.2 6.6 9.4z" fill="#c4b5fd"/><path d="M12 4.2v15" stroke="#f5f3ff" stroke-width="1.1"/><path d="M6.8 9.4h10.4" stroke="#ede9fe" stroke-width="1"/></svg>`,
  rare: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 14.4 8.4 20.6 9.1 16.2 13.2 17.6 19.4 12 16.2 6.4 19.4 7.8 13.2 3.4 9.1 9.6 8.4z" fill="#34d399"/><path d="M12 5.2 13.6 9.2 17.8 9.6 14.6 12.4 15.6 16.6 12 14.4 8.4 16.6 9.4 12.4 6.2 9.6 10.4 9.2z" fill="#a7f3d0"/></svg>`,
  watts: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 2.4 6.2 13.2h5.2L10.2 21.6 18 10.2h-5.2z" fill="#facc15"/><path d="M13.2 4.2 8.2 12.4h4.2L11.4 19.2 16.4 11h-4z" fill="#fde68a"/></svg>`,
};

export interface PayBits {
  iron?: number;
  crystal?: number;
  rare?: number;
  watts?: number;
  prefix?: string;
  suffix?: string;
  /** When true, show a zero iron amount. Costs always show iron. */
  showIron?: boolean;
}

export function currencyIcon(kind: PayKind, className = "hv-pay-ico"): HTMLElement {
  const span = document.createElement("span");
  span.className = className;
  span.innerHTML = CURRENCY_SVG[kind];
  span.setAttribute("aria-hidden", "true");
  return span;
}

export function payLabel(bits: PayBits): string {
  const parts: string[] = [];
  if (bits.prefix) parts.push(bits.prefix);
  if (bits.showIron || (bits.iron ?? 0) > 0) parts.push(`${bits.iron ?? 0} iron`);
  if ((bits.crystal ?? 0) > 0) parts.push(`${bits.crystal} crystal`);
  if ((bits.rare ?? 0) > 0) parts.push(`${bits.rare} rare`);
  if (bits.watts != null) parts.push(`${bits.watts} W`);
  if (bits.suffix) parts.push(bits.suffix);
  return parts.join(" ");
}

export function payNode(bits: PayBits, className = "hv-pay"): HTMLElement {
  const wrap = document.createElement("span");
  wrap.className = className;
  if (bits.prefix) {
    const pre = document.createElement("span");
    pre.textContent = bits.prefix;
    wrap.append(pre);
  }
  const add = (kind: PayKind, amount: number | string) => {
    const bit = document.createElement("span");
    bit.className = `hv-pay-bit hv-pay-${kind}`;
    const num = document.createElement("b");
    num.textContent = String(amount);
    bit.append(currencyIcon(kind), num);
    wrap.append(bit);
  };
  if (bits.showIron || (bits.iron ?? 0) > 0) add("iron", bits.iron ?? 0);
  if ((bits.crystal ?? 0) > 0) add("crystal", bits.crystal ?? 0);
  if ((bits.rare ?? 0) > 0) add("rare", bits.rare ?? 0);
  if (bits.watts != null) add("watts", bits.watts);
  if (bits.suffix) {
    const suf = document.createElement("span");
    suf.textContent = bits.suffix;
    wrap.append(suf);
  }
  wrap.setAttribute("aria-label", payLabel(bits));
  return wrap;
}

export function costBits(iron: number, crystal: number, rare = 0, extra?: Partial<PayBits>): PayBits {
  return { iron, crystal, rare, showIron: true, ...extra };
}
