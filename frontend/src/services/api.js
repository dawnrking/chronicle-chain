const API_BASE = '/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || '请求失败');
      }
      
      return data;
    } catch (error) {
      console.error(`API请求失败 [${endpoint}]:`, error);
      throw error;
    }
  }

  // 朝代相关
  async getDynasties() {
    return this.request('/dynasties');
  }

  async getDynasty(id) {
    return this.request(`/dynasties/${id}`);
  }

  // 待补充内容
  async getPendingContent(dynasty = null) {
    const query = dynasty ? `?dynasty=${dynasty}` : '';
    return this.request(`/pending-content${query}`);
  }

  async getEvent(id) {
    return this.request(`/events/${id}`);
  }

  async getEvents(dynasty = null, status = null) {
    const params = new URLSearchParams();
    if (dynasty) params.append('dynasty', dynasty);
    if (status) params.append('status', status);
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/events${query}`);
  }

  // 帝王相关
  async getEmperors(dynasty = null) {
    const query = dynasty ? `?dynasty=${dynasty}` : '';
    return this.request(`/emperors${query}`);
  }

  async getEmperor(id) {
    return this.request(`/emperors/${id}`);
  }

  // 人物相关
  async getFigures(dynasty = null, category = null) {
    const params = new URLSearchParams();
    if (dynasty) params.append('dynasty', dynasty);
    if (category) params.append('category', category);
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/figures${query}`);
  }

  async getFigure(id) {
    return this.request(`/figures/${id}`);
  }

  // 提交内容
  async submitContent(data) {
    return this.request('/submit', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // AI完善
  async enhanceContent(data) {
    return this.request('/enhance', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // 生成问答
  async generateQuiz(dynasty, topic) {
    return this.request('/quiz', {
      method: 'POST',
      body: JSON.stringify({ dynasty, topic })
    });
  }

  // 用户相关
  async getUserStats(address) {
    return this.request(`/user/${address}/stats`);
  }

  async getUserNFTs(address) {
    return this.request(`/user/${address}/nfts`);
  }

  async getUserSubmissions(address) {
    return this.request(`/user/${address}/submissions`);
  }

  // 排行榜
  async getLeaderboard() {
    return this.request('/leaderboard');
  }
}

export const api = new ApiService();
