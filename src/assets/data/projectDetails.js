import { projects } from './portfolioData.js'

const details = [
  {
    slug: 'medical-document-workflows',
    shortTitle: 'Medical document workflows',
    category: 'Applied AI / Internship',
    role: 'Workflow interface & API integration',
    context: 'DriveThruData LLP · May–July 2026',
    summary: 'A visual workspace for composing AI document pipelines and connecting them to hospital operations.',
    question: 'How can a hospital team configure document processing without asking an engineer to rebuild the pipeline?',
    overview: [
      'This internship project focused on a visual, node-based platform for configuring AI-driven medical document processing. The interface lets users compose a pipeline across ingestion, analysis, and reporting stages.',
      'The platform connected to a wider hospital assistance workflow: doctors could review patient records, compare findings with historical reports, and capture prescriptions and comments. Structured information could then move into billing and ERP processes.'
    ],
    workflow: [
      { title: 'Ingest', text: 'Medical documents' },
      { title: 'Compose', text: 'ReactFlow pipeline' },
      { title: 'Analyze', text: 'AI inference APIs' },
      { title: 'Connect', text: 'Reports, ERP & billing' }
    ],
    implementation: [
      { title: 'Visual pipeline composition', text: 'Used ReactFlow to implement a drag-and-drop directed acyclic graph (DAG). Processing stages could be connected as modular nodes rather than configured through code.' },
      { title: 'Front end to inference services', text: 'Connected the workflow engine to backend REST APIs, linking the React interface with AI inference services and downstream enterprise systems.' },
      { title: 'Clinical and financial workflows', text: 'Contributed to prescription and doctor-comment capture, automated invoice generation, ERP integration, insurance and self-pay payment paths, and billing audit support.' }
    ],
    outcome: 'A configurable workflow interface connecting document processing stages with backend AI services and hospital operations.',
    additionalHighlights: [
      'Supported comparison of current clinical findings against automatically retrieved historical reports.',
      'Enabled financial teams to audit billing documents and surface financial insights through the platform.'
    ]
  },
  {
    slug: 'monet-style-transfer',
    shortTitle: 'Learning to paint like Monet',
    category: 'Generative models / Computer vision',
    role: 'Model training & image transformation',
    context: 'Independent AI project',
    summary: 'Exploring visual domain transfer by transforming real-world photographs into Monet-style paintings.',
    question: 'How can a model learn the visual language of a painting and apply it to a photograph?',
    overview: [
      'Designed and trained a Generative Adversarial Network to transform real-world images into Monet-style paintings. The work explored image-to-style generation and visual domain transfer.',
      'Unlike the other projects here, this work centers on image generation and training experiments. It extends my computer vision experience from recognizing visual content to transforming its appearance.'
    ],
    workflow: [
      { title: 'Input', text: 'Real-world image' },
      { title: 'Learn', text: 'GAN training' },
      { title: 'Transform', text: 'Visual domain transfer' },
      { title: 'Output', text: 'Monet-style image' }
    ],
    implementation: [
      { title: 'Adversarial learning', text: 'Used a GAN-based approach for learning an image transformation between the photographic and painting domains.' },
      { title: 'Image-to-style workflow', text: 'Built a deep learning workflow that takes a real-world image as the input and produces an image with a Monet-inspired visual style.' },
      { title: 'Training experiments', text: 'Experimented with GAN training for visual domain transfer, working with Python and the deep learning tools listed below.' }
    ],
    outcome: 'An image transformation workflow and training experiments focused on Monet-style generation.',
    additionalHighlights: []
  },
  {
    slug: 'real-time-deepfake-detection',
    shortTitle: 'Deepfake detection, in real time',
    category: 'Computer vision / Full-stack',
    role: 'Video pipeline, inference & results interface',
    context: 'Independent AI project',
    summary: 'An end-to-end detection pipeline for uploaded videos and live YouTube streams.',
    question: 'How do you connect live video, model inference, and readable results in a single web application?',
    overview: [
      'Developed a real-time deepfake detection system for uploaded videos and live YouTube streams. A quantized deep learning model supports the inference pipeline, with a Django backend connecting video processing to the web interface.',
      'The work covers the complete path from video or stream ingestion through frame-level inference to a results interface. Instead of showing only a final label, the interface displays segment-wise predictions and real-time confidence updates.'
    ],
    workflow: [
      { title: 'Ingest', text: 'Upload or live stream' },
      { title: 'Process', text: 'OpenCV frames' },
      { title: 'Infer', text: 'TensorFlow Lite' },
      { title: 'Review', text: 'Segment predictions' }
    ],
    implementation: [
      { title: 'Video and stream ingestion', text: 'Built support for uploaded videos and live YouTube sources using Python, OpenCV, and yt-dlp within the processing workflow.' },
      { title: 'Quantized model inference', text: 'Used TensorFlow Lite for the quantized deep learning model, with frame-level processing feeding the detection pipeline. The system was designed for low-latency inference.' },
      { title: 'Results that follow the video', text: 'Integrated Django backend inference with a responsive web interface showing segment-level predictions and confidence updates as results arrive.' }
    ],
    outcome: 'A connected video-to-results application supporting both uploaded content and live YouTube streams.',
    additionalHighlights: ['Built the end-to-end pipeline from video/stream ingestion through frame-level model inference to a web-based results interface.'],
    extraTech: ['HTML', 'CSS']
  },
  {
    slug: 'driver-assistance',
    shortTitle: 'A clearer view from the driver’s seat',
    category: 'Computer vision / Web application',
    role: 'Detection integration & dashboard development',
    context: 'Independent AI project',
    summary: 'Vehicle maintenance monitoring, live obstacle detection, and spoken alerts in one dashboard.',
    question: 'How can a single interface bring together what is happening on the road and what a vehicle needs next?',
    overview: [
      'Developed a unified dashboard for vehicle health and maintenance monitoring alongside video-based driver assistance. The system combines a Django backend with a React front end.',
      'YOLOv4-based obstacle detection processes video streams, while real-time safety alerts and the browser’s Speech Synthesis API provide audio feedback. Live detection results and maintenance schedules are surfaced in one interface.'
    ],
    workflow: [
      { title: 'Observe', text: 'Video stream' },
      { title: 'Detect', text: 'YOLOv4 & OpenCV' },
      { title: 'Alert', text: 'Spoken safety alerts' },
      { title: 'Monitor', text: 'Vehicle dashboard' }
    ],
    implementation: [
      { title: 'Real-time obstacle detection', text: 'Integrated YOLOv4 and OpenCV to detect objects in video streams and surface the detection results through the application.' },
      { title: 'Audio feedback', text: 'Added audio alerts through the Speech Synthesis API, connecting video-based detections with spoken safety feedback.' },
      { title: 'One dashboard for the vehicle', text: 'Combined React and Django to bring live detection results, vehicle health metrics, and maintenance schedules into a unified interface.' }
    ],
    outcome: 'A unified vehicle dashboard combining maintenance information with video-based obstacle detection and audio alerts.',
    additionalHighlights: ['Combined a Django backend with a React front end to surface live detection results and maintenance schedules in one interface.'],
    resumeGithub: 'https://github.com/tri-tt-hik/Vehicle_maintenance_driver_assistance'
  }
]

export const detailedProjects = projects.map((project, index) => ({
  ...project,
  ...details[index],
  tech: [...new Set([...project.tech, ...(details[index].extraTech || [])])]
}))
