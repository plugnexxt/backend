import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class Vehiculo extends Model {}

Vehiculo.init(
  {
    id_usuario:{
        type: DataTypes.STRING(20),
        primaryKey: true,
        autoIncrement: true
    },
    placa: {
      type: DataTypes.STRING(20),
      primaryKey: true,
    },
    marca: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    modelo: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    year: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    bateriaTamaño: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    tipoCarga: {
      type: DataTypes.STRING(100),
      defaultValue: true,
    }, 
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'vehiculo',
    modelName: "Vehiculo"
  }
);
export default Vehiculo;
