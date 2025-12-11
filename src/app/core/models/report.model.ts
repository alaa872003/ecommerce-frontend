// إحصائيات عامة
export interface IOverallStats {
  totalSalesAmount: number;
  totalQuantitySold: number;
  totalOrders: number;
}

// أفضل المنتجات
export interface ITopProduct {
  _id: string;
  name: string;
  revenue: number;
  quantitySold: number;
}

// أفضل المستخدمين
export interface ITopUser {
  _id: string;
  name: string;
  email: string;
  totalSpend: number;
  totalQuantity: number;
  totalOrders: number;
}

// المبيعات الشهرية
export interface IMonthlySale {
  _id: {
    year: number;
    month: number;
  };
  totalRevenue: number;
  totalQuantity: number;
}

export interface ISalesReport {
  overallStats: IOverallStats[];
  topProducts: ITopProduct[];
  topUsers: ITopUser[];
  monthlySales: IMonthlySale[];
}

export interface ISalesReportResponse {
  message: string;
  data: ISalesReport[];
}
