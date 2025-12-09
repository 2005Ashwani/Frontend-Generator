const { GoogleGenAI } = require("@google/genai");

const PromptToUI = require("../model/PromptToUI");
const { response } = require("express");

// Generate design from prompt
const generateDesignFromPrompt = async (req, res) => {
  try {
    const prompt = req.body.prompt || "Generate a modern portfolio website in React with Tailwind CSS.";



    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents:
        `
${prompt}


Generate a fresh and unique solution every time I ask this prompt.Generate the complete, production-ready React component code. Return ONLY the 
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>

      <body class="bg-gray-100">
        <div id="root"></div>

        <script type="text/babel">
          // Access hooks from global React
          const { useState } = React;

          const Portfolio = () => {
            const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

            const userData = {
              name: "Alex Johnson",
              projects: 10
            };

            return (
              <div className="bg-white p-8 shadow-lg rounded-md m-6">
                <h1 className="text-4xl font-extrabold text-blue-600">
                  Hello, {userData.name}!
                </h1>

                <p className="mt-2 text-gray-700">
                  You currently have {userData.projects} projects.
                </p>

                <button
                  onClick={() => setMobileMenuOpen(prev => !prev)}
                  className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  {mobileMenuOpen ? "Close Menu" : "Open Menu"}
                </button>

                {mobileMenuOpen && (
                  <div className="mt-4 p-4 border-l-4 border-green-500 bg-green-50">
                    <p className="text-gray-700">Mobile menu content here...</p>
                  </div>
                )}
              </div>
            );
          };

          ReactDOM.createRoot(document.getElementById("root")).render(<Portfolio />);
        </script>
      </body>
    </html>
code necessary for this component to function correctly.`
      ,
    });

    const resultText = response.text;

    console.log(resultText);

    res.json({
      message: "Design generated successfully",
      result: resultText
    });

  } catch (error) {
    res.status(500).json({ message: "Error generating design: " + error.message });
  }
};

// Save generated design for a user
const saveGenerateDesignFromPrompt = async (req, res) => {
  try {
    const { designCode, title } = req.body;
    const userId = req.result._id;
    console.log(userId);

    if (!designCode) {
      res.status(400).json({ message: "Design code is required" });
    }

    if (!designCode) {
      res.status(400).json({ message: "Design code is required" });
    }

    await PromptToUI.create({
      userId: userId,
      prompt: designCode,
      title: title,
    });

    res.send("Design saved successfully")





  } catch (error) {
    res.status(500).json({ message: "Error saving design: " + error.message });
  }

}

// Get all designs for a user
const getAllDesigns = async (req, res) => {

  try {
    const Id = req.result._id;
    const response = await PromptToUI.find({ userId: Id })
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: "Error getting designs: " + error.message });
  }



}

const deletePrompt = async (req, res) => {
  try {
    let id = req.params.id;

    if (!id) {
      return res.send("Id is not present!!");
    }

    id = id.trim();  

    console.log("Deleting ID:", id);

    const data = await PromptToUI.findByIdAndDelete(id);

    if (!data) {
      return res.status(404).json({ message: "Design not found!" });
    }

    res.send("Deleted successfully");

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};




module.exports = { generateDesignFromPrompt, saveGenerateDesignFromPrompt, getAllDesigns, deletePrompt };
