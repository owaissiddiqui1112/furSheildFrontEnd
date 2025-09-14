const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request('/auth/me');
  }

  // Pet endpoints
  async getPets() {
    return this.request('/pets');
  }

  async createPet(petData) {
    return this.request('/pets/add', {
      method: 'POST',
      body: JSON.stringify(petData),
    });
  }

  async getPetById(id) {
    return this.request(`/pets/${id}`);
  }

  async updatePet(id, petData) {
    return this.request(`/pets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(petData),
    });
  }

  async deletePet(id) {
    return this.request(`/pets/${id}`, {
      method: 'DELETE',
    });
  }

  // Health records endpoints
  async getHealthRecords(petId) {
    return this.request(`/health/${petId}`);
  }

  async addHealthRecord(recordData) {
    return this.request('/health', {
      method: 'POST',
      body: JSON.stringify(recordData),
    });
  }

  async updateHealthRecord(id, recordData) {
    return this.request(`/health/${id}`, {
      method: 'PUT',
      body: JSON.stringify(recordData),
    });
  }

  async deleteHealthRecord(id) {
    return this.request(`/health/${id}`, {
      method: 'DELETE',
    });
  }

  // Appointment endpoints
  async getAppointments() {
    return this.request('/appointments');
  }

  async bookAppointment(appointmentData) {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  }

  async updateAppointment(id, appointmentData) {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(appointmentData),
    });
  }

  async cancelAppointment(id) {
    return this.request(`/appointments/${id}`, {
      method: 'DELETE',
    });
  }

  // Product endpoints
  async getProducts() {
    return this.request('/products');
  }

  async addProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(id, productData) {
    return this.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Order endpoints
  async getOrders() {
    return this.request('/orders');
  }

  async placeOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async updateOrder(id, orderData) {
    return this.request(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(orderData),
    });
  }

  async cancelOrder(id) {
    return this.request(`/orders/${id}`, {
      method: 'DELETE',
    });
  }

  // Adoption endpoints
  async getAdoptions() {
    return this.request('/adoptions');
  }

  async addAdoption(adoptionData) {
    return this.request('/adoptions', {
      method: 'POST',
      body: JSON.stringify(adoptionData),
    });
  }

  async updateAdoption(id, adoptionData) {
    return this.request(`/adoptions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(adoptionData),
    });
  }

  async deleteAdoption(id) {
    return this.request(`/adoptions/${id}`, {
      method: 'DELETE',
    });
  }
}

export default new ApiService();
