import React from 'react'
import Box from './Box'
import Text from './Text'

function Form({
  inputsArray = [], // Lista de campos del formulario (cada uno con name, label, type, etc.)
  values = {},      // Objeto que almacena los valores actuales de los campos
  errors = {},      // Objeto con los errores de validación por campo
  onChange,         // Función que maneja el cambio de los inputs
  onSubmit,         // Función que maneja el envío del formulario
  onReset           // Función que maneja el reseteo del formulario
}) {
  return (
    // Contenedor principal del formulario
    <form onSubmit={onSubmit} className='form__container'>

      {/* Iteramos sobre cada input definido en el arreglo */}
      {inputsArray.map(({ name, label, type }) => (
        <Box key={name} className="form__input-group">
          
          {/* Etiqueta del campo */}
          <Text as='label' className="form__label" htmlFor={name}>
            {label}
          </Text>

          {/* Si el tipo del campo es "textarea", renderizamos un <textarea> */}
          {type === "textarea" ? (
            <textarea
              id={name}                // Identificador único del campo
              name={name}              // Nombre del campo (clave en values y errors)
              value={values[name]}     // Valor actual tomado del objeto values
              onChange={onChange}      // Función que actualiza el estado cuando cambia el valor
              className={`form__inputs${errors[name] ? " with-error" : ""}`} // Agrega clase extra si hay error
              rows={5}                 // Altura del textarea
            />
          ) : (
            // Si no es textarea, renderizamos un input normal
            <input
              id={name}
              name={name}
              type={type}              // Tipo de input (text, email, number, etc.)
              value={values[name]}     // Valor actual del campo
              onChange={onChange}      // Manejador de cambio
              className={`form__inputs${errors[name] ? " with-error" : ""}`} // Clase condicional según error
            />
          )}

          {/* Si existe un error para este campo, lo mostramos debajo del input */}
          {errors[name] && (
            <Text as='span' className="form__error">
              {errors[name]}
            </Text>
          )}
        </Box>
      ))}

      {/* Contenedor de los botones del formulario */}
      <Box className="form__buttons d-flex spc-btwn">
        {/* Botón para resetear el formulario */}
        <button type='reset' onClick={onReset} className='form__reset'>
          RESET FORM
        </button>

        {/* Botón para enviar el formulario */}
        <button type='submit' className='form__submit'>
          SEND MESSAGE
        </button>
      </Box>
    </form>
  )
}

export default Form