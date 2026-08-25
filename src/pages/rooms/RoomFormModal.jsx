import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import toast from 'react-hot-toast';

const roomSchema = yup.object().shape({
  number: yup.string().required('Room number is required'),
  floor: yup.string().required('Floor is required'),
  category: yup.string().required('Category is required'),
  price: yup.number().typeError('Must be a number').required('Price is required'),
  status: yup.string().required('Status is required'),
  cleaningStatus: yup.string().required('Cleaning status is required'),
});

export const RoomFormModal = ({ isOpen, onClose, onSave, roomToEdit }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(roomSchema),
    defaultValues: {
      number: '',
      floor: '1st Floor',
      category: 'Deluxe Suite',
      price: 350,
      status: 'Available',
      cleaningStatus: 'Clean',
    },
  });

  useEffect(() => {
    if (roomToEdit) {
      setValue('number', roomToEdit.number);
      setValue('floor', roomToEdit.floor);
      setValue('category', roomToEdit.category);
      setValue('price', roomToEdit.price);
      setValue('status', roomToEdit.status);
      setValue('cleaningStatus', roomToEdit.cleaningStatus);
    } else {
      reset({
        number: '',
        floor: '1st Floor',
        category: 'Deluxe Suite',
        price: 350,
        status: 'Available',
        cleaningStatus: 'Clean',
      });
    }
  }, [roomToEdit, isOpen, setValue, reset]);

  const onSubmit = async (data) => {
    const roomPayload = {
      id: roomToEdit ? roomToEdit.id : `RM-${data.number}`,
      ...data,
      amenities: roomToEdit ? roomToEdit.amenities : ['King Bed', 'Ocean View', 'Smart TV'],
      images: roomToEdit ? roomToEdit.images : ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600'],
      qrCode: `QR-RM-${data.number}-ROYAL`,
    };
    await onSave(roomPayload);
    toast.success(roomToEdit ? 'Room updated successfully!' : 'New room suite created!');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={roomToEdit ? 'Edit Room Suite' : 'Add New Room Suite'}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormInput label="Room Number" name="number" register={register} errors={errors} placeholder="e.g. 305" required />
          <FormInput
            label="Floor"
            name="floor"
            type="select"
            register={register}
            errors={errors}
            options={['1st Floor', '2nd Floor', '3rd Floor', '4th Floor', '5th Floor', 'Penthouse']}
            required
          />
          <FormInput
            label="Category"
            name="category"
            type="select"
            register={register}
            errors={errors}
            options={['Deluxe Suite', 'Executive Ocean Suite', 'Royal Presidential Suite', 'Garden Villa', 'Penthouse Panorama']}
            required
          />
          <FormInput label="Nightly Rate ($)" name="price" type="number" register={register} errors={errors} required />
          <FormInput
            label="Availability Status"
            name="status"
            type="select"
            register={register}
            errors={errors}
            options={['Available', 'Occupied', 'Reserved', 'Cleaning', 'Maintenance']}
            required
          />
          <FormInput
            label="Housekeeping Status"
            name="cleaningStatus"
            type="select"
            register={register}
            errors={errors}
            options={['Clean', 'Dirty', 'In Progress', 'Inspected']}
            required
          />
        </div>

        <div className="flex-between" style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : roomToEdit ? 'Update Room' : 'Create Room'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
