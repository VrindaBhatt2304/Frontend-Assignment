"use client";

interface Props {
  medicalIssue: string;
  sort: string;
  setMedicalIssue: (v: string) => void;
  setSort: (v: string) => void;
}

export default function Filters({
  medicalIssue,
  sort,
  setMedicalIssue,
  setSort,
}: Props) {
  return (
    <div className="flex gap-4">

      <select
        value={medicalIssue}
        onChange={(e) => setMedicalIssue(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Issues</option>
        <option value="diabetes">Diabetes</option>
        <option value="asthma">Asthma</option>
        <option value="hypertension">Hypertension</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">Sort By</option>
        <option value="patient_name">Name</option>
        <option value="age">Age</option>
        <option value="medical_issue">Issue</option>
      </select>

    </div>
  );
}