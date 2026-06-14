let bookingModel = require("../models/bookingModel");
let addController = (req, res)=>
{
    bookingModel.addBooking(req.body, res);  // majdoor call hoil ikde , frontend 
}
let getAllBooking=(req,res)=>
{
    bookingModel.getAllBooking(res);
}
let updateBooking = (req, res)=>
{
    bookingModel.updateBooking(req.params.id, req.body, res);   //id jar baher kadhycha asel tar req.params.id shortcut(id) vaparto and jar object jar baher kadhycha asel tar req.body shortcut(data)
}
let deleteBooking = (req, res)=>
{
    bookingModel.deleteBooking(req.params.id, res);
} 
module.exports = { addController, getAllBooking, updateBooking, deleteBooking };
