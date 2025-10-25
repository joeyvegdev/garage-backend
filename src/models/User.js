import mongoose from 'mongoose'
const UserSchema = new mongoose.Schema({
  firstName:String,lastName:String,
  email:{type:String,unique:true,index:true},
  phone:String,role:{type:String,enum:['OWNER','ADMIN','TECH'],required:true},
  isActive:{type:Boolean,default:true},
  passwordHash:String
},{timestamps:true})
export default mongoose.model('User', UserSchema)
