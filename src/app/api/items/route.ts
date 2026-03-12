import { NextRequest, NextResponse } from "next/server";
import rawData from "@/data/data.json";
import { Item } from "@/lib/types";

const data = rawData as unknown as Item[];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 9;
  const search = searchParams.get("search") || "";
  const medical_issue = searchParams.get("medical_issue") || "";
  const sort = searchParams.get("sort") || "";

  let filtered: Item[] = [...data];

  
  if (search) {
    filtered = filtered.filter((item) =>
      item.patient_name.toLowerCase().includes(search.toLowerCase())
    );
  }

  
  if (medical_issue) {
    filtered = filtered.filter(
      (item) =>
        item.medical_issue.toLowerCase() === medical_issue.toLowerCase()
    );
  }

  
  const allowedSort: (keyof Item)[] = [
    "patient_name",
    "age",
    "medical_issue",
  ];

  if (allowedSort.includes(sort as keyof Item)) {
    filtered.sort((a, b) => {
      const aValue = a[sort as keyof Item];
      const bValue = b[sort as keyof Item];

      if (aValue! > bValue!) return 1;
      if (aValue! < bValue!) return -1;
      return 0;
    });
  }

  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return NextResponse.json({
    data: paginated,
    total: filtered.length,
    page,
    limit,
  });
}
