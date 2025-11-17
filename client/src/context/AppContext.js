import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  users: [],
  skills: [],
  swaps: [],
  loading: false,
  error: null
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_USER':
      return { ...state, user: action.payload, error: null };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'SET_SWAPS':
      return { ...state, swaps: action.payload };
    case 'ADD_SKILL':
      return {
        ...state,
        user: {
          ...state.user,
          skillsOffered: [...state.user.skillsOffered, action.payload]
        }
      };
    case 'ADD_SWAP':
      return {
        ...state,
        swaps: [...state.swaps, action.payload]
      };
    case 'UPDATE_SWAP':
      return {
        ...state,
        swaps: state.swaps.map(swap =>
          swap.id === action.payload.id ? action.payload : swap
        )
      };
    case 'LOGOUT':
      return { ...initialState, users: state.users, skills: state.skills };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        
        // Check for stored user
        const storedUser = localStorage.getItem('skillswap_user');
        if (storedUser) {
          dispatch({ type: 'SET_USER', payload: JSON.parse(storedUser) });
        }
        
        dispatch({ type: 'SET_LOADING', payload: false });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      }
    };

    loadInitialData();
  }, []);

 const login = (userData) => {
  dispatch({ type: 'SET_USER', payload: userData });
  localStorage.setItem('skillswap_user', JSON.stringify(userData));
};

const logout = () => {
  dispatch({ type: 'LOGOUT' });
  localStorage.removeItem('skillswap_user');
};

  const value = {
    ...state,
    dispatch,
    login,
    logout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};