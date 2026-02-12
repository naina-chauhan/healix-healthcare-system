import mongoose from 'mongoose';

const medicalRecordSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  diagnosis: {
    type: String,
    required: true
  },
  symptoms: [String],
  prescription: [{
    medicine: String,
    dosage: String,
    frequency: String,
    duration: String
  }],
  labTests: [{
    testName: String,
    result: String,
    date: Date
  }],
  notes: {
    type: String
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadDate: Date
  }]
}, {
  timestamps: true
});

medicalRecordSchema.index({ patient: 1, createdAt: -1 });

export default mongoose.model('MedicalRecord', medicalRecordSchema);
