
import type { ControlGroup } from './types';

const defaultOption = { label: { en: 'Default', zh: '默认' }, value: '' };

export const CONTROL_GROUPS: ControlGroup[] = [
  {
    name: { en: 'Subject', zh: '解剖主体' },
    controls: [
      {
        id: 'system',
        name: { en: 'System', zh: '🩻 系统' },
        options: [
          defaultOption,
          { label: { en: 'Skeletal System', zh: '骨骼系统' }, value: 'Skeletal System' },
          { label: { en: 'Muscular System', zh: '肌肉系统' }, value: 'Muscular System' },
          { label: { en: 'Nervous System', zh: '神经系统' }, value: 'Nervous System' },
          { label: { en: 'Cardiovascular System', zh: '心血管系统' }, value: 'Cardiovascular System' },
          { label: { en: 'Respiratory System', zh: '呼吸系统' }, value: 'Respiratory System' },
          { label: { en: 'Digestive System', zh: '消化系统' }, value: 'Digestive System' },
          { label: { en: 'Microscopic/Cellular', zh: '微观/细胞' }, value: 'Microscopic Cellular' },
        ],
      },
      {
        id: 'organ_region',
        name: { en: 'Region/Organ', zh: '🧠 器官/部位' },
        options: [
            defaultOption,
            { label: { en: 'Human Heart', zh: '心脏' }, value: 'Human Heart' },
            { label: { en: 'Human Brain', zh: '大脑' }, value: 'Human Brain' },
            { label: { en: 'Lungs', zh: '肺部' }, value: 'Lungs' },
            { label: { en: 'Liver', zh: '肝脏' }, value: 'Liver' },
            { label: { en: 'Stomach', zh: '胃' }, value: 'Stomach' },
            { label: { en: 'Kidney', zh: '肾脏' }, value: 'Kidney' },
            { label: { en: 'Eye Structure', zh: '眼球结构' }, value: 'Eye Structure' },
            { label: { en: 'Ear Structure', zh: '耳部结构' }, value: 'Ear Structure' },
            { label: { en: 'Skull', zh: '头骨' }, value: 'Skull' },
            { label: { en: 'Spine/Vertebrae', zh: '脊柱' }, value: 'Spine' },
            { label: { en: 'Hand/Wrist Bones', zh: '手部/腕骨' }, value: 'Hand and Wrist Bones' },
            { label: { en: 'Knee Joint', zh: '膝关节' }, value: 'Knee Joint' },
            { label: { en: 'Skin Cross-section', zh: '皮肤切面' }, value: 'Skin Cross-section' },
            { label: { en: 'Neuron', zh: '神经元' }, value: 'Neuron' },
            { label: { en: 'DNA Helix', zh: 'DNA双螺旋' }, value: 'DNA Helix' },
        ],
      },
      {
        id: 'subject_type',
        name: { en: 'Demographic', zh: '👥 个体特征' },
        options: [
            defaultOption,
            { label: { en: 'Adult Male', zh: '成年男性' }, value: 'Adult Male' },
            { label: { en: 'Adult Female', zh: '成年女性' }, value: 'Adult Female' },
            { label: { en: 'Child/Pediatric', zh: '儿童' }, value: 'Pediatric' },
            { label: { en: 'Elderly', zh: '老年' }, value: 'Elderly' },
            { label: { en: 'Fetus', zh: '胎儿' }, value: 'Fetus' },
        ]
      }
    ],
  },
  {
    name: { en: 'Perspective', zh: '视角与构图' },
    controls: [
      {
        id: 'view_angle',
        name: { en: 'View Angle', zh: '📐 视角' },
        options: [
          defaultOption,
          { label: { en: 'Anterior View (Front)', zh: '前视图' }, value: 'Anterior View' },
          { label: { en: 'Posterior View (Back)', zh: '后视图' }, value: 'Posterior View' },
          { label: { en: 'Lateral View (Side)', zh: '侧视图' }, value: 'Lateral View' },
          { label: { en: 'Superior View (Top)', zh: '顶视图' }, value: 'Superior View' },
          { label: { en: 'Cross-Section (Transverse)', zh: '横截面' }, value: 'Transverse Cross-Section' },
          { label: { en: 'Sagittal Section', zh: '矢状切面' }, value: 'Sagittal Section' },
          { label: { en: 'Coronal Section', zh: '冠状切面' }, value: 'Coronal Section' },
          { label: { en: 'Macro Close-up', zh: '微距特写' }, value: 'Extreme Macro Close-up' },
          { label: { en: 'Laparoscopic View', zh: '腹腔镜视角' }, value: 'Laparoscopic Surgical View' },
        ]
      },
      {
        id: 'composition',
        name: { en: 'Composition', zh: '🖼️ 构图' },
        options: [
          defaultOption,
          { label: { en: 'Isolated on White', zh: '白底独立展示' }, value: 'Isolated on pure white background' },
          { label: { en: 'Isolated on Black', zh: '黑底独立展示' }, value: 'Isolated on pure black background' },
          { label: { en: 'Transparent glass effect', zh: '透明玻璃效果' }, value: 'Transparent glass-body effect' },
          { label: { en: 'Exploded view', zh: '爆炸分解图' }, value: 'Technical exploded view' },
          { label: { en: 'Cutaway view', zh: '剖面透视' }, value: 'Cutaway illustration' },
        ]
      },
    ],
  },
  {
    name: { en: 'Art Style', zh: '艺术风格' },
    controls: [
      {
        id: 'render_style',
        name: { en: 'Render Style', zh: '🎨 渲染风格' },
        options: [
          defaultOption,
          { label: { en: '3D Medical Render (Clean)', zh: '3D医学渲染(洁净)' }, value: 'High-end 3D Medical Render, blender cycles' },
          { label: { en: 'Classic Hand-Drawn (Netter style)', zh: '经典手绘(Netter风格)' }, value: 'Classic medical illustration, Frank Netter style, watercolor and ink' },
          { label: { en: 'Pencil Sketch', zh: '铅笔素描' }, value: 'Detailed graphite pencil sketch' },
          { label: { en: 'Vector Flat Art', zh: '矢量扁平风' }, value: 'Modern vector flat medical icon style' },
          { label: { en: 'Low Poly', zh: '低多边形' }, value: 'Low Poly 3D style' },
          { label: { en: 'Vintage Anatomy Book', zh: '复古解剖书' }, value: 'Vintage 19th century Gray\'s Anatomy engraving style' },
        ]
      },
      {
        id: 'imaging_modality',
        name: { en: 'Imaging Mode', zh: '☢️ 影像模式' },
        options: [
          defaultOption,
          { label: { en: 'X-Ray', zh: 'X光片' }, value: 'X-Ray Radiography style' },
          { label: { en: 'MRI Scan', zh: 'MRI核磁共振' }, value: 'MRI Scan style, high contrast' },
          { label: { en: 'CT Scan', zh: 'CT扫描' }, value: 'Computed Tomography (CT) visualization' },
          { label: { en: 'Ultrasound', zh: '超声波' }, value: 'Ultrasound imaging style' },
          { label: { en: 'Thermal Imaging', zh: '热成像' }, value: 'Medical Thermal Imaging' },
          { label: { en: 'Fluorescence Microscopy', zh: '荧光显微镜' }, value: 'Fluorescence Microscopy (Neon colors)' },
        ]
      },
    ],
  },
  {
    name: { en: 'Pathology', zh: '病理与状态' },
    controls: [
      {
        id: 'condition',
        name: { en: 'Condition', zh: '🩺 状态' },
        options: [
          defaultOption,
          { label: { en: 'Healthy / Normal', zh: '健康/正常' }, value: 'Healthy, normal anatomy' },
          { label: { en: 'Inflamed (Red/Swollen)', zh: '发炎(红肿)' }, value: 'Inflamed, red, swollen tissue' },
          { label: { en: 'Infected', zh: '感染' }, value: 'Infected tissue with pus or bacteria' },
          { label: { en: 'Fractured/Broken', zh: '骨折/断裂' }, value: 'Fractured, broken bone' },
          { label: { en: 'Atrophied', zh: '萎缩' }, value: 'Atrophied, shrunken' },
          { label: { en: 'Tumor/Growth', zh: '肿瘤/增生' }, value: 'Showing a tumor growth' },
          { label: { en: 'Calcified', zh: '钙化' }, value: 'Calcified hardening' },
        ]
      },
      {
        id: 'intervention',
        name: { en: 'Intervention', zh: '💉 介入/治疗' },
        options: [
            defaultOption,
            { label: { en: 'Surgical Incision', zh: '手术切口' }, value: 'With surgical incision' },
            { label: { en: 'Stent Placement', zh: '支架植入' }, value: 'With medical stent placed' },
            { label: { en: 'Pacemaker', zh: '起搏器' }, value: 'With pacemaker implant' },
            { label: { en: 'Surgical Screws/Plates', zh: '钢钉/钢板' }, value: 'With surgical titanium plates and screws' },
            { label: { en: 'Sutures/Stitches', zh: '缝合' }, value: 'With surgical sutures' },
        ]
      },
    ]
  }
];
