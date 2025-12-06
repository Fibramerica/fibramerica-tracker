import { Order, StageDefinition, User, ProductCatalogItem } from './types';

export const STAGES: StageDefinition[] = [
  { id: 1, name: "Recepción doc.", description: "Revisión de factura y packing list", iconName: "FileText" },
  { id: 2, name: "Aprobación", description: "Confirmación de especificaciones técnicas", iconName: "CheckCircle" },
  { id: 3, name: "Inicio prod.", description: "Ingreso de orden a línea de fábrica", iconName: "Factory" },
  { id: 4, name: "En producción", description: "Manufactura y ensamblaje", iconName: "Settings" },
  { id: 5, name: "Finalización", description: "Control de calidad y empaquetado", iconName: "PackageCheck" },
  { id: 6, name: "Revisión carga", description: "Inspección pre-embarque", iconName: "ClipboardCheck" },
  { id: 7, name: "Entrega fwd", description: "Despacho a bodega del forwarder", iconName: "Container" },
  { id: 8, name: "Transporte", description: "En tránsito internacional", iconName: "Ship" },
];

export const MOCK_USERS: User[] = [
  { 
    id: "usr_admin", 
    name: "Admin Fibramérica", 
    email: "admin@fibramerica.com", 
    company: "Fibramérica HQ", 
    role: "admin" 
  },
  { 
    id: "usr_collab", 
    name: "Juan Técnico", 
    email: "operaciones@fibramerica.com", 
    company: "Fibramérica Ops", 
    role: "collaborator" 
  },
  { 
    id: "usr_1", 
    name: "Carlos Rodriguez", 
    email: "cliente@telecom.com", 
    company: "TeleCom Sur S.A.", 
    role: "client",
    lastPurchaseDate: "2024-02-15",
    averageOrderValue: 12500
  },
  { 
    id: "usr_2", 
    name: "Ana Silva", 
    email: "ana@redesglobales.com", 
    company: "Redes Globales", 
    role: "client",
    lastPurchaseDate: "2023-05-20", // RISK: > 4 months ago
    averageOrderValue: 45000
  }
];

