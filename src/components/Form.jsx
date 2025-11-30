import React from "react";
import Box from "./Box";
import Text from "./Text";

function Form({
  inputsArray = [], // Lista de campos del formulario
  values = {},      // Valores actuales
  errors = {},      // Errores por campo
  onChange,         // Manejador de cambio
  onBlur,           // Manejador de blur (validación al salir del campo)
  onSubmit,         // Manejador de submit
  onReset,          // Manejador de reset
}) {
  return (
    <form onSubmit={onSubmit} className="form__container">
      {inputsArray.map(({ name, label, type }) => (
        <Box key={name} className="form__input-group">
          <Text as="label" className="form__label" htmlFor={name}>
            {label}
          </Text>

          {type === "textarea" ? (
            <textarea
              id={name}
              name={name}
              value={values[name]}
              onChange={onChange}
              onBlur={onBlur}
              className={`form__inputs${errors[name] ? " with-error" : ""}`}
              rows={5}
            />
          ) : (
            <input
              id={name}
              name={name}
              type={type}
              value={values[name]}
              onChange={onChange}
              onBlur={onBlur}
              className={`form__inputs${errors[name] ? " with-error" : ""}`}
            />
          )}

          {errors[name] && (
            <Text as="span" className="form__error">
              {errors[name]}
            </Text>
          )}
        </Box>
      ))}

      <Box className="form__buttons d-flex spc-btwn">
        <button type="reset" onClick={onReset} className="form__reset">
          RESET FORM
        </button>

        <button type="submit" className="form__submit">
          SEND MESSAGE
        </button>
      </Box>
    </form>
  );
}

export default Form;
