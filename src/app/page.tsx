"use client";

import { useEffect, useState } from "react";
import CardView from "@/components/CardView";
import SearchBar from "@/components/SearchBar";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import Loader from "@/components/Loader";
import useDebounce from "@/hooks/useDebounce";
import { fetchData } from "@/utils/fetchData";
import { Item } from "@/lib/types";

export default function Page() {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [medicalIssue, setMedicalIssue] = useState("");
  const [sort, setSort] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const query = `page=${page}&search=${debouncedSearch}&medical_issue=${medicalIssue}&sort=${sort}`;

        const res = await fetchData(query);

        setData(res.data);
        setTotal(res.total);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [page, debouncedSearch, medicalIssue, sort]);

  return (
    <div className="min-h-screen py-10 px-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Patient Dashboard
        </h1>

        <div className="space-y-4 mb-6">
          <SearchBar value={search} onChange={setSearch} />

          <Filters
            medicalIssue={medicalIssue}
            sort={sort}
            setMedicalIssue={setMedicalIssue}
            setSort={setSort}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-600 mb-4">
          Patients:
        </h2>

        <div className="min-h-[300px]">
          {loading ? <Loader /> : <CardView data={data} />}
        </div>

        <div className="flex justify-center mt-8">
          <Pagination
            page={page}
            setPage={setPage}
            total={total}
          />
        </div>
      </div>
    </div>
  );
} 