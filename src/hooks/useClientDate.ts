import { useEffect, useState } from "react";

// Today's date, available only after the page has hydrated in the browser.
// Pre-rendered HTML is built ahead of time, so rendering `new Date()` during render
// would show the build date and make React's hydration fail once the day changes.
const useClientDate = () => {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => setDate(new Date()), []);
  return date;
};

export default useClientDate;
