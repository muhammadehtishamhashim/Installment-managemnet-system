import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("components/layout/Layout.tsx", [
    index("routes/home.tsx"),
    route("imei", "routes/imei.tsx"),
    route("installments", "routes/installments.tsx"),
  ])
] satisfies RouteConfig;
