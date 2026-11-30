import { useEffect } from "react";

const BASE = "Eldar Utiushev · FDE & AI Engineer";

// Tab title per page. Link previews still read the static tags in index.html.
export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Eldar Utiushev` : `${BASE} · London`;
  }, [title]);
}
