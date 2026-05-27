export default function UserTable({ users, page, limit, loading, onEdit, onDelete }) {
  if (loading) return <div className="info">Đang tải...</div>;
  if (!users.length) return <div className="info">Không có dữ liệu</div>;

  return (
    <div className="table-wrap">
      <table className="user-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={u._id}>
              <td>{(page - 1) * limit + i + 1}</td>
              <td>{u.name}</td>
              <td>{u.age}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>
                <button className="btn btn-edit" onClick={() => onEdit(u)}>Sửa</button>
                <button className="btn btn-delete" onClick={() => onDelete(u._id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
