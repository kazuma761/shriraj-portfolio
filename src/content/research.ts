export type Paper = {
  id: string;
  title: string;
  short: string;
  venue: string;
  year: string;
  authors: string;
  finding: string;
  metric: { value: string; label: string };
  file?: { href: string; kind: 'PDF' | 'DOCX' };
};

export const researchIntro = {
  title: 'Research',
  subtitle: 'Nine papers and a granted patent. Seven of the papers are below.',
};

export const featured = {
  label: 'Featured · Government of India',
  title: 'AI neuroimaging pipelines for Alzheimer’s and brain tumours',
  venue: 'Compendium on Real World Impact of AI in Health · AI Impact Summit 2026',
  body: 'Our Alzheimer’s staging pipeline (CNN + SAM) and brain-tumour pipeline (SAM + Swin Transformer) appear as a case study in the national compendium launched at Bharat Mandapam, New Delhi.',
  file: { href: '/papers/ai-impact-compendium-neuroimaging.pdf', kind: 'PDF' as const },
};

export const papers: Paper[] = [
  {
    id: 'landslide-thesis',
    title: 'Leveraging Landslide Detection for Remote Sensing Images Using a Hybrid SAM and Swin Transformer Model',
    short: 'Hybrid SAM + Swin Transformer for landslide detection',
    venue: 'B.Tech thesis · Alliance University',
    year: '2026',
    authors: 'Janhavi P G, Anushka Reddy, Shriraj Nandkishor Pardeshi, B Purushotham · supervised by Dr. A Ezil Sam Leni',
    finding: 'SAM-generated region priors guide a Swin Transformer, beating U-Net and standalone Swin on the Bijie dataset.',
    metric: { value: '0.693', label: 'IoU' },
  },
  {
    id: 'landslide-xai',
    title: 'Explainable AI-Enabled Framework for Landslide Detection Using Segmentation and Attention Mechanism of Transformer Models',
    short: 'Explainable AI framework for landslide detection',
    venue: 'ETCC 2026 · IEEE Bangalore Section, PES University',
    year: '2026',
    authors: 'Anushka Reddy, Shriraj Nandkishor Pardeshi, Janhavi P G, B Purushotham, A Ezil Sam Leni',
    finding: 'Lightweight foundation-model guidance improves transformer segmentation without fine-tuning the foundation model.',
    metric: { value: '96.6%', label: 'accuracy' },
    file: { href: '/papers/landslide-xai-ieee.docx', kind: 'DOCX' },
  },
  {
    id: 'alzheimers',
    title: 'Leveraging SAM and CNN for Alzheimer’s Disease Detection',
    short: 'SAM and CNN for Alzheimer’s detection',
    venue: 'Procedia Computer Science · Elsevier',
    year: '2025',
    authors: 'Shriraj Nandkishor Pardeshi, Anushka Reddy, A Ezil Sam Leni',
    finding: 'Late fusion of CNN features with SAM segmentation features sharply cuts confusion between adjacent dementia stages.',
    metric: { value: '0.99', label: 'accuracy (OASIS)' },
    file: { href: '/papers/alzheimers-sam-cnn.pdf', kind: 'PDF' },
  },
  {
    id: 'brain-tumour',
    title: 'Transformer-Based Dual-Model Approach for Brain Tumor Detection',
    short: 'Dual-model transformer for brain tumour detection',
    venue: 'Springer book chapter · ICISML',
    year: '2025',
    authors: 'A Ezil Sam Leni, Shriraj Nandkishor Pardeshi',
    finding: 'Zero-shot SAM segmentation plus Swin Transformer classification across four tumour classes, with quantisation for clinical deployment.',
    metric: { value: '0.94', label: 'Dice' },
    file: { href: '/papers/brain-tumour-book-chapter.docx', kind: 'DOCX' },
  },
  {
    id: 'iot-agriculture',
    title: 'IoT Based Smart Agriculture System',
    short: 'IoT-based smart agriculture system',
    venue: 'ICISML 2025 · NIT Meghalaya',
    year: '2025',
    authors: 'Shriraj Nandkishor Pardeshi, Anushka Reddy, Linda Shalini Y, Riya Ramachandran, Nandini Sirohi, Virendra Kumar Shrivastava',
    finding: 'YOLOv7-Tiny plant-disease detection plus a live sensor stack, surfaced to farmers through Blynk. Presented in person.',
    metric: { value: '92%', label: 'disease detection' },
    file: { href: '/papers/iot-smart-agriculture.docx', kind: 'DOCX' },
  },
  {
    id: 'deepaquamed',
    title: 'DeepAquaMed: Spatial-Temporal Enhanced Underwater Imaging System with σ-Adaptive Vision',
    short: 'DeepAquaMed: underwater medical imaging',
    venue: 'ICCAMS · co-author',
    year: '',
    authors: 'Rajesh Sharma R, Akey Sungheetha, Sheila Mahapatra, Shriraj Nandkishor Pardeshi, Sasikala Rani K, Ghantasala GS Pradeep',
    finding: '56% clearer images and 42% fewer motion artefacts on a 10,000-image underwater medical dataset.',
    metric: { value: '89%', label: 'diagnostic accuracy' },
    file: { href: '/papers/deepaquamed.pdf', kind: 'PDF' },
  },
  {
    id: 'chameleonedge',
    title: 'ChameleonEdge: Context-Aware Workload Prediction Framework with λ-Adaptive Resource Orchestration',
    short: 'ChameleonEdge: edge-cloud workload prediction',
    venue: 'ICCAMS · co-author',
    year: '',
    authors: 'Akey Sungheetha, Rajesh Sharma R, Sheila Mahapatra, Shriraj Nandkishor Pardeshi, Sasikala Rani K, Ghantasala GS Pradeep',
    finding: 'Temporal knowledge graphs predict edge-cloud load, cutting resource waste by 51% and latency by 35%.',
    metric: { value: '93%', label: 'prediction accuracy' },
    file: { href: '/papers/chameleonedge.pdf', kind: 'PDF' },
  },
];

export const deepDive = {
  label: 'Deep dive · Landslide detection',
  title: 'Small hints from a foundation model make a transformer see landslides better.',
  body: [
    'Landslide edges are irregular and look a lot like bare soil, rock and shadow, so CNNs confuse them with the background. We run SAM offline to mark likely regions, and a Swin Transformer uses those regions as priors while keeping its long-range context.',
    'On the Bijie dataset (539 / 115 / 116 images at 256×256) the hybrid beats both baselines, Grad-CAM confirms it attends to the right terrain, and a qualitative check on Google Earth imagery of Uttarakhand holds up. All of it was trained on a 4 GB GTX 1650.',
  ],
  table: {
    head: ['Model', 'IoU', 'Dice', 'Precision', 'Recall', 'Acc.'],
    rows: [
      { cells: ['CNN baseline (U-Net)', '0.590', '0.731', '0.627', '0.915', '0.946'] },
      { cells: ['Swin-T baseline', '0.634', '0.766', '0.673', '0.920', '0.955'] },
      { cells: ['SAM + Swin (ours)', '0.693', '0.812', '0.730', '0.935', '0.966'], best: true },
    ],
  },
};
