"use client";
import React, { useState, useRef } from "react";
import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

export default function Home() {
  const [model, setModel] = useState(null);
  const [imageURL, setImageURL] = useState(null);
  const [results, setResults] = useState([]);
  const imageRef = useRef();

  // Load the MobileNet model once
  const loadModel = async () => {
    const loadedModel = await mobilenet.load();
    setModel(loadedModel);
    alert("✅ Model loaded successfully!");
  };

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageURL(URL.createObjectURL(file));
      setResults([]);
    }
  };

  // Classify the uploaded image
  const classifyImage = async () => {
    if (model && imageRef.current) {
      const predictions = await model.classify(imageRef.current);
      setResults(predictions);
    }
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">📷 Image Recognition</h1>

      {!model ? (
        <button
          onClick={loadModel}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Load Model
        </button>
      ) : (
        <p className="text-green-600 font-semibold mb-2">✅ Model Ready</p>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="mt-4"
      />

      {imageURL && (
        <div className="mt-4">
          <img
            src={imageURL}
            alt="Uploaded"
            ref={imageRef}
            className="w-64 h-64 object-contain border rounded"
          />
          <button
            onClick={classifyImage}
            className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
          >
            Classify Image
          </button>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-4 p-4 border rounded bg-gray-100">
          <h2 className="text-lg font-bold">Predictions:</h2>
          <ul>
            {results.map((r, i) => (
              <li key={i}>
                {r.className} – {(r.probability * 100).toFixed(2)}%
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
