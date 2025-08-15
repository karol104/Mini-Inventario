// controllers/clientes.controller.js 
import Cliente from "../models/cliente.model.js"; 

const crearCliente = async (req, res) => {
    const { nombre, direccion, telefono, correo } = req.body;
    const cliente = new Cliente({ nombre, direccion, telefono, correo });
    try {
        await cliente.save();
        res.status(201).json({ msg: "Cliente creado exitosamente", cliente });
    } catch (error) {
        console.error("Error al crear cliente:", error);
        res.status(500).json({ msg: "Error al crear cliente", error });
    }
};

const listarClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.json({ clientes });
    } catch (error) {
        console.error("Error al listar clientes:", error);
        res.status(500).json({ msg: "Error al listar clientes", error });
    }
};

const obtenerCliente = async (req, res) => {
    res.json(req.clienteBd);
};

const modificarCliente = async (req, res) => {
    const { id } = req.params;
    const { _id, correo, ...resto } = req.body; 

    try {
        const clienteActualizado = await Cliente.findByIdAndUpdate(id, resto, {
            new: true,
        });
        res.json({ msg: "Cliente actualizado exitosamente", cliente: clienteActualizado });
    } catch (error) {
        console.error("Error al actualizar cliente:", error);
        res.status(500).json({ msg: "Error al actualizar cliente", error });
    }
};

const eliminarCliente = async (req, res) => {
    const { id } = req.params;
    try {
        const clienteEliminado = await Cliente.findByIdAndDelete(id); 
        res.json({ msg: "Cliente eliminado exitosamente", cliente: clienteEliminado });
    } catch (error) {
        console.error("Error al eliminar cliente:", error);
        res.status(500).json({ msg: "Error al eliminar cliente", error });
    }
};

export {
    crearCliente,
    listarClientes,
    obtenerCliente,
    modificarCliente,
    eliminarCliente
};
