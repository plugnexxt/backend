import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class Cargador extends Model {}

Cargador.init(
  {
    id_cargador: {
        type: DataTypes.INTEGER, // Cambiado de STRING a INTEGER para soportar autoincremento
        primaryKey: true,
        autoIncrement: true
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true 
    },
    id_direccion: { 
      type: DataTypes.INTEGER,
      allowNull: false
    },
    velocidadCarga: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    costoCarga: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    proveedor_de_energia: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    marca_de_cargador: {
      type: DataTypes.STRING(50),
      allowNull: false
    }, 
    certificado_retie: { // Corregido de certificado_retier a certificado_retie
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'cargador',
    modelName: "Cargador"
  }
);

export default Cargador;