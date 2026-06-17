const ANALYSIS_STORAGE_KEY = "edulens_analysis_result";

export function saveAnalysisResult(analysisResult) {
  localStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(analysisResult));
}

export function getAnalysisResult() {
  const savedData = localStorage.getItem(ANALYSIS_STORAGE_KEY);

  if (!savedData) {
    return null;
  }

  try {
    return JSON.parse(savedData);
  } catch {
    return null;
  }
}

export function clearAnalysisResult() {
  localStorage.removeItem(ANALYSIS_STORAGE_KEY);
}