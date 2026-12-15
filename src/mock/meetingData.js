export const CURRENT_USER = {
  id: 'usr-alex',
  name: 'Alex Rivera (You)',
  role: 'Engineering Director / Host',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  location: 'San Francisco, CA',
  isHost: true,
  verifiedAt: '10:00 AM',
  biometricConfidence: '99.8%',
  videoQuality: '1080p HD • Optimal',
  ping: '18ms',
  packetLoss: '0.0%',
};

export const PARTICIPANTS = [
  {
    id: 'usr-alex',
    name: 'Alex Rivera (You)',
    initials: 'AR',
    role: 'Eng Director (Host)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    speaking: false,
    audioLevel: 15,
    muted: false,
    videoOn: true,
    verified: true,
    verifiedAt: '10:00:12 AM',
    biometricScore: '99.8%',
    faceMatched: true,
    connection: '1080p HD • 18ms',
    speakingTime: '12%',
    attentionScore: 98,
    joinedAt: '10:00 AM',
    status: 'In Call',
    color: 'from-blue-600 to-indigo-700'
  },
  {
    id: 'usr-priya',
    name: 'Priya Sharma',
    initials: 'PS',
    role: 'Staff Frontend Lead',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    speaking: true,
    audioLevel: 82,
    muted: false,
    videoOn: true,
    verified: true,
    verifiedAt: '10:00:45 AM',
    biometricScore: '99.6%',
    faceMatched: true,
    connection: '1080p HD • 24ms',
    speakingTime: '34%',
    attentionScore: 96,
    joinedAt: '10:00 AM',
    status: 'In Call',
    color: 'from-violet-600 to-purple-800'
  },
  {
    id: 'usr-marcus',
    name: 'Marcus Vance',
    initials: 'MV',
    role: 'Principal Systems Architect',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    speaking: false,
    audioLevel: 0,
    muted: true,
    videoOn: true,
    verified: true,
    verifiedAt: '10:01:10 AM',
    biometricScore: '99.2%',
    faceMatched: true,
    connection: '1080p HD • 31ms',
    speakingTime: '22%',
    attentionScore: 91,
    joinedAt: '10:01 AM',
    status: 'In Call',
    color: 'from-emerald-600 to-teal-800'
  },
  {
    id: 'usr-elena',
    name: 'Elena Rostova',
    initials: 'ER',
    role: 'Group Product Manager',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    speaking: false,
    audioLevel: 5,
    muted: false,
    videoOn: true,
    verified: true,
    verifiedAt: '10:01:34 AM',
    biometricScore: '99.4%',
    faceMatched: true,
    connection: '1080p HD • 22ms',
    speakingTime: '18%',
    attentionScore: 94,
    joinedAt: '10:01 AM',
    status: 'In Call',
    color: 'from-pink-600 to-rose-800'
  },
  {
    id: 'usr-david',
    name: 'David Chen',
    initials: 'DC',
    role: 'Backend & Cloud Infra Lead',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    speaking: false,
    audioLevel: 0,
    muted: false,
    videoOn: true,
    verified: true,
    verifiedAt: '10:02:05 AM',
    biometricScore: '98.9%',
    faceMatched: true,
    connection: '720p • 45ms',
    speakingTime: '10%',
    attentionScore: 89,
    joinedAt: '10:02 AM',
    status: 'In Call',
    color: 'from-amber-600 to-orange-800'
  },
  {
    id: 'usr-sofia',
    name: 'Dr. Sofia Morales',
    initials: 'SM',
    role: 'Head of Applied AI Research',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    speaking: false,
    audioLevel: 0,
    muted: true,
    videoOn: false,
    verified: true,
    verifiedAt: '10:02:40 AM',
    biometricScore: '99.1%',
    faceMatched: true,
    connection: '1080p HD • 19ms',
    speakingTime: '4%',
    attentionScore: 92,
    joinedAt: '10:02 AM',
    status: 'In Call',
    color: 'from-cyan-600 to-blue-800'
  }
];

