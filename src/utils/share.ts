import html2canvas from 'html2canvas';

export async function generateShareImage(element: HTMLElement): Promise<string> {
  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#FFF5F0',
    useCORS: true,
  });
  return canvas.toDataURL('image/png');
}

export async function shareImage(dataUrl: string): Promise<boolean> {
  if (navigator.share && navigator.canShare) {
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], 'cpti-result.png', { type: 'image/png' });
    try {
      await navigator.share({
        title: 'CPTI · 发现你的 CP 人格',
        text: '来测测你的 CP 人格是什么！',
        files: [file],
      });
      return true;
    } catch {
      // 用户取消或不支持文件分享
    }
  }
  return false;
}
