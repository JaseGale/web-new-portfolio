
import { useState } from 'react'
import { useForm } from '../hooks/useForm.jsx'
import Box from '../components/Box'
import Form from '../components/Form'
import Text from '../components/Text'
//import { postContact } from '../services/postContact' // Ejemplo: función para enviar los datos al backend

// --- VALIDACIONES DE CADA CAMPO DEL FORMULARIO ---
const inputsValidations = {
  name: {
    // La validación devuelve true si el nombre tiene más de 2 letras
    validation: value => value.length > 2,
    errorText: "El nombre debe contener al menos dos letras."
  },
  email: {
    // La validación usa una expresión regular para verificar el formato del email
    validation: value => {
      const regexp = new RegExp(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)
      return regexp.test(value)
    },
    errorText: "El email no tiene el formato correcto."
  },
  message: {
    // Debe tener al menos 1 carácter
    validation: value => value.length > 0,
    errorText: "Ingrese un texto."
  }
}

// --- COMPONENTE PRINCIPAL ---
function ContactMe() {
  // Extraemos las funciones y estados del hook useForm
  const { values, onChange, errors, setValues } = useForm(
    {
      name: "",
      email: "",
      message: ""
    },
    inputsValidations
  )

  // Estado para errores generales del formulario (por ejemplo, error al enviar)
  const [formError, setFormError] = useState("")

  /**
   * Función que maneja el envío del formulario.
   * - Evita el comportamiento por defecto.
   * - Verifica si hay errores de validación.
   * - Si no hay errores, intenta enviar los datos.
   */
  const handleSubmit = (e) => {
    e.preventDefault() // evita recargar la página al enviar

    // Verificamos que no haya errores (todos los valores de errors deben ser falsy)
    if (Object.values(errors).every(val => !val)) {
      // Enviar los datos del formulario
      postContact(values)
        .then(() => {
          alert("Mensaje enviado correctamente")
          setFormError("") // limpiamos errores generales
        })
        .catch(err => {
          console.error(err)
          setFormError("Error al enviar el mensaje. Intentá más tarde.")
        })
    } else {
      // Si hay errores, mostramos un mensaje general
      setFormError("Hay errores en el formulario. Revisá los campos.")
    }
  }

  /**
   * Reinicia el formulario y borra los mensajes de error.
   */
  const handleReset = () => {
    setValues({
      name: "",
      email: "",
      message: ""
    })
    setFormError("")
  }

  return (
    <Box className="contact-form">
      {/* Formulario reutilizable que renderiza inputs dinámicamente */}
      <Form
        values={values}           // valores actuales de los campos
        errors={errors}           // mensajes de error por campo
        onChange={onChange}       // función para actualizar valores y validar
        onSubmit={handleSubmit}   // manejador de envío
        onReset={handleReset}     // manejador de reset
        inputsArray={[            // definición de los campos
          { name: "name", type: "text", label: "NAME" },
          { name: "email", type: "email", label: "EMAIL" },
          { name: "message", type: "textarea", label: "MESSAGE" }
        ]}
      />

      {/* Mensaje de error general (fuera de los inputs) */}
      <Text className="form__error">{formError}</Text>
    </Box>
  )
}

export default ContactMe