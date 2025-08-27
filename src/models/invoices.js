import { Schema, model } from "mongoose";
const invoiceSchema = Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    inputData: {
        costoMateriales: { type: Number, required: true },
        tiempoElaboracion: { type: Number, required: true },
        costoPorHora: { type: Number, required: true },
        porcentajeGanancia: { type: Number, required: true },
        gastosAdicionales: { type: Number, required: true }
    },
    price: {
        type: Number, required: true
    },
    inputDate: {
        type: Date,
    default: Date.now,
    get: (value) => value.toLocaleDateString('es-AR')
  }
})
const invoiceModel = model('Invoice', invoiceSchema)
export default invoiceModel