import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Download } from "lucide-react";

function getNumber(value) {
  if (value === null || value === undefined || value === "") return 0;

  if (typeof value === "string") {
    return Number(value.replace("%", "").replace(",", ".")) || 0;
  }

  return Number(value) || 0;
}

function formatDecimal(value) {
  return getNumber(value).toFixed(2).replace(".", ",");
}

function formatPercent(value) {
  return `${getNumber(value).toFixed(2).replace(".", ",")}%`;
}

function formatScore(value) {
  const number = getNumber(value);

  if (Number.isInteger(number)) {
    return String(number);
  }

  return formatDecimal(number);
}

function normalizeCategory(category, percentage = 0) {
  const percent = getNumber(percentage);

  if (percent >= 80) return "Mudah";
  if (percent >= 60) return "Cukup Sulit";
  return "Sulit";
}

function normalizeQuestion(question, index) {
  const number =
    question.number ??
    question.noSoal ??
    question.nomorSoal ??
    question.nomor ??
    index + 1;

  const maxScore =
    question.maxScore ??
    question.skorMaksimal ??
    question.skorMaks ??
    question.skor_maksimal ??
    3;

  const percentage =
    question.percentage ??
    question.persentase ??
    question.persentasePenguasaan ??
    0;

  const rawAverageScore =
    question.averageScore ??
    question.rataRataSkor ??
    question.rataRata ??
    question.rerata ??
    null;

  let averageScore = getNumber(rawAverageScore);

  if (!averageScore && getNumber(percentage) > 0 && getNumber(maxScore) > 0) {
    averageScore = (getNumber(percentage) / 100) * getNumber(maxScore);
  }

  const category = normalizeCategory(
    question.category ?? question.kategori,
    percentage
  );

  return {
    number,
    maxScore: getNumber(maxScore),
    averageScore,
    percentage: getNumber(percentage),
    category,
  };
}

function getQuestionText(wordQuestions = [], number) {
  const foundQuestion = wordQuestions.find((question, index) => {
    const questionNumber =
      question.number ??
      question.no ??
      question.nomor ??
      question.nomorSoal ??
      index + 1;

    return Number(questionNumber) === Number(number);
  });

  return (
    foundQuestion?.text ||
    foundQuestion?.questionText ||
    foundQuestion?.content ||
    foundQuestion?.soal ||
    "Teks soal tidak ditemukan dari file Word."
  );
}

function getQuestionStatus(category) {
  if (category === "Mudah") return "Dikuasai";
  if (category === "Cukup Sulit") return "Perlu Penguatan";
  return "Perlu Remedial";
}

function getStudentTotalScore(student) {
  const rawTotalScore =
    student.totalScore ??
    student.total ??
    student.totalNilai ??
    student.jumlahSkor ??
    null;

  if (rawTotalScore !== null && rawTotalScore !== undefined) {
    return getNumber(rawTotalScore);
  }

  if (Array.isArray(student.scores)) {
    return student.scores.reduce((total, score) => {
      return total + getNumber(score);
    }, 0);
  }

  return 0;
}

function getStudentPredicate(score) {
  if (score >= 90) return "Sangat Baik";
  if (score >= 80) return "Baik";
  if (score >= 70) return "Cukup";
  if (score >= 60) return "Perlu Penguatan";
  return "Perlu Pendampingan";
}

function getStudentScoreGroup(score) {
  if (score >= 100) return "100";
  if (score >= 90) return "90 - 99";
  if (score >= 80) return "80 - 89";
  if (score >= 70) return "70 - 79";
  if (score >= 60) return "60 - 69";
  if (score >= 50) return "50 - 59";
  return "< 50";
}

function normalizeStudents(studentResults = [], totalMaxScore = 0) {
  return studentResults.map((student, index) => {
    const totalScore = getStudentTotalScore(student);

    const savedFinalScore =
      student.finalScore ??
      student.nilaiAkhir ??
      student.final_score ??
      null;

    const finalScore =
      savedFinalScore !== null && savedFinalScore !== undefined
        ? Math.round(getNumber(savedFinalScore))
        : totalMaxScore > 0
          ? Math.round((totalScore / totalMaxScore) * 100)
          : 0;

    const safeFinalScore = Math.max(0, Math.min(100, finalScore));

    return {
      no: student.no ?? index + 1,
      name: student.name || student.nama || student.namaSiswa || `Siswa ${index + 1}`,
      totalScore,
      finalScore: safeFinalScore,
      predicate: getStudentPredicate(safeFinalScore),
      group: getStudentScoreGroup(safeFinalScore),
    };
  });
}

