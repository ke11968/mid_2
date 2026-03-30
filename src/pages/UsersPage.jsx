import { useMemo, useState } from 'react';
import { useUsers } from '../context/UserContext';
import useDebounce from '../hooks/useDebounce';
import UserCard from '../components/UserCard/UserCard';
import UserForm from '../components/UserForm/UserForm';
import './UsersPage.css';

function UsersPage() {
  const { users, loading, error } = useUsers();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  const filteredUsers = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();

    if (!normalized) {
      return users;
    }

    return users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      return fullName.includes(normalized);
    });
  }, [users, debouncedQuery]);

  return (
    <main className="users-page">
      <div className="users-page__container">
        <h1 className="users-page__title">Users</h1>

        <div className="users-page__layout">
          <section className="users-page__sidebar">
            <UserForm />
          </section>

          <section className="users-page__content">
            <input className="users-page__search" type="text" placeholder="Search by name" value={query} onChange={(event) => setQuery(event.target.value)} />

            {loading && <p className="users-page__state">Loading...</p>}
            {!loading && error && (
              <p className="users-page__state users-page__state--error">Something went wrong</p>
            )}
            {!loading && !error && users.length === 0 && <p className="users-page__state">No users yet</p>}
            {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
              <p className="users-page__state">No users found</p>
            )}

            {!loading && !error && filteredUsers.length > 0 && (
              <div className="users-page__list">
                {filteredUsers.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default UsersPage;
