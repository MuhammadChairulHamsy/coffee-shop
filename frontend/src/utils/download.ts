export function downloadBlob(blob: Blob, filename: string) {
  // 1. Buat URL object dari blob
  const url = window.URL.createObjectURL(blob);
  
  // 2. Buat elemen <a> virtual
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  
  // 3. Trigger klik dan bersihkan
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
  window.URL.revokeObjectURL(url);
}

export function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}