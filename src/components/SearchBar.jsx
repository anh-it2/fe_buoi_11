import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [local, setLocal] = useState(value);

  useEffect(() => { setLocal(value); }, [value]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (local !== value) onChange(local);
    }, 500);
    return () => clearTimeout(t);
  }, [local]);

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Tìm kiếm theo tên, email, địa chỉ..."
      value={local}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
}
