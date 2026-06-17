import { useMemo } from "react";
import AnalysisTable from "../components/dashboard/analysistable.jsx";
import DifficultyChart from "../components/dashboard/difficultychart.jsx";
import PrintReportButton from "../components/dashboard/printreportbutton.jsx";
import StatsOverview from "../components/dashboard/statsoverview.jsx";
import MainLayout from "../components/layout/mainlayout.jsx";
import { initialDashboardData } from "../data/initialdashboarddata.js";
import { getAnalysisResult } from "../services/storageservice.js";

function DashboardPage() {
  const dashboardData = useMemo(() => {
    return getAnalysisResult() || initialDashboardData;
  }, []);

  const questionResults = dashboardData.questionResults || [];
  const hasAnalysis = dashboardData.hasAnalysis && questionResults.length > 0;

  return (
    <MainLayout>
      <div className="flex h-full min-h-0 flex-col gap-2">
        <div className="shrink-0">
          <StatsOverview data={dashboardData} />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1.04fr_1fr] gap-4">
          <div className="h-full min-h-0">
            <DifficultyChart
              hasAnalysis={hasAnalysis}
              questionResults={questionResults}
            />
          </div>

          <div className="flex h-full min-h-0 flex-col gap-2">
            <div className="min-h-0 flex-1">
              <AnalysisTable
                hasAnalysis={hasAnalysis}
                questionResults={questionResults}
              />
            </div>

            <div className="shrink-0">
              <PrintReportButton
                hasAnalysis={hasAnalysis}
                questionResults={questionResults}
                studentResults={dashboardData.studentResults || []}
                wordQuestions={dashboardData.wordQuestions || []}
                maxScores={dashboardData.maxScores || {}}
                totalMaxScore={dashboardData.totalMaxScore || 0}
                teacherName={dashboardData.teacherName || "Ibu Guru"}
                subjectName={dashboardData.subjectName || "Mata Pelajaran"}
                classLabel={dashboardData.classLabel || "Kelas"}
                fileName={dashboardData.fileName || "File Excel"}
              />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default DashboardPage;