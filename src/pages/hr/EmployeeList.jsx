import React, { useState, useEffect } from 'react';
import { Users, Plus, Download, CheckCircle2, XCircle, Eye, Edit2 } from 'lucide-react';
import { DataTable } from '../../components/common/DataTable';
import { HRDashboard } from './HRDashboard';
import { AttendanceConsole } from './AttendanceConsole';
import { EmployeeFormModal } from './EmployeeFormModal';
import { EmployeeDetailModal } from './EmployeeDetailModal';
import { formatCurrency } from '../../utils/formatters';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';

export const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'attendance'

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await api.get('/hr/employees');
      setEmployees(res.data || []);
    } catch (err) {
      console.error('[HR Error] Error fetching employees:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();

    // Socket.IO WebSockets Live Event Stream
    const socket = io('http://localhost:5000');
    socket.on('employee:created', () => fetchEmployees());
    socket.on('employee:updated', () => fetchEmployees());
    socket.on('employee:approved', () => fetchEmployees());
    socket.on('employee:rejected', () => fetchEmployees());
    socket.on('attendance:updated', () => fetchEmployees());

    return () => socket.disconnect();
  }, []);

  const handleSaveEmployee = async (payload, employeeId) => {
    try {
      if (employeeId) {
        await api.put(`/hr/employees/${employeeId}`, payload);
        toast.success('Employee staff record updated successfully', { id: 'emp-update-success' });
      } else {
        await api.post('/hr/employees', payload);
        toast.success('Employee onboarded! Submitted to Owner for approval.', { id: 'emp-create-success' });
      }
      fetchEmployees();
      setIsFormOpen(false);
      setEditingEmployee(null);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Operation failed';
      toast.error(msg, { id: 'emp-op-error' });
    }
  };

  const handleApprovalAction = async (emp, action) => {
    try {
      await api.put(`/hr/employees/${emp._id}/approval`, { action, reason: 'Executive Board Approval Action' });
      toast.success(`Employee ${emp.fullName} ${action}d!`, { id: 'emp-approval-success' });
      fetchEmployees();
    } catch (err) {
      toast.error(`Action ${action} failed`, { id: 'emp-approval-error' });
    }
  };

  const handleDownloadPayslip = (empId, empName) => {
    window.open(`http://localhost:5000/api/v1/hr/employees/${empId}/payslip-pdf`, '_blank');
    toast.success(`Downloading PDF Salary Slip for ${empName}...`, { id: 'payslip-pdf-toast' });
  };

  const handleOpenEdit = (emp) => {
    setEditingEmployee(emp);
    setIsFormOpen(true);
  };

  const handleOpenCreate = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const columns = [
    {
      key: 'fullName',
      label: 'Staff Member',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start' }}>
          <img
            src={row.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
            alt={val}
            style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--gold-primary)' }}
          />
          <div>
            <strong style={{ color: 'var(--gold-primary)', fontSize: '0.92rem' }}>{val}</strong>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
              {row.employeeId} • {row.designation}
            </span>
          </div>
        </div>
      ),
    },
    { key: 'department', label: 'Department' },
    {
      key: 'baseSalary',
      label: 'Net Monthly Pay',
      render: (val, row) => formatCurrency(row.salaryStructure?.netSalary || val || 4900),
    },
    { key: 'status', label: 'Approval Status', isStatus: true },
    {
      key: 'actions',
      label: 'Actions & Payslips',
      render: (val, row) => (
        <div className="flex-center" style={{ gap: '6px' }}>
          <button
            className="btn-gold"
            style={{ padding: '4px 8px', fontSize: '0.72rem', gap: '2px' }}
            onClick={() => setSelectedEmployeeId(row._id)}
            title="View staff HR profile"
          >
            <Eye size={12} /> Profile
          </button>

          <button
            className="btn-ghost"
            style={{ padding: '4px 8px', fontSize: '0.72rem', gap: '2px', border: '1px solid var(--border-light)' }}
            onClick={() => handleOpenEdit(row)}
            title="Edit staff details"
          >
            <Edit2 size={12} /> Edit
          </button>

          {row.status === 'Pending Approval' && (
            <>
              <button
                className="btn-gold"
                style={{ padding: '4px 8px', fontSize: '0.72rem', gap: '2px' }}
                onClick={() => handleApprovalAction(row, 'Approve')}
              >
                <CheckCircle2 size={12} /> Approve
              </button>
              <button
                className="btn-ghost"
                style={{ padding: '4px 8px', fontSize: '0.72rem', color: 'var(--color-danger)', gap: '2px' }}
                onClick={() => handleApprovalAction(row, 'Reject')}
              >
                <XCircle size={12} /> Reject
              </button>
            </>
          )}

          <button
            className="btn-ghost"
            style={{ padding: '4px 8px', fontSize: '0.72rem', gap: '4px' }}
            onClick={() => handleDownloadPayslip(row._id, row.fullName)}
            title="Download PDF Salary Slip"
          >
            <Download size={12} /> Payslip
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title"><Users size={28} /> Enterprise HR & Workforce Management ERP</h1>
          <p className="page-subtitle">SAP SuccessFactors, Workday HR, Owner Employee Approvals, Punch Clock & PDF Payslips</p>
        </div>
        <button className="btn-gold" onClick={handleOpenCreate}>
          <Plus size={16} /> Onboard New Staff Member
        </button>
      </div>

      {/* SAP HR Dashboard Header */}
      <HRDashboard />

      {/* Tabs */}
      <div className="flex-center flex-gap-2" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--border-light)', marginBottom: '20px' }}>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'directory' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'directory' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('directory')}
        >
          Staff Directory
        </button>
        <button
          className="btn-ghost"
          style={{ borderBottom: activeTab === 'attendance' ? '3px solid var(--gold-primary)' : '3px solid transparent', color: activeTab === 'attendance' ? 'var(--gold-primary)' : 'var(--text-secondary)' }}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance Terminal
        </button>
      </div>

      {activeTab === 'directory' ? (
        <DataTable
          title="Resort Staff Directory"
          columns={columns}
          data={employees}
          onAdd={handleOpenCreate}
          onEdit={(row) => handleOpenEdit(row)}
          exportFilename="imperialstay-employees.csv"
        />
      ) : (
        <AttendanceConsole employees={employees} />
      )}

      {selectedEmployeeId && (
        <EmployeeDetailModal
          isOpen={!!selectedEmployeeId}
          onClose={() => setSelectedEmployeeId(null)}
          employeeId={selectedEmployeeId}
          onEditRequested={(emp) => {
            setSelectedEmployeeId(null);
            handleOpenEdit(emp);
          }}
        />
      )}

      <EmployeeFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingEmployee(null);
        }}
        onSave={handleSaveEmployee}
        initialData={editingEmployee}
      />
    </div>
  );
};
