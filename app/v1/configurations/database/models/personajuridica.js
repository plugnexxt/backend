import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class PersonaJuridica extends Model {}

PersonaJuridica.init(
  {
    nit: {
      type: DataTypes.STRING(20),
      primaryKey: true,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    nombre: {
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
    tableName: 'persona_juridica',
    modelName: "personaJuridica"
  }
);
export default PersonaJuridica;
