import { useEffect, useState, useCallback } from 'react';
import UserTable from './components/UserTable.jsx';
import UserModal from './components/UserModal.jsx';
import SearchBar from './components/SearchBar.jsx';
import Pagination from './components/Pagination.jsx';
import { fetchUsers, createUser, updateUser, deleteUser } from './api.js';

export default function App() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchUsers({ page, limit, search });
      setUsers(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search]);

  useEffect(() => {
    load();
  }, [load]);

  // debounce search
  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  const openAdd = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleSave = async (form) => {
    if (editingUser) {
      await updateUser(editingUser._id, form);
    } else {
      await createUser(form);
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Xác nhận xóa người dùng này?')) return;
    try {
      await deleteUser(id);
      // nếu xóa làm trang trống → lùi 1 trang
      if (users.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="container">
      <h1>Quản lý người dùng</h1>

      <div className="toolbar">
        <SearchBar value={search} onChange={handleSearchChange} />
        <button className="btn btn-primary" onClick={openAdd}>+ Thêm người dùng</button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <UserTable
        users={users}
        page={page}
        limit={limit}
        loading={loading}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Pagination
        page={page}
        limit={limit}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
        onLimitChange={(l) => { setLimit(l); setPage(1); }}
      />

      {modalOpen && (
        <UserModal
          user={editingUser}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
