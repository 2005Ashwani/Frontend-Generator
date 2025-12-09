const { timeStamp } = require('console');
const mongoose = require('mongoose');
const { type } = require('os');
const { title } = require('process');
const { Schema } = mongoose;




const promptToUISchema = new Schema(
  {
    userId: {
      type: String,
      required: true,

    },

    prompt: {
      type: Array,
      required: true,
      trim: true,
      minLength: 3,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
    },


  }, { timestamps: true }

);


const PromptToUI = mongoose.model('PromptToUI', promptToUISchema);

module.exports = PromptToUI;