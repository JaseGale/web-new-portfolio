import { useState } from "react"

/**
 * Custom Hook: useForm
 * Maneja el estado, las validaciones y el reseteo de un formulario.
 * 
 * @param {object} initialValues - Valores iniciales del formulario.
 * @param {object} validations - Reglas de validación para cada campo.
 * @returns {object} - Controladores y estados del formulario.
 */
export const useForm = (initialValues, validations) => {
  // Estado para almacenar los valores actuales del formulario
  const [values, setValues] = useState(initialValues)

  // Estado para almacenar los errores de validación por campo
  const [errors, setErrors] = useState({})

  /**
   * Maneja los cambios en los inputs del formulario.
   * Actualiza el valor correspondiente y ejecuta las validaciones si existen.
   */
  const onChange = ({ target }) => {
    // Extraemos el valor actual del campo (target.value)
    const value = target.value

    // Actualizamos el estado de valores, conservando los anteriores
    setValues({
      ...values,             // mantenemos el resto de valores previos
      [target.name]: value   // actualizamos el campo que cambió
    })

    // Si existen validaciones para este campo, las ejecutamos
    if (validations[target.name]) {
      // Ejecutamos la función de validación y guardamos el resultado (true/false)
      const isValid = validations[target.name].validation(value)

      if (!isValid) {
        // Si la validación falla, actualizamos el estado de errores
        setErrors({
          ...errors,
          [target.name]: validations[target.name].errorText // mensaje personalizado
        })
      } else {
        // Si el valor es válido, eliminamos el error correspondiente
        setErrors({
          ...errors,
          [target.name]: undefined
        })
      }
    }
  }

  /**
   * Reinicia el formulario a su estado inicial.
   * Limpia tanto los valores como los errores.
   */
  const resetForm = () => {
    setValues(initialValues) // restauramos los valores iniciales
    setErrors({})            // limpiamos los errores
  }

  // Retornamos todas las variables y funciones útiles
  return {
    values,      // valores actuales del formulario
    errors,      // errores actuales de validación
    onChange,    // manejador del cambio de inputs
    resetForm,   // función para reiniciar el formulario
    setValues,   // setter directo (por si se necesita manipular manualmente)
    setErrors    // setter directo de errores
  }
}