export const LIVE_SCRIPT_FEED = [
  {
    id: 'ts-1',
    speaker: 'Alex Rivera',
    speakerId: 'usr-alex',
    timestamp: '10:02:15 AM',
    timeSeconds: 135,
    text: "Good morning everyone. Let's kick off our Sprint 44 Architecture & Review sync. First item: WebRTC pipeline latency and AI noise suppression benchmarks.",
    translations: {
      Hindi: "सुप्रभात सभी को। आइए हमारे स्प्रिंट 44 आर्किटेक्चर और समीक्षा सिंक की शुरुआत करें। पहला विषय: WebRTC लेटेंसी और AI नॉइज़ सेपरेशन।",
      Spanish: "Buenos días a todos. Comencemos nuestra sincronización de arquitectura y revisión del Sprint 44. Primer punto: latencia de WebRTC y supresión de ruido por IA.",
      German: "Guten Morgen allerseits. Beginnen wir mit unserem Architektur- und Review-Sync für Sprint 44. Erster Punkt: WebRTC-Latenz und KI-Rauschunterdrückungs-Benchmarks.",
      Japanese: "皆さん、おはようございます。Sprint 44のアーキテクチャおよびレビュー同期を開始しましょう。最初の項目はWebRTCパイプラインの遅延とAIノイズ抑制のベンチマークです。",
      French: "Bonjour à tous. Commençons notre synchronisation d'architecture et de revue du Sprint 44. Premier point : latence du pipeline WebRTC et suppression de bruit par IA."
    },
    sentiment: 'positive',
    isKeyDecision: false
  },
  {
    id: 'ts-2',
    speaker: 'Priya Sharma',
    speakerId: 'usr-priya',
    timestamp: '10:02:48 AM',
    timeSeconds: 168,
    text: "On the frontend side, we replaced the legacy canvas pipeline with hardware-accelerated OffscreenCanvas. Client-side end-to-end rendering dropped from 64ms down to 18ms.",
    translations: {
      Hindi: "फ्रंटएंड पर, हमने लीगेसी कैनवास पाइपलाइन को हार्डवेयर-त्वरित OffscreenCanvas से बदल दिया है। क्लाइंट-साइड रेंडरिंग 64ms से घटकर 18ms हो गई है।",
      Spanish: "En el frontend, reemplazamos el pipeline de canvas heredado con OffscreenCanvas acelerado por hardware. El renderizado de extremo a extremo bajó de 64ms a 18ms.",
      German: "Auf der Frontend-Seite haben wir die Legacy-Canvas-Pipeline durch hardwarebeschleunigtes OffscreenCanvas ersetzt. Das clientseitige Rendering sank von 64ms auf 18ms.",
      Japanese: "フロントエンド側では、従来のキャンバスパイプラインをハードウェアアクセラレーション対応のOffscreenCanvasに置き換えました。レンダリング時間は64msから18msに短縮されました。",
      French: "Côté frontend, nous avons remplacé le pipeline de canevas hérité par OffscreenCanvas accéléré par le matériel. Le rendu de bout en bout est passé de 64ms à 18ms."
    },
    sentiment: 'highlight',
    isKeyDecision: true
  },
  {
    id: 'ts-3',
    speaker: 'Marcus Vance',
    speakerId: 'usr-marcus',
    timestamp: '10:03:22 AM',
    timeSeconds: 202,
    text: "That is huge for low-power laptops. On edge SFU servers, our turn relay overhead dropped 24% after re-routing regional traffic through our AWS Frankfurt and Tokyo points of presence.",
    translations: {
      Hindi: "यह कम पावर वाले लैपटॉप के लिए बहुत बड़ी बात है। एज SFU सर्वर पर, क्षेत्रीय ट्रैफिक को फ्रैंकफर्ट और टोक्यो के माध्यम से री-रूट करने के बाद टर्न रिले ओवरहेड 24% कम हो गया।",
      Spanish: "Eso es enorme para portátiles de bajo consumo. En los servidores SFU perimetrales, la sobrecarga del relay TURN cayó un 24% tras redirigir el tráfico regional.",
      German: "Das ist enorm für leistungsschwache Laptops. Auf Edge-SFU-Servern sank der TURN-Relay-Overhead um 24 %, nachdem der regionale Datenverkehr umgeleitet wurde.",
      Japanese: "これは低電力ノートPCにとって非常に大きいです。エッジSFUサーバーでは、フランクフルトと東京を経由してルーティングした結果、TURNリレーのオーバーヘッドが24％減少しました。",
      French: "C'est énorme pour les ordinateurs portables basse consommation. Sur les serveurs SFU de périphérie, la surcharge des relais TURN a diminué de 24 % après le reroutage."
    },
    sentiment: 'positive',
    isKeyDecision: true
  },
  {
    id: 'ts-4',
    speaker: 'Elena Rostova',
    speakerId: 'usr-elena',
    timestamp: '10:04:05 AM',
    timeSeconds: 245,
    text: "Our enterprise pilots love the real-time transcription and face-recognition attendance! However, compliance officers requested automatic CSV export and strict biometric encryption logs.",
    translations: {
      Hindi: "हमारे एंटरप्राइज पायलट ग्राहकों को रियल-टाइम ट्रांसक्रिप्शन और फेस-रिकॉग्निशन अटेंडेंस बहुत पसंद आई! हालांकि, अनुपालन अधिकारियों ने स्वचालित CSV निर्यात का अनुरोध किया है।",
      Spanish: "¡A nuestros clientes piloto les encanta la transcripción en tiempo real y la asistencia por reconocimiento facial! Sin embargo, solicitaron exportación CSV automática.",
      German: "Unsere Enterprise-Pilotkunden lieben die Echtzeit-Transkription und die Anwesenheitserfassung per Gesichtserkennung! Allerdings verlangen Compliance-Beauftragte automatische CSV-Exporte.",
      Japanese: "エンタープライズのパイロット顧客はリアルタイム文字起こしと顔認証出席機能を絶賛しています！ただし、コンプライアンス担当者から自動CSVエクスポートが要求されています。",
      French: "Nos clients pilotes adorent la transcription en temps réel et la présence par reconnaissance faciale ! Cependant, les responsables de conformité ont demandé l'export CSV automatique."
    },
    sentiment: 'neutral',
    isKeyDecision: false
  },
  {
    id: 'ts-5',
    speaker: 'David Chen',
    speakerId: 'usr-david',
    timestamp: '10:04:50 AM',
    timeSeconds: 290,
    text: "I can ship the automated audit export endpoint by Thursday. All facial biometric vectors are salted, SHA-256 encrypted, and zero-knowledge hashed before storage.",
    translations: {
      Hindi: "मैं गुरुवार तक ऑटोमेटेड ऑडिट एक्सपोर्ट एंडपॉइंट डिलीवर कर सकता हूँ। सभी बायोमेट्रिक वेक्टर्स साल्टेड और SHA-256 एन्क्रिप्टेड हैं।",
      Spanish: "Puedo desplegar el endpoint de exportación de auditoría automatizada para el jueves. Todos los vectores biométricos están cifrados con SHA-256.",
      German: "Ich kann den automatisierten Audit-Export-Endpunkt bis Donnerstag bereitstellen. Alle biometrischen Vektoren werden gesalzen und mit SHA-256 verschlüsselt.",
      Japanese: "木曜日までに自動監査エクスポートのエンドポイントをリリースできます。すべての生体認証ベクトルはソルト付きSHA-256で暗号化されています。",
      French: "Je peux déployer le point de terminaison d'exportation d'audit automatisé d'ici jeudi. Tous les vecteurs biométriques sont salés et chiffrés en SHA-256."
    },
    sentiment: 'positive',
    isKeyDecision: true
  },
  {
    id: 'ts-6',
    speaker: 'Dr. Sofia Morales',
    speakerId: 'usr-sofia',
    timestamp: '10:05:30 AM',
    timeSeconds: 330,
    text: "Regarding the AI Noise Cancellation: the ONNX deep-filter model now runs in WebAssembly SIMD with only 4.2ms inference latency. Keyboard clatter, sirens, and pet noises are suppressed up to 98.4%.",
    translations: {
      Hindi: "AI नॉइज़ कैंसिलेशन के बारे में: ONNX डीप-फ़िल्टर मॉडल अब केवल 4.2ms इनफेरेंस लेटेंसी के साथ WebAssembly SIMD में चलता है। बैकग्राउंड शोर 98.4% तक दबा दिया जाता है।",
      Spanish: "Con respecto a la cancelación de ruido por IA: el modelo deep-filter ONNX ahora se ejecuta en WebAssembly SIMD con solo 4.2ms de latencia. El ruido de fondo se suprime hasta un 98.4%.",
      German: "Zur KI-Rauschunterdrückung: Das ONNX-Deep-Filter-Modell läuft nun in WebAssembly SIMD mit nur 4,2ms Inferenzlatenz. Hintergrundgeräusche werden bis zu 98,4% unterdrückt.",
      Japanese: "AIノイズキャンセリングに関して：ONNXディープフィルターモデルはWebAssembly SIMDで実行され、推論レイテンシはわずか4.2msです。環境ノイズは最大98.4％抑制されます。",
      French: "Concernant la réduction de bruit IA : le modèle de filtre profond ONNX tourne désormais dans WebAssembly SIMD avec seulement 4,2ms de latence. Les bruits de fond sont supprimés à 98,4%."
    },
    sentiment: 'highlight',
    isKeyDecision: true
  }
];

