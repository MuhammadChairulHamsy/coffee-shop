import { json2csv } from "json-2-csv";

export function generateCSV<T extends Record<string, any>>(
  data: T[],
  fields: { key: keyof T; title: string }[],
): string {
  try {
    const csv = json2csv(data, {
      keys: fields.map((f) => ({
        field: f.key as string,
        title: f.title,
      })),
      excelBOM: true,
    });
    return csv;
  } catch (error) {
    console.error("Error generating CSV:", error);
    throw new Error("Gagal membuat file CSV");
  }
}
