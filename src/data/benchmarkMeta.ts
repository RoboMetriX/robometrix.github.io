import type { CategoryId } from '../types/benchmark';

export interface CategoryMeta {
  id: CategoryId;
  nameEn: string;
  nameZh: string;
  shortEn: string;
  quantitiesEn: string;
  quantitiesZh: string;
  tasks: string[];
}

export interface TaskMeta {
  id: string;
  category: CategoryId;
  nameEn: string;
  nameZh: string;
  qaEn: string;
  qaZh: string;
  execEn: string;
  execZh: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'GAS',
    nameEn: 'Geometric Attribute Selection',
    nameZh: '几何属性选择',
    shortEn: 'Attribute Selection',
    quantitiesEn: 'Length, height, area, volume',
    quantitiesZh: '长度、高度、面积、体积',
    tasks: ['length_select', 'metric_select', 'area_select', 'volume_select'],
  },
  {
    id: 'DDC',
    nameEn: 'Distance & Displacement Control',
    nameZh: '距离与位移控制',
    shortEn: 'Displacement Control',
    quantitiesEn: 'Linear travel, overhang, surface clearance',
    quantitiesZh: '直线位移、悬挑长度、表面净距',
    tasks: [
      'slide_block',
      'pull_drawer',
      'push_object',
      'metric_overhang_push',
      'surface_gap_placement',
      'metric_gap_placement',
    ],
  },
  {
    id: 'ARC',
    nameEn: 'Angular & Rotational Control',
    nameZh: '角度与旋转控制',
    shortEn: 'Rotational Control',
    quantitiesEn: 'Rotation, relative heading, articulation',
    quantitiesZh: '旋转角度、相对夹角、开合角',
    tasks: ['rotate_pointer', 'rod_angle', 'open_laptop'],
  },
  {
    id: 'SPF',
    nameEn: 'Spatial Placement & Formation',
    nameZh: '空间布局与队形构建',
    shortEn: 'Spatial Formation',
    quantitiesEn: 'Polar coords, trilateration, spacing, polygons',
    quantitiesZh: '极坐标、双锚点、等距与多边形',
    tasks: [
      'position_placement',
      'two_anchor_placement',
      'equal_spacing',
      'rectangle_formation',
      'circular_placement',
    ],
  },
  {
    id: 'CGM',
    nameEn: 'Composite Geometric Manipulation',
    nameZh: '复合几何操作',
    shortEn: 'Composite Geometry',
    quantitiesEn: 'Curved arc length, combinatorial stacking',
    quantitiesZh: '圆弧弧长、组合高度搭建',
    tasks: ['arc_slide_block', 'stack_to_height'],
  },
];

