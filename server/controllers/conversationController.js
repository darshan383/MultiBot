import mongoose from "mongoose";
import Chatbot from "../models/chatbot.js";
import Conversation from "../models/conversation.js";
import generateAIResponse from "../services/geminiService.js";

// Create a new conversation 

export const createConversation=async(req,res)=>{
    try{
        const {chatbotId} = req.params;
        if (!mongoose.isValidObjectId(chatbotId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid chatbot ID"
      });
    }

    const chatbot = await Chatbot.findOne({
      _id: chatbotId,
      userId: req.user.id
    });

     if (!chatbot) {
      return res.status(404).json({
        success: false,
        message: "Chatbot not found"
      });
    }

    const conversation = await Conversation.create({
      userId: req.user.id,
      chatbotId: chatbot._id,
      title: "New Conversation",
      messages: []
    });

     res.status(201).json({
      success: true,
      message: "Conversation created",
      conversation
    });


    }catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}


// Get all conversations of a chatbot

export const getConversations=async(req,res)=>{
    try{
        const {chatbotId}=req.params;

        if (!mongoose.isValidObjectId(chatbotId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid chatbot ID"
      });
    }

     const chatbot = await Chatbot.findOne({
      _id: chatbotId,
      userId: req.user.id
    });

     if (!chatbot) {
      return res.status(404).json({
        success: false,
        message: "Chatbot not found"
      });
    }

    const conversations = await Conversation.find({
      chatbotId,
      userId: req.user.id
    })
      .select("-messages")
      .sort({ updatedAt: -1 });

     res.status(200).json({
      success: true,
      conversations
    });

    }catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}



//  Get one conversation with its messages

export const getConversationById=async(req,res)=>{
    try{
        const {conversationId}=req.params;

        if(!mongoose.isValidObjectId(conversationId)){
            return res.status(400).json({
                success:false,
                message:"Invalid conversation ID"
    
            })
        }

          const conversation = await Conversation.findOne({
      _id: conversationId,
      userId: req.user.id
    });

      if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found"
      });
    }

     res.status(200).json({
      success: true,
      conversation
    });
    } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}



// Send a message and get AI response

export const sendConversationMessage=async(req,res)=>{
    try{
        const { conversationId } = req.params;
        const { message } = req.body;

    if (!mongoose.isValidObjectId(conversationId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID"
      });
    }

    if(typeof message !== "string" || !message.trim()){
          return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

     // Find conversation belonging to logged-in user
     const conversation = await Conversation.findOne({
      _id: conversationId,
      userId: req.user.id
    });

      if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found"
      });
    }

    // Fetch the chatbot assigned to this conversation
    const chatbot = await Chatbot.findOne({
      _id: conversation.chatbotId,
      userId: req.user.id
    });

    if (!chatbot) {
      return res.status(404).json({
        success: false,
        message: "Chatbot not found"
      });
    }


     // Build conversation history
    const messages = [
      ...conversation.messages.map((msg) => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: "user",
        content: message.trim()
      }
    ];

    // Send history with this chatbot's own instructions
    const reply = await generateAIResponse(
      chatbot.systemPrompt,
      messages.slice(-20)
    );

    if (!reply) {
      throw new Error("AI returned an empty response");
    }

     // Save messages after successful AI response
    conversation.messages.push(
      {
        role: "user",
        content: message.trim()
      },
      {
        role: "assistant",
        content: reply
      }
    );

     // Set title from first user message
    if (conversation.messages.length === 2) {
      conversation.title = message.trim().slice(0, 50);
    }
     
    await conversation.save();

    res.status(200).json({
      success: true,
      reply,
      conversation
    });

    }catch (error) {
    console.error("Conversation error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to process message. Please try again."
    });
  }
}



export const deleteConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findOneAndDelete({
      _id: conversationId,
      userId: req.user.id
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Conversation deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};



export const renameConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Conversation title is required"
      });
    }

    const conversation = await Conversation.findOneAndUpdate(
      {
        _id: conversationId,
        userId: req.user.id
      },
      {
        title: title.trim()
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Conversation renamed successfully",
      conversation
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};