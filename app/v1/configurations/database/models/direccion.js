import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class Direccion extends Model {}

Direccion.init(
  {
    id_direccion: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: false
    },
    departamento: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    ciudad: {
       type: DataTypes.STRING(100),
      allowNull: false
    },
    barrio: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    tipo: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    estrato: {
        type: DataTypes.ENUM("1","2","3","4","5","6"),
        allowNull: false
    }, 
    tipoZona: {
      type: DataTypes.STRING(50),
      allowNull: true
    }, 
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'direccion',
    modelName: "Direccion"
  }
);
export default Direccion;
