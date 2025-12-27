import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Sample user table data matching the design
  const userData = [
    { 
      id: 1, 
      name: 'Michael Holz', 
      avatar: 'MH', 
      dateCreated: '04/10/2013', 
      role: 'Admin', 
      status: 'Active' 
    },
    { 
      id: 2, 
      name: 'Paula Wilson', 
      avatar: 'PW', 
      dateCreated: '05/08/2014', 
      role: 'Publisher', 
      status: 'Active' 
    },
    { 
      id: 3, 
      name: 'Antonio Moreno', 
      avatar: 'AM', 
      dateCreated: '11/05/2015', 
      role: 'Publisher', 
      status: 'Suspended' 
    },
    { 
      id: 4, 
      name: 'Mary Saveley', 
      avatar: 'MS', 
      dateCreated: '06/09/2016', 
      role: 'Reviewer', 
      status: 'Active' 
    },
    { 
      id: 5, 
      name: 'Martin Sommer', 
      avatar: 'MS', 
      dateCreated: '12/08/2017', 
      role: 'Moderator', 
      status: 'Inactive' 
    },
    { 
      id: 6, 
      name: 'Sarah Johnson', 
      avatar: 'SJ', 
      dateCreated: '03/15/2018', 
      role: 'Editor', 
      status: 'Active' 
    },
    { 
      id: 7, 
      name: 'David Brown', 
      avatar: 'DB', 
      dateCreated: '07/22/2019', 
      role: 'Publisher', 
      status: 'Active' 
    },
    { 
      id: 8, 
      name: 'Emily Davis', 
      avatar: 'ED', 
      dateCreated: '09/30/2020', 
      role: 'Reviewer', 
      status: 'Inactive' 
    },
    { 
      id: 9, 
      name: 'James Wilson', 
      avatar: 'JW', 
      dateCreated: '01/12/2021', 
      role: 'Admin', 
      status: 'Active' 
    },
    { 
      id: 10, 
      name: 'Lisa Anderson', 
      avatar: 'LA', 
      dateCreated: '05/18/2022', 
      role: 'Moderator', 
      status: 'Suspended' 
    }
  ];

  // Calculate pagination
  const totalPages = Math.ceil(userData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = userData.slice(startIndex, endIndex);

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Suspended':
        return 'status-suspended';
      case 'Inactive':
        return 'status-inactive';
      default:
        return '';
    }
  };

  const getAvatarColor = (name) => {
    const colors = [
      '#4A90E2', '#50C878', '#FF6B6B', '#FFA500', '#9B59B6',
      '#1ABC9C', '#E74C3C', '#3498DB', '#E67E22', '#16A085'
    ];
    return colors[name.length % colors.length];
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="user-info">
          <h1>Welcome, {user?.name}!</h1>
          <div className="user-details">
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Date of Birth:</strong> {user?.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString('en-US') : 'N/A'}</p>
          </div>
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <h2 className="table-title">User Management</h2>
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Date Created</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td className="name-cell">
                    <div className="user-avatar" style={{ backgroundColor: getAvatarColor(user.name) }}>
                      {user.avatar}
                    </div>
                    <span className="user-name">{user.name}</span>
                  </td>
                  <td>{user.dateCreated}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`status-indicator ${getStatusClass(user.status)}`}>
                      <span className="status-dot"></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="action-cell">
                    <button className="action-btn edit-btn" title="Edit">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path d="M11.3333 2.00004C11.5084 1.82493 11.7163 1.686 11.9451 1.59129C12.1739 1.49659 12.4189 1.44824 12.6667 1.44824C12.9144 1.44824 13.1594 1.49659 13.3882 1.59129C13.617 1.686 13.8249 1.82493 14 2.00004C14.1751 2.17515 14.314 2.38309 14.4087 2.6119C14.5034 2.84071 14.5518 3.08572 14.5518 3.33337C14.5518 3.58103 14.5034 3.82604 14.4087 4.05485C14.314 4.28366 14.1751 4.4916 14 4.66671L5.00001 13.6667L1.33334 14.6667L2.33334 11L11.3333 2.00004Z" stroke="#4A90E2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <button className="action-btn delete-btn" title="Delete">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path d="M12 4V13.3333C12 13.687 11.8595 14.0261 11.6095 14.2762C11.3594 14.5262 11.0203 14.6667 10.6667 14.6667H5.33334C4.97972 14.6667 4.64058 14.5262 4.39053 14.2762C4.14048 14.0261 4 13.687 4 13.3333V4M6 4V2.66667C6 2.31305 6.14048 1.97391 6.39053 1.72386C6.64058 1.47381 6.97972 1.33337 7.33334 1.33337H8.66667C9.02029 1.33337 9.35943 1.47381 9.60948 1.72386C9.85952 1.97391 10 2.31305 10 2.66667V4M2 4H14" stroke="#E74C3C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <div className="entries-info">
            Showing {startIndex + 1} to {Math.min(endIndex, userData.length)} of {userData.length} entries
          </div>
          <div className="pagination">
            <button 
              className="pagination-btn" 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button 
              className="pagination-btn" 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

