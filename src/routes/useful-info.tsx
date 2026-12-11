import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept; all documents live on /documents.
export const Route = createFileRoute("/useful-info")({ beforeLoad: () => { throw redirect({ to: "/documents", search: { category: "useful" }, statusCode: 301 }); } });
