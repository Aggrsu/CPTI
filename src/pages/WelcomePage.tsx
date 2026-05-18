import { useNavigate } from 'react-router-dom';

function GeometricVisual() {
  return (
    <div className="w-44 h-44 relative mx-auto">
      <div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-coral-400/30 to-honey/30 animate-spin-slow"
        style={{ clipPath: 'polygon(25% 0%, 100% 25%, 75% 100%, 0% 75%)' }}
      />
      <div
        className="absolute inset-4 rounded-3xl bg-gradient-to-tl from-coral-400/25 to-coral-300/25 animate-spin-slower"
        style={{ clipPath: 'polygon(0% 10%, 80% 0%, 100% 80%, 10% 100%)' }}
      />
      <div
        className="absolute inset-8 rounded-2xl bg-gradient-to-br from-coral-400/20 to-honey/20 animate-spin-slow"
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-extrabold text-coral-400 tracking-[0.3em]">CPTI</span>
      </div>
    </div>
  );
}

function ParticleField() {
  const shapes = [
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '8%',  top: '20%', delay: '0s' },
    { shape: 'rounded-full', w: 'w-1.5', h: 'h-1.5', left: '80%', top: '15%', delay: '0.8s' },
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '70%', top: '75%', delay: '1.5s' },
    { shape: 'rotate-45',  w: 'w-1.5', h: 'h-1.5', left: '15%', top: '70%', delay: '2.2s' },
    { shape: 'rounded-full', w: 'w-1', h: 'h-1', left: '50%', top: '10%', delay: '0.4s' },
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '90%', top: '45%', delay: '1.8s' },
    { shape: 'rotate-45',  w: 'w-1.5', h: 'h-1.5', left: '35%', top: '85%', delay: '3s' },
    { shape: 'rounded-full', w: 'w-1', h: 'h-1', left: '55%', top: '90%', delay: '0.6s' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`absolute ${s.w} ${s.h} ${s.shape} bg-coral-400/20`}
          style={{
            left: s.left,
            top: s.top,
            animation: `floatUp ${6 + (i % 3) * 3}s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-warm-50 to-warm-100 flex flex-col items-center justify-center px-8 relative overflow-hidden select-none">
      <ParticleField />

      {/* CPTI 主标题 + 装饰线 */}
      <div
        className="mb-8 text-center opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.1s forwards' }}
      >
        <div className="flex items-center gap-4 justify-center mb-2">
          <div className="h-[1px] w-10 bg-coral-400/25" />
          <h1 className="text-4xl font-extrabold text-coral-400 tracking-[0.25em]">CPTI</h1>
          <div className="h-[1px] w-10 bg-coral-400/25" />
        </div>
        <p className="text-rose text-xs tracking-[0.15em]">COUPLE PERSONALITY TEST</p>
      </div>

      {/* 几何主视觉 */}
      <div
        className="mb-8 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.25s forwards' }}
      >
        <GeometricVisual />
      </div>

      {/* 标题 */}
      <div
        className="text-center mb-4 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.4s forwards' }}
      >
        <h2 className="text-3xl font-bold text-cocoa mb-3 tracking-wide">
          发现你在<span className="text-coral-400">恋爱中</span>的角色
        </h2>
        <p className="text-rose text-sm">
          · 2分钟 · 找到最适合你的恋爱关系定位 ·
        </p>
      </div>

      {/* CTA */}
      <div
        className="w-full max-w-xs mb-6 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.6s forwards' }}
      >
        <button
          onClick={() => navigate('/test')}
          className="w-full py-4 bg-gradient-to-r from-coral-400 to-coral-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-coral-400/30 ring-2 ring-coral-400/20 ring-offset-2 ring-offset-warm-50 active:scale-[0.98] hover:scale-[1.02] transition-all duration-200"
        >
          ✦ 开始测试 ✦
        </button>
      </div>

      {/* 社交证明 */}
      <div
        className="text-center opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.75s forwards' }}
      >
        <p className="text-rose text-xs">
          已有 <span className="text-coral-400 font-semibold">10w+</span> 人找到 CP
        </p>
      </div>
    </div>
  );
}
