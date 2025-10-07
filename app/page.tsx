// pages/index.tsx
"use client"
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: 'user' | 'admin' | 'moderator';
  created_at?: string;
}

interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin' | 'moderator';
}

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    phone: '',
    role: 'user'
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await fetch('/api/users');
      
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const data: User[] = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setMessage('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const url = editingId ? `/api/users/${editingId}` : '/api/users';
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setMessage(editingId ? 'User updated successfully!' : 'User created successfully!');
        resetForm();
        fetchUsers();
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || 'Error saving user');
      }
    } catch (error) {
      console.error('Error saving user:', error);
      setMessage('Failed to save user');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const response = await fetch(`/api/users/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setMessage('User deleted successfully!');
        fetchUsers();
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || 'Error deleting user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      setMessage('Failed to delete user');
    }
  };

  const handleEdit = (user: User): void => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      role: user.role
    });
    setEditingId(user.id);
  };

  const resetForm = (): void => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'user'
    });
    setEditingId(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="container">
      <header className="header">
        <h1><i className="fas fa-users"></i> User Management</h1>
        <p>Create, read, update, and delete users with PostgreSQL</p>
      </header>

      <div className="content">
        <div className="form-section">
          <div className="card">
            <h2>{editingId ? 'Edit User' : 'Add New User'}</h2>
            {message && (
              <div className={`message ${message.includes('Error') || message.includes('Failed') ? 'error' : 'success'}`}>
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="moderator">Moderator</option>
                </select>
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <><i className="fas fa-spinner fa-spin"></i> Saving...</>
                  ) : editingId ? (
                    <><i className="fas fa-save"></i> Update User</>
                  ) : (
                    <><i className="fas fa-plus"></i> Add User</>
                  )}
                </button>
                
                {editingId && (
                  <button 
                    type="button" 
                    className="btn-secondary"
                    onClick={resetForm}
                  >
                    <i className="fas fa-times"></i> Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
        
        <div className="list-section">
          <div className="card">
            <div className="card-header">
              <h2>User List</h2>
              <button 
                className="btn-refresh"
                onClick={fetchUsers}
                disabled={loading}
              >
                <i className="fas fa-sync-alt"></i> Refresh
              </button>
            </div>
            
            {loading ? (
              <div className="loading">
                <i className="fas fa-spinner fa-spin"></i> Loading users...
              </div>
            ) : users.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-users-slash"></i>
                <p>No users found. Add your first user above!</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="user-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone || '-'}</td>
                        <td>
                          <span className={`role-badge role-${user.role}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="actions">
                          <button 
                            className="btn-edit"
                            onClick={() => handleEdit(user)}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => handleDelete(user.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          color: #2c3e50;
        }
        
        .header h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }
        
        .header p {
          font-size: 1.1rem;
          color: #7f8c8d;
        }
        
        .content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 30px;
        }
        
        @media (max-width: 768px) {
          .content {
            grid-template-columns: 1fr;
          }
        }
        
        .card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          padding: 25px;
          transition: transform 0.3s ease;
        }
        
        .card:hover {
          transform: translateY(-5px);
        }
        
        .card h2 {
          margin-bottom: 20px;
          color: #2c3e50;
          border-bottom: 2px solid #3498db;
          padding-bottom: 10px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #34495e;
        }
        
        input, select {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 16px;
          transition: border 0.3s;
        }
        
        input:focus, select:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
        }
        
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 25px;
        }
        
        button {
          padding: 12px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 600;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .btn-primary {
          background: #3498db;
          color: white;
        }
        
        .btn-primary:hover:not(:disabled) {
          background: #2980b9;
        }
        
        .btn-secondary {
          background: #95a5a6;
          color: white;
        }
        
        .btn-secondary:hover:not(:disabled) {
          background: #7f8c8d;
        }
        
        .btn-refresh {
          background: #2ecc71;
          color: white;
        }
        
        .btn-refresh:hover:not(:disabled) {
          background: #27ae60;
        }
        
        .btn-edit {
          background: #f39c12;
          color: white;
          padding: 8px 12px;
        }
        
        .btn-edit:hover {
          background: #e67e22;
        }
        
        .btn-delete {
          background: #e74c3c;
          color: white;
          padding: 8px 12px;
        }
        
        .btn-delete:hover {
          background: #c0392b;
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .message {
          padding: 12px 15px;
          border-radius: 6px;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }
        
        .error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
        
        .loading, .empty-state {
          text-align: center;
          padding: 40px 20px;
          color: #7f8c8d;
        }
        
        .empty-state i {
          font-size: 3rem;
          margin-bottom: 15px;
          opacity: 0.5;
        }
        
        .table-container {
          overflow-x: auto;
        }
        
        .user-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .user-table th {
          background: #34495e;
          color: white;
          text-align: left;
          padding: 12px 15px;
        }
        
        .user-table td {
          padding: 12px 15px;
          border-bottom: 1px solid #ecf0f1;
        }
        
        .user-table tr:hover {
          background: #f8f9fa;
        }
        
        .actions {
          display: flex;
          gap: 5px;
        }
        
        .role-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }
        
        .role-user {
          background: #d6eaf8;
          color: #2c81ba;
        }
        
        .role-admin {
          background: #fadbd8;
          color: #c0392b;
        }
        
        .role-moderator {
          background: #d5f5e3;
          color: #27ae60;
        }
      `}</style>
    </div>
  );
}