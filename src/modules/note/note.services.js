import {noteModel} from '../../db/models/note.model.js'
import mongoose from "mongoose";

export const craeteNote = async(req,res,next)=>{
    const { title,content,userId}= req.body
    await noteModel.create({
        title,
        content,
        userId
    });
    res.json({
        message:"Note created"
    })
}

export const updateNote = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const { userId, title, content } = req.body;

    const note = await noteModel.findById(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    note.title = title || note.title;
    note.content = content || note.content;

    await note.save();

    res.status(200).json({
      message: "Note updated successfully",
      note,
    });

  } catch (error) {
    next(error);
  }
};

export const replaceNote = async (req,res,next)=>{
    const note = await noteModel.findById(req.params.noteId)
    if(!note){
        return res.json({
            message:"Note not found"
        })
    }
    note.title = req.body.title
    note.content = req.body.content
    note.userId = req.body.userId
    await note.save()
    res.json(note)
}

export const updateAllNote = async(req,res,next)=>{
    const result = await noteModel.updateMany(
        {userId:req.body.userId},
        {
            title:req.body.title
        }
    )
    if(result.matchedCount===0){
        return res.json({
            message:"No not found"
        })
    }
    res.json({
        message:"All notes updated"
    })
}

export const deleteNote = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const { userId } = req.body;

    const note = await noteModel.findById(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const deletedNote = await noteModel.findByIdAndDelete(noteId);

    res.status(200).json({
      message: "Note deleted successfully",
      note: deletedNote
    });

  } catch (error) {
    next(error);
  }
};

export const getUserNotes = async (req, res, next) => {
  try {
    const userId = req.body?.userId;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required in body"
      });
    }

    let { page = 1, limit = 10 } = req.query;

    page = Number(page);
    limit = Number(limit);

    const skip = (page - 1) * limit;

    const notes = await noteModel.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ notes });

  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const { noteId } = req.params;
    const userId = req.body?.userId;

    const note = await noteModel.findById(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    res.json(note);

  } catch (error) {
    next(error);
  }
};

export const getNoteByContent = async (req, res, next) => {
  try {
    const { content } = req.params;
    const userId = req.query.userId;

    if (!userId) {
      return res.status(400).json({ message: "userId is required in body" });
    }

    const note = await noteModel.findOne({
      content: content,
      userId: userId
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);

  } catch (error) {
    next(error);
  }
};
export const getNotesWithUser = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const notes = await noteModel.find({ userId })
      .select("title userId createdAt")
      .populate({
        path: "userId",
        select: "email"
      });

    res.json({ notes });
  } catch (error) {
    next(error);
  }
};


export const aggregateNotes = async (req, res) => {
  try {
    const { title, userId } = req.query;

    const matchStage = {};

    if (userId) {
      matchStage.userId = new mongoose.Types.ObjectId(userId);
    }

    if (title) {
      matchStage.title = {
        $regex: title,
        $options: "i"
      };
    }

    const notes = await noteModel.aggregate([
      {
        $match: matchStage
      },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      {
        $unwind: "$user"
      },
      {
        $project: {
          _id: 1,
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          "user.name": 1,
          "user.email": 1
        }
      }
    ]);

    return res.status(200).json({
      success: true,
      count: notes.length,
      notes
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteAllNotes = async (req, res) => {
  try {
    const { userId } = req.params;

    const result = await noteModel.deleteMany({ userId });

    res.status(200).json({
      message: "success",
      deletedCount: result.deletedCount
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};