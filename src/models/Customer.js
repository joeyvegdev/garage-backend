import mongoose from 'mongoose'
const Address = new mongoose.Schema({ line1:String,line2:String,city:String,state:String,zip:String },{_id:false})
const CustomerSchema = new mongoose.Schema({ name:String,email:String,phone:String,address:Address,notes:String },{timestamps:true})
export default mongoose.model('Customer', CustomerSchema)
