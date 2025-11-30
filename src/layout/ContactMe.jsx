import { useState } from "react";
import { useForm } from "../hooks/useForm.jsx";
import Box from "../components/Box";
import Form from "../components/Form";
import Text from "../components/Text";

// --- VALIDACIONES DE CADA CAMPO ---
const inputsValidations = {
  name: {
    validation: value => value.trim().length > 2,
    errorText: "The name must contain at least two letters.",
  },
  email: {
    validation: value => {
      const regexp = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/;
      return regexp.test(value);
    },
    errorText: "The email format is not correct.",
  },
  message: {
    validation: value => value.trim().length > 0,
    errorText: "Please enter a message.",
  },
};

function ContactMe() {
  const {
    values,
    errors,
    onChange,
    onBlur,
    resetForm,
    setValues,
    setErrors,
  } = useForm(
    {
      name: "",
      email: "",
      message: "",
    },
    inputsValidations
  );

  const [formError, setFormError] = useState("");

  const handleSubmit = e => {
    e.preventDefault();

    // Validación completa al enviar
    const newErrors = {};

    for (const fieldName in inputsValidations) {
      const { validation, errorText } = inputsValidations[fieldName];
      const value = values[fieldName] ?? "";
      const isValid = validation(value);

      if (!isValid) {
        newErrors[fieldName] = errorText;
      }
    }

    // Si hay errores → los mostramos y frenamos todo
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setFormError("There are errors in the form. Please check the fields.");
      return;
    }

    // Sin backend — sólo simulamos el éxito
    alert("Message sent successfully.");

    // Reseteamos el formulario
    resetForm();
    setFormError("");
  };

  const handleReset = () => {
    setValues({
      name: "",
      email: "",
      message: "",
    });
    setErrors({});
    setFormError("");
  };

  return (
    <Box className="contact-form">

      <Form
        values={values}
        errors={errors}
        onChange={onChange}
        onBlur={onBlur}
        onSubmit={handleSubmit}
        onReset={handleReset}
        inputsArray={[
          { name: "name", type: "text", label: "NAME" },
          { name: "email", type: "email", label: "EMAIL" },
          { name: "message", type: "textarea", label: "MESSAGE" }
        ]}
      />

      {/* Mensaje general debajo del form */}
      <Text className="form__error">{formError}</Text>
    </Box>
  );
}

export default ContactMe;