export const INITIAL_KEY_POINTS = [
  {
    id: 'kp-1',
    category: 'Architecture',
    badge: 'Performance',
    text: 'OffscreenCanvas migration achieved 72% client render latency reduction (64ms → 18ms).',
    speaker: 'Priya Sharma',
    timestamp: '10:02 AM'
  },
  {
    id: 'kp-2',
    category: 'Infrastructure',
    badge: 'Network',
    text: 'Regional TURN relay route optimization through Frankfurt and Tokyo reduced overhead by 24%.',
    speaker: 'Marcus Vance',
    timestamp: '10:03 AM'
  },
  {
    id: 'kp-3',
    category: 'Security & Compliance',
    badge: 'Biometrics',
    text: 'Face-recognition verification runs on zero-knowledge hashed SHA-256 vectors for SOC2 Type II audit conformity.',
    speaker: 'David Chen',
    timestamp: '10:04 AM'
  },
  {
    id: 'kp-4',
    category: 'AI Edge Engine',
    badge: 'Deep Learning',
    text: 'AI Noise Suppression ONNX model runs locally in WebAssembly with 4.2ms inference & 98.4% noise suppression ratio.',
    speaker: 'Dr. Sofia Morales',
    timestamp: '10:05 AM'
  }
];

export const INITIAL_ACTION_ITEMS = [
  {
    id: 'ai-1',
    task: 'Deploy automated CSV attendance export endpoint with tamper-proof signatures',
    assignee: 'David Chen',
    assigneeAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    dueDate: 'Nov 20, 2026',
    priority: 'High',
    completed: false,
    timestamp: '10:04 AM'
  },
  {
    id: 'ai-2',
    task: 'Finalize WebAssembly SIMD fallback benchmarks for iOS Safari & Firefox users',
    assignee: 'Dr. Sofia Morales',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dueDate: 'Nov 22, 2026',
    priority: 'Medium',
    completed: false,
    timestamp: '10:05 AM'
  },
  {
    id: 'ai-3',
    task: 'Submit updated Q4 enterprise SLA contract to SOC2 external compliance auditor',
    assignee: 'Elena Rostova',
    assigneeAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    dueDate: 'Nov 25, 2026',
    priority: 'Urgent',
    completed: true,
    timestamp: '10:04 AM'
  },
  {
    id: 'ai-4',
    task: 'Implement real-time multi-language subtitle overlay toggle for video full-screen mode',
    assignee: 'Priya Sharma',
    assigneeAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    dueDate: 'Nov 19, 2026',
    priority: 'Medium',
    completed: false,
    timestamp: '10:02 AM'
  }
];

