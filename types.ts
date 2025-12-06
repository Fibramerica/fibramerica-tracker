export type Role = 'admin' | 'collaborator' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: Role;
  lastPurchaseDate?: string; // For Churn detection
  averageOrderValue?: number;
}

export type ProductCategory = 'Cables' | 'Conectividad' | 'Equipos' | 'Accesorios' | 'Herramientas';

export type DocType = 'invoice' | 'packing_list' | 'bl' | 'certificate' | 'photo' | 'video' | 'datasheet' | 'qa_report' | 'proforma' | 'po' | 'origin_cert' | 'customs';

export interface Document {
  id: string;
  name: string;
  type: DocType;
  category: 'commercial' | 'technical' | 'qa' | 'other'; // Expanded categories
  fileType: 'pdf' | 'jpg' | 'png' | 'mp4' | 'zip';
  size: string;
  dateAdded: string;
  uploadedBy?: string;
}

export interface Product {
  id: string;
  name: string;
  category?: ProductCategory;
  quantity: number;
  unitPrice: number;
  // Link to specific technical spec
  datasheetUrl?: string; 
}

// For the Product Catalog / History view
export interface ProductCatalogItem {
  id: string;
  name: string;
  category: ProductCategory;
  lastPrice: number;
  previousPrice: number; // To calculate variation
  purchaseCount: number; // Frequency
  lastPurchased: string;
  image?: string;
}

export interface OrderHistoryLog {
  id: string;
  date: string;
  title: string;
  description: string;
  icon?: string;
}

export interface DocumentHistoryLog {
  id: string;
  text: string;
  date: string;
  user: string;
}

export interface OrderMessage {
  id: string;
  sender: string;
  content: string;
  date: string;
  isInternal: boolean;
}

export type OrderStatus = 'In Progress' | 'Completed' | 'Pending';

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  date: string; // ISO date string
  currentStageId: number; // 1-8
  percentage: number;
  estimatedDelivery: string;
  status: OrderStatus;
  total: number;
  products: Product[];
  notes?: string;
  historyLogs?: OrderHistoryLog[];
  documentHistory?: DocumentHistoryLog[];
  messages?: OrderMessage[];
  documents?: Document[]; // Attached documents
  googleDriveLink?: string; // Link to external photos
}

export interface StageDefinition {
  id: number;
  name: string;
  description?: string;
  iconName: string; // Mapping to Lucide icons
}