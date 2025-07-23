'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { getFirestore, collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { app } from '@/lib/firebase/client';
import type { Complaint, Notice } from '@/lib/types';

interface DashboardContextType {
  recentComplaints: Complaint[];
  recentNotices: Notice[];
  loading: boolean;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const { profile } = useAuth();
  const [recentComplaints, setRecentComplaints] = useState<Complaint[]>([]);
  const [recentNotices, setRecentNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.societyId) {
        setLoading(false);
        return;
    };

    const db = getFirestore(app);
    
    // Real-time listener for complaints
    const complaintsRef = collection(db, "societies", profile.societyId, "complaints");
    const complaintsQuery = query(complaintsRef, orderBy("date", "desc"), limit(5));
    const unsubscribeComplaints = onSnapshot(complaintsQuery, (snapshot) => {
        const complaintsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
        setRecentComplaints(complaintsData);
        setLoading(false);
    });

    // Real-time listener for notices
    const noticesRef = collection(db, "notices");
    const noticesQuery = query(noticesRef, where("societyName", "==", profile.societyName), orderBy("date", "desc"), limit(3));
    const unsubscribeNotices = onSnapshot(noticesQuery, (snapshot) => {
        const noticesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notice));
        setRecentNotices(noticesData);
        setLoading(false);
    });

    return () => {
        unsubscribeComplaints();
        unsubscribeNotices();
    };
  }, [profile]);

  return (
    <DashboardContext.Provider value={{ recentComplaints, recentNotices, loading }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
