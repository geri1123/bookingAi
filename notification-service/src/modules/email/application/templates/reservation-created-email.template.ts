export interface ReservationCreatedEmailTemplateData {
  businessName: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  startTime: string;
  endTime?: string; 
  // Dhomat/tavolinat, p.sh. ["Dhoma 101", "Dhoma 102"] -> "Dhoma 101 + 102".
  resourceNames?: string[];
  partySize?: number | null;
}

// ["Dhoma 101", "Dhoma 102"] -> "Dhoma 101 + 102"; emra te ndryshem -> "Dhoma 3 + Suita A".
function formatResourceNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  const parts = names.map((name) => /^(.*?)(\d+[A-Za-z]?)$/.exec(name.trim()));
  const prefix = parts[0]?.[1];
  const samePrefix = prefix !== undefined && prefix.trim() !== "" && parts.every((p) => p && p[1] === prefix);
  return samePrefix ? `${prefix}${parts.map((p) => p![2]).join(" + ")}` : names.join(" + ");
}

function placeLine(data: ReservationCreatedEmailTemplateData): string {
  const pieces: string[] = [];
  const names = data.resourceNames ?? [];
  if (names.length > 0) pieces.push(`<strong>${escapeHtml(formatResourceNames(names))}</strong>`);
  if (data.partySize) pieces.push(`${data.partySize} ${data.partySize === 1 ? "person" : "persona"}`);
  return pieces.length > 0
    ? `<p style="color: #444; line-height: 1.5; margin-top: 4px;">${pieces.join(" · ")}</p>`
    : "";
}

export function buildReservationCreatedEmailHtml(data: ReservationCreatedEmailTemplateData): string {
  const periodText = data.endTime
    ? `nga <strong>${escapeHtml(data.startTime)}</strong> deri <strong>${escapeHtml(data.endTime)}</strong>`
    : `për <strong>${escapeHtml(data.startTime)}</strong>`;

  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; background: #f4f4f5; padding: 24px;">
        <div style="max-width: 480px; margin: 0 auto; background: #fff; padding: 32px; border-radius: 8px;">
          <h2 style="color: #111;">📅 Rezervim i ri!</h2>
          <p style="color: #444; line-height: 1.5;">
            <strong>${escapeHtml(data.customerName)}</strong> (${escapeHtml(data.customerPhone)})
            ka rezervuar <strong>${escapeHtml(data.serviceName)}</strong> ${periodText}.
          </p>
          ${placeLine(data)}
          <p style="color: #999; font-size: 12px; margin-top: 24px;">
            Ky njoftim u dërgua automatikisht nga ${escapeHtml(data.businessName)} — sistemi i rezervimeve.
          </p>
        </div>
      </body>
    </html>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}