export const getDateTime = isoDateTime => {
  const dateObj = new Date(isoDateTime);

  const date = dateObj.toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const time = dateObj.toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { date: date, time: time };
};