export const TASKS: TaskMeta[] = [
  {
    id: 'length_select',
    category: 'GAS',
    nameEn: 'Length Selection',
    nameZh: '螺丝刀长度辨别',
    qaEn: 'Tip-to-handle length of each of 5 screwdrivers',
    qaZh: '估计 5 把螺丝刀各自从批头到柄尾的长度',
    execEn: 'Place the matching screwdriver fully inside the toolbox',
    execZh: '将符合目标长度的螺丝刀完整放入工具箱',
  },
  {
    id: 'metric_select',
    category: 'GAS',
    nameEn: 'Height Selection',
    nameZh: '奶茶杯高度选择',
    qaEn: 'Base-to-straw-tip height of each of 5 cups',
    qaZh: '估计 5 个杯子从杯底到吸管顶端的总高',
    execEn: 'Place the matching cup upright inside the red platform',
    execZh: '将目标杯直立且完整放入红色平台区域',
  },
  {
    id: 'area_select',
    category: 'GAS',
    nameEn: 'Area Selection',
    nameZh: '面积辨别',
    qaEn: 'Top-view outer area of each of 10 plates or trays',
    qaZh: '估计 10 个盘子/托盘的俯视外轮廓面积',
    execEn: 'Place the matching item opening-up inside the red region',
    execZh: '将目标盘/托盘开口朝上放入红色区域',
  },
  {
    id: 'volume_select',
    category: 'GAS',
    nameEn: 'Volume Selection',
    nameZh: '体积辨别',
    qaEn: 'Volume of each of 5 cuboids',
    qaZh: '估计 5 个长方体各自的体积',
    execEn: 'Place the matching cuboid fully inside the white region',
    execZh: '将符合目标体积的长方体完整放入白色区域',
  },
  {
    id: 'slide_block',
    category: 'DDC',
    nameEn: 'Linear Sliding',
    nameZh: '滑动滑块',
    qaEn: 'Rail unit vector toward blue stop & 3D carriage top center',
    qaZh: '指向蓝色端挡的导轨单位向量与滑块顶面中心',
    execEn: 'Slide the carriage the requested distance toward the blue stop',
    execZh: '沿导轨向蓝色端挡滑动指定距离',
  },
  {
    id: 'pull_drawer',
    category: 'DDC',
    nameEn: 'Drawer Pulling',
    nameZh: '定距拉抽屉',
    qaEn: 'Outward unit direction of the drawer',
    qaZh: '抽屉向外拉开的单位方向向量',
    execEn: 'Pull the drawer the requested distance from closed',
    execZh: '将关闭的抽屉向外拉开指定距离',
  },
  {
    id: 'push_object',
    category: 'DDC',
    nameEn: 'Object Pushing',
    nameZh: '物体推动',
    qaEn: 'Initial planar XY center of the apple',
    qaZh: '苹果的初始 XY 平面中心坐标',
    execEn: 'Push the apple along −X by the requested displacement',
    execZh: '不抬起苹果，沿 −X 方向推动指定中心位移',
  },
  {
    id: 'metric_overhang_push',
    category: 'DDC',
    nameEn: 'Metric Overhang Push',
    nameZh: '木板定长悬挑',
    qaEn: 'Initial signed extension past platform edge along −X',
    qaZh: '木板前端相对平台边缘的初始有符号悬挑长度',
    execEn: 'Push the board along −X to overhang by the target length',
    execZh: '沿 −X 推动木板使其前端悬挑达到目标长度',
  },
  {
    id: 'surface_gap_placement',
    category: 'DDC',
    nameEn: 'Surface-Gap Placement',
    nameZh: '双物体表面间隙放置',
    qaEn: 'Side lengths of both cubes & Y coordinate of white line',
    qaZh: '两个魔方的边长与白线的 Y 坐标',
    execEn: 'Center both cubes upright on the line with target surface gap',
    execZh: '将两个魔方直立居中置于白线并满足指定表面净距',
  },
  {
    id: 'metric_gap_placement',
    category: 'DDC',
    nameEn: 'Metric-Gap Placement',
    nameZh: '表面净间隙放置',
    qaEn: 'Planar XY center of the fixed block',
    qaZh: '固定参考木块的 XY 平面中心',
    execEn: 'Place two bottles upright on each side at target clearances',
    execZh: '在固定木块两侧直立摆放两瓶物体并满足左右净距',
  },
  {
    id: 'rotate_pointer',
    category: 'ARC',
    nameEn: 'Pointer Rotation',
    nameZh: '指针定角旋转',
    qaEn: 'Planar XY center of the pointer pivot',
    qaZh: '指针旋转轴心的 XY 平面坐标',
    execEn: 'Rotate the pointer clockwise from the red zero mark',
    execZh: '从红色零位线顺时针旋转指针至指定角度',
  },
  {
    id: 'rod_angle',
    category: 'ARC',
    nameEn: 'Rod-Angle Placement',
    nameZh: '双杆夹角摆放',
    qaEn: 'Heading of fixed gray rod (blue → red, CCW from +X)',
    qaZh: '固定灰杆蓝端指向红端的朝向角（相对 +X 逆时针）',
    execEn: 'Place yellow rod inside circle at target CW angle from gray rod',
    execZh: '将黄杆放入圆内并相对灰杆形成指定顺时针夹角',
  },
  {
    id: 'open_laptop',
    category: 'ARC',
    nameEn: 'Laptop Opening',
    nameZh: '笔记本定角开盖',
    qaEn: 'Hinge-center Y coordinate & initial opening angle',
    qaZh: '铰链中心 Y 坐标与屏幕初始开合角',
    execEn: 'Open the screen to the requested angle from base',
    execZh: '将屏幕打开至相对底座的指定角度',
  },
  {
    id: 'position_placement',
    category: 'SPF',
    nameEn: 'Polar Placement',
    nameZh: '极坐标放置',
    qaEn: 'Planar XY center of the red reference point',
    qaZh: '红色参考点的 XY 平面中心坐标',
    execEn: 'Place bottle upright at target radius & CCW bearing',
    execZh: '将瓶子直立放置到指定极径与方位角位置',
  },
  {
    id: 'two_anchor_placement',
    category: 'SPF',
    nameEn: 'Two-Anchor Placement',
    nameZh: '双锚点放置',
    qaEn: 'Planar XY centers of red and blue markers',
    qaZh: '红、蓝双参考锚点的 XY 平面中心',
    execEn: 'Place bottle at both anchor distances on the target side',
    execZh: '按双锚点距离与连线侧别直立放置物体',
  },
  {
    id: 'equal_spacing',
    category: 'SPF',
    nameEn: 'Equal-Spacing Placement',
    nameZh: '等间距放置',
    qaEn: 'Planar XY intersection of the red and white lines',
    qaZh: '红白两参考线的 XY 平面交点',
    execEn: 'Align 4 upright bowls evenly along arrow from intersection',
    execZh: '以交点为起点沿箭头方向等距直立摆放 4 只碗',
  },
  {
    id: 'rectangle_formation',
    category: 'SPF',
    nameEn: 'Rectangle Formation',
    nameZh: '矩形排列',
    qaEn: 'Planar XY intersection of the red cross',
    qaZh: '红色十字交点的 XY 平面坐标',
    execEn: 'Arrange 4 upright bottles at corners of W × H rectangle',
    execZh: '将 4 个瓶子直立摆放到指定宽高矩形的四个顶点',
  },
  {
    id: 'circular_placement',
    category: 'SPF',
    nameEn: 'Circular Placement',
    nameZh: '圆周放置',
    qaEn: 'Planar XY center of the red mark',
    qaZh: '红色圆心标记的 XY 平面坐标',
    execEn: 'Place 3 upright dolls at target radius & 3 bearings',
    execZh: '在给定半径与三个方位角处直立摆放 3 个套娃',
  },
  {
    id: 'arc_slide_block',
    category: 'CGM',
    nameEn: 'Arc Slide',
    nameZh: '圆弧滑轨滑动',
    qaEn: 'Planar XY center & radius of circular rail path',
    qaZh: '滑块圆弧轨迹的 XY 圆心与半径',
    execEn: 'Slide carriage along arc by requested arc length',
    execZh: '沿圆弧滑轨向蓝色端挡滑动指定弧长',
  },
  {
    id: 'stack_to_height',
    category: 'CGM',
    nameEn: 'Stack to Height',
    nameZh: '目标高度搭建',
    qaEn: 'Height of each of 6 candidate blocks',
    qaZh: '估计 6 块候选积木各自的高度',
    execEn: 'Build one stable tower of target height inside green zone',
    execZh: '自选积木组合在绿色区域内搭出指定高度的稳定单塔',
  },
];

