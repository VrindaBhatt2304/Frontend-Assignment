import { Item } from "@/lib/types";

export default function CardView({ data }: { data: Item[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      {data.map((item) => (
        <div
          key={item.patient_id}
          className="border p-4 rounded-lg shadow-sm"
        >

          <h2 className="font-bold text-lg">{item.patient_name}</h2>

          <p>Age: {item.age}</p>

          <p>Email: {item.contact.email}</p>

          <p className="text-sm text-gray-600">
            Issue: {item.medical_issue}
          </p>
        </div>
      ))}

    </div>
  );
}