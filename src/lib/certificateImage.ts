/** Draws the downloadable certificate PNG. Separate from the on-screen
 * Certificate component's markup — this re-creates the same content as a
 * flat image since the DOM version can't be exported directly without an
 * extra dependency (html2canvas etc.), which this project avoids. */

export interface CertificateData {
  displayName: string;
  badgeLines: string[];
  towerLabels: string[];
  dateLabel: string;
}

export function drawCertificate(canvas: HTMLCanvasElement, data: CertificateData): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  ctx.fillStyle = '#fafaf8';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#0072b2';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  ctx.fillStyle = '#1a1a1a';
  ctx.textAlign = 'center';
  ctx.font = 'bold 32px sans-serif';
  ctx.fillText('Code Story — Tower of Abstraction', width / 2, 80);
  ctx.font = '18px sans-serif';
  ctx.fillText('Certificate of Completion', width / 2, 112);

  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(`Awarded to: ${data.displayName}`, width / 2, 165);
  ctx.font = '15px sans-serif';
  ctx.fillText(data.dateLabel, width / 2, 192);

  ctx.textAlign = 'left';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('Badges earned', 60, 240);
  ctx.font = '15px sans-serif';
  data.badgeLines.forEach((line, i) => {
    ctx.fillText(line, 60, 268 + i * 23);
  });

  const towerX = width - 260;
  const blockHeight = 26;
  let towerY = height - 60;
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('The stack you built', towerX, 240);
  ctx.font = '13px sans-serif';
  for (const label of data.towerLabels) {
    ctx.fillStyle = '#00805d';
    ctx.fillRect(towerX, towerY - blockHeight, 200, blockHeight - 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(label, towerX + 100, towerY - 10);
    ctx.textAlign = 'left';
    towerY -= blockHeight;
  }
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string): void {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}
