import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class PersonaNatural extends Model {}

PersonaNatural.init(
  {
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true
    },
    tipoIdentificacion: {
      type: DataTypes.ENUM("CC","CE","PAS"),
      allowNull: false
    },
    numeroIdentificacion: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    alias: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    telefonofijo: {
      type: DataTypes.STRING(20),
      allowNull: true
    }, 
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'persona_natural',
    modelName: "personaNatural"
  }
);
export default PersonaNatural;
