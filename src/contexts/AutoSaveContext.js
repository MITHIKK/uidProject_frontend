import React, { createContext, useContext, useState, useCallback } from 'react';
import { debounce } from 'lodash';
import axios from 'axios';

const AutoSaveContext = createContext();

export const useAutoSave = () => {
  const context = useContext(AutoSaveContext);
  if (!context) {
    throw new Error('useAutoSave must be used within AutoSaveProvider');
  }
  return context;
};

export const AutoSaveProvider = ({ children }) => {
  const [saveStatus, setSaveStatus] = useState({});

  // Save to localStorage
  const saveToLocal = useCallback((key, data) => {
    try {
      localStorage.setItem(`autosave_${key}`, JSON.stringify({
        data,
        timestamp: Date.now()
      }));
      setSaveStatus(prev => ({
        ...prev,
        [key]: { status: 'saved', timestamp: Date.now() }
      }));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      setSaveStatus(prev => ({
        ...prev,
        [key]: { status: 'error', timestamp: Date.now() }
      }));
    }
  }, []);

  // Load from localStorage
  const loadFromLocal = useCallback((key) => {
    try {
      const saved = localStorage.getItem(`autosave_${key}`);
      if (saved) {
        const { data, timestamp } = JSON.parse(saved);
        // Only return data if it's less than 24 hours old
        if (Date.now() - timestamp < 24 * 60 * 60 * 1000) {
          return data;
        }
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    return null;
  }, []);

  // Save to backend with debouncing
  const saveToBackend = useCallback(debounce(async (endpoint, data) => {
    try {
      setSaveStatus(prev => ({
        ...prev,
        [endpoint]: { status: 'saving', timestamp: Date.now() }
      }));

      await axios.post(endpoint, { draftData: data });
      
      setSaveStatus(prev => ({
        ...prev,
        [endpoint]: { status: 'saved', timestamp: Date.now() }
      }));
    } catch (error) {
      console.error('Error saving to backend:', error);
      setSaveStatus(prev => ({
        ...prev,
        [endpoint]: { status: 'error', timestamp: Date.now() }
      }));
    }
  }, 2000), []);

  // Auto-save function that saves to both local and backend
  const autoSave = useCallback((key, data, backendEndpoint = null) => {
    // Always save to localStorage immediately
    saveToLocal(key, data);
    
    // Save to backend if endpoint provided
    if (backendEndpoint) {
      saveToBackend(backendEndpoint, data);
    }
  }, [saveToLocal, saveToBackend]);

  // Clear saved data
  const clearSavedData = useCallback((key) => {
    localStorage.removeItem(`autosave_${key}`);
    setSaveStatus(prev => {
      const newStatus = { ...prev };
      delete newStatus[key];
      return newStatus;
    });
  }, []);

  // Get save status for a key
  const getSaveStatus = useCallback((key) => {
    return saveStatus[key] || { status: 'unsaved', timestamp: null };
  }, [saveStatus]);

  const value = {
    autoSave,
    loadFromLocal,
    clearSavedData,
    getSaveStatus,
    saveStatus
  };

  return (
    <AutoSaveContext.Provider value={value}>
      {children}
    </AutoSaveContext.Provider>
  );
};