export const MOCK_CATALOG: ProductCatalogItem[] = [
  { id: "p1", name: "Cable Fibra Óptica ADSS 24h", category: "Cables", lastPrice: 1.20, previousPrice: 1.25, purchaseCount: 15, lastPurchased: "2024-02-15" },
  { id: "p2", name: "Caja de Empalme 24FO", category: "Conectividad", lastPrice: 45.00, previousPrice: 42.00, purchaseCount: 5, lastPurchased: "2024-02-15" },
  { id: "p3", name: "Patchcord SC/UPC 2m", category: "Conectividad", lastPrice: 2.50, previousPrice: 2.50, purchaseCount: 50, lastPurchased: "2023-09-01" },
  { id: "p4", name: "Splitter PLC 1x8", category: "Equipos", lastPrice: 12.00, previousPrice: 14.50, purchaseCount: 8, lastPurchased: "2023-10-20" },
  { id: "p5", name: "Bobina Cable Fibra 48FO", category: "Cables", lastPrice: 2250.00, previousPrice: 2100.00, purchaseCount: 2, lastPurchased: "2023-05-20" },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord_001",
    userId: "usr_1",
    orderNumber: "FB-2024-0141",
    date: "2024-02-15",
    currentStageId: 4,
    percentage: 62,
    estimatedDelivery: "2024-04-20",
    status: 'In Progress',
    total: 15400.00,
    notes: "Pedido prioritario. Revisar conectores SC/APC.",
    googleDriveLink: "https://drive.google.com/drive/u/0/folders/example",
    historyLogs: [
      { id: "h1", date: "2024-02-15", title: "Orden Recibida", description: "Documentación inicial validada por administración." },
      { id: "h2", date: "2024-02-16", title: "Producción Aprobada", description: "El cliente confirmó los planos técnicos." },
      { id: "h3", date: "2024-02-18", title: "Inicio de Manufactura", description: "Materiales asignados en línea 3." }
    ],
    messages: [
      { id: "m1", sender: "Juan Técnico", content: "Estimado Carlos, hemos iniciado la producción. Todo marcha según cronograma.", date: "2024-02-18", isInternal: false }
    ],
    products: [
      { id: "p1", name: "Cable Fibra Óptica ADSS 24h", category: "Cables", quantity: 5000, unitPrice: 1.20, datasheetUrl: "datasheet_adss_24h.pdf" },
      { id: "p2", name: "Caja de Empalme 24FO", category: "Conectividad", quantity: 50, unitPrice: 45.00, datasheetUrl: "datasheet_closure_24fo.pdf" },
    ],
    documents: [
      // Commercial / Logistics
      { id: "d1", name: "Commercial Invoice #9982", type: "invoice", category: "commercial", fileType: "pdf", size: "1.2 MB", dateAdded: "2024-02-15", uploadedBy: "Juan Técnico" },
      { id: "d2", name: "Packing List Final", type: "packing_list", category: "commercial", fileType: "pdf", size: "0.8 MB", dateAdded: "2024-02-15", uploadedBy: "Juan Técnico" },
      { id: "d3", name: "Booking Confirmation", type: "bl", category: "commercial", fileType: "pdf", size: "2.5 MB", dateAdded: "2024-02-18", uploadedBy: "Admin" },
      { id: "d8", name: "Purchase Order #455", type: "po", category: "commercial", fileType: "pdf", size: "0.5 MB", dateAdded: "2024-02-15", uploadedBy: "Juan Técnico" },
      
      // Technical / QA
      { id: "d4", name: "QA Report - Batch 001", type: "qa_report", category: "qa", fileType: "pdf", size: "3.4 MB", dateAdded: "2024-02-17", uploadedBy: "Juan Técnico" },
      { id: "d5", name: "Evidence: Container Loading", type: "photo", category: "qa", fileType: "jpg", size: "4.2 MB", dateAdded: "2024-02-19", uploadedBy: "Juan Técnico" },
      { id: "d9", name: "Certificado de Origen", type: "origin_cert", category: "commercial", fileType: "pdf", size: "1.1 MB", dateAdded: "2024-02-16", uploadedBy: "Admin" }
    ],
    documentHistory: [
      { id: "dh1", text: "Packing List subido", date: "2024-02-15 10:30", user: "Juan Técnico" },
      { id: "dh2", text: "Factura Comercial #9982 generada", date: "2024-02-15 10:35", user: "System" },
      { id: "dh3", text: "Certificado de Origen validado", date: "2024-02-16 14:20", user: "Admin" },
      { id: "dh4", text: "Reporte QA disponible", date: "2024-02-17 09:15", user: "Juan Técnico" },
      { id: "dh5", text: "Fotos de Carga subidas (Drive)", date: "2024-02-19 16:45", user: "Juan Técnico" }
    ]
  },
  {
    id: "ord_002",
    userId: "usr_1",
    orderNumber: "FB-2023-8801",
    date: "2023-09-01",
    currentStageId: 8,
    percentage: 100,
    estimatedDelivery: "2023-10-10",
    status: 'Completed',
    total: 8250.50,
    googleDriveLink: "https://drive.google.com/drive/u/0/folders/example",
    historyLogs: [
        { id: "h1", date: "2023-09-01", title: "Orden Creada", description: "Ingreso al sistema." },
        { id: "h2", date: "2023-10-10", title: "Entregado", description: "Mercadería recibida en bodega cliente." }
    ],
    products: [
      { id: "p3", name: "Patchcord SC/UPC 2m", category: "Conectividad", quantity: 2000, unitPrice: 2.50, datasheetUrl: "datasheet_patchcord_sc.pdf" },
    ],
    documents: [
      { id: "d6", name: "Commercial Invoice #8500", type: "invoice", category: "commercial", fileType: "pdf", size: "1.0 MB", dateAdded: "2023-09-01", uploadedBy: "Admin" },
      { id: "d7", name: "BL Copy", type: "bl", category: "commercial", fileType: "pdf", size: "2.1 MB", dateAdded: "2023-09-25", uploadedBy: "Juan Técnico" }
    ],
    documentHistory: [
        { id: "dh1", text: "Documentación inicial cargada", date: "2023-09-01", user: "Admin" },
        { id: "dh2", text: "BL Final disponible", date: "2023-09-25", user: "Juan Técnico" }
    ]
  },
  {
    id: "ord_003",
    userId: "usr_1",
    orderNumber: "FB-2023-8910",
    date: "2023-10-20",
    currentStageId: 2,
    percentage: 15,
    estimatedDelivery: "2023-12-05",
    status: 'In Progress',
    total: 22100.00,
    googleDriveLink: "https://drive.google.com/drive/u/0/folders/example",
    historyLogs: [
        { id: "h1", date: "2023-10-20", title: "Revisión Documental", description: "Esperando OK financiero." }
    ],
    products: [
      { id: "p4", name: "Splitter PLC 1x8", category: "Equipos", quantity: 300, unitPrice: 12.00, datasheetUrl: "datasheet_splitter_plc.pdf" },
      { id: "p1", name: "Cable Fibra Óptica Drop 2h", category: "Cables", quantity: 10000, unitPrice: 0.15, datasheetUrl: "datasheet_drop_2f.pdf" },
    ]
  },
  {
    id: "ord_004",
    userId: "usr_2",
    orderNumber: "FB-2023-9005",
    date: "2023-05-20", // OLD DATE to trigger churn alert
    currentStageId: 8,
    percentage: 100,
    estimatedDelivery: "2023-07-15",
    status: 'Completed',
    total: 45000.00,
    products: [
      { id: "p5", name: "Bobina Cable Fibra 48FO", category: "Cables", quantity: 20, unitPrice: 2250.00 },
    ]
  }
];