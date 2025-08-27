import React, { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://randomuser.me/api/?results=10');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data.results);
        setFilteredUsers(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);


  useEffect(() => {
    let filtered = users.filter(user => {
      const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
      return fullName.includes(searchTerm.toLowerCase());
    });


    setFilteredUsers(filtered);
  }, [users, searchTerm, sortOrder]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  const openModal = (user) => {
    setSelectedUser(user);
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Directory</h1>
        
        <div className="controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search users by name..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
          
          <div className="sort-container">
            <label htmlFor="sort">Sort by Name:</label>
            <select
              id="sort"
              value={sortOrder}
              onChange={handleSortChange}
              className="sort-select"
            >
              <option value="asc">A - Z</option>
              <option value="desc">Z - A</option>
            </select>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="users-grid">
          {filteredUsers.length === 0 ? (
            <div className="no-results">No users found matching your search.</div>
          ) : (
            filteredUsers.map((user, index) => (
              <div key={`${user.login.uuid}-${index}`} className="user-card">
                <div className="user-avatar">
                  <img
                    src={user.picture.large}
                    alt={`${user.name.first} ${user.name.last}`}
                    className="avatar-image"
                  />
                </div>
                <div className="user-info">
                  <h3 className="user-name">
                    {user.name.first} {user.name.last}
                  </h3>
                  <p className="user-email">{user.email}</p>
                  <button
                    onClick={() => openModal(user)}
                    className="view-details-btn"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Modal */}
      {selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>User Details</h2>
              <button onClick={closeModal} className="close-btn">&times;</button>
            </div>
            <div className="modal-body">
              <div className="modal-user-info">
                <img
                  src={selectedUser.picture.large}
                  alt={`${selectedUser.name.first} ${selectedUser.name.last}`}
                  className="modal-avatar"
                />
                <div className="modal-details">
                  <h3>{selectedUser.name.first} {selectedUser.name.last}</h3>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
                  <p><strong>Phone:</strong> {selectedUser.phone}</p>
                  <p><strong>Location:</strong> {selectedUser.location.city}, {selectedUser.location.country}</p>
                  <p><strong>Date of Birth:</strong> {formatDate(selectedUser.dob.date)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