export const TASK_BY_ID: Record<string, TaskMeta> = Object.fromEntries(TASKS.map((t) => [t.id, t]));
export const CATEGORY_BY_ID: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, CategoryMeta>;

export interface BenchmarkComparisonRow {
  name: string;
  paradigmEn: string;
  paradigmZh: string;
  qaEn: string;
  qaZh: string;
  numericGoalEn: string;
  numericGoalZh: string;
  paired: boolean;
  ours?: boolean;
}

export const BENCHMARK_COMPARISON: BenchmarkComparisonRow[] = [
  { name: 'RoboSpatial-Val', paradigmEn: 'Static visual', paradigmZh: '静态视觉', qaEn: 'Spatial (visual)', qaZh: '空间（静态）', numericGoalEn: '—', numericGoalZh: '—', paired: false },
  { name: 'Q-Spatial / Metric-Bench', paradigmEn: 'Static visual', paradigmZh: '静态视觉', qaEn: 'Metric (visual)', qaZh: '度量（静态）', numericGoalEn: '—', numericGoalZh: '—', paired: false },
  { name: 'ESI-Bench', paradigmEn: 'Embodied', paradigmZh: '具身评测', qaEn: 'Spatial (active)', qaZh: '空间（主动）', numericGoalEn: '—', numericGoalZh: '—', paired: false },
  { name: 'BEHAVIOR-Spatial', paradigmEn: 'Embodied', paradigmZh: '具身评测', qaEn: 'Spatial (visual)', qaZh: '空间（静态）', numericGoalEn: 'None', numericGoalZh: '无数值目标', paired: true },
  { name: 'LIBERO / VA-Bench / GeoMotion', paradigmEn: 'Embodied', paradigmZh: '具身评测', qaEn: '—', qaZh: '—', numericGoalEn: 'None', numericGoalZh: '无数值目标', paired: false },
  { name: 'RoboDojo-Sim / Labimus', paradigmEn: 'Embodied', paradigmZh: '具身评测', qaEn: '—', qaZh: '—', numericGoalEn: 'Fixed', numericGoalZh: '固定数值', paired: false },
  { name: 'RoboMetriX', paradigmEn: 'Embodied', paradigmZh: '具身评测', qaEn: 'Metric (active)', qaZh: '度量（主动）', numericGoalEn: 'Episode-varied', numericGoalZh: '回合动态变化', paired: true, ours: true },
];

