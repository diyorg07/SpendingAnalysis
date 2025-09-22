
import { AppRoute } from "@core";

// TODO: Add this route list to app/pages/routes.ts.
//
// At the top of the file, import the routes:
//
// import { Routes as PlaidAccountRoutes } from "../plaid-accounts/components/pages/routes";
//
// Then add the routes to the list:
//
// { path: "plaid-accounts", children: PlaidAccountRoutes }
//
export const Routes: AppRoute[] = [
  { path: "", loadComponent: () => import("./index/index.component").then(m => m.IndexComponent) },
  { path: "create", loadComponent: () => import("./create/create.component").then(m => m.CreateComponent) },
  { path: ":id", loadComponent: () => import("./get/get.component").then(m => m.GetComponent) },
  { path: ":id/edit", loadComponent: () => import("./edit/edit.component").then(m => m.EditComponent) },
];
