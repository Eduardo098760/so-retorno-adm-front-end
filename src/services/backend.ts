import api from './api';

// =================== INTERFACES ===================
export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  status: 'active' | 'inactive';
  driversCount: number;
  ridesCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  license: string;
  licenseCategory: string;
  companyId: string;
  status: 'active' | 'inactive' | 'suspended';
  rating: number;
  totalRides: number;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string;
  address: string;
  city: string;
  state: string;
  totalRides: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  pricePerKm: number;
  includedKm: number;
  active: boolean;
  createdAt: string;
}

export interface Ride {
  id: string;
  clientId: string;
  driverId: string;
  companyId: string;
  categoryId: string;
  origin: string;
  destination: string;
  distance: number;
  basePrice: number;
  extraKmPrice: number;
  totalPrice: number;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  requestedAt: string;
  completedAt?: string;
  client?: Client;
  driver?: Driver;
  category?: Category;
}

export interface Payout {
  id: string;
  driverId: string;
  companyId: string;
  amount: number;
  rides: string[];
  status: 'pending' | 'approved' | 'paid' | 'rejected';
  requestedAt: string;
  processedAt?: string;
  driver?: Driver;
}

// =================== COMPANY SERVICES ===================
export const companyService = {
  async getAll(): Promise<Company[]> {
    const response = await api.get('/companies');
    return response.data;
  },

  async getById(id: string): Promise<Company> {
    const response = await api.get(`/companies/${id}`);
    return response.data;
  },

  async create(data: Omit<Company, 'id' | 'createdAt' | 'updatedAt' | 'driversCount' | 'ridesCount'>): Promise<Company> {
    const response = await api.post('/companies', data);
    return response.data;
  },

  async update(id: string, data: Partial<Company>): Promise<Company> {
    const response = await api.put(`/companies/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/companies/${id}`);
  },

  async getStats(): Promise<{
    total: number;
    active: number;
    inactive: number;
    totalDrivers: number;
    totalRides: number;
  }> {
    const response = await api.get('/companies/stats');
    return response.data;
  }
};

// =================== DRIVER SERVICES ===================
export const driverService = {
  async getAll(companyId?: string): Promise<Driver[]> {
    const url = companyId ? `/drivers?companyId=${companyId}` : '/drivers';
    const response = await api.get(url);
    return response.data;
  },

  async getById(id: string): Promise<Driver> {
    const response = await api.get(`/drivers/${id}`);
    return response.data;
  },

  async create(data: Omit<Driver, 'id' | 'createdAt' | 'rating' | 'totalRides'>): Promise<Driver> {
    const response = await api.post('/drivers', data);
    return response.data;
  },

  async update(id: string, data: Partial<Driver>): Promise<Driver> {
    const response = await api.put(`/drivers/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/drivers/${id}`);
  },

  async getStats(): Promise<{
    total: number;
    active: number;
    averageRating: number;
    topPerformers: Driver[];
  }> {
    const response = await api.get('/drivers/stats');
    return response.data;
  }
};