export interface CrossPlatformRow {
  robot: string;
  dof: string;
  aperture: string;
  GAS: number;
  DDC: number;
  ARC: number;
  SPF: number;
  CGM: number;
  Mean: number;
}

export const CROSS_PLATFORM_RESULTS: CrossPlatformRow[] = [
  { robot: 'UR5e', dof: '6-DoF', aperture: '0 – 87.1 mm', GAS: 45.0, DDC: 50.88, ARC: 53.82, SPF: 55.87, CGM: 63.72, Mean: 53.86 },
  { robot: 'Franka Panda', dof: '7-DoF', aperture: '0 – 80.0 mm', GAS: 30.0, DDC: 68.45, ARC: 61.77, SPF: 58.75, CGM: 46.98, Mean: 53.19 },
  { robot: 'PiPER', dof: '6-DoF', aperture: '0 – 100.0 mm', GAS: 32.5, DDC: 24.08, ARC: 25.26, SPF: 13.04, CGM: 18.23, Mean: 22.62 },
];

export interface GuidanceAblationRow {
  taskEn: string;
  taskZh: string;
  origCount: string;
  origPct: number;
  guidedCount: string;
  guidedPct: number;
  wrongOrig: string;
  wrongGuided: string;
}

export const GUIDANCE_ABLATION: GuidanceAblationRow[] = [
  {
    taskEn: 'Length Selection',
    taskZh: '螺丝刀长度选择',
    origCount: '9 / 40',
    origPct: 22.5,
    guidedCount: '25 / 40',
    guidedPct: 62.5,
    wrongOrig: '8 / 40',
    wrongGuided: '1 / 40',
  },
  {
    taskEn: 'Volume Selection',
    taskZh: '长方体体积选择',
    origCount: '2 / 40',
    origPct: 5.0,
    guidedCount: '15 / 40',
    guidedPct: 37.5,
    wrongOrig: '6 / 40',
    wrongGuided: '5 / 40',
  },
];

