import { useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, Check, ChevronDown, Copy, Play } from 'lucide-react';
import { BenchmarkShowcase } from '../components/BenchmarkShowcase';
import { PaperFigure } from '../components/PaperFigure';
import { ResourceIcon } from '../components/ResourceIcon';
import { Equation } from '../components/Equation';
import { resources } from '../data/resources';
import {
  BENCHMARK_COMPARISON,
  CATEGORIES,
  CROSS_PLATFORM_RESULTS,
  CURATED_STRATEGIES,
  GUIDANCE_ABLATION,
  MEASUREMENT_GROUPS,
  ROBOT_PLATFORMS,
  TASKS,
} from '../data/benchmarkMeta';
import length from '../equations/length.tex';
import rotation from '../equations/rotation.tex';
import overhang from '../equations/overhang.tex';
import rail from '../equations/rail.tex';
import gripper from '../equations/gripper.tex';
import height from '../equations/height.tex';
import angle from '../equations/angle.tex';
import hinge from '../equations/hinge.tex';
import { buildExplorerHref, buildTrajectoryHref } from '../lib/router';
import type { CategoryId, IndexPayload, Lang } from '../types/benchmark';
import './home.css';

const strategyEquations = { length, height, rotation, angle, overhang, rail, gripper, hinge };

const BIBTEX_SNIPPET = `@misc{gong2026robometrix,
  title = {{RoboMetriX}: Benchmarking Metric-Constrained Manipulation for Vision-Language Models},
  author = {Yuchen Gong and Yi Zhang and Jiahui Xu and Junhao Li and Xin Wen and Fengjun Zhong and Ruihao Gong and Geng Wu and Richard Jiarui Tong and ShuJie Wang and Zhongliang Qiao and Xianglong Liu},
  year = {2026},
  eprint = {2612.08560},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  url = {https://arxiv.org/abs/2612.08560v1}
}`;

