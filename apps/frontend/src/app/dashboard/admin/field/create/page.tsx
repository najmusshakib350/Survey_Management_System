import AddFieldForm from "./../../components/field/AddFieldForm";
import { getSurveys } from "@/src/services/survey.service";
import { SurveyResponse } from "@/src/types/survey.types";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";

export default async function AdminAddFieldPage() {
  const session = await getServerSession(authOptions);
  let surveys: SurveyResponse[] = [];

  try {
    if (session) {
      const res = await getSurveys(session.user.token, 1, 50);

      surveys = res.data;
    }
  } catch (err) {
    console.error("Failed to fetch surveys:", err);
  }

  return (
    <div className="p-6">
      <AddFieldForm serverSurveys={surveys} />
    </div>
  );
}
