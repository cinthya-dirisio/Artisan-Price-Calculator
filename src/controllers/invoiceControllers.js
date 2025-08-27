import invoiceModel from "../models/invoices.js"

const invoiceControllers = {
    async getAll(req, res){
        try {
            let invoices = await invoiceModel.find()
            res.status(200).json({invoices})
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async getInvoiceById(req, res){
        try {
            let invoiceId = req.params.id
            let invoice = await invoiceModel.findById({_id:invoiceId})
            res.status(200).json({invoice})
        } catch (error) {
            res.status(400).json({error})
        }
    },
    async deleteOne(req, res){
        try {
            let invoiceId = req.params.id
            await invoiceModel.findOneAndDelete({_id:invoiceId})
            res.status(200).json('Invoice successfully deleted')
        } catch (error) {
            res.status(400).json({error})
        }
    }
}