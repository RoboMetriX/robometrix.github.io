import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Eye, EyeOff, Pause, Play } from 'lucide-react';
import type { Lang } from '../types/benchmark';
import { buildTrajectoryHref } from '../lib/router';

const volumeQA = buildTrajectoryHref('gpt-6-astra', 'qa', 'volume_select', 100);
const volumeExecution = buildTrajectoryHref('gpt-6-astra', 'execution', 'volume_select', 100);

const slides = [
  {
    id: 'mosaic-20tasks',
    label: { en: 'Tasks', zh: '全部任务' },
    title: { en: '20 manipulation tasks', zh: '20 项操作任务' },
    description: {
      en: 'Pull a drawer a set distance, stack blocks to a target height, or try one of 18 other tasks.',
      zh: '把抽屉拉开指定距离，把积木搭到指定高度。每项任务都有明确的数值目标。',
    },
    links: [],
  },
  {
    id: 'execution-quad',
    label: { en: 'Execution', zh: '执行' },
    title: { en: 'How close to the target?', zh: '离目标还差多少？' },
    description: {
      en: 'The tower is 0.04 mm from its 15 cm target. The screen is 0.04° from its 104° target.',
      zh: '积木塔离目标高度 15 厘米只差 0.04 毫米，屏幕离目标角度 104° 只差 0.04°。',
    },
    links: [
      { en: 'Watch stacking', zh: '看积木搭建', href: buildTrajectoryHref('gpt-6-astra', 'execution', 'stack_to_height', 101) },
      { en: 'Watch laptop opening', zh: '看笔记本开盖', href: buildTrajectoryHref('gpt-6-astra', 'execution', 'open_laptop', 100) },
    ],
  },
  {
    id: 'qa-quad',
    label: { en: 'Measure', zh: '测量' },
    title: { en: 'Measuring with a moving camera', zh: '移动相机，测出高度' },
    description: {
      en: 'The wrist camera moves down. Features on the block get bigger faster than those on the table, giving the model a way to estimate its height.',
      zh: '腕部相机下移时，积木顶面的标记比桌面上的放大得更多。模型用这个差异估算积木高度。',
    },
    links: [
      { en: 'Watch measurement', zh: '回放测量过程', href: volumeQA },
    ],
  },
  {
    id: 'paired-split',
    label: { en: 'Compare', zh: '对比' },
    title: { en: 'Accurate estimates, wrong block', zh: '测得准，还是选错了' },
    description: {
      en: 'GPT-6 Astra scores 90/100 for estimating volumes. In a separate trial from the same scene, it picks the wrong block for a 190 cm³ target.',
      zh: '左侧的体积估算得了 90 分。右侧从同一场景重新开始，模型选错了目标体积为 190 cm³ 的木块。',
    },
    links: [
      { en: 'Watch measurement', zh: '回放测量过程', href: volumeQA },
      { en: 'Watch execution', zh: '回放执行过程', href: volumeExecution },
    ],
  },
];

export function BenchmarkShowcase({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const [showText, setShowText] = useState(true);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const video = useRef<HTMLVideoElement>(null);
  const slide = slides[current];
  const en = lang === 'en';
  const media = './videos/hero-' + slide.id;
  const step = (delta: number) => setCurrent((i) => (i + delta + slides.length) % slides.length);
  const textLabel = showText ? (en ? 'Hide text' : '隐藏文字') : (en ? 'Show text' : '显示文字');
  const playLabel = paused ? (en ? 'Play' : '播放') : (en ? 'Pause' : '暂停');

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (paused) node.pause();
    else node.play().catch(() => {
      if (video.current === node && node.paused) setPaused(true);
    });
  }, [paused, current]);

  return (
    <section className="showcase" aria-label={en ? 'Task demonstrations' : '任务演示'}>
      <div className="showcase-track">
        {[-1, 1].map((delta) => {
          const neighbor = slides[(current + delta + slides.length) % slides.length];
          const Arrow = delta < 0 ? ChevronLeft : ChevronRight;
          return (
            <button
              key={delta} type="button" className="showcase-peek"
              onClick={() => step(delta)} aria-label={`${delta < 0 ? (en ? 'Previous demo' : '上一段演示') : (en ? 'Next demo' : '下一段演示')}, ${neighbor.title[lang]}`}
            >
              <img src={'./videos/hero-' + neighbor.id + '.jpg'} alt="" />
              <Arrow aria-hidden="true" />
            </button>
          );
        })}
        <div className="showcase-stage cinema-stage" data-show-text={showText}>
          {failed.has(slide.id) ? (
            <img className="showcase-media" src={media + '.jpg'} alt={slide.description[lang]} />
          ) : (
            <video
              ref={video} key={media} className="showcase-media" src={media + '.mp4'}
              poster={media + '.jpg'} muted loop playsInline preload="metadata"
              aria-label={slide.title[lang]}
              onError={() => setFailed((prev) => new Set(prev).add(slide.id))}
            />
          )}
          <div className="showcase-copy" aria-hidden={!showText}>
            <div key={slide.id}>
              <h2>{slide.title[lang]}</h2>
              <p>{slide.description[lang]}</p>
              {slide.links.length > 0 && (
                <div className="showcase-links">
                  {slide.links.map((link) => (
                    <a key={link.href} href={link.href}>
                      {link[lang]} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="showcase-controls">
          <button type="button" aria-label={textLabel} title={textLabel} onClick={() => setShowText((value) => !value)}>
            {showText ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            <span>{textLabel}</span>
          </button>
          {!failed.has(slide.id) && (
            <button type="button" aria-label={playLabel} title={playLabel} onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={16} fill="currentColor" aria-hidden="true" /> : <Pause size={16} fill="currentColor" aria-hidden="true" />}
              <span>{playLabel}</span>
            </button>
          )}
        </div>
      </div>
      <span className="sr-only" role="status">{slide.title[lang]}</span>
      <div className="showcase-nav" role="group" aria-label={en ? 'Choose a demo' : '选择演示'}>
        {slides.map((item, i) => (
          <button type="button" key={item.id} aria-pressed={current === i} onClick={() => setCurrent(i)}>
            {item.label[lang]}
          </button>
        ))}
      </div>
    </section>
  );
}
