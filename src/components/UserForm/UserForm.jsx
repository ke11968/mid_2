import { useState } from 'react';
import { useUsers } from '../../context/UserContext';
import './UserForm.css';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  age: ''
};

function UserForm() {
  const { addUser } = useUsers();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = 'First name is required';
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Last name is required';
    }

    if (!form.email.includes('@')) {
      nextErrors.email = 'Email must contain @';
    }

    if (Number(form.age) <= 0) {
      nextErrors.age = 'Age must be greater than 0';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    addUser(form);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2 className="user-form__title">Add user</h2>

      <label className="user-form__field">
        <span className="user-form__label">First name</span>
        <input className={`user-form__input ${errors.firstName ? 'user-form__input--error' : ''}`} name="firstName" value={form.firstName} onChange={handleChange} type="text" />
        {errors.firstName && <span className="user-form__error">{errors.firstName}</span>}
      </label>

      <label className="user-form__field">
        <span className="user-form__label">Last name</span>
        <input className={`user-form__input ${errors.lastName ? 'user-form__input--error' : ''}`} name="lastName" value={form.lastName} onChange={handleChange} type="text" />
        {errors.lastName && <span className="user-form__error">{errors.lastName}</span>}
      </label>

      <label className="user-form__field">
        <span className="user-form__label">Email</span>
        <input className={`user-form__input ${errors.email ? 'user-form__input--error' : ''}`} name="email" value={form.email} onChange={handleChange} type="email" />
        {errors.email && <span className="user-form__error">{errors.email}</span>}
      </label>

      <label className="user-form__field">
        <span className="user-form__label">Age</span>
        <input className={`user-form__input ${errors.age ? 'user-form__input--error' : ''}`} name="age" value={form.age} onChange={handleChange} type="number" min="1" />
        {errors.age && <span className="user-form__error">{errors.age}</span>}
      </label>

      <button className="user-form__button" type="submit">
        Add
      </button>
    </form>
  );
}

export default UserForm;
