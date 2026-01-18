// Local API client to replace Supabase
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class LocalAuthClient {
  token: string | null;
  authStateCallbacks: Array<(event: string, session: any) => void>;

  constructor() {
    this.token = localStorage.getItem('auth_token');
    this.authStateCallbacks = [];
  }

  notifyAuthStateChange(event: string, session: any) {
    this.authStateCallbacks.forEach(callback => {
      try {
        callback(event, session);
      } catch (error) {
        console.error('Error in auth state callback:', error);
      }
    });
  }

  async signUp({ email, password, options }: { email: string; password: string; options?: any }) {
    try {
      console.log('Client: Attempting signup for', email);
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          fullName: options?.data?.full_name || '',
        }),
      });

      const data = await response.json();
      console.log('Client: Signup response', response.ok, data);
      
      if (!response.ok) {
        return { data: { user: null, session: null }, error: new Error(data.error || 'Signup failed') };
      }

      this.token = data.token;
      localStorage.setItem('auth_token', data.token);

      const session = { access_token: data.token, user: data.user };
      
      // Notify auth state change listeners
      this.notifyAuthStateChange('SIGNED_IN', session);

      return {
        data: {
          user: data.user,
          session,
        },
        error: null,
      };
    } catch (error) {
      console.error('Client: Signup error', error);
      return { data: { user: null, session: null }, error: error as Error };
    }
  }

  async signInWithPassword({ email, password }: { email: string; password: string }) {
    try {
      console.log('Client: Attempting signin for', email);
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log('Client: Signin response', response.ok, data);
      
      if (!response.ok) {
        return { data: { user: null, session: null }, error: new Error(data.error || 'Signin failed') };
      }

      this.token = data.token;
      localStorage.setItem('auth_token', data.token);

      const session = { access_token: data.token, user: data.user };
      
      // Notify auth state change listeners
      this.notifyAuthStateChange('SIGNED_IN', session);

      return {
        data: {
          user: data.user,
          session,
        },
        error: null,
      };
    } catch (error) {
      console.error('Client: Signin error', error);
      return { data: { user: null, session: null }, error: error as Error };
    }
  }

  async signOut() {
    this.token = null;
    localStorage.removeItem('auth_token');
    
    // Notify auth state change listeners
    this.notifyAuthStateChange('SIGNED_OUT', null);
    
    return { error: null };
  }

  async getSession() {
    if (!this.token) {
      return { data: { session: null }, error: null };
    }

    const response = await fetch(`${API_URL}/auth/user`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });

    if (!response.ok) {
      this.token = null;
      localStorage.removeItem('auth_token');
      return { data: { session: null }, error: null };
    }

    const data = await response.json();
    return {
      data: {
        session: { access_token: this.token, user: data.user },
      },
      error: null,
    };
  }

  onAuthStateChange(callback: (event: string, session: any) => void) {
    // Add callback to list
    this.authStateCallbacks.push(callback);
    
    const checkAuth = async () => {
      const { data } = await this.getSession();
      if (data.session) {
        callback('SIGNED_IN', data.session);
      } else {
        callback('SIGNED_OUT', null);
      }
    };

    checkAuth();

    const storageListener = (e: StorageEvent) => {
      if (e.key === 'auth_token') {
        checkAuth();
      }
    };
    window.addEventListener('storage', storageListener);

    return {
      data: {
        subscription: {
          unsubscribe: () => {
            // Remove callback from list
            const index = this.authStateCallbacks.indexOf(callback);
            if (index > -1) {
              this.authStateCallbacks.splice(index, 1);
            }
            window.removeEventListener('storage', storageListener);
          },
        },
      },
    };
  }
}

class LocalDBClient {
  authClient: LocalAuthClient;

  constructor(authClient: LocalAuthClient) {
    this.authClient = authClient;
  }

  from(table: string) {
    return new TableQuery(table, this.authClient);
  }
}

class TableQuery {
  table: string;
  authClient: LocalAuthClient;
  filters: any[];
  selectFields: string;
  orderField: string | null;
  orderAsc: boolean;

  constructor(table: string, authClient: LocalAuthClient) {
    this.table = table;
    this.authClient = authClient;
    this.filters = [];
    this.selectFields = '*';
    this.orderField = null;
    this.orderAsc = true;
  }

  select(fields = '*') {
    this.selectFields = fields;
    return this;
  }

  eq(field: string, value: any) {
    this.filters.push({ field, operator: 'eq', value });
    return this;
  }

  order(field: string, options: { ascending?: boolean } = {}) {
    this.orderField = field;
    this.orderAsc = options.ascending !== false;
    return this;
  }

  async maybeSingle() {
    const result = await this.execute();
    return { data: result.data?.[0] || null, error: result.error };
  }

  async single() {
    const result = await this.execute();
    if (!result.data || result.data.length === 0) {
      return { data: null, error: new Error('No rows found') };
    }
    return { data: result.data[0], error: result.error };
  }

  async execute() {
    try {
      const token = this.authClient.token;
      const headers: any = { 'Content-Type': 'application/json' };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      console.log(`Client: Fetching ${this.table}`, { filters: this.filters });
      const response = await fetch(`${API_URL}/${this.table}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        const error = await response.json();
        console.error(`Client: Error fetching ${this.table}:`, error);
        return { data: null, error: new Error(error.error || 'Request failed') };
      }

      const result = await response.json();
      console.log(`Client: Response from ${this.table}:`, result);
      let data = result[this.table] || [];
      console.log(`Client: Initial data array from ${this.table}:`, data);
      console.log(`Client: Filters to apply:`, this.filters);

      this.filters.forEach(({ field, operator, value }) => {
        console.log(`Client: Applying filter - ${field} ${operator} ${value}`);
        if (operator === 'eq') {
          const beforeFilter = data.length;
          data = data.filter((item: any) => {
            const matches = item[field] === value;
            console.log(`Client: Item ${JSON.stringify(item)} - field "${field}" value "${item[field]}" === "${value}"? ${matches}`);
            return matches;
          });
          console.log(`Client: Filter result - ${beforeFilter} items -> ${data.length} items`);
        }
      });

      if (this.orderField) {
        data.sort((a: any, b: any) => {
          if (this.orderAsc) {
            return a[this.orderField!] > b[this.orderField!] ? 1 : -1;
          } else {
            return a[this.orderField!] < b[this.orderField!] ? 1 : -1;
          }
        });
      }

      console.log(`Client: Final filtered data from ${this.table}:`, data);
      return { data, error: null };
    } catch (error) {
      console.error(`Client: Exception in execute for ${this.table}:`, error);
      return { data: null, error: error as Error };
    }
  }

  async insert(data: any) {
    try {
      const token = this.authClient.token;
      const response = await fetch(`${API_URL}/${this.table}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        return { data: null, error: new Error(error.error || 'Insert failed') };
      }

      const result = await response.json();
      return { data: result[Object.keys(result)[0]], error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  }

  async update(data: any) {
    try {
      const token = this.authClient.token;
      const id = this.filters.find(f => f.field === 'id')?.value;

      const response = await fetch(`${API_URL}/${this.table}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        return { data: null, error: new Error(error.error || 'Update failed') };
      }

      const result = await response.json();
      return { data: result[Object.keys(result)[0]], error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  }
}

const authClient = new LocalAuthClient();
const dbClient = new LocalDBClient(authClient);

export const localClient = {
  auth: authClient,
  from: (table: string) => dbClient.from(table),
};

export const supabase = localClient;
