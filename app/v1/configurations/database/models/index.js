
import Direccion from "./Direccion.js";
import Usuario from "./Usuario.js";
import PersonaNatural from "./personaNaturalModels.js";
import PersonaJuridica from "./personajuridicaModels.js";
import Vehiculo from "./Vehiculo.js";
import Cargador from "./Cargador.js";
import SessionCarga from "./sessionCarga.js";
import Pago from "./Pago.js";


// Relaciones de Usuario
Usuario.hasOne(PersonaNatural, { foreignKey: 'id_usuario' });
PersonaNatural.belongsTo(Usuario, { foreignKey: 'id_usuario' });


Usuario.hasOne(PersonaJuridica, { foreignKey: 'id_usuario' });
PersonaJuridica.belongsTo(Usuario, { foreignKey: 'id_usuario' });


Usuario.hasMany(Vehiculo, { foreignKey: 'id_usuario' });
Vehiculo.belongsTo(Usuario, { foreignKey: 'id_usuario' });


// Relaciones de Dirección
Direccion.hasMany(PersonaNatural, { foreignKey: 'id_direccion' });
PersonaNatural.belongsTo(Direccion, { foreignKey: 'id_direccion' });


Direccion.hasMany(Cargador, { foreignKey: 'id_direccion' });
Cargador.belongsTo(Direccion, { foreignKey: 'id_direccion' });


// Relaciones de Sesión de Carga y Pagos
Cargador.hasMany(SesionCarga, { foreignKey: 'id_cargador' });
SesionCarga.belongsTo(Cargador, { foreignKey: 'id_cargador' });


Usuario.hasMany(SesionCarga, { foreignKey: 'id_usuario' });
SesionCarga.belongsTo(Usuario, { foreignKey: 'id_usuario' });


SesionCarga.hasOne(Pago, { foreignKey: 'id_sesion' });
Pago.belongsTo(SesionCarga, { foreignKey: 'id_sesion' });


Usuario.hasMany(Pago, { foreignKey: 'id_usuario' });
Pago.belongsTo(Usuario, { foreignKey: 'id_usuario' });


export {
  Direccion,
  Usuario,
  PersonaNatural,
  PersonaJuridica,
  Vehiculo,
  Cargador,
  SessionCarga,
  Pago
};