function getDistributionRows(students = []) {
  const groups = ["100", "90 - 99", "80 - 89", "70 - 79", "60 - 69", "50 - 59", "< 50"];

  return groups.map((group) => {
    const groupedStudents = students.filter((student) => student.group === group);

    return [
      group,
      groupedStudents.length,
      groupedStudents.length
        ? groupedStudents.map((student) => student.name).join(", ")
        : "-",
    ];
  });
}

function getRecommendation(summary) {
  if (summary.Sulit > 0) {
    return "Terdapat soal dengan kategori Sulit. Guru disarankan melakukan pembahasan ulang pada materi terkait, memberikan latihan tambahan, serta mengevaluasi kembali tingkat kesesuaian soal dengan kemampuan siswa.";
  }

  if (summary["Cukup Sulit"] > 0) {
    return "Sebagian soal berada pada kategori Cukup Sulit. Guru dapat memberikan penguatan materi dan latihan tambahan agar pemahaman siswa menjadi lebih merata.";
  }

  if (summary.Mudah > 0) {
    return "Sebagian besar soal berada pada kategori Mudah. Materi dapat dikatakan sudah cukup dikuasai siswa, sehingga guru dapat melanjutkan pembelajaran atau memberikan soal pengayaan.";
  }

  return "-";
}