function Masthead({ lang, index }: { lang: Lang; index: IndexPayload }) {
  const en = lang === 'en';
  const goToCitation = () => {
    const heading = document.querySelector<HTMLElement>('#bibtex h2');
    heading?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    heading?.focus({ preventScroll: true });
  };

  return (
    <header>
      <div className="masthead">
        <h1>
          <span className="masthead-wordmark">Robo<span className="rmx-wordmark-metri">Metri</span><span className="rmx-wordmark-x">X</span></span>
          {en ? (
            <>: Benchmarking Metric-Constrained Manipulation for Vision-Language Models</>
          ) : (
            <span className="masthead-subtitle">
              <span className="masthead-title-colon">：</span>
              <span>面向视觉语言模型的<br className="masthead-title-break" />度量约束机器人操作<wbr />评测基准</span>
            </span>
          )}
        </h1>
        <div className="project-links">
          <div>
            <a className="project-action" href="#/leaderboard">
              <BarChart3 size={17} aria-hidden="true" />{en ? 'Leaderboard' : '评测榜单'}
            </a>
            <a className="project-action" href="#/explorer">
              <Play size={16} aria-hidden="true" />{en ? 'Explore trajectories' : '浏览轨迹'}
            </a>
          </div>
          <div>
            {([
              [resources.paper, 'arxiv', 'Paper', '论文'],
              [resources.code, 'github', 'Code', '代码'],
              [resources.assets, 'huggingface', 'Simulation assets', '仿真资产'],
              [resources.data, 'huggingface', 'Data', '轨迹数据'],
            ] as const).map(([href, icon, label, zh]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                <ResourceIcon name={icon} />{en ? label : zh}
              </a>
            ))}
            <button type="button" onClick={goToCitation}>
              <BookOpen size={16} aria-hidden="true" />BibTeX
            </button>
          </div>
        </div>
        <dl className="benchmark-stats">
          {[
            { id: 'tasks', value: TASKS.length, label: en ? 'Tasks' : '操作任务' },
            { id: 'models', value: index.models.length, label: en ? 'Models' : '模型' },
            { id: 'trajectories', value: index.total_episodes.toLocaleString('en-US'), label: en ? 'Trajectories' : '交互轨迹' },
            { id: 'platforms', value: ROBOT_PLATFORMS.length, label: en ? 'Platforms' : '机器人平台' },
          ].map(({ id, value, label }) => (
            <div key={id} data-stat={id}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      <BenchmarkShowcase lang={lang} />
    </header>
  );
}

function Overview({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  return (
    <section id="abstract" className="research-section overview" aria-labelledby="overview-heading">
      <h2 id="overview-heading">{en ? 'From measurement to action' : '从测量到操作'}</h2>
      <div className="overview-grid overview-feature">
        <div className="overview-copy">
          <p>{en
            ? 'Can a model measure the length of five screwdrivers, then pick out the one that matches a given length? RoboMetriX tests these two skills in separate trials.'
            : '给机器人五把螺丝刀，它能测出每一把的长度吗？如果让它把指定长度的那一把放进工具箱，它又能做对吗？RoboMetriX 把这两个问题分开评测。'}</p>
          <p>{en
            ? 'Both trials start from the same scene. In the measurement trial, the model moves the robot to answer questions about the objects. In the execution trial, it must put the right screwdriver in the toolbox without seeing its earlier answers.'
            : '模型从同一初始场景出发，独立完成两次试验。问答时，它可以移动机械臂来测量。执行时，它需要自己重新获取信息并完成操作，无法看到问答结果。'}</p>
          <p>{en
            ? 'We tested nine vision-language models on Franka Panda in simulation. All nine scored higher on measurement than on execution.'
            : '我们在仿真环境中使用 Franka Panda 测试了 9 个视觉语言模型。所有模型的问答得分都高于执行得分。'}</p>
          <a className="paper-link" href={resources.paper} target="_blank" rel="noreferrer">
            {en ? 'Read the paper' : '阅读论文'} <ArrowRight size={16} />
          </a>
        </div>
        <PaperFigure lang={lang} src="./images/overview.jpg" width={1568} height={1003}
          title={en ? 'RoboMetriX tasks, evaluation and results' : 'RoboMetriX 任务、评测方法与结果'} />
      </div>
    </section>
  );
}

function Method({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const parts = [
    {
      title: en ? 'Metric constraints' : '度量约束',
      text: en
        ? 'Build a single tower in the green area. Its top should be 15\u00a0cm above the tabletop.'
        : '在绿色区域内搭一座积木塔。从桌面量起，塔顶的目标高度为 15\u00a0厘米。',
    },
    {
      title: en ? 'Scene measurements' : '场景测量',
      text: en
        ? 'The blocks have different heights. The model moves the wrist camera and uses the changing views to estimate how tall each block is.'
        : '每块积木的高度都不同。模型移动腕部相机，对比不同视角下的画面，估算每块积木的高度。',
    },
    {
      title: en ? 'Robot manipulation' : '机器人操作',
      text: en
        ? 'The model selects blocks whose heights add up to 15\u00a0cm, stacks them and checks the final height. Every block must stay inside the green area.'
        : '模型选出高度之和接近 15\u00a0厘米的积木，逐块堆叠，再检查塔高和每块积木是否都在绿色区域内。',
    },
  ];

  return (
    <section id="method" className="research-section" aria-labelledby="method-heading">
      <h2 id="method-heading">{en ? 'Method' : '方法'}</h2>
      <p className="section-intro">{en
        ? 'Each task specifies a measurable goal. As the target or scene changes, the robot must work out what to measure and how to act on those measurements.'
        : '每项任务都设有可测量的目标。目标值或场景布局变化时，模型需要判断该测量什么，再根据测量结果控制机器人。'}</p>
      <div className="overview-grid method-grid">
        <PaperFigure lang={lang} src="./images/task_design.jpg" width={1800} height={1248}
          title={en ? 'How RoboMetriX tasks are designed' : 'RoboMetriX 的任务设计'} />
        <div>
          <h3>{en ? 'Task design' : '任务设计'}</h3>
          <ol className="method-parts">
            {parts.map(({ title, text }, i) => (
              <li key={title}>
                <span className="method-index" aria-hidden="true">0{i + 1}</span>
                <div><h4>{title}</h4><p>{text}</p></div>
              </li>
            ))}
          </ol>
          <a className="paper-link" href={buildTrajectoryHref('gpt-6-astra', 'execution', 'stack_to_height', 101)}>
            <Play size={15} aria-hidden="true" />{en ? 'Watch the robot build a 15\u00a0cm tower' : '回放搭建 15\u00a0厘米积木塔的过程'}
          </a>
        </div>
      </div>
      <details className="paper-details">
        <summary>{en ? 'Compare with other benchmarks' : '与其他基准的对比'} <ChevronDown size={18} aria-hidden="true" /></summary>
        <div className="table-wrapper paper-plate" tabIndex={0} role="region" aria-label={en ? 'Benchmark comparison' : '基准对比'}>
          <table className="metric-table">
            <thead><tr>
              {(en ? ['Benchmark', 'Setting', 'Questions', 'Numerical goal', 'Shared starting scene']
                : ['评测基准', '场景', '问答类型', '数值目标', '问答与执行共用初始场景']).map(label => <th key={label} scope="col">{label}</th>)}
            </tr></thead>
            <tbody>
              {BENCHMARK_COMPARISON.map(row => (
                <tr key={row.name} className={row.ours ? 'highlight-row' : undefined}>
                  <th scope="row">{row.name}</th>
                  <td>{en ? row.paradigmEn : row.paradigmZh}</td>
                  <td>{en ? row.qaEn : row.qaZh}</td>
                  <td>{en ? row.numericGoalEn : row.numericGoalZh}</td>
                  <td>{row.paired ? (en ? 'Yes' : '是') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

function MeasurementExamples({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const [selected, setSelected] = useState<'all' | (typeof MEASUREMENT_GROUPS)[number]['id']>('all');
  const groups = MEASUREMENT_GROUPS.filter(group => selected === 'all' || group.id === selected);

  return (
    <section id="findings" className="research-section" aria-labelledby="measure-heading">
      <h2 id="measure-heading">{en ? 'How models use the robot to measure' : '模型怎样用机器人测量？'}</h2>
      <p className="section-intro">{en
        ? 'How tall is a block? A model can lower the camera and track how much larger the block looks, or turn it on its side and measure it with the gripper. Appendix A shows eight examples across three strategies.'
        : '同样是测量积木高度，模型可以下移相机，观察积木在画面中放大了多少，也可以把积木侧放，用夹爪量出高度。附录 A 的八个案例展示了三种测量方法。'}</p>
      <div className="task-filters" role="group" aria-label={en ? 'Measurement strategy' : '测量方法'}>
        <button type="button" aria-pressed={selected === 'all'} onClick={() => setSelected('all')}>
          {en ? 'All examples' : '全部案例'}
        </button>
        {MEASUREMENT_GROUPS.map(group => (
          <button type="button" key={group.id} aria-pressed={selected === group.id} onClick={() => setSelected(group.id)}>
            {group[lang]}
          </button>
        ))}
      </div>
      <div className="strategy-grid">
        {groups.flatMap(group => CURATED_STRATEGIES.filter(item => item.group === group.id).map(item => {
          const title = en ? item.titleEn : item.titleZh;
          return (
            <article key={item.id} className="strategy paper-plate" data-group={group.id}>
              <div className="strategy-heading">
                <span>{group[lang]}</span>
                <span>{en ? 'Appendix ' : '附录 '}{item.appendix}</span>
              </div>
              <h3>{title}</h3>
              <PaperFigure lang={lang} src={'./images/strategies/' + item.id + '-views.webp'}
                detailSrc={item.diagram} title={title} width={1208} height={450} />
              <p>{en ? item.summaryEn : item.summaryZh}</p>
              <Equation markup={strategyEquations[item.id]} />
              {'highlightRound' in item ? (
                <a className="paper-link" href={buildTrajectoryHref('gpt-6-astra', item.protocol, item.taskId, 100, item.highlightRound)}>
                  <Play size={15} aria-hidden="true" />
                  {en ? 'Replay from round ' + item.highlightRound : '从第 ' + item.highlightRound + ' 轮回放'}
                </a>
              ) : (
                <a className="paper-link" href={buildExplorerHref({ task: item.taskId, protocol: item.protocol })}>
                  {en ? 'Browse related trials' : '浏览同类任务'} <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
            </article>
          );
        }))}
      </div>
    </section>
  );
}

function Results({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  return (
    <section className="research-section results-grid">
      <div className="space-y-5">
        <h2>{en ? 'Where execution falls short' : '测得准，为什么还会选错？'}</h2>
        <p>{en
          ? 'Across nine models, better measurement scores generally went with better execution scores. GPT-6 Astra led both evaluations, scoring 83.32 in QA and 53.19 in execution.'
          : '在 9 个模型中，测量越准确的模型，执行得分通常也越高。GPT-6 Astra 在两项评测中都排名第一，问答得 83.32 分，执行得 53.19 分。'}</p>
        <PaperFigure lang={lang} src="./images/qa_execution_correlation.png" width={1440} height={762}
          title={en ? 'Measurement and execution scores across nine models' : '9 个模型的问答与执行得分'} />
        <a className="paper-link" href="#/leaderboard">{en ? 'Compare all models' : '比较全部模型'} <ArrowRight size={16} /></a>
      </div>
      <div className="space-y-5">
        <h3>{en ? 'Choosing the right object' : '从五个候选物体中选出目标'}</h3>
        <p>{en
          ? 'Using Astra’s saved measurements to pick the closest match identified the right object in all 10 scenes for both length and volume. In independent trials, Astra completed the task in only 2 of 10 scenes for length and 3 of 10 for volume.'
          : '用 Astra 的问答结果，选出测量值最接近目标的物体，长度和体积两项任务各 10 个场景都能选对。但独立执行时，长度任务仅成功 2 次，体积任务仅成功 3 次。'}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a className="paper-link" href={buildTrajectoryHref('gpt-6-astra', 'qa', 'length_select', 100)}>
            <Play size={15} />{en ? 'Screwdriver lengths' : '测量螺丝刀长度'}
          </a>
          <a className="paper-link" href={buildTrajectoryHref('gpt-6-astra', 'qa', 'volume_select', 100)}>
            <Play size={15} />{en ? 'Block volumes' : '测量木块体积'}
          </a>
        </div>
        <h3 className="pt-3">{en ? 'Prompting the model to measure first' : '先测量再抓取，效果如何？'}</h3>
        <p>{en
          ? 'On 40 new scenes per task, asking Astra to measure and compare all five objects before grasping improved its success rate.'
          : '每项任务各用 40 个新场景进行对照。要求 Astra 抓取前先测量并比较全部五个物体，两项任务的成功率都有提升。'}</p>
        {GUIDANCE_ABLATION.map(row => (
          <div className="guidance" key={row.taskEn}>
            <h4>{en ? row.taskEn : row.taskZh}</h4>
            {([ [en ? 'Original' : '原始指令', row.origPct, row.origCount], [en ? 'Measure first' : '先测量再抓取', row.guidedPct, row.guidedCount] ] as const).map(([label, pct, count]) => (
              <div key={label}>
                <span>{label}</span>
                <span className="bar-track" aria-hidden="true"><span style={{ width: pct + '%' }} /></span>
                <span className="guidance-value"><strong>{pct.toFixed(1)}%</strong> <span>({count.replaceAll(' ', '')})</span></span>
              </div>
            ))}
            <p>{en ? `Wrong-object placements fell from ${row.wrongOrig.replaceAll(' ', '')} to ${row.wrongGuided.replaceAll(' ', '')}.`
              : `放错物体的次数从 ${row.wrongOrig.split(' / ')[0]} 次降到 ${row.wrongGuided.split(' / ')[0]} 次。`}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TaskGallery({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const [category, setCategory] = useState<CategoryId | 'ALL'>('ALL');
  const visible = TASKS.filter(task => category === 'ALL' || task.category === category);
  return (
    <section id="tasks" className="research-section">
      <h2>{en ? 'Explore the 20 tasks' : '浏览 20 项操作任务'}</h2>
      <div className="task-filters" role="group" aria-label={en ? 'Task category' : '任务类别'}>
        <button type="button" aria-pressed={category === 'ALL'} onClick={() => setCategory('ALL')}>
          {en ? 'All tasks' : '全部任务'}
        </button>
        {CATEGORIES.map(cat => (
          <button key={cat.id} type="button" aria-pressed={category === cat.id} onClick={() => setCategory(cat.id)}>
            {en ? cat.shortEn : cat.nameZh}
          </button>
        ))}
      </div>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visible.map(task => (
          <a className="task-link group" key={task.id} href={buildExplorerHref({ task: task.id })}>
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <img src={'./images/tasks/' + task.id + '.jpg'} alt="" loading="lazy" width={640} height={480}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3>{en ? task.nameEn : task.nameZh} <ArrowRight size={17} aria-hidden="true" /></h3>
            <p>{en ? task.execEn : task.execZh}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Platforms({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  return (
    <section id="framework" className="research-section">
      <h2>{en ? 'Six robot platforms' : '六种机器人平台'}</h2>
      <p className="section-intro">{en
        ? 'The simulator uses Isaac Lab and cuRobo. The same controls set the position and orientation of each arm and the opening of each gripper across all six platforms.'
        : '仿真框架基于 Isaac Lab 和 cuRobo。模型可以通过同一套接口控制六种机器人的机械臂末端位置、姿态和夹爪开合。'}</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {ROBOT_PLATFORMS.map(robot => (
          <figure key={robot.id} className="text-center">
            <img src={robot.image} alt="" width={480} height={480} loading="lazy" className="aspect-square w-full rounded-xl object-contain" />
            <figcaption className="mt-3 font-semibold">{robot.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="platform-comparison">
        <div className="space-y-4">
          <h3>{en ? 'Execution scores on three platforms' : '三个平台上的执行得分'}</h3>
          <p>{en
            ? 'GPT-6 Astra ran the same 20 tasks in 10 scenes each on three robots. UR5e and Franka Panda had similar overall scores, but Franka Panda scored higher on displacement, rotation and spatial placement.'
            : 'GPT-6 Astra 在三个平台上分别测试了 20 项任务，每项包含 10 个场景。UR5e 和 Franka Panda 的总均分接近，但 Franka Panda 在位移、旋转和空间布局任务上得分更高。'}</p>
          <a className="paper-link" href="#/leaderboard?tab=cross-platform">
            {en ? 'View platform details' : '查看跨平台评测详情'} <ArrowRight size={16} />
          </a>
        </div>
        <div tabIndex={0} role="region" aria-label={en ? 'Scores by task category' : '各类别执行得分'} className="table-wrapper paper-plate">
          <table className="metric-table tabular-nums-clean">
            <thead><tr>
              <th scope="col">{en ? 'Task category' : '任务类别'}</th>
              {CROSS_PLATFORM_RESULTS.map(row => <th scope="col" key={row.robot}>{row.robot}</th>)}
            </tr></thead>
            <tbody>
              {CATEGORIES.map(cat => (
                <tr key={cat.id}>
                  <th scope="row">{en ? cat.shortEn : cat.nameZh}</th>
                  {CROSS_PLATFORM_RESULTS.map(row => <td key={row.robot}>{row[cat.id].toFixed(2)}</td>)}
                </tr>
              ))}
              <tr className="highlight-row">
                <th scope="row">{en ? 'Category mean' : '类别平均分'}</th>
                {CROSS_PLATFORM_RESULTS.map(row => <td key={row.robot}>{row.Mean.toFixed(2)}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Citation({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const [status, setStatus] = useState<'ready' | 'copied' | 'failed'>('ready');
  async function copy() {
    try {
      await navigator.clipboard.writeText(BIBTEX_SNIPPET);
      setStatus('copied');
      window.setTimeout(() => setStatus('ready'), 2000);
    } catch {
      setStatus('failed');
    }
  }
  return (
    <section id="bibtex" className="research-section">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 tabIndex={-1} className="scroll-mt-28 focus:outline-none">{en ? 'Citation' : '引用论文'}</h2>
        <button type="button" className="paper-link" onClick={copy} aria-live="polite">
          {status === 'copied'
            ? <><Check size={16} />{en ? 'Copied' : '已复制'}</>
            : <><Copy size={16} />{en ? 'Copy BibTeX' : '复制 BibTeX'}</>}
        </button>
      </div>
      {status === 'failed' && <p role="alert">{en ? 'Clipboard unavailable. Select and copy the citation below.' : '无法访问剪贴板，请选中下方内容复制。'}</p>}
      <pre className="paper-plate font-mono-metric whitespace-pre-wrap p-5 text-sm leading-relaxed wrap-anywhere">
        <code>{BIBTEX_SNIPPET}</code>
      </pre>
    </section>
  );
}

export function HomePage({ index, lang }: { index: IndexPayload; lang: Lang }) {
  return (
    <div className="home">
      <Masthead lang={lang} index={index} />
      <div className="research">
        <Overview lang={lang} />
        <Method lang={lang} />
        <MeasurementExamples lang={lang} />
        <Results lang={lang} />
        <TaskGallery lang={lang} />
        <Platforms lang={lang} />
        <Citation lang={lang} />
      </div>
    </div>
  );
}
