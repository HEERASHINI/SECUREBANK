import Notification from "../models/Notification.js";


// Get notifications
export const getNotifications =
  async (req, res) => {
    try {
      const notifications =
        await Notification.find({
          user: req.user._id
        })
        .sort({
          createdAt: -1
        })
        .limit(50);

      res.json(notifications);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Mark notification as read
export const markAsRead =
  async (req, res) => {
    try {
      const notification =
        await Notification.findOne({
          _id: req.params.id,
          user: req.user._id
        });

      if (!notification) {
        return res.status(404).json({
          message:
            "Notification not found"
        });
      }

      notification.read = true;

      await notification.save();

      res.json({
        message:
          "Notification marked as read"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// Mark all notifications as read
export const markAllAsRead =
  async (req, res) => {
    try {
      await Notification.updateMany(
        {
          user: req.user._id,
          read: false
        },
        {
          read: true
        }
      );

      res.json({
        message:
          "All notifications marked as read"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };