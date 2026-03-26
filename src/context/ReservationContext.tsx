import React, { createContext, useContext, useState } from 'react';

interface ReservationContextType {
  isOpen: boolean;
  selectedRoom: string;
  openModal: (room?: string) => void;
  closeModal: () => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('Chambre Standard');

  const openModal = (room?: string) => {
    if (room) {
      setSelectedRoom(room);
    } else {
      setSelectedRoom('Chambre Standard');
    }
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <ReservationContext.Provider value={{ isOpen, selectedRoom, openModal, closeModal }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return context;
}
