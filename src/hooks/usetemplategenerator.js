import { useState } from "react";
import { generateExcelTemplate } from "../services/templateservice.js";

const FIXED_STUDENT_NAMES = [
  "ADITYA TRI",
  "ADZKIA ASSALWA",
  "FEBIAN",
  "ARKA PUTRA SUYATMAN",
  "ARYA RIZKY PRADANA",
  "ASHILA PUTRI",
  "ASYIFA AZZAHRA",
  "CAHAYA",
  "CHAVALY",
  "DEVANO",
  "KEVIN ALVARO",
  "KHAIRUL",
  "KHALID FIRDAUS",
  "M AGRA",
  "MAHER HARINDA PUTRA",
  "NASYA SABRILA",
  "NETY NUR AVIANTY",
  "RACHEL ANINDYA PUTRI",
  "RAFAN ARSHAD FATHURRA",
  "RODO",
  "SANWIL",
  "ABDULLAH ASLIM",
];

const initialForm = {
  subject: "",
  className: "",
  totalQuestions: "",
  totalStudents: String(FIXED_STUDENT_NAMES.length),
};

function useTemplateGenerator() {
  const [form, setForm] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: name === "totalStudents" ? String(FIXED_STUDENT_NAMES.length) : value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  }

  function handleGenerateTemplate() {
    try {
      generateExcelTemplate({
        ...form,
        totalStudents: FIXED_STUDENT_NAMES.length,
        studentNames: FIXED_STUDENT_NAMES,
      });

      setSuccessMessage("Template Excel berhasil dibuat dengan 22 nama siswa.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message || "Template Excel gagal dibuat.");
      setSuccessMessage("");
    }
  }

  return {
    form,
    fixedStudentNames: FIXED_STUDENT_NAMES,
    errorMessage,
    successMessage,
    handleChange,
    handleGenerateTemplate,
  };
}

export default useTemplateGenerator;