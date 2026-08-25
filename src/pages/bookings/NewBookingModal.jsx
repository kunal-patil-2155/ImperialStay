import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import toast from 'react-hot-toast';

const bookingSchema = yup.object().shape({
  customerName: yup.string().required('Guest name is required'),
  customerEmail: yup.string().email('Invalid email').required('Guest email is required'),
  customerPhone: yup.string().required('Phone is required'),
  roomNumber: yup.string().required('Room allocation required'),
  checkIn: yup.string().required('Check-in date required'),
  checkOut: yup.string().required('Check-out date required'),
  guests: yup.number().min(1).required(),
  bookingType: yup.string().required(),
  paymentStatus: yup.string().required(),
});

export const NewBookingModal = ({ isOpen, onClose, onSave }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      roomNumber: '501',
      checkIn: '2026-08-05',
      checkOut: '2026-08-09',
      guests: 2,
      bookingType: 'Walk-in',
      paymentStatus: 'Paid',
    },
  });

  const onSubmit = async (data) => {
    const nights = 4;
    const rate = 850;
    const totalAmount = nights * rate;

    const payload = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingNumber: `GR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      ...data,
      roomCategory: 'Executive Ocean Suite',
      nights,
      totalAmount,
      paidAmount: data.paymentStatus === 'Paid' ? totalAmount : 0,
      bookingStatus: 'Confirmed',
      createdAt: new Date().toISOString().split('T')[0],
    };

    await onSave(payload);
    toast.success(`Booking ${payload.bookingNumber} created successfully!`);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Guest Reservation / Walk-In">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormInput label="Guest Full Name" name="customerName" register={register} errors={errors} placeholder="Lord / Lady Full Name" required />
          <FormInput label="Guest Email" name="customerEmail" type="email" register={register} errors={errors} required />
          <FormInput label="Guest Mobile Phone" name="customerPhone" register={register} errors={errors} required />
          <FormInput
            label="Allocate Room Suite"
            name="roomNumber"
            type="select"
            register={register}
            errors={errors}
            options={['101 (Deluxe $350)', '202 (Executive $650)', '501 (Presidential $1850)', '304 (Villa $900)']}
            required
          />
          <FormInput label="Check-In Date" name="checkIn" type="date" register={register} errors={errors} required />
          <FormInput label="Check-Out Date" name="checkOut" type="date" register={register} errors={errors} required />
          <FormInput label="Occupants / Guests" name="guests" type="number" register={register} errors={errors} required />
          <FormInput
            label="Booking Channel"
            name="bookingType"
            type="select"
            register={register}
            errors={errors}
            options={['Walk-in', 'Online', 'Offline Concierge', 'Corporate VIP']}
            required
          />
          <FormInput
            label="Initial Payment Status"
            name="paymentStatus"
            type="select"
            register={register}
            errors={errors}
            options={['Paid', 'Pending', 'Partial']}
            required
          />
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={isSubmitting}>
            {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
