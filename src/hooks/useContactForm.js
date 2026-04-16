import { useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  message: '',
};

export function useContactForm() {
  const [formValues, setFormValues] = useState(initialFormState);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return {
    formValues,
    handleChange,
    handleSubmit,
  };
}
