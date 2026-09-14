export function generateVCard() {
  const vCardData = `BEGIN:VCARD
VERSION:3.0
N:Kumar;KM Anil;;;
FN:KM Anil Kumar
ORG:KMA Resorts Private Limited;Malabar Heritage Resorts and Spa
TITLE:Managing Director & Hospitality Leader
TEL;TYPE=CELL,VOICE:+919349991818
EMAIL;TYPE=PREF,INTERNET:anilmalabar@gmail.com
URL:https://share.google/oKcuEzf1Es9DCmA35
ADR;TYPE=WORK,POSTAL,PARCEL:;;Malabar Heritage Resorts and Spa;Manjeri;Kerala;;India
NOTE:Businessman | Hospitality Leader | Former Deputy Collector, Govt of Kerala | Lions Clubs International DG
END:VCARD`;

  const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'KM_Anil_Kumar_Malabar_Heritage.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
