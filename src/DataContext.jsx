import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from './firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const seedUserData = async (uid, email) => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  // If user already exists, skip seeding
  if (userSnap.exists()) return;

  const defaultData = {
    profile: {
      name: email ? email.split('@')[0] : 'Explorer',
      handle: email ? `@${email.split('@')[0]}` : '@explorer',
      bio: "",
      tripsCount: 0,
      countriesCount: 0,
      savings: 0,
      badges: [],
      preferences: {
        currency: 'USD ($)',
        language: 'English (US)',
        notifications: true
      }
    },
    trips: [],
    budget: {
      totalBudget: 0,
      totalSpent: 0,
      expenses: []
    },
    itinerary: {
      days: []
    },
    group: { members: [], chatMessages: [], polls: [] },
    journal: { entries: [] },
    planB: { steps: [], alternatives: [] },
    map: { destinations: [] },
    safety: { alerts: [], contacts: [], docs: [] },
    chat: { messages: [] }
  };

  await setDoc(userRef, defaultData);
};

export const DataProvider = ({ user, children }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setUserData(null);
      setLoading(false);
      return;
    }

    const userRef = doc(db, 'users', user.uid);
    
    // Listen in real-time
    const unsubscribe = onSnapshot(userRef, async (docSnap) => {
      if (docSnap.exists()) {
        setUserData(docSnap.data());
        setLoading(false);
      } else {
        // If it doesn't exist, we seed it, then the snapshot listener will fire again
        await seedUserData(user.uid, user.email);
      }
    }, (error) => {
      console.error("Error fetching user data:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const updateUserData = async (updates) => {
    if (!user) return;
    const userRef = doc(db, 'users', user.uid);
    // updates should be an object containing the fields to update, e.g. { "profile.name": "New Name" }
    // but typically it's easier to just pass the top-level keys if we structure it carefully.
    await setDoc(userRef, updates, { merge: true });
  };

  return (
    <DataContext.Provider value={{ userData, loading, updateUserData }}>
      {children}
    </DataContext.Provider>
  );
};
