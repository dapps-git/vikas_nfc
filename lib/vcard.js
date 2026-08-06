export function generateVCard() {
  const vCardData = `BEGIN:VCARD
VERSION:3.0
N:Menon A;Pradeep;;;
FN:Pradeep Menon A
ORG:Vikas Money Limited
TITLE:Managing Director
TEL;TYPE=CELL,VOICE:+919388312200
EMAIL;TYPE=PREF,INTERNET:md@vikasmoney.com
URL:https://www.vikasmoney.com/
ADR;TYPE=WORK,POSTAL,PARCEL:;;Pattambi - Cherpulassery Rd;Cherpulassery;Kerala;679503;India
NOTE:NFC Digital Business Card - Vikas Money Limited
END:VCARD`;

  const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Pradeep_Menon_VikasMoney.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
