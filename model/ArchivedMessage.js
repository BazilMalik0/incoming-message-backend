import mongoose from "mongoose";

const archivedSchema = new mongoose.Schema({
  originalId: mongoose.Schema.Types.ObjectId, // Link to original ID
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  file: Object,
  // THE MAGIC TIMER:
  archivedAt: {
    type: Date,
    default: Date.now,
    expires: 7776000, // MongoDB will auto-delete this after 90 days
  },
});

export default mongoose.model("ArchivedMessage", archivedSchema);