function addSectionTitle(doc, title, y) {
  let nextY = y;

  if (nextY > 260) {
    doc.addPage();
    nextY = 18;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(title, 14, nextY);

  return nextY + 4;
}

function getFinalY(doc, fallback = 40) {
  return doc.lastAutoTable?.finalY || fallback;
}

function createSafeFileName(text) {
  return String(text || "")
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getLocalDateFileName() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createPdfFileName(subjectName) {
  const safeSubject = createSafeFileName(subjectName) || "Mata-Pelajaran";
  const safeDate = getLocalDateFileName();

  return `${safeSubject}-Analisis-Soal-EduLens-${safeDate}.pdf`;
}

function PrintReportButton({
  hasAnalysis = false,
  questionResults = [],
  studentResults = [],
  wordQuestions = [],
  maxScores = {},
  totalMaxScore = 0,
  teacherName = "Ibu Guru",
  subjectName = "Mata Pelajaran",
  classLabel = "Kelas",
  fileName = "File Excel",
}) {
  const handleDownloadPdf = () => {
    if (!hasAnalysis || questionResults.length === 0) {
      alert(
        "Belum ada data analisis. Silakan upload dan proses file Excel terlebih dahulu."
      );
      return;
    }

    const rows = questionResults.map((question, index) =>
      normalizeQuestion(question, index)
    );

    const finalTotalMaxScore =
      totalMaxScore ||
      Object.values(maxScores).reduce((total, score) => {
        return total + getNumber(score);
      }, 0) ||
      rows.reduce((total, row) => {
        return total + getNumber(row.maxScore);
      }, 0);

    const students = normalizeStudents(studentResults, finalTotalMaxScore);

    const difficultRows = rows.filter((row) => {
      return row.category === "Cukup Sulit" || row.category === "Sulit";
    });

    const summary = {
      Mudah: 0,
      "Cukup Sulit": 0,
      Sulit: 0,
    };

    rows.forEach((row) => {
      summary[row.category] += 1;
    });

    const totalQuestions = rows.length;

    const averagePercentage =
      totalQuestions > 0
        ? rows.reduce((total, row) => total + getNumber(row.percentage), 0) /
          totalQuestions
        : 0;

    const reportDate = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFillColor(79, 70, 229);
    doc.rect(0, 0, pageWidth, 28, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("Laporan Hasil Analisis Soal", 14, 13);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("EduLens - Analisis Tingkat Kesulitan Soal", 14, 20);

    let y = 38;

    y = addSectionTitle(doc, "Informasi Laporan", y);

    autoTable(doc, {
      startY: y,
      body: [
        ["Nama Guru", teacherName],
        ["Mata Pelajaran", subjectName],
        ["Kelas", classLabel],
        ["Tanggal Laporan", reportDate],
        ["File Excel", fileName],
      ],
      theme: "grid",
      styles: {
        font: "helvetica",
        fontSize: 9,
        cellPadding: 2.5,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
      },
      columnStyles: {
        0: {
          cellWidth: 42,
          fontStyle: "bold",
          fillColor: [248, 250, 252],
          textColor: [71, 85, 105],
        },
        1: {
          cellWidth: 126,
          textColor: [15, 23, 42],
        },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    y = getFinalY(doc) + 10;
    y = addSectionTitle(doc, "Ringkasan Hasil Analisis", y);

    autoTable(doc, {
      startY: y,
      head: [["Kategori", "Jumlah Soal", "Keterangan"]],
      body: [
        ["Mudah", summary.Mudah, "Persentase penguasaan >= 80%"],
        ["Cukup Sulit", summary["Cukup Sulit"], "Persentase penguasaan 60% - 79%"],
        ["Sulit", summary.Sulit, "Persentase penguasaan < 60%"],
        ["Rata-rata Penguasaan", formatPercent(averagePercentage), "Rata-rata keseluruhan soal"],
      ],
      theme: "grid",
      headStyles: {
        fillColor: [79, 70, 229],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      styles: {
        font: "helvetica",
        fontSize: 9,
        cellPadding: 2.5,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
      },
      columnStyles: {
        0: { fontStyle: "bold", cellWidth: 45 },
        1: { halign: "center", cellWidth: 35 },
        2: { cellWidth: 88 },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    y = getFinalY(doc) + 10;
    y = addSectionTitle(doc, "Nilai Keseluruhan Siswa", y);

    autoTable(doc, {
      startY: y,
      head: [["No", "Nama Siswa", "Total Skor", "Skor Maksimal", "Nilai Akhir", "Keterangan"]],
      body:
        students.length > 0
          ? students.map((student) => [
              student.no,
              student.name,
              formatScore(student.totalScore),
              formatScore(finalTotalMaxScore),
              student.finalScore,
              student.predicate,
            ])
          : [["-", "Data siswa belum tersedia", "-", "-", "-", "-"]],
      theme: "grid",
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      styles: {
        font: "helvetica",
        fontSize: 8.5,
        cellPadding: 2,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 14 },
        1: { cellWidth: 52 },
        2: { halign: "center", cellWidth: 25 },
        3: { halign: "center", cellWidth: 28 },
        4: { halign: "center", cellWidth: 25, fontStyle: "bold" },
        5: { halign: "center", cellWidth: 44 },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    y = getFinalY(doc) + 10;
    y = addSectionTitle(doc, "Distribusi Nilai Siswa", y);

    autoTable(doc, {
      startY: y,
      head: [["Kelompok Nilai", "Jumlah Siswa", "Nama Siswa"]],
      body: getDistributionRows(students),
      theme: "grid",
      headStyles: {
        fillColor: [14, 165, 233],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      styles: {
        font: "helvetica",
        fontSize: 8.3,
        cellPadding: 2,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
        valign: "top",
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 35, fontStyle: "bold" },
        1: { halign: "center", cellWidth: 30 },
        2: { cellWidth: 123 },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    y = getFinalY(doc) + 10;
    y = addSectionTitle(doc, "Hasil Analisis Per Soal", y);

    autoTable(doc, {
      startY: y,
      head: [
        [
          "No Soal",
          "Skor Maksimal",
          "Rata-rata Skor",
          "Persentase",
          "Kategori",
          "Keterangan",
        ],
      ],
      body: rows.map((row) => [
        row.number,
        row.maxScore,
        formatDecimal(row.averageScore),
        formatPercent(row.percentage),
        row.category,
        getQuestionStatus(row.category),
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [79, 70, 229],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      styles: {
        font: "helvetica",
        fontSize: 8.2,
        cellPadding: 2,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
        valign: "middle",
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 18 },
        1: { halign: "center", cellWidth: 24 },
        2: { halign: "center", cellWidth: 26 },
        3: { halign: "center", cellWidth: 28 },
        4: { halign: "center", cellWidth: 30, fontStyle: "bold" },
        5: { halign: "center", cellWidth: 42 },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    y = getFinalY(doc) + 10;
    y = addSectionTitle(doc, "Daftar Soal Cukup Sulit dan Sulit", y);

    autoTable(doc, {
      startY: y,
      head: [["No Soal", "Persentase", "Kategori", "Pertanyaan Soal"]],
      body:
        difficultRows.length > 0
          ? difficultRows.map((row) => [
              row.number,
              formatPercent(row.percentage),
              row.category,
              getQuestionText(wordQuestions, row.number),
            ])
          : [["-", "-", "-", "Tidak ada soal dengan kategori Cukup Sulit atau Sulit."]],
      theme: "grid",
      headStyles: {
        fillColor: [245, 158, 11],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      styles: {
        font: "helvetica",
        fontSize: 8,
        cellPadding: 2.2,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
        valign: "top",
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 18 },
        1: { halign: "center", cellWidth: 28 },
        2: { halign: "center", cellWidth: 30, fontStyle: "bold" },
        3: { cellWidth: 112 },
      },
      margin: {
        left: 14,
        right: 14,
        bottom: 18,
      },
    });

    const recommendation = getRecommendation(summary);
    y = getFinalY(doc) + 10;

    if (y > 245) {
      doc.addPage();
      y = 18;
    }

    const splitRecommendation = doc.splitTextToSize(recommendation, 172);
    const boxHeight = Math.max(28, 14 + splitRecommendation.length * 4.2);

    doc.setFillColor(238, 242, 255);
    doc.roundedRect(14, y, 182, boxHeight, 3, 3, "F");

    doc.setTextColor(49, 46, 129);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Rekomendasi Tindak Lanjut", 18, y + 7);

    doc.setTextColor(51, 65, 85);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.text(splitRecommendation, 18, y + 14);

    const pageCount = doc.internal.getNumberOfPages();

    for (let page = 1; page <= pageCount; page += 1) {
      doc.setPage(page);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);

      doc.text(
        "Laporan ini dibuat otomatis oleh EduLens berdasarkan data skor siswa dari file Excel yang telah diunggah.",
        14,
        288
      );

      doc.text(`Halaman ${page} dari ${pageCount}`, pageWidth - 45, 288);
    }

    doc.save(createPdfFileName(subjectName));
  };

  return (
    <button
      type="button"
      onClick={handleDownloadPdf}
      className={[
        "group relative inline-flex h-[38px] w-full items-center justify-center gap-1.5 overflow-hidden rounded-[20px] border text-[12.5px] font-extrabold transition-all duration-300 ease-out active:scale-[0.98]",
        hasAnalysis
          ? "border-white/85 bg-[linear-gradient(135deg,#2563eb_0%,#0ea5e9_48%,#8b5cf6_100%)] text-white shadow-none hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80"
          : "border-white/75 bg-[linear-gradient(135deg,rgba(255,255,255,0.78)_0%,rgba(224,242,254,0.58)_55%,rgba(237,233,254,0.36)_100%)] text-[#7b93b7] shadow-none backdrop-blur-xl hover:bg-white/70",
      ].join(" ")}
    >
      <span
        className={[
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          hasAnalysis
            ? "bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.30),transparent_34%),radial-gradient(circle_at_76%_50%,rgba(216,180,254,0.28),transparent_36%),linear-gradient(135deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0)_45%,rgba(255,255,255,0.18)_100%)] opacity-95 group-hover:opacity-100"
            : "bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.55),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0)_100%)]",
        ].join(" ")}
      />

      <span
        className={[
          "pointer-events-none absolute -left-14 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-300",
          hasAnalysis
            ? "bg-cyan-300/38 opacity-55 group-hover:opacity-90"
            : "bg-sky-200/28 opacity-55",
        ].join(" ")}
      />

      <span
        className={[
          "pointer-events-none absolute -right-14 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-300",
          hasAnalysis
            ? "bg-violet-300/38 opacity-55 group-hover:opacity-90"
            : "bg-blue-100/38 opacity-55",
        ].join(" ")}
      />

      <span
        className={[
          "relative z-10 flex h-5 w-5 items-center justify-center rounded-[14px] transition-all duration-300",
          hasAnalysis
            ? "bg-white/20 text-white group-hover:scale-105 group-hover:bg-white/28"
            : "bg-white/55 text-[#7b93b7]",
        ].join(" ")}
      >
        <Download size={15} />
      </span>

      <span className="relative z-10 leading-none">Cetak Laporan</span>
    </button>
  );
}

export default PrintReportButton;