import { useState } from "react";

/**
 * Custom Hook: useForm
 * Maneja el estado, las validaciones y el reseteo de un formulario.
 *
 * @param {object} initialValues - Valores iniciales del formulario.
 * @param {object} validations  - Reglas de validación para cada campo.
 */
export const useForm = (initialValues, validations) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  /**
   * onChange:
   * - Actualiza valores
   * - Si el campo YA tenía error y ahora pasa la validación, lo limpia
   */
  const onChange = ({ target }) => {
    const { name, value } = target;

    setValues(prev => ({
      ...prev,
      [name]: value,
    }));

    // Si ya había error y ahora el valor es válido, limpiamos el error
    if (errors[name] && validations[name]) {
      const isValid = validations[name].validation(value);
      if (isValid) {
        setErrors(prev => ({
          ...prev,
          [name]: undefined,
        }));
      }
    }
  };

  /**
   * onBlur:
   * - Valida el campo cuando el usuario sale del input
   */
  const onBlur = ({ target }) => {
    const { name } = target;
    if (!validations[name]) return;

    const value = values[name] ?? "";
    const isValid = validations[name].validation(value);

    if (!isValid) {
      setErrors(prev => ({
        ...prev,
        [name]: validations[name].errorText,
      }));
    } else {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  /**
   * Reinicia el formulario a su estado inicial.
   */
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    onChange,
    onBlur,
    resetForm,
    setValues,
    setErrors,
  };
};