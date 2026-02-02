import SurveyEditForm from "../../../components/survey/SurveyEditForm";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { getSurveyById } from "@/src/services/survey.service";
import { SurveyResponse } from "@/src/types/survey.types";

interface EditSurveyPageProps {
  params: {
    id: string;
  };
}

export default async function EditSurveyPage({ params }: EditSurveyPageProps) {
  const session = await getServerSession(authOptions);
  const { id } = await params;

  let survey: SurveyResponse | null = null;

  try {
    if (session) survey = await getSurveyById(id, session.user.token);
  } catch (err: any) {}

  return <SurveyEditForm survey={survey!} />;
}
