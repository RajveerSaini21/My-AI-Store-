export const ContactMessage = {
    name: "ContactMessage",
    type: "object",
    properties: {
      name: {
        type: "string",
        description: "The full name of the person sending the message."
      },
      email: {
        type: "string",
        format: "email",
        description: "The email address of the sender."
      },
      subject: {
        type: "string",
        description: "The subject of the contact message."
      },
      message: {
        type: "string",
        description: "The content of the message."
      },
      isRead: {
        type: "boolean",
        default: false,
        description: "Whether the message has been read by an admin."
      }
    },
    required: ["name", "email", "message"]
  };
  