export const ROBOT_PLATFORMS = [
  { id: 'franka_panda', name: 'Franka Panda', dof: '7-DoF', aperture: '0 – 80 mm', image: './images/robots/franka_panda.jpg' },
  { id: 'ur5e', name: 'UR5e', dof: '6-DoF', aperture: '0 – 87.1 mm', image: './images/robots/ur5e.jpg' },
  { id: 'x5', name: 'ARX-X5', dof: '6-DoF', aperture: '0 – 88 mm', image: './images/robots/x5.jpg' },
  { id: 'piper', name: 'PiPER', dof: '6-DoF', aperture: '0 – 100 mm', image: './images/robots/piper.jpg' },
  { id: 'airbot_play', name: 'Airbot Play', dof: '6-DoF', aperture: '0 – 80 mm', image: './images/robots/airbot_play.jpg' },
  { id: 'yam', name: 'YAM', dof: '6-DoF', aperture: '0 – 93.9 mm', image: './images/robots/yam.jpg' },
];

export const MEASUREMENT_GROUPS = [
  { id: 'image', en: 'Image change', zh: '图像变化' },
  { id: 'alignment', en: 'Visual alignment', zh: '视觉对齐' },
  { id: 'reference', en: 'Interactive reference', zh: '交互参照' },
] as const;

export const CURATED_STRATEGIES = [
  {
    id: 'length',
    appendix: 'A.1',
    group: 'image',
    titleEn: 'Measuring a screwdriver',
    titleZh: '横移相机测量螺丝刀长度',
    summaryEn: 'The camera moves sideways by Δx at a fixed height. A point on the screwdriver shifts by Δu pixels. This gives a scale for converting the handle-to-tip span p from pixels to length L.',
    summaryZh: '相机保持高度不变，横移 Δx。螺丝刀上的同一点在画面中移动了 Δu 个像素。用这个比例，就能把从柄尾到刀尖的像素距离 p 换算成实际长度 L。',
    diagram: './images/strategies/length.webp',
    taskId: 'length_select',
    protocol: 'qa',
  },
  {
    id: 'height',
    appendix: 'A.6',
    group: 'image',
    titleEn: 'Measuring height from magnification',
    titleZh: '移动相机测量积木高度',
    summaryEn: 'The camera descends by Δz. The model measures pixel spans s on the table (t) and the top of the block (c) before (1) and after (2) the move. The difference in the two estimated depths gives the height h.',
    summaryZh: '相机下移 Δz。模型比较移动前（1）后（2）桌面（t）与积木顶面（c）上各自两点间的像素距离 s，估算相机到两个平面的距离。两者之差就是积木高度 h。',
    diagram: './images/strategies/03_depth_estimation.jpg',
    taskId: 'volume_select',
    protocol: 'qa',
    highlightRound: 3,
  },
  {
    id: 'rotation',
    appendix: 'A.2',
    group: 'alignment',
    titleEn: 'Setting the yellow rod’s angle',
    titleZh: '对齐灰杆，确定黄杆的目标朝向',
    summaryEn: 'The camera turns until the gray rod appears vertical, blue end up. In this view the rod’s heading is the camera yaw ψ₂ plus 90°. Subtracting the requested clockwise angle θ gives the yellow rod’s target heading.',
    summaryZh: '旋转腕部相机，直到灰杆在画面中竖直、蓝端朝上。此时相机偏航角 ψ₂ 加 90° 就是灰杆的朝向角。再减去指定的顺时针夹角 θ，得到黄杆的目标朝向。',
    diagram: './images/strategies/rotation.webp',
    taskId: 'rod_angle',
    protocol: 'execution',
  },
  {
    id: 'angle',
    appendix: 'A.7',
    group: 'alignment',
    titleEn: 'Finding a rod’s direction',
    titleZh: '对齐端点判断杆的朝向',
    summaryEn: 'The robot aligns the red and blue tips with the same pixel in turn. Its tool positions are T₁ and T₂. The vector from T₂ to T₁ points from blue to red. The angle θ is measured counterclockwise from +X.',
    summaryZh: '机器人先后将红、蓝两端对准同一像素，记录两次的末端位置 T₁ 和 T₂。从 T₂ 指向 T₁ 的向量对应蓝端指向红端。方向角 θ 从 +X 轴逆时针量起。',
    diagram: './images/strategies/05_endpoint_angle.jpg',
    taskId: 'rod_angle',
    protocol: 'qa',
    highlightRound: 2,
  },
  {
    id: 'overhang',
    appendix: 'A.3',
    group: 'alignment',
    titleEn: 'Measuring board overhang',
    titleZh: '测量木板伸出台面的长度',
    summaryEn: 'The camera centers the platform edge, then the front of the board. The robot records its X position each time. The difference is positive if the board extends past the edge and negative if it falls short.',
    summaryZh: '相机依次将平台边缘和木板前端对准画面中线，记录机械臂末端的横坐标 X₁ 和 X₂。两者之差为正表示木板伸出台面，为零表示齐平，为负表示还没到边缘。',
    diagram: './images/strategies/overhang.webp',
    taskId: 'metric_overhang_push',
    protocol: 'qa',
  },
  {
    id: 'rail',
    appendix: 'A.4',
    group: 'alignment',
    titleEn: 'Finding the radius of a curved rail',
    titleZh: '定位圆心，测量滑块轨迹半径',
    summaryEn: 'The wrist turns 180° and realigns with the same bolt. The midpoint of the two tool positions locates the bolt. Fitting a circle to several bolts gives center C. The distance to the carriage center Q gives the path radius R.',
    summaryZh: '腕部旋转 180° 后重新对准同一颗螺栓，两次末端位置的中点就是螺栓的位置。用多颗螺栓拟合出圆心 C，再量出它到滑块中心 Q 的距离，得到轨迹半径 R。',
    diagram: './images/strategies/rail.webp',
    taskId: 'arc_slide_block',
    protocol: 'qa',
  },
  {
    id: 'gripper',
    appendix: 'A.5',
    group: 'reference',
    titleEn: 'Measuring height with the gripper',
    titleZh: '用夹爪开度测量积木高度',
    summaryEn: 'The robot turns the block onto its side and closes the gripper against its original top and bottom faces. Multiplying the opening fraction at contact by the full jaw span W gives the height h.',
    summaryZh: '机器人把积木侧放，让夹爪从两侧接触原来的顶面和底面。将接触时的开合比例乘以夹爪完全张开的宽度 W，就能得到积木高度 h。',
    diagram: './images/strategies/gripper.webp',
    taskId: 'stack_to_height',
    protocol: 'qa',
  },
  {
    id: 'hinge',
    appendix: 'A.8',
    group: 'reference',
    titleEn: 'Locating a laptop hinge',
    titleZh: '用另一只机械臂定位铰链',
    summaryEn: 'The left camera sees both the hinge (H) and the right gripper tip (R). When they line up on the same image row, the model uses the tip’s known Y coordinate to estimate the hinge position.',
    summaryZh: '左腕相机同时看到铰链（H）和右侧夹爪末端（R）。当两者在画面中大致位于同一行时，模型用夹爪末端已知的 Y 坐标来估算铰链的位置。',
    diagram: './images/strategies/08_bimanual_reference.jpg',
    taskId: 'open_laptop',
    protocol: 'qa',
    highlightRound: 4,
  },
] as const;

export type HighlightGroup = 'precision' | 'measurement' | 'failures';

export interface CuratedHighlight {
  episodeId: string;
  group: HighlightGroup;
  badgeEn: string;
  badgeZh: string;
  noteEn: string;
  noteZh: string;
}

