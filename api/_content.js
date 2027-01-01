// Wording and formatting shared by the PDF and the email.
export const labels={quotation:'QUOTATION',invoice:'INVOICE',receipt:'RECEIPT','agent-payout':'AGENT PAYOUT','green-fever-payout':'GREEN FEVER WORKER PAYOUT','payment-reminder':'PAYMENT REMINDER'};
export const help={
  quotation:'This quotation shows the calculated price of your booking. Confirm your booking within 3 days online or on WhatsApp. Prices are subject to change.',
  invoice:'Use the EFT bank details to secure your booking: pay within 3 days online or by EFT. Prices are subject to change. Send proof of payment via WhatsApp or email.',
  receipt:'This is proof that LINK has received your payment. Keep this document for your books or record keeping.',
  'agent-payout':'This statement records the agent payout for the work or services listed. Please review the line items and contact LINK if any detail needs clarification.',
  'green-fever-payout':'This statement records the Green Fever project worker payout for the work listed. Please review the details and contact LINK if any information needs correction.',
  'payment-reminder':'This is a friendly reminder that the payment shown remains outstanding. If payment has already been made, please send proof of payment so that our records can be updated.'
};
export const bank=[['Bank','FNB'],['Account type','Business / Savings'],['Account name','LINK (pty) LTD'],['Account number','63188345079'],['Branch code','256405'],['SWIFT code','FIRNZAJJ']];
export const regNo='2025/963346/07';
export const money=n=>'R '+(Number(n)||0).toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});
export const shortDate=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');return m?`${m[3]}.${m[2]}.${m[1].slice(2)}`:''};
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
