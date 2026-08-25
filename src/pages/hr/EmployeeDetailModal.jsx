import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { User, Mail, Phone, Calendar, DollarSign, Download, Edit2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export const EmployeeDetailModal = ({ isOpen, onClose, employeeId, onEditRequested }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (employeeId && isOpen) {
      setLoading(true);
      api.get(`/hr/employees/${employeeId}`)
        .then((res) => {
          setData(res.data);
        })
        .catch((err) => {
          console.error('[EmployeeDetail error]:', err);
        })
        .finally(() => setLoading(false));
    }
  }, [employeeId, isOpen]);

  if (!isOpen || !data) return null;
  const { employee, history } = data;

  const handleDownloadPayslip = () => {
    window.open(`http://localhost:5000/api/v1/hr/employees/${employee._id}/payslip-pdf`, '_blank');
    toast.success(`Downloading PDF Salary Slip for ${employee.fullName}...`, { id: 'pdf-payslip-toast' });
  };

  const sal = employee.salaryStructure || {};

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Staff HR Profile - ${employee.fullName}`} maxWidth="800px">
      <div style={{ padding: '8px' }}>
        {/* Header Profile Card */}
        <div
          className="glass-card"
          style={{
            padding: '20px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--bg-secondary)',
            borderLeft: '4px solid var(--gold-primary)',
          }}
        >
          <div className="flex-center" style={{ gap: '16px', justifyContent: 'flex-start' }}>
            <img
              src={employee.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
              alt={employee.fullName}
              style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold-primary)' }}
            />
            <div>
              <h3 style={{ color: 'var(--gold-primary)', margin: 0, fontFamily: 'var(--font-heading)' }}>{employee.fullName}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '2px 0' }}>
                {employee.employeeId} • <strong>{employee.designation}</strong>
              </p>
              <div className="flex-center" style={{ gap: '8px', justifyContent: 'flex-start', marginTop: '6px' }}>
                <span className="badge badge-success">{employee.department}</span>
                <span className="gold-badge">{employee.status}</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-success)' }}>
              {formatCurrency(sal.netSalary || employee.baseSalary || 4500)} / mo
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Net Disbursed Compensation</span>
            <div className="flex-center" style={{ gap: '8px', marginTop: '8px', justifyContent: 'flex-end' }}>
              <button className="btn-gold" style={{ padding: '6px 10px', fontSize: '0.78rem', gap: '4px' }} onClick={handleDownloadPayslip}>
                <Download size={12} /> Payslip PDF
              </button>
              {onEditRequested && (
                <button
                  className="btn-ghost"
                  style={{ padding: '6px 10px', fontSize: '0.78rem', gap: '4px', border: '1px solid var(--border-light)' }}
                  onClick={() => onEditRequested(employee)}
                >
                  <Edit2 size={12} /> Edit Staff Record
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Contact & Payroll Info */}
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '20px' }}>
          <div className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ color: 'var(--gold-primary)', marginBottom: '8px' }}>Contact & Employment Meta</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              <Mail size={12} /> Email: <strong>{employee.email}</strong>
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              <Phone size={12} /> Phone: <strong>{employee.phone || '+1 (310) 999-7701'}</strong>
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              <Calendar size={12} /> Joined: <strong>{formatDate(employee.joiningDate)}</strong>
            </p>
          </div>

          <div className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ color: 'var(--gold-primary)', marginBottom: '8px' }}>Payroll & Allowance Ledger</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              Base Salary: <strong>{formatCurrency(sal.baseSalary || employee.baseSalary || 4500)}</strong>
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              Housing Allowance (20%): <strong>{formatCurrency(sal.housingAllowance || 900)}</strong>
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
              Deductions (PF + Tax): <strong style={{ color: 'var(--color-danger)' }}>-{formatCurrency((sal.pfDeduction || 360) + (sal.taxDeduction || 450))}</strong>
            </p>
          </div>
        </div>

        {/* Attendance History */}
        <h4 style={{ color: 'var(--gold-primary)', marginBottom: '8px' }}>Recent Terminal Attendance Logs</h4>
        <div style={{ maxHeight: '160px', overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Clock-In Date/Time</th>
                <th>Terminal Status</th>
                <th>Verification Method</th>
              </tr>
            </thead>
            <tbody>
              {history?.attendance?.length ? (
                history.attendance.map((a) => (
                  <tr key={a._id}>
                    <td>{new Date(a.clockIn).toLocaleString()}</td>
                    <td><span className="badge badge-success">{a.status}</span></td>
                    <td>Biometric RFID Terminal</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No attendance logs found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
};
