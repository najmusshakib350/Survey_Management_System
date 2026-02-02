import SurveyList from "../components/survey/SurveyList";

export default function AdminDashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Surveys</h1>
      <SurveyList />
    </div>
  );
}