export const PAST_MEETINGS = [
  {
    id: 'meet-sprint-44',
    title: 'Sprint 44 Architecture & Review Sync',
    code: 'eng-sprint-44',
    date: 'Today, Nov 15, 2026',
    time: '10:00 AM - 10:48 AM',
    duration: '48 mins',
    participantCount: 6,
    attendanceRate: '100%',
    verifiedBadge: '6/6 Verified Biometrically',
    actionItemsCount: 4,
    decisionsCount: 3,
    status: 'Completed',
    summary: 'Team reviewed WebRTC low-latency architecture, validated OffscreenCanvas render speedup (18ms), verified ONNX AI noise suppression efficacy (98.4%), and aligned on SOC2 biometric compliance with automated CSV reporting.',
    category: 'Engineering',
    sentimentScore: '94% Positive',
    transcriptSnippets: [
      { text: "client-side end-to-end rendering dropped from 64ms down to 18ms using OffscreenCanvas", speaker: "Priya Sharma", time: "10:02 AM" },
      { text: "turn relay overhead dropped 24% after re-routing regional traffic through Frankfurt and Tokyo", speaker: "Marcus Vance", time: "10:03 AM" },
      { text: "all facial biometric vectors are salted, SHA-256 encrypted, and zero-knowledge hashed", speaker: "David Chen", time: "10:04 AM" },
      { text: "ONNX deep-filter model now runs in WebAssembly SIMD with only 4.2ms inference latency", speaker: "Dr. Sofia Morales", time: "10:05 AM" }
    ],
    attendees: [
      { name: 'Alex Rivera', role: 'Host', verified: true },
      { name: 'Priya Sharma', role: 'Lead', verified: true },
      { name: 'Marcus Vance', role: 'Architect', verified: true },
      { name: 'Elena Rostova', role: 'PM', verified: true },
      { name: 'David Chen', role: 'Infra Lead', verified: true },
      { name: 'Dr. Sofia Morales', role: 'AI Lead', verified: true },
    ]
  },
  {
    id: 'meet-ai-cluster-budget',
    title: 'AI GPU Infrastructure & Q4 Cluster Budget Sync',
    code: 'fin-gpu-sync',
    date: 'Yesterday, Nov 14, 2026',
    time: '2:00 PM - 2:38 PM',
    duration: '38 mins',
    participantCount: 5,
    attendanceRate: '100%',
    verifiedBadge: '5/5 Verified Biometrically',
    actionItemsCount: 6,
    decisionsCount: 4,
    status: 'Completed',
    summary: 'Approved $42,000 monthly H100 cluster allocation on Kubernetes for low-latency live transcription and voice translation fine-tuning. Scaled down idle spot instances to save 31% on nightly batch runs.',
    category: 'Finance & Infra',
    sentimentScore: '91% Positive',
    transcriptSnippets: [
      { text: "budget decisions approved $42,000 monthly allocation for H100 GPU cluster reserve", speaker: "Elena Rostova", time: "02:14 PM" },
      { text: "spot instance pruning saved 31% on overnight batch embeddings and vector indices", speaker: "David Chen", time: "02:22 PM" }
    ],
    attendees: [
      { name: 'Alex Rivera', role: 'Host', verified: true },
      { name: 'Elena Rostova', role: 'PM', verified: true },
      { name: 'David Chen', role: 'Infra Lead', verified: true },
      { name: 'Dr. Sofia Morales', role: 'AI Lead', verified: true },
      { name: 'Marcus Vance', role: 'Architect', verified: true }
    ]
  },
  {
    id: 'meet-ux-redesign',
    title: 'Cross-Functional UX Redesign: Video Canvas 2.0',
    code: 'des-canvas-2',
    date: 'Wednesday, Nov 12, 2026',
    time: '11:00 AM - 11:54 AM',
    duration: '54 mins',
    participantCount: 8,
    attendanceRate: '96%',
    verifiedBadge: '8/8 Verified Biometrically',
    actionItemsCount: 5,
    decisionsCount: 2,
    status: 'Completed',
    summary: 'Reviewed interactive prototypes for the floating subtitle translation overlay and collapsible AI Co-Pilot sidebar. Usability testing revealed 88% satisfaction with active speaker glowing halo indicators.',
    category: 'Design & UX',
    sentimentScore: '98% Positive',
    transcriptSnippets: [
      { text: "action items from Q4 sync include floating subtitle bar and dual language captions", speaker: "Priya Sharma", time: "11:15 AM" },
      { text: "active speaker glowing halos reduced visual eye fatigue during large 12-person calls", speaker: "Elena Rostova", time: "11:32 AM" }
    ],
    attendees: [
      { name: 'Alex Rivera', role: 'Host', verified: true },
      { name: 'Priya Sharma', role: 'Lead', verified: true },
      { name: 'Elena Rostova', role: 'PM', verified: true }
    ]
  },
  {
    id: 'meet-security-soc2',
    title: 'Security Incident Post-Mortem & SOC2 Audit Review',
    code: 'sec-audit-2026',
    date: 'Monday, Nov 10, 2026',
    time: '4:00 PM - 4:42 PM',
    duration: '42 mins',
    participantCount: 7,
    attendanceRate: '100%',
    verifiedBadge: '7/7 Verified Biometrically',
    actionItemsCount: 3,
    decisionsCount: 5,
    status: 'Completed',
    summary: 'Zero vulnerabilities found in facial recognition feature. Enforced HMAC-SHA256 tokens for WebRTC signaling channels. Signed compliance checklist for enterprise enterprise single sign-on.',
    category: 'Security',
    sentimentScore: '96% Positive',
    transcriptSnippets: [
      { text: "facial recognition biometric vectors confirmed strictly isolated in HSM enclave", speaker: "David Chen", time: "04:12 PM" },
      { text: "budget decisions for penetration testing vendor finalized with Bugcrowd", speaker: "Alex Rivera", time: "04:29 PM" }
    ],
    attendees: [
      { name: 'Alex Rivera', role: 'Host', verified: true },
      { name: 'David Chen', role: 'Infra Lead', verified: true },
      { name: 'Marcus Vance', role: 'Architect', verified: true }
    ]
  }
];

