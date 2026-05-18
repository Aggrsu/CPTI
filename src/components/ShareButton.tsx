import { useState, useRef, useCallback } from 'react';
import { generateShareImage, shareImage } from '../utils/share';

interface Props {
  cardRef: React.RefObject<HTMLDivElement | null>;
}

export default function ShareButton({ cardRef }: Props) {
  const [showPreview, setShowPreview] = useState(false);
  const [shareDataUrl, setShareDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleShare = useCallback(async () => {
    if (!cardRef.current) return;
    setLoading(true);

    try {
      const dataUrl = await generateShareImage(cardRef.current);

      const shared = await shareImage(dataUrl);
      if (!shared) {
        setShareDataUrl(dataUrl);
        setShowPreview(true);
      }
    } catch {
      // 忽略错误
    } finally {
      setLoading(false);
    }
  }, [cardRef]);

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleShare}
        disabled={loading}
        className="w-full max-w-xs py-4 bg-gradient-to-r from-coral-400 to-coral-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-coral-400/30 ring-2 ring-coral-400/20 ring-offset-2 ring-offset-warm-50 active:scale-[0.98] hover:scale-[1.02] transition-all duration-200 disabled:opacity-60"
      >
        {loading ? '生成中...' : '📤 生成图片分享'}
      </button>

      {showPreview && shareDataUrl && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowPreview(false)}
        >
          <div className="bg-white rounded-2xl p-4 shadow-2xl max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <img src={shareDataUrl} alt="分享图片" className="w-full rounded-xl" />
            <p className="text-center text-rose text-sm mt-3 mb-2">长按图片保存到相册</p>
            <button
              onClick={() => setShowPreview(false)}
              className="w-full py-2 text-cocoa border border-warm-200 rounded-xl hover:bg-warm-50 transition-colors"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </>
  );
}
