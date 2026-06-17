import StatsCard from "./statscard.jsx";

function StatsOverview({ data }) {
  return (
    <div className="grid shrink-0 grid-cols-5 gap-4">
      <StatsCard
        title="Jumlah Siswa"
        value={data.totalStudents}
        unit="siswa"
        variant="blue"
        imageSrc="/stats-icons/siswa.png"
        imageAlt="Ikon jumlah siswa"
      />

      <StatsCard
        title="Jumlah Soal"
        value={data.totalQuestions}
        unit="soal"
        variant="green"
        imageSrc="/stats-icons/soal.png"
        imageAlt="Ikon jumlah soal"
      />

      <StatsCard
        title="Soal Mudah"
        value={data.easyQuestions}
        unit="soal"
        percentage={data.easyPercentage}
        variant="yellow"
        imageSrc="/stats-icons/mudah.png"
        imageAlt="Ikon soal mudah"
      />

      <StatsCard
        title="Soal Cukup Sulit"
        value={data.mediumQuestions}
        unit="soal"
        percentage={data.mediumPercentage}
        variant="orange"
        imageSrc="/stats-icons/cukup-sulit.png"
        imageAlt="Ikon soal cukup sulit"
      />

      <StatsCard
        title="Soal Sulit"
        value={data.hardQuestions}
        unit="soal"
        percentage={data.hardPercentage}
        variant="red"
        imageSrc="/stats-icons/sulit.png"
        imageAlt="Ikon soal sulit"
      />
    </div>
  );
}

export default StatsOverview;