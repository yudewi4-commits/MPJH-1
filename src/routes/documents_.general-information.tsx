import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept; all documents live on /documents.
export const Route = createFileRoute("/documents_/general-information")({ beforeLoad: () => { throw redirect({ to: "/documents", search: { category: "general" }, statusCode: 301 }); } });
