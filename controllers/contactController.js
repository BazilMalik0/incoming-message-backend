import ArchivedMessage from "../models/ArchivedMessage.js"; // Import at the top

export const deleteMessage = async (req, res) => {
  try {
    // 1. Get the message data first (Snapshot)
    const messageToArchive = await ContactMessage.findById(req.params.id);

    if (!messageToArchive) {
      return res.status(404).json({ message: "Message not found" });
    }

    // 2. Store in the "next database" (Archive)
    const snapshot = new ArchivedMessage({
      ...messageToArchive._toObject(), // Copies all fields
      archivedAt: new Date(), // Starts the 90-day timer
    });
    await snapshot.save();

    // 3. Now delete from the primary database
    await ContactMessage.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted successfully (Archived for 90 days)",
    });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};
