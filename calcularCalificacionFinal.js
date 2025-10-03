//Declaracion de la funcion
function calcularCalificacionFinal(
  promedio_tareas,
  promedio_quizzes,
  calificacion_examen_final,
  porcentaje_asistencia,
  ponderacion_tareas,
  ponderacion_quizzes,
  ponderacion_examen_final
) {
    //Declaraciones de Requerimientos Funcionales
    //Declaracion de parametros y valor de retorno
  if (
    promedio_tareas < 0.0 || promedio_tareas > 10.0 ||
    promedio_quizzes < 0.0 || promedio_quizzes > 10.0 ||
    calificacion_examen_final < 0.0 || calificacion_examen_final > 10.0 ||
    porcentaje_asistencia < 0 || porcentaje_asistencia > 100 ||
    ponderacion_tareas < 0.0 || ponderacion_tareas > 1.0 ||
    ponderacion_quizzes < 0.0 || ponderacion_quizzes > 1.0 ||
    ponderacion_examen_final < 0.0 || ponderacion_examen_final > 1.0
  ) {
    return -1.0;
  }

  //Declaracion de validacion de promedio
  const sumaPonderaciones = ponderacion_tareas + ponderacion_quizzes + ponderacion_examen_final;
  if (Math.abs(sumaPonderaciones - 1.0) > 0.0001) {
    return -1.0;
  }

  //Declaracion de asistencia
  if (porcentaje_asistencia < 80) {
    return 5.0;
  }

  //Declaracion de examen final
  if (calificacion_examen_final < 6.0) {
    return 5.0;
  }

  //Calculo de calificacion final
  let calificacionFinal =
    (promedio_tareas * ponderacion_tareas) +
    (promedio_quizzes * ponderacion_quizzes) +
    (calificacion_examen_final * ponderacion_examen_final);

  //Declaracion a Float
  calificacionFinal = parseFloat(calificacionFinal.toFixed(1));

  return calificacionFinal;
}

//Terminal con casos de prueba
console.log("Caso 1, Aprobado:", calcularCalificacionFinal(9.8, 8.0, 8.0, 95, 0.3, 0.3, 0.4)); 
console.log("Caso 2, Reprobado por Asistencia:", calcularCalificacionFinal(10, 10, 10, 75, 0.3, 0.3, 0.4));
console.log("Caso 3, Reprobado por Examen Final:", calcularCalificacionFinal(9, 10, 5.5, 100, 0.3, 0.3, 0.4)); 
console.log("Caso 4, Reprobado por Calificación:", calcularCalificacionFinal(6, 6, 7, 85, 0.3, 0.3, 0.4));
console.log("Caso 5, Error Ponderación Inválida:", calcularCalificacionFinal(8, 8, 8, 90, 0.3, 0.3, 0.3));
console.log("Caso 6, Error Calificación Fuera de Rango:", calcularCalificacionFinal(21, 8, 8, 90, 0.3, 0.3, 0.4));
console.log("Caso 7, Caso Frontera Asistencia:", calcularCalificacionFinal(10, 10, 10, 80, 0.3, 0.3, 0.4));