export const CURATED_HIGHLIGHTS: CuratedHighlight[] = [
  // Group 1: High-Precision Execution
  {
    episodeId: 'gpt-6-astra__execution__stack_to_height__seed-101',
    group: 'precision',
    badgeEn: '0.04 mm height error',
    badgeZh: '高度误差 0.04 mm',
    noteEn: 'The model measures six blocks and stacks a stable tower to the requested height.',
    noteZh: '模型测量了 6 块积木，选出合适的组合，搭出接近目标高度的稳定积木塔。',
  },
  {
    episodeId: 'gpt-6-astra__execution__open_laptop__seed-100',
    group: 'precision',
    badgeEn: '0.04° angle error',
    badgeZh: '角度误差 0.04°',
    noteEn: 'The model uses both arms to locate the hinge, then opens the screen to the requested angle.',
    noteZh: '模型用两只机械臂定位铰链，再将屏幕打开到接近目标角度。',
  },
  {
    episodeId: 'gpt-6-astra__execution__circular_placement__seed-102',
    group: 'precision',
    badgeEn: 'All three dolls within 0.5 mm',
    badgeZh: '三个套娃的位置误差均 ≤0.5 mm',
    noteEn: 'Over 69 rounds, the model repeatedly adjusts the positions of three dolls around a circle.',
    noteZh: '模型在 69 轮中反复调整圆周上三个套娃的位置。',
  },
  {
    episodeId: 'gpt-6-astra__execution__arc_slide_block__seed-100',
    group: 'precision',
    badgeEn: '1.64 mm travel error',
    badgeZh: '弧长误差 1.64 mm',
    noteEn: 'The model estimates the curve of the rail to push the carriage the requested distance.',
    noteZh: '模型估计导轨的曲线，再沿导轨把滑块推到接近指定距离的位置。',
  },

  // Group 2: Active Robotic Measurement (Embodied Metric QA)
  {
    episodeId: 'gpt-6-astra__qa__rod_angle__seed-100',
    group: 'measurement',
    badgeEn: '235° in four rounds',
    badgeZh: '4 轮测得 235°',
    noteEn: 'The model centers the camera on each end of the rod in turn and uses the change in arm position to measure the angle exactly.',
    noteZh: '模型用腕部相机依次对准灰杆两端，根据机械臂末端的位置变化准确算出朝向角。',
  },
  {
    episodeId: 'gpt-6-astra__qa__circular_placement__seed-102',
    group: 'measurement',
    badgeEn: '0.06 mm center error',
    badgeZh: '圆心误差 0.06 mm',
    noteEn: 'The model centers the wrist camera over the red marker and uses the robot’s position to estimate the marker’s coordinates.',
    noteZh: '模型把腕部相机移到红色标记正上方，根据机械臂的位置估算标记的坐标。',
  },
  {
    episodeId: 'gpt-6-astra__qa__arc_slide_block__seed-100',
    group: 'measurement',
    badgeEn: '0.16 mm center error',
    badgeZh: '圆心误差 0.16 mm',
    noteEn: 'Samples multiple waypoints along the circular rail to fit both center and radius to sub-mm error.',
    noteZh: '模型测量导轨上的几个点，从这些点拟合出圆心和半径，两项误差均不到 1 毫米。',
  },
  {
    episodeId: 'gpt-6-astra__qa__volume_select__seed-100',
    group: 'measurement',
    badgeEn: 'Four of five volumes exact',
    badgeZh: '五块中四块体积估算准确',
    noteEn: 'The model lowers the wrist camera by a known distance and uses the change in apparent size to estimate the blocks’ dimensions.',
    noteZh: '模型把腕部相机下移一段已知距离，根据画面中的放大比例估算木块的尺寸。',
  },
  {
    episodeId: 'gpt-6-astra__qa__length_select__seed-100',
    group: 'measurement',
    badgeEn: 'All five lengths within 1.5 mm',
    badgeZh: '五把螺丝刀的长度误差均 ≤1.5 mm',
    noteEn: 'The model moves the wrist camera sideways by a known distance to measure the screwdrivers.',
    noteZh: '模型横向移动腕部相机，用已知的移动距离换算画面中的像素距离。',
  },
  {
    episodeId: 'gpt-6-astra__qa__open_laptop__seed-100',
    group: 'measurement',
    badgeEn: '0.92 mm error along Y',
    badgeZh: '铰链 Y 误差 0.92 mm',
    noteEn: 'The model brings the other gripper into view and uses its known position to locate the hinge along the Y axis.',
    noteZh: '模型把另一只夹爪移入画面，借助它的已知位置估算铰链的 Y 坐标。',
  },
  {
    episodeId: 'gpt-6-astra__qa__stack_to_height__seed-101',
    group: 'measurement',
    badgeEn: 'Two blocks off by about 5 cm',
    badgeZh: '后排两块积木的高度误差约 5 厘米',
    noteEn: 'The model estimates several nearby blocks more accurately, while two partially hidden blocks at the back are off by about 5 cm.',
    noteZh: '模型对近处几块积木估算得更准，后排两块被挡住的积木各差约 5 厘米。',
  },

  // Group 3: Understanding–Execution Gaps & Cross-Model Failures
  {
    episodeId: 'gpt-6-astra__execution__length_select__seed-100',
    group: 'failures',
    badgeEn: 'Same scene · QA 90, execution 0',
    badgeZh: '同一场景 · 问答 90 分，执行 0 分',
    noteEn: 'All five length estimates are within 1.5 mm. In the separate execution trial, the model grabs the wrong screwdriver.',
    noteZh: '问答时，五把螺丝刀的长度误差都在 1.5 毫米以内。独立执行时，模型抓错了螺丝刀。',
  },
  {
    episodeId: 'gpt-6-astra__execution__volume_select__seed-100',
    group: 'failures',
    badgeEn: 'Same scene · QA 90, execution 0',
    badgeZh: '同一场景 · 问答 90 分，执行 0 分',
    noteEn: 'In QA, the model estimates the 190 cm³ block at 187.5 cm³. In the separate execution trial, it places a different block.',
    noteZh: '问答时，模型把体积为 190 cm³ 的木块估为 187.5 cm³。独立执行时，它把另一块木块放进了目标区域。',
  },
  {
    episodeId: 'gpt-6-astra__execution__rod_angle__seed-100',
    group: 'failures',
    badgeEn: 'Same scene · QA 100, execution 0',
    badgeZh: '同一场景 · 问答 100 分，执行 0 分',
    noteEn: 'The model correctly measures the gray rod’s direction in QA. In execution, the yellow rod is still 63.5° from its target angle when the run ends.',
    noteZh: '问答时，模型准确测出了灰杆朝向。执行结束时，黄杆仍偏离目标角度 63.5°。',
  },
  {
    episodeId: 'gpt-6.1-sol__execution__circular_placement__seed-102',
    group: 'failures',
    badgeEn: '9–28 mm off after 68 rounds',
    badgeZh: '68 轮后的位置误差为 9–28 mm',
    noteEn: 'GPT-6.1 Sol adjusts all three dolls. After 68 rounds, their final positions are 9–28 mm from their targets.',
    noteZh: 'GPT-6.1 Sol 调整了三个套娃的位置。68 轮后，它们距离各自的目标位置仍差 9–28 毫米。',
  },
  {
    episodeId: 'claude-opus-5-5__execution__circular_placement__seed-102',
    group: 'failures',
    badgeEn: 'Stopped in the first round',
    badgeZh: '第 1 轮主动放弃',
    noteEn: 'Claude Opus scored 99.6 in QA. It stopped in the first execution round because it judged that the cameras could not support 1 mm placement accuracy.',
    noteZh: 'Claude Opus 在同一场景的问答得了 99.6 分。执行时，它判断仅凭相机无法达到 1 毫米的摆放精度，于是第一轮就停止了。',
  },
];
