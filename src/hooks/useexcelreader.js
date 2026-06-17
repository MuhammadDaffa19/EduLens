import { useState } from "react";
import { readExcelScoreFile } from "../services/excelservice.js";

function useExcelReader() {
  const [excelData, setExcelData] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isReading, setIsReading] = useState(false);

  async function handleExcelFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      setIsReading(true);
      setErrorMessage("");
      setSelectedFileName(file.name);

      const result = await readExcelScoreFile(file);

      setExcelData(result);
    } catch (error) {
      setExcelData(null);
      setErrorMessage(error.message || "File Excel gagal dibaca.");
    } finally {
      setIsReading(false);
    }
  }

  function resetExcelData() {
    setExcelData(null);
    setSelectedFileName("");
    setErrorMessage("");
  }

  return {
    excelData,
    selectedFileName,
    errorMessage,
    isReading,
    handleExcelFileChange,
    resetExcelData,
  };
}

export default useExcelReader;