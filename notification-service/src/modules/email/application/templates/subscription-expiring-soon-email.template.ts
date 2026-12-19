export interface SubscriptionExpiringSoonEmailTemplateData {
  ownerFirstName: string;
  businessName: string;
  planName: string;
  // P.sh. "nesër, të hënën 21.12.2026, në orën 14:30"
  endsAt: string;
  billingUrl: string;
}

export function buildSubscriptionExpiringSoonEmailHtml(data: SubscriptionExpiringSoonEmailTemplateData): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; background: #f4f4f5; padding: 24px;">
        <div style="max-width: 480px; margin: 0 auto; background: #fff; padding: 32px; border-radius: 8px;">
          <h2 style="color: #111;">Përshëndetje ${escapeHtml(data.ownerFirstName)},</h2>
          <p style="color: #444; line-height: 1.5;">
            Rinovimi automatik për <strong>${escapeHtml(data.businessName)}</strong> është i çaktivizuar,
            prandaj plani <strong>${escapeHtml(data.planName)}</strong> përfundon
            <strong>${escapeHtml(data.endsAt)}</strong>.
          </p>
          <p style="color: #444; line-height: 1.5;">
            Pas kësaj, biznesi kalon automatikisht në planin <strong>Falas</strong> dhe disa funksione
            (si asistenti AI) mund të kufizohen. Nëse doni ta mbani planin, mjafton të aktivizoni
            rinovimin automatik para kësaj date.
          </p>
          <a href="${data.billingUrl}"
             style="display:inline-block;margin-top:16px;padding:12px 24px;background:#111;color:#fff;
                    text-decoration:none;border-radius:6px;">
            Aktivizo rinovimin
          </a>
          <p style="color: #666; font-size: 13px; line-height: 1.5; margin-top: 24px;">
            Nëse keni vendosur të kaloni në planin Falas, nuk keni nevojë të bëni asgjë.
          </p>
          <p style="color: #999; font-size: 12px; margin-top: 16px;">
            Ky është një njoftim automatik nga sistemi.
          </p>
        </div>
      </body>
    </html>
  `;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}