// =================== CLIENT SERVICES ===================
export const clientService = {
  async getAll(): Promise<Client[]> {
    const response = await api.get('/clients');
    return response.data;
  },

  async getById(id: string): Promise<Client> {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  async create(data: Omit<Client, 'id' | 'createdAt' | 'totalRides'>): Promise<Client> {
    const response = await api.post('/clients', data);
    return response.data;
  },

  async update(id: string, data: Partial<Client>): Promise<Client> {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/clients/${id}`);
  },

  async getStats(): Promise<{
    total: number;
    newThisMonth: number;
    totalRides: number;
    topClients: Client[];
  }> {
    const response = await api.get('/clients/stats');
    return response.data;
  }
};

// =================== CATEGORY SERVICES ===================
export const categoryService = {
  async getAll(): Promise<Category[]> {
    const response = await api.get('/categories');
    return response.data;
  },

  async getById(id: string): Promise<Category> {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },

  async create(data: Omit<Category, 'id' | 'createdAt'>): Promise<Category> {
    const response = await api.post('/categories', data);
    return response.data;
  },

  async update(id: string, data: Partial<Category>): Promise<Category> {
    const response = await api.put(`/categories/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/categories/${id}`);
  }
};

// =================== RIDE SERVICES ===================
export const rideService = {
  async getAll(filters?: {
    companyId?: string;
    driverId?: string;
    clientId?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Ride[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    const response = await api.get(`/rides?${params.toString()}`);
    return response.data;
  },

  async getById(id: string): Promise<Ride> {
    const response = await api.get(`/rides/${id}`);
    return response.data;
  },

  async create(data: Omit<Ride, 'id' | 'requestedAt' | 'completedAt'>): Promise<Ride> {
    const response = await api.post('/rides', data);
    return response.data;
  },

  async update(id: string, data: Partial<Ride>): Promise<Ride> {
    const response = await api.put(`/rides/${id}`, data);
    return response.data;
  },

  async updateStatus(id: string, status: Ride['status']): Promise<Ride> {
    const response = await api.patch(`/rides/${id}/status`, { status });
    return response.data;
  },

  async getStats(): Promise<{
    total: number;
    completed: number;
    pending: number;
    cancelled: number;
    totalRevenue: number;
    averageRating: number;
  }> {
    const response = await api.get('/rides/stats');
    return response.data;
  },

  async calculatePrice(data: {
    categoryId: string;
    origin: string;
    destination: string;
    companyBaseAddress: string;
  }): Promise<{
    totalDistance: number;
    basePrice: number;
    extraKmPrice: number;
    totalPrice: number;
    route: {
      baseToOrigin: number;
      originToDestination: number;
      destinationToBase: number;
    };
  }> {
    const response = await api.post('/rides/calculate-price', data);
    return response.data;
  }
};

// =================== PAYOUT SERVICES ===================
export const payoutService = {
  async getAll(filters?: {
    companyId?: string;
    driverId?: string;
    status?: string;
  }): Promise<Payout[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    const response = await api.get(`/payouts?${params.toString()}`);
    return response.data;
  },

  async getById(id: string): Promise<Payout> {
    const response = await api.get(`/payouts/${id}`);
    return response.data;
  },

  async create(data: Omit<Payout, 'id' | 'requestedAt' | 'processedAt'>): Promise<Payout> {
    const response = await api.post('/payouts', data);
    return response.data;
  },

  async approve(id: string): Promise<Payout> {
    const response = await api.patch(`/payouts/${id}/approve`);
    return response.data;
  },

  async reject(id: string, reason: string): Promise<Payout> {
    const response = await api.patch(`/payouts/${id}/reject`, { reason });
    return response.data;
  },

  async markAsPaid(id: string): Promise<Payout> {
    const response = await api.patch(`/payouts/${id}/paid`);
    return response.data;
  },

  async getStats(): Promise<{
    total: number;
    pending: number;
    approved: number;
    paid: number;
    totalAmount: number;
  }> {
    const response = await api.get('/payouts/stats');
    return response.data;
  }
};

// =================== DASHBOARD SERVICES ===================
export const dashboardService = {
  async getOverview(): Promise<{
    companies: {
      total: number;
      active: number;
    };
    drivers: {
      total: number;
      active: number;
      averageRating: number;
    };
    clients: {
      total: number;
      newThisMonth: number;
    };
    rides: {
      total: number;
      completed: number;
      pending: number;
      totalRevenue: number;
    };
    payouts: {
      pending: number;
      totalAmount: number;
    };
  }> {
    const response = await api.get('/dashboard/overview');
    return response.data;
  },

  async getRevenueChart(period: 'week' | 'month' | 'year'): Promise<{
    labels: string[];
    data: number[];
  }> {
    const response = await api.get(`/dashboard/revenue-chart?period=${period}`);
    return response.data;
  },

  async getRidesChart(period: 'week' | 'month' | 'year'): Promise<{
    labels: string[];
    data: number[];
  }> {
    const response = await api.get(`/dashboard/rides-chart?period=${period}`);
    return response.data;
  },

  async getTopPerformers(): Promise<{
    drivers: Driver[];
    companies: Company[];
  }> {
    const response = await api.get('/dashboard/top-performers');
    return response.data;
  }
};

// =================== REPORTS SERVICES ===================
export const reportService = {
  async getFinancialReport(filters: {
    startDate: string;
    endDate: string;
    companyId?: string;
  }): Promise<{
    totalRevenue: number;
    totalRides: number;
    averageRideValue: number;
    topCategories: Array<{
      categoryName: string;
      revenue: number;
      ridesCount: number;
    }>;
    dailyRevenue: Array<{
      date: string;
      revenue: number;
      rides: number;
    }>;
  }> {
    const response = await api.post('/reports/financial', filters);
    return response.data;
  },

  async getDriverPerformanceReport(filters: {
    startDate: string;
    endDate: string;
    companyId?: string;
  }): Promise<{
    totalDrivers: number;
    activeDrivers: number;
    averageRating: number;
    topDrivers: Array<{
      driverId: string;
      driverName: string;
      totalRides: number;
      totalRevenue: number;
      averageRating: number;
    }>;
  }> {
    const response = await api.post('/reports/driver-performance', filters);
    return response.data;
  },

  async exportToExcel(reportType: string, filters: any): Promise<Blob> {
    const response = await api.post(`/reports/export/${reportType}`, filters, {
      responseType: 'blob'
    });
    return response.data;
  }
};

export default {
  company: companyService,
  driver: driverService,
  client: clientService,
  category: categoryService,
  ride: rideService,
  payout: payoutService,
  dashboard: dashboardService,
  report: reportService
};
