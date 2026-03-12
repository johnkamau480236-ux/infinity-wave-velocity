import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ClientRecord from '@pages/ClientRecord';
import YetToPay from '@pages/YetToPay';
import Paid from '@pages/Paid';
import LaininetStock from '@pages/LaininetStock';
import Login from '@pages/Login';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ClientRecord />} />
      <Route path="/yet-to-pay" element={<YetToPay />} />
      <Route path="/paid" element={<Paid />} />
      <Route path="/stock" element={<LaininetStock />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}