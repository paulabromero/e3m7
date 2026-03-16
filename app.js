// requerimientos iniciales
const express = require('express');
const pool = require('./DB/db');
require('dotenv').config();

const app = express();


// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Funciones CRUD
// Función INSERTAR TAREA
async function insertarTarea(titulo, descripcion) {
    const consulta = 'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)';
    const valores = [titulo, descripcion];
    const client = await pool.connect();
   
    try {
        await client.query(consulta, valores);
        const res = await client.query(consulta, valores);

        if(res.rowCount ==0){
            throw new Error('No se pudo insertar la tarea');
        }
        console.log(`Tarea ${titulo} insertada con exito. Filas afectadas ${res.rowCount}`);
    } catch (error) {
        console.error('Error al insertar tarea:', error);
    }finally {
        client.release();
    }
}

// Función Actualizar tarea
async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
    const consulta = 'UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3';
    const valores = [nuevoTitulo, nuevaDescripcion, id];
    const client = await pool.connect();
    
    try {
       const res = await client.query(consulta, valores);

        if(res.rowCount ==0){
            throw new Error('No se pudo actualizar la tarea');
        }
        console.log(`Tarea con ID ${id} actualizada. Filas afectadas: ${res.rowCount}`);
    } catch (error) {
        console.error('Error al actualizar tarea:', error);
    } finally {
        client.release();
    }
}
// Función Eliminar tarea
async function eliminarTarea(id) {
    const consulta = 'DELETE FROM tareas WHERE id = $1';
    const valores = [id];
    const client = await pool.connect();
    const res = await client.query(consulta, valores);
try{
    if(res.rowCount ==0){
        throw new Error('No se pudo eliminar la tarea');
    }   
    console.log(`Tarea con ID ${id} eliminada. Filas afectadas: ${res.rowCount}.`)
}catch (error) {
    console.error('Error al eliminar tarea:', error);
}finally {
    client.release();
}
}

async function main() {
    await insertarTarea('Nueva Tarea', 'Descripción de la nueva tarea.');
    await actualizarTarea(1, 'Aprender PostgreSQL', 'Completar todos los ejercicios de la guía de base de datos.');
    await eliminarTarea(2); // Asumiendo que insertaste una tarea que ahora tiene el id 2
}

main()

