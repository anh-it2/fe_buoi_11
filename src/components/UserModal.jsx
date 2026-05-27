import { useState } from 'react';

export default function UserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    age: user?.age ?? '',
    email: user?.email || '',
    address: user?.address || '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Tên phải có ít nhất 2 ký tự';
    const ageNum = Number(form.age);
    if (form.age === '' || !Number.isInteger(ageNum) || ageNum < 0) e.age = 'Tuổi phải là số nguyên >= 0';
    if (!form.email || !form.email.includes('@') || !form.email.includes('.')) e.email = 'Email phải chứa @ và .';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (k, v) => {
    setForm({ ...form, [k]: v });
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setServerError('');
    try {
      await onSave({
        name: form.name.trim(),
        age: Number(form.age),
        email: form.email.trim(),
        address: form.address.trim(),
      });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{user ? 'Sửa người dùng' : 'Thêm người dùng'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-row">
            <label>Họ tên: <span style={{ color: 'red' }}>*</span></label>
            <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="form-row">
            <label>Tuổi: <span style={{ color: 'red' }}>*</span></label>
            <input type="number" value={form.age} onChange={(e) => handleChange('age', e.target.value)} />
            {errors.age && <span className="field-error">{errors.age}</span>}
          </div>
          <div className="form-row">
            <label>Email: <span style={{ color: 'red' }}>*</span></label>
            <input value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          <div className="form-row">
            <label>Địa chỉ:</label>
            <input value={form.address} onChange={(e) => handleChange('address', e.target.value)} />
          </div>
          {serverError && <div className="error-banner">{serverError}</div>}
          <div className="modal-footer">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Đang lưu...' : 'Lưu'}
            </button>
            <button type="button" className="btn" onClick={onClose}>Hủy</button>
          </div>
        </form>
      </div>
    </div>
  );
}
