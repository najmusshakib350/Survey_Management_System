import SurveyFormBuilder from "../../components/survey/SurveyCreateForm";

export default async function AdminCreateSurveyPage() {
  return (
    <div className="p-6">
      <SurveyFormBuilder />
    </div>
  );
}
