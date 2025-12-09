const express = require('express');
const promptTODesignRouter = express.Router();
const { generateDesignFromPrompt, saveGenerateDesignFromPrompt, getAllDesigns ,deletePrompt} = require('../controllers/PromptInput');
const userMiddleware = require('../Middleware/AuthMiddleWare');

promptTODesignRouter.post('/design', userMiddleware, generateDesignFromPrompt);
promptTODesignRouter.post('/saveDesign', userMiddleware, saveGenerateDesignFromPrompt);
promptTODesignRouter.delete('/deletePrompt/:id', userMiddleware, deletePrompt);

promptTODesignRouter.get("/getAllDesigns", userMiddleware, getAllDesigns);




module.exports = promptTODesignRouter;  