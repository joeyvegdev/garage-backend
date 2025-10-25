import mongoose from 'mongoose'
const JobSchema = new mongoose.Schema({
  customer:{type:mongoose.Schema.Types.ObjectId,ref:'Customer',required:true},
  jobType:{type:String,enum:['ESTIMATE','INSTALL','REPAIR','SERVICE'],required:true},
  description:String, startTime:Date, endTime:Date,
  assigned:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
  status:{type:String,enum:['SCHEDULED','IN_PROGRESS','COMPLETED','CANCELED'],default:'SCHEDULED'},
  notes:String, photos:[String], estimatedCost:Number, location:String,
  createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
},{timestamps:true})
export default mongoose.model('Job', JobSchema)
