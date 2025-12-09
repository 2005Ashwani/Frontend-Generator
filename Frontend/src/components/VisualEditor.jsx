import axios from "axios";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../Pages/Navbar";

const GeneratedUIViewer = () => {
  const [iframeContent, setIframeContent] = useState("");
  const [InputValue, setInputValue] = useState("");

  const [loading, setLoading] = useState(false);

  const [mode, setMode] = useState("Preview");
  const [title, setTitle] = useState("");

  // Generate Design from the prompt
  const fetchGeneratedDesign = async () => {
    try {
      setLoading(true);

      const response = await axios.post("http://localhost:3000/prompt/design", {
        prompt: InputValue,
      });

      if (!response?.data?.result) {
        console.error("API returned no UI code.");
        return;
      }

      console.log("Fetched Generated UI HTML:", response.data.result);

      const cleanedHTML = response.data.result
        .replace(/^```html/, "")
        .replace(/```$/, "")
        .trim();

      setLoading(false);
      console.log(cleanedHTML);
      setIframeContent(cleanedHTML);
    } catch (err) {
      console.error("Error fetching design:", err);
    }
  };

  // Save the code
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  useEffect(() => {
    console.log("The generated prompt", iframeContent);
  }, [iframeContent]);

  const saveGeneratedCode = async () => {
    setMode("Save");
    setLoading(true);

    await delay(4000);

    try {
      await axios.post("http://localhost:3000/prompt/saveDesign", {
     designCode:   iframeContent,
                title:title,

      });

      console.log("Design saved successfully to the database.");
    } catch (error) {
      console.error("Error Saving to DB:", error);
    }

    setLoading(false);
  };

  useEffect(() => {
    console.log("User Input Value:", InputValue);
  }, [InputValue]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-[Inter]">
      <Navbar/>
      {/* Header */}
      <motion.h1
        initial={{ x: 20, opacity: 2 }} // Starting state (off-screen, invisible)
        animate={{ x: 0, opacity: 1 }} // Final state (on-screen, fully visible)
        transition={{ duration: 1, ease: "easeOut" }} // How long the animation takes
        className="text-5xl font-extrabold text-center py-8 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white font-[Poppins]"
      >
        Generated UI Preview
      </motion.h1>

      {/* Input Card */}
      <div className="flex justify-center mb-10">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl w-[70%] transition-all duration-300 hover:bg-white/20">
          <h2 className="text-xl font-semibold mb-3">
            Describe what you want to build
          </h2>

          {/* titte */}
          <div>
            <textarea
              placeholder="Title : My Portfolio"
              onChange={(e) => setTitle(e.target.value)}
              className="h-12 flex-1 p-4 rounded-xl bg-slate-900/40 border border-white/20 text-white outline-none resize-none placeholder-gray-300 hover:bg-slate-900/60 transition-all duration-200"
            ></textarea>
          </div>

          <div className="flex gap-4 items-start">
            <textarea
              placeholder="e.g., A landing page with hero, navbar, pricing section..."
              onChange={(e) => setInputValue(e.target.value)}
              className="h-28 flex-1 p-4 rounded-xl bg-slate-900/40 border border-white/20 text-white outline-none resize-none placeholder-gray-300 hover:bg-slate-900/60 transition-all duration-200"
            ></textarea>

            <button
              className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={fetchGeneratedDesign}
            >
              {loading == true ? "Generating..." : "Generate"}
            </button>
          </div>
        </div>
      </div>

      {/* Main container */}
      <div className="mb-50">
        <div className="w-[90%] mx-auto flex justify-center">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-3 shadow-xl flex gap-4">
            <button
              className="px-6 py-2 rounded-full bg-blue-600/20 text-blue-300 
      hover:bg-blue-600 hover:text-white transition-all duration-300 hover:shadow-xl cursor-pointer"
              onClick={() => setMode("Preview")}
            >
              Preview
            </button>

            <button
              className="px-6 py-2 rounded-full bg-purple-600/20 text-purple-300 
      hover:bg-purple-600 hover:text-white transition-all duration-300 hover:shadow-xl  cursor-pointer"
              onClick={() => {
                setMode("Code");
              }}
            >
              Code
            </button>

            <button
              className="px-6 py-2 rounded-full bg-green-600/20 text-green-300 
      hover:bg-green-600 hover:text-white transition-all duration-300 hover:shadow-xl  cursor-pointer"
              onClick={saveGeneratedCode}
            >
              Save
            </button>
          </div>
        </div>

        {/* Iframe Box */}

        {mode == "Preview" ? (
          <div className="px-6 pb-10 flex justify-center">
            <div className="w-[90%] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border border-gray-200">
              {loading == true ? (
                <div className="w-full h-[85vh] flex flex-col items-center justify-center bg-gray-100">
                  <span className="loading loading-infinity loading-xl bg-black h-15 w-20"></span>
                </div>
              ) : (
                <iframe
                  srcDoc={iframeContent}
                  title="Generated Preview"
                  className="w-full h-[85vh] rounded-2xl"
                  style={{ background: "white" }}
                />
              )}
            </div>
          </div>
        ) : mode == "Code" ? (
          <div className="px-6 pb-10 flex justify-center ">
            <div
              className="
                w-full max-w-7xl
                h-[85vh] 
                rounded-2xl 
                bg-slate-900 
                text-black
                text-sm md:text-base 
                shadow-2xl  
                border 
                border-cyan-400/30 
                overflow-auto 
                font-mono 
                p-4 md:p-6
                

              "
            >
              <pre className="whitespace-pre-wrap">
                <code>{iframeContent}</code>
              </pre>
            </div>
          </div>
        ) : mode == "Save" ? (
          <div className="px-6 pb-10 flex justify-center">
            <div className="w-[90%] bg-white shadow-2xl  transition-all duration-300 border border-gray-200 h-[85vh] rounded-xl text-black flex flex-col items-center justify-center gap-4">
              {loading == true ? (
                <span
                  className="loading loading-bars loading-xs"
                  style={{ width: "30px", height: "30px" }}
                ></span>
              ) : (
                <p>Design Code Saved Sucessfully</p>
              )}
            </div>
          </div>
        ) : (
          <div className="px-6 pb-10 flex justify-center">
            <div className="w-[90%] bg-white shadow-2xl overflow-hidden transition-all duration-300 border border-gray-200 h-[85vh] rounded-2xl"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedUIViewer;
