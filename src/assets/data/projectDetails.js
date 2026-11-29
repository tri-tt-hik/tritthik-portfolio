import { projects } from './portfolioData.js'

const details = [
  {
    slug: 'medical-document-workflows',
    shortTitle: 'MedAudit AI',
    category: 'Applied AI / Internship',
    role: 'Hospital workflows, document processing & API integration',
    context: 'DriveThruData LLP · May–July 2026',
    summary: 'A hospital workspace that connects report intake, AI-assisted clinical review, and ERPNext billing and insurance.',
    previewContext: 'The same report passes through several teams. Reception registers and routes it, the assigned doctor reviews the source findings, and reception and insurance handle the bill. I also built a drag-and-drop ReactFlow editor for configuring document pipelines.',
    question: 'How does a patient report move from reception to clinical review, billing, and insurance?',
    overview: [
      'MedAudit AI gives reception, doctors, and insurance staff their own work queues. Reception registers or matches a patient, creates a visit, uploads the report, and routes it to an available doctor by specialty. Returning visits stay linked by a persistent patient registration ID.',
      'Doctors can check AI-prepared summaries against the extracted findings and original PDF, compare prior visits, correct results, and record remarks and bill items. Once reviewed, reception handles cash collection or submits a claim. Insurance records its decision, and any remaining patient balance returns to reception.'
    ],
    workflow: [
      { title: 'Register', text: 'Patient intake & assignment' },
      { title: 'Extract', text: 'PDF text, OCR & findings' },
      { title: 'Review', text: 'Source pages & prior visits' },
      { title: 'Settle', text: 'Billing, cash or insurance' }
    ],
    implementation: [
      { title: 'Three staff workspaces', text: 'Built reception, doctor, and insurance workflows backed by staff sessions, assignment-scoped review, and queues that reflect each team’s next action.' },
      { title: 'Reviewable document extraction', text: 'Used native text for digital PDFs and OCR for scans. Preserved page references, added targeted recovery for failed pages, and blocked clinical approval until source extraction was complete.' },
      { title: 'ERPNext and insurance handoffs', text: 'Connected reviewed bill items to ERPNext records, tracked cash and insurance payments, and added support for partial claim approval, outstanding balances, and retryable ERP synchronization.' },
      { title: 'Drag-and-drop workflow builder', text: 'Also built a separate node-based ReactFlow application. Users connect ingestion, AI analysis, and reporting nodes into a directed acyclic graph, so they can configure a document pipeline visually.' }
    ],
    outcome: 'A working prototype that keeps document review, staff handoffs, insurance decisions, and payment state linked to one patient visit.',
    screenshots: [
      { src: '/projects/medaudit/reception-queue.jpg', caption: 'Reception visit queue', alt: 'MedAudit AI reception workspace with synthetic visits, doctor assignments, next actions, and patient balances.' },
      { src: '/projects/medaudit/doctor-review.jpg', caption: 'Doctor report review', alt: 'MedAudit AI doctor workspace showing an assigned report, source coverage, and extracted findings.' },
      { src: '/projects/medaudit/insurance-assessment.jpg', caption: 'Insurance claim assessment', alt: 'MedAudit AI insurance workspace showing the claim status, bill total, and patient balance for a synthetic visit.' }
    ],
    additionalHighlights: [
      'Made the original PDF, extracted results, AI draft, and patient history available from the assigned doctor’s review workspace.',
      'Kept local review, claim, and payment state intact when ERPNext synchronization needed a retry.'
    ]
  },
  {
    slug: 'monet-style-transfer',
    shortTitle: 'Learning to paint like Monet',
    category: 'Generative models / Computer vision',
    role: 'Model training & image transformation',
    context: 'Independent AI project',
    summary: 'Exploring visual domain transfer by transforming real-world photographs into Monet-style paintings.',
    previewContext: 'This was a generative vision experiment in learning the relationship between two image domains. The aim was to change the color, texture, and brushwork of photographs while preserving enough of the original scene to recognize it.',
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
    previewContext: 'Uploaded clips and live streams pose different challenges. The system ingests both and reports predictions by video segment, so a viewer can see where model confidence changes as the video progresses.',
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
    previewContext: 'Drivers need information on two timescales. Detection and spoken alerts give immediate feedback on video footage. The maintenance view brings vehicle condition and service history together for longer-term decisions.',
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
