export const formatDate = (dateString) => {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (isNaN(d)) return dateString;
  const dd = String(d.getDate()).padStart(2,"0");
  const mm = String(d.getMonth()+1).padStart(2,"0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

export const getInitials = (name = "") =>
  name.split(" ").slice(0,2).map(w => w[0]?.toUpperCase()).join("");

export const getAvatarColor = (name = "") => {
  const colors = ["#4f46e5","#0891b2","#059669","#d97706","#dc2626","#7c3aed","#db2777","#0284c7"];
  return colors[name.charCodeAt(0) % colors.length];
};

export const truncate = (str = "", n = 120) =>
  str.length > n ? str.slice(0, n) + "…" : str;
