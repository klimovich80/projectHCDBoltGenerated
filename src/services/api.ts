const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Members API
  async getMembers(params?: { search?: string; status?: string; membershipType?: string }) {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    return this.request(`/members${queryString ? `?${queryString}` : ''}`);
  }

  async getMember(id: string) {
    return this.request(`/members/${id}`);
  }

  async createMember(memberData: any) {
    return this.request('/members', {
      method: 'POST',
      body: JSON.stringify(memberData),
    });
  }

  async updateMember(id: string, memberData: any) {
    return this.request(`/members/${id}`, {
      method: 'PUT',
      body: JSON.stringify(memberData),
    });
  }

  async deleteMember(id: string) {
    return this.request(`/members/${id}`, {
      method: 'DELETE',
    });
  }

  // Horses API
  async getHorses(params?: { search?: string; status?: string; experienceLevel?: string }) {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    return this.request(`/horses${queryString ? `?${queryString}` : ''}`);
  }

  async getHorse(id: string) {
    return this.request(`/horses/${id}`);
  }

  async createHorse(horseData: any) {
    return this.request('/horses', {
      method: 'POST',
      body: JSON.stringify(horseData),
    });
  }

  async updateHorse(id: string, horseData: any) {
    return this.request(`/horses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(horseData),
    });
  }

  async deleteHorse(id: string) {
    return this.request(`/horses/${id}`, {
      method: 'DELETE',
    });
  }

  // Bookings API
  async getBookings(params?: { search?: string; status?: string; date?: string; type?: string }) {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    return this.request(`/bookings${queryString ? `?${queryString}` : ''}`);
  }

  async getBooking(id: string) {
    return this.request(`/bookings/${id}`);
  }

  async createBooking(bookingData: any) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  async updateBooking(id: string, bookingData: any) {
    return this.request(`/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookingData),
    });
  }

  async deleteBooking(id: string) {
    return this.request(`/bookings/${id}`, {
      method: 'DELETE',
    });
  }

  async getDashboardStats() {
    return this.request('/bookings/stats/dashboard');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiService = new ApiService();