export const UPCOMING_MEETINGS = [
  {
    id: 'up-1',
    title: 'Executive AI Demo & Customer Advisory Board',
    code: 'cab-demo-q4',
    time: 'Tomorrow, 9:00 AM',
    duration: '45m',
    participants: ['Alex Rivera', 'Elena Rostova', 'Dr. Sofia Morales', '+5 Enterprise Leads'],
    category: 'Customer Advisory'
  },
  {
    id: 'up-2',
    title: 'Model Distillation & Real-Time Voice Translation Sync',
    code: 'ai-voice-eval',
    time: 'Nov 17, 2:30 PM',
    duration: '30m',
    participants: ['Dr. Sofia Morales', 'Priya Sharma', 'Alex Rivera'],
    category: 'Research'
  }
];

export const PLATFORM_STATS = {
  totalHoursSaved: '142.5 hrs',
  meetingsSummarized: 348,
  actionItemsTracked: 1280,
  actionItemsCompleted: '92.4%',
  averageAttendanceRate: '98.8%',
  biometricVerificationAccuracy: '99.7%'
};

export const SUPPORTED_TRANSLATION_LANGUAGES = [
  { code: 'none', label: 'Original (English)' },
  { code: 'Hindi', label: 'Hindi (हिंदी)' },
  { code: 'German', label: 'German (Deutsch)' },
  { code: 'Spanish', label: 'Spanish (Español)' },
  { code: 'Japanese', label: 'Japanese (日本語)' },
  { code: 'French', label: 'French (Français)' },
];
