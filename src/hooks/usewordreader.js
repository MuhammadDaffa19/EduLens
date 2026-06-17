import { useState } from "react";
import { readWordQuestionFile } from "../services/wordservice.js";

function useWordReader() {
  const [wordData, setWordData] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isReading, setIsReading] = useState(false);

  async function handleWordFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      setIsReading(true);
      setErrorMessage("");
      setSelectedFileName(file.name);

      const result = await readWordQuestionFile(file);

      setWordData(result);
    } catch (error) {
      setWordData(null);
      setErrorMessage(error.message || "File Word gagal dibaca.");
    } finally {
      setIsReading(false);
      event.target.value = "";
    }
  }

  function updateWordData(nextWordData) {
    setWordData(nextWordData);
    setErrorMessage("");
  }

  return {
    wordData,
    selectedFileName,
    errorMessage,
    isReading,
    handleWordFileChange,
    updateWordData,
  };
}

export default useWordReader;