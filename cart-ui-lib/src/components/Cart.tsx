import React, { useState } from 'react';
import { InputText } from './InputText';
import { Button } from './Button';
import { Modal } from './Modal';
import { Card } from './Card';

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface CartProps {
  initialItems?: CartItem[];
}

export const Cart: React.FC<CartProps> = ({ initialItems = [] }) => {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<CartItem | null>(null);
  const [form, setForm] = useState({ name: '', quantity: 1, price: 0 });

  const handleAdd = () => {
    setEditItem(null);
    setForm({ name: '', quantity: 1, price: 0 });
    setModalOpen(true);
  };

  const handleEdit = (item: CartItem) => {
    setEditItem(item);
    setForm({ name: item.name, quantity: item.quantity, price: item.price });
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const handleSubmit = () => {
    if (editItem) {
      setItems(items.map(i => i.id === editItem.id ? { ...editItem, ...form } : i));
    } else {
      setItems([...items, { id: Date.now().toString(), ...form }]);
    }
    setModalOpen(false);
  };

  return (
    <div>
      <Button onClick={handleAdd}>Thêm sản phẩm</Button>
      <div style={{ marginTop: 16 }}>
        {items.map(item => (
          <Card key={item.id} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div><b>{item.name}</b></div>
                <div>Số lượng: {item.quantity}</div>
                <div>Giá: {item.price.toLocaleString()} VND</div>
              </div>
              <div>
                <Button style={{ marginRight: 8 }} onClick={() => handleEdit(item)}>Sửa</Button>
                <Button onClick={() => handleDelete(item.id)} style={{ background: '#d32f2f' }}>Xóa</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}>
        <InputText label="Tên sản phẩm" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        <InputText label="Số lượng" type="number" value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: Number(e.target.value) }))} />
        <InputText label="Giá" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))} />
        <div style={{ marginTop: 16, textAlign: 'right' }}>
          <Button onClick={handleSubmit}>{editItem ? 'Cập nhật' : 'Thêm'}</Button>
        </div>
      </Modal>
    </div>
  );
};
