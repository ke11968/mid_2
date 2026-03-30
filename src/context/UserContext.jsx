import { createContext, useContext, useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const { data, loading, error } = useFetch('https://dummyjson.com/users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (data?.users) {
      setUsers(data.users);
    }
  }, [data]);

  const addUser = (newUser) => {
    setUsers((prev) => {
      const preparedUser = {
        id: prev.length,
        age: Number(newUser.age),
        image: 'https://dummyjson.com/icon/emilys/128',
        ...newUser
      };

      return [preparedUser, ...prev];
    });
  };

  const value = {
    users,
    loading,
    error,
    addUser
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUsers() {
  return useContext(UserContext);
}
