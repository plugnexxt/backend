import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class SessionCarga extends Model {}

SessionCarga.init(
  {
    id_session: {
      type: DataTypes.INTEGER,
      primaryKey: true
    },
    id_cargador: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    fecha_inicio: {
      type: DataTypes.DATE,
      allowNull: false
    },
    fecha_fin: {
      type: DataTypes.DATE,
      allowNull: true
    },
    tiempoCarga: {
      type: DataTypes.STRING(100),
      allowNull: true
    }, 
    carga_inicial: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: true
    }, 
    carga_final: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: true
    }, 
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'session_carga',
    modelName: "SessionCarga"
  }
);
export default SessionCarga;
