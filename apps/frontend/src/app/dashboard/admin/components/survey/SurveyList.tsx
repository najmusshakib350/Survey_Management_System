"use client";

import { useEffect, useState } from "react";
import Table, { Column, Action } from "@/src/components/ui/Table";
import { useSession } from "next-auth/react";
import { getSurveys } from "@/src/services/survey.service";
import { SurveyResponse } from "@/src/types/survey.types";
import { useRouter } from "next/navigation";

export default function SurveyList() {
  const router = useRouter();
  const { data: session } = useSession();
  const [surveys, setSurveys] = useState<SurveyResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchSurveys = async () => {
    if (!session?.user?.token) return;

    setLoading(true);
    try {
      const res = await getSurveys(session.user.token, page, 10);
      setSurveys(res.data);
      setTotalPages(res.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, [page, session?.user?.token]);

  const columns: Column<SurveyResponse>[] = [
    { label: "ID", key: "id" },
    { label: "Title", key: "title" },
    { label: "Description", key: "description" },
    {
      label: "Created At",
      key: "createdAt",
      render: (item) => <>{new Date(item.createdAt).toLocaleString()}</>,
    },
    {
      label: "Total Fields",
      key: "fields",
      render: (item) => <>{item.fields?.length ?? 0}</>,
    },
  ];

  const actions: Action<SurveyResponse>[] = [
    {
      label: "Edit",
      onClick: (item) => router.push(`/dashboard/admin/survey/edit/${item.id}`),

      color: "bg-green-500 hover:bg-green-600",
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        data={surveys}
        actions={actions}
        loading={loading}